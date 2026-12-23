"""Fetch locally usable public historical examples. Never touch a user's ledger."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import date,timedelta
import json
from pathlib import Path
import sys
from types import SimpleNamespace
from uuid import uuid4

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from src.market_history import sync_one,read_data,coverage
from src.market_clock import sessions,market

PACK=ROOT/"data"/"public-history"


def run(root=PACK, end=None, progress=None):
    root=Path(root)
    dm=SimpleNamespace(data_dir=root)
    day=date.fromisoformat(end) if end else date.today()
    symbols=["AAPL","QQQ","510300.SH","SPY","MSFT","NVDA","GLD"]
    requests=[(s,"1m") for s in symbols]+[(s,"1d") for s in symbols+["CNY=X","HKDCNY=X"]]
    def fetch(pair):
        s,f=pair
        start=day-timedelta(days=9 if f=="1m" else 520)
        try:
            r=sync_one(dm,s,f,str(start),str(day),replace=True)
            print(s,f,r["start"],r["end"],r["rows"],r["gaps"],r["provider"],flush=True)
            return r
        except Exception as exc:
            print(s,f,type(exc).__name__,str(exc)[:110],flush=True)
    records=[]
    pool=ThreadPoolExecutor(3)
    try:
        for i,r in enumerate(pool.map(fetch,requests),1):
            if r:
                records.append(r)
            if progress:
                progress(10+int(i*75/len(requests)),f"公共历史样本 {i} / {len(requests)}",True)
    finally:
        pool.shutdown(wait=False,cancel_futures=True)
    needed={"AAPL","QQQ","510300.SH"}
    selected=[r for r in records if r["period"]=="1m" and r["symbol"] in needed]
    if len(selected)!=len(needed) or not (needed|{"CNY=X","SPY"})<={r["symbol"] for r in records if r["period"]=="1d"}:
        raise SystemExit("未能核验真实历史样本，请重试或导入自有文件。")
    common=None
    for m in selected:
        df=read_data(dm,m)
        good={d for d in df.day.unique() if coverage(df,m["symbol"],"1m",d,d)["complete"]}
        common=good if common is None else common&good
    if len(common)<2:
        raise SystemExit("可核验的共同交易日不足两个。")
    dates=sorted(common)[-2:]
    for m in selected:
        if not coverage(read_data(dm,m),m["symbol"],"1m",*dates)["complete"]:
            raise SystemExit("中间交易日存在缺口，请缩短范围后复核。")
    manifest=dict(start=dates[0],end=dates[-1],symbols=sorted(needed),data=records)
    target=root/"verified.json"
    temp=target.with_suffix("."+uuid4().hex+".tmp")
    try:
        temp.write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding="utf8")
        if progress:
            progress(95,"已验证共同交易日，正在发布历史清单",True)
        temp.replace(target)
    finally:
        temp.unlink(missing_ok=True)
    print("Verified",dates)


if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("--end",help="YYYY-MM-DD")
    run(end=p.parse_args().end)
