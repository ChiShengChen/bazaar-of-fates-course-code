"""西洋占星（12-6）：天文計算（和 4-3 節氣同一套）、上升與宮位、事實、六段方向、離線解讀與查核、API／CLI／機器人。
標準命例（行星對 JPL Horizons、上升與宮頭對主專案）在 cases/standard_cases.yaml。"""

import math
import random
from datetime import date, datetime, time, timedelta, timezone

import ephem
import pytest
from fastapi.testclient import TestClient

from fortune.astrology import engine as E
from fortune.birth import BirthInput
from fortune.calendar.solar_terms import TERM_NAMES, sun_longitude, term_time
from fortune.chart import cast
from fortune.knowledge.store import load_cards, select_cards
from fortune.reading.checks import BOUNDARY_RULES, chart_check, citation_check
from fortune.reading.report import Reading, Section, make_reading
from fortune.reading.sections import SECTIONS, directions, sections_for
from fortune.school import resolve

UTC = timezone.utc


def _mei(t="14:30", **kw):
    return BirthInput(name="小美", birth_date="1990-06-15", birth_time=t, gender="female", place="台北", **kw)


# ---------------------------------------------------------------- 和 4-3 同一套天文計算
def test_sun_is_the_solar_term_function():
    for t in (datetime(1990, 6, 15, 6, 30, tzinfo=UTC), datetime(2026, 10, 8, 6, 29, tzinfo=UTC), datetime(1975, 7, 15, 4, tzinfo=UTC)):
        assert E.ecliptic_longitude("sun", t) == sun_longitude(t)


def test_hanlu_is_libra_15():
    t = term_time(2026, "寒露")                          # 4-3：寒露＝太陽到黃經 195° 的那一刻
    lon = E.ecliptic_longitude("sun", t)
    assert abs(lon - 195.0) < 1e-4 and E.sign_text(lon) == "天秤座 15°00′"


@pytest.mark.parametrize("i", range(12))
def test_sign_boundaries_are_the_zhongqi(i):
    """太陽進每個星座的那一刻＝一個中氣（春分 0°、穀雨 30°……）：前一分鐘還在上一個星座。"""
    name = TERM_NAMES[2 * i]
    t = term_time(2024, name)
    assert E.sign_index(E.ecliptic_longitude("sun", t + timedelta(minutes=1))) == i
    assert E.sign_index(E.ecliptic_longitude("sun", t - timedelta(minutes=1))) == (i - 1) % 12


# JPL Horizons（500@399 地心、QUANTITIES=31 視黃經、當日春分點），2026-12 取得
HORIZONS = {
    datetime(1990, 6, 15, 6, 30, tzinfo=UTC): dict(sun=83.9106623, moon=342.3052472, mercury=65.2986561, venus=48.5081120, mars=10.8765085,
                                                  jupiter=105.8398449, saturn=294.0453418, uranus=278.1741114, neptune=283.7227938, pluto=225.4061163),
    datetime(1975, 7, 15, 4, 0, tzinfo=UTC): dict(sun=112.0747978, moon=193.4600945, mercury=94.3647184, venus=153.9094984, mars=39.8265090,
                                                 jupiter=23.2047312, saturn=112.4448740, uranus=208.3858429, neptune=249.3777809, pluto=186.6965282),
}


@pytest.mark.parametrize("t", list(HORIZONS))
def test_planets_match_jpl_horizons(t):
    for key, want in HORIZONS[t].items():
        assert abs(E._arc(E.ecliptic_longitude(key, t) - want)) * 3600 < 3.0, key      # 實測 ≤ 1.6″


def test_retrograde_from_daily_motion():
    n = E.natal(_mei().with_geo())
    assert [p.key for p in n.planets if p.retrograde] == ["saturn", "uranus", "neptune", "pluto"]
    assert not n.planet("moon").retrograde and n.planet("moon").speed > 11


# ---------------------------------------------------------------- 上升、天頂、宮位
def _alt_az(lon: float, t: datetime, lat: float, lng: float) -> tuple[float, float]:
    """黃道上某一點（黃緯 0）此刻在出生地的高度、方位角 — 用 ephem 自己的地平座標，不經過上升公式。"""
    d = ephem.Date(t.replace(tzinfo=None))
    eq = ephem.Equatorial(ephem.Ecliptic(math.radians(lon), 0.0, epoch=d), epoch=d)
    star = ephem.FixedBody()
    star._ra, star._dec, star._epoch = eq.ra, eq.dec, d
    obs = ephem.Observer()
    obs.lat, obs.lon, obs.date, obs.pressure = str(lat), str(lng), d, 0
    star.compute(obs)
    return math.degrees(star.alt), math.degrees(star.az)


