"""Read-only quote book for the practice account, using dated public closes.
No broker client, private trading accounts or user-supplied quote/FX values.
"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor,as_completed
import datetime as dt
from functools import lru_cache
import json,math,re,threading,time
from pathlib import Path
from zoneinfo import ZoneInfo
from uuid import uuid4
from . import practice_sync as sync
import numpy as np
import pandas as pd
import requests

BASE=Path(__file__).resolve().parents[1]
SPEC=json.loads((BASE/'config/practice_us.json').read_text(encoding='utf8'))
GROUPS={s:group for group,names in SPEC['groups'].items() for s in names}
FUNDS=SPEC['etfs']
NAMES=SPEC['names']
SYMBOLS=list(NAMES)+list(FUNDS)
NY=ZoneInfo('America/New_York')
SEED=BASE/'config/practice_daily.parquet'
TINY=1e-8
# HKEX CD/DNS/CCASS/228/2020, CSOP Hang Seng TECH Index ETF.
HK_BOARD_LOTS={"3033.HK":200}
TICKER=re.compile(r"[A-Z][A-Z0-9]{0,7}(?:-[A-Z]{1,2})?",re.ASCII)


def fetch_us(symbol):
    """Verify venue, security type and currency; ignore incomplete sessions."""
    if not TICKER.fullmatch(symbol):
        raise ValueError("请输入美国上市股票或 ETF 代码")
    now=dt.datetime.now(NY)
    url='https://query1.finance.yahoo.com/v8/finance/chart/'+symbol
    params={'interval':'1d','range':'8mo','includePrePost':'false','includeAdjustedClose':'true','events':'div,splits'}
    resp=requests.get(url,params=params,headers={'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36'},timeout=(4,9))
    resp.raise_for_status()
    result=resp.json()['chart']['result']
    if not result:raise ValueError('没有找到美国上市的股票或 ETF')
    book=result[0];m=book["meta"];kind=m.get('instrumentType')
    if (m.get('symbol')!=symbol or m.get('currency')!='USD' or kind not in ('EQUITY','ETF')
            or m.get('exchangeTimezoneName')!='America/New_York'
            or m.get('exchangeName') not in ('NMS','NGM','NCM','NYQ','PCX','ASE','BTS','BZX','CBOE','NYS')):
        raise ValueError('仅支持以美元报价的美国交易所上市股票和 ETF')
    if (symbol in NAMES and kind!='EQUITY') or (symbol in FUNDS and kind!='ETF'):
        raise ValueError('证券类别发生变化，暂停更新')
    def day(ts):return dt.datetime.fromtimestamp(ts,NY).date()
    idx=[day(ts) for ts in book['timestamp']]
    a=pd.DataFrame(book['indicators']['quote'][0],index=idx)[['open','high','low','close','volume']]
    a['adj']=book['indicators']['adjclose'][0]['adjclose']
    a['split']=1.;a['dividend']=0.
    for key in ('dividends','splits'):
        for ev in book.get('events',{}).get(key,{}).values():
            d=day(ev['date'])
            if d in a.index:
                if key=='splits':a.loc[d,'split']*=float(ev['numerator'])/float(ev['denominator'])
                else:a.loc[d,'dividend']+=float(ev['amount'])
    stamp=dt.datetime.fromtimestamp(m.get('regularMarketTime',0),NY)
    if stamp.date()==idx[-1] and m.get('regularMarketPrice') and pd.isna(a.close.iloc[-1]):
        p=m['regularMarketPrice']
        if a.low.iloc[-1]-.005<=p<=a.high.iloc[-1]+.005:
            a.loc[idx[-1],['close','adj']]=p
    closed_today=(now.hour*60+now.minute>=980 and stamp.date()==now.date() and stamp.hour>=16)
    a=a.loc[(a.index<now.date())|((a.index==now.date())&closed_today)]
    a=a[~a.index.duplicated(keep='last')].sort_index().replace([np.inf,-np.inf],np.nan).dropna()
    a=a[(a[['open','close','adj','high','low','volume','split']]>0).all(axis=1)].tail(110).copy()
    if not len(a) or (now.date()-a.index[-1]).days>10:raise ValueError("近期没有有效的常规收盘价")
    a['date']=pd.to_datetime(a.index)
    a['symbol']=symbol
    a["kind"]="stock" if kind=="EQUITY" else "etf"
    a["name"]=NAMES.get(symbol) or FUNDS.get(symbol,[None])[0] or str(m.get('shortName') or symbol)[:50]
    return a.reset_index(drop=True)


@lru_cache(maxsize=16)
def _read(path,mtime,size):
    return pd.read_parquet(path)


def _price_file(path):
    stat=path.stat()
    return _read(str(path),stat.st_mtime_ns,stat.st_size)


def _latest_rates(dm):
    from .desk import rate_series
    exchange=rate_series(dm)
    return {k:v for k,v in exchange.items() if len(v)}


def _at(history,date,days=10):
    if history is None:return None
    i=history.index.searchsorted(date,side='right')-1
    if i<0 or (date-history.index[i]).days>days:return None
    rate=float(history.iloc[i])
    return rate if rate>0. and math.isfinite(rate) else None


def fx_to_usd(currency,date,rates):
    if currency=="USD":return 1.
    dollar=_at(rates.get("USD"),date)
    currency_cny=1. if currency=="CNY" else _at(rates.get(currency),date)
    return currency_cny/dollar if dollar and currency_cny else None


def item(symbol,name,kind,market,currency,raw,stamp,rate=1.,lot=1,source="Yahoo Finance",move=None,group='',premium=False):
    day=pd.Timestamp(stamp).strftime('%Y-%m-%d')
    if market=="HK":
        lot=HK_BOARD_LOTS.get(symbol,lot)
    return dict(symbol=symbol,name=name,kind=kind,market=market,currency=currency,
                verifiedLot=market!="HK" or symbol in HK_BOARD_LOTS,
                local=round(float(raw),5),price=round(float(raw)*rate,6),day=day,
                rate=round(rate,9),step=1 if market=="US" else 1000*max(1,int(lot)),source=source,
                move=round(move,7) if move is not None and math.isfinite(move) else None,group=group,premium=premium)


def _local_funds(dm,rates):
    """Read local prices in units of the trading currency, using only dated FX."""
    out={}
    for a in dm.all_assets:
        s=a['symbol'];path=dm._parquet_path(s)
        if not path.is_file():continue
        try:
            bars=_price_file(path).sort_values('date').tail(24)
            if bars.empty:continue
            row=bars.iloc[-1];date=pd.Timestamp(row.date)
            if date>pd.Timestamp.now().normalize():continue
            scale=float(a.get("price_scale",1.))
            raw=round(float(row.close)*scale,6)
            fx=fx_to_usd(a['currency'],date,rates)
            if not fx or not math.isfinite(raw) or raw<=0.:continue
            move=float(row.close)/float(bars.close.iloc[-2])-1 if len(bars)>1 and bars.close.iloc[-2]>0 else None
            market=a['market']
            lot=a.get('lot_size') or (100 if market in ('CN','HK') else 1)
            out[s]=item(s,a['name'],'etf',market,a['currency'],raw,date,fx,lot,'本地 ETF 日线',
                        move,a.get("exposure_group",''),bool(a.get('check_premium')))
            if market=="HK" and a.get("lot_size"):
                out[s]["verifiedLot"]=True
            out[s]['trend']=[round(float(v)*scale,5) for v in bars.close if math.isfinite(v) and v>0]
        except (OSError,KeyError,TypeError,ValueError,ArithmeticError):continue
    return out


@lru_cache(maxsize=10)
def _summaries(path,mtime,size):
    rows=_read(path,mtime,size)
    quotes={}
    for s,b in rows.groupby('symbol',sort=False):
        r=b.iloc[-1]
        if not (float(r.close)>0. and math.isfinite(r.close)):continue
        change=float(r.adj/b.adj.iloc[-2]-1) if len(b)>1 else None
        group=GROUPS.get(s) or FUNDS.get(s,['',''])[1]
        quotes[s]=item(s,r['name'],r['kind'],'US','USD',round(float(r.close),4),r.date,move=change,group=group)
        quotes[s]['trend']=[round(float(v),4) for v in b.adj.tail(24)]
    return quotes


class PracticeQuotes:
    def __init__(self):
        self.gate=threading.RLock()
        self._thread=None

    @staticmethod
    def path(dm):return dm.data_dir/'practice'/'us_daily.parquet'

    def source(self,dm):
        p=self.path(dm)
        return p if p.is_file() else SEED

    def book(self,dm):
        p=self.source(dm)
        with self.gate:
            if not p.exists():p=SEED
            st=p.stat()
            prices=_read(str(p),st.st_mtime_ns,st.st_size)
            marks=dict(_summaries(str(p),st.st_mtime_ns,st.st_size))
        rates=_latest_rates(dm)
        for symbol,quote in _local_funds(dm,rates).items():
            if symbol not in marks or quote['day']>marks[symbol]['day']:
                marks[symbol]=quote
        return marks,prices,rates

    def bars(self,dm,symbol):
        """Native-currency OHLCV matching the reference price used by the shared book."""
        if not isinstance(symbol,str):raise ValueError('请先选择证券')
        marks,frame,_=self.book(dm)
        if symbol not in marks:raise ValueError('当前没有可展示的收盘行情')
        q=marks[symbol]
        if q['source']=='本地 ETF 日线':
            asset=next(x for x in dm.all_assets if x['symbol']==symbol)
            data=_price_file(dm._parquet_path(symbol))
            scale=float(asset.get('price_scale',1.))
        else:
            data=frame[frame.symbol==symbol]
            scale=1.
        bars=[]
        for row in data.sort_values('date').drop_duplicates('date',keep='last').tail(110).itertuples():
            day=pd.Timestamp(row.date).strftime('%Y-%m-%d')
            prices=[round(float(getattr(row,name))*scale,6) for name in ('open','high','low','close')]
            if day>q['day'] or not all(v>0 and math.isfinite(v) for v in prices):continue
            vol=getattr(row,'volume',0)
            bars.append([day,*prices,int(vol) if pd.notna(vol) and math.isfinite(vol) and vol>0 else 0])
        return dict(symbol=symbol,currency=q['currency'],bars=bars)

    def save(self,dm,fresh,owner=None):
        p=self.path(dm);p.parent.mkdir(exist_ok=True,parents=True)
        # Only merging & replacing take the shared lock. Never block the ledger on network I/O.
        with sync.store(dm) as db,self.gate:
            if owner and sync.read(db,'refresh',{}).get('owner')!=owner:return 0
            current=_price_file(p if p.is_file() else SEED)
            last=current.groupby('symbol').date.max().to_dict()
            chosen={s:f for s,f in fresh.items() if len(f) and (s not in last or f.date.iloc[-1]>=last[s])}
            if chosen:
                frame=pd.concat([current[~current.symbol.isin(chosen)],*chosen.values()],ignore_index=True)
                frame=frame.sort_values(['symbol','date']).reset_index(drop=True)
                if frame.duplicated(['symbol','date']).any():raise ValueError("重复日线，未更新行情")
                tmp=p.with_suffix('.'+uuid4().hex+'.new')
                try:
                    frame.to_parquet(tmp,index=False,compression='zstd')
                    tmp.replace(p)
                finally:tmp.unlink(missing_ok=True)
            return len(chosen)

    def find(self,dm,code):
        sym=str(code).strip().upper()
        if not TICKER.fullmatch(sym):raise ValueError("请填写美股或美股 ETF 的完整代码")
        existing=self.book(dm)[0]
        if sym in existing:return existing[sym]
        if len(existing)>550:raise ValueError("本机模拟证券库已满")
        try:prices=fetch_us(sym)
        except (requests.RequestException,KeyError,IndexError,TypeError):raise ValueError("暂时查不到该美股代码，请核对代码或重试") from None
        self.save(dm,{sym:prices})
        return self.book(dm)[0][sym]

    def info(self,dm):
        with sync.store(dm,writing=False) as db:return sync.progress(db)

    def start(self,dm):
        with sync.store(dm) as db:
            current=sync.progress(db)
            if current['active']:return current
            names=list(self.book(dm)[1].symbol.unique())
            owner=uuid4().hex
            sync.put(db,'refresh',dict(active=True,done=0,total=len(names),updated=0,owner=owner,
                                      expires=time.time()+90,message='正在更新美国股票和 ETF'))
            started=sync.progress(db)
        self._thread=threading.Thread(target=self._refresh,args=(dm,names,owner),daemon=True)
        self._thread.start()
        return started

    def _refresh(self,dm,syms,owner):
        fresh={}
        def report(**fields):
            with sync.store(dm) as db:
                task=sync.read(db,'refresh',{})
                if task.get('owner')==owner:
                    task.update(fields,expires=time.time()+90)
                    sync.put(db,'refresh',task)
        def worker(s):
            out=fetch_us(s)
            time.sleep(.25)
            return out
        try:
            with ThreadPoolExecutor(max_workers=4) as pool:
                jobs={pool.submit(worker,s):s for s in syms}
                last=0
                for i,f in enumerate(as_completed(jobs),1):
                    try:fresh[jobs[f]]=f.result()
                    except Exception:pass
                    if time.monotonic()-last>=.6:
                        report(done=i)
                        last=time.monotonic()
            n=self.save(dm,fresh,owner)
            msg=f'已核对 {n}/{len(syms)} 只美国证券' + ('，缺失标的保留旧行情' if n<len(syms) else '')
        except Exception:
            msg='更新未完成，已保留原有行情';n=0
        finally:report(active=False,done=len(syms),updated=n,message=msg)
