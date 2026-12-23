"""微信端数据服务。独立的纸上交易账本，禁止提交真实委托。"""
from __future__ import annotations

import json
import threading
from functools import lru_cache

import pandas as pd

from .data_manager import DataManager
from .desk import Workstation, load_market, one_tape, strategy_data, sync_log
from .feeds import FeedJobs
from .intraday import history, number
from .markets import canonical
from .opend import OpenDFeed, futu_code, selected
from .strategy_engine import QuantEngine
from .practice import PracticeService


def _instrument(dm, code):
    symbol = canonical(code)
    for asset in dm.all_assets:
        if asset["symbol"] == symbol:
            return asset
    raise ValueError("请先将 ETF 加入自选。")


def _daily(dm, code):
    asset = _instrument(dm, code)
    symbol = asset["symbol"]
    raw = json.loads(one_tape(dm, load_market(dm.fingerprint(), dm), symbol))
    # 止损和信号来自同一条人民币价格序列，叠在原币 K 上时逐日换回相应货币。
    frame = pd.DataFrame(raw, columns=["date", "open", "high", "low", "close", "volume", "fx"])
    cfg = dm.cfg["strategy"]
    stop = QuantEngine.calc_chandelier_series(frame.close, frame.high, frame.low,
                                              cfg["atr_window"], cfg["chandelier_k"])
    bars, stops = [], []
    for i, (stamp, o, h, l, c, vol, rate) in enumerate(raw):
        if rate and rate > 0 and all(n is not None for n in (o, h, l, c)):
            bars.append([stamp, *(round(x / rate, 7) for x in (o, h, l, c)), vol])
            stops.append(number(round(stop.iat[i] / rate, 7)))
    if not bars:
        raise ValueError("没有可用的原币日线，请先更新行情和汇率。")
    return {"symbol": symbol, "currency": asset["currency"], "bars": bars, "stops": stops}


def _home(dm, jobs):
    pack = Workstation(dm, {}, jobs).process({})
    market, model = pack["market"], pack["model"]
    account = model["account"]
    account.pop("table", None)
    items = []
    for a in market["assets"]:
        sym = a["symbol"]
        q = market["quotes"].get(sym, {})
        native = q.get("native") or (q if a["currency"] == "CNY" else {})
        items.append({**a, "futu": futu_code(sym), "quote": native, "day": q.get("date"),
                      "cny": q.get("last"), "cnyDelta": q.get("delta"), "days": q.get("days", 0)})
    # 时间戳、覆盖范围与每个币种明细分开传递，观察标的不扩展策略日历。
    return {"assets": items, "strategyDate": market["date"], "coverage": market["coverage"],
            "groups": market["groups"], "watchRevision": market["watchRevision"],
            "favorites": pack["favorites"], "schema": market["schema"], "factory": market["factory"],
            "revision": market["configRevision"], "defense": market["defense"],
            "catalog": market["catalog"], "venues": market["venues"], "fx": market["fx"],
            "warnings": market["warnings"], "defaults": market["defaults"], "diag": model["diag"],
            "account": account, "ledger": model["book"], "ledgerRevision": model["revision"],
            "ledgerError": model["ledgerError"], "tier": model["tier"], "weights": model["weights"],
            "jobs": jobs.snapshot()["jobs"]}


@lru_cache(maxsize=12)
def _study(dm_key, fingerprint, frequency, years):
    dm = DataManager(*dm_key)
    panels, sessions, _, _ = strategy_data(dm.cfg, load_market(fingerprint, dm))
    _, close, hi, lo = panels
    if close.empty:
        raise ValueError("请先同步日线。")
    if years:
        warm = max(30, *(dm.cfg["strategy"][k] for k in ("ma_window", "vol_window", "momentum_window", "atr_window")))
        start = close.index[-1] - pd.DateOffset(years=years)
        begin = max(0, close.index.searchsorted(start) - warm)
        close, hi, lo = (f.iloc[begin:] for f in (close, hi, lo))
    e = QuantEngine(dm.cfg, sessions)
    bt, metrics = e.run_backtest(close, hi, lo, frequency)
    mat = e.calc_monthly_returns_matrix(bt.nav, initial_nav=1.0)
    history_rows = [[str(d.date()), round(float(row.nav), 7), round(float(row.drawdown), 7)]
                    for d, row in bt.iterrows()]
    # 样本外的月份在桌面端与手机端均留空，零收益仍是有效观测。
    missing = set(mat.attrs.get("unobserved", ()))
    events = [[str(dt.date()), r.event, round(float(r.risk_drawdown), 6), int(r.cooldown_left)]
              for dt, r in bt.iterrows() if r.event and r.event != "定期调仓"]
    return {"curve": history_rows, "metrics": metrics, "freq": frequency,
            "months": [[str(y)] + [None if (int(y), c) in missing else number(n)
                                  for c, n in row.items()] for y, row in mat.iterrows()],
            "events": events, "result": float(bt.nav.iloc[-1] - 1), "days": len(bt)}


