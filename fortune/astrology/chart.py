"""西洋占星 → 統一命盤格式 ChartData（4-1）。事實 id 一律 astro.*，note 寫黃經與容許度，讓人能自己驗算。"""

from __future__ import annotations

from datetime import date, datetime
from typing import Any

from fortune.astrology import engine as E
from fortune.birth import BirthInput
from fortune.calendar.solar_terms import TERM_NAMES
from fortune.chart import ChartData, Fact, _school_info

_HOW_SUN = ("太陽視黃經直接呼叫 4-3 算節氣的同一個函式 sun_longitude（fortune/calendar/solar_terms.py）："
            "ephem 算太陽此刻的視赤經赤緯（含光行差、章動），換成當日黃道座標。黃經每 30° 一個星座（0° 牡羊、30° 金牛……），"
            "每 15° 一個節氣，所以星座的起點正好是中氣（春分 0°、夏至 90°、秋分 180°、冬至 270°），寒露 195° 是天秤座 15°。")
_HOW_PLANET = ("和太陽同一個寫法：ephem 算這顆行星此刻的地心視位置，換成當日黃道座標的黃經；黃經 ÷ 30 的整數部分決定星座。"
               "每日速度＝前後各半天的黃經相減，負數就是逆行（從地球看起來往回走）。")
_HOW_ASC = ("上升＝出生那一刻東方地平線與黃道的交點。先用 ephem 算出生地的地方恆星時 RAMC（看經度），"
            "再代公式 λ = atan2(cos RAMC, −(sin RAMC·cos ε + tan φ·sin ε))，ε 是黃赤交角、φ 是緯度，取東邊那一支。"
            "上升大約每 4 分鐘走 1°、兩小時換一個星座，出生時間差幾分鐘就可能換上升星座。")
_HOW_MC = "天頂＝子午線與黃道的交點（正南方最高處）：λ = atan2(sin RAMC, cos RAMC·cos ε)。"
_HOW_HOUSES = {
    "whole_sign": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
    "placidus": "Placidus：把天頂到上升的時間（半晝弧）三等分定第 11、12 宮頭，天底到上升的半夜弧三等分定第 2、3 宮頭，對宮各加 180°。第 1 宮頭＝上升、第 10 宮頭＝天頂；行星依宮頭度數分宮。極圈內無法定義。",
}
_HOW_RULER = ("古典守護星（Ptolemy 的廟宮表）：牡羊、天蠍→火星；金牛、天秤→金星；雙子、處女→水星；巨蟹→月亮；獅子→太陽；"
              "射手、雙魚→木星；摩羯、水瓶→土星。現代占星把天蠍、水瓶、雙魚改給冥王星、天王星、海王星，課程採古典（同主專案）。")
_HOW_ASPECT = (f"兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±{E.ORB:.0f}° 之內就算相位（容許度照主專案，一律 {E.ORB:.0f}°）。"
               "三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。")
_HOW_MOMENT = ("世界時 UT＝手錶時間－時區。台灣日光節約時間那幾年（例如 1975 年 4/1–9/30）時區是 UTC+9，查出生地時自動帶入；"
               "忘了扣回會差一小時，上升差 15° 左右。沒有時辰以當地正午計。")


