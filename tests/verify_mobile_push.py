"""隔离的推送端到端检查。仅在显式执行该脚本时使用测试报文及临时目录。"""
import json
from pathlib import Path
import secrets
import socket
import subprocess
import tempfile
import threading
import time

import uvicorn

from mobile_gateway import create_app
from src.mobile import MobileService
from src.opend import OpenDFeed
from tests.test_mobile import Workspace
from tests.test_opend import OfflineContext, push_packet, sdk
from tests.identity_support import authenticated_gateway


class TestReceiver(MobileService):
    def __init__(self, maker, key):
        self.ctx = OfflineContext()
        self.key = key
        super().__init__(maker, feed=OpenDFeed(connector=lambda _: (sdk, self.ctx)))

    def request(self, action, args):
        if action == "test" and args.get("key") == self.key:
            if args["cmd"] == "burst":
                for key, kind in (("StockQuote", "BasicQot"), ("RTData", "RT"), ("CurKline", "KL"),
                                  ("OrderBook", "OrderBook"), ("Ticker", "Ticker")):
                    cb = self.ctx.handlers[key+"HandlerBase"]
                    cb.on_recv_rsp(push_packet(kind))
            elif args["cmd"] == "offline":
                self.ctx.logged = False
                self.feed.next_check = 0
                self.feed.wake.set()
            elif args["cmd"] == "partial":
                self.ctx = OfflineContext()
                self.ctx.rejected = {"TICKER": "permission denied", "ORDER_BOOK": "permission denied"}
                self.feed.retry = 0
                self.feed.wake.set()
            return {}
        if action not in ("home", "status", "daily"):
            raise ValueError("仅限离线回归。")
        return super().request(action, args)


def main():
    if not sdk:
        raise RuntimeError("安装 requirements-mobile.txt 后再运行。")
    with tempfile.TemporaryDirectory() as tmp, socket.socket() as sock:
        svc = TestReceiver(Workspace(tmp).make, secrets.token_hex(24))
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
        access,account=authenticated_gateway(tmp,svc)
        conf = uvicorn.Config(create_app(access=access), host="127.0.0.1", port=port, proxy_headers=False,
                              log_level="error", access_log=False)
        server = uvicorn.Server(conf)
        thread = threading.Thread(target=server.run, kwargs={"sockets": [sock]}, daemon=True)
        thread.start()
        try:
            deadline = time.monotonic()+10
            while not server.started:
                if time.monotonic() > deadline:
                    raise TimeoutError("temporary server")
                time.sleep(.05)
            cmd = ["node", str(Path(__file__).with_name("mobile_push.cjs"))]
            subprocess.run(cmd, input=json.dumps({"port":port,"key":svc.key,"account":account}), text=True, check=True, timeout=80)
        finally:
            server.should_exit = True
            thread.join(5)
            svc.feed.close()


if __name__ == "__main__":
    main()
