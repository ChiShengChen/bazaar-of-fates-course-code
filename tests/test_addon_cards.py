"""擴充包・知識卡（八字調候、月令格局；紫微格局）— 卡片格式、涵蓋範圍、挑卡、引用核對。全部離線（LLM_BACKEND=mock）。

紫微格局來自 x-iztro（可選加值層）。測試不依賴 x-iztro 是否裝得起來：需要格局時，把 fortune.ziwei.luck.iztro_enrich
換成固定回傳值（小美的格局取自 web/mock-data.js 記錄的 x-iztro 實際輸出）。
"""

import re
from datetime import date
from types import SimpleNamespace

import pytest

from fortune.bazi import strength as S
from fortune.bazi.engine import BRANCHES, STEMS
from fortune.birth import BirthInput
from fortune.chart import cast
from fortune.config import get_settings
from fortune.knowledge.store import load_cards, select_cards
from fortune.reading.checks import citation_check, run_checks
from fortune.reading.report import Reading, Section, make_reading
from fortune.reading.sections import SECTIONS
from fortune.school import resolve

TODAY = date(2026, 10, 8)
ADDON = ("tiaohou.", "geju.", "zwgeju.")
TYPE_OF = {"tiaohou": "調候", "geju": "月令格局", "zwgeju": "紫微格局"}

# x-iztro 0.6.1：PatternKey（enums.py 的枚舉順序）→ 排盤語言 zh-TW 時 PatternHit.name 回傳的格局名
XIZTRO_PATTERNS = {
    "jun_chen_qing_hui": "君臣慶會", "zi_fu_tong_gong": "紫府同宮", "jin_yu_fu_jia": "金輿扶駕", "zi_fu_jia_ming": "紫府夾命",
    "ji_xiang_li_ming": "極向離明", "ji_ju_mao_you": "極居卯酉", "ji_yue_tong_liang": "機月同梁", "shan_yin_chao_gang": "善蔭朝綱",
    "ji_ju_tong_lin": "機巨同臨", "ji_ju_ju_mao": "機巨居卯", "ri_yue_tong_gong": "日月同宮", "ju_ri_tong_gong": "巨日同宮",
    "ri_zhao_lei_men": "日照雷門", "ri_yue_bing_ming": "日月並明", "ri_yue_fan_bei": "日月反背", "ri_yue_zhao_bi": "日月照璧",
    "jin_can_guang_hui": "金燦光輝", "ri_yue_cang_hui": "日月藏輝", "dan_chi_gui_chi": "丹墀桂墀", "ri_yue_jia_ming": "日月夾命",
    "ri_yue_jia_cai": "日月夾財", "yue_lang_tian_men": "月朗天門", "yue_sheng_cang_hai": "月生滄海", "ming_zhu_chu_hai": "明珠出海",
    "wu_tan_tong_xing": "武貪同行", "ling_chang_tuo_wu": "鈴昌陀武", "xing_qiu_jia_yin": "刑囚夾印", "sheng_bu_feng_shi": "生不逢時",
    "xiong_su_chao_yuan": "雄宿朝元", "fu_xiang_chao_yuan": "府相朝垣", "huo_tan": "火貪", "ling_tan": "鈴貪",
    "shi_zhong_yin_yu": "石中隱玉", "liang_ma_piao_dang": "梁馬飄蕩", "yang_liang_chang_lu": "陽梁昌祿", "sha_po_lang": "殺破狼",
    "qi_sha_chao_dou": "七殺朝斗", "lu_shuai_ma_kun": "祿衰馬困", "ying_xing_ru_miao": "英星入廟", "zhong_shui_chao_dong": "眾水朝東",
    "san_qi_jia_hui": "三奇加會", "lu_ma_jiao_chi": "祿馬交馳", "lu_he_yuan_yang": "祿合鴛鴦", "ming_lu_an_lu": "明祿暗祿",
    "lu_ma_pei_yin": "祿馬佩印", "liang_chong_hua_gai": "兩重華蓋", "feng_yun_ji_hui": "風雲際會", "yang_tuo_jia_ming": "羊陀夾命",
    "ma_tou_dai_jian": "馬頭帶箭", "zuo_you_tong_gong": "左右同宮", "zuo_you_jia_ming": "左右夾命", "fu_bi_gong_zhu": "輔弼拱主",
    "kui_yue_jia_ming": "魁鉞夾命", "zuo_gui_xiang_gui": "坐貴向貴", "jie_kong_jia_ming": "劫空夾命", "lu_feng_liang_sha": "祿逢兩殺",
    "wen_gui_wen_hua": "文貴文華", "wen_xing_chao_ming": "文星朝命", "chang_qu_jia_ming": "昌曲夾命", "wen_xing_an_gong": "文星暗拱",
    "quan_lu_sheng_feng": "權祿生逢", "ke_ming_an_lu": "科明暗祿", "ke_quan_lu_jia": "科權祿夾", "jia_di_deng_yong": "甲第登庸",
}

