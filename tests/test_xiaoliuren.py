"""小六壬（12-2 加映）：六宮表與三步順數、事實、流派開關（晚子時、真太陽時）、六段與方向、離線解讀與查核、API、Telegram、CLI。
起課結果的標準命例在 cases/standard_cases.yaml 尾段（chart_check 一起驗）。"""

import json
import re
from datetime import date
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from fortune.birth import BirthInput
from fortune.chart import ChartData, cast
from fortune.knowledge.store import select_cards
from fortune.reading.checks import chart_check, citation_check
from fortune.reading.report import Reading, Section, make_reading
from fortune.reading.sections import SECTIONS, directions, sections_for
from fortune.school import resolve
from fortune.xiaoliuren import engine as XL

TODAY = date(2026, 10, 8)
ROOT = Path(__file__).resolve().parents[1]


def _b(d="1990-06-15", t="14:30", **kw):
    return BirthInput(**{"name": "小美", "birth_date": d, "birth_time": t, "gender": "female", "longitude": 121.5, **kw})


def _facts(c):
    return {x.id: x for x in c.facts}


# ---------------------------------------------------------------- 六宮表與數法
def test_palace_table_order_and_luck():
    assert XL.PALACE_NAMES == ["大安", "留連", "速喜", "赤口", "小吉", "空亡"]
    assert [p.luck for p in XL.PALACES] == ["吉", "凶", "吉", "凶", "吉", "凶"]
    assert [p.god for p in XL.PALACES] == ["青龍", "玄武", "朱雀", "白虎", "六合", "勾陳"]


@pytest.mark.parametrize("start,count,land", [(0, 1, 0), (0, 5, 4), (0, 7, 0), (0, 12, 5), (4, 23, 2), (2, 8, 3), (5, 2, 0)])
def test_counting_only_looks_at_remainder(start, count, land):
    s = XL.Step("day", start, count, "")
    assert s.land == land and s.walk()[0] == XL.PALACES[start].name and s.walk()[-1] == XL.PALACES[land].name


def test_hour_branch_boundaries():
    assert [XL.BRANCHES[XL.hour_branch_of(h)] for h in (23, 0, 1, 2, 13, 14, 21, 22)] == ["子", "子", "丑", "丑", "未", "未", "亥", "亥"]


# ---------------------------------------------------------------- 事實
def test_mei_facts_every_step_is_a_fact():
    c = cast("xiaoliuren", _b(place="台北"), today=TODAY)
    f = _facts(c)
    assert [x.id for x in c.facts] == ["xiaoliuren.moment", "xiaoliuren.hour", "xiaoliuren.lunar", "xiaoliuren.step.month",
                                       "xiaoliuren.step.day", "xiaoliuren.step.hour", "xiaoliuren.result", "xiaoliuren.path", "xiaoliuren.advice"]
    assert f["xiaoliuren.hour"].value == "未時（第 8 位）" and "真太陽時 14:35" in f["xiaoliuren.hour"].note
    assert f["xiaoliuren.lunar"].value == "五月廿三"
    assert (f["xiaoliuren.step.month"].value, f["xiaoliuren.step.day"].value, f["xiaoliuren.step.hour"].value) == ("小吉", "速喜", "赤口")
    assert "22÷6 餘 4" in f["xiaoliuren.step.day"].note and "未赤口" in f["xiaoliuren.step.hour"].note
    assert f["xiaoliuren.result"].value == "赤口（凶）" and "白虎" in f["xiaoliuren.result"].note
    assert f["xiaoliuren.path"].value == "小吉→速喜→赤口（吉凶互見）"
    assert all(x.how for x in c.facts)                      # 每一步都寫了怎麼算的
    assert c.payload["result"] == "赤口" and [s["palace"] for s in c.payload["steps"]] == ["小吉", "速喜", "赤口"]
    assert c.school["settings"]["xiaoliuren"]["late_zi"] == "same_day" and "小六壬晚子時" in c.school["summary"]
    assert "台北" in f["xiaoliuren.moment"].value


