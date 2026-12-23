"""Transactional extensions of the private SQLite practice ledger, schema 2."""
from __future__ import annotations

import contextlib
import hashlib
import json
import math
from pathlib import Path
import re
import sqlite3
import time
from uuid import uuid4

VERSION = 2

DDL = """
CREATE TABLE IF NOT EXISTS request_receipt (
    scope TEXT NOT NULL, request_id TEXT NOT NULL, digest TEXT NOT NULL, result TEXT NOT NULL,
    PRIMARY KEY(scope,request_id));
CREATE TABLE IF NOT EXISTS preview (
    id TEXT PRIMARY KEY, scope TEXT NOT NULL, expires REAL NOT NULL, payload TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS preview_expiration ON preview(expires);
CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY, scope TEXT NOT NULL, symbol TEXT NOT NULL, state TEXT NOT NULL,
    day TEXT NOT NULL, origin TEXT NOT NULL, decision_id TEXT, record TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS order_state ON orders(scope,state,symbol);
CREATE INDEX IF NOT EXISTS order_decision ON orders(scope,decision_id);
CREATE TABLE IF NOT EXISTS order_event (
    seq INTEGER PRIMARY KEY, order_id TEXT NOT NULL, revision INTEGER NOT NULL,
    record TEXT NOT NULL, UNIQUE(order_id,revision));
CREATE TABLE IF NOT EXISTS holds (
    order_id TEXT PRIMARY KEY, scope TEXT NOT NULL, cash INTEGER NOT NULL CHECK(cash>=0),
    units INTEGER NOT NULL CHECK(units>=0),symbol TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS fills (
    id TEXT PRIMARY KEY, order_id TEXT NOT NULL, scope TEXT NOT NULL, quote_id TEXT NOT NULL,
    record TEXT NOT NULL, UNIQUE(order_id,quote_id));
CREATE INDEX IF NOT EXISTS fills_scope ON fills(scope,order_id);
CREATE TABLE IF NOT EXISTS execution_slot (
    scope TEXT NOT NULL, slot TEXT NOT NULL, result TEXT NOT NULL, PRIMARY KEY(scope,slot));
CREATE TABLE IF NOT EXISTS watch_group (
    id TEXT PRIMARY KEY, revision INTEGER NOT NULL, name TEXT NOT NULL, members TEXT NOT NULL,
    deleted INTEGER NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS group_version (
    group_id TEXT NOT NULL, revision INTEGER NOT NULL, record TEXT NOT NULL, PRIMARY KEY(group_id,revision));
CREATE TABLE IF NOT EXISTS strategy (
    id TEXT PRIMARY KEY, revision INTEGER NOT NULL, name TEXT NOT NULL, rules TEXT NOT NULL, latest INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS strategy_version (
    strategy_id TEXT NOT NULL, version INTEGER NOT NULL, created TEXT NOT NULL, name TEXT NOT NULL,
    rules TEXT NOT NULL, PRIMARY KEY(strategy_id,version));
CREATE TABLE IF NOT EXISTS decision_round (
    id TEXT PRIMARY KEY, scope TEXT NOT NULL, slot TEXT NOT NULL, day TEXT NOT NULL, kind TEXT NOT NULL,
    strategy TEXT NOT NULL, version INTEGER NOT NULL, record TEXT NOT NULL, UNIQUE(scope,slot));
CREATE INDEX IF NOT EXISTS round_search ON decision_round(scope,day,strategy,version);
CREATE TABLE IF NOT EXISTS candidate_result (
    decision_id TEXT NOT NULL, symbol TEXT NOT NULL, result TEXT NOT NULL, rank INTEGER,
    record TEXT NOT NULL, PRIMARY KEY(decision_id,symbol));
CREATE INDEX IF NOT EXISTS candidate_search ON candidate_result(symbol,decision_id);
CREATE INDEX IF NOT EXISTS candidate_result_search ON candidate_result(decision_id,result,rank,symbol);
CREATE TABLE IF NOT EXISTS data_manifest (
    id TEXT PRIMARY KEY, symbol TEXT NOT NULL, period TEXT NOT NULL, source TEXT NOT NULL, digest TEXT NOT NULL,
    active INTEGER NOT NULL, record TEXT NOT NULL, UNIQUE(symbol,period,source,digest));
CREATE INDEX IF NOT EXISTS data_coverage ON data_manifest(symbol,period,active);
CREATE TABLE IF NOT EXISTS research_job (
    id TEXT PRIMARY KEY, status TEXT NOT NULL, updated REAL NOT NULL, request TEXT NOT NULL, record TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS replay_session (
    id TEXT PRIMARY KEY, revision INTEGER NOT NULL, status TEXT NOT NULL, record TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS upload (
    id TEXT PRIMARY KEY, created REAL NOT NULL, size INTEGER NOT NULL, name TEXT NOT NULL, preview TEXT);
"""


