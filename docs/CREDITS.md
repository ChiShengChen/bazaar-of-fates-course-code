# 引用與致謝

課程版的排盤引擎全部是本 repo 的原生實作；下面的開源專案用來**互證**（測試）、**加值**（可選安裝）或**參考規則**。
可選套件：`pip install -e ".[oracles]"`，不裝不影響排盤與解讀。

| 專案 | 授權 | 怎麼用 |
|---|---|---|
| [6tail/lunar-python](https://github.com/6tail/lunar-python) | MIT | **互證**：`python -m fortune.tools.oracle_check` 與 `tests/test_oracles.py` 拿它驗四柱（含晚子時）、節氣時刻、胎元、命宮、大運；400 個隨機生辰全部一致。**加值（可選）**：八字頁的黃曆區塊（二十八宿、建除、彭祖百忌、吉神凶煞、宜忌、方位、胎息；原始文字為簡體，以靜態對照表 `fortune/bazi/almanac_zh_tw.py`（OpenCC s2twp 產生＋命理詞彙修正）轉為繁體）。 |
| [SylarLong/iztro](https://github.com/SylarLong/iztro) via [x-haose/x-iztro](https://pypi.org/project/x-iztro/)（Rust 移植） | MIT | **互證**：驗紫微命宮、身宮、五行局、十四主星與十八輔煞星的宮位；400 個隨機生辰全部一致。**加值（可選）**：星曜廟旺利陷、雜曜、格局。 |
| [ephem (PyEphem)](https://rhodesmill.org/pyephem/) | MIT | **執行期**：太陽視黃經 → 二十四節氣精確時刻（對照官方年曆與 ephem 內建分至點到秒）。 |
| [ephem (PyEphem)](https://rhodesmill.org/pyephem/)（同上） | MIT | **執行期**：西洋占星（12-6）的十顆行星視黃經（太陽直接用節氣的 `sun_longitude`）、地方恆星時（上升、天頂）。 |
| [JPL Horizons](https://ssd.jpl.nasa.gov/horizons/)（NASA JPL） | 公開服務 | **互證（離線存值）**：西洋占星標準命例與 `tests/test_astrology.py` 的行星黃經期望值（地心、視黃經、當日春分點）；引擎實測差 ≤ 2″。 |
| [pyswisseph](https://pypi.org/project/pyswisseph/) / Swiss Ephemeris | AGPL-3.0（雙授權） | **互證（可選，不是依賴）**：`tests/test_astrology.py::test_oracle_swisseph_planets_and_houses` 移植自主專案；沒裝就跳過。 |
| [Unicode Unihan Database](https://www.unicode.org/charts/unihan.html) | Unicode License v3 | **執行期資料**：姓名學的筆畫表 `fortune/xingming/strokes.tsv`（約 2.8 萬字）由 `python -m fortune.tools.build_strokes` 從 Unihan 的 `kRSUnicode`（康熙部首．其餘筆畫）、`kTotalStrokes`（台灣筆畫）、`kTraditionalVariant`（簡化字對應的正體字）產生；康熙筆畫＝部首原形筆畫＋其餘筆畫。 |
| [lunardate](https://pypi.org/project/lunardate/) | GPL-3.0（函式庫） | **執行期**：公曆↔農曆（1900–2100），含閏月旗標。 |
| [ChiShengChen/bazaar-of-fates](https://github.com/ChiShengChen/bazaar-of-fates)（主專案） | — | 旺衰 v2 的規則與加權、城市／台灣日光節約時間表、紫微大限流年的流曜與歲前將前十二神，由主專案移植；主專案另以 kinliuren、kinqimen、Swiss Ephemeris 互證其他系統。 |
| 同上（主專案） | — | 西洋占星：上升、天頂、Placidus 宮頭（`fortune/astro_ext.py`）與相位、容許度、命主星（`fortune/casting/astrology.py`）由主專案移植；標準命例的上升、天頂、宮頭期望值取自主專案（主專案以 Swiss Ephemeris 驗過）。課程版加上天王星、海王星、冥王星。 |
| 主專案（小六壬，12-2 加映） | — | 小六壬的六宮表（五行、方位、吉凶、六神、象、斷語）與起課算法（大安起正月 → 月上起初一 → 日上起子時）由主專案 `fortune/casting/xiaoliuren.py` 移植；主專案的引用表註明起課規則參考 [chxb/jishiyu](https://github.com/chxb/jishiyu)（AGPL-3.0，只參考規則、未複製程式碼）。課程版標準命例為教學推演，並與主專案引擎逐例對照。 |
| [kentang2017/kinliuren](https://github.com/kentang2017/kinliuren) | MIT | **互證（可選，`pip install -e ".[liuren-oracle]"`）**：大六壬 8640 課（60 日 × 12 占時 × 12 月將）逐課比對，`python -m fortune.tools.liuren_fullspace`、`python -m pytest -m fullspace`。kinliuren 0.1.2.9 實測：自己在 3 課出錯（IndexError），其餘 8637 課**四課全部一致、十二天將兩種貴人表全部一致**；**三傳一致 6888 課（79.7%）**，元首課 100%、重審課 98.9%、昴星課 97.9%、遙克課 88.9%，涉害、返吟、八專、別責、知一差得多。差異的來源：kinliuren 在 720 種課裡有 198 種「同一個四課換占時三傳就變」，還把 248 課月將與占時不相沖的標成返吟；扣掉它自己不一致的課，三傳一致 93.9%。這幾類的取法沿用主專案（主專案文件註明以《六壬大全》的九宗門規則為準；課程版沒有再逐條對原典），不以 kinliuren 為準；差異清單 `--show N` 列得出來。 |
| [ChiShengChen/bazaar-of-fates](https://github.com/ChiShengChen/bazaar-of-fates)（主專案）大六壬 | — | 起課規則（`fortune/liuren_ext.py`）、命課與月將取法（`fortune/casting/liuren.py`）、傳神對日干的吉凶（`fortune/engines/liuren/liuren.py`）、全空間比對腳本（`scripts/liuren_fullspace_check.py`）移植到 `fortune/liuren/` 與 `fortune/tools/liuren_fullspace.py`；移植後 8640 課逐課對過主專案的輸出，0 差異。日柱、占時、中氣改用課程自己的曆法。 |
| 中央氣象署／台北市政府曆象表、USNO | 公開資料 | 節氣與分至點的參考時刻；台灣日光節約時間表（1946–1961、1974–1975、1979）。 |

典籍：《淵海子平》《三命通會》《子平真詮》《滴天髓》《窮通寶鑑》（八字）、《紫微斗數全書》《紫微斗數全集》（紫微）、袁天罡《稱骨歌》；姓名學依熊崎健翁五格剖象法通論（81 數理採通行分類，各家在半吉數上有出入）。
大六壬：九宗門的名目與取傳次序見《六壬大全》；天將、六親的象意與課程的吉凶計分為課程編寫（知識卡 `kemen.*`、`tianjiang.*`、`liuqin.*` 的出處欄逐張寫明）。

梅花易數：起卦法（年支數＋農曆月＋農曆日定上卦、再加時辰數定下卦、總數除六取動爻）、先天八卦數、八卦五行、體用與互卦變卦的用法，依舊題宋・邵雍《梅花易數》；八卦的性情與取象（「乾，健也」「乾為天」「乾為首」「乾為馬」等）引自《周易・說卦傳》；六十四卦名與卦序依通行本《周易》。引擎（`fortune/meihua/`）由主專案 `fortune/casting/iching.py`、`fortune/engines/iching/` 移植；移植時發現主專案的六十四卦表把火雷噬嗑（21，上離下震）與雷火豐（55，上震下離）對調，課程版已更正，並在 `tests/test_meihua.py` 逐卦核對卦名與上下卦象。六段解讀的對應與分數、流年對體卦（比照卦氣的課程延伸）、八卦的性格描述為課程編寫。

西洋占星知識卡（`planet.*` `sign.*` `house.*` `aspect.*`，共 39 張）為課程編寫；行星吉凶（木星、金星吉，土星、火星凶）、和諧與不和諧相位之分、古典守護星參照 Ptolemy《Tetrabiblos》卷一，宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，皆為轉述，未引原文。天王星、海王星、冥王星為現代通論。

小六壬：口訣為民間流傳，常見版本互有出入；課程的六宮知識卡（`liugong.*`）不引口訣原文，問事讀法與宜忌為課程依斷語整理。

互證抓到的差異與結論見 `docs/validation-zydx.md`（坊間網站的節氣錯誤）與 `docs/audit-algorithms.md`。
