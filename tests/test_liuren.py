"""大六壬（12-7）：起課規則、全空間自洽、月將與流派、事實、六段方向、離線解讀與查核、API、Telegram、CLI。
標準命例（九宗門各一例、夏至交界、兩個流派開關）在 cases/standard_cases.yaml；逐課對 kinliuren 在 test_liuren_fullspace.py。"""

import hashlib

import pytest
from fastapi.testclient import TestClient

from fortune.birth import BirthInput
from fortune.chart import cast
from fortune.liuren import engine as L
from fortune.reading.checks import chart_check, citation_check
from fortune.reading.report import Reading, Section, make_reading
from fortune.reading.sections import directions, sections_for
from fortune.school import resolve

S, B = L.STEMS, L.BRANCHES


def _ke(day_gz: str, hb: str, yj: str, table: str = "niuyang") -> L.Ke:
    return L.cast_ke(S.index(day_gz[0]), B.index(day_gz[1]), B.index(hb), B.index(yj), table)


def _mei(**kw):
    return BirthInput(name="小美", birth_date="1990-06-15", birth_time="14:30", gender="female", place="台北", longitude=121.5, **kw)


# ---------------------------------------------------------------- 起課規則（主專案 tests/test_accuracy.py 的六壬題，照搬）
def test_duplicate_courses_do_not_fake_a_sheihai():
    k = _ke("甲子", "子", "寅")                  # 一課、四課都是寅上辰：同一個賊只算一次 → 重審，不是涉害
    assert k.kind.startswith("重審") and k.transmissions == ["辰", "午", "申"]
    assert any("只算一次" in s for s in k.steps)


def test_fuyin_mutual_xing_returns_to_the_first():
    k = _ke("丁卯", "子", "子")                  # 伏吟無剋、陰日自信：卯 → 卯刑子 → 子刑卯（回初傳）
    assert k.kind.startswith("伏吟") and k.transmissions == ["卯", "子", "卯"]


def test_fuyin_self_xing_middle_takes_the_other():
    k = _ke("壬子", "午", "午")                  # 陽日干上神亥自刑 → 中傳取支上神子，末傳子之刑卯
    assert k.transmissions == ["亥", "子", "卯"] and "初傳自刑，中傳取支上神" in k.notes


def test_yaoke_precedes_bieze():
    k = _ke("丙寅", "子", "酉")                  # 三課不備但亥（上神）剋丙 → 遙克（蒿矢），不是別責
    assert k.kind.startswith("遙克") and k.transmissions[0] == "亥"


def test_generals_order_and_tables():
    k = _ke("辛亥", "未", "申")                  # 小美：辛日晝貴午，午臨巳逆布
    assert k.generals[B.index("午")] == "貴人" and k.generals[B.index("巳")] == "螣蛇" and not k.forward
    k2 = _ke("辛亥", "未", "申", "yangniu")      # 另一表：辛日晝貴寅，寅臨丑順布
    assert k2.generals[B.index("寅")] == "貴人" and k2.generals[B.index("卯")] == "螣蛇" and k2.forward
    assert k.transmissions == k2.transmissions   # 貴人表只換天將，不動三傳


# ---------------------------------------------------------------- 全空間自洽（8640 課，不用 kinliuren）
def test_fullspace_self_check():
    from fortune.tools.liuren_fullspace import self_check
    r = self_check()
    assert r["ok"] and r["classes"] == 720 and r["unstable_classes"] == 0
    assert r["families"] == {"重審課": 2616, "元首課": 1428, "知一課": 972, "涉害課": 912, "遙克課": 864, "伏吟課": 720,
                             "返吟課": 720, "昴星課": 192, "別責課": 108, "八專課": 108}
    assert r["shehai_ties"] == {"取孟上神": 96, "取仲上神": 12}          # 綴瑕在全空間一次都沒用到


def test_fullspace_fingerprint_matches_main_project():
    """720 種課的課體、附註、三傳的指紋。移植時逐課比過主專案 liuren_ext.cast（8640 課 0 差異）後記下來；規則一改就會變。"""
    rows = []
    for g in range(60):
        for sh in range(12):
            k = L.cast_ke(g % 10, g % 12, 0, sh)
            rows.append(f"{g}|{sh}|{k.kind}|{'/'.join(k.notes)}|{''.join(k.transmissions)}")
    assert hashlib.sha256("\n".join(rows).encode()).hexdigest() == "d3323ddbcd61990a4b2c0f29e5e7d00f1246111c80e7273102e9fb8abd2d6cdf"


