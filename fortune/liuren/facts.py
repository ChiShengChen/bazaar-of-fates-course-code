"""大六壬 → 統一命盤格式（ChartData）。

事實 id 一律 liuren.*；note 寫這一格用了哪條規則、how 寫怎麼算，照著能一步步驗算。
fortune/chart.py 的 liuren_chart 只是轉呼叫這裡（共用檔改動越少，各系統越好合併）。
"""

from __future__ import annotations

from datetime import datetime

from fortune.bazi.engine import BRANCH_ELEM as BE
from fortune.bazi.engine import BRANCHES as B
from fortune.bazi.engine import STEMS
from fortune.bazi.engine import STEM_ELEM as SE
from fortune.liuren import engine as L

_HOW_KIND = ("九宗門取初傳：月將與占時同支是伏吟、相沖是返吟，各有專法；其餘依序看 1 賊克（四課有剋，下賊上優先於上克下）→ "
             "2 比用（剋不只一個，取與日干同陰陽的）→ 3 涉害（比者仍多，比逆數回本家經過的剋數，深者為用；相等取孟、次取仲）→ "
             "4 遙克（四課無剋，先取上神剋日干的蒿矢，沒有再取日干剋上神的彈射）→ 5 昴星（四課全備）→ 6 別責（只有三課）→ "
             "7 八專（干支同位、只有兩課）。賊克、比用、涉害、遙克的中傳取初傳的上神、末傳取中傳的上神。")
_HOW_KE = {
    1: "第一課（干上）：日干寄宮在地盤的那一格，它的天盤上神。",
    2: "第二課：第一課上神在地盤的那一格，它的天盤上神。",
    3: "第三課（支上）：日支在地盤的那一格，它的天盤上神。",
    4: "第四課：第三課上神在地盤的那一格，它的天盤上神。",
}
_KE_LABEL = {1: "第一課（干上）", 2: "第二課", 3: "第三課（支上）", 4: "第四課"}
_HOW_CHUAN = ("六親看傳神五行對日干：生我父母、我生子孫、剋我官鬼、我剋妻財、比和兄弟。"
              "天將：貴人、六合、青龍、太常、太陰、天后為吉將，螣蛇、朱雀、勾陳、天空、白虎、玄武為凶將。")
_GUIREN_LABEL = {"niuyang": "甲戊庚牛羊", "yangniu": "甲羊戊庚牛"}


def _rel_text(c: L.Course) -> str:
    up, lo = f"{B[c.upper]}{BE[c.upper]}", f"{c.lower}{c.lower_elem}"
    return {"下賊上": f"{lo}剋{up}", "上克下": f"{up}剋{lo}", "比和": "五行相同",
            "上生下": f"{up}生{lo}", "下生上": f"{lo}生{up}"}[c.relation]


