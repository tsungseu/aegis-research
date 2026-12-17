"""交易所后缀、行情单位与 ETF 检索。市场不等于结算货币。"""
from __future__ import annotations

import csv
import io
import json
import re
from dataclasses import dataclass
from functools import lru_cache
from time import time

import requests


@dataclass(frozen=True)
class Venue:
    name: str
    suffix: str
    tv: str
    currency: str
    zone: str
    close: int  # HHMM，本地常规交易结束后才接受当日收盘。


VENUES = {
    "US": Venue("美股", "", "", "USD", "America/New_York", 1600),
    "HK": Venue("港股", "HK", "HKEX", "HKD", "Asia/Hong_Kong", 1610),
    "CN": Venue("沪深", "SH SZ", "", "CNY", "Asia/Shanghai", 1500),
    "JP": Venue("东京", "T", "TSE", "JPY", "Asia/Tokyo", 1530),
    "UK": Venue("伦敦", "L", "LSE", "GBP", "Europe/London", 1635),
    "DE": Venue("德国", "DE", "XETR", "EUR", "Europe/Berlin", 1735),
    "CA": Venue("多伦多", "TO", "TSX", "CAD", "America/Toronto", 1600),
    "AU": Venue("澳洲", "AX", "ASX", "AUD", "Australia/Sydney", 1615),
    "SG": Venue("新加坡", "SI", "SGX", "SGD", "Asia/Singapore", 1716),
    "TW": Venue("台湾", "TW", "TWSE", "TWD", "Asia/Taipei", 1330),
    "KR": Venue("韩国", "KS", "KRX", "KRW", "Asia/Seoul", 1530),
    "FR": Venue("巴黎", "PA", "EURONEXT", "EUR", "Europe/Paris", 1735),
    "NL": Venue("阿姆斯特丹", "AS", "EURONEXT", "EUR", "Europe/Amsterdam", 1735),
    "IT": Venue("米兰", "MI", "MIL", "EUR", "Europe/Rome", 1735),
    "CH": Venue("瑞士", "SW", "SIX", "CHF", "Europe/Zurich", 1731),
    "ES": Venue("西班牙", "MC", "BME", "EUR", "Europe/Madrid", 1735),
    "SE": Venue("瑞典", "ST", "OMXSTO", "SEK", "Europe/Stockholm", 1730),
    "DK": Venue("丹麦", "CO", "OMXCOP", "DKK", "Europe/Copenhagen", 1700),
    "FI": Venue("芬兰", "HE", "OMXHEX", "EUR", "Europe/Helsinki", 1830),
    "NO": Venue("挪威", "OL", "OSL", "NOK", "Europe/Oslo", 1625),
    "IN": Venue("印度", "NS BO", "NSE", "INR", "Asia/Kolkata", 1530),
    "NZ": Venue("新西兰", "NZ", "NZX", "NZD", "Pacific/Auckland", 1700),
    "BR": Venue("巴西", "SA", "BMFBOVESPA", "BRL", "America/Sao_Paulo", 1800),
    "MX": Venue("墨西哥", "MX", "BMV", "MXN", "America/Mexico_City", 1500),
    "ZA": Venue("南非", "JO", "JSE", "ZAR", "Africa/Johannesburg", 1700),
    "MY": Venue("马来西亚", "KL", "MYX", "MYR", "Asia/Kuala_Lumpur", 1700),
    "TH": Venue("泰国", "BK", "SET", "THB", "Asia/Bangkok", 1700),
    "ID": Venue("印尼", "JK", "IDX", "IDR", "Asia/Jakarta", 1615),
    "PL": Venue("波兰", "WA", "GPW", "PLN", "Europe/Warsaw", 1705),
}
SUFFIXES = {x: k for k, v in VENUES.items() for x in v.suffix.split()}
CURRENCIES = {k: v.currency for k, v in VENUES.items()}
VALID_CCY = set(CURRENCIES.values()) | {"CNH", "ILS", "AED", "HUF", "CZK", "TRY", "PHP"}
SYMBOLS = {k: r"[A-Z0-9][A-Z0-9-]{0,18}\.(?:" + "|".join(v.suffix.split()) + ")"
           for k, v in VENUES.items()}
