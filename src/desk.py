"""Aegis Research 工作区。报价和策略由 Python 计算，视图交互状态保留在浏览器。"""
from __future__ import annotations

import copy
import hashlib
import json
import math
from typing import Any

import numpy as np
import pandas as pd
import plotly.graph_objects as go
import streamlit as st

from . import charts, practice_sync
from .data_manager import DataManager, HOLDING_COLS, clean_holdings
from .feeds import FeedJobs
from .listing import configure_etf, preview_etf
from .markets import CATALOG, discover, venues_public
from .practice import desktop_service
from .strategy_engine import QuantEngine
from .ui import styled_table, tradingview_html


# 边界值是终端控件的有效取值，阈值间的关系另外由引擎校验。
PARAMETERS = {
    "momentum_window": (10, 60, 1, "动量窗口", "日"),
    "ma_window": (10, 60, 1, "趋势均线", "日"),
    "top_n": (1, 4, 1, "最大持仓数", "只"),
    "vol_window": (2, 252, 1, "波动率窗口", "日"),
    "max_single_weight": (0.05, 0.50, 0.01, "单标的上限", "%"),
    "swap_buffer_ratio": (0, 0.50, 0.01, "换仓缓冲", "%"),
    "atr_window": (2, 90, 1, "ATR 窗口", "日"),
    "chandelier_k": (0.1, 10, 0.1, "吊灯 ATR 倍数", "倍"),
    "qdii_max_buy_premium": (0.005, 0.05, 0.001, "溢价拦截", "%"),
    "qdii_force_sell_premium": (0.05, 0.5, 0.001, "溢价强平", "%"),
    "dd_reduce_threshold": (0.005, 0.49, 0.005, "回撤减半", "%"),
    "dd_clear_threshold": (0.01, 0.50, 0.005, "回撤清仓", "%"),
    "dd_cooldown_days": (5, 60, 1, "清仓冷静期", "日"),
    "fee_rate": (0, 0.02, 0.0001, "双边费率", "‱"),
}


def rows(df: pd.DataFrame) -> list:
    return json.loads(df.to_json(orient="records", date_format="iso", double_precision=10))


def plot(fig: go.Figure) -> dict:
    return json.loads(fig.to_json())


def number(value: Any, low: float, high: float, field: str) -> float:
    try:
        n = float(value)
    except (ValueError, TypeError, OverflowError):
        raise ValueError(f"{field} 必须是有效数字。") from None
    if not math.isfinite(n) or not low <= n <= high:
        raise ValueError(f"{field} 超出范围。")
    return n


def initial_options(dm: DataManager) -> dict:
    return {"strategy": dm.cfg["strategy"].copy(), "capital": 200000.0, "cash": 0.0,
            "drawdown": 0.0, "manual": {}, "held": None}


def options_after(dm: DataManager, old: dict, updates: dict) -> dict:
    if not isinstance(updates, dict) or set(updates) - set(old):
        raise ValueError("未知的参数项。")
    result = copy.deepcopy(old)
    for key in ("cash", "capital", "drawdown"):
        if key in updates:
            result[key] = number(updates[key], 1 if key == "capital" else 0, 1 if key == "drawdown" else 1e15, key)
    if "strategy" in updates:
        if not isinstance(updates["strategy"], dict):
            raise ValueError("策略参数格式无效。")
        for k, v in updates["strategy"].items():
            if k not in PARAMETERS:
                raise ValueError("策略参数不存在。")
            lo, hi, step, label, _ = PARAMETERS[k]
            value = number(v, lo, hi, label)
            if step == 1 and not value.is_integer():
                raise ValueError(f"{label} 必须为整数。")
            result["strategy"][k] = int(value) if step == 1 else value
    universe = {a["symbol"] for a in dm.cfg["universe"]}
    eligible = {a["symbol"] for a in dm.cfg["universe"] if a.get("check_premium")}
    if "manual" in updates:
        if not isinstance(updates["manual"], dict):
            raise ValueError("溢价校对格式无效。")
        for sym, value in updates["manual"].items():
            if sym not in eligible:
                raise ValueError("只支持已启用溢价监控的场内基金。")
            if value is None:
                result["manual"].pop(sym, None)
            else:
                result["manual"][sym] = number(value, -1.0, 10.0, "溢价")
    if "held" in updates:
        held = updates["held"]
        if held is not None and (not isinstance(held, list) or set(held) - universe):
            raise ValueError("临时持仓中包含未配置标的。")
        result["held"] = None if held is None else list(dict.fromkeys(held))
    if result["held"] is not None:
        result["held"] = [s for s in result["held"] if s in universe]
    result["manual"] = {s: v for s, v in result["manual"].items() if s in eligible}
    QuantEngine({**dm.cfg, "strategy": result["strategy"]})
    return result