def test_leap_month_counts_as_same_month():
    c = cast("xiaoliuren", _b("2023-04-10", "10:00"), today=TODAY)
    f = _facts(c)
    assert f["xiaoliuren.lunar"].value == "閏二月二十" and "閏二月當二月" in f["xiaoliuren.lunar"].note
    assert f["xiaoliuren.step.month"].value == "留連" and c.payload["result"] == "留連"
    assert any("閏月" in w for w in c.warnings)


def test_no_birth_time_lists_candidates_not_guess():
    c = cast("xiaoliuren", _b(t=None), today=TODAY)
    f = _facts(c)
    assert c.missing == ["hour"] and c.payload["result"] is None
    assert f["xiaoliuren.step.hour"].value.startswith("資料不足") and f["xiaoliuren.result"].value.startswith("資料不足")
    assert f["xiaoliuren.candidates"].value.startswith("子速喜、丑赤口") and len(c.payload["candidates"]) == 12
    assert f["xiaoliuren.path"].value == "小吉→速喜→？（時上待定）"


# ---------------------------------------------------------------- 流派開關
def test_late_zi_switch_and_alternatives():
    b = _b("2000-01-07", "23:30")
    base = cast("xiaoliuren", b, today=TODAY)
    assert base.payload["result"] == "空亡" and base.payload["pattern"] == "三宮皆凶"
    alts = {a["switch"]: a["value"] for a in base.fact("xiaoliuren.result").alternatives}
    assert alts == {"xiaoliuren.late_zi": "大安（吉）"}
    assert "xiaoliuren.step.day" in base.payload["school_dependent"] and "流派歧見" in base.facts_text()
    nxt = cast("xiaoliuren", b, today=TODAY, overrides={"xiaoliuren": {"late_zi": "next_day"}})
    assert nxt.fact("xiaoliuren.lunar").value == "十二月初二" and nxt.payload["result"] == "大安"
    assert nxt.school["name"].endswith("+custom")


def test_true_solar_time_follows_bazi_switch():
    b = _b("2026-02-10", "00:05")
    default = cast("xiaoliuren", b, today=TODAY)
    assert default.fact("xiaoliuren.lunar").value == "十二月廿二" and default.payload["result"] == "速喜"
    assert any("跨日" in w for w in default.warnings)
    assert any(a["switch"] == "bazi.true_solar_time" for a in default.fact("xiaoliuren.result").alternatives)
    clock = cast("xiaoliuren", b, today=TODAY, school_name="clock-time")
    assert clock.fact("xiaoliuren.lunar").value == "十二月廿三" and clock.payload["result"] == "赤口"
    assert clock.fact("xiaoliuren.hour").note.startswith("手錶時間 00:05")


def test_daylight_saving_is_subtracted_before_hour():
    b = BirthInput(birth_date="1975-07-01", birth_time="13:30", gender="female", place="台北")   # 台灣日光節約時間：13:30 是標準時 12:30
    c = cast("xiaoliuren", b, today=TODAY, school_name="clock-time")
    assert c.fact("xiaoliuren.hour").value.startswith("午時") and any("日光節約" in w for w in c.warnings)


def test_school_schema_and_invalid_option():
    from fortune.school import OPTION_LABELS, schema
    assert set(schema()["xiaoliuren"]["late_zi"]["options"]) == {"same_day", "next_day"} and "xiaoliuren" in OPTION_LABELS
    with pytest.raises(Exception):
        resolve(None, {"xiaoliuren": {"late_zi": "whatever"}})


# ---------------------------------------------------------------- 六段與方向
def test_sections_titles_and_directions():
    assert dict(sections_for("xiaoliuren")) == {"overview": "總論", "personality": "三宮走勢", "career": "事業", "love": "感情",
                                               "wealth": "財運", "year": "時機宜忌"}
    c = cast("xiaoliuren", _b(), today=TODAY)
    dirs = directions(c)
    assert [d.key for d in dirs] == [k for k, _ in SECTIONS]
    assert {d.key: d.direction for d in dirs} == {"overview": "凶", "personality": "平", "career": "凶", "love": "凶", "wealth": "凶", "year": "凶"}
    assert all(e in c.fact_ids() for d in dirs for e in d.evidence)
    allbad = directions(cast("xiaoliuren", _b("2000-01-07", "23:30"), today=TODAY))
    assert allbad[1].direction == "凶" and "三宮皆凶" in allbad[1].reason
    good = directions(cast("xiaoliuren", _b("2000-01-07", "23:30"), today=TODAY, overrides={"xiaoliuren": {"late_zi": "next_day"}}))
    assert good[0].direction == "吉" and good[1].direction == "平"
    unknown = directions(cast("xiaoliuren", _b(t=None), today=TODAY))
    assert {d.direction for d in unknown} == {"平"}


