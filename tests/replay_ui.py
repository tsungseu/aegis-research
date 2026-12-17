"""Offline clock and deterministic quotes for the expendable paired UI test only."""
from datetime import datetime, time, timedelta
from pathlib import Path
from threading import Event
from time import monotonic

import pandas as pd

from src.practice_quotes import NY, SEED

START=float((Path(__file__).parent/"replay-clock").read_text())
bars=pd.read_parquet(SEED)
CLOSE=bars.sort_values("date").groupby("symbol").last()["close"].to_dict()
DAY=bars.date.max()+pd.offsets.BDay()
OPEN=datetime.combine(DAY.date(),time(10,0,5),NY)
CONTROL=Path(__file__).parent/"replay-trigger"


def clock():
    return OPEN+timedelta(seconds=monotonic()-START)


class ReplayUI:
    def __init__(self,*,capture):
        assert capture
        self.arrived=Event()
        self.codes={}
        self.number=100000
        self.generation=1

    def watch(self,client,spec,**kwargs):
        self.codes=dict(spec["codes"])

    def drain(self):
        self.number+=1
        moves={}
        if CONTROL.is_file():
            message=CONTROL.read_text()
            if message=="disconnect":
                self.generation+=1
                return dict(connected=False,message="OpenD 未连接",generation=self.generation,
                            markets={},rights={},issues={},quotes=[])
            moves=dict(line.split() for line in message.splitlines())
        quotes=[]
        for symbol,code in self.codes.items():
            if symbol not in CLOSE:
                continue
            last=round(float(CLOSE[symbol]),4)
            raw=dict(state="NORMAL",suspended=False,prev=last,last=last*float(moves.get(symbol,"1.002")),
                     vol=self.number,time=clock().strftime("%Y-%m-%d %H:%M:%S.%f"))
            quotes.append((code,raw,False))
        return dict(connected=True,message="回放",generation=self.generation,markets={"US":"AFTERNOON"},
                    rights={"US":"LV1"},issues={},quotes=quotes)

    def close(self):
        self.arrived.set()
