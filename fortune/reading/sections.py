"""六段固定段落（5-3）與「結論方向」規則（6-5）。

方向（吉／平／凶）由程式依規則先判定，AI 只負責措辭。這是「同一張盤問三次，
結論方向不能變」的來源：措辭可以不同，方向由這裡決定。
"""

from __future__ import annotations

from dataclasses import dataclass

from fortune.chart import ChartData

SECTIONS = [
    ("overview", "總論"), ("personality", "性格"), ("career", "事業"),
    ("love", "感情"), ("wealth", "財運"), ("year", "流年"),
]
SECTION_TITLES = dict(SECTIONS)
# 姓名不隨年份變，第六段改看姓名五行與八字喜用的配合；段落 key 不變，畫面、查核、一致性照常運作
SECTIONS_BY_SYSTEM = {"xingming": [(k, "八字配合" if k == "year" else t) for k, t in SECTIONS]}
# 西洋占星只排本命盤（行運不在 12-6），第六段改看全盤相位的結構；段落 key 不變
SECTIONS_BY_SYSTEM["astrology"] = [(k, "相位總覽" if k == "year" else t) for k, t in SECTIONS]
# 小六壬是占事、不是本命：第二段不論性格，改看月上→日上→時上的三宮走勢；第六段不推流年（一課只管眼前這件事），改看時機宜忌
SECTIONS_BY_SYSTEM["xiaoliuren"] = [(k, {"personality": "三宮走勢", "year": "時機宜忌"}.get(k, t)) for k, t in SECTIONS]
# 大六壬是占事：六段照起課的順序讀「這件事」——總論、課體（事情的型態）、人我（干上／支上）、初傳發端、中傳經過、末傳結果。
# key 不變（畫面、查核、一致性照常運作），只換標題
SECTIONS_BY_SYSTEM["liuren"] = [("overview", "總論"), ("personality", "課體"), ("career", "人我"),
                                ("love", "發端"), ("wealth", "經過"), ("year", "結果")]


def sections_for(system: str) -> list[tuple[str, str]]:
    return SECTIONS_BY_SYSTEM.get(system, SECTIONS)


@dataclass
class Direction:
    key: str
    direction: str          # 吉 | 平 | 凶
    reason: str             # 規則說明（給畫面與 AI）
    evidence: list[str]     # 判定用到的事實 id


def _d(score: int) -> str:
    return "吉" if score >= 1 else ("凶" if score <= -1 else "平")


# ---------------------------------------------------------------- 八字
_OFFICER = {"正官", "七殺"}
_WEALTH = {"正財", "偏財"}
_SEAL = {"正印", "偏印"}
_OUTPUT = {"食神", "傷官"}


