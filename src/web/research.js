import {S,$,$$,C,act,ib,icon,esc,fmt,signed,pct,side,segments,tabbar,toast,empty,spinner,showPlot,purge,parsedParameters,csv,parameterInputs,finite} from './kit.js';
import {rpc} from './bridge.js';

const groups=[['模型参数',['momentum_window','ma_window','top_n','vol_window']],
 ['仓位约束',['max_single_weight','swap_buffer_ratio','atr_window','chandelier_k']],
 ['风险与费用',['dd_reduce_threshold','dd_clear_threshold','dd_cooldown_days','fee_rate']]];
const labels=['年化收益率','最大回撤','夏普比率','年均双边换手'];
const tables=[['months','月度收益'],['trades','调仓记录'],['risk','风控事件'],['days','每日持仓']];
const riskEvents=['回撤减半','回撤清仓','日频止损','冷静期满'];
let seq=0,job=null,selected='',draft=null,source='',monthFilter='',failed='';
function fresh(){
  return {freq:S.freq,compare:S.compare,start:S.begin||S.market.first,end:S.end||S.market.date,strategy:{...S.model.options.strategy}};
}
function editor(){
  const d=draft;
  const date=(id,label)=>`<label class="field"><span>${label}</span><input name="${id}" aria-label="${label}" type="date" required min="${S.market.first}" max="${S.market.date}" value="${d[id]||''}"></label>`;
  return `<form class="research-form panel stack" data-form="research" id="bt-config">
    <div class="toolbar"><h3>${icon('sliders',16)} 回测设置</h3><span class="spacer"></span>${act('lab-open','策略工坊','策略编辑与分钟回测','editor','lx-jump')}${ib('bt-reset','reset','载入当前策略参数')}</div>
    <div class="research-fields scroll"><section><div class="spread"><h4>回测区间</h4>
      ${segments('bt-range',[[1,'1年'],[3,'3年'],[0,'全部']],d.span??0,'flat')}</div>
      <div class="dates">${date('start','开始日期')+date('end','结束日期')}</div>
      <div class="spread freq-field"><span class="caption">调仓周期</span>${segments('frequency',[['W-FRI','每周'],['ME','每月']],d.freq,'blue')}</div>
      <label class="check-line"><input type="checkbox" name="compare" ${d.compare?'checked':''}>同时比较周频与月频</label></section>
      ${groups.map(([label,ids])=>`<section><h4>${label}</h4><div class="field-grid">${parameterInputs(ids,d.strategy)}</div></section>`).join('')}
      <div class="research-note">回测使用实际周期末交易日，每日检查止损。历史回测未引入实时溢价。这里修改的参数仅影响研究结果。</div>
    </div><div class="bt-run"><button type="submit" id="run-btn" class="btn full primary">${icon('play',15,true)}运行回测</button></div>
  </form>`;
}
function controls(){
  const form=$('#bt-config');if(!form)return;
  form.oninput=e=>{
    const el=e.target;
    if(el.type==='date'){
      draft[el.name]=el.value;draft.span=-1;$$('[data-act=bt-range]').forEach(x=>x.classList.remove('active'));
    }else if(el.name==='compare')draft.compare=el.checked;
    else if(el.dataset.scale&&el.validity.valid)draft.strategy[el.name]=+(el.valueAsNumber/Number(el.dataset.scale)).toFixed(9);
    markDirty();
  };
}
function markDirty(){
  const note=$('#draft-notice');if(note)note.hidden=false;
}
function ribbon(bt){
  const alt=bt.comparison;
  const all=[pct(bt.result,2,true),...Object.values(bt.metrics),pct(bt.vol)];
  const names=['累计收益',...labels,'年化波动率'];
  const other=alt?[pct(alt.result,2,true),...Object.values(alt.metrics)]:[];
  return `<div class="panel metrics backtest-metrics">${all.map((num,i)=>{
    const cls=i<3?side(parseFloat(num)):'';
    return `<div class="metric"><span>${names[i]}</span><strong class="${cls}">${esc(num)}</strong>${alt?`<small>${other[i]?esc(alt.name)+'　'+esc(other[i]):esc(bt.days)+' 交易日'}</small>`:''}</div>`;
  }).join('')}</div>`;
}
function navPanel(bt){
  return `<section id="nav-panel" class="panel stack">
    <div class="toolbar"><h3>净值与回撤</h3><span class="chip blue">${bt.freq==='ME'?'月调仓':'周调仓'}</span>
    <span class="caption actual-range">${esc(bt.start)} — ${esc(bt.end)} · ${fmt(bt.days,0)} 日</span>
    <span id="draft-notice" class="warn" hidden>参数待应用</span><span class="spacer"></span>
    <div class="row-actions">${ib('bt-reset-axis','reset','复位缩放')+ib('bt-save','camera','保存回测图')+ib('bt-zoom',S.btZoom==='nav'?'shrink':'expand','切换图表大小','nav')}</div></div>
    <div class="plot" id="bt-nav"></div><div class="replay-hint" id="replay"></div>
  </section>`;
}
function rowWeights(row){
  return Object.entries(row).filter(([k,v])=>k.startsWith('weight_')&&v>0.000001)
    .map(([k,v])=>[k.slice(7),v]).sort((a,b)=>b[1]-a[1]);
}
function replayView(row){
  const el=$('#replay');if(!el||!row)return;
  const weights=rowWeights(row),event=row.event;
  const prev=S.backtest.records.indexOf(row);
  el.innerHTML=`<span class="inline date-step">${ib('step-day','prev','上一交易日','-1','mini',13)}<b>${row.date}</b>${ib('step-day','next','下一交易日','1','mini',13)}</span>
    <span>净值 <b>${fmt(row.nav,4)}</b></span><span>当日 <b class="${side(row.return)}">${pct(row.return,2,true)}</b></span>
    <span>回撤 <b class="${side(row.drawdown)}">${pct(row.drawdown)}</b></span>
    ${event?`<span class="badge ${riskEvents.includes(event)?'amber':'neutral'}">${esc(event)}</span>`:''}
    <span class="spacer"></span><span class="truncate replay-weights">${weights.map(([s,w])=>esc(s)+' <b>'+pct(w,1)+'</b>').join('　')}</span>`;
  $('[data-value="-1"]',el).disabled=prev<=0;
  $('[data-value="1"]',el).disabled=prev>=S.backtest.records.length-1;
}
function filteredRows(){
  const records=S.backtest.records;
  if(S.btTab==='trades')return records.filter(r=>r.event||r.turnover>0);
  if(S.btTab==='risk')return records.filter(r=>riskEvents.includes(r.event));
  if(monthFilter&&S.btTab==='days')return records.filter(r=>r.date.startsWith(monthFilter));
  return records;
}
function tableRow(r){
  const risk=r.risk_tier;
  const weights=rowWeights(r).map(([s,w])=>`<b>${esc(s)}</b> ${pct(w,1)}`).join('　');
  return `<tr class="selectable ${r.date===selected?'selected':''}" tabindex="0" data-act="replay" data-value="${r.date}">
    <td class="left">${r.date}</td><td class="left"><span class="${riskEvents.includes(r.event)?'warn':'muted'}">${esc(r.event||'—')}</span></td>
    <td>${fmt(r.nav,4)}</td><td class="${side(r.return)}">${pct(r.return,2,true)}</td><td class="${side(r.drawdown)}">${pct(r.drawdown)}</td>
    <td>${pct(r.risk_weight,1)}</td><td>${pct(r.turnover,1)}</td><td>${pct(r.fee,3)}</td>
    <td class="left ${risk===2?'down':risk===1?'warn':'muted'}">${risk===2?'冷静期 '+r.cooldown_left+' 日':risk===1?'减半':'正常'}</td>
    <td class="left">${weights}</td></tr>`;
}
async function drawLog(){
  const bt=S.backtest,box=$('#bt-log');if(!box||!bt)return;
  purge(box);
  const monthly=S.btTab==='months';
  const rows=monthly?[]:filteredRows().slice().reverse();
  const tabs=tables.map(([k,v])=>[k,v,k==='risk'?bt.records.filter(r=>riskEvents.includes(r.event)).length:k==='trades'?bt.records.filter(r=>r.event||r.turnover>0).length:k==='days'?bt.days:null]);
  box.innerHTML=`<div class="toolbar bt-switch">
    ${tabbar('bt-tab',tabs,S.btTab)}<span class="spacer"></span>
    ${monthFilter&&S.btTab==='days'?act('reset-month',monthFilter+icon('x',12),'清除月份筛选','','chip blue'):''}
    ${ib('bt-export','download',monthly?'导出每日明细':'导出当前记录')+ib('bt-zoom',S.btZoom==='log'?'shrink':'expand','切换下方面板大小','log')}
  </div><div id="bt-log-body" class="scroll"></div>`;
  const body=$('#bt-log-body');
  if(monthly){
    body.innerHTML='<div class="plot" id="bt-heat"></div>';
    body.title='点击月份查看每日持仓，可横向滚动查看全年。';
    const el=await showPlot($('#bt-heat'),bt.heat,{margin:{l:43,r:12,t:31,b:9}});
    el?.on('plotly_click',ev=>{
      const point=ev.points[0],y=String(point.y),m=parseInt(point.x);
      if(!y)return;
      monthFilter=y+(m?'-'+String(m).padStart(2,'0'):'');
      S.btTab='days';drawLog();
    });
  }else if(rows.length){
    body.innerHTML=`<table class="grid history"><thead><tr><th class="left">交易日</th><th class="left">事件</th><th>净值</th>
      <th>日收益</th><th>回撤</th><th>风险仓位</th><th>换手率</th><th>费用率</th><th class="left">状态</th><th class="left">收盘持仓</th></tr></thead><tbody></tbody></table>`;
    // Large ledgers render in batches. CSV always contains the whole filtered range.
    let n=0;const tbody=$('tbody',body);
    const more=(until=n+90)=>{
      const end=Math.min(rows.length,until);
      if(n<end){tbody.insertAdjacentHTML('beforeend',rows.slice(n,end).map(tableRow).join(''));n=end;}
    };
    more();body.onscroll=()=>{if(body.scrollTop+body.offsetHeight+200>=body.scrollHeight)more();};
    body.reveal=date=>{const i=rows.findIndex(r=>r.date===date);if(i<0)return;if(i>=n)more(i+20);tbody.rows[i]?.scrollIntoView({block:'nearest'});};
  }else body.innerHTML=empty('所选区间内没有对应记录。','','shield');
}
function pointAt(day,scroll=false){
  const bt=S.backtest;
  const row=bt.records.find(r=>r.date===day);if(!row)return;
  selected=day;replayView(row);
  const graph=$('#bt-nav');
  if(graph?._fullLayout&&window.Plotly)window.Plotly.relayout(graph,{shapes:[{type:'line',xref:'x',yref:'paper',x0:day,x1:day,y0:0,y1:1,line:{color:'#9DAECC',width:1,dash:'dash'}}]});
  if(scroll)$('#bt-log-body')?.reveal?.(day);
  $$('#bt-log [data-act=replay]').forEach(r=>r.classList.toggle('selected',r.dataset.value===day));
}
async function drawResult(){
  const root=$('#bt-results'),bt=S.backtest;if(!root||!bt)return;
  purge(root);
  root.className=S.btZoom?'zoom-'+S.btZoom:'';
  root.innerHTML=ribbon(bt)+navPanel(bt)+'<section class="panel stack" id="bt-log"></section>';
  const plot=$('#bt-nav');
  const latest=bt.records.at(-1);
  selected=latest.date;replayView(latest);
  const [nav]=await Promise.all([showPlot(plot,bt.nav,{margin:{l:15,r:50,t:37,b:30}}),drawLog()]);
  if(!nav||!nav.isConnected)return;
  nav.on('plotly_hover',event=>{
    const d=String(event.points[0].x).slice(0,10);
    replayView(bt.records.find(r=>r.date===d));
  });
  nav.on('plotly_unhover',()=>replayView(bt.records.find(r=>r.date===selected)));
  nav.on('plotly_click',event=>pointAt(String(event.points[0].x).slice(0,10),true));
}

