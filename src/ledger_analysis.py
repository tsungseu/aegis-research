"""Read-only attribution of the immutable journal. Never re-book fees or impact."""
from collections import defaultdict
from decimal import Decimal
import json

from . import practice as desk


def _entries(db, scope):
    if scope == "account":
        for event_id, raw in db.execute("SELECT id,record FROM events ORDER BY id"):
            f = json.loads(raw)
            if f.get("side") in ("buy", "sell"):
                f.setdefault("orderId", f"legacy-{event_id}")
            yield f
    else:
        for raw, in db.execute("SELECT record FROM fills WHERE scope=? ORDER BY rowid", (scope,)):
            yield json.loads(raw)


def _empty():
    return dict(units=0, gross=0, local=Decimal(0), origins=set(), complete=True)


def analyze(db, a, scope, *, marks=None, order=None):
    """Use weighted gross local cost at exit FX vs historic USD gross cost.

    At each partial exit allocate the same share of both gross pools. Realized
    net P&L remains the journal's value (average cost including entry fee).
    Currency effects are one component of it. A split changes only the units.
    """
    buckets, totals, details = {}, defaultdict(_empty), []
    movements = 0
    columns = ("realized", "fees", "slip", "fx")
    for f in _entries(db, scope):
        side = f["side"]
        movements += desk.convert(f.get("delta", 0))
        if side == "gift":
            continue
        p = totals[f["symbol"]]
        n = round(f.get("qty", 0)*1000)
        if side == "split":
            p["units"] = n
            continue
        if side not in ("buy", "sell", "dividend"):
            continue
        label = "分红" if side == "dividend" else "自动交易" if f.get("automatic") else "手动交易"
        b = buckets.setdefault(label, dict(name=label, realized=0, fees=0, slip=0, fx=0, trades=0, fxMissing=0))
        if side == "dividend":
            b["realized"] += desk.convert(f["delta"])
            continue
        b["trades"] += 1
        for dst, src in (("realized","realized"), ("fees","fee"), ("slip","slip")):
            b[dst] += desk.convert(f.get(src, 0))
        gross = desk.convert(f.get("gross", 0))
        rate = Decimal(str(f.get("rate") or (1 if f.get("currency") == "USD" else 0)))
        if side == "buy":
            p["units"] += n
            p["gross"] += gross
            p["origins"].add(label + " · " + (f.get("origin") or "当时未记录"))
            if rate > 0 and gross:
                p["local"] += Decimal(gross) / rate
            else:
                p["complete"] = False
        else:
            f["entrySources"] = sorted(p["origins"])
            f["basis"] = desk.usd(desk.convert(f["delta"]) - desk.convert(f["realized"]))
            if 0 < n <= p["units"]:
                local = p["local"] * n / p["units"]
                usd = desk.portion(p["gross"], n, p["units"])
                if rate > 0 and p["complete"]:
                    fx = 0 if f.get("currency") == "USD" else round(local * rate - usd)
                    b["fx"] += fx
                    f["fx"] = desk.usd(fx)
                p["gross"] -= usd
                p["local"] -= local
                p["units"] -= n
            if "fx" not in f:
                b["fxMissing"] += 1
            if not p["units"]:
                del totals[f["symbol"]]
        if order and f.get("orderId") == order:
            details.append(f)
    if order:
        return details
    nav = desk.valuation(a, marks or {})[0]
    basis = sum(x["cost"] for x in a["holdings"].values())
    checks = dict(realized=a["realized"]-sum(b["realized"] for b in buckets.values()),
                  cash=a["cash"]-movements-(0 if scope=="account" else desk.GIFT),
                  capital=a["cash"]+basis-desk.GIFT-a["realized"],
                  fees=a["fees"]-sum(b["fees"] for b in buckets.values()),
                  slip=a["slip"]-sum(b["slip"] for b in buckets.values()))
    return dict(items=[{**b, **{k:desk.usd(b[k]) for k in columns}} for b in buckets.values()],
                realized=desk.usd(a["realized"]), unrealized=desk.usd(nav-desk.GIFT-a["realized"]),
                fx=desk.usd(sum(b["fx"] for b in buckets.values())),
                fxMissing=sum(b["fxMissing"] for b in buckets.values()), checksMicros=checks,
                differenceMicros=sum(abs(v) for v in checks.values()))
