/* Presentation model for native WXML rows. All rules and mutations use the shared workbench. */
const {pages,periods,policies,methods,cadences,comparisons,allInputs,jobNames,jobStates,sections,active,
 num,money,percent,sign,symList,vmGet,getName,fieldTitle,shapeDiff,previewList}=require('../../utils/workbench')
const a=(op,title,v='',tone='',disabled=false)=>({op,title,v,tone,disabled})
const buttons=(...items)=>({kind:'actions',items:items.filter(Boolean)})
const row=(title,value='',note='',tone='',op='',v='')=>({kind:'pair',title,value,note,tone,op,v})
const note=(value,tone='')=>({kind:'note',value,tone})
const card=(title,...rows)=>({title,rows:rows.flat().filter(Boolean)})
const metrics=(...items)=>({kind:'metrics',items})
const field=(key,title,value,placeholder='',type='text',scale=1)=>({kind:'field',key,title,value:String(value??''),placeholder,type,scale})
const pick=(key,title,value,options)=>({kind:'pick',key,title,value:getName(options,value)||'选择',options})
const toggle=(key,title,value)=>({kind:'toggle',key,title,value:!!value})
const seg=(op,items,on)=>({kind:'seg',items:items.map(([v,title])=>({op,title,v,tone:String(v)===String(on)?'selected':''}))})
const chart=(id,currency,title)=>({kind:'chart',id,currency,title})
const stamp=s=>String(s||'—').replace('T',' ').slice(0,19)
const utc=s=>new Date(s*1000).toISOString().slice(0,19).replace('T',' ')
const short=s=>String(s||'—').slice(0,9)
const side=s=>s==='buy'?'买入':'卖出'
const title=(key,list)=>getName(list,key)
const info=x=>x==null?'依据不足':typeof x==='number'?String(+x.toFixed(6)):String(x)
const status=x=>x.state==='open'||x.state==='partial'
const version=s=>s.version?'v'+s.version:'模板'
const C=()=>({blocks:[],actions:[],charts:{}})
const add=(c,...els)=>{c.blocks.push(...els.filter(Boolean))}
function positions(rows){return rows.length?rows.map(s=>row(s.symbol+' · '+s.qty+' 股',money(s.marketValue),'可卖 '+(s.availableQty??s.qty)+' · 均价 '+money(s.avg,4)+' · 持仓盈亏 '+money(s.pnl,4),sign(s.pnl))):note('暂无持仓。')}
function trades(rows){return rows.length?rows.map(f=>row(f.symbol+' · '+side(f.side)+' '+f.qty,money(f.price,4),
 stamp(f.quoteAt||f.day)+' · '+f.origin+' · 费用 '+money(f.fee,6)+' · 滑点 '+money(f.slip,6),
 f.side==='buy'?'pos':'neg','orderDetail',f.orderId)):note('暂无成交。')}
