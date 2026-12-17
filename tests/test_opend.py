"""富途行情接收测试。只使用离线构造的数据，不需要登录或连接任何账户。"""
from datetime import datetime
from importlib import import_module
import math
import unittest
from zoneinfo import ZoneInfo

import pandas as pd

from src.intraday import aggregate, candle, history, parse_history
from src.opend import OpenDFeed, Tape, TICK_LIMIT, futu_code, selected

try:
    import futu as sdk
except ImportError:
    sdk = None


CODE = "US.QQQ"
STAMP = "2026-01-05 10:02:00"
QUOTE = dict(code=CODE, data_date=STAMP[:10], data_time=STAMP[11:], last_price=102,
             prev_close_price=100, high_price=104, low_price=98, open_price=101,
             volume=9200, turnover=938400, suspension=False)
BOOK = {"code": CODE, "Bid": [(101.9, 100, 1, {})], "Ask": [(102.0, 250, 2, {})],
        "svr_recv_time_bid": STAMP, "svr_recv_time_ask": STAMP}
RT = {"code": CODE, "time": STAMP, "cur_price": 102, "avg_price": 101.6,
      "last_close": 100, "volume": 200, "is_blank": False}
TICK = {"code": CODE, "time": STAMP + ".111", "price": 102, "volume": 37,
        "sequence": 920001803845111101, "ticker_direction": "BUY", "type": "AUTO_MATCH"}
BAR = {"code": CODE, "time_key": STAMP, "open": 101.8, "high": 102.3, "low": 101.5,
       "close": 102, "volume": 357, "k_type": "K_1M"}


class MinuteTests(unittest.TestCase):
    def test_codes(self):
        self.assertEqual(futu_code("US.QQQ"), CODE)
        self.assertEqual(futu_code("3033.HK"), "HK.03033")
        self.assertEqual(futu_code("HK.03033"), "HK.03033")
        self.assertEqual(futu_code("510300.SS"), "SH.510300")
        self.assertEqual(futu_code("159915"), "SZ.159915")
        self.assertIsNone(futu_code("1306.T"))
        with self.assertRaises(ValueError):
            futu_code("../../private")

    def test_selection(self):
        self.assertEqual(len(selected(["QQQ", "SPY", "1306.T"], "QQQ", 5)["wanted"]), 6)
        self.assertEqual(selected([], "1306.T", 1)["wanted"], set())
        for size in (1, 3, 5, 15, 30, 60):
            self.assertIn((CODE, f"K_{size}M"), selected([], "QQQ", size)["wanted"])
        for n in (True, 0, 5.0, 9, "5", None):
            with self.assertRaises(ValueError):
                selected([], "QQQ", n)
            with self.assertRaises(ValueError):
                history("QQQ", "USD", n)
        with self.assertRaises(ValueError):
            selected(["QQQ"]*25, "", 1)

    def test_lunch_and_unobserved_minutes(self):
        for v in (None, 0, -1, math.inf, math.nan, "missing", 4):
            self.assertIsNone(candle(STAMP, v, 3, 1, 2, 5))
        rows = [[f"2026-01-05 {t}:00", 1, 3, .5, 2, v]
                for t, v in (("09:30", 1), ("09:32", 2), ("11:29", 3), ("13:00", 5), ("13:01", 7))]
        out = aggregate(rows, "510300.SH", 60)
        self.assertEqual([a[0][11:16] for a in out], ["09:30", "10:30", "13:00"])
        self.assertEqual([a[5] for a in out], [3, 3, 12])
        self.assertEqual(aggregate(rows, "QQQ", 5)[0][1:], [1, 3, .5, 2, 3])
        self.assertEqual(len(rows), 5)

    def test_exchange_dates_and_cutoff(self):
        def unix(t):
            return int(datetime.fromisoformat(t).replace(tzinfo=ZoneInfo("America/New_York")).timestamp())
        ts = ["2026-01-02 15:59", "2026-01-05 08:31", "2026-01-05 09:30", "2026-01-05 09:31",
              "2026-01-05 09:32", "2026-01-05 16:00", "2026-01-06 09:30"]
        raw = {"timestamp": list(map(unix, ts)), "meta": {"symbol": "QQQ", "currency": "USD",
               "exchangeTimezoneName": "America/New_York"}, "indicators": {"quote": [{
                   "open": [2]*7, "high": [4]*7, "low": [1]*7, "close": [2, 1, 2, None, 3, 4, 1], "volume": [100]*7}]}}
        data = parse_history(raw, "QQQ", "USD", "2026-01-05")
        self.assertEqual(len(data["points"]), 2)
        self.assertEqual(data["prev"], 2)
        self.assertEqual(data["points"][-1][2], 2.5)
        self.assertEqual(data["points"][0][0], "2026-01-05 09:30:00")
        for ticker, currency in [("QQQ", "CNY"), ("SPY", "USD")]:
            with self.assertRaises(ValueError):
                parse_history(raw, ticker, currency, "2026-01-05")