def _term_note(lon: float) -> str:
    i = int(lon // 15) % 24
    prev, nxt = TERM_NAMES[i], TERM_NAMES[(i + 1) % 24]
    return f"介於{prev}（{i * 15}°）與{nxt}（{(i + 1) % 24 * 15}°）之間"


def _planet_fact(p: E.Planet) -> Fact:
    start = E.sign_index(p.lon) * 30
    value = E.sign_text(p.lon) + (f"・{E.house_zh(p.house)}" if p.house else "") + ("・逆行" if p.retrograde else "")
    note = f"黃經 {p.lon:.2f}°＝{p.sign}座起點 {start}°＋{p.lon - start:.2f}°；每日 {p.speed:+.2f}°"
    if p.retrograde:
        note += "（負值＝逆行）"
    if p.key == "sun":
        note += "；" + _term_note(p.lon)
    if p.day_range:
        a, b = p.day_range
        note += f"；時辰不明，這一天 00:00 在 {E.sign_text(a)}、24:00 在 {E.sign_text(b)}"
    return Fact(id=f"astro.planet.{p.key}", group="行星", label=p.zh, value=value, note=note,
                how=_HOW_SUN if p.key == "sun" else _HOW_PLANET)


def build(birth: BirthInput, *, today: date | None = None, years_ahead: int = 2, school=None, _no_alt: bool = False) -> ChartData:
    from fortune.school import resolve as _resolve_school

    school = school or _resolve_school()
    n = E.natal(birth, house_system=school.astrology.house_system)
    by = {p.key: p for p in n.planets}
    facts: list[Fact] = []

    tz = n.clock.utcoffset().total_seconds() / 3600
    clock = n.clock.strftime("%Y-%m-%d %H:%M") if n.has_time else n.clock.strftime("%Y-%m-%d") + "（時辰不明，以正午 12:00 計）"
    where = (f"緯度 {n.latitude:.2f}°、經度 {n.longitude:.2f}°" if n.latitude is not None and n.longitude is not None else "沒有出生地經緯度")
    dst = f"（含日光節約時間 {birth.dst_hours:g} 小時）" if birth.dst_hours else ""
    facts.append(Fact(id="astro.moment", group="基本", label="出生時刻（世界時）", value=n.utc.strftime("%Y-%m-%d %H:%M") + " UT",
                      note=f"手錶 {clock}、時區 UTC{tz:+g}{dst}；出生地 {birth.place or '未填'}，{where}" + (f"（{n.geo_note}）" if n.geo_note else ""),
                      how=_HOW_MOMENT))
    facts += [_planet_fact(p) for p in n.planets]

    ruler = None
    if n.has_houses:
        before, after = n.asc_window
        nxt = E.SIGNS[(E.sign_index(n.asc) + 1) % 12]
        facts.append(Fact(id="astro.angle.asc", group="四軸", label="上升（ASC）", value=E.sign_text(n.asc),
                          note=f"黃經 {n.asc:.2f}°；地方恆星時 RAMC {n.ramc:.2f}°、黃赤交角 {n.eps:.2f}°、緯度 {n.latitude:.2f}°；"
                               f"上升 {before:.0f} 分鐘前才進{E.sign_of(n.asc)}座、再 {after:.0f} 分鐘換到{nxt}座",
                          how=_HOW_ASC))
        facts.append(Fact(id="astro.angle.mc", group="四軸", label="天頂（MC）", value=E.sign_text(n.mc),
                          note=f"黃經 {n.mc:.2f}°；RAMC {n.ramc:.2f}°、黃赤交角 {n.eps:.2f}°", how=_HOW_MC))
        ruler = by[E.RULER[E.sign_index(n.asc)]]
        facts.append(Fact(id="astro.chart_ruler", group="四軸", label="命主星（上升守護星）",
                          value=f"{ruler.zh}（{E.sign_text(ruler.lon)}・{E.house_zh(ruler.house)}）",
                          note=f"上升{E.sign_of(n.asc)}座，古典守護星是{ruler.zh}", how=_HOW_RULER))
    else:
        why = "需要出生時辰" if "hour" in n.missing else ""
        why += ("與" if why else "需要") + "出生地經緯度" if "place" in n.missing else ""
        for fid, label in (("astro.angle.asc", "上升（ASC）"), ("astro.angle.mc", "天頂（MC）")):
            facts.append(Fact(id=fid, group="四軸", label=label, value=f"資料不足（{why}）", how=_HOW_ASC if fid.endswith("asc") else _HOW_MC))

    facts.append(Fact(id="astro.house_system", group="宮位", label="宮制",
                      value=E.HOUSE_SYSTEM_ZH[n.house_system] if n.has_houses else "資料不足（沒有上升就不分宮）",
                      note="本盤依流派設定 astrology.house_system；另一派見盤面「派」標記", how=_HOW_HOUSES.get(n.house_system, "")))
    for h in n.houses:
        names = "、".join(E.PLANET_ZH[k] for k in h.planets) or "空宮"
        head = f"{h.sign}座" if n.house_system == "whole_sign" else f"宮頭 {E.sign_text(h.cusp)}"
        r = by[h.ruler]
        facts.append(Fact(id=f"astro.house.{h.num}", group="宮位", label=f"{E.house_zh(h.num)}（{E.HOUSE_TOPIC[h.num]}）",
                          value=f"{head}・{names}", note=f"{h.sign}座的守護星{r.zh}在{E.house_zh(r.house)}",
                          how=_HOW_HOUSES[n.house_system]))

    for a in n.aspects:
        pa, pb = by[a.a], by[a.b]
        facts.append(Fact(id=f"astro.aspect.{a.id}", group="相位", label=f"{pa.zh}－{pb.zh}", value=f"{a.zh}（{a.angle:.0f}°）",
                          note=f"{pa.zh} {pa.lon:.2f}°、{pb.zh} {pb.lon:.2f}°，相距 {a.sep:.2f}°，離 {a.angle:.0f}° 差 {a.orb:.2f}°（容許度 {E.ORB:.0f}°）",
                          how=_HOW_ASPECT))

    payload: dict[str, Any] = {
        "planets": [{"key": p.key, "name": p.zh, "lon": round(p.lon, 4), "sign": p.sign, "sign_index": E.sign_index(p.lon),
                     "deg": E.dms(p.lon), "house": p.house, "speed": round(p.speed, 4), "retrograde": p.retrograde,
                     "day_range": [round(x, 4) for x in p.day_range] if p.day_range else None} for p in n.planets],
        "angles": ({"asc": {"lon": round(n.asc, 4), "sign": E.sign_of(n.asc), "deg": E.dms(n.asc), "window_min": list(n.asc_window)},
                    "mc": {"lon": round(n.mc, 4), "sign": E.sign_of(n.mc), "deg": E.dms(n.mc)},
                    "ramc": round(n.ramc, 4), "obliquity": round(n.eps, 4)} if n.has_houses else None),
        "houses": [{"num": h.num, "label": E.house_zh(h.num), "topic": E.HOUSE_TOPIC[h.num], "cusp": round(h.cusp, 4),
                    "sign": h.sign, "deg": E.dms(h.cusp), "planets": h.planets, "ruler": h.ruler} for h in n.houses],
        "aspects": [{"id": a.id, "a": a.a, "b": a.b, "type": a.type, "name": a.zh, "angle": a.angle,
                     "sep": round(a.sep, 4), "orb": round(a.orb, 4)} for a in n.aspects],
        "house_system": n.house_system if n.has_houses else None,
        "house_system_zh": E.HOUSE_SYSTEM_ZH[n.house_system] if n.has_houses else None,
        "chart_ruler": ruler.key if ruler else None,
        "orb": E.ORB,
        "moment": {"utc": n.utc.isoformat(), "clock": n.clock.isoformat(), "tz_offset_hours": tz, "dst_hours": birth.dst_hours,
                   "latitude": n.latitude, "longitude": n.longitude, "geo_note": n.geo_note, "has_time": n.has_time},
    }
    info = _school_info(school, "astrology")
    info["settings"]["astrology"] = school.astrology.model_dump()
    return ChartData(system="astrology", system_zh="西洋占星", subject=birth.label(), birth=birth.model_dump(mode="json"),
                     cast_at=datetime.now(), facts=facts, payload=payload, warnings=n.warnings, missing=n.missing, school=info)