@pytest.mark.parametrize("birth", [_b(), _b(t=None), _b("2000-01-07", "23:30"), _b("2023-04-10", "10:00")], ids=["mei", "no_time", "late_zi", "leap"])
def test_offline_reading_passes_checks(birth):
    r, chart = make_reading("xiaoliuren", birth, today=TODAY)
    assert [s.title for s in r.sections] == [t for _, t in sections_for("xiaoliuren")]
    assert all(s.evidence for s in r.sections)
    assert r.checks["passed"], r.checks
    if chart.payload["result"]:
        assert all(s.cards for s in r.sections)
        assert "liugong." in r.sections[0].cards[0]


def test_select_cards_only_landed_palaces():
    ids = [c.id for c in select_cards(cast("xiaoliuren", _b(), today=TODAY))]
    assert sorted(ids) == ["liugong.chikou", "liugong.suxi", "liugong.xiaoji"]


def _reading_with(chart, text):
    secs = [Section(key=k, title=t, text=text if k == "overview" else "略。", evidence=["xiaoliuren.result"])
            for k, t in sections_for("xiaoliuren")]
    return Reading(system="xiaoliuren", system_zh="小六壬", subject=chart.subject, persona="測", sections=secs, disclaimer="")


def test_chart_check_catches_wrong_claims():
    c = cast("xiaoliuren", _b(), today=TODAY)
    ok = ("農曆五月廿三、時辰未時起課。月上小吉、日上速喜，時上落在赤口，赤口屬凶。這一課落在赤口。"
          "大安、速喜、小吉為吉，留連、赤口、空亡為凶。從速喜起子時依序數過大安、留連。")
    assert chart_check(_reading_with(c, ok), c)["ok"], chart_check(_reading_with(c, ok), c)
    for bad, rule in (("時上落在大安，諸事平安。", "時上落赤口"), ("月上留連，起頭不順。", "月上落小吉"),
                      ("這一課落在速喜。", "這一課落赤口"), ("赤口屬吉，可以放手去做。", "赤口在六宮表屬凶"),
                      ("你問的事落到空亡。", "沒有落到空亡"), ("農曆五月廿二起課。", "農曆月日是五月廿三"),
                      ("時辰是午時。", "時辰是未時")):
        res = chart_check(_reading_with(c, bad), c)
        assert not res["ok"] and rule in res["issues"][0]["rule"], (bad, res)
    unknown = cast("xiaoliuren", _b(t=None), today=TODAY)
    res = chart_check(_reading_with(unknown, "時上落在赤口。"), unknown)
    assert not res["ok"] and "時辰不明" in res["issues"][0]["rule"]


def test_citation_check_knows_liugong_cards():
    c = cast("xiaoliuren", _b(), today=TODAY)
    r = _reading_with(c, "略。")
    r.sections[0].cards = ["liugong.chikou", "liugong.daan", "liugong.nonexistent"]
    r.sections[0].evidence = ["xiaoliuren.step.hour", "xiaoliuren.step.minute"]
    assert [i["item"] for i in citation_check(r, c)["issues"]] == ["xiaoliuren.step.minute", "liugong.nonexistent"]


def test_cards_have_source_and_topic_readings():
    from fortune.knowledge.store import load_cards
    cards = {k: v for k, v in load_cards().items() if v.system == "xiaoliuren"}
    assert sorted(cards) == sorted(f"liugong.{p.id}" for p in XL.PALACES)
    for c in cards.values():
        assert c.type == "六宮" and c.source and "出處" in c.sections
        assert all(f"「{k}」" in c.sections["常見組合"] for k in ("問事業", "問感情", "問財", "宜忌"))
        p = next(p for p in XL.PALACES if p.name == c.name)
        assert p.meaning in c.sections["意義"] and p.advice in c.sections["常見組合"]   # 卡片與六宮表同一份內容


