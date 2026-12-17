"""分时行情格式与上一个已收盘交易日的分钟回看。价格均按交易所原币。"""
from __future__ import annotations

from datetime import datetime, timezone
from math import isfinite
from threading import Lock
from time import monotonic
from zoneinfo import ZoneInfo

import requests

from .data_manager import _last_closed_day
from .markets import HEADERS, VENUES, canonical, market_of, quote_unit, yahoo_symbol

INTERVALS = (1, 3, 5, 15, 30, 60)
SESSIONS = {"US": [(570, 960)], "HK": [(570, 720), (780, 960)],
            "CN": [(570, 690), (780, 900)], "JP": [(540, 690), (750, 930)]}
_cache: dict[str, tuple] = {}
_lock = Lock()


def number(value, default=None):
    try:
        result = float(value)
    except (TypeError, ValueError, OverflowError):
        return default
    return result if isfinite(result) else default


def minutes(value: str) -> int:
    return int(value[11:13]) * 60 + int(value[14:16])


def candle(stamp: str, o, h, l, c, v) -> list | None:
    """统一序列顺序为市场当地时间、开、高、低、收、量。缺价不补零。"""
    values = [number(x) for x in (o, h, l, c)]
    if (any(x is None or x <= 0 for x in values)
            or values[1] < max(values) or values[2] > min(values)):
        return None
    return [stamp, *values, max(0, number(v, 0))]


def aggregate(bars: list[list], symbol: str, interval: int) -> list[list]:
    if type(interval) is not int or interval not in INTERVALS:
        raise ValueError("不支持的分钟周期。")
    if interval == 1:
        return bars
    periods = SESSIONS.get(market_of(symbol))
    output, previous = [], None
    for row in bars:
        minute = minutes(row[0])
        start = next((a for a, b in periods or [] if a <= minute < b), 0)
        bucket = start + (minute - start) // interval * interval
        key = (row[0][:10], bucket)
        if key != previous:
            output.append([f"{key[0]} {bucket//60:02}:{bucket%60:02}:00", *row[1:]])
            previous = key
        else:
            target = output[-1]
            target[2] = max(target[2], row[2])
            target[3] = min(target[3], row[3])
            target[4] = row[4]
            target[5] += row[5]
    return output


def parse_history(raw: dict, symbol: str, currency: str, through: str) -> dict:
    meta = raw["meta"]
    if canonical(meta["symbol"]) != symbol:
        raise ValueError("回看代码不一致。")
    actual, scale = quote_unit(meta["currency"])
    if actual != currency:
        raise ValueError("回看币种不一致。")
    market = market_of(symbol)
    zone = ZoneInfo(meta.get("exchangeTimezoneName") or VENUES[market].zone)
    prices = raw["indicators"]["quote"][0]
    sessions: dict[str, dict[str, list]] = {}
    for i, unix in enumerate(raw.get("timestamp") or []):
        when = datetime.fromtimestamp(unix, timezone.utc).astimezone(zone)
        stamp = when.strftime("%Y-%m-%d %H:%M:00")
        day = stamp[:10]
        minute = when.hour * 60 + when.minute
        if day > through or not any(a <= minute < b for a, b in SESSIONS.get(market, [(0, 1440)])):
            continue
        p = [number(prices[k][i]) for k in ("open", "high", "low", "close")]
        if any(x is None for x in p):
            continue
        volume = prices.get("volume") or []
        bar = candle(stamp, *(x * scale for x in p), volume[i] if i < len(volume) else 0)
        if bar:
            sessions.setdefault(day, {})[stamp] = bar
    dates = sorted(sessions)
    if not dates:
        raise ValueError("行情源未返回已收盘交易日的分钟数据。")
    day = dates[-1]
    bars = sorted(sessions[day].values())
    prev = None
    if len(dates) > 1:
        last = sessions[dates[-2]]
        prev = last[max(last)][4]
    points = []
    size = value = 0
    for t, o, h, l, c, v in bars:
        size += v
        value += c * v
        points.append([t, c, value / size if size else None, v])
    return {"source": "Yahoo Finance", "symbol": symbol, "currency": currency, "day": day,
            "mode": "history", "zone": str(zone), "prev": prev, "points": points, "bars": bars}


def history(symbol: str, currency: str, interval: int = 1) -> dict:
    if type(interval) is not int or interval not in INTERVALS:
        raise ValueError("不支持的分钟周期。")
    code = canonical(symbol)
    key = code + ":" + currency
    with _lock:
        cached = _cache.get(key)
    if cached is not None and monotonic() - cached[0] < 600:
        data = cached[1]
    else:
        latest = _last_closed_day(code).strftime("%Y-%m-%d")
        for host in ("query1", "query2"):
            try:
                result = requests.get(f"https://{host}.finance.yahoo.com/v8/finance/chart/{yahoo_symbol(code)}",
                                      params={"range": "5d", "interval": "1m", "includePrePost": "false"},
                                      headers=HEADERS, timeout=(3, 8))
                result.raise_for_status()
                raw = result.json()["chart"]["result"][0]
                data = parse_history(raw, code, currency, latest)
                break
            except (requests.RequestException, IndexError, KeyError, TypeError, ValueError) as exc:
                if host == "query2" or getattr(getattr(exc, "response", None), "status_code", 0) == 429:
                    raise ValueError("暂未取得已收盘日的分钟数据，稍后重试或查看日 K。") from exc
        with _lock:
            if len(_cache) >= 36:
                _cache.pop(next(iter(_cache)))
            _cache[key] = monotonic(), data
    return dict(data, interval=interval, bars=aggregate(data["bars"], code, interval))
