"""受信任的表格样式与允许嵌入的第三方图表声明。"""
from __future__ import annotations

import json
from html import escape
from urllib.parse import quote

import pandas as pd

from .charts import BEAR, BULL, MUTED, WARN
from .data_manager import TV_CODE


def style_badge_cell(value: str) -> str:
    if value in {"入选目标仓位", "买入"}:
        color = BULL
    elif value in {"高溢价强平", "趋势/止损过滤", "回撤清仓", "卖出"}:
        color = BEAR
    elif value in {"溢价拦截", "溢价待核验"}:
        color = WARN
    else:
        color = MUTED
    return f"color:{color};background-color:{color}17;font-weight:600;"


def styled_table(frame: pd.DataFrame, key: str, status: str) -> str:
    if frame.empty:
        return ""
    formats = {"动量得分": "{:+.4f}", "含缓冲得分": "{:+.4f}", "最新价(CNY)": "{:,.3f}",
               "吊灯止损线": "{:,.3f}", "年化波动率": "{:.2%}", "建议股数/份数": "{:,.0f}",
               "当前市值(CNY)": "{:,.2f}", "目标市值(CNY)": "{:,.2f}", "差额金额(CNY)": "{:+,.2f}",
               "预计成交额(CNY)": "{:+,.2f}"}
    if "目标权重" in frame and pd.api.types.is_numeric_dtype(frame["目标权重"]):
        formats["目标权重"] = "{:.1%}"
    visible = {k: v for k, v in formats.items() if k in frame}
    table = frame.style.hide(axis="index").set_uuid(key).map(style_badge_cell, subset=[status])
    for col in ("差额金额(CNY)", "预计成交额(CNY)"):
        if col in frame:
            table = table.map(lambda x: f"color:{BULL if x > 0 else BEAR if x < 0 else MUTED};", subset=[col])
    return table.format(visible, na_rep="—", escape="html").to_html()


def tradingview_html(tv_symbol: str) -> str:
    """受限代码字母表和 JSON 序列化，防止将可执行内容拼进 iframe。"""
    symbol = tv_symbol.strip().upper()
    if not TV_CODE.fullmatch(symbol):
        raise ValueError("行情代码格式无效，请使用 NASDAQ:QQQ 等格式。")
    options = {
        "autosize": True, "symbol": symbol, "interval": "D", "timezone": "Asia/Shanghai",
        "theme": "dark", "toolbar_bg": "#131722", "backgroundColor": "#131722",
        "gridColor": "#2A2E39", "style": "1", "locale": "zh_CN", "allow_symbol_change": True,
        "enable_publishing": False, "hide_side_toolbar": False, "hide_volume": False,
        "save_image": True, "studies": ["STD;SMA"], "support_host": "https://www.tradingview.com",
    }
    url = "https://www.tradingview.com/chart/?symbol=" + quote(symbol, safe="")
    return f"""<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
    <style>
    html,body,.tradingview-widget-container,.tradingview-widget-container__widget,iframe{{
      background:#131722;color:#D1D4DC;color-scheme:dark;margin:0;width:100%;height:100%;border:0;overflow:hidden
    }}
    body{{font:14px 'Segoe UI','Microsoft YaHei UI',sans-serif}}
    .tradingview-widget-container__widget{{height:calc(100% - 25px)}}
    .tradingview-widget-copyright{{height:25px;line-height:25px;font-size:12px}}
    a{{text-decoration:none;color:#7299FF}}
    #msg{{position:absolute;inset:0 0 32px;z-index:9;background:#131722;display:grid;
          place-content:center;text-align:center;color:#9DA5B6}}
    #msg[hidden]{{display:none}}
    </style></head><body>
    <div id="msg">正在连接 TradingView · {escape(symbol)}</div>
    <div class="tradingview-widget-container">
      <div class="tradingview-widget-container__widget"></div>
      <div class="tradingview-widget-copyright"><a href="{url}" rel="noopener nofollow" target="_blank">
      {escape(symbol)} · 在 TradingView 上查看图表 ↗</a></div>
      <script>
        const box = document.getElementById("msg");
        function offline() {{box.textContent="TradingView 暂不可用，可切换到「K 线」查看已同步行情。";}}
        window.addEventListener("message", (ev) => {{
          if (ev.origin !== "https://www.tradingview-widget.com") return;
          const f = document.querySelector(".tradingview-widget-container iframe");
          if (!f || ev.source !== f.contentWindow) return;
          let payload = ev.data;
          if (typeof payload === "string") {{
            try {{payload = JSON.parse(payload);}} catch {{return;}}
          }}
          if (payload?.name === "tv-widget-load") setTimeout(() => {{box.hidden = true;}}, 400);
        }});
        setTimeout(() => {{if (!box.hidden) offline();}},30000);
      </script>
      <script type="text/javascript" src="https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js"
        async onerror="offline()">{json.dumps(options, ensure_ascii=True)}</script>
    </div></body></html>"""