def dump(x):
    return json.dumps(x, ensure_ascii=False, separators=(",", ":"), allow_nan=False)


def digest(x):
    return hashlib.sha256(json.dumps(x, sort_keys=True, ensure_ascii=False, allow_nan=False,
                                      separators=(",", ":")).encode()).hexdigest()


class LabError(ValueError):
    def __init__(self, message, code="INVALID", field="", current=None):
        super().__init__(message)
        self.code, self.field, self.current = code, field, current

    def details(self):
        return dict(code=self.code, field=self.field, currentRev=self.current,
                    retryable=self.code in ("TEMPORARY", "STALE_QUOTE"), traceId=uuid4().hex[:16])


def check_fields(args, required=(), optional=()):
    if not isinstance(args, dict) or set(required)-args.keys() or args.keys()-set(required)-set(optional):
        raise LabError("请核对操作参数，不能指定账户、行情或成交结果。")


def integer(n, low=0, high=10**9, field="数值"):
    if type(n) is not int or not low <= n <= high:
        raise LabError(f"{field}须为 {low} 至 {high} 的整数", field=field)
    return n


def identifier(s):
    if not isinstance(s, str) or not re.fullmatch(r"[A-Za-z0-9:_-]{1,100}", s):
        raise LabError("请求编号无效。")
    return s


def expect(rev, expected, label="账户"):
    if type(rev) is not int or rev != expected:
        raise LabError(f"{label}已在另一端变化，请刷新后重新核对。", "STALE_REV", current=expected)


def private():
    raise LabError("记录不可用或不属于当前账户。", "NOT_FOUND")


def journal_digest(db):
    """Hash logical records independently of the SQLite page layout and WAL."""
    h = hashlib.sha256()
    for name, in db.execute("SELECT name FROM sqlite_master WHERE type='table' "
                            "AND name NOT LIKE 'sqlite_%' ORDER BY name"):
        if not re.fullmatch("[a-zA-Z_0-9]+", name):
            raise LabError("无法验证账本数据表。")
        h.update(dump(name).encode())
        where = " WHERE name!='migration020'" if name=="shared" else ""
        for row in db.execute(f'SELECT * FROM "{name}"'+where+" ORDER BY rowid"):
            h.update(dump(row).encode())
            h.update(b"\n")
    return h.hexdigest()


def _index_old_trades(db):
    """Add searchable fills for pre-beta events, leaving the source rows intact."""
    from .order_bookkeeping import book_legacy
    for number, raw in db.execute("SELECT id,record FROM events ORDER BY id"):
        entry=json.loads(raw)
        if entry.get("side") not in ("buy","sell"):
            continue
        entry.setdefault("orderId", f"legacy-{number}")
        entry.setdefault("fillId", f"legacy-{number}")
        if db.execute("SELECT 1 FROM orders WHERE id=?", (entry["orderId"],)).fetchone():
            continue
        for key in ("origin","why","source","quoteSource","name","time","day","currency"):
            entry.setdefault(key, "当时未记录")
        entry["legacy"]=True
        book_legacy(db,entry)


def upgrade(db, directory: Path):
    """Called before the caller's transaction. A simultaneous opener may have migrated first."""
    version = db.execute("PRAGMA user_version").fetchone()[0]
    if version == VERSION:
        return
    if version > VERSION:
        raise LabError("账本来自更新版本，已禁止降级写入。")
    db.execute("BEGIN IMMEDIATE")
    try:
        if db.execute("PRAGMA user_version").fetchone()[0] == VERSION:
            db.commit()
            return
        original = db.execute("SELECT state FROM profile WHERE id=1").fetchone()
        has_events = db.execute("SELECT 1 FROM events LIMIT 1").fetchone()
        if bool(original)!=bool(has_events) or (not original and db.execute(
                "SELECT 1 FROM shared WHERE name='granted' AND value='true'").fetchone()):
            raise LabError("开户记录不完整，请恢复账本备份。")
        backup = None
        if original or has_events or db.execute("SELECT 1 FROM shared LIMIT 1").fetchone():
            if db.execute("PRAGMA quick_check").fetchone()[0] != "ok":
                raise LabError("账本完整性异常，请使用备份恢复。")
            if original:
                reconcile(json.loads(original[0]))
            # An IMMEDIATE transaction prevents writes. A separate read handle can
            # still obtain a consistent snapshot including committed WAL frames.
            old_digest = journal_digest(db)
            backup = directory / "ledger.before-020.sqlite3"
            if backup.is_symlink():
                raise LabError("备份路径不能使用链接。")
            if backup.exists():
                with contextlib.closing(sqlite3.connect(backup.resolve().as_uri()+"?mode=ro",uri=True)) as prior:
                    if prior.execute("PRAGMA integrity_check").fetchone()[0]!="ok":
                        raise LabError("升级前备份损坏，已暂停升级。")
                    if journal_digest(prior)!=old_digest:
                        backup=directory / ("ledger.before-020."+uuid4().hex+".sqlite3")
            if not backup.exists():
                tmp = backup.with_suffix("."+uuid4().hex+".tmp")
                src = sqlite3.connect(directory/"ledger.sqlite3")
                dest = sqlite3.connect(tmp)
                try:
                    src.backup(dest)
                    if dest.execute("PRAGMA integrity_check").fetchone()[0] != "ok" or journal_digest(dest)!=old_digest:
                        raise LabError("升级前备份未通过校验。")
                finally:
                    dest.close()
                    src.close()
                tmp.replace(backup)
        for sql in DDL.split(";"):
            if sql.strip():
                db.execute(sql)
        if original:
            db.execute("INSERT OR IGNORE INTO shared VALUES('granted','true')")
            _index_old_trades(db)
        if backup:
            db.execute("INSERT OR REPLACE INTO shared VALUES('migration020',?)",
                       (dump(dict(backup=backup.name,original=old_digest,baseline=journal_digest(db))),))
        db.execute("PRAGMA user_version=2")
        db.commit()
    except BaseException:
        db.rollback()
        raise


