import {S,$,$$,act,icon,esc,tickerAlias,segments,tabbar,empty,spinner,toast} from './kit.js';
import {rpc} from './bridge.js';
import * as view from './paperViews.js';
import {filterQuotes,estimate,usd,partial,shares,smallUsd,scopeName} from './paperMath.js';
import {drawChart,destroy,handleChart,updateQuote} from './paperChart.js';
import {liveEnabled,parseRisk,settings} from './paperRealtime.js';

const request=async(action,args={})=>(await rpc('paper'+action,args)).paper;
let instance;
export function leave(){instance?.dispose();instance=null;}
export async function render(){
  leave();instance=new PaperDesk();await instance.start();
}
export const sync=()=>instance?.refresh();
export const handle=(action,v,target)=>instance?.dispatch(action,v,target);
export const escape=()=>instance?.escape();

class PaperDesk{
  constructor(){
    this.autoMode='mixed';this.interval=5;this.openSymbol=!!S.paperSymbol;
    this.probe=null;this.probing=false;this.watched=null;
    this.followAccount=!this.openSymbol;
    this.symbol=S.paperSymbol||'AAPL';S.paperSymbol='';
    this.group='all';this.query='';this.side='buy';this.amount='';this.percent=0;
    this.tool='manual';this.section='positions';this.events=[];this.intent=null;
    this.gone=false;this.busy=false;this.polling=false;this.offline=false;
    this.focus=()=>{if(!document.hidden)this.poll();};
    this.trap=e=>{
      if(!this.plan||e.key!=='Tab')return;
      const items=$$('#pp-review button:not(:disabled)');
      if(!items.length)return;
      if(e.shiftKey&&document.activeElement===items[0]){e.preventDefault();items.at(-1).focus();}
      else if(!e.shiftKey&&document.activeElement===items.at(-1)){e.preventDefault();items[0].focus();}
    };
  }
  async start(){
    $('#surface').innerHTML=spinner('正在读取共享模拟账户…');
    try{
      const d=await request('State');
      if(this.gone)return;
      $('#surface').innerHTML=view.layout();
      this.root=$('#paper');
      this.section=d.account.active?'positions':'library';
      this.accept(d,true);
      $('#pp-query').oninput=e=>{this.query=e.target.value;this.list(true);};
      $('#pp-query').onkeydown=e=>{
        if(e.key!=='Enter')return;
        const matched=$('#pp-symbols .pp-sym');
        if(matched)matched.click();else $('#pp-symbols [data-act=paper-find]')?.click();
      };
      window.addEventListener('focus',this.focus);
      document.addEventListener('visibilitychange',this.focus);
      document.addEventListener('keydown',this.trap);
      this.schedule();
    }catch(e){
      if(this.gone)return;
      $('#surface').innerHTML=empty(e.message||'暂时无法读取模拟账户',act('paper-start','重试','','','btn'),'alert');
    }
  }
  dispose(){
    this.gone=true;
    clearTimeout(this.timer);
    window.removeEventListener('focus',this.focus);
    document.removeEventListener('visibilitychange',this.focus);
    document.removeEventListener('keydown',this.trap);
    this.unlock();
    destroy();
  }
  schedule(){
    clearTimeout(this.timer);
    if(!this.gone)this.timer=setTimeout(()=>this.poll(),this.offline?3000:1050);
  }
  watch(){
    if(this.gone||this.offline||this.tool!=='manual'||!liveEnabled(this.d))return;
    if(this.watched===this.symbol&&Date.now()-this.lastWatch<60000)return;
    this.watched=this.symbol;this.lastWatch=Date.now();
    request('Watch',{symbol:this.symbol}).catch(e=>{
      if(!this.gone&&liveEnabled(this.d))toast(e.message,'info');
    });
  }
  async poll(){
    if(this.gone||this.polling)return;
    if(this.busy||document.hidden){this.schedule();return;}
    this.polling=true;
    const epoch=this.epoch;
    try{
      const status=await request('Version');
      if(this.gone||this.busy||this.epoch!==epoch)return;
      if(JSON.stringify(status.favorites)!==JSON.stringify(this.d.favorites))this.stars(status.favorites);
      const l=status.auto?.live,prev=this.d.auto?.live;
      this.watch();
      if(status.version!==this.d.version||this.offline||l?.serial!==prev?.serial||l?.connected!==prev?.connected||
          l?.rows?.some((x,i)=>x.eligible!==prev?.rows?.[i]?.eligible)){
        const fresh=await request('State');
        if(!this.gone&&!this.busy&&this.epoch===epoch)this.accept(fresh);
      }else{
        this.progress(status.refresh);
        if(status.auto&&JSON.stringify(status.auto)!==JSON.stringify(this.d.auto)){
          this.d.auto=status.auto;
          $('#pp-account').innerHTML=view.account(this.d,false);
          if(this.tool==='auto'&&!this.plan)this.ticket();
          if(this.section==='runs')this.ledger();
        }
      }
    }catch{
      if(!this.gone&&!this.busy&&this.epoch===epoch){
        this.offline=true;this.cancel();
        $('#pp-account').innerHTML=view.account(this.d,true);
        if(this.tool==='auto')this.ticket();
        this.buttons();toast('同步中断，已暂停提交，正在重新连接。','info');
      }
    }finally{this.polling=false;this.schedule();}
  }
  progress(job){
    const old=this.job;
    this.job=job;
    const b=$('[data-act=paper-update]');b.disabled=!!job.active;
    $('#pp-job').textContent=job.active?'更新美股行情 '+job.done+' / '+job.total:
      (liveEnabled(this.d)?'绿点为实时价 · 其余为收盘参考':'美股收盘 '+this.d.asof+' · USD');
    $('#pp-job').title=job.message||'按标注交易日的收盘价估值';
    if(old?.active&&!job.active&&job.message)toast(job.message,'info');
  }
  accept(d,first=false,own=false){
    const prev=this.d,prior=this.q,hadFocus=$('#pp-size')===document.activeElement;
    const changed=prev&&d.version!==prev.version;
    const newAccount=prev&&d.account.active&&!prev.account.active;
    const changedSelection=prev&&d.selection.version!==prev.selection.version;
    const revised=prev&&d.account.revision!==prev.account.revision;
    this.epoch=(this.epoch||0)+1;
    const toggled=prev&&prev.auto.enabled!==d.auto.enabled;
    if(changed&&this.plan){this.cancel();toast('账户、策略或行情已更新，请重新预览。','info');}
    else if(toggled&&!own)toast(d.auto.enabled?'另一端已开启自动交易':'另一端已关闭自动交易','info');
    else if(changed&&!own&&(revised||changedSelection)){
      const fromWorker=d.auto.enabled&&d.account.history[0]?.automatic;
      toast(revised?fromWorker?'已同步自动交易结果':'已同步另一端的账户变动':'已同步另一端的策略与资金范围','info',2300);
    }
    this.d=d;this.offline=false;S.favorites=new Set(d.favorites||[]);
    if(first||toggled||changedSelection||newAccount||d.auto.enabled){
      this.autoMode=d.auto.enabled?d.auto.mode:d.selection.mode;
      this.interval=d.auto.interval;
      Object.assign(this,settings(d.auto));
    }
    if(toggled||!d.auto.enabled)this.watched=null;
    if(first&&d.auto.enabled&&!this.openSymbol)this.tool='auto';
    if((first||toggled)&&liveEnabled(d)&&this.tool==='auto')this.section='runs';
    if(newAccount)this.section='positions';
    if(!d.account.active&&!['rules','library'].includes(this.section))this.section='library';
    if(first||changedSelection||d.account.active)this.sel={...d.selection};
    const next=d.account.history;
    const overlap=next.length===150?this.events.findIndex(e=>e.id===next.at(-1).id):-1;
    this.events=overlap>=0?next.concat(this.events.slice(overlap+1)):next;
    if(liveEnabled(d)&&this.followAccount&&this.tool==='auto'){
      const top=d.auto.live?.rows?.find(r=>r.eligible&&r.qty)||d.auto.live?.rows?.find(r=>r.eligible);
      if(top&&!d.auto.live.rows.some(r=>r.symbol===this.symbol&&r.qty&&r.eligible))this.symbol=top.symbol;
    }
    this.q=d.quotes.find(q=>q.symbol===this.symbol);
    if(!this.q){
      toast(this.symbol+' 缺少可用的收盘价或汇率，请先同步行情。','info');
      this.q=d.quotes.find(q=>q.symbol==='AAPL')||d.quotes[0];
      this.symbol=this.q.symbol;this.amount='';
    }
    this.progress(d.refresh);
    $('#pp-account').innerHTML=view.account(d,false);
    this.list();this.ticket();this.ledger();
    if(first||prior?.symbol!==this.symbol)this.locate();
    $('#pp-symbol').innerHTML=view.symbolHead(this.q,S.favorites.has(this.symbol));
    if(first||prior?.symbol!==this.symbol||toggled||prior?.day!==this.q.day||prior?.live!==this.q.live||
      (!this.q.live&&prior?.price!==this.q.price)||JSON.stringify(prior?.trend)!==JSON.stringify(this.q.trend))drawChart(this.q,this.d);
    else updateQuote(this.q,this.d);
    if(hadFocus)$('#pp-size')?.focus({preventScroll:true});
    this.buttons();
  }
  stars(items){
    if(this.gone)return;
    this.d.favorites=items;S.favorites=new Set(items);
    $('#pp-symbol').innerHTML=view.symbolHead(this.q,S.favorites.has(this.symbol));
    this.list();
  }
  list(reset=false){
    const root=$('#pp-symbols'),top=reset?0:root.scrollTop;
    const rows=filterQuotes(this.d.quotes,this.query,this.group,S.favorites),s=tickerAlias(this.query);
    const canFind=/^[A-Z][A-Z0-9]{0,7}(?:-[A-Z]{1,2})?$/.test(s)&&!this.d.quotes.some(q=>q.symbol===s);
    $('#pp-count').textContent=rows.length;
    $('#pp-filters').innerHTML=segments('paper-group',[['all','全部'],['stars','星标'],['stock','股票'],['etf','ETF'],['held','持仓']],this.group,'flat');
    root.innerHTML=(canFind?act('paper-find',icon('search',14)+'联网查找 '+esc(s),'核验美国上市证券',s,'pp-lookup'):'')+
      (rows.length?rows.map((q,i)=>view.symbolRow(q,this.symbol,i)).join(''):
      empty(this.group==='held'?'没有符合条件的持仓':this.group==='stars'?'点击证券名称旁的星标即可收藏':'无匹配证券，请核对完整代码',act('paper-clear','显示全部','','','btn tight'),'search'));
    root.scrollTop=top;
  }
  ledger(){
    const a=this.d.account,el=$('#pp-records'),top=el.scrollTop,left=el.scrollLeft;
    const items=[...(a.active?[['positions','持仓',a.positions.length],['trades','成交',a.trades],['history','资金流水'],['runs','运行记录']]:[]),
      ['library','策略库'],['rules','账户规则']];
    const s=this.d.strategies.find(i=>i.key===this.sel.mode);
    $('#pp-tabs').innerHTML=tabbar('paper-tab',items,this.section)+act('lab-open','委托','查看冻结与撤单','orders','pp-switch lx-jump')+act('lab-open','演练','打开独立的模拟演练','replay','pp-switch lx-jump')+'<span class="spacer"></span>'+
      (this.d.auto.enabled?act('paper-tool',icon('bolt',14)+esc(this.d.auto.title)+' · 自动交易','管理自动交易','auto','pp-current pp-running'):
      a.active?act('paper-tool',icon('bolt',14)+esc(s.title)+' · '+scopeName(this.sel.scope),'查看量化策略','strategy','pp-current'):'<small>仅限虚拟资金</small>');
    el.innerHTML=view.ledgerTab(this.d,this.section,this.events,this.events.at(-1)?.id>1,this.sel);
    el.scrollTop=top;el.scrollLeft=left;
  }
  ticket(){
    const box=$('#pp-order'),top=$('.pp-form',box)?.scrollTop||0;
    box.innerHTML=`<div class="toolbar">${tabbar('paper-tool',[['manual','手动交易'],['strategy','量化策略'],['auto','自动交易']],this.tool)}
      <span class="spacer"></span><span class="badge amber">模拟</span></div>`+
      (this.tool==='manual'?view.manual(this.d,this.q,this):this.tool==='auto'?
        view.automation(this.d,this.autoMode,this.interval,this.offline,this):view.strategy(this.d,this.sel));
    $('.pp-form',box).scrollTop=top;
    for(const input of $$('[data-risk]',box))input.oninput=e=>{this.risk[input.dataset.risk]=e.target.value;};
    const field=$('#pp-size');
    if(field){
      this.watch();
      field.oninput=e=>{this.amount=e.target.value.trim();this.percent=0;this.calculation();};
      field.onkeydown=e=>{if(e.key==='Enter')$('#pp-order [data-act=paper-plan]')?.click();};
      this.calculation();
    }else this.buttons();
  }
  calculation(){
    const result=estimate(this.q,this.side,this.amount,this.d.fee,this.d.slip);
    this.estimate=result;
    $('#pp-est-price').textContent=this.q.waiting||this.q.staleHolding?'—':usd(result.price,4);
    $('#pp-est-fee').textContent=smallUsd(result.fee);
    $('#pp-total').textContent=smallUsd(result.total);
    const error=$('#pp-issue');
    error.innerHTML=esc(result.issue)+(this.side==='buy'&&this.q.premium&&this.q.note?
      act('refresh-premium','刷新溢价','','','pp-switch'):'');
    error.hidden=!error.textContent;
    $$('.pp-ratios button').forEach(b=>b.classList.toggle('on',Number(b.dataset.value)===this.percent));
    this.buttons();
  }
  buttons(){
    if(this.gone||!this.root)return;
    const blocked=this.busy||this.offline;
    const plan=$('[data-act=paper-plan]');
    if(plan)plan.disabled=blocked||!this.d.account.active||
      (this.tool==='manual'&&(!this.amount||!!this.estimate.issue||this.estimate.total<=0));
    for(const el of $$('[data-act=paper-claim],[data-act=paper-confirm],[data-act=paper-find],[data-act=paper-auto-stop]'))el.disabled=blocked;
    const open=$('[data-act=paper-auto-open]');
    if(open)open.disabled=blocked||!this.d.account.active;
    this.root.setAttribute('aria-busy',String(this.busy));
    $('#pp-order').inert=!!(this.busy||this.plan);
  }
  async run(fn){
    if(this.busy||this.gone)return;
    this.busy=true;this.epoch++;this.buttons();
    try{await fn();}
    catch(e){
      if(this.gone)return;
      const error=String(e?.message||'操作未完成');
      toast(error,'bad',4800);
      if(this.plan)this.cancel();
      try{
        const latest=await request('State');
        if(!this.gone)this.accept(latest);
      }catch{
        if(!this.gone){this.offline=true;$('#pp-account').innerHTML=view.account(this.d,true);}
      }
    }finally{this.busy=false;this.buttons();this.schedule();}
  }
  async refresh(){
    await this.run(async()=>{
      const d=await request('State');
      if(!this.gone)this.accept(d);
    });
  }
  select(symbol,direction='buy',inspect=false){
    const q=this.d.quotes.find(x=>x.symbol===symbol);
    if(!q)return;
    const changed=this.symbol!==symbol;
    this.q=q;this.symbol=q.symbol;this.side=direction;
    this.followAccount=false;
    this.amount='';this.percent=0;this.tool=inspect?'auto':'manual';
    this.root.classList.remove('pp-open');
    if(this.query||!filterQuotes([q],'',this.group).length){
      this.query='';$('#pp-query').value='';this.group='all';this.list(true);
    }
    for(const el of $$('#pp-symbols .pp-sym')){
      const active=el.dataset.value===symbol;
      el.classList.toggle('chosen',active);el.setAttribute('aria-pressed',String(active));
    }
    $('#pp-symbol').innerHTML=view.symbolHead(q,S.favorites.has(q.symbol));
    this.locate();
    if(changed)drawChart(q,this.d);
    this.ticket();
    if(innerWidth<=760)$(inspect?'#pp-symbol':'#pp-order').scrollIntoView({block:'nearest'});
  }
  locate(){
    const el=$('#pp-symbols .chosen'),list=$('#pp-symbols');
    if(!el||!list.clientHeight)return;
    const box=el.getBoundingClientRect(),rect=list.getBoundingClientRect();
    if(box.top<rect.top||box.bottom>rect.bottom)list.scrollTop+=box.top-rect.top-(rect.height-box.height)/2;
  }
  async choose(mode,scope){
    if(this.d.auto.enabled){this.tool='auto';this.ticket();toast('切换策略前请先关闭自动交易','info');return;}
    this.tool='strategy';
    const next={mode,scope,version:this.sel.version};
    if(!this.d.account.active){this.sel=next;this.ticket();this.ledger();return;}
    if(this.sel.mode===mode&&this.sel.scope===scope){this.ticket();return;}
    await this.run(async()=>{
      const result=await request('Strategy',next);
      if(this.gone)return;
      if(this.d.version!==result.previousVersion){
        const d=await request('State');
        if(!this.gone)this.accept(d);
        return;
      }
      this.sel=result.selection;this.autoMode=this.sel.mode;
      this.d.selection={...this.sel};this.d.version=result.version;
      this.ticket();this.ledger();
    });
  }
  grant(){
    if(this.offline||!this.d.account.active||this.d.auto.enabled||this.plan)return;
    let live;
    if(this.execution==='live'){
      try{live={execution:'live',interval:this.minutes,...parseRisk(this.risk)};}
      catch(e){toast(e.message,'bad');return;}
    }
    this.plan={grant:true,mode:this.autoMode,interval:this.interval,version:this.d.version,live};
    const layer=$('#pp-review');
    layer.innerHTML=view.grant(this.d,this.autoMode,this.interval,live);layer.hidden=false;
    for(const node of $$('#paper > :not(#pp-review),#appbar,#rail,#status'))node.inert=true;
    $('[data-act=paper-cancel]',layer).focus({preventScroll:true});
  }
  async setAuto(enabled){
    if(this.offline||!this.d.account.active||(enabled&&!this.plan?.grant))return;
    const args=enabled?{enabled,scope:'all',mode:this.plan.mode,interval:this.plan.interval,version:this.plan.version,...this.plan.live}:{enabled};
    await this.run(async()=>{
      const result=await request('Auto',args);
      if(this.gone)return;
      this.cancel();this.tool='auto';this.section='runs';
      this.d.auto=result.auto;this.autoMode=result.auto.mode;this.interval=result.auto.interval;
      Object.assign(this,settings(result.auto));this.watched=null;this.probe=null;
      this.ticket();this.ledger();
      toast(enabled?args.execution==='live'?'已开启盘中模式，等待有效实时行情':'已开启自动交易，正在核对收盘数据':'已关闭自动交易，持仓保持不变');
      const d=await request('State');
      if(!this.gone)this.accept(d,false,true);
    });
  }
  async preview(){
    if(this.offline||!this.d.account.active||this.plan)return;
    const intent=this.tool==='manual'?{mode:'manual',symbol:this.symbol,side:this.side,quantity:this.amount}:
      {mode:this.sel.mode,scope:this.sel.scope};
    const revision=this.d.account.revision;
    await this.run(async()=>{
      const plan=await request('Plan',{intent,revision,version:this.d.version});
      if(this.gone)return;
      this.plan=plan;this.intent=intent;
      const layer=$('#pp-review');
      layer.innerHTML=view.review(plan,intent);layer.hidden=false;
      for(const node of $$('#paper > :not(#pp-review),#appbar,#rail,#status'))node.inert=true;
      $('[data-act=paper-cancel]',layer).focus({preventScroll:true});
    });
  }
  unlock(){
    for(const node of $$('#paper > :not(#pp-review),#appbar,#rail,#status'))node.inert=false;
  }
  cancel(){
    if(!this.plan)return;
    this.intent=null;this.plan=null;
    const el=$('#pp-review');el.hidden=true;el.innerHTML='';
    this.unlock();this.buttons();
    $('[data-act=paper-plan],[data-act=paper-auto-open]')?.focus({preventScroll:true});
  }
  escape(){
    if(this.plan){if(!this.busy)this.cancel();return true;}
    if(this.root?.classList.contains('pp-open')){this.root.classList.remove('pp-open');return true;}
    return false;
  }
  async confirm(){
    if(this.plan?.grant)return this.setAuto(true);
    if(!this.plan?.orders.length||this.offline||!this.intent)return;
    const {ticket,revision}=this.plan,intent=this.intent;
    await this.run(async()=>{
      const result=await request('Trade',{ticket,revision,intent,version:this.d.version});
      if(this.gone)return;
      this.cancel();this.amount='';this.percent=0;this.section='positions';
      toast((result.replayed?'已核对原成交':'模拟成交 '+result.count+' 笔')+' · '+result.source);
      const d=await request('State');
      if(!this.gone)this.accept(d,false,true);
    });
  }
  async dispatch(action,v){
    if(action==='paper-start')return render();
    if(this.gone||!this.root||this.busy)return;
    if(this.plan&&action!=='paper-confirm'&&action!=='paper-cancel')return;
    switch(action){
      case 'paper-refresh':return this.refresh();
      case 'paper-claim':return this.run(async()=>{
        const next=await request('Claim');
        if(this.gone)return;
        this.accept(next,false,true);
        toast(next.created?'$1,000 虚拟资金已到账':'已连接现有模拟账户');
      });
      case 'paper-update':return this.run(async()=>{
        const job=await request('Refresh');
        if(!this.gone)this.progress(job);
      });
      case 'paper-search':{
        this.root.classList.add('pp-open');
        $('#pp-query').focus();$('#pp-query').select();break;
      }
      case 'paper-collapse':this.root.classList.remove('pp-open');break;
      case 'paper-clear':this.query='';$('#pp-query').value='';this.group='all';this.list(true);break;
      case 'paper-group':this.group=v;this.list(true);break;
      case 'paper-star':{
        const result=await rpc('favorite',{symbol:v,selected:!S.favorites.has(v)});
        if(!this.gone)this.stars(result.favorites);
        return;
      }
      case 'paper-select':case 'paper-buy':case 'paper-sell':return this.select(v,action==='paper-sell'?'sell':'buy');
      case 'paper-inspect':return this.select(v,'buy',true);
      case 'paper-side':this.side=v;this.amount='';this.percent=0;this.ticket();break;
      case 'paper-step':case 'paper-part':{
        const n=Math.round(1000*Number(this.amount||0));
        this.percent=action==='paper-part'?Number(v):0;
        this.amount=this.percent?partial(this.q,this.side,this.percent):
          shares(Math.max(0,(Number.isFinite(n)?n:0)+Number(v)*this.q.step)/1000);
        $('#pp-size').value=this.amount;this.calculation();break;
      }
      case 'paper-tool':
        this.tool=v;this.ticket();
        if(innerWidth<=760)$('#pp-order').scrollIntoView({block:'start'});break;
      case 'paper-tab':
        this.section=v;this.ledger();$('#pp-records').scrollTop=0;
        if(v==='runs'&&innerWidth<=760)$('#pp-tabs').scrollIntoView({block:'start'});break;
      case 'paper-auto-mode':if(!this.d.auto.enabled){this.autoMode=v;this.ticket();}break;
      case 'paper-execution':if(!this.d.auto.enabled){this.execution=v;this.ticket();}break;
      case 'paper-minute':if(!this.d.auto.enabled){this.minutes=Number(v);this.ticket();}break;
      case 'paper-probe':
        if(this.probing)return;
        this.probing=true;this.ticket();
        try{this.probe=await request('Probe');}
        catch(e){this.probe={connected:false,message:e.message,markets:[]};}
        finally{this.probing=false;if(!this.gone&&this.tool==='auto'&&!this.plan)this.ticket();}
        break;
      case 'paper-frequency':if(!this.d.auto.enabled){this.interval=Number(v);this.ticket();}break;
      case 'paper-auto-open':return this.grant();
      case 'paper-auto-stop':return this.setAuto(false);
      case 'paper-older':return this.run(async()=>{
        const res=await request('History',{before:this.events.at(-1).id});
        if(this.gone)return;
        this.events.push(...res.history);this.ledger();
      });
      case 'paper-scope':return this.choose(this.sel.mode,v);
      case 'paper-library':case 'paper-strategy':
        if(innerWidth<=760)$('#pp-order').scrollIntoView({block:'start'});
        return this.choose(v,this.sel.scope);
      case 'paper-find':return this.run(async()=>{
        const q=await request('Find',{symbol:v});
        if(this.gone)return;
        const d=await request('State');
        if(this.gone)return;
        this.group='all';this.query=q.symbol;$('#pp-query').value=q.symbol;
        this.accept(d);this.select(q.symbol);
      });
      case 'paper-days':case 'paper-shape':case 'paper-fit':return handleChart(action,v);
      case 'paper-retry':return drawChart(this.q,this.d);
      case 'paper-plan':return this.preview();
      case 'paper-confirm':return this.confirm();
      case 'paper-cancel':return this.cancel();
    }
  }
}
