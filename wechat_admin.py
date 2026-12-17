"""Local-only WeChat configuration, health check and explicit legacy account migration."""
from __future__ import annotations

import argparse
import getpass
import json
import os
from pathlib import Path
import re
import secrets
import sys
import tempfile
from urllib.parse import urlsplit

from src.wechat import LoginError, WeChat

ROOT = Path(__file__).resolve().parent


def host_name(value):
    url = urlsplit(value.strip() if "://" in value else "https://" + value.strip())
    if (url.scheme != "https" or url.path not in ("", "/") or url.query or url.fragment
            or len(url.netloc) > 253 or not re.fullmatch(
                r"(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}", url.netloc)):
        raise LoginError("请输入网关 HTTPS 域名，不含端口、路径、用户名或参数。")
    return url.netloc.lower()


def export(client, root=ROOT):
    """Ship the AppID and pinned HTTPS endpoint. No credentials or ledger."""
    client.check()
    host = host_name(client.host)
    root = Path(root).resolve()
    code = root / "miniprogram"
    deploy = root / "data/deploy"
    target = deploy / "miniprogram"
    if code.resolve() != code or deploy.resolve() != deploy or target.resolve() != target:
        raise LoginError("发布目录指向其他位置，请先检查工程目录。")

    def source(name):
        path = code / name
        if path.resolve() != path or not path.is_file():
            raise LoginError("小程序源文件缺失或路径无效，请检查原工程。")
        return path.read_bytes()

    app = json.loads(source("app.json"))
    pages = app.get("pages", [])
    if ("pages/auth/index" not in pages or
            not all(isinstance(p, str) and re.fullmatch(r"pages/[a-z0-9_-]+/index", p) for p in pages)):
        raise LoginError("小程序页面清单缺失或格式无效。")
    files = {name: source(name) for name in ("app.js", "app.json", "app.wxss", "sitemap.json")}
    for page in pages:
        for ext in (".js", ".json", ".wxml", ".wxss"):
            files[page + ext] = source(page + ext)
    for module in ("chart", "distribution", "intraday", "net", "practice", "quote", "ui"):
        name = "utils/" + module + ".js"
        files[name] = source(name)
    for icon in (code / "assets").rglob("*.png"):
        name = icon.relative_to(code).as_posix()
        files[name] = source(name)
    for tab in app.get("tabBar", {}).get("list", []):
        if any(t not in files for t in (tab.get("iconPath"), tab.get("selectedIconPath"))):
            raise LoginError("缺少导航图标，原有导出保持不变。")
    config = json.loads(source("project.config.json"))
    config["appid"] = client.app_id
    config["setting"]["urlCheck"] = True
    files["project.config.json"] = (json.dumps(config, ensure_ascii=False, indent=2) + "\n").encode()
    files["config.js"] = ("module.exports=" + json.dumps(
        {"endpoint": "https://" + host, "fixed": True}) + "\n").encode()
    if any(client._secret.encode() in blob for blob in files.values()):
        raise LoginError("前端源码含微信密钥，已停止导出。请移除并轮换泄露的密钥。")
    deploy.mkdir(parents=True, exist_ok=True)
    staging = Path(tempfile.mkdtemp(dir=deploy, prefix="building-"))
    for name, blob in files.items():
        dest = staging / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_bytes(blob)
    previous = deploy / ("previous-" + secrets.token_hex(8))
    if any(path.resolve().parent != deploy for path in (staging, target, previous)):
        raise LoginError("导出目录异常，已中止。")
    if target.exists():
        target.rename(previous)
    try:
        staging.rename(target)
    except OSError:
        if previous.exists() and not target.exists():
            previous.rename(target)
        raise
    return target


def configure(root):
    if os.name != "nt":
        raise LoginError("非 Windows 服务请设置服务端环境变量后执行 export。")
    if any(k in os.environ for k in ("AEGIS_WX_APP_ID", "AEGIS_WX_APP_SECRET", "AEGIS_PUBLIC_HOST", "AEGIS_WX_VERSION")):
        raise LoginError("检测到环境变量配置，请通过环境变量管理，运行 export 生成小程序。")
    if not sys.stdin.isatty():
        raise LoginError("请在本机交互式终端执行配置，不能通过管道输入密钥。")
    print("此工具只配置本机服务，不上传或发布代码。密钥由当前 Windows 账户加密保存。")
    appid = input("小程序 AppID > ").strip()
    host = host_name(input("已绑定的 HTTPS 网关域名 > ").strip())
    version = input("小程序版本 develop / trial / release [trial] > ").strip() or "trial"
    secret = getpass.getpass("小程序 AppSecret（输入不回显）> ").strip()
    client = WeChat(appid, secret, version, host)
    client.check()
    from src.identity import Identity
    auth = Identity(root, client)
    auth.check()
    client.save(root)
    print("微信配置已加密保存。请重启电脑上的 Web 和小程序网关。")
    return client


def main():
    parser = argparse.ArgumentParser(description="Aegis Research · 本地微信账户管理")
    parser.add_argument("command", choices=["status", "configure", "export", "check", "bind-legacy"], nargs="?", default="status")
    parser.add_argument("--number", help="仅绑定旧账本时填写用户中心显示的 12 位账户编号")
    args = parser.parse_args()
    client = configure(ROOT) if args.command == "configure" else WeChat.load(ROOT)
    if args.command == "status":
        if client.ready:
            from src.identity import Identity
            Identity(ROOT, client).check()
            host_name(client.host)
            print("微信登录已配置。")
            print("小程序版本", client.version, "  HTTPS 域名", client.host or "未填写")
        else:
            print("微信登录未配置。普通模式仅提供访客行情。要体验独立测试账户，请运行 start-local.cmd。")
        return
    from src.identity import Identity
    auth = Identity(ROOT, client)
    auth.check()
    if args.command in ("configure", "export"):
        print("微信开发者工具请导入", export(client))
        print("请检查小程序合法域名和服务端 IP 白名单。准备好后执行 check。")
        return
    if args.command == "check":
        host_name(client.host)
        client.qr_image(secrets.token_urlsafe(24))
        print("微信凭证和小程序码接口可用。仍需用真机验证登录确认及双端账户。")
    if args.command == "bind-legacy":
        number = (args.number or "").upper()
        if not re.fullmatch("[A-F0-9]{12}", number):
            raise LoginError("请使用 --number 指定账户中心显示的编号。")
        print("仅限本机管理员使用。请先停止两端服务并备份 data 目录与 config/universe.yaml。")
        print("旧账户的持仓、自选和全部交易历史将只归编号", number, "所有。")
        if not sys.stdin.isatty() or input("再次输入该用户编号确认绑定 > ").strip().upper() != number:
            raise LoginError("已取消绑定。")
        auth.bind_legacy(number)
        print("绑定成功。已撤销该账户原会话，请重启服务，用微信重新登录。")


if __name__ == "__main__":
    try:
        main()
    except (LoginError, ValueError, OSError) as exc:
        print("操作未完成。", exc, file=sys.stderr)
        sys.exit(2)
    except (KeyboardInterrupt, EOFError):
        sys.exit("已取消操作。")
