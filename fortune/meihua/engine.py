"""梅花易數引擎（年月日時起卦）— 移植自主專案 fortune/casting/iching.py 與 fortune/engines/iching/iching.py。

起卦（舊題宋・邵雍《梅花易數》的年月日時起卦）：
  上卦數＝年支數＋農曆月＋農曆日      → 除以 8 取餘數（餘 0 當 8），得上卦的先天數
  下卦數＝上卦數＋時辰數              → 除以 8 取餘數，得下卦
  動爻  ＝下卦數除以 6 取餘數（餘 0 當 6）
  年支數、時辰數：子 1、丑 2……亥 12；先天數：乾 1 兌 2 離 3 震 4 巽 5 坎 6 艮 7 坤 8
本卦：上下卦查六十四卦表。互卦：去掉初爻與上爻，二三四爻成下互、三四五爻成上互。變卦：動爻陰陽互換。
體用：動爻所在的那一卦是用卦（所問之事、對方），另一卦是體卦（自己）。
體用生剋：乾兌金、離火、震巽木、坎水、坤艮土；用生體、比和、體剋用為吉，體生用、用剋體為凶。

年月日用農曆（年支跟農曆年走，不是八字的立春年柱）；閏月的月數照本月。
流派開關（schools/*.yaml 的 meihua）：時辰用真太陽時或手錶時間、晚子時（23 時後）的農曆日換不換。
沒有出生時辰排不出下卦與動爻：丟 NeedsBirthHour，不硬猜（同紫微）。
"""

from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, timedelta

from lunardate import LunarDate

from fortune.birth import BirthInput
from fortune.calendar.true_solar import to_true_solar

STEMS = "甲乙丙丁戊己庚辛壬癸"
BRANCHES = "子丑寅卯辰巳午未申酉戌亥"
BRANCH_ELEM = dict(zip(BRANCHES, "水土木木土火火土金金土水"))

# 先天八卦數（乾 1 兌 2 離 3 震 4 巽 5 坎 6 艮 7 坤 8）；爻由下而上，1＝陽、0＝陰
ORDER = ["乾", "兌", "離", "震", "巽", "坎", "艮", "坤"]
TRIGRAMS = {
    "乾": {"lines": (1, 1, 1), "wuxing": "金", "symbol": "☰", "image": "天", "nature": "健"},
    "兌": {"lines": (1, 1, 0), "wuxing": "金", "symbol": "☱", "image": "澤", "nature": "說（悅）"},
    "離": {"lines": (1, 0, 1), "wuxing": "火", "symbol": "☲", "image": "火", "nature": "麗"},
    "震": {"lines": (1, 0, 0), "wuxing": "木", "symbol": "☳", "image": "雷", "nature": "動"},
    "巽": {"lines": (0, 1, 1), "wuxing": "木", "symbol": "☴", "image": "風", "nature": "入"},
    "坎": {"lines": (0, 1, 0), "wuxing": "水", "symbol": "☵", "image": "水", "nature": "陷"},
    "艮": {"lines": (0, 0, 1), "wuxing": "土", "symbol": "☶", "image": "山", "nature": "止"},
    "坤": {"lines": (0, 0, 0), "wuxing": "土", "symbol": "☷", "image": "地", "nature": "順"},
}
TRIGRAM_IDS = {"乾": "qian", "兌": "dui", "離": "li", "震": "zhen", "巽": "xun", "坎": "kan", "艮": "gen", "坤": "kun"}

