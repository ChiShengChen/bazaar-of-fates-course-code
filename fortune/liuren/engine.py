"""大六壬（12-7）— 月將加占時 → 天地盤 → 四課 → 三傳（九宗門）→ 十二天將。

移植自主專案 bazaar-of-fates：
- fortune/liuren_ext.py：起課規則（這裡的 cast_ke）。規則一條沒改，只多記一份 steps（每一步怎麼取的），讓人能逐步驗算。
- fortune/casting/liuren.py：以輸入時刻起課（出生時刻＝命課）、月將＝太陽所在的宮。
- fortune/engines/liuren/liuren.py：傳神五行對日干的生剋（relation）。
不一樣的地方：日柱、時辰、節氣與中氣一律用課程自己的八字引擎與 fortune/calendar（跟八字同一套）；
月將換將與貴人表的流派做成 schools 開關（liuren.yuejiang、liuren.guiren）。

編號：地支 子=0 … 亥=11；天干 甲=0 … 癸=9。三傳只由「日干支」與「月將－占時」決定（60 × 12 = 720 種），
天將再看占時晝夜，所以全空間是 60 日 × 12 占時 × 12 月將 = 8640 課；fortune/tools/liuren_fullspace.py 全部跑一遍。
"""

from __future__ import annotations

from dataclasses import dataclass
from datetime import datetime, timedelta, timezone

from fortune.bazi.engine import BRANCH_ELEM as BE
from fortune.bazi.engine import BRANCHES, KE, SHENG, STEMS
from fortune.bazi.engine import STEM_ELEM as SE

JI_GONG = [2, 4, 5, 7, 5, 7, 8, 10, 11, 1]           # 日干寄宮：甲寅 乙辰 丙巳 丁未 戊巳 己未 庚申 辛戌 壬亥 癸丑
_JI_STEMS = {2: ["甲"], 4: ["乙"], 5: ["丙", "戊"], 7: ["丁", "己"], 8: ["庚"], 10: ["辛"], 11: ["壬"], 1: ["癸"]}   # 地盤支上寄的天干（涉害要算）
_XING = {0: 3, 3: 0, 1: 10, 10: 7, 7: 1, 2: 5, 5: 8, 8: 2}           # 三刑：子卯互刑；丑刑戌、戌刑未、未刑丑；寅刑巳、巳刑申、申刑寅。辰午酉亥自刑（不在表內）
_YIMA = {0: 2, 4: 2, 8: 2, 2: 8, 6: 8, 10: 8, 5: 11, 9: 11, 1: 11, 11: 5, 3: 5, 7: 5}   # 驛馬：申子辰在寅、寅午戌在申、巳酉丑在亥、亥卯未在巳
_HE_STEM = {0: 5, 5: 0, 1: 6, 6: 1, 2: 7, 7: 2, 3: 8, 8: 3, 4: 9, 9: 4}   # 天干五合：甲己 乙庚 丙辛 丁壬 戊癸
_SANHE_NEXT = {8: 0, 0: 4, 4: 8, 2: 6, 6: 10, 10: 2, 5: 9, 9: 1, 1: 5, 11: 3, 3: 7, 7: 11}   # 三合的下一支：申→子→辰→申、寅→午→戌、巳→酉→丑、亥→卯→未
_MENG = {2, 5, 8, 11}                                 # 四孟：寅申巳亥
_ZHONG = {0, 3, 6, 9}                                 # 四仲：子午卯酉

GENERALS = ["貴人", "螣蛇", "朱雀", "六合", "勾陳", "青龍", "天空", "白虎", "太常", "玄武", "太陰", "天后"]
GENERAL_SHORT = ["貴", "蛇", "雀", "合", "勾", "龍", "空", "虎", "常", "玄", "陰", "后"]
GENERAL_IDS = ["guiren", "tengshe", "zhuque", "liuhe", "gouchen", "qinglong", "tiankong", "baihu", "taichang", "xuanwu", "taiyin", "tianhou"]
GOOD_GENERALS = {"貴人", "六合", "青龍", "太常", "太陰", "天后"}       # 六吉將；其餘六個（蛇雀勾空虎玄）為凶將
YUEJIANG_NAMES = ["神后", "大吉", "功曹", "太衝", "天罡", "太乙", "勝光", "小吉", "傳送", "從魁", "河魁", "登明"]

