"""Локальный сервер для сайта Wiwentrack: python3 serve.py → http://localhost:8000
Отдаёт собственную страницу 404.html для несуществующих адресов."""
import http.server, os, socketserver

PORT = 8000
ROOT = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def send_error(self, code, message=None, explain=None):
        if code == 404:
            with open(os.path.join(ROOT, "404.html"), "rb") as f:
                body = f.read()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
        else:
            super().send_error(code, message, explain)

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Сайт запущен: http://localhost:{PORT}  (Ctrl+C — остановить)")
    httpd.serve_forever()