function pending(rows){
 return rows.length?rows.map(o=>[
  row(o.symbol+' · '+side(o.side)+' '+o.qty,o.status,(o.type==='limit'?o.limit+' '+o.currency:'市价')+' · 成交 '+o.filledQty+' / 剩余 '+o.remaining/1000,
    status(o)?'warm':'','orderDetail',o.orderId),
  status(o)&&buttons(a('orderDetail','详情',o.orderId),a('cancel','撤余量',o.orderId,'risk'))
 ]).flat().filter(Boolean):note('暂无委托。确认模拟下单后，可在这里撤销未成交部分。')
}
function candidates(rows,source){
 return rows?.length?rows.map((x,i)=>row(x.symbol+(x.rank?' · 第 '+x.rank+' 名':''),x.result,
  (x.weight?'目标 '+percent(x.weight)+' · ':'')+(x.reason||'')+(x.execution?' · '+x.execution:''),x.weight?'pos':'','candidate',source+':'+i)):note('本轮只有持仓检查，没有选股。')
}
function funds(m){
 const r=m.replay,d=m.d.account
 if(m.inReplay)return card('独立演练账户 · USD',metrics(['净值',money(r.nav)],['可用资金',money(r.availableUsdMicros/1e6,6)],
  ['冻结',money(r.reservedUsdMicros/1e6,6)],['累计费用',money(r.fees,6)]))
 if(!d.active)return card('美元模拟账户',note('每人一次，两个终端共用一个账户。'),buttons(a('claim','领取 $1,000','','primary')))
 return card('日常模拟账户 · USD',metrics(['总资产',money(d.equity)],['可用资金',money(d.available,4)],
  ['委托冻结',money(d.reserved,4)],['累计盈亏',money(d.profit),sign(d.profit)]))
}
function order(m,c){
 const q=m.quote,o=m.order,r=m.replay,p=m.position,buy=o.side==='buy',a1=m.d.account
 const frozen=(r.orders||[]).filter(x=>x.symbol===m.symbol).reduce((s,x)=>s+(x.frozenQty||0),0)
 const value=buy?money(m.inReplay?r.availableUsdMicros/1e6:a1.available,6):num(m.inReplay?Math.max(0,(p.qty||0)-frozen):p.availableQty||0,3)
 const px=o.type==='limit'?+o.limit:q.local,total=px*o.qty*q.rate*(o.type==='market'?(buy?1.0015:.9985):1)
 const valid=m.inReplay?r.active&&!r.readonly&&r.connected:a1.active
 add(c,card((m.inReplay?'演练委托':'模拟下单')+' · '+m.symbol,
  seg('way',[['buy','买入'],['sell','卖出']],o.side),seg('way',[['limit','限价 · DAY'],['market','市价']],o.type),
  row(buy?'可用美元':'可卖份额',value,'参考 '+num(q.local,4)+' '+(q.currency||'')+' · '+stamp(q.quoteAt||q.day)),
  o.type==='limit'&&field('order.limit','原币限价',o.limit,'输入价格','digit'),
  field('order.qty','股数 / 份额',o.qty,'最小 '+(q.step||1)/1000,'digit'),
  row(buy?'预计占用':'预计到账',total?money(total*(buy?1.0008:.9992),4):'—','费用 0.08% · 滑点 0.15%'),
  note(m.inReplay?'使用下一有效事件模拟成交。':o.type==='limit'?'需要有效的 OpenD 实时报价才能撮合。':'以预览中所示的报价来源模拟成交。')))
 c.actions=[a('close','返回'),a('previewOrder','预览'+(buy?'买入':'卖出'),'',buy?'buy':'sell',!valid||!q.price||!m.online)]
}
function board(m,c){
 const q=m.quote,s=m.stream,live=s.quotes?.[m.symbol],valid=s.valid?.[m.symbol]?.fresh
 const g=m.d.groups.find(x=>x.groupId===m.boardGroup)
 const rows=m.shown()
 add(c,card('',{kind:'quote',title:q.symbol,value:num(live?.last??q.local,q.market==='US'?2:3),
  caption:q.name,move:percent(live?.delta??q.move),tone:sign(live?.delta??q.move),star:m.d.favorites.includes(m.symbol)},
  note([q.market,q.currency,live?(valid?'OpenD 实时':'OpenD 参考')+' '+live.time:q.source+' '+(q.day||'待同步')].join(' · ')),
  seg('period',periods,m.period),{kind:'charts',grid:m.grid,items:m.bars.map((b,i)=>{
    const id='price'+i,realtime=!m.grid&&s.symbol===m.symbol&&s.connected&&m.period!=='1d'
    const points=m.period==='line'&&realtime?s.points:[]
    const bars=m.period!=='line'&&realtime&&s.bars?.length?s.bars:b.bars
    const onAir=points?.length||bars===s.bars
    const place=({'Asia/Shanghai':'上海','America/New_York':'纽约','Asia/Hong_Kong':'香港'})[b.zone]||''
    const source=(onAir?'富途 OpenD':b.source)+(m.period==='1d'?'':(' · '+place+(m.grid||onAir?'':' '+(b.day||''))))
    const local=onAir?bars:bars.map((x,k)=>b.localTimes?.[k]?[b.localTimes[k],...x.slice(1)]:x)
    c.charts[id]={kind:m.period==='line'?'line':'candles',market:m.instruments[b.symbol]?.market,rows:points?.length?points.map(x=>[x[0],x[1]]):local.map(x=>m.period==='line'?[x[0],x[4]]:x)}
    return {id,symbol:b.symbol,source,ready:!!c.charts[id].rows?.length}
   })},buttons(a('grid',m.grid?'单图':'四图同列'),a('sheet','价格提醒','alerts'),a('sheet','五档逐笔','book')),
   note((s.detail||'检查 OpenD')+(s.unsubscribed?.length?' · '+s.unsubscribed.length+' 只未覆盖':''),s.connected?'':'warm')),
   card('自选分组',pick('boardGroup','当前分组',m.boardGroup,[['all','全部证券'],['fav','我的星标'],['held','持仓'],['stock','美股个股'],['etf','ETF'],...m.d.groups.map(g=>[g.groupId,g.name])]),
    field('search','查找证券',m.search,'代码或名称'),
    buttons(a('editGroup','新建分组'),g&&a('editGroup','编辑分组',g.groupId),m.search&&a('find','验证美股代码')),
    rows.slice(0,45).map(z=>row(z.symbol+' · '+z.market,num(s.quotes?.[z.symbol]?.last??z.local,z.market==='US'?2:3),
      z.name+' · '+z.currency+' · '+percent(z.move),sign(z.move),'select',z.symbol)),rows.length>45&&note('显示前 45 只，可按代码或名称精确搜索。')))
 c.actions=[a('sheet','自选','selectSecurity'),a('tab','委托','orders'),a('sheet','模拟下单','trade','primary')]
}
function account(m,c){
 const x=m.d.account,o=m.auto,tab=m.historySection,f=m.eventFilter
 add(c,funds(m),card('自动交易 · '+(m.stopUnknown?'关闭未确认':o.enabled?'已授权':'已关闭'),
   row(o.title||'未选择',o.version?'v'+o.version:o.enabled?'模板':'',o.message,o.enabled?'pos':''),
   o.enabled&&row(getName(policies,o.policy),o.execution==='live'?o.minutes+' 分钟':o.interval+' 交易日',
      '授权代次 '+o.epoch+' · '+stamp(o.updated)+(o.retryAt?' · 重试 '+stamp(o.retryAt):'')),
   buttons(a('autoSettings','授权设置',o.strategyId||'etf'),o.enabled&&a('stop','关闭自动交易','','risk'))))
 const records=tab==='orders'?pending(m.orderRows):tab==='fills'?trades(m.orderRows):tab==='positions'?positions(x.positions):
  [row('已实现 / 未实现',money(x.realized,4)+' / '+money(x.unrealized,4)),row('账本差额',(m.d.pnl.differenceMicros??'—')+' 微美元'),
   ...(m.d.pnl.items||[]).map(t=>row(t.name,money(t.realized,6),'其中汇兑 '+(t.fxMissing?'依据不足':money(t.fx,6))+' · 费用 '+money(t.fees,6)+' · 滑点 '+money(t.slip,6))),
   note('按卖出执行来源归因。汇兑按卖出时汇率重估原币买入金额，已计入盈亏。成交价已含滑点。'),
   ...(x.curve||[]).slice(-30).reverse().map(t=>row(t[0]+' 净值',money(t[1],6)))]
 add(c,card('模拟账本',seg('orderSection',[['orders','委托'],['fills','成交'],['positions','持仓'],['pnl','收益归因']],tab),
  ['orders','fills'].includes(tab)&&buttons(a('sheet','按日期、证券、来源或订单号筛选','orderFilter')),records,
  (m.hasMore||(!m.hasFilter&&['orders','fills'].includes(tab)&&m.orderRows.length>=(tab==='orders'?40:30)))&&buttons(a('orderHistory','继续查看',m.hasFilter?'more':''))))
 c.actions=[a('tab','行情交易','board','primary'),a('tab','决策复盘','audit'),a('tab','独立演练','replay')]
}
function editor(m,c){
 const r=m.r,ed=m.edited,fields=Object.entries(m.schema.fields).map(([k,v])=>[k,v[0]])
 add(c,card('',seg('editorStep',[['filters','名单条件'],['settings','调仓风控'],['results','试算'],['versions','版本']],m.editorStep),
  row(m.name||'未命名',m.changed?'未保存':ed.latest?'v'+ed.latest:'新草稿','基于 '+getName(m.choices,r.template)+' · '+r.currency+' 信号','blue','sheet','recipes')))
 if(m.editorStep==='filters'){
  add(c,card('策略与名单',buttons(a('sheet','模板与我的策略','recipes'),a('editGroup','新建分组')),
    field('name','策略名称',m.name,'输入名称'),pick('binding','名单类型',m.binding,[['fixed','固定名单'],...m.d.groups.map(g=>[g.groupId,'跟随 · '+g.name])]),
    m.binding==='fixed'?{...field('fixed','证券代码',m.fixed,'逗号或空格分隔'),multiline:true}:buttons(a('freeze','转为固定名单',m.binding)),
    toggle('r.baseFilter','保留模板基础筛选',r.baseFilter)),
   card('附加条件',pick('logic','匹配规则',m.logic,[['all','全部满足'],['any','任一满足']]),
    !m.conditions.length&&note('可使用指标与数值或同单位指标比较。'),
    m.advanced?note('已保留多层条件组。'):buttons(a('addRule','＋ 添加条件','','blue'))))
  if(!m.advanced)m.conditions.forEach((x,i)=>{
   const k='conditions.'+i+'.',unit=m.schema.fields[x.field][1]
   add(c,card('条件 '+(i+1),pick(k+'field','指标',x.field,fields),pick(k+'op','比较',x.op,comparisons),
    pick(k+'kind','比较目标',x.kind,[['number','数值'],['ref','指标']]),
    x.kind==='ref'?pick(k+'ref','参考指标',x.ref,fields.filter(y=>m.schema.fields[y[0]][1]===unit)):field(k+'value','数值 · '+unit,x.value,'可含负号'),
    buttons(a('ruleUp','上移',i,'',i===0),a('ruleDown','下移',i,'',i===m.conditions.length-1),a('dropRule','删除',i,'risk'))))
  })
 }
 if(m.editorStep==='settings'){
  const params=allInputs.filter(([k])=>k!=='allocate.stocksBp'||r.template==='mixed').map(([k,label,unit,n])=>{
   const v=vmGet(r,k)
   return field('r.'+k,label+' · '+unit,v===''?'':v/n,'数值','digit',n)
  })
  add(c,card('排序与配仓',pick('r.rank.field','排序指标',r.rank.field,fields.filter(x=>m.schema.rank.includes(x[0]))),
    pick('r.rank.order','排序方向',r.rank.order,[['desc','从高到低'],['asc','从低到高']]),pick('r.allocate.method','配仓方式',r.allocate.method,methods),
    params.slice(0,r.template==='mixed'?4:3)),
   card('保护与调仓',params.slice(r.template==='mixed'?4:3),pick('r.schedule.execution','执行方式',r.schedule.execution,[['close','收盘'],['live','盘中 OpenD']]),
    pick('r.schedule.interval','收盘周期',r.schedule.interval,[1,5,20].map(x=>[x,x+' 交易日'])),
    pick('r.schedule.minutes','盘中周期',r.schedule.minutes,[5,15,30].map(x=>[x,x+' 分钟']))))
 }
 if(m.editorStep==='results'){
  const p=m.trial
  add(c,p?card('试算结果 · 不写入账户',metrics(['候选 / 入选',p.candidates.length+' / '+p.targets.length],['现金权重',percent(p.cashWeight)],['预估费用',money(p.fees,4)],['预估滑点',money(p.slip,4)]),
   p.notes.length&&note(p.notes.join(' · ')),buttons(a('testDraft','以当前条件回测')),candidates(p.candidates,'trial')):card('等待试算',note('使用最新可用行情评估完整名单。')))
 }
 if(m.editorStep==='versions'){
  add(c,card('版本管理',row('草稿修订',ed.revision||'尚未保存'),buttons(a('copy','另存草稿'),a('publish','发布版本','','primary')),
    ed.latest&&pick('compareBase','比较基准',m.compareBase,Array.from({length:ed.latest},(_,i)=>[ed.latest-i,'v'+(ed.latest-i)])),
    ed.latest&&buttons(a('compare','与当前比较'),a('historyVersion','以此版本另建',m.compareBase)),
    note('保存草稿与发布版本均不会改变当前自动授权。'),
    buttons(a('autoSettings',ed.latest?'授权已发布版本 v'+ed.latest:'管理自动交易',ed.latest?ed.strategyId:m.auto.strategyId||r.template,'primary')),
    m.auto.enabled&&buttons(a('stop','关闭自动交易','','risk'))))
 }
 c.actions=[a('save','保存草稿'),a('preview','试算候选','','primary'),a('editorStep','版本与启用','versions')]
}
const when=x=>typeof x==='number'&&x?utc(x):stamp(x)
function jobs(m,c){
 const j=m.job
 if(j)add(c,card(jobNames[j.type]+' · '+jobStates[j.status],
  {kind:'progress',progress:j.progress},note(j.message+(j.count?' · '+j.count+' 条':''),j.status==='failed'?'neg':''),
  j.coverage&&note(j.coverage.start+' 至 '+j.coverage.end+' · '+j.coverage.count+' 条'),
  (j.errors||[]).map(e=>note(e.symbol+' · '+e.message,'warm')),
  active(j)?buttons(a('jobCancel','取消任务',j.jobId,'risk')):['failed','cancelled'].includes(j.status)?
    buttons(a('jobRetry','重试',j.jobId),a('tab','查看行情数据','data')):j.type==='researchStart'&&buttons(a('job','打开报告',j.jobId,'blue'))))
 if(m.jobs.length)add(c,card('近期任务',m.jobs.slice(0,15).map(z=>row(jobNames[z.type]+' · '+(z.period||'数据'),jobStates[z.status],
  utc(z.created)+' UTC',z.status==='failed'?'neg':'','job',z.jobId))))
}
function research(m,c){
 const p=m.test,minute=p.period==='1m',r=m.report
 const scopes=[['all','四个模板比较'],['us','美股三模板比较'],['current','工坊当前条件'],['simple','示例 · 两组等权'],...m.historyChoices,...m.choices]
 add(c,card('研究条件 · 资金独立',
   seg('resolution',[['1d','日线全面回测'],['1m','连续分钟']],p.period),
   buttons(a('testExample','日线共同区间','daily'),a('testExample','真实分钟样本','minute')),
   pick('test.scope','策略选择',p.scope,scopes),p.scope==='simple'&&note('两组等权示例关闭基础趋势筛选，保留风控。','warm'),
   !minute&&!!m.d.ranges.missingDaily?.length&&row('跨市场模板','填入补数清单','尚缺 '+m.d.ranges.missingDaily.length+' 项日线或汇率，可先运行美股三模板。','warm','dailySetup'),
   {...field('test.symbols','指定名单',p.symbols,minute?'必填，多只用逗号分隔':'留空使用策略名单'),multiline:true},
   minute?toggle('test.sample','使用已核实的公共样本',p.sample):seg('testRange',[[1,'近 1 年'],[3,'近 3 年'],[5,'近 5 年']],''),
   field('test.start','开始日',p.start,'YYYY-MM-DD'),field('test.end','结束日',p.end,'YYYY-MM-DD'),
   field('test.capital','本金 USD',p.capital,'1000','digit'),field('test.benchmark','基准',p.benchmark,'SPY'),
   minute?pick('test.minutes','盘中检查',p.minutes,[5,15,30].map(x=>[x,x+' 分钟'])):pick('test.cadence','调仓周期',p.cadence,cadences),
   field('test.participation','参与率上限 %',p.participation,'1','digit'),note('费率 0.08% · 单边滑点 0.15% · 最早按下一有效开盘价执行')))
 if(r){
  const z=r.results[m.reportIndex],v=z.metrics,sec=m.reportSection,mins=r.period==='1m'
  const series=mins&&z.intraday?.length?z.intraday:z.curve
  c.charts.labNav={kind:'nav',rows:series.map(b=>[b.day,b.nav/(r.capital||z.curve[0].nav),-b.drawdown])}
  add(c,card('策略对比 · '+r.count+' 根'+(mins?'分钟':'日线'),
    note(r.start+' 至 '+r.end+' · 当前名单回看历史'),
    r.results.map((x,i)=>row(x.name+(x.version?' v'+x.version:'')+(x.comparable?'':' · 受限'),percent(x.metrics.totalReturn),
      '期末 '+money(x.metrics.final)+' · 最大回撤 '+percent(-x.metrics.maxDrawdown)+' · 成交 '+x.metrics.trades+' 笔',
      i===m.reportIndex?'blue':sign(x.metrics.totalReturn),'reportIndex',i)),buttons(a('sheet','查看数据版本','manifest'),mins&&a('playHistory','回放本段','','primary'))),
   card(z.name+' · 净值与回撤',chart('labNav','USD','组合净值 · 归一化'),metrics(['年化收益',percent(v.annual)],['基准 '+r.benchmark,percent(v.benchmark)],
    ['换手',percent(v.turnover)],['风控',v.riskEvents+' 次'],['费用',money(v.fees,4)],['滑点',money(v.slip,4)]),
    note('年化按 365.25 日复利，短区间外推波动大。换手按成交额合计除以平均净值。'),
    {kind:'months',items:v.monthly.map(t=>({title:t.month,value:percent(t.change),tone:sign(t.change)}))},
    r.limitations.map(x=>note(x,'warm'))))
  const detail=m.lines.map(t=>{
   if(sec==='trades')return row(t.symbol+' · '+side(t.side)+' '+t.qty,money(t.price,5),when(t.time)+' · '+t.why+' · 费 '+money(t.fee,5)+' · 滑点 '+money(t.slip,5),t.side==='buy'?'pos':'neg',mins?'playHistory':'',t.day)
   if(sec==='orders')return row(t.symbol+' · '+side(t.side)+' '+t.qty,t.state,'信号 '+t.signalDay+' · 最早成交 '+t.day+' · 已成交 '+t.filled+' · '+t.orderId)
   if(sec==='risks')return row(t.day+' · '+(t.symbol||'组合'),t.reason,'保护线 '+num(t.stop,4),'warm',mins?'playHistory':'',t.day)
   if(sec==='decisions')return row(t.day+' · '+(t.kind==='rotation'?'调仓':'保护'),t.count+' 只候选','名单 '+short(t.poolId)+' · 净值 '+money(t.nav),'',t.count?'reportDetails':'',t.id)
   return row(utc(t.ts),money(t.nav,4),'回撤 '+percent(-t.drawdown)+' · 现金 '+money(t.cash)+' · 基准 '+money(t.benchmark))
  })
  add(c,card('回测明细',seg('reportSection',sections.filter(s=>s[0]!=='intraday'||mins),sec),detail.length?detail:note('这段区间暂无对应记录。'),m.reportNext&&buttons(a('reportMore','更多记录'))))
 }
 jobs(m,c)
 c.actions=[a('researchCheck','检查覆盖'),a('researchStart','运行回测','','primary',!!active(m.job))]
}
function round(m,c){
 const d=m.selectedRound,r=d.decision
 add(c,card(r.day+' · '+(r.trigger||r.kind),row(r.source||r.strategy,version(r),'名单 '+(r.pool?.poolId||'—')+' · 决策 '+r.id),
  metrics(['候选 / 入选',r.count+' / '+r.selected],['关联委托',d.orders.length],['交易前',money(r.cashBefore)],['交易后',money(r.cashAfter)]),
  note((r.notes||[]).join(' · ')||'点选标的查看当时的条件与行情。'),candidates(m.roundRows,'audit'),m.roundNext&&buttons(a('roundMore','更多候选'))),
  card('关联委托',pending(d.orders)))
 c.actions=[a(m.inReplay?'close':'auditBack','返回列表')]
}
function audit(m,c){
 if(m.selectedRound)return round(m,c)
 const f=m.auditFilter
 add(c,card('查询全部决策',field('auditFilter.day','日期',f.day,'YYYY-MM-DD'),field('auditFilter.symbol','证券代码',f.symbol,'全部证券'),
   pick('auditFilter.strategyId','策略',f.strategyId,[['','所有策略'],...m.choices]),field('auditFilter.version','版本号',f.version,'所有版本','number'),
   field('auditFilter.result','结果',f.result,'如入选'),field('auditFilter.decisionId','决策编号',f.decisionId,'完整编号或留空')),
  card(m.auditCandidate?'候选记录':'检查记录',m.auditRows.length?m.auditRows.map(x=>m.auditCandidate?
    row(x.symbol+' · '+x.day,x.result,(x.reason||'')+' · '+(x.execution||'当时未记录')+' · '+short(x.decisionId),'','round',x.decisionId):
    row(x.day+' · '+(x.trigger||x.kind),x.count+' 选 '+x.selected,(x.source||x.strategy)+' · '+version(x)+' · '+short(x.pool?.poolId),'','round',x.id)):
    note('还没有相符的记录。每轮模拟调仓都会保留完整候选。'),m.auditNext&&buttons(a('audit','继续查看','more'))))
 c.actions=[a('tab','查看委托','orders'),a('audit','查询','','primary')]
}
function dataPage(m,c){
 const s=m.syncSpec,x=m.d.sample
 add(c,card('真实历史样本',x.ready?row('已校验',x.start+' 至 '+x.end,x.symbols.join(' / ')+' · '+x.sources.join(' / '),'pos'):note(x.message),
    x.ready?buttons(a('tab','历史回测','test'),a('tab','进入演练','replay')):buttons(a('samplePrepare','准备真实样本','','primary'))),
   card('增量更新',{...field('syncSpec.symbols','证券与汇率',s.symbols,'逗号分隔'),multiline:true},
    pick('syncSpec.source','数据源',s.source,[['free','免费 · 自动选择'],['yahoo','Yahoo Finance'],['sina','新浪财经'],['opend','富途 OpenD · 需权限']]),
    pick('syncSpec.period','数据周期',s.period,[['both','日线与分钟'],['1d','日线'],['1m','分钟']]),
    field('syncSpec.start','开始日',s.start,'YYYY-MM-DD'),field('syncSpec.end','结束日',s.end,'YYYY-MM-DD'),
    toggle('syncSpec.replace','允许切换来源并保留旧版本',s.replace)))
 jobs(m,c)
 add(c,card('个人行情归档',note('Web 端导入的 CSV 或 Parquet 验证后会同步到这里。'),
  m.archives.length?m.archives.map(x=>row(x.symbol+' · '+x.period,x.rows+' 条',x.provider+' · '+x.start+' 至 '+x.end+' · '+x.zone+' · 缺口 '+x.gaps+' · '+short(x.id),x.gaps?'warm':'')):note('暂无个人归档。')))
 c.actions=[a('sync','刷新'),a('marketSync','补齐历史数据','','primary',!!active(m.job))]
}
function scenes(m,c){
 const r=m.replay,s=m.replayInputs||m.d.sample
 if(m.replayInputs?.report){
  add(c,card('从报告回放',row(s.name,s.start+' 至 '+s.end,s.symbols.join(' / ')),
   note('沿用报告的策略、名单、行情版本和成交参与率。演练使用独立示例资金，自动交易默认关闭。'),
   buttons(a('start','从历史开盘开始','history','primary'))))
  return
 }
 add(c,card('新建演练 · 独立账户',pick('replayChoice','策略',m.replayChoice,m.choices),
   pick('scenario','内置场景',m.scenario,[['touch','触价分笔 · 断线与止损'],['drawdown','组合回撤 · 急跌清仓']]),
   note('初始资金 $1,000。挂 4 股 QQQ，限价 50 美元，推进一个事件可检查分笔成交和剩余冻结。'),
   buttons(a('start',r.active?'重开内置场景':'启动离线演练','builtin','primary'))),
  card('真实历史回放',note(s.ready||m.replayInputs?s.start+' 至 '+s.end+' · '+s.symbols.join(' / '):'需要先核验分钟历史。'),
   s.ready||m.replayInputs?buttons(a('start','从历史开盘开始','history','blue')):buttons(a('tab','准备样本','data')),
   note('两端共用场景与时钟。仅显示已发生的事件。休市间隔压缩为一分钟。重开会将上一场景归档为只读，不改变日常模拟账户。','warm')))
}
function replay(m,c){
 const r=m.replay
 if(!r.active)return scenes(m,c)
 const ro=r.readonly,playing=r.status==='playing',symbol=m.symbol
 c.charts.replay={kind:'line',rows:r.trails[symbol]||[]}
 add(c,card((r.source==='builtin'?'内置演练':'真实回放')+' · '+(ro?r.status==='ended'?'已结束':'已归档':playing?'播放中':'已暂停'),
  row(utc(r.clock)+' UTC',r.cursor+1+' / '+r.length,r.message,!r.connected?'neg':'warm'),
  !ro&&seg('speed',[1,5,20,60].map(x=>[x,x+'×']),r.speed),
  buttons(m.past&&a('current','回到当前'),a('sessions','历史记录'),a('sheet','重开场景','scenes'))),
  funds(m),card('回放行情',seg('select',r.symbols.map(s=>[s,s]),symbol),row(symbol,num(m.quote.local,4)+' '+(m.quote.currency||''),r.connected?'已连接':'事件流断开',r.connected?'':'neg'),
    chart('replay',m.quote.currency,'价格 · UTC')),
  card('演练委托',pending(r.orders)),card('演练风控',row(r.name,r.auto==='off'?'已关闭':r.auto==='protect'?'仅保护':'自动调仓'),
   !ro&&pick('replayPolicy','冲突处理',m.replayPolicy||r.policy,policies),
   !ro&&(r.auto==='off'?buttons(a('replayAuto','开启持仓保护','protect'),a('replayAuto','开启自动调仓','strategy','primary')):
    buttons(a('replayAuto','关闭演练自动交易','off','risk')))),
  card('持仓',positions(r.positions)),card('成交',trades(r.fills)),
  card('事件记录 · UTC',r.logs.length?r.logs.map(l=>row(utc(l.ts).slice(11)+' '+(l.symbol||''),'',l.reason)):note('推进一个事件后查看记录。')))
 c.actions=ro?[a('sheet','重新开始','scenes','primary')]:[a(playing?'pause':'play',playing?'暂停':'继续'),a('step','单步','1'),a('step','+20','20'),a('sheet','模拟下单','trade','primary')]
}

