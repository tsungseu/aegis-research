"""小程序接口的隔离回归。行情与台账均位于系统临时目录。"""
from __future__ import annotations

from http.client import HTTPConnection
import json
from pathlib import Path
import shutil
import socket
import tempfile
import threading
import time
import unittest
from unittest.mock import patch

import numpy as np
import pandas as pd

from src.data_manager import DataManager, ROOT
from src.mobile import MobileService
from src.opend import OpenDFeed

try:
    import uvicorn
    from websockets.sync.client import connect
    from websockets.exceptions import ConnectionClosed
    from mobile_gateway import create_app, _diff
    HAS_MOBILE = True
except ModuleNotFoundError:
    HAS_MOBILE = False


class Workspace:
    def __init__(self, folder, data=True):
        self.root = Path(folder)
        self.config = self.root / "universe.yaml"
        shutil.copyfile(ROOT / "tests/fixtures/universe.yaml", self.config)
        dm = self.make()
        dm.cfg.pop("watch_only", None)
        dm.cfg.pop("watch_groups", None)
        dm.save_config()
        if not data:
            return
        for _, key, level in dm.fx_pairs:
            dates = pd.bdate_range("2024-10-08", periods=405)
            pd.DataFrame({"date": dates, key: level}).to_parquet(dm.fx_dir / f"{key.upper()}.parquet")
        t = np.arange(len(dates))
        for i, a in enumerate(dm.all_assets):
            p = (18 + i)*np.exp(.0005*t + .04*np.sin(.14*t+i))
            sym = a["symbol"]
            self.raw = pd.DataFrame(dict(date=dates, symbol=sym, open=p*.999, high=p*1.003,
                                         low=p*.998, close=p, volume=10000))
            self.raw.to_parquet(dm._parquet_path(sym), index=False)

    def make(self):
        return DataManager(self.config, self.root)


class MobileTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.work = Workspace(temp.name)
        self.s = MobileService(self.work.make)
        self.addCleanup(self.s.feed.close)

    def test_summary_instrument_and_analysis(self):
        h = self.s.request("home", {})
        json.dumps(h, allow_nan=False)
        self.assertFalse(h["opend"]["connected"])
        self.assertNotIn("table", h["account"])
        self.assertEqual(h["ledger"], [])
        self.assertEqual(next(a["futu"] for a in h["assets"] if a["symbol"]=="3033.HK"), "HK.03033")
        day = self.s.request("daily", {"symbol": "US.QQQ"})
        bars = day["bars"]
        self.assertEqual(len(bars), 405)
        self.assertEqual(len(bars), len(day["stops"]))
        self.assertIsNone(day["stops"][18])
        self.assertGreater(day["stops"][19], 0)
        self.assertAlmostEqual(next(r["吊灯止损线"] for r in h["diag"] if r["代码"] == "QQQ"),
                               day["stops"][-1] * h["fx"]["USD"]["last"], places=2)
        self.assertAlmostEqual(bars[0][4], 18.0, places=4)
        self.assertEqual(bars[-1][5], 10000)
        for n in [21, 63, 126]:
            r = self.s.request("analysis", {"symbol": "QQQ", "horizon": n})
            self.assertEqual(len(r["fan"]), n)
            self.assertEqual(r["currency"], "CNY")
            self.assertTrue(all(x["values"][0] == 1 for x in r["years"]))
            self.assertTrue(all(b == sorted(b) for b in r["fan"]))
            json.dumps(r, allow_nan=False)

    def test_study_and_missing_months(self):
        for freq in ("ME", "W-FRI"):
            r = self.s.request("study", {"freq": freq, "years": 1})
            self.assertEqual(len(r["curve"]), r["days"])
            self.assertTrue(r["days"] >= 250)
            self.assertIsNone(r["months"][0][1])
            observed = {x[0][:7] for x in r["curve"]}
            for year in r["months"]:
                for i, value in enumerate(year[1:13], 1):
                    self.assertEqual(value is not None, f"{year[0]}-{i:02}" in observed)
            self.assertTrue(all(m[13] is not None for m in r["months"]))
            self.assertEqual(r["freq"], freq)
            self.assertAlmostEqual(r["curve"][-1][1]-1, r["result"], places=6)
            json.dumps(r, allow_nan=False)

    def test_gateway_rejects_invalid_payloads(self):
        for action, args in (("daily", {"symbol": "SPY/../../FOO"}), ("history", {"symbol": "QQQ", "interval": False}),
                             ("study", {"years": True}), ("study", {"years": 3, "freq": "D"}),
                             ("analysis", {"symbol": "QQQ", "horizon": 99999999}), ("trade", {}), ("account", {}),
                             ("remove", {"symbol": "QQQ"}), ("preview", {"rows": "not a list"})):
            with self.subTest(action=action), self.assertRaises(ValueError):
                self.s.request(action, args)
        for params in [{"symbol": "UNLISTED"}, {"symbols": ["QQQ"]*25}, {"symbols": ["QQQ", None]},
                       {"symbols": "QQQ"}, {"symbol": "QQQ", "interval": "5"}]:
            with self.assertRaises(ValueError):
                self.s.stream_spec(params)

    def test_preview_is_not_a_write_and_save_conflict(self):
        h = self.s.request("home", {})
        row = {"symbol":"QQQ", "shares":20, "avg_cost_cny":140}
        args = {"rows":[row], "cash":15000, "revision":h["ledgerRevision"]}
        a = self.s.request("preview", args)
        self.assertEqual(a["positions"][0]["持有份额"], 20)
        self.assertEqual(a["cash"], 15000)
        self.assertFalse(self.work.make().holdings_path.exists())
        self.s.request("save", args)
        with self.assertRaises(ValueError):
            self.s.request("save", args)
        h2 = self.s.request("home", {})
        self.assertEqual(h2["ledger"][0]["shares"], 20)
        with self.assertRaises(ValueError):
            self.s.request("remove", {"symbol":"QQQ", "revision":h2["revision"]})
        empty = {"rows":[], "cash":0, "revision":h2["ledgerRevision"]}
        with self.assertRaises(ValueError):
            self.s.request("save", empty)
        self.s.request("save", {**empty, "confirmEmpty":True})
        self.assertTrue(self.work.make().load_holdings().empty)

    def test_groups_add_configure_and_remove(self):
        h = self.s.request("home", {})
        args = {"groups":[{"name":"研究池", "symbols":["QQQ"]}], "revision":h["watchRevision"]}
        self.s.request("groups", args)
        with self.assertRaises(ValueError):
            self.s.request("groups", args)
        h2 = self.s.request("home", {})
        self.assertEqual(h2["groups"], args["groups"])
        new = {"symbol":"VTI", "name":"全市场", "market":"US", "currency":"USD", "tv_symbol":"AMEX:VTI",
               "price_scale":1.0, "lot_size":1, "exposure_group":"TOTAL_US", "check_premium":False}
        args = {"symbol":"VTI", "group":"研究池", "strategy": False, "revision":h2["revision"]}
        with patch("src.listing.probe_etf",return_value=(new, self.work.raw.assign(symbol="VTI"))):
            self.s.request("enlist", args)
        h3 = self.s.request("home", {})
        self.assertTrue(next(a["watch_only"] for a in h3["assets"] if a["symbol"]=="VTI"))
        self.assertIn("VTI", h3["groups"][0]["symbols"])
        self.s.request("configure", {**args, "revision":h3["revision"], "strategy":True})
        h4 = self.s.request("home", {})
        self.assertTrue(any(a["代码"]=="VTI" for a in h4["diag"]))
        self.s.request("remove", {"symbol":"VTI", "revision":h4["revision"]})
        self.assertNotIn("VTI", [a["symbol"] for a in self.work.make().all_assets])

    def test_fresh_install(self):
        with tempfile.TemporaryDirectory() as d:
            app = MobileService(Workspace(d, False).make)
            h = app.request("home", {})
            self.assertTrue(h["assets"])
            self.assertIsNone(h["strategyDate"])
            self.assertTrue(all(not x["day"] for x in h["assets"]))
            json.dumps(h, allow_nan=False)
            with self.assertRaises(ValueError):
                app.request("daily", {"symbol":"QQQ"})
            with self.assertRaises(ValueError):
                app.request("study", {})
            app.feed.close()


