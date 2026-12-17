"""完全离线的合成行情验收。运行 python -m unittest discover -s tests -v。"""
import copy
import unittest

import numpy as np
import pandas as pd
import yaml

from src.data_manager import ROOT
from src.strategy_engine import QuantEngine

CONFIG = yaml.safe_load((ROOT / "tests/fixtures/universe.yaml").read_text(encoding="utf-8"))
DEF = CONFIG["defensive_asset"]["symbol"]
QD = "513100.SH"


def config(*symbols, **params):
    cfg = copy.deepcopy(CONFIG)
    cfg["universe"] = [a for a in cfg["universe"] if a["symbol"] in symbols]
    cfg["strategy"].update(params)
    return cfg


def panel(slopes, n=80, start="2024-01-01"):
    dates = pd.bdate_range(start=start, periods=n)
    return pd.DataFrame({k: 100 * np.exp(np.arange(n) * v) for k, v in slopes.items()}, index=dates)


def snapshot(engine, close, prems=None, held=(), dd=0.0, spread=0.01):
    diag, weights = engine.evaluate_snapshot(close, close * (1 + spread), close * (1 - spread),
                                             prems or {}, list(held), dd)
    return diag.set_index("代码"), weights


class SnapshotTests(unittest.TestCase):
    def setUp(self):
        self.engine = QuantEngine(config("QQQ", QD, "GLD"))
        self.c = panel({"QQQ": 0.003, QD: 0.0025, "GLD": 0.001})

    def test_log_slope_r2_and_flat_prices(self):
        self.assertAlmostEqual(self.engine.calc_r2_momentum(self.c.QQQ, 25), np.expm1(0.003 * 252), 11)
        x = np.arange(25)
        y = 0.001 * x + np.sin(x * 0.4) * 0.02
        slope, bias = np.polyfit(x, y, 1)
        r2 = 1 - ((y - slope * x - bias) ** 2).sum() / ((y - y.mean()) ** 2).sum()
        self.assertAlmostEqual(self.engine.calc_r2_momentum(pd.Series(np.exp(y)), 25), np.expm1(252 * slope) * r2)
        self.assertEqual(self.engine.calc_r2_momentum(pd.Series([2.0] * 30), 25), 0)
        self.assertEqual(self.engine.calc_r2_momentum(pd.Series([2.0] * 5), 25), -np.inf)

    def test_group_and_top_n(self):
        diag, w = snapshot(self.engine, self.c, {QD: 0.01})
        self.assertEqual(w, {"QQQ": 0.5, "GLD": 0.5})
        self.assertEqual(diag.at[QD, "风控状态"], "同源互斥")
        _, w = snapshot(self.engine, self.c.assign(**{QD: self.c.QQQ ** 1.2}))
        self.assertIn(QD, w)
        self.assertNotIn("QQQ", w)

    def test_premium_strict_limits_and_missing_iopv(self):
        e = QuantEngine(config(QD))
        for value, held, status in [
            (0.02, [], "入选目标仓位"), (0.020001, [], "溢价拦截"),
            (0.055, [QD], "入选目标仓位"), (0.055001, [QD], "高溢价强平"),
            (None, [], "溢价待核验"), (None, [QD], "入选目标仓位"),
        ]:
            with self.subTest(value=value, held=held):
                diag, w = snapshot(e, self.c, {QD: value}, held)
                self.assertEqual(diag.at[QD, "风控状态"], status)
                self.assertEqual(QD in w, status == "入选目标仓位")
        diag, _ = snapshot(e, self.c.iloc[:2], {QD: 0.09}, [QD])
        self.assertEqual(diag.at[QD, "风控状态"], "高溢价强平")

    def test_buffer_prefers_existing_positive_score(self):
        e = QuantEngine(config("QQQ", "GLD", top_n=1))
        c = panel({"QQQ": 0.002, "GLD": 0.0019})
        self.assertIn("QQQ", snapshot(e, c)[1])
        diag, w = snapshot(e, c, held=["GLD"])
        self.assertIn("GLD", w)
        self.assertAlmostEqual(diag.at["GLD", "含缓冲得分"], np.expm1(0.0019 * 252) * 1.10, places=4)
        c = panel({"QQQ": 0.0025, "GLD": 0.0019})
        self.assertIn("QQQ", snapshot(e, c, held=["GLD"])[1])

    def test_inverse_volatility_cap_and_defensive_remainder(self):
        c = panel({"QQQ": 0.004, "GLD": 0.002})
        c["QQQ"] *= 1 + 0.014 * np.sin(np.arange(len(c)) * 1.4)
        _, w = snapshot(self.engine, c, spread=0.03)
        sigma = c.QQQ.pct_change().tail(20).std() * np.sqrt(252)
        self.assertAlmostEqual(w["QQQ"], 0.05 / (0.05 + sigma), places=4)
        self.assertEqual(w["GLD"], 0.5)
        self.assertGreater(w[DEF], 0)
        self.assertAlmostEqual(sum(w.values()), 1)

    def test_drawdown_thresholds_are_inclusive(self):
        for dd, cap in [(0.0799, 1.0), (0.08, 0.5), (0.1199, 0.5), (0.12, 0), (0.30, 0)]:
            _, w = snapshot(self.engine, self.c, dd=dd)
            self.assertAlmostEqual(1 - w.get(DEF, 0), cap)

    def test_two_real_breaks_and_chandelier(self):
        c = panel({"QQQ": 0.001})
        c.iloc[-2:, 0] = [101.0, 100.0]
        e = QuantEngine(config("QQQ"))
        self.assertFalse(e._is_holding_stopped(c.iloc[:-1], c * 1.1, c * 0.9, ["QQQ"]))
        self.assertTrue(e._is_holding_stopped(c, c * 1.1, c * 0.9, ["QQQ"]))
        mask = c.notna()
        mask.iloc[-1, 0] = False
        self.assertFalse(QuantEngine(e.cfg, mask)._is_holding_stopped(c, c * 1.1, c * 0.9, ["QQQ"]))
        steady = pd.Series([100.0] * 30)
        self.assertAlmostEqual(e.calc_chandelier_stop(steady, steady + 1, steady - 1), 96)
        drop = panel({"QQQ": 0.002})
        drop.iloc[-1, 0] *= 0.94
        self.assertTrue(e._is_holding_stopped(drop, drop * 1.01, drop * 0.99, ["QQQ"]))

    def test_defensive_fallback_and_short_series(self):
        for c in [self.c.iloc[:5], pd.DataFrame(), panel({"QQQ": -0.004, "GLD": 0})]:
            _, weights = snapshot(self.engine, c)
            self.assertEqual(weights, {DEF: 1.0})


