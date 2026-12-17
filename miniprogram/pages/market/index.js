const u=require('../../utils/ui'),net=require('../../utils/net')
const top=()=>wx.pageScrollTo({scrollTop:0,duration:0})
const tidy=v=>String(v||'').toUpperCase().replace(/\s/g,'')
Page({
 data:{...u.flags(),mode:'search',query:'',busy:true,error:'',hint:'',market:'ALL',all:false,online:false,
   tags:[],venues:[],rows:[],leaders:[],title:'全球 ETF',exact:'',candidate:null,form:{},saving:false,groups:[],suffix:''},
 onShow(){
   this._hidden=false
   if(this.workspace!==(net.app().workspace||0)){
     this.workspace=net.app().workspace||0
     this.online=this.lookup=this.home=null
     this.setData({mode:'search',query:'',market:'ALL',rows:[],leaders:[],candidate:null,form:{},busy:true,
       error:'',online:false,checking:'',all:false,groups:[],tags:[],venues:[],exact:'',hint:''})
   }
   const edit=net.app().edit
   if(edit){net.app().edit='';this.setData({mode:'search'})}
   this.setData(u.flags());if(this.data.mode==='search')this.init(edit)
 },
 onHide(){net.stop(this);this.serial=(this.serial||0)+1},
 onPullDownRefresh(){(this.data.mode==='search'?this.init('',true):Promise.resolve()).finally(()=>wx.stopPullDownRefresh())},
 async init(edit,force=false){
   try{
     const h=await net.home(force)
     if(this._hidden)return
     this.home=h;this.lookup={}
     h.assets.forEach(a=>{this.lookup[a.symbol]=a})
     const venues=Object.entries(h.venues).map(([id,x])=>({id,name:x.name,suffix:x.suffix?'.'+x.suffix.replace(' ',' / .'):'无后缀'}))
     const tags=[{id:'ALL',name:'全球'},...venues]
     this.setData({venues,tags,busy:false,error:'',saving:false,groups:h.groups.map(x=>x.name),mode:'search'})
     if(edit&&this.lookup[edit])this.begin(this.lookup[edit],true)
     else this.populate()
   }catch(e){u.message(this,e)}
 },
 populate(){
   if(!this.home)return
   const h=this.home,m=this.data.market,q=tidy(this.data.query)
   const venue=this.data.tags.find(v=>v.id===m)
   const items=this.online?this.online.hits:[...h.catalog,...h.assets]
   const seen=new Set(),rows=[]
   for(const row of items){
     const a=this.lookup[row.symbol]||row
     if(seen.has(a.symbol)||m!=='ALL'&&a.market!==m)continue
     if(q&&!this.online&&!tidy([a.symbol,a.name,row.name,row.keywords,a.market,h.venues[a.market]?.name].join(' ')).includes(q))continue
     seen.add(a.symbol)
     const added=!!this.lookup[a.symbol],defense=a.symbol===h.defense
     rows.push({symbol:a.symbol,name:u.name(a),region:u.region(a),market:a.market,venue:h.venues[a.market]?.name||a.market,
       added,defense,desc:added?(defense?'防御':a.watch_only?'已自选':'轮动池'):(row.origin||'核验添加'),qdii:!!a.check_premium})
   }
   const covered=h.assets.filter(a=>(m==='ALL'||m===a.market)&&u.finite(a.quote?.delta))
   const leaders=covered.sort((x,y)=>y.quote.delta-x.quote.delta).slice(0,3).map(a=>({symbol:a.symbol,name:u.name(a),
     p:u.price(a.quote.last),side:u.side(a.quote.delta),delta:u.pct(a.quote.delta),spark:u.spark(a.quote.spark),day:a.day}))
   const exact=this.online?.exact
   this.setData({rows,leaders,suffix:venue?.suffix||'',title:venue.name+' ETF',online:!!this.online,
     exact:exact&&!seen.has(exact)&&(m==='ALL'||this.lookup[exact]?.market===m)?exact:'',hint:this.online?.warning||''})
 },
 select(e){this.setData({market:u.value(e),all:false});this.populate()},
 list(){this.setData({all:!this.data.all})},
 typing(e){
   this.serial=(this.serial||0)+1;this.online=null
   this.setData({query:e.detail.value,error:'',busy:false,market:'ALL',all:false});this.populate()
 },
 clear(){this.typing({detail:{value:''}})},
 async search(){
   const query=this.data.query.trim()
   if(!this.home){this.init();return}
   if(!query){this.clear();return}
   const id=this.serial=(this.serial||0)+1
   this.setData({busy:true,error:'',hint:'',all:false,market:'ALL'})
   try{
     const r=await net.request('discover',{query})
     if(id!==this.serial||this._hidden)return
     this.online=r.discovery;this.setData({busy:false});this.populate()
   }catch(e){if(id===this.serial)u.message(this,e)}
 },
 open(e){const id=u.value(e);if(this.lookup[id])u.open(id);else this.inspect(e)},
 async inspect(e){
   if(this.data.busy)return
   const symbol=u.value(e)
   if(this.lookup[symbol]){
     if(this.home.defense===symbol)u.open(symbol)
     else this.begin(this.lookup[symbol],true)
     return
   }
   const id=this.serial=(this.serial||0)+1
   this.setData({busy:true,error:'',checking:symbol});top()
   try{
     const r=await net.request('probe',{symbol})
     if(this._hidden||id!==this.serial)return
     this.begin(r.instrument,false)
   }catch(e){if(id===this.serial)u.message(this,e)}
   finally{if(!this._hidden)this.setData({checking:''})}
 },
 begin(a,edit){
   const d=edit?a.quote||{}:a
   this.setData({mode:'details',error:'',busy:false,edit,lotFixed:a.market==='CN',premiumFixed:!!a.check_premium,
     candidate:{symbol:a.symbol,name:a.official||a.name,region:u.region(a),market:a.market,venue:a.exchange||this.home.venues[a.market].name,
       currency:a.currency,date:a.date||a.day||'待同步',days:a.days,last:u.price(d.last),pct:u.pct(d.delta),side:u.side(d.delta),
       spark:u.spark(d.spark),source:a.source||'本地日线'},
     form:{symbol:a.symbol,name:a.name,strategy:edit&&!a.watch_only,check_premium:!!a.check_premium,
       lot_size:String(a.lot_size||(a.market==='CN'?100:1)),tv_symbol:a.tv_symbol||'',exposure_group:a.exposure_group,group:''}})
   top()
 },
 change(e){this.setData({['form.'+u.value(e)]:e.detail.value})},
 strategy(e){this.setData({'form.strategy':u.value(e)==='yes'})},
 premium(){if(!this.data.premiumFixed)this.setData({'form.check_premium':!this.data.form.check_premium})},
 group(e){const id=u.value(e);this.setData({'form.group':id===this.data.form.group?'':id})},
 cancel(){if(!this.data.saving){this.setData({mode:'search',error:''});this.populate();top()}},
 async commit(e){
   if(this.data.saving)return
   const remove=u.value(e)==='remove',a=this.data.form
   if(!remove&&(!a.name.trim()||!a.exposure_group.trim()||!/^[1-9]\d*$/.test(a.lot_size)||Number(a.lot_size)>100000))return net.notice('请填写名称、同源组与 1 至 100000 的整数交易单位')
   if(remove&&!await net.confirm('移出自选',a.symbol+' 会同时退出轮动和自选分组。本地历史仍保留。','移除'))return
   if(!remove&&a.strategy&&!await net.confirm('更新轮动池','保存后 '+a.symbol+' 参与信号、配仓和回测计算。','保存'))return
   this.setData({saving:true,error:''})
   try{
     const result=await net.write(remove?'remove':this.data.edit?'configure':'enlist',{...a,name:a.name.trim(),
       exposure_group:a.exposure_group.trim(),lot_size:Number(a.lot_size),revision:this.home.revision})
     if(remove&&u.saved().includes(a.symbol))u.star(a.symbol)
     net.app().group=!remove&&a.group?'group:'+a.group:'all'
     this.online=null
     this.setData({query:'',market:'ALL',mode:'search',saving:false,busy:true,rows:[],leaders:[]})
     net.notice(result.notice)
     if(remove)this.init('',true)
     else u.tab('watch')
   }catch(err){this.setData({error:err.message,saving:false});net.notice(err)}
 },
 settings(){u.tab('settings')},retry(){this.init('',true)}
})
