"""Cross-process state for the desktop and the private mini-program gateway.

Each authenticated account owns a separate database. A transaction owns the
ledger and its data version, including the once-only virtual funding event.
"""
from contextlib import contextmanager
import hashlib
import json
import math
import os
import sqlite3
import time
from pathlib import Path


def workspace_id(directory):
    """Display-only identifier for spotting two different installations, never a credential."""
    digest = hashlib.sha256(os.path.normcase(str(Path(directory).resolve())).encode()).hexdigest()
    return (digest[:4] + "-" + digest[4:8]).upper()


@contextmanager
def store(dm, *, writing=True):
    directory = dm.data_dir / "practice"
    owner = getattr(dm, "owner_id", None)
    if owner and not (directory / "ledger.sqlite3").is_file():
        raise ValueError("模拟账本缺失，请恢复备份。")
    directory.mkdir(exist_ok=True, parents=True)
    db = sqlite3.connect(directory / "ledger.sqlite3", timeout=15, isolation_level=None)
    try:
        db.execute("PRAGMA synchronous=FULL")
        # One additive migration. All four original tables and their data stay intact.
        if db.execute("SELECT 1 FROM sqlite_master WHERE type='table' AND name='shared'").fetchone() is None:
            db.executescript("""
                BEGIN IMMEDIATE;
                CREATE TABLE IF NOT EXISTS profile(id INTEGER PRIMARY KEY CHECK(id=1), state TEXT NOT NULL);
                CREATE TABLE IF NOT EXISTS events(id INTEGER PRIMARY KEY, record TEXT NOT NULL);
                CREATE TABLE IF NOT EXISTS batches(ticket TEXT PRIMARY KEY, receipt TEXT NOT NULL);
                CREATE TABLE IF NOT EXISTS marks(day TEXT PRIMARY KEY, nav INTEGER NOT NULL);
                CREATE TABLE IF NOT EXISTS shared(name TEXT PRIMARY KEY, value TEXT NOT NULL);
                COMMIT;
            """)
        if owner and read(db, "principal") != owner:
            raise ValueError("账本归属校验未通过，已暂停访问。")
        from .lab_store import upgrade
        upgrade(db, directory)
        db.execute("BEGIN IMMEDIATE" if writing else "BEGIN")
        if owner and read(db, "principal") != owner:
            raise ValueError("账本归属校验未通过，已暂停访问。")
        yield db
        db.commit()
    except BaseException:
        db.rollback()
        raise
    finally:
        db.close()


def read(db, key, fallback=None):
    row = db.execute("SELECT value FROM shared WHERE name=?", (key,)).fetchone()
    return json.loads(row[0]) if row else fallback


def put(db, key, value):
    db.execute("INSERT OR REPLACE INTO shared VALUES(?,?)",
               (key, json.dumps(value, ensure_ascii=False, allow_nan=False)))


def account(db):
    row = db.execute("SELECT state FROM profile WHERE id=1").fetchone()
    if row is None:
        if read(db,"granted") or db.execute("SELECT 1 FROM events LIMIT 1").fetchone():
            raise ValueError("已有资金记录但账户缺失，已暂停操作，请恢复备份。")
        return None
    opening = db.execute("SELECT record FROM events ORDER BY id LIMIT 1").fetchone()
    if not opening or json.loads(opening[0]).get("side")!="gift":
        raise ValueError("模拟账本缺失初始赠金流水，请恢复备份。")
    a = json.loads(row[0])
    if not isinstance(a, dict) or type(a.get("revision")) is not int or a["revision"] < 1:
        raise ValueError("现有模拟账本无法核对，已停止写入，请检查备份。")
    if "selection" not in a:
        a["selection"] = legacy_selection(db)
    from .lab_store import reconcile, check_holds
    reconcile(a)
    check_holds(db, a)
    return a


def legacy_selection(db):
    """Restore the last confirmed strategy on upgrades without rewriting historical receipts."""
    from .practice import fingerprint
    from .practice_strategy import MODES
    for (record,) in db.execute("SELECT receipt FROM batches ORDER BY rowid DESC"):
        receipt = json.loads(record)
        for mode, title in MODES.items():
            if title != receipt.get("source"):
                continue
            for scope in ("cash", "all"):
                intent = {"mode": mode, "scope": scope}
                if fingerprint(intent) == receipt.get("intentHash"):
                    return dict(intent, version=0)
    return selection(None)


def selection(a):
    return (a or {}).get("selection", {"mode": "mixed", "scope": "cash", "version": 0})


def favorites(dm, symbol=None, selected=None):
    """Idempotent per-symbol edits preserve simultaneous changes on another device."""
    known = {a["symbol"] for a in dm.all_assets}
    if symbol is not None and (not isinstance(symbol, str) or type(selected) is not bool or len(symbol)>32):
        raise ValueError("请核对自选代码。")
    if symbol is not None and selected and symbol not in known:
        from .practice_quotes import PracticeQuotes
        if symbol not in PracticeQuotes().book(dm)[0]:
            raise ValueError("请先核对模拟证券或将标的加入自选。")
    with store(dm, writing=symbol is not None) as db:
        items = read(db, "favorites", [])
        if symbol is not None:
            if selected and symbol not in items:
                items.append(symbol)
            elif not selected and symbol in items:
                items.remove(symbol)
            put(db, "favorites", items)
        return items


def workspace_version(dm):
    return {"revision": dm.config_revision, "ledgerRevision": dm.ledger_revision,
            "favorites": favorites(dm)}


def publish_premiums(dm, values):
    """Publish vendor quotes only. Session-specific research overrides stay local."""
    if not isinstance(dm.data_dir, Path):
        return
    valid = {s: float(v) for s, v in values.items() if v is not None and math.isfinite(v)}
    with store(dm) as db:
        put(db, "premium", {"until": time.time() + 300, "prices": valid})


def premiums(db):
    data = read(db, "premium", {})
    return data["prices"] if data.get("until", 0) > time.time() else {}


def version(dm, a, prem, quote_path):
    # No orders, features or chart data on the lightweight foreground poll.
    source = quote_path.stat()
    stamp = [a and a["opened"], a and a["revision"], selection(a), (a or {}).get("autoEpoch", 0),
             dm.fingerprint(), dm.config_revision, source.st_mtime_ns, source.st_size,
             prem, time.strftime("%Y-%m-%d")]
    return hashlib.sha256(json.dumps(stamp, sort_keys=True).encode()).hexdigest()[:24]


def progress(db):
    task = read(db, "refresh", {})
    if task.get("active") and time.time() > task.get("expires", 0):
        task.update(active=False, message="上次更新已中断，可再次更新美股行情")
    return dict(active=task.get("active", False), done=task.get("done", 0),
                total=task.get("total", 0), updated=task.get("updated", 0),
                message=task.get("message", ""))