@st.cache_data(max_entries=4, ttl=3600, show_spinner=False)
def load_market(fingerprint: tuple, _dm: DataManager):
    panels = _dm.load_aligned_cny_panels()
    return panels, _dm.sessions, _dm.volume, _dm.warnings


def rate_series(dm: DataManager) -> dict[str, pd.Series]:
    result = {}
    for _, key, _ in dm.fx_pairs:
        path = dm.fx_dir / f"{key.upper()}.parquet"
        if path.exists():
            try:
                s = pd.read_parquet(path).set_index("date")[key].sort_index()
                s = s.loc[(s > 0) & np.isfinite(s)]
                if len(s):
                    result[key[:3].upper()] = s[~s.index.duplicated(keep="last")]
            except (OSError, ValueError, KeyError, TypeError):
                continue
    return result


def tape_json(frame: pd.DataFrame) -> str:
    frame = frame.copy()
    frame.insert(0, "date", frame.index.strftime("%Y-%m-%d"))
    return frame.to_json(orient="values", double_precision=7, date_format="iso")


@st.cache_data(max_entries=5, ttl=3600, show_spinner=False)
def quote_bundle(fingerprint: tuple, _dm: DataManager, _data: tuple) -> dict:
    (o, close, hi, lo), sessions, volume, warnings = _data
    rates = rate_series(_dm)
    quotes, tapes, fx = {}, {}, {}
    for _, key, fallback in _dm.fx_pairs:
        ccy = key[:3].upper()
        s = rates.get(ccy)
        fx[ccy] = dict(last=float(s.iloc[-1]), date=str(s.index[-1].date()), first=str(s.index[0].date()),
                       days=len(s), spark=s.tail(36).round(9).tolist(),
                       delta=float(s.iloc[-1] / s.iloc[-2] - 1) if len(s) > 1 else None) if s is not None else {
                           "last": None, "date": None, "delta": None, "fallback": fallback}
    for asset in _dm.all_assets:
        sym, ccy = asset["symbol"], asset["currency"]
        if sym not in close:
            continue
        idx = sessions.index[sessions[sym]]
        if not len(idx):
            continue
        prices = close.loc[idx, sym]
        fx_values = rates[ccy].reindex(idx, method="ffill") if ccy in rates else (1 if ccy == "CNY" else np.nan)
        tape = pd.DataFrame({"o": o.loc[idx, sym], "h": hi.loc[idx, sym], "l": lo.loc[idx, sym], "c": prices,
                             "v": volume.loc[idx, sym].fillna(0), "rate": fx_values}, index=idx)
        # 浏览器一次接收有界的历史数据，其余标的按需补载。
        if len(tapes) < 16:
            tapes[sym] = tape_json(tape)
        quotes[sym] = quote_stats(tape)
        quotes[sym].update(date=str(idx[-1].date()), days=len(idx))
        if ccy != "CNY" and pd.notna(tape.rate.iloc[-1]):
            quotes[sym]["native"] = quote_stats(tape, native=True)
            quotes[sym]["rate"] = float(tape.rate.iloc[-1])
    preview = close.tail(10).round(4).copy()
    # 首次启动尚无 Parquet，空面板使用 RangeIndex。
    preview.index = pd.DatetimeIndex(preview.index).strftime("%Y-%m-%d")
    preview.index.name = "date"
    tradable = strategy_dates(_dm.cfg, close, sessions)
    date = str(tradable[-1].date()) if len(tradable) else None
    # 自选可能先于策略资产完成同步，行情覆盖须独立于回测可用日期。
    coverage = {"first": str(close.index[0].date()) if len(close) else None,
                "date": str(close.index[-1].date()) if len(close) else None, "days": len(close)}
    watch = {a["symbol"] for a in _dm.cfg.get("watch_only", [])}
    return {"signature": hashlib.sha256(repr(fingerprint).encode()).hexdigest()[:16],
            "assets": [dict(a, watch_only=a["symbol"] in watch) for a in _dm.all_assets],
            "venues": venues_public(), "catalog": list(CATALOG.values()),
            "groups": _dm.cfg.get("watch_groups", []), "watchRevision": _dm.watch_revision,
            "configRevision": _dm.config_revision,
            "defense": _dm.cfg["defensive_asset"]["symbol"], "watch": _dm.cfg.get("tradingview_watchlist", []),
            "quotes": quotes, "tapes": tapes, "fx": fx, "date": date, "coverage": coverage, "warnings": warnings,
            "first": str(tradable[0].date()) if date else None, "days": len(tradable), "preview": rows(preview.reset_index()),
            "defaults": _dm.cfg["strategy"], "factory": _dm.cfg.get("factory_strategy", _dm.cfg["strategy"]),
            "schema": PARAMETERS}


