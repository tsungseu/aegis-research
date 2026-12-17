# Aegis Research · 全球 ETF 与自选

## 搜索与添加

1. 打开 [本地工作台](http://localhost:8501)，选择顶部 **＋ 全球 ETF** 或左侧 **市场**。窄屏顶部保留蓝色加号。
2. 输入证券代码、英文名、常用中文简称或主题。输入时先过滤本地索引。点击 **在线搜索** 或按回车后再向数据源查询。可以按完整代码检索索引外的基金，例如 `XIC.TO`。中文名覆盖常用索引和可取得的沪深 ETF 名录。输入 `纳指`、`日经` 或 `半导体` 可直接看本地匹配。
3. 点击候选行的加号。系统读取近五年可用日线，核对基金身份、挂牌代码、报价单位和日期，展示原币收盘、实际可用天数及走势。已有自选行直接打开行情。
4. 可以改中文简称，选择已有自选分组。默认 **加入自选**，保存后自动打开图表。新基金需要的历史汇率会一同取得，成功后无需再手动同步全库。
5. 如需参与排名，勾选 **纳入轮动池**，核对同源分组和交易单位。也可日后从报价详情底部或「数据 → 标的池 → 编辑」修改。移回观察名单不会删除历史。仍在持仓台账中的标的不能退出轮动或移除。

习惯市场前缀时，可直接输入 `US.VOO`、`HK.02800`、`SH.510300`、`SZ.159915`、`JP.1306` 或 `SG.ES3`。搜索、基金核验与自选均使用统一的挂牌代码。同一只港股 ETF 的 `02800`、`HK.02800` 和 `2800.HK` 会识别为同一项。

![全球 ETF 搜索与交易所代码](screenshots/11_global.png)

[查看添加前的行情核验](screenshots/16_add.png) · [自选分组](screenshots/12_groups.png)

**自选分组与同源分组用途不同。** 自选分组只决定看盘范围，一只基金可放入多组。同源分组决定选股互斥。例如 `QQQ` 和 `513100.SH` 默认共用 `US_TECH`。给相同指数的不同挂牌基金设置相同的同源组。目录外的品种会先生成独立组名，纳入轮动前需要自行核对指数。

## 看盘

- 在自选栏点文件夹新建、重命名、删除、拖动调整组序，也能用上下箭头排列。报价栏的文件夹可把选中标的放进多个组。删除组不会删除基金。分组名旁的下拉菜单可选择持仓、轮动、观察或特定市场。
- 自选列表显示基金简称、交易所标识、代码、最近 36 个实际交易日走势和收盘涨跌。点击行、按 ↑ ↓、点击底部报价条或信号行都可以查看对应基金。右栏可在报价详情和策略监控之间切换。
- 点击四格图标或 **多股同列**。单页显示同组最多四只基金，按自选排序分页。点图联动报价，点图内右上角展开单只 K 线。移动指针可对齐同一日期，休市标的不会虚构 K 线。区间为最近 21、63、126、252 个合并交易日。
- 点击图表币种或自选栏底部的「原币显示」切换整个行情区。策略信号、目标、止损判断、台账、历年、概率锥和回测统一按人民币。原币图中的均线和止损价使用当地计价重新计算。两种口径的收益和止损可能不同。
- 自选栏底部的「外汇牌价」会展开[汇率明细](screenshots/17_fx.png)。也可以在「数据 → 汇率」查看各币种的历史覆盖、最近 36 日走势及关联基金，点代码可返回相应行情。
- 详情中的「20 日量比」为当天成交量与前 20 个交易日平均成交量之比。52 周高低按有数据的最近 52 个自然周统计。分时成交、委托队列、盘口深度和实盘交易不在此应用内。

![同组四只基金行情联动](screenshots/14_multi.png)

[亚太自选与四图联动示例](screenshots/15_global_grid.png)使用独立验收目录中的真实日线。默认配置未加入此示例分组。

## 交易所后缀

项目支持下列 29 个市场标识。下表是联网验收取样，覆盖范围由数据供应商决定。后缀决定挂牌市场，货币从每只基金的元数据单独读取。例子用于演示检索与验证。

| 市场 | 可输入的代码 | 本轮样本的计价单位 |
| --- | --- | --- |
| 美国 | `VOO`、`US.VOO` | USD |
| 香港 | `2800.HK`、`HK.02800`、`02800` | HKD |
| 沪深 | `159915.SZ`、`159941`、`SH.510300` | CNY |
| 东京 | `1306.T`、`1321.T` | JPY |
| 伦敦 | `ISF.L`、`CSPX.L` | GBp 换算为 GBP、USD |
| 德国 Xetra | `SXR8.DE`、`EXS1.DE` | EUR |
| 多伦多 | `VFV.TO`、`XIC.TO` | CAD |
| 澳大利亚 | `A200.AX` | AUD |
| 新加坡 | `ES3.SI` | SGD |
| 台湾 | `0050.TW` | TWD |
| 韩国 | `069500.KS` | KRW |
| 巴黎 | `CAC.PA` | EUR |
| 阿姆斯特丹 | `IWDA.AS` | EUR |
| 米兰 | `CSSPX.MI` | EUR |
| 瑞士 | `CSSMI.SW` | CHF |
| 西班牙 | `LYXIB.MC` | EUR |
| 瑞典 | `XACT-SVERIGE.ST` | SEK |
| 丹麦 | `XACTC25.CO` | DKK |
| 芬兰 | `SLG-OMXH25.HE` | EUR |
| 挪威 | `OBXD.OL` | NOK |
| 印度 | `NIFTYBEES.NS` | INR |
| 新西兰 | `FNZ.NZ` | NZD |
| 巴西 | `BOVA11.SA` | BRL |
| 墨西哥 | `NAFTRACISHRS.MX` | MXN |
| 南非 | `STX40.JO` | ZAc 换算为 ZAR |
| 马来西亚 | `0820EA.KL` | MYR |
| 泰国 | `TDEX.BK` | THB |
| 印度尼西亚 | `XIIT.JK` | IDR |
| 波兰 | `ETFBW20TR.WA` | PLN |

## 行情与核验

- 上游日线和在线英文检索使用 Yahoo Finance。数据源限流或断连时保留已下载的本地行情。同步默认基金沿用 yfinance、AKShare 等来源。联网时仅向相应行情服务发送查询、市场代码及所需时间区间。自选分组、仓位、现金、成本不会作为查询参数发送。
- 新加入的非人民币标的必须取得可对齐的历史汇率。优先直兑，若只返回当天一个点、起始过晚、样本严重稀疏或近期断档，改用相同交易日的美元兑人民币除以美元兑当地货币。两个来源都不满足条件时停止添加，不使用当天一笔价格向前填充。原 PRD 指定的美元、港币参考值只用于已有配置在相应文件完全缺失时的应急展示，并提示风险。
- 保留日线原始报价单位，人民币价格等于复权价乘单位倍率再乘汇率。英镑便士 GBp/GBX 与南非分 ZAc 的倍率为 0.01。独立核验时与原文件逐项复算。参见[伦敦证券交易所关于 GBX 的说明](https://docs.londonstockexchange.com/sites/default/files/documents/turquoise_trading_services_description_3.pdf#page=41)。
- 若搜索服务未返回基金，但有完整代码，可以点击「按完整代码核验」。普通股票、指数、无法匹配基金身份或币种不明的标的会被拒绝。部分交易所的基金被统一标记为 EQUITY。沪深用[天天基金名录](https://fund.eastmoney.com/js/fundcode_search.js)核对，印度 NSE 用[交易所上市 ETF 文件](https://www.nseindia.com/static/market-data/securities-available-for-trading)核对。
- 少数在源站归类异常的挂牌产品使用已核对的代码、正式名称和币种联合识别。资料包括 [BOVA11](https://www.blackrock.com/br/products/251816/)、[XACT Sverige](https://www.xact.se/sv/Products)、[FNZ](https://www.smartinvest.co.nz/funds-and-performance/etf-performance)、[NAFTRAC](https://www.blackrock.com/mx/intermediarios/productos/251895/ishares-naftrac-fund)、[STX40](https://satrix.co.za/media/92279?inline=true#page=1)、[0820EA](https://www.aminvest.com/f4gbmetf/fund-information) 和 [TDEX](https://www.set.or.th/en/market/product/etf/quote/TDEX/factsheet)。其他无法核实的个股不会因为名称含 ETF 就自动入池。
- 新增境外基金的交易单位在供应商未提供时默认按 1 份估算。真实交易单位、币种、手续费、交易时间及券商可交易性请另行核对。境内 ETF 固定按 100 份整手，QDII 可开启溢价监控，已识别境外指数的场内基金保留监控。报价为可取得的复权收盘，可能存在延迟或历史修订。
- 每个微信账户有自己的 `config/universe.yaml`。`watch_only` 保存观察基金，`watch_groups` 保存自选分组，`universe` 保存轮动资产。星标保存在各自的服务端账本中，两端共用。布局偏好保留在本机。

## 交互参考

原版采用 PRD 的 TradingView Dark Pro 配色。当前仍使用 Aegis Research 品牌、蓝色主操作以及绿涨红跌规则。自选与行情组织方式参考[富途管理自选](https://www.futuhk.com/hans/manual/topic11_52)、[多股同列](https://www.futuhk.com/hans/manual/topic11_54)、[报价条设置](https://www.futuhk.com/hans/manual/topic11_55)及 [moomoo 自选说明](https://www.moomoo.com/mm/hans/support/topic3_40)。项目独立运行，不登录券商或发送委托。
