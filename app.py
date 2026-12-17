"""Aegis Research · 本机研究工作区。执行 python -m streamlit run app.py。"""
from __future__ import annotations

import logging

import streamlit as st
import streamlit.components.v1 as components
import yaml

from src.data_manager import ROOT, DataManager
from src.desk import Workstation
from src.feeds import get_jobs
from src.practice_auto import ensure_runner

st.set_page_config(page_title="Aegis Research", page_icon=str(ROOT / "src/web/mark.png"),
                   layout="wide", initial_sidebar_state="collapsed", menu_items={})


def main():
    st.html(ROOT / "src/terminal.css")
    try:
        dm = DataManager()
        ensure_runner(dm)
        session = st.session_state.setdefault("workspace", {})
        client = components.declare_component("aegis", path=str(ROOT / "src/web"))
        jobs = get_jobs(dm.data_dir.as_posix())
        desk = Workstation(dm, session, jobs)
        msg = st.session_state.get("desk") or {"action": "bootstrap", "id": "boot"}
        token = str(msg.get("id", "boot"))
        # 连接恢复、源文件刷新不应重放已提交的增删或台账写入。
        if token != "boot" and token == session.get("handled"):
            msg = {"id": "boot", "action": "bootstrap"}
            token = "boot"
        try:
            packet = desk.process(msg)
        except (KeyError, TypeError, ValueError, OSError, yaml.YAMLError) as exc:
            packet = {"error": str(exc)}
        except Exception:
            logging.exception("工作区请求失败")
            packet = {"error": "处理失败，请检查行情完整性和本地服务日志。"}
        session["handled"] = token
        packet["id"] = token
        if token == "boot" and st.query_params.get("page") == "paper":
            packet["startPage"] = "paper"
        with st.container(border=True, key="workstation"):
            client(packet=packet, key="desk", default=None, tab_index=0)
    except (OSError, KeyError, TypeError, ValueError, yaml.YAMLError) as exc:
        st.error(f"无法读取工作区，请检查 config/universe.yaml 和行情文件。{exc}")


if __name__ == "__main__":
    main()