class BacktestTests(unittest.TestCase):
    def setUp(self):
        self.engine = QuantEngine(config("QQQ", "GLD", fee_rate=0.0))
        self.c = panel({"QQQ": 0.001, "GLD": 0.001, DEF: 0}, n=105)
        self.impact = 36  # 第二个完整周的周二，非调仓日

    def test_clear_lock_twenty_sessions_reset_and_reenter(self):
        c = self.c.copy()
        i = self.impact
        c.iloc[i:, :2] *= 0.85
        result, metrics = self.engine.run_backtest(c, c * 1.01, c * 0.99)
        d = result.loc[c.index[i]:]
        self.assertEqual(d.iloc[0].event, "回撤清仓")
        self.assertEqual(d.iloc[:20].cooldown_left.tolist(), list(range(20, 0, -1)))
        self.assertTrue((d.iloc[:20].risk_weight == 0).all())
        self.assertTrue((d.iloc[:20].risk_tier == 2).all())
        self.assertEqual(d.iloc[20].event, "冷静期满")
        self.assertEqual(d.iloc[20].risk_tier, 0)
        self.assertAlmostEqual(d.iloc[20].risk_drawdown, 0)
        self.assertLess(d.iloc[20].drawdown, -0.12)
        self.assertTrue((d.iloc[20:30].risk_weight > 0).any())
        self.assertLess(float(metrics["最大回撤 (MaxDD)"].rstrip("%")), -12)
        self.assertTrue(np.isfinite(result.select_dtypes("number")).all().all())

    def test_recovery_at_expiry_not_next_friday(self):
        c = self.c.copy()
        i = self.impact
        c.iloc[i:, :2] *= 0.84
        c.iloc[i + 1:, :2] *= 1.21
        out, _ = self.engine.run_backtest(c, c * 1.02, c * 0.98)
        self.assertGreater(out.at[c.index[i + 20], "risk_weight"], 0.0)
        self.assertNotEqual(c.index[i + 20].weekday(), 4)

    def test_reduction_can_escalate(self):
        c = self.c.copy()
        i = self.impact
        c.iloc[i:, :2] *= 0.91
        # 高斜率使 9% 冲击后仍高于均线，宽振幅避免吊灯止损同时触发。
        c.iloc[:, :2] *= np.exp(np.arange(len(c))[:, None] * 0.016)
        c.iloc[i:, :2] *= 0.98
        c.iloc[i + 1:, :2] *= 0.85
        out, _ = self.engine.run_backtest(c, c * 1.15, c * 0.85)
        self.assertEqual(out.at[c.index[i], "event"], "回撤减半")
        self.assertAlmostEqual(out.at[c.index[i], "risk_weight"], 0.5)
        self.assertEqual(out.at[c.index[i + 1], "event"], "回撤清仓")
        self.assertEqual(out.at[c.index[i + 1], "risk_weight"], 0)

    def test_non_rebalance_day_stop(self):
        c = self.c.copy()
        c.iloc[self.impact:, 0] *= 0.94
        out, _ = self.engine.run_backtest(c, c * 1.01, c * 0.99)
        self.assertEqual(out.at[c.index[self.impact], "event"], "日频止损")
        self.assertEqual(out.at[c.index[self.impact], "weight_QQQ"], 0.0)
        self.assertGreater(out.at[c.index[self.impact], "weight_GLD"], 0.0)

    def test_fee_triggers_clear_on_the_same_close(self):
        e = QuantEngine(config("QQQ", "GLD", fee_rate=0.0008))
        c = self.c.copy()
        c.iloc[self.impact:, :2] *= (1 - 0.1199) / np.exp(0.001)
        out, _ = e.run_backtest(c, c * 1.01, c * 0.99)
        day = out.loc[c.index[self.impact]]
        self.assertLessEqual(day.risk_drawdown, -0.12)
        self.assertEqual((day.risk_tier, day.risk_weight, day.cooldown_left), (2, 0, 20))
        self.assertEqual(day.event, "回撤清仓")

    def test_accounting_daily_weights_fees_and_heatmap(self):
        e = QuantEngine(config("QQQ", "GLD", fee_rate=0.0008))
        c = self.c.copy()
        c[DEF] *= np.exp(np.arange(len(c)) * 0.0001)
        c.iloc[self.impact:, :2] *= 0.80
        out, _ = e.run_backtest(c, c * 1.01, c * 0.99)
        w = out.filter(like="weight_").rename(columns=lambda s: s.removeprefix("weight_"))
        np.testing.assert_allclose(w.sum(axis=1), 1.0)
        prior = w.shift(1, fill_value=0.0)
        prior.loc[prior.index[0], DEF] = 1.0
        returns = (prior * c.pct_change(fill_method=None).loc[out.index]).sum(axis=1)
        np.testing.assert_allclose(((1 + returns) * (1 - out.fee)).cumprod(), out.nav, rtol=1e-12)
        matrix = e.calc_monthly_returns_matrix(out.nav, initial_nav=1.0)
        self.assertAlmostEqual((1 + matrix["全年"]).prod(), out.nav.iloc[-1])

    def test_real_period_ends_week_and_month_and_fee(self):
        dates = pd.bdate_range("2024-02-01", "2024-04-15").difference(pd.to_datetime(["2024-03-29"]))
        for freq in ("W-FRI", "ME", "M"):
            schedule = self.engine.rebalance_dates(dates, freq)
            self.assertIn(pd.Timestamp("2024-03-28"), schedule)
            self.assertNotIn(pd.Timestamp("2024-03-29"), schedule)
        c = self.c.drop(pd.Timestamp("2024-03-29"))
        e = QuantEngine(config("QQQ", "GLD"))
        out, _ = e.run_backtest(c, c * 1.01, c * 0.99, "ME")
        self.assertEqual(out.at["2024-03-28", "event"], "定期调仓")
        first = out[out.turnover > 0].iloc[0]
        self.assertAlmostEqual(first.fee, 0.0008)
        self.assertAlmostEqual(first.nav, 1 - 0.0008)

    def test_future_data_cannot_change_past(self):
        a, b = self.c.copy(), self.c.copy()
        b.iloc[70:, 0] *= 0.36
        left = self.engine.run_backtest(a, a * 1.01, a * 0.99)[0]
        right = self.engine.run_backtest(b, b * 1.01, b * 0.99)[0]
        pd.testing.assert_frame_equal(left.loc[:a.index[69]], right.loc[:a.index[69]])
        with self.assertRaises(ValueError):
            self.engine.run_backtest(a.iloc[:10], a, a)


