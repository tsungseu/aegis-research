"""TradingView Dark Pro 配色的 Plotly 图表工厂，不依赖 Streamlit 会话。"""
from __future__ import annotations

from html import escape

import numpy as np
import pandas as pd
import plotly.graph_objects as go
from plotly.subplots import make_subplots

from .strategy_engine import QuantEngine

CANVAS, SURFACE, GRID = "#131722", "#1E222D", "#2A2E39"
BLUE, BULL, BEAR, WARN = "#2962FF", "#089981", "#F23645", "#FF9800"
TEXT, MUTED = "#D1D4DC", "#787B86"
FONT = 'Segoe UI, Microsoft YaHei UI, PingFang SC, sans-serif'
PALETTE = [BLUE, BULL, WARN, "#26C6DA", "#49A8E7", "#9969E8", "#D96894", MUTED]


def apply_tv_dark_layout(fig: go.Figure, height: int = 420) -> go.Figure:
    fig.update_layout(
        template="plotly_dark", height=height, paper_bgcolor=SURFACE, plot_bgcolor=CANVAS,
        font=dict(family=FONT, size=12, color=TEXT), hovermode="x unified",
        hoverlabel=dict(bgcolor=CANVAS, bordercolor=GRID, font_color=TEXT, namelength=-1),
        margin=dict(l=8, r=12, t=36, b=12), dragmode="zoom",
        legend=dict(orientation="h", y=1.02, yanchor="bottom", x=0, xanchor="left",
                    bgcolor="rgba(30,34,45,0)", font=dict(size=12, color=TEXT)),
    )
    fig.update_xaxes(gridcolor=GRID, zerolinecolor=GRID, linecolor=GRID, tickfont_color=MUTED,
                     automargin=True, ticklen=4, ticks="outside", tickcolor=GRID)
    fig.update_yaxes(gridcolor=GRID, zerolinecolor=GRID, linecolor=GRID, tickfont_color=MUTED,
                     automargin=True, ticklen=4, ticks="outside", tickcolor=GRID)
    return fig


def exposure_chart(positions: pd.DataFrame, cash: float) -> go.Figure:
    groups = positions.groupby("分组")["当前市值(CNY)"].sum().sort_values(ascending=False)
    value = groups.sum()
    if cash > 0:
        groups.loc["可用现金"] = cash
    labels = [escape(str(k)) for k in groups.index]
    colors = [MUTED if k == "可用现金" else PALETTE[i % len(PALETTE)] for i, k in enumerate(groups.index)]
    fig = go.Figure(go.Pie(
        labels=labels, values=groups.values, hole=0.72, sort=False, direction="clockwise", textinfo="none",
        marker=dict(colors=colors, line=dict(width=2, color=SURFACE)),
        hovertemplate="%{label}<br>¥%{value:,.2f} · %{percent:.1%}<extra></extra>",
        domain={"x": [0.0, 0.49], "y": [0.05, 0.95]}))
    apply_tv_dark_layout(fig, 302)
    fig.update_layout(hovermode="closest", margin=dict(l=0, r=0, t=0, b=0), showlegend=False)
    fig.add_annotation(x=0.245, y=0.5, xref="paper", yref="paper", xanchor="center", showarrow=False,
                       text=f"总敞口<br><b>¥{value:,.0f}</b>", font=dict(size=13, color=TEXT))
    for i, (label, amount) in enumerate(zip(labels, groups)):
        y = 0.5 + ((len(labels) - 1) / 2 - i) * min(0.135, 0.9 / len(labels))
        common = dict(y=y, xref="paper", yref="paper", yanchor="middle", showarrow=False)
        fig.add_annotation(x=0.51, xanchor="left", text=f'<span style="color:{colors[i]}">●</span>  {label}',
                           font_size=12, **common)
        fig.add_annotation(x=0.995, xanchor="right", text=f"<b>{amount / groups.sum():.1%}</b>",
                           font_size=12, **common)
    return fig


def correlation_chart(close: pd.DataFrame, symbols: list[str]) -> go.Figure:
    corr = close[symbols].pct_change(fill_method=None).tail(60).corr(min_periods=3)
    labels = [s.replace(".SH", "").replace(".SZ", "") for s in symbols]
    fig = go.Figure(go.Heatmap(
        z=corr.to_numpy(), x=labels, y=labels, zmin=-1, zmax=1,
        colorscale=[[0, "#3658D8"], [0.5, "#333A4B"], [1, "#CB4556"]],
        xgap=2, ygap=2, hoverongaps=False,
        texttemplate="%{z:.2f}" if len(labels) < 10 else None,
        textfont=dict(size=12, color="#F0F3FA"),
        hovertemplate="%{x} × %{y}<br>相关系数 %{z:.3f}<extra></extra>",
        colorbar=dict(orientation="h", x=0.5, y=-0.02, yanchor="top", len=0.56, thickness=8,
                      tickvals=[-1, 0, 1], outlinewidth=0)))
    apply_tv_dark_layout(fig, 302)
    fig.update_layout(hovermode="closest", margin=dict(l=0, r=0, b=0, t=4))
    fig.update_xaxes(type="category", side="top", tickangle=-40 if len(labels) > 6 else 0, tickfont_size=10)
    fig.update_yaxes(type="category", autorange="reversed", tickfont_size=10)
    return fig


