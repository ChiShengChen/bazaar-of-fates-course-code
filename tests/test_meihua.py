"""梅花易數（年月日時起卦）：卦表、取餘數、互卦變卦、體用生剋、流派開關、六段方向、解讀與查核、API、Telegram、CLI。
起卦的標準命例在 cases/standard_cases.yaml（meihua_*）。"""

from datetime import date

import pytest
from fastapi.testclient import TestClient

from fortune.birth import BirthInput
from fortune.chart import cast
from fortune.knowledge.store import load_cards, select_cards
from fortune.meihua import engine as E
from fortune.reading.checks import chart_check, citation_check
from fortune.reading.report import Reading, Section, make_reading
from fortune.reading.sections import SECTIONS, directions, sections_for
from fortune.school import resolve, schema

TODAY = date(2026, 10, 8)
IMAGE = {t["image"]: name for name, t in E.TRIGRAMS.items()}


# ---------------------------------------------------------------- 卦表與基本運算
def test_kingwen_table_matches_names():
    """六十四卦表逐格核對：卦名的前兩字就是上卦象、下卦象（上下同卦叫「某為某」）。"""
    seen = set()
    for upper in E.ORDER:
        for lower in E.ORDER:
            g = E.gua(upper, lower)
            seen.add(g.num)
            assert E.NAMES[g.num] == g.name
            if upper == lower:
                assert g.name == f"{upper}為{E.TRIGRAMS[upper]['image']}"
            else:
                assert (IMAGE[g.name[0]], IMAGE[g.name[1]]) == (upper, lower), g.name
    assert seen == set(range(1, 65))


def test_main_project_swap_is_fixed():
    """主專案的表把火雷噬嗑（上離下震）和雷火豐（上震下離）對調了；課程版已更正。"""
    assert E.gua("離", "震").name == "火雷噬嗑" and E.gua("離", "震").num == 21
    assert E.gua("震", "離").name == "雷火豐" and E.gua("震", "離").num == 55


def test_remainder_zero_rules():
    assert [E.trigram_of(n) for n in (1, 3, 8, 16, 32, 35)] == ["乾", "離", "坤", "坤", "坤", "離"]
    assert [E.moving_of(n) for n in (1, 6, 12, 18, 43)] == [1, 6, 6, 6, 1]
    assert E.div_text(32, 8) == "32 ÷ 8 ＝ 4 餘 0，餘 0 當 8"
    assert E.div_text(43, 6) == "43 ÷ 6 ＝ 7 餘 1"


def test_cast_numbers_step_by_step():
    """小美：年支午 7＋五月 5＋廿三 23＝35 → 離；＋未時 8＝43 → 離；43÷6 餘 1 → 初爻。"""
    c = E.cast_numbers(7, 5, 23, 8)
    assert (c.numbers["upper_sum"], c.numbers["lower_sum"]) == (35, 43)
    assert (c.upper, c.lower, c.moving) == ("離", "離", 1)
    assert (c.ben.name, c.hu.name, c.bian.name) == ("離為火", "澤風大過", "火山旅")
    assert (c.ti, c.yong, c.yong_pos, c.bian_yong) == ("離", "離", "下卦", "艮")
    assert c.rel_ben["label"] == "比和" and c.rel_bian["label"] == "體生"


def test_hu_gua_properties():
    assert E.hu_of(E.gua("乾", "乾")).name == "乾為天" and E.hu_of(E.gua("坤", "坤")).name == "坤為地"
    assert E.hu_of(E.gua("坎", "離")).name == "火水未濟" and E.hu_of(E.gua("離", "坎")).name == "水火既濟"
    assert len({E.hu_of(E.gua(u, lo)).num for u in E.ORDER for lo in E.ORDER}) == 16   # 只看二到五爻，互卦只有 16 種


def test_bian_keeps_ti_and_flips_one_line():
    movings = set()
    for hour in range(1, 7):                                                    # 上卦數 3，加時辰 1–6 → 動爻剛好走過 1–6
        c = E.cast_numbers(1, 1, 1, hour)
        movings.add(c.moving)
        assert sum(x != y for x, y in zip(c.ben.lines, c.bian.lines)) == 1
        assert (c.bian.upper if c.moving <= 3 else c.bian.lower) == c.ti        # 體卦不動
        assert c.yong == (c.lower if c.moving <= 3 else c.upper)
    assert movings == {1, 2, 3, 4, 5, 6}


