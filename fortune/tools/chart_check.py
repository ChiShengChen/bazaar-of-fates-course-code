"""排盤驗收（4-2）— 拿標準命例逐格比對引擎排出的盤，對不上的自動列出。

用法：python -m fortune.tools.chart_check [tests/cases/standard_cases.yaml] [--json]
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

import yaml

from fortune.birth import BirthInput
from fortune.config import ROOT

DEFAULT = ROOT / "tests" / "cases" / "standard_cases.yaml"


def run_case(case: dict) -> dict:
    from fortune.bazi import engine as B
    from fortune.ziwei import engine as Z
    from fortune.ziwei.engine import NeedsBirthTime

    from fortune.school import resolve as _resolve_school
    birth = BirthInput.model_validate(case["birth"])
    school = _resolve_school(case.get("school"), case.get("overrides"))
    exp = case.get("expect", {})
    diffs: list[dict] = []
    got: dict = {}

    if "bazi" in exp:
        c = B.cast(birth, school=school)
        got["bazi"] = {k: p.gz for k, p in c.pillars.items()}
        for k, want in exp["bazi"].items():
            if k in ("year", "month", "day", "hour"):
                have = got["bazi"].get(k, "（無）")
                if have != want:
                    diffs.append({"system": "bazi", "field": k, "want": want, "got": have})
            elif k == "strength":
                have = c.strength["label"].split("（")[0]
                if have != want:
                    diffs.append({"system": "bazi", "field": k, "want": want, "got": have})
    if "ziwei" in exp:
        try:
            z = Z.cast(birth, school=school)
            life = z.palace("命宮")
            got["ziwei"] = {"life_branch": z.life_branch, "body_branch": z.body_branch, "five_class": z.five_class,
                            "life_major": life.major, "ziwei_branch": next(p.branch for p in z.palaces if "紫微" in p.major)}
            for k, want in exp["ziwei"].items():
                have = got["ziwei"].get(k)
                if k == "life_major":
                    if sorted(have) != sorted(want):
                        diffs.append({"system": "ziwei", "field": k, "want": want, "got": have})
                elif k == "palace":            # {宮名: [星…]} 子集合比對
                    for pname, stars in want.items():
                        p = z.palace(pname)
                        have_stars = p.major + p.lucky + p.unlucky + p.other
                        missing = [s for s in stars if s not in have_stars]
                        if missing:
                            diffs.append({"system": "ziwei", "field": f"palace.{pname}", "want": stars, "got": have_stars})
                elif have != want:
                    diffs.append({"system": "ziwei", "field": k, "want": want, "got": have})
        except NeedsBirthTime:
            if exp["ziwei"] != "needs_birth_time":
                diffs.append({"system": "ziwei", "field": "cast", "want": exp["ziwei"], "got": "needs_birth_time"})
            got["ziwei"] = "needs_birth_time"
    if "xingming" in exp:
        from fortune.xingming import engine as N
        nc = N.analyze(birth.full_name or "", N.Rules(**school.xingming.model_dump()))
        got["xingming"] = {"strokes": [c.strokes for c in nc.chars], "sancai": nc.sancai,
                           **{N.GRID_IDS[k]: g.number for k, g in nc.grids.items()}}
        for k, want in exp["xingming"].items():
            have = got["xingming"].get(k)
            if have != want:
                diffs.append({"system": "xingming", "field": k, "want": want, "got": have})
    if "meihua" in exp:
        from fortune.meihua import engine as MH
        try:
            m = MH.cast(birth, MH.Rules(**school.meihua.model_dump()))
            got["meihua"] = {"lunar": m.lunar["text"], "upper_sum": m.numbers["upper_sum"], "lower_sum": m.numbers["lower_sum"],
                             "upper": m.upper, "lower": m.lower, "moving": m.moving, "ben": m.ben.name, "hu": m.hu.name,
                             "bian": m.bian.name, "ti": m.ti, "yong": m.yong, "relation": m.rel_ben["label"]}
            for k, want in (exp["meihua"] if isinstance(exp["meihua"], dict) else {}).items():
                have = got["meihua"].get(k)
                if have != want:
                    diffs.append({"system": "meihua", "field": k, "want": want, "got": have})
            if exp["meihua"] == "needs_birth_time":
                diffs.append({"system": "meihua", "field": "cast", "want": "needs_birth_time", "got": m.ben.name})
        except MH.NeedsBirthHour:
            got["meihua"] = "needs_birth_time"
            if exp["meihua"] != "needs_birth_time":
                diffs.append({"system": "meihua", "field": "cast", "want": exp["meihua"], "got": "needs_birth_time"})
    if "astrology" in exp:                       # 西洋占星（12-6）：黃經比對有容許誤差（度），其餘逐項相等
        from fortune.astrology import engine as A
        n = A.natal(birth.with_geo(), house_system=school.astrology.house_system)
        ang = {"asc": n.asc, "mc": n.mc}
        got["astrology"] = {
            "utc": n.utc.strftime("%Y-%m-%d %H:%M"), "house_system": n.house_system if n.has_houses else None, "missing": n.missing,
            "lon": {**{p.key: round(p.lon, 4) for p in n.planets}, **{k: round(v, 4) for k, v in ang.items() if v is not None}},
            "sign": {**{p.key: p.sign for p in n.planets}, **{k: (A.sign_of(v) if v is not None else None) for k, v in ang.items()}},
            "house": {p.key: p.house for p in n.planets}, "cusps": {h.num: round(h.cusp, 4) for h in n.houses},
            "aspects": {a.id: a.type for a in n.aspects}, "retrograde": [p.key for p in n.planets if p.retrograde],
        }
        tol = float(exp["astrology"].get("tolerance", 0.01))
        for k, want in exp["astrology"].items():
            have = got["astrology"].get(k)
            if k == "tolerance":
                continue
            if k in ("lon", "cusps"):
                for name, w in want.items():
                    h = have.get(name)
                    if h is None or abs((h - w + 180) % 360 - 180) > tol:
                        diffs.append({"system": "astrology", "field": f"{k}.{name}", "want": f"{w}（±{tol}°）", "got": h})
            elif k in ("sign", "house", "aspects"):
                for name, w in want.items():
                    if have.get(name) != w:
                        diffs.append({"system": "astrology", "field": f"{k}.{name}", "want": w, "got": have.get(name)})
            elif k == "retrograde":
                if sorted(have) != sorted(want):
                    diffs.append({"system": "astrology", "field": k, "want": want, "got": have})
            elif have != want:
                diffs.append({"system": "astrology", "field": k, "want": want, "got": have})
    if "xiaoliuren" in exp:                       # 小六壬（12-2 加映）：農曆月日、時辰、三宮、本課
        from fortune.xiaoliuren import engine as XL
        xc = XL.cast(birth, school=school)
        got["xiaoliuren"] = {"lunar": xc.lunar["text"], "hour": xc.hour_branch, "path": [p.name for p in xc.path],
                             "result": xc.result.name if xc.result else None, "candidates": [x["palace"] for x in xc.candidates] or None}
        for k, want in exp["xiaoliuren"].items():
            have = got["xiaoliuren"].get(k)
            if have != want:
                diffs.append({"system": "xiaoliuren", "field": k, "want": want, "got": have})
    if "liuren" in exp:                                        # 大六壬（12-7）
        from fortune.liuren import engine as LR
        try:
            lc = LR.cast(birth, school=school)
            k = lc.ke
            got["liuren"] = {"day": lc.day_gz, "yuejiang": LR.BRANCHES[k.yj], "occupy": LR.BRANCHES[k.hb],
                             "courses": [LR.BRANCHES[c.upper] for c in k.courses], "kind": k.family, "men": k.men,
                             "chuan": k.transmissions, "guiren": LR.BRANCHES[k.guiren], "generals": [k.generals[x] for x in k.chuan]}
        except LR.NeedsHour:
            got["liuren"] = "needs_birth_time"
        if exp["liuren"] == "needs_birth_time" or got["liuren"] == "needs_birth_time":
            if exp["liuren"] != got["liuren"]:
                diffs.append({"system": "liuren", "field": "cast", "want": exp["liuren"], "got": got["liuren"]})
        else:
            for k_, want in exp["liuren"].items():
                have = got["liuren"].get(k_)
                if have != want:
                    diffs.append({"system": "liuren", "field": k_, "want": want, "got": have})
    return {"id": case["id"], "title": case.get("title", ""), "note": case.get("note", ""), "ok": not diffs, "diffs": diffs, "got": got}


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    if "--help" in argv or "-h" in argv:
        print(__doc__)
        return 0
    path = Path(next((a for a in argv if not a.startswith("--")), DEFAULT))
    cases = yaml.safe_load(path.read_text(encoding="utf-8"))
    results = [run_case(c) for c in cases]
    if "--json" in argv:
        print(json.dumps(results, ensure_ascii=False, indent=2))
    else:
        for r in results:
            mark = "✓" if r["ok"] else "✗"
            print(f"{mark} {r['id']}  {r['title']}")
            for d in r["diffs"]:
                print(f"    {d['system']}.{d['field']}: 期望 {d['want']}，實得 {d['got']}")
            if not r["ok"] and r["note"]:
                print(f"    提示：{r['note']}")
        bad = sum(1 for r in results if not r["ok"])
        print(f"\n{len(results) - bad}/{len(results)} 命例通過")
    return 0 if all(r["ok"] for r in results) else 1


if __name__ == "__main__":
    sys.exit(main())
