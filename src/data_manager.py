"""日线、汇率、持仓及配置的本地持久化。实时溢价和独立指数按需读取。"""
from __future__ import annotations

import hashlib
import json
import os
import re
import tempfile
import time
from collections.abc import Callable
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timedelta, timezone
from pathlib import Path
from threading import Event, RLock
from zoneinfo import ZoneInfo

import duckdb
import numpy as np
import pandas as pd
import requests
import yaml

from .markets import (CURRENCIES, HEADERS, SYMBOLS, VENUES, canonical, description, fx_pair,
                      market_of, quote_unit, tv_code, yahoo_symbol)

ROOT = Path(__file__).resolve().parents[1]
FX_PAIRS = (fx_pair("USD"), fx_pair("HKD"))
TV_CODE = re.compile(r"[A-Z0-9_!/^.+-]{1,25}(:[A-Z0-9_!/^.+-]{1,40})?")
HOLDING_COLS = ["symbol", "shares", "avg_cost_cny"]
PRICE_COLS = ["date", "symbol", "open", "high", "low", "close", "volume"]
_LOCK = RLock()
_YF_LOCK = RLock()
_YF_READY = Event()
_HEADERS = HEADERS


def _replace(path: Path, write: Callable[[Path], None]) -> None:
    """同目录写入后再替换，避免刷新失败损坏原有数据，兼容 Windows 文件锁。"""
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False, suffix=".tmp") as handle:
        temp = Path(handle.name)
    try:
        write(temp)
        os.replace(temp, path)
    finally:
        temp.unlink(missing_ok=True)


def _last_closed_day(symbol: str) -> pd.Timestamp:
    """未经交易所日历校验的最晚可能日；最终取舍只使用上游实际给出的日期。"""
    venue = VENUES.get(market_of(symbol.replace(".SS", ".SH")), VENUES["US"])
    now = datetime.now(ZoneInfo(venue.zone))
    day = pd.Timestamp(now.date()) - pd.Timedelta(days=int(now.hour * 100 + now.minute < venue.close))
    return pd.offsets.BDay().rollback(day)


def _asset_record(asset: dict, defensive: bool = False) -> dict:
    out = dict(asset)
    for field in ("symbol", "market", "exposure_group", "tv_symbol"):
        out[field] = str(out.get(field) or "").strip().upper()
    sym, market = out["symbol"], out["market"]
    if market not in SYMBOLS or not re.fullmatch(SYMBOLS[market], sym, re.ASCII):
        raise ValueError("代码与市场不匹配，请核对 QQQ、3033.HK、513100.SH 或 1306.T 等格式。")
    sym = out["symbol"] = canonical(sym)
    out["name"] = str(out.get("name") or "").strip()
    if not out["name"] or (not defensive and not out["exposure_group"]):
        raise ValueError("请填写名称及相关性分组。")
    if len(out["name"]) > 50 or len(out["exposure_group"]) > 32:
        raise ValueError("名称最多 50 字，同源分组最多 32 字。")
    ccy, scale = quote_unit(out.get("quote_unit") or out.get("currency") or CURRENCIES[market])
    if (out.get("currency", ccy) != ccy or float(out.get("price_scale", scale)) != scale
            or market in ("CN", "US") and ccy != CURRENCIES[market]):
        raise ValueError(f"{sym} 的计价币种与所属市场不符。")
    out["currency"] = ccy
    if scale != 1:
        out["price_scale"] = scale
    if "lot_size" in out:
        lot = out["lot_size"]
        if type(lot) is not int or not 1 <= lot <= 100000 or (market == "CN" and lot != 100):
            raise ValueError("交易单位须为 1 至 100000 的整数，沪深 ETF 固定为 100 份。")
    if out.get("check_premium") and market != "CN":
        raise ValueError("场内 QDII 溢价监控仅适用于境内基金。")
    if not out["tv_symbol"]:
        out["tv_symbol"] = tv_code(sym)
    if not TV_CODE.fullmatch(out["tv_symbol"]):
        raise ValueError("请核对 TradingView 代码格式。")
    if defensive:
        out.pop("exposure_group")
    else:
        out.setdefault("check_premium", False)
    return out


def clean_holdings(df: pd.DataFrame) -> pd.DataFrame:
    """空行及零股清除，重复代码按份额加权合并，非法值不覆盖原账本。"""
    rows = []
    for r in df.reindex(columns=HOLDING_COLS).itertuples(index=False, name=None):
        symbol, shares, cost = r
        sym = "" if pd.isna(symbol) else str(symbol).strip().upper()
        qty = 0.0 if pd.isna(shares) else float(shares)
        price = 0.0 if pd.isna(cost) else float(cost)
        if not np.isfinite([qty, price]).all() or qty < 0 or price < 0:
            raise ValueError("持有份额与均价必须是非负有限数。")
        if not sym and qty:
            raise ValueError("存在有份额但未选择代码的持仓。")
        if sym and qty:
            gross = qty * price
            if not np.isfinite(gross):
                raise ValueError("持仓金额超过可处理范围。")
            rows.append((sym, qty, gross))
    if not rows:
        return pd.DataFrame({"symbol": pd.Series(dtype="str"), "shares": pd.Series(dtype=float),
                             "avg_cost_cny": pd.Series(dtype=float)})
    frame = pd.DataFrame(rows, columns=["symbol", "shares", "cost"])
    grouped = frame.groupby("symbol", sort=False, as_index=False).sum()
    grouped["avg_cost_cny"] = grouped["cost"] / grouped["shares"]
    return grouped[HOLDING_COLS]


