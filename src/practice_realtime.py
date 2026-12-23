"""Build a paper-only signal universe and validate OpenD prints in exchange time.

Daily bars select the candidates. Nothing in the daily book is an executable
intraday price. The quote adapter never opens a brokerage trade context.
"""
from __future__ import annotations

from copy import deepcopy
from datetime import datetime, timezone
import math
from zoneinfo import ZoneInfo

import pandas as pd

from .opend import futu_code
from .practice import valuation
from .practice_quotes import NY, fx_to_usd, item
from .practice_strategy import allocation

HK = ZoneInfo("Asia/Hong_Kong")
CN = ZoneInfo("Asia/Shanghai")
ZONES = {"US": NY, "HK": HK, "SH": CN, "SZ": CN}
RIGHTS = {"LV1", "LV2", "LV3", "SF"}
MAX_AGE = 10
FUTURE_SKEW = 2


def venue(symbol):
    try:
        return futu_code(symbol) or ""
    except (ValueError, KeyError, TypeError):
        return ""


def local_time(code, now):
    market = code.partition(".")[0]
    return now.astimezone(ZONES[market])


def regular(code, now, markets):
    """Require BOTH the exchange status (holidays/early close) and the correct wall-clock session."""
    market = code.partition(".")[0]
    if market not in ZONES:
        return False
    t = local_time(code, now)
    if t.weekday() >= 5:
        return False
    minute = t.hour * 60 + t.minute
    status = markets.get(market)
    if market == "US":
        return status in ("MORNING", "AFTERNOON") and 570 <= minute < 960
    if market == "HK":
        return (status == "MORNING" and 570 <= minute < 720) or (status == "AFTERNOON" and 780 <= minute < 960)
    return (status == "MORNING" and 570 <= minute < 690) or (status == "AFTERNOON" and 780 <= minute < 897)


def blocked(code, feed, now):
    if not code:
        return "该市场未接入 OpenD"
    if not feed["connected"]:
        return feed["message"]
    market = code.partition(".")[0]
    if feed["rights"].get("CN" if market in ("SH","SZ") else market) not in RIGHTS:
        return "缺少可核验的实时行情权限"
    if not regular(code, now, feed["markets"]):
        return "非连续交易时段"
    if code in feed["issues"]:
        return feed["issues"][code]
    return ""


def acceptable_time(t, epoch):
    return -FUTURE_SKEW <= t - epoch <= MAX_AGE


def positive(n):
    return type(n) in (float, int) and math.isfinite(n) and n > 0