def _births(n, seed):
    r = random.Random(seed)
    places = [(25.04, 121.56, 8), (35.68, 139.69, 9), (51.51, -0.13, 0), (-33.87, 151.21, 10), (40.71, -74.01, -5)]
    out = []
    for _ in range(n):
        lat, lng, tz = r.choice(places)
        d = date(1950, 1, 1) + timedelta(days=r.randrange(365 * 70))
        out.append(BirthInput(birth_date=d, birth_time=time(r.randrange(24), r.randrange(60)), latitude=lat, longitude=lng, tz_offset_hours=tz))
    return out


@pytest.mark.parametrize("b", _births(12, seed=5), ids=lambda b: b.label())
def test_ascendant_is_on_the_eastern_horizon(b):
    """上升＝此刻東方地平線上的那一度黃道：高度 0°、方位角在東半邊；天頂點在子午線上（方位角正南或正北）。"""
    n = E.natal(b)
    alt, az = _alt_az(n.asc, n.utc, b.latitude, b.longitude)
    assert abs(alt) < 0.02 and 0 < az < 180
    _alt, az_mc = _alt_az(n.mc, n.utc, b.latitude, b.longitude)
    assert min(abs(az_mc - 180), az_mc, 360 - az_mc) < 0.05


def test_placidus_structure():
    """移植自主專案 test_placidus_cusp1_is_ascendant_and_cusp10_is_mc。"""
    n = E.natal(_mei().with_geo(), "placidus")
    cusps = [h.cusp for h in n.houses]
    assert abs(E._arc(cusps[0] - n.asc)) < 1e-6 and abs(E._arc(cusps[9] - n.mc)) < 1e-6
    gaps = [(cusps[(i + 1) % 12] - cusps[i]) % 360 for i in range(12)]
    assert all(g > 0 for g in gaps) and abs(sum(gaps) - 360) < 1e-6


def test_placidus_falls_back_inside_the_polar_circle():
    n = E.natal(BirthInput(birth_date="1990-06-15", birth_time="12:00", latitude=70.0, longitude=25.0, tz_offset_hours=2), "placidus")
    assert n.house_system == "whole_sign" and any("極圈" in w for w in n.warnings)


def test_whole_sign_houses_follow_signs():
    n = E.natal(_mei().with_geo())
    for p in n.planets:
        assert p.house == (E.sign_index(p.lon) - E.sign_index(n.asc)) % 12 + 1
    assert [h.sign for h in n.houses][:3] == ["天秤", "天蠍", "射手"]


def test_asc_window_and_warning():
    n = E.natal(_mei().with_geo())
    before, after = n.asc_window
    assert 3 < after < 5 and 125 < before < 133                # 天秤座 29°06′：再約 4 分鐘換天蠍座
    assert any("4 分鐘" in w and "天蠍座" in w for w in n.warnings)
    assert E.sign_of(E.natal(_mei("14:35").with_geo()).asc) == "天蠍"


def test_dst_comes_from_the_birthplace():
    """1975 台北夏天是 UTC+9（4-3 的坑）：只給出生地就自動帶入；忘了扣回會差一小時、上升換座。"""
    b = BirthInput(birth_date="1975-07-15", birth_time="13:00", place="台北").with_geo()
    assert b.tz_offset_hours == 9 and b.dst_hours == 1
    n = E.natal(b)
    assert n.utc == datetime(1975, 7, 15, 4, 0, tzinfo=UTC) and E.sign_of(n.asc) == "天秤"
    wrong = E.natal(BirthInput(birth_date="1975-07-15", birth_time="13:00", place="台北", longitude=121.56, tz_offset_hours=8))
    assert E.sign_of(wrong.asc) == "天蠍"


