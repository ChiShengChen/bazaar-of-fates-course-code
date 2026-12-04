"""西洋占星引擎（12-6）— 本命盤：十顆行星、上升、天頂、宮位、主要相位。全部是天文計算加查表。

和 4-3 算節氣是「同一套天文計算」：
- 太陽黃經直接呼叫 fortune.calendar.solar_terms.sun_longitude。寒露＝太陽走到黃經 195° 的那一刻，
  用的就是這個函式；195° 換成星座是天秤座 15°（每 30° 一個星座，從春分點 0° 的牡羊座起算）。
- 其他九顆行星照同一個寫法：ephem 算「視位置」（含光行差、章動）的赤經赤緯，換成當日黃道座標的黃經。
- 上升、天頂：ephem 算出生地此刻的地方恆星時（RAMC），加上黃赤交角與緯度，套球面三角公式。

時刻：世界時 UT＝手錶時間－時區。時區照課程的 birth／geo：台灣日光節約時間那幾年（例如 1975 夏天）是 UTC+9，
查出生地時會自動帶入（4-3 的坑）。沒有時辰以當地正午計，沒有出生地就不排上升、天頂、宮位。

移植自主專案 fortune/astro_ext.py（上升、天頂、Placidus 宮頭）與 fortune/casting/astrology.py（相位、容許度、命主星）。
主專案只算七顆古典行星，課程版加上天王星、海王星、冥王星。行運、推運、返照不在本單元。
"""

from __future__ import annotations

import math
from dataclasses import dataclass, field
from datetime import datetime, time, timedelta, timezone

import ephem

from fortune.birth import BirthInput
from fortune.calendar.solar_terms import sun_longitude

# ---------------------------------------------------------------- 名稱與查表
PLANETS: list[tuple[str, str, type]] = [
    ("sun", "太陽", ephem.Sun), ("moon", "月亮", ephem.Moon), ("mercury", "水星", ephem.Mercury),
    ("venus", "金星", ephem.Venus), ("mars", "火星", ephem.Mars), ("jupiter", "木星", ephem.Jupiter),
    ("saturn", "土星", ephem.Saturn), ("uranus", "天王星", ephem.Uranus), ("neptune", "海王星", ephem.Neptune),
    ("pluto", "冥王星", ephem.Pluto),
]
PLANET_KEYS = [k for k, _, _ in PLANETS]
PLANET_ZH = {k: z for k, z, _ in PLANETS}
_BODY = {k: cls for k, _, cls in PLANETS}

SIGNS = ["牡羊", "金牛", "雙子", "巨蟹", "獅子", "處女", "天秤", "天蠍", "射手", "摩羯", "水瓶", "雙魚"]
SIGN_IDS = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpio", "sagittarius", "capricorn", "aquarius", "pisces"]
SIGN_ELEMENT = ["火", "土", "風", "水"]          # 依序循環：牡羊火、金牛土、雙子風、巨蟹水……
SIGN_MODALITY = ["基本", "固定", "變動"]          # 依序循環：牡羊基本、金牛固定、雙子變動……

# 古典守護星（Ptolemy 的廟宮表）：現代占星把天蠍、水瓶、雙魚改給冥王星、天王星、海王星，課程採古典（同主專案）
RULER = {0: "mars", 1: "venus", 2: "mercury", 3: "moon", 4: "sun", 5: "mercury",
         6: "venus", 7: "mars", 8: "jupiter", 9: "saturn", 10: "saturn", 11: "jupiter"}

# 主要相位（Ptolemy 的四種加上合相）；容許度一律 6°（照主專案 ORB）
ASPECTS: list[tuple[str, str, float]] = [
    ("conjunction", "合相", 0.0), ("sextile", "六分相", 60.0), ("square", "四分相", 90.0),
    ("trine", "三分相", 120.0), ("opposition", "對分相", 180.0),
]
ASPECT_ZH = {k: z for k, z, _ in ASPECTS}
ORB = 6.0
HARMONIOUS = {"sextile", "trine"}
HARD = {"square", "opposition"}

