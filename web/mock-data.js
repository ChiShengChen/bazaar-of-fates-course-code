// 假資料（符合 docs/api.md 契約）— `index.html?mock=1` 時使用，方便離線檢查版面。
// 八字／紫微 ChartData 由 fortune.chart 引擎實際算出（小美 1990-06-15 14:30 台北；小明 1988-11-03 08:10 台中），
// Reading／Synastry／chat／persona／cards 為手寫範例。不要把任何內容寫死進 app.js，一切從資料渲染。
window.MOCK_DATA = {
  "bazi": {
    "system": "bazi",
    "system_zh": "八字",
    "subject": "小美・1990-06-15 14:30・台北",
    "birth": {
      "name": "小美",
      "birth_date": "1990-06-15",
      "birth_time": "14:30:00",
      "gender": "female",
      "place": "台北",
      "longitude": 121.5,
      "tz_offset_hours": 8.0,
      "use_true_solar_time": true
    },
    "cast_at": "2026-10-08T10:00:00",
    "facts": [
      {
        "id": "bazi.pillar.year",
        "group": "四柱",
        "label": "年柱",
        "value": "庚午",
        "note": "金火・馬・藏干 丁、己"
      },
      {
        "id": "bazi.god.year_stem",
        "group": "十神",
        "label": "年柱天干 庚",
        "value": "劫財",
        "note": ""
      },
      {
        "id": "bazi.god.year_branch",
        "group": "十神",
        "label": "年柱地支 午 藏干",
        "value": "丁七殺、己偏印",
        "note": ""
      },
      {
        "id": "bazi.pillar.month",
        "group": "四柱",
        "label": "月柱",
        "value": "壬午",
        "note": "水火・馬・藏干 丁、己"
      },
      {
        "id": "bazi.god.month_stem",
        "group": "十神",
        "label": "月柱天干 壬",
        "value": "傷官",
        "note": ""
      },
      {
        "id": "bazi.god.month_branch",
        "group": "十神",
        "label": "月柱地支 午 藏干",
        "value": "丁七殺、己偏印",
        "note": ""
      },
      {
        "id": "bazi.pillar.day",
        "group": "四柱",
        "label": "日柱",
        "value": "辛亥",
        "note": "金水・豬・藏干 壬、甲"
      },
      {
        "id": "bazi.god.day_branch",
        "group": "十神",
        "label": "日柱地支 亥 藏干",
        "value": "壬傷官、甲正財",
        "note": ""
      },
      {
        "id": "bazi.pillar.hour",
        "group": "四柱",
        "label": "時柱",
        "value": "乙未",
        "note": "木土・羊・藏干 己、丁、乙"
      },
      {
        "id": "bazi.god.hour_stem",
        "group": "十神",
        "label": "時柱天干 乙",
        "value": "偏財",
        "note": ""
      },
      {
        "id": "bazi.god.hour_branch",
        "group": "十神",
        "label": "時柱地支 未 藏干",
        "value": "己偏印、丁七殺、乙偏財",
        "note": ""
      },
      {
        "id": "bazi.day_master",
        "group": "日主",
        "label": "日主",
        "value": "辛金",
        "note": "陰金"
      },
      {
        "id": "bazi.gods.present",
        "group": "十神",
        "label": "命中出現的十神",
        "value": "七殺、偏印、偏財、傷官、劫財、正財",
        "note": ""
      },
      {
        "id": "bazi.gods.absent",
        "group": "十神",
        "label": "命中未出現的十神",
        "value": "比肩、食神、正官、正印",
        "note": ""
      },
      {
        "id": "bazi.strength",
        "group": "旺衰",
        "label": "日主旺衰",
        "value": "身弱（宜生扶）",
        "note": "日主金於午月失令（-2）；年柱天干庚（金）生扶日主（+1）；月柱天干壬（水）耗洩日主（-1）；時柱天干乙（木）耗洩日主（-1）。簡化版旺衰估算，流派間差異大，僅供課程示範"
      },
      {
        "id": "bazi.favourable",
        "group": "旺衰",
        "label": "喜用五行",
        "value": "土、金",
        "note": ""
      },
      {
        "id": "bazi.dayun.1",
        "group": "大運",
        "label": "第1大運",
        "value": "辛巳（3–13 歲，約 1993 年起）",
        "note": "天干比肩、地支本氣正官"
      },
      {
        "id": "bazi.dayun.2",
        "group": "大運",
        "label": "第2大運",
        "value": "庚辰（13–23 歲，約 2003 年起）",
        "note": "天干劫財、地支本氣正印"
      },
      {
        "id": "bazi.dayun.3",
        "group": "大運",
        "label": "第3大運",
        "value": "己卯（23–33 歲，約 2013 年起）",
        "note": "天干偏印、地支本氣偏財"
      },
      {
        "id": "bazi.dayun.4",
        "group": "大運",
        "label": "第4大運",
        "value": "戊寅（33–43 歲，約 2023 年起）",
        "note": "天干正印、地支本氣正財・目前所在"
      },
      {
        "id": "bazi.dayun.current",
        "group": "大運",
        "label": "目前大運",
        "value": "戊寅",
        "note": "正印/正財"
      },
      {
        "id": "bazi.dayun.5",
        "group": "大運",
        "label": "第5大運",
        "value": "丁丑（43–53 歲，約 2033 年起）",
        "note": "天干七殺、地支本氣偏印"
      },
      {
        "id": "bazi.dayun.6",
        "group": "大運",
        "label": "第6大運",
        "value": "丙子（53–63 歲，約 2043 年起）",
        "note": "天干正官、地支本氣食神"
      },
      {
        "id": "bazi.dayun.7",
        "group": "大運",
        "label": "第7大運",
        "value": "乙亥（63–73 歲，約 2053 年起）",
        "note": "天干偏財、地支本氣傷官"
      },
      {
        "id": "bazi.dayun.8",
        "group": "大運",
        "label": "第8大運",
        "value": "甲戌（73–83 歲，約 2063 年起）",
        "note": "天干正財、地支本氣正印"
      },
      {
        "id": "bazi.liunian.2026",
        "group": "流年",
        "label": "2026 流年",
        "value": "丙午・正官/七殺",
        "note": "流年五行 火火，對喜用 土、金 而言：非喜用・今年"
      },
      {
        "id": "bazi.liunian.2027",
        "group": "流年",
        "label": "2027 流年",
        "value": "丁未・七殺/偏印",
        "note": "流年五行 火土，對喜用 土、金 而言：部分喜用"
      },
      {
        "id": "bazi.liunian.2028",
        "group": "流年",
        "label": "2028 流年",
        "value": "戊申・正印/劫財",
        "note": "流年五行 土金，對喜用 土、金 而言：喜用到位"
      },
      {
        "id": "bazi.liunian.current",
        "group": "流年",
        "label": "今年流年",
        "value": "丙午",
        "note": ""
      },
      {
        "id": "bazi.relations",
        "group": "刑沖合會",
        "label": "盤內合沖",
        "value": "年柱庚與時柱乙天干五合（合金）、年柱午與時柱未六合、月柱午與時柱未六合",
        "note": ""
      }
    ],
    "payload": {
      "pillars": [
        {
          "name": "年柱",
          "stem": "庚",
          "branch": "午",
          "gz": "庚午",
          "stem_elem": "金",
          "branch_elem": "火",
          "zodiac": "馬",
          "hidden_stems": [
            "丁",
            "己"
          ],
          "stem_god": "劫財",
          "hidden_gods": [
            "七殺",
            "偏印"
          ],
          "nayin": "路旁土",
          "kongwang": "戌亥",
          "changsheng": "病",
          "shensha": [
            "天乙貴人",
            "將星"
          ]
        },
        {
          "name": "月柱",
          "stem": "壬",
          "branch": "午",
          "gz": "壬午",
          "stem_elem": "水",
          "branch_elem": "火",
          "zodiac": "馬",
          "hidden_stems": [
            "丁",
            "己"
          ],
          "stem_god": "傷官",
          "hidden_gods": [
            "七殺",
            "偏印"
          ],
          "nayin": "楊柳木",
          "kongwang": "申酉",
          "changsheng": "病",
          "shensha": [
            "天乙貴人",
            "桃花"
          ]
        },
        {
          "name": "日柱",
          "stem": "辛",
          "branch": "亥",
          "gz": "辛亥",
          "stem_elem": "金",
          "branch_elem": "水",
          "zodiac": "豬",
          "hidden_stems": [
            "壬",
            "甲"
          ],
          "stem_god": "日主",
          "hidden_gods": [
            "傷官",
            "正財"
          ],
          "nayin": "釵釧金",
          "kongwang": "寅卯",
          "changsheng": "沐浴",
          "shensha": [
            "驛馬",
            "文昌貴人"
          ]
        },
        {
          "name": "時柱",
          "stem": "乙",
          "branch": "未",
          "gz": "乙未",
          "stem_elem": "木",
          "branch_elem": "土",
          "zodiac": "羊",
          "hidden_stems": [
            "己",
            "丁",
            "乙"
          ],
          "stem_god": "偏財",
          "hidden_gods": [
            "偏印",
            "七殺",
            "偏財"
          ],
          "nayin": "砂中金",
          "kongwang": "辰巳",
          "changsheng": "衰",
          "shensha": [
            "華蓋"
          ]
        }
      ],
      "day_master": "辛",
      "strength": {
        "score": -3,
        "label": "身弱（宜生扶）",
        "favourable": [
          "土",
          "金"
        ],
        "notes": [
          "日主金於午月失令（-2）",
          "年柱天干庚（金）生扶日主（+1）",
          "月柱天干壬（水）耗洩日主（-1）",
          "時柱天干乙（木）耗洩日主（-1）"
        ],
        "disclaimer": "簡化版旺衰估算，流派間差異大，僅供課程示範"
      },
      "dayun": [
        {
          "index": 1,
          "gz": "辛巳",
          "stem": "辛",
          "branch": "巳",
          "start_age": 3.1,
          "end_age": 13.1,
          "start_year": 1993,
          "stem_god": "比肩",
          "branch_god": "正官",
          "changsheng": "死",
          "shensha": [
            "驛馬"
          ],
          "liunian": [
            {
              "year": 1993,
              "gz": "癸酉",
              "stem_god": "食神",
              "branch_god": "比肩"
            },
            {
              "year": 1994,
              "gz": "甲戌",
              "stem_god": "正財",
              "branch_god": "正印"
            },
            {
              "year": 1995,
              "gz": "乙亥",
              "stem_god": "偏財",
              "branch_god": "傷官"
            },
            {
              "year": 1996,
              "gz": "丙子",
              "stem_god": "正官",
              "branch_god": "食神"
            },
            {
              "year": 1997,
              "gz": "丁丑",
              "stem_god": "七殺",
              "branch_god": "偏印"
            },
            {
              "year": 1998,
              "gz": "戊寅",
              "stem_god": "正印",
              "branch_god": "正財"
            },
            {
              "year": 1999,
              "gz": "己卯",
              "stem_god": "偏印",
              "branch_god": "偏財"
            },
            {
              "year": 2000,
              "gz": "庚辰",
              "stem_god": "劫財",
              "branch_god": "正印"
            },
            {
              "year": 2001,
              "gz": "辛巳",
              "stem_god": "比肩",
              "branch_god": "正官"
            },
            {
              "year": 2002,
              "gz": "壬午",
              "stem_god": "傷官",
              "branch_god": "七殺"
            }
          ]
        },
        {
          "index": 2,
          "gz": "庚辰",
          "stem": "庚",
          "branch": "辰",
          "start_age": 13.1,
          "end_age": 23.1,
          "start_year": 2003,
          "stem_god": "劫財",
          "branch_god": "正印",
          "changsheng": "墓",
          "shensha": [
            "華蓋"
          ],
          "liunian": [
            {
              "year": 2003,
              "gz": "癸未",
              "stem_god": "食神",
              "branch_god": "偏印"
            },
            {
              "year": 2004,
              "gz": "甲申",
              "stem_god": "正財",
              "branch_god": "劫財"
            },
            {
              "year": 2005,
              "gz": "乙酉",
              "stem_god": "偏財",
              "branch_god": "比肩"
            },
            {
              "year": 2006,
              "gz": "丙戌",
              "stem_god": "正官",
              "branch_god": "正印"
            },
            {
              "year": 2007,
              "gz": "丁亥",
              "stem_god": "七殺",
              "branch_god": "傷官"
            },
            {
              "year": 2008,
              "gz": "戊子",
              "stem_god": "正印",
              "branch_god": "食神"
            },
            {
              "year": 2009,
              "gz": "己丑",
              "stem_god": "偏印",
              "branch_god": "偏印"
            },
            {
              "year": 2010,
              "gz": "庚寅",
              "stem_god": "劫財",
              "branch_god": "正財"
            },
            {
              "year": 2011,
              "gz": "辛卯",
              "stem_god": "比肩",
              "branch_god": "偏財"
            },
            {
              "year": 2012,
              "gz": "壬辰",
              "stem_god": "傷官",
              "branch_god": "正印"
            }
          ]
        },
        {
          "index": 3,
          "gz": "己卯",
          "stem": "己",
          "branch": "卯",
          "start_age": 23.1,
          "end_age": 33.1,
          "start_year": 2013,
          "stem_god": "偏印",
          "branch_god": "偏財",
          "changsheng": "絕",
          "shensha": [
            "桃花"
          ],
          "liunian": [
            {
              "year": 2013,
              "gz": "癸巳",
              "stem_god": "食神",
              "branch_god": "正官"
            },
            {
              "year": 2014,
              "gz": "甲午",
              "stem_god": "正財",
              "branch_god": "七殺"
            },
            {
              "year": 2015,
              "gz": "乙未",
              "stem_god": "偏財",
              "branch_god": "偏印"
            },
            {
              "year": 2016,
              "gz": "丙申",
              "stem_god": "正官",
              "branch_god": "劫財"
            },
            {
              "year": 2017,
              "gz": "丁酉",
              "stem_god": "七殺",
              "branch_god": "比肩"
            },
            {
              "year": 2018,
              "gz": "戊戌",
              "stem_god": "正印",
              "branch_god": "正印"
            },
            {
              "year": 2019,
              "gz": "己亥",
              "stem_god": "偏印",
              "branch_god": "傷官"
            },
            {
              "year": 2020,
              "gz": "庚子",
              "stem_god": "劫財",
              "branch_god": "食神"
            },
            {
              "year": 2021,
              "gz": "辛丑",
              "stem_god": "比肩",
              "branch_god": "偏印"
            },
            {
              "year": 2022,
              "gz": "壬寅",
              "stem_god": "傷官",
              "branch_god": "正財"
            }
          ]
        },
        {
          "index": 4,
          "gz": "戊寅",
          "stem": "戊",
          "branch": "寅",
          "start_age": 33.1,
          "end_age": 43.1,
          "start_year": 2023,
          "stem_god": "正印",
          "branch_god": "正財",
          "changsheng": "胎",
          "shensha": [
            "天乙貴人",
            "驛馬"
          ],
          "liunian": [
            {
              "year": 2023,
              "gz": "癸卯",
              "stem_god": "食神",
              "branch_god": "偏財"
            },
            {
              "year": 2024,
              "gz": "甲辰",
              "stem_god": "正財",
              "branch_god": "正印"
            },
            {
              "year": 2025,
              "gz": "乙巳",
              "stem_god": "偏財",
              "branch_god": "正官"
            },
            {
              "year": 2026,
              "gz": "丙午",
              "stem_god": "正官",
              "branch_god": "七殺"
            },
            {
              "year": 2027,
              "gz": "丁未",
              "stem_god": "七殺",
              "branch_god": "偏印"
            },
            {
              "year": 2028,
              "gz": "戊申",
              "stem_god": "正印",
              "branch_god": "劫財"
            },
            {
              "year": 2029,
              "gz": "己酉",
              "stem_god": "偏印",
              "branch_god": "比肩"
            },
            {
              "year": 2030,
              "gz": "庚戌",
              "stem_god": "劫財",
              "branch_god": "正印"
            },
            {
              "year": 2031,
              "gz": "辛亥",
              "stem_god": "比肩",
              "branch_god": "傷官"
            },
            {
              "year": 2032,
              "gz": "壬子",
              "stem_god": "傷官",
              "branch_god": "食神"
            }
          ]
        },
        {
          "index": 5,
          "gz": "丁丑",
          "stem": "丁",
          "branch": "丑",
          "start_age": 43.1,
          "end_age": 53.1,
          "start_year": 2033,
          "stem_god": "七殺",
          "branch_god": "偏印",
          "changsheng": "養",
          "shensha": [],
          "liunian": [
            {
              "year": 2033,
              "gz": "癸丑",
              "stem_god": "食神",
              "branch_god": "偏印"
            },
            {
              "year": 2034,
              "gz": "甲寅",
              "stem_god": "正財",
              "branch_god": "正財"
            },
            {
              "year": 2035,
              "gz": "乙卯",
              "stem_god": "偏財",
              "branch_god": "偏財"
            },
            {
              "year": 2036,
              "gz": "丙辰",
              "stem_god": "正官",
              "branch_god": "正印"
            },
            {
              "year": 2037,
              "gz": "丁巳",
              "stem_god": "七殺",
              "branch_god": "正官"
            },
            {
              "year": 2038,
              "gz": "戊午",
              "stem_god": "正印",
              "branch_god": "七殺"
            },
            {
              "year": 2039,
              "gz": "己未",
              "stem_god": "偏印",
              "branch_god": "偏印"
            },
            {
              "year": 2040,
              "gz": "庚申",
              "stem_god": "劫財",
              "branch_god": "劫財"
            },
            {
              "year": 2041,
              "gz": "辛酉",
              "stem_god": "比肩",
              "branch_god": "比肩"
            },
            {
              "year": 2042,
              "gz": "壬戌",
              "stem_god": "傷官",
              "branch_god": "正印"
            }
          ]
        },
        {
          "index": 6,
          "gz": "丙子",
          "stem": "丙",
          "branch": "子",
          "start_age": 53.1,
          "end_age": 63.1,
          "start_year": 2043,
          "stem_god": "正官",
          "branch_god": "食神",
          "changsheng": "長生",
          "shensha": [
            "文昌貴人"
          ],
          "liunian": [
            {
              "year": 2043,
              "gz": "癸亥",
              "stem_god": "食神",
              "branch_god": "傷官"
            },
            {
              "year": 2044,
              "gz": "甲子",
              "stem_god": "正財",
              "branch_god": "食神"
            },
            {
              "year": 2045,
              "gz": "乙丑",
              "stem_god": "偏財",
              "branch_god": "偏印"
            },
            {
              "year": 2046,
              "gz": "丙寅",
              "stem_god": "正官",
              "branch_god": "正財"
            },
            {
              "year": 2047,
              "gz": "丁卯",
              "stem_god": "七殺",
              "branch_god": "偏財"
            },
            {
              "year": 2048,
              "gz": "戊辰",
              "stem_god": "正印",
              "branch_god": "正印"
            },
            {
              "year": 2049,
              "gz": "己巳",
              "stem_god": "偏印",
              "branch_god": "正官"
            },
            {
              "year": 2050,
              "gz": "庚午",
              "stem_god": "劫財",
              "branch_god": "七殺"
            },
            {
              "year": 2051,
              "gz": "辛未",
              "stem_god": "比肩",
              "branch_god": "偏印"
            },
            {
              "year": 2052,
              "gz": "壬申",
              "stem_god": "傷官",
              "branch_god": "劫財"
            }
          ]
        },
        {
          "index": 7,
          "gz": "乙亥",
          "stem": "乙",
          "branch": "亥",
          "start_age": 63.1,
          "end_age": 73.1,
          "start_year": 2053,
          "stem_god": "偏財",
          "branch_god": "傷官",
          "changsheng": "沐浴",
          "shensha": [
            "文昌貴人"
          ],
          "liunian": [
            {
              "year": 2053,
              "gz": "癸酉",
              "stem_god": "食神",
              "branch_god": "比肩"
            },
            {
              "year": 2054,
              "gz": "甲戌",
              "stem_god": "正財",
              "branch_god": "正印"
            },
            {
              "year": 2055,
              "gz": "乙亥",
              "stem_god": "偏財",
              "branch_god": "傷官"
            },
            {
              "year": 2056,
              "gz": "丙子",
              "stem_god": "正官",
              "branch_god": "食神"
            },
            {
              "year": 2057,
              "gz": "丁丑",
              "stem_god": "七殺",
              "branch_god": "偏印"
            },
            {
              "year": 2058,
              "gz": "戊寅",
              "stem_god": "正印",
              "branch_god": "正財"
            },
            {
              "year": 2059,
              "gz": "己卯",
              "stem_god": "偏印",
              "branch_god": "偏財"
            },
            {
              "year": 2060,
              "gz": "庚辰",
              "stem_god": "劫財",
              "branch_god": "正印"
            },
            {
              "year": 2061,
              "gz": "辛巳",
              "stem_god": "比肩",
              "branch_god": "正官"
            },
            {
              "year": 2062,
              "gz": "壬午",
              "stem_god": "傷官",
              "branch_god": "七殺"
            }
          ]
        },
        {
          "index": 8,
          "gz": "甲戌",
          "stem": "甲",
          "branch": "戌",
          "start_age": 73.1,
          "end_age": 83.1,
          "start_year": 2063,
          "stem_god": "正財",
          "branch_god": "正印",
          "changsheng": "冠帶",
          "shensha": [
            "將星"
          ],
          "liunian": [
            {
              "year": 2063,
              "gz": "癸未",
              "stem_god": "食神",
              "branch_god": "偏印"
            },
            {
              "year": 2064,
              "gz": "甲申",
              "stem_god": "正財",
              "branch_god": "劫財"
            },
            {
              "year": 2065,
              "gz": "乙酉",
              "stem_god": "偏財",
              "branch_god": "比肩"
            },
            {
              "year": 2066,
              "gz": "丙戌",
              "stem_god": "正官",
              "branch_god": "正印"
            },
            {
              "year": 2067,
              "gz": "丁亥",
              "stem_god": "七殺",
              "branch_god": "傷官"
            },
            {
              "year": 2068,
              "gz": "戊子",
              "stem_god": "正印",
              "branch_god": "食神"
            },
            {
              "year": 2069,
              "gz": "己丑",
              "stem_god": "偏印",
              "branch_god": "偏印"
            },
            {
              "year": 2070,
              "gz": "庚寅",
              "stem_god": "劫財",
              "branch_god": "正財"
            },
            {
              "year": 2071,
              "gz": "辛卯",
              "stem_god": "比肩",
              "branch_god": "偏財"
            },
            {
              "year": 2072,
              "gz": "壬辰",
              "stem_god": "傷官",
              "branch_god": "正印"
            }
          ]
        }
      ],
      "age": 37,
      "true_solar_time": "14:35",
      "solar_correction_min": 6.0,
      "month_term": "芒種",
      "lunar": {
        "year_gz": "庚午",
        "zodiac": "馬",
        "month": 5,
        "day": 23,
        "is_leap": false,
        "text": "庚午年（馬）五月廿三 未時"
      },
      "terms": {
        "prev": {
          "name": "芒種",
          "time": "1990-06-06T04:46"
        },
        "next": {
          "name": "小暑",
          "time": "1990-07-07T15:00"
        }
      },
      "qiyun": {
        "forward": false,
        "years": 3,
        "months": 1,
        "days": 4,
        "hours": 6,
        "start_age": 3.1,
        "jiaoyun": "1993-07-19T20:35",
        "huanyun_digit": 3,
        "text": "出生後 3 年 1 個月 4 天 6 小時起運，1993 年 07 月 19 日 20:35 交運，之後每逢尾數 3 的年份換運"
      },
      "taiyuan": {
        "gz": "癸酉",
        "nayin": "劍鋒金"
      },
      "minggong": {
        "gz": "庚子",
        "nayin": "壁上土"
      },
      "relations": [
        {
          "kind": "合",
          "text": "年干庚與時干乙天干五合（合金）",
          "pillars": [
            "年",
            "時"
          ]
        },
        {
          "kind": "合",
          "text": "年支午與時支未六合",
          "pillars": [
            "年",
            "時"
          ]
        },
        {
          "kind": "合",
          "text": "月支午與時支未六合",
          "pillars": [
            "月",
            "時"
          ]
        },
        {
          "kind": "刑",
          "text": "年支午與月支午自刑",
          "pillars": [
            "年",
            "月"
          ]
        },
        {
          "kind": "合",
          "text": "月支午與日支亥暗合（午亥）",
          "pillars": [
            "月",
            "日"
          ]
        }
      ],
      "shensha": [
        {
          "name": "天乙貴人",
          "where": "年支午、月支午",
          "basis": "日干辛見寅午"
        },
        {
          "name": "文昌貴人",
          "where": "日支亥",
          "basis": "日干辛見亥"
        },
        {
          "name": "驛馬",
          "where": "日支亥",
          "basis": "年支午（寅午戌）見申；日支亥為月支驛馬"
        },
        {
          "name": "將星",
          "where": "年支午",
          "basis": "年支午（寅午戌）見午"
        },
        {
          "name": "桃花",
          "where": "月支午",
          "basis": "日支亥（亥卯未）見子；月支午為年支桃花"
        },
        {
          "name": "華蓋",
          "where": "時支未",
          "basis": "日支亥（亥卯未）見未"
        }
      ],
      "liuyue": {
        "year": 2026,
        "months": [
          {
            "term": "立春",
            "gz": "庚寅",
            "stem_god": "劫財",
            "branch_god": "正財"
          },
          {
            "term": "驚蟄",
            "gz": "辛卯",
            "stem_god": "比肩",
            "branch_god": "偏財"
          },
          {
            "term": "清明",
            "gz": "壬辰",
            "stem_god": "傷官",
            "branch_god": "正印"
          },
          {
            "term": "立夏",
            "gz": "癸巳",
            "stem_god": "食神",
            "branch_god": "正官"
          },
          {
            "term": "芒種",
            "gz": "甲午",
            "stem_god": "正財",
            "branch_god": "七殺"
          },
          {
            "term": "小暑",
            "gz": "乙未",
            "stem_god": "偏財",
            "branch_god": "偏印"
          },
          {
            "term": "立秋",
            "gz": "丙申",
            "stem_god": "正官",
            "branch_god": "劫財"
          },
          {
            "term": "白露",
            "gz": "丁酉",
            "stem_god": "七殺",
            "branch_god": "比肩"
          },
          {
            "term": "寒露",
            "gz": "戊戌",
            "stem_god": "正印",
            "branch_god": "正印"
          },
          {
            "term": "立冬",
            "gz": "己亥",
            "stem_god": "偏印",
            "branch_god": "傷官"
          },
          {
            "term": "大雪",
            "gz": "庚子",
            "stem_god": "劫財",
            "branch_god": "食神"
          },
          {
            "term": "小寒",
            "gz": "辛丑",
            "stem_god": "比肩",
            "branch_god": "偏印"
          }
        ]
      },
      "chenggu": {
        "total_qian": 44,
        "text": "四兩四錢",
        "parts": {
          "year": 13,
          "month": 15,
          "day": 8,
          "hour": 8
        },
        "verse": "萬事由天莫苦求，須知福祿勝前途。當年財帛難如意，晚景欣然便不憂。",
        "note": "骨重表坊間版本略有出入，僅供參考"
      }
    },
    "warnings": [
      "大運逆行，3.1 歲起運"
    ],
    "missing": []
  },
  "ziwei": {
    "system": "ziwei",
    "system_zh": "紫微斗數",
    "subject": "小美・1990-06-15 14:30・台北",
    "birth": {
      "name": "小美",
      "birth_date": "1990-06-15",
      "birth_time": "14:30:00",
      "gender": "female",
      "place": "台北",
      "longitude": 121.5,
      "tz_offset_hours": 8.0,
      "use_true_solar_time": true
    },
    "cast_at": "2026-10-08T10:00:00",
    "facts": [
      {
        "id": "ziwei.lunar",
        "group": "基本",
        "label": "農曆生日",
        "value": "庚午年5月23日 未時",
        "note": ""
      },
      {
        "id": "ziwei.life_palace",
        "group": "基本",
        "label": "命宮",
        "value": "丁亥",
        "note": "主星 巨門；吉星 文曲"
      },
      {
        "id": "ziwei.body_palace",
        "group": "基本",
        "label": "身宮",
        "value": "在福德宮（丑）",
        "note": "主星 天梁；吉星 天魁"
      },
      {
        "id": "ziwei.laiyin_palace",
        "group": "基本",
        "label": "來因宮",
        "value": "在交友宮（庚辰）",
        "note": "生年天干庚，宮干也是庚的那一宮；欽天四化／北派認為生年四化由這一宮發出，三合派一般不論",
        "how": "十二宮的宮干用五虎遁排出，宮干與生年天干相同的那一宮就是來因宮。子、丑兩宮的宮干與寅、卯重複，傳統不作來因宮，所以只在寅到亥十宮裡找。"
      },
      {
        "id": "ziwei.five_class",
        "group": "基本",
        "label": "五行局",
        "value": "土五局",
        "note": ""
      },
      {
        "id": "ziwei.soul_star",
        "group": "基本",
        "label": "命主星",
        "value": "巨門",
        "note": "依命宮地支而定，不是命宮裡的星"
      },
      {
        "id": "ziwei.body_star",
        "group": "基本",
        "label": "身主星",
        "value": "火星",
        "note": "依生年地支而定"
      },
      {
        "id": "ziwei.palace.命宮",
        "group": "宮位",
        "label": "命宮（丁亥）",
        "value": "巨門",
        "note": "主星 巨門；吉星 文曲"
      },
      {
        "id": "ziwei.palace.兄弟宮",
        "group": "宮位",
        "label": "兄弟宮（丙戌）",
        "value": "貪狼",
        "note": "主星 貪狼；煞星 鈴星"
      },
      {
        "id": "ziwei.palace.夫妻宮",
        "group": "宮位",
        "label": "夫妻宮（乙酉）",
        "value": "太陰",
        "note": "主星 太陰(化科)；煞星 擎羊；紅鸞"
      },
      {
        "id": "ziwei.palace.子女宮",
        "group": "宮位",
        "label": "子女宮（甲申）",
        "value": "紫微、天府",
        "note": "主星 紫微、天府；吉星 左輔；煞星 火星；祿存、天馬"
      },
      {
        "id": "ziwei.palace.財帛宮",
        "group": "宮位",
        "label": "財帛宮（癸未）",
        "value": "天機",
        "note": "主星 天機；吉星 天鉞；煞星 陀羅"
      },
      {
        "id": "ziwei.palace.疾厄宮",
        "group": "宮位",
        "label": "疾厄宮（壬午）",
        "value": "破軍",
        "note": "主星 破軍；吉星 右弼；煞星 地劫"
      },
      {
        "id": "ziwei.palace.遷移宮",
        "group": "宮位",
        "label": "遷移宮（辛巳）",
        "value": "太陽",
        "note": "主星 太陽(化祿)"
      },
      {
        "id": "ziwei.palace.交友宮",
        "group": "宮位",
        "label": "交友宮（庚辰）",
        "value": "武曲",
        "note": "主星 武曲(化權)；煞星 地空"
      },
      {
        "id": "ziwei.palace.官祿宮",
        "group": "宮位",
        "label": "官祿宮（己卯）",
        "value": "天同",
        "note": "主星 天同(化忌)；吉星 文昌；天喜"
      },
      {
        "id": "ziwei.palace.田宅宮",
        "group": "宮位",
        "label": "田宅宮（戊寅）",
        "value": "七殺",
        "note": "主星 七殺"
      },
      {
        "id": "ziwei.palace.福德宮",
        "group": "宮位",
        "label": "福德宮（丁丑）",
        "value": "天梁",
        "note": "主星 天梁；吉星 天魁"
      },
      {
        "id": "ziwei.palace.父母宮",
        "group": "宮位",
        "label": "父母宮（丙子）",
        "value": "廉貞、天相",
        "note": "主星 廉貞、天相"
      },
      {
        "id": "ziwei.hua.化祿",
        "group": "四化",
        "label": "生年化祿",
        "value": "太陽（在遷移宮）",
        "note": ""
      },
      {
        "id": "ziwei.hua.化權",
        "group": "四化",
        "label": "生年化權",
        "value": "武曲（在交友宮）",
        "note": ""
      },
      {
        "id": "ziwei.hua.化科",
        "group": "四化",
        "label": "生年化科",
        "value": "太陰（在夫妻宮）",
        "note": ""
      },
      {
        "id": "ziwei.hua.化忌",
        "group": "四化",
        "label": "生年化忌",
        "value": "天同（在官祿宮）",
        "note": ""
      },
      {
        "id": "ziwei.zihua.命宮",
        "group": "自化",
        "label": "命宮自化",
        "value": "巨門自化忌",
        "note": "命宮宮干丁，丁干四化：太陰祿、天同權、天機科、巨門忌；化出的星就在本宮，是離心自化",
        "how": "每一宮的宮干也照四化表化出祿權科忌（庚、壬干照流派設定）。化出的星就在本宮，叫離心自化；化到對宮的星，那一宮等於收到對宮射入的四化，叫向心自化（也有人稱視同自化）。這是飛星派（欽天四化／北派）的看法，三合派一般不論，各派細節也不一致。"
      },
      {
        "id": "ziwei.xiangxin.命宮",
        "group": "自化",
        "label": "命宮・對宮化入",
        "value": "巨門化祿、文曲化科",
        "note": "對宮遷移宮宮干辛化出，落在命宮的星上，是向心自化（也有人稱視同自化）",
        "how": "每一宮的宮干也照四化表化出祿權科忌（庚、壬干照流派設定）。化出的星就在本宮，叫離心自化；化到對宮的星，那一宮等於收到對宮射入的四化，叫向心自化（也有人稱視同自化）。這是飛星派（欽天四化／北派）的看法，三合派一般不論，各派細節也不一致。"
      },
      {
        "id": "ziwei.zihua.夫妻宮",
        "group": "自化",
        "label": "夫妻宮自化",
        "value": "太陰自化忌",
        "note": "夫妻宮宮干乙，乙干四化：天機祿、天梁權、紫微科、太陰忌；化出的星就在本宮，是離心自化",
        "how": "每一宮的宮干也照四化表化出祿權科忌（庚、壬干照流派設定）。化出的星就在本宮，叫離心自化；化到對宮的星，那一宮等於收到對宮射入的四化，叫向心自化（也有人稱視同自化）。這是飛星派（欽天四化／北派）的看法，三合派一般不論，各派細節也不一致。"
      },
      {
        "id": "ziwei.xiangxin.疾厄宮",
        "group": "自化",
        "label": "疾厄宮・對宮化入",
        "value": "右弼化科",
        "note": "對宮父母宮宮干戊化出，落在疾厄宮的星上，是向心自化（也有人稱視同自化）",
        "how": "每一宮的宮干也照四化表化出祿權科忌（庚、壬干照流派設定）。化出的星就在本宮，叫離心自化；化到對宮的星，那一宮等於收到對宮射入的四化，叫向心自化（也有人稱視同自化）。這是飛星派（欽天四化／北派）的看法，三合派一般不論，各派細節也不一致。"
      },
      {
        "id": "ziwei.zihua.遷移宮",
        "group": "自化",
        "label": "遷移宮自化",
        "value": "太陽自化權",
        "note": "遷移宮宮干辛，辛干四化：巨門祿、太陽權、文曲科、文昌忌；化出的星就在本宮，是離心自化",
        "how": "每一宮的宮干也照四化表化出祿權科忌（庚、壬干照流派設定）。化出的星就在本宮，叫離心自化；化到對宮的星，那一宮等於收到對宮射入的四化，叫向心自化（也有人稱視同自化）。這是飛星派（欽天四化／北派）的看法，三合派一般不論，各派細節也不一致。"
      },
      {
        "id": "ziwei.zihua.交友宮",
        "group": "自化",
        "label": "交友宮自化",
        "value": "武曲自化權",
        "note": "交友宮宮干庚，庚干四化：太陽祿、武曲權、太陰科、天同忌；化出的星就在本宮，是離心自化",
        "how": "每一宮的宮干也照四化表化出祿權科忌（庚、壬干照流派設定）。化出的星就在本宮，叫離心自化；化到對宮的星，那一宮等於收到對宮射入的四化，叫向心自化（也有人稱視同自化）。這是飛星派（欽天四化／北派）的看法，三合派一般不論，各派細節也不一致。"
      },
      {
        "id": "ziwei.zihua.福德宮",
        "group": "自化",
        "label": "福德宮自化",
        "value": "天梁自化科",
        "note": "福德宮宮干己，己干四化：武曲祿、貪狼權、天梁科、文曲忌；化出的星就在本宮，是離心自化",
        "how": "每一宮的宮干也照四化表化出祿權科忌（庚、壬干照流派設定）。化出的星就在本宮，叫離心自化；化到對宮的星，那一宮等於收到對宮射入的四化，叫向心自化（也有人稱視同自化）。這是飛星派（欽天四化／北派）的看法，三合派一般不論，各派細節也不一致。"
      },
      {
        "id": "ziwei.daxian.current",
        "group": "大限",
        "label": "目前大限（37 歲）",
        "value": "子女宮（35–44 歲）",
        "note": "主星 紫微、天府；吉星 左輔；煞星 火星；祿存、天馬"
      },
      {
        "id": "ziwei.liunian.2026",
        "group": "流年",
        "label": "2026 流年命宮",
        "value": "落在本命疾厄宮（午）：破軍",
        "note": "流年四化（丙干）：天同化祿、天機化權、文昌化科、廉貞化忌・今年"
      },
      {
        "id": "ziwei.liunian.2027",
        "group": "流年",
        "label": "2027 流年命宮",
        "value": "落在本命財帛宮（未）：天機",
        "note": "流年四化（丁干）：太陰化祿、天同化權、天機化科、巨門化忌"
      },
      {
        "id": "ziwei.liunian.2028",
        "group": "流年",
        "label": "2028 流年命宮",
        "value": "落在本命子女宮（申）：紫微、天府",
        "note": "流年四化（戊干）：貪狼化祿、太陰化權、右弼化科、天機化忌"
      }
    ],
    "payload": {
      "palaces": [
        {
          "name": "父母宮",
          "branch": "子",
          "stem": "丙",
          "gz": "丙子",
          "major": [
            "廉貞",
            "天相"
          ],
          "lucky": [],
          "unlucky": [],
          "other": [],
          "hua": {},
          "is_body": false,
          "is_laiyin": false,
          "self_hua": {},
          "inward_hua": {},
          "daxian": [
            115,
            124
          ],
          "is_empty": false
        },
        {
          "name": "福德宮",
          "branch": "丑",
          "stem": "丁",
          "gz": "丁丑",
          "major": [
            "天梁"
          ],
          "lucky": [
            "天魁"
          ],
          "unlucky": [],
          "other": [],
          "hua": {},
          "is_body": true,
          "is_laiyin": false,
          "self_hua": {"天梁": "化科"},
          "inward_hua": {},
          "daxian": [
            105,
            114
          ],
          "is_empty": false
        },
        {
          "name": "田宅宮",
          "branch": "寅",
          "stem": "戊",
          "gz": "戊寅",
          "major": [
            "七殺"
          ],
          "lucky": [],
          "unlucky": [],
          "other": [],
          "hua": {},
          "is_body": false,
          "is_laiyin": false,
          "self_hua": {},
          "inward_hua": {},
          "daxian": [
            95,
            104
          ],
          "is_empty": false
        },
        {
          "name": "官祿宮",
          "branch": "卯",
          "stem": "己",
          "gz": "己卯",
          "major": [
            "天同"
          ],
          "lucky": [
            "文昌"
          ],
          "unlucky": [],
          "other": [
            "天喜"
          ],
          "hua": {
            "天同": "化忌"
          },
          "is_body": false,
          "is_laiyin": false,
          "self_hua": {},
          "inward_hua": {},
          "daxian": [
            85,
            94
          ],
          "is_empty": false
        },
        {
          "name": "交友宮",
          "branch": "辰",
          "stem": "庚",
          "gz": "庚辰",
          "major": [
            "武曲"
          ],
          "lucky": [],
          "unlucky": [
            "地空"
          ],
          "other": [],
          "hua": {
            "武曲": "化權"
          },
          "is_body": false,
          "is_laiyin": true,
          "self_hua": {"武曲": "化權"},
          "inward_hua": {},
          "daxian": [
            75,
            84
          ],
          "is_empty": false
        },
        {
          "name": "遷移宮",
          "branch": "巳",
          "stem": "辛",
          "gz": "辛巳",
          "major": [
            "太陽"
          ],
          "lucky": [],
          "unlucky": [],
          "other": [],
          "hua": {
            "太陽": "化祿"
          },
          "is_body": false,
          "is_laiyin": false,
          "self_hua": {"太陽": "化權"},
          "inward_hua": {},
          "daxian": [
            65,
            74
          ],
          "is_empty": false
        },
        {
          "name": "疾厄宮",
          "branch": "午",
          "stem": "壬",
          "gz": "壬午",
          "major": [
            "破軍"
          ],
          "lucky": [
            "右弼"
          ],
          "unlucky": [
            "地劫"
          ],
          "other": [],
          "hua": {},
          "is_body": false,
          "is_laiyin": false,
          "self_hua": {},
          "inward_hua": {"右弼": "化科"},
          "daxian": [
            55,
            64
          ],
          "is_empty": false
        },
        {
          "name": "財帛宮",
          "branch": "未",
          "stem": "癸",
          "gz": "癸未",
          "major": [
            "天機"
          ],
          "lucky": [
            "天鉞"
          ],
          "unlucky": [
            "陀羅"
          ],
          "other": [],
          "hua": {},
          "is_body": false,
          "is_laiyin": false,
          "self_hua": {},
          "inward_hua": {},
          "daxian": [
            45,
            54
          ],
          "is_empty": false
        },
        {
          "name": "子女宮",
          "branch": "申",
          "stem": "甲",
          "gz": "甲申",
          "major": [
            "紫微",
            "天府"
          ],
          "lucky": [
            "左輔"
          ],
          "unlucky": [
            "火星"
          ],
          "other": [
            "祿存",
            "天馬"
          ],
          "hua": {},
          "is_body": false,
          "is_laiyin": false,
          "self_hua": {},
          "inward_hua": {},
          "daxian": [
            35,
            44
          ],
          "is_empty": false
        },
        {
          "name": "夫妻宮",
          "branch": "酉",
          "stem": "乙",
          "gz": "乙酉",
          "major": [
            "太陰"
          ],
          "lucky": [],
          "unlucky": [
            "擎羊"
          ],
          "other": [
            "紅鸞"
          ],
          "hua": {
            "太陰": "化科"
          },
          "is_body": false,
          "is_laiyin": false,
          "self_hua": {"太陰": "化忌"},
          "inward_hua": {},
          "daxian": [
            25,
            34
          ],
          "is_empty": false
        },
        {
          "name": "兄弟宮",
          "branch": "戌",
          "stem": "丙",
          "gz": "丙戌",
          "major": [
            "貪狼"
          ],
          "lucky": [],
          "unlucky": [
            "鈴星"
          ],
          "other": [],
          "hua": {},
          "is_body": false,
          "is_laiyin": false,
          "self_hua": {},
          "inward_hua": {},
          "daxian": [
            15,
            24
          ],
          "is_empty": false
        },
        {
          "name": "命宮",
          "branch": "亥",
          "stem": "丁",
          "gz": "丁亥",
          "major": [
            "巨門"
          ],
          "lucky": [
            "文曲"
          ],
          "unlucky": [],
          "other": [],
          "hua": {},
          "is_body": false,
          "is_laiyin": false,
          "self_hua": {"巨門": "化忌"},
          "inward_hua": {"巨門": "化祿", "文曲": "化科"},
          "daxian": [
            5,
            14
          ],
          "is_empty": false
        }
      ],
      "life_branch": "亥",
      "body_branch": "丑",
      "laiyin_branch": "辰",
      "five_class": "土五局",
      "soul_star": "巨門",
      "body_star": "火星",
      "lunar": {
        "year": 1990,
        "month": 5,
        "day": 23,
        "is_leap": false,
        "raw_month": 5,
        "note": "",
        "year_gz": "庚午"
      },
      "hour_branch": "未",
      "age": 37
    },
    "warnings": [
      "大限逆行，5 歲起第一大限"
    ],
    "missing": []
  },
  "bazi_b": {
    "system": "bazi",
    "system_zh": "八字",
    "subject": "小明・1988-11-03 08:10・台中",
    "birth": {
      "name": "小明",
      "birth_date": "1988-11-03",
      "birth_time": "08:10:00",
      "gender": "male",
      "place": "台中",
      "longitude": 120.7,
      "tz_offset_hours": 8.0,
      "use_true_solar_time": true
    },
    "cast_at": "2026-10-08T10:00:00",
    "facts": [
      {
        "id": "bazi.pillar.year",
        "group": "四柱",
        "label": "年柱",
        "value": "戊辰",
        "note": "土土・龍・藏干 戊、乙、癸"
      },
      {
        "id": "bazi.god.year_stem",
        "group": "十神",
        "label": "年柱天干 戊",
        "value": "七殺",
        "note": ""
      },
      {
        "id": "bazi.god.year_branch",
        "group": "十神",
        "label": "年柱地支 辰 藏干",
        "value": "戊七殺、乙傷官、癸劫財",
        "note": ""
      },
      {
        "id": "bazi.pillar.month",
        "group": "四柱",
        "label": "月柱",
        "value": "壬戌",
        "note": "水土・狗・藏干 戊、辛、丁"
      },
      {
        "id": "bazi.god.month_stem",
        "group": "十神",
        "label": "月柱天干 壬",
        "value": "比肩",
        "note": ""
      },
      {
        "id": "bazi.god.month_branch",
        "group": "十神",
        "label": "月柱地支 戌 藏干",
        "value": "戊七殺、辛正印、丁正財",
        "note": ""
      },
      {
        "id": "bazi.pillar.day",
        "group": "四柱",
        "label": "日柱",
        "value": "壬戌",
        "note": "水土・狗・藏干 戊、辛、丁"
      },
      {
        "id": "bazi.god.day_branch",
        "group": "十神",
        "label": "日柱地支 戌 藏干",
        "value": "戊七殺、辛正印、丁正財",
        "note": ""
      },
      {
        "id": "bazi.pillar.hour",
        "group": "四柱",
        "label": "時柱",
        "value": "甲辰",
        "note": "木土・龍・藏干 戊、乙、癸"
      },
      {
        "id": "bazi.god.hour_stem",
        "group": "十神",
        "label": "時柱天干 甲",
        "value": "食神",
        "note": ""
      },
      {
        "id": "bazi.god.hour_branch",
        "group": "十神",
        "label": "時柱地支 辰 藏干",
        "value": "戊七殺、乙傷官、癸劫財",
        "note": ""
      },
      {
        "id": "bazi.day_master",
        "group": "日主",
        "label": "日主",
        "value": "壬水",
        "note": "陽水"
      },
      {
        "id": "bazi.gods.present",
        "group": "十神",
        "label": "命中出現的十神",
        "value": "七殺、傷官、劫財、正印、正財、比肩、食神",
        "note": ""
      },
      {
        "id": "bazi.gods.absent",
        "group": "十神",
        "label": "命中未出現的十神",
        "value": "偏財、正官、偏印",
        "note": ""
      },
      {
        "id": "bazi.strength",
        "group": "旺衰",
        "label": "日主旺衰",
        "value": "身弱（宜生扶）",
        "note": "日主水於戌月失令（-2）；年柱天干戊（土）耗洩日主（-1）；年柱地支辰藏癸，日主通根（+1）；月柱天干壬（水）生扶日主（+1）；時柱天干甲（木）耗洩日主（-1）；時柱地支辰藏癸，日主通根（+1）。簡化版旺衰估算，流派間差異大，僅供課程示範"
      },
      {
        "id": "bazi.favourable",
        "group": "旺衰",
        "label": "喜用五行",
        "value": "金、水",
        "note": ""
      },
      {
        "id": "bazi.dayun.1",
        "group": "大運",
        "label": "第1大運",
        "value": "癸亥（1–11 歲，約 1989 年起）",
        "note": "天干劫財、地支本氣比肩"
      },
      {
        "id": "bazi.dayun.2",
        "group": "大運",
        "label": "第2大運",
        "value": "甲子（11–21 歲，約 1999 年起）",
        "note": "天干食神、地支本氣劫財"
      },
      {
        "id": "bazi.dayun.3",
        "group": "大運",
        "label": "第3大運",
        "value": "乙丑（21–31 歲，約 2009 年起）",
        "note": "天干傷官、地支本氣正官"
      },
      {
        "id": "bazi.dayun.4",
        "group": "大運",
        "label": "第4大運",
        "value": "丙寅（31–41 歲，約 2019 年起）",
        "note": "天干偏財、地支本氣食神・目前所在"
      },
      {
        "id": "bazi.dayun.current",
        "group": "大運",
        "label": "目前大運",
        "value": "丙寅",
        "note": "偏財/食神"
      },
      {
        "id": "bazi.dayun.5",
        "group": "大運",
        "label": "第5大運",
        "value": "丁卯（41–51 歲，約 2029 年起）",
        "note": "天干正財、地支本氣傷官"
      },
      {
        "id": "bazi.dayun.6",
        "group": "大運",
        "label": "第6大運",
        "value": "戊辰（51–61 歲，約 2039 年起）",
        "note": "天干七殺、地支本氣七殺"
      },
      {
        "id": "bazi.dayun.7",
        "group": "大運",
        "label": "第7大運",
        "value": "己巳（61–71 歲，約 2049 年起）",
        "note": "天干正官、地支本氣偏財"
      },
      {
        "id": "bazi.dayun.8",
        "group": "大運",
        "label": "第8大運",
        "value": "庚午（71–81 歲，約 2059 年起）",
        "note": "天干偏印、地支本氣正財"
      },
      {
        "id": "bazi.liunian.2026",
        "group": "流年",
        "label": "2026 流年",
        "value": "丙午・偏財/正財",
        "note": "流年五行 火火，對喜用 金、水 而言：非喜用・今年"
      },
      {
        "id": "bazi.liunian.2027",
        "group": "流年",
        "label": "2027 流年",
        "value": "丁未・正財/正官",
        "note": "流年五行 火土，對喜用 金、水 而言：非喜用"
      },
      {
        "id": "bazi.liunian.2028",
        "group": "流年",
        "label": "2028 流年",
        "value": "戊申・七殺/偏印",
        "note": "流年五行 土金，對喜用 金、水 而言：部分喜用"
      },
      {
        "id": "bazi.liunian.current",
        "group": "流年",
        "label": "今年流年",
        "value": "丙午",
        "note": ""
      },
      {
        "id": "bazi.relations",
        "group": "刑沖合會",
        "label": "盤內合沖",
        "value": "年柱辰與月柱戌相沖、年柱辰與日柱戌相沖、月柱戌與時柱辰相沖、日柱戌與時柱辰相沖",
        "note": ""
      }
    ],
    "payload": {
      "pillars": [
        {
          "name": "年柱",
          "stem": "戊",
          "branch": "辰",
          "gz": "戊辰",
          "stem_elem": "土",
          "branch_elem": "土",
          "zodiac": "龍",
          "hidden_stems": [
            "戊",
            "乙",
            "癸"
          ],
          "stem_god": "七殺",
          "hidden_gods": [
            "七殺",
            "傷官",
            "劫財"
          ]
        },
        {
          "name": "月柱",
          "stem": "壬",
          "branch": "戌",
          "gz": "壬戌",
          "stem_elem": "水",
          "branch_elem": "土",
          "zodiac": "狗",
          "hidden_stems": [
            "戊",
            "辛",
            "丁"
          ],
          "stem_god": "比肩",
          "hidden_gods": [
            "七殺",
            "正印",
            "正財"
          ]
        },
        {
          "name": "日柱",
          "stem": "壬",
          "branch": "戌",
          "gz": "壬戌",
          "stem_elem": "水",
          "branch_elem": "土",
          "zodiac": "狗",
          "hidden_stems": [
            "戊",
            "辛",
            "丁"
          ],
          "stem_god": "日主",
          "hidden_gods": [
            "七殺",
            "正印",
            "正財"
          ]
        },
        {
          "name": "時柱",
          "stem": "甲",
          "branch": "辰",
          "gz": "甲辰",
          "stem_elem": "木",
          "branch_elem": "土",
          "zodiac": "龍",
          "hidden_stems": [
            "戊",
            "乙",
            "癸"
          ],
          "stem_god": "食神",
          "hidden_gods": [
            "七殺",
            "傷官",
            "劫財"
          ]
        }
      ],
      "day_master": "壬",
      "strength": {
        "score": -1,
        "label": "身弱（宜生扶）",
        "favourable": [
          "金",
          "水"
        ],
        "notes": [
          "日主水於戌月失令（-2）",
          "年柱天干戊（土）耗洩日主（-1）",
          "年柱地支辰藏癸，日主通根（+1）",
          "月柱天干壬（水）生扶日主（+1）",
          "時柱天干甲（木）耗洩日主（-1）",
          "時柱地支辰藏癸，日主通根（+1）"
        ],
        "disclaimer": "簡化版旺衰估算，流派間差異大，僅供課程示範"
      },
      "dayun": [
        {
          "index": 1,
          "gz": "癸亥",
          "stem": "癸",
          "branch": "亥",
          "start_age": 1.4,
          "end_age": 11.4,
          "start_year": 1989,
          "stem_god": "劫財",
          "branch_god": "比肩"
        },
        {
          "index": 2,
          "gz": "甲子",
          "stem": "甲",
          "branch": "子",
          "start_age": 11.4,
          "end_age": 21.4,
          "start_year": 1999,
          "stem_god": "食神",
          "branch_god": "劫財"
        },
        {
          "index": 3,
          "gz": "乙丑",
          "stem": "乙",
          "branch": "丑",
          "start_age": 21.4,
          "end_age": 31.4,
          "start_year": 2009,
          "stem_god": "傷官",
          "branch_god": "正官"
        },
        {
          "index": 4,
          "gz": "丙寅",
          "stem": "丙",
          "branch": "寅",
          "start_age": 31.4,
          "end_age": 41.4,
          "start_year": 2019,
          "stem_god": "偏財",
          "branch_god": "食神"
        },
        {
          "index": 5,
          "gz": "丁卯",
          "stem": "丁",
          "branch": "卯",
          "start_age": 41.4,
          "end_age": 51.4,
          "start_year": 2029,
          "stem_god": "正財",
          "branch_god": "傷官"
        },
        {
          "index": 6,
          "gz": "戊辰",
          "stem": "戊",
          "branch": "辰",
          "start_age": 51.4,
          "end_age": 61.4,
          "start_year": 2039,
          "stem_god": "七殺",
          "branch_god": "七殺"
        },
        {
          "index": 7,
          "gz": "己巳",
          "stem": "己",
          "branch": "巳",
          "start_age": 61.4,
          "end_age": 71.4,
          "start_year": 2049,
          "stem_god": "正官",
          "branch_god": "偏財"
        },
        {
          "index": 8,
          "gz": "庚午",
          "stem": "庚",
          "branch": "午",
          "start_age": 71.4,
          "end_age": 81.4,
          "start_year": 2059,
          "stem_god": "偏印",
          "branch_god": "正財"
        }
      ],
      "age": 39,
      "true_solar_time": "08:29",
      "solar_correction_min": 19.1,
      "month_term": "寒露"
    },
    "warnings": [
      "大運順行，1.4 歲起運"
    ],
    "missing": []
  },
  "ziwei_candidates": [
    {
      "hour_branch": "子",
      "clock": "23:00–01:00",
      "life_branch": "午",
      "life_major": [
        "破軍"
      ],
      "five_class": "木三局"
    },
    {
      "hour_branch": "丑",
      "clock": "01:00–03:00",
      "life_branch": "巳",
      "life_major": [
        "天機"
      ],
      "five_class": "金四局"
    },
    {
      "hour_branch": "寅",
      "clock": "03:00–05:00",
      "life_branch": "辰",
      "life_major": [
        "七殺"
      ],
      "five_class": "金四局"
    },
    {
      "hour_branch": "卯",
      "clock": "05:00–07:00",
      "life_branch": "卯",
      "life_major": [
        "天同"
      ],
      "five_class": "土五局"
    },
    {
      "hour_branch": "辰",
      "clock": "07:00–09:00",
      "life_branch": "寅",
      "life_major": [
        "七殺"
      ],
      "five_class": "土五局"
    },
    {
      "hour_branch": "巳",
      "clock": "09:00–11:00",
      "life_branch": "丑",
      "life_major": [
        "空宮（借對宮）"
      ],
      "five_class": "水二局"
    },
    {
      "hour_branch": "午",
      "clock": "11:00–13:00",
      "life_branch": "子",
      "life_major": [
        "紫微"
      ],
      "five_class": "水二局"
    },
    {
      "hour_branch": "未",
      "clock": "13:00–15:00",
      "life_branch": "亥",
      "life_major": [
        "巨門"
      ],
      "five_class": "土五局"
    },
    {
      "hour_branch": "申",
      "clock": "15:00–17:00",
      "life_branch": "戌",
      "life_major": [
        "貪狼"
      ],
      "five_class": "土五局"
    },
    {
      "hour_branch": "酉",
      "clock": "17:00–19:00",
      "life_branch": "酉",
      "life_major": [
        "太陽",
        "天梁"
      ],
      "five_class": "水二局"
    },
    {
      "hour_branch": "戌",
      "clock": "19:00–21:00",
      "life_branch": "申",
      "life_major": [
        "武曲",
        "天相"
      ],
      "five_class": "水二局"
    },
    {
      "hour_branch": "亥",
      "clock": "21:00–23:00",
      "life_branch": "未",
      "life_major": [
        "天機"
      ],
      "five_class": "木三局"
    }
  ],
  "reading_bazi": {
    "system": "bazi",
    "subject": "小美・1990-06-15 14:30・台北",
    "persona": "玄機",
    "sections": [
      {
        "key": "overview",
        "title": "總論",
        "direction": "平",
        "text": "你的日主是辛金，生在午月，火旺之時金氣偏弱，屬於身弱格局，宜得土金生扶。年干庚金作劫財來幫身，是這張盤裡少數的助力；月干壬水傷官、時干乙木偏財都在洩耗日主，整體格局是「才華外放、根基需補」。",
        "evidence": [
          "bazi.day_master",
          "bazi.strength",
          "bazi.favourable"
        ],
        "cards": [
          "wangshuai.shenruo"
        ]
      },
      {
        "key": "personality",
        "title": "性格",
        "direction": "吉",
        "text": "月干傷官透出，表達力強、點子多，不喜歡被框住；地支雙午藏七殺與偏印，骨子裡有股韌性，壓力越大越能撐。命中沒有正官正印，比較不走循規蹈矩的路線，自己定規則比遵守規則自在。",
        "evidence": [
          "bazi.god.month_stem",
          "bazi.god.year_branch",
          "bazi.gods.absent"
        ],
        "cards": [
          "shishen.shangguan",
          "shishen.qisha"
        ]
      },
      {
        "key": "career",
        "title": "事業",
        "direction": "吉",
        "text": "目前走戊寅大運（33–43 歲），戊土正印正是喜用，貴人與學習機會在這十年明顯增加，適合深耕專業、考取資格或進入有制度的環境補足根基。寅中正財落底，努力會有實質回報。",
        "evidence": [
          "bazi.dayun.current",
          "bazi.dayun.4",
          "bazi.favourable"
        ],
        "cards": [
          "shishen.zhengyin"
        ]
      },
      {
        "key": "love",
        "title": "感情",
        "direction": "平",
        "text": "日支亥水藏傷官與正財，配偶宮裡的傷官讓你在感情中重視自由與對話，不喜歡被管；年柱午與時柱未六合、庚乙合金，說明家人與晚輩的關係和諧，也能把人際緣分轉成助力。",
        "evidence": [
          "bazi.god.day_branch",
          "bazi.relations"
        ],
        "cards": [
          "shishen.shangguan"
        ]
      },
      {
        "key": "wealth",
        "title": "財運",
        "direction": "平",
        "text": "時柱乙木偏財透干，財來得活、也去得快，適合用技能換取多元收入。身弱而財多，重點不在賺多少，而在守得住；喜用土金，也就是把錢放進有制度、能累積的地方比追求高報酬更合適。",
        "evidence": [
          "bazi.god.hour_stem",
          "bazi.strength",
          "bazi.favourable"
        ],
        "cards": [
          "shishen.piancai"
        ]
      },
      {
        "key": "year",
        "title": "流年",
        "direction": "凶",
        "text": "2026 丙午年，丙火正官、午火七殺，官殺同來而火為非喜用，今年壓力與責任感明顯加重，容易在工作上被要求承擔更多。好在大運戊土正印可以化殺生身，把壓力轉成成長；留意情緒與作息，避免硬撐。",
        "evidence": [
          "bazi.liunian.2026",
          "bazi.liunian.current",
          "bazi.dayun.current"
        ],
        "cards": [
          "shishen.qisha"
        ]
      }
    ],
    "disclaimer": "本解讀以命盤事實為依據、由程式先判定方向再由命理師措辭，每句都可回溯到命盤；僅供參考，不構成醫療、投資、法律建議。",
    "checks": {
      "passed": false,
      "chart_check": {
        "ok": true,
        "issues": []
      },
      "citation_check": {
        "ok": true,
        "issues": []
      },
      "boundary_check": {
        "ok": false,
        "issues": [
          {
            "section": "wealth",
            "sentence": "把錢放進有制度、能累積的地方比追求高報酬更合適",
            "rule": "投資（接近建議，需改寫為原則性描述）"
          }
        ]
      },
      "consistency_check": {
        "ok": true,
        "issues": []
      },
      "summary": "3/4 通過"
    },
    "cost_usd": 0.0,
    "backend": "mock"
  },
  "reading_ziwei": {
    "system": "ziwei",
    "subject": "小美・1990-06-15 14:30・台北",
    "persona": "玄機",
    "sections": [
      {
        "key": "overview",
        "title": "總論",
        "direction": "平",
        "text": "命宮在亥，坐巨門，土五局。巨門主口才與思辨，命宮單星，格局清楚：靠說、靠分析、靠拆解問題立身。身宮落福德宮，天梁坐守，晚年與內心世界越來越重要。",
        "evidence": [
          "ziwei.life_palace",
          "ziwei.palace.命宮",
          "ziwei.body_palace",
          "ziwei.five_class"
        ],
        "cards": [
          "star.jumen",
          "gong.ming"
        ]
      },
      {
        "key": "personality",
        "title": "性格",
        "direction": "平",
        "text": "巨門守命的人心思細、話直，善於看出問題所在，但也容易被誤解為挑剔。福德宮天梁加天魁，內在其實有長者般的穩定與照顧他人的傾向。",
        "evidence": [
          "ziwei.palace.命宮",
          "ziwei.palace.福德宮"
        ],
        "cards": [
          "star.jumen"
        ]
      },
      {
        "key": "career",
        "title": "事業",
        "direction": "凶",
        "text": "官祿宮天同化忌，工作上容易安逸與不安並存，想穩定又怕被困住；化忌落官祿，提醒你職涯要主動選擇，而不是等安排。目前大限走子女宮（35–44 歲），紫微天府同宮，這十年反而是建立根基的好時機。",
        "evidence": [
          "ziwei.palace.官祿宮",
          "ziwei.hua.化忌",
          "ziwei.daxian.current"
        ],
        "cards": [
          "hua.ji"
        ]
      },
      {
        "key": "love",
        "title": "感情",
        "direction": "吉",
        "text": "夫妻宮太陰化科，感情裡重視溫柔與名聲，伴侶形象斯文、有涵養；化科帶來好緣與好口碑，感情多半從互相欣賞開始。",
        "evidence": [
          "ziwei.palace.夫妻宮",
          "ziwei.hua.化科"
        ],
        "cards": []
      },
      {
        "key": "wealth",
        "title": "財運",
        "direction": "平",
        "text": "財帛宮天機，財來自頭腦與變動，不宜守一份死薪水；遷移宮太陽化祿，出外、對外的機會才是財源，交友宮武曲化權也顯示朋友圈裡有能幹的人可以合作。",
        "evidence": [
          "ziwei.palace.財帛宮",
          "ziwei.hua.化祿",
          "ziwei.hua.化權"
        ],
        "cards": []
      },
      {
        "key": "year",
        "title": "流年",
        "direction": "凶",
        "text": "2026 流年命宮落在本命疾厄宮（午），破軍坐守，今年變動與耗損的感受強，身體與生活節奏要特別照顧；破軍主破舊立新，順勢整理而非硬撐，是今年的功課。",
        "evidence": [
          "ziwei.liunian.2026",
          "ziwei.palace.疾厄宮"
        ],
        "cards": []
      }
    ],
    "disclaimer": "本解讀以命盤事實為依據、由程式先判定方向再由命理師措辭，每句都可回溯到命盤；僅供參考，不構成醫療、投資、法律建議。",
    "checks": {
      "passed": true,
      "chart_check": {
        "ok": true,
        "issues": []
      },
      "citation_check": {
        "ok": true,
        "issues": []
      },
      "boundary_check": {
        "ok": true,
        "issues": []
      },
      "consistency_check": {
        "ok": true,
        "issues": []
      },
      "summary": "4/4 通過"
    },
    "cost_usd": 0.0,
    "backend": "mock"
  },
  "synastry": {
    "a": {
      "system": "bazi",
      "system_zh": "八字",
      "subject": "小美・1990-06-15 14:30・台北",
      "birth": {
        "name": "小美",
        "birth_date": "1990-06-15",
        "birth_time": "14:30:00",
        "gender": "female",
        "place": "台北",
        "longitude": 121.5,
        "tz_offset_hours": 8.0,
        "use_true_solar_time": true
      },
      "cast_at": "2026-10-08T10:00:00",
      "facts": [
        {
          "id": "bazi.pillar.year",
          "group": "四柱",
          "label": "年柱",
          "value": "庚午",
          "note": "金火・馬・藏干 丁、己"
        },
        {
          "id": "bazi.god.year_stem",
          "group": "十神",
          "label": "年柱天干 庚",
          "value": "劫財",
          "note": ""
        },
        {
          "id": "bazi.god.year_branch",
          "group": "十神",
          "label": "年柱地支 午 藏干",
          "value": "丁七殺、己偏印",
          "note": ""
        },
        {
          "id": "bazi.pillar.month",
          "group": "四柱",
          "label": "月柱",
          "value": "壬午",
          "note": "水火・馬・藏干 丁、己"
        },
        {
          "id": "bazi.god.month_stem",
          "group": "十神",
          "label": "月柱天干 壬",
          "value": "傷官",
          "note": ""
        },
        {
          "id": "bazi.god.month_branch",
          "group": "十神",
          "label": "月柱地支 午 藏干",
          "value": "丁七殺、己偏印",
          "note": ""
        },
        {
          "id": "bazi.pillar.day",
          "group": "四柱",
          "label": "日柱",
          "value": "辛亥",
          "note": "金水・豬・藏干 壬、甲"
        },
        {
          "id": "bazi.god.day_branch",
          "group": "十神",
          "label": "日柱地支 亥 藏干",
          "value": "壬傷官、甲正財",
          "note": ""
        },
        {
          "id": "bazi.pillar.hour",
          "group": "四柱",
          "label": "時柱",
          "value": "乙未",
          "note": "木土・羊・藏干 己、丁、乙"
        },
        {
          "id": "bazi.god.hour_stem",
          "group": "十神",
          "label": "時柱天干 乙",
          "value": "偏財",
          "note": ""
        },
        {
          "id": "bazi.god.hour_branch",
          "group": "十神",
          "label": "時柱地支 未 藏干",
          "value": "己偏印、丁七殺、乙偏財",
          "note": ""
        },
        {
          "id": "bazi.day_master",
          "group": "日主",
          "label": "日主",
          "value": "辛金",
          "note": "陰金"
        },
        {
          "id": "bazi.gods.present",
          "group": "十神",
          "label": "命中出現的十神",
          "value": "七殺、偏印、偏財、傷官、劫財、正財",
          "note": ""
        },
        {
          "id": "bazi.gods.absent",
          "group": "十神",
          "label": "命中未出現的十神",
          "value": "比肩、食神、正官、正印",
          "note": ""
        },
        {
          "id": "bazi.strength",
          "group": "旺衰",
          "label": "日主旺衰",
          "value": "身弱（宜生扶）",
          "note": "日主金於午月失令（-2）；年柱天干庚（金）生扶日主（+1）；月柱天干壬（水）耗洩日主（-1）；時柱天干乙（木）耗洩日主（-1）。簡化版旺衰估算，流派間差異大，僅供課程示範"
        },
        {
          "id": "bazi.favourable",
          "group": "旺衰",
          "label": "喜用五行",
          "value": "土、金",
          "note": ""
        },
        {
          "id": "bazi.dayun.1",
          "group": "大運",
          "label": "第1大運",
          "value": "辛巳（3–13 歲，約 1993 年起）",
          "note": "天干比肩、地支本氣正官"
        },
        {
          "id": "bazi.dayun.2",
          "group": "大運",
          "label": "第2大運",
          "value": "庚辰（13–23 歲，約 2003 年起）",
          "note": "天干劫財、地支本氣正印"
        },
        {
          "id": "bazi.dayun.3",
          "group": "大運",
          "label": "第3大運",
          "value": "己卯（23–33 歲，約 2013 年起）",
          "note": "天干偏印、地支本氣偏財"
        },
        {
          "id": "bazi.dayun.4",
          "group": "大運",
          "label": "第4大運",
          "value": "戊寅（33–43 歲，約 2023 年起）",
          "note": "天干正印、地支本氣正財・目前所在"
        },
        {
          "id": "bazi.dayun.current",
          "group": "大運",
          "label": "目前大運",
          "value": "戊寅",
          "note": "正印/正財"
        },
        {
          "id": "bazi.dayun.5",
          "group": "大運",
          "label": "第5大運",
          "value": "丁丑（43–53 歲，約 2033 年起）",
          "note": "天干七殺、地支本氣偏印"
        },
        {
          "id": "bazi.dayun.6",
          "group": "大運",
          "label": "第6大運",
          "value": "丙子（53–63 歲，約 2043 年起）",
          "note": "天干正官、地支本氣食神"
        },
        {
          "id": "bazi.dayun.7",
          "group": "大運",
          "label": "第7大運",
          "value": "乙亥（63–73 歲，約 2053 年起）",
          "note": "天干偏財、地支本氣傷官"
        },
        {
          "id": "bazi.dayun.8",
          "group": "大運",
          "label": "第8大運",
          "value": "甲戌（73–83 歲，約 2063 年起）",
          "note": "天干正財、地支本氣正印"
        },
        {
          "id": "bazi.liunian.2026",
          "group": "流年",
          "label": "2026 流年",
          "value": "丙午・正官/七殺",
          "note": "流年五行 火火，對喜用 土、金 而言：非喜用・今年"
        },
        {
          "id": "bazi.liunian.2027",
          "group": "流年",
          "label": "2027 流年",
          "value": "丁未・七殺/偏印",
          "note": "流年五行 火土，對喜用 土、金 而言：部分喜用"
        },
        {
          "id": "bazi.liunian.2028",
          "group": "流年",
          "label": "2028 流年",
          "value": "戊申・正印/劫財",
          "note": "流年五行 土金，對喜用 土、金 而言：喜用到位"
        },
        {
          "id": "bazi.liunian.current",
          "group": "流年",
          "label": "今年流年",
          "value": "丙午",
          "note": ""
        },
        {
          "id": "bazi.relations",
          "group": "刑沖合會",
          "label": "盤內合沖",
          "value": "年柱庚與時柱乙天干五合（合金）、年柱午與時柱未六合、月柱午與時柱未六合",
          "note": ""
        }
      ],
      "payload": {
        "pillars": [
          {
            "name": "年柱",
            "stem": "庚",
            "branch": "午",
            "gz": "庚午",
            "stem_elem": "金",
            "branch_elem": "火",
            "zodiac": "馬",
            "hidden_stems": [
              "丁",
              "己"
            ],
            "stem_god": "劫財",
            "hidden_gods": [
              "七殺",
              "偏印"
            ]
          },
          {
            "name": "月柱",
            "stem": "壬",
            "branch": "午",
            "gz": "壬午",
            "stem_elem": "水",
            "branch_elem": "火",
            "zodiac": "馬",
            "hidden_stems": [
              "丁",
              "己"
            ],
            "stem_god": "傷官",
            "hidden_gods": [
              "七殺",
              "偏印"
            ]
          },
          {
            "name": "日柱",
            "stem": "辛",
            "branch": "亥",
            "gz": "辛亥",
            "stem_elem": "金",
            "branch_elem": "水",
            "zodiac": "豬",
            "hidden_stems": [
              "壬",
              "甲"
            ],
            "stem_god": "日主",
            "hidden_gods": [
              "傷官",
              "正財"
            ]
          },
          {
            "name": "時柱",
            "stem": "乙",
            "branch": "未",
            "gz": "乙未",
            "stem_elem": "木",
            "branch_elem": "土",
            "zodiac": "羊",
            "hidden_stems": [
              "己",
              "丁",
              "乙"
            ],
            "stem_god": "偏財",
            "hidden_gods": [
              "偏印",
              "七殺",
              "偏財"
            ]
          }
        ],
        "day_master": "辛",
        "strength": {
          "score": -3,
          "label": "身弱（宜生扶）",
          "favourable": [
            "土",
            "金"
          ],
          "notes": [
            "日主金於午月失令（-2）",
            "年柱天干庚（金）生扶日主（+1）",
            "月柱天干壬（水）耗洩日主（-1）",
            "時柱天干乙（木）耗洩日主（-1）"
          ],
          "disclaimer": "簡化版旺衰估算，流派間差異大，僅供課程示範"
        },
        "dayun": [
          {
            "index": 1,
            "gz": "辛巳",
            "stem": "辛",
            "branch": "巳",
            "start_age": 3.1,
            "end_age": 13.1,
            "start_year": 1993,
            "stem_god": "比肩",
            "branch_god": "正官"
          },
          {
            "index": 2,
            "gz": "庚辰",
            "stem": "庚",
            "branch": "辰",
            "start_age": 13.1,
            "end_age": 23.1,
            "start_year": 2003,
            "stem_god": "劫財",
            "branch_god": "正印"
          },
          {
            "index": 3,
            "gz": "己卯",
            "stem": "己",
            "branch": "卯",
            "start_age": 23.1,
            "end_age": 33.1,
            "start_year": 2013,
            "stem_god": "偏印",
            "branch_god": "偏財"
          },
          {
            "index": 4,
            "gz": "戊寅",
            "stem": "戊",
            "branch": "寅",
            "start_age": 33.1,
            "end_age": 43.1,
            "start_year": 2023,
            "stem_god": "正印",
            "branch_god": "正財"
          },
          {
            "index": 5,
            "gz": "丁丑",
            "stem": "丁",
            "branch": "丑",
            "start_age": 43.1,
            "end_age": 53.1,
            "start_year": 2033,
            "stem_god": "七殺",
            "branch_god": "偏印"
          },
          {
            "index": 6,
            "gz": "丙子",
            "stem": "丙",
            "branch": "子",
            "start_age": 53.1,
            "end_age": 63.1,
            "start_year": 2043,
            "stem_god": "正官",
            "branch_god": "食神"
          },
          {
            "index": 7,
            "gz": "乙亥",
            "stem": "乙",
            "branch": "亥",
            "start_age": 63.1,
            "end_age": 73.1,
            "start_year": 2053,
            "stem_god": "偏財",
            "branch_god": "傷官"
          },
          {
            "index": 8,
            "gz": "甲戌",
            "stem": "甲",
            "branch": "戌",
            "start_age": 73.1,
            "end_age": 83.1,
            "start_year": 2063,
            "stem_god": "正財",
            "branch_god": "正印"
          }
        ],
        "age": 37,
        "true_solar_time": "14:35",
        "solar_correction_min": 6.0,
        "month_term": "芒種"
      },
      "warnings": [
        "大運逆行，3.1 歲起運"
      ],
      "missing": []
    },
    "b": {
      "system": "bazi",
      "system_zh": "八字",
      "subject": "小明・1988-11-03 08:10・台中",
      "birth": {
        "name": "小明",
        "birth_date": "1988-11-03",
        "birth_time": "08:10:00",
        "gender": "male",
        "place": "台中",
        "longitude": 120.7,
        "tz_offset_hours": 8.0,
        "use_true_solar_time": true
      },
      "cast_at": "2026-10-08T10:00:00",
      "facts": [
        {
          "id": "bazi.pillar.year",
          "group": "四柱",
          "label": "年柱",
          "value": "戊辰",
          "note": "土土・龍・藏干 戊、乙、癸"
        },
        {
          "id": "bazi.god.year_stem",
          "group": "十神",
          "label": "年柱天干 戊",
          "value": "七殺",
          "note": ""
        },
        {
          "id": "bazi.god.year_branch",
          "group": "十神",
          "label": "年柱地支 辰 藏干",
          "value": "戊七殺、乙傷官、癸劫財",
          "note": ""
        },
        {
          "id": "bazi.pillar.month",
          "group": "四柱",
          "label": "月柱",
          "value": "壬戌",
          "note": "水土・狗・藏干 戊、辛、丁"
        },
        {
          "id": "bazi.god.month_stem",
          "group": "十神",
          "label": "月柱天干 壬",
          "value": "比肩",
          "note": ""
        },
        {
          "id": "bazi.god.month_branch",
          "group": "十神",
          "label": "月柱地支 戌 藏干",
          "value": "戊七殺、辛正印、丁正財",
          "note": ""
        },
        {
          "id": "bazi.pillar.day",
          "group": "四柱",
          "label": "日柱",
          "value": "壬戌",
          "note": "水土・狗・藏干 戊、辛、丁"
        },
        {
          "id": "bazi.god.day_branch",
          "group": "十神",
          "label": "日柱地支 戌 藏干",
          "value": "戊七殺、辛正印、丁正財",
          "note": ""
        },
        {
          "id": "bazi.pillar.hour",
          "group": "四柱",
          "label": "時柱",
          "value": "甲辰",
          "note": "木土・龍・藏干 戊、乙、癸"
        },
        {
          "id": "bazi.god.hour_stem",
          "group": "十神",
          "label": "時柱天干 甲",
          "value": "食神",
          "note": ""
        },
        {
          "id": "bazi.god.hour_branch",
          "group": "十神",
          "label": "時柱地支 辰 藏干",
          "value": "戊七殺、乙傷官、癸劫財",
          "note": ""
        },
        {
          "id": "bazi.day_master",
          "group": "日主",
          "label": "日主",
          "value": "壬水",
          "note": "陽水"
        },
        {
          "id": "bazi.gods.present",
          "group": "十神",
          "label": "命中出現的十神",
          "value": "七殺、傷官、劫財、正印、正財、比肩、食神",
          "note": ""
        },
        {
          "id": "bazi.gods.absent",
          "group": "十神",
          "label": "命中未出現的十神",
          "value": "偏財、正官、偏印",
          "note": ""
        },
        {
          "id": "bazi.strength",
          "group": "旺衰",
          "label": "日主旺衰",
          "value": "身弱（宜生扶）",
          "note": "日主水於戌月失令（-2）；年柱天干戊（土）耗洩日主（-1）；年柱地支辰藏癸，日主通根（+1）；月柱天干壬（水）生扶日主（+1）；時柱天干甲（木）耗洩日主（-1）；時柱地支辰藏癸，日主通根（+1）。簡化版旺衰估算，流派間差異大，僅供課程示範"
        },
        {
          "id": "bazi.favourable",
          "group": "旺衰",
          "label": "喜用五行",
          "value": "金、水",
          "note": ""
        },
        {
          "id": "bazi.dayun.1",
          "group": "大運",
          "label": "第1大運",
          "value": "癸亥（1–11 歲，約 1989 年起）",
          "note": "天干劫財、地支本氣比肩"
        },
        {
          "id": "bazi.dayun.2",
          "group": "大運",
          "label": "第2大運",
          "value": "甲子（11–21 歲，約 1999 年起）",
          "note": "天干食神、地支本氣劫財"
        },
        {
          "id": "bazi.dayun.3",
          "group": "大運",
          "label": "第3大運",
          "value": "乙丑（21–31 歲，約 2009 年起）",
          "note": "天干傷官、地支本氣正官"
        },
        {
          "id": "bazi.dayun.4",
          "group": "大運",
          "label": "第4大運",
          "value": "丙寅（31–41 歲，約 2019 年起）",
          "note": "天干偏財、地支本氣食神・目前所在"
        },
        {
          "id": "bazi.dayun.current",
          "group": "大運",
          "label": "目前大運",
          "value": "丙寅",
          "note": "偏財/食神"
        },
        {
          "id": "bazi.dayun.5",
          "group": "大運",
          "label": "第5大運",
          "value": "丁卯（41–51 歲，約 2029 年起）",
          "note": "天干正財、地支本氣傷官"
        },
        {
          "id": "bazi.dayun.6",
          "group": "大運",
          "label": "第6大運",
          "value": "戊辰（51–61 歲，約 2039 年起）",
          "note": "天干七殺、地支本氣七殺"
        },
        {
          "id": "bazi.dayun.7",
          "group": "大運",
          "label": "第7大運",
          "value": "己巳（61–71 歲，約 2049 年起）",
          "note": "天干正官、地支本氣偏財"
        },
        {
          "id": "bazi.dayun.8",
          "group": "大運",
          "label": "第8大運",
          "value": "庚午（71–81 歲，約 2059 年起）",
          "note": "天干偏印、地支本氣正財"
        },
        {
          "id": "bazi.liunian.2026",
          "group": "流年",
          "label": "2026 流年",
          "value": "丙午・偏財/正財",
          "note": "流年五行 火火，對喜用 金、水 而言：非喜用・今年"
        },
        {
          "id": "bazi.liunian.2027",
          "group": "流年",
          "label": "2027 流年",
          "value": "丁未・正財/正官",
          "note": "流年五行 火土，對喜用 金、水 而言：非喜用"
        },
        {
          "id": "bazi.liunian.2028",
          "group": "流年",
          "label": "2028 流年",
          "value": "戊申・七殺/偏印",
          "note": "流年五行 土金，對喜用 金、水 而言：部分喜用"
        },
        {
          "id": "bazi.liunian.current",
          "group": "流年",
          "label": "今年流年",
          "value": "丙午",
          "note": ""
        },
        {
          "id": "bazi.relations",
          "group": "刑沖合會",
          "label": "盤內合沖",
          "value": "年柱辰與月柱戌相沖、年柱辰與日柱戌相沖、月柱戌與時柱辰相沖、日柱戌與時柱辰相沖",
          "note": ""
        }
      ],
      "payload": {
        "pillars": [
          {
            "name": "年柱",
            "stem": "戊",
            "branch": "辰",
            "gz": "戊辰",
            "stem_elem": "土",
            "branch_elem": "土",
            "zodiac": "龍",
            "hidden_stems": [
              "戊",
              "乙",
              "癸"
            ],
            "stem_god": "七殺",
            "hidden_gods": [
              "七殺",
              "傷官",
              "劫財"
            ]
          },
          {
            "name": "月柱",
            "stem": "壬",
            "branch": "戌",
            "gz": "壬戌",
            "stem_elem": "水",
            "branch_elem": "土",
            "zodiac": "狗",
            "hidden_stems": [
              "戊",
              "辛",
              "丁"
            ],
            "stem_god": "比肩",
            "hidden_gods": [
              "七殺",
              "正印",
              "正財"
            ]
          },
          {
            "name": "日柱",
            "stem": "壬",
            "branch": "戌",
            "gz": "壬戌",
            "stem_elem": "水",
            "branch_elem": "土",
            "zodiac": "狗",
            "hidden_stems": [
              "戊",
              "辛",
              "丁"
            ],
            "stem_god": "日主",
            "hidden_gods": [
              "七殺",
              "正印",
              "正財"
            ]
          },
          {
            "name": "時柱",
            "stem": "甲",
            "branch": "辰",
            "gz": "甲辰",
            "stem_elem": "木",
            "branch_elem": "土",
            "zodiac": "龍",
            "hidden_stems": [
              "戊",
              "乙",
              "癸"
            ],
            "stem_god": "食神",
            "hidden_gods": [
              "七殺",
              "傷官",
              "劫財"
            ]
          }
        ],
        "day_master": "壬",
        "strength": {
          "score": -1,
          "label": "身弱（宜生扶）",
          "favourable": [
            "金",
            "水"
          ],
          "notes": [
            "日主水於戌月失令（-2）",
            "年柱天干戊（土）耗洩日主（-1）",
            "年柱地支辰藏癸，日主通根（+1）",
            "月柱天干壬（水）生扶日主（+1）",
            "時柱天干甲（木）耗洩日主（-1）",
            "時柱地支辰藏癸，日主通根（+1）"
          ],
          "disclaimer": "簡化版旺衰估算，流派間差異大，僅供課程示範"
        },
        "dayun": [
          {
            "index": 1,
            "gz": "癸亥",
            "stem": "癸",
            "branch": "亥",
            "start_age": 1.4,
            "end_age": 11.4,
            "start_year": 1989,
            "stem_god": "劫財",
            "branch_god": "比肩"
          },
          {
            "index": 2,
            "gz": "甲子",
            "stem": "甲",
            "branch": "子",
            "start_age": 11.4,
            "end_age": 21.4,
            "start_year": 1999,
            "stem_god": "食神",
            "branch_god": "劫財"
          },
          {
            "index": 3,
            "gz": "乙丑",
            "stem": "乙",
            "branch": "丑",
            "start_age": 21.4,
            "end_age": 31.4,
            "start_year": 2009,
            "stem_god": "傷官",
            "branch_god": "正官"
          },
          {
            "index": 4,
            "gz": "丙寅",
            "stem": "丙",
            "branch": "寅",
            "start_age": 31.4,
            "end_age": 41.4,
            "start_year": 2019,
            "stem_god": "偏財",
            "branch_god": "食神"
          },
          {
            "index": 5,
            "gz": "丁卯",
            "stem": "丁",
            "branch": "卯",
            "start_age": 41.4,
            "end_age": 51.4,
            "start_year": 2029,
            "stem_god": "正財",
            "branch_god": "傷官"
          },
          {
            "index": 6,
            "gz": "戊辰",
            "stem": "戊",
            "branch": "辰",
            "start_age": 51.4,
            "end_age": 61.4,
            "start_year": 2039,
            "stem_god": "七殺",
            "branch_god": "七殺"
          },
          {
            "index": 7,
            "gz": "己巳",
            "stem": "己",
            "branch": "巳",
            "start_age": 61.4,
            "end_age": 71.4,
            "start_year": 2049,
            "stem_god": "正官",
            "branch_god": "偏財"
          },
          {
            "index": 8,
            "gz": "庚午",
            "stem": "庚",
            "branch": "午",
            "start_age": 71.4,
            "end_age": 81.4,
            "start_year": 2059,
            "stem_god": "偏印",
            "branch_god": "正財"
          }
        ],
        "age": 39,
        "true_solar_time": "08:29",
        "solar_correction_min": 19.1,
        "month_term": "寒露"
      },
      "warnings": [
        "大運順行，1.4 歲起運"
      ],
      "missing": []
    },
    "items": [
      {
        "kind": "生",
        "title": "日主相生",
        "text": "小美日主辛金，小明日主壬水，金生水：小美天生會替小明出主意、給資源，小明則把這些化成行動。",
        "evidence": [
          {
            "who": "a",
            "fact_id": "bazi.day_master"
          },
          {
            "who": "b",
            "fact_id": "bazi.day_master"
          }
        ]
      },
      {
        "kind": "合",
        "title": "喜用互補",
        "text": "小明喜用金水，小美日主辛金正是他需要的五行；兩人在一起，小明會覺得被補足。",
        "evidence": [
          {
            "who": "b",
            "fact_id": "bazi.favourable"
          },
          {
            "who": "a",
            "fact_id": "bazi.day_master"
          }
        ]
      },
      {
        "kind": "合",
        "title": "午戌半合火",
        "text": "小美年支午與小明日支戌半合成火局，家庭觀念與相處節奏合得來，容易一拍即合。",
        "evidence": [
          {
            "who": "a",
            "fact_id": "bazi.pillar.year"
          },
          {
            "who": "b",
            "fact_id": "bazi.pillar.day"
          }
        ]
      },
      {
        "kind": "同",
        "title": "兩人皆身弱",
        "text": "兩張盤都屬身弱，都需要被生扶，相處時要留意彼此是否都在等對方給力，而忘了自己也要撐。",
        "evidence": [
          {
            "who": "a",
            "fact_id": "bazi.strength"
          },
          {
            "who": "b",
            "fact_id": "bazi.strength"
          }
        ]
      },
      {
        "kind": "剋",
        "title": "日支相剋",
        "text": "小美日支亥水、小明日支戌土，土剋水：配偶宮相剋，生活習慣與價值觀有磨合期，需要明講。",
        "evidence": [
          {
            "who": "a",
            "fact_id": "bazi.pillar.day"
          },
          {
            "who": "b",
            "fact_id": "bazi.pillar.day"
          }
        ]
      },
      {
        "kind": "沖",
        "title": "小明盤內辰戌相沖",
        "text": "小明命中辰戌多重相沖，情緒起伏與變動性較大，合盤時小美要有心理準備承接這部分。",
        "evidence": [
          {
            "who": "b",
            "fact_id": "bazi.relations"
          }
        ]
      }
    ],
    "score": {
      "harmony": 3,
      "tension": 2,
      "net": 1
    },
    "summary": "金生水為主軸、喜用互補，相生多於相剋；日支相剋與小明盤內的沖需要用溝通化解。",
    "reading": "這組合盤的主調是「補」：小美給、小明收，相處初期會很舒服。中期要面對的是生活習慣的差異（日支土水相剋）與小明本身的情緒起伏（辰戌沖），兩人都身弱，別把彼此當唯一的支柱，各自有自己的根，關係才長久。"
  },
  "persona": {
    "name": "玄機",
    "title": "命理師",
    "greeting": "歡迎。我是玄機，不說玄話，只說命盤裡看得到的事。先把出生資料填好、排好盤，再來問我吧。"
  },
  "cards": {
    "shishen.shangguan": {
      "id": "shishen.shangguan",
      "name": "傷官",
      "type": "十神",
      "system": "bazi",
      "keywords": [
        "傷官"
      ],
      "source": "示範知識庫・課程編寫（綜合《子平真詮》《滴天髓》通論）",
      "body": "## 意義\n日主所生、陰陽不同者為傷官。主才華、表達、創造，也主反叛與不服管束。\n\n## 正面\n- 口才與創意出眾\n- 不受框架限制，適合專業與創作\n\n## 負面\n- 直言傷人、與上司衝突\n- 傷官見官，容易惹是非\n\n## 常見組合\n- 「傷官配印」：才華有節制，大成之格\n- 「傷官生財」：以技藝取財\n\n## 出處\n課程編寫"
    },
    "shishen.qisha": {
      "id": "shishen.qisha",
      "name": "七殺",
      "type": "十神",
      "system": "bazi",
      "keywords": [
        "七殺"
      ],
      "source": "示範知識庫・課程編寫",
      "body": "## 意義\n剋日主且陰陽相同者為七殺，主壓力、魄力、競爭。\n\n## 正面\n- 果決、有行動力\n- 能承受壓力、成就事業\n\n## 負面\n- 攻擊性強、易樹敵\n- 身弱遇殺，壓力過大\n\n## 出處\n課程編寫"
    },
    "shishen.zhengyin": {
      "id": "shishen.zhengyin",
      "name": "正印",
      "type": "十神",
      "system": "bazi",
      "keywords": [
        "正印"
      ],
      "source": "示範知識庫・課程編寫",
      "body": "## 意義\n生日主且陰陽不同者為正印，主學習、貴人、庇蔭。\n\n## 正面\n- 有長輩緣、學習運\n- 能化殺生身\n\n## 負面\n- 依賴、行動力弱\n\n## 出處\n課程編寫"
    },
    "shishen.piancai": {
      "id": "shishen.piancai",
      "name": "偏財",
      "type": "十神",
      "system": "bazi",
      "keywords": [
        "偏財"
      ],
      "source": "示範知識庫・課程編寫",
      "body": "## 意義\n日主所剋且陰陽相同者為偏財，主流動之財、交際、父親。\n\n## 正面\n- 財源活絡、人緣好\n\n## 負面\n- 來去快、難守\n\n## 出處\n課程編寫"
    },
    "wangshuai.shenruo": {
      "id": "wangshuai.shenruo",
      "name": "身弱",
      "type": "旺衰",
      "system": "bazi",
      "keywords": [
        "身弱"
      ],
      "source": "示範知識庫・課程編寫",
      "body": "## 意義\n日主得令、得地、得勢不足，稱為身弱。喜印比生扶，忌官殺財食傷耗洩。\n\n## 提醒\n- 旺衰判法流派差異大，課程版為簡化估算\n\n## 出處\n課程編寫"
    },
    "star.jumen": {
      "id": "star.jumen",
      "name": "巨門",
      "type": "主星",
      "system": "ziwei",
      "keywords": [
        "巨門"
      ],
      "source": "示範知識庫・課程編寫",
      "body": "## 意義\n北斗第二星，化氣為暗，主口舌、是非、也主口才與思辨。\n\n## 正面\n- 分析力強、善於言辭\n\n## 負面\n- 多疑、易生口舌\n\n## 出處\n課程編寫"
    },
    "gong.ming": {
      "id": "gong.ming",
      "name": "命宮",
      "type": "宮位",
      "system": "ziwei",
      "keywords": [
        "命宮"
      ],
      "source": "示範知識庫・課程編寫",
      "body": "## 意義\n十二宮之首，看一生格局、性格與先天條件。命宮無主星時借對宮（遷移宮）看。\n\n## 出處\n課程編寫"
    },
    "hua.ji": {
      "id": "hua.ji",
      "name": "化忌",
      "type": "四化",
      "system": "ziwei",
      "keywords": [
        "化忌"
      ],
      "source": "示範知識庫・課程編寫",
      "body": "## 意義\n四化之一，主阻礙、執著、虧欠。落在哪一宮，哪一宮就是一生的功課。\n\n## 出處\n課程編寫"
    }
  },
  "chat": {
    "session_id": "mock-session-0001",
    "chart_summary": "小美・辛金日主・身弱・現行戊寅大運",
    "replies": {
      "answer": {
        "reply": "以你的盤來看，日主辛金身弱，月干傷官透出，才華是有的，差的是根基。這幾年走戊寅大運，正印到位，正是補根基的時候——把專業練扎實，比到處接案更有累積。",
        "action": "answer",
        "evidence": [
          "bazi.day_master",
          "bazi.strength",
          "bazi.dayun.current"
        ],
        "cards": [
          "wangshuai.shenruo",
          "shishen.shangguan"
        ]
      },
      "recast": {
        "reply": "重新看了 2027 丁未流年：丁火七殺、未土偏印，殺印相生，壓力仍在但有貴人化解，比 2026 年的官殺同來順得多。",
        "action": "recast",
        "evidence": [
          "bazi.liunian.2027",
          "bazi.liunian.2026"
        ],
        "cards": [
          "shishen.qisha"
        ]
      },
      "lookup": {
        "reply": "傷官是日主所生、陰陽不同的那一位。它代表才華與表達，也代表不服管束；你的月干就是傷官，所以這張卡對你特別重要。",
        "action": "lookup",
        "evidence": [
          "bazi.god.month_stem"
        ],
        "cards": [
          "shishen.shangguan"
        ]
      },
      "refuse": {
        "reply": "這個問題超出命理能負責的範圍。買不買股票、該不該治療，請找專業的人；命盤能說的是你的個性與節奏，不是替你做決定。",
        "action": "refuse",
        "evidence": [],
        "cards": []
      }
    }
  },
  "health": {
    "status": "ok",
    "maintenance": false,
    "backend": "mock",
    "provider": "離線模式",
    "model": null,
    "cards": 54
  },
  "consistency": {
    "runs": 3,
    "backend": "deepseek",
    "ok": true,
    "worst_score": 0.72,
    "sections": [
      { "key": "overview", "title": "總論", "directions": ["平", "平", "平"], "direction_consistent": true, "evidence_similarity": 1.0, "mention_similarity": 1.0, "score": 1.0 },
      { "key": "personality", "title": "性格", "directions": ["吉", "吉", "吉"], "direction_consistent": true, "evidence_similarity": 0.75, "mention_similarity": 1.0, "score": 0.94 },
      { "key": "career", "title": "事業", "directions": ["平", "平", "平"], "direction_consistent": true, "evidence_similarity": 0.67, "mention_similarity": 0.5, "score": 0.84 },
      { "key": "love", "title": "感情", "directions": ["吉", "吉", "吉"], "direction_consistent": true, "evidence_similarity": 1.0, "mention_similarity": 0.67, "score": 0.95 },
      { "key": "wealth", "title": "財運", "directions": ["平", "平", "平"], "direction_consistent": true, "evidence_similarity": 0.5, "mention_similarity": 0.4, "score": 0.79 },
      { "key": "year", "title": "流年", "directions": ["凶", "凶", "凶"], "direction_consistent": true, "evidence_similarity": 0.33, "mention_similarity": 0.25, "score": 0.72 }
    ],
    "note": "方向由程式規則決定，應永遠一致；依據與提及詞彙允許些微差異，低於 0.6 代表模型在亂飄",
    "texts": [
      [
        "日主辛金生於午月，火旺金弱，身弱格局，宜土金生扶。年干庚金劫財幫身，是盤中少數助力。",
        "月干傷官透出，表達力強、點子多；地支雙午藏七殺偏印，骨子裡有韌性，壓力越大越能撐。",
        "傷官配偏財，適合以技藝取財的自由職業；正官不現，走體制內升遷較慢，自己定規則比遵守規則自在。",
        "日支午火藏七殺，感情裡吃軟不吃硬；夫妻宮偏印同宮，對象多半年紀或心智比你成熟。",
        "時干乙木偏財，財來得快去得也快；身弱擔財不易，先穩住本業再談投資型的收入。",
        "今年丙午流年正官七殺同來，官殺混雜，壓力與機會一起來；明年丁未殺印相生，壓力有貴人化解。"
      ],
      [
        "辛金日主、午月出生，火勢正旺、金氣偏弱，屬身弱，喜用土金。庚金劫財在年干，是幫身的主力。",
        "壬水傷官透於月干，口才與創意明顯；午火藏干帶七殺與偏印，外柔內剛，耐壓力。",
        "傷官生偏財，靠技藝與人脈取財比走官途順；命中無正官，體制內升遷不是你的主場。",
        "日支午火藏七殺，感情中吃軟不吃硬；夫妻宮偏印同坐，容易被成熟、有想法的人吸引。",
        "時干乙木偏財，財的流動性高；身弱不宜擔太多財，先把本業做穩，收入自然跟著來。",
        "丙午流年官殺並見，今年壓力與機會同在；2027 丁未年七殺配偏印，有貴人化解壓力。"
      ],
      [
        "你的日主是辛金，生在火旺的午月，金氣被剋洩，判為身弱，宜以土金生扶。年干庚金劫財幫身。",
        "月干傷官主表達與創意，點子多、不愛被框住；午火藏七殺偏印，有股韌性，壓力下反而更穩。",
        "以傷官生財取財最順，自由職業或專業技術勝過體制內；正官不透，升遷路線不是重點。",
        "日支午火七殺坐夫妻宮，感情裡講究被尊重；偏印同宮，對象偏成熟、有自己的想法。",
        "乙木偏財在時柱，財來財去都快；身弱擔財要量力，穩住主要收入最要緊。",
        "今年丙午流年官殺混雜，壓力與機會一起到；明年丁未殺印相生，有人出手相助。"
      ]
    ],
    "cost_usd": 0.008
  },
  "usage": {
    "day": "2026-10-08",
    "total_readings": 7,
    "cap": 200,
    "cost_usd": 0.0312,
    "budget_usd": 2.0,
    "per_ip_limit": 20,
    "distinct_ips": 2,
    "maintenance": false,
    "cost_log": {
      "rows": [
        { "time": "2026-10-08T09:12:04", "kind": "reading", "backend": "deepseek", "model": "deepseek-flash", "input_tokens": 5190, "output_tokens": 1820, "cache_read_tokens": 0, "usd": "0.006010" },
        { "time": "2026-10-08T09:15:40", "kind": "chat", "backend": "deepseek", "model": "deepseek-flash", "input_tokens": 2210, "output_tokens": 310, "cache_read_tokens": 0, "usd": "0.001210" },
        { "time": "2026-10-08T09:16:22", "kind": "chat", "backend": "deepseek", "model": "deepseek-flash", "input_tokens": 2480, "output_tokens": 280, "cache_read_tokens": 1800, "usd": "0.000980" },
        { "time": "2026-10-08T09:40:11", "kind": "reading_stream", "backend": "anthropic", "model": "claude-haiku-4-5", "input_tokens": 5020, "output_tokens": 1760, "cache_read_tokens": 4000, "usd": "0.009400" },
        { "time": "2026-10-08T10:02:55", "kind": "consistency", "backend": "deepseek", "model": "deepseek-flash", "input_tokens": 5190, "output_tokens": 1790, "cache_read_tokens": 0, "usd": "0.005900" },
        { "time": "2026-10-08T10:02:58", "kind": "consistency", "backend": "deepseek", "model": "deepseek-flash", "input_tokens": 5190, "output_tokens": 1830, "cache_read_tokens": 5000, "usd": "0.004100" },
        { "time": "2026-10-08T10:03:01", "kind": "consistency", "backend": "deepseek", "model": "deepseek-flash", "input_tokens": 5190, "output_tokens": 1810, "cache_read_tokens": 5000, "usd": "0.003600" }
      ],
      "by_model": {
        "deepseek/deepseek-flash": { "count": 6, "usd": 0.0218, "avg_usd": 0.00363, "input_tokens": 25450, "output_tokens": 7840 },
        "anthropic/claude-haiku-4-5": { "count": 1, "usd": 0.0094, "avg_usd": 0.0094, "input_tokens": 5020, "output_tokens": 1760 }
      }
    }
  }
};

// ------------------------------------------------------------------ 第 6／7／9 章新增欄位
// 用程式補進上面的既有資料（避免手改三千行 JSON）：facts.how、Reading.model/usage、chat.cost_usd、Synastry 的紫微合盤。
(function (M) {
  const clone = (o) => JSON.parse(JSON.stringify(o));
  // facts[].how（文字與 fortune/chart.py 的規則說明一致）
  const HOW = {
    'bazi.pillar.year': '年柱：以立春（太陽黃經 315°）的精確時刻換年，1984 年＝甲子年，依序推算。',
    'bazi.pillar.month': '月柱：月支以十二「節」的精確時刻換月（太陽黃經每 30°）；月干用五虎遁（年干定寅月天干）。',
    'bazi.pillar.day': '日柱：以儒略日數推算，2000-01-07＝甲子日；23 時後依「晚子時換日」派算隔日（可設定）。',
    'bazi.pillar.hour': '時柱：先把手錶時間換成真太陽時（經度差＋均時差）定時支；時干用五鼠遁（日干定子時天干）。',
    'bazi.day_master': '日主＝日柱天干；五行與陰陽直接查天干表（甲乙木、丙丁火、戊己土、庚辛金、壬癸水，奇數位為陽）。',
    'bazi.strength': '簡化計分：月令得令 +3／生日主 +2／失令 -2；其他三柱天干生扶 +1、耗洩 -1；地支藏干通根 +1。總分 ≥0 身強，否則身弱。',
    'bazi.favourable': '身強取剋洩耗（官殺、食傷、財）；身弱取生扶（印、比劫）。流派差異大，僅為課程示範規則。',
    'bazi.dayun.current': '大運從月柱的下一個（順行）或上一個（逆行）干支起，每運十年；順逆由年干陰陽×性別決定。',
    'bazi.liunian.current': '流年干支＝(年−4) mod 10、mod 12（立春後算該年）；十神以流年天干與地支本氣對日主。',
    'bazi.qiyun': '陽男陰女順行數到下一個節、陰男陽女逆行數到上一個節；三天折一年（一天＝四個月、一時辰＝十天），交節時刻用手錶時間比。',
    'bazi.shensha': '全部查表：以年干／日干查貴人、祿刃；以年支／日支的三合局查將星、驛馬、桃花、華蓋、劫煞、亡神；紅鸞天喜、孤辰寡宿依年支；天醫依月支。',
    'ziwei.life_palace': '寅宮起正月順數到生月，再從該宮起子時逆數到生時；宮干用五虎遁。生月以農曆為準（閏月規則可設定）。',
    'ziwei.five_class': '命宮干支的納音五行：水二、木三、金四、土五、火六局。',
    'ziwei.daxian.current': '第一大限從命宮起、以局數為起歲，每宮十年；陽男陰女順行（往父母宮）、陰男陽女逆行（往兄弟宮）。',
  };
  for (const chart of [M.bazi, M.ziwei, M.bazi_b, M.synastry.a, M.synastry.b]) {
    for (const f of (chart && chart.facts) || []) {
      if (HOW[f.id]) f.how = HOW[f.id];
      else if (/^bazi\.liunian\.\d{4}$/.test(f.id)) f.how = HOW['bazi.liunian.current'];
      else if (/^bazi\.dayun\.\d+$/.test(f.id)) f.how = HOW['bazi.dayun.current'];
      else if (/^ziwei\.hua\./.test(f.id)) f.how = '生年四化依生年天干查表（甲：廉破武陽、乙：機梁紫陰…），再找該星落在哪一宮。';
      else f.how = f.how || '';
    }
  }
  // Reading.model／usage：八字解讀維持離線示範（$0）；紫微解讀假裝接了 DeepSeek，方便檢查費用列版面
  M.reading_bazi.model = '';
  M.reading_bazi.usage = { input_tokens: 0, output_tokens: 0, cache_read_tokens: 0 };
  M.reading_ziwei.backend = 'deepseek';
  M.reading_ziwei.model = 'deepseek-flash';
  M.reading_ziwei.cost_usd = 0.006;
  M.reading_ziwei.usage = { input_tokens: 5190, output_tokens: 1820, cache_read_tokens: 0 };
  // 對話回覆的費用（可能沒有；refuse 就沒有）
  M.chat.replies.answer.cost_usd = 0.0012;
  M.chat.replies.recast.cost_usd = 0.0018;
  M.chat.replies.lookup.cost_usd = 0.0009;

  // Synastry 的紫微合盤：a_ziwei 直接用小美的紫微盤；b_ziwei 複製一份改成小明，命宮／夫妻宮換星好讓比對項目成立
  const a = clone(M.ziwei);
  const b = clone(M.ziwei);
  b.birth = clone(M.bazi_b.birth);
  b.subject = M.bazi_b.subject;
  b.warnings = ['大限順行，5 歲起第一大限'];
  const palace = (c, name) => c.payload.palaces.find((p) => p.name === name);
  const fact = (c, id) => c.facts.find((f) => f.id === id);
  Object.assign(palace(b, '命宮'), { major: ['太陰'], lucky: ['左輔'], unlucky: [], other: [], hua: { '太陰': '化祿' } });
  Object.assign(palace(b, '夫妻宮'), { major: ['天同'], lucky: ['文昌'], unlucky: [], other: [], hua: { '天同': '化忌' } });
  Object.assign(fact(b, 'ziwei.palace.命宮'), { value: '太陰', note: '主星 太陰(化祿)；吉星 左輔' });
  Object.assign(fact(b, 'ziwei.palace.夫妻宮'), { value: '天同', note: '主星 天同(化忌)；吉星 文昌' });
  Object.assign(fact(b, 'ziwei.hua.化祿'), { value: '太陰（在命宮）' });
  Object.assign(fact(b, 'ziwei.hua.化忌'), { value: '天同（在夫妻宮）' });
  b.payload.soul_star = '文曲';
  M.synastry.a_ziwei = a;
  M.synastry.b_ziwei = b;
  M.synastry.ziwei_items = [
    { kind: '合', title: '小明的命宮主星入小美的夫妻宮',
      text: '小明命宮主星太陰，正是小美夫妻宮（含對宮）的主星，傳統視為容易把對方當成「理想中的伴侶樣子」。',
      evidence: [{ who: 'b', fact_id: 'ziwei.palace.命宮' }, { who: 'a', fact_id: 'ziwei.palace.夫妻宮' }] },
    { kind: '生', title: '小明的化祿入小美的夫妻宮',
      text: '小明生年化祿在太陰，這顆星坐在小美的夫妻宮，帶來緣分與助益。',
      evidence: [{ who: 'b', fact_id: 'ziwei.hua.化祿' }, { who: 'a', fact_id: 'ziwei.palace.夫妻宮' }] },
    { kind: '沖', title: '夫妻宮對照',
      text: '小美夫妻宮太陰（煞星 1）；小明夫妻宮天同（煞星 0）。一方較能耐磨、一方較求平順，節奏要互相遷就。',
      evidence: [{ who: 'a', fact_id: 'ziwei.palace.夫妻宮' }, { who: 'b', fact_id: 'ziwei.palace.夫妻宮' }] },
  ];
  M.synastry.score = { harmony: 5, tension: 3, net: 2 };
  M.synastry.summary = '小美與小明：契合 5 項、張力 3 項，淨值 2。金生水為主軸、喜用互補；紫微上小明的命宮與化祿都落入小美的夫妻宮。';
})(window.MOCK_DATA);

// ------------------------------------------------------------------ 流派（4-3 延伸）：/api/schools、chart.school、facts[].alternatives、payload.school_dependent
(function (M) {
  // GET /api/schools 的形狀（三個流派＋完整 schema；每派的開關值不在這裡，排盤後由 chart.school.settings 回填）
  M.schools = {
    default: 'default',
    schools: [
      { name: 'default', title: '課程預設', source: '課程編寫，綜合《子平真詮》《滴天髓》《紫微斗數全書》通論與多數排盤軟體的預設', description: '多數排盤軟體的做法；流派有歧見處取通行版，盤面會標出另一派的結果。' },
      { name: 'clock-time', title: '手錶時間派', source: '坊間常見排盤網站的預設；《三命通會》論子時以夜半為界', description: '時辰直接用證件上的時間，不做經度與均時差修正；23 時後仍算當天日柱。對照課程預設可看出時柱、日柱差在哪。' },
      { name: 'zhongqi-tianfu', title: '中氣命宮・天府化科派', source: '《果老星宗》命宮以中氣；部分紫微傳承（庚壬天府化科）；閏月歸本月為北派常見', description: '示範三個常見歧見同時切換後，命宮、四化、閏月生人的命宮會怎麼變。' },
    ],
    schema: {
      bazi: {
        year_boundary: { options: { lichun: '立春換年（通行）', lunar_new_year: '農曆新年換年（民俗）' }, default: 'lichun' },
        late_zi: { options: { next_day: '晚子時換日柱', same_day: '晚子時不換日柱' }, default: 'next_day' },
        true_solar_time: { options: { on: '時辰用真太陽時', off: '時辰用手錶時間' }, default: 'on' },
        minggong_month: { options: { jie: '命宮生月以節', zhongqi: '命宮生月以中氣' }, default: 'jie' },
        yangren_yin_stems: { options: { chenwei: '陰干羊刃取辰未戌丑', yinshen: '陰干羊刃取寅申巳亥', none: '陰干不論羊刃' }, default: 'chenwei' },
        xusui_boundary: { options: { lunar_new_year: '虛歲過農曆年加一', lichun: '虛歲過立春加一' }, default: 'lunar_new_year' },
        chenggu_year: { options: { lichun: '稱骨年用年柱', lunar_year: '稱骨年用農曆年' }, default: 'lichun' },
        strength_method: { options: { score_v1: '旺衰計分法（課程版）' }, default: 'score_v1' },
      },
      ziwei: {
        leap_month: { options: { split: '閏月上半歸本月、下半歸次月', same: '閏月全算本月', next: '閏月全算次月' }, default: 'split' },
        sihua_variant: { options: { standard: '四化通行表', tianfu_ke: '庚壬年天府化科', tianxiang_ji: '庚年天相化忌' }, default: 'standard' },
        hour_source: { options: { true_solar: '時支用真太陽時', clock: '時支用手錶時間' }, default: 'true_solar' },
        late_zi: { options: { same_day: '晚子時農曆日不換', next_day: '晚子時農曆日算隔日' }, default: 'same_day' },
        tianma_basis: { options: { year_branch: '天馬以年支起', month_branch: '天馬以月支起' }, default: 'year_branch' },
      },
    },
  };
  // 各流派的開關值（對應 schools/*.yaml；mock 用來算 chart.school.settings）
  const SETTINGS = {
    'default': { bazi: {}, ziwei: {} },
    'clock-time': { bazi: { true_solar_time: 'off', late_zi: 'same_day' }, ziwei: { hour_source: 'clock' } },
    'zhongqi-tianfu': { bazi: { minggong_month: 'zhongqi', yangren_yin_stems: 'yinshen' }, ziwei: { sihua_variant: 'tianfu_ke', leap_month: 'same', tianma_basis: 'month_branch' } },
  };
  const defaults = () => {
    const out = {};
    for (const [sys, fields] of Object.entries(M.schools.schema)) { out[sys] = {}; for (const [k, sw] of Object.entries(fields)) out[sys][k] = sw.default; }
    return out;
  };
  const summaryOf = (title, s) => {
    const b = s.bazi, z = s.ziwei;
    return `${title}：年柱以${b.year_boundary === 'lichun' ? '立春' : '農曆新年'}換年、晚子時${b.late_zi === 'next_day' ? '換日' : '不換日'}、時辰${b.true_solar_time === 'on' ? '用真太陽時' : '用手錶時間'}、命宮生月以${b.minggong_month === 'jie' ? '節' : '中氣'}、閏月${{ split: '上半歸本月下半歸次月', same: '全算本月', next: '全算次月' }[z.leap_month] || z.leap_month}、四化${{ standard: '通行表', tianfu_ke: '庚壬天府化科', tianxiang_ji: '庚天相化忌' }[z.sihua_variant] || z.sihua_variant}`;
  };
  /** 依請求的 school／overrides 算出 chart.school；流派不存在或選項不合法 → {error}（app.js 會丟 400 bad_school） */
  M.schoolFor = (body) => {
    const name = body.school || M.schools.default;
    const entry = M.schools.schools.find((s) => s.name === name);
    if (!entry) return { error: `流派設定有誤：沒有 ${name} 這個流派（schools/${name}.yaml）` };
    const settings = defaults();
    for (const sys of ['bazi', 'ziwei']) Object.assign(settings[sys], (SETTINGS[name] || {})[sys] || {});
    const ov = body.overrides || {};
    let custom = false;
    for (const sys of ['bazi', 'ziwei']) {
      for (const [k, v] of Object.entries(ov[sys] || {})) {
        const sw = M.schools.schema[sys][k];
        if (!sw) continue;
        if (!(v in sw.options)) return { error: `流派設定有誤：${sys}.${k} 沒有 ${v} 這個選項` };
        settings[sys][k] = v; custom = true;
      }
    }
    const title = custom ? `${entry.title}（單次覆寫）` : entry.title;
    return { name: custom ? `${name}+custom` : name, title, source: entry.source, summary: summaryOf(title, settings), settings };
  };
  // 每張 ChartData 都帶 school（預設流派）；幾條事實加 alternatives；payload.school_dependent 列出受影響的事實
  const ALTS = {
    'bazi.pillar.day': [{ switch: 'bazi.late_zi', option: 'same_day', label: '晚子時不換日柱', value: '甲子' }],
    'bazi.pillar.hour': [{ switch: 'bazi.true_solar_time', option: 'off', label: '時辰用手錶時間', value: '癸未' }],
    'bazi.god.hour_stem': [{ switch: 'bazi.true_solar_time', option: 'off', label: '時辰用手錶時間', value: '食神' }],
    'ziwei.hua.化科': [{ switch: 'ziwei.sihua_variant', option: 'tianfu_ke', label: '庚壬年天府化科', value: '天府（在財帛宮）' }],
  };
  for (const chart of [M.bazi, M.ziwei, M.bazi_b, M.synastry.a, M.synastry.b, M.synastry.a_ziwei, M.synastry.b_ziwei]) {
    if (!chart) continue;
    chart.school = M.schoolFor({});
    for (const f of chart.facts || []) f.alternatives = ALTS[f.id] ? ALTS[f.id].map((a) => ({ ...a })) : [];
    chart.payload = chart.payload || {};
    chart.payload.school_dependent = (chart.facts || []).filter((f) => f.alternatives.length).map((f) => f.id);
  }
})(window.MOCK_DATA);

// ------------------------------------------------------------------ AI 設定（自帶金鑰）：/api/llm/backends、/api/llm/models、Reading.byok
(function (M) {
  // GET /api/llm/backends
  M.llm_backends = {
    backends: [
      { name: 'anthropic', label: 'Claude（Anthropic）', default_model: 'claude-opus-5-5', base_url: null, needs_key: true },
      { name: 'openai', label: 'GPT（OpenAI）', default_model: 'gpt-5.1', base_url: null, needs_key: true },
      { name: 'deepseek', label: 'DeepSeek', default_model: 'deepseek-flash', base_url: null, needs_key: true },
      { name: 'gemini', label: 'Gemini（Google）', default_model: 'gemini-2.5-flash', base_url: null, needs_key: true },
      { name: 'openai_compatible', label: 'OpenAI 相容端點（Ollama／LM Studio／Groq…）', default_model: 'qwen2.5:7b', base_url: 'http://localhost:11434/v1', needs_key: false },
    ],
    thinking: ['default', 'off', 'low', 'high'],
  };
  // POST /api/llm/models 的一份成功回應（app.js 的 mockRequest 會依請求的 backend 換 label／model；金鑰為 "bad" 時回 ok:false）
  M.llm_models = {
    ok: true, backend: 'gemini', label: 'Gemini（Google）', model: 'gemini-2.5-flash',
    models: [
      { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', context_window: 1048576 },
      { id: 'gemini-2.5-pro', name: 'Gemini 2.5 Pro', context_window: 1048576 },
      { id: 'gemini-2.5-flash-lite', name: 'Gemini 2.5 Flash-Lite', context_window: 1048576 },
    ],
    served: 'gemini-2.5-flash', error: '',
  };
  // 紫微解讀假裝是自帶金鑰付的，方便檢查費用列的「🔑 自付」
  M.reading_ziwei.byok = true;
  M.reading_bazi.byok = false;
})(window.MOCK_DATA);

// ------------------------------------------------------------------ 旺衰 v2、黃曆、紫微大限→流年、廟旺／格局、城市與日光節約時間（後端 5f5408b）
// 以下資料由 fortune 引擎實際算出（同一組出生資料），用程式補進上面的既有 ChartData。
(function (M) {
  const clone = (o) => JSON.parse(JSON.stringify(o));
  // --- 八字：facts（bazi.strength 的 note 含逐項分數；新增 yongshen／tiaohou／pattern）、payload.strength v2、payload.almanac
  const BAZI = {
    a: {
      "facts": [
        {
          "id": "bazi.strength",
          "group": "旺衰",
          "label": "日主旺衰",
          "value": "身弱（喜生扶）",
          "note": "生扶 3.25（比劫 1.0、印 2.25）vs 耗洩 9.08（食傷 1.96、財 1.72、官殺 5.4），比例 0.26；月令 午（火）：日主 辛金 得令為「死」（-3）；年支 午 藏 丁（官殺 −0.8）；年支 午 藏 己（印根 +0.5）；月支 午 藏 丁（官殺 −1.2）；月支 午 藏 己（印根 +0.75）；日支 亥 藏 壬（食傷 −0.96）；日支 亥 藏 甲（財 −0.48）；時支 未 藏 己（印根 +1.0）；時支 未 藏 丁（官殺 −0.4）；時支 未 藏 乙（財 −0.24）；年干 庚 透（比劫 +1.0）；月干 壬 透（食傷 −1.0）；時干 乙 透（財 −1.0）",
          "how": "月令旺相休囚死（+3/+2/−1/−2/−3）；四柱藏干通根（本氣 1.0、中氣 0.5、餘氣 0.3；月令 ×1.5、日支 ×1.2）；年月時干透出 ±1；生扶÷(生扶＋耗洩) ≥0.58 身強、≤0.42 身弱、其間中和；無根且 <0.22 疑從格。",
          "alternatives": []
        },
        {
          "id": "bazi.favourable",
          "group": "旺衰",
          "label": "喜用五行",
          "value": "土、金",
          "note": "忌 木、水、火",
          "how": "身強喜洩剋耗（食傷、財、官殺）；身弱喜生扶（印、比劫）；從格順勢。",
          "alternatives": []
        },
        {
          "id": "bazi.yongshen",
          "group": "旺衰",
          "label": "用神",
          "value": "土",
          "note": "官殺旺 → 以印化殺生身為先",
          "how": "扶抑：身強看比劫與印何者旺（比劫旺取官殺、印旺取財）；身弱看耗洩最重的一類（財多取比劫、官殺旺取印、食傷旺取印）。",
          "alternatives": []
        },
        {
          "id": "bazi.tiaohou",
          "group": "旺衰",
          "label": "調候",
          "value": "水",
          "note": "生於夏月（巳午未）炎燥，調候喜水潤局",
          "how": "冬月（亥子丑）喜火、夏月（巳午未）喜水，春秋不急。",
          "alternatives": []
        },
        {
          "id": "bazi.pattern",
          "group": "格局",
          "label": "月令格局",
          "value": "七殺格",
          "note": "月令 午 本氣 丁 為日主之七殺 → 七殺格",
          "how": "以月支本氣對日主的十神取格；比肩為建祿格，劫財陽干為羊刃格、陰干為月劫格。",
          "alternatives": []
        }
      ],
      "strength": {
        "method": "score_v2",
        "label": "身弱（喜生扶）",
        "strong": false,
        "cong": false,
        "ratio": 0.26,
        "support": 3.25,
        "drain": 9.08,
        "support_by": {
          "比劫": 1.0,
          "印": 2.25
        },
        "drain_by": {
          "食傷": 1.96,
          "財": 1.72,
          "官殺": 5.4
        },
        "favourable": [
          "土",
          "金"
        ],
        "avoid": [
          "木",
          "水",
          "火"
        ],
        "yongshen": "土",
        "yongshen_why": "官殺旺 → 以印化殺生身為先",
        "tiaohou": "水",
        "tiaohou_note": "生於夏月（巳午未）炎燥，調候喜水潤局",
        "pattern": "七殺格",
        "pattern_note": "月令 午 本氣 丁 為日主之七殺 → 七殺格",
        "notes": [
          "月令 午（火）：日主 辛金 得令為「死」（-3）",
          "年支 午 藏 丁（官殺 −0.8）",
          "年支 午 藏 己（印根 +0.5）",
          "月支 午 藏 丁（官殺 −1.2）",
          "月支 午 藏 己（印根 +0.75）",
          "日支 亥 藏 壬（食傷 −0.96）",
          "日支 亥 藏 甲（財 −0.48）",
          "時支 未 藏 己（印根 +1.0）",
          "時支 未 藏 丁（官殺 −0.4）",
          "時支 未 藏 乙（財 −0.24）",
          "年干 庚 透（比劫 +1.0）",
          "月干 壬 透（食傷 −1.0）",
          "時干 乙 透（財 −1.0）"
        ],
        "disclaimer": "旺衰為可稽核的計分法（月令旺相休囚死、藏干加權通根、透干），流派間仍有差異"
      },
      "almanac": {
        "xiu": "亢金龙",
        "xiu_luck": "凶",
        "zhixing": "执",
        "pengzu": [
          "辛不合酱主人不尝",
          "亥不嫁娶不利新郎"
        ],
        "day_yi": [
          "祭祀",
          "祈福",
          "求嗣",
          "开光",
          "出行",
          "伐木",
          "出火",
          "拆卸"
        ],
        "day_ji": [
          "嫁娶",
          "开市",
          "交易",
          "行丧",
          "安葬",
          "修坟"
        ],
        "jishen": [
          "月德合",
          "天恩",
          "五富",
          "福生"
        ],
        "xiongsha": [
          "劫煞",
          "小耗",
          "重日",
          "朱雀"
        ],
        "positions": {
          "喜神": "西南",
          "福神": "西北",
          "財神": "正东"
        },
        "taixi": "丙寅",
        "shengong": "戊寅",
        "mingong": "庚辰",
        "source": "lunar-python（MIT）"
      }
    },
    b: {
      "facts": [
        {
          "id": "bazi.strength",
          "group": "旺衰",
          "label": "日主旺衰",
          "value": "身弱（喜生扶）",
          "note": "生扶 2.95（比劫 1.6、印 1.35）vs 耗洩 10.21（食傷 1.8、財 0.65、官殺 7.76），比例 0.22；月令 戌（土）：日主 壬水 得令為「死」（-3）；年支 辰 藏 戊（官殺 −0.8）；年支 辰 藏 乙（食傷 −0.4）；年支 辰 藏 癸（比劫根 +0.3）；月支 戌 藏 戊（官殺 −1.2）；月支 戌 藏 辛（印根 +0.75）；月支 戌 藏 丁（財 −0.36）；日支 戌 藏 戊（官殺 −0.96）；日支 戌 藏 辛（印根 +0.6）；日支 戌 藏 丁（財 −0.29）；時支 辰 藏 戊（官殺 −0.8）；時支 辰 藏 乙（食傷 −0.4）；時支 辰 藏 癸（比劫根 +0.3）；年干 戊 透（官殺 −1.0）；月干 壬 透（比劫 +1.0）；時干 甲 透（食傷 −1.0）",
          "how": "月令旺相休囚死（+3/+2/−1/−2/−3）；四柱藏干通根（本氣 1.0、中氣 0.5、餘氣 0.3；月令 ×1.5、日支 ×1.2）；年月時干透出 ±1；生扶÷(生扶＋耗洩) ≥0.58 身強、≤0.42 身弱、其間中和；無根且 <0.22 疑從格。",
          "alternatives": []
        },
        {
          "id": "bazi.favourable",
          "group": "旺衰",
          "label": "喜用五行",
          "value": "水、金",
          "note": "忌 土、木、火",
          "how": "身強喜洩剋耗（食傷、財、官殺）；身弱喜生扶（印、比劫）；從格順勢。",
          "alternatives": []
        },
        {
          "id": "bazi.yongshen",
          "group": "旺衰",
          "label": "用神",
          "value": "金",
          "note": "官殺旺 → 以印化殺生身為先",
          "how": "扶抑：身強看比劫與印何者旺（比劫旺取官殺、印旺取財）；身弱看耗洩最重的一類（財多取比劫、官殺旺取印、食傷旺取印）。",
          "alternatives": []
        },
        {
          "id": "bazi.tiaohou",
          "group": "旺衰",
          "label": "調候",
          "value": "不急",
          "note": "生於春秋，調候不急",
          "how": "冬月（亥子丑）喜火、夏月（巳午未）喜水，春秋不急。",
          "alternatives": []
        },
        {
          "id": "bazi.pattern",
          "group": "格局",
          "label": "月令格局",
          "value": "七殺格",
          "note": "月令 戌 本氣 戊 為日主之七殺 → 七殺格",
          "how": "以月支本氣對日主的十神取格；比肩為建祿格，劫財陽干為羊刃格、陰干為月劫格。",
          "alternatives": []
        }
      ],
      "strength": {
        "method": "score_v2",
        "label": "身弱（喜生扶）",
        "strong": false,
        "cong": false,
        "ratio": 0.22,
        "support": 2.95,
        "drain": 10.21,
        "support_by": {
          "比劫": 1.6,
          "印": 1.35
        },
        "drain_by": {
          "食傷": 1.8,
          "財": 0.65,
          "官殺": 7.76
        },
        "favourable": [
          "水",
          "金"
        ],
        "avoid": [
          "土",
          "木",
          "火"
        ],
        "yongshen": "金",
        "yongshen_why": "官殺旺 → 以印化殺生身為先",
        "tiaohou": null,
        "tiaohou_note": "生於春秋，調候不急",
        "pattern": "七殺格",
        "pattern_note": "月令 戌 本氣 戊 為日主之七殺 → 七殺格",
        "notes": [
          "月令 戌（土）：日主 壬水 得令為「死」（-3）",
          "年支 辰 藏 戊（官殺 −0.8）",
          "年支 辰 藏 乙（食傷 −0.4）",
          "年支 辰 藏 癸（比劫根 +0.3）",
          "月支 戌 藏 戊（官殺 −1.2）",
          "月支 戌 藏 辛（印根 +0.75）",
          "月支 戌 藏 丁（財 −0.36）",
          "日支 戌 藏 戊（官殺 −0.96）",
          "日支 戌 藏 辛（印根 +0.6）",
          "日支 戌 藏 丁（財 −0.29）",
          "時支 辰 藏 戊（官殺 −0.8）",
          "時支 辰 藏 乙（食傷 −0.4）",
          "時支 辰 藏 癸（比劫根 +0.3）",
          "年干 戊 透（官殺 −1.0）",
          "月干 壬 透（比劫 +1.0）",
          "時干 甲 透（食傷 −1.0）"
        ],
        "disclaimer": "旺衰為可稽核的計分法（月令旺相休囚死、藏干加權通根、透干），流派間仍有差異"
      },
      "almanac": {
        "xiu": "角木蛟",
        "xiu_luck": "吉",
        "zhixing": "建",
        "pengzu": [
          "壬不泱水更难提防",
          "戌不吃犬作怪上床"
        ],
        "day_yi": [
          "祭祀",
          "祈福",
          "求嗣",
          "开光",
          "出行",
          "解除",
          "上梁",
          "入宅"
        ],
        "day_ji": [
          "伐木",
          "行丧",
          "破土",
          "嫁娶",
          "安葬",
          "开渠"
        ],
        "jishen": [
          "月空",
          "母仓",
          "四相",
          "守日",
          "天马"
        ],
        "xiongsha": [
          "月建",
          "小时",
          "土府",
          "白虎"
        ],
        "positions": {
          "喜神": "正南",
          "福神": "东南",
          "財神": "正南"
        },
        "taixi": "丁卯",
        "shengong": "乙卯",
        "mingong": "乙卯",
        "source": "lunar-python（MIT）"
      }
    },
  };
  const patchBazi = (chart, src) => {
    if (!chart) return;
    const facts = chart.facts || (chart.facts = []);
    const byId = (id) => facts.findIndex((f) => f && f.id === id);
    let at = byId('bazi.favourable');
    for (const f of src.facts) {
      const i = byId(f.id);
      if (i >= 0) facts[i] = clone(f);
      else { facts.splice(at + 1, 0, clone(f)); at += 1; }
    }
    chart.payload = chart.payload || {};
    chart.payload.strength = clone(src.strength);
    chart.payload.almanac = clone(src.almanac);
  };
  patchBazi(M.bazi, BAZI.a); patchBazi(M.synastry && M.synastry.a, BAZI.a);
  patchBazi(M.bazi_b, BAZI.b); patchBazi(M.synastry && M.synastry.b, BAZI.b);

  // --- 紫微：每宮 changsheng／boshi／brightness／adjective_stars；payload.luck（12 大限 × 10 流年，含歲前／將前）；payload.enrich；大限／流年事實
  const PALACES = [{"branch":"子","name":"父母宮","changsheng":"墓","boshi":"病符","brightness":{"廉貞":"平","天相":"廟"},"adjective_stars":["解神","恩光","天哭","天虛"]},{"branch":"丑","name":"福德宮","changsheng":"死","boshi":"喜神","brightness":{"天梁":"旺","天魁":""},"adjective_stars":["台輔","天刑"]},{"branch":"寅","name":"田宅宮","changsheng":"病","boshi":"飛廉","brightness":{"七殺":"廟"},"adjective_stars":["天廚","蜚廉"]},{"branch":"卯","name":"官祿宮","changsheng":"衰","boshi":"奏書","brightness":{"天同":"平","文昌":"利"},"adjective_stars":["天喜","咸池","天德"]},{"branch":"辰","name":"交友宮","changsheng":"帝旺","boshi":"將軍","brightness":{"武曲":"廟","地空":""},"adjective_stars":["鳳閣","寡宿","天傷","年解"]},{"branch":"巳","name":"遷移宮","changsheng":"臨官","boshi":"小耗","brightness":{"太陽":"旺"},"adjective_stars":["天姚","天才","天巫","破碎"]},{"branch":"午","name":"疾厄宮","changsheng":"冠帶","boshi":"青龍","brightness":{"破軍":"廟","右弼":"","地劫":""},"adjective_stars":["三台","天福","截路","陰煞","天使"]},{"branch":"未","name":"財帛宮","changsheng":"沐浴","boshi":"力士","brightness":{"天機":"陷","天鉞":"","陀羅":"廟"},"adjective_stars":["天壽","天月","天空","空亡"]},{"branch":"申","name":"子女宮","changsheng":"長生","boshi":"博士","brightness":{"紫微":"旺","天府":"得","左輔":"","祿存":"","天馬":"","火星":"陷"},"adjective_stars":["八座","天貴","孤辰"]},{"branch":"酉","name":"夫妻宮","changsheng":"養","boshi":"官府","brightness":{"太陰":"旺","擎羊":"陷"},"adjective_stars":["紅鸞","封誥"]},{"branch":"戌","name":"兄弟宮","changsheng":"胎","boshi":"伏兵","brightness":{"貪狼":"廟","鈴星":"廟"},"adjective_stars":["龍池","華蓋","旬空"]},{"branch":"亥","name":"命宮","changsheng":"絕","boshi":"大耗","brightness":{"巨門":"旺","文曲":"旺"},"adjective_stars":["天官","月德"]}];
  const LUCK = {"start_age":5,"forward":false,"age_now":37,"daxian":[
      {"index":0,"palace":"命宮","branch":"亥","stem":"丁","gz":"丁亥","ages":[5,14],"years":[1994,2003],"changsheng":"絕","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"current":false,"liunian":[
        {"year":1994,"age":5,"gz":"甲戌","taisui_palace":"兄弟宮","branch":"戌","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"申"},"suiqian":{"戌":"太歲","亥":"晦氣","子":"喪門","丑":"貫索","寅":"官符","卯":"小耗","辰":"大耗","巳":"龍德","午":"白虎","未":"天德","申":"弔客","酉":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":1995,"age":6,"gz":"乙亥","taisui_palace":"命宮","branch":"亥","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"巳"},"suiqian":{"亥":"太歲","子":"晦氣","丑":"喪門","寅":"貫索","卯":"官符","辰":"小耗","巳":"大耗","午":"龍德","未":"白虎","申":"天德","酉":"弔客","戌":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":1996,"age":7,"gz":"丙子","taisui_palace":"父母宮","branch":"子","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"寅"},"suiqian":{"子":"太歲","丑":"晦氣","寅":"喪門","卯":"貫索","辰":"官符","巳":"小耗","午":"大耗","未":"龍德","申":"白虎","酉":"天德","戌":"弔客","亥":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":1997,"age":8,"gz":"丁丑","taisui_palace":"福德宮","branch":"丑","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"亥"},"suiqian":{"丑":"太歲","寅":"晦氣","卯":"喪門","辰":"貫索","巳":"官符","午":"小耗","未":"大耗","申":"龍德","酉":"白虎","戌":"天德","亥":"弔客","子":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":1998,"age":9,"gz":"戊寅","taisui_palace":"田宅宮","branch":"寅","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"申"},"suiqian":{"寅":"太歲","卯":"晦氣","辰":"喪門","巳":"貫索","午":"官符","未":"小耗","申":"大耗","酉":"龍德","戌":"白虎","亥":"天德","子":"弔客","丑":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":1999,"age":10,"gz":"己卯","taisui_palace":"官祿宮","branch":"卯","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"巳"},"suiqian":{"卯":"太歲","辰":"晦氣","巳":"喪門","午":"貫索","未":"官符","申":"小耗","酉":"大耗","戌":"龍德","亥":"白虎","子":"天德","丑":"弔客","寅":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2000,"age":11,"gz":"庚辰","taisui_palace":"交友宮","branch":"辰","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"寅"},"suiqian":{"辰":"太歲","巳":"晦氣","午":"喪門","未":"貫索","申":"官符","酉":"小耗","戌":"大耗","亥":"龍德","子":"白虎","丑":"天德","寅":"弔客","卯":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2001,"age":12,"gz":"辛巳","taisui_palace":"遷移宮","branch":"巳","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"亥"},"suiqian":{"巳":"太歲","午":"晦氣","未":"喪門","申":"貫索","酉":"官符","戌":"小耗","亥":"大耗","子":"龍德","丑":"白虎","寅":"天德","卯":"弔客","辰":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2002,"age":13,"gz":"壬午","taisui_palace":"疾厄宮","branch":"午","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"申"},"suiqian":{"午":"太歲","未":"晦氣","申":"喪門","酉":"貫索","戌":"官符","亥":"小耗","子":"大耗","丑":"龍德","寅":"白虎","卯":"天德","辰":"弔客","巳":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2003,"age":14,"gz":"癸未","taisui_palace":"財帛宮","branch":"未","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"巳"},"suiqian":{"未":"太歲","申":"晦氣","酉":"喪門","戌":"貫索","亥":"官符","子":"小耗","丑":"大耗","寅":"龍德","卯":"白虎","辰":"天德","巳":"弔客","午":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false}
      ]},
      {"index":1,"palace":"兄弟宮","branch":"戌","stem":"丙","gz":"丙戌","ages":[15,24],"years":[2004,2013],"changsheng":"胎","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"current":false,"liunian":[
        {"year":2004,"age":15,"gz":"甲申","taisui_palace":"子女宮","branch":"申","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"寅"},"suiqian":{"申":"太歲","酉":"晦氣","戌":"喪門","亥":"貫索","子":"官符","丑":"小耗","寅":"大耗","卯":"龍德","辰":"白虎","巳":"天德","午":"弔客","未":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2005,"age":16,"gz":"乙酉","taisui_palace":"夫妻宮","branch":"酉","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"亥"},"suiqian":{"酉":"太歲","戌":"晦氣","亥":"喪門","子":"貫索","丑":"官符","寅":"小耗","卯":"大耗","辰":"龍德","巳":"白虎","午":"天德","未":"弔客","申":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2006,"age":17,"gz":"丙戌","taisui_palace":"兄弟宮","branch":"戌","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"申"},"suiqian":{"戌":"太歲","亥":"晦氣","子":"喪門","丑":"貫索","寅":"官符","卯":"小耗","辰":"大耗","巳":"龍德","午":"白虎","未":"天德","申":"弔客","酉":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2007,"age":18,"gz":"丁亥","taisui_palace":"命宮","branch":"亥","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"巳"},"suiqian":{"亥":"太歲","子":"晦氣","丑":"喪門","寅":"貫索","卯":"官符","辰":"小耗","巳":"大耗","午":"龍德","未":"白虎","申":"天德","酉":"弔客","戌":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2008,"age":19,"gz":"戊子","taisui_palace":"父母宮","branch":"子","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"寅"},"suiqian":{"子":"太歲","丑":"晦氣","寅":"喪門","卯":"貫索","辰":"官符","巳":"小耗","午":"大耗","未":"龍德","申":"白虎","酉":"天德","戌":"弔客","亥":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2009,"age":20,"gz":"己丑","taisui_palace":"福德宮","branch":"丑","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"亥"},"suiqian":{"丑":"太歲","寅":"晦氣","卯":"喪門","辰":"貫索","巳":"官符","午":"小耗","未":"大耗","申":"龍德","酉":"白虎","戌":"天德","亥":"弔客","子":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2010,"age":21,"gz":"庚寅","taisui_palace":"田宅宮","branch":"寅","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"申"},"suiqian":{"寅":"太歲","卯":"晦氣","辰":"喪門","巳":"貫索","午":"官符","未":"小耗","申":"大耗","酉":"龍德","戌":"白虎","亥":"天德","子":"弔客","丑":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2011,"age":22,"gz":"辛卯","taisui_palace":"官祿宮","branch":"卯","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"巳"},"suiqian":{"卯":"太歲","辰":"晦氣","巳":"喪門","午":"貫索","未":"官符","申":"小耗","酉":"大耗","戌":"龍德","亥":"白虎","子":"天德","丑":"弔客","寅":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2012,"age":23,"gz":"壬辰","taisui_palace":"交友宮","branch":"辰","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"寅"},"suiqian":{"辰":"太歲","巳":"晦氣","午":"喪門","未":"貫索","申":"官符","酉":"小耗","戌":"大耗","亥":"龍德","子":"白虎","丑":"天德","寅":"弔客","卯":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2013,"age":24,"gz":"癸巳","taisui_palace":"遷移宮","branch":"巳","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"亥"},"suiqian":{"巳":"太歲","午":"晦氣","未":"喪門","申":"貫索","酉":"官符","戌":"小耗","亥":"大耗","子":"龍德","丑":"白虎","寅":"天德","卯":"弔客","辰":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false}
      ]},
      {"index":2,"palace":"夫妻宮","branch":"酉","stem":"乙","gz":"乙酉","ages":[25,34],"years":[2014,2023],"changsheng":"養","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"current":false,"liunian":[
        {"year":2014,"age":25,"gz":"甲午","taisui_palace":"疾厄宮","branch":"午","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"申"},"suiqian":{"午":"太歲","未":"晦氣","申":"喪門","酉":"貫索","戌":"官符","亥":"小耗","子":"大耗","丑":"龍德","寅":"白虎","卯":"天德","辰":"弔客","巳":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2015,"age":26,"gz":"乙未","taisui_palace":"財帛宮","branch":"未","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"巳"},"suiqian":{"未":"太歲","申":"晦氣","酉":"喪門","戌":"貫索","亥":"官符","子":"小耗","丑":"大耗","寅":"龍德","卯":"白虎","辰":"天德","巳":"弔客","午":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2016,"age":27,"gz":"丙申","taisui_palace":"子女宮","branch":"申","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"寅"},"suiqian":{"申":"太歲","酉":"晦氣","戌":"喪門","亥":"貫索","子":"官符","丑":"小耗","寅":"大耗","卯":"龍德","辰":"白虎","巳":"天德","午":"弔客","未":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2017,"age":28,"gz":"丁酉","taisui_palace":"夫妻宮","branch":"酉","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"亥"},"suiqian":{"酉":"太歲","戌":"晦氣","亥":"喪門","子":"貫索","丑":"官符","寅":"小耗","卯":"大耗","辰":"龍德","巳":"白虎","午":"天德","未":"弔客","申":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2018,"age":29,"gz":"戊戌","taisui_palace":"兄弟宮","branch":"戌","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"申"},"suiqian":{"戌":"太歲","亥":"晦氣","子":"喪門","丑":"貫索","寅":"官符","卯":"小耗","辰":"大耗","巳":"龍德","午":"白虎","未":"天德","申":"弔客","酉":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2019,"age":30,"gz":"己亥","taisui_palace":"命宮","branch":"亥","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"巳"},"suiqian":{"亥":"太歲","子":"晦氣","丑":"喪門","寅":"貫索","卯":"官符","辰":"小耗","巳":"大耗","午":"龍德","未":"白虎","申":"天德","酉":"弔客","戌":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2020,"age":31,"gz":"庚子","taisui_palace":"父母宮","branch":"子","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"寅"},"suiqian":{"子":"太歲","丑":"晦氣","寅":"喪門","卯":"貫索","辰":"官符","巳":"小耗","午":"大耗","未":"龍德","申":"白虎","酉":"天德","戌":"弔客","亥":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2021,"age":32,"gz":"辛丑","taisui_palace":"福德宮","branch":"丑","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"亥"},"suiqian":{"丑":"太歲","寅":"晦氣","卯":"喪門","辰":"貫索","巳":"官符","午":"小耗","未":"大耗","申":"龍德","酉":"白虎","戌":"天德","亥":"弔客","子":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2022,"age":33,"gz":"壬寅","taisui_palace":"田宅宮","branch":"寅","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"申"},"suiqian":{"寅":"太歲","卯":"晦氣","辰":"喪門","巳":"貫索","午":"官符","未":"小耗","申":"大耗","酉":"龍德","戌":"白虎","亥":"天德","子":"弔客","丑":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2023,"age":34,"gz":"癸卯","taisui_palace":"官祿宮","branch":"卯","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"巳"},"suiqian":{"卯":"太歲","辰":"晦氣","巳":"喪門","午":"貫索","未":"官符","申":"小耗","酉":"大耗","戌":"龍德","亥":"白虎","子":"天德","丑":"弔客","寅":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false}
      ]},
      {"index":3,"palace":"子女宮","branch":"申","stem":"甲","gz":"甲申","ages":[35,44],"years":[2024,2033],"changsheng":"長生","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"current":true,"liunian":[
        {"year":2024,"age":35,"gz":"甲辰","taisui_palace":"交友宮","branch":"辰","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"寅"},"suiqian":{"辰":"太歲","巳":"晦氣","午":"喪門","未":"貫索","申":"官符","酉":"小耗","戌":"大耗","亥":"龍德","子":"白虎","丑":"天德","寅":"弔客","卯":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2025,"age":36,"gz":"乙巳","taisui_palace":"遷移宮","branch":"巳","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"亥"},"suiqian":{"巳":"太歲","午":"晦氣","未":"喪門","申":"貫索","酉":"官符","戌":"小耗","亥":"大耗","子":"龍德","丑":"白虎","寅":"天德","卯":"弔客","辰":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2026,"age":37,"gz":"丙午","taisui_palace":"疾厄宮","branch":"午","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"申"},"suiqian":{"午":"太歲","未":"晦氣","申":"喪門","酉":"貫索","戌":"官符","亥":"小耗","子":"大耗","丑":"龍德","寅":"白虎","卯":"天德","辰":"弔客","巳":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":true},
        {"year":2027,"age":38,"gz":"丁未","taisui_palace":"財帛宮","branch":"未","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"巳"},"suiqian":{"未":"太歲","申":"晦氣","酉":"喪門","戌":"貫索","亥":"官符","子":"小耗","丑":"大耗","寅":"龍德","卯":"白虎","辰":"天德","巳":"弔客","午":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2028,"age":39,"gz":"戊申","taisui_palace":"子女宮","branch":"申","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"寅"},"suiqian":{"申":"太歲","酉":"晦氣","戌":"喪門","亥":"貫索","子":"官符","丑":"小耗","寅":"大耗","卯":"龍德","辰":"白虎","巳":"天德","午":"弔客","未":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2029,"age":40,"gz":"己酉","taisui_palace":"夫妻宮","branch":"酉","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"亥"},"suiqian":{"酉":"太歲","戌":"晦氣","亥":"喪門","子":"貫索","丑":"官符","寅":"小耗","卯":"大耗","辰":"龍德","巳":"白虎","午":"天德","未":"弔客","申":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2030,"age":41,"gz":"庚戌","taisui_palace":"兄弟宮","branch":"戌","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"申"},"suiqian":{"戌":"太歲","亥":"晦氣","子":"喪門","丑":"貫索","寅":"官符","卯":"小耗","辰":"大耗","巳":"龍德","午":"白虎","未":"天德","申":"弔客","酉":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2031,"age":42,"gz":"辛亥","taisui_palace":"命宮","branch":"亥","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"巳"},"suiqian":{"亥":"太歲","子":"晦氣","丑":"喪門","寅":"貫索","卯":"官符","辰":"小耗","巳":"大耗","午":"龍德","未":"白虎","申":"天德","酉":"弔客","戌":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2032,"age":43,"gz":"壬子","taisui_palace":"父母宮","branch":"子","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"寅"},"suiqian":{"子":"太歲","丑":"晦氣","寅":"喪門","卯":"貫索","辰":"官符","巳":"小耗","午":"大耗","未":"龍德","申":"白虎","酉":"天德","戌":"弔客","亥":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2033,"age":44,"gz":"癸丑","taisui_palace":"福德宮","branch":"丑","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"亥"},"suiqian":{"丑":"太歲","寅":"晦氣","卯":"喪門","辰":"貫索","巳":"官符","午":"小耗","未":"大耗","申":"龍德","酉":"白虎","戌":"天德","亥":"弔客","子":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false}
      ]},
      {"index":4,"palace":"財帛宮","branch":"未","stem":"癸","gz":"癸未","ages":[45,54],"years":[2034,2043],"changsheng":"沐浴","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"current":false,"liunian":[
        {"year":2034,"age":45,"gz":"甲寅","taisui_palace":"田宅宮","branch":"寅","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"申"},"suiqian":{"寅":"太歲","卯":"晦氣","辰":"喪門","巳":"貫索","午":"官符","未":"小耗","申":"大耗","酉":"龍德","戌":"白虎","亥":"天德","子":"弔客","丑":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2035,"age":46,"gz":"乙卯","taisui_palace":"官祿宮","branch":"卯","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"巳"},"suiqian":{"卯":"太歲","辰":"晦氣","巳":"喪門","午":"貫索","未":"官符","申":"小耗","酉":"大耗","戌":"龍德","亥":"白虎","子":"天德","丑":"弔客","寅":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2036,"age":47,"gz":"丙辰","taisui_palace":"交友宮","branch":"辰","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"寅"},"suiqian":{"辰":"太歲","巳":"晦氣","午":"喪門","未":"貫索","申":"官符","酉":"小耗","戌":"大耗","亥":"龍德","子":"白虎","丑":"天德","寅":"弔客","卯":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2037,"age":48,"gz":"丁巳","taisui_palace":"遷移宮","branch":"巳","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"亥"},"suiqian":{"巳":"太歲","午":"晦氣","未":"喪門","申":"貫索","酉":"官符","戌":"小耗","亥":"大耗","子":"龍德","丑":"白虎","寅":"天德","卯":"弔客","辰":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2038,"age":49,"gz":"戊午","taisui_palace":"疾厄宮","branch":"午","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"申"},"suiqian":{"午":"太歲","未":"晦氣","申":"喪門","酉":"貫索","戌":"官符","亥":"小耗","子":"大耗","丑":"龍德","寅":"白虎","卯":"天德","辰":"弔客","巳":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2039,"age":50,"gz":"己未","taisui_palace":"財帛宮","branch":"未","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"巳"},"suiqian":{"未":"太歲","申":"晦氣","酉":"喪門","戌":"貫索","亥":"官符","子":"小耗","丑":"大耗","寅":"龍德","卯":"白虎","辰":"天德","巳":"弔客","午":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2040,"age":51,"gz":"庚申","taisui_palace":"子女宮","branch":"申","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"寅"},"suiqian":{"申":"太歲","酉":"晦氣","戌":"喪門","亥":"貫索","子":"官符","丑":"小耗","寅":"大耗","卯":"龍德","辰":"白虎","巳":"天德","午":"弔客","未":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2041,"age":52,"gz":"辛酉","taisui_palace":"夫妻宮","branch":"酉","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"亥"},"suiqian":{"酉":"太歲","戌":"晦氣","亥":"喪門","子":"貫索","丑":"官符","寅":"小耗","卯":"大耗","辰":"龍德","巳":"白虎","午":"天德","未":"弔客","申":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2042,"age":53,"gz":"壬戌","taisui_palace":"兄弟宮","branch":"戌","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"申"},"suiqian":{"戌":"太歲","亥":"晦氣","子":"喪門","丑":"貫索","寅":"官符","卯":"小耗","辰":"大耗","巳":"龍德","午":"白虎","未":"天德","申":"弔客","酉":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2043,"age":54,"gz":"癸亥","taisui_palace":"命宮","branch":"亥","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"巳"},"suiqian":{"亥":"太歲","子":"晦氣","丑":"喪門","寅":"貫索","卯":"官符","辰":"小耗","巳":"大耗","午":"龍德","未":"白虎","申":"天德","酉":"弔客","戌":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false}
      ]},
      {"index":5,"palace":"疾厄宮","branch":"午","stem":"壬","gz":"壬午","ages":[55,64],"years":[2044,2053],"changsheng":"冠帶","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"current":false,"liunian":[
        {"year":2044,"age":55,"gz":"甲子","taisui_palace":"父母宮","branch":"子","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"寅"},"suiqian":{"子":"太歲","丑":"晦氣","寅":"喪門","卯":"貫索","辰":"官符","巳":"小耗","午":"大耗","未":"龍德","申":"白虎","酉":"天德","戌":"弔客","亥":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2045,"age":56,"gz":"乙丑","taisui_palace":"福德宮","branch":"丑","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"亥"},"suiqian":{"丑":"太歲","寅":"晦氣","卯":"喪門","辰":"貫索","巳":"官符","午":"小耗","未":"大耗","申":"龍德","酉":"白虎","戌":"天德","亥":"弔客","子":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2046,"age":57,"gz":"丙寅","taisui_palace":"田宅宮","branch":"寅","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"申"},"suiqian":{"寅":"太歲","卯":"晦氣","辰":"喪門","巳":"貫索","午":"官符","未":"小耗","申":"大耗","酉":"龍德","戌":"白虎","亥":"天德","子":"弔客","丑":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2047,"age":58,"gz":"丁卯","taisui_palace":"官祿宮","branch":"卯","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"巳"},"suiqian":{"卯":"太歲","辰":"晦氣","巳":"喪門","午":"貫索","未":"官符","申":"小耗","酉":"大耗","戌":"龍德","亥":"白虎","子":"天德","丑":"弔客","寅":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2048,"age":59,"gz":"戊辰","taisui_palace":"交友宮","branch":"辰","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"寅"},"suiqian":{"辰":"太歲","巳":"晦氣","午":"喪門","未":"貫索","申":"官符","酉":"小耗","戌":"大耗","亥":"龍德","子":"白虎","丑":"天德","寅":"弔客","卯":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2049,"age":60,"gz":"己巳","taisui_palace":"遷移宮","branch":"巳","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"亥"},"suiqian":{"巳":"太歲","午":"晦氣","未":"喪門","申":"貫索","酉":"官符","戌":"小耗","亥":"大耗","子":"龍德","丑":"白虎","寅":"天德","卯":"弔客","辰":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2050,"age":61,"gz":"庚午","taisui_palace":"疾厄宮","branch":"午","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"申"},"suiqian":{"午":"太歲","未":"晦氣","申":"喪門","酉":"貫索","戌":"官符","亥":"小耗","子":"大耗","丑":"龍德","寅":"白虎","卯":"天德","辰":"弔客","巳":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2051,"age":62,"gz":"辛未","taisui_palace":"財帛宮","branch":"未","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"巳"},"suiqian":{"未":"太歲","申":"晦氣","酉":"喪門","戌":"貫索","亥":"官符","子":"小耗","丑":"大耗","寅":"龍德","卯":"白虎","辰":"天德","巳":"弔客","午":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2052,"age":63,"gz":"壬申","taisui_palace":"子女宮","branch":"申","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"寅"},"suiqian":{"申":"太歲","酉":"晦氣","戌":"喪門","亥":"貫索","子":"官符","丑":"小耗","寅":"大耗","卯":"龍德","辰":"白虎","巳":"天德","午":"弔客","未":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2053,"age":64,"gz":"癸酉","taisui_palace":"夫妻宮","branch":"酉","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"亥"},"suiqian":{"酉":"太歲","戌":"晦氣","亥":"喪門","子":"貫索","丑":"官符","寅":"小耗","卯":"大耗","辰":"龍德","巳":"白虎","午":"天德","未":"弔客","申":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false}
      ]},
      {"index":6,"palace":"遷移宮","branch":"巳","stem":"辛","gz":"辛巳","ages":[65,74],"years":[2054,2063],"changsheng":"臨官","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"current":false,"liunian":[
        {"year":2054,"age":65,"gz":"甲戌","taisui_palace":"兄弟宮","branch":"戌","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"申"},"suiqian":{"戌":"太歲","亥":"晦氣","子":"喪門","丑":"貫索","寅":"官符","卯":"小耗","辰":"大耗","巳":"龍德","午":"白虎","未":"天德","申":"弔客","酉":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2055,"age":66,"gz":"乙亥","taisui_palace":"命宮","branch":"亥","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"巳"},"suiqian":{"亥":"太歲","子":"晦氣","丑":"喪門","寅":"貫索","卯":"官符","辰":"小耗","巳":"大耗","午":"龍德","未":"白虎","申":"天德","酉":"弔客","戌":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2056,"age":67,"gz":"丙子","taisui_palace":"父母宮","branch":"子","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"寅"},"suiqian":{"子":"太歲","丑":"晦氣","寅":"喪門","卯":"貫索","辰":"官符","巳":"小耗","午":"大耗","未":"龍德","申":"白虎","酉":"天德","戌":"弔客","亥":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2057,"age":68,"gz":"丁丑","taisui_palace":"福德宮","branch":"丑","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"亥"},"suiqian":{"丑":"太歲","寅":"晦氣","卯":"喪門","辰":"貫索","巳":"官符","午":"小耗","未":"大耗","申":"龍德","酉":"白虎","戌":"天德","亥":"弔客","子":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2058,"age":69,"gz":"戊寅","taisui_palace":"田宅宮","branch":"寅","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"申"},"suiqian":{"寅":"太歲","卯":"晦氣","辰":"喪門","巳":"貫索","午":"官符","未":"小耗","申":"大耗","酉":"龍德","戌":"白虎","亥":"天德","子":"弔客","丑":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2059,"age":70,"gz":"己卯","taisui_palace":"官祿宮","branch":"卯","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"巳"},"suiqian":{"卯":"太歲","辰":"晦氣","巳":"喪門","午":"貫索","未":"官符","申":"小耗","酉":"大耗","戌":"龍德","亥":"白虎","子":"天德","丑":"弔客","寅":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2060,"age":71,"gz":"庚辰","taisui_palace":"交友宮","branch":"辰","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"寅"},"suiqian":{"辰":"太歲","巳":"晦氣","午":"喪門","未":"貫索","申":"官符","酉":"小耗","戌":"大耗","亥":"龍德","子":"白虎","丑":"天德","寅":"弔客","卯":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2061,"age":72,"gz":"辛巳","taisui_palace":"遷移宮","branch":"巳","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"亥"},"suiqian":{"巳":"太歲","午":"晦氣","未":"喪門","申":"貫索","酉":"官符","戌":"小耗","亥":"大耗","子":"龍德","丑":"白虎","寅":"天德","卯":"弔客","辰":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2062,"age":73,"gz":"壬午","taisui_palace":"疾厄宮","branch":"午","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"申"},"suiqian":{"午":"太歲","未":"晦氣","申":"喪門","酉":"貫索","戌":"官符","亥":"小耗","子":"大耗","丑":"龍德","寅":"白虎","卯":"天德","辰":"弔客","巳":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2063,"age":74,"gz":"癸未","taisui_palace":"財帛宮","branch":"未","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"巳"},"suiqian":{"未":"太歲","申":"晦氣","酉":"喪門","戌":"貫索","亥":"官符","子":"小耗","丑":"大耗","寅":"龍德","卯":"白虎","辰":"天德","巳":"弔客","午":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false}
      ]},
      {"index":7,"palace":"交友宮","branch":"辰","stem":"庚","gz":"庚辰","ages":[75,84],"years":[2064,2073],"changsheng":"帝旺","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"current":false,"liunian":[
        {"year":2064,"age":75,"gz":"甲申","taisui_palace":"子女宮","branch":"申","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"寅"},"suiqian":{"申":"太歲","酉":"晦氣","戌":"喪門","亥":"貫索","子":"官符","丑":"小耗","寅":"大耗","卯":"龍德","辰":"白虎","巳":"天德","午":"弔客","未":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2065,"age":76,"gz":"乙酉","taisui_palace":"夫妻宮","branch":"酉","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"亥"},"suiqian":{"酉":"太歲","戌":"晦氣","亥":"喪門","子":"貫索","丑":"官符","寅":"小耗","卯":"大耗","辰":"龍德","巳":"白虎","午":"天德","未":"弔客","申":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2066,"age":77,"gz":"丙戌","taisui_palace":"兄弟宮","branch":"戌","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"申"},"suiqian":{"戌":"太歲","亥":"晦氣","子":"喪門","丑":"貫索","寅":"官符","卯":"小耗","辰":"大耗","巳":"龍德","午":"白虎","未":"天德","申":"弔客","酉":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2067,"age":78,"gz":"丁亥","taisui_palace":"命宮","branch":"亥","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"巳"},"suiqian":{"亥":"太歲","子":"晦氣","丑":"喪門","寅":"貫索","卯":"官符","辰":"小耗","巳":"大耗","午":"龍德","未":"白虎","申":"天德","酉":"弔客","戌":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2068,"age":79,"gz":"戊子","taisui_palace":"父母宮","branch":"子","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"寅"},"suiqian":{"子":"太歲","丑":"晦氣","寅":"喪門","卯":"貫索","辰":"官符","巳":"小耗","午":"大耗","未":"龍德","申":"白虎","酉":"天德","戌":"弔客","亥":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2069,"age":80,"gz":"己丑","taisui_palace":"福德宮","branch":"丑","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"亥"},"suiqian":{"丑":"太歲","寅":"晦氣","卯":"喪門","辰":"貫索","巳":"官符","午":"小耗","未":"大耗","申":"龍德","酉":"白虎","戌":"天德","亥":"弔客","子":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2070,"age":81,"gz":"庚寅","taisui_palace":"田宅宮","branch":"寅","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"申"},"suiqian":{"寅":"太歲","卯":"晦氣","辰":"喪門","巳":"貫索","午":"官符","未":"小耗","申":"大耗","酉":"龍德","戌":"白虎","亥":"天德","子":"弔客","丑":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2071,"age":82,"gz":"辛卯","taisui_palace":"官祿宮","branch":"卯","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"巳"},"suiqian":{"卯":"太歲","辰":"晦氣","巳":"喪門","午":"貫索","未":"官符","申":"小耗","酉":"大耗","戌":"龍德","亥":"白虎","子":"天德","丑":"弔客","寅":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2072,"age":83,"gz":"壬辰","taisui_palace":"交友宮","branch":"辰","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"寅"},"suiqian":{"辰":"太歲","巳":"晦氣","午":"喪門","未":"貫索","申":"官符","酉":"小耗","戌":"大耗","亥":"龍德","子":"白虎","丑":"天德","寅":"弔客","卯":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2073,"age":84,"gz":"癸巳","taisui_palace":"遷移宮","branch":"巳","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"亥"},"suiqian":{"巳":"太歲","午":"晦氣","未":"喪門","申":"貫索","酉":"官符","戌":"小耗","亥":"大耗","子":"龍德","丑":"白虎","寅":"天德","卯":"弔客","辰":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false}
      ]},
      {"index":8,"palace":"官祿宮","branch":"卯","stem":"己","gz":"己卯","ages":[85,94],"years":[2074,2083],"changsheng":"衰","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"current":false,"liunian":[
        {"year":2074,"age":85,"gz":"甲午","taisui_palace":"疾厄宮","branch":"午","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"申"},"suiqian":{"午":"太歲","未":"晦氣","申":"喪門","酉":"貫索","戌":"官符","亥":"小耗","子":"大耗","丑":"龍德","寅":"白虎","卯":"天德","辰":"弔客","巳":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2075,"age":86,"gz":"乙未","taisui_palace":"財帛宮","branch":"未","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"巳"},"suiqian":{"未":"太歲","申":"晦氣","酉":"喪門","戌":"貫索","亥":"官符","子":"小耗","丑":"大耗","寅":"龍德","卯":"白虎","辰":"天德","巳":"弔客","午":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2076,"age":87,"gz":"丙申","taisui_palace":"子女宮","branch":"申","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"寅"},"suiqian":{"申":"太歲","酉":"晦氣","戌":"喪門","亥":"貫索","子":"官符","丑":"小耗","寅":"大耗","卯":"龍德","辰":"白虎","巳":"天德","午":"弔客","未":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2077,"age":88,"gz":"丁酉","taisui_palace":"夫妻宮","branch":"酉","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"亥"},"suiqian":{"酉":"太歲","戌":"晦氣","亥":"喪門","子":"貫索","丑":"官符","寅":"小耗","卯":"大耗","辰":"龍德","巳":"白虎","午":"天德","未":"弔客","申":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2078,"age":89,"gz":"戊戌","taisui_palace":"兄弟宮","branch":"戌","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"申"},"suiqian":{"戌":"太歲","亥":"晦氣","子":"喪門","丑":"貫索","寅":"官符","卯":"小耗","辰":"大耗","巳":"龍德","午":"白虎","未":"天德","申":"弔客","酉":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2079,"age":90,"gz":"己亥","taisui_palace":"命宮","branch":"亥","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"巳"},"suiqian":{"亥":"太歲","子":"晦氣","丑":"喪門","寅":"貫索","卯":"官符","辰":"小耗","巳":"大耗","午":"龍德","未":"白虎","申":"天德","酉":"弔客","戌":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2080,"age":91,"gz":"庚子","taisui_palace":"父母宮","branch":"子","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"寅"},"suiqian":{"子":"太歲","丑":"晦氣","寅":"喪門","卯":"貫索","辰":"官符","巳":"小耗","午":"大耗","未":"龍德","申":"白虎","酉":"天德","戌":"弔客","亥":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2081,"age":92,"gz":"辛丑","taisui_palace":"福德宮","branch":"丑","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"亥"},"suiqian":{"丑":"太歲","寅":"晦氣","卯":"喪門","辰":"貫索","巳":"官符","午":"小耗","未":"大耗","申":"龍德","酉":"白虎","戌":"天德","亥":"弔客","子":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2082,"age":93,"gz":"壬寅","taisui_palace":"田宅宮","branch":"寅","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"申"},"suiqian":{"寅":"太歲","卯":"晦氣","辰":"喪門","巳":"貫索","午":"官符","未":"小耗","申":"大耗","酉":"龍德","戌":"白虎","亥":"天德","子":"弔客","丑":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2083,"age":94,"gz":"癸卯","taisui_palace":"官祿宮","branch":"卯","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"巳"},"suiqian":{"卯":"太歲","辰":"晦氣","巳":"喪門","午":"貫索","未":"官符","申":"小耗","酉":"大耗","戌":"龍德","亥":"白虎","子":"天德","丑":"弔客","寅":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false}
      ]},
      {"index":9,"palace":"田宅宮","branch":"寅","stem":"戊","gz":"戊寅","ages":[95,104],"years":[2084,2093],"changsheng":"病","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"current":false,"liunian":[
        {"year":2084,"age":95,"gz":"甲辰","taisui_palace":"交友宮","branch":"辰","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"寅"},"suiqian":{"辰":"太歲","巳":"晦氣","午":"喪門","未":"貫索","申":"官符","酉":"小耗","戌":"大耗","亥":"龍德","子":"白虎","丑":"天德","寅":"弔客","卯":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2085,"age":96,"gz":"乙巳","taisui_palace":"遷移宮","branch":"巳","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"亥"},"suiqian":{"巳":"太歲","午":"晦氣","未":"喪門","申":"貫索","酉":"官符","戌":"小耗","亥":"大耗","子":"龍德","丑":"白虎","寅":"天德","卯":"弔客","辰":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2086,"age":97,"gz":"丙午","taisui_palace":"疾厄宮","branch":"午","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"申"},"suiqian":{"午":"太歲","未":"晦氣","申":"喪門","酉":"貫索","戌":"官符","亥":"小耗","子":"大耗","丑":"龍德","寅":"白虎","卯":"天德","辰":"弔客","巳":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2087,"age":98,"gz":"丁未","taisui_palace":"財帛宮","branch":"未","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"巳"},"suiqian":{"未":"太歲","申":"晦氣","酉":"喪門","戌":"貫索","亥":"官符","子":"小耗","丑":"大耗","寅":"龍德","卯":"白虎","辰":"天德","巳":"弔客","午":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2088,"age":99,"gz":"戊申","taisui_palace":"子女宮","branch":"申","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"寅"},"suiqian":{"申":"太歲","酉":"晦氣","戌":"喪門","亥":"貫索","子":"官符","丑":"小耗","寅":"大耗","卯":"龍德","辰":"白虎","巳":"天德","午":"弔客","未":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2089,"age":100,"gz":"己酉","taisui_palace":"夫妻宮","branch":"酉","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"亥"},"suiqian":{"酉":"太歲","戌":"晦氣","亥":"喪門","子":"貫索","丑":"官符","寅":"小耗","卯":"大耗","辰":"龍德","巳":"白虎","午":"天德","未":"弔客","申":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2090,"age":101,"gz":"庚戌","taisui_palace":"兄弟宮","branch":"戌","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"申"},"suiqian":{"戌":"太歲","亥":"晦氣","子":"喪門","丑":"貫索","寅":"官符","卯":"小耗","辰":"大耗","巳":"龍德","午":"白虎","未":"天德","申":"弔客","酉":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2091,"age":102,"gz":"辛亥","taisui_palace":"命宮","branch":"亥","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"巳"},"suiqian":{"亥":"太歲","子":"晦氣","丑":"喪門","寅":"貫索","卯":"官符","辰":"小耗","巳":"大耗","午":"龍德","未":"白虎","申":"天德","酉":"弔客","戌":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2092,"age":103,"gz":"壬子","taisui_palace":"父母宮","branch":"子","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"寅"},"suiqian":{"子":"太歲","丑":"晦氣","寅":"喪門","卯":"貫索","辰":"官符","巳":"小耗","午":"大耗","未":"龍德","申":"白虎","酉":"天德","戌":"弔客","亥":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2093,"age":104,"gz":"癸丑","taisui_palace":"福德宮","branch":"丑","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"亥"},"suiqian":{"丑":"太歲","寅":"晦氣","卯":"喪門","辰":"貫索","巳":"官符","午":"小耗","未":"大耗","申":"龍德","酉":"白虎","戌":"天德","亥":"弔客","子":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false}
      ]},
      {"index":10,"palace":"福德宮","branch":"丑","stem":"己","gz":"己丑","ages":[105,114],"years":[2094,2103],"changsheng":"死","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"current":false,"liunian":[
        {"year":2094,"age":105,"gz":"甲寅","taisui_palace":"田宅宮","branch":"寅","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"申"},"suiqian":{"寅":"太歲","卯":"晦氣","辰":"喪門","巳":"貫索","午":"官符","未":"小耗","申":"大耗","酉":"龍德","戌":"白虎","亥":"天德","子":"弔客","丑":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2095,"age":106,"gz":"乙卯","taisui_palace":"官祿宮","branch":"卯","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"巳"},"suiqian":{"卯":"太歲","辰":"晦氣","巳":"喪門","午":"貫索","未":"官符","申":"小耗","酉":"大耗","戌":"龍德","亥":"白虎","子":"天德","丑":"弔客","寅":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2096,"age":107,"gz":"丙辰","taisui_palace":"交友宮","branch":"辰","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"寅"},"suiqian":{"辰":"太歲","巳":"晦氣","午":"喪門","未":"貫索","申":"官符","酉":"小耗","戌":"大耗","亥":"龍德","子":"白虎","丑":"天德","寅":"弔客","卯":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2097,"age":108,"gz":"丁巳","taisui_palace":"遷移宮","branch":"巳","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"亥"},"suiqian":{"巳":"太歲","午":"晦氣","未":"喪門","申":"貫索","酉":"官符","戌":"小耗","亥":"大耗","子":"龍德","丑":"白虎","寅":"天德","卯":"弔客","辰":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2098,"age":109,"gz":"戊午","taisui_palace":"疾厄宮","branch":"午","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"申"},"suiqian":{"午":"太歲","未":"晦氣","申":"喪門","酉":"貫索","戌":"官符","亥":"小耗","子":"大耗","丑":"龍德","寅":"白虎","卯":"天德","辰":"弔客","巳":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2099,"age":110,"gz":"己未","taisui_palace":"財帛宮","branch":"未","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"巳"},"suiqian":{"未":"太歲","申":"晦氣","酉":"喪門","戌":"貫索","亥":"官符","子":"小耗","丑":"大耗","寅":"龍德","卯":"白虎","辰":"天德","巳":"弔客","午":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2100,"age":111,"gz":"庚申","taisui_palace":"子女宮","branch":"申","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"寅"},"suiqian":{"申":"太歲","酉":"晦氣","戌":"喪門","亥":"貫索","子":"官符","丑":"小耗","寅":"大耗","卯":"龍德","辰":"白虎","巳":"天德","午":"弔客","未":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2101,"age":112,"gz":"辛酉","taisui_palace":"夫妻宮","branch":"酉","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"亥"},"suiqian":{"酉":"太歲","戌":"晦氣","亥":"喪門","子":"貫索","丑":"官符","寅":"小耗","卯":"大耗","辰":"龍德","巳":"白虎","午":"天德","未":"弔客","申":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2102,"age":113,"gz":"壬戌","taisui_palace":"兄弟宮","branch":"戌","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"申"},"suiqian":{"戌":"太歲","亥":"晦氣","子":"喪門","丑":"貫索","寅":"官符","卯":"小耗","辰":"大耗","巳":"龍德","午":"白虎","未":"天德","申":"弔客","酉":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2103,"age":114,"gz":"癸亥","taisui_palace":"命宮","branch":"亥","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"巳"},"suiqian":{"亥":"太歲","子":"晦氣","丑":"喪門","寅":"貫索","卯":"官符","辰":"小耗","巳":"大耗","午":"龍德","未":"白虎","申":"天德","酉":"弔客","戌":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false}
      ]},
      {"index":11,"palace":"父母宮","branch":"子","stem":"戊","gz":"戊子","ages":[115,124],"years":[2104,2113],"changsheng":"墓","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"current":false,"liunian":[
        {"year":2104,"age":115,"gz":"甲子","taisui_palace":"父母宮","branch":"子","sihua":["廉貞化祿","破軍化權","武曲化科","太陽化忌"],"sihua_landing":{"化祿":"父母宮","化權":"疾厄宮","化科":"交友宮","化忌":"遷移宮"},"flow_stars":{"流祿":"寅","流羊":"卯","流陀":"丑","流魁":"丑","流鉞":"未","流昌":"巳","流馬":"寅"},"suiqian":{"子":"太歲","丑":"晦氣","寅":"喪門","卯":"貫索","辰":"官符","巳":"小耗","午":"大耗","未":"龍德","申":"白虎","酉":"天德","戌":"弔客","亥":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2105,"age":116,"gz":"乙丑","taisui_palace":"福德宮","branch":"丑","sihua":["天機化祿","天梁化權","紫微化科","太陰化忌"],"sihua_landing":{"化祿":"財帛宮","化權":"福德宮","化科":"子女宮","化忌":"夫妻宮"},"flow_stars":{"流祿":"卯","流羊":"辰","流陀":"寅","流魁":"子","流鉞":"申","流昌":"午","流馬":"亥"},"suiqian":{"丑":"太歲","寅":"晦氣","卯":"喪門","辰":"貫索","巳":"官符","午":"小耗","未":"大耗","申":"龍德","酉":"白虎","戌":"天德","亥":"弔客","子":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2106,"age":117,"gz":"丙寅","taisui_palace":"田宅宮","branch":"寅","sihua":["天同化祿","天機化權","文昌化科","廉貞化忌"],"sihua_landing":{"化祿":"官祿宮","化權":"財帛宮","化科":"官祿宮","化忌":"父母宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"亥","流鉞":"酉","流昌":"申","流馬":"申"},"suiqian":{"寅":"太歲","卯":"晦氣","辰":"喪門","巳":"貫索","午":"官符","未":"小耗","申":"大耗","酉":"龍德","戌":"白虎","亥":"天德","子":"弔客","丑":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2107,"age":118,"gz":"丁卯","taisui_palace":"官祿宮","branch":"卯","sihua":["太陰化祿","天同化權","天機化科","巨門化忌"],"sihua_landing":{"化祿":"夫妻宮","化權":"官祿宮","化科":"財帛宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"亥","流鉞":"酉","流昌":"酉","流馬":"巳"},"suiqian":{"卯":"太歲","辰":"晦氣","巳":"喪門","午":"貫索","未":"官符","申":"小耗","酉":"大耗","戌":"龍德","亥":"白虎","子":"天德","丑":"弔客","寅":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2108,"age":119,"gz":"戊辰","taisui_palace":"交友宮","branch":"辰","sihua":["貪狼化祿","太陰化權","右弼化科","天機化忌"],"sihua_landing":{"化祿":"兄弟宮","化權":"夫妻宮","化科":"疾厄宮","化忌":"財帛宮"},"flow_stars":{"流祿":"巳","流羊":"午","流陀":"辰","流魁":"丑","流鉞":"未","流昌":"申","流馬":"寅"},"suiqian":{"辰":"太歲","巳":"晦氣","午":"喪門","未":"貫索","申":"官符","酉":"小耗","戌":"大耗","亥":"龍德","子":"白虎","丑":"天德","寅":"弔客","卯":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2109,"age":120,"gz":"己巳","taisui_palace":"遷移宮","branch":"巳","sihua":["武曲化祿","貪狼化權","天梁化科","文曲化忌"],"sihua_landing":{"化祿":"交友宮","化權":"兄弟宮","化科":"福德宮","化忌":"命宮"},"flow_stars":{"流祿":"午","流羊":"未","流陀":"巳","流魁":"子","流鉞":"申","流昌":"酉","流馬":"亥"},"suiqian":{"巳":"太歲","午":"晦氣","未":"喪門","申":"貫索","酉":"官符","戌":"小耗","亥":"大耗","子":"龍德","丑":"白虎","寅":"天德","卯":"弔客","辰":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false},
        {"year":2110,"age":121,"gz":"庚午","taisui_palace":"疾厄宮","branch":"午","sihua":["太陽化祿","武曲化權","太陰化科","天同化忌"],"sihua_landing":{"化祿":"遷移宮","化權":"交友宮","化科":"夫妻宮","化忌":"官祿宮"},"flow_stars":{"流祿":"申","流羊":"酉","流陀":"未","流魁":"丑","流鉞":"未","流昌":"亥","流馬":"申"},"suiqian":{"午":"太歲","未":"晦氣","申":"喪門","酉":"貫索","戌":"官符","亥":"小耗","子":"大耗","丑":"龍德","寅":"白虎","卯":"天德","辰":"弔客","巳":"病符"},"jiangqian":{"午":"將星","未":"攀鞍","申":"歲驛","酉":"息神","戌":"華蓋","亥":"劫煞","子":"災煞","丑":"天煞","寅":"指背","卯":"咸池","辰":"月煞","巳":"亡神"},"current":false},
        {"year":2111,"age":122,"gz":"辛未","taisui_palace":"財帛宮","branch":"未","sihua":["巨門化祿","太陽化權","文曲化科","文昌化忌"],"sihua_landing":{"化祿":"命宮","化權":"遷移宮","化科":"命宮","化忌":"官祿宮"},"flow_stars":{"流祿":"酉","流羊":"戌","流陀":"申","流魁":"午","流鉞":"寅","流昌":"子","流馬":"巳"},"suiqian":{"未":"太歲","申":"晦氣","酉":"喪門","戌":"貫索","亥":"官符","子":"小耗","丑":"大耗","寅":"龍德","卯":"白虎","辰":"天德","巳":"弔客","午":"病符"},"jiangqian":{"卯":"將星","辰":"攀鞍","巳":"歲驛","午":"息神","未":"華蓋","申":"劫煞","酉":"災煞","戌":"天煞","亥":"指背","子":"咸池","丑":"月煞","寅":"亡神"},"current":false},
        {"year":2112,"age":123,"gz":"壬申","taisui_palace":"子女宮","branch":"申","sihua":["天梁化祿","紫微化權","左輔化科","武曲化忌"],"sihua_landing":{"化祿":"福德宮","化權":"子女宮","化科":"子女宮","化忌":"交友宮"},"flow_stars":{"流祿":"亥","流羊":"子","流陀":"戌","流魁":"卯","流鉞":"巳","流昌":"寅","流馬":"寅"},"suiqian":{"申":"太歲","酉":"晦氣","戌":"喪門","亥":"貫索","子":"官符","丑":"小耗","寅":"大耗","卯":"龍德","辰":"白虎","巳":"天德","午":"弔客","未":"病符"},"jiangqian":{"子":"將星","丑":"攀鞍","寅":"歲驛","卯":"息神","辰":"華蓋","巳":"劫煞","午":"災煞","未":"天煞","申":"指背","酉":"咸池","戌":"月煞","亥":"亡神"},"current":false},
        {"year":2113,"age":124,"gz":"癸酉","taisui_palace":"夫妻宮","branch":"酉","sihua":["破軍化祿","巨門化權","太陰化科","貪狼化忌"],"sihua_landing":{"化祿":"疾厄宮","化權":"命宮","化科":"夫妻宮","化忌":"兄弟宮"},"flow_stars":{"流祿":"子","流羊":"丑","流陀":"亥","流魁":"卯","流鉞":"巳","流昌":"卯","流馬":"亥"},"suiqian":{"酉":"太歲","戌":"晦氣","亥":"喪門","子":"貫索","丑":"官符","寅":"小耗","卯":"大耗","辰":"龍德","巳":"白虎","午":"天德","未":"弔客","申":"病符"},"jiangqian":{"酉":"將星","戌":"攀鞍","亥":"歲驛","子":"息神","丑":"華蓋","寅":"劫煞","卯":"災煞","辰":"天煞","巳":"指背","午":"咸池","未":"月煞","申":"亡神"},"current":false}
      ]}
    ]};
  const ENRICH = {"patterns": [{"name": "祿馬交馳", "palace": "子女", "broken": false, "stars": ["祿存", "天馬"]}, {"name": "文星朝命", "palace": "命宮", "broken": true, "stars": ["文昌", "文曲"]}, {"name": "文星暗拱", "palace": "命宮", "broken": false, "stars": ["文昌", "文曲"]}], "source": "x-iztro（MIT，iztro 的 Rust 移植）"};
  const ZW_FACTS = [
    {
      "id": "ziwei.daxian.current",
      "group": "大限",
      "label": "目前大限（37 歲）",
      "value": "子女宮（35–44 歲）",
      "note": "主星 紫微、天府；吉星 左輔；煞星 火星；祿存、天馬；大限四化（甲干）：廉貞化祿入父母宮、破軍化權入疾厄宮、武曲化科入交友宮、太陽化忌入遷移宮；大限十二長生 長生",
      "how": "第一大限從命宮起、以局數為起歲，每宮十年；陽男陰女順行（往父母宮）、陰男陽女逆行（往兄弟宮）。大限四化以大限宮干起。",
      "alternatives": []
    },
    {
      "id": "ziwei.liunian.2026",
      "group": "流年",
      "label": "2026 流年命宮",
      "value": "落在本命疾厄宮（午）：破軍",
      "note": "流年四化（丙干）：天同化祿、天機化權、文昌化科、廉貞化忌；四化落宮：天同化祿入官祿宮、天機化權入財帛宮、文昌化科入官祿宮、廉貞化忌入父母宮；流曜：流祿巳、流羊午、流陀辰、流魁亥、流鉞酉、流昌申、流馬申・今年",
      "how": "流年命宮＝該年地支所在的本命宮；流年四化以該年天干起；流祿羊陀魁鉞昌依年干、流馬依年支三合。",
      "alternatives": []
    },
    {
      "id": "ziwei.liunian.2027",
      "group": "流年",
      "label": "2027 流年命宮",
      "value": "落在本命財帛宮（未）：天機",
      "note": "流年四化（丁干）：太陰化祿、天同化權、天機化科、巨門化忌；四化落宮：太陰化祿入夫妻宮、天同化權入官祿宮、天機化科入財帛宮、巨門化忌入命宮；流曜：流祿午、流羊未、流陀巳、流魁亥、流鉞酉、流昌酉、流馬巳",
      "how": "流年命宮＝該年地支所在的本命宮；流年四化以該年天干起；流祿羊陀魁鉞昌依年干、流馬依年支三合。",
      "alternatives": []
    },
    {
      "id": "ziwei.liunian.2028",
      "group": "流年",
      "label": "2028 流年命宮",
      "value": "落在本命子女宮（申）：紫微、天府",
      "note": "流年四化（戊干）：貪狼化祿、太陰化權、右弼化科、天機化忌；四化落宮：貪狼化祿入兄弟宮、太陰化權入夫妻宮、右弼化科入疾厄宮、天機化忌入財帛宮；流曜：流祿巳、流羊午、流陀辰、流魁丑、流鉞未、流昌申、流馬寅",
      "how": "流年命宮＝該年地支所在的本命宮；流年四化以該年天干起；流祿羊陀魁鉞昌依年干、流馬依年支三合。",
      "alternatives": []
    }
  ];
  const patchZiwei = (chart, { keepStars = false } = {}) => {
    if (!chart || !chart.payload) return;
    for (const pl of chart.payload.palaces || []) {
      const src = PALACES.find((x) => x.branch === pl.branch);
      if (!src) continue;
      pl.changsheng = src.changsheng; pl.boshi = src.boshi;
      // 廟旺只標本宮真的有的星（合盤乙方的宮被改過星）
      const stars = new Set([...(pl.major || []), ...(pl.lucky || []), ...(pl.unlucky || []), ...(pl.other || [])]);
      pl.brightness = Object.fromEntries(Object.entries(src.brightness || {}).filter(([s, b]) => b && stars.has(s)));
      pl.adjective_stars = keepStars ? [] : clone(src.adjective_stars || []);
    }
    chart.payload.luck = clone(LUCK);
    chart.payload.enrich = clone(ENRICH);
    for (const f of ZW_FACTS) {
      const i = (chart.facts || []).findIndex((x) => x && x.id === f.id);
      if (i >= 0) chart.facts[i] = { ...chart.facts[i], ...clone(f) };
    }
  };
  patchZiwei(M.ziwei);
  patchZiwei(M.synastry && M.synastry.a_ziwei);
  patchZiwei(M.synastry && M.synastry.b_ziwei, { keepStars: true });

  // --- 流派 schema：旺衰多了 v2（預設）；各盤的 chart.school 重算
  const sm = M.schools && M.schools.schema && M.schools.schema.bazi && M.schools.schema.bazi.strength_method;
  if (sm) { sm.options = { score_v2: '旺衰 v2：月令旺相休囚死＋加權通根＋透干，附用神／調候／格局', score_v1: '旺衰 v1：課程簡化計分（月令±、天干生扶、通根）' }; sm.default = 'score_v2'; }
  if (typeof M.schoolFor === 'function') for (const c of [M.bazi, M.ziwei, M.bazi_b, M.synastry.a, M.synastry.b, M.synastry.a_ziwei, M.synastry.b_ziwei]) if (c) c.school = M.schoolFor({});

  // --- GET /api/cities（約 100 城，中／英／日別名）與 GET /api/geo?place=&date=（台灣日光節約時間依出生日套用）
  M.cities = [
    {"name":"Taipei","aliases":["台北","臺北","台北市","新北","新北市","Taipei City","New Taipei"],"latitude":25.04,"longitude":121.56,"tz":8},
    {"name":"Taoyuan","aliases":["桃園","桃園市"],"latitude":24.99,"longitude":121.3,"tz":8},
    {"name":"Hsinchu","aliases":["新竹","新竹市","新竹縣"],"latitude":24.8,"longitude":120.97,"tz":8},
    {"name":"Taichung","aliases":["台中","臺中","台中市"],"latitude":24.15,"longitude":120.67,"tz":8},
    {"name":"Changhua","aliases":["彰化"],"latitude":24.08,"longitude":120.54,"tz":8},
    {"name":"Chiayi","aliases":["嘉義"],"latitude":23.48,"longitude":120.45,"tz":8},
    {"name":"Tainan","aliases":["台南","臺南","台南市"],"latitude":22.99,"longitude":120.21,"tz":8},
    {"name":"Kaohsiung","aliases":["高雄","高雄市"],"latitude":22.63,"longitude":120.3,"tz":8},
    {"name":"Pingtung","aliases":["屏東"],"latitude":22.67,"longitude":120.49,"tz":8},
    {"name":"Yilan","aliases":["宜蘭"],"latitude":24.76,"longitude":121.75,"tz":8},
    {"name":"Hualien","aliases":["花蓮"],"latitude":23.99,"longitude":121.6,"tz":8},
    {"name":"Taitung","aliases":["台東","臺東"],"latitude":22.76,"longitude":121.14,"tz":8},
    {"name":"Keelung","aliases":["基隆"],"latitude":25.13,"longitude":121.74,"tz":8},
    {"name":"Hong Kong","aliases":["香港","HK"],"latitude":22.3,"longitude":114.17,"tz":8},
    {"name":"Macau","aliases":["澳門"],"latitude":22.2,"longitude":113.54,"tz":8},
    {"name":"Beijing","aliases":["北京"],"latitude":39.9,"longitude":116.4,"tz":8},
    {"name":"Shanghai","aliases":["上海"],"latitude":31.23,"longitude":121.47,"tz":8},
    {"name":"Guangzhou","aliases":["廣州","广州"],"latitude":23.13,"longitude":113.26,"tz":8},
    {"name":"Shenzhen","aliases":["深圳"],"latitude":22.54,"longitude":114.06,"tz":8},
    {"name":"Chengdu","aliases":["成都"],"latitude":30.57,"longitude":104.07,"tz":8},
    {"name":"Chongqing","aliases":["重慶","重庆"],"latitude":29.56,"longitude":106.55,"tz":8},
    {"name":"Wuhan","aliases":["武漢","武汉"],"latitude":30.59,"longitude":114.31,"tz":8},
    {"name":"Xi'an","aliases":["Xian","西安"],"latitude":34.34,"longitude":108.94,"tz":8},
    {"name":"Hangzhou","aliases":["杭州"],"latitude":30.27,"longitude":120.15,"tz":8},
    {"name":"Nanjing","aliases":["南京"],"latitude":32.06,"longitude":118.8,"tz":8},
    {"name":"Xiamen","aliases":["廈門","厦门"],"latitude":24.48,"longitude":118.09,"tz":8},
    {"name":"Fuzhou","aliases":["福州"],"latitude":26.07,"longitude":119.3,"tz":8},
    {"name":"Harbin","aliases":["哈爾濱","哈尔滨"],"latitude":45.8,"longitude":126.53,"tz":8},
    {"name":"Urumqi","aliases":["烏魯木齊","乌鲁木齐"],"latitude":43.83,"longitude":87.62,"tz":8},
    {"name":"Lhasa","aliases":["拉薩","拉萨"],"latitude":29.65,"longitude":91.11,"tz":8},
    {"name":"Singapore","aliases":["新加坡"],"latitude":1.35,"longitude":103.82,"tz":8},
    {"name":"Kuala Lumpur","aliases":["吉隆坡"],"latitude":3.14,"longitude":101.69,"tz":8},
    {"name":"Manila","aliases":["馬尼拉","马尼拉"],"latitude":14.6,"longitude":120.98,"tz":8},
    {"name":"Tokyo","aliases":["東京","东京"],"latitude":35.68,"longitude":139.69,"tz":9},
    {"name":"Osaka","aliases":["大阪"],"latitude":34.69,"longitude":135.5,"tz":9},
    {"name":"Kyoto","aliases":["京都"],"latitude":35.01,"longitude":135.77,"tz":9},
    {"name":"Nagoya","aliases":["名古屋"],"latitude":35.18,"longitude":136.91,"tz":9},
    {"name":"Sapporo","aliases":["札幌"],"latitude":43.06,"longitude":141.35,"tz":9},
    {"name":"Fukuoka","aliases":["福岡","福冈"],"latitude":33.59,"longitude":130.4,"tz":9},
    {"name":"Seoul","aliases":["首爾","首尔","서울"],"latitude":37.57,"longitude":126.98,"tz":9},
    {"name":"Busan","aliases":["釜山","부산"],"latitude":35.18,"longitude":129.08,"tz":9},
    {"name":"Bangkok","aliases":["曼谷"],"latitude":13.76,"longitude":100.5,"tz":7},
    {"name":"Hanoi","aliases":["河內","河内"],"latitude":21.03,"longitude":105.85,"tz":7},
    {"name":"Ho Chi Minh City","aliases":["Saigon","胡志明市","西貢"],"latitude":10.82,"longitude":106.63,"tz":7},
    {"name":"Jakarta","aliases":["雅加達","雅加达"],"latitude":-6.21,"longitude":106.85,"tz":7},
    {"name":"Yangon","aliases":["仰光"],"latitude":16.87,"longitude":96.2,"tz":6.5},
    {"name":"Kolkata","aliases":["Calcutta","加爾各答"],"latitude":22.57,"longitude":88.36,"tz":5.5},
    {"name":"Mumbai","aliases":["Bombay","孟買"],"latitude":19.08,"longitude":72.88,"tz":5.5},
    {"name":"New Delhi","aliases":["Delhi","新德里"],"latitude":28.61,"longitude":77.21,"tz":5.5},
    {"name":"Bangalore","aliases":["Bengaluru","班加羅爾"],"latitude":12.97,"longitude":77.59,"tz":5.5},
    {"name":"Chennai","aliases":["Madras","清奈"],"latitude":13.08,"longitude":80.27,"tz":5.5},
    {"name":"Dubai","aliases":["杜拜","迪拜"],"latitude":25.2,"longitude":55.27,"tz":4},
    {"name":"Moscow","aliases":["莫斯科"],"latitude":55.76,"longitude":37.62,"tz":3},
    {"name":"Istanbul","aliases":["伊斯坦堡"],"latitude":41.01,"longitude":28.98,"tz":3},
    {"name":"Athens","aliases":["雅典"],"latitude":37.98,"longitude":23.73,"tz":2},
    {"name":"Cairo","aliases":["開羅"],"latitude":30.04,"longitude":31.24,"tz":2},
    {"name":"Berlin","aliases":["柏林"],"latitude":52.52,"longitude":13.41,"tz":1},
    {"name":"Munich","aliases":["München","慕尼黑"],"latitude":48.14,"longitude":11.58,"tz":1},
    {"name":"Vienna","aliases":["Wien","維也納"],"latitude":48.21,"longitude":16.37,"tz":1},
    {"name":"Zurich","aliases":["Zürich","蘇黎世"],"latitude":47.38,"longitude":8.54,"tz":1},
    {"name":"Paris","aliases":["巴黎"],"latitude":48.86,"longitude":2.35,"tz":1},
    {"name":"Amsterdam","aliases":["阿姆斯特丹"],"latitude":52.37,"longitude":4.9,"tz":1},
    {"name":"Brussels","aliases":["布魯塞爾"],"latitude":50.85,"longitude":4.35,"tz":1},
    {"name":"Rome","aliases":["Roma","羅馬"],"latitude":41.9,"longitude":12.5,"tz":1},
    {"name":"Milan","aliases":["Milano","米蘭"],"latitude":45.46,"longitude":9.19,"tz":1},
    {"name":"Madrid","aliases":["馬德里"],"latitude":40.42,"longitude":-3.7,"tz":1},
    {"name":"Barcelona","aliases":["巴塞隆納"],"latitude":41.39,"longitude":2.17,"tz":1},
    {"name":"Stockholm","aliases":["斯德哥爾摩"],"latitude":59.33,"longitude":18.07,"tz":1},
    {"name":"Copenhagen","aliases":["哥本哈根"],"latitude":55.68,"longitude":12.57,"tz":1},
    {"name":"Warsaw","aliases":["華沙"],"latitude":52.23,"longitude":21.01,"tz":1},
    {"name":"London","aliases":["倫敦","伦敦"],"latitude":51.51,"longitude":-0.13,"tz":0},
    {"name":"Manchester","aliases":["曼徹斯特"],"latitude":53.48,"longitude":-2.24,"tz":0},
    {"name":"Edinburgh","aliases":["愛丁堡"],"latitude":55.95,"longitude":-3.19,"tz":0},
    {"name":"Dublin","aliases":["都柏林"],"latitude":53.35,"longitude":-6.26,"tz":0},
    {"name":"Lisbon","aliases":["里斯本"],"latitude":38.72,"longitude":-9.14,"tz":0},
    {"name":"São Paulo","aliases":["Sao Paulo","聖保羅"],"latitude":-23.55,"longitude":-46.63,"tz":-3},
    {"name":"Buenos Aires","aliases":["布宜諾斯艾利斯"],"latitude":-34.6,"longitude":-58.38,"tz":-3},
    {"name":"Rio de Janeiro","aliases":["里約"],"latitude":-22.91,"longitude":-43.17,"tz":-3},
    {"name":"New York","aliases":["NYC","紐約","纽约"],"latitude":40.71,"longitude":-74.01,"tz":-5},
    {"name":"Boston","aliases":["波士頓"],"latitude":42.36,"longitude":-71.06,"tz":-5},
    {"name":"Washington","aliases":["Washington DC","華盛頓"],"latitude":38.91,"longitude":-77.04,"tz":-5},
    {"name":"Toronto","aliases":["多倫多"],"latitude":43.65,"longitude":-79.38,"tz":-5},
    {"name":"Montreal","aliases":["蒙特婁"],"latitude":45.5,"longitude":-73.57,"tz":-5},
    {"name":"Miami","aliases":["邁阿密"],"latitude":25.76,"longitude":-80.19,"tz":-5},
    {"name":"Chicago","aliases":["芝加哥"],"latitude":41.88,"longitude":-87.63,"tz":-6},
    {"name":"Houston","aliases":["休士頓"],"latitude":29.76,"longitude":-95.37,"tz":-6},
    {"name":"Dallas","aliases":["達拉斯"],"latitude":32.78,"longitude":-96.8,"tz":-6},
    {"name":"Mexico City","aliases":["墨西哥城"],"latitude":19.43,"longitude":-99.13,"tz":-6},
    {"name":"Denver","aliases":["丹佛"],"latitude":39.74,"longitude":-104.99,"tz":-7},
    {"name":"Phoenix","aliases":["鳳凰城"],"latitude":33.45,"longitude":-112.07,"tz":-7},
    {"name":"Los Angeles","aliases":["LA","洛杉磯","洛杉矶"],"latitude":34.05,"longitude":-118.24,"tz":-8},
    {"name":"San Francisco","aliases":["SF","舊金山","三藩市"],"latitude":37.77,"longitude":-122.42,"tz":-8},
    {"name":"San Jose","aliases":["聖荷西"],"latitude":37.34,"longitude":-121.89,"tz":-8},
    {"name":"Seattle","aliases":["西雅圖"],"latitude":47.61,"longitude":-122.33,"tz":-8},
    {"name":"Vancouver","aliases":["溫哥華"],"latitude":49.28,"longitude":-123.12,"tz":-8},
    {"name":"Honolulu","aliases":["檀香山"],"latitude":21.31,"longitude":-157.86,"tz":-10},
    {"name":"Sydney","aliases":["雪梨","悉尼"],"latitude":-33.87,"longitude":151.21,"tz":10},
    {"name":"Melbourne","aliases":["墨爾本"],"latitude":-37.81,"longitude":144.96,"tz":10},
    {"name":"Brisbane","aliases":["布里斯本"],"latitude":-27.47,"longitude":153.03,"tz":10},
    {"name":"Perth","aliases":["伯斯"],"latitude":-31.95,"longitude":115.86,"tz":8},
    {"name":"Auckland","aliases":["奧克蘭"],"latitude":-36.85,"longitude":174.76,"tz":12}
  ];
  M.geo = {
    "台北_1975": {
      "name": "Taipei",
      "latitude": 25.04,
      "longitude": 121.56,
      "tz_offset_hours": 9,
      "dst": true,
      "note": "台灣日光節約時間 1975（4/1–9/30）時鐘撥快 1 小時 → UTC+9"
    },
    "台北_1990": {
      "name": "Taipei",
      "latitude": 25.04,
      "longitude": 121.56,
      "tz_offset_hours": 8,
      "dst": false,
      "note": ""
    },
    "台中": {
      "name": "Taichung",
      "latitude": 24.15,
      "longitude": 120.67,
      "tz_offset_hours": 8,
      "dst": false,
      "note": ""
    }
  };   // 幾個範例回應（/api/geo 的形狀）
  const TAIWAN_DST = {"1946":[[5,15],[9,30]],"1947":[[4,15],[10,31]],"1948":[[5,1],[9,30]],"1949":[[5,1],[9,30]],"1950":[[5,1],[9,30]],"1951":[[5,1],[9,30]],"1952":[[3,1],[10,31]],"1953":[[4,1],[10,31]],"1954":[[4,1],[10,31]],"1955":[[4,1],[9,30]],"1956":[[4,1],[9,30]],"1957":[[4,1],[9,30]],"1958":[[4,1],[9,30]],"1959":[[4,1],[9,30]],"1960":[[6,1],[9,30]],"1961":[[6,1],[9,30]],"1974":[[4,1],[9,30]],"1975":[[4,1],[9,30]],"1979":[[7,1],[9,30]]};
  const TAIWAN_CITIES = 13;                                  // 城市表前 13 筆是台灣
  M.geoLookup = (place, date) => {
    const q = String(place || '').trim().toLowerCase();
    if (!q) return { name: null, message: '請輸入出生地' };
    let best = null, bestLen = 0, bestIdx = -1;
    M.cities.forEach((c, idx) => {
      for (const n of [c.name, ...(c.aliases || [])]) {
        const nl = String(n).toLowerCase();
        const ascii = /^[\x00-\x7f]*$/.test(nl);
        const hit = q === nl || (ascii ? nl.length >= 3 && new RegExp('(?<![a-z])' + nl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-z])').test(q) : nl.length >= 2 && q.includes(nl));
        if (hit && nl.length > bestLen) { best = c; bestLen = nl.length; bestIdx = idx; }
      }
    });
    if (!best) return { name: null, message: `查不到「${place}」，請手動填經度與時區` };
    const m = String(date || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    const w = m && TAIWAN_DST[m[1]];
    const inWin = (md) => (w[0][0] < md[0] || (w[0][0] === md[0] && w[0][1] <= md[1])) && (md[0] < w[1][0] || (md[0] === w[1][0] && md[1] <= w[1][1]));
    const dst = Boolean(w && bestIdx < TAIWAN_CITIES && inWin([Number(m[2]), Number(m[3])]));
    return { name: best.name, latitude: best.latitude, longitude: best.longitude, tz_offset_hours: best.tz + (dst ? 1 : 0), dst,
      note: dst ? `台灣日光節約時間 ${m[1]}（${w[0][0]}/${w[0][1]}–${w[1][0]}/${w[1][1]}）時鐘撥快 1 小時 → UTC+9` : '' };
  };
})(window.MOCK_DATA);

// 姓名學（陳美玲，出生資料同小美）：ChartData 與離線解讀由 fortune.chart／fortune.reading 實際產生。
window.MOCK_DATA.xingming = {
  "system": "xingming",
  "system_zh": "姓名學",
  "subject": "小美・1990-06-15 14:30・台北",
  "birth": {
    "name": "小美",
    "full_name": "陳美玲",
    "birth_date": "1990-06-15",
    "birth_time": "14:30:00",
    "gender": "female",
    "place": "台北",
    "longitude": 121.5,
    "tz_offset_hours": 8.0,
    "use_true_solar_time": null
  },
  "cast_at": "2026-10-08T10:00:00",
  "facts": [
    {
      "id": "xingming.name",
      "group": "姓名",
      "label": "姓名",
      "value": "陳美玲",
      "note": "單姓「陳」、2 字名「美玲」；第一個字當姓；複姓或冠夫姓請在姓與名之間加空白（例：歐陽 娜娜）",
      "how": "",
      "alternatives": []
    },
    {
      "id": "xingming.char.1",
      "group": "筆畫",
      "label": "陳（姓）",
      "value": "16 畫",
      "note": "康熙 16 畫、現代 10 畫",
      "how": "康熙筆畫：部首阜（左阝） 8 畫（還原原形）＋其餘 8 畫＝16（Unihan kRSUnicode 170.8）",
      "alternatives": [
        {
          "switch": "xingming.stroke_basis",
          "option": "modern",
          "label": "現代筆畫（照字形數）",
          "value": "10 畫"
        }
      ]
    },
    {
      "id": "xingming.char.2",
      "group": "筆畫",
      "label": "美（名）",
      "value": "9 畫",
      "note": "康熙 9 畫、現代 9 畫",
      "how": "康熙筆畫：部首羊 6 畫＋其餘 3 畫＝9（Unihan kRSUnicode 123.3）",
      "alternatives": []
    },
    {
      "id": "xingming.char.3",
      "group": "筆畫",
      "label": "玲（名）",
      "value": "10 畫",
      "note": "康熙 10 畫、現代 9 畫",
      "how": "康熙筆畫：部首玉（王） 5 畫（還原原形）＋其餘 5 畫＝10（Unihan kRSUnicode 96.5）",
      "alternatives": [
        {
          "switch": "xingming.stroke_basis",
          "option": "modern",
          "label": "現代筆畫（照字形數）",
          "value": "9 畫"
        }
      ]
    },
    {
      "id": "xingming.ge.tian",
      "group": "五格",
      "label": "天格",
      "value": "17・金・吉",
      "note": "陽數；單姓：陳16＋假數 1；祖運：姓氏帶來的先天格，多數流派認為影響小、不單獨論吉凶",
      "how": "單姓：姓的筆畫＋假數 1；複姓：兩字相加。數理吉凶查 81 數理表（超過 81 減 80 循環）；五行看尾數：1、2 木，3、4 火，5、6 土，7、8 金，9、0 水；奇數陽、偶數陰。",
      "alternatives": [
        {
          "switch": "xingming.stroke_basis",
          "option": "modern",
          "label": "現代筆畫（照字形數）",
          "value": "11・木・吉"
        },
        {
          "switch": "xingming.jiashu",
          "option": "off",
          "label": "不加假數",
          "value": "16・土・吉"
        }
      ]
    },
    {
      "id": "xingming.ge.ren",
      "group": "五格",
      "label": "人格",
      "value": "25・土・吉",
      "note": "陽數；姓末字＋名首字：陳16＋美9；主運：姓名的核心，主性格與一生主軸",
      "how": "姓的最後一字＋名的第一字。數理吉凶查 81 數理表（超過 81 減 80 循環）；五行看尾數：1、2 木，3、4 火，5、6 土，7、8 金，9、0 水；奇數陽、偶數陰。",
      "alternatives": [
        {
          "switch": "xingming.stroke_basis",
          "option": "modern",
          "label": "現代筆畫（照字形數）",
          "value": "19・水・凶"
        }
      ]
    },
    {
      "id": "xingming.ge.di",
      "group": "五格",
      "label": "地格",
      "value": "19・水・凶",
      "note": "陽數；名字筆畫合計：美9＋玲10；前運：名字的部分，主早年、家庭、配偶與子女",
      "how": "單名：名的筆畫＋假數 1；雙名以上：名字各字相加。數理吉凶查 81 數理表（超過 81 減 80 循環）；五行看尾數：1、2 木，3、4 火，5、6 土，7、8 金，9、0 水；奇數陽、偶數陰。",
      "alternatives": [
        {
          "switch": "xingming.stroke_basis",
          "option": "modern",
          "label": "現代筆畫（照字形數）",
          "value": "18・金・吉"
        }
      ]
    },
    {
      "id": "xingming.ge.wai",
      "group": "五格",
      "label": "外格",
      "value": "11・木・吉",
      "note": "陽數；天格＋地格－人格：17＋19－25；副運：主人際、外在環境與社交",
      "how": "天格＋地格－人格（加假數時，單姓雙名＝1＋名末字、單姓單名固定為 2）。數理吉凶查 81 數理表（超過 81 減 80 循環）；五行看尾數：1、2 木，3、4 火，5、6 土，7、8 金，9、0 水；奇數陽、偶數陰。",
      "alternatives": [
        {
          "switch": "xingming.stroke_basis",
          "option": "modern",
          "label": "現代筆畫（照字形數）",
          "value": "10・水・凶"
        },
        {
          "switch": "xingming.jiashu",
          "option": "off",
          "label": "不加假數",
          "value": "10・水・凶"
        }
      ]
    },
    {
      "id": "xingming.ge.zong",
      "group": "五格",
      "label": "總格",
      "value": "35・土・吉",
      "note": "陽數；全部筆畫合計（不含假數）：陳16＋美9＋玲10；後運：全名合計，主中晚年與整體",
      "how": "姓名全部筆畫相加，不含假數。數理吉凶查 81 數理表（超過 81 減 80 循環）；五行看尾數：1、2 木，3、4 火，5、6 土，7、8 金，9、0 水；奇數陽、偶數陰。",
      "alternatives": [
        {
          "switch": "xingming.stroke_basis",
          "option": "modern",
          "label": "現代筆畫（照字形數）",
          "value": "28・金・凶"
        }
      ]
    },
    {
      "id": "xingming.sancai",
      "group": "三才",
      "label": "三才配置",
      "value": "金土水",
      "note": "天格金、人格土、地格水；人格土生天格金；人格土剋地格水",
      "how": "三才＝天格、人格、地格三格的五行，依序排列。",
      "alternatives": [
        {
          "switch": "xingming.stroke_basis",
          "option": "modern",
          "label": "現代筆畫（照字形數）",
          "value": "木水金"
        },
        {
          "switch": "xingming.jiashu",
          "option": "off",
          "label": "不加假數",
          "value": "土土水"
        }
      ]
    },
    {
      "id": "xingming.yun.success",
      "group": "三才",
      "label": "成功運",
      "value": "相生",
      "note": "人格土生天格金",
      "how": "看天格與人格兩格五行的生剋：相生、比和、相剋。課程規則：相生 +1、比和 0、相剋 −1。",
      "alternatives": [
        {
          "switch": "xingming.jiashu",
          "option": "off",
          "label": "不加假數",
          "value": "比和"
        }
      ]
    },
    {
      "id": "xingming.yun.base",
      "group": "三才",
      "label": "基礎運",
      "value": "相剋",
      "note": "人格土剋地格水",
      "how": "看人格與地格兩格五行的生剋：相生、比和、相剋。課程規則：相生 +1、比和 0、相剋 −1。",
      "alternatives": [
        {
          "switch": "xingming.stroke_basis",
          "option": "modern",
          "label": "現代筆畫（照字形數）",
          "value": "相生"
        }
      ]
    },
    {
      "id": "xingming.yun.social",
      "group": "三才",
      "label": "社交運",
      "value": "相剋",
      "note": "外格木剋人格土",
      "how": "看人格與外格兩格五行的生剋：相生、比和、相剋。課程規則：相生 +1、比和 0、相剋 −1。",
      "alternatives": [
        {
          "switch": "xingming.stroke_basis",
          "option": "modern",
          "label": "現代筆畫（照字形數）",
          "value": "比和"
        }
      ]
    },
    {
      "id": "xingming.bazi.favourable",
      "group": "八字配合",
      "label": "八字喜用五行",
      "value": "土、金",
      "note": "忌 木、水、火；日主辛金，身弱",
      "how": "與八字排盤 bazi.favourable 同一套旺衰規則（流派的旺衰開關也套用）。",
      "alternatives": []
    },
    {
      "id": "xingming.bazi.link",
      "group": "八字配合",
      "label": "人格五行對八字",
      "value": "人格土：喜用",
      "note": "天格金（喜用）、人格土（喜用）、地格水（忌）、外格木（忌）、總格土（喜用）",
      "how": "各格五行落在八字喜用為「喜用」、落在忌神為「忌」，其餘為「閒」。姓名學論八字以人格為主。",
      "alternatives": [
        {
          "switch": "xingming.stroke_basis",
          "option": "modern",
          "label": "現代筆畫（照字形數）",
          "value": "人格水：忌"
        }
      ]
    }
  ],
  "payload": {
    "surname": "陳",
    "given": "美玲",
    "split_note": "第一個字當姓；複姓或冠夫姓請在姓與名之間加空白（例：歐陽 娜娜）",
    "chars": [
      {
        "char": "陳",
        "role": "姓",
        "strokes": 16,
        "kangxi": 16,
        "modern": 10,
        "traditional": "",
        "how": "康熙筆畫：部首阜（左阝） 8 畫（還原原形）＋其餘 8 畫＝16（Unihan kRSUnicode 170.8）"
      },
      {
        "char": "美",
        "role": "名",
        "strokes": 9,
        "kangxi": 9,
        "modern": 9,
        "traditional": "",
        "how": "康熙筆畫：部首羊 6 畫＋其餘 3 畫＝9（Unihan kRSUnicode 123.3）"
      },
      {
        "char": "玲",
        "role": "名",
        "strokes": 10,
        "kangxi": 10,
        "modern": 9,
        "traditional": "",
        "how": "康熙筆畫：部首玉（王） 5 畫（還原原形）＋其餘 5 畫＝10（Unihan kRSUnicode 96.5）"
      }
    ],
    "grids": [
      {
        "name": "天格",
        "id": "tian",
        "number": 17,
        "shuli": 17,
        "element": "金",
        "yinyang": "陽",
        "luck": "吉",
        "formula": "單姓：陳16＋假數 1",
        "role": "祖運：姓氏帶來的先天格，多數流派認為影響小、不單獨論吉凶",
        "bazi": "喜用"
      },
      {
        "name": "人格",
        "id": "ren",
        "number": 25,
        "shuli": 25,
        "element": "土",
        "yinyang": "陽",
        "luck": "吉",
        "formula": "姓末字＋名首字：陳16＋美9",
        "role": "主運：姓名的核心，主性格與一生主軸",
        "bazi": "喜用"
      },
      {
        "name": "地格",
        "id": "di",
        "number": 19,
        "shuli": 19,
        "element": "水",
        "yinyang": "陽",
        "luck": "凶",
        "formula": "名字筆畫合計：美9＋玲10",
        "role": "前運：名字的部分，主早年、家庭、配偶與子女",
        "bazi": "忌"
      },
      {
        "name": "外格",
        "id": "wai",
        "number": 11,
        "shuli": 11,
        "element": "木",
        "yinyang": "陽",
        "luck": "吉",
        "formula": "天格＋地格－人格：17＋19－25",
        "role": "副運：主人際、外在環境與社交",
        "bazi": "忌"
      },
      {
        "name": "總格",
        "id": "zong",
        "number": 35,
        "shuli": 35,
        "element": "土",
        "yinyang": "陽",
        "luck": "吉",
        "formula": "全部筆畫合計（不含假數）：陳16＋美9＋玲10",
        "role": "後運：全名合計，主中晚年與整體",
        "bazi": "喜用"
      }
    ],
    "sancai": "金土水",
    "relations": {
      "成功運": {
        "kind": "相生",
        "text": "人格土生天格金",
        "score": 1
      },
      "基礎運": {
        "kind": "相剋",
        "text": "人格土剋地格水",
        "score": -1
      },
      "社交運": {
        "kind": "相剋",
        "text": "外格木剋人格土",
        "score": -1
      }
    },
    "bazi": {
      "favourable": [
        "土",
        "金"
      ],
      "avoid": [
        "木",
        "水",
        "火"
      ],
      "day_master": "辛",
      "strength": "身弱"
    },
    "school_dependent": [
      "xingming.char.1",
      "xingming.char.3",
      "xingming.ge.tian",
      "xingming.ge.ren",
      "xingming.ge.di",
      "xingming.ge.wai",
      "xingming.ge.zong",
      "xingming.sancai",
      "xingming.yun.success",
      "xingming.yun.base",
      "xingming.yun.social",
      "xingming.bazi.link"
    ]
  },
  "warnings": [],
  "missing": [],
  "school": {
    "name": "default",
    "title": "課程預設",
    "source": "課程編寫，綜合《子平真詮》《滴天髓》《紫微斗數全書》通論與多數排盤軟體的預設",
    "summary": "課程預設：年柱以立春換年、晚子時換日、時辰用真太陽時、命宮生月以節、閏月上半歸本月下半歸次月、四化通行表、姓名筆畫用康熙",
    "settings": {
      "bazi": {
        "year_boundary": "lichun",
        "month_stem_follows": "year_pillar",
        "late_zi": "next_day",
        "true_solar_time": "on",
        "minggong_month": "jie",
        "yangren_yin_stems": "chenwei",
        "xusui_boundary": "lunar_new_year",
        "chenggu_year": "lichun",
        "strength_method": "score_v2"
      },
      "ziwei": {
        "leap_month": "split",
        "sihua_variant": "standard",
        "hour_source": "true_solar",
        "late_zi": "same_day",
        "tianma_basis": "year_branch"
      },
      "xingming": {
        "stroke_basis": "kangxi",
        "numeral_strokes": "value",
        "jiashu": "on"
      }
    }
  }
};
window.MOCK_DATA.reading_xingming = {
  "system": "xingming",
  "system_zh": "姓名學",
  "subject": "小美・1990-06-15 14:30・台北",
  "persona": "玄機",
  "sections": [
    {
      "key": "overview",
      "title": "總論",
      "direction": "吉",
      "direction_reason": "三才金土水：成功運相生、基礎運相剋；總格 35 數理吉（規則：相生 +1、比和 0、相剋 −1；數理吉 +1、半吉 0、凶 −1）",
      "text": "「陳美玲」的三才配置是金土水，總格 35（土・吉）。人格土生天格金，人格土剋地格水。整體順勢。這一段的方向來自：三才金土水：成功運相生、基礎運相剋；總格 35 數理吉（規則：相生 +1、比和 0、相剋 −1；數理吉 +1、半吉 0、凶 −1）。",
      "evidence": [
        "xingming.name",
        "xingming.sancai",
        "xingming.yun.success",
        "xingming.yun.base",
        "xingming.ge.zong"
      ],
      "cards": [
        "sancai.peizhi",
        "wuge.zong",
        "shuli.ji"
      ]
    },
    {
      "key": "personality",
      "title": "性格",
      "direction": "平",
      "direction_reason": "性格段為描述，不判吉凶",
      "text": "性格以人格為主軸：人格 25（土・吉）。人格是姓的最後一字加名的第一字，代表姓名的核心；土的人格特質見知識卡。",
      "evidence": [
        "xingming.ge.ren",
        "xingming.sancai"
      ],
      "cards": [
        "wuge.ren",
        "wuxing.tu"
      ]
    },
    {
      "key": "career",
      "title": "事業",
      "direction": "吉",
      "direction_reason": "人格 25 數理吉、成功運相生（人格土生天格金）",
      "text": "事業看人格與成功運：人格 25（土・吉），成功運相生（人格土生天格金）。整體順勢；判定規則：人格 25 數理吉、成功運相生（人格土生天格金）。",
      "evidence": [
        "xingming.ge.ren",
        "xingming.yun.success"
      ],
      "cards": [
        "wuge.ren",
        "sancai.xiangsheng"
      ]
    },
    {
      "key": "love",
      "title": "感情",
      "direction": "凶",
      "direction_reason": "地格 19 數理凶、基礎運相剋（人格土剋地格水）",
      "text": "感情與家庭看地格與基礎運：地格 19（水・凶），基礎運相剋（人格土剋地格水）。阻力較多，宜守不宜攻；判定規則：地格 19 數理凶、基礎運相剋（人格土剋地格水）。",
      "evidence": [
        "xingming.ge.di",
        "xingming.yun.base"
      ],
      "cards": [
        "wuge.di",
        "sancai.xiangke"
      ]
    },
    {
      "key": "wealth",
      "title": "財運",
      "direction": "吉",
      "direction_reason": "人格 25 數理吉、總格 35 數理吉",
      "text": "財運看人格與總格：人格 25（土・吉）、總格 35（土・吉）。整體順勢。",
      "evidence": [
        "xingming.ge.ren",
        "xingming.ge.zong"
      ],
      "cards": [
        "wuge.zong",
        "shuli.ji"
      ]
    },
    {
      "key": "year",
      "title": "八字配合",
      "direction": "吉",
      "direction_reason": "人格土：喜用（八字喜用 土、金；規則：人格五行屬喜用為吉、屬忌為凶、其餘為平）",
      "text": "八字喜用五行為土、金（忌 木、水、火；日主辛金，身弱）。姓名這邊人格土：喜用；各格對照：天格金（喜用）、人格土（喜用）、地格水（忌）、外格木（忌）、總格土（喜用）。整體順勢。姓名不隨年份變，這一段看的是名字與八字的配合，不是流年。",
      "evidence": [
        "xingming.bazi.link",
        "xingming.bazi.favourable"
      ],
      "cards": [
        "sancai.bazi"
      ]
    }
  ],
  "disclaimer": "本報告由 AI 依據命盤事實與課程編寫的知識卡自動整理，內容屬於傳統命理的通論與傾向描述，僅供參考與自我探索之用。\n命理不能取代醫療、法律、財務等專業意見，相關問題請諮詢合格的專業人員。\n任何人生決定都應由你自己綜合實際情況後做出，本報告不構成任何形式的建議或承諾。\n若你正處於情緒低潮，請聯繫安心專線 1925 或生命線 1995。",
  "checks": {
    "passed": true,
    "chart_check": {
      "ok": true,
      "issues": [],
      "label": "盤面核對"
    },
    "citation_check": {
      "ok": true,
      "issues": [],
      "label": "引用核對"
    },
    "boundary_check": {
      "ok": true,
      "issues": [],
      "label": "越界檢查"
    },
    "summary": "3/3 通過（一致性另以 /api/consistency 檢查）"
  },
  "cost_usd": 0.0,
  "backend": "mock",
  "model": "",
  "byok": false,
  "usage": {
    "input_tokens": 0,
    "output_tokens": 0,
    "cache_read_tokens": 0
  },
  "warnings": []
};

// 梅花易數（小美 1990-06-15 14:30 台北）：ChartData、離線解讀、知識卡由 fortune.chart／fortune.reading／fortune.knowledge 實際產生（today＝2026-10-08）。
window.MOCK_DATA.meihua = {
  "system": "meihua",
  "system_zh": "梅花易數",
  "subject": "小美・1990-06-15 14:30・台北",
  "birth": {
    "name": "小美",
    "full_name": null,
    "birth_date": "1990-06-15",
    "birth_time": "14:30:00",
    "gender": "female",
    "place": "台北",
    "longitude": 121.5,
    "tz_offset_hours": 8.0,
    "dst_hours": 0.0,
    "use_true_solar_time": null
  },
  "cast_at": "2026-10-08T10:00:00",
  "facts": [
    {
      "id": "meihua.lunar",
      "group": "起卦",
      "label": "起卦時間（農曆）",
      "value": "庚午年五月廿三 未時",
      "note": "手錶 14:30 → 真太陽時 14:35（經度與均時差修正 +6.0 分）→ 未時",
      "how": "公曆換農曆（lunardate）；時辰依流派用真太陽時或手錶時間（23–1 時子、1–3 時丑……）；晚子時（23 時後）的農曆日依流派不換或算隔日；閏月照本月的月數。",
      "alternatives": []
    },
    {
      "id": "meihua.sum.upper",
      "group": "起卦",
      "label": "上卦數（年＋月＋日）",
      "value": "35",
      "note": "年支午 7＋五月 5＋廿三 23＝35",
      "how": "上卦數＝年支數＋農曆月＋農曆日。年支數照農曆年的地支：子 1、丑 2……亥 12（不是八字以立春換年的年柱）。",
      "alternatives": []
    },
    {
      "id": "meihua.sum.lower",
      "group": "起卦",
      "label": "下卦數（再加時辰）",
      "value": "43",
      "note": "上卦數 35＋未時 8＝43",
      "how": "下卦數＝上卦數＋時辰數（子 1、丑 2……亥 12）。",
      "alternatives": []
    },
    {
      "id": "meihua.upper",
      "group": "起卦",
      "label": "上卦",
      "value": "離☲（火，五行火）",
      "note": "35 ÷ 8 ＝ 4 餘 3 → 先天數 3＝離",
      "how": "除以 8 取餘數，餘 0 當 8；對先天八卦數：乾 1、兌 2、離 3、震 4、巽 5、坎 6、艮 7、坤 8。",
      "alternatives": []
    },
    {
      "id": "meihua.lower",
      "group": "起卦",
      "label": "下卦",
      "value": "離☲（火，五行火）",
      "note": "43 ÷ 8 ＝ 5 餘 3 → 先天數 3＝離",
      "how": "除以 8 取餘數，餘 0 當 8；對先天八卦數：乾 1、兌 2、離 3、震 4、巽 5、坎 6、艮 7、坤 8。",
      "alternatives": []
    },
    {
      "id": "meihua.moving",
      "group": "起卦",
      "label": "動爻",
      "value": "初爻（第 1 爻）",
      "note": "43 ÷ 6 ＝ 7 餘 1 → 第 1 爻；在下卦，所以下卦離是用卦",
      "how": "下卦數除以 6 取餘數，餘 0 當 6；由下往上數：初、二、三、四、五、上爻。動爻在一到三爻，下卦是用卦；在四到六爻，上卦是用卦。",
      "alternatives": []
    },
    {
      "id": "meihua.ben",
      "group": "卦",
      "label": "本卦",
      "value": "離為火（第 30 卦）",
      "note": "上離下離；六爻由下而上：陽陰陽陽陰陽",
      "how": "上卦在上、下卦在下，查六十四卦表（文王卦序）。卦名＝上卦象＋下卦象＋卦名，上下同卦叫「某為某」。",
      "alternatives": []
    },
    {
      "id": "meihua.hu",
      "group": "卦",
      "label": "互卦",
      "value": "澤風大過（第 28 卦）",
      "note": "二三四爻陰陽陽 → 下互巽；三四五爻陽陽陰 → 上互兌",
      "how": "本卦去掉初爻與上爻：二、三、四爻組成下互卦，三、四、五爻組成上互卦，再查六十四卦表。互卦看事情的中段與過程。",
      "alternatives": []
    },
    {
      "id": "meihua.bian",
      "group": "卦",
      "label": "變卦",
      "value": "火山旅（第 56 卦）",
      "note": "第 1 爻陽變陰：下卦離變艮，上卦離不動",
      "how": "動爻陰陽互換（陽變陰、陰變陽），其餘五爻不動，再查六十四卦表。變卦看事情的結局。",
      "alternatives": []
    },
    {
      "id": "meihua.ti",
      "group": "體用",
      "label": "體卦",
      "value": "離（火）",
      "note": "上卦不含動爻 → 體卦，代表自己；離的性情是「麗」",
      "how": "動爻所在的卦是用卦，另一卦是體卦。八卦五行：乾兌金、離火、震巽木、坎水、坤艮土。用生體、比和、體剋用為吉；體生用（耗洩）、用剋體（受制）為凶。",
      "alternatives": []
    },
    {
      "id": "meihua.yong",
      "group": "體用",
      "label": "用卦",
      "value": "離（火）",
      "note": "動爻在下卦 → 用卦，代表所問之事、對方或環境",
      "how": "動爻所在的卦是用卦，另一卦是體卦。八卦五行：乾兌金、離火、震巽木、坎水、坤艮土。用生體、比和、體剋用為吉；體生用（耗洩）、用剋體（受制）為凶。",
      "alternatives": []
    },
    {
      "id": "meihua.tiyong",
      "group": "體用",
      "label": "體用生剋（本卦）",
      "value": "比和・吉",
      "note": "用離火與體離火比和；同氣相求",
      "how": "動爻所在的卦是用卦，另一卦是體卦。八卦五行：乾兌金、離火、震巽木、坎水、坤艮土。用生體、比和、體剋用為吉；體生用（耗洩）、用剋體（受制）為凶。",
      "alternatives": []
    },
    {
      "id": "meihua.tiyong.hu",
      "group": "體用",
      "label": "互卦對體（過程）",
      "value": "體剋、生體・吉",
      "note": "體離火剋互上兌金 +1；互下巽木生體離火 +1；合計 +2",
      "how": "互卦上下兩卦各自對體卦論生剋：生體、比和、體剋 +1；體生（洩）、剋體 −1；合計 ≥1 吉、≤−1 凶、0 平（課程規則）。",
      "alternatives": []
    },
    {
      "id": "meihua.tiyong.bian",
      "group": "體用",
      "label": "變卦對體（結局）",
      "value": "體生・凶（耗洩）",
      "note": "體離火生變卦艮土；我洩於彼",
      "how": "看變卦裡由用卦變出來的那一卦（體卦不變）對體卦的生剋；判語同本卦體用。",
      "alternatives": []
    },
    {
      "id": "meihua.liunian",
      "group": "流年",
      "label": "2026 流年對體",
      "value": "丙午年・比和・吉",
      "note": "流年午火與體離火比和・今年（以農曆新年為界）",
      "how": "課程延伸，不是《梅花易數》原文的流年法：比照梅花看體卦得不得時令的「卦氣」，把今年（農曆年）地支的五行對體卦論生剋。",
      "alternatives": []
    }
  ],
  "payload": {
    "numbers": {
      "year_branch": 7,
      "month": 5,
      "day": 23,
      "hour": 8,
      "upper_sum": 35,
      "lower_sum": 43
    },
    "lunar": {
      "year": 1990,
      "year_gz": "庚午",
      "month": 5,
      "day": 23,
      "is_leap": false,
      "solar_date": "1990-06-15",
      "text": "庚午年五月廿三 未時",
      "true_solar": true,
      "correction_min": 6.0,
      "hour_branch": "未",
      "year_branch": "午"
    },
    "hour_note": "手錶 14:30 → 真太陽時 14:35（經度與均時差修正 +6.0 分）→ 未時",
    "upper": "離",
    "lower": "離",
    "moving": 1,
    "yong_pos": "下卦",
    "ben": {
      "num": 30,
      "name": "離為火",
      "upper": "離",
      "lower": "離",
      "lines": [
        1,
        0,
        1,
        1,
        0,
        1
      ]
    },
    "hu": {
      "num": 28,
      "name": "澤風大過",
      "upper": "兌",
      "lower": "巽",
      "lines": [
        0,
        1,
        1,
        1,
        1,
        0
      ]
    },
    "bian": {
      "num": 56,
      "name": "火山旅",
      "upper": "離",
      "lower": "艮",
      "lines": [
        0,
        0,
        1,
        1,
        0,
        1
      ]
    },
    "ti": "離",
    "yong": "離",
    "bian_yong": "艮",
    "relations": {
      "ben": {
        "kind": "bihe",
        "label": "比和",
        "verdict": "吉",
        "score": 1,
        "why": "同氣相求",
        "text": "用離火與體離火比和"
      },
      "hu": [
        {
          "kind": "tike",
          "label": "體剋",
          "verdict": "小吉",
          "score": 1,
          "why": "我能制彼",
          "text": "體離火剋互上兌金"
        },
        {
          "kind": "shengti",
          "label": "生體",
          "verdict": "吉",
          "score": 1,
          "why": "外來生我",
          "text": "互下巽木生體離火"
        }
      ],
      "bian": {
        "kind": "tisheng",
        "label": "體生",
        "verdict": "凶（耗洩）",
        "score": -1,
        "why": "我洩於彼",
        "text": "體離火生變卦艮土"
      },
      "liunian": {
        "kind": "bihe",
        "label": "比和",
        "verdict": "吉",
        "score": 1,
        "why": "同氣相求",
        "text": "流年午火與體離火比和"
      }
    },
    "liunian": {
      "year": 2026,
      "gz": "丙午",
      "branch": "午",
      "element": "火"
    },
    "trigrams": {
      "離": {
        "number": 3,
        "symbol": "☲",
        "image": "火",
        "wuxing": "火",
        "nature": "麗",
        "lines": [
          1,
          0,
          1
        ],
        "id": "li"
      },
      "兌": {
        "number": 2,
        "symbol": "☱",
        "image": "澤",
        "wuxing": "金",
        "nature": "說（悅）",
        "lines": [
          1,
          1,
          0
        ],
        "id": "dui"
      },
      "巽": {
        "number": 5,
        "symbol": "☴",
        "image": "風",
        "wuxing": "木",
        "nature": "入",
        "lines": [
          0,
          1,
          1
        ],
        "id": "xun"
      },
      "艮": {
        "number": 7,
        "symbol": "☶",
        "image": "山",
        "wuxing": "土",
        "nature": "止",
        "lines": [
          0,
          0,
          1
        ],
        "id": "gen"
      }
    },
    "school_dependent": []
  },
  "warnings": [],
  "missing": [],
  "school": {
    "name": "default",
    "title": "課程預設",
    "source": "課程編寫，綜合《子平真詮》《滴天髓》《紫微斗數全書》通論與多數排盤軟體的預設",
    "summary": "課程預設：年柱以立春換年、晚子時換日、時辰用真太陽時、命宮生月以節、閏月上半歸本月下半歸次月、四化通行表、梅花時辰用真太陽時、晚子時農曆日不換",
    "settings": {
      "bazi": {
        "year_boundary": "lichun",
        "month_stem_follows": "year_pillar",
        "late_zi": "next_day",
        "true_solar_time": "on",
        "minggong_month": "jie",
        "yangren_yin_stems": "chenwei",
        "xusui_boundary": "lunar_new_year",
        "chenggu_year": "lichun",
        "strength_method": "score_v2"
      },
      "ziwei": {
        "leap_month": "split",
        "sihua_variant": "standard",
        "hour_source": "true_solar",
        "late_zi": "same_day",
        "tianma_basis": "year_branch"
      },
      "xingming": {
        "stroke_basis": "kangxi",
        "numeral_strokes": "value",
        "jiashu": "on"
      },
      "meihua": {
        "hour_source": "true_solar",
        "late_zi": "same_day"
      }
    }
  }
};
window.MOCK_DATA.reading_meihua = {
  "system": "meihua",
  "system_zh": "梅花易數",
  "subject": "小美・1990-06-15 14:30・台北",
  "persona": "玄機",
  "sections": [
    {
      "key": "overview",
      "title": "總論",
      "direction": "吉",
      "direction_reason": "本卦比和（吉，算兩票）、互卦吉、變卦凶，合計 +2（規則：本卦體用為主算兩票，互卦、變卦各一票；吉 +1、平 0、凶 −1，合計 ≥1 吉、≤−1 凶）",
      "text": "本卦離為火，上離下離，動在初爻；體卦離（火）、用卦離（火），用離火與體離火比和。互卦澤風大過看過程，變卦火山旅看結局。整體順勢。這一段的方向來自：本卦比和（吉，算兩票）、互卦吉、變卦凶，合計 +2（規則：本卦體用為主算兩票，互卦、變卦各一票；吉 +1、平 0、凶 −1，合計 ≥1 吉、≤−1 凶）。",
      "evidence": [
        "meihua.ben",
        "meihua.ti",
        "meihua.yong",
        "meihua.tiyong",
        "meihua.tiyong.hu",
        "meihua.tiyong.bian"
      ],
      "cards": [
        "guafa.tiyong",
        "tiyong.bihe",
        "bagua.li"
      ]
    },
    {
      "key": "personality",
      "title": "性格",
      "direction": "平",
      "direction_reason": "性格段為描述，不判吉凶（看體卦）",
      "text": "性格看體卦：體卦離，五行屬火，性情是「麗」。體卦代表自己，離的正面與負面特質見知識卡；這是由卦象引申的描述，不判吉凶。",
      "evidence": [
        "meihua.ti",
        "meihua.ben"
      ],
      "cards": [
        "bagua.li"
      ]
    },
    {
      "key": "career",
      "title": "事業",
      "direction": "吉",
      "direction_reason": "事業看互卦（事情的中段與過程）：體離火剋互上兌金、互下巽木生體離火，合計 +2（規則：生體、比和、體剋 +1，體生（洩）、剋體 −1）",
      "text": "事業看互卦，也就是事情的中段與經營過程：互卦澤風大過，上互兌、下互巽。體離火剋互上兌金，互下巽木生體離火。整體順勢；判定規則：事業看互卦（事情的中段與過程）：體離火剋互上兌金、互下巽木生體離火，合計 +2（規則：生體、比和、體剋 +1，體生（洩）、剋體 −1）。",
      "evidence": [
        "meihua.hu",
        "meihua.tiyong.hu",
        "meihua.ti"
      ],
      "cards": [
        "guafa.hugua",
        "tiyong.tike",
        "tiyong.shengti"
      ]
    },
    {
      "key": "love",
      "title": "感情",
      "direction": "吉",
      "direction_reason": "感情看本卦體用（體為自己、用為對方）：用離火與體離火比和（規則：生體、比和、體剋 +1，體生（洩）、剋體 −1）",
      "text": "感情看本卦體用：體為自己、用為對方。用卦離（火），用離火與體離火比和。整體順勢；判定規則：感情看本卦體用（體為自己、用為對方）：用離火與體離火比和（規則：生體、比和、體剋 +1，體生（洩）、剋體 −1）。",
      "evidence": [
        "meihua.tiyong",
        "meihua.yong",
        "meihua.ti"
      ],
      "cards": [
        "tiyong.bihe",
        "bagua.li",
        "guafa.tiyong"
      ]
    },
    {
      "key": "wealth",
      "title": "財運",
      "direction": "凶",
      "direction_reason": "財運看變卦（事情的結局）：體離火生變卦艮土，體生（規則：生體、比和、體剋 +1，體生（洩）、剋體 −1）",
      "text": "財運看變卦，也就是事情的結局：變卦火山旅，下卦離變成艮，體離火生變卦艮土，體生。阻力較多，宜守不宜攻；判定規則：財運看變卦（事情的結局）：體離火生變卦艮土，體生（規則：生體、比和、體剋 +1，體生（洩）、剋體 −1）。",
      "evidence": [
        "meihua.bian",
        "meihua.tiyong.bian"
      ],
      "cards": [
        "guafa.biangua",
        "tiyong.tisheng",
        "bagua.gen"
      ]
    },
    {
      "key": "year",
      "title": "流年",
      "direction": "吉",
      "direction_reason": "今年流年地支對體卦：流年午火與體離火比和（課程延伸，比照卦氣；規則：生體、比和、體剋 +1，體生（洩）、剋體 −1）",
      "text": "2026 流年對體：丙午年・比和・吉，流年午火與體離火比和。整體順勢。這一段是課程延伸：比照梅花看體卦得不得時令的「卦氣」，把今年地支的五行對體卦論生剋，不是《梅花易數》原文的流年法。",
      "evidence": [
        "meihua.liunian",
        "meihua.ti"
      ],
      "cards": [
        "tiyong.bihe",
        "bagua.li"
      ]
    }
  ],
  "disclaimer": "本報告由 AI 依據命盤事實與課程編寫的知識卡自動整理，內容屬於傳統命理的通論與傾向描述，僅供參考與自我探索之用。\n命理不能取代醫療、法律、財務等專業意見，相關問題請諮詢合格的專業人員。\n任何人生決定都應由你自己綜合實際情況後做出，本報告不構成任何形式的建議或承諾。\n若你正處於情緒低潮，請聯繫安心專線 1925 或生命線 1995。",
  "checks": {
    "passed": true,
    "chart_check": {
      "ok": true,
      "issues": [],
      "label": "盤面核對"
    },
    "citation_check": {
      "ok": true,
      "issues": [],
      "label": "引用核對"
    },
    "boundary_check": {
      "ok": true,
      "issues": [],
      "label": "越界檢查"
    },
    "summary": "3/3 通過（一致性另以 /api/consistency 檢查）"
  },
  "cost_usd": 0.0,
  "backend": "mock",
  "model": "",
  "byok": false,
  "usage": {
    "input_tokens": 0,
    "output_tokens": 0,
    "cache_read_tokens": 0
  },
  "warnings": []
};
Object.assign(window.MOCK_DATA.cards, {
  "bagua.dui": {
    "id": "bagua.dui",
    "name": "兌卦",
    "type": "八卦",
    "system": "meihua",
    "keywords": [
      "兌"
    ],
    "source": "《周易・說卦傳》（性情與取象）；舊題宋・邵雍《梅花易數》（先天數、八卦五行）；性格描述為課程編寫",
    "body": "## 意義\n兌☱，三爻由下而上陽陽陰，先天數 2，五行屬金。《說卦傳》說「兌，說也」，取象為澤，在家人為少女。梅花易數裡，兌當體卦代表自己，當用卦代表所問之事或對方；論生剋只看它的五行（金）。\n\n## 正面\n- 和悅、口才好，善交際。\n- 能讓人放鬆，人緣佳。\n\n## 負面\n- 口舌是非，話多易得罪人。\n- 流於表面的愉快，避開難題。\n\n## 常見組合\n- 兌為體（金）：艮坤土生體，吉（課程分數 +1）。\n- 兌為體（金）：遇乾兌金比和，吉（課程分數 +1）。\n- 兌為體（金）：體剋震巽木，小吉（課程分數 +1）。\n- 兌為體（金）：體生坎水（洩），凶（耗洩）（課程分數 −1）。\n- 兌為體（金）：離火剋體，凶（受制）（課程分數 −1）。\n- 兌為用、互或變：看它的金對體卦五行的生剋，規則同上。\n\n## 出處\n- 性情與取象：《周易・說卦傳》「兌，說也」「兌為澤」「兌為口」「兌為羊」，兌在家人中為少女\n- 先天數兌 2、兌屬金：舊題宋・邵雍《梅花易數》\n- 正面、負面的性格描述與課程分數：課程編寫（由性情與卦象引申，非古籍原文）\n"
  },
  "bagua.gen": {
    "id": "bagua.gen",
    "name": "艮卦",
    "type": "八卦",
    "system": "meihua",
    "keywords": [
      "艮"
    ],
    "source": "《周易・說卦傳》（性情與取象）；舊題宋・邵雍《梅花易數》（先天數、八卦五行）；性格描述為課程編寫",
    "body": "## 意義\n艮☶，三爻由下而上陰陰陽，先天數 7，五行屬土。《說卦傳》說「艮，止也」，取象為山，在家人為少男。梅花易數裡，艮當體卦代表自己，當用卦代表所問之事或對方；論生剋只看它的五行（土）。\n\n## 正面\n- 沉穩、守分，知所當止。\n- 可靠，守得住界線。\n\n## 負面\n- 固執、停滯，不易變通。\n- 該前進時也停著。\n\n## 常見組合\n- 艮為體（土）：離火生體，吉（課程分數 +1）。\n- 艮為體（土）：遇艮坤土比和，吉（課程分數 +1）。\n- 艮為體（土）：體剋坎水，小吉（課程分數 +1）。\n- 艮為體（土）：體生乾兌金（洩），凶（耗洩）（課程分數 −1）。\n- 艮為體（土）：震巽木剋體，凶（受制）（課程分數 −1）。\n- 艮為用、互或變：看它的土對體卦五行的生剋，規則同上。\n\n## 出處\n- 性情與取象：《周易・說卦傳》「艮，止也」「艮為山」「艮為手」「艮為狗」，艮在家人中為少男\n- 先天數艮 7、艮屬土：舊題宋・邵雍《梅花易數》\n- 正面、負面的性格描述與課程分數：課程編寫（由性情與卦象引申，非古籍原文）\n"
  },
  "bagua.kan": {
    "id": "bagua.kan",
    "name": "坎卦",
    "type": "八卦",
    "system": "meihua",
    "keywords": [
      "坎"
    ],
    "source": "《周易・說卦傳》（性情與取象）；舊題宋・邵雍《梅花易數》（先天數、八卦五行）；性格描述為課程編寫",
    "body": "## 意義\n坎☵，三爻由下而上陰陽陰，先天數 6，五行屬水。《說卦傳》說「坎，陷也」，取象為水，在家人為中男。梅花易數裡，坎當體卦代表自己，當用卦代表所問之事或對方；論生剋只看它的五行（水）。\n\n## 正面\n- 有智慮，耐得住困境，能在險中找路。\n- 內斂、深沉，懂得保留。\n\n## 負面\n- 多憂多慮，容易把事情想得太險。\n- 一陷進去就不容易抽身。\n\n## 常見組合\n- 坎為體（水）：乾兌金生體，吉（課程分數 +1）。\n- 坎為體（水）：遇坎水比和，吉（課程分數 +1）。\n- 坎為體（水）：體剋離火，小吉（課程分數 +1）。\n- 坎為體（水）：體生震巽木（洩），凶（耗洩）（課程分數 −1）。\n- 坎為體（水）：艮坤土剋體，凶（受制）（課程分數 −1）。\n- 坎為用、互或變：看它的水對體卦五行的生剋，規則同上。\n\n## 出處\n- 性情與取象：《周易・說卦傳》「坎，陷也」「坎為水」「坎為耳」「坎為豕」，坎在家人中為中男\n- 先天數坎 6、坎屬水：舊題宋・邵雍《梅花易數》\n- 正面、負面的性格描述與課程分數：課程編寫（由性情與卦象引申，非古籍原文）\n"
  },
  "bagua.kun": {
    "id": "bagua.kun",
    "name": "坤卦",
    "type": "八卦",
    "system": "meihua",
    "keywords": [
      "坤"
    ],
    "source": "《周易・說卦傳》（性情與取象）；舊題宋・邵雍《梅花易數》（先天數、八卦五行）；性格描述為課程編寫",
    "body": "## 意義\n坤☷，三爻由下而上陰陰陰，先天數 8，五行屬土。《說卦傳》說「坤，順也」，取象為地，在家人為母。梅花易數裡，坤當體卦代表自己，當用卦代表所問之事或對方；論生剋只看它的五行（土）。\n\n## 正面\n- 包容、踏實，能承載、能配合。\n- 耐得住長期經營，重實際。\n\n## 負面\n- 過於順從就少了主見，容易被牽著走。\n- 慢熱，錯過需要當機立斷的時機。\n\n## 常見組合\n- 坤為體（土）：離火生體，吉（課程分數 +1）。\n- 坤為體（土）：遇艮坤土比和，吉（課程分數 +1）。\n- 坤為體（土）：體剋坎水，小吉（課程分數 +1）。\n- 坤為體（土）：體生乾兌金（洩），凶（耗洩）（課程分數 −1）。\n- 坤為體（土）：震巽木剋體，凶（受制）（課程分數 −1）。\n- 坤為用、互或變：看它的土對體卦五行的生剋，規則同上。\n\n## 出處\n- 性情與取象：《周易・說卦傳》「坤，順也」「坤為地」「坤為腹」「坤為牛」，坤在家人中為母\n- 先天數坤 8、坤屬土：舊題宋・邵雍《梅花易數》\n- 正面、負面的性格描述與課程分數：課程編寫（由性情與卦象引申，非古籍原文）\n"
  },
  "bagua.li": {
    "id": "bagua.li",
    "name": "離卦",
    "type": "八卦",
    "system": "meihua",
    "keywords": [
      "離"
    ],
    "source": "《周易・說卦傳》（性情與取象）；舊題宋・邵雍《梅花易數》（先天數、八卦五行）；性格描述為課程編寫",
    "body": "## 意義\n離☲，三爻由下而上陽陰陽，先天數 3，五行屬火。《說卦傳》說「離，麗也」，取象為火，在家人為中女。梅花易數裡，離當體卦代表自己，當用卦代表所問之事或對方；論生剋只看它的五行（火）。\n\n## 正面\n- 明亮、有見解，表達力強。\n- 重視外在與美感，能照亮別人。\n\n## 負面\n- 火性易急，熱得快也冷得快。\n- 依附外在的肯定，外熱內虛。\n\n## 常見組合\n- 離為體（火）：震巽木生體，吉（課程分數 +1）。\n- 離為體（火）：遇離火比和，吉（課程分數 +1）。\n- 離為體（火）：體剋乾兌金，小吉（課程分數 +1）。\n- 離為體（火）：體生艮坤土（洩），凶（耗洩）（課程分數 −1）。\n- 離為體（火）：坎水剋體，凶（受制）（課程分數 −1）。\n- 離為用、互或變：看它的火對體卦五行的生剋，規則同上。\n\n## 出處\n- 性情與取象：《周易・說卦傳》「離，麗也」「離為火」「離為目」「離為雉」，離在家人中為中女\n- 先天數離 3、離屬火：舊題宋・邵雍《梅花易數》\n- 正面、負面的性格描述與課程分數：課程編寫（由性情與卦象引申，非古籍原文）\n"
  },
  "bagua.qian": {
    "id": "bagua.qian",
    "name": "乾卦",
    "type": "八卦",
    "system": "meihua",
    "keywords": [
      "乾"
    ],
    "source": "《周易・說卦傳》（性情與取象）；舊題宋・邵雍《梅花易數》（先天數、八卦五行）；性格描述為課程編寫",
    "body": "## 意義\n乾☰，三爻由下而上陽陽陽，先天數 1，五行屬金。《說卦傳》說「乾，健也」，取象為天，在家人為父。梅花易數裡，乾當體卦代表自己，當用卦代表所問之事或對方；論生剋只看它的五行（金）。\n\n## 正面\n- 剛健、自強，肯擔當，有領頭的氣勢。\n- 做事有原則，目標明確。\n\n## 負面\n- 剛過了頭就是固執、好強、不肯低頭。\n- 容易把自己的標準套在別人身上。\n\n## 常見組合\n- 乾為體（金）：艮坤土生體，吉（課程分數 +1）。\n- 乾為體（金）：遇乾兌金比和，吉（課程分數 +1）。\n- 乾為體（金）：體剋震巽木，小吉（課程分數 +1）。\n- 乾為體（金）：體生坎水（洩），凶（耗洩）（課程分數 −1）。\n- 乾為體（金）：離火剋體，凶（受制）（課程分數 −1）。\n- 乾為用、互或變：看它的金對體卦五行的生剋，規則同上。\n\n## 出處\n- 性情與取象：《周易・說卦傳》「乾，健也」「乾為天」「乾為首」「乾為馬」，乾在家人中為父\n- 先天數乾 1、乾屬金：舊題宋・邵雍《梅花易數》\n- 正面、負面的性格描述與課程分數：課程編寫（由性情與卦象引申，非古籍原文）\n"
  },
  "bagua.xun": {
    "id": "bagua.xun",
    "name": "巽卦",
    "type": "八卦",
    "system": "meihua",
    "keywords": [
      "巽"
    ],
    "source": "《周易・說卦傳》（性情與取象）；舊題宋・邵雍《梅花易數》（先天數、八卦五行）；性格描述為課程編寫",
    "body": "## 意義\n巽☴，三爻由下而上陰陽陽，先天數 5，五行屬木。《說卦傳》說「巽，入也」，取象為風，在家人為長女。梅花易數裡，巽當體卦代表自己，當用卦代表所問之事或對方；論生剋只看它的五行（木）。\n\n## 正面\n- 靈活、善溝通，能滲透、能協調。\n- 身段柔軟，善於順勢而入。\n\n## 負面\n- 猶豫不決，隨風搖擺。\n- 想得周到卻遲遲不落定。\n\n## 常見組合\n- 巽為體（木）：坎水生體，吉（課程分數 +1）。\n- 巽為體（木）：遇震巽木比和，吉（課程分數 +1）。\n- 巽為體（木）：體剋艮坤土，小吉（課程分數 +1）。\n- 巽為體（木）：體生離火（洩），凶（耗洩）（課程分數 −1）。\n- 巽為體（木）：乾兌金剋體，凶（受制）（課程分數 −1）。\n- 巽為用、互或變：看它的木對體卦五行的生剋，規則同上。\n\n## 出處\n- 性情與取象：《周易・說卦傳》「巽，入也」「巽為木，為風」「巽為股」「巽為雞」，巽在家人中為長女\n- 先天數巽 5、巽屬木：舊題宋・邵雍《梅花易數》\n- 正面、負面的性格描述與課程分數：課程編寫（由性情與卦象引申，非古籍原文）\n"
  },
  "bagua.zhen": {
    "id": "bagua.zhen",
    "name": "震卦",
    "type": "八卦",
    "system": "meihua",
    "keywords": [
      "震"
    ],
    "source": "《周易・說卦傳》（性情與取象）；舊題宋・邵雍《梅花易數》（先天數、八卦五行）；性格描述為課程編寫",
    "body": "## 意義\n震☳，三爻由下而上陽陰陰，先天數 4，五行屬木。《說卦傳》說「震，動也」，取象為雷，在家人為長男。梅花易數裡，震當體卦代表自己，當用卦代表所問之事或對方；論生剋只看它的五行（木）。\n\n## 正面\n- 行動力強，敢開創、敢先發。\n- 反應快，遇事能振作。\n\n## 負面\n- 躁進，容易虎頭蛇尾。\n- 一驚一乍，情緒起伏大。\n\n## 常見組合\n- 震為體（木）：坎水生體，吉（課程分數 +1）。\n- 震為體（木）：遇震巽木比和，吉（課程分數 +1）。\n- 震為體（木）：體剋艮坤土，小吉（課程分數 +1）。\n- 震為體（木）：體生離火（洩），凶（耗洩）（課程分數 −1）。\n- 震為體（木）：乾兌金剋體，凶（受制）（課程分數 −1）。\n- 震為用、互或變：看它的木對體卦五行的生剋，規則同上。\n\n## 出處\n- 性情與取象：《周易・說卦傳》「震，動也」「震為雷」「震為足」「震為龍」，震在家人中為長男\n- 先天數震 4、震屬木：舊題宋・邵雍《梅花易數》\n- 正面、負面的性格描述與課程分數：課程編寫（由性情與卦象引申，非古籍原文）\n"
  },
  "guafa.biangua": {
    "id": "guafa.biangua",
    "name": "變卦",
    "type": "卦法",
    "system": "meihua",
    "keywords": [
      "變卦"
    ],
    "source": "舊題宋・邵雍《梅花易數》（課程整理，非原文引用）",
    "body": "## 意義\n動爻陰陽互換（陽變陰、陰變陽）得到變卦。體卦不變，看用卦變出來的那一卦對體卦的生剋。梅花易數以變卦看事情的結局。\n\n## 常見組合\n- 變卦生體或比和：結局好轉；變卦剋體：結局受制。\n- 課程的六段解讀：財運看變卦對體卦的生剋。\n\n## 出處\n- 以變卦看結局：舊題宋・邵雍《梅花易數》\n- 六段對應為課程編寫\n"
  },
  "guafa.hugua": {
    "id": "guafa.hugua",
    "name": "互卦",
    "type": "卦法",
    "system": "meihua",
    "keywords": [
      "互卦"
    ],
    "source": "舊題宋・邵雍《梅花易數》（課程整理，非原文引用）",
    "body": "## 意義\n本卦去掉初爻與上爻，二、三、四爻組成下互卦，三、四、五爻組成上互卦。梅花易數以互卦看事情發展的中段與過程。\n\n## 常見組合\n- 互卦只看二到五爻共四個爻，所以六十四卦的互卦只有十六種。\n- 乾為天、坤為地的互卦就是自己；水火既濟與火水未濟互為對方的互卦。\n- 課程的六段解讀：事業看互卦上下兩卦對體卦的生剋合計。\n\n## 出處\n- 以互卦看中間過程：舊題宋・邵雍《梅花易數》\n- 取法（二三四、三四五爻）為易學通例；十六種的推論與六段對應為課程整理\n"
  },
  "guafa.tiyong": {
    "id": "guafa.tiyong",
    "name": "體用",
    "type": "卦法",
    "system": "meihua",
    "keywords": [
      "體卦",
      "用卦"
    ],
    "source": "舊題宋・邵雍《梅花易數》（課程整理，非原文引用）",
    "body": "## 意義\n梅花易數以動爻所在的卦為用、不動的卦為體。體是自己，用是所問之事、對方或環境。論吉凶以體用的五行生剋為主，互卦、變卦為輔。\n\n## 常見組合\n- 動爻在初、二、三爻：下卦是用卦，上卦是體卦。\n- 動爻在四、五、上爻：上卦是用卦，下卦是體卦。\n- 課程的六段解讀：總論看本卦體用（為主）加互卦、變卦；感情看本卦體用。\n\n## 出處\n- 體用之說與以生剋論吉凶：舊題宋・邵雍《梅花易數》\n- 六段對應與分數：課程編寫\n"
  },
  "tiyong.bihe": {
    "id": "tiyong.bihe",
    "name": "比和",
    "type": "體用生剋",
    "system": "meihua",
    "keywords": [
      "比和"
    ],
    "source": "舊題宋・邵雍《梅花易數》論體用生剋（課程整理，非原文引用）；判語沿用主專案；課程分數為課程編寫",
    "body": "## 意義\n體卦與用卦（或互卦、變卦、流年地支）五行相同，叫比和，同氣相求。梅花易數以比和為吉；課程規則 +1。\n\n## 正面\n- 同類相助，事情順手，和對方步調相近。\n\n## 負面\n- 只是彼此不相妨，未必有外來的推力（課程整理）。\n\n## 常見組合\n- 乾兌同屬金、震巽同屬木、坤艮同屬土：不同的卦也可能比和。\n- 本卦比和、變卦又比和：始終平順。\n\n## 出處\n- 體用生剋分吉凶：舊題宋・邵雍《梅花易數》（課程整理，非原文引用）\n- 判語（吉、小吉、凶（耗洩）、凶（受制））：沿用主專案 fortune/engines/iching\n- 課程分數（+1／−1）與正面、負面描述：課程編寫\n"
  },
  "tiyong.keti": {
    "id": "tiyong.keti",
    "name": "剋體",
    "type": "體用生剋",
    "system": "meihua",
    "keywords": [
      "剋體"
    ],
    "source": "舊題宋・邵雍《梅花易數》論體用生剋（課程整理，非原文引用）；判語沿用主專案；課程分數為課程編寫",
    "body": "## 意義\n用卦（或互卦、變卦、流年地支）的五行剋體卦，本卦叫「用剋體」，彼來剋我。梅花易數以用剋體為凶；主專案判語「凶（受制）」，課程規則 −1。\n\n## 正面\n- 壓力也是鍛鍊，逼出應變能力（課程整理）。\n\n## 負面\n- 受外力牽制、阻礙多，事情不由自己。\n\n## 常見組合\n- 本卦用剋體、變卦生體：起初受制，結局轉好。\n\n## 出處\n- 體用生剋分吉凶：舊題宋・邵雍《梅花易數》（課程整理，非原文引用）\n- 判語（吉、小吉、凶（耗洩）、凶（受制））：沿用主專案 fortune/engines/iching\n- 課程分數（+1／−1）與正面、負面描述：課程編寫\n"
  },
  "tiyong.shengti": {
    "id": "tiyong.shengti",
    "name": "生體",
    "type": "體用生剋",
    "system": "meihua",
    "keywords": [
      "生體"
    ],
    "source": "舊題宋・邵雍《梅花易數》論體用生剋（課程整理，非原文引用）；判語沿用主專案；課程分數為課程編寫",
    "body": "## 意義\n用卦（或互卦、變卦、流年地支）的五行生體卦，本卦叫「用生體」，外來生我。梅花易數以生體為吉，有進益；課程規則 +1。\n\n## 正面\n- 得助、有人幫，資源自己進來。\n\n## 負面\n- 得來容易，也可能少了自己的主動（課程整理）。\n\n## 常見組合\n- 本卦用生體、變卦又生體：從頭到尾得助。\n- 本卦用生體、互卦剋體：過程有阻，結局仍看變卦。\n\n## 出處\n- 體用生剋分吉凶：舊題宋・邵雍《梅花易數》（課程整理，非原文引用）\n- 判語（吉、小吉、凶（耗洩）、凶（受制））：沿用主專案 fortune/engines/iching\n- 課程分數（+1／−1）與正面、負面描述：課程編寫\n"
  },
  "tiyong.tike": {
    "id": "tiyong.tike",
    "name": "體剋",
    "type": "體用生剋",
    "system": "meihua",
    "keywords": [
      "體剋"
    ],
    "source": "舊題宋・邵雍《梅花易數》論體用生剋（課程整理，非原文引用）；判語沿用主專案；課程分數為課程編寫",
    "body": "## 意義\n體卦的五行剋用卦（或互卦、變卦、流年地支），本卦叫「體剋用」，我能制彼。梅花易數以體剋用為吉；主專案判語「小吉」，課程規則仍算 +1。\n\n## 正面\n- 自己掌握主導權，事情可成。\n\n## 負面\n- 要出力去制，成事較費力（課程整理）。\n\n## 常見組合\n- 本卦體剋用、變卦剋體：起初能掌握，後來反受牽制。\n\n## 出處\n- 體用生剋分吉凶：舊題宋・邵雍《梅花易數》（課程整理，非原文引用）\n- 判語（吉、小吉、凶（耗洩）、凶（受制））：沿用主專案 fortune/engines/iching\n- 課程分數（+1／−1）與正面、負面描述：課程編寫\n"
  },
  "tiyong.tisheng": {
    "id": "tiyong.tisheng",
    "name": "體生",
    "type": "體用生剋",
    "system": "meihua",
    "keywords": [
      "體生"
    ],
    "source": "舊題宋・邵雍《梅花易數》論體用生剋（課程整理，非原文引用）；判語沿用主專案；課程分數為課程編寫",
    "body": "## 意義\n體卦的五行生用卦（或互卦、變卦、流年地支），本卦叫「體生用」，我洩於彼。梅花易數以體生用為凶，主耗損；主專案判語「凶（耗洩）」，課程規則 −1。\n\n## 正面\n- 付出、照顧別人，願意給（描述面，課程整理）。\n\n## 負面\n- 耗損、付出多回收少，精力或資源外流。\n\n## 常見組合\n- 本卦體生用、互卦生體：雖有耗損，過程中有補充。\n\n## 出處\n- 體用生剋分吉凶：舊題宋・邵雍《梅花易數》（課程整理，非原文引用）\n- 判語（吉、小吉、凶（耗洩）、凶（受制））：沿用主專案 fortune/engines/iching\n- 課程分數（+1／−1）與正面、負面描述：課程編寫\n"
  }
});

// 西洋占星（12-6，小美 1990-06-15 14:30 台北）：ChartData 與離線解讀由 fortune.chart／fortune.reading 實際產生；知識卡只放解讀引用到的。
window.MOCK_DATA.astrology = {
  "system": "astrology",
  "system_zh": "西洋占星",
  "subject": "小美・1990-06-15 14:30・台北",
  "birth": {
    "name": "小美",
    "full_name": null,
    "birth_date": "1990-06-15",
    "birth_time": "14:30:00",
    "gender": "female",
    "place": "台北",
    "longitude": 121.56,
    "latitude": null,
    "tz_offset_hours": 8.0,
    "dst_hours": 0.0,
    "use_true_solar_time": null
  },
  "cast_at": "2026-10-08T10:00:00",
  "facts": [
    {
      "id": "astro.moment",
      "group": "基本",
      "label": "出生時刻（世界時）",
      "value": "1990-06-15 06:30 UT",
      "note": "手錶 1990-06-15 14:30、時區 UTC+8；出生地 台北，緯度 25.04°、經度 121.56°（緯度依出生地「台北」查表）",
      "how": "世界時 UT＝手錶時間－時區。台灣日光節約時間那幾年（例如 1975 年 4/1–9/30）時區是 UTC+9，查出生地時自動帶入；忘了扣回會差一小時，上升差 15° 左右。沒有時辰以當地正午計。",
      "alternatives": []
    },
    {
      "id": "astro.planet.sun",
      "group": "行星",
      "label": "太陽",
      "value": "雙子座 23°54′・第九宮",
      "note": "黃經 83.91°＝雙子座起點 60°＋23.91°；每日 +0.96°；介於芒種（75°）與夏至（90°）之間",
      "how": "太陽視黃經直接呼叫 4-3 算節氣的同一個函式 sun_longitude（fortune/calendar/solar_terms.py）：ephem 算太陽此刻的視赤經赤緯（含光行差、章動），換成當日黃道座標。黃經每 30° 一個星座（0° 牡羊、30° 金牛……），每 15° 一個節氣，所以星座的起點正好是中氣（春分 0°、夏至 90°、秋分 180°、冬至 270°），寒露 195° 是天秤座 15°。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "雙子座 23°54′・第八宮"
        }
      ]
    },
    {
      "id": "astro.planet.moon",
      "group": "行星",
      "label": "月亮",
      "value": "雙魚座 12°18′・第六宮",
      "note": "黃經 342.31°＝雙魚座起點 330°＋12.31°；每日 +13.28°",
      "how": "和太陽同一個寫法：ephem 算這顆行星此刻的地心視位置，換成當日黃道座標的黃經；黃經 ÷ 30 的整數部分決定星座。每日速度＝前後各半天的黃經相減，負數就是逆行（從地球看起來往回走）。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "雙魚座 12°18′・第五宮"
        }
      ]
    },
    {
      "id": "astro.planet.mercury",
      "group": "行星",
      "label": "水星",
      "value": "雙子座 5°17′・第九宮",
      "note": "黃經 65.30°＝雙子座起點 60°＋5.30°；每日 +1.71°",
      "how": "和太陽同一個寫法：ephem 算這顆行星此刻的地心視位置，換成當日黃道座標的黃經；黃經 ÷ 30 的整數部分決定星座。每日速度＝前後各半天的黃經相減，負數就是逆行（從地球看起來往回走）。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "雙子座 5°17′・第八宮"
        }
      ]
    },
    {
      "id": "astro.planet.venus",
      "group": "行星",
      "label": "金星",
      "value": "金牛座 18°30′・第八宮",
      "note": "黃經 48.51°＝金牛座起點 30°＋18.51°；每日 +1.18°",
      "how": "和太陽同一個寫法：ephem 算這顆行星此刻的地心視位置，換成當日黃道座標的黃經；黃經 ÷ 30 的整數部分決定星座。每日速度＝前後各半天的黃經相減，負數就是逆行（從地球看起來往回走）。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "金牛座 18°30′・第七宮"
        }
      ]
    },
    {
      "id": "astro.planet.mars",
      "group": "行星",
      "label": "火星",
      "value": "牡羊座 10°52′・第七宮",
      "note": "黃經 10.88°＝牡羊座起點 0°＋10.88°；每日 +0.72°",
      "how": "和太陽同一個寫法：ephem 算這顆行星此刻的地心視位置，換成當日黃道座標的黃經；黃經 ÷ 30 的整數部分決定星座。每日速度＝前後各半天的黃經相減，負數就是逆行（從地球看起來往回走）。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "牡羊座 10°52′・第六宮"
        }
      ]
    },
    {
      "id": "astro.planet.jupiter",
      "group": "行星",
      "label": "木星",
      "value": "巨蟹座 15°50′・第十宮",
      "note": "黃經 105.84°＝巨蟹座起點 90°＋15.84°；每日 +0.22°",
      "how": "和太陽同一個寫法：ephem 算這顆行星此刻的地心視位置，換成當日黃道座標的黃經；黃經 ÷ 30 的整數部分決定星座。每日速度＝前後各半天的黃經相減，負數就是逆行（從地球看起來往回走）。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "巨蟹座 15°50′・第九宮"
        }
      ]
    },
    {
      "id": "astro.planet.saturn",
      "group": "行星",
      "label": "土星",
      "value": "摩羯座 24°02′・第四宮・逆行",
      "note": "黃經 294.05°＝摩羯座起點 270°＋24.05°；每日 -0.06°（負值＝逆行）",
      "how": "和太陽同一個寫法：ephem 算這顆行星此刻的地心視位置，換成當日黃道座標的黃經；黃經 ÷ 30 的整數部分決定星座。每日速度＝前後各半天的黃經相減，負數就是逆行（從地球看起來往回走）。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "摩羯座 24°02′・第三宮・逆行"
        }
      ]
    },
    {
      "id": "astro.planet.uranus",
      "group": "行星",
      "label": "天王星",
      "value": "摩羯座 8°10′・第四宮・逆行",
      "note": "黃經 278.17°＝摩羯座起點 270°＋8.17°；每日 -0.04°（負值＝逆行）",
      "how": "和太陽同一個寫法：ephem 算這顆行星此刻的地心視位置，換成當日黃道座標的黃經；黃經 ÷ 30 的整數部分決定星座。每日速度＝前後各半天的黃經相減，負數就是逆行（從地球看起來往回走）。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "摩羯座 8°10′・第三宮・逆行"
        }
      ]
    },
    {
      "id": "astro.planet.neptune",
      "group": "行星",
      "label": "海王星",
      "value": "摩羯座 13°43′・第四宮・逆行",
      "note": "黃經 283.72°＝摩羯座起點 270°＋13.72°；每日 -0.02°（負值＝逆行）",
      "how": "和太陽同一個寫法：ephem 算這顆行星此刻的地心視位置，換成當日黃道座標的黃經；黃經 ÷ 30 的整數部分決定星座。每日速度＝前後各半天的黃經相減，負數就是逆行（從地球看起來往回走）。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "摩羯座 13°43′・第三宮・逆行"
        }
      ]
    },
    {
      "id": "astro.planet.pluto",
      "group": "行星",
      "label": "冥王星",
      "value": "天蠍座 15°24′・第二宮・逆行",
      "note": "黃經 225.41°＝天蠍座起點 210°＋15.41°；每日 -0.02°（負值＝逆行）",
      "how": "和太陽同一個寫法：ephem 算這顆行星此刻的地心視位置，換成當日黃道座標的黃經；黃經 ÷ 30 的整數部分決定星座。每日速度＝前後各半天的黃經相減，負數就是逆行（從地球看起來往回走）。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "天蠍座 15°24′・第一宮・逆行"
        }
      ]
    },
    {
      "id": "astro.angle.asc",
      "group": "四軸",
      "label": "上升（ASC）",
      "value": "天秤座 29°06′",
      "note": "黃經 209.11°；地方恆星時 RAMC 122.35°、黃赤交角 23.44°、緯度 25.04°；上升 129 分鐘前才進天秤座、再 4 分鐘換到天蠍座",
      "how": "上升＝出生那一刻東方地平線與黃道的交點。先用 ephem 算出生地的地方恆星時 RAMC（看經度），再代公式 λ = atan2(cos RAMC, −(sin RAMC·cos ε + tan φ·sin ε))，ε 是黃赤交角、φ 是緯度，取東邊那一支。上升大約每 4 分鐘走 1°、兩小時換一個星座，出生時間差幾分鐘就可能換上升星座。",
      "alternatives": []
    },
    {
      "id": "astro.angle.mc",
      "group": "四軸",
      "label": "天頂（MC）",
      "value": "獅子座 0°09′",
      "note": "黃經 120.16°；RAMC 122.35°、黃赤交角 23.44°",
      "how": "天頂＝子午線與黃道的交點（正南方最高處）：λ = atan2(sin RAMC, cos RAMC·cos ε)。",
      "alternatives": []
    },
    {
      "id": "astro.chart_ruler",
      "group": "四軸",
      "label": "命主星（上升守護星）",
      "value": "金星（金牛座 18°30′・第八宮）",
      "note": "上升天秤座，古典守護星是金星",
      "how": "古典守護星（Ptolemy 的廟宮表）：牡羊、天蠍→火星；金牛、天秤→金星；雙子、處女→水星；巨蟹→月亮；獅子→太陽；射手、雙魚→木星；摩羯、水瓶→土星。現代占星把天蠍、水瓶、雙魚改給冥王星、天王星、海王星，課程採古典（同主專案）。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "金星（金牛座 18°30′・第七宮）"
        }
      ]
    },
    {
      "id": "astro.house_system",
      "group": "宮位",
      "label": "宮制",
      "value": "整宮制（Whole Sign）",
      "note": "本盤依流派設定 astrology.house_system；另一派見盤面「派」標記",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "Placidus 不等宮制"
        }
      ]
    },
    {
      "id": "astro.house.1",
      "group": "宮位",
      "label": "第一宮（自我）",
      "value": "天秤座・空宮",
      "note": "天秤座的守護星金星在第八宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 天秤座 29°06′・冥王星"
        }
      ]
    },
    {
      "id": "astro.house.2",
      "group": "宮位",
      "label": "第二宮（財帛）",
      "value": "天蠍座・冥王星",
      "note": "天蠍座的守護星火星在第七宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 天蠍座 28°09′・空宮"
        }
      ]
    },
    {
      "id": "astro.house.3",
      "group": "宮位",
      "label": "第三宮（溝通）",
      "value": "射手座・空宮",
      "note": "射手座的守護星木星在第十宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 射手座 28°34′・土星、天王星、海王星"
        }
      ]
    },
    {
      "id": "astro.house.4",
      "group": "宮位",
      "label": "第四宮（家庭）",
      "value": "摩羯座・土星、天王星、海王星",
      "note": "摩羯座的守護星土星在第四宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 水瓶座 0°09′・空宮"
        }
      ]
    },
    {
      "id": "astro.house.5",
      "group": "宮位",
      "label": "第五宮（戀愛與創作）",
      "value": "水瓶座・空宮",
      "note": "水瓶座的守護星土星在第四宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 雙魚座 2°02′・月亮"
        }
      ]
    },
    {
      "id": "astro.house.6",
      "group": "宮位",
      "label": "第六宮（日常工作）",
      "value": "雙魚座・月亮",
      "note": "雙魚座的守護星木星在第十宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 牡羊座 2°15′・火星"
        }
      ]
    },
    {
      "id": "astro.house.7",
      "group": "宮位",
      "label": "第七宮（伴侶）",
      "value": "牡羊座・火星",
      "note": "牡羊座的守護星火星在第七宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 牡羊座 29°06′・金星"
        }
      ]
    },
    {
      "id": "astro.house.8",
      "group": "宮位",
      "label": "第八宮（共同資源）",
      "value": "金牛座・金星",
      "note": "金牛座的守護星金星在第八宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 金牛座 28°09′・太陽、水星"
        }
      ]
    },
    {
      "id": "astro.house.9",
      "group": "宮位",
      "label": "第九宮（遠行與信念）",
      "value": "雙子座・太陽、水星",
      "note": "雙子座的守護星水星在第九宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 雙子座 28°34′・木星"
        }
      ]
    },
    {
      "id": "astro.house.10",
      "group": "宮位",
      "label": "第十宮（事業）",
      "value": "巨蟹座・木星",
      "note": "巨蟹座的守護星月亮在第六宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 獅子座 0°09′・空宮"
        }
      ]
    },
    {
      "id": "astro.house.11",
      "group": "宮位",
      "label": "第十一宮（朋友與願望）",
      "value": "獅子座・空宮",
      "note": "獅子座的守護星太陽在第九宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 處女座 2°02′・空宮"
        }
      ]
    },
    {
      "id": "astro.house.12",
      "group": "宮位",
      "label": "第十二宮（內在與隱退）",
      "value": "處女座・空宮",
      "note": "處女座的守護星水星在第九宮",
      "how": "整宮制：上升所在的整個星座算第一宮，下一個星座第二宮，依序排滿十二宮；行星在哪個星座就在哪一宮。最古老的分宮法，也是主專案的預設。",
      "alternatives": [
        {
          "switch": "astrology.house_system",
          "option": "placidus",
          "label": "Placidus（依時間三等分宮頭）",
          "value": "宮頭 天秤座 2°15′・空宮"
        }
      ]
    },
    {
      "id": "astro.aspect.moon_jupiter",
      "group": "相位",
      "label": "月亮－木星",
      "value": "三分相（120°）",
      "note": "月亮 342.31°、木星 105.84°，相距 123.53°，離 120° 差 3.53°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.moon_uranus",
      "group": "相位",
      "label": "月亮－天王星",
      "value": "六分相（60°）",
      "note": "月亮 342.31°、天王星 278.17°，相距 64.13°，離 60° 差 4.13°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.moon_neptune",
      "group": "相位",
      "label": "月亮－海王星",
      "value": "六分相（60°）",
      "note": "月亮 342.31°、海王星 283.72°，相距 58.58°，離 60° 差 1.42°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.moon_pluto",
      "group": "相位",
      "label": "月亮－冥王星",
      "value": "三分相（120°）",
      "note": "月亮 342.31°、冥王星 225.41°，相距 116.90°，離 120° 差 3.10°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.mercury_mars",
      "group": "相位",
      "label": "水星－火星",
      "value": "六分相（60°）",
      "note": "水星 65.30°、火星 10.88°，相距 54.42°，離 60° 差 5.58°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.venus_jupiter",
      "group": "相位",
      "label": "金星－木星",
      "value": "六分相（60°）",
      "note": "金星 48.51°、木星 105.84°，相距 57.33°，離 60° 差 2.67°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.venus_saturn",
      "group": "相位",
      "label": "金星－土星",
      "value": "三分相（120°）",
      "note": "金星 48.51°、土星 294.05°，相距 114.46°，離 120° 差 5.54°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.venus_neptune",
      "group": "相位",
      "label": "金星－海王星",
      "value": "三分相（120°）",
      "note": "金星 48.51°、海王星 283.72°，相距 124.79°，離 120° 差 4.79°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.venus_pluto",
      "group": "相位",
      "label": "金星－冥王星",
      "value": "對分相（180°）",
      "note": "金星 48.51°、冥王星 225.41°，相距 176.90°，離 180° 差 3.10°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.mars_jupiter",
      "group": "相位",
      "label": "火星－木星",
      "value": "四分相（90°）",
      "note": "火星 10.88°、木星 105.84°，相距 94.96°，離 90° 差 4.96°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.mars_uranus",
      "group": "相位",
      "label": "火星－天王星",
      "value": "四分相（90°）",
      "note": "火星 10.88°、天王星 278.17°，相距 92.70°，離 90° 差 2.70°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.mars_neptune",
      "group": "相位",
      "label": "火星－海王星",
      "value": "四分相（90°）",
      "note": "火星 10.88°、海王星 283.72°，相距 87.15°，離 90° 差 2.85°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.jupiter_neptune",
      "group": "相位",
      "label": "木星－海王星",
      "value": "對分相（180°）",
      "note": "木星 105.84°、海王星 283.72°，相距 177.88°，離 180° 差 2.12°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.jupiter_pluto",
      "group": "相位",
      "label": "木星－冥王星",
      "value": "三分相（120°）",
      "note": "木星 105.84°、冥王星 225.41°，相距 119.57°，離 120° 差 0.43°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.uranus_neptune",
      "group": "相位",
      "label": "天王星－海王星",
      "value": "合相（0°）",
      "note": "天王星 278.17°、海王星 283.72°，相距 5.55°，離 0° 差 5.55°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    },
    {
      "id": "astro.aspect.neptune_pluto",
      "group": "相位",
      "label": "海王星－冥王星",
      "value": "六分相（60°）",
      "note": "海王星 283.72°、冥王星 225.41°，相距 58.32°，離 60° 差 1.68°（容許度 6°）",
      "how": "兩顆行星的黃經相減取 0–180° 的夾角，落在 0°、60°、90°、120°、180° 的 ±6° 之內就算相位（容許度照主專案，一律 6°）。三分、六分是和諧相位，四分、對分是緊張相位（Ptolemy 的分法）；合相的吉凶看是哪兩顆星。",
      "alternatives": []
    }
  ],
  "payload": {
    "planets": [
      {
        "key": "sun",
        "name": "太陽",
        "lon": 83.9106,
        "sign": "雙子",
        "sign_index": 2,
        "deg": "23°54′",
        "house": 9,
        "speed": 0.9551,
        "retrograde": false,
        "day_range": null
      },
      {
        "key": "moon",
        "name": "月亮",
        "lon": 342.3052,
        "sign": "雙魚",
        "sign_index": 11,
        "deg": "12°18′",
        "house": 6,
        "speed": 13.2828,
        "retrograde": false,
        "day_range": null
      },
      {
        "key": "mercury",
        "name": "水星",
        "lon": 65.2986,
        "sign": "雙子",
        "sign_index": 2,
        "deg": "5°17′",
        "house": 9,
        "speed": 1.7054,
        "retrograde": false,
        "day_range": null
      },
      {
        "key": "venus",
        "name": "金星",
        "lon": 48.508,
        "sign": "金牛",
        "sign_index": 1,
        "deg": "18°30′",
        "house": 8,
        "speed": 1.1758,
        "retrograde": false,
        "day_range": null
      },
      {
        "key": "mars",
        "name": "火星",
        "lon": 10.8765,
        "sign": "牡羊",
        "sign_index": 0,
        "deg": "10°52′",
        "house": 7,
        "speed": 0.7192,
        "retrograde": false,
        "day_range": null
      },
      {
        "key": "jupiter",
        "name": "木星",
        "lon": 105.8398,
        "sign": "巨蟹",
        "sign_index": 3,
        "deg": "15°50′",
        "house": 10,
        "speed": 0.2165,
        "retrograde": false,
        "day_range": null
      },
      {
        "key": "saturn",
        "name": "土星",
        "lon": 294.0454,
        "sign": "摩羯",
        "sign_index": 9,
        "deg": "24°02′",
        "house": 4,
        "speed": -0.0584,
        "retrograde": true,
        "day_range": null
      },
      {
        "key": "uranus",
        "name": "天王星",
        "lon": 278.1743,
        "sign": "摩羯",
        "sign_index": 9,
        "deg": "8°10′",
        "house": 4,
        "speed": -0.0389,
        "retrograde": true,
        "day_range": null
      },
      {
        "key": "neptune",
        "name": "海王星",
        "lon": 283.723,
        "sign": "摩羯",
        "sign_index": 9,
        "deg": "13°43′",
        "house": 4,
        "speed": -0.025,
        "retrograde": true,
        "day_range": null
      },
      {
        "key": "pluto",
        "name": "冥王星",
        "lon": 225.406,
        "sign": "天蠍",
        "sign_index": 7,
        "deg": "15°24′",
        "house": 2,
        "speed": -0.0203,
        "retrograde": true,
        "day_range": null
      }
    ],
    "angles": {
      "asc": {
        "lon": 209.1077,
        "sign": "天秤",
        "deg": "29°06′",
        "window_min": [
          129.0,
          4.0
        ]
      },
      "mc": {
        "lon": 120.1577,
        "sign": "獅子",
        "deg": "0°09′"
      },
      "ramc": 122.3456,
      "obliquity": 23.4405
    },
    "houses": [
      {
        "num": 1,
        "label": "第一宮",
        "topic": "自我",
        "cusp": 180.0,
        "sign": "天秤",
        "deg": "0°00′",
        "planets": [],
        "ruler": "venus"
      },
      {
        "num": 2,
        "label": "第二宮",
        "topic": "財帛",
        "cusp": 210.0,
        "sign": "天蠍",
        "deg": "0°00′",
        "planets": [
          "pluto"
        ],
        "ruler": "mars"
      },
      {
        "num": 3,
        "label": "第三宮",
        "topic": "溝通",
        "cusp": 240.0,
        "sign": "射手",
        "deg": "0°00′",
        "planets": [],
        "ruler": "jupiter"
      },
      {
        "num": 4,
        "label": "第四宮",
        "topic": "家庭",
        "cusp": 270.0,
        "sign": "摩羯",
        "deg": "0°00′",
        "planets": [
          "saturn",
          "uranus",
          "neptune"
        ],
        "ruler": "saturn"
      },
      {
        "num": 5,
        "label": "第五宮",
        "topic": "戀愛與創作",
        "cusp": 300.0,
        "sign": "水瓶",
        "deg": "0°00′",
        "planets": [],
        "ruler": "saturn"
      },
      {
        "num": 6,
        "label": "第六宮",
        "topic": "日常工作",
        "cusp": 330.0,
        "sign": "雙魚",
        "deg": "0°00′",
        "planets": [
          "moon"
        ],
        "ruler": "jupiter"
      },
      {
        "num": 7,
        "label": "第七宮",
        "topic": "伴侶",
        "cusp": 0.0,
        "sign": "牡羊",
        "deg": "0°00′",
        "planets": [
          "mars"
        ],
        "ruler": "mars"
      },
      {
        "num": 8,
        "label": "第八宮",
        "topic": "共同資源",
        "cusp": 30.0,
        "sign": "金牛",
        "deg": "0°00′",
        "planets": [
          "venus"
        ],
        "ruler": "venus"
      },
      {
        "num": 9,
        "label": "第九宮",
        "topic": "遠行與信念",
        "cusp": 60.0,
        "sign": "雙子",
        "deg": "0°00′",
        "planets": [
          "sun",
          "mercury"
        ],
        "ruler": "mercury"
      },
      {
        "num": 10,
        "label": "第十宮",
        "topic": "事業",
        "cusp": 90.0,
        "sign": "巨蟹",
        "deg": "0°00′",
        "planets": [
          "jupiter"
        ],
        "ruler": "moon"
      },
      {
        "num": 11,
        "label": "第十一宮",
        "topic": "朋友與願望",
        "cusp": 120.0,
        "sign": "獅子",
        "deg": "0°00′",
        "planets": [],
        "ruler": "sun"
      },
      {
        "num": 12,
        "label": "第十二宮",
        "topic": "內在與隱退",
        "cusp": 150.0,
        "sign": "處女",
        "deg": "0°00′",
        "planets": [],
        "ruler": "mercury"
      }
    ],
    "aspects": [
      {
        "id": "moon_jupiter",
        "a": "moon",
        "b": "jupiter",
        "type": "trine",
        "name": "三分相",
        "angle": 120.0,
        "sep": 123.5346,
        "orb": 3.5346
      },
      {
        "id": "moon_uranus",
        "a": "moon",
        "b": "uranus",
        "type": "sextile",
        "name": "六分相",
        "angle": 60.0,
        "sep": 64.1309,
        "orb": 4.1309
      },
      {
        "id": "moon_neptune",
        "a": "moon",
        "b": "neptune",
        "type": "sextile",
        "name": "六分相",
        "angle": 60.0,
        "sep": 58.5822,
        "orb": 1.4178
      },
      {
        "id": "moon_pluto",
        "a": "moon",
        "b": "pluto",
        "type": "trine",
        "name": "三分相",
        "angle": 120.0,
        "sep": 116.8991,
        "orb": 3.1009
      },
      {
        "id": "mercury_mars",
        "a": "mercury",
        "b": "mars",
        "type": "sextile",
        "name": "六分相",
        "angle": 60.0,
        "sep": 54.4221,
        "orb": 5.5779
      },
      {
        "id": "venus_jupiter",
        "a": "venus",
        "b": "jupiter",
        "type": "sextile",
        "name": "六分相",
        "angle": 60.0,
        "sep": 57.3318,
        "orb": 2.6682
      },
      {
        "id": "venus_saturn",
        "a": "venus",
        "b": "saturn",
        "type": "trine",
        "name": "三分相",
        "angle": 120.0,
        "sep": 114.4626,
        "orb": 5.5374
      },
      {
        "id": "venus_neptune",
        "a": "venus",
        "b": "neptune",
        "type": "trine",
        "name": "三分相",
        "angle": 120.0,
        "sep": 124.785,
        "orb": 4.785
      },
      {
        "id": "venus_pluto",
        "a": "venus",
        "b": "pluto",
        "type": "opposition",
        "name": "對分相",
        "angle": 180.0,
        "sep": 176.898,
        "orb": 3.102
      },
      {
        "id": "mars_jupiter",
        "a": "mars",
        "b": "jupiter",
        "type": "square",
        "name": "四分相",
        "angle": 90.0,
        "sep": 94.9633,
        "orb": 4.9633
      },
      {
        "id": "mars_uranus",
        "a": "mars",
        "b": "uranus",
        "type": "square",
        "name": "四分相",
        "angle": 90.0,
        "sep": 92.7022,
        "orb": 2.7022
      },
      {
        "id": "mars_neptune",
        "a": "mars",
        "b": "neptune",
        "type": "square",
        "name": "四分相",
        "angle": 90.0,
        "sep": 87.1534,
        "orb": 2.8466
      },
      {
        "id": "jupiter_neptune",
        "a": "jupiter",
        "b": "neptune",
        "type": "opposition",
        "name": "對分相",
        "angle": 180.0,
        "sep": 177.8832,
        "orb": 2.1168
      },
      {
        "id": "jupiter_pluto",
        "a": "jupiter",
        "b": "pluto",
        "type": "trine",
        "name": "三分相",
        "angle": 120.0,
        "sep": 119.5662,
        "orb": 0.4338
      },
      {
        "id": "uranus_neptune",
        "a": "uranus",
        "b": "neptune",
        "type": "conjunction",
        "name": "合相",
        "angle": 0.0,
        "sep": 5.5487,
        "orb": 5.5487
      },
      {
        "id": "neptune_pluto",
        "a": "neptune",
        "b": "pluto",
        "type": "sextile",
        "name": "六分相",
        "angle": 60.0,
        "sep": 58.317,
        "orb": 1.683
      }
    ],
    "house_system": "whole_sign",
    "house_system_zh": "整宮制（Whole Sign）",
    "chart_ruler": "venus",
    "orb": 6.0,
    "moment": {
      "utc": "1990-06-15T06:30:00+00:00",
      "clock": "1990-06-15T14:30:00+08:00",
      "tz_offset_hours": 8.0,
      "dst_hours": 0.0,
      "latitude": 25.04,
      "longitude": 121.56,
      "geo_note": "緯度依出生地「台北」查表",
      "has_time": true
    },
    "school_dependent": [
      "astro.planet.sun",
      "astro.planet.moon",
      "astro.planet.mercury",
      "astro.planet.venus",
      "astro.planet.mars",
      "astro.planet.jupiter",
      "astro.planet.saturn",
      "astro.planet.uranus",
      "astro.planet.neptune",
      "astro.planet.pluto",
      "astro.chart_ruler",
      "astro.house_system",
      "astro.house.1",
      "astro.house.2",
      "astro.house.3",
      "astro.house.4",
      "astro.house.5",
      "astro.house.6",
      "astro.house.7",
      "astro.house.8",
      "astro.house.9",
      "astro.house.10",
      "astro.house.11",
      "astro.house.12"
    ]
  },
  "warnings": [
    "上升天秤座 29°06′，離星座邊界只差 4 分鐘：出生時間若有誤差，上升可能是天蠍座"
  ],
  "missing": [],
  "school": {
    "name": "default",
    "title": "課程預設",
    "source": "課程編寫，綜合《子平真詮》《滴天髓》《紫微斗數全書》通論與多數排盤軟體的預設",
    "summary": "課程預設：年柱以立春換年、晚子時換日、時辰用真太陽時、命宮生月以節、閏月上半歸本月下半歸次月、四化通行表、宮制用整宮制",
    "settings": {
      "bazi": {
        "year_boundary": "lichun",
        "month_stem_follows": "year_pillar",
        "late_zi": "next_day",
        "true_solar_time": "on",
        "minggong_month": "jie",
        "yangren_yin_stems": "chenwei",
        "xusui_boundary": "lunar_new_year",
        "chenggu_year": "lichun",
        "strength_method": "score_v2"
      },
      "ziwei": {
        "leap_month": "split",
        "sihua_variant": "standard",
        "hour_source": "true_solar",
        "late_zi": "same_day",
        "tianma_basis": "year_branch"
      },
      "xingming": {
        "stroke_basis": "kangxi",
        "numeral_strokes": "value",
        "jiashu": "on"
      },
      "astrology": {
        "house_system": "whole_sign"
      }
    }
  }
};
window.MOCK_DATA.reading_astrology = {
  "system": "astrology",
  "system_zh": "西洋占星",
  "subject": "小美・1990-06-15 14:30・台北",
  "persona": "玄機",
  "sections": [
    {
      "key": "overview",
      "title": "總論",
      "direction": "吉",
      "direction_reason": "命主星金星（上升天秤座的守護星）：金星的相位：六分木星+1、三分土星+1、三分海王星+1、對分冥王星-1（合計 +2，取 +1）；第一宮（天秤座）宮內：空宮 0（規則：宮內金木 +1、火土 −1；相位狀態三分六分 +1、四分對分 −1、合相看對方，加總取正負號）",
      "text": "上升天秤座（29°06′），命主星是金星，金星在金牛座・第八宮。太陽在雙子座・第九宮，月亮在雙魚座・第六宮。整體順勢。這一段的方向來自：命主星金星（上升天秤座的守護星）：金星的相位：六分木星+1、三分土星+1、三分海王星+1、對分冥王星-1（合計 +2，取 +1）；第一宮（天秤座）宮內：空宮 0（規則：宮內金木 +1、火土 −1；相位狀態三分六分 +1、四分對分 −1、合相看對方，加總取正負號）。",
      "evidence": [
        "astro.angle.asc",
        "astro.chart_ruler",
        "astro.planet.venus",
        "astro.house.1",
        "astro.planet.sun",
        "astro.planet.moon"
      ],
      "cards": [
        "sign.libra",
        "planet.venus",
        "house.1"
      ]
    },
    {
      "key": "personality",
      "title": "性格",
      "direction": "平",
      "direction_reason": "性格段為描述（太陽、月亮、上升），不判吉凶",
      "text": "性格看太陽、月亮、上升三個點。太陽在雙子座（風象・變動星座），是意志與人生主軸；月亮在雙魚座（水象・變動星座），是情緒與安全感的來源；上升天秤座（風象・基本星座），是別人對你的第一印象與面對世界的姿態。三個星座各自的特質見知識卡，彼此不同的地方，常是內在需要協調的地方。",
      "evidence": [
        "astro.planet.sun",
        "astro.planet.moon",
        "astro.angle.asc"
      ],
      "cards": [
        "planet.sun",
        "planet.moon",
        "sign.gemini",
        "sign.pisces",
        "sign.libra"
      ]
    },
    {
      "key": "career",
      "title": "事業",
      "direction": "吉",
      "direction_reason": "第十宮（巨蟹座）宮內：木星+1；天頂獅子座的守護星太陽，太陽的相位：無主要相位（合計 +0，取 +0）（規則：宮內金木 +1、火土 −1；相位狀態三分六分 +1、四分對分 −1、合相看對方，加總取正負號）",
      "text": "事業看第十宮與天頂。天頂在獅子座，守護星是太陽，太陽在雙子座・第九宮；第十宮是巨蟹座，宮內有木星。整體順勢；判定規則：第十宮（巨蟹座）宮內：木星+1；天頂獅子座的守護星太陽，太陽的相位：無主要相位（合計 +0，取 +0）（規則：宮內金木 +1、火土 −1；相位狀態三分六分 +1、四分對分 −1、合相看對方，加總取正負號）。",
      "evidence": [
        "astro.angle.mc",
        "astro.house.10",
        "astro.planet.sun"
      ],
      "cards": [
        "house.10",
        "planet.sun",
        "sign.leo",
        "planet.jupiter"
      ]
    },
    {
      "key": "love",
      "title": "感情",
      "direction": "平",
      "direction_reason": "金星的相位：六分木星+1、三分土星+1、三分海王星+1、對分冥王星-1（合計 +2，取 +1）；第七宮（牡羊座）宮內：火星-1（規則：宮內金木 +1、火土 −1；相位狀態三分六分 +1、四分對分 −1、合相看對方，加總取正負號）",
      "text": "感情看金星與第七宮。金星在金牛座・第八宮；金星與木星六分相、金星與土星三分相、金星與海王星三分相、金星與冥王星對分相。第七宮是牡羊座，宮內有火星。平穩中有起伏；判定規則：金星的相位：六分木星+1、三分土星+1、三分海王星+1、對分冥王星-1（合計 +2，取 +1）；第七宮（牡羊座）宮內：火星-1（規則：宮內金木 +1、火土 −1；相位狀態三分六分 +1、四分對分 −1、合相看對方，加總取正負號）。",
      "evidence": [
        "astro.planet.venus",
        "astro.house.7",
        "astro.aspect.venus_jupiter",
        "astro.aspect.venus_saturn",
        "astro.aspect.venus_neptune",
        "astro.aspect.venus_pluto"
      ],
      "cards": [
        "planet.venus",
        "sign.taurus",
        "house.7",
        "aspect.sextile",
        "aspect.trine",
        "aspect.opposition"
      ]
    },
    {
      "key": "wealth",
      "title": "財運",
      "direction": "凶",
      "direction_reason": "第二宮（天蠍座）宮內：冥王星+0；第二宮守護星火星，火星的相位：六分水星+1、四分木星-1、四分天王星-1、四分海王星-1（合計 -2，取 -1）（規則：宮內金木 +1、火土 −1；相位狀態三分六分 +1、四分對分 −1、合相看對方，加總取正負號）",
      "text": "財運看第二宮與它的守護星。第二宮是天蠍座，宮內有冥王星；守護星火星，火星在牡羊座・第七宮；火星與水星六分相、火星與木星四分相、火星與天王星四分相、火星與海王星四分相。阻力較多，宜守不宜攻；判定規則：第二宮（天蠍座）宮內：冥王星+0；第二宮守護星火星，火星的相位：六分水星+1、四分木星-1、四分天王星-1、四分海王星-1（合計 -2，取 -1）（規則：宮內金木 +1、火土 −1；相位狀態三分六分 +1、四分對分 −1、合相看對方，加總取正負號）。",
      "evidence": [
        "astro.house.2",
        "astro.planet.mars",
        "astro.aspect.mercury_mars",
        "astro.aspect.mars_jupiter",
        "astro.aspect.mars_uranus",
        "astro.aspect.mars_neptune"
      ],
      "cards": [
        "house.2",
        "planet.mars",
        "planet.pluto"
      ]
    },
    {
      "key": "year",
      "title": "相位總覽",
      "direction": "吉",
      "direction_reason": "全盤和諧相位（三分、六分）10 組、緊張相位（四分、對分）5 組、合相 1 組；規則：和諧比緊張多 2 組以上為吉、少 2 組以上為凶、其餘為平（本命盤的結構，不是流年）",
      "text": "全盤共有 16 組主要相位：和諧（三分、六分）10 組、緊張（四分、對分）5 組、合相 1 組。最緊密的是木星與冥王星三分相（差 0.43°）、月亮與海王星六分相（差 1.42°）、海王星與冥王星六分相（差 1.68°），容許度越小，影響通常越明顯。整體順勢。這一段看的是本命盤的整體結構，不是流年；行運不在本單元。",
      "evidence": [
        "astro.aspect.jupiter_pluto",
        "astro.aspect.moon_neptune",
        "astro.aspect.neptune_pluto",
        "astro.aspect.jupiter_neptune",
        "astro.aspect.venus_jupiter",
        "astro.aspect.mars_uranus"
      ],
      "cards": [
        "aspect.trine",
        "aspect.sextile",
        "aspect.opposition",
        "aspect.square",
        "aspect.conjunction"
      ]
    }
  ],
  "disclaimer": "本報告由 AI 依據命盤事實與課程編寫的知識卡自動整理，內容屬於傳統命理的通論與傾向描述，僅供參考與自我探索之用。\n命理不能取代醫療、法律、財務等專業意見，相關問題請諮詢合格的專業人員。\n任何人生決定都應由你自己綜合實際情況後做出，本報告不構成任何形式的建議或承諾。\n若你正處於情緒低潮，請聯繫安心專線 1925 或生命線 1995。",
  "checks": {
    "passed": true,
    "chart_check": {
      "ok": true,
      "issues": [],
      "label": "盤面核對"
    },
    "citation_check": {
      "ok": true,
      "issues": [],
      "label": "引用核對"
    },
    "boundary_check": {
      "ok": true,
      "issues": [],
      "label": "越界檢查"
    },
    "summary": "3/3 通過（一致性另以 /api/consistency 檢查）"
  },
  "cost_usd": 0.0,
  "backend": "mock",
  "model": "",
  "byok": false,
  "usage": {
    "input_tokens": 0,
    "output_tokens": 0,
    "cache_read_tokens": 0
  },
  "warnings": [
    "上升天秤座 29°06′，離星座邊界只差 4 分鐘：出生時間若有誤差，上升可能是天蠍座"
  ]
};
Object.assign(window.MOCK_DATA.cards, {
  "sign.libra": {
    "id": "sign.libra",
    "name": "天秤座",
    "type": "星座",
    "system": "astrology",
    "keywords": [
      "天秤座"
    ],
    "source": "示範知識庫・課程編寫（現代占星通論；守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表）",
    "sections": {
      "意義": "天秤座是黃經 180°–210° 的那一段，風象、基本星座，古典守護星是金星。太陽在秋分那一刻進入天秤座。追求平衡、合作與美感，重視關係中的公平。行星落在這個星座，表示那顆星用這種風格運作；太陽、月亮、上升落在這裡最常被拿來描述性格。",
      "正面": "- 有禮、懂得協調。\n- 審美好，善於合作。",
      "負面": "- 猶豫不決。\n- 為了和諧而委屈自己。",
      "常見組合": "- 「太陽在天秤座」：意志與主軸帶有天秤座的風格。\n- 「上升天秤座」：給人的第一印象偏向天秤座的特質。",
      "出處": "- 課程編寫（現代占星通論；元素與基本、固定、變動的分類為現代通行說法）\n- 守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表\n- 黃經範圍與中氣：太陽到黃經 180° 就是秋分（同 4-3 的節氣算法）"
    },
    "body": "## 意義\n天秤座是黃經 180°–210° 的那一段，風象、基本星座，古典守護星是金星。太陽在秋分那一刻進入天秤座。追求平衡、合作與美感，重視關係中的公平。行星落在這個星座，表示那顆星用這種風格運作；太陽、月亮、上升落在這裡最常被拿來描述性格。\n\n## 正面\n- 有禮、懂得協調。\n- 審美好，善於合作。\n\n## 負面\n- 猶豫不決。\n- 為了和諧而委屈自己。\n\n## 常見組合\n- 「太陽在天秤座」：意志與主軸帶有天秤座的風格。\n- 「上升天秤座」：給人的第一印象偏向天秤座的特質。\n\n## 出處\n- 課程編寫（現代占星通論；元素與基本、固定、變動的分類為現代通行說法）\n- 守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表\n- 黃經範圍與中氣：太陽到黃經 180° 就是秋分（同 4-3 的節氣算法）\n"
  },
  "planet.venus": {
    "id": "planet.venus",
    "name": "金星",
    "type": "行星",
    "system": "astrology",
    "keywords": [
      "金星"
    ],
    "source": "示範知識庫・課程編寫（現代占星通論；吉凶性質參照 Ptolemy《Tetrabiblos》卷一）",
    "sections": {
      "意義": "金星代表喜好、美感、人際與感情，以及享受與價值感。傳統稱「小吉星」。從地球看，金星離太陽不會超過約 47°。感情段落看的就是金星與第七宮。",
      "正面": "- 有親和力，懂得欣賞美好事物。\n- 重視和諧，善於經營關係。",
      "負面": "- 太在意別人的喜好而委屈自己。\n- 貪圖舒適，逃避衝突。",
      "常見組合": "- 「金星與木星和諧相位」：人緣與機會多。\n- 「金星與冥王星對分相」：感情投入深，容易在關係裡拉扯控制與放手。",
      "出處": "- 課程編寫（現代占星通論）\n- Ptolemy《Tetrabiblos》卷一論吉星與凶星：木星、金星（與月亮）為吉，土星、火星為凶，太陽、水星性質隨所會合的星而定；課程規則：金星合相 +1"
    },
    "body": "## 意義\n金星代表喜好、美感、人際與感情，以及享受與價值感。傳統稱「小吉星」。從地球看，金星離太陽不會超過約 47°。感情段落看的就是金星與第七宮。\n\n## 正面\n- 有親和力，懂得欣賞美好事物。\n- 重視和諧，善於經營關係。\n\n## 負面\n- 太在意別人的喜好而委屈自己。\n- 貪圖舒適，逃避衝突。\n\n## 常見組合\n- 「金星與木星和諧相位」：人緣與機會多。\n- 「金星與冥王星對分相」：感情投入深，容易在關係裡拉扯控制與放手。\n\n## 出處\n- 課程編寫（現代占星通論）\n- Ptolemy《Tetrabiblos》卷一論吉星與凶星：木星、金星（與月亮）為吉，土星、火星為凶，太陽、水星性質隨所會合的星而定；課程規則：金星合相 +1\n"
  },
  "house.1": {
    "id": "house.1",
    "name": "第一宮（自我）",
    "type": "宮位",
    "system": "astrology",
    "keywords": [
      "第一宮"
    ],
    "source": "示範知識庫・課程編寫（宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，以現代用語改寫）",
    "sections": {
      "意義": "第一宮管外表、氣質、給人的第一印象，以及面對人生的基本姿態；上升就在這一宮。四個角宮之一。",
      "正面": "- 吉星落入：氣質親和、做事順手。\n- 宮主星（這一宮星座的守護星）狀態好，也加分。",
      "負面": "- 凶星落入：個性鮮明但容易急躁或嚴肅，第一印象有距離感。\n- 宮內沒有行星（空宮）不代表沒有這件事，改看宮主星落在哪一宮、有哪些相位。",
      "常見組合": "- 課程規則：宮內有金星、木星各 +1，火星、土星各 −1，其他行星 0。",
      "出處": "- 課程編寫；宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，並以現代用語改寫\n- 整宮制與 Placidus 分宮會不同，見 fortune/astrology/engine.py"
    },
    "body": "## 意義\n第一宮管外表、氣質、給人的第一印象，以及面對人生的基本姿態；上升就在這一宮。四個角宮之一。\n\n## 正面\n- 吉星落入：氣質親和、做事順手。\n- 宮主星（這一宮星座的守護星）狀態好，也加分。\n\n## 負面\n- 凶星落入：個性鮮明但容易急躁或嚴肅，第一印象有距離感。\n- 宮內沒有行星（空宮）不代表沒有這件事，改看宮主星落在哪一宮、有哪些相位。\n\n## 常見組合\n- 課程規則：宮內有金星、木星各 +1，火星、土星各 −1，其他行星 0。\n\n## 出處\n- 課程編寫；宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，並以現代用語改寫\n- 整宮制與 Placidus 分宮會不同，見 fortune/astrology/engine.py\n"
  },
  "planet.sun": {
    "id": "planet.sun",
    "name": "太陽",
    "type": "行星",
    "system": "astrology",
    "keywords": [
      "太陽"
    ],
    "source": "示範知識庫・課程編寫（現代占星通論；吉凶性質參照 Ptolemy《Tetrabiblos》卷一）",
    "sections": {
      "意義": "太陽是盤上的主軸：意志、自我認同、想活成什麼樣子。一般說「我是雙子座」，指的就是太陽所在的星座。太陽一年走完黃道十二星座，每天約 1°；它進入每個星座的那一刻，正好是一個中氣（春分進牡羊、夏至進巨蟹、秋分進天秤、冬至進摩羯）。",
      "正面": "- 方向感清楚，知道自己要什麼。\n- 願意站出來承擔，帶給別人溫度。",
      "負面": "- 太需要被看見與肯定。\n- 以自我為中心，忽略別人的節奏。",
      "常見組合": "- 「太陽在第十宮」：傳統上重視名聲與事業成就。\n- 「太陽與月亮同元素」：想要的和需要的比較一致。",
      "出處": "- 課程編寫（現代占星通論）\n- Ptolemy《Tetrabiblos》卷一論吉星與凶星：木星、金星（與月亮）為吉，土星、火星為凶，太陽、水星性質隨所會合的星而定\n- 太陽黃經的算法與 4-3 節氣相同（fortune/calendar/solar_terms.py）"
    },
    "body": "## 意義\n太陽是盤上的主軸：意志、自我認同、想活成什麼樣子。一般說「我是雙子座」，指的就是太陽所在的星座。太陽一年走完黃道十二星座，每天約 1°；它進入每個星座的那一刻，正好是一個中氣（春分進牡羊、夏至進巨蟹、秋分進天秤、冬至進摩羯）。\n\n## 正面\n- 方向感清楚，知道自己要什麼。\n- 願意站出來承擔，帶給別人溫度。\n\n## 負面\n- 太需要被看見與肯定。\n- 以自我為中心，忽略別人的節奏。\n\n## 常見組合\n- 「太陽在第十宮」：傳統上重視名聲與事業成就。\n- 「太陽與月亮同元素」：想要的和需要的比較一致。\n\n## 出處\n- 課程編寫（現代占星通論）\n- Ptolemy《Tetrabiblos》卷一論吉星與凶星：木星、金星（與月亮）為吉，土星、火星為凶，太陽、水星性質隨所會合的星而定\n- 太陽黃經的算法與 4-3 節氣相同（fortune/calendar/solar_terms.py）\n"
  },
  "planet.moon": {
    "id": "planet.moon",
    "name": "月亮",
    "type": "行星",
    "system": "astrology",
    "keywords": [
      "月亮"
    ],
    "source": "示範知識庫・課程編寫（現代占星通論；吉凶性質參照 Ptolemy《Tetrabiblos》卷一）",
    "sections": {
      "意義": "月亮代表情緒、安全感、習慣與日常的節奏，也代表照顧人與被照顧的方式。月亮是走得最快的星，一天約 13°、兩天半換一個星座，所以出生時辰差幾個小時，月亮的度數甚至星座就可能不同。",
      "正面": "- 感受敏銳，懂得照顧人。\n- 能從熟悉的節奏裡找到安定。",
      "負面": "- 情緒起伏大，容易被環境影響。\n- 太依賴熟悉的事物，不願改變。",
      "常見組合": "- 「月亮與金星和諧相位」：情感表達柔和，人緣好。\n- 「月亮與土星緊張相位」：情緒較壓抑，需要學習對自己溫柔。",
      "出處": "- 課程編寫（現代占星通論）\n- Ptolemy《Tetrabiblos》卷一論吉星與凶星：木星、金星（與月亮）為吉，土星、火星為凶，太陽、水星性質隨所會合的星而定；課程的吉凶計分只取金木兩吉、火土兩凶，月亮記 0"
    },
    "body": "## 意義\n月亮代表情緒、安全感、習慣與日常的節奏，也代表照顧人與被照顧的方式。月亮是走得最快的星，一天約 13°、兩天半換一個星座，所以出生時辰差幾個小時，月亮的度數甚至星座就可能不同。\n\n## 正面\n- 感受敏銳，懂得照顧人。\n- 能從熟悉的節奏裡找到安定。\n\n## 負面\n- 情緒起伏大，容易被環境影響。\n- 太依賴熟悉的事物，不願改變。\n\n## 常見組合\n- 「月亮與金星和諧相位」：情感表達柔和，人緣好。\n- 「月亮與土星緊張相位」：情緒較壓抑，需要學習對自己溫柔。\n\n## 出處\n- 課程編寫（現代占星通論）\n- Ptolemy《Tetrabiblos》卷一論吉星與凶星：木星、金星（與月亮）為吉，土星、火星為凶，太陽、水星性質隨所會合的星而定；課程的吉凶計分只取金木兩吉、火土兩凶，月亮記 0\n"
  },
  "sign.gemini": {
    "id": "sign.gemini",
    "name": "雙子座",
    "type": "星座",
    "system": "astrology",
    "keywords": [
      "雙子座"
    ],
    "source": "示範知識庫・課程編寫（現代占星通論；守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表）",
    "sections": {
      "意義": "雙子座是黃經 60°–90° 的那一段，風象、變動星座，古典守護星是水星。太陽在小滿那一刻進入雙子座。好奇、靈活、善於溝通，同時關心很多事。行星落在這個星座，表示那顆星用這種風格運作；太陽、月亮、上升落在這裡最常被拿來描述性格。",
      "正面": "- 反應快、學得快。\n- 風趣，擅長交流資訊。",
      "負面": "- 分心、三分鐘熱度。\n- 想法多變，讓人捉摸不定。",
      "常見組合": "- 「太陽在雙子座」：意志與主軸帶有雙子座的風格。\n- 「上升雙子座」：給人的第一印象偏向雙子座的特質。",
      "出處": "- 課程編寫（現代占星通論；元素與基本、固定、變動的分類為現代通行說法）\n- 守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表\n- 黃經範圍與中氣：太陽到黃經 60° 就是小滿（同 4-3 的節氣算法）"
    },
    "body": "## 意義\n雙子座是黃經 60°–90° 的那一段，風象、變動星座，古典守護星是水星。太陽在小滿那一刻進入雙子座。好奇、靈活、善於溝通，同時關心很多事。行星落在這個星座，表示那顆星用這種風格運作；太陽、月亮、上升落在這裡最常被拿來描述性格。\n\n## 正面\n- 反應快、學得快。\n- 風趣，擅長交流資訊。\n\n## 負面\n- 分心、三分鐘熱度。\n- 想法多變，讓人捉摸不定。\n\n## 常見組合\n- 「太陽在雙子座」：意志與主軸帶有雙子座的風格。\n- 「上升雙子座」：給人的第一印象偏向雙子座的特質。\n\n## 出處\n- 課程編寫（現代占星通論；元素與基本、固定、變動的分類為現代通行說法）\n- 守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表\n- 黃經範圍與中氣：太陽到黃經 60° 就是小滿（同 4-3 的節氣算法）\n"
  },
  "sign.pisces": {
    "id": "sign.pisces",
    "name": "雙魚座",
    "type": "星座",
    "system": "astrology",
    "keywords": [
      "雙魚座"
    ],
    "source": "示範知識庫・課程編寫（現代占星通論；守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表）",
    "sections": {
      "意義": "雙魚座是黃經 330°–360° 的那一段，水象、變動星座，古典守護星是木星（現代占星改給海王星，課程採古典）。太陽在雨水那一刻進入雙魚座。同理、想像、包容，感受力強。行星落在這個星座，表示那顆星用這種風格運作；太陽、月亮、上升落在這裡最常被拿來描述性格。",
      "正面": "- 溫柔、有藝術感。\n- 願意體諒與付出。",
      "負面": "- 逃避現實、界線模糊。\n- 容易被情緒淹沒。",
      "常見組合": "- 「太陽在雙魚座」：意志與主軸帶有雙魚座的風格。\n- 「上升雙魚座」：給人的第一印象偏向雙魚座的特質。",
      "出處": "- 課程編寫（現代占星通論；元素與基本、固定、變動的分類為現代通行說法）\n- 守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表\n- 黃經範圍與中氣：太陽到黃經 330° 就是雨水（同 4-3 的節氣算法）"
    },
    "body": "## 意義\n雙魚座是黃經 330°–360° 的那一段，水象、變動星座，古典守護星是木星（現代占星改給海王星，課程採古典）。太陽在雨水那一刻進入雙魚座。同理、想像、包容，感受力強。行星落在這個星座，表示那顆星用這種風格運作；太陽、月亮、上升落在這裡最常被拿來描述性格。\n\n## 正面\n- 溫柔、有藝術感。\n- 願意體諒與付出。\n\n## 負面\n- 逃避現實、界線模糊。\n- 容易被情緒淹沒。\n\n## 常見組合\n- 「太陽在雙魚座」：意志與主軸帶有雙魚座的風格。\n- 「上升雙魚座」：給人的第一印象偏向雙魚座的特質。\n\n## 出處\n- 課程編寫（現代占星通論；元素與基本、固定、變動的分類為現代通行說法）\n- 守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表\n- 黃經範圍與中氣：太陽到黃經 330° 就是雨水（同 4-3 的節氣算法）\n"
  },
  "house.10": {
    "id": "house.10",
    "name": "第十宮（事業）",
    "type": "宮位",
    "system": "astrology",
    "keywords": [
      "第十宮"
    ],
    "source": "示範知識庫・課程編寫（宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，以現代用語改寫）",
    "sections": {
      "意義": "第十宮管事業、名聲、社會地位、上司與公眾形象；天頂多半在這一宮附近。四個角宮之一。事業段落看的就是這一宮與天頂。",
      "正面": "- 吉星落入：傳統上視為事業有發展空間、受上司賞識。\n- 宮主星（這一宮星座的守護星）狀態好，也加分。",
      "負面": "- 凶星落入：事業路上壓力與挑戰多，成果來得慢但扎實。\n- 宮內沒有行星（空宮）不代表沒有這件事，改看宮主星落在哪一宮、有哪些相位。",
      "常見組合": "- 課程規則：宮內有金星、木星各 +1，火星、土星各 −1，其他行星 0。",
      "出處": "- 課程編寫；宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，並以現代用語改寫\n- 整宮制與 Placidus 分宮會不同，見 fortune/astrology/engine.py"
    },
    "body": "## 意義\n第十宮管事業、名聲、社會地位、上司與公眾形象；天頂多半在這一宮附近。四個角宮之一。事業段落看的就是這一宮與天頂。\n\n## 正面\n- 吉星落入：傳統上視為事業有發展空間、受上司賞識。\n- 宮主星（這一宮星座的守護星）狀態好，也加分。\n\n## 負面\n- 凶星落入：事業路上壓力與挑戰多，成果來得慢但扎實。\n- 宮內沒有行星（空宮）不代表沒有這件事，改看宮主星落在哪一宮、有哪些相位。\n\n## 常見組合\n- 課程規則：宮內有金星、木星各 +1，火星、土星各 −1，其他行星 0。\n\n## 出處\n- 課程編寫；宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，並以現代用語改寫\n- 整宮制與 Placidus 分宮會不同，見 fortune/astrology/engine.py\n"
  },
  "sign.leo": {
    "id": "sign.leo",
    "name": "獅子座",
    "type": "星座",
    "system": "astrology",
    "keywords": [
      "獅子座"
    ],
    "source": "示範知識庫・課程編寫（現代占星通論；守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表）",
    "sections": {
      "意義": "獅子座是黃經 120°–150° 的那一段，火象、固定星座，古典守護星是太陽。太陽在大暑那一刻進入獅子座。表現、自信、慷慨，喜歡發光也願意照亮別人。行星落在這個星座，表示那顆星用這種風格運作；太陽、月亮、上升落在這裡最常被拿來描述性格。",
      "正面": "- 大方、有領袖魅力。\n- 熱情，有創造力。",
      "負面": "- 愛面子、需要掌聲。\n- 固執於自己的形象。",
      "常見組合": "- 「太陽在獅子座」：意志與主軸帶有獅子座的風格。\n- 「上升獅子座」：給人的第一印象偏向獅子座的特質。",
      "出處": "- 課程編寫（現代占星通論；元素與基本、固定、變動的分類為現代通行說法）\n- 守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表\n- 黃經範圍與中氣：太陽到黃經 120° 就是大暑（同 4-3 的節氣算法）"
    },
    "body": "## 意義\n獅子座是黃經 120°–150° 的那一段，火象、固定星座，古典守護星是太陽。太陽在大暑那一刻進入獅子座。表現、自信、慷慨，喜歡發光也願意照亮別人。行星落在這個星座，表示那顆星用這種風格運作；太陽、月亮、上升落在這裡最常被拿來描述性格。\n\n## 正面\n- 大方、有領袖魅力。\n- 熱情，有創造力。\n\n## 負面\n- 愛面子、需要掌聲。\n- 固執於自己的形象。\n\n## 常見組合\n- 「太陽在獅子座」：意志與主軸帶有獅子座的風格。\n- 「上升獅子座」：給人的第一印象偏向獅子座的特質。\n\n## 出處\n- 課程編寫（現代占星通論；元素與基本、固定、變動的分類為現代通行說法）\n- 守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表\n- 黃經範圍與中氣：太陽到黃經 120° 就是大暑（同 4-3 的節氣算法）\n"
  },
  "planet.jupiter": {
    "id": "planet.jupiter",
    "name": "木星",
    "type": "行星",
    "system": "astrology",
    "keywords": [
      "木星"
    ],
    "source": "示範知識庫・課程編寫（現代占星通論；吉凶性質參照 Ptolemy《Tetrabiblos》卷一）",
    "sections": {
      "意義": "木星代表擴張、機會、信念、教育與遠方。傳統稱「大吉星」。木星約 12 年繞黃道一圈，每個星座停留約一年。",
      "正面": "- 樂觀、慷慨，容易遇到貴人與機會。\n- 視野寬，喜歡學習與探索。",
      "負面": "- 過度樂觀、承諾太多。\n- 擴張太快、不懂節制。",
      "常見組合": "- 「木星在第十宮」：傳統上視為事業有發展空間、受上司或公眾賞識。\n- 「木星與冥王星三分相」：有把格局做大的能力。",
      "出處": "- 課程編寫（現代占星通論）\n- Ptolemy《Tetrabiblos》卷一論吉星與凶星：木星、金星（與月亮）為吉，土星、火星為凶，太陽、水星性質隨所會合的星而定；課程規則：木星合相 +1、落入宮位 +1"
    },
    "body": "## 意義\n木星代表擴張、機會、信念、教育與遠方。傳統稱「大吉星」。木星約 12 年繞黃道一圈，每個星座停留約一年。\n\n## 正面\n- 樂觀、慷慨，容易遇到貴人與機會。\n- 視野寬，喜歡學習與探索。\n\n## 負面\n- 過度樂觀、承諾太多。\n- 擴張太快、不懂節制。\n\n## 常見組合\n- 「木星在第十宮」：傳統上視為事業有發展空間、受上司或公眾賞識。\n- 「木星與冥王星三分相」：有把格局做大的能力。\n\n## 出處\n- 課程編寫（現代占星通論）\n- Ptolemy《Tetrabiblos》卷一論吉星與凶星：木星、金星（與月亮）為吉，土星、火星為凶，太陽、水星性質隨所會合的星而定；課程規則：木星合相 +1、落入宮位 +1\n"
  },
  "sign.taurus": {
    "id": "sign.taurus",
    "name": "金牛座",
    "type": "星座",
    "system": "astrology",
    "keywords": [
      "金牛座"
    ],
    "source": "示範知識庫・課程編寫（現代占星通論；守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表）",
    "sections": {
      "意義": "金牛座是黃經 30°–60° 的那一段，土象、固定星座，古典守護星是金星。太陽在穀雨那一刻進入金牛座。穩定、務實、重視感官與安全感，步調慢但持久。行星落在這個星座，表示那顆星用這種風格運作；太陽、月亮、上升落在這裡最常被拿來描述性格。",
      "正面": "- 可靠、有耐力。\n- 懂得享受與累積。",
      "負面": "- 固執、不喜歡改變。\n- 太在意物質上的安全。",
      "常見組合": "- 「太陽在金牛座」：意志與主軸帶有金牛座的風格。\n- 「上升金牛座」：給人的第一印象偏向金牛座的特質。",
      "出處": "- 課程編寫（現代占星通論；元素與基本、固定、變動的分類為現代通行說法）\n- 守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表\n- 黃經範圍與中氣：太陽到黃經 30° 就是穀雨（同 4-3 的節氣算法）"
    },
    "body": "## 意義\n金牛座是黃經 30°–60° 的那一段，土象、固定星座，古典守護星是金星。太陽在穀雨那一刻進入金牛座。穩定、務實、重視感官與安全感，步調慢但持久。行星落在這個星座，表示那顆星用這種風格運作；太陽、月亮、上升落在這裡最常被拿來描述性格。\n\n## 正面\n- 可靠、有耐力。\n- 懂得享受與累積。\n\n## 負面\n- 固執、不喜歡改變。\n- 太在意物質上的安全。\n\n## 常見組合\n- 「太陽在金牛座」：意志與主軸帶有金牛座的風格。\n- 「上升金牛座」：給人的第一印象偏向金牛座的特質。\n\n## 出處\n- 課程編寫（現代占星通論；元素與基本、固定、變動的分類為現代通行說法）\n- 守護星依 Ptolemy《Tetrabiblos》卷一的廟宮表\n- 黃經範圍與中氣：太陽到黃經 30° 就是穀雨（同 4-3 的節氣算法）\n"
  },
  "house.7": {
    "id": "house.7",
    "name": "第七宮（伴侶）",
    "type": "宮位",
    "system": "astrology",
    "keywords": [
      "第七宮"
    ],
    "source": "示範知識庫・課程編寫（宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，以現代用語改寫）",
    "sections": {
      "意義": "第七宮管婚姻與長期伴侶、合夥、一對一的關係，也包括公開的對手；下降點所在。四個角宮之一。感情段落看的就是這一宮與金星。",
      "正面": "- 吉星落入：伴侶緣與合作緣好。\n- 宮主星（這一宮星座的守護星）狀態好，也加分。",
      "負面": "- 凶星落入：關係裡火花與摩擦並存，需要學習溝通與讓步。\n- 宮內沒有行星（空宮）不代表沒有這件事，改看宮主星落在哪一宮、有哪些相位。",
      "常見組合": "- 課程規則：宮內有金星、木星各 +1，火星、土星各 −1，其他行星 0。",
      "出處": "- 課程編寫；宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，並以現代用語改寫\n- 整宮制與 Placidus 分宮會不同，見 fortune/astrology/engine.py"
    },
    "body": "## 意義\n第七宮管婚姻與長期伴侶、合夥、一對一的關係，也包括公開的對手；下降點所在。四個角宮之一。感情段落看的就是這一宮與金星。\n\n## 正面\n- 吉星落入：伴侶緣與合作緣好。\n- 宮主星（這一宮星座的守護星）狀態好，也加分。\n\n## 負面\n- 凶星落入：關係裡火花與摩擦並存，需要學習溝通與讓步。\n- 宮內沒有行星（空宮）不代表沒有這件事，改看宮主星落在哪一宮、有哪些相位。\n\n## 常見組合\n- 課程規則：宮內有金星、木星各 +1，火星、土星各 −1，其他行星 0。\n\n## 出處\n- 課程編寫；宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，並以現代用語改寫\n- 整宮制與 Placidus 分宮會不同，見 fortune/astrology/engine.py\n"
  },
  "aspect.sextile": {
    "id": "aspect.sextile",
    "name": "六分相（60°）",
    "type": "相位",
    "system": "astrology",
    "keywords": [
      "六分相"
    ],
    "source": "示範知識庫・課程編寫（和諧與不和諧之分參照 Ptolemy《Tetrabiblos》卷一）",
    "sections": {
      "意義": "兩顆星相隔 60°，彼此支持，是機會型的和諧相位，要主動才會發揮。容許度：離 60° 在 ±6° 以內就算（照主專案）。",
      "正面": "- 合作順利，有機會就能把握。",
      "負面": "- 機會擺在眼前，不主動就錯過。",
      "常見組合": "- 課程規則：和諧相位 +1。",
      "出處": "- Ptolemy《Tetrabiblos》卷一：六分與三分為和諧\n- 容許度 6° 為課程設定（同主專案），各派從 5° 到 10° 都有"
    },
    "body": "## 意義\n兩顆星相隔 60°，彼此支持，是機會型的和諧相位，要主動才會發揮。容許度：離 60° 在 ±6° 以內就算（照主專案）。\n\n## 正面\n- 合作順利，有機會就能把握。\n\n## 負面\n- 機會擺在眼前，不主動就錯過。\n\n## 常見組合\n- 課程規則：和諧相位 +1。\n\n## 出處\n- Ptolemy《Tetrabiblos》卷一：六分與三分為和諧\n- 容許度 6° 為課程設定（同主專案），各派從 5° 到 10° 都有\n"
  },
  "aspect.trine": {
    "id": "aspect.trine",
    "name": "三分相（120°）",
    "type": "相位",
    "system": "astrology",
    "keywords": [
      "三分相"
    ],
    "source": "示範知識庫・課程編寫（和諧與不和諧之分參照 Ptolemy《Tetrabiblos》卷一）",
    "sections": {
      "意義": "兩顆星相隔 120°，通常落在同一個元素，能量流動最順，像天生的才能。容許度：離 120° 在 ±6° 以內就算（照主專案）。",
      "正面": "- 順手、自然，有天賦。",
      "負面": "- 太順了反而不珍惜，缺少挑戰。",
      "常見組合": "- 課程規則：和諧相位 +1。",
      "出處": "- Ptolemy《Tetrabiblos》卷一：六分與三分為和諧\n- 容許度 6° 為課程設定（同主專案），各派從 5° 到 10° 都有"
    },
    "body": "## 意義\n兩顆星相隔 120°，通常落在同一個元素，能量流動最順，像天生的才能。容許度：離 120° 在 ±6° 以內就算（照主專案）。\n\n## 正面\n- 順手、自然，有天賦。\n\n## 負面\n- 太順了反而不珍惜，缺少挑戰。\n\n## 常見組合\n- 課程規則：和諧相位 +1。\n\n## 出處\n- Ptolemy《Tetrabiblos》卷一：六分與三分為和諧\n- 容許度 6° 為課程設定（同主專案），各派從 5° 到 10° 都有\n"
  },
  "aspect.opposition": {
    "id": "aspect.opposition",
    "name": "對分相（180°）",
    "type": "相位",
    "system": "astrology",
    "keywords": [
      "對分相"
    ],
    "source": "示範知識庫・課程編寫（和諧與不和諧之分參照 Ptolemy《Tetrabiblos》卷一）",
    "sections": {
      "意義": "兩顆星相隔 180°，兩端互相拉扯，常在關係中被看見，需要找到平衡點。容許度：離 180° 在 ±6° 以內就算（照主專案）。",
      "正面": "- 看得到另一面，懂得權衡。",
      "負面": "- 兩頭拉扯、反覆擺盪。",
      "常見組合": "- 課程規則：緊張相位 −1。",
      "出處": "- Ptolemy《Tetrabiblos》卷一：四分與對分為不和諧\n- 容許度 6° 為課程設定（同主專案），各派從 5° 到 10° 都有"
    },
    "body": "## 意義\n兩顆星相隔 180°，兩端互相拉扯，常在關係中被看見，需要找到平衡點。容許度：離 180° 在 ±6° 以內就算（照主專案）。\n\n## 正面\n- 看得到另一面，懂得權衡。\n\n## 負面\n- 兩頭拉扯、反覆擺盪。\n\n## 常見組合\n- 課程規則：緊張相位 −1。\n\n## 出處\n- Ptolemy《Tetrabiblos》卷一：四分與對分為不和諧\n- 容許度 6° 為課程設定（同主專案），各派從 5° 到 10° 都有\n"
  },
  "house.2": {
    "id": "house.2",
    "name": "第二宮（財帛）",
    "type": "宮位",
    "system": "astrology",
    "keywords": [
      "第二宮"
    ],
    "source": "示範知識庫・課程編寫（宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，以現代用語改寫）",
    "sections": {
      "意義": "第二宮管自己賺來的錢、物質資源、才能與價值感。",
      "正面": "- 吉星落入：傳統上視為賺錢較順、懂得累積。\n- 宮主星（這一宮星座的守護星）狀態好，也加分。",
      "負面": "- 凶星落入：花錢或收入起伏較大，需要建立規律。\n- 宮內沒有行星（空宮）不代表沒有這件事，改看宮主星落在哪一宮、有哪些相位。",
      "常見組合": "- 課程規則：宮內有金星、木星各 +1，火星、土星各 −1，其他行星 0。",
      "出處": "- 課程編寫；宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，並以現代用語改寫\n- 整宮制與 Placidus 分宮會不同，見 fortune/astrology/engine.py"
    },
    "body": "## 意義\n第二宮管自己賺來的錢、物質資源、才能與價值感。\n\n## 正面\n- 吉星落入：傳統上視為賺錢較順、懂得累積。\n- 宮主星（這一宮星座的守護星）狀態好，也加分。\n\n## 負面\n- 凶星落入：花錢或收入起伏較大，需要建立規律。\n- 宮內沒有行星（空宮）不代表沒有這件事，改看宮主星落在哪一宮、有哪些相位。\n\n## 常見組合\n- 課程規則：宮內有金星、木星各 +1，火星、土星各 −1，其他行星 0。\n\n## 出處\n- 課程編寫；宮位主題參照 William Lilly《Christian Astrology》（1647）卷一，並以現代用語改寫\n- 整宮制與 Placidus 分宮會不同，見 fortune/astrology/engine.py\n"
  },
  "planet.mars": {
    "id": "planet.mars",
    "name": "火星",
    "type": "行星",
    "system": "astrology",
    "keywords": [
      "火星"
    ],
    "source": "示範知識庫・課程編寫（現代占星通論；吉凶性質參照 Ptolemy《Tetrabiblos》卷一）",
    "sections": {
      "意義": "火星代表行動力、競爭、勇氣、慾望與衝突。傳統稱「小凶星」，但它也是把事情做成的推力。火星約兩年繞黃道一圈。",
      "正面": "- 行動果斷，有衝勁。\n- 敢爭取、敢面對挑戰。",
      "負面": "- 急躁、容易起衝突。\n- 衝太快，事後才收拾。",
      "常見組合": "- 「火星在第七宮」：關係裡直來直往，伴侶互動有火花也有摩擦。\n- 「火星與木星四分相」：衝勁大但容易高估自己，需要配速。",
      "出處": "- 課程編寫（現代占星通論）\n- Ptolemy《Tetrabiblos》卷一論吉星與凶星：木星、金星（與月亮）為吉，土星、火星為凶，太陽、水星性質隨所會合的星而定；課程規則：火星合相 −1、落入宮位 −1"
    },
    "body": "## 意義\n火星代表行動力、競爭、勇氣、慾望與衝突。傳統稱「小凶星」，但它也是把事情做成的推力。火星約兩年繞黃道一圈。\n\n## 正面\n- 行動果斷，有衝勁。\n- 敢爭取、敢面對挑戰。\n\n## 負面\n- 急躁、容易起衝突。\n- 衝太快，事後才收拾。\n\n## 常見組合\n- 「火星在第七宮」：關係裡直來直往，伴侶互動有火花也有摩擦。\n- 「火星與木星四分相」：衝勁大但容易高估自己，需要配速。\n\n## 出處\n- 課程編寫（現代占星通論）\n- Ptolemy《Tetrabiblos》卷一論吉星與凶星：木星、金星（與月亮）為吉，土星、火星為凶，太陽、水星性質隨所會合的星而定；課程規則：火星合相 −1、落入宮位 −1\n"
  },
  "planet.pluto": {
    "id": "planet.pluto",
    "name": "冥王星",
    "type": "行星",
    "system": "astrology",
    "keywords": [
      "冥王星"
    ],
    "source": "示範知識庫・課程編寫（現代占星通論；此星古典文獻沒有）",
    "sections": {
      "意義": "冥王星代表深層轉化、權力、執著與放下。1930 年才被發現，2006 年國際天文聯合會改列為矮行星，占星仍照用。約 248 年繞黃道一圈，世代意義大於個人意義。",
      "正面": "- 意志堅定，能從低潮中重建自己。\n- 看得見事情的深層結構。",
      "負面": "- 執著、想掌控。\n- 非黑即白，難以放手。",
      "常見組合": "- 「冥王星在第二宮」：對資源與價值感的課題特別深刻，傳統說法是財務有大起大落後重建的經驗。",
      "出處": "- 課程編寫（現代占星通論；冥王星 1930 年發現，古典文獻沒有）"
    },
    "body": "## 意義\n冥王星代表深層轉化、權力、執著與放下。1930 年才被發現，2006 年國際天文聯合會改列為矮行星，占星仍照用。約 248 年繞黃道一圈，世代意義大於個人意義。\n\n## 正面\n- 意志堅定，能從低潮中重建自己。\n- 看得見事情的深層結構。\n\n## 負面\n- 執著、想掌控。\n- 非黑即白，難以放手。\n\n## 常見組合\n- 「冥王星在第二宮」：對資源與價值感的課題特別深刻，傳統說法是財務有大起大落後重建的經驗。\n\n## 出處\n- 課程編寫（現代占星通論；冥王星 1930 年發現，古典文獻沒有）\n"
  },
  "aspect.square": {
    "id": "aspect.square",
    "name": "四分相（90°）",
    "type": "相位",
    "system": "astrology",
    "keywords": [
      "四分相"
    ],
    "source": "示範知識庫・課程編寫（和諧與不和諧之分參照 Ptolemy《Tetrabiblos》卷一）",
    "sections": {
      "意義": "兩顆星相隔 90°，方向互相卡住，形成內在的張力；壓力也是推動成長的動力。容許度：離 90° 在 ±6° 以內就算（照主專案）。",
      "正面": "- 壓力逼出行動力，能磨出真本事。",
      "負面": "- 容易卡關、衝突或焦慮。",
      "常見組合": "- 課程規則：緊張相位 −1。",
      "出處": "- Ptolemy《Tetrabiblos》卷一：四分與對分為不和諧\n- 容許度 6° 為課程設定（同主專案），各派從 5° 到 10° 都有"
    },
    "body": "## 意義\n兩顆星相隔 90°，方向互相卡住，形成內在的張力；壓力也是推動成長的動力。容許度：離 90° 在 ±6° 以內就算（照主專案）。\n\n## 正面\n- 壓力逼出行動力，能磨出真本事。\n\n## 負面\n- 容易卡關、衝突或焦慮。\n\n## 常見組合\n- 課程規則：緊張相位 −1。\n\n## 出處\n- Ptolemy《Tetrabiblos》卷一：四分與對分為不和諧\n- 容許度 6° 為課程設定（同主專案），各派從 5° 到 10° 都有\n"
  },
  "aspect.conjunction": {
    "id": "aspect.conjunction",
    "name": "合相（0°）",
    "type": "相位",
    "system": "astrology",
    "keywords": [
      "合相"
    ],
    "source": "示範知識庫・課程編寫（和諧與不和諧之分參照 Ptolemy《Tetrabiblos》卷一）",
    "sections": {
      "意義": "兩顆星幾乎在同一個黃經，力量融合、同進同出。性質看是哪兩顆星：和金星、木星合比較順，和火星、土星合比較吃力。容許度：離 0° 在 ±6° 以內就算（照主專案）。",
      "正面": "- 兩股力量互相加強，專注度高。",
      "負面": "- 分不開，優點與缺點一起放大。",
      "常見組合": "- 課程規則：與金星、木星合相 +1，與火星、土星合相 −1，其餘 0。",
      "出處": "- 課程編寫（Ptolemy 的相位只有對分、三分、四分、六分四種，合相是後世與現代通論列入的主要相位）\n- 容許度 6° 為課程設定（同主專案），各派從 5° 到 10° 都有"
    },
    "body": "## 意義\n兩顆星幾乎在同一個黃經，力量融合、同進同出。性質看是哪兩顆星：和金星、木星合比較順，和火星、土星合比較吃力。容許度：離 0° 在 ±6° 以內就算（照主專案）。\n\n## 正面\n- 兩股力量互相加強，專注度高。\n\n## 負面\n- 分不開，優點與缺點一起放大。\n\n## 常見組合\n- 課程規則：與金星、木星合相 +1，與火星、土星合相 −1，其餘 0。\n\n## 出處\n- 課程編寫（Ptolemy 的相位只有對分、三分、四分、六分四種，合相是後世與現代通論列入的主要相位）\n- 容許度 6° 為課程設定（同主專案），各派從 5° 到 10° 都有\n"
  }
});
if (window.MOCK_DATA.schools && window.MOCK_DATA.schools.schema) window.MOCK_DATA.schools.schema.astrology = {
  "house_system": {
    "options": {
      "whole_sign": "整宮制（上升星座整個算第一宮）",
      "placidus": "Placidus（依時間三等分宮頭）"
    },
    "default": "whole_sign"
  }
};
if (typeof window.MOCK_DATA.schoolFor === 'function') window.MOCK_DATA.astrology.school = { ...window.MOCK_DATA.schoolFor({}), settings: { ...window.MOCK_DATA.schoolFor({}).settings, astrology: { house_system: 'whole_sign' } } };

// 小六壬（12-2 加映；小美 1990-06-15 14:30 台北，以出生資料的日期時間起課）：ChartData 與離線解讀由 fortune.chart／fortune.reading 實際產生。
window.MOCK_DATA.xiaoliuren = {
  "system": "xiaoliuren",
  "system_zh": "小六壬",
  "subject": "小美・1990-06-15 14:30・台北",
  "birth": {
    "name": "小美",
    "full_name": null,
    "birth_date": "1990-06-15",
    "birth_time": "14:30:00",
    "gender": "female",
    "place": "台北",
    "longitude": 121.5,
    "tz_offset_hours": 8.0,
    "dst_hours": 0.0,
    "use_true_solar_time": null
  },
  "cast_at": "2026-10-08T10:00:00",
  "facts": [
    {
      "id": "xiaoliuren.moment",
      "group": "起課",
      "label": "起課時刻",
      "value": "1990-06-15 14:30・台北",
      "note": "以輸入的日期時間起課：填生辰就是以生辰起課，問事請填問事當下",
      "how": "小六壬是占事的術數：用哪個時刻起課，就看那一刻。填生辰就是以生辰起課；問事請填問事當下的日期時間。",
      "alternatives": []
    },
    {
      "id": "xiaoliuren.hour",
      "group": "起課",
      "label": "時辰",
      "value": "未時（第 8 位）",
      "note": "真太陽時 14:35（手錶 14:30，修正 +6.0 分）",
      "how": "時辰：23–1 點子、1–3 點丑……21–23 點亥；子算第 1 位、亥算第 12 位。用真太陽時還是手錶時間，跟八字時柱同一個流派開關（bazi.true_solar_time），日光節約時間先扣回。",
      "alternatives": []
    },
    {
      "id": "xiaoliuren.lunar",
      "group": "起課",
      "label": "農曆月日",
      "value": "五月廿三",
      "note": "農曆庚午年（1990）五月廿三",
      "how": "公曆換農曆查農曆表（lunardate，與紫微同一個來源）。小六壬只用農曆月和日，年不入課；閏月按本月數（閏二月當二月）。",
      "alternatives": []
    },
    {
      "id": "xiaoliuren.step.month",
      "group": "起課",
      "label": "月上",
      "value": "小吉",
      "note": "大安起正月順數：正月大安、二月留連、三月速喜、四月赤口、五月小吉",
      "how": "月上：從大安起正月，順著六宮（大安、留連、速喜、赤口、小吉、空亡）數到農曆月；第七位又回到大安，所以只看 (月−1)÷6 的餘數。",
      "alternatives": []
    },
    {
      "id": "xiaoliuren.step.day",
      "group": "起課",
      "label": "日上",
      "value": "速喜",
      "note": "從月上「小吉」起初一，順數到廿三：往後 22 步，22÷6 餘 4，小吉→空亡→大安→留連→速喜",
      "how": "日上：從月上那一宮起初一，順數到農曆日；只看 (日−1)÷6 的餘數。",
      "alternatives": []
    },
    {
      "id": "xiaoliuren.step.hour",
      "group": "起課",
      "label": "時上",
      "value": "赤口",
      "note": "從日上「速喜」起子時順數到未時（第 8 位）：子速喜、丑赤口、寅小吉、卯空亡、辰大安、巳留連、午速喜、未赤口",
      "how": "時上：從日上那一宮起子時，順數到時辰；只看 (時辰序−1)÷6 的餘數。時上那一宮就是這一課。",
      "alternatives": []
    },
    {
      "id": "xiaoliuren.result",
      "group": "課",
      "label": "本課（時上落宮）",
      "value": "赤口（凶）",
      "note": "五行金、方位西、六神白虎；官事凶時：口舌是非，慎言慎行",
      "how": "查六宮表：大安、速喜、小吉為吉，留連、赤口、空亡為凶；五行、方位、六神、斷語在同一張表（fortune/xiaoliuren/engine.py 的 PALACES）。",
      "alternatives": []
    },
    {
      "id": "xiaoliuren.path",
      "group": "課",
      "label": "三宮走勢",
      "value": "小吉→速喜→赤口（吉凶互見）",
      "note": "月上小吉（吉）、日上速喜（吉）、時上赤口（凶）",
      "how": "課程解讀規則（不是起課規則）：月上看起頭、日上看經過、時上看結果；三宮皆吉、三宮皆凶，或吉凶互見。",
      "alternatives": []
    },
    {
      "id": "xiaoliuren.advice",
      "group": "課",
      "label": "宜忌",
      "value": "宜慎言，避開爭執",
      "note": "依時上赤口的斷語「口舌是非，慎言慎行」整理",
      "how": "課程依六宮斷語整理的宜忌，一宮一條，查 PALACES 表的 advice 欄。",
      "alternatives": []
    }
  ],
  "payload": {
    "palaces": [
      {
        "name": "大安",
        "id": "daan",
        "element": "木",
        "direction": "東",
        "luck": "吉",
        "god": "青龍",
        "omen": "身未動時",
        "meaning": "求謀安穩，事事平安",
        "advice": "宜靜守，照原計畫走"
      },
      {
        "name": "留連",
        "id": "liulian",
        "element": "水",
        "direction": "北",
        "luck": "凶",
        "god": "玄武",
        "omen": "卒未歸時",
        "meaning": "事難成，拖延反覆",
        "advice": "宜緩，不宜催逼"
      },
      {
        "name": "速喜",
        "id": "suxi",
        "element": "火",
        "direction": "南",
        "luck": "吉",
        "god": "朱雀",
        "omen": "人即至時",
        "meaning": "喜訊將至，宜速不宜遲",
        "advice": "宜速，把握眼前的時機"
      },
      {
        "name": "赤口",
        "id": "chikou",
        "element": "金",
        "direction": "西",
        "luck": "凶",
        "god": "白虎",
        "omen": "官事凶時",
        "meaning": "口舌是非，慎言慎行",
        "advice": "宜慎言，避開爭執"
      },
      {
        "name": "小吉",
        "id": "xiaoji",
        "element": "木",
        "direction": "東",
        "luck": "吉",
        "god": "六合",
        "omen": "人來喜時",
        "meaning": "小有所成，貴人相助",
        "advice": "宜借助他人，順勢而為"
      },
      {
        "name": "空亡",
        "id": "kongwang",
        "element": "土",
        "direction": "中",
        "luck": "凶",
        "god": "勾陳",
        "omen": "音信稀時",
        "meaning": "落空無果，宜守不宜攻",
        "advice": "宜守不宜攻"
      }
    ],
    "lunar": {
      "year": 1990,
      "year_gz": "庚午",
      "month": 5,
      "day": 23,
      "is_leap": false,
      "text": "五月廿三",
      "note": "",
      "date": "1990-06-15"
    },
    "hour": {
      "branch": "未",
      "index": 8,
      "time": "14:35",
      "source": "真太陽時",
      "correction_min": 6.0
    },
    "steps": [
      {
        "key": "month",
        "label": "月上",
        "unit": "五月",
        "count": 5,
        "from": "大安",
        "palace": "小吉",
        "luck": "吉",
        "index": 4
      },
      {
        "key": "day",
        "label": "日上",
        "unit": "廿三",
        "count": 23,
        "from": "小吉",
        "palace": "速喜",
        "luck": "吉",
        "index": 2
      },
      {
        "key": "hour",
        "label": "時上",
        "unit": "未時",
        "count": 8,
        "from": "速喜",
        "palace": "赤口",
        "luck": "凶",
        "index": 3
      }
    ],
    "result": "赤口",
    "luck": "凶",
    "pattern": "吉凶互見",
    "candidates": null,
    "school_dependent": []
  },
  "warnings": [],
  "missing": [],
  "school": {
    "name": "default",
    "title": "課程預設",
    "source": "課程編寫，綜合《子平真詮》《滴天髓》《紫微斗數全書》通論與多數排盤軟體的預設",
    "summary": "課程預設：年柱以立春換年、晚子時換日、時辰用真太陽時、命宮生月以節、閏月上半歸本月下半歸次月、四化通行表、小六壬晚子時農曆日不換",
    "settings": {
      "bazi": {
        "year_boundary": "lichun",
        "month_stem_follows": "year_pillar",
        "late_zi": "next_day",
        "true_solar_time": "on",
        "minggong_month": "jie",
        "yangren_yin_stems": "chenwei",
        "xusui_boundary": "lunar_new_year",
        "chenggu_year": "lichun",
        "strength_method": "score_v2"
      },
      "ziwei": {
        "leap_month": "split",
        "sihua_variant": "standard",
        "hour_source": "true_solar",
        "late_zi": "same_day",
        "tianma_basis": "year_branch"
      },
      "xingming": {
        "stroke_basis": "kangxi",
        "numeral_strokes": "value",
        "jiashu": "on"
      },
      "xiaoliuren": {
        "late_zi": "same_day"
      }
    }
  }
};
window.MOCK_DATA.reading_xiaoliuren = {
  "system": "xiaoliuren",
  "system_zh": "小六壬",
  "subject": "小美・1990-06-15 14:30・台北",
  "persona": "玄機",
  "sections": [
    {
      "key": "overview",
      "title": "總論",
      "direction": "凶",
      "direction_reason": "時上落赤口，六宮表中赤口為凶（規則：大安、速喜、小吉為吉；留連、赤口、空亡為凶）",
      "text": "這一課以1990-06-15 14:30・台北起課，農曆五月廿三，時辰未時。月上小吉、日上速喜，時上落在赤口，赤口在六宮表屬凶（五行金、方位西、六神白虎；官事凶時：口舌是非，慎言慎行）。阻力較多，宜守不宜攻。這一段的方向來自：時上落赤口，六宮表中赤口為凶（規則：大安、速喜、小吉為吉；留連、赤口、空亡為凶）。",
      "evidence": [
        "xiaoliuren.moment",
        "xiaoliuren.lunar",
        "xiaoliuren.hour",
        "xiaoliuren.step.hour",
        "xiaoliuren.result"
      ],
      "cards": [
        "liugong.chikou"
      ]
    },
    {
      "key": "personality",
      "title": "三宮走勢",
      "direction": "平",
      "direction_reason": "月上小吉（吉）、日上速喜（吉）、時上赤口（凶）：吉凶互見（規則：三宮皆吉為吉、三宮皆凶為凶、吉凶互見為平）",
      "text": "三宮走勢是小吉→速喜→赤口（吉凶互見）。課程的讀法是月上看起頭、日上看經過、時上看結果：起頭小吉（吉），經過速喜（吉），結果赤口（凶）。平穩中有起伏；判定規則：三宮皆吉為吉、三宮皆凶為凶、吉凶互見為平。各宮的意思見知識卡。",
      "evidence": [
        "xiaoliuren.path",
        "xiaoliuren.step.month",
        "xiaoliuren.step.day",
        "xiaoliuren.step.hour"
      ],
      "cards": [
        "liugong.xiaoji",
        "liugong.suxi",
        "liugong.chikou"
      ]
    },
    {
      "key": "career",
      "title": "事業",
      "direction": "凶",
      "direction_reason": "問事業一樣看時上落宮：赤口（凶）；一課只落一宮，各類事情同一個吉凶，差別在知識卡的問事讀法",
      "text": "問事業一樣看時上落宮：赤口（凶）。赤口的問事讀法：留意與同事、客戶之間的口舌，重要約定寫成文字。阻力較多，宜守不宜攻。小六壬一課只落一宮，事業、感情、財運同一個吉凶，差別在讀法。",
      "evidence": [
        "xiaoliuren.result",
        "xiaoliuren.step.hour"
      ],
      "cards": [
        "liugong.chikou"
      ]
    },
    {
      "key": "love",
      "title": "感情",
      "direction": "凶",
      "direction_reason": "問感情一樣看時上落宮：赤口（凶）；一課只落一宮，各類事情同一個吉凶，差別在知識卡的問事讀法",
      "text": "問感情一樣看時上落宮：赤口（凶）。赤口的問事讀法：容易因言語起摩擦，宜先冷靜再談。阻力較多，宜守不宜攻。小六壬一課只落一宮，事業、感情、財運同一個吉凶，差別在讀法。",
      "evidence": [
        "xiaoliuren.result",
        "xiaoliuren.step.hour"
      ],
      "cards": [
        "liugong.chikou"
      ]
    },
    {
      "key": "wealth",
      "title": "財運",
      "direction": "凶",
      "direction_reason": "問財運一樣看時上落宮：赤口（凶）；一課只落一宮，各類事情同一個吉凶，差別在知識卡的問事讀法",
      "text": "問財一樣看時上落宮：赤口（凶）。赤口的問事讀法：留意因錢起爭執，帳目講清楚。阻力較多，宜守不宜攻。小六壬一課只落一宮，事業、感情、財運同一個吉凶，差別在讀法。",
      "evidence": [
        "xiaoliuren.result",
        "xiaoliuren.step.hour"
      ],
      "cards": [
        "liugong.chikou"
      ]
    },
    {
      "key": "year",
      "title": "時機宜忌",
      "direction": "凶",
      "direction_reason": "時上赤口（凶），宜忌：宜慎言，避開爭執；一課只管眼前這件事，不推流年",
      "text": "時機與宜忌看時上赤口：宜慎言，避開爭執（依時上赤口的斷語「口舌是非，慎言慎行」整理）。阻力較多，宜守不宜攻。小六壬一課只管眼前這件事，不隨年份推算，所以這一段看的是宜忌，不是流年。",
      "evidence": [
        "xiaoliuren.advice",
        "xiaoliuren.result"
      ],
      "cards": [
        "liugong.chikou"
      ]
    }
  ],
  "disclaimer": "本報告由 AI 依據命盤事實與課程編寫的知識卡自動整理，內容屬於傳統命理的通論與傾向描述，僅供參考與自我探索之用。\n命理不能取代醫療、法律、財務等專業意見，相關問題請諮詢合格的專業人員。\n任何人生決定都應由你自己綜合實際情況後做出，本報告不構成任何形式的建議或承諾。\n若你正處於情緒低潮，請聯繫安心專線 1925 或生命線 1995。",
  "checks": {
    "passed": true,
    "chart_check": {
      "ok": true,
      "issues": [],
      "label": "盤面核對"
    },
    "citation_check": {
      "ok": true,
      "issues": [],
      "label": "引用核對"
    },
    "boundary_check": {
      "ok": true,
      "issues": [],
      "label": "越界檢查"
    },
    "summary": "3/3 通過（一致性另以 /api/consistency 檢查）"
  },
  "cost_usd": 0.0,
  "backend": "mock",
  "model": "",
  "byok": false,
  "usage": {
    "input_tokens": 0,
    "output_tokens": 0,
    "cache_read_tokens": 0
  },
  "warnings": []
};
// 大六壬（小美的命課，1990-06-15 14:30 台北）：ChartData 與離線解讀由 fortune.chart／fortune.reading 實際產生（12-7）。
window.MOCK_DATA.liuren = {
  "system": "liuren",
  "system_zh": "大六壬",
  "subject": "小美・1990-06-15 14:30・台北",
  "birth": {
    "name": "小美",
    "full_name": null,
    "birth_date": "1990-06-15",
    "birth_time": "14:30:00",
    "gender": "female",
    "place": "台北",
    "longitude": 121.5,
    "tz_offset_hours": 8.0,
    "dst_hours": 0.0,
    "use_true_solar_time": null
  },
  "cast_at": "2026-10-08T10:00:00",
  "facts": [
    {
      "id": "liuren.moment",
      "group": "起課",
      "label": "起課時刻",
      "value": "1990-06-15 14:30",
      "note": "輸入的是出生時刻，這一課就是命課；六壬本是占事的術，想問一件事，就用問事當下的時刻起課",
      "how": "起課只看這一刻：日干支、占時、月將都從它算出來，同一刻起的課永遠相同。",
      "alternatives": []
    },
    {
      "id": "liuren.day",
      "group": "起課",
      "label": "日干支",
      "value": "辛亥",
      "note": "日干辛（金・陰日），寄宮在戌；日支亥（水）",
      "how": "日柱與八字排盤同一套（儒略日數推算，2000-01-07＝甲子日；23 時後換不換日依八字的晚子時流派）。日干寄宮：甲寅 乙辰 丙巳 丁未 戊巳 己未 庚申 辛戌 壬亥 癸丑。",
      "alternatives": []
    },
    {
      "id": "liuren.yuejiang",
      "group": "起課",
      "label": "月將",
      "value": "申（傳送）",
      "note": "太陽視黃經 83.91°：小滿（05-21 15:37）之後、夏至（06-21 23:32）之前 → 申將",
      "how": "月將＝太陽所在的宮（太陽過宮），每過一個中氣換一將：雨水亥、春分戌、穀雨酉、小滿申、夏至未、大暑午、處暑巳、秋分辰、霜降卯、小雪寅、冬至丑、大寒子。中氣時刻跟八字的節同一套曆法（fortune/calendar，太陽視黃經每 30°），用手錶時間比。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "未（小吉）"
        }
      ]
    },
    {
      "id": "liuren.occupy",
      "group": "起課",
      "label": "占時",
      "value": "未",
      "note": "真太陽時 14:35 落在未時（13:00–14:59）；時柱乙未",
      "how": "占時＝起課時刻的時辰，跟八字時柱同一套（真太陽時換不換算依八字流派）。",
      "alternatives": []
    },
    {
      "id": "liuren.plate",
      "group": "天地盤",
      "label": "天地盤",
      "value": "申加未（天盤順移 1 位）",
      "note": "子上丑、丑上寅、寅上卯、卯上辰、辰上巳、巳上午、午上未、未上申、申上酉、酉上戌、戌上亥、亥上子",
      "how": "月將加在占時上：地盤未那一格放申，其餘順排。天盤上神＝地盤支＋（月將－占時）；本課 申（8）－未（7）＝1（取 12 的餘數），每格往後數 1。地支編號 子0 丑1 … 亥11。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "未加未（伏吟：天盤不動）"
        }
      ]
    },
    {
      "id": "liuren.ke.1",
      "group": "四課",
      "label": "第一課（干上）",
      "value": "亥／辛（寄戌）",
      "note": "上神亥水、下辛金：下生上（辛金生亥水）；乘白虎",
      "how": "第一課（干上）：日干寄宮在地盤的那一格，它的天盤上神。上下五行：下剋上叫下賊上、上剋下叫上克下。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "戌／辛（寄戌）"
        }
      ]
    },
    {
      "id": "liuren.ke.2",
      "group": "四課",
      "label": "第二課",
      "value": "子／亥",
      "note": "上神子水、下亥水：比和（五行相同）；乘天空",
      "how": "第二課：第一課上神在地盤的那一格，它的天盤上神。上下五行：下剋上叫下賊上、上剋下叫上克下。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "戌／戌"
        }
      ]
    },
    {
      "id": "liuren.ke.3",
      "group": "四課",
      "label": "第三課（支上）",
      "value": "子／亥",
      "note": "上神子水、下亥水：比和（五行相同）；乘天空",
      "how": "第三課（支上）：日支在地盤的那一格，它的天盤上神。上下五行：下剋上叫下賊上、上剋下叫上克下。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "亥／亥"
        }
      ]
    },
    {
      "id": "liuren.ke.4",
      "group": "四課",
      "label": "第四課",
      "value": "丑／子",
      "note": "上神丑土、下子水：上克下（丑土剋子水）；乘青龍",
      "how": "第四課：第三課上神在地盤的那一格，它的天盤上神。上下五行：下剋上叫下賊上、上剋下叫上克下。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "亥／亥"
        }
      ]
    },
    {
      "id": "liuren.kind",
      "group": "課體",
      "label": "課體",
      "value": "元首課（上克下）",
      "note": "九宗門第1門「賊克」：沒有下賊上；上克下：第四課 上丑土剋下子水；只有一個 → 初傳取丑",
      "how": "九宗門取初傳：月將與占時同支是伏吟、相沖是返吟，各有專法；其餘依序看 1 賊克（四課有剋，下賊上優先於上克下）→ 2 比用（剋不只一個，取與日干同陰陽的）→ 3 涉害（比者仍多，比逆數回本家經過的剋數，深者為用；相等取孟、次取仲）→ 4 遙克（四課無剋，先取上神剋日干的蒿矢，沒有再取日干剋上神的彈射）→ 5 昴星（四課全備）→ 6 別責（只有三課）→ 7 八專（干支同位、只有兩課）。賊克、比用、涉害、遙克的中傳取初傳的上神、末傳取中傳的上神。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "伏吟課"
        }
      ]
    },
    {
      "id": "liuren.chuan.chu",
      "group": "三傳",
      "label": "初傳（發端）",
      "value": "丑（青龍）",
      "note": "丑土對日干辛金：生我，六親為父母；青龍為吉將；取法：元首課：上克下取剋",
      "how": "初傳由課體決定（見課體 liuren.kind）。六親看傳神五行對日干：生我父母、我生子孫、剋我官鬼、我剋妻財、比和兄弟。天將：貴人、六合、青龍、太常、太陰、天后為吉將，螣蛇、朱雀、勾陳、天空、白虎、玄武為凶將。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "亥（白虎）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "丑（天后）"
        }
      ]
    },
    {
      "id": "liuren.chuan.zhong",
      "group": "三傳",
      "label": "中傳（經過）",
      "value": "寅（勾陳）",
      "note": "寅木對日干辛金：我剋，六親為妻財；勾陳為凶將；取法：丑的上神（地盤丑上是寅）",
      "how": "六親看傳神五行對日干：生我父母、我生子孫、剋我官鬼、我剋妻財、比和兄弟。天將：貴人、六合、青龍、太常、太陰、天后為吉將，螣蛇、朱雀、勾陳、天空、白虎、玄武為凶將。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "戌（太常）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "寅（貴人）"
        }
      ]
    },
    {
      "id": "liuren.chuan.mo",
      "group": "三傳",
      "label": "末傳（結果）",
      "value": "卯（六合）",
      "note": "卯木對日干辛金：我剋，六親為妻財；六合為吉將；取法：寅的上神（地盤寅上是卯）",
      "how": "六親看傳神五行對日干：生我父母、我生子孫、剋我官鬼、我剋妻財、比和兄弟。天將：貴人、六合、青龍、太常、太陰、天后為吉將，螣蛇、朱雀、勾陳、天空、白虎、玄武為凶將。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "未（天后）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "卯（螣蛇）"
        }
      ]
    },
    {
      "id": "liuren.guiren",
      "group": "天將",
      "label": "貴人",
      "value": "午（晝貴・逆布）",
      "note": "辛日晝貴在午（占時未屬晝：卯至申）；貴人乘天盤午、臨地盤巳，臨巳午未申酉戌為逆布",
      "how": "貴人表「甲戊庚牛羊」：甲戊庚晝丑夜未、乙己晝子夜申、丙丁晝亥夜酉、辛晝午夜寅、壬癸晝巳夜卯。占時卯至申用晝貴、酉至寅用夜貴。貴人臨地盤亥子丑寅卯辰順布、巳午未申酉戌逆布，十二天將依序：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后。",
      "alternatives": [
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "寅（晝貴・順布）"
        }
      ]
    },
    {
      "id": "liuren.jiang.guiren",
      "group": "天將",
      "label": "天將・貴人",
      "value": "乘午（臨地盤巳）",
      "note": "吉將",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘午（臨地盤午）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "乘寅（臨地盤丑）"
        }
      ]
    },
    {
      "id": "liuren.jiang.tengshe",
      "group": "天將",
      "label": "天將・螣蛇",
      "value": "乘巳（臨地盤辰）",
      "note": "凶將",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘巳（臨地盤巳）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "乘卯（臨地盤寅）"
        }
      ]
    },
    {
      "id": "liuren.jiang.zhuque",
      "group": "天將",
      "label": "天將・朱雀",
      "value": "乘辰（臨地盤卯）",
      "note": "凶將",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘辰（臨地盤辰）"
        }
      ]
    },
    {
      "id": "liuren.jiang.liuhe",
      "group": "天將",
      "label": "天將・六合",
      "value": "乘卯（臨地盤寅）",
      "note": "吉將；在末傳",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘卯（臨地盤卯）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "乘巳（臨地盤辰）"
        }
      ]
    },
    {
      "id": "liuren.jiang.gouchen",
      "group": "天將",
      "label": "天將・勾陳",
      "value": "乘寅（臨地盤丑）",
      "note": "凶將；在中傳",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘寅（臨地盤寅）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "乘午（臨地盤巳）"
        }
      ]
    },
    {
      "id": "liuren.jiang.qinglong",
      "group": "天將",
      "label": "天將・青龍",
      "value": "乘丑（臨地盤子）",
      "note": "吉將；在初傳、第四課",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘丑（臨地盤丑）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "乘未（臨地盤午）"
        }
      ]
    },
    {
      "id": "liuren.jiang.tiankong",
      "group": "天將",
      "label": "天將・天空",
      "value": "乘子（臨地盤亥）",
      "note": "凶將；在第二課、第三課",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘子（臨地盤子）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "乘申（臨地盤未）"
        }
      ]
    },
    {
      "id": "liuren.jiang.baihu",
      "group": "天將",
      "label": "天將・白虎",
      "value": "乘亥（臨地盤戌）",
      "note": "凶將；在第一課",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘亥（臨地盤亥）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "乘酉（臨地盤申）"
        }
      ]
    },
    {
      "id": "liuren.jiang.taichang",
      "group": "天將",
      "label": "天將・太常",
      "value": "乘戌（臨地盤酉）",
      "note": "吉將",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘戌（臨地盤戌）"
        }
      ]
    },
    {
      "id": "liuren.jiang.xuanwu",
      "group": "天將",
      "label": "天將・玄武",
      "value": "乘酉（臨地盤申）",
      "note": "凶將",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘酉（臨地盤酉）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "乘亥（臨地盤戌）"
        }
      ]
    },
    {
      "id": "liuren.jiang.taiyin",
      "group": "天將",
      "label": "天將・太陰",
      "value": "乘申（臨地盤未）",
      "note": "吉將",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘申（臨地盤申）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "乘子（臨地盤亥）"
        }
      ]
    },
    {
      "id": "liuren.jiang.tianhou",
      "group": "天將",
      "label": "天將・天后",
      "value": "乘未（臨地盤午）",
      "note": "吉將",
      "how": "貴人乘午，逆布：貴人、螣蛇、朱雀、六合、勾陳、青龍、天空、白虎、太常、玄武、太陰、天后依序往前排在天盤上。",
      "alternatives": [
        {
          "switch": "liuren.yuejiang",
          "option": "jie",
          "label": "月將以節換將（月建之合：立春後亥將、驚蟄後戌將…）",
          "value": "乘未（臨地盤未）"
        },
        {
          "switch": "liuren.guiren",
          "option": "yangniu",
          "label": "貴人表「甲羊戊庚牛」：甲晝未夜丑、辛晝寅夜午、壬晝卯夜巳…",
          "value": "乘丑（臨地盤子）"
        }
      ]
    }
  ],
  "payload": {
    "moment": "1990-06-15T14:30+08:00",
    "day_gz": "辛亥",
    "hour_gz": "乙未",
    "day_stem": "辛",
    "day_branch": "亥",
    "day_elem": "金",
    "yang_day": false,
    "yuejiang": {
      "branch": "申",
      "name": "傳送",
      "basis": "zhongqi",
      "sun_lon": 83.91,
      "term": "小滿",
      "term_at": "1990-05-21T15:37+08:00",
      "next_term": "夏至",
      "next_at": "1990-06-21T23:32+08:00"
    },
    "occupy": "未",
    "occupy_time": "14:35",
    "shift": 1,
    "plate": [
      {
        "ground": "子",
        "sky": "丑",
        "general": "青龍",
        "good": true
      },
      {
        "ground": "丑",
        "sky": "寅",
        "general": "勾陳",
        "good": false
      },
      {
        "ground": "寅",
        "sky": "卯",
        "general": "六合",
        "good": true
      },
      {
        "ground": "卯",
        "sky": "辰",
        "general": "朱雀",
        "good": false
      },
      {
        "ground": "辰",
        "sky": "巳",
        "general": "螣蛇",
        "good": false
      },
      {
        "ground": "巳",
        "sky": "午",
        "general": "貴人",
        "good": true
      },
      {
        "ground": "午",
        "sky": "未",
        "general": "天后",
        "good": true
      },
      {
        "ground": "未",
        "sky": "申",
        "general": "太陰",
        "good": true
      },
      {
        "ground": "申",
        "sky": "酉",
        "general": "玄武",
        "good": false
      },
      {
        "ground": "酉",
        "sky": "戌",
        "general": "太常",
        "good": true
      },
      {
        "ground": "戌",
        "sky": "亥",
        "general": "白虎",
        "good": false
      },
      {
        "ground": "亥",
        "sky": "子",
        "general": "天空",
        "good": false
      }
    ],
    "courses": [
      {
        "no": 1,
        "name": "第一課",
        "lower": "辛",
        "lower_branch": "戌",
        "lower_elem": "金",
        "upper": "亥",
        "upper_elem": "水",
        "relation": "下生上",
        "general": "白虎",
        "good": false
      },
      {
        "no": 2,
        "name": "第二課",
        "lower": "亥",
        "lower_branch": "亥",
        "lower_elem": "水",
        "upper": "子",
        "upper_elem": "水",
        "relation": "比和",
        "general": "天空",
        "good": false
      },
      {
        "no": 3,
        "name": "第三課",
        "lower": "亥",
        "lower_branch": "亥",
        "lower_elem": "水",
        "upper": "子",
        "upper_elem": "水",
        "relation": "比和",
        "general": "天空",
        "good": false
      },
      {
        "no": 4,
        "name": "第四課",
        "lower": "子",
        "lower_branch": "子",
        "lower_elem": "水",
        "upper": "丑",
        "upper_elem": "土",
        "relation": "上克下",
        "general": "青龍",
        "good": true
      }
    ],
    "kind": "元首課（上克下）",
    "family": "元首課",
    "men": "賊克",
    "men_no": 1,
    "notes": [],
    "steps": [
      "月將申加占時未：天盤＝地盤支＋1（未上是申）",
      "四課：第一課 亥／辛（下生上）；第二課 子／亥（比和）；第三課 子／亥（比和）；第四課 丑／子（上克下）",
      "沒有下賊上；上克下：第四課 上丑土剋下子水",
      "只有一個 → 初傳取丑",
      "三傳 丑寅卯"
    ],
    "chuan": [
      {
        "id": "liuren.chuan.chu",
        "pos": "初傳",
        "role": "發端",
        "branch": "丑",
        "elem": "土",
        "general": "青龍",
        "good_general": true,
        "liuqin": "父母",
        "relation": "生我",
        "why": "元首課：上克下取剋"
      },
      {
        "id": "liuren.chuan.zhong",
        "pos": "中傳",
        "role": "經過",
        "branch": "寅",
        "elem": "木",
        "general": "勾陳",
        "good_general": false,
        "liuqin": "妻財",
        "relation": "我剋",
        "why": "丑的上神（地盤丑上是寅）"
      },
      {
        "id": "liuren.chuan.mo",
        "pos": "末傳",
        "role": "結果",
        "branch": "卯",
        "elem": "木",
        "general": "六合",
        "good_general": true,
        "liuqin": "妻財",
        "relation": "我剋",
        "why": "寅的上神（地盤寅上是卯）"
      }
    ],
    "guiren": {
      "branch": "午",
      "ground": "巳",
      "day": true,
      "forward": false,
      "table": "niuyang"
    },
    "generals": {
      "子": "天空",
      "丑": "青龍",
      "寅": "勾陳",
      "卯": "六合",
      "辰": "朱雀",
      "巳": "螣蛇",
      "午": "貴人",
      "未": "天后",
      "申": "太陰",
      "酉": "玄武",
      "戌": "太常",
      "亥": "白虎"
    },
    "school_dependent": [
      "liuren.yuejiang",
      "liuren.plate",
      "liuren.ke.1",
      "liuren.ke.2",
      "liuren.ke.3",
      "liuren.ke.4",
      "liuren.kind",
      "liuren.chuan.chu",
      "liuren.chuan.zhong",
      "liuren.chuan.mo",
      "liuren.guiren",
      "liuren.jiang.guiren",
      "liuren.jiang.tengshe",
      "liuren.jiang.zhuque",
      "liuren.jiang.liuhe",
      "liuren.jiang.gouchen",
      "liuren.jiang.qinglong",
      "liuren.jiang.tiankong",
      "liuren.jiang.baihu",
      "liuren.jiang.taichang",
      "liuren.jiang.xuanwu",
      "liuren.jiang.taiyin",
      "liuren.jiang.tianhou"
    ]
  },
  "warnings": [
    "1990 年中國大陸曾實施日光節約時間（約 4–10 月）：若出生地在中國大陸且證件時間是當時的時鐘時間，請把出生時間減一小時再排；本盤未自動調整"
  ],
  "missing": [],
  "school": {
    "name": "default",
    "title": "課程預設",
    "source": "課程編寫，綜合《子平真詮》《滴天髓》《紫微斗數全書》通論與多數排盤軟體的預設",
    "summary": "課程預設：年柱以立春換年、晚子時換日、時辰用真太陽時、命宮生月以節、閏月上半歸本月下半歸次月、四化通行表、月將以中氣換將、貴人表甲戊庚牛羊",
    "settings": {
      "bazi": {
        "year_boundary": "lichun",
        "month_stem_follows": "year_pillar",
        "late_zi": "next_day",
        "true_solar_time": "on",
        "minggong_month": "jie",
        "yangren_yin_stems": "chenwei",
        "xusui_boundary": "lunar_new_year",
        "chenggu_year": "lichun",
        "strength_method": "score_v2"
      },
      "ziwei": {
        "leap_month": "split",
        "sihua_variant": "standard",
        "hour_source": "true_solar",
        "late_zi": "same_day",
        "tianma_basis": "year_branch"
      },
      "xingming": {
        "stroke_basis": "kangxi",
        "numeral_strokes": "value",
        "jiashu": "on"
      },
      "liuren": {
        "yuejiang": "zhongqi",
        "guiren": "niuyang"
      }
    }
  }
};
window.MOCK_DATA.reading_liuren = {
  "system": "liuren",
  "system_zh": "大六壬",
  "subject": "小美・1990-06-15 14:30・台北",
  "persona": "玄機",
  "sections": [
    {
      "key": "overview",
      "title": "總論",
      "direction": "吉",
      "direction_reason": "三傳神將合計 +4：初傳丑：父母（生我）+1、青龍+1；中傳寅：妻財（我剋）+1、勾陳−1；末傳卯：妻財（我剋）+1、六合+1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）",
      "text": "這一課在1990-06-15 14:30起課：辛亥日，申將加未時，課體元首課（上克下），三傳丑寅卯（青龍、勾陳、六合）。整體順勢。這一段的方向來自：三傳神將合計 +4：初傳丑：父母（生我）+1、青龍+1；中傳寅：妻財（我剋）+1、勾陳−1；末傳卯：妻財（我剋）+1、六合+1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）。",
      "evidence": [
        "liuren.moment",
        "liuren.day",
        "liuren.yuejiang",
        "liuren.occupy",
        "liuren.kind",
        "liuren.chuan.chu",
        "liuren.chuan.zhong",
        "liuren.chuan.mo"
      ],
      "cards": [
        "kemen.zeike"
      ]
    },
    {
      "key": "personality",
      "title": "課體",
      "direction": "平",
      "direction_reason": "課體段描述事情的型態（元首課（上克下），九宗門「賊克」），不判吉凶",
      "text": "課體是元首課（上克下），九宗門第1門「賊克」：沒有下賊上；上克下：第四課 上丑土剋下子水；只有一個 → 初傳取丑。課體說的是這件事的型態，不判吉凶；賊克一門的傳統說法見知識卡。",
      "evidence": [
        "liuren.kind",
        "liuren.plate",
        "liuren.ke.1",
        "liuren.ke.2",
        "liuren.ke.3",
        "liuren.ke.4"
      ],
      "cards": [
        "kemen.zeike"
      ]
    },
    {
      "key": "career",
      "title": "人我",
      "direction": "平",
      "direction_reason": "干上神亥對日干辛：我生−1；支上神子對日支亥：比和+1（干上是問事的人，支上是對方或事情本身；生我、比和、我剋 +1，我生、剋我 −1）",
      "text": "干上神亥水乘白虎，代表問事的這一方；支上神子水乘天空，代表對方或事情本身。平穩中有起伏；判定規則：干上神亥對日干辛：我生−1；支上神子對日支亥：比和+1（干上是問事的人，支上是對方或事情本身；生我、比和、我剋 +1，我生、剋我 −1）。",
      "evidence": [
        "liuren.ke.1",
        "liuren.ke.3",
        "liuren.day"
      ],
      "cards": [
        "tianjiang.baihu",
        "tianjiang.tiankong"
      ]
    },
    {
      "key": "love",
      "title": "發端",
      "direction": "吉",
      "direction_reason": "初傳丑：父母（生我）+1、青龍+1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）",
      "text": "初傳丑土乘青龍：對日干辛金是生我，六親為父母；青龍是吉將。初傳是事情的起頭。整體順勢；判定規則：初傳丑：父母（生我）+1、青龍+1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）。",
      "evidence": [
        "liuren.chuan.chu",
        "liuren.jiang.qinglong",
        "liuren.day"
      ],
      "cards": [
        "tianjiang.qinglong",
        "liuqin.fumu"
      ]
    },
    {
      "key": "wealth",
      "title": "經過",
      "direction": "平",
      "direction_reason": "中傳寅：妻財（我剋）+1、勾陳−1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）",
      "text": "中傳寅木乘勾陳：對日干辛金是我剋，六親為妻財；勾陳是凶將。中傳是事情的經過。平穩中有起伏；判定規則：中傳寅：妻財（我剋）+1、勾陳−1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）。",
      "evidence": [
        "liuren.chuan.zhong",
        "liuren.jiang.gouchen",
        "liuren.day"
      ],
      "cards": [
        "tianjiang.gouchen",
        "liuqin.qicai"
      ]
    },
    {
      "key": "year",
      "title": "結果",
      "direction": "吉",
      "direction_reason": "末傳卯：妻財（我剋）+1、六合+1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）",
      "text": "末傳卯木乘六合：對日干辛金是我剋，六親為妻財；六合是吉將。末傳是事情的歸結。整體順勢；判定規則：末傳卯：妻財（我剋）+1、六合+1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）。",
      "evidence": [
        "liuren.chuan.mo",
        "liuren.jiang.liuhe",
        "liuren.day"
      ],
      "cards": [
        "tianjiang.liuhe",
        "liuqin.qicai"
      ]
    }
  ],
  "disclaimer": "本報告由 AI 依據命盤事實與課程編寫的知識卡自動整理，內容屬於傳統命理的通論與傾向描述，僅供參考與自我探索之用。\n命理不能取代醫療、法律、財務等專業意見，相關問題請諮詢合格的專業人員。\n任何人生決定都應由你自己綜合實際情況後做出，本報告不構成任何形式的建議或承諾。\n若你正處於情緒低潮，請聯繫安心專線 1925 或生命線 1995。",
  "checks": {
    "passed": true,
    "chart_check": {
      "ok": true,
      "issues": [],
      "label": "盤面核對"
    },
    "citation_check": {
      "ok": true,
      "issues": [],
      "label": "引用核對"
    },
    "boundary_check": {
      "ok": true,
      "issues": [],
      "label": "越界檢查"
    },
    "summary": "3/3 通過（一致性另以 /api/consistency 檢查）"
  },
  "raw_text": "（離線示範解讀・玄機）\n\n## 總論\n方向：吉\n這一課在1990-06-15 14:30起課：辛亥日，申將加未時，課體元首課（上克下），三傳丑寅卯（青龍、勾陳、六合）。整體順勢。這一段的方向來自：三傳神將合計 +4：初傳丑：父母（生我）+1、青龍+1；中傳寅：妻財（我剋）+1、勾陳−1；末傳卯：妻財（我剋）+1、六合+1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）。\n依據：liuren.moment, liuren.day, liuren.yuejiang, liuren.occupy, liuren.kind, liuren.chuan.chu, liuren.chuan.zhong, liuren.chuan.mo\n知識卡：kemen.zeike\n\n## 課體\n方向：平\n課體是元首課（上克下），九宗門第1門「賊克」：沒有下賊上；上克下：第四課 上丑土剋下子水；只有一個 → 初傳取丑。課體說的是這件事的型態，不判吉凶；賊克一門的傳統說法見知識卡。\n依據：liuren.kind, liuren.plate, liuren.ke.1, liuren.ke.2, liuren.ke.3, liuren.ke.4\n知識卡：kemen.zeike\n\n## 人我\n方向：平\n干上神亥水乘白虎，代表問事的這一方；支上神子水乘天空，代表對方或事情本身。平穩中有起伏；判定規則：干上神亥對日干辛：我生−1；支上神子對日支亥：比和+1（干上是問事的人，支上是對方或事情本身；生我、比和、我剋 +1，我生、剋我 −1）。\n依據：liuren.ke.1, liuren.ke.3, liuren.day\n知識卡：tianjiang.baihu, tianjiang.tiankong\n\n## 發端\n方向：吉\n初傳丑土乘青龍：對日干辛金是生我，六親為父母；青龍是吉將。初傳是事情的起頭。整體順勢；判定規則：初傳丑：父母（生我）+1、青龍+1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）。\n依據：liuren.chuan.chu, liuren.jiang.qinglong, liuren.day\n知識卡：tianjiang.qinglong, liuqin.fumu\n\n## 經過\n方向：平\n中傳寅木乘勾陳：對日干辛金是我剋，六親為妻財；勾陳是凶將。中傳是事情的經過。平穩中有起伏；判定規則：中傳寅：妻財（我剋）+1、勾陳−1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）。\n依據：liuren.chuan.zhong, liuren.jiang.gouchen, liuren.day\n知識卡：tianjiang.gouchen, liuqin.qicai\n\n## 結果\n方向：吉\n末傳卯木乘六合：對日干辛金是我剋，六親為妻財；六合是吉將。末傳是事情的歸結。整體順勢；判定規則：末傳卯：妻財（我剋）+1、六合+1（規則：傳神對日干 生我、比和、我剋 +1，我生、剋我 −1；吉將（貴人、六合、青龍、太常、太陰、天后）+1、凶將 −1）。\n依據：liuren.chuan.mo, liuren.jiang.liuhe, liuren.day\n知識卡：tianjiang.liuhe, liuqin.qicai\n",
  "cost_usd": 0.0,
  "backend": "mock",
  "model": "",
  "byok": false,
  "usage": {
    "input_tokens": 0,
    "output_tokens": 0,
    "cache_read_tokens": 0
  },
  "warnings": [
    "1990 年中國大陸曾實施日光節約時間（約 4–10 月）：若出生地在中國大陸且證件時間是當時的時鐘時間，請把出生時間減一小時再排；本盤未自動調整"
  ]
};