def build_chart(birth, school):
    from fortune.chart import ChartData, Fact, _school_info

    lc = L.cast(birth, school=school)                 # 沒時辰丟 NeedsHour，由上層接住
    k = lc.ke
    de = SE[k.ds]
    y = lc.yuejiang
    facts: list[Fact] = []

    # ---- 起課：時刻、日干支、月將、占時
    facts.append(Fact(id="liuren.moment", group="起課", label="起課時刻", value=lc.clock.strftime("%Y-%m-%d %H:%M"),
                      note="輸入的是出生時刻，這一課就是命課；六壬本是占事的術，想問一件事，就用問事當下的時刻起課",
                      how="起課只看這一刻：日干支、占時、月將都從它算出來，同一刻起的課永遠相同。"))
    facts.append(Fact(id="liuren.day", group="起課", label="日干支", value=lc.day_gz,
                      note=f"日干{STEMS[k.ds]}（{de}・{'陽' if k.yang_day else '陰'}日），寄宮在{B[L.JI_GONG[k.ds]]}；日支{B[k.db]}（{BE[k.db]}）"
                           + ("；23 時後，依八字晚子時流派已換日" if lc.late_zi else ""),
                      how="日柱與八字排盤同一套（儒略日數推算，2000-01-07＝甲子日；23 時後換不換日依八字的晚子時流派）。"
                          "日干寄宮：甲寅 乙辰 丙巳 丁未 戊巳 己未 庚申 辛戌 壬亥 癸丑。"))
    if y["basis"] == "zhongqi":
        yj_note = (f"太陽視黃經 {y['sun_lon']:.2f}°：{y['term']}（{y['term_at']:%m-%d %H:%M}）之後、"
                   f"{y['next_term']}（{y['next_at']:%m-%d %H:%M}）之前 → {B[k.yj]}將")
        yj_how = ("月將＝太陽所在的宮（太陽過宮），每過一個中氣換一將：雨水亥、春分戌、穀雨酉、小滿申、夏至未、大暑午、"
                  "處暑巳、秋分辰、霜降卯、小雪寅、冬至丑、大寒子。中氣時刻跟八字的節同一套曆法（fortune/calendar，太陽視黃經每 30°），用手錶時間比。")
    else:
        mb = y["month_branch"]
        yj_note = (f"依節換將：{y['term']}（{y['term_at']:%m-%d %H:%M}）起是{B[mb]}月，{B[mb]}的六合是{B[k.yj]} → {B[k.yj]}將"
                   f"（太陽視黃經 {y['sun_lon']:.2f}°，以中氣換將的流派會不同）")
        yj_how = ("節換將：月將取月建（八字月支，以節為界）的六合：寅月亥將、卯月戌將、辰月酉將、巳月申將、午月未將、未月午將、"
                  "申月巳將、酉月辰將、戌月卯將、亥月寅將、子月丑將、丑月子將。")
    facts.append(Fact(id="liuren.yuejiang", group="起課", label="月將", value=f"{B[k.yj]}（{L.YUEJIANG_NAMES[k.yj]}）", note=yj_note, how=yj_how))
    src = "真太陽時" if lc.solar_correction_min is not None else "標準時"
    facts.append(Fact(id="liuren.occupy", group="起課", label="占時", value=B[k.hb],
                      note=f"{src} {lc.ref:%H:%M} 落在{B[k.hb]}時（{L._HOUR_RANGE[k.hb]}）；時柱{lc.hour_gz}",
                      how="占時＝起課時刻的時辰，跟八字時柱同一套（真太陽時換不換算依八字流派）。"))

    # ---- 天地盤
    plate_kind = "伏吟：天盤不動" if k.shift == 0 else ("返吟：天盤對沖" if k.shift == 6 else f"天盤順移 {k.shift} 位")
    facts.append(Fact(id="liuren.plate", group="天地盤", label="天地盤", value=f"{B[k.yj]}加{B[k.hb]}（{plate_kind}）",
                      note="、".join(f"{B[i]}上{B[k.up(i)]}" for i in range(12)),
                      how=f"月將加在占時上：地盤{B[k.hb]}那一格放{B[k.yj]}，其餘順排。天盤上神＝地盤支＋（月將－占時）；"
                          f"本課 {B[k.yj]}（{k.yj}）－{B[k.hb]}（{k.hb}）＝{k.shift}（取 12 的餘數），每格往後數 {k.shift}。地支編號 子0 丑1 … 亥11。"))

    # ---- 四課
    for c in k.courses:
        lower = c.lower + (f"（寄{B[c.lower_branch]}）" if c.no == 1 else "")
        facts.append(Fact(id=f"liuren.ke.{c.no}", group="四課", label=_KE_LABEL[c.no], value=f"{B[c.upper]}／{lower}",
                          note=f"上神{B[c.upper]}{BE[c.upper]}、下{c.lower}{c.lower_elem}：{c.relation}（{_rel_text(c)}）；乘{c.general}",
                          how=_HOW_KE[c.no] + "上下五行：下剋上叫下賊上、上剋下叫上克下。"))

    # ---- 課體（九宗門）
    men_no = L.MEN_ORDER.index(k.men) + 1
    facts.append(Fact(id="liuren.kind", group="課體", label="課體", value=k.kind,
                      note=f"九宗門第{men_no}門「{k.men}」：" + "；".join(k.steps[2:-1]),
                      how=_HOW_KIND))

    # ---- 三傳
    chuan_payload = []
    for i, (fid, name, role) in enumerate((("chu", "初傳", "發端"), ("zhong", "中傳", "經過"), ("mo", "末傳", "結果"))):
        b = k.chuan[i]
        gen = k.generals[b]
        lq, rel = L.liuqin(de, BE[b])
        good = gen in L.GOOD_GENERALS
        facts.append(Fact(id=f"liuren.chuan.{fid}", group="三傳", label=f"{name}（{role}）", value=f"{B[b]}（{gen}）",
                          note=f"{B[b]}{BE[b]}對日干{STEMS[k.ds]}{de}：{rel}，六親為{lq}；{gen}為{'吉將' if good else '凶將'}；取法：{k.chuan_why[i]}",
                          how=("初傳由課體決定（見課體 liuren.kind）。" if i == 0 else "") + _HOW_CHUAN))
        chuan_payload.append({"id": f"liuren.chuan.{fid}", "pos": name, "role": role, "branch": B[b], "elem": BE[b], "general": gen,
                              "good_general": good, "liuqin": lq, "relation": rel, "why": k.chuan_why[i]})

    # ---- 貴人與十二天將
    ground = k.down(k.guiren)
    facts.append(Fact(id="liuren.guiren", group="天將", label="貴人",
                      value=f"{B[k.guiren]}（{'晝' if k.guiren_day else '夜'}貴・{'順' if k.forward else '逆'}布）",
                      note=f"{STEMS[k.ds]}日{'晝' if k.guiren_day else '夜'}貴在{B[k.guiren]}（占時{B[k.hb]}{'屬晝：卯至申' if k.guiren_day else '屬夜：酉至寅'}）；"
                           f"貴人乘天盤{B[k.guiren]}、臨地盤{B[ground]}，{'臨亥子丑寅卯辰為順布' if k.forward else '臨巳午未申酉戌為逆布'}",
                      how=f"貴人表「{_GUIREN_LABEL[k.guiren_table]}」：{L.GUIREN_TEXT[k.guiren_table]}。占時卯至申用晝貴、酉至寅用夜貴。"
                          "貴人臨地盤亥子丑寅卯辰順布、巳午未申酉戌逆布，十二天將依序：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后。"))
    where: dict[str, list[str]] = {}
    for i, b in enumerate(k.chuan):
        where.setdefault(k.generals[b], []).append("初中末"[i] + "傳")
    for c in k.courses:
        where.setdefault(c.general, []).append(c.name)
    for b, gen in sorted(k.generals.items(), key=lambda kv: L.GENERALS.index(kv[1])):
        facts.append(Fact(id=f"liuren.jiang.{L.GENERAL_IDS[L.GENERALS.index(gen)]}", group="天將", label=f"天將・{gen}",
                          value=f"乘{B[b]}（臨地盤{B[k.down(b)]}）",
                          note=("吉將" if gen in L.GOOD_GENERALS else "凶將") + (f"；在{'、'.join(dict.fromkeys(where[gen]))}" if gen in where else ""),
                          how=f"貴人乘{B[k.guiren]}，{'順' if k.forward else '逆'}布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序{'往後' if k.forward else '往前'}排在天盤上。"))

    payload = {
        "moment": lc.clock.isoformat(timespec="minutes"), "day_gz": lc.day_gz, "hour_gz": lc.hour_gz,
        "day_stem": STEMS[k.ds], "day_branch": B[k.db], "day_elem": de, "yang_day": k.yang_day,
        "yuejiang": {"branch": B[k.yj], "name": L.YUEJIANG_NAMES[k.yj], "basis": y["basis"], "sun_lon": y["sun_lon"],
                     "term": y["term"], "term_at": y["term_at"].isoformat(timespec="minutes"),
                     "next_term": y["next_term"], "next_at": y["next_at"].isoformat(timespec="minutes")},
        "occupy": B[k.hb], "occupy_time": lc.ref.strftime("%H:%M"), "shift": k.shift,
        "plate": [{"ground": B[i], "sky": B[k.up(i)], "general": k.generals[k.up(i)], "good": k.generals[k.up(i)] in L.GOOD_GENERALS} for i in range(12)],
        "courses": [{"no": c.no, "name": c.name, "lower": c.lower, "lower_branch": B[c.lower_branch], "lower_elem": c.lower_elem,
                     "upper": B[c.upper], "upper_elem": BE[c.upper], "relation": c.relation, "general": c.general,
                     "good": c.general in L.GOOD_GENERALS} for c in k.courses],
        "kind": k.kind, "family": k.family, "men": k.men, "men_no": men_no, "notes": k.notes, "steps": k.steps,
        "chuan": chuan_payload,
        "guiren": {"branch": B[k.guiren], "ground": B[ground], "day": k.guiren_day, "forward": k.forward, "table": k.guiren_table},
        "generals": {B[b]: g for b, g in sorted(k.generals.items())},
    }
    info = _school_info(school, "liuren")
    info["settings"]["liuren"] = school.liuren.model_dump()
    return ChartData(system="liuren", system_zh="大六壬", subject=birth.label(), birth=birth.model_dump(mode="json"),
                     cast_at=datetime.now(), facts=facts, payload=payload, warnings=lc.warnings, missing=[], school=info)
