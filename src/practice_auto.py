"""Opt-in, daily or intraday execution for the shared $1,000 paper account only.

No broker interface, scheduler installation or separate wallet. Both local servers
can run the service. SQLite ownership is released during I/O and verified again
in the same transaction that saves the fills and the processed session.
"""
from __future__ import annotations

import datetime as dt
import logging
import threading
import time
from types import SimpleNamespace
from uuid import uuid4

import numpy as np
import pandas as pd

from . import practice_sync as sync
from .practice import (TZ, assert_keys, commit_batch, fingerprint, observe, plan, save,
                       set_selection, stamp, valuation)
from .practice_quotes import FUNDS, GROUPS, NY, PracticeQuotes, fetch_us
from .practice_strategy import MODES, guard

INTERVALS = (1, 5, 20)
MINUTES = (5, 15, 30)
DEFAULT_PROTECTION = {"takeBps":800, "stopBps":300, "trailBps":0}
LEASE = 900
RETRY = 900
KEY = "auto"
LOG = logging.getLogger(__name__)


def _state(db):
    return sync.read(db, KEY, {"enabled": False, "mode": "", "interval": 5,
                               "phase": "off", "message": "未开启自动交易",
                               "lastDay": "", "rebalanceDay": "", "history": [],
                               "operator": "", "updated": "", "epoch": 0})


def enabled(db):
    return _state(db)["enabled"] is True


def is_live(a):
    return a["enabled"] is True and a.get("execution") == "live"


def status(db):
    a = _state(db)
    public = {k: a.get(k) for k in ("enabled", "mode", "interval", "phase", "message",
              "lastDay", "rebalanceDay", "operator", "updated", "remaining", "history")}
    public["title"] = a.get("title") or MODES.get(a["mode"], "")
    public.update(policy=a.get("policy","manual_first"),epoch=a.get("epoch",0),choice=a.get("choice"),
                  strategyId=a.get("strategyId",a["mode"]),version=a.get("version",0),poolId=a.get("poolId"))
    public.update(execution=a.get("execution","close"), protection=a.get("protection",DEFAULT_PROTECTION),
                  minutes=a.get("minutes",15))
    if is_live(a):
        from .practice_live import public_status
        public.update(public_status(db,a))
    if a.get("retry", 0) > time.time():
        public["retryAt"] = dt.datetime.fromtimestamp(a["retry"], TZ).isoformat(timespec="seconds")
    if a.get("owner") and a["until"] <= time.time():
        public.update(phase="waiting", message="上次检查中断，服务将自动重试")
    return public


def _event(a, label, message, *, day="", buys=0, sells=0, origin="自动交易", notes=()):
    entry = dict(time=stamp(), label=label, message=message, day=day, origin=origin,
                 buys=buys, sells=sells, mode=a["mode"], title=MODES[a["mode"]],
                 notes=list(notes)[:8])
    recent = a["history"]
    if label == "暂缓执行" and recent and recent[0]["label"] == label and recent[0]["message"] == message:
        recent = recent[1:]
    a["history"] = [entry, *recent[:11]]
    a.update(message=message, updated=entry["time"])


def _settings(dm, mode):
    fields = ["strategy"] + (["universe", "defensive_asset"] if mode == "global" else [])
    return fingerprint({k: dm.cfg[k] for k in fields})


