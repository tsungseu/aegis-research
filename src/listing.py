"""按需核验全球挂牌 ETF，只在确认加入后写入本地行情和配置。"""
from __future__ import annotations

from datetime import date, timedelta

import numpy as np
import pandas as pd
import requests
import streamlit as st

from .data_manager import DataManager, _asset_record
from .markets import canonical, description, fx_pair, yahoo_symbol


@st.cache_data(ttl=300, max_entries=32, show_spinner=False)
def probe_etf(code: str) -> tuple[dict, pd.DataFrame]:
    sym = canonical(code)
    since = (date.today() - timedelta(days=5 * 365)).isoformat()
    try:
        raw = DataManager._yahoo_chart(yahoo_symbol(sym), since, quick=True)
        if raw.empty:
            raise ValueError(f"未取得 {sym} 的有效日线。")
        item = description(sym, raw.attrs.get("instrument", {}))
        prices = DataManager._normalise_prices(raw, sym, since)
    except requests.HTTPError as exc:
        status = exc.response.status_code if exc.response is not None else None
        if status == 404:
            raise ValueError(f"未找到 {sym}，请检查交易所后缀。") from exc
        raise ValueError(f"行情源未能核验 {sym}（HTTP {status}），稍后再试。") from exc
    except (requests.RequestException, KeyError, IndexError, TypeError) as exc:
        raise ValueError(f"连接行情源失败，暂时无法核验 {sym}。") from exc
    if prices.empty:
        raise ValueError(f"{sym} 尚无完整交易日，暂不能加入。")
    return item, prices


def preview_etf(code: str) -> dict:
    item, df = probe_etf(canonical(code))
    price = df.close * item["price_scale"]
    return {**item, "first": str(df.date.min().date()), "date": str(df.date.max().date()),
            "days": len(df), "last": float(price.iloc[-1]), "spark": price.tail(64).round(6).tolist(),
            "delta": float(price.iloc[-1] / price.iloc[-2] - 1) if len(price) > 1 else None}


def rates_to_add(dm: DataManager, asset: dict, prices: pd.DataFrame) -> pd.DataFrame | None:
    """已在使用的外汇历史优先复用，添加观察标的不改写原策略使用的历史汇率。"""
    ccy = asset["currency"]
    if ccy == "CNY":
        return None
    pair, key, _ = fx_pair(ccy)
    path = dm.fx_dir / f"{key.upper()}.parquet"
    old = pd.DataFrame(columns=["date", key])
    if path.exists():
        old = pd.read_parquet(path, columns=["date", key])
        old = old[(old[key] > 0) & np.isfinite(old[key])].sort_values("date")
        old["date"] = pd.to_datetime(old.date).dt.normalize()
        if (not old.empty and old.date.min() <= prices.date.min() + timedelta(days=6)
                and old.date.max() >= prices.date.max() - timedelta(days=5)
                and old.date.min() <= prices.date.max()):
            return None
    start = (prices.date.min() - timedelta(days=7)).date().isoformat()
    try:
        rates = dm._fetch_cross_rate(pair, start, through=prices.date.max())[["date", "close"]].rename(columns={"close": key})
    except (requests.RequestException, KeyError, IndexError, ValueError, TypeError) as exc:
        raise ValueError(f"未取得 {ccy}/CNY 汇率，未添加。可在数据源恢复后重试。") from exc
    rates = rates[(rates[key] > 0) & np.isfinite(rates[key])]
    if not old.empty:
        rates = rates[~rates.date.isin(old.date)]
    if rates.empty or rates.date.min() > prices.date.max() or (
            rates.date.max() < prices.date.max() - timedelta(days=5) and
            (old.empty or old.date.max() < prices.date.max() - timedelta(days=5))):
        raise ValueError(f"{ccy}/CNY 与标的历史无法对齐，未添加。")
    return rates


def configure_etf(dm: DataManager, args: dict, *, new: bool) -> str:
    """客户端只可提交研究偏好。交易所、币种、价格和单位倍率从服务端回读。"""
    symbol = canonical(args.get("symbol", ""))
    known = next((a for a in dm.all_assets if a["symbol"] == symbol), None)
    if new:
        if known:
            raise ValueError(f"{symbol} 已经在自选中。")
        record, prices = probe_etf(symbol)
        asset = {k: v for k, v in record.items() if k not in {"source", "official"}}
    else:
        if known is None or symbol == dm.cfg["defensive_asset"]["symbol"]:
            raise ValueError("请选择可编辑的 ETF。")
        asset, prices = known.copy(), None
    strategy = args.get("strategy", False)
    if type(strategy) is not bool:
        raise ValueError("请确认是否纳入轮动。")
    for key in ("name", "exposure_group", "tv_symbol", "lot_size"):
        if key in args:
            asset[key] = args[key]
    asset["check_premium"] = asset.get("check_premium", False) or args.get("check_premium") is True
    asset = _asset_record(asset)
    rates = rates_to_add(dm, asset, prices) if new else None
    dm.store_etf(asset, strategy=strategy, prices=prices, exchange_rates=rates,
                 group=str(args.get("group", "")), expected=str(args.get("revision", "")))
    return f"{symbol} 已纳入轮动池，信号已重算。" if strategy else f"{symbol} 仅作自选观察，不参与轮动。"