# 小美（1990-06-15 14:30 女 台北）的 x-iztro 格局，web/mock-data.js 的 ENRICH 記錄
MEI_PATTERNS = [
    {"name": "祿馬交馳", "palace": "子女", "broken": False, "stars": ["祿存", "天馬"]},
    {"name": "文星朝命", "palace": "命宮", "broken": True, "stars": ["文昌", "文曲"]},
    {"name": "文星暗拱", "palace": "命宮", "broken": False, "stars": ["文昌", "文曲"]},
]


def _addon_cards():
    return {k: c for k, c in load_cards().items() if k.startswith(ADDON)}


def _fake_enrich(monkeypatch, patterns):
    import fortune.ziwei.luck as L
    monkeypatch.setattr(L, "iztro_enrich", lambda *a, **k: None if patterns is None else
                        {"palaces": {}, "patterns": [dict(p) for p in patterns], "source": "x-iztro（MIT，iztro 的 Rust 移植）"})


# ---------------------------------------------------------------- 卡片格式
def test_addon_card_format_and_sources():
    cards = _addon_cards()
    assert len(cards) == 37                                       # 調候 3＋月令格局 11＋紫微格局 23
    cards_dir = get_settings().cards_dir
    for cid, c in cards.items():
        prefix = cid.split(".")[0]
        assert re.fullmatch(r"[a-z0-9.]+", cid) and (cards_dir / f"{cid}.md").exists(), cid   # 檔名＝id
        assert c.type == TYPE_OF[prefix] and c.system == ("ziwei" if prefix == "zwgeju" else "bazi"), cid
        assert c.name and c.keywords and all(c.keywords) and c.source, cid     # 六個欄位都有值
        assert list(c.sections) == ["意義", "正面", "負面", "常見組合", "出處"] and all(c.sections.values()), cid
        ref = c.sections["出處"]
        if prefix == "tiaohou":
            assert "《窮通寶鑑》" in ref and "課程編寫" in ref
        elif prefix == "geju":
            assert "《子平真詮》" in ref and "課程編寫" in ref
        else:
            assert "x-iztro" in ref and "iztro-docs" in ref and "課程編寫" in ref
            if "《紫微斗數全書》" in c.body:                          # 書名只來自 x-iztro 知識包的註記，要標明沒核對原書
                assert "課程未逐字核對原書" in ref, cid
        assert "【" + cid + "】" in c.brief()


def test_bazi_pattern_and_tiaohou_values_all_have_cards():
    """從程式列舉：十天干 × 十二月令跑 strength.analyze，每個 bazi.pattern 值、每種調候都要有卡。"""
    pats, notes = set(), set()
    for dm in STEMS:
        for mb in BRANCHES:
            pil = {"year": SimpleNamespace(stem="甲", branch="子"), "month": SimpleNamespace(stem="丙", branch=mb),
                   "day": SimpleNamespace(stem=dm, branch="寅"), "hour": SimpleNamespace(stem="戊", branch="辰")}
            r = S.analyze(pil)
            pats.add(r["pattern"])
            notes.add(r["tiaohou_note"])
    assert pats == {"正官格", "七殺格", "正財格", "偏財格", "正印格", "偏印格", "食神格", "傷官格", "建祿格", "羊刃格", "月劫格"}
    assert len(notes) == 3
    cards = _addon_cards().values()
    for p in pats:
        assert [c.id for c in cards if c.id.startswith("geju.") and p in c.keywords] != [], p
    for n in notes:
        assert len([c.id for c in cards if c.id.startswith("tiaohou.") and any(k in n for k in c.keywords)]) == 1, n


