"""Private preview server: loopback plus an optional office-only LAN listener."""
import json
import os
import ipaddress
import socket
import threading
import re
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlsplit, unquote
from calculator import calculate, InvalidInput
from compatibility import calculate_compatibility, ProfileInputError
from fortune import calculate_fortune

ROOT = Path(__file__).resolve().parents[1]
LAN_BIND = os.environ.get('SAEBOK_LAN_BIND', '')
if LAN_BIND and LAN_BIND != '192.168.123.11':
    raise RuntimeError('Only the approved office interface 192.168.123.11 can be enabled')
OFFICE_NETWORK = ipaddress.ip_network('192.168.123.0/24')
ALLOWED_HOSTS = {'localhost:8001','127.0.0.1:8001'}
ALLOWED_ORIGINS = {'http://localhost:8000','http://127.0.0.1:8000','http://localhost:8001','http://127.0.0.1:8001'}
if LAN_BIND:
    ALLOWED_HOSTS.add(LAN_BIND + ':8001')
    ALLOWED_ORIGINS.add('http://' + LAN_BIND + ':8001')
class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)
    def setup(self):
        super().setup()
        self.connection.settimeout(15)
    def log_message(self, *args):
        pass  # No birth details, request URLs, or results in access logs.
    def permitted(self):
        peer = ipaddress.ip_address(self.client_address[0])
        if not (peer.is_loopback or (LAN_BIND and peer in OFFICE_NETWORK)):
            return False
        return self.headers.get('Host') in ALLOWED_HOSTS and (not self.headers.get('Origin') or self.headers['Origin'] in ALLOWED_ORIGINS)
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Referrer-Policy','same-origin')
        origin = self.headers.get('Origin')
        if origin in ALLOWED_ORIGINS:
            self.send_header('Access-Control-Allow-Origin',origin)
            self.send_header('Vary','Origin')
        super().end_headers()
    def json_response(self, status, body):
        raw=json.dumps(body,ensure_ascii=False).encode()
        self.send_response(status);self.send_header('Content-Type','application/json; charset=utf-8');self.send_header('Content-Length',str(len(raw)));self.end_headers();
        if self.command != 'HEAD':self.wfile.write(raw)
    def do_OPTIONS(self):
        if not self.permitted():return self.json_response(403,{'error':'origin_rejected'})
        self.send_response(204);self.send_header('Access-Control-Allow-Methods','POST, OPTIONS');self.send_header('Access-Control-Allow-Headers','Content-Type');self.end_headers()
    def do_POST(self):
        if not self.permitted():return self.json_response(403,{'error':'origin_rejected'})
        if self.path not in ('/api/saju','/api/compatibility','/api/fortune'):return self.json_response(404,{'error':'not_found'})
        if self.headers.get_content_type()!='application/json':return self.json_response(415,{'error':'json_required'})
        try:
            length=int(self.headers.get('Content-Length','0'))
            if length<=0 or length>8192:return self.json_response(413,{'error':'invalid_size'})
            payload=json.loads(self.rfile.read(length))
            result=calculate_compatibility(payload) if self.path == "/api/compatibility" else calculate_fortune(payload) if self.path == "/api/fortune" else calculate(payload)
        except ProfileInputError as e:return self.json_response(400,{'error':e.code,'person':e.person})
        except InvalidInput as e:return self.json_response(400,{'error':e.code})
        except (ValueError,UnicodeError):return self.json_response(400,{'error':'invalid_json'})
        except Exception:return self.json_response(500,{'error':'calculation_failed'})
        self.json_response(200,result)
    def do_GET(self):
        if not self.permitted():return self.json_response(403,{'error':'origin_rejected'})
        if self.path=='/api/health':return self.json_response(200,{'status':'ok','engine':'lunar-python 1.5.0','server':socket.gethostname(),'access':'office-lan' if LAN_BIND else 'loopback'})
        if self.path == '/':self.path = '/index.html'
        path=unquote(urlsplit(self.path).path)
        parts=Path(path).parts
        target=(ROOT/path.lstrip('/')).resolve()
        if any(part.startswith('.') or part=='backend' for part in parts) or ROOT not in target.parents or not target.is_file():
            return self.json_response(404,{'error':'not_found'})
        if not (path.startswith('/assets/') or path.startswith('/html/') or path=='/index.html'):
            return self.json_response(404,{'error':'not_found'})
        if target.suffix.lower() == '.mp4':
            return self.serve_video(target)
        if self.command == 'HEAD':
            return super().do_HEAD()
        super().do_GET()
    def serve_video(self, target):
        size = target.stat().st_size
        start, end = 0, size - 1
        requested = self.headers.get('Range')
        if requested:
            match = re.fullmatch(r'bytes=(\d*)-(\d*)', requested)
            if not match or not any(match.groups()):
                self.send_response(416); self.send_header('Content-Range', 'bytes */' + str(size)); self.end_headers(); return
            first, last = match.groups()
            if first:
                start = int(first); end = min(int(last), size - 1) if last else size - 1
            else:
                start = max(0, size - int(last))
            if start >= size or end < start:
                self.send_response(416); self.send_header('Content-Range', 'bytes */' + str(size)); self.end_headers(); return
        self.send_response(206 if requested else 200)
        self.send_header('Content-Type', 'video/mp4')
        self.send_header('Accept-Ranges', 'bytes')
        self.send_header('Content-Length', str(end - start + 1))
        if requested:self.send_header('Content-Range', f'bytes {start}-{end}/{size}')
        self.end_headers()
        if self.command == 'HEAD':return
        try:
            with target.open('rb') as stream:
                stream.seek(start); remaining=end-start+1
                while remaining:
                    block=stream.read(min(65536, remaining))
                    if not block:break
                    self.wfile.write(block); remaining-=len(block)
        except (BrokenPipeError, ConnectionResetError):pass
    do_HEAD = do_GET

if __name__=='__main__':
    servers = [ThreadingHTTPServer(('127.0.0.1',8001),Handler)]
    if LAN_BIND:
        servers.append(ThreadingHTTPServer((LAN_BIND,8001),Handler))
    for server in servers[:-1]:
        threading.Thread(target=server.serve_forever,daemon=True).start()
    print('New Luck private backend on ' + socket.gethostname() + ': ' + ', '.join(str(s.server_address) for s in servers),flush=True)
    try:
        servers[-1].serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        for server in servers:server.server_close()