def validated(symbol, code, raw, meta, rates, feed, now):
    """Never trust the client, a stale cached first push or an out-of-session price."""
    reason = blocked(code, feed, now)
    if reason:
        return None, reason
    if not raw or raw.get("suspended") is not False or raw.get("state") != "NORMAL":
        return None, "停牌或证券状态异常"
    if not all(positive(raw.get(k)) for k in ("last", "prev", "vol")):
        return None, "实时报价不完整"
    try:
        stamp = datetime.fromisoformat(raw["time"])
        if stamp.tzinfo is not None:
            raise ValueError
        stamp = stamp.replace(tzinfo=ZONES[code.partition(".")[0]])
        epoch = stamp.timestamp()
    except (KeyError, ValueError, OverflowError, TypeError):
        return None, "报价时间无效"
    if (stamp.date()!=local_time(code,now).date() or not regular(code,stamp,feed["markets"])
            or not acceptable_time(now.timestamp(),epoch)):
        return None, "行情延迟或过期"
    if meta.get("market") not in ("US","HK","CN") or venue(symbol) != code:
        return None, "证券代码或市场不匹配"
    date = pd.Timestamp(stamp.date())
    currency = meta["currency"]
    if currency != "USD":
        for ccy in ("USD", currency):
            if ccy == "CNY":
                continue
            series = rates.get(ccy)
            if series is None or series.loc[date-pd.Timedelta(days=4):date].empty:
                return None, "汇率过期或缺失"
    rate = fx_to_usd(currency, date, rates)
    if not positive(rate):
        return None, "缺少可用汇率"
    q = item(symbol, meta["name"], meta["kind"], meta["market"], currency,
             raw["last"], date, rate, max(1,meta["step"]//1000), "富途 OpenD",
             raw["last"]/raw["prev"]-1, meta.get("group",""), meta.get("premium",False))
    q.update(quoteAt=stamp.isoformat(timespec="milliseconds"), quoteEpoch=epoch,
             prev=raw["prev"], quoteVolume=raw["vol"], live=True)
    q["verifiedLot"]=meta.get("verifiedLot",q.get("verifiedLot"))
    if not positive(q["price"]):
        return None, "价格低于模拟精度"
    return q, ""


def prior_session(upper, market, calendars=None):
    """Never skip a weekday without a market-specific calendar covering it."""
    end, days=(calendars or {}).get(market,("",()))
    if end>=upper:
        return max((d for d in days if d<=upper),default=upper)
    return upper


def signals(dm, quotes, account, cfg, premiums, now, calendars=None):
    """Use exactly the four existing selectors, without letting an unfinished bar into ranking.

    Price protection operates independently when daily history is being refreshed.
    Drawdown limits are applied against the actual live account on every pass.
    """
    from .practice_auto import _check_us, eligible_day, Waiting
    marks, frame, rates = quotes.book(dm)
    cutoff = prior_session(eligible_day(now),"US",calendars)
    frame = frame.loc[frame.date<=pd.Timestamp(cutoff)]
    days = sorted({v.date().isoformat() for v in frame.loc[frame.symbol=="SPY","date"]})
    day = days[-1] if days else ""
    model = dict(weights=None, reasons={}, exits={}, lines={}, marks=marks, rates=rates, frame=frame,
                 days=days, day=day, error="", refresh=False, local=False, mode=cfg["mode"])
    overseas=[h["quote"] for h in account["holdings"].values() if h["quote"]["currency"]!="USD"]
    if cfg["mode"]=="global":
        overseas.extend(a for a in dm.all_assets if a["currency"]!="USD")
    if overseas:
        for ccy in ({"USD"}|{a["currency"] for a in overseas})-{"CNY"}:
            if ccy not in rates or rates[ccy].empty or rates[ccy].index[-1]<pd.Timestamp(cutoff):
                model["local"]=True
    try:
        if day != cutoff:
            model["refresh"] = True
            raise Waiting("等待最近一个完整美股收盘日的日线")
        doc=cfg.get("doc")
        _check_us(frame, day, cfg["mode"], dm.cfg["strategy"],doc)
        if cfg["mode"] == "global" and not doc:
            for asset in [*dm.cfg["universe"], dm.cfg["defensive_asset"]]:
                s = asset["symbol"]
                if not dm._parquet_path(s).is_file() or s not in marks:
                    model["local"] = True
                    raise Waiting(s+" 缺少日线或汇率")
            from .desk import load_market, strategy_data
            panels, sessions, _, _ = strategy_data(dm.cfg,load_market(dm.fingerprint(),dm))
            for asset in dm.cfg["universe"]:
                s = asset["symbol"]
                settled = sessions.loc[:pd.Timestamp(day),s] if s in sessions else pd.Series(dtype=bool)
                valid = settled.index[settled]
                expected=prior_session(day,asset["market"],calendars)
                if len(valid)<50 or valid[-1]<pd.Timestamp(expected):
                    model["local"] = True
                    raise Waiting(s+" 已收盘的历史日线不足或过期")
            if panels[1].empty:
                raise Waiting("等待跨市场价格面板")
        initial = deepcopy(account)
        initial["risk"] = {}
        nav, _ = valuation(account,{})
        initial["peak"] = nav
        if doc:
            from .strategy_model import latest,screen
            from .lab_store import digest
            obs=latest(dm,doc,marks,frame,rates,initial,cutoff)
            scored=screen(dm,doc["rules"],doc["pool"],marks,obs,initial,days,nav,premiums)
            weights,exits=scored["weights"],scored["exits"]
            reasons={x["symbol"]:x["reason"] for x in scored["candidates"]}
            model.update(doc=doc,keep=scored["keep"],candidates=scored["candidates"],snapshot=digest(obs))
            for s,f in obs.items():
                if f.get("stop") and f.get("close"):
                    model["lines"][s]=f["stop"]/f["close"]
            if scored["riskOnly"]:
                raise Waiting("分组失效或没有适用标的")
        else:
            from .decision_log import freeze_candidates
            trace={}
            weights, reasons, exits, _, _ = allocation(dm, cfg["mode"], initial, marks, frame, nav,
                                                      premiums, live_lines=model["lines"],trace=trace)
            model["candidates"]=freeze_candidates(dm,cfg["mode"],marks,frame,account["holdings"],
                                                 weights,trace,premiums,day)
        if any(s not in marks or not venue(s) for s in weights):
            raise Waiting("目标中含 OpenD 未覆盖的证券，暂停普通调仓")
        model.update(weights=weights,reasons=reasons,exits=exits)
    except (ValueError, KeyError, TypeError, ArithmeticError) as exc:
        model["error"] = str(exc)[:90] if isinstance(exc,ValueError) else "策略数据不完整"
        if not model["local"] and cfg["mode"]!="global":
            model["refresh"] = True
    return model


def utc_now():
    return datetime.now(timezone.utc)
