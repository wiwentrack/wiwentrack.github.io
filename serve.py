"""Локальный сервер для сайта Wiwentrack: python3 serve.py → http://localhost:8000
Нужен только для просмотра на своём компьютере (на GitHub Pages он не используется).

Безопасность:
- слушает только этот компьютер (127.0.0.1), из локальной сети сайт не виден;
- не показывает списки файлов в папках;
- не отдаёт служебные файлы и папки (.git, _build, файлы с точкой в начале);
- отвечает только на свой адрес: чужой сайт не прочитает страницы, подменив имя;
- сам закрывает зависшие соединения;
- отдаёт защитные заголовки и собственную страницу 404.
"""
import http.server, os, socketserver, sys, urllib.parse

HOST = "127.0.0.1"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else 8000  # другой порт: python3 serve.py 8010
ROOT = os.path.dirname(os.path.abspath(__file__))
HIDDEN = ("_build", "serve.py", "readme.md", "claude.md")  # сравниваем без учёта регистра: на Windows и macOS _BUILD и _build — одна папка
HOSTS = ("localhost", "127.0.0.1")

HEADERS = {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
    "Cross-Origin-Opener-Policy": "same-origin",
}


class Handler(http.server.SimpleHTTPRequestHandler):
    timeout = 10

    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def end_headers(self):
        for k, v in HEADERS.items():
            self.send_header(k, v)
        super().end_headers()

    def _blocked(self):
        parts = [p for p in urllib.parse.unquote(urllib.parse.urlsplit(self.path).path).split("/") if p]
        return any(p.startswith(".") or "\\" in p or ":" in p for p in parts) or (parts and parts[0].lower().rstrip(". ") in HIDDEN)

    def send_head(self):
        if self.headers.get("Host", "localhost").rsplit(":", 1)[0].lower() not in HOSTS:
            self.send_error(403, "Wrong host")
            return None
        if self._blocked():
            self.send_error(404)
            return None
        path = self.translate_path(self.path)
        if os.path.isdir(path) and not os.path.exists(os.path.join(path, "index.html")):
            self.send_error(404)  # без списка файлов в папке
            return None
        return super().send_head()

    def list_directory(self, path):
        self.send_error(404)
        return None

    def send_error(self, code, message=None, explain=None):
        if code == 404:
            with open(os.path.join(ROOT, "404.html"), "rb") as f:
                body = f.read()
            self.send_response(404)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            if self.command != "HEAD":
                self.wfile.write(body)
        else:
            super().send_error(code, message, explain)


class Server(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


if __name__ == "__main__":
    with Server((HOST, PORT), Handler) as httpd:
        print(f"Сайт запущен: http://localhost:{PORT}  (Ctrl+C — остановить)")
        httpd.serve_forever()
