"""无网络、无下单的轮动引擎。实盘快照与历史回测共用因子和选仓逻辑。"""
from __future__ import annotations

import math
from dataclasses import dataclass
from typing import NamedTuple

import numpy as np
import pandas as pd

from .data_manager import clean_holdings


class Bar(NamedTuple):
    price: float
    ma: float
    score: float
    vol: float
    stop: float
    below_twice: bool


@dataclass(slots=True)
class Candidate:
    symbol: str
    bar: Bar
    adjusted: float
    premium: float | None
    status: str
    reason: str


class QuantEngine:
    def __init__(self, cfg: dict, sessions: pd.DataFrame | None = None):
        self.cfg, self.s_cfg = cfg, cfg["strategy"]
        self.universe = cfg["universe"]
        self.defensive_asset = cfg["defensive_asset"]
        self.defensive_sym = self.defensive_asset["symbol"]
        self.meta_map = {a["symbol"]: a for a in self.universe + [self.defensive_asset]}
        self.sessions = sessions
        s = self.s_cfg
        if not 0 < s["dd_reduce_threshold"] < s["dd_clear_threshold"] < 1:
            raise ValueError("回撤减仓阈值应低于清仓阈值，且均须在 0 与 1 之间。")
        if not 0 <= s["qdii_max_buy_premium"] <= s["qdii_force_sell_premium"]:
            raise ValueError("QDII 买入阈值应不大于强平阈值。")
        if any(s[k] < 2 for k in ("momentum_window", "ma_window", "atr_window", "vol_window")):
            raise ValueError("指标窗口至少需要 2 个交易日。")
        if not (0 < s["max_single_weight"] <= 1 and s["top_n"] >= 1 and s["dd_cooldown_days"] >= 1
                and 0 <= s["fee_rate"] < 1 and s["chandelier_k"] > 0 and s["swap_buffer_ratio"] >= 0):
            raise ValueError("请核对权重、持仓数、冷静期、费率、ATR 倍数和换仓缓冲。")

    @staticmethod
    def _scores(prices: np.ndarray, window: int) -> np.ndarray:
        """滑动窗口中心化 OLS，R² = cov(x,y)² / (var(x)·var(y))。"""
        out = np.full(len(prices), np.nan)
        if len(prices) < window:
            return out
        y = np.lib.stride_tricks.sliding_window_view(np.log(prices), window)
        yc = y - y.mean(axis=1, keepdims=True)
        x = np.arange(window, dtype=float) - (window - 1) / 2
        xx = x @ x
        xy = np.einsum("ij,j->i", yc, x)
        yy = np.einsum("ij,ij->i", yc, yc)
        r2 = np.divide(xy**2, xx * yy, out=np.zeros_like(xy), where=yy > 1e-25)
        out[window - 1:] = np.expm1(np.clip(252 * xy / xx, -700, 700)) * np.clip(r2, 0, 1)
        return out

    @staticmethod
    def calc_r2_momentum(series: pd.Series, window: int) -> float:
        prices = series.dropna().iloc[-window:].to_numpy(dtype=float)
        if window < 2 or len(prices) < window or not np.isfinite(prices).all() or min(prices) <= 0:
            return -np.inf
        return float(QuantEngine._scores(prices, window)[-1])

    @staticmethod
    def calc_chandelier_series(close: pd.Series, high: pd.Series, low: pd.Series,
                               atr_win: int = 14, k: float = 2.5) -> pd.Series:
        prev = close.shift(1)
        true_range = pd.concat([high - low, (high - prev).abs(), (low - prev).abs()], axis=1).max(axis=1)
        return high.rolling(20).max() - k * true_range.rolling(atr_win).mean()

    @classmethod
    def calc_chandelier_stop(cls, close: pd.Series, high: pd.Series, low: pd.Series,
                             atr_win: int = 14, k: float = 2.5) -> float:
        if len(close) < max(20, atr_win):
            return 0.0
        stop = cls.calc_chandelier_series(close, high, low, atr_win, k).iloc[-1]
        return float(stop) if np.isfinite(stop) else 0.0

    def trading_prices(self, close: pd.DataFrame, symbol: str) -> pd.Series:
        """估值可向前填充。技术指标、历年走势及模拟只使用真实交易日。"""
        series = close[symbol]
        if self.sessions is not None and symbol in self.sessions:
            series = series[self.sessions[symbol].reindex(close.index, fill_value=False)]
        return series[(series > 0) & np.isfinite(series)].astype(float)

    def _features(self, close: pd.DataFrame, high: pd.DataFrame, low: pd.DataFrame,
                  *, latest_only: bool = False) -> dict[str, list[Bar]]:
        p, result = self.s_cfg, {}
        for asset in self.universe:
            sym = asset["symbol"]
            if sym not in close:
                continue
            c = self.trading_prices(close, sym)
            if c.empty:
                continue
            if latest_only:
                n = max(20, p["ma_window"], p["atr_window"], p["vol_window"], p["momentum_window"])
                c = c.tail(n + 2)
            h, l = (f[sym].reindex(c.index).fillna(c) if sym in f else c for f in (high, low))
            ma = c.rolling(p["ma_window"]).mean()
            below = c < ma
            vol = c.pct_change(fill_method=None).rolling(p["vol_window"]).std() * np.sqrt(252)
            facts = pd.DataFrame({
                "price": c, "ma": ma, "score": self._scores(c.to_numpy(), p["momentum_window"]),
                "vol": vol.clip(lower=0.05),
                "stop": self.calc_chandelier_series(c, h, l, p["atr_window"], p["chandelier_k"]),
                "below_twice": below & below.shift(1, fill_value=False),
            })
            if latest_only:
                facts = facts.tail(1)
            else:
                facts = facts.reindex(close.index, method="ffill")
            result[sym] = [Bar(*r) for r in facts.itertuples(index=False, name=None)]
        return result

    @staticmethod
    def _stopped(bar: Bar) -> bool:
        return bool(bar.price < bar.stop or (pd.notna(bar.below_twice) and bar.below_twice))

    def _is_holding_stopped(self, close_df: pd.DataFrame, high_df: pd.DataFrame,
                            low_df: pd.DataFrame, held_symbols: list[str]) -> bool:
        facts = self._features(close_df, high_df, low_df, latest_only=True)
        return any(sym in facts and self._stopped(facts[sym][-1]) for sym in held_symbols)

    def _risk_tier(self, dd: float) -> int:
        # 容忍十进制阈值在浮点计算中的末位误差，如 1 - 0.92。
        if dd + 1e-12 >= self.s_cfg["dd_clear_threshold"]:
            return 2
        return int(dd + 1e-12 >= self.s_cfg["dd_reduce_threshold"])

    def _premium_exit(self, premium: float | None) -> bool:
        return (premium is not None and math.isfinite(premium)
                and premium > self.s_cfg["qdii_force_sell_premium"] + 1e-12)

    def _decide(self, features: dict[str, list[Bar]], i: int, holdings: set[str],
                premiums: dict[str, float | None], tier: int) -> tuple[list[Candidate], dict[str, float]]:
        p = self.s_cfg
        candidates = []
        for a in self.universe:
            sym = a["symbol"]
            bar = features[sym][i] if sym in features else Bar(*(np.nan,) * 5, False)
            held = sym in holdings
            factor = 1 + p["swap_buffer_ratio"] if held and bar.score > 0 else 1
            premium = premiums.get(sym) if a.get("check_premium") else None
            status, reason = "候选", "未进入目标排名"
            if a.get("check_premium") and sym in premiums:
                if premium is None or not math.isfinite(premium):
                    if not held:
                        status, reason = "溢价待核验", "缺少有效 IOPV，暂缓买入"
                elif held and self._premium_exit(premium):
                    status, reason = "高溢价强平", f"溢价超过 {p['qdii_force_sell_premium']:.1%}"
                elif not held and premium > p["qdii_max_buy_premium"] + 1e-12:
                    status, reason = "溢价拦截", f"溢价超过 {p['qdii_max_buy_premium']:.1%}"
            if status == "候选":
                if not all(math.isfinite(x) for x in bar[:5]):
                    status, reason = "数据不足", "请补齐历史日线"
                elif bar.price < bar.stop or bar.below_twice or bar.price <= bar.ma or bar.score <= 0:
                    reasons = []
                    if bar.price < bar.stop:
                        reasons.append("跌破吊灯止损")
                    if bar.price <= bar.ma:
                        reasons.append("连续两日破均线" if bar.below_twice else "未站上均线")
                    if bar.score <= 0:
                        reasons.append("动量非正")
                    status, reason = "趋势/止损过滤", "、".join(reasons)
                elif tier == 2:
                    status, reason = "回撤清仓", "组合熔断，暂停权益持仓"
            candidates.append(Candidate(sym, bar, bar.score * factor, premium, status, reason))

        candidates.sort(key=lambda r: r.adjusted if math.isfinite(r.adjusted) else -math.inf, reverse=True)
        selected, groups = [], {}
        for row in candidates:
            if row.status != "候选":
                continue
            group = self.meta_map[row.symbol]["exposure_group"]
            if group in groups:
                row.status, row.reason = "同源互斥", f"同组已选 {groups[group]}"
            elif len(selected) < p["top_n"]:
                selected.append(row)
                groups[group] = row.symbol
                row.status = "入选目标仓位"
                row.reason = "回撤减半" if tier == 1 else "通过动量、均线与止损检查"

        weights = {}
        inverse_sum = sum(1 / r.bar.vol for r in selected)
        cap = (1.0, 0.5, 0.0)[tier]
        for row in selected:
            weight = min(p["max_single_weight"], cap / (row.bar.vol * inverse_sum))
            weights[row.symbol] = round(weight, 4)
        # 截断产生的余量转防御，不向其他风险资产再分配。
        spill = round(sum(weights.values()) - cap, 4)
        if spill > 0 and selected:
            last = max(weights, key=weights.get)
            weights[last] = round(weights[last] - spill, 4)
        defensive = round(1 - sum(weights.values()), 4)
        if defensive > 0:
            weights[self.defensive_sym] = defensive
        return candidates, weights


    def evaluate_snapshot(self, close_df: pd.DataFrame, high_df: pd.DataFrame, low_df: pd.DataFrame,
                          premium_map: dict[str, float | None], current_holdings: list[str],
                          current_drawdown: float = 0.0, *,
                          risk_exits: dict[str, str] | None = None) -> tuple[pd.DataFrame, dict[str, float]]:
        features = self._features(close_df, high_df, low_df, latest_only=True)
        rows, weights = self._decide(features, -1, set(current_holdings), premium_map,
                                     self._risk_tier(current_drawdown))
        data = []
        for row in rows:
            b, a = row.bar, self.meta_map[row.symbol]
            # Off-cycle exits use numeric risk predicates, independent of ranking,
            # translated diagnostics and the one-day MA entry filter.
            if risk_exits is not None and row.symbol in current_holdings:
                if self._premium_exit(row.premium):
                    risk_exits[row.symbol] = f"高溢价强平 · {row.premium:.2%}"
                elif self._stopped(b):
                    risk_exits[row.symbol] = "跌破吊灯止损" if b.price < b.stop else "连续两日破均线止损"
            prem = "待核验" if a.get("check_premium") else "—"
            if row.premium is not None and math.isfinite(row.premium):
                prem = f"{row.premium:.3%}"
            data.append({
                "代码": row.symbol, "名称": a["name"], "分组": a["exposure_group"],
                "最新价(CNY)": round(b.price, 3), "动量得分": round(b.score, 4),
                "含缓冲得分": round(row.adjusted, 4),
                f"MA{self.s_cfg['ma_window']}偏离": f"{b.price / b.ma - 1:+.2%}" if b.ma > 0 else "—",
                "吊灯止损线": round(b.stop, 3), "年化波动率": round(b.vol, 4),
                "QDII溢价": prem, "目标权重": weights.get(row.symbol, 0.0),
                "风控状态": row.status, "诊断明细": row.reason,
            })
        return pd.DataFrame(data), weights

    def analyze_portfolio_and_orders(
        self, holdings_df: pd.DataFrame, close_df: pd.DataFrame, target_weights: dict[str, float],
        extra_cash_cny: float = 0.0, *, buy_blocked: set[str] | None = None,
        forced_sells: set[str] | None = None,
    ) -> tuple[pd.DataFrame, pd.DataFrame, dict]:
        """基于实际资产生成差额单。按先卖后买顺序约束可用资金，禁止负现金、超卖。"""
        cash = max(float(extra_cash_cny), 0.0)
        if not math.isfinite(cash) or not all(math.isfinite(w) and 0 <= w <= 1 for w in target_weights.values()):
            raise ValueError("现金和目标权重必须有效。")
        if sum(target_weights.values()) > 1.000001:
            raise ValueError("目标权重合计不能超过 100%。")
        latest = close_df.iloc[-1] if not close_df.empty else pd.Series(dtype=float)
        prices = {k: float(v) for k, v in latest.items() if pd.notna(v) and np.isfinite(v) and v > 0}
        held, pos, pnl = {}, [], 0.0
        missing = []
        for sym, qty, cost in clean_holdings(holdings_df).itertuples(index=False, name=None):
            if sym not in prices:
                missing.append(sym)
                continue
            meta = self.meta_map.get(sym, {"name": sym, "exposure_group": "OTHER"})
            mv = prices[sym] * qty
            profit = mv - cost * qty if cost else 0.0
            held[sym] = (qty, mv)
            pnl += profit
            pos.append({"代码": sym, "名称": meta["name"], "分组": meta.get("exposure_group", "DEFENSIVE"),
                        "持有份额": qty, "最新价(CNY)": round(prices[sym], 3), "成本价(CNY)": round(cost, 4),
                        "当前市值(CNY)": round(mv, 2), "浮动盈亏(CNY)": round(profit, 2),
                        "收益率": f"{profit / (cost * qty):+.2%}" if cost else "—"})
        total = sum(v for _, v in held.values())
        equity = total + cash
        pos_df = pd.DataFrame(pos)
        if pos:
            pos_df["当前权重"] = [f"{held[r['代码']][1] / equity:.1%}" for r in pos]
        pos_df.attrs["missing"] = missing
        threshold = max(equity * 0.01, 500.0)
        summary = {"持仓总市值 (CNY)": f"¥{total:,.0f}", "可用现金 (CNY)": f"¥{cash:,.0f}",
                   "账户总资产 (CNY)": f"¥{equity:,.0f}", "持仓总浮盈 (CNY)": f"¥{pnl:+,.0f}"}
        order_cols = ["操作", "代码", "名称", "当前市值(CNY)", "目标权重", "目标市值(CNY)",
                      "差额金额(CNY)", "建议股数/份数", "预计成交额(CNY)", "说明"]
        orders = []
        unavailable = set(target_weights) - set(prices)
        if equity and not missing and not unavailable:
            plan = []
            for sym in sorted(held.keys() | target_weights.keys()):
                qty, value = held.get(sym, (0, 0))
                weight = target_weights.get(sym, 0.0)
                delta = weight * equity - value
                plan.append((delta, sym, value, weight, qty))
            for delta, sym, value, weight, qty in sorted(plan):
                px = prices[sym]
                meta = self.meta_map.get(sym, {"market": "US", "name": sym})
                lot = 100 if meta["market"] == "CN" else int(meta.get("lot_size", 1))
                force = sym in (forced_sells or set()) and delta < 0
                unit_count = abs(delta) / px
                shares = math.floor(unit_count / lot + 1e-9) * lot if lot > 1 else round(unit_count)
                action, note = "持有免调", ""
                if abs(delta) < threshold and not force:
                    shares, note = 0, "低于免调门槛"
                elif delta > 0 and sym in (buy_blocked or set()):
                    shares, note = 0, "溢价限制加仓"
                elif delta < 0:
                    shares = min(shares, math.floor(qty / lot) * lot)
                    if shares:
                        action = "卖出"
                        cash += shares * px
                        note = "强制退出" if force else ""
                    if weight == 0 and shares < qty:
                        note = "剩余零股需人工核对"
                else:
                    affordable = math.floor((cash / px + 1e-9) / lot) * lot
                    shares = min(shares, affordable)
                    # 美港股差额四舍五入时，不能因多买一股突破单标的上限。
                    if sym != self.defensive_sym:
                        headroom = max(equity * self.s_cfg["max_single_weight"] - value, 0.0)
                        allowed = math.floor(headroom / (px * lot) + 1e-9) * lot
                        if shares > allowed:
                            shares, note = allowed, "按单标的上限取整"
                    if shares:
                        action = "买入"
                        cash -= shares * px
                if not shares and not note:
                    note = "不足交易单位或现金不足"
                amount = px * shares * (-1 if action == "卖出" else 1)
                orders.append([action, sym, meta["name"], round(value, 2), f"{weight:.1%}",
                               round(weight * equity, 2), round(delta, 2), shares, round(amount, 2), note])
        orders.sort(key=lambda row: ({"卖出": 0, "买入": 1, "持有免调": 2}[row[0]],
                                     row[1] not in (forced_sells or set()), row[6]))
        orders_df = pd.DataFrame(orders, columns=order_cols)
        orders_df.attrs.update(missing=sorted(set(missing) | unavailable), cash_after=cash, threshold=threshold)
        return pos_df, orders_df, summary


    @staticmethod
    def _series(series: pd.Series) -> pd.Series:
        s = pd.to_numeric(series, errors="coerce").dropna().astype(float)
        s = s[np.isfinite(s) & (s > 0)].sort_index()
        if not isinstance(s.index, pd.DatetimeIndex):
            s.index = pd.to_datetime(s.index)
        return s[~s.index.duplicated(keep="last")]

    @staticmethod
    def calc_yearly_normalized_curves(series: pd.Series) -> pd.DataFrame:
        s = QuantEngine._series(series)
        curves = {}
        for year, group in s.groupby(s.index.year):
            if len(group) >= 10:
                curves[str(year)] = pd.Series((group / group.iloc[0]).to_numpy(), index=range(1, len(group) + 1))
        # 矩形数值表尾部用末值填充，图表仅绘制有效区间，不延长未结束的年份。
        result = pd.DataFrame(curves).ffill()
        result.index.name = "年内交易日序号"
        result.attrs["lengths"] = {k: len(v) for k, v in curves.items()}
        return result

    @staticmethod
    def calc_monthly_returns_matrix(nav_series: pd.Series, initial_nav: float | None = None) -> pd.DataFrame:
        nav = QuantEngine._series(nav_series)
        labels = [f"{i}月" for i in range(1, 13)]
        if nav.empty:
            return pd.DataFrame(columns=labels + ["全年"], dtype=float)
        month_end = nav.groupby(nav.index.to_period("M")).last()
        previous = month_end.shift(1)
        if initial_nav is not None and (not math.isfinite(initial_nav) or initial_nav <= 0):
            raise ValueError("初始净值须为正数。")
        previous.iloc[0] = nav.iloc[0] if initial_nav is None else initial_nav
        returns = month_end / previous - 1
        data = pd.DataFrame({"year": returns.index.year, "month": returns.index.month, "ret": returns.values})
        matrix = data.pivot(index="year", columns="month", values="ret").reindex(columns=range(1, 13))
        missing = [(int(y), f"{m}月") for y in matrix.index for m in matrix.columns if pd.isna(matrix.at[y, m])]
        matrix = matrix.fillna(0.0)
        matrix.columns = labels
        matrix["全年"] = (matrix + 1).prod(axis=1) - 1
        matrix.attrs["unobserved"] = missing
        return matrix

    @staticmethod
    def run_monte_carlo_forecast(series: pd.Series, horizon_days: int = 63, n_sims: int = 1000,
                                 lookback_days: int = 252, seed: int = 42) -> tuple[pd.DataFrame, dict]:
        if horizon_days < 1 or n_sims < 1 or lookback_days < 2:
            raise ValueError("推演天数、路径数或历史窗口无效。")
        s = QuantEngine._series(series).tail(lookback_days)
        if len(s) < 2:
            raise ValueError("推演至少需要两笔正收盘价。")
        returns = np.diff(np.log(s.to_numpy()))
        mu = returns.mean()
        sigma = returns.std(ddof=1) if len(returns) > 1 else 0.0
        rng = np.random.default_rng(seed)
        shocks = rng.normal(mu, sigma, (horizon_days, n_sims))
        paths = s.iloc[-1] * np.exp(np.cumsum(shocks, axis=0))
        if not np.isfinite(paths).all():
            raise ValueError("价格或波动率异常，无法推演。")
        dates = pd.bdate_range(start=s.index[-1] + pd.Timedelta(days=1), periods=horizon_days)
        q = np.percentile(paths, [10, 25, 50, 75, 90], axis=1)
        fan = pd.DataFrame(q.T, index=dates, columns=["P10", "P25", "P50", "P75", "P90"])
        end = fan.iloc[-1] / s.iloc[-1] - 1
        stats = {"中位预期 (P50)": f"{end.P50:+.2%}", "乐观上沿 (P90)": f"{end.P90:+.2%}",
                 "悲观下沿 (P10)": f"{end.P10:+.2%}", "正收益概率": f"{(paths[-1] > s.iloc[-1]).mean():.1%}"}
        return fan, stats


    @staticmethod
    def rebalance_dates(dates: pd.DatetimeIndex, freq: str) -> set[pd.Timestamp]:
        if freq not in {"W-FRI", "ME", "M"}:
            raise ValueError("调仓频率须为 W-FRI 或 ME。")
        # 周期标签只用于分组。取组内实际最后交易日，而非周五或月末的日历标签。
        period = dates.to_period("W-FRI" if freq == "W-FRI" else "M")
        return set(dates[~period.duplicated(keep="last")])

    def run_backtest(self, close_df: pd.DataFrame, high_df: pd.DataFrame, low_df: pd.DataFrame,
                     rebalance_freq: str = "W-FRI") -> tuple[pd.DataFrame, dict]:
        p = self.s_cfg
        close = close_df.sort_index().dropna(how="all")
        if not isinstance(close.index, pd.DatetimeIndex) or not close.index.is_unique:
            raise ValueError("回测须提供无重复交易日的 DatetimeIndex。")
        warmup = max(30, p["momentum_window"], p["ma_window"], p["vol_window"], p["atr_window"])
        if len(close) <= warmup + 1:
            raise ValueError(f"历史样本不足，至少需要 {warmup + 2} 个交易日。")
        dates = close.index
        schedule = self.rebalance_dates(dates, rebalance_freq)
        features = self._features(close, high_df, low_df)
        returns = close.ffill().pct_change(fill_method=None).replace([np.inf, -np.inf], np.nan).fillna(0)
        daily = {sym: returns[sym].to_numpy() for sym in returns}
        nav = risk_peak = lifetime_peak = 1.0
        weights = {self.defensive_sym: 1.0}
        tier = remaining = 0
        events = []
        for i in range(warmup, len(dates)):
            date = dates[i]
            # 昨日收盘后持有的份额先结算今日收益。非调仓日允许权重自然漂移。
            marked = {k: w * (1 + daily[k][i] if k in daily else 1) for k, w in weights.items()}
            growth = sum(marked.values())
            if growth <= 0 or not math.isfinite(growth):
                raise ValueError(f"{date:%Y-%m-%d} 组合净值无效，请检查行情。")
            nav *= growth
            weights = {k: v / growth for k, v in marked.items() if v > 0}
            risk_peak = max(risk_peak, nav)
            risk_dd = 1 - nav / risk_peak
            held = set(weights) - {self.defensive_sym}
            event = ""
            if tier == 2:
                # t 日收盘退出，完整持有防御资产 t+1 ... t+N，t+N 收盘重新评估。
                remaining -= 1
                if remaining == 0:
                    risk_peak, risk_dd, tier, event = nav, 0.0, 0, "冷静期满"
            else:
                current = self._risk_tier(risk_dd)
                if current == 2:
                    remaining, event = p["dd_cooldown_days"], "回撤清仓"
                elif current == 1 and tier == 0:
                    event = "回撤减半"
                tier = current
                if not event and date in schedule:
                    event = "定期调仓"
                if not event and any(k in features and self._stopped(features[k][i]) for k in held):
                    event = "日频止损"

            turnover = fee = 0.0
            if event:
                # 历史没有日频 IOPV。空映射明确跳过溢价信号，不注入今天的估值。
                while True:
                    _, target = self._decide(features, i, held, {}, tier)
                    traded = 0.5 * sum(abs(target.get(k, 0) - weights.get(k, 0))
                                       for k in weights.keys() | target.keys())
                    turnover += traded
                    cost = traded * p["fee_rate"]
                    fee += (1 - fee) * cost
                    nav *= 1 - cost
                    weights = target
                    # 当日费用也可能跨过回撤阈值。级别只能上升，最多再执行两次。
                    after_fee = self._risk_tier(1 - nav / risk_peak)
                    if after_fee <= tier:
                        break
                    tier = after_fee
                    held = set(weights) - {self.defensive_sym}
                    if tier == 2:
                        remaining, event = p["dd_cooldown_days"], "回撤清仓"
                    else:
                        event = "回撤减半"
            lifetime_peak = max(lifetime_peak, nav)
            events.append({
                "date": date, "nav": nav, "drawdown": nav / lifetime_peak - 1,
                "risk_drawdown": nav / risk_peak - 1, "risk_tier": tier, "cooldown_left": remaining,
                "risk_weight": 1 - weights.get(self.defensive_sym, 0.0), "event": event,
                "turnover": turnover, "fee": fee,
                **{f"weight_{k}": weights.get(k, 0.0) for k in self.meta_map},
            })
        result = pd.DataFrame(events).set_index("date")
        years = max((result.index[-1] - result.index[0]).days / 365.25, 0.1)
        cagr = result.nav.iloc[-1] ** (1 / years) - 1
        changes = result.nav / result.nav.shift(1, fill_value=1.0) - 1
        volatility = changes.std()
        sharpe = changes.mean() * np.sqrt(252) / volatility if volatility > 1e-12 else 0.0
        metrics = {"年化收益率 (CAGR)": f"{cagr:.2%}", "最大回撤 (MaxDD)": f"{result.drawdown.min():.2%}",
                   "夏普比率 (Sharpe)": f"{sharpe:.2f}", "年均双边换手": f"{result.turnover.sum() / years:.1f}x"}
        return result, metrics