# 貴人表 (晝貴, 夜貴)，依日干甲…癸。兩種流傳版本 kinliuren 都有（result(0)／result(1)），全空間比對兩表都對過
GUIREN_TABLES = {
    "niuyang": [(1, 7), (0, 8), (11, 9), (11, 9), (1, 7), (0, 8), (1, 7), (6, 2), (5, 3), (5, 3)],
    "yangniu": [(7, 1), (8, 0), (9, 11), (11, 9), (1, 7), (0, 8), (1, 7), (2, 6), (3, 5), (5, 3)],
}
GUIREN_TEXT = {
    "niuyang": "甲戊庚晝丑夜未、乙己晝子夜申、丙丁晝亥夜酉、辛晝午夜寅、壬癸晝巳夜卯",
    "yangniu": "甲晝未夜丑、乙晝申夜子、丙晝酉夜亥、丁晝亥夜酉、戊庚晝丑夜未、己晝子夜申、辛晝寅夜午、壬晝卯夜巳、癸晝巳夜卯",
}

# 中氣（太陽黃經 0°, 30°, … 330°）與月將：太陽過宮，每過一個中氣換一將
ZHONGQI = ["春分", "穀雨", "小滿", "夏至", "大暑", "處暑", "秋分", "霜降", "小雪", "冬至", "大寒", "雨水"]
ZHONGQI_JIANG = {name: (10 - i) % 12 for i, name in enumerate(ZHONGQI)}   # 春分戌、穀雨酉、小滿申 … 大寒子、雨水亥

# 九宗門：課體（kind 的第一段）→ 屬哪一門
MEN_ORDER = ["賊克", "比用", "涉害", "遙克", "昴星", "別責", "八專", "伏吟", "返吟"]
FAMILY_MEN = {"重審課": "賊克", "元首課": "賊克", "知一課": "比用", "涉害課": "涉害", "遙克課": "遙克",
              "昴星課": "昴星", "別責課": "別責", "八專課": "八專", "伏吟課": "伏吟", "返吟課": "返吟"}
MEN_IDS = {"賊克": "zeike", "比用": "biyong", "涉害": "shehai", "遙克": "yaoke", "昴星": "maoxing",
           "別責": "bieze", "八專": "bazhuan", "伏吟": "fuyin", "返吟": "fanyin"}
_CN = "一二三四"


class NeedsHour(ValueError):
    """六壬沒有占時就起不了課；不硬猜（八字三柱、紫微候選也是同一個原則）。"""
    code = "liuren_needs_time"


def _ke(a: str, b: str) -> bool:
    """a 剋 b（五行）。"""
    return KE[a] == b


def course_relation(lower_elem: str, upper_elem: str) -> str:
    """一課的上下關係：下賊上（下剋上）、上克下、比和、上生下、下生上。"""
    if _ke(lower_elem, upper_elem):
        return "下賊上"
    if _ke(upper_elem, lower_elem):
        return "上克下"
    if lower_elem == upper_elem:
        return "比和"
    return "上生下" if SHENG[upper_elem] == lower_elem else "下生上"


def liuqin(day_elem: str, elem: str) -> tuple[str, str]:
    """某支的五行對日干：(六親, 生剋)。生我父母、我生子孫、剋我官鬼、我剋妻財、比和兄弟。"""
    if elem == day_elem:
        return "兄弟", "比和"
    if SHENG[elem] == day_elem:
        return "父母", "生我"
    if _ke(elem, day_elem):
        return "官鬼", "剋我"
    if _ke(day_elem, elem):
        return "妻財", "我剋"
    return "子孫", "我生"


def liqin_of_branch(elem: str, branch: str) -> tuple[str, str]:
    """地支（字）的五行對 elem 的六親與生剋；sections.py 判人我段用。"""
    return liuqin(elem, BE[BRANCHES.index(branch)])


