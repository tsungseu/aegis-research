"""Offline paper trading acceptance. Every test has a new private temporary data directory."""
from __future__ import annotations

from contextlib import closing
from concurrent.futures import ThreadPoolExecutor
from copy import deepcopy
import json, sqlite3, tempfile,unittest
from pathlib import Path
from unittest.mock import patch

import pandas as pd

from src.data_manager import DataManager
from src.practice import PracticeService, USD, GIFT, cost, affordable, units
from src.practice_quotes import PracticeQuotes, GROUPS, SYMBOLS, fx_to_usd, SEED
from src.practice_strategy import guard, stock_selection


class PaperTest(unittest.TestCase):
    def setUp(self):
        self.temp=tempfile.TemporaryDirectory()
        self.dm=DataManager(config_path=Path(__file__).parent/"fixtures/universe.yaml",data_dir=self.temp.name)
        self.s=PracticeService()
        self.pm={}
    def tearDown(self):self.temp.cleanup()
    def req(self,action,**kw):
        result=self.s.request(self.dm,action,kw,self.pm)
        json.dumps(result,allow_nan=False)
        return result
    def state(self):return self.req('paperState')['account']
    def claim(self):return self.req('paperClaim')['account']
    def manual(self,symbol='AAPL',side='buy',qty='0.250'):
        return dict(mode='manual',symbol=symbol,side=side,quantity=qty)
    def preview(self,intent):
        version=self.state()['revision']
        p=self.req('paperPlan',intent=intent,revision=version)
        return p,dict(ticket=p['ticket'],intent=intent,revision=version)
    def fill(self,intent):
        p,args=self.preview(intent)
        r=self.req('paperTrade',**args)
        self.assertEqual(p['after'],r['cash'])
        return p
    def test_visible_gift_not_credited_until_activation(self):
        self.assertFalse(self.state()['active'])
        with self.assertRaises(ValueError):self.preview(self.manual())
        with self.assertRaises(ValueError):self.req('paperClaim',amount=50_000)
        with self.assertRaises(ValueError):self.req('paperDeposit',amount=500_000)
        a=self.claim()
        self.assertEqual((a['cash'],a['equity'],a['revision']),(1000.,1000.,1))
        self.assertEqual(self.claim(),a)
        self.assertFalse(self.req('paperClaim')['created'])
        self.assertEqual(len(a['history']),1)
        self.assertFalse(self.dm.holdings_path.exists())
    def test_simultaneous_claim_on_two_gateways(self):
        def claim(_):
            return PracticeService().request(self.dm,'paperClaim',{},self.pm)['created']
        with ThreadPoolExecutor(max_workers=5) as p:
            self.assertEqual(sum(p.map(claim,range(5))),1)
        self.assertEqual(self.state()['cash'],1000.)
        self.assertEqual(len(self.state()['history']),1)
    def test_personal_ledger_and_config_never_touched(self):
        self.dm.holdings_path.write_bytes(b'keep-original-not-a-ledger')
        source=self.dm.config_path.read_bytes()
        self.claim();self.fill(self.manual())
        self.fill(dict(mode='mixed',scope='cash'))
        self.assertEqual(self.dm.holdings_path.read_bytes(),b'keep-original-not-a-ledger')
        self.assertEqual(source,self.dm.config_path.read_bytes())
    def test_preview_no_debit_and_exact_duplicate(self):
        old=self.claim();p,payload=self.preview(self.manual())
        self.assertEqual(old,self.state())
        self.assertGreater(p['slip'],0);self.assertGreater(p['fees'],0)
        self.assertEqual(len(p['orders']),1)
        first=self.req('paperTrade',**payload)
        self.s=PracticeService()
        self.assertTrue(self.req('paperTrade',**payload)['replayed'])
        after=self.claim()
        self.assertEqual(after['cash'],first['cash'])
        self.assertEqual(after['trades'],1)
        with self.assertRaises(ValueError):self.req('paperTrade',**{**payload,'intent':self.manual('QQQ')})
    def test_double_confirmation_and_version_conflict(self):
        self.claim()
        _,one=self.preview(self.manual())
        _,two=self.preview(self.manual('TSLA'))
        def book(_):return PracticeService().request(self.dm,'paperTrade',one,{})['replayed']
        with ThreadPoolExecutor(max_workers=4) as pool:
            self.assertEqual(sum(pool.map(book,range(4))),3)
        with self.assertRaises(ValueError):self.req('paperTrade',**two)
        self.assertEqual(self.state()['trades'],1)
    def test_overspend_forgery_and_invalid_quantities(self):
        initial=self.claim()
        bad=[self.manual(qty=q) for q in ('0','0.0009','-4','NaN','1e8','0.000','9999999999','1.0.2',True,[],0.25)]
        bad.extend([self.manual('AAPL','sell'),self.manual('AAPL','buy','99999'),self.manual('AAPL','long'),
                    self.manual('not_found'),{**self.manual(),'price':1},dict(mode='mixed',scope='invalid')])
        for intent in bad:
            with self.subTest(intent=intent),self.assertRaises(ValueError):self.preview(intent)
        _,payload=self.preview(self.manual())
        with self.assertRaises(ValueError):self.req('paperTrade',**{**payload,'ticket':'0'*64})
        with self.assertRaises(ValueError):self.req('paperTrade',**{**payload,'intent':self.manual('QQQ')})
        self.assertEqual(self.state(),initial)
    def test_reprice_invalidates_all_orders(self):
        self.claim();p,args=self.preview(dict(mode='mixed',scope='all'))
        a=self.state()
        q,d,r=self.s.quotes.book(self.dm)
        sym=p['orders'][-1]['symbol']
        q[sym]=dict(q[sym],price=q[sym]['price']*1.07)
        with patch.object(self.s.quotes,'book',return_value=(q,d,r)),self.assertRaises(ValueError):
            self.req('paperTrade',**args)
        self.assertEqual(a,self.state())
    def test_manual_cost_basis_partial_and_roundtrip(self):
        self.claim()
        for k in ('0.101','0.250','0.299'):
            self.fill(self.manual('QQQ','buy',k))
        self.assertEqual(self.state()['positions'][0]['qty'],.65)
        self.fill(self.manual('QQQ','sell','0.25'))
        a=self.state();self.assertEqual(a['positions'][0]['qty'],.4)
        with self.assertRaises(ValueError):self.preview(self.manual('QQQ','sell','.401'))
        with self.assertRaises(ValueError):self.preview(self.manual('QQQ','sell','0.401'))
        self.fill(self.manual('QQQ','sell','0.4'))
        a=self.state()
        self.assertEqual(a['positions'],[])
        self.assertEqual(a['cash'],a['equity'])
        self.assertLess(a['profit'],0)
        self.assertAlmostEqual(a['realized'],-(a['fees']+a['slip']),places=5)
        self.assertAlmostEqual(sum(r['delta'] for r in a['history']),a['cash'],places=6)
    def test_capital_limit_for_every_seed_ticker(self):
        book=self.req('paperState')['quotes']
        self.assertEqual(len(book),len(SYMBOLS))
        self.assertEqual(len(GROUPS),128)
        for q in book:
            n=affordable(q,GIFT)
            self.assertLessEqual(-cost(q,n,'buy')[-1],GIFT)
            self.assertGreater(-cost(q,n+q['step'],'buy')[-1],GIFT)
        root=next(v for v in book if v['symbol']=='AAPL')
        self.claim();self.fill(self.manual(qty=str(root['maxBuy'])))
        a=self.state();self.assertGreaterEqual(a['cash'],0)
        self.assertLess(a['cash'],root['price']*.0011)
    def test_stock_etf_combination_and_liquidation_order(self):
        self.claim()
        self.fill(self.manual())
        p=self.fill(dict(mode='mixed',scope='cash'))
        self.assertTrue(all(r['side']=='buy' for r in p['orders']))
        self.assertEqual({r['kind'] for r in p['orders']},{'stock','etf'})
        self.assertIn('AAPL',{x['symbol'] for x in self.state()['positions']})
        self.assertLessEqual(len(p['targets']),4)
        for mode in ('stocks','etf','mixed'):
            p=self.fill(dict(mode=mode,scope='all'))
            sides=[r['side'] for r in p['orders']]
            self.assertEqual(sides,sorted(sides,reverse=True))
            self.assertTrue(all(r['cash']>=0 for r in p['orders']))
            self.assertLessEqual(sum(t['weight'] for t in p['targets']),1.000001)
            a=self.state()
            self.assertGreaterEqual(a['cash'],0)
            self.assertAlmostEqual(a['profit'],a['realized']+a['unrealized'],places=5)
            self.assertAlmostEqual(a['equity'],a['cash']+sum(r['marketValue'] for r in a['positions']),places=5)
            if mode=='stocks':
                self.assertEqual([r['weight'] for r in p['targets']],[.60,.35])
                self.assertEqual(len(set(GROUPS[t['symbol']] for t in p['targets'])),2)
            if mode=='etf':self.assertTrue(all(r['kind']=='etf' for r in a['positions']))
    def test_missing_cross_market_panels_never_liquidate(self):
        self.claim();self.fill(self.manual());initial=self.state()
        with self.assertRaises(ValueError):self.preview(dict(mode='global',scope='all'))
        self.assertEqual(initial,self.state())
    def test_fx_lots_and_premium(self):
        self.claim()
        dates=pd.date_range('2026-12-07',periods=10)
        for k,val in [('usdcny',7.),('hkdcny',.85)]:
            pd.DataFrame(dict(date=dates,**{k:val})).to_parquet(self.dm.fx_dir/(k.upper()+'.parquet'),index=False)
        for code in ('510300.SH','513100.SH','3033.HK'):
            pd.DataFrame(dict(date=dates,open=3.,high=3.,low=3.,close=3.,volume=100.)).to_parquet(self.dm._parquet_path(code),index=False)
        with self.assertRaises(ValueError):self.preview(self.manual('510300.SH','buy','1'))
        o=self.fill(self.manual('510300.SH','buy','100'))['orders'][0]
        self.assertAlmostEqual(o['reference'],3/7,places=5)
        with self.assertRaises(ValueError):self.preview(self.manual('513100.SH','buy','100'))
        self.pm['513100.SH']=.0201
        with self.assertRaises(ValueError):self.preview(self.manual('513100.SH','buy','100'))
        self.pm['513100.SH']=.02
        self.fill(self.manual('513100.SH','buy','100'))
        self.pm['513100.SH']=.06
        self.fill(self.manual('513100.SH','sell','100'))
        self.assertIsNone(fx_to_usd('HKD',dates[-1],{}))
        # HKEX trading arrangements for 3033 specify a board lot of 200.
        with self.assertRaisesRegex(ValueError,'200'):
            self.preview(self.manual('3033.HK','buy','100'))
        self.assertAlmostEqual(self.fill(self.manual('3033.HK','buy','200'))['orders'][0]['reference'],3*.85/7,places=5)
    def test_split_dividend_and_refresh_no_double_count(self):
        self.claim();self.fill(self.manual(qty='1'))
        q,df,r=self.s.quotes.book(self.dm);old=self.state()
        row=df[df.symbol=='AAPL'].iloc[-1].copy()
        row['date']=row.date+pd.Timedelta(days=1)
        row['split']=2.;row['dividend']=.5
        q['AAPL']=dict(q['AAPL'],price=q['AAPL']['price']/2-.5,day=str(row.date.date()))
        frame=pd.concat([df,row.to_frame().T],ignore_index=True)
        frame['date']=pd.to_datetime(frame.date)
        with patch.object(self.s.quotes,'book',return_value=(q,frame,r)):
            new=self.state()
            self.assertEqual(new['positions'][0]['qty'],2.)
            self.assertAlmostEqual(new['cash'],old['cash']+1,places=5)
            self.assertEqual(new['equity'],old['equity'])
            self.assertEqual(new,self.state())
    def test_guard_and_reentry(self):
        a={'peak':1000,'risk':{}}
        cfg=self.dm.cfg['strategy'];days=[str(d.date()) for d in pd.bdate_range('2026-02-02',periods=25)]
        self.assertEqual(guard(a,days,920,'etf',cfg)[0],1)
        self.assertEqual(guard(a,days,880,'global',cfg)[0],2)
        self.assertEqual(guard(a,days,720,'stocks',cfg)[0],2)
        for key,n in [('etf',20),('stocks',15)]:
            a['risk'][key]=dict(date=days[0])
            self.assertEqual(guard(a,days[:n],720,key,cfg)[0],2)
            self.assertEqual(guard(a,days[:n+1],720,key,cfg)[0],0)

    def test_selling_manually_after_a_large_loss_does_not_permanently_freeze_strategies(self):
        self.claim()
        self.fill(self.manual('AAPL','buy','2'))
        marks,frame,rates=self.s.quotes.book(self.dm)
        marks['AAPL']=dict(marks['AAPL'],price=marks['AAPL']['price']/3)
        def book(_):return marks,frame,rates
        with patch.object(self.s.quotes,'book',side_effect=book):
            self.fill(self.manual('AAPL','sell','2'))
            a=self.state()
            self.assertTrue(a['cash']<720 and not a['positions'])
            p,_=self.preview(dict(mode='etf',scope='cash'))
            self.assertFalse(p['orders'])
            self.assertIn('冷静期',' '.join(p['notes']))
            more=frame[frame.symbol=='AAPL'].tail(20).copy()
            more['date']=pd.bdate_range(frame.date.max()+pd.Timedelta(days=1),periods=20)
            frame=pd.concat([frame,more],ignore_index=True)
            self.fill(dict(mode='etf',scope='cash'))
            self.assertTrue(self.state()['positions'])
            with closing(sqlite3.connect(self.dm.data_dir/'practice'/'ledger.sqlite3')) as db:
                a=json.loads(db.execute('select state from profile').fetchone()[0])
                self.assertTrue(a['risk']['etf']['reset'])

    def test_incomplete_stock_snapshot_cannot_liquidate_holdings(self):
        self.claim()
        self.fill(self.manual())
        q,d,r=self.s.quotes.book(self.dm)
        partial=d[~d.symbol.isin(list(GROUPS)[:6])]
        with patch.object(self.s.quotes,'book',return_value=(q,partial,r)),self.assertRaisesRegex(ValueError,'不足 125'):
            self.preview(dict(mode='stocks',scope='all'))
        self.assertEqual(self.state()['trades'],1)
        self.assertEqual(self.state()['positions'][0]['symbol'],'AAPL')
    def test_gift_isolated_from_another_directory(self):
        self.claim()
        with tempfile.TemporaryDirectory() as other:
            separate=DataManager(config_path=Path(__file__).parent/"fixtures/universe.yaml",data_dir=other)
            self.assertFalse(self.s.request(separate,'paperState',{},self.pm)['account']['active'])
        self.assertTrue(self.state()['active'])
    def test_reject_malformed_find_and_deny_foreign_override(self):
        for sym in ('bad.example','1=F','x/y','../../a','X.XX'):
            with self.assertRaises(ValueError):self.req('paperFind',symbol=sym)
        with self.assertRaises(ValueError):self.req('paperClaim',account='guest')
        with self.assertRaises(ValueError):self.req('paperTrade',price=10)
        self.assertFalse(self.state()['active'])


if __name__=='__main__':unittest.main()