def test_chart_check_tool_catches_the_dst_mistake():
    from fortune.tools.chart_check import run_case
    case = {"id": "x", "birth": {"birth_date": "1975-07-15", "birth_time": "13:00", "place": "台北", "longitude": 121.56, "tz_offset_hours": 8},
            "expect": {"astrology": {"utc": "1975-07-15 04:00", "sign": {"asc": "天秤"}, "lon": {"asc": 201.62}}}}
    res = run_case(case)
    assert not res["ok"] and {d["field"] for d in res["diffs"]} == {"utc", "sign.asc", "lon.asc"}


def test_latitude_from_place_or_explicit():
    assert E.resolve_geo(BirthInput(birth_date="1990-06-15", place="台北", longitude=121.5))[:2] == (25.04, 121.5)
    assert E.resolve_geo(BirthInput(birth_date="1990-06-15", latitude=-33.9, longitude=151.2))[:2] == (-33.9, 151.2)
    assert E.resolve_geo(BirthInput(birth_date="1990-06-15", longitude=121.5))[0] is None


# ---------------------------------------------------------------- 事實（ChartData）
def test_facts_ids_and_verifiable_notes():
    c = cast("astrology", _mei())
    f = {x.id: x for x in c.facts}
    assert f["astro.planet.sun"].value == "雙子座 23°54′・第九宮"
    assert "黃經 83.91°" in f["astro.planet.sun"].note and "夏至（90°）" in f["astro.planet.sun"].note
    assert "sun_longitude" in f["astro.planet.sun"].how
    assert f["astro.angle.asc"].value == "天秤座 29°06′" and "RAMC" in f["astro.angle.asc"].note
    assert f["astro.angle.mc"].value == "獅子座 0°09′"
    assert f["astro.chart_ruler"].value.startswith("金星")
    assert f["astro.house.10"].value == "巨蟹座・木星"
    asp = f["astro.aspect.jupiter_pluto"]
    assert asp.value == "三分相（120°）" and "差 0.43°" in asp.note and "容許度 6°" in asp.note
    assert f["astro.moment"].value == "1990-06-15 06:30 UT"
    assert len([x for x in c.facts if x.group == "行星"]) == 10 and len([x for x in c.facts if x.group == "宮位"]) == 13


def test_placidus_is_a_school_switch_with_alternatives():
    c = cast("astrology", _mei())
    alt = {a["switch"]: a["value"] for a in c.fact("astro.planet.sun").alternatives}
    assert alt["astrology.house_system"] == "雙子座 23°54′・第八宮"
    p = cast("astrology", _mei(), school=resolve(None, {"astrology": {"house_system": "placidus"}}))
    assert p.fact("astro.planet.sun").value.endswith("第八宮") and p.school["settings"]["astrology"]["house_system"] == "placidus"
    assert p.fact("astro.house.1").value.startswith("宮頭 天秤座 29°06′")


def test_no_time_and_no_place_degrade_honestly():
    c = cast("astrology", BirthInput(birth_date="1990-06-15"))
    assert c.missing == ["hour", "place"] and c.payload["angles"] is None
    assert c.fact("astro.angle.asc").value.startswith("資料不足") and not any(x.id.startswith("astro.house.") for x in c.facts)
    assert "00:00 在" in c.fact("astro.planet.moon").note
    c2 = cast("astrology", BirthInput(birth_date="1990-06-21", place="台北"))        # 夏至那天：太陽當天換座
    assert any("太陽這一天換星座" in w for w in c2.warnings)


# ---------------------------------------------------------------- 六段、方向、離線解讀、查核
def test_sections_and_directions():
    c = cast("astrology", _mei())
    dirs = directions(c)
    assert [d.key for d in dirs] == [k for k, _ in SECTIONS]
    assert dict(sections_for("astrology"))["year"] == "相位總覽"
    assert {d.key: d.direction for d in dirs} == {"overview": "吉", "personality": "平", "career": "吉",
                                                    "love": "平", "wealth": "凶", "year": "吉"}
    love = next(d for d in dirs if d.key == "love")
    assert "astro.house.7" in love.evidence and "火星-1" in love.reason


def test_directions_without_houses():
    dirs = {d.key: d for d in directions(cast("astrology", BirthInput(birth_date="1990-06-15")))}
    assert dirs["career"].direction == "平" and "資料不足" in dirs["career"].reason
    assert dirs["love"].direction == "吉" and "只看金星" in dirs["love"].reason