SYMBOLS.update({"US": r"[A-Z][A-Z0-9-]{0,15}", "HK": r"[0-9]{4,5}\.HK", "CN": r"[0-9]{6}\.(SH|SZ)"})
RESERVED = {"CON", "NUL", "AUX", "PRN", *(f"COM{i}" for i in range(1, 10)), *(f"LPT{i}" for i in range(1, 10))}
HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"}


def market_of(symbol: str) -> str:
    return SUFFIXES.get(symbol.rpartition(".")[2], "") if "." in symbol else "US"


def canonical(ticker: str) -> str:
    code = str(ticker).strip().upper()
    # 接受证券软件常见的市场前缀与 Yahoo 后缀，持久化只保留唯一内部代码。
    prefix = re.fullmatch(r"(US|HK|SH|SZ|JP|SG)\.([A-Z0-9-]{1,18})", code)
    if prefix:
        tag, ident = prefix.groups()
        code = ident + {"US": "", "HK": ".HK", "SH": ".SH", "SZ": ".SZ",
                        "JP": ".T", "SG": ".SI"}[tag]
    elif re.fullmatch(r"0[0-9]{4}", code):
        code += ".HK"
    elif code.endswith(".US"):
        code = code[:-3]
    if code.endswith(".SS"):
        code = code[:-3] + ".SH"
    if re.fullmatch(r"[0-9]{1,5}\.HK", code):
        code = f"{int(code[:-3]):04}.HK"
    if re.fullmatch(r"(?:5\d{5}|1[568]\d{4})", code, re.ASCII):
        code += ".SH" if code.startswith("5") else ".SZ"
    market = market_of(code)
    if (not market or not re.fullmatch(SYMBOLS[market], code, re.ASCII)
            or code.split(".")[0] in RESERVED):
        raise ValueError("请使用交易所代码和后缀，例如 VOO、2800.HK、1306.T、SXR8.DE。")
    return code


def yahoo_symbol(symbol: str) -> str:
    return symbol[:-3] + ".SS" if symbol.endswith(".SH") else symbol


def tv_code(symbol: str, exchange: str = "") -> str:
    code, _, suffix = symbol.partition(".")
    venue = {"SH": "SSE", "SZ": "SZSE", "BO": "BSE"}.get(suffix, VENUES[market_of(symbol)].tv)
    if not venue:
        venue = {"NGM": "NASDAQ", "NMS": "NASDAQ", "NCM": "NASDAQ", "PCX": "AMEX",
                 "NYQ": "NYSE", "BTS": "CBOE", "ASE": "AMEX"}.get(exchange, "")
    if suffix == "HK":
        code = str(int(code))
    return f"{venue}:{code}" if venue else symbol


def quote_unit(value: str) -> tuple[str, float]:
    """保留供应商原始 OHLC，转换为主要货币单位时仅在面板上应用一次倍率。"""
    minor = {"GBp": "GBP", "GBX": "GBP", "ZAc": "ZAR", "ZAC": "ZAR", "ILA": "ILS"}
    if value in minor:
        return minor[value], .01
    if value not in VALID_CCY:
        raise ValueError(f"尚未接入报价单位 {value or '（未知）'}，未写入。")
    return value, 1.0


def fx_pair(ccy: str) -> tuple[str, str, float | None]:
    if ccy not in VALID_CCY or ccy == "CNY":
        raise ValueError("不支持的外汇代码。")
    return ("CNY=X" if ccy == "USD" else ccy + "CNY=X", ccy.lower() + "cny",
            {"USD": 7.20, "HKD": .92}.get(ccy))


def default_group(symbol: str) -> str:
    return "ETF_" + symbol.replace(".", "_").replace("-", "_")


def venues_public() -> dict:
    return {k: {"name": v.name, "suffix": v.suffix} for k, v in VENUES.items()}