@dataclass
class Course:
    no: int                 # 1..4
    lower: str              # 下：第一課是日干，其餘是地支
    lower_branch: int       # 下在地盤的哪一格（第一課是日干寄宮）
    lower_elem: str
    upper: int              # 上神（天盤支）
    relation: str
    general: str = ""

    @property
    def name(self) -> str:
        return f"第{_CN[self.no - 1]}課"


@dataclass
class Ke:
    """一課：輸入（日干、日支、占時、月將、貴人表）＋天地盤、四課、課體、三傳、天將，以及每一步怎麼取的。"""
    ds: int
    db: int
    hb: int
    yj: int
    guiren_table: str
    shift: int
    yang_day: bool
    courses: list[Course]
    kind: str
    notes: list[str]
    steps: list[str]
    chuan: list[int]
    chuan_why: list[str]
    generals: dict[int, str]        # 天盤支 → 天將
    guiren: int                     # 貴人乘的天盤支
    guiren_day: bool                # 占時卯至申用晝貴
    forward: bool                   # 貴人臨亥子丑寅卯辰順布、巳午未申酉戌逆布

    @property
    def family(self) -> str:
        return self.kind.split("（")[0].split("・")[0]

    @property
    def men(self) -> str:
        return FAMILY_MEN[self.family]

    @property
    def transmissions(self) -> list[str]:
        return [BRANCHES[x] for x in self.chuan]

    def up(self, x: int) -> int:
        return (x + self.shift) % 12

    def down(self, x: int) -> int:
        return (x - self.shift) % 12


def place_generals(ds: int, hb: int, shift: int, table: str = "niuyang") -> tuple[dict[int, str], int, bool, bool]:
    """十二天將：占時卯至申用晝貴、酉至寅用夜貴；貴人乘天盤那一支，看它臨的地盤支決定順逆（亥…辰順、巳…戌逆）。"""
    day_time = 3 <= hb <= 8
    gui = GUIREN_TABLES[table][ds][0 if day_time else 1]
    ground = (gui - shift) % 12
    forward = ground in (11, 0, 1, 2, 3, 4)
    return {(gui + (k if forward else -k)) % 12: GENERALS[k] for k in range(12)}, gui, day_time, forward


