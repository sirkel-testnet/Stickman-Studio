import json
import threading
import unittest
from http.client import HTTPConnection
from unittest.mock import patch
from urllib.error import HTTPError

from src.utils import astra_server


class AstraTest(unittest.TestCase):
    def setUp(self):
        server = astra_server.make_server()
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.server_close)
        self.addCleanup(server.shutdown)
        self.address = server.address

    def post(self, path, data, origin=None):
        conn = HTTPConnection(self.address, timeout=5)
        self.addCleanup(conn.close)
        conn.request("POST", path, json.dumps(data), {
            "Content-Type": "application/json", "Origin": origin or "http://" + self.address})
        result = conn.getresponse()
        return result.status, json.loads(result.read())

    @patch.object(astra_server, "router")
    def test_catalog_and_origin(self, router):
        self.assertEqual(self.post("/models", {}, "https://example.org")[0], 403)
        router.assert_not_called()
        router.return_value = {"data": [{"id": "sample"}]}
        self.assertEqual(self.post("/models", {}), (200, {"models": ["sample"]}))
        router.assert_called_once_with("models")

    @patch.object(astra_server, "router")
    def test_chat(self, router):
        data = dict(model="sample", key="mock", prompt="piston")
        router.return_value = {"choices": [{"message": {"content": "answer"}}]}
        self.assertEqual(self.post("/generate", data), (200, {"content": "answer"}))
        path, key, payload = router.call_args.args
        self.assertEqual((path, key, payload["model"]), ("chat/completions", "mock", "sample"))
        self.assertNotIn("mock", json.dumps(payload))
        router.side_effect = HTTPError("test", 401, "mock", {}, None)
        self.assertEqual(self.post("/generate", data), (401, {}))
        self.assertEqual(self.post("/generate", dict(data, key="bad\nkey"))[0], 400)

    @patch.object(astra_server, "router")
    def test_pop_chat(self, router):
        router.return_value = {"choices": [{"message": {"content": "{}"}}]}
        self.assertEqual(self.post("/generate", dict(mode="pop", model="sample", key="mock",
                                                     prompt="kantor"))[0], 200)
        self.assertIn("shots", router.call_args.args[-1]["messages"][0]["content"])

    @patch.object(astra_server, "router")
    def test_agent(self, router):
        router.return_value = {"choices": [{"message": {"content": "{}"}}]}
        request = dict(mode="agent", model="sample", key="mock", prompt="Gajian")
        self.assertEqual(self.post("/generate", request), (200, {"content": "{}"}))
        messages = router.call_args.args[-1]["messages"]
        self.assertIn("restricted drawing language", messages[0]["content"])
        self.assertEqual(messages[1]["content"], "Gajian")

    def test_local_assets_and_audio(self):
        conn = HTTPConnection(self.address, timeout=10)
        self.addCleanup(conn.close)
        for name in ["pop/agent.js", "vendor/acorn.js", "pop/modern.js", "pop/sound.js", "pop/poppins.ttf", "pop/barlow-condensed.ttf"]:
            conn.request("GET", "/" + name)
            response = conn.getresponse()
            self.assertEqual(response.status, 200)
            self.assertGreater(len(response.read()), 100)
        self.assertEqual(self.post("/audio", {}, "https://example.org")[0], 403)
        self.assertEqual(self.post("/audio", {})[0], 415)
        with patch.object(astra_server.subprocess, "run") as run:
            conn.request("POST", "/audio", b"123", {"Origin": "http://" + self.address,
                                                     "Content-Type": "application/octet-stream"})
            self.assertEqual(conn.getresponse().status, 413)
            run.assert_not_called()
