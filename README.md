<h1 align="center"><img src="miniprogram/assets/mark.png" width="30" alt=""> Aegis Research</h1>

<p align="center">
  <strong>跨市场股票与 ETF 量化研究终端</strong><br>
  Web 与微信小程序预览共用一个模拟账户。两端都能看行情、改策略、查成交。
</p>

<p align="center">
  <a href="https://github.com/tsungseu/aegis-research/releases/download/v0.2.0-beta/Aegis_Research_0.2.0-beta_win311.zip"><strong>下载 Windows 离线包 · 147.2 MiB</strong></a><br>
  <a href="https://github.com/tsungseu/aegis-research/releases/tag/v0.2.0-beta">v0.2.0-beta 预发布说明</a>
  · <a href="docs/0.2.0-beta.md">使用指南</a>
  · <a href="docs/0.2.0-beta.md#保留旧账户升级">旧版升级</a>
</p>

<p align="center">
  <a href="docs/screenshots/v0.2.0-beta/web-watch.png"><img src="docs/screenshots/v0.2.0-beta/web-watch.png" width="76%" alt="Web 自选行情，QQQ 日线、均线、吊灯止损与 ETF 轮动信号"></a>
  <a href="docs/screenshots/v0.2.0-beta/mini-watch.png"><img src="docs/screenshots/v0.2.0-beta/mini-watch.png" width="22%" alt="微信小程序浏览器预览，同一只 QQQ 的日线、成交量与模拟下单入口"></a>
</p>

<p align="center"><sub>Web 与小程序预览中的 QQQ 日线 · 点击查看原图</sub></p>

## 安装与登录

请先在 **Windows x64** 上安装 **64 位 Python 3.11**。本地演练无需微信 AppID、券商账户或富途 OpenD。全部交易使用虚拟资金，不向券商发单。

