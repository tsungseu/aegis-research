"""在项目根目录运行 python -m tests.verify_market。仅 --update 选项会写入实时数据。"""
from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
import pandas as pd

from src.data_manager import DataManager
from src.strategy_engine import QuantEngine


def read_series(path: Path) -> pd.DataFrame:
    if not path.is_file():
        raise FileNotFoundError(f"缺少 {path.name}，请先在终端更新行情或加 --update 运行。")
    data = pd.read_parquet(path).set_index("date")
    if (data.empty or not isinstance(data.index, pd.DatetimeIndex) or data.index.hasnans
            or not data.index.is_unique or not data.index.is_monotonic_increasing):
        raise ValueError(f"{path.name} 日期缺失、重复或未排序。")
    return data


def verify(dm: DataManager) -> None:
    """直接按各原币日线与当日可用汇率复算，独立于 DuckDB 查询和策略引擎。"""
    rates = {}
    for _, key, _ in dm.fx_pairs:
        s = read_series(dm.fx_dir / f"{key.upper()}.parquet")[key]
        if not (np.isfinite(s) & (s > 0)).all():
            raise ValueError(f"{key} 汇率异常。")
        rates[key[:3].upper()] = s
        print(f"{key.upper()}  {len(s):,} 日  截至 {s.index[-1]:%Y-%m-%d}")

    panels = dict(zip(("open", "close", "high", "low"), dm.load_aligned_cny_panels(), strict=True))
    close = panels["close"]
    if close.empty or not close.index.is_unique or not close.index.is_monotonic_increasing:
        raise ValueError("CNY 面板日期不完整。")
    for warning in dm.warnings:
        print(f"提示  {warning}")
    for frame in panels.values():
        pd.testing.assert_index_equal(frame.index, close.index)
        pd.testing.assert_index_equal(frame.columns, close.columns)

    calendar = pd.DatetimeIndex([])
    for asset in dm.all_assets:
        sym, currency = asset["symbol"], asset["currency"]
        raw = read_series(dm.market_dir / f"{sym}.parquet")
        if not raw.symbol.eq(sym).all():
            raise ValueError(f"{sym} 的文件中有其他代码。")
        if not (np.isfinite(raw[list(panels)]) & (raw[list(panels)] > 0)).all().all():
            raise ValueError(f"{sym} 存在非正或无效价格。")
        if ((raw.high < raw[["open", "close"]].max(axis=1)).any()
                or (raw.low > raw[["open", "close"]].min(axis=1)).any()):
            raise ValueError(f"{sym} 开收盘与高低价不一致。")
        usable_dates = raw.index
        if currency != "CNY":
            usable_dates = usable_dates[usable_dates >= rates[currency].index[0]]
        calendar = calendar.union(usable_dates)
        rate = 1.0 if currency == "CNY" else rates[currency].reindex(close.index, method="ffill")
        for field, frame in panels.items():
            expected = raw[field].reindex(close.index, method="ffill") * rate * asset.get("price_scale", 1)
            np.testing.assert_allclose(frame[sym], expected, rtol=1e-11, atol=1e-12, equal_nan=True,
                                       err_msg=f"{sym} {field} 折算不符")
        np.testing.assert_array_equal(dm.sessions[sym], close.index.isin(usable_dates))
        print(f"{sym:10s}  {currency}  {len(raw):,} 日  截至 {raw.index[-1]:%Y-%m-%d}")
    np.testing.assert_array_equal(close.index, calendar)
    print(f"通过  {len(close):,} 个合并交易日，{close.shape[1] * len(panels)} 条人民币价格序列。")

    engine = QuantEngine(dm.cfg, dm.sessions)
    if dm.cfg.get("watch_only"):
        # 独立从策略标的真实交易日重建日历，不使用研究工作区的过滤函数。
        codes = [*engine.meta_map]
        dates = dm.sessions.index[dm.sessions[codes].any(axis=1)]
        panels = {k: frame.loc[dates, codes] for k, frame in panels.items()}
        close = panels["close"]
    for freq in ("W-FRI", "ME"):
        bt, _ = engine.run_backtest(close, panels["high"], panels["low"], freq)
        if not np.isfinite(bt.select_dtypes("number")).all().all():
            raise ValueError(f"{freq} 回测出现无效数值。")
        weights = bt.filter(like="weight_").rename(columns=lambda s: s.removeprefix("weight_"))
        np.testing.assert_allclose(weights.sum(axis=1), 1.0)
        np.testing.assert_allclose(bt.loc[bt.risk_tier.eq(2), "risk_weight"], 0.0)
        for group in {a["exposure_group"] for a in engine.universe}:
            symbols = [a["symbol"] for a in engine.universe if a["exposure_group"] == group]
            if weights[symbols].gt(0).sum(axis=1).gt(1).any():
                raise ValueError(f"{freq} 发现同组重复持仓 {group}。")
        previous = weights.shift(1, fill_value=0.0)
        previous.loc[previous.index[0], engine.defensive_sym] = 1.0
        returns = (previous * close.pct_change(fill_method=None).loc[bt.index]).sum(axis=1)
        np.testing.assert_allclose(((1 + returns) * (1 - bt.fee)).cumprod(), bt.nav, rtol=1e-10)
        mat = engine.calc_monthly_returns_matrix(bt.nav, initial_nav=1.0)
        np.testing.assert_allclose((1 + mat["全年"]).prod(), bt.nav.iloc[-1], rtol=1e-10)
        print(f"通过  {freq}  {len(bt):,} 日逐日对账、同源互斥、熔断仓位和月度复利。")


def main() -> None:
    parser = argparse.ArgumentParser(description="核验本地行情、汇率、折算与回测账目")
    parser.add_argument("--update", action="store_true", help="核验前联网增量更新默认数仓")
    dm = DataManager()
    if parser.parse_args().update:
        logs = dm.update_all_data(progress=lambda i, n, line: print(f"{i}/{n}  {line}", flush=True))
        if not all(line.startswith("✓") for line in logs):
            raise SystemExit("部分行情未同步，请查看 data/sync_log.json。")
    verify(dm)


if __name__ == "__main__":
    main()