class TapeTests(unittest.TestCase):
    def setUp(self):
        self.t = Tape()
        self.wanted = selected([], "QQQ", 1)["wanted"]

    def push(self, kind, rows, initial=False):
        self.t.ingest(kind, rows, self.wanted, initial)
        return self.t.data.get((CODE, "K_1M" if kind == "KL" else kind))

    def test_blank_and_foreign_quotes(self):
        for row in (dict(QUOTE, code="US.SPY"), dict(QUOTE, last_price=None), dict(QUOTE, last_price=0)):
            self.assertIsNone(self.push("QUOTE", row))
        q = self.push("QUOTE", pd.DataFrame([QUOTE]))
        self.assertEqual(q["time"], STAMP)
        self.assertAlmostEqual(q["delta"], .02)
        self.assertEqual(self.push("QUOTE", dict(QUOTE, data_time="09:30:00", last_price=98)), q)
        self.assertEqual(self.push("QUOTE", dict(QUOTE, last_price=99), True), q)

    def test_real_data_and_candles(self):
        self.assertIsNone(self.push("RT_DATA", dict(RT, is_blank=True)))
        self.assertEqual(self.push("RT_DATA", RT), [[STAMP, 102, 101.6, 200, 100]])
        self.push("RT_DATA", dict(RT, time="2026-01-06 09:30:00"))
        self.assertEqual(len(self.push("RT_DATA", RT)), 1)
        self.assertIsNone(self.push("KL", dict(BAR, k_type="K_5M")))
        self.push("KL", BAR)
        self.push("KL", dict(BAR, close=101.9))
        self.assertEqual(self.push("K_1M", BAR, True), [[STAMP, 101.8, 102.3, 101.5, 101.9, 357]])

    def test_book_sort_sparse_and_late(self):
        book = self.push("ORDER_BOOK", dict(BOOK, Bid=[(p, 30, 1) for p in range(100, 107)],
                                          Ask=[(110, 10), (109, 11), (0, 15), (111, None)]))
        self.assertEqual([r[0] for r in book["bids"]], [106, 105, 104, 103, 102])
        self.assertEqual([r[0] for r in book["asks"]], [109, 110])
        self.assertEqual(self.push("ORDER_BOOK", BOOK, True), book)
        self.assertEqual(self.push("ORDER_BOOK", dict(BOOK, svr_recv_time_bid="2026-01-05 10:01:00",
                                                    svr_recv_time_ask="2026-01-05 10:01:00")), book)
        sparse = self.push("ORDER_BOOK", {"code": CODE, "Ask": []})
        self.assertEqual(len(sparse["bids"]), 5)
        self.assertFalse(sparse["asks"])

    def test_ticks_64bit_sequence_and_limit(self):
        rows = self.push("TICKER", [TICK, dict(TICK, sequence=TICK["sequence"]+1), TICK])
        self.assertEqual(len(rows), 2)
        self.assertEqual(rows[0][4], "920001803845111102")
        many = self.push("TICKER", [dict(TICK, sequence=i+1) for i in range(350)])
        self.assertEqual(len(many), TICK_LIMIT)
        tomorrow = self.push("TICKER", dict(TICK, time="2026-01-06 09:30:01"))
        self.assertEqual(len(tomorrow), 1)

    def test_timestamp_version_is_stable_on_duplicate(self):
        self.push("QUOTE", QUOTE)
        rev = self.t.revision
        self.push("QUOTE", QUOTE)
        self.assertEqual(self.t.revision, rev)
        self.t.drop((CODE, "QUOTE"))
        self.assertFalse(self.t.versions)