def quote_stats(tape: pd.DataFrame, native: bool = False) -> dict:
    """自选与报价栏同源。按每个交易日对应的汇率还原原币，避免拿今天的汇率换算昨收。"""
    df = tape[["o", "h", "l", "c"]]
    if native:
        df = df.div(tape.rate, axis=0)
    high, low, prices = df.h, df.l, df.c
    last = float(prices.iloc[-1])
    volume = tape.v
    previous = float(prices.iloc[-2]) if len(prices) > 1 else None
    avg_volume = volume.iloc[-21:-1].mean()
    year = df.loc[df.index[-1] - pd.Timedelta(weeks=52):]
    return {"last": last, "delta": last / previous - 1 if previous else None,
            "prev": previous, "open": float(df.o.iloc[-1]), "high": float(high.iloc[-1]),
            "low": float(low.iloc[-1]), "vol": float(volume.iloc[-1]),
            "relvol": float(volume.iloc[-1] / avg_volume) if avg_volume > 0 and len(volume) > 20 else None,
            "spark": prices.tail(36).round(6).tolist(), "high52": float(year.h.max()), "low52": float(year.l.min()),
            "returns": [float(last / prices.iloc[-1-n] - 1) if len(prices) > n else None for n in (5, 21, 63, 126, 252)]}


def strategy_dates(cfg: dict, close: pd.DataFrame, sessions: pd.DataFrame) -> pd.Index:
    """观察标的的独有交易日不可改变调仓日、回撤冷静期或净值。"""
    if close.empty or not cfg.get("watch_only"):
        return close.index
    codes = [a["symbol"] for a in cfg["universe"] + [cfg["defensive_asset"]] if a["symbol"] in close]
    return sessions.index[sessions[codes].any(axis=1)]


def strategy_data(cfg: dict, data: tuple) -> tuple:
    if not cfg.get("watch_only"):
        return data
    panels, sessions, volume, warnings = data
    dates = strategy_dates(cfg, panels[1], sessions)
    symbols = [s for s in panels[1] if s not in {a["symbol"] for a in cfg["watch_only"]}]
    selected = tuple(frame.loc[dates, symbols] for frame in panels)
    return selected, sessions.loc[dates, symbols], volume.loc[dates, symbols], warnings


def one_tape(dm: DataManager, data: tuple, symbol: str) -> str:
    (o, close, hi, lo), sessions, volume, _ = data
    if symbol not in close:
        raise ValueError("该标的尚无日线。")
    idx = sessions.index[sessions[symbol]]
    ccy = next(a["currency"] for a in dm.all_assets if a["symbol"] == symbol)
    rates = rate_series(dm)
    rate = rates[ccy].reindex(idx, method="ffill") if ccy in rates else (1 if ccy == "CNY" else np.nan)
    return tape_json(pd.DataFrame({"o": o.loc[idx, symbol], "h": hi.loc[idx, symbol],
                                  "l": lo.loc[idx, symbol], "c": close.loc[idx, symbol],
                                  "v": volume.loc[idx, symbol].fillna(0), "rate": rate}, index=idx))

