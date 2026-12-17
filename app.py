"""Aegis Research · 本机研究工作区。执行 python -m streamlit run app.py。"""
from __future__ import annotations

import logging

import streamlit as st
import streamlit.components.v1 as components
import yaml

from src.data_manager import ROOT
from src.access import desktop

st.set_page_config(page_title="Aegis Research", page_icon=str(ROOT / "src/web/mark.png"),
                   layout="wide", initial_sidebar_state="collapsed", menu_items={})


def main():
    st.html(ROOT / "src/terminal.css")
    try:
        session = st.session_state.setdefault("identity", {})
        client = components.declare_component("aegis", path=str(ROOT / "src/web"))
        msg = st.session_state.get("desk") or {"action": "bootstrap", "id": "boot"}
        if not isinstance(msg, dict):
            msg = {"action": "bootstrap", "id": "boot"}
        token = str(msg.get("id", "boot"))
        # 连接恢复、源文件刷新不应重放已提交的增删或台账写入。
        if token != "boot" and token == session.get("handled"):
            msg = {"id": "boot", "action": "bootstrap"}
            token = "boot"
        try:
            access = desktop()
            peer = st.context.ip_address
            if access.auth.local:
                # Streamlit represents loopback clients as None. Do not use that fact
                # alone to authorize a connection: require the loopback-only listener.
                listener = st.get_option("server.address")
                port = st.get_option("server.port")
                host = st.context.headers.get("Host", "").lower()
                if listener != "127.0.0.1" or host not in {f"127.0.0.1:{port}", f"localhost:{port}"}:
                    session.clear()
                    raise ValueError("请通过本机测试启动脚本和回环地址打开工作台。")
                if peer is None:
                    peer = listener
            packet = access.request(session, msg, peer or "local", st.context.headers)
        except ValueError as exc:
            packet = {"error": str(exc)}
        except Exception:
            logging.exception("工作区请求失败")
            packet = {"error": "处理失败，请检查行情完整性和本地服务日志。"}
        session["handled"] = token
        packet["id"] = token
        if "user" in packet and st.query_params.get("page") == "paper":
            packet["startPage"] = "paper"
        with st.container(border=True, key="workstation"):
            client(packet=packet, key="desk", default=None, tab_index=0)
    except (OSError, KeyError, TypeError, ValueError, yaml.YAMLError) as exc:
        logging.exception("无法读取工作区")
        st.error("无法读取工作区，请联系管理员检查配置和行情文件。")


if __name__ == "__main__":
    main()
