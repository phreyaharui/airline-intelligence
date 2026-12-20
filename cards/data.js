'use strict';
// Each physical location appears once. Rules and sources belong to individual access methods.
const loungeGuide = {
  updated: '2026.12.20',
  airports: {
    "TPE": [
      "台北桃園",
      "桃園國際機場 臺北 台灣 Taiwan Taipei Taoyuan"
    ],
    "HKG": [
      "香港",
      "赤鱲角 Hong Kong Chek Lap Kok"
    ],
    "HND": [
      "東京羽田",
      "日本 Tokyo Haneda Japan"
    ],
    "NRT": [
      "東京成田",
      "日本 Tokyo Narita Japan"
    ],
    "KIX": [
      "大阪關西",
      "日本 Osaka Kansai Japan"
    ],
    "SIN": [
      "新加坡樟宜",
      "Singapore Changi"
    ],
    "ICN": [
      "首爾仁川",
      "韓國 Seoul Incheon Korea"
    ],
    "BKK": [
      "曼谷蘇凡納布",
      "泰國 素萬那普 Bangkok Suvarnabhumi Thailand"
    ],
    "PVG": [
      "上海浦東",
      "中國 Shanghai Pudong China"
    ],
    "KUL": [
      "吉隆坡",
      "馬來西亞 Kuala Lumpur Malaysia KLIA"
    ],
    "SGN": [
      "胡志明市新山一",
      "越南 西貢 Ho Chi Minh City Saigon Tan Son Nhat Vietnam"
    ],
    "HAN": [
      "河內內排",
      "越南 Hanoi Noi Bai Vietnam"
    ],
    "FRA": [
      "法蘭克福",
      "德國 Frankfurt Germany"
    ],
    "LHR": [
      "倫敦希斯洛",
      "英國 London Heathrow UK"
    ],
    "SFO": [
      "舊金山",
      "美國 三藩市 San Francisco USA"
    ],
    "LAX": [
      "洛杉磯",
      "美國 Los Angeles USA"
    ],
    "JFK": [
      "紐約甘迺迪",
      "美國 New York Kennedy USA"
    ]
  },
  links: {
    "JFKtime.0": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/JFK/The-Centurion-Lounge-Terminal-4-ErTeaB28Ky/",
    "LAXtime.1": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/LAX/the-centurion-lounge-internationales-terminal-4ZPl4dXooC/",
    "LHRtime.0": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/LHR/the-centurion-lounge-terminal-3-OhxqTRVf9E/",
    "at.1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/terms",
    "ax.1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/TPE/plaza-premium-lounge-zone-d-terminal1-XyCFK46AgL/",
    "ax.2": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/TPE/Plaza-Premium-Lounge-Zone-C-Terminal-1-d4kGDtc1jE/",
    "ax.3": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/TPE/plaza-premium-lounge-zone-a-terminal-2-CPdHUIZgk5/",
    "ax.4": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/TPE/Plaza-Premium-Lounge-The-Crest--2--gpw67FLEYz/",
    "axJFK.0": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/JFK/-The-Centurion-Lounge--4-4--ErTeaB28Ky/",
    "axLAX.0": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/LAX/the-centurion-lounge-grab-and-go-terminal-internacional-4ZPl4dXooC/",
    "axLHR.0": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/LHR/the-centurion-lounge-terminal-3-OhxqTRVf9E",
    "axSFO.1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/SFO/The-Centurion-Lounge-2--rUJ5NvGkPK/",
    "axh.0": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/HND/The-Centurion-Lounge-Terminal-3-IAxGAcckdD",
    "axk.0": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/HKG/---1-iPvFFfgoeE",
    "b1.0": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk11-miracle-first-class-lounge",
    "b1.2": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk3-miracle-first-class-lounge",
    "b2.0": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk6-miracle-business-class-lounge",
    "bG.0": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk2-miracle-first-class-lounge",
    "dc.1": "https://en.dragonpass.com.cn/lounge/340058",
    "dp.2": "https://en.dragonpass.com.cn/lounge/399631",
    "dp.4": "https://en.dragonpass.com.cn/lounge/341627",
    "dp.5": "https://en.dragonpass.com.cn/lounge/339976",
    "dpgen.0": "https://www.dragonpass.com/faqs",
    "dph.0": "https://en.dragonpass.com.cn/lounge/303487",
    "dps.0": "https://en.dragonpass.com.cn/lounge/100992",
    "dps.1": "https://en.dragonpass.com.cn/lounge/100995",
    "dps.2": "https://en.dragonpass.com.cn/lounge/100993",
    "fr.0": "https://www.prioritypass.com/en-GB/lounges/germany/frankfurt/fra3-luxxlounge",
    "fr3.0": "https://www.prioritypass.com/en-GB/lounges/germany/frankfurt/fra15-priority-lounge",
    "h1pps.0": "https://www.prioritypass.com/en-GB/lounges/japan/haneda/hnd15-power-lounge-south",
    "h2pp.0": "https://www.prioritypass.com/en-GB/lounges/japan/haneda/hnd13-lounge-us",
    "h2pp.1": "https://www.prioritypass.com/en-GB/lounges/japan/haneda/hnd16-power-lounge-central",
    "h2pp.3": "https://www.prioritypass.com/en-GB/lounges/japan/haneda/hnd14-power-lounge-north",
    "ha.0": "https://www.prioritypass.com/en-GB/lounges/vietnam/noi-bai-international/han3-sh-premium-lounge-ha-noi",
    "hg35.3": "https://www.plazapremiumlounge.com/en-uk/find/china-regions/hong-kong/hong-kong/hong-kong-international-airport/departures-near-gate-thirty-five",
    "hhpp.1": "https://www.prioritypass.com/en-GB/lounges/japan/haneda/hnd11-power-lounge-north",
    "hhpp.2": "https://www.prioritypass.com/en-GB/lounges/japan/haneda/hnd23-forest-lounge",
    "hk1.0": "https://www.prioritypass.com/en-GB/lounges/hong-kong/hong-kong-international-chek-lap-kok/hkg5-plaza-premium-lounge",
    "hk3ax.2": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/HKG/plaza-premium-lounge-gate-35-terminal-1-yukt20iH1W/",
    "hk6.0": "https://www.prioritypass.com/en-GB/lounges/hong-kong/hong-kong-international-chek-lap-kok/hkg10-plaza-premium-lounge",
    "hka.0": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/HKG/Plaza-Premium-Lounge-Gate-60--Terminal-1-qbC3ylgCV4/",
    "hka.1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/HKG/PLAZA-PREMIUM-LOUNGE--1--K0i6vdHDXT",
    "hkei.0": "https://www.prioritypass.com/en-GB/lounges/hong-kong/hong-kong-international-chek-lap-kok/hkg4-plaza-premium-lounge",
    "hkh.0": "https://www.hongkongairport.com/en/passenger-guide/airport-facilities-services/pay-in-corporate-lounges",
    "hnd.0": "https://www.prioritypass.com/en-GB/lounges/japan/haneda/hnd18-sky-lounge-south",
    "hnh.2": "https://tokyo-haneda.com/zh-CHT/service/facilities/lounge.html",
    "icnic.1": "https://www.airport.kr/ap_en/1536/subview.do?enc=",
    "ii.0": "https://www.prioritypass.com/en-GB/lounges/south-korea/incheon-international/icn8-sky-hub-lounge",
    "im.1": "https://www.prioritypass.com/en-GB/lounges/south-korea/incheon-international/icn3-matina",
    "jcb.0": "https://www.tw.jcb/zh-tw/consumers/platinum/airport-lounge/index.html",
    "kix.0": "https://www.prioritypass.com/en-GB/lounges/japan/kansai-international/kix12-airport-cafe-lounge-nodoka",
    "kl.2": "https://www.prioritypass.com/zh-Hant-TW/lounges/malaysia/kuala-lumpur-international/kul11-sphere-lounge",
    "klp.0": "https://www.samasamahotels.com/sphere/",
    "lh.0": "https://www.prioritypass.com/en-GB/lounges/united-kingdom/heathrow/lhr31-blush-lounge-by-plaza-premium-group",
    "m1.0": "https://airport.mastercard.com/en/faq",
    "nar.0": "https://www.iass.co.jp/en/lounge/narita.html",
    "narpp.0": "https://www.prioritypass.com/en-GB/lounges/japan/narita-international/tyo-executive-lounge-2",
    "ops.0": "https://www.plazapremiumlounge.com/en-uk/find/china-regions/taiwan/taipei/taiwan-taoyuan-international-airport",
    "ppdp.0": "https://en.dragonpass.com.cn/lounge/399633",
    "ppdp.2": "https://en.dragonpass.com.cn/lounge/100923",
    "ppg.3": "https://memberhelp.prioritypass.com/en-GB/support/our-lounges/can-i-take-guests-into-the-lounge",
    "ppn.0": "https://www.prioritypass.com/en-GB/lounges/japan/narita-international/nrt13-i-a-s-s-superior-lounge-kocoo",
    "ppn.2": "https://www.prioritypass.com/en-GB/lounges/japan/narita-international/nrt12-i-a-s-s-superior-lounge-noa",
    "ppn.3": "https://www.prioritypass.com/en-GB/lounges/japan/narita-international/tok-executive-lounge-1",
    "pv.0": "https://www.prioritypass.com/en-GB/lounges/china/shanghai-pudong-international/pvg6-vip-lounge-170",
    "s1.0": "https://www.prioritypass.com/en-GB/lounges/singapore/singapore-changi-airport/sin12-sats-premier-lounge",
    "s1.3": "https://www.prioritypass.com/en-GB/lounges/singapore/singapore-changi-airport/sin16-plaza-premium-lounge",
    "s3.1": "https://www.prioritypass.com/en-GB/lounges/singapore/singapore-changi-airport/sin13-sats-premier-lounge",
    "s3.3": "https://www.prioritypass.com/zh-Hant-TW/lounges/singapore/singapore-changi-airport/sin14-sats-premier-lounge",
    "s4.0": "https://www.prioritypass.com/en-GB/lounges/singapore/singapore-changi-airport/sin20-blossom-lounge",
    "sfocl.0": "https://www.flysfo.com/passengers/shop-dine-relax/lounges",
    "sg.0": "https://www.prioritypass.com/en-GB/lounges/vietnam/tan-son-nhat-international/sgn5-rose-business-lounge",
    "sg4.1": "https://www.changiairport.com/au/en/at-changi/facilities-and-services-directory/blossom-sats-and-plaza-premium-lounge.html",
    "sina.1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/SIN/plaza-premium-lounge-terminal1-CfoITRUKul",
    "tA.0": "https://www.prioritypass.com/en-GB/lounges/taiwan-region/taiwan-taoyuan-international/tpe7-plaza-premium-lounge-zone-a1",
    "tC.0": "https://www.prioritypass.com/en-GB/lounges/taiwan-region/taiwan-taoyuan-international/tpe5-plaza-premium-lounge-zone-c",
    "tD.0": "https://www.prioritypass.com/en-GB/lounges/taiwan-region/taiwan-taoyuan-international/tpe6-plaza-premium-lounge-zone-d",
    "tiat.0": "https://www.prioritypass.com/en-GB/lounges/japan/haneda/hnd10-tiat-lounge",
    "tiat.1": "https://www.prioritypass.com/en-GB/lounges/japan/haneda",
    "tp.1": "https://www.prioritypass.com/zh-Hant-TW/lounges/taiwan-region/taiwan-taoyuan-international",
    "tp.2": "https://www.prioritypass.com/zh-Hant-TW/lounges/taiwan-region/taiwan-taoyuan-international/tpe9-oriental-club-lounge"
  },
  pending: [
    {
      "code": "TPE",
      "terminal": "T2",
      "name": "環亞機場貴賓室 · A 區",
      "reason": "環亞仍列出 The Terroir，美國運通標示暫停開放，Priority Pass 機場清單也未列出。此館不計入查詢結果，請先向館方確認。",
      "sources": [
        "ops.0",
        "ax.3",
        "tp.1"
      ]
    }
  ],
  rooms: [
    {
      "code": "TPE",
      "terminal": "T1",
      "name": "環亞機場貴賓室 · C 區",
      "place": "出境安檢後 4 樓，往 B1–B9 登機門",
      "hours": "05:00–19:00",
      "methods": {
        "amex": {
          "source": "ax.2"
        },
        "pp": {
          "source": "tC.0",
          "rule": "最多停留 2 小時。方案頁面列 05:00–23:00，與環亞公告不同，請以館方確認為準。"
        },
        "dp": {
          "source": "dc.1",
          "rule": "最多停留 2 小時。方案頁面列 05:00–21:00，與環亞公告不同，請以館方確認為準。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "note": "環亞官網稱 The Jade。部分卡別的英文館名不同，請依 C 區找館。",
      "warning": "時間依環亞公告。各方案所列時段不同，請先向館方確認。",
      "sources": [
        "ops.0"
      ]
    },
    {
      "code": "TPE",
      "terminal": "T1",
      "name": "環亞機場貴賓室 · D 區",
      "place": "出境安檢後 4 樓，往 A1–A9 登機門",
      "hours": "24 小時",
      "methods": {
        "amex": {
          "source": "ax.1"
        },
        "pp": {
          "source": "tD.0",
          "rule": "最多停留 2 小時。"
        },
        "dp": {
          "source": "dp.5",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "note": "環亞官網稱 The Blossom。請依 D 區找館。附近有機場公共淋浴間。",
      "sources": [
        "ops.0"
      ]
    },
    {
      "code": "TPE",
      "terminal": "T2",
      "name": "環亞機場貴賓室 · A1 區",
      "place": "出境安檢後 4 樓，A1 區",
      "hours": "07:00–19:00",
      "methods": {
        "amex": {
          "source": "ax.4"
        },
        "pp": {
          "source": "tA.0",
          "rule": "最多停留 2 小時。方案頁面列 05:00–21:00，與環亞公告不同，請以館方確認為準。"
        },
        "dp": {
          "source": "dp.4",
          "rule": "最多停留 2 小時。方案頁面列 05:00–23:00，與環亞公告不同，請以館方確認為準。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "note": "環亞官網稱 The Crest，與同航廈的 A 區是兩間不同的館。",
      "warning": "時間依環亞公告。各方案所列時段不同，請先向館方確認。",
      "sources": [
        "ops.0"
      ]
    },
    {
      "code": "TPE",
      "terminal": "T2",
      "name": "東方宇逸貴賓室",
      "place": "出境安檢後右轉，搭電扶梯上 4 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "tp.2",
          "rule": "最多停留 3 小時。"
        },
        "dp": {
          "source": "dp.2",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "note": "Oriental Club Lounge。23:00–翌日 05:00 座位和餐飲有限，暫停淋浴服務。"
    },
    {
      "code": "HKG",
      "terminal": "T1",
      "name": "The Centurion Lounge",
      "place": "離境禁區 7 樓，近 60 號登機門",
      "hours": "06:00–00:00",
      "methods": {
        "amex": {
          "source": "axk.0"
        }
      },
      "features": "餐飲、酒吧、淋浴",
      "sources": [
        "hkh.0"
      ]
    },
    {
      "code": "HKG",
      "terminal": "T1",
      "name": "環亞機場貴賓室 · 1 號閘口",
      "place": "離境禁區6 樓，近 1 號登機門",
      "hours": "24 小時",
      "methods": {
        "amex": {
          "source": "hka.1"
        },
        "pp": {
          "source": "hk1.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴"
    },
    {
      "code": "HKG",
      "terminal": "T1",
      "name": "環亞機場貴賓室 · 35 號閘口",
      "place": "離境禁區近 35 號登機門",
      "hours": "06:00–翌日 01:00",
      "methods": {
        "amex": {
          "source": "hk3ax.2"
        },
        "pp": {
          "source": "hkei.0",
          "rule": "最多停留 2 小時。"
        },
        "dp": {
          "source": "ppdp.2",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴",
      "sources": [
        "hg35.3"
      ]
    },
    {
      "code": "HKG",
      "terminal": "T1",
      "name": "環亞機場貴賓室 · 60 號閘口",
      "place": "離境禁區7 樓，近 60 號登機門",
      "hours": "24 小時",
      "methods": {
        "amex": {
          "source": "hka.0"
        },
        "pp": {
          "source": "hk6.0",
          "rule": "最多停留 2 小時。"
        },
        "dp": {
          "source": "ppdp.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴"
    },
    {
      "code": "HND",
      "terminal": "T1",
      "name": "POWER LOUNGE CENTRAL",
      "place": "國內線抵達大廳 1 樓",
      "hours": "06:00–20:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "tiat.1",
          "window": "09:00–16:00"
        }
      },
      "features": "無酒精飲料",
      "sources": [
        "hnh.2"
      ]
    },
    {
      "code": "HND",
      "terminal": "T1",
      "name": "POWER LOUNGE NORTH",
      "place": "國內線安檢後 2 樓北側",
      "hours": "06:00–20:30",
      "methods": {
        "jp": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "hhpp.1",
          "window": "09:00–16:00",
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。"
        }
      },
      "features": "無酒精飲料",
      "sources": [
        "hnh.2"
      ]
    },
    {
      "code": "HND",
      "terminal": "T1",
      "name": "POWER LOUNGE SOUTH",
      "place": "國內線安檢後 2 樓南側",
      "hours": "06:00–21:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "h1pps.0",
          "window": "09:00–16:00",
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。"
        }
      },
      "features": "無酒精飲料",
      "sources": [
        "hnh.2"
      ]
    },
    {
      "code": "HND",
      "terminal": "T1",
      "name": "FOREST LOUNGE",
      "place": "國內線安檢後，北側衛星樓 2 樓，近 26 號登機門",
      "hours": "06:00–19:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "hhpp.2",
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。"
        }
      },
      "features": "無酒精飲料一杯",
      "sources": [
        "hnh.2"
      ]
    },
    {
      "code": "HND",
      "terminal": "T2",
      "name": "Lounge Us",
      "place": "國內線安檢後 4 樓北側",
      "hours": "06:00–21:30",
      "methods": {
        "jp": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "h2pp.0",
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。Priority Pass 不同頁面的開放時段有出入，請先確認。"
        }
      },
      "features": "無酒精飲料、兒童區",
      "sources": [
        "hnh.2"
      ],
      "warning": "樓層依羽田機場公告。Priority Pass 列出的樓層與機場不同，請依現場指標前往。"
    },
    {
      "code": "HND",
      "terminal": "T2",
      "name": "POWER LOUNGE CENTRAL",
      "place": "國內線出發大廳 3 樓",
      "hours": "06:00–20:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "h2pp.1",
          "window": "09:00–16:00",
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。"
        }
      },
      "features": "無酒精飲料、付費淋浴",
      "sources": [
        "hnh.2"
      ]
    },
    {
      "code": "HND",
      "terminal": "T2",
      "name": "POWER LOUNGE NORTH",
      "place": "國內線安檢後 3 樓北側",
      "hours": "06:00–21:30",
      "methods": {
        "jp": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "h2pp.3",
          "window": "09:00–16:00",
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。"
        }
      },
      "features": "無酒精飲料",
      "sources": [
        "hnh.2"
      ]
    },
    {
      "code": "HND",
      "terminal": "T3",
      "name": "SKY LOUNGE",
      "place": "國際線出境後 4 樓",
      "hours": "24 小時",
      "methods": {
        "jp": {
          "source": "jcb.0",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "無酒精飲料",
      "note": "請前往 4 樓。3 樓的 SKY LOUNGE SOUTH 適用其他方案。",
      "sources": [
        "hnh.2"
      ]
    },
    {
      "code": "HND",
      "terminal": "T3",
      "name": "TIAT LOUNGE",
      "place": "國際線出境後 4 樓，出發大廳中央",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "tiat.0",
          "rule": "最多停留 3 小時，最多攜伴 2 人。",
          "window": "01:00–05:00"
        }
      },
      "features": "餐飲、淋浴",
      "sources": [
        "hnh.2"
      ]
    },
    {
      "code": "HND",
      "terminal": "T3",
      "name": "SKY LOUNGE SOUTH",
      "place": "國際線出境後 3 樓，近 108 號登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "hnd.0",
          "rule": "最多停留 3 小時，最多攜伴 2 人。"
        }
      },
      "features": "餐飲、淋浴",
      "note": "與 4 樓的 SKY LOUNGE 分館不同。",
      "sources": [
        "hnh.2"
      ]
    },
    {
      "code": "HND",
      "terminal": "T3",
      "name": "The Centurion Lounge",
      "place": "國際線出境後 4 樓，近 114 號登機門",
      "hours": "08:00–22:00",
      "methods": {
        "amex": {
          "source": "axh.0"
        }
      },
      "features": "餐飲、酒吧、淋浴",
      "sources": [
        "hnh.2"
      ]
    },
    {
      "code": "NRT",
      "terminal": "T1",
      "name": "IASS EXECUTIVE LOUNGE 1",
      "place": "安檢前，中央大樓 4 樓",
      "hours": "07:00–21:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "ppn.3",
          "rule": "限國內線或轉機旅客。"
        }
      },
      "features": "飲料、Wi-Fi",
      "sources": [
        "nar.0"
      ]
    },
    {
      "code": "NRT",
      "terminal": "T1",
      "name": "IASS Superior Lounge · NOA",
      "place": "國際線出境後 3 樓，近 26 號登機門",
      "hours": "07:30–21:00",
      "methods": {
        "pp": {
          "source": "ppn.2",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
    },
    {
      "code": "NRT",
      "terminal": "T2",
      "name": "IASS EXECUTIVE LOUNGE 2",
      "place": "安檢前，從 G 報到櫃檯旁上 4 樓",
      "hours": "07:00–21:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "narpp.0",
          "rule": "限抵達、出發或國內線轉機旅客。"
        }
      },
      "features": "飲料、Wi-Fi",
      "sources": [
        "nar.0"
      ]
    },
    {
      "code": "NRT",
      "terminal": "T2",
      "name": "IASS Superior Lounge · KoCoo",
      "place": "國際線出境後 4 樓",
      "hours": "07:30–21:00",
      "methods": {
        "pp": {
          "source": "ppn.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
    },
    {
      "code": "KIX",
      "terminal": "Aeroplaza",
      "name": "KIX Airport Café Lounge NODOKA",
      "place": "安檢前，Aeroplaza 2 樓，近往第二航廈的接駁車站",
      "hours": "24 小時",
      "methods": {
        "jp": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "kix.0",
          "rule": "須出示 12 小時內出發的登機證，最多停留 3 小時。餐點及淋浴有選項限制。"
        }
      },
      "features": "飲料、淋浴"
    },
    {
      "code": "SIN",
      "terminal": "T1",
      "name": "SATS Premier Lounge",
      "place": "國際線出境後，轉機區 3 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "s1.0",
          "rule": "最多停留 3 小時。"
        },
        "dp": {
          "source": "dps.0",
          "rule": "最多停留 3 小時。"
        },
        "lk": {
          "source": "jcb.0"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴"
    },
    {
      "code": "SIN",
      "terminal": "T1",
      "name": "環亞機場貴賓室",
      "place": "出境後西側 3 樓，近 C1 登機門",
      "hours": "24 小時",
      "methods": {
        "amex": {
          "source": "sina.1",
          "rule": "最多停留 2 小時。"
        },
        "pp": {
          "source": "s1.3",
          "rule": "最多停留 2 小時。"
        },
        "dp": {
          "source": "dph.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴"
    },
    {
      "code": "SIN",
      "terminal": "T2",
      "name": "SATS Premier Lounge",
      "place": "國際線出境後，轉機區 3 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "s3.1",
          "rule": "最多停留 3 小時。"
        },
        "dp": {
          "source": "dps.2",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴"
    },
    {
      "code": "SIN",
      "terminal": "T3",
      "name": "SATS Premier Lounge",
      "place": "國際線出境後，轉機區 3 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "s3.3",
          "rule": "最多停留 3 小時。"
        },
        "dp": {
          "source": "dps.1",
          "rule": "最多停留 3 小時。"
        },
        "lk": {
          "source": "jcb.0"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴"
    },
    {
      "code": "SIN",
      "terminal": "T4",
      "name": "Blossom Lounge",
      "place": "國際線出境後，文化區上方夾層",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "s4.0",
          "rule": "最多停留 3 小時。"
        },
        "lk": {
          "source": "jcb.0"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴",
      "sources": [
        "sg4.1"
      ]
    },
    {
      "code": "ICN",
      "terminal": "T1",
      "name": "SKY HUB Lounge · 東翼",
      "place": "國際線出境後 4 樓，近 11 號登機門",
      "hours": "每日 21:30–22:00 暫停開放",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "ii.0",
          "rule": "最多停留 5 小時。"
        }
      },
      "features": "餐飲",
      "sources": [
        "icnic.1"
      ]
    },
    {
      "code": "ICN",
      "terminal": "T1",
      "name": "SKY HUB Lounge · 西翼",
      "place": "國際線出境後 4 樓，近 42 號登機門",
      "hours": "每日 21:30–22:00 暫停開放",
      "methods": {
        "lk": {
          "source": "jcb.0"
        }
      },
      "features": "餐飲",
      "sources": [
        "icnic.1"
      ]
    },
    {
      "code": "ICN",
      "terminal": "T1",
      "name": "Matina Lounge · 東翼",
      "place": "國際線出境後 4 樓，近 11 號登機門",
      "hours": "06:00–22:00",
      "methods": {
        "lk": {
          "source": "jcb.0"
        }
      },
      "features": "餐飲",
      "sources": [
        "icnic.1"
      ]
    },
    {
      "code": "ICN",
      "terminal": "T1",
      "name": "Matina Lounge · 西翼",
      "place": "國際線出境後 4 樓，近 43 號登機門",
      "hours": "06:00–22:00",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "im.1"
        }
      },
      "features": "餐飲",
      "sources": [
        "icnic.1"
      ]
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "Miracle First Class Lounge · A 區",
      "place": "國際線出境後，A 指廊 3 樓東側第 2 區",
      "hours": "24 小時",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "b1.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "Miracle First Class Lounge · C 區",
      "place": "國際線出境後，C 指廊 3 樓東側",
      "hours": "24 小時",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "b1.2",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "Miracle Business Class Lounge · F 區",
      "place": "國際線出境後，F 指廊 3 樓",
      "hours": "24 小時",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "b2.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "Miracle First Class Lounge · G 區",
      "place": "國際線出境後，G 指廊 3 樓西側",
      "hours": "24 小時",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "bG.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
    },
    {
      "code": "PVG",
      "terminal": "S2",
      "name": "VIP Lounge 170",
      "place": "國際線出境後，衛星廳 170 號登機門旁",
      "hours": "配合航班調整",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "pv.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
    },
    {
      "code": "KUL",
      "terminal": "T1",
      "name": "Sphere Lounge",
      "place": "安檢前，經空橋至 Sama-Sama Hotel",
      "hours": "08:00–23:00",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "kl.2",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "餐飲",
      "warning": "飯店與 Priority Pass 公告的開門時間不同，早班機旅客請先向館方確認。",
      "sources": [
        "klp.0"
      ]
    },
    {
      "code": "SGN",
      "terminal": "國際航廈",
      "name": "Rose Business Lounge",
      "place": "出境後 2 樓，近 8、9 號登機門",
      "hours": "24 小時",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "sg.0",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
    },
    {
      "code": "HAN",
      "terminal": "T2",
      "name": "SH Premium Lounge Ha Noi",
      "place": "出境證照查驗後，東側 4 樓，近 21、22 號登機門",
      "hours": "06:30–翌日 02:00",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "ha.0",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
    },
    {
      "code": "FRA",
      "terminal": "T1",
      "name": "LuxxLounge",
      "place": "安檢前，B、C 報到大廳之間的夾層",
      "hours": "06:30–21:30",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "fr.0",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "note": "轉機旅客需先離開管制區，請確認入境資格並預留再次安檢的時間。"
    },
    {
      "code": "FRA",
      "terminal": "T3",
      "name": "Priority Lounge",
      "place": "安檢與證照查驗後 5 樓",
      "hours": "06:15–21:15",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "fr3.0",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "餐飲、安靜區"
    },
    {
      "code": "LHR",
      "terminal": "T3",
      "name": "The Centurion Lounge",
      "place": "安檢後 A 區 2 樓",
      "hours": "05:30–21:00",
      "methods": {
        "amex": {
          "source": "axLHR.0"
        }
      },
      "features": "餐飲、酒吧、淋浴",
      "sources": [
        "LHRtime.0"
      ]
    },
    {
      "code": "LHR",
      "terminal": "T4",
      "name": "Blush Lounge by Plaza Premium Group",
      "place": "安檢後 2 樓，近 2 號登機門",
      "hours": "週一至四 07:00–10:30，週五 07:00–22:00，週六 07:00–17:30，週日 07:00–10:30、15:30–17:30",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "lh.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
    },
    {
      "code": "SFO",
      "terminal": "T2",
      "name": "The Centurion Lounge",
      "place": "安檢後 2 樓，D 登機區",
      "hours": "05:00–23:00",
      "methods": {
        "amex": {
          "source": "axSFO.1"
        }
      },
      "features": "餐飲、酒吧",
      "note": "施工期間請依機場最新指標前往。",
      "sources": [
        "sfocl.0"
      ]
    },
    {
      "code": "LAX",
      "terminal": "B 航廈",
      "name": "The Centurion Lounge",
      "place": "國際航廈安檢後，從 4 樓搭電梯至 2 樓",
      "hours": "06:00–22:00",
      "methods": {
        "amex": {
          "source": "axLAX.0"
        }
      },
      "features": "餐飲、酒吧、淋浴",
      "sources": [
        "LAXtime.1"
      ]
    },
    {
      "code": "JFK",
      "terminal": "T4",
      "name": "The Centurion Lounge",
      "place": "安檢後左轉，位於 4 樓",
      "hours": "05:00–22:00",
      "methods": {
        "amex": {
          "source": "axJFK.0"
        }
      },
      "features": "餐飲、酒吧、淋浴",
      "sources": [
        "JFKtime.0"
      ]
    }
  ]
};