@unittest.skipUnless(HAS_MOBILE, "Install requirements-mobile.txt for gateway tests")
class GatewayTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.temp = tempfile.TemporaryDirectory()
        cls.work = Workspace(cls.temp.name, False)
        def no_opend(port):
            raise ConnectionRefusedError
        cls.feed = OpenDFeed(connector=no_opend)
        cls.service = MobileService(cls.work.make, feed=cls.feed)
        cls.token = "offline-only-not-a-real-key-" + cls.temp.name[-5:]
        from tests.identity_support import authenticated_gateway
        cls.access, account = authenticated_gateway(cls.temp.name, cls.service)
        cls.bearer = account["token"]
        app = create_app(token=cls.token, access=cls.access)
        sock = socket.socket()
        sock.bind(("127.0.0.1", 0))
        cls.port = sock.getsockname()[1]
        cls.addr = f"127.0.0.1:{cls.port}"
        cls.server = uvicorn.Server(uvicorn.Config(app, host="127.0.0.1", port=cls.port,
                                   access_log=False, log_level="error", proxy_headers=False))
        cls.t = threading.Thread(target=cls.server.run, kwargs={"sockets":[sock]}, daemon=True)
        cls.t.start()
        end = time.monotonic()+8
        while not cls.server.started:
            if time.monotonic() > end:
                raise TimeoutError("gateway not ready")
            time.sleep(.025)

    @classmethod
    def tearDownClass(cls):
        cls.server.should_exit = True
        cls.t.join(5)
        cls.feed.close()
        cls.temp.cleanup()

    def api(self, payload, **extras):
        headers = {"Content-Type":"application/json", "X-Aegis-Client":"mini-v1", "X-Aegis-Key":self.token,
                   "Authorization":"Bearer "+self.bearer, **extras}
        conn = HTTPConnection("127.0.0.1", self.port, timeout=5)
        try:
            conn.request("POST", "/api", payload, headers)
            res = conn.getresponse()
            return res.status, json.loads(res.read())
        finally:
            conn.close()

    def test_pairing_and_payload(self):
        payload = '{"action":"status"}'
        for hdr in [{"X-Aegis-Key":""}, {"Origin":"https://unrelated.example"}, {"X-Aegis-Client":"other"}]:
            self.assertEqual(self.api(payload, **hdr)[0], 403)
        self.assertEqual(self.api(payload, Origin="https://servicewechat.com")[0], 200)
        self.assertEqual(self.api(payload, Origin="http://" + self.addr)[0], 200)
        self.assertEqual(self.api("bad-json")[0], 400)
        self.assertEqual(self.api("A"*65537)[0], 413)
        self.assertEqual(self.api(payload, **{"Content-Type":"text/plain"})[0], 415)
        self.assertNotIn(self.token, str(self.api(payload)[1]))
        with self.assertRaises(ValueError):
            create_app(token="tiny", access=self.access)
        with self.assertRaises(ValueError):
            create_app(token=self.token, public="invalid.example", access=self.access)
        self.assertEqual(self.api(payload, Authorization="")[0], 401)
        self.assertEqual(self.api(payload, Authorization="Bearer " + "a"*43)[0], 401)
        self.assertEqual(self.api('{"action":"authInfo"}', Authorization="")[0], 200)
        self.assertEqual(self.api('{"action":"paperClaim","uid":"legacy"}')[0], 400)

    def test_ws_no_data_reselect_release(self):
        with connect("ws://"+self.addr+"/stream", open_timeout=4, proxy=None) as ws:
            ws.send(json.dumps(dict(op="watch", key=self.token, session=self.bearer, symbol="QQQ", interval=5)))
            r = json.loads(ws.recv(timeout=4))
            self.assertTrue(r["full"])
            self.assertEqual((r["symbol"], r["interval"]), ("QQQ", 5))
            self.assertFalse(r["quotes"])
            self.assertIsNone(r["book"])
            self.assertFalse(r["connected"])
            self.assertFalse(r["ticks"])
            ws.send(json.dumps(dict(op="watch", symbol="SPY", interval=15)))
            for _ in range(4):
                r = json.loads(ws.recv(timeout=4))
                if r["symbol"] == "SPY":
                    break
            self.assertEqual((r["symbol"], r["interval"], r["full"]), ("SPY", 15, True))
        end = time.monotonic()+2
        while self.feed.clients and time.monotonic()<end:
            time.sleep(.02)
        self.assertEqual(self.feed.clients, {})

    def test_forwarded_host_requires_tls_and_loopback_proxy(self):
        from mobile_gateway import authorized
        from types import SimpleNamespace
        host = "mini.example.com"
        headers = {"host":host, "origin":"https://servicewechat.com"}
        scope = SimpleNamespace(headers=headers, client=SimpleNamespace(host="127.0.0.1"))
        self.assertFalse(authorized(scope, "", host, ""))
        headers["x-forwarded-proto"] = "https"
        self.assertTrue(authorized(scope, "", host, ""))
        headers["origin"] = "https://untrusted.example.com"
        self.assertFalse(authorized(scope, "", host, ""))
        headers["origin"] = "https://servicewechat.com"
        scope.client.host = "192.168.1.17"
        self.assertFalse(authorized(scope, "", host, ""))

    def test_wechat_api_and_visitor_boundaries(self):
        def invoke(action, args, **extra):
            return self.api(json.dumps({"action":action,"args":args}), **extra)
        code = "xhr-first_123456"
        status, body = invoke("authWechat", {"code":code}, Authorization="")
        self.assertEqual(status, 200)
        token = body["result"]["token"]
        header = {"Authorization":"Bearer " + token}
        self.assertEqual(invoke("authMe", {}, **header)[1]["result"]["user"], body["result"]["user"])
        self.assertEqual(invoke("authWechat", {"code":code}, Authorization="")[0],400)
        self.assertEqual(invoke("authWechat", {"openid":"arbitrary"}, Authorization="")[0],400)
        self.assertEqual(invoke("authMe", {"uid":"legacy"}, **header)[0],400)
        self.assertEqual(invoke("authConfirm", {"scene":"a"*32,"approve":None}, **header)[0],400)
        self.assertEqual(invoke("authLogout", {"everywhere":False}, **header)[0],200)
        self.assertEqual(invoke("authMe", {}, **header)[0],401)
        for path in ("/research-100usd.html","/data/identity/users.sqlite3","/config/universe.yaml"):
            conn = HTTPConnection("127.0.0.1", self.port, timeout=5)
            try:
                conn.request("GET",path)
                self.assertEqual(conn.getresponse().status,404)
            finally:
                conn.close()

    def test_ws_denied(self):
        for body, code in [(dict(key="", symbol="QQQ"), 4403), (dict(key=self.token, symbol="QQQ"),4401),
                           (dict(key=self.token, session=self.bearer, symbol="UNKNOWN"),4400)]:
            with connect("ws://"+self.addr+"/stream", open_timeout=4, proxy=None) as ws:
                ws.send(json.dumps(dict(op="watch", **body)))
                with self.assertRaises(ConnectionClosed) as exc:
                    ws.recv(timeout=4)
                self.assertEqual(exc.exception.rcvd.code, code)

    def test_stream_revoked_after_phone_logout(self):
        from tests.identity_support import issue
        ticket = issue(self.access.auth)
        with connect("ws://"+self.addr+"/stream", open_timeout=4, proxy=None) as ws:
            ws.send(json.dumps(dict(op="watch", key=self.token, session=ticket, symbol="QQQ", interval=5)))
            self.assertTrue(json.loads(ws.recv(timeout=4))["full"])
            self.access.auth.logout(ticket, "mini")
            with self.assertRaises(ConnectionClosed) as exc:
                for _ in range(8):
                    ws.recv(timeout=5)
            self.assertEqual(exc.exception.rcvd.code, 4401)

    def test_incremental_frames(self):
        r = dict(symbol="QQQ", state="connected", interval=5, quotes={}, ticks=[], book=None, bars=[[1]])
        self.assertTrue(_diff(r, None)["full"])
        self.assertEqual(_diff(r, r), {})
        partial = _diff(dict(r, ticks=[[2]]), r)
        self.assertFalse(partial["full"])
        self.assertNotIn("bars", partial)
        self.assertTrue(_diff(dict(r, state="offline"), r)["full"])


if __name__ == "__main__":
    unittest.main()

