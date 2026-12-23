"""校验一键安装包中的依赖清单，仅在本地执行，不访问网络。"""
from __future__ import annotations
import csv
from hashlib import file_digest
from pathlib import Path
import re
import sys

wheelhouse = Path(__file__).resolve().parents[1] / "wheelhouse"
if sys.version_info[:2] != (3, 11) or sys.maxsize <= 2**32 or sys.platform != "win32":
    raise SystemExit("This wheelhouse requires 64-bit CPython 3.11 on Windows x64.")
with (wheelhouse / "manifest.csv").open("r", encoding="utf-8-sig", newline="") as source:
    rows = list(csv.DictReader(source))
pins=(wheelhouse.parent/"requirements-win-py311.txt").read_text(encoding="utf-8").splitlines()
required={tuple(re.sub(r"[-_.]+","_",s.strip().lower()).split("==")) for s in pins if "==" in s}
actual={tuple(re.sub(r"[-_.]+","_",v.lower()) for v in x["filename"].split("-")[:2]) for x in rows}
if not required or len(rows)!=len(required) or actual!=required:
    raise SystemExit(f"Missing or mismatched dependencies. Please extract all {len(required)} locked wheels.")
if {r["filename"] for r in rows} != {f.name for f in wheelhouse.glob("*.whl")}:
    raise SystemExit("The dependency list has changed. Please extract the original package again.")
for row in rows:
    name = row["filename"]
    if not re.fullmatch(r"[\w.+-]+\.whl", name):
        raise SystemExit("Invalid wheel filename.")
    with (wheelhouse / name).open("rb") as f:
        if file_digest(f, "sha256").hexdigest() != row["sha256"]:
            raise SystemExit("Checksum mismatch: " + name)
print(f"Verified {len(required)} local dependency files.")