# 中文快捷索引只用于名称、主题与建议分组。价格、币种和基金身份在用户选择后独立核实。
_CARDS = """
VOO|先锋标普500|US_BROAD|Vanguard SP500 美国大盘
VTI|先锋美国全市场|US_TOTAL|Vanguard Total Stock Market
QQQM|景顺纳斯达克100|US_TECH|Invesco Nasdaq 纳指 科技
SCHD|嘉信美国红利|US_DIVIDEND|Schwab Dividend 高股息
VT|先锋全球股票|WORLD_ALL|Vanguard Total World
SMH|半导体指数|US_SEMI|VanEck Semiconductor 芯片
SOXX|安硕半导体|US_SEMI|iShares Semiconductor 芯片
IWM|安硕罗素2000|US_SMALL|iShares Russell 2000 小盘
VGT|先锋信息技术|US_IT|Vanguard Technology 科技
DIA|道琼斯工业平均|US_DOW|Dow Jones 道指
IVV|安硕标普500|US_BROAD|iShares SP500
VXUS|先锋非美股票|INTL_ALL|Vanguard Total International
EEM|安硕新兴市场|EMERGING|iShares Emerging Markets
EWJ|安硕日本股票|JP_BROAD|iShares MSCI Japan 日股
KWEB|中国海外互联网|CN_WEB|KraneShares 中概
VWO|先锋新兴市场|EMERGING|Vanguard Emerging Markets
SLV|安硕白银|SILVER|Silver
IAU|安硕黄金|GOLD|Gold
SGOV|美国超短期国债|US_TBILL|iShares Treasury 短债
BND|先锋美国综合债券|US_AGG|Vanguard Bond 债基
QQQ|纳斯达克100|US_TECH|Invesco 纳指 Nasdaq 科技
SPY|标普500|US_BROAD|SPDR 美国大盘 SP500
GLD|黄金信托|GOLD|SPDR Gold
TLT|长期美国国债|US_BOND|iShares 美债 Treasury
2800.HK|盈富基金|HK_HSI|Tracker Fund 恒生指数 港股
2828.HK|恒生中国企业|HK_HSCEI|国企 港股
3067.HK|安硕恒生科技|HK_TECH|iShares 恒科 港股
3033.HK|南方恒生科技|HK_TECH|恒科 港股
2840.HK|SPDR 黄金|GOLD|Gold 港股
3188.HK|华夏沪深300|CN_LARGE|中国 A股
159915.SZ|创业板ETF|CN_GROWTH|易方达
588000.SH|科创50ETF|CN_STAR|华夏 科创板
510050.SH|上证50ETF|CN_50|华夏
510300.SH|沪深300ETF|CN_LARGE|华泰柏瑞
510500.SH|中证500ETF|CN_MID|南方
518880.SH|黄金ETF|GOLD|华安
513100.SH|纳斯达克100ETF|US_TECH|纳指 QDII
513500.SH|标普500ETF|US_BROAD|QDII
513180.SH|恒生科技ETF|HK_TECH|恒科 QDII
159941.SZ|纳指ETF|US_TECH|纳斯达克100 广发 QDII
159920.SZ|恒生ETF|HK_HSI|华夏 QDII
513520.SH|日经225ETF|JP_NIKKEI|华夏 日本 QDII
1306.T|东证指数 TOPIX|JP_TOPIX|日本 东京 日股 野村
1321.T|日经225|JP_NIKKEI|日本 东京 日股 Nikkei 野村
1329.T|安硕日经225|JP_NIKKEI|日本 东京 日股 Nikkei iShares
CSPX.L|安硕标普500 UCITS|US_BROAD|伦敦 英国 iShares SP500
VUSA.L|先锋标普500 UCITS|US_BROAD|伦敦 英国 Vanguard SP500
ISF.L|安硕富时100|UK_FTSE|伦敦 英国 FTSE 100 iShares
VWRL.L|先锋富时全球股票|WORLD_ALL|伦敦 英国 Vanguard All World
SWDA.L|安硕全球发达市场|WORLD_DEV|伦敦 英国 iShares MSCI World
SXR8.DE|安硕标普500 UCITS|US_BROAD|德国 Xetra iShares SP500
EXS1.DE|安硕德国 DAX|DE_DAX|德国 Xetra iShares 欧洲
EUNL.DE|安硕全球发达市场|WORLD_DEV|德国 iShares MSCI World
VWCE.DE|先锋富时全球股票|WORLD_ALL|德国 Vanguard All World
VFV.TO|先锋标普500|US_BROAD|加拿大 多伦多 Vanguard SP500
XIU.TO|安硕加拿大60|CA_60|加拿大 多伦多 iShares TSX
A200.AX|澳洲200|AU_200|澳大利亚 Betashares
VAS.AX|先锋澳洲300|AU_300|澳大利亚 Vanguard
ES3.SI|海峡时报指数|SG_STI|新加坡 SPDR STI
0050.TW|元大台湾50|TW_50|台湾 台股 Yuanta
069500.KS|KODEX 韩国200|KR_200|韩国 KOSPI
CAC.PA|法国 CAC 40|FR_CAC|巴黎 欧洲 Amundi
IWDA.AS|安硕全球发达市场|WORLD_DEV|荷兰 阿姆斯特丹 iShares MSCI World
NIFTYBEES.NS|印度 Nifty 50|IN_NIFTY|India
BOVA11.SA|巴西 Bovespa|BR_IBOV|iShares
CSSPX.MI|安硕标普500 UCITS|US_BROAD|意大利 米兰 iShares SP500
CSSMI.SW|安硕瑞士 SMI|CH_SMI|瑞士 iShares Swiss
LYXIB.MC|西班牙 IBEX 35|ES_IBEX|Amundi Madrid
XACT-SVERIGE.ST|XACT 瑞典股票|SE_BROAD|Sweden Sverige
XACTC25.CO|XACT 丹麦 OMX 25|DK_OMXC25|Copenhagen ESG
SLG-OMXH25.HE|芬兰 OMX 25|FI_OMXH25|Helsinki Seligson
OBXD.OL|挪威 OBX|NO_OBX|DNB Oslo
FNZ.NZ|新西兰50|NZ_50|Smart NZ Top 50
NAFTRACISHRS.MX|安硕墨西哥 IPC|MX_IPC|iShares NAFTRAC
STX40.JO|南非40|ZA_40|Satrix JSE
0820EA.KL|马来西亚 FTSE4Good|MY_FTSE|Bursa Malaysia
TDEX.BK|泰国 SET50|TH_SET50|ThaiDEX Bangkok
XIIT.JK|印尼 IDX30|ID_IDX30|Premier Indonesia
ETFBW20TR.WA|波兰 WIG20TR|PL_WIG20|Beta Warsaw
"""
CATALOG = {code: {"symbol": code, "market": market_of(code), "name": name, "exposure_group": group,
                  "keywords": terms, "check_premium": "QDII" in terms}
           for code, name, group, terms in (row.split("|") for row in _CARDS.strip().splitlines())}