def cast_ke(ds: int, db: int, hb: int, yj: int, guiren_table: str = "niuyang") -> Ke:
    """起課。ds 日干、db 日支、hb 占時、yj 月將（皆為編號）。規則同主專案 liuren_ext.cast。"""
    B = BRANCHES
    shift = (yj - hb) % 12
    up = lambda x: (x + shift) % 12          # noqa: E731  地盤 → 天盤上神
    down = lambda x: (x - shift) % 12        # noqa: E731  天盤 → 所臨地盤
    yang = ds % 2 == 0
    de = SE[ds]
    g = JI_GONG[ds]
    k1, k3 = up(g), up(db)
    k2, k4 = up(k1), up(k3)
    raw = [(1, g, k1, de), (2, k1, k2, BE[k1]), (3, db, k3, BE[db]), (4, k3, k4, BE[k3])]   # (課, 下的地盤支, 上神, 下的五行)
    lower_txt = lambda c: STEMS[ds] if c[0] == 1 else B[c[1]]                                # noqa: E731
    courses = [Course(n, lower_txt((n, lo)), lo, e, u, course_relation(e, BE[u])) for n, lo, u, e in raw]
    distinct = {(lo, u) for _n, lo, u, _e in raw}
    notes: list[str] = []
    steps: list[str] = [f"月將{B[yj]}加占時{B[hb]}：天盤＝地盤支＋{shift}（{B[hb]}上是{B[yj]}）",
                        "四課：" + "；".join(f"{c.name} {B[c.upper]}／{c.lower}（{c.relation}）" for c in courses)]
    st = {"kind": ""}
    cn = lambda c: f"第{_CN[c[0] - 1]}課"     # noqa: E731
    zei = [c for c in raw if _ke(c[3], BE[c[2]])]          # 下賊上（四課都算，重複的也列）
    ke_ = [c for c in raw if _ke(BE[c[2]], c[3])]          # 上克下

    def show(cands, lower_attacks: bool) -> str:
        if lower_attacks:
            return "、".join(f"{cn(c)} 下{lower_txt(c)}{c[3]}剋上{B[c[2]]}{BE[c[2]]}" for c in cands)
        return "、".join(f"{cn(c)} 上{B[c[2]]}{BE[c[2]]}剋下{lower_txt(c)}{c[3]}" for c in cands)

    def resolve(cands, lower_attacks: bool) -> int:
        """多個賊克／遙克候選：同一上神只算一次 → 比用 → 涉害。"""
        seen: set[int] = set()
        uniq = [c for c in cands if not (c[2] in seen or seen.add(c[2]))]
        if len(uniq) < len(cands):
            steps.append(f"同一個上神出現在兩課只算一次 → 候選 {'、'.join(B[c[2]] for c in uniq)}")
        cands = uniq
        if len(cands) == 1:
            steps.append(f"只有一個 → 初傳取{B[cands[0][2]]}")
            return cands[0][2]
        bi = [c for c in cands if (c[2] % 2 == 0) == yang]
        steps.append(f"候選 {'、'.join(B[c[2]] for c in cands)} 不只一個 → 比用：{'陽' if yang else '陰'}日取{'陽' if yang else '陰'}支，"
                     + (f"比者 {'、'.join(B[c[2]] for c in bi)}" if bi else "沒有比者，全部進涉害"))
        if len(bi) == 1:
            st["kind"] = "知一課（比用）"
            steps.append(f"比者只有一個 → 初傳取{B[bi[0][2]]}（知一課）")
            return bi[0][2]
        pool = bi if bi else cands
        # 涉害：候選上神從所臨的地盤支逆數回本家，數經過的地支（連寄宮天干）剋它（下賊上）／被它剋（上克下）的個數，深者為用
        scored = []
        for c in pool:
            u = c[2]
            b = down(u)
            depth, hits = 0, []
            while True:
                for name, e in [(B[b], BE[b])] + [(s, SE[STEMS.index(s)]) for s in _JI_STEMS.get(b, [])]:
                    if (lower_attacks and _ke(e, BE[u])) or (not lower_attacks and _ke(BE[u], e)):
                        depth += 1
                        hits.append(name)
                if b == u:
                    break
                b = (b - 1) % 12
            scored.append((depth, u, hits))
        steps.append("涉害：各候選從所臨地盤逆數回本家，數經過的地支與寄宮天干" + ("剋它" if lower_attacks else "被它剋") + "的個數 → "
                     + "；".join(f"{B[u]}臨{B[down(u)]}深{d}（{'、'.join(h) or '無'}）" for d, u, h in scored))
        best = max(d for d, _u, _h in scored)
        tops = [u for d, u, _h in scored if d == best]
        st["kind"] = "涉害課"
        if len(tops) > 1:                                      # 深淺相等 → 取孟（見機），次取仲（察微）
            for grp, label, names in ((_MENG, "孟", "寅申巳亥"), (_ZHONG, "仲", "子午卯酉")):
                sel = [u for u in tops if down(u) in grp]
                if sel:
                    notes.append(f"涉害深淺相等，取{label}上神")
                    steps.append(f"深淺相等 → 取臨{label}（{names}）的上神{B[sel[0]]}")
                    return sel[0]
            notes.append("涉害深淺相等，俱孟或俱仲（綴瑕）：" + ("陽日取干上神" if yang else "陰日取支上神"))
            pick = k1 if yang else k3
            res = pick if pick in tops else tops[0]
            steps.append(f"深淺相等且俱孟或俱仲（綴瑕）→ {'陽日取干上神' if yang else '陰日取支上神'}{B[res]}")
            return res
        steps.append(f"最深的是{B[tops[0]]} → 初傳")
        return tops[0]

    chuan_why = ["", "", ""]
    follow = lambda a, b: f"{B[a]}的上神（地盤{B[a]}上是{B[b]}）"   # noqa: E731
    if shift == 0:                                             # 伏吟
        kind = "伏吟課"
        steps.append("月將與占時同支 → 天盤不動，伏吟課")
        if zei or ke_:
            steps.append(("下賊上：" + show(zei, True)) if zei else ("上克下：" + show(ke_, False)))
            chu = resolve(zei or ke_, bool(zei))
            kind = "伏吟課（有剋取剋）"
            chuan_why[0] = "伏吟有剋，取剋為初傳"
        else:
            chu = k1 if yang else k3
            chuan_why[0] = "伏吟無剋，陽日取干上神（自任）" if yang else "伏吟無剋，陰日取支上神（自信）"
            steps.append(f"四課無剋 → {chuan_why[0]}：{B[chu]}")
        zhong = _XING.get(chu)
        if zhong is None:                                      # 初傳自刑 → 中傳取另一上神（陽日支上神／陰日干上神）
            zhong = k3 if chu == k1 else k1
            notes.append("初傳自刑，中傳取支上神" if chu == k1 else "初傳自刑，中傳取干上神")
            chuan_why[1] = f"初傳{B[chu]}自刑，{notes[-1][5:]}{B[zhong]}"
            if zhong == chu:                                   # 干支上神相同 → 取沖
                zhong = (chu + 6) % 12
                notes.append("干支上神相同，中傳取沖")
                chuan_why[1] = f"初傳{B[chu]}自刑，干支上神相同，取沖{B[zhong]}"
        else:
            chuan_why[1] = f"初傳{B[chu]}所刑：{B[zhong]}"
        if zhong in _XING:
            mo = _XING[zhong]                                  # 中傳之刑（子卯互刑則末傳回初傳）
            chuan_why[2] = f"中傳{B[zhong]}所刑：{B[mo]}"
        else:
            mo = (zhong + 6) % 12                              # 中傳自刑 → 末傳取沖
            notes.append("中傳自刑，末傳取沖")
            chuan_why[2] = f"中傳{B[zhong]}自刑，取沖{B[mo]}"
        steps.append(f"伏吟中末傳取刑：{chuan_why[1]}；{chuan_why[2]}")
    elif shift == 6:                                           # 返吟
        kind = "返吟課"
        steps.append("月將與占時相沖 → 天盤全部對沖，返吟課")
        if zei or ke_:
            steps.append(("下賊上：" + show(zei, True)) if zei else ("上克下：" + show(ke_, False)))
            chu = resolve(zei or ke_, bool(zei))
            zhong, mo = up(chu), up(up(chu))
            kind = "返吟課（有剋取剋）"
            chuan_why = ["返吟有剋，取剋為初傳", follow(chu, zhong), follow(zhong, mo)]
        else:
            chu = _YIMA[db]
            zhong, mo = k3, k1
            notes.append("返吟無剋，初傳取日支驛馬，中傳支上神，末傳干上神")
            chuan_why = [f"返吟無剋，取日支{B[db]}的驛馬{B[chu]}", f"支上神{B[zhong]}", f"干上神{B[mo]}"]
            steps.append(f"四課無剋 → {notes[-1]}")
    elif zei or ke_:                                           # 賊克（含比用、涉害）
        steps.append(("下賊上：" + show(zei, True) + ("（有下賊上就不看上克下）" if ke_ else "")) if zei else ("沒有下賊上；上克下：" + show(ke_, False)))
        chu = resolve(zei or ke_, bool(zei))
        kind = st["kind"] or ("重審課（下賊上）" if zei else "元首課（上克下）")
        zhong, mo = up(chu), up(up(chu))
        chuan_why = [f"{kind.split('（')[0]}：{'下賊上' if zei else '上克下'}取剋", follow(chu, zhong), follow(zhong, mo)]
    else:
        yao = [c for c in raw[1:] if _ke(BE[c[2]], de)]        # 遙克：上神剋日干（蒿矢）
        if not yao:
            yao = [c for c in raw[1:] if _ke(de, BE[c[2]])]    # 日干剋上神（彈射）
            label = "遙克課（彈射）"
        else:
            label = "遙克課（蒿矢）"
        steps.append("四課無剋 → 看遙克")
        if yao:
            steps.append(("蒿矢：上神剋日干 " if "蒿矢" in label else "彈射：日干剋上神 ")
                         + "、".join(f"{cn(c)} {B[c[2]]}{BE[c[2]]}" for c in yao) + f"（日干{STEMS[ds]}{de}）")
            chu = resolve(yao, False)
            kind = label if not st["kind"] else f"{label}・{st['kind']}"
            zhong, mo = up(chu), up(up(chu))
            chuan_why = [f"遙克取{'蒿矢' if '蒿矢' in label else '彈射'}", follow(chu, zhong), follow(zhong, mo)]
        elif len(distinct) == 2 and g == db:                   # 八專：干支同位
            kind = "八專課"
            if yang:
                chu = (k1 + 2) % 12
                notes.append("陽日自干上神順數三位")
                chuan_why[0] = f"陽日自干上神{B[k1]}順數三位：{B[chu]}"
            else:
                chu = (k4 - 2) % 12
                notes.append("陰日自第四課上神逆數三位")
                chuan_why[0] = f"陰日自第四課上神{B[k4]}逆數三位：{B[chu]}"
            zhong = mo = k1
            chuan_why[1] = chuan_why[2] = f"干上神{B[k1]}"
            steps.append(f"無遙克；日干寄宮與日支同位（{B[g]}），四課只有兩課 → 八專課；{notes[-1]}")
        elif len(distinct) == 3:                               # 別責：一課不備
            kind = "別責課"
            if yang:
                he = _HE_STEM[ds]
                chu = up(JI_GONG[he])
                notes.append("陽日取日干合神寄宮之上神")
                chuan_why[0] = f"陽日：日干{STEMS[ds]}合{STEMS[he]}，{STEMS[he]}寄{B[JI_GONG[he]]}，其上神{B[chu]}"
            else:
                chu = _SANHE_NEXT[db]
                notes.append("陰日取日支三合之次支")
                chuan_why[0] = f"陰日：日支{B[db]}三合的下一支{B[chu]}"
            zhong = mo = k1
            chuan_why[1] = chuan_why[2] = f"干上神{B[k1]}"
            steps.append(f"無遙克；四課有兩課相同（只有三課）→ 別責課；{notes[-1]}")
        else:                                                  # 昴星
            if yang:
                kind = "昴星課（虎視）"
                chu, zhong, mo = up(9), k3, k1
                chuan_why = [f"陽日取酉上神（地盤酉上是{B[chu]}）", f"支上神{B[zhong]}", f"干上神{B[mo]}"]
            else:
                kind = "昴星課（冬蛇掩目）"
                chu, zhong, mo = down(9), k1, k3
                chuan_why = [f"陰日取酉下神（天盤酉臨地盤{B[chu]}）", f"干上神{B[zhong]}", f"支上神{B[mo]}"]
            steps.append(f"無遙克、四課全備 → {kind}：{chuan_why[0]}，中傳{chuan_why[1]}，末傳{chuan_why[2]}")
    gens, gui, day_time, forward = place_generals(ds, hb, shift, guiren_table)
    for c in courses:
        c.general = gens[c.upper]
    steps.append(f"三傳 {B[chu]}{B[zhong]}{B[mo]}")
    return Ke(ds=ds, db=db, hb=hb, yj=yj, guiren_table=guiren_table, shift=shift, yang_day=yang, courses=courses,
              kind=kind, notes=notes, steps=steps, chuan=[chu, zhong, mo], chuan_why=chuan_why,
              generals=gens, guiren=gui, guiren_day=day_time, forward=forward)


