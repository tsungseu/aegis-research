"""用隔离数仓与 Streamlit AppTest 回归应用、组件协议与三个工作区。不会访问外网或写入实际台账。"""
from __future__ import annotations

import atexit
import json
import shutil
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import numpy as np
import pandas as pd
import streamlit as st
from streamlit.testing.v1 import AppTest
from streamlit.testing.v1 import app_test

from src.data_manager import ROOT, DataManager
from src.ui import tradingview_html
from src.desk import Workstation, PARAMETERS
from src.feeds import FeedJobs
from src.strategy_engine import QuantEngine

# Streamlit 1.68 在导入 AppTest 时创建全局临时目录，主动在解释器退出时回收。
if isinstance(getattr(app_test, "TMP_DIR", None), tempfile.TemporaryDirectory):
    atexit.register(app_test.TMP_DIR.cleanup)


class TerminalTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.work = Path(temp.name)
        path = self.work / "test.yaml"
        shutil.copyfile(ROOT / "tests/fixtures/universe.yaml", path)
        self.dm = DataManager(path, self.work)
        init = DataManager.__init__
        self.original_init = init
        self.enterContext(patch.object(DataManager, "__init__", lambda dm: init(dm, path, self.work)))
        self.enterContext(patch.object(DataManager, "get_live_qdii_premiums", return_value={
            "513100.SH": 0.04, "513500.SH": 0.015, "513180.SH": None}))
        self.enterContext(patch.object(DataManager, "load_ndx_history", return_value=(self.bars("NDX").set_index("date"), "")))
        st.cache_data.clear()
        self.addCleanup(st.cache_data.clear)
        self.jobs = FeedJobs()
        self.session = {}
        self.desk = Workstation(self.dm, self.session, self.jobs)
        self.app = AppTest.from_file(str(ROOT / "app.py"), default_timeout=30)

    @staticmethod
    def bars(sym):
        t = np.arange(366)
        prices = (5 if sym.endswith(".SH") else 120) * np.exp(0.001 * t + np.sin(t / 4) * 0.008)
        return pd.DataFrame({"symbol": sym, "date": pd.bdate_range("2023-05-02", periods=len(t)),
                             "open": prices * 0.998, "high": prices * 1.01, "low": prices * 0.99,
                             "close": prices, "volume": 120000})

    def seed(self):
        for asset in self.dm.all_assets:
            sym = asset["symbol"]
            self.bars(sym).to_parquet(self.dm._parquet_path(sym), index=False)
        for name, rate in [("USDCNY", 7.2), ("HKDCNY", 0.92)]:
            pd.DataFrame({"date": [pd.Timestamp("2023-05-01"), pd.Timestamp("2024-09-19")],
                          name.lower(): [rate, rate]}).to_parquet(self.dm.fx_dir / f"{name}.parquet")
        self.dm.save_holdings(pd.DataFrame({"symbol": ["QQQ", "510300.SH"], "shares": [20.0, 1500.0],
                                            "avg_cost_cny": [700.0, 5.0]}))


    def boot(self):
        from src.access import DesktopAccess
        from tests.identity_support import issue, store, web_state
        with patch.object(DataManager, "__init__", self.original_init):
            auth = store(self.work / "auth")
            state = web_state(auth, issue(auth))
        self.app.session_state["identity"] = state
        with patch("src.access.desktop", return_value=DesktopAccess(auth)), \
                patch.object(auth.spaces, "manager", return_value=self.dm):
            self.app.run()
        self.assertFalse(self.app.exception, [e.message for e in self.app.exception])
        self.assertFalse(self.app.error, [e.value for e in self.app.error])
        components = self.app.get("component_instance")
        self.assertEqual(len(components), 1)
        self.assertTrue(components[0].proto.component_name.endswith(".aegis"))
        packet = json.loads(components[0].proto.json_args)["packet"]
        self.assertNotIn("error", packet)
        self.assertEqual(packet["id"], "boot")
        return packet

    def ask(self, action, **args):
        response = self.desk.process({"action": action, "args": args})
        # 组件协议中禁止 NaN、无穷大和不可序列化的 pandas / NumPy 标量。
        json.dumps(response, allow_nan=False)
        return response

    def assert_dark(self, figure):
        self.assertTrue(figure["data"])
        layout = figure["layout"]
        self.assertEqual(layout["paper_bgcolor"], "#1E222D")
        self.assertEqual(layout["plot_bgcolor"], "#131722")
        self.assertEqual(layout["xaxis"]["gridcolor"], "#2A2E39")

    def test_first_paint_empty_and_pool_management(self):
        packet = self.boot()
        self.assertFalse(packet["market"]["quotes"])
        self.assertEqual(packet["market"]["days"], 0)
        self.assertEqual(packet["model"]["book"], [])
        self.assertFalse(packet["model"]["account"]["orders"])
        self.assertEqual(set(packet["market"]["schema"]), set(PARAMETERS))
        self.assertEqual(set(PARAMETERS), set(self.dm.cfg["strategy"]))
        self.assertEqual(self.ask("ndx")["tape"], "[]")
        after = self.ask("add", symbol="VTI", market="US", name="全市场", exposure_group="US_ALL")
        self.assertIn("VTI", {a["symbol"] for a in after["market"]["assets"]})
        after = self.ask("remove", symbol="VTI")
        self.assertNotIn("VTI", {a["symbol"] for a in after["market"]["assets"]})

    def test_funded_app_boot_and_styling(self):
        self.seed()
        packet = self.boot()
        self.assertEqual(len(packet["market"]["tapes"]), 12)
        self.assertEqual(len(packet["model"]["diag"]), 11)
        self.assertEqual(len(packet["model"]["book"]), 2)
        self.assertIn("T_factors", packet["model"]["factorTable"])
        self.assertIn("T_orders", packet["model"]["account"]["table"])
        self.assertIn("溢价待核验", packet["model"]["factorTable"])
        self.assertEqual(len(packet["market"]["preview"]), 10)
        self.assertEqual(len(packet["market"]["watch"]), 7)

    def test_tapes_and_daily_stop_match_the_engine(self):
        self.seed()
        packet = self.ask("bootstrap")
        market = packet["market"]
        for symbol, currency in (("QQQ", 7.2), ("3033.HK", .92), ("513100.SH", 1.)):
            raw = json.loads(market["tapes"][symbol])
            self.assertEqual(raw, json.loads(self.ask("tape", symbol=symbol)["tape"]))
            series = pd.DataFrame(raw, columns=["date", "open", "high", "low", "close", "volume", "rate"])
            self.assertTrue(series.rate.eq(currency).all())
            self.assertEqual(len(raw), 366)
            self.assertEqual(raw[-1][0], market["quotes"][symbol]["date"])
            self.assertAlmostEqual(raw[-1][4], market["quotes"][symbol]["last"], places=5)
            stop = QuantEngine.calc_chandelier_stop(series.close, series.high, series.low, 14, 2.5)
            signal = next(r for r in packet["model"]["diag"] if r["代码"] == symbol)
            self.assertAlmostEqual(stop, signal["吊灯止损线"], delta=0.000501)
        with self.assertRaises(ValueError):
            self.ask("tape", symbol="UNKNOWN")

    def test_premium_override_risk_and_reset_are_session_scoped(self):
        self.seed()
        self.jobs.quotes = {"513100.SH": .04, "513500.SH": .015, "513180.SH": None}
        cases = self.ask("model")["model"]
        self.assertIn("溢价拦截", cases["factorTable"])
        applied = self.ask("apply", manual={"513100.SH": .05501}, held=["513100.SH"],
                           capital=210000, drawdown=.08, strategy={"ma_window": 31})["model"]
        self.assertIn("高溢价强平", applied["factorTable"])
        self.assertIn("MA31偏离", applied["diag"][0])
        self.assertEqual(applied["tier"], 1)
        cleared = self.ask("apply", drawdown=.12, held=None, manual={"513100.SH": None})["model"]
        self.assertEqual(cleared["weights"], {"511360.SH": 1.0})
        self.assertEqual(cleared["premium"]["513100.SH"], .04)
        self.assertEqual(cleared["held"], ["QQQ", "510300.SH"])
        other = Workstation(self.dm, {}, self.jobs)
        self.assertEqual(other.state["options"]["drawdown"], 0)
        self.assertEqual(self.ask("restore")["model"]["options"]["strategy"]["ma_window"], 20)

    def test_invalid_parameters_leave_state_unchanged(self):
        for args in ({"cash": -1}, {"drawdown": float("nan")}, {"manual": {"QQQ": .01}},
                     {"held": ["XXX"]}, {"strategy": {"top_n": 2.3}},
                     {"strategy": {"dd_reduce_threshold": .14}}, {"strategy": {"ma_window": 70}},
                     {"strategy": {"max_single_weight": .51}}, {"extra": "unknown"}):
            with self.subTest(args=args), self.assertRaises(ValueError):
                self.ask("apply", **args)
        self.assertEqual(self.session["options"]["strategy"], self.dm.cfg["strategy"])

    def test_preview_is_read_only_and_conflict_cannot_overwrite(self):
        self.seed()
        book = self.dm.holdings_path
        prev = book.read_bytes()
        version = self.dm.ledger_revision
        proposal = [{"symbol": "QQQ", "shares": 2, "avg_cost_cny": 1.7},
                    {"symbol": "QQQ", "shares": 1, "avg_cost_cny": 2}]
        draft = self.ask("preview", rows=proposal, cash=80000)["preview"]
        self.assertAlmostEqual(draft["positions"][0]["成本价(CNY)"], 1.8)
        self.assertEqual(book.read_bytes(), prev)
        self.assertEqual(self.session["options"]["cash"], 0)
        packet = self.ask("save", rows=proposal, revision=version, cash=90000)
        self.assertEqual(packet["model"]["book"][0]["shares"], 3)
        self.assertNotEqual(version, packet["model"]["revision"])
        with self.assertRaisesRegex(ValueError, "另一窗口"):
            self.ask("save", rows=[], cash=0, revision=version)
        self.assertEqual(self.dm.load_holdings().shares.iloc[0], 3)
        self.assertEqual(self.session["options"]["cash"], 90000)
        with self.assertRaisesRegex(ValueError, "仍在持仓"):
            self.ask("remove", symbol="QQQ")

    def test_bad_ledger_has_read_only_failure_mode(self):
        self.seed()
        for invalid in ('{', '[{"shares": 32}]', '["invalid"]', '[{"symbol":"QQQ","shares":null}]'):
            path = self.dm.holdings_path
            path.write_text(invalid, encoding="utf-8")
            model = self.ask("bootstrap")["model"]
            self.assertIn("暂停保存", model["ledgerError"])
            self.assertEqual(model["account"]["orders"], [])
            with self.assertRaises(ValueError):
                self.ask("save", rows=[], cash=0, revision=self.dm.ledger_revision)
            self.assertEqual(path.read_text(encoding="utf-8"), invalid)

    def test_market_charts_and_portfolio_analysis(self):
        self.seed()
        for horizon in [21, 63, 126]:
            a = self.ask("analysis", symbol="QQQ", horizon=horizon)["analysis"]
            self.assert_dark(a["years"])
            self.assert_dark(a["cone"])
            self.assertEqual(len(a["stats"]), 4)
        for mode in ("hold", "target", "all"):
            result = self.ask("portfolio", mode=mode)["plots"]
            self.assert_dark(result["exposure"])
            if len(result["symbols"]) > 1:
                self.assert_dark(result["correlation"])
        self.assertEqual(len(result["symbols"]), 12)
        with self.assertRaises(ValueError):
            self.ask("analysis", symbol="QQQ", horizon=42)

    def test_research_period_compare_and_isolation(self):
        self.seed()
        cfg = self.dm.cfg["strategy"].copy()
        out = self.ask("research", start="2023-10-02", end="2024-05-31", freq="ME",
                       strategy={"momentum_window": 32}, compare=True)["research"]
        self.assertEqual(out["start"], "2023-10-02")
        self.assertEqual(out["end"], "2024-05-31")
        self.assertEqual(out["comparison"]["name"], "周调仓")
        self.assertEqual(out["strategy"]["momentum_window"], 32)
        self.assertEqual(self.session["options"]["strategy"], cfg)
        self.assertEqual(out["days"], len(out["records"]))
        self.assertIn("weight_QQQ", out["records"][-1])
        self.assertAlmostEqual(out["result"], out["records"][-1]["nav"] - 1, places=8)
        np.testing.assert_allclose(np.prod([1 + row["return"] for row in out["records"]]),
                                   out["records"][-1]["nav"], rtol=1e-8)
        self.assert_dark(out["nav"])
        self.assert_dark(out["heat"])
        self.assertIn("yaxis2", out["nav"]["layout"])
        for bad in ({"start": "2024-05-23", "end": "2023-01-02"}, {"freq": "INVALID"},
                    {"strategy": {"top_n": 5}}):
            with self.assertRaises(ValueError):
                self.ask("research", **bad)

    def test_widget_dark_and_safe(self):
        for symbol in ("NASDAQ:QQQ", "HKEX:3033", "NASDAQ:NDX"):
            html = tradingview_html(symbol)
            self.assertIn('"theme": "dark"', html)
            self.assertIn('"toolbar_bg": "#131722"', html)
            self.assertIn("tv-widget-load", html)
            self.assertIn(symbol, html)
        with self.assertRaises(ValueError):
            self.ask("tv", symbol='QQQ</script><script>alert(1)</script>')
        packet = self.ask("add", symbol="VTI", market="US", name="<em>示例</em>", exposure_group="US_ALL")
        html = packet["model"]["factorTable"]
        self.assertIn("&lt;em&gt;", html)
        self.assertNotIn("<em>示例</em>", html)


if __name__ == "__main__":
    unittest.main()
