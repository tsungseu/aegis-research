const finite=n=>n!==null&&n!==undefined&&n!==''&&Number.isFinite(+n)
const fmt=(n,d=2)=>finite(n)?Number(n).toFixed(d).replace(/\B(?=(\d{3})+(?!\d))(?=[^.]*\.)/g,','):'—'
const price=n=>finite(n)?fmt(n,Math.abs(n)<100?3:2):'—'
const pct=(v,d=2)=>finite(v)?(v>0?'+':'')+(v*100).toFixed(d)+'%':'—'
const signed=(n,d=2)=>finite(n)?(n>0?'+':'')+fmt(n,d):'—'
const qty=n=>!finite(n)?'—':Math.abs(n)>=1e8?fmt(n/1e8,2)+'亿':Math.abs(n)>=1e4?fmt(n/1e4,2)+'万':String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',')
const side=n=>n>0?'rise':n<0?'fall':'flat'
const region=a=>({US:'美',CN:String(a.symbol).endsWith('SH')?'沪':'深',HK:'港',JP:'日',CA:'加',DE:'德',KR:'韩',TW:'台',AU:'澳',UK:'英',SG:'新',FR:'法',IN:'印'})[a.market]||a.market
const name=a=>String(a.name||a.symbol).replace(/\s*[(（](美|港|A)[)）]$/,'').replace(/\s+ETF/,'ETF')
const venue=a=>({US:'美股',HK:'港股',CN:'沪深',JP:'东京',CA:'多伦多',UK:'伦敦'})[a.market]||a.market
const nav=()=>{
  const w=wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync()
  const b=wx.getMenuButtonBoundingClientRect()
  const top=b&&b.top>0?b.top:Math.max(8,w.statusBarHeight+5)
  const gap=b&&b.left>0?w.windowWidth-b.left+10:104
  return {top,navHeight:b&&b.height||32,gap,navFull:top+(b&&b.height||32)+10,width:w.windowWidth}
}
const saved=()=>wx.getStorageSync('aegis-favorites')||[]
function star(id){
  const f=saved(),v=f.includes(id)?f.filter(x=>x!==id):f.concat(id)
  wx.setStorageSync('aegis-favorites',v)
  return v.includes(id)
}
const open=id=>wx.navigateTo({url:'/pages/quote/index?symbol='+encodeURIComponent(id)})
const tab=id=>wx.switchTab({url:'/pages/'+id+'/index'})
const back=()=>getCurrentPages().length>1?wx.navigateBack():tab('watch')
const value=e=>e.currentTarget.dataset.v
const cap=(v,min,max)=>Math.max(min,Math.min(max,v))
const groupLabel=g=>g==='all'?'全部':g==='fav'?'星标':g==='portfolio'?'持仓':g==='rotate'?'轮动池':g==='watch'?'观察':g.startsWith('group:')?g.slice(6):venue({market:g})
function filter(h,key){
  const g=(h.groups||[]).find(x=>'group:'+x.name===key),f=saved()
  return h.assets.filter(a=>key==='all'||key==='fav'&&f.includes(a.symbol)||key==='rotate'&&!a.watch_only&&a.symbol!==h.defense
    ||key==='portfolio'&&h.ledger.some(x=>x.symbol===a.symbol)||key==='watch'&&a.watch_only||a.market===key||(g&&g.symbols.includes(a.symbol)))
}
function groups(h){
  return ['all','fav',...h.groups.map(x=>'group:'+x.name),'US','HK','CN','rotate','portfolio','watch',
    ...Array.from(new Set(h.assets.map(a=>a.market))).filter(k=>!['CN','US','HK'].includes(k))]
    .map(id=>({id,label:groupLabel(id)}))
}
function spark(points){
  if(!points||points.length<2)return []
  const low=Math.min(...points),range=Math.max(.000001,Math.max(...points)-low)
  const out=[],count=points.length
  for(let i=0;i<count-1;i++){
    const x=i*116/(count-1),y=42-38*(points[i]-low)/range
    const dx=116/(count-1),dy=38*(points[i]-points[i+1])/range
    out.push('left:'+x.toFixed(2)+'rpx;top:'+y.toFixed(2)+'rpx;width:'+(Math.hypot(dx,dy)+.9).toFixed(2)+'rpx;transform:rotate('+Math.atan2(dy,dx).toFixed(3)+'rad)')
  }
  return out
}
const message=(p,e)=>{if(!p._hidden)p.setData({busy:false,error:e.message||String(e)})}
const flags=()=>({red:!!wx.getStorageSync('aegis-red'),...nav()})
module.exports={finite,fmt,price,pct,signed,qty,side,region,name,venue,nav,saved,star,open,tab,back,value,cap,groups,filter,spark,message,flags}
