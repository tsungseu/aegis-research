"""Validated, per-user, point-in-time market archives. Only published data is readable."""
from __future__ import annotations

import base64
import binascii
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timedelta, timezone
import hashlib
import json
from pathlib import Path
import re
import time
from uuid import uuid4

import numpy as np
import pandas as pd
import requests

from . import practice_sync as sync, market_clock as clock, lab_store as store
from .lab_store import LabError, check_fields, dump, identifier, private

PERIODS=("1m","1d")
FX=("CNY=X","HKDCNY=X")
MAX_UPLOAD=32*1024*1024
MAX_ROWS=300_000
MAX_CHUNK=40*1024
BAR=["open","high","low","close","volume"]
COLUMNS=["ts","day",*BAR,"adj","split","dividend","premium","auction","suspended","available"]
SOURCES={"yahoo":"Yahoo Finance","sina":"新浪财经","opend":"富途 OpenD","local":"本地导入"}


def code(s):
    return s if isinstance(s,str) and s in FX else clock.symbol_id(s)


def period(value):
    if value not in PERIODS:
        raise LabError("周期应为日线或 1 分钟。")
    return value


def date_range(start,end):
    for v in (start,end):
        if not isinstance(v,str) or not re.fullmatch(r"20\d{2}-\d{2}-\d{2}",v):
            raise LabError("请使用 YYYY-MM-DD 日期。")
    try:
        days=(pd.Timestamp(end)-pd.Timestamp(start)).days
    except ValueError:
        raise LabError("日期无效，请核对年月日。") from None
    if not 0<=days<=3660:
        raise LabError("日期范围无效或超过十年。")
    return start,end


def directory(dm):
    p=dm.data_dir/"history"
    p.mkdir(parents=True,exist_ok=True)
    if p.resolve()!=dm.data_dir.resolve()/"history":
        raise LabError("行情目录必须位于本用户工作区。")
    return p.resolve()


def expected(symbol,start,end,freq):
    venue=clock.market(symbol)
    days=clock.sessions(venue,start,end)
    if freq=="1d":
        return set(days)
    if len(days)>370:
        raise LabError("分钟清单按年分段校验，请缩短查询。")
    return {ts for d in days for ts in clock.minutes(venue,d,symbol)}


def coverage(df,symbol,freq,start,end):
    date_range(start,end)
    zone=clock.ZONE[clock.market(symbol)] if symbol not in FX else "UTC"
    view=df.loc[(df.day>=start)&(df.day<=end)]
    rows=len(view)
    if symbol in FX:
        gaps=[]
    else:
        missing=expected(symbol,start,end,freq)-set(view.ts if freq=="1m" else view.day)
        gaps=sorted(missing)
    examples=[datetime.fromtimestamp(int(t),clock.ZoneInfo(zone)).strftime("%Y-%m-%d %H:%M")
              if freq=="1m" else t for t in gaps[:16]]
    return dict(rows=rows,start=start,end=end,gaps=len(gaps),examples=examples,
                complete=not gaps and bool(rows),suspended=int(view.suspended.sum()),
                auctions=int(view.auction.sum()),zeroVolume=int((view.volume==0).sum()))


