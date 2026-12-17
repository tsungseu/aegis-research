"""仅接收行情的富途 OpenD 会话。所有富途网络调用由一个后台线程串行管理。"""
from __future__ import annotations

import copy
import os
import re
import socket
import threading
import time
from collections import defaultdict, deque
from contextlib import suppress
from datetime import datetime, timedelta
from zoneinfo import ZoneInfo
from typing import Any

from .intraday import INTERVALS, candle, number
from .markets import canonical, market_of

CHANNELS = ("QUOTE", "RT_DATA", "ORDER_BOOK", "TICKER")
TICK_LIMIT = 250
LINE_LIMIT = 560
LABELS = {"QUOTE": "报价", "RT_DATA": "分时", "ORDER_BOOK": "买卖盘", "TICKER": "逐笔"}
_STAMP = re.compile(r"^\d{4}-\d{2}-\d{2}[ T]\d\d:\d\d:\d\d(?:\.\d+)?$")


def futu_code(symbol: str) -> str | None:
    code = canonical(symbol)
    venue = market_of(code)
    if venue == "HK":
        return f"HK.{int(code.split('.')[0]):05d}"
    if venue == "CN":
        ident, exch = code.split(".")
        return f"{exch}.{ident}"
    if venue == "US":
        return "US." + code
    return None


def selected(symbols: list[str], focus: str, interval: int) -> dict:
    if type(interval) is not int or interval not in INTERVALS:
        raise ValueError("分钟周期无效。")
    if len(set(symbols) | ({focus} if focus else set())) > 24 or len(symbols) > 24:
        raise ValueError("每次最多订阅 24 只自选。")
    codes = {canonical(s): futu_code(s) for s in symbols}
    if focus:
        focus = canonical(focus)
        codes[focus] = futu_code(focus)
    wanted = {(code, "QUOTE") for code in codes.values() if code}
    if focus and codes.get(focus):
        wanted.update((codes[focus], t) for t in (*CHANNELS[1:], f"K_{interval}M"))
    return {"codes": codes, "focus": focus, "interval": interval, "wanted": wanted}


def _stamp(value: Any, day=None) -> str:
    value = str(value or "").strip()
    if day and re.match(r"^\d\d:\d\d:", value):
        value = str(day)[:10] + " " + value
    if not _STAMP.fullmatch(value) or value.startswith(("1970-", "0000-")):
        return ""
    return value.replace("T", " ")


def _records(data) -> list[dict]:
    if isinstance(data, dict):
        return [data]
    if isinstance(data, (tuple, list)):
        return data
    return data.to_dict("records") if hasattr(data, "to_dict") else []


def _error_kind(reason) -> str:
    # 错误可能包含账号等内容，仅返回经过归类的短消息。
    text = str(reason).lower()
    if any(k in text for k in ("permission", "access denied", "authority", "权限", "行情卡", "授权", "level")):
        return "当前行情权限不足"
    if any(k in text for k in ("quota", "limit", "额度", "频率", "频繁", "配额", "上限")):
        return "订阅额度或频率受限"
    if any(k in text for k in ("login", "登录", "登陆", "未连接", "disconnect")):
        return "请检查 OpenD 登录状态"
    if any(k in text for k in ("unsupported", "不支持", "invalid code", "不存在")):
        return "此标的不支持该行情"
    return "行情源暂未返回数据"


def _quote(row: dict) -> dict | None:
    last = number(row.get("last_price"))
    if not last or last <= 0:
        return None
    prev = number(row.get("prev_close_price"))
    return {"time": _stamp(row.get("data_time"), row.get("data_date")),
            "last": last, "prev": prev, "delta": last / prev - 1 if prev and prev > 0 else None,
            "open": number(row.get("open_price")), "high": number(row.get("high_price")),
            "low": number(row.get("low_price")), "vol": number(row.get("volume")),
            "turnover": number(row.get("turnover")), "suspended": bool(row.get("suspension", False)),
            "state": str(row.get("sec_status", row.get("stock_status", "")))[:24]}