# 部分交易所用 EQUITY 泛指挂牌产品。仅对已核对发行人或交易所资料的明确代码兼容，
# 同时检查挂牌代码、返回的正式名称和计价单位。出处见 docs/全球ETF.md。
VERIFIED_LISTINGS = {
    "BOVA11.SA": ("BRL", "ISHARES IBOVESPA"),
    "XACT-SVERIGE.ST": ("SEK", "XACT SVERIGE (UCITS ETF)"),
    "FNZ.NZ": ("NZD", "SMART NZ TOP 50 ETF"),
    "NAFTRACISHRS.MX": ("MXN", "ISHARES NAFTRAC"),
    "STX40.JO": ("ZAc", "SATRIX 40 ETF"),
    "0820EA.KL": ("MYR", "FTSE4GOOD BURSA MALAYSIA ETF"),
    "TDEX.BK": ("THB", "THAIDEX SET50"),
}


@lru_cache(maxsize=2)
def cn_directory(period: int) -> dict[str, dict]:
    """沪深 ETF 在 Yahoo Chart 可能标作 EQUITY。以场内代码段与境内基金名录交叉核验。"""
    res = requests.get("https://fund.eastmoney.com/js/fundcode_search.js", headers=HEADERS, timeout=(3, 6))
    res.raise_for_status()
    payload = res.content.decode("utf-8-sig").partition("=")[2].strip().rstrip(";")
    funds = {}
    for code, abbr, name, category, *_ in json.loads(payload):
        if (not re.fullmatch(r"(?:5[0-9]{5}|1[568][0-9]{4})", code) or "ETF" not in name.upper()
                or "联接" in name or "连接" in name):
            continue
        symbol = canonical(code)
        funds[symbol] = {"symbol": symbol, "name": name, "market": "CN", "keywords": abbr,
                         "check_premium": "海外" in category or "QDII" in (name + category).upper()}
    if not funds:
        raise ValueError("境内 ETF 目录为空。")
    return funds