def _bazi_directions(c: ChartData) -> list[Direction]:
    f = {x.id: x for x in c.facts}
    fav_list = [x for x in (f["bazi.favourable"].value if "bazi.favourable" in f else "").split("、") if x]   # 照事實的順序顯示
    fav = set(fav_list)
    present = set((f["bazi.gods.present"].value if "bazi.gods.present" in f else "").split("、"))
    out: list[Direction] = []

    # 總論：目前大運天干／地支十神是否屬喜用
    cur = f.get("bazi.dayun.current")
    score, why = 0, []
    if cur and "尚未起運" in cur.value:
        out.append(Direction("overview", "平", "尚未起運，總論以日主與旺衰描述為主：" + cur.value, ["bazi.dayun.current", "bazi.day_master", "bazi.strength"]))
    elif cur and "資料不足" not in cur.value:
        from fortune.bazi.engine import BRANCH_ELEM, BRANCHES, STEM_ELEM, STEMS
        se, be = STEM_ELEM[STEMS.index(cur.value[0])], BRANCH_ELEM[BRANCHES.index(cur.value[1])]
        score = (1 if se in fav else -1) + (1 if be in fav else -1)
        why.append(f"目前大運{cur.value}五行{se}{be}，喜用為{'、'.join(fav_list)}")
        out.append(Direction("overview", _d(score), "；".join(why), ["bazi.dayun.current", "bazi.favourable", "bazi.strength"]))
    else:
        out.append(Direction("overview", "平", "大運資料不足，總論以日主與旺衰描述為主", ["bazi.day_master", "bazi.strength"]))

    out.append(Direction("personality", "平", "性格段為描述，不判吉凶", ["bazi.day_master", "bazi.gods.present"]))

    # 事業：官殺或印有無、與喜用
    s = 0
    if present & _OFFICER:
        s += 1
    if present & _SEAL:
        s += 1
    if not (present & _OFFICER) and not (present & _SEAL):
        s -= 1
    if "傷官" in present and "正官" in present:
        s -= 1
    out.append(Direction("career", _d(s - 1 if s >= 2 else s), "依官殺、印星是否在命中出現，及傷官見官與否",
                         ["bazi.gods.present", "bazi.gods.absent"]))

    # 感情：男看財、女看官（通論）；缺則平
    g = (c.birth.get("gender") or "")
    star = _WEALTH if g == "male" else (_OFFICER if g == "female" else _WEALTH | _OFFICER)
    s = 1 if present & star else -1
    if "正官" in present and "七殺" in present and g == "female":
        s -= 1
    if "正財" in present and "偏財" in present and g == "male":
        s -= 1
    out.append(Direction("love", _d(s), "通論：男命看財星、女命看官星是否出現、是否混雜（流派差異大，僅示範）",
                         ["bazi.gods.present", "bazi.day_master"]))

    # 財運：財星 + 食傷生財 + 今年流年
    s = (1 if present & _WEALTH else -1) + (1 if present & _OUTPUT else 0)
    out.append(Direction("wealth", _d(min(s, 1)), "依財星與食傷是否出現", ["bazi.gods.present", "bazi.favourable"]))

    # 流年：今年流年五行對喜用
    ln = next((x for x in c.facts if x.id.startswith("bazi.liunian.") and "今年" in x.note), None)
    if ln:
        d = "吉" if "喜用到位" in ln.note else ("平" if "部分喜用" in ln.note else "凶")
        out.append(Direction("year", d, "今年流年五行對喜用神：" + ln.note.split("：")[-1].replace("・今年", ""), [ln.id, "bazi.favourable"]))
    else:
        out.append(Direction("year", "平", "無流年資料", []))
    return out


# ---------------------------------------------------------------- 紫微
def _palace_score(p: dict) -> tuple[int, str]:
    s = len(p["lucky"]) - len(p["unlucky"])
    for star, h in p["hua"].items():
        s += -1 if h == "化忌" else 1
    if "祿存" in p["other"]:
        s += 1
    why = f"吉星{len(p['lucky'])}、煞星{len(p['unlucky'])}、四化{'、'.join(p['hua'].values()) or '無'}"
    return s, why


def _ziwei_directions(c: ChartData) -> list[Direction]:
    pal = {p["name"]: p for p in c.payload["palaces"]}
    out: list[Direction] = []
    for key, name in (("overview", "命宮"), ("career", "官祿宮"), ("love", "夫妻宮"), ("wealth", "財帛宮")):
        s, why = _palace_score(pal[name])
        out.append(Direction(key, _d(s), f"{name}：{why}（規則：吉星+1、煞星-1、祿權科+1、忌-1）", [f"ziwei.palace.{name}"]))
    out.insert(1, Direction("personality", "平", "性格段為描述，不判吉凶", ["ziwei.palace.命宮", "ziwei.soul_star"]))
    ln = next((x for x in c.facts if x.id.startswith("ziwei.liunian.") and "今年" in x.note), None)
    if ln:
        branch = ln.value.split("（")[1][0]
        p = next(p for p in c.payload["palaces"] if p["branch"] == branch)
        s, why = _palace_score(p)
        # 流年化忌落在流年命宮再 -1
        ji = ln.note.split("化忌")[0].split("、")[-1] if "化忌" in ln.note else ""
        if ji and ji in p["major"] + p["lucky"]:
            s -= 1
            why += f"、流年{ji}化忌入流年命宮"
        out.append(Direction("year", _d(s), f"流年命宮（本命{p['name']}）：{why}", [ln.id, f"ziwei.palace.{p['name']}"]))
    else:
        out.append(Direction("year", "平", "無流年資料", []))
    return out


# ---------------------------------------------------------------- 姓名學
_LUCK = {"吉": 1, "半吉": 0, "凶": -1}