HOUSE_NUM_ZH = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"]
HOUSE_TOPIC = {1: "自我", 2: "財帛", 3: "溝通", 4: "家庭", 5: "戀愛與創作", 6: "日常工作", 7: "伴侶",
               8: "共同資源", 9: "遠行與信念", 10: "事業", 11: "朋友與願望", 12: "內在與隱退"}
HOUSE_SYSTEM_ZH = {"whole_sign": "整宮制（Whole Sign）", "placidus": "Placidus 不等宮制"}


def house_zh(n: int) -> str:
    return f"第{HOUSE_NUM_ZH[n - 1]}宮"


def sign_index(lon: float) -> int:
    return int((lon % 360.0) // 30) % 12


def sign_of(lon: float) -> str:
    return SIGNS[sign_index(lon)]


def dms(lon: float) -> str:
    """星座內的度分（無條件捨去，29°59′ 還是 29°）：84.12° → 24°07′。"""
    m = int(round((lon % 30.0) * 60.0, 6))
    return f"{m // 60}°{m % 60:02d}′"


def sign_text(lon: float) -> str:
    return f"{sign_of(lon)}座 {dms(lon)}"


def separation(a: float, b: float) -> float:
    """兩個黃經的夾角（0–180°）。"""
    return abs((a - b + 180.0) % 360.0 - 180.0)


def _arc(x: float) -> float:
    return (x + 180.0) % 360.0 - 180.0


# ---------------------------------------------------------------- 行星黃經
def _utc(t: datetime) -> datetime:
    return t.astimezone(timezone.utc) if t.tzinfo else t.replace(tzinfo=timezone.utc)


def ecliptic_longitude(key: str, t: datetime) -> float:
    """視黃經（度，0–360，當日春分點）。太陽直接用 4-3 的 sun_longitude；其他行星同一個寫法。"""
    t = _utc(t)
    if key == "sun":
        return sun_longitude(t)
    d = ephem.Date(t.replace(tzinfo=None))
    body = _BODY[key](d)
    eq = ephem.Equatorial(body.g_ra, body.g_dec, epoch=d)        # g_ra/g_dec＝地心視位置，和 sun_longitude 一樣
    return math.degrees(float(ephem.Ecliptic(eq).lon)) % 360.0


def daily_motion(key: str, t: datetime) -> float:
    """每日黃經變化（度／日），用前後各半天相減；負數就是逆行。"""
    return _arc(ecliptic_longitude(key, t + timedelta(hours=12)) - ecliptic_longitude(key, t - timedelta(hours=12)))


# ---------------------------------------------------------------- 上升、天頂、宮頭（移植自主專案 astro_ext）
def obliquity(t: datetime) -> float:
    """平黃赤交角（度），Laskar／Meeus 低階式。"""
    jd = float(ephem.Date(_utc(t).replace(tzinfo=None))) + 2415020.0
    c = (jd - 2451545.0) / 36525.0
    return 23.439291 - 0.0130042 * c - 1.64e-7 * c * c + 5.04e-7 * c ** 3


def ramc(t: datetime, latitude: float, longitude: float) -> float:
    """地方恆星時（度）＝天頂所在的赤經。ephem 依經度算地方視恆星時。"""
    obs = ephem.Observer()
    obs.lat, obs.lon = str(latitude), str(longitude)              # 字串＝度；浮點數 ephem 會當弧度
    obs.date = ephem.Date(_utc(t).replace(tzinfo=None))
    return math.degrees(float(obs.sidereal_time())) % 360.0


def _is_eastern(lam: float, ramc_deg: float, eps: float) -> bool:
    """黃經 lam 的點是不是在子午線東邊（正在升起的那一半）。"""
    lr, er = math.radians(lam), math.radians(eps)
    ra = math.degrees(math.atan2(math.sin(lr) * math.cos(er), math.cos(lr))) % 360.0
    return 0.0 < (ra - ramc_deg) % 360.0 < 180.0


def ascendant(ramc_deg: float, eps: float, latitude: float) -> float:
    """上升：λ = atan2(cos RAMC, −(sin RAMC·cos ε + tan φ·sin ε))，取東邊那一支。"""
    r, e, p = math.radians(ramc_deg), math.radians(eps), math.radians(latitude)
    lam = math.degrees(math.atan2(math.cos(r), -(math.sin(r) * math.cos(e) + math.tan(p) * math.sin(e)))) % 360.0
    if not _is_eastern(lam, ramc_deg, eps):
        lam = (lam + 180.0) % 360.0
    return lam


def midheaven(ramc_deg: float, eps: float) -> float:
    """天頂（MC）：λ = atan2(sin RAMC, cos RAMC·cos ε)。"""
    r, e = math.radians(ramc_deg), math.radians(eps)
    return math.degrees(math.atan2(math.sin(r), math.cos(r) * math.cos(e))) % 360.0


def _lon_from_ra(ra_deg: float, eps: float) -> float:
    r, e = math.radians(ra_deg), math.radians(eps)
    return math.degrees(math.atan2(math.sin(r), math.cos(r) * math.cos(e))) % 360.0


def _placidus_cusp(ramc_deg: float, eps: float, latitude: float, offset: float, frac: float, from_ic: bool) -> float:
    """Placidus 中間宮頭（半弧法，對宮頭自己的赤緯反覆逼近）。11、12 宮頭量天頂往東的半晝弧，2、3 宮頭量天底往回的半夜弧。"""
    e, p = math.radians(eps), math.radians(latitude)
    lam = (ramc_deg + offset) % 360.0
    for _ in range(60):
        decl = math.asin(math.sin(e) * math.sin(math.radians(lam)))
        ad = math.degrees(math.asin(max(-1.0, min(1.0, math.tan(p) * math.tan(decl)))))   # 上升差
        ra = (ramc_deg + 180.0) - frac * (90.0 - ad) if from_ic else ramc_deg + frac * (90.0 + ad)
        new = _lon_from_ra(ra, eps)
        done = abs(_arc(new - lam)) < 1e-7
        lam = new
        if done:
            break
    return lam % 360.0


def placidus_cusps(ramc_deg: float, eps: float, latitude: float, asc: float, mc: float) -> list[float] | None:
    """十二宮頭（Placidus）。第 1 宮頭＝上升、第 10 宮頭＝天頂；極圈內無法定義回 None。"""
    if abs(latitude) > 66.0:
        return None
    c11 = _placidus_cusp(ramc_deg, eps, latitude, 30.0, 1.0 / 3.0, False)
    c12 = _placidus_cusp(ramc_deg, eps, latitude, 60.0, 2.0 / 3.0, False)
    c2 = _placidus_cusp(ramc_deg, eps, latitude, 120.0, 2.0 / 3.0, True)
    c3 = _placidus_cusp(ramc_deg, eps, latitude, 150.0, 1.0 / 3.0, True)
    opp = lambda x: (x + 180.0) % 360.0  # noqa: E731
    return [asc, c2, c3, opp(mc), opp(c11), opp(c12), opp(asc), opp(c2), opp(c3), mc, c11, c12]


def house_of_cusps(lon: float, cusps: list[float]) -> int:
    for i in range(12):
        a, b = cusps[i], cusps[(i + 1) % 12]
        if (lon - a) % 360.0 < (b - a) % 360.0:
            return i + 1
    return 1


def whole_sign_house(lon: float, asc: float) -> int:
    return (sign_index(lon) - sign_index(asc)) % 12 + 1


# ---------------------------------------------------------------- 盤
@dataclass
class Planet:
    key: str
    zh: str
    lon: float
    speed: float
    house: int | None = None
    day_range: tuple[float, float] | None = None      # 時辰不明：當天 00:00 與 24:00 的黃經

    @property
    def sign(self) -> str:
        return sign_of(self.lon)

    @property
    def retrograde(self) -> bool:
        return self.key not in ("sun", "moon") and self.speed < 0


@dataclass
class Aspect:
    a: str
    b: str
    type: str
    angle: float
    sep: float
    orb: float

    @property
    def zh(self) -> str:
        return ASPECT_ZH[self.type]

    @property
    def id(self) -> str:
        return f"{self.a}_{self.b}"


@dataclass
class House:
    num: int
    cusp: float                    # 整宮制＝該星座 0°；Placidus＝宮頭度數
    planets: list[str] = field(default_factory=list)

    @property
    def sign(self) -> str:
        return sign_of(self.cusp)

    @property
    def ruler(self) -> str:
        return RULER[sign_index(self.cusp)]


@dataclass
class Natal:
    utc: datetime
    clock: datetime
    has_time: bool
    latitude: float | None
    longitude: float | None
    geo_note: str
    planets: list[Planet]
    aspects: list[Aspect]
    house_system: str              # 實際採用的宮制
    asc: float | None = None
    mc: float | None = None
    ramc: float | None = None
    eps: float | None = None
    asc_window: tuple[float, float] | None = None    # 上升：進這個星座幾分鐘了、再幾分鐘換下一個星座
    houses: list[House] = field(default_factory=list)
    warnings: list[str] = field(default_factory=list)
    missing: list[str] = field(default_factory=list)

    def planet(self, key: str) -> Planet:
        return next(p for p in self.planets if p.key == key)

    @property
    def has_houses(self) -> bool:
        return self.asc is not None


def resolve_geo(birth: BirthInput) -> tuple[float | None, float | None, str]:
    """(緯度, 經度, 說明)。緯度照填的；沒填就用出生地查課程的城市表（fortune.geo）。"""
    lat = getattr(birth, "latitude", None)
    lon = birth.longitude
    place = (birth.place or "").split("（")[0].strip()
    hit = None
    if place and (lat is None or lon is None):
        from fortune.geo import lookup
        hit = lookup(place, birth.birth_date)
    notes = []
    if lat is None and hit:
        lat = hit["latitude"]
        notes.append(f"緯度依出生地「{place}」查表")
    if lon is None and hit:
        lon = hit["longitude"]
        notes.append(f"經度依出生地「{place}」查表")
    return lat, lon, "、".join(notes)


def find_aspects(planets: list[Planet], orb: float = ORB) -> list[Aspect]:
    out = []
    for i, p in enumerate(planets):
        for q in planets[i + 1:]:
            sep = separation(p.lon, q.lon)
            for key, _zh, ang in ASPECTS:
                if abs(sep - ang) <= orb:
                    out.append(Aspect(p.key, q.key, key, ang, sep, abs(sep - ang)))
                    break
    return out


def _asc_window(t: datetime, lat: float, lon: float) -> tuple[float, float]:
    """上升進入目前星座已經幾分鐘、再幾分鐘換到下一個星座（二分搜尋到 0.1 分鐘）。"""
    def asc_at(m: float) -> float:
        tt = t + timedelta(minutes=m)
        return ascendant(ramc(tt, lat, lon), obliquity(tt), lat)

    start = sign_index(asc_at(0.0)) * 30.0

    def cross(target: float, step: float) -> float:
        g = lambda m: _arc(asc_at(m) - target)  # noqa: E731
        lo, hi = 0.0, step
        for _ in range(int(24 * 60 / abs(step))):
            if (g(hi) >= 0) != (g(lo) >= 0):
                break
            lo, hi = hi, hi + step
        for _ in range(30):
            mid = (lo + hi) / 2
            if (g(mid) >= 0) == (g(lo) >= 0):
                lo = mid
            else:
                hi = mid
        return abs((lo + hi) / 2)

    return round(cross(start, -5.0), 1), round(cross(start + 30.0, 5.0), 1)


def natal(birth: BirthInput, house_system: str = "whole_sign") -> Natal:
    clock = birth.clock_dt                         # 手錶時間（時區已含日光節約）；沒時辰＝當地正午
    t = clock.astimezone(timezone.utc)
    lat, lon, geo_note = resolve_geo(birth)
    warnings: list[str] = []
    missing: list[str] = []

    planets = [Planet(k, z, ecliptic_longitude(k, t), daily_motion(k, t)) for k, z, _ in PLANETS]
    if not birth.has_time:
        missing.append("hour")
        day0 = datetime.combine(birth.birth_date, time(0, 0), tzinfo=clock.tzinfo)
        for p in planets:
            p.day_range = (ecliptic_longitude(p.key, day0), ecliptic_longitude(p.key, day0 + timedelta(days=1)))
        crossed = [p for p in planets if sign_index(p.day_range[0]) != sign_index(p.day_range[1])]
        warnings.append("時辰不明：行星以當地正午計算；月亮一天約走 13°，度數不準；上升、天頂、宮位無法排")
        for p in crossed:
            warnings.append(f"{p.zh}這一天換星座（00:00 在{sign_of(p.day_range[0])}座、24:00 在{sign_of(p.day_range[1])}座），時辰不明無法確定")
    if lat is None or lon is None:
        missing.append("place")
        warnings.append("沒有出生地的經緯度（請填出生地或經緯度）：上升、天頂、宮位無法排")

    aspects = find_aspects(planets)
    if not birth.has_time:                         # 時辰不明：只留當天 00:00 和 24:00 都成立的相位，正午才成立的不當事實
        def _at(i: int) -> set[tuple[str, str, str]]:
            return {(a.a, a.b, a.type) for a in find_aspects([Planet(p.key, p.zh, p.day_range[i], p.speed) for p in planets])}
        whole_day = _at(0) & _at(1)
        dropped = [a for a in aspects if (a.a, a.b, a.type) not in whole_day]
        aspects = [a for a in aspects if (a.a, a.b, a.type) in whole_day]
        if dropped:
            warnings.append(f"時辰不明：{len(dropped)} 組相位只在這一天的部分時段成立（多半是月亮），不列入相位")
    n = Natal(utc=t, clock=clock, has_time=birth.has_time, latitude=lat, longitude=lon, geo_note=geo_note,
              planets=planets, aspects=aspects, house_system=house_system, warnings=warnings, missing=missing)
    if not missing:
        n.ramc, n.eps = ramc(t, lat, lon), obliquity(t)
        n.asc, n.mc = ascendant(n.ramc, n.eps, lat), midheaven(n.ramc, n.eps)
        n.asc_window = _asc_window(t, lat, lon)
        cusps = None
        if house_system == "placidus":
            cusps = placidus_cusps(n.ramc, n.eps, lat, n.asc, n.mc)
            if cusps is None:
                warnings.append(f"緯度 {lat:.1f}° 在極圈內，Placidus 無法定義，已改用整宮制")
                n.house_system = "whole_sign"
        if cusps is None:
            n.house_system = "whole_sign"
            cusps = [((sign_index(n.asc) + i) % 12) * 30.0 for i in range(12)]
        n.houses = [House(i + 1, c) for i, c in enumerate(cusps)]
        for p in planets:
            p.house = whole_sign_house(p.lon, n.asc) if n.house_system == "whole_sign" else house_of_cusps(p.lon, cusps)
            n.houses[p.house - 1].planets.append(p.key)
        before, after = n.asc_window
        if min(before, after) < 10:
            near = SIGNS[(sign_index(n.asc) + (1 if after < before else -1)) % 12]
            warnings.append(f"上升{sign_text(n.asc)}，離星座邊界只差 {min(before, after):.0f} 分鐘：出生時間若有誤差，上升可能是{near}座")
    return n