def normalize(data,symbol,freq,*,zone=None,label="start",strict=True):
    """The exact start of a tradable interval and the time it becomes knowable differ."""
    symbol=code(symbol)
    period(freq)
    if label not in ("start","end"):
        raise LabError("须指定时间戳表示开始或结束。")
    if not 0<len(data)<=MAX_ROWS:
        raise LabError(f"空文件或数据超过 {MAX_ROWS:,} 行。")
    df=data.copy()
    df.columns=[str(x).strip().lower() for x in df.columns]
    if df.columns.duplicated().any():
        raise LabError("存在重复字段名。")
    if "symbol" in df and any(code(s)!=symbol for s in df.symbol.astype(str).unique()):
        raise LabError("文件含其他证券，请按证券分别导入。")
    if symbol in FX and freq!="1d":
        raise LabError("汇率目前按日线导入。")
    venue=clock.market(symbol)
    local=clock.ZONE[venue] if symbol not in FX else "UTC"
    if "ts" in df:
        dates=pd.to_datetime(df["ts"],unit="s",utc=True,errors="coerce").dt.tz_convert(local)
    else:
        field=next((k for k in ("timestamp","datetime","date","time") if k in df),None)
        if field is None:
            raise LabError("缺少 timestamp 或 date 字段。")
        if not zone or zone not in ("UTC",*clock.ZONE.values()):
            raise LabError("请明确选择文件时区。")
        dates=pd.to_datetime(df[field],errors="coerce",format="mixed")
        if not isinstance(dates.dtype,pd.DatetimeTZDtype):
            dates=dates.dt.tz_localize(zone,ambiguous="raise",nonexistent="raise")
        dates=dates.dt.tz_convert(local)
    if dates.isna().any():
        raise LabError("时间戳无效，请检查日期和时区。")
    if freq=="1m" and label=="end":
        dates=dates-pd.Timedelta(minutes=1)
    if freq=="1m" and ((dates.dt.second!=0)|(dates.dt.microsecond!=0)).any():
        raise LabError("时间戳未对齐整分钟。")
    df["day"]=dates.dt.strftime("%Y-%m-%d")
    df["ts"]=dates.dt.as_unit("s").astype("int64")
    df["auction"]=False
    if freq=="1m":
        wanted=expected(symbol,df.day.min(),df.day.max(),freq)
        valid=df.ts.isin(wanted)
        if strict and not valid.all():
            raise LabError("含休市、集合竞价中间记录或错时区数据，首条 "+str(dates.loc[~valid].iloc[0]))
        df=df.loc[valid].copy()
        if venue=="CN":
            df["auction"]=[clock.auction(venue,d,int(t),symbol) for t,d in zip(df.ts,df.day)]
        df["available"]=df.ts+60
    elif symbol in FX:
        df["ts"]=pd.to_datetime(df.day,utc=True).dt.as_unit("s").astype("int64")
        df["available"]=df.ts+86400
        for name in BAR:
            if name not in df and "close" in df:
                df[name]=df.close if name!="volume" else 0
    else:
        valid=df.day.isin(expected(symbol,df.day.min(),df.day.max(),freq))
        if strict and not valid.all():
            raise LabError("包含非交易日 "+df.loc[~valid,"day"].iloc[0])
        df=df.loc[valid].copy()
        ts={d:clock.window(venue,d) for d in df.day.unique()}
        df["ts"]=[ts[d][0] for d in df.day]
        df["available"]=[ts[d][3] for d in df.day]
    if not set(BAR)<=set(df.columns):
        raise LabError("缺少 OHLCV 字段 "+", ".join(sorted(set(BAR)-set(df.columns))))
    for key,default in (("adj",df.close),("split",1),("dividend",0),("premium",np.nan),("suspended",False)):
        if key not in df:
            df[key]=default
    if not df.suspended.isin([True,False,0,1]).all():
        raise LabError("停牌标志须为 0 或 1")
    df["suspended"]=df.suspended.astype(bool)
    for k in (*BAR,"adj","split","dividend","premium"):
        col=pd.to_numeric(df[k],errors="coerce")
        if strict and (df[k].notna()&~np.isfinite(col)).any():
            raise LabError("无效数字 "+k)
        df[k]=col.astype(float)
    regular=[*BAR,"adj","split","dividend"]
    bad=(~np.isfinite(df[regular]).all(axis=1)|(df[["close","open","low","high","adj","split"]]<=0).any(axis=1)
         |(df.volume<0)|(df.high+1e-7<df[["low","open","close"]].max(axis=1))
         |(df.low-1e-7>df[["high","open","close"]].min(axis=1))|(df.dividend<0)
         |(df.suspended & (df.volume!=0)))
    if strict and bad.any():
        raise LabError("OHLC、成交量或公司行动无效，首条错误位于 "+str(df.index[bad][0])+" 行。")
    df=df.loc[~bad,COLUMNS].drop_duplicates().sort_values("ts")
    if df.empty:
        raise LabError("没有有效行情。","COVERAGE_GAP")
    if df.ts.duplicated().any():
        raise LabError("相同证券同一时间的报价冲突，原始版本未修改。")
    if strict and int(df.available.max())>time.time()+2:
        raise LabError("不能将尚未完成的行情发布为历史数据。")
    if not strict:
        df=df[df.available<=time.time()]
    if df.empty:
        raise LabError("所选区间没有已结束的行情。")
    return df.reset_index(drop=True)


