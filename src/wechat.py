"""WeChat Mini Program server adapter. No code, secret or upstream URL reaches the UI."""
from __future__ import annotations

import base64
import json
import logging
import os
from pathlib import Path
import re
from threading import Lock
import time

import requests


class LoginError(ValueError):
    """A user-safe failure, with no upstream response or credentials."""


class SessionExpired(LoginError):
    def __init__(self):
        super().__init__("登录已失效，请重新使用微信登录。")


class RateLimited(LoginError):
    def __init__(self):
        super().__init__("登录请求过于频繁，请稍后重试。")


def _protect(data: bytes, decrypt=False) -> bytes:
    """Bind a locally saved AppSecret to the current Windows logon (DPAPI)."""
    if os.name != "nt":
        raise LoginError("请通过服务端环境变量配置微信凭据。")
    import ctypes as api
    from ctypes import wintypes as wt

    class Blob(api.Structure):
        _fields_ = [("length", wt.DWORD), ("data", api.c_void_p)]

    raw = api.create_string_buffer(data)
    value = Blob(len(data), api.addressof(raw))
    result = Blob()
    fn = api.windll.crypt32.CryptUnprotectData if decrypt else api.windll.crypt32.CryptProtectData
    if not fn(api.byref(value), None, None, None, None, 1, api.byref(result)):
        raise LoginError("系统无法读取凭据，请用配置时的 Windows 用户重新设置。")
    try:
        return api.string_at(result.data, result.length)
    finally:
        api.windll.kernel32.LocalFree(api.c_void_p(result.data))


class WeChat:
    def __init__(self, app_id="", secret="", version="release", host=""):
        self.app_id = app_id
        self._secret = secret
        self.version = version
        self.host = host
        self._token = ""
        self._until = 0.
        self._lock = Lock()

    @property
    def ready(self):
        return bool(re.fullmatch(r"wx[0-9a-fA-F]{16}", self.app_id) and
                    re.fullmatch(r"[0-9a-zA-Z_-]{24,128}", self._secret) and
                    self.version in {"release", "trial", "develop"})

    @classmethod
    def load(cls, root):
        local = Path(root) / "data/identity/wechat.dpapi"
        settings = {}
        if local.exists() and not any(k in os.environ for k in ("AEGIS_WX_APP_ID", "AEGIS_WX_APP_SECRET")):
            try:
                settings = json.loads(_protect(local.read_bytes(), decrypt=True))
            except (OSError, LoginError, ValueError):
                logging.error("微信配置读取失败，请使用原 Windows 账号重新配置。")
                return cls()
        def setting(key, default=""):
            return os.environ.get(key, settings.get(key, default)).strip()
        return cls(setting("AEGIS_WX_APP_ID"), setting("AEGIS_WX_APP_SECRET"),
                   setting("AEGIS_WX_VERSION", "release"), setting("AEGIS_PUBLIC_HOST").lower())

    def save(self, root):
        if not self.ready:
            raise LoginError("请核对微信小程序 AppID、AppSecret 和版本。")
        raw = json.dumps({"AEGIS_WX_APP_ID": self.app_id, "AEGIS_WX_APP_SECRET": self._secret,
                          "AEGIS_WX_VERSION": self.version, "AEGIS_PUBLIC_HOST": self.host}).encode()
        encrypted = _protect(raw)
        directory = Path(root) / "data/identity"
        directory.mkdir(parents=True, exist_ok=True)
        temp = directory / "wechat.dpapi.tmp"
        temp.write_bytes(encrypted)
        temp.replace(directory / "wechat.dpapi")

    def check(self):
        if not self.ready:
            raise LoginError("微信登录尚未配置，请联系管理员完成小程序接入。")

    @staticmethod
    def _call(path, *, params=None, payload=None, image=False):
        # Never log request exceptions. Their URL may include the AppSecret, code or access token.
        try:
            with requests.Session() as http:
                http.trust_env = False
                response = http.request("POST" if payload is not None else "GET",
                                        "https://api.weixin.qq.com/" + path, params=params,
                                        json=payload, timeout=(4, 10), allow_redirects=False)
                if response.status_code != 200:
                    raise LoginError("微信服务暂不可用，请稍后重试。")
                if image and 64 <= len(response.content) <= 1024 * 1024:
                    for signature, mime in [(b"\x89PNG\r\n\x1a\n", "png"), (b"\xff\xd8\xff", "jpeg")]:
                        if response.content.startswith(signature):
                            return "data:image/" + mime + ";base64," + base64.b64encode(response.content).decode()
                data = response.json()
                if not isinstance(data, dict):
                    raise ValueError
                return data
        except LoginError:
            raise
        except (requests.RequestException, ValueError, TypeError, OSError):
            raise LoginError("微信接口未响应，请检查服务器网络后重试。") from None

    def exchange(self, code):
        self.check()
        data = self._call("sns/jscode2session", params={
            "appid": self.app_id, "secret": self._secret, "js_code": code, "grant_type": "authorization_code",
        })
        if (data.get("errcode", 0) != 0 or not isinstance(data.get("openid"), str)
                or not re.fullmatch(r"[A-Za-z0-9_-]{8,128}", data["openid"]) or not data.get("session_key")):
            raise LoginError("微信登录凭证无效或已过期，请重新登录。")
        return data["openid"]

    def _access_token(self, invalid=""):
        with self._lock:
            if self._until > time.monotonic() and self._token != invalid:
                return self._token
            data = self._call("cgi-bin/stable_token", payload={
                "grant_type": "client_credential", "appid": self.app_id,
                "secret": self._secret, "force_refresh": False,
            })
            if (data.get("errcode", 0) != 0 or not isinstance(data.get("access_token"), str)
                    or not data["access_token"] or type(data.get("expires_in")) is not int):
                raise LoginError("无法获取小程序凭证，请核对服务端配置和微信接口 IP 白名单。")
            self._token = data["access_token"]
            self._until = time.monotonic() + max(0, min(7200, data["expires_in"]) - 120)
            return self._token

    def qr_image(self, scene):
        self.check()
        invalid = ""
        for _ in range(2):
            token = self._access_token(invalid)
            image = self._call("wxa/getwxacodeunlimit", params={"access_token": token},
                               payload={"scene": scene, "page": "pages/auth/index", "width": 430,
                                        "env_version": self.version, "check_path": self.version == "release"},
                               image=True)
            if isinstance(image, str):
                return image
            if image.get("errcode") not in (40001, 40014, 42001):
                break
            invalid = token
        raise LoginError("微信未生成小程序码，请核对上线版本、登录页面和接口权限。")
