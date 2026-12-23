"""本机微信小程序网关。正常启动只监听回环地址，手机调试须显式启用配对。"""
from __future__ import annotations

import argparse
import asyncio
from http.client import HTTPConnection, HTTPException
import ipaddress
import json
import logging
import os
from pathlib import Path
import re
import secrets
import socket
from threading import Thread
from time import monotonic, sleep
from urllib.parse import urlsplit
from uuid import uuid4

import uvicorn
from starlette.applications import Starlette
from starlette.concurrency import run_in_threadpool
from starlette.requests import Request
from starlette.responses import FileResponse, HTMLResponse, JSONResponse, Response
from starlette.routing import Route, WebSocketRoute, Mount
from starlette.staticfiles import StaticFiles
from starlette.websockets import WebSocket, WebSocketDisconnect

if __name__ == "__main__":
    # 网关仅复用数据缓存，不启动 Streamlit 页面。保留缓存异常与其他警告。
    logging.getLogger("streamlit.runtime.caching.cache_data_api").addFilter(
        lambda record: not record.getMessage().startswith("No runtime found, using MemoryCacheStorageManager")
    )

from src.access import MobileAccess
from src.identity import identity
from src.local_preview import same_computer
from src.wechat import LoginError, RateLimited, SessionExpired
from src.practice_sync import workspace_id

BASE = Path(__file__).resolve().parent
LOCAL = {"127.0.0.1", "localhost", "::1"}
MAX_BODY = 65536


def authorized(scope, token: str, public: str, candidate: str) -> bool:
    """不信任来源不明的网页、本地转发头或 URL 中的密钥。"""
    headers = scope.headers
    try:
        host = urlsplit("//" + headers.get("host", "")).hostname
        origin = headers.get("origin", "")
        parsed = urlsplit(origin)
    except ValueError:
        return False
    peer = scope.client.host if scope.client else ""
    local = host in LOCAL and peer in LOCAL
    if not host or (public and host not in LOCAL and host != public):
        return False
    if origin and not (parsed.hostname == "servicewechat.com" and parsed.scheme == "https"):
        if parsed.scheme not in ("https", "http") or parsed.netloc.lower() != headers.get("host", "").lower():
            return False
    if public and host == public:
        # Only a loopback reverse proxy terminating TLS may assert this header.
        return peer in LOCAL and headers.get("x-forwarded-proto") == "https"
    if not token:
        return local and not headers.get("x-forwarded-for")
    return bool(isinstance(candidate, str) and candidate.isascii() and secrets.compare_digest(token, candidate))


def _reply(body, status=200):
    return JSONResponse(body, status_code=status, headers={"Cache-Control": "no-store", "X-Content-Type-Options": "nosniff"})


def _diff(now, previous):
    """盘口、报价、分时各自更新。仅当某一序列变化时才向手机发送该序列。"""
    if not previous or any(now[k] != previous[k] for k in ("state", "interval", "symbol")):
        return dict(now, full=True)
    patch = {k: v for k, v in now.items() if v != previous.get(k)}
    if patch:
        patch.update(symbol=now["symbol"], interval=now["interval"], full=False)
    return patch


