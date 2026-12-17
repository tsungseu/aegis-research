"""Single Mini Program identity for phone and desktop, with one-time desktop approvals."""
from __future__ import annotations

from contextlib import contextmanager
from functools import lru_cache
import hashlib
import os
from pathlib import Path
import re
import secrets
import sqlite3
import time

from .accounts import Principal, Workspaces, public_quotes
from .data_manager import ROOT
from .local_preview import SWITCH, require_local_workspace
from .wechat import LoginError, RateLimited, SessionExpired, WeChat

QR_TTL = 120
LIFETIMES = {"mini": 14 * 86400, "web": 12 * 3600}
INVALID_QR = "登录码已失效，请在电脑端刷新后重新扫码。"
_SCHEMA = """
CREATE TABLE IF NOT EXISTS settings(name TEXT PRIMARY KEY, value TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS users(
    uid TEXT PRIMARY KEY, number TEXT NOT NULL UNIQUE, subject TEXT NOT NULL UNIQUE,
    space TEXT NOT NULL UNIQUE, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions(
    digest TEXT PRIMARY KEY, uid TEXT NOT NULL REFERENCES users(uid), device TEXT NOT NULL,
    expires INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS devices ON sessions(uid, device);
CREATE INDEX IF NOT EXISTS session_expiry ON sessions(expires);
CREATE TABLE IF NOT EXISTS codes(digest TEXT PRIMARY KEY, expires INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS scans(
    scene TEXT PRIMARY KEY, proof TEXT NOT NULL UNIQUE, display TEXT NOT NULL,
    expires INTEGER NOT NULL, state TEXT NOT NULL, uid TEXT, phone TEXT);
CREATE INDEX IF NOT EXISTS scan_expiry ON scans(expires);
CREATE TABLE IF NOT EXISTS limits(bucket TEXT PRIMARY KEY, attempts INTEGER, expires INTEGER);
"""


def digest(value: str):
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def exact(args, *keys):
    if not isinstance(args, dict) or set(args) != set(keys):
        raise LoginError("登录请求格式无效。")