class DataManager:
    def __init__(self, config_path: str | Path = ROOT / "config/universe.yaml",
                 data_dir: str | Path = ROOT / "data"):
        self.config_path, self.data_dir = Path(config_path), Path(data_dir)
        self.cfg = self._load_config()
        self.market_dir = self.data_dir / "market_daily"
        self.fx_dir = self.data_dir / "fx_rates"
        self.holdings_path = self.data_dir / "portfolio_holdings.json"
        self.log_path = self.data_dir / "sync_log.json"
        self.market_dir.mkdir(parents=True, exist_ok=True)
        self.fx_dir.mkdir(parents=True, exist_ok=True)
        self.warnings: list[str] = []
        self.sessions = pd.DataFrame()
        self.volume = pd.DataFrame()
        self.premium_error = ""

    def _load_config(self) -> dict:
        cfg = yaml.safe_load(self.config_path.read_text(encoding="utf-8-sig"))
        cfg["universe"] = [_asset_record(a) for a in cfg["universe"]]
        cfg["defensive_asset"] = _asset_record(cfg["defensive_asset"], defensive=True)
        if "watch_only" in cfg:
            cfg["watch_only"] = [_asset_record(a) for a in cfg["watch_only"]]
        symbols = [a["symbol"] for a in cfg["universe"] + [cfg["defensive_asset"]] + cfg.get("watch_only", [])]
        if len(symbols) != len(set(symbols)):
            raise ValueError("配置中有重复标的。")
        return cfg

    def save_config(self) -> None:
        content = yaml.safe_dump(self.cfg, allow_unicode=True, sort_keys=False)
        _replace(self.config_path, lambda p: p.write_text(content, encoding="utf-8"))

    @property
    def all_assets(self) -> list[dict]:
        return self.cfg["universe"] + [self.cfg["defensive_asset"]] + self.cfg.get("watch_only", [])

    @property
    def fx_pairs(self) -> tuple:
        currencies = {a["currency"] for a in self.all_assets} - {"USD", "HKD", "CNY"}
        return FX_PAIRS + tuple(fx_pair(ccy) for ccy in sorted(currencies))

    def add_asset(self, asset: dict) -> tuple[bool, str]:
        try:
            item = _asset_record(asset)
        except (TypeError, ValueError) as exc:
            return False, str(exc)
        with _LOCK:
            self.cfg = self._load_config()
            sym = item["symbol"]
            if sym in {a["symbol"] for a in self.all_assets}:
                return False, f"{sym} 已存在于配置中。"
            self.cfg["universe"].append(item)
            self.save_config()
        return True, f"已添加 {sym}，请更新行情。"

    def remove_asset(self, symbol: str) -> tuple[bool, str]:
        sym = symbol.strip().upper()
        with _LOCK:
            self.cfg = self._load_config()
            if sym not in {a["symbol"] for a in self.cfg["universe"] + self.cfg.get("watch_only", [])}:
                return False, f"{sym} 不在可移除的标的池中。"
            if sym in set(self.load_holdings()["symbol"]):
                return False, f"{sym} 仍在持仓台账中，请先核对并更新台账。"
            self.cfg["universe"] = [a for a in self.cfg["universe"] if a["symbol"] != sym]
            if "watch_only" in self.cfg:
                self.cfg["watch_only"] = [a for a in self.cfg["watch_only"] if a["symbol"] != sym]
            for group in self.cfg.get("watch_groups", []):
                group["symbols"] = [s for s in group["symbols"] if s != sym]
            self.save_config()
        return True, f"已移除 {sym}，本地历史文件保留。"

    @property
    def watch_revision(self) -> str:
        data = json.dumps(self.cfg.get("watch_groups", []), sort_keys=True, ensure_ascii=False)
        return hashlib.sha256(data.encode()).hexdigest()[:20]

    def save_groups(self, groups: list, expected: str) -> None:
        """自选可交叉分组。不同于策略的同源互斥组，不参与选股。"""
        with _LOCK:
            self.cfg = self._load_config()
            if expected != self.watch_revision:
                raise ValueError("另一窗口已更新自选分组，请刷新后再编辑。")
            known = {a["symbol"] for a in self.all_assets}
            if not isinstance(groups, list) or len(groups) > 80:
                raise ValueError("自选分组最多 80 个。")
            clean, names = [], {"全部", "星标", "持仓", "轮动", "观察"}
            for group in groups:
                if not isinstance(group, dict) or not isinstance(group.get("name"), str):
                    raise ValueError("请核对分组名称。")
                name = group["name"].strip()
                symbols = group.get("symbols")
                if (not 1 <= len(name) <= 18 or not name.isprintable() or name.casefold() in names):
                    raise ValueError("请输入 1 至 18 个字符的分组名，不能与已有分组重复。")
                if (not isinstance(symbols, list) or not all(isinstance(s, str) and s in known for s in symbols)):
                    raise ValueError("分组包含未知代码，请刷新并核对。")
                names.add(name.casefold())
                clean.append({"name": name, "symbols": list(dict.fromkeys(symbols))})
            self.cfg["watch_groups"] = clean
            self.save_config()

    def store_etf(self, item: dict, *, strategy: bool, prices: pd.DataFrame | None = None,
                  exchange_rates: pd.DataFrame | None = None, group: str = "",
                  expected: str = "") -> None:
        """在行情核验完毕后才公布配置；配置失败时独立历史文件仍可重用。"""
        asset = _asset_record(item)
        sym = asset["symbol"]
        with _LOCK:
            self.cfg = self._load_config()
            if expected and self.config_revision != expected:
                raise ValueError("另一窗口已更新标的配置。请刷新并重新核对。")
            existing = next((a for a in self.all_assets if a["symbol"] == sym), None)
            if self.cfg["defensive_asset"]["symbol"] == sym:
                raise ValueError("防御资产不能从这里修改。")
            if prices is not None and existing:
                raise ValueError(f"{sym} 已在自选中。")
            if prices is None and not existing:
                raise ValueError("标的已移除，请重新搜索。")
            if not strategy and sym in set(self.load_holdings().symbol):
                raise ValueError("标的仍在持仓台账中，请先核对台账。")
            if group:
                target = next((g for g in self.cfg.get("watch_groups", []) if g["name"] == group), None)
                if target is None:
                    raise ValueError("未找到自选分组，请刷新后重试。")
                if sym not in target["symbols"]:
                    target["symbols"].append(sym)
            if prices is not None:
                if prices.empty or set(prices.symbol) != {sym}:
                    raise ValueError("没有通过核验的日线。")
                if exchange_rates is not None:
                    _, key, _ = fx_pair(asset["currency"])
                    self._merge_and_save(exchange_rates[["date", key]], self.fx_dir / f"{key.upper()}.parquet", ["date"])
                path = self._parquet_path(sym)
                # 旧标的被删除后重加时，以同一复权口径覆盖历史，已有更长的历史先检查重叠。
                if path.exists():
                    old = pd.read_parquet(path)
                    if not old.empty and old.date.min() < prices.date.min():
                        common = old[["date", "close"]].merge(prices[["date", "close"]], on="date")
                        if common.empty or not np.isclose(common.close_x.iloc[0], common.close_y.iloc[0], rtol=.0001):
                            raise ValueError("原历史的复权口径不同，请核对保留的本地历史。")
                self._merge_and_save(prices, path, ["date", "symbol"])
            destination = "universe" if strategy else "watch_only"
            for key in ("universe", "watch_only"):
                if key != destination and key in self.cfg:
                    self.cfg[key] = [a for a in self.cfg[key] if a["symbol"] != sym]
            records = self.cfg.setdefault(destination, [])
            index = next((i for i, a in enumerate(records) if a["symbol"] == sym), len(records))
            records[index:index + 1] = [asset]
            self.save_config()

    @property
    def config_revision(self) -> str:
        return hashlib.sha256(json.dumps(self.cfg, sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:20]

    def load_holdings(self) -> pd.DataFrame:
        records = json.loads(self.holdings_path.read_text(encoding="utf-8-sig")) if self.holdings_path.exists() else []
        if isinstance(records, dict) and records.get("format") == "portfolio-v2":
            records = records.get("positions")
        if not isinstance(records, list) or any(
            not isinstance(r, dict) or not {"symbol", "shares"}.issubset(r)
            or r["shares"] is None for r in records
        ):
            raise ValueError("持仓文件应为包含 symbol 和 shares 的记录数组。")
        return clean_holdings(pd.DataFrame(records))

    def cash_cny(self):
        if not self.holdings_path.exists():
            return 0.
        try:
            data = json.loads(self.holdings_path.read_text(encoding="utf-8-sig"))
            if isinstance(data, dict) and data.get("format") == "portfolio-v2":
                value = float(data["cash"])
                if 0 <= value <= 1e15:
                    return value
        except (ValueError, TypeError, KeyError, OSError):
            pass
        return 0.

    @property
    def ledger_revision(self) -> str:
        # 同时间戳或同长度的改动也要能检出。空文件与尚未创建的台账具有不同版本。
        return hashlib.sha256(self.holdings_path.read_bytes()).hexdigest() if self.holdings_path.exists() else "0"

    def read_ledger(self) -> tuple[str, pd.DataFrame]:
        with _LOCK:
            return self.ledger_revision, self.load_holdings()

    def save_holdings(self, df: pd.DataFrame, *, expected_revision: str | None = None, cash=None) -> None:
        clean = clean_holdings(df)
        with _LOCK:
            if expected_revision is not None and expected_revision != self.ledger_revision:
                raise ValueError("台账已在另一窗口更新，请重新读取后核对，原记录未被覆盖。")
            if expected_revision is not None:
                self.load_holdings()  # 无法解析原件时拒绝以空表覆盖。
            cfg = self._load_config()
            unknown = set(clean.symbol) - {a["symbol"] for a in cfg["universe"] + [cfg["defensive_asset"]]}
            if unknown:
                raise ValueError("请先添加标的 " + "、".join(sorted(unknown)))
            payload = clean.to_dict("records")
            if cash is not None:
                if not 0 <= cash <= 1e15:
                    raise ValueError("可用现金无效。")
                payload = {"format": "portfolio-v2", "cash": cash, "positions": payload}
            data = json.dumps(payload, ensure_ascii=False, indent=2, allow_nan=False)
            _replace(self.holdings_path, lambda p: p.write_text(data, encoding="utf-8"))

    def _parquet_path(self, symbol: str) -> Path:
        return self.market_dir / f"{symbol}.parquet"

    def load_ndx_history(self) -> tuple[pd.DataFrame, str]:
        """NDX 以指数点位单独存放，不参与 ETF 配仓、CNY 折算或收益率计算。"""
        path = self.data_dir / "indices" / "NDX.parquet"
        start = (datetime.now() - timedelta(days=5 * 365)).strftime("%Y-%m-%d")
        history = pd.DataFrame()
        if path.is_file():
            try:
                history = pd.read_parquet(path).set_index("date").sort_index()
                if not {"open", "high", "low", "close", "volume"}.issubset(history):
                    raise ValueError("缺失行情列")
                if len(history) >= 2 and history.index[-1] >= _last_closed_day("^NDX"):
                    return history, ""
            except (KeyError, TypeError, ValueError, OSError) as exc:
                return pd.DataFrame(), f"指数缓存读取失败（{type(exc).__name__}），请检查 {path.name}"
        try:
            df = self._fetch_yf_data("^NDX", self._get_incremental_start(path, start))
            if df.empty:
                raise ValueError("无新指数数据")
            self._merge_and_save(df, path, ["date"])
            return pd.read_parquet(path).set_index("date").sort_index(), ""
        except Exception as exc:
            return history, f"指数更新失败（{type(exc).__name__}）"

    @staticmethod
    def _normalise_prices(df: pd.DataFrame, symbol: str, start_date: str) -> pd.DataFrame:
        if df.empty:
            return pd.DataFrame(columns=PRICE_COLS)
        df = df.copy()
        if isinstance(df.columns, pd.MultiIndex):
            for level in range(df.columns.nlevels):
                if "Close" in df.columns.get_level_values(level):
                    if df.columns.nlevels == 2 and symbol not in df.columns.get_level_values(1 - level):
                        raise ValueError("行情代码不一致")
                    df.columns = df.columns.get_level_values(level)
                    break
        df = df.reset_index()
        aliases = {"日期": "date", "开盘": "open", "最高": "high", "最低": "low", "收盘": "close",
                   "成交量": "volume", "datetime": "date", "index": "date"}
        df.columns = [aliases.get(str(c).lower(), str(c).lower()) for c in df.columns]
        df = df.loc[:, ~df.columns.duplicated(keep="last")].copy()
        df["date"] = pd.to_datetime(df["date"], errors="coerce").dt.tz_localize(None).dt.normalize()
        df["symbol"] = symbol
        for name in ("open", "high", "low", "close", "volume"):
            if name not in df and (name == "volume" or symbol.endswith("=X")):
                df[name] = 0.0 if name == "volume" else df["close"]
            df[name] = pd.to_numeric(df[name], errors="coerce")
        df["volume"] = df["volume"].fillna(0)
        essential = ["close"] if symbol.endswith("=X") else ["open", "high", "low", "close"]
        ok = (df["date"] >= pd.Timestamp(start_date)) & (df[essential] > 0).all(axis=1)
        ok &= np.isfinite(df[essential]).all(axis=1)
        if not symbol.endswith("=X"):
            ok &= df["date"] <= _last_closed_day(symbol)
            ok &= (df.high >= df[["open", "close"]].max(axis=1)) & (df.low <= df[["open", "close"]].min(axis=1))
        return df.loc[ok, PRICE_COLS].drop_duplicates(["date", "symbol"], keep="last").sort_values("date")

    @staticmethod
    def _yahoo_chart(symbol: str, start_date: str, *, quick: bool = False) -> pd.DataFrame:
        """同一 Yahoo 行情的后备传输方式，OHLC 同比例复权，时间戳转交易所本地日。"""
        start = int(pd.Timestamp(start_date, tz="UTC").timestamp()) - 86400
        params = {"period1": start, "period2": int(datetime.now(timezone.utc).timestamp()),
                  "interval": "1d", "includeAdjustedClose": "true"}
        # 限次重试连接中断、超时和 5xx，不重复请求明确的客户错误或限流响应。
        hosts = ("query1", "query2") if quick else ("query1", "query2", "query1")
        for attempt, host in enumerate(hosts):
            try:
                response = requests.get(f"https://{host}.finance.yahoo.com/v8/finance/chart/{symbol}",
                                        params=params, headers=_HEADERS,
                                        timeout=(3, 6) if quick else (5 + 3 * attempt, 12 + 5 * attempt))
                response.raise_for_status()
                chart = response.json()["chart"]
                break
            except (requests.ConnectionError, requests.Timeout, requests.HTTPError,
                    requests.exceptions.JSONDecodeError) as exc:
                if attempt == len(hosts) - 1 or (exc.response is not None and 400 <= exc.response.status_code < 500):
                    raise
                time.sleep(0.5 * 2 ** attempt)
        if not chart.get("result"):
            raise ValueError(str(chart.get("error") or "Yahoo 无日线"))
        raw = chart["result"][0]
        if not raw.get("timestamp"):
            return pd.DataFrame()
        zone = raw["meta"].get("exchangeTimezoneName") or "UTC"
        dates = pd.to_datetime(raw["timestamp"], unit="s", utc=True).tz_convert(zone)
        df = pd.DataFrame(raw["indicators"]["quote"][0], index=dates.rename("date"))
        meta = raw["meta"]
        # Yahoo 偶尔已发布收盘行情，但当日日线的 close 仍为空。严禁跨日补值。
        if meta.get("regularMarketTime") and meta.get("regularMarketPrice") and not symbol.endswith("=X"):
            stamp = pd.to_datetime(meta["regularMarketTime"], unit="s", utc=True).tz_convert(zone)
            date = stamp.tz_localize(None).normalize()
            if date <= _last_closed_day(symbol) and date.date() == dates[-1].date():
                last = df.iloc[-1]
                price = float(meta["regularMarketPrice"])
                if (pd.isna(last["close"]) and pd.notna(last["low"]) and pd.notna(last["high"])
                        and last["low"] <= price <= last["high"]):
                    df.loc[dates[-1], "close"] = price
        adj = raw["indicators"].get("adjclose", [{}])[0].get("adjclose")
        if adj and not symbol.endswith("=X"):
            ratio = pd.Series(adj, index=dates).div(df["close"]).fillna(1)
            for c in ["open", "high", "low", "close"]:
                df[c] = df[c] * ratio
        df.attrs["instrument"] = {k: meta.get(k) for k in
                                  ("symbol", "instrumentType", "currency", "exchangeName",
                                   "fullExchangeName", "shortName", "longName")}
        return df

    @staticmethod
    def _hk_tail(symbol: str) -> pd.DataFrame:
        code = "hk" + symbol.split(".")[0].zfill(5)
        response = requests.get("https://web.ifzq.gtimg.cn/appstock/app/fqkline/get",
                                params={"param": f"{code},day,,,12,qfq"}, headers=_HEADERS, timeout=(3, 7))
        response.raise_for_status()
        quote = response.json()["data"][code]
        rows = quote.get("qfqday") or quote.get("day") or []
        return pd.DataFrame([r[:6] for r in rows], columns=["date", "open", "close", "high", "low", "volume"])

    def _complete_yf_tail(self, df: pd.DataFrame, symbol: str) -> pd.DataFrame:
        if df.empty or symbol.endswith("=X") or df.date.max() >= _last_closed_day(symbol):
            return df
        start = (df.date.max() - timedelta(days=5)).strftime("%Y-%m-%d")
        try:
            hk = symbol.endswith(".HK")
            raw = self._hk_tail(symbol) if hk else self._yahoo_chart(symbol, start)
            extra = self._normalise_prices(raw, symbol, start)
            previous = extra[extra.date == df.date.max()]
            after = extra[extra.date > df.date.max()]
            # 重叠日收盘必须与主序列一致，防止不同复权口径拼接。
            if not previous.empty and not after.empty and np.isclose(
                    float(previous.close.iloc[-1]), float(df.close.iloc[-1]), rtol=0.0001):
                merged = pd.concat([df, after], ignore_index=True)
                merged.attrs["source"] = df.attrs.get("source", "yfinance") + (" + 腾讯" if hk else " + Yahoo 收盘")
                return merged
        except (KeyError, OSError, ValueError, TypeError, IndexError):
            pass
        return df

    def _fetch_yf_data(self, symbol: str, start_date: str) -> pd.DataFrame:
        import yfinance as yf

        try:
            def download():
                return yf.download(symbol, start=start_date, auto_adjust=True, progress=False,
                                   threads=False, timeout=12)

            if _YF_READY.is_set():
                df = download()
            else:
                with _YF_LOCK:
                    if not _YF_READY.is_set():
                        df = download()
                        _YF_READY.set()
                    else:
                        df = None
                if df is None:
                    df = download()
            result = self._normalise_prices(df, symbol, start_date)
            if not result.empty:
                result.attrs["source"] = "yfinance"
                return self._complete_yf_tail(result, symbol)
        except Exception:
            # Some versions return an empty frame for provider failures, others raise.
            pass
        result = self._normalise_prices(self._yahoo_chart(symbol, start_date), symbol, start_date)
        result.attrs["source"] = "Yahoo Chart"
        return self._complete_yf_tail(result, symbol)

    def _fetch_cn_etf_data(self, symbol: str, start_date: str) -> pd.DataFrame:
        import akshare as ak

        start, end = start_date.replace("-", ""), datetime.now(ZoneInfo("Asia/Shanghai")).strftime("%Y%m%d")
        code, market = symbol.split(".")
        errors = []
        # 腾讯前复权经 AKShare 分段取得，避免全市场代码表请求和过短的单页上限。
        for source, fetch in [
            ("AKShare 腾讯", lambda: ak.stock_zh_a_hist_tx(
                symbol=market.lower() + code, start_date=start, end_date=end, adjust="qfq")),
            ("AKShare 东方财富", lambda: ak.fund_etf_hist_em(
                symbol=code, period="daily", start_date=start, end_date=end, adjust="qfq")),
            ("Yahoo Chart", lambda: self._yahoo_chart(code + (".SS" if market == "SH" else ".SZ"), start_date)),
        ]:
            try:
                df = fetch()
                if source == "AKShare 东方财富" and "成交量" in df:
                    df["成交量"] = pd.to_numeric(df["成交量"], errors="coerce") * 100
                result = self._normalise_prices(df, symbol, start_date)
                if not result.empty:
                    result.attrs["source"] = source
                    return result
            except Exception as exc:
                errors.append(f"{source} {type(exc).__name__}")
        if errors:
            raise RuntimeError("、".join(errors))
        return pd.DataFrame(columns=PRICE_COLS)

    @staticmethod
    def _merge_and_save(new_df: pd.DataFrame, path: Path, subset: list[str]) -> None:
        if new_df.empty:
            return
        with _LOCK:
            combined = new_df.copy()
            if path.exists():
                old = pd.read_parquet(path)
                combined = pd.concat([old, combined], ignore_index=True)
            combined["date"] = pd.to_datetime(combined["date"]).dt.normalize()
            combined = combined.drop_duplicates(subset=subset, keep="last").sort_values("date")
            combined.attrs.clear()
            _replace(path, lambda p: combined.to_parquet(p, engine="pyarrow", index=False))

    @staticmethod
    def _get_incremental_start(path: Path, default_start: str) -> str:
        if not path.exists():
            return default_start
        latest = pd.read_parquet(path, columns=["date"])["date"].max()
        if pd.isna(latest):
            return default_start
        return (pd.Timestamp(latest) - timedelta(days=7)).strftime("%Y-%m-%d")

    def _fetch_cross_rate(self, symbol: str, start_date: str, *,
                          through: pd.Timestamp | None = None) -> pd.DataFrame:
        """优先取直接盘。没有直接盘时只用同一天的美元交叉汇率，禁止向未来取值。"""
        def read_pair(code: str) -> pd.DataFrame:
            raw = self._yahoo_chart(code, start_date, quick=True)
            if not raw.empty:
                meta = raw.attrs.get("instrument", {})
                valid = {"CNY=X", "USDCNY=X"} if code in {"CNY=X", "USDCNY=X"} else {code}
                if code.startswith("USD") and len(code) == 8:
                    valid.add(code[3:])
                if meta.get("symbol") not in valid or meta.get("instrumentType") != "CURRENCY":
                    raise ValueError("外汇代码与返回行情不一致。")
            frame = self._normalise_prices(raw, code, start_date)
            if frame.empty:
                raise ValueError("汇率为空。")
            # 某些直兑代码只返回查询当天的点值，即使指定了数年区间。绝不能将
            # 单点当作历史，或把今天的汇率向前倒填。短增量也必须带上重叠期。
            start = pd.Timestamp(start_date)
            span = (frame.date.max() - start).days
            if ((frame.date.min() - start).days > 7 or (span >= 7 and len(frame) < 2)
                    or (span > 60 and len(frame) < span * .45)
                    or (through is not None and (through - frame.date.max()).days > 5)):
                raise ValueError("外汇历史覆盖不足。")
            return frame

        try:
            df = read_pair(symbol)
            df.attrs["source"] = "Yahoo Chart"
            return df
        except (requests.RequestException, ValueError, KeyError, TypeError, IndexError):
            if symbol == "CNY=X":
                retry = read_pair("USDCNY=X")
                retry.attrs["source"] = "Yahoo USD/CNY"
                return retry
        currency = symbol[:3]
        with ThreadPoolExecutor(max_workers=2) as pool:
            base = pool.submit(read_pair, "CNY=X")
            local = pool.submit(read_pair, f"USD{currency}=X")
            rates = base.result()[["date", "close"]].merge(
                local.result()[["date", "close"]], on="date", suffixes=("_cny", "_local"))
        rates["close"] = rates.close_cny / rates.close_local
        rates = rates[["date", "close"]].dropna()
        if rates.empty:
            raise ValueError(f"未取得同日 {currency} 交叉汇率。")
        rates.attrs["source"] = "Yahoo 美元交叉汇率"
        return rates

    def _update_one(self, symbol: str, kind: str, default_start: str) -> str:
        is_fx = symbol.endswith("=X")
        path = self.fx_dir / f"{kind.upper()}.parquet" if is_fx else self._parquet_path(symbol)
        label = kind.upper() if is_fx else symbol
        start = self._get_incremental_start(path, default_start)
        fetch = self._fetch_cn_etf_data if kind == "CN" else self._fetch_yf_data
        if is_fx and kind not in {"usdcny", "hkdcny"}:
            def fetch(code, since):
                return self._fetch_cross_rate(code, since, through=pd.Timestamp.now().normalize())
        elif not is_fx and kind != "CN":
            item = next((a for a in self.all_assets if a["symbol"] == symbol), {})
            if item.get("quote_unit"):
                # 对由全球搜索加入的基金，在每次同步时复核单位，防止英镑与便士混拼。
                def fetch(code, since):
                    raw = self._yahoo_chart(yahoo_symbol(code), since)
                    if not raw.empty:
                        meta = raw.attrs.get("instrument", {})
                        if quote_unit(meta.get("currency")) != (item["currency"], item.get("price_scale", 1)):
                            raise ValueError("基金身份或计价单位变化，请核对后再更新")
                        description(code, meta)
                    data = self._normalise_prices(raw, code, since)
                    data.attrs["source"] = "Yahoo Chart"
                    return data
        df = fetch(symbol, start)
        if df.empty:
            return f"⚠ {label} 无新增日线，原文件保留"
        rebased = False
        if not is_fx and path.exists():
            old = pd.read_parquet(path, columns=["date", "close"]).set_index("date")["close"]
            new = df.set_index("date")["close"]
            common = old.index.intersection(new.index).sort_values()
            # A split or distribution can change the entire adjusted history.
            if len(common) and not np.isclose(old[common[0]], new[common[0]], rtol=0.0001):
                first = old.index.min()
                if first < common[0]:
                    history = fetch(symbol, first.strftime("%Y-%m-%d"))
                    if (history.empty or history.date.max() < df.date.max()
                            or not old.index.isin(history.date).all()):
                        raise ValueError("复权基准变化，重拉历史不完整，保留原文件")
                    df, rebased = history, True
        source = df.attrs.get("source", "")
        if is_fx:
            df = df[["date", "close"]].rename(columns={"close": kind})
        self._merge_and_save(df, path, ["date"] if is_fx else ["date", "symbol"])
        tag = "重新复权" if rebased else "同步"
        return f"✓ {label}  ·  {df.date.max():%Y-%m-%d}  ·  {tag} {len(df):,} 条  ·  {source}"

    def update_all_data(self, default_years: int = 5,
                        progress: Callable[[int, int, str], None] | None = None) -> list[str]:
        start = (datetime.now() - timedelta(days=365 * default_years)).strftime("%Y-%m-%d")
        jobs = [(symbol, key) for symbol, key, _ in self.fx_pairs]
        jobs += [(a["symbol"], a["market"]) for a in self.all_assets]
        logs = [""] * len(jobs)
        count = 0
        with ThreadPoolExecutor(max_workers=4) as pool:
            pending = list(range(len(jobs)))
            for attempt in range(2):
                futures = {pool.submit(self._update_one, *jobs[i], start): i for i in pending}
                pending = []
                for future in as_completed(futures):
                    i = futures[future]
                    try:
                        logs[i] = future.result()
                        if attempt and logs[i].startswith("✓"):
                            logs[i] += " · 重试成功"
                    except Exception as exc:  # 单个源故障不得中断其他市场
                        # 首批并发连接可能超时。其他任务结束后仅重试失败连接，不重拉已落盘标的。
                        if not attempt and isinstance(exc, (requests.Timeout, requests.ConnectionError)):
                            pending.append(i)
                            if progress:
                                progress(count, len(jobs), f"↻ {jobs[i][0]} 暂未连接，稍后重试")
                            continue
                        logs[i] = f"✗ {jobs[i][0]} 更新失败 · {type(exc).__name__} · {str(exc)[:160]}"
                    count += 1
                    if progress:
                        progress(count, len(jobs), logs[i])
                if not pending:
                    break
        record = {"updated": datetime.now().astimezone().isoformat(timespec="seconds"), "logs": logs}
        _replace(self.log_path, lambda p: p.write_text(json.dumps(record, ensure_ascii=False, indent=2),
                                                       encoding="utf-8"))
        return logs


    def fingerprint(self) -> tuple:
        """按路径及纳秒级修改时间刷新 Streamlit 缓存，避免切换标的后读到旧列。"""
        paths = [self.config_path, *(self._parquet_path(a["symbol"]) for a in self.all_assets),
                 *(self.fx_dir / f"{key.upper()}.parquet" for _, key, _ in self.fx_pairs)]
        return tuple((p.as_posix(), p.stat().st_mtime_ns) for p in paths if p.exists())

    def _load_fx_series(self, con, fname: str, col_name: str, all_dates: pd.DatetimeIndex,
                        fallback: float | None) -> pd.Series:
        path = self.fx_dir / fname
        rate = pd.Series(dtype=float, index=pd.DatetimeIndex([]))
        if path.exists():
            try:
                raw = con.execute("SELECT * FROM read_parquet(?)", [path.as_posix()]).df()
                raw["date"] = pd.to_datetime(raw["date"]).dt.normalize()
                raw = raw.drop_duplicates("date", keep="last").set_index("date").sort_index()
                values = pd.to_numeric(raw[col_name], errors="coerce")
                rate = values[(values > 0) & np.isfinite(values)]
            except (duckdb.Error, KeyError, ValueError) as exc:
                self.warnings.append(f"{fname} 读取失败 · {exc}")
        if rate.empty:
            if fallback is None:
                self.warnings.append(f"{col_name.upper()} 缺失，相关行情暂停估值，请更新汇率。")
                return pd.Series(np.nan, index=all_dates)
            self.warnings.append(f"{col_name.upper()} 缺失，临时参考汇率 {fallback:.2f}，请更新后再使用。")
            return pd.Series(fallback, index=all_dates)
        # 直接按时间向前对齐，保留“仅外汇交易日”的前值，禁止未来价回填。
        aligned = rate.reindex(all_dates, method="ffill")
        if aligned.isna().any():
            self.warnings.append(f"{col_name.upper()} 起始日前的历史估值留空。")
        if (all_dates[-1] - rate.index[-1]).days > 5:
            self.warnings.append(f"{col_name.upper()} 汇率仅更新至 {rate.index[-1]:%Y-%m-%d}。")
        return aligned

    def load_aligned_cny_panels(self) -> tuple[pd.DataFrame, pd.DataFrame, pd.DataFrame, pd.DataFrame]:
        """返回同索引/同列的 O、C、H、L，另保留真实交易日掩码和原始成交量。"""
        self.warnings = []
        self.sessions = self.volume = pd.DataFrame()
        paths = [self._parquet_path(a["symbol"]) for a in self.all_assets]
        files = [p.as_posix() for p in paths if p.is_file()]
        if not files:
            return pd.DataFrame(), pd.DataFrame(), pd.DataFrame(), pd.DataFrame()
        with duckdb.connect(":memory:") as con:
            try:
                raw = con.execute("SELECT * FROM read_parquet(?, union_by_name=true)", [files]).df()
            except duckdb.Error:
                parts = []
                for path in files:
                    try:
                        parts.append(con.execute("SELECT * FROM read_parquet(?)", [path]).df())
                    except duckdb.Error:
                        self.warnings.append(f"{Path(path).name} 已损坏，已跳过。")
                if not parts:
                    return pd.DataFrame(), pd.DataFrame(), pd.DataFrame(), pd.DataFrame()
                raw = pd.concat(parts, ignore_index=True)
            raw["date"] = pd.to_datetime(raw["date"]).dt.normalize()
            raw = raw.drop_duplicates(["date", "symbol"], keep="last").dropna(subset=["date", "close"])
            available = set(raw.symbol)
            assets = [a for a in self.all_assets if a["symbol"] in available]
            syms = [a["symbol"] for a in assets]
            raw = raw[raw.symbol.isin(syms)]
            if raw.empty:
                return pd.DataFrame(), pd.DataFrame(), pd.DataFrame(), pd.DataFrame()
            dates = pd.DatetimeIndex(raw.date.unique(), name="date").sort_values()
            rates = {key[:3].upper(): self._load_fx_series(con, f"{key.upper()}.parquet", key, dates, fallback)
                     for _, key, fallback in self.fx_pairs if any(a["currency"].lower() == key[:3] for a in assets)}

        def pivot(field: str) -> pd.DataFrame:
            return raw.pivot(index="date", columns="symbol", values=field).reindex(index=dates, columns=syms)

        self.sessions = pivot("close").notna()
        self.volume = pivot("volume") if "volume" in raw else pd.DataFrame(0.0, index=dates, columns=syms)
        fx = pd.DataFrame({a["symbol"]: (1.0 if a["currency"] == "CNY" else rates[a["currency"]])
                           * a.get("price_scale", 1.0) for a in assets}, index=dates)
        panels = [pivot(key).ffill().mul(fx) for key in ("open", "close", "high", "low")]
        ok = panels[1].notna().any(axis=1)
        self.sessions = (self.sessions & panels[1].notna()).loc[ok]
        self.volume = self.volume.loc[ok]
        return tuple(frame.loc[ok] for frame in panels)

    @staticmethod
    def _spot_quotes(symbols: list[str]) -> pd.DataFrame:
        """优先请求指定基金，失败时使用 AKShare 全市场快照。"""
        secids = [f"{int(sym.endswith('.SH'))}.{sym.split('.')[0]}" for sym in symbols]
        try:
            response = requests.get("https://push2delay.eastmoney.com/api/qt/ulist.np/get",
                                    params={"fltt": "2", "secids": ",".join(secids),
                                            "fields": "f2,f12,f14,f402,f441,f124"},
                                    headers=_HEADERS, timeout=(3, 5))
            response.raise_for_status()
            df = pd.DataFrame(response.json()["data"]["diff"])
            if not df.empty and {"f2", "f12", "f441"}.issubset(df):
                return df.rename(columns={"f2": "最新价", "f12": "代码", "f441": "IOPV实时估值"})
        except (requests.RequestException, KeyError, TypeError, ValueError):
            pass
        import akshare as ak

        return ak.fund_etf_spot_em()

    def get_live_qdii_premiums(self) -> dict[str, float | None]:
        """实时估值失效时返回 None，绝不把缺失当作零溢价。"""
        result = {a["symbol"]: None for a in self.cfg["universe"] if a.get("check_premium")}
        self.premium_error = ""
        if not result:
            return result
        try:
            quotes = self._spot_quotes(list(result))
            code_col = next((c for c in ("代码", "基金代码", "证券代码") if c in quotes), None)
            nav_col = next((c for c in quotes if "IOPV" in str(c).upper() and "溢价" not in str(c)), None)
            px_col = next((c for c in ("最新价", "最新", "现价") if c in quotes), None)
            if not (code_col and nav_col and px_col):
                raise ValueError("行情未包含基金代码、现价或 IOPV")
            quotes = quotes.drop_duplicates(code_col, keep="last").copy()
            quotes.index = quotes[code_col].astype(str).str.split(".").str[0].str.zfill(6)
            for sym in result:
                code = sym.split(".")[0]
                if code not in quotes.index:
                    continue
                price, nav = pd.to_numeric(quotes.loc[code, [px_col, nav_col]], errors="coerce")
                if (pd.notna(price) and pd.notna(nav) and np.isfinite(price) and np.isfinite(nav)
                        and price > 0 and nav > 0):
                    result[sym] = round(float(price / nav - 1), 10)
        except Exception as exc:
            self.premium_error = "行情源限流，请稍后刷新。" if "RateLimit" in type(exc).__name__ else "实时估值暂不可用，请手动核对。"
        return result