def _ladder(values, reverse=False) -> list:
    output = []
    for entry in values or ():
        if not isinstance(entry, (tuple, list)) or len(entry) < 2:
            continue
        p, v = number(entry[0]), number(entry[1])
        if not p or p < 0 or not v or v < 0:
            continue
        output.append([p, v, number(entry[2]) if len(entry) > 2 else None])
    return sorted(output, key=lambda a: a[0], reverse=reverse)[:5]


class Tape:
    """按证券、通道合并首包与推送。逐笔序号始终以字符串传给 JS。"""
    def __init__(self):
        self.data = {}
        self.versions = {}
        self.revision = 0

    def put(self, key, value):
        self.revision += 1
        self.versions[key] = self.revision
        self.data[key] = value

    def drop(self, key):
        self.data.pop(key, None)
        self.versions.pop(key, None)

    def ingest(self, channel: str, data, allowed: set, initial=False) -> set:
        grouped = defaultdict(list)
        changed = set()
        for row in _records(data):
            code = row.get("code")
            actual = row.get("k_type") if channel == "KL" else channel
            if (code, actual) in allowed:
                grouped[(code, actual)].append(row)
        for key, rows in grouped.items():
            kind = key[1]
            row, old = rows[-1], self.data.get(key)
            if kind == "QUOTE":
                quote = _quote(row)
                if not quote or old and (quote["time"] < old["time"] or
                                         initial and quote["time"] == old["time"]):
                    continue
                new = quote
            elif kind == "ORDER_BOOK":
                prior = old or {}
                new = {}
                for k, field in (("bid", "Bid"), ("ask", "Ask")):
                    stamp = _stamp(row.get("svr_recv_time_" + k))
                    before = prior.get(k + "At", "")
                    # 两侧的更新时间独立。查询首包与推送交叉时不能让旧首包覆盖新档位。
                    stale = stamp and before and stamp < before
                    keep = field not in row or stale or (initial and old and (not stamp or stamp <= before))
                    new[k + "s"] = prior.get(k + "s", []) if keep else _ladder(row[field], k == "bid")
                    new[k + "At"] = before if keep else stamp or before
                if not old and not (new["asks"] or new["bids"]):
                    continue
            elif kind == "TICKER":
                # 仅用同一交易日的序号去重。无序号时保留同一批中重复发生的相同价量。
                merged = {(v[0][:10], v[4]): v for v in old or []}
                for idx, item in enumerate(rows):
                    stamp = _stamp(item.get("time"))
                    price, vol = number(item.get("price")), number(item.get("volume"))
                    if not stamp or not price or price <= 0 or not vol or vol <= 0:
                        continue
                    seq = str(item.get("sequence") or "")
                    if not seq.isdigit() or seq == "0":
                        seq = f"{stamp}/{price}/{vol}/{idx}"
                    direction = str(item.get("ticker_direction", "")).upper()
                    direction = direction if direction in ("BUY", "SELL") else "NEUTRAL"
                    if not initial or (stamp[:10], seq) not in merged:
                        merged[(stamp[:10], seq)] = [stamp, price, vol, direction, seq, str(item.get("type", ""))[:22]]
                new = sorted(merged.values(), key=lambda v: (v[0], int(v[4]) if v[4].isdigit() else -1),
                             reverse=True)[:TICK_LIMIT]
                if not new:
                    continue
                new = [v for v in new if v[0][:10] == new[0][0][:10]]
            else:
                points = {v[0]: v for v in old or []}
                for item in rows:
                    if kind == "RT_DATA":
                        stamp = _stamp(item.get("time"))
                        price = number(item.get("cur_price"))
                        if not stamp or item.get("is_blank") or not price or price <= 0:
                            continue
                        avg = number(item.get("avg_price"))
                        bar = [stamp, price, avg if avg and avg > 0 else None, number(item.get("volume"), 0),
                               number(item.get("last_close"))]
                    else:
                        stamp = _stamp(item.get("time_key"))
                        if not stamp:
                            continue
                        bar = candle(stamp, *(item.get(k) for k in ("open", "high", "low", "close", "volume")))
                    if bar and (not initial or stamp not in points):
                        points[stamp] = bar
                if not points:
                    continue
                new = sorted(points.values(), key=lambda v: v[0])[-LINE_LIMIT:]
                if kind == "RT_DATA":
                    new = [v for v in new if v[0][:10] == new[-1][0][:10]]
            if new != old:
                self.put(key, new)
                changed.add(key)
        return changed


