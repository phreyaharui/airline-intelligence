// Baggage examples are route and fare specific. Lounge access has its own scope.
// Each summary lists the route or fare, carry-on amount and qualification, then checked amount and qualification.
// Lounge rows list the qualifying status or fare, access conditions and guest policy. Unspecified guest limits are not zero.
// memberBags rows hold the status, one value per column, then an optional qualifier. + means additional, 共 includes the ticket.
// Checked pieces use +N 件 or 共 N 件. Keep per-piece weights and tier exceptions in pieceNote, separate from weight-based allowances.
const travel = {
  "BR": {
    "scope": "長榮自營國際線 · 一般個人機票",
    "summary": [
      "自營國際線 · 一般個人票",
      "1 件 7 kg",
      "另可帶 1 件個人物品",
      "1 或 2 件",
      "每件限 23 kg，依票種、航程而定"
    ],
    "cabin": [
      [
        "經濟艙、豪華經濟艙",
        "1 × 7 kg"
      ],
      [
        "商務艙",
        "2 × 7 kg"
      ]
    ],
    "cabinNote": "各艙等可另帶 1 件個人物品。",
    "table": [
      [
        "艙等與票種",
        "短程",
        "長程"
      ],
      [
        "經濟艙 · 輕省",
        "1 × 23 kg",
        "1 × 23 kg"
      ],
      [
        "經濟艙 · 基本",
        "1 × 23 kg",
        "2 × 23 kg"
      ],
      [
        "經濟艙 · 經典、尊寵",
        "2 × 23 kg",
        "2 × 23 kg"
      ],
      [
        "豪華經濟艙",
        "2 × 23 kg",
        "2 × 23 kg"
      ],
      [
        "商務艙",
        "2 × 32 kg",
        "2 × 32 kg"
      ]
    ],
    "checked": "亞洲區內為短程，往返美國、加拿大、歐洲、澳洲及紐西蘭為長程。",
    "memberBags": {
      "scope": "長榮、立榮自營國際線 · BR 或 B7 班號",
      "columns": [
        "經濟艙、豪經艙",
        "商務艙系列"
      ],
      "rows": [
        [
          "綠卡",
          "無加額",
          "無加額"
        ],
        [
          "銀卡",
          "+1 件",
          "+1 件"
        ],
        [
          "金卡",
          "+1 件",
          "+1 件"
        ],
        [
          "鑽石卡",
          "+1 件",
          "+1 件"
        ]
      ],
      "pieceNote": "依訂位艙等。經濟艙、豪經艙每件 23 kg，商務艙系列每件 32 kg。",
      "note": "限會員本人。商務艙系列含皇璽桂冠艙及桂冠艙。其他班號的聯營航班另依會員資格確認。",
      "sources": [
        [
          "會員禮遇",
          "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/Default.html"
        ],
        [
          "各艙等額外限重",
          "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/member-new-benefits/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.evaair.com/zh-tw/fly-prepare/baggage/free-baggage/carry-on-baggage/"
      ],
      [
        "託運行李",
        "https://www.evaair.com/zh-tw/fly-prepare/baggage/free-baggage/checked-baggage/"
      ],
      [
        "會員禮遇",
        "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/Default.html"
      ]
    ],
    "venue": "長榮航空 · 桃園四館與外站",
    "loungeRows": [
      [
        "無限萬哩遊銀卡",
        "The Club，須預訂並搭乘長榮或立榮航班",
        "免費限本人"
      ],
      [
        "無限萬哩遊金卡",
        "The Star，搭乘星盟航班",
        "1 人"
      ],
      [
        "無限萬哩遊鑽石卡",
        "The Garden，搭乘長榮、立榮或星盟航班",
        "2 人"
      ],
      [
        "其他航空的星空聯盟金卡",
        "The Star 或 The Club，搭乘星盟航班",
        "1 人，同班機"
      ],
      [
        "皇璽桂冠艙、桂冠艙、商務艙",
        "The Infinity",
        "未列明"
      ],
      [
        "星盟頭等艙、商務艙",
        "The Infinity",
        "未列明"
      ],
      [
        "銀卡 · 外站",
        "曼谷自營館不限艙等。其他外站須有豪經艙機票，或以哩程、電子憑證確認升等",
        "限本人"
      ],
      [
        "金卡 · 外站",
        "合格長榮班號及自營航班的指定館，孩童占名額",
        "1 人，同班機"
      ],
      [
        "鑽石卡 · 洛杉磯、巴黎",
        "指定星盟貴賓室，孩童占名額",
        "1 人，同班機"
      ],
      [
        "鑽石卡 · 其他外站",
        "含曼谷自營館，孩童占名額",
        "2 人，同班機"
      ]
    ],
    "loungeNote": "已具入場資格的銀卡、金卡及鑽石卡搭乘長榮航班，可視空位扣 5,000 哩，另邀 1 位同班旅客使用自營館。桃園 04:30 至 09:30 暫停扣哩攜伴，免費名額依原卡級。",
    "loungeSources": [
      [
        "會員禮遇",
        "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/Default.html"
      ],
      [
        "The Garden",
        "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-garden/"
      ],
      [
        "The Infinity",
        "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-infinity/"
      ],
      [
        "The Star",
        "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-star/"
      ],
      [
        "The Club",
        "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-club/"
      ],
      [
        "星盟航班攜伴條件",
        "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/benefit-when-flying-with-star-alliance-members-partners/"
      ],
      [
        "星盟金卡同行資格",
        "https://www.evaair.com/en-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/gold-card/"
      ],
      [
        "銀卡資格",
        "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/silver-card/"
      ],
      [
        "金卡攜伴",
        "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/gold-card/"
      ],
      [
        "鑽石卡攜伴",
        "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/diamond-card/"
      ],
      [
        "長榮曼谷館",
        "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/bangkok-international-airport/"
      ],
      [
        "北美指定貴賓室",
        "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/partner-lounges/north-america/"
      ],
      [
        "歐洲指定貴賓室",
        "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/partner-lounges/europe/"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "NH": {
    "scope": "台灣出發前往日本",
    "summary": [
      "台灣出發前往日本",
      "合計 10 kg",
      "手提 1 件＋個人物品 1 件",
      "1 或 2 件",
      "每件限 23 kg，依票種而定"
    ],
    "cabin": [
      [
        "一般旅客",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "經濟艙 Light、Value",
        "1 × 23 kg"
      ],
      [
        "經濟艙 Standard、Full Flex",
        "2 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "ANA 集團自營國際線 · 經濟艙、豪華經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Bronze",
          "+1 件"
        ],
        [
          "Platinum",
          "+1 件"
        ],
        [
          "Diamond",
          "+1 件"
        ],
        [
          "Super Flyers Card",
          "+1 件"
        ]
      ],
      "pieceNote": "國際線依艙等。經濟艙、豪經艙每件 23 kg，商務艙、頭等艙加 1 件 32 kg。",
      "note": "台日線經濟艙原含 1 件或 2 件，加贈後共 2 件或 3 件。聯營或跨航空公司行程可能不適用。",
      "sources": [
        [
          "ANA 會員託運規則",
          "https://cad.www.ana.co.jp/en/jp/amc/premium/service/priority-flight/detail/"
        ],
        [
          "青銅會員權益",
          "https://www.ana.co.jp/zh/tw/amc/premium-members/bronze-member-services/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.ana.co.jp/en/tw/travel-information/baggage-information/carry-on/"
      ],
      [
        "台灣出發票價",
        "https://cad.www.ana.co.jp/en/tw/plan-book/how-to-manage-your-booking/branded-fare/"
      ],
      [
        "託運重量",
        "https://cad.www.ana.co.jp/en/jp/guide/boarding-procedures/baggage/international/baggage-free/"
      ]
    ],
    "venue": "東京羽田國際線 · ANA 自營貴賓室",
    "loungeRows": [
      [
        "頭等艙",
        "ANA SUITE LOUNGE，同行者須搭乘 ANA 集團或星盟成員自營航班",
        "1 人"
      ],
      [
        "ANA 白金會員、Super Flyers 會員",
        "ANA LOUNGE",
        "1 人，同班機"
      ],
      [
        "ANA 鑽石會員",
        "ANA SUITE LOUNGE 或 ANA LOUNGE",
        "1 人，同班機"
      ],
      [
        "星空聯盟金卡",
        "ANA LOUNGE",
        "1 人，同班機"
      ],
      [
        "商務艙",
        "ANA LOUNGE，僅憑艙等入場",
        "限本人"
      ],
      [
        "豪華經濟艙",
        "ANA LOUNGE，限搭乘符合條件的 ANA 集團自營航班",
        "限本人"
      ],
      [
        "經濟艙付費入場",
        "限成田、羽田及檀香山出發的指定 ANA 國際線，須為 NH 班號且由全日空執飛",
        "逐人付費，隨行嬰兒免費"
      ]
    ],
    "loungeSources": [
      [
        "羽田貴賓室",
        "https://www.ana.co.jp/zh/tw/travel-information/lounges/haneda/"
      ],
      [
        "羽田攜伴條件",
        "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/hnd/"
      ],
      [
        "尊榮會員各館資格",
        "https://cad.www.ana.co.jp/en/jp/amc/premium/service/priority-flight/detail/"
      ],
      [
        "付費入場與兒童收費",
        "https://www.ana.co.jp/en/it/plan-book/additional-services/paid-lounge-access/"
      ]
    ],
    "loungeNote": "以 ANA 集團或星盟成員自營航班為例。白金、鑽石會員可依規定用哩程或升等點數兌換第 2 至 4 位同行者的入場資格。經濟艙付費入場依購買管道及訂位艙等限制，兒童同成人價，ANA SUITE LOUNGE 不適用。",
    "loungeReviewed": "2026-12-20"
  },
  "SQ": {
    "scope": "新航自營航班 · 台灣往返新加坡及美加線",
    "summary": [
      "台灣往返新加坡及美加線",
      "1 件 7 kg",
      "另可帶 1 件小手提包或筆電包",
      "台星線 25 或 30 kg",
      "台星線計總重，美加線 2 × 23 kg"
    ],
    "cabin": [
      [
        "經濟艙、優選經濟艙",
        "1 × 7 kg"
      ],
      [
        "商務艙、頭等艙、套房",
        "2 × 7 kg"
      ]
    ],
    "cabinNote": "另可帶 1 件小型手提包或筆電包，尺寸上限為 40 × 30 × 10 cm。",
    "table": [
      [
        "艙等與票種",
        "台星線",
        "美加線"
      ],
      [
        "經濟艙 · Lite、Value",
        "25 kg",
        "2 × 23 kg"
      ],
      [
        "經濟艙 · Standard、Flexi",
        "30 kg",
        "2 × 23 kg"
      ],
      [
        "優選經濟艙",
        "35 kg",
        "2 × 23 kg"
      ],
      [
        "商務艙",
        "40 kg",
        "2 × 32 kg"
      ],
      [
        "套房、頭等艙",
        "50 kg",
        "2 × 32 kg"
      ]
    ],
    "checked": "台灣往返新加坡按總重計。出發地或目的地在美國或加拿大時按件計，每件有獨立重量上限。",
    "memberBags": {
      "scope": "新航自營航班 · 美加線計件，其他航線計重（計重欄以經濟艙為例）",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "KrisFlyer 菁英銀卡",
          "+10 kg",
          "+1 件"
        ],
        [
          "KrisFlyer 菁英金卡",
          "+20 kg",
          "+1 件"
        ],
        [
          "星空聯盟金卡",
          "+20 kg",
          "+1 件"
        ],
        [
          "PPS Club",
          "+25 kg",
          "+2 件",
          "Lite、Value"
        ],
        [
          "PPS Club",
          "+30 kg",
          "+2 件",
          "Standard、Flexi"
        ],
        [
          "Solitaire PPS Club",
          "+25 kg",
          "+2 件",
          "Lite、Value"
        ],
        [
          "Solitaire PPS Club",
          "+30 kg",
          "+2 件",
          "Standard、Flexi"
        ]
      ],
      "pieceNote": "往返美加按搭乘艙等。經濟艙、優選經濟艙每件 23 kg，商務艙、頭等艙及套房每件 32 kg。",
      "note": "PPS 的託運額度為原票的兩倍。美加以外航線的經濟艙共 50 或 60 kg，優選經濟艙、商務艙、頭等艙與套房分別共 70、80、100 kg。",
      "sources": [
        [
          "新航會員託運對照",
          "https://www.singaporeair.com/zh_TW/tw/travel-info/baggage/checked-baggage/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.singaporeair.com/zh_TW/tw/travel-info/baggage/cabin-baggage/"
      ],
      [
        "託運及會員額度",
        "https://www.singaporeair.com/zh_TW/tw/travel-info/baggage/checked-baggage/"
      ]
    ],
    "venue": "新加坡樟宜機場 · 新航自營貴賓室",
    "loungeRows": [
      [
        "KrisFlyer 菁英金卡、星空聯盟金卡",
        "第 2、3 航廈 KrisFlyer Gold Lounge，搭乘新航或星盟成員自營的經濟艙、優選經濟艙",
        "1 人，同班機"
      ],
      [
        "PPS Club",
        "新航商務艙、優選經濟艙或經濟艙，可用 SilverKris 商務艙區",
        "1 人，同班機"
      ],
      [
        "Solitaire PPS Club",
        "新航商務艙、優選經濟艙或經濟艙，可用 SilverKris 頭等艙區",
        "1 人，同班機"
      ],
      [
        "新航商務艙（僅憑機票）",
        "SilverKris Lounge 商務艙區，憑商務艙機票入場",
        "限本人"
      ],
      [
        "新航頭等艙、套房",
        "The Private Room",
        "限本人"
      ],
      [
        "新航頭等艙、套房攜伴",
        "與同行者一同使用 SilverKris Lounge 頭等艙區",
        "1 人，同班機"
      ]
    ],
    "loungeSources": [
      [
        "樟宜金卡貴賓室",
        "https://www.singaporeair.com/en_UK/sg/flying-withus/before-the-flight/lounges/krisflyergold/"
      ],
      [
        "入場及攜伴對照表 · PDF",
        "https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/flying-withus/lounge/SilverKris-Lounge-and-KrisFlyer-Gold-Lounge-Access.pdf"
      ]
    ],
    "loungeNote": "以樟宜出發航班為例。商務艙旅客如另有適用會籍，可依會籍規定攜伴。由酷航執飛的聯營航班另有規定。",
    "loungeReviewed": "2026-12-20"
  },
  "TG": {
    "scope": "亞洲區內國際線 · 計件制",
    "summary": [
      "亞洲區內國際線 · 新制",
      "1 件 7 kg",
      "另帶指定物品合計限 1.5 kg",
      "1 或 2 件",
      "每件限 23 kg，依票種而定"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 7 kg"
      ],
      [
        "額外物品",
        "手提包、筆電等合計限 1.5 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Standard、Saver、哩程兌換票",
        "1 × 23 kg"
      ],
      [
        "Flex、Full Flex",
        "2 × 23 kg"
      ]
    ],
    "checked": "適用於台北往返曼谷等採新制的航班。未使用的機票須於 2025 年 11 月 25 日起開立或重開，且行程自 2026 年 3 月 2 日起出發。",
    "memberBags": {
      "scope": "泰航自營國際線 · 經濟艙、豪華經濟艙新制",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+1 件"
        ],
        [
          "Gold",
          "+1 件"
        ],
        [
          "Platinum",
          "+2 件"
        ],
        [
          "星空聯盟金卡",
          "+1 件"
        ]
      ],
      "pieceNote": "銀卡各艙等均為 23 kg。金卡（含星盟金卡）及白金卡搭豪經艙 Plus、商務艙或頭等艙每件 32 kg，其他艙等每件 23 kg。",
      "note": "2025 年 11 月 25 日起開立或重開的全未用機票，行程自 2026 年 3 月 2 日起出發採計件制。",
      "sources": [
        [
          "皇家風蘭會員託運",
          "https://www.thaiairways.com/zh-tw/content/baggage/checked-baggage/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.thaiairways.com/zh-tw/content/baggage/carry-on-baggage/"
      ],
      [
        "計件制新規",
        "https://www.thaiairways.com/zh-tw/content/news-and-announcements/piece-concept/"
      ]
    ],
    "venue": "泰航 · Royal Silk、Royal Orchid 及 Royal First Lounge",
    "loungeRows": [
      [
        "皇家風蘭金卡、白金卡、星空聯盟金卡",
        "搭乘星盟航班，可邀符合資格的同行者",
        "1 人"
      ],
      [
        "皇家商務艙",
        "憑商務艙機票入場",
        "限本人"
      ],
      [
        "皇家頭等艙",
        "曼谷 Royal First Lounge，同行者須同日搭乘星盟國際線",
        "1 人"
      ]
    ],
    "loungeSources": [
      [
        "泰航貴賓室",
        "https://www.thaiairways.com/zh-tw/content/ground-services/lounges/"
      ],
      [
        "泰航各站與入場資格",
        "https://www.thaiairways.com/en-hk/content/ground-services/lounges/"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "UA": {
    "scope": "高雄往返東京成田",
    "summary": [
      "高雄往返東京成田",
      "手提 1 件",
      "另可帶 1 件個人物品",
      "2 × 23 kg",
      "Basic Economy 另查票面"
    ],
    "cabin": [
      [
        "一般旅客",
        "手提 1 件＋個人物品 1 件"
      ]
    ],
    "cabinNote": "個人物品須能放在前方座椅下。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "一般經濟艙",
        "2 × 23 kg"
      ],
      [
        "Basic Economy",
        "依票面額度"
      ],
      [
        "商務艙",
        "2 × 32 kg"
      ]
    ],
    "memberBags": {
      "scope": "美國國內線 · United Economy",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Premier Silver",
          "共 1 件"
        ],
        [
          "Premier Gold",
          "共 2 件"
        ],
        [
          "Premier Platinum",
          "共 3 件"
        ],
        [
          "Premier 1K",
          "共 3 件"
        ]
      ],
      "pieceNote": "表列美國國內線各卡級每件限 32 kg。",
      "note": "部分國際線 Premier Gold 可託運 3 件，另有航點限制。分級件數參考 The Points Guy，跨國航線請使用聯航行李計算器。",
      "sources": [
        [
          "聯航行李計算器",
          "https://www.united.com/en/US/checked-bag-fee-calculator/my-flights"
        ],
        [
          "會員件數 · The Points Guy",
          "https://thepointsguy.com/airline/united-airlines-baggage-fees"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.united.com/en/us/fly/baggage/carry-on-bags.html"
      ],
      [
        "高雄線行李與貴賓室",
        "https://businesstravel.united.com/kaohsiung-narita"
      ],
      [
        "託運試算",
        "https://www.united.com/zh-hant/tw/checked-bag-fee-calculator/any-flights"
      ]
    ],
    "venue": "聯合航空 · Polaris 北極星貴賓室與 United Club",
    "loungeRows": [
      [
        "Polaris 標準／彈性票",
        "聯航北極星貴賓室。合格行程的出發、轉機及抵達站，含指定美國跨洲與夏威夷航班",
        "限本人"
      ],
      [
        "Polaris Base",
        "United Club。基礎票價不含北極星貴賓室",
        "限本人"
      ],
      [
        "指定夥伴長程頭等艙",
        "全日空、漢莎、瑞航。限從該站搭長程國際線出發時使用 Polaris",
        "1 人，同班機"
      ],
      [
        "指定夥伴長程商務艙",
        "全日空、紐航、ITA，及漢莎、瑞航、奧航、布魯塞爾航空合格 Basic 或 Flex。限長程國際線出發站的 Polaris",
        "限本人"
      ],
      [
        "一般合格國際商務艙",
        "United Club。聯航可於當日出發、轉機及抵達站使用，其他星盟航空限國際段出發站",
        "限本人"
      ],
      [
        "MileagePlus 金卡以上",
        "United Club。憑星盟金卡進美國境內館，須有合格的國際行程",
        "1 人，同班機"
      ],
      [
        "其他航空的星盟金卡",
        "United Club。出示會員資格及當日自該站出發的星盟承運航班登機證",
        "1 人，同班機"
      ],
      [
        "United Club 個人會籍",
        "Individual 會員，須有當日合格登機證",
        "限本人"
      ],
      [
        "United Club 全通會籍",
        "All Access 會員，須有當日合格登機證",
        "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
        "聯航單次券",
        "United Club 依現場容量受理，未滿 2 歲幼兒除外",
        "每人 1 張"
      ]
    ],
    "loungeSources": [
      [
        "高雄線行李與貴賓室",
        "https://businesstravel.united.com/kaohsiung-narita"
      ],
      [
        "長榮金卡同行規則",
        "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/benefit-when-flying-with-star-alliance-members-partners/Default.html"
      ],
      [
        "聯航入場條件",
        "https://www.united.com/en/us/fly/travel/airport/lounge-access.html"
      ],
      [
        "聯航各站位置",
        "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html"
      ],
      [
        "聯航票價方案",
        "https://united.mediaroom.com/2026-04-03-United-to-Introduce-Tiered-Fare-Categories%2C-Giving-Customers-More-Options-Across-Every-Type-of-Ticket"
      ],
      [
        "夥伴資格與攜伴",
        "https://milelion.com/2026/04/16/united-cuts-polaris-lounge-access-for-singapore-airlines-and-many-star-alliance-partners/"
      ],
      [
        "Polaris 位置與規則",
        "https://awardwallet.com/airlines/united-mileageplus/united-polaris-lounge/"
      ],
      [
        "United Club 攜伴規定",
        "https://awardwallet.com/airlines/united-mileageplus/united-club-access"
      ]
    ],
    "loungeNote": "星盟金卡、United Club 會籍或單次券都不能單獨進入 Polaris。自 2026 年 4 月 14 日起，單憑長榮或新航商務艙也不含 Polaris。轉機或抵達時仍須能進入所在管制區。"
  },
  "CI": {
    "scope": "華航自營國際線 · 一般個人機票",
    "summary": [
      "自營國際線 · 一般個人票",
      "1 件 7 kg",
      "另可帶 1 件個人物品",
      "1 或 2 件",
      "每件限 23 kg，單搭紐澳間航段例外"
    ],
    "cabin": [
      [
        "經濟艙、豪華經濟艙",
        "1 × 7 kg"
      ],
      [
        "商務艙",
        "2 × 7 kg"
      ]
    ],
    "cabinNote": "各艙等可另帶 1 件個人物品。",
    "table": [
      [
        "艙等與票種",
        "短程",
        "長程"
      ],
      [
        "經濟艙 · 特惠",
        "1 × 23 kg",
        "1 × 23 kg"
      ],
      [
        "經濟艙 · 基本",
        "1 × 23 kg",
        "2 × 23 kg"
      ],
      [
        "經濟艙 · 標準、靈活",
        "2 × 23 kg",
        "2 × 23 kg"
      ],
      [
        "豪華經濟艙",
        "2 × 28 kg",
        "2 × 28 kg"
      ],
      [
        "商務艙",
        "2 × 32 kg",
        "2 × 32 kg"
      ]
    ],
    "checked": "短程指亞洲區內，長程指美國、加拿大、歐洲及紐澳航線。單獨搭乘澳洲與紐西蘭之間的航段適用下表。",
    "memberBags": {
      "scope": "華航、華信自營國際線 · 華夏哩程酬賓計畫",
      "columns": [
        "經濟艙",
        "豪經艙",
        "商務艙"
      ],
      "rows": [
        [
          "華夏卡",
          "無加額",
          "無加額",
          "無加額"
        ],
        [
          "金卡",
          "+1 件",
          "+1 件",
          "+1 件"
        ],
        [
          "翡翠卡",
          "+1 件",
          "+1 件",
          "+1 件"
        ],
        [
          "晶鑽卡",
          "+2 件",
          "+2 件",
          "+2 件"
        ]
      ],
      "pieceNote": "依搭乘艙等。經濟艙 23 kg、豪經艙 28 kg、商務艙 32 kg。",
      "note": "例如晶鑽卡搭豪經艙，原含 2 件再加 2 件，共 4 件，每件限 28 kg。",
      "sources": [
        [
          "託運及會員額度",
          "https://www.china-airlines.com/tw/zh/prepare-for-the-fly/information/baggage/checked-baggage"
        ]
      ]
    },
    "bagSources": [
      [
        "隨身行李",
        "https://www.china-airlines.com/tw/zh/prepare-for-the-fly/information/baggage/carry-on-baggage"
      ],
      [
        "託運及會員額度",
        "https://www.china-airlines.com/tw/zh/prepare-for-the-fly/information/baggage/checked-baggage"
      ]
    ],
    "exception": [
      [
        "紐澳間單獨搭乘",
        "免費託運"
      ],
      [
        "經濟艙 · 特惠、基本",
        "0 件"
      ],
      [
        "經濟艙 · 標準、靈活",
        "1 × 23 kg"
      ]
    ],
    "venue": "華航自營與合作貴賓室 · 國際線",
    "loungeRows": [
      [
        "華夏卡",
        "5,000 哩兌換商務區 1 次，限指定自營貴賓室",
        "限本人"
      ],
      [
        "金卡",
        "華航或華信自營國際線",
        "免費限本人"
      ],
      [
        "翡翠卡",
        "華航或華信自營國際線",
        "1 人"
      ],
      [
        "晶鑽卡",
        "華航或華信自營國際線，自營貴賓室",
        "2 人"
      ],
      [
        "晶鑽卡",
        "華航或華信自營國際線，非自營貴賓室",
        "1 人"
      ],
      [
        "金卡、翡翠卡、晶鑽卡",
        "另邀親友進商務區，依現場容量受理",
        "每人 5,000 哩"
      ],
      [
        "翡翠卡、晶鑽卡",
        "另邀親友進專屬區，限設有該區的自營館",
        "每人 10,000 哩"
      ],
      [
        "天合聯盟 Elite Plus",
        "桃園機場，須符合聯盟入場條件",
        "未列明"
      ],
      [
        "商務艙",
        "桃園機場，憑艙等入場",
        "未列明"
      ]
    ],
    "loungeNote": "扣哩適用桃園、高雄、曼谷、東京成田及舊金山自營館。會員與受邀人皆須搭乘當日華航或華信自營國際線出境。當天到館申請，視容量受理。未滿 2 歲同行嬰兒免扣哩，滿 2 歲比照成人。",
    "loungeSources": [
      [
        "桃園貴賓室",
        "https://www.china-airlines.com/tw/zh/about-china-airlines/media/news/20180906.html"
      ],
      [
        "會員禮遇",
        "https://www.china-airlines.com/tw/zh/member/planning/introduction/membership-benefits.html"
      ],
      [
        "哩程兌換",
        "https://www.china-airlines.com/tw/zh/member/miles/redeem/airport-and-in-flight-services.html"
      ],
      [
        "華航各機場與貴賓室",
        "https://www.china-airlines.com/us/zh/prepare-for-the-fly/information/airport-and-vip-lounge"
      ],
      [
        "舊金山機場",
        "https://www.flysfo.com/passengers/shop-dine-relax/lounges"
      ],
      [
        "成田機場",
        "https://www.narita-airport.jp/en/service/lounge/airport/"
      ],
      [
        "曼谷機場",
        "https://suvarnabhumi.airportthai.co.th/service/facility/detail/230"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "AF": {
    "scope": "法航自營經濟艙",
    "summary": [
      "自營經濟艙",
      "Basic 僅含小包",
      "可加購登機箱，合計限 12 kg",
      "通常 0 或 1 件",
      "每件限 23 kg，部分航線另加 1 件"
    ],
    "cabin": [
      [
        "Basic",
        "僅座椅下小包 1 件"
      ],
      [
        "加購登機箱",
        "1 件，含小包合計限 12 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "一般票種",
        "通常 0 或 1 件，每件限 23 kg"
      ]
    ],
    "checked": "每件三邊合計上限為 158 cm。部分航線可多帶 1 件，請核對電子機票。",
    "memberBags": {
      "scope": "法航、荷航自營經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+1 件"
        ],
        [
          "Gold",
          "+1 件"
        ],
        [
          "Platinum",
          "+2 件"
        ],
        [
          "Ultimate",
          "+2 件"
        ]
      ],
      "pieceNote": "依搭乘艙等。經濟艙、豪經艙每件 23 kg，商務艙每件 32 kg。",
      "note": "依搭機日的 Flying Blue 卡級計算。限法航或荷航銷售並執飛的航班，其他天合聯盟航班另查。",
      "carry": "Flying Blue 金卡以上，Basic 可免費帶 1 件登機箱。",
      "sources": [
        [
          "法航與荷航會員額外託運",
          "https://www.klm.com/information/baggage/extra-oversized-overweight-baggage"
        ],
        [
          "Flying Blue 卡級與件數",
          "https://www.klm.com/information/flying-blue/program/benefits"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://wwws.airfrance.fr/en/information/bagages/bagage-cabine-soute"
      ],
      [
        "託運行李",
        "https://wwws.airfrance.us/information/legal/us-regulation"
      ]
    ],
    "venue": "出發航廈 · 法航貴賓室",
    "loungeRows": [
      [
        "Flying Blue 金卡、白金卡",
        "受邀者須同搭法航、荷航或天合聯盟航班，一同報到，視座位而定",
        "1 人"
      ],
      [
        "Flying Blue Ultimate",
        "符合入場條件時可免費攜伴",
        "最多 8 人"
      ],
      [
        "商務艙 Standard、Flex",
        "票價含本人入場",
        "限本人"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室",
        "https://wwws.airfrance.us/information/prepare/salons"
      ]
    ]
  },
  "KL": {
    "scope": "荷航經濟艙",
    "summary": [
      "荷航經濟艙",
      "依票種而定",
      "Basic 僅小包，其餘兩件合計 12 kg",
      "通常 0 或 1 件",
      "Standard、Flex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Basic",
        "僅座椅下小包 1 件"
      ],
      [
        "Light、Standard、Flex",
        "小包與登機箱各 1 件，合計 12 kg"
      ]
    ],
    "cabinNote": "Basic 可加購登機箱。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic、Light",
        "不含託運"
      ],
      [
        "Standard、Flex",
        "1 × 23 kg"
      ]
    ],
    "checked": "每件三邊合計上限為 158 cm，部分航線另有加贈。",
    "memberBags": {
      "scope": "法航、荷航自營經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+1 件"
        ],
        [
          "Gold",
          "+1 件"
        ],
        [
          "Platinum",
          "+2 件"
        ],
        [
          "Ultimate",
          "+2 件"
        ]
      ],
      "pieceNote": "依搭乘艙等。經濟艙、豪經艙每件 23 kg，商務艙每件 32 kg。",
      "note": "依搭機日的 Flying Blue 卡級計算。限法航或荷航銷售並執飛的航班，其他天合聯盟航班另查。",
      "sources": [
        [
          "法航與荷航會員額外託運",
          "https://www.klm.com/information/baggage/extra-oversized-overweight-baggage"
        ],
        [
          "Flying Blue 卡級與件數",
          "https://www.klm.com/information/flying-blue/program/benefits"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.klm.com.tw/information/baggage/hand-baggage-allowance"
      ],
      [
        "託運行李",
        "https://www.klm.com.tw/information/baggage/checked-baggage-allowance"
      ]
    ],
    "venue": "阿姆斯特丹史基浦 · Crown Lounge",
    "loungeRows": [
      [
        "Flying Blue 銀卡",
        "預購享七五折",
        "未列明"
      ],
      [
        "Flying Blue 金卡、白金卡",
        "會員可免費攜伴",
        "1 人，同班機"
      ],
      [
        "Flying Blue Ultimate",
        "會員可邀同班機旅客",
        "最多 8 人"
      ],
      [
        "天合聯盟 Elite Plus",
        "同日轉機時，於起飛前 3 小時內入場",
        "1 人，同班機"
      ],
      [
        "商務艙 Standard、Flex",
        "憑艙等及票種入場",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "皇冠貴賓室",
        "https://www.klm.com/information/airport/crown-lounges"
      ]
    ],
    "loungeNote": "適用於搭乘荷航自營航班或天合聯盟執飛的國際線，限出發或轉機當日。"
  },
  "DL": {
    "scope": "美國國內線 · Delta Main",
    "summary": [
      "美國國內線 · Delta Main",
      "手提 1 件",
      "另可帶 1 件個人物品",
      "首件起收費",
      "每件限 23 kg"
    ],
    "cabin": [
      [
        "Delta Main",
        "手提 1 件＋個人物品 1 件"
      ]
    ],
    "cabinNote": "手提行李限 56 × 35 × 23 cm，三邊合計不超過 114 cm。個人物品須能放在前方座椅下。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Delta Main",
        "首件起收費，每件標準上限 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "美國與加拿大境內及兩地之間 · Delta Main、Comfort",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "共 1 件"
        ],
        [
          "Gold",
          "共 2 件"
        ],
        [
          "Platinum",
          "共 3 件"
        ],
        [
          "Diamond",
          "共 3 件"
        ]
      ],
      "pieceNote": "表列美國、加拿大境內及兩地之間的航班，每件限 32 kg。",
      "note": "同艙等從美國、加拿大往返其他國際目的地，各級 Medallion 會員可在原票額度外加 1 件 23 kg。Delta First、Delta One 則共 3 件，每件 32 kg，部分航線有限制。",
      "sources": [
        [
          "Medallion 託運表",
          "https://www.delta.com/intl/en/baggage/checked-baggage/medallion-baggage-allowance"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.delta.com/global/en/baggage/carry-on-baggage"
      ],
      [
        "託運行李",
        "https://www.delta.com/us/en/baggage/overview"
      ]
    ],
    "venue": "Delta Sky Club",
    "loungeRows": [
      [
        "達美金卡、白金卡、鑽石卡",
        "當日國際線搭乘 Premium Select、Delta One 或夥伴對應艙等",
        "1 人，亦須搭乘合格艙等"
      ],
      [
        "其他天合聯盟航空公司的 Elite Plus",
        "當日合格國際線或銜接該航班的美國國內線",
        "1 人"
      ],
      [
        "純美國國內行程",
        "不適用上述會員禮遇",
        "不適用"
      ]
    ],
    "loungeSources": [
      [
        "Delta Sky Club",
        "https://www.delta.com/us/en/delta-sky-club/access"
      ],
      [
        "Delta One Lounge",
        "https://www.delta.com/us/en/delta-sky-club/delta-one-lounge"
      ],
      [
        "達美各站貴賓室",
        "https://www.delta.com/us/en/delta-sky-club/locations"
      ]
    ],
    "loungeNote": "以上為 Delta Sky Club 規則。Delta One Lounge 另核對當日票種，國際夥伴貴賓室依各站規定。",
    "loungeReviewed": "2026-12-20"
  },
  "VN": {
    "scope": "台灣出發前往越南",
    "summary": [
      "台灣出發前往越南",
      "合計 10 kg",
      "手提 1 件＋個人物品 1 件",
      "1 × 23 kg",
      "含 Super Lite"
    ],
    "cabin": [
      [
        "經濟艙",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Flex、Classic、Lite、Super Lite",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "越南航空自營航班 · Lotusmiles",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "依票面"
        ],
        [
          "Titanium",
          "+1 件"
        ],
        [
          "Gold",
          "+1 件"
        ],
        [
          "Platinum",
          "+2 件"
        ],
        [
          "Million Miler",
          "+2 件"
        ]
      ],
      "pieceNote": "各卡級加贈件數不同，額外行李一律每件 23 kg。",
      "note": "優先行李服務與額外件數分開認定。",
      "sources": [
        [
          "越航各卡級禮遇",
          "https://www.vietnamairlines.com/tw/zh-tw/lotusmiles/member-benefits/tier-benefits-eligibility"
        ],
        [
          "越航會員加贈件數與限重",
          "https://www.vietnamairlines.com/mo/en/travel-information/baggage/baggage-allowance-checked-baggage"
        ]
      ]
    },
    "bagSources": [
      [
        "台灣出發票價與行李",
        "https://www.vietnamairlines.com/vn/en/buy-tickets-other-products/fare-conditions/fare-types/fare-TW-eco"
      ]
    ],
    "venue": "越航 · 指定蓮花或合作貴賓室",
    "loungeRows": [
      [
        "Lotusmiles 金卡",
        "搭乘越航自營航班，僅憑會籍的免費攜伴",
        "未列明"
      ],
      [
        "Lotusmiles 白金卡",
        "搭乘越航自營航班，受邀者須搭越航或天合聯盟航班",
        "1 人"
      ],
      [
        "商務艙",
        "搭乘越航自營航班",
        "未列明"
      ],
      [
        "Lotusmiles 百萬哩會員",
        "搭乘越航自營航班，同行者須搭越航或天合聯盟航班",
        "越南境內 3 人，境外 1 人"
      ],
      [
        "Lotusmiles 扣哩攜伴",
        "越南境內指定商務貴賓室，限 VN 班號且由越航、VASCO 或太平洋航空執飛",
        "每次金卡、白金卡 1 人，百萬哩 3 人，須同班機"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室與攜伴",
        "https://www.vietnamairlines.com/us/en/travel-information/airports-transit/lotus-lounge/"
      ],
      [
        "越南境內扣哩攜伴",
        "https://www.vietnamairlines.com/us/en/lotusmiles/redeem-mile/other-redemption/business-lounge"
      ]
    ],
    "loungeNote": "扣哩攜伴與免費名額分開計算。受讓人名單內每人國內線 2,500 哩、國際線 4,500 哩，名單外加收 20%。",
    "loungeReviewed": "2026-12-20"
  },
  "CX": {
    "scope": "台灣往返香港",
    "summary": [
      "台灣往返香港",
      "合計 7 kg",
      "手提 1 件＋個人物品 1 件",
      "1 或 2 件",
      "每件限 23 kg，依票種而定"
    ],
    "cabin": [
      [
        "一般經濟艙",
        "手提 1 件＋個人物品 1 件，合計 7 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "輕便",
        "1 × 23 kg"
      ],
      [
        "標準、彈性",
        "2 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "國泰自營台港線 · 經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "銀卡",
          "依票面"
        ],
        [
          "金卡",
          "+1 件"
        ],
        [
          "鑽石卡",
          "+1 件"
        ],
        [
          "寰宇一家 Sapphire",
          "+1 件",
          "限符合資格的票種"
        ],
        [
          "寰宇一家 Emerald",
          "+1 件"
        ]
      ],
      "pieceNote": "台港線金卡、鑽石卡及寰宇一家 Emerald 依艙等與票種。經濟艙、豪經艙每件 23 kg，商務艙、頭等艙每件 32 kg。Sapphire 適用票種限 23 kg。",
      "note": "金卡、鑽石卡搭經濟艙輕便票共 2 件，標準或彈性票共 3 件。其他航空的 Sapphire 限輕便票、哩程兌換票或原含 1 件的團體旅遊票。",
      "carry": "銀卡及金卡每人共 10 kg，鑽石卡每人共 15 kg，均含小型隨身物品。",
      "sources": [
        [
          "國泰託運條款 B · 第 8 頁",
          "https://www.cathaypacific.com/content/dam/cx/legal-and-privacy/cx-et-conditions-of-contracts-notices.pdf#page=8"
        ]
      ]
    },
    "bagSources": [
      [
        "隨身行李與會員額度",
        "https://www.cathaypacific.com/content/dam/cx/legal-and-privacy/cx-et-conditions-of-contracts-notices.pdf#page=5"
      ],
      [
        "經濟艙票價",
        "https://www.cathaypacific.com/cx/zh_TW/book-a-trip/book-flights/new-economy-fares.html"
      ]
    ],
    "venue": "國泰自營商務艙貴賓室",
    "loungeRows": [
      [
        "國泰銀卡",
        "國泰銷售且執飛的航班",
        "限本人"
      ],
      [
        "國泰金卡",
        "國泰或寰宇一家成員銷售且執飛的航班",
        "1 人"
      ],
      [
        "國泰鑽石卡",
        "國泰或寰宇一家成員銷售且執飛的航班",
        "2 人"
      ]
    ],
    "loungeNote": "同行者須在同一筆訂位，或同日搭乘相同航線，並與會員一起入場。符合資格且年滿 18 歲的會員攜帶未滿 2 歲孩童，不計入攜伴名額。",
    "loungeSources": [
      [
        "會員與攜伴條款",
        "https://www.cathaypacific.com/content/dam/cx/membership/tncs/cathay-membership-programme-tncs-20260817_en.pdf#page=9"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "JL": {
    "scope": "日航自營國際線",
    "summary": [
      "日航自營國際線",
      "合計 10 kg",
      "手提 1 件＋個人物品 1 件",
      "2 × 23 kg",
      "經濟艙、豪華經濟艙"
    ],
    "cabin": [
      [
        "國際線",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ]
    ],
    "cabinNote": "個人物品須能放在前方座椅下。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "經濟艙、豪華經濟艙",
        "2 × 23 kg"
      ],
      [
        "商務艙、頭等艙",
        "3 × 32 kg"
      ]
    ],
    "memberBags": {
      "scope": "日航集團 · 國內普通席計重，國際經濟艙與豪華經濟艙計件",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Crystal",
          "+10 kg",
          "共 3 件",
          "未持 JGC"
        ],
        [
          "Sapphire",
          "+20 kg",
          "共 3 件"
        ],
        [
          "JGC Premier",
          "+20 kg",
          "共 3 件"
        ],
        [
          "Diamond",
          "+20 kg",
          "共 3 件"
        ],
        [
          "JAL Global Club",
          "+20 kg",
          "共 3 件"
        ]
      ],
      "pieceNote": "搭乘國際線經濟艙或豪華經濟艙時，未持 JGC 的 Crystal 會員每件限 23 kg，其他表列會員每件限 32 kg。",
      "note": "表列卡級搭乘國際線商務艙或頭等艙共 4 件，每件限 32 kg。限會員本人，行李直掛其他航空公司的航段時不適用。",
      "sources": [
        [
          "日航各級託運額度",
          "https://www.jal.co.jp/jp/en/jalmile/flyon/status-service/airport/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.jal.co.jp/jp/en/inter/baggage/inflight/index.html"
      ],
      [
        "託運行李",
        "https://www.jal.co.jp/tw/zhtw/inter/baggage/checked/index.html"
      ]
    ],
    "venue": "東京成田、羽田國際線 · 日航自營貴賓室",
    "loungeRows": [
      [
        "JMB Crystal",
        "單憑此卡級無法使用出發貴賓室",
        "不適用"
      ],
      [
        "JMB Sapphire、JAL Global Club",
        "Sakura Lounge",
        "1 人"
      ],
      [
        "JGC Premier、JMB Diamond",
        "JAL First Class Lounge 或 Sakura Lounge",
        "1 人"
      ],
      [
        "頭等艙",
        "可使用頭等艙貴賓室",
        "1 人，同班機"
      ],
      [
        "商務艙",
        "Sakura Lounge，僅憑機票",
        "限本人"
      ],
      [
        "豪華經濟艙",
        "Sakura Lounge，機場當日升等及他航執飛共掛航班除外",
        "限本人"
      ],
      [
        "經濟艙 Flex Y",
        "Sakura Lounge，飛往首爾、關島除外",
        "限本人"
      ]
    ],
    "loungeSources": [
      [
        "成田櫻花貴賓室",
        "https://www.jal.co.jp/jp/en/inter/service/lounge/nrt/sakura/index.html"
      ],
      [
        "國際線會員入場資格",
        "https://www.jal.co.jp/jp/en/inter/service/lounge/member/eligibility.html"
      ],
      [
        "日本出發各艙等資格",
        "https://www.jal.co.jp/jp/ja/inter/service/lounge/member/class.html"
      ],
      [
        "羽田櫻花貴賓室",
        "https://www.jal.co.jp/ja-jp/jal-experience/lounge/hnd-sakura.html"
      ]
    ],
    "loungeNote": "以上以日航自營航班為例。符合資格的會員可另用貴賓室使用券邀請第 2、3 位同行者進入 Sakura Lounge，頭等艙貴賓室不適用此券。",
    "loungeReviewed": "2026-12-20"
  },
  "BA": {
    "scope": "英航自營經濟艙",
    "summary": [
      "英航自營經濟艙",
      "登機箱 1 件",
      "另可帶 1 件座椅下小包",
      "1 × 23 kg",
      "Basic 不含託運"
    ],
    "cabin": [
      [
        "登機箱",
        "1 件，56 × 45 × 25 cm"
      ],
      [
        "座椅下小包",
        "1 件，40 × 30 × 15 cm"
      ]
    ],
    "cabinNote": "登機箱原則上須能自行放入上方行李櫃。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic",
        "不含託運"
      ],
      [
        "一般含行李票價",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "英航自營經濟艙 · 含託運行李票價",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Bronze",
          "依票面"
        ],
        [
          "Silver",
          "共 2 件"
        ],
        [
          "Gold",
          "共 2 件"
        ]
      ],
      "pieceNote": "表列含託運行李的經濟艙票價，Silver、Gold 每件限 32 kg。Bronze 依票面額度。",
      "note": "同筆訂位的同行旅客也適用，Basic、團體訂位與未佔位嬰兒除外。豪華經濟艙與商務艙的 Silver 可託運 2 件，Gold 通常為 3 件，每件 32 kg。部分航線豪華經濟艙限 2 件。",
      "sources": [
        [
          "英航各艙等會員額度",
          "https://www.britishairways.com/content/en/information/baggage-essentials"
        ],
        [
          "英航各卡級適用票價",
          "https://www.britishairways.com/content/the-british-airways-club/about-the-club/tiers-and-benefits/compare-the-tiers"
        ]
      ]
    },
    "bagSources": [
      [
        "手提與託運",
        "https://www.britishairways.com/content/en/information/baggage-essentials"
      ],
      [
        "銀卡行李權益",
        "https://www.britishairways.com/content/en/us/the-british-airways-club/about-the-club/tiers-and-benefits/silver-benefits"
      ]
    ],
    "venue": "英航 · 指定貴賓室",
    "loungeRows": [
      [
        "英航銀卡、金卡",
        "搭乘英航或寰宇一家成員執飛的定期航班，受邀者也須搭英航或聯盟航班",
        "1 人"
      ]
    ],
    "loungeNote": "Concorde Room 另有入場門檻。",
    "loungeSources": [
      [
        "貴賓室",
        "https://www.britishairways.com/content/the-british-airways-club/about-the-club/tiers-and-benefits/lounge-access"
      ]
    ]
  },
  "QR": {
    "scope": "亞洲往返杜哈經濟艙",
    "summary": [
      "亞洲往返杜哈",
      "1 件 7 kg",
      "另可帶小手袋或小公事包",
      "總重 20–35 kg",
      "單件限 32 kg"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 7 kg，50 × 37 × 25 cm"
      ],
      [
        "額外物品",
        "小手袋或小公事包"
      ]
    ],
    "cabinNote": "單獨攜帶的筆電包會占用手提額度。",
    "table": [
      [
        "票種",
        "亞洲往返杜哈",
        "非洲或美洲"
      ],
      [
        "Lite",
        "總重 20 kg",
        "1 × 23 kg"
      ],
      [
        "Classic",
        "總重 25 kg",
        "2 × 23 kg"
      ],
      [
        "Convenience",
        "總重 30 kg",
        "2 × 23 kg"
      ],
      [
        "Comfort",
        "總重 35 kg",
        "2 × 23 kg"
      ]
    ],
    "checked": "亞洲往返杜哈採計重制，單件不得超過 32 kg。往返非洲或美洲改採計件制。",
    "memberBags": {
      "scope": "Privilege Club · 卡達航空自營航班",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+15 kg",
          "+1 件"
        ],
        [
          "Gold",
          "+20 kg",
          "+1 件"
        ],
        [
          "Platinum",
          "+25 kg",
          "+2 件"
        ]
      ],
      "pieceLabel": "依機票艙等",
      "pieceNote": "往返非洲或美洲，依機票艙等。經濟艙每件 23 kg，商務艙、頭等艙每件 32 kg。",
      "note": "亞洲往返杜哈採計重制。與其他寰宇一家成員聯程時，請另查聯盟規則。",
      "sources": [
        [
          "卡達航空會員行李",
          "https://www.qatarairways.com/en/Privilege-Club/member_benefits.html"
        ]
      ]
    },
    "bagSources": [
      [
        "手提與託運",
        "https://www.qatarairways.com/en/baggage/allowance.html"
      ]
    ],
    "venue": "卡達航空 · 杜哈與指定機場貴賓室",
    "loungeRows": [
      [
        "Privilege Club 銀卡",
        "指定貴賓室，另有杜哈同行券每年 2 張",
        "限本人"
      ],
      [
        "Privilege Club 金卡",
        "指定貴賓室，另有杜哈同行券每年 4 張",
        "1 人"
      ],
      [
        "Privilege Club 白金卡",
        "指定貴賓室，另有杜哈同行券每年 5 張",
        "2 人"
      ],
      [
        "Premium Lounge",
        "仍須持符合資格的機票",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "會員與貴賓室",
        "https://www.qatarairways.com/en/Privilege-Club/member_benefits.html"
      ],
      [
        "各級會籍與杜哈同行券",
        "https://www.qatarairways.com/en-qa/Privilege-Club/member_benefits.html"
      ]
    ],
    "loungeNote": "以會籍攜伴或兌換杜哈同行券時，雙方均須搭乘卡達航空銷售且執飛的航班，起飛時間相差不得超過 3 小時。使用同行券時會員須在場。Premium Lounge 另有票種限制。"
  },
  "QF": {
    "scope": "澳洲往返亞洲 · 經濟艙",
    "summary": [
      "澳洲往返亞洲",
      "1 件 7 kg",
      "可另帶個人物品，印度出發除外",
      "總重 30 kg",
      "件數不限，單件限 32 kg"
    ],
    "cabin": [
      [
        "一般航線",
        "1 件 7 kg，另可帶 1 件個人物品"
      ],
      [
        "印度出發",
        "僅 1 件 7 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "一般經濟艙",
        "總重 30 kg，件數不限"
      ]
    ],
    "checked": "單件不得超過 32 kg。",
    "memberBags": {
      "scope": "澳航自營國際線經濟艙 · 南北美洲計件，其他航線計重",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "共 42 kg",
          "共 3 件"
        ],
        [
          "Gold",
          "共 46 kg",
          "共 3 件"
        ],
        [
          "Platinum",
          "共 50 kg",
          "共 3 件"
        ],
        [
          "Platinum One",
          "共 50 kg",
          "共 3 件"
        ]
      ],
      "pieceNote": "南北美洲航線每件限 32 kg。其他航線按總重計算，單件仍不得超過 32 kg。",
      "note": "非美洲航線的豪華經濟艙、商務艙總額比表列多 10 kg，頭等艙多 20 kg。南北美洲航線的白金及 Platinum One 會員搭乘商務艙或頭等艙共 4 件。",
      "sources": [
        [
          "澳航國際線會員託運總額",
          "https://www.qantas.com/en-tw/baggage/checked"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.qantas.com/en-tw/baggage/carry-on"
      ],
      [
        "託運行李",
        "https://www.qantas.com/en-tw/baggage/checked"
      ],
      [
        "金卡權益",
        "https://www.qantas.com/en-tw/frequent-flyer/status-tiers/gold"
      ]
    ],
    "venue": "澳洲航空 · 國內線與國際線貴賓室",
    "loungeRows": [
      [
        "澳航金卡",
        "國際商務艙貴賓室，搭乘當日 QF 自營國際線",
        "成人 1 人，另最多 2 名兒童"
      ],
      [
        "澳航 Platinum",
        "澳航國際線貴賓室，持 QF 班號機票",
        "成人 1 人，另最多 2 名兒童"
      ],
      [
        "澳航 Platinum One",
        "澳航國際線貴賓室，持 QF 班號機票",
        "成人 1 人，另最多 2 名兒童"
      ]
    ],
    "loungeNote": "兒童限 4 至 17 歲。成人同行者須搭乘同日符合該卡級規定的航班，適用的合作航空公司依卡級而異。",
    "loungeSources": [
      [
        "金卡權益",
        "https://www.qantas.com/en-tw/frequent-flyer/status-tiers/gold"
      ],
      [
        "貴賓室同行規則",
        "https://www.qantas.com/en-tw/frequent-flyer/status-tiers/gold/lounge-access"
      ],
      [
        "Platinum 攜伴",
        "https://www.qantas.com/en-au/frequent-flyer/status-tiers/platinum/lounge-access"
      ],
      [
        "Platinum One 攜伴",
        "https://www.qantas.com/en-au/frequent-flyer/status-tiers/platinum-one/lounge-access"
      ],
      [
        "澳航入場及攜伴規則",
        "https://www.qantas.com/en-sg/at-the-airport/lounges/access"
      ],
      [
        "Qantas Club",
        "https://www.qantas.com/en-tw/at-the-airport/lounges/qantas-club/access"
      ],
      [
        "寰宇一家攜伴條款",
        "https://www.oneworld.com/airport-lounges"
      ]
    ],
    "loungeReviewed": "2026-12-21"
  },
  "JX": {
    "scope": "星宇自營國際線 · 一般個人機票",
    "summary": [
      "自營國際線 · 一般個人票",
      "1 件 7 kg",
      "另可帶 1 件個人物品",
      "1 或 2 件",
      "每件限 23 kg，依票種、航程而定"
    ],
    "cabin": [
      [
        "經濟艙、豪華經濟艙",
        "1 × 7 kg"
      ],
      [
        "商務艙、頭等艙",
        "2 件合計 14 kg，單件限 10 kg"
      ]
    ],
    "cabinNote": "各艙等可另帶 1 件個人物品。",
    "table": [
      [
        "艙等與票種",
        "短程",
        "長程"
      ],
      [
        "經濟艙 · 限量",
        "1 × 23 kg",
        "1 × 23 kg"
      ],
      [
        "經濟艙 · 超值",
        "1 × 23 kg",
        "2 × 23 kg"
      ],
      [
        "經濟艙 · 基本、全額",
        "2 × 23 kg",
        "2 × 23 kg"
      ],
      [
        "豪華經濟艙",
        "2 × 23 kg",
        "2 × 23 kg"
      ],
      [
        "商務艙",
        "2 × 32 kg",
        "2 × 32 kg"
      ],
      [
        "頭等艙",
        "3 × 32 kg",
        "3 × 32 kg"
      ]
    ],
    "checked": "票種對照為限量（LIMITED）、超值（SAVING）、基本（BASIC）與全額（FULL）。",
    "memberBags": {
      "scope": "星宇自營航班 · COSMILE 會員本人",
      "columns": [
        "經濟艙、豪經艙",
        "商務艙、頭等艙"
      ],
      "rows": [
        [
          "TRAVELER",
          "無加額",
          "無加額"
        ],
        [
          "ADVENTURER",
          "+1 件",
          "+1 件"
        ],
        [
          "EXPLORER",
          "+1 件",
          "+1 件"
        ],
        [
          "INSIGHTER",
          "+1 件",
          "+1 件"
        ]
      ],
      "pieceNote": "按艙等查每件上限。經濟艙、豪經艙 23 kg，商務艙、頭等艙 32 kg。",
      "note": "訂位、開票時請輸入會員卡號，依搭機日卡級認定。團體票也適用，同行者的優先提領禮遇不含額外件數。",
      "sources": [
        [
          "COSMILE 會員手冊 · PDF",
          "https://webassets2.starlux-airlines.com/zh-TW/Images/COSMILE%20Manual%28zh-TW%29_651%29_tcm5-15727.pdf#page=14"
        ],
        [
          "各艙等單件限重",
          "https://www.starlux-airlines.com/zh-TW/check-in-fly/baggage-information/general/checked-baggage/weight-and-dimension-restrictions-for-each-checked-baggage"
        ]
      ]
    },
    "bagSources": [
      [
        "票價產品",
        "https://www.starlux-airlines.com/zh-TW/booking/product/fare-product"
      ],
      [
        "中英文票種對照 · PDF",
        "https://webassets2.starlux-airlines.com/zh-TW/Images/COSMILE%20Manual%28zh-TW%29_651%29_tcm5-15727.pdf#page=12"
      ],
      [
        "手提行李規格 · PDF",
        "https://webassets2.starlux-airlines.com/zh-TW/Images/JX-JX1-20260302_tcm5-7082.pdf#page=31"
      ],
      [
        "COSMILE 會員手冊 · PDF",
        "https://webassets2.starlux-airlines.com/zh-TW/Images/COSMILE%20Manual%28zh-TW%29_651%29_tcm5-15727.pdf#page=14"
      ]
    ],
    "venue": "星宇航空 · 桃園、台中、高雄與外站合作館",
    "loungeRows": [
      [
        "TRAVELER",
        "入門會籍未含入場資格",
        "不適用"
      ],
      [
        "ADVENTURER",
        "享額外行李額度，未含入場資格",
        "不適用"
      ],
      [
        "EXPLORER",
        "桃園自營館；2027/1/1 起亦含台中、高雄",
        "1 人及未滿 13 歲孩童"
      ],
      [
        "INSIGHTER",
        "桃園自營館；2027/1/1 起亦含台中、高雄",
        "2 人及未滿 13 歲孩童"
      ],
      [
        "頭等艙、商務艙",
        "桃園自營館憑艙等；台中及高雄依商務艙資格（高雄 2027/1/1 開航）",
        "高雄商務艙同行者視空間可自費"
      ],
      [
        "EXPLORER",
        "外站非自營貴賓室",
        "僅未滿 13 歲孩童"
      ],
      [
        "INSIGHTER",
        "外站非自營貴賓室",
        "1 人及未滿 13 歲孩童"
      ],
      [
        "台中出發（至 2026/12/31）",
        "商務艙可入場；EXPLORER 或 INSIGHTER 按原公告使用指定餐飲券",
        "依當站確認"
      ]
    ],
    "loungeNote": "限星宇實際營運航班，同行者須與會員搭同一航班。自 2027/1/1 起，COSMILE 7.0.0 擴大自營館會員適用至台中、高雄，舊站頁與新制不一致時請依生效日期及現場安排。",
    "loungeSources": [
      [
        "桃園第二航廈",
        "https://www.starlux-airlines.com/zh-TW/check-in-fly/travel-information/airport-and-transportation/taiwan/taoyuan-international-airport-t2"
      ],
      [
        "COSMILE 會員手冊 · PDF",
        "https://webassets2.starlux-airlines.com/zh-TW/Images/COSMILE%20Manual%28zh-TW%29_651%29_tcm5-15727.pdf#page=14"
      ],
      [
        "台中機場",
        "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/taiwan/taichung"
      ],
      [
        "桃園第一航廈",
        "https://www.starlux-airlines.com/zh-TW/check-in-fly/travel-information/airport-and-transportation"
      ],
      [
        "COSMILE 會員規則",
        "https://webassets2.starlux-airlines.com/zh-TW/Images/COSMILE%20Manual%28zh-TW%29_651%29_tcm5-15727.pdf#page=15"
      ],
      [
        "高雄機場",
        "https://www.starlux-airlines.com/zh-TW/check-in-fly/travel-information/airport-and-transportation/taiwan/kaohsiung"
      ],
      [
        "COSMILE 7.0.0 卡級禮遇",
        "https://webassets2.starlux-airlines.com/zh-TW/Images/COSMILE%20Program_zh_700_tcm5-17657.pdf#page=15"
      ],
      [
        "COSMILE 自營館新制生效日",
        "https://webassets2.starlux-airlines.com/zh-TW/Images/COSMILE%20Program_zh_700_tcm5-17657.pdf#page=16"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "EK": {
    "scope": "台北往返杜拜經濟艙",
    "summary": [
      "台北往返杜拜",
      "1 件 7 kg",
      "55 × 38 × 22 cm",
      "總重 20–35 kg",
      "單件限 32 kg"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 7 kg，55 × 38 × 22 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Special",
        "總重 20 kg"
      ],
      [
        "Saver",
        "總重 25 kg"
      ],
      [
        "Flex",
        "總重 30 kg"
      ],
      [
        "Flex Plus",
        "總重 35 kg"
      ]
    ],
    "checked": "可分裝多件，單件不得超過 32 kg。",
    "memberBags": {
      "scope": "Skywards · 全程由阿聯酋航空執飛",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+12 kg",
          "無加額"
        ],
        [
          "Gold",
          "+16 kg",
          "+1 件"
        ],
        [
          "Platinum",
          "+20 kg",
          "+1 件"
        ]
      ],
      "pieceNote": "金卡、白金卡搭經濟艙或豪經艙加 1 件 23 kg。全程搭商務艙或頭等艙則加 1 件 32 kg。",
      "note": "計件欄以經濟艙及豪經艙為例，含原額度最多 3 件。行程含他航執飛航段時不適用。",
      "sources": [
        [
          "Skywards 各級託運條款",
          "https://www.emirates.com/us/english/skywards/emirates-skywards-programme-rules/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.emirates.com/us/english/help/faq-topics/baggage-and-lost-property/faq/what-is-my-allowance-for-cabin-baggage/"
      ],
      [
        "託運行李",
        "https://www.emirates.com/english/before-you-fly/baggage/checked-baggage/"
      ]
    ],
    "venue": "阿聯酋航空 · 自營貴賓室",
    "loungeRows": [
      [
        "Skywards 銀卡",
        "杜拜商務艙貴賓室，其他指定機場須付費",
        "限本人"
      ],
      [
        "Skywards 金卡",
        "杜拜商務艙貴賓室及外站指定阿聯酋航空貴賓室",
        "1 人，同班機"
      ],
      [
        "Skywards 白金卡",
        "杜拜頭等艙、商務艙貴賓室及外站指定阿聯酋航空貴賓室",
        "成人 1 人，另最多 2 名兒童"
      ]
    ],
    "loungeSources": [
      [
        "會員貴賓室",
        "https://www.emirates.com/tw/english/experience/our-lounges/partners/terms-and-conditions/"
      ],
      [
        "杜拜及海外貴賓室攜伴",
        "https://www.emirates.com/us/english/experience/our-lounges/paid-lounge-access/"
      ]
    ],
    "loungeNote": "會員與同行者須搭乘同一班阿聯酋航空或澳洲航空執飛、掛 EK 班號的航班。金卡可帶 1 名成人或兒童，白金卡的兒童名額適用未滿 17 歲者。杜拜商務艙 Special 票本身不含免費入場。"
  },
  "EY": {
    "scope": "國際線經濟艙",
    "summary": [
      "國際線經濟艙",
      "1 件 7 kg",
      "56 × 36 × 23 cm",
      "Basic 不含託運",
      "其餘總重 25–40 kg，美加線 2 × 23 kg"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 7 kg，56 × 36 × 23 cm"
      ]
    ],
    "table": [
      [
        "票種",
        "其他航線",
        "美加線"
      ],
      [
        "Basic",
        "不含",
        "不含"
      ],
      [
        "Value",
        "總重 25 kg",
        "2 × 23 kg"
      ],
      [
        "Comfort",
        "總重 30 kg",
        "2 × 23 kg"
      ],
      [
        "Deluxe",
        "總重 40 kg",
        "2 × 23 kg"
      ]
    ],
    "checked": "Basic 不適用會員免費託運優惠。計重航線單件限 32 kg。",
    "memberBags": {
      "scope": "Etihad Guest · 計重制，限符合條件的非 Basic 票價",
      "columns": [
        "計重制"
      ],
      "rows": [
        [
          "Silver",
          "加購最高折 10%",
          "須自選折扣"
        ],
        [
          "Gold",
          "最多 +15 kg",
          "須自選額度"
        ],
        [
          "Platinum",
          "最多 +20 kg",
          "須自選額度"
        ],
        [
          "Emerald",
          "依會員帳戶"
        ]
      ],
      "note": "須在到達機場前於會員帳戶選妥禮遇。銀卡為預購超額行李折扣，無固定免費加額。美加線按件計算，請查帳戶核定件數及票價對應限重，其他行李優惠不可併用。",
      "sources": [
        [
          "Etihad Guest 自選禮遇",
          "https://www.etihad.com/en/etihadguest/tiers-and-benefits"
        ]
      ]
    },
    "bagSources": [
      [
        "票價與額度",
        "https://www.etihad.com/en/help/faq/fares"
      ],
      [
        "手提及會員限制",
        "https://www.etihad.com/en/help/faq/baggage"
      ]
    ],
    "venue": "阿布達比 · 商務艙與頭等艙貴賓室",
    "loungeRows": [
      [
        "商務艙 Comfort、Deluxe",
        "含商務艙館。Value 一般須另付費，GuestSeat 依兌換條件",
        "依票種"
      ],
      [
        "頭等艙、The Residence",
        "可使用頭等艙館",
        "依票種"
      ],
      [
        "Etihad Guest 銀卡",
        "阿布達比商務艙館，依自選權益",
        "依當站確認"
      ],
      [
        "Etihad Guest 金卡",
        "阿布達比商務艙館，依自選權益",
        "同筆訂位 1 人"
      ],
      [
        "Etihad Guest 白金卡",
        "阿布達比頭等艙館，依自選權益",
        "同筆訂位 1 人"
      ],
      [
        "Etihad Guest 鑽石卡",
        "阿布達比頭等艙館，依自選權益",
        "同筆訂位 2 人"
      ],
      [
        "經濟艙",
        "指定機場可付費入場",
        "依當站確認"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室與同行者",
        "https://www.etihad.com/en-ae/help/faq/manage"
      ],
      [
        "各站貴賓室",
        "https://www.etihad.com/en-ae/plan/fly-with-etihad/lounges"
      ],
      [
        "阿提哈德 · 票價與貴賓室",
        "https://www.etihad.com/en-ae/help/faq/fares"
      ],
      [
        "阿提哈德 · 入口與赴美預先通關館公告",
        "https://www.etihad.com/en-ae/help/faq/plan-your-trip"
      ]
    ],
    "loungeNote": "阿布達比兩館入口在 A 航廈 C、D 指廊之間。另購入場限預定起飛前 4 小時內。"
  },
  "PR": {
    "scope": "桃園往返菲律賓",
    "warning": "託運額度取自菲航 2025 年 7 月版票價表，購票前請確認所選航班。",
    "summary": [
      "桃園往返菲律賓",
      "1 件 7 kg",
      "另可帶 1 件指定個人物品",
      "Supersaver 不含託運",
      "其餘總重 23–35 kg"
    ],
    "cabin": [
      [
        "一般旅客",
        "1 件 7 kg，另可帶 1 件指定個人物品"
      ]
    ],
    "cabinNote": "手提行李尺寸上限為 56 × 36 × 23 cm。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Supersaver",
        "不含託運"
      ],
      [
        "Saver",
        "總重 23 kg"
      ],
      [
        "Value",
        "總重 30 kg"
      ],
      [
        "Flex",
        "總重 35 kg"
      ]
    ],
    "memberBags": {
      "scope": "Mabuhay Miles · 菲律賓航空及 PAL Express 自營航班",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Elite",
          "+10 kg",
          "依票面",
          "限適用計重航線"
        ],
        [
          "Premier Elite",
          "+30 kg",
          "+1 件"
        ],
        [
          "Million Miler",
          "+40 kg",
          "+2 件"
        ]
      ],
      "pieceLabel": "依票面艙等",
      "pieceNote": "依票面艙等及航線。例如馬尼拉往返洛杉磯，經濟艙每件 23 kg、豪經艙 25 kg、商務艙 32 kg。",
      "note": "Elite 的 10 kg 依會籍匹配合作頁列示，限符合條件的計重航線。共用班號依合作航空公司另訂規則。",
      "sources": [
        [
          "Elite 與 Premier Elite · 會籍匹配合作頁",
          "https://philippineairlines.statusmatch.com/"
        ],
        [
          "Premier Elite 託運規則",
          "https://www.philippineairlines.com/us/en/be-a-member/premier-elite.html"
        ],
        [
          "Million Miler 託運規則",
          "https://www.philippineairlines.com/ph/en/be-a-member/million-miler.html"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.philippineairlines.com/content/dam/palportal/migration/files/pdf/itinerary-receipt-baggage.pdf#page=1"
      ],
      [
        "桃園航線票價表",
        "https://www.philippineairlines.com/content/dam/palportal/migration/files/baggage-rules/PR_PR1_ao_01JUL25.pdf#page=6"
      ]
    ],
    "venue": "菲航 · Mabuhay Lounge",
    "loungeRows": [
      [
        "Mabuhay Miles Elite",
        "出示有效會員證及當日搭機資料",
        "未列明"
      ],
      [
        "Mabuhay Miles Premier Elite",
        "搭乘菲航或 PAL Express",
        "1 人，同班機"
      ],
      [
        "Mabuhay Miles Million Miler",
        "搭乘菲航或 PAL Express，指定 Mabuhay Lounge",
        "2 人，同班機"
      ],
      [
        "國際線商務艙",
        "憑當日登機證入場",
        "未列明"
      ],
      [
        "國內線 Comfort Class",
        "憑當日登機證入場",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "Mabuhay 貴賓室",
        "https://www.philippineairlines.com/content/dam/palportal/migration/files/pdf/Mabuhay_Lounge_House_Rules_Approved_03262026.pdf#page=1"
      ],
      [
        "Premier Elite 攜伴規定",
        "https://www.philippineairlines.com/content/palportal/us/en/home/be-a-member/premier-elite.html"
      ],
      [
        "菲航攜伴與同班規定",
        "https://www.philippineairlines.com/us/en/before-you-fly/at-the-airport/domestic-lounge.html"
      ],
      [
        "百萬哩會員與共掛限制",
        "https://www.philippineairlines.com/ca/en/be-a-member/million-miler.html"
      ],
      [
        "馬尼拉國內線北翼及南翼分流",
        "https://www.philippineairlines.com/id/en/mypal-travel-boost/mypal-lounge.html"
      ]
    ],
    "loungeNote": "MNL T2 北翼為商務艙、Million Miler／Premier Elite 及符合資格同行者；南翼為 Elite、Comfort Class、符合資格的其他旅客及付費使用者。共掛航班另依夥伴規定。百萬哩會員使用廈航指定合作館時，僅可帶 1 人。",
    "loungeReviewed": "2026-12-20"
  },
  "PG": {
    "scope": "曼谷航空自營航班",
    "summary": [
      "曼谷航空自營航班",
      "1 件 7 kg",
      "56 × 36 × 23 cm",
      "總重 20 kg",
      "商務艙總重 40 kg"
    ],
    "cabin": [
      [
        "一般旅客",
        "1 件 7 kg，56 × 36 × 23 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "經濟艙",
        "總重 20 kg"
      ],
      [
        "商務艙",
        "總重 40 kg"
      ]
    ],
    "memberBags": {
      "scope": "FlyerBonus · 曼谷航空自營航班",
      "columns": [
        "計重制"
      ],
      "rows": [
        [
          "Premier",
          "+10 kg"
        ],
        [
          "Premier Plus",
          "+20 kg"
        ]
      ],
      "note": "額外重量加在原票面額度上。請於報到時提供有效的 FlyerBonus 會員號碼。",
      "sources": [
        [
          "FlyerBonus 各級行李",
          "https://flyerbonus.bangkokair.com/flyerbonus/type-of-membership"
        ]
      ]
    },
    "bagSources": [
      [
        "行李與報到",
        "https://blog.bangkokair.com/en/how-to-check-in-bangkok-airways/"
      ],
      [
        "託運行李",
        "https://www.bangkokair.com/baggage-allowance"
      ]
    ],
    "venue": "曼谷航空 · 自營貴賓室",
    "loungeRows": [
      [
        "FlyerBonus Premier Plus",
        "當日搭乘曼谷航空自營航班出發，出示有效會員卡及登機證",
        "1 人，同班機"
      ],
      [
        "FlyerBonus Premier",
        "當日搭乘曼谷航空自營航班出發，出示有效會員卡及登機證",
        "攜伴禮遇限 Premier Plus"
      ],
      [
        "FlyerBonus 兌換券",
        "搭乘曼谷航空出發航班，指定 Blue Ribbon Club Lounge，成人 4,000 點、2 至 12 歲兒童 2,000 點",
        "一券一人"
      ],
      [
        "商務艙、合格合作夥伴旅客",
        "Blue Ribbon Club Lounge",
        "未列明"
      ],
      [
        "經濟艙",
        "設有 Boutique Lounge 的機場可免費使用",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "Boutique Lounge",
        "https://blog.bangkokair.com/en/bangkok-airways-boutique-lounge/"
      ],
      [
        "Blue Ribbon Club",
        "https://blog.bangkokair.com/en/bangkok-airways-blue-ribbon-lounge/"
      ],
      [
        "兌換券與兒童點數",
        "https://flyerbonus-official-store.bangkokair.com/airline-services/brc-lounges"
      ],
      [
        "Premier 與 Premier Plus 入場規定",
        "https://flyerbonus.bangkokair.com/flyerbonus/type-of-membership/premier-lounge-access-conditions"
      ]
    ],
    "loungeNote": "上述兩卡適用指定 Blue Ribbon Club Lounge。Premier Plus 同行者須一同入場並出示登機證，未滿 2 歲嬰兒不占名額。兌換券自開立日起 180 天內有效。入場須出示兌換券及登機證，仍視現場名額而定。",
    "loungeReviewed": "2026-12-19"
  },
  "IT": {
    "scope": "台灣虎航 · 每人每航段",
    "summary": [
      "每人每航段",
      "合計 10 kg",
      "手提與個人物品各 1 件，免稅品計入件數",
      "tigerlight 不含託運",
      "tigersmart、tigerpro 總重 20 kg"
    ],
    "cabin": [
      [
        "各票種",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ]
    ],
    "cabinNote": "手提行李限 54 × 38 × 23 cm，免稅商品也計入件數。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "tigerlight",
        "不含託運"
      ],
      [
        "tigersmart、tigerpro",
        "總重 20 kg"
      ]
    ],
    "checked": "同一訂位代號且一起報到的旅客可共用額度，單件不可超過 30 kg。",
    "memberBags": {
      "scope": "台灣虎航 · tigerclub",
      "columns": [
        "計重制"
      ],
      "rows": [
        [
          "菁英虎",
          "依票面"
        ],
        [
          "尊榮虎",
          "依票面"
        ]
      ],
      "note": "兩級的回饋及促銷禮遇不折算成託運重量。tigerlight 需另購，tigersmart、tigerpro 每人每航段含 20 kg。",
      "sources": [
        [
          "tigerclub 會員權益",
          "https://www.tigerairtw.com/zh-tw/support/tigerclub?EPELANG=zh-TW&LineIntro="
        ],
        [
          "票價組合比較",
          "https://static.tigerairtw.com/www/events/newservice_EN/index.html"
        ]
      ]
    },
    "bagSources": [
      [
        "行李費用",
        "https://www.tigerairtw.com/zh-TW/ready-to-go/fees"
      ],
      [
        "行李規範",
        "https://www.tigerairtw.com/zh-tw/welcome-on-board/baggage"
      ],
      [
        "票價組合比較",
        "https://static.tigerairtw.com/www/events/newservice_EN/index.html"
      ]
    ],
    "venue": "台灣虎航 · 票價組合",
    "loungeRows": [
      [
        "tigerlight、tigersmart、tigerpro",
        "票價權益均未列入貴賓室",
        "不適用"
      ],
      [
        "機場貴賓室會籍或信用卡",
        "請向發卡方確認適用航廈及條件",
        "另查收費"
      ]
    ],
    "loungeSources": [
      [
        "票價組合比較",
        "https://static.tigerairtw.com/www/events/newservice_EN/index.html"
      ]
    ]
  },
  "MM": {
    "scope": "樂桃自營航班",
    "summary": [
      "樂桃自營航班",
      "合計 7 kg",
      "手提 1 件＋個人物品 1 件",
      "Minimum 需另購",
      "Standard、Standard Plus 含 1 × 20 kg"
    ],
    "cabin": [
      [
        "各票種",
        "手提 1 件＋個人物品 1 件，合計 7 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Minimum",
        "需另購"
      ],
      [
        "Standard、Standard Plus",
        "1 × 20 kg"
      ]
    ],
    "checked": "單件超過 20 kg 至 32 kg 另收超重費。",
    "memberBags": {
      "scope": "樂桃自營航班",
      "columns": [],
      "rows": [],
      "note": "Peach 點數帳戶可用於付款，託運件數請依票價方案查詢。",
      "sources": [
        [
          "三種票價",
          "https://www.flypeach.com/tw/lm/fares/fare_type"
        ],
        [
          "會員計畫",
          "https://www.flypeach.com/tw/lm/fares/peach_point"
        ]
      ]
    },
    "bagSources": [
      [
        "三種票價",
        "https://www.flypeach.com/tw/lm/fares/fare_type"
      ],
      [
        "手提行李",
        "https://www.flypeach.com/tw/lm/ai/airports/baggage/carry_on_bag"
      ],
      [
        "託運行李",
        "https://www.flypeach.com/tw/lm/ai/airports/baggage/checked_in_bag"
      ]
    ],
    "venue": "大阪關西機場 · 航廈限制",
    "loungeRows": [
      [
        "三種票價",
        "票價權益均未列入貴賓室",
        "不適用"
      ]
    ],
    "loungeNote": "樂桃使用第二航廈，KIX Lounge Kansai 位於第一航廈國際線安檢後。",
    "loungeSources": [
      [
        "三種票價",
        "https://www.flypeach.com/tw/lm/fares/fare_type"
      ],
      [
        "關西機場航廈",
        "https://www.flypeach.com/tw/lm/ai/airports/airportguide_international/kix/KIX_T2_access"
      ],
      [
        "關西貴賓室",
        "https://www.kansai-airport.or.jp/en/service/lounge/airline"
      ]
    ]
  },
  "TR": {
    "scope": "酷航自營航班",
    "summary": [
      "酷航自營航班",
      "合計 10 kg",
      "手提 1 件＋個人物品 1 件",
      "基本票需另購",
      "Value、Flex 總重 20 kg"
    ],
    "cabin": [
      [
        "經濟艙",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ],
      [
        "ScootPlus",
        "2 件合計 15 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "經濟艙基本票",
        "需另購"
      ],
      [
        "Value、Flex",
        "總重 20 kg"
      ],
      [
        "ScootPlus",
        "總重 30 kg"
      ]
    ],
    "checked": "單件不得超過 32 kg。",
    "memberBags": {
      "scope": "酷航與新航混合行程 · 須購買至少 20 kg 託運",
      "columns": [
        "計重制"
      ],
      "rows": [
        [
          "KrisFlyer 菁英銀卡",
          "+5 kg"
        ],
        [
          "KrisFlyer 菁英金卡",
          "+5 kg"
        ],
        [
          "PPS Club",
          "+5 kg"
        ]
      ],
      "note": "須在起飛至少 24 小時前填妥會員號碼並完成託運行李購買。10 人以上團體訂位不適用。單獨購買酷航機票請以訂位顯示為準。",
      "sources": [
        [
          "酷航會員加額條件",
          "https://www.flyscoot.com/zhtw/krisflyer/about-krisflyer"
        ]
      ]
    },
    "bagSources": [
      [
        "手提與託運",
        "https://www.flyscoot.com/en/book/travel-essentials/baggage-information"
      ],
      [
        "經濟艙套票",
        "https://www.flyscoot.com/en/book/flying-with-us/economy"
      ]
    ],
    "venue": "新加坡樟宜機場 · 酷航",
    "loungeRows": [
      [
        "星空聯盟金卡、ScootPlus",
        "搭酷航時，單憑會籍或該機票無法使用新航 SilverKris 貴賓室",
        "不適用"
      ],
      [
        "付費入場",
        "第一航廈出境後的環亞貴賓室，視現場名額而定",
        "按人購買，2 至 11 歲隨行兒童現場價七折"
      ]
    ],
    "loungeSources": [
      [
        "新航貴賓室",
        "https://www.singaporeair.com/en_UK/us/flying-withus/before-the-flight/lounges/silverkris/"
      ],
      [
        "新航資格表",
        "https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/flying-withus/lounge/SilverKris-Lounge-and-KrisFlyer-Gold-Lounge-Access.pdf"
      ],
      [
        "樟宜付費貴賓室",
        "https://www.changiairport.com/en/at-changi/facilities-and-services-directory/plaza-premium-lounge.html"
      ]
    ],
    "loungeReviewed": "2026-12-19"
  },
  "UO": {
    "scope": "香港快運四種票價",
    "summary": [
      "香港快運四種票價",
      "合計 7 kg",
      "輕便飛、隨心飛僅含小包",
      "0 或 1 件",
      "隨心飛 20 kg，無憂飛 32 kg"
    ],
    "cabin": [
      [
        "輕便飛、隨心飛",
        "僅座椅下小包 1 件，限 7 kg"
      ],
      [
        "經濟飛、無憂飛",
        "小包與登機箱各 1 件，合計 7 kg"
      ]
    ],
    "cabinNote": "座椅下小包限 40 × 25 × 20 cm。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "輕便飛、經濟飛",
        "需另購"
      ],
      [
        "隨心飛",
        "1 × 20 kg"
      ],
      [
        "無憂飛",
        "1 × 32 kg"
      ]
    ],
    "memberBags": {
      "scope": "香港快運四種票價",
      "columns": [],
      "rows": [],
      "note": "連結國泰會員帳戶可使用哩程。搭乘香港快運請查所購票種的託運額度，國泰自營航班表格不適用。",
      "sources": [
        [
          "票價與託運",
          "https://www.hkexpress.com/zh-tw/plan-your-trip/fare-categories"
        ],
        [
          "會員計畫",
          "https://www.hkexpress.com/zh-tw/book/full-miles-for-flight-ticket?sc_lang=zh-TW"
        ]
      ]
    },
    "bagSources": [
      [
        "票價與託運",
        "https://www.hkexpress.com/zh-tw/plan-your-trip/fare-categories"
      ],
      [
        "手提行李",
        "https://www.hkexpress.com/zh-tw/plan-your-trip/baggage/carry-on-baggage"
      ]
    ],
    "venue": "香港快運 · 延誤保障",
    "loungeRows": [
      [
        "加購「優先服務+」",
        "出發延誤達 90 分鐘且符合保障條件，可依通知選擇貴賓室通行證",
        "同筆訂單同航班旅客須一起使用"
      ],
      [
        "一般優先登機",
        "未含這項延誤保障",
        "不適用"
      ]
    ],
    "loungeSources": [
      [
        "優先服務+",
        "https://www.hkexpress.com/zh-tw/plan-your-trip/hk-express-priority-plus"
      ],
      [
        "通行證使用方式",
        "https://www.hkexpress.com/zh-tw/plan/extras/u-first"
      ]
    ],
    "loungeNote": "同筆訂單的旅客須選擇相同保障。每個航班共用一個 QR Code，產生後 6 個月內限用一次，不可拆分。",
    "loungeReviewed": "2026-12-19"
  },
  "JQ": {
    "scope": "捷星 JQ 直購個人票",
    "summary": [
      "JQ 直購個人票 · Starter",
      "大、小包合計 7 kg",
      "2027/2/2 起改為僅含座椅下小包",
      "Starter 需另購",
      "部分套票含託運"
    ],
    "cabin": [
      [
        "2027/2/2 前出發",
        "大、小包各 1 件，合計 7 kg"
      ],
      [
        "2027/2/2 起出發",
        "僅座椅下小包 1 件，40 × 30 × 20 cm"
      ]
    ],
    "cabinNote": "表列為 Starter。新制可另購 Priority Carry-on 增加 1 件大包。2026 年 8 月 5 日前的舊訂單請查原訂位。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Starter",
        "需另購"
      ],
      [
        "其他經濟艙套票",
        "部分已含額度"
      ],
      [
        "商務艙",
        "總重 30 kg"
      ]
    ],
    "memberBags": {
      "scope": "捷星 JQ 直購個人票",
      "columns": [],
      "rows": [],
      "note": "Club Jetstar 與澳航常旅客計畫分開適用。請依 JQ 票價組合及加購內容確認託運重量。",
      "sources": [
        [
          "Starter 與新制",
          "https://www.jetstar.com/au/en/help/starter-fare-product-guide"
        ],
        [
          "會員計畫",
          "https://www.jetstar.com/au/en/flights/frequent-flyer-partners/qantas-frequent-flyer"
        ]
      ]
    },
    "bagSources": [
      [
        "Starter 與新制",
        "https://www.jetstar.com/au/en/help/starter-fare-product-guide"
      ],
      [
        "手提行李",
        "https://www.jetstar.com/au/en/flights/baggage/carry-on-baggage"
      ],
      [
        "託運行李",
        "https://www.jetstar.com/au/en/help/is-checked-baggage-allowance-included-in-my-fare"
      ],
      [
        "新制公告",
        "https://www.jetstar.com/au/en/newsroom/jetstar-to-update-its-carry-on-baggage-model-aus"
      ]
    ],
    "venue": "捷星 · 指定出發貴賓室",
    "loungeRows": [
      [
        "商務艙搭配 Max 套票",
        "適用的 JQ 或 QF 班號國際線，例如雪梨的澳航國際貴賓室",
        "未列明"
      ],
      [
        "抵達或轉機",
        "抵達後及未購買該套票的轉機航段不適用",
        "不適用"
      ]
    ],
    "loungeSources": [
      [
        "商務艙 Max 貴賓室",
        "https://www.jetstar.com/au/en/help/lounge-access-for-business-max-passengers"
      ]
    ],
    "loungeReviewed": "2026-12-21"
  },
  "A3": {
    "scope": "歐洲線經濟艙",
    "summary": [
      "歐洲線經濟艙",
      "Light 二選一",
      "個人物品或 8 kg 登機行李",
      "Light、Flex 不含託運",
      "ComfortFlex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Light",
        "個人物品 1 件或 8 kg 登機行李 1 件"
      ],
      [
        "Flex、ComfortFlex",
        "1 件 8 kg，另可帶 1 件個人物品"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Light、Flex",
        "不含託運"
      ],
      [
        "ComfortFlex",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "愛琴海航空、奧林匹克航空自營經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "無加額"
        ],
        [
          "Gold",
          "+1 件"
        ],
        [
          "Platinum",
          "+2 件"
        ],
        [
          "星空聯盟金卡",
          "+1 件"
        ]
      ],
      "pieceNote": "依訂位艙等。經濟艙每件 23 kg，金卡及星盟金卡搭商務艙加 1 件 32 kg。",
      "note": "須在訂位中登記會員號碼。",
      "sources": [
        [
          "愛琴海會員各票價託運對照",
          "https://en.aegeanair.com/travel-info/travelling-with-aegean/baggage/baggage-allowance/"
        ],
        [
          "Miles+Bonus 白金卡",
          "https://en.aegeanair.com/milesandbonus/about-the-program/platinum/"
        ],
        [
          "各卡級加額",
          "https://en.aegeanair.com/milesandbonus/about-the-program/"
        ],
        [
          "愛琴海金卡與星盟金卡加贈限重",
          "https://en.about.aegeanair.com/conditions/"
        ]
      ]
    },
    "bagSources": [
      [
        "行李額度",
        "https://en.aegeanair.com/travel-info/travelling-with-aegean/baggage/baggage-allowance/"
      ],
      [
        "票價比較",
        "https://fr.about.aegeanair.com/-/media/aboutaegean/travel-agents/q%2C-a-%2Cas-25-05-20/aegean_new-fares_en-leaflet_b2b_for-web.pdf?la=fr#page=1"
      ],
      [
        "金卡行李與貴賓室",
        "https://en.aegeanair.com/milesandbonus/about-the-program/gold/"
      ]
    ],
    "venue": "雅典機場 · 愛琴海航空",
    "loungeRows": [
      [
        "Miles+Bonus 金卡",
        "非申根區使用愛琴海航空貴賓室",
        "1 人，同班機"
      ],
      [
        "Miles+Bonus 金卡攜伴",
        "從 B 區搭申根航班，兩人改至 Goldair Handling Lounge",
        "1 人，同班機"
      ]
    ],
    "loungeSources": [
      [
        "金卡行李與貴賓室",
        "https://en.aegeanair.com/milesandbonus/about-the-program/gold/"
      ]
    ]
  },
  "AC": {
    "scope": "加拿大往返亞洲或歐洲的經濟艙",
    "summary": [
      "加拿大往返亞洲或歐洲 · 2026/5/14 起購票",
      "手提 1 件",
      "另可帶 1 件個人物品",
      "Basic 首件起收費",
      "Standard、Flex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "登機行李",
        "1 件，55 × 40 × 23 cm"
      ],
      [
        "個人物品",
        "1 件，43 × 33 × 16 cm"
      ]
    ],
    "cabinNote": "未訂定重量上限，須能自行放入上方行李櫃。加拿大國內及部分美洲航線 Basic 僅含個人物品。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic",
        "首件起收費"
      ],
      [
        "Standard、Flex",
        "1 × 23 kg"
      ]
    ],
    "checked": "託運表適用於 2026 年 5 月 14 日起購票的旅客。",
    "memberBags": {
      "scope": "加拿大航空自營 · 經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "25K",
          "+1 件",
          "合計最多 2 件"
        ],
        [
          "35K",
          "共 3 件"
        ],
        [
          "50K",
          "共 3 件"
        ],
        [
          "75K",
          "共 3 件"
        ],
        [
          "Super Elite",
          "共 3 件"
        ]
      ],
      "pieceNote": "經濟艙 25K 加贈的 1 件限 23 kg，含原票最多 2 件。35K 以上共 3 件，每件限 32 kg。",
      "note": "部分航點另有季節性件數限制。",
      "sources": [
        [
          "Aeroplan 各級託運規則",
          "https://www.aircanada.com/ca/en/aco/home/aeroplan/status/tiers.html"
        ],
        [
          "託運額度上限",
          "https://www.aircanada.com/ca/en/ado/home/plan/baggage/checked.html"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.aircanada.com/ca/en/aco/home/plan/baggage/carry-on.html"
      ],
      [
        "託運件數與購票日",
        "https://www.aircanada.com/nl/en/aco/home/book/travel-news-and-updates/baggage-fee-changes.html"
      ],
      [
        "託運重量",
        "https://www.aircanada.com/nl/en/aco/home/plan/baggage/checked.html"
      ]
    ],
    "venue": "加拿大航空 · Maple Leaf Lounge",
    "loungeRows": [
      [
        "星空聯盟金卡",
        "出示會員卡及當日合格機票或登機證，可免費攜伴",
        "1 人，同班機"
      ]
    ],
    "loungeSources": [
      [
        "楓葉貴賓室",
        "https://www.aircanada.com/ca/en/aco/home/fly/premium-services/maple-leaf-lounges.html"
      ]
    ]
  },
  "CA": {
    "scope": "台灣往返中國大陸",
    "summary": [
      "台灣往返中國大陸",
      "1 件 5 kg",
      "另可帶 1 件座椅下小包",
      "1 或 2 件",
      "每件限 23 kg，依票種而定"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 5 kg，另可帶 1 件座椅下小包"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "標準、悅選經濟艙",
        "1 × 23 kg"
      ],
      [
        "甄選、無憂經濟艙",
        "2 × 23 kg"
      ],
      [
        "商務艙",
        "2 × 32 kg"
      ]
    ],
    "memberBags": {
      "scope": "國航自營經濟艙 · 中國大陸境內計重，兩岸及國際線計件",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "銀卡",
          "+20 kg",
          "+1 件"
        ],
        [
          "金卡",
          "+20 kg",
          "+1 件"
        ],
        [
          "白金卡",
          "+30 kg",
          "+1 件"
        ],
        [
          "終身白金卡",
          "+30 kg",
          "+1 件"
        ],
        [
          "其他星盟金卡",
          "+20 kg",
          "+1 件"
        ]
      ],
      "pieceNote": "鳳凰知音銀卡以上依艙等。經濟艙、豪經艙每件 23 kg，商務艙、頭等艙每件 32 kg。其他星盟金卡各艙等均為 23 kg。",
      "note": "計重制額外額度限 1 件。",
      "sources": [
        [
          "鳳凰知音計重制",
          "https://www.airchina.com.tw/TW/TW/info/checked-baggage/domestic.html"
        ],
        [
          "計件制會員額度",
          "https://www.airchina.com.tw/go/2026.9-22/Baggage/Ordinary_Checked_Baggage/Free%20Baggage-Piece-20260710CN.pdf#page=6"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://webresource.airchina.com.cn/zh-CN/content/c/2024-01-19/17418.shtml"
      ],
      [
        "託運行李表",
        "https://webresource.airchina.com.cn/airchinacms/upload/materials/file/2026/01/08/5f23700d7850a4cbb7b31addb53e98f376432008.pdf#page=1"
      ]
    ],
    "venue": "國航 · 指定貴賓室",
    "loungeRows": [
      [
        "鳳凰知音銀卡",
        "搭國航、深航或山航執飛航班，國航自營指定國內廳兌換 3,000 公里，國際廳 5,000 公里",
        "未列明"
      ],
      [
        "鳳凰知音金卡、白金卡、其他星空聯盟金卡",
        "搭乘星盟成員自營航班",
        "1 人，同班機"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室資格",
        "https://m.airchina.com.cn/c/invoke/zyxxsRules%40pg"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "AI": {
    "scope": "新加坡或香港飛往印度的經濟艙",
    "summary": [
      "新加坡或香港飛往印度",
      "1 件 7 kg",
      "另可帶 1 件 3 kg 個人物品",
      "總重 25–35 kg",
      "依票種而定"
    ],
    "cabin": [
      [
        "登機行李",
        "1 件 7 kg"
      ],
      [
        "座椅下個人物品",
        "1 件 3 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Value",
        "總重 25 kg"
      ],
      [
        "Classic",
        "總重 30 kg"
      ],
      [
        "Flex",
        "總重 35 kg"
      ]
    ],
    "memberBags": {
      "scope": "Maharaja Club · 印度航空自營航班",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+5 kg",
          "無加額"
        ],
        [
          "Gold",
          "+20 kg",
          "+1 件"
        ],
        [
          "Platinum",
          "+20 kg",
          "+1 件"
        ]
      ],
      "pieceNote": "金卡、白金卡的計件制加贈行李每件 23 kg，不隨商務艙原票限重提高。",
      "note": "搭乘其他星盟成員航班時，依實際承運航空公司規定。",
      "sources": [
        [
          "Maharaja Club 會員託運",
          "https://www.airindia.com/content/air-india/in/en/travel-information/baggage-guidelines/checked-baggage-allowance.html"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.airindia.com/in/en/travel-information/baggage-guidelines/cabin-baggage.html"
      ],
      [
        "航線託運與會員加額",
        "https://www.airindia.com/in/en/travel-information/baggage-guidelines/checked-baggage-allowance/south-east-asia-australia.html"
      ]
    ],
    "venue": "印度航空 · 出發地指定貴賓室",
    "loungeRows": [
      [
        "Maharaja Club 金卡、白金卡",
        "搭乘印度航空銷售且自營的航班",
        "1 人，同班機"
      ]
    ],
    "loungeNote": "轉機時須確認下一段航班資格。",
    "loungeSources": [
      [
        "會員貴賓室條款",
        "https://www.airindia.com/in/en/maharaja-club/terms-conditions.html"
      ],
      [
        "印度航空 · 德里各航廈館別",
        "https://www.airindia.com/in/en/experience/airport/lounge-services/lounge-finder.html?airportCode=DEL"
      ],
      [
        "印度航空 · 班加羅爾館別",
        "https://www.airindia.com/in/en/experience/airport/lounge-finder.html?airportCode=BLR"
      ]
    ]
  },
  "NZ": {
    "scope": "台北往返紐西蘭 · 經濟艙",
    "summary": [
      "台北往返紐西蘭",
      "1 件 7 kg",
      "另可帶 1 件個人物品",
      "2 × 23 kg",
      "Global Saver、Smart Saver"
    ],
    "cabin": [
      [
        "一般經濟艙",
        "1 件 7 kg，另可帶 1 件個人物品"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Global Saver、Smart Saver",
        "2 × 23 kg"
      ]
    ],
    "checked": "如含其他航空公司執飛的航段，請核對電子機票。",
    "memberBags": {
      "scope": "紐航自營 · 原票已含託運行李",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "依票面"
        ],
        [
          "Gold",
          "+1 件"
        ],
        [
          "Platinum",
          "+1 件"
        ],
        [
          "Black",
          "+1 件"
        ]
      ],
      "pieceNote": "加贈的 1 件限 23 kg，須搭配已含託運的票價。",
      "carry": "Koru Gold 以上及星空聯盟金卡可帶 2 件手提行李，合計 14 kg，單件限 10 kg。另可帶 1 件小型個人物品。",
      "sources": [
        [
          "Koru Silver 權益",
          "https://www.airnewzealand.com/koru/tiers/koru-silver"
        ],
        [
          "Koru Gold 託運",
          "https://www.airnewzealand.com/koru/tiers/koru-gold"
        ],
        [
          "Koru Platinum 託運",
          "https://www.airnewzealand.com/koru/tiers/koru-platinum"
        ],
        [
          "Koru Black 託運",
          "https://www.airnewzealand.com/koru/tiers/koru-black"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.airnewzealand.tw/carry-on-baggage"
      ],
      [
        "Global Saver",
        "https://www.airnewzealand.tw/global-saver-fare-conditions"
      ],
      [
        "Smart Saver",
        "https://www.airnewzealand.tw/smart-saver-fare-conditions"
      ],
      [
        "託運行李",
        "https://www.airnewzealand.tw/checked-in-baggage"
      ]
    ],
    "venue": "紐西蘭航空 · 國際線、國內線及區域線 Koru Lounge",
    "loungeRows": [
      [
        "Koru Gold",
        "視當日空間而定，合作貴賓室另計",
        "1 人，另最多 3 名 3 至 17 歲兒童"
      ],
      [
        "Koru Platinum、Black",
        "自營國際 Koru Lounge，依當日空間開放",
        "3 人，另最多 3 名 3 至 17 歲兒童"
      ]
    ],
    "loungeSources": [
      [
        "國際 Koru Lounge",
        "https://www.airnewzealand.com/koru/tier-benefits/koru-lounges/international-lounges"
      ],
      [
        "紐航夥伴貴賓室",
        "https://www.airnewzealand.com/koru/tier-benefits/koru-lounges/partner-lounges"
      ],
      [
        "紐航 · 區域館與攜伴例外",
        "https://www.airnewzealand.com/koru/tier-benefits/koru-lounges/regional-lounges"
      ],
      [
        "紐航 · 國內線館與攜伴",
        "https://www.airnewzealand.com/koru/tier-benefits/koru-lounges/domestic-lounges"
      ]
    ],
    "loungeNote": "夥伴貴賓室另依各站規則，兒童計入攜伴名額。",
    "loungeReviewed": "2026-12-21"
  },
  "OS": {
    "scope": "歐洲線經濟艙",
    "summary": [
      "歐洲線經濟艙",
      "Basic 僅含小包",
      "其他列出票種另含 1 件 8 kg",
      "Basic、Light 不含託運",
      "Comfort、Flex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Basic",
        "僅座椅下小包 1 件"
      ],
      [
        "Light、Comfort、Flex",
        "小包 1 件，另含登機行李 1 件 8 kg"
      ]
    ],
    "cabinNote": "座椅下小包尺寸上限為 40 × 30 × 15 cm。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic、Light",
        "不含託運"
      ],
      [
        "Comfort、Flex",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "自營歐洲線經濟艙 · 含託運行李的標準票價",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Frequent Traveller",
          "共 2 件"
        ],
        [
          "Senator",
          "共 2 件"
        ],
        [
          "HON Circle",
          "共 2 件"
        ]
      ],
      "pieceNote": "表列歐洲線經濟艙每件限 23 kg。商務艙一般票價每件限 32 kg。",
      "note": "經濟艙 Basic、Light 不含免費託運。商務艙一般票價的 Frequent Traveller 可託運 2 件，Senator 及 HON Circle 可託運 3 件。",
      "carry": "星空聯盟金卡、Senator、HON Circle，Basic 可多帶 1 件 8 kg 登機行李。",
      "sources": [
        [
          "Miles & More 各級行李規定（註 15–19）",
          "https://www.miles-and-more.com/it/en/program/status-benefits/status-level-comparison.html"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.austrian.com/rs/en/handgepaeck"
      ],
      [
        "各票種託運額度",
        "https://www.austrian.com/cz/en/faq-baggage.html"
      ]
    ],
    "venue": "維也納機場 · 奧地利航空",
    "loungeRows": [
      [
        "HON Circle 會員",
        "HON Circle Lounge，持當日奧航或星盟航班登機證",
        "同班機 2 人及未滿 18 歲子女"
      ],
      [
        "Miles & More Senator",
        "Senator Lounge，持當日奧航或星盟航班登機證",
        "同班機 1 人及未滿 18 歲子女"
      ],
      [
        "星空聯盟金卡",
        "Senator Lounge，出示會員卡及當日奧地利航空或星盟航班登機證",
        "1 人，同班機"
      ],
      [
        "一般旅客",
        "Business Lounge，持維也納當日出發登機證，可視空位現場購券",
        "一人一券，不可轉讓"
      ]
    ],
    "loungeSources": [
      [
        "維也納貴賓室",
        "https://www.austrian.com/us/en/lounges-vienna-airport"
      ]
    ],
    "loungeReviewed": "2026-12-19",
    "loungeNote": "Business Lounge 現場購券 39 歐元起，依航空公司與艙等計價。限信用卡付款，不可退款。"
  },
  "AV": {
    "scope": "哥倫比亞國內線 · 經濟艙",
    "summary": [
      "哥倫比亞國內線",
      "個人物品 1 件",
      "Classic 另含 1 件 10 kg",
      "Basic 不含託運",
      "Classic 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Basic",
        "個人物品 1 件，登機行李需加購"
      ],
      [
        "Classic",
        "1 件 10 kg，另可帶 1 件個人物品"
      ]
    ],
    "cabinNote": "個人物品尺寸上限為 45 × 35 × 20 cm。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic",
        "不含託運"
      ],
      [
        "Classic",
        "1 × 23 kg"
      ]
    ],
    "checked": "單件三邊合計限 158 cm。",
    "memberBags": {
      "scope": "全程由 avianca 執飛 · 經濟艙 Classic、Flex",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Red Plus",
          "無加額"
        ],
        [
          "Silver",
          "+1 件"
        ],
        [
          "Gold",
          "+2 件"
        ],
        [
          "Diamond",
          "+2 件"
        ],
        [
          "Magno",
          "+2 件"
        ]
      ],
      "pieceNote": "經濟艙 Classic、Flex 每件 23 kg。商務艙 Classic、Flex 僅 Gold、Diamond、Magno 加 1 件 32 kg。",
      "note": "限 avianca 開票且全程由其執飛。Basic、Light 不享此加額。",
      "sources": [
        [
          "LifeMiles 會員行李對照",
          "https://www.lifemiles.com/landing/partners/airline/AV-elite"
        ],
        [
          "avianca 會員各艙等加贈額度",
          "https://www.avianca.com/en/my-booking/prepare-your-trip/baggage/elite-baggage"
        ]
      ]
    },
    "bagSources": [
      [
        "個人物品",
        "https://ayuda.avianca.com/hc/es/articles/13080081545243--Qu%C3%A9-es-un-art%C3%ADculo-personal/"
      ],
      [
        "手提行李",
        "https://ayuda.avianca.com/hc/es/articles/13080259544219--Qu%C3%A9-es-el-equipaje-de-mano-y-c%C3%B3mo-puedo-comprarlo"
      ],
      [
        "票價與件數",
        "https://www.avianca.com/es/experiencia-avianca/clases-y-tarifas/tipos-de-tarifas"
      ],
      [
        "託運行李",
        "https://www.avianca.com/en/my-booking/prepare-your-trip/baggage"
      ]
    ],
    "venue": "出發機場 · Avianca VIP Lounge",
    "loungeRows": [
      [
        "LifeMiles Gold、Diamond",
        "合格星盟或 Avianca 集團出發航班，出示當日登機證及附照片證件",
        "每位同行者扣 1 次入場額度，最多 2 名未滿 18 歲兒童免費"
      ],
      [
        "LifeMiles Magno",
        "需符合該站會籍入場資格",
        "每次最多 4 人，含最多 2 名未成年同行者"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室",
        "https://ayuda.avianca.com/hc/en-us/articles/37716644900635-How-to-access-avianca-VIP-Lounges-when-flying-in-Business-Class-or-holding-a-Lifemiles-Elite-status"
      ],
      [
        "Avianca 各站及資格",
        "https://www.avianca.com/en/avianca-experience/at-the-airport/vip-lounges"
      ]
    ]
  },
  "SN": {
    "scope": "歐洲線經濟艙",
    "summary": [
      "歐洲線經濟艙",
      "Basic 僅含小包",
      "其他列出票種另含 1 件 8 kg",
      "Basic、Light 不含託運",
      "Comfort、Flex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Basic",
        "僅座椅下小包 1 件"
      ],
      [
        "Light、Comfort、Flex",
        "小包 1 件，另含登機行李 1 件 8 kg"
      ]
    ],
    "cabinNote": "座椅下小包尺寸上限為 40 × 30 × 15 cm。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic、Light",
        "不含託運"
      ],
      [
        "Comfort、Flex",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "自營短程經濟艙 · Classic、Flex、Green",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Frequent Traveller",
          "共 2 件"
        ],
        [
          "Senator",
          "共 2 件"
        ],
        [
          "HON Circle",
          "共 2 件"
        ]
      ],
      "pieceNote": "表列短程經濟艙每件限 23 kg。商務艙一般票價每件限 32 kg。",
      "note": "Economy Light 各卡級均不含免費託運。搭乘商務艙一般票價，Frequent Traveller 可託運 2 件，Senator 及 HON Circle 可託運 3 件。",
      "carry": "星空聯盟金卡、Senator、HON Circle，Basic 可多帶 1 件 8 kg 登機行李。",
      "sources": [
        [
          "Miles & More 各級行李規定（註 15–19）",
          "https://www.miles-and-more.com/it/en/program/status-benefits/status-level-comparison.html"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.brusselsairlines.com/pt/en/extra-services/baggage/carry-on-baggage"
      ],
      [
        "託運行李",
        "https://www.brusselsairlines.com/ma/en/extra-services/baggage/checked-baggage"
      ]
    ],
    "venue": "布魯塞爾機場 · 指定貴賓室",
    "loungeRows": [
      [
        "商務艙",
        "搭乘布魯塞爾航空自營航班，限當日使用",
        "未列明"
      ]
    ],
    "loungeNote": "申根區航班與非洲線的場館和時段不同，出發前請依登機區確認。",
    "loungeSources": [
      [
        "布魯塞爾貴賓室",
        "https://www.brusselsairlines.com/be/en/extra-services/lounges/brussels-airport-lounges"
      ]
    ]
  },
  "CM": {
    "scope": "國際線 · 經濟艙",
    "summary": [
      "國際線經濟艙",
      "1 件 10 kg",
      "另可帶 1 件個人物品",
      "0–2 件",
      "每件限 23 kg，依票種而定"
    ],
    "cabin": [
      [
        "手提行李",
        "1 件 10 kg，56 × 36 × 26 cm"
      ],
      [
        "個人物品",
        "1 件，43 × 25 × 22 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Economy Basic",
        "不含託運"
      ],
      [
        "Classic",
        "1 × 23 kg"
      ],
      [
        "Full",
        "2 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "巴拿馬航空自營國際線 · Economy Basic",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "PreferMember Silver",
          "共 1 件"
        ],
        [
          "Gold",
          "共 2 件"
        ],
        [
          "Platinum",
          "共 2 件"
        ],
        [
          "Presidential",
          "共 2 件"
        ],
        [
          "星空聯盟金卡",
          "共 2 件"
        ]
      ],
      "pieceNote": "國際線 Economy Basic 付費機票每件限 23 kg。",
      "note": "僅列 Basic 付費機票。Classic、Full 及哩程票的重量或件數另計，部分航點有季節性限制。",
      "sources": [
        [
          "會員行李修正表 · PDF",
          "https://www.copaair.com/assets/ENG-COM-23-136-Correction-Change-in-free-baggage-allowance-for-PreferMember-passengers.pdf#page=1"
        ],
        [
          "運送條款 · PDF",
          "https://www.copaair.com/assets/contrato-de-transporte-en-jun-2025.pdf#page=35"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.copaair.com/assets/carry-on-baggage-policy-update.pdf#page=1"
      ],
      [
        "經濟艙票價",
        "https://help.copaair.com/hc/en-us/articles/360051189074-What-are-the-fare-classes-Copa-Airlines-offers"
      ]
    ],
    "venue": "巴拿馬城 PTY · Copa Club",
    "loungeRows": [
      [
        "星空聯盟金卡",
        "第 2 航廈",
        "未列明"
      ],
      [
        "商務艙",
        "第 2 航廈",
        "未列明"
      ],
      [
        "單次入場券",
        "第 1、2 航廈擇一，限本人使用",
        "可帶未滿 2 歲嬰兒"
      ]
    ],
    "loungeSources": [
      [
        "Copa Club",
        "https://www.copaair.com/en-gs/news/copa-club-at-t2/"
      ],
      [
        "單次入場券",
        "https://www.copaair.com/assets/Launching-of-Copa-Club-Digital-Passes-through-the-Mobile-App.pdf/#page=1"
      ]
    ]
  },
  "OU": {
    "scope": "歐洲線 FlyEasy 經濟艙",
    "summary": [
      "歐洲線 · FlyEasy",
      "1 件 8 kg",
      "FlyEasy 經濟艙",
      "不含託運",
      "可加購 1 × 23 kg"
    ],
    "cabin": [
      [
        "FlyEasy",
        "1 件 8 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "FlyEasy",
        "不含託運"
      ]
    ],
    "checked": "可加購首件 23 kg 行李，三邊合計上限為 158 cm。",
    "memberBags": {
      "scope": "克羅埃西亞航空自營經濟艙 · 含託運行李的標準票價",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Frequent Traveller",
          "共 2 件"
        ],
        [
          "Senator",
          "+1 件"
        ],
        [
          "HON Circle",
          "+1 件"
        ]
      ],
      "pieceNote": "表列經濟艙的原票行李及加贈行李每件均限 23 kg。商務艙須另查票價條件。",
      "note": "FlyEasy 票價不適用會員額外免費託運禮遇。",
      "sources": [
        [
          "Miles & More 各級行李規定（註 15–19）",
          "https://www.miles-and-more.com/it/en/program/status-benefits/status-level-comparison.html"
        ]
      ]
    },
    "bagSources": [
      [
        "FlyEasy 行李表",
        "https://www.croatiaairlines.com/resources/documents/excess_baggage_charges.pdf#page=1"
      ]
    ],
    "venue": "札格瑞布 · Primeclass Business Lounge",
    "loungeRows": [
      [
        "星空聯盟金卡",
        "搭乘克羅埃西亞航空",
        "1 人"
      ],
      [
        "商務艙",
        "須符合入場資格",
        "未列明"
      ]
    ],
    "loungeNote": "非申根區旅客須在查驗護照前入場。",
    "loungeSources": [
      [
        "札格瑞布機場貴賓室",
        "https://www.zagreb-airport.hr/en/passengers/at-the-airport/facilities-services/primeclass-business-lounge/110"
      ],
      [
        "機場會員與攜伴規則",
        "https://www.zagreb-airport.hr/UserDocsImages/dokumenti/Terms%20of%20use%20-%20Prime%20Class%20Lounge.pdf#page=2"
      ]
    ]
  },
  "MS": {
    "scope": "國際線 Economy Flex",
    "summary": [
      "自營國際線 · Economy Flex",
      "1 件 8 kg",
      "55 × 40 × 23 cm",
      "2 × 23 kg",
      "往返或經阿斯馬拉限 1 件"
    ],
    "cabin": [
      [
        "Economy Flex",
        "1 件 8 kg，55 × 40 × 23 cm"
      ]
    ],
    "table": [
      [
        "適用航線",
        "免費託運"
      ],
      [
        "一般國際線",
        "通常 2 × 23 kg"
      ],
      [
        "往返或經阿斯馬拉",
        "1 × 23 kg"
      ]
    ],
    "checked": "每件三邊合計不得超過 158 cm，其他票種另查。",
    "memberBags": {
      "scope": "埃及航空自營國際線 · 憑星空聯盟金卡",
      "columns": [
        "經濟艙",
        "商務艙"
      ],
      "rows": [
        [
          "Silver",
          "依票面",
          "依票面"
        ],
        [
          "Gold",
          "+1 件",
          "+1 件"
        ],
        [
          "Elite",
          "+1 件",
          "+1 件"
        ],
        [
          "Platinum",
          "+1 件",
          "+1 件"
        ],
        [
          "其他星空聯盟金卡",
          "+1 件",
          "+1 件"
        ]
      ],
      "pieceNote": "星盟金卡依搭乘艙等，經濟艙每件 23 kg，商務艙每件 32 kg。",
      "note": "以會員卡上的聯盟標誌確認資格。Silver 個別航線優惠須另查。會籍對應參考 Upgraded Points，件數與重量依埃及航空公告。",
      "sources": [
        [
          "國際線行李",
          "https://www.egyptair.com/en/fly/baggage/pages/baggage-allowance.aspx"
        ],
        [
          "卡級對應 · Upgraded Points",
          "https://upgradedpoints.com/travel/airlines/the-star-alliance/"
        ]
      ]
    },
    "bagSources": [
      [
        "國際線行李",
        "https://www.egyptair.com/en/fly/baggage/pages/baggage-allowance.aspx"
      ],
      [
        "Economy Flex",
        "https://www.egyptair.com/en/Pages/EconomyFlex.aspx"
      ]
    ],
    "venue": "開羅 · 依出發航廈及登機區分館",
    "loungeRows": [
      [
        "星空聯盟金卡",
        "起飛前使用有星盟金卡標誌的指定貴賓室",
        "未列明"
      ],
      [
        "國際線商務艙",
        "可憑艙等入場",
        "未列明"
      ],
      [
        "Economy Flex",
        "票價未含入場權",
        "不適用"
      ]
    ],
    "loungeSources": [
      [
        "Economy Flex",
        "https://www.egyptair.com/en/Pages/EconomyFlex.aspx"
      ],
      [
        "埃及航空各館",
        "https://www.egyptair.com/en/fly/lounges/Pages/default.aspx"
      ]
    ],
    "loungeNote": "T3 分國際線與國內線。T2 出發及季節性航廈分別使用指定 CAC 館及 Loloa 館。"
  },
  "ET": {
    "scope": "國際線經濟艙常見額度",
    "summary": [
      "國際線經濟艙",
      "1 件 7 kg",
      "另帶個人物品合計限 3 kg",
      "2 × 23 kg",
      "一般計件航線"
    ],
    "cabin": [
      [
        "手提行李",
        "1 件 7 kg，55 × 40 × 23 cm"
      ],
      [
        "額外物品",
        "筆電、手袋等合計限 3 kg"
      ]
    ],
    "table": [
      [
        "適用航線",
        "免費託運"
      ],
      [
        "一般計件航線",
        "2 × 23 kg"
      ]
    ],
    "checked": "部分航線適用不同額度，可用官網計算器依出發地與目的地查詢。",
    "memberBags": {
      "scope": "衣索比亞航空自營國際線 · ShebaMiles",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Blue",
          "+5 kg",
          "加重不加件"
        ],
        [
          "Silver",
          "+15 kg",
          "+1 件"
        ],
        [
          "Gold",
          "+20 kg",
          "+1 件"
        ],
        [
          "Platinum",
          "+32 kg",
          "+2 件"
        ]
      ],
      "pieceNote": "依卡級。Silver 加 1 件 23 kg，Gold 加 1 件 32 kg，Platinum 加 2 件，每件 23 kg。",
      "note": "Blue 僅在國際線加 5 kg，計件制不增加件數，單件仍不得超過 32 kg。",
      "sources": [
        [
          "ShebaMiles 各級託運",
          "https://shebamiles.ethiopianairlines.com/status-and-benefits/program-benefits"
        ]
      ]
    },
    "bagSources": [
      [
        "行李額度與計算器",
        "https://www.ethiopianairlines.com/information/baggage-information/baggage-calculator"
      ]
    ],
    "venue": "阿迪斯阿貝巴 T2 各貴賓室",
    "loungeRows": [
      [
        "國際線商務艙",
        "Cloud Nine Lounge",
        "依當站確認"
      ],
      [
        "ShebaMiles 白金卡",
        "ShebaMiles Platinum Lounge",
        "依當站確認"
      ],
      [
        "ShebaMiles 金卡或其他星空聯盟金卡",
        "Star Alliance Gold Lounge",
        "依當站確認"
      ],
      [
        "ShebaMiles 銀卡",
        "ShebaMiles Silver Lounge",
        "依當站確認"
      ],
      [
        "其他旅客",
        "可洽詢付費入場",
        "依當站確認"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室",
        "https://www.ethiopianairlines.com/lounge-access"
      ],
      [
        "各館入場資格",
        "https://www.ethiopianairlines.com/services/services-at-the-airport/lounges-at-addis-ababa"
      ]
    ],
    "loungeNote": "阿迪斯阿貝巴 T2 自預計起飛前 5 小時開放入場。憑商務艙使用 Cloud Nine 時須出示本站出發的商務艙登機證。"
  },
  "AZ": {
    "scope": "歐洲線經濟艙",
    "summary": [
      "歐洲線經濟艙",
      "Basic 僅含小包",
      "其他列出票種另含 1 件 8 kg",
      "Basic、Light 不含託運",
      "Comfort、Flex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Basic",
        "僅座椅下小包 1 件"
      ],
      [
        "Light、Comfort、Flex",
        "小包 1 件，另含登機行李 1 件 8 kg"
      ]
    ],
    "cabinNote": "座椅下小包尺寸上限為 40 × 30 × 15 cm。Basic 可於起飛前至少 2 小時加購登機行李。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic、Light",
        "不含託運"
      ],
      [
        "Comfort、Flex",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "ITA 自營經濟艙 · 含託運行李的標準票價",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Frequent Traveller",
          "+1 件"
        ],
        [
          "Senator",
          "+1 件"
        ],
        [
          "HON Circle",
          "+1 件"
        ]
      ],
      "pieceNote": "依艙等及航線。經濟艙、豪經艙及國內線 Superior 每件 23 kg，國際線商務艙每件 32 kg。",
      "note": "經濟艙 Basic、Light 不適用。",
      "sources": [
        [
          "Miles & More 各級行李規定（註 15–19）",
          "https://www.miles-and-more.com/it/en/program/status-benefits/status-level-comparison.html"
        ],
        [
          "ITA 託運票種限制",
          "https://www.ita-airways.com/ly/en/manage-my-bookings/extra-services/extra-baggage/extra-baggage-terms-and-conditions"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.ita-airways.com/us/en/book-and-prepare/travel-information/baggage/carry-on-baggage"
      ],
      [
        "託運行李",
        "https://www.ita-airways.com/gb/en/book-and-prepare/travel-information/baggage/checked-baggage"
      ]
    ],
    "venue": "ITA 航空 · 指定貴賓室",
    "loungeRows": [
      [
        "星空聯盟金卡",
        "搭乘 ITA 自營航班，限出發日使用",
        "1 人，同班機"
      ],
      [
        "Miles & More Frequent Traveller",
        "適用的自營貴賓室",
        "限本人"
      ]
    ],
    "loungeSources": [
      [
        "各館入場條件",
        "https://www.ita-airways.com/gb/en/book-and-prepare/travel-information/at-the-airport/lounges/lounges-admission"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "LO": {
    "scope": "歐洲線經濟艙",
    "summary": [
      "歐洲線經濟艙",
      "1 件 8 kg",
      "另可帶 1 件 2 kg 小包",
      "Saver 不含託運",
      "Standard、Flex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "登機行李",
        "1 件 8 kg"
      ],
      [
        "座椅下個人物品",
        "手提包或小背包 1 件 2 kg，40 × 35 × 12 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Saver",
        "不含託運"
      ],
      [
        "Standard、Flex",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "LOT 自營經濟艙 · 含 Saver",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Frequent Traveller",
          "+1 件"
        ],
        [
          "Senator",
          "+1 件"
        ],
        [
          "HON Circle",
          "+1 件"
        ],
        [
          "星空聯盟金卡",
          "+1 件"
        ]
      ],
      "pieceNote": "經濟艙每件 23 kg。其他艙等請按票種確認加贈件限重。",
      "note": "Saver 加額後共 1 件 23 kg。Frequent Traveller 限經濟艙，其他三種資格搭乘豪華經濟艙與商務艙也可加 1 件。",
      "sources": [
        [
          "LOT 會員各艙等額度",
          "https://www.lot.com/be/fr/help-center/baggage/can-i-take-an-extra-baggage-as-a-miles-and-more-member"
        ],
        [
          "Miles & More 各級行李規定（註 15–19）",
          "https://www.miles-and-more.com/it/en/program/status-benefits/status-level-comparison.html"
        ]
      ]
    },
    "bagSources": [
      [
        "短中程行李及會員加額",
        "https://www.lot.com/pl/en/journey/baggage/short-haul-baggage"
      ]
    ],
    "venue": "華沙蕭邦機場 · Polonez、Mazurek",
    "loungeRows": [
      [
        "星空聯盟金卡",
        "持當日自華沙出發的星盟自營航班登機證",
        "1 人，同班機"
      ]
    ],
    "loungeSources": [
      [
        "華沙貴賓室",
        "https://www.lot.com/us/en/legal-documents/rules-of-entry-to-lot-business-lounges"
      ]
    ]
  },
  "LH": {
    "scope": "歐洲線經濟艙",
    "summary": [
      "歐洲線經濟艙",
      "Basic 僅含小包",
      "其他列出票種另含 1 件 8 kg",
      "Basic、Light 不含託運",
      "Comfort、Flex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Basic",
        "僅座椅下小包 1 件"
      ],
      [
        "Light、Comfort、Flex",
        "小包 1 件，另含登機行李 1 件 8 kg"
      ]
    ],
    "cabinNote": "座椅下小包尺寸上限為 40 × 30 × 15 cm。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic、Light",
        "不含託運"
      ],
      [
        "Comfort、Flex",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "自營歐洲線經濟艙 · 含託運行李的標準票價",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Frequent Traveller",
          "共 2 件"
        ],
        [
          "Senator",
          "共 2 件"
        ],
        [
          "HON Circle",
          "共 2 件"
        ]
      ],
      "pieceNote": "表列歐洲線經濟艙每件限 23 kg。",
      "note": "歐洲線經濟艙 Basic、Light 不含免費託運。符合規定的洲際線 Economy Light，Senator、HON Circle 及星盟金卡可在機場報到櫃檯免費登記 1 件。預先加購須付費，部分中東及北非航點除外。",
      "carry": "星空聯盟金卡、Senator、HON Circle，Basic 可多帶 1 件 8 kg 登機行李。",
      "sources": [
        [
          "Miles & More 各級行李規定（註 15–19）",
          "https://www.miles-and-more.com/it/en/program/status-benefits/status-level-comparison.html"
        ],
        [
          "漢莎洲際線 Light 例外",
          "https://www.lufthansa.com/si/en/prepare-for-your-trip/baggage/free-baggage"
        ]
      ]
    },
    "bagSources": [
      [
        "歐洲與洲際線行李",
        "https://www.lufthansa.com/rs/en/prepare-for-your-trip/baggage/free-baggage"
      ],
      [
        "Basic 票價",
        "https://www.lufthansa.com/be/en/prepare-for-your-trip/travel-classes/economy-basic"
      ]
    ],
    "venue": "漢莎航空 · 當日星盟航班",
    "loungeRows": [
      [
        "星空聯盟金卡",
        "Senator 或 Business Lounge，須一起進出",
        "1 人，同班機"
      ],
      [
        "商務艙",
        "憑機票使用 Business Lounge",
        "限本人"
      ]
    ],
    "loungeSources": [
      [
        "漢莎貴賓室",
        "https://www.lufthansa.com/ge/en/admission-rules.html"
      ]
    ]
  },
  "ZH": {
    "scope": "台灣往返中國大陸經濟艙",
    "summary": [
      "台灣往返中國大陸",
      "1 件 5 kg",
      "另可帶 1 件個人物品",
      "0–2 件",
      "每件限 23 kg，特價票不含託運"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 5 kg，另可帶 1 件個人物品"
      ]
    ],
    "cabinNote": "手提行李限 55 × 40 × 20 cm。個人物品須能放在前方座椅下。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "特價票",
        "不含託運"
      ],
      [
        "標準、悅選",
        "1 × 23 kg"
      ],
      [
        "甄選、無憂",
        "2 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "深航自營經濟艙 · 中國大陸境內計重，兩岸及國際線計件",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "銀卡",
          "+20 kg",
          "+1 件"
        ],
        [
          "金卡",
          "+20 kg",
          "+1 件"
        ],
        [
          "白金卡",
          "+30 kg",
          "+1 件"
        ],
        [
          "終身白金卡",
          "+30 kg",
          "+1 件"
        ],
        [
          "其他星盟金卡",
          "+20 kg",
          "+1 件"
        ]
      ],
      "pieceNote": "鳳凰知音銀卡以上依艙等。經濟艙、豪經艙每件 23 kg，商務艙、頭等艙每件 32 kg。其他星盟金卡各艙等均為 23 kg。",
      "sources": [
        [
          "深航會員行李規則",
          "https://globalpage.shenzhenair.com/webfile/zhair/cms/static/pages/wcm/static-footer/GeneralConditionsOfCarriage/v2605_zh_Baggage%2Btransportation%2Brules%2Bof%2BShenzhen%2BAirlines%2BCo.%2C%2BLtd.pdf#page=14"
        ]
      ]
    },
    "bagSources": [
      [
        "行李規則及會員額度",
        "https://mobile.shenzhenair.com/file/baggagerules_cn.html"
      ]
    ],
    "venue": "深圳機場 · 尊鵬閣",
    "loungeRows": [
      [
        "鳳凰知音銀卡",
        "搭乘深航，國際廳免費，國內廳須兌換 3,000 公里",
        "未列明"
      ],
      [
        "鳳凰知音金卡、白金卡、星空聯盟金卡",
        "憑合格會籍入場",
        "未列明"
      ],
      [
        "深航商務艙",
        "憑艙等入場",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "尊鵬閣",
        "https://globalpage.shenzhenair.com/zhair/cms/static/pages/wcm/static-navigation/Itinerary/BoadingServices/KingLoungeIntroduction/KingLoungeIntroduction_en?language_id=102"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "SA": {
    "scope": "非洲境內國際線經濟艙",
    "summary": [
      "非洲境內國際線",
      "1 件 8 kg",
      "另可帶 1 件小包",
      "2 × 23 kg",
      "南非國內線 1 × 23 kg"
    ],
    "cabin": [
      [
        "登機行李",
        "1 件 8 kg，56 × 36 × 23 cm"
      ],
      [
        "小手提包或薄型筆電包",
        "1 件，40 × 30 × 10 cm"
      ]
    ],
    "table": [
      [
        "適用航線",
        "免費託運"
      ],
      [
        "非洲境內國際線",
        "2 × 23 kg"
      ],
      [
        "南非國內線",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "南非航空自營航班 · Voyager 會員",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Blue",
          "無加額"
        ],
        [
          "Silver",
          "+1 件"
        ],
        [
          "Gold",
          "+1 件"
        ],
        [
          "Platinum",
          "+1 件"
        ],
        [
          "Lifetime Platinum",
          "+2 件"
        ],
        [
          "星空聯盟金卡",
          "+1 件"
        ]
      ],
      "pieceLabel": "依訂位艙等",
      "pieceNote": "Voyager 金卡及星盟金卡依訂位艙等，經濟艙每件 23 kg、商務艙 32 kg。銀卡固定 23 kg，白金及終身白金卡固定每件 32 kg。",
      "note": "另含其他星盟航段時，請核對聯程適用的會員條款。",
      "sources": [
        [
          "Voyager 額外行李",
          "https://www.flysaa.com/manage-fly/baggage/checked-baggage"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.flysaa.com/en/manage-fly/baggage/hand-baggage"
      ],
      [
        "航線託運與會員加額",
        "https://www.flysaa.com/en/manage-fly/baggage/checked-baggage"
      ]
    ],
    "venue": "南非航空 · The Lounge 出發館及國際抵達館",
    "loungeRows": [
      [
        "自營商務艙",
        "Premium 出發館，或約翰尼斯堡自營國際線抵達館",
        "限本人"
      ],
      [
        "Voyager 銀卡",
        "Premium 出發館，國際線限自營航班",
        "限本人"
      ],
      [
        "Voyager 金卡",
        "Premium 出發館",
        "1 人，抵達館限本人"
      ],
      [
        "Voyager 白金卡、終身白金卡",
        "指定 Premium 及 Platinum 出發館",
        "白金 2 人、終身白金 3 人，抵達館限 1 人"
      ],
      [
        "星空聯盟金卡",
        "指定 Premium 出發館，須搭乘星盟航班",
        "同班機 1 人"
      ]
    ],
    "loungeSources": [
      [
        "各館入場與攜伴人數",
        "https://www.flysaa.com/manage-fly/before-flying/at-the-airport/lounges"
      ]
    ],
    "loungeNote": "約翰尼斯堡國際抵達館的航空公司資格限南非航空自營抵達航班。"
  },
  "LX": {
    "scope": "歐洲線經濟艙",
    "summary": [
      "歐洲線經濟艙",
      "Basic 僅含小包",
      "其他列出票種另含 1 件 8 kg",
      "Basic、Light 不含託運",
      "Comfort、Flex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Basic",
        "僅座椅下小包 1 件"
      ],
      [
        "Light、Comfort、Flex",
        "小包 1 件，另含登機行李 1 件 8 kg"
      ]
    ],
    "cabinNote": "座椅下小包尺寸上限為 40 × 30 × 15 cm。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic、Light",
        "不含託運"
      ],
      [
        "Comfort、Flex",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "自營歐洲線經濟艙 · 含託運行李的標準票價",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Frequent Traveller",
          "共 2 件"
        ],
        [
          "Senator",
          "共 2 件"
        ],
        [
          "HON Circle",
          "共 2 件"
        ],
        [
          "星空聯盟金卡",
          "+1 件",
          "Comfort、Flex"
        ]
      ],
      "pieceNote": "表列歐洲線經濟艙每件限 23 kg，含星空聯盟金卡在 Comfort、Flex 的加贈件。商務艙一般票價每件限 32 kg。",
      "note": "經濟艙 Basic、Light 不含免費託運。商務艙一般票價的 Frequent Traveller 共 2 件，Senator 及 HON Circle 共 3 件。",
      "carry": "星空聯盟金卡、Senator、HON Circle，Basic 可多帶 1 件 8 kg 登機行李。",
      "sources": [
        [
          "Miles & More 各級行李規定（註 15–19）",
          "https://www.miles-and-more.com/it/en/program/status-benefits/status-level-comparison.html"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.swiss.com/tz/en/prepare/baggage/hand-baggage"
      ],
      [
        "託運與會員加額",
        "https://www.swiss.com/ro/en/prepare/baggage/checked-baggage"
      ]
    ],
    "venue": "瑞航 · Senator 或 Business Lounge",
    "loungeRows": [
      [
        "星空聯盟金卡",
        "出示當日星盟航班登機證及金卡，須一起進出",
        "1 人，同班機"
      ]
    ],
    "loungeSources": [
      [
        "瑞航貴賓室",
        "https://www.swiss.com/mk/en/fly/airport/lounges/admission-rules"
      ]
    ]
  },
  "TP": {
    "scope": "歐洲線經濟艙",
    "summary": [
      "歐洲線經濟艙",
      "1 件 10 kg",
      "另可帶 1 件 2 kg 個人物品",
      "Discount 不含託運",
      "Classic、Plus 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "登機行李",
        "1 件 10 kg"
      ],
      [
        "個人物品",
        "1 件 2 kg，40 × 30 × 15 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Discount",
        "不含託運"
      ],
      [
        "Classic、Plus",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "TAP 經濟艙 · 計重欄僅限星盟聯程",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "依票面",
          "依票面"
        ],
        [
          "Gold",
          "+20 kg",
          "+1 件"
        ],
        [
          "Navigator",
          "+20 kg",
          "+1 件"
        ],
        [
          "星空聯盟金卡",
          "+20 kg",
          "+1 件"
        ]
      ],
      "pieceNote": "依艙等。經濟艙每件 23 kg，商務艙加 1 件 32 kg。",
      "note": "TAP 自營各票價按件計。搭乘兩家以上星盟成員的合格聯程才適用計重欄，計重與計件擇一。",
      "sources": [
        [
          "TAP 會員與聯程託運額度",
          "https://www.flytap.com/en-gb/information/baggage/hold-baggage"
        ],
        [
          "各級會員權益",
          "https://www.flytap.com/en-us/miles-and-go"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.flytap.com/en-lt/information/baggage/hand-baggage"
      ],
      [
        "票種與託運",
        "https://www.flytap.com/en-us/bookings/tap-fares"
      ],
      [
        "金卡權益",
        "https://www.flytap.com/en-fi/miles-and-go/statuses"
      ]
    ],
    "venue": "里斯本 · TAP Premium Lounge Tejo、Atlântico",
    "loungeRows": [
      [
        "TAP Miles&Go 金卡",
        "搭乘 TAP 或星空聯盟自營航班",
        "1 人，同班機"
      ],
      [
        "星空聯盟金卡",
        "憑合格會籍入場",
        "未列明"
      ],
      [
        "商務艙",
        "憑艙等入場",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "各地貴賓室",
        "https://www.flytap.com/en-pt/manage-booking/extras/lounges"
      ],
      [
        "金卡權益",
        "https://www.flytap.com/en-fi/miles-and-go/statuses"
      ]
    ]
  },
  "TK": {
    "scope": "國際線經濟艙",
    "summary": [
      "國際線經濟艙",
      "1 件 8 kg",
      "另可帶 1 件 4 kg 個人物品",
      "依航線、票價",
      "部分 EcoFly 不含託運"
    ],
    "cabin": [
      [
        "登機行李",
        "1 件 8 kg，55 × 40 × 23 cm"
      ],
      [
        "個人物品",
        "1 件 4 kg，40 × 30 × 15 cm"
      ]
    ],
    "table": [
      [
        "適用條件",
        "免費託運"
      ],
      [
        "部分 EcoFly 航線",
        "不含託運"
      ],
      [
        "計件制",
        "每件限 23 kg，件數依航線與票價"
      ],
      [
        "計重制",
        "總重依航線與票價"
      ]
    ],
    "memberBags": {
      "scope": "土耳其航空自營航班 · 經濟艙",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Classic Plus",
          "+10 kg",
          "無加額"
        ],
        [
          "Elite",
          "+20 kg",
          "+1 件"
        ],
        [
          "Elite Plus",
          "+25 kg",
          "+1 件"
        ],
        [
          "星空聯盟金卡",
          "+20 kg",
          "+1 件"
        ]
      ],
      "pieceNote": "依艙等。經濟艙每件 23 kg，商務艙每件 32 kg。",
      "note": "Classic Plus 的 10 kg 僅限計重制航線。",
      "sources": [
        [
          "Miles&Smiles 卡級與託運規則（註 10）",
          "https://www.turkishairlines.com/zh-int/miles-and-smiles/miles-features/benefits-and-privileges/"
        ],
        [
          "星空聯盟金卡計重、計件規定",
          "https://www.turkishairlines.com/en-be/any-questions/checked-baggage/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.turkishairlines.com/en-cn/any-questions/carry-on-baggage/"
      ],
      [
        "託運額度試算與金卡加額",
        "https://www.turkishairlines.com/zh-tw/any-questions/checked-baggage/"
      ]
    ],
    "venue": "土耳其航空 · 國際線與伊斯坦堡國內線貴賓室",
    "loungeRows": [
      [
        "星空聯盟金卡",
        "搭乘土航國際線經濟艙",
        "1 人，同班機"
      ],
      [
        "Miles&Smiles Elite、Elite Plus",
        "搭乘土航國際線經濟艙，也可選擇家庭攜伴",
        "1 位同班機旅客，或配偶及未滿 25 歲子女"
      ],
      [
        "國內線 Classic Plus、Elite",
        "伊斯坦堡國內線 Miles&Smiles 館",
        "Classic Plus 限本人，Elite 可帶 1 人或配偶及子女"
      ],
      [
        "國內線商務艙、Elite Plus",
        "伊斯坦堡國內線 Business 館",
        "Elite Plus 可帶 1 人或配偶及子女"
      ]
    ],
    "loungeSources": [
      [
        "國際線貴賓室",
        "https://www.turkishairlines.com/en-th/flights/fly-different/international-lounge/"
      ],
      [
        "土航 · 伊斯坦堡館別與攜伴",
        "https://www.turkishairlines.com/en-de/istanbul-airport/faq/"
      ],
      [
        "土航 · 國內線分館",
        "https://www.turkishairlines.com/de-int/flights/fly-different/domestic-lounge/"
      ]
    ]
  },
  "AR": {
    "scope": "阿根廷國內線 · 經濟艙",
    "summary": [
      "阿根廷國內線",
      "Base 僅含個人物品",
      "Base 限 3 kg，Plus、Flex 另含 1 件 8 kg",
      "Base、Plus 不含託運",
      "Flex 含 1 × 15 kg"
    ],
    "cabin": [
      [
        "Base",
        "個人物品 1 件 3 kg，登機箱需另購"
      ],
      [
        "Plus、Flex",
        "個人物品 1 件，另含登機行李 1 件 8 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Base、Plus",
        "不含託運"
      ],
      [
        "Flex",
        "1 × 15 kg"
      ]
    ],
    "checked": "歐洲線的 Plus、Flex 各含 1 × 23 kg。",
    "memberBags": {
      "scope": "阿根廷航空自營 · 國內線 Flex 經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Oro",
          "+1 件"
        ],
        [
          "Platino",
          "+1 件"
        ],
        [
          "Diamante",
          "+1 件"
        ],
        [
          "天合聯盟 Elite",
          "+1 件"
        ],
        [
          "天合聯盟 Elite Plus",
          "+1 件"
        ]
      ],
      "pieceNote": "依航線及艙等。此例國內線 Flex 經濟艙加 1 件 15 kg，連同原票共 2 件，每件 15 kg。",
      "note": "特殊行李另有規定。",
      "sources": [
        [
          "Aerolíneas Plus 額外託運",
          "https://www.aerolineas.com.ar/terminos-y-condiciones-equipaje-adicional-especial"
        ]
      ]
    },
    "bagSources": [
      [
        "票價與行李表",
        "https://content.services.aerolineas.com.ar/media/documents/BRANDED_FARES_19MAY2026_IT.pdf#page=1"
      ]
    ],
    "venue": "布宜諾斯艾利斯 EZE · Salón Cóndor",
    "loungeRows": [
      [
        "Aerolíneas Plus Platino",
        "符合入場及邀賓條件",
        "1 人"
      ],
      [
        "Aerolíneas Plus Diamante",
        "符合入場及邀賓條件",
        "3 人"
      ],
      [
        "商務艙、豪華經濟艙",
        "搭乘阿根廷航空國際或區域航班",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "Salón Cóndor",
        "https://www.aerolineas.com.ar/salon-condor"
      ]
    ]
  },
  "AM": {
    "scope": "墨西哥國內線 · Básica",
    "summary": [
      "墨西哥國內線 · Básica",
      "合計 10 kg",
      "手提 1 件＋個人物品 1 件",
      "不含託運",
      "首件起收費"
    ],
    "cabin": [
      [
        "Básica",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Básica",
        "首件起收費"
      ]
    ],
    "memberBags": {
      "scope": "墨西哥國內線 · Básica 經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Plata",
          "首件免費"
        ],
        [
          "Oro",
          "首件免費"
        ],
        [
          "Platino",
          "首件免費"
        ],
        [
          "Titanio",
          "首件免費"
        ]
      ],
      "pieceNote": "免收首件費用，單件限重請查票面。",
      "note": "Básica 原票不含託運。Titanio 在 Básica、Light 票價不可改用免費運動器材託運。",
      "sources": [
        [
          "Aeroméxico Rewards 各級禮遇",
          "https://www.aeromexico.com/es-mx/aeromexico-rewards/conoce"
        ],
        [
          "Básica 會員例外",
          "https://www.vuela.aeromexico.com/branded-fares/basic/"
        ]
      ]
    },
    "bagSources": [
      [
        "Básica 票價",
        "https://www.vuela.aeromexico.com/familias-tarifarias/basica/"
      ],
      [
        "國內線託運",
        "https://www.vuela.aeromexico.com/branded-fares/basic/"
      ]
    ],
    "venue": "墨西哥航空 · Salones Premier",
    "loungeRows": [
      [
        "Platino",
        "符合資格的票種，同一筆訂位須含國際航段",
        "1 人，同行程"
      ],
      [
        "Titanio",
        "符合資格的票種，同一筆訂位須含國際航段",
        "2 人，同行程"
      ],
      [
        "Básica 的 V 艙",
        "未含這項會員禮遇",
        "不適用"
      ]
    ],
    "loungeSources": [
      [
        "會員與貴賓室",
        "https://www.aeromexico.com/es-mx/aeromexico-rewards/conoce"
      ],
      [
        "Premier 入場條件",
        "https://www.vuela.aeromexico.com/branded-fares/premier-one/"
      ]
    ],
    "loungeNote": "2026 年 9 月 1 日起購買的墨西哥國內線機票，單憑 Premier 艙等不含貴賓室。"
  },
  "UX": {
    "scope": "中短程國際線經濟艙",
    "summary": [
      "中短程國際線",
      "1 件 10 kg",
      "另可帶 1 件個人物品",
      "Lite 不含託運",
      "Standard、Flex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "登機箱",
        "1 件 10 kg，55 × 35 × 25 cm"
      ],
      [
        "座椅下小包",
        "1 件，40 × 30 × 15 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Lite",
        "不含託運"
      ],
      [
        "Standard、Flex",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "歐洲航空自營航班 · SUMA 會員",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "第 1 件額外行李免費"
        ],
        [
          "Gold",
          "第 1 件額外行李免費"
        ],
        [
          "Platinum",
          "第 1 件額外行李免費"
        ],
        [
          "天合聯盟 Elite、Elite Plus",
          "第 1 件額外行李免費"
        ]
      ],
      "pieceNote": "經濟艙每件 23 kg，商務艙每件 32 kg。多託運 1 件可免件費，但全部行李仍須在原票總重量內。",
      "note": "聯營及轉機航段另查實際承運航空公司規定。",
      "sources": [
        [
          "Air Europa 額外行李免件費條件",
          "https://www.aireuropa.com/es/en/aea/travel-information/baggage/checked-baggage.html"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.aireuropa.com/us/en/aea/travel-information/baggage/carry-on-luggage.html"
      ],
      [
        "票價與託運",
        "https://www.aireuropa.com/es/en/aea/aexperience/our-fares.html"
      ]
    ],
    "venue": "Air Europa · 出發及轉機機場指定貴賓室",
    "loungeRows": [
      [
        "SUMA 金卡、白金卡、天合聯盟 Elite Plus",
        "搭乘聯盟國際線或當日轉接該航班",
        "1 人"
      ],
      [
        "商務艙",
        "憑艙等入場",
        "未列明"
      ]
    ],
    "loungeNote": "會員攜伴時，兩人須搭乘同一班 Air Europa 自營航班。",
    "loungeSources": [
      [
        "貴賓室",
        "https://www.aireuropa.com/es/en/aea/aexperience/salas-vip.html"
      ]
    ]
  },
  "MU": {
    "scope": "台灣往返中國大陸",
    "summary": [
      "台灣往返中國大陸",
      "1 件 8 kg",
      "另可帶 1 件個人物品",
      "0–2 件",
      "每件限 23 kg，Basic 不含託運"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 8 kg，另可帶 1 件座椅下小包"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic",
        "不含託運"
      ],
      [
        "Standard",
        "1 × 23 kg"
      ],
      [
        "Flexible 或訂位艙等 Y、B",
        "2 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "東航、上航 · 經濟艙",
      "columns": [
        "境內計重",
        "國際計重",
        "國際計件"
      ],
      "rows": [
        [
          "銀卡",
          "+20 kg",
          "+10 kg",
          "+1 件"
        ],
        [
          "金卡",
          "+40 kg",
          "+20 kg",
          "+1 件"
        ],
        [
          "白金卡",
          "+40 kg",
          "+20 kg",
          "+1 件"
        ]
      ],
      "pieceNote": "銀卡依艙等，經濟艙每件 23 kg、商務艙及頭等艙 32 kg。金卡、白金卡在表列經濟艙也可加 1 件 32 kg。",
      "note": "境內指中國大陸境內線。兩岸航線適用表列國際線額度，依票面選計重或計件。限 MU 或 FM 班號且由東航或上航執飛。",
      "sources": [
        [
          "東方萬里行卡級禮遇",
          "https://easternmiles.ceair.com/member/huiyuanshouce/app/zlxz/vipRight2.html"
        ],
        [
          "兩岸線票種與單件限重",
          "https://eb.ceair.com/activity/travellernotice/app/index.html"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://global.ceair.com/global/en_USD/Announcement/BaggageService/CarryonBaggage/"
      ],
      [
        "託運行李表",
        "https://global.ceair.com/global/en_static/Announcement/BaggageService/FreeBaggageAllowanceandSpecifications/index.html"
      ]
    ],
    "venue": "東航與上海航空 · 指定貴賓室",
    "loungeRows": [
      [
        "東方萬里行銀卡",
        "當日搭東航或上航，使用商務艙或金銀卡貴賓室",
        "同班東方小飛人會員 2 人"
      ],
      [
        "東方萬里行金卡",
        "當日搭東航或上航，使用商務艙或金銀卡貴賓室",
        "同班東方小飛人會員 2 人，搭頭等或商務艙可再帶同班 1 人"
      ],
      [
        "東方萬里行白金卡",
        "當日搭東航或上航，使用頭等、商務艙或白金會員貴賓室",
        "同班 1 人及同班東方小飛人會員 2 人"
      ],
      [
        "頭等艙、商務艙",
        "上海虹橋第 2 航廈 21 公尺層貴賓室僅開放這兩種艙等",
        "限本人"
      ]
    ],
    "loungeSources": [
      [
        "會員貴賓室權益",
        "https://easternmiles.ceair.com/member/huiyuanshouce/app/zlxz/vipRight2.html"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "GA": {
    "scope": "國際線經濟艙，2026 年 9 月 1 日起開票",
    "summary": [
      "國際線 · 2026/9/1 起開票",
      "1 件 7 kg",
      "經濟艙",
      "0–2 件",
      "每件限 23 kg，Saver 不含託運"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 7 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Saver",
        "不含託運"
      ],
      [
        "Standard",
        "1 × 23 kg"
      ],
      [
        "Smart、Flex",
        "2 × 23 kg"
      ]
    ],
    "checked": "新制採計件。此前開立的原票原則上按總重計，旅客主動改票後可能改採計件制。",
    "memberBags": {
      "scope": "印尼鷹航自營 · 2026 年 9 月 1 日起開票的計件制機票",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Blue",
          "首件預購 95 折"
        ],
        [
          "Silver",
          "首件預購 5 折"
        ],
        [
          "Gold",
          "+1 件"
        ],
        [
          "Platinum",
          "+1 件"
        ]
      ],
      "pieceLabel": "同原票限重",
      "pieceNote": "Gold、Platinum 加贈的 1 件與原票每件限重相同。例如原票含 2 件、每件 23 kg，加贈後共 3 件，每件仍限 23 kg。",
      "note": "原票不含託運時請洽航空公司。Blue、Silver 僅享首件預購折扣。舊制機票按開票日及當時會籍條款辦理。",
      "sources": [
        [
          "GarudaMiles 各級禮遇",
          "https://www.garuda-indonesia.com/static/en/garudamiles/tentang-garudamiles/garudamiles-regular.html?lang=en&loc=oc&v=39b59271-cd85-47fd-baea-66b210740fb1"
        ],
        [
          "新舊行李制度",
          "https://www.garuda-indonesia.com/hk/en/new-baggage-policy"
        ]
      ]
    },
    "bagSources": [
      [
        "各票價行李",
        "https://www.garuda-indonesia.com/id/en/garuda-indonesia-experience/on-ground/fare-choices"
      ],
      [
        "新舊票適用規則",
        "https://www.garuda-indonesia.com/hk/en/new-baggage-policy"
      ]
    ],
    "venue": "雅加達等機場 · Garuda Executive Lounge",
    "loungeRows": [
      [
        "GarudaMiles 白金卡",
        "印尼鷹航國際線或銜接國際線的合格航段",
        "1 人，同班機"
      ],
      [
        "GarudaMiles 白金卡或天合聯盟 Elite Plus",
        "雅加達、峇里島 Garuda Executive Lounge，搭印尼鷹航國內線，不限艙等",
        "1 人，同班機"
      ],
      [
        "天合聯盟 Elite Plus",
        "須符合資格，航班由天合聯盟成員執飛",
        "1 人，同班機"
      ],
      [
        "商務艙",
        "憑艙等入場",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室",
        "https://www.garuda-indonesia.com/static/en/garuda-indonesia-experience/on-ground/premium-service/lounge/index.html?lang=en&loc=id"
      ],
      [
        "同行規定",
        "https://enews.vietnamairlines.com/2025/03/changes-to-skyteam-lounge-access-policy/"
      ],
      [
        "GarudaMiles 白金卡入場與攜伴",
        "https://www.garuda-indonesia.com/static/en/garudamiles/tentang-garudamiles/garudamiles-regular.html?lang=en&loc=id"
      ]
    ],
    "loungeReviewed": "2026-12-20",
    "loungeNote": "雅加達、峇里島兩站，白金卡持印尼鷹航機票可於起飛前 4 小時入場。搭其他天合聯盟成員航班則依 Elite Plus 資格，起飛前 3 小時入場。"
  },
  "KQ": {
    "scope": "非洲往返亞洲經濟艙",
    "summary": [
      "非洲往返亞洲",
      "合計 10 kg",
      "手提 1 件＋個人物品 1 件",
      "通常 2 × 23 kg",
      "奈洛比往返孟買限 1 × 23 kg"
    ],
    "cabin": [
      [
        "非洲往返亞洲",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ],
      [
        "往返歐盟、美國、英國",
        "合計 12 kg"
      ]
    ],
    "table": [
      [
        "適用航線",
        "免費託運"
      ],
      [
        "非洲往返亞洲",
        "通常 2 × 23 kg"
      ],
      [
        "奈洛比往返孟買",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "肯亞航空自營 · Asante Rewards",
      "columns": [
        "經濟艙",
        "商務艙"
      ],
      "rows": [
        [
          "Silver",
          "+1 件",
          "+1 件"
        ],
        [
          "Gold",
          "+1 件",
          "+1 件"
        ],
        [
          "Platinum",
          "+1 件",
          "+1 件"
        ]
      ],
      "pieceNote": "依搭乘艙等。經濟艙每件 23 kg，商務艙每件 32 kg。",
      "note": "其他航空公司執飛的 KQ 班號可能適用不同規則。",
      "sources": [
        [
          "Asante 託運加額",
          "https://www.kenya-airways.com/en-us/plan/baggage-information/baggage-allowance/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.kenya-airways.com/en/plan/baggage-information/hand-baggage/"
      ],
      [
        "託運與會員加贈",
        "https://www.kenya-airways.com/en-us/plan/baggage-information/baggage-allowance/"
      ]
    ],
    "venue": "奈洛比 · Pride、Simba、Asante、Msafiri",
    "loungeRows": [
      [
        "肯亞航空商務艙或合格 Elite Plus 會員",
        "國際線指定館",
        "依會籍及當日航班"
      ],
      [
        "國際線付費入場",
        "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元",
        "2–12 歲半價，未滿 2 歲免費"
      ],
      [
        "Msafiri 國內線付費入場",
        "T1D，前 3 小時 25 美元，Elite Plus 邀請優惠 10 美元",
        "2–12 歲 10 美元，未滿 2 歲免費"
      ]
    ],
    "loungeSources": [
      [
        "奈洛比貴賓室",
        "https://www.kenya-airways.com/en-ae/experience/at-the-airport/lounge-services/"
      ]
    ],
    "loungeReviewed": "2026-12-19"
  },
  "KE": {
    "scope": "台灣往返韓國",
    "summary": [
      "台灣往返韓國",
      "合計 10 kg",
      "手提 1 件＋個人物品 1 件",
      "1 × 23 kg",
      "含 Saver、豪華經濟艙"
    ],
    "cabin": [
      [
        "經濟艙",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ]
    ],
    "cabinNote": "個人物品須能放在前方座椅下。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "經濟艙（含 Saver）、豪華經濟艙",
        "1 × 23 kg"
      ],
      [
        "商務艙",
        "2 × 32 kg"
      ]
    ],
    "memberBags": {
      "scope": "大韓航空 · 韓國國內線等計重航段，國際線經濟艙計件",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Morning Calm",
          "+10 kg",
          "+1 件",
          "美洲線經濟艙除外"
        ],
        [
          "Morning Calm Select",
          "+20 kg",
          "+1 件"
        ],
        [
          "Morning Calm Premium",
          "+20 kg",
          "+1 件"
        ],
        [
          "Million Miler",
          "+30 kg",
          "+1 件"
        ]
      ],
      "pieceNote": "Morning Calm、Morning Calm Select、Morning Calm Premium 依艙等，經濟艙每件 23 kg、商務艙及頭等艙 32 kg。Million Miler 各艙等均為 32 kg。",
      "note": "Morning Calm 搭乘往返美洲的經濟艙不享額外一件。",
      "sources": [
        [
          "Morning Calm 託運",
          "https://www.koreanair.com/contents/skypass/benefits/tier/morning-calm"
        ],
        [
          "Morning Calm Select 託運",
          "https://www.koreanair.com/contents/skypass/benefits/tier/morning-calm-select"
        ],
        [
          "Morning Calm Premium 託運",
          "https://www.koreanair.com/contents/skypass/benefits/tier/morning-calm-premium"
        ],
        [
          "Million Miler 託運",
          "https://www.koreanair.com/contents/skypass/benefits/tier/million-miler"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.koreanair.com/contents/plan-your-travel/baggage/carry-on-baggage?hl=en"
      ],
      [
        "託運行李",
        "https://www.koreanair.com/contents/plan-your-travel/baggage/checked-baggage/free-baggage?hl=en"
      ]
    ],
    "venue": "大韓航空 · 貴賓室使用資格",
    "loungeRows": [
      [
        "Morning Calm Club",
        "當日搭大韓航空可使用直營 Prestige Lounge，每兩年 4 次",
        "同行者須搭 KE 班號航班，另扣 1 次"
      ],
      [
        "Morning Calm Select、Morning Calm Premium 或 Million Miler",
        "當日搭大韓或天合聯盟執飛航班",
        "1 人，非直營貴賓室須同班"
      ],
      [
        "天合聯盟 Elite Plus",
        "當日搭乘天合聯盟國際線",
        "1 人，同班機"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室與攜伴",
        "https://www.koreanair.com/contents/plan-your-travel/at-the-airport/lounge?hl=en"
      ],
      [
        "Morning Calm Select",
        "https://www.koreanair.com/contents/skypass/benefits/tier/morning-calm-select"
      ],
      [
        "Morning Calm Premium",
        "https://www.koreanair.com/contents/skypass/benefits/tier/morning-calm-premium"
      ],
      [
        "Million Miler",
        "https://www.koreanair.com/contents/skypass/benefits/tier/million-miler"
      ]
    ]
  },
  "ME": {
    "scope": "貝魯特往返巴黎 · 經濟艙",
    "warning": "貝魯特往返巴黎的行李額度尚未取得航空公司確認。請先核對電子機票，未標示的項目請向中東航空查詢。",
    "summary": [
      "貝魯特往返巴黎",
      "請洽中東航空",
      "確認件數、尺寸與限重",
      "依電子機票",
      "核對免費託運額度"
    ],
    "cabin": [
      [
        "經濟艙",
        "請向中東航空確認件數、尺寸與限重"
      ]
    ],
    "cabinNote": "若票面為法航班號、由中東航空執飛，請按中東航空的手提規定準備。",
    "table": [
      [
        "適用航線",
        "免費託運"
      ],
      [
        "貝魯特往返巴黎",
        "依電子機票所列額度"
      ]
    ],
    "checked": "票面標示 1PC 代表 1 件，單件限重須另查。若以 KG 標示，請核對總重量。",
    "memberBags": {
      "scope": "Cedar Miles · 天合聯盟適用航班",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "天合聯盟 Elite",
          "+10 kg",
          "+1 件"
        ],
        [
          "天合聯盟 Elite Plus",
          "+20 kg",
          "+1 件"
        ]
      ],
      "pieceLabel": "限重待確認",
      "pieceNote": "天合聯盟通則只列加贈件數，請向實際承運航空公司確認每件限重及適用票種。",
      "note": "請核對會員卡的聯盟資格。部分達美航空航線有例外，Elite 搭大韓航空跨太平洋線經濟艙不加件。",
      "sources": [
        [
          "天合聯盟卡級與託運表 · PDF",
          "https://applications.skyteam.com/lounge/pdf/SkyTeam%20FFP%20card%20overview.pdf"
        ]
      ]
    },
    "bagSources": [
      [
        "中東航空聯絡方式",
        "https://www.mea.com.lb/english/support/contact-us"
      ],
      [
        "法航與中東航空共掛航班",
        "https://wwws.airfrance.fr/information/prepare/partenaires-air-france/middle-east-airlines"
      ]
    ],
    "venue": "中東航空 · 指定貴賓室",
    "loungeRows": [
      [
        "卡面標示天合聯盟 Elite Plus",
        "搭乘天合聯盟成員執飛的合格國際線",
        "1 人，同班機"
      ]
    ],
    "loungeSources": [
      [
        "聯盟會員對照",
        "https://applications.skyteam.com/lounge/pdf/SkyTeam%20FFP%20card%20overview.pdf#page=1"
      ],
      [
        "貴賓室同行規定",
        "https://enews.vietnamairlines.com/2025/03/changes-to-skyteam-lounge-access-policy/"
      ]
    ]
  },
  "SK": {
    "scope": "歐洲區內經濟艙",
    "summary": [
      "歐洲區內經濟艙",
      "Light 僅含小包",
      "Standard、Flex 另含 1 件 8 kg",
      "Light 不含託運",
      "Standard、Flex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Light",
        "僅座椅下小包 1 件"
      ],
      [
        "Standard、Flex",
        "小包 1 件，另含登機箱 1 件 8 kg"
      ]
    ],
    "cabinNote": "座椅下小包尺寸上限為 40 × 30 × 15 cm。歐洲以外航線的 Light 也含登機箱。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Light",
        "不含託運"
      ],
      [
        "Standard、Flex",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "SAS 自營歐洲線經濟艙 · Standard",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+1 件"
        ],
        [
          "Gold",
          "+2 件"
        ],
        [
          "Diamond",
          "+2 件"
        ]
      ],
      "pieceNote": "此表適用歐洲線 Standard 經濟艙，原票和加贈行李每件均限 23 kg。",
      "note": "Standard 原含 1 件。Light 及其他航空公司執飛的航段請查訂位所列額度。",
      "sources": [
        [
          "EuroBonus 會員卡級權益",
          "https://www.flysas.com/en/eurobonus/membership-levels/"
        ],
        [
          "SAS 票種與每件限重",
          "https://www.flysas.com/gb-en/travel-info/ticket-types/regular"
        ]
      ]
    },
    "bagSources": [
      [
        "票價與行李",
        "https://www.flysas.com/en/travel-info/ticket-types/regular"
      ]
    ],
    "venue": "北歐航空 · SAS 貴賓室",
    "loungeRows": [
      [
        "EuroBonus 金卡、鑽石卡",
        "當日自該機場出發的 SAS 或天合聯盟登機證",
        "同班機 1 人，或最多 4 位合格家人"
      ],
      [
        "天合聯盟 Elite Plus、商務艙",
        "當日自該機場出發的 SAS 或天合聯盟登機證",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室",
        "https://www.flysas.com/en/travel-info/at-the-airport/lounges"
      ]
    ]
  },
  "SV": {
    "scope": "印尼市場國際線 Guest Class",
    "warning": "資料來自印尼總代理，僅列當地適用的訂位艙等。",
    "summary": [
      "印尼市場國際線 · Guest Class",
      "上限 7 kg",
      "三邊合計限 115 cm",
      "1 或 2 件",
      "每件限 23 kg，依訂位艙等而定"
    ],
    "cabin": [
      [
        "Guest Class",
        "上限 7 kg，三邊合計限 115 cm"
      ]
    ],
    "table": [
      [
        "訂位艙等",
        "免費託運"
      ],
      [
        "V、N、T",
        "1 × 23 kg"
      ],
      [
        "Q、L、H、K、M、B、E、Y",
        "2 × 23 kg"
      ]
    ],
    "checked": "其他市場及未列艙等請查票面。",
    "memberBags": {
      "scope": "AlFursan · 天合聯盟適用的計件制航班",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+1 件",
          "Elite"
        ],
        [
          "Gold",
          "+1 件",
          "Elite Plus"
        ]
      ],
      "pieceLabel": "限重待確認",
      "pieceNote": "天合聯盟通則只列加贈件數，請向實際承運航空公司確認每件限重及適用票種。",
      "note": "請核對會員卡的聯盟資格。部分達美航空航線有例外，Elite 搭大韓航空跨太平洋線經濟艙不加件。",
      "sources": [
        [
          "天合聯盟卡級與託運表 · PDF",
          "https://applications.skyteam.com/lounge/pdf/SkyTeam%20FFP%20card%20overview.pdf"
        ]
      ]
    },
    "bagSources": [
      [
        "印尼總代理行李說明",
        "https://www.saudiairlines.co.id/our-faqs/"
      ]
    ],
    "venue": "沙烏地航空 · 指定貴賓室",
    "loungeRows": [
      [
        "AlFursan 金卡",
        "對應天合聯盟 Elite Plus，搭乘聯盟成員執飛的合格國際線",
        "1 人，同班機"
      ]
    ],
    "loungeSources": [
      [
        "聯盟會員對照",
        "https://applications.skyteam.com/lounge/pdf/SkyTeam%20FFP%20card%20overview.pdf#page=1"
      ],
      [
        "貴賓室同行規定",
        "https://enews.vietnamairlines.com/2025/03/changes-to-skyteam-lounge-access-policy/"
      ],
      [
        "吉達機場 · AlFursan 館與入場憑證",
        "https://www.kaia.sa/en/Airport-Services/Lounges/Saudia-AlFursan-Lounge"
      ]
    ]
  },
  "RO": {
    "scope": "TAROM 自營國際線經濟艙",
    "summary": [
      "自營國際線經濟艙",
      "合計 8 kg",
      "手提 1 件＋個人物品 1 件",
      "Light 不含託運",
      "其餘通常 1 × 23 kg，部分航線例外"
    ],
    "cabin": [
      [
        "經濟艙",
        "手提 1 件＋個人物品 1 件，合計 8 kg"
      ],
      [
        "波音客機",
        "手提限 55 × 40 × 20 cm"
      ],
      [
        "ATR 72",
        "手提限 35 × 30 × 20 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Light",
        "不含託運"
      ],
      [
        "其他經濟艙",
        "通常 1 × 23 kg"
      ]
    ],
    "checked": "歐洲往返安曼、貝魯特或開羅時，Saver 含 1 件，Standard 含 2 件，每件限 23 kg。",
    "memberBags": {
      "scope": "TAROM 自營經濟艙 · 一般含託運票價",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+1 件"
        ],
        [
          "Gold",
          "+1 件"
        ],
        [
          "Platinum",
          "+1 件"
        ],
        [
          "Ultimate",
          "+1 件"
        ]
      ],
      "pieceNote": "依艙等。經濟艙每件 23 kg，商務艙加 1 件 32 kg。",
      "note": "限天合聯盟 Elite 或 Elite Plus。安曼、貝魯特、開羅往返歐洲另有票種規則。",
      "sources": [
        [
          "TAROM 聯盟會員額度",
          "https://www.tarom.ro/en/passenger-information/checked-baggage"
        ],
        [
          "Flying Blue 會員等級",
          "https://www.flyingblue.com/en/programme/more-info/status"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.tarom.ro/en/passenger-information/hand-baggage"
      ],
      [
        "託運行李",
        "https://www.tarom.ro/en/travel-information/baggage/checked-baggage"
      ]
    ],
    "venue": "布加勒斯特機場 OTP · 商務貴賓室",
    "loungeRows": [
      [
        "天合聯盟 Elite Plus",
        "須符合資格，航班由天合聯盟成員執飛",
        "1 人，同班機"
      ],
      [
        "商務艙",
        "憑艙等入場",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室",
        "https://www.tarom.ro/en/access-business-lounge/"
      ]
    ]
  },
  "VS": {
    "scope": "維珍航空自營經濟艙",
    "summary": [
      "自營經濟艙",
      "1 件 10 kg",
      "另可帶 1 件個人物品",
      "Light 不含託運",
      "Classic、Delight 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "登機箱",
        "1 件 10 kg，56 × 36 × 23 cm"
      ],
      [
        "座椅下小包",
        "1 件，40 × 30 × 15 cm"
      ]
    ],
    "cabinNote": "適用於 Light、Classic、Delight。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Light",
        "不含託運"
      ],
      [
        "Classic、Delight",
        "1 × 23 kg"
      ]
    ],
    "checked": "往返迦納、印度及奈及利亞的航線可能另有額度。",
    "memberBags": {
      "scope": "維珍航空自營經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+1 件"
        ],
        [
          "Gold",
          "+1 件"
        ]
      ],
      "pieceNote": "Flying Club 銀卡、金卡的加贈件均限 23 kg。",
      "note": "限會員本人使用。搭乘其他天合聯盟航空公司的航班請另查實際承運航空公司規則。",
      "sources": [
        [
          "Flying Club 銀卡託運",
          "https://flywith.virginatlantic.com/us/en/flying-club/members/flying-club-news/extra-baggage-allowance.html"
        ],
        [
          "Flying Club 金卡權益",
          "https://www.virginatlantic.com/en-US/flying-club/membership-tiers/gold-benefits"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.virginatlantic.com/en-CA/help/articles/what-is-my-hand-baggage-allowance----a5a24d4c-a652-4fbd-925d-57d0ead2ed5e"
      ],
      [
        "票價與託運",
        "https://www.virginatlantic.com/experience/economy"
      ]
    ],
    "venue": "倫敦希斯洛第 3 航廈 · Clubhouse",
    "loungeRows": [
      [
        "Flying Club 金卡",
        "搭乘維珍或達美國際線",
        "1 人，同班機"
      ],
      [
        "Upper Class",
        "憑機票入場",
        "限本人"
      ]
    ],
    "loungeNote": "自起飛前 3 小時開放入場。",
    "loungeSources": [
      [
        "希斯洛貴賓室",
        "https://www.virginatlantic.com/experience/upper-class/clubhouse-airport-lounges/london-heathrow-clubhouse"
      ]
    ]
  },
  "MF": {
    "scope": "廈航自營國際及兩岸航線",
    "summary": [
      "自營國際及兩岸航線",
      "1 件 8 kg",
      "55 × 40 × 20 cm",
      "0–2 件",
      "低碳不含託運，舒適含 1 × 25 kg"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 8 kg，55 × 40 × 20 cm"
      ],
      [
        "商務艙",
        "2 × 8 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "低碳經濟艙",
        "不含託運"
      ],
      [
        "標準",
        "1 × 23 kg"
      ],
      [
        "舒適",
        "1 × 25 kg"
      ],
      [
        "便捷",
        "2 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "白鷺俱樂部 · 廈航集團自營經濟艙",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "銀卡",
          "+10 kg",
          "+1 件"
        ],
        [
          "金卡",
          "+20 kg",
          "+1 件"
        ],
        [
          "白金卡",
          "+30 kg",
          "+1 件"
        ],
        [
          "黑鑽卡",
          "+40 kg",
          "+1 件"
        ]
      ],
      "pieceNote": "依艙等。經濟艙每件 23 kg，商務艙及頭等艙每件 32 kg。",
      "note": "限 MF、NS 或 RY 班號且由廈門、河北或江西航空執飛。升艙後基本額度仍按原訂艙等計。",
      "sources": [
        [
          "白鷺各卡級行李額度",
          "https://cdn-mfemas.xiamenair.com/cms_mobile/newMemberHandbook/fourth/two.html"
        ],
        [
          "會員手冊・每件限重",
          "https://www.xiamenair.com/cmsresource/upload/files/2026/5/a1c50195caaf4c6e.pdf#page=27"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李條款",
        "https://www.xiamenair.com/tw-tw/article-detail?articleLink=%2Fcms-i18n-ow%2Fcms-tw-tw%2Fchannels%2F10952.json"
      ],
      [
        "託運行李表",
        "https://www.xiamenair.com/tw-tw/article-detail?articleLink=%2Fcms-i18n-ow%2Fcms-tw-tw%2Fchannels%2F12850.json"
      ]
    ],
    "venue": "廈航自營 MF 班號航班",
    "loungeRows": [
      [
        "白鷺銀卡",
        "廈門、福州等指定機場的集團自營貴賓室",
        "限本人"
      ],
      [
        "白鷺金卡",
        "憑會籍入場",
        "限本人"
      ],
      [
        "白鷺白金卡",
        "憑會籍入場",
        "1 人，同班機"
      ],
      [
        "白鷺黑鑽卡",
        "憑會籍入場",
        "2 人，同班機"
      ]
    ],
    "loungeSources": [
      [
        "白鷺會員權益",
        "https://cdn-mfemas.xiamenair.com/cms_mobile/newMemberHandbook/fourth/two.html"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "AS": {
    "scope": "美國本土國內線 · Main 與 Saver",
    "summary": [
      "美國本土國內線 · Main、Saver",
      "手提 1 件",
      "另可帶 1 件個人物品",
      "首件起收費",
      "每件限 50 磅（約 23 kg）"
    ],
    "cabin": [
      [
        "Main、Saver",
        "手提 1 件＋個人物品 1 件"
      ]
    ],
    "cabinNote": "登機箱含輪子與把手限 22 × 14 × 9 英吋。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Main、Saver",
        "首件起收費，每件標準上限 50 磅（約 23 kg）"
      ]
    ],
    "memberBags": {
      "scope": "美國國內線 · Atmos Rewards 經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "共 1 件"
        ],
        [
          "Gold",
          "共 2 件"
        ],
        [
          "Platinum",
          "共 3 件"
        ],
        [
          "Titanium",
          "共 3 件"
        ]
      ],
      "pieceNote": "每件限 50 磅（約 23 kg）。",
      "note": "含阿拉斯加及夏威夷航空自營航班。分級件數參考 The Points Guy，請依訂位明細確認。",
      "sources": [
        [
          "Atmos 會員權益",
          "https://news.alaskaair.com/loyalty/atmos-rewards-2026-expanded-status-earning-bew-partnerships-and-exclusive-perks-announced/"
        ],
        [
          "會員託運分級 · The Points Guy",
          "https://thepointsguy.com/loyalty-programs/what-is-alaska-elite-status-worth"
        ]
      ]
    },
    "bagSources": [
      [
        "手提尺寸",
        "https://www.alaskaair.com/content/travel-info/fly-alaska/travel-tips"
      ],
      [
        "Saver 票規",
        "https://www.alaskaair.com/content/travel-info/flight-experience/saver"
      ],
      [
        "託運行李",
        "https://www.alaskaair.com/content/travel-info/baggage/checked-bags"
      ],
      [
        "行李限重",
        "https://news.alaskaair.com/guest-experience/helpful-tips-for-traveling-with-alaska-and-hawaiian-this-holiday-season/"
      ]
    ],
    "venue": "阿拉斯加航空 · Alaska Lounge",
    "loungeRows": [
      [
        "寰宇一家藍寶石、綠寶石",
        "持國泰、日航等計畫會籍搭乘合格航班，報到前須將會員號碼加入訂位",
        "1 人"
      ],
      [
        "Atmos Gold／Platinum／Titanium",
        "搭寰宇一家航班往返美國、加拿大及墨西哥以外的地點",
        "1 人"
      ],
      [
        "AAdvantage 藍寶石、綠寶石",
        "搭寰宇一家航班往返美、加、墨及加勒比地區以外地點，另含墨西哥城",
        "1 人"
      ]
    ],
    "loungeSources": [
      [
        "Alaska Lounge",
        "https://www.alaskaair.com/content/airport-lounge/policies-and-rules"
      ],
      [
        "阿拉斯加航空貴賓室名單",
        "https://www.alaskaair.com/en-gb/content/airport-lounge/location-and-hours"
      ]
    ],
    "loungeNote": "報到前須將適用會員號碼加入訂位紀錄。",
    "loungeReviewed": "2026-12-20"
  },
  "AA": {
    "scope": "美國往返日本 · 經濟艙",
    "summary": [
      "美國往返日本",
      "手提 1 件",
      "另可帶 1 件個人物品",
      "1 × 23 kg",
      "Basic Economy 依開票日而定"
    ],
    "cabin": [
      [
        "手提行李",
        "1 件，56 × 36 × 23 cm"
      ],
      [
        "個人物品",
        "1 件，45 × 35 × 20 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "一般經濟艙",
        "1 × 23 kg"
      ],
      [
        "Basic Economy（2026/4/23 起開票）",
        "1 × 23 kg"
      ],
      [
        "Basic Economy（此前開票）",
        "首件起收費"
      ]
    ],
    "checked": "一般經濟艙第 2 件收費。",
    "memberBags": {
      "scope": "美航銷售且執飛 · 美國國內線 Main Cabin",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Gold",
          "共 1 件"
        ],
        [
          "Platinum",
          "共 2 件"
        ],
        [
          "Platinum Pro",
          "共 3 件"
        ],
        [
          "Executive Platinum",
          "共 3 件"
        ]
      ],
      "pieceNote": "美國國內線 Main Cabin，Gold、Platinum 每件限 23 kg，Platinum Pro、Executive Platinum 每件限 32 kg。",
      "note": "以開票或報到時的較高卡級為準，訂位須有會員號碼。票價已含行李時不重複加計，合作航空執飛的聯營班機另查。",
      "sources": [
        [
          "AAdvantage 免費件數",
          "https://www.aa.com/web/i18n/travel-info/baggage/checked-baggage-policy.html"
        ],
        [
          "高卡會員免超重費上限",
          "https://www.aa.com/web/i18n/travel-info/baggage/oversize-and-overweight-baggage.html"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.aa.com/web/i18n/travel-info/baggage/carry-on-baggage.html"
      ],
      [
        "託運行李",
        "https://www.aa.com/web/i18n/travel-info/baggage/checked-baggage-policy.html"
      ]
    ],
    "venue": "美國航空 · Admirals Club",
    "loungeRows": [
      [
        "寰宇一家藍寶石、綠寶石",
        "持國泰、日航等計畫會籍，搭乘聯盟成員掛班號並執飛的航班",
        "1 人，須搭聯盟航班"
      ],
      [
        "AAdvantage Platinum、Platinum Pro、Executive Platinum",
        "搭美航、寰宇一家或愛爾蘭航空銷售及執飛的指定國際線，含部分美加、美墨航線",
        "1 人，須搭寰宇一家航班"
      ],
      [
        "Atmos Gold、Platinum、Titanium",
        "美國往返亞洲、澳洲、中美洲、歐洲、紐西蘭或南美洲，另含指定美國國內 Flagship 航線",
        "1 人，須搭寰宇一家航班"
      ]
    ],
    "loungeSources": [
      [
        "Admirals Club",
        "https://www.aa.com/web/i18n/travel-info/clubs/admirals-club-access.html"
      ]
    ],
    "loungeNote": "Admirals Club 自營館適用。旅客與受邀者須一同入場，超過 2 歲的兒童計入名額。搭阿拉斯加航空自美國前往加拿大、加勒比地區或墨西哥，不適用上列 AAdvantage 禮遇。適用的抵達或出發航班須在到訪前後 24 小時內。",
    "loungeReviewed": "2026-12-19"
  },
  "FJ": {
    "scope": "澳洲往返斐濟 · 經濟艙",
    "warning": "依航空公司通告轉載與 Travel Weekly 報導整理，現行額度請以訂位明細為準。",
    "summary": [
      "澳洲往返斐濟",
      "1 件 7 kg",
      "另可帶 1 件個人物品",
      "Lite 不含託運",
      "Value 含 1 × 30 kg"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 7 kg，另可帶 1 件個人物品"
      ]
    ],
    "cabinNote": "小型個人物品包含手提包或筆電包。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Lite",
        "不含託運"
      ],
      [
        "Value",
        "1 × 30 kg"
      ]
    ],
    "memberBags": {
      "scope": "斐濟航空 · 寰宇一家國際線經濟艙計件制",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Gold",
          "無加額",
          "Ruby"
        ],
        [
          "Platinum",
          "+1 件",
          "Sapphire，合計上限 2 件"
        ],
        [
          "Platinum Pro",
          "+1 件",
          "Emerald"
        ],
        [
          "Executive Platinum",
          "+1 件",
          "Emerald"
        ]
      ],
      "pieceLabel": "限重待確認",
      "pieceNote": "Sapphire 加贈件限 23 kg。寰宇一家未列 Emerald 的單件公斤數，請向斐濟航空確認。",
      "note": "按 AAdvantage 對應的寰宇一家國際線通則列示，特殊票種另查。",
      "sources": [
        [
          "斐濟航空會員待遇",
          "https://www.aa.com/web/i18n/travel-info/partner-airlines/fiji-airways.html"
        ],
        [
          "寰宇一家額外行李",
          "https://www.oneworld.com/travel-benefits"
        ]
      ]
    },
    "bagSources": [
      [
        "手提規定轉載 · 2022 年",
        "https://www.easemytrip.com/pdf/airline/FIJI-AIRWAYS-NETWORK-BAGGAGE-ALLOWANCE-EXCESS-BAGGAGE-POLICY-25aug.pdf#page=1"
      ],
      [
        "票價與託運（Travel Weekly）",
        "https://travelweekly.com.au/fiji-airways-says-thank-you-to-aussies-with-global-fare-sale/"
      ],
      [
        "雪梨航線報導",
        "https://www.australianfrequentflyer.com.au/fiji-airways-a350-economy-review/"
      ]
    ],
    "venue": "楠迪自營館、澳航及其他指定合作館",
    "loungeRows": [
      [
        "斐濟航空商務艙",
        "FJ 班號及自營國際線，楠迪 Premier 或指定商務艙館",
        "限本人"
      ],
      [
        "寰宇一家藍寶石、綠寶石",
        "寰宇一家成員銷售且執飛的合格航班，綠寶石可使用指定頭等艙館",
        "1 人，亦須搭乘聯盟合格航班"
      ]
    ],
    "loungeSources": [
      [
        "雪梨貴賓室資格",
        "https://www.oneworld.com/airport-lounge-results?location=SYD"
      ],
      [
        "斐濟航空入盟",
        "https://www.oneworld.com/news/2025-03-31-paradise-found-oneworld-welcomes-fiji-airways-to-global-alliance"
      ],
      [
        "寰宇一家攜伴條款",
        "https://www.oneworld.com/airport-lounges"
      ],
      [
        "澳航 · 楠迪館位置及時間",
        "https://www.qantas.com/en-au/at-the-airport/lounges/locations/nadi-partner"
      ],
      [
        "澳航與斐濟航空 · 航線與共掛班號",
        "https://www.qantas.com/en-tw/where-we-fly/partner-airlines/fiji-airways"
      ]
    ],
    "loungeReviewed": "2026-12-21"
  },
  "AY": {
    "scope": "芬航經濟艙",
    "summary": [
      "芬航經濟艙",
      "依票種而定",
      "歐洲區內 Superlight 僅含小包",
      "0–2 件",
      "每件限 23 kg，依票種及航線而定"
    ],
    "cabin": [
      [
        "歐洲區內 Superlight",
        "僅座椅下小包 1 件"
      ],
      [
        "Light、Classic、Flex",
        "小包與登機箱各 1 件，合計 8 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Superlight、Light",
        "不含託運"
      ],
      [
        "Classic、Flex（一般）",
        "1 × 23 kg"
      ],
      [
        "Classic、Flex（日本往返歐洲）",
        "2 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "芬航銷售且執飛的航班",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "加購 5 折"
        ],
        [
          "Gold",
          "+1 件"
        ],
        [
          "Platinum",
          "+1 件"
        ],
        [
          "Platinum Lumo",
          "+1 件"
        ]
      ],
      "pieceNote": "Gold、Platinum、Platinum Lumo 加贈的 1 件限 23 kg。Silver 的折扣也適用 23 kg 行李。",
      "note": "Silver 於訂票、管理訂位或芬航 App 加購時享折扣。Platinum、Platinum Lumo 另可攜帶 1 套高爾夫、滑雪或潛水裝備。",
      "sources": [
        [
          "Finnair Plus 額外行李與折扣",
          "https://www.finnair.com/en/baggage-on-finnair-flights/checked-baggage"
        ]
      ]
    },
    "bagSources": [
      [
        "票價與行李",
        "https://www.finnair.com/en/finnair-ticket-types"
      ]
    ],
    "venue": "赫爾辛基機場 · 商務貴賓室",
    "loungeRows": [
      [
        "Finnair Plus 金卡",
        "同行者須搭寰宇一家銷售且執飛航班，從同一申根或非申根區域出發並一同入場",
        "1 人及未滿 18 歲子女"
      ],
      [
        "商務艙 Classic、Flex、Saver",
        "Saver 適用日本出發至歐洲的指定行程",
        "僅本人"
      ],
      [
        "Business Light",
        "票價未含入場權",
        "不適用"
      ]
    ],
    "loungeSources": [
      [
        "赫爾辛基貴賓室",
        "https://www.finnair.com/en/smooth-travelling-at-helsinki-airport/finnair-lounges-at-helsinki-airport"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "HA": {
    "scope": "夏威夷島際線 · AS 班號",
    "summary": [
      "夏威夷島際線 · AS 班號",
      "手提 1 件",
      "另可帶 1 件個人物品",
      "首件起收費",
      "每件限 50 磅（約 23 kg）"
    ],
    "cabin": [
      [
        "一般旅客",
        "手提 1 件＋個人物品 1 件"
      ]
    ],
    "table": [
      [
        "適用對象",
        "免費託運"
      ],
      [
        "一般旅客",
        "首件起收費，每件標準上限 50 磅（約 23 kg）"
      ]
    ],
    "memberBags": {
      "scope": "夏威夷島際線 · AS 班號經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "共 1 件"
        ],
        [
          "Gold",
          "共 2 件"
        ],
        [
          "Platinum",
          "共 3 件"
        ],
        [
          "Titanium",
          "共 3 件"
        ],
        [
          "Huakaʻi by Hawaiian",
          "共 2 件",
          "限符合資格的夏威夷居民"
        ]
      ],
      "pieceNote": "每件限 50 磅（約 23 kg）。",
      "note": "Huakaʻi 限島際航班，請勿與 Atmos 額度自行相加。Atmos 分級件數參考 The Points Guy，請依訂位明細確認。",
      "sources": [
        [
          "Atmos 會員權益",
          "https://news.alaskaair.com/loyalty/atmos-rewards-2026-expanded-status-earning-bew-partnerships-and-exclusive-perks-announced/"
        ],
        [
          "會員託運分級 · The Points Guy",
          "https://thepointsguy.com/loyalty-programs/what-is-alaska-elite-status-worth"
        ],
        [
          "島際線居民優惠",
          "https://news.alaskaair.com/loyalty/huakai-by-hawaiian-benefits-just-got-better/"
        ]
      ]
    },
    "bagSources": [
      [
        "行李件數與限重",
        "https://news.alaskaair.com/guest-experience/helpful-tips-for-traveling-with-alaska-and-hawaiian-this-holiday-season/"
      ],
      [
        "託運行李",
        "https://www.alaskaair.com/content/travel-info/baggage/checked-bags"
      ],
      [
        "島際線居民優惠",
        "https://news.alaskaair.com/loyalty/huakai-by-hawaiian-benefits-just-got-better/"
      ]
    ],
    "venue": "檀香山 · The Plumeria Lounge",
    "loungeRows": [
      [
        "Alaska Lounge、Lounge+ 會籍",
        "本人及同行者須持當日合格登機證，會員全程陪同",
        "配偶或伴侶及未滿 21 歲子女，或 2 位旅客"
      ],
      [
        "付費或酬賓頭等艙",
        "當日至少有 1 段符合 2,000 哩門檻的航班，單飛島際線不符",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "The Plumeria Lounge",
        "https://www.alaskaair.com/content/airport-lounge/policies-and-rules"
      ],
      [
        "阿拉斯加航空貴賓室名單",
        "https://www.alaskaair.com/en-gb/content/airport-lounge/location-and-hours"
      ]
    ]
  },
  "IB": {
    "scope": "自營中短程經濟艙",
    "summary": [
      "自營中短程經濟艙",
      "1 件 10 kg",
      "另可帶 1 件個人物品",
      "0 或 1 件",
      "Basic、Executive 需加購"
    ],
    "cabin": [
      [
        "登機箱",
        "1 件 10 kg，56 × 40 × 25 cm"
      ],
      [
        "個人物品",
        "1 件，40 × 30 × 15 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic、Executive",
        "需加購"
      ],
      [
        "Optimal、Comfort、Flexible",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "伊比利航空自營中短程經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Plata",
          "加重不加件"
        ],
        [
          "Oro",
          "+1 件",
          "原票含 0 或 1 件"
        ],
        [
          "Platino",
          "+1 件"
        ],
        [
          "Platino Prime",
          "+1 件"
        ],
        [
          "Infinita、Infinita Prime",
          "+1 件"
        ]
      ],
      "pieceNote": "加贈行李每件限 23 kg。Plata 僅放寬原票行李至每件 32 kg，不增加件數。原票的加重優惠不適用於加贈件。",
      "note": "LEVEL 航班不適用。",
      "sources": [
        [
          "Iberia Club 分航程與艙等規則",
          "https://www.iberia.com/es/luggage/allowance-in-hold/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.iberia.com/es/luggage/hand-luggage/"
      ],
      [
        "票價與件數",
        "https://www.iberia.com/es/fare-classes/economy/"
      ],
      [
        "託運重量",
        "https://www.iberia.com/gb/faqs/checked-baggage/"
      ]
    ],
    "venue": "Iberia 貴賓室",
    "loungeRows": [
      [
        "Iberia Club 金卡（Oro）",
        "搭乘 Iberia 集團自營航班，同行者須持當日合格登機證",
        "1 人"
      ],
      [
        "中短程經濟艙",
        "票價未含入場權",
        "不適用"
      ]
    ],
    "loungeNote": "同行未滿 18 歲子女另依各站規定。",
    "loungeSources": [
      [
        "金卡貴賓室",
        "https://www.iberia.com/gb/iberia-club/gold/"
      ]
    ]
  },
  "MH": {
    "scope": "台灣往返馬來西亞",
    "summary": [
      "台灣往返馬來西亞",
      "合計 7 kg",
      "手提 1 件＋個人物品 1 件",
      "總重 20–35 kg",
      "單件限 32 kg"
    ],
    "cabin": [
      [
        "經濟艙",
        "手提 1 件＋個人物品 1 件，合計 7 kg"
      ],
      [
        "商務艙",
        "2 件，每件限 7 kg，含個人物品合計限 14 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "經濟艙 Value",
        "總重 20 kg"
      ],
      [
        "經濟艙 Basic",
        "總重 25 kg"
      ],
      [
        "經濟艙 Flex",
        "總重 35 kg"
      ]
    ],
    "checked": "單件不得超過 32 kg。",
    "memberBags": {
      "scope": "馬航 Enrich · 各票種額外託運重量",
      "columns": [
        "Silver",
        "Gold",
        "Platinum"
      ],
      "rows": [
        [
          "經濟艙 Value",
          "+10 kg",
          "+15 kg",
          "+20 kg"
        ],
        [
          "經濟艙 Basic",
          "+10 kg",
          "+15 kg",
          "+25 kg"
        ],
        [
          "經濟艙 Flex",
          "+10 kg",
          "+18 kg",
          "+35 kg"
        ],
        [
          "商務艙 Basic",
          "+10 kg",
          "+20 kg",
          "+40 kg"
        ],
        [
          "商務艙 Flex",
          "+10 kg",
          "+25 kg",
          "+50 kg"
        ],
        [
          "Business Suite",
          "+10 kg",
          "+28 kg",
          "+55 kg"
        ]
      ],
      "note": "「共」為該票種加上會員禮遇的總額，每件不得超過 32 kg。馬來西亞往返日本、經濟艙往返吉達及 AMAL 營運的商務艙另計。偏遠地區航班的 Twin Otter 與 ATR 機型不適用。",
      "rowHeading": "艙等與票種",
      "sources": [
        [
          "Enrich 票種與卡級對照",
          "https://enrich.malaysiaairlines.com/en/partners/airlines/malaysia-airlines.html"
        ]
      ],
      "baseKg": [
        20,
        25,
        35,
        40,
        50,
        55
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.malaysiaairlines.com/tw/en/travel-info/baggage/cabin-baggage.html"
      ],
      [
        "經濟艙票價",
        "https://www.malaysiaairlines.com/content/dam/mh/my/en/plan-trip/cabin-classes/hff/faq/v2/External_FAQ%20_Economy_HFF_enhancement_Finalised_20250324.pdf#page=1"
      ],
      [
        "託運行李",
        "https://www.malaysiaairlines.com/tw/en/travel-info/baggage/checked-baggage.html"
      ]
    ],
    "venue": "吉隆坡國際機場 · Golden Lounge",
    "loungeRows": [
      [
        "商務艙、商務套房",
        "免費入場",
        "未列明"
      ],
      [
        "Enrich 主白金卡、金卡",
        "符合資格的航班可使用指定 Golden Lounge",
        "1 人，同班機、同日並共同登記"
      ],
      [
        "Enrich Platinum Companion 提名白金卡",
        "2026/1/1 起，限持卡人使用合資格馬航館",
        "限本人"
      ],
      [
        "寰宇一家綠寶石、藍寶石",
        "依聯盟資格使用指定 Golden Lounge",
        "1 人，須搭聯盟合格航班，不限同班機"
      ],
      [
        "單次入場券",
        "須符合購票資格，限單次入場。現場購券限當日、當館使用，共掛票不適用現場購券",
        "一人一券，不可轉讓"
      ]
    ],
    "loungeSources": [
      [
        "吉隆坡貴賓室",
        "https://www.malaysiaairlines.com/tw/zh_tw/experience/lounge.html"
      ],
      [
        "吉隆坡入場時段與轉機例外",
        "https://www.malaysiaairlines.com/my/en/experience/lounge.html"
      ],
      [
        "預購及現場購券條款",
        "https://www.malaysiaairlines.com/my/en/terms-and-conditions.html"
      ],
      [
        "馬航 · 吉隆坡國內線館",
        "https://www.malaysiaairlines.com/my/en/experience/lounge.html?id=35"
      ],
      [
        "Enrich 2026 白金提名同行卡條款",
        "https://enrich.malaysiaairlines.com/EnrichUpdates2026.html"
      ],
      [
        "Enrich 正式會員條款",
        "https://enrich.malaysiaairlines.com/en/about-enrich/terms-conditions.html"
      ]
    ],
    "loungeNote": "一般限預定起飛前 3 小時入場，轉機看下一班航班。商務套房旅客及 Enrich 白金會員轉機不受此時限，抵達時可短暫使用一次。現場購券時，2 至 12 歲兒童半價，未滿 2 歲由合格成人陪同免費。",
    "loungeReviewed": "2026-12-19"
  },
  "WY": {
    "scope": "經濟艙 · 飛往馬尼拉",
    "summary": [
      "飛往馬尼拉",
      "上限 7 kg",
      "經濟艙",
      "總重 20–40 kg",
      "依票種而定"
    ],
    "cabin": [
      [
        "經濟艙",
        "上限 7 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Super Saver",
        "總重 20 kg"
      ],
      [
        "Comfort",
        "總重 30 kg"
      ],
      [
        "Flex",
        "總重 40 kg"
      ]
    ],
    "checked": "其他航線的 Super Saver 可能不含託運。",
    "memberBags": {
      "scope": "Sindbad · 阿曼航空自營航班",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+10 kg",
          "+1 件"
        ],
        [
          "Gold",
          "+15 kg",
          "+1 件"
        ]
      ],
      "pieceLabel": "限重待確認",
      "pieceNote": "Sindbad 只列加贈 1 件，未列每件公斤數，請按航線及票種向阿曼航空確認。",
      "note": "金卡計重制加贈 15 kg。銀卡限阿曼航空自營航班，員工票不適用。",
      "sources": [
        [
          "Sindbad 行李禮遇",
          "https://sindbad.omanair.com/benefits"
        ],
        [
          "加入聯盟後的行李調整",
          "https://sindbad.omanair.com/faqs-ow"
        ]
      ]
    },
    "bagSources": [
      [
        "票價與手提行李",
        "https://services.omanair.com/gbl/en/brand-fares"
      ],
      [
        "馬尼拉等指定航線",
        "https://services.omanair.com/au/en/PressRelease/oman-air-enhances-economy-fare-bundles-with-increased-baggage-allowance-on-selected-routes"
      ]
    ],
    "venue": "阿曼航空 · 馬斯喀特與曼谷",
    "loungeRows": [
      [
        "Sindbad 銀卡",
        "國際線可使用商務艙館。馬斯喀特限起飛前 3 小時，純國內線經濟艙不適用",
        "未列明"
      ],
      [
        "Sindbad 金卡",
        "相當於寰宇一家藍寶石，限本人與受邀者皆搭乘聯盟成員銷售且執飛的合格航班",
        "1 人"
      ],
      [
        "商務艙",
        "憑艙等入場",
        "未列明"
      ],
      [
        "其他旅客",
        "曼谷館可洽付費入場",
        "未列明"
      ]
    ],
    "loungeNote": "馬斯喀特的 Business Studio 館限持該票種的旅客。銀卡的國際線商務艙館禮遇由阿曼航空提供。",
    "loungeSources": [
      [
        "曼谷貴賓室",
        "https://services.omanair.com/au/en/lounges-bangkok"
      ],
      [
        "Sindbad 卡別與聯盟對應",
        "https://sindbad.omanair.com/benefits"
      ],
      [
        "阿曼航空 · Sindbad 條款 3.2",
        "https://sindbad.omanair.com/terms-and-conditions"
      ],
      [
        "阿曼航空 · Business Studio 資格與位置",
        "https://services.omanair.com/om/en/faqs-general-questions"
      ]
    ],
    "loungeReviewed": "2026-12-19"
  },
  "AT": {
    "scope": "國際線經濟艙",
    "summary": [
      "國際線經濟艙",
      "1 件 10 kg",
      "另可帶 1 件 2 kg 個人物品",
      "0–2 件",
      "每件限 23 kg，依票種及航程而定"
    ],
    "cabin": [
      [
        "手提行李",
        "1 件 10 kg"
      ],
      [
        "個人物品",
        "1 件 2 kg，40 × 30 × 15 cm"
      ]
    ],
    "table": [
      [
        "票種",
        "中短程",
        "長程或轉機"
      ],
      [
        "Eco Essential",
        "不含",
        "1 × 23 kg"
      ],
      [
        "Eco Classic、Eco Flex",
        "1 × 23 kg",
        "2 × 23 kg"
      ]
    ],
    "checked": "每件分別限重，重量不可合併。",
    "memberBags": {
      "scope": "摩洛哥皇家航空自營國際線 · 經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+1 件",
          "限自營航班"
        ],
        [
          "Gold",
          "+1 件",
          "寰宇一家 Sapphire"
        ],
        [
          "Platinum",
          "+1 件",
          "寰宇一家 Emerald"
        ]
      ],
      "pieceNote": "表列國際線經濟艙加贈件限 23 kg，其他艙等請另查。",
      "note": "Silver 的自營優惠不延伸至後續寰宇一家航段。僅按聯盟 Sapphire 資格適用的國際線，含原票最多 2 件。自有卡與聯盟身分的加額不可重複計算。",
      "sources": [
        [
          "Safar Flyer 會員權益",
          "https://www.royalairmaroc.com/be-fr/card-s-benefits"
        ],
        [
          "聯盟對應卡級",
          "https://www.royalairmaroc.com/int-en/how-it-works"
        ],
        [
          "寰宇一家額度",
          "https://www.oneworld.com/travel-benefits"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.royalairmaroc.com/int-en/carry-on-baggage"
      ],
      [
        "託運行李",
        "https://www.royalairmaroc.com/int-en/checked-baggage"
      ],
      [
        "票價比較",
        "https://www.royalairmaroc.com/gr-en/information/fare-conditions"
      ]
    ],
    "venue": "摩洛哥皇家航空自營貴賓室",
    "loungeRows": [
      [
        "Safar Flyer 金卡、白金卡",
        "憑合格會籍入場",
        "1 人"
      ]
    ],
    "loungeNote": "寰宇一家夥伴貴賓室另依各館規定。",
    "loungeSources": [
      [
        "貴賓室與同行者",
        "https://www.royalairmaroc.com/lr-en/access-to-lounge-areas"
      ]
    ]
  },
  "RJ": {
    "scope": "安曼往返亞洲一般經濟艙",
    "summary": [
      "安曼往返亞洲",
      "1 件 7 kg",
      "另可帶 1 件 5 kg 個人物品",
      "1 × 23 kg",
      "三邊合計限 158 cm"
    ],
    "cabin": [
      [
        "手提行李",
        "1 件 7 kg"
      ],
      [
        "座椅下個人物品",
        "1 件 5 kg，20 × 40 × 35 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "一般經濟艙",
        "1 × 23 kg"
      ]
    ],
    "checked": "三邊合計不超過 158 cm，歐洲、北美、開羅等另有規則。",
    "memberBags": {
      "scope": "Royal Club · 皇家約旦航空銷售且執飛",
      "columns": [
        "北美經濟艙",
        "其他適用航線與艙等"
      ],
      "rows": [
        [
          "Silver Jay",
          "+10 kg",
          "+1 件"
        ],
        [
          "Gold Sparrow",
          "+1 件",
          "+1 件"
        ],
        [
          "Platinum Hawk",
          "+1 件",
          "+1 件"
        ]
      ],
      "pieceNote": "依卡級。Silver Jay 與 Gold Sparrow 加贈件限 23 kg，Platinum Hawk 限 32 kg。",
      "note": "Silver Jay 在北美線經濟艙僅加重量，不加件。Gold Sparrow 和 Platinum Hawk 的加贈件適用經濟艙與 Crown Class。",
      "sources": [
        [
          "Royal Club 航線與艙等對照",
          "https://www.rj.com/en/royal-club/stay-connected/checked-baggage-allowance"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.rj.com/en/info-and-tips/baggage-information/carry-on-pieces"
      ],
      [
        "託運行李",
        "https://www.rj.com/en/info-and-tips/baggage-information/checked-luggage"
      ]
    ],
    "venue": "安曼 · Crown Lounge",
    "loungeRows": [
      [
        "Royal Club 銀卡",
        "可用 1,500 哩兌換，或另行付費",
        "未列明"
      ],
      [
        "Royal Club 金卡、白金卡",
        "憑合格會籍入場",
        "1 人"
      ],
      [
        "商務艙",
        "憑艙等入場",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "安曼貴賓室",
        "https://www.rj.com/en/fly-rj/crown-class/crown-lounge"
      ]
    ],
    "loungeNote": "商務艙可在起飛前 6 小時內使用，其他艙等限起飛前 3 小時內。"
  },
  "UL": {
    "scope": "國際線經濟艙",
    "summary": [
      "國際線經濟艙",
      "1 件 7 kg",
      "可另帶筆電、小手袋等",
      "總重 30 kg",
      "往返美洲為 2 × 23 kg"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 7 kg，三邊合計限 115 cm"
      ],
      [
        "額外物品",
        "筆電、小手袋等指定物品"
      ]
    ],
    "table": [
      [
        "適用航線",
        "免費託運"
      ],
      [
        "非美洲航線",
        "一般總重 30 kg"
      ],
      [
        "往返北美、中美、南美",
        "2 × 23 kg"
      ]
    ],
    "checked": "部分航線、票種及期間另有規定。",
    "memberBags": {
      "scope": "FlySmiLes · 斯里蘭卡航空自營航班",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "Classic",
          "+5 kg",
          "+1 件",
          "計件限票面原含 1 件"
        ],
        [
          "Silver",
          "+10 kg",
          "無加額"
        ],
        [
          "Gold",
          "+15 kg",
          "+1 件",
          "計件限票面原含 1 件"
        ],
        [
          "Platinum",
          "+20 kg",
          "+1 件",
          "計件不限原件數"
        ]
      ],
      "pieceLabel": "限重待確認",
      "pieceNote": "往返南北美洲的適用計件航線，Gold、Platinum 加贈件均限 23 kg。Classic 的單件限重請向斯里蘭卡航空確認。",
      "note": "Classic 限斯里蘭卡航空自營航班。Silver 計件制不加贈。",
      "sources": [
        [
          "FlySmiLes 行李條款第 5 頁 · PDF",
          "https://flysmiles.com/assets/pdf/FFP_T_C.pdf#page=5"
        ],
        [
          "FlySmiLes 美洲線加贈件限重 · PDF",
          "https://www.flysmiles.com/assets/pdf/FlySmiLesMemberGuide.pdf#page=14"
        ]
      ]
    },
    "bagSources": [
      [
        "手提與託運",
        "https://www.srilankan.com/en_uk/plan-and-book/luggage"
      ]
    ],
    "venue": "斯里蘭卡航空 · 寰宇一家合格航班",
    "loungeRows": [
      [
        "FlySmiLes 金卡",
        "指定商務艙貴賓室",
        "1 人"
      ],
      [
        "FlySmiLes 白金卡",
        "指定商務艙或頭等艙貴賓室",
        "1 人"
      ]
    ],
    "loungeNote": "會員與同行者均須搭乘寰宇一家成員銷售且執飛的合格航班。",
    "loungeSources": [
      [
        "聯盟貴賓室",
        "https://www.srilankan.com/en_uk/oneworld/ffp-lounge-access"
      ]
    ]
  },
  "B7": {
    "scope": "台灣國內線 · 經濟艙",
    "summary": [
      "台灣國內線",
      "1 件 7 kg",
      "以金門航線為例",
      "總重 10 kg",
      "每人分別辦理託運"
    ],
    "cabin": [
      [
        "金門航線範例",
        "1 件 7 kg，56 × 36 × 23 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "經濟艙",
        "每人總重 10 kg"
      ]
    ],
    "checked": "旅客需分別辦理託運，超出部分按所搭航線收費。",
    "memberBags": {
      "scope": "長榮、立榮自營國際線 · BR 或 B7 班號",
      "columns": [
        "經濟艙、豪經艙",
        "商務艙系列"
      ],
      "rows": [
        [
          "綠卡",
          "無加額",
          "無加額"
        ],
        [
          "銀卡",
          "+1 件",
          "+1 件"
        ],
        [
          "金卡",
          "+1 件",
          "+1 件"
        ],
        [
          "鑽石卡",
          "+1 件",
          "+1 件"
        ]
      ],
      "pieceNote": "依訂位艙等。經濟艙、豪經艙每件 23 kg，商務艙系列每件 32 kg。",
      "note": "台灣國內線經濟艙基本額度為 10 kg，表列加額僅適用國際線。限會員本人。商務艙系列含皇璽桂冠艙及桂冠艙。其他班號的聯營航班另依會員資格確認。",
      "sources": [
        [
          "會員禮遇",
          "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/Default.html"
        ],
        [
          "各艙等額外限重",
          "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/member-new-benefits/"
        ]
      ]
    },
    "bagSources": [
      [
        "金門航空站行李表",
        "https://www.kma.gov.tw/DefPage/index.aspx?MenuID=366&Print=1"
      ],
      [
        "立榮機場服務",
        "https://www.uniair.com.tw/rwd/message/FAQ.aspx?func=airport-service"
      ]
    ],
    "venue": "立榮 · 國內線與國際線",
    "loungeRows": [
      [
        "無限萬哩遊銀卡",
        "桃園出發，預訂並搭乘長榮或立榮國際線可使用 The Club",
        "限本人"
      ],
      [
        "台灣國內線",
        "不直接適用桃園國際線的卡別規則",
        "不適用"
      ],
      [
        "其他航空公司班號",
        "須另查聯營航班條件",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "無限萬哩遊禮遇",
        "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/Default.html"
      ],
      [
        "The Club",
        "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-club/"
      ],
      [
        "銀卡資格",
        "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/silver-card/"
      ],
      [
        "鑽石卡攜伴",
        "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/diamond-card/"
      ],
      [
        "金卡攜伴",
        "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/gold-card/"
      ]
    ]
  },
  "AE": {
    "scope": "台灣國內線 · 經濟艙",
    "summary": [
      "台灣國內線",
      "原則上 1 件 7 kg",
      "56 × 36 × 23 cm",
      "總重 10 kg",
      "嬰兒享同額度"
    ],
    "cabin": [
      [
        "經濟艙",
        "原則上 1 件 7 kg，56 × 36 × 23 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "經濟艙（含嬰兒）",
        "每人總重 10 kg"
      ]
    ],
    "checked": "國際段與華信國內段若開在同一張機票，且國際段為 CI 或 AE 班號，可依國際段票面額度託運。手提仍按國內線規則。",
    "memberBags": {
      "scope": "華航、華信自營國際線 · 華夏哩程酬賓計畫",
      "columns": [
        "經濟艙",
        "豪經艙",
        "商務艙"
      ],
      "rows": [
        [
          "華夏卡",
          "無加額",
          "無加額",
          "無加額"
        ],
        [
          "金卡",
          "+1 件",
          "+1 件",
          "+1 件"
        ],
        [
          "翡翠卡",
          "+1 件",
          "+1 件",
          "+1 件"
        ],
        [
          "晶鑽卡",
          "+2 件",
          "+2 件",
          "+2 件"
        ]
      ],
      "pieceNote": "依搭乘艙等。經濟艙 23 kg、豪經艙 28 kg、商務艙 32 kg。",
      "note": "華信台灣國內線基本額度為 10 kg，表列加額僅適用國際線。例如晶鑽卡搭豪經艙，原含 2 件再加 2 件，共 4 件，每件限 28 kg。",
      "sources": [
        [
          "託運及會員額度",
          "https://www.china-airlines.com/tw/zh/prepare-for-the-fly/information/baggage/checked-baggage"
        ]
      ]
    },
    "bagSources": [
      [
        "國內線旅客須知",
        "https://www.mandarin-airlines.com/Content/%E6%97%85%E5%AE%A2%E9%A0%88%E7%9F%A5-2016100014-32"
      ],
      [
        "託運與轉機",
        "https://www.mandarin-airlines.com/Content/%E6%A9%9F%E5%A0%B4%E6%9C%8D%E5%8B%99-2016100012"
      ]
    ],
    "venue": "華信 · 自營國際線",
    "loungeRows": [
      [
        "華夏金卡",
        "華信自營國際線",
        "限本人"
      ],
      [
        "華夏翡翠卡",
        "華信自營國際線",
        "1 人"
      ],
      [
        "華夏晶鑽卡",
        "自營貴賓室",
        "2 人"
      ],
      [
        "華夏晶鑽卡",
        "非自營貴賓室",
        "1 人"
      ]
    ],
    "loungeNote": "華夏會員的國際線禮遇不直接適用於台灣國內線。",
    "loungeSources": [
      [
        "自營國際線條件",
        "https://www.china-airlines.com/tw/zh/member/planning/introduction/membership-benefits/gold.html"
      ],
      [
        "華夏會員禮遇",
        "https://www.china-airlines.com/tw/zh/member/planning/introduction/membership-benefits.html"
      ],
      [
        "華航各機場與貴賓室",
        "https://www.china-airlines.com/us/zh/prepare-for-the-fly/information/airport-and-vip-lounge"
      ],
      [
        "華航哩程兌換",
        "https://www.china-airlines.com/tw/zh/member/miles/redeem/airport-and-in-flight-services.html"
      ]
    ]
  },
  "HD": {
    "scope": "日本國內線 · AIRDO 班號",
    "summary": [
      "日本國內線 · AIRDO 班號",
      "合計 10 kg",
      "手提 1 件＋個人物品 1 件",
      "2 × 23 kg",
      "2026/5/19 起，限佔位旅客"
    ],
    "cabin": [
      [
        "一般旅客",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ]
    ],
    "cabinNote": "座椅下個人物品上限為 40 × 30 × 20 cm。",
    "table": [
      [
        "適用對象",
        "免費託運"
      ],
      [
        "佔位旅客",
        "2 × 23 kg"
      ]
    ],
    "checked": "自 2026 年 5 月 19 日起，每件三邊合計不得超過 158 cm。",
    "memberBags": {
      "scope": "日本國內線 · AIRDO 班號",
      "columns": [],
      "rows": [],
      "note": "持 My AIRDO 帳戶搭乘 HD 班號時，請按 AIRDO 票價及訂位紀錄查詢託運件數。",
      "sources": [
        [
          "手提行李",
          "https://www.airdo.jp/zh-tw/departure/baggage/carry-on-baggage/"
        ],
        [
          "會員計畫",
          "https://www.airdo.jp/zh-tw/myairdo/do-mile/earn/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.airdo.jp/zh-tw/departure/baggage/carry-on-baggage/"
      ],
      [
        "託運行李",
        "https://www.airdo.jp/zh-tw/departure/baggage/check-in-baggage/"
      ]
    ],
    "venue": "全日空共掛航班 · ANA LOUNGE",
    "loungeRows": [
      [
        "ANA 鑽石、白金、Super Flyers 會員",
        "限 NH 班號的日本國內線共掛航班，出發航廈須有適用的 ANA LOUNGE",
        "1 人，同班機"
      ],
      [
        "HD 班號",
        "單憑此資格無法使用上述禮遇",
        "不適用"
      ]
    ],
    "loungeNote": "適用於由 AIRDO 執飛的航班。其他會員或持券旅客依全日空規定。單憑 NH 班號不保證入場。",
    "loungeSources": [
      [
        "ANA 共掛班號",
        "https://www.ana.co.jp/en/jp/guide/lounge/domestic/"
      ],
      [
        "入場資格表",
        "https://www.ana.co.jp/ja/jp/guide/lounge/search/lounge_service/"
      ],
      [
        "羽田 ANA LOUNGE 共掛資格",
        "https://www.ana.co.jp/en/jp/guide/lounge/domestic/hnd-hnd/"
      ],
      [
        "全日空國內線同行者",
        "https://www.ana.co.jp/en/jp/guide/lounge/domestic/enter/"
      ]
    ],
    "loungeReviewed": "2026-12-19"
  },
  "6J": {
    "scope": "日本國內線 · Solaseed Air 班號",
    "summary": [
      "日本國內線 · Solaseed Air 班號",
      "合計 10 kg",
      "手提 1 件＋個人物品 1 件",
      "2 × 23 kg",
      "指定套裝與團體優惠票限 1 件"
    ],
    "cabin": [
      [
        "一般旅客",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ]
    ],
    "cabinNote": "座椅下個人物品上限為 40 × 30 × 20 cm。",
    "table": [
      [
        "適用對象",
        "免費託運"
      ],
      [
        "一般旅客",
        "2 × 23 kg"
      ],
      [
        "指定套裝旅遊及團體優惠票種",
        "1 × 23 kg"
      ]
    ],
    "checked": "指定套裝旅遊包含 Solaseed +。",
    "memberBags": {
      "scope": "日本國內線 · Solaseed Air 班號",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Solaseed Smile Club",
          "共 3 件"
        ]
      ],
      "pieceNote": "日本國內線每件限 23 kg。",
      "note": "限會員本人，已含機票原有託運額度。",
      "sources": [
        [
          "會員託運件數與限重",
          "https://www.solaseedair.jp/baggage/checked/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.solaseedair.jp/info/2026/07/post-20260625.html"
      ],
      [
        "票種與託運",
        "https://faq.solaseedair.jp/jp/detail?id=17&search=true&site=SZBVMMJD"
      ]
    ],
    "venue": "全日空共掛航班 · ANA LOUNGE",
    "loungeRows": [
      [
        "ANA 鑽石、白金、Super Flyers 會員",
        "限 NH 班號的日本國內線共掛航班，出發航廈須有適用的 ANA LOUNGE",
        "1 人，同班機"
      ],
      [
        "6J 班號或 Solaseed Smile Club 會籍",
        "單憑此資格無法使用上述禮遇",
        "不適用"
      ]
    ],
    "loungeNote": "適用於由 Solaseed Air 執飛的航班。其他會員或持券旅客依全日空規定。單憑 NH 班號不保證入場。",
    "loungeSources": [
      [
        "ANA 共掛班號",
        "https://www.ana.co.jp/en/jp/guide/lounge/domestic/"
      ],
      [
        "入場資格表",
        "https://www.ana.co.jp/ja/jp/guide/lounge/search/lounge_service/"
      ],
      [
        "羽田 ANA LOUNGE 共掛資格",
        "https://www.ana.co.jp/en/jp/guide/lounge/domestic/hnd-hnd/"
      ],
      [
        "全日空國內線同行者",
        "https://www.ana.co.jp/en/jp/guide/lounge/domestic/enter/"
      ]
    ],
    "loungeReviewed": "2026-12-19"
  },
  "EN": {
    "scope": "多洛米蒂航空自售歐洲線經濟艙",
    "summary": [
      "自售歐洲線經濟艙",
      "Basic 僅含小包",
      "其他列出票種另含 1 件 8 kg",
      "Basic、Light 不含託運",
      "Comfort 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Basic",
        "僅座椅下小包 1 件"
      ],
      [
        "Light、Comfort",
        "小包 1 件，另含 1 件 8 kg 登機行李"
      ]
    ],
    "cabinNote": "座椅下小包尺寸上限為 40 × 30 × 15 cm。Basic 可在起飛前至少 2 小時加購登機行李，機場不受理。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic、Light",
        "不含託運"
      ],
      [
        "Comfort",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "自營歐洲線經濟艙 · 含託運行李的標準票價",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Frequent Traveller",
          "共 2 件"
        ],
        [
          "Senator",
          "共 2 件"
        ],
        [
          "HON Circle",
          "共 2 件"
        ]
      ],
      "pieceNote": "表列歐洲線經濟艙每件限 23 kg。",
      "note": "經濟艙 Basic、Light 不含免費託運。Senator 與 HON Circle 搭乘其他符合資格的艙等亦可多託運 1 件。",
      "sources": [
        [
          "Miles & More 各級行李規定（註 15–19）",
          "https://www.miles-and-more.com/it/en/program/status-benefits/status-level-comparison.html"
        ]
      ]
    },
    "bagSources": [
      [
        "票種與行李",
        "https://www.airdolomiti.eu/fares"
      ],
      [
        "Basic 加購",
        "https://www.airdolomiti.eu/economy-basic-fare"
      ]
    ],
    "venue": "慕尼黑與法蘭克福 · 漢莎 Business Lounge",
    "loungeRows": [
      [
        "星空聯盟金卡",
        "憑聯合航空、加拿大航空或全日空核發的金卡進 Business Lounge",
        "同班機 1 人"
      ],
      [
        "多洛米蒂航空商務艙",
        "Business Lounge，票號須以 101 開頭",
        "僅本人"
      ]
    ],
    "loungeSources": [
      [
        "各機場貴賓室例外",
        "https://www.airdolomiti.eu/services/lounges"
      ]
    ]
  },
  "WA": {
    "scope": "KL 班號歐洲區內經濟艙",
    "summary": [
      "KL 班號 · 歐洲區內",
      "依票種而定",
      "Basic 僅小包，其他列出票種合計 12 kg",
      "0 或 1 件",
      "Standard、Flex 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Basic",
        "僅座椅下小包 1 件"
      ],
      [
        "Light、Standard、Flex",
        "小包與登機箱各 1 件，合計 12 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic、Light",
        "不含託運"
      ],
      [
        "Standard、Flex",
        "1 × 23 kg"
      ]
    ],
    "checked": "若由 German Airways 或 Air France HOP! 代飛 Cityhopper 航班，行李額度不變。",
    "memberBags": {
      "scope": "KL 班號的 KLM Cityhopper 航班 · 經濟艙",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "+1 件"
        ],
        [
          "Gold",
          "+1 件"
        ],
        [
          "Platinum",
          "+2 件"
        ],
        [
          "Ultimate",
          "+2 件"
        ]
      ],
      "pieceNote": "採荷航規則的經濟艙每件 23 kg。",
      "note": "依搭機日的 Flying Blue 卡級及訂位所列承運條件認定，其他航空公司班號另查。",
      "sources": [
        [
          "法航與荷航會員額外託運",
          "https://www.klm.com/information/baggage/extra-oversized-overweight-baggage"
        ],
        [
          "KLM Cityhopper 代飛規則",
          "https://www.klm.com/information/ticket-services/partner-airlines/klm-cityhopper-partners"
        ],
        [
          "Flying Blue 卡級與件數",
          "https://www.klm.com/information/flying-blue/program/benefits"
        ]
      ]
    },
    "bagSources": [
      [
        "歐洲線票價",
        "https://www.klm.com.tw/information/ticket-services/ticket-options"
      ],
      [
        "託運行李",
        "https://www.klm.com.tw/information/baggage/checked-baggage-allowance"
      ],
      [
        "合作承運",
        "https://www.klm.com/information/ticket-services/partner-airlines/klm-cityhopper-partners"
      ]
    ],
    "venue": "阿姆斯特丹 · Crown Lounge",
    "loungeRows": [
      [
        "Flying Blue 金卡、白金卡",
        "依目的地使用對應貴賓室",
        "1 人，同班機"
      ],
      [
        "商務艙 Standard、Flex",
        "票價含本人入場，依目的地選館",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "皇冠貴賓室",
        "https://www.klm.com/information/airport/crown-lounges"
      ]
    ]
  },
  "JC": {
    "scope": "日本國內線 · JL 班號普通席",
    "summary": [
      "日本國內線 · JL 班號普通席",
      "合計 10 kg",
      "未滿 100 座機型，手提與個人物品各 1 件",
      "總重 20 kg",
      "件數不限"
    ],
    "cabin": [
      [
        "未滿 100 座機型",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ]
    ],
    "cabinNote": "手提行李限 45 × 35 × 20 cm。轉機行程如含小型機，全程按較小尺寸準備。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "普通席",
        "每人總重 20 kg，件數不限"
      ]
    ],
    "checked": "大型行李仍須確認機型及貨艙是否能收運。",
    "memberBags": {
      "scope": "日航集團 · JL 班號日本國內線普通席",
      "columns": [
        "計重制"
      ],
      "rows": [
        [
          "Crystal",
          "+10 kg",
          "未持 JGC"
        ],
        [
          "Sapphire",
          "+20 kg"
        ],
        [
          "JGC Premier",
          "+20 kg"
        ],
        [
          "Diamond",
          "+20 kg"
        ],
        [
          "JAL Global Club",
          "+20 kg"
        ]
      ],
      "note": "普通席原含 20 kg，符合資格的會員合計為 30 或 40 kg。限會員本人，行李直掛其他航空公司的航段時不適用。",
      "sources": [
        [
          "日航集團國內線加額",
          "https://www.jal.co.jp/jp/en/jalmile/flyon/status-service/airport/"
        ],
        [
          "JL 班號適用航空",
          "https://www.jal.co.jp/jp/en/dom/route/time/index.html"
        ]
      ]
    },
    "bagSources": [
      [
        "小型機手提規定",
        "https://www.jal.co.jp/jp/ja/dom/baggage/inflight/"
      ],
      [
        "國內線託運",
        "https://www.jal.co.jp/jp/ja/dom/baggage/checked/"
      ]
    ],
    "venue": "日航國內線 · Sakura Lounge",
    "loungeRows": [
      [
        "JMB Crystal",
        "須另使用貴賓室券",
        "未列明"
      ],
      [
        "JMB Sapphire、Diamond、JGC Premier、JAL Global Club",
        "持 JL 班號從設有適用貴賓室的機場出發",
        "櫻花貴賓室 1 人，第 2、3 位可用券"
      ]
    ],
    "loungeNote": "僅適用 JL 班號。其他集團的共掛班號不適用。",
    "loungeSources": [
      [
        "日航國內線入場資格",
        "https://www.jal.co.jp/jp/ja/dom/service/lounge/member/index.html"
      ],
      [
        "機場貴賓室一覽",
        "https://www.jal.co.jp/ja-tw/jal-experience-dom/lounge/features.html"
      ]
    ]
  },
  "HC": {
    "scope": "日本國內線 · JL 班號普通席",
    "summary": [
      "日本國內線 · JL 班號普通席",
      "合計 10 kg",
      "未滿 100 座機型，手提與個人物品各 1 件",
      "總重 20 kg",
      "件數不限"
    ],
    "cabin": [
      [
        "未滿 100 座機型",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ]
    ],
    "cabinNote": "手提行李限 45 × 35 × 20 cm。轉機行程如含小型機，全程按較小尺寸準備。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "普通席",
        "每人總重 20 kg，件數不限"
      ]
    ],
    "checked": "大型行李仍須確認機型及貨艙是否能收運。",
    "memberBags": {
      "scope": "日航集團 · JL 班號日本國內線普通席",
      "columns": [
        "計重制"
      ],
      "rows": [
        [
          "Crystal",
          "+10 kg",
          "未持 JGC"
        ],
        [
          "Sapphire",
          "+20 kg"
        ],
        [
          "JGC Premier",
          "+20 kg"
        ],
        [
          "Diamond",
          "+20 kg"
        ],
        [
          "JAL Global Club",
          "+20 kg"
        ]
      ],
      "note": "普通席原含 20 kg，符合資格的會員合計為 30 或 40 kg。限會員本人，行李直掛其他航空公司的航段時不適用。",
      "sources": [
        [
          "日航集團國內線加額",
          "https://www.jal.co.jp/jp/en/jalmile/flyon/status-service/airport/"
        ],
        [
          "JL 班號適用航空",
          "https://www.jal.co.jp/jp/en/dom/route/time/index.html"
        ]
      ]
    },
    "bagSources": [
      [
        "小型機手提規定",
        "https://www.jal.co.jp/jp/ja/dom/baggage/inflight/"
      ],
      [
        "國內線託運",
        "https://www.jal.co.jp/jp/ja/dom/baggage/checked/"
      ]
    ],
    "venue": "日航國內線 · Sakura Lounge",
    "loungeRows": [
      [
        "JMB Crystal",
        "須另使用貴賓室券",
        "未列明"
      ],
      [
        "JMB Sapphire、Diamond、JGC Premier、JAL Global Club",
        "持 JL 班號從設有適用貴賓室的機場出發",
        "未列明"
      ]
    ],
    "loungeNote": "僅適用 JL 班號。札幌丘珠與新千歲為不同機場，請確認出發地。",
    "loungeSources": [
      [
        "日航國內線入場資格",
        "https://www.jal.co.jp/jp/ja/dom/service/lounge/member/index.html"
      ],
      [
        "機場貴賓室一覽",
        "https://www.jal.co.jp/ja-tw/jal-experience-dom/lounge/features.html"
      ]
    ]
  },
  "QL": {
    "scope": "澳洲國內線 · QantasLink",
    "summary": [
      "澳洲國內線 · Dash 8 Q400",
      "1 件 7 kg",
      "另可帶 1 件個人物品",
      "1 × 23 kg",
      "往 Lord Howe Island 另計"
    ],
    "cabin": [
      [
        "Dash 8 Q400",
        "1 件 7 kg，另可帶 1 件個人物品"
      ]
    ],
    "cabinNote": "小型拉桿箱無法放入上方置物櫃，登機時交給地勤，到站後領回。",
    "table": [
      [
        "適用航線",
        "免費託運"
      ],
      [
        "Dash 8 一般航線",
        "1 × 23 kg"
      ],
      [
        "前往 Lord Howe Island",
        "14 kg 與 9 kg 各 1 件"
      ]
    ],
    "checked": "Dash 8 不適用澳航會員及 Qantas Club 額外額度。前往 Lord Howe Island 的第 2 件可能分開運送。",
    "memberBags": {
      "scope": "澳洲國內線經濟艙 · QF 班號的 QantasLink 非 Dash 8 航班",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "Silver",
          "共 1 件"
        ],
        [
          "Gold",
          "共 2 件"
        ],
        [
          "Platinum",
          "共 2 件"
        ],
        [
          "Platinum One",
          "共 2 件"
        ]
      ],
      "pieceNote": "表列非 Dash 8 航班每件限 32 kg。",
      "note": "Dash 8 各卡級均無額外額度，通常限 1 件 23 kg。Lord Howe Island 航線為 2 件合計 23 kg，分別限 14 kg、9 kg。",
      "sources": [
        [
          "澳航國內線與 Dash 8 例外",
          "https://www.qantas.com/en-tw/baggage/checked"
        ]
      ]
    },
    "bagSources": [
      [
        "Dash 8 手提規定",
        "https://www.qantas.com/en-tw/baggage/carry-on"
      ],
      [
        "國內線託運例外",
        "https://www.qantas.com/en-tw/baggage/checked"
      ]
    ],
    "venue": "Qantas Club 或 Qantas Regional Lounge",
    "loungeRows": [
      [
        "Qantas Club 1 年或 2 年會籍",
        "當日下一段為 QF 班號，同行者須搭乘當日合格航班",
        "1 人"
      ],
      [
        "Flexible 會籍",
        "不能邀賓",
        "限本人"
      ]
    ],
    "loungeSources": [
      [
        "Qantas Club",
        "https://www.qantas.com/en-tw/at-the-airport/lounges/qantas-club/access"
      ]
    ]
  },
  "CZ": {
    "scope": "台灣往返中國大陸",
    "summary": [
      "台灣往返中國大陸",
      "1 件 8 kg",
      "另可帶 1 件指定小包",
      "1 × 23 kg",
      "精省、基礎不含託運"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 8 kg"
      ],
      [
        "額外物品",
        "座椅下小型電腦包、相機包、公事包或手提包 1 件"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "優享、靈活、優惠",
        "1 × 23 kg"
      ],
      [
        "精省、基礎（如有銷售）",
        "不含託運"
      ]
    ],
    "memberBags": {
      "scope": "南航自營航班 · 明珠俱樂部各艙等",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "銀卡",
          "+10 kg",
          "+1 件"
        ],
        [
          "金卡",
          "+20 kg",
          "+1 件"
        ],
        [
          "鉑金卡",
          "+30 kg",
          "+1 件"
        ]
      ],
      "pieceLabel": "依機票艙等",
      "pieceNote": "依機票艙等。經濟艙、明珠經濟艙每件 23 kg，商務艙、頭等艙每件 32 kg。",
      "note": "加贈件尺寸也依機票艙等。兩岸線按計件制查閱。",
      "sources": [
        [
          "南航明珠卡級禮遇",
          "https://skypearl.csair.com/en/about/member.html?jCountry=us"
        ],
        [
          "南航各艙等單件限重",
          "https://www.csair.com/tw/en/tourguide/luggage_service/checked_luggage/free_checked/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.csair.com/tw/tc/tourguide/luggage_service/accompanied_luggage/carry-on/"
      ],
      [
        "託運行李表",
        "https://csair.com/tw/tc/tourguide/luggage_service/carryon_luggage/free_luggage/"
      ]
    ],
    "venue": "南航自營或簽約貴賓室",
    "loungeRows": [
      [
        "南航明珠銀卡",
        "憑會籍入場",
        "限本人"
      ],
      [
        "南航明珠金卡",
        "憑會籍入場",
        "1 人"
      ],
      [
        "南航明珠鉑金卡",
        "憑會籍入場",
        "2 人"
      ]
    ],
    "loungeNote": "同行者須當日搭乘南航航班，並與會員一同入場。",
    "loungeSources": [
      [
        "會員貴賓室權益",
        "https://www.csair.com/newh5/en/membermanual/level/benefits/"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "HU": {
    "scope": "台灣往返中國大陸經濟艙（品牌票價）",
    "summary": [
      "台灣往返中國大陸 · 品牌票價",
      "1 件 10 kg",
      "另可帶座椅下小物",
      "0–2 件",
      "每件限 23 kg，特惠不含託運"
    ],
    "cabin": [
      [
        "經濟艙",
        "1 件 10 kg，三邊合計限 115 cm"
      ],
      [
        "隨身小物",
        "集中放在前方座椅下，參考尺寸 30 × 30 × 20 cm"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "特惠",
        "不含託運"
      ],
      [
        "基礎、標準",
        "1 × 23 kg"
      ],
      [
        "靈活",
        "2 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "金鵬俱樂部 · 海南航空自營航班",
      "columns": [
        "計重制",
        "計件制"
      ],
      "rows": [
        [
          "銀卡",
          "+20 kg",
          "+1 件"
        ],
        [
          "金卡",
          "+30 kg",
          "+1 件"
        ],
        [
          "白金卡",
          "+30 kg",
          "+1 件"
        ]
      ],
      "pieceLabel": "限重待確認",
      "pieceNote": "原票各艙等有不同限重。金鵬條款只列額外 1 件，請向海航確認加贈件可免費託運的重量。",
      "note": "限會員本人，須出示有效會員卡。班號與實際承運人皆須屬金鵬俱樂部成員。兩岸線按計件制查閱。",
      "sources": [
        [
          "金鵬俱樂部額外行李",
          "https://ffp.hnair.com/FFPClub/big5/jpjh/cjwt/index.html"
        ],
        [
          "海航國際線單件限制與金鵬禮遇",
          "https://www.hnair.com/lvxingxinxi/xlxx/mftyxl/ppyjxl/202306/t20230627_60657.html"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.hainanairlines.com/HUPortal/dyn/portal/DisplayPage?COUNTRY_SITE=TW&LANGUAGE=TW&PAGE=CABA&SITE=CBHZCBHZ"
      ],
      [
        "票價與託運",
        "https://www.hainanairlines.com/HUPortal/dyn/portal/DisplayPage?COUNTRY_SITE=TW&LANGUAGE=TW&PAGE=TYXL&SITE=CBHZCBHZ"
      ]
    ],
    "venue": "桃園機場第 2 航廈 · 海航合作貴賓室",
    "loungeRows": [
      [
        "依當班邀請",
        "環亞茶嶼軒（A 區）或山雲軒（A1 區）",
        "未列明"
      ]
    ],
    "loungeNote": "桃園站適用卡級及攜伴人數依海航當班邀請而定。",
    "loungeSources": [
      [
        "合作貴賓室",
        "https://www.hainanairlines.com/HUPortal/dyn/portal/DisplayPage?COUNTRY_SITE=TW&LANGUAGE=TW&PAGE=AIST&SITE=CBHZCBHZ"
      ]
    ],
    "loungeReviewed": "2026-12-20"
  },
  "AK": {
    "scope": "馬來西亞亞航 AK 國際線",
    "summary": [
      "馬來西亞亞航 AK 國際線",
      "合計 7 kg",
      "手提 1 件＋個人物品 1 件",
      "Low Fare 需另購",
      "Value Pack、Premium Flex 總重 20 kg"
    ],
    "cabin": [
      [
        "一般旅客",
        "手提 1 件＋個人物品 1 件，合計 7 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Low Fare",
        "需另購"
      ],
      [
        "Value Pack、Premium Flex",
        "總重 20 kg"
      ]
    ],
    "checked": "計重額度可分裝多件。",
    "memberBags": {
      "scope": "馬來西亞亞航 AK · AirAsia Rewards",
      "columns": [
        "計重制"
      ],
      "rows": [
        [
          "Red",
          "依票面"
        ],
        [
          "Gold",
          "依票面"
        ],
        [
          "Platinum",
          "依票面",
          "優先行李服務"
        ],
        [
          "Black",
          "依票面",
          "優先行李服務"
        ]
      ],
      "note": "會員權益表將優先託運與行李公斤數分開。預訂時請依票種及加購重量確認託運額度。",
      "sources": [
        [
          "會員權益表",
          "https://support.airasia.com/s/article/Rewards-Malaysia-airasia-Rewards-Membership?language=en_GB"
        ]
      ]
    },
    "bagSources": [
      [
        "票價權益",
        "https://www.airasia.com/aa/about-us/en/gb/fares.html"
      ],
      [
        "手提行李",
        "https://www.airasia.com/aa/inflight-comforts/en/gb/baggage.html"
      ],
      [
        "託運計重",
        "https://support.airasia.com/s/article/What-I-need-to-know-about-checked-baggage?download=0&language=en_GB&target=new_page"
      ]
    ],
    "venue": "馬來西亞亞航 · 延誤保障",
    "loungeRows": [
      [
        "Low Fare",
        "票價不含貴賓室",
        "不適用"
      ],
      [
        "Value Pack、Premium Flex",
        "須含 Tune Protect 延誤保障，原訂起飛至少 3 小時前為每位旅客登記",
        "一人一券，不可轉讓"
      ]
    ],
    "loungeNote": "延誤須達 2 小時且符合亞航的 24 小時通知條件，才能取得貴賓室通行證。 同行旅客即使在同一筆訂單，也須各自取得有效憑證。兒童依各館規定。",
    "loungeSources": [
      [
        "票價權益",
        "https://www.airasia.com/aa/about-us/en/gb/fares.html"
      ],
      [
        "保障適用範圍",
        "https://support.airasia.com/s/article/travel-inconvenience-cover-premium-flex-premium-flatbed-value-pack?language=en_GB"
      ],
      [
        "延誤貴賓室",
        "https://support.airasia.com/s/article/AirAsia-Travel-Insurance-Delay-Lounge-Pass?language=en_GB"
      ],
      [
        "同訂位旅客登記與使用規則",
        "https://s3.ap-southeast-1.amazonaws.com/tuneprotect.com/airasia/tpaa/DelayLoungePass-FAQ.pdf#page=5"
      ],
      [
        "Tune Protect 延誤保障條款",
        "https://s3.ap-southeast-1.amazonaws.com/tuneprotect.com/airasia/tpaa/TuneProtect_DLP_TnC.pdf#page=3"
      ]
    ],
    "loungeReviewed": "2026-12-19"
  },
  "5J": {
    "scope": "宿霧太平洋 5J 自營航班",
    "summary": [
      "5J 自營航班 · 2026/9/15 起出發",
      "合計 10 kg",
      "手提 1 件＋個人物品 1 件",
      "GO Basic 需另購",
      "GO Easy、GO Flexi 含 1 × 20 kg"
    ],
    "cabin": [
      [
        "5J 自營航班",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ],
      [
        "轉搭 Cebgo（DG）",
        "該航段合計 7 kg"
      ]
    ],
    "cabinNote": "適用於 2026 年 9 月 15 日起出發的航班。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "GO Basic",
        "需另購"
      ],
      [
        "GO Easy、GO Flexi",
        "1 × 20 kg"
      ]
    ],
    "checked": "加購重量不會增加件數。",
    "memberBags": {
      "scope": "宿霧太平洋 5J 自營航班",
      "columns": [],
      "rows": [],
      "note": "Go Rewards 帳戶的積點規則與託運件數分開。請依 GO 票種及加購項目確認。",
      "sources": [
        [
          "手提新制",
          "https://help.cebupacificair.com/article/hand-carry-baggage-guidelines-272309"
        ],
        [
          "會員計畫",
          "https://helpcenter.gorewards.com.ph/hc/en-us/articles/63665249340313-Earning-of-Go-Rewards-Points-from-Cebu-Pacific-FAQs"
        ]
      ]
    },
    "bagSources": [
      [
        "手提新制",
        "https://help.cebupacificair.com/article/hand-carry-baggage-guidelines-272309"
      ],
      [
        "託運行李",
        "https://help.cebupacificair.com/article/ceb-baggage-guidelines-and-upgrade-options-118500"
      ]
    ],
    "venue": "桃園機場第 1 航廈 · 環亞貴賓室",
    "loungeRows": [
      [
        "付費入場",
        "桃園第一航廈出境區 4 樓 D 區，須出示有效登機證",
        "按人購買，未滿 2 歲免費"
      ]
    ],
    "loungeSources": [
      [
        "桃園航廈",
        "https://help.cebupacificair.com/article/cebu-pacific-destinations-airports-and-terminal-numbers-120302"
      ],
      [
        "桃園付費貴賓室",
        "https://www.plazapremiumlounge.com/en-uk/find/china-regions/taiwan/taipei/taiwan-taoyuan-international-airport/international-departures-terminal-one-zone-d"
      ]
    ],
    "loungeReviewed": "2026-12-20",
    "loungeNote": "由環亞貴賓室另售，機票未含入場服務。"
  },
  "7C": {
    "scope": "台灣往返韓國國際線",
    "summary": [
      "台灣往返韓國國際線",
      "合計 10 kg",
      "手提與個人物品各 1 件，含免稅品",
      "BASIC 不含託運",
      "STANDARD 總重 15 kg"
    ],
    "cabin": [
      [
        "一般旅客",
        "手提 1 件＋個人物品 1 件，合計 10 kg"
      ]
    ],
    "cabinNote": "免稅品也計入合計重量。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "BASIC",
        "不含託運"
      ],
      [
        "STANDARD",
        "總重 15 kg"
      ],
      [
        "BIZ LITE",
        "總重 30 kg"
      ]
    ],
    "checked": "關島與塞班島航線另採計件制。",
    "memberBags": {
      "scope": "濟州航空 · 關島、塞班航線除外",
      "columns": [
        "計重制"
      ],
      "rows": [
        [
          "Silver+",
          "依票面"
        ],
        [
          "Gold",
          "+10 kg"
        ],
        [
          "VIP",
          "+20 kg"
        ]
      ],
      "note": "須在機場報到櫃檯辦理，不得與運動或高爾夫會員的專用器材額度合併使用。",
      "sources": [
        [
          "濟州航空會員託運",
          "https://www.jejuair.net/zh-tw/memberBenefit/refreshPoint/main.do"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.jejuair.net/zh-tw/linkService/boardingProcessGuide/cabinBaggage.do"
      ],
      [
        "國際線票價",
        "https://www.jejuair.net/zh-tw/prepare/fare/internationalBenefit.do"
      ],
      [
        "託運行李",
        "https://www.jejuair.net/zh-tw/linkService/boardingProcessGuide/trustBaggage.do"
      ]
    ],
    "venue": "濟州航空 · 票價與合作使用券",
    "loungeRows": [
      [
        "BIZ LITE",
        "票價列有優先報到及登機，未列貴賓室",
        "不適用"
      ],
      [
        "THE LOUNGE 合作使用券",
        "仁川、金浦、金海等指定貴賓室，韓文官網公告期限至 2026 年 12 月 31 日",
        "未列明"
      ]
    ],
    "loungeSources": [
      [
        "國際線票價",
        "https://www.jejuair.net/zh-tw/prepare/fare/internationalBenefit.do"
      ],
      [
        "貴賓室合作方案",
        "https://www.jejuair.net/ko/premium/jjmembers/jjmembersPartners.do?dataIndex=1"
      ]
    ],
    "loungeOfferUntil": "2026-12-31",
    "loungeReviewed": "2026-12-19"
  },
  "VJ": {
    "scope": "台灣往返越南直飛航班",
    "summary": [
      "台灣往返越南直飛航班",
      "合計 7 kg",
      "Eco、Deluxe 手提與個人物品各 1 件",
      "Eco 需另購",
      "Deluxe 總重 20 kg"
    ],
    "cabin": [
      [
        "Eco、Deluxe",
        "手提 1 件＋個人物品 1 件，合計 7 kg"
      ],
      [
        "SkyBoss",
        "合計 10 kg"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Eco",
        "需另購"
      ],
      [
        "Deluxe",
        "總重 20 kg"
      ],
      [
        "SkyBoss",
        "總重 30 kg"
      ],
      [
        "Business",
        "總重 40 kg"
      ]
    ],
    "memberBags": {
      "scope": "越捷自營航班 · SkyJoy 會員優先行李服務",
      "columns": [
        "計重制"
      ],
      "rows": [
        [
          "Silver",
          "依票面"
        ],
        [
          "Gold",
          "依票面",
          "託運行李優先處理"
        ],
        [
          "Diamond",
          "依票面",
          "託運行李優先處理"
        ]
      ],
      "note": "官方列出優先行李標籤，未列固定加贈公斤數。使用優先服務須完成 SkyJoy 身分驗證並於出發前填入會員號碼。",
      "sources": [
        [
          "SkyJoy 行李優先服務",
          "https://skyjoy.vietjetair.com/en/guide-to-airport-piority-perks-for-skyjoy-members/"
        ]
      ]
    },
    "bagSources": [
      [
        "票種與託運",
        "https://www.vietjetair.com/zh-tw/pages/%E8%A6%8F%E5%AE%9A%E8%88%87%E6%94%BF%E7%AD%96-1791345404682/%E6%A9%9F%E7%A5%A8%E6%A2%9D%E4%BB%B6-1607054422509"
      ],
      [
        "手提行李",
        "https://www.vietjetair.com/zh-TW/pages/%E8%A6%8F%E5%AE%9A%E8%88%87%E6%94%BF%E7%AD%96-1791345404682/%E8%A1%8C%E6%9D%8E%E8%A6%8F%E5%AE%9A-1607068164219"
      ],
      [
        "SkyBoss 權益",
        "https://www.vietjetair.com/zh-TW/faq/skyboss-1619722174599"
      ]
    ],
    "venue": "越捷航空 · 指定貴賓室",
    "loungeRows": [
      [
        "SkyJoy Diamond",
        "限越南國內航班，且出發機場提供越捷貴賓室服務",
        "未列明"
      ],
      [
        "SkyBoss",
        "可在提供服務的機場使用指定貴賓室",
        "未列明"
      ],
      [
        "台中 RMQ、台南 TNN",
        "受設施限制，暫不提供貴賓室服務",
        "不適用"
      ],
      [
        "Business、指定期間購買的 SkyBoss",
        "僅限胡志明市往返河內的合格優惠票，須於指定管道完成訂票及付款，Duty 票除外",
        "1 人，同日同班機"
      ]
    ],
    "loungeSources": [
      [
        "SkyBoss 權益",
        "https://www.vietjetair.com/zh-TW/faq/skyboss-1619722174599"
      ],
      [
        "台南機場公告",
        "https://www.vietjetair.com/en/news/travel-advisory-1703142776627/notice-on-lounge-access-benefits-at-tainan-international-airport-tnn-taiwan-1788921084419"
      ],
      [
        "SkyJoy 卡級與貴賓室",
        "https://skyjoy.vietjetair.com/en/vietjet-ffp/"
      ],
      [
        "越捷各站名單",
        "https://newweb.vietjetair.com/zh-tw/pages/%E5%B0%8A%E4%BA%AB%E6%9C%8D%E5%8B%99-1774498268949/%E8%B1%AA%E8%8F%AF%E5%80%99%E6%A9%9F%E5%AE%A4-1703678994780"
      ],
      [
        "胡志明市與河內航線攜伴優惠",
        "https://www.vietjetair.com/en/pages/hot-deals-1697696866958/skyboss-business---wings-for-leaders-1767085477750"
      ]
    ],
    "loungeNote": "上述攜伴優惠限提供服務的機場。Business 自 2026 年 1 月 1 日起至另行通知，SkyBoss 只計 2026 年 1 月至 6 月完成訂購及付款的票。",
    "loungeReviewed": "2026-12-20"
  },
  "FR": {
    "scope": "歐洲航線",
    "summary": [
      "歐洲航線",
      "小包 1 件",
      "Regular 另含 1 件 10 kg",
      "Basic、Regular 需另購",
      "Plus 含 1 × 20 kg"
    ],
    "cabin": [
      [
        "Basic、Plus",
        "僅座椅下小包 1 件"
      ],
      [
        "Regular 或加購 Priority & 2 Cabin Bags",
        "小包 1 件，另含登機行李 1 件 10 kg"
      ]
    ],
    "cabinNote": "座椅下小包限 40 × 30 × 20 cm，登機行李限 55 × 40 × 20 cm。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic、Regular",
        "需另購"
      ],
      [
        "Plus",
        "1 × 20 kg"
      ]
    ],
    "checked": "另購的 10 kg 託運行李須在安檢前交運。",
    "memberBags": {
      "scope": "歐洲航線",
      "columns": [],
      "rows": [],
      "note": "Prime 已停止接受新申請。請依票價方案及訂位中的加購項目核對行李。",
      "sources": [
        [
          "票種權益",
          "https://help.ryanair.com/hc/en-us/articles/12888555638161-What-are-Ryanair-s-fare-bundle-options"
        ],
        [
          "會員計畫",
          "https://corporate.ryanair.com/news/ryanair-closes-prime-membership-trial-from-28-nov/"
        ]
      ]
    },
    "bagSources": [
      [
        "票種權益",
        "https://help.ryanair.com/hc/en-us/articles/12888555638161-What-are-Ryanair-s-fare-bundle-options"
      ],
      [
        "行李規則",
        "https://help.ryanair.com/hc/en-gb/articles/12888036565521-Ryanair-s-Bag-Policy"
      ]
    ],
    "venue": "瑞安航空 · 票價與機場服務",
    "loungeRows": [
      [
        "Flexi Plus",
        "指定機場有快速安檢，票價權益未列貴賓室",
        "不適用"
      ],
      [
        "都柏林出發",
        "安檢後可另購 The Martello Lounge 或 The Phoenix Lounge 入場服務",
        "成人逐人付費"
      ]
    ],
    "loungeSources": [
      [
        "票種權益",
        "https://help.ryanair.com/hc/en-us/articles/12888555638161-What-are-Ryanair-s-fare-bundle-options"
      ],
      [
        "都柏林付費貴賓室",
        "https://www.dublinairport.com/enhance-your-journey/lounges/faqs"
      ],
      [
        "都柏林 The Martello Lounge",
        "https://www.dublinairport.com/enhance-your-journey/lounges/the-martello-lounge"
      ],
      [
        "都柏林 The Phoenix Lounge",
        "https://www.dublinairport.com/enhance-your-journey/lounges/the-phoenix-lounge"
      ]
    ],
    "loungeReviewed": "2026-12-19"
  },
  "U2": {
    "scope": "歐洲航線",
    "summary": [
      "歐洲航線",
      "小包 1 件 15 kg",
      "Inclusive Plus 另含大包 1 件 15 kg",
      "Standard 需另購",
      "Inclusive Plus 含 1 × 23 kg"
    ],
    "cabin": [
      [
        "Standard",
        "座椅下小包 1 件 15 kg"
      ],
      [
        "Inclusive Plus",
        "大、小包各 1 件，每件限 15 kg"
      ]
    ],
    "cabinNote": "小包限 45 × 36 × 20 cm，大包限 56 × 45 × 25 cm。若機上空間不足，大包改為託運。",
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Standard",
        "需另購"
      ],
      [
        "Inclusive Plus",
        "1 × 23 kg"
      ]
    ],
    "memberBags": {
      "scope": "easyJet Plus · 會員手提行李",
      "columns": [
        "手提總件數"
      ],
      "rows": [
        [
          "easyJet Plus",
          "小包 1 件＋大包 1 件"
        ]
      ],
      "note": "每件限 15 kg，建議先在訂位中加入大包。託運行李另依票種或加購內容認定。",
      "sources": [
        [
          "Plus 手提額度",
          "https://www.easyjet.com/en/policy/cabin-bags-faqs"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://www.easyjet.com/en/help/baggage/cabin-bags"
      ],
      [
        "票價與貴賓室",
        "https://www.easyjet.com/en/help/booking-and-check-in/our-routes-fares-and-products"
      ]
    ],
    "venue": "易捷航空 · 指定出發機場",
    "loungeRows": [
      [
        "Inclusive Plus",
        "英國指定機場起飛前最多 3 小時，米蘭與法國指定機場登機前最多 2 小時。",
        "依當站確認"
      ]
    ],
    "loungeNote": "適用地點包括倫敦蓋威克機場北航廈的 My Lounge。",
    "loungeSources": [
      [
        "票價與貴賓室",
        "https://www.easyjet.com/en/help/booking-and-check-in/our-routes-fares-and-products"
      ]
    ]
  },
  "WN": {
    "scope": "美國本土航線",
    "summary": [
      "美國本土航線",
      "手提 1 件",
      "另可帶 1 件個人物品",
      "一般票價需另購",
      "Choice Extra 含 2 × 50 磅"
    ],
    "cabin": [
      [
        "登機行李",
        "1 件，含輪子與拉桿限 24 × 16 × 10 英吋"
      ],
      [
        "座椅下個人物品",
        "1 件"
      ]
    ],
    "table": [
      [
        "艙等與票種",
        "免費託運"
      ],
      [
        "Basic、Choice、Choice Preferred",
        "需另購"
      ],
      [
        "Choice Extra",
        "2 × 50 磅（每件約 22.7 kg）"
      ]
    ],
    "memberBags": {
      "scope": "西南航空自營 · 美國本土航線",
      "columns": [
        "計件制"
      ],
      "rows": [
        [
          "A-List",
          "共 1 件",
          "至 2026/12/31"
        ],
        [
          "A-List Preferred",
          "共 2 件",
          "至 2026/12/31"
        ],
        [
          "Silver",
          "共 1 件",
          "2027/1/1 起"
        ],
        [
          "Gold",
          "共 2 件",
          "2027/1/1 起"
        ],
        [
          "Platinum",
          "共 3 件",
          "2027/1/1 起"
        ]
      ],
      "pieceNote": "每件限 50 磅（約 23 kg）。",
      "note": "透過合作航空公司訂位不適用。2027 年改採新卡級，Platinum 可免費託運前 3 件。",
      "sources": [
        [
          "新舊卡級行李對照",
          "https://www.southwest.com/rapid-rewards/guides/status-tiers-explained/"
        ],
        [
          "2027 會員變更",
          "https://www.southwest.com/rapid-rewards/2027/whats-changing/"
        ]
      ]
    },
    "bagSources": [
      [
        "手提行李",
        "https://support.southwest.com/helpcenter/article/carryon-baggage-policy"
      ],
      [
        "託運規格",
        "https://support.southwest.com/helpcenter/article/checked-baggage-policy"
      ],
      [
        "票價與會員託運",
        "https://www.southwest.com/html/customer-service/travel-fees.html"
      ]
    ],
    "venue": "西南航空 · 自營貴賓室",
    "loungeRows": [
      [
        "尚未開放",
        "首批預計於 2027 年末開始接待旅客",
        "不適用"
      ]
    ],
    "loungeNote": "首批據點包括奧斯汀、巴爾的摩、檀香山及納許維爾。",
    "loungeSources": [
      [
        "貴賓室計畫",
        "https://newsroom.southwest.com/news-and-stories/news-release/southwest-airlines-first-ever-lounges-to-debut-in-austin-baltimore-honolulu-and-MCITWQHOTTAVHDDKZ2TMPZFYBAGE"
      ]
    ]
  }
};