def candle_chart(engine: QuantEngine, panels: tuple, volume: pd.DataFrame, sym: str,
                 days: int = 180) -> go.Figure:
    opened, close, high, low = panels
    c = engine.trading_prices(close, sym)
    p = engine.s_cfg
    h, l = high.loc[c.index, sym], low.loc[c.index, sym]
    ma = c.rolling(p["ma_window"]).mean()
    stop = engine.calc_chandelier_series(c, h, l, p["atr_window"], p["chandelier_k"])
    t = c.tail(days).index
    o = opened.loc[t, sym]
    # 连续序号压缩周末、假期，保留本交易所的真实日线。
    dates = t.strftime("%Y-%m-%d").tolist()
    fig = make_subplots(rows=2, cols=1, shared_xaxes=True, row_heights=[0.81, 0.19], vertical_spacing=0.015)
    fig.add_trace(go.Candlestick(
        x=dates, open=o, high=h.loc[t], low=l.loc[t], close=c.loc[t],
        increasing=dict(line=dict(color=BULL, width=1), fillcolor=BULL),
        decreasing=dict(line=dict(color=BEAR, width=1), fillcolor=BEAR), name=f"{sym} · CNY"), 1, 1)
    for series, name, color, dash in [(ma, f"MA{p['ma_window']}", BLUE, "solid"),
                                      (stop, "吊灯止损", BEAR, "dash")]:
        fig.add_trace(go.Scatter(x=dates, y=series.loc[t], name=name, mode="lines",
                                 line=dict(color=color, width=1.7, dash=dash), hovertemplate="%{y:,.3f}"), 1, 1)
    colors = np.where(c.loc[t] >= o, "rgba(8,153,129,.62)", "rgba(242,54,69,.62)")
    fig.add_trace(go.Bar(x=dates, y=volume.loc[t, sym], marker_color=colors,
                         name="成交量", hovertemplate="%{y:,.0f}"), 2, 1)
    apply_tv_dark_layout(fig, 418)
    fig.update_layout(xaxis_rangeslider_visible=False, hoversubplots="axis", bargap=0.15)
    fig.update_yaxes(side="right")
    fig.update_yaxes(tickformat=",.3f", row=1, col=1)
    fig.update_xaxes(type="category", tickmode="array", tickvals=dates[::max(1, len(t) // 8)])
    return fig


def yearly_chart(curves: pd.DataFrame) -> go.Figure:
    fig = go.Figure()
    palette = [BEAR, BULL, BLUE, "#AB67D5", "#26C6DA", "#A1A9BD"]
    for i, yr in enumerate(curves.columns):
        series = curves[yr].iloc[:curves.attrs["lengths"][yr]]
        latest = i == len(curves.columns) - 1
        fig.add_trace(go.Scatter(
            x=series.index, y=series.values, mode="lines", name=f"{yr}年",
            line=dict(color="#F4C65A" if latest else palette[i % len(palette)], width=2.5 if latest else 1.65),
            hovertemplate="%{y:.3f}"))
    apply_tv_dark_layout(fig, 330)
    fig.update_xaxes(title="年内交易日序号", title_font_size=12)
    fig.update_yaxes(tickformat=".2f")
    fig.add_hline(y=1, line_color=MUTED, line_width=1, line_dash="dot")
    return fig


def fan_chart(series: pd.Series, fan: pd.DataFrame) -> go.Figure:
    recent = series.dropna().tail(90)
    last = recent.iloc[-1]
    start = recent.index[-1]
    x = [start, *fan.index]
    fig = go.Figure(go.Scatter(x=recent.index, y=recent.values, mode="lines", name="历史价格",
                               line=dict(color="#F0F3FA", width=1.9), hovertemplate="%{y:,.3f}"))
    for col, fill, alpha in [("P90", False, 0), ("P10", True, 0.17), ("P75", False, 0),
                             ("P25", True, 0.30), ("P50", False, 0)]:
        median = col == "P50"
        fig.add_trace(go.Scatter(
            x=x, y=[last, *fan[col]], mode="lines", name=col,
            fill="tonexty" if fill else None, fillcolor=f"rgba(41,98,255,{alpha})",
            line=dict(color="#588BFF" if median else BLUE, width=2.3 if median else 1.3,
                      dash="dot" if median else "solid"), hovertemplate="%{y:,.3f}"))
        if col in {"P10", "P90", "P50"}:
            fig.add_annotation(x=fan.index[-1], y=fan[col].iloc[-1], text=f"{col}  {fan[col].iloc[-1]:,.2f}",
                               xanchor="left", font_size=11, showarrow=False, xshift=3)
    fig.add_vline(x=start, line=dict(color=MUTED, width=1, dash="dot"))
    fig.add_hline(y=last, line=dict(color=MUTED, width=1, dash="dot"))
    apply_tv_dark_layout(fig, 288)
    fig.update_layout(showlegend=False, margin=dict(l=0, r=95, t=14, b=8))
    fig.update_xaxes(tickformat="%y-%m", nticks=5)
    return fig


def backtest_chart(result: pd.DataFrame, close: pd.DataFrame) -> go.Figure:
    fig = make_subplots(rows=2, cols=1, shared_xaxes=True, row_heights=[0.72, 0.28], vertical_spacing=0.055)
    fig.add_trace(go.Scatter(x=result.index, y=result.nav, name=f"轮动策略  {result.nav.iloc[-1]:.3f}",
                             mode="lines", line=dict(color=BLUE, width=2.6), hovertemplate="%{y:.4f}"), 1, 1)
    for sym, color in [("SPY", WARN), ("510300.SH", MUTED)]:
        if sym not in close:
            continue
        s = close[sym].reindex(result.index).dropna()
        if s.empty or s.iloc[0] <= 0:
            continue
        bench = s / s.iloc[0]
        fig.add_trace(go.Scatter(x=s.index, y=bench.values, mode="lines",
                                 name=f"{sym}  {bench.iloc[-1]:.3f}", hovertemplate="%{y:.4f}",
                                 line=dict(color=color, width=1.7, dash="dot")), 1, 1)
    fig.add_trace(go.Scatter(x=result.index, y=result.drawdown, mode="lines", name="历史回撤",
                             fill="tozeroy", fillcolor="rgba(242,54,69,0.24)",
                             hovertemplate="%{y:.2%}", line=dict(color=BEAR, width=1.4)), 2, 1)
    low = result.drawdown.idxmin()
    worst = result.at[low, "drawdown"]
    fig.add_annotation(x=low, y=worst, text=f"最大回撤  {worst:.2%}", ax=-45 if low > result.index[len(result)//2] else 45,
                       ay=-20, font_size=11, font_color=BEAR, arrowcolor=BEAR, arrowwidth=1,
                       bgcolor=SURFACE, borderpad=3, row=2, col=1)
    apply_tv_dark_layout(fig, 438)
    fig.update_layout(hoversubplots="axis", margin=dict(l=6, r=6, t=30, b=2))
    fig.update_yaxes(side="right")
    fig.update_yaxes(tickformat=".2f", row=1, col=1)
    fig.update_yaxes(tickformat=".1%", nticks=4, row=2, col=1)
    fig.update_xaxes(showspikes=True, spikemode="across", spikesnap="cursor", spikethickness=1, tickformat="%Y-%m",
                     spikecolor=MUTED, hoverformat="%Y-%m-%d")
    return fig


def monthly_chart(matrix: pd.DataFrame) -> go.Figure:
    # 未观测月只留暗色空格。年度收益独立计算，不将空月解释为实际零收益。
    data = matrix.copy()
    for year, col in matrix.attrs.get("unobserved", []):
        data.at[year, col] = np.nan
    text = [["" if pd.isna(val) else f"{val:+.1%}" for val in row] for row in data.to_numpy()]
    monthly = np.abs(data.iloc[:, :12].to_numpy())
    limit = max(float(np.nanpercentile(monthly, 90)) if np.isfinite(monthly).any() else 0.0, 0.01)
    fig = go.Figure(go.Heatmap(
        z=data.to_numpy(), x=data.columns, y=[str(y) for y in data.index], text=text, texttemplate="%{text}",
        zmin=-limit, zmax=limit, showscale=False, xgap=5, ygap=5, hoverongaps=False,
        colorscale=[[0, "#B52A3A"], [0.25, "#702B38"], [0.5, SURFACE], [0.75, "#115F56"], [1, BULL]],
        hovertemplate="%{y}年 · %{x}  %{z:+.2%}<extra></extra>", textfont=dict(color="#F0F3FA", size=12)))
    apply_tv_dark_layout(fig, 50 + 40 * len(matrix))
    fig.update_layout(hovermode="closest", margin=dict(l=2, r=4, t=5, b=0))
    fig.update_xaxes(side="top", type="category", showgrid=False, ticks="", tickfont_color=TEXT)
    fig.update_yaxes(autorange="reversed", type="category", showgrid=False, ticks="", tickfont_color=TEXT)
    return fig
