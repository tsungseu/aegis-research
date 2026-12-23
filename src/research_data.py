"""Point-in-time market inputs for historical jobs and read-only replays."""
from __future__ import annotations

from bisect import bisect_right
from collections import defaultdict
from datetime import datetime,timedelta
from functools import lru_cache
import json
import math
import re
from pathlib import Path
from types import SimpleNamespace
from zoneinfo import ZoneInfo

import numpy as np
import pandas as pd

from . import market_history as history, market_clock as clock
from . import strategy_catalog as catalog, strategy_model as model
from . import practice_sync as sync
from .practice_quotes import _price_file, GROUPS,FUNDS,HK_BOARD_LOTS,SEED
from .lab_store import LabError,check_fields,digest,integer,identifier

PUBLIC=Path(__file__).resolve().parents[1]/"data"/"public-history"


def sample(dm=None,*,full=False):
    # Only these operator-provisioned, checksum-addressed price files are shared.
    # No access to another principal's database or to the operator's watchlist.
    path=PUBLIC/"verified.json"
    if not path.is_file() or path.resolve().parent!=PUBLIC.resolve():
        return dict(ready=False,message="尚未准备样本，可下载最近已结束的真实交易日或导入本地历史。")
    # A damaged optional price pack must not lock a user out of their account.
    # Refresh only checks the inventory. read_data verifies the bytes before use.
    try:
        data=json.loads(path.read_text(encoding="utf8"))
        rows=data["data"]
        history.date_range(data["start"],data["end"])
        needed={history.code(s) for s in data["symbols"]}
        if not needed or len(needed)!=len(data["symbols"]):
            raise ValueError
        keys=set()
        for m in rows:
            key=history.code(m["symbol"]),history.period(m["period"])
            if (key in keys or m["source"] not in ("yahoo","sina") or not m["parts"]
                    or not isinstance(m["provider"],str)):
                raise ValueError
            keys.add(key)
            for piece in m["parts"]:
                if not re.fullmatch("[0-9a-f]{64}",piece) or not (PUBLIC/"history"/(piece+".parquet")).is_file():
                    raise ValueError
        if any((s,f) not in keys for s in needed for f in ("1d","1m")):
            raise ValueError
        info=dict(ready=True,symbols=data["symbols"],start=data["start"],end=data["end"],
                  sampleId=digest(data),sources=sorted({m["provider"] for m in rows}),
                  available=sorted(m["symbol"] for m in rows if m["period"]=="1m"))
    except (OSError,ValueError,TypeError,KeyError):
        return dict(ready=False,message="公共历史样本不完整，请重新准备样本或导入本地历史。")
    if full:
        info["records"]=rows
    return info