def configure(dm, quotes, args, origin, premiums=None):
    """Require a fresh snapshot and an explicit whole-account grant only for ON.
    OFF can interrupt work even when prices, strategy, or a client's snapshot are stale.
    """
    if not isinstance(args, dict) or type(args.get("enabled")) is not bool:
        raise ValueError("请明确选择开启或关闭自动交易")
    on = args["enabled"]
    live = on and args.get("execution") == "live"
    fields = "enabled mode interval scope version"
    if live:
        fields += " execution takeBps stopBps trailBps"
    assert_keys(args, fields if on else "enabled")
    if live:
        tp, sl, tr = (args[k] for k in DEFAULT_PROTECTION)
        if (any(type(x) is not int for x in (tp,sl,tr)) or not 10<=tp<=50000
                or not 10<=sl<=9500 or not (tr==0 or 10<=tr<=9500)):
            raise ValueError("请核对止盈、止损及移动止损比例")
    with sync.store(dm) as db:
        account = sync.account(db)
        if not account:
            raise ValueError("请先开通模拟账户")
        a = _state(db)
        if on:
            mode, interval = args["mode"], args["interval"]
            if (not isinstance(mode, str) or mode not in MODES or type(interval) is not int
                    or interval not in (MINUTES if live else INTERVALS) or args["scope"] != "all"):
                raise ValueError("请确认策略、调仓周期及全账户自动交易授权")
            if a["enabled"]:
                raise ValueError("自动交易已开启，修改前请先关闭")
            pm = sync.premiums(db) if premiums is None else premiums
            if args["version"] != sync.version(dm, account, pm, quotes.source(dm)):
                raise ValueError("账户、策略或行情已更新，请刷新后重新确认开启")
            choice = sync.selection(account)
            set_selection(account, mode, choice["scope"], choice["version"])
            a.update(mode=mode, phase="ready", rebalanceDay="", remaining=None,policy="manual_first",
                     title=MODES[mode],version=0,strategyId=mode,choice=None,poolId=None,
                     execution="live" if live else "close", settings=_settings(dm, mode))
            handled = a.get("lastDay", "") >= eligible_day()
            msg = "本交易日已检查，等待下一收盘" if handled else "等待核对最新收盘行情"
            if live:
                a.update(minutes=interval, protection={k:args[k] for k in DEFAULT_PROTECTION})
                _event(a, "开启盘中交易", "等待富途 OpenD 实时报价", origin=origin,
                       notes=[MODES[mode], f"每 {interval} 分钟检查调仓，逐次报价检查风险",
                              f"止盈 {tp/100:g}% · 止损 {sl/100:g}% · 移动止损 "+(f"{tr/100:g}%" if tr else "关闭")])
            else:
                a["interval"] = interval
                _event(a, "开启自动交易", msg, origin=origin,
                       notes=[MODES[mode], f"每 {interval} 个交易日调仓，全账户每日风控"])
        elif a["enabled"]:
            from .auto_grants import stop
            return {"auto":stop(db,account,a,origin)["auto"]}
        else:
            return {"auto": status(db)}
        account["autoEpoch"] = account.get("autoEpoch", 0) + 1
        a.update(enabled=on, epoch=account["autoEpoch"], operator=origin, owner="", until=0, retry=0)
        if a.get("execution")=="live" or sync.read(db,"stream") is not None:
            from .practice_live import reset_stream
            reset_stream(db, a)
        save(db, account)
        sync.put(db, KEY, a)
        return {"auto": status(db)}


def eligible_day(now=None):
    """Upper bound only. SPY bars still have to confirm an actual completed US session."""
    now = (now or dt.datetime.now(NY)).astimezone(NY)
    d = now.date()
    if (now.hour, now.minute) < (16, 20):
        d -= dt.timedelta(days=1)
    while d.weekday() >= 5:
        d -= dt.timedelta(days=1)
    return d.isoformat()


class Waiting(ValueError):
    pass


def _due(a, day):
    now = time.time()
    return (a["enabled"] and not is_live(a) and a["lastDay"] < day and a.get("retry", 0) <= now
            and (not a.get("owner") or a.get("until", 0) <= now))


def _acquire(dm, day):
    with sync.store(dm) as db:
        a = _state(db)
        if not _due(a, day) or sync.progress(db)["active"]:
            return None
        account = sync.account(db)
        if not account:
            return None
        doc=None
        if a.get("choice"):
            from .strategy_catalog import resolve
            doc=resolve(db,dm,a["choice"])
        a.update(owner=uuid4().hex, until=time.time()+LEASE, phase="checking",
                 message="正在核对收盘行情和持仓", updated=stamp(), retry=0)
        sync.put(db, KEY, a)
        return dict(owner=a["owner"], epoch=a["epoch"], day=day, mode=a["mode"],
                    settings=a.get("settings"), holdings=list(account["holdings"]),doc=doc)


def _owns(a, job):
    return (a["enabled"] and a["epoch"] == job["epoch"] and a.get("owner") == job["owner"]
            and a["until"] > time.time() and a["lastDay"] < job["day"])


def _current(dm, job):
    with sync.store(dm, writing=False) as db:
        return _owns(_state(db), job)


def _wait(dm, job, message, delay=RETRY):
    with sync.store(dm) as db:
        a = _state(db)
        if _owns(a, job):
            a.update(owner="", until=0, retry=time.time()+delay, phase="waiting")
            _event(a, "暂缓执行", message[:140], day=job["day"])
            sync.put(db, KEY, a)
        return status(db)


