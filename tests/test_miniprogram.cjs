const t=require('node:test'),a=require('node:assert/strict')
const q=require('../miniprogram/utils/quote'),u=require('../miniprogram/utils/ui')
const chart=require('../miniprogram/utils/chart'),net=require('../miniprogram/utils/net')
const make=(d,p,v=7)=>[d,p-.5,p+.5,p-1,p,v]
t('Intraday slots compress lunch breaks without dropping pre/post boundary points',()=>{
  const points=['09:30','11:29','11:30','12:21','13:00','15:00'].map(h=>['2026-01-06 '+h+':00'])
  const x=chart.timeLayout('CN',points)
  a.deepEqual(x.slots,[0,119,120,-1,120,240]);a.equal(x.max,240)
  a.equal(chart.timeLayout('HK',points).max,330)
  a.equal(chart.timeLayout('US',points).max,390)
})
t('Exchange weeks/months use the last actual bar without overwriting source prices',()=>{
  const s=[make('2025-12-31',16),make('2026-01-02',17),make('2026-01-05',18)]
  const original=JSON.stringify(s),w=chart.daily(s,'W'),m=chart.daily(s,'M')
  a.equal(w.length,2);a.equal(m.length,2)
  a.equal(w[0][4],17);a.equal(w[0][1],15.5);a.equal(w[0][2],17.5);a.equal(w[0][5],14)
  a.equal(m[1][4],18);a.equal(m[1][5],14);a.equal(JSON.stringify(s),original)
})
t('MA, BOLL, MACD are aligned and use no future data',()=>{
  const s=Array.from({length:50},(_,i)=>make(String(i),100+i))
  const ma=chart.averages(s),b=chart.boll(s),m=chart.macd(s)
  a.equal(ma[2][18],null);a.equal(ma[2][19],109.5)
  a.equal(b[0][19],109.5);a.ok(Math.abs(b[1][19]-(109.5+2*Math.sqrt(33.25)))<1e-8)
  a.deepEqual(m[0],[0,0,0]);a.ok(m[24][0]>m[24][1])
  a.deepEqual(m.slice(0,25),chart.macd(s.slice(0,25)))
  a.ok(chart.macd(s.map(()=>make('x',12))).every(r=>r.every(n=>n===0)))
})
t('Unlicensed levels stay empty; depth totals reflect real returned volumes',()=>{
  const empty=q.depth()
  a.equal(empty.ready,false);a.equal(empty.rows.length,5);a.ok(empty.rows.every(r=>r.b.p==='—'&&r.a.p==='—'))
  const d=q.depth({bids:[[11,250,10]],asks:[[12,750,7]]})
  a.equal(d.count,1);a.equal(d.pct,'25.0%');a.equal(d.inverse,'75.0%')
  a.equal(d.rows[1].b.p,'—')
})
t('Tick sequences retain precision and direction; no price is silently invented',()=>{
  const seq='10001234000099887766'
  const raw=[['2026-03-02 09:33:01.003',12,8,'BUY',seq,'AUTO'],['2026-03-02 09:33:01.001',11,9,'SELL','9','AUTO']]
  a.deepEqual(q.tape(raw,'BUY').map(r=>r.seq),[seq])
  a.equal(q.tape(raw,'SELL')[0].time,'09:33:01.001')
  a.equal(q.headline({symbol:'QQQ',quote:{},market:'US'}).last,'—')
  a.equal(u.pct(null),'—')
})
t('Gateway URL validation accepts personal LAN or HTTPS only',()=>{
  for(const url of ['http://127.0.0.1:8765','http://192.168.1.10:8765','https://example.test']){
    a.equal(net.address(url+'/'),url)
  }
  for(const url of ['http://public.example','file:///tmp/a','https://example.test/secret','https://user@example.test',
     'http://127.0.0.1:99999','http://192.168.999.999','https://bad host','wss://example.test'])a.throws(()=>net.address(url))
})
t('Canonical symbol group filtering and account stars stay independent',async()=>{
  const cache={}
  const data={favorites:[]}
  global.getApp=()=>({globalData:data})
  cache['aegis-wechat-v1']={url:'http://127.0.0.1:8765',token:'fixture',user:{number:'test'}}
  global.wx={getStorageSync:k=>cache[k],setStorageSync:(k,v)=>cache[k]=v,request:o=>{
    a.equal(o.header.Authorization,'Bearer fixture')
    a.equal(o.data.action,'favorite')
    o.success({statusCode:200,data:{result:{favorites:o.data.args.selected?[o.data.args.symbol]:[]}}})
  }}
  const home={assets:[{symbol:'QQQ',market:'US'},{symbol:'3033.HK',market:'HK',watch_only:true}],
    groups:[{name:'精选',symbols:['3033.HK']}],ledger:[{symbol:'QQQ'}],defense:'511360.SH'}
  a.equal(u.filter(home,'group:精选')[0].symbol,'3033.HK')
  a.equal(u.filter(home,'rotate').length,1)
  a.equal(u.filter(home,'portfolio')[0].symbol,'QQQ')
  await u.star('3033.HK');a.equal(u.filter(home,'fav').length,1)
  await u.star('3033.HK');a.equal(u.filter(home,'fav').length,0)
  a.equal(cache['aegis-favorites'],undefined)
  delete global.wx;delete global.getApp
})
t('A new host clears account and drafts, a failed pairing preserves the original',async()=>{
  const cache={'aegis-endpoint':'http://127.0.0.1:8765'}
  const data={cash:5000,edit:'QQQ',order:['QQQ'],live:{stop(){data.live=null}},home:{ledger:[{symbol:'QQQ'}]}}
  global.getApp=()=>({globalData:data})
  global.wx={getStorageSync:k=>cache[k],setStorageSync:(k,v)=>cache[k]=v,request:o=>o.fail()}
  try{
    await a.rejects(()=>net.configure('https://example.test','key'))
    a.equal(data.cash,5000);a.equal(data.edit,'QQQ');a.equal(cache['aegis-endpoint'],'http://127.0.0.1:8765')
    global.wx.request=o=>o.success({statusCode:200,data:{result:{ready:true}}})
    await net.configure('https://example.test','key')
    a.equal(data.cash,0);a.equal(data.edit,'');a.equal(data.home,null);a.deepEqual(data.order,[])
    a.equal(data.workspace,1);a.equal(data.live,null)
  }finally{delete global.getApp;delete global.wx}
})