def plan(dm,quotes,args):
    check_fields(args,("period","start","end"),("symbols","choices","sample","cadence","benchmark",
                                            "capital","participationBp","minutes","sampleId","fixedToday"))
    start,end=history.date_range(args["start"],args["end"])
    freq=history.period(args["period"])
    symbols=catalog.symbols(args.get("symbols",[]))
    choices=args.get("choices",[{"template":"mixed"}])
    if not isinstance(choices,list) or not 1<=len(choices)<=8:
        raise LabError("请选 1 至 8 种可比较的策略。")
    cadence=args.get("cadence","weekly")
    if cadence not in ("weekly","monthly","schedule","daily"):
        raise LabError("请核对调仓频率。")
    capital=integer(args.get("capital",1000),1,10_000_000,"美元本金")
    participation=integer(args.get("participationBp",100),1,10000,"最大参与率")
    minutes=args.get("minutes")
    if minutes is not None and (type(minutes) is not int or minutes not in (5,15,30)):
        raise LabError("请选择 5、15 或 30 分钟。")
    if freq=="1m" and (not symbols or len(symbols)>30 or (pd.Timestamp(end)-pd.Timestamp(start)).days>366):
        raise LabError("分钟研究请指定 1 至 30 个证券，最长一年。")
    benchmark=clock.symbol_id(args.get("benchmark","SPY"))
    with sync.store(dm,writing=False) as db:
        documents=[]
        for c in choices:
            if isinstance(c,dict) and "rules" in c:
                check_fields(c,("rules",))
                r=catalog.validate(dm,c["rules"])
                documents.append(dict(strategyId="trial",version=0,rules=r,name="试算 · "+catalog.MODES[r["template"]],
                                    pool=catalog.pool_snapshot(db,r)))
            else:
                documents.append(catalog.resolve(db,dm,c))
        records=[json.loads(x[0]) for x in db.execute("SELECT record FROM data_manifest WHERE active=1")]
    for doc in documents:
        if symbols:
            doc["pool"]=dict(type="fixed",members=symbols,poolId=digest(symbols)[:20],override=True)
        if not doc["pool"]["members"]:
            raise LabError("跟随分组已失效，无法运行回测。")
    all_symbols=sorted({s for doc in documents for s in doc["pool"]["members"]})
    if args.get("sample") is True:
        info=sample(full=True)
        if not info["ready"]:
            raise LabError(info["message"],"COVERAGE_GAP")
        if args.get("sampleId") and info["sampleId"]!=args["sampleId"]:
            raise LabError("样本已更新，请重新选择。","STALE_REV")
        records=info["records"]
    marks,frame,_=quotes.book(dm)
    meta=catalog.instruments(dm,marks)
    specs={x["symbol"]:x for x in dm.all_assets}
    for s in all_symbols+[benchmark]:
        if s not in meta:
            if s in ("510300.SH","513100.SH","513500.SH","513180.SH","3033.HK"):
                venue=clock.market(s)
                meta[s]=dict(symbol=s,name=s,kind="etf",market=venue,currency=clock.CURRENCY[venue])
            else:
                raise LabError(s+" 尚未验证证券类型，请先在看盘页添加。","COVERAGE_GAP")
        m=meta[s]
        spec=specs.get(s,{})
        venue=m["market"]
        if venue=="HK" and s not in HK_BOARD_LOTS and not spec.get("lot_size"):
            raise LabError(s+" 港股每手交易单位未验证，仅可观察。")
        lot=HK_BOARD_LOTS.get(s,spec.get("lot_size") or (100 if venue=="CN" else 1))
        m.update(group=spec.get("exposure_group") or m.get("group") or GROUPS.get(s) or FUNDS.get(s,["",s])[1],
                 premium=bool(spec.get("check_premium",s in {"513100.SH","513500.SH","513180.SH"})),
                 step=1 if venue=="US" else int(lot)*1000,verifiedLot=True)
    universe=sorted(set(all_symbols+[benchmark]))
    cny=any(d["rules"]["currency"]=="CNY" for d in documents)
    need_fx=[s for s,c in zip(history.FX,("USD","HKD")) if
             (c=="USD" and (cny or any(meta[x]["currency"]!="USD" for x in universe)))
             or (c=="HKD" and any(meta[x]["currency"]=="HKD" for x in universe))]
    datasets=[x for x in records if x["symbol"] in universe+need_fx and x["period"] in ("1d",freq)]
    return dict(period=freq,start=start,end=end,symbols=all_symbols,docs=documents,cadence=cadence,benchmark=benchmark,
                capital=capital,participationBp=participation,minutes=minutes,needFx=need_fx,cny=cny,
                meta={s:meta[s] for s in universe},datasets=datasets,sample=args.get("sample") is True)


class Rates:
    def __init__(self,frames):
        self.series={s:(d.available.tolist(),d.close.tolist()) for s,d in frames.items()}

    def price(self,s,ts):
        times,values=self.series.get(s,([],[]))
        i=bisect_right(times,ts)-1
        if i<0 or ts-times[i]>10*86400 or values[i]<=0 or not math.isfinite(values[i]):
            raise LabError(f"{s} 在 {datetime.fromtimestamp(ts,ZoneInfo('UTC')):%Y-%m-%d %H:%M} UTC 前缺少有效汇率。","COVERAGE_GAP")
        return values[i]

    def pair(self,currency,ts,cny=False):
        if currency=="USD" and not cny:
            return 1.,1.
        dollar=self.price("CNY=X",ts)
        rate=1. if currency=="CNY" else dollar if currency=="USD" else self.price("HKDCNY=X",ts)
        return rate,rate/dollar


@lru_cache(maxsize=32)
def _daily_clock(venue,dates):
    allowed=set(clock.sessions(venue,min(dates),max(dates)))
    return {d:clock.window(venue,d) for d in dates if d in allowed}


def native_bars(frame,s):
    d=frame.copy().reset_index(drop=True)
    d["day"]=pd.to_datetime(d.date).dt.strftime("%Y-%m-%d")
    if s in history.FX:
        d["available"]=pd.to_datetime(d.day,utc=True).dt.as_unit("s").astype("int64")+86400
        return d[["day","available","close"]].sort_values("available")
    times=_daily_clock(clock.market(s),tuple(d.day.unique()))
    d=d[d.day.isin(times)].copy()
    d["ts"]=[times[x][0] for x in d.day]
    d["available"]=[times[x][3] for x in d.day]
    for field,default in (("adj",d.close),("premium",np.nan),("split",1.),("dividend",0.),("suspended",False),("auction",False)):
        if field not in d:
            d[field]=default
    d=d[history.COLUMNS].sort_values("ts")
    if d.ts.duplicated().any() or d[history.BAR+["adj"]].isna().any().any():
        raise LabError(s+" 有重复日期或无效价格，须先修复历史数据。")
    return d.reset_index(drop=True)