def _xingming_directions(c: ChartData) -> list[Direction]:
    f = {x.id: x for x in c.facts}
    grid = {g["name"]: g for g in c.payload["grids"]}
    rel = c.payload["relations"]
    luck = lambda name: _LUCK[grid[name]["luck"]]  # noqa: E731
    out: list[Direction] = []

    s = rel["成功運"]["score"] + rel["基礎運"]["score"] + luck("總格")
    out.append(Direction("overview", _d(s), f"三才{c.payload['sancai']}：成功運{rel['成功運']['kind']}、基礎運{rel['基礎運']['kind']}；"
                         f"總格 {grid['總格']['shuli']} 數理{grid['總格']['luck']}（規則：相生 +1、比和 0、相剋 −1；數理吉 +1、半吉 0、凶 −1）",
                         ["xingming.sancai", "xingming.yun.success", "xingming.yun.base", "xingming.ge.zong"]))
    out.append(Direction("personality", "平", "性格段為描述，不判吉凶", ["xingming.ge.ren", "xingming.sancai"]))
    s = luck("人格") + rel["成功運"]["score"]
    out.append(Direction("career", _d(s), f"人格 {grid['人格']['shuli']} 數理{grid['人格']['luck']}、成功運{rel['成功運']['kind']}（{rel['成功運']['text']}）",
                         ["xingming.ge.ren", "xingming.yun.success"]))
    s = luck("地格") + rel["基礎運"]["score"]
    out.append(Direction("love", _d(s), f"地格 {grid['地格']['shuli']} 數理{grid['地格']['luck']}、基礎運{rel['基礎運']['kind']}（{rel['基礎運']['text']}）",
                         ["xingming.ge.di", "xingming.yun.base"]))
    s = luck("人格") + luck("總格")
    out.append(Direction("wealth", _d(s), f"人格 {grid['人格']['shuli']} 數理{grid['人格']['luck']}、總格 {grid['總格']['shuli']} 數理{grid['總格']['luck']}",
                         ["xingming.ge.ren", "xingming.ge.zong"]))
    link = f["xingming.bazi.link"].value
    d = "吉" if "喜用" in link else ("凶" if link.endswith("忌") else "平")
    out.append(Direction("year", d, f"{link}（八字喜用 {f['xingming.bazi.favourable'].value}；規則：人格五行屬喜用為吉、屬忌為凶、其餘為平）",
                         ["xingming.bazi.link", "xingming.bazi.favourable"]))
    return out


# ---------------------------------------------------------------- 梅花易數
# 六段對應（課程規則）：梅花以體為自己、用為所問之事與對方；本卦看現況、互卦看過程、變卦看結局。
#   總論＝本卦體用為主（兩票）＋互卦＋變卦（各一票）　性格＝體卦（描述）　事業＝互卦對體　感情＝本卦體用
#   財運＝變卦對體　流年＝今年地支五行對體卦（課程延伸，比照卦氣）
# 每一組生剋：生體、比和、體剋 +1；體生（洩）、剋體 −1。
def _sgn(n: int) -> int:
    return (n > 0) - (n < 0)


def _pm(n: int) -> str:
    return f"{n:+d}".replace("-", "−") if n else "0"


def _rel_text(r: dict) -> str:
    """「用坤土生體兌金，用生體」；比和的句子本身就有「比和」，不重複。"""
    return r["text"] if r["label"] in r["text"] else f"{r['text']}，{r['label']}"


