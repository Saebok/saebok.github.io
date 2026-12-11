"""API-only temporary public listener. No static files or request logging."""
import hashlib
import hmac
import ipaddress
import json
import multiprocessing
import secrets
import threading
import time
from http import HTTPStatus

ORIGIN = 'https://saebok.github.io'
ROUTES = {'/api/saju', '/api/fortune', '/api/compatibility'}
FIELDS = {'birthDate', 'birthTime', 'gender', 'timezone', 'timeOccurrence', 'consent'}


def calculate_child(conn, path, payload):
    from calculator import calculate, InvalidInput
    from compatibility import calculate_compatibility, ProfileInputError
    from fortune import calculate_fortune
    try:
        fn = {'/api/saju': calculate, '/api/fortune': calculate_fortune,
              '/api/compatibility': calculate_compatibility}[path]
        conn.send((200, fn(payload)))
    except ProfileInputError as error:
        conn.send((400, {'error': error.code, 'person': error.person}))
    except InvalidInput as error:
        conn.send((400, {'error': error.code}))
    except Exception:
        conn.send((500, {'error': 'calculation_failed'}))
    finally:
        conn.close()


def run_calculation(path, payload):
    ctx = multiprocessing.get_context('spawn')
    reader, writer = ctx.Pipe(duplex=False)
    process = ctx.Process(target=calculate_child, args=(writer, path, payload), daemon=True)
    process.start()
    writer.close()
    try:
        if reader.poll(10):
            return reader.recv()
        return 503, {'error': 'calculation_timeout'}
    except (EOFError, OSError):
        return 503, {'error': 'calculation_unavailable'}
    finally:
        reader.close()
        if process.is_alive():
            process.terminate()
        process.join(1)
        if process.is_alive():
            process.kill()
            process.join(1)


class RateLimit:
    """Bounded, expiring per-client hashes and global request budget; memory only."""
    def __init__(self):
        self.lock = threading.Lock()
        self.secret = secrets.token_bytes(32)
        self.clients = {}
        self.total = (0, 0)

    def allow(self, client, now=None):
        now = time.monotonic() if now is None else now
        key = hmac.new(self.secret, client.encode(), hashlib.sha256).digest()
        with self.lock:
            self.clients = {k: v for k, v in self.clients.items() if now-v[0] < 60}
            start, count = self.total
            if now-start >= 60:
                start, count = now, 0
            self.total = (start, count+1)
            if count >= 120:
                return False
            if key not in self.clients and len(self.clients) >= 512:
                return False
            start, count = self.clients.get(key, (now, 0))
            self.clients[key] = (start, count+1)
            return count < 12


class PublicAPI:
    def __init__(self):
        self.rate = RateLimit()
        self.slots = threading.BoundedSemaphore(2)

    def __call__(self, env, start_response):
        origin = env.get('HTTP_ORIGIN', '')
        def reply(code, data=None):
            body = b'' if code == 204 else json.dumps(data, ensure_ascii=False).encode()
            headers = [('Content-Type', 'application/json; charset=utf-8'),
                       ('Content-Length', str(len(body))), ('Cache-Control', 'no-store'),
                       ('X-Content-Type-Options', 'nosniff'), ('Referrer-Policy', 'no-referrer'),
                       ('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'"),
                       ('Strict-Transport-Security', 'max-age=86400'), ('Vary', 'Origin')]
            if origin == ORIGIN:
                headers += [('Access-Control-Allow-Origin', ORIGIN),
                            ('Access-Control-Allow-Methods', 'POST, OPTIONS'),
                            ('Access-Control-Allow-Headers', 'Content-Type')]
            if code in (429, 503):
                headers.append(('Retry-After', '60' if code == 429 else '10'))
            start_response(str(code)+' '+HTTPStatus(code).phrase, headers)
            return [body]
        try:
            # Only cloudflared on loopback reaches this listener. Host is overwritten by it.
            if env.get('REMOTE_ADDR') != '127.0.0.1' or env.get('HTTP_HOST') != '127.0.0.1:8002':
                return reply(403, {'error': 'request_rejected'})
            if env.get('wsgi.url_scheme') != 'https':
                return reply(403, {'error': 'https_required'})
            if origin and origin != ORIGIN:
                return reply(403, {'error': 'origin_rejected'})
            path, method = env.get('PATH_INFO'), env.get('REQUEST_METHOD')
            if path not in ROUTES and path != '/api/health':
                return reply(404, {'error': 'not_found'})
            if path == '/api/health':
                return reply(200, {'status': 'ok'}) if method == 'GET' else reply(405, {'error': 'method_not_allowed'})
            if origin != ORIGIN:
                return reply(403, {'error': 'origin_required'})
            if method == 'OPTIONS':
                if env.get('HTTP_ACCESS_CONTROL_REQUEST_METHOD') != 'POST':
                    return reply(403, {'error': 'method_rejected'})
                requested = env.get('HTTP_ACCESS_CONTROL_REQUEST_HEADERS', '').lower()
                if any(h.strip() != 'content-type' for h in requested.split(',') if h.strip()):
                    return reply(403, {'error': 'headers_rejected'})
                return reply(204)
            if method != 'POST':
                return reply(405, {'error': 'method_not_allowed'})
            if env.get('CONTENT_TYPE', '').split(';')[0].strip().lower() != 'application/json':
                return reply(415, {'error': 'json_required'})
            try:
                length = int(env.get('CONTENT_LENGTH', '0'))
            except ValueError:
                return reply(413, {'error': 'invalid_size'})
            if length <= 0 or length > 8192:
                return reply(413, {'error': 'invalid_size'})
            try:
                client = str(ipaddress.ip_address(env.get('HTTP_CF_CONNECTING_IP', '')))
            except ValueError:
                return reply(403, {'error': 'proxy_required'})
            if not self.rate.allow(client):
                return reply(429, {'error': 'rate_limited'})
            try:
                payload = json.loads(env['wsgi.input'].read(length))
            except (ValueError, UnicodeError):
                return reply(400, {'error': 'invalid_json'})
            if not isinstance(payload, dict):
                return reply(400, {'error': 'invalid_payload'})
            if path == '/api/compatibility':
                people = payload.get('people')
                if set(payload)-{'people', 'consent'} or not isinstance(people, list) or len(people) != 2 or any(not isinstance(p, dict) or set(p)-FIELDS for p in people):
                    return reply(400, {'error': 'invalid_payload'})
            elif set(payload)-FIELDS:
                return reply(400, {'error': 'invalid_payload'})
            if not self.slots.acquire(blocking=False):
                return reply(503, {'error': 'busy'})
            try:
                code, data = run_calculation(path, payload)
                return reply(code, data)
            finally:
                self.slots.release()
        except Exception:
            return reply(500, {'error': 'request_failed'})


app = PublicAPI()
if __name__ == '__main__':
    from waitress import serve
    serve(app, listen='127.0.0.1:8002', threads=4, connection_limit=32, backlog=32,
          max_request_body_size=8192, max_request_header_size=8192,
          inbuf_overflow=16384, outbuf_overflow=1048576,
          channel_timeout=15, cleanup_interval=5, expose_tracebacks=False,
          log_socket_errors=False, ident='', trusted_proxy='127.0.0.1',
          trusted_proxy_headers={'x-forwarded-proto'}, clear_untrusted_proxy_headers=True)
