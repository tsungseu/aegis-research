"""Minute OHLC of accepted simulated USD marks, scoped to one grant and local session.

These are observations since subscription, not an exchange's complete minute feed.
Only the trading service writes samples, in the same transaction as each checkpoint.
"""
from __future__ import annotations


def reset(db):
    db.execute("""CREATE TABLE IF NOT EXISTS paper_samples(
                  symbol TEXT NOT NULL, minute TEXT NOT NULL, open REAL NOT NULL,
                  high REAL NOT NULL, low REAL NOT NULL, close REAL NOT NULL,
                  PRIMARY KEY(symbol,minute)) WITHOUT ROWID""")
    db.execute("DELETE FROM paper_samples")


def append(db, samples):
    if not samples:
        return
    days = {symbol:minute[:10] for symbol,minute in samples}
    db.executemany("DELETE FROM paper_samples WHERE symbol=? AND minute<?", days.items())
    db.executemany("""INSERT INTO paper_samples VALUES (?,?,?,?,?,?)
                      ON CONFLICT(symbol,minute) DO UPDATE SET
                      high=max(high,excluded.high),low=min(low,excluded.low),close=excluded.close""",
                   ((s,m,*values) for (s,m),values in samples.items()))


def bars(db,symbol):
    return [list(row) for row in db.execute("""SELECT minute,open,high,low,close
                 FROM paper_samples WHERE symbol=? ORDER BY minute""",(symbol,))]


def observe(db,samples,q,previous):
    s,minute,p=q["symbol"],q["quoteAt"][:16],q["price"]
    last=(previous or {}).get("sample")
    if not last:
        last=db.execute("""SELECT minute,open,high,low,close FROM paper_samples
                           WHERE symbol=? AND minute=?""",(s,minute)).fetchone()
    if last and last[0]==minute:
        bar=[last[1],max(last[2],p),min(last[3],p),p]
    else:
        bar=[p,p,p,p]
    q["sample"]=[minute,*bar]
    samples[s,minute]=bar
