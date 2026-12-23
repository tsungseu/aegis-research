const net=require('../../utils/net'),u=require('../../utils/ui')
Page({
 lab(e){const tab=e.currentTarget.dataset.tab||'board';wx.navigateTo({url:'/pages/lab/index?tab='+tab})},
  data:{...u.flags(),group:'all',order:0,rows:[],header:[],groups:[],count:0,mode:'native',busy:true,
    error:'',date:'',live:'OpenD 未连接',connected:false},
  onLoad(){this.cache={}},
  onShow(){
    this._hidden=false
    if(this.workspace!==(net.app().workspace||0)){
      this.workspace=net.app().workspace||0;this.list=this.home=this.orderKeys=null;this.snap={}
      this.setData({busy:true,rows:[],groups:[],header:[],count:0,date:'',connected:false,live:'OpenD 未连接'})
    }
    this.setData({...u.flags(),mode:wx.getStorageSync('aegis-unit')||'native'});this.reload(true)
  },
  onHide(){net.stop(this)},onUnload(){net.stop(this)},
  onPullDownRefresh(){this.reload(true).finally(()=>wx.stopPullDownRefresh())},
  async reload(force){
    const index=this.req=(this.req||0)+1
    try{
      const h=await net.home(force);if(this._hidden||index!==this.req)return
      this.home=h;this.cache={};this.snap={}
      const groups=u.groups(h),current=groups.some(g=>g.id===net.app().group)?net.app().group:'all'
      this.setData({busy:false,error:'',date:h.coverage.date||'待更新',emptyStore:!h.coverage.days,groups,group:current})
      this.select()
    }catch(e){u.message(this,e)}
  },
  select(){
    this.list=u.filter(this.home,this.data.group);this.limit=40;this.orderKeys=null
    net.app().group=this.data.group
    this.snap={};this.paint()
    const symbols=this.list.filter(a=>a.futu).slice(0,24).map(a=>a.symbol)
    if(!symbols.length){
      if(this._live){this._live.stop();this._live=null}
      this.setData({live:'本地日线',connected:false});return
    }
    const receive=f=>{
      if(this._hidden)return
      this.snap=f.connected?f.quotes||{}:{}
      this.setData({live:f.detail,connected:f.connected})
      this.paint()
    }
    if(!this._live||!this._live.update({symbols},receive))this._live=net.stream({symbols},receive)
  },
  item(a){
    const l=this.data.mode==='native'&&this.snap[a.symbol]
    const q=l||a.quote||{}
    const cny=this.data.mode==='cny',p=cny?a.cny:q.last
    if(!this.cache[a.symbol])this.cache[a.symbol]=u.spark(a.quote&&a.quote.spark)
    const move=cny?a.cnyDelta:q.delta
    return {symbol:a.symbol,title:u.name(a),region:u.region(a),market:a.market,price:u.price(p),side:u.side(move),
      percent:u.finite(move)?u.pct(move):'待更新',move:u.finite(move)?move:null,live:!!l,star:this.starred.has(a.symbol),
      spark:this.cache[a.symbol],sparkSide:u.side(a.quote&&a.quote.delta)}
  },
  paint(){
    this.starred=new Set(u.saved())
    const indices=['QQQ','3033.HK','510300.SH']
    const header=indices.map(s=>this.home.assets.find(a=>a.symbol===s)).filter(Boolean).map(a=>this.item(a))
    const sorted=this.data.order
    const rows=this.list.map(a=>this.item(a))
    if(sorted)rows.sort((a,b)=>a.move===null?1:b.move===null?-1:sorted*(b.move-a.move))
    net.app().order=rows.map(a=>a.symbol)
    const out=rows.slice(0,this.limit)
    // 保持长列表与走势图不动，报价推送只更新变化的字段。
    const patch={header:header.map(x=>({...x,spark:[]})),count:rows.length}
    const old=this.data.rows
    if(this.orderKeys&&old.length===out.length&&out.every((a,i)=>a.symbol===this.orderKeys[i])){
      out.forEach((a,i)=>{for(const k of ['price','percent','side','move','live','star'])if(a[k]!==old[i][k])patch['rows['+i+'].'+k]=a[k]})
    }else{patch.rows=out;this.orderKeys=out.map(x=>x.symbol)}
    this.setData(patch)
  },
  onReachBottom(){if(this.list&&this.limit<this.list.length){this.limit+=40;this.paint()}},
  switchGroup(e){this.setData({group:u.value(e)});this.select()},
  sort(){this.setData({order:this.data.order===0?1:this.data.order===1?-1:0});if(this.home)this.paint()},
  unit(){const mode=this.data.mode==='native'?'cny':'native';wx.setStorageSync('aegis-unit',mode);this.setData({mode});if(this.home)this.paint()},
  open(e){u.open(u.value(e))},
  async favorite(e){
    try{const on=await u.star(u.value(e));net.notice(on?'已加入星标':'已取消星标');if(!this._hidden)this.select()}
    catch(error){net.notice(error)}
  },
  settings(){u.tab('settings')},market(){u.tab('market')},
  manage(){wx.navigateTo({url:'/pages/groups/index'})},
  retry(){this.setData({error:'',busy:true});this.reload(true)}
})
