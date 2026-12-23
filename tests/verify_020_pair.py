"""Real local-preview end-to-end harness. Never connects to a personal workspace."""
from contextlib import ExitStack,contextmanager
from pathlib import Path
import json
import os
import shutil
import sqlite3
import subprocess
import sys
import tempfile

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from tests.verify_paired_ui import free_port,spawn


@contextmanager
def disposable():
    os.environ["AEGIS_LOCAL_PREVIEW"]="1"
    os.environ["AEGIS_OPEND_PORT"]=str(free_port())
    with tempfile.TemporaryDirectory(prefix="aegis-020-") as folder,ExitStack() as servers:
        root=Path(folder)
        for name in ("src","config","mobile_preview","miniprogram/assets",".streamlit","tools"):
            shutil.copytree(ROOT/name,root/name,ignore=shutil.ignore_patterns("__pycache__","*.pyc","secrets.toml","*.env"))
        shutil.copyfile(ROOT/"config/universe.default.yaml",root/"config/universe.yaml")
        for name in ("app.py","mobile_gateway.py"):
            shutil.copyfile(ROOT/name,root/name)
        cold=os.environ.get("AEGIS_020_PART")=="cold"
        if cold:
            (root/"sitecustomize.py").write_text('''
import sys
def local_only(kind,args):
    if kind=="socket.connect":
        address=args[1]
        if isinstance(address,tuple) and address[0] not in ("127.0.0.1","localhost","::1"):
            raise OSError("Offline acceptance: non-loopback connection refused")
sys.addaudithook(local_only)
from pathlib import Path
Path("offline-guard").touch()
''',encoding="utf8")
        for name in () if cold else ("market_daily","fx_rates","indices","public-history/history"):
            src=ROOT/"data"/name
            if src.exists():
                dest=root/"data"/name
                dest.mkdir(exist_ok=True,parents=True)
                for path in src.glob("*.parquet"):
                    shutil.copy2(path,dest/path.name)
        if not cold and (ROOT/"data/public-history/verified.json").exists():
            shutil.copyfile(ROOT/"data/public-history/verified.json",root/"data/public-history/verified.json")
        # A timestamp after COMMIT in these two disposable server copies,
        # separate from the browser's first paint. No client data is logged.
        with (root/"src/lab_api.py").open("a",encoding="utf8") as f:
            f.write('''
_original_request=request
def request(dm,quotes,op,params,origin):
    value=_original_request(dm,quotes,op,params,origin)
    if op=="replayControl" and params.get("action")=="speed":
        stamp=time.time_ns()/1000000
        with open("commit-times.txt","a",encoding="utf-8") as file:
            file.write(str(stamp)+" "+str(value["speed"])+"\\n")
    return value
''')
        def launch(name,app):
            port=free_port()
            url=f"http://127.0.0.1:{port}"
            args=(["-m","streamlit","run","app.py","--server.headless","true","--server.address","127.0.0.1",
                   "--server.port",str(port),"--server.fileWatcherType","none"]
                    if app else ["mobile_gateway.py","--port",str(port)])
            spawn(servers,root,name,args,url+("/_stcore/health" if app else "/health"))
            return url
        try:
            web=launch("web",True)
            mini=launch("gateway",False)
            if cold:
                assert (root/"offline-guard").exists() and not (root/"data/public-history/verified.json").exists()
            yield root,web,mini
        except BaseException:
            for log in root.glob("*.log"):
                print(log.name,log.read_text(encoding="utf8",errors="replace")[-1600:])
            raise


def run(script=None):
    out=Path(os.environ.get("AEGIS_PAIR_SHOTS",ROOT/"work"/"beta-ui")).resolve()
    out.mkdir(parents=True,exist_ok=True)
    with disposable() as (root,web,mini):
        env=dict(os.environ,AEGIS_PAIR_DESK=web,AEGIS_PAIR_MINI=mini,AEGIS_PAIR_SHOTS=str(out))
        subprocess.run(["node",str(script or ROOT/"tests/paired_020.cjs")],cwd=ROOT,env=env,check=True,timeout=1300)
        if (out/"sync-visible.json").is_file() and os.environ.get("AEGIS_020_PART","all") in ("all","sync"):
            commit=[line.split() for line in (root/"commit-times.txt").read_text(encoding="utf8").splitlines()]
            seen=json.loads((out/"sync-visible.json").read_text(encoding="utf8"))
            # Other use cases can change speed later in the same session.
            commit=[row for row in commit if float(row[0])<=seen[-1]["visibleMs"]]
            assert len(seen)==len(commit)==100,(len(seen),len(commit))
            for item,(ts,v) in zip(seen,commit):
                assert item["speed"]==int(v)
                item["serverMs"]=float(ts)
                item["latencyMs"]=round(item["visibleMs"]-float(ts),2)
                assert item["latencyMs"]>=0
            p95=sorted(x["latencyMs"] for x in seen)[94]
            (out/"sync-result.json").write_text(json.dumps(dict(samples=seen,p95=p95),indent=2),encoding="utf8")
            print("Commit to other visible client P95",p95,"ms")
            assert p95<=3000
        ledgers=list((root/"data").rglob("ledger.sqlite3"))
        assert len(ledgers)==1,ledgers
        con=sqlite3.connect(ledgers[0])
        try:
            assert con.execute("PRAGMA integrity_check").fetchone()[0]=="ok"
            events=[json.loads(v[0]) for v in con.execute("SELECT record FROM events")]
            assert sum(x["side"]=="gift" for x in events)==1
            a=json.loads(con.execute("SELECT state FROM profile WHERE id=1").fetchone()[0])
            assert a["cash"]==sum(round(t["delta"]*1e6) for t in events)
            assert a["cash"]+sum(h["cost"] for h in a["holdings"].values())==1_000_000_000+a["realized"]
            print("PASS shared account, gift and cash ledger reconciled")
        finally:
            con.close()


if __name__=="__main__":
    run()
