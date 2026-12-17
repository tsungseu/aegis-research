// Streamlit 自定义组件消息协议。仅接受同源父窗口发来的 render。
const origin = window.location.origin;
const queue = [];
let active = null, onBoot = null, binding='';
const send = (type, extra={}) => parent.postMessage({isStreamlitMessage:true, type:'streamlit:'+type, ...extra}, origin);

function flush(){
  if(active || !queue.length) return;
  active=queue.shift();
  send('setComponentValue', {value:active.message, dataType:'json'});
  const request=active;
  active.timer=setTimeout(()=>{
    if(active!==request) return;
    request.reject(Error('服务未响应，请检查本地进程后刷新页面。'));
    active=null; flush();
  },60000);
}
let seq=0;
export function rpc(action, args={}){
  return new Promise((resolve,reject)=>{
    queue.push({message:{id:Date.now().toString(36)+'-'+(++seq),action,args,binding}, resolve,reject});
    flush();
  });
}
export function connect(boot){
  onBoot=boot;
  window.addEventListener('message',ev=>{
    if(ev.origin!==origin || ev.source!==parent || ev.data?.type!=='streamlit:render')return;
    const p=ev.data.args?.packet;
    if(!p)return;
    if(p.binding)binding=p.binding;
    if(p.guest){
      binding='';
      if(active){clearTimeout(active.timer);active.resolve(p);active=null;}
      while(queue.length)queue.shift().reject(Error('请重新登录'));
      onBoot(p);return;
    }
    if(p.id==='boot'){ onBoot(p); return; }
    if(active && p.id===active.message.id){
      clearTimeout(active.timer);
      if(p.error)active.reject(Error(p.error));else active.resolve(p);
      active=null;
      setTimeout(flush,0);
    }else if(!document.querySelector('#desk:not([hidden])') && !active){
      rpc('bootstrap').then(onBoot).catch(e=>onBoot({error:e.message}));
    }
  });
  send('componentReady',{apiVersion:1});
  send('setFrameHeight',{height:Math.max(320,window.innerHeight)});
}