def test_relation_table():
    kinds = {(a, b): E.relation_kind(a, b) for a in "木火土金水" for b in "木火土金水"}
    assert kinds[("火", "火")] == "bihe" and kinds[("火", "木")] == "shengti" and kinds[("火", "金")] == "tike"
    assert kinds[("火", "土")] == "tisheng" and kinds[("火", "水")] == "keti"
    assert sorted(list(kinds.values()).count(k) for k in E.RELATIONS) == [5, 5, 5, 5, 5]
    # 判語沿用主專案 wuxing_relation
    assert {k: v[2] for k, v in E.RELATIONS.items()} == {"bihe": "吉", "shengti": "吉", "tike": "小吉", "tisheng": "凶（耗洩）", "keti": "凶（受制）"}
    r = E.relation("兌", "用坤", "土", ben=True)
    assert (r["label"], r["text"], r["score"]) == ("用生體", "用坤土生體兌金", 1)


def test_needs_birth_hour():
    with pytest.raises(E.NeedsBirthHour):
        E.cast(BirthInput(birth_date="1990-06-15"))


# ---------------------------------------------------------------- ChartData、流派
def _mei(**kw):
    base = dict(name="小美", birth_date="1990-06-15", birth_time="14:30", gender="female", place="台北", longitude=121.5)
    return BirthInput(**{**base, **kw})


def test_chart_facts_are_traceable():
    c = cast("meihua", _mei(), today=TODAY)
    f = {x.id: x for x in c.facts}
    assert f["meihua.lunar"].value == "庚午年五月廿三 未時"
    assert f["meihua.sum.upper"].value == "35" and "年支午 7＋五月 5＋廿三 23＝35" in f["meihua.sum.upper"].note
    assert f["meihua.sum.lower"].note == "上卦數 35＋未時 8＝43"
    assert "35 ÷ 8 ＝ 4 餘 3" in f["meihua.upper"].note and "43 ÷ 6 ＝ 7 餘 1" in f["meihua.moving"].note
    assert f["meihua.ben"].value == "離為火（第 30 卦）" and f["meihua.hu"].value.startswith("澤風大過")
    assert f["meihua.bian"].value.startswith("火山旅") and f["meihua.tiyong"].value == "比和・吉"
    assert f["meihua.liunian"].value == "丙午年・比和・吉"
    assert all(x.how for x in c.facts), [x.id for x in c.facts if not x.how]
    assert c.school["settings"]["meihua"] == {"hour_source": "true_solar", "late_zi": "same_day"}


def test_hour_source_alternative_is_attached():
    c = cast("meihua", _mei(birth_date="2020-11-03", birth_time="14:55"), today=TODAY)
    ben = c.fact("meihua.ben")
    assert ben.value.startswith("雷風恆")
    assert {(a["switch"], a["value"]) for a in ben.alternatives} == {("meihua.hour_source", "震為雷（第 51 卦）")}
    assert "meihua.ben" in c.payload["school_dependent"]


def test_late_zi_override_and_school_schema():
    b = _mei(birth_date="2000-01-07", birth_time="23:30")
    assert cast("meihua", b, today=TODAY).payload["ben"]["name"] == "天澤履"
    c = cast("meihua", b, school=resolve(None, {"meihua": {"late_zi": "next_day"}}), today=TODAY)
    assert c.payload["ben"]["name"] == "澤火革" and c.school["settings"]["meihua"]["late_zi"] == "next_day"
    assert "晚子時" in " ".join(c.warnings)
    assert set(schema()["meihua"]) == {"hour_source", "late_zi"}
    assert "梅花時辰用真太陽時" in resolve().summary("meihua") and "梅花" not in resolve().summary("bazi")
    assert resolve("clock-time").meihua.hour_source == "clock"