def create_app(token="", public="", *, access=None):
    if token and (len(token) < 24 or not token.isascii() or any(ch.isspace() for ch in token)):
        raise ValueError("配对密钥至少使用 24 个不含空格的 ASCII 字符。")
    if public and (token or not re.fullmatch(r"(?:[a-z0-9][a-z0-9-]*\.)+[a-z]{2,63}", public)):
        raise ValueError("正式网关请仅配置 HTTPS 域名，不要使用局域网配对密钥。")
    access = access or MobileAccess()
    if access.auth.local and (public or token):
        raise ValueError("本地测试账户不可通过公网或局域网网关访问。")
    if public and not access.auth.ready:
        raise ValueError("正式网关需要先配置小程序身份。")

    async def api(request: Request):
        if access.auth.local and not same_computer(request.client.host if request.client else "", request.headers):
            return _reply({"error": "仅允许本机预览访问。"}, 403)
        if not (request.headers.get("x-aegis-client") == "mini-v1"
                and authorized(request, token, public, request.headers.get("x-aegis-key", ""))):
            return _reply({"error": "未配对或密钥过期。请检查网关地址和配对密钥。"}, 403)
        if request.headers.get("content-type", "").split(";")[0].lower() != "application/json":
            return _reply({"error": "请求格式无效。"}, 415)
        try:
            data = bytearray()
            async for chunk in request.stream():
                if len(data) + len(chunk) > MAX_BODY:
                    return _reply({"error": "请求内容过大。"}, 413)
                data.extend(chunk)
            obj = json.loads(data)
            if not isinstance(obj, dict):
                raise ValueError("请输入有效参数。")
            if set(obj) - {"action", "args"}:
                raise ValueError("无效的请求字段。")
            header = request.headers.get("authorization", "")
            bearer = header[7:] if re.fullmatch(r"Bearer [A-Za-z0-9_-]{43}", header) else ""
            peer = request.client.host if request.client else ""
            if peer not in LOCAL and obj.get("action") != "authInfo":
                return _reply({"error": "请通过 HTTPS 网关登录。"}, 403)
            if public and request.headers.get("x-forwarded-proto") == "https":
                peer = request.headers.get("x-real-ip", peer)[:64]
            result = await run_in_threadpool(access.request, obj.get("action"), obj.get("args", {}), bearer, peer,
                                             request.headers)
            return _reply({"result": result})
        except SessionExpired as exc:
            return _reply({"error": str(exc)}, 401)
        except RateLimited as exc:
            return _reply({"error": str(exc)}, 429)
        except LoginError as exc:
            return _reply({"error": str(exc)}, 400)
        except (TypeError, KeyError, json.JSONDecodeError, UnicodeError, RecursionError, OverflowError):
            return _reply({"error": "数据格式错误，请刷新后重试。"}, 400)
        except ValueError as exc:
            return _reply({"error": str(exc)[:160], **(exc.details() if hasattr(exc,"details") else {})}, 400)
        except Exception:
            logging.exception("小程序处理请求失败")
            return _reply({"error": "暂时无法读取本机工作区，请检查网关与本地行情。"}, 500)

    async def stream(ws: WebSocket):
        if access.auth.local and not same_computer(ws.client.host if ws.client else "", ws.headers):
            await ws.close(code=4403)
            return
        client = uuid4().hex
        await ws.accept()
        cursor = previous = task = None
        try:
            obj = await asyncio.wait_for(ws.receive_json(), timeout=6)
            if not isinstance(obj, dict) or not authorized(ws, token, public, obj.get("key", "")):
                await ws.close(code=4403)
                return
            if not ws.client or ws.client.host not in LOCAL:
                await ws.close(code=4403)
                return
            bearer = obj.get("session", "")
            user = await run_in_threadpool(access.auth.verify, bearer, "mini")
            service = access.service(user)
            verified = sent = monotonic()
            while True:
                if obj is not None or monotonic() - verified >= 2:
                    await run_in_threadpool(access.auth.verify, bearer, "mini")
                    verified = monotonic()
                if obj is not None:
                    if not isinstance(obj, dict) or obj.get("op") not in ("watch", "ping"):
                        raise ValueError("订阅请求无效。")
                    if obj.get("op") == "watch":
                        if obj.get("session", bearer) != bearer:
                            raise SessionExpired()
                        spec = await run_in_threadpool(service.stream_spec, obj)
                        service.feed.watch(client, spec)
                        cursor = previous = None
                    elif cursor is None:
                        raise ValueError("请先选择行情标的。")
                    obj = None
                packet = service.feed.snapshot(client, cursor)
                if packet is not None:
                    cursor, current = packet
                    diff = _diff(current, previous)
                    if diff:
                        await asyncio.wait_for(ws.send_json(diff), timeout=6)
                        sent = monotonic()
                    previous = current
                if monotonic() - sent >= 12:
                    await ws.send_json({"ping": True})
                    sent = monotonic()
                if task is None:
                    task = asyncio.create_task(ws.receive_json())
                done, _ = await asyncio.wait({task}, timeout=.3)
                if done:
                    obj, task = task.result(), None
        except (WebSocketDisconnect, ConnectionError, asyncio.TimeoutError):
            pass
        except SessionExpired:
            await ws.close(code=4401)
        except (KeyError, TypeError, ValueError, RecursionError):
            await ws.close(code=4400)
        finally:
            if task:
                task.cancel()
                await asyncio.gather(task, return_exceptions=True)
            access.feed.release(client)

    async def health(request):
        info = {"app": "Aegis Research", "ok": True, "paired": bool(token)}
        if (not token and request.client and request.client.host in LOCAL and
                request.url.hostname in LOCAL and not request.headers.get("x-forwarded-for")):
            info["workspace"] = workspace_id(BASE / "data")
            if access.auth.local:
                info["local"] = True
        return _reply(info)

    async def preview(request):
        # The user's preview folder may contain private standalone research reports.
        name = request.path_params.get("path") or "index.html"
        if name not in {"index.html", "bundle.js", "runtime.js", "preview.css", "LICENSE.miniprogram-compiler.txt"}:
            return Response(status_code=404)
        if not request.client or request.client.host not in LOCAL or request.url.hostname not in LOCAL:
            return Response(status_code=404)
        if name == "index.html" and access.auth.local:
            # Give the browser preview its own storage namespace. The API still
            # enforces the launch mode, device, origin and session on every request.
            html = (BASE / "mobile_preview/index.html").read_text(encoding="utf-8-sig")
            html = html.replace("<html ", '<html data-local-preview="1" ', 1)
            html = html.replace("微信小程序预览", "小程序预览 · 本地测试")
            return HTMLResponse(html, headers={"Cache-Control": "no-store", "X-Frame-Options": "DENY"})
        return FileResponse(BASE / "mobile_preview" / name, headers={"Cache-Control": "no-store"})

    app = Starlette(routes=[Route("/health", health), Route("/api", api, methods=["POST"]),
                            WebSocketRoute("/stream", stream),
                            Mount("/assets", app=StaticFiles(directory=BASE / "miniprogram/assets")),
                            Route("/{path:path}", preview)])
    app.state.access = access
    return app