def reconcile(a):
    if not a:
        return
    hp = a["holdings"]
    if (type(a["cash"]) is not int or a["cash"] < 0 or
            any(p["units"] <= 0 or p["cost"] < 0 for p in hp.values()) or
            a["cash"] + sum(x["cost"] for x in hp.values()) != 1_000_000_000 + a["realized"]):
        raise LabError("账户成本核对失败，请先从备份恢复。")
    if available(a) < 0 or any(sellable(a, h["symbol"]) < 0 for h in a.get("holds", {}).values()):
        raise LabError("现金或份额冻结异常，已停止写入。")


def available(a):
    return a["cash"] - sum(h["cash"] for h in a.get("holds", {}).values())


def sellable(a, s):
    return a["holdings"].get(s, {}).get("units", 0) - sum(
        h["units"] for h in a.get("holds", {}).values() if h["symbol"] == s)


def check_holds(db, a, scope="account"):
    expected = {k: dict(symbol=s, cash=c, units=u) for k, s, c, u in db.execute(
        "SELECT order_id,symbol,cash,units FROM holds WHERE scope=?", (scope,))}
    if expected != (a or {}).get("holds", {}):
        raise LabError("委托与冻结记录不一致，请暂停操作并核对账本。")


def bump(db):
    db.execute("INSERT INTO shared VALUES('labRevision','1') ON CONFLICT(name) DO UPDATE SET value="
               "CAST(CAST(value AS INTEGER)+1 AS TEXT) WHERE name='labRevision'")


def receipt(db, scope, rid, op, args, apply):
    rid = identifier(rid)
    fingerprint = digest([op, args])
    prior = db.execute("SELECT digest,result FROM request_receipt WHERE scope=? AND request_id=?",
                       (scope, rid)).fetchone()
    if prior:
        if prior[0] != fingerprint:
            raise LabError("同一请求编号不能用于其他操作。", "REPLAY_CONFLICT")
        return dict(json.loads(prior[1]), replayed=True)
    result = apply()
    db.execute("INSERT INTO request_receipt VALUES(?,?,?,?)", (scope, rid, fingerprint, dump(result)))
    bump(db)
    return dict(result, replayed=False)


def preview(db, scope, op, payload, ttl=120):
    now = time.time()
    db.execute("DELETE FROM preview WHERE expires<=?", (now,))
    key = uuid4().hex
    db.execute("INSERT INTO preview VALUES(?,?,?,?)", (key, scope, now+ttl, dump([op,payload])))
    return dict(previewId=key, expires=now+ttl)


def take_preview(db, scope, op, key):
    r = db.execute("SELECT payload,expires FROM preview WHERE scope=? AND id=?",
                   (scope, identifier(key))).fetchone()
    if not r or r[1] <= time.time():
        raise LabError("预览过期，请重新试算。", "PREVIEW_EXPIRED")
    name, details = json.loads(r[0])
    if name != op:
        private()
    db.execute("DELETE FROM preview WHERE id=?", (key,))
    return details


def page_cursor(db, token, filters, limit=50):
    """Opaque cursors bind the initial rowid ceiling and filters to this workspace."""
    from .practice_sync import put, read
    integer(limit, 1, 200, "每页数量")
    key = digest(filters)
    if token:
        saved = read(db, "cursor:"+identifier(token))
        if not saved or saved["key"] != key or saved["until"] < time.time():
            private()
        return saved["offset"], saved["ceiling"]
    return 0, None


def next_cursor(db, filters, offset, ceiling):
    from .practice_sync import put
    key = uuid4().hex
    put(db, "cursor:"+key, dict(offset=offset, ceiling=ceiling, key=digest(filters), until=time.time()+1800))
    return key
