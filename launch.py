"""Run the desktop and local mini-program gateway from one workspace."""
from __future__ import annotations

import argparse
from contextlib import ExitStack
from http.client import HTTPConnection, HTTPException
import json
import os
from pathlib import Path
import socket
import subprocess
import sys
import time
import webbrowser

from src.practice_sync import workspace_id
from src.local_preview import SWITCH, require_local_workspace

ROOT = Path(__file__).resolve().parent
HOST = "127.0.0.1"


def running(port, path, *, local=False):
    conn = HTTPConnection(HOST, port, timeout=.6)
    try:
        conn.request("GET", path)
        response = conn.getresponse()
        data = response.read(1024)
        if response.status != 200:
            return False
        if path == "/health":
            status = json.loads(data)
            return bool(status.get("app") == "Aegis Research" and status.get("ok") and
                        bool(status.get("local", False)) == local and
                        status.get("workspace") == workspace_id(ROOT / "data"))
        return data.strip() == b"ok"
    except (OSError, HTTPException, ValueError, AttributeError):
        return False
    finally:
        conn.close()


def stop(proc):
    if proc.poll() is not None:
        return
    proc.terminate()
    try:
        proc.wait(6)
    except subprocess.TimeoutExpired:
        proc.kill()
        proc.wait()


def main():
    parser = argparse.ArgumentParser(description="同时启动 Aegis Research 桌面与微信端")
    parser.add_argument("--web-port", type=int, default=8501)
    parser.add_argument("--mini-port", type=int, default=8765)
    parser.add_argument("--no-browser", action="store_true")
    parser.add_argument("--local", action="store_true", help="仅在回环地址启用独立的本地测试账号")
    parser.add_argument("--check", action="store_true", help="验证启动后关闭本次新建的进程")
    args = parser.parse_args()
    ports = [args.web_port, args.mini_port]
    if len(set(ports)) != 2 or not all(1 <= p <= 65535 for p in ports):
        parser.error("请指定两个不同的有效端口")
    env = dict(os.environ)
    env.pop(SWITCH, None)
    if args.local:
        try:
            require_local_workspace(ROOT)
        except ValueError as exc:
            parser.error(str(exc))
        env[SWITCH] = "1"
        if (running(args.web_port, "/_stcore/health")
                and not running(args.mini_port, "/health", local=True)):
            parser.error("电脑端正在运行其他模式。请先关闭旧服务，再启动本地测试。")
    services = (
        (args.mini_port, "/health", ["mobile_gateway.py", "--port", str(args.mini_port)]),
        (args.web_port, "/_stcore/health", ["-m", "streamlit", "run", "app.py", "--server.port",
                                          str(args.web_port), "--server.address", HOST, "--server.headless", "true"]),
    )
    with ExitStack() as stack:
        children = []
        for port, path, cmd in services:
            with socket.socket() as sock:
                sock.settimeout(.4)
                occupied = sock.connect_ex((HOST, port)) == 0
            if occupied:
                if not running(port, path, local=args.local):
                    raise SystemExit(f"端口 {port} 正在运行其他服务、工作区或登录模式，请先关闭旧服务。")
                print(f"复用本机端口 {port}。请确认两端登录后的账户编号一致。", flush=True)
                continue
            proc = subprocess.Popen([sys.executable, "-B", "-u", *cmd], cwd=ROOT, env=env)
            children.append(proc)
            stack.callback(stop, proc)
            for _ in range(160):
                if proc.poll() is not None:
                    raise SystemExit(f"端口 {port} 启动失败，请检查上方错误。")
                if running(port, path, local=args.local):
                    break
                time.sleep(.2)
            else:
                raise SystemExit(f"端口 {port} 的服务未能就绪。")
        urls = [f"http://{HOST}:{p}/?page=paper" for p in ports]
        from src.wechat import WeChat
        if args.local:
            print("本地测试模式 · 仅本机访问。两端点击「本地测试登录」，共用一个独立模拟账户。", flush=True)
        elif not WeChat.load(ROOT).ready:
            print("微信登录待配置。当前仅开放公开行情，请用 setup-wechat.cmd 配置本机登录。", flush=True)
        print(f"\n工作区 {workspace_id(ROOT / 'data')}\nWeb 模拟交易  {urls[0]}\n微信端预览   {urls[1]}\n", flush=True)
        if args.check:
            return
        if not args.no_browser:
            for url in reversed(urls):
                webbrowser.open_new_tab(url)
        if children:
            print("请保留此窗口。按 Ctrl+C 关闭本次启动的服务。", flush=True)
            while all(proc.poll() is None for proc in children):
                time.sleep(.5)
            raise SystemExit("一个后台服务已退出，请检查日志后重新启动。")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        pass
