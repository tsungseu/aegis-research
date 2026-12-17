"""Explicit local preview. No login bypass or public gateway in a WeChat deployment."""
from __future__ import annotations

import os
from pathlib import Path
import re

from .wechat import LoginError

SWITCH = "AEGIS_LOCAL_PREVIEW"
LOOPBACK = {"127.0.0.1", "::1", "::ffff:127.0.0.1"}
HOST = re.compile(r"(?:127\.0\.0\.1|localhost|\[::1\])(?::([0-9]{1,5}))?")


def require_local_workspace(root: Path):
    if (any(os.environ.get(key) for key in ("AEGIS_WX_APP_ID", "AEGIS_WX_APP_SECRET",
                                             "AEGIS_PUBLIC_HOST", "AEGIS_KEY", "AEGIS_LAN_IP"))
            or (Path(root) / "data/identity/wechat.dpapi").exists()):
        raise LoginError("本地测试模式不能与微信凭据、正式网关或局域网配对同时启用。")


def same_computer(peer, headers):
    """Only same-origin browser requests to the loopback listener, never a forwarded request."""
    if peer not in LOOPBACK or not headers:
        return False
    heads = {k.lower(): str(v).strip().lower() for k, v in headers.items()}
    if any(k.startswith("x-forwarded-") or k in {"forwarded", "x-real-ip", "via", "cf-connecting-ip"}
           for k in heads):
        return False
    host = heads.get("host", "")
    match = HOST.fullmatch(host)
    return bool(match and (not match[1] or 1 <= int(match[1]) <= 65535)
                and heads.get("origin") == "http://" + host
                and heads.get("sec-fetch-site", "same-origin") == "same-origin")