def _analysis(dm, code, horizon):
    if type(horizon) is not int or horizon not in (21, 63, 126):
        raise ValueError("推演区间无效。")
    symbol = _instrument(dm, code)["symbol"]
    panels, sessions, _, _ = load_market(dm.fingerprint(), dm)
    if symbol not in panels[1]:
        raise ValueError("当前标的没有可用的日线。")
    engine = QuantEngine(dm.cfg, sessions)
    series = engine.trading_prices(panels[1], symbol)
    if len(series) < 2:
        raise ValueError("需要至少两个有效交易日。")
    curves = engine.calc_yearly_normalized_curves(series)
    fan, stats = engine.run_monte_carlo_forecast(series, horizon_days=horizon)
    yearly = [{"year": y, "values": curves[y].iloc[:curves.attrs["lengths"][y]].round(6).tolist()}
              for y in curves.columns[-8:]]
    return {"symbol": symbol, "currency": "CNY", "date": str(series.index[-1].date()),
            "start": float(series.iloc[-1]), "horizon": horizon, "stats": stats,
            "count": min(len(series), 252), "years": yearly, "fan": fan.round(7).values.tolist()}


class MobileService:
    def __init__(self, maker=DataManager, feed=None):
        self.maker = maker
        self.feed = feed or OpenDFeed()
        self.jobs = FeedJobs()
        self.practice = PracticeService()
        self.lock = threading.Lock()

    def stream_spec(self, payload):
        dm = self.maker()
        syms = payload.get("symbols", [])
        focus = payload.get("symbol", "")
        if not isinstance(syms, list) or len(syms) > 24 or not isinstance(focus, str):
            raise ValueError("自选订阅格式无效。")
        ok = {a["symbol"] for a in dm.all_assets}
        if any(not isinstance(s, str) or s not in ok for s in syms) or focus and focus not in ok:
            raise ValueError("订阅标的必须在自选内。")
        spec = selected(syms, focus, payload.get("interval", 1))
        spec["probe"] = payload.get("statusOnly") is True and not syms and not focus
        return spec

    def _work(self, dm, action, args):
        return Workstation(dm, {}, self.jobs).process({"action": action, "args": args})

    def request(self, action: str, args: dict) -> dict:
        if not isinstance(action, str) or not isinstance(args, dict):
            raise ValueError("请求格式无效。")
        if action == "status":
            return {"opend": self.feed.status(), "jobs": self.jobs.snapshot()["jobs"]}
        dm = self.maker()
        from .lab_api import OPS
        if action.startswith("paper") or action in OPS:
            return self.practice.request(dm, action, args, origin="微信端")
        if action == "home":
            return dict(_home(dm, self.jobs), opend=self.feed.status())
        if action == "daily":
            return _daily(dm, args.get("symbol"))
        if action == "analysis":
            return _analysis(dm, args.get("symbol"), args.get("horizon", 63))
        if action == "history":
            asset = _instrument(dm, args.get("symbol"))
            return history(asset["symbol"], asset["currency"], args.get("interval", 1))
        if action == "study":
            freq, years = args.get("freq", "W-FRI"), args.get("years", 0)
            if freq not in ("W-FRI", "ME") or type(years) is not int or years not in (0, 1, 3):
                raise ValueError("回测范围无效。")
            return _study((dm.config_path, dm.data_dir), dm.fingerprint(), freq, years)
        if action == "log":
            return sync_log(dm)
        if action in ("discover", "probe", "favorite", "workspaceVersion"):
            return self._work(dm, action, args)
        if action == "sync":
            self.jobs.start(dm, "sync")
            return self.jobs.snapshot()["jobs"]["sync"]
        if action == "premium":
            self.jobs.start(dm, "quotes")
            return self.jobs.snapshot()["jobs"]["quotes"]
        if action in ("groups", "enlist", "configure", "remove", "save", "preview", "strategySettings"):
            with self.lock:
                dm = self.maker()
                expected = {"groups": dm.watch_revision, "save": dm.ledger_revision}.get(action, dm.config_revision)
                if action != "preview" and (not expected or args.get("revision") != expected):
                    raise ValueError("其他窗口已更新记录，请刷新后重试。")
                if action in ("save", "preview"):
                    if not isinstance(args.get("rows"), list) or len(args["rows"]) > len(dm.all_assets):
                        raise ValueError("台账格式无效。")
                    if action == "save" and dm.read_ledger()[1].shape[0] and not args["rows"] and not args.get("confirmEmpty"):
                        raise ValueError("请先确认清空台账。")
                result = self._work(dm, action, args)
                if action == "preview":
                    result["preview"].pop("table", None)
                    return result["preview"]
                return {"notice": result.get("notice", "已保存")}
        raise ValueError("不支持的操作。")