class OfflineContext:
    """实现 SDK 行情侧的最小测试替身，与产品端网络代码隔离。"""
    def __init__(self):
        self.closed, self.logged = False, True
        self.rejected, self.handlers, self.unsubscribed, self.calls = {}, {}, [], []
        self.depth = 5

    def set_handler(self, cb):
        self.handlers[type(cb).__bases__[0].__name__] = cb

    def get_global_state(self):
        return 0, {"qot_logined": self.logged}

    def subscribe(self, codes, channels, **kwargs):
        self.calls.append((codes, channels))
        error = self.rejected.get(channels[0])
        if error:
            return -1, error
        return 0, None

    def unsubscribe(self, codes, channels):
        self.unsubscribed.append((codes, channels))
        return 0, None

    def get_order_book(self, code, num):
        if num > self.depth:
            return -1, "permission"
        return 0, dict(BOOK, code=code)

    def get_stock_quote(self, codes):
        return 0, pd.DataFrame([dict(QUOTE, code=s) for s in codes])

    def get_rt_data(self, code):
        return 0, pd.DataFrame([dict(RT, code=code)])

    def get_cur_kline(self, code, count, ktype, autype):
        return 0, pd.DataFrame([dict(BAR, code=code, k_type=ktype)])

    def get_rt_ticker(self, code, num):
        return 0, pd.DataFrame([dict(TICK, code=code)])

    def close(self):
        self.closed = True


def push_packet(kind):
    """用 SDK 自带定义序列化再解析，覆盖字段名、时间、市场和枚举的实际转换。"""
    proto = import_module("futu.common.pb.Qot_Update" + kind + "_pb2")
    packet = proto.Response(retType=0)
    payload = packet.s2c
    if kind == "BasicQot":
        rec = payload.basicQotList.add(isSuspended=False, listTime="1999-03-10", priceSpread=.01,
                  updateTime=STAMP, highPrice=104, openPrice=101, lowPrice=98, curPrice=102.1,
                  lastClosePrice=100, volume=12000, turnover=1225200, turnoverRate=0, amplitude=6)
        target = rec
    else:
        target = payload
        if kind == "OrderBook":
            for i in range(6):
                payload.orderBookAskList.add(price=102.11 + i*.01, volume=100+i, orederCount=2)
                payload.orderBookBidList.add(price=102.10 - i*.01, volume=300+i, orederCount=1)
            payload.svrRecvTimeAsk = STAMP
            payload.svrRecvTimeBid = STAMP
        elif kind == "KL":
            payload.klType = 1
            payload.rehabType = 1
            payload.klList.add(time=STAMP, isBlank=False, openPrice=101.5, highPrice=103,
                               lowPrice=101.3, closePrice=102.1, volume=453)
        elif kind == "Ticker":
            payload.tickerList.add(time=STAMP+".639", sequence=2**60+755, dir=1, price=102.1,
                                   volume=164, turnover=16744.4, type=0)
        else:
            payload.rtList.add(time=STAMP, minute=32, isBlank=False, price=102.1,
                               lastClosePrice=100, avgPrice=101.8, volume=871)
    target.security.market = 11
    target.security.code = "QQQ"
    return proto.Response.FromString(packet.SerializeToString())


