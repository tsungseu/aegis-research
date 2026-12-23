"""Export a local beta from source, never carrying the operator's private files."""
from __future__ import annotations

import argparse
import csv
from hashlib import sha256
from io import StringIO
import json
from pathlib import Path
import subprocess
import zipfile

ROOT = Path(__file__).resolve().parents[1]
VERSION = "0.2.0-beta"
PREFIX = "Aegis_Research_" + VERSION
FILES = {
    ".gitignore", ".streamlit/config.toml", "app.py", "launch.py", "mobile_gateway.py",
    "wechat_admin.py", "README.md", "package.json", "requirements.txt",
    "requirements-mobile.txt", "requirements-win-py311.txt", "config/practice_daily.parquet",
    "config/practice_strategies.json", "config/practice_us.json", "config/universe.default.yaml",
    "config/universe.yaml", "start-local.cmd", "start-both.cmd", "start-mini.cmd", "start-phone.cmd",
    "start.cmd", "setup-wechat.cmd"
}
TREES = {"src", "tools", "mobile_preview", "miniprogram", "docs", "tests"}
FORMATS = {".py", ".js", ".mjs", ".cjs", ".json", ".css", ".html", ".md", ".svg", ".png", ".txt",
           ".wxml", ".wxss", ".yaml"}


def project_files():
    names = subprocess.check_output(["git","ls-files","-co","--exclude-standard","-z"],cwd=ROOT)
    included = set()
    for name in sorted(set(names.decode("utf8").split("\0"))-{""}):
        p = Path(name)
        if ".." in p.parts or p.is_absolute() or "private" in p.name or p.name.startswith(".env"):
            continue
        if name not in FILES and (p.parts[0] not in TREES or p.suffix not in FORMATS):
            continue
        source = ROOT / ("config/universe.default.yaml" if name=="config/universe.yaml" else name)
        if source.resolve()!=source or not source.is_file():
            raise ValueError("Unexpected path: "+name)
        data=source.read_bytes()
        if name=="miniprogram/project.config.json" and json.loads(data)["appid"]!="touristappid":
            raise ValueError("Use the public test AppID in the development tree.")
        if name=="miniprogram/config.js" and b"http://127.0.0.1:8765" not in data:
            raise ValueError("Use the default loopback endpoint.")
        included.add(name)
        yield name,data
    missing=FILES-included
    if missing:
        raise ValueError(f"Missing files: {sorted(missing)}")


def wheels(folder):
    rows=[]
    for p in sorted(folder.glob("*.whl")):
        if p.is_symlink():
            raise ValueError("Wheel link refused")
        data=p.read_bytes()
        rows.append((p.name,sha256(data).hexdigest(),len(data)))
        yield "wheelhouse/"+p.name,data
    pins=(ROOT/"requirements-win-py311.txt").read_text(encoding="utf8")
    if len(rows)!=sum("==" in line for line in pins.splitlines()):
        raise ValueError("Incomplete wheelhouse")
    text=StringIO(newline="")
    writer=csv.writer(text)
    writer.writerow(("filename","sha256","bytes"))
    writer.writerows(rows)
    yield "wheelhouse/manifest.csv",text.getvalue().encode("utf-8-sig")


def build(dest, wheelhouse=None):
    dest.mkdir(parents=True,exist_ok=True)
    name=PREFIX+("_win311" if wheelhouse else "_source")+".zip"
    path=dest/name
    manifest={}
    with zipfile.ZipFile(path,"x",compression=zipfile.ZIP_DEFLATED,compresslevel=6) as z:
        def add(key,data):
            manifest[key]=sha256(data).hexdigest()
            z.writestr(PREFIX+"/"+key,data,compress_type=(zipfile.ZIP_STORED if key.endswith(".whl")
                                                         else zipfile.ZIP_DEFLATED))
        for key,data in project_files():
            add(key,data)
        if wheelhouse:
            for key,data in wheels(wheelhouse):
                add(key,data)
        z.writestr(PREFIX+"/release-manifest.json",json.dumps(dict(version=VERSION,files=manifest),
                   ensure_ascii=False,indent=2).encode("utf8"))
    with zipfile.ZipFile(path) as z:
        if z.testzip() is not None:
            raise ValueError("Archive check failed")
    print(path.name, len(manifest), path.stat().st_size, sha256(path.read_bytes()).hexdigest())


if __name__=="__main__":
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("--dest",type=Path,required=True)
    p.add_argument("--wheelhouse",type=Path)
    args=p.parse_args()
    build(args.dest,args.wheelhouse)