1. [下载 Windows 离线包](https://github.com/tsungseu/aegis-research/releases/download/v0.2.0-beta/Aegis_Research_0.2.0-beta_win311.zip)，完整解压到本机短路径，例如 `D:\Aegis`。离线包内含 64 个依赖文件，GitHub 自动生成的源码包不含这些文件。
2. 双击 **`start-local.cmd`**，保持命令窗口打开。首次启动会创建 `.venv`、安装依赖并启动两个页面。
3. 在 [Web 工作台](http://127.0.0.1:8501/?page=paper) 和 [小程序预览](http://127.0.0.1:8765/?page=paper) 分别点 **本地测试登录**。任选一端点 **领取 $1,000 并开通**。同一账户只入账一次，持仓、流水、自选分组和策略版本两端同步。
4. Web 点左栏 **量化**，小程序预览点 **模拟 → 限价交易**。两端都可以进入策略工坊、历史回测和行情演练。

本地测试账户对这台电脑的使用者开放。请勿录入私人资料或将测试服务暴露到公网。已有账户请先阅读[保留旧账户升级](docs/0.2.0-beta.md#保留旧账户升级)，避免直接覆盖旧目录。

<details>
<summary>校验安装包与更换启动端口</summary>

下载文件名为 `Aegis_Research_0.2.0-beta_win311.zip`。在下载目录运行以下命令，比对 SHA-256。

```powershell
Get-FileHash .\Aegis_Research_0.2.0-beta_win311.zip -Algorithm SHA256
```

```text
2232439723c6cd69915af5b5eb9383e797439824101412924c9212c4b341fb40
```

在解压后的项目根目录执行 `.\start-local.cmd`。若默认端口被占用，改用以下命令，并按窗口显示的地址访问两端。

```powershell
.\start-local.cmd --web-port 18501 --mini-port 18765
```

按 `Ctrl+C` 停止服务。遇到登录或环境配置问题时，参阅[本地测试账号指南](docs/本地测试账号.md)。

</details>

## 第一笔演练交易

打开 **行情演练**，选择 **触价分笔 · 断线与止损**，点 **启动离线演练**。另一端打开同一页即可跟随。场景自带独立的 1,000 美元示例资金，操作不会改动日常模拟账户。

1. **在 Web 挂单。** 选择 QQQ，限价 50 美元，数量 4 股。点「预览买入」，确认演练买入后冻结 200.16 美元，可用 799.84 美元。
2. **在小程序预览点「单步」。** 其中 2 股按含滑点价 49.90 美元成交，余下 2 股继续冻结 100.08 美元。
3. **在任一端撤单。** 到「演练委托」点「撤余量」。账户保留已成交的 2 股，可用余额回到 **900.120160 美元**。

<details>
<summary>查看同一笔委托部分成交时的双端截图</summary>

<p align="center">
  <a href="docs/screenshots/v0.2.0-beta/web-replay.png"><img src="docs/screenshots/v0.2.0-beta/web-replay.png" width="76%" alt="Web 行情演练，QQQ 委托 4 股、成交 2 股，剩余 2 股可撤销"></a>
  <a href="docs/screenshots/v0.2.0-beta/mini-replay.png"><img src="docs/screenshots/v0.2.0-beta/mini-replay.png" width="22%" alt="小程序预览同步显示冻结 100.08 美元及可用资金 800.040160 美元"></a>
</p>

</details>

接着点 **开启持仓保护**，逐步推进断线、下穿与反弹事件。打开成交详情，查看触发止损的价格、时间和退出原因。[查看演练与历史回放指南](docs/0.2.0-beta.md#用三分钟验证双端联动)

## v0.2.0-beta 功能导览

<table>
  <thead><tr><th width="112">工作区</th><th align="left">可以做什么</th></tr></thead>
  <tbody>
    <tr><td>行情交易</td><td>管理自选和星标，设置价格提醒。支持分时、1 / 3 / 5 / 15 / 30 / 60 分钟 K 线、日线和四图同列。</td></tr>
    <tr><td>委托成交</td><td>模拟买卖股票和 ETF，支持美股碎股、当日限价单、部分成交与跨端撤单。核对冻结资金、持仓成本、费用和汇兑损益。</td></tr>
    <tr><td>策略工坊</td><td>编辑筛选条件、排序、配仓和风控，保存草稿并比较版本。每条策略可使用固定名单或跟随自选组。</td></tr>
    <tr><td>历史回测</td><td>比较四个模板的日线表现，或为自选标的做跨日分钟回测。查看净值、基准、回撤、月度收益和逐笔成交。</td></tr>
    <tr><td>决策复盘</td><td>按轮次查看所有候选，核对入选、落选、未成交或风控退出的原因，追溯关联委托。</td></tr>
    <tr><td>行情演练</td><td>模拟触价分笔和组合急跌，或载入真实历史。两端可暂停、单步、加速和重开，旧场景保留为只读。</td></tr>
    <tr><td>行情数据</td><td>补齐日线、分钟线和汇率，导入 CSV 或 Parquet。检查时区、重复记录和交易日缺口，追踪数据版本。</td></tr>
  </tbody>
</table>

### 试算策略，再决定是否自动执行

在「策略工坊」选择 **股基各半、强势个股、美股 ETF 轮动、跨市场 ETF 轮动** 中的任一模板。下图给「美股 ETF 轮动」加了一条条件，要求 20 日收益率大于 0。点 **试算候选** 后，示例中的 20 只 ETF 有 2 只入选。两端都能核对目标权重、费用和滑点。试算不会下单。

<p align="center">
  <a href="docs/screenshots/v0.2.0-beta/web-strategy.png"><img src="docs/screenshots/v0.2.0-beta/web-strategy.png" width="76%" alt="Web 策略工坊，编辑 ETF 动量轮动的候选名单、买入条件、排序与配仓"></a>
  <a href="docs/screenshots/v0.2.0-beta/mini-strategy.png"><img src="docs/screenshots/v0.2.0-beta/mini-strategy.png" width="22%" alt="小程序策略试算，同一条件下 20 只候选中有 2 只入选"></a>
</p>

**自动交易默认关闭。** 保存草稿或发布版本后，还需单独预览授权影响并确认启用。两端都能停止自动交易，关闭后保留持仓和手动委托。退出登录不会停机，断线时以重连后的服务端回执为准。

- **调仓周期**可选每 1、5 或 20 个交易日收盘后执行，也可在盘中每 5、15 或 30 分钟执行。止盈止损独立于调仓周期检查。
- **手动委托与策略冲突时**，风控优先允许强退时撤销冲突余单，手动优先只处理未冻结的数量，量化完全接管可撤销冲突余量后重新计算。启用前请确认授权范围，原有手动持仓也可能受策略管理。

### 微信小程序预览

从左到右依次是模拟账户、调仓风控和连续分钟回测。截图来自本机浏览器中的小程序预览，使用隔离测试账户。微信真机登录、富途实际行情权限和云端常驻仍待联调。

<p align="center">
  <a href="docs/screenshots/v0.2.0-beta/mini-account.png"><img src="docs/screenshots/v0.2.0-beta/mini-account.png" width="32%" alt="微信小程序预览，领取后的 1,000 美元模拟账户"></a>
  <a href="docs/screenshots/v0.2.0-beta/mini-risk.png"><img src="docs/screenshots/v0.2.0-beta/mini-risk.png" width="32%" alt="微信小程序预览，编辑排名、配仓上限与 ATR 吊灯参数"></a>
  <a href="docs/screenshots/v0.2.0-beta/mini-backtest.png"><img src="docs/screenshots/v0.2.0-beta/mini-backtest.png" width="32%" alt="微信小程序预览，连续分钟回测的净值、回撤及交易费用"></a>
</p>

## 行情来源与回测

| 当前条件 | 可用功能 |
| --- | --- |
| 本地离线 | 内置行情演练、随包美股日线、三种美股模板回测。 |
| 联网或自行导入 | 补齐境内及香港 ETF 和汇率后，可比较四个模板。免费数据源的历史窗口和请求频率有限。 |
| 已登录富途 OpenD 并取得相应权限 | 实时行情、五档盘口、逐笔成交、日常限价撮合和盘中自动交易。缺少权限时显示未连接或不可用。 |

想用真实历史数据回测，可以在「行情数据」点 **准备真实样本**。完成后到「历史回测」点 **填入真实分钟样本 → 检查覆盖 → 运行回测**。示例使用 AAPL、QQQ 和 510300.SH，实际区间按可用的共同交易日确定。点 **回放本段** 可检查信号与成交顺序。

<details>
<summary>查看 Web 连续分钟回测与数据限制</summary>

![Web 连续分钟回测，两个策略的费用、净值、回撤与逐笔成交明细](docs/screenshots/v0.2.0-beta/web-backtest.png)

示例包含两个交易日、2,036 根分钟线。短区间年化波动很大。使用当前名单回看会产生幸存者偏差。缺少历史 QDII 溢价时禁止相应增持，无法还原缺失时点的强平，相关结果会标出比较限制。

</details>

要添加全球 ETF，在 Web 顶部点 **＋ 全球 ETF**，输入 `1306.T`、`VFV.TO` 或「纳指」，核验市场和计价单位后加入自选。人民币组合台账与美元模拟账户分开记账。[全球 ETF 检索与市场代码](docs/全球ETF.md) · [Web 工作台、轮动公式与快捷键](docs/Web工作台.md)

## 使用文档与开发

| 用途 | 文档 |
| --- | --- |
| 安装、升级与恢复 | [本地测试账号](docs/本地测试账号.md) · [升级与账本恢复](docs/0.2.0-beta.md#保留旧账户升级) · [行情导入与研究](docs/0.2.0-beta.md#历史数据与研究) |
| 模拟与自动交易 | [模拟交易](docs/模拟交易.md) · [授权与冲突模式](docs/0.2.0-beta.md#日常交易与自动授权) · [富途 OpenD 盘中设置](docs/盘中自动交易.md) |
| 微信接入 | [小程序说明](docs/微信小程序.md) · [微信账户与部署](docs/微信账户与部署.md) · [小程序接口](docs/小程序接口.md) · [登录与同步验收](docs/微信登录验收.md) |

<details>
<summary>从源码运行与复测</summary>

在 Windows x64 上准备 64 位 Python 3.11。源码首次安装需要联网。要复现本版，请检出 `v0.2.0-beta` 标签。日常使用无需安装 Node.js。

```powershell
git clone --branch v0.2.0-beta --depth 1 https://github.com/tsungseu/aegis-research.git
Set-Location -LiteralPath .\aegis-research
.\start-local.cmd --no-browser --check
.\start-local.cmd
```

Web 入口是 [app.py](app.py)，小程序预览和接口由 [mobile_gateway.py](mobile_gateway.py) 提供。修改[双端共享逻辑](miniprogram/utils/workbench.js)或小程序页面后，使用 Node.js 20 以上版本重建预览。关闭运行中的服务后，在项目根目录执行以下命令。

```powershell
.\.venv\Scripts\python.exe -W error -m unittest discover -s tests -p "test_*.py" -v
npm install
npm run build
npm test
```

本版在 Windows 本机通过 17 项验收、227 项 Python 测试和 28 项前端测试。双端浏览器联测使用临时账户和 Edge，真实历史用例需要提前准备数据。[完整复测命令](docs/0.2.0-beta.md#开发验证) · [依赖版本](requirements-win-py311.txt) · [新用户默认标的池](config/universe.default.yaml)

</details>

本项目仅用于研究和模拟。历史表现、回测结果和概率区间均不构成投资建议或收益承诺。