@unittest.skipUnless(sdk, "Install requirements-mobile.txt to test the Futu adapter")
class OpenDTests(unittest.TestCase):
    def setUp(self):
        self.time = 10
        self.c = OfflineContext()
        self.f = OpenDFeed(clock=lambda: self.time, connector=lambda _: (sdk, self.c))
        self.f.watch("a", selected([], "QQQ", 1), background=False)

    def tearDown(self):
        self.f.close()

    def snapshot(self, who="a"):
        return self.f.snapshot(who)[1]

    def test_initial_and_stale_callback(self):
        self.f.step()
        self.assertEqual(len(self.c.handlers), 5)
        cursor, result = self.f.snapshot("a")
        self.assertEqual(result["quotes"]["QQQ"]["last"], 102)
        self.assertEqual(result["points"][0][2], 101.6)
        self.assertEqual(result["ticks"][0][4], str(TICK["sequence"]))
        self.assertIsNone(self.f.snapshot("a", cursor))
        self.assertEqual(len(result["bars"]), 1)
        cb = self.c.handlers["StockQuoteHandlerBase"]
        self.c.logged = False
        self.time += 9
        self.f.step()
        self.assertTrue(self.c.closed)
        self.assertEqual(self.snapshot()["state"], "login")
        self.assertFalse(self.snapshot()["quotes"])
        cb.on_recv_rsp(push_packet("BasicQot"))
        self.assertFalse(self.f.tape.data)
        self.c = OfflineContext()
        self.time += 10
        self.f.step()
        self.assertTrue(self.snapshot()["connected"])
        cb.on_recv_rsp(push_packet("BasicQot"))
        self.assertEqual(self.snapshot()["quotes"]["QQQ"]["last"], 102)

    def test_five_actual_sdk_decoders(self):
        self.f.step()
        kinds = {"StockQuote": "BasicQot", "RTData": "RT", "OrderBook": "OrderBook",
                 "CurKline": "KL", "Ticker": "Ticker"}
        for name, k in kinds.items():
            handler = self.c.handlers[name+"HandlerBase"]
            ret, _ = handler.on_recv_rsp(push_packet(k))
            self.assertEqual(ret, 0)
        q = self.snapshot()
        self.assertEqual(q["quotes"]["QQQ"]["last"], 102.1)
        self.assertEqual(q["points"][0][:3], [STAMP, 102.1, 101.8])
        self.assertEqual(q["bars"][0][4], 102.1)
        self.assertEqual(q["ticks"][0][4], str(2**60+755))
        self.assertIn(q["ticks"][0][3], ("BUY", "SELL"))
        self.assertEqual(len(q["book"]["asks"]), 5)
        self.assertEqual(q["book"]["bids"][0], [102.1, 300, 1])

    def test_partial_entitlement_and_retry(self):
        self.c.depth = 1
        self.c.rejected = {"TICKER": "permission denied with private details", "RT_DATA": "quota limit"}
        self.f.step()
        s = self.snapshot()
        self.assertEqual(len(s["book"]["bids"]), 1)
        self.assertFalse(s["ticks"])
        self.assertTrue(s["bars"])
        self.assertEqual(s["issues"]["RT_DATA"], "订阅额度或频率受限")
        self.assertEqual(s["issues"]["TICKER"], "当前行情权限不足")
        self.c.rejected.clear()
        self.time += 66
        self.f.step()
        self.assertTrue(self.snapshot()["ticks"])
        self.assertEqual(self.snapshot()["issues"], {})

    def test_switch_period_and_symbol_isolation(self):
        self.f.watch("b", selected(["SPY"], "", 1), background=False)
        self.f.step()
        self.assertEqual(list(self.snapshot("b")["quotes"]), ["SPY"])
        self.assertEqual(list(self.snapshot()["quotes"]), ["QQQ"])
        self.f.watch("a", selected([], "QQQ", 5), background=False)
        self.f.step()
        self.assertEqual(self.snapshot()["interval"], 5)
        self.assertIn((CODE, "K_5M"), self.f.active)
        self.assertEqual(self.c.unsubscribed, [])
        self.time += 62
        self.f.step()
        self.assertEqual(self.c.unsubscribed, [([CODE], ["K_1M"])])
        self.f.release("a")
        self.assertIsNone(self.f.snapshot("a"))
        self.f.release("b")
        self.f.step()
        self.assertTrue(self.c.closed)
        self.assertFalse(self.f.tape.data)

    def test_backend_loss_and_recovery(self):
        self.f.step()
        self.assertTrue(self.snapshot()["connected"])
        def crash():
            raise ConnectionRefusedError("no OpenD")
        self.c.get_global_state = crash
        self.time += 9
        self.f.tick()
        self.assertEqual(self.snapshot()["state"], "offline")
        for k in ("quotes", "points", "ticks", "book", "bars"):
            self.assertFalse(self.snapshot()[k])
        self.c = OfflineContext()
        self.f.tick()
        self.assertFalse(self.snapshot()["connected"])
        self.time += 11
        self.f.tick()
        self.assertTrue(self.snapshot()["connected"])

    def test_unsupported_has_no_futu_quote(self):
        self.f.watch("b", selected([], "1306.T", 1), background=False)
        self.f.step()
        self.assertEqual(self.snapshot("b")["state"], "unsupported")
        self.assertFalse(self.snapshot("b")["connected"])

    def test_session_roll_and_status_probe(self):
        self.f.step()
        self.f.tape.ingest("QUOTE", dict(QUOTE, data_date="2026-01-06"), self.f._desired())
        r = self.snapshot()
        self.assertFalse(r["ticks"])
        self.assertFalse(r["points"])
        self.assertFalse(r["book"]["bids"])
        self.assertFalse(r["book"]["asks"])
        self.f.watch("a", dict(selected([], "", 1), probe=True), background=False)
        self.time += 65
        self.f.step()
        self.assertTrue(self.snapshot()["connected"])
        self.assertFalse(self.snapshot()["quotes"])
        self.assertFalse(self.f.active)


if __name__ == "__main__":
    unittest.main()

