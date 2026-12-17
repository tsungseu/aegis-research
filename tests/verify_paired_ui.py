"""Start both real processes over a disposable workspace and run cross-client tests.
No production account, credentials, free-port overrides or external services are used.
"""
from contextlib import ExitStack
from pathlib import Path
from urllib.request import urlopen
import json
import os
import shutil
import socket
import sqlite3
import subprocess
import sys
import tempfile
import time

ROOT = Path(__file__).resolve().parents[1]


def free_port():
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        return sock.getsockname()[1]


def spawn(context, root, name, args, url):
    output = context.enter_context((root / (name + ".log")).open("wb"))
    proc = subprocess.Popen([sys.executable, "-B", "-u", *args], cwd=root,
                            env=dict(os.environ, PYTHONUTF8="1", PYTHONPATH=str(root)),
                            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
                            stdout=output, stderr=subprocess.STDOUT)

    def stop():
        if proc.poll() is None:
            # Python's Windows venv launcher can spawn a second interpreter.
            # Include just this test server's descendants so temporary files close.
            if os.name=="nt":
                subprocess.run(["taskkill.exe","/PID",str(proc.pid),"/T","/F"],
                               creationflags=subprocess.CREATE_NO_WINDOW,capture_output=True)
            if proc.poll() is None:
                proc.terminate()
            try:
                proc.wait(timeout=8)
            except subprocess.TimeoutExpired:
                proc.kill()
                proc.wait()
    context.callback(stop)
    for _ in range(160):
        if proc.poll() is not None:
            break
        try:
            with urlopen(url, timeout=.5) as response:
                if response.status == 200:
                    return
        except OSError:
            time.sleep(.15)
    raise RuntimeError(name + " startup failed")


