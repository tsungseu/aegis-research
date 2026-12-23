"""Build a new offline installation alongside a stopped previous installation.

Use Python 3.11+. Never updates an existing file in either source directory.
All data copies stay on this computer. The new location must not exist.
"""
from __future__ import annotations

import argparse
from contextlib import closing
from hashlib import sha256
import json
from pathlib import Path
import shutil
import sqlite3
import sys
import tempfile

ROOT=Path(__file__).resolve().parents[1]
if str(ROOT) not in sys.path:
    sys.path.insert(0,str(ROOT))
from tools.ledger_recovery import recover


def _safe(root,path):
    abs_path=path.resolve()
    if abs_path!=path or not abs_path.is_relative_to(root):
        raise ValueError("安装包或数据包含链接、跨目录路径，未复制。")
    return path


def _sqlite(src,dest):
    if src.name=="ledger.sqlite3":
        return recover(src,"snapshot",dest)
    with closing(sqlite3.connect(src.as_uri()+"?mode=ro",uri=True,timeout=2)) as old:
        with closing(sqlite3.connect(dest)) as new:
            old.backup(new)
            if new.execute("PRAGMA integrity_check").fetchall()!=[("ok",)]:
                raise ValueError("关联数据库完整性检查失败。")


def _verified_files(package):
    manifest=_safe(package,package/"release-manifest.json")
    info=json.loads(manifest.read_text(encoding="utf-8"))
    if info.get("version")!="0.2.0-beta":
        raise ValueError("请在解压后的 0.2.0-beta 安装包目录执行。")
    files=info["files"]
    for name in ("launch.py","start-local.cmd","config/universe.default.yaml","app.py"):
        if name not in files:
            raise ValueError("升级包不完整。")
    for rel,digest in files.items():
        src=_safe(package,package/rel)
        if src.is_relative_to(package/"data") or src.is_relative_to(package/".venv") or src.is_dir():
            raise ValueError("清单包含非发布目录。")
        if sha256(src.read_bytes()).hexdigest()!=digest:
            raise ValueError("发布文件校验失败。"+rel)
        yield src
    yield manifest


def upgrade(old,dest,package=ROOT):
    old,package=Path(old).resolve(strict=True),Path(package).resolve(strict=True)
    dest=Path(dest).absolute()
    if dest.exists() or dest.is_symlink() or dest.resolve()!=dest or not dest.parent.is_dir():
        raise ValueError("请选择已有父目录内尚未创建的新目录。")
    if (dest.is_relative_to(old) or dest.is_relative_to(package) or old.is_relative_to(package)
            or package.is_relative_to(old)):
        raise ValueError("旧安装、新目录和升级包须分开存放。")
    if not (old/"app.py").is_file() or not (old/"config/universe.yaml").is_file() or not (old/"data").is_dir():
        raise ValueError("找不到旧项目、个人配置或完整数据目录。")
    reports=[]
    with tempfile.TemporaryDirectory(prefix="aegis-upgrade-",dir=dest.parent) as work:
        staging=Path(work)/"verified"
        for src in _verified_files(package):
            to=staging/src.relative_to(package)
            to.parent.mkdir(parents=True,exist_ok=True)
            shutil.copy2(src,to)
        shutil.copy2(_safe(old,old/"config/universe.yaml"),staging/"config/universe.yaml")
        root=_safe(old,old/"data")
        before={}
        for src in root.rglob("*"):
            _safe(old,src)
            to=staging/src.relative_to(old)
            if src.is_dir():
                to.mkdir(parents=True,exist_ok=True)
                continue
            if not src.is_file() or src.name.endswith(("-wal","-journal","-shm",".tmp")):
                continue
            to.parent.mkdir(parents=True,exist_ok=True)
            st=src.stat()
            before[src]=(st.st_mtime_ns,st.st_size)
            if src.suffix in (".db",".sqlite",".sqlite3") and st.st_size:
                report=_sqlite(src,to)
                if report:
                    reports.append((src,report))
            else:
                if src.name=="ledger.sqlite3":
                    raise ValueError("旧账本为空，已中止。请恢复完整备份。")
                shutil.copy2(src,to)
        for src,signature in before.items():
            st=src.stat()
            if signature!=(st.st_mtime_ns,st.st_size):
                raise ValueError("复制期间数据发生变化。请先停止所有旧服务。")
        for src,info in reports:
            if recover(src)!=info or recover(staging/src.relative_to(old))!=info:
                raise ValueError("升级副本核账失败。")
        for area in (staging/"data",staging/"data/local-preview"):
            users=area/"users"
            if users.exists() and any(users.iterdir()):
                if not (area/"identity/users.sqlite3").is_file():
                    raise ValueError("身份库缺失，已中止。")
                for person in users.iterdir():
                    if person.is_dir() and not all((person/s).is_file() for s in
                            ("config/universe.yaml","data/practice/ledger.sqlite3")):
                        raise ValueError("用户目录缺失配置或账本。")
        if dest.exists() or dest.is_symlink() or staging.resolve().parent!=Path(work).resolve():
            raise ValueError("目标路径已改变。")
        staging.rename(dest)
    return dict(ledgers=len(reports),gifts=sum(x["gifts"] for _,x in reports),
                trades=sum(x["trades"] for _,x in reports),active=sum(x["authorized"] for _,x in reports))


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--from",type=Path,required=True,dest="old")
    parser.add_argument("--to",type=Path,required=True,dest="dest")
    args=parser.parse_args()
    try:
        result=upgrade(args.old,args.dest)
    except (ValueError,OSError,sqlite3.Error,KeyError,TypeError) as exc:
        parser.exit(2,"未生成升级目录。"+str(exc)+"\n")
    print("已创建校验过的新副本，旧文件保持原样。")
    print(json.dumps(result,ensure_ascii=False))
    print("从新目录启动 start-local.cmd。不要同时启动旧副本。已有自动授权会在新服务启动后恢复。")


if __name__=="__main__":
    main()
