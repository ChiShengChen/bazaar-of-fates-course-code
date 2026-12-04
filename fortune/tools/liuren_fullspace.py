"""大六壬全空間比對（12-7）：60 日 × 12 占時 × 12 月將 = 8640 課，一課不漏跑一遍。

用法：
  python -m fortune.tools.liuren_fullspace              # 本引擎自洽檢查；有裝 kinliuren 再逐課比對
  python -m fortune.tools.liuren_fullspace --show 5     # 每種課體列出前 5 個跟 kinliuren 不一樣的課
  python -m fortune.tools.liuren_fullspace --json
需要（比對才要）：pip install -e ".[liuren-oracle]"（kinliuren，MIT，純 Python）。不裝也能跑本引擎的部分。

兩部分：
1. 本引擎自洽（不用任何套件）：三傳與課體只能由「日干支＋月將與占時的差」決定（720 種），換占時不能變；
   各課體出現幾課、涉害深淺相等時取孟／取仲／綴瑕各幾次，數字固定，規則一改就會變。
2. 對 kinliuren：四課、十二天將（兩種貴人表各對一次：kinliuren 的 result(0)／result(1)）、三傳、初傳，
   依課體分類統計；另外統計 kinliuren 自己在同一課換占時答案會不會變（它自己不一致的課，差異不能算在我們頭上）。
移植自主專案 scripts/liuren_fullspace_check.py。
"""

from __future__ import annotations

import json
import sys
import time
from collections import Counter, defaultdict
from typing import Any

from fortune.bazi.engine import BRANCHES, STEMS
from fortune.liuren import engine as L

_YJ_TERM = {b: name for name, b in L.ZHONGQI_JIANG.items()}        # 月將 → 中氣名（kinliuren 用節氣名找月將）


def all_courses(table: str = "niuyang"):
    """(干支序 0–59, 占時, 月將, Ke) 全部 8640 個。"""
    for g in range(60):
        for hb in range(12):
            for yj in range(12):
                yield g, hb, yj, L.cast_ke(g % 10, g % 12, hb, yj, table)


def self_check() -> dict[str, Any]:
    """本引擎自洽：不需要任何外部套件。"""
    fam: Counter = Counter()
    ties: Counter = Counter()
    by_class: dict[tuple[int, int], set] = defaultdict(set)
    gen_ok = True
    for table in ("niuyang", "yangniu"):
        for g, hb, yj, k in all_courses(table):
            if table == "niuyang":
                fam[k.family] += 1
                for n in k.notes:
                    if "涉害深淺相等" in n:
                        ties[n.split("，")[1].split("：")[0]] += 1
            by_class[(g, k.shift)].add((k.kind, tuple(k.chuan)))          # 兩種貴人表的三傳也必須一樣
            gen_ok &= sorted(k.generals.values()) == sorted(L.GENERALS) and k.generals[k.guiren] == "貴人"
    unstable = sum(1 for v in by_class.values() if len(v) > 1)
    return {"cases": 8640, "classes": len(by_class), "unstable_classes": unstable, "families": dict(fam.most_common()),
            "shehai_ties": dict(ties), "generals_ok": gen_ok,
            "ok": unstable == 0 and len(by_class) == 720 and gen_ok and sum(fam.values()) == 8640}


def oracle_check(show: int = 0) -> dict[str, Any]:
    """逐課對 kinliuren。沒裝會丟 ImportError。"""
    from kinliuren import kinliuren as KL
    n = tried = comparable = agree3 = agree1 = 0
    skipped: Counter = Counter()
    gen_bad = {"niuyang": 0, "yangniu": 0}
    course_bad = 0
    by_kind: dict[str, Counter] = defaultdict(Counter)
    examples: dict[str, list] = defaultdict(list)
    theirs_by_class: dict[tuple[int, int], set] = defaultdict(set)
    rows = []
    mislabel = Counter()
    for g, hb, yj, k in all_courses("niuyang"):
        n += 1
        ds, db = g % 10, g % 12
        day_gz = STEMS[ds] + BRANCHES[db]
        hour_gz = STEMS[(ds % 5 * 2 + hb) % 10] + BRANCHES[hb]
        try:
            lr = KL.Liuren(_YJ_TERM[yj], "正", day_gz, hour_gz)
            th = lr.result(0)
            g2 = lr.guiren_order_list(1)
        except Exception as e:  # noqa: BLE001 — kinliuren 在少數課會自己出錯
            skipped[type(e).__name__] += 1
            continue
        tried += 1
        t4 = [th["四課"][x][0] for x in ("一課", "二課", "三課", "四課")]
        o4 = [BRANCHES[c.upper] + c.lower for c in k.courses]
        if t4 != o4:
            course_bad += 1
            skipped["四課不同"] += 1
            continue
        comparable += 1
        t_gen = dict(zip(th["天地盤"]["天盤"], th["天地盤"]["天將"]))
        if any(t_gen.get(BRANCHES[b]) != L.GENERAL_SHORT[L.GENERALS.index(x)] for b, x in k.generals.items()):
            gen_bad["niuyang"] += 1
        k2 = L.cast_ke(ds, db, hb, yj, "yangniu")
        if any(g2.get(BRANCHES[b]) != L.GENERAL_SHORT[L.GENERALS.index(x)] for b, x in k2.generals.items()):
            gen_bad["yangniu"] += 1
        t3 = [th["三傳"][x][0] for x in ("初傳", "中傳", "末傳")]
        ok = t3 == k.transmissions
        agree3 += ok
        agree1 += t3[0] == k.transmissions[0]
        by_kind[k.family]["total"] += 1
        by_kind[k.family]["agree"] += ok
        theirs_by_class[(g, k.shift)].add(tuple(t3))
        label = th["格局"][0]
        if label == "返吟" and k.shift != 6:
            mislabel["kinliuren 標返吟、但月將與占時不相沖"] += 1
        if label == "伏吟" and k.shift != 0:
            mislabel["kinliuren 標伏吟、但月將與占時不同支"] += 1
        rows.append(((g, k.shift), ok))
        if not ok and len(examples[k.family]) < show:
            examples[k.family].append({"day": day_gz, "hour": BRANCHES[hb], "yuejiang": BRANCHES[yj], "kinliuren": th["格局"],
                                       "kinliuren_chuan": "".join(t3), "ours": k.kind, "ours_chuan": "".join(k.transmissions), "notes": k.notes})
    unstable = {c for c, v in theirs_by_class.items() if len(v) > 1}
    stable_rows = [ok for c, ok in rows if c not in unstable]
    return {
        "cases": n, "comparable": comparable, "skipped": dict(skipped),
        "tried": tried, "courses_agree": tried - course_bad,
        "generals_mismatch": gen_bad,
        "chuan_agree": agree3, "chu_agree": agree1,
        "by_kind": {k: {"agree": c["agree"], "total": c["total"]} for k, c in sorted(by_kind.items(), key=lambda kv: -kv[1]["total"])},
        "kinliuren_unstable_classes": len(unstable),
        "agree_where_kinliuren_stable": [sum(stable_rows), len(stable_rows)],
        "kinliuren_mislabels": dict(mislabel),
        "examples": examples,
    }