class Identity:
    def __init__(self, root=ROOT, provider=None, clock=time.time, *, local=False):
        self.root = Path(root)
        self.local = local
        if local:
            require_local_workspace(self.root)
            if provider is not None:
                raise LoginError("本地测试不能接入微信身份服务。")
        self.wx = WeChat() if local else (provider or WeChat.load(root))
        self.issuer = "aegis:local-preview:v1" if local else self.wx.app_id
        self.spaces = Workspaces(root, local=local)
        self.clock = clock
        self.path = self.spaces.area / "identity/users.sqlite3"
        if local and self.path.resolve() != self.path:
            raise LoginError("测试身份库目录异常。")
        self.path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
        users = self.spaces.area / "users"
        if (not self.path.is_file() or not self.path.stat().st_size) and users.is_dir() and any(users.iterdir()):
            raise LoginError("已有用户文件但身份库缺失，已停止创建账户，请恢复完整备份。")
        with self.db() as db:
            db.executescript(_SCHEMA)
            app = db.execute("SELECT value FROM settings WHERE name='issuer'").fetchone()
            self.mismatch = bool(app and (local or self.wx.ready) and app[0] != self.issuer)
            if local and self.mismatch:
                raise LoginError("测试身份库与当前模式不符。")

    @contextmanager
    def db(self, write=False):
        db = sqlite3.connect(self.path, timeout=15, isolation_level=None)
        db.row_factory = sqlite3.Row
        try:
            db.execute("PRAGMA foreign_keys=ON")
            db.execute("BEGIN IMMEDIATE" if write else "BEGIN")
            yield db
            db.commit()
        finally:
            db.close()

    def _now(self):
        return int(self.clock())

    @property
    def ready(self):
        return (self.local or self.wx.ready) and not self.mismatch

    def check(self):
        if self.local:
            raise LoginError("本地测试模式不支持微信身份操作。")
        self.wx.check()
        if self.mismatch:
            raise LoginError("该数仓已绑定其他微信小程序，请核对 AppID。")

    def info(self, include_quotes=True):
        out = {"ready": self.ready and not self.local, "lifetime": QR_TTL}
        if self.local:
            out["local"] = True
        if include_quotes:
            out["quotes"] = public_quotes()
        if not self.ready:
            out["reason"] = "请联系管理员核对绑定的小程序。" if self.mismatch else "管理员尚未配置微信登录。"
        return out

    def _clean(self, db):
        for name in ("sessions", "codes", "scans", "limits"):
            db.execute(f"DELETE FROM {name} WHERE expires<=?", (self._now(),))

    def throttle(self, category, key, maximum):
        now = self._now()
        bucket = digest(category + "/" + key)
        with self.db(True) as db:
            self._clean(db)
            db.execute("""INSERT INTO limits VALUES (?,1,?)
                          ON CONFLICT(bucket) DO UPDATE SET attempts=attempts+1""", (bucket, now + 60))
            n = db.execute("SELECT attempts FROM limits WHERE bucket=?", (bucket,)).fetchone()[0]
        if n > maximum:
            raise RateLimited()

    def _issue(self, db, uid, device):
        token = secrets.token_urlsafe(32)
        expires = self._now() + LIFETIMES[device]
        db.execute("INSERT INTO sessions VALUES(?,?,?,?)", (digest(token), uid, device, expires))
        return token

    def _user(self, db, token, device):
        if not self.ready or not isinstance(token, str) or not re.fullmatch(r"[a-zA-Z0-9_-]{43}", token):
            raise SessionExpired()
        row = db.execute("""SELECT u.uid,u.number,u.space,s.device,s.expires
                            FROM sessions s JOIN users u ON u.uid=s.uid
                            JOIN settings cfg ON cfg.name='issuer' AND cfg.value=?
                            WHERE s.digest=? AND s.device=? AND s.expires>?""",
                         (self.issuer, digest(token), device, self._now())).fetchone()
        if not row:
            raise SessionExpired()
        return Principal(**dict(row), local=self.local)

    def verify(self, token, device):
        with self.db() as db:
            return self._user(db, token, device)

    def login(self, code, *, peer="", previous=""):
        self.check()
        if not isinstance(code, str) or not re.fullmatch(r"[a-zA-Z0-9_-]{6,256}", code):
            raise LoginError("登录凭证格式无效，请重新登录。")
        self.throttle("wx", peer, 40)
        with self.db(True) as db:
            inserted = db.execute("INSERT OR IGNORE INTO codes VALUES(?,?)",
                                  (digest(code), self._now() + 600)).rowcount
            if not inserted:
                raise LoginError("该微信凭证已用过，请重新登录。")
        openid = self.wx.exchange(code)
        subject = digest(self.wx.app_id + "\x00" + openid)
        return self._open_session(subject, "mini", previous)

    def local_login(self, device, *, peer="", previous=""):
        """A single server-chosen, non-transferable practice identity per local installation."""
        if not self.local or device not in LIFETIMES:
            raise LoginError("本服务未开放本地测试登录。")
        require_local_workspace(self.root)
        self.throttle("preview", peer, 40)
        return self._open_session(digest(self.issuer), device, previous)

    def _open_session(self, subject, device, previous):
        with self.db(True) as db:
            db.execute("INSERT OR IGNORE INTO settings VALUES('issuer',?)", (self.issuer,))
            if db.execute("SELECT value FROM settings WHERE name='issuer'").fetchone()[0] != self.issuer:
                raise LoginError("该数仓已绑定其他微信小程序。")
            row = db.execute("SELECT uid FROM users WHERE subject=?", (subject,)).fetchone()
            if row:
                uid = row["uid"]
            else:
                uid = secrets.token_hex(16)
                number = secrets.token_hex(6).upper()
                db.execute("INSERT INTO users VALUES(?,?,?,?,?)", (uid, number, subject, uid, self._now()))
                self.spaces.create(uid)
            if previous:
                self._revoke(db, digest(previous), False)
            token = self._issue(db, uid, device)
            return {"token": token, "user": self._user(db, token, device).public()}

    @staticmethod
    def _revoke(db, key, everywhere):
        if everywhere:
            db.execute("DELETE FROM scans WHERE uid=(SELECT uid FROM sessions WHERE digest=?)", (key,))
            db.execute("DELETE FROM sessions WHERE uid=(SELECT uid FROM sessions WHERE digest=?)", (key,))
        else:
            db.execute("DELETE FROM scans WHERE phone=?", (key,))
            db.execute("DELETE FROM sessions WHERE digest=?", (key,))

    def logout(self, token, device, everywhere=False):
        if type(everywhere) is not bool:
            raise LoginError("无效的退出操作。")
        with self.db(True) as db:
            self._user(db, token, device)
            self._revoke(db, digest(token), everywhere)
        return {"signedOut": True}

    def cancel(self, proof):
        if proof:
            with self.db(True) as db:
                db.execute("DELETE FROM scans WHERE proof=?", (digest(proof),))

    def start_qr(self, old="", peer=""):
        self.check()
        self.throttle("qr", peer, 18)
        self.throttle("all-qr", "all", 180)
        self.cancel(old)
        scene = secrets.token_urlsafe(24)  # Exactly 32 scene-safe characters. Not a session.
        proof = secrets.token_urlsafe(32)  # Stays in the initiating Streamlit server session.
        display = f"{secrets.randbelow(1000000):06d}"
        image = self.wx.qr_image(scene)
        expires = self._now() + QR_TTL
        with self.db(True) as db:
            db.execute("INSERT INTO scans VALUES(?,?,?,?, 'waiting', NULL, NULL)",
                       (digest(scene), digest(proof), display, expires))
        return proof, {"image": image, "display": display, "expires": expires, "ttl": QR_TTL, "state": "waiting"}

    def scan(self, token, scene, approve=None):
        if not isinstance(scene, str) or not re.fullmatch(r"[A-Za-z0-9_-]{32}", scene):
            raise LoginError(INVALID_QR)
        if approve is not None and type(approve) is not bool:
            raise LoginError("需要在微信内明确确认或取消。")
        with self.db(True) as db:
            user = self._user(db, token, "mini")
            row = db.execute("SELECT * FROM scans WHERE scene=? AND expires>?",
                             (digest(scene), self._now())).fetchone()
            if not row or row["state"] not in {"waiting", "scanned"}:
                raise LoginError(INVALID_QR)
            if row["state"] == "waiting":
                if approve is not None:
                    raise LoginError("请先扫码核对本次登录。")
                db.execute("UPDATE scans SET state='scanned',uid=?,phone=? WHERE scene=?",
                           (user.uid, digest(token), row["scene"]))
            elif row["uid"] != user.uid or row["phone"] != digest(token):
                raise LoginError(INVALID_QR)
            state = "scanned"
            if approve is not None:
                state = "approved" if approve else "denied"
                db.execute("UPDATE scans SET state=? WHERE scene=?", (state, row["scene"]))
            return {"state": state, "display": row["display"], "expires": row["expires"],
                    "ttl": row["expires"] - self._now(), "user": user.public()}

    def poll(self, proof):
        """One atomic handoff. Neither a scene nor a comparison number can redeem a QR."""
        self.check()
        with self.db(True) as db:
            row = db.execute("SELECT * FROM scans WHERE proof=? AND expires>?",
                             (digest(proof), self._now())).fetchone()
            if not row:
                return "expired", None
            state = row["state"]
            if state in ("waiting", "scanned"):
                return state, None
            db.execute("DELETE FROM scans WHERE proof=?", (row["proof"],))
            phone = db.execute("SELECT 1 FROM sessions WHERE digest=? AND uid=? AND device='mini' AND expires>?",
                               (row["phone"], row["uid"], self._now())).fetchone()
            if state != "approved" or not phone:
                return "denied", None
            return "approved", self._issue(db, row["uid"], "web")

    def accounts(self):
        with self.db() as db:
            rows = db.execute("SELECT uid,number,space FROM users").fetchall()
        return [Principal(**dict(r), device="runner", expires=0, local=self.local) for r in rows]

    def bind_legacy(self, number):
        """Local, offline administrative command only. No equivalent HTTP/RPC route."""
        if self.local:
            raise LoginError("本地测试账户不得绑定旧账本。")
        from . import practice_sync as sync
        from .data_manager import DataManager
        from .practice_auto import enabled
        with self.db(True) as db:
            if db.execute("SELECT 1 FROM users WHERE space='legacy'").fetchone():
                raise LoginError("原有账本已绑定，不能再次分配。")
            row = db.execute("SELECT uid,number,space FROM users WHERE number=?", (number,)).fetchone()
            if not row:
                raise LoginError("未找到该用户编号，请先用微信登录。")
            user = Principal(**dict(row), device="admin", expires=0)
            dm = self.spaces.manager(user)
            if dm.holdings_path.exists() or dm.config_path.read_bytes() != self.spaces.template.read_bytes():
                raise LoginError("该账户已有个人配置或持仓，不能覆盖。")
            with sync.store(dm, writing=False) as ledger:
                if (sync.account(ledger) or sync.read(ledger, "granted") or
                        ledger.execute("SELECT 1 FROM events LIMIT 1").fetchone()):
                    raise LoginError("该用户已领取资金或产生流水，不能合并。")
                if sync.read(ledger, "favorites") or (dm.data_dir / "practice/us_daily.parquet").exists():
                    raise LoginError("该账户已有星标或自定义行情，不能覆盖。")
            if not (self.root / "data/practice/ledger.sqlite3").is_file():
                raise LoginError("没有原有模拟账本。")
            legacy = DataManager(self.root / "config/universe.yaml", self.root / "data")
            with sync.store(legacy) as ledger:
                if enabled(ledger) or not sync.account(ledger):
                    raise LoginError("请核对原有账本并先关闭自动交易。")
                if sync.read(ledger, "principal") not in (None, user.uid):
                    raise LoginError("原有账本已绑定其他账户。")
                sync.put(ledger, "principal", user.uid)
            db.execute("UPDATE users SET space='legacy' WHERE uid=?", (user.uid,))
            db.execute("DELETE FROM sessions WHERE uid=?", (user.uid,))
            db.execute("DELETE FROM scans WHERE uid=?", (user.uid,))


@lru_cache(maxsize=1)
def identity():
    return Identity(local=os.environ.get(SWITCH) == "1")