@pytest.mark.parametrize("birth", [_mei(), BirthInput(birth_date="1990-06-15"), BirthInput(birth_date="1975-07-15", birth_time="13:00", place="台北"),
                                   BirthInput(birth_date="1990-06-21", birth_time="23:40", place="台北")], ids=lambda b: b.label())
def test_offline_reading_passes_checks(birth):
    r, chart = make_reading("astrology", birth)
    assert [s.title for s in r.sections][-1] == "相位總覽"
    assert all(s.evidence for s in r.sections)
    assert r.checks["passed"], r.checks


def test_offline_reading_consistency():
    from fortune.reading.consistency import consistency_report
    rep = consistency_report("astrology", _mei())
    assert rep["ok"] and rep["worst_score"] == 1.0


def _reading_with(chart, text):
    secs = [Section(key=k, title=t, text=text if k == "overview" else "略。", evidence=["astro.planet.sun"]) for k, t in sections_for("astrology")]
    return Reading(system="astrology", system_zh="西洋占星", subject=chart.subject, persona="測", sections=secs, disclaimer="")


def test_chart_check_catches_wrong_claims():
    c = cast("astrology", _mei())
    ok = "太陽雙子座 23°，月亮在雙魚座，上升天秤座，天頂獅子座。木星在第十宮。金星與木星六分相，天王星和海王星合相。土星逆行。感情看金星與第七宮。"
    assert chart_check(_reading_with(c, ok), c)["ok"]
    for bad, rule in (("太陽在巨蟹座。", "太陽在雙子座"), ("太陽雙子座 5°。", "23°54′"), ("金星在第七宮。", "金星在第8宮"),
                      ("上升天蠍座。", "上升是天秤座"), ("天頂巨蟹座。", "天頂是獅子座"), ("太陽與月亮三分相。", "沒有容許度內"),
                      ("金星與木星四分相。", "是六分相"), ("水星逆行。", "水星不是逆行")):
        res = chart_check(_reading_with(c, bad), c)
        assert not res["ok"] and rule in res["issues"][0]["rule"], bad
    assert chart_check(_reading_with(c, "一般來說，水星逆行時溝通容易卡。依 Placidus 派，金星在第七宮。"), c)["ok"]
    nt = cast("astrology", BirthInput(birth_date="1990-06-15"))
    assert "資料不足" in chart_check(_reading_with(nt, "上升天秤座。"), nt)["issues"][0]["rule"]


def test_citation_check_knows_astrology_cards():
    c = cast("astrology", _mei())
    r = _reading_with(c, "略。")
    r.sections[0].cards = ["planet.venus", "house.10", "sign.libra", "aspect.trine", "planet.chiron"]
    assert [i["item"] for i in citation_check(r, c)["issues"]] == ["planet.chiron"]


def test_cards_are_complete_sourced_and_clean():
    cards = [x for x in load_cards().values() if x.system == "astrology"]
    assert len(cards) == 39
    assert {x.type for x in cards} == {"行星", "星座", "宮位", "相位"}
    words = [w for ws in BOUNDARY_RULES.values() for w in ws]
    for x in cards:
        assert x.source and "出處" in x.sections and x.sections["意義"], x.id
        assert not [w for w in words if w in x.body], x.id
    sel = select_cards(cast("astrology", _mei()))
    assert len(sel) <= 30 and {"house.10", "house.7", "planet.venus", "sign.libra", "aspect.trine"} <= {x.id for x in sel}


# ---------------------------------------------------------------- API／CLI／機器人
@pytest.fixture
def client():
    from fortune.api import limits
    from fortune.api.main import app
    limits._state.update({"day": "", "per_ip": {}, "total": 0, "cost_usd": 0.0})
    return TestClient(app)


