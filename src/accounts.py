"""An authenticated principal owns a complete workspace, including background jobs."""
from __future__ import annotations

from contextlib import contextmanager
from dataclasses import dataclass
from functools import lru_cache
import logging
from pathlib import Path
import re
import shutil
import sqlite3
from types import SimpleNamespace

from .data_manager import DataManager
from . import practice_sync as sync
from .wechat import LoginError


@dataclass(frozen=True)
class Principal:
    uid: str
    number: str
    space: str
    device: str
    expires: int
    local: bool = False

    def public(self):
        # No OpenID, filesystem key, bearer token or QR proof is included.
        result = {"number": self.number, "device": self.device, "expires": self.expires}
        if self.local:
            result["local"] = True
        return result


class Workspaces:
    def __init__(self, root, *, local=False):
        self.root = Path(root).resolve()
        self.local = local
        self.area = self.root / ("data/local-preview" if local else "data")
        if local and (self.area.resolve() != self.area or (self.area / "users").resolve() != self.area / "users"):
            raise LoginError("本地测试目录不能指向其他位置。")
        self.template = self.root / "config/universe.default.yaml"

    def _path(self, space):
        if space == "legacy" and not self.local:
            return self.root
        if not re.fullmatch(r"[a-f0-9]{32}", space):
            raise LoginError("账户目录标识无效。")
        directory = self.area / "users" / space
        if self.local and directory.resolve() != directory:
            raise LoginError("测试账户目录异常，请检查本机配置。")
        return directory

    def create(self, uid):
        """Called only when registering a new user inside the identity transaction."""
        if uid == "legacy":
            raise LoginError("无效账户。")
        root = self._path(uid)
        root.mkdir(mode=0o700, parents=True, exist_ok=False)
        path = root / "config/universe.yaml"
        path.parent.mkdir()
        shutil.copyfile(self.template, path)
        dm = DataManager(path, root / "data")
        # Copy only public price files for the shipped template. No personal
        # universe, journal, sync log, custom US stock search or practice state.
        names = [("market_daily", a["symbol"]) for a in dm.all_assets]
        names += [("fx_rates", key.upper()) for _, key, _ in dm.fx_pairs]
        names += [("indices", "NDX")]
        for directory, symbol in names:
            rel = Path(directory) / (symbol + ".parquet")
            src = self.root / "data" / rel
            if src.is_file():
                dest = dm.data_dir / rel
                dest.parent.mkdir(exist_ok=True)
                shutil.copy2(src, dest)
        with sync.store(dm) as db:
            sync.put(db, "principal", uid)

    def manager(self, user: Principal):
        base = self._path(user.space)
        path = base / "config/universe.yaml"
        directory = base / "data"
        ledger = directory / "practice/ledger.sqlite3"
        if not path.is_file() or not ledger.is_file() or ledger.stat().st_size == 0:
            raise LoginError("账户文件不完整，已暂停访问，请联系管理员恢复备份。")
        dm = DataManager(path, directory)
        dm.owner_id = user.uid
        dm.account_number = user.number
        with sync.store(dm, writing=False):
            pass  # Also verify ownership before serving non-trading reads.
        return dm

    @contextmanager
    def edit(self, user: Principal, action: str):
        """Serialize cross-process read/check/write of this user's YAML and CNY book only."""
        if action not in {"add", "remove", "groups", "enlist", "configure", "save", "favorite",
                          "apply", "restore", "strategySettings"}:
            yield
            return
        db = sqlite3.connect(self._path(user.space) / "data/edit.sqlite3", timeout=30)
        try:
            db.execute("BEGIN IMMEDIATE")
            yield
            db.commit()
        finally:
            db.close()

    def resume(self, accounts):
        from .practice_auto import enabled, ensure_runner
        result = []
        for user in accounts:
            try:
                directory = self._path(user.space) / "data"
                if not (directory / "practice/ledger.sqlite3").is_file():
                    continue
                with sync.store(SimpleNamespace(data_dir=directory, owner_id=user.uid), writing=False) as db:
                    active = enabled(db)
                    pending = db.execute("SELECT 1 FROM holds WHERE scope='account' LIMIT 1").fetchone()
                if active:
                    result.append(ensure_runner(self.manager(user)))
                if pending:
                    from .limit_worker import ensure
                    ensure(self.manager(user))
            except Exception:
                logging.error("部分用户的模拟任务无法恢复，已保持暂停。")
        return result


@lru_cache(maxsize=1)
def public_quotes():
    """Read-only, fixed guest watchlist from the shipped market snapshot only."""
    import pandas as pd
    from .practice_quotes import SEED
    try:
        df = pd.read_parquet(SEED, columns=["symbol", "date", "close"])
        result = []
        for code, name in [("QQQ", "纳斯达克 100 ETF"), ("SPY", "标普 500 ETF"), ("GLD", "黄金 ETF"),
                           ("AAPL", "苹果"), ("NVDA", "英伟达"), ("MSFT", "微软"), ("TSLA", "特斯拉")]:
            frame = df[df.symbol == code].sort_values("date").dropna().tail(60)
            if len(frame) < 2:
                continue
            close = frame.close.tolist()
            result.append({"symbol": code, "name": name, "date": str(frame.date.iloc[-1].date()),
                           "first": str(frame.date.iloc[0].date()), "prices": [round(v, 4) for v in close],
                           "last": round(close[-1], 2), "delta": round(close[-1] / close[-2] - 1, 6)})
        return result
    except (OSError, KeyError, ValueError, ZeroDivisionError):
        return []