# ---------------------------------------------------------------- 六段方向
def test_sections_and_directions():
    c = cast("meihua", _mei(), today=TODAY)
    dirs = directions(c)
    assert [d.key for d in dirs] == [k for k, _ in SECTIONS] and sections_for("meihua") == SECTIONS
    # 本卦比和（吉，兩票）＋互卦吉＋變卦凶＝+2 → 吉；事業看互卦（體剋兌、巽生體 → +2）；財運看變卦（體生艮，洩 → 凶）
    assert {d.key: d.direction for d in dirs} == {"overview": "吉", "personality": "平", "career": "吉",
                                                    "love": "吉", "wealth": "凶", "year": "吉"}
    c2 = cast("meihua", _mei(birth_date="2020-11-03", birth_time="14:55"), today=TODAY)
    # 本卦比和（+2）＋互卦兩金剋體（凶 −1）＋變卦乾金剋體（凶 −1）＝0 → 平
    assert {d.key: d.direction for d in directions(c2)} == {"overview": "平", "personality": "平", "career": "凶",
                                                             "love": "吉", "wealth": "凶", "year": "凶"}


# ---------------------------------------------------------------- 知識卡、離線解讀、查核
CARD_IDS = [f"bagua.{x}" for x in E.TRIGRAM_IDS.values()] + [f"tiyong.{k}" for k in E.RELATIONS] + ["guafa.tiyong", "guafa.hugua", "guafa.biangua"]


def test_cards_exist_with_sources():
    cards = load_cards()
    for cid in CARD_IDS:
        c = cards[cid]
        assert c.system == "meihua" and c.source and "出處" in c.sections, cid
    for name, tid in E.TRIGRAM_IDS.items():
        assert cards[f"bagua.{tid}"].keywords == [name]
        assert f"「{name}，" in cards[f"bagua.{tid}"].sections["出處"]         # 說卦傳的性情句，例「離，麗也」


def test_select_cards_follow_the_chart():
    ids = {c.id for c in select_cards(cast("meihua", _mei(), today=TODAY))}
    assert {"bagua.li", "bagua.dui", "bagua.xun", "bagua.gen", "tiyong.bihe", "tiyong.tike", "tiyong.shengti", "tiyong.tisheng",
            "guafa.tiyong", "guafa.hugua", "guafa.biangua"} <= ids
    assert "bagua.kan" not in ids and not any(i.startswith(("wuge.", "shishen.")) for i in ids)


@pytest.mark.parametrize("birth_date,birth_time", [("1990-06-15", "14:30"), ("2000-01-07", "23:30"), ("2023-04-10", "10:00"),
                                                   ("2020-11-03", "14:55"), ("2024-02-08", "10:00"), ("1984-02-05", "00:30")])
def test_offline_reading_passes_checks(birth_date, birth_time):
    r, chart = make_reading("meihua", _mei(birth_date=birth_date, birth_time=birth_time), today=TODAY)
    assert [s.title for s in r.sections] == [t for _, t in SECTIONS]
    assert all(s.evidence and s.cards for s in r.sections)
    assert r.checks["passed"], r.checks
    assert r.sections[0].direction == directions(chart)[0].direction


def _reading_with(chart, text):
    secs = [Section(key=k, title=t, text=text if k == "overview" else "略。", evidence=["meihua.ben"]) for k, t in SECTIONS]
    return Reading(system="meihua", system_zh="梅花易數", subject=chart.subject, persona="測", sections=secs, disclaimer="")


def test_chart_check_catches_wrong_claims():
    c = cast("meihua", _mei(), today=TODAY)
    good = "本卦離為火，互卦澤風大過，變卦火山旅。上卦數 35，下卦數 43，動在初爻。體卦離（火）、用卦離，離屬火。"
    assert chart_check(_reading_with(c, good), c)["ok"]
    for bad, rule in (("本卦是天澤履。", "卦名「天澤履」不在本盤"), ("互卦是火山旅，主過程有變。", "互卦是澤風大過，不是火山旅"),
                      ("動爻在第 4 爻。", "動爻是第 1 爻"), ("體卦是坎，代表自己。", "體卦是離，不是坎"),
                      ("離屬水，所以多思。", "離卦五行屬火，不是水"), ("上卦數 36。", "上卦數是 35"),
                      ("本卦體用是用剋體，壓力大。", "本卦體用是比和")):
        res = chart_check(_reading_with(c, bad), c)
        assert not res["ok"] and rule in res["issues"][0]["rule"], (bad, res["issues"])


