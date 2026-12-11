import io
import json
import unittest
from unittest.mock import patch
from public_api import PublicAPI, RateLimit

class PublicTests(unittest.TestCase):
    def setUp(self):
        self.app = PublicAPI()
    def request(self, path='/api/saju', method='POST', **changes):
        body = changes.pop('body', b'{"consent":true}')
        e={'REMOTE_ADDR':'127.0.0.1','HTTP_HOST':'127.0.0.1:8002','wsgi.url_scheme':'https',
           'HTTP_ORIGIN':'https://saebok.github.io','HTTP_CF_CONNECTING_IP':'203.0.113.5',
           'PATH_INFO':path,'REQUEST_METHOD':method,'CONTENT_TYPE':'application/json',
           'CONTENT_LENGTH':str(len(body)),'wsgi.input':io.BytesIO(body)}
        e.update(changes);r={}
        def start(s,h):r.update(code=int(s.split()[0]),headers=dict(h))
        r['body']=b''.join(self.app(e,start));return r
    def test_health_minimal(self):
        r=self.request('/api/health','GET');self.assertEqual(r['body'],b'{"status": "ok"}')
        self.assertEqual(r['headers']['Cache-Control'],'no-store')
    def test_private_paths_and_methods(self):
        for p in ['/','/.git/config','/backend/server.py','/assets/logo.png','/api/saju?x=1']:
            self.assertEqual(self.request(p,'GET')['code'],404)
        self.assertEqual(self.request(method='GET')['code'],405)
    def test_boundaries(self):
        for changes in [{'HTTP_HOST':'evil'},{'REMOTE_ADDR':'192.168.123.5'},
                        {'wsgi.url_scheme':'http'},{'HTTP_ORIGIN':'https://evil.example'},
                        {'HTTP_ORIGIN':''},{'HTTP_CF_CONNECTING_IP':'spoofed'}]:
            self.assertEqual(self.request(**changes)['code'],403)
    def test_body_validation(self):
        for changes,code in [({'CONTENT_TYPE':'text/plain'},415),({'CONTENT_LENGTH':'9000'},413),
                             ({'CONTENT_LENGTH':'x'},413),({'body':b'no'},400),
                             ({'body':b'[]'},400),({'body':b'{"name":"private"}'},400)]:
            self.assertEqual(self.request(**changes)['code'],code)
    def test_preflight(self):
        r=self.request(method='OPTIONS',HTTP_ACCESS_CONTROL_REQUEST_METHOD='POST',HTTP_ACCESS_CONTROL_REQUEST_HEADERS='content-type')
        self.assertEqual(r['code'],204);self.assertEqual(r['headers']['Access-Control-Allow-Origin'],'https://saebok.github.io')
        self.assertEqual(self.request(method='OPTIONS',HTTP_ACCESS_CONTROL_REQUEST_METHOD='DELETE')['code'],403)
    def test_rate_limit_and_reset(self):
        r=RateLimit();self.assertTrue(all(r.allow('client',100) for _ in range(12)))
        self.assertFalse(r.allow('client',100));self.assertTrue(r.allow('client',161))
        for i in range(120):r.allow(str(i),162)
        self.assertFalse(r.allow('extra',162));self.assertLessEqual(len(r.clients),512)
    @patch('public_api.run_calculation',return_value=(200,{'pillars':{}}))
    def test_success_and_busy(self,calc):
        self.assertEqual(self.request()['code'],200)
        self.app.slots.acquire();self.app.slots.acquire()
        self.assertEqual(self.request()['code'],503)
        self.app.slots.release();self.app.slots.release()
    def test_errors_are_generic(self):
        with patch('public_api.run_calculation',side_effect=RuntimeError('secret')):
            r=self.request();self.assertEqual(r['code'],500);self.assertNotIn(b'secret',r['body'])

if __name__=='__main__':unittest.main()