def ledger_rows(values, dm: DataManager) -> pd.DataFrame:
    if not isinstance(values, list) or len(values) > 10000:
        raise ValueError("持仓格式无效。")
    if any(not isinstance(v, dict) or not {"symbol", "shares"}.issubset(v) or v["shares"] is None
           for v in values):
        raise ValueError("请核对持仓标的、份额和均价。")
    book = clean_holdings(pd.DataFrame(values, columns=HOLDING_COLS))
    if set(book.symbol) - {a["symbol"] for a in dm.cfg["universe"] + [dm.cfg["defensive_asset"]]}:
        raise ValueError("持仓中包含未配置的标的。仅观察的 ETF 请先纳入轮动池。")
    return book


def fund_premiums(dm: DataManager, options: dict, feed: dict) -> dict:
    return {a["symbol"]: options["manual"].get(a["symbol"], feed["quotes"].get(a["symbol"]))
            for a in dm.cfg["universe"] if a.get("check_premium")}


def account(engine: QuantEngine, panels: tuple, options: dict, book: pd.DataFrame, premiums: dict,
            active: list[str] | None = None, weights: dict | None = None) -> dict:
    _, close, hi, lo = panels
    held = list(book.symbol)
    dd, cash = options["drawdown"], options["cash"]
    if active != held or weights is None:
        _, weights = engine.evaluate_snapshot(close, hi, lo, premiums, held, dd)
    params = options["strategy"]
    blocked = {s for s, value in premiums.items() if value is None or value > params["qdii_max_buy_premium"] + 1e-12}
    forced = {s for s in held if premiums.get(s) is not None and premiums[s] > params["qdii_force_sell_premium"] + 1e-12}
    if engine._risk_tier(dd) == 2:
        forced.update(set(held) - {engine.defensive_sym})
    pos, orders, _ = engine.analyze_portfolio_and_orders(
        book, close, weights, cash, buy_blocked=blocked, forced_sells=forced)
    total = float(pos["当前市值(CNY)"].sum()) if not pos.empty else 0.0
    profit = float(pos["浮动盈亏(CNY)"].sum()) if not pos.empty else 0.0
    basis = float((book.shares * book.avg_cost_cny).sum())
    amount = orders["预计成交额(CNY)"].astype(float)
    visible = orders.copy()
    if not visible.empty:
        visible.loc[visible["操作"] == "卖出", "建议股数/份数"] *= -1
        visible = visible.rename(columns={"代码": "标的"})
        if not visible["说明"].any():
            visible = visible.drop(columns="说明")
    return {"positions": rows(pos), "total": total, "cash": cash, "equity": total + cash, "profit": profit,
            "basis": basis, "missing": orders.attrs["missing"], "threshold": orders.attrs["threshold"],
            "available": max(0, orders.attrs["cash_after"]), "buys": float(amount.loc[amount > 0].sum()),
            "sells": float(-amount.loc[amount < 0].sum()), "orders": rows(orders),
            "table": styled_table(visible, "orders", "操作"), "weights": weights,
            "blocked": sorted(blocked), "forced": sorted(forced)}


@st.cache_data(max_entries=24, show_spinner=False)
def snapshot(fingerprint: tuple, cfg: dict, options: dict, holdings: list, premiums: dict, _data: tuple) -> dict:
    panels, sessions, _, _ = _data
    e = QuantEngine(cfg, sessions)
    book = clean_holdings(pd.DataFrame(holdings, columns=HOLDING_COLS))
    active = list(book.symbol) if options["held"] is None else options["held"]
    diag, weights = e.evaluate_snapshot(*panels[1:], premiums, active, options["drawdown"])
    actual = account(e, panels, options, book, premiums, active, weights)
    return {"options": options, "book": holdings, "held": active, "premium": premiums,
            "diag": rows(diag), "factorTable": styled_table(diag, "factors", "风控状态"),
            "weights": weights, "tier": e._risk_tier(options["drawdown"]), "account": actual}