def _source_frame(symbol,freq,source,start,end):
    if source=="opend":
        return _futu_bars(symbol,freq,start,end)
    session=requests.Session()
    session.headers["User-Agent"]="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/128.0.0.0 Safari/537.36"
    if source=="sina":
        if clock.market(symbol)!="CN":
            raise LabError("此行情通道限沪深证券。")
        url="https://quotes.sina.cn/cn/api/json_v2.php/CN_MarketDataService.getKLineData"
        r=session.get(url,params=dict(symbol=symbol[-2:].lower()+symbol[:6],scale=1 if freq=="1m" else 240,ma="no",datalen=1970),timeout=14)
        r.raise_for_status()
        bars=pd.DataFrame(r.json()).rename(columns={"day":"timestamp"})
        return normalize(bars,symbol,freq,zone="Asia/Shanghai",label="end",strict=False)
    if source!="yahoo":
        raise LabError("行情来源不在支持列表内。")
    sym=symbol.replace(".SH",".SS")
    url="https://query1.finance.yahoo.com/v8/finance/chart/"+sym
    params={"interval":freq,"includePrePost":"false"}
    if freq=="1m":
        params.update(range="5d")
        if end<(datetime.now(timezone.utc).date()-timedelta(days=5)).isoformat():
            params.pop("range")
            params.update(period1=int(pd.Timestamp(start,tz="UTC").timestamp()),period2=int(pd.Timestamp(end,tz="UTC").timestamp()+86400))
    else:
        params.update(period1=int(pd.Timestamp(start,tz="UTC").timestamp()-86400),
                      period2=int(pd.Timestamp(end,tz="UTC").timestamp()+86400),events="div,splits")
    r=session.get(url,params=params,timeout=16)
    r.raise_for_status()
    packet=r.json()["chart"]["result"][0]
    if packet["meta"]["symbol"].upper()!=sym:
        raise LabError("来源返回了其他证券，数据已丢弃。")
    bars=pd.DataFrame(packet["indicators"]["quote"][0])
    bars["ts"]=packet["timestamp"]
    if freq=="1d":
        bars["adj"]=packet["indicators"].get("adjclose",[{}])[0].get("adjclose",bars.close)
        bars["split"]=1.
        bars["dividend"]=0.
        venue=clock.market(symbol)
        zone=clock.ZONE[venue] if symbol not in FX else "UTC"
        if symbol in FX:
            # Provider labels FX daily bars by the exchange-local date.
            z=packet["meta"].get("exchangeTimezoneName","UTC")
            dates=pd.to_datetime(bars.ts,unit="s",utc=True).dt.tz_convert(z).dt.strftime("%Y-%m-%d")
            bars["ts"]=pd.to_datetime(dates,utc=True).dt.as_unit("s").astype("int64")
        days=pd.to_datetime(bars.ts,unit="s",utc=True).dt.tz_convert(zone).dt.date
        for kind,col in (("splits","split"),("dividends","dividend")):
            for event in packet.get("events",{}).get(kind,{}).values():
                d=datetime.fromtimestamp(event["date"],clock.ZoneInfo(zone)).date()
                bars.loc[days==d,col]=event["amount"] if col=="dividend" else event["numerator"]/event["denominator"]
    return normalize(bars,symbol,freq,strict=False)


def _futu_bars(symbol,freq,start,end):
    from .opend import futu_code
    from .practice_realtime import ZONES
    from .opend import OpenDFeed
    import futu as ft
    if symbol in FX or not futu_code(symbol):
        raise LabError("富途未提供该代码的历史行情。")
    context=ft.OpenQuoteContext(host="127.0.0.1",port=OpenDFeed().port)
    try:
        batches=[]
        page=None
        for _ in range(350):
            result,data,page=context.request_history_kline(
                futu_code(symbol),start=start,end=end,
                ktype=ft.KLType.K_1M if freq=="1m" else ft.KLType.K_DAY,
                autype=ft.AuType.NONE,max_count=1000,page_req_key=page)
            if result!=ft.RET_OK:
                raise LabError("OpenD 历史行情不可用，请核验市场权限和查询额度。","NO_ENTITLEMENT")
            batches.append(data)
            if not page:
                break
        frame=pd.concat(batches,ignore_index=True).rename(columns={"time_key":"timestamp"})
        return normalize(frame,symbol,freq,zone=clock.ZONE[clock.market(symbol)],label="end" if freq=="1m" else "start",strict=False)
    finally:
        context.close()