function overlay(m,c){
 const close=a('close','返回'),g=m.group,s=m.stream,f=m.eventFilter
 c.actions=[close]
 const submit=(op,title,tone='primary')=>{c.actions=[close,a(op,title,'',tone)]}
 switch(m.sheet){
 case 'trade':return order(m,c)
 case 'selectSecurity':
  add(c,card('选择证券',field('search','代码 / 名称',m.search,'搜索当前分组'),
    m.shown().slice(0,60).map(q=>row(q.symbol,num(q.local,3),q.name+' · '+q.market,'','select',q.symbol)),
    buttons(a('find','验证美股代码'))));break
 case 'group':
  add(c,card('混合自选分组',field('group.name','分组名称',g.name,'最多 40 字'),
    g.groupId&&buttons(a('sheet','删除分组','deleteGroup','risk'))),
   card('组内证券 · '+g.members.length,g.members.length?g.members.map((symbol,i)=>[
    row(symbol,m.instruments[symbol]?.name),buttons(a('groupUp','上移',i,'',i===0),a('groupDown','下移',i,'',i===g.members.length-1),a('groupRemove','移除',i,'risk'))]).flat():note('在下方点选股票或 ETF。')),
   card('添加证券',field('searchGroup','查找',m.searchGroup,'代码或名称'),
    m.members().map(q=>row(q.symbol,'＋ 加入',q.name+' · '+(q.kind==='stock'?'股票':'ETF')+' · '+q.currency,'blue','groupAdd',q.symbol))))
  submit('saveGroup','保存分组');break
 case 'deleteGroup':
  add(c,card('删除 '+g.name,note('跟随此分组的策略将暂停常规调仓，现有持仓继续接受保护。','warm')))
  submit('deleteGroup','确认删除','risk');break
 case 'alerts':
  add(c,card('价格提醒 · '+m.symbol,pick('alert.direction','触发方向',m.alert.direction,[['above','向上突破'],['below','向下跌破']]),
   field('alert.price','原币价格',m.alert.price,'输入触发价','digit'),buttons(a('alertSave','添加提醒','','primary')),
   note('看盘期间按有效 OpenD 报价检查。持续越线只提醒一次。')),
   card('已设提醒',m.d.alerts.length?m.d.alerts.map(x=>[row(x.symbol+' · '+(x.direction==='above'?'上穿':'下穿')+' '+x.price,x.count+' 次',when(x.last)),
    buttons(a('alertDelete','删除',x.id,'risk'))]).flat():note('暂无提醒。')));break
 case 'book':{
  const book=s.book||{},ticks=s.ticks||[],issues=s.issues||{}
  const ladder=(rows,ask)=>rows.slice(0,5).map((t,i)=>row((ask?'卖':'买')+(i+1)+' · '+num(t[0],3),num(t[1],0),'',ask?'neg':'pos'))
  const levels=ladder(book.asks||[],true).reverse().concat(ladder(book.bids||[],false))
  add(c,card('五档盘口 · '+m.symbol,levels.length?levels:note(issues.ORDER_BOOK||'暂无深度，请检查 OpenD 与行情权限。','warm'),
    note('富途 OpenD · '+when(book.askAt||book.bidAt))),
   card('逐笔成交',ticks.length?ticks.slice(0,50).map(x=>row(String(x[0]).slice(11,19)+' · '+num(x[1],3),num(x[2],0),x[3]==='BUY'?'主动买入':x[3]==='SELL'?'主动卖出':'中性',x[3]==='BUY'?'pos':x[3]==='SELL'?'neg':'')):
    note(issues.TICKER||'等待有权限的实时成交推送。','warm')))
  break
 }
 case 'recipes':
  add(c,card('从模板开始',m.schema.templates.map(t=>row(t.name,'使用',t.rules.currency+' · '+t.rules.pool.members.length+' 只','','template',t.rules.template))),
    card('我的策略',m.d.strategies.length?m.d.strategies.map(x=>row(x.name,x.latest?'v'+x.latest:'草稿','草稿修订 '+x.revision,'','edit',x.strategyId)):note('暂无自定义策略。')))
  break
 case 'diff':
  add(c,card('与 v'+m.compareBase+' 比较',m.diffs.length?m.diffs.map(x=>row(fieldTitle(x.field),'',shapeDiff(x.before)+' → '+shapeDiff(x.after))):note('当前编辑与所选版本一致。')));break
 case 'conflict':{
  const local=m.ruleSet()
  add(c,card('另一端已保存新版',row('本端修改',m.name+' · 修订 '+m.edited.revision),
   row('服务端草稿',m.conflict.name+' · 修订 '+m.conflict.revision),
   Object.keys(local).filter(k=>JSON.stringify(local[k])!==JSON.stringify(m.conflict.rules[k])).map(k=>row(fieldTitle(k),'','本端 '+shapeDiff(local[k])+' / 另一端 '+shapeDiff(m.conflict.rules[k]))),
   note('修改仍保留在本端。重新载入将覆盖本端编辑。','warm')))
  c.actions=[close,a('reloadDraft','重新载入'),a('copy','另存本端草稿','','primary')];break
 }
 case 'manifest':{
  const r=m.report
  add(c,card('数据版本与假设',row('成交参与率',percent(r.cost.participationBp/1e4),'数据版本 '+r.versions),
    r.manifest.map(x=>row(x.symbol+' · '+x.period,x.rows+' 条',x.provider+' · '+x.start+' 至 '+x.end+' · '+short(x.digest)))))
  break
 }
 case 'candidate':{
  const x=m.detail
  add(c,card(x.symbol+' · '+x.result,note(x.reason),row('行情日',x.day||'当时未记录',x.source||'当时未记录'),
    row('价格',num(x.price,5)+' '+(x.currency||'')),row('排名变化',(x.rawRank||'未评估')+' → '+(x.rank||'未评估')),
    row('原始 / 调整后得分',num(x.score,5)+' / '+num(x.adjusted,5)),row('同源比较',x.groupCheck||'当时未记录'),
    x.signalClose!=null&&row('信号收盘价',num(x.signalClose,6)+' '+x.signalCurrency),
    x.livePrice!=null&&row('盘中实测',money(x.livePrice,6),when(x.liveAt)),
    x.available!=null&&row('可用现金',money(x.available,6),'原持仓 '+num(x.heldQty,3)+' 股 / 份'),
    x.execution&&row('执行结果',x.execution),
    (x.orders||[]).map(o=>row('委托 '+short(o.orderId),o.status,'成交 '+num(o.filled,3)+' 股 / 份','','orderDetail',o.orderId))),
   card('条件明细',x.facts?.length?x.facts.map(t=>row(t.label||t.ruleId,t.status||'—',info(t.observed)+' '+getName(comparisons,t.op)+' '+info(t.threshold))):note('无更多条件明细。')))
  c.actions=[a('priorSheet','返回')];break
 }
 case 'reportCandidates':
  add(c,card('当轮全部候选',candidates(m.reportCandidates,'report'),m.reportCandidateNext&&buttons(a('candidateMore','更多候选'))));break
 case 'orderFilter':
  add(c,card('委托与成交筛选',field('eventFilter.day','交易日',f.day,'YYYY-MM-DD'),field('eventFilter.symbol','证券',f.symbol,'代码'),
   pick('eventFilter.source','来源',f.source,[['','全部来源'],['manual','手动'],['auto','量化']]),field('eventFilter.orderId','订单号',f.orderId,'完整订单号')))
  c.actions=[close,a('clearFilter','清空条件'),a('applyFilter','查询','','primary')];break
 case 'order':{
  const p=m.confirmation
  if(!p)break
  add(c,card((m.inReplay?'确认演练':'确认模拟')+' · '+side(p.side)+' '+p.symbol,
   row(p.name,p.type==='limit'?'限价 · DAY':'市价'),row('委托数量',num(p.qty,3)+' 股 / 份'),
   row('原币参考价',num(p.reference,6)+' '+p.currency),row('委托价格',p.limit?p.limit+' '+p.currency:'市价'),
   row('折算率',num(p.rate,7)+' USD'),row('美元参考价',money(p.usd,6)),
   row('预计费用',money(p.estimateFee,6)),row(p.side==='buy'?'预计占用':'预计冻结份额',p.side==='buy'?money(p.expectedHold,6):num(p.expectedUnits,3),'','warm'),
   p.type==='limit'&&row('有效交易日',p.day,p.market+' 当地收市前'),
   row('行情来源',p.source,when(p.quoteTime)),note((p.warning||'')+(m.inReplay?' 仅在下一有效事件撮合。':m.auto.enabled?' 已授权自动交易 · '+getName(policies,m.auto.policy):''),'warm')))
  c.actions=[a('sheet','修改委托','trade'),a('submitOrder','确认'+(m.inReplay?'演练':'模拟')+side(p.side),'',p.side,!m.online)];break
 }
 case 'orderDetail':{
  const o=m.orderDetail
  if(!o){add(c,card('委托详情',note('委托记录不存在。')));break}
  add(c,card('委托详情 · '+o.symbol,row('订单号',o.orderId),row('当前状态',o.status,o.reason),row('来源',o.origin),
   row('委托 / 已成交',num(o.qty,3)+' / '+num(o.filledQty,3)),row('决策编号',o.decisionId||'手动委托'),
   (o.events||[]).map(t=>row(when(t.time),t.reason,'成交 '+num(t.filled,3)+' · 冻结 '+money((t.reserved||0)/1e6,6)))))
  for(const f of o.fills||[])add(c,card('分笔成交 · '+when(f.time),
   row('执行来源',f.automatic?'自动交易':'手动交易',(f.origin||'当时未记录')+(f.strategyVersion?' · v'+f.strategyVersion:'')),
   row('行情依据',f.quoteSource||'当时未记录',when(f.quoteAt||f.day)),
   row('原币参考价',num(f.raw,6)+' '+f.currency,'折算率 '+num(f.rate,9)+' · 美元参考价 '+money(f.reference,6)),
   row('含滑点成交价',money(f.price,6),num(f.qty,3)+' 股 / 份 · 费用 '+money(f.fee,6)),
   row('现金变动',money(f.delta,6),'余额 '+money(f.cash,6)),
   f.side==='sell'&&row('建仓来源',(f.entrySources||[]).join('、')||'当时未记录'),
   f.side==='sell'&&row('已实现盈亏',money(f.realized,6),'结转成本 '+money(f.basis,6)+' · 其中汇兑 '+(f.fx==null?'依据不足':money(f.fx,6)))))
  if(o.decisionId)c.actions.push(a(m.inReplay?'round':'openRound','对应决策',o.decisionId,'primary'))
  if(status(o))c.actions.push(a('cancel','撤余量',o.orderId,'risk'))
  break
 }
 case 'autoSettings':
  add(c,card('日常账户 · 自动交易',row('当前授权',m.auto.enabled?m.auto.title+' · '+getName(policies,m.auto.policy):'已关闭'),
    pick('grantId','策略版本',m.grantId,m.choices),pick('policy','冲突处理',m.policy,policies),
    note('风控优先仅在强退时撤冲突余单。手动优先保留手动挂单，可能无法全部退出。量化完全接管可以撤销冲突余量。'),
    note('授权覆盖全部现金与手动持仓。启用后无需逐笔确认。可在策略工坊设置版本和频率。','warm')))
  submit('previewGrant','预览授权影响');break
 case 'grant':{
  const p=m.grant,t=p.schedule
  add(c,card('确认自动交易授权',row('策略',p.name+' · '+version(p)),
   row('范围','全部现金与 '+p.positions+' 只持仓'),row(p.pool.type==='fixed'?'固定名单':'跟随 · '+p.pool.name,p.valid+' / '+p.pool.members.length+' 只适用'),
   row('接管方式',p.policyName),row('检查频率',t.execution==='live'?'OpenD · '+t.minutes+' 分钟':'收盘 · '+t.interval+' 交易日'),
   row('可用资金',money(p.funds.availableUsdMicros/1e6,4)),row('可能释放',money(p.potentialReleaseMicros/1e6,4)),
   p.conflicts.map(o=>row(o.symbol+' · '+side(o.side),o.remaining+' 股','冻结 '+money(o.reservedUsdMicros/1e6,4))),
   note(p.warning+' 启用后自动模拟下单，切换本身不额外调仓。','warm'),
   note(t.execution==='live'?'需要有效 OpenD 权限与报价。断线暂停对应证券。':'收盘后检查，请保持本地服务运行。')))
  submit('applyGrant','确认启用自动交易');break
 }
 case 'round':return round(m,c)
 case 'scenes':case 'startHistory':return scenes(m,c)
 case 'sessions':
  add(c,card('演练历史',m.sessions.map(x=>row(when(x.created),x.source==='builtin'?'内置':'历史',(x.cursor+1)+' / '+x.length+' · '+short(x.sessionId),'','past',x.sessionId))));break
 }
}
function render(m){
 const c=C()
 if(!m.ready)return c
 if(m.sheet)overlay(m,c)
 else ({board,orders:account,editor,test:research,audit,replay,data:dataPage})[m.tab](m,c)
 return c
}
module.exports={render}