@st.cache_data(max_entries=18, show_spinner=False)
def analysis(fingerprint: tuple, cfg: dict, symbol: str, horizon: int, _data: tuple) -> dict:
    panels, sessions, _, _ = _data
    if symbol not in panels[1] or horizon not in (21, 63, 126):
        raise ValueError("请先选择有行情的标的和有效推演区间。")
    e = QuantEngine(cfg, sessions)
    series = e.trading_prices(panels[1], symbol)
    if len(series) < 2:
        raise ValueError("推演需要至少两个有效交易日。")
    curves = e.calc_yearly_normalized_curves(series)
    fan, stats = e.run_monte_carlo_forecast(series, horizon_days=horizon)
    return {"symbol": symbol, "horizon": horizon, "stats": stats,
            "years": plot(charts.yearly_chart(curves)) if not curves.empty else None,
            "cone": plot(charts.fan_chart(series, fan))}


@st.cache_data(max_entries=12, show_spinner=False)
def research(fingerprint: tuple, cfg: dict, freq: str, start: str, end: str, compare: bool, _data: tuple) -> dict:
    panels, sessions, _, _ = _data
    _, close, hi, lo = panels
    if close.empty:
        raise ValueError("请先同步行情。")
    if freq not in ("ME", "W-FRI"):
        raise ValueError("请选择周频或月频。")
    s = cfg["strategy"]
    warmup = max(30, s["ma_window"], s["atr_window"], s["momentum_window"], s["vol_window"])
    begin = pd.Timestamp(start) if start else close.index[0]
    finish = pd.Timestamp(end) if end else close.index[-1]
    if begin >= finish:
        raise ValueError("回测起始日必须早于结束日。")
    i = max(0, int(close.index.searchsorted(begin)) - warmup)
    prices = close.iloc[i:].loc[:finish]
    e = QuantEngine(cfg, sessions)
    bt, metrics = e.run_backtest(prices, hi, lo, freq)
    chart = charts.backtest_chart(bt, prices)
    extra = None
    if compare:
        other = "ME" if freq == "W-FRI" else "W-FRI"
        alt, alt_metrics = e.run_backtest(prices, hi, lo, other)
        name = "月调仓" if other == "ME" else "周调仓"
        chart.add_trace(go.Scatter(x=alt.index, y=alt.nav, name=f"{name}  {alt.nav.iloc[-1]:.3f}", mode="lines",
                                   line={"color": "#27C5B4", "width": 1.8}, hovertemplate="%{y:.4f}"), 1, 1)
        extra = {"name": name, "metrics": alt_metrics, "result": float(alt.nav.iloc[-1] - 1)}
    monthly = e.calc_monthly_returns_matrix(bt.nav, initial_nav=1.0)
    nav = bt.nav
    changes = nav / nav.shift(1, fill_value=1.0) - 1
    out = bt.copy()
    out.insert(1, "return", changes)
    out.index = out.index.strftime("%Y-%m-%d")
    return {"freq": freq, "start": out.index[0], "end": out.index[-1], "days": len(out), "strategy": s,
            "metrics": metrics, "result": float(nav.iloc[-1] - 1), "worst": str(bt.drawdown.idxmin().date()),
            "vol": float(changes.std() * np.sqrt(252)), "tally": bt.event.value_counts().to_dict(),
            "nav": plot(chart), "heat": plot(charts.monthly_chart(monthly)), "comparison": extra,
            "records": rows(out.reset_index())}


def account_charts(panels: tuple, ac: dict, mode: str, targets: dict) -> dict:
    pos = pd.DataFrame(ac["positions"])
    close = panels[1]
    holdings = list(pos["代码"]) if not pos.empty else []
    target = [s for s in targets if s in close]
    pool = list(close.columns)
    scopes = {"hold": holdings, "target": target, "all": pool}
    symbols = scopes.get(mode, []) or target or pool
    return {"exposure": plot(charts.exposure_chart(pos, ac["cash"])) if holdings else None,
            "correlation": plot(charts.correlation_chart(close, symbols)) if len(symbols) > 1 else None,
            "symbols": symbols}


