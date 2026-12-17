"""Loopback HTTPS and WSS integration. Run python -m tests.verify_identity_tls with OpenSSL on PATH."""
import asyncio
from http.client import HTTPConnection
import json
from pathlib import Path
import shutil
import socket
import ssl
import subprocess
import tempfile
import threading
import time

import uvicorn
from websockets.exceptions import ConnectionClosed
from websockets.sync.client import connect

from mobile_gateway import create_app
from src.access import DesktopAccess, MobileAccess
from src.identity import Identity
from src.opend import OpenDFeed
from tests.identity_support import FakeWeChat, store

HOST = "mini.aegis.test"
LOCAL = "127.0.0.1"


async def transfer(reader, writer):
    try:
        while data := await reader.read(65536):
            writer.write(data)
            await writer.drain()
    except OSError:
        pass
    finally:
        writer.close()


def check_clients(port, client_tls, auth):
    def api(action, args=None, token="", status=200):
        conn = HTTPConnection(HOST, port, timeout=10)
        # Connect only to loopback. Verify the test hostname and the temporary certificate.
        conn.sock = client_tls.wrap_socket(socket.create_connection((LOCAL, port), timeout=10),
                                           server_hostname=HOST)
        headers = {"Content-Type": "application/json", "X-Aegis-Client": "mini-v1",
                   "Origin": "https://servicewechat.com", "Connection": "close"}
        if token:
            headers["Authorization"] = "Bearer " + token
        try:
            conn.request("POST", "/api", json.dumps({"action": action, "args": args or {}}), headers)
            response = conn.getresponse()
            body = json.loads(response.read())
            assert response.status == status, (action, response.status)
            assert response.headers["Cache-Control"] == "no-store"
            return body.get("result")
        finally:
            conn.close()

    assert api("authInfo")["ready"]
    api("paperClaim", status=401)
    first = api("authWechat", {"code": "alice_first"})
    second = api("authWechat", {"code": "bob_second"})
    phone = first["token"]
    assert first["user"]["number"] != second["user"]["number"]
    desk_auth = Identity(auth.root, FakeWeChat())
    desk = DesktopAccess(desk_auth)
    state = {}

    def web(action):
        return desk.request(state, {"action": action, "args": {}, "binding": state.get("binding")})

    qr = web("authStart")["qr"]
    scene = desk_auth.wx.scene
    assert api("authScan", {"scene": scene}, phone)["display"] == qr["display"]
    assert web("authPoll")["qr"]["state"] == "scanned"
    api("authConfirm", {"scene": scene, "approve": True}, second["token"], 400)
    assert api("authConfirm", {"scene": scene, "approve": True}, phone)["state"] == "approved"
    assert web("authPoll")["user"]["number"] == first["user"]["number"]
    assert web("paperClaim")["paper"]["created"]
    claim = api("paperClaim", token=phone)
    assert claim["account"]["cash"] == 1000 and not claim["created"]
    assert api("paperState", token=second["token"])["account"] == dict(
        active=False, gift=1000, revision=0, positions=[], history=[], curve=[])
    print("PASS verified local HTTPS proxy, matching QR digits, distinct users and single credit")
    with connect(f"wss://{HOST}:{port}/stream", sock=socket.create_connection((LOCAL, port), timeout=8),
                 ssl=client_tls, origin="https://servicewechat.com", proxy=None, open_timeout=8,
                 close_timeout=3) as ws:
        ws.send(json.dumps(dict(op="watch", key="", session=phone, symbol="QQQ", interval=5)))
        packet = json.loads(ws.recv(timeout=6))
        assert packet["full"] and packet["symbol"] == "QQQ"
        api("authLogout", {"everywhere": True}, phone)
        api("authMe", token=phone, status=401)
        assert "guest" in web("paperState")
        assert "user" in api("authMe", token=second["token"])
        try:
            for _ in range(6):
                ws.recv(timeout=5)
            raise AssertionError("Revoked subscription was not closed")
        except ConnectionClosed as exc:
            assert exc.rcvd.code == 4401
    print("PASS local WSS, snapshot, sign-out, HTTP 401, WSS 4401, second user stays signed in")


async def run(root):
    openssl = shutil.which("openssl")
    if not openssl:
        raise SystemExit("此项独立复测需要在 PATH 中提供 OpenSSL。")
    cert, key = root / "test.crt", root / "test.key"
    subprocess.run([openssl, "req", "-x509", "-newkey", "rsa:2048", "-nodes", "-keyout", str(key),
                    "-out", str(cert), "-days", "1", "-subj", "/CN=" + HOST, "-addext",
                    "subjectAltName=DNS:" + HOST, "-addext", "basicConstraints=critical,CA:TRUE"],
                   check=True, capture_output=True, timeout=15)
    tls = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
    tls.load_cert_chain(cert, key)
    client_tls = ssl.create_default_context(cafile=str(cert))

    def offline(port):
        raise ConnectionRefusedError

    auth = store(root)
    feed = OpenDFeed(connector=offline)
    app = create_app(public=HOST, access=MobileAccess(auth, feed))
    sock = socket.socket()
    sock.bind((LOCAL, 0))
    port = sock.getsockname()[1]
    server = uvicorn.Server(uvicorn.Config(app, host=LOCAL, port=port, proxy_headers=False,
                                           access_log=False, log_level="error"))
    worker = threading.Thread(target=server.run, kwargs={"sockets": [sock]}, daemon=True)
    worker.start()

    async def proxy(reader, writer):
        # Only one HTTP request or one upgraded stream per test connection.
        try:
            header = await asyncio.wait_for(reader.readuntil(b"\r\n\r\n"), timeout=8)
            if not header.startswith((b"POST /api ", b"GET /stream ")):
                return
            upstream, out = await asyncio.open_connection(LOCAL, port)
            clean = [line for line in header.split(b"\r\n")
                     if line and not line.lower().startswith((b"x-forwarded-", b"x-real-ip:"))]
            out.write(b"\r\n".join(clean) + b"\r\nX-Forwarded-Proto: https\r\nX-Real-IP: 127.0.0.1\r\n\r\n")
            await out.drain()
            await asyncio.gather(transfer(reader, out), transfer(upstream, writer))
        finally:
            writer.close()

    try:
        deadline = time.monotonic() + 12
        while not server.started:
            if time.monotonic() > deadline:
                raise TimeoutError("Gateway startup timeout")
            await asyncio.sleep(.05)
        demo = await asyncio.start_server(proxy, LOCAL, 0, ssl=tls)
        async with demo:
            await asyncio.to_thread(check_clients, demo.sockets[0].getsockname()[1], client_tls, auth)
    finally:
        server.should_exit = True
        worker.join(6)
        feed.close()


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("请使用启用断言的 Python 运行此项检查。")
    with tempfile.TemporaryDirectory(prefix="aegis-tls-") as tmp:
        asyncio.run(run(Path(tmp)))