# 六十四卦表（文王卦序）：_KW[下卦][上卦的先天序]。移植自主專案，但主專案把 21 火雷噬嗑（上離下震）與
# 55 雷火豐（上震下離）對調了，這裡已更正；tests/test_meihua.py 逐卦用卦名的上下象核對，不會再錯。
_KW = {
    "乾": [1, 43, 14, 34, 9, 5, 26, 11],
    "兌": [10, 58, 38, 54, 61, 60, 41, 19],
    "離": [13, 49, 30, 55, 37, 63, 22, 36],
    "震": [25, 17, 21, 51, 42, 3, 27, 24],
    "巽": [44, 28, 50, 32, 57, 48, 18, 46],
    "坎": [6, 47, 64, 40, 59, 29, 4, 7],
    "艮": [33, 31, 56, 62, 53, 39, 52, 15],
    "坤": [12, 45, 35, 16, 20, 8, 23, 2],
}
NAMES = {
    1: "乾為天", 2: "坤為地", 3: "水雷屯", 4: "山水蒙", 5: "水天需", 6: "天水訟", 7: "地水師", 8: "水地比",
    9: "風天小畜", 10: "天澤履", 11: "地天泰", 12: "天地否", 13: "天火同人", 14: "火天大有", 15: "地山謙",
    16: "雷地豫", 17: "澤雷隨", 18: "山風蠱", 19: "地澤臨", 20: "風地觀", 21: "火雷噬嗑", 22: "山火賁",
    23: "山地剝", 24: "地雷復", 25: "天雷無妄", 26: "山天大畜", 27: "山雷頤", 28: "澤風大過", 29: "坎為水",
    30: "離為火", 31: "澤山咸", 32: "雷風恆", 33: "天山遯", 34: "雷天大壯", 35: "火地晉", 36: "地火明夷",
    37: "風火家人", 38: "火澤睽", 39: "水山蹇", 40: "雷水解", 41: "山澤損", 42: "風雷益", 43: "澤天夬",
    44: "天風姤", 45: "澤地萃", 46: "地風升", 47: "澤水困", 48: "水風井", 49: "澤火革", 50: "火風鼎",
    51: "震為雷", 52: "艮為山", 53: "風山漸", 54: "雷澤歸妹", 55: "雷火豐", 56: "火山旅", 57: "巽為風",
    58: "兌為澤", 59: "風水渙", 60: "水澤節", 61: "風澤中孚", 62: "雷山小過", 63: "水火既濟", 64: "火水未濟",
}
YAO_NAMES = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"]

SHENG = {"木": "火", "火": "土", "土": "金", "金": "水", "水": "木"}   # 我生
KE = {"木": "土", "土": "水", "水": "火", "火": "金", "金": "木"}      # 我剋

# 體用五行生剋（判語沿用主專案 wuxing_relation）：kind → (本卦用語, 互變流年用語, 判語, 課程分數, 說明)
RELATIONS = {
    "bihe": ("比和", "比和", "吉", 1, "同氣相求"),
    "shengti": ("用生體", "生體", "吉", 1, "外來生我"),
    "tike": ("體剋用", "體剋", "小吉", 1, "我能制彼"),
    "tisheng": ("體生用", "體生", "凶（耗洩）", -1, "我洩於彼"),
    "keti": ("用剋體", "剋體", "凶（受制）", -1, "彼來剋我"),
}

LUNAR_MONTHS = ["正月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"]
_NUM = "一二三四五六七八九十"


def lunar_day_name(d: int) -> str:
    if d <= 10:
        return "初" + _NUM[d - 1]
    if d < 20:
        return "十" + _NUM[d - 11]
    if d == 20:
        return "二十"
    return "廿" + _NUM[d - 21] if d < 30 else "三十"


class NeedsBirthHour(ValueError):
    """梅花的下卦與動爻都要加時辰數；沒有時辰不硬猜。"""

    code = "needs_birth_time"

    def __init__(self) -> None:
        super().__init__("梅花易數需要出生時辰：下卦與動爻都要加上時辰數，沒有時辰不硬猜")


@dataclass
class Rules:
    hour_source: str = "true_solar"   # true_solar：時辰用真太陽時｜clock：用手錶時間
    late_zi: str = "same_day"         # same_day：晚子時農曆日不換｜next_day：算隔日


@dataclass
class Gua:
    num: int
    name: str
    upper: str
    lower: str
    lines: list[int]                  # 由下而上（初爻在前），1 陽 0 陰

    def lines_text(self, a: int = 0, b: int = 6) -> str:
        return "".join("陽" if x else "陰" for x in self.lines[a:b])

    def as_dict(self) -> dict:
        return {"num": self.num, "name": self.name, "upper": self.upper, "lower": self.lower, "lines": list(self.lines)}


@dataclass
class MeihuaChart:
    numbers: dict                     # year_branch / month / day / hour（都是 1 起算的數）與 upper_sum / lower_sum
    lunar: dict                       # 起卦用的農曆年月日時
    upper: str
    lower: str
    moving: int                       # 1..6，由下往上數
    ben: Gua
    hu: Gua
    bian: Gua
    ti: str
    yong: str
    yong_pos: str                     # 上卦｜下卦
    bian_yong: str                    # 變卦裡由用卦變出來的那一卦
    rel_ben: dict
    rel_hu: list[dict]
    rel_bian: dict
    hour_note: str = ""
    warnings: list[str] = field(default_factory=list)