def cn_funds() -> dict[str, dict]:
    return cn_directory(int(time() // 21600))


@lru_cache(maxsize=2)
def nse_funds(period: int) -> dict[str, dict]:
    """部分 NSE 基金也被上游归为 EQUITY。以交易所公开 ETF 名录核验。"""
    res = requests.get("https://nsearchives.nseindia.com/content/equities/eq_etfseclist.csv",
                       headers=HEADERS, timeout=(3, 6))
    res.raise_for_status()
    funds = {}
    for row in csv.DictReader(io.StringIO(res.content.decode("utf-8-sig"), newline="")):
        try:
            code = canonical(row["Symbol"].strip() + ".NS")
            lot = int(row["MarketLot"])
        except (KeyError, TypeError, ValueError):
            continue
        funds[code] = {"symbol": code, "market": "IN", "lot_size": lot,
                       "name": (row.get("Underlying Asset") or code)[:50], "origin": "NSE"}
    if not funds:
        raise ValueError("NSE 名录为空。")
    return funds


def _remote_search(query: str) -> list[dict]:
    for host in ("query1", "query2"):
        try:
            r = requests.get(f"https://{host}.finance.yahoo.com/v1/finance/search",
                             params={"q": query, "quotesCount": 35, "newsCount": 0, "listsCount": 0,
                                     "enableFuzzyQuery": "false"}, headers=HEADERS, timeout=(2.5, 4))
            r.raise_for_status()
            break
        except requests.RequestException as exc:
            if host == "query2" or (exc.response is not None and 400 <= exc.response.status_code < 500):
                raise
    hits = []
    for q in r.json().get("quotes", []):
        if q.get("quoteType") != "ETF":
            continue
        try:
            sym = canonical(q["symbol"])
        except (KeyError, ValueError):
            continue
        hits.append({"symbol": sym, "market": market_of(sym),
                     "name": str(q.get("longname") or q.get("shortname") or sym)[:90]})
    return hits


@lru_cache(maxsize=144)
def _online(query: str, period: int) -> list[dict]:
    return _remote_search(query)


def discover(query: str) -> dict:
    """仅向固定服务发送主动提交的查询。非 ETF（包括同名个股、共同基金和期权）不显示。"""
    query = str(query).strip()
    if not 1 <= len(query) <= 80 or not query.isprintable():
        raise ValueError("请输入 1 至 80 个可见字符。")
    key = query.upper().replace(" ", "")
    cn_text = re.search(r"[\u3400-\u9fff]", query)
    results, errors = {}, []
    try:
        exact = canonical(key)
    except ValueError:
        exact = ""
    cn_code = exact and market_of(exact) == "CN"
    for code, hit in CATALOG.items():
        haystack = " ".join([hit["name"], code, hit["keywords"], VENUES[hit["market"]].name])
        if key in haystack.upper().replace(" ", "") or code == exact:
            results[code] = dict(hit, origin="中文索引")
    if cn_code or cn_text or key == "QDII":
        try:
            for sym, hit in cn_funds().items():
                if (exact == sym or key in hit["name"].upper() or key in hit["keywords"].upper()
                        or key == "QDII" and hit["check_premium"]):
                    results.setdefault(sym, dict(hit, origin="天天基金"))
        except (requests.RequestException, TypeError, ValueError, KeyError):
            errors.append("暂时无法读取沪深 ETF 名录")
    if not cn_text and not cn_code:
        try:
            # 美股市场前缀会被归一成无后缀代码，在线检索也使用归一后的符号。
            remote_key = yahoo_symbol(exact) if exact and ("." in key or "." in exact) else query
            for hit in _online(remote_key, int(time() // 300)):
                sym = hit["symbol"]
                results[sym] = {**hit, **CATALOG.get(sym, {}), "origin": "Yahoo Finance"}
        except (requests.RequestException, KeyError, TypeError, ValueError):
            errors.append("在线搜索暂不可用，可直接输入完整代码并核验")
    if key.endswith(".NS") or "NIFTY" in key or key == "印度":
        try:
            for sym, hit in nse_funds(int(time() // 21600)).items():
                if key == "印度" or key in sym or key in hit["name"].upper():
                    results.setdefault(sym, hit)
        except (requests.RequestException, ValueError, TypeError, KeyError):
            errors.append("暂时无法读取 NSE 名录")
    hits = sorted(results.values(), key=lambda r: (r["symbol"] != exact, not r["symbol"].startswith(key)))
    return {"hits": hits[:100], "total": len(hits), "exact": exact, "warning": " · ".join(errors)}


def description(symbol: str, meta: dict) -> dict:
    code = canonical(symbol)
    if canonical(str(meta.get("symbol", ""))) != code:
        raise ValueError("行情服务返回的代码不一致，未写入。")
    market = market_of(code)
    known = CATALOG.get(code, {})
    source = "Yahoo Finance"
    local = {}
    if market == "CN":
        try:
            local = cn_funds().get(code, {})
        except (requests.RequestException, ValueError, TypeError, KeyError):
            local = {}
        if local:
            source += " · 天天基金"
    if code.endswith(".NS"):
        try:
            local = nse_funds(int(time() // 21600)).get(code, {})
        except (requests.RequestException, ValueError, TypeError, KeyError):
            local = {}
        if local:
            source += " · NSE"
    if code in VERIFIED_LISTINGS and meta.get("instrumentType") == "EQUITY":
        unit, title = VERIFIED_LISTINGS[code]
        if str(meta.get("longName") or "").upper().startswith(title) and meta.get("currency") == unit:
            local = known
            source += " · 挂牌资料"
    if meta.get("instrumentType") != "ETF" and (meta.get("instrumentType") != "EQUITY" or not local):
        if market == "CN":
            raise ValueError("该代码未通过沪深 ETF 名录核验。请确认代码或稍后重试。")
        raise ValueError("未识别为交易所交易基金（ETF），已排除个股、指数、场外基金及其他证券。")
    raw_unit = str(meta.get("currency") or "")
    ccy, scale = quote_unit(raw_unit)
    official = str(meta.get("longName") or meta.get("shortName") or code)[:100]
    display = known.get("name") or local.get("name") or official
    offshore = bool(known.get("check_premium") or local.get("check_premium"))
    return {"symbol": code, "name": display[:50], "official": official, "source": source,
            "market": market, "currency": ccy, "quote_unit": raw_unit, "price_scale": scale,
            "exchange": str(meta.get("fullExchangeName") or meta.get("exchangeName") or VENUES[market].name)[:48],
            "tv_symbol": tv_code(code, str(meta.get("exchangeName") or "")),
            "exposure_group": known.get("exposure_group") or default_group(code),
            "lot_size": 100 if market == "CN" else local.get("lot_size", 1), "check_premium": offshore}