# ---------------------------------------------------------------- API、Telegram、CLI、mock 資料
@pytest.fixture
def client():
    from fortune.api import limits
    from fortune.api.main import app
    limits._state.update({"day": "", "per_ip": {}, "total": 0, "cost_usd": 0.0})
    return TestClient(app)


def test_api(client):
    birth = {"name": "小美", "birth_date": "1990-06-15", "birth_time": "14:30", "gender": "female", "place": "台北"}
    r = client.post("/api/cast/all", json={"birth": birth}).json()
    assert r["xiaoliuren"]["payload"]["result"] == "赤口" and r["bazi"]
    r = client.post("/api/cast/all", json={"birth": {**birth, "birth_time": None}}).json()
    assert r["xiaoliuren"]["payload"]["candidates"] and r["ziwei"] is None
    late = {"birth_date": "2000-01-07", "birth_time": "23:30", "longitude": 121.5}
    a = client.post("/api/cast", json={"system": "xiaoliuren", "birth": late, "overrides": {"xiaoliuren": {"late_zi": "next_day"}}}).json()
    assert a["payload"]["result"] == "大安"
    bad = client.post("/api/cast", json={"system": "xiaoliuren", "birth": late, "overrides": {"xiaoliuren": {"late_zi": "x"}}})
    assert bad.status_code == 400 and bad.json()["error"] == "bad_school"
    rd = client.post("/api/reading", json={"system": "xiaoliuren", "birth": birth})
    assert rd.status_code == 200 and [s["title"] for s in rd.json()["sections"]][1::4] == ["三宮走勢", "時機宜忌"]
    chk = client.post("/api/check", json={"reading": rd.json(), "chart": r["xiaoliuren"]}).json()
    assert chk["citation_check"]["ok"] and chk["boundary_check"]["ok"]
    assert "xiaoliuren" in client.get("/api/schools").json()["schema"]
    assert ChartData.model_validate(r["xiaoliuren"]).system == "xiaoliuren"


def test_telegram_bot_xiaoliuren():
    from fortune.api import limits
    from fortune.bot import telegram as tg
    limits._state.update({"day": "", "per_ip": {}, "total": 0, "cost_usd": 0.0})
    assert "已記下" in tg.handle(77, "/birth 1990-06-15 14:30 女")
    assert "小六壬：小吉→速喜→赤口" in tg.handle(77, "/chart")
    out = tg.handle(77, "/reading xiaoliuren")
    assert "【三宮走勢" in out and "【時機宜忌" in out and "3/3 通過" in out
    tg.handle(77, "/forget")


def test_cli(capsys):
    from fortune.cli import main
    main(["xiaoliuren", "1990-06-15", "14:30", "女"])
    out = capsys.readouterr().out
    assert "[xiaoliuren.step.hour] 時上：赤口" in out
    main(["xlr", "2000-01-07", "23:30", "--late-zi", "next_day"])
    assert "[xiaoliuren.result] 本課（時上落宮）：大安（吉）" in capsys.readouterr().out


def test_compare_schools_tool(capsys):
    from fortune.tools.compare_schools import main
    main(["2026-02-10", "00:05", "--system", "xiaoliuren", "--schools", "default", "clock-time"])
    out = capsys.readouterr().out
    assert "十二月廿二" in out and "十二月廿三" in out


def test_mock_data_matches_engine():
    """web/mock-data.js 的小六壬盤是引擎實際產生的；引擎改了忘記重產就會在這裡被抓到。"""
    js = (ROOT / "web" / "mock-data.js").read_text(encoding="utf-8")
    m = re.search(r"window\.MOCK_DATA\.xiaoliuren = (\{.*?\n\});", js, re.S)
    mock = json.loads(m.group(1))
    c = cast("xiaoliuren", BirthInput(name="小美", birth_date="1990-06-15", birth_time="14:30", gender="female", place="台北", longitude=121.5), today=TODAY)
    assert [(f["id"], f["value"], f["note"]) for f in mock["facts"]] == [(f.id, f.value, f.note) for f in c.facts]
    assert "window.MOCK_DATA.reading_xiaoliuren" in js
