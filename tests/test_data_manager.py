"""本地 I/O、幂等性、币种对齐和上游接口形态的隔离验收。"""
import json
import shutil
import tempfile
import tomllib
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

import pandas as pd
import requests

from src.data_manager import ROOT, DataManager


def candles(sym, dates, prices):
    values = pd.Series(prices, dtype=float)
    return pd.DataFrame({"date": pd.to_datetime(dates), "symbol": sym, "open": values * 0.99,
                         "high": values * 1.01, "low": values * 0.98, "close": values, "volume": 1200})


class DataTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name) / "行情库 'test'"
        self.root.mkdir()
        self.path = self.root / "universe.yaml"
        shutil.copyfile(ROOT / "tests/fixtures/universe.yaml", self.path)
        self.dm = DataManager(self.path, self.root)

    def test_cold_start_and_config(self):
        panels = self.dm.load_aligned_cny_panels()
        self.assertEqual(len(panels), 4)
        self.assertTrue(all(f.empty for f in panels))
        self.assertEqual(len(self.dm.all_assets), 12)
        self.assertEqual(self.dm.cfg["strategy"]["dd_cooldown_days"], 20)
        with (ROOT / ".streamlit/config.toml").open("rb") as handle:
            theme = tomllib.load(handle)["theme"]
        self.assertEqual(theme["primaryColor"], "#2962FF")
        self.assertEqual(theme["backgroundColor"], "#131722")
        self.assertEqual(theme["secondaryBackgroundColor"], "#1E222D")
        self.assertEqual(theme["base"], "dark")

    def test_add_delete_and_validation_with_retained_history(self):
        a = {"symbol": " soxx ", "name": "半导体", "market": "US", "exposure_group": "us_semi"}
        for bad in ("../QQQ", "CON", "2800.HK", "SOXX' OR 1", "", "C:"):
            self.assertFalse(self.dm.add_asset({**a, "symbol": bad})[0])
        self.assertFalse(self.dm.add_asset({**a, "check_premium": True})[0])
        self.assertTrue(self.dm.add_asset(a)[0])
        self.assertFalse(self.dm.add_asset(a)[0])
        new = DataManager(self.path, self.root)
        self.assertEqual(new.cfg["universe"][-1]["currency"], "USD")
        self.assertEqual(new.cfg["universe"][-1]["exposure_group"], "US_SEMI")
        f = new._parquet_path("SOXX")
        candles("SOXX", ["2024-01-05"], [10]).to_parquet(f)
        self.assertTrue(new.remove_asset("soxx")[0])
        self.assertTrue(f.exists())
        self.assertTrue(new.load_aligned_cny_panels()[1].empty)
        self.assertFalse(new.remove_asset("511360.SH")[0])

    def test_holdings_persist_merge_and_protect_file(self):
        book = pd.DataFrame({"symbol": ["qqq", " QQQ ", "SPY"], "shares": [10, 30, 0],
                             "avg_cost_cny": [10.0, 30, 200]})
        self.dm.save_holdings(book)
        saved = DataManager(self.path, self.root).load_holdings()
        self.assertEqual(saved.iloc[0].to_dict(), {"symbol": "QQQ", "shares": 40.0, "avg_cost_cny": 25.0})
        self.assertFalse(self.dm.remove_asset("QQQ")[0])
        for bad in (-5, float("inf"), "abc"):
            with self.assertRaises(ValueError):
                self.dm.save_holdings(book.assign(shares=bad))
        pd.testing.assert_frame_equal(self.dm.load_holdings(), saved)
        self.dm.save_holdings(book.iloc[:0])
        self.assertEqual(json.loads(self.dm.holdings_path.read_text(encoding="utf-8")), [])

    def test_incremental_merge_and_revised_prices(self):
        d = self.dm
        path = d._parquet_path("QQQ")
        d._merge_and_save(candles("QQQ", ["2024-01-05", "2024-01-08"], [10, 11]), path, ["symbol", "date"])
        self.assertEqual(d._get_incremental_start(path, "2000-01-01"), "2024-01-01")
        update = candles("QQQ", ["2024-01-09", "2024-01-08"], [12, 10.5])
        for _ in range(2):
            d._merge_and_save(update, path, ["symbol", "date"])
        data = pd.read_parquet(path)
        self.assertTrue(data.date.is_unique)
        self.assertEqual(data.close.tolist(), [10.0, 10.5, 12.0])
        before = path.read_bytes()
        with patch.object(pd.DataFrame, "to_parquet", side_effect=OSError("busy")), self.assertRaises(OSError):
            d._merge_and_save(update, path, ["date"])
        self.assertEqual(before, path.read_bytes())

    def test_duckdb_forex_no_future_rate_real_sessions(self):
        d = self.dm
        for sym, dates, prices in [
            ("QQQ", ["2024-01-02", "2024-01-05"], [100, 102]),
            ("3033.HK", ["2024-01-02", "2024-01-04"], [4, 5]),
            ("513100.SH", ["2024-01-02", "2024-01-04"], [1.5, 1.7]),
        ]:
            candles(sym, dates, prices).to_parquet(d._parquet_path(sym))
        pd.DataFrame({"date": pd.to_datetime(["2024-01-01", "2024-01-03"]), "usdcny": [7.1, 7.2]}).to_parquet(
            d.fx_dir / "USDCNY.parquet")
        pd.DataFrame({"date": pd.to_datetime(["2024-01-03"]), "hkdcny": [0.91]}).to_parquet(
            d.fx_dir / "HKDCNY.parquet")
        o, c, h, l = d.load_aligned_cny_panels()
        self.assertEqual(c.QQQ.tolist(), [710.0, 720.0, 734.4])
        self.assertAlmostEqual(o.QQQ.iloc[-1], 734.4 * 0.99)
        self.assertAlmostEqual(h.QQQ.iloc[-1], 734.4 * 1.01)
        self.assertAlmostEqual(l.QQQ.iloc[-1], 734.4 * 0.98)
        self.assertTrue(pd.isna(c["3033.HK"].iloc[0]))
        self.assertAlmostEqual(c["3033.HK"].iloc[1], 4.55)
        self.assertEqual(c["513100.SH"].tolist(), [1.5, 1.7, 1.7])
        self.assertEqual(d.sessions.QQQ.tolist(), [True, False, True])
        self.assertTrue(d.warnings)

    def test_yfinance_multiindex_and_exchange_local_date(self):
        for orientation in (0, 1):
            raw = pd.DataFrame([[8, 10, 7, 9, 120]],
                               index=pd.DatetimeIndex(["2024-02-08"], name="Date", tz="Asia/Hong_Kong"),
                               columns=pd.MultiIndex.from_product([["Open", "High", "Low", "Close", "Volume"],
                                                                   ["3033.HK"]]))
            if orientation:
                raw.columns = raw.columns.swaplevel()
            normal = self.dm._normalise_prices(raw, "3033.HK", "2024-01-01")
            self.assertEqual(normal.iloc[0].date, pd.Timestamp("2024-02-08"))
            self.assertEqual(normal.close.iloc[0], 9)
            self.assertEqual(normal.iloc[0].symbol, "3033.HK")

    def test_ndx_current_cache_offline_and_stale_fallback(self):
        path = self.dm.data_dir / "indices/NDX.parquet"
        path.parent.mkdir()
        candles("^NDX", ["2024-01-02", "2024-01-03"], [16000, 16100]).to_parquet(path, index=False)
        with patch.object(self.dm, "_fetch_yf_data", side_effect=requests.Timeout()) as fetch:
            with patch("src.data_manager._last_closed_day", return_value=pd.Timestamp("2024-01-03")):
                current, message = self.dm.load_ndx_history()
                self.assertEqual(message, "")
                fetch.assert_not_called()
            with patch("src.data_manager._last_closed_day", return_value=pd.Timestamp("2024-01-04")):
                stale, message = self.dm.load_ndx_history()
                self.assertIn("指数更新失败", message)
                fetch.assert_called_once()
            pd.testing.assert_frame_equal(current, stale)
            self.assertEqual(stale.close.iloc[-1], 16100)
            self.assertTrue(self.dm.load_aligned_cny_panels()[1].empty)

    def test_yahoo_last_close_requires_matching_completed_session(self):
        opening = int(pd.Timestamp("2024-01-05 09:30", tz="America/New_York").timestamp())
        response = Mock()
        meta = {"exchangeTimezoneName": "America/New_York", "regularMarketTime": opening + 23400,
                "regularMarketPrice": 109}
        bar = {"open": [104], "high": [110], "low": [100], "close": [None], "volume": [300]}
        response.json.return_value = {"chart": {"result": [{"timestamp": [opening], "meta": meta,
                                                             "indicators": {"quote": [bar]}}]}}
        with patch("src.data_manager.requests.get", side_effect=[requests.Timeout(), response]) as get, \
                patch("src.data_manager.time.sleep"), patch("src.data_manager._last_closed_day",
                                                            return_value=pd.Timestamp("2024-01-05")):
            data = self.dm._yahoo_chart("QQQ", "2024-01-04")
            self.assertEqual(get.call_count, 2)
            self.assertEqual(data.close.iloc[0], 109)
        for day, offset, price in [("2024-01-04", 23400, 109), ("2024-01-05", -86400, 109),
                                   ("2024-01-05", 23400, 113)]:
            meta.update(regularMarketTime=opening + offset, regularMarketPrice=price)
            with patch("src.data_manager.requests.get", return_value=response), \
                    patch("src.data_manager._last_closed_day", return_value=pd.Timestamp(day)):
                data = self.dm._yahoo_chart("QQQ", "2024-01-04")
                self.assertTrue(pd.isna(data.close.iloc[0]))

    def test_adjustment_change_reload_or_preserve_prior_history(self):
        path = self.dm._parquet_path("QQQ")
        original = candles("QQQ", ["2024-01-02", "2024-01-17"], [100, 110])
        original.to_parquet(path, index=False)
        before = path.read_bytes()
        delta = candles("QQQ", ["2024-01-17", "2024-01-18"], [55, 58])
        full = candles("QQQ", ["2024-01-02", "2024-01-17", "2024-01-18"], [50, 55, 58])
        with patch.object(self.dm, "_fetch_yf_data", side_effect=[delta, delta]), self.assertRaises(ValueError):
            self.dm._update_one("QQQ", "US", "2020-01-01")
        self.assertEqual(before, path.read_bytes())
        with patch.object(self.dm, "_fetch_yf_data", side_effect=[delta, full]):
            self.assertIn("重新复权", self.dm._update_one("QQQ", "US", "2020-01-01"))
        self.assertEqual(pd.read_parquet(path).close.tolist(), [50, 55, 58])

    def test_iopv_data_quality(self):
        quotes = pd.DataFrame({"代码": [513100, 513500, 513180], "最新价": [1.02, 0, 1.00],
                               "IOPV实时估值": [1.00, 1.0, "-"]})
        with patch.object(self.dm, "_spot_quotes", return_value=quotes):
            prems = self.dm.get_live_qdii_premiums()
        self.assertEqual(prems, {"513100.SH": 0.02, "513500.SH": None, "513180.SH": None})
        quotes["最新价"] = [float("inf"), 1, float("nan")]
        quotes["IOPV实时估值"] = [1, float("inf"), 1]
        with patch.object(self.dm, "_spot_quotes", return_value=quotes):
            self.assertTrue(all(v is None for v in self.dm.get_live_qdii_premiums().values()))
        with patch.object(self.dm, "_spot_quotes", side_effect=ConnectionError):
            self.assertTrue(all(v is None for v in self.dm.get_live_qdii_premiums().values()))

    def test_update_retries_only_connection_failures_once(self):
        attempts = {}
        progress = []
        def fake_job(sym, kind, start):
            attempts[sym] = attempts.get(sym, 0) + 1
            if sym == "HKDCNY=X" and attempts[sym] == 1:
                raise requests.ReadTimeout("exchange rate timed out")
            if sym == "SPY":
                raise requests.HTTPError("429")
            if sym == "GLD":
                raise requests.ConnectionError("offline")
            return f"✓ {sym}"
        with patch.object(self.dm, "_update_one", side_effect=fake_job):
            logs = self.dm.update_all_data(progress=lambda num, total, line: progress.append(num))
        self.assertEqual(len(logs), 14)
        self.assertIn("重试成功", logs[1])
        self.assertEqual(sum(line.startswith("✓") for line in logs), 12)
        self.assertEqual({k for k, v in attempts.items() if v > 1}, {"HKDCNY=X", "GLD"})
        self.assertEqual(max(attempts.values()), 2)
        self.assertEqual(progress, sorted(progress))
        self.assertEqual(progress[-1], 14)

    def test_update_mock_both_fx_all_markets_and_partial_failure(self):
        d = self.dm
        def fetch(sym, start):
            return candles(sym, ["2024-02-08"], [7])
        with patch.object(d, "_fetch_cn_etf_data", side_effect=fetch), patch.object(d, "_fetch_yf_data", side_effect=fetch):
            logs = d.update_all_data()
        self.assertEqual(len(logs), 14)
        self.assertTrue(all(row.startswith("✓") for row in logs))
        self.assertEqual(d.load_aligned_cny_panels()[1].shape, (1, 12))
        old = d._parquet_path("QQQ").read_bytes()
        with patch.object(d, "_fetch_cn_etf_data", side_effect=fetch), patch.object(
                d, "_fetch_yf_data", side_effect=ConnectionError):
            logs = d.update_all_data()
        self.assertEqual(sum(row.startswith("✗") for row in logs), 7)
        self.assertEqual(d._parquet_path("QQQ").read_bytes(), old)


if __name__ == "__main__":
    unittest.main()
