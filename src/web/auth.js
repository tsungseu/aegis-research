import {rpc} from './bridge.js';
import {$,esc,icon,fmt,side,pct} from './kit.js';

let version=0, timer=0, tick=0;
function stop(){
  version++;clearTimeout(timer);clearInterval(tick);
}
export function closeLogin(){
  stop();const root=$('#sign-in');root.hidden=true;root.replaceChildren();
}
function chart(q){
  const p=q.prices,low=Math.min(...p),high=Math.max(...p),span=Math.max(high-low,.01);
  const path=p.map((n,i)=>`${i?'L':'M'}${(i*604/(p.length-1)).toFixed(1)},${(154-140*(n-low)/span).toFixed(1)}`).join(' ');
  const grid=[14,49,84,119,154].map(y=>`M0,${y}H604`).join(' ');
  return `<div class="pub-price"><div><h2>${esc(q.symbol)}<span>${esc(q.name)}</span></h2>
    <strong>${fmt(q.last)}</strong><span class="${side(q.delta)}">${pct(q.delta,2,true)}</span></div>
    <div class="pub-range">${p.length} 个交易日<br>美元收盘价</div></div>
    <div class="pub-trend"><svg viewBox="0 0 604 168" preserveAspectRatio="none" role="img" aria-label="${esc(q.symbol)} 历史收盘">
      <defs><linearGradient id="close-fill" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#2962ff" stop-opacity=".27"/><stop offset="100%" stop-color="#2962ff" stop-opacity=".01"/></linearGradient></defs>
      <path d="${grid}" stroke="#2a2e39" stroke-dasharray="3 4" fill="none"/><path d="${path}V165H0Z" fill="url(#close-fill)"/>
      <path d="${path}" stroke="#5689ff" stroke-width="2" stroke-linejoin="round" fill="none" vector-effect="non-scaling-stroke"/>
    </svg><span>${fmt(high)}</span><span>${fmt(low)}</span></div>
    <div class="pub-axis"><span>${esc(q.first)}</span><span>${esc(q.date)}</span></div>`;
}
function market(root,quotes){
  const left=$('.pub-market',root);
  if(!quotes.length){left.innerHTML='<p>暂无公开行情</p>';return;}
  left.innerHTML=`<div id="pub-chart"></div><div class="pub-head"><span>公开行情</span><span>收盘价</span><span>日涨跌幅</span></div>
    ${quotes.map((q,i)=>`<button type="button" class="pub-row" data-quote="${i}">
    <span><b>${esc(q.symbol)}</b>${esc(q.name)}</span><span>${fmt(q.last)}</span><span class="${side(q.delta)}">${pct(q.delta,2,true)}</span></button>`).join('')}`;
  const rows=Array.from(left.querySelectorAll('[data-quote]'));
  function select(i){
    $('#pub-chart',left).innerHTML=chart(quotes[i]);
    rows.forEach((el,n)=>el.setAttribute('aria-pressed',String(n===i)));
  }
  rows.forEach((el,i)=>el.onclick=()=>select(i));select(0);
}
export function openLogin(packet,enter){
  stop();
  const root=$('#sign-in'),info=packet.guest;
  $('#loading').hidden=true;root.hidden=false;
  root.innerHTML=`<header class="login-bar"><span class="brand"><img src="mark.svg" alt=""><span>Aegis <span class="wordmark">Research</span></span></span>
    <span class="login-mode">${icon('lock',15)}访客模式</span></header>
    <div class="login-body"><section class="pub-market" aria-label="访客行情"></section>
      <section class="login-panel"><div class="login-content">
        <h1>${info.local?'本地测试账号':'微信扫码登录'}</h1>
        <p class="login-tip">${info.local?'Web 和小程序预览共用一个模拟账户。':info.ready?'使用微信扫一扫，打开 Aegis Research 小程序。':'接入微信后，可用小程序确认电脑登录。'}</p>
        <div id="qr-area" aria-live="polite"></div>
        <p class="login-benefit">${info.local?'本机使用者可进入同一测试账号。请勿录入真实账户信息。测试数据单独保存在本机，不会同步到微信。':'登录后同步自选、持仓、交易记录和量化策略。每位用户可领取一次 <b>1,000 美元</b>模拟资金。'}</p>
      </div></section></div>
    <footer class="login-foot"><span>行情快照仅供研究，非实时报价</span><span>模拟交易不涉及真实资金</span></footer>`;
  market(root,info.quotes||[]);
  const area=$('#qr-area');
  function prompt(title,detail,button,run,symbol='qr'){
    stop();
    area.innerHTML=`<div class="login-state">${icon(symbol,38)}<b>${esc(title)}</b><p>${esc(detail)}</p></div>
      <button type="button" class="btn login-action" id="qr-refresh">${icon('refresh',16)}${esc(button)}</button>`;
    $('#qr-refresh').onclick=run;
  }
  async function start(){
    stop();const epoch=version;
    area.innerHTML=`<div class="login-state">${icon('qr',38)}<b>正在获取微信登录码…</b></div>`;
    try{
      const {qr}=await rpc('authStart');
      if(epoch!==version)return;
      const until=Date.now()+qr.ttl*1000;
      area.innerHTML=`<div class="qr-wrap"><img alt="微信小程序登录码" width="196" height="196" id="wx-qr"></div>
        <div class="qr-detail">核对码 <strong>${esc(qr.display)}</strong></div>
        <p id="qr-message">请用微信扫码</p><div class="qr-time"><span id="qr-left"></span><button id="qr-refresh">${icon('refresh',14)}刷新登录码</button></div>`;
      $('#wx-qr').src=qr.image;
      $('#qr-refresh').onclick=start;
      function count(){
        const left=Math.max(0,Math.ceil((until-Date.now())/1000));
        if($('#qr-left'))$('#qr-left').textContent=left?left+' 秒后失效':'核对中…';
      }
      count();tick=setInterval(count,1000);
      const poll=async()=>{
        if(epoch!==version)return;
        try{
          const data=await rpc('authPoll');
          if(epoch!==version)return;
          if(data.user){closeLogin();await enter(data);return;}
          const state=data.qr.state;
          if(['expired','denied'].includes(state)){
            prompt(state==='denied'?'已取消登录':'登录码已过期','刷新后请重新扫码。','重新获取登录码',start);
            return;
          }
          if(state==='scanned'){
            $('.qr-wrap').classList.add('scanned');
            $('#qr-message').textContent='已扫码，请在手机上核对并确认';
          }
          timer=setTimeout(poll,1400);
        }catch(e){if(epoch===version)prompt('无法确认登录',e.message,'重新获取登录码',start);}
      };
      timer=setTimeout(poll,1400);
    }catch(e){if(epoch===version)prompt('无法获取登录码',e.message,'重新获取登录码',start);}
  }
  if(info.local){
    area.className='preview-entry';
    area.innerHTML=`<div class="preview-wallet"><div>一次性模拟本金 <span>USD</span></div>
      <strong>$1,000<small>.00</small></strong>
      <p>股票与 ETF · 量化调仓 · 自动止盈止损</p></div>
      <button type="button" id="local-login" class="btn login-action">${icon('person',17)}本地测试登录</button>
      <p class="preview-message" role="status">${esc(packet.reason||'无需微信授权，首次登录后可领取模拟资金。')}</p>`;
    const btn=$('#local-login',area),message=$('.preview-message',area);
    btn.onclick=async()=>{
      if(btn.disabled)return;
      btn.disabled=true;message.textContent='正在打开模拟账户…';
      try{
        const data=await rpc('authLocal');
        if(!data.user?.local)throw Error('本地登录未生效，请检查启动模式。');
        await enter(data);
      }catch(error){
        btn.disabled=false;message.textContent=error.message;
      }
    };
  }else if(!info.ready){
    const local=['127.0.0.1','localhost','[::1]'].includes(location.hostname);
    prompt('微信登录待配置',local?'在电脑上运行 setup-wechat.cmd，配置小程序并重启服务后再检测。':info.reason,'重新检测',()=>rpc('bootstrap'),'lock');
  }else if(packet.reason){
    prompt(packet.reason,'继续使用请重新扫码。','获取微信登录码',start);
  }else start();
}