def _meihua_directions(c: ChartData) -> list[Direction]:
    r = c.payload["relations"]
    rb, (h1, h2), rv, rl = r["ben"], r["hu"], r["bian"], r["liunian"]
    hu = h1["score"] + h2["score"]
    ov = 2 * _sgn(rb["score"]) + _sgn(hu) + _sgn(rv["score"])
    rule = "生體、比和、體剋 +1，體生（洩）、剋體 −1"
    return [
        Direction("overview", _d(ov),
                  f"本卦{rb['label']}（{_d(rb['score'])}，算兩票）、互卦{_d(hu)}、變卦{_d(rv['score'])}，合計 {_pm(ov)}"
                  "（規則：本卦體用為主算兩票，互卦、變卦各一票；吉 +1、平 0、凶 −1，合計 ≥1 吉、≤−1 凶）",
                  ["meihua.tiyong", "meihua.tiyong.hu", "meihua.tiyong.bian", "meihua.ben"]),
        Direction("personality", "平", "性格段為描述，不判吉凶（看體卦）", ["meihua.ti", "meihua.ben"]),
        Direction("career", _d(hu), f"事業看互卦（事情的中段與過程）：{h1['text']}、{h2['text']}，合計 {_pm(hu)}（規則：{rule}）",
                  ["meihua.tiyong.hu", "meihua.hu"]),
        Direction("love", _d(rb["score"]), f"感情看本卦體用（體為自己、用為對方）：{_rel_text(rb)}（規則：{rule}）",
                  ["meihua.tiyong", "meihua.yong", "meihua.ti"]),
        Direction("wealth", _d(rv["score"]), f"財運看變卦（事情的結局）：{_rel_text(rv)}（規則：{rule}）",
                  ["meihua.tiyong.bian", "meihua.bian"]),
        Direction("year", _d(rl["score"]), f"今年流年地支對體卦：{_rel_text(rl)}（課程延伸，比照卦氣；規則：{rule}）",
                  ["meihua.liunian", "meihua.ti"]),
    ]


# ---------------------------------------------------------------- 西洋占星（12-6）
# 課程規則（吉凶性質取 Ptolemy 的兩吉兩凶，計分方式是課程編寫）：
#   宮內行星：金星、木星 +1；火星、土星 −1；其他 0
#   某顆星的「相位狀態」：三分、六分 +1；四分、對分 −1；合相看對方（金木 +1、火土 −1、其他 0）→ 加總後只取正負號（+1／0／−1）
_ASTRO_NATURE = {"venus": 1, "jupiter": 1, "mars": -1, "saturn": -1}
_ASTRO_SIGN_ZH = {"conjunction": "合", "sextile": "六分", "square": "四分", "trine": "三分", "opposition": "對分"}


def _astro_condition(c: ChartData, key: str) -> tuple[int, str, list[str]]:
    """(正負號, 說明, 相位事實 id)：key 這顆星收到的相位。"""
    zh = {p["key"]: p["name"] for p in c.payload["planets"]}
    total, parts, ids = 0, [], []
    for a in c.payload["aspects"]:
        if key not in (a["a"], a["b"]):
            continue
        other = a["b"] if a["a"] == key else a["a"]
        s = 1 if a["type"] in ("trine", "sextile") else -1 if a["type"] in ("square", "opposition") else _ASTRO_NATURE.get(other, 0)
        total += s
        parts.append(f"{_ASTRO_SIGN_ZH[a['type']]}{zh[other]}{s:+d}")
        ids.append(f"astro.aspect.{a['id']}")
    sign = (total > 0) - (total < 0)
    return sign, f"{zh[key]}的相位：{'、'.join(parts) or '無主要相位'}（合計 {total:+d}，取 {sign:+d}）", ids


def _astro_house(c: ChartData, n: int) -> tuple[int, str]:
    zh = {p["key"]: p["name"] for p in c.payload["planets"]}
    h = c.payload["houses"][n - 1]
    s = sum(_ASTRO_NATURE.get(k, 0) for k in h["planets"])
    inside = "、".join(f"{zh[k]}{_ASTRO_NATURE.get(k, 0):+d}" for k in h["planets"]) or "空宮 0"
    return s, f"{h['label']}（{h['sign']}座）宮內：{inside}"