# ---------------------------------------------------------------- 基本運算（每一步都能手算）
def trigram_of(n: int) -> str:
    """數 → 八卦：除以 8 取餘數，餘 0 當 8（坤）。"""
    return ORDER[(n % 8 or 8) - 1]


def moving_of(n: int) -> int:
    """數 → 動爻：除以 6 取餘數，餘 0 當 6（上爻）。"""
    return n % 6 or 6


def div_text(n: int, m: int) -> str:
    """「43 ÷ 8 ＝ 5 餘 3」；餘 0 時補上「餘 0 當 8」。"""
    r = n % m
    return f"{n} ÷ {m} ＝ {n // m} 餘 {r}" + (f"，餘 0 當 {m}" if r == 0 else "")


def trigram_by_lines(lines: tuple[int, ...]) -> str:
    return next(name for name, t in TRIGRAMS.items() if t["lines"] == tuple(lines))


def gua(upper: str, lower: str) -> Gua:
    num = _KW[lower][ORDER.index(upper)]
    return Gua(num, NAMES[num], upper, lower, list(TRIGRAMS[lower]["lines"]) + list(TRIGRAMS[upper]["lines"]))


def hu_of(ben: Gua) -> Gua:
    """互卦：二三四爻為下互、三四五爻為上互。"""
    return gua(trigram_by_lines(tuple(ben.lines[2:5])), trigram_by_lines(tuple(ben.lines[1:4])))


def bian_of(ben: Gua, moving: int) -> Gua:
    """變卦：動爻陰陽互換。"""
    lines = list(ben.lines)
    lines[moving - 1] ^= 1
    return gua(trigram_by_lines(tuple(lines[3:6])), trigram_by_lines(tuple(lines[0:3])))


def relation_kind(ti_elem: str, other_elem: str) -> str:
    if ti_elem == other_elem:
        return "bihe"
    if SHENG[other_elem] == ti_elem:
        return "shengti"
    if KE[ti_elem] == other_elem:
        return "tike"
    if SHENG[ti_elem] == other_elem:
        return "tisheng"
    return "keti"


def relation(ti: str, other_label: str, other_elem: str, *, ben: bool = False, ti_elem: str | None = None) -> dict:
    """體卦對另一個卦（或流年地支）的五行生剋。ben=True 時用「用生體／體剋用」這組本卦用語。"""
    te = ti_elem or TRIGRAMS[ti]["wuxing"]
    kind = relation_kind(te, other_elem)
    ben_label, short, verdict, score, why = RELATIONS[kind]
    t, o = f"體{ti}{te}", f"{other_label}{other_elem}"
    text = {"bihe": f"{o}與{t}比和", "shengti": f"{o}生{t}", "keti": f"{o}剋{t}",
            "tisheng": f"{t}生{o}", "tike": f"{t}剋{o}"}[kind]
    return {"kind": kind, "label": ben_label if ben else short, "verdict": verdict, "score": score, "why": why, "text": text}


def cast_numbers(year_branch: int, month: int, day: int, hour: int) -> MeihuaChart:
    """純數字起卦（逐步驗算用）：年支數、農曆月、農曆日、時辰數都從 1 起算。"""
    upper_sum = year_branch + month + day
    lower_sum = upper_sum + hour
    upper, lower, moving = trigram_of(upper_sum), trigram_of(lower_sum), moving_of(lower_sum)
    ben = gua(upper, lower)
    hu = hu_of(ben)
    bian = bian_of(ben, moving)
    yong_pos = "下卦" if moving <= 3 else "上卦"
    yong, ti = (lower, upper) if moving <= 3 else (upper, lower)
    bian_yong = bian.lower if moving <= 3 else bian.upper
    rel_ben = relation(ti, f"用{yong}", TRIGRAMS[yong]["wuxing"], ben=True)
    rel_hu = [relation(ti, f"互上{hu.upper}", TRIGRAMS[hu.upper]["wuxing"]),
              relation(ti, f"互下{hu.lower}", TRIGRAMS[hu.lower]["wuxing"])]
    rel_bian = relation(ti, f"變卦{bian_yong}", TRIGRAMS[bian_yong]["wuxing"])
    return MeihuaChart(
        numbers={"year_branch": year_branch, "month": month, "day": day, "hour": hour, "upper_sum": upper_sum, "lower_sum": lower_sum},
        lunar={}, upper=upper, lower=lower, moving=moving, ben=ben, hu=hu, bian=bian, ti=ti, yong=yong, yong_pos=yong_pos,
        bian_yong=bian_yong, rel_ben=rel_ben, rel_hu=rel_hu, rel_bian=rel_bian)