def test_zwgeju_cards_use_xiztro_names():
    by_id = {"zwgeju." + k.replace("_", ""): v for k, v in XIZTRO_PATTERNS.items()}
    zw = {k: c for k, c in _addon_cards().items() if k.startswith("zwgeju.")}
    for cid, c in zw.items():
        assert cid in by_id, cid                                  # id = zwgeju. + x-iztro PatternKey 去底線
        assert c.name == by_id[cid] and c.keywords == [by_id[cid]], cid   # keyword = x-iztro 回傳的 zh-TW 格局名
    assert {p["name"] for p in MEI_PATTERNS} <= {c.name for c in zw.values()}
    try:                                                          # 裝得起 x-iztro 時，順便核對枚舉沒變
        from x_iztro import PatternKey
    except Exception:  # noqa: BLE001 — 沒裝，或 DLL 被系統擋下
        return
    assert [str(k) for k in PatternKey] == list(XIZTRO_PATTERNS)


# ---------------------------------------------------------------- 挑卡：八字
@pytest.mark.parametrize("d,t,g", [("1990-06-15", "14:30", "female"), ("1984-12-20", "10:00", "male"), ("1988-11-02", "08:10", "male"),
                                   ("1995-04-10", "10:00", "female"), ("2001-02-20", "06:00", "male"), ("1979-08-25", "22:00", "female")])
def test_bazi_selects_pattern_and_tiaohou_cards(d, t, g):
    c = cast("bazi", BirthInput(birth_date=d, birth_time=t, gender=g, longitude=121.5), today=TODAY, with_alternatives=False)
    pat, tia = c.fact("bazi.pattern"), c.fact("bazi.tiaohou")
    cards = _addon_cards().values()
    want = {next(x.id for x in cards if x.id.startswith("geju.") and pat.value in x.keywords),
            next(x.id for x in cards if x.id.startswith("tiaohou.") and any(k in tia.note for k in x.keywords))}
    picked = [x.id for x in select_cards(c)]
    assert set(picked[:2]) == want, (pat.value, tia.note, picked)     # 擴充包的卡排最前面
    assert not [x for x in picked if x.startswith("zwgeju.")]


def test_bazi_offline_reading_cites_pattern_and_tiaohou(mei):
    r, chart = make_reading("bazi", mei, today=TODAY)
    ov = r.sections[0]
    assert {"bazi.pattern", "bazi.tiaohou"} <= set(ov.evidence)
    assert {"geju.qisha", "tiaohou.shui"} <= set(ov.cards)          # 小美：七殺格、夏月調候喜水
    assert "七殺格" in ov.text and "調候喜水" in ov.text
    assert r.checks["passed"], r.checks


# ---------------------------------------------------------------- 紫微：x-iztro 格局 → 事實 → 卡
def test_ziwei_geju_facts_from_xiztro(monkeypatch, mei):
    _fake_enrich(monkeypatch, MEI_PATTERNS)
    c = cast("ziwei", mei, today=TODAY)
    f = c.fact("ziwei.geju.祿馬交馳")
    assert f.group == "格局" and f.value == "祿馬交馳（子女宮）" and "祿存、天馬" in f.note and "x-iztro" in f.how
    assert c.fact("ziwei.geju.文星朝命").value == "文星朝命（命宮，破格）" and "破格" in c.fact("ziwei.geju.文星朝命").note
    assert c.fact("ziwei.geju.文星暗拱").value == "文星暗拱（命宮）"
    assert "[ziwei.geju.祿馬交馳] 格局（x-iztro）：祿馬交馳（子女宮）" in c.facts_text()


def test_ziwei_no_geju_facts_without_xiztro_or_with_other_school(monkeypatch, mei):
    _fake_enrich(monkeypatch, None)                               # 沒裝 x-iztro（或 DLL 被擋）
    assert not [f for f in cast("ziwei", mei, today=TODAY).facts if f.id.startswith("ziwei.geju.")]
    _fake_enrich(monkeypatch, MEI_PATTERNS)                       # 四化變體與 x-iztro 預設不同 → 不列，免得對不上
    other = resolve(overrides={"ziwei": {"sihua_variant": "tianfu_ke"}})
    assert not [f for f in cast("ziwei", mei, today=TODAY, school=other).facts if f.id.startswith("ziwei.geju.")]


