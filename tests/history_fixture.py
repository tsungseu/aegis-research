"""Deterministic exchange-calendar fixtures. Never presented as provider data."""
from datetime import date,timedelta

import pandas as pd
import numpy as np
from src import market_clock as clock,market_history as history


def prices(dm,s,start="2026-03-02",end="2026-03-03",*,minute=True,drop=None):
    lo=str(date.fromisoformat(start)-timedelta(days=155))
    m=clock.market(s)
    days=clock.sessions(m,lo,end)
    factor=1 if m=="US" else .08
    price=(50.+np.arange(len(days))*.07+np.sin(np.arange(len(days))/3)*.075)*factor
    daily=pd.DataFrame(dict(date=days,open=price,high=price*1.006,low=price*.994,close=price,volume=10e6))
    d=history.normalize(daily,s,"1d",zone=clock.ZONE[m])
    history.publish(dm,s,"1d","local",d)
    if not minute:
        return
    frames=[]
    for i,day in enumerate(days):
        if day<start:
            continue
        ts=clock.minutes(m,day,s)
        value=price[i]*(1+np.arange(len(ts))*.000001)
        frames.append(pd.DataFrame(dict(ts=ts,open=value,close=value,high=value*1.00005,low=value*.99995,volume=10e5)))
    bars=history.normalize(pd.concat(frames,ignore_index=True),s,"1m")
    history.publish(dm,s,"1m","local",bars if drop is None else bars.drop(index=drop))
    return bars


def fx(dm,start,end):
    days=pd.date_range(str(date.fromisoformat(start)-timedelta(days=165)),end,freq="D")
    for s,rate in zip(history.FX,(7.2,.92)):
        bars=history.normalize(pd.DataFrame(dict(date=days,close=rate)),s,"1d",zone="UTC")
        history.publish(dm,s,"1d","local",bars)


def trial(mode):
    return {"rules":dict(schema=2,template=mode,baseFilter=False,allocate=dict(method="equal"))}