# ---------------------------------------------------------------- 月將、占時、流派
def test_yuejiang_by_zhongqi_and_jie():
    lc = L.cast(_mei())
    assert lc.yuejiang["term"] == "小滿" and lc.yuejiang["next_term"] == "夏至" and B[lc.ke.yj] == "申"
    lc2 = L.cast(_mei(), school=resolve(None, {"liuren": {"yuejiang": "jie"}}))
    assert lc2.yuejiang["term"] == "芒種" and B[lc2.ke.yj] == "未" and lc2.ke.family == "伏吟課"


def test_zhongqi_boundary_warns():
    b = BirthInput(birth_date="2026-06-21", birth_time="16:10", longitude=121.5)
    c = cast("liuren", b, with_alternatives=False)
    assert any("夏至" in w and "分鐘" in w for w in c.warnings)


def test_needs_hour():
    with pytest.raises(L.NeedsHour):
        cast("liuren", BirthInput(birth_date="1990-06-15", gender="female"))


# ---------------------------------------------------------------- 事實與流派標註
def test_facts_ids_and_alternatives():
    c = cast("liuren", _mei())
    f = {x.id: x for x in c.facts}
    for fid in ("liuren.moment", "liuren.day", "liuren.yuejiang", "liuren.occupy", "liuren.plate", "liuren.kind", "liuren.guiren",
                "liuren.chuan.chu", "liuren.chuan.zhong", "liuren.chuan.mo", *(f"liuren.ke.{i}" for i in range(1, 5)),
                *(f"liuren.jiang.{g}" for g in L.GENERAL_IDS)):
        assert fid in f and f[fid].how, fid
    assert f["liuren.yuejiang"].value == "申（傳送）" and f["liuren.kind"].value == "元首課（上克下）"
    assert "九宗門第1門「賊克」" in f["liuren.kind"].note and "第四課" in f["liuren.kind"].note
    assert f["liuren.chuan.chu"].value == "丑（青龍）" and "父母" in f["liuren.chuan.chu"].note
    switches = {a["switch"] for a in f["liuren.yuejiang"].alternatives}
    assert "liuren.yuejiang" in switches and any(a["value"].startswith("未") for a in f["liuren.yuejiang"].alternatives)
    assert {a["switch"] for a in f["liuren.guiren"].alternatives} == {"liuren.guiren"}
    assert c.school["settings"]["liuren"] == {"yuejiang": "zhongqi", "guiren": "niuyang"}


# ---------------------------------------------------------------- 六段與方向
def test_sections_and_directions():
    c = cast("liuren", _mei())
    assert [t for _, t in sections_for("liuren")] == ["總論", "課體", "人我", "發端", "經過", "結果"]
    d = {x.key: x for x in directions(c)}
    assert {k: x.direction for k, x in d.items()} == {"overview": "吉", "personality": "平", "career": "平",
                                                      "love": "吉", "wealth": "平", "year": "吉"}
    assert "+4" in d["overview"].reason and "勾陳−1" in d["wealth"].reason
    c2 = cast("liuren", _mei(), school=resolve(None, {"liuren": {"guiren": "yangniu"}}))
    d2 = {x.key: x.direction for x in directions(c2)}
    assert d2["love"] == "吉" and d2["wealth"] == "吉" and d2["year"] == "平"     # 換貴人表：寅乘貴人、卯乘螣蛇，方向跟著變


def test_offline_reading_passes_checks():
    r, _chart = make_reading("liuren", _mei())
    assert [s.title for s in r.sections] == ["總論", "課體", "人我", "發端", "經過", "結果"]
    assert all(s.evidence and s.cards for s in r.sections)
    assert r.checks["passed"], r.checks


def _reading_with(chart, text):
    secs = [Section(key=k, title=t, text=text if k == "overview" else "略。", evidence=["liuren.kind"]) for k, t in sections_for("liuren")]
    return Reading(system="liuren", system_zh="大六壬", subject=chart.subject, persona="測", sections=secs, disclaimer="")