def _pct(a: int, b: int) -> str:
    return f"{a / max(1, b):.1%}"


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    if "--help" in argv or "-h" in argv:
        print(__doc__)
        return 0
    show = int(argv[argv.index("--show") + 1]) if "--show" in argv else 0
    t0 = time.time()
    me = self_check()
    t1 = time.time()
    try:
        ok_ = oracle_check(show)
    except ImportError:
        ok_ = None
    t2 = time.time()
    if "--json" in argv:
        print(json.dumps({"self_check": me, "kinliuren": ok_, "seconds": {"self": round(t1 - t0, 2), "kinliuren": round(t2 - t1, 2)}},
                         ensure_ascii=False, indent=2, default=str))
    else:
        print(f"【本引擎自洽】{me['cases']} 課（兩種貴人表各一次）→ 三傳只由日干支＋月將占時差決定：{me['classes']} 種，"
              f"換占時答案會變的 {me['unstable_classes']} 種；十二天將每課齊全：{'是' if me['generals_ok'] else '否'}（{t1 - t0:.1f} 秒）")
        print("  課體分布：" + "、".join(f"{k} {v}" for k, v in me["families"].items()))
        print("  涉害深淺相等：" + ("、".join(f"{k} {v} 次" for k, v in me["shehai_ties"].items()) or "無") + "（綴瑕沒出現就不會列）")
        if ok_ is None:
            print("\n【對 kinliuren】沒裝 kinliuren，略過。要比對：pip install -e \".[liuren-oracle]\"")
        else:
            o = ok_
            c = o["comparable"]
            print(f"\n【對 kinliuren】{o['cases']} 課，可比 {c}（kinliuren 自己出錯略過：{o['skipped'] or '無'}）（{t2 - t1:.1f} 秒）")
            print(f"  四課一致 {o['courses_agree']}/{o['tried']}；十二天將不一致：貴人表甲戊庚牛羊 {o['generals_mismatch']['niuyang']} 課、甲羊戊庚牛 {o['generals_mismatch']['yangniu']} 課")
            print(f"  三傳一致 {o['chuan_agree']}/{c}（{_pct(o['chuan_agree'], c)}）；初傳一致 {o['chu_agree']}/{c}（{_pct(o['chu_agree'], c)}）")
            for k, v in o["by_kind"].items():
                print(f"    {k:　<5} {v['agree']:5d}/{v['total']:5d}  {_pct(v['agree'], v['total'])}")
            s, t = o["agree_where_kinliuren_stable"]
            print(f"  kinliuren 自己不一致：720 種課裡有 {o['kinliuren_unstable_classes']} 種，換個占時三傳就變；"
                  f"扣掉這些，三傳一致 {s}/{t}（{_pct(s, t)}）")
            for k, v in o["kinliuren_mislabels"].items():
                print(f"  {k}：{v} 課")
            for kind, ex in o["examples"].items():
                print(f"\n  == {kind} 不一致（前 {len(ex)} 個）")
                for e in ex:
                    print(f"    {e['day']}日 {e['hour']}時 {e['yuejiang']}將：kinliuren {'・'.join(e['kinliuren'])} {e['kinliuren_chuan']}；"
                          f"本引擎 {e['ours']} {e['ours_chuan']} {'；'.join(e['notes'])}")
    bad_oracle = ok_ is not None and (ok_["courses_agree"] != ok_["tried"] or any(ok_["generals_mismatch"].values()))
    return 0 if me["ok"] and not bad_oracle else 1


if __name__ == "__main__":
    sys.exit(main())