def is_running(port):
    connection = HTTPConnection("127.0.0.1", port, timeout=.6)
    try:
        connection.request("GET", "/health")
        response = connection.getresponse()
        body = json.loads(response.read(512))
        return response.status == 200 and body.get("app") == "Aegis Research" and body.get("ok")
    except (HTTPException, OSError, ValueError, AttributeError):
        return False
    finally:
        connection.close()


def open_preview(port):
    import webbrowser
    for _ in range(55):
        if is_running(port):
            webbrowser.open(f"http://127.0.0.1:{port}/")
            return
        sleep(.15)


def main():
    parser = argparse.ArgumentParser(description="Aegis Research 微信小程序行情网关")
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--open", action="store_true", help="电脑上打开同源的小程序预览")
    parser.add_argument("--lan", action="store_true", help="仅用于可信的同一局域网，启用必填的临时密钥")
    args = parser.parse_args()
    if not 1 <= args.port <= 65535:
        parser.error("请指定有效端口")
    if args.open and not args.lan and is_running(args.port):
        open_preview(args.port)
        return
    host = "127.0.0.1"
    key = os.getenv("AEGIS_KEY", "")
    public = identity().wx.host
    if args.lan:
        if identity().local:
            raise SystemExit("本地测试不支持局域网模式。")
        if public:
            raise SystemExit("局域网调试和正式域名配置请分别启动。")
        available = [i for i in socket.gethostbyname_ex(socket.gethostname())[2]
                     if ipaddress.ip_address(i).is_private and not ipaddress.ip_address(i).is_loopback
                     and not ipaddress.ip_address(i).is_link_local]
        host = os.getenv("AEGIS_LAN_IP") or next(iter(available), "")
        if not host or host not in available:
            raise SystemExit("未找到本机局域网 IPv4 地址，请确认连接或设置 AEGIS_LAN_IP。")
        if not key:
            key = secrets.token_urlsafe(24)
            print("本次临时配对密钥（请勿分享）", key, flush=True)
        print("局域网 HTTP 仅用于测试连通性和访客行情。登录请使用 HTTPS。")
    print(f"Aegis Research · http://{host}:{args.port}   Ctrl+C 退出", flush=True)
    logging.getLogger("streamlit").setLevel(logging.ERROR)
    server = create_app(token=key, public=public)
    auth = server.state.access.auth
    runners = auth.spaces.resume(auth.accounts()) if auth.ready else []
    if args.open and not args.lan:
        Thread(target=open_preview, args=(args.port,), daemon=True).start()
    try:
        uvicorn.run(server, host=host, port=args.port, proxy_headers=False, access_log=False,
                    ws_max_size=8192, ws_ping_interval=15, ws_ping_timeout=15)
    finally:
        for runner in runners:
            runner.stop.set()
        server.state.access.feed.close()


if __name__ == "__main__":
    main()
