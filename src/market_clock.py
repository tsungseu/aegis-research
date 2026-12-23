"""Exchange sessions, cutoffs and canonical security identifiers for the paper desk."""
from datetime import datetime, timedelta, timezone
from functools import lru_cache
import re
from zoneinfo import ZoneInfo

import pandas as pd

from .lab_store import LabError

CALENDARS = {"US":"XNYS", "CN":"XSHG", "HK":"XHKG"}
ZONE = {"US":"America/New_York", "CN":"Asia/Shanghai", "HK":"Asia/Hong_Kong"}
CURRENCY = {"US":"USD", "CN":"CNY", "HK":"HKD"}


def symbol_id(value):
    if not isinstance(value,str):
        raise LabError("证券代码无效")
    s=value.upper().strip()
    if s.startswith("US."):
        s=s[3:]
    if re.fullmatch(r"(SH|SZ)\.\d{6}",s):
        s=s[3:]+"."+s[:2]
    if re.fullmatch(r"HK\.\d{1,5}",s):
        s=s[3:]+".HK"
    if re.fullmatch(r"\d{1,5}\.HK",s):
        return str(int(s[:-3])).zfill(4)+".HK"
    if not re.fullmatch(r"(?:[A-Z][A-Z0-9-]{0,11}(?:\.[A-Z])?|\d{6}\.(SH|SZ))",s):
        raise LabError("请输入有市场标识的股票或 ETF 代码。")
    return s


def market(symbol):
    return "CN" if symbol.endswith((".SH",".SZ")) else "HK" if symbol.endswith(".HK") else "US"


@lru_cache(maxsize=3)
def calendar(venue):
    import exchange_calendars as xc
    if venue not in CALENDARS:
        raise LabError("此市场尚无已校验的交易日历，仅可观察。")
    return xc.get_calendar(CALENDARS[venue])


def sessions(venue, start, end):
    cal=calendar(venue)
    lo,hi=pd.Timestamp(start),pd.Timestamp(end)
    if lo>hi or lo<cal.first_session or hi>cal.last_session:
        raise LabError("日期超出可核验交易日历，请缩短日期范围。","COVERAGE_GAP")
    return [d.date().isoformat() for d in cal.sessions_in_range(lo,hi)]


@lru_cache(maxsize=8192)
def window(venue, day):
    cal=calendar(venue)
    try:
        row=cal.schedule.loc[pd.Timestamp(day)]
    except KeyError:
        raise LabError(f"{venue} {day} 非交易日或日历尚无覆盖","COVERAGE_GAP") from None
    return tuple(int(t.timestamp()) if not pd.isna(t) else None for t in row[["open","break_start","break_end","close"]])


def minutes(venue,day,symbol=""):
    start,left,right,end=window(venue,day)
    # SSE 2026 rules section 2.4.2 (effective July 6). A single close observation
    # at 15:00 is an auction result, not three continuously tradable minutes.
    if venue=="CN" and (day>="2026-07-06" or symbol.endswith(".SZ")):
        return (*range(start,left,60),*range(right,end-180,60),end-60)
    if left:
        return (*range(start,left,60),*range(right,end,60))
    return tuple(range(start,end,60))


def auction(venue, day, timestamp, symbol=""):
    return (venue=="CN" and (day>="2026-07-06" or symbol.endswith(".SZ"))
            and timestamp>=window(venue,day)[3]-180)


def active_day(venue, ts=None):
    """DAY orders placed after the bell are explicitly queued for the next session."""
    t=datetime.now(timezone.utc) if ts is None else datetime.fromtimestamp(ts,timezone.utc)
    local=t.astimezone(ZoneInfo(ZONE[venue]))
    cal=calendar(venue)
    try:
        d=cal.date_to_session(pd.Timestamp(local.date()),direction="next")
        if int(cal.session_close(d).timestamp()) <= t.timestamp():
            d=cal.next_session(d)
    except (ValueError,IndexError,KeyError):
        raise LabError("下一交易日尚未核验，暂不能提交 DAY 委托。") from None
    day=d.date().isoformat()
    return day,window(venue,day)[3]


def last_session(venue, epoch):
    cal=calendar(venue)
    t=datetime.fromtimestamp(epoch,ZoneInfo(ZONE[venue]))
    d=cal.date_to_session(pd.Timestamp(t.date()),direction="previous")
    if cal.session_close(d).timestamp()>epoch:
        d=cal.previous_session(d)
    return d.date().isoformat()