def _check_us(frame, day, mode, options,doc=None):
    dates = frame.date
    if dates.empty or dates.max() > pd.Timestamp(day):
        raise Waiting("日线含未结束的交易日，暂停本批次")
    today = set(frame.loc[dates == pd.Timestamp(day), "symbol"])
    if "SPY" not in today:
        raise Waiting("尚无该日的美股收盘确认，休市或数据延迟时不下单")
    required = {"SPY"}
    if doc:
        from .market_clock import market
        from .strategy_model import warmup
        members=set(doc["pool"]["members"])
        needed={s for s in members if market(s)=="US" and not (mode in ("etf","global") and s in GROUPS)
                and not (mode=="stocks" and s in FUNDS)}
        if needed-today:
            raise Waiting(sorted(needed-today)[0]+" 缺少对应收盘价，等待更新")
        sizes=frame[frame.symbol.isin(needed)].groupby("symbol").size()
        for s,n in sizes.items():
            if n<warmup(doc["rules"],"stock" if s in GROUPS else "etf"):
                raise Waiting(s+" 预热窗口不足，等待更新")
        required.update(needed)
    if mode in ("stocks", "mixed"):
        required.update(GROUPS)
    if mode in ("etf", "mixed"):
        required.update(FUNDS)
    bars = frame[frame.symbol.isin(today.intersection(required))]
    x = bars[["close", "high", "low", "adj", "volume", "split"]].to_numpy(dtype=float)
    if (not np.isfinite(x).all() or (x <= 0).any()
            or bars.duplicated(["symbol", "date"]).any()):
        raise Waiting("日线存在重复或无效价格，等待更新")
    # A one-row download may count as today's close, but cannot supply momentum
    # or a stop. Never interpret missing lookbacks as an all-cash signal.
    sizes = bars.groupby("symbol",sort=False).size()
    if doc:
        return
    if mode in ("stocks", "mixed"):
        stocks = sizes[sizes.index.isin(GROUPS)]
        if len(stocks) < 125 or stocks.min() < 61:
            raise Waiting("个股同日行情不足 125 只或历史窗口不足，等待更新")
    if mode in ("etf", "mixed"):
        funds = sizes[sizes.index.isin(FUNDS)]
        n = max(20, *(options[k] for k in ("atr_window","momentum_window","ma_window","vol_window")))
        if len(funds) < max(3, int(.9*len(FUNDS))) or funds.min() < n+2:
            raise Waiting("同日 ETF 行情或指标窗口不足，等待更新")


def _local_symbols(dm, job):
    if job.get("doc"):
        chosen=set(job["doc"]["pool"]["members"] if job["mode"]=="global" else [])|set(job["holdings"])
        return [x for x in dm.all_assets if x["symbol"] in chosen and x["market"]!="US"]
    universe = dm.cfg["universe"] + [dm.cfg["defensive_asset"]]
    return [a for a in dm.all_assets if (job["mode"] == "global" and a in universe)
            or (a["symbol"] in job["holdings"] and a["market"] != "US")]


def _check_local(dm, job, rates):
    """Avoid trading one venue with another venue's stale/forward-filled close."""
    from .practice_quotes import _price_file
    day = pd.Timestamp(job["day"])
    for asset in _local_symbols(dm, job):
        s = asset["symbol"]
        p = dm._parquet_path(s)
        if not p.is_file() or pd.Timestamp(_price_file(p).date.max()) != day:
            raise Waiting(s+" 本地日线与信号日不一致，等待市场同步")
        data = _price_file(p)
        if job["mode"] == "global" and asset in dm.cfg["universe"]:
            n = max(20, *(dm.cfg["strategy"][k] for k in ("atr_window","momentum_window","ma_window","vol_window")))
            if data.date.nunique() < n+2:
                raise Waiting(s+" 本地日线窗口不足，等待更新")
        x = data[["close","high","low"]].tail(1).to_numpy(dtype=float)
        if not np.isfinite(x).all() or (x <= 0).any():
            raise Waiting(s+" 本地日线异常，等待更新")
        for ccy in ("USD", asset["currency"]):
            if ccy == "CNY":
                continue
            if ccy not in rates or day not in rates[ccy].index:
                raise Waiting(ccy+" 当日汇率缺失，等待同步")


