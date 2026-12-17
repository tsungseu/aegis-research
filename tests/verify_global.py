"""可选联网验收。使用临时配置、临时数仓和空台账，不修改自己的自选或组合。"""
from __future__ import annotations

import argparse
import logging
import shutil
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import pandas as pd

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from src.data_manager import ROOT, DataManager
from src.listing import configure_etf, preview_etf
from src.markets import CATALOG, discover, fx_pair

TICKERS = ("1306.T", "SXR8.DE", "ISF.L", "CSPX.L", "VFV.TO", "A200.AX", "ES3.SI",
           "0050.TW", "069500.KS", "2800.HK", "159915.SZ", "159941.SZ", "NIFTYBEES.NS", "VOO",
           "1321.T", "EXS1.DE", "XIC.TO", "CAC.PA", "IWDA.AS", "BOVA11.SA", "CSSPX.MI",
           "CSSMI.SW", "LYXIB.MC", "XACT-SVERIGE.ST", "XACTC25.CO", "SLG-OMXH25.HE",
           "OBXD.OL", "FNZ.NZ", "NAFTRACISHRS.MX", "STX40.JO", "0820EA.KL", "TDEX.BK",
           "XIIT.JK", "ETFBW20TR.WA")


def verify_one(ticker: str, incremental: bool = True) -> str:
    with tempfile.TemporaryDirectory() as scratch:
        path = shutil.copyfile(ROOT / "config/universe.yaml", Path(scratch) / "funds.yaml")
        dm = DataManager(path, scratch)
        # 只改临时配置，允许对已加入自选的代码重新验证。
        for key in ("universe", "watch_only"):
            dm.cfg[key] = [a for a in dm.cfg.get(key, []) if a["symbol"] != ticker]
        dm.save_config()
        info = preview_etf(ticker)
        assert info["symbol"] == ticker and info["last"] > 0 and info["days"] > 0
        configure_etf(dm, {"symbol": ticker, "strategy": False}, new=True)
        dm = DataManager(path, scratch)
        asset = next(a for a in dm.cfg["watch_only"] if a["symbol"] == ticker)
        assert ticker not in {a["symbol"] for a in dm.cfg["universe"]}
        assert info["currency"] == asset["currency"]
        ccy = asset["currency"]
        extra = ""
        if incremental:
            start = info["first"]
            line = dm._update_one(ticker, asset["market"], start)
            assert line.startswith("✓"), line
            extra = " · 增量通过"
        raw = pd.read_parquet(dm._parquet_path(ticker)).set_index("date").sort_index()
        assert raw.index.is_unique and not raw.empty
        rates = 1.0
        if ccy != "CNY":
            _, key, _ = fx_pair(ccy)
            rate = pd.read_parquet(dm.fx_dir / f"{key.upper()}.parquet").set_index("date")[key].sort_index()
            assert rate.index.is_unique and (rate > 0).all()
            rates = rate.reindex(raw.index, method="ffill")
        for field, panel in zip(("open", "close", "high", "low"), dm.load_aligned_cny_panels(), strict=True):
            expected = raw[field].mul(rates).mul(.01 if info["quote_unit"] in {"GBp", "GBX", "ZAc", "ZAC", "ILA"} else 1)
            expected = expected.dropna()
            assert not expected.empty and expected.index.equals(panel.index)
            np.testing.assert_allclose(expected, panel[ticker], rtol=1e-10)
        return f"{ticker} · {info['quote_unit']} → {ccy} → CNY · {len(raw):,} 日 · {raw.index[-1].date()}{extra}"


def main() -> None:
    parser = argparse.ArgumentParser(description="隔离验证全球 ETF 与汇率")
    parser.add_argument("symbols", nargs="*", default=list(TICKERS))
    parser.add_argument("--skip-incremental", action="store_true", help="只验证首次下载和折算")
    args = parser.parse_args()
    logging.getLogger("yfinance").setLevel(logging.CRITICAL)
    assert "XIC.TO" not in CATALOG
    hit = discover("XIC.TO")
    if not any(a["symbol"] == "XIC.TO" for a in hit["hits"]):
        raise SystemExit("在线搜索 XIC.TO 失败，请检查搜索源。" + hit["warning"])
    print("✓ 非内置代码 XIC.TO 在线搜索通过")
    try:
        preview_etf("AAPL")
    except ValueError as exc:
        if "未识别为交易所交易基金" not in str(exc):
            raise
    else:
        raise AssertionError("股票被误当成 ETF。")
    print("✓ 已排除普通股票")
    failed = []
    with ThreadPoolExecutor(max_workers=3) as pool:
        pending = {s: pool.submit(verify_one, s, not args.skip_incremental) for s in args.symbols}
        for s, result in pending.items():
            try:
                print("✓", result.result(), flush=True)
            except Exception as exc:
                print("×", s, type(exc).__name__, str(exc)[:230], flush=True)
                failed.append(s)
    print(f"通过 {len(args.symbols) - len(failed)}/{len(args.symbols)}")
    if failed:
        raise SystemExit("待复核 " + " ".join(failed))


if __name__ == "__main__":
    main()

