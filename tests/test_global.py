"""无需网络的全球挂牌、行情口径、自选与策略边界回归。"""
from __future__ import annotations

import json
import shutil
import tempfile
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

import numpy as np
import pandas as pd
import requests
import streamlit as st

from src import markets
from src.data_manager import ROOT, DataManager, _asset_record
from src.desk import Workstation, strategy_data
from src.feeds import FeedJobs
from src.listing import configure_etf, preview_etf
from src.strategy_engine import QuantEngine


def candles(sym, dates, values):
    t = np.asarray(values, dtype=float)
    return pd.DataFrame(dict(date=dates, symbol=sym, open=t * .999, high=t * 1.005,
                             low=t * .995, close=t, volume=10000.0))


def london():
    raw = candles("ISF.L", pd.bdate_range("2025-01-06", periods=2), [1000, 1100])
    raw.attrs["instrument"] = dict(instrumentType="ETF", symbol="ISF.L", currency="GBp", shortName="FTSE")
    return raw


class MarketLookupTests(unittest.TestCase):
    def test_canonical_and_exchange(self):
        for src, code, market in (("  3033.hk", "3033.HK", "HK"), ("02800.HK", "2800.HK", "HK"),
                                  ("hk.02800", "2800.HK", "HK"), ("US.VOO", "VOO", "US"),
                                  ("SH.510300", "510300.SH", "CN"), ("03033", "3033.HK", "HK"),
                                  ("513100.SS", "513100.SH", "CN"), ("159915", "159915.SZ", "CN"),
                                  ("1306.T", "1306.T", "JP"), ("069500.ks", "069500.KS", "KR"),
                                  ("0050.TW", "0050.TW", "TW"), ("CSPX.L", "CSPX.L", "UK"),
                                  ("XIC.to", "XIC.TO", "CA"), ("GLD", "GLD", "US")):
            self.assertEqual(markets.canonical(src), code)
            self.assertEqual(markets.market_of(code), market)
        for code in ("../ABC", "NUL", "CON.T", "QQQ.EXE", "CNY=X", "", "foo..L", "X:VTI", "/etc"):
            with self.assertRaises(ValueError):
                markets.canonical(code)
        self.assertEqual(markets.tv_code("1306.T"), "TSE:1306")
        self.assertEqual(markets.tv_code("0050.TW"), "TWSE:0050")
        self.assertEqual(markets.tv_code("510300.SH"), "SSE:510300")
        self.assertEqual(markets.tv_code("VFV.TO"), "TSX:VFV")
        self.assertEqual(markets.yahoo_symbol("513180.SH"), "513180.SS")
        for symbol in markets.CATALOG:
            self.assertEqual(markets.canonical(symbol), symbol)
        self.assertEqual({a["market"] for a in markets.CATALOG.values()}, set(markets.VENUES))

    def test_metadata_type_unit_and_identity(self):
        meta = {"symbol": "CSPX.L", "currency": "USD", "instrumentType": "ETF"}
        item = markets.description("CSPX.L", meta)
        self.assertEqual((item["market"], item["currency"], item["price_scale"]), ("UK", "USD", 1))
        self.assertEqual(markets.quote_unit("GBP"), ("GBP", 1.0))
        self.assertEqual(markets.quote_unit("GBp"), ("GBP", .01))
        self.assertEqual(markets.quote_unit("GBX"), ("GBP", .01))
        for bad in [{"currency": "XYZ"}, {"symbol": "ISF.L"}, {"instrumentType": "EQUITY"},
                    {"instrumentType": "INDEX"}, {"instrumentType": "MUTUALFUND"}]:
            with self.assertRaises(ValueError):
                markets.description("CSPX.L", {**meta, **bad})
        for bad in [{"currency": "GBP"}, {"price_scale": .01}, {"lot_size": 0}, {"lot_size": 1.1},
                    {"lot_size": True}, {"check_premium": True}]:
            with self.assertRaises(ValueError):
                _asset_record({**item, **bad})

    def test_cn_offshore_and_nse_are_verified_against_directory(self):
        cn = {"symbol": "159941.SZ", "instrumentType": "EQUITY", "currency": "CNY"}
        india = {"symbol": "NIFTYBEES.NS", "instrumentType": "EQUITY", "currency": "INR"}
        with patch.object(markets, "cn_funds", return_value={}), patch.object(markets, "nse_funds", return_value={}):
            for meta in (cn, india):
                with self.assertRaises(ValueError):
                    markets.description(meta["symbol"], meta)
        with patch.object(markets, "cn_funds", return_value={"159941.SZ": {"check_premium": True}}):
            fund = markets.description("159941.SZ", cn)
            self.assertTrue(fund["check_premium"])
            self.assertEqual(fund["lot_size"], 100)
            self.assertEqual(fund["exposure_group"], "US_TECH")
        with patch.object(markets, "nse_funds", return_value={"NIFTYBEES.NS": {"lot_size": 5}}):
            self.assertEqual(markets.description("NIFTYBEES.NS", india)["lot_size"], 5)

    def test_fund_directory_parsers(self):
        res = Mock(content=('var r = '+json.dumps([
            ["159915", "CYB", "创业板ETF", "指数型"], ["159920", "HS", "恒生ETF", "海外股票"],
            ["518881", "ETF", "ETF联接", "指数型"], ["160001", "AB", "普通基金", "指数型"]])+';').encode())
        with patch.object(markets.requests, "get", return_value=res):
            funds = markets.cn_directory(-99)
            self.assertEqual(set(funds), {"159915.SZ", "159920.SZ"})
            self.assertTrue(funds["159920.SZ"]["check_premium"])
            res.content = b"Symbol,Underlying Asset,MarketLot\r\r\nNIFTYBEES,Nifty 50,1\r\r\n"
            self.assertIn("NIFTYBEES.NS", markets.nse_funds(-99))

    def test_narrow_classification_exceptions_are_not_general_equity_access(self):
        meta = dict(instrumentType="EQUITY", symbol="STX40.JO", currency="ZAc", longName="Satrix 40 ETF")
        verified = markets.description("STX40.JO", meta)
        self.assertEqual((verified["currency"], verified["price_scale"]), ("ZAR", .01))
        for changes in ({"currency": "ZAR"}, {"longName": "Satrix ordinary stock"}, {"instrumentType": "INDEX"}):
            with self.assertRaises(ValueError):
                markets.description("STX40.JO", {**meta, **changes})
        with self.assertRaises(ValueError):
            markets.description("FOO.JO", {**meta, "symbol": "FOO.JO"})

    def test_search_omits_stocks_and_degrades_offline(self):
        res = Mock()
        res.json.return_value = {"quotes": [{"quoteType": "EQUITY", "symbol": "AAPL"},
                                            {"quoteType": "ETF", "symbol": "XIC.TO", "shortname": "Canada"},
                                            {"quoteType": "ETF", "symbol": "../ABC"}]}
        with patch.object(markets.requests, "get", return_value=res):
            result = markets.discover("XIC.TO")
            self.assertEqual([h["symbol"] for h in result["hits"]], ["XIC.TO"])
        with patch.object(markets, "_online", side_effect=requests.ConnectionError):
            result = markets.discover("VFV.TO")
            self.assertTrue(result["warning"])
            self.assertEqual(result["hits"][0]["symbol"], "VFV.TO")
        with patch.object(markets, "cn_funds", side_effect=requests.Timeout):
            self.assertIn("QQQ", {h["symbol"] for h in markets.discover("纳指")["hits"]})
        with self.assertRaises(ValueError):
            markets.discover("a" * 81)
        markets._online.cache_clear()

    def test_broker_aliases_are_resolved_before_remote_lookup(self):
        with patch.object(markets, "_online", return_value=[]) as lookup:
            for key, remote in (("US.SPLG", "SPLG"), ("VTI.US", "VTI"),
                                ("HK.02800", "2800.HK"), ("JP.1306", "1306.T"),
                                ("Vanguard Index", "Vanguard Index")):
                markets.discover(key)
                self.assertEqual(lookup.call_args.args[0], remote)
            lookup.reset_mock()
            with patch.object(markets, "cn_funds", return_value={
                    "510300.SH": {"symbol": "510300.SH", "name": "沪深300", "keywords": "沪深"}}):
                result = markets.discover("SH.510300")
                self.assertEqual(result["hits"][0]["symbol"], "510300.SH")
                lookup.assert_not_called()


class GlobalDeskTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        self.path = self.root / "universe.yaml"
        shutil.copyfile(ROOT / "tests/fixtures/universe.yaml", self.path)
        self.dm = DataManager(self.path, self.root)
        self.desk = Workstation(self.dm, {}, FeedJobs())
        st.cache_data.clear()
        self.addCleanup(st.cache_data.clear)

    def ask(self, action, **args):
        packet = self.desk.process({"action": action, "args": args})
        json.dumps(packet, allow_nan=False)
        return packet

    def add_london(self, **extra):
        rates = pd.DataFrame({"date": pd.bdate_range("2025-01-06", periods=2), "close": [8, 9]})
        with patch.object(DataManager, "_yahoo_chart", return_value=london()), \
                patch.object(self.dm, "_fetch_cross_rate", return_value=rates):
            return self.ask("enlist", symbol="ISF.L", **extra)

    def test_enlist_pence_once_and_server_side_fields(self):
        self.assertFalse(self.dm._parquet_path("ISF.L").exists())
        with patch.object(DataManager, "_yahoo_chart", return_value=london()):
            detail = self.ask("probe", symbol="ISF.L")["instrument"]
        self.assertEqual(detail["last"], 11.0)
        self.assertFalse(self.dm._parquet_path("ISF.L").exists())
        packet = self.add_london(currency="CNY", price_scale=1.0, market="CN")
        market = packet["market"]
        self.assertIn("GBP", market["fx"])
        self.assertTrue(market["assets"][-1]["watch_only"])
        self.assertFalse(any(row["代码"] == "ISF.L" for row in packet["model"]["diag"]))
        tape = json.loads(market["tapes"]["ISF.L"])
        self.assertEqual([r[4] for r in tape], [80.0, 99.0])
        self.assertEqual([r[6] for r in tape], [8.0, 9.0])
        q = market["quotes"]["ISF.L"]
        self.assertAlmostEqual(q["native"]["last"], 11)
        self.assertAlmostEqual(q["native"]["delta"], .1)
        self.assertAlmostEqual(q["native"]["prev"], 10)
        self.assertAlmostEqual(q["delta"], 99 / 80 - 1)
        self.assertEqual(market["days"], 0)
        self.assertEqual(self.ask("tape", symbol="ISF.L")["tape"], market["tapes"]["ISF.L"])
        self.assertEqual(self.ask("analysis", symbol="ISF.L")["analysis"]["symbol"], "ISF.L")
        new = DataManager(self.path, self.root)
        self.assertIn(("GBPCNY=X", "gbpcny", None), new.fx_pairs)
        self.assertEqual(new.cfg["watch_only"][0]["market"], "UK")
        with self.assertRaises(ValueError):
            self.ask("enlist", symbol="ISF.L")
        with self.assertRaises(ValueError):
            self.ask("save", rows=[{"symbol": "ISF.L", "shares": 3}], cash=0, revision="0")


    def test_watch_first_warehouse_reports_quotes_without_strategy_days(self):
        m = self.add_london()["market"]
        self.assertEqual(m["coverage"], {"first": "2025-01-06", "date": "2025-01-07", "days": 2})
        self.assertEqual((m["date"], m["first"], m["days"]), (None, None, 0))
        self.assertEqual(m["fx"]["GBP"]["days"], 2)
        self.assertEqual(m["fx"]["GBP"]["spark"], [8, 9])
        enabled = self.ask("configure", symbol="ISF.L", strategy=True)["market"]
        self.assertEqual(enabled["date"], m["coverage"]["date"])
        self.assertEqual(enabled["days"], m["coverage"]["days"])

    def test_offline_and_rejected_probes_leave_configuration_untouched(self):
        before = self.path.read_bytes()
        with patch.object(DataManager, "_yahoo_chart", side_effect=requests.Timeout):
            with self.assertRaisesRegex(ValueError, "核验"):
                preview_etf("VFV.TO")
        with patch.object(DataManager, "_yahoo_chart", return_value=london()), \
                patch.object(self.dm, "_fetch_cross_rate", side_effect=requests.Timeout):
            with self.assertRaisesRegex(ValueError, "汇率"):
                self.ask("enlist", symbol="ISF.L")
        self.assertEqual(before, self.path.read_bytes())
        self.assertFalse(list(self.dm.market_dir.iterdir()))
        self.assertFalse(list(self.dm.fx_dir.iterdir()))

    def test_configure_lot_size_holding_protection_and_revision(self):
        packet = self.add_london()
        old = packet["market"]["configRevision"]
        result = self.ask("configure", symbol="ISF.L", strategy=True, revision=old, lot_size=10,
                          exposure_group="UK_FTSE")
        self.assertIn("ISF.L", [r["代码"] for r in result["model"]["diag"]])
        self.assertFalse(self.dm.cfg["watch_only"])
        with self.assertRaisesRegex(ValueError, "另一窗口"):
            self.ask("configure", symbol="ISF.L", strategy=False, revision=old)
        engine = QuantEngine(self.dm.cfg)
        _, orders, _ = engine.analyze_portfolio_and_orders(pd.DataFrame(columns=["symbol", "shares", "avg_cost_cny"]),
            pd.DataFrame({"ISF.L": [99.0]}), {"ISF.L": .5}, 10000.0)
        self.assertEqual(orders.iloc[0]["建议股数/份数"], 50)
        self.dm.save_holdings(pd.DataFrame([{"symbol": "ISF.L", "shares": 10, "avg_cost_cny": 90}]))
        with self.assertRaisesRegex(ValueError, "台账"):
            self.ask("configure", symbol="ISF.L", strategy=False)
        with self.assertRaisesRegex(ValueError, "台账"):
            self.ask("remove", symbol="ISF.L")

    def test_persistent_group_membership_and_stale_write(self):
        r = self.dm.watch_revision
        groups = [{"name": "亚太", "symbols": ["3033.HK", "510300.SH", "3033.HK"]},
                  {"name": "成长", "symbols": ["3033.HK", "QQQ"]}]
        state = self.ask("groups", groups=groups, revision=r)
        self.assertEqual(state["groups"][0]["symbols"], ["3033.HK", "510300.SH"])
        self.assertEqual(DataManager(self.path, self.root).cfg["watch_groups"], state["groups"])
        with self.assertRaisesRegex(ValueError, "另一窗口"):
            self.ask("groups", groups=[], revision=r)
        for bad in [[{"name": "全部", "symbols": []}], [{"name": "重复", "symbols": []}] * 2,
                    [{"name": "少了", "symbols": ["UNKNOWN"]}], [{"name": "", "symbols": []}], None]:
            with self.assertRaises(ValueError):
                self.ask("groups", groups=bad, revision=state["watchRevision"])
        self.add_london(group="亚太")
        self.assertIn("ISF.L", self.dm.cfg["watch_groups"][0]["symbols"])
        self.ask("remove", symbol="3033.HK")
        self.assertTrue(all("3033.HK" not in g["symbols"] for g in self.dm.cfg["watch_groups"]))
        self.assertTrue(self.dm._parquet_path("ISF.L").exists())
        self.ask("remove", symbol="ISF.L")
        self.assertTrue(self.dm._parquet_path("ISF.L").exists())
        self.assertEqual(len(self.dm.fx_pairs), 2)

    def test_missing_extra_currency_never_uses_unity_and_no_lookahead(self):
        self.add_london()
        f = self.dm.fx_dir / "GBPCNY.parquet"
        pd.DataFrame({"date": [pd.Timestamp("2025-01-07")], "gbpcny": [9.0]}).to_parquet(f)
        close = self.dm.load_aligned_cny_panels()[1]
        self.assertEqual(len(close), 1)
        self.assertAlmostEqual(close.iloc[-1]["ISF.L"], 99.0)
        f.unlink()
        self.assertTrue(self.dm.load_aligned_cny_panels()[1].empty)
        self.assertTrue(any("暂停估值" in warning for warning in self.dm.warnings))

    def test_incremental_rejects_quote_unit_change(self):
        self.add_london()
        path = self.dm._parquet_path("ISF.L")
        before = path.read_bytes()
        raw = london()
        raw.attrs["instrument"]["currency"] = "GBP"
        with patch.object(DataManager, "_yahoo_chart", return_value=raw):
            with self.assertRaisesRegex(ValueError, "单位变化"):
                self.dm._update_one("ISF.L", "UK", "2024-10-01")
        self.assertEqual(before, path.read_bytes())

    def test_cny_provider_alias_is_verified(self):
        df = candles("CNY=X", pd.to_datetime(["2025-01-06"]), [7.0])
        df.attrs["instrument"] = {"symbol": "USDCNY=X", "instrumentType": "CURRENCY"}
        with patch.object(DataManager, "_yahoo_chart", return_value=df) as provider:
            result = self.dm._fetch_cross_rate("CNY=X", "2025-01-01")
            self.assertEqual(provider.call_count, 1)
            self.assertEqual(result.close.iloc[-1], 7.0)
        with patch.object(DataManager, "_yahoo_chart", side_effect=[requests.Timeout(), df]) as provider:
            self.dm._fetch_cross_rate("CNY=X", "2025-01-01")
            self.assertEqual(provider.call_args.args[0], "USDCNY=X")
        df.attrs["instrument"]["symbol"] = "EURCNY=X"
        with patch.object(DataManager, "_yahoo_chart", return_value=df), self.assertRaises(ValueError):
            self.dm._fetch_cross_rate("CNY=X", "2025-01-01")

    def test_cross_rate_uses_matching_actual_dates(self):
        def transport(symbol, since, **kwargs):
            if symbol == "JPYCNY=X":
                raise requests.Timeout()
            if symbol == "CNY=X":
                prices = candles(symbol, pd.to_datetime(["2025-01-03", "2025-01-06"]), [6, 7])
            else:
                self.assertEqual(symbol, "USDJPY=X")
                prices = candles(symbol, pd.to_datetime(["2025-01-06", "2025-01-07"]), [140, 120])
            prices.attrs["instrument"] = {"symbol": symbol, "instrumentType": "CURRENCY"}
            return prices
        with patch.object(DataManager, "_yahoo_chart", side_effect=transport):
            result = self.dm._fetch_cross_rate("JPYCNY=X", "2025-01-01")
        self.assertEqual(list(result.date), [pd.Timestamp("2025-01-06")])
        self.assertAlmostEqual(result.close.iloc[0], .05)

    def test_spot_only_direct_pair_must_use_history_from_dollar_cross(self):
        def feed(code, since, **kwargs):
            dates = pd.bdate_range("2025-01-06", periods=42)
            unit = {"BRLCNY=X": 1.25, "CNY=X": 7.0, "USDBRL=X": 5.0}[code]
            if code == "BRLCNY=X":
                dates = dates[-1:]
            prices = candles(code, dates, [unit] * len(dates))
            prices.attrs["instrument"] = {"symbol": code, "instrumentType": "CURRENCY"}
            return prices
        with patch.object(DataManager, "_yahoo_chart", side_effect=feed):
            history = self.dm._fetch_cross_rate("BRLCNY=X", "2025-01-06")
        self.assertEqual(len(history), 42)
        np.testing.assert_allclose(history.close, 1.4)

    def test_watch_only_instrument_cannot_add_sessions_to_strategy(self):
        dates = pd.bdate_range("2024-06-03", periods=158)
        dates = dates[dates.day_of_week != 4]  # 观察市场在周五开盘，策略市场休市。
        for i, a in enumerate(self.dm.all_assets):
            x = np.arange(len(dates))
            bars = candles(a["symbol"], dates, (10 + i) * np.exp(.001 * x + .008 * np.sin(x / 6 + i)))
            bars.to_parquet(self.dm._parquet_path(a["symbol"]), index=False)
        for _, key, level in self.dm.fx_pairs:
            pd.DataFrame({"date": dates, key: level}).to_parquet(self.dm.fx_dir / f"{key.upper()}.parquet")

        def run():
            data = (self.dm.load_aligned_cny_panels(), self.dm.sessions, self.dm.volume, self.dm.warnings)
            (o, c, h, l), sessions, *_ = strategy_data(self.dm.cfg, data)
            engine = QuantEngine(self.dm.cfg, sessions)
            return c, [engine.run_backtest(c, h, l, f)[0] for f in ("W-FRI", "ME")]

        baseline = self.ask("bootstrap")
        prices, backtests = run()
        dates2 = pd.bdate_range("2024-05-10", "2025-03-31")
        item = markets.description("ISF.L", london().attrs["instrument"])
        self.dm.store_etf(item, strategy=False, prices=candles("ISF.L", dates2, np.arange(len(dates2)) + 1000),
                          exchange_rates=pd.DataFrame({"date": dates2, "gbpcny": 8.0}))
        packet = self.ask("reload")
        actual, revised = run()
        self.assertGreater(len(self.dm.sessions), len(prices))
        pd.testing.assert_frame_equal(actual, prices)
        for got, expected in zip(revised, backtests):
            pd.testing.assert_frame_equal(got, expected)
        self.assertEqual(packet["market"]["days"], baseline["market"]["days"])
        self.assertEqual(packet["model"]["weights"], baseline["model"]["weights"])
        self.assertEqual(packet["model"]["diag"], baseline["model"]["diag"])


if __name__ == "__main__":
    unittest.main()