def _astrology_directions(c: ChartData) -> list[Direction]:
    p = c.payload
    zh = {x["key"]: x["name"] for x in p["planets"]}
    houses = p.get("angles") is not None
    rule = "（規則：宮內金木 +1、火土 −1；相位狀態三分六分 +1、四分對分 −1、合相看對方，加總取正負號）"
    need = "時辰或出生地不足，沒有上升與宮位"
    out: list[Direction] = []

    if houses:
        ruler = p["chart_ruler"]
        s1, why1, ids = _astro_condition(c, ruler)
        s2, why2 = _astro_house(c, 1)
        out.append(Direction("overview", _d(s1 + s2), f"命主星{zh[ruler]}（上升{p['angles']['asc']['sign']}座的守護星）：{why1}；{why2}{rule}",
                             ["astro.angle.asc", "astro.chart_ruler", f"astro.planet.{ruler}", "astro.house.1"] + ids))
    else:
        s1, why1, ids = _astro_condition(c, "sun")
        out.append(Direction("overview", _d(s1), f"{need}，總論改看太陽：{why1}{rule}", ["astro.planet.sun", "astro.angle.asc"] + ids))

    out.append(Direction("personality", "平", "性格段為描述（太陽、月亮、上升），不判吉凶", ["astro.planet.sun", "astro.planet.moon", "astro.angle.asc"]))

    if houses:
        from fortune.astrology.engine import RULER
        mc_ruler = RULER[int(p["angles"]["mc"]["lon"] // 30) % 12]
        s1, why1 = _astro_house(c, 10)
        s2, why2, ids = _astro_condition(c, mc_ruler)
        out.append(Direction("career", _d(s1 + s2), f"{why1}；天頂{p['angles']['mc']['sign']}座的守護星{zh[mc_ruler]}，{why2}{rule}",
                             ["astro.angle.mc", "astro.house.10", f"astro.planet.{mc_ruler}"] + ids))
    else:
        out.append(Direction("career", "平", f"{need}：事業看第十宮與天頂，資料不足不判", ["astro.angle.mc"]))

    s1, why1, ids = _astro_condition(c, "venus")
    s2, why2 = _astro_house(c, 7) if houses else (0, "第七宮資料不足（沒有宮位），只看金星")
    out.append(Direction("love", _d(s1 + s2), f"{why1}；{why2}{rule}", ["astro.planet.venus"] + (["astro.house.7"] if houses else []) + ids))

    if houses:
        h2 = p["houses"][1]
        s1, why1 = _astro_house(c, 2)
        s2, why2, ids = _astro_condition(c, h2["ruler"])
        out.append(Direction("wealth", _d(s1 + s2), f"{why1}；第二宮守護星{zh[h2['ruler']]}，{why2}{rule}",
                             ["astro.house.2", f"astro.planet.{h2['ruler']}"] + ids))
    else:
        out.append(Direction("wealth", "平", f"{need}：財運看第二宮與宮主星，資料不足不判", ["astro.angle.asc"]))

    harm = [a for a in p["aspects"] if a["type"] in ("trine", "sextile")]
    hard = [a for a in p["aspects"] if a["type"] in ("square", "opposition")]
    diff = len(harm) - len(hard)
    tight = sorted(p["aspects"], key=lambda a: a["orb"])[:6]
    out.append(Direction("year", "吉" if diff >= 2 else ("凶" if diff <= -2 else "平"),
                         f"全盤和諧相位（三分、六分）{len(harm)} 組、緊張相位（四分、對分）{len(hard)} 組、合相 {len(p['aspects']) - len(harm) - len(hard)} 組；"
                         "規則：和諧比緊張多 2 組以上為吉、少 2 組以上為凶、其餘為平（本命盤的結構，不是流年）",
                         [f"astro.aspect.{a['id']}" for a in tight]))
    return out


# ---------------------------------------------------------------- 小六壬（12-2 加映）
_XLR_RULE = "規則：大安、速喜、小吉為吉；留連、赤口、空亡為凶"


def _xiaoliuren_directions(c: ChartData) -> list[Direction]:
    """小六壬一課只落一宮：總論與事業、感情、財運、時機都看時上落宮的吉凶（主專案問事也是不分主題、只看落宮）；
    只有三宮走勢看月上、日上、時上三宮的組合。時辰不明時上不猜，六段都是平。"""
    p = c.payload
    res, luck = p.get("result"), p.get("luck")
    if not res:
        why = "時辰不明，時上沒有落宮，不判吉凶（十二時辰各落哪一宮見十二時辰候選）"
        out = [Direction("overview", "平", why, ["xiaoliuren.result", "xiaoliuren.candidates"]),
               Direction("personality", "平", "時辰不明，三宮走勢只看得到月上、日上，時上待定",
                         ["xiaoliuren.path", "xiaoliuren.step.month", "xiaoliuren.step.day"])]
        return out + [Direction(k, "平", why, ["xiaoliuren.result", "xiaoliuren.candidates"]) for k in ("career", "love", "wealth", "year")]
    d = "吉" if luck == "吉" else "凶"
    seq = "、".join(f"{s['label']}{s['palace']}（{s['luck']}）" for s in p["steps"])
    out = [Direction("overview", d, f"時上落{res}，六宮表中{res}為{luck}（{_XLR_RULE}）", ["xiaoliuren.result", "xiaoliuren.step.hour"]),
           Direction("personality", {"三宮皆吉": "吉", "三宮皆凶": "凶"}.get(p["pattern"], "平"),
                     f"{seq}：{p['pattern']}（規則：三宮皆吉為吉、三宮皆凶為凶、吉凶互見為平）",
                     ["xiaoliuren.path", "xiaoliuren.step.month", "xiaoliuren.step.day", "xiaoliuren.step.hour"])]
    for key, topic in (("career", "事業"), ("love", "感情"), ("wealth", "財運")):
        out.append(Direction(key, d, f"問{topic}一樣看時上落宮：{res}（{luck}）；一課只落一宮，各類事情同一個吉凶，差別在知識卡的問事讀法",
                             ["xiaoliuren.result"]))
    out.append(Direction("year", d, f"時上{res}（{luck}），宜忌：{c.fact('xiaoliuren.advice').value}；一課只管眼前這件事，不推流年",
                         ["xiaoliuren.advice", "xiaoliuren.result"]))
    return out


# ---------------------------------------------------------------- 大六壬（12-7）
# 傳神（或上神）五行對日干：沿用主專案 liuren_regime 的規則——生我、比和、我剋為順（+1），我生（洩）、剋我為逆（−1）
_LR_REL = {"生我": 1, "比和": 1, "我剋": 1, "我生": -1, "剋我": -1}
_LR_RULE = "規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1"
_sg = lambda n: f"{n:+d}".replace("-", "−")   # noqa: E731


def _liuren_directions(c: ChartData) -> list[Direction]:
    from fortune.liuren.engine import GENERAL_IDS, GENERALS, liqin_of_branch
    p = c.payload
    out: list[Direction] = []
    chuan = []
    for x in p["chuan"]:
        r, g = _LR_REL[x["relation"]], (1 if x["good_general"] else -1)
        chuan.append((r + g, f"{x['pos']}{x['branch']}：{x['liuqin']}（{x['relation']}）{_sg(r)}、{x['general']}{_sg(g)}",
                      [x["id"], f"liuren.jiang.{GENERAL_IDS[GENERALS.index(x['general'])]}"]))
    total = sum(s for s, _w, _e in chuan)
    out.append(Direction("overview", _d(total), f"三傳神將合計 {_sg(total)}：" + "；".join(w for _s, w, _e in chuan) + f"（{_LR_RULE}）",
                         ["liuren.chuan.chu", "liuren.chuan.zhong", "liuren.chuan.mo", "liuren.kind"]))
    out.append(Direction("personality", "平", f"課體段描述事情的型態（{p['kind']}，九宗門「{p['men']}」），不判吉凶", ["liuren.kind", "liuren.plate"]))
    k1, k3 = p["courses"][0], p["courses"][2]
    _lq1, r1 = liqin_of_branch(p["day_elem"], k1["upper"])
    _lq3, r3 = liqin_of_branch(k3["lower_elem"], k3["upper"])
    s = _LR_REL[r1] + _LR_REL[r3]
    out.append(Direction("career", _d(s), f"干上神{k1['upper']}對日干{p['day_stem']}：{r1}{_sg(_LR_REL[r1])}；支上神{k3['upper']}對日支{p['day_branch']}：{r3}{_sg(_LR_REL[r3])}"
                         "（干上是問事的人，支上是對方或事情本身；生我、比和、我剋 +1，我生、剋我 −1）",
                         ["liuren.ke.1", "liuren.ke.3", "liuren.day"]))
    for key, (sc, why, ev) in zip(("love", "wealth", "year"), chuan):
        out.append(Direction(key, _d(sc), f"{why}（{_LR_RULE}）", ev))
    return out


def directions(chart: ChartData) -> list[Direction]:
    if chart.system == "meihua":
        return _meihua_directions(chart)
    if chart.system == "astrology":
        return _astrology_directions(chart)
    if chart.system == "xiaoliuren":
        return _xiaoliuren_directions(chart)
    if chart.system == "liuren":
        return _liuren_directions(chart)
    return {"bazi": _bazi_directions, "ziwei": _ziwei_directions, "xingming": _xingming_directions}[chart.system](chart)