def metadata(dm,symbol,freq,dataset=None):
    with sync.store(dm,writing=False) as db:
        if dataset:
            r=db.execute("SELECT record FROM data_manifest WHERE id=? AND symbol=? AND period=?",
                         (identifier(dataset),symbol,freq)).fetchone()
            if not r:
                private()
        else:
            r=db.execute("SELECT record FROM data_manifest WHERE active=1 AND symbol=? AND period=?",
                         (symbol,freq)).fetchone()
    return json.loads(r[0]) if r else None


def read_data(dm,manifest):
    root=directory(dm)
    parts=[]
    for piece in manifest["parts"]:
        filename=root/(identifier(piece)+".parquet")
        if not filename.is_file() or filename.resolve().parent!=root:
            raise LabError("历史版本文件缺失，请重新同步。","COVERAGE_GAP")
        raw=filename.read_bytes()
        if hashlib.sha256(raw).hexdigest()!=piece:
            raise LabError("历史行情校验失败，请恢复相应版本。","COVERAGE_GAP")
        import io
        parts.append(pd.read_parquet(io.BytesIO(raw)))
    return pd.concat(parts,ignore_index=True) if len(parts)>1 else parts[0]


def publish(dm,symbol,freq,source,data,*,replace=False,adjust="raw",previous=None,expected_previous=False):
    import io
    root=directory(dm)
    symbol=code(symbol)
    current=metadata(dm,symbol,freq)
    if expected_previous and (current or {}).get("id")!=previous:
        raise LabError("原有数据已经变化，请重新预览。","STALE_REV")
    if current:
        if current["source"]!=source or current.get("adjust")!=adjust:
            if not replace:
                raise LabError("数据源或复权方式冲突，请在预览页明确切换版本。","SOURCE_CONFLICT")
        else:
            old=read_data(dm,current)
            common=old[old.ts.isin(data.ts)]
            if source=="local" and len(common) and not replace:
                other=data[data.ts.isin(common.ts)]
                if not common.reset_index(drop=True).equals(other.reset_index(drop=True)):
                    raise LabError("同一时间的旧数据不同，确认修订后方可替换。","SOURCE_CONFLICT")
            data=pd.concat([old[~old.ts.isin(data.ts)],data],ignore_index=True).sort_values("ts").reset_index(drop=True)
    parts=[]
    for _,chunk in data.groupby(data.day.str[:7] if freq=="1m" else data.day.str[:4],sort=True):
        temp=io.BytesIO()
        chunk.reset_index(drop=True).to_parquet(temp,index=False,compression="zstd")
        blob=temp.getvalue()
        name=hashlib.sha256(blob).hexdigest()
        parts.append(name)
        path=root/(name+".parquet")
        if not path.exists():
            tmp=root/(uuid4().hex+".tmp")
            try:
                tmp.write_bytes(blob)
                tmp.replace(path)
            finally:
                tmp.unlink(missing_ok=True)
    checksum=store.digest([parts,adjust])
    start,end=data.day.min(),data.day.max()
    v=clock.market(symbol)
    meta=dict(id=uuid4().hex,symbol=symbol,period=freq,source=source,provider=SOURCES[source],
              zone=clock.ZONE[v] if symbol not in FX else "UTC",currency=clock.CURRENCY[v] if symbol not in FX else "CNY",
              adjust=adjust,acquired=time.time(),parts=parts,digest=checksum,**coverage(data,symbol,freq,start,end))
    with sync.store(dm) as db:
        prev=db.execute("SELECT id FROM data_manifest WHERE active=1 AND symbol=? AND period=?",(symbol,freq)).fetchone()
        if (prev[0] if prev else None)!=(current or {}).get("id"):
            raise LabError("行情版本已变化，请刷新后重试。","STALE_REV")
        stored=db.execute("SELECT id,record FROM data_manifest WHERE symbol=? AND period=? AND source=? AND digest=?",
                          (symbol,freq,source,checksum)).fetchone()
        db.execute("UPDATE data_manifest SET active=0 WHERE symbol=? AND period=?",(symbol,freq))
        if stored:
            meta=json.loads(stored[1])
            db.execute("UPDATE data_manifest SET active=1 WHERE id=?",(stored[0],))
        else:
            db.execute("INSERT INTO data_manifest VALUES(?,?,?,?,?,1,?)",(meta["id"],symbol,freq,source,checksum,dump(meta)))
        store.bump(db)
    return meta