t('Local preview signs in only on its own loopback origin without a WeChat login provider',async()=>{
  const url='http://127.0.0.1:8765',cache={'aegis-endpoint':url},data={}
  global.getApp=()=>({globalData:data})
  let requests=0
  global.wx={previewOrigin:url,getStorageSync:k=>cache[k],removeStorageSync:k=>delete cache[k],
    setStorageSync:(k,v)=>cache[k]=v,request:o=>{
      requests++;a.equal(o.url,url+'/api');a.deepEqual(o.data,{action:'authLocal',args:{}})
      o.success({statusCode:200,data:{result:{token:'fixture',user:{local:true,number:'local'}}}})
    }}
  try{
    a.equal((await net.signInLocal()).local,true)
    a.equal(net.profile().number,'local')
    net.clearAccount()
    a.equal(net.profile(),null)
    wx.login=()=>{}
    await a.rejects(()=>net.signInLocal())
    delete wx.login
    cache['aegis-endpoint']='http://127.0.0.1:8766'
    await a.rejects(()=>net.signInLocal())
    cache['aegis-endpoint']=wx.previewOrigin='https://example.test'
    await a.rejects(()=>net.signInLocal())
    a.equal(requests,1)
  }finally{net.pause();delete global.getApp;delete global.wx}
})

const practice=require('../miniprogram/utils/practice')
t('Paper orders use milli-shares and the largest affordable whole exchange lot',()=>{
  const item={symbol:'AAPL',name:'苹果',price:326.57,step:1,maxBuy:3.055,maxSell:.25}
  a.equal(practice.numbers(1000),'1000')
  a.equal(practice.numbers(.1),'0.1')
  a.equal(practice.part(item,'buy',100),'3.055')
  a.equal(practice.part(item,'sell',50),'0.125')
  a.equal(practice.calc(item,'1.527','buy').total,'$499.82')
  a.match(practice.calc(item,'0.251','sell').error,/不足/)
  a.match(practice.calc(item,'3.1','buy').error,/资金不足/)
  const local={...item,step:100000,maxBuy:500}
  a.equal(practice.part(local,'buy',50),'200')
  a.match(practice.calc(local,'1','buy').error,/100 股/)
  a.equal(practice.calc(local,'100','buy').error,'')
})
t('Paper lookup distinguishes stock, ETF, held lots, and Chinese aliases',()=>{
  const sample=[{symbol:'AAPL',name:'苹果',kind:'stock',group:'',maxSell:.25},{symbol:'QQQ',name:'纳指100',kind:'etf',group:'',maxSell:0}]
  a.equal(practice.matches(sample,'苹果','all')[0].symbol,'AAPL')
  a.equal(practice.matches(sample,'aapl','etf').length,0)
  a.equal(practice.matches(sample,'qQq','all')[0].symbol,'QQQ')
  a.equal(practice.matches(sample,'','held').length,1)
  a.equal(practice.matches(sample,'','stock').length,1)
})
t('Paper previews format costs, notional and cash direction separately',()=>{
  const p=practice.preview({before:1000,after:950,fees:.04,slip:.08,orders:[
      {side:'sell',qty:.01,price:20,delta:.2,fee:.00016},
      {side:'buy',qty:1.25,price:40,delta:-50.2,fee:.04}
    ],targets:[{weight:.45,budget:450}]})
  a.equal(p.orders[0].cashText,'+$0.20')
  a.equal(p.orders[1].cashText,'-$50.20')
  a.equal(p.orders[1].quantity,'1.25')
  a.equal(p.targets[0].pct,'45.0%')
  a.equal(p.end,'$950.00')
})
