"""小六壬引擎（12-2 加映）— 查表型：農曆月、日、時辰三步順數，落在六宮之一。

起課（大安起正月）：
1. 月上：從大安起正月，順著六宮數到農曆月。
2. 日上：從月上那一宮起初一，順數到農曆日。
3. 時上：從日上那一宮起子時，順數到時辰（子 1、丑 2……亥 12）。時上那一宮就是這一課。
六宮依序是大安、留連、速喜、赤口、小吉、空亡；數到第七位又回到大安，所以每一步只看「往後幾步除以 6 的餘數」。

起課時刻＝輸入的日期時間：填生辰就是以生辰起課；問事請填問事當下的時間。
- 時辰：跟八字時柱同一套（流派 bazi.true_solar_time：真太陽時或手錶時間；日光節約時間先扣回）。
- 晚子時（23 時後）：時辰是子；農曆日換不換到隔日是流派開關 xiaoliuren.late_zi（預設不換，同主專案）。
- 閏月：按本月數（閏二月當二月），同主專案，沒有做成開關。
- 時辰不明：月上、日上照算，時上不猜，改列十二個時辰各落哪一宮。

六宮表（名稱、五行、方位、吉凶、六神、斷語）與起課算法移植自主專案 bazaar-of-fates 的
fortune/casting/xiaoliuren.py；「宜忌」一欄是課程依斷語整理的，想照自己的師承改，改 PALACES 就好，盤面會跟著變。
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, datetime, timedelta

from lunardate import LunarDate

from fortune.birth import BirthInput

BRANCHES = "子丑寅卯辰巳午未申酉戌亥"
STEMS = "甲乙丙丁戊己庚辛壬癸"
LUNAR_MONTHS = ["正", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"]
LUNAR_DAYS = ["初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十", "十一", "十二", "十三", "十四", "十五",
              "十六", "十七", "十八", "十九", "二十", "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"]


@dataclass(frozen=True)
class Palace:
    name: str
    id: str              # 知識卡 id 的尾巴：liugong.<id>
    element: str
    direction: str
    luck: str            # 吉｜凶
    god: str             # 六神
    omen: str            # 象：身未動時……
    meaning: str         # 斷語
    advice: str          # 宜忌（課程依斷語整理）


# 六宮表：順序就是數的順序（大安 0 … 空亡 5）
PALACES = [
    Palace("大安", "daan", "木", "東", "吉", "青龍", "身未動時", "求謀安穩，事事平安", "宜靜守，照原計畫走"),
    Palace("留連", "liulian", "水", "北", "凶", "玄武", "卒未歸時", "事難成，拖延反覆", "宜緩，不宜催逼"),
    Palace("速喜", "suxi", "火", "南", "吉", "朱雀", "人即至時", "喜訊將至，宜速不宜遲", "宜速，把握眼前的時機"),
    Palace("赤口", "chikou", "金", "西", "凶", "白虎", "官事凶時", "口舌是非，慎言慎行", "宜慎言，避開爭執"),
    Palace("小吉", "xiaoji", "木", "東", "吉", "六合", "人來喜時", "小有所成，貴人相助", "宜借助他人，順勢而為"),
    Palace("空亡", "kongwang", "土", "中", "凶", "勾陳", "音信稀時", "落空無果，宜守不宜攻", "宜守不宜攻"),
]
PALACE_NAMES = [p.name for p in PALACES]
STEP_LABELS = {"month": "月上", "day": "日上", "hour": "時上"}


@dataclass
class Step:
    key: str                 # month｜day｜hour
    start: int               # 從哪一宮起數（PALACES 的序號）
    count: int               # 數到第幾位：農曆月、農曆日、時辰序（子 1……亥 12）
    unit: str                # 這一位叫什麼：五月、廿三、未時

    @property
    def label(self) -> str:
        return STEP_LABELS[self.key]

    @property
    def land(self) -> int:
        """起點往後 count−1 步，滿六宮繞回來，只看餘數。"""
        return (self.start + self.count - 1) % 6

    @property
    def palace(self) -> Palace:
        return PALACES[self.land]

    def walk(self) -> list[str]:
        """從起點一宮一宮數過去，數到落宮為止（餘數那幾步）。"""
        return [PALACES[(self.start + i) % 6].name for i in range((self.count - 1) % 6 + 1)]


@dataclass
class XiaoliurenCast:
    moment: datetime                     # 輸入的起課時刻（手錶時間）
    lunar: dict                          # year, year_gz, month, day, is_leap, text, note
    hour_branch: str | None              # 時辰；不明為 None
    hour_index: int | None               # 子 1……亥 12
    hour_time: datetime | None           # 定時辰用的時間（真太陽時或扣掉日光節約的標準時）
    hour_source: str = ""                # 真太陽時｜手錶時間
    correction_min: float | None = None  # 真太陽時修正分鐘
    late_zi: str = ""                    # 晚子時的處理說明（不在晚子時為空）
    steps: list[Step] = field(default_factory=list)
    candidates: list[dict] = field(default_factory=list)   # 時辰不明：十二時辰各落哪一宮
    warnings: list[str] = field(default_factory=list)
    missing: list[str] = field(default_factory=list)

    @property
    def result(self) -> Palace | None:
        return self.steps[-1].palace if self.hour_branch else None

    @property
    def path(self) -> list[Palace]:
        return [s.palace for s in self.steps]


def hour_branch_of(hour: int) -> int:
    """23–1 點子、1–3 點丑……21–23 點亥（序號 0 起）。"""
    return ((hour + 1) // 2) % 12


def lunar_of(d: date) -> dict:
    lz = LunarDate.from_solar_date(d.year, d.month, d.day)
    gz = STEMS[(lz.year - 4) % 10] + BRANCHES[(lz.year - 4) % 12]
    leap = bool(lz.is_leap_month)
    text = f"{'閏' if leap else ''}{LUNAR_MONTHS[lz.month - 1]}月{LUNAR_DAYS[lz.day - 1]}"
    note = f"閏月按本月數：閏{LUNAR_MONTHS[lz.month - 1]}月當{LUNAR_MONTHS[lz.month - 1]}月起" if leap else ""
    return {"year": lz.year, "year_gz": gz, "month": lz.month, "day": lz.day, "is_leap": leap, "text": text, "note": note,
            "date": d.isoformat()}


def cast(birth: BirthInput, *, school=None) -> XiaoliurenCast:
    from fortune.calendar.true_solar import to_true_solar
    from fortune.school import resolve as _resolve_school

    school = school or _resolve_school()
    warnings: list[str] = []
    missing: list[str] = []
    hb = hidx = t = None
    source, corr, late = "", None, ""
    lunar_date = birth.birth_date

    if birth.has_time:
        # 時辰：與八字時柱同一套設定（真太陽時｜手錶時間）
        use_tst = birth.use_true_solar_time if birth.use_true_solar_time is not None else school.bazi.true_solar_time == "on"
        if birth.longitude is not None and use_tst:
            t, corr = to_true_solar(birth.clock_dt, birth.longitude, birth.tz_offset_hours)
            source = "真太陽時"
        else:
            t = birth.standard_dt                # 日光節約時間是時鐘撥快，不是流派：先扣回標準時
            source = "手錶時間"
            warnings.append(("未提供出生地經度，時辰以手錶時間計" if birth.longitude is None else "依流派設定，時辰用手錶時間、未換算真太陽時")
                            + (f"（已先扣掉日光節約時間 {birth.dst_hours:g} 小時）" if birth.dst_hours else ""))
        hb = hour_branch_of(t.hour)
        hidx = hb + 1
        lunar_date = t.date()
        if t.date() != birth.birth_date:
            warnings.append("真太陽時換算後跨日，農曆日依換算後的日期")
        if t.hour == 23:
            if school.xiaoliuren.late_zi == "next_day":
                lunar_date = (t + timedelta(hours=1)).date()
                late = "晚子時（23 時後）：依流派農曆日算隔日（另一派不換）"
            else:
                late = "晚子時（23 時後）：依流派農曆日不換（另一派算隔日）"
            warnings.append(late)
    else:
        missing.append("hour")
        warnings.append("時辰不明：月上、日上照算；時上不猜，改列十二個時辰各落哪一宮")

    lunar = lunar_of(lunar_date)
    if lunar["note"]:
        warnings.append(lunar["note"])
    m, d = lunar["month"], lunar["day"]
    steps = [Step("month", 0, m, f"{LUNAR_MONTHS[m - 1]}月")]
    steps.append(Step("day", steps[0].land, d, LUNAR_DAYS[d - 1]))
    cands: list[dict] = []
    if hb is not None:
        steps.append(Step("hour", steps[1].land, hidx, f"{BRANCHES[hb]}時"))
    else:
        for i, b in enumerate(BRANCHES):
            p = Step("hour", steps[1].land, i + 1, f"{b}時").palace
            cands.append({"branch": b, "palace": p.name, "luck": p.luck})
    return XiaoliurenCast(moment=birth.clock_dt, lunar=lunar, hour_branch=BRANCHES[hb] if hb is not None else None, hour_index=hidx,
                          hour_time=t, hour_source=source, correction_min=corr, late_zi=late, steps=steps, candidates=cands,
                          warnings=warnings, missing=missing)


def path_pattern(palaces: list[Palace]) -> str:
    """三宮吉凶的組合（課程解讀規則）：三宮皆吉｜三宮皆凶｜吉凶互見。"""
    lucks = {p.luck for p in palaces}
    return "三宮皆吉" if lucks == {"吉"} else "三宮皆凶" if lucks == {"凶"} else "吉凶互見"