def _connect(port: int):
    # 在 SDK 初始化前快速检测本机网关。未安装 OpenD 时主界面仍然可用。
    with socket.create_connection(("127.0.0.1", port), timeout=.8):
        pass
    import futu
    ctx = futu.OpenQuoteContext(host="127.0.0.1", port=port)
    return futu, ctx


def _handler(base, channel: str, accept):
    class Callback(base):
        def on_recv_rsp(self, rsp_pb):
            ret, data = super().on_recv_rsp(rsp_pb)
            if ret == 0:
                accept(channel, data)
            return ret, data
    return Callback()


class OpenDFeed:
    """每个网关进程维护一个行情连接，各窗口只收到自己请求的标的。"""
    def __init__(self, port: int | None = None, connector=_connect, clock=time.monotonic, *, capture=False):
        self.port = port if port is not None else int(os.getenv("AEGIS_OPEND_PORT", "11111"))
        if not 1 <= self.port <= 65535:
            raise ValueError("OpenD 端口无效。")
        self.connector, self.clock = connector, clock
        self.lock = threading.RLock()
        self.wake = threading.Event()
        self.stopping = False
        self.worker = self.ctx = self.sdk = None
        self.epoch = self.version = 0
        self.state = "offline"
        self.detail = "OpenD 未连接"
        self.clients, self.active, self.problems = {}, {}, {}
        self.tape = Tape()
        self.pending = set()
        self.attempts = deque()
        self.next_check = self.retry = 0
        # Only the elected paper worker needs ordered intraday price events. The
        # display feed remains a coalesced snapshot for its existing clients.
        self.capture = capture
        self.arrived = threading.Event()
        self.events = deque(maxlen=4096)
        self.overflow = False
        self.markets, self.rights = {}, {}
        self.checked = self.rights_checked = None
        self.calendars, self.calendar_retry = {}, {}

    def _capture(self, data, initial=False):
        if not self.capture:
            return
        for row in _records(data):
            code = row.get("code")
            key = (code, "QUOTE")
            if key not in self.active and key not in self.pending:
                continue
            if len(self.events) == self.events.maxlen:
                self.overflow = True
            q = _quote(row)
            # Invalid, halted and blank updates invalidate a previously good mark.
            self.events.append((code, q or {}, initial))
        self.arrived.set()

    def drain(self):
        """A read-only, bounded stream. Never expose the OpenD user profile."""
        with self.lock:
            self.arrived.clear()
            good = (self.state == "connected" and self.checked is not None
                    and self.clock() - self.checked < 10)
            detail = self.detail if self.state != "connected" or good else "OpenD 心跳中断"
            if self.overflow:
                good, detail = False, "行情积压，等待新报价"
            selected = {code for code, kind in self.active if kind == "QUOTE"}
            pending = [e for e in self.events if e[0] in selected] if good else []
            self.events.clear()
            self.overflow = False
            return dict(connected=good, message=detail, generation=self.epoch,
                        calendars=dict(self.calendars),
                        quotes=pending, markets=dict(self.markets), rights=dict(self.rights),
                        issues={c: v[0] for (c,k),v in self.problems.items() if k == "QUOTE"})

    def watch(self, client: str, selection: dict, *, background=True):
        with self.lock:
            self.clients[client] = selection
            if background and (not self.worker or not self.worker.is_alive()):
                self.worker = threading.Thread(target=self._loop, name="aegis-opend", daemon=True)
                self.worker.start()
            self.wake.set()

    def release(self, client: str):
        with self.lock:
            self.clients.pop(client, None)
            self.wake.set()

    def _status(self, state, detail):
        with self.lock:
            if (state, detail) != (self.state, self.detail):
                self.state, self.detail = state, detail
                self.version += 1

    def status(self):
        with self.lock:
            return {"state": self.state, "detail": self.detail, "port": self.port,
                    "source": "富途 OpenD", "connected": self.state == "connected"}

    def snapshot(self, client: str, previous=None):
        with self.lock:
            spec = self.clients.get(client)
            if spec is None:
                return None
            identifier = (self.epoch, self.version, tuple(sorted(
                (k, self.tape.versions.get(k, 0)) for k in spec["wanted"])))
            if identifier == previous:
                return None
            reply = self.status()
            focus, interval = spec["focus"], spec["interval"]
            code = spec["codes"].get(focus)
            reply.update(symbol=focus, code=code, interval=interval, quotes={}, issues={},
                         book=None, points=[], bars=[], ticks=[])
            if focus and not code:
                reply.update(state="unsupported", detail="当前市场未接入富途行情", connected=False)
            if reply["connected"]:
                rows = self.tape.data
                for sym, cid in spec["codes"].items():
                    if (cid, "QUOTE") in rows:
                        reply["quotes"][sym] = rows[(cid, "QUOTE")]
                if code:
                    asof = reply["quotes"].get(focus, {}).get("time", "")[:10]
                    for key, t in (("book", "ORDER_BOOK"), ("points", "RT_DATA"),
                                   ("bars", f"K_{interval}M"), ("ticks", "TICKER")):
                        if (code, t) in rows:
                            value = rows[(code, t)]
                            if asof and key in ("points", "ticks") and value and value[0][0][:10] < asof:
                                continue
                            if asof and key == "book":
                                value = value.copy()
                                for side in ("bid", "ask"):
                                    stamp = value.get(side + "At", "")
                                    if stamp and stamp[:10] < asof:
                                        value[side + "s"] = []
                                        value[side + "At"] = ""
                            reply[key] = value
                    reply["issues"] = {kind: self.problems[(cid, kind)][0] for cid, kind in spec["wanted"]
                                       if (cid, kind) in self.problems and cid == code}
                elif any(k in self.problems for k in spec["wanted"]):
                    reply["detail"] = "部分报价不可用，请检查行情权限"
            return identifier, copy.deepcopy(reply)

    def _disconnect(self, state="offline", detail="OpenD 未连接"):
        with self.lock:
            ctx, self.ctx = self.ctx, None
            self.epoch += 1
            self.active.clear()
            self.pending.clear()
            self.problems.clear()
            self.events.clear()
            self.overflow = False
            self.checked = self.rights_checked = None
            self.markets, self.rights = {}, {}
            self.calendars.clear()
            self.calendar_retry.clear()
            self.arrived.set()
            self.tape = Tape()
            self._status(state, detail)
        if ctx:
            with suppress(Exception):
                ctx.close()

    def _attach(self):
        if self.ctx is None:
            self._status("connecting", "正在连接本机 OpenD")
            sdk, ctx = self.connector(self.port)
            self.sdk, self.ctx = sdk, ctx
            epoch = self.epoch

            def receive(channel, data):
                with self.lock:
                    if epoch != self.epoch or ctx is not self.ctx:
                        return
                    try:
                        keys = self.tape.ingest(channel, data, set(self.active) | self.pending)
                        if channel == "QUOTE":
                            self._capture(data)
                    except (KeyError, TypeError, ValueError, OverflowError):
                        return
                    for key in keys:
                        if self.problems.pop(key, None):
                            self.version += 1

            for name, base in (("QUOTE", sdk.StockQuoteHandlerBase), ("RT_DATA", sdk.RTDataHandlerBase),
                               ("KL", sdk.CurKlineHandlerBase), ("ORDER_BOOK", sdk.OrderBookHandlerBase),
                               ("TICKER", sdk.TickerHandlerBase)):
                ctx.set_handler(_handler(base, name, receive))
        ret, state = self.ctx.get_global_state()
        if ret != self.sdk.RET_OK or not isinstance(state, dict):
            raise ConnectionError()
        if not state.get("qot_logined"):
            self._disconnect("login", "OpenD 行情未登录")
            self.retry = self.clock() + 8
            return False
        if self.capture:
            update = self.rights_checked is None or self.clock() - self.rights_checked >= 45
            if update:
                # Request the rights bit only. Account data and trade contexts are never used.
                rights = {}
                try:
                    ret, info = self.ctx.get_user_info([self.sdk.UserInfoField.QOTRIGHT])
                    if ret == self.sdk.RET_OK and isinstance(info, dict):
                        rights = {key.upper(): info.get(key+"_qot_right", "N/A") for key in ("us","hk","cn")}
                except (AttributeError, ValueError, TypeError):
                    pass
            with self.lock:
                self.markets = {m.upper(): state.get("market_"+m, "NONE") for m in ("us","hk","sh","sz")}
                self.checked = self.clock()
                if update:
                    self.rights, self.rights_checked = rights, self.checked
                self.arrived.set()
        self.next_check = self.clock() + (4 if self.capture else 8)
        self._status("connected", "OpenD 已连接")
        return True

    def _calendar(self):
        """Cache completed-day coverage, never infer an open market from the calendar."""
        with self.lock:
            wanted=self.clients.get("paper-live",{}).get("calendars",())
        if not wanted or not hasattr(self.ctx,"request_trading_days"):
            return
        day=datetime.now(ZoneInfo("Asia/Shanghai")).date()
        for market in wanted:
            old=self.calendars.get(market)
            if (old and old[0]==day.isoformat()) or self.calendar_retry.get(market,0)>self.clock():
                continue
            self.calendar_retry[market]=self.clock()+900
            try:
                ret, data=self.ctx.request_trading_days(market=getattr(self.sdk.TradeDateMarket,market),
                         start=(day-timedelta(days=18)).isoformat(),end=day.isoformat())
                if ret==self.sdk.RET_OK and isinstance(data,list) and data:
                    days=tuple(sorted({datetime.strptime(d["time"],"%Y-%m-%d").date().isoformat() for d in data}))
                    with self.lock:
                        self.calendars[market]=(day.isoformat(),days)
                        self.arrived.set()
            except (AttributeError,ValueError,KeyError,TypeError,ConnectionError,TimeoutError,OSError):
                # The worker still enforces a strict weekday cutoff and monitors existing positions.
                pass
            break

    def _initial(self, code, channel):
        ctx, sdk = self.ctx, self.sdk
        if channel == "QUOTE":
            return ctx.get_stock_quote([code])
        if channel == "ORDER_BOOK":
            ret, data = ctx.get_order_book(code, num=5)
            if ret != sdk.RET_OK:
                return ctx.get_order_book(code, num=1)
            return ret, data
        if channel == "RT_DATA":
            return ctx.get_rt_data(code)
        if channel == "TICKER":
            return ctx.get_rt_ticker(code, num=TICK_LIMIT)
        return ctx.get_cur_kline(code, 300, ktype=getattr(sdk.KLType, channel), autype=sdk.AuType.QFQ)

    def _report(self, keys, message):
        with self.lock:
            for key in keys:
                if key not in self.tape.data:
                    self.problems[key] = (_error_kind(message), self.clock() + 65)
            self.version += 1

    def _subscribe(self, codes: list, channel: str):
        sdk, ctx = self.sdk, self.ctx
        keys = [(code, channel) for code in codes]
        with self.lock:
            self.pending.update(keys)
        try:
            kind = getattr(sdk.SubType, channel)
            ret, reason = ctx.subscribe(codes, [kind], is_first_push=True, subscribe_push=True)
            if ret != sdk.RET_OK:
                self._report(keys, reason)
                return
            with self.lock:
                for key in keys:
                    self.active[key] = self.clock()
                    self.problems.pop(key, None)
                self.version += 1
            if channel == "QUOTE":
                ret, data = ctx.get_stock_quote(codes)
            else:
                ret, data = self._initial(codes[0], channel)
            if ret == sdk.RET_OK:
                with self.lock:
                    self.tape.ingest(channel, data, set(self.active), initial=True)
                    if channel == "QUOTE":
                        self._capture(data, initial=True)
            else:
                self._report(keys, data)
        except (ValueError, KeyError, TypeError, AttributeError, IndexError) as exc:
            self._report(keys, exc)
        finally:
            with self.lock:
                self.pending.difference_update(keys)

    def _desired(self):
        with self.lock:
            return set().union(*(s["wanted"] for s in self.clients.values()))

    def _room(self):
        now = self.clock()
        while self.attempts and now - self.attempts[0] > 30:
            self.attempts.popleft()
        if len(self.attempts) >= 24:
            return False
        self.attempts.append(now)
        return True

    def step(self):
        wanted = self._desired()
        now = self.clock()
        with self.lock:
            probe = any(s.get("probe") for s in self.clients.values())
        if not wanted and not probe:
            if self.ctx is not None:
                self._disconnect()
            return
        if now < self.retry:
            return
        if (self.ctx is None or now >= self.next_check) and not self._attach():
            return
        # OpenD 订阅至少一分钟后才能反订阅，短时间切回同标的可直接复用。
        for key, subscribed in list(self.active.items()):
            if key not in wanted and now - subscribed >= 61:
                if not self._room():
                    return
                code, kind = key
                ret, _ = self.ctx.unsubscribe([code], [getattr(self.sdk.SubType, kind)])
                with self.lock:
                    if ret == self.sdk.RET_OK:
                        self.active.pop(key, None)
                        self.problems.pop(key, None)
                        self.tape.drop(key)
                    else:
                        self.active[key] = now - 40
        batches = defaultdict(list)
        with self.lock:
            for code, kind in sorted(wanted):
                key = (code, kind)
                if key in self.active or self.problems.get(key, (None, 0))[1] > now:
                    continue
                # 不同市场的权限独立，不能让一地受限的报价阻断其他市场。
                group = code.split(".")[0] if kind == "QUOTE" else code
                batches[(kind, group)].append(code)
        for (channel, _), codes in sorted(batches.items(), key=lambda x: x[0][0] != "QUOTE"):
            current = self._desired()
            codes = [s for s in codes if (s, channel) in current]
            if codes:
                if not self._room():
                    return
                self._subscribe(codes, channel)
        if self.capture:
            self._calendar()

    def tick(self):
        try:
            self.step()
        except (ModuleNotFoundError, ImportError):
            self._disconnect("sdk", "富途 SDK 未安装或版本不兼容")
            self.retry = self.clock() + 30
        except (ConnectionError, TimeoutError, OSError):
            self._disconnect("offline", "OpenD 未连接")
            self.retry = self.clock() + 10
        except Exception:
            self._disconnect("error", "行情连接中断，请检查 OpenD 的端口及版本")
            self.retry = self.clock() + 12

    def _loop(self):
        while not self.stopping:
            self.wake.clear()
            self.tick()
            self.wake.wait(1)
        self._disconnect()

    def close(self):
        self.stopping = True
        self.wake.set()
        if self.worker:
            self.worker.join(timeout=3)
        else:
            self._disconnect()