# ---------------------------------------------------------------- 月將（太陽過宮）
def _near(t: datetime, name: str, after: bool, max_days: int = 40) -> datetime | None:
    """t 之前（after=False）或之後（after=True）最近一次的節氣 name，限 max_days 天內。"""
    from fortune.calendar.solar_terms import term_time
    for y in (t.year, t.year - 1, t.year + 1):
        x = term_time(y, name, t.tzinfo or timezone(timedelta(hours=8)))
        d = (x - t) if after else (t - x)
        if (d > timedelta(0) if after else d >= timedelta(0)) and d <= timedelta(days=max_days):
            return x
    return None


def yuejiang_by_zhongqi(t: datetime) -> dict:
    """中氣換將（通行）：上一個中氣之後、下一個中氣之前。t 帶時區（手錶時間），中氣時刻用課程曆法。"""
    from fortune.calendar.solar_terms import sun_longitude
    lon = sun_longitude(t.astimezone(timezone.utc))
    s = int(lon // 30) % 12
    for _ in range(3):                                        # 恰好壓在中氣那一秒時，黃經取整可能差一格
        prev = _near(t, ZHONGQI[s], after=False)
        if prev is None:
            s = (s - 1) % 12
            continue
        nxt = _near(t, ZHONGQI[(s + 1) % 12], after=True)
        if nxt is None:
            s = (s + 1) % 12
            continue
        yj = ZHONGQI_JIANG[ZHONGQI[s]]
        return {"branch": yj, "basis": "zhongqi", "sun_lon": round(lon, 2), "term": ZHONGQI[s], "term_at": prev,
                "next_term": ZHONGQI[(s + 1) % 12], "next_at": nxt}
    raise ValueError(f"無法判定月將：{t}")


def yuejiang_by_jie(t: datetime, month_branch: int, term: str, window: tuple[datetime, datetime]) -> dict:
    """節換將：月建（八字月支，以節為界）之六合（寅月亥將、卯月戌將…）。"""
    from fortune.calendar.solar_terms import JIE_TO_BRANCH, sun_longitude
    nxt_name = next(n for n, b in JIE_TO_BRANCH.items() if b == (month_branch + 1) % 12)
    return {"branch": (1 - month_branch) % 12, "basis": "jie", "sun_lon": round(sun_longitude(t.astimezone(timezone.utc)), 2),
            "term": term, "term_at": window[0], "next_term": nxt_name, "next_at": window[1], "month_branch": month_branch}


# ---------------------------------------------------------------- 出生資料 → 一課
@dataclass
class LiurenChart:
    ke: Ke
    clock: datetime                  # 手錶時間（月將看它跟中氣／節比）
    ref: datetime                    # 定時辰的時間（真太陽時或標準時）
    solar_correction_min: float | None
    day_gz: str
    hour_gz: str
    yuejiang: dict
    late_zi: bool
    warnings: list[str]


_HOUR_RANGE = ["23:00–00:59", "01:00–02:59", "03:00–04:59", "05:00–06:59", "07:00–08:59", "09:00–10:59",
               "11:00–12:59", "13:00–14:59", "15:00–16:59", "17:00–18:59", "19:00–20:59", "21:00–22:59"]


def cast(birth, *, school=None) -> LiurenChart:
    """以輸入時刻起課。日干支、占時跟八字排盤同一套（晚子時、真太陽時依流派）；月將依 liuren.yuejiang。"""
    from fortune.bazi import engine as E
    from fortune.school import resolve as _resolve_school
    school = school or _resolve_school()
    if not birth.has_time:
        raise NeedsHour("大六壬要用時辰起課（占時），請補上時間；想占一件事，就填問事當下的日期與時間")
    rules = school.liuren
    bc = E.cast(birth, school=school)
    day, hour = bc.pillars["day"], bc.pillars["hour"]
    ds, db, hb = STEMS.index(day.stem), BRANCHES.index(day.branch), BRANCHES.index(hour.branch)
    clock = birth.clock_dt
    if rules.yuejiang == "jie":
        yji = yuejiang_by_jie(clock, BRANCHES.index(bc.pillars["month"].branch), bc.month_term, bc.term_window)
    else:
        yji = yuejiang_by_zhongqi(clock)
    ke = cast_ke(ds, db, hb, yji["branch"], rules.guiren)
    warnings = [w for w in bc.warnings if any(k in w for k in ("晚子時", "日光節約", "真太陽時", "時柱"))]
    kind = "中氣" if yji["basis"] == "zhongqi" else "節"
    for name, at in ((yji["term"], yji["term_at"]), (yji["next_term"], yji["next_at"])):
        gap = abs((clock - at).total_seconds()) / 60
        if gap < 60:
            warnings.append(f"起課時刻距離{kind}「{name}」（{at:%m-%d %H:%M}）只有 {gap:.0f} 分鐘：月將在這一刻換將，"
                            f"時間差幾分鐘月將就不同，請確認時間")
    ref = bc.true_solar_dt or clock
    return LiurenChart(ke=ke, clock=clock, ref=ref, solar_correction_min=bc.solar_correction_min,
                       day_gz=day.gz, hour_gz=hour.gz, yuejiang=yji, late_zi=bc.late_zi, warnings=warnings)
