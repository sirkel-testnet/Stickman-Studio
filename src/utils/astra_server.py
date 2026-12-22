"""Loopback-only Astra launcher and fixed-destination NaraRouter client."""
import json
import re
import threading
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, HTTPRedirectHandler, build_opener

ROOT = Path(__file__).resolve().parents[2] / "astra"
ASSETS = {"index.html", "studio.js", "vendor/three.min.js",
          "vendor/mp4-muxer.js", "guides/motion.js"}


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def router(path, key="", payload=None):
    req = Request("https://router.bynara.id/v1/" + path)
    req.add_header("User-Agent", "GhalzMotion/0.2")
    req.add_header("Accept", "application/json")
    if payload is not None:
        req.add_header("Authorization", "Bearer " + key)
        req.add_header("Content-Type", "application/json")
        req.data = json.dumps(payload, ensure_ascii=False).encode()
    with build_opener(NoRedirect).open(req, timeout=120) as response:
        return json.loads(response.read(8_000_000))


class Studio(BaseHTTPRequestHandler):
    timeout = 12

    def log_message(self, *args):
        pass

    def reply(self, status, value, mime="application/json"):
        data = value if isinstance(value, bytes) else json.dumps(value).encode()
        self.send_response(status)
        self.send_header("Content-Type", mime + "; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Security-Policy",
                         "frame-ancestors 'none'; connect-src 'self'; script-src 'self'; base-uri 'none'")
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.headers.get("Host") != self.server.address:
            return self.reply(403, {})
        name = "index.html" if self.path == "/" else self.path[1:]
        if name not in ASSETS:
            return self.reply(404, {})
        mime = "text/javascript" if name.endswith(".js") else "text/html"
        self.reply(200, (ROOT / name).read_bytes(), mime)

    def do_POST(self):
        if (self.headers.get("Host") != self.server.address or
                self.headers.get("Origin") != "http://" + self.server.address or
                self.headers.get_content_type() != "application/json"):
            return self.reply(403, {})
        if self.path not in ("/models", "/generate"):
            return self.reply(404, {})
        try:
            n = int(self.headers.get("Content-Length", "0"))
            if not 0 < n <= 500000:
                return self.reply(413, {})
            item = json.loads(self.rfile.read(n))
            if not isinstance(item, dict):
                return self.reply(400, {})
        except ValueError:
            return self.reply(400, {})
        try:
            if self.path == "/models":
                ids = [m["id"] for m in router("models")["data"] if isinstance(m.get("id"), str)]
                return self.reply(200, {"models": ids})
            key, model, prompt = (item.get(k) for k in ("key", "model", "prompt"))
            if not (isinstance(key, str) and re.fullmatch(r"[!-~]{1,1024}", key)
                    and isinstance(model, str) and 0 < len(model.strip()) <= 256
                    and isinstance(prompt, str) and 0 < len(prompt.strip()) <= 150000):
                return self.reply(400, {})
            result = router("chat/completions", key, {
                "model": model, "stream": False,
                "messages": [{"role": "system", "content":
                              "Output only a JSON object with scene, style, seconds and lines. "
                              "Each of the four lines must be 1-100 characters."},
                             {"role": "user", "content": prompt}]})
            content = result["choices"][0]["message"]["content"]
            if not isinstance(content, str) or not content.strip():
                return self.reply(502, {})
            self.reply(200, {"content": content})
        except HTTPError as exc:
            self.reply(exc.code if 400 <= exc.code < 600 else 502, {})
        except (URLError, OSError, ValueError, TypeError, AttributeError, KeyError, IndexError):
            self.reply(502, {})


def make_server():
    server = ThreadingHTTPServer(("127.0.0.1", 0), Studio)
    server.address = "127.0.0.1:" + str(server.server_port)
    return server


def start_server():
    server = make_server()
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return "http://" + server.address + "/"


if __name__ == "__main__":
    url = start_server()
    print("Astra 3D", url, flush=True)
    webbrowser.open(url)
    try:
        threading.Event().wait()
    except KeyboardInterrupt:
        pass