def _prepare(dm, quotes, job, refresh):
    """All network activity is outside the account transaction."""
    if _settings(dm, job["mode"]) != job["settings"]:
        raise Waiting("策略参数或轮动池已变化，请关闭后重新确认开启")
    if not refresh:
        return
    marks, frame, rates = quotes.book(dm)
    try:
        _check_us(frame, job["day"], job["mode"], dm.cfg["strategy"],job.get("doc"))
        if any(s not in marks or (marks[s]["market"] == "US" and marks[s]["day"] < job["day"])
               for s in job["holdings"]):
            raise Waiting("持仓行情待更新")
    except Waiting:
        # A single reference request on holidays or delayed closes avoids hammering the entire pool.
        try:
            probe = fetch_us("SPY")
            if probe.date.max() != pd.Timestamp(job["day"]):
                raise Waiting("尚未确认新的美股收盘，休市或数据延迟时不下单")
        except Waiting:
            raise
        except Exception:
            raise Waiting("暂时无法确认最新美股收盘，已保留持仓") from None
        if not _current(dm, job):
            return
        quotes.start(dm)
        while quotes.info(dm)["active"]:
            if not _current(dm, job):
                return
            time.sleep(.8)
        _, frame, rates = quotes.book(dm)
        _check_us(frame, job["day"], job["mode"], dm.cfg["strategy"],job.get("doc"))
    if not _local_symbols(dm, job) or not _current(dm, job):
        return
    try:
        _check_local(dm, job, rates)
    except Waiting:
        dm.update_all_data()
    if job["mode"] == "global" and _current(dm, job):
        with sync.store(dm, writing=False) as db:
            pm = sync.premiums(db)
        if any(a.get("check_premium") and a["symbol"] not in pm for a in dm.cfg["universe"]):
            latest = dm.get_live_qdii_premiums()
            if _current(dm, job):
                sync.publish_premiums(dm, latest)


def _schedule(a, account, marks, frame, dm):
    dates = sorted({d.date().isoformat() for d in frame.loc[frame.symbol == "SPY", "date"]})
    elapsed = sum(day > a["rebalanceDay"] for day in dates)
    left = max(0, a["interval"] - elapsed)
    if not a["rebalanceDay"] or not left:
        return True, a["interval"]
    # Expiry of a liquidation pause is allowed to reopen even between rotations.
    nav, _ = valuation(account, marks)
    for asset in (["stocks", "etf"] if a["mode"] == "mixed" else [a["mode"]]):
        tier, _, changed, _ = guard(account, dates, nav, asset, dm.cfg["strategy"])
        if changed and tier == 0:
            return True, a["interval"]
    return False, left


def _commit(dm, quotes, job, now):
    day = job["day"]
    with sync.store(dm) as db:
        a = _state(db)
        if not _owns(a, job):
            return status(db)
        account = sync.account(db)
        if (not account or account.get("autoEpoch") != a["epoch"]
                or sync.selection(account)["mode"] != a["mode"]):
            raise Waiting("账户或策略发生变化，请重新开启自动交易")
        if sync.progress(db)["active"] or day != eligible_day(now):
            raise Waiting("正在更新收盘行情，等待核对")
        current_key = dm.fingerprint()
        if dm.config_path.stat().st_mtime_ns != job["configTime"]:
            raise Waiting("配置已更新，等待重新核对")
        marks, frame, rates = quotes.book(dm)
        _check_us(frame, day, a["mode"], dm.cfg["strategy"],job.get("doc"))
        _check_local(dm, job, rates)
        for s, holding in account["holdings"].items():
            if s not in marks or marks[s]["day"] != day or holding["quote"]["day"] > day:
                raise Waiting(s+" 持仓报价与信号日期不一致，暂停整批交易")
        observe(db, account, marks, frame, dm.cfg["strategy"])
        rotate, remaining = _schedule(a, account, marks, frame, dm)
        intent = {"mode": a["mode"], "scope": "all"}
        if job.get("doc") or account.get("holds"):
            from .strategy_model import batch
            from .strategy_catalog import resolve
            doc=job.get("doc") or resolve(db,dm,{"template":a["mode"]})
            quote,updated=batch(dm,doc,account,marks,frame,rates,sync.premiums(db),db=db,
                policy=a.get("policy","manual_first"),risk_only=not rotate,slot="close:"+day)
            a["poolId"]=doc["pool"]["poolId"]
            rotate=rotate and not quote["riskOnly"]
        else:
            quote, updated = plan(dm, account, marks, frame, sync.premiums(db), intent, risk_only=not rotate)
        if any(order["day"] != day for order in quote["orders"]):
            raise Waiting("成交日与信号日不一致，暂停整批交易")
        if current_key != dm.fingerprint() or not _owns(a, job):
            raise Waiting("行情或执行状态已变更，等待重新核对")
        label = "策略调仓" if rotate else "日常风控"
        if quote["orders"]:
            commit_batch(db, dm, marks, frame, quote, updated, intent, "自动交易",
                         automatic=dict(signalDay=day, trigger=label, interval=a["interval"],
                                        strategyId=a.get("strategyId",a["mode"]),strategyVersion=a.get("version",0),
                                        epoch=a["epoch"]))
            message = f"买入 {quote['buys']} 笔 · 卖出 {quote['sells']} 笔"
        else:
            # Cooldown and reset transitions must survive even on days with no fills.
            from .decision_log import persist_batch
            persist_batch(db,dm,updated,quote,intent,dict(signalDay=day,trigger=label),marks,frame)
            if account != updated:
                updated["revision"] += 1
                save(db, updated)
            message = "无需调仓" if rotate else "未触发止损或减仓"
        notes = [f"{o['symbol']} {o['label']} {o['qty']:g} 股 · {o['why']}" for o in quote["orders"]]
        notes += [s for s in quote["notes"] if not s.startswith("没有需要执行")]
        _event(a, label, message, day=day, buys=quote["buys"], sells=quote["sells"], notes=notes)
        a.update(lastDay=day, remaining=remaining, phase="done", owner="", until=0, retry=0)
        if rotate:
            a["rebalanceDay"] = day
        sync.put(db, KEY, a)
        return status(db)