def test_citation_check_knows_meihua_cards():
    c = cast("meihua", _mei(), today=TODAY)
    r = _reading_with(c, "略。")
    r.sections[0].cards = ["bagua.li", "tiyong.bihe", "guafa.hugua", "bagua.nonexistent"]
    assert [i["item"] for i in citation_check(r, c)["issues"]] == ["bagua.nonexistent"]


def test_consistency_is_stable():
    from fortune.reading.consistency import consistency_report
    rep = consistency_report("meihua", _mei(), runs=2, today=TODAY)
    assert rep["ok"] and all(s["direction_consistent"] for s in rep["sections"])


# ---------------------------------------------------------------- API、Telegram、CLI
@pytest.fixture
def client():
    from fortune.api import limits
    from fortune.api.main import app
    limits._state.update({"day": "", "per_ip": {}, "total": 0, "cost_usd": 0.0})
    return TestClient(app)


def test_api(client):
    from fortune.api import limits
    birth = {"name": "小美", "birth_date": "1990-06-15", "birth_time": "14:30", "gender": "female", "longitude": 121.5}
    r = client.post("/api/cast/all", json={"birth": birth}).json()
    assert r["meihua"]["payload"]["ben"]["name"] == "離為火" and r["meihua_error"] is None
    r = client.post("/api/cast/all", json={"birth": {**birth, "birth_time": None}}).json()
    assert r["meihua"] is None and "時辰" in r["meihua_error"] and r["bazi"]
    r = client.post("/api/cast", json={"system": "meihua", "birth": {**birth, "birth_time": None}})
    assert r.status_code == 422 and r.json()["error"] == "needs_birth_time" and r.json()["system"] == "meihua"
    before = limits._state["total"]
    r = client.post("/api/reading", json={"system": "meihua", "birth": {**birth, "birth_time": None}})
    assert r.status_code == 422 and r.json()["system"] == "meihua" and limits._state["total"] == before   # 沒時辰不扣次數
    r = client.post("/api/reading", json={"system": "meihua", "birth": birth})
    assert r.status_code == 200 and [s["title"] for s in r.json()["sections"]][-1] == "流年" and r.json()["checks"]["passed"]
    r = client.post("/api/cast", json={"system": "meihua", "birth": birth, "overrides": {"meihua": {"hour_source": "clock"}}})
    assert r.status_code == 200 and r.json()["school"]["settings"]["meihua"]["hour_source"] == "clock"
    r = client.post("/api/cast", json={"system": "meihua", "birth": birth, "overrides": {"meihua": {"late_zi": "bogus"}}})
    assert r.status_code == 400 and r.json()["error"] == "bad_school"
    assert "meihua" in client.get("/api/schools").json()["schema"]
    assert client.get("/api/cards/bagua.li").json()["system"] == "meihua"


def test_telegram_bot_meihua():
    from fortune.api import limits
    from fortune.bot import telegram as tg
    limits._state.update({"day": "", "per_ip": {}, "total": 0, "cost_usd": 0.0})
    assert "已記下" in tg.handle(98, "/birth 1990-06-15 女")
    assert "梅花易數需要出生時辰" in tg.handle(98, "/reading meihua")         # 沒時辰：提示、不扣次數
    assert limits._state["per_ip"].get("tg:98", 0) == 0
    assert "已記下" in tg.handle(98, "/birth 1990-06-15 14:30 女")
    out = tg.handle(98, "/chart")
    assert "梅花：本卦離為火、互卦澤風大過、變卦火山旅" in out and "體離用離・比和" in out
    out = tg.handle(98, "/reading meihua")
    assert "【總論" in out and "【流年" in out and "依據：meihua." in out
    tg.handle(98, "/forget")


def test_cli_meihua(capsys):
    from fortune.cli import main
    main(["meihua", "1990-06-15", "14:30", "女"])
    out = capsys.readouterr().out
    assert "[meihua.ben] 本卦：離為火（第 30 卦）" in out and "[meihua.sum.upper]" in out
    main(["meihua", "1990-06-15", "女"])
    assert "梅花易數需要出生時辰" in capsys.readouterr().out
