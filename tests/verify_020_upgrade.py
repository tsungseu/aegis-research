"""Run the previous release in a clean folder, then upgrade a real funded account."""
from __future__ import annotations

import argparse
import hashlib
from pathlib import Path
import shutil
import sqlite3
import subprocess
import sys
import tempfile
from contextlib import closing
import zipfile


COMMON="""
from pathlib import Path
from src.identity import Identity
from src.practice import PracticeService
from src import practice_sync as sync
identity=Identity(Path.cwd(),local=True)
identity.local_login('web')
identity.local_login('mini')
users=identity.accounts()
assert len(users)==1
dm=identity.spaces.manager(users[0])
service=PracticeService()
def call(op,**kw):
    return service.request(dm,op,kw,origin="验收")
"""

OLD=COMMON+"""
a=call('paperClaim')
assert a['created']
args=dict(intent=dict(mode="manual",symbol="AAPL",side="buy",quantity="0.2"),
          revision=a["account"]["revision"],version=a["version"])
p=call("paperPlan",**args)
call("paperTrade",ticket=p["ticket"],**args)
sync.favorites(dm,"QQQ",True)
dm.save_groups([{"name":"旧版分组","symbols":["QQQ","SPY"]}],dm.watch_revision)
print("PASS baseline 1 gift, 0.2 AAPL, QQQ favorite, original group")
"""

NEW=COMMON+"""
state=call("paperClaim")
assert not state["created"] and state["account"]["trades"]==1
assert "QQQ" in state["favorites"]
assert "旧版分组" in dm.config_path.read_text(encoding="utf8")
assert state["account"]["positions"][0]["qty"]==.2
assert call("fillList")["items"][0]["legacy"]
assert call("pnlBreakdown")["differenceMicros"]==0
print("PASS beta upgrade: same principal, group, star, account, cost, credit + indexed fill")
ticket=call("orderPreview",type="market",side="sell",symbol="AAPL",qty="0.1")
result=call("orderSubmit",requestId="upgrade-sale",previewId=ticket["previewId"],accountRev=ticket["accountRev"])
assert result["state"]=="filled" and call("pnlBreakdown")["differenceMicros"]==0
print("PASS beta sale",result['cashUsdMicros'])
"""
RESTART=COMMON+"""
state=call("paperClaim")
assert not state["created"]
assert state["account"]["trades"]==2 and len(call("fillList")["items"])==2
assert state["account"]["positions"][0]["qty"]==.1
assert call("receiptGet",requestId="upgrade-sale")["state"]=="filled"
print("PASS restart: one credit, preserved 0.1 AAPL and durable receipt")
"""


def run(base,archive):
    with tempfile.TemporaryDirectory(prefix="aegis-upgrade-test-") as directory:
        work=Path(directory).resolve()
        old=work/"旧版"
        new=work/"升级后 Beta"
        for sub in ["config","src"]:
            shutil.copytree(base/sub,old/sub,ignore=shutil.ignore_patterns("__pycache__","*.pyc","secrets.toml"))
        shutil.copy2(old/"config/universe.default.yaml",old/"config/universe.yaml")
        shutil.copyfile(base/"app.py",old/"app.py")
        with zipfile.ZipFile(archive) as z:
            z.extractall(work/"新版")
        package=next((work/"新版").iterdir())
        def code(path,script):
            subprocess.run([sys.executable,"-B","-c",script],check=True,cwd=path,timeout=100)
        code(old,OLD)
        path=next((old/"data").rglob("ledger.sqlite3"))
        def content():
            return hashlib.sha256(path.read_bytes()).hexdigest()
        before=content()
        subprocess.run([sys.executable,"tools/upgrade_beta.py","--from",str(old),"--to",str(new)],
                       cwd=package,check=True,timeout=140)
        assert not (new/".venv").exists()
        code(new,NEW)
        code(new,RESTART)
        assert before==content()
        next_path=new/path.relative_to(old)
        with closing(sqlite3.connect(next_path)) as db:
            assert db.execute("PRAGMA integrity_check").fetchone()[0]=="ok"
            assert db.execute("PRAGMA user_version").fetchone()[0]==2
            assert db.execute("SELECT COUNT(*) FROM events").fetchone()[0]==3
        assert next_path.with_name("ledger.before-020.sqlite3").is_file()
        print("PASS original unchanged, pre-migration backup verified")


if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--baseline",type=Path,required=True)
    p.add_argument("--archive",type=Path,required=True)
    args=p.parse_args()
    run(args.baseline.resolve(),args.archive.resolve())
