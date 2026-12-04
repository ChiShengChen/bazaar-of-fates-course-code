"""命令列：
  python -m fortune                 啟動網站（http://localhost:8000）
  python -m fortune cast 1990-06-15 14:30 female   在終端機直接排盤
  python -m fortune reading bazi 1990-06-15 14:30 female
  python -m fortune name 陳美玲 1990-06-15 14:30 女    姓名學（五格、三才、81 數理、配八字喜用）
  python -m fortune reading xingming 陳美玲 1990-06-15 14:30 女
  python -m fortune meihua 1990-06-15 14:30 女     梅花易數（年月日時起卦：本卦、互卦、變卦、體用生剋）
  python -m fortune reading meihua 1990-06-15 14:30 女
  python -m fortune astro 1990-06-15 14:30 女 台北 小美   西洋占星本命盤（行星、上升、天頂、宮位、相位）
  python -m fortune reading astrology 1990-06-15 14:30 女 台北
  python -m fortune xiaoliuren 1990-06-15 14:30 女    小六壬（以輸入的日期時間起課：月上、日上、時上；--school／--late-zi next_day 換流派）
  python -m fortune reading xiaoliuren 1990-06-15 14:30 女
  python -m fortune liuren 1990-06-15 14:30 女   大六壬（月將、天地盤、四課、九宗門、三傳、天將）；占事就填問事當下的時間
  python -m fortune reading liuren 1990-06-15 14:30 女
  python -m fortune bot             啟動 Telegram 機器人（需 TELEGRAM_BOT_TOKEN）
"""

from __future__ import annotations

import sys


def _birth(args: list[str]):
    """參數順序不拘：日期（1990-06-15）、時間（14:30）、性別（男/女/male/female）、姓名（中文，姓名學用）。"""
    from fortune.birth import BirthInput
    genders = ("male", "female", "男", "女")
    d = next(a for a in args if a[:4].isdigit() and "-" in a)
    t = next((a for a in args if ":" in a), None)
    g = next((a for a in args if a in genders), None)
    n = next((a for a in args if a not in genders and any("一" <= ch <= "鿿" for ch in a)), None)
    return BirthInput(birth_date=d, birth_time=t, gender=g, longitude=121.5, full_name=n)


def _astro_birth(args: list[str]):
    """西洋占星（12-6）：日期、時間、性別，再加出生地（城市表查得到的名字，例：台北、Tokyo）與稱呼，順序不拘。
    上升與宮位要緯度，所以出生地交給 with_geo() 補經緯度與時區（含台灣日光節約時間）；沒給出生地就當台北（同上面的經度 121.5）。"""
    from fortune.birth import BirthInput
    from fortune.geo import lookup
    genders = ("male", "female", "男", "女")
    d = next(a for a in args if a[:4].isdigit() and "-" in a)
    t = next((a for a in args if ":" in a), None)
    g = next((a for a in args if a in genders), None)
    rest = [a for a in args if a not in (d, t, g)]
    place = next((a for a in rest if lookup(a)), "台北")
    name = next((a for a in rest if a != place), None)
    return BirthInput(name=name, birth_date=d, birth_time=t, gender=g, place=place).with_geo()


def main(argv: list[str] | None = None) -> None:
    argv = sys.argv[1:] if argv is None else argv
    cmd = argv[0] if argv else "serve"
    if cmd == "serve":
        import uvicorn
        from fortune.config import get_settings
        from fortune.reading.providers import resolve
        s = get_settings()
        p = resolve()
        print(f"→ AI 命理師啟動：http://localhost:{s.listen_port}  （解讀後端：{p.label + '・' + p.model if p.ready else 'mock 離線模式'}）")
        uvicorn.run("fortune.api.main:app", host=s.api_host, port=s.listen_port, reload="--reload" in argv)
    elif cmd == "cast":
        from fortune.chart import cast
        from fortune.ziwei.engine import NeedsBirthTime
        b = _birth(argv[1:])
        print(cast("bazi", b).facts_text())
        try:
            print("\n" + cast("ziwei", b).facts_text())
        except NeedsBirthTime as e:
            print("\n紫微需要時辰；候選命宮：")
            for c in e.candidates:
                print(f"  {c['hour_branch']}時 {c['clock']} → 命宮{c['life_branch']} {'、'.join(c['life_major'])}")
    elif cmd == "name":
        from fortune.chart import cast
        from fortune.xingming.engine import NameInputError
        try:
            print(cast("xingming", _birth(argv[1:])).facts_text())
        except NameInputError as e:
            print(f"姓名學：{e}")
    elif cmd == "meihua":
        from fortune.chart import cast
        from fortune.meihua.engine import NeedsBirthHour
        try:
            print(cast("meihua", _birth(argv[1:])).facts_text())
        except NeedsBirthHour as e:
            print(f"梅花易數：{e}")
    elif cmd == "astro":
        from fortune.chart import cast
        print(cast("astrology", _astro_birth(argv[1:])).facts_text())
    elif cmd == "reading" and argv[1:2] == ["astrology"]:
        from fortune.reading.report import make_reading
        r, _ = make_reading("astrology", _astro_birth(argv[2:]))
        for s in r.sections:
            print(f"\n## {s.title}（{s.direction}）\n{s.text}\n依據：{', '.join(s.evidence)}\n知識卡：{', '.join(s.cards) or '無'}")
        print("\n查核：", r.checks["summary"])
    elif cmd in ("xiaoliuren", "xlr"):
        # 小六壬（12-2 加映）：事實列表；--school 名稱、--late-zi next_day 可以單次換流派，看「另一派」怎麼落
        from fortune.chart import cast
        from fortune.school import resolve
        rest = argv[1:]
        opt = lambda k: rest[rest.index(k) + 1] if k in rest and rest.index(k) + 1 < len(rest) else None  # noqa: E731
        ov = {"xiaoliuren": {"late_zi": opt("--late-zi")}} if opt("--late-zi") else None
        args = [a for i, a in enumerate(rest) if not a.startswith("--") and (i == 0 or rest[i - 1] not in ("--school", "--late-zi"))]
        print(cast("xiaoliuren", _birth(args), school=resolve(opt("--school"), ov)).facts_text())
    elif cmd == "liuren":                          # 大六壬（12-7）
        from fortune.chart import cast
        from fortune.liuren.engine import NeedsHour
        try:
            print(cast("liuren", _birth(argv[1:])).facts_text())
        except NeedsHour as e:
            print(f"大六壬：{e}")
    elif cmd == "reading":
        from fortune.reading.report import make_reading
        system = argv[1]
        r, _ = make_reading(system, _birth(argv[2:]))
        for s in r.sections:
            print(f"\n## {s.title}（{s.direction}）\n{s.text}\n依據：{', '.join(s.evidence)}\n知識卡：{', '.join(s.cards) or '無'}")
        print("\n查核：", r.checks["summary"])
    elif cmd == "bot":
        from fortune.bot.telegram import run
        run()
    else:
        print(__doc__)


if __name__ == "__main__":
    main()
