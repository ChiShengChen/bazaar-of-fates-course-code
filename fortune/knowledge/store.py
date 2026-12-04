"""知識卡倉庫 — 讀 cards/*.md，依命盤事實挑出相關的卡（5-1、5-2）。"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from functools import lru_cache
from pathlib import Path

import yaml

from fortune.chart import ChartData
from fortune.config import get_settings


@dataclass
class Card:
    id: str
    name: str
    type: str
    system: str
    keywords: list[str]
    source: str
    body: str                       # frontmatter 之後的 Markdown
    sections: dict[str, str] = field(default_factory=dict)   # 意義/正面/負面/常見組合/出處

    def brief(self) -> str:
        """給 AI 讀的精簡版：意義＋正面＋負面。"""
        parts = [f"【{self.id}】{self.name}（{self.type}）"]
        for k in ("意義", "正面", "負面", "常見組合"):
            if k in self.sections:
                parts.append(f"{k}：{self.sections[k].strip()}")
        return "\n".join(parts)

    def as_dict(self) -> dict:
        return {"id": self.id, "name": self.name, "type": self.type, "system": self.system,
                "keywords": self.keywords, "source": self.source, "sections": self.sections, "body": self.body}


_FM = re.compile(r"^---\s*\n(.*?)\n---\s*\n(.*)$", re.S)


def parse_card(path: Path) -> Card:
    text = path.read_text(encoding="utf-8")
    m = _FM.match(text)
    if not m:
        raise ValueError(f"{path.name}: 缺少 frontmatter")
    meta = yaml.safe_load(m.group(1)) or {}
    body = m.group(2)
    sections: dict[str, str] = {}
    for sec in re.split(r"^## ", body, flags=re.M)[1:]:
        title, _, content = sec.partition("\n")
        sections[title.strip()] = content.strip()
    kws = meta.get("keywords") or [meta.get("name", "")]
    return Card(id=str(meta["id"]), name=str(meta.get("name", "")), type=str(meta.get("type", "")),
                system=str(meta.get("system", "")), keywords=[str(k) for k in kws],
                source=str(meta.get("source", "")), body=body, sections=sections)


@lru_cache
def load_cards(cards_dir: str | None = None) -> dict[str, Card]:
    d = Path(cards_dir) if cards_dir else get_settings().cards_dir
    cards: dict[str, Card] = {}
    for p in sorted(d.glob("*.md")):
        c = parse_card(p)
        cards[c.id] = c
    return cards


def get_card(card_id: str) -> Card | None:
    return load_cards().get(card_id)


def select_cards(chart: ChartData, limit: int = 30) -> list[Card]:
    """依命盤事實的 value/note 裡出現的關鍵字，挑出這張盤用得到的卡。
    八字：十神與旺衰；紫微：命宮／夫妻／官祿／財帛／遷移／福德的主星、吉煞、四化、自化，以及來因宮；姓名學：五格、數理、三才、八字配合。"""
    cards = [c for c in load_cards().values() if c.system == chart.system]
    if chart.system == "bazi":
        text = " ".join(f.value + " " + f.note for f in chart.facts
                        if (f.group in ("十神", "旺衰", "神煞") and f.id != "bazi.gods.absent") or f.id in ("bazi.dayun.current", "bazi.liunian.current")
                        or f.id.startswith("bazi.liunian.") or f.id in ("bazi.changsheng.day", "bazi.changsheng.month"))
    elif chart.system == "xingming":
        text = " ".join(f.label + " " + f.value + " " + f.note for f in chart.facts if f.group != "筆畫")
    elif chart.system == "meihua":           # 梅花：體用、互變、流年的生剋關係，加上盤上出現的八卦（體、用、互、變）
        text = " ".join(f.label + " " + f.value + " " + f.note for f in chart.facts if f.group in ("卦", "體用", "流年"))
    elif chart.system == "astrology":
        # 西洋占星：十顆行星、行星與上升／天頂所在的星座、六段會看的四個宮（一、二、七、十）、盤上出現的相位種類
        p = chart.payload
        signs = [x["sign"] for x in p["planets"]] + ([p["angles"]["asc"]["sign"], p["angles"]["mc"]["sign"]] if p.get("angles") else [])
        text = " ".join([x["name"] for x in p["planets"]] + [s + "座" for s in signs] + [a["name"] for a in p["aspects"]])
        text += " 第一宮 第二宮 第七宮 第十宮" if p.get("angles") else ""
    elif chart.system == "xiaoliuren":
        # 小六壬：只挑三步實際落到的宮（月上、日上、時上），數的過程經過的宮不算
        text = " ".join(f.value for f in chart.facts if f.id.startswith("xiaoliuren.step."))
    elif chart.system == "liuren":
        # 大六壬：課體（九宗門）、四課與三傳乘的天將、三傳的六親；十二天將全表不算（不然十二張卡全進來）
        text = " ".join(f.value + " " + f.note for f in chart.facts
                        if f.id == "liuren.kind" or f.id.startswith(("liuren.ke.", "liuren.chuan.")) or f.id == "liuren.guiren")
    else:
        keys = ("ziwei.palace.命宮", "ziwei.palace.夫妻宮", "ziwei.palace.官祿宮", "ziwei.palace.財帛宮",
                "ziwei.palace.遷移宮", "ziwei.palace.福德宮", "ziwei.daxian.current", "ziwei.body_palace", "ziwei.laiyin_palace")
        text = " ".join(f.value + " " + f.note for f in chart.facts
                        if f.id in keys or f.group in ("四化", "自化") or f.id.startswith("ziwei.liunian."))
        text += " 命宮 夫妻宮 官祿宮 財帛宮 遷移宮 福德宮"
        if any(f.id == "ziwei.laiyin_palace" for f in chart.facts):
            text += " 來因宮"                    # 來因宮落在哪一宮（例「在交友宮（庚辰）」）也一起挑進來
    hits: list[tuple[int, Card]] = []
    for c in cards:
        n = sum(text.count(k) for k in c.keywords if k)
        if n:
            hits.append((n, c))
    # 擴充包・知識卡（調候、月令格局、紫微格局）：另看「格局」組與 bazi.tiaohou 事實，命中的 tiaohou.／geju.／zwgeju. 卡
    # 排在最前面、另外加名額（不佔 limit，不擠掉原本的卡）；上面十神、主星等卡的計分不變。
    addon = (("tiaohou.", "geju.", "zwgeju."),
             " ".join(f.value + " " + f.note for f in chart.facts if f.group == "格局" or f.id == "bazi.tiaohou"))
    for c in cards:
        if c.id.startswith(addon[0]) and all(c is not h for _, h in hits) and any(k and k in addon[1] for k in c.keywords):
            hits.append((1, c))
    hits = [(n + 1000 if c.id.startswith(addon[0]) else n, c) for n, c in hits]
    limit += sum(1 for _, c in hits if c.id.startswith(addon[0]))
    hits.sort(key=lambda x: -x[0])
    return [c for _, c in hits[:limit]]