def _load(dm,quotes,p,progress):
    root=SimpleNamespace(data_dir=PUBLIC) if p["sample"] else dm
    pinned={(r["symbol"],r["period"]):r for r in p["datasets"]}
    marks,frame,rates=quotes.book(dm)
    fallbacks={s:d for s,d in frame.groupby("symbol",sort=False)}
    daily,minutes,fx,manifest={},{},{},[]
    start,end=p["start"],p["end"]
    specs={x["symbol"]:x for x in dm.all_assets}
    seed={}
    def fetch(s,f,warmup=0):
        m=pinned.get((s,f))
        if m:
            d=history.read_data(root,m)
            manifest.append({k:m[k] for k in ("id","symbol","period","provider","digest","adjust","start","end","rows")})
            return d
        if f!="1d":
            raise LabError(s+" 缺少 1 分钟归档，请先下载或导入。","COVERAGE_GAP")
        if s in history.FX:
            ccy="USD" if s==history.FX[0] else "HKD"
            if ccy not in rates or not len(rates[ccy]):
                raise LabError(s+" 缺少可核实汇率。","COVERAGE_GAP")
            raw=pd.DataFrame(dict(date=rates[ccy].index,close=rates[ccy].to_numpy()))
            source="本地历史汇率"
        else:
            path=dm._parquet_path(s) if s in specs else None
            raw=fallbacks.get(s)
            source="美股日线归档"
            # Background quotes use a sliding window. If it has rolled past a
            # checked interval, use a complete earlier edition, never splice
            # independently adjusted series. Explicit archives take precedence.
            if raw is not None and warmup and (raw.date<pd.Timestamp(start)).sum()<warmup:
                if not seed:
                    seed.update({name:rows for name,rows in _price_file(SEED).groupby("symbol",sort=False)})
                old=seed.get(s)
                if (old is not None and old.date.max()>=pd.Timestamp(end) and
                        (old.date<pd.Timestamp(start)).sum()>=warmup):
                    raw=old
                    source="随包美股日线归档"
            if path and path.is_file() and (raw is None or raw.date.min()>pd.Timestamp(start)-pd.Timedelta(days=45)
                    or (raw.date.max()<pd.Timestamp(end) and _price_file(path).date.max()>raw.date.max())):
                raw=_price_file(path).copy()
                scale=float(specs[s].get("price_scale",1))
                for key in ("open","high","low","close","adj"):
                    if key in raw:
                        raw[key]*=scale
                source="本地市场日线"
            if raw is None or not len(raw):
                raise LabError(s+" 没有可用日线，须先下载或导入。","COVERAGE_GAP")
        d=native_bars(raw,s)
        import hashlib
        sha=hashlib.sha256(pd.util.hash_pandas_object(d,index=False).values.tobytes()).hexdigest()
        manifest.append(dict(symbol=s,period="1d",provider=source,digest=sha,adjust="adj" if "adj" in raw else "raw",
                             start=d.day.min(),end=d.day.max(),rows=len(d)))
        return d
    for s in p["needFx"]:
        fx[s]=fetch(s,"1d")
    rates=Rates(fx)
    for i,(s,meta) in enumerate(p["meta"].items()):
        if i%5==0:
            progress(3+int(22*i/len(p["meta"])),"检查市场日历与预热 · "+s)
        need=max([model.warmup(doc["rules"],meta["kind"]) for doc in p["docs"]
                  if s in doc["pool"]["members"] and model.eligible(doc["rules"]["template"],meta)] or [1])
        d=fetch(s,"1d",need)
        d=d.loc[d.day<=end].copy()
        if d.empty:
            raise LabError(s+" 无所选区间前的日线。","COVERAGE_GAP")
        # Only completed sessions may initialize a minute run or the first daily signal.
        before=d[d.day<start]
        if len(before)<need:
            raise LabError(f"{s} {start} 前须有 {need} 根日线，现有 {len(before)} 根。请补历史或缩短区间。","COVERAGE_GAP")
        lo=before.day.iloc[-need]
        d=d[d.day>=lo].copy().reset_index(drop=True)
        verify_end=end
        if p["period"]=="1m" and s in p["symbols"]:
            minute=fetch(s,"1m")
            c=history.coverage(minute,s,"1m",start,end)
            if not c["complete"]:
                detail="、".join(c["examples"][:4]) or "无有效交易日"
                raise LabError(f"{s} 缺 {c['gaps']} 个分钟，{meta['market']} 当地时间 {detail}。补齐或缩短区间后重试。","COVERAGE_GAP")
            minutes[s]=minute[(minute.day>=start)&(minute.day<=end)].copy()
            # The final day's completed close is not needed by unfinished intraday signals.
            verify_end=(pd.Timestamp(end)-pd.Timedelta(days=1)).strftime("%Y-%m-%d")
        missing=set(clock.sessions(meta["market"],lo,verify_end))-set(d.day)
        if missing:
            raise LabError(f"{s} 缺少日线 {sorted(missing)[0]}，共 {len(missing)} 个交易日。","COVERAGE_GAP")
        if p["cny"]:
            d["cny"]=[rates.pair(meta["currency"],int(ts),True)[0] for ts in d.available]
        daily[s]=d
        meta["source"]=next(x["provider"] for x in reversed(manifest) if x["symbol"]==s)
    return daily,minutes,rates,manifest