class PortfolioTests(unittest.TestCase):
    def setUp(self):
        self.engine = QuantEngine(CONFIG)
        self.close = pd.DataFrame([{"QQQ": 360.0, "GLD": 400.0, "510300.SH": 4.2,
                                    QD: 1.5, "3033.HK": 3.2, DEF: 102.5}])
        self.book = pd.DataFrame([["QQQ", 100, 300.0], ["510300.SH", 10000, 4.5], [QD, 500, 1.2]],
                                 columns=["symbol", "shares", "avg_cost_cny"])

    def test_profit_order_priority_lots_and_funding(self):
        positions, orders, summary = self.engine.analyze_portfolio_and_orders(
            self.book, self.close, {"QQQ": 0.15, "GLD": 0.35, DEF: 0.5}, 1250)
        self.assertEqual(summary["账户总资产 (CNY)"], "¥80,000")
        self.assertEqual(summary["持仓总浮盈 (CNY)"], "¥+3,150")
        self.assertEqual(positions.set_index("代码").at["QQQ", "收益率"], "+20.00%")
        self.assertTrue((orders["操作"].map({"卖出": 0, "买入": 1, "持有免调": 2}).diff().dropna() >= 0).all())
        amounts = orders["预计成交额(CNY)"].to_numpy()
        self.assertTrue((1250 - np.cumsum(amounts) >= -1e-8).all())
        cn = orders[orders["代码"].str.endswith((".SH", ".SZ"))]
        self.assertTrue((cn["建议股数/份数"] % 100 == 0).all())
        self.assertEqual(cn.set_index("代码").at["510300.SH", "建议股数/份数"], 10000)
        self.assertGreater(cn.set_index("代码").at[DEF, "建议股数/份数"], 0)
        self.assertEqual(cn.set_index("代码").at[QD, "操作"], "持有免调")

    def test_forced_exit_overrides_minimum_and_blocked_buy(self):
        _, orders, _ = self.engine.analyze_portfolio_and_orders(
            self.book, self.close, {"QQQ": 0.5, "GLD": 0.5}, forced_sells={QD}, buy_blocked={"GLD"})
        self.assertEqual(orders.iloc[0]["代码"], QD)
        self.assertEqual(orders.iloc[0]["建议股数/份数"], 500)
        self.assertEqual(orders.set_index("代码").at["GLD", "建议股数/份数"], 0)

    def test_cash_only_round_lot_and_missing_prices(self):
        empty = self.book.iloc[:0]
        _, orders, _ = self.engine.analyze_portfolio_and_orders(empty, self.close, {"QQQ": 0.5}, 2000)
        self.assertEqual(orders.iloc[0]["建议股数/份数"], 2)
        _, orders, _ = self.engine.analyze_portfolio_and_orders(empty, self.close, {DEF: 1.0}, 5000)
        self.assertEqual(orders.iloc[0]["操作"], "持有免调")
        _, orders, _ = self.engine.analyze_portfolio_and_orders(self.book, self.close.drop(columns=["QQQ"]), {DEF: 1.0})
        self.assertTrue(orders.empty)
        self.assertIn("QQQ", orders.attrs["missing"])

    def test_position_limit_after_rounding_and_existing_position(self):
        # 已有 1 股，2000 元资产的理论目标为 2.78 股，买两股会突破 50%。
        book = pd.DataFrame([["QQQ", 1, 320.0]], columns=self.book.columns)
        _, orders, _ = self.engine.analyze_portfolio_and_orders(book, self.close, {"QQQ": 0.5}, 1640)
        self.assertEqual(orders.iloc[0]["建议股数/份数"], 1)
        self.assertLessEqual(360 + orders.iloc[0]["预计成交额(CNY)"], 1000)
        _, orders, _ = self.engine.analyze_portfolio_and_orders(book.iloc[:0], self.close, {DEF: 1.0}, 20500)
        self.assertEqual(orders.iloc[0]["建议股数/份数"], 200)


