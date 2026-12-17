"""Server-side request authorization. Callers cannot select a user or storage path."""
from __future__ import annotations

from functools import lru_cache
import secrets
import threading

from .desk import Workstation
from .feeds import get_jobs
from .identity import exact, identity
from .local_preview import same_computer
from .wechat import LoginError, SessionExpired


def validate(action, args):
    if not isinstance(action, str) or len(action) > 64 or not isinstance(args, dict):
        raise ValueError("请求格式无效。")
    if {"uid", "user", "user_id", "userId", "openid", "openId", "accountId",
        "owner", "token", "space", "directory", "data_dir", "config_path"} & args.keys():
        raise ValueError("请勿指定账户或工作区。")


def start_if_needed(dm, action, result):
    if action in ("paperAuto", "paperState", "paperClaim", "paperVersion") and result.get("auto", {}).get("enabled") is True:
        from .practice_auto import ensure_runner
        ensure_runner(dm)


class DesktopAccess:
    """The web bearer and QR redemption proof live only in Streamlit session state."""
    def __init__(self, auth=None):
        self.auth = auth or identity()

    def guest(self, state, reason=""):
        state.clear()
        return {"guest": self.auth.info(), "reason": reason}

    def request(self, state, message, peer="", headers=None):
        if self.auth.local and not same_computer(peer, headers):
            state.clear()
            raise LoginError("本地测试仅限使用本机 127.0.0.1 地址访问。")
        action = message.get("action", "bootstrap")
        args = message.get("args", {})
        validate(action, args)
        token = state.get("web")
        if not token:
            if action == "authStart":
                exact(args)
                proof, qr = self.auth.start_qr(state.pop("proof", ""), peer)
                state["proof"] = proof
                return {"qr": qr}
            if action == "authCancel":
                exact(args)
                self.auth.cancel(state.pop("proof", ""))
                return self.guest(state)
            if action == "authLocal":
                exact(args)
                token = self.auth.local_login("web", peer=peer)["token"]
                state.clear()
                state.update(web=token, binding=secrets.token_urlsafe(16))
                action, args = "bootstrap", {}
            elif action == "authPoll":
                exact(args)
                result, token = self.auth.poll(state.get("proof", ""))
                if result not in ("scanned", "waiting"):
                    state.pop("proof", None)
                if not token:
                    return {"qr": {"state": result}}
                state.clear()
                state.update(web=token, binding=secrets.token_urlsafe(16))
                action, args = "bootstrap", {}
            elif action == "bootstrap":
                self.auth.cancel(state.pop("proof", ""))
                return self.guest(state)
            else:
                return self.guest(state, "请先使用微信扫码登录。")
        try:
            user = self.auth.verify(token, "web")
            if action != "bootstrap" and message.get("binding") != state.get("binding"):
                raise LoginError("登录会话已切换，请刷新页面。")
            if action == "authLogout":
                exact(args, "everywhere")
                self.auth.logout(token, "web", args["everywhere"])
                return self.guest(state, "已安全退出。")
            if action.startswith("auth"):
                raise LoginError("账户已登录。")
            with self.auth.spaces.edit(user, action):
                self.auth.verify(token, "web")
                dm = self.auth.spaces.manager(user)
                jobs = get_jobs(dm.data_dir.resolve().as_posix())
                desk = Workstation(dm, state.setdefault("workspace", {}), jobs)
                result = desk.process({"action": action, "args": args})
                start_if_needed(dm, action, result.get("paper", {}))
            self.auth.verify(token, "web")
            if action == "bootstrap":
                result.update(user=user.public(), binding=state["binding"])
            return result
        except SessionExpired as exc:
            return self.guest(state, str(exc))


@lru_cache(maxsize=1)
def desktop():
    result = DesktopAccess()
    if result.auth.ready:
        result.auth.spaces.resume(result.auth.accounts())
    return result


class MobileAccess:
    def __init__(self, auth=None, feed=None):
        from .opend import OpenDFeed
        self.auth = auth or identity()
        self.feed = feed or OpenDFeed()
        self._lock = threading.Lock()
        self._services = {}

    def service(self, user):
        from .mobile import MobileService
        key = (user.uid, user.space)
        with self._lock:
            if key not in self._services:
                if len(self._services) >= 128:
                    self._services.pop(next(iter(self._services)))
                self._services[key] = MobileService(lambda: self.auth.spaces.manager(user), feed=self.feed)
            return self._services[key]

    def request(self, action, args, token, peer="", headers=None):
        if self.auth.local and not same_computer(peer, headers):
            raise LoginError("测试账户只允许本机预览使用。")
        validate(action, args)
        if action == "authInfo":
            exact(args)
            return self.auth.info()
        if action == "authWechat":
            exact(args, "code")
            return self.auth.login(args["code"], peer=peer, previous=token)
        if action == "authLocal":
            exact(args)
            return self.auth.local_login("mini", peer=peer, previous=token)
        user = self.auth.verify(token, "mini")
        if action == "authMe":
            exact(args)
            return {"user": user.public()}
        if action == "authLogout":
            exact(args, "everywhere")
            return self.auth.logout(token, "mini", args["everywhere"])
        if action in ("authScan", "authConfirm"):
            if self.auth.local:
                raise LoginError("本地测试账户不支持微信扫码。")
            if action == "authScan":
                exact(args, "scene")
                return self.auth.scan(token, args["scene"])
            exact(args, "scene", "approve")
            if type(args["approve"]) is not bool:
                raise LoginError("请选择确认登录或取消。")
            return self.auth.scan(token, args["scene"], args["approve"])
        if action.startswith("auth"):
            raise LoginError("登录操作无效。")
        with self.auth.spaces.edit(user, action):
            self.auth.verify(token, "mini")
            service = self.service(user)
            result = service.request(action, args)
            if action in ("paperAuto", "paperState", "paperClaim", "paperVersion") and result.get("auto", {}).get("enabled"):
                start_if_needed(service.maker(), action, result)
        self.auth.verify(token, "mini")
        return result
