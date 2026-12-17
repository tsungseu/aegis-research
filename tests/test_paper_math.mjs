import {test} from 'node:test';
import assert from 'node:assert/strict';
import mini from '../miniprogram/utils/practice.js';
globalThis.ResizeObserver=class {};
const web=await import('../src/web/paperMath.js');
const realtime=await import('../src/web/paperRealtime.js');
const phone=(await import('../miniprogram/utils/intraday.js')).default;

test('盘中风险参数的百分比与基点双端一致',()=>{
  for(const [a,b,c] of [['0.1','0.1','0'],['500','95','95'],['8.05','3.75','1.25']]){
    const risk={takeBps:a,stopBps:b,trailBps:c};
    const expected=phone.params({risk,minutes:15});
    assert.deepEqual(expected,{...realtime.parseRisk(risk),execution:'live',interval:15});
    assert.deepEqual(phone.defaults({protection:expected}).risk,realtime.settings({protection:expected}).risk);
  }
  for(const value of ['','+1','-1','95.01','1e2','0.005','0','NaN','0.01','1x']){
    const risk={takeBps:'8',stopBps:value,trailBps:'0'};
    assert.throws(()=>realtime.parseRisk(risk));assert.throws(()=>phone.params({risk}));
  }
});
test('无实时价时两端均拦截买入和卖出，避免用日线成交',()=>{
  const q={price:39,step:1,maxBuy:3,maxSell:3,waiting:true};
  for(const side of ['buy','sell']){
    assert.match(web.estimate(q,side,'1',.0008,.0015).issue,/实时/);
    assert.match(mini.calc(q,'1',side).error,/实时/);
  }
});

test('股票与 ETF 两端对碎股、现金比例和整手的取整方式一致',()=>{
  for(const q of [{maxBuy:3.055,maxSell:.251,step:1},{maxBuy:700,maxSell:300,step:100000}]){
    for(const side of ['buy','sell'])for(const pct of [25,50,75,100]){
      assert.equal(web.partial(q,side,pct),mini.part(q,side,pct));
    }
  }
});
test('两端对美股、小额外币 ETF 及半分边界显示相同金额',()=>{
  for(const n of [0,.005,1.005,1.015,102.125,999.995,1000,211.33755,1000.015]){
    const event=mini.events([{time:'2026-01-01T00:00:00',cash:n,price:n,delta:n,side:'buy'}])[0];
    assert.equal(event.cashText,web.usd(n));
    assert.equal(event.effect,web.delta(n));
    if(n)assert.equal(event.priceText,web.usd(n,4));
  }
});
test('两端的模拟委托使用同一费用、滑点与金额计算口径',()=>{
  for(const price of [.152938,3.155,16.751,69.46,326.57,719.5522]){
    for(const side of ['buy','sell'])for(const quantity of ['0.001','0.13','1.024','10','100']){
      for(const [feeRate,slipRate] of [[.0008,.0015],[.0005,.0009]]){
        const q={maxBuy:100,maxSell:100,price,step:1,feeRate,slipRate};
        const a=web.estimate(q,side,quantity,feeRate,slipRate),b=mini.calc(q,quantity,side);
        assert.equal(b.price,web.usd(a.price,4));
        assert.equal(b.total,web.smallUsd(a.total));
        assert.equal(b.fee,web.smallUsd(a.fee));
      }
    }
  }
});
test('无效数量、超过上限及溢价拦截在双方都不可下单',()=>{
  const q={maxBuy:1.2,maxSell:.511,step:1,price:10};
  for(const side of ['buy','sell'])for(const n of ['-1','1.2','0.512','0.0009','NaN','2','0.101','0','0.511']){
    assert.equal(!!web.estimate(q,side,n,.0008,.0015).issue,!!mini.calc(q,n,side).error);
  }
  q.note='溢价超限';
  assert.equal(web.estimate(q,'buy','0.1',.0008,.0015).issue,mini.calc(q,'0.1','buy').error);
});
