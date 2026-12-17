"""Local preview must be a distinct, opt-in, loopback-only practice identity."""
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
import os
from pathlib import Path
import sqlite3
import tempfile
import unittest
from unittest.mock import patch

from mobile_gateway import create_app
from src.access import DesktopAccess, MobileAccess
from src.identity import Identity
from src.local_preview import same_computer
from src.wechat import LoginError, SessionExpired
from tests.identity_support import issue, store

HOST = "127.0.0.1"
WEB = {"Host": "127.0.0.1:8501", "Origin": "http://127.0.0.1:8501"}
MINI = {"Host": "127.0.0.1:8765", "Origin": "http://127.0.0.1:8765", "Sec-Fetch-Site": "same-origin"}


class LocalPreviewTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.enterContext(patch.dict(os.environ, {k: "" for k in (
            "AEGIS_WX_APP_ID", "AEGIS_WX_APP_SECRET", "AEGIS_PUBLIC_HOST", "AEGIS_KEY", "AEGIS_LAN_IP")}))
        self.wx = store(self.root)
        self.local = Identity(self.root, local=True)
        self.m = MobileAccess(self.local)
        self.addCleanup(self.m.feed.close)
        self.d = DesktopAccess(Identity(self.root, local=True))
        self.session = {}

    def web(self, action, args=None):
        return self.d.request(self.session, {"action": action, "args": args or {},
                              "binding": self.session.get("binding")}, HOST, WEB)

    def mini(self, action, token="", args=None):
        return self.m.request(action, args or {}, token, HOST, MINI)

    def test_local_explicit_only_and_not_a_wechat_method(self):
        for identity in (self.wx, Identity(self.root)):
            self.assertNotIn("local", identity.info(False))
            with self.assertRaises(LoginError):
                DesktopAccess(identity).request({}, {"action": "authLocal"}, HOST, WEB)
            mobile = MobileAccess(identity)
            self.addCleanup(mobile.feed.close)
            with self.assertRaises(LoginError):
                mobile.request("authLocal", {}, "", HOST, MINI)
        self.assertTrue(self.mini("authInfo")["local"])
        self.assertFalse(self.mini("authInfo")["ready"])
        with self.assertRaises(LoginError):
            self.mini("authWechat", args={"code": "unavailable"})
        with self.assertRaises(LoginError):
            self.web("authStart")
        with self.assertRaises(LoginError):
            self.local.bind_legacy("123456789ABC")
        with self.assertRaises(ValueError):
            self.mini("authLocal", args={"number": "123456789ABC"})
        with self.assertRaises(ValueError):
            self.web("authLocal", {"uid": "legacy"})
        self.assertEqual(len(self.local.accounts()), 0)

    def test_local_host_and_origin_must_match_without_proxy(self):
        self.assertTrue(same_computer(HOST, WEB))
        self.assertTrue(same_computer("::1", {"Host": "localhost:8765", "Origin": "http://localhost:8765"}))
        for peer, headers in [
            ("192.168.0.10", MINI), ("", MINI), (HOST, {}), (HOST, {"Host": MINI["Host"]}),
            (HOST, dict(MINI, Origin="https://servicewechat.com")),
            (HOST, dict(MINI, Origin="http://127.0.0.1:8764")),
            (HOST, {"Host": "127.0.0.1.example.com", "Origin": "http://127.0.0.1.example.com"}),
            (HOST, {**MINI, "Sec-Fetch-Site": "cross-site"}),
            *[(HOST, {**WEB, key: "127.0.0.1"}) for key in
              ("Forwarded", "X-Real-IP", "x-forwarded-For", "X-Forwarded-Proto", "Via")],
        ]:
            with self.subTest(peer=peer, headers=headers):
                self.assertFalse(same_computer(peer, headers))
                with self.assertRaises(LoginError):
                    self.m.request("authLocal", {}, "", peer, headers)
                with self.assertRaises(LoginError):
                    self.d.request({}, {"action": "authLocal"}, peer, headers)
        self.assertFalse(self.local.accounts())

    def test_production_or_paired_configuration_refuses_local_mode(self):
        for key in ["AEGIS_PUBLIC_HOST", "AEGIS_WX_APP_ID", "AEGIS_WX_APP_SECRET", "AEGIS_KEY", "AEGIS_LAN_IP"]:
            with patch.dict(os.environ, {key: "configured"}), self.assertRaises(LoginError):
                Identity(self.root, local=True)
        for options in [dict(public="example.com"), dict(token="x" * 32)]:
            with self.assertRaises(ValueError):
                create_app(access=self.m, **options)
        (self.root / "data/identity/wechat.dpapi").touch()
        with self.assertRaises(LoginError):
            Identity(self.root, local=True)
        with self.assertRaises(LoginError):
            self.mini("authLocal")

    def test_one_account_distinct_sessions_shared_once_only_credit_and_restart(self):
        first = self.web("authLocal")
        self.assertNotIn("token", first)
        self.assertTrue(first["user"]["local"])
        second = self.mini("authLocal")
        self.assertEqual(first["user"]["number"], second["user"]["number"])
        self.assertNotEqual(self.session["web"], second["token"])
        self.assertEqual(self.web("paperState")["paper"]["account"]["active"], False)
        self.assertEqual(self.mini("paperState", second["token"])["account"]["history"], [])
        self.assertTrue(self.mini("paperClaim", second["token"])["created"])
        self.assertFalse(self.web("paperClaim")["paper"]["created"])
        self.assertTrue(self.mini("favorite", second["token"], dict(symbol="AAPL", selected=True)))
        self.assertIn("AAPL", self.web("workspaceVersion")["favorites"])
        self.mini("authLogout", second["token"], {"everywhere": True})
        self.assertIn("guest", self.web("paperState"))
        with self.assertRaises(SessionExpired):
            self.mini("authMe", second["token"])
        reopened = Identity(self.root, local=True)
        fresh = reopened.local_login("web", peer=HOST)
        self.assertEqual(fresh["user"]["number"], first["user"]["number"])
        self.web("authLocal")
        wallet = self.web("paperClaim")["paper"]
        self.assertFalse(wallet["created"])
        self.assertEqual(wallet["account"]["cash"], 1000)
        self.assertEqual([r["side"] for r in wallet["account"]["history"]], ["gift"])

    def test_simultaneous_first_login_shared_identity_and_credit(self):
        def join(i):
            return self.mini("authLocal") if i % 2 else self.d.auth.local_login("mini", peer=HOST)
        with ThreadPoolExecutor(max_workers=5) as pool:
            logins = list(pool.map(join, range(8)))
            grants = list(pool.map(lambda s: self.mini("paperClaim", s["token"]), logins))
        self.assertEqual(len({x["user"]["number"] for x in logins}), 1)
        self.assertEqual(len({x["token"] for x in logins}), 8)
        self.assertEqual(sum(x["created"] for x in grants), 1)
        self.assertTrue(all(x["account"]["cash"] == 1000 for x in grants))
        self.assertEqual(len(self.local.accounts()), 1)
        self.assertEqual(len(self.wx.accounts()), 0)

    def test_cross_mode_session_and_user_data_isolation(self):
        real = issue(self.wx)
        local = self.mini("authLocal")["token"]
        with self.assertRaises(SessionExpired):
            self.wx.verify(local, "mini")
        with self.assertRaises(SessionExpired):
            self.local.verify(real, "mini")
        with self.assertRaises(SessionExpired):
            self.local.verify(local, "web")
        self.mini("paperClaim", local)
        self.mini("favorite", local, dict(symbol="AAPL", selected=True))
        official = MobileAccess(self.wx)
        self.addCleanup(official.feed.close)
        self.assertFalse(official.request("paperState", {}, real)["account"]["active"])
        self.assertNotIn("AAPL", official.request("workspaceVersion", {}, real)["favorites"])
        self.assertNotEqual(self.local.path, self.wx.path)
        with closing(sqlite3.connect(self.local.path)) as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM scans").fetchone()[0], 0)
        self.assertFalse((self.root / "data/practice").exists())
        self.assertFalse((self.root / "data/portfolio_holdings.json").exists())


if __name__ == "__main__":
    unittest.main()