def run_once(dm, quotes=None, *, now=None, refresh=True):
    """An idempotent service pass. No client API exposes the clock, data or execution."""
    day = eligible_day(now)
    with sync.store(dm, writing=False) as db:
        if not _due(_state(db), day):
            return status(db)
    job = _acquire(dm, day)
    if not job:
        with sync.store(dm, writing=False) as db:
            return status(db)
    quotes = quotes or PracticeQuotes()
    try:
        job["configTime"] = dm.config_path.stat().st_mtime_ns
        _prepare(dm, quotes, job, refresh)
        return _commit(dm, quotes, job, now)
    except Waiting as exc:
        return _wait(dm, job, str(exc))
    except ValueError as exc:
        LOG.warning("模拟自动交易未执行 · %s", exc)
        return _wait(dm, job, "检查未通过，已保留原账本。"+str(exc)[:90])
    except Exception:
        LOG.exception("模拟自动交易检查失败")
        return _wait(dm, job, "数据或服务暂不可用，整批未成交，稍后自动重试")


class Runner:
    """One daemon per workspace per process. No browser timers place orders."""
    def __init__(self, dm):
        self.directory = dm.data_dir.resolve()
        self.config = dm.config_path.resolve()
        self.owner_id = getattr(dm, "owner_id", None)
        self.stop = threading.Event()
        self.thread = threading.Thread(target=self._loop, name="aegis-paper", daemon=True)
        self.thread.start()

    def _loop(self):
        from .data_manager import DataManager
        from .practice_live import LiveWorker
        ref = SimpleNamespace(data_dir=self.directory, owner_id=self.owner_id)
        ledger = self.directory / "practice/ledger.sqlite3"
        quotes = PracticeQuotes()
        live = LiveWorker(quotes)
        while not self.stop.is_set():
            wait = 2
            try:
                if ledger.is_file():
                    with sync.store(ref, writing=False) as db:
                        cfg = _state(db)
                    if self.owner_id and not cfg.get("enabled"):
                        # Recheck under the registry lock. A concurrent enable either
                        # keeps this worker alive or starts a new one after removal.
                        with _lock:
                            with sync.store(ref, writing=False) as db:
                                if not enabled(db):
                                    if _runners.get(self.directory) is self:
                                        _runners.pop(self.directory, None)
                                    break
                    if is_live(cfg):
                        wait = live.cycle(ref,self.config)
                    else:
                        if live.feed:
                            live.close()
                        if _due(cfg,eligible_day()):
                            current = DataManager(self.config, self.directory)
                            current.owner_id = self.owner_id
                            run_once(current, quotes)
            except Exception:
                LOG.exception("模拟自动交易服务等待重试")
            self.stop.wait(wait)
        live.close()


_runners = {}
_lock = threading.Lock()


def ensure_runner(dm):
    path = dm.data_dir.resolve()
    with _lock:
        runner = _runners.get(path)
        if not runner or not runner.thread.is_alive():
            runner = _runners[path] = Runner(dm)
        return runner
