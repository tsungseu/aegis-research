const u=require('../../utils/ui'),net=require('../../utils/net')
Page({
 data:{...u.flags(),busy:true,error:'',symbol:'',saving:false,editing:false,groups:[],title:'自选分组',name:'',rows:[],selected:0},
 onLoad(o){this.id=o.symbol||'';this.load()},
 onUnload(){net.stop(this)},
 async load(){
   try{
     const h=await net.home(true)
     if(this._hidden)return
     this.home=h;this.groups=h.groups.map(g=>({name:g.name,symbols:g.symbols.slice()}))
     if(!h.assets.some(a=>a.symbol===this.id))this.id=''
     this.setData({symbol:this.id,busy:false,error:'',editing:false});this.paint()
   }catch(e){u.message(this,e)}
 },
 paint(){
   this.setData({groups:this.groups.map(g=>({name:g.name,count:g.symbols.length,active:g.symbols.includes(this.id)})),
     title:this.id?'添加到分组':'自选分组',editing:false,error:''})
 },
 choose(e){
   if(this.data.saving)return
   const i=Number(u.value(e))
   if(!this.id){this.edit(e);return}
   const g=this.groups[i]
   g.symbols=g.symbols.includes(this.id)?g.symbols.filter(s=>s!==this.id):g.symbols.concat(this.id)
   this.paint()
 },
 edit(e){
   if(this.data.saving)return
   this.i=Number(u.value(e))
   const group=this.groups[this.i]||{name:'',symbols:this.id?[this.id]:[]}
   this.setData({editing:true,name:group.name,title:this.i<0?'新建分组':'编辑分组',error:'',selected:group.symbols.length,
     rows:this.home.assets.map(a=>({symbol:a.symbol,name:u.name(a),market:a.market,region:u.region(a),on:group.symbols.includes(a.symbol)}))})
   wx.pageScrollTo({scrollTop:0,duration:0})
 },
 name(e){this.setData({name:e.detail.value})},
 toggle(e){
   const i=Number(u.value(e)),on=!this.data.rows[i].on
   this.setData({['rows['+i+'].on']:on,selected:this.data.selected+(on?1:-1)})
 },
 async remove(e){
   const i=Number(u.value(e))
   if(!this.data.saving&&await net.confirm('删除分组','删除「'+this.groups[i].name+'」后，组内标的仍在自选。','删除')){
     this.groups.splice(i,1);this.paint()
   }
 },
 move(e){
   if(this.data.saving)return
   const [i,d]=String(u.value(e)).split('/').map(Number)
   if(!this.groups[i+d])return
   this.groups.splice(i+d,0,this.groups.splice(i,1)[0])
   this.paint()
 },
 apply(){
   const n=this.data.name.trim(),symbols=this.data.rows.filter(r=>r.on).map(r=>r.symbol)
   if(!n||this.groups.some((g,i)=>i!==this.i&&g.name.toLowerCase()===n.toLowerCase())||u.groups({...this.home,groups:[]}).some(g=>g.label===n)||n==='轮动'){
     net.notice('请填写不重复的分组名称');return
   }
   const group={name:n,symbols}
   if(this.i===-1)this.groups.push(group)
   else this.groups[this.i]=group
   this.paint();wx.pageScrollTo({scrollTop:0,duration:0})
 },
 async save(){
   if(this.data.editing){this.apply();return}
   if(!this.home||this.data.saving)return
   this.setData({saving:true})
   try{
     await net.write('groups',{groups:this.groups,revision:this.home.watchRevision})
     if(this.groups.length&&this.id){
       const first=this.groups.find(g=>g.symbols.includes(this.id));if(first)net.app().group='group:'+first.name
     }
     net.notice('分组已同步');u.back()
   }catch(e){this.setData({error:e.message,saving:false});net.notice(e)}
 },
 back(){if(this.data.editing)this.paint();else u.back()}
})
