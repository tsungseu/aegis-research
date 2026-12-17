"""WeChat login, QR approval, grant idempotency and user isolation across both servers."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json
import os
import secrets
import shutil
import sqlite3
import tempfile
import unittest
from unittest.mock import patch

from src.access import DesktopAccess, MobileAccess
from src.data_manager import DataManager
from src.identity import Identity, LIFETIMES, QR_TTL
from src.practice import PracticeService
from src.wechat import LoginError, RateLimited, SessionExpired, WeChat
from tests.identity_support import FakeWeChat, grant, issue, store, web_state


class IdentityTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.time = 1850557520
        self.auth = store(self.root, clock=lambda: self.time)

    def test_denied_when_unconfigured_and_no_guest_private_data(self):
        auth = Identity(self.root, WeChat())
        mini = MobileAccess(auth)
        self.addCleanup(mini.feed.close)
        for op in ("paperClaim", "home", "save", "groups", "paperTrade", "authMe", "status"):
            with self.assertRaises(SessionExpired):
                mini.request(op, {}, "")
        web = DesktopAccess(auth)
        for op in ("bootstrap", "paperState", "add", "save", "paperAuto"):
            packet = web.request({}, {"action": op})
            self.assertFalse(packet["guest"]["ready"])
            self.assertEqual(set(packet), {"guest", "reason"})
        self.assertFalse((self.root / "data/practice").exists())
        self.assertFalse((self.root / "data/users").exists())
        with self.assertRaises(LoginError):
            auth.start_qr()
        with self.assertRaises(LoginError):
            auth.login("openid-malicious")

    def test_no_plaintext_credentials_and_device_boundary(self):
        code = "alice_" + secrets.token_hex(8)
        token = self.auth.login(code)["token"]
        with self.assertRaises(LoginError):
            self.auth.login(code)
        with self.assertRaises(SessionExpired):
            self.auth.verify(token, "web")
        proof, result = self.auth.start_qr()
        for raw in (code, "offline-alice", token, proof, self.auth.wx._secret, self.auth.wx.scene):
            self.assertNotIn(raw.encode(), self.auth.path.read_bytes())
            self.assertNotIn(raw, json.dumps(result))
        user = self.auth.verify(token, "mini")
        fresh = Identity(self.root, FakeWeChat(), clock=lambda: self.time)
        self.assertEqual(user.uid, fresh.verify(issue(fresh), "mini").uid)
        other = FakeWeChat()
        other.app_id = "wx" + "2"*16
        mismatched = Identity(self.root, other)
        self.assertFalse(mismatched.ready)
        with self.assertRaises(LoginError):
            issue(mismatched)
        self.time += LIFETIMES["mini"]
        with self.assertRaises(SessionExpired):
            self.auth.verify(token, "mini")

    def test_concurrent_first_login_and_code_replay(self):
        with ThreadPoolExecutor(max_workers=5) as pool:
            tokens = list(pool.map(lambda _: issue(self.auth), range(5)))
        self.assertEqual(len({self.auth.verify(t, "mini").uid for t in tokens}), 1)
        self.assertEqual(len(list((self.root / "data/users").iterdir())), 1)
        def attempt(_):
            try:
                return bool(self.auth.login("same_code")["token"])
            except LoginError:
                return False
        with ThreadPoolExecutor(max_workers=4) as pool:
            self.assertEqual(sum(pool.map(attempt, range(4))), 1)

    def test_qr_requires_first_phone_and_browser_proof(self):
        a, a2, b = issue(self.auth), issue(self.auth), issue(self.auth, "bob")
        proof, qr = self.auth.start_qr()
        scene = self.auth.wx.scene
        self.assertEqual(len(scene), 32)
        self.assertEqual(self.auth.poll(proof), ("waiting", None))
        with self.assertRaises(LoginError):
            self.auth.scan(a, scene, True)
        self.assertEqual(self.auth.scan(a, scene)["display"], qr["display"])
        for other in [b, a2]:
            for choice in [None, True, False]:
                with self.assertRaises(LoginError):
                    self.auth.scan(other, scene, choice)
        self.assertEqual(self.auth.poll(proof), ("scanned", None))
        self.auth.scan(a, scene, True)
        for guess in (a, scene, qr["display"], ""):
            self.assertEqual(self.auth.poll(guess), ("expired", None))
        with ThreadPoolExecutor(max_workers=5) as pool:
            attempts = list(pool.map(self.auth.poll, [proof]*5))
        success = [t for state, t in attempts if state == "approved"]
        self.assertEqual(len(success), 1)
        self.assertEqual(self.auth.verify(success[0], "web").uid, self.auth.verify(a, "mini").uid)
        with self.assertRaises(SessionExpired):
            self.auth.verify(success[0], "mini")
        with self.assertRaises(LoginError):
            self.auth.scan(a, scene, True)

    def test_renew_cancel_expiry_and_revocation(self):
        a = issue(self.auth)
        proof, _ = self.auth.start_qr()
        old = self.auth.wx.scene
        fresh, _ = self.auth.start_qr(proof)
        with self.assertRaises(LoginError):
            self.auth.scan(a, old)
        self.auth.scan(a, self.auth.wx.scene)
        self.auth.scan(a, self.auth.wx.scene, False)
        self.assertEqual(self.auth.poll(fresh), ("denied", None))
        proof, _ = self.auth.start_qr()
        self.auth.scan(a, self.auth.wx.scene)
        self.time += QR_TTL
        with self.assertRaises(LoginError):
            self.auth.scan(a, self.auth.wx.scene, True)
        self.assertEqual(self.auth.poll(proof), ("expired", None))
        web = grant(self.auth, a)
        a2 = issue(self.auth)
        proof, _ = self.auth.start_qr()
        self.auth.scan(a, self.auth.wx.scene)
        self.auth.scan(a, self.auth.wx.scene, True)
        self.auth.logout(a, "mini")
        self.assertEqual(self.auth.poll(proof), ("expired", None))
        self.auth.verify(web, "web")
        self.auth.logout(a2, "mini", everywhere=True)
        for t, d in [(a2, "mini"), (a, "mini"), (web, "web")]:
            with self.assertRaises(SessionExpired):
                self.auth.verify(t, d)

    def test_throttle_reset(self):
        for _ in range(2):
            self.auth.throttle("example", "local", 2)
        with self.assertRaises(RateLimited):
            self.auth.throttle("example", "local", 2)
        self.time += 61
        self.auth.throttle("example", "local", 2)

    def test_gateway_error_does_not_echo_secret(self):
        import requests
        with patch("requests.Session.request", side_effect=requests.Timeout("should-never-echo")):
            with self.assertRaises(LoginError) as error:
                WeChat._call("x")
        self.assertNotIn("should-never-echo", str(error.exception))

    def test_missing_registry_does_not_regrant(self):
        issue(self.auth)
        self.auth.path.unlink()
        with self.assertRaises(LoginError):
            Identity(self.root, FakeWeChat())
        self.assertFalse(self.auth.path.exists())

    def test_deploy_overrides_endpoint_and_excludes_secrets(self):
        from wechat_admin import export, host_name
        from src.data_manager import ROOT
        code = self.root / "miniprogram"
        shutil.copytree(ROOT / "miniprogram", code)
        (code / "project.private.config.json").write_text("private", encoding="utf8")
        (code / "env.local.env").write_text("private", encoding="utf8")
        client = self.auth.wx
        client.host = "mini.example.com"
        out = export(client, self.root)
        data = json.loads((out / "project.config.json").read_text(encoding="utf8"))
        self.assertEqual(data["appid"], client.app_id)
        self.assertTrue(data["setting"]["urlCheck"])
        self.assertIn("https://mini.example.com", (out / "config.js").read_text())
        self.assertTrue((out / "pages/auth/index.wxml").is_file())
        self.assertFalse((out / "project.private.config.json").exists())
        self.assertFalse((out / "env.local.env").exists())
        for p in out.rglob("*"):
            if p.is_file():
                self.assertNotIn(client._secret.encode(), p.read_bytes())
        for value in ["http://insecure.example", "https://name@other.example", "https://127.0.0.1",
                      "example.com:8080", "example.com/path", "example.com?key=test", "example.com/#bad"]:
            with self.assertRaises(LoginError):
                host_name(value)
        self.assertEqual(host_name("https://Mini.Example.com/"), client.host)

    def test_reexport_is_clean_and_failed_export_preserves_last_good_client(self):
        from wechat_admin import export
        from src.data_manager import ROOT
        code = self.root / "miniprogram"
        shutil.copytree(ROOT / "miniprogram", code)
        client = self.auth.wx
        client.host = "mini.example.com"
        out = export(client, self.root)
        (out / "project.private.config.json").write_text("old local data", encoding="utf8")
        (code / "utils/local.private.js").write_text("local debug", encoding="utf8")
        client.host = "new.example.com"
        self.assertEqual(export(client, self.root), out)
        self.assertIn("https://new.example.com", (out / "config.js").read_text())
        self.assertFalse((out / "project.private.config.json").exists())
        self.assertFalse((out / "utils/local.private.js").exists())
        previous, = out.parent.glob("previous-*")
        self.assertEqual((previous / "project.private.config.json").read_text(), "old local data")
        shipped = (out / "app.js").read_bytes()
        (code / "app.js").write_bytes(shipped + b"\n// " + client._secret.encode())
        with self.assertRaises(LoginError):
            export(client, self.root)
        self.assertEqual((out / "app.js").read_bytes(), shipped)

    def test_wechat_exchange_and_stable_qr_refresh(self):
        client = WeChat("wx" + "c"*16, secrets.token_hex(16), "trial")
        with patch.object(client, "_call", return_value={"openid": "test-open-id", "session_key": "key"}) as call:
            self.assertEqual(client.exchange("123456"), "test-open-id")
            self.assertEqual(call.call_args.kwargs["params"]["js_code"], "123456")
            call.return_value = {"errcode": 40029, "errmsg": "upstream_error"}
            with self.assertRaises(LoginError) as error:
                client.exchange("123456")
            self.assertNotIn("upstream_error", str(error.exception))
        with patch.object(client, "_call", side_effect=[
                {"access_token": "first", "expires_in": 7200}, {"errcode": 40001},
                {"access_token": "second", "expires_in": 7200}, "image", "image"]) as call:
            self.assertEqual(client.qr_image("a"*32), "image")
            self.assertEqual(client.qr_image("b"*32), "image")
            self.assertEqual(len(call.call_args_list), 5)
            self.assertEqual(call.call_args.kwargs["payload"]["page"], "pages/auth/index")
            self.assertEqual(call.call_args.kwargs["payload"]["env_version"], "trial")
            self.assertFalse(call.call_args.kwargs["payload"]["check_path"])

    @unittest.skipUnless(os.name == "nt", "Windows credential protection")
    def test_private_config_encrypted(self):
        client = self.auth.wx
        client.save(self.root)
        self.assertNotIn(client._secret.encode(), (self.root / "data/identity/wechat.dpapi").read_bytes())
        with patch.dict(os.environ, {}, clear=True):
            self.assertEqual(WeChat.load(self.root)._secret, client._secret)


class AccountIsolation(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.auth = store(self.root)
        self.web = DesktopAccess(Identity(self.root, FakeWeChat()))
        self.phone = MobileAccess(self.auth)
        self.addCleanup(self.phone.feed.close)
        self.a, self.b = issue(self.auth), issue(self.auth, "bob")
        self.wa, self.wb = web_state(self.auth, self.a), web_state(self.auth, self.b)

    def desk(self, state, action, **args):
        return self.web.request(state, dict(action=action, args=args, binding=state["binding"]))

    def mini(self, token, action, **args):
        return self.phone.request(action, args, token)

    def manager(self, token):
        return self.auth.spaces.manager(self.auth.verify(token, "mini"))

    def test_parallel_claims_across_users_and_trade_receipts(self):
        def claim(n):
            if n % 2:
                return self.mini(self.a if n % 4 == 1 else self.b, "paperClaim")
            return self.desk(dict(self.wa if n % 4 == 0 else self.wb), "paperClaim")["paper"]
        with ThreadPoolExecutor(max_workers=6) as pool:
            claims = list(pool.map(claim, range(12)))
        for offset in (0, 2):
            data = [each for i, each in enumerate(claims) if i % 4 in (offset, offset + 1)]
            self.assertEqual(sum(x["created"] for x in data), 1)
            for result in data:
                self.assertEqual(result["account"]["cash"], 1000)
                self.assertEqual(len(result["account"]["history"]), 1)
        self.assertNotEqual(claims[0]["workspace"], claims[2]["workspace"])
        intent = dict(mode="manual", symbol="AAPL", side="buy", quantity="0.2")
        args = {"intent": intent, "revision": claims[0]["account"]["revision"]}
        preview = self.desk(self.wa, "paperPlan", **args)["paper"]
        args["ticket"] = preview["ticket"]
        with self.assertRaises(ValueError):
            self.mini(self.b, "paperTrade", **args)
        self.mini(self.a, "paperTrade", **args)
        self.assertTrue(self.desk(self.wa, "paperTrade", **args)["paper"]["replayed"])
        alice = self.desk(self.wa, "paperState")["paper"]["account"]
        self.assertEqual(alice, self.mini(issue(self.auth), "paperClaim")["account"])
        self.assertEqual(alice["trades"], 1)
        bob = self.desk(self.wb, "paperState")["paper"]["account"]
        self.assertEqual((bob["cash"], bob["positions"], len(bob["history"])), (1000., [], 1))
        with self.assertRaises(ValueError):
            self.mini(self.b, "paperState", user_id=self.auth.verify(self.a, "mini").uid)
        with self.assertRaises(ValueError):
            self.desk(self.wb, "paperClaim", uid="legacy")
        self.assertFalse((self.root / "data/practice").exists())

    def test_both_clients_watchlist_portfolio_and_strategy(self):
        base = self.desk(self.wa, "bootstrap")
        self.assertEqual(self.auth.verify(self.a, "mini").number, base["user"]["number"])
        self.assertNotIn(self.wa["web"], json.dumps(base))
        self.desk(self.wa, "favorite", symbol="SPY", selected=True)
        self.assertEqual(self.mini(self.a, "home")["favorites"], ["SPY"])
        self.mini(self.a, "favorite", symbol="QQQ", selected=True)
        self.assertEqual(self.desk(self.wa, "workspaceVersion")["favorites"], ["SPY", "QQQ"])
        self.assertEqual(self.mini(self.b, "home")["favorites"], [])
        self.desk(self.wa, "favorite", symbol="AAPL", selected=True)
        self.assertIn("AAPL", self.mini(self.a, "paperState")["favorites"])
        self.assertNotIn("AAPL", self.mini(self.b, "paperVersion")["favorites"])
        with self.assertRaises(ValueError):
            self.mini(self.b, "favorite", symbol="../bad", selected=True)
        groups = [dict(name="只属甲", symbols=["QQQ"])]
        self.desk(self.wa, "groups", groups=groups, revision=base["market"]["watchRevision"])
        h = self.mini(self.a, "home")
        self.assertEqual(h["groups"], groups)
        self.assertEqual(self.mini(self.b, "home")["groups"], [])
        self.mini(self.a, "strategySettings", revision=h["revision"], strategy={"momentum_window": 38})
        with self.assertRaises(ValueError):
            self.desk(self.wa, "strategySettings", revision=h["revision"], strategy={"momentum_window": 34})
        book = [dict(symbol="SPY", shares=2., avg_cost_cny=500.)]
        self.desk(self.wa, "save", cash=577., rows=book, revision=h["ledgerRevision"])
        h = self.mini(self.a, "home")
        self.assertEqual(h["defaults"]["momentum_window"], 38)
        self.assertEqual(h["ledger"][0]["shares"], 2)
        self.assertEqual(h["account"]["cash"], 577.)
        self.assertEqual(self.desk(self.wa, "reload")["model"]["options"]["strategy"]["momentum_window"], 38)
        self.mini(self.a, "save", rows=book, revision=h["ledgerRevision"], cash=777.)
        self.assertEqual(self.desk(self.wa, "reload")["model"]["account"]["cash"], 777.)
        other = self.desk(self.wb, "reload")
        self.assertNotEqual(other["model"]["options"]["strategy"]["momentum_window"], 38)
        self.assertEqual(other["model"]["book"], [])
        self.assertNotIn("只属甲", json.dumps(other, ensure_ascii=False))
        self.desk(self.wa, "paperClaim")
        self.mini(self.a, "paperStrategy", mode="etf", scope="all", version=0)
        self.assertEqual(self.desk(self.wa, "paperVersion")["paper"]["selection"]["mode"], "etf")
        self.assertEqual(self.mini(self.b, "paperVersion")["selection"]["mode"], "mixed")

    def test_logout_invalidates_workspace_and_web_session(self):
        self.desk(self.wa, "bootstrap")
        old = self.wa.copy()
        self.desk(self.wa, "authLogout", everywhere=True)
        self.assertFalse(self.wa)
        self.assertIn("guest", self.desk(old, "paperState"))
        self.assertFalse(old)
        with self.assertRaises(SessionExpired):
            self.mini(self.a, "paperState")
        self.assertFalse(self.mini(self.b, "paperState")["account"]["active"])

    def test_worker_settings_and_recovery_are_per_user(self):
        from src.practice_auto import ensure_runner
        for ticket in (self.a, self.b):
            self.mini(ticket, "paperClaim")
        start = self.mini(self.a, "paperVersion")
        with patch("src.practice_auto.ensure_runner") as runner:
            enabled = self.desk(self.wa, "paperAuto", enabled=True, version=start["version"], mode="etf",
                                interval=5, scope="all")["paper"]["auto"]
            self.assertTrue(enabled["enabled"])
            self.assertTrue(self.mini(self.a, "paperVersion")["auto"]["enabled"])
            self.assertFalse(self.desk(self.wb, "paperVersion")["paper"]["auto"]["enabled"])
            self.assertEqual(len(self.auth.spaces.resume(self.auth.accounts())), 1)
            self.assertEqual({c.args[0].owner_id for c in runner.call_args_list},
                             {self.auth.verify(self.a, "mini").uid})
            self.assertFalse(self.mini(self.b, "paperAuto", enabled=False)["auto"]["enabled"])
            self.assertTrue(self.mini(self.a, "paperVersion")["auto"]["enabled"])
            with self.assertRaises(ValueError):
                self.desk(self.wa, "strategySettings", revision=self.manager(self.a).config_revision,
                          strategy={"momentum_window": 42})
            self.assertFalse(self.mini(self.a, "paperAuto", enabled=False)["auto"]["enabled"])
            self.assertEqual(self.auth.spaces.resume(self.auth.accounts()), [])
        worker = ensure_runner(self.manager(self.a))
        worker.thread.join(6)
        self.assertFalse(worker.thread.is_alive())

    def test_partial_restore_and_wrong_ledger_fail_closed(self):
        self.mini(self.a, "paperClaim")
        a = self.manager(self.a).data_dir / "practice/ledger.sqlite3"
        b = self.manager(self.b).data_dir / "practice/ledger.sqlite3"
        shutil.copyfile(a, b)
        with self.assertRaises(ValueError):
            self.mini(self.b, "paperState")
        con = sqlite3.connect(a)
        try:
            con.execute("DELETE FROM profile")
            con.commit()
        finally:
            con.close()
        with self.assertRaises(ValueError):
            self.mini(self.a, "paperClaim")
        a.unlink()
        with self.assertRaises(LoginError):
            self.mini(self.a, "paperClaim")
        self.assertFalse(a.exists())

    def test_legacy_requires_local_binding_to_empty_user(self):
        shutil.copyfile(self.auth.spaces.template, self.root / "config/universe.yaml")
        legacy = DataManager(self.root / "config/universe.yaml", self.root / "data")
        legacy.save_groups([{"name":"原有自选", "symbols":["QQQ"]}], legacy.watch_revision)
        PracticeService().request(legacy, "paperClaim", {})
        a = self.auth.verify(self.a, "mini")
        b = self.auth.verify(self.b, "mini")
        self.assertFalse(self.mini(self.a, "paperState")["account"]["active"])
        self.mini(self.b, "paperClaim")
        with self.assertRaises(LoginError):
            self.auth.bind_legacy(b.number)
        self.auth.bind_legacy(a.number)
        with self.assertRaises(SessionExpired):
            self.mini(self.a, "home")
        new = issue(self.auth)
        self.assertFalse(self.mini(new, "paperClaim")["created"])
        self.assertEqual(self.mini(new, "home")["groups"][0]["name"], "原有自选")
        self.assertEqual(self.mini(self.b, "home")["groups"], [])
        with self.assertRaises(LoginError):
            self.auth.bind_legacy(a.number)