def test_api(client):
    birth = {"name": "小美", "birth_date": "1990-06-15", "birth_time": "14:30", "gender": "female", "place": "台北"}
    r = client.post("/api/cast", json={"system": "astrology", "birth": birth}).json()
    assert r["system"] == "astrology" and r["payload"]["angles"]["asc"]["sign"] == "天秤"
    r = client.post("/api/cast/all", json={"birth": birth}).json()
    assert r["astrology"]["payload"]["house_system"] == "whole_sign" and r["bazi"]
    r = client.post("/api/cast", json={"system": "astrology", "birth": birth, "overrides": {"astrology": {"house_system": "placidus"}}}).json()
    assert r["payload"]["house_system"] == "placidus"
    r = client.post("/api/reading", json={"system": "astrology", "birth": birth})
    assert r.status_code == 200 and r.json()["sections"][-1]["title"] == "相位總覽" and r.json()["checks"]["passed"]
    r = client.post("/api/cast", json={"system": "astrology", "birth": birth, "overrides": {"astrology": {"house_system": "koch"}}})
    assert r.status_code == 400 and r.json()["error"] == "bad_school"
    assert client.get("/api/schools").json()["schema"]["astrology"]["house_system"]["default"] == "whole_sign"
    assert client.get("/api/cards/house.10").json()["system"] == "astrology"


def test_cli_astro(capsys):
    from fortune.cli import main
    main(["astro", "1990-06-15", "14:30", "女", "台北", "小美"])
    out = capsys.readouterr().out
    assert "[astro.angle.asc] 上升（ASC）：天秤座 29°06′" in out and "[astro.planet.sun] 太陽：雙子座 23°54′・第九宮" in out
    main(["reading", "astrology", "1990-06-15", "14:30", "女", "台北"])
    out = capsys.readouterr().out
    assert "## 相位總覽（吉）" in out and "3/3 通過" in out


def test_telegram_bot_astrology():
    from fortune.api import limits
    from fortune.bot import telegram as tg
    limits._state.update({"day": "", "per_ip": {}, "total": 0, "cost_usd": 0.0})
    assert "台北" in tg.handle(77, "/birth 1990-06-15 14:30 女 陳美玲 台北")
    chart = tg.handle(77, "/chart")
    assert "占星：太陽雙子座、月亮雙魚座、上升天秤座" in chart and "三才金土水" in chart     # 地名不會被當成姓名
    assert "【相位總覽・吉】" in tg.handle(77, "/reading astrology")
    assert "上升需要出生時辰" in (tg.handle(78, "/birth 1990-06-15 女"), tg.handle(78, "/chart"))[1]
    tg.handle(77, "/forget")
    tg.handle(78, "/forget")


# ---------------------------------------------------------------- 互證：Swiss Ephemeris（主專案 test_oracle_swisseph_planets_and_houses；沒裝就 skip）
def test_oracle_swisseph_planets_and_houses():
    swe = pytest.importorskip("swisseph")
    ids = {"sun": swe.SUN, "moon": swe.MOON, "mercury": swe.MERCURY, "venus": swe.VENUS, "mars": swe.MARS, "jupiter": swe.JUPITER,
           "saturn": swe.SATURN, "uranus": swe.URANUS, "neptune": swe.NEPTUNE, "pluto": swe.PLUTO}
    for b in _births(30, seed=21):
        n = E.natal(b, "placidus")
        ut = n.utc
        jd = swe.julday(ut.year, ut.month, ut.day, ut.hour + ut.minute / 60)
        for p in n.planets:
            assert abs(E._arc(p.lon - swe.calc_ut(jd, ids[p.key], swe.FLG_MOSEPH)[0][0])) < 0.02, (b.label(), p.key)
        cusps, ascmc = swe.houses(jd, b.latitude, b.longitude, b"P")
        assert abs(E._arc(n.asc - ascmc[0])) < 0.02 and abs(E._arc(n.mc - ascmc[1])) < 0.02, b.label()
        if n.house_system == "placidus":
            assert all(abs(E._arc(h.cusp - c)) < 0.02 for h, c in zip(n.houses, cusps)), b.label()


def test_no_birth_time_keeps_only_whole_day_aspects():
    """時辰不明以正午排，但月亮一天走 13°：只有當天 00:00 到 24:00 都成立的相位才算事實。"""
    from fortune.birth import BirthInput
    from fortune.astrology import engine as E
    n = E.natal(BirthInput(birth_date="1990-06-15", place="台北").with_geo())
    assert n.aspects and not any("moon" in (a.a, a.b) for a in n.aspects)
    assert any("部分時段成立" in w for w in n.warnings)
    with_time = E.natal(BirthInput(birth_date="1990-06-15", birth_time="14:30", place="台北").with_geo())
    assert any("moon" in (a.a, a.b) for a in with_time.aspects)        # 有時辰就照算
