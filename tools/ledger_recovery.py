"""Offline checks and verified copies. The live file is never overwritten.

Stop both Aegis processes before recovery. An independent directory is required
to run a restored account. Preserve config, identity and data files together.
"""
from __future__ import annotations

import argparse
from contextlib import ExitStack, closing
import json
import os
from pathlib import Path
import re
import sqlite3
import sys
import tempfile

ROOT=Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0,str(ROOT))
from src import lab_store as lab, practice_sync as sync


def _open(stack,path,mode="ro"):
    if not path.is_file() or path.is_symlink():
        raise ValueError("指定账本不存在或路径为链接。")
    uri=path.resolve(strict=True).as_uri()+"?mode="+mode
    db=stack.enter_context(closing(sqlite3.connect(uri,uri=True,timeout=2,isolation_level=None)))
    db.execute("PRAGMA trusted_schema=OFF")
    db.execute("BEGIN IMMEDIATE" if mode=="rw" else "BEGIN")
    return db


def inspect(db):
    version=db.execute("PRAGMA user_version").fetchone()[0]
    if version not in (0,1,lab.VERSION) or db.execute("PRAGMA integrity_check").fetchall()!=[("ok",)]:
        raise ValueError("未知版本或完整性检查失败。")
    tables={r[0] for r in db.execute("SELECT name FROM sqlite_master WHERE type='table'")}
    required={"profile","events","batches","marks","shared"}
    if version==lab.VERSION:
        required.update(re.findall(r"CREATE TABLE IF NOT EXISTS (\w+)",lab.DDL))
    if required-tables:
        raise ValueError("缺少必要的账本表。")
    row=db.execute("SELECT state FROM profile WHERE id=1").fetchone()
    a=json.loads(row[0]) if row else None
    lab.reconcile(a)
    gifts=events=trades=cash=fees=0
    for raw, in db.execute("SELECT record FROM events ORDER BY id"):
        event=json.loads(raw)
        side=event["side"]
        gifts+=side=="gift"
        trades+=side in ("buy","sell")
        events+=1
        change=round(event["delta"]*1_000_000)
        if side=="gift" and (events!=1 or change!=1_000_000_000):
            raise ValueError("赠金金额或顺序异常。")
        cash+=change
        fees+=round(event.get("fee",0)*1_000_000)
        if cash!=round(event["cash"]*1_000_000):
            raise ValueError("单笔流水余额不一致。")
    if (gifts!=int(bool(a)) or (not a and (events or sync.read(db,"granted"))) or
            (a and (cash!=a["cash"] or fees!=a["fees"] or trades!=a["trades"]))):
        raise ValueError("账户、流水或赠金记录不一致。")
    if version==lab.VERSION:
        lab.check_holds(db,a)
        if db.execute("""SELECT 1 FROM orders o LEFT JOIN holds h ON h.order_id=o.id
                         WHERE (o.state IN ('open','partial')) != (h.order_id IS NOT NULL)
                         OR (h.order_id IS NOT NULL AND (h.scope!=o.scope OR h.symbol!=o.symbol))
                         UNION ALL SELECT 1 FROM holds h LEFT JOIN orders o ON o.id=h.order_id
                         WHERE o.id IS NULL LIMIT 1""").fetchone():
            raise ValueError("委托和冻结缺少对应项。")
        if db.execute("SELECT count(*) FROM fills WHERE scope='account'").fetchone()[0]!=trades:
            raise ValueError("分笔成交与资金流水数量不一致。")
    marker=sync.read(db,"migration020",{})
    digest=lab.journal_digest(db)
    return dict(version=version,events=events,gifts=gifts,trades=trades,cashMicros=cash,
                feesMicros=fees,openOrders=len((a or {}).get("holds",{})),
                authorized=bool(sync.read(db,"auto",{}).get("enabled")),digest=digest,
                unchangedAfterMigration=bool(marker and marker["baseline"]==digest))


def recover(source,mode="inspect",dest=None):
    if mode not in ("inspect","snapshot","rollback","forward"):
        raise ValueError("未知恢复方式。")
    source=Path(source)
    with ExitStack() as stack:
        if mode!="inspect":
            if not dest:
                raise ValueError("必须指定新的输出文件。")
            target=Path(dest)
            if target.is_symlink() or target.exists() or any(Path(str(target)+s).exists() for s in ("-wal","-shm","-journal")):
                raise ValueError("目标文件或关联日志已存在，禁止覆盖。")
            # Hold off any writers during validation, backup and publication.
            _open(stack,source,"rw")
        current=_open(stack,source)
        info=inspect(current)
        if mode=="inspect":
            return info
        selected=current
        if mode=="rollback":
            if not info["unchangedAfterMigration"] or info["version"]!=lab.VERSION:
                raise ValueError("无法证明升级后无新写入，禁止降级。请保留增量并执行 forward。")
            marker=sync.read(current,"migration020")
            if not re.fullmatch(r"ledger\.before-020(?:\.[a-f0-9]{32})?\.sqlite3",marker["backup"]):
                raise ValueError("缺少有效的升级前快照。")
            selected=_open(stack,source.with_name(marker["backup"]))
            prior=inspect(selected)
            if (prior["digest"]!=marker["original"] or prior["version"]>=lab.VERSION or
                    sync.read(current,"principal")!=sync.read(selected,"principal")):
                raise ValueError("升级前快照版本、账户或摘要不符。")
            info=prior
        if mode=="forward" and info["version"]!=lab.VERSION:
            raise ValueError("forward 需要当前新版账本。")
        target.parent.mkdir(parents=True,exist_ok=True)
        with tempfile.TemporaryDirectory(dir=target.parent) as folder:
            tmp=Path(folder)/"verified.sqlite3"
            with closing(sqlite3.connect(tmp)) as out:
                selected.backup(out)
                out.execute("PRAGMA journal_mode=DELETE")
                if inspect(out)!=info:
                    raise ValueError("输出副本不一致，已停止。")
            if os.name=="nt":
                tmp.rename(target)  # Windows refuses an existing destination.
            else:
                os.link(tmp,target)
        return info


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("mode",choices=["inspect","snapshot","rollback","forward"])
    p.add_argument("ledger",type=Path)
    p.add_argument("--out",type=Path)
    args=p.parse_args()
    try:
        report=recover(args.ledger,args.mode,args.out)
    except (OSError,sqlite3.Error,ValueError,KeyError,TypeError) as exc:
        p.exit(2,"无法完成核对或恢复。"+str(exc)+"\n")
    print(json.dumps(report,ensure_ascii=False,indent=2))


if __name__=="__main__":
    main()