def sync_one(dm,symbol,freq,start,end,source="free",replace=False):
    sym=code(symbol)
    date_range(start,end)
    period(freq)
    if source=="free":
        source="sina" if clock.market(sym)=="CN" else "yahoo"
    if source not in ("yahoo","opend","sina"):
        raise LabError("不支持指定的历史来源。")
    previous=metadata(dm,sym,freq)
    lo=start
    if previous and previous["source"]==source and not replace:
        if previous["start"]<=start and previous["end"]>=end:
            c=coverage(read_data(dm,previous),sym,freq,start,end)
            if c["complete"]:
                return previous
        if previous["start"]<=start and previous["gaps"]==0 and previous["end"]<end:
            lo=max(start,previous["end"])
    try:
        df=_source_frame(sym,freq,source,lo,end)
    except LabError:
        raise
    except (requests.RequestException,TypeError,ValueError,IndexError,KeyError,RuntimeError,OSError) as error:
        raise LabError(f"{sym} {SOURCES[source]} 暂无可用的 {freq} 历史，请缩短区间、检查连接或导入文件。","TEMPORARY") from error
    view=df[(df.day>=lo)&(df.day<=end)].copy()
    if view.empty:
        raise LabError(f"{sym} 无所选区间数据，可用 {df.day.min()} 至 {df.day.max()}。","COVERAGE_GAP")
    # Split-adjusted histories must be refreshed consistently across the entire snapshot.
    if previous and previous["source"]==source and freq=="1d" and previous["start"]<lo and len(view):
        old=read_data(dm,previous)
        overlap=old.merge(view,on="ts",suffixes=("_old","_new"))
        if len(overlap) and (not np.allclose(overlap.adj_old,overlap.adj_new,rtol=1e-5)
                             or not np.allclose(overlap.close_old,overlap.close_new,rtol=1e-5)):
            view=_source_frame(sym,freq,source,previous["start"],end)
            if view.day.min()>previous["start"]:
                raise LabError("复权基准变化，须完整重取旧数据后再发布。")
    return publish(dm,sym,freq,source,view,replace=replace)


def inventory(dm,args):
    check_fields(args,(),("symbols","period","start","end","allVersions"))
    symbols={code(s) for s in args.get("symbols",[])}
    freq=period(args["period"]) if args.get("period") else None
    with sync.store(dm,writing=False) as db:
        rows=db.execute("SELECT record,active FROM data_manifest ORDER BY rowid DESC").fetchall()
    result=[]
    for text,active in rows:
        m=json.loads(text)
        if not active and not args.get("allVersions"):
            continue
        if (symbols and m["symbol"] not in symbols) or (freq and m["period"]!=freq):
            continue
        m["active"]=bool(active)
        if args.get("start") and args.get("end"):
            m["requested"]=coverage(read_data(dm,m),m["symbol"],m["period"],args["start"],args["end"])
        m.pop("parts")
        result.append(m)
    needed=[s for s in symbols if not any(m["symbol"]==s for m in result)]
    return dict(items=result,missing=needed,sources=SOURCES)