def sync_log(dm: DataManager) -> dict:
    try:
        log = json.loads(dm.log_path.read_text(encoding="utf-8"))
        if isinstance(log["logs"], list):
            return log
    except (ValueError, OSError, KeyError, TypeError):
        pass
    return {"updated": "", "logs": []}


def index_tape(dm: DataManager) -> str:
    path = dm.data_dir / "indices/NDX.parquet"
    if path.is_file():
        data = pd.read_parquet(path).set_index("date").sort_index()
        return tape_json(data[["open", "high", "low", "close", "volume"]])
    return "[]"

class Workstation:
    """账户配置跨端同步。临时研究情景、溢价覆盖和试算只留在会话内。"""

    def __init__(self, dm: DataManager, state: dict, feeds: FeedJobs):
        self.dm, self.state, self.feeds = dm, state, feeds
        self.state.setdefault("options", initial_options(dm))
        if getattr(dm, "owner_id", None):
            self.state["options"].update(strategy=dm.cfg["strategy"].copy(), cash=dm.cash_cny())

    def process(self, message: dict) -> dict:
        dm = self.dm
        action = message.get("action", "bootstrap")
        args = message.get("args", {})
        if not isinstance(args, dict):
            raise ValueError("请求格式无效。")
        if action == "workspaceVersion":
            return practice_sync.workspace_version(dm)
        if action == "favorite":
            if set(args) != {"symbol", "selected"} or not isinstance(args["symbol"], str):
                raise ValueError("星标请求无效。")
            return {"favorites": practice_sync.favorites(dm, args["symbol"], args["selected"])}
        from .lab_api import OPS
        if isinstance(action, str) and (action.startswith("paper") or action in OPS):
            # Both clients load the workspace's model, never a browser's temporary research scenario.
            service = desktop_service(dm.data_dir.resolve().as_posix())
            return {"paper": service.request(dm, action, args, origin="Web 端")}
        if action in {"sync", "quotes", "index"}:
            self.feeds.start(dm, action, force=bool(args.get("force")))
            return {"feed": self.feeds.snapshot()}
        if action == "status":
            return {"feed": self.feeds.snapshot()}
        if action == "tv":
            return {"widget": tradingview_html(str(args.get("symbol", "")))}
        if action == "ndx":
            return {"tape": index_tape(dm)}
        if action == "discover":
            return {"discovery": discover(str(args.get("query", "")))}
        if action == "probe":
            return {"instrument": preview_etf(str(args.get("symbol", "")))}

        response = {}
        old = self.state["options"]
        changes = {}
        shared = bool(getattr(dm, "owner_id", None))
        if action == "strategySettings":
            if not shared or set(args) != {"revision", "strategy"} or args["revision"] != dm.config_revision:
                raise ValueError("账户参数已更新，请刷新后重新核对。")
            from .practice_auto import enabled
            options = options_after(dm, old, {"strategy": args["strategy"]})
            with practice_sync.store(dm) as db:
                if enabled(db):
                    raise ValueError("请先关闭自动交易，再调整轮动参数。")
                dm.cfg.setdefault("factory_strategy", dm.cfg["strategy"].copy())
                dm.cfg["strategy"] = options["strategy"]
                dm.save_config()
            old = options
            response["notice"] = "已保存轮动参数，两端同步生效。"
            action = "reload"
        if action == "groups":
            dm.save_groups(args.get("groups"), str(args.get("revision", "")))
            return {"groups": dm.cfg.get("watch_groups", []), "watchRevision": dm.watch_revision,
                    "configRevision": dm.config_revision}
        if action in {"add", "remove", "enlist", "configure"}:
            if self.feeds.snapshot()["jobs"].get("sync", {}).get("busy"):
                raise ValueError("行情正在同步，请同步完成后再编辑标的池。")
            if action == "add":
                item = {k: str(args.get(k, "")).strip() for k in
                        ("symbol", "name", "market", "exposure_group", "tv_symbol")}
                if len(item["name"]) > 50 or len(item["exposure_group"]) > 32:
                    raise ValueError("名称最多 50 字，分组最多 32 字。")
                item["check_premium"] = args.get("check_premium") is True
                ok, detail = dm.add_asset(item)
            elif action in ("enlist", "configure"):
                ok, detail = True, configure_etf(dm, args, new=action == "enlist")
            else:
                ok, detail = dm.remove_asset(str(args.get("symbol", "")))
                if ok and shared:
                    practice_sync.favorites(dm, str(args.get("symbol", "")), False)
            if not ok:
                raise ValueError(detail)
            response["notice"] = detail
        elif action == "apply":
            if shared and "strategy" in args:
                raise ValueError("请从策略参数页保存账户配置。")
            changes = args
        elif action == "restore":
            changes = {"strategy": dm.cfg["strategy"].copy()}
        elif action == "save":
            changes = {"cash": args.get("cash"), "held": None}
        elif action not in ("bootstrap", "reload", "model", "preview", "analysis", "portfolio", "research", "tape", "tapes"):
            raise ValueError("未知操作。")

        options = options_after(dm, old, changes)
        if action == "save":
            book = ledger_rows(args.get("rows"), dm)
            dm.save_holdings(book, expected_revision=str(args.get("revision", "")),
                             cash=options["cash"] if shared else None)
            response["notice"] = "持仓已保存，信号和调仓计划已重算。"
        self.state["options"] = options
        cfg = {**dm.cfg, "strategy": options["strategy"]}
        fingerprint = dm.fingerprint()
        data = load_market(fingerprint, dm)
        if action == "tape":
            return {"tape": one_tape(dm, data, str(args.get("symbol")))}
        if action == "tapes":
            selected = args.get("symbols")
            if not isinstance(selected, list) or not 1 <= len(selected) <= 4:
                raise ValueError("同列图表每页最多四只标的。")
            return {"tapes": {str(s): one_tape(dm, data, str(s)) for s in selected}}
        if action == "analysis":
            return {"analysis": analysis(fingerprint, cfg, str(args.get("symbol")), int(args.get("horizon", 63)), data)}
        all_data = data
        data = strategy_data(cfg, all_data)
        if action == "research":
            # 研究参数在独立副本上校验和回测，不改动交易台与实际组合的口径。
            scenario = options_after(dm, options, {"strategy": args.get("strategy", {})})
            cfg = {**dm.cfg, "strategy": scenario["strategy"]}
            return {"research": research(fingerprint, cfg, str(args.get("freq", "W-FRI")), str(args.get("start", "")),
                                         str(args.get("end", "")), bool(args.get("compare")), data)}
        feed = self.feeds.snapshot()
        premiums = fund_premiums(dm, options, feed)
        if action == "preview":
            draft = ledger_rows(args.get("rows"), dm)
            settings = options_after(dm, options, {"cash": args.get("cash")})
            return {"preview": account(QuantEngine(cfg, data[1]), data[0], settings, draft, premiums)}

        revision = ""
        error = ""
        try:
            revision, ledger = dm.read_ledger()
        except (OSError, TypeError, ValueError) as exc:
            error = f"持仓文件无法读取，已暂停保存和调仓。请检查 data/portfolio_holdings.json。{exc}"
            ledger = clean_holdings(pd.DataFrame())
        model = snapshot(fingerprint, cfg, options, rows(ledger), premiums, data)
        model.update(revision=revision, ledgerError=error)
        if error:
            model["account"].update(orders=[], table="", missing=["台账"])
        if action == "portfolio":
            return {"plots": account_charts(data[0], model["account"], str(args.get("mode", "hold")),
                                            model["account"]["weights"])}
        if action in ("bootstrap", "reload", "add", "remove", "enlist", "configure"):
            response["market"] = quote_bundle(fingerprint, dm, all_data)
            response["favorites"] = practice_sync.favorites(dm) if shared else []
            response["log"] = sync_log(dm)
        response.update(model=model, feed=feed)
        return response