def test_chart_check_catches_wrong_claims():
    c = cast("liuren", _mei())
    good = "辛亥日申將加未時，本課是元首課，三傳丑寅卯；初傳丑土乘青龍，干上神亥，貴人臨巳。"
    assert chart_check(_reading_with(c, good), c)["ok"]
    for bad, rule in (("初傳是子，事情從水起。", "初傳是丑"), ("三傳丑寅辰。", "三傳是丑寅卯"), ("月將是午。", "月將是申"),
                      ("本課是重審課。", "課體是元首課"), ("初傳丑乘白虎。", "丑乘青龍"), ("貴人臨午。", "貴人臨地盤巳"),
                      ("干上神子。", "干上神是亥"), ("壬子日起課。", "日干支是辛亥")):
        res = chart_check(_reading_with(c, bad), c)
        assert not res["ok"] and rule in res["issues"][0]["rule"], (bad, res)


def test_citation_check_knows_liuren_cards():
    c = cast("liuren", _mei())
    r = _reading_with(c, "略。")
    r.sections[0].cards = ["kemen.zeike", "tianjiang.qinglong", "liuqin.fumu", "kemen.nonexistent"]
    assert [i["item"] for i in citation_check(r, c)["issues"]] == ["kemen.nonexistent"]


# ---------------------------------------------------------------- API、Telegram、CLI
@pytest.fixture
def client():
    from fortune.api import limits
    from fortune.api.main import app
    limits._state.update({"day": "", "per_ip": {}, "total": 0, "cost_usd": 0.0})
    return TestClient(app)


def test_api(client):
    birth = {"name": "小美", "birth_date": "1990-06-15", "birth_time": "14:30", "gender": "female", "longitude": 121.5}
    r = client.post("/api/cast/all", json={"birth": birth}).json()
    assert r["liuren"]["payload"]["kind"] == "元首課（上克下）" and r["liuren_error"] is None
    r = client.post("/api/cast/all", json={"birth": {**birth, "birth_time": None}}).json()
    assert r["liuren"] is None and "時辰" in r["liuren_error"]
    r = client.post("/api/cast", json={"system": "liuren", "birth": {**birth, "birth_time": None}})
    assert r.status_code == 422 and r.json()["error"] == "liuren_needs_time"
    r = client.post("/api/reading", json={"system": "liuren", "birth": {**birth, "birth_time": None}})
    assert r.status_code == 422 and r.json()["error"] == "liuren_needs_time"
    from fortune.api import limits
    assert limits._state["total"] == 0                                       # 擋在扣用量之前
    r = client.post("/api/reading", json={"system": "liuren", "birth": birth, "overrides": {"liuren": {"yuejiang": "jie"}}})
    assert r.status_code == 200 and [s["title"] for s in r.json()["sections"]][-1] == "結果" and r.json()["checks"]["passed"]
    assert "liuren" in client.get("/api/schools").json()["schema"]


def test_telegram_bot_liuren():
    from fortune.api import limits
    from fortune.bot import telegram as tg
    limits._state.update({"day": "", "per_ip": {}, "total": 0, "cost_usd": 0.0})
    assert "已記下" in tg.handle(98, "/birth 1990-06-15 女")
    assert "時辰起課" in tg.handle(98, "/reading liuren")                    # 沒時間：提示、不扣次數
    assert limits._state["per_ip"].get("tg:98", 0) == 0
    assert "已記下" in tg.handle(98, "/birth 1990-06-15 14:30 女")
    assert "六壬：辛亥日 申將加未時，元首課（上克下），三傳丑寅卯" in tg.handle(98, "/chart")
    out = tg.handle(98, "/reading liuren")
    assert "【發端・吉】" in out and "【結果・吉】" in out and "3/3" in out
    tg.handle(98, "/forget")


def test_compare_schools_liuren(capsys):
    from fortune.tools.compare_schools import main
    assert main(["1990-06-15", "14:30", "女", "--system", "liuren", "--schools", "default", "liuren-jie"]) == 0
    out = capsys.readouterr().out
    assert "| 課體（liuren.kind） | 元首課（上克下） | 伏吟課 |" in out and "| 月將（liuren.yuejiang） | 申（傳送） | 未（小吉） |" in out


def test_cli(capsys):
    from fortune.cli import main
    main(["liuren", "1990-06-15", "14:30", "女"])
    out = capsys.readouterr().out
    assert "[liuren.kind] 課體：元首課（上克下）" in out and "[liuren.chuan.chu] 初傳（發端）：丑（青龍）" in out
    main(["liuren", "1990-06-15", "女"])
    assert "大六壬：" in capsys.readouterr().out