class Tape:
    """Immutable session events. Every research path can ask for facts only as of a cutoff."""
    def __init__(self,dm,quotes,p,progress=lambda *_:None):
        self.plan=p
        self.daily,self.minute,self.rates,self.manifest=_load(dm,quotes,p,progress)
        self.minute_run=p["period"]=="1m"
        self.prepared={}
        self.sources={s:d.available.tolist() for s,d in self.daily.items()}
        self.dates=sorted({day for s,d in self.daily.items() if s in p["symbols"] for day in d.day})
        grouped=defaultdict(dict)
        self.actions={}
        for s in p["symbols"]:
            daily=self.daily[s]
            self.actions[s]={x.day:(x.split,x.dividend) for x in daily.itertuples() if x.split!=1 or x.dividend>0}
            bars=self.minute[s] if self.minute_run else daily
            for b in bars[(bars.day>=p["start"])&(bars.day<=p["end"])].itertuples(index=False):
                grouped[int(b.available)][s]=b
        self.events=sorted(grouped.items())
        if not self.events:
            raise LabError("所选日期没有可执行的场内交易日。","COVERAGE_GAP")
        self.days=sorted({b.day for _,group in self.events for b in group.values()})
        self.versions=digest([(x["symbol"],x["period"],x["digest"]) for x in self.manifest])
        self.size=sum(len(group) for _,group in self.events)
        self.limitations=["使用当前名单回看历史，未还原退市与历史成分变化，存在幸存者偏差。"]
        if any(x.get("premium") and self.daily[s].premium.isna().any() for s,x in p["meta"].items()):
            self.limitations.append("部分或全部 QDII 溢价缺失，禁止对应时点增持，无法还原缺失时点强平，不参加等条件排名。")
        if any(x["adjust"]=="raw" and x["period"]=="1d" and x["symbol"] not in history.FX for x in self.manifest):
            self.limitations.append("有日线来自原始价格归档，复权、分红与拆股仅按已提供字段处理。")
        if self.minute_run:
            self.limitations.append("用分钟 OHLCV 模拟，无逐笔队列。上下保护线同分钟触及时先按止损，下一有效分钟开盘执行。")
        progress(26,f"已校验 {self.size:,} 条记录")

    def compile(self,doc,progress=lambda *_:None):
        self.prepared={}
        for i,s in enumerate(doc["pool"]["members"]):
            d=self.daily[s]
            metrics=model.indicators(d,doc["rules"])
            available=d.loc[~d.suspended,"available"].tolist()
            self.prepared[s]=(available,[model.clean(x) for x in metrics.to_dict("records")])
            if i%10==0:
                progress(i/max(len(doc["pool"]["members"]),1),"计算历史指标 · "+s)

    def facts(self,ts,universe=None):
        out={}
        for s in (self.prepared if universe is None else universe):
            if s in self.prepared:
                times,values=self.prepared[s]
                index=bisect_right(times,ts)-1
                if index>=0:
                    out[s]=values[index]
        return out

    def quote(self,s,day,ts,price):
        meta=self.plan["meta"][s]
        _,rate=self.rates.pair(meta["currency"],ts,self.plan["cny"])
        return dict(meta,day=day,local=float(price),price=round(float(price)*rate,6),rate=round(rate,9),
                    quoteEpoch=ts,quoteAt=datetime.fromtimestamp(ts,ZoneInfo(clock.ZONE[meta["market"]])).isoformat())

    def previous(self,s,ts):
        i=bisect_right(self.sources[s],ts)-1
        if i<0:
            raise LabError(s+" 未找到已完成的历史交易日。","COVERAGE_GAP")
        b=self.daily[s].iloc[i]
        return self.quote(s,b.day,int(b.available),b.close)

    def initial(self):
        cutoff=min(b.ts for b in self.events[0][1].values())
        return {s:self.previous(s,cutoff) for s in self.plan["symbols"]}

    def premium(self,s,ts):
        i=bisect_right(self.sources[s],ts)-1
        if i<0 or ts-self.sources[s][i]>4*86400:
            return None
        v=self.daily[s].premium.iat[i]
        return float(v) if pd.notna(v) else None

    def details(self):
        return dict(versions=self.versions,manifest=self.manifest,count=self.size,days=self.days,
                    start=self.days[0],end=self.days[-1],limitations=self.limitations)
