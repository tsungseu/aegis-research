"""Fixtures for disposable workspaces. No login switches exist in the applications."""
from pathlib import Path
import secrets
import shutil

from src.identity import Identity
from src.wechat import WeChat


class FakeWeChat(WeChat):
    def __init__(self):
        super().__init__("wx" + "1"*16, secrets.token_hex(16))
        self.scene = None

    def exchange(self, code):
        return "offline-" + code.split("_")[0]

    def qr_image(self, scene):
        self.scene = scene
        return "test-image"


def store(root, **kw):
    path = Path(root) / "config/universe.default.yaml"
    path.parent.mkdir(exist_ok=True, parents=True)
    shutil.copyfile(Path(__file__).parent / "fixtures/universe.yaml", path)
    return Identity(root, FakeWeChat(), **kw)


def issue(auth, person="alice"):
    return auth.login(person + "_" + secrets.token_hex(8))["token"]


def grant(auth, token):
    proof, _ = auth.start_qr()
    auth.scan(token, auth.wx.scene)
    auth.scan(token, auth.wx.scene, True)
    return auth.poll(proof)[1]


def web_state(auth, token):
    return {"web": grant(auth, token), "binding": secrets.token_urlsafe(16)}


def authenticated_gateway(root, service):
    """Only this fixture connects the authenticated test user to a synthetic market."""
    from src.access import MobileAccess
    auth = store(Path(root) / "test_auth")
    token = issue(auth)
    access = MobileAccess(auth, service.feed)
    user = auth.verify(token, "mini")
    access._services[user.uid, user.space] = service
    return access, {"token": token, "user": user.public()}