function btProblem(error){
  const root=$('#bt-results');if(!root)return;
  const reason=error||'本地尚无行情，请先同步数据。';
  purge(root);root.className='waiting panel';
  root.innerHTML=empty(reason,act('assets','检查数仓','','','btn')+act('sync',icon('refresh',14)+'同步行情','','','btn primary'),'research');
}
function busy(b){
  const el=$('#run-btn');
  if(el){el.disabled=b;el.innerHTML=b?'<i class="spin"></i>回测中…':icon('play',15,true)+'运行回测';}
  const form=$('#bt-config');
  if(form)$$('input,button',form).forEach(e=>e.disabled=b);
}
async function run(){
  if(!S.market.date)return btProblem();
  if(!draft.start||!draft.end||draft.start>=draft.end)throw Error('开始日期必须早于结束日期。');
  const req={freq:draft.freq,compare:draft.compare,start:draft.start,end:draft.end,strategy:draft.strategy};
  const key=JSON.stringify([S.market.signature,req]);
  if(job?.key===key){busy(true);return job.promise;}
  if(S.backtest&&S.researchKey===key){await drawResult();return;}
  S.working=true;busy(true);
  const root=$('#bt-results');
  if(!S.backtest&&root){root.className='waiting panel';root.innerHTML=spinner('正在按交易日计算组合净值与风控事件…');}
  const token=++seq;
  const promise=(async()=>{
    try{
      const {research}=await rpc('research',req);
      if(token!==seq||source!==getSource())return;
      failed='';S.backtest=research;S.researchKey=key;
      S.freq=req.freq;S.compare=req.compare;S.begin=req.start;S.end=req.end;monthFilter='';
      if(S.page==='research')await drawResult();
    }catch(e){
      if(token!==seq)return;
      failed=e.message;
      if(S.page==='research'){
        if(!S.backtest)btProblem(failed);else{markDirty();toast(failed+' 正在显示上次结果。','bad',5500);}
      }
    }finally{if(token===seq){S.working=false;job=null;busy(false);}}
  })();
  job={key,promise};return promise;
}
export async function submit(form){
  if(form.id!=='bt-config'||S.working)return;
  draft.strategy={...draft.strategy,...parsedParameters(form)};draft.start=form.elements.start.value;draft.end=form.elements.end.value;
  draft.compare=form.elements.compare.checked;
  return run();
}
function getSource(){
  return JSON.stringify([S.market.signature,S.model.options.strategy]);
}
export async function render(api){
  const newSource=getSource();
  if(!draft||source!==newSource){draft=fresh();source=newSource;failed='';S.btZoom='';monthFilter='';
    if(draft.start<S.market.first||draft.end>S.market.date||!draft.end){draft.start=S.market.first;draft.end=S.market.date;}
  }
  purge($('#surface'));
  $('#surface').innerHTML=`<div id="research">${editor()}<div id="bt-results"></div></div>`;
  controls();
  if(!S.market.date)return btProblem();
  if(job?.key&&S.working){
    const root=$('#bt-results');root.className='waiting panel';root.innerHTML=spinner('正在计算回测…');busy(true);
    return job.promise;
  }
  if(S.backtest)return drawResult();
  return run();
}
export function refresh(api){return render(api);}
function setActive(a,v){
  $$('[data-act="'+a+'"]').forEach(el=>{const on=el.dataset.value===v;el.classList.toggle('active',on);el.setAttribute('aria-pressed',on);});
}
export async function handle(action,v,target,api){
  switch(action){
    case 'bt-range':{
      if(!S.market.date)return;
      const end=new Date(S.market.date);
      end.setUTCFullYear(end.getUTCFullYear()-Number(v));
      const stamp=end.toISOString().slice(0,10);
      draft.start=v==='0'||stamp<S.market.first?S.market.first:stamp;draft.end=S.market.date;draft.span=+v;
      $('#bt-config [name=start]').value=draft.start;$('#bt-config [name=end]').value=draft.end;
      setActive('bt-range',v);markDirty();break;
    }
    case 'frequency':draft.freq=v;setActive('frequency',v);markDirty();break;
    case 'bt-reset':
      draft={...fresh(),start:S.market.first,end:S.market.date,span:0};
      $('#bt-config').outerHTML=editor();controls();markDirty();break;
    case 'bt-tab':
      S.btTab=v;monthFilter='';await drawLog();break;
    case 'bt-export':csv(filteredRows(),'回测_'+S.btTab);break;
    case 'bt-zoom':
      S.btZoom=S.btZoom===v?'':v;$('#bt-results').className=S.btZoom?'zoom-'+v:'';
      target.innerHTML=icon(S.btZoom?'shrink':'expand',16);break;
    case 'replay':pointAt(v);break;
    case 'step-day':{
      const r=S.backtest.records,i=r.findIndex(row=>row.date===selected);
      const next=r[i+Number(v)];if(next)pointAt(next.date,true);break;
    }
    case 'reset-month':monthFilter='';await drawLog();break;
    case 'bt-reset-axis':
      selected=S.backtest.end;replayView(S.backtest.records.at(-1));
      await window.Plotly.relayout($('#bt-nav'),{'xaxis.autorange':true,'xaxis2.autorange':true,'yaxis.autorange':true,'yaxis2.autorange':true,shapes:[]});break;
    case 'bt-save':
      await window.Plotly.downloadImage($('#bt-nav'),{filename:'Aegis_Backtest_'+S.backtest.end,format:'png',scale:2});break;
  }
}