def upload(dm,op,args):
    """A per-owner streaming upload carried by bounded component RPC frames (<64 KiB)."""
    root=directory(dm)
    if op=="importStart":
        check_fields(args,("name","size"))
        name=args["name"]
        if not isinstance(name,str) or not re.fullmatch(r"[^/\\:\x00-\x1f]{1,100}\.(?:csv|parquet)",name,re.I):
            raise LabError("仅支持 CSV 和 Parquet 文件名。")
        size=store.integer(args["size"],1,MAX_UPLOAD,"文件长度")
        uid=uuid4().hex
        with sync.store(dm) as db:
            for old, in db.execute("SELECT id FROM upload WHERE created<?",(time.time()-3600,)).fetchall():
                (root/(identifier(old)+".upload")).unlink(missing_ok=True)
                (root/(identifier(old)+".checked")).unlink(missing_ok=True)
                db.execute("DELETE FROM upload WHERE id=?",(old,))
            if db.execute("SELECT COALESCE(sum(size),0) FROM upload").fetchone()[0]+size>MAX_UPLOAD*3:
                raise LabError("临时上传空间不足，请先提交其他文件或稍后重试。")
            db.execute("INSERT INTO upload VALUES(?,?,?,?,NULL)",(uid,time.time(),size,name))
            (root/(uid+".upload")).touch(exist_ok=False)
        return dict(uploadId=uid,chunkBytes=MAX_CHUNK)
    uid=identifier(args.get("uploadId"))
    path=root/(uid+".upload")
    with sync.store(dm,writing=op=="importChunk") as db:
        row=db.execute("SELECT size,name,preview FROM upload WHERE id=? AND created>?",(uid,time.time()-3600)).fetchone()
        if not row or not path.is_file() or path.resolve().parent!=root:
            private()
        size,name,payload=row
        if op=="importChunk":
            check_fields(args,("uploadId","offset","data"))
            offset=store.integer(args["offset"],0,size)
            try:
                chunk=base64.b64decode(args["data"],validate=True)
            except (TypeError,binascii.Error,ValueError):
                raise LabError("上传数据格式无效。") from None
            if payload or not chunk or len(chunk)>MAX_CHUNK or len(chunk)+offset>size:
                raise LabError("分块大小错误或该文件已进入校验流程。")
            with path.open("r+b") as writer:
                length=writer.seek(0,2)
                if offset==length:
                    writer.write(chunk)
                    return dict(offset=length+len(chunk))
                writer.seek(offset)
                if offset<length and writer.read(len(chunk))==chunk:
                    return dict(offset=length)
                raise LabError("上传位置不同步，请重试。","STALE_REV")
        if path.stat().st_size!=size:
            raise LabError("文件上传尚未完成。")
    if op=="importPreview":
        check_fields(args,("uploadId","symbol","period","zone","label","adjust"),("currency",))
        symbol,freq=code(args["symbol"]),period(args["period"])
        currency=clock.CURRENCY[clock.market(symbol)] if symbol not in FX else "CNY"
        if args["adjust"] not in ("raw","adjusted") or args["zone"] not in ("UTC",*clock.ZONE.values()):
            raise LabError("请选择实际时区和复权方式。")
        if args.get("currency",currency)!=currency:
            raise LabError("币种与证券市场不一致。")
        try:
            if name.lower().endswith(".parquet"):
                from pyarrow.parquet import ParquetFile
                import pyarrow as pa
                with ParquetFile(path) as file:
                    fields=file.schema_arrow
                    if (file.metadata.num_rows>MAX_ROWS or len(fields)>24 or
                        sum(file.metadata.row_group(i).total_byte_size for i in range(file.num_row_groups))>128*1024**2 or
                        any(pa.types.is_nested(f.type) for f in fields)):
                        raise LabError("Parquet 文件展开后超过限制或有嵌套列。")
                    source=file.read().to_pandas()
            else:
                source=pd.read_csv(path,encoding="utf-8-sig",nrows=MAX_ROWS+1)
            df=normalize(source,symbol,freq,zone=args["zone"],label=args["label"])
        except LabError:
            raise
        except Exception as exc:
            raise LabError("无法解析导入文件，请核对 UTF-8 编码、日期、字段和数据类型。") from exc
        old=metadata(dm,symbol,freq)
        changes=0
        if old:
            merged=read_data(dm,old).merge(df,on="ts",suffixes=("_a","_b"))
            changes=int(sum(not np.allclose(x,y,equal_nan=True,rtol=1e-10) for x,y in zip(
                merged[[k+"_a" for k in BAR+["adj","premium"]]].to_numpy(),
                merged[[k+"_b" for k in BAR+["adj","premium"]]].to_numpy())))
        preview=dict(symbol=symbol,period=freq,zone=args["zone"],adjust=args["adjust"],currency=currency,
                     duplicates=len(source)-len(df),changed=changes,previous=(old or {}).get("id"),
                     differentSource=bool(old and old["source"]!="local"),previewId=uuid4().hex,
                     **coverage(df,symbol,freq,df.day.min(),df.day.max()))
        with sync.store(dm) as db:
            new=root/(uid+".checked")
            df.to_parquet(new,index=False)
            db.execute("UPDATE upload SET preview=? WHERE id=?",(dump(preview),uid))
        return preview
    check_fields(args,("uploadId","previewId"),("replace",))
    data=json.loads(payload or "{}")
    if data.get("previewId")!=args["previewId"] or not payload:
        private()
    checked=root/(uid+".checked")
    entry=publish(dm,data["symbol"],data["period"],"local",pd.read_parquet(checked),
                  replace=args.get("replace") is True,adjust=data["adjust"],previous=data.get("previous"),expected_previous=True)
    with sync.store(dm) as db:
        db.execute("DELETE FROM upload WHERE id=?",(uid,))
    path.unlink(missing_ok=True)
    checked.unlink(missing_ok=True)
    return entry
