window.AegisApp={"pages":["pages/watch/index","pages/market/index","pages/portfolio/index","pages/research/index","pages/settings/index","pages/quote/index","pages/groups/index","pages/analysis/index","pages/paper/index"],"window":{"navigationBarTitleText":"Aegis Research","navigationStyle":"custom","navigationBarTextStyle":"white","navigationBarBackgroundColor":"#131722","backgroundColor":"#131722","backgroundTextStyle":"dark"},"tabBar":{"color":"#929AAA","selectedColor":"#FF963B","backgroundColor":"#1B1F2A","borderStyle":"black","list":[{"pagePath":"pages/watch/index","text":"自选","iconPath":"assets/watch.png","selectedIconPath":"assets/watch-on.png"},{"pagePath":"pages/market/index","text":"市场","iconPath":"assets/market.png","selectedIconPath":"assets/market-on.png"},{"pagePath":"pages/portfolio/index","text":"组合","iconPath":"assets/portfolio.png","selectedIconPath":"assets/portfolio-on.png"},{"pagePath":"pages/research/index","text":"研究","iconPath":"assets/research.png","selectedIconPath":"assets/research-on.png"},{"pagePath":"pages/settings/index","text":"我的","iconPath":"assets/settings.png","selectedIconPath":"assets/settings-on.png"}]},"sitemapLocation":"sitemap.json","networkTimeout":{"request":28000,"connectSocket":8000},"style":"v2"};
window.AegisCss={"app":"page{background:#131722;color:#d1d4dc;font:28rpx/1.4 -apple-system,BlinkMacSystemFont,\"Segoe UI\",\"PingFang SC\",\"Microsoft YaHei\",sans-serif;font-variant-numeric:tabular-nums}\nview,text,image,input,scroll-view,canvas,button,picker{box-sizing:border-box}\n.root{min-height:100vh;background:#131722;--up:#12b99a;--down:#ff5965;--ubg:#089981;--dbg:#f23645;--upfill:rgba(8,153,129,.16);--dnfill:rgba(242,54,69,.16)}\n.root.red{--up:#ff5965;--down:#12b99a;--ubg:#f23645;--dbg:#089981;--upfill:rgba(242,54,69,.16);--dnfill:rgba(8,153,129,.16)}\n.rise{color:var(--up)}.fall{color:var(--down)}.flat{color:#a5adbb}.warn{color:#ffac50}.link{color:#749cff}.amber{color:#ff963b}.ink{color:#eff3fb}\n.row,.between,.center,.tool,.top,.pill,.bubble,.ticker,.toggle,.act,.ghost,.chead,.chip,.bar,.option,.tabs{display:flex;align-items:center}\n.between,.chead,.option{justify-content:space-between}.center,.tool,.act,.ghost,.bubble,.chip,.pill{justify-content:center}\n.grow{flex:1;min-width:0}.clip{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}.right{text-align:right}.bold{font-weight:600}.small{font-size:24rpx}.muted{color:#929bad}.tiny{font-size:21rpx}.num{font-family:\"DIN Alternate\",\"Segoe UI\",Arial,sans-serif;font-variant-numeric:tabular-nums;font-weight:550}\n.top{position:sticky;top:0;z-index:18;width:100%;background:#1e222d;padding:0 28rpx 10px;align-items:flex-start}\n.bar{flex:1;min-width:0}.h1{font-weight:650;line-height:1.12;font-size:41rpx;color:#f5f6fc}\n.tool{width:68rpx;height:64rpx;flex-shrink:0;border-radius:8rpx}.icon{width:42rpx;height:42rpx;flex:none}.smicon{width:31rpx;height:31rpx;flex:none}\n.tap:active,.tool:active,.option:active,.ghost:active{background:#2b3242}.chip{height:39rpx;padding:0 12rpx;font-size:21rpx;border-radius:5rpx;background:#303747;color:#bbc4d6;white-space:nowrap}\n.panel{background:#1e222d}.band{height:14rpx;background:#131722}.hair{border-bottom:1rpx solid #2a2e39}.pad{padding:25rpx 29rpx}.gap{gap:12rpx}.gap2{gap:22rpx}.section{margin-top:14rpx;background:#1e222d}\n.chead{padding:26rpx 28rpx 20rpx;color:#eff2f9;font-size:32rpx;font-weight:600}.chead .small{font-weight:400}\n.tabs{white-space:nowrap;height:80rpx;gap:38rpx;padding:0 28rpx;font-size:27rpx;background:#1e222d;color:#a2aabd}\n.tabs .tab{position:relative;height:100%;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;white-space:nowrap}\n.tab.sel{font-weight:600;color:#f7f8fb}.tab.sel:after{position:absolute;bottom:0;left:calc(50% - 17rpx);width:34rpx;height:6rpx;border-radius:4rpx;background:#ff963b;content:\"\"}\n.scrollbar{white-space:nowrap;overflow:hidden;width:100%;background:#1e222d}.scrollbar .tabs{display:inline-flex;min-width:100%}\n.seg{padding:4rpx;display:flex;align-items:center;border-radius:10rpx;background:#151924;color:#99a3b7;font-size:24rpx}\n.seg .part{flex:1;text-align:center;padding:10rpx 19rpx;border-radius:7rpx;white-space:nowrap}.seg .sel{background:#323a49;color:#f4f5f8;font-weight:550}\n.act,.ghost{height:80rpx;border-radius:10rpx;padding:0 30rpx;font-size:28rpx;font-weight:550;white-space:nowrap}\n.act{background:#2962ff;color:#fff}.act:active{background:#204dcc}.ghost{border:1rpx solid #414b60;background:#242936;color:#dbe0ec}\n.compact{height:56rpx;padding:0 20rpx;font-size:24rpx;border-radius:8rpx}.disabled{opacity:.48}.dot{width:12rpx;height:12rpx;border-radius:50%;background:#e39e4b;display:inline-block;flex:none}\n.dot.ok{background:#0cb292}.dot.off{background:#7e8799}\n.pill{height:38rpx;background:#292f3e;border:1rpx solid #353c4c;border-radius:7rpx;padding:0 12rpx;gap:9rpx;font-size:21rpx;color:#b2bccc;white-space:nowrap}\n.ticker{gap:7rpx;font-size:22rpx;color:#8790a5;line-height:1.15;white-space:nowrap;margin-top:7rpx}.flag{display:inline-flex;align-items:center;justify-content:center;font-size:18rpx;line-height:24rpx;min-width:25rpx;padding:0 3rpx;background:#424e68;color:#e8edf7;border-radius:4rpx}\n.flag.US{color:#c5d7ff;background:#354f7a}.flag.HK{color:#ffca87;background:#704326}.flag.CN{color:#ffc4c9;background:#76323c}.flag.JP,.flag.KR{color:#e1d0fd;background:#574081}\n.spark{width:118rpx;height:45rpx;position:relative;flex:none;overflow:hidden}.spark .line{position:absolute;display:block;height:2.2rpx;background:currentColor;transform-origin:0 50%}\n.spark .base{position:absolute;top:50%;width:100%;border-top:1rpx dashed #394052}\n.option{padding:24rpx 28rpx;min-height:94rpx;border-bottom:1rpx solid #2a2e39;gap:14rpx}\n.label{font-size:24rpx;color:#9ba5b7}.field{min-height:78rpx;color:#e6eaf4;padding:10rpx 18rpx;border:1rpx solid #343d4e;background:#161b26;border-radius:9rpx;font-size:27rpx;width:100%}\n.placeholder{color:#727f96}.hint{font-size:23rpx;line-height:1.65;color:#929daf}.empty{text-align:center;padding:54rpx 32rpx;font-size:26rpx;color:#9da8bb;line-height:1.6}.empty .act,.empty .ghost{display:inline-flex;margin-top:22rpx}.empty .strong{font-size:31rpx;color:#d5dbe8;font-weight:550;margin-bottom:10rpx}\n.footspace{height:44rpx;height:calc(44rpx + env(safe-area-inset-bottom))}.sticky-actions{display:flex;align-items:center;gap:17rpx;position:fixed;bottom:0;left:0;right:0;padding:16rpx 26rpx calc(16rpx + env(safe-area-inset-bottom));background:#1d222d;border-top:1rpx solid #323949;z-index:15}\n.caption{font-size:22rpx;color:#8a96aa;line-height:1.6;padding:20rpx 28rpx}.check{width:36rpx;height:36rpx;border-radius:50%;border:2rpx solid #556077;display:flex;align-items:center;justify-content:center;flex:none}.checked{border-color:#2962ff;background:#2962ff}\n.closebtn{margin-left:-17rpx}.end{padding-bottom:calc(140rpx + env(safe-area-inset-bottom))}\n.numlarge{font-size:52rpx;letter-spacing:-1rpx;line-height:1.16}.loud{font-size:31rpx;font-weight:550}.h2{font-size:30rpx;color:#eef1f8;font-weight:550}\n.warning{font-size:24rpx;color:#f3b275;background:#382d29;border-bottom:1rpx solid #534037;line-height:1.55;padding:15rpx 28rpx}\n","pages/analysis/index":".graph{display:block;width:100%;height:395rpx;background:#181d28}.keys{padding:14rpx 25rpx 0;flex-wrap:wrap}.key{width:33.33%;padding:15rpx 2rpx;gap:7rpx;font-size:22rpx}.key .num{font-weight:400;font-size:21rpx}.key.disabled{text-decoration:line-through}.bands{padding:18rpx 16rpx;text-align:center}.bandcell{font-size:22rpx;line-height:1.9}.bandcell .num{font-size:23rpx;word-wrap:break-word}.chead .part{font-size:22rpx;padding:10rpx 15rpx}.hint.caption{padding-top:0}\n","pages/groups/index":".group{min-height:115rpx;gap:6rpx}.group .tool{font-size:32rpx;color:#acb7c9}.group .check{margin-right:14rpx}.group .tiny{margin-top:6rpx}\n","pages/market/index":".finder{padding:12rpx 30rpx 11rpx}.find{background:#141925;border-radius:38rpx;border:1rpx solid #303748;height:68rpx;padding:0 22rpx;font-size:26rpx}.find input{min-width:0}.exchanges{display:flex;flex-wrap:wrap;padding:10rpx 20rpx}.exchange{width:23%;margin:1%;padding:10rpx;border-radius:8rpx;background:#292e3b;font-size:25rpx;text-align:center}\n.picked{color:#ffb878;background:#49372c}.rank{padding:0 26rpx 28rpx;gap:12rpx}.tile{background:#191e29;border:1rpx solid #2f3542;text-align:center;padding:15rpx 6rpx;border-radius:9rpx}.tile .num{margin:8rpx 0 3rpx}.tile .spark{margin:16rpx auto 10rpx;transform:scaleX(1.42)}.choose{width:59rpx;display:flex;align-items:center;justify-content:center;height:56rpx;border-radius:10rpx;background:#282f3e}.official{margin:8rpx 0 22rpx}.stamp{margin-top:16rpx}.option .label{width:162rpx}.option .field{min-height:64rpx}.groupbox{flex-wrap:wrap;margin-top:17rpx}.groupbox .chip{height:54rpx;font-size:25rpx}\n","pages/paper/index":".paper .badge{display:flex;align-items:center;padding:4rpx 12rpx;border-radius:6rpx;font-size:21rpx;font-weight:550;color:#ffaf66;background:#473329;white-space:nowrap}\n.paper .center{text-align:center;justify-content:center}\n.paper .sharedMode{margin-top:18rpx;padding-top:16rpx;border-top:1rpx solid #333a49;color:#9ea9bc;font-size:24rpx}\n.paper .autoEntry{margin-top:18rpx;padding:19rpx 0 1rpx;border-top:1rpx solid #333a49;font-size:25rpx}\n.paper .autoEntry:active{opacity:.78}\n.paper .autoLight{width:14rpx;height:14rpx;background:#787b86;border-radius:50%;flex-shrink:0}\n.paper .autoLight.active{background:#089981;box-shadow:0 0 0 6rpx rgba(8,153,129,.13)}\n.paper .autoLight.pending{background:#ff9800;box-shadow:none}\n.paper .autoGreen{color:#2bc4a6}\n.paper .autoTitle{font-weight:600;font-size:39rpx;margin-top:24rpx}\n.paper .autoAmount{margin-top:19rpx;font-size:26rpx}\n.paper .autoFacts{border-top:1rpx solid #333a49;margin-top:23rpx;padding-top:10rpx;font-size:26rpx;color:#9ea9bc}\n.paper .autoFacts .between{padding-top:14rpx}\n.paper .autoLog{padding:22rpx 28rpx;line-height:1.72;overflow-wrap:anywhere}\n.paper .autoLog .small{margin:5rpx 0}\n.paper .hint.warn{color:#ffb65c;margin-top:14rpx}\n.paper .autoSummary .hint{margin-top:12rpx}\n.paper .sticky-actions .act.autoStop{background:#ca3544;color:#fff}\n.paper .premium{color:#ffb46f}\n.paper .executionSeg{margin-top:24rpx;font-size:26rpx}\n.paper .executionSeg .part{padding-block:16rpx}\n.paper .executionSeg .sel{background:#2962ff;color:#fff}\n.paper .liveProbe{padding-top:21rpx;font-size:25rpx}\n.paper .liveProbe .hint{margin-top:6rpx;overflow-wrap:anywhere}\n.paper .riskGrid{gap:20rpx;margin:24rpx 0 12rpx;color:#a0acbf;font-size:23rpx}\n.paper .riskGrid .num{font-size:30rpx;line-height:1.7}\n.paper .riskBox{background:#131722;border-radius:9rpx;border:1rpx solid #3b475e;padding:5rpx 14rpx;margin:9rpx 0 3rpx}\n.paper .riskBox .num{color:#f2f5ff;min-height:59rpx;width:0}\n.paper .lossText{color:#ff6572}\n.paper .liveRow{padding:16rpx 28rpx 21rpx}\n.paper .liveRow .between{gap:10rpx;line-height:1.7}\n.paper .liveRow .riskGrid{margin:12rpx 0 0;gap:12rpx}\n.paper .liveRow .riskGrid .num{font-size:26rpx}\n.welcome{padding:34rpx 32rpx 28rpx;background:linear-gradient(122deg,#202837 0%,#1e2430 60%,#29272e 100%);border-top:1rpx solid #2c3443}\n.welcomeLabel{margin:45rpx 0 6rpx}\n.amount{font-size:86rpx;letter-spacing:-2.5rpx;line-height:1.12;color:#f5f6fa;font-weight:650}\n.amount .fraction{font-size:56rpx;letter-spacing:-1rpx}\n.benefit{margin-top:24rpx;gap:19rpx;font-size:24rpx;color:#b2bdce}.benefit view{background:#455065;width:2rpx;height:22rpx}\n.welcome .primary{margin-top:38rpx;color:#261a0f;background:#ff9d44;height:90rpx;font-size:31rpx;font-weight:650;border-radius:11rpx}\n.welcome .primary:active{background:#ed8831}\n.welcome .hint{margin-top:16rpx}\n.paper .chead{display:flex;align-items:center;justify-content:space-between}\n.help{color:#c7d0e0;line-height:1.68;margin:13rpx 0;font-size:26rpx}\n.paper .quoteLine,.paper .pRow{padding:19rpx 28rpx;gap:12rpx;line-height:1.55}\n.qPrice{width:158rpx}.qMove{width:126rpx}.paper .quoteLine .ticker{display:block;font-size:21rpx}\n.paper .quoteLine .spark{margin:0 8rpx}\n.balance{padding:23rpx 29rpx 21rpx}\n.netLabel{margin:32rpx 0 6rpx}.netGain{margin-top:7rpx}\n.paper .numlarge{font-size:61rpx}\n.pairRow{margin-top:32rpx;padding-top:20rpx;border-top:1rpx solid #313846}.metric .num{font-size:30rpx;margin-top:6rpx;overflow-wrap:anywhere}\n.paper .actions{gap:15rpx;margin:29rpx 0 20rpx}\n.action,.sidepick{display:flex;align-items:center;justify-content:center;height:78rpx;font-weight:600;color:#f7faff;letter-spacing:.2rpx;border-radius:10rpx;font-size:28rpx}\n.action:active,.sidepick:active,.per:active{opacity:.8}\n.action.algo{width:249rpx;background:#303c55;color:#bcd3ff;gap:10rpx}\n.paper .buy{background:var(--ubg);color:#fff}.paper .sell{background:var(--dbg);color:#fff}\n.paper .asof{font-size:22rpx}.paper .asof .dot{width:9rpx;height:9rpx;background:#919cb2}\n.done{font-size:24rpx;padding:16rpx 27rpx;color:#a5c4ff;background:#192745}\n.slim{padding:20rpx 28rpx}.valueCol{width:251rpx}.priceCol{width:170rpx}\n.pRow .ticker{font-size:21rpx;gap:13rpx;line-height:1.45}.pRow .small{font-size:24rpx}\n.pRow .subline{margin-top:6rpx;color:#b2bccd}.pRow .hint{font-size:22rpx;margin-top:5rpx}\n.info{padding-top:0}.info .between{padding:9rpx 0}.info .hint{margin-top:15rpx}\n.paper .chooseSeg{margin-top:22rpx}.quoted{font-size:43rpx;line-height:1.46;margin-top:10rpx}\n.actionbar{background:#151924;padding:5rpx;border-radius:12rpx}.sidepick{height:69rpx;color:#a7b0c3}\n.facts{margin-top:25rpx}\n.stepper{background:#151923;border:1rpx solid #394255;border-radius:10rpx;margin:15rpx 0}\n.adjust{display:flex;align-items:center;justify-content:center;width:94rpx;height:87rpx;font-size:39rpx;color:#b0c8fa}\n.amountInput{width:0;text-align:center;min-height:75rpx;font-size:32rpx;font-variant-numeric:tabular-nums;color:#f4f6fd}\n.percs{gap:15rpx;margin:20rpx 0}.per{text-align:center;font-size:25rpx;color:#a9b5c8;border:1rpx solid #394251;border-radius:9rpx;padding:12rpx 3rpx}\n.per.selected{background:#23345a;border-color:#5b8aff;color:#c0d7ff}\n.scopeNote{font-size:23rpx;margin-top:15rpx;line-height:1.54}\n.strategyItem{padding:22rpx 28rpx;gap:21rpx}.strategyItem .small{font-size:23rpx;line-height:1.56;margin-top:6rpx}\n.strategyItem:active{background:#242b39}\n.strategyTag{flex:none;width:73rpx;height:73rpx;display:flex;align-items:center;justify-content:center;font-size:23rpx;font-weight:600;border-radius:14rpx}\n.gold{color:#ffb366;background:#463529}.pink{color:#ff97a2;background:#412934}.blue{color:#99bbff;background:#273959}.teal{color:#62d6bc;background:#193c3a}\n.checkMark{width:18rpx;height:10rpx;border-left:4rpx solid #fff;border-bottom:4rpx solid #fff;transform:rotate(-45deg) translateY(-2rpx)}\n.description{margin:11rpx 0}\n.beforeAfter{margin:27rpx 0}.beforeAfter .num{font-size:40rpx;letter-spacing:-1rpx;line-height:1.6}.arrow{font-size:39rpx;color:#8291ac}\n.paper .sticky-actions .act{height:84rpx}\n.paper .counter{margin-left:9rpx;font-size:23rpx;color:#b8c2d4}\r\n","pages/portfolio/index":".overview{padding:23rpx 30rpx 32rpx}.overview .numlarge{margin:11rpx 0 15rpx;word-break:break-all}.amounts{margin-top:35rpx;gap:10rpx}.amounts .num,.totals .num{margin-top:6rpx;word-break:break-all}.porthead{padding:16rpx 24rpx;font-size:22rpx}.portrow{font-size:24rpx;padding:22rpx 24rpx}.cashcol{width:23%;min-width:0;padding-left:5rpx;word-wrap:break-word}.cashcol .num{font-size:25rpx}.cashcol .small{font-size:21rpx;margin-top:6rpx}.empty-icon{width:76rpx;height:76rpx;margin-bottom:14rpx}.strip{margin:30rpx 28rpx 13rpx;height:19rpx;overflow:hidden;border-radius:8rpx}.piece{height:100%;border-right:2rpx solid #1e222d}.target{width:225rpx}.note{margin-top:13rpx}.orderflag{display:flex;width:40rpx;justify-content:center;padding:7rpx 5rpx;border-radius:6rpx;font-size:22rpx;background:#2a303d;line-height:1.15;word-break:break-all}.orderflag.rise{background:var(--upfill)}.orderflag.fall{background:var(--dnfill)}\n.lineup{padding:20rpx 26rpx}.lineup .field{min-height:65rpx;padding:8rpx 12rpx;font-size:26rpx}.qty{width:165rpx}.cost{width:202rpx}.delete{width:50rpx;height:54rpx}.lineup.label{padding-top:4rpx;padding-bottom:4rpx}.totals{font-size:27rpx}\n.orderflag{width:60rpx;white-space:nowrap;font-size:21rpx}\n.practice-door{padding:21rpx 28rpx;background:#212631;border-top:1rpx solid #303745;border-bottom:1rpx solid #303745;margin-bottom:13rpx}.pd-unit{display:flex;align-items:center;justify-content:center;width:64rpx;height:64rpx;font-size:40rpx;border-radius:18rpx;flex:none;background:#48352a;color:#ffad61}.practice-door .tiny{font-size:22rpx;line-height:1.7}.practice-door .smicon{margin-left:5rpx}\r\n","pages/quote/index":".arrowbtn{width:48rpx}.head{padding:14rpx 25rpx 15rpx}.headline{line-height:1.17;flex-shrink:0;min-width:277rpx}\n.q-price{font-size:56rpx;letter-spacing:-1.2rpx;font-weight:640}.q-ccy{font-size:20rpx;margin-left:6rpx;align-self:flex-end;margin-bottom:9rpx}\n.q-move{gap:17rpx;font-size:26rpx;margin-top:4rpx}.fast{display:flex;flex-wrap:wrap;gap:5rpx 18rpx;flex:1;min-width:0;justify-content:space-between}\n.fast .between{width:calc(50% - 9rpx);white-space:nowrap;font-size:23rpx;gap:4rpx}.fast .muted{font-size:22rpx}\n.q-asof{font-size:21rpx;color:#94a0b5;margin-top:15rpx}.q-asof .row{white-space:nowrap}\n.candles{background:#171c27;border-top:1rpx solid #2a2e39}\n.cycle{padding:0 22rpx;height:74rpx;gap:0;justify-content:space-between;font-size:26rpx;background:#1b202b}\n.cycle .sel{color:#ffac5c}.cycle .sel:after{width:28rpx;left:calc(50% - 14rpx);height:4rpx}\n.legend{height:53rpx;padding:0 10rpx 0 21rpx;color:#b8c2d4;font-size:21rpx;white-space:nowrap}.reading{font-size:19rpx;white-space:normal;line-height:1.12}.expand{width:54rpx;height:50rpx}\n.chart-wrap{position:relative;height:492rpx}.chart-wrap.tall{height:740rpx}.chart{display:block;width:100%;height:100%}\n.chart-wait{position:absolute;inset:0;background:#171c27;flex-direction:column;gap:20rpx;padding:20rpx;text-align:center;font-size:25rpx;color:#9ba6bc}\n.chart-control{height:58rpx;padding:0 17rpx 0 23rpx;font-size:21rpx;border-top:1rpx solid #252b37}.source{gap:14rpx}.stamp{white-space:nowrap}\n.indicator,.ratio{height:57rpx;display:flex;align-items:center;justify-content:center;min-width:58rpx}.indicator{font-size:23rpx;padding:0 9rpx}.ratio{font-size:32rpx;color:#b9c2d3}.separator{width:1rpx;height:24rpx;background:#384155}.indicators{height:63rpx;background:#1b202b;padding:0 12rpx}.tune{margin-left:12rpx}\n.subtabs{height:80rpx;gap:34rpx;font-size:27rpx;padding:0 24rpx}.depth-top{padding:18rpx 27rpx 11rpx}.compare{background:var(--dbg);height:8rpx;width:100%;border-radius:3rpx;margin-top:10rpx;overflow:hidden}\n.compare view{height:100%;background:var(--ubg);border-right:5rpx solid #1e222d}.depth-state{font-size:23rpx;padding:19rpx 27rpx 9rpx;color:#97a2b7}\n.book{padding:4rpx 22rpx 0}.row-book{gap:21rpx;height:54rpx}.row-book .row{flex:1;position:relative;padding:0 6rpx;height:47rpx;font-size:25rpx;isolation:isolate}\n.shade{position:absolute;top:0;bottom:0;z-index:-1}.bid .shade{right:0;background:var(--upfill)}.ask .shade{left:0;background:var(--dnfill)}.tier{font-size:22rpx;color:#91a0b9;width:63rpx}\n.tick-head{padding:17rpx 27rpx}.tick-head .part{padding:5rpx 18rpx}.trades{display:flex;font-size:24rpx;padding:9rpx 27rpx;white-space:nowrap}.trades text{width:25%;text-align:right}.trades text:first-child{width:29%;text-align:left}.trades text:last-child{width:21%}\n.signal-reason{margin:10rpx 0 27rpx}.signal-grid{display:flex;flex-wrap:wrap}.signal-grid>view{width:33.33%;margin:0 0 26rpx}\n.signal-grid .num{margin-top:4rpx;font-size:30rpx}.bottom-options{padding:11rpx 29rpx calc(12rpx + env(safe-area-inset-bottom));gap:20rpx}\n.option-link{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4rpx;font-size:20rpx;color:#b4bdce;width:92rpx;height:75rpx}.option-link .icon{width:38rpx;height:38rpx}\n.bottom-options .act,.bottom-options .ghost{height:74rpx;font-size:28rpx;margin-left:26rpx}\n.bottom-options{gap:12rpx;padding-left:22rpx;padding-right:22rpx}.bottom-options .option-link{width:95rpx;flex:none;white-space:nowrap}.bottom-options .act,.bottom-options .ghost{margin-left:6rpx;padding:0 12rpx;min-width:0}\r\n","pages/research/index":".targets{padding:0 26rpx;gap:11rpx;flex-wrap:wrap}.target{padding:19rpx 10rpx;min-width:29%;background:#191e29;border:1rpx solid #303747;border-radius:10rpx;text-align:center}.target .num{font-size:37rpx;margin:8rpx 0}.rankline{padding:12rpx 24rpx;font-size:22rpx}.linebody{padding:22rpx 24rpx;font-size:25rpx}.val{width:133rpx;text-align:right;font-size:24rpx}.id{width:40rpx;font-size:23rpx}.status{width:151rpx}.labelstat{display:inline-block;font-size:22rpx;padding:6rpx 10rpx;line-height:1.35;border-radius:6rpx;background:#2d3341}.labelstat.rise{background:var(--upfill)}.labelstat.fall{background:var(--dnfill)}.labelstat.warn{background:#45352c}\n.explain{padding:22rpx 28rpx;font-size:24rpx;background:#171b26}.explain .link{white-space:nowrap;margin-left:12rpx}.details{margin-top:22rpx}.details .tiny{margin-bottom:7rpx}\n.filters{padding:24rpx 26rpx 20rpx}.frame{font-size:24rpx;padding:14rpx 19rpx}.stats{padding:9rpx 30rpx;flex-wrap:wrap}.metric{width:33%;padding-bottom:26rpx}.metric .num{font-size:34rpx;margin-top:5rpx}.titleline{padding:16rpx 28rpx}.readout{padding:16rpx 28rpx 6rpx;font-weight:400;color:#a9b9d1;min-height:60rpx}.navcanvas{display:block;width:100%;height:498rpx;background:#181d28}.heat{width:100%;white-space:nowrap}.matrix{width:1430rpx;padding:2rpx 22rpx;font-size:22rpx;gap:4rpx}.year{width:92rpx;flex:none}.cell{padding:15rpx 0;width:94rpx;flex:none;text-align:center;border-radius:5rpx}.toggle{padding:21rpx;font-size:26rpx}\n","pages/settings/index":".logo{width:99rpx;height:99rpx;border-radius:23rpx}.brand{font-size:41rpx;font-weight:650;color:#eff3fb;letter-spacing:-1rpx;margin-bottom:4rpx}.field{margin:10rpx 0 20rpx;font-size:25rpx}.pair{margin-top:19rpx}.desc{background:#191e29;font-size:24rpx;line-height:1.65;word-break:break-all}.desc view+view{margin-top:13rpx}.counts{padding:10rpx 28rpx 32rpx}.count{text-align:center;border-right:1rpx solid #333a46}.count:last-child{border:none}.count .num{font-size:39rpx}.task{padding:8rpx 28rpx 16rpx}\n","pages/watch/index":".leaders{display:flex;align-items:center;padding:21rpx 12rpx 23rpx}\n.leader{padding:0 18rpx;flex:1;min-width:0;text-align:center;line-height:1.25}.leader+.leader{border-left:1rpx solid #333946}\n.leader-name{color:#c7ccda;font-size:24rpx}.main-price{font-size:36rpx;line-height:1.22;margin:7rpx 0 2rpx;font-weight:620}\n.feedline{height:54rpx;padding:0 27rpx;background:#151a25;color:#95a0b3;font-size:22rpx}.arrow{opacity:.6;width:22rpx;height:22rpx}\n.quotes-row,.cols{padding:0 26rpx}.cols{height:64rpx;color:#969fb2;font-size:23rpx}\n.quotes-row{height:116rpx;position:relative}.quotes-row:after{content:\"\";position:absolute;bottom:0;left:26rpx;right:26rpx;height:1rpx;background:#2c313e}\n.colname{flex:1;min-width:0;padding-right:12rpx}\n.coltrend{width:124rpx;text-align:center;flex:none}\n.colprice{width:165rpx;min-width:0;text-align:right;white-space:nowrap;flex:none}\n.colmove{width:162rpx;text-align:right;flex:none}\n.quotes-row .colprice{font-size:31rpx;font-weight:580}.quotes-row .ticker{font-size:22rpx}.stock{font-size:29rpx;font-weight:550;color:#ecf0f9}.star{width:21rpx;height:21rpx}\n.bubble{height:56rpx;width:142rpx;margin-left:auto;font-size:29rpx;font-weight:600;background:#394253;border-radius:7rpx;color:#f5f7fe}\n.bubble.rise{background:var(--ubg)}.bubble.fall{background:var(--dbg)}.bubble.flat{font-size:24rpx;color:#c1c9d8}\n.watch-add{height:100rpx;color:#a9b9d5;font-size:26rpx}\n"};
window.AegisMods={"app":function(module,exports,require){
// 单进程小程序状态。持仓和配对密钥从不发送到行情供应商。
App({
  globalData: {home:null, group:'all', focus:'', cash:0, snapshots:{}, screen:null, live:null},
  onHide(){ if(this.globalData.live) this.globalData.live.stop() },
  onError(msg){console.error('Aegis Research',String(msg).slice(0,140))}
})

},
"config":function(module,exports,require){
// 开发者工具可直接访问本机。正式部署前在此设置已配置为合法域名的 HTTPS 网关。
module.exports={ endpoint:'http://127.0.0.1:8765' }

},
"utils/chart":function(module,exports,require){
// 原生 Canvas 2D。横轴用交易所当地时间，午间休市不占分钟栏位。
const u=require('./ui')
const sessions={US:[[570,960]],HK:[[570,720],[780,960]],CN:[[570,690],[780,900]],JP:[[540,690],[750,930]]}
const maColors=['#ffbf54','#64a6ff','#c28afa']
const periods=[5,10,20]
const color=red=>({up:red?'#f44957':'#0db793',down:red?'#0db793':'#f44957',grid:'#2b313e',text:'#95a0b5',blue:'#4487ff',mean:'#ffad41'})
function daily(bars,cycle){
  if(cycle==='D')return bars
  let key='',row
  const result=[]
  for(const b of bars){
    const t=new Date(b[0].slice(0,10)+'T00:00:00Z')
    t.setUTCDate(t.getUTCDate()+(5-(t.getUTCDay()||7)))
    const id=cycle==='W'?t.toISOString().slice(0,10):b[0].slice(0,7)
    if(key!==id){row=b.slice();result.push(row);key=id}
    else{row[0]=b[0];row[2]=Math.max(row[2],b[2]);row[3]=Math.min(row[3],b[3]);row[4]=b[4];row[5]+=b[5]}
  }
  return result
}
function ma(bars,n){
  let sum=0
  return bars.map((b,i)=>{sum+=b[4];if(i>=n)sum-=bars[i-n][4];return i>=n-1?sum/n:null})
}
function averages(bars){return periods.map(n=>ma(bars,n))}
// BOLL(20,2) 用总体标准差。MACD(12,26,9) 以首笔收盘价初始化。
function boll(bars,n=20){
  const mid=ma(bars,n),upper=[],lower=[]
  let sum=0
  bars.forEach((b,i)=>{
    sum+=b[4]*b[4]
    if(i>=n)sum-=bars[i-n][4]*bars[i-n][4]
    const s=2*Math.sqrt(Math.max(0,sum/n-mid[i]*mid[i]))
    upper.push(i>=n-1?mid[i]+s:null)
    lower.push(i>=n-1?mid[i]-s:null)
  })
  return [mid,upper,lower]
}
function macd(bars){
  let fast=0,slow=0,signal=0
  return bars.map((b,i)=>{
    fast=i?fast+(b[4]-fast)*2/13:b[4]
    slow=i?slow+(b[4]-slow)*2/27:b[4]
    const diff=fast-slow
    signal+=(diff-signal)*.2
    return [diff,signal,2*(diff-signal)]
  })
}
function timeLayout(market,points){
  const spans=sessions[market]
  if(!spans)return {slots:points.map((v,i)=>i),max:Math.max(1,points.length-1),labels:[]}
  let offset=0
  const show=m=>('0'+Math.floor(m/60)).slice(-2)+':'+('0'+m%60).slice(-2)
  const labels=[[0,show(spans[0][0])]]
  spans.forEach(([start,end],i)=>{
    offset+=end-start
    if(i<spans.length-1)labels.push([offset,show(end)+'/'+show(spans[i+1][0])])
    else labels.push([offset,show(end)])
  })
  if(spans.length===1)labels.splice(1,0,[offset/2,show(spans[0][0]+offset/2)])
  const slots=points.map(b=>{
    const m=+b[0].slice(11,13)*60+Number(b[0].slice(14,16))
    let left=0
    for(const [a,z] of spans){
      if(m>=a&&m<=z)return left+m-a
      left+=z-a
    }
    return -1
  })
  return {slots,labels,max:offset}
}
function canvas(page,id,cb){
  wx.createSelectorQuery().in(page).select('#'+id).fields({node:true,size:true}).exec(r=>{
    const info=r&&r[0]
    if(!info||!info.node||!info.width||!info.height||page._hidden)return
    const c=info.node,ctx=c.getContext('2d'),dpr=Math.min(3,(wx.getWindowInfo?wx.getWindowInfo():wx.getSystemInfoSync()).pixelRatio||2)
    if(c.width!==Math.round(info.width*dpr)||c.height!==Math.round(info.height*dpr)){
      c.width=Math.round(info.width*dpr);c.height=Math.round(info.height*dpr)
    }
    if(ctx.setTransform)ctx.setTransform(dpr,0,0,dpr,0,0)
    else{c.width=c.width;ctx.scale(dpr,dpr)}
    ctx.clearRect(0,0,info.width,info.height)
    cb(ctx,info.width,info.height)
  })
}
function tools(c){
  const line=(x1,y1,x2,y2,col,width=1,dash=[])=>{
    c.save();c.lineWidth=width;c.strokeStyle=col;c.setLineDash(dash)
    c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.restore()
  }
  const label=(s,x,y,col,align='left',size=10)=>{
    c.fillStyle=col;c.font=size+'px Arial, sans-serif';c.textBaseline='middle';c.textAlign=align;c.fillText(String(s),x,y)
  }
  const trace=(pts,col,width=1.4,base=null)=>{
    if(!pts.length)return
    c.save()
    c.beginPath();c.strokeStyle=col;c.lineWidth=width;c.lineJoin='round'
    let start=true
    pts.forEach(p=>{if(!p){start=true;return}if(start)c.moveTo(...p);else c.lineTo(...p);start=false})
    c.stroke()
    if(base!==null&&pts[0]&&pts[pts.length-1]){
      c.lineTo(pts[pts.length-1][0],base);c.lineTo(pts[0][0],base);c.closePath()
      const fill=c.createLinearGradient(0,0,0,base)
      fill.addColorStop(0,col+'45');fill.addColorStop(1,col+'04');c.fillStyle=fill;c.fill()
    }
    c.restore()
  }
  return {line,label,trace}
}
function draw(c,w,h,model){
  const {points=[],bars=[],market,red,prev,kind,maLines=[],showMA=true,osc=[],stops=[]}=model
  const rt=kind==='rt',rows=rt?points:bars
  if(!rows.length)return null
  const colors=color(red),{line,label,trace}=tools(c)
  const top=10,bottom=Math.round(h*.685),volTop=bottom+12,volBase=h-21
  const right=w-9,left=9,ph=bottom-top,pw=right-left
  const n=rows.length,tm=rt?timeLayout(market,rows):null
  const step=pw/n
  const xx=i=>rt?left+u.cap(tm.slots[i]/tm.max,0,1)*pw:left+(i+.5)*step
  let high=rt?Math.max(...rows.map(b=>Math.max(b[1],b[2]||0))):Math.max(...rows.map(b=>b[2]))
  let low=rt?Math.min(...rows.map(b=>Math.min(b[1],b[2]||b[1]))):Math.min(...rows.map(b=>b[3]))
  let center=prev>0?prev:(high+low)/2
  if(rt){
    const d=Math.max(center*.001,high-center,center-low)*1.09
    low=center-d;high=center+d
  }else{
    if(showMA)maLines.forEach(arr=>arr.forEach(v=>{if(v){high=Math.max(high,v);low=Math.min(low,v)}}))
    stops.forEach(v=>{if(u.finite(v)){high=Math.max(high,v);low=Math.min(low,v)}})
    const d=Math.max((high-low)*.115,high*.0008);low-=d;high+=d
  }
  const yy=p=>top+(high-p)/(high-low)*ph
  const vv=i=>Math.max(0,Number(rows[i][rt?3:5])||0)
  const maxv=Math.max(1,...rows.map((_,i)=>vv(i)))
  const fmt=x=>x.toFixed(x<100?3:2)
  for(let i=0;i<=4;i++){
    const value=high-i*(high-low)/4,Y=top+i*ph/4
    line(left,Y,right,Y,rt&&i===2?'#6d788d':colors.grid,1,rt&&i===2?[4,3]:[])
    if(i%2===0||!rt)line(left+i*pw/4,top,left+i*pw/4,volBase,colors.grid,.7)
    if(!rt&&i===0)continue
    const y=Y+(i===0?8:-6)
    label(fmt(value),left+1,y,rt&&i!==2?(i<2?colors.up:colors.down):colors.text)
    if(rt&&prev>0)label(u.pct(value/prev-1),right-1,y,i===2?colors.text:i<2?colors.up:colors.down,'right')
  }
  line(left,volBase,right,volBase,colors.grid)
  const cw=rt?Math.max(.65,pw/tm.max*.8):u.cap(step*.69,1,14)
  for(let i=0;i<n;i++){
    const b=rows[i],x=xx(i)
    if(rt&&tm.slots[i]===-1)continue
    const up=rt?b[1]>=(i?rows[i-1][1]:center):b[4]>=b[1]
    c.fillStyle=up?colors.up:colors.down
    const vh=(volBase-volTop)*vv(i)/maxv
    if(!osc.length){c.globalAlpha=.74;c.fillRect(x-cw/2,volBase-vh,cw,vh);c.globalAlpha=1}
    if(!rt){
      line(x,yy(b[2]),x,yy(b[3]),c.fillStyle,Math.max(.8,Math.min(1.3,step/4)))
      const body=Math.max(1,Math.abs(yy(b[1])-yy(b[4])))
      c.fillRect(x-cw/2,yy(Math.max(b[1],b[4])),cw,body)
    }
  }
  if(rt){
    function rtLine(k,col,fill){
      let batch=[]
      const paint=()=>{trace(batch,col,k===1?1.45:1.1,fill?bottom:null);batch=[]}
      rows.forEach((b,i)=>{
        if(i&&tm.slots[i]-tm.slots[i-1]>1)paint()
        if(b[k]&&tm.slots[i]>=0)batch.push([xx(i),yy(b[k])]);else paint()
      });paint()
    }
    rtLine(1,colors.blue,true);rtLine(2,colors.mean,false)
    if(tm.slots[n-1]>=0){c.beginPath();c.arc(xx(n-1),yy(rows[n-1][1]),2.8,0,Math.PI*2);c.fillStyle='#58a4ff';c.fill()}
  }else{
    if(showMA)maLines.forEach((arr,j)=>trace(arr.map((v,i)=>v?[xx(i),yy(v)]:null),maColors[j],1.1))
    if(stops.length){
      c.save();c.setLineDash([3,2])
      trace(stops.map((v,i)=>u.finite(v)?[xx(i),yy(v)]:null),'#ff8642',1.4)
      c.restore()
    }
    const pivots=[Math.max(...rows.map(b=>b[2])),Math.min(...rows.map(b=>b[3]))]
    pivots.forEach((p,i)=>{
      const index=rows.findIndex(b=>b[2+i]===p),x=xx(index),y=yy(p)+(i?6:-6)
      const direction=x>right-80?-1:1
      line(x,y,x+direction*11,y,'#99a4b7',.8)
      label(fmt(p),x+direction*13,y,'#d9deef',direction===1?'left':'right',10)
    })
  }
  if(osc.length){
    const radius=Math.max(.0000001,...osc.map(t=>Math.max(...t.map(Math.abs))))
    const yMacd=p=>volTop+7+(volBase-volTop-8)*(.5-p/(2*radius))
    line(left,yMacd(0),right,yMacd(0),'#474f60',.7)
    osc.forEach((r,i)=>{
      c.fillStyle=r[2]>=0?colors.up:colors.down
      c.fillRect(xx(i)-cw/2,yMacd(0),cw,yMacd(r[2])-yMacd(0))
    })
    for(let j=0;j<2;j++)trace(osc.map((r,i)=>[xx(i),yMacd(r[j])]),maColors[j],1)
    const tail=osc[n-1]
    label('MACD '+u.signed(tail[2],3),left,volTop+1,colors.text)
    label('DIF '+u.signed(tail[0],3),w*.42,volTop+1,maColors[0])
    label('DEA '+u.signed(tail[1],3),right,volTop+1,maColors[1],'right')
  }else label('VOL '+u.qty(maxv),left+1,volTop+3,colors.text)
  if(rt&&tm.labels.length)tm.labels.forEach(([slot,s],i)=>label(s,left+pw*slot/tm.max,h-8,colors.text,i===0?'left':i===tm.labels.length-1?'right':'center'))
  else [0,Math.floor(n/2),n-1].forEach((v,i)=>{
    if(n<3&&i===1)return
    const t=rows[v][0];label(t.length>10?t.slice(5,16):t.slice(2,10),left+i*pw/2,h-8,colors.text,['left','center','right'][i])
  })
  let focus=n-1
  if(u.finite(model.cross)){
    const position=u.cap(model.cross,left,right)
    focus=rows.reduce((best,_,i)=>Math.abs(xx(i)-position)<Math.abs(xx(best)-position)?i:best,0)
    const x=xx(focus),price=rows[focus][rt?1:4],y=yy(price)
    line(x,top,x,volBase,'#c4cde4',.9,[3,2]);line(left,y,right,y,'#c4cde4',.9,[3,2])
    const stamp=rows[focus][0],t=stamp.length>10?stamp.slice(5,16):stamp
    const tx=u.cap(x-37,0,w-74),px=x>w/2?left:right-54
    c.fillStyle='#445777';c.fillRect(tx,h-17,74,17);c.fillRect(px,y-8,54,16)
    label(t,tx+37,h-8,'#ffffff','center');label(fmt(price),px+27,y,'#ffffff','center')
    c.fillStyle='#fff';c.beginPath();c.arc(x,y,2.6,0,Math.PI*2);c.fill()
  }
  return {focus,row:rows[focus],ma:maLines.map(a=>a[focus])}
}
function curve(c,w,h,rows,red,cross){
  if(!rows.length)return
  const {line,label,trace}=tools(c),C=color(red)
  const max=Math.max(1.00001,...rows.map(b=>b[1])),min=Math.min(.99999,...rows.map(b=>b[1]))
  const dd=Math.max(.001,...rows.map(b=>-b[2])),end=h*.62
  const x=i=>8+(w-16)*i/(rows.length-1||1),y=p=>10+(end-20)*(max-p)/(max-min),z=d=>end+12+(-d/dd)*(h-end-37)
  ;[max,(max+min)/2,min].forEach(val=>{line(8,y(val),w-8,y(val),C.grid);label(u.fmt(val,3),8,y(val)-3,C.text)})
  line(8,y(1),w-8,y(1),'#536078',.7,[4,3])
  trace(rows.map((b,i)=>[x(i),y(b[1])]),'#588cff',1.5,end)
  line(8,end+12,w-8,end+12,C.grid);label('回撤',8,end+19,C.text)
  trace(rows.map((b,i)=>[x(i),z(b[2])]),C.down,1.1)
  label(u.pct(-dd),8,z(-dd)-2,C.text)
  label(rows[0][0],8,h-8,C.text);label(rows[rows.length-1][0],w-8,h-8,C.text,'right')
  const i=u.finite(cross)?u.cap(Math.round((cross-8)/(w-16)*(rows.length-1)),0,rows.length-1):rows.length-1
  if(u.finite(cross))line(x(i),5,x(i),h-22,'#e1e8f7',.8,[3,2])
  return rows[i]
}
module.exports={draw,canvas,timeLayout,daily,ma,averages,boll,macd,maColors,curve,tools,color}

},
"utils/distribution":function(module,exports,require){
const chart=require('./chart'),u=require('./ui')
const shades=['#568aff','#ffb24f','#c58bff','#32c3af','#ec7386','#57c1ef','#c8db72','#b2a18e']
function grid(c,w,h,values,last,anchor){
  const {line,label,trace}=chart.tools(c),C=chart.color(false)
  const mi=Math.min(anchor,...values),ma=Math.max(anchor,...values),eps=Math.max(1e-6,(ma-mi)*.08,anchor*.0001)
  const low=mi-eps,high=ma+eps
  const x=i=>48+i*(w-66)/Math.max(last,1),y=v=>10+(high-v)*(h-40)/(high-low)
  for(let i=0;i<=4;i++){
    const v=low+(high-low)*i/4
    line(47,y(v),w-11,y(v),C.grid);label(u.fmt(v,v<2?3:1),44,y(v),C.text,'right')
    const t=Math.round(last*i/4)
    line(x(t),9,x(t),h-28,C.grid);label(String(t),x(t),h-13,C.text,'center')
  }
  line(46,y(anchor),w-12,y(anchor),'#8b94a2',.7,[3,3])
  return {x,y,line,label,trace}
}
function compare(c,w,h,years,cursor){
  const enabled=years.filter(a=>a.enabled)
  if(!enabled.length)return
  const n=Math.max(...enabled.map(a=>a.values.length))
  const {x,y,line,trace}=grid(c,w,h,enabled.reduce((out,a)=>out.concat(a.values),[]),n,1)
  const i=u.finite(cursor)?u.cap(Math.round((cursor-48)/(w-66)*n),1,n):null
  for(const a of enabled.slice().reverse()){
    trace(a.values.map((v,k)=>[x(k+1),y(v)]),a.color,a===enabled[0]?1.8:1.1)
  }
  if(i)line(x(i),9,x(i),h-27,'#ced2dd',1,[4,4])
  return i
}
function cone(c,w,h,data,cursor){
  const rows=[Array(5).fill(data.start),...data.fan],n=rows.length-1
  const {x,y,line,trace}=grid(c,w,h,rows.reduce((out,a)=>out.concat(a),[]),n,data.start)
  const path=k=>rows.map((r,i)=>[x(i),y(r[k])])
  function shade(low,high,fill){
    const band=path(low).concat(path(high).reverse())
    c.beginPath();c.fillStyle=fill;c.moveTo(...band[0]);band.slice(1).forEach(p=>c.lineTo(...p));c.closePath();c.fill()
  }
  shade(0,4,'rgba(52,111,235,.19)');shade(1,3,'rgba(62,126,247,.32)')
  trace(path(4),'#598deb',1);trace(path(0),'#598deb',1);trace(path(2),'#ffb14c',1.7)
  const i=u.finite(cursor)?u.cap(Math.round((cursor-48)/(w-66)*n),0,n):n
  if(i!==n)line(x(i),9,x(i),h-27,'#ced2dd',1,[4,4])
  return {i,row:rows[i]}
}
module.exports={shades,compare,cone}

},
"utils/intraday":function(module,exports,require){
const {quoted,numbers}=require('./practice')
const fields=[['takeBps','止盈'],['stopBps','止损'],['trailBps','移动止损']]
const phases={ready:'连接中',offline:'未连接',waiting:'等待行情',live:'监控中',partial:'部分可用',standby:'空仓观察'}
const daily={ready:'等待收盘',checking:'检查中',waiting:'暂缓执行',done:'已检查',off:'已关闭'}
function defaults(auto){
 const p=auto.protection||{takeBps:800,stopBps:300,trailBps:0}
 const risk={}
 fields.forEach(([key])=>{risk[key]=String(p[key]/100)})
 return {execution:auto.execution||'close',minutes:auto.minutes||15,risk,interval:auto.interval||5}
}
function params(data){
 const result={execution:'live',interval:data.minutes}
 for(const [k,label] of fields){
  const text=String(data.risk[k]).trim(),n=Math.round(100*Number(text)),max=k==='takeBps'?500:95
  if(!/^\d{1,3}(?:\.\d{1,2})?$/.test(text)||n>max*100||n<10&&!(k==='trailBps'&&n===0)){
   throw Error(label+'为 0.1%–'+max+'%，最多两位小数'+(k==='trailBps'?'，填 0 关闭':''))
  }
  result[k]=n
 }
 return result
}
function describe(a){
 const active=a.enabled&&a.execution==='live'
 const stream=a.live||{}
 const rows=(stream.rows||[]).map(r=>({...r,quantity:numbers(r.qty),
    mark:r.eligible?quoted(r.price):'—',target:r.take?quoted(r.take):'—',
    floor:r.stop?quoted(r.stop):'—',time:r.quoteAt?r.quoteAt.slice(11,19):'—',
    state:r.reason||(r.qty?'监控中':'等待调仓')}))
 return {intraday:active,phaseText:active?phases[a.phase]||'等待核验':daily[a.phase],
  pending:active?a.phase!=='live':a.phase==='waiting',rows}
}
function report(p){
 if(!p.connected)return p.message
 const venues={US:'美股',HK:'港股',CN:'A 股'}
 return p.markets.length?'已连接 · '+p.markets.map(k=>venues[k]).join(' / '):'未核验到实时行情权限'
}
function grant(title,p){
 return `${title} · 每 ${p.interval} 分钟调仓，按有效报价检查止盈 ${p.takeBps/100}%、止损 ${p.stopBps/100}%、移动止损${p.trailBps?p.trailBps/100+'%':'关闭'}。管理全部模拟持仓，含手动买入，后续无需逐笔确认。请保持电脑与 OpenD 在线，断线时无法执行止损，重连后自动继续。`
}
module.exports={fields,defaults,params,describe,report,grant}

},
"utils/net":function(module,exports,require){
const cfg=require('../config')
const app=()=>getApp().globalData
const settings=()=>({url:wx.getStorageSync('aegis-endpoint')||cfg.endpoint,key:wx.getStorageSync('aegis-key')||''})
function address(value){
  const url=String(value||'').trim().replace(/\/+$/,'')
  const match=url.match(/^(https?):\/\/([a-z0-9.-]+)(?::(\d{1,5}))?$/i)
  if(!match || (match[3]&&(+match[3]<1||+match[3]>65535)))throw Error('请输入网关根地址，不含路径')
  const host=match[2].toLowerCase()
  if(/^[\d.]+$/.test(host)){
    const ip=host.split('.')
    if(ip.length!==4||ip.some(x=>!/^(0|[1-9]\d{0,2})$/.test(x)||Number(x)>255))throw Error('请核对电脑的 IPv4 地址')
  }else if(host.length>253||host.split('.').some(x=>!x||x.length>63||x.startsWith('-')||x.endsWith('-')))throw Error('无效的网关域名')
  if(match[1].toLowerCase()!=='https' && !/^(localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[0-1])\.\d+\.\d+)$/.test(host)){
    throw Error('远程网关须使用 HTTPS')
  }
  return url.toLowerCase()
}
function request(action,args={},at=settings()){
  return new Promise((resolve,reject)=>{
    wx.request({url:address(at.url)+'/api',method:'POST',data:{action,args},
      timeout:27000,header:{'content-type':'application/json','X-Aegis-Client':'mini-v1','X-Aegis-Key':at.key},
      success(res){
        const body=res.data||{}
        if(res.statusCode!==200||body.error||body.result===undefined)reject(Error(body.error||'网关响应异常，请核对地址'))
        else resolve(body.result)
      },fail(){reject(Error('未连接到电脑网关，请在「我的」检查地址和配对状态'))}})
  })
}
let loading=null,generation=0
function invalidate(){
  generation++
  loading=null
  app().home=null
  app().snapshots={}
}
function home(force=false){
  if(loading)return loading
  if(!force&&app().home)return Promise.resolve(app().home)
  const epoch=generation
  const job=request('home').then(data=>{
    if(epoch!==generation)throw Error('网关已切换')
    app().home=data
    return data
  })
  loading=job
  const done=()=>{if(loading===job)loading=null}
  job.then(done,done)
  return job
}
async function write(action,args){
  const data=await request(action,args)
  invalidate()
  return data
}
function stream(spec,handle){
  if(app().live)app().live.stop()
  let current=null,dead=false,timer=null,guard=null,attempts=0,frame={},choose=null
  const stop=()=>{
    dead=true
    clearTimeout(timer);clearTimeout(guard)
    choose=null
    if(current)current.close({code:1000})
    if(app().live===control)app().live=null
  }
  const control={stop,update(next,callback){
    if(dead||!choose)return false
    spec=next;handle=callback;frame={}
    choose()
    return true
  }}
  app().live=control
  function start(){
    if(dead)return
    const at=settings(),ws=wx.connectSocket({url:address(at.url).replace(/^http/,'ws')+'/stream',timeout:8000,complete(){}})
    current=ws
    const valid=()=>!dead&&ws===current
    const arm=()=>{clearTimeout(guard);guard=setTimeout(()=>{if(valid())ws.close({code:4001})},27000)}
    const retry=e=>{
      if(!valid())return
      current=null;choose=null;clearTimeout(guard);frame={}
      const denied=e&&[4403,4400].includes(e.code)
      handle({state:'gateway',connected:false,quotes:{},symbol:spec.symbol||'',
        detail:denied?'请重新配对或刷新自选':'网关连接中断，正在重连'})
      if(!denied)timer=setTimeout(start,Math.min(16000,1000*Math.pow(2,attempts++)))
    }
    ws.onOpen(()=>{
      if(!valid()){try{ws.close({code:1000})}catch(_){};return}
      choose=()=>{if(valid()){ws.send({data:JSON.stringify({op:'watch',key:at.key,...spec})});arm()}}
      choose()
    })
    ws.onMessage(res=>{
      if(!valid())return
      arm()
      let p
      try{p=JSON.parse(res.data)}catch(_){return}
      if(p.ping)return
      if((p.symbol||'')!==(spec.symbol||'') || (spec.interval&&spec.interval!==p.interval))return
      if(!p.full&&!frame.state)return
      attempts=0
      frame=p.full?p:{...frame,...p}
      handle(frame)
    })
    ws.onClose(retry)
    ws.onError(()=>{if(valid()){retry();try{ws.close({code:4002})}catch(_){}}})
  }
  start()
  return control
}
function stop(page){
  page._hidden=true
  if(page._live){page._live.stop();page._live=null}
  if(page._timer){clearTimeout(page._timer);page._timer=null}
}
function notice(msg){wx.showToast({title:String(msg.message||msg).slice(0,70),icon:'none',duration:2800})}
function confirm(title,content,confirmText='确认'){
  return new Promise(resolve=>wx.showModal({title,content,confirmText,confirmColor:'#2962FF',success:r=>resolve(!!r.confirm),fail:()=>resolve(false)}))
}
async function configure(url,key){
  const at={url:address(url),key:String(key||'').trim()}
  const prev=settings()
  const r=await request('status',{},at)
  if(!r||!r.opend||typeof r.opend.connected!=='boolean'||!r.jobs)throw Error('网关返回的版本不兼容')
  wx.setStorageSync('aegis-endpoint',at.url)
  wx.setStorageSync('aegis-key',at.key)
  if(prev.url!==at.url||prev.key!==at.key)resetWorkspace()
  else invalidate()
  return r
}
function resetWorkspace(){
  if(app().live)app().live.stop()
  invalidate()
  Object.assign(app(),{group:'all',focus:'',cash:0,edit:'',order:[],workspace:(app().workspace||0)+1})
}
module.exports={request,home,write,settings,configure,invalidate,resetWorkspace,stream,stop,notice,confirm,app,address}

},
"utils/practice":function(module,exports,require){
const u=require('./ui')
const numbers=v=>Number(v).toFixed(3).replace(/\.?0+$/,'')
// The ledger stores integer microdollars. Round those integers before displaying cents.
function money(x,d=2){
 if(!u.finite(x))return '—'
 const scale=10**(6-d),n=Math.round(Math.abs(x)*1e6)
 return (x<0?'-':'')+'$'+u.fmt(Math.floor((n+scale/2)/scale)/10**d,d)
}
const change=(x,d=Math.abs(x)>0&&Math.abs(x)<.01?4:2)=>u.finite(x)?(x>0?'+':x<0?'-':'')+money(Math.abs(x),d):'—'
const amount=n=>money(n,n<.01&&n>0?4:2)
const quoted=n=>money(n,n>=1?2:4)
const denom=a=>a.kind==='stock'?'股票':'ETF'
function asset(a){
 if(!a)return {}
 return {...a,kindName:denom(a),ticker:a.market+' · '+denom(a),usd:quoted(a.price),delta:u.pct(a.move),
   tone:u.side(a.move),localPrice:u.price(a.local),unit:numbers(a.step/1000),limit:numbers(a.maxBuy||0),
   held:numbers(a.maxSell||0),spark:u.spark(a.trend),when:a.live?a.quoteAt.slice(11,19)+' 实时':a.day+(a.waiting?' 收盘参考':' 收盘')}
}
function matches(pool,query,kind){
 const s=String(query||'').trim().toUpperCase()
 const rank=['AAPL','QQQ','NVDA','SPY','TSLA','VOO','MSFT','GLD','RBLX','VKTX','510300.SH','3033.HK']
 const weight=q=>q.symbol===s?-10:q.maxSell>0?-5:rank.includes(q.symbol)?rank.indexOf(q.symbol):100
 return pool.filter(a=>(!kind||kind==='all'||a.kind===kind||(kind==='held'&&a.maxSell>0))
  &&(!s||(a.symbol+' '+a.name+' '+a.group).toUpperCase().includes(s))).sort((a,b)=>weight(a)-weight(b)||a.symbol.localeCompare(b.symbol))
}
function events(rows){
 return rows.map(t=>({...t,stamp:t.time.slice(5,16).replace('T',' '),quantity:t.qty?numbers(t.qty):'',
  priceText:t.price?money(t.price,4):'',when:t.quoteAt?'盘中 '+t.quoteAt.slice(5,19).replace('T',' '):t.day,cashText:money(t.cash),effect:change(t.delta),reason:t.why||t.source,
  tone:t.side==='buy'?'rise':t.side==='sell'?'fall':'amber',fees:amount(t.fee),caption:t.side==='gift'?'入账':t.day}))
}
function wallet(a){
 if(!a.active)return a
 return {...a,nav:money(a.equity),pnl:change(a.profit),pct:u.pct(a.ret),tone:u.side(a.profit),available:money(a.cash),
  held:money(a.marketValue),closed:change(a.realized),open:change(a.unrealized),feesText:amount(a.fees+a.slip),
  draw:u.pct(a.drawdown),history:events(a.history),positions:a.positions.map(p=>({...p,
    tone:u.side(p.pnl),quantity:numbers(p.qty),pnlText:change(p.pnl),pct:u.pct(p.ret),avgText:money(p.avg,4),
    mark:quoted(p.price),value:money(p.marketValue),weight:u.pct(p.marketValue/a.equity,1).replace('+','')}))}
}
function preview(q){
 return {...q,start:money(q.before),end:money(q.after),feesText:amount(q.fees),slipText:amount(q.slip),
  orders:q.orders.map(x=>({...x,tone:x.side==='buy'?'rise':'fall',quantity:numbers(x.qty),fill:money(x.price,4),
   referenceText:money(x.reference,4),when:x.quoteAt?'盘中 '+x.quoteAt.slice(5,19).replace('T',' '):x.day+' 收盘',cashText:change(x.delta),feeText:amount(x.fee)})),
  targets:q.targets.map(t=>({...t,pct:u.pct(t.weight,1).replace('+',''),value:money(t.budget)}))}
}
function part(q,side,p){
 const total=Math.round(1000*(side==='sell'?q.maxSell:q.maxBuy))
 return numbers(Math.floor(total*p/100/q.step)*q.step/1000)
}
function calc(q,n,side){
 if(q.staleHolding)return {price:'—',total:'—',fee:'—',error:q.note}
 if(q.waiting)return {price:'—',total:'—',fee:'—',error:'等待有效的富途实时报价，暂不可交易'}
 const buy=side==='buy',qty=Number(n),milli=Math.round(qty*1000)
 const bps=Math.round((q.slipRate??.0015)*1e4)
 const price=Math.floor((Math.round(q.price*1e6)*(10000+(buy?bps:-bps))+5000)/10000)
 const gross=Math.floor((price*milli+500)/1000)
 const fee=Math.floor((gross*Math.round((q.feeRate??.0008)*1e4)+5000)/10000)
 const cash=(gross+(buy?fee:-fee))/1e6
 return {price:money(price/1e6,4),total:amount(qty>0?cash:0),fee:amount(qty>0?fee/1e6:0),
  error:n===''?'':!(/^(?:0|[1-9]\d{0,8})(?:\.\d{1,3})?$/.test(n))||qty<=0?'请输入有效股数':
  milli%q.step?'最小交易单位为 '+numbers(q.step/1000)+' 股':buy&&q.note?q.note:
  qty>(buy?q.maxBuy:q.maxSell)?(buy?'可用虚拟资金不足':'可卖股数不足'):''}
}
module.exports={numbers,asset,matches,events,wallet,preview,part,calc,money,quoted}

},
"utils/quote":function(module,exports,require){
const u=require('./ui')
function headline(asset,live){
  const q=live||asset.quote||{},p=q.last,prev=q.prev,change=u.finite(p)&&u.finite(prev)?p-prev:null
  const fields=[['最高',q.high],['今开',q.open],['成交量',q.vol],['最低',q.low],['昨收',prev],['成交额',q.turnover]]
  return {
    name:u.name(asset),symbol:asset.symbol,venue:u.venue(asset),market:asset.market,region:u.region(asset),
    unit:asset.currency,prev:u.finite(prev)?prev:null,side:u.side(change),last:u.price(p),diff:u.signed(change,p<100?3:2),percent:u.pct(q.delta),
    time:live?(q.time||'报价时间待确认'):asset.day||'尚无收盘价',
    source:live?(q.suspended?'停牌':'富途报价'):'复权收盘',isLive:!!live,
    values:fields.map(([label,n],idx)=>({label,side:[0,1,3].includes(idx)&&u.finite(n)&&prev?u.side(n-prev):'',
      value:idx===2||idx===5?u.qty(n):u.price(n)}))
  }
}
function depth(book){
  const bids=book&&book.bids||[],asks=book&&book.asks||[]
  const buy=bids.reduce((s,r)=>s+r[1],0),sell=asks.reduce((s,r)=>s+r[1],0)
  const max=Math.max(1,...bids.concat(asks).map(r=>r[1]))
  const sum=buy+sell,ratio=sum?buy/sum:0
  const format=a=>a?{p:u.price(a[0]),v:u.qty(a[1]),n:u.qty(a[2]),width:(a[1]/max*100).toFixed(2)}:{p:'—',v:'—',n:'—',width:0}
  return {ready:!!sum,ratio:(ratio*100).toFixed(2),pct:sum?u.pct(ratio,1).replace('+',''):'—',
    inverse:sum?u.pct(1-ratio,1).replace('+',''):'—',buy:u.qty(buy),sell:u.qty(sell),
    time:[book&&book.askAt||'',book&&book.bidAt||''].sort()[1],
    count:Math.max(bids.length,asks.length),
    rows:[0,1,2,3,4].map(i=>({id:i+1,b:format(bids[i]),a:format(asks[i])}))}
}
function tape(raw,direction){
  return raw.filter(x=>!direction||x[3]===direction).slice(0,100).map(row=>{
    const [time,p,v,d,seq,type]=row
    return {seq,day:time.slice(0,10),time:time.slice(11,23),price:u.price(p),volume:u.qty(v),
      side:d==='BUY'?'rise':d==='SELL'?'fall':'flat',label:d==='BUY'?'↑ 买入':d==='SELL'?'↓ 卖出':'– 中性',type}
  })
}
function signal(h,a){
  const j=h.diag.findIndex(r=>r['代码']===a.symbol),x=h.diag[j]
  if(!x)return {rank:'—',status:a.watch_only?'仅自选观察':'防御资产',lines:[],reason:a.watch_only?'加入轮动池后参与选股及回测':'用于配置策略的剩余资金'}
  return {status:x['风控状态'],reason:x['诊断明细'],rank:(j+1)+' / '+h.diag.length,
    lines:[['目标仓位',u.pct(x['目标权重'],1).replace('+','')],['动量得分',u.signed(x['动量得分'],4)],['均线偏离',x['MA20偏离']],
      ['吊灯止损 ¥',u.price(x['吊灯止损线'])],['年化波动',u.pct(x['年化波动率']).replace('+','')],['QDII 溢价',x['QDII溢价']]]
      .map(b=>({k:b[0],v:b[1]}))}
}
module.exports={headline,depth,tape,signal}

},
"utils/ui":function(module,exports,require){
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

},
"pages/analysis/index":function(module,exports,require){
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

},
"pages/groups/index":function(module,exports,require){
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

},
"pages/market/index":function(module,exports,require){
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

},
"pages/paper/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net'),f=require('../../utils/practice')
const rt=require('../../utils/intraday')
const title={home:'模拟交易',choose:'选择证券',trade:'模拟下单',strategy:'量化策略',review:'确认模拟交易',auto:'自动交易'}
const formatAuto=auto=>({...auto,retry:auto.retryAt?auto.retryAt.slice(5,16).replace('T',' '):'',
 ...rt.describe(auto),
 history:(auto.history||[]).map((e,i)=>({...e,key:i+'-'+e.time,stamp:e.time.slice(5,16).replace('T',' ')}))})
const start=()=>({place:'home',title:title.home,busy:true,sending:false,error:'',a:{active:false},job:{},asof:'',
  hot:[],sections:[['positions','持仓'],['trades','成交'],['history','资金流水']],section:'positions',trades:[],
  filters:[['all','全部'],['stock','股票'],['etf','ETF'],['held','持仓']],filter:'all',query:'',choices:[],
  count:0,more:false,side:'buy',amount:'',calc:{},q:{},percent:0,options:[],strategy:{},offline:false,
  auto:{enabled:false,history:[]},autoStrategy:{},interval:5,periods:[[1,'每日'],[5,'5 交易日'],[20,'20 交易日']],
  ...rt.defaults({}),probed:'',probing:false,linkOK:false,minutesList:[5,15,30],riskFields:rt.fields,
  scope:'cash',review:{},last:'',showRules:false,total:0,target:'',canFind:false,remaining:false})
Page({
 data:{...u.flags(),...start()},
 onLoad(o){this.startSymbol=String(o.symbol||'');this.startMode=String(o.mode||'');this.epoch=0;this.pool=[];this.openAt=null},
 onShow(){
  this._hidden=false
  if(this.space!==(net.app().workspace||0)){
   this.space=net.app().workspace||0;this.pool=[];this.intent=null;this.selection=null;this.synced=null
   this.setData(start())
  }
  this.setData(u.flags());this.load()
 },
 onHide(){this.epoch++;this.choiceTask=null;this.setData({sending:false});net.stop(this)},
 onUnload(){this.onHide()},
 onPullDownRefresh(){this.load().finally(()=>wx.stopPullDownRefresh())},
 settings(){u.tab('settings')},
 go(place,extra={}){
  this.setData({place,title:title[place],error:'',...extra})
  wx.pageScrollTo({scrollTop:0,duration:0})
 },
 back(){
  if(this.data.sending)return
  const p=this.data.place
  if(p==='home'){u.back();return}
  if(p==='review'){this.go(this.intent.mode==='manual'?'trade':'strategy');return}
  if(p==='choose'&&this.previous==='trade'){this.go('trade');return}
  this.go('home')
 },
 async load(claim=false,background=false){
  if(this.data.sending)return
  const id=++this.epoch
  this.backgroundRead=background?id:0
  clearTimeout(this._timer)
  this.setData({error:'',busy:!this.pool.length,sending:true})
  try{
   const d=await net.request(claim===true?'paperClaim':'paperState')
   if(this._hidden||id!==this.epoch)return
   if(!d.selection||!d.strategies||!d.version||!d.auto)throw Error('请更新电脑端的 Aegis 网关后重试')
   const changed=this.synced&&this.synced!==d.version
   const newChoice=this.selection&&this.selection.version!==d.selection.version
   const options=d.strategies,strategy=options.find(i=>i.key===d.selection.mode)
   const toggled=this.data.auto.enabled!==d.auto.enabled
   if(toggled||!d.auto.enabled)this.watched=null
   const keep=this.data.place==='auto'&&!newChoice&&!toggled&&!d.auto.enabled&&this.data.autoStrategy.key
   const autoStrategy=keep?this.data.autoStrategy:strategy
   this.autoSnapshot=JSON.stringify(d.auto)
   this.synced=d.version;this.selection=d.selection
   this.pool=d.quotes.map(q=>({...q,feeRate:d.fee,slipRate:d.slip}))
   const a=f.wallet(d.account),chosen=this.pool.find(r=>r.symbol===this.startSymbol)
   const previous=this.data.a
   let last=this.data.last
   if(toggled&&previous.active)last=d.auto.enabled?'另一端已开启自动交易':'另一端已关闭自动交易'
   else if(changed&&a.active&&previous.active&&previous.revision!==a.revision)last=d.auto.enabled&&a.history[0]&&a.history[0].automatic?'已同步自动交易结果':'已同步另一端的账户变动'
   else if(newChoice)last='已同步另一端的量化设置'
   if(background&&a.active&&previous.active&&a.history.length===150){
    const old=previous.history||[]
    const overlap=old.findIndex(t=>t.id===a.history[a.history.length-1].id)
    if(overlap>=0)a.history=a.history.concat(old.slice(overlap+1))
   }
   const hot=['AAPL','QQQ','NVDA'].map(s=>this.pool.find(r=>r.symbol===s)).filter(Boolean).map(f.asset)
   this.setData({a,asof:d.asof,hot,workspace:d.workspace,job:d.refresh||{},total:this.pool.length,target:chosen?chosen.symbol:'',options,strategy,
    auto:formatAuto(d.auto),autoStrategy,...(keep?{}:rt.defaults(d.auto)),
    scope:d.selection.scope,last,offline:false,busy:false,error:'',remaining:a.history.length>=150&&a.history[a.history.length-1].id>1,
    trades:a.history.filter(t=>t.side==='buy'||t.side==='sell')})
   if(d.created)net.notice('已到账 1,000 虚拟美元')
   if(!a.active){if(this.data.place!=='home')this.go('home');return}
   if(this.startSymbol||this.startMode){
    const route=this.startMode;this.startSymbol='';this.startMode=''
    if(chosen)this.openTrade(chosen,'buy')
    else if(route&&d.auto.enabled)this.go('auto')
    else if(route)this.go('strategy',{strategy:options.find(i=>i.key===route)||strategy})
    else{this.go('home');net.notice('暂无该标的的有效行情')}
   }else if(this.data.place==='review'){
    if(changed){
     const item=this.pool.find(x=>x.symbol===this.data.q.symbol)
     if(this.intent&&this.intent.mode==='manual'&&item)this.resumeTrade(item)
     else this.go(d.auto.enabled?'auto':'strategy')
     this.intent=null
     this.setData({review:{},error:'账户、策略或行情已更新，请重新预览。'})
     net.notice('内容有变化，请核对后重新预览')
    }
   }else if(this.data.place==='trade'){
    const q=this.pool.find(x=>x.symbol===this.data.q.symbol)
    if(q&&background&&!changed){
     const item=f.asset(q)
     this.setData({q:item,calc:f.calc(item,this.data.amount,this.data.side)})
    }else if(q)this.resumeTrade(q)
    else this.go('home')
   }else if(this.data.place==='choose')this.filterRows()
   else if(this.data.place==='strategy'&&d.auto.enabled)this.go('auto')
   else if(this.data.place==='strategy'&&newChoice)net.notice('已同步另一端的策略和资金范围')
  }catch(e){if(id===this.epoch){this.setData({offline:true});u.message(this,e)}}
  finally{if(id===this.epoch){this.backgroundRead=0;this.setData({sending:false,busy:false});this.watch()}}
 },
 resumeTrade(item){
  const q=f.asset(item),{amount,side}=this.data
  this.go('trade',{q,amount,side,calc:f.calc(q,amount,side),percent:0})
  this.subscribe()
 },
 claim(){if(!this.data.a.active)this.load(true)},reload(){this.load()},
 async refresh(){
  if(this.data.job.active||this.data.sending)return
  this.setData({sending:true,error:''})
  try{
   const job=await net.request('paperRefresh')
   if(this._hidden)return
   this.setData({job});this.watch()
  }catch(e){u.message(this,e)}
  finally{this.setData({sending:false})}
 },
 watch(){
  if(this._hidden)return
  clearTimeout(this._timer)
  this._timer=setTimeout(async()=>{
   if(this._hidden)return
   if(this.data.sending||this.choiceTask){this.watch();return}
   const id=this.epoch
   try{
    const d=await net.request('paperVersion')
    if(this._hidden||id!==this.epoch||this.data.sending||this.choiceTask)return
    if(this.data.job.active&&!d.refresh.active)net.notice(d.refresh.message)
    this.subscribe()
    const l=d.auto&&d.auto.live,prev=this.data.auto.live
    const requote=l&&(!prev||prev.serial!==l.serial||prev.connected!==l.connected||
     l.rows.some((r,i)=>!prev.rows[i]||r.eligible!==prev.rows[i].eligible))
    if(this.data.offline||d.version!==this.synced||requote){await this.load(false,true);return}
    if(d.auto&&JSON.stringify(d.auto)!==this.autoSnapshot){
     this.autoSnapshot=JSON.stringify(d.auto)
     this.setData({auto:formatAuto(d.auto)})
    }
    if(JSON.stringify(d.refresh)!==JSON.stringify(this.data.job))this.setData({job:d.refresh})
   }catch(e){if(!this._hidden&&id===this.epoch&&!this.data.offline)this.setData({offline:true})}
   finally{if(id===this.epoch)this.watch()}
  },this.data.offline?4500:this.data.auto.intraday?1250:2200)
 },
 subscribe(){
  const {place,auto,q}=this.data
  if(this._hidden||place!=='trade'||!auto.intraday||!q.symbol)return
  if(this.watched===q.symbol&&Date.now()-this.watchAt<60000)return
  this.watched=q.symbol;this.watchAt=Date.now()
  net.request('paperWatch',{symbol:q.symbol}).catch(e=>{if(!this._hidden&&this.data.auto.intraday)net.notice(e)})
 },
 section(e){this.setData({section:u.value(e)})},
 async older(){
  if(this.data.sending||!this.data.remaining)return
  const old=this.data.a.history
  this.setData({sending:true})
  try{
    const d=await net.request('paperHistory',{before:old[old.length-1].id})
    if(this._hidden)return
    const history=old.concat(f.events(d.history))
    this.setData({'a.history':history,trades:history.filter(t=>['buy','sell'].includes(t.side)),remaining:d.history.length===150})
  }catch(e){net.notice(e)}finally{this.setData({sending:false})}
 },
 choose(e){
  this.previous=this.data.place
  const side=u.value(e)||this.data.side
  this.go('choose',{side,filter:side==='sell'?'held':'all',query:''})
  this.filterRows()
 },
 filterRows(showMore=false){
  const {query,filter}=this.data,rows=f.matches(this.pool,query,filter)
  this.limit=showMore?(this.limit||18)+30:18
  const canFind=/^[A-Z][A-Z0-9]{0,7}(-[A-Z]{1,2})?$/.test(query.trim().toUpperCase())&&!this.pool.some(r=>r.symbol===query.trim().toUpperCase())
  this.setData({choices:rows.slice(0,this.limit).map(v=>({...f.asset({...v,trend:[]})})),canFind,count:rows.length,more:rows.length>this.limit})
 },
 showMore(){this.filterRows(true)},
 query(e){this.setData({query:e.detail.value,error:''});this.filterRows()},
 reset(){this.setData({query:'',error:''});this.filterRows()},
 filter(e){this.setData({filter:u.value(e)});this.filterRows()},
 async find(){
  if(this.data.sending)return
  const symbol=this.data.query.trim().toUpperCase()
  this.setData({sending:true,error:''})
  try{
   const q=await net.request('paperFind',{symbol})
   if(this._hidden||this.data.place!=='choose')return
   this.startSymbol=q.symbol
   this.setData({sending:false});await this.load()
  }catch(e){u.message(this,e)}finally{this.setData({sending:false})}
 },
 select(e){
  const q=this.pool.find(x=>x.symbol===u.value(e));if(!q)return
  if(!this.data.a.active){this.startSymbol=q.symbol;this.setData({target:q.symbol});net.notice('开户后可交易 '+q.symbol);return}
  this.openTrade(q,this.data.place==='home'?'sell':this.data.side)
 },
 openTrade(o,side){
  const q=f.asset(o)
  this.go('trade',{q,side,amount:'',calc:f.calc(q,'',side),percent:0})
  this.subscribe()
 },
 direction(e){this.openTrade(this.data.q,u.value(e))},
 change(amount,percent=0){this.setData({amount,percent,calc:f.calc(this.data.q,amount,this.data.side),error:''})},
 type(e){this.change(String(e.detail.value).trim())},
 adjust(e){
  const n=Math.round(1000*Number(this.data.amount||0))
  this.change(f.numbers(Math.max(0,(Number.isFinite(n)?n:0)+this.data.q.step*Number(u.value(e)))/1000))
 },
 portion(e){
  const percent=Number(u.value(e))
  this.change(f.part(this.data.q,this.data.side,percent),percent)
 },
 strategy(){if(this.data.auto.enabled)this.automation();else this.go('strategy')},
 async automation(){
  if(this.choiceTask&&!(await this.choiceTask))return
  if(!this.data.a.active||this._hidden)return
  this.go('auto',{autoStrategy:this.data.strategy,...rt.defaults(this.data.auto),probed:'',linkOK:false})
 },
 autoPick(e){
  if(this.data.sending||this.data.auto.enabled)return
  const autoStrategy=this.data.options.find(i=>i.key===u.value(e))
  if(autoStrategy)this.setData({autoStrategy})
 },
 frequency(e){
  if(!this.data.sending&&!this.data.auto.enabled)this.setData({interval:Number(u.value(e))})
 },
 executionPick(e){
  if(!this.data.auto.enabled&&!this.data.sending)this.setData({execution:u.value(e),error:''})
 },
 minutePick(e){
  if(!this.data.auto.enabled&&!this.data.sending)this.setData({minutes:Number(u.value(e))})
 },
 riskInput(e){
  if(!this.data.auto.enabled)this.setData({['risk.'+u.value(e)]:String(e.detail.value),error:''})
 },
 async probe(){
  if(this.data.probing||this.data.auto.enabled)return
  const space=this.space
  this.setData({probing:true,linkOK:false,probed:'正在检查…'})
  try{
   const p=await net.request('paperProbe')
   if(this.space===space)this.setData({probed:rt.report(p),linkOK:p.connected&&p.markets.length>0})
  }catch(e){if(this.space===space)this.setData({probed:e.message})}
  finally{if(this.space===space)this.setData({probing:false})}
 },
 async autoStart(){
  if(this.data.auto.enabled||this.data.sending||this.granting||this._hidden)return
  if(this.data.offline){await this.load();return}
  const {autoStrategy,interval}=this.data,version=this.synced
  let parameters
  if(this.data.execution==='live'){
   try{parameters=rt.params(this.data)}
   catch(e){this.setData({error:e.message});net.notice(e.message);return}
  }
  this.granting=true
  try{
   const ok=await net.confirm('开启自动交易',parameters?rt.grant(autoStrategy.title,parameters):
    autoStrategy.title+' · 每 '+interval+' 个交易日调仓，每日收盘检查止损。首次按最新可用收盘执行。授权管理全部模拟持仓，含手动买入，后续无需逐笔确认。电脑端服务需保持运行。','确认开启')
   if(!ok||this._hidden||this.data.place!=='auto')return
   if(this.synced!==version){net.notice('账户已更新，请重新确认');return}
   await this.setAuto({enabled:true,mode:autoStrategy.key,scope:'all',interval,version,...parameters})
  }finally{this.granting=false}
 },
 async autoStop(){
  if(this.data.sending&&this.backgroundRead===this.epoch){
   // An inflight quote refresh must not swallow a tap on the stop control.
   this.epoch++;this.setData({sending:false})
  }
  if(this.data.auto.enabled)await this.setAuto({enabled:false})
 },
 async setAuto(payload){
  if(this.data.sending||this._hidden)return
  const id=++this.epoch
  clearTimeout(this._timer)
  this.setData({sending:true,error:''})
  try{
   const r=await net.request('paperAuto',payload)
   if(this._hidden||id!==this.epoch)return
   this.autoSnapshot=JSON.stringify(r.auto)
   this.watched=null
   this.setData({auto:formatAuto(r.auto),...rt.defaults(r.auto),probed:'',linkOK:false,last:''})
   net.notice(r.auto.enabled?'自动交易已开启':'已关闭，保留持仓')
  }catch(e){if(!this._hidden)net.notice(e)}
  finally{
   if(id===this.epoch&&!this._hidden){
    this.setData({sending:false})
    await this.load(false,true)
   }
  }
 },
 strategyPick(e){this.pick(u.value(e),this.data.scope)},
 scope(e){this.pick(this.data.strategy.key,u.value(e))},
 pick(mode,scope){
  if(this.data.sending||this._hidden||this.data.auto.enabled)return
  const strategy=this.data.options.find(x=>x.key===mode)
  if(!strategy)return
  this.setData({strategy,scope,error:''})
  if(this.choiceTask)return this.choiceTask
  if(mode===this.selection.mode&&scope===this.selection.scope)return
  const id=this.epoch
  const task=(async()=>{
   try{
    while(this.selection.mode!==this.data.strategy.key||this.selection.scope!==this.data.scope){
     const r=await net.request('paperStrategy',{mode:this.data.strategy.key,scope:this.data.scope,version:this.selection.version})
     if(id!==this.epoch||this._hidden)return false
     this.selection=r.selection
     if(this.synced===r.previousVersion)this.synced=r.version
     else{await this.load(false,true);net.notice('账户已更新，请重新核对');return false}
    }
    return true
   }catch(e){
    if(id===this.epoch&&!this._hidden){await this.load(false,true);net.notice(e)}
    return false
   }
  })()
  this.choiceTask=task
  task.then(()=>{if(this.choiceTask===task)this.choiceTask=null})
  return task
 },
 rules(){this.setData({showRules:!this.data.showRules})},
 async preview(){
  if(this.choiceTask&&!(await this.choiceTask))return
  const {a,place,sending,calc,q,side,amount,strategy,scope}=this.data
  if(sending||!a.active||this._hidden||!['trade','strategy'].includes(place))return
  if(this.data.offline){await this.load();return}
  if(place==='strategy'&&(strategy.key!==this.selection.mode||scope!==this.selection.scope)){
   if(!(await this.pick(strategy.key,scope)))return
  }
  if(place==='trade'&&(!amount||calc.error)){net.notice(calc.error||'请输入股数');return}
  const intent=place==='trade'?{mode:'manual',symbol:q.symbol,side,quantity:amount}:{mode:strategy.key,scope}
  this.setData({sending:true,error:''})
  try{
   const d=await net.request('paperPlan',{intent,revision:a.revision,version:this.synced})
   if(this._hidden)return
   this.intent=intent
   this.go('review',{review:f.preview(d)})
  }catch(e){this.setData({error:e.message});net.notice(e)}
  finally{this.setData({sending:false})}
 },
 async confirm(){
  const r=this.data.review
  if(this.data.offline){await this.load();return}
  if(this.data.sending||!r.orders.length||!this.intent)return
  this.setData({sending:true,error:''})
  const payload={ticket:r.ticket,intent:this.intent,revision:r.revision,version:this.synced}
  try{
   const d=await net.request('paperTrade',payload)
   if(this._hidden)return
   this.intent=null
   const last=(d.replayed?'已核对原成交':'模拟成交 '+d.count+' 笔')+' · '+d.source
   // The receipt precedes the new snapshot. Do not momentarily display the old positions.
   this.pool=[]
   this.go('home',{section:'positions',busy:true,sending:false,last,review:{},a:{active:false},trades:[]})
   await this.load()
  }catch(e){this.setData({error:e.message});net.notice(e)}
  finally{this.setData({sending:false})}
 }
})

},
"pages/portfolio/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net')
const colors=['#5082ff','#f7ae5f','#11b395','#8d7cec','#58aab9','#c486ab']
function summary(a,h){
  const title=id=>u.name(h.assets.find(x=>x.symbol===id)||{symbol:id})
  const positions=a.positions.map(r=>({symbol:r['代码'],name:title(r['代码']),price:u.price(r['最新价(CNY)']),
    cost:u.price(r['成本价(CNY)']),shares:r['持有份额'],weight:r['当前权重'],value:u.fmt(r['当前市值(CNY)']),
    pnl:u.signed(r['浮动盈亏(CNY)']),side:u.side(r['浮动盈亏(CNY)']),pct:r['收益率']}))
  const orders=a.orders.map((r,i)=>({id:i,symbol:r['代码'],name:title(r['代码']),type:r['操作'],pct:r['目标权重'],shares:r['建议股数/份数'],
    amount:u.fmt(Math.abs(r['预计成交额(CNY)'])),side:r['操作']==='卖出'?'fall':r['操作']==='买入'?'rise':'muted',why:r['说明']}))
  let cumulative=0
  const targets=Object.entries(a.weights).filter(([,v])=>v>0).sort((a,b)=>b[1]-a[1]).map(([id,v],i)=>{
    cumulative+=v
    return {symbol:id,name:title(id),p:u.pct(v,1).replace('+',''),size:(100*v).toFixed(3),color:colors[i%colors.length],amt:u.fmt(v*a.equity)}
  })
  if(cumulative<.9999)targets.push({symbol:'',name:'现金',p:u.pct(1-cumulative,1).replace('+',''),size:(100*(1-cumulative)).toFixed(3),color:'#687187',amt:u.fmt(a.equity*(1-cumulative))})
  return {positions,orders,targets,equity:u.fmt(a.equity),cash:u.fmt(a.cash),amount:u.fmt(a.total),profit:u.signed(a.profit),
    side:u.side(a.profit),pct:a.basis?u.pct(a.profit/a.basis):'—',sells:u.fmt(a.sells),buys:u.fmt(a.buys),balance:u.fmt(a.available),
    threshold:u.fmt(a.threshold),blocked:a.blocked.join('、'),forced:a.forced.join('、'),missing:a.missing.join('、')}
}
const units=v=>/^(?:0|[1-9]\d*)(?:\.\d+)?$/.test(String(v))&&Number.isFinite(+v)
Page({
 data:{...u.flags(),busy:true,error:'',tab:'positions',tabs:[['positions','持仓'],['orders','调仓清单'],['targets','目标配置']],
   edit:false,choosing:false,query:'',saving:false,demo:false,items:[],candidates:[],cash:'',a:{},date:'',issue:''},
 onShow(){
   this._hidden=false;this.setData(u.flags())
   if(this.workspace!==(net.app().workspace||0)){
     this.workspace=net.app().workspace||0
     this.home=this.lastPreview=null
     this.setData({edit:false,choosing:false,demo:false,items:[],candidates:[],issue:'',a:{},cash:'',error:'',busy:true})
   }
   if(!this.data.edit)this.load()
 },
 onHide(){net.stop(this)},onUnload(){net.stop(this)},
 onPullDownRefresh(){(this.data.edit?Promise.resolve():this.load()).finally(()=>wx.stopPullDownRefresh())},
 async load(){
   try{
     const h=await net.home(true),cash=net.app().cash||0
     const a=cash?await net.request('preview',{rows:h.ledger,cash}):h.account
     if(this._hidden)return
     this.home=h
     this.setData({a:summary(a,h),busy:false,demo:false,error:'',date:h.strategyDate||'待同步',issue:h.ledgerError||''})
   }catch(e){u.message(this,e)}
 },
 tab(e){this.setData({tab:u.value(e)})},
 open(e){const id=u.value(e);if(id)u.open(id)},
 edit(){
   if(!this.home||this.data.issue)return
   const h=this.home,lookup=sym=>h.assets.find(a=>a.symbol===sym)
   if(!this.data.demo){
     this.setData({items:h.ledger.map(r=>({symbol:r.symbol,name:u.name(lookup(r.symbol)||r),shares:String(r.shares),cost:String(r.avg_cost_cny)})),
       cash:String(net.app().cash||'')})
   }
   this.setData({edit:true,choosing:false,query:'',error:''});wx.pageScrollTo({scrollTop:0,duration:0})
 },
 choose(){
   const existing=this.data.items.map(x=>x.symbol)
   this.pool=this.home.assets.filter(x=>!x.watch_only&&!existing.includes(x.symbol)).map(x=>({name:u.name(x),symbol:x.symbol,p:u.price(x.cny)}))
   this.setData({choosing:true,query:'',candidates:this.pool})
 },
 filter(e){const query=e.detail.value;this.setData({query,candidates:this.pool.filter(a=>(a.name+a.symbol).toUpperCase().includes(query.trim().toUpperCase()))})},
 add(e){
   const symbol=u.value(e),a=this.home.assets.find(x=>x.symbol===symbol)
   this.setData({items:[{symbol,name:u.name(a),shares:'',cost:''},...this.data.items],choosing:false})
 },
 remove(e){this.setData({items:this.data.items.filter(x=>x.symbol!==u.value(e))})},
 update(e){
   const k=u.value(e)
   this.setData({[k]:e.detail.value})
 },
 cancel(){
   if(this.data.saving)return
   if(this.data.choosing){this.setData({choosing:false});return}
   if(this.data.edit){this.setData({edit:false,error:''});if(this.data.demo&&this.lastPreview)this.setData(this.lastPreview);return}
   this.load()
 },
 async submit(e){
   if(this.data.saving||!this.home)return
   const demo=u.value(e)==='preview',items=this.data.items,cash=this.data.cash||'0'
   if(!units(cash)||+cash>1e15)return net.notice('请填写有效的可用现金')
   const invalid=items.find(r=>!units(r.shares)||+r.shares<=0||!units(r.cost))
   if(invalid)return net.notice(invalid.symbol+' 请填写正份额和非负成本，空仓请移除该行')
   const rows=items.map(r=>({symbol:r.symbol,shares:+r.shares,avg_cost_cny:+r.cost}))
   const empty=!rows.length&&this.home.ledger.length>0
   if(!demo&&!await net.confirm(empty?'清空持仓台账':'保存持仓台账',empty?'将清空本机的全部持仓记录。':'将 '+rows.length+' 行持仓写入电脑台账。现金仅用于本次试算。',empty?'清空':'保存'))return
   this.setData({saving:true,error:''})
   try{
     if(demo){
       const a=await net.request('preview',{rows,cash:+cash})
       this.lastPreview={cash:this.data.cash,items:items.map(r=>({...r}))}
       this.setData({demo:true,edit:false,a:summary(a,this.home),tab:'orders'})
     }else{
       await net.write('save',{rows,cash:+cash,revision:this.home.ledgerRevision,confirmEmpty:empty})
       net.app().cash=+cash
       this.setData({demo:false,edit:false,tab:'positions',busy:true})
       await this.load()
       net.notice('已保存至本机台账')
     }
     wx.pageScrollTo({scrollTop:0,duration:0})
   }catch(err){this.setData({error:err.message});net.notice(err)}
   finally{this.setData({saving:false})}
 },
 practice(){wx.navigateTo({url:'/pages/paper/index'})},
 settings(){u.tab('settings')},research(){u.tab('research')}
})

},
"pages/quote/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net'),Q=require('../../utils/quote'),chart=require('../../utils/chart')
const frames=['1','3','5','15','30','60']
Page({
 data:{...u.flags(),busy:true,error:'',title:'报价',quote:{},status:'OpenD 未连接',connected:false,
   cycle:'D',periods:[['rt','分时'],['D','日K'],['W','周K'],['M','月K'],['1','1分'],['5','5分'],['15','15分']],
   more:'更多',tab:'book',tabs:[['book','五档盘口'],['ticks','逐笔成交'],['signal','策略信号']],
   level:Q.depth(),ticks:[],dir:'',filters:[['','全部'],['BUY','买入'],['SELL','卖出']],
   issueBook:'',issueTape:'',star:false,chartNote:'',chartStatus:'',chartError:'',reading:'',legend:[],
   expanded:false,ma:true,boll:false,osc:false,stop:false,stopNow:'',src:'daily',stamp:'',days:'',zoom:'',isDefense:false,watchOnly:false},
 onLoad(o){this.id=String(o.symbol||'QQQ');this.cycle='D';this.zoom=74;this.offset=0;this.history={};this.daybars={};this.epoch=0;this.lastInterval=1},
 onShow(){this._hidden=false;this.setData(u.flags());this.reload()},
 onReady(){this.draw()},
 onResize(){this.setData(u.flags(),()=>this.draw())},
 onHide(){net.stop(this);clearTimeout(this.hold);clearTimeout(this.dismiss);this.epoch++},
 onUnload(){this.onHide()},
 async reload(){
   try{
     const h=await net.home()
     if(this._hidden)return
     this.home=h
     const order=(net.app().order||[]).filter(s=>h.assets.some(a=>a.symbol===s))
     this.order=order.includes(this.id)&&order.length>1?order:h.assets.map(a=>a.symbol)
     this.jump(this.id)
   }catch(e){u.message(this,e)}
 },
 jump(id){
   const a=this.home.assets.find(x=>x.symbol===id)
   if(!a){this.setData({error:'标的已移出自选',busy:false});return}
   clearTimeout(this.hold);this.cross=null;this.frame={};this.model=null;this.offset=0;this.id=id;this.asset=a;this.epoch++;this.forceHistory=false
   net.app().focus=id
   this.setData({busy:false,error:'',quote:Q.headline(a),signal:Q.signal(this.home,a),days:this.home.strategyDate||'待同步',
     title:u.name(a),star:u.saved().includes(id),level:Q.depth(),ticks:[],issueBook:'',issueTape:'',stamp:'',zoom:'',
     status:a.futu?'OpenD 未连接':'当前市场未接入 OpenD',connected:false,watchOnly:!!a.watch_only,isDefense:id===this.home.defense,
     chartStatus:'正在加载…',chartError:'',legend:[],reading:'',dir:'',symbol:id})
   this.listen();this.plot()
 },
 listen(){
   const symbol=this.id,interval=frames.includes(this.cycle)?Number(this.cycle):this.lastInterval
   this.lastInterval=interval
   const receive=f=>{
     if(this._hidden||this.id!==symbol)return
     const old=this.frame
     this.frame=f
     const issues=f.issues||{}
     const live=f.connected&&f.quotes&&f.quotes[symbol]
     const changes={status:issues.QUOTE||f.detail,connected:f.connected,quote:Q.headline(this.asset,live),
       issueBook:issues.ORDER_BOOK||'',issueTape:issues.TICKER||''}
     if(!f.connected||old.book!==f.book)changes.level=Q.depth(f.connected&&f.book)
     if(!f.connected||old.ticks!==f.ticks)changes.ticks=Q.tape(f.connected?f.ticks||[]:[],this.data.dir)
     this.setData(changes)
     if(this.cycle==='rt'||frames.includes(this.cycle)){
       const part=this.cycle==='rt'?'points':'bars'
       if(old[part]!==f[part]||old.connected!==f.connected||old.issues!==f.issues)this.plot()
     }
   }
   const spec={symbol,interval}
   if(!this._live||!this._live.update(spec,receive))this._live=net.stream(spec,receive)
 },
 step(e){
   if(!this.order||!this.order.length)return
   this.jump(this.order[(this.order.indexOf(this.id)+Number(u.value(e))+this.order.length)%this.order.length])
 },
 star(){if(this.asset)this.setData({star:u.star(this.id)})},
 back(){u.back()},settings(){u.tab('settings')},market(){u.tab('market')},
 cycleTap(e){this.setCycle(String(u.value(e)))},
 more(){
   wx.showActionSheet({itemList:frames.map(v=>v+' 分钟'),success:r=>this.setCycle(frames[r.tapIndex])})
 },
 setCycle(v){
   this.cross=null;this.offset=0;this.cycle=v;this.forceHistory=false
   const extra=['3','30','60'].includes(v)
   this.setData({cycle:v,more:extra?v+'分':'更多',moreActive:extra,chartStatus:'正在加载…',chartError:'',reading:'',legend:[]})
   if(frames.includes(v)&&this.lastInterval!==+v){
     this.frame={...this.frame,bars:[],interval:+v,issues:{}}
     this.listen()
   }
   this.plot()
 },
 async plot(){
   const epoch=++this.epoch,id=this.id,v=this.cycle,f=this.frame||{},rt=v==='rt',intraday=rt||frames.includes(v)
   const fresh=()=>!this._hidden&&this.id===id&&this.epoch===epoch
   let rows,source,label,prev,stamp
   try{
     if(!intraday){
       if(!this.daybars[id]||this.daybars[id].asOf!==this.asset.day){
         const asOf=this.asset.day
         this.daybars[id]={...await net.request('daily',{symbol:id}),asOf}
       }
       if(!fresh())return
       rows=chart.daily(this.daybars[id].bars,v)
       source='daily';label='本地复权 · '+this.asset.currency;stamp=rows[rows.length-1][0]
     }else{
       const current=rt?f.points:(f.interval===+v?f.bars:null),key=rt?'RT_DATA':'K_'+v+'M'
       if(f.connected&&current&&current.length){
         rows=current;prev=rt?(current[current.length-1][4]||this.data.quote.prev):null
         source='opend';label=rt?'富途分时 · 以行情权限为准':'富途分钟 K · 前复权'
         stamp=rows[rows.length-1][0].slice(0,16)
       }else{
         const size=rt?1:+v,cache=id+'/'+size
         const reason=f.issues&&f.issues[key]
         if(f.connected&&!reason&&!this.forceHistory){
           this.model=null;this.setData({chartStatus:'等待 OpenD 返回行情',chartError:'',src:'opend',chartNote:'富途 OpenD',stamp:'',legend:[],reading:''});return
         }
         if(!this.history[cache]){
           this.setData({chartStatus:'读取最近已收盘交易日…',chartNote:'历史回看',stamp:'',src:'history'})
           this.history[cache]=net.request('history',{symbol:id,interval:size}).catch(e=>{delete this.history[cache];throw e})
         }
         const data=await this.history[cache]
         if(!fresh())return
         rows=rt?data.points:data.bars;prev=data.prev;stamp=data.day
         source='history';label=(reason?reason+' · ':'')+'历史回看 · Yahoo'
       }
     }
     if(!fresh())return
     if(!rows||!rows.length)throw Error('此周期暂无价格')
     this.model={kind:rt?'rt':'k',market:this.asset.market,prev,rows,lines:rt?[]:chart.averages(rows),
       stops:v==='D'?this.daybars[id].stops||[]:[]}
     this.setData({src:source,chartNote:label,stamp,chartStatus:'',chartError:'',intraday,
       historyMean:source==='history'&&rt},()=>this.draw())
   }catch(e){
     if(fresh()){
       this.model=null;this.setData({chartError:e.message,chartStatus:'',chartNote:intraday?'历史回看':'本地日线',stamp:'',legend:[],reading:''})
     }
   }
 },
 draw(){
   if(!this.model||this._hidden||this.data.chartError||this.data.chartStatus)return
   const m=this.model,rt=m.kind==='rt'
   this.offset=u.cap(this.offset,0,Math.max(0,m.rows.length-this.zoom))
   const n=m.rows.length-this.offset,b=rt?0:Math.max(0,n-this.zoom)
   if(!rt&&this.data.boll&&!m.boll)m.boll=chart.boll(m.rows)
   if(!rt&&this.data.osc&&!m.osc)m.osc=chart.macd(m.rows)
   const bars=m.rows.slice(b,n),lines=(!rt&&this.data.boll?m.boll:m.lines).map(a=>a.slice(b,n))
   const stops=this.data.stop?m.stops.slice(b,n):[],osc=!rt&&this.data.osc?m.osc.slice(b,n):[]
   chart.canvas(this,'quotation',(c,w,h)=>{
     if(m!==this.model)return
     const hit=chart.draw(c,w,h,{kind:m.kind,market:m.market,red:this.data.red,prev:m.prev,showMA:this.data.ma||this.data.boll,
       points:m.rows,bars,maLines:lines,stops,osc,cross:this.cross})
     if(!hit)return
     this.chartWidth=w
     const row=hit.row,ma=hit.ma
     const legend=rt?[{color:'#649bff',text:'价格 '+u.price(row[1])},{color:'#ffb34d',text:(this.data.historyMean?'估算均价 ':'均价 ')+u.price(row[2])},
        {color:'#97a5bb',text:'量 '+u.qty(row[3])}]:this.data.ma||this.data.boll?
        ma.map((n,i)=>({text:(this.data.boll?['中','上','下'][i]:'MA'+[5,10,20][i])+' '+u.price(n),color:chart.maColors[i]})):[{text:'成交量 '+u.qty(row[5]),color:'#98a4ba'}]
     const stamp=row[0].length>10?row[0].slice(5,16):row[0]
     const reading=!u.finite(this.cross)?'':rt?stamp+'   '+u.price(row[1])+'   '+(m.prev?u.pct(row[1]/m.prev-1):'')+'   量 '+u.qty(row[3]):
       stamp+'  开 '+u.price(row[1])+'  高 '+u.price(row[2])+'  低 '+u.price(row[3])+'  收 '+u.price(row[4])
     this.setData({legend,reading,zoom:rt?'':bars.length+' 根',stopNow:stops.length?'止损 '+u.price(stops[hit.focus]):''})
   })
 },
 touchStart(e){
   const t=e.touches;if(!this.model||!t.length)return
   clearTimeout(this.hold)
   this.drag={x:t[0].x,offset:this.offset,zoom:this.zoom,span:t.length===2?Math.abs(t[0].x-t[1].x):0}
   if(t.length===1&&this.model.kind==='rt'){this.cross=t[0].x;this.draw()}
   else if(t.length===1)this.hold=setTimeout(()=>{if(this.drag){this.cross=this.drag.x;this.draw()}},260)
 },
 touchMove(e){
   if(!this.model||!this.drag)return
   const t=e.touches,d=this.drag
   if(t.length===2&&this.model.kind==='k'){
     clearTimeout(this.hold)
     const span=Math.abs(t[0].x-t[1].x)
     if(!d.span)d.span=span
     this.zoom=u.cap(Math.round(d.zoom*d.span/Math.max(5,span)),15,240);this.cross=null
   }else if(t.length===1){
     if(u.finite(this.cross)||this.model.kind==='rt')this.cross=t[0].x
     else if(Math.abs(t[0].x-d.x)>4){
       clearTimeout(this.hold);d.pan=true
       this.offset=d.offset+Math.round((t[0].x-d.x)*this.zoom/(this.chartWidth||370))
     }
   }
   this.draw()
 },
 touchEnd(){
   clearTimeout(this.hold)
   if(this.drag&&!this.drag.pan&&!this.drag.span&&this.model&&!u.finite(this.cross))this.cross=this.drag.x
   this.drag=null
   this.draw()
   clearTimeout(this.dismiss);this.dismiss=setTimeout(()=>{this.cross=null;this.draw()},2600)
 },
 scale(e){this.zoom=u.cap(Math.round(this.zoom*Number(u.value(e))),15,240);this.cross=null;this.draw()},
 toggleMA(){this.setData({ma:!this.data.ma,boll:false},()=>this.draw())},
 toggleBoll(){this.setData({boll:!this.data.boll,ma:false},()=>this.draw())},
 toggleStop(){this.setData({stop:!this.data.stop},()=>this.draw())},
 oscillator(e){this.setData({osc:u.value(e)==='MACD'},()=>this.draw())},
 expand(){this.setData({expanded:!this.data.expanded},()=>this.draw())},
 retry(){this.forceHistory=true;this.plot()},tab(e){this.setData({tab:u.value(e)})},
 filter(e){const dir=u.value(e);this.setData({dir,ticks:Q.tape(this.frame.ticks||[],dir)})},
 groups(){wx.navigateTo({url:'/pages/groups/index?symbol='+encodeURIComponent(this.id)})},
 practice(){wx.navigateTo({url:'/pages/paper/index?symbol='+encodeURIComponent(this.id)})},
 analysis(){wx.navigateTo({url:'/pages/analysis/index?symbol='+encodeURIComponent(this.id)})},
 configure(){net.app().edit=this.id;u.tab('market')}
})

},
"pages/research/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net'),chart=require('../../utils/chart')
const pct=v=>u.pct(v,1).replace('+','')
function signals(h){
  const map=Object.fromEntries(h.assets.map(a=>[a.symbol,a])),cfg=h.defaults
  const rows=h.diag.map((r,i)=>{
    const symbol=r['代码'],a=map[symbol]||{symbol},w=r['目标权重'],v=r['含缓冲得分'],status=r['风控状态']
    const style=w>0?'rise':status.includes('溢价')?'warn':status.includes('过滤')||status.includes('强')?'fall':'muted'
    return {id:i+1,symbol,region:u.region(a),name:u.name(a),market:a.market,status:status.replace('趋势/止损过滤','趋势过滤').replace('入选目标仓位','已入选'),
      reason:r['诊断明细'],score:u.signed(v,4),tone:u.side(v),style,weight:w>0?pct(w):'—',ma:r['MA20偏离'],
      stop:u.price(r['吊灯止损线']),vol:pct(r['年化波动率']),premium:r['QDII溢价']}
  })
  const picks=Object.entries(h.weights).filter(([,v])=>v>0).map(([k,v])=>({symbol:k,name:u.name(map[k]||{symbol:k}),weight:pct(v),def:k===h.defense}))
  const rules=[['动量窗口',cfg.momentum_window+' 日 · 前 '+cfg.top_n+' 名'],['趋势过滤','连续两日跌破 MA'+cfg.ma_window],
   ['吊灯止损','ATR'+cfg.atr_window+' × '+cfg.chandelier_k],['反波动率','单标的上限 '+pct(cfg.max_single_weight)],
   ['同源互斥','每组至多 1 只'],['换仓缓冲',pct(cfg.swap_buffer_ratio)],['QDII 暂停买入','溢价 > '+pct(cfg.qdii_max_buy_premium)],
   ['QDII 强制卖出','溢价 > '+pct(cfg.qdii_force_sell_premium)],['回撤减半 / 清仓',pct(cfg.dd_reduce_threshold)+' / '+pct(cfg.dd_clear_threshold)],
   ['冷静期',cfg.dd_cooldown_days+' 个交易日'],['换手费率',u.pct(cfg.fee_rate,3).replace('+','')]]
  return {rows,picks,day:h.strategyDate||'待同步',rules,ma:'MA'+cfg.ma_window,holding:h.ledger.length}
}
function periods(mat,red){
  return mat.slice().reverse().map(a=>({year:a[0],cells:a.slice(1).map((v,i)=>{
    const pos=red?v<0:v>0
    return {i,txt:!u.finite(v)?'—':(v*100).toFixed(1),bg:!u.finite(v)?'#1b202c':v===0?'#313745':
      'rgba('+(pos?'8,153,129':'220,58,79')+','+Math.min(.96,.22+Math.abs(v)*7).toFixed(2)+')',valid:u.finite(v)}
  })}))
}
Page({
 practice(){wx.navigateTo({url:'/pages/paper/index?mode=global'})},
 data:{...u.flags(),mode:'signal',modes:[['signal','轮动信号'],['test','策略回测'],['rules','风控规则']],
   busy:true,error:'',calculating:false,testError:'',day:'',rows:[],picks:[],rules:[],active:'',readout:'',
   years:1,freq:'W-FRI',choices:[[1,'近 1 年'],[3,'近 3 年'],[0,'全部']],monthHeaders:['1月','2月','3月','4月','5月','6月','7月','8月','9月','10月','11月','12月','全年'],
   metrics:[],months:[],events:[],showAll:false,range:''},
 onShow(){
   this._hidden=false;this.setData(u.flags())
   if(this.workspace!==(net.app().workspace||0)){
     this.workspace=net.app().workspace||0;this.home=this.series=null
     this.setData({busy:true,mode:'signal',error:'',testError:'',day:'',rows:[],picks:[],rules:[],metrics:[],months:[],events:[]})
   }
   this.load()
 },
 onHide(){this.token=(this.token||0)+1;net.stop(this)},onUnload(){this.onHide()},
 onResize(){this.setData(u.flags(),()=>this.draw())},
 onPullDownRefresh(){this.load().finally(()=>wx.stopPullDownRefresh())},
 async load(){
   try{
     const h=await net.home(true)
     if(this._hidden)return
     this.home=h;this.setData({...signals(h),busy:false,error:''})
     if(this.data.mode==='test')this.run()
   }catch(e){u.message(this,e)}
 },
 mode(e){
   const mode=u.value(e)
   this.setData({mode})
   if(mode==='test')this.run()
 },
 open(e){u.open(u.value(e))},settings(){u.tab('settings')},portfolio(){u.tab('portfolio')},
 toggle(e){const id=u.value(e);this.setData({active:this.data.active===id?'':id})},
 frequency(e){this.setData({freq:u.value(e)});this.run()},
 window(e){this.setData({years:+u.value(e)});this.run()},
 async run(){
   if(!this.home)return
   const token=this.token=(this.token||0)+1,{freq,years}=this.data
   this.setData({calculating:true,testError:'',readout:'',showAll:false})
   try{
     const r=await net.request('study',{years,freq})
     if(this._hidden||token!==this.token)return
     this.series=r.curve
     const m=r.metrics
     const metrics=[['累计收益',u.pct(r.result)],['年化收益',m['年化收益率 (CAGR)']],['最大回撤',m['最大回撤 (MaxDD)']],
       ['夏普比率',m['夏普比率 (Sharpe)']],['年均双边换手',m['年均双边换手']],['交易日',r.days+' 天']]
       .map(([name,x],i)=>({name,x,side:i<3?u.side(parseFloat(x)):''}))
     const events=r.events.slice().reverse().map(t=>({d:t[0],label:t[1],p:u.pct(t[2]),rest:t[3]}))
     this.setData({calculating:false,metrics,events,months:periods(r.months,this.data.red),range:r.curve[0][0]+' — '+r.curve[r.curve.length-1][0]},()=>this.draw())
   }catch(e){if(!this._hidden&&token===this.token)this.setData({calculating:false,testError:e.message})}
 },
 draw(x){
   if(!this.series||this.data.mode!=='test'||this.data.calculating||this.data.testError)return
   chart.canvas(this,'returns',(c,w,h)=>{
     const r=chart.curve(c,w,h,this.series,this.data.red,x)
     if(r)this.setData({readout:r[0]+'　净值 '+u.fmt(r[1],4)+'　回撤 '+u.pct(r[2])})
   })
 },
 cursor(e){if(e.touches?.length)this.draw(e.touches[0].x)},
 reset(){clearTimeout(this._timer);this._timer=setTimeout(()=>this.draw(),2400)},
 more(){this.setData({showAll:!this.data.showAll})}
})

},
"pages/settings/index":function(module,exports,require){
const u=require('../../utils/ui'),net=require('../../utils/net')
const watchJobs=jobs=>['sync','quotes'].some(k=>jobs[k]?.busy)
const pending=jobs=>Object.entries(jobs).filter(([k])=>k==='quotes'||k==='sync').map(([k,r])=>({
  id:k,name:k==='sync'?'增量同步':'溢价刷新',busy:r.busy,line:r.line,error:r.error,
  progress:r.busy?r.done+' / '+r.total:r.error?'未全部完成':'完成',time:(r.time||'').slice(0,19).replace('T',' ')
}))
Page({
 practice(){wx.navigateTo({url:'/pages/paper/index'})},
 data:{...u.flags(),opend:{detail:'OpenD 未连接',port:11111},stats:[],fx:[],warnings:[],work:[],syncing:false,logging:false,
   log:[],connected:false,busy:false,url:'',key:'',paired:false,pairing:false,expanded:false,help:false,error:'',storage:false},
 onShow(){
   this._hidden=false
   const s=net.settings()
   this.setData({...u.flags(),url:s.url,paired:!!s.key,key:'',error:''})
   this.load()
 },
 onHide(){net.stop(this);this.setData({key:''})},onUnload(){net.stop(this)},
 async load(){
   const epoch=this.epoch=(this.epoch||0)+1
   try{
     const status=await net.request('status')
     if(this._hidden||epoch!==this.epoch)return
     this.setData({connected:true,opend:status.opend,error:''})
     if(!this._live){
       this._live=net.stream({statusOnly:true},f=>{
         if(this._hidden)return
         this.setData({opend:{detail:f.detail,connected:f.connected,port:f.port||status.opend.port},connected:f.state!=='gateway'})
       })
     }
     this.track(status.jobs)
     const h=await net.home(true)
     if(this._hidden||epoch!==this.epoch)return
     const fx=Object.entries(h.fx).map(([k,v])=>({id:k,name:k+' / CNY',rate:u.fmt(v.last,5),day:v.date||'待同步'}))
     this.setData({stats:[[h.assets.length,'自选标的'],[h.coverage.days,'行情日数'],[fx.length,'汇率序列']],
       today:h.coverage.date||'待同步',fx,warnings:h.warnings||[],storage:true})
   }catch(e){
     if(this._hidden||epoch!==this.epoch)return
     this.setData({connected:false,error:e.message,opend:{detail:'网关未连接',port:'—'},expanded:true,storage:false,work:[]})
   }
 },
 track(jobs){
   clearTimeout(this._timer)
   const running=watchJobs(jobs)
   this.setData({work:pending(jobs),syncing:!!jobs.sync?.busy,pricing:!!jobs.quotes?.busy})
   if(!running)return
   this._timer=setTimeout(async()=>{
     try{
       const r=await net.request('status')
       if(this._hidden)return
       this.setData({opend:r.opend})
       if(watchJobs(r.jobs))this.track(r.jobs)
       else{net.invalidate();this.setData({logging:false});this.load()}
     }catch(e){u.message(this,e)}
   },1400)
 },
 async job(e){
   const action=u.value(e)
   if(!this.data.connected||this.data.syncing||this.data.pricing)return
   this.setData({[action==='sync'?'syncing':'pricing']:true,error:''})
   try{
     await net.request(action)
     net.invalidate();await this.load()
   }catch(e){this.setData({syncing:false,pricing:false});u.message(this,e)}
 },
 async logs(){
   if(this.data.logging){this.setData({logging:false});return}
   try{
     const r=await net.request('log')
     this.setData({logging:true,log:r.logs||[],update:r.updated||'暂无同步记录'})
   }catch(e){net.notice(e)}
 },
 expand(){this.setData({expanded:!this.data.expanded,key:'',error:''})},
 input(e){this.setData({[u.value(e)]:e.detail.value})},
 async pair(){
   if(this.data.pairing)return
   const prev=net.settings(),url=this.data.url.trim()
   const key=this.data.key.trim()||(prev.url===url?prev.key:'')
   this.setData({pairing:true,error:''})
   try{
     await net.configure(url,key)
     if(this._live)this._live.stop()
     this._live=null
     this.setData({expanded:false,paired:!!key,key:'',url:net.settings().url,logging:false,log:[],work:[],storage:false,stats:[],fx:[]})
     net.notice('已连接电脑网关');await this.load()
   }catch(e){this.setData({error:e.message});net.notice(e)}
   finally{this.setData({pairing:false})}
 },
 async forget(){
   if(!await net.confirm('解除配对','清除本机保存的网关地址和配对密钥，恢复默认地址。','解除'))return
   wx.removeStorageSync('aegis-endpoint');wx.removeStorageSync('aegis-key')
   if(this._live){this._live.stop();this._live=null}
   net.resetWorkspace()
   this.setData({url:net.settings().url,key:'',paired:false,connected:false,logging:false,storage:false,stats:[],fx:[]});this.load()
 },
 theme(e){const red=u.value(e)==='red';wx.setStorageSync('aegis-red',red);this.setData({red})},
 guide(){this.setData({help:!this.data.help})},
 docs(){wx.setClipboardData({data:'https://openapi.futunn.com/futu-api-doc/quick/opend-base.html',fail:()=>net.notice('请在电脑打开富途 OpenD 官方文档')})},
 refresh(){if(!this.data.pairing)this.load()}
})

},
"pages/watch/index":function(module,exports,require){
const net=require('../../utils/net'),u=require('../../utils/ui')
Page({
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
  open(e){u.open(u.value(e))},favorite(e){const on=u.star(u.value(e));net.notice(on?'已加入星标':'已取消星标');this.select()},
  settings(){u.tab('settings')},market(){u.tab('market')},
  manage(){wx.navigateTo({url:'/pages/groups/index'})},
  retry(){this.setData({error:'',busy:true});this.reload(true)}
})

}};
window.__wxAppCode__={};window.__WXML_GLOBAL__={};window.__wxConfig={};
window.renderMini=(function(global){
      /*v0.5vv_20200413_syb_scopedata*/window.__wcc_version__='v0.5vv_20200413_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(o.constructor===String||o.constructor===Boolean||o.constructor===Number) return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(o.hasOwnProperty(k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&o.constructor===Function){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _gv( )
{if( typeof( window.__webview_engine_version__) == 'undefined' ) return 0.0;
return window.__webview_engine_version__;}
function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
var cs
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx || [];
function gz$gwx_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_1)return __WXML_GLOBAL__.ops_cached.$gwx_1
__WXML_GLOBAL__.ops_cached.$gwx_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'back'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'h2 grow clip'])
Z([a,[[7],[3,'symbol']],[3,'　分析']])
Z([[7],[3,'busy']])
Z([3,'empty'])
Z([3,'正在计算历史表现与概率区间…'])
Z([[7],[3,'error']])
Z(z[12])
Z([a,[[7],[3,'error']]])
Z([3,'load'])
Z([3,'ghost compact'])
Z([3,'重试'])
Z([3,'panel'])
Z([3,'between pad hair small'])
Z([3,'grow ink bold clip'])
Z([a,[[7],[3,'name']]])
Z([3,'num'])
Z([a,[3,'¥ '],[[7],[3,'price']],[3,'　']])
Z([3,'muted'])
Z([a,[[7],[3,'date']]])
Z([3,'chead'])
Z([3,'历年同起点'])
Z([3,'label'])
Z([a,[[7],[3,'yearsAt']]])
Z([3,'reset'])
Z([3,'move'])
Z(z[33])
Z([3,'graph'])
Z([3,'annual'])
Z([1,true])
Z(z[36])
Z([3,'2d'])
Z([3,'keys row'])
Z([[7],[3,'years']])
Z([3,'year'])
Z([3,'toggle'])
Z([a,[3,'key row '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'enabled']],[1,''],[1,'disabled']]])
Z([[6],[[7],[3,'item']],[3,'year']])
Z([3,'dot'])
Z([a,[3,'background:'],[[6],[[7],[3,'item']],[3,'color']]])
Z([a,[[6],[[7],[3,'item']],[3,'year']]])
Z(z[24])
Z([a,[[6],[[7],[3,'item']],[3,'change']]])
Z([3,'caption'])
Z([a,[[2,'?:'],[[6],[[7],[3,'years']],[3,'length']],[1,'以每年首个样本为 1，横轴为年内交易日。点年份筛选，滑动查价。'],[1,'单年满 10 个样本即可比较。']]])
Z([3,'section'])
Z(z[28])
Z([3,'蒙特卡洛推演'])
Z([3,'seg'])
Z([[7],[3,'choices']])
Z([3,'*this'])
Z([3,'set'])
Z([a,[3,'part '],[[2,'?:'],[[2,'==='],[[7],[3,'item']],[[7],[3,'horizon']]],[1,'sel'],[1,'']]])
Z([[7],[3,'item']])
Z([a,[[7],[3,'item']],[3,' 日']])
Z([3,'between hint caption'])
Z([a,[3,'第 '],[[7],[3,'point']],[3,' 日　·　CNY']])
Z([a,[[7],[3,'horizon']],[3,' 日后正收益模拟占比 '],[[7],[3,'prob']]])
Z(z[32])
Z(z[33])
Z(z[33])
Z(z[35])
Z([3,'fan'])
Z(z[37])
Z(z[70])
Z(z[39])
Z([3,'row bands hair'])
Z([[7],[3,'bands']])
Z([3,'k'])
Z([3,'bandcell grow'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,2]],[1,'amber'],[1,'muted']])
Z([a,[[6],[[7],[3,'item']],[3,'k']]])
Z(z[24])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([[6],[[7],[3,'item']],[3,'tone']])
Z([a,[[6],[[7],[3,'item']],[3,'delta']]])
Z(z[51])
Z([a,[3,'取最近 '],[[7],[3,'count']],[3,' 个有效收盘价拟合对数收益，模拟 1,000 条路径。蓝色深浅区域分别为 P25–P75 与 P10–P90，橙线为中位数。仅用于情景分析，不代表实际回报。']])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_1);return __WXML_GLOBAL__.ops_cached.$gwx_1
}
function gz$gwx_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx_2)return __WXML_GLOBAL__.ops_cached.$gwx_2
__WXML_GLOBAL__.ops_cached.$gwx_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root end '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'back'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'h2 grow clip'])
Z([a,[[7],[3,'title']]])
Z([[7],[3,'error']])
Z([3,'warning'])
Z([a,[[7],[3,'error']],[3,'　']])
Z([3,'load'])
Z([3,'link'])
Z([3,'重新加载'])
Z([[7],[3,'busy']])
Z([3,'caption'])
Z([3,'正在读取分组…'])
Z([[7],[3,'editing']])
Z([3,'panel pad'])
Z([3,'name'])
Z([3,'field'])
Z([3,'done'])
Z([1,true])
Z([3,'18'])
Z([3,'分组名，最多 18 字'])
Z([3,'placeholder'])
Z([[7],[3,'name']])
Z([3,'section'])
Z([3,'chead hair'])
Z([3,'组内标的'])
Z([3,'label'])
Z([a,[3,'已选 '],[[7],[3,'selected']],[3,' / '],[[6],[[7],[3,'rows']],[3,'length']]])
Z([[7],[3,'rows']])
Z([3,'symbol'])
Z([3,'toggle'])
Z([3,'option'])
Z([[7],[3,'index']])
Z([a,[3,'check '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'on']],[1,'checked'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'on']])
Z([3,'smicon'])
Z([3,'/assets/check.png'])
Z([3,'grow clip'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'ticker'])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'region']]])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']]])
Z(z[18])
Z([a,[[2,'?:'],[[7],[3,'symbol']],[[2,'+'],[[2,'+'],[1,'勾选 '],[[7],[3,'symbol']]],[1,' 所属分组，可多选。']],[1,'可将同一只 ETF 放进多个分组。分组不会改变轮动策略。']]])
Z([3,'panel'])
Z([3,'edit'])
Z([3,'option link'])
Z([3,'-1'])
Z(z[7])
Z([3,'/assets/plus.png'])
Z([3,'grow'])
Z([3,'新建分组'])
Z([3,'›'])
Z([[7],[3,'groups']])
Z(z[22])
Z([3,'choose'])
Z([3,'option group'])
Z(z[39])
Z([[7],[3,'symbol']])
Z([a,z[40][1],[[2,'?:'],[[6],[[7],[3,'item']],[3,'active']],[1,'checked'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'active']])
Z(z[42])
Z(z[43])
Z(z[58])
Z([3,'clip bold'])
Z([a,z[45][1]])
Z([3,'tiny muted'])
Z([a,[[6],[[7],[3,'item']],[3,'count']],[3,' 只']])
Z([[2,'!'],[[7],[3,'symbol']]])
Z([3,'move'])
Z([a,[3,'tool '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'disabled'],[1,'']]])
Z([a,z[39],[3,'/-1']])
Z([3,'↑'])
Z(z[77])
Z([a,z[78][1],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'groups']],[3,'length']],[1,1]]],[1,'disabled'],[1,'']]])
Z([a,z[39],[3,'/1']])
Z([3,'↓'])
Z(z[53])
Z([3,'tool'])
Z(z[39])
Z(z[42])
Z([3,'/assets/edit.png'])
Z(z[76])
Z([3,'remove'])
Z(z[86])
Z(z[39])
Z(z[42])
Z([3,'/assets/close.png'])
Z([[2,'!'],[[6],[[7],[3,'groups']],[3,'length']]])
Z([3,'empty'])
Z([3,'strong'])
Z([3,'还没有自定义分组'])
Z([3,'点「新建分组」选择想一起跟踪的 ETF'])
Z([[2,'!'],[[7],[3,'busy']]])
Z([3,'sticky-actions'])
Z(z[5])
Z([3,'ghost'])
Z([3,'取消'])
Z([3,'save'])
Z([3,'act grow'])
Z([a,[[2,'?:'],[[7],[3,'editing']],[1,'完成编辑'],[[2,'?:'],[[7],[3,'saving']],[1,'正在同步…'],[1,'保存全部分组']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_2);return __WXML_GLOBAL__.ops_cached.$gwx_2
}
function gz$gwx_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx_3)return __WXML_GLOBAL__.ops_cached.$gwx_3
__WXML_GLOBAL__.ops_cached.$gwx_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'details']],[1,'end'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([[2,'==='],[[7],[3,'mode']],[1,'search']])
Z([3,'h1'])
Z([3,'市场'])
Z([3,'grow'])
Z([3,'list'])
Z([3,'row link small'])
Z([a,[3,'交易所 '],[[6],[[7],[3,'venues']],[3,'length']],[3,' ']])
Z([3,'smicon'])
Z([3,'/assets/down.png'])
Z([3,'cancel'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'h2'])
Z([a,[[2,'?:'],[[7],[3,'edit']],[1,'自选设置'],[1,'核验 ETF']]])
Z(z[5])
Z([3,'row finder panel gap2'])
Z([3,'row find grow gap'])
Z(z[12])
Z([3,'/assets/search.png'])
Z([3,'search'])
Z([3,'typing'])
Z(z[8])
Z(z[25])
Z([3,'80'])
Z([3,'搜代码 / 名称，如 VOO、1306.T'])
Z([3,'placeholder'])
Z([[7],[3,'query']])
Z(z[32])
Z([3,'clear'])
Z(z[12])
Z([3,'/assets/close.png'])
Z(z[25])
Z([3,'link bold'])
Z([3,'搜索'])
Z([[7],[3,'all']])
Z([3,'panel exchanges'])
Z([[7],[3,'tags']])
Z([3,'id'])
Z([3,'select'])
Z([a,[3,'exchange '],[[2,'?:'],[[2,'==='],[[7],[3,'market']],[[6],[[7],[3,'item']],[3,'id']]],[1,'picked'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'clip'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'tiny muted'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'suffix']],[1,'全部市场']]])
Z([3,'scrollbar hair'])
Z([1,true])
Z([1,false])
Z([3,'tabs'])
Z(z[42])
Z(z[43])
Z(z[44])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'market']],[[6],[[7],[3,'item']],[3,'id']]],[1,'sel'],[1,'']]])
Z(z[46])
Z([a,z[48][1]])
Z([[7],[3,'busy']])
Z([3,'caption'])
Z([a,[[2,'?:'],[[7],[3,'checking']],[[2,'+'],[[2,'+'],[1,'正在核验 '],[[7],[3,'checking']]],[1,' 的基金类型与历史报价…']],[[2,'?:'],[[7],[3,'query']],[1,'正在检索全球挂牌基金…'],[1,'正在读取交易所…']]]])
Z([[7],[3,'error']])
Z([3,'warning'])
Z([a,[[7],[3,'error']],[3,'　']])
Z([3,'retry'])
Z([3,'link'])
Z([3,'刷新'])
Z(z[66][2])
Z([3,'settings'])
Z(z[68])
Z([3,'检查连接'])
Z([[7],[3,'hint']])
Z(z[65])
Z([a,[[7],[3,'hint']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'query']]],[[6],[[7],[3,'leaders']],[3,'length']]])
Z([3,'panel'])
Z([3,'chead'])
Z([3,'自选涨幅榜'])
Z(z[49])
Z([3,'原币 · 最近收盘'])
Z([3,'row rank'])
Z([[7],[3,'leaders']])
Z([3,'symbol'])
Z([3,'open'])
Z([3,'tile tap grow'])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z([3,'small bold clip'])
Z([a,z[48][1]])
Z([a,[3,'num loud '],[[6],[[7],[3,'item']],[3,'side']]])
Z([a,[[6],[[7],[3,'item']],[3,'p']]])
Z([a,[3,'small '],z[91][2]])
Z([a,[[6],[[7],[3,'item']],[3,'delta']]])
Z([a,[3,'spark '],z[91][2]])
Z([3,'base'])
Z([3,'line'])
Z([[6],[[7],[3,'item']],[3,'spark']])
Z([3,'index'])
Z(z[97])
Z([[7],[3,'line']])
Z(z[49])
Z([a,[[6],[[7],[3,'item']],[3,'day']]])
Z([3,'section'])
Z([3,'chead hair'])
Z([a,[[2,'?:'],[[7],[3,'online']],[1,'搜索结果'],[[2,'?:'],[[7],[3,'query']],[1,'本地匹配'],[[7],[3,'title']]]],z[66][2]])
Z([3,'small muted'])
Z([a,[[2,'||'],[[7],[3,'suffix']],[1,'代码 / 名称']],z[66][2],[[6],[[7],[3,'rows']],[3,'length']]])
Z([[7],[3,'exact']])
Z([3,'inspect'])
Z([3,'option'])
Z(z[109])
Z(z[8])
Z([3,'ink bold'])
Z([a,[[7],[3,'exact']]])
Z(z[49])
Z([3,'直接按挂牌代码核验'])
Z(z[68])
Z([3,'核验 ›'])
Z([[7],[3,'rows']])
Z(z[85])
Z(z[86])
Z(z[111])
Z(z[88])
Z(z[8])
Z([3,'clip ink bold'])
Z([a,z[48][1]])
Z([3,'ticker'])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'region']]])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']],z[66][2],[[6],[[7],[3,'item']],[3,'venue']],z[11][3]])
Z([[6],[[7],[3,'item']],[3,'qdii']])
Z([3,'warn'])
Z([3,'QDII'])
Z([[6],[[7],[3,'item']],[3,'added']])
Z([3,'row gap'])
Z([3,'muted small'])
Z([a,[[6],[[7],[3,'item']],[3,'desc']]])
Z(z[110])
Z([3,'choose'])
Z(z[88])
Z(z[12])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'defense']],[1,'/assets/forward.png'],[1,'/assets/edit.png']])
Z(z[136])
Z([3,'muted tiny'])
Z([a,z[138][1]])
Z(z[110])
Z([3,'choose center'])
Z(z[88])
Z(z[16])
Z([3,'/assets/add.png'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'busy']]],[[2,'!'],[[6],[[7],[3,'rows']],[3,'length']]]],[[2,'!'],[[7],[3,'exact']]]])
Z([3,'empty'])
Z([a,[[2,'?:'],[[7],[3,'query']],[1,'暂无匹配，可输入完整代码检索'],[1,'输入交易所代码搜索更多 ETF']]])
Z([[7],[3,'suffix']])
Z([3,'small'])
Z([a,[3,'后缀 '],[[7],[3,'suffix']]])
Z([[2,'&&'],[[7],[3,'query']],[[2,'!'],[[7],[3,'online']]]])
Z(z[25])
Z([3,'option link'])
Z([3,'clip grow'])
Z([a,[3,'联网搜索「'],[[7],[3,'query']],[3,'」']])
Z([3,'›'])
Z(z[62])
Z([3,'按交易所代码核验后加入自选。仅点击搜索或核验时向行情源查询。自选默认只作观察。'])
Z([3,'panel pad'])
Z(z[136])
Z([a,z[129][1],[[6],[[7],[3,'candidate']],[3,'market']]])
Z([a,[[6],[[7],[3,'candidate']],[3,'region']]])
Z(z[18])
Z([a,[[6],[[7],[3,'candidate']],[3,'symbol']]])
Z([3,'label'])
Z([a,[[6],[[7],[3,'candidate']],[3,'venue']]])
Z([3,'small muted official'])
Z([a,[[6],[[7],[3,'candidate']],[3,'name']]])
Z([3,'between'])
Z([a,[3,'row gap2 '],[[6],[[7],[3,'candidate']],[3,'side']]])
Z([3,'num numlarge'])
Z([a,[[6],[[7],[3,'candidate']],[3,'last']]])
Z(z[156])
Z([a,[[6],[[7],[3,'candidate']],[3,'currency']]])
Z([3,'num'])
Z([a,[[6],[[7],[3,'candidate']],[3,'pct']]])
Z([a,z[95][1],z[177][2]])
Z(z[96])
Z([[6],[[7],[3,'candidate']],[3,'spark']])
Z(z[99])
Z(z[97])
Z([[7],[3,'item']])
Z([3,'tiny muted stamp'])
Z([a,[[6],[[7],[3,'candidate']],[3,'source']],[3,' · '],[[6],[[7],[3,'candidate']],[3,'date']],[3,' · '],[[6],[[7],[3,'candidate']],[3,'days']],[3,' 个交易日']])
Z(z[104])
Z(z[111])
Z(z[172])
Z([3,'显示名称'])
Z([3,'change'])
Z([3,'field grow right'])
Z([3,'name'])
Z([3,'50'])
Z([[6],[[7],[3,'form']],[3,'name']])
Z(z[111])
Z(z[8])
Z([3,'策略用途'])
Z([3,'seg'])
Z([3,'strategy'])
Z([a,[3,'part '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'form']],[3,'strategy']]],[1,'sel'],[1,'']]])
Z([3,'no'])
Z([3,'仅自选'])
Z(z[205])
Z([a,z[206][1],[[2,'?:'],[[6],[[7],[3,'form']],[3,'strategy']],[1,'sel'],[1,'']]])
Z([3,'yes'])
Z([3,'参与轮动'])
Z(z[111])
Z(z[172])
Z([3,'同源组'])
Z(z[196])
Z(z[197])
Z([3,'exposure_group'])
Z([3,'32'])
Z([[6],[[7],[3,'form']],[3,'exposure_group']])
Z(z[111])
Z(z[172])
Z([3,'每手份数'])
Z(z[196])
Z(z[197])
Z([3,'lot_size'])
Z([[7],[3,'lotFixed']])
Z([3,'6'])
Z([3,'number'])
Z([[6],[[7],[3,'form']],[3,'lot_size']])
Z(z[111])
Z(z[172])
Z([3,'TradingView'])
Z(z[196])
Z(z[197])
Z([3,'tv_symbol'])
Z([3,'70'])
Z([[6],[[7],[3,'form']],[3,'tv_symbol']])
Z([[2,'==='],[[6],[[7],[3,'candidate']],[3,'market']],[1,'CN']])
Z([3,'premium'])
Z(z[111])
Z(z[8])
Z([3,'QDII 溢价检查'])
Z(z[49])
Z([a,[[2,'?:'],[[7],[3,'premiumFixed']],[1,'已启用保护'],[1,'']]])
Z([a,[3,'check '],[[2,'?:'],[[6],[[7],[3,'form']],[3,'check_premium']],[1,'checked'],[1,'']]])
Z([[6],[[7],[3,'form']],[3,'check_premium']])
Z(z[12])
Z([3,'/assets/check.png'])
Z([[6],[[7],[3,'groups']],[3,'length']])
Z([3,'section pad'])
Z(z[172])
Z([3,'添加到分组 · 可选'])
Z([3,'row groupbox gap'])
Z([[7],[3,'groups']])
Z([3,'*this'])
Z([3,'group'])
Z([a,[3,'chip '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'form']],[3,'group']],[[7],[3,'item']]],[1,'picked'],[1,'']]])
Z(z[189])
Z([a,[[7],[3,'item']]])
Z(z[62])
Z([3,'同源组相同的 ETF 不会同时入选。港股等市场请按具体产品核对每手份数。保存会同步更新电脑端配置。'])
Z(z[64])
Z(z[65])
Z([a,z[66][1]])
Z([3,'sticky-actions'])
Z([[7],[3,'edit']])
Z([3,'commit'])
Z([3,'ghost'])
Z([3,'remove'])
Z([3,'移出自选'])
Z(z[268])
Z([a,[3,'act grow '],[[2,'?:'],[[7],[3,'saving']],[1,'disabled'],[1,'']]])
Z([3,'save'])
Z([a,[[2,'?:'],[[7],[3,'saving']],[1,'正在保存…'],[[2,'?:'],[[7],[3,'edit']],[1,'保存设置'],[[2,'?:'],[[6],[[7],[3,'form']],[3,'strategy']],[1,'加入轮动池'],[1,'加入自选']]]]])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_3);return __WXML_GLOBAL__.ops_cached.$gwx_3
}
function gz$gwx_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx_4)return __WXML_GLOBAL__.ops_cached.$gwx_4
__WXML_GLOBAL__.ops_cached.$gwx_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root paper '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'place']],[1,'trade']],[[2,'==='],[[7],[3,'place']],[1,'strategy']]],[[2,'==='],[[7],[3,'place']],[1,'review']]],[[2,'==='],[[7],[3,'place']],[1,'auto']]],[1,'end'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'back'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'grow h2'])
Z([a,[[7],[3,'title']]])
Z([3,'badge'])
Z([3,'模拟'])
Z([[2,'==='],[[7],[3,'place']],[1,'home']])
Z([3,'reload'])
Z([3,'tool'])
Z([3,'smicon'])
Z([3,'/assets/refresh.png'])
Z([[7],[3,'offline']])
Z([3,'warning'])
Z([a,[3,'同步中断，正在重连。'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[1,'后台可能仍在执行，请恢复连接后核对。'],[1,'暂时无法核对交易状态。']]])
Z([[7],[3,'error']])
Z(z[19])
Z([a,[[7],[3,'error']],[3,'　']])
Z(z[14])
Z([3,'link'])
Z([3,'刷新'])
Z(z[23][2])
Z([3,'settings'])
Z(z[25])
Z([3,'检查连接'])
Z([[6],[[7],[3,'job']],[3,'active']])
Z([3,'caption'])
Z([a,[3,'正在同步美股收盘行情　'],[[6],[[7],[3,'job']],[3,'done']],[3,' / '],[[6],[[7],[3,'job']],[3,'total']]])
Z([[7],[3,'busy']])
Z([3,'empty'])
Z([3,'正在读取模拟账户…'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'place']],[1,'home']],[[2,'!'],[[6],[[7],[3,'a']],[3,'active']]]],[[2,'!'],[[7],[3,'error']]]])
Z([3,'panel welcome'])
Z([3,'between'])
Z([3,'loud ink'])
Z([3,'美元模拟账户'])
Z([3,'pill'])
Z([3,'dot'])
Z([3,'未开通'])
Z([3,'label welcomeLabel'])
Z([3,'开户赠送的虚拟资金'])
Z([3,'num amount'])
Z([3,'$1,000'])
Z([3,'fraction'])
Z([3,'.00'])
Z([3,'benefit row'])
Z([3,'股票与 ETF'])
Z([3,'支持美股碎股'])
Z([3,'量化调仓'])
Z([3,'claim'])
Z([3,'act primary'])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'正在开通…'],[1,'领取 $1,000 并开通']]])
Z([3,'hint center'])
Z([a,[[2,'?:'],[[7],[3,'target']],[[2,'+'],[[2,'+'],[1,'开通后进入 '],[[7],[3,'target']]],[1,' 模拟买卖。']],[1,'']],[3,'与 Web 端共用一个账户，赠金仅可领取一次。']])
Z([3,'section'])
Z([3,'chead'])
Z([3,'模拟行情'])
Z([3,'small muted'])
Z([a,[[7],[3,'asof']],[3,' · 美股收盘']])
Z([[7],[3,'hot']])
Z([3,'symbol'])
Z([3,'select'])
Z([3,'row quoteLine hair tap'])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z([3,'grow'])
Z([3,'bold ink'])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']]])
Z([3,'ticker clip'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([a,[3,'spark '],[[6],[[7],[3,'item']],[3,'tone']]])
Z([3,'base'])
Z([3,'seg'])
Z([[6],[[7],[3,'item']],[3,'spark']])
Z([3,'index'])
Z([3,'line'])
Z([[7],[3,'seg']])
Z([3,'qPrice num right'])
Z([a,[[6],[[7],[3,'item']],[3,'usd']]])
Z([a,[3,'qMove num right '],z[75][2]])
Z([a,[[6],[[7],[3,'item']],[3,'delta']]])
Z(z[32])
Z([a,[3,'可查 '],[[7],[3,'total']],[3,' 只证券，迷你图显示最近 24 个交易日的走势。开通后可更新收盘行情。']])
Z([3,'section pad'])
Z([3,'h2'])
Z([3,'模拟交易规则'])
Z([3,'help'])
Z([3,'支持手动买卖、量化调仓和自动交易。自动交易默认关闭，仅使用模拟资金。'])
Z([3,'hint'])
Z([3,'仅供练习，不可充值、转账或提现。同一电脑网关下的设备共用这个账户。'])
Z(z[93])
Z([a,[3,'工作区编号 '],[[7],[3,'workspace']],[3,' · 可在 Web「账户规则」核对']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'place']],[1,'home']],[[6],[[7],[3,'a']],[3,'active']]])
Z([3,'panel balance'])
Z(z[39])
Z([3,'row gap'])
Z([3,'flag US'])
Z([3,'US'])
Z(z[71])
Z(z[41])
Z([3,'refresh'])
Z([3,'link small'])
Z([a,[[2,'?:'],[[6],[[7],[3,'job']],[3,'active']],[1,'更新中…'],[1,'更新美股行情']]])
Z([3,'label netLabel'])
Z([3,'总资产 (USD)'])
Z([3,'num numlarge ink'])
Z([a,[[6],[[7],[3,'a']],[3,'nav']]])
Z([3,'row gap netGain'])
Z([3,'label'])
Z([3,'累计盈亏'])
Z([a,[3,'num '],[[6],[[7],[3,'a']],[3,'tone']]])
Z([a,[[6],[[7],[3,'a']],[3,'pnl']]])
Z([a,z[115][1],z[115][2]])
Z([a,[[6],[[7],[3,'a']],[3,'pct']]])
Z([3,'row pairRow'])
Z([3,'grow metric'])
Z(z[113])
Z([3,'可用现金'])
Z([3,'num ink'])
Z([a,[[6],[[7],[3,'a']],[3,'available']]])
Z(z[120])
Z(z[113])
Z([3,'持仓市值'])
Z(z[123])
Z([a,[[6],[[7],[3,'a']],[3,'held']]])
Z([3,'grow metric right'])
Z(z[113])
Z([3,'持仓盈亏'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'a']],[3,'open']]])
Z([3,'row actions'])
Z([3,'choose'])
Z([3,'action grow buy'])
Z([3,'buy'])
Z([3,'买入'])
Z(z[136])
Z([3,'action grow sell'])
Z([3,'sell'])
Z([3,'卖出'])
Z([3,'strategy'])
Z([3,'action algo'])
Z(z[16])
Z([3,'/assets/signal.png'])
Z([3,'量化策略'])
Z([3,'row gap muted tiny asof'])
Z([a,[3,'dot '],[[2,'?:'],[[7],[3,'offline']],[1,''],[1,'ok']]])
Z([a,[[2,'?:'],[[7],[3,'offline']],[1,'等待同步'],[1,'Web 与微信共用']],[3,'　·　'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'intraday']],[1,'富途盘中行情'],[[2,'+'],[1,'美股收盘 '],[[7],[3,'asof']]]]])
Z(z[144])
Z([3,'between sharedMode'])
Z(z[148])
Z([3,'ink'])
Z([a,[[6],[[7],[3,'strategy']],[3,'title']],z[151][2],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[1,'全账户自动'],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'全账户调仓'],[1,'只用现金']]],[3,' ›']])
Z([3,'automation'])
Z([3,'between autoEntry'])
Z(z[100])
Z([a,[3,'autoLight '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'auto']],[3,'enabled']],[[2,'!'],[[7],[3,'offline']]]],[1,'active'],[1,'']],z[0][3],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'auto']],[3,'pending']],[[7],[3,'offline']]],[1,'pending'],[1,'']]])
Z([3,'ink bold'])
Z([3,'自动交易'])
Z(z[100])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'auto']],[3,'pending']],[[7],[3,'offline']]],[1,'premium'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[1,'autoGreen'],[1,'link']]])
Z([a,[[2,'?:'],[[7],[3,'offline']],[1,'待同步'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[[2,'+'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'intraday']],[1,'盘中 · '],[1,'已开启 · ']],[[6],[[7],[3,'auto']],[3,'phaseText']]],[1,'未开启']]]])
Z([3,'muted'])
Z([3,'›'])
Z([[7],[3,'last']])
Z([3,'done'])
Z([a,[[7],[3,'last']],z[23][2]])
Z(z[60])
Z(z[25])
Z([3,'trades'])
Z([3,'查看成交'])
Z(z[60])
Z([3,'tabs hair'])
Z([[7],[3,'sections']])
Z([3,'0'])
Z(z[60])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'section']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[1,0]])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([3,'counter'])
Z([a,[[6],[[6],[[7],[3,'a']],[3,'positions']],[3,'length']]])
Z([[2,'==='],[[7],[3,'section']],[1,'positions']])
Z([[2,'!'],[[6],[[6],[[7],[3,'a']],[3,'positions']],[3,'length']]])
Z(z[35])
Z([3,'strong'])
Z([3,'还没有模拟持仓'])
Z([3,'选择股票或 ETF，也可以先预览量化调仓。'])
Z(z[144])
Z([3,'ghost compact'])
Z([3,'选择策略'])
Z([3,'row slim hair label'])
Z(z[70])
Z([3,'标的 / 股数'])
Z([3,'priceCol right'])
Z([3,'现价 / 成本'])
Z([3,'valueCol right'])
Z([3,'市值 / 盈亏'])
Z([[6],[[7],[3,'a']],[3,'positions']])
Z(z[66])
Z(z[67])
Z([3,'hair pRow tap'])
Z(z[69])
Z([3,'row'])
Z(z[70])
Z(z[71])
Z([a,z[72][1]])
Z([3,'muted small'])
Z([a,[[6],[[7],[3,'item']],[3,'quantity']],[3,' 股']])
Z([3,'priceCol num right'])
Z([a,[[6],[[7],[3,'item']],[3,'mark']]])
Z(z[211])
Z([a,[[6],[[7],[3,'item']],[3,'avgText']]])
Z([3,'valueCol num right'])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([a,z[75][2],[3,' small']])
Z([a,[[6],[[7],[3,'item']],[3,'pnlText']],z[23][2],[[6],[[7],[3,'item']],[3,'pct']]])
Z([3,'between ticker'])
Z([3,'grow clip'])
Z([a,z[74][1]])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'frozen']],[1,'估值冻结 · '],[1,'']],[[6],[[7],[3,'item']],[3,'day']]])
Z(z[32])
Z([3,'点持仓可买卖。现价、成本按美元折算，成本含模拟买入费用。'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'section']],[1,'trades']],[[2,'!'],[[6],[[7],[3,'trades']],[3,'length']]]])
Z(z[35])
Z([3,'暂无成交'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'section']],[1,'history']],[[6],[[7],[3,'a']],[3,'history']],[[7],[3,'trades']]])
Z([3,'id'])
Z([3,'hair pRow'])
Z(z[39])
Z(z[100])
Z([a,[3,'bold '],z[75][2]])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z(z[155])
Z([a,z[72][1]])
Z(z[133])
Z([a,[[6],[[7],[3,'item']],[3,'effect']]])
Z([3,'between small muted'])
Z([a,[[6],[[7],[3,'item']],[3,'stamp']],z[23][2],[[6],[[7],[3,'item']],[3,'source']]])
Z([a,[3,'余 '],[[6],[[7],[3,'item']],[3,'cashText']]])
Z([[6],[[7],[3,'item']],[3,'origin']])
Z([3,'tiny muted'])
Z([a,[[6],[[7],[3,'item']],[3,'origin']],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'scope']],[1,'all']],[1,' · 全账户调仓'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'scope']],[1,'cash']],[1,' · 只用现金'],[1,'']]]])
Z([[6],[[7],[3,'item']],[3,'automatic']])
Z(z[245])
Z([a,[[6],[[7],[3,'item']],[3,'trigger']],[3,' · '],[[6],[[7],[3,'item']],[3,'why']]])
Z([[6],[[7],[3,'item']],[3,'priceText']])
Z([3,'small subline'])
Z([a,z[212][1],[3,' 股 × '],[[6],[[7],[3,'item']],[3,'priceText']],[3,' · 模拟费 '],[[6],[[7],[3,'item']],[3,'fees']],[3,' · 行情 '],[[6],[[7],[3,'item']],[3,'when']]])
Z([[7],[3,'remaining']])
Z([3,'older'])
Z([3,'caption center link'])
Z([3,'查看更多记录'])
Z(z[60])
Z([3,'rules'])
Z([3,'between slim tap'])
Z(z[71])
Z([3,'账户明细与规则'])
Z(z[106])
Z([a,[[2,'?:'],[[7],[3,'showRules']],[1,'收起'],[1,'展开']]])
Z([[7],[3,'showRules']])
Z([3,'pad info'])
Z(z[39])
Z([3,'工作区编号'])
Z(z[133])
Z([a,z[96][2]])
Z(z[39])
Z([3,'开户赠金'])
Z(z[133])
Z([3,'$1,000.00'])
Z(z[39])
Z([3,'已实现盈亏'])
Z(z[133])
Z([a,[[6],[[7],[3,'a']],[3,'closed']]])
Z(z[39])
Z([3,'累计模拟费用与滑点'])
Z(z[133])
Z([a,[[6],[[7],[3,'a']],[3,'feesText']]])
Z(z[39])
Z([3,'按已记录高点计算回撤'])
Z(z[133])
Z([a,[[6],[[7],[3,'a']],[3,'draw']]])
Z(z[93])
Z([3,'每个工作区共用一个模拟账户。不可充值、提现、融资或卖空。单边滑点 0.15%，费用 0.08%，美股最小 0.001 股。默认按收盘价模拟。盘中模式仅使用有效的富途实时价，不向券商发出委托。'])
Z(z[32])
Z([a,[[2,'||'],[[6],[[7],[3,'job']],[3,'message']],[1,'跨市场 ETF 和汇率在「我的」更新。各证券按其标注日期估值。']]])
Z([[2,'==='],[[7],[3,'place']],[1,'choose']])
Z([3,'panel pad'])
Z(z[100])
Z([3,'query'])
Z([3,'field grow'])
Z([3,'44'])
Z([3,'搜索股票、ETF 代码或公司名称'])
Z([3,'placeholder'])
Z([[7],[3,'query']])
Z(z[298])
Z([3,'reset'])
Z(z[106])
Z([3,'清空'])
Z([3,'seg chooseSeg'])
Z([[7],[3,'filters']])
Z(z[178])
Z([3,'filter'])
Z([a,[3,'part '],[[2,'?:'],[[2,'==='],[[7],[3,'filter']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z(z[181])
Z([a,z[182][1]])
Z([3,'panel'])
Z([[7],[3,'canFind']])
Z([3,'find'])
Z([3,'option'])
Z([3,'link grow'])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'正在核验…'],[[2,'+'],[1,'联网查找美股代码 '],[[7],[3,'query']]]]])
Z(z[16])
Z([3,'/assets/forward.png'])
Z(z[195])
Z(z[70])
Z([a,[3,'证券 · '],[[7],[3,'count']]])
Z([3,'qPrice right'])
Z([3,'折算 USD'])
Z([3,'qMove right'])
Z([3,'涨跌幅'])
Z([[7],[3,'choices']])
Z(z[66])
Z(z[67])
Z(z[68])
Z(z[69])
Z(z[70])
Z(z[100])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'market']]])
Z(z[161])
Z([a,z[72][1]])
Z([3,'muted tiny'])
Z([a,[[6],[[7],[3,'item']],[3,'kindName']]])
Z(z[73])
Z([a,z[74][1]])
Z([3,'qPrice right num'])
Z([a,z[83][1]])
Z([a,[3,'ticker right '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'live']],[1,'autoGreen'],[1,'']]])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'live']],[[6],[[7],[3,'item']],[3,'when']],[[6],[[7],[3,'item']],[3,'day']]]])
Z([a,[3,'qMove right num '],z[75][2]])
Z([a,z[85][1]])
Z([[7],[3,'more']])
Z([3,'showMore'])
Z(z[255])
Z([3,'显示更多'])
Z([[2,'!'],[[6],[[7],[3,'choices']],[3,'length']]])
Z(z[35])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'filter']],[1,'held']],[1,'暂无可卖持仓'],[1,'没有匹配的证券，试试完整代码。']]])
Z([[2,'==='],[[7],[3,'filter']],[1,'held']])
Z(z[136])
Z(z[25])
Z(z[138])
Z([3,'选择买入标的'])
Z(z[32])
Z([3,'美股支持完整代码联网核验，其他市场使用电脑端已有日线和汇率的 ETF。模拟报价均以美元显示。'])
Z([[2,'==='],[[7],[3,'place']],[1,'trade']])
Z(z[291])
Z(z[136])
Z([3,'row gap2'])
Z(z[70])
Z(z[100])
Z([a,z[332][1],[[6],[[7],[3,'q']],[3,'market']]])
Z([a,[[6],[[7],[3,'q']],[3,'market']]])
Z([3,'ink loud'])
Z([a,[[6],[[7],[3,'q']],[3,'symbol']]])
Z(z[63])
Z([a,[[6],[[7],[3,'q']],[3,'kindName']]])
Z([3,'muted small clip'])
Z([a,[[6],[[7],[3,'q']],[3,'name']]])
Z([3,'row gap quoted'])
Z([3,'ink num'])
Z([a,[[6],[[7],[3,'q']],[3,'usd']]])
Z([a,[3,'num small '],[[6],[[7],[3,'q']],[3,'tone']]])
Z([a,[[6],[[7],[3,'q']],[3,'delta']]])
Z([a,z[75][1],z[377][2]])
Z(z[76])
Z([[6],[[7],[3,'q']],[3,'spark']])
Z(z[79])
Z(z[80])
Z([[7],[3,'item']])
Z(z[106])
Z([3,'切换'])
Z(z[93])
Z([a,[[6],[[7],[3,'q']],[3,'source']],z[249][2],[[6],[[7],[3,'q']],[3,'when']],[3,' · USD']])
Z([[2,'!=='],[[6],[[7],[3,'q']],[3,'currency']],[1,'USD']])
Z(z[93])
Z([a,[3,'原价 '],[[6],[[7],[3,'q']],[3,'localPrice']],[3,' '],[[6],[[7],[3,'q']],[3,'currency']],[3,'　1 '],[[6],[[7],[3,'q']],[3,'currency']],[3,' \x3d '],[[6],[[7],[3,'q']],[3,'rate']],[3,' USD']])
Z(z[88])
Z([3,'row actionbar'])
Z([3,'direction'])
Z([a,[3,'grow sidepick '],[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'buy'],[1,'']]])
Z(z[138])
Z(z[139])
Z(z[394])
Z([a,z[395][1],[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'sell']],[1,'sell'],[1,'']]])
Z(z[142])
Z(z[143])
Z([3,'between facts'])
Z(z[113])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'可用现金'],[1,'当前持仓']]])
Z(z[375])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[[6],[[7],[3,'a']],[3,'available']],[[2,'+'],[[6],[[7],[3,'q']],[3,'held']],[1,' 股']]]])
Z(z[402])
Z(z[113])
Z([3,'模拟成交价 · 含滑点'])
Z(z[375])
Z([a,[[6],[[7],[3,'calc']],[3,'price']]])
Z(z[402])
Z(z[155])
Z([3,'交易股数'])
Z([3,'portion'])
Z(z[106])
Z([3,'100'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[[2,'+'],[1,'最多可买 '],[[6],[[7],[3,'q']],[3,'limit']]],[[2,'+'],[1,'可卖 '],[[6],[[7],[3,'q']],[3,'held']]]],z[212][2]])
Z([3,'row stepper'])
Z([3,'adjust'])
Z(z[420])
Z([3,'-1'])
Z([3,'−'])
Z([3,'type'])
Z([3,'grow amountInput'])
Z([3,'13'])
Z([a,[3,'最小 '],[[6],[[7],[3,'q']],[3,'unit']],[3,' 股']])
Z(z[297])
Z([3,'digit'])
Z([[7],[3,'amount']])
Z(z[420])
Z(z[420])
Z([3,'1'])
Z([3,'＋'])
Z([3,'row percs'])
Z([[4],[[5],[[5],[[5],[[5],[1,25]],[1,50]],[1,75]],[1,100]]])
Z([3,'*this'])
Z(z[415])
Z([a,[3,'per grow '],[[2,'?:'],[[2,'==='],[[7],[3,'percent']],[[7],[3,'item']]],[1,'selected'],[1,'']]])
Z(z[384])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'item']],[1,100]],[1,'全部'],[[2,'+'],[[7],[3,'item']],[1,'%']]]])
Z([[2,'||'],[[6],[[7],[3,'calc']],[3,'error']],[[2,'&&'],[[6],[[7],[3,'q']],[3,'note']],[[2,'==='],[[7],[3,'side']],[1,'buy']]]])
Z([3,'warn small'])
Z([a,[[2,'||'],[[6],[[7],[3,'calc']],[3,'error']],[[6],[[7],[3,'q']],[3,'note']]]])
Z(z[402])
Z(z[113])
Z([3,'预估费用'])
Z(z[133])
Z([a,[[6],[[7],[3,'calc']],[3,'fee']]])
Z(z[402])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'预计扣款'],[1,'预计到账']]])
Z([3,'num ink loud'])
Z([a,[[6],[[7],[3,'calc']],[3,'total']]])
Z(z[32])
Z([a,[[2,'?:'],[[6],[[7],[3,'auto']],[3,'intraday']],[1,'按有效的富途实时报价模拟，含手动持仓在内均由自动策略管理。'],[1,'最近一次收盘价为模拟参考价。']],[3,'每边计入 0.15% 滑点和 0.08% 费用。仅使用虚拟现金，不支持融资和卖空。']])
Z([3,'sticky-actions'])
Z([3,'preview'])
Z([a,[3,'act grow '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'!'],[[7],[3,'amount']]],[[6],[[7],[3,'calc']],[3,'error']]],[[7],[3,'sending']]],[1,'disabled'],[1,'']]])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'正在计算…'],[[2,'?:'],[[2,'==='],[[7],[3,'side']],[1,'buy']],[1,'预览模拟买入'],[1,'预览模拟卖出']]]])
Z([[2,'==='],[[7],[3,'place']],[1,'auto']])
Z([3,'panel pad autoSummary'])
Z(z[39])
Z(z[100])
Z([a,z[160][1],z[160][2],z[0][3],z[160][4]])
Z(z[71])
Z([a,[[2,'?:'],[[7],[3,'offline']],[1,'待同步'],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'enabled']],[[2,'+'],[1,'已开启 · '],[[6],[[7],[3,'auto']],[3,'phaseText']]],[1,'自动交易已关闭']]]])
Z(z[336])
Z([3,'Web 与微信共用'])
Z([[6],[[7],[3,'auto']],[3,'enabled']])
Z([3,'autoTitle ink'])
Z([a,[[6],[[7],[3,'auto']],[3,'title']]])
Z([a,[3,'hint '],[[2,'?:'],[[6],[[7],[3,'auto']],[3,'pending']],[1,'warn'],[1,'']]])
Z([a,[[6],[[7],[3,'auto']],[3,'message']]])
Z([[6],[[7],[3,'auto']],[3,'intraday']])
Z([3,'autoFacts'])
Z(z[39])
Z([3,'富途 OpenD'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'auto']],[3,'live']],[3,'connected']],[1,'autoGreen'],[1,'premium']])
Z([a,[[2,'?:'],[[6],[[6],[[7],[3,'auto']],[3,'live']],[3,'connected']],[1,'已连接'],[1,'未连接']]])
Z(z[39])
Z([3,'调仓间隔'])
Z(z[155])
Z([a,[3,'每 '],[[6],[[7],[3,'auto']],[3,'minutes']],[3,' 分钟']])
Z(z[39])
Z([3,'选股信号日'])
Z(z[375])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'auto']],[3,'live']],[3,'signalDay']],[1,'—']]])
Z(z[39])
Z([3,'止盈止损'])
Z(z[155])
Z([3,'随有效报价检查'])
Z([3,'riskGrid row'])
Z(z[70])
Z([3,'止盈'])
Z([3,'num autoGreen'])
Z([a,[3,'+'],[[6],[[7],[3,'risk']],[3,'takeBps']],[3,'%']])
Z(z[70])
Z([3,'止损'])
Z([3,'num lossText'])
Z([a,z[423],[[6],[[7],[3,'risk']],[3,'stopBps']],z[496][3]])
Z(z[70])
Z([3,'移动止损'])
Z([3,'num premium'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'risk']],[3,'trailBps']],[1,'0']],[1,'关闭'],[[2,'+'],[[2,'+'],[1,'−'],[[6],[[7],[3,'risk']],[3,'trailBps']]],[1,'%']]]])
Z(z[475])
Z(z[39])
Z([3,'调仓周期'])
Z(z[155])
Z([a,z[483][1],[[6],[[7],[3,'auto']],[3,'interval']],[3,' 个交易日']])
Z(z[39])
Z([3,'上次成功检查'])
Z(z[375])
Z([a,[[2,'||'],[[6],[[7],[3,'auto']],[3,'lastDay']],[1,'待首次执行']]])
Z([[6],[[7],[3,'auto']],[3,'retry']])
Z(z[39])
Z([3,'下次重试 · 北京时间'])
Z(z[375])
Z([a,[[6],[[7],[3,'auto']],[3,'retry']]])
Z(z[39])
Z([3,'上次调仓'])
Z(z[375])
Z([a,[[2,'||'],[[6],[[7],[3,'auto']],[3,'rebalanceDay']],[1,'—']]])
Z(z[39])
Z([3,'下次调仓'])
Z(z[155])
Z([a,[[2,'?:'],[[6],[[7],[3,'auto']],[3,'remaining']],[[2,'+'],[[6],[[7],[3,'auto']],[3,'remaining']],[1,' 个交易日后']],[1,'下个可用收盘']]])
Z(z[39])
Z([3,'止损检查'])
Z(z[155])
Z([3,'美东 16:20 后'])
Z(z[39])
Z([3,'开启来源'])
Z(z[155])
Z([a,[[6],[[7],[3,'auto']],[3,'operator']]])
Z(z[93])
Z([3,'自动交易管理全账户。关闭后保留现有持仓，切换策略或周期需重新开启。'])
Z([3,'between autoAmount'])
Z(z[166])
Z([3,'模拟总资产'])
Z([3,'num bold ink'])
Z([a,z[111][1]])
Z([3,'seg executionSeg'])
Z([3,'executionPick'])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'execution']],[1,'close']],[1,'sel'],[1,'']]])
Z([3,'close'])
Z([3,'收盘调仓'])
Z(z[543])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'execution']],[1,'live']],[1,'sel'],[1,'']]])
Z([3,'live'])
Z([3,'盘中实时'])
Z([[2,'==='],[[7],[3,'execution']],[1,'live']])
Z([3,'liveProbe'])
Z(z[39])
Z(z[100])
Z([a,z[160][1],[[2,'?:'],[[7],[3,'linkOK']],[1,'active'],[1,'pending']]])
Z(z[477])
Z([3,'probe'])
Z(z[25])
Z([a,[[2,'?:'],[[7],[3,'probing']],[1,'检查中…'],[1,'检查连接']]])
Z([a,z[472][1],[[2,'?:'],[[7],[3,'linkOK']],[1,''],[1,'warn']]])
Z([a,[[2,'||'],[[7],[3,'probed']],[1,'请在电脑上启动并登录 OpenD']]])
Z(z[93])
Z([3,'按收盘日线自动买卖和止损。启用后不再逐笔确认，两端均可关闭。'])
Z([[2,'!'],[[6],[[7],[3,'auto']],[3,'enabled']]])
Z(z[60])
Z(z[61])
Z(z[194])
Z([[7],[3,'options']])
Z([3,'key'])
Z([3,'autoPick'])
Z([3,'strategyItem row hair'])
Z([[6],[[7],[3,'item']],[3,'key']])
Z([a,[3,'strategyTag '],z[75][2]])
Z([a,z[236][1]])
Z(z[70])
Z(z[161])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z(z[211])
Z([a,[[6],[[7],[3,'item']],[3,'caption']]])
Z([a,[3,'check '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'autoStrategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]],[1,'checked'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'autoStrategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]])
Z([3,'checkMark'])
Z(z[551])
Z([3,'section pad liveRisk'])
Z(z[39])
Z(z[71])
Z(z[481])
Z(z[245])
Z([3,'止盈止损随报价检查'])
Z(z[303])
Z([[7],[3,'minutesList']])
Z(z[437])
Z([3,'minutePick'])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'minutes']],[[7],[3,'item']]],[1,'sel'],[1,'']]])
Z(z[384])
Z([a,[[7],[3,'item']],z[483][3]])
Z(z[492])
Z([[7],[3,'riskFields']])
Z(z[178])
Z(z[70])
Z([a,z[182][1]])
Z([3,'row riskBox'])
Z([a,[[6],[[7],[3,'item']],[1,1]],[3,'百分比']])
Z([3,'riskInput'])
Z([3,'grow num'])
Z(z[181])
Z([3,'6'])
Z(z[429])
Z([[6],[[7],[3,'risk']],[[6],[[7],[3,'item']],[1,0]]])
Z(z[496][3])
Z(z[93])
Z([3,'止盈止损按成本计算，移动止损跟踪持仓高点，填 0 关闭。'])
Z([3,'hint warn'])
Z([3,'管理全账户，包含手动持仓。开启后无需逐笔确认。'])
Z(z[88])
Z(z[39])
Z(z[71])
Z(z[507])
Z(z[245])
Z([3,'每日收盘检查止损'])
Z(z[303])
Z([[7],[3,'periods']])
Z(z[178])
Z([3,'frequency'])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'interval']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z(z[181])
Z([a,z[182][1]])
Z(z[613])
Z([3,'按全账户调仓，包括手动买入的持仓。手动策略的“只用现金”限制不适用于自动交易。'])
Z(z[474])
Z(z[60])
Z(z[61])
Z([3,'盘中监控'])
Z(z[245])
Z([3,'当地行情时间 · USD'])
Z([[2,'!'],[[6],[[6],[[7],[3,'auto']],[3,'rows']],[3,'length']]])
Z([3,'pad hint'])
Z([3,'等待有效报价。请保持电脑服务和富途 OpenD 在线。'])
Z([[6],[[7],[3,'auto']],[3,'rows']])
Z(z[66])
Z([3,'liveRow hair'])
Z(z[39])
Z(z[100])
Z(z[71])
Z([a,z[72][1]])
Z(z[336])
Z([a,[[6],[[7],[3,'item']],[3,'role']]])
Z([3,'num loud'])
Z([a,z[214][1]])
Z(z[39])
Z([a,[3,'tiny '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'eligible']],[1,'autoGreen'],[1,'premium']]])
Z([a,[[6],[[7],[3,'item']],[3,'state']]])
Z([3,'num tiny muted'])
Z([a,[[6],[[7],[3,'item']],[3,'time']]])
Z([[6],[[7],[3,'item']],[3,'qty']])
Z([3,'row riskGrid'])
Z(z[70])
Z([3,'持仓股数'])
Z(z[123])
Z([a,z[212][1]])
Z(z[70])
Z([3,'止盈价'])
Z(z[495])
Z([a,[[6],[[7],[3,'item']],[3,'target']]])
Z(z[70])
Z([3,'生效止损价'])
Z(z[499])
Z([a,[[6],[[7],[3,'item']],[3,'floor']]])
Z([[6],[[7],[3,'item']],[3,'stopType']])
Z(z[93])
Z([a,[[6],[[7],[3,'item']],[3,'stopType']]])
Z(z[88])
Z(z[71])
Z([a,[[6],[[7],[3,'autoStrategy']],[3,'title']],[3,' · 执行规则']])
Z([3,'hint description'])
Z([a,[[6],[[7],[3,'autoStrategy']],[3,'detail']]])
Z(z[551])
Z(z[93])
Z([3,'日线选股，仅在连续交易时段模拟成交。入选标的回到昨收及以上才增持，止盈止损退出后当天不自动买回。请保持本地服务与 OpenD 在线。休市、停牌、无权限、行情过期或断线时无法执行止损，恢复后自动继续，成交价可能偏离触发线。'])
Z(z[93])
Z([3,'保持电脑和本地服务运行。每个美股交易日 16:20（美东）起检查收盘，先卖后买。数据不足时暂缓，服务重启后按原设置继续。'])
Z([[6],[[6],[[7],[3,'auto']],[3,'history']],[3,'length']])
Z(z[60])
Z(z[61])
Z([3,'运行记录'])
Z(z[336])
Z([3,'最近 12 条 · 北京时间'])
Z([[6],[[7],[3,'auto']],[3,'history']])
Z(z[569])
Z([3,'autoLog hair'])
Z(z[39])
Z(z[71])
Z([a,z[236][1]])
Z([3,'tiny muted num'])
Z([a,z[242][1]])
Z([a,[3,'small '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'label']],[1,'暂缓执行']],[1,'warn'],[1,'']]])
Z([a,[[6],[[7],[3,'item']],[3,'message']]])
Z(z[336])
Z([a,z[577][1],z[249][2],z[246][1],[[2,'?:'],[[6],[[7],[3,'item']],[3,'day']],[[2,'+'],[1,' · '],[[6],[[7],[3,'item']],[3,'day']]],[1,'']]])
Z([3,'note'])
Z([[6],[[7],[3,'item']],[3,'notes']])
Z(z[437])
Z(z[336])
Z([a,[[7],[3,'note']]])
Z(z[456])
Z(z[469])
Z([3,'autoStop'])
Z([a,[3,'act grow autoStop '],[[2,'?:'],[[7],[3,'sending']],[1,'disabled'],[1,'']]])
Z([3,'关闭自动交易'])
Z([3,'autoStart'])
Z([a,z[458][1],[[2,'?:'],[[2,'||'],[[7],[3,'sending']],[[7],[3,'offline']]],[1,'disabled'],[1,'']]])
Z([3,'开启自动交易'])
Z([[2,'==='],[[7],[3,'place']],[1,'strategy']])
Z(z[291])
Z(z[39])
Z(z[161])
Z([3,'资金范围'])
Z(z[133])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'cash']],[[6],[[7],[3,'a']],[3,'available']],[[6],[[7],[3,'a']],[3,'nav']]]])
Z(z[303])
Z([3,'scope'])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'cash']],[1,'sel'],[1,'']]])
Z([3,'cash'])
Z([3,'只用现金'])
Z(z[721])
Z([a,z[307][1],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'sel'],[1,'']]])
Z([3,'all'])
Z([3,'全账户调仓'])
Z([a,[3,'scopeNote '],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'warn'],[1,'muted']]])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'按总资产重配，将列出需要卖出的持仓，含手动买入的证券。'],[1,'仅使用可用现金增持，不卖出现有持仓。']]])
Z(z[60])
Z(z[61])
Z([3,'选择量化策略'])
Z(z[568])
Z(z[569])
Z([3,'strategyPick'])
Z(z[571])
Z(z[572])
Z([a,z[573][1],z[75][2]])
Z([a,z[236][1]])
Z(z[70])
Z(z[161])
Z([a,z[577][1]])
Z(z[211])
Z([a,z[579][1]])
Z([a,z[580][1],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'strategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]],[1,'checked'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'strategy']],[3,'key']],[[6],[[7],[3,'item']],[3,'key']]])
Z(z[582])
Z(z[88])
Z(z[71])
Z([a,z[156][1],z[674][2]])
Z(z[675])
Z([a,[[6],[[7],[3,'strategy']],[3,'detail']]])
Z(z[93])
Z([3,'手动执行前需要确认，每笔增持至少 $1。策略和资金范围会同步到 Web。'])
Z(z[157])
Z(z[158])
Z(z[71])
Z(z[162])
Z(z[25])
Z([3,'设置自动调仓和止损 ›'])
Z(z[456])
Z(z[457])
Z([a,z[458][1],z[708][2]])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'策略计算中…'],[1,'生成调仓清单']]])
Z([[2,'==='],[[7],[3,'place']],[1,'review']])
Z(z[291])
Z(z[39])
Z(z[40])
Z([a,[[6],[[7],[3,'review']],[3,'source']]])
Z(z[63])
Z([a,[3,'卖出 '],[[6],[[7],[3,'review']],[3,'sells']],[3,'　买入 '],[[6],[[7],[3,'review']],[3,'buys']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'review']],[3,'targets']],[3,'length']],[[2,'!=='],[[6],[[7],[3,'review']],[3,'source']],[1,'手动交易']]])
Z([a,z[472][1],[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'warn'],[1,'']]])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'scope']],[1,'all']],[1,'全账户调仓 · 包含手动持仓'],[1,'只用现金 · 保留现有持仓']]])
Z([3,'row beforeAfter'])
Z(z[70])
Z(z[113])
Z([3,'交易前现金'])
Z(z[123])
Z([a,[[6],[[7],[3,'review']],[3,'start']]])
Z([3,'arrow'])
Z([3,'→'])
Z([3,'grow right'])
Z(z[113])
Z([3,'交易后现金'])
Z(z[123])
Z([a,[[6],[[7],[3,'review']],[3,'end']]])
Z(z[241])
Z([a,[3,'费用 '],[[6],[[7],[3,'review']],[3,'feesText']]])
Z([a,[3,'已计滑点 '],[[6],[[7],[3,'review']],[3,'slipText']]])
Z([[6],[[6],[[7],[3,'review']],[3,'orders']],[3,'length']])
Z(z[60])
Z(z[61])
Z([3,'模拟交易清单'])
Z(z[211])
Z([3,'先卖后买 · USD'])
Z([[6],[[7],[3,'review']],[3,'orders']])
Z(z[66])
Z([3,'pRow hair'])
Z(z[39])
Z(z[100])
Z([a,z[235][1],z[75][2]])
Z([a,z[236][1]])
Z(z[71])
Z([a,z[72][1]])
Z(z[123])
Z([a,z[243][2]])
Z([3,'between small subline'])
Z([a,z[212][1],z[252][2],[[6],[[7],[3,'item']],[3,'fill']]])
Z([a,z[790][1],[[6],[[7],[3,'item']],[3,'feeText']]])
Z(z[93])
Z([a,z[252][7],z[391][3],[[6],[[7],[3,'item']],[3,'referenceText']],z[249][2],z[249][3]])
Z([[6],[[6],[[7],[3,'review']],[3,'targets']],[3,'length']])
Z(z[88])
Z(z[71])
Z([3,'策略目标'])
Z([[6],[[7],[3,'review']],[3,'targets']])
Z(z[66])
Z(z[402])
Z(z[70])
Z([a,z[72][1]])
Z([3,'num priceCol right'])
Z([a,z[220][3]])
Z([3,'num valueCol right'])
Z([a,z[218][1]])
Z(z[93])
Z([3,'目标权重按所选资金范围计算，实际股数以清单为准。'])
Z([[6],[[6],[[7],[3,'review']],[3,'notes']],[3,'length']])
Z(z[88])
Z([[6],[[7],[3,'review']],[3,'notes']])
Z(z[437])
Z(z[93])
Z([a,z[596][1]])
Z(z[32])
Z([a,[[2,'?:'],[[6],[[7],[3,'review']],[3,'live']],[1,'采用富途实时价模拟，价格变化需重新预览。'],[1,'采用标注日期的收盘价模拟成交。']],[3,'确认仅改变模拟余额和持仓，不会向券商发出委托。']])
Z(z[456])
Z(z[5])
Z([3,'ghost'])
Z([3,'返回修改'])
Z(z[792])
Z([3,'confirm'])
Z([a,z[458][1],z[708][2]])
Z([a,[[2,'?:'],[[7],[3,'sending']],[1,'记账中…'],[1,'确认模拟成交']]])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_4);return __WXML_GLOBAL__.ops_cached.$gwx_4
}
function gz$gwx_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx_5)return __WXML_GLOBAL__.ops_cached.$gwx_5
__WXML_GLOBAL__.ops_cached.$gwx_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'edit']],[1,'end'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([[7],[3,'edit']])
Z([3,'cancel'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'h2 grow'])
Z([a,[[2,'?:'],[[7],[3,'choosing']],[1,'选择持仓标的'],[1,'编辑台账']]])
Z([3,'h1 grow'])
Z([3,'组合'])
Z([3,'edit'])
Z([3,'row small link gap'])
Z([3,'smicon'])
Z([3,'/assets/edit.png'])
Z([3,'编辑台账'])
Z([[2,'||'],[[7],[3,'error']],[[7],[3,'issue']]])
Z([3,'warning'])
Z([a,[[2,'||'],[[7],[3,'error']],[[7],[3,'issue']]],[3,'　']])
Z([3,'settings'])
Z([3,'link'])
Z([3,'检查连接'])
Z([[2,'!'],[[7],[3,'edit']]])
Z([3,'practice'])
Z([3,'practice-door between'])
Z([3,'row gap2 grow'])
Z([3,'pd-unit num'])
Z([3,'$'])
Z([3,'grow'])
Z([3,'ink bold'])
Z([3,'模拟交易'])
Z([3,'muted tiny'])
Z([3,'股票与 ETF · 手动或量化 · 开户赠 $1,000'])
Z([3,'amber small row'])
Z([3,'进入 '])
Z(z[16])
Z([3,'/assets/forward.png'])
Z([[7],[3,'busy']])
Z([3,'caption'])
Z([3,'正在核算持仓…'])
Z(z[5])
Z([[7],[3,'choosing']])
Z([3,'panel pad'])
Z([3,'filter'])
Z([3,'field'])
Z([3,'筛选轮动池与防御标的'])
Z([3,'placeholder'])
Z([[7],[3,'query']])
Z([3,'panel'])
Z([[7],[3,'candidates']])
Z([3,'symbol'])
Z([3,'add'])
Z([3,'option'])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z(z[31])
Z([3,'ink bold clip'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'ticker'])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']]])
Z([3,'num'])
Z([a,[[6],[[7],[3,'item']],[3,'p']]])
Z(z[8])
Z([3,'/assets/add.png'])
Z([[2,'!'],[[6],[[7],[3,'candidates']],[3,'length']]])
Z([3,'empty'])
Z([3,'没有可添加的标的。仅自选的 ETF 需要先纳入轮动池。'])
Z(z[51])
Z(z[55])
Z([3,'可用现金'])
Z([3,'muted small'])
Z([3,'CNY'])
Z([3,'update'])
Z([3,'grow field right'])
Z([3,'cash'])
Z([3,'0.00'])
Z([3,'digit'])
Z([[7],[3,'cash']])
Z([3,'choose'])
Z([3,'option link'])
Z(z[8])
Z([3,'/assets/plus.png'])
Z(z[31])
Z([3,'新增持仓'])
Z([3,'›'])
Z([[6],[[7],[3,'items']],[3,'length']])
Z([3,'section'])
Z([3,'lineup row gap hair label'])
Z(z[31])
Z([3,'标的'])
Z([3,'qty right'])
Z([3,'份额'])
Z([3,'cost right'])
Z([3,'均价 / CNY'])
Z([3,'delete'])
Z([[7],[3,'items']])
Z(z[53])
Z([3,'row lineup gap hair'])
Z(z[31])
Z([3,'clip small bold'])
Z([a,z[59][1]])
Z(z[60])
Z([a,z[61][1]])
Z(z[74])
Z([3,'field qty right'])
Z([a,[3,'items['],[[7],[3,'index']],[3,'].shares']])
Z([3,'份额'])
Z(z[78])
Z([[6],[[7],[3,'item']],[3,'shares']])
Z(z[74])
Z([3,'field cost right'])
Z([a,z[107][1],z[107][2],[3,'].cost']])
Z([3,'成本'])
Z(z[78])
Z([[6],[[7],[3,'item']],[3,'cost']])
Z([3,'remove'])
Z([3,'delete center'])
Z(z[56])
Z(z[16])
Z([3,'/assets/close.png'])
Z(z[41])
Z([3,'均价按人民币填写。试算不会写入电脑台账。保存只同步持仓，现金只在本次小程序会话内使用。'])
Z([3,'sticky-actions'])
Z([3,'submit'])
Z([3,'ghost grow'])
Z([3,'preview'])
Z([3,'试算调仓'])
Z(z[125])
Z([3,'act grow'])
Z([3,'save'])
Z([a,[[2,'?:'],[[7],[3,'saving']],[1,'处理中…'],[1,'保存台账']]])
Z([[6],[[7],[3,'a']],[3,'equity']])
Z([[7],[3,'demo']])
Z([3,'warning between'])
Z([3,'试算草稿 · 未写入台账'])
Z(z[6])
Z(z[23])
Z([3,'退出试算'])
Z([3,'panel pad overview'])
Z([3,'between small muted'])
Z([a,[[2,'?:'],[[7],[3,'demo']],[1,'试算资产'],[1,'总资产']],[3,' (CNY)']])
Z([a,[3,'日线估值 '],[[7],[3,'date']]])
Z([3,'num numlarge ink'])
Z([a,[[6],[[7],[3,'a']],[3,'equity']]])
Z([3,'row gap small'])
Z([3,'muted'])
Z([3,'浮动盈亏'])
Z([a,[3,'num '],[[6],[[7],[3,'a']],[3,'side']]])
Z([a,[[6],[[7],[3,'a']],[3,'profit']]])
Z([a,z[149][1],z[149][2]])
Z([a,[[6],[[7],[3,'a']],[3,'pct']]])
Z([3,'row amounts'])
Z(z[31])
Z([3,'label'])
Z([3,'证券市值'])
Z(z[62])
Z([a,[[6],[[7],[3,'a']],[3,'amount']]])
Z(z[31])
Z(z[155])
Z(z[71])
Z(z[62])
Z([a,[[6],[[7],[3,'a']],[3,'cash']]])
Z(z[14])
Z([3,'ghost compact'])
Z([a,[[2,'?:'],[[7],[3,'demo']],[1,'继续编辑'],[1,'台账试算']]])
Z([[6],[[7],[3,'a']],[3,'missing']])
Z(z[20])
Z([a,[3,'缺少价格，估值不完整　'],[[6],[[7],[3,'a']],[3,'missing']]])
Z(z[88])
Z([3,'tabs hair'])
Z([[7],[3,'tabs']])
Z([3,'0'])
Z([3,'tab'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'tab']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[1,0]])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([[2,'==='],[[7],[3,'tab']],[1,'positions']])
Z([3,'row porthead label hair'])
Z(z[31])
Z([3,'名称 / 份额'])
Z([3,'cashcol right'])
Z([3,'现价 / 成本'])
Z(z[182])
Z([3,'市值 / 仓位'])
Z(z[182])
Z([3,'盈亏 / 比例'])
Z([[6],[[7],[3,'a']],[3,'positions']])
Z(z[53])
Z([3,'open'])
Z([3,'row portrow hair tap'])
Z(z[56])
Z(z[31])
Z([3,'clip ink bold'])
Z([a,z[59][1]])
Z(z[60])
Z([a,[[6],[[7],[3,'item']],[3,'shares']]])
Z(z[182])
Z(z[62])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z(z[72])
Z([a,[[6],[[7],[3,'item']],[3,'cost']]])
Z(z[182])
Z(z[62])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z(z[72])
Z([a,[[6],[[7],[3,'item']],[3,'weight']]])
Z([a,[3,'cashcol right '],[[6],[[7],[3,'item']],[3,'side']]])
Z(z[62])
Z([a,[[6],[[7],[3,'item']],[3,'pnl']]])
Z([3,'small'])
Z([a,[[6],[[7],[3,'item']],[3,'pct']]])
Z([[2,'!'],[[6],[[6],[[7],[3,'a']],[3,'positions']],[3,'length']]])
Z(z[67])
Z([3,'empty-icon'])
Z([3,'/assets/portfolio.png'])
Z([3,'strong'])
Z([3,'暂无持仓'])
Z([3,'录入持仓或可用现金，查看调仓清单。'])
Z(z[14])
Z([3,'act compact'])
Z([3,'录入台账'])
Z([[2,'==='],[[7],[3,'tab']],[1,'orders']])
Z([3,'row pad hair totals'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'预计卖出']],[[6],[[7],[3,'a']],[3,'sells']]]]],[[4],[[5],[[5],[1,'预计买入']],[[6],[[7],[3,'a']],[3,'buys']]]]],[[4],[[5],[[5],[1,'预计余款']],[[6],[[7],[3,'a']],[3,'balance']]]]]])
Z(z[173])
Z(z[31])
Z(z[155])
Z([a,[[6],[[7],[3,'item']],[1,0]]])
Z([3,'num clip'])
Z([a,z[177][1]])
Z([3,'row porthead hair label'])
Z(z[31])
Z([3,'操作 / 标的'])
Z(z[182])
Z([3,'目标'])
Z(z[182])
Z([3,'建议份额'])
Z(z[182])
Z([3,'金额'])
Z([[6],[[7],[3,'a']],[3,'orders']])
Z([3,'id'])
Z(z[190])
Z([3,'hair portrow tap'])
Z(z[56])
Z([3,'row'])
Z([3,'grow row gap'])
Z([a,[3,'orderflag '],z[208][2]])
Z([a,[[6],[[7],[3,'item']],[3,'type']]])
Z(z[31])
Z([3,'bold clip'])
Z([a,z[59][1]])
Z(z[60])
Z([a,z[61][1]])
Z([3,'cashcol right num'])
Z([a,z[212][1]])
Z([a,[3,'cashcol right num '],z[208][2]])
Z([a,z[197][1]])
Z(z[255])
Z([a,[[6],[[7],[3,'item']],[3,'amount']]])
Z([[6],[[7],[3,'item']],[3,'why']])
Z([3,'tiny muted note'])
Z([a,[[6],[[7],[3,'item']],[3,'why']]])
Z([[2,'!'],[[6],[[6],[[7],[3,'a']],[3,'orders']],[3,'length']]])
Z(z[67])
Z([3,'当前无调仓项目'])
Z(z[41])
Z([a,[3,'先卖后买 · 金额单位 CNY · 调仓阈值 '],[[6],[[7],[3,'a']],[3,'threshold']],[3,'。仅计算建议份数，不会向券商发送委托。']])
Z([3,'strip row'])
Z([[6],[[7],[3,'a']],[3,'targets']])
Z(z[53])
Z([3,'piece'])
Z([a,[3,'background:'],[[6],[[7],[3,'item']],[3,'color']],[3,';width:'],[[6],[[7],[3,'item']],[3,'size']],[3,'%']])
Z(z[270])
Z(z[53])
Z(z[190])
Z(z[55])
Z(z[56])
Z([3,'dot'])
Z([a,z[273][1],z[273][2]])
Z([3,'grow clip'])
Z([a,z[59][1]])
Z(z[62])
Z([a,z[63][1]])
Z([3,'num right target'])
Z([a,[[6],[[7],[3,'item']],[3,'amt']]])
Z([[6],[[7],[3,'a']],[3,'forced']])
Z(z[20])
Z([a,[3,'强制卖出　'],[[6],[[7],[3,'a']],[3,'forced']]])
Z([[6],[[7],[3,'a']],[3,'blocked']])
Z(z[41])
Z([a,[3,'QDII 溢价超限或数据缺失，暂停买入　'],[[6],[[7],[3,'a']],[3,'blocked']]])
Z([3,'research'])
Z([3,'section option'])
Z(z[8])
Z([3,'/assets/signal.png'])
Z(z[31])
Z([3,'查看轮动信号'])
Z(z[16])
Z(z[39])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_5);return __WXML_GLOBAL__.ops_cached.$gwx_5
}
function gz$gwx_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx_6)return __WXML_GLOBAL__.ops_cached.$gwx_6
__WXML_GLOBAL__.ops_cached.$gwx_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'返回'])
Z([3,'back'])
Z([3,'tool closebtn'])
Z([3,'icon'])
Z([3,'/assets/back.png'])
Z([3,'market'])
Z([3,'grow'])
Z([3,'h2 clip'])
Z([a,[[7],[3,'title']]])
Z([3,'tiny muted clip'])
Z([a,[[6],[[7],[3,'quote']],[3,'symbol']],[3,'  '],[[6],[[7],[3,'quote']],[3,'venue']]])
Z([3,'上一只'])
Z([3,'step'])
Z([3,'tool arrowbtn'])
Z([3,'-1'])
Z([3,'smicon'])
Z(z[9])
Z([3,'下一只'])
Z(z[17])
Z(z[18])
Z([3,'1'])
Z(z[20])
Z([3,'/assets/forward.png'])
Z([[7],[3,'busy']])
Z([3,'empty'])
Z([3,'读取行情…'])
Z([[7],[3,'error']])
Z(z[29])
Z([a,[[7],[3,'error']]])
Z([3,'settings'])
Z([3,'ghost compact'])
Z([3,'连接设置'])
Z([3,'panel head'])
Z([3,'row between'])
Z([a,[3,'headline '],[[6],[[7],[3,'quote']],[3,'side']]])
Z([3,'row'])
Z([3,'num q-price'])
Z([a,[[6],[[7],[3,'quote']],[3,'last']]])
Z([3,'q-ccy'])
Z([a,[[6],[[7],[3,'quote']],[3,'unit']]])
Z([3,'row num q-move'])
Z([a,[[6],[[7],[3,'quote']],[3,'diff']]])
Z([a,[[6],[[7],[3,'quote']],[3,'percent']]])
Z([3,'fast'])
Z([[6],[[7],[3,'quote']],[3,'values']])
Z([3,'label'])
Z([3,'between'])
Z([3,'muted'])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([a,[3,'num '],[[6],[[7],[3,'item']],[3,'side']]])
Z([a,[[6],[[7],[3,'item']],[3,'value']]])
Z([3,'between q-asof'])
Z([3,'clip'])
Z([a,[[6],[[7],[3,'quote']],[3,'source']],[3,'　'],[[6],[[7],[3,'quote']],[3,'time']]])
Z(z[34])
Z([3,'row gap'])
Z([a,[3,'dot '],[[2,'?:'],[[7],[3,'connected']],[1,'ok'],[1,'off']]])
Z([a,[[7],[3,'status']]])
Z([3,'panel candles'])
Z([3,'tabs cycle hair'])
Z([[7],[3,'periods']])
Z([3,'0'])
Z([3,'cycleTap'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'cycle']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[1,0]])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([3,'more'])
Z([a,z[68][1],[[2,'?:'],[[7],[3,'moreActive']],[1,'sel'],[1,'']]])
Z([a,[[7],[3,'more']]])
Z([3,'tiny'])
Z([3,'▾'])
Z([3,'between legend'])
Z([[2,'!'],[[7],[3,'reading']]])
Z([3,'row gap grow'])
Z([[7],[3,'legend']])
Z([3,'text'])
Z([a,[3,'color:'],[[6],[[7],[3,'item']],[3,'color']]])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([3,'reading'])
Z([a,[[7],[3,'reading']]])
Z([3,'调整图表高度'])
Z([3,'expand'])
Z([3,'tool expand'])
Z(z[20])
Z([3,'/assets/expand.png'])
Z([a,[3,'chart-wrap '],[[2,'?:'],[[7],[3,'expanded']],[1,'tall'],[1,'']]])
Z([3,'touchEnd'])
Z(z[91])
Z([3,'touchStart'])
Z([3,'touchMove'])
Z([3,'chart'])
Z([3,'quotation'])
Z([3,'2d'])
Z([[2,'||'],[[7],[3,'chartStatus']],[[7],[3,'chartError']]])
Z([3,'chart-wait center'])
Z([a,[[2,'||'],[[7],[3,'chartStatus']],[[7],[3,'chartError']]]])
Z([[2,'||'],[[7],[3,'chartError']],[[2,'==='],[[7],[3,'chartStatus']],[1,'等待 OpenD 返回行情']]])
Z([3,'retry'])
Z(z[35])
Z([a,[[2,'?:'],[[7],[3,'chartError']],[1,'重试'],[1,'查看历史分钟']]])
Z([3,'chart-control between'])
Z([a,[3,'row source grow '],[[2,'?:'],[[2,'==='],[[7],[3,'src']],[1,'history']],[1,'warn'],[1,'muted']]])
Z(z[57])
Z([a,[[7],[3,'chartNote']]])
Z([3,'stamp'])
Z([a,[[7],[3,'stamp']]])
Z([[2,'!=='],[[7],[3,'cycle']],[1,'rt']])
Z([3,'row tune'])
Z([a,[3,'clip '],[[2,'?:'],[[7],[3,'stopNow']],[1,'amber'],[1,'muted']]])
Z([a,[[2,'||'],[[7],[3,'stopNow']],[[7],[3,'zoom']]]])
Z(z[111])
Z([3,'chart-control between indicators'])
Z([3,'toggleMA'])
Z([a,[3,'indicator '],[[2,'?:'],[[7],[3,'ma']],[1,'amber'],[1,'muted']]])
Z([3,'MA'])
Z([3,'toggleBoll'])
Z([a,z[118][1],[[2,'?:'],[[7],[3,'boll']],[1,'amber'],[1,'muted']]])
Z([3,'BOLL'])
Z([[2,'==='],[[7],[3,'cycle']],[1,'D']])
Z([3,'toggleStop'])
Z([a,z[118][1],[[2,'?:'],[[7],[3,'stop']],[1,'amber'],[1,'muted']]])
Z([3,'止损'])
Z([3,'separator'])
Z([3,'oscillator'])
Z([a,z[118][1],[[2,'?:'],[[2,'!'],[[7],[3,'osc']]],[1,'amber'],[1,'muted']]])
Z([3,'VOL'])
Z([3,'VOL'])
Z(z[128])
Z([a,z[118][1],[[2,'?:'],[[7],[3,'osc']],[1,'amber'],[1,'muted']]])
Z([3,'MACD'])
Z([3,'MACD'])
Z(z[40])
Z([3,'scale'])
Z([3,'ratio'])
Z([3,'1.3'])
Z([3,'−'])
Z(z[137])
Z(z[138])
Z([3,'0.75'])
Z([3,'＋'])
Z([3,'section lower'])
Z([3,'tabs hair subtabs'])
Z([[7],[3,'tabs']])
Z(z[66])
Z([3,'tab'])
Z([a,z[68][1],[[2,'?:'],[[2,'==='],[[7],[3,'tab']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z(z[69])
Z([a,z[70][1]])
Z(z[11])
Z(z[34])
Z([3,'tiny muted'])
Z([3,'行情权限 ›'])
Z([[2,'==='],[[7],[3,'tab']],[1,'book']])
Z([[6],[[7],[3,'level']],[3,'ready']])
Z([3,'depth-top'])
Z([3,'between small'])
Z([3,'rise'])
Z([a,[3,'买盘 '],[[6],[[7],[3,'level']],[3,'pct']]])
Z(z[155])
Z([a,[[6],[[7],[3,'level']],[3,'count']],[3,' 档 · 份']])
Z([3,'fall'])
Z([a,[[6],[[7],[3,'level']],[3,'inverse']],[3,' 卖盘']])
Z([3,'compare'])
Z([a,[3,'width:'],[[6],[[7],[3,'level']],[3,'ratio']],[3,'%']])
Z([3,'depth-state between'])
Z(z[60])
Z([a,z[61][1],z[61][2]])
Z([a,[[2,'||'],[[7],[3,'issueBook']],[[2,'?:'],[[7],[3,'connected']],[1,'等待买卖盘数据'],[[7],[3,'status']]]]])
Z(z[34])
Z([3,'link'])
Z([3,'连接说明 ›'])
Z([3,'book'])
Z([[6],[[7],[3,'level']],[3,'rows']])
Z([3,'id'])
Z([3,'between row-book'])
Z([3,'row bid'])
Z([3,'shade'])
Z([a,z[168][1],[[6],[[6],[[7],[3,'item']],[3,'b']],[3,'width']],z[168][3]])
Z([3,'tier'])
Z([a,[3,'买'],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'num rise grow'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'b']],[3,'p']]])
Z([3,'num'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'b']],[3,'v']]])
Z([3,'row ask'])
Z(z[181])
Z([a,z[168][1],[[6],[[6],[[7],[3,'item']],[3,'a']],[3,'width']],z[168][3]])
Z(z[183])
Z([a,[3,'卖'],z[184][2]])
Z([3,'num fall grow'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'a']],[3,'p']]])
Z(z[187])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'a']],[3,'v']]])
Z([3,'caption'])
Z([a,[[2,'?:'],[[6],[[7],[3,'level']],[3,'ready']],[[2,'+'],[[2,'||'],[[6],[[7],[3,'level']],[3,'time']],[1,'时间以行情源为准']],[1,'　委托量按份显示']],[1,'仅展示富途实际返回的档位，空缺以 — 表示。']]])
Z([[2,'==='],[[7],[3,'tab']],[1,'ticks']])
Z([3,'between tick-head'])
Z([3,'muted tiny'])
Z([a,[[2,'?:'],[[6],[[7],[3,'ticks']],[3,'length']],[[2,'+'],[[2,'+'],[1,'最近 '],[[6],[[7],[3,'ticks']],[3,'length']]],[1,' 笔']],[1,'成交方向']]])
Z([3,'seg'])
Z([[7],[3,'filters']])
Z(z[66])
Z([3,'filter'])
Z([a,[3,'part '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[1,0]],[[7],[3,'dir']]],[1,'sel'],[1,'']]])
Z(z[69])
Z([a,z[70][1]])
Z([3,'trades muted hair'])
Z([3,'当地时间'])
Z([3,'成交价'])
Z([3,'成交量'])
Z([3,'方向'])
Z([[7],[3,'ticks']])
Z([3,'seq'])
Z([3,'trades num'])
Z(z[52])
Z([a,[[6],[[7],[3,'item']],[3,'time']]])
Z(z[54][2])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([a,[[6],[[7],[3,'item']],[3,'volume']]])
Z(z[54][2])
Z([a,z[53][1]])
Z([[2,'!'],[[6],[[7],[3,'ticks']],[3,'length']]])
Z(z[29])
Z([3,'h2'])
Z([a,[[2,'||'],[[7],[3,'issueTape']],[[2,'?:'],[[7],[3,'connected']],[1,'暂无匹配成交'],[[7],[3,'status']]]]])
Z([3,'需要富途逐笔行情权限'])
Z(z[34])
Z(z[35])
Z([3,'查看连接'])
Z(z[198])
Z([a,[[6],[[6],[[7],[3,'ticks']],[1,0]],[3,'day']],[3,' · 交易所当地时间，主动买卖方向以行情源为准。']])
Z([3,'pad'])
Z(z[51])
Z(z[228])
Z([a,[[6],[[7],[3,'signal']],[3,'status']]])
Z([3,'num link'])
Z([a,[3,'排名 '],[[6],[[7],[3,'signal']],[3,'rank']]])
Z([3,'hint signal-reason'])
Z([a,[[6],[[7],[3,'signal']],[3,'reason']]])
Z([3,'signal-grid'])
Z([[6],[[7],[3,'signal']],[3,'lines']])
Z([3,'k'])
Z([3,'muted small'])
Z([a,[[6],[[7],[3,'item']],[3,'k']]])
Z(z[187])
Z([a,[[6],[[7],[3,'item']],[3,'v']]])
Z([3,'hint'])
Z([a,[[7],[3,'days']],[3,' · 人民币日线策略，盘中报价不参与轮动。']])
Z([3,'footspace'])
Z([3,'height:100rpx'])
Z([3,'sticky-actions bottom-options'])
Z([3,'star'])
Z([3,'option-link'])
Z(z[8])
Z([[2,'?:'],[[7],[3,'star']],[1,'/assets/watch-on.png'],[1,'/assets/watch.png']])
Z([a,[[2,'?:'],[[7],[3,'star']],[1,'已星标'],[1,'星标']]])
Z([3,'groups'])
Z(z[257])
Z(z[8])
Z([3,'/assets/folder.png'])
Z([3,'分组'])
Z([3,'analysis'])
Z(z[257])
Z(z[8])
Z([3,'/assets/chart.png'])
Z([3,'分析'])
Z([3,'practice'])
Z(z[257])
Z(z[8])
Z([3,'/assets/portfolio.png'])
Z([3,'模拟交易'])
Z([[2,'!'],[[7],[3,'isDefense']]])
Z([3,'configure'])
Z([3,'act grow'])
Z([a,[[2,'?:'],[[7],[3,'watchOnly']],[1,'纳入轮动池'],[1,'轮动设置']]])
Z(z[10])
Z([3,'ghost grow'])
Z([3,'全球市场'])
})(__WXML_GLOBAL__.ops_cached.$gwx_6);return __WXML_GLOBAL__.ops_cached.$gwx_6
}
function gz$gwx_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx_7)return __WXML_GLOBAL__.ops_cached.$gwx_7
__WXML_GLOBAL__.ops_cached.$gwx_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'h1 grow'])
Z([3,'研究'])
Z([3,'tiny muted'])
Z([a,[[7],[3,'day']]])
Z([3,'load'])
Z([3,'tool'])
Z([3,'smicon'])
Z([3,'/assets/refresh.png'])
Z([3,'tabs hair'])
Z([[7],[3,'modes']])
Z([3,'0'])
Z([3,'mode'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[[6],[[7],[3,'item']],[1,0]]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[1,0]])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([[7],[3,'error']])
Z([3,'warning'])
Z([a,[[7],[3,'error']],[3,'　']])
Z([3,'settings'])
Z([3,'link'])
Z([3,'检查连接'])
Z([[7],[3,'busy']])
Z([3,'caption'])
Z([3,'正在读取策略…'])
Z([[2,'==='],[[7],[3,'mode']],[1,'signal']])
Z([3,'practice'])
Z([3,'option panel'])
Z([3,'icon'])
Z([3,'/assets/portfolio-on.png'])
Z([3,'grow bold'])
Z([3,'用模拟资金运行策略'])
Z([3,'amber small'])
Z([3,'预览调仓'])
Z(z[11])
Z([3,'/assets/forward.png'])
Z([3,'panel'])
Z([3,'chead'])
Z([3,'目标配置'])
Z([3,'portfolio'])
Z([3,'link small'])
Z([3,'查看组合 ›'])
Z([3,'targets row'])
Z([[7],[3,'picks']])
Z([3,'symbol'])
Z([3,'open'])
Z([3,'target tap grow'])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z([3,'small clip bold'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([a,[3,'num '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'def']],[1,'muted'],[1,'rise']]])
Z([a,[[6],[[7],[3,'item']],[3,'weight']]])
Z(z[7])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'def']],[1,'防御 · '],[1,'']],[[6],[[7],[3,'item']],[3,'symbol']]])
Z(z[27])
Z([a,[3,'CNY 收盘信号 · '],[[7],[3,'holding']],[3,' 只持仓参与换仓缓冲']])
Z([3,'section'])
Z(z[41])
Z([3,'动量排名'])
Z([3,'small muted'])
Z([3,'含缓冲得分'])
Z([3,'rankline label hair row'])
Z([3,'grow'])
Z([3,'标的'])
Z([3,'val'])
Z([3,'得分'])
Z(z[68])
Z([a,[[7],[3,'ma']],[3,' 偏离']])
Z([3,'status right'])
Z([3,'状态'])
Z([[7],[3,'rows']])
Z(z[48])
Z([3,'hair'])
Z([3,'toggle'])
Z([3,'rankline linebody row tap'])
Z(z[51])
Z([a,[3,'id num '],[[2,'?:'],[[2,'<'],[[6],[[7],[3,'item']],[3,'id']],[1,4]],[1,'amber'],[1,'muted']]])
Z([a,[[6],[[7],[3,'item']],[3,'id']]])
Z(z[66])
Z([3,'bold clip ink'])
Z([a,z[53][1]])
Z([3,'ticker'])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'region']]])
Z([a,z[57][2]])
Z([a,[3,'val num '],[[6],[[7],[3,'item']],[3,'tone']]])
Z([a,[[6],[[7],[3,'item']],[3,'score']]])
Z([3,'val num'])
Z([a,[[6],[[7],[3,'item']],[3,'ma']]])
Z(z[72])
Z([a,[3,'labelstat '],[[6],[[7],[3,'item']],[3,'style']]])
Z([a,[[6],[[7],[3,'item']],[3,'status']]])
Z([[2,'==='],[[7],[3,'active']],[[6],[[7],[3,'item']],[3,'symbol']]])
Z([3,'explain'])
Z([3,'between'])
Z([a,[[6],[[7],[3,'item']],[3,'reason']]])
Z(z[49])
Z(z[24])
Z(z[51])
Z([3,'报价 ›'])
Z([3,'row details'])
Z(z[66])
Z(z[7])
Z([3,'止损 ¥'])
Z([a,[[6],[[7],[3,'item']],[3,'stop']]])
Z(z[66])
Z(z[7])
Z([3,'年化波动'])
Z([a,[[6],[[7],[3,'item']],[3,'vol']]])
Z(z[66])
Z(z[7])
Z([3,'溢价'])
Z([a,[[6],[[7],[3,'item']],[3,'premium']]])
Z(z[66])
Z(z[7])
Z([3,'目标'])
Z([a,z[55][1]])
Z([[2,'!'],[[6],[[7],[3,'rows']],[3,'length']]])
Z(z[27])
Z([3,'暂无信号，请先在「我的」同步日线与汇率。'])
Z(z[27])
Z([3,'点一行展开止损价、波动率与诊断原因。缺少有效盘中估值的 QDII 暂停买入。'])
Z([[2,'==='],[[7],[3,'mode']],[1,'test']])
Z([3,'panel row filters'])
Z([3,'seg'])
Z([3,'frequency'])
Z([a,[3,'part '],[[2,'?:'],[[2,'==='],[[7],[3,'freq']],[1,'W-FRI']],[1,'sel'],[1,'']]])
Z([3,'W-FRI'])
Z([3,'周频'])
Z(z[129])
Z([a,z[130][1],[[2,'?:'],[[2,'==='],[[7],[3,'freq']],[1,'ME']],[1,'sel'],[1,'']]])
Z([3,'ME'])
Z([3,'月频'])
Z(z[66])
Z([[7],[3,'choices']])
Z(z[15])
Z([3,'window'])
Z([a,[3,'frame '],[[2,'?:'],[[2,'==='],[[7],[3,'years']],[[6],[[7],[3,'item']],[1,0]]],[1,'amber bold'],[1,'']]])
Z(z[18])
Z([a,z[19][1]])
Z([[7],[3,'calculating']])
Z([3,'empty'])
Z([3,'正在按实际交易日回测…'])
Z([[7],[3,'testError']])
Z(z[145])
Z([a,[[7],[3,'testError']]])
Z([3,'run'])
Z([3,'ghost compact'])
Z([3,'重新计算'])
Z(z[40])
Z([3,'row stats'])
Z([[7],[3,'metrics']])
Z([3,'name'])
Z([3,'metric'])
Z([3,'label'])
Z([a,z[53][1]])
Z([a,z[54][1],[[6],[[7],[3,'item']],[3,'side']]])
Z([a,[[6],[[7],[3,'item']],[3,'x']]])
Z([3,'between titleline hair'])
Z([3,'bold ink'])
Z([3,'策略净值'])
Z(z[7])
Z([a,[[7],[3,'range']]])
Z([3,'readout small num'])
Z([a,[[7],[3,'readout']]])
Z([3,'reset'])
Z([3,'cursor'])
Z(z[170])
Z([3,'navcanvas'])
Z([1,true])
Z([3,'returns'])
Z([3,'2d'])
Z(z[60])
Z(z[41])
Z([3,'月度收益'])
Z(z[158])
Z([3,'单位 %　·　左右滑动'])
Z([3,'heat'])
Z(z[173])
Z([1,false])
Z([3,'matrix row label'])
Z([3,'year'])
Z([3,'年份'])
Z([[7],[3,'monthHeaders']])
Z([3,'*this'])
Z([3,'cell'])
Z([a,[[7],[3,'item']]])
Z([[7],[3,'months']])
Z(z[185])
Z([3,'matrix row'])
Z([3,'year muted'])
Z([a,[[6],[[7],[3,'item']],[3,'year']]])
Z([3,'v'])
Z([[6],[[7],[3,'item']],[3,'cells']])
Z([3,'i'])
Z([a,[3,'cell num '],[[2,'?:'],[[6],[[7],[3,'v']],[3,'valid']],[1,'ink'],[1,'muted']]])
Z([a,[3,'background:'],[[6],[[7],[3,'v']],[3,'bg']]])
Z([a,[[6],[[7],[3,'v']],[3,'txt']]])
Z(z[27])
Z([3,'收益包含换手费用。历史无逐日 IOPV 时跳过溢价判断。部分年份的全年值仅覆盖样本区间。'])
Z([[6],[[7],[3,'events']],[3,'length']])
Z(z[60])
Z([3,'chead hair'])
Z([3,'风险事件'])
Z(z[158])
Z([a,[3,'共 '],[[6],[[7],[3,'events']],[3,'length']],[3,' 次']])
Z([[7],[3,'events']])
Z([3,'d'])
Z([[2,'||'],[[2,'<'],[[7],[3,'index']],[1,4]],[[7],[3,'showAll']]])
Z([3,'option small'])
Z([3,'muted'])
Z([a,[[6],[[7],[3,'item']],[3,'d']]])
Z(z[66])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([3,'num'])
Z([a,[3,'风险回撤 '],[[6],[[7],[3,'item']],[3,'p']]])
Z([[2,'>'],[[6],[[7],[3,'events']],[3,'length']],[1,4]])
Z([3,'more'])
Z([3,'center link toggle'])
Z([a,[[2,'?:'],[[7],[3,'showAll']],[1,'收起'],[1,'展开全部']]])
Z(z[40])
Z([[7],[3,'rules']])
Z(z[15])
Z([3,'option'])
Z(z[214])
Z([a,[[6],[[7],[3,'item']],[1,0]]])
Z(z[218])
Z([a,z[19][1]])
Z(z[27])
Z([3,'回测按实际周末或月末交易日换仓，非调仓日也检查止损。冷静期结束后重设风控高点。当前信号只基于日线及本地持仓，不会向券商提交委托。'])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_7);return __WXML_GLOBAL__.ops_cached.$gwx_7
}
function gz$gwx_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx_8)return __WXML_GLOBAL__.ops_cached.$gwx_8
__WXML_GLOBAL__.ops_cached.$gwx_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'h1 grow'])
Z([3,'我的'])
Z([3,'refresh'])
Z([3,'tool'])
Z([3,'icon'])
Z([3,'/assets/refresh.png'])
Z([3,'panel pad row gap2'])
Z([3,'logo'])
Z([3,'/assets/mark.png'])
Z([3,'grow'])
Z([3,'brand'])
Z([3,'Aegis Research'])
Z([3,'small muted'])
Z([3,'个人研究工作台　·　行情与模拟调仓'])
Z([3,'practice'])
Z([3,'section option'])
Z(z[9])
Z([3,'/assets/portfolio-on.png'])
Z(z[14])
Z([3,'模拟交易'])
Z([3,'amber small'])
Z([3,'开户赠 $1,000'])
Z([3,'smicon'])
Z([3,'/assets/forward.png'])
Z([3,'section'])
Z([3,'expand'])
Z([3,'option'])
Z(z[14])
Z([3,'电脑网关'])
Z([3,'row gap small'])
Z([a,[3,'dot '],[[2,'?:'],[[7],[3,'connected']],[1,'ok'],[1,'off']]])
Z([a,[[2,'?:'],[[7],[3,'connected']],[1,'已连接'],[1,'未连接']]])
Z(z[27])
Z([[2,'?:'],[[7],[3,'expanded']],[1,'/assets/down.png'],[1,'/assets/forward.png']])
Z([[7],[3,'expanded']])
Z([3,'pad hair'])
Z([3,'label'])
Z([3,'网关地址'])
Z([3,'input'])
Z([3,'field'])
Z([3,'url'])
Z([3,'160'])
Z([3,'https://…'])
Z([[7],[3,'url']])
Z(z[41])
Z([3,'网关配对密钥'])
Z(z[43])
Z(z[44])
Z([3,'key'])
Z([3,'128'])
Z([1,true])
Z([[2,'?:'],[[7],[3,'paired']],[1,'当前地址已保存密钥，留空沿用'],[1,'仅本机可留空，切勿输入券商密码']])
Z([3,'placeholder'])
Z([[7],[3,'key']])
Z([3,'row gap2'])
Z([[7],[3,'paired']])
Z([3,'forget'])
Z([3,'ghost'])
Z([3,'解除'])
Z([3,'pair'])
Z([3,'act grow'])
Z([a,[[2,'?:'],[[7],[3,'pairing']],[1,'连接中…'],[1,'连接并保存']]])
Z([3,'hint pair'])
Z([3,'先在电脑运行 start-mini.cmd。开发者工具可用本机地址，手机需填写可达的电脑网关地址。配对后可编辑本机台账，只连接自己的网关。'])
Z([[7],[3,'error']])
Z([3,'warning'])
Z([a,[[7],[3,'error']]])
Z([3,'guide'])
Z(z[31])
Z(z[14])
Z([3,'富途行情'])
Z([3,'small row gap'])
Z([a,z[35][1],[[2,'?:'],[[6],[[7],[3,'opend']],[3,'connected']],[1,'ok'],[1,'off']]])
Z([a,[[6],[[7],[3,'opend']],[3,'detail']]])
Z(z[27])
Z([[2,'?:'],[[7],[3,'help']],[1,'/assets/down.png'],[1,'/assets/forward.png']])
Z([[7],[3,'help']])
Z([3,'pad desc hair'])
Z([3,'h2'])
Z([3,'连接富途 OpenD'])
Z([3,'1　电脑安装并登录官方 OpenD。仅在官方程序内输入富途账号与密码。'])
Z([a,[3,'2　让 OpenD 和电脑网关保持运行。网关只通过本机端口 '],[[6],[[7],[3,'opend']],[3,'port']],[3,' 读取行情。']])
Z([3,'3　回到自选或报价页自动重连。分时、分钟 K、盘口档数及逐笔取决于市场和账户 API 权限。'])
Z([3,'docs'])
Z([3,'link'])
Z([3,'复制 OpenD 官方说明地址'])
Z([3,'caption'])
Z([a,[[2,'?:'],[[6],[[7],[3,'opend']],[3,'connected']],[1,'行情时间与可用档数以富途返回为准。'],[1,'未收到富途行情时可回看本地日线和历史分钟行情，盘口及逐笔保持空白。']]])
Z(z[29])
Z(z[31])
Z(z[14])
Z([3,'涨跌颜色'])
Z([3,'seg'])
Z([3,'theme'])
Z([a,[3,'part '],[[2,'?:'],[[2,'!'],[[7],[3,'red']]],[1,'sel'],[1,'']]])
Z([3,'green'])
Z([3,'绿涨红跌'])
Z(z[98])
Z([a,z[99][1],[[2,'?:'],[[7],[3,'red']],[1,'sel'],[1,'']]])
Z([3,'red'])
Z([3,'红涨绿跌'])
Z([[7],[3,'storage']])
Z(z[29])
Z([3,'chead'])
Z([3,'本地数仓'])
Z(z[41])
Z([a,[3,'日线 '],[[7],[3,'today']]])
Z([3,'row counts hair'])
Z([[7],[3,'stats']])
Z([3,'1'])
Z([3,'count grow'])
Z([3,'num ink'])
Z([a,[[6],[[7],[3,'item']],[1,0]]])
Z(z[41])
Z([a,[[6],[[7],[3,'item']],[1,1]]])
Z([3,'row pad gap2'])
Z([3,'job'])
Z([3,'ghost grow compact'])
Z([3,'premium'])
Z([a,[[2,'?:'],[[7],[3,'pricing']],[1,'刷新中…'],[1,'刷新 QDII 溢价']]])
Z(z[121])
Z([3,'act grow compact'])
Z([3,'sync'])
Z([a,[[2,'?:'],[[7],[3,'syncing']],[1,'同步中…'],[1,'增量同步']]])
Z([[7],[3,'work']])
Z([3,'id'])
Z([3,'task'])
Z([3,'between small'])
Z([a,[[6],[[7],[3,'item']],[3,'name']],[3,' · '],[[6],[[7],[3,'item']],[3,'progress']]])
Z([3,'tiny muted'])
Z([a,[[6],[[7],[3,'item']],[3,'time']]])
Z([[6],[[7],[3,'item']],[3,'busy']])
Z([3,'hint'])
Z([a,[[6],[[7],[3,'item']],[3,'line']]])
Z([[6],[[7],[3,'item']],[3,'error']])
Z([3,'warn small'])
Z([a,[[6],[[7],[3,'item']],[3,'error']]])
Z([[7],[3,'warnings']])
Z([3,'*this'])
Z(z[70])
Z([a,[[7],[3,'item']]])
Z([3,'logs'])
Z(z[31])
Z([3,'更新记录'])
Z(z[27])
Z([[2,'?:'],[[7],[3,'logging']],[1,'/assets/down.png'],[1,'/assets/forward.png']])
Z([[7],[3,'logging']])
Z([3,'pad desc'])
Z(z[41])
Z([a,[[7],[3,'update']]])
Z([[7],[3,'log']])
Z([3,'index'])
Z([a,z[145][1]])
Z([[2,'&&'],[[7],[3,'storage']],[[6],[[7],[3,'fx']],[3,'length']]])
Z(z[29])
Z([3,'chead hair'])
Z([3,'折算汇率'])
Z(z[41])
Z([3,'本地历史'])
Z([[7],[3,'fx']])
Z(z[130])
Z(z[31])
Z([3,'grow bold'])
Z([a,z[133][1]])
Z([3,'num'])
Z([a,[[6],[[7],[3,'item']],[3,'rate']]])
Z(z[17])
Z([a,[[6],[[7],[3,'item']],[3,'day']]])
Z([3,'caption center'])
Z([3,'Aegis Research  ·  个人研究工具，不提供券商下单'])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_8);return __WXML_GLOBAL__.ops_cached.$gwx_8
}
function gz$gwx_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx_9)return __WXML_GLOBAL__.ops_cached.$gwx_9
__WXML_GLOBAL__.ops_cached.$gwx_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'root '],[[2,'?:'],[[7],[3,'red']],[1,'red'],[1,'']]])
Z([3,'top'])
Z([a,[3,'padding-top:'],[[7],[3,'top']],[3,'px;padding-right:'],[[7],[3,'gap']],[3,'px']])
Z([3,'bar'])
Z([a,[3,'height:'],[[7],[3,'navHeight']],z[2][5]])
Z([3,'h1'])
Z([3,'自选'])
Z([3,'grow'])
Z([3,'编辑自选'])
Z([3,'manage'])
Z([3,'tool'])
Z([3,'icon'])
Z([3,'/assets/edit.png'])
Z([3,'搜索全球 ETF'])
Z([3,'market'])
Z(z[10])
Z(z[11])
Z([3,'/assets/search.png'])
Z([[7],[3,'busy']])
Z([3,'empty'])
Z([3,'正在读取自选…'])
Z([[7],[3,'error']])
Z(z[19])
Z([3,'strong'])
Z([3,'电脑网关暂不可用'])
Z([a,[[7],[3,'error']]])
Z([3,'row center gap2'])
Z([3,'retry'])
Z([3,'ghost compact'])
Z([3,'重试'])
Z([3,'settings'])
Z([3,'act compact'])
Z([3,'连接设置'])
Z([3,'scrollbar hair'])
Z([1,true])
Z(z[34])
Z([1,false])
Z([3,'tabs'])
Z([[7],[3,'groups']])
Z([3,'id'])
Z([3,'switchGroup'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'group']],[[6],[[7],[3,'item']],[3,'id']]],[1,'sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
Z([[7],[3,'emptyStore']])
Z(z[30])
Z([3,'warning between'])
Z([3,'本地暂无日线和汇率'])
Z([3,'link'])
Z([3,'到「我的」增量同步 ›'])
Z([[6],[[7],[3,'header']],[3,'length']])
Z([3,'panel leaders'])
Z([[7],[3,'header']])
Z([3,'symbol'])
Z([3,'open'])
Z([3,'leader tap'])
Z([[6],[[7],[3,'item']],[3,'symbol']])
Z([3,'clip leader-name'])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([a,[3,'num main-price '],[[6],[[7],[3,'item']],[3,'side']]])
Z([a,[[6],[[7],[3,'item']],[3,'price']]])
Z([a,[3,'num small '],z[59][2]])
Z([a,[[6],[[7],[3,'item']],[3,'percent']]])
Z(z[30])
Z([3,'between feedline tap'])
Z([3,'row gap'])
Z([a,[3,'dot '],[[2,'?:'],[[7],[3,'connected']],[1,'ok'],[1,'off']]])
Z([a,[[7],[3,'live']]])
Z(z[65])
Z([a,[[2,'?:'],[[2,'&&'],[[7],[3,'connected']],[[2,'==='],[[7],[3,'mode']],[1,'native']]],[1,'绿点为富途报价'],[[2,'+'],[1,'日线 '],[[7],[3,'date']]]]])
Z([3,'arrow'])
Z([3,'/assets/forward.png'])
Z([3,'panel'])
Z([3,'row cols hair'])
Z([3,'colname'])
Z([3,'名称 / 代码 '])
Z([3,'num'])
Z([a,[[7],[3,'count']]])
Z([3,'coltrend'])
Z([3,'36 日'])
Z([3,'unit'])
Z([3,'colprice'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'native']],[1,'原币'],[1,'人民币']],[3,' ⇄']])
Z([3,'sort'])
Z([3,'colmove'])
Z([3,'涨跌幅 '])
Z([[2,'?:'],[[7],[3,'order']],[1,'amber'],[1,'']])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'order']],[1,1]],[1,'↓'],[[2,'?:'],[[2,'==='],[[7],[3,'order']],[[2,'-'],[1,1]]],[1,'↑'],[1,'⇅']]]])
Z([[7],[3,'rows']])
Z(z[53])
Z([3,'favorite'])
Z(z[54])
Z([3,'row quotes-row tap'])
Z(z[56])
Z(z[74])
Z([3,'clip stock'])
Z([a,z[58][1]])
Z([3,'ticker'])
Z([a,[3,'flag '],[[6],[[7],[3,'item']],[3,'market']]])
Z([a,[[6],[[7],[3,'item']],[3,'region']]])
Z([3,'clip'])
Z([a,[[6],[[7],[3,'item']],[3,'symbol']]])
Z([[6],[[7],[3,'item']],[3,'star']])
Z([3,'star'])
Z([3,'/assets/watch-on.png'])
Z([[6],[[7],[3,'item']],[3,'live']])
Z([3,'dot ok'])
Z([3,'coltrend center'])
Z([a,[3,'spark '],[[6],[[7],[3,'item']],[3,'sparkSide']]])
Z([3,'base'])
Z([3,'seg'])
Z([[6],[[7],[3,'item']],[3,'spark']])
Z([3,'*this'])
Z([3,'line'])
Z([[7],[3,'seg']])
Z([a,[3,'colprice num '],z[59][2]])
Z([a,z[60][1]])
Z(z[84])
Z([a,[3,'bubble num '],z[59][2]])
Z([a,z[62][1]])
Z([[2,'!'],[[7],[3,'count']]])
Z(z[19])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'group']],[1,'fav']],[1,'长按自选行即可设为星标'],[1,'此分组暂无标的']]])
Z(z[14])
Z([3,'watch-add center gap tap'])
Z([3,'smicon'])
Z([3,'/assets/add.png'])
Z([3,'添加全球 ETF'])
Z([3,'caption center'])
Z([a,[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'cny']],[1,'人民币按日线汇率折算'],[1,'走势为最近 36 个交易日']],[3,'　·　长按设星标']])
Z([3,'footspace'])
})(__WXML_GLOBAL__.ops_cached.$gwx_9);return __WXML_GLOBAL__.ops_cached.$gwx_9
}
__WXML_GLOBAL__.ops_set.$gwx=z;
__WXML_GLOBAL__.ops_init.$gwx=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['pages/analysis/index.wxml','pages/groups/index.wxml','pages/market/index.wxml','pages/paper/index.wxml','pages/portfolio/index.wxml','pages/quote/index.wxml','pages/research/index.wxml','pages/settings/index.wxml','pages/watch/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_1()
cs.push("pages/analysis/index.wxml:view:1:1")
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
cs.push("pages/analysis/index.wxml:view:2:4")
var oD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/analysis/index.wxml:view:2:76")
var fE=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/analysis/index.wxml:view:3:6")
var cF=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
cs.push("pages/analysis/index.wxml:image:3:49")
var hG=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
cs.pop()
_(cF,hG)
cs.pop()
_(fE,cF)
cs.push("pages/analysis/index.wxml:view:3:100")
var oH=_n('view')
_rz(z,oH,'class',9,e,s,gg)
var cI=_oz(z,10,e,s,gg)
_(oH,cI)
cs.pop()
_(fE,oH)
cs.pop()
_(oD,fE)
cs.pop()
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
cs.push("pages/analysis/index.wxml:view:5:4")
cs.push("pages/analysis/index.wxml:view:5:4")
var oJ=_n('view')
_rz(z,oJ,'class',12,e,s,gg)
var lK=_oz(z,13,e,s,gg)
_(oJ,lK)
cs.pop()
_(xC,oJ)
cs.pop()
}
else if(_oz(z,14,e,s,gg)){xC.wxVkey=2
cs.push("pages/analysis/index.wxml:view:6:4")
cs.push("pages/analysis/index.wxml:view:6:4")
var aL=_n('view')
_rz(z,aL,'class',15,e,s,gg)
var tM=_oz(z,16,e,s,gg)
_(aL,tM)
cs.push("pages/analysis/index.wxml:view:6:53")
var eN=_n('view')
cs.push("pages/analysis/index.wxml:view:6:59")
var bO=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var oP=_oz(z,19,e,s,gg)
_(bO,oP)
cs.pop()
_(eN,bO)
cs.pop()
_(aL,eN)
cs.pop()
_(xC,aL)
cs.pop()
}
else{xC.wxVkey=3
cs.push("pages/analysis/index.wxml:block:7:4")
cs.push("pages/analysis/index.wxml:view:8:6")
var xQ=_n('view')
_rz(z,xQ,'class',20,e,s,gg)
cs.push("pages/analysis/index.wxml:view:9:8")
var oR=_n('view')
_rz(z,oR,'class',21,e,s,gg)
cs.push("pages/analysis/index.wxml:text:9:45")
var fS=_n('text')
_rz(z,fS,'class',22,e,s,gg)
var cT=_oz(z,23,e,s,gg)
_(fS,cT)
cs.pop()
_(oR,fS)
cs.push("pages/analysis/index.wxml:text:9:93")
var hU=_n('text')
_rz(z,hU,'class',24,e,s,gg)
var oV=_oz(z,25,e,s,gg)
_(hU,oV)
cs.pop()
_(oR,hU)
cs.push("pages/analysis/index.wxml:text:9:133")
var cW=_n('text')
_rz(z,cW,'class',26,e,s,gg)
var oX=_oz(z,27,e,s,gg)
_(cW,oX)
cs.pop()
_(oR,cW)
cs.pop()
_(xQ,oR)
cs.push("pages/analysis/index.wxml:view:10:8")
var lY=_n('view')
_rz(z,lY,'class',28,e,s,gg)
var aZ=_oz(z,29,e,s,gg)
_(lY,aZ)
cs.push("pages/analysis/index.wxml:text:10:43")
var t1=_n('text')
_rz(z,t1,'class',30,e,s,gg)
var e2=_oz(z,31,e,s,gg)
_(t1,e2)
cs.pop()
_(lY,t1)
cs.pop()
_(xQ,lY)
cs.push("pages/analysis/index.wxml:canvas:11:8")
var b3=_mz(z,'canvas',['bindtouchend',32,'bindtouchstart',1,'catchtouchmove',2,'class',3,'data-v',4,'disableScroll',5,'id',6,'type',7],[],e,s,gg)
cs.pop()
_(xQ,b3)
cs.push("pages/analysis/index.wxml:view:12:8")
var o4=_n('view')
_rz(z,o4,'class',40,e,s,gg)
var x5=_v()
_(o4,x5)
cs.push("pages/analysis/index.wxml:view:13:10")
var o6=function(c8,f7,h9,gg){
cs.push("pages/analysis/index.wxml:view:13:10")
var cAB=_mz(z,'view',['bindtap',43,'class',1,'data-v',2],[],c8,f7,gg)
cs.push("pages/analysis/index.wxml:view:13:136")
var oBB=_mz(z,'view',['class',46,'style',1],[],c8,f7,gg)
cs.pop()
_(cAB,oBB)
cs.push("pages/analysis/index.wxml:text:13:195")
var lCB=_n('text')
var aDB=_oz(z,48,c8,f7,gg)
_(lCB,aDB)
cs.pop()
_(cAB,lCB)
cs.push("pages/analysis/index.wxml:text:13:221")
var tEB=_n('text')
_rz(z,tEB,'class',49,c8,f7,gg)
var eFB=_oz(z,50,c8,f7,gg)
_(tEB,eFB)
cs.pop()
_(cAB,tEB)
cs.pop()
_(h9,cAB)
return h9
}
x5.wxXCkey=2
_2z(z,41,o6,e,s,gg,x5,'item','index','year')
cs.pop()
cs.pop()
_(xQ,o4)
cs.push("pages/analysis/index.wxml:view:15:8")
var bGB=_n('view')
_rz(z,bGB,'class',51,e,s,gg)
var oHB=_oz(z,52,e,s,gg)
_(bGB,oHB)
cs.pop()
_(xQ,bGB)
cs.pop()
_(xC,xQ)
cs.push("pages/analysis/index.wxml:view:17:6")
var xIB=_n('view')
_rz(z,xIB,'class',53,e,s,gg)
cs.push("pages/analysis/index.wxml:view:18:8")
var oJB=_n('view')
_rz(z,oJB,'class',54,e,s,gg)
var fKB=_oz(z,55,e,s,gg)
_(oJB,fKB)
cs.push("pages/analysis/index.wxml:view:18:46")
var cLB=_n('view')
_rz(z,cLB,'class',56,e,s,gg)
var hMB=_v()
_(cLB,hMB)
cs.push("pages/analysis/index.wxml:view:18:64")
var oNB=function(oPB,cOB,lQB,gg){
cs.push("pages/analysis/index.wxml:view:18:64")
var tSB=_mz(z,'view',['bindtap',59,'class',1,'data-v',2],[],oPB,cOB,gg)
var eTB=_oz(z,62,oPB,cOB,gg)
_(tSB,eTB)
cs.pop()
_(lQB,tSB)
return lQB
}
hMB.wxXCkey=2
_2z(z,57,oNB,e,s,gg,hMB,'item','index','*this')
cs.pop()
cs.pop()
_(oJB,cLB)
cs.pop()
_(xIB,oJB)
cs.push("pages/analysis/index.wxml:view:19:8")
var bUB=_n('view')
_rz(z,bUB,'class',63,e,s,gg)
cs.push("pages/analysis/index.wxml:text:19:43")
var oVB=_n('text')
var xWB=_oz(z,64,e,s,gg)
_(oVB,xWB)
cs.pop()
_(bUB,oVB)
cs.push("pages/analysis/index.wxml:text:19:84")
var oXB=_n('text')
var fYB=_oz(z,65,e,s,gg)
_(oXB,fYB)
cs.pop()
_(bUB,oXB)
cs.pop()
_(xIB,bUB)
cs.push("pages/analysis/index.wxml:canvas:20:8")
var cZB=_mz(z,'canvas',['bindtouchend',66,'bindtouchstart',1,'catchtouchmove',2,'class',3,'data-v',4,'disableScroll',5,'id',6,'type',7],[],e,s,gg)
cs.pop()
_(xIB,cZB)
cs.push("pages/analysis/index.wxml:view:21:8")
var h1B=_n('view')
_rz(z,h1B,'class',74,e,s,gg)
var o2B=_v()
_(h1B,o2B)
cs.push("pages/analysis/index.wxml:view:22:10")
var c3B=function(l5B,o4B,a6B,gg){
cs.push("pages/analysis/index.wxml:view:22:10")
var e8B=_n('view')
_rz(z,e8B,'class',77,l5B,o4B,gg)
cs.push("pages/analysis/index.wxml:view:22:68")
var b9B=_n('view')
_rz(z,b9B,'class',78,l5B,o4B,gg)
var o0B=_oz(z,79,l5B,o4B,gg)
_(b9B,o0B)
cs.pop()
_(e8B,b9B)
cs.push("pages/analysis/index.wxml:view:22:129")
var xAC=_n('view')
_rz(z,xAC,'class',80,l5B,o4B,gg)
var oBC=_oz(z,81,l5B,o4B,gg)
_(xAC,oBC)
cs.pop()
_(e8B,xAC)
cs.push("pages/analysis/index.wxml:view:22:168")
var fCC=_n('view')
_rz(z,fCC,'class',82,l5B,o4B,gg)
var cDC=_oz(z,83,l5B,o4B,gg)
_(fCC,cDC)
cs.pop()
_(e8B,fCC)
cs.pop()
_(a6B,e8B)
return a6B
}
o2B.wxXCkey=2
_2z(z,75,c3B,e,s,gg,o2B,'item','index','k')
cs.pop()
cs.pop()
_(xIB,h1B)
cs.push("pages/analysis/index.wxml:view:24:8")
var hEC=_n('view')
_rz(z,hEC,'class',84,e,s,gg)
var oFC=_oz(z,85,e,s,gg)
_(hEC,oFC)
cs.pop()
_(xIB,hEC)
cs.pop()
_(xC,xIB)
cs.pop()
}
cs.push("pages/analysis/index.wxml:view:27:4")
var cGC=_n('view')
_rz(z,cGC,'class',86,e,s,gg)
cs.pop()
_(oB,cGC)
xC.wxXCkey=1
cs.pop()
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx_2()
cs.push("pages/groups/index.wxml:view:1:1")
var lIC=_n('view')
_rz(z,lIC,'class',0,e,s,gg)
cs.push("pages/groups/index.wxml:view:2:4")
var bMC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/groups/index.wxml:view:2:76")
var oNC=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/groups/index.wxml:view:3:6")
var xOC=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
cs.push("pages/groups/index.wxml:image:3:49")
var oPC=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
cs.pop()
_(xOC,oPC)
cs.pop()
_(oNC,xOC)
cs.push("pages/groups/index.wxml:view:3:100")
var fQC=_n('view')
_rz(z,fQC,'class',9,e,s,gg)
var cRC=_oz(z,10,e,s,gg)
_(fQC,cRC)
cs.pop()
_(oNC,fQC)
cs.pop()
_(bMC,oNC)
cs.pop()
_(lIC,bMC)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,11,e,s,gg)){aJC.wxVkey=1
cs.push("pages/groups/index.wxml:view:5:4")
cs.push("pages/groups/index.wxml:view:5:4")
var hSC=_n('view')
_rz(z,hSC,'class',12,e,s,gg)
var oTC=_oz(z,13,e,s,gg)
_(hSC,oTC)
cs.push("pages/groups/index.wxml:text:5:56")
var cUC=_mz(z,'text',['bindtap',14,'class',1],[],e,s,gg)
var oVC=_oz(z,16,e,s,gg)
_(cUC,oVC)
cs.pop()
_(hSC,cUC)
cs.pop()
_(aJC,hSC)
cs.pop()
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,17,e,s,gg)){tKC.wxVkey=1
cs.push("pages/groups/index.wxml:view:6:4")
cs.push("pages/groups/index.wxml:view:6:4")
var lWC=_n('view')
_rz(z,lWC,'class',18,e,s,gg)
var aXC=_oz(z,19,e,s,gg)
_(lWC,aXC)
cs.pop()
_(tKC,lWC)
cs.pop()
}
else if(_oz(z,20,e,s,gg)){tKC.wxVkey=2
cs.push("pages/groups/index.wxml:block:7:4")
cs.push("pages/groups/index.wxml:view:8:6")
var tYC=_n('view')
_rz(z,tYC,'class',21,e,s,gg)
cs.push("pages/groups/index.wxml:input:9:8")
var eZC=_mz(z,'input',['bindinput',22,'class',1,'confirmType',2,'focus',3,'maxlength',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
cs.pop()
_(tYC,eZC)
cs.pop()
_(tKC,tYC)
cs.push("pages/groups/index.wxml:view:11:6")
var b1C=_n('view')
_rz(z,b1C,'class',30,e,s,gg)
cs.push("pages/groups/index.wxml:view:11:28")
var o2C=_n('view')
_rz(z,o2C,'class',31,e,s,gg)
var x3C=_oz(z,32,e,s,gg)
_(o2C,x3C)
cs.push("pages/groups/index.wxml:text:11:65")
var o4C=_n('text')
_rz(z,o4C,'class',33,e,s,gg)
var f5C=_oz(z,34,e,s,gg)
_(o4C,f5C)
cs.pop()
_(o2C,o4C)
cs.pop()
_(b1C,o2C)
var c6C=_v()
_(b1C,c6C)
cs.push("pages/groups/index.wxml:view:12:8")
var h7C=function(c9C,o8C,o0C,gg){
cs.push("pages/groups/index.wxml:view:12:8")
var aBD=_mz(z,'view',['bindtap',37,'class',1,'data-v',2],[],c9C,o8C,gg)
cs.push("pages/groups/index.wxml:view:13:10")
var tCD=_n('view')
_rz(z,tCD,'class',40,c9C,o8C,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,41,c9C,o8C,gg)){eDD.wxVkey=1
cs.push("pages/groups/index.wxml:image:13:55")
cs.push("pages/groups/index.wxml:image:13:55")
var bED=_mz(z,'image',['class',42,'src',1],[],c9C,o8C,gg)
cs.pop()
_(eDD,bED)
cs.pop()
}
eDD.wxXCkey=1
cs.pop()
_(aBD,tCD)
cs.push("pages/groups/index.wxml:view:14:10")
var oFD=_n('view')
_rz(z,oFD,'class',44,c9C,o8C,gg)
var xGD=_oz(z,45,c9C,o8C,gg)
_(oFD,xGD)
cs.pop()
_(aBD,oFD)
cs.push("pages/groups/index.wxml:view:14:54")
var oHD=_n('view')
_rz(z,oHD,'class',46,c9C,o8C,gg)
cs.push("pages/groups/index.wxml:text:14:75")
var fID=_n('text')
_rz(z,fID,'class',47,c9C,o8C,gg)
var cJD=_oz(z,48,c9C,o8C,gg)
_(fID,cJD)
cs.pop()
_(oHD,fID)
var hKD=_oz(z,49,c9C,o8C,gg)
_(oHD,hKD)
cs.pop()
_(aBD,oHD)
cs.pop()
_(o0C,aBD)
return o0C
}
c6C.wxXCkey=2
_2z(z,35,h7C,e,s,gg,c6C,'item','index','symbol')
cs.pop()
cs.pop()
_(tKC,b1C)
cs.pop()
}
else{tKC.wxVkey=3
cs.push("pages/groups/index.wxml:block:18:4")
cs.push("pages/groups/index.wxml:view:19:6")
var cMD=_n('view')
_rz(z,cMD,'class',50,e,s,gg)
var oND=_oz(z,51,e,s,gg)
_(cMD,oND)
cs.pop()
_(tKC,cMD)
cs.push("pages/groups/index.wxml:view:20:6")
var lOD=_n('view')
_rz(z,lOD,'class',52,e,s,gg)
cs.push("pages/groups/index.wxml:view:21:8")
var aPD=_mz(z,'view',['bindtap',53,'class',1,'data-v',2],[],e,s,gg)
cs.push("pages/groups/index.wxml:image:21:61")
var tQD=_mz(z,'image',['class',56,'src',1],[],e,s,gg)
cs.pop()
_(aPD,tQD)
cs.push("pages/groups/index.wxml:view:21:105")
var eRD=_n('view')
_rz(z,eRD,'class',58,e,s,gg)
var bSD=_oz(z,59,e,s,gg)
_(eRD,bSD)
cs.pop()
_(aPD,eRD)
cs.push("pages/groups/index.wxml:text:21:143")
var oTD=_n('text')
var xUD=_oz(z,60,e,s,gg)
_(oTD,xUD)
cs.pop()
_(aPD,oTD)
cs.pop()
_(lOD,aPD)
var oVD=_v()
_(lOD,oVD)
cs.push("pages/groups/index.wxml:view:22:8")
var fWD=function(hYD,cXD,oZD,gg){
cs.push("pages/groups/index.wxml:view:22:8")
var o2D=_mz(z,'view',['bindtap',63,'class',1,'data-v',2],[],hYD,cXD,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,66,hYD,cXD,gg)){l3D.wxVkey=1
cs.push("pages/groups/index.wxml:view:23:10")
cs.push("pages/groups/index.wxml:view:23:10")
var e6D=_n('view')
_rz(z,e6D,'class',67,hYD,cXD,gg)
var b7D=_v()
_(e6D,b7D)
if(_oz(z,68,hYD,cXD,gg)){b7D.wxVkey=1
cs.push("pages/groups/index.wxml:image:23:78")
cs.push("pages/groups/index.wxml:image:23:78")
var o8D=_mz(z,'image',['class',69,'src',1],[],hYD,cXD,gg)
cs.pop()
_(b7D,o8D)
cs.pop()
}
b7D.wxXCkey=1
cs.pop()
_(l3D,e6D)
cs.pop()
}
cs.push("pages/groups/index.wxml:view:24:10")
var x9D=_n('view')
_rz(z,x9D,'class',71,hYD,cXD,gg)
cs.push("pages/groups/index.wxml:view:24:29")
var o0D=_n('view')
_rz(z,o0D,'class',72,hYD,cXD,gg)
var fAE=_oz(z,73,hYD,cXD,gg)
_(o0D,fAE)
cs.pop()
_(x9D,o0D)
cs.push("pages/groups/index.wxml:view:24:73")
var cBE=_n('view')
_rz(z,cBE,'class',74,hYD,cXD,gg)
var hCE=_oz(z,75,hYD,cXD,gg)
_(cBE,hCE)
cs.pop()
_(x9D,cBE)
cs.pop()
_(o2D,x9D)
var a4D=_v()
_(o2D,a4D)
if(_oz(z,76,hYD,cXD,gg)){a4D.wxVkey=1
cs.push("pages/groups/index.wxml:block:25:10")
cs.push("pages/groups/index.wxml:view:25:37")
var oDE=_mz(z,'view',['catchtap',77,'class',1,'data-v',2],[],hYD,cXD,gg)
var cEE=_oz(z,80,hYD,cXD,gg)
_(oDE,cEE)
cs.pop()
_(a4D,oDE)
cs.push("pages/groups/index.wxml:view:25:132")
var oFE=_mz(z,'view',['catchtap',81,'class',1,'data-v',2],[],hYD,cXD,gg)
var lGE=_oz(z,84,hYD,cXD,gg)
_(oFE,lGE)
cs.pop()
_(a4D,oFE)
cs.pop()
}
cs.push("pages/groups/index.wxml:view:26:10")
var aHE=_mz(z,'view',['catchtap',85,'class',1,'data-v',2],[],hYD,cXD,gg)
cs.push("pages/groups/index.wxml:image:26:64")
var tIE=_mz(z,'image',['class',88,'src',1],[],hYD,cXD,gg)
cs.pop()
_(aHE,tIE)
cs.pop()
_(o2D,aHE)
var t5D=_v()
_(o2D,t5D)
if(_oz(z,90,hYD,cXD,gg)){t5D.wxVkey=1
cs.push("pages/groups/index.wxml:view:27:10")
cs.push("pages/groups/index.wxml:view:27:10")
var eJE=_mz(z,'view',['catchtap',91,'class',1,'data-v',2],[],hYD,cXD,gg)
cs.push("pages/groups/index.wxml:image:27:86")
var bKE=_mz(z,'image',['class',94,'src',1],[],hYD,cXD,gg)
cs.pop()
_(eJE,bKE)
cs.pop()
_(t5D,eJE)
cs.pop()
}
l3D.wxXCkey=1
a4D.wxXCkey=1
t5D.wxXCkey=1
cs.pop()
_(oZD,o2D)
return oZD
}
oVD.wxXCkey=2
_2z(z,61,fWD,e,s,gg,oVD,'item','index','name')
cs.pop()
cs.pop()
_(tKC,lOD)
var oLD=_v()
_(tKC,oLD)
if(_oz(z,96,e,s,gg)){oLD.wxVkey=1
cs.push("pages/groups/index.wxml:view:30:6")
cs.push("pages/groups/index.wxml:view:30:6")
var oLE=_n('view')
_rz(z,oLE,'class',97,e,s,gg)
cs.push("pages/groups/index.wxml:view:30:53")
var xME=_n('view')
_rz(z,xME,'class',98,e,s,gg)
var oNE=_oz(z,99,e,s,gg)
_(xME,oNE)
cs.pop()
_(oLE,xME)
var fOE=_oz(z,100,e,s,gg)
_(oLE,fOE)
cs.pop()
_(oLD,oLE)
cs.pop()
}
oLD.wxXCkey=1
cs.pop()
}
var eLC=_v()
_(lIC,eLC)
if(_oz(z,101,e,s,gg)){eLC.wxVkey=1
cs.push("pages/groups/index.wxml:view:32:4")
cs.push("pages/groups/index.wxml:view:32:4")
var cPE=_n('view')
_rz(z,cPE,'class',102,e,s,gg)
cs.push("pages/groups/index.wxml:view:32:51")
var hQE=_mz(z,'view',['bindtap',103,'class',1],[],e,s,gg)
var oRE=_oz(z,105,e,s,gg)
_(hQE,oRE)
cs.pop()
_(cPE,hQE)
cs.push("pages/groups/index.wxml:view:32:99")
var cSE=_mz(z,'view',['bindtap',106,'class',1],[],e,s,gg)
var oTE=_oz(z,108,e,s,gg)
_(cSE,oTE)
cs.pop()
_(cPE,cSE)
cs.pop()
_(eLC,cPE)
cs.pop()
}
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
cs.pop()
_(r,lIC)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx_3()
cs.push("pages/market/index.wxml:view:1:1")
var aVE=_n('view')
_rz(z,aVE,'class',0,e,s,gg)
cs.push("pages/market/index.wxml:view:2:4")
var eXE=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/market/index.wxml:view:2:76")
var bYE=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,5,e,s,gg)){oZE.wxVkey=1
cs.push("pages/market/index.wxml:block:3:6")
cs.push("pages/market/index.wxml:view:3:41")
var x1E=_n('view')
_rz(z,x1E,'class',6,e,s,gg)
var o2E=_oz(z,7,e,s,gg)
_(x1E,o2E)
cs.pop()
_(oZE,x1E)
cs.push("pages/market/index.wxml:view:3:71")
var f3E=_n('view')
_rz(z,f3E,'class',8,e,s,gg)
cs.pop()
_(oZE,f3E)
cs.push("pages/market/index.wxml:view:3:97")
var c4E=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var h5E=_oz(z,11,e,s,gg)
_(c4E,h5E)
cs.push("pages/market/index.wxml:image:3:169")
var o6E=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
cs.pop()
_(c4E,o6E)
cs.pop()
_(oZE,c4E)
cs.pop()
}
else{oZE.wxVkey=2
cs.push("pages/market/index.wxml:block:4:6")
cs.push("pages/market/index.wxml:view:4:21")
var c7E=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:image:4:66")
var o8E=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(c7E,o8E)
cs.pop()
_(oZE,c7E)
cs.push("pages/market/index.wxml:view:4:117")
var l9E=_n('view')
_rz(z,l9E,'class',18,e,s,gg)
var a0E=_oz(z,19,e,s,gg)
_(l9E,a0E)
cs.pop()
_(oZE,l9E)
cs.pop()
}
oZE.wxXCkey=1
cs.pop()
_(eXE,bYE)
cs.pop()
_(aVE,eXE)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,20,e,s,gg)){tWE.wxVkey=1
cs.push("pages/market/index.wxml:block:6:4")
cs.push("pages/market/index.wxml:view:7:6")
var oFF=_n('view')
_rz(z,oFF,'class',21,e,s,gg)
cs.push("pages/market/index.wxml:view:8:8")
var fGF=_n('view')
_rz(z,fGF,'class',22,e,s,gg)
cs.push("pages/market/index.wxml:image:8:40")
var hIF=_mz(z,'image',['class',23,'src',1],[],e,s,gg)
cs.pop()
_(fGF,hIF)
cs.push("pages/market/index.wxml:input:9:10")
var oJF=_mz(z,'input',['bindconfirm',25,'bindinput',1,'class',2,'confirmType',3,'maxlength',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
cs.pop()
_(fGF,oJF)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,33,e,s,gg)){cHF.wxVkey=1
cs.push("pages/market/index.wxml:image:10:10")
cs.push("pages/market/index.wxml:image:10:10")
var cKF=_mz(z,'image',['bindtap',34,'class',1,'src',2],[],e,s,gg)
cs.pop()
_(cHF,cKF)
cs.pop()
}
cHF.wxXCkey=1
cs.pop()
_(oFF,fGF)
cs.push("pages/market/index.wxml:view:11:15")
var oLF=_mz(z,'view',['bindtap',37,'class',1],[],e,s,gg)
var lMF=_oz(z,39,e,s,gg)
_(oLF,lMF)
cs.pop()
_(oFF,oLF)
cs.pop()
_(tWE,oFF)
var tAF=_v()
_(tWE,tAF)
if(_oz(z,40,e,s,gg)){tAF.wxVkey=1
cs.push("pages/market/index.wxml:view:13:6")
cs.push("pages/market/index.wxml:view:13:6")
var aNF=_n('view')
_rz(z,aNF,'class',41,e,s,gg)
var tOF=_v()
_(aNF,tOF)
cs.push("pages/market/index.wxml:view:14:8")
var ePF=function(oRF,bQF,xSF,gg){
cs.push("pages/market/index.wxml:view:14:8")
var fUF=_mz(z,'view',['bindtap',44,'class',1,'data-v',2],[],oRF,bQF,gg)
cs.push("pages/market/index.wxml:view:14:132")
var cVF=_n('view')
_rz(z,cVF,'class',47,oRF,bQF,gg)
var hWF=_oz(z,48,oRF,bQF,gg)
_(cVF,hWF)
cs.pop()
_(fUF,cVF)
cs.push("pages/market/index.wxml:view:14:171")
var oXF=_n('view')
_rz(z,oXF,'class',49,oRF,bQF,gg)
var cYF=_oz(z,50,oRF,bQF,gg)
_(oXF,cYF)
cs.pop()
_(fUF,oXF)
cs.pop()
_(xSF,fUF)
return xSF
}
tOF.wxXCkey=2
_2z(z,42,ePF,e,s,gg,tOF,'item','index','id')
cs.pop()
cs.pop()
_(tAF,aNF)
cs.pop()
}
else{tAF.wxVkey=2
cs.push("pages/market/index.wxml:scroll-view:16:6")
cs.push("pages/market/index.wxml:scroll-view:16:6")
var oZF=_mz(z,'scroll-view',['class',51,'scrollX',1,'showScrollbar',2],[],e,s,gg)
cs.push("pages/market/index.wxml:view:16:97")
var l1F=_n('view')
_rz(z,l1F,'class',54,e,s,gg)
var a2F=_v()
_(l1F,a2F)
cs.push("pages/market/index.wxml:view:17:8")
var t3F=function(b5F,e4F,o6F,gg){
cs.push("pages/market/index.wxml:view:17:8")
var o8F=_mz(z,'view',['bindtap',57,'class',1,'data-v',2],[],b5F,e4F,gg)
var f9F=_oz(z,60,b5F,e4F,gg)
_(o8F,f9F)
cs.pop()
_(o6F,o8F)
return o6F
}
a2F.wxXCkey=2
_2z(z,55,t3F,e,s,gg,a2F,'item','index','id')
cs.pop()
cs.pop()
_(oZF,l1F)
cs.pop()
_(tAF,oZF)
cs.pop()
}
var eBF=_v()
_(tWE,eBF)
if(_oz(z,61,e,s,gg)){eBF.wxVkey=1
cs.push("pages/market/index.wxml:view:19:6")
cs.push("pages/market/index.wxml:view:19:6")
var c0F=_n('view')
_rz(z,c0F,'class',62,e,s,gg)
var hAG=_oz(z,63,e,s,gg)
_(c0F,hAG)
cs.pop()
_(eBF,c0F)
cs.pop()
}
var bCF=_v()
_(tWE,bCF)
if(_oz(z,64,e,s,gg)){bCF.wxVkey=1
cs.push("pages/market/index.wxml:view:20:6")
cs.push("pages/market/index.wxml:view:20:6")
var oBG=_n('view')
_rz(z,oBG,'class',65,e,s,gg)
var cCG=_oz(z,66,e,s,gg)
_(oBG,cCG)
cs.push("pages/market/index.wxml:text:20:58")
var oDG=_mz(z,'text',['bindtap',67,'class',1],[],e,s,gg)
var lEG=_oz(z,69,e,s,gg)
_(oDG,lEG)
cs.pop()
_(oBG,oDG)
var aFG=_oz(z,70,e,s,gg)
_(oBG,aFG)
cs.push("pages/market/index.wxml:text:20:109")
var tGG=_mz(z,'text',['bindtap',71,'class',1],[],e,s,gg)
var eHG=_oz(z,73,e,s,gg)
_(tGG,eHG)
cs.pop()
_(oBG,tGG)
cs.pop()
_(bCF,oBG)
cs.pop()
}
var oDF=_v()
_(tWE,oDF)
if(_oz(z,74,e,s,gg)){oDF.wxVkey=1
cs.push("pages/market/index.wxml:view:21:6")
cs.push("pages/market/index.wxml:view:21:6")
var bIG=_n('view')
_rz(z,bIG,'class',75,e,s,gg)
var oJG=_oz(z,76,e,s,gg)
_(bIG,oJG)
cs.pop()
_(oDF,bIG)
cs.pop()
}
var xEF=_v()
_(tWE,xEF)
if(_oz(z,77,e,s,gg)){xEF.wxVkey=1
cs.push("pages/market/index.wxml:view:22:6")
cs.push("pages/market/index.wxml:view:22:6")
var xKG=_n('view')
_rz(z,xKG,'class',78,e,s,gg)
cs.push("pages/market/index.wxml:view:23:8")
var oLG=_n('view')
_rz(z,oLG,'class',79,e,s,gg)
var fMG=_oz(z,80,e,s,gg)
_(oLG,fMG)
cs.push("pages/market/index.wxml:text:23:43")
var cNG=_n('text')
_rz(z,cNG,'class',81,e,s,gg)
var hOG=_oz(z,82,e,s,gg)
_(cNG,hOG)
cs.pop()
_(oLG,cNG)
cs.pop()
_(xKG,oLG)
cs.push("pages/market/index.wxml:view:24:8")
var oPG=_n('view')
_rz(z,oPG,'class',83,e,s,gg)
var cQG=_v()
_(oPG,cQG)
cs.push("pages/market/index.wxml:view:25:10")
var oRG=function(aTG,lSG,tUG,gg){
cs.push("pages/market/index.wxml:view:25:10")
var bWG=_mz(z,'view',['bindtap',86,'class',1,'data-v',2],[],aTG,lSG,gg)
cs.push("pages/market/index.wxml:view:26:12")
var oXG=_n('view')
_rz(z,oXG,'class',89,aTG,lSG,gg)
var xYG=_oz(z,90,aTG,lSG,gg)
_(oXG,xYG)
cs.pop()
_(bWG,oXG)
cs.push("pages/market/index.wxml:view:27:12")
var oZG=_n('view')
_rz(z,oZG,'class',91,aTG,lSG,gg)
var f1G=_oz(z,92,aTG,lSG,gg)
_(oZG,f1G)
cs.pop()
_(bWG,oZG)
cs.push("pages/market/index.wxml:view:27:66")
var c2G=_n('view')
_rz(z,c2G,'class',93,aTG,lSG,gg)
var h3G=_oz(z,94,aTG,lSG,gg)
_(c2G,h3G)
cs.pop()
_(bWG,c2G)
cs.push("pages/market/index.wxml:view:28:12")
var o4G=_n('view')
_rz(z,o4G,'class',95,aTG,lSG,gg)
cs.push("pages/market/index.wxml:view:28:46")
var c5G=_n('view')
_rz(z,c5G,'class',96,aTG,lSG,gg)
cs.pop()
_(o4G,c5G)
var o6G=_v()
_(o4G,o6G)
cs.push("pages/market/index.wxml:view:28:72")
var l7G=function(t9G,a8G,e0G,gg){
cs.push("pages/market/index.wxml:view:28:72")
var oBH=_mz(z,'view',['class',100,'style',1],[],t9G,a8G,gg)
cs.pop()
_(e0G,oBH)
return e0G
}
o6G.wxXCkey=2
_2z(z,98,l7G,aTG,lSG,gg,o6G,'line','index','index')
cs.pop()
cs.pop()
_(bWG,o4G)
cs.push("pages/market/index.wxml:view:29:12")
var xCH=_n('view')
_rz(z,xCH,'class',102,aTG,lSG,gg)
var oDH=_oz(z,103,aTG,lSG,gg)
_(xCH,oDH)
cs.pop()
_(bWG,xCH)
cs.pop()
_(tUG,bWG)
return tUG
}
cQG.wxXCkey=2
_2z(z,84,oRG,e,s,gg,cQG,'item','index','symbol')
cs.pop()
cs.pop()
_(xKG,oPG)
cs.pop()
_(xEF,xKG)
cs.pop()
}
cs.push("pages/market/index.wxml:view:33:6")
var fEH=_n('view')
_rz(z,fEH,'class',104,e,s,gg)
cs.push("pages/market/index.wxml:view:34:8")
var cIH=_n('view')
_rz(z,cIH,'class',105,e,s,gg)
var oJH=_oz(z,106,e,s,gg)
_(cIH,oJH)
cs.push("pages/market/index.wxml:text:34:88")
var lKH=_n('text')
_rz(z,lKH,'class',107,e,s,gg)
var aLH=_oz(z,108,e,s,gg)
_(lKH,aLH)
cs.pop()
_(cIH,lKH)
cs.pop()
_(fEH,cIH)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,109,e,s,gg)){cFH.wxVkey=1
cs.push("pages/market/index.wxml:view:35:8")
cs.push("pages/market/index.wxml:view:35:8")
var tMH=_mz(z,'view',['bindtap',110,'class',1,'data-v',2],[],e,s,gg)
cs.push("pages/market/index.wxml:view:36:10")
var eNH=_n('view')
_rz(z,eNH,'class',113,e,s,gg)
cs.push("pages/market/index.wxml:view:36:29")
var bOH=_n('view')
_rz(z,bOH,'class',114,e,s,gg)
var oPH=_oz(z,115,e,s,gg)
_(bOH,oPH)
cs.pop()
_(eNH,bOH)
cs.push("pages/market/index.wxml:view:36:68")
var xQH=_n('view')
_rz(z,xQH,'class',116,e,s,gg)
var oRH=_oz(z,117,e,s,gg)
_(xQH,oRH)
cs.pop()
_(eNH,xQH)
cs.pop()
_(tMH,eNH)
cs.push("pages/market/index.wxml:view:36:134")
var fSH=_n('view')
_rz(z,fSH,'class',118,e,s,gg)
var cTH=_oz(z,119,e,s,gg)
_(fSH,cTH)
cs.pop()
_(tMH,fSH)
cs.pop()
_(cFH,tMH)
cs.pop()
}
var hUH=_v()
_(fEH,hUH)
cs.push("pages/market/index.wxml:view:37:8")
var oVH=function(oXH,cWH,lYH,gg){
cs.push("pages/market/index.wxml:view:37:8")
var t1H=_mz(z,'view',['bindtap',122,'class',1,'data-v',2],[],oXH,cWH,gg)
cs.push("pages/market/index.wxml:view:38:10")
var b3H=_n('view')
_rz(z,b3H,'class',125,oXH,cWH,gg)
cs.push("pages/market/index.wxml:view:39:12")
var o4H=_n('view')
_rz(z,o4H,'class',126,oXH,cWH,gg)
var x5H=_oz(z,127,oXH,cWH,gg)
_(o4H,x5H)
cs.pop()
_(b3H,o4H)
cs.push("pages/market/index.wxml:view:40:12")
var o6H=_n('view')
_rz(z,o6H,'class',128,oXH,cWH,gg)
cs.push("pages/market/index.wxml:text:40:33")
var c8H=_n('text')
_rz(z,c8H,'class',129,oXH,cWH,gg)
var h9H=_oz(z,130,oXH,cWH,gg)
_(c8H,h9H)
cs.pop()
_(o6H,c8H)
var o0H=_oz(z,131,oXH,cWH,gg)
_(o6H,o0H)
var f7H=_v()
_(o6H,f7H)
if(_oz(z,132,oXH,cWH,gg)){f7H.wxVkey=1
cs.push("pages/market/index.wxml:text:40:123")
cs.push("pages/market/index.wxml:text:40:123")
var cAI=_n('text')
_rz(z,cAI,'class',133,oXH,cWH,gg)
var oBI=_oz(z,134,oXH,cWH,gg)
_(cAI,oBI)
cs.pop()
_(f7H,cAI)
cs.pop()
}
f7H.wxXCkey=1
cs.pop()
_(b3H,o6H)
cs.pop()
_(t1H,b3H)
var e2H=_v()
_(t1H,e2H)
if(_oz(z,135,oXH,cWH,gg)){e2H.wxVkey=1
cs.push("pages/market/index.wxml:view:42:10")
cs.push("pages/market/index.wxml:view:42:10")
var lCI=_n('view')
_rz(z,lCI,'class',136,oXH,cWH,gg)
cs.push("pages/market/index.wxml:text:42:55")
var aDI=_n('text')
_rz(z,aDI,'class',137,oXH,cWH,gg)
var tEI=_oz(z,138,oXH,cWH,gg)
_(aDI,tEI)
cs.pop()
_(lCI,aDI)
cs.push("pages/market/index.wxml:view:42:101")
var eFI=_mz(z,'view',['catchtap',139,'class',1,'data-v',2],[],oXH,cWH,gg)
cs.push("pages/market/index.wxml:image:42:166")
var bGI=_mz(z,'image',['class',142,'src',1],[],oXH,cWH,gg)
cs.pop()
_(eFI,bGI)
cs.pop()
_(lCI,eFI)
cs.pop()
_(e2H,lCI)
cs.pop()
}
else{e2H.wxVkey=2
cs.push("pages/market/index.wxml:view:43:10")
cs.push("pages/market/index.wxml:view:43:10")
var oHI=_n('view')
_rz(z,oHI,'class',144,oXH,cWH,gg)
cs.push("pages/market/index.wxml:text:43:40")
var xII=_n('text')
_rz(z,xII,'class',145,oXH,cWH,gg)
var oJI=_oz(z,146,oXH,cWH,gg)
_(xII,oJI)
cs.pop()
_(oHI,xII)
cs.push("pages/market/index.wxml:view:43:85")
var fKI=_mz(z,'view',['catchtap',147,'class',1,'data-v',2],[],oXH,cWH,gg)
cs.push("pages/market/index.wxml:image:43:157")
var cLI=_mz(z,'image',['class',150,'src',1],[],oXH,cWH,gg)
cs.pop()
_(fKI,cLI)
cs.pop()
_(oHI,fKI)
cs.pop()
_(e2H,oHI)
cs.pop()
}
e2H.wxXCkey=1
cs.pop()
_(lYH,t1H)
return lYH
}
hUH.wxXCkey=2
_2z(z,120,oVH,e,s,gg,hUH,'item','index','symbol')
cs.pop()
var hGH=_v()
_(fEH,hGH)
if(_oz(z,152,e,s,gg)){hGH.wxVkey=1
cs.push("pages/market/index.wxml:view:45:8")
cs.push("pages/market/index.wxml:view:45:8")
var hMI=_n('view')
_rz(z,hMI,'class',153,e,s,gg)
var cOI=_oz(z,154,e,s,gg)
_(hMI,cOI)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,155,e,s,gg)){oNI.wxVkey=1
cs.push("pages/market/index.wxml:view:45:162")
cs.push("pages/market/index.wxml:view:45:162")
var oPI=_n('view')
_rz(z,oPI,'class',156,e,s,gg)
var lQI=_oz(z,157,e,s,gg)
_(oPI,lQI)
cs.pop()
_(oNI,oPI)
cs.pop()
}
oNI.wxXCkey=1
cs.pop()
_(hGH,hMI)
cs.pop()
}
var oHH=_v()
_(fEH,oHH)
if(_oz(z,158,e,s,gg)){oHH.wxVkey=1
cs.push("pages/market/index.wxml:view:46:8")
cs.push("pages/market/index.wxml:view:46:8")
var aRI=_mz(z,'view',['bindtap',159,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:text:46:78")
var tSI=_n('text')
_rz(z,tSI,'class',161,e,s,gg)
var eTI=_oz(z,162,e,s,gg)
_(tSI,eTI)
cs.pop()
_(aRI,tSI)
cs.push("pages/market/index.wxml:text:46:136")
var bUI=_n('text')
var oVI=_oz(z,163,e,s,gg)
_(bUI,oVI)
cs.pop()
_(aRI,bUI)
cs.pop()
_(oHH,aRI)
cs.pop()
}
cFH.wxXCkey=1
hGH.wxXCkey=1
oHH.wxXCkey=1
cs.pop()
_(tWE,fEH)
cs.push("pages/market/index.wxml:view:48:6")
var xWI=_n('view')
_rz(z,xWI,'class',164,e,s,gg)
var oXI=_oz(z,165,e,s,gg)
_(xWI,oXI)
cs.pop()
_(tWE,xWI)
tAF.wxXCkey=1
eBF.wxXCkey=1
bCF.wxXCkey=1
oDF.wxXCkey=1
xEF.wxXCkey=1
cs.pop()
}
else{tWE.wxVkey=2
cs.push("pages/market/index.wxml:block:50:4")
cs.push("pages/market/index.wxml:view:51:6")
var h1I=_n('view')
_rz(z,h1I,'class',166,e,s,gg)
cs.push("pages/market/index.wxml:view:52:8")
var o2I=_n('view')
_rz(z,o2I,'class',167,e,s,gg)
cs.push("pages/market/index.wxml:text:52:30")
var c3I=_n('text')
_rz(z,c3I,'class',168,e,s,gg)
var o4I=_oz(z,169,e,s,gg)
_(c3I,o4I)
cs.pop()
_(o2I,c3I)
cs.push("pages/market/index.wxml:text:52:97")
var l5I=_n('text')
_rz(z,l5I,'class',170,e,s,gg)
var a6I=_oz(z,171,e,s,gg)
_(l5I,a6I)
cs.pop()
_(o2I,l5I)
cs.push("pages/market/index.wxml:text:52:141")
var t7I=_n('text')
_rz(z,t7I,'class',172,e,s,gg)
var e8I=_oz(z,173,e,s,gg)
_(t7I,e8I)
cs.pop()
_(o2I,t7I)
cs.pop()
_(h1I,o2I)
cs.push("pages/market/index.wxml:view:53:8")
var b9I=_n('view')
_rz(z,b9I,'class',174,e,s,gg)
var o0I=_oz(z,175,e,s,gg)
_(b9I,o0I)
cs.pop()
_(h1I,b9I)
cs.push("pages/market/index.wxml:view:54:8")
var xAJ=_n('view')
_rz(z,xAJ,'class',176,e,s,gg)
cs.push("pages/market/index.wxml:view:54:30")
var oBJ=_n('view')
_rz(z,oBJ,'class',177,e,s,gg)
cs.push("pages/market/index.wxml:text:54:72")
var fCJ=_n('text')
_rz(z,fCJ,'class',178,e,s,gg)
var cDJ=_oz(z,179,e,s,gg)
_(fCJ,cDJ)
cs.pop()
_(oBJ,fCJ)
cs.push("pages/market/index.wxml:text:54:124")
var hEJ=_n('text')
_rz(z,hEJ,'class',180,e,s,gg)
var oFJ=_oz(z,181,e,s,gg)
_(hEJ,oFJ)
cs.pop()
_(oBJ,hEJ)
cs.push("pages/market/index.wxml:text:54:173")
var cGJ=_n('text')
_rz(z,cGJ,'class',182,e,s,gg)
var oHJ=_oz(z,183,e,s,gg)
_(cGJ,oHJ)
cs.pop()
_(oBJ,cGJ)
cs.pop()
_(xAJ,oBJ)
cs.push("pages/market/index.wxml:view:55:10")
var lIJ=_n('view')
_rz(z,lIJ,'class',184,e,s,gg)
cs.push("pages/market/index.wxml:view:55:49")
var aJJ=_n('view')
_rz(z,aJJ,'class',185,e,s,gg)
cs.pop()
_(lIJ,aJJ)
var tKJ=_v()
_(lIJ,tKJ)
cs.push("pages/market/index.wxml:view:55:75")
var eLJ=function(oNJ,bMJ,xOJ,gg){
cs.push("pages/market/index.wxml:view:55:75")
var fQJ=_mz(z,'view',['class',188,'style',1],[],oNJ,bMJ,gg)
cs.pop()
_(xOJ,fQJ)
return xOJ
}
tKJ.wxXCkey=2
_2z(z,186,eLJ,e,s,gg,tKJ,'item','index','index')
cs.pop()
cs.pop()
_(xAJ,lIJ)
cs.pop()
_(h1I,xAJ)
cs.push("pages/market/index.wxml:view:57:8")
var cRJ=_n('view')
_rz(z,cRJ,'class',190,e,s,gg)
var hSJ=_oz(z,191,e,s,gg)
_(cRJ,hSJ)
cs.pop()
_(h1I,cRJ)
cs.pop()
_(tWE,h1I)
cs.push("pages/market/index.wxml:view:59:6")
var oTJ=_n('view')
_rz(z,oTJ,'class',192,e,s,gg)
cs.push("pages/market/index.wxml:view:60:8")
var oVJ=_n('view')
_rz(z,oVJ,'class',193,e,s,gg)
cs.push("pages/market/index.wxml:text:60:29")
var lWJ=_n('text')
_rz(z,lWJ,'class',194,e,s,gg)
var aXJ=_oz(z,195,e,s,gg)
_(lWJ,aXJ)
cs.pop()
_(oVJ,lWJ)
cs.push("pages/market/index.wxml:input:60:68")
var tYJ=_mz(z,'input',['bindinput',196,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(oVJ,tYJ)
cs.pop()
_(oTJ,oVJ)
cs.push("pages/market/index.wxml:view:61:8")
var eZJ=_n('view')
_rz(z,eZJ,'class',201,e,s,gg)
cs.push("pages/market/index.wxml:view:61:29")
var b1J=_n('view')
_rz(z,b1J,'class',202,e,s,gg)
var o2J=_oz(z,203,e,s,gg)
_(b1J,o2J)
cs.pop()
_(eZJ,b1J)
cs.push("pages/market/index.wxml:view:61:67")
var x3J=_n('view')
_rz(z,x3J,'class',204,e,s,gg)
cs.push("pages/market/index.wxml:view:61:85")
var o4J=_mz(z,'view',['bindtap',205,'class',1,'data-v',2],[],e,s,gg)
var f5J=_oz(z,208,e,s,gg)
_(o4J,f5J)
cs.pop()
_(x3J,o4J)
cs.push("pages/market/index.wxml:view:61:179")
var c6J=_mz(z,'view',['bindtap',209,'class',1,'data-v',2],[],e,s,gg)
var h7J=_oz(z,212,e,s,gg)
_(c6J,h7J)
cs.pop()
_(x3J,c6J)
cs.pop()
_(eZJ,x3J)
cs.pop()
_(oTJ,eZJ)
cs.push("pages/market/index.wxml:view:62:8")
var o8J=_n('view')
_rz(z,o8J,'class',213,e,s,gg)
cs.push("pages/market/index.wxml:text:62:29")
var c9J=_n('text')
_rz(z,c9J,'class',214,e,s,gg)
var o0J=_oz(z,215,e,s,gg)
_(c9J,o0J)
cs.pop()
_(o8J,c9J)
cs.push("pages/market/index.wxml:input:62:65")
var lAK=_mz(z,'input',['bindinput',216,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(o8J,lAK)
cs.pop()
_(oTJ,o8J)
cs.push("pages/market/index.wxml:view:63:8")
var aBK=_n('view')
_rz(z,aBK,'class',221,e,s,gg)
cs.push("pages/market/index.wxml:text:63:29")
var tCK=_n('text')
_rz(z,tCK,'class',222,e,s,gg)
var eDK=_oz(z,223,e,s,gg)
_(tCK,eDK)
cs.pop()
_(aBK,tCK)
cs.push("pages/market/index.wxml:input:63:68")
var bEK=_mz(z,'input',['bindinput',224,'class',1,'data-v',2,'disabled',3,'maxlength',4,'type',5,'value',6],[],e,s,gg)
cs.pop()
_(aBK,bEK)
cs.pop()
_(oTJ,aBK)
cs.push("pages/market/index.wxml:view:64:8")
var oFK=_n('view')
_rz(z,oFK,'class',231,e,s,gg)
cs.push("pages/market/index.wxml:text:64:29")
var xGK=_n('text')
_rz(z,xGK,'class',232,e,s,gg)
var oHK=_oz(z,233,e,s,gg)
_(xGK,oHK)
cs.pop()
_(oFK,xGK)
cs.push("pages/market/index.wxml:input:64:67")
var fIK=_mz(z,'input',['bindinput',234,'class',1,'data-v',2,'maxlength',3,'value',4],[],e,s,gg)
cs.pop()
_(oFK,fIK)
cs.pop()
_(oTJ,oFK)
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,239,e,s,gg)){cUJ.wxVkey=1
cs.push("pages/market/index.wxml:view:65:8")
cs.push("pages/market/index.wxml:view:65:8")
var cJK=_mz(z,'view',['bindtap',240,'class',1],[],e,s,gg)
cs.push("pages/market/index.wxml:text:65:83")
var hKK=_n('text')
_rz(z,hKK,'class',242,e,s,gg)
var oLK=_oz(z,243,e,s,gg)
_(hKK,oLK)
cs.pop()
_(cJK,hKK)
cs.push("pages/market/index.wxml:text:65:126")
var cMK=_n('text')
_rz(z,cMK,'class',244,e,s,gg)
var oNK=_oz(z,245,e,s,gg)
_(cMK,oNK)
cs.pop()
_(cJK,cMK)
cs.push("pages/market/index.wxml:view:65:195")
var lOK=_n('view')
_rz(z,lOK,'class',246,e,s,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,247,e,s,gg)){aPK.wxVkey=1
cs.push("pages/market/index.wxml:image:65:251")
cs.push("pages/market/index.wxml:image:65:251")
var tQK=_mz(z,'image',['class',248,'src',1],[],e,s,gg)
cs.pop()
_(aPK,tQK)
cs.pop()
}
aPK.wxXCkey=1
cs.pop()
_(cJK,lOK)
cs.pop()
_(cUJ,cJK)
cs.pop()
}
cUJ.wxXCkey=1
cs.pop()
_(tWE,oTJ)
var fYI=_v()
_(tWE,fYI)
if(_oz(z,250,e,s,gg)){fYI.wxVkey=1
cs.push("pages/market/index.wxml:view:67:6")
cs.push("pages/market/index.wxml:view:67:6")
var eRK=_n('view')
_rz(z,eRK,'class',251,e,s,gg)
cs.push("pages/market/index.wxml:view:67:58")
var bSK=_n('view')
_rz(z,bSK,'class',252,e,s,gg)
var oTK=_oz(z,253,e,s,gg)
_(bSK,oTK)
cs.pop()
_(eRK,bSK)
cs.push("pages/market/index.wxml:view:67:110")
var xUK=_n('view')
_rz(z,xUK,'class',254,e,s,gg)
var oVK=_v()
_(xUK,oVK)
cs.push("pages/market/index.wxml:view:67:141")
var fWK=function(hYK,cXK,oZK,gg){
cs.push("pages/market/index.wxml:view:67:141")
var o2K=_mz(z,'view',['bindtap',257,'class',1,'data-v',2],[],hYK,cXK,gg)
var l3K=_oz(z,260,hYK,cXK,gg)
_(o2K,l3K)
cs.pop()
_(oZK,o2K)
return oZK
}
oVK.wxXCkey=2
_2z(z,255,fWK,e,s,gg,oVK,'item','index','*this')
cs.pop()
cs.pop()
_(eRK,xUK)
cs.pop()
_(fYI,eRK)
cs.pop()
}
cs.push("pages/market/index.wxml:view:68:6")
var a4K=_n('view')
_rz(z,a4K,'class',261,e,s,gg)
var t5K=_oz(z,262,e,s,gg)
_(a4K,t5K)
cs.pop()
_(tWE,a4K)
var cZI=_v()
_(tWE,cZI)
if(_oz(z,263,e,s,gg)){cZI.wxVkey=1
cs.push("pages/market/index.wxml:view:69:6")
cs.push("pages/market/index.wxml:view:69:6")
var e6K=_n('view')
_rz(z,e6K,'class',264,e,s,gg)
var b7K=_oz(z,265,e,s,gg)
_(e6K,b7K)
cs.pop()
_(cZI,e6K)
cs.pop()
}
cs.push("pages/market/index.wxml:view:70:6")
var o8K=_n('view')
_rz(z,o8K,'class',266,e,s,gg)
var x9K=_v()
_(o8K,x9K)
if(_oz(z,267,e,s,gg)){x9K.wxVkey=1
cs.push("pages/market/index.wxml:view:71:8")
cs.push("pages/market/index.wxml:view:71:8")
var o0K=_mz(z,'view',['bindtap',268,'class',1,'data-v',2],[],e,s,gg)
var fAL=_oz(z,271,e,s,gg)
_(o0K,fAL)
cs.pop()
_(x9K,o0K)
cs.pop()
}
cs.push("pages/market/index.wxml:view:72:8")
var cBL=_mz(z,'view',['bindtap',272,'class',1,'data-v',2],[],e,s,gg)
var hCL=_oz(z,275,e,s,gg)
_(cBL,hCL)
cs.pop()
_(o8K,cBL)
x9K.wxXCkey=1
cs.pop()
_(tWE,o8K)
fYI.wxXCkey=1
cZI.wxXCkey=1
cs.pop()
}
cs.push("pages/market/index.wxml:view:75:4")
var oDL=_n('view')
_rz(z,oDL,'class',276,e,s,gg)
cs.pop()
_(aVE,oDL)
tWE.wxXCkey=1
cs.pop()
_(r,aVE)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx_4()
cs.push("pages/paper/index.wxml:view:1:1")
var oFL=_n('view')
_rz(z,oFL,'class',0,e,s,gg)
cs.push("pages/paper/index.wxml:view:2:4")
var bKL=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:2:76")
var oLL=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:3:6")
var oNL=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:3:49")
var fOL=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
cs.pop()
_(oNL,fOL)
cs.pop()
_(oLL,oNL)
cs.push("pages/paper/index.wxml:view:4:6")
var cPL=_n('view')
_rz(z,cPL,'class',9,e,s,gg)
var hQL=_oz(z,10,e,s,gg)
_(cPL,hQL)
cs.pop()
_(oLL,cPL)
cs.push("pages/paper/index.wxml:view:5:6")
var oRL=_n('view')
_rz(z,oRL,'class',11,e,s,gg)
var cSL=_oz(z,12,e,s,gg)
_(oRL,cSL)
cs.pop()
_(oLL,oRL)
var xML=_v()
_(oLL,xML)
if(_oz(z,13,e,s,gg)){xML.wxVkey=1
cs.push("pages/paper/index.wxml:view:6:6")
cs.push("pages/paper/index.wxml:view:6:6")
var oTL=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:6:69")
var lUL=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(oTL,lUL)
cs.pop()
_(xML,oTL)
cs.pop()
}
xML.wxXCkey=1
cs.pop()
_(bKL,oLL)
cs.pop()
_(oFL,bKL)
var lGL=_v()
_(oFL,lGL)
if(_oz(z,18,e,s,gg)){lGL.wxVkey=1
cs.push("pages/paper/index.wxml:view:8:4")
cs.push("pages/paper/index.wxml:view:8:4")
var aVL=_n('view')
_rz(z,aVL,'class',19,e,s,gg)
var tWL=_oz(z,20,e,s,gg)
_(aVL,tWL)
cs.pop()
_(lGL,aVL)
cs.pop()
}
var aHL=_v()
_(oFL,aHL)
if(_oz(z,21,e,s,gg)){aHL.wxVkey=1
cs.push("pages/paper/index.wxml:view:9:4")
cs.push("pages/paper/index.wxml:view:9:4")
var eXL=_n('view')
_rz(z,eXL,'class',22,e,s,gg)
var bYL=_oz(z,23,e,s,gg)
_(eXL,bYL)
cs.push("pages/paper/index.wxml:text:9:56")
var oZL=_mz(z,'text',['bindtap',24,'class',1],[],e,s,gg)
var x1L=_oz(z,26,e,s,gg)
_(oZL,x1L)
cs.pop()
_(eXL,oZL)
var o2L=_oz(z,27,e,s,gg)
_(eXL,o2L)
cs.push("pages/paper/index.wxml:text:9:108")
var f3L=_mz(z,'text',['bindtap',28,'class',1],[],e,s,gg)
var c4L=_oz(z,30,e,s,gg)
_(f3L,c4L)
cs.pop()
_(eXL,f3L)
cs.pop()
_(aHL,eXL)
cs.pop()
}
var tIL=_v()
_(oFL,tIL)
if(_oz(z,31,e,s,gg)){tIL.wxVkey=1
cs.push("pages/paper/index.wxml:view:10:4")
cs.push("pages/paper/index.wxml:view:10:4")
var h5L=_n('view')
_rz(z,h5L,'class',32,e,s,gg)
var o6L=_oz(z,33,e,s,gg)
_(h5L,o6L)
cs.pop()
_(tIL,h5L)
cs.pop()
}
var eJL=_v()
_(oFL,eJL)
if(_oz(z,34,e,s,gg)){eJL.wxVkey=1
cs.push("pages/paper/index.wxml:view:11:4")
cs.push("pages/paper/index.wxml:view:11:4")
var c7L=_n('view')
_rz(z,c7L,'class',35,e,s,gg)
var o8L=_oz(z,36,e,s,gg)
_(c7L,o8L)
cs.pop()
_(eJL,c7L)
cs.pop()
}
else if(_oz(z,37,e,s,gg)){eJL.wxVkey=2
cs.push("pages/paper/index.wxml:block:12:4")
cs.push("pages/paper/index.wxml:view:13:6")
var l9L=_n('view')
_rz(z,l9L,'class',38,e,s,gg)
cs.push("pages/paper/index.wxml:view:14:8")
var a0L=_n('view')
_rz(z,a0L,'class',39,e,s,gg)
cs.push("pages/paper/index.wxml:view:14:30")
var tAM=_n('view')
_rz(z,tAM,'class',40,e,s,gg)
var eBM=_oz(z,41,e,s,gg)
_(tAM,eBM)
cs.pop()
_(a0L,tAM)
cs.push("pages/paper/index.wxml:view:14:78")
var bCM=_n('view')
_rz(z,bCM,'class',42,e,s,gg)
cs.push("pages/paper/index.wxml:view:14:97")
var oDM=_n('view')
_rz(z,oDM,'class',43,e,s,gg)
cs.pop()
_(bCM,oDM)
var xEM=_oz(z,44,e,s,gg)
_(bCM,xEM)
cs.pop()
_(a0L,bCM)
cs.pop()
_(l9L,a0L)
cs.push("pages/paper/index.wxml:view:15:8")
var oFM=_n('view')
_rz(z,oFM,'class',45,e,s,gg)
var fGM=_oz(z,46,e,s,gg)
_(oFM,fGM)
cs.pop()
_(l9L,oFM)
cs.push("pages/paper/index.wxml:view:16:8")
var cHM=_n('view')
_rz(z,cHM,'class',47,e,s,gg)
var hIM=_oz(z,48,e,s,gg)
_(cHM,hIM)
cs.push("pages/paper/index.wxml:text:16:39")
var oJM=_n('text')
_rz(z,oJM,'class',49,e,s,gg)
var cKM=_oz(z,50,e,s,gg)
_(oJM,cKM)
cs.pop()
_(cHM,oJM)
cs.pop()
_(l9L,cHM)
cs.push("pages/paper/index.wxml:view:17:8")
var oLM=_n('view')
_rz(z,oLM,'class',51,e,s,gg)
cs.push("pages/paper/index.wxml:text:17:34")
var lMM=_n('text')
var aNM=_oz(z,52,e,s,gg)
_(lMM,aNM)
cs.pop()
_(oLM,lMM)
cs.push("pages/paper/index.wxml:view:17:60")
var tOM=_n('view')
cs.pop()
_(oLM,tOM)
cs.push("pages/paper/index.wxml:text:17:73")
var ePM=_n('text')
var bQM=_oz(z,53,e,s,gg)
_(ePM,bQM)
cs.pop()
_(oLM,ePM)
cs.push("pages/paper/index.wxml:view:17:104")
var oRM=_n('view')
cs.pop()
_(oLM,oRM)
cs.push("pages/paper/index.wxml:text:17:117")
var xSM=_n('text')
var oTM=_oz(z,54,e,s,gg)
_(xSM,oTM)
cs.pop()
_(oLM,xSM)
cs.pop()
_(l9L,oLM)
cs.push("pages/paper/index.wxml:view:18:8")
var fUM=_mz(z,'view',['bindtap',55,'class',1],[],e,s,gg)
var cVM=_oz(z,57,e,s,gg)
_(fUM,cVM)
cs.pop()
_(l9L,fUM)
cs.push("pages/paper/index.wxml:view:19:8")
var hWM=_n('view')
_rz(z,hWM,'class',58,e,s,gg)
var oXM=_oz(z,59,e,s,gg)
_(hWM,oXM)
cs.pop()
_(l9L,hWM)
cs.pop()
_(eJL,l9L)
cs.push("pages/paper/index.wxml:view:21:6")
var cYM=_n('view')
_rz(z,cYM,'class',60,e,s,gg)
cs.push("pages/paper/index.wxml:view:21:28")
var oZM=_n('view')
_rz(z,oZM,'class',61,e,s,gg)
var l1M=_oz(z,62,e,s,gg)
_(oZM,l1M)
cs.push("pages/paper/index.wxml:view:21:60")
var a2M=_n('view')
_rz(z,a2M,'class',63,e,s,gg)
var t3M=_oz(z,64,e,s,gg)
_(a2M,t3M)
cs.pop()
_(oZM,a2M)
cs.pop()
_(cYM,oZM)
var e4M=_v()
_(cYM,e4M)
cs.push("pages/paper/index.wxml:view:22:8")
var b5M=function(x7M,o6M,o8M,gg){
cs.push("pages/paper/index.wxml:view:22:8")
var c0M=_mz(z,'view',['bindtap',67,'class',1,'data-v',2],[],x7M,o6M,gg)
cs.push("pages/paper/index.wxml:view:23:10")
var hAN=_n('view')
_rz(z,hAN,'class',70,x7M,o6M,gg)
cs.push("pages/paper/index.wxml:view:23:29")
var oBN=_n('view')
_rz(z,oBN,'class',71,x7M,o6M,gg)
var cCN=_oz(z,72,x7M,o6M,gg)
_(oBN,cCN)
cs.pop()
_(hAN,oBN)
cs.push("pages/paper/index.wxml:view:23:74")
var oDN=_n('view')
_rz(z,oDN,'class',73,x7M,o6M,gg)
var lEN=_oz(z,74,x7M,o6M,gg)
_(oDN,lEN)
cs.pop()
_(hAN,oDN)
cs.pop()
_(c0M,hAN)
cs.push("pages/paper/index.wxml:view:24:10")
var aFN=_n('view')
_rz(z,aFN,'class',75,x7M,o6M,gg)
cs.push("pages/paper/index.wxml:view:24:44")
var tGN=_n('view')
_rz(z,tGN,'class',76,x7M,o6M,gg)
cs.pop()
_(aFN,tGN)
var eHN=_v()
_(aFN,eHN)
cs.push("pages/paper/index.wxml:view:24:70")
var bIN=function(xKN,oJN,oLN,gg){
cs.push("pages/paper/index.wxml:view:24:70")
var cNN=_mz(z,'view',['class',80,'style',1],[],xKN,oJN,gg)
cs.pop()
_(oLN,cNN)
return oLN
}
eHN.wxXCkey=2
_2z(z,78,bIN,x7M,o6M,gg,eHN,'seg','index','index')
cs.pop()
cs.pop()
_(c0M,aFN)
cs.push("pages/paper/index.wxml:view:25:10")
var hON=_n('view')
_rz(z,hON,'class',82,x7M,o6M,gg)
var oPN=_oz(z,83,x7M,o6M,gg)
_(hON,oPN)
cs.pop()
_(c0M,hON)
cs.push("pages/paper/index.wxml:view:25:60")
var cQN=_n('view')
_rz(z,cQN,'class',84,x7M,o6M,gg)
var oRN=_oz(z,85,x7M,o6M,gg)
_(cQN,oRN)
cs.pop()
_(c0M,cQN)
cs.pop()
_(o8M,c0M)
return o8M
}
e4M.wxXCkey=2
_2z(z,65,b5M,e,s,gg,e4M,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:27:8")
var lSN=_n('view')
_rz(z,lSN,'class',86,e,s,gg)
var aTN=_oz(z,87,e,s,gg)
_(lSN,aTN)
cs.pop()
_(cYM,lSN)
cs.pop()
_(eJL,cYM)
cs.push("pages/paper/index.wxml:view:29:6")
var tUN=_n('view')
_rz(z,tUN,'class',88,e,s,gg)
cs.push("pages/paper/index.wxml:view:29:32")
var eVN=_n('view')
_rz(z,eVN,'class',89,e,s,gg)
var bWN=_oz(z,90,e,s,gg)
_(eVN,bWN)
cs.pop()
_(tUN,eVN)
cs.push("pages/paper/index.wxml:view:30:8")
var oXN=_n('view')
_rz(z,oXN,'class',91,e,s,gg)
var xYN=_oz(z,92,e,s,gg)
_(oXN,xYN)
cs.pop()
_(tUN,oXN)
cs.push("pages/paper/index.wxml:view:31:8")
var oZN=_n('view')
_rz(z,oZN,'class',93,e,s,gg)
var f1N=_oz(z,94,e,s,gg)
_(oZN,f1N)
cs.pop()
_(tUN,oZN)
cs.push("pages/paper/index.wxml:view:32:8")
var c2N=_n('view')
_rz(z,c2N,'class',95,e,s,gg)
var h3N=_oz(z,96,e,s,gg)
_(c2N,h3N)
cs.pop()
_(tUN,c2N)
cs.pop()
_(eJL,tUN)
cs.pop()
}
else if(_oz(z,97,e,s,gg)){eJL.wxVkey=3
cs.push("pages/paper/index.wxml:block:35:4")
cs.push("pages/paper/index.wxml:view:36:6")
var c5N=_n('view')
_rz(z,c5N,'class',98,e,s,gg)
cs.push("pages/paper/index.wxml:view:37:8")
var o6N=_n('view')
_rz(z,o6N,'class',99,e,s,gg)
cs.push("pages/paper/index.wxml:view:37:30")
var l7N=_n('view')
_rz(z,l7N,'class',100,e,s,gg)
cs.push("pages/paper/index.wxml:view:37:52")
var a8N=_n('view')
_rz(z,a8N,'class',101,e,s,gg)
var t9N=_oz(z,102,e,s,gg)
_(a8N,t9N)
cs.pop()
_(l7N,a8N)
cs.push("pages/paper/index.wxml:view:37:83")
var e0N=_n('view')
_rz(z,e0N,'class',103,e,s,gg)
var bAO=_oz(z,104,e,s,gg)
_(e0N,bAO)
cs.pop()
_(l7N,e0N)
cs.pop()
_(o6N,l7N)
cs.push("pages/paper/index.wxml:view:37:138")
var oBO=_mz(z,'view',['bindtap',105,'class',1],[],e,s,gg)
var xCO=_oz(z,107,e,s,gg)
_(oBO,xCO)
cs.pop()
_(o6N,oBO)
cs.pop()
_(c5N,o6N)
cs.push("pages/paper/index.wxml:view:38:8")
var oDO=_n('view')
_rz(z,oDO,'class',108,e,s,gg)
var fEO=_oz(z,109,e,s,gg)
_(oDO,fEO)
cs.pop()
_(c5N,oDO)
cs.push("pages/paper/index.wxml:view:39:8")
var cFO=_n('view')
_rz(z,cFO,'class',110,e,s,gg)
var hGO=_oz(z,111,e,s,gg)
_(cFO,hGO)
cs.pop()
_(c5N,cFO)
cs.push("pages/paper/index.wxml:view:40:8")
var oHO=_n('view')
_rz(z,oHO,'class',112,e,s,gg)
cs.push("pages/paper/index.wxml:text:40:38")
var cIO=_n('text')
_rz(z,cIO,'class',113,e,s,gg)
var oJO=_oz(z,114,e,s,gg)
_(cIO,oJO)
cs.pop()
_(oHO,cIO)
cs.push("pages/paper/index.wxml:text:40:77")
var lKO=_n('text')
_rz(z,lKO,'class',115,e,s,gg)
var aLO=_oz(z,116,e,s,gg)
_(lKO,aLO)
cs.pop()
_(oHO,lKO)
cs.push("pages/paper/index.wxml:text:40:122")
var tMO=_n('text')
_rz(z,tMO,'class',117,e,s,gg)
var eNO=_oz(z,118,e,s,gg)
_(tMO,eNO)
cs.pop()
_(oHO,tMO)
cs.pop()
_(c5N,oHO)
cs.push("pages/paper/index.wxml:view:41:8")
var bOO=_n('view')
_rz(z,bOO,'class',119,e,s,gg)
cs.push("pages/paper/index.wxml:view:42:10")
var oPO=_n('view')
_rz(z,oPO,'class',120,e,s,gg)
cs.push("pages/paper/index.wxml:view:42:36")
var xQO=_n('view')
_rz(z,xQO,'class',121,e,s,gg)
var oRO=_oz(z,122,e,s,gg)
_(xQO,oRO)
cs.pop()
_(oPO,xQO)
cs.push("pages/paper/index.wxml:view:42:75")
var fSO=_n('view')
_rz(z,fSO,'class',123,e,s,gg)
var cTO=_oz(z,124,e,s,gg)
_(fSO,cTO)
cs.pop()
_(oPO,fSO)
cs.pop()
_(bOO,oPO)
cs.push("pages/paper/index.wxml:view:43:10")
var hUO=_n('view')
_rz(z,hUO,'class',125,e,s,gg)
cs.push("pages/paper/index.wxml:view:43:36")
var oVO=_n('view')
_rz(z,oVO,'class',126,e,s,gg)
var cWO=_oz(z,127,e,s,gg)
_(oVO,cWO)
cs.pop()
_(hUO,oVO)
cs.push("pages/paper/index.wxml:view:43:75")
var oXO=_n('view')
_rz(z,oXO,'class',128,e,s,gg)
var lYO=_oz(z,129,e,s,gg)
_(oXO,lYO)
cs.pop()
_(hUO,oXO)
cs.pop()
_(bOO,hUO)
cs.push("pages/paper/index.wxml:view:44:10")
var aZO=_n('view')
_rz(z,aZO,'class',130,e,s,gg)
cs.push("pages/paper/index.wxml:view:44:42")
var t1O=_n('view')
_rz(z,t1O,'class',131,e,s,gg)
var e2O=_oz(z,132,e,s,gg)
_(t1O,e2O)
cs.pop()
_(aZO,t1O)
cs.push("pages/paper/index.wxml:view:44:81")
var b3O=_n('view')
_rz(z,b3O,'class',133,e,s,gg)
var o4O=_oz(z,134,e,s,gg)
_(b3O,o4O)
cs.pop()
_(aZO,b3O)
cs.pop()
_(bOO,aZO)
cs.pop()
_(c5N,bOO)
cs.push("pages/paper/index.wxml:view:46:8")
var x5O=_n('view')
_rz(z,x5O,'class',135,e,s,gg)
cs.push("pages/paper/index.wxml:view:47:10")
var o6O=_mz(z,'view',['bindtap',136,'class',1,'data-v',2],[],e,s,gg)
var f7O=_oz(z,139,e,s,gg)
_(o6O,f7O)
cs.pop()
_(x5O,o6O)
cs.push("pages/paper/index.wxml:view:48:10")
var c8O=_mz(z,'view',['bindtap',140,'class',1,'data-v',2],[],e,s,gg)
var h9O=_oz(z,143,e,s,gg)
_(c8O,h9O)
cs.pop()
_(x5O,c8O)
cs.push("pages/paper/index.wxml:view:49:10")
var o0O=_mz(z,'view',['bindtap',144,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:image:49:55")
var cAP=_mz(z,'image',['class',146,'src',1],[],e,s,gg)
cs.pop()
_(o0O,cAP)
var oBP=_oz(z,148,e,s,gg)
_(o0O,oBP)
cs.pop()
_(x5O,o0O)
cs.pop()
_(c5N,x5O)
cs.push("pages/paper/index.wxml:view:51:8")
var lCP=_n('view')
_rz(z,lCP,'class',149,e,s,gg)
cs.push("pages/paper/index.wxml:view:51:46")
var aDP=_n('view')
_rz(z,aDP,'class',150,e,s,gg)
cs.pop()
_(lCP,aDP)
var tEP=_oz(z,151,e,s,gg)
_(lCP,tEP)
cs.pop()
_(c5N,lCP)
cs.push("pages/paper/index.wxml:view:52:8")
var eFP=_mz(z,'view',['bindtap',152,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:text:52:60")
var bGP=_n('text')
var oHP=_oz(z,154,e,s,gg)
_(bGP,oHP)
cs.pop()
_(eFP,bGP)
cs.push("pages/paper/index.wxml:text:52:85")
var xIP=_n('text')
_rz(z,xIP,'class',155,e,s,gg)
var oJP=_oz(z,156,e,s,gg)
_(xIP,oJP)
cs.pop()
_(eFP,xIP)
cs.pop()
_(c5N,eFP)
cs.push("pages/paper/index.wxml:view:53:8")
var fKP=_mz(z,'view',['bindtap',157,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:54:10")
var cLP=_n('view')
_rz(z,cLP,'class',159,e,s,gg)
cs.push("pages/paper/index.wxml:view:54:32")
var hMP=_n('view')
_rz(z,hMP,'class',160,e,s,gg)
cs.pop()
_(cLP,hMP)
cs.push("pages/paper/index.wxml:text:54:141")
var oNP=_n('text')
_rz(z,oNP,'class',161,e,s,gg)
var cOP=_oz(z,162,e,s,gg)
_(oNP,cOP)
cs.pop()
_(cLP,oNP)
cs.pop()
_(fKP,cLP)
cs.push("pages/paper/index.wxml:view:55:10")
var oPP=_n('view')
_rz(z,oPP,'class',163,e,s,gg)
cs.push("pages/paper/index.wxml:text:55:32")
var lQP=_n('text')
_rz(z,lQP,'class',164,e,s,gg)
var aRP=_oz(z,165,e,s,gg)
_(lQP,aRP)
cs.pop()
_(oPP,lQP)
cs.push("pages/paper/index.wxml:text:55:229")
var tSP=_n('text')
_rz(z,tSP,'class',166,e,s,gg)
var eTP=_oz(z,167,e,s,gg)
_(tSP,eTP)
cs.pop()
_(oPP,tSP)
cs.pop()
_(fKP,oPP)
cs.pop()
_(c5N,fKP)
cs.pop()
_(eJL,c5N)
var o4N=_v()
_(eJL,o4N)
if(_oz(z,168,e,s,gg)){o4N.wxVkey=1
cs.push("pages/paper/index.wxml:view:58:6")
cs.push("pages/paper/index.wxml:view:58:6")
var bUP=_n('view')
_rz(z,bUP,'class',169,e,s,gg)
var oVP=_oz(z,170,e,s,gg)
_(bUP,oVP)
cs.push("pages/paper/index.wxml:text:58:53")
var xWP=_mz(z,'text',['bindtap',171,'class',1,'data-v',2],[],e,s,gg)
var oXP=_oz(z,174,e,s,gg)
_(xWP,oXP)
cs.pop()
_(bUP,xWP)
cs.pop()
_(o4N,bUP)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:59:6")
var fYP=_n('view')
_rz(z,fYP,'class',175,e,s,gg)
cs.push("pages/paper/index.wxml:view:60:8")
var h1P=_n('view')
_rz(z,h1P,'class',176,e,s,gg)
var o2P=_v()
_(h1P,o2P)
cs.push("pages/paper/index.wxml:view:60:32")
var c3P=function(l5P,o4P,a6P,gg){
cs.push("pages/paper/index.wxml:view:60:32")
var e8P=_mz(z,'view',['bindtap',179,'class',1,'data-v',2],[],l5P,o4P,gg)
var o0P=_oz(z,182,l5P,o4P,gg)
_(e8P,o0P)
var b9P=_v()
_(e8P,b9P)
if(_oz(z,183,l5P,o4P,gg)){b9P.wxVkey=1
cs.push("pages/paper/index.wxml:text:60:164")
cs.push("pages/paper/index.wxml:text:60:164")
var xAQ=_n('text')
_rz(z,xAQ,'class',184,l5P,o4P,gg)
var oBQ=_oz(z,185,l5P,o4P,gg)
_(xAQ,oBQ)
cs.pop()
_(b9P,xAQ)
cs.pop()
}
b9P.wxXCkey=1
cs.pop()
_(a6P,e8P)
return a6P
}
_wp('pages/paper/index.wxml:view:60:32: wx:key="0" does not look like a valid key name.')
o2P.wxXCkey=2
_2z(z,177,c3P,e,s,gg,o2P,'item','index','0')
cs.pop()
cs.pop()
_(fYP,h1P)
var cZP=_v()
_(fYP,cZP)
if(_oz(z,186,e,s,gg)){cZP.wxVkey=1
cs.push("pages/paper/index.wxml:block:61:8")
var fCQ=_v()
_(cZP,fCQ)
if(_oz(z,187,e,s,gg)){fCQ.wxVkey=1
cs.push("pages/paper/index.wxml:view:62:10")
cs.push("pages/paper/index.wxml:view:62:10")
var cDQ=_n('view')
_rz(z,cDQ,'class',188,e,s,gg)
cs.push("pages/paper/index.wxml:view:63:12")
var hEQ=_n('view')
_rz(z,hEQ,'class',189,e,s,gg)
var oFQ=_oz(z,190,e,s,gg)
_(hEQ,oFQ)
cs.pop()
_(cDQ,hEQ)
cs.push("pages/paper/index.wxml:view:64:12")
var cGQ=_n('view')
var oHQ=_oz(z,191,e,s,gg)
_(cGQ,oHQ)
cs.pop()
_(cDQ,cGQ)
cs.push("pages/paper/index.wxml:view:65:12")
var lIQ=_mz(z,'view',['bindtap',192,'class',1],[],e,s,gg)
var aJQ=_oz(z,194,e,s,gg)
_(lIQ,aJQ)
cs.pop()
_(cDQ,lIQ)
cs.pop()
_(fCQ,cDQ)
cs.pop()
}
else{fCQ.wxVkey=2
cs.push("pages/paper/index.wxml:block:67:10")
cs.push("pages/paper/index.wxml:view:68:12")
var tKQ=_n('view')
_rz(z,tKQ,'class',195,e,s,gg)
cs.push("pages/paper/index.wxml:view:68:46")
var eLQ=_n('view')
_rz(z,eLQ,'class',196,e,s,gg)
var bMQ=_oz(z,197,e,s,gg)
_(eLQ,bMQ)
cs.pop()
_(tKQ,eLQ)
cs.push("pages/paper/index.wxml:view:68:87")
var oNQ=_n('view')
_rz(z,oNQ,'class',198,e,s,gg)
var xOQ=_oz(z,199,e,s,gg)
_(oNQ,xOQ)
cs.pop()
_(tKQ,oNQ)
cs.push("pages/paper/index.wxml:view:68:138")
var oPQ=_n('view')
_rz(z,oPQ,'class',200,e,s,gg)
var fQQ=_oz(z,201,e,s,gg)
_(oPQ,fQQ)
cs.pop()
_(tKQ,oPQ)
cs.pop()
_(fCQ,tKQ)
var cRQ=_v()
_(fCQ,cRQ)
cs.push("pages/paper/index.wxml:view:69:12")
var hSQ=function(cUQ,oTQ,oVQ,gg){
cs.push("pages/paper/index.wxml:view:69:12")
var aXQ=_mz(z,'view',['bindtap',204,'class',1,'data-v',2],[],cUQ,oTQ,gg)
cs.push("pages/paper/index.wxml:view:70:14")
var tYQ=_n('view')
_rz(z,tYQ,'class',207,cUQ,oTQ,gg)
cs.push("pages/paper/index.wxml:view:70:32")
var eZQ=_n('view')
_rz(z,eZQ,'class',208,cUQ,oTQ,gg)
cs.push("pages/paper/index.wxml:view:70:51")
var b1Q=_n('view')
_rz(z,b1Q,'class',209,cUQ,oTQ,gg)
var o2Q=_oz(z,210,cUQ,oTQ,gg)
_(b1Q,o2Q)
cs.pop()
_(eZQ,b1Q)
cs.push("pages/paper/index.wxml:view:70:96")
var x3Q=_n('view')
_rz(z,x3Q,'class',211,cUQ,oTQ,gg)
var o4Q=_oz(z,212,cUQ,oTQ,gg)
_(x3Q,o4Q)
cs.pop()
_(eZQ,x3Q)
cs.pop()
_(tYQ,eZQ)
cs.push("pages/paper/index.wxml:view:71:16")
var f5Q=_n('view')
_rz(z,f5Q,'class',213,cUQ,oTQ,gg)
cs.push("pages/paper/index.wxml:view:71:49")
var c6Q=_n('view')
var h7Q=_oz(z,214,cUQ,oTQ,gg)
_(c6Q,h7Q)
cs.pop()
_(f5Q,c6Q)
cs.push("pages/paper/index.wxml:view:71:75")
var o8Q=_n('view')
_rz(z,o8Q,'class',215,cUQ,oTQ,gg)
var c9Q=_oz(z,216,cUQ,oTQ,gg)
_(o8Q,c9Q)
cs.pop()
_(f5Q,o8Q)
cs.pop()
_(tYQ,f5Q)
cs.push("pages/paper/index.wxml:view:72:16")
var o0Q=_n('view')
_rz(z,o0Q,'class',217,cUQ,oTQ,gg)
cs.push("pages/paper/index.wxml:view:72:49")
var lAR=_n('view')
var aBR=_oz(z,218,cUQ,oTQ,gg)
_(lAR,aBR)
cs.pop()
_(o0Q,lAR)
cs.push("pages/paper/index.wxml:view:72:76")
var tCR=_n('view')
_rz(z,tCR,'class',219,cUQ,oTQ,gg)
var eDR=_oz(z,220,cUQ,oTQ,gg)
_(tCR,eDR)
cs.pop()
_(o0Q,tCR)
cs.pop()
_(tYQ,o0Q)
cs.pop()
_(aXQ,tYQ)
cs.push("pages/paper/index.wxml:view:74:14")
var bER=_n('view')
_rz(z,bER,'class',221,cUQ,oTQ,gg)
cs.push("pages/paper/index.wxml:view:74:43")
var oFR=_n('view')
_rz(z,oFR,'class',222,cUQ,oTQ,gg)
var xGR=_oz(z,223,cUQ,oTQ,gg)
_(oFR,xGR)
cs.pop()
_(bER,oFR)
cs.push("pages/paper/index.wxml:view:74:87")
var oHR=_n('view')
var fIR=_oz(z,224,cUQ,oTQ,gg)
_(oHR,fIR)
cs.pop()
_(bER,oHR)
cs.pop()
_(aXQ,bER)
cs.pop()
_(oVQ,aXQ)
return oVQ
}
cRQ.wxXCkey=2
_2z(z,202,hSQ,e,s,gg,cRQ,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:76:12")
var cJR=_n('view')
_rz(z,cJR,'class',225,e,s,gg)
var hKR=_oz(z,226,e,s,gg)
_(cJR,hKR)
cs.pop()
_(fCQ,cJR)
cs.pop()
}
fCQ.wxXCkey=1
cs.pop()
}
else{cZP.wxVkey=2
cs.push("pages/paper/index.wxml:block:79:8")
var oLR=_v()
_(cZP,oLR)
if(_oz(z,227,e,s,gg)){oLR.wxVkey=1
cs.push("pages/paper/index.wxml:view:80:10")
cs.push("pages/paper/index.wxml:view:80:10")
var oNR=_n('view')
_rz(z,oNR,'class',228,e,s,gg)
var lOR=_oz(z,229,e,s,gg)
_(oNR,lOR)
cs.pop()
_(oLR,oNR)
cs.pop()
}
var aPR=_v()
_(cZP,aPR)
cs.push("pages/paper/index.wxml:view:81:10")
var tQR=function(bSR,eRR,oTR,gg){
cs.push("pages/paper/index.wxml:view:81:10")
var oVR=_n('view')
_rz(z,oVR,'class',232,bSR,eRR,gg)
cs.push("pages/paper/index.wxml:view:82:12")
var oZR=_n('view')
_rz(z,oZR,'class',233,bSR,eRR,gg)
cs.push("pages/paper/index.wxml:view:82:34")
var c1R=_n('view')
_rz(z,c1R,'class',234,bSR,eRR,gg)
cs.push("pages/paper/index.wxml:text:82:56")
var o2R=_n('text')
_rz(z,o2R,'class',235,bSR,eRR,gg)
var l3R=_oz(z,236,bSR,eRR,gg)
_(o2R,l3R)
cs.pop()
_(c1R,o2R)
cs.push("pages/paper/index.wxml:text:82:110")
var a4R=_n('text')
_rz(z,a4R,'class',237,bSR,eRR,gg)
var t5R=_oz(z,238,bSR,eRR,gg)
_(a4R,t5R)
cs.pop()
_(c1R,a4R)
cs.pop()
_(oZR,c1R)
cs.push("pages/paper/index.wxml:view:82:157")
var e6R=_n('view')
_rz(z,e6R,'class',239,bSR,eRR,gg)
var b7R=_oz(z,240,bSR,eRR,gg)
_(e6R,b7R)
cs.pop()
_(oZR,e6R)
cs.pop()
_(oVR,oZR)
cs.push("pages/paper/index.wxml:view:83:12")
var o8R=_n('view')
_rz(z,o8R,'class',241,bSR,eRR,gg)
cs.push("pages/paper/index.wxml:view:83:46")
var x9R=_n('view')
var o0R=_oz(z,242,bSR,eRR,gg)
_(x9R,o0R)
cs.pop()
_(o8R,x9R)
cs.push("pages/paper/index.wxml:view:83:91")
var fAS=_n('view')
var cBS=_oz(z,243,bSR,eRR,gg)
_(fAS,cBS)
cs.pop()
_(o8R,fAS)
cs.pop()
_(oVR,o8R)
var fWR=_v()
_(oVR,fWR)
if(_oz(z,244,bSR,eRR,gg)){fWR.wxVkey=1
cs.push("pages/paper/index.wxml:view:84:12")
cs.push("pages/paper/index.wxml:view:84:12")
var hCS=_n('view')
_rz(z,hCS,'class',245,bSR,eRR,gg)
var oDS=_oz(z,246,bSR,eRR,gg)
_(hCS,oDS)
cs.pop()
_(fWR,hCS)
cs.pop()
}
var cXR=_v()
_(oVR,cXR)
if(_oz(z,247,bSR,eRR,gg)){cXR.wxVkey=1
cs.push("pages/paper/index.wxml:view:85:12")
cs.push("pages/paper/index.wxml:view:85:12")
var cES=_n('view')
_rz(z,cES,'class',248,bSR,eRR,gg)
var oFS=_oz(z,249,bSR,eRR,gg)
_(cES,oFS)
cs.pop()
_(cXR,cES)
cs.pop()
}
var hYR=_v()
_(oVR,hYR)
if(_oz(z,250,bSR,eRR,gg)){hYR.wxVkey=1
cs.push("pages/paper/index.wxml:view:86:12")
cs.push("pages/paper/index.wxml:view:86:12")
var lGS=_n('view')
_rz(z,lGS,'class',251,bSR,eRR,gg)
var aHS=_oz(z,252,bSR,eRR,gg)
_(lGS,aHS)
cs.pop()
_(hYR,lGS)
cs.pop()
}
fWR.wxXCkey=1
cXR.wxXCkey=1
hYR.wxXCkey=1
cs.pop()
_(oTR,oVR)
return oTR
}
aPR.wxXCkey=2
_2z(z,230,tQR,e,s,gg,aPR,'item','index','id')
cs.pop()
var cMR=_v()
_(cZP,cMR)
if(_oz(z,253,e,s,gg)){cMR.wxVkey=1
cs.push("pages/paper/index.wxml:view:88:10")
cs.push("pages/paper/index.wxml:view:88:10")
var tIS=_mz(z,'view',['bindtap',254,'class',1],[],e,s,gg)
var eJS=_oz(z,256,e,s,gg)
_(tIS,eJS)
cs.pop()
_(cMR,tIS)
cs.pop()
}
oLR.wxXCkey=1
cMR.wxXCkey=1
cs.pop()
}
cZP.wxXCkey=1
cs.pop()
_(eJL,fYP)
cs.push("pages/paper/index.wxml:view:91:6")
var bKS=_n('view')
_rz(z,bKS,'class',257,e,s,gg)
cs.push("pages/paper/index.wxml:view:92:8")
var xMS=_mz(z,'view',['bindtap',258,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:92:55")
var oNS=_n('view')
_rz(z,oNS,'class',260,e,s,gg)
var fOS=_oz(z,261,e,s,gg)
_(oNS,fOS)
cs.pop()
_(xMS,oNS)
cs.push("pages/paper/index.wxml:view:92:106")
var cPS=_n('view')
_rz(z,cPS,'class',262,e,s,gg)
var hQS=_oz(z,263,e,s,gg)
_(cPS,hQS)
cs.pop()
_(xMS,cPS)
cs.pop()
_(bKS,xMS)
var oLS=_v()
_(bKS,oLS)
if(_oz(z,264,e,s,gg)){oLS.wxVkey=1
cs.push("pages/paper/index.wxml:view:93:8")
cs.push("pages/paper/index.wxml:view:93:8")
var oRS=_n('view')
_rz(z,oRS,'class',265,e,s,gg)
cs.push("pages/paper/index.wxml:view:94:10")
var cSS=_n('view')
_rz(z,cSS,'class',266,e,s,gg)
cs.push("pages/paper/index.wxml:text:94:32")
var oTS=_n('text')
var lUS=_oz(z,267,e,s,gg)
_(oTS,lUS)
cs.pop()
_(cSS,oTS)
cs.push("pages/paper/index.wxml:text:94:60")
var aVS=_n('text')
_rz(z,aVS,'class',268,e,s,gg)
var tWS=_oz(z,269,e,s,gg)
_(aVS,tWS)
cs.pop()
_(cSS,aVS)
cs.pop()
_(oRS,cSS)
cs.push("pages/paper/index.wxml:view:95:10")
var eXS=_n('view')
_rz(z,eXS,'class',270,e,s,gg)
cs.push("pages/paper/index.wxml:text:95:32")
var bYS=_n('text')
var oZS=_oz(z,271,e,s,gg)
_(bYS,oZS)
cs.pop()
_(eXS,bYS)
cs.push("pages/paper/index.wxml:text:95:57")
var x1S=_n('text')
_rz(z,x1S,'class',272,e,s,gg)
var o2S=_oz(z,273,e,s,gg)
_(x1S,o2S)
cs.pop()
_(eXS,x1S)
cs.pop()
_(oRS,eXS)
cs.push("pages/paper/index.wxml:view:96:10")
var f3S=_n('view')
_rz(z,f3S,'class',274,e,s,gg)
cs.push("pages/paper/index.wxml:text:96:32")
var c4S=_n('text')
var h5S=_oz(z,275,e,s,gg)
_(c4S,h5S)
cs.pop()
_(f3S,c4S)
cs.push("pages/paper/index.wxml:text:96:60")
var o6S=_n('text')
_rz(z,o6S,'class',276,e,s,gg)
var c7S=_oz(z,277,e,s,gg)
_(o6S,c7S)
cs.pop()
_(f3S,o6S)
cs.pop()
_(oRS,f3S)
cs.push("pages/paper/index.wxml:view:97:10")
var o8S=_n('view')
_rz(z,o8S,'class',278,e,s,gg)
cs.push("pages/paper/index.wxml:text:97:32")
var l9S=_n('text')
var a0S=_oz(z,279,e,s,gg)
_(l9S,a0S)
cs.pop()
_(o8S,l9S)
cs.push("pages/paper/index.wxml:text:97:72")
var tAT=_n('text')
_rz(z,tAT,'class',280,e,s,gg)
var eBT=_oz(z,281,e,s,gg)
_(tAT,eBT)
cs.pop()
_(o8S,tAT)
cs.pop()
_(oRS,o8S)
cs.push("pages/paper/index.wxml:view:98:10")
var bCT=_n('view')
_rz(z,bCT,'class',282,e,s,gg)
cs.push("pages/paper/index.wxml:text:98:32")
var oDT=_n('text')
var xET=_oz(z,283,e,s,gg)
_(oDT,xET)
cs.pop()
_(bCT,oDT)
cs.push("pages/paper/index.wxml:text:98:75")
var oFT=_n('text')
_rz(z,oFT,'class',284,e,s,gg)
var fGT=_oz(z,285,e,s,gg)
_(oFT,fGT)
cs.pop()
_(bCT,oFT)
cs.pop()
_(oRS,bCT)
cs.push("pages/paper/index.wxml:view:99:10")
var cHT=_n('view')
_rz(z,cHT,'class',286,e,s,gg)
var hIT=_oz(z,287,e,s,gg)
_(cHT,hIT)
cs.pop()
_(oRS,cHT)
cs.pop()
_(oLS,oRS)
cs.pop()
}
oLS.wxXCkey=1
cs.pop()
_(eJL,bKS)
cs.push("pages/paper/index.wxml:view:102:6")
var oJT=_n('view')
_rz(z,oJT,'class',288,e,s,gg)
var cKT=_oz(z,289,e,s,gg)
_(oJT,cKT)
cs.pop()
_(eJL,oJT)
o4N.wxXCkey=1
cs.pop()
}
else if(_oz(z,290,e,s,gg)){eJL.wxVkey=4
cs.push("pages/paper/index.wxml:block:104:4")
cs.push("pages/paper/index.wxml:view:105:6")
var oLT=_n('view')
_rz(z,oLT,'class',291,e,s,gg)
cs.push("pages/paper/index.wxml:view:106:8")
var lMT=_n('view')
_rz(z,lMT,'class',292,e,s,gg)
cs.push("pages/paper/index.wxml:input:106:30")
var tOT=_mz(z,'input',['bindinput',293,'class',1,'maxlength',2,'placeholder',3,'placeholderClass',4,'value',5],[],e,s,gg)
cs.pop()
_(lMT,tOT)
var aNT=_v()
_(lMT,aNT)
if(_oz(z,299,e,s,gg)){aNT.wxVkey=1
cs.push("pages/paper/index.wxml:view:106:195")
cs.push("pages/paper/index.wxml:view:106:195")
var ePT=_mz(z,'view',['bindtap',300,'class',1],[],e,s,gg)
var bQT=_oz(z,302,e,s,gg)
_(ePT,bQT)
cs.pop()
_(aNT,ePT)
cs.pop()
}
aNT.wxXCkey=1
cs.pop()
_(oLT,lMT)
cs.push("pages/paper/index.wxml:view:107:8")
var oRT=_n('view')
_rz(z,oRT,'class',303,e,s,gg)
var xST=_v()
_(oRT,xST)
cs.push("pages/paper/index.wxml:view:107:36")
var oTT=function(cVT,fUT,hWT,gg){
cs.push("pages/paper/index.wxml:view:107:36")
var cYT=_mz(z,'view',['bindtap',306,'class',1,'data-v',2],[],cVT,fUT,gg)
var oZT=_oz(z,309,cVT,fUT,gg)
_(cYT,oZT)
cs.pop()
_(hWT,cYT)
return hWT
}
_wp('pages/paper/index.wxml:view:107:36: wx:key="0" does not look like a valid key name.')
xST.wxXCkey=2
_2z(z,304,oTT,e,s,gg,xST,'item','index','0')
cs.pop()
cs.pop()
_(oLT,oRT)
cs.pop()
_(eJL,oLT)
cs.push("pages/paper/index.wxml:view:109:6")
var l1T=_n('view')
_rz(z,l1T,'class',310,e,s,gg)
var a2T=_v()
_(l1T,a2T)
if(_oz(z,311,e,s,gg)){a2T.wxVkey=1
cs.push("pages/paper/index.wxml:view:110:8")
cs.push("pages/paper/index.wxml:view:110:8")
var b5T=_mz(z,'view',['bindtap',312,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:110:64")
var o6T=_n('view')
_rz(z,o6T,'class',314,e,s,gg)
var x7T=_oz(z,315,e,s,gg)
_(o6T,x7T)
cs.pop()
_(b5T,o6T)
cs.push("pages/paper/index.wxml:image:110:158")
var o8T=_mz(z,'image',['class',316,'src',1],[],e,s,gg)
cs.pop()
_(b5T,o8T)
cs.pop()
_(a2T,b5T)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:111:8")
var f9T=_n('view')
_rz(z,f9T,'class',318,e,s,gg)
cs.push("pages/paper/index.wxml:view:111:42")
var c0T=_n('view')
_rz(z,c0T,'class',319,e,s,gg)
var hAU=_oz(z,320,e,s,gg)
_(c0T,hAU)
cs.pop()
_(f9T,c0T)
cs.push("pages/paper/index.wxml:view:111:87")
var oBU=_n('view')
_rz(z,oBU,'class',321,e,s,gg)
var cCU=_oz(z,322,e,s,gg)
_(oBU,cCU)
cs.pop()
_(f9T,oBU)
cs.push("pages/paper/index.wxml:view:111:131")
var oDU=_n('view')
_rz(z,oDU,'class',323,e,s,gg)
var lEU=_oz(z,324,e,s,gg)
_(oDU,lEU)
cs.pop()
_(f9T,oDU)
cs.pop()
_(l1T,f9T)
var aFU=_v()
_(l1T,aFU)
cs.push("pages/paper/index.wxml:view:112:8")
var tGU=function(bIU,eHU,oJU,gg){
cs.push("pages/paper/index.wxml:view:112:8")
var oLU=_mz(z,'view',['bindtap',327,'class',1,'data-v',2],[],bIU,eHU,gg)
cs.push("pages/paper/index.wxml:view:113:10")
var fMU=_n('view')
_rz(z,fMU,'class',330,bIU,eHU,gg)
cs.push("pages/paper/index.wxml:view:113:29")
var cNU=_n('view')
_rz(z,cNU,'class',331,bIU,eHU,gg)
cs.push("pages/paper/index.wxml:text:113:51")
var hOU=_n('text')
_rz(z,hOU,'class',332,bIU,eHU,gg)
var oPU=_oz(z,333,bIU,eHU,gg)
_(hOU,oPU)
cs.pop()
_(cNU,hOU)
cs.push("pages/paper/index.wxml:text:113:108")
var cQU=_n('text')
_rz(z,cQU,'class',334,bIU,eHU,gg)
var oRU=_oz(z,335,bIU,eHU,gg)
_(cQU,oRU)
cs.pop()
_(cNU,cQU)
cs.push("pages/paper/index.wxml:text:113:153")
var lSU=_n('text')
_rz(z,lSU,'class',336,bIU,eHU,gg)
var aTU=_oz(z,337,bIU,eHU,gg)
_(lSU,aTU)
cs.pop()
_(cNU,lSU)
cs.pop()
_(fMU,cNU)
cs.push("pages/paper/index.wxml:view:114:10")
var tUU=_n('view')
_rz(z,tUU,'class',338,bIU,eHU,gg)
var eVU=_oz(z,339,bIU,eHU,gg)
_(tUU,eVU)
cs.pop()
_(fMU,tUU)
cs.pop()
_(oLU,fMU)
cs.push("pages/paper/index.wxml:view:115:10")
var bWU=_n('view')
_rz(z,bWU,'class',340,bIU,eHU,gg)
var oXU=_oz(z,341,bIU,eHU,gg)
_(bWU,oXU)
cs.push("pages/paper/index.wxml:view:115:53")
var xYU=_n('view')
_rz(z,xYU,'class',342,bIU,eHU,gg)
var oZU=_oz(z,343,bIU,eHU,gg)
_(xYU,oZU)
cs.pop()
_(bWU,xYU)
cs.pop()
_(oLU,bWU)
cs.push("pages/paper/index.wxml:view:116:10")
var f1U=_n('view')
_rz(z,f1U,'class',344,bIU,eHU,gg)
var c2U=_oz(z,345,bIU,eHU,gg)
_(f1U,c2U)
cs.pop()
_(oLU,f1U)
cs.pop()
_(oJU,oLU)
return oJU
}
aFU.wxXCkey=2
_2z(z,325,tGU,e,s,gg,aFU,'item','index','symbol')
cs.pop()
var t3T=_v()
_(l1T,t3T)
if(_oz(z,346,e,s,gg)){t3T.wxVkey=1
cs.push("pages/paper/index.wxml:view:118:8")
cs.push("pages/paper/index.wxml:view:118:8")
var h3U=_mz(z,'view',['bindtap',347,'class',1],[],e,s,gg)
var o4U=_oz(z,349,e,s,gg)
_(h3U,o4U)
cs.pop()
_(t3T,h3U)
cs.pop()
}
var e4T=_v()
_(l1T,e4T)
if(_oz(z,350,e,s,gg)){e4T.wxVkey=1
cs.push("pages/paper/index.wxml:view:119:8")
cs.push("pages/paper/index.wxml:view:119:8")
var c5U=_n('view')
_rz(z,c5U,'class',351,e,s,gg)
var l7U=_oz(z,352,e,s,gg)
_(c5U,l7U)
var o6U=_v()
_(c5U,o6U)
if(_oz(z,353,e,s,gg)){o6U.wxVkey=1
cs.push("pages/paper/index.wxml:view:119:144")
cs.push("pages/paper/index.wxml:view:119:144")
var a8U=_mz(z,'view',['bindtap',354,'class',1,'data-v',2],[],e,s,gg)
var t9U=_oz(z,357,e,s,gg)
_(a8U,t9U)
cs.pop()
_(o6U,a8U)
cs.pop()
}
o6U.wxXCkey=1
cs.pop()
_(e4T,c5U)
cs.pop()
}
a2T.wxXCkey=1
t3T.wxXCkey=1
e4T.wxXCkey=1
cs.pop()
_(eJL,l1T)
cs.push("pages/paper/index.wxml:view:121:6")
var e0U=_n('view')
_rz(z,e0U,'class',358,e,s,gg)
var bAV=_oz(z,359,e,s,gg)
_(e0U,bAV)
cs.pop()
_(eJL,e0U)
cs.pop()
}
else if(_oz(z,360,e,s,gg)){eJL.wxVkey=5
cs.push("pages/paper/index.wxml:block:123:4")
cs.push("pages/paper/index.wxml:view:124:6")
var oBV=_n('view')
_rz(z,oBV,'class',361,e,s,gg)
cs.push("pages/paper/index.wxml:view:125:8")
var oDV=_mz(z,'view',['bindtap',362,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:view:126:10")
var fEV=_n('view')
_rz(z,fEV,'class',364,e,s,gg)
cs.push("pages/paper/index.wxml:view:127:12")
var cFV=_n('view')
_rz(z,cFV,'class',365,e,s,gg)
cs.push("pages/paper/index.wxml:view:127:34")
var hGV=_n('view')
_rz(z,hGV,'class',366,e,s,gg)
var oHV=_oz(z,367,e,s,gg)
_(hGV,oHV)
cs.pop()
_(cFV,hGV)
cs.push("pages/paper/index.wxml:view:127:85")
var cIV=_n('view')
_rz(z,cIV,'class',368,e,s,gg)
var oJV=_oz(z,369,e,s,gg)
_(cIV,oJV)
cs.pop()
_(cFV,cIV)
cs.push("pages/paper/index.wxml:view:127:127")
var lKV=_n('view')
_rz(z,lKV,'class',370,e,s,gg)
var aLV=_oz(z,371,e,s,gg)
_(lKV,aLV)
cs.pop()
_(cFV,lKV)
cs.pop()
_(fEV,cFV)
cs.push("pages/paper/index.wxml:view:128:12")
var tMV=_n('view')
_rz(z,tMV,'class',372,e,s,gg)
var eNV=_oz(z,373,e,s,gg)
_(tMV,eNV)
cs.pop()
_(fEV,tMV)
cs.push("pages/paper/index.wxml:view:129:12")
var bOV=_n('view')
_rz(z,bOV,'class',374,e,s,gg)
cs.push("pages/paper/index.wxml:view:129:41")
var oPV=_n('view')
_rz(z,oPV,'class',375,e,s,gg)
var xQV=_oz(z,376,e,s,gg)
_(oPV,xQV)
cs.pop()
_(bOV,oPV)
cs.push("pages/paper/index.wxml:text:129:79")
var oRV=_n('text')
_rz(z,oRV,'class',377,e,s,gg)
var fSV=_oz(z,378,e,s,gg)
_(oRV,fSV)
cs.pop()
_(bOV,oRV)
cs.pop()
_(fEV,bOV)
cs.pop()
_(oDV,fEV)
cs.push("pages/paper/index.wxml:view:131:10")
var cTV=_n('view')
_rz(z,cTV,'class',379,e,s,gg)
cs.push("pages/paper/index.wxml:view:131:41")
var hUV=_n('view')
_rz(z,hUV,'class',380,e,s,gg)
cs.pop()
_(cTV,hUV)
var oVV=_v()
_(cTV,oVV)
cs.push("pages/paper/index.wxml:view:131:67")
var cWV=function(lYV,oXV,aZV,gg){
cs.push("pages/paper/index.wxml:view:131:67")
var e2V=_mz(z,'view',['class',383,'style',1],[],lYV,oXV,gg)
cs.pop()
_(aZV,e2V)
return aZV
}
oVV.wxXCkey=2
_2z(z,381,cWV,e,s,gg,oVV,'item','index','index')
cs.pop()
cs.pop()
_(oDV,cTV)
cs.push("pages/paper/index.wxml:view:132:10")
var b3V=_n('view')
_rz(z,b3V,'class',385,e,s,gg)
var o4V=_oz(z,386,e,s,gg)
_(b3V,o4V)
cs.pop()
_(oDV,b3V)
cs.pop()
_(oBV,oDV)
cs.push("pages/paper/index.wxml:view:134:8")
var x5V=_n('view')
_rz(z,x5V,'class',387,e,s,gg)
var o6V=_oz(z,388,e,s,gg)
_(x5V,o6V)
cs.pop()
_(oBV,x5V)
var xCV=_v()
_(oBV,xCV)
if(_oz(z,389,e,s,gg)){xCV.wxVkey=1
cs.push("pages/paper/index.wxml:view:135:8")
cs.push("pages/paper/index.wxml:view:135:8")
var f7V=_n('view')
_rz(z,f7V,'class',390,e,s,gg)
var c8V=_oz(z,391,e,s,gg)
_(f7V,c8V)
cs.pop()
_(xCV,f7V)
cs.pop()
}
xCV.wxXCkey=1
cs.pop()
_(eJL,oBV)
cs.push("pages/paper/index.wxml:view:137:6")
var h9V=_n('view')
_rz(z,h9V,'class',392,e,s,gg)
cs.push("pages/paper/index.wxml:view:138:8")
var cAW=_n('view')
_rz(z,cAW,'class',393,e,s,gg)
cs.push("pages/paper/index.wxml:view:139:10")
var oBW=_mz(z,'view',['bindtap',394,'class',1,'data-v',2],[],e,s,gg)
var lCW=_oz(z,397,e,s,gg)
_(oBW,lCW)
cs.pop()
_(cAW,oBW)
cs.push("pages/paper/index.wxml:view:140:10")
var aDW=_mz(z,'view',['bindtap',398,'class',1,'data-v',2],[],e,s,gg)
var tEW=_oz(z,401,e,s,gg)
_(aDW,tEW)
cs.pop()
_(cAW,aDW)
cs.pop()
_(h9V,cAW)
cs.push("pages/paper/index.wxml:view:142:8")
var eFW=_n('view')
_rz(z,eFW,'class',402,e,s,gg)
cs.push("pages/paper/index.wxml:view:142:36")
var bGW=_n('view')
_rz(z,bGW,'class',403,e,s,gg)
var oHW=_oz(z,404,e,s,gg)
_(bGW,oHW)
cs.pop()
_(eFW,bGW)
cs.push("pages/paper/index.wxml:view:142:109")
var xIW=_n('view')
_rz(z,xIW,'class',405,e,s,gg)
var oJW=_oz(z,406,e,s,gg)
_(xIW,oJW)
cs.pop()
_(eFW,xIW)
cs.pop()
_(h9V,eFW)
cs.push("pages/paper/index.wxml:view:143:8")
var fKW=_n('view')
_rz(z,fKW,'class',407,e,s,gg)
cs.push("pages/paper/index.wxml:view:143:36")
var cLW=_n('view')
_rz(z,cLW,'class',408,e,s,gg)
var hMW=_oz(z,409,e,s,gg)
_(cLW,hMW)
cs.pop()
_(fKW,cLW)
cs.push("pages/paper/index.wxml:view:143:91")
var oNW=_n('view')
_rz(z,oNW,'class',410,e,s,gg)
var cOW=_oz(z,411,e,s,gg)
_(oNW,cOW)
cs.pop()
_(fKW,oNW)
cs.pop()
_(h9V,fKW)
cs.push("pages/paper/index.wxml:view:144:8")
var oPW=_n('view')
_rz(z,oPW,'class',412,e,s,gg)
cs.push("pages/paper/index.wxml:view:144:36")
var lQW=_n('view')
_rz(z,lQW,'class',413,e,s,gg)
var aRW=_oz(z,414,e,s,gg)
_(lQW,aRW)
cs.pop()
_(oPW,lQW)
cs.push("pages/paper/index.wxml:view:144:73")
var tSW=_mz(z,'view',['bindtap',415,'class',1,'data-v',2],[],e,s,gg)
var eTW=_oz(z,418,e,s,gg)
_(tSW,eTW)
cs.pop()
_(oPW,tSW)
cs.pop()
_(h9V,oPW)
cs.push("pages/paper/index.wxml:view:145:8")
var bUW=_n('view')
_rz(z,bUW,'class',419,e,s,gg)
cs.push("pages/paper/index.wxml:view:146:10")
var oVW=_mz(z,'view',['bindtap',420,'class',1,'data-v',2],[],e,s,gg)
var xWW=_oz(z,423,e,s,gg)
_(oVW,xWW)
cs.pop()
_(bUW,oVW)
cs.push("pages/paper/index.wxml:input:147:10")
var oXW=_mz(z,'input',['bindinput',424,'class',1,'maxlength',2,'placeholder',3,'placeholderClass',4,'type',5,'value',6],[],e,s,gg)
cs.pop()
_(bUW,oXW)
cs.push("pages/paper/index.wxml:view:148:10")
var fYW=_mz(z,'view',['bindtap',431,'class',1,'data-v',2],[],e,s,gg)
var cZW=_oz(z,434,e,s,gg)
_(fYW,cZW)
cs.pop()
_(bUW,fYW)
cs.pop()
_(h9V,bUW)
cs.push("pages/paper/index.wxml:view:150:8")
var h1W=_n('view')
_rz(z,h1W,'class',435,e,s,gg)
var o2W=_v()
_(h1W,o2W)
cs.push("pages/paper/index.wxml:view:150:32")
var c3W=function(l5W,o4W,a6W,gg){
cs.push("pages/paper/index.wxml:view:150:32")
var e8W=_mz(z,'view',['bindtap',438,'class',1,'data-v',2],[],l5W,o4W,gg)
var b9W=_oz(z,441,l5W,o4W,gg)
_(e8W,b9W)
cs.pop()
_(a6W,e8W)
return a6W
}
o2W.wxXCkey=2
_2z(z,436,c3W,e,s,gg,o2W,'item','index','*this')
cs.pop()
cs.pop()
_(h9V,h1W)
var o0V=_v()
_(h9V,o0V)
if(_oz(z,442,e,s,gg)){o0V.wxVkey=1
cs.push("pages/paper/index.wxml:view:151:8")
cs.push("pages/paper/index.wxml:view:151:8")
var o0W=_n('view')
_rz(z,o0W,'class',443,e,s,gg)
var xAX=_oz(z,444,e,s,gg)
_(o0W,xAX)
cs.pop()
_(o0V,o0W)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:152:8")
var oBX=_n('view')
_rz(z,oBX,'class',445,e,s,gg)
cs.push("pages/paper/index.wxml:view:152:36")
var fCX=_n('view')
_rz(z,fCX,'class',446,e,s,gg)
var cDX=_oz(z,447,e,s,gg)
_(fCX,cDX)
cs.pop()
_(oBX,fCX)
cs.push("pages/paper/index.wxml:view:152:75")
var hEX=_n('view')
_rz(z,hEX,'class',448,e,s,gg)
var oFX=_oz(z,449,e,s,gg)
_(hEX,oFX)
cs.pop()
_(oBX,hEX)
cs.pop()
_(h9V,oBX)
cs.push("pages/paper/index.wxml:view:153:8")
var cGX=_n('view')
_rz(z,cGX,'class',450,e,s,gg)
cs.push("pages/paper/index.wxml:text:153:36")
var oHX=_n('text')
var lIX=_oz(z,451,e,s,gg)
_(oHX,lIX)
cs.pop()
_(cGX,oHX)
cs.push("pages/paper/index.wxml:view:153:95")
var aJX=_n('view')
_rz(z,aJX,'class',452,e,s,gg)
var tKX=_oz(z,453,e,s,gg)
_(aJX,tKX)
cs.pop()
_(cGX,aJX)
cs.pop()
_(h9V,cGX)
o0V.wxXCkey=1
cs.pop()
_(eJL,h9V)
cs.push("pages/paper/index.wxml:view:155:6")
var eLX=_n('view')
_rz(z,eLX,'class',454,e,s,gg)
var bMX=_oz(z,455,e,s,gg)
_(eLX,bMX)
cs.pop()
_(eJL,eLX)
cs.push("pages/paper/index.wxml:view:156:6")
var oNX=_n('view')
_rz(z,oNX,'class',456,e,s,gg)
cs.push("pages/paper/index.wxml:view:156:35")
var xOX=_mz(z,'view',['bindtap',457,'class',1],[],e,s,gg)
var oPX=_oz(z,459,e,s,gg)
_(xOX,oPX)
cs.pop()
_(oNX,xOX)
cs.pop()
_(eJL,oNX)
cs.pop()
}
else if(_oz(z,460,e,s,gg)){eJL.wxVkey=6
cs.push("pages/paper/index.wxml:block:158:4")
cs.push("pages/paper/index.wxml:view:159:6")
var oTX=_n('view')
_rz(z,oTX,'class',461,e,s,gg)
cs.push("pages/paper/index.wxml:view:160:8")
var oVX=_n('view')
_rz(z,oVX,'class',462,e,s,gg)
cs.push("pages/paper/index.wxml:view:161:10")
var lWX=_n('view')
_rz(z,lWX,'class',463,e,s,gg)
cs.push("pages/paper/index.wxml:view:161:32")
var aXX=_n('view')
_rz(z,aXX,'class',464,e,s,gg)
cs.pop()
_(lWX,aXX)
cs.push("pages/paper/index.wxml:view:162:12")
var tYX=_n('view')
_rz(z,tYX,'class',465,e,s,gg)
var eZX=_oz(z,466,e,s,gg)
_(tYX,eZX)
cs.pop()
_(lWX,tYX)
cs.pop()
_(oVX,lWX)
cs.push("pages/paper/index.wxml:view:164:10")
var b1X=_n('view')
_rz(z,b1X,'class',467,e,s,gg)
var o2X=_oz(z,468,e,s,gg)
_(b1X,o2X)
cs.pop()
_(oVX,b1X)
cs.pop()
_(oTX,oVX)
var cUX=_v()
_(oTX,cUX)
if(_oz(z,469,e,s,gg)){cUX.wxVkey=1
cs.push("pages/paper/index.wxml:block:166:8")
cs.push("pages/paper/index.wxml:view:167:10")
var o4X=_n('view')
_rz(z,o4X,'class',470,e,s,gg)
var f5X=_oz(z,471,e,s,gg)
_(o4X,f5X)
cs.pop()
_(cUX,o4X)
cs.push("pages/paper/index.wxml:view:168:10")
var c6X=_n('view')
_rz(z,c6X,'class',472,e,s,gg)
var h7X=_oz(z,473,e,s,gg)
_(c6X,h7X)
cs.pop()
_(cUX,c6X)
var x3X=_v()
_(cUX,x3X)
if(_oz(z,474,e,s,gg)){x3X.wxVkey=1
cs.push("pages/paper/index.wxml:view:169:10")
cs.push("pages/paper/index.wxml:view:169:10")
var o8X=_n('view')
_rz(z,o8X,'class',475,e,s,gg)
cs.push("pages/paper/index.wxml:view:170:12")
var c9X=_n('view')
_rz(z,c9X,'class',476,e,s,gg)
cs.push("pages/paper/index.wxml:text:170:34")
var o0X=_n('text')
var lAY=_oz(z,477,e,s,gg)
_(o0X,lAY)
cs.pop()
_(c9X,o0X)
cs.push("pages/paper/index.wxml:text:170:59")
var aBY=_n('text')
_rz(z,aBY,'class',478,e,s,gg)
var tCY=_oz(z,479,e,s,gg)
_(aBY,tCY)
cs.pop()
_(c9X,aBY)
cs.pop()
_(o8X,c9X)
cs.push("pages/paper/index.wxml:view:171:12")
var eDY=_n('view')
_rz(z,eDY,'class',480,e,s,gg)
cs.push("pages/paper/index.wxml:text:171:34")
var bEY=_n('text')
var oFY=_oz(z,481,e,s,gg)
_(bEY,oFY)
cs.pop()
_(eDY,bEY)
cs.push("pages/paper/index.wxml:text:171:59")
var xGY=_n('text')
_rz(z,xGY,'class',482,e,s,gg)
var oHY=_oz(z,483,e,s,gg)
_(xGY,oHY)
cs.pop()
_(eDY,xGY)
cs.pop()
_(o8X,eDY)
cs.push("pages/paper/index.wxml:view:172:12")
var fIY=_n('view')
_rz(z,fIY,'class',484,e,s,gg)
cs.push("pages/paper/index.wxml:text:172:34")
var cJY=_n('text')
var hKY=_oz(z,485,e,s,gg)
_(cJY,hKY)
cs.pop()
_(fIY,cJY)
cs.push("pages/paper/index.wxml:text:172:62")
var oLY=_n('text')
_rz(z,oLY,'class',486,e,s,gg)
var cMY=_oz(z,487,e,s,gg)
_(oLY,cMY)
cs.pop()
_(fIY,oLY)
cs.pop()
_(o8X,fIY)
cs.push("pages/paper/index.wxml:view:173:12")
var oNY=_n('view')
_rz(z,oNY,'class',488,e,s,gg)
cs.push("pages/paper/index.wxml:text:173:34")
var lOY=_n('text')
var aPY=_oz(z,489,e,s,gg)
_(lOY,aPY)
cs.pop()
_(oNY,lOY)
cs.push("pages/paper/index.wxml:text:173:59")
var tQY=_n('text')
_rz(z,tQY,'class',490,e,s,gg)
var eRY=_oz(z,491,e,s,gg)
_(tQY,eRY)
cs.pop()
_(oNY,tQY)
cs.pop()
_(o8X,oNY)
cs.push("pages/paper/index.wxml:view:174:12")
var bSY=_n('view')
_rz(z,bSY,'class',492,e,s,gg)
cs.push("pages/paper/index.wxml:view:175:14")
var oTY=_n('view')
_rz(z,oTY,'class',493,e,s,gg)
cs.push("pages/paper/index.wxml:text:175:33")
var xUY=_n('text')
var oVY=_oz(z,494,e,s,gg)
_(xUY,oVY)
cs.pop()
_(oTY,xUY)
cs.push("pages/paper/index.wxml:view:175:52")
var fWY=_n('view')
_rz(z,fWY,'class',495,e,s,gg)
var cXY=_oz(z,496,e,s,gg)
_(fWY,cXY)
cs.pop()
_(oTY,fWY)
cs.pop()
_(bSY,oTY)
cs.push("pages/paper/index.wxml:view:176:14")
var hYY=_n('view')
_rz(z,hYY,'class',497,e,s,gg)
cs.push("pages/paper/index.wxml:text:176:33")
var oZY=_n('text')
var c1Y=_oz(z,498,e,s,gg)
_(oZY,c1Y)
cs.pop()
_(hYY,oZY)
cs.push("pages/paper/index.wxml:view:176:52")
var o2Y=_n('view')
_rz(z,o2Y,'class',499,e,s,gg)
var l3Y=_oz(z,500,e,s,gg)
_(o2Y,l3Y)
cs.pop()
_(hYY,o2Y)
cs.pop()
_(bSY,hYY)
cs.push("pages/paper/index.wxml:view:177:14")
var a4Y=_n('view')
_rz(z,a4Y,'class',501,e,s,gg)
cs.push("pages/paper/index.wxml:text:177:33")
var t5Y=_n('text')
var e6Y=_oz(z,502,e,s,gg)
_(t5Y,e6Y)
cs.pop()
_(a4Y,t5Y)
cs.push("pages/paper/index.wxml:view:177:58")
var b7Y=_n('view')
_rz(z,b7Y,'class',503,e,s,gg)
var o8Y=_oz(z,504,e,s,gg)
_(b7Y,o8Y)
cs.pop()
_(a4Y,b7Y)
cs.pop()
_(bSY,a4Y)
cs.pop()
_(o8X,bSY)
cs.pop()
_(x3X,o8X)
cs.pop()
}
else{x3X.wxVkey=2
cs.push("pages/paper/index.wxml:view:180:10")
cs.push("pages/paper/index.wxml:view:180:10")
var x9Y=_n('view')
_rz(z,x9Y,'class',505,e,s,gg)
cs.push("pages/paper/index.wxml:view:181:12")
var fAZ=_n('view')
_rz(z,fAZ,'class',506,e,s,gg)
cs.push("pages/paper/index.wxml:text:181:34")
var cBZ=_n('text')
var hCZ=_oz(z,507,e,s,gg)
_(cBZ,hCZ)
cs.pop()
_(fAZ,cBZ)
cs.push("pages/paper/index.wxml:text:181:59")
var oDZ=_n('text')
_rz(z,oDZ,'class',508,e,s,gg)
var cEZ=_oz(z,509,e,s,gg)
_(oDZ,cEZ)
cs.pop()
_(fAZ,oDZ)
cs.pop()
_(x9Y,fAZ)
cs.push("pages/paper/index.wxml:view:182:12")
var oFZ=_n('view')
_rz(z,oFZ,'class',510,e,s,gg)
cs.push("pages/paper/index.wxml:text:182:34")
var lGZ=_n('text')
var aHZ=_oz(z,511,e,s,gg)
_(lGZ,aHZ)
cs.pop()
_(oFZ,lGZ)
cs.push("pages/paper/index.wxml:text:182:65")
var tIZ=_n('text')
_rz(z,tIZ,'class',512,e,s,gg)
var eJZ=_oz(z,513,e,s,gg)
_(tIZ,eJZ)
cs.pop()
_(oFZ,tIZ)
cs.pop()
_(x9Y,oFZ)
var o0Y=_v()
_(x9Y,o0Y)
if(_oz(z,514,e,s,gg)){o0Y.wxVkey=1
cs.push("pages/paper/index.wxml:view:183:12")
cs.push("pages/paper/index.wxml:view:183:12")
var bKZ=_n('view')
_rz(z,bKZ,'class',515,e,s,gg)
cs.push("pages/paper/index.wxml:text:183:57")
var oLZ=_n('text')
var xMZ=_oz(z,516,e,s,gg)
_(oLZ,xMZ)
cs.pop()
_(bKZ,oLZ)
cs.push("pages/paper/index.wxml:text:183:98")
var oNZ=_n('text')
_rz(z,oNZ,'class',517,e,s,gg)
var fOZ=_oz(z,518,e,s,gg)
_(oNZ,fOZ)
cs.pop()
_(bKZ,oNZ)
cs.pop()
_(o0Y,bKZ)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:184:12")
var cPZ=_n('view')
_rz(z,cPZ,'class',519,e,s,gg)
cs.push("pages/paper/index.wxml:text:184:34")
var hQZ=_n('text')
var oRZ=_oz(z,520,e,s,gg)
_(hQZ,oRZ)
cs.pop()
_(cPZ,hQZ)
cs.push("pages/paper/index.wxml:text:184:59")
var cSZ=_n('text')
_rz(z,cSZ,'class',521,e,s,gg)
var oTZ=_oz(z,522,e,s,gg)
_(cSZ,oTZ)
cs.pop()
_(cPZ,cSZ)
cs.pop()
_(x9Y,cPZ)
cs.push("pages/paper/index.wxml:view:185:12")
var lUZ=_n('view')
_rz(z,lUZ,'class',523,e,s,gg)
cs.push("pages/paper/index.wxml:text:185:34")
var aVZ=_n('text')
var tWZ=_oz(z,524,e,s,gg)
_(aVZ,tWZ)
cs.pop()
_(lUZ,aVZ)
cs.push("pages/paper/index.wxml:text:185:59")
var eXZ=_n('text')
_rz(z,eXZ,'class',525,e,s,gg)
var bYZ=_oz(z,526,e,s,gg)
_(eXZ,bYZ)
cs.pop()
_(lUZ,eXZ)
cs.pop()
_(x9Y,lUZ)
cs.push("pages/paper/index.wxml:view:186:12")
var oZZ=_n('view')
_rz(z,oZZ,'class',527,e,s,gg)
cs.push("pages/paper/index.wxml:text:186:34")
var x1Z=_n('text')
var o2Z=_oz(z,528,e,s,gg)
_(x1Z,o2Z)
cs.pop()
_(oZZ,x1Z)
cs.push("pages/paper/index.wxml:text:186:59")
var f3Z=_n('text')
_rz(z,f3Z,'class',529,e,s,gg)
var c4Z=_oz(z,530,e,s,gg)
_(f3Z,c4Z)
cs.pop()
_(oZZ,f3Z)
cs.pop()
_(x9Y,oZZ)
cs.push("pages/paper/index.wxml:view:187:12")
var h5Z=_n('view')
_rz(z,h5Z,'class',531,e,s,gg)
cs.push("pages/paper/index.wxml:text:187:34")
var o6Z=_n('text')
var c7Z=_oz(z,532,e,s,gg)
_(o6Z,c7Z)
cs.pop()
_(h5Z,o6Z)
cs.push("pages/paper/index.wxml:text:187:59")
var o8Z=_n('text')
_rz(z,o8Z,'class',533,e,s,gg)
var l9Z=_oz(z,534,e,s,gg)
_(o8Z,l9Z)
cs.pop()
_(h5Z,o8Z)
cs.pop()
_(x9Y,h5Z)
o0Y.wxXCkey=1
cs.pop()
_(x3X,x9Y)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:189:10")
var a0Z=_n('view')
_rz(z,a0Z,'class',535,e,s,gg)
var tA1=_oz(z,536,e,s,gg)
_(a0Z,tA1)
cs.pop()
_(cUX,a0Z)
x3X.wxXCkey=1
cs.pop()
}
else{cUX.wxVkey=2
cs.push("pages/paper/index.wxml:block:191:8")
cs.push("pages/paper/index.wxml:view:192:10")
var bC1=_n('view')
_rz(z,bC1,'class',537,e,s,gg)
cs.push("pages/paper/index.wxml:text:192:43")
var oD1=_n('text')
_rz(z,oD1,'class',538,e,s,gg)
var xE1=_oz(z,539,e,s,gg)
_(oD1,xE1)
cs.pop()
_(bC1,oD1)
cs.push("pages/paper/index.wxml:text:192:85")
var oF1=_n('text')
_rz(z,oF1,'class',540,e,s,gg)
var fG1=_oz(z,541,e,s,gg)
_(oF1,fG1)
cs.pop()
_(bC1,oF1)
cs.pop()
_(cUX,bC1)
cs.push("pages/paper/index.wxml:view:193:10")
var cH1=_n('view')
_rz(z,cH1,'class',542,e,s,gg)
cs.push("pages/paper/index.wxml:view:194:12")
var hI1=_mz(z,'view',['bindtap',543,'class',1,'data-v',2],[],e,s,gg)
var oJ1=_oz(z,546,e,s,gg)
_(hI1,oJ1)
cs.pop()
_(cH1,hI1)
cs.push("pages/paper/index.wxml:view:195:12")
var cK1=_mz(z,'view',['bindtap',547,'class',1,'data-v',2],[],e,s,gg)
var oL1=_oz(z,550,e,s,gg)
_(cK1,oL1)
cs.pop()
_(cH1,cK1)
cs.pop()
_(cUX,cH1)
var eB1=_v()
_(cUX,eB1)
if(_oz(z,551,e,s,gg)){eB1.wxVkey=1
cs.push("pages/paper/index.wxml:view:197:10")
cs.push("pages/paper/index.wxml:view:197:10")
var lM1=_n('view')
_rz(z,lM1,'class',552,e,s,gg)
cs.push("pages/paper/index.wxml:view:198:12")
var aN1=_n('view')
_rz(z,aN1,'class',553,e,s,gg)
cs.push("pages/paper/index.wxml:view:198:34")
var tO1=_n('view')
_rz(z,tO1,'class',554,e,s,gg)
cs.push("pages/paper/index.wxml:view:198:56")
var eP1=_n('view')
_rz(z,eP1,'class',555,e,s,gg)
cs.pop()
_(tO1,eP1)
cs.push("pages/paper/index.wxml:text:198:117")
var bQ1=_n('text')
var oR1=_oz(z,556,e,s,gg)
_(bQ1,oR1)
cs.pop()
_(tO1,bQ1)
cs.pop()
_(aN1,tO1)
cs.push("pages/paper/index.wxml:view:198:149")
var xS1=_mz(z,'view',['bindtap',557,'class',1],[],e,s,gg)
var oT1=_oz(z,559,e,s,gg)
_(xS1,oT1)
cs.pop()
_(aN1,xS1)
cs.pop()
_(lM1,aN1)
cs.push("pages/paper/index.wxml:view:199:12")
var fU1=_n('view')
_rz(z,fU1,'class',560,e,s,gg)
var cV1=_oz(z,561,e,s,gg)
_(fU1,cV1)
cs.pop()
_(lM1,fU1)
cs.pop()
_(eB1,lM1)
cs.pop()
}
else{eB1.wxVkey=2
cs.push("pages/paper/index.wxml:view:201:10")
cs.push("pages/paper/index.wxml:view:201:10")
var hW1=_n('view')
_rz(z,hW1,'class',562,e,s,gg)
var oX1=_oz(z,563,e,s,gg)
_(hW1,oX1)
cs.pop()
_(eB1,hW1)
cs.pop()
}
eB1.wxXCkey=1
cs.pop()
}
cUX.wxXCkey=1
cs.pop()
_(eJL,oTX)
var fQX=_v()
_(eJL,fQX)
if(_oz(z,564,e,s,gg)){fQX.wxVkey=1
cs.push("pages/paper/index.wxml:block:204:6")
cs.push("pages/paper/index.wxml:view:205:8")
var oZ1=_n('view')
_rz(z,oZ1,'class',565,e,s,gg)
cs.push("pages/paper/index.wxml:view:206:10")
var l11=_n('view')
_rz(z,l11,'class',566,e,s,gg)
var a21=_oz(z,567,e,s,gg)
_(l11,a21)
cs.pop()
_(oZ1,l11)
var t31=_v()
_(oZ1,t31)
cs.push("pages/paper/index.wxml:view:207:10")
var e41=function(o61,b51,x71,gg){
cs.push("pages/paper/index.wxml:view:207:10")
var f91=_mz(z,'view',['bindtap',570,'class',1,'data-v',2],[],o61,b51,gg)
cs.push("pages/paper/index.wxml:view:208:12")
var c01=_n('view')
_rz(z,c01,'class',573,o61,b51,gg)
var hA2=_oz(z,574,o61,b51,gg)
_(c01,hA2)
cs.pop()
_(f91,c01)
cs.push("pages/paper/index.wxml:view:209:12")
var oB2=_n('view')
_rz(z,oB2,'class',575,o61,b51,gg)
cs.push("pages/paper/index.wxml:view:209:31")
var cC2=_n('view')
_rz(z,cC2,'class',576,o61,b51,gg)
var oD2=_oz(z,577,o61,b51,gg)
_(cC2,oD2)
cs.pop()
_(oB2,cC2)
cs.push("pages/paper/index.wxml:view:209:75")
var lE2=_n('view')
_rz(z,lE2,'class',578,o61,b51,gg)
var aF2=_oz(z,579,o61,b51,gg)
_(lE2,aF2)
cs.pop()
_(oB2,lE2)
cs.pop()
_(f91,oB2)
cs.push("pages/paper/index.wxml:view:210:12")
var tG2=_n('view')
_rz(z,tG2,'class',580,o61,b51,gg)
var eH2=_v()
_(tG2,eH2)
if(_oz(z,581,o61,b51,gg)){eH2.wxVkey=1
cs.push("pages/paper/index.wxml:view:210:77")
cs.push("pages/paper/index.wxml:view:210:77")
var bI2=_n('view')
_rz(z,bI2,'class',582,o61,b51,gg)
cs.pop()
_(eH2,bI2)
cs.pop()
}
eH2.wxXCkey=1
cs.pop()
_(f91,tG2)
cs.pop()
_(x71,f91)
return x71
}
t31.wxXCkey=2
_2z(z,568,e41,e,s,gg,t31,'item','index','key')
cs.pop()
cs.pop()
_(fQX,oZ1)
var cY1=_v()
_(fQX,cY1)
if(_oz(z,583,e,s,gg)){cY1.wxVkey=1
cs.push("pages/paper/index.wxml:view:213:8")
cs.push("pages/paper/index.wxml:view:213:8")
var oJ2=_n('view')
_rz(z,oJ2,'class',584,e,s,gg)
cs.push("pages/paper/index.wxml:view:214:10")
var xK2=_n('view')
_rz(z,xK2,'class',585,e,s,gg)
cs.push("pages/paper/index.wxml:view:214:32")
var oL2=_n('view')
_rz(z,oL2,'class',586,e,s,gg)
var fM2=_oz(z,587,e,s,gg)
_(oL2,fM2)
cs.pop()
_(xK2,oL2)
cs.push("pages/paper/index.wxml:text:214:74")
var cN2=_n('text')
_rz(z,cN2,'class',588,e,s,gg)
var hO2=_oz(z,589,e,s,gg)
_(cN2,hO2)
cs.pop()
_(xK2,cN2)
cs.pop()
_(oJ2,xK2)
cs.push("pages/paper/index.wxml:view:215:10")
var oP2=_n('view')
_rz(z,oP2,'class',590,e,s,gg)
var cQ2=_v()
_(oP2,cQ2)
cs.push("pages/paper/index.wxml:view:215:38")
var oR2=function(aT2,lS2,tU2,gg){
cs.push("pages/paper/index.wxml:view:215:38")
var bW2=_mz(z,'view',['bindtap',593,'class',1,'data-v',2],[],aT2,lS2,gg)
var oX2=_oz(z,596,aT2,lS2,gg)
_(bW2,oX2)
cs.pop()
_(tU2,bW2)
return tU2
}
cQ2.wxXCkey=2
_2z(z,591,oR2,e,s,gg,cQ2,'item','index','*this')
cs.pop()
cs.pop()
_(oJ2,oP2)
cs.push("pages/paper/index.wxml:view:216:10")
var xY2=_n('view')
_rz(z,xY2,'class',597,e,s,gg)
var oZ2=_v()
_(xY2,oZ2)
cs.push("pages/paper/index.wxml:view:217:12")
var f12=function(h32,c22,o42,gg){
cs.push("pages/paper/index.wxml:view:217:12")
var o62=_n('view')
_rz(z,o62,'class',600,h32,c22,gg)
cs.push("pages/paper/index.wxml:view:218:14")
var l72=_n('view')
var a82=_oz(z,601,h32,c22,gg)
_(l72,a82)
cs.pop()
_(o62,l72)
cs.push("pages/paper/index.wxml:view:219:14")
var t92=_n('view')
_rz(z,t92,'class',602,h32,c22,gg)
cs.push("pages/paper/index.wxml:input:219:40")
var e02=_mz(z,'input',['ariaLabel',603,'bindinput',1,'class',2,'data-v',3,'maxlength',4,'type',5,'value',6],[],h32,c22,gg)
cs.pop()
_(t92,e02)
cs.push("pages/paper/index.wxml:text:219:196")
var bA3=_n('text')
var oB3=_oz(z,610,h32,c22,gg)
_(bA3,oB3)
cs.pop()
_(t92,bA3)
cs.pop()
_(o62,t92)
cs.pop()
_(o42,o62)
return o42
}
_wp('pages/paper/index.wxml:view:217:12: wx:key="0" does not look like a valid key name.')
oZ2.wxXCkey=2
_2z(z,598,f12,e,s,gg,oZ2,'item','index','0')
cs.pop()
cs.pop()
_(oJ2,xY2)
cs.push("pages/paper/index.wxml:view:222:10")
var xC3=_n('view')
_rz(z,xC3,'class',611,e,s,gg)
var oD3=_oz(z,612,e,s,gg)
_(xC3,oD3)
cs.pop()
_(oJ2,xC3)
cs.push("pages/paper/index.wxml:view:223:10")
var fE3=_n('view')
_rz(z,fE3,'class',613,e,s,gg)
var cF3=_oz(z,614,e,s,gg)
_(fE3,cF3)
cs.pop()
_(oJ2,fE3)
cs.pop()
_(cY1,oJ2)
cs.pop()
}
else{cY1.wxVkey=2
cs.push("pages/paper/index.wxml:view:225:8")
cs.push("pages/paper/index.wxml:view:225:8")
var hG3=_n('view')
_rz(z,hG3,'class',615,e,s,gg)
cs.push("pages/paper/index.wxml:view:226:10")
var oH3=_n('view')
_rz(z,oH3,'class',616,e,s,gg)
cs.push("pages/paper/index.wxml:view:226:32")
var cI3=_n('view')
_rz(z,cI3,'class',617,e,s,gg)
var oJ3=_oz(z,618,e,s,gg)
_(cI3,oJ3)
cs.pop()
_(oH3,cI3)
cs.push("pages/paper/index.wxml:text:226:74")
var lK3=_n('text')
_rz(z,lK3,'class',619,e,s,gg)
var aL3=_oz(z,620,e,s,gg)
_(lK3,aL3)
cs.pop()
_(oH3,lK3)
cs.pop()
_(hG3,oH3)
cs.push("pages/paper/index.wxml:view:227:10")
var tM3=_n('view')
_rz(z,tM3,'class',621,e,s,gg)
var eN3=_v()
_(tM3,eN3)
cs.push("pages/paper/index.wxml:view:227:38")
var bO3=function(xQ3,oP3,oR3,gg){
cs.push("pages/paper/index.wxml:view:227:38")
var cT3=_mz(z,'view',['bindtap',624,'class',1,'data-v',2],[],xQ3,oP3,gg)
var hU3=_oz(z,627,xQ3,oP3,gg)
_(cT3,hU3)
cs.pop()
_(oR3,cT3)
return oR3
}
_wp('pages/paper/index.wxml:view:227:38: wx:key="0" does not look like a valid key name.')
eN3.wxXCkey=2
_2z(z,622,bO3,e,s,gg,eN3,'item','index','0')
cs.pop()
cs.pop()
_(hG3,tM3)
cs.push("pages/paper/index.wxml:view:228:10")
var oV3=_n('view')
_rz(z,oV3,'class',628,e,s,gg)
var cW3=_oz(z,629,e,s,gg)
_(oV3,cW3)
cs.pop()
_(hG3,oV3)
cs.pop()
_(cY1,hG3)
cs.pop()
}
cY1.wxXCkey=1
cs.pop()
}
var cRX=_v()
_(eJL,cRX)
if(_oz(z,630,e,s,gg)){cRX.wxVkey=1
cs.push("pages/paper/index.wxml:view:231:6")
cs.push("pages/paper/index.wxml:view:231:6")
var oX3=_n('view')
_rz(z,oX3,'class',631,e,s,gg)
cs.push("pages/paper/index.wxml:view:232:8")
var aZ3=_n('view')
_rz(z,aZ3,'class',632,e,s,gg)
var t13=_oz(z,633,e,s,gg)
_(aZ3,t13)
cs.push("pages/paper/index.wxml:text:232:40")
var e23=_n('text')
_rz(z,e23,'class',634,e,s,gg)
var b33=_oz(z,635,e,s,gg)
_(e23,b33)
cs.pop()
_(aZ3,e23)
cs.pop()
_(oX3,aZ3)
var lY3=_v()
_(oX3,lY3)
if(_oz(z,636,e,s,gg)){lY3.wxVkey=1
cs.push("pages/paper/index.wxml:view:233:8")
cs.push("pages/paper/index.wxml:view:233:8")
var o43=_n('view')
_rz(z,o43,'class',637,e,s,gg)
var x53=_oz(z,638,e,s,gg)
_(o43,x53)
cs.pop()
_(lY3,o43)
cs.pop()
}
var o63=_v()
_(oX3,o63)
cs.push("pages/paper/index.wxml:view:234:8")
var f73=function(h93,c83,o03,gg){
cs.push("pages/paper/index.wxml:view:234:8")
var oB4=_n('view')
_rz(z,oB4,'class',641,h93,c83,gg)
cs.push("pages/paper/index.wxml:view:235:10")
var tE4=_n('view')
_rz(z,tE4,'class',642,h93,c83,gg)
cs.push("pages/paper/index.wxml:view:235:32")
var eF4=_n('view')
_rz(z,eF4,'class',643,h93,c83,gg)
cs.push("pages/paper/index.wxml:text:235:54")
var bG4=_n('text')
_rz(z,bG4,'class',644,h93,c83,gg)
var oH4=_oz(z,645,h93,c83,gg)
_(bG4,oH4)
cs.pop()
_(eF4,bG4)
cs.push("pages/paper/index.wxml:text:235:99")
var xI4=_n('text')
_rz(z,xI4,'class',646,h93,c83,gg)
var oJ4=_oz(z,647,h93,c83,gg)
_(xI4,oJ4)
cs.pop()
_(eF4,xI4)
cs.pop()
_(tE4,eF4)
cs.push("pages/paper/index.wxml:text:235:151")
var fK4=_n('text')
_rz(z,fK4,'class',648,h93,c83,gg)
var cL4=_oz(z,649,h93,c83,gg)
_(fK4,cL4)
cs.pop()
_(tE4,fK4)
cs.pop()
_(oB4,tE4)
cs.push("pages/paper/index.wxml:view:236:10")
var hM4=_n('view')
_rz(z,hM4,'class',650,h93,c83,gg)
cs.push("pages/paper/index.wxml:text:236:32")
var oN4=_n('text')
_rz(z,oN4,'class',651,h93,c83,gg)
var cO4=_oz(z,652,h93,c83,gg)
_(oN4,cO4)
cs.pop()
_(hM4,oN4)
cs.push("pages/paper/index.wxml:text:236:112")
var oP4=_n('text')
_rz(z,oP4,'class',653,h93,c83,gg)
var lQ4=_oz(z,654,h93,c83,gg)
_(oP4,lQ4)
cs.pop()
_(hM4,oP4)
cs.pop()
_(oB4,hM4)
var lC4=_v()
_(oB4,lC4)
if(_oz(z,655,h93,c83,gg)){lC4.wxVkey=1
cs.push("pages/paper/index.wxml:view:237:10")
cs.push("pages/paper/index.wxml:view:237:10")
var aR4=_n('view')
_rz(z,aR4,'class',656,h93,c83,gg)
cs.push("pages/paper/index.wxml:view:238:12")
var tS4=_n('view')
_rz(z,tS4,'class',657,h93,c83,gg)
var eT4=_oz(z,658,h93,c83,gg)
_(tS4,eT4)
cs.push("pages/paper/index.wxml:view:238:43")
var bU4=_n('view')
_rz(z,bU4,'class',659,h93,c83,gg)
var oV4=_oz(z,660,h93,c83,gg)
_(bU4,oV4)
cs.pop()
_(tS4,bU4)
cs.pop()
_(aR4,tS4)
cs.push("pages/paper/index.wxml:view:239:12")
var xW4=_n('view')
_rz(z,xW4,'class',661,h93,c83,gg)
var oX4=_oz(z,662,h93,c83,gg)
_(xW4,oX4)
cs.push("pages/paper/index.wxml:view:239:40")
var fY4=_n('view')
_rz(z,fY4,'class',663,h93,c83,gg)
var cZ4=_oz(z,664,h93,c83,gg)
_(fY4,cZ4)
cs.pop()
_(xW4,fY4)
cs.pop()
_(aR4,xW4)
cs.push("pages/paper/index.wxml:view:240:12")
var h14=_n('view')
_rz(z,h14,'class',665,h93,c83,gg)
var o24=_oz(z,666,h93,c83,gg)
_(h14,o24)
cs.push("pages/paper/index.wxml:view:240:46")
var c34=_n('view')
_rz(z,c34,'class',667,h93,c83,gg)
var o44=_oz(z,668,h93,c83,gg)
_(c34,o44)
cs.pop()
_(h14,c34)
cs.pop()
_(aR4,h14)
cs.pop()
_(lC4,aR4)
cs.pop()
}
var aD4=_v()
_(oB4,aD4)
if(_oz(z,669,h93,c83,gg)){aD4.wxVkey=1
cs.push("pages/paper/index.wxml:view:242:10")
cs.push("pages/paper/index.wxml:view:242:10")
var l54=_n('view')
_rz(z,l54,'class',670,h93,c83,gg)
var a64=_oz(z,671,h93,c83,gg)
_(l54,a64)
cs.pop()
_(aD4,l54)
cs.pop()
}
lC4.wxXCkey=1
aD4.wxXCkey=1
cs.pop()
_(o03,oB4)
return o03
}
o63.wxXCkey=2
_2z(z,639,f73,e,s,gg,o63,'item','index','symbol')
cs.pop()
lY3.wxXCkey=1
cs.pop()
_(cRX,oX3)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:245:6")
var t74=_n('view')
_rz(z,t74,'class',672,e,s,gg)
cs.push("pages/paper/index.wxml:view:246:8")
var b94=_n('view')
_rz(z,b94,'class',673,e,s,gg)
var o04=_oz(z,674,e,s,gg)
_(b94,o04)
cs.pop()
_(t74,b94)
cs.push("pages/paper/index.wxml:view:247:8")
var xA5=_n('view')
_rz(z,xA5,'class',675,e,s,gg)
var oB5=_oz(z,676,e,s,gg)
_(xA5,oB5)
cs.pop()
_(t74,xA5)
var e84=_v()
_(t74,e84)
if(_oz(z,677,e,s,gg)){e84.wxVkey=1
cs.push("pages/paper/index.wxml:view:248:8")
cs.push("pages/paper/index.wxml:view:248:8")
var fC5=_n('view')
_rz(z,fC5,'class',678,e,s,gg)
var cD5=_oz(z,679,e,s,gg)
_(fC5,cD5)
cs.pop()
_(e84,fC5)
cs.pop()
}
else{e84.wxVkey=2
cs.push("pages/paper/index.wxml:view:249:8")
cs.push("pages/paper/index.wxml:view:249:8")
var hE5=_n('view')
_rz(z,hE5,'class',680,e,s,gg)
var oF5=_oz(z,681,e,s,gg)
_(hE5,oF5)
cs.pop()
_(e84,hE5)
cs.pop()
}
e84.wxXCkey=1
cs.pop()
_(eJL,t74)
var hSX=_v()
_(eJL,hSX)
if(_oz(z,682,e,s,gg)){hSX.wxVkey=1
cs.push("pages/paper/index.wxml:view:251:6")
cs.push("pages/paper/index.wxml:view:251:6")
var cG5=_n('view')
_rz(z,cG5,'class',683,e,s,gg)
cs.push("pages/paper/index.wxml:view:252:8")
var oH5=_n('view')
_rz(z,oH5,'class',684,e,s,gg)
var lI5=_oz(z,685,e,s,gg)
_(oH5,lI5)
cs.push("pages/paper/index.wxml:text:252:40")
var aJ5=_n('text')
_rz(z,aJ5,'class',686,e,s,gg)
var tK5=_oz(z,687,e,s,gg)
_(aJ5,tK5)
cs.pop()
_(oH5,aJ5)
cs.pop()
_(cG5,oH5)
var eL5=_v()
_(cG5,eL5)
cs.push("pages/paper/index.wxml:view:253:8")
var bM5=function(xO5,oN5,oP5,gg){
cs.push("pages/paper/index.wxml:view:253:8")
var cR5=_n('view')
_rz(z,cR5,'class',690,xO5,oN5,gg)
cs.push("pages/paper/index.wxml:view:254:10")
var hS5=_n('view')
_rz(z,hS5,'class',691,xO5,oN5,gg)
cs.push("pages/paper/index.wxml:view:254:32")
var oT5=_n('view')
_rz(z,oT5,'class',692,xO5,oN5,gg)
var cU5=_oz(z,693,xO5,oN5,gg)
_(oT5,cU5)
cs.pop()
_(hS5,oT5)
cs.push("pages/paper/index.wxml:view:254:76")
var oV5=_n('view')
_rz(z,oV5,'class',694,xO5,oN5,gg)
var lW5=_oz(z,695,xO5,oN5,gg)
_(oV5,lW5)
cs.pop()
_(hS5,oV5)
cs.pop()
_(cR5,hS5)
cs.push("pages/paper/index.wxml:view:255:10")
var aX5=_n('view')
_rz(z,aX5,'class',696,xO5,oN5,gg)
var tY5=_oz(z,697,xO5,oN5,gg)
_(aX5,tY5)
cs.pop()
_(cR5,aX5)
cs.push("pages/paper/index.wxml:view:256:10")
var eZ5=_n('view')
_rz(z,eZ5,'class',698,xO5,oN5,gg)
var b15=_oz(z,699,xO5,oN5,gg)
_(eZ5,b15)
cs.pop()
_(cR5,eZ5)
var o25=_v()
_(cR5,o25)
cs.push("pages/paper/index.wxml:view:257:10")
var x35=function(f55,o45,c65,gg){
cs.push("pages/paper/index.wxml:view:257:10")
var o85=_n('view')
_rz(z,o85,'class',703,f55,o45,gg)
var c95=_oz(z,704,f55,o45,gg)
_(o85,c95)
cs.pop()
_(c65,o85)
return c65
}
o25.wxXCkey=2
_2z(z,701,x35,xO5,oN5,gg,o25,'note','index','*this')
cs.pop()
cs.pop()
_(oP5,cR5)
return oP5
}
eL5.wxXCkey=2
_2z(z,688,bM5,e,s,gg,eL5,'item','index','key')
cs.pop()
cs.pop()
_(hSX,cG5)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:260:6")
var o05=_n('view')
_rz(z,o05,'class',705,e,s,gg)
var lA6=_v()
_(o05,lA6)
if(_oz(z,706,e,s,gg)){lA6.wxVkey=1
cs.push("pages/paper/index.wxml:view:261:8")
cs.push("pages/paper/index.wxml:view:261:8")
var aB6=_mz(z,'view',['bindtap',707,'class',1],[],e,s,gg)
var tC6=_oz(z,709,e,s,gg)
_(aB6,tC6)
cs.pop()
_(lA6,aB6)
cs.pop()
}
else{lA6.wxVkey=2
cs.push("pages/paper/index.wxml:view:262:8")
cs.push("pages/paper/index.wxml:view:262:8")
var eD6=_mz(z,'view',['bindtap',710,'class',1],[],e,s,gg)
var bE6=_oz(z,712,e,s,gg)
_(eD6,bE6)
cs.pop()
_(lA6,eD6)
cs.pop()
}
lA6.wxXCkey=1
cs.pop()
_(eJL,o05)
fQX.wxXCkey=1
cRX.wxXCkey=1
hSX.wxXCkey=1
cs.pop()
}
else if(_oz(z,713,e,s,gg)){eJL.wxVkey=7
cs.push("pages/paper/index.wxml:block:265:4")
cs.push("pages/paper/index.wxml:view:266:6")
var oF6=_n('view')
_rz(z,oF6,'class',714,e,s,gg)
cs.push("pages/paper/index.wxml:view:267:8")
var xG6=_n('view')
_rz(z,xG6,'class',715,e,s,gg)
cs.push("pages/paper/index.wxml:view:267:30")
var oH6=_n('view')
_rz(z,oH6,'class',716,e,s,gg)
var fI6=_oz(z,717,e,s,gg)
_(oH6,fI6)
cs.pop()
_(xG6,oH6)
cs.push("pages/paper/index.wxml:view:267:72")
var cJ6=_n('view')
_rz(z,cJ6,'class',718,e,s,gg)
var hK6=_oz(z,719,e,s,gg)
_(cJ6,hK6)
cs.pop()
_(xG6,cJ6)
cs.pop()
_(oF6,xG6)
cs.push("pages/paper/index.wxml:view:268:8")
var oL6=_n('view')
_rz(z,oL6,'class',720,e,s,gg)
cs.push("pages/paper/index.wxml:view:268:36")
var cM6=_mz(z,'view',['bindtap',721,'class',1,'data-v',2],[],e,s,gg)
var oN6=_oz(z,724,e,s,gg)
_(cM6,oN6)
cs.pop()
_(oL6,cM6)
cs.push("pages/paper/index.wxml:view:268:132")
var lO6=_mz(z,'view',['bindtap',725,'class',1,'data-v',2],[],e,s,gg)
var aP6=_oz(z,728,e,s,gg)
_(lO6,aP6)
cs.pop()
_(oL6,lO6)
cs.pop()
_(oF6,oL6)
cs.push("pages/paper/index.wxml:view:269:8")
var tQ6=_n('view')
_rz(z,tQ6,'class',729,e,s,gg)
var eR6=_oz(z,730,e,s,gg)
_(tQ6,eR6)
cs.pop()
_(oF6,tQ6)
cs.pop()
_(eJL,oF6)
cs.push("pages/paper/index.wxml:view:271:6")
var bS6=_n('view')
_rz(z,bS6,'class',731,e,s,gg)
cs.push("pages/paper/index.wxml:view:272:8")
var oT6=_n('view')
_rz(z,oT6,'class',732,e,s,gg)
var xU6=_oz(z,733,e,s,gg)
_(oT6,xU6)
cs.pop()
_(bS6,oT6)
var oV6=_v()
_(bS6,oV6)
cs.push("pages/paper/index.wxml:view:273:8")
var fW6=function(hY6,cX6,oZ6,gg){
cs.push("pages/paper/index.wxml:view:273:8")
var o26=_mz(z,'view',['bindtap',736,'class',1,'data-v',2],[],hY6,cX6,gg)
cs.push("pages/paper/index.wxml:view:274:10")
var l36=_n('view')
_rz(z,l36,'class',739,hY6,cX6,gg)
var a46=_oz(z,740,hY6,cX6,gg)
_(l36,a46)
cs.pop()
_(o26,l36)
cs.push("pages/paper/index.wxml:view:275:10")
var t56=_n('view')
_rz(z,t56,'class',741,hY6,cX6,gg)
cs.push("pages/paper/index.wxml:view:275:29")
var e66=_n('view')
_rz(z,e66,'class',742,hY6,cX6,gg)
var b76=_oz(z,743,hY6,cX6,gg)
_(e66,b76)
cs.pop()
_(t56,e66)
cs.push("pages/paper/index.wxml:view:275:73")
var o86=_n('view')
_rz(z,o86,'class',744,hY6,cX6,gg)
var x96=_oz(z,745,hY6,cX6,gg)
_(o86,x96)
cs.pop()
_(t56,o86)
cs.pop()
_(o26,t56)
cs.push("pages/paper/index.wxml:view:276:10")
var o06=_n('view')
_rz(z,o06,'class',746,hY6,cX6,gg)
var fA7=_v()
_(o06,fA7)
if(_oz(z,747,hY6,cX6,gg)){fA7.wxVkey=1
cs.push("pages/paper/index.wxml:view:276:71")
cs.push("pages/paper/index.wxml:view:276:71")
var cB7=_n('view')
_rz(z,cB7,'class',748,hY6,cX6,gg)
cs.pop()
_(fA7,cB7)
cs.pop()
}
fA7.wxXCkey=1
cs.pop()
_(o26,o06)
cs.pop()
_(oZ6,o26)
return oZ6
}
oV6.wxXCkey=2
_2z(z,734,fW6,e,s,gg,oV6,'item','index','key')
cs.pop()
cs.pop()
_(eJL,bS6)
cs.push("pages/paper/index.wxml:view:279:6")
var hC7=_n('view')
_rz(z,hC7,'class',749,e,s,gg)
cs.push("pages/paper/index.wxml:view:280:8")
var oD7=_n('view')
_rz(z,oD7,'class',750,e,s,gg)
var cE7=_oz(z,751,e,s,gg)
_(oD7,cE7)
cs.pop()
_(hC7,oD7)
cs.push("pages/paper/index.wxml:view:281:8")
var oF7=_n('view')
_rz(z,oF7,'class',752,e,s,gg)
var lG7=_oz(z,753,e,s,gg)
_(oF7,lG7)
cs.pop()
_(hC7,oF7)
cs.push("pages/paper/index.wxml:view:282:8")
var aH7=_n('view')
_rz(z,aH7,'class',754,e,s,gg)
var tI7=_oz(z,755,e,s,gg)
_(aH7,tI7)
cs.pop()
_(hC7,aH7)
cs.push("pages/paper/index.wxml:view:283:8")
var eJ7=_mz(z,'view',['bindtap',756,'class',1],[],e,s,gg)
cs.push("pages/paper/index.wxml:text:283:61")
var bK7=_n('text')
_rz(z,bK7,'class',758,e,s,gg)
var oL7=_oz(z,759,e,s,gg)
_(bK7,oL7)
cs.pop()
_(eJ7,bK7)
cs.push("pages/paper/index.wxml:text:283:103")
var xM7=_n('text')
_rz(z,xM7,'class',760,e,s,gg)
var oN7=_oz(z,761,e,s,gg)
_(xM7,oN7)
cs.pop()
_(eJ7,xM7)
cs.pop()
_(hC7,eJ7)
cs.pop()
_(eJL,hC7)
cs.push("pages/paper/index.wxml:view:285:6")
var fO7=_n('view')
_rz(z,fO7,'class',762,e,s,gg)
cs.push("pages/paper/index.wxml:view:285:35")
var cP7=_mz(z,'view',['bindtap',763,'class',1],[],e,s,gg)
var hQ7=_oz(z,765,e,s,gg)
_(cP7,hQ7)
cs.pop()
_(fO7,cP7)
cs.pop()
_(eJL,fO7)
cs.pop()
}
else if(_oz(z,766,e,s,gg)){eJL.wxVkey=8
cs.push("pages/paper/index.wxml:block:287:4")
cs.push("pages/paper/index.wxml:view:288:6")
var lU7=_n('view')
_rz(z,lU7,'class',767,e,s,gg)
cs.push("pages/paper/index.wxml:view:289:8")
var tW7=_n('view')
_rz(z,tW7,'class',768,e,s,gg)
cs.push("pages/paper/index.wxml:view:289:30")
var eX7=_n('view')
_rz(z,eX7,'class',769,e,s,gg)
var bY7=_oz(z,770,e,s,gg)
_(eX7,bY7)
cs.pop()
_(tW7,eX7)
cs.push("pages/paper/index.wxml:view:289:77")
var oZ7=_n('view')
_rz(z,oZ7,'class',771,e,s,gg)
var x17=_oz(z,772,e,s,gg)
_(oZ7,x17)
cs.pop()
_(tW7,oZ7)
cs.pop()
_(lU7,tW7)
var aV7=_v()
_(lU7,aV7)
if(_oz(z,773,e,s,gg)){aV7.wxVkey=1
cs.push("pages/paper/index.wxml:view:290:8")
cs.push("pages/paper/index.wxml:view:290:8")
var o27=_n('view')
_rz(z,o27,'class',774,e,s,gg)
var f37=_oz(z,775,e,s,gg)
_(o27,f37)
cs.pop()
_(aV7,o27)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:291:8")
var c47=_n('view')
_rz(z,c47,'class',776,e,s,gg)
cs.push("pages/paper/index.wxml:view:292:10")
var h57=_n('view')
_rz(z,h57,'class',777,e,s,gg)
cs.push("pages/paper/index.wxml:view:292:29")
var o67=_n('view')
_rz(z,o67,'class',778,e,s,gg)
var c77=_oz(z,779,e,s,gg)
_(o67,c77)
cs.pop()
_(h57,o67)
cs.push("pages/paper/index.wxml:view:292:71")
var o87=_n('view')
_rz(z,o87,'class',780,e,s,gg)
var l97=_oz(z,781,e,s,gg)
_(o87,l97)
cs.pop()
_(h57,o87)
cs.pop()
_(c47,h57)
cs.push("pages/paper/index.wxml:view:293:10")
var a07=_n('view')
_rz(z,a07,'class',782,e,s,gg)
var tA8=_oz(z,783,e,s,gg)
_(a07,tA8)
cs.pop()
_(c47,a07)
cs.push("pages/paper/index.wxml:view:294:10")
var eB8=_n('view')
_rz(z,eB8,'class',784,e,s,gg)
cs.push("pages/paper/index.wxml:view:294:35")
var bC8=_n('view')
_rz(z,bC8,'class',785,e,s,gg)
var oD8=_oz(z,786,e,s,gg)
_(bC8,oD8)
cs.pop()
_(eB8,bC8)
cs.push("pages/paper/index.wxml:view:294:77")
var xE8=_n('view')
_rz(z,xE8,'class',787,e,s,gg)
var oF8=_oz(z,788,e,s,gg)
_(xE8,oF8)
cs.pop()
_(eB8,xE8)
cs.pop()
_(c47,eB8)
cs.pop()
_(lU7,c47)
cs.push("pages/paper/index.wxml:view:296:8")
var fG8=_n('view')
_rz(z,fG8,'class',789,e,s,gg)
cs.push("pages/paper/index.wxml:text:296:42")
var cH8=_n('text')
var hI8=_oz(z,790,e,s,gg)
_(cH8,hI8)
cs.pop()
_(fG8,cH8)
cs.push("pages/paper/index.wxml:text:296:81")
var oJ8=_n('text')
var cK8=_oz(z,791,e,s,gg)
_(oJ8,cK8)
cs.pop()
_(fG8,oJ8)
cs.pop()
_(lU7,fG8)
aV7.wxXCkey=1
cs.pop()
_(eJL,lU7)
var oR7=_v()
_(eJL,oR7)
if(_oz(z,792,e,s,gg)){oR7.wxVkey=1
cs.push("pages/paper/index.wxml:view:298:6")
cs.push("pages/paper/index.wxml:view:298:6")
var oL8=_n('view')
_rz(z,oL8,'class',793,e,s,gg)
cs.push("pages/paper/index.wxml:view:299:8")
var lM8=_n('view')
_rz(z,lM8,'class',794,e,s,gg)
var aN8=_oz(z,795,e,s,gg)
_(lM8,aN8)
cs.push("pages/paper/index.wxml:view:299:46")
var tO8=_n('view')
_rz(z,tO8,'class',796,e,s,gg)
var eP8=_oz(z,797,e,s,gg)
_(tO8,eP8)
cs.pop()
_(lM8,tO8)
cs.pop()
_(oL8,lM8)
var bQ8=_v()
_(oL8,bQ8)
cs.push("pages/paper/index.wxml:view:300:8")
var oR8=function(oT8,xS8,fU8,gg){
cs.push("pages/paper/index.wxml:view:300:8")
var hW8=_n('view')
_rz(z,hW8,'class',800,oT8,xS8,gg)
cs.push("pages/paper/index.wxml:view:301:10")
var oX8=_n('view')
_rz(z,oX8,'class',801,oT8,xS8,gg)
cs.push("pages/paper/index.wxml:view:301:32")
var cY8=_n('view')
_rz(z,cY8,'class',802,oT8,xS8,gg)
cs.push("pages/paper/index.wxml:text:301:54")
var oZ8=_n('text')
_rz(z,oZ8,'class',803,oT8,xS8,gg)
var l18=_oz(z,804,oT8,xS8,gg)
_(oZ8,l18)
cs.pop()
_(cY8,oZ8)
cs.push("pages/paper/index.wxml:text:301:108")
var a28=_n('text')
_rz(z,a28,'class',805,oT8,xS8,gg)
var t38=_oz(z,806,oT8,xS8,gg)
_(a28,t38)
cs.pop()
_(cY8,a28)
cs.pop()
_(oX8,cY8)
cs.push("pages/paper/index.wxml:view:301:160")
var e48=_n('view')
_rz(z,e48,'class',807,oT8,xS8,gg)
var b58=_oz(z,808,oT8,xS8,gg)
_(e48,b58)
cs.pop()
_(oX8,e48)
cs.pop()
_(hW8,oX8)
cs.push("pages/paper/index.wxml:view:302:10")
var o68=_n('view')
_rz(z,o68,'class',809,oT8,xS8,gg)
cs.push("pages/paper/index.wxml:text:302:46")
var x78=_n('text')
var o88=_oz(z,810,oT8,xS8,gg)
_(x78,o88)
cs.pop()
_(o68,x78)
cs.push("pages/paper/index.wxml:text:302:97")
var f98=_n('text')
var c08=_oz(z,811,oT8,xS8,gg)
_(f98,c08)
cs.pop()
_(o68,f98)
cs.pop()
_(hW8,o68)
cs.push("pages/paper/index.wxml:view:303:10")
var hA9=_n('view')
_rz(z,hA9,'class',812,oT8,xS8,gg)
var oB9=_oz(z,813,oT8,xS8,gg)
_(hA9,oB9)
cs.pop()
_(hW8,hA9)
cs.pop()
_(fU8,hW8)
return fU8
}
bQ8.wxXCkey=2
_2z(z,798,oR8,e,s,gg,bQ8,'item','index','symbol')
cs.pop()
cs.pop()
_(oR7,oL8)
cs.pop()
}
var cS7=_v()
_(eJL,cS7)
if(_oz(z,814,e,s,gg)){cS7.wxVkey=1
cs.push("pages/paper/index.wxml:view:306:6")
cs.push("pages/paper/index.wxml:view:306:6")
var cC9=_n('view')
_rz(z,cC9,'class',815,e,s,gg)
cs.push("pages/paper/index.wxml:view:307:8")
var oD9=_n('view')
_rz(z,oD9,'class',816,e,s,gg)
var lE9=_oz(z,817,e,s,gg)
_(oD9,lE9)
cs.pop()
_(cC9,oD9)
var aF9=_v()
_(cC9,aF9)
cs.push("pages/paper/index.wxml:view:308:8")
var tG9=function(bI9,eH9,oJ9,gg){
cs.push("pages/paper/index.wxml:view:308:8")
var oL9=_n('view')
_rz(z,oL9,'class',820,bI9,eH9,gg)
cs.push("pages/paper/index.wxml:text:308:80")
var fM9=_n('text')
_rz(z,fM9,'class',821,bI9,eH9,gg)
var cN9=_oz(z,822,bI9,eH9,gg)
_(fM9,cN9)
cs.pop()
_(oL9,fM9)
cs.push("pages/paper/index.wxml:text:308:121")
var hO9=_n('text')
_rz(z,hO9,'class',823,bI9,eH9,gg)
var oP9=_oz(z,824,bI9,eH9,gg)
_(hO9,oP9)
cs.pop()
_(oL9,hO9)
cs.push("pages/paper/index.wxml:text:308:173")
var cQ9=_n('text')
_rz(z,cQ9,'class',825,bI9,eH9,gg)
var oR9=_oz(z,826,bI9,eH9,gg)
_(cQ9,oR9)
cs.pop()
_(oL9,cQ9)
cs.pop()
_(oJ9,oL9)
return oJ9
}
aF9.wxXCkey=2
_2z(z,818,tG9,e,s,gg,aF9,'item','index','symbol')
cs.pop()
cs.push("pages/paper/index.wxml:view:309:8")
var lS9=_n('view')
_rz(z,lS9,'class',827,e,s,gg)
var aT9=_oz(z,828,e,s,gg)
_(lS9,aT9)
cs.pop()
_(cC9,lS9)
cs.pop()
_(cS7,cC9)
cs.pop()
}
var oT7=_v()
_(eJL,oT7)
if(_oz(z,829,e,s,gg)){oT7.wxVkey=1
cs.push("pages/paper/index.wxml:view:311:6")
cs.push("pages/paper/index.wxml:view:311:6")
var tU9=_n('view')
_rz(z,tU9,'class',830,e,s,gg)
var eV9=_v()
_(tU9,eV9)
cs.push("pages/paper/index.wxml:view:311:64")
var bW9=function(xY9,oX9,oZ9,gg){
cs.push("pages/paper/index.wxml:view:311:64")
var c29=_n('view')
_rz(z,c29,'class',833,xY9,oX9,gg)
var h39=_oz(z,834,xY9,oX9,gg)
_(c29,h39)
cs.pop()
_(oZ9,c29)
return oZ9
}
eV9.wxXCkey=2
_2z(z,831,bW9,e,s,gg,eV9,'item','index','*this')
cs.pop()
cs.pop()
_(oT7,tU9)
cs.pop()
}
cs.push("pages/paper/index.wxml:view:312:6")
var o49=_n('view')
_rz(z,o49,'class',835,e,s,gg)
var c59=_oz(z,836,e,s,gg)
_(o49,c59)
cs.pop()
_(eJL,o49)
cs.push("pages/paper/index.wxml:view:313:6")
var o69=_n('view')
_rz(z,o69,'class',837,e,s,gg)
cs.push("pages/paper/index.wxml:view:313:35")
var a89=_mz(z,'view',['bindtap',838,'class',1],[],e,s,gg)
var t99=_oz(z,840,e,s,gg)
_(a89,t99)
cs.pop()
_(o69,a89)
var l79=_v()
_(o69,l79)
if(_oz(z,841,e,s,gg)){l79.wxVkey=1
cs.push("pages/paper/index.wxml:view:314:8")
cs.push("pages/paper/index.wxml:view:314:8")
var e09=_mz(z,'view',['bindtap',842,'class',1],[],e,s,gg)
var bA0=_oz(z,844,e,s,gg)
_(e09,bA0)
cs.pop()
_(l79,e09)
cs.pop()
}
l79.wxXCkey=1
cs.pop()
_(eJL,o69)
oR7.wxXCkey=1
cS7.wxXCkey=1
oT7.wxXCkey=1
cs.pop()
}
cs.push("pages/paper/index.wxml:view:317:4")
var oB0=_n('view')
_rz(z,oB0,'class',845,e,s,gg)
cs.pop()
_(oFL,oB0)
lGL.wxXCkey=1
aHL.wxXCkey=1
tIL.wxXCkey=1
eJL.wxXCkey=1
cs.pop()
_(r,oFL)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx_5()
cs.push("pages/portfolio/index.wxml:view:1:1")
var oD0=_n('view')
_rz(z,oD0,'class',0,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:2:4")
var oH0=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:view:2:76")
var cI0=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oJ0=_v()
_(cI0,oJ0)
if(_oz(z,5,e,s,gg)){oJ0.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:3:6")
cs.push("pages/portfolio/index.wxml:view:3:30")
var lK0=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:3:75")
var aL0=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
cs.pop()
_(lK0,aL0)
cs.pop()
_(oJ0,lK0)
cs.push("pages/portfolio/index.wxml:view:3:126")
var tM0=_n('view')
_rz(z,tM0,'class',10,e,s,gg)
var eN0=_oz(z,11,e,s,gg)
_(tM0,eN0)
cs.pop()
_(oJ0,tM0)
cs.pop()
}
else{oJ0.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:4:6")
cs.push("pages/portfolio/index.wxml:view:4:21")
var bO0=_n('view')
_rz(z,bO0,'class',12,e,s,gg)
var oP0=_oz(z,13,e,s,gg)
_(bO0,oP0)
cs.pop()
_(oJ0,bO0)
cs.push("pages/portfolio/index.wxml:view:4:56")
var xQ0=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:4:104")
var oR0=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(xQ0,oR0)
var fS0=_oz(z,18,e,s,gg)
_(xQ0,fS0)
cs.pop()
_(oJ0,xQ0)
cs.pop()
}
oJ0.wxXCkey=1
cs.pop()
_(oH0,cI0)
cs.pop()
_(oD0,oH0)
var fE0=_v()
_(oD0,fE0)
if(_oz(z,19,e,s,gg)){fE0.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:6:4")
cs.push("pages/portfolio/index.wxml:view:6:4")
var cT0=_n('view')
_rz(z,cT0,'class',20,e,s,gg)
var hU0=_oz(z,21,e,s,gg)
_(cT0,hU0)
cs.push("pages/portfolio/index.wxml:text:6:70")
var oV0=_mz(z,'text',['bindtap',22,'class',1],[],e,s,gg)
var cW0=_oz(z,24,e,s,gg)
_(oV0,cW0)
cs.pop()
_(cT0,oV0)
cs.pop()
_(fE0,cT0)
cs.pop()
}
var cF0=_v()
_(oD0,cF0)
if(_oz(z,25,e,s,gg)){cF0.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:7:4")
cs.push("pages/portfolio/index.wxml:view:7:4")
var oX0=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:6")
var lY0=_n('view')
_rz(z,lY0,'class',28,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:34")
var aZ0=_n('view')
_rz(z,aZ0,'class',29,e,s,gg)
var t10=_oz(z,30,e,s,gg)
_(aZ0,t10)
cs.pop()
_(lY0,aZ0)
cs.push("pages/portfolio/index.wxml:view:8:68")
var e20=_n('view')
_rz(z,e20,'class',31,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:8:87")
var b30=_n('view')
_rz(z,b30,'class',32,e,s,gg)
var o40=_oz(z,33,e,s,gg)
_(b30,o40)
cs.pop()
_(e20,b30)
cs.push("pages/portfolio/index.wxml:view:8:129")
var x50=_n('view')
_rz(z,x50,'class',34,e,s,gg)
var o60=_oz(z,35,e,s,gg)
_(x50,o60)
cs.pop()
_(e20,x50)
cs.pop()
_(lY0,e20)
cs.pop()
_(oX0,lY0)
cs.push("pages/portfolio/index.wxml:view:9:6")
var f70=_n('view')
_rz(z,f70,'class',36,e,s,gg)
var c80=_oz(z,37,e,s,gg)
_(f70,c80)
cs.push("pages/portfolio/index.wxml:image:9:43")
var h90=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
cs.pop()
_(f70,h90)
cs.pop()
_(oX0,f70)
cs.pop()
_(cF0,oX0)
cs.pop()
}
var hG0=_v()
_(oD0,hG0)
if(_oz(z,40,e,s,gg)){hG0.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:11:4")
cs.push("pages/portfolio/index.wxml:view:11:4")
var o00=_n('view')
_rz(z,o00,'class',41,e,s,gg)
var cAAB=_oz(z,42,e,s,gg)
_(o00,cAAB)
cs.pop()
_(hG0,o00)
cs.pop()
}
else if(_oz(z,43,e,s,gg)){hG0.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:12:4")
var oBAB=_v()
_(hG0,oBAB)
if(_oz(z,44,e,s,gg)){oBAB.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:13:6")
cs.push("pages/portfolio/index.wxml:view:14:8")
var lCAB=_n('view')
_rz(z,lCAB,'class',45,e,s,gg)
cs.push("pages/portfolio/index.wxml:input:15:10")
var aDAB=_mz(z,'input',['bindinput',46,'class',1,'placeholder',2,'placeholderClass',3,'value',4],[],e,s,gg)
cs.pop()
_(lCAB,aDAB)
cs.pop()
_(oBAB,lCAB)
cs.push("pages/portfolio/index.wxml:view:17:8")
var tEAB=_n('view')
_rz(z,tEAB,'class',51,e,s,gg)
var bGAB=_v()
_(tEAB,bGAB)
cs.push("pages/portfolio/index.wxml:view:18:10")
var oHAB=function(oJAB,xIAB,fKAB,gg){
cs.push("pages/portfolio/index.wxml:view:18:10")
var hMAB=_mz(z,'view',['bindtap',54,'class',1,'data-v',2],[],oJAB,xIAB,gg)
cs.push("pages/portfolio/index.wxml:view:19:12")
var oNAB=_n('view')
_rz(z,oNAB,'class',57,oJAB,xIAB,gg)
cs.push("pages/portfolio/index.wxml:view:19:31")
var cOAB=_n('view')
_rz(z,cOAB,'class',58,oJAB,xIAB,gg)
var oPAB=_oz(z,59,oJAB,xIAB,gg)
_(cOAB,oPAB)
cs.pop()
_(oNAB,cOAB)
cs.push("pages/portfolio/index.wxml:view:19:79")
var lQAB=_n('view')
_rz(z,lQAB,'class',60,oJAB,xIAB,gg)
var aRAB=_oz(z,61,oJAB,xIAB,gg)
_(lQAB,aRAB)
cs.pop()
_(oNAB,lQAB)
cs.pop()
_(hMAB,oNAB)
cs.push("pages/portfolio/index.wxml:text:20:12")
var tSAB=_n('text')
_rz(z,tSAB,'class',62,oJAB,xIAB,gg)
var eTAB=_oz(z,63,oJAB,xIAB,gg)
_(tSAB,eTAB)
cs.pop()
_(hMAB,tSAB)
cs.push("pages/portfolio/index.wxml:image:20:47")
var bUAB=_mz(z,'image',['class',64,'src',1],[],oJAB,xIAB,gg)
cs.pop()
_(hMAB,bUAB)
cs.pop()
_(fKAB,hMAB)
return fKAB
}
bGAB.wxXCkey=2
_2z(z,52,oHAB,e,s,gg,bGAB,'item','index','symbol')
cs.pop()
var eFAB=_v()
_(tEAB,eFAB)
if(_oz(z,66,e,s,gg)){eFAB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:22:10")
cs.push("pages/portfolio/index.wxml:view:22:10")
var oVAB=_n('view')
_rz(z,oVAB,'class',67,e,s,gg)
var xWAB=_oz(z,68,e,s,gg)
_(oVAB,xWAB)
cs.pop()
_(eFAB,oVAB)
cs.pop()
}
eFAB.wxXCkey=1
cs.pop()
_(oBAB,tEAB)
cs.pop()
}
else{oBAB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:25:6")
cs.push("pages/portfolio/index.wxml:view:26:8")
var fYAB=_n('view')
_rz(z,fYAB,'class',69,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:27:10")
var cZAB=_n('view')
_rz(z,cZAB,'class',70,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:27:31")
var h1AB=_n('view')
var o2AB=_oz(z,71,e,s,gg)
_(h1AB,o2AB)
cs.pop()
_(cZAB,h1AB)
cs.push("pages/portfolio/index.wxml:view:27:56")
var c3AB=_n('view')
_rz(z,c3AB,'class',72,e,s,gg)
var o4AB=_oz(z,73,e,s,gg)
_(c3AB,o4AB)
cs.pop()
_(cZAB,c3AB)
cs.push("pages/portfolio/index.wxml:input:27:92")
var l5AB=_mz(z,'input',['bindinput',74,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
cs.pop()
_(cZAB,l5AB)
cs.pop()
_(fYAB,cZAB)
cs.push("pages/portfolio/index.wxml:view:28:10")
var a6AB=_mz(z,'view',['bindtap',80,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:28:53")
var t7AB=_mz(z,'image',['class',82,'src',1],[],e,s,gg)
cs.pop()
_(a6AB,t7AB)
cs.push("pages/portfolio/index.wxml:view:28:97")
var e8AB=_n('view')
_rz(z,e8AB,'class',84,e,s,gg)
var b9AB=_oz(z,85,e,s,gg)
_(e8AB,b9AB)
cs.pop()
_(a6AB,e8AB)
cs.push("pages/portfolio/index.wxml:text:28:135")
var o0AB=_n('text')
var xABB=_oz(z,86,e,s,gg)
_(o0AB,xABB)
cs.pop()
_(a6AB,o0AB)
cs.pop()
_(fYAB,a6AB)
cs.pop()
_(oBAB,fYAB)
var oXAB=_v()
_(oBAB,oXAB)
if(_oz(z,87,e,s,gg)){oXAB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:30:8")
cs.push("pages/portfolio/index.wxml:view:30:8")
var oBBB=_n('view')
_rz(z,oBBB,'class',88,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:31:10")
var fCBB=_n('view')
_rz(z,fCBB,'class',89,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:31:50")
var cDBB=_n('view')
_rz(z,cDBB,'class',90,e,s,gg)
var hEBB=_oz(z,91,e,s,gg)
_(cDBB,hEBB)
cs.pop()
_(fCBB,cDBB)
cs.push("pages/portfolio/index.wxml:text:31:82")
var oFBB=_n('text')
_rz(z,oFBB,'class',92,e,s,gg)
var cGBB=_oz(z,93,e,s,gg)
_(oFBB,cGBB)
cs.pop()
_(fCBB,oFBB)
cs.push("pages/portfolio/index.wxml:text:31:119")
var oHBB=_n('text')
_rz(z,oHBB,'class',94,e,s,gg)
var lIBB=_oz(z,95,e,s,gg)
_(oHBB,lIBB)
cs.pop()
_(fCBB,oHBB)
cs.push("pages/portfolio/index.wxml:view:31:163")
var aJBB=_n('view')
_rz(z,aJBB,'class',96,e,s,gg)
cs.pop()
_(fCBB,aJBB)
cs.pop()
_(oBBB,fCBB)
var tKBB=_v()
_(oBBB,tKBB)
cs.push("pages/portfolio/index.wxml:view:32:10")
var eLBB=function(oNBB,bMBB,xOBB,gg){
cs.push("pages/portfolio/index.wxml:view:32:10")
var fQBB=_n('view')
_rz(z,fQBB,'class',99,oNBB,bMBB,gg)
cs.push("pages/portfolio/index.wxml:view:33:12")
var cRBB=_n('view')
_rz(z,cRBB,'class',100,oNBB,bMBB,gg)
cs.push("pages/portfolio/index.wxml:view:33:31")
var hSBB=_n('view')
_rz(z,hSBB,'class',101,oNBB,bMBB,gg)
var oTBB=_oz(z,102,oNBB,bMBB,gg)
_(hSBB,oTBB)
cs.pop()
_(cRBB,hSBB)
cs.push("pages/portfolio/index.wxml:view:33:81")
var cUBB=_n('view')
_rz(z,cUBB,'class',103,oNBB,bMBB,gg)
var oVBB=_oz(z,104,oNBB,bMBB,gg)
_(cUBB,oVBB)
cs.pop()
_(cRBB,cUBB)
cs.pop()
_(fQBB,cRBB)
cs.push("pages/portfolio/index.wxml:input:34:12")
var lWBB=_mz(z,'input',['bindinput',105,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],oNBB,bMBB,gg)
cs.pop()
_(fQBB,lWBB)
cs.push("pages/portfolio/index.wxml:input:35:12")
var aXBB=_mz(z,'input',['bindinput',111,'class',1,'data-v',2,'placeholder',3,'type',4,'value',5],[],oNBB,bMBB,gg)
cs.pop()
_(fQBB,aXBB)
cs.push("pages/portfolio/index.wxml:view:36:12")
var tYBB=_mz(z,'view',['bindtap',117,'class',1,'data-v',2],[],oNBB,bMBB,gg)
cs.push("pages/portfolio/index.wxml:image:36:82")
var eZBB=_mz(z,'image',['class',120,'src',1],[],oNBB,bMBB,gg)
cs.pop()
_(tYBB,eZBB)
cs.pop()
_(fQBB,tYBB)
cs.pop()
_(xOBB,fQBB)
return xOBB
}
tKBB.wxXCkey=2
_2z(z,97,eLBB,e,s,gg,tKBB,'item','index','symbol')
cs.pop()
cs.pop()
_(oXAB,oBBB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:39:8")
var b1BB=_n('view')
_rz(z,b1BB,'class',122,e,s,gg)
var o2BB=_oz(z,123,e,s,gg)
_(b1BB,o2BB)
cs.pop()
_(oBAB,b1BB)
cs.push("pages/portfolio/index.wxml:view:40:8")
var x3BB=_n('view')
_rz(z,x3BB,'class',124,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:40:37")
var o4BB=_mz(z,'view',['bindtap',125,'class',1,'data-v',2],[],e,s,gg)
var f5BB=_oz(z,128,e,s,gg)
_(o4BB,f5BB)
cs.pop()
_(x3BB,o4BB)
cs.push("pages/portfolio/index.wxml:view:40:115")
var c6BB=_mz(z,'view',['bindtap',129,'class',1,'data-v',2],[],e,s,gg)
var h7BB=_oz(z,132,e,s,gg)
_(c6BB,h7BB)
cs.pop()
_(x3BB,c6BB)
cs.pop()
_(oBAB,x3BB)
oXAB.wxXCkey=1
cs.pop()
}
oBAB.wxXCkey=1
cs.pop()
}
else if(_oz(z,133,e,s,gg)){hG0.wxVkey=3
cs.push("pages/portfolio/index.wxml:block:43:4")
var o8BB=_v()
_(hG0,o8BB)
if(_oz(z,134,e,s,gg)){o8BB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:44:6")
cs.push("pages/portfolio/index.wxml:view:44:6")
var aBCB=_n('view')
_rz(z,aBCB,'class',135,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:44:53")
var tCCB=_n('text')
var eDCB=_oz(z,136,e,s,gg)
_(tCCB,eDCB)
cs.pop()
_(aBCB,tCCB)
cs.push("pages/portfolio/index.wxml:text:44:97")
var bECB=_mz(z,'text',['bindtap',137,'class',1],[],e,s,gg)
var oFCB=_oz(z,139,e,s,gg)
_(bECB,oFCB)
cs.pop()
_(aBCB,bECB)
cs.pop()
_(o8BB,aBCB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:45:6")
var xGCB=_n('view')
_rz(z,xGCB,'class',140,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:46:8")
var oHCB=_n('view')
_rz(z,oHCB,'class',141,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:46:42")
var fICB=_n('text')
var cJCB=_oz(z,142,e,s,gg)
_(fICB,cJCB)
cs.pop()
_(oHCB,fICB)
cs.push("pages/portfolio/index.wxml:text:46:96")
var hKCB=_n('text')
var oLCB=_oz(z,143,e,s,gg)
_(hKCB,oLCB)
cs.pop()
_(oHCB,hKCB)
cs.pop()
_(xGCB,oHCB)
cs.push("pages/portfolio/index.wxml:view:47:8")
var cMCB=_n('view')
_rz(z,cMCB,'class',144,e,s,gg)
var oNCB=_oz(z,145,e,s,gg)
_(cMCB,oNCB)
cs.pop()
_(xGCB,cMCB)
cs.push("pages/portfolio/index.wxml:view:48:8")
var lOCB=_n('view')
_rz(z,lOCB,'class',146,e,s,gg)
cs.push("pages/portfolio/index.wxml:text:48:36")
var aPCB=_n('text')
_rz(z,aPCB,'class',147,e,s,gg)
var tQCB=_oz(z,148,e,s,gg)
_(aPCB,tQCB)
cs.pop()
_(lOCB,aPCB)
cs.push("pages/portfolio/index.wxml:text:48:75")
var eRCB=_n('text')
_rz(z,eRCB,'class',149,e,s,gg)
var bSCB=_oz(z,150,e,s,gg)
_(eRCB,bSCB)
cs.pop()
_(lOCB,eRCB)
cs.push("pages/portfolio/index.wxml:text:48:123")
var oTCB=_n('text')
_rz(z,oTCB,'class',151,e,s,gg)
var xUCB=_oz(z,152,e,s,gg)
_(oTCB,xUCB)
cs.pop()
_(lOCB,oTCB)
cs.pop()
_(xGCB,lOCB)
cs.push("pages/portfolio/index.wxml:view:49:8")
var oVCB=_n('view')
_rz(z,oVCB,'class',153,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:50:10")
var fWCB=_n('view')
_rz(z,fWCB,'class',154,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:50:29")
var cXCB=_n('view')
_rz(z,cXCB,'class',155,e,s,gg)
var hYCB=_oz(z,156,e,s,gg)
_(cXCB,hYCB)
cs.pop()
_(fWCB,cXCB)
cs.push("pages/portfolio/index.wxml:view:50:68")
var oZCB=_n('view')
_rz(z,oZCB,'class',157,e,s,gg)
var c1CB=_oz(z,158,e,s,gg)
_(oZCB,c1CB)
cs.pop()
_(fWCB,oZCB)
cs.pop()
_(oVCB,fWCB)
cs.push("pages/portfolio/index.wxml:view:51:10")
var o2CB=_n('view')
_rz(z,o2CB,'class',159,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:51:29")
var l3CB=_n('view')
_rz(z,l3CB,'class',160,e,s,gg)
var a4CB=_oz(z,161,e,s,gg)
_(l3CB,a4CB)
cs.pop()
_(o2CB,l3CB)
cs.push("pages/portfolio/index.wxml:view:51:68")
var t5CB=_n('view')
_rz(z,t5CB,'class',162,e,s,gg)
var e6CB=_oz(z,163,e,s,gg)
_(t5CB,e6CB)
cs.pop()
_(o2CB,t5CB)
cs.pop()
_(oVCB,o2CB)
cs.push("pages/portfolio/index.wxml:view:52:10")
var b7CB=_mz(z,'view',['bindtap',164,'class',1],[],e,s,gg)
var o8CB=_oz(z,166,e,s,gg)
_(b7CB,o8CB)
cs.pop()
_(oVCB,b7CB)
cs.pop()
_(xGCB,oVCB)
cs.pop()
_(hG0,xGCB)
var c9BB=_v()
_(hG0,c9BB)
if(_oz(z,167,e,s,gg)){c9BB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:55:6")
cs.push("pages/portfolio/index.wxml:view:55:6")
var x9CB=_n('view')
_rz(z,x9CB,'class',168,e,s,gg)
var o0CB=_oz(z,169,e,s,gg)
_(x9CB,o0CB)
cs.pop()
_(c9BB,x9CB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:56:6")
var fADB=_n('view')
_rz(z,fADB,'class',170,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:57:8")
var hCDB=_n('view')
_rz(z,hCDB,'class',171,e,s,gg)
var oDDB=_v()
_(hCDB,oDDB)
cs.push("pages/portfolio/index.wxml:view:57:32")
var cEDB=function(lGDB,oFDB,aHDB,gg){
cs.push("pages/portfolio/index.wxml:view:57:32")
var eJDB=_mz(z,'view',['bindtap',174,'class',1,'data-v',2],[],lGDB,oFDB,gg)
var bKDB=_oz(z,177,lGDB,oFDB,gg)
_(eJDB,bKDB)
cs.pop()
_(aHDB,eJDB)
return aHDB
}
_wp('pages/portfolio/index.wxml:view:57:32: wx:key="0" does not look like a valid key name.')
oDDB.wxXCkey=2
_2z(z,172,cEDB,e,s,gg,oDDB,'item','index','0')
cs.pop()
cs.pop()
_(fADB,hCDB)
var cBDB=_v()
_(fADB,cBDB)
if(_oz(z,178,e,s,gg)){cBDB.wxVkey=1
cs.push("pages/portfolio/index.wxml:block:58:8")
cs.push("pages/portfolio/index.wxml:view:59:10")
var xMDB=_n('view')
_rz(z,xMDB,'class',179,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:59:48")
var oNDB=_n('view')
_rz(z,oNDB,'class',180,e,s,gg)
var fODB=_oz(z,181,e,s,gg)
_(oNDB,fODB)
cs.pop()
_(xMDB,oNDB)
cs.push("pages/portfolio/index.wxml:view:59:89")
var cPDB=_n('view')
_rz(z,cPDB,'class',182,e,s,gg)
var hQDB=_oz(z,183,e,s,gg)
_(cPDB,hQDB)
cs.pop()
_(xMDB,cPDB)
cs.push("pages/portfolio/index.wxml:view:59:139")
var oRDB=_n('view')
_rz(z,oRDB,'class',184,e,s,gg)
var cSDB=_oz(z,185,e,s,gg)
_(oRDB,cSDB)
cs.pop()
_(xMDB,oRDB)
cs.push("pages/portfolio/index.wxml:view:59:189")
var oTDB=_n('view')
_rz(z,oTDB,'class',186,e,s,gg)
var lUDB=_oz(z,187,e,s,gg)
_(oTDB,lUDB)
cs.pop()
_(xMDB,oTDB)
cs.pop()
_(cBDB,xMDB)
var aVDB=_v()
_(cBDB,aVDB)
cs.push("pages/portfolio/index.wxml:view:60:10")
var tWDB=function(bYDB,eXDB,oZDB,gg){
cs.push("pages/portfolio/index.wxml:view:60:10")
var o2DB=_mz(z,'view',['bindtap',190,'class',1,'data-v',2],[],bYDB,eXDB,gg)
cs.push("pages/portfolio/index.wxml:view:61:12")
var f3DB=_n('view')
_rz(z,f3DB,'class',193,bYDB,eXDB,gg)
cs.push("pages/portfolio/index.wxml:view:61:31")
var c4DB=_n('view')
_rz(z,c4DB,'class',194,bYDB,eXDB,gg)
var h5DB=_oz(z,195,bYDB,eXDB,gg)
_(c4DB,h5DB)
cs.pop()
_(f3DB,c4DB)
cs.push("pages/portfolio/index.wxml:view:61:79")
var o6DB=_n('view')
_rz(z,o6DB,'class',196,bYDB,eXDB,gg)
var c7DB=_oz(z,197,bYDB,eXDB,gg)
_(o6DB,c7DB)
cs.pop()
_(f3DB,o6DB)
cs.pop()
_(o2DB,f3DB)
cs.push("pages/portfolio/index.wxml:view:62:12")
var o8DB=_n('view')
_rz(z,o8DB,'class',198,bYDB,eXDB,gg)
cs.push("pages/portfolio/index.wxml:view:62:40")
var l9DB=_n('view')
_rz(z,l9DB,'class',199,bYDB,eXDB,gg)
var a0DB=_oz(z,200,bYDB,eXDB,gg)
_(l9DB,a0DB)
cs.pop()
_(o8DB,l9DB)
cs.push("pages/portfolio/index.wxml:view:62:79")
var tAEB=_n('view')
_rz(z,tAEB,'class',201,bYDB,eXDB,gg)
var eBEB=_oz(z,202,bYDB,eXDB,gg)
_(tAEB,eBEB)
cs.pop()
_(o8DB,tAEB)
cs.pop()
_(o2DB,o8DB)
cs.push("pages/portfolio/index.wxml:view:63:12")
var bCEB=_n('view')
_rz(z,bCEB,'class',203,bYDB,eXDB,gg)
cs.push("pages/portfolio/index.wxml:view:63:40")
var oDEB=_n('view')
_rz(z,oDEB,'class',204,bYDB,eXDB,gg)
var xEEB=_oz(z,205,bYDB,eXDB,gg)
_(oDEB,xEEB)
cs.pop()
_(bCEB,oDEB)
cs.push("pages/portfolio/index.wxml:view:63:79")
var oFEB=_n('view')
_rz(z,oFEB,'class',206,bYDB,eXDB,gg)
var fGEB=_oz(z,207,bYDB,eXDB,gg)
_(oFEB,fGEB)
cs.pop()
_(bCEB,oFEB)
cs.pop()
_(o2DB,bCEB)
cs.push("pages/portfolio/index.wxml:view:64:12")
var cHEB=_n('view')
_rz(z,cHEB,'class',208,bYDB,eXDB,gg)
cs.push("pages/portfolio/index.wxml:view:64:54")
var hIEB=_n('view')
_rz(z,hIEB,'class',209,bYDB,eXDB,gg)
var oJEB=_oz(z,210,bYDB,eXDB,gg)
_(hIEB,oJEB)
cs.pop()
_(cHEB,hIEB)
cs.push("pages/portfolio/index.wxml:view:64:91")
var cKEB=_n('view')
_rz(z,cKEB,'class',211,bYDB,eXDB,gg)
var oLEB=_oz(z,212,bYDB,eXDB,gg)
_(cKEB,oLEB)
cs.pop()
_(cHEB,cKEB)
cs.pop()
_(o2DB,cHEB)
cs.pop()
_(oZDB,o2DB)
return oZDB
}
aVDB.wxXCkey=2
_2z(z,188,tWDB,e,s,gg,aVDB,'item','index','symbol')
cs.pop()
var oLDB=_v()
_(cBDB,oLDB)
if(_oz(z,213,e,s,gg)){oLDB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:66:10")
cs.push("pages/portfolio/index.wxml:view:66:10")
var lMEB=_n('view')
_rz(z,lMEB,'class',214,e,s,gg)
cs.push("pages/portfolio/index.wxml:image:66:62")
var aNEB=_mz(z,'image',['class',215,'src',1],[],e,s,gg)
cs.pop()
_(lMEB,aNEB)
cs.push("pages/portfolio/index.wxml:view:66:117")
var tOEB=_n('view')
_rz(z,tOEB,'class',217,e,s,gg)
var ePEB=_oz(z,218,e,s,gg)
_(tOEB,ePEB)
cs.pop()
_(lMEB,tOEB)
var bQEB=_oz(z,219,e,s,gg)
_(lMEB,bQEB)
cs.push("pages/portfolio/index.wxml:view:66:208")
var oREB=_n('view')
cs.push("pages/portfolio/index.wxml:view:66:214")
var xSEB=_mz(z,'view',['bindtap',220,'class',1],[],e,s,gg)
var oTEB=_oz(z,222,e,s,gg)
_(xSEB,oTEB)
cs.pop()
_(oREB,xSEB)
cs.pop()
_(lMEB,oREB)
cs.pop()
_(oLDB,lMEB)
cs.pop()
}
oLDB.wxXCkey=1
cs.pop()
}
else if(_oz(z,223,e,s,gg)){cBDB.wxVkey=2
cs.push("pages/portfolio/index.wxml:block:68:8")
cs.push("pages/portfolio/index.wxml:view:69:10")
var cVEB=_n('view')
_rz(z,cVEB,'class',224,e,s,gg)
var hWEB=_v()
_(cVEB,hWEB)
cs.push("pages/portfolio/index.wxml:view:70:12")
var oXEB=function(oZEB,cYEB,l1EB,gg){
cs.push("pages/portfolio/index.wxml:view:70:12")
var t3EB=_n('view')
_rz(z,t3EB,'class',227,oZEB,cYEB,gg)
cs.push("pages/portfolio/index.wxml:view:70:133")
var e4EB=_n('view')
_rz(z,e4EB,'class',228,oZEB,cYEB,gg)
var b5EB=_oz(z,229,oZEB,cYEB,gg)
_(e4EB,b5EB)
cs.pop()
_(t3EB,e4EB)
cs.push("pages/portfolio/index.wxml:view:70:171")
var o6EB=_n('view')
_rz(z,o6EB,'class',230,oZEB,cYEB,gg)
var x7EB=_oz(z,231,oZEB,cYEB,gg)
_(o6EB,x7EB)
cs.pop()
_(t3EB,o6EB)
cs.pop()
_(l1EB,t3EB)
return l1EB
}
_wp('pages/portfolio/index.wxml:view:70:12: wx:key="0" does not look like a valid key name.')
hWEB.wxXCkey=2
_2z(z,225,oXEB,e,s,gg,hWEB,'item','index','0')
cs.pop()
cs.pop()
_(cBDB,cVEB)
cs.push("pages/portfolio/index.wxml:view:72:10")
var o8EB=_n('view')
_rz(z,o8EB,'class',232,e,s,gg)
cs.push("pages/portfolio/index.wxml:view:72:48")
var f9EB=_n('view')
_rz(z,f9EB,'class',233,e,s,gg)
var c0EB=_oz(z,234,e,s,gg)
_(f9EB,c0EB)
cs.pop()
_(o8EB,f9EB)
cs.push("pages/portfolio/index.wxml:view:72:89")
var hAFB=_n('view')
_rz(z,hAFB,'class',235,e,s,gg)
var oBFB=_oz(z,236,e,s,gg)
_(hAFB,oBFB)
cs.pop()
_(o8EB,hAFB)
cs.push("pages/portfolio/index.wxml:view:72:130")
var cCFB=_n('view')
_rz(z,cCFB,'class',237,e,s,gg)
var oDFB=_oz(z,238,e,s,gg)
_(cCFB,oDFB)
cs.pop()
_(o8EB,cCFB)
cs.push("pages/portfolio/index.wxml:view:72:177")
var lEFB=_n('view')
_rz(z,lEFB,'class',239,e,s,gg)
var aFFB=_oz(z,240,e,s,gg)
_(lEFB,aFFB)
cs.pop()
_(o8EB,lEFB)
cs.pop()
_(cBDB,o8EB)
var tGFB=_v()
_(cBDB,tGFB)
cs.push("pages/portfolio/index.wxml:view:73:10")
var eHFB=function(oJFB,bIFB,xKFB,gg){
cs.push("pages/portfolio/index.wxml:view:73:10")
var fMFB=_mz(z,'view',['bindtap',243,'class',1,'data-v',2],[],oJFB,bIFB,gg)
cs.push("pages/portfolio/index.wxml:view:74:12")
var hOFB=_n('view')
_rz(z,hOFB,'class',246,oJFB,bIFB,gg)
cs.push("pages/portfolio/index.wxml:view:75:14")
var oPFB=_n('view')
_rz(z,oPFB,'class',247,oJFB,bIFB,gg)
cs.push("pages/portfolio/index.wxml:view:75:41")
var cQFB=_n('view')
_rz(z,cQFB,'class',248,oJFB,bIFB,gg)
var oRFB=_oz(z,249,oJFB,bIFB,gg)
_(cQFB,oRFB)
cs.pop()
_(oPFB,cQFB)
cs.push("pages/portfolio/index.wxml:view:75:99")
var lSFB=_n('view')
_rz(z,lSFB,'class',250,oJFB,bIFB,gg)
cs.push("pages/portfolio/index.wxml:view:75:118")
var aTFB=_n('view')
_rz(z,aTFB,'class',251,oJFB,bIFB,gg)
var tUFB=_oz(z,252,oJFB,bIFB,gg)
_(aTFB,tUFB)
cs.pop()
_(lSFB,aTFB)
cs.push("pages/portfolio/index.wxml:view:75:162")
var eVFB=_n('view')
_rz(z,eVFB,'class',253,oJFB,bIFB,gg)
var bWFB=_oz(z,254,oJFB,bIFB,gg)
_(eVFB,bWFB)
cs.pop()
_(lSFB,eVFB)
cs.pop()
_(oPFB,lSFB)
cs.pop()
_(hOFB,oPFB)
cs.push("pages/portfolio/index.wxml:view:76:14")
var oXFB=_n('view')
_rz(z,oXFB,'class',255,oJFB,bIFB,gg)
var xYFB=_oz(z,256,oJFB,bIFB,gg)
_(oXFB,xYFB)
cs.pop()
_(hOFB,oXFB)
cs.push("pages/portfolio/index.wxml:view:76:65")
var oZFB=_n('view')
_rz(z,oZFB,'class',257,oJFB,bIFB,gg)
var f1FB=_oz(z,258,oJFB,bIFB,gg)
_(oZFB,f1FB)
cs.pop()
_(hOFB,oZFB)
cs.push("pages/portfolio/index.wxml:view:76:133")
var c2FB=_n('view')
_rz(z,c2FB,'class',259,oJFB,bIFB,gg)
var h3FB=_oz(z,260,oJFB,bIFB,gg)
_(c2FB,h3FB)
cs.pop()
_(hOFB,c2FB)
cs.pop()
_(fMFB,hOFB)
var cNFB=_v()
_(fMFB,cNFB)
if(_oz(z,261,oJFB,bIFB,gg)){cNFB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:78:12")
cs.push("pages/portfolio/index.wxml:view:78:12")
var o4FB=_n('view')
_rz(z,o4FB,'class',262,oJFB,bIFB,gg)
var c5FB=_oz(z,263,oJFB,bIFB,gg)
_(o4FB,c5FB)
cs.pop()
_(cNFB,o4FB)
cs.pop()
}
cNFB.wxXCkey=1
cs.pop()
_(xKFB,fMFB)
return xKFB
}
tGFB.wxXCkey=2
_2z(z,241,eHFB,e,s,gg,tGFB,'item','index','id')
cs.pop()
var fUEB=_v()
_(cBDB,fUEB)
if(_oz(z,264,e,s,gg)){fUEB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:80:10")
cs.push("pages/portfolio/index.wxml:view:80:10")
var o6FB=_n('view')
_rz(z,o6FB,'class',265,e,s,gg)
var l7FB=_oz(z,266,e,s,gg)
_(o6FB,l7FB)
cs.pop()
_(fUEB,o6FB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:81:10")
var a8FB=_n('view')
_rz(z,a8FB,'class',267,e,s,gg)
var t9FB=_oz(z,268,e,s,gg)
_(a8FB,t9FB)
cs.pop()
_(cBDB,a8FB)
fUEB.wxXCkey=1
cs.pop()
}
else{cBDB.wxVkey=3
cs.push("pages/portfolio/index.wxml:block:83:8")
cs.push("pages/portfolio/index.wxml:view:84:10")
var e0FB=_n('view')
_rz(z,e0FB,'class',269,e,s,gg)
var bAGB=_v()
_(e0FB,bAGB)
cs.push("pages/portfolio/index.wxml:view:84:34")
var oBGB=function(oDGB,xCGB,fEGB,gg){
cs.push("pages/portfolio/index.wxml:view:84:34")
var hGGB=_mz(z,'view',['class',272,'style',1],[],oDGB,xCGB,gg)
cs.pop()
_(fEGB,hGGB)
return fEGB
}
bAGB.wxXCkey=2
_2z(z,270,oBGB,e,s,gg,bAGB,'item','index','symbol')
cs.pop()
cs.pop()
_(cBDB,e0FB)
var oHGB=_v()
_(cBDB,oHGB)
cs.push("pages/portfolio/index.wxml:view:85:10")
var cIGB=function(lKGB,oJGB,aLGB,gg){
cs.push("pages/portfolio/index.wxml:view:85:10")
var eNGB=_mz(z,'view',['bindtap',276,'class',1,'data-v',2],[],lKGB,oJGB,gg)
cs.push("pages/portfolio/index.wxml:view:86:12")
var bOGB=_mz(z,'view',['class',279,'style',1],[],lKGB,oJGB,gg)
cs.pop()
_(eNGB,bOGB)
cs.push("pages/portfolio/index.wxml:view:86:71")
var oPGB=_n('view')
_rz(z,oPGB,'class',281,lKGB,oJGB,gg)
var xQGB=_oz(z,282,lKGB,oJGB,gg)
_(oPGB,xQGB)
cs.pop()
_(eNGB,oPGB)
cs.push("pages/portfolio/index.wxml:view:86:115")
var oRGB=_n('view')
_rz(z,oRGB,'class',283,lKGB,oJGB,gg)
var fSGB=_oz(z,284,lKGB,oJGB,gg)
_(oRGB,fSGB)
cs.pop()
_(eNGB,oRGB)
cs.push("pages/portfolio/index.wxml:view:86:150")
var cTGB=_n('view')
_rz(z,cTGB,'class',285,lKGB,oJGB,gg)
var hUGB=_oz(z,286,lKGB,oJGB,gg)
_(cTGB,hUGB)
cs.pop()
_(eNGB,cTGB)
cs.pop()
_(aLGB,eNGB)
return aLGB
}
oHGB.wxXCkey=2
_2z(z,274,cIGB,e,s,gg,oHGB,'item','index','symbol')
cs.pop()
cs.pop()
}
cBDB.wxXCkey=1
cs.pop()
_(hG0,fADB)
var o0BB=_v()
_(hG0,o0BB)
if(_oz(z,287,e,s,gg)){o0BB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:90:6")
cs.push("pages/portfolio/index.wxml:view:90:6")
var oVGB=_n('view')
_rz(z,oVGB,'class',288,e,s,gg)
var cWGB=_oz(z,289,e,s,gg)
_(oVGB,cWGB)
cs.pop()
_(o0BB,oVGB)
cs.pop()
}
var lACB=_v()
_(hG0,lACB)
if(_oz(z,290,e,s,gg)){lACB.wxVkey=1
cs.push("pages/portfolio/index.wxml:view:91:6")
cs.push("pages/portfolio/index.wxml:view:91:6")
var oXGB=_n('view')
_rz(z,oXGB,'class',291,e,s,gg)
var lYGB=_oz(z,292,e,s,gg)
_(oXGB,lYGB)
cs.pop()
_(lACB,oXGB)
cs.pop()
}
cs.push("pages/portfolio/index.wxml:view:92:6")
var aZGB=_mz(z,'view',['bindtap',293,'class',1],[],e,s,gg)
cs.push("pages/portfolio/index.wxml:image:92:54")
var t1GB=_mz(z,'image',['class',295,'src',1],[],e,s,gg)
cs.pop()
_(aZGB,t1GB)
cs.push("pages/portfolio/index.wxml:view:92:100")
var e2GB=_n('view')
_rz(z,e2GB,'class',297,e,s,gg)
var b3GB=_oz(z,298,e,s,gg)
_(e2GB,b3GB)
cs.pop()
_(aZGB,e2GB)
cs.push("pages/portfolio/index.wxml:image:92:144")
var o4GB=_mz(z,'image',['class',299,'src',1],[],e,s,gg)
cs.pop()
_(aZGB,o4GB)
cs.pop()
_(hG0,aZGB)
cs.push("pages/portfolio/index.wxml:view:93:6")
var x5GB=_n('view')
_rz(z,x5GB,'class',301,e,s,gg)
cs.pop()
_(hG0,x5GB)
o8BB.wxXCkey=1
c9BB.wxXCkey=1
o0BB.wxXCkey=1
lACB.wxXCkey=1
cs.pop()
}
fE0.wxXCkey=1
cF0.wxXCkey=1
hG0.wxXCkey=1
cs.pop()
_(r,oD0)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx_6()
cs.push("pages/quote/index.wxml:view:1:1")
var f7GB=_n('view')
_rz(z,f7GB,'class',0,e,s,gg)
cs.push("pages/quote/index.wxml:view:2:4")
var h9GB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:2:76")
var o0GB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:3:6")
var cAHB=_mz(z,'view',['ariaLabel',5,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:3:69")
var oBHB=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
cs.pop()
_(cAHB,oBHB)
cs.pop()
_(o0GB,cAHB)
cs.push("pages/quote/index.wxml:view:4:6")
var lCHB=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:4:42")
var aDHB=_n('view')
_rz(z,aDHB,'class',12,e,s,gg)
var tEHB=_oz(z,13,e,s,gg)
_(aDHB,tEHB)
cs.pop()
_(lCHB,aDHB)
cs.push("pages/quote/index.wxml:view:4:80")
var eFHB=_n('view')
_rz(z,eFHB,'class',14,e,s,gg)
var bGHB=_oz(z,15,e,s,gg)
_(eFHB,bGHB)
cs.pop()
_(lCHB,eFHB)
cs.pop()
_(o0GB,lCHB)
cs.push("pages/quote/index.wxml:view:5:6")
var oHHB=_mz(z,'view',['ariaLabel',16,'bindtap',1,'class',2,'data-v',3],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:5:84")
var xIHB=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
cs.pop()
_(oHHB,xIHB)
cs.pop()
_(o0GB,oHHB)
cs.push("pages/quote/index.wxml:view:6:6")
var oJHB=_mz(z,'view',['ariaLabel',22,'bindtap',1,'class',2,'data-v',3],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:6:83")
var fKHB=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
cs.pop()
_(oJHB,fKHB)
cs.pop()
_(o0GB,oJHB)
cs.pop()
_(h9GB,o0GB)
cs.pop()
_(f7GB,h9GB)
var c8GB=_v()
_(f7GB,c8GB)
if(_oz(z,28,e,s,gg)){c8GB.wxVkey=1
cs.push("pages/quote/index.wxml:view:8:4")
cs.push("pages/quote/index.wxml:view:8:4")
var cLHB=_n('view')
_rz(z,cLHB,'class',29,e,s,gg)
var hMHB=_oz(z,30,e,s,gg)
_(cLHB,hMHB)
cs.pop()
_(c8GB,cLHB)
cs.pop()
}
else if(_oz(z,31,e,s,gg)){c8GB.wxVkey=2
cs.push("pages/quote/index.wxml:view:8:63")
cs.push("pages/quote/index.wxml:view:8:63")
var oNHB=_n('view')
_rz(z,oNHB,'class',32,e,s,gg)
var cOHB=_oz(z,33,e,s,gg)
_(oNHB,cOHB)
cs.push("pages/quote/index.wxml:view:8:112")
var oPHB=_n('view')
cs.push("pages/quote/index.wxml:view:8:118")
var lQHB=_mz(z,'view',['bindtap',34,'class',1],[],e,s,gg)
var aRHB=_oz(z,36,e,s,gg)
_(lQHB,aRHB)
cs.pop()
_(oPHB,lQHB)
cs.pop()
_(oNHB,oPHB)
cs.pop()
_(c8GB,oNHB)
cs.pop()
}
else{c8GB.wxVkey=3
cs.push("pages/quote/index.wxml:block:9:4")
cs.push("pages/quote/index.wxml:view:10:6")
var tSHB=_n('view')
_rz(z,tSHB,'class',37,e,s,gg)
cs.push("pages/quote/index.wxml:view:11:8")
var eTHB=_n('view')
_rz(z,eTHB,'class',38,e,s,gg)
cs.push("pages/quote/index.wxml:view:12:10")
var bUHB=_n('view')
_rz(z,bUHB,'class',39,e,s,gg)
cs.push("pages/quote/index.wxml:view:13:12")
var oVHB=_n('view')
_rz(z,oVHB,'class',40,e,s,gg)
cs.push("pages/quote/index.wxml:text:13:30")
var xWHB=_n('text')
_rz(z,xWHB,'class',41,e,s,gg)
var oXHB=_oz(z,42,e,s,gg)
_(xWHB,oXHB)
cs.pop()
_(oVHB,xWHB)
cs.push("pages/quote/index.wxml:text:13:77")
var fYHB=_n('text')
_rz(z,fYHB,'class',43,e,s,gg)
var cZHB=_oz(z,44,e,s,gg)
_(fYHB,cZHB)
cs.pop()
_(oVHB,fYHB)
cs.pop()
_(bUHB,oVHB)
cs.push("pages/quote/index.wxml:view:14:12")
var h1HB=_n('view')
_rz(z,h1HB,'class',45,e,s,gg)
cs.push("pages/quote/index.wxml:text:14:41")
var o2HB=_n('text')
var c3HB=_oz(z,46,e,s,gg)
_(o2HB,c3HB)
cs.pop()
_(h1HB,o2HB)
cs.push("pages/quote/index.wxml:text:14:68")
var o4HB=_n('text')
var l5HB=_oz(z,47,e,s,gg)
_(o4HB,l5HB)
cs.pop()
_(h1HB,o4HB)
cs.pop()
_(bUHB,h1HB)
cs.pop()
_(eTHB,bUHB)
cs.push("pages/quote/index.wxml:view:16:10")
var a6HB=_n('view')
_rz(z,a6HB,'class',48,e,s,gg)
var t7HB=_v()
_(a6HB,t7HB)
cs.push("pages/quote/index.wxml:view:17:12")
var e8HB=function(o0HB,b9HB,xAIB,gg){
cs.push("pages/quote/index.wxml:view:17:12")
var fCIB=_n('view')
_rz(z,fCIB,'class',51,o0HB,b9HB,gg)
cs.push("pages/quote/index.wxml:text:18:14")
var cDIB=_n('text')
_rz(z,cDIB,'class',52,o0HB,b9HB,gg)
var hEIB=_oz(z,53,o0HB,b9HB,gg)
_(cDIB,hEIB)
cs.pop()
_(fCIB,cDIB)
cs.push("pages/quote/index.wxml:text:18:55")
var oFIB=_n('text')
_rz(z,oFIB,'class',54,o0HB,b9HB,gg)
var cGIB=_oz(z,55,o0HB,b9HB,gg)
_(oFIB,cGIB)
cs.pop()
_(fCIB,oFIB)
cs.pop()
_(xAIB,fCIB)
return xAIB
}
t7HB.wxXCkey=2
_2z(z,49,e8HB,e,s,gg,t7HB,'item','index','label')
cs.pop()
cs.pop()
_(eTHB,a6HB)
cs.pop()
_(tSHB,eTHB)
cs.push("pages/quote/index.wxml:view:22:8")
var oHIB=_n('view')
_rz(z,oHIB,'class',56,e,s,gg)
cs.push("pages/quote/index.wxml:view:23:10")
var lIIB=_n('view')
_rz(z,lIIB,'class',57,e,s,gg)
var aJIB=_oz(z,58,e,s,gg)
_(lIIB,aJIB)
cs.pop()
_(oHIB,lIIB)
cs.push("pages/quote/index.wxml:view:24:10")
var tKIB=_mz(z,'view',['bindtap',59,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:view:24:51")
var eLIB=_n('view')
_rz(z,eLIB,'class',61,e,s,gg)
cs.pop()
_(tKIB,eLIB)
cs.push("pages/quote/index.wxml:text:24:101")
var bMIB=_n('text')
var oNIB=_oz(z,62,e,s,gg)
_(bMIB,oNIB)
cs.pop()
_(tKIB,bMIB)
cs.pop()
_(oHIB,tKIB)
cs.pop()
_(tSHB,oHIB)
cs.pop()
_(c8GB,tSHB)
cs.push("pages/quote/index.wxml:view:27:6")
var xOIB=_n('view')
_rz(z,xOIB,'class',63,e,s,gg)
cs.push("pages/quote/index.wxml:view:28:8")
var fQIB=_n('view')
_rz(z,fQIB,'class',64,e,s,gg)
var cRIB=_v()
_(fQIB,cRIB)
cs.push("pages/quote/index.wxml:view:29:10")
var hSIB=function(cUIB,oTIB,oVIB,gg){
cs.push("pages/quote/index.wxml:view:29:10")
var aXIB=_mz(z,'view',['bindtap',67,'class',1,'data-v',2],[],cUIB,oTIB,gg)
var tYIB=_oz(z,70,cUIB,oTIB,gg)
_(aXIB,tYIB)
cs.pop()
_(oVIB,aXIB)
return oVIB
}
_wp('pages/quote/index.wxml:view:29:10: wx:key="0" does not look like a valid key name.')
cRIB.wxXCkey=2
_2z(z,65,hSIB,e,s,gg,cRIB,'item','index','0')
cs.pop()
cs.push("pages/quote/index.wxml:view:30:10")
var eZIB=_mz(z,'view',['bindtap',71,'class',1],[],e,s,gg)
var b1IB=_oz(z,73,e,s,gg)
_(eZIB,b1IB)
cs.push("pages/quote/index.wxml:text:30:75")
var o2IB=_n('text')
_rz(z,o2IB,'class',74,e,s,gg)
var x3IB=_oz(z,75,e,s,gg)
_(o2IB,x3IB)
cs.pop()
_(eZIB,o2IB)
cs.pop()
_(fQIB,eZIB)
cs.pop()
_(xOIB,fQIB)
cs.push("pages/quote/index.wxml:view:32:8")
var o4IB=_n('view')
_rz(z,o4IB,'class',76,e,s,gg)
var f5IB=_v()
_(o4IB,f5IB)
if(_oz(z,77,e,s,gg)){f5IB.wxVkey=1
cs.push("pages/quote/index.wxml:view:33:10")
cs.push("pages/quote/index.wxml:view:33:10")
var c6IB=_n('view')
_rz(z,c6IB,'class',78,e,s,gg)
var h7IB=_v()
_(c6IB,h7IB)
cs.push("pages/quote/index.wxml:text:33:58")
var o8IB=function(o0IB,c9IB,lAJB,gg){
cs.push("pages/quote/index.wxml:text:33:58")
var tCJB=_n('text')
_rz(z,tCJB,'style',81,o0IB,c9IB,gg)
var eDJB=_oz(z,82,o0IB,c9IB,gg)
_(tCJB,eDJB)
cs.pop()
_(lAJB,tCJB)
return lAJB
}
h7IB.wxXCkey=2
_2z(z,79,o8IB,e,s,gg,h7IB,'item','index','text')
cs.pop()
cs.pop()
_(f5IB,c6IB)
cs.pop()
}
else{f5IB.wxVkey=2
cs.push("pages/quote/index.wxml:view:34:10")
cs.push("pages/quote/index.wxml:view:34:10")
var bEJB=_n('view')
_rz(z,bEJB,'class',83,e,s,gg)
var oFJB=_oz(z,84,e,s,gg)
_(bEJB,oFJB)
cs.pop()
_(f5IB,bEJB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:35:10")
var xGJB=_mz(z,'view',['ariaLabel',85,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:35:85")
var oHJB=_mz(z,'image',['class',88,'src',1],[],e,s,gg)
cs.pop()
_(xGJB,oHJB)
cs.pop()
_(o4IB,xGJB)
f5IB.wxXCkey=1
cs.pop()
_(xOIB,o4IB)
cs.push("pages/quote/index.wxml:view:37:8")
var fIJB=_n('view')
_rz(z,fIJB,'class',90,e,s,gg)
cs.push("pages/quote/index.wxml:canvas:38:10")
var hKJB=_mz(z,'canvas',['bindtouchcancel',91,'bindtouchend',1,'bindtouchstart',2,'catchtouchmove',3,'class',4,'id',5,'type',6],[],e,s,gg)
cs.pop()
_(fIJB,hKJB)
var cJJB=_v()
_(fIJB,cJJB)
if(_oz(z,98,e,s,gg)){cJJB.wxVkey=1
cs.push("pages/quote/index.wxml:view:39:10")
cs.push("pages/quote/index.wxml:view:39:10")
var oLJB=_n('view')
_rz(z,oLJB,'class',99,e,s,gg)
cs.push("pages/quote/index.wxml:view:39:78")
var oNJB=_n('view')
var lOJB=_oz(z,100,e,s,gg)
_(oNJB,lOJB)
cs.pop()
_(oLJB,oNJB)
var cMJB=_v()
_(oLJB,cMJB)
if(_oz(z,101,e,s,gg)){cMJB.wxVkey=1
cs.push("pages/quote/index.wxml:view:40:12")
cs.push("pages/quote/index.wxml:view:40:12")
var aPJB=_mz(z,'view',['bindtap',102,'class',1],[],e,s,gg)
var tQJB=_oz(z,104,e,s,gg)
_(aPJB,tQJB)
cs.pop()
_(cMJB,aPJB)
cs.pop()
}
cMJB.wxXCkey=1
cs.pop()
_(cJJB,oLJB)
cs.pop()
}
cJJB.wxXCkey=1
cs.pop()
_(xOIB,fIJB)
cs.push("pages/quote/index.wxml:view:43:8")
var eRJB=_n('view')
_rz(z,eRJB,'class',105,e,s,gg)
cs.push("pages/quote/index.wxml:view:44:10")
var oTJB=_n('view')
_rz(z,oTJB,'class',106,e,s,gg)
cs.push("pages/quote/index.wxml:text:44:75")
var xUJB=_n('text')
_rz(z,xUJB,'class',107,e,s,gg)
var oVJB=_oz(z,108,e,s,gg)
_(xUJB,oVJB)
cs.pop()
_(oTJB,xUJB)
cs.push("pages/quote/index.wxml:text:44:114")
var fWJB=_n('text')
_rz(z,fWJB,'class',109,e,s,gg)
var cXJB=_oz(z,110,e,s,gg)
_(fWJB,cXJB)
cs.pop()
_(oTJB,fWJB)
cs.pop()
_(eRJB,oTJB)
var bSJB=_v()
_(eRJB,bSJB)
if(_oz(z,111,e,s,gg)){bSJB.wxVkey=1
cs.push("pages/quote/index.wxml:view:45:10")
cs.push("pages/quote/index.wxml:view:45:10")
var hYJB=_n('view')
_rz(z,hYJB,'class',112,e,s,gg)
cs.push("pages/quote/index.wxml:view:46:12")
var oZJB=_n('view')
_rz(z,oZJB,'class',113,e,s,gg)
var c1JB=_oz(z,114,e,s,gg)
_(oZJB,c1JB)
cs.pop()
_(hYJB,oZJB)
cs.pop()
_(bSJB,hYJB)
cs.pop()
}
bSJB.wxXCkey=1
cs.pop()
_(xOIB,eRJB)
var oPIB=_v()
_(xOIB,oPIB)
if(_oz(z,115,e,s,gg)){oPIB.wxVkey=1
cs.push("pages/quote/index.wxml:view:49:8")
cs.push("pages/quote/index.wxml:view:49:8")
var o2JB=_n('view')
_rz(z,o2JB,'class',116,e,s,gg)
cs.push("pages/quote/index.wxml:view:50:10")
var a4JB=_mz(z,'view',['bindtap',117,'class',1],[],e,s,gg)
var t5JB=_oz(z,119,e,s,gg)
_(a4JB,t5JB)
cs.pop()
_(o2JB,a4JB)
cs.push("pages/quote/index.wxml:view:51:10")
var e6JB=_mz(z,'view',['bindtap',120,'class',1],[],e,s,gg)
var b7JB=_oz(z,122,e,s,gg)
_(e6JB,b7JB)
cs.pop()
_(o2JB,e6JB)
var l3JB=_v()
_(o2JB,l3JB)
if(_oz(z,123,e,s,gg)){l3JB.wxVkey=1
cs.push("pages/quote/index.wxml:view:52:10")
cs.push("pages/quote/index.wxml:view:52:10")
var o8JB=_mz(z,'view',['bindtap',124,'class',1],[],e,s,gg)
var x9JB=_oz(z,126,e,s,gg)
_(o8JB,x9JB)
cs.pop()
_(l3JB,o8JB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:53:10")
var o0JB=_n('view')
_rz(z,o0JB,'class',127,e,s,gg)
cs.pop()
_(o2JB,o0JB)
cs.push("pages/quote/index.wxml:view:54:10")
var fAKB=_mz(z,'view',['bindtap',128,'class',1,'data-v',2],[],e,s,gg)
var cBKB=_oz(z,131,e,s,gg)
_(fAKB,cBKB)
cs.pop()
_(o2JB,fAKB)
cs.push("pages/quote/index.wxml:view:55:10")
var hCKB=_mz(z,'view',['bindtap',132,'class',1,'data-v',2],[],e,s,gg)
var oDKB=_oz(z,135,e,s,gg)
_(hCKB,oDKB)
cs.pop()
_(o2JB,hCKB)
cs.push("pages/quote/index.wxml:view:56:10")
var cEKB=_n('view')
_rz(z,cEKB,'class',136,e,s,gg)
cs.push("pages/quote/index.wxml:view:57:12")
var oFKB=_mz(z,'view',['bindtap',137,'class',1,'data-v',2],[],e,s,gg)
var lGKB=_oz(z,140,e,s,gg)
_(oFKB,lGKB)
cs.pop()
_(cEKB,oFKB)
cs.push("pages/quote/index.wxml:view:57:71")
var aHKB=_mz(z,'view',['bindtap',141,'class',1,'data-v',2],[],e,s,gg)
var tIKB=_oz(z,144,e,s,gg)
_(aHKB,tIKB)
cs.pop()
_(cEKB,aHKB)
cs.pop()
_(o2JB,cEKB)
l3JB.wxXCkey=1
cs.pop()
_(oPIB,o2JB)
cs.pop()
}
oPIB.wxXCkey=1
cs.pop()
_(c8GB,xOIB)
cs.push("pages/quote/index.wxml:view:61:6")
var eJKB=_n('view')
_rz(z,eJKB,'class',145,e,s,gg)
cs.push("pages/quote/index.wxml:view:62:8")
var oLKB=_n('view')
_rz(z,oLKB,'class',146,e,s,gg)
var xMKB=_v()
_(oLKB,xMKB)
cs.push("pages/quote/index.wxml:view:63:10")
var oNKB=function(cPKB,fOKB,hQKB,gg){
cs.push("pages/quote/index.wxml:view:63:10")
var cSKB=_mz(z,'view',['bindtap',149,'class',1,'data-v',2],[],cPKB,fOKB,gg)
var oTKB=_oz(z,152,cPKB,fOKB,gg)
_(cSKB,oTKB)
cs.pop()
_(hQKB,cSKB)
return hQKB
}
_wp('pages/quote/index.wxml:view:63:10: wx:key="0" does not look like a valid key name.')
xMKB.wxXCkey=2
_2z(z,147,oNKB,e,s,gg,xMKB,'item','index','0')
cs.pop()
cs.push("pages/quote/index.wxml:view:64:10")
var lUKB=_n('view')
_rz(z,lUKB,'class',153,e,s,gg)
cs.pop()
_(oLKB,lUKB)
cs.push("pages/quote/index.wxml:view:64:36")
var aVKB=_mz(z,'view',['bindtap',154,'class',1],[],e,s,gg)
var tWKB=_oz(z,156,e,s,gg)
_(aVKB,tWKB)
cs.pop()
_(oLKB,aVKB)
cs.pop()
_(eJKB,oLKB)
var bKKB=_v()
_(eJKB,bKKB)
if(_oz(z,157,e,s,gg)){bKKB.wxVkey=1
cs.push("pages/quote/index.wxml:block:66:8")
var eXKB=_v()
_(bKKB,eXKB)
if(_oz(z,158,e,s,gg)){eXKB.wxVkey=1
cs.push("pages/quote/index.wxml:view:67:10")
cs.push("pages/quote/index.wxml:view:67:10")
var bYKB=_n('view')
_rz(z,bYKB,'class',159,e,s,gg)
cs.push("pages/quote/index.wxml:view:68:12")
var oZKB=_n('view')
_rz(z,oZKB,'class',160,e,s,gg)
cs.push("pages/quote/index.wxml:text:68:40")
var x1KB=_n('text')
_rz(z,x1KB,'class',161,e,s,gg)
var o2KB=_oz(z,162,e,s,gg)
_(x1KB,o2KB)
cs.pop()
_(oZKB,x1KB)
cs.push("pages/quote/index.wxml:text:68:86")
var f3KB=_n('text')
_rz(z,f3KB,'class',163,e,s,gg)
var c4KB=_oz(z,164,e,s,gg)
_(f3KB,c4KB)
cs.pop()
_(oZKB,f3KB)
cs.push("pages/quote/index.wxml:text:68:144")
var h5KB=_n('text')
_rz(z,h5KB,'class',165,e,s,gg)
var o6KB=_oz(z,166,e,s,gg)
_(h5KB,o6KB)
cs.pop()
_(oZKB,h5KB)
cs.pop()
_(bYKB,oZKB)
cs.push("pages/quote/index.wxml:view:69:12")
var c7KB=_n('view')
_rz(z,c7KB,'class',167,e,s,gg)
cs.push("pages/quote/index.wxml:view:69:34")
var o8KB=_n('view')
_rz(z,o8KB,'style',168,e,s,gg)
cs.pop()
_(c7KB,o8KB)
cs.pop()
_(bYKB,c7KB)
cs.pop()
_(eXKB,bYKB)
cs.pop()
}
else{eXKB.wxVkey=2
cs.push("pages/quote/index.wxml:view:71:10")
cs.push("pages/quote/index.wxml:view:71:10")
var l9KB=_n('view')
_rz(z,l9KB,'class',169,e,s,gg)
cs.push("pages/quote/index.wxml:view:71:52")
var a0KB=_n('view')
_rz(z,a0KB,'class',170,e,s,gg)
cs.push("pages/quote/index.wxml:view:71:74")
var tALB=_n('view')
_rz(z,tALB,'class',171,e,s,gg)
cs.pop()
_(a0KB,tALB)
cs.push("pages/quote/index.wxml:text:72:12")
var eBLB=_n('text')
var bCLB=_oz(z,172,e,s,gg)
_(eBLB,bCLB)
cs.pop()
_(a0KB,eBLB)
cs.pop()
_(l9KB,a0KB)
cs.push("pages/quote/index.wxml:text:72:89")
var oDLB=_mz(z,'text',['bindtap',173,'class',1],[],e,s,gg)
var xELB=_oz(z,175,e,s,gg)
_(oDLB,xELB)
cs.pop()
_(l9KB,oDLB)
cs.pop()
_(eXKB,l9KB)
cs.pop()
}
cs.push("pages/quote/index.wxml:view:73:10")
var oFLB=_n('view')
_rz(z,oFLB,'class',176,e,s,gg)
var fGLB=_v()
_(oFLB,fGLB)
cs.push("pages/quote/index.wxml:view:74:12")
var cHLB=function(oJLB,hILB,cKLB,gg){
cs.push("pages/quote/index.wxml:view:74:12")
var lMLB=_n('view')
_rz(z,lMLB,'class',179,oJLB,hILB,gg)
cs.push("pages/quote/index.wxml:view:75:14")
var aNLB=_n('view')
_rz(z,aNLB,'class',180,oJLB,hILB,gg)
cs.push("pages/quote/index.wxml:view:75:36")
var tOLB=_mz(z,'view',['class',181,'style',1],[],oJLB,hILB,gg)
cs.pop()
_(aNLB,tOLB)
cs.push("pages/quote/index.wxml:text:75:95")
var ePLB=_n('text')
_rz(z,ePLB,'class',183,oJLB,hILB,gg)
var bQLB=_oz(z,184,oJLB,hILB,gg)
_(ePLB,bQLB)
cs.pop()
_(aNLB,ePLB)
cs.push("pages/quote/index.wxml:text:76:14")
var oRLB=_n('text')
_rz(z,oRLB,'class',185,oJLB,hILB,gg)
var xSLB=_oz(z,186,oJLB,hILB,gg)
_(oRLB,xSLB)
cs.pop()
_(aNLB,oRLB)
cs.push("pages/quote/index.wxml:text:76:61")
var oTLB=_n('text')
_rz(z,oTLB,'class',187,oJLB,hILB,gg)
var fULB=_oz(z,188,oJLB,hILB,gg)
_(oTLB,fULB)
cs.pop()
_(aNLB,oTLB)
cs.pop()
_(lMLB,aNLB)
cs.push("pages/quote/index.wxml:view:77:14")
var cVLB=_n('view')
_rz(z,cVLB,'class',189,oJLB,hILB,gg)
cs.push("pages/quote/index.wxml:view:77:36")
var hWLB=_mz(z,'view',['class',190,'style',1],[],oJLB,hILB,gg)
cs.pop()
_(cVLB,hWLB)
cs.push("pages/quote/index.wxml:text:77:95")
var oXLB=_n('text')
_rz(z,oXLB,'class',192,oJLB,hILB,gg)
var cYLB=_oz(z,193,oJLB,hILB,gg)
_(oXLB,cYLB)
cs.pop()
_(cVLB,oXLB)
cs.push("pages/quote/index.wxml:text:78:14")
var oZLB=_n('text')
_rz(z,oZLB,'class',194,oJLB,hILB,gg)
var l1LB=_oz(z,195,oJLB,hILB,gg)
_(oZLB,l1LB)
cs.pop()
_(cVLB,oZLB)
cs.push("pages/quote/index.wxml:text:78:61")
var a2LB=_n('text')
_rz(z,a2LB,'class',196,oJLB,hILB,gg)
var t3LB=_oz(z,197,oJLB,hILB,gg)
_(a2LB,t3LB)
cs.pop()
_(cVLB,a2LB)
cs.pop()
_(lMLB,cVLB)
cs.pop()
_(cKLB,lMLB)
return cKLB
}
fGLB.wxXCkey=2
_2z(z,177,cHLB,e,s,gg,fGLB,'item','index','id')
cs.pop()
cs.pop()
_(bKKB,oFLB)
cs.push("pages/quote/index.wxml:view:81:10")
var e4LB=_n('view')
_rz(z,e4LB,'class',198,e,s,gg)
var b5LB=_oz(z,199,e,s,gg)
_(e4LB,b5LB)
cs.pop()
_(bKKB,e4LB)
eXKB.wxXCkey=1
cs.pop()
}
else if(_oz(z,200,e,s,gg)){bKKB.wxVkey=2
cs.push("pages/quote/index.wxml:block:83:8")
cs.push("pages/quote/index.wxml:view:84:10")
var x7LB=_n('view')
_rz(z,x7LB,'class',201,e,s,gg)
cs.push("pages/quote/index.wxml:text:84:42")
var o8LB=_n('text')
_rz(z,o8LB,'class',202,e,s,gg)
var f9LB=_oz(z,203,e,s,gg)
_(o8LB,f9LB)
cs.pop()
_(x7LB,o8LB)
cs.push("pages/quote/index.wxml:view:85:12")
var c0LB=_n('view')
_rz(z,c0LB,'class',204,e,s,gg)
var hAMB=_v()
_(c0LB,hAMB)
cs.push("pages/quote/index.wxml:view:85:30")
var oBMB=function(oDMB,cCMB,lEMB,gg){
cs.push("pages/quote/index.wxml:view:85:30")
var tGMB=_mz(z,'view',['bindtap',207,'class',1,'data-v',2],[],oDMB,cCMB,gg)
var eHMB=_oz(z,210,oDMB,cCMB,gg)
_(tGMB,eHMB)
cs.pop()
_(lEMB,tGMB)
return lEMB
}
_wp('pages/quote/index.wxml:view:85:30: wx:key="0" does not look like a valid key name.')
hAMB.wxXCkey=2
_2z(z,205,oBMB,e,s,gg,hAMB,'item','index','0')
cs.pop()
cs.pop()
_(x7LB,c0LB)
cs.pop()
_(bKKB,x7LB)
cs.push("pages/quote/index.wxml:view:87:10")
var bIMB=_n('view')
_rz(z,bIMB,'class',211,e,s,gg)
cs.push("pages/quote/index.wxml:text:87:42")
var oJMB=_n('text')
var xKMB=_oz(z,212,e,s,gg)
_(oJMB,xKMB)
cs.pop()
_(bIMB,oJMB)
cs.push("pages/quote/index.wxml:text:87:67")
var oLMB=_n('text')
var fMMB=_oz(z,213,e,s,gg)
_(oLMB,fMMB)
cs.pop()
_(bIMB,oLMB)
cs.push("pages/quote/index.wxml:text:87:89")
var cNMB=_n('text')
var hOMB=_oz(z,214,e,s,gg)
_(cNMB,hOMB)
cs.pop()
_(bIMB,cNMB)
cs.push("pages/quote/index.wxml:text:87:111")
var oPMB=_n('text')
var cQMB=_oz(z,215,e,s,gg)
_(oPMB,cQMB)
cs.pop()
_(bIMB,oPMB)
cs.pop()
_(bKKB,bIMB)
var oRMB=_v()
_(bKKB,oRMB)
cs.push("pages/quote/index.wxml:view:88:10")
var lSMB=function(tUMB,aTMB,eVMB,gg){
cs.push("pages/quote/index.wxml:view:88:10")
var oXMB=_n('view')
_rz(z,oXMB,'class',218,tUMB,aTMB,gg)
cs.push("pages/quote/index.wxml:text:88:67")
var xYMB=_n('text')
_rz(z,xYMB,'class',219,tUMB,aTMB,gg)
var oZMB=_oz(z,220,tUMB,aTMB,gg)
_(xYMB,oZMB)
cs.pop()
_(oXMB,xYMB)
cs.push("pages/quote/index.wxml:text:88:107")
var f1MB=_n('text')
_rz(z,f1MB,'class',221,tUMB,aTMB,gg)
var c2MB=_oz(z,222,tUMB,aTMB,gg)
_(f1MB,c2MB)
cs.pop()
_(oXMB,f1MB)
cs.push("pages/quote/index.wxml:text:88:156")
var h3MB=_n('text')
var o4MB=_oz(z,223,tUMB,aTMB,gg)
_(h3MB,o4MB)
cs.pop()
_(oXMB,h3MB)
cs.push("pages/quote/index.wxml:text:88:184")
var c5MB=_n('text')
_rz(z,c5MB,'class',224,tUMB,aTMB,gg)
var o6MB=_oz(z,225,tUMB,aTMB,gg)
_(c5MB,o6MB)
cs.pop()
_(oXMB,c5MB)
cs.pop()
_(eVMB,oXMB)
return eVMB
}
oRMB.wxXCkey=2
_2z(z,216,lSMB,e,s,gg,oRMB,'item','index','seq')
cs.pop()
var o6LB=_v()
_(bKKB,o6LB)
if(_oz(z,226,e,s,gg)){o6LB.wxVkey=1
cs.push("pages/quote/index.wxml:view:89:10")
cs.push("pages/quote/index.wxml:view:89:10")
var l7MB=_n('view')
_rz(z,l7MB,'class',227,e,s,gg)
cs.push("pages/quote/index.wxml:view:89:56")
var a8MB=_n('view')
_rz(z,a8MB,'class',228,e,s,gg)
var t9MB=_oz(z,229,e,s,gg)
_(a8MB,t9MB)
cs.pop()
_(l7MB,a8MB)
cs.push("pages/quote/index.wxml:view:90:12")
var e0MB=_n('view')
var bANB=_oz(z,230,e,s,gg)
_(e0MB,bANB)
cs.pop()
_(l7MB,e0MB)
cs.push("pages/quote/index.wxml:view:90:55")
var oBNB=_mz(z,'view',['bindtap',231,'class',1],[],e,s,gg)
var xCNB=_oz(z,233,e,s,gg)
_(oBNB,xCNB)
cs.pop()
_(l7MB,oBNB)
cs.pop()
_(o6LB,l7MB)
cs.pop()
}
else{o6LB.wxVkey=2
cs.push("pages/quote/index.wxml:view:91:10")
cs.push("pages/quote/index.wxml:view:91:10")
var oDNB=_n('view')
_rz(z,oDNB,'class',234,e,s,gg)
var fENB=_oz(z,235,e,s,gg)
_(oDNB,fENB)
cs.pop()
_(o6LB,oDNB)
cs.pop()
}
o6LB.wxXCkey=1
cs.pop()
}
else{bKKB.wxVkey=3
cs.push("pages/quote/index.wxml:block:93:8")
cs.push("pages/quote/index.wxml:view:94:10")
var cFNB=_n('view')
_rz(z,cFNB,'class',236,e,s,gg)
cs.push("pages/quote/index.wxml:view:95:12")
var hGNB=_n('view')
_rz(z,hGNB,'class',237,e,s,gg)
cs.push("pages/quote/index.wxml:text:95:34")
var oHNB=_n('text')
_rz(z,oHNB,'class',238,e,s,gg)
var cINB=_oz(z,239,e,s,gg)
_(oHNB,cINB)
cs.pop()
_(hGNB,oHNB)
cs.push("pages/quote/index.wxml:text:95:75")
var oJNB=_n('text')
_rz(z,oJNB,'class',240,e,s,gg)
var lKNB=_oz(z,241,e,s,gg)
_(oJNB,lKNB)
cs.pop()
_(hGNB,oJNB)
cs.pop()
_(cFNB,hGNB)
cs.push("pages/quote/index.wxml:view:96:12")
var aLNB=_n('view')
_rz(z,aLNB,'class',242,e,s,gg)
var tMNB=_oz(z,243,e,s,gg)
_(aLNB,tMNB)
cs.pop()
_(cFNB,aLNB)
cs.push("pages/quote/index.wxml:view:97:12")
var eNNB=_n('view')
_rz(z,eNNB,'class',244,e,s,gg)
var bONB=_v()
_(eNNB,bONB)
cs.push("pages/quote/index.wxml:view:97:38")
var oPNB=function(oRNB,xQNB,fSNB,gg){
cs.push("pages/quote/index.wxml:view:97:38")
var hUNB=_n('view')
cs.push("pages/quote/index.wxml:view:97:81")
var oVNB=_n('view')
_rz(z,oVNB,'class',247,oRNB,xQNB,gg)
var cWNB=_oz(z,248,oRNB,xQNB,gg)
_(oVNB,cWNB)
cs.pop()
_(hUNB,oVNB)
cs.push("pages/quote/index.wxml:view:97:124")
var oXNB=_n('view')
_rz(z,oXNB,'class',249,oRNB,xQNB,gg)
var lYNB=_oz(z,250,oRNB,xQNB,gg)
_(oXNB,lYNB)
cs.pop()
_(hUNB,oXNB)
cs.pop()
_(fSNB,hUNB)
return fSNB
}
bONB.wxXCkey=2
_2z(z,245,oPNB,e,s,gg,bONB,'item','index','k')
cs.pop()
cs.pop()
_(cFNB,eNNB)
cs.push("pages/quote/index.wxml:view:98:12")
var aZNB=_n('view')
_rz(z,aZNB,'class',251,e,s,gg)
var t1NB=_oz(z,252,e,s,gg)
_(aZNB,t1NB)
cs.pop()
_(cFNB,aZNB)
cs.pop()
_(bKKB,cFNB)
cs.pop()
}
bKKB.wxXCkey=1
cs.pop()
_(c8GB,eJKB)
cs.push("pages/quote/index.wxml:view:102:6")
var e2NB=_n('view')
_rz(z,e2NB,'class',253,e,s,gg)
cs.pop()
_(c8GB,e2NB)
cs.push("pages/quote/index.wxml:view:102:37")
var b3NB=_n('view')
_rz(z,b3NB,'style',254,e,s,gg)
cs.pop()
_(c8GB,b3NB)
cs.push("pages/quote/index.wxml:view:103:6")
var o4NB=_n('view')
_rz(z,o4NB,'class',255,e,s,gg)
cs.push("pages/quote/index.wxml:view:104:8")
var o6NB=_mz(z,'view',['bindtap',256,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:104:49")
var f7NB=_mz(z,'image',['class',258,'src',1],[],e,s,gg)
cs.pop()
_(o6NB,f7NB)
cs.push("pages/quote/index.wxml:text:104:128")
var c8NB=_n('text')
var h9NB=_oz(z,260,e,s,gg)
_(c8NB,h9NB)
cs.pop()
_(o6NB,c8NB)
cs.pop()
_(o4NB,o6NB)
cs.push("pages/quote/index.wxml:view:105:8")
var o0NB=_mz(z,'view',['bindtap',261,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:105:51")
var cAOB=_mz(z,'image',['class',263,'src',1],[],e,s,gg)
cs.pop()
_(o0NB,cAOB)
cs.push("pages/quote/index.wxml:text:105:97")
var oBOB=_n('text')
var lCOB=_oz(z,265,e,s,gg)
_(oBOB,lCOB)
cs.pop()
_(o0NB,oBOB)
cs.pop()
_(o4NB,o0NB)
cs.push("pages/quote/index.wxml:view:106:8")
var aDOB=_mz(z,'view',['bindtap',266,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:106:53")
var tEOB=_mz(z,'image',['class',268,'src',1],[],e,s,gg)
cs.pop()
_(aDOB,tEOB)
cs.push("pages/quote/index.wxml:text:106:98")
var eFOB=_n('text')
var bGOB=_oz(z,270,e,s,gg)
_(eFOB,bGOB)
cs.pop()
_(aDOB,eFOB)
cs.pop()
_(o4NB,aDOB)
cs.push("pages/quote/index.wxml:view:107:8")
var oHOB=_mz(z,'view',['bindtap',271,'class',1],[],e,s,gg)
cs.push("pages/quote/index.wxml:image:107:53")
var xIOB=_mz(z,'image',['class',273,'src',1],[],e,s,gg)
cs.pop()
_(oHOB,xIOB)
cs.push("pages/quote/index.wxml:text:107:102")
var oJOB=_n('text')
var fKOB=_oz(z,275,e,s,gg)
_(oJOB,fKOB)
cs.pop()
_(oHOB,oJOB)
cs.pop()
_(o4NB,oHOB)
var x5NB=_v()
_(o4NB,x5NB)
if(_oz(z,276,e,s,gg)){x5NB.wxVkey=1
cs.push("pages/quote/index.wxml:view:108:8")
cs.push("pages/quote/index.wxml:view:108:8")
var cLOB=_mz(z,'view',['bindtap',277,'class',1],[],e,s,gg)
var hMOB=_oz(z,279,e,s,gg)
_(cLOB,hMOB)
cs.pop()
_(x5NB,cLOB)
cs.pop()
}
else{x5NB.wxVkey=2
cs.push("pages/quote/index.wxml:view:109:8")
cs.push("pages/quote/index.wxml:view:109:8")
var oNOB=_mz(z,'view',['bindtap',280,'class',1],[],e,s,gg)
var cOOB=_oz(z,282,e,s,gg)
_(oNOB,cOOB)
cs.pop()
_(x5NB,oNOB)
cs.pop()
}
x5NB.wxXCkey=1
cs.pop()
_(c8GB,o4NB)
cs.pop()
}
c8GB.wxXCkey=1
cs.pop()
_(r,f7GB)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx_7()
cs.push("pages/research/index.wxml:view:1:1")
var lQOB=_n('view')
_rz(z,lQOB,'class',0,e,s,gg)
cs.push("pages/research/index.wxml:view:2:4")
var eTOB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/research/index.wxml:view:2:76")
var bUOB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/research/index.wxml:view:3:6")
var oVOB=_n('view')
_rz(z,oVOB,'class',5,e,s,gg)
var xWOB=_oz(z,6,e,s,gg)
_(oVOB,xWOB)
cs.pop()
_(bUOB,oVOB)
cs.push("pages/research/index.wxml:view:3:41")
var oXOB=_n('view')
_rz(z,oXOB,'class',7,e,s,gg)
var fYOB=_oz(z,8,e,s,gg)
_(oXOB,fYOB)
cs.pop()
_(bUOB,oXOB)
cs.push("pages/research/index.wxml:view:3:80")
var cZOB=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
cs.push("pages/research/index.wxml:image:3:114")
var h1OB=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
cs.pop()
_(cZOB,h1OB)
cs.pop()
_(bUOB,cZOB)
cs.pop()
_(eTOB,bUOB)
cs.pop()
_(lQOB,eTOB)
cs.push("pages/research/index.wxml:view:5:4")
var o2OB=_n('view')
_rz(z,o2OB,'class',13,e,s,gg)
var c3OB=_v()
_(o2OB,c3OB)
cs.push("pages/research/index.wxml:view:5:28")
var o4OB=function(a6OB,l5OB,t7OB,gg){
cs.push("pages/research/index.wxml:view:5:28")
var b9OB=_mz(z,'view',['bindtap',16,'class',1,'data-v',2],[],a6OB,l5OB,gg)
var o0OB=_oz(z,19,a6OB,l5OB,gg)
_(b9OB,o0OB)
cs.pop()
_(t7OB,b9OB)
return t7OB
}
_wp('pages/research/index.wxml:view:5:28: wx:key="0" does not look like a valid key name.')
c3OB.wxXCkey=2
_2z(z,14,o4OB,e,s,gg,c3OB,'item','index','0')
cs.pop()
cs.pop()
_(lQOB,o2OB)
var aROB=_v()
_(lQOB,aROB)
if(_oz(z,20,e,s,gg)){aROB.wxVkey=1
cs.push("pages/research/index.wxml:view:6:4")
cs.push("pages/research/index.wxml:view:6:4")
var xAPB=_n('view')
_rz(z,xAPB,'class',21,e,s,gg)
var oBPB=_oz(z,22,e,s,gg)
_(xAPB,oBPB)
cs.push("pages/research/index.wxml:text:6:56")
var fCPB=_mz(z,'text',['bindtap',23,'class',1],[],e,s,gg)
var cDPB=_oz(z,25,e,s,gg)
_(fCPB,cDPB)
cs.pop()
_(xAPB,fCPB)
cs.pop()
_(aROB,xAPB)
cs.pop()
}
var tSOB=_v()
_(lQOB,tSOB)
if(_oz(z,26,e,s,gg)){tSOB.wxVkey=1
cs.push("pages/research/index.wxml:view:7:4")
cs.push("pages/research/index.wxml:view:7:4")
var hEPB=_n('view')
_rz(z,hEPB,'class',27,e,s,gg)
var oFPB=_oz(z,28,e,s,gg)
_(hEPB,oFPB)
cs.pop()
_(tSOB,hEPB)
cs.pop()
}
else if(_oz(z,29,e,s,gg)){tSOB.wxVkey=2
cs.push("pages/research/index.wxml:block:8:4")
cs.push("pages/research/index.wxml:view:9:6")
var cGPB=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
cs.push("pages/research/index.wxml:image:9:52")
var oHPB=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
cs.pop()
_(cGPB,oHPB)
cs.push("pages/research/index.wxml:view:9:104")
var lIPB=_n('view')
_rz(z,lIPB,'class',34,e,s,gg)
var aJPB=_oz(z,35,e,s,gg)
_(lIPB,aJPB)
cs.pop()
_(cGPB,lIPB)
cs.push("pages/research/index.wxml:view:9:162")
var tKPB=_n('view')
_rz(z,tKPB,'class',36,e,s,gg)
var eLPB=_oz(z,37,e,s,gg)
_(tKPB,eLPB)
cs.pop()
_(cGPB,tKPB)
cs.push("pages/research/index.wxml:image:9:207")
var bMPB=_mz(z,'image',['class',38,'src',1],[],e,s,gg)
cs.pop()
_(cGPB,bMPB)
cs.pop()
_(tSOB,cGPB)
cs.push("pages/research/index.wxml:view:10:6")
var oNPB=_n('view')
_rz(z,oNPB,'class',40,e,s,gg)
cs.push("pages/research/index.wxml:view:11:8")
var xOPB=_n('view')
_rz(z,xOPB,'class',41,e,s,gg)
var oPPB=_oz(z,42,e,s,gg)
_(xOPB,oPPB)
cs.push("pages/research/index.wxml:text:11:40")
var fQPB=_mz(z,'text',['bindtap',43,'class',1],[],e,s,gg)
var cRPB=_oz(z,45,e,s,gg)
_(fQPB,cRPB)
cs.pop()
_(xOPB,fQPB)
cs.pop()
_(oNPB,xOPB)
cs.push("pages/research/index.wxml:view:12:8")
var hSPB=_n('view')
_rz(z,hSPB,'class',46,e,s,gg)
var oTPB=_v()
_(hSPB,oTPB)
cs.push("pages/research/index.wxml:view:12:34")
var cUPB=function(lWPB,oVPB,aXPB,gg){
cs.push("pages/research/index.wxml:view:12:34")
var eZPB=_mz(z,'view',['bindtap',49,'class',1,'data-v',2],[],lWPB,oVPB,gg)
cs.push("pages/research/index.wxml:view:13:10")
var b1PB=_n('view')
_rz(z,b1PB,'class',52,lWPB,oVPB,gg)
var o2PB=_oz(z,53,lWPB,oVPB,gg)
_(b1PB,o2PB)
cs.pop()
_(eZPB,b1PB)
cs.push("pages/research/index.wxml:view:13:60")
var x3PB=_n('view')
_rz(z,x3PB,'class',54,lWPB,oVPB,gg)
var o4PB=_oz(z,55,lWPB,oVPB,gg)
_(x3PB,o4PB)
cs.pop()
_(eZPB,x3PB)
cs.push("pages/research/index.wxml:view:13:128")
var f5PB=_n('view')
_rz(z,f5PB,'class',56,lWPB,oVPB,gg)
var c6PB=_oz(z,57,lWPB,oVPB,gg)
_(f5PB,c6PB)
cs.pop()
_(eZPB,f5PB)
cs.pop()
_(aXPB,eZPB)
return aXPB
}
oTPB.wxXCkey=2
_2z(z,47,cUPB,e,s,gg,oTPB,'item','index','symbol')
cs.pop()
cs.pop()
_(oNPB,hSPB)
cs.push("pages/research/index.wxml:view:15:8")
var h7PB=_n('view')
_rz(z,h7PB,'class',58,e,s,gg)
var o8PB=_oz(z,59,e,s,gg)
_(h7PB,o8PB)
cs.pop()
_(oNPB,h7PB)
cs.pop()
_(tSOB,oNPB)
cs.push("pages/research/index.wxml:view:17:6")
var c9PB=_n('view')
_rz(z,c9PB,'class',60,e,s,gg)
cs.push("pages/research/index.wxml:view:18:8")
var lAQB=_n('view')
_rz(z,lAQB,'class',61,e,s,gg)
var aBQB=_oz(z,62,e,s,gg)
_(lAQB,aBQB)
cs.push("pages/research/index.wxml:text:18:40")
var tCQB=_n('text')
_rz(z,tCQB,'class',63,e,s,gg)
var eDQB=_oz(z,64,e,s,gg)
_(tCQB,eDQB)
cs.pop()
_(lAQB,tCQB)
cs.pop()
_(c9PB,lAQB)
cs.push("pages/research/index.wxml:view:19:8")
var bEQB=_n('view')
_rz(z,bEQB,'class',65,e,s,gg)
cs.push("pages/research/index.wxml:view:19:46")
var oFQB=_n('view')
_rz(z,oFQB,'class',66,e,s,gg)
var xGQB=_oz(z,67,e,s,gg)
_(oFQB,xGQB)
cs.pop()
_(bEQB,oFQB)
cs.push("pages/research/index.wxml:view:19:78")
var oHQB=_n('view')
_rz(z,oHQB,'class',68,e,s,gg)
var fIQB=_oz(z,69,e,s,gg)
_(oHQB,fIQB)
cs.pop()
_(bEQB,oHQB)
cs.push("pages/research/index.wxml:view:19:109")
var cJQB=_n('view')
_rz(z,cJQB,'class',70,e,s,gg)
var hKQB=_oz(z,71,e,s,gg)
_(cJQB,hKQB)
cs.pop()
_(bEQB,cJQB)
cs.push("pages/research/index.wxml:view:19:147")
var oLQB=_n('view')
_rz(z,oLQB,'class',72,e,s,gg)
var cMQB=_oz(z,73,e,s,gg)
_(oLQB,cMQB)
cs.pop()
_(bEQB,oLQB)
cs.pop()
_(c9PB,bEQB)
var oNQB=_v()
_(c9PB,oNQB)
cs.push("pages/research/index.wxml:view:20:8")
var lOQB=function(tQQB,aPQB,eRQB,gg){
cs.push("pages/research/index.wxml:view:20:8")
var oTQB=_n('view')
_rz(z,oTQB,'class',76,tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:view:21:10")
var oVQB=_mz(z,'view',['bindtap',77,'class',1,'data-v',2],[],tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:view:22:12")
var fWQB=_n('view')
_rz(z,fWQB,'class',80,tQQB,aPQB,gg)
var cXQB=_oz(z,81,tQQB,aPQB,gg)
_(fWQB,cXQB)
cs.pop()
_(oVQB,fWQB)
cs.push("pages/research/index.wxml:view:23:12")
var hYQB=_n('view')
_rz(z,hYQB,'class',82,tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:view:24:14")
var oZQB=_n('view')
_rz(z,oZQB,'class',83,tQQB,aPQB,gg)
var c1QB=_oz(z,84,tQQB,aPQB,gg)
_(oZQB,c1QB)
cs.pop()
_(hYQB,oZQB)
cs.push("pages/research/index.wxml:view:24:62")
var o2QB=_n('view')
_rz(z,o2QB,'class',85,tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:text:24:83")
var l3QB=_n('text')
_rz(z,l3QB,'class',86,tQQB,aPQB,gg)
var a4QB=_oz(z,87,tQQB,aPQB,gg)
_(l3QB,a4QB)
cs.pop()
_(o2QB,l3QB)
var t5QB=_oz(z,88,tQQB,aPQB,gg)
_(o2QB,t5QB)
cs.pop()
_(hYQB,o2QB)
cs.pop()
_(oVQB,hYQB)
cs.push("pages/research/index.wxml:view:26:12")
var e6QB=_n('view')
_rz(z,e6QB,'class',89,tQQB,aPQB,gg)
var b7QB=_oz(z,90,tQQB,aPQB,gg)
_(e6QB,b7QB)
cs.pop()
_(oVQB,e6QB)
cs.push("pages/research/index.wxml:view:26:69")
var o8QB=_n('view')
_rz(z,o8QB,'class',91,tQQB,aPQB,gg)
var x9QB=_oz(z,92,tQQB,aPQB,gg)
_(o8QB,x9QB)
cs.pop()
_(oVQB,o8QB)
cs.push("pages/research/index.wxml:view:27:12")
var o0QB=_n('view')
_rz(z,o0QB,'class',93,tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:text:27:39")
var fARB=_n('text')
_rz(z,fARB,'class',94,tQQB,aPQB,gg)
var cBRB=_oz(z,95,tQQB,aPQB,gg)
_(fARB,cBRB)
cs.pop()
_(o0QB,fARB)
cs.pop()
_(oVQB,o0QB)
cs.pop()
_(oTQB,oVQB)
var xUQB=_v()
_(oTQB,xUQB)
if(_oz(z,96,tQQB,aPQB,gg)){xUQB.wxVkey=1
cs.push("pages/research/index.wxml:view:29:10")
cs.push("pages/research/index.wxml:view:29:10")
var hCRB=_n('view')
_rz(z,hCRB,'class',97,tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:view:30:12")
var oDRB=_n('view')
_rz(z,oDRB,'class',98,tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:text:30:34")
var cERB=_n('text')
var oFRB=_oz(z,99,tQQB,aPQB,gg)
_(cERB,oFRB)
cs.pop()
_(oDRB,cERB)
cs.push("pages/research/index.wxml:text:30:62")
var lGRB=_mz(z,'text',['bindtap',100,'class',1,'data-v',2],[],tQQB,aPQB,gg)
var aHRB=_oz(z,103,tQQB,aPQB,gg)
_(lGRB,aHRB)
cs.pop()
_(oDRB,lGRB)
cs.pop()
_(hCRB,oDRB)
cs.push("pages/research/index.wxml:view:31:12")
var tIRB=_n('view')
_rz(z,tIRB,'class',104,tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:view:31:38")
var eJRB=_n('view')
_rz(z,eJRB,'class',105,tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:view:31:57")
var bKRB=_n('view')
_rz(z,bKRB,'class',106,tQQB,aPQB,gg)
var oLRB=_oz(z,107,tQQB,aPQB,gg)
_(bKRB,oLRB)
cs.pop()
_(eJRB,bKRB)
var xMRB=_oz(z,108,tQQB,aPQB,gg)
_(eJRB,xMRB)
cs.pop()
_(tIRB,eJRB)
cs.push("pages/research/index.wxml:view:31:118")
var oNRB=_n('view')
_rz(z,oNRB,'class',109,tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:view:31:137")
var fORB=_n('view')
_rz(z,fORB,'class',110,tQQB,aPQB,gg)
var cPRB=_oz(z,111,tQQB,aPQB,gg)
_(fORB,cPRB)
cs.pop()
_(oNRB,fORB)
var hQRB=_oz(z,112,tQQB,aPQB,gg)
_(oNRB,hQRB)
cs.pop()
_(tIRB,oNRB)
cs.push("pages/research/index.wxml:view:31:200")
var oRRB=_n('view')
_rz(z,oRRB,'class',113,tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:view:31:219")
var cSRB=_n('view')
_rz(z,cSRB,'class',114,tQQB,aPQB,gg)
var oTRB=_oz(z,115,tQQB,aPQB,gg)
_(cSRB,oTRB)
cs.pop()
_(oRRB,cSRB)
var lURB=_oz(z,116,tQQB,aPQB,gg)
_(oRRB,lURB)
cs.pop()
_(tIRB,oRRB)
cs.push("pages/research/index.wxml:view:31:280")
var aVRB=_n('view')
_rz(z,aVRB,'class',117,tQQB,aPQB,gg)
cs.push("pages/research/index.wxml:view:31:299")
var tWRB=_n('view')
_rz(z,tWRB,'class',118,tQQB,aPQB,gg)
var eXRB=_oz(z,119,tQQB,aPQB,gg)
_(tWRB,eXRB)
cs.pop()
_(aVRB,tWRB)
var bYRB=_oz(z,120,tQQB,aPQB,gg)
_(aVRB,bYRB)
cs.pop()
_(tIRB,aVRB)
cs.pop()
_(hCRB,tIRB)
cs.pop()
_(xUQB,hCRB)
cs.pop()
}
xUQB.wxXCkey=1
cs.pop()
_(eRQB,oTQB)
return eRQB
}
oNQB.wxXCkey=2
_2z(z,74,lOQB,e,s,gg,oNQB,'item','index','symbol')
cs.pop()
var o0PB=_v()
_(c9PB,o0PB)
if(_oz(z,121,e,s,gg)){o0PB.wxVkey=1
cs.push("pages/research/index.wxml:view:34:8")
cs.push("pages/research/index.wxml:view:34:8")
var oZRB=_n('view')
_rz(z,oZRB,'class',122,e,s,gg)
var x1RB=_oz(z,123,e,s,gg)
_(oZRB,x1RB)
cs.pop()
_(o0PB,oZRB)
cs.pop()
}
o0PB.wxXCkey=1
cs.pop()
_(tSOB,c9PB)
cs.push("pages/research/index.wxml:view:36:6")
var o2RB=_n('view')
_rz(z,o2RB,'class',124,e,s,gg)
var f3RB=_oz(z,125,e,s,gg)
_(o2RB,f3RB)
cs.pop()
_(tSOB,o2RB)
cs.pop()
}
else if(_oz(z,126,e,s,gg)){tSOB.wxVkey=3
cs.push("pages/research/index.wxml:block:38:4")
cs.push("pages/research/index.wxml:view:39:6")
var h5RB=_n('view')
_rz(z,h5RB,'class',127,e,s,gg)
cs.push("pages/research/index.wxml:view:40:8")
var o6RB=_n('view')
_rz(z,o6RB,'class',128,e,s,gg)
cs.push("pages/research/index.wxml:view:40:26")
var c7RB=_mz(z,'view',['bindtap',129,'class',1,'data-v',2],[],e,s,gg)
var o8RB=_oz(z,132,e,s,gg)
_(c7RB,o8RB)
cs.pop()
_(o6RB,c7RB)
cs.push("pages/research/index.wxml:view:40:121")
var l9RB=_mz(z,'view',['bindtap',133,'class',1,'data-v',2],[],e,s,gg)
var a0RB=_oz(z,136,e,s,gg)
_(l9RB,a0RB)
cs.pop()
_(o6RB,l9RB)
cs.pop()
_(h5RB,o6RB)
cs.push("pages/research/index.wxml:view:41:8")
var tASB=_n('view')
_rz(z,tASB,'class',137,e,s,gg)
cs.pop()
_(h5RB,tASB)
var eBSB=_v()
_(h5RB,eBSB)
cs.push("pages/research/index.wxml:view:41:34")
var bCSB=function(xESB,oDSB,oFSB,gg){
cs.push("pages/research/index.wxml:view:41:34")
var cHSB=_mz(z,'view',['bindtap',140,'class',1,'data-v',2],[],xESB,oDSB,gg)
var hISB=_oz(z,143,xESB,oDSB,gg)
_(cHSB,hISB)
cs.pop()
_(oFSB,cHSB)
return oFSB
}
_wp('pages/research/index.wxml:view:41:34: wx:key="0" does not look like a valid key name.')
eBSB.wxXCkey=2
_2z(z,138,bCSB,e,s,gg,eBSB,'item','index','0')
cs.pop()
cs.pop()
_(tSOB,h5RB)
var c4RB=_v()
_(tSOB,c4RB)
if(_oz(z,144,e,s,gg)){c4RB.wxVkey=1
cs.push("pages/research/index.wxml:view:43:6")
cs.push("pages/research/index.wxml:view:43:6")
var oJSB=_n('view')
_rz(z,oJSB,'class',145,e,s,gg)
var cKSB=_oz(z,146,e,s,gg)
_(oJSB,cKSB)
cs.pop()
_(c4RB,oJSB)
cs.pop()
}
else if(_oz(z,147,e,s,gg)){c4RB.wxVkey=2
cs.push("pages/research/index.wxml:view:44:6")
cs.push("pages/research/index.wxml:view:44:6")
var oLSB=_n('view')
_rz(z,oLSB,'class',148,e,s,gg)
var lMSB=_oz(z,149,e,s,gg)
_(oLSB,lMSB)
cs.push("pages/research/index.wxml:view:44:63")
var aNSB=_n('view')
cs.push("pages/research/index.wxml:view:44:69")
var tOSB=_mz(z,'view',['bindtap',150,'class',1],[],e,s,gg)
var ePSB=_oz(z,152,e,s,gg)
_(tOSB,ePSB)
cs.pop()
_(aNSB,tOSB)
cs.pop()
_(oLSB,aNSB)
cs.pop()
_(c4RB,oLSB)
cs.pop()
}
else{c4RB.wxVkey=3
cs.push("pages/research/index.wxml:block:45:6")
cs.push("pages/research/index.wxml:view:46:8")
var oRSB=_n('view')
_rz(z,oRSB,'class',153,e,s,gg)
cs.push("pages/research/index.wxml:view:47:10")
var xSSB=_n('view')
_rz(z,xSSB,'class',154,e,s,gg)
var oTSB=_v()
_(xSSB,oTSB)
cs.push("pages/research/index.wxml:view:47:34")
var fUSB=function(hWSB,cVSB,oXSB,gg){
cs.push("pages/research/index.wxml:view:47:34")
var oZSB=_n('view')
_rz(z,oZSB,'class',157,hWSB,cVSB,gg)
cs.push("pages/research/index.wxml:view:48:12")
var l1SB=_n('view')
_rz(z,l1SB,'class',158,hWSB,cVSB,gg)
var a2SB=_oz(z,159,hWSB,cVSB,gg)
_(l1SB,a2SB)
cs.pop()
_(oZSB,l1SB)
cs.push("pages/research/index.wxml:view:48:52")
var t3SB=_n('view')
_rz(z,t3SB,'class',160,hWSB,cVSB,gg)
var e4SB=_oz(z,161,hWSB,cVSB,gg)
_(t3SB,e4SB)
cs.pop()
_(oZSB,t3SB)
cs.pop()
_(oXSB,oZSB)
return oXSB
}
oTSB.wxXCkey=2
_2z(z,155,fUSB,e,s,gg,oTSB,'item','index','name')
cs.pop()
cs.pop()
_(oRSB,xSSB)
cs.push("pages/research/index.wxml:view:50:10")
var b5SB=_n('view')
_rz(z,b5SB,'class',162,e,s,gg)
cs.push("pages/research/index.wxml:view:50:47")
var o6SB=_n('view')
_rz(z,o6SB,'class',163,e,s,gg)
var x7SB=_oz(z,164,e,s,gg)
_(o6SB,x7SB)
cs.pop()
_(b5SB,o6SB)
cs.push("pages/research/index.wxml:text:50:89")
var o8SB=_n('text')
_rz(z,o8SB,'class',165,e,s,gg)
var f9SB=_oz(z,166,e,s,gg)
_(o8SB,f9SB)
cs.pop()
_(b5SB,o8SB)
cs.pop()
_(oRSB,b5SB)
cs.push("pages/research/index.wxml:view:51:10")
var c0SB=_n('view')
_rz(z,c0SB,'class',167,e,s,gg)
var hATB=_oz(z,168,e,s,gg)
_(c0SB,hATB)
cs.pop()
_(oRSB,c0SB)
cs.push("pages/research/index.wxml:canvas:52:10")
var oBTB=_mz(z,'canvas',['bindtouchend',169,'bindtouchstart',1,'catchtouchmove',2,'class',3,'disableScroll',4,'id',5,'type',6],[],e,s,gg)
cs.pop()
_(oRSB,oBTB)
cs.pop()
_(c4RB,oRSB)
cs.push("pages/research/index.wxml:view:54:8")
var cCTB=_n('view')
_rz(z,cCTB,'class',176,e,s,gg)
cs.push("pages/research/index.wxml:view:55:10")
var oDTB=_n('view')
_rz(z,oDTB,'class',177,e,s,gg)
var lETB=_oz(z,178,e,s,gg)
_(oDTB,lETB)
cs.push("pages/research/index.wxml:text:55:42")
var aFTB=_n('text')
_rz(z,aFTB,'class',179,e,s,gg)
var tGTB=_oz(z,180,e,s,gg)
_(aFTB,tGTB)
cs.pop()
_(oDTB,aFTB)
cs.pop()
_(cCTB,oDTB)
cs.push("pages/research/index.wxml:scroll-view:56:10")
var eHTB=_mz(z,'scroll-view',['class',181,'scrollX',1,'showScrollbar',2],[],e,s,gg)
cs.push("pages/research/index.wxml:view:57:12")
var bITB=_n('view')
_rz(z,bITB,'class',184,e,s,gg)
cs.push("pages/research/index.wxml:view:57:43")
var oJTB=_n('view')
_rz(z,oJTB,'class',185,e,s,gg)
var xKTB=_oz(z,186,e,s,gg)
_(oJTB,xKTB)
cs.pop()
_(bITB,oJTB)
var oLTB=_v()
_(bITB,oLTB)
cs.push("pages/research/index.wxml:view:57:75")
var fMTB=function(hOTB,cNTB,oPTB,gg){
cs.push("pages/research/index.wxml:view:57:75")
var oRTB=_n('view')
_rz(z,oRTB,'class',189,hOTB,cNTB,gg)
var lSTB=_oz(z,190,hOTB,cNTB,gg)
_(oRTB,lSTB)
cs.pop()
_(oPTB,oRTB)
return oPTB
}
oLTB.wxXCkey=2
_2z(z,187,fMTB,e,s,gg,oLTB,'item','index','*this')
cs.pop()
cs.pop()
_(eHTB,bITB)
var aTTB=_v()
_(eHTB,aTTB)
cs.push("pages/research/index.wxml:view:58:12")
var tUTB=function(bWTB,eVTB,oXTB,gg){
cs.push("pages/research/index.wxml:view:58:12")
var oZTB=_n('view')
_rz(z,oZTB,'class',193,bWTB,eVTB,gg)
cs.push("pages/research/index.wxml:view:58:71")
var f1TB=_n('view')
_rz(z,f1TB,'class',194,bWTB,eVTB,gg)
var c2TB=_oz(z,195,bWTB,eVTB,gg)
_(f1TB,c2TB)
cs.pop()
_(oZTB,f1TB)
var h3TB=_v()
_(oZTB,h3TB)
cs.push("pages/research/index.wxml:view:58:116")
var o4TB=function(o6TB,c5TB,l7TB,gg){
cs.push("pages/research/index.wxml:view:58:116")
var t9TB=_mz(z,'view',['class',199,'style',1],[],o6TB,c5TB,gg)
var e0TB=_oz(z,201,o6TB,c5TB,gg)
_(t9TB,e0TB)
cs.pop()
_(l7TB,t9TB)
return l7TB
}
h3TB.wxXCkey=2
_2z(z,197,o4TB,bWTB,eVTB,gg,h3TB,'v','index','i')
cs.pop()
cs.pop()
_(oXTB,oZTB)
return oXTB
}
aTTB.wxXCkey=2
_2z(z,191,tUTB,e,s,gg,aTTB,'item','index','year')
cs.pop()
cs.pop()
_(cCTB,eHTB)
cs.push("pages/research/index.wxml:view:60:10")
var bAUB=_n('view')
_rz(z,bAUB,'class',202,e,s,gg)
var oBUB=_oz(z,203,e,s,gg)
_(bAUB,oBUB)
cs.pop()
_(cCTB,bAUB)
cs.pop()
_(c4RB,cCTB)
var bQSB=_v()
_(c4RB,bQSB)
if(_oz(z,204,e,s,gg)){bQSB.wxVkey=1
cs.push("pages/research/index.wxml:view:62:8")
cs.push("pages/research/index.wxml:view:62:8")
var xCUB=_n('view')
_rz(z,xCUB,'class',205,e,s,gg)
cs.push("pages/research/index.wxml:view:63:10")
var fEUB=_n('view')
_rz(z,fEUB,'class',206,e,s,gg)
var cFUB=_oz(z,207,e,s,gg)
_(fEUB,cFUB)
cs.push("pages/research/index.wxml:text:63:47")
var hGUB=_n('text')
_rz(z,hGUB,'class',208,e,s,gg)
var oHUB=_oz(z,209,e,s,gg)
_(hGUB,oHUB)
cs.pop()
_(fEUB,hGUB)
cs.pop()
_(xCUB,fEUB)
var cIUB=_v()
_(xCUB,cIUB)
cs.push("pages/research/index.wxml:block:64:10")
var oJUB=function(aLUB,lKUB,tMUB,gg){
cs.push("pages/research/index.wxml:block:64:10")
var bOUB=_v()
_(tMUB,bOUB)
if(_oz(z,212,aLUB,lKUB,gg)){bOUB.wxVkey=1
cs.push("pages/research/index.wxml:view:64:48")
cs.push("pages/research/index.wxml:view:64:48")
var oPUB=_n('view')
_rz(z,oPUB,'class',213,aLUB,lKUB,gg)
cs.push("pages/research/index.wxml:text:64:104")
var xQUB=_n('text')
_rz(z,xQUB,'class',214,aLUB,lKUB,gg)
var oRUB=_oz(z,215,aLUB,lKUB,gg)
_(xQUB,oRUB)
cs.pop()
_(oPUB,xQUB)
cs.push("pages/research/index.wxml:text:64:141")
var fSUB=_n('text')
_rz(z,fSUB,'class',216,aLUB,lKUB,gg)
var cTUB=_oz(z,217,aLUB,lKUB,gg)
_(fSUB,cTUB)
cs.pop()
_(oPUB,fSUB)
cs.push("pages/research/index.wxml:text:64:181")
var hUUB=_n('text')
_rz(z,hUUB,'class',218,aLUB,lKUB,gg)
var oVUB=_oz(z,219,aLUB,lKUB,gg)
_(hUUB,oVUB)
cs.pop()
_(oPUB,hUUB)
cs.pop()
_(bOUB,oPUB)
cs.pop()
}
bOUB.wxXCkey=1
cs.pop()
return tMUB
}
cIUB.wxXCkey=2
_2z(z,210,oJUB,e,s,gg,cIUB,'item','index','d')
cs.pop()
var oDUB=_v()
_(xCUB,oDUB)
if(_oz(z,220,e,s,gg)){oDUB.wxVkey=1
cs.push("pages/research/index.wxml:view:65:10")
cs.push("pages/research/index.wxml:view:65:10")
var cWUB=_mz(z,'view',['bindtap',221,'class',1],[],e,s,gg)
var oXUB=_oz(z,223,e,s,gg)
_(cWUB,oXUB)
cs.pop()
_(oDUB,cWUB)
cs.pop()
}
oDUB.wxXCkey=1
cs.pop()
_(bQSB,xCUB)
cs.pop()
}
bQSB.wxXCkey=1
cs.pop()
}
c4RB.wxXCkey=1
cs.pop()
}
else{tSOB.wxVkey=4
cs.push("pages/research/index.wxml:block:69:4")
cs.push("pages/research/index.wxml:view:70:6")
var lYUB=_n('view')
_rz(z,lYUB,'class',224,e,s,gg)
var aZUB=_v()
_(lYUB,aZUB)
cs.push("pages/research/index.wxml:view:70:26")
var t1UB=function(b3UB,e2UB,o4UB,gg){
cs.push("pages/research/index.wxml:view:70:26")
var o6UB=_n('view')
_rz(z,o6UB,'class',227,b3UB,e2UB,gg)
cs.push("pages/research/index.wxml:view:70:77")
var f7UB=_n('view')
_rz(z,f7UB,'class',228,b3UB,e2UB,gg)
var c8UB=_oz(z,229,b3UB,e2UB,gg)
_(f7UB,c8UB)
cs.pop()
_(o6UB,f7UB)
cs.push("pages/research/index.wxml:view:70:115")
var h9UB=_n('view')
_rz(z,h9UB,'class',230,b3UB,e2UB,gg)
var o0UB=_oz(z,231,b3UB,e2UB,gg)
_(h9UB,o0UB)
cs.pop()
_(o6UB,h9UB)
cs.pop()
_(o4UB,o6UB)
return o4UB
}
_wp('pages/research/index.wxml:view:70:26: wx:key="0" does not look like a valid key name.')
aZUB.wxXCkey=2
_2z(z,225,t1UB,e,s,gg,aZUB,'item','index','0')
cs.pop()
cs.pop()
_(tSOB,lYUB)
cs.push("pages/research/index.wxml:view:71:6")
var cAVB=_n('view')
_rz(z,cAVB,'class',232,e,s,gg)
var oBVB=_oz(z,233,e,s,gg)
_(cAVB,oBVB)
cs.pop()
_(tSOB,cAVB)
cs.pop()
}
cs.push("pages/research/index.wxml:view:73:4")
var lCVB=_n('view')
_rz(z,lCVB,'class',234,e,s,gg)
cs.pop()
_(lQOB,lCVB)
aROB.wxXCkey=1
tSOB.wxXCkey=1
cs.pop()
_(r,lQOB)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx_8()
cs.push("pages/settings/index.wxml:view:1:1")
var tEVB=_n('view')
_rz(z,tEVB,'class',0,e,s,gg)
cs.push("pages/settings/index.wxml:view:2:4")
var oHVB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:2:76")
var xIVB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:3:6")
var oJVB=_n('view')
_rz(z,oJVB,'class',5,e,s,gg)
var fKVB=_oz(z,6,e,s,gg)
_(oJVB,fKVB)
cs.pop()
_(xIVB,oJVB)
cs.push("pages/settings/index.wxml:view:3:41")
var cLVB=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:image:3:78")
var hMVB=_mz(z,'image',['class',9,'src',1],[],e,s,gg)
cs.pop()
_(cLVB,hMVB)
cs.pop()
_(xIVB,cLVB)
cs.pop()
_(oHVB,xIVB)
cs.pop()
_(tEVB,oHVB)
cs.push("pages/settings/index.wxml:view:5:4")
var oNVB=_n('view')
_rz(z,oNVB,'class',11,e,s,gg)
cs.push("pages/settings/index.wxml:image:6:6")
var cOVB=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
cs.pop()
_(oNVB,cOVB)
cs.push("pages/settings/index.wxml:view:7:6")
var oPVB=_n('view')
_rz(z,oPVB,'class',14,e,s,gg)
cs.push("pages/settings/index.wxml:view:7:25")
var lQVB=_n('view')
_rz(z,lQVB,'class',15,e,s,gg)
var aRVB=_oz(z,16,e,s,gg)
_(lQVB,aRVB)
cs.pop()
_(oPVB,lQVB)
cs.push("pages/settings/index.wxml:view:7:66")
var tSVB=_n('view')
_rz(z,tSVB,'class',17,e,s,gg)
var eTVB=_oz(z,18,e,s,gg)
_(tSVB,eTVB)
cs.pop()
_(oPVB,tSVB)
cs.pop()
_(oNVB,oPVB)
cs.pop()
_(tEVB,oNVB)
cs.push("pages/settings/index.wxml:view:9:4")
var bUVB=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:image:9:52")
var oVVB=_mz(z,'image',['class',21,'src',1],[],e,s,gg)
cs.pop()
_(bUVB,oVVB)
cs.push("pages/settings/index.wxml:view:9:104")
var xWVB=_n('view')
_rz(z,xWVB,'class',23,e,s,gg)
var oXVB=_oz(z,24,e,s,gg)
_(xWVB,oXVB)
cs.pop()
_(bUVB,xWVB)
cs.push("pages/settings/index.wxml:view:9:142")
var fYVB=_n('view')
_rz(z,fYVB,'class',25,e,s,gg)
var cZVB=_oz(z,26,e,s,gg)
_(fYVB,cZVB)
cs.pop()
_(bUVB,fYVB)
cs.push("pages/settings/index.wxml:image:9:191")
var h1VB=_mz(z,'image',['class',27,'src',1],[],e,s,gg)
cs.pop()
_(bUVB,h1VB)
cs.pop()
_(tEVB,bUVB)
cs.push("pages/settings/index.wxml:view:10:4")
var o2VB=_n('view')
_rz(z,o2VB,'class',29,e,s,gg)
cs.push("pages/settings/index.wxml:view:11:6")
var a6VB=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:11:44")
var t7VB=_n('view')
_rz(z,t7VB,'class',32,e,s,gg)
var e8VB=_oz(z,33,e,s,gg)
_(t7VB,e8VB)
cs.pop()
_(a6VB,t7VB)
cs.push("pages/settings/index.wxml:view:11:82")
var b9VB=_n('view')
_rz(z,b9VB,'class',34,e,s,gg)
cs.push("pages/settings/index.wxml:view:11:110")
var o0VB=_n('view')
_rz(z,o0VB,'class',35,e,s,gg)
cs.pop()
_(b9VB,o0VB)
var xAWB=_oz(z,36,e,s,gg)
_(b9VB,xAWB)
cs.pop()
_(a6VB,b9VB)
cs.push("pages/settings/index.wxml:image:11:204")
var oBWB=_mz(z,'image',['class',37,'src',1],[],e,s,gg)
cs.pop()
_(a6VB,oBWB)
cs.pop()
_(o2VB,a6VB)
var c3VB=_v()
_(o2VB,c3VB)
if(_oz(z,39,e,s,gg)){c3VB.wxVkey=1
cs.push("pages/settings/index.wxml:view:12:6")
cs.push("pages/settings/index.wxml:view:12:6")
var fCWB=_n('view')
_rz(z,fCWB,'class',40,e,s,gg)
cs.push("pages/settings/index.wxml:view:13:8")
var cDWB=_n('view')
_rz(z,cDWB,'class',41,e,s,gg)
var hEWB=_oz(z,42,e,s,gg)
_(cDWB,hEWB)
cs.pop()
_(fCWB,cDWB)
cs.push("pages/settings/index.wxml:input:13:47")
var oFWB=_mz(z,'input',['bindinput',43,'class',1,'data-v',2,'maxlength',3,'placeholder',4,'value',5],[],e,s,gg)
cs.pop()
_(fCWB,oFWB)
cs.push("pages/settings/index.wxml:view:14:8")
var cGWB=_n('view')
_rz(z,cGWB,'class',49,e,s,gg)
var oHWB=_oz(z,50,e,s,gg)
_(cGWB,oHWB)
cs.pop()
_(fCWB,cGWB)
cs.push("pages/settings/index.wxml:input:14:53")
var lIWB=_mz(z,'input',['bindinput',51,'class',1,'data-v',2,'maxlength',3,'password',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
cs.pop()
_(fCWB,lIWB)
cs.push("pages/settings/index.wxml:view:15:8")
var aJWB=_n('view')
_rz(z,aJWB,'class',59,e,s,gg)
var tKWB=_v()
_(aJWB,tKWB)
if(_oz(z,60,e,s,gg)){tKWB.wxVkey=1
cs.push("pages/settings/index.wxml:view:15:31")
cs.push("pages/settings/index.wxml:view:15:31")
var eLWB=_mz(z,'view',['bindtap',61,'class',1],[],e,s,gg)
var bMWB=_oz(z,63,e,s,gg)
_(eLWB,bMWB)
cs.pop()
_(tKWB,eLWB)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:15:100")
var oNWB=_mz(z,'view',['bindtap',64,'class',1],[],e,s,gg)
var xOWB=_oz(z,66,e,s,gg)
_(oNWB,xOWB)
cs.pop()
_(aJWB,oNWB)
tKWB.wxXCkey=1
cs.pop()
_(fCWB,aJWB)
cs.push("pages/settings/index.wxml:view:16:8")
var oPWB=_n('view')
_rz(z,oPWB,'class',67,e,s,gg)
var fQWB=_oz(z,68,e,s,gg)
_(oPWB,fQWB)
cs.pop()
_(fCWB,oPWB)
cs.pop()
_(c3VB,fCWB)
cs.pop()
}
var o4VB=_v()
_(o2VB,o4VB)
if(_oz(z,69,e,s,gg)){o4VB.wxVkey=1
cs.push("pages/settings/index.wxml:view:18:6")
cs.push("pages/settings/index.wxml:view:18:6")
var cRWB=_n('view')
_rz(z,cRWB,'class',70,e,s,gg)
var hSWB=_oz(z,71,e,s,gg)
_(cRWB,hSWB)
cs.pop()
_(o4VB,cRWB)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:19:6")
var oTWB=_mz(z,'view',['bindtap',72,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:view:20:8")
var cUWB=_n('view')
_rz(z,cUWB,'class',74,e,s,gg)
var oVWB=_oz(z,75,e,s,gg)
_(cUWB,oVWB)
cs.pop()
_(oTWB,cUWB)
cs.push("pages/settings/index.wxml:view:20:46")
var lWWB=_n('view')
_rz(z,lWWB,'class',76,e,s,gg)
cs.push("pages/settings/index.wxml:view:20:74")
var aXWB=_n('view')
_rz(z,aXWB,'class',77,e,s,gg)
cs.pop()
_(lWWB,aXWB)
var tYWB=_oz(z,78,e,s,gg)
_(lWWB,tYWB)
cs.pop()
_(oTWB,lWWB)
cs.push("pages/settings/index.wxml:image:20:153")
var eZWB=_mz(z,'image',['class',79,'src',1],[],e,s,gg)
cs.pop()
_(oTWB,eZWB)
cs.pop()
_(o2VB,oTWB)
var l5VB=_v()
_(o2VB,l5VB)
if(_oz(z,81,e,s,gg)){l5VB.wxVkey=1
cs.push("pages/settings/index.wxml:view:22:6")
cs.push("pages/settings/index.wxml:view:22:6")
var b1WB=_n('view')
_rz(z,b1WB,'class',82,e,s,gg)
cs.push("pages/settings/index.wxml:view:23:8")
var o2WB=_n('view')
_rz(z,o2WB,'class',83,e,s,gg)
var x3WB=_oz(z,84,e,s,gg)
_(o2WB,x3WB)
cs.pop()
_(b1WB,o2WB)
cs.push("pages/settings/index.wxml:view:24:8")
var o4WB=_n('view')
var f5WB=_oz(z,85,e,s,gg)
_(o4WB,f5WB)
cs.pop()
_(b1WB,o4WB)
cs.push("pages/settings/index.wxml:view:25:8")
var c6WB=_n('view')
var h7WB=_oz(z,86,e,s,gg)
_(c6WB,h7WB)
cs.pop()
_(b1WB,c6WB)
cs.push("pages/settings/index.wxml:view:26:8")
var o8WB=_n('view')
var c9WB=_oz(z,87,e,s,gg)
_(o8WB,c9WB)
cs.pop()
_(b1WB,o8WB)
cs.push("pages/settings/index.wxml:view:27:8")
var o0WB=_mz(z,'view',['bindtap',88,'class',1],[],e,s,gg)
var lAXB=_oz(z,90,e,s,gg)
_(o0WB,lAXB)
cs.pop()
_(b1WB,o0WB)
cs.pop()
_(l5VB,b1WB)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:29:6")
var aBXB=_n('view')
_rz(z,aBXB,'class',91,e,s,gg)
var tCXB=_oz(z,92,e,s,gg)
_(aBXB,tCXB)
cs.pop()
_(o2VB,aBXB)
c3VB.wxXCkey=1
o4VB.wxXCkey=1
l5VB.wxXCkey=1
cs.pop()
_(tEVB,o2VB)
cs.push("pages/settings/index.wxml:view:31:4")
var eDXB=_n('view')
_rz(z,eDXB,'class',93,e,s,gg)
cs.push("pages/settings/index.wxml:view:32:6")
var bEXB=_n('view')
_rz(z,bEXB,'class',94,e,s,gg)
cs.push("pages/settings/index.wxml:view:32:27")
var oFXB=_n('view')
_rz(z,oFXB,'class',95,e,s,gg)
var xGXB=_oz(z,96,e,s,gg)
_(oFXB,xGXB)
cs.pop()
_(bEXB,oFXB)
cs.push("pages/settings/index.wxml:view:32:65")
var oHXB=_n('view')
_rz(z,oHXB,'class',97,e,s,gg)
cs.push("pages/settings/index.wxml:view:32:83")
var fIXB=_mz(z,'view',['bindtap',98,'class',1,'data-v',2],[],e,s,gg)
var cJXB=_oz(z,101,e,s,gg)
_(fIXB,cJXB)
cs.pop()
_(oHXB,fIXB)
cs.push("pages/settings/index.wxml:view:32:170")
var hKXB=_mz(z,'view',['bindtap',102,'class',1,'data-v',2],[],e,s,gg)
var oLXB=_oz(z,105,e,s,gg)
_(hKXB,oLXB)
cs.pop()
_(oHXB,hKXB)
cs.pop()
_(bEXB,oHXB)
cs.pop()
_(eDXB,bEXB)
cs.pop()
_(tEVB,eDXB)
var eFVB=_v()
_(tEVB,eFVB)
if(_oz(z,106,e,s,gg)){eFVB.wxVkey=1
cs.push("pages/settings/index.wxml:view:34:4")
cs.push("pages/settings/index.wxml:view:34:4")
var cMXB=_n('view')
_rz(z,cMXB,'class',107,e,s,gg)
cs.push("pages/settings/index.wxml:view:35:6")
var lOXB=_n('view')
_rz(z,lOXB,'class',108,e,s,gg)
var aPXB=_oz(z,109,e,s,gg)
_(lOXB,aPXB)
cs.push("pages/settings/index.wxml:text:35:38")
var tQXB=_n('text')
_rz(z,tQXB,'class',110,e,s,gg)
var eRXB=_oz(z,111,e,s,gg)
_(tQXB,eRXB)
cs.pop()
_(lOXB,tQXB)
cs.pop()
_(cMXB,lOXB)
cs.push("pages/settings/index.wxml:view:36:6")
var bSXB=_n('view')
_rz(z,bSXB,'class',112,e,s,gg)
var oTXB=_v()
_(bSXB,oTXB)
cs.push("pages/settings/index.wxml:view:36:36")
var xUXB=function(fWXB,oVXB,cXXB,gg){
cs.push("pages/settings/index.wxml:view:36:36")
var oZXB=_n('view')
_rz(z,oZXB,'class',115,fWXB,oVXB,gg)
cs.push("pages/settings/index.wxml:view:36:91")
var c1XB=_n('view')
_rz(z,c1XB,'class',116,fWXB,oVXB,gg)
var o2XB=_oz(z,117,fWXB,oVXB,gg)
_(c1XB,o2XB)
cs.pop()
_(oZXB,c1XB)
cs.push("pages/settings/index.wxml:view:36:131")
var l3XB=_n('view')
_rz(z,l3XB,'class',118,fWXB,oVXB,gg)
var a4XB=_oz(z,119,fWXB,oVXB,gg)
_(l3XB,a4XB)
cs.pop()
_(oZXB,l3XB)
cs.pop()
_(cXXB,oZXB)
return cXXB
}
_wp('pages/settings/index.wxml:view:36:36: wx:key="1" does not look like a valid key name.')
oTXB.wxXCkey=2
_2z(z,113,xUXB,e,s,gg,oTXB,'item','index','1')
cs.pop()
cs.pop()
_(cMXB,bSXB)
cs.push("pages/settings/index.wxml:view:37:6")
var t5XB=_n('view')
_rz(z,t5XB,'class',120,e,s,gg)
cs.push("pages/settings/index.wxml:view:37:33")
var e6XB=_mz(z,'view',['bindtap',121,'class',1,'data-v',2],[],e,s,gg)
var b7XB=_oz(z,124,e,s,gg)
_(e6XB,b7XB)
cs.pop()
_(t5XB,e6XB)
cs.push("pages/settings/index.wxml:view:37:151")
var o8XB=_mz(z,'view',['bindtap',125,'class',1,'data-v',2],[],e,s,gg)
var x9XB=_oz(z,128,e,s,gg)
_(o8XB,x9XB)
cs.pop()
_(t5XB,o8XB)
cs.pop()
_(cMXB,t5XB)
var o0XB=_v()
_(cMXB,o0XB)
cs.push("pages/settings/index.wxml:view:38:6")
var fAYB=function(hCYB,cBYB,oDYB,gg){
cs.push("pages/settings/index.wxml:view:38:6")
var oFYB=_n('view')
_rz(z,oFYB,'class',131,hCYB,cBYB,gg)
cs.push("pages/settings/index.wxml:view:38:55")
var tIYB=_n('view')
_rz(z,tIYB,'class',132,hCYB,cBYB,gg)
cs.push("pages/settings/index.wxml:text:38:83")
var eJYB=_n('text')
var bKYB=_oz(z,133,hCYB,cBYB,gg)
_(eJYB,bKYB)
cs.pop()
_(tIYB,eJYB)
cs.push("pages/settings/index.wxml:text:38:130")
var oLYB=_n('text')
_rz(z,oLYB,'class',134,hCYB,cBYB,gg)
var xMYB=_oz(z,135,hCYB,cBYB,gg)
_(oLYB,xMYB)
cs.pop()
_(tIYB,oLYB)
cs.pop()
_(oFYB,tIYB)
var lGYB=_v()
_(oFYB,lGYB)
if(_oz(z,136,hCYB,cBYB,gg)){lGYB.wxVkey=1
cs.push("pages/settings/index.wxml:view:38:182")
cs.push("pages/settings/index.wxml:view:38:182")
var oNYB=_n('view')
_rz(z,oNYB,'class',137,hCYB,cBYB,gg)
var fOYB=_oz(z,138,hCYB,cBYB,gg)
_(oNYB,fOYB)
cs.pop()
_(lGYB,oNYB)
cs.pop()
}
var aHYB=_v()
_(oFYB,aHYB)
if(_oz(z,139,hCYB,cBYB,gg)){aHYB.wxVkey=1
cs.push("pages/settings/index.wxml:view:38:243")
cs.push("pages/settings/index.wxml:view:38:243")
var cPYB=_n('view')
_rz(z,cPYB,'class',140,hCYB,cBYB,gg)
var hQYB=_oz(z,141,hCYB,cBYB,gg)
_(cPYB,hQYB)
cs.pop()
_(aHYB,cPYB)
cs.pop()
}
lGYB.wxXCkey=1
aHYB.wxXCkey=1
cs.pop()
_(oDYB,oFYB)
return oDYB
}
o0XB.wxXCkey=2
_2z(z,129,fAYB,e,s,gg,o0XB,'item','index','id')
cs.pop()
var oRYB=_v()
_(cMXB,oRYB)
cs.push("pages/settings/index.wxml:view:39:6")
var cSYB=function(lUYB,oTYB,aVYB,gg){
cs.push("pages/settings/index.wxml:view:39:6")
var eXYB=_n('view')
_rz(z,eXYB,'class',144,lUYB,oTYB,gg)
var bYYB=_oz(z,145,lUYB,oTYB,gg)
_(eXYB,bYYB)
cs.pop()
_(aVYB,eXYB)
return aVYB
}
oRYB.wxXCkey=2
_2z(z,142,cSYB,e,s,gg,oRYB,'item','index','*this')
cs.pop()
cs.push("pages/settings/index.wxml:view:40:6")
var oZYB=_mz(z,'view',['bindtap',146,'class',1],[],e,s,gg)
cs.push("pages/settings/index.wxml:text:40:42")
var x1YB=_n('text')
var o2YB=_oz(z,148,e,s,gg)
_(x1YB,o2YB)
cs.pop()
_(oZYB,x1YB)
cs.push("pages/settings/index.wxml:image:40:67")
var f3YB=_mz(z,'image',['class',149,'src',1],[],e,s,gg)
cs.pop()
_(oZYB,f3YB)
cs.pop()
_(cMXB,oZYB)
var oNXB=_v()
_(cMXB,oNXB)
if(_oz(z,151,e,s,gg)){oNXB.wxVkey=1
cs.push("pages/settings/index.wxml:view:41:6")
cs.push("pages/settings/index.wxml:view:41:6")
var c4YB=_n('view')
_rz(z,c4YB,'class',152,e,s,gg)
cs.push("pages/settings/index.wxml:view:41:49")
var h5YB=_n('view')
_rz(z,h5YB,'class',153,e,s,gg)
var o6YB=_oz(z,154,e,s,gg)
_(h5YB,o6YB)
cs.pop()
_(c4YB,h5YB)
var c7YB=_v()
_(c4YB,c7YB)
cs.push("pages/settings/index.wxml:view:41:86")
var o8YB=function(a0YB,l9YB,tAZB,gg){
cs.push("pages/settings/index.wxml:view:41:86")
var bCZB=_n('view')
var oDZB=_oz(z,157,a0YB,l9YB,gg)
_(bCZB,oDZB)
cs.pop()
_(tAZB,bCZB)
return tAZB
}
c7YB.wxXCkey=2
_2z(z,155,o8YB,e,s,gg,c7YB,'item','index','index')
cs.pop()
cs.pop()
_(oNXB,c4YB)
cs.pop()
}
oNXB.wxXCkey=1
cs.pop()
_(eFVB,cMXB)
cs.pop()
}
var bGVB=_v()
_(tEVB,bGVB)
if(_oz(z,158,e,s,gg)){bGVB.wxVkey=1
cs.push("pages/settings/index.wxml:view:43:4")
cs.push("pages/settings/index.wxml:view:43:4")
var xEZB=_n('view')
_rz(z,xEZB,'class',159,e,s,gg)
cs.push("pages/settings/index.wxml:view:44:6")
var oFZB=_n('view')
_rz(z,oFZB,'class',160,e,s,gg)
var fGZB=_oz(z,161,e,s,gg)
_(oFZB,fGZB)
cs.push("pages/settings/index.wxml:text:44:43")
var cHZB=_n('text')
_rz(z,cHZB,'class',162,e,s,gg)
var hIZB=_oz(z,163,e,s,gg)
_(cHZB,hIZB)
cs.pop()
_(oFZB,cHZB)
cs.pop()
_(xEZB,oFZB)
var oJZB=_v()
_(xEZB,oJZB)
cs.push("pages/settings/index.wxml:view:45:6")
var cKZB=function(lMZB,oLZB,aNZB,gg){
cs.push("pages/settings/index.wxml:view:45:6")
var ePZB=_n('view')
_rz(z,ePZB,'class',166,lMZB,oLZB,gg)
cs.push("pages/settings/index.wxml:view:45:55")
var bQZB=_n('view')
_rz(z,bQZB,'class',167,lMZB,oLZB,gg)
var oRZB=_oz(z,168,lMZB,oLZB,gg)
_(bQZB,oRZB)
cs.pop()
_(ePZB,bQZB)
cs.push("pages/settings/index.wxml:view:45:99")
var xSZB=_n('view')
_rz(z,xSZB,'class',169,lMZB,oLZB,gg)
var oTZB=_oz(z,170,lMZB,oLZB,gg)
_(xSZB,oTZB)
cs.pop()
_(ePZB,xSZB)
cs.push("pages/settings/index.wxml:view:45:137")
var fUZB=_n('view')
_rz(z,fUZB,'class',171,lMZB,oLZB,gg)
var cVZB=_oz(z,172,lMZB,oLZB,gg)
_(fUZB,cVZB)
cs.pop()
_(ePZB,fUZB)
cs.pop()
_(aNZB,ePZB)
return aNZB
}
oJZB.wxXCkey=2
_2z(z,164,cKZB,e,s,gg,oJZB,'item','index','id')
cs.pop()
cs.pop()
_(bGVB,xEZB)
cs.pop()
}
cs.push("pages/settings/index.wxml:view:47:4")
var hWZB=_n('view')
_rz(z,hWZB,'class',173,e,s,gg)
var oXZB=_oz(z,174,e,s,gg)
_(hWZB,oXZB)
cs.pop()
_(tEVB,hWZB)
cs.push("pages/settings/index.wxml:view:48:4")
var cYZB=_n('view')
_rz(z,cYZB,'class',175,e,s,gg)
cs.pop()
_(tEVB,cYZB)
eFVB.wxXCkey=1
bGVB.wxXCkey=1
cs.pop()
_(r,tEVB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx_9()
cs.push("pages/watch/index.wxml:view:1:1")
var l1ZB=_n('view')
_rz(z,l1ZB,'class',0,e,s,gg)
cs.push("pages/watch/index.wxml:view:2:4")
var t3ZB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:2:76")
var e4ZB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:3:6")
var b5ZB=_n('view')
_rz(z,b5ZB,'class',5,e,s,gg)
var o6ZB=_oz(z,6,e,s,gg)
_(b5ZB,o6ZB)
cs.pop()
_(e4ZB,b5ZB)
cs.push("pages/watch/index.wxml:view:3:36")
var x7ZB=_n('view')
_rz(z,x7ZB,'class',7,e,s,gg)
cs.pop()
_(e4ZB,x7ZB)
cs.push("pages/watch/index.wxml:view:4:6")
var o8ZB=_mz(z,'view',['ariaLabel',8,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:4:68")
var f9ZB=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
cs.pop()
_(o8ZB,f9ZB)
cs.pop()
_(e4ZB,o8ZB)
cs.push("pages/watch/index.wxml:view:5:6")
var c0ZB=_mz(z,'view',['ariaLabel',13,'bindtap',1,'class',2],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:5:72")
var hA1B=_mz(z,'image',['class',16,'src',1],[],e,s,gg)
cs.pop()
_(c0ZB,hA1B)
cs.pop()
_(e4ZB,c0ZB)
cs.pop()
_(t3ZB,e4ZB)
cs.pop()
_(l1ZB,t3ZB)
var a2ZB=_v()
_(l1ZB,a2ZB)
if(_oz(z,18,e,s,gg)){a2ZB.wxVkey=1
cs.push("pages/watch/index.wxml:view:7:4")
cs.push("pages/watch/index.wxml:view:7:4")
var oB1B=_n('view')
_rz(z,oB1B,'class',19,e,s,gg)
var cC1B=_oz(z,20,e,s,gg)
_(oB1B,cC1B)
cs.pop()
_(a2ZB,oB1B)
cs.pop()
}
else if(_oz(z,21,e,s,gg)){a2ZB.wxVkey=2
cs.push("pages/watch/index.wxml:view:8:4")
cs.push("pages/watch/index.wxml:view:8:4")
var oD1B=_n('view')
_rz(z,oD1B,'class',22,e,s,gg)
cs.push("pages/watch/index.wxml:view:8:44")
var lE1B=_n('view')
_rz(z,lE1B,'class',23,e,s,gg)
var aF1B=_oz(z,24,e,s,gg)
_(lE1B,aF1B)
cs.pop()
_(oD1B,lE1B)
cs.push("pages/watch/index.wxml:view:8:96")
var tG1B=_n('view')
var eH1B=_oz(z,25,e,s,gg)
_(tG1B,eH1B)
cs.pop()
_(oD1B,tG1B)
cs.push("pages/watch/index.wxml:view:9:6")
var bI1B=_n('view')
_rz(z,bI1B,'class',26,e,s,gg)
cs.push("pages/watch/index.wxml:view:9:36")
var oJ1B=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var xK1B=_oz(z,29,e,s,gg)
_(oJ1B,xK1B)
cs.pop()
_(bI1B,oJ1B)
cs.push("pages/watch/index.wxml:view:9:93")
var oL1B=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var fM1B=_oz(z,32,e,s,gg)
_(oL1B,fM1B)
cs.pop()
_(bI1B,oL1B)
cs.pop()
_(oD1B,bI1B)
cs.pop()
_(a2ZB,oD1B)
cs.pop()
}
else{a2ZB.wxVkey=3
cs.push("pages/watch/index.wxml:block:10:4")
cs.push("pages/watch/index.wxml:scroll-view:11:6")
var oP1B=_mz(z,'scroll-view',['class',33,'enhanced',1,'scrollX',2,'showScrollbar',3],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:12:8")
var cQ1B=_n('view')
_rz(z,cQ1B,'class',37,e,s,gg)
var oR1B=_v()
_(cQ1B,oR1B)
cs.push("pages/watch/index.wxml:view:12:27")
var lS1B=function(tU1B,aT1B,eV1B,gg){
cs.push("pages/watch/index.wxml:view:12:27")
var oX1B=_mz(z,'view',['bindtap',40,'class',1,'data-v',2],[],tU1B,aT1B,gg)
var xY1B=_oz(z,43,tU1B,aT1B,gg)
_(oX1B,xY1B)
cs.pop()
_(eV1B,oX1B)
return eV1B
}
oR1B.wxXCkey=2
_2z(z,38,lS1B,e,s,gg,oR1B,'item','index','id')
cs.pop()
cs.pop()
_(oP1B,cQ1B)
cs.pop()
_(a2ZB,oP1B)
var cN1B=_v()
_(a2ZB,cN1B)
if(_oz(z,44,e,s,gg)){cN1B.wxVkey=1
cs.push("pages/watch/index.wxml:view:14:6")
cs.push("pages/watch/index.wxml:view:14:6")
var oZ1B=_mz(z,'view',['bindtap',45,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:text:14:78")
var f11B=_n('text')
var c21B=_oz(z,47,e,s,gg)
_(f11B,c21B)
cs.pop()
_(oZ1B,f11B)
cs.push("pages/watch/index.wxml:text:14:118")
var h31B=_n('text')
_rz(z,h31B,'class',48,e,s,gg)
var o41B=_oz(z,49,e,s,gg)
_(h31B,o41B)
cs.pop()
_(oZ1B,h31B)
cs.pop()
_(cN1B,oZ1B)
cs.pop()
}
var hO1B=_v()
_(a2ZB,hO1B)
if(_oz(z,50,e,s,gg)){hO1B.wxVkey=1
cs.push("pages/watch/index.wxml:view:15:6")
cs.push("pages/watch/index.wxml:view:15:6")
var c51B=_n('view')
_rz(z,c51B,'class',51,e,s,gg)
var o61B=_v()
_(c51B,o61B)
cs.push("pages/watch/index.wxml:view:16:8")
var l71B=function(t91B,a81B,e01B,gg){
cs.push("pages/watch/index.wxml:view:16:8")
var oB2B=_mz(z,'view',['bindtap',54,'class',1,'data-v',2],[],t91B,a81B,gg)
cs.push("pages/watch/index.wxml:view:17:10")
var xC2B=_n('view')
_rz(z,xC2B,'class',57,t91B,a81B,gg)
var oD2B=_oz(z,58,t91B,a81B,gg)
_(xC2B,oD2B)
cs.pop()
_(oB2B,xC2B)
cs.push("pages/watch/index.wxml:view:18:10")
var fE2B=_n('view')
_rz(z,fE2B,'class',59,t91B,a81B,gg)
var cF2B=_oz(z,60,t91B,a81B,gg)
_(fE2B,cF2B)
cs.pop()
_(oB2B,fE2B)
cs.push("pages/watch/index.wxml:view:19:10")
var hG2B=_n('view')
_rz(z,hG2B,'class',61,t91B,a81B,gg)
var oH2B=_oz(z,62,t91B,a81B,gg)
_(hG2B,oH2B)
cs.pop()
_(oB2B,hG2B)
cs.pop()
_(e01B,oB2B)
return e01B
}
o61B.wxXCkey=2
_2z(z,52,l71B,e,s,gg,o61B,'item','index','symbol')
cs.pop()
cs.pop()
_(hO1B,c51B)
cs.pop()
}
cs.push("pages/watch/index.wxml:view:22:6")
var cI2B=_mz(z,'view',['bindtap',63,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:view:23:8")
var oJ2B=_n('view')
_rz(z,oJ2B,'class',65,e,s,gg)
cs.push("pages/watch/index.wxml:view:23:30")
var lK2B=_n('view')
_rz(z,lK2B,'class',66,e,s,gg)
cs.pop()
_(oJ2B,lK2B)
var aL2B=_oz(z,67,e,s,gg)
_(oJ2B,aL2B)
cs.pop()
_(cI2B,oJ2B)
cs.push("pages/watch/index.wxml:view:24:8")
var tM2B=_n('view')
_rz(z,tM2B,'class',68,e,s,gg)
var eN2B=_oz(z,69,e,s,gg)
_(tM2B,eN2B)
cs.push("pages/watch/index.wxml:image:24:99")
var bO2B=_mz(z,'image',['class',70,'src',1],[],e,s,gg)
cs.pop()
_(tM2B,bO2B)
cs.pop()
_(cI2B,tM2B)
cs.pop()
_(a2ZB,cI2B)
cs.push("pages/watch/index.wxml:view:26:6")
var oP2B=_n('view')
_rz(z,oP2B,'class',72,e,s,gg)
cs.push("pages/watch/index.wxml:view:27:8")
var oR2B=_n('view')
_rz(z,oR2B,'class',73,e,s,gg)
cs.push("pages/watch/index.wxml:view:27:36")
var fS2B=_n('view')
_rz(z,fS2B,'class',74,e,s,gg)
var cT2B=_oz(z,75,e,s,gg)
_(fS2B,cT2B)
cs.push("pages/watch/index.wxml:text:27:74")
var hU2B=_n('text')
_rz(z,hU2B,'class',76,e,s,gg)
var oV2B=_oz(z,77,e,s,gg)
_(hU2B,oV2B)
cs.pop()
_(fS2B,hU2B)
cs.pop()
_(oR2B,fS2B)
cs.push("pages/watch/index.wxml:view:28:10")
var cW2B=_n('view')
_rz(z,cW2B,'class',78,e,s,gg)
var oX2B=_oz(z,79,e,s,gg)
_(cW2B,oX2B)
cs.pop()
_(oR2B,cW2B)
cs.push("pages/watch/index.wxml:view:29:10")
var lY2B=_mz(z,'view',['bindtap',80,'class',1],[],e,s,gg)
var aZ2B=_oz(z,82,e,s,gg)
_(lY2B,aZ2B)
cs.pop()
_(oR2B,lY2B)
cs.push("pages/watch/index.wxml:view:30:10")
var t12B=_mz(z,'view',['bindtap',83,'class',1],[],e,s,gg)
var e22B=_oz(z,85,e,s,gg)
_(t12B,e22B)
cs.push("pages/watch/index.wxml:text:30:57")
var b32B=_n('text')
_rz(z,b32B,'class',86,e,s,gg)
var o42B=_oz(z,87,e,s,gg)
_(b32B,o42B)
cs.pop()
_(t12B,b32B)
cs.pop()
_(oR2B,t12B)
cs.pop()
_(oP2B,oR2B)
var x52B=_v()
_(oP2B,x52B)
cs.push("pages/watch/index.wxml:view:31:8")
var o62B=function(c82B,f72B,h92B,gg){
cs.push("pages/watch/index.wxml:view:31:8")
var cA3B=_mz(z,'view',['bindlongpress',90,'bindtap',1,'class',2,'data-v',3],[],c82B,f72B,gg)
cs.push("pages/watch/index.wxml:view:32:10")
var oB3B=_n('view')
_rz(z,oB3B,'class',94,c82B,f72B,gg)
cs.push("pages/watch/index.wxml:view:32:32")
var lC3B=_n('view')
_rz(z,lC3B,'class',95,c82B,f72B,gg)
var aD3B=_oz(z,96,c82B,f72B,gg)
_(lC3B,aD3B)
cs.pop()
_(oB3B,lC3B)
cs.push("pages/watch/index.wxml:view:33:12")
var tE3B=_n('view')
_rz(z,tE3B,'class',97,c82B,f72B,gg)
cs.push("pages/watch/index.wxml:text:33:33")
var oH3B=_n('text')
_rz(z,oH3B,'class',98,c82B,f72B,gg)
var xI3B=_oz(z,99,c82B,f72B,gg)
_(oH3B,xI3B)
cs.pop()
_(tE3B,oH3B)
cs.push("pages/watch/index.wxml:text:33:90")
var oJ3B=_n('text')
_rz(z,oJ3B,'class',100,c82B,f72B,gg)
var fK3B=_oz(z,101,c82B,f72B,gg)
_(oJ3B,fK3B)
cs.pop()
_(tE3B,oJ3B)
var eF3B=_v()
_(tE3B,eF3B)
if(_oz(z,102,c82B,f72B,gg)){eF3B.wxVkey=1
cs.push("pages/watch/index.wxml:image:34:12")
cs.push("pages/watch/index.wxml:image:34:12")
var cL3B=_mz(z,'image',['class',103,'src',1],[],c82B,f72B,gg)
cs.pop()
_(eF3B,cL3B)
cs.pop()
}
var bG3B=_v()
_(tE3B,bG3B)
if(_oz(z,105,c82B,f72B,gg)){bG3B.wxVkey=1
cs.push("pages/watch/index.wxml:view:34:82")
cs.push("pages/watch/index.wxml:view:34:82")
var hM3B=_n('view')
_rz(z,hM3B,'class',106,c82B,f72B,gg)
cs.pop()
_(bG3B,hM3B)
cs.pop()
}
eF3B.wxXCkey=1
bG3B.wxXCkey=1
cs.pop()
_(oB3B,tE3B)
cs.pop()
_(cA3B,oB3B)
cs.push("pages/watch/index.wxml:view:35:10")
var oN3B=_n('view')
_rz(z,oN3B,'class',107,c82B,f72B,gg)
cs.push("pages/watch/index.wxml:view:35:40")
var cO3B=_n('view')
_rz(z,cO3B,'class',108,c82B,f72B,gg)
cs.push("pages/watch/index.wxml:view:35:79")
var oP3B=_n('view')
_rz(z,oP3B,'class',109,c82B,f72B,gg)
cs.pop()
_(cO3B,oP3B)
var lQ3B=_v()
_(cO3B,lQ3B)
cs.push("pages/watch/index.wxml:view:35:105")
var aR3B=function(eT3B,tS3B,bU3B,gg){
cs.push("pages/watch/index.wxml:view:35:105")
var xW3B=_mz(z,'view',['class',113,'style',1],[],eT3B,tS3B,gg)
cs.pop()
_(bU3B,xW3B)
return bU3B
}
lQ3B.wxXCkey=2
_2z(z,111,aR3B,c82B,f72B,gg,lQ3B,'seg','index','*this')
cs.pop()
cs.pop()
_(oN3B,cO3B)
cs.pop()
_(cA3B,oN3B)
cs.push("pages/watch/index.wxml:view:36:10")
var oX3B=_n('view')
_rz(z,oX3B,'class',115,c82B,f72B,gg)
var fY3B=_oz(z,116,c82B,f72B,gg)
_(oX3B,fY3B)
cs.pop()
_(cA3B,oX3B)
cs.push("pages/watch/index.wxml:view:37:10")
var cZ3B=_n('view')
_rz(z,cZ3B,'class',117,c82B,f72B,gg)
cs.push("pages/watch/index.wxml:view:37:32")
var h13B=_n('view')
_rz(z,h13B,'class',118,c82B,f72B,gg)
var o23B=_oz(z,119,c82B,f72B,gg)
_(h13B,o23B)
cs.pop()
_(cZ3B,h13B)
cs.pop()
_(cA3B,cZ3B)
cs.pop()
_(h92B,cA3B)
return h92B
}
x52B.wxXCkey=2
_2z(z,88,o62B,e,s,gg,x52B,'item','index','symbol')
cs.pop()
var xQ2B=_v()
_(oP2B,xQ2B)
if(_oz(z,120,e,s,gg)){xQ2B.wxVkey=1
cs.push("pages/watch/index.wxml:view:39:8")
cs.push("pages/watch/index.wxml:view:39:8")
var c33B=_n('view')
_rz(z,c33B,'class',121,e,s,gg)
var o43B=_oz(z,122,e,s,gg)
_(c33B,o43B)
cs.pop()
_(xQ2B,c33B)
cs.pop()
}
cs.push("pages/watch/index.wxml:view:40:8")
var l53B=_mz(z,'view',['bindtap',123,'class',1],[],e,s,gg)
cs.push("pages/watch/index.wxml:image:40:64")
var a63B=_mz(z,'image',['class',125,'src',1],[],e,s,gg)
cs.pop()
_(l53B,a63B)
var t73B=_oz(z,127,e,s,gg)
_(l53B,t73B)
cs.pop()
_(oP2B,l53B)
xQ2B.wxXCkey=1
cs.pop()
_(a2ZB,oP2B)
cs.push("pages/watch/index.wxml:view:42:6")
var e83B=_n('view')
_rz(z,e83B,'class',128,e,s,gg)
var b93B=_oz(z,129,e,s,gg)
_(e83B,b93B)
cs.pop()
_(a2ZB,e83B)
cs.push("pages/watch/index.wxml:view:43:6")
var o03B=_n('view')
_rz(z,o03B,'class',130,e,s,gg)
cs.pop()
_(a2ZB,o03B)
cN1B.wxXCkey=1
hO1B.wxXCkey=1
cs.pop()
}
a2ZB.wxXCkey=1
cs.pop()
_(r,l1ZB)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
window.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
cs=[]
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(window.__webview_engine_version__)!='undefined'&&window.__webview_engine_version__+1e-6>=0.02+1e-6&&window.__mergeData__)
{
env=window.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(window.__webview_engine_version__)=='undefined'|| window.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(cs, env);
console.log(err)
throw err
}
return root;
}
}
}

;
      return $gwx;
    })({});