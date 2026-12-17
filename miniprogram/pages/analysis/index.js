const u=require('../../utils/ui'),net=require('../../utils/net'),chart=require('../../utils/chart'),dist=require('../../utils/distribution')
Page({
 data:{...u.flags(),symbol:'',name:'',busy:true,error:'',horizon:63,choices:[21,63,126],years:[],date:'',count:0,
   prob:'',point:63,yearsAt:'',price:'',bands:[]},
 onLoad(o){this.symbol=o.symbol;this.setData({symbol:this.symbol});this.load()},
 onUnload(){net.stop(this);this.serial++},
 onResize(){this.setData(u.flags(),()=>this.draw())},
 async load(){
   const id=this.serial=(this.serial||0)+1
   this.setData({busy:true,error:''})
   try{
     const h=await net.home()
     const a=h.assets.find(x=>x.symbol===this.symbol)
     if(!a)throw Error('请从自选列表打开有效标的')
     const data=await net.request('analysis',{symbol:this.symbol,horizon:this.data.horizon})
     if(this._hidden||id!==this.serial)return
     this.res=data
     const flags=this.years||[]
     this.years=data.years.slice().reverse().map((r,i)=>({...r,color:dist.shades[i],enabled:flags[i]?flags[i].enabled:true}))
     this.setData({busy:false,date:data.date,price:u.price(data.start),count:data.count,name:u.name(a),prob:data.stats['正收益概率']},()=>this.draw())
   }catch(e){if(id===this.serial)u.message(this,e)}
 },
 set(e){this.setData({horizon:+u.value(e)});this.load()},
 draw(){if(this.res&&!this.data.busy){this.compare();this.cone()}},
 compare(x){
   if(!this.years.length)return
   chart.canvas(this,'annual',(c,w,h)=>{
     const i=dist.compare(c,w,h,this.years,x)
     this.setData({yearsAt:i?'第 '+i+' 个交易日':'每年最后一个样本',
       years:this.years.map(a=>{
         const v=a.values[i?i-1:a.values.length-1]
         return {year:a.year,enabled:a.enabled,color:a.color,change:u.finite(v)?u.pct(v-1):'—'}
       })})
   })
 },
 cone(x){
   chart.canvas(this,'fan',(c,w,h)=>{
     const p=dist.cone(c,w,h,this.res,x)
     this.setData({point:p.i,bands:p.row.map((v,i)=>({k:['P10','P25','P50','P75','P90'][i],value:u.price(v),
       tone:u.side(v-this.res.start),delta:u.pct(v/this.res.start-1)}))})
   })
 },
 toggle(e){
   const year=this.years.find(x=>x.year===String(u.value(e)))
   if(!year)return
   if(year.enabled&&this.years.filter(a=>a.enabled).length===1){net.notice('至少保留一个年份');return}
   year.enabled=!year.enabled;this.compare()
 },
 move(e){
   if(!e.touches||!e.touches.length)return
   const x=e.touches[0].x
   if(u.value(e)==='annual')this.compare(x)
   else this.cone(x)
 },
 reset(){clearTimeout(this._timer);this._timer=setTimeout(()=>this.draw(),2800)},
 back(){u.back()}
})
