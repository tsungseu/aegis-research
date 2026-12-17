// 无需额外包。Node 22+，在工程根目录运行 node --test tests/test_bars.mjs。
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {deriveBars,rangeIndices} from '../src/web/bars.js';

const cfg={ma_window:20,atr_window:14,chandelier_k:2.5};
const history=[];
for(let i=0;history.length<143;i++){
  const d=new Date(Date.UTC(2024,0,2+i));
  if(d.getUTCDay()%6===0||d.toISOString().startsWith('2024-02-09'))continue;
  const c=90+Math.sin(i/11)*9+i*.2,fx=6.9+Math.sin(i/3)*.3;
  history.push([d.toISOString().slice(0,10),c-1,c+1,c-2,c,300+i,fx]);
}
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9, String(a)+' vs '+String(b));

test('日线使用已发生的交易日，处于预热期时不画指标',()=>{
  const bars=deriveBars(history,cfg);
  assert.equal(bars[18].ma,null);assert.equal(bars[18].stop,null);
  assert.equal(bars[58].long,null);assert.ok(bars[59].long>0);
  assert.equal(bars.length,history.length);
  for(let i=19;i<bars.length;i++){
    const win=history.slice(i-19,i+1), tr=history.slice(i-13,i+1).map((r,j)=>{
      const prev=history[i-14+j][4];
      return Math.max(r[2],prev)-Math.min(r[3],prev);
    });
    near(bars[i].ma,win.reduce((v,r)=>v+r[4],0)/20);
    near(bars[i].stop,Math.max(...win.map(r=>r[2]))-cfg.chandelier_k*tr.reduce((s,n)=>s+n,0)/14);
  }
});

test('周月 K 线精确聚合 OHLCV，使用期末日频止损与均线',()=>{
  const daily=deriveBars(history,cfg);
  for(const period of ['W','M']){
    const bars=deriveBars(history,cfg,period);
    assert.ok(bars.length<daily.length);
    for(const bar of bars){
      const group=daily.slice(bar.start,bar.end+1);
      assert.equal(bar.time,group.at(-1).time);
      near(bar.open,group[0].open);near(bar.close,group.at(-1).close);
      near(bar.high,Math.max(...group.map(b=>b.high)));near(bar.low,Math.min(...group.map(b=>b.low)));
      near(bar.volume,group.reduce((v,b)=>v+b.volume,0));
      assert.equal(bar.stop,group.at(-1).stop);assert.equal(bar.ma,group.at(-1).ma);
    }
    if(period==='W')assert.ok(bars.some(b=>b.time==='2024-02-08'));
  }
});

test('原币换算先于聚合，不改变人民币行情；缺汇率时拒绝冒用原币',()=>{
  const before=JSON.stringify(history),native=deriveBars(history,cfg,'D',true);
  for(let i=0;i<native.length;i++)near(native[i].close,history[i][4]/history[i][6]);
  const bad=structuredClone(history);bad[3][6]=null;
  assert.throws(()=>deriveBars(bad,cfg,'W',true),/汇率/);
  assert.equal(JSON.stringify(history),before);
});

test('跨周期范围按实际交易日折算，不截断最新收盘',()=>{
  for(const period of ['D','W','M']){
    const bars=deriveBars(history,cfg,period);
    const r=rangeIndices(bars,21);
    assert.ok(r.to>=bars.length-1);
    const i=Math.round(r.from+.6);
    assert.ok(bars[i].end>=history.length-21);
    if(i>0)assert.ok(bars[i-1].end<history.length-21);
    assert.equal(rangeIndices(bars,0).from,-.6);
  }
});
