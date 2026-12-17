"""后台行情任务。进度仅在锁内复制，不从工作线程调用 Streamlit。"""
from __future__ import annotations

import copy
from datetime import datetime
from threading import Lock, Thread
from time import monotonic
from uuid import uuid4

import streamlit as st

from .data_manager import DataManager
from .practice_sync import publish_premiums


def _clock() -> str:
    return datetime.now().astimezone().isoformat(timespec="seconds")


class FeedJobs:
    """同一个本地数仓共享下载任务，多个浏览器不会发起重叠的批量写入。"""

    def __init__(self):
        self.lock = Lock()
        self.jobs: dict[str, dict] = {}
        self.finished: dict[str, float] = {}
        self.quotes: dict[str, float | None] = {}
        self.quote_symbols = ()

    def snapshot(self) -> dict:
        with self.lock:
            return {"jobs": copy.deepcopy(self.jobs), "quotes": dict(self.quotes)}

    def start(self, dm: DataManager, kind: str, force: bool = False) -> dict:
        if kind not in ("sync", "quotes", "index"):
            raise ValueError("未知数据任务。")
        symbols = tuple(a["symbol"] for a in dm.cfg["universe"] if a.get("check_premium"))
        with self.lock:
            prior = self.jobs.get(kind, {})
            if prior.get("busy"):
                return dict(prior)
            if kind == "quotes" and symbols != self.quote_symbols:
                self.quotes = {}
                self.quote_symbols = symbols
                self.finished.pop(kind, None)
            ttl = {"quotes": 60, "index": 900, "sync": 0}[kind]
            if not force and kind in self.finished and monotonic() - self.finished[kind] < ttl:
                return dict(prior)
            job = {"id": uuid4().hex, "busy": True, "done": 0, "total": len(dm.all_assets) + len(dm.fx_pairs)
                   if kind == "sync" else 1, "line": "", "error": "", "time": _clock()}
            self.jobs[kind] = job
        Thread(target=self._run, args=(dm, kind), name=f"aegis-{kind}", daemon=True).start()
        return dict(job)

    def _run(self, dm: DataManager, kind: str) -> None:
        def report(i: int, n: int, line: str) -> None:
            with self.lock:
                self.jobs[kind].update(done=i, total=n, line=line)
        error = ""
        try:
            if kind == "sync":
                logs = dm.update_all_data(progress=report)
                ok = sum(s.startswith("✓") for s in logs)
                if ok < len(logs):
                    error = f"已同步 {ok}/{len(logs)} 项，请在数据中心查看未完成的项目。"
            elif kind == "quotes":
                result = dm.get_live_qdii_premiums()
                publish_premiums(dm, result)
                with self.lock:
                    self.quotes = result
                error = dm.premium_error
            elif kind == "index":
                _, error = dm.load_ndx_history()
        except Exception as exc:
            if kind == "quotes":
                try:
                    publish_premiums(dm, {})
                except Exception:
                    # The original fetch/storage failure is reported below.
                    pass
                # 本次失败不能误把上次的估值当作新结果。
                with self.lock:
                    self.quotes = {s: None for s in self.quote_symbols}
            error = f"更新未完成 · {type(exc).__name__} · {str(exc)[:140]}"
        finally:
            with self.lock:
                job = self.jobs[kind]
                job.update(busy=False, done=job["total"], error=error, time=_clock())
                self.finished[kind] = monotonic()


@st.cache_resource(show_spinner=False)
def get_jobs(directory: str) -> FeedJobs:
    return FeedJobs()