class AnalyticsTests(unittest.TestCase):
    def setUp(self):
        rng = np.random.default_rng(19)
        self.s = pd.Series(100 * np.exp(np.cumsum(rng.normal(0, 0.01, 840))),
                           index=pd.bdate_range("2020-01-02", periods=840))

    def test_yearly_curves_finite_no_spurious_future_points(self):
        data = QuantEngine.calc_yearly_normalized_curves(self.s)
        self.assertTrue(np.isfinite(data.to_numpy()).all())
        self.assertTrue((data.iloc[0] == 1).all())
        for year, n in data.attrs["lengths"].items():
            self.assertEqual(n, len(self.s.loc[year]))
            self.assertAlmostEqual(data[year].iloc[n - 1], self.s.loc[year].iloc[-1] / self.s.loc[year].iloc[0])

    def test_months_compound_partial_years(self):
        mat = QuantEngine.calc_monthly_returns_matrix(self.s)
        self.assertEqual(mat.shape[1], 13)
        self.assertTrue(np.isfinite(mat.to_numpy()).all())
        self.assertAlmostEqual(np.prod(1 + mat["全年"]), self.s.iloc[-1] / self.s.iloc[0])
        self.assertIn((2023, "12月"), mat.attrs["unobserved"])
        small = pd.Series([1.0, 1.1, 0.99], index=pd.to_datetime(["2024-01-01", "2024-01-31", "2024-02-29"]))
        mat = QuantEngine.calc_monthly_returns_matrix(small)
        self.assertAlmostEqual(mat.at[2024, "全年"], -0.01)
        self.assertAlmostEqual(mat.at[2024, "2月"], -0.10)

    def test_forecast_reproducible_ordered_and_finite(self):
        for horizon in (21, 63, 126):
            fan, stats = QuantEngine.run_monte_carlo_forecast(self.s, horizon_days=horizon)
            self.assertEqual(fan.shape, (horizon, 5))
            self.assertTrue(np.isfinite(fan.to_numpy()).all())
            self.assertTrue((np.diff(fan.to_numpy(), axis=1) >= 0).all())
            self.assertTrue((fan.index.day_of_week < 5).all())
            self.assertEqual(len(stats), 4)
            pd.testing.assert_frame_equal(fan, QuantEngine.run_monte_carlo_forecast(self.s, horizon_days=horizon)[0])
        flat = self.s * 0 + 1
        fan, stats = QuantEngine.run_monte_carlo_forecast(flat)
        self.assertTrue((fan == 1).all().all())
        self.assertEqual(stats["正收益概率"], "0.0%")
        with self.assertRaises(ValueError):
            QuantEngine.run_monte_carlo_forecast(self.s.head(1))


if __name__ == "__main__":
    unittest.main()
