"""V14. Source, net realized P&L, entitlement and FX must all reconcile."""
from unittest.mock import patch
import pandas as pd

from src import practice as desk, practice_sync as sync, order_bookkeeping as book
from src.practice_quotes import item
from tests.test_order_lifecycle import LedgerCase


class Attribution(LedgerCase):
    def fill(self, q, n, side, auto):
        with sync.store(self.dm) as db:
            a=sync.account(db)
            ticket=desk.trade(a,q,n,side,"执行测试")
            ticket.update(time=desk.stamp(),automatic=auto,origin="策略执行器" if auto else "Web",
                          strategyVersion=7 if auto else None)
            book.book_legacy(db,ticket)
            desk.log(db,ticket)
            a["revision"]+=1
            desk.save(db,a)
            return ticket

    def test_sell_sources_corporate_actions_and_foreign_exchange(self):
        def us(px,day):
            return item("AAPL","苹果","stock","US","USD",px,"2026-12-"+day)
        buy=self.fill(us(50,"14"),10000,"buy",False)
        sell=self.fill(us(55,"15"),4000,"sell",True)
        q=us(28,"17")
        raw=pd.DataFrame(dict(symbol=["AAPL"]*2,date=pd.to_datetime(["2026-12-16","2026-12-17"]),
                              split=[1.,2.],dividend=[.25,0.]))
        with patch.object(self.service.quotes,"book",return_value=({"AAPL":q},raw,{})):
            first=self.request("labBundle")
            again=self.request("labBundle")
            self.assertEqual(again["account"],first["account"])
            self.assertEqual(first["account"]["dividends"],3.)
            self.assertEqual(first["account"]["positions"][0]["qty"],12.)
            self.assertEqual(first["pnl"]["unrealized"],first["account"]["unrealized"])
            self.assertEqual(first["pnl"]["differenceMicros"],0)
        last=self.fill(us(29,"18"),12000,"sell",False)
        self.assertEqual(desk.convert(sell["realized"]),desk.convert(sell["delta"])-
                         desk.portion(-desk.convert(buy["delta"]),4,10))
        self.assertEqual(desk.convert(last["realized"])+desk.convert(sell["realized"]),
                         sum(desk.convert(x["delta"]) for x in [buy,sell,last]))
        def cn(rate,day):
            return item("510300.SH","沪深","etf","CN","CNY",4.5,"2026-12-"+day,rate=rate,lot=100)
        opening=self.fill(cn(.14,"17"),200000,"buy",False)
        close=self.fill(cn(.15,"18"),100000,"sell",True)
        self.fill(cn(.15,"21"),100000,"sell",True)
        totals=self.request("pnlBreakdown")
        self.assertEqual(set(totals["checksMicros"].values()),{0})
        self.assertEqual(totals["unrealized"],0)
        self.assertEqual(desk.convert(totals["fx"]),round(desk.convert(opening["gross"])*(.15/.14-1)))
        self.assertEqual(totals["cashUsdMicros"],desk.GIFT+desk.convert(totals["realized"]))
        buckets={b["name"]:b for b in totals["items"]}
        self.assertEqual(buckets["手动交易"]["realized"],last["realized"])
        self.assertEqual(buckets["自动交易"]["trades"],3)
        self.assertEqual(buckets["分红"]["realized"],3)
        self.assertEqual(buckets["自动交易"]["fx"],totals["fx"])
        self.assertEqual(len(buckets),3)
        event=self.request("orderList",orderId=close["orderId"])["items"][0]["fills"][0]
        self.assertEqual((event["entrySources"],event["strategyVersion"],event["rate"]),
                         (["手动交易 · Web"],7,.15))
        self.assertEqual(event["fx"],totals["fx"]/2)
        with sync.store(self.dm) as db:
            children=db.execute("SELECT json_extract(record,'$.side') FROM events").fetchall()
            self.assertEqual(children.count(("dividend",)),1)
            self.assertEqual(children.count(("split",)),1)
            self.assertEqual(sync.account(db)["holdings"],{})
        print("V14",totals)

    def test_grant_epoch_changes_invalidate_previous_preview(self):
        p=self.request("orderPreview",symbol="QQQ",side="buy",qty="1",type="limit",limit="50.00")
        with sync.store(self.dm) as db:
            a=sync.account(db)
            a["autoEpoch"]=1
            desk.save(db,a)
        with self.assertRaisesRegex(ValueError,"重新预览"):
            self.request("orderSubmit",requestId="previous",previewId=p["previewId"],accountRev=p["accountRev"])
        self.assertEqual(self.request("orderList")["items"],[])