# ---------------------------------------------------------------- 生辰 → 農曆年月日時
def moment(birth: BirthInput, rules: Rules) -> dict:
    """起卦用的時刻：時辰（真太陽時或手錶時間）、農曆年月日（晚子時依流派）。"""
    if not birth.has_time:
        raise NeedsBirthHour()
    warnings: list[str] = []
    clock = birth.standard_dt                 # 手錶時間扣掉日光節約時間（沒有就是手錶時間）
    use_tst = birth.use_true_solar_time if birth.use_true_solar_time is not None else rules.hour_source == "true_solar"
    corr = None
    if birth.longitude is not None and use_tst:
        clock, corr = to_true_solar(birth.clock_dt, birth.longitude, birth.tz_offset_hours)
    hb = ((clock.hour + 1) // 2) % 12
    the_date = clock.date()
    if clock.hour == 23:
        if rules.late_zi == "next_day":
            the_date = (clock + timedelta(hours=1)).date()
            warnings.append("出生於晚子時（23 時後）：依流派農曆日算隔日（另一派不換）")
        else:
            warnings.append("出生於晚子時（23 時後）：依流派農曆日不換（另一派算隔日）")
    if clock.date() != birth.birth_date:
        warnings.append("真太陽時換算後跨日，農曆日依換算後的日期")
    lz = LunarDate.from_solar_date(the_date.year, the_date.month, the_date.day)
    yi = (lz.year - 4) % 12
    gz = STEMS[(lz.year - 4) % 10] + BRANCHES[yi]
    leap = bool(lz.is_leap_month)
    if leap:
        warnings.append(f"農曆閏{LUNAR_MONTHS[lz.month - 1]}：梅花的月數照本月算 {lz.month}")
    hm = birth.birth_time.strftime("%H:%M")
    if corr is not None:
        hour_note = f"手錶 {hm} → 真太陽時 {clock:%H:%M}（經度與均時差修正 {corr:+.1f} 分）→ {BRANCHES[hb]}時"
    else:
        hour_note = f"手錶時間 {clock:%H:%M}" + ("（已扣日光節約時間）" if birth.dst_hours else "") + f" → {BRANCHES[hb]}時"
    return {
        "year": lz.year, "year_gz": gz, "year_branch_idx": yi, "month": lz.month, "day": lz.day, "is_leap": leap,
        "hour_branch_idx": hb, "solar_date": the_date.isoformat(), "true_solar": corr is not None, "correction_min": corr,
        "text": f"{gz}年{'閏' if leap else ''}{LUNAR_MONTHS[lz.month - 1]}{lunar_day_name(lz.day)} {BRANCHES[hb]}時",
        "hour_note": hour_note, "warnings": warnings,
    }


def cast(birth: BirthInput, rules: Rules | None = None) -> MeihuaChart:
    rules = rules or Rules()
    m = moment(birth, rules)
    c = cast_numbers(m["year_branch_idx"] + 1, m["month"], m["day"], m["hour_branch_idx"] + 1)
    c.lunar = {k: m[k] for k in ("year", "year_gz", "month", "day", "is_leap", "solar_date", "text", "true_solar", "correction_min")}
    c.lunar["hour_branch"] = BRANCHES[m["hour_branch_idx"]]
    c.lunar["year_branch"] = BRANCHES[m["year_branch_idx"]]
    c.hour_note = m["hour_note"]
    c.warnings = m["warnings"]
    return c


def liunian(today: date, ti: str) -> dict:
    """課程延伸：今年（農曆年）地支的五行對體卦論生剋，比照梅花看體卦得不得時令的「卦氣」。"""
    y = LunarDate.from_solar_date(today.year, today.month, today.day).year
    br = BRANCHES[(y - 4) % 12]
    gz = STEMS[(y - 4) % 10] + br
    return {"year": y, "gz": gz, "branch": br, "element": BRANCH_ELEM[br],
            "rel": relation(ti, f"流年{br}", BRANCH_ELEM[br])}