def main():
    automatic = os.environ.get("AEGIS_TEST_AUTO") == "1"
    local = os.environ.get("AEGIS_TEST_LOCAL") == "1"
    if local:
        assert not (os.environ.get("AEGIS_TEST_IDENTITY") or os.environ.get("AEGIS_TEST_RESEARCH"))
        os.environ["AEGIS_LOCAL_PREVIEW"] = "1"
    else:
        os.environ.pop("AEGIS_LOCAL_PREVIEW", None)
    live = os.environ.get("AEGIS_TEST_LIVE","")
    assert live in ("","offline","replay") and not (live and automatic)
    os.environ["AEGIS_OPEND_PORT"]=str(free_port())
    with tempfile.TemporaryDirectory(prefix="aegis-pair-", dir=os.environ.get("AEGIS_TEMP")) as temp:
        root = Path(temp)
        for name in ("src", "config", "mobile_preview", "miniprogram/assets", ".streamlit"):
            shutil.copytree(ROOT / name, root / name, ignore=shutil.ignore_patterns("__pycache__", "*.pyc", "secrets.toml"))
        for name in ("app.py", "mobile_gateway.py"):
            shutil.copy2(ROOT / name, root / name)
        shutil.copyfile(ROOT / "tests/fixtures/universe.yaml", root / "config/universe.yaml")
        # Exercise the shipped local login without substituting any identity code.
        if not local:
            with (root / "src/identity.py").open("a", encoding="utf8") as mock:
                mock.write('''
class OfflineProvider(WeChat):
    def __init__(self):
        super().__init__("wx"+"c"*16, secrets.token_hex(16))
    def exchange(self, code):
        return "offline-" + code.split("_")[0]
    def qr_image(self, scene):
        (ROOT/"wx-scene").write_text(scene, encoding="utf8")
        import base64
        return "data:image/png;base64," + base64.b64encode((ROOT/"src/web/mark.png").read_bytes()).decode()
@lru_cache(maxsize=1)
def identity():
    return Identity(ROOT, OfflineProvider())
''')
        if live=="replay":
            # Replace only the feed and exchange clock in the temporary copy.
            # No fixture or replay switch is installed in either application.
            shutil.copyfile(ROOT/"tests/replay_ui.py",root/"replay_ui.py")
            (root/"replay-clock").write_text(str(time.monotonic()))
            path=root/"src/practice_live.py"
            with path.open("a",encoding="utf8") as f:
                f.write("\nfrom replay_ui import clock as utc_now, ReplayUI\n")
            path=root/"src/practice_auto.py"
            original_source=path.read_text(encoding="utf8")
            assert original_source.count("live = LiveWorker(quotes)")==1
            path.write_text(original_source.replace("live = LiveWorker(quotes)",
                "from replay_ui import ReplayUI\n        live = LiveWorker(quotes, ReplayUI)"),encoding="utf8")
        if automatic:
            # Move the offline fixture's dates only in this disposable workspace.
            # The running servers use their normal clocks, with no backdoor or network.
            import pandas as pd
            from datetime import datetime, timedelta
            from zoneinfo import ZoneInfo
            now = datetime.now(ZoneInfo("America/New_York"))
            day = now.date() - timedelta(days=int((now.hour, now.minute) < (16, 20)))
            while day.weekday() >= 5:
                day -= timedelta(days=1)
            seed = root / "config/practice_daily.parquet"
            bars = pd.read_parquet(seed)
            dates = sorted(bars.date.unique())
            if dates[-1] != pd.Timestamp(day):
                bars["date"] = bars.date.map(dict(zip(dates, pd.bdate_range(end=day, periods=len(dates)))))
                bars.to_parquet(seed,index=False)
                print("Temporary fixture shifted for the offline test only.")
            else:
                print("Using shipped historical closes without any date changes.")
        # Optional public-market coverage in release validation. Never copy a ledger.
        if not automatic and os.environ.get("AEGIS_PUBLIC_BARS") == "1":
            for name in ("fx_rates", "market_daily"):
                path = root / "data" / name
                path.mkdir(parents=True)
                for f in (ROOT / "data" / name).glob("*.parquet"):
                    shutil.copy2(f, path / f.name)
        original = (root / "config/universe.yaml").read_bytes()
        port1 = free_port()
        web = "http://127.0.0.1:" + str(port1)
        try:
            with ExitStack() as servers:
                spawn(servers, root, "desk", ["-m", "streamlit", "run", "app.py", "--server.headless", "true",
                      "--server.address", "127.0.0.1", "--server.port", str(port1),
                      "--server.fileWatcherType", "none"], web + "/_stcore/health")
                port2 = free_port()
                mini = "http://127.0.0.1:" + str(port2)
                spawn(servers, root, "mini", ["mobile_gateway.py", "--port", str(port2)], mini + "/health")
                if os.environ.get("AEGIS_TEST_RESEARCH") == "1":
                    from urllib.request import Request
                    env = dict(os.environ, PORT=str(port1), AEGIS_PAIR_MINI=mini,
                               AEGIS_URL=mini, AEGIS_REPLAY_ROOT=str(root))
                    subprocess.run(["node",str(ROOT/"tests/browser_smoke.cjs")], cwd=ROOT, env=env, check=True, timeout=185)
                    req = Request(mini+"/api", data=json.dumps({"action":"authWechat","args":{"code":"reader_test"}}).encode(),
                                  headers={"Content-Type":"application/json", "X-Aegis-Client":"mini-v1"})
                    with urlopen(req, timeout=10) as response:
                        env["AEGIS_TEST_ACCOUNT"]=json.dumps(json.load(response)["result"])
                    subprocess.run(["node",str(ROOT/"tests/mobile_ui.cjs")], cwd=ROOT, env=env, check=True, timeout=185)
                    return
                auth_ui = os.environ.get("AEGIS_TEST_IDENTITY") == "1"
                browser_test = "identity_ui.cjs" if auth_ui else "paired_ui.cjs"
                subprocess.run(["node", str(ROOT / "tests" / browser_test)], cwd=ROOT, check=True, timeout=250,
                               env=dict(os.environ, AEGIS_PAIR_DESK=web, AEGIS_PAIR_MINI=mini,
                                        AEGIS_REPLAY_ROOT=str(root)))
            assert not (root / "data/portfolio_holdings.json").exists()
            assert original == (root / "config/universe.yaml").read_bytes()
            assert not (root / "data/practice/ledger.sqlite3").exists()
            area = root / "data/local-preview" if local else root / "data"
            if local:
                assert not (root / "data/users").exists()
                assert not (root / "data/identity").exists()
                registry = sqlite3.connect(area / "identity/users.sqlite3")
                try:
                    assert registry.execute("SELECT COUNT(*) FROM users").fetchone()[0] == 1
                    assert registry.execute("SELECT COUNT(*) FROM scans").fetchone()[0] == 0
                finally:
                    registry.close()
                print("PASS one local identity, no WeChat database, no QR tickets")
            ledgers = list((area / "users").glob("*/data/practice/ledger.sqlite3"))
            if auth_ui:
                assert len(ledgers) == 2
                for ledger in ledgers:
                    db = sqlite3.connect(ledger)
                    try:
                        assert db.execute("PRAGMA integrity_check").fetchone()[0] == "ok"
                        rows = [json.loads(r[0]) for r in db.execute("SELECT record FROM events")]
                        assert len([r for r in rows if r["side"] == "gift"]) == 1
                    finally:
                        db.close()
                print("PASS two isolated ledgers, each with exactly one opening credit")
                return
            assert len(ledgers) == 1
            con = sqlite3.connect(ledgers[0])
            try:
                assert con.execute("PRAGMA integrity_check").fetchone()[0] == "ok"
                events = [json.loads(r[0]) for r in con.execute("SELECT record FROM events ORDER BY id")]
                a = json.loads(con.execute("SELECT state FROM profile WHERE id=1").fetchone()[0])
                assert len([t for t in events if t["side"] == "gift"]) == 1
                assert a["cash"] == sum(round(t["delta"] * 1e6) for t in events)
                assert a["trades"] == len(events) - 1
                if live:
                    state=json.loads(con.execute("SELECT value FROM shared WHERE name='auto'").fetchone()[0])
                    assert not state["enabled"] and state["execution"]=="live"
                    assert {e["origin"] for e in state["history"] if e["label"]=="开启盘中交易"}=={"Web 端","微信端"}
                    assert {e["origin"] for e in state["history"] if e["label"]=="关闭自动交易"}=={"Web 端","微信端"}
                    if live=="offline":
                        assert not a["trades"] and a["cash"]==1_000_000_000
                    else:
                        assert {t["kind"] for t in events if t.get("automatic")}=={"stock","etf"}
                        assert {t["why"] for t in events if t["side"]=="sell"}>={"固定止损","固定止盈"}
                        assert all(t["execution"]=="live" and t["quoteAt"] for t in events[1:])
                    print("PASS intraday",live,"reconciled",a["trades"],"fills, unchanged CNY ledger")
                    return
                if automatic:
                    state = json.loads(con.execute("SELECT value FROM shared WHERE name='auto'").fetchone()[0])
                    assert not state["enabled"]
                    assert {t["kind"] for t in events if t.get("automatic")} == {"stock", "etf"}
                    assert all(t["origin"]=="自动交易" for t in events if t["side"]!="gift")
                    assert con.execute("SELECT COUNT(*) FROM batches").fetchone()[0] == 1
                    assert {e["origin"] for e in state["history"] if e["label"]=="开启自动交易"}=={"Web 端","微信端"}
                    assert {e["origin"] for e in state["history"] if e["label"]=="关闭自动交易"}=={"Web 端","微信端"}
                    print("PASS server-only simulated fills, shared grants, interruption and durable same-day deduplication")
                    return
                assert {("Web 端", "stock"), ("Web 端", "etf"), ("微信端", "stock"), ("微信端", "etf")} <= {
                    (t["origin"], t["kind"]) for t in events if t.get("mode") == "manual"}
                assert {t["origin"] for t in events if t.get("scope")} == {"Web 端", "微信端"}
                print("PASS SQLite reconciliation, one gift,", a["trades"], "fills, configuration and CNY ledger untouched")
            finally:
                con.close()
        except BaseException:
            for log in root.glob("*.log"):
                print(log.name, log.read_text(encoding="utf8", errors="replace")[-1400:])
            raise


if __name__ == "__main__":
    main()