def test_ziwei_selects_geju_cards_without_squeezing_others(monkeypatch, mei):
    _fake_enrich(monkeypatch, None)
    before = [x.id for x in select_cards(cast("ziwei", mei, today=TODAY, with_alternatives=False))]
    _fake_enrich(monkeypatch, MEI_PATTERNS)
    after = [x.id for x in select_cards(cast("ziwei", mei, today=TODAY, with_alternatives=False))]
    assert set(after[:3]) == {"zwgeju.lumajiaochi", "zwgeju.wenxingchaoming", "zwgeju.wenxingangong"}
    assert after[3:] == before                                    # 擴充包另加名額，原本 30 張一張不少
    assert "gong.laiyin" in after


def test_ziwei_offline_reading_cites_geju_and_passes_checks(monkeypatch, mei):
    _fake_enrich(monkeypatch, MEI_PATTERNS)
    r, chart = make_reading("ziwei", mei, today=TODAY)
    ov = r.sections[0]
    assert {"ziwei.geju.祿馬交馳", "ziwei.geju.文星朝命", "ziwei.geju.文星暗拱"} <= set(ov.evidence)
    assert {"zwgeju.lumajiaochi", "zwgeju.wenxingchaoming", "zwgeju.wenxingangong"} <= set(ov.cards)
    assert "文星朝命（破格）" in ov.text
    assert r.checks["passed"], r.checks                           # 3/3


def test_ziwei_pattern_without_card_still_reads_cleanly(monkeypatch, mei):
    _fake_enrich(monkeypatch, [{"name": "君臣慶會", "palace": "命宮", "broken": False, "stars": ["紫微", "左輔", "右弼"]}])
    r, chart = make_reading("ziwei", mei, today=TODAY)
    assert "ziwei.geju.君臣慶會" in r.sections[0].evidence and not [c for c in r.sections[0].cards if c.startswith("zwgeju.")]
    assert r.checks["passed"], r.checks


# ---------------------------------------------------------------- 引用核對
def _reading(chart, evidence, cards):
    secs = [Section(key=k, title=t, text="略。", evidence=list(evidence), cards=list(cards)) for k, t in SECTIONS]
    return Reading(system=chart.system, system_zh=chart.system_zh, subject=chart.subject, persona="測", sections=secs, disclaimer="")


def test_citation_check_validates_addon_cards(monkeypatch, mei):
    bz = cast("bazi", mei, today=TODAY, with_alternatives=False)
    assert citation_check(_reading(bz, ["bazi.pattern", "bazi.tiaohou"], ["geju.qisha", "tiaohou.shui"]), bz)["ok"]
    bad = citation_check(_reading(bz, ["bazi.pattern"], ["geju.qishage"]), bz)
    assert not bad["ok"] and bad["issues"][0]["rule"] == "引用的知識卡不存在"

    _fake_enrich(monkeypatch, MEI_PATTERNS)
    zw = cast("ziwei", mei, today=TODAY, with_alternatives=False)
    assert citation_check(_reading(zw, ["ziwei.geju.祿馬交馳"], ["zwgeju.lumajiaochi"]), zw)["ok"]
    res = citation_check(_reading(zw, ["ziwei.geju.祿馬交馳"], ["zwgeju.junchenqinghui"]), zw)   # 君臣慶會還沒寫卡
    assert not res["ok"] and {i["item"] for i in res["issues"]} == {"zwgeju.junchenqinghui"}
    _fake_enrich(monkeypatch, None)
    plain = cast("ziwei", mei, today=TODAY, with_alternatives=False)    # 沒有 x-iztro 就沒有這條事實，引用會被抓
    res = citation_check(_reading(plain, ["ziwei.geju.祿馬交馳"], ["zwgeju.lumajiaochi"]), plain)
    assert not res["ok"] and res["issues"][0]["rule"] == "引用的事實 id 不存在"
    assert run_checks(_reading(zw, ["ziwei.geju.祿馬交馳"], ["zwgeju.lumajiaochi"]), zw)["citation_check"]["ok"]
