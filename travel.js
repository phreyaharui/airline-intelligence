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
        "星盟頭等艙",
        "The Infinity；2027/1/1 起陪同者須搭同班機",
        "1 人（依星盟規則）"
      ],
      [
        "星盟商務艙",
        "The Infinity",
        "本人（依艙等）"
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
    "loungeNote": "長榮或立榮自營國際線且預訂其班號，或長榮執飛且預訂星盟／優連夥伴聯營班號，適用上述會員待遇。長榮執飛但預訂其他非上述夥伴聯營班號時，銀卡不享會籍入場，金卡、鑽石卡均限攜 1 位同班旅客（含孩童）。已具資格的銀卡以上會員搭長榮航班可視空位扣 5,000 哩另邀 1 位同班旅客使用自營館；桃園 04:30–09:30 暫停扣哩攜伴，免費名額依原卡級。",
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
        "ANA SUITE LOUNGE，同行者須搭乘 ANA 集團或星盟成員自營航班；2027/1/1 起限同班機",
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
        "合資格星盟付費貴賓室會員",
        "羽田 ANA LOUNGE，依付費會員計畫及指定館資格",
        "1 人"
      ],
      [
        "ANA Million Miler 貴賓室入場卡",
        "搭乘 ANA 自營航班，依指定館資格",
        "1 人，同班機"
      ],
      [
        "經濟艙預購付費入場",
        "NH 班號及 ANA 執飛（非共掛、非酬賓票），205 票號（墨西哥除外）；Y/B/M/U/H/Q/V/W/S 艙，起飛前 24 小時預購。成田、羽田 JPY 8,800；檀香山 USD 80",
        "逐人付費，隨行嬰兒免費"
      ],
      [
        "經濟艙機場付費入場",
        "成田、羽田櫃檯至登機前，NH 班號及 ANA 執飛；Y/B/M/U/H/Q/V/W/S/L/K/X 艙，JPY 13,200，不限制票號；檀香山不提供現場購買",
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
        "2027/1/1 頭等艙攜伴規則 · ANA",
        "https://www.ana.co.jp/ja/tw/travel-information/lounges/san-francisco/"
      ],
      [
        "尊榮會員各館資格",
        "https://cad.www.ana.co.jp/en/jp/amc/premium/service/priority-flight/detail/"
      ],
      [
        "付費入場與兒童收費",
        "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/optional_svc/"
      ],
      [
        "舊金山 United Polaris 入場限制",
        "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/sfo/"
      ],
      [
        "芝加哥 United Polaris 入場限制",
        "https://cad.www.ana.co.jp/en/eur/travel-information/lounges/chicago/"
      ],
      [
        "全日空成田入場資格",
        "https://www.ana.co.jp/en/jp/guide/lounge/international/nrt/"
      ]
    ],
    "loungeNote": "以 ANA 集團或星盟成員自營航班為例。白金、鑽石會員可依規定用哩程或升等點數兌換第 2 至 4 位同行者的入場資格。經濟艙付費入場兒童同成人價，ANA SUITE LOUNGE 不適用。ANA Business Basic 或 United Base 票種不得進入舊金山／芝加哥 United Polaris Lounge，其他館依機場及資格確認；不得將此限制套用至 ANA 自營館。 成田抵達館與國際出發館不同；T1南翼1樓安檢外，僅當日ANA集團實際承運及合格艙等/會籍，按成田館別日期及資格。",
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
      ],
      [
        "Solitaire PPS 搭酷航",
        "樟宜 T2 SilverKris 頭等艙區（依營業時間）",
        "1 人，同班機"
      ],
      [
        "PPS、KrisFlyer 金卡、星盟金卡或 Scoot Plus 搭酷航",
        "不能只憑該會籍或 Scoot Plus 進入上述貴賓室",
        "不適用"
      ],
      [
        "新航頭等艙／套房或 Solitaire PPS 抵達樟宜",
        "新航實際執飛抵達；頭等艙／套房可用 The Private Room 或 SilverKris 頭等艙區；Solitaire PPS 可用 SilverKris 頭等艙區",
        "抵達禮遇限本人"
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
      ],
      [
        "PPS 各航司禮遇",
        "https://www.singaporeair.com/en_UK/us/ppsclub-krisflyer/ppsclub/ppsclub-privileges/ppsclub-privileges-airlines/"
      ]
    ],
    "loungeNote": "以樟宜為例：星盟其他航司執飛航班，PPS／Solitaire PPS 金卡禮遇按實際艙等：經濟或優選經濟使用 KrisFlyer Gold，商務使用 SilverKris 商務區；星盟頭等可使用 SilverKris 頭等區。會員攜伴須同班，The Private Room 不接受同行賓客；新航商務艙僅憑機票限本人。酷航執飛的新航共掛航班僅 Solitaire PPS 享該特例。T2 館整修期間請依現場營運安排。",
    "loungeReviewed": "2026-12-31"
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
        "搭乘星盟航班，使用具星盟金卡標誌館",
        "1 人，同班機"
      ],
      [
        "皇家風蘭金卡",
        "搭乘泰航實際執飛，使用適用 Royal Silk Lounge",
        "1 人，同一泰航航班"
      ],
      [
        "皇家風蘭白金卡",
        "搭乘泰航實際執飛國際線，不限艙等，使用曼谷 Royal First Lounge 或其他泰航頭等館（如有）",
        "1 人，同一泰航航班"
      ],
      [
        "皇家商務艙",
        "憑商務艙機票入場",
        "限本人"
      ],
      [
        "皇家頭等艙",
        "曼谷 Royal First Lounge；2027/1/1 起星盟頭等艙同行須同班機",
        "1 人，星盟頭等艙 2027/1/1 起須同班機"
      ],
      [
        "United Club／Maple Leaf Club Worldwide 付費會籍",
        "搭當日星盟航班，指定泰航 Royal Silk／Royal Orchid 館",
        "依合資格付費會籍可帶 1 人"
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
      ],
      [
        "皇家風蘭卡籍權益",
        "https://www.thaiairways.com/en-th/content/status-and-benefits/"
      ],
      [
        "泰航各站與星盟付費會籍",
        "https://www.thaiairways.com/en-gb/content/ground-services/lounges/"
      ]
    ],
    "loungeReviewed": "2026-12-31",
    "loungeNote": "泰航及星盟會員依實際航班與指定館別入場。若為星盟 Connecting Partner 航班，須與星盟成員接續航班的合資格行程。當日或翌日 05:00 前依營業時間（並須符合航班資格）。 聯盟資格與泰航自家卡籍及付費會籍分開；國內館別亦須符合該站規則。"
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
        "Polaris 合格非 Base 票價",
        "聯航北極星貴賓室；長程國際線合資格行程，以及 2026 年起分階段推出的指定美國跨洲／夏威夷 Polaris 標準或彈性票。出發、轉機及抵達站仍須有管制區通行資格",
        "限本人"
      ],
      [
        "Polaris Base",
        "United Club。基礎票價不含北極星貴賓室",
        "限本人"
      ],
      [
        "指定夥伴長程頭等艙",
        "依出發站公布的合作航司與長程國際航班資格使用 Polaris",
        "1 人，同班機"
      ],
      [
        "指定夥伴長程商務艙",
        "全日空 Business Basic、漢莎 Business Light 等不符合；須核對實際出發站與票價類別，不可只憑商務艙",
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
      ],
      [
        "全日空 · 舊金山館別與票種限制",
        "https://www.ana.co.jp/ja/tw/travel-information/lounges/san-francisco/"
      ],
      [
        "漢莎 · 貴賓室入場規則",
        "https://www.lufthansa.com/hk/en/admission-rules"
      ]
    ],
    "loungeNote": "星盟金卡、United Club 會籍或單次券都不能單獨進入 Polaris。自 2026 年 4 月 14 日起，單憑長榮或新航商務艙也不含 Polaris。轉機或抵達時仍須能進入所在管制區。",
    "loungeReviewed": "2026-12-31"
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
    "loungeNote": "華夏會籍自家待遇限華航或華信自營國際航班，與他航共用班號不適用；天合聯盟另依聯盟規則。扣哩適用桃園、高雄、曼谷、東京成田及舊金山自營館。會員與受邀人皆須搭乘當日華航或華信自營國際線出境。當天到館申請，視容量受理。未滿 2 歲同行嬰兒免扣哩，滿 2 歲比照成人。",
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
      ],
      [
        "金卡自營國際線及共用班號",
        "https://www.china-airlines.com/tw/zh/member/planning/introduction/membership-benefits/gold.html"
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
        "Flying Blue 金卡",
        "法航／荷航及天合合資格航班，指定館",
        "1 人，成人或兒童"
      ],
      [
        "Flying Blue 白金卡",
        "法航／荷航指定館",
        "1 人及未滿18歲同行子女不限人數"
      ],
      [
        "Flying Blue Ultimate",
        "法航／荷航自營館，依資格",
        "最多 8 位同行"
      ],
      [
        "天合聯盟 Elite Plus",
        "符合聯盟及指定館條件，出發前 3 小時或轉機期間",
        "1 位同班旅客"
      ],
      [
        "La Première",
        "指定頭等艙禮遇",
        "1 人及未滿12歲同行兒童不限人數"
      ],
      [
        "商務艙 Standard、Flex",
        "票價含本人入場",
        "限本人"
      ],
      [
        "商務 Light、Premium、經濟、銀卡／Explorer",
        "依館別容量及付費 Lounge Option，銀卡指定提前購買享25%折扣",
        "另購"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室",
        "https://wwws.airfrance.us/information/prepare/salons"
      ],
      [
        "法航 · 貴賓室完整入場條件",
        "https://armenia.airfrance.com/information/prepare/salons"
      ],
      [
        "法航 · 付費服務條款",
        "https://armenia.airfrance.com/information/legal/edito-option-salon"
      ],
      [
        "Flying Blue · 各卡級對照",
        "https://www.flyingblue.com/en/programme/more-info/tier-benefits"
      ]
    ],
    "loungeNote": "限出發航廈的館別，受邀同行者須一同至接待櫃檯並搭法航、荷航或天合合資格航班。天合菁英加級同行必須同班，Ultimate 的八人權益不是所有天合聯盟館。無成人陪伴未成年人不可入場。付費選項一般可於起飛前3小時使用。",
    "loungeReviewed": "2026-12-31"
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
        "起飛前3小時內；轉機期間可入場（不限制3小時）",
        "同班1人"
      ],
      [
        "商務艙 Standard／Flex",
        "憑合資格艙等及票種；Light 不自動含入場",
        "本人"
      ],
      [
        "付費入場",
        "依容量開放；起飛前3小時；線上訂票／My Trip／報到購買",
        "按人，Silver 預購25%折扣"
      ]
    ],
    "loungeSources": [
      [
        "皇冠貴賓室",
        "https://www.klm.com/information/airport/crown-lounges"
      ],
      [
        "全球合作館",
        "https://www.klm.com/information/airport/worldwide-lounges"
      ],
      [
        "付費條款",
        "https://www.klm.com/information/legal/extra-options/paid-lounge-access?showredirectnotice=us"
      ],
      [
        "Flying Blue 會籍權益",
        "https://oman.klm.com/information/flying-blue/program/benefits"
      ]
    ],
    "loungeNote": "同日出發或轉機、KLM 實際執飛或天合聯盟國際航班；Flying Blue Gold、Platinum、Ultimate 與符合條件同行可早於3小時入場。Gold/Platinum 子女及合作航班另依 Flying Blue 條款。",
    "loungeReviewed": "2026-12-31"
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
      ],
      [
        "達美金／白金／鑽石搭 Delta First",
        "當日至墨西哥、加拿大、中美洲的合資格 Delta First 或合作方同等艙等",
        "1 人亦須同等艙等"
      ],
      [
        "Delta One／天合高階艙等",
        "當日國內 Delta One、當日國際 Delta One 或其國內轉機；其他天合國際頭等／商務全航段須確認在兩艙",
        "限本人"
      ],
      [
        "Delta Sky Club Executive／終身會籍",
        "Sky Club；合資格當日 Delta／夥伴（終身會員可搭任一航空）",
        "2 人或配偶／伴侶及未滿21歲子女；另加2位每人USD50或5,000哩"
      ],
      [
        "Delta Sky Club Individual",
        "Sky Club，當日 Delta 或合資格夥伴航班；僅 Medallion 可新購／續會",
        "最多2人或配偶／伴侶及未滿21歲子女，每人USD50或5,000哩"
      ],
      [
        "LATAM 合作禮遇",
        "LATAM 商務，或 LATAM Black Signature／Black／Platinum 任意艙等；當日 Delta／LATAM 國際或相應轉機",
        "商務票本人；符合會員1人"
      ],
      [
        "WestJet 合作禮遇",
        "WestJet 商務，當日 Delta／WestJet 國際或轉機；WestJet Gold／Platinum 限美加跨境 Delta／WestJet 實際執飛",
        "商務票本人；符合會員1人"
      ],
      [
        "Delta One Lounge（獨立於 Sky Club）",
        "當日 Delta One 出發／抵達且可進入管制區；或指定夥伴兩艙班出發／轉機；Delta 360 另含 Delta First（不含 First Basic）。2027/1/19 起 Basic Business 不適用",
        "未滿2歲免費；一般無同行，Delta 360 可付費攜家屬或2人，每人USD100或10,000哩，同日 Delta 實際執飛"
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
      ],
      [
        "達美 · Sky Club 館規",
        "https://www.delta.com/us/en/delta-sky-club/house-rules"
      ]
    ],
    "loungeNote": "Sky Club：一般起飛前3小時，轉機及延誤例外；Delta 360 與既有終身會籍不受3小時限制。美國與加勒比間不算此處合格國際旅行。達美金／白金／鑽石在合作方營運或天合聯盟品牌館可依聯盟規則使用任意艙等；日本發行 Delta SkyMiles Amex Gold 的達美金以上可用國際行程特例（非 Main Basic）。Main Basic／合作方同等經濟 Light 不可用 Sky Club；2027/1/19 起 Comfort Basic、First Basic、Premium Select Basic、Basic Business 另需有效入場憑證，如會籍或合格未過期單次券（不再販售），信用卡另依其條款。Delta One Lounge 不接受 Sky Club 會籍、信用卡或日票；2027/1/19 起 Basic Business 禁入，Delta 360 攜伴亦排除 Basic。",
    "loungeReviewed": "2026-12-31"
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
        "搭乘越航自營航班可本人免費入指定館",
        "限本人；可另扣哩邀請"
      ],
      [
        "Lotusmiles 白金卡",
        "搭乘越航自營航班，受邀者須搭越航或天合聯盟航班",
        "1 人"
      ],
      [
        "商務艙或付費升等商務艙",
        "搭乘越航自營航班，可本人免費入指定館",
        "未列免費攜伴"
      ],
      [
        "天合聯盟 Elite Plus",
        "合資格天合國際線；越南境內國內館需符合越南轉機條件：24 小時內銜接兩天合執飛航班",
        "1 人，轉機國內館同行須搭越航；聯盟同行規則須同班"
      ],
      [
        "付費電子券",
        "指定商務艙貴賓室，可購券贈他人，有效期發出後 6 個月",
        "按券資格"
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
    "loungeNote": "扣哩攜伴與免費名額分開計算。越南境內館受讓人名單內每人國內線 2,500 哩、國際線 4,500 哩，名單外加收 20%。入場出示旅行證件、登機證及實體或 App 會員卡。貴賓室服務不等於 SkyPriority 或接駁車。",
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
    "venue": "國泰自營頭等艙及商務艙貴賓室",
    "loungeRows": [
      [
        "國泰銀卡",
        "商務艙貴賓室，2026 年國泰銷售且執飛；2027/1/1 起條款改為國泰銷售或執飛航班",
        "限本人"
      ],
      [
        "國泰金卡",
        "商務艙貴賓室，國泰或寰宇一家合資格航班",
        "1 人"
      ],
      [
        "國泰鑽石卡",
        "頭等艙／商務艙貴賓室，國泰或寰宇一家合資格航班",
        "國泰自營館 2 人；其他聯盟館依聯盟規則"
      ],
      [
        "國泰 Diamond Exec（2027/1/1 起）",
        "頭等艙／商務艙貴賓室；國泰及寰宇一家合資格航班",
        "國泰航班 2 人；寰宇一家航班請按館別確認，官方 FAQ 列 1 人"
      ]
    ],
    "loungeNote": "2027/1/1 起國泰自營館條款第 13 條：金卡、鑽石與 Diamond Exec 適用國泰銷售或執飛、或寰宇一家銷售且執飛之航班。第 13.3 條列國泰自營館鑽石與 Diamond Exec 兩名同行；其他聯盟館通常一名。同行者須同一訂位或同日相同航線的合資格航班且同時入場；符合資格且超過 18 歲會員攜帶未滿 2 歲孩童不計名額。國泰銷售且紐航執飛香港往返奧克蘭，銀卡本人、金卡一名、鑽石及 Diamond Exec 兩名可入紐航商務館；後三者符合條件亦可使用基督城或威靈頓經奧克蘭國內館。2027 起綠卡 200 分及金／鑽中途貴賓室券取消；銀卡 450 分仍有兩張，與國泰會員同飛；2026 已發券保留自發出起 12 個月。",
    "loungeSources": [
      [
        "會員與攜伴條款",
        "https://www.cathaypacific.com/content/dam/cx/membership/tncs/cathay-membership-programme-tncs-20260817_en.pdf#page=9"
      ],
      [
        "2027 會員使用條款第13、23條",
        "https://www.cathaypacific.com/content/dam/focal-point/cx/membership/programme-update/Cathay-membership-programme-conditions-of-use-2027-enWW.pdf"
      ],
      [
        "Diamond Exec 官方問答",
        "https://www.cathaypacific.com/cx/en_TW/faqs/cathay-membership-programme/programme-updates-in-2027/diamond-exec/what-are-the-benefits-of-diamond-exec-status.html"
      ],
      [
        "2027 年度變更",
        "https://www.cathaypacific.com/cx/en_TW/membership/programme-update/terms-and-conditions-key-changes-2027.html"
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
        "現行無國際館入場；國內 Sakura 活動券2026年度6次至2027/3/31，2027年度3次",
        "現行國內券本人"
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
      ],
      [
        "會員陪同及兒童",
        "https://www.jal.co.jp/jp/en/jalmile/jgc/lounge.html"
      ],
      [
        "國際與日本國內線轉機",
        "https://www.jal.co.jp/jp/en/inter/service/lounge/topics/transit/index.html"
      ],
      [
        "國際線各艙等（英文）",
        "https://www.jal.co.jp/jp/en/inter/service/lounge/member/class.html"
      ],
      [
        "2027 e券及同行哩程改制公告",
        "https://www.jal.co.jp/jp/ja/info/2026/jmb/lounge_coupon/"
      ]
    ],
    "loungeNote": "以上以日航自營航班為例。符合資格的會員可另用貴賓室使用券邀請第 2、3 位同行者進入 Sakura Lounge，頭等艙貴賓室不適用此券。國際線未滿 2 歲不計同行名額，國內線未滿 3 歲不計。其他航司執飛共掛班依實際執飛航司政策；經濟艙共掛不適用。日航國際線頭等／商務與日本國內線當日轉機（含符合條件次日 06:00 前）可用兩段出發館；豪經／Flex Y 僅國際線出發館。轉接寰宇一家國際頭等／商務，限同機場轉機可用日本國內線館。羽田 TIAT 淋浴室屬日航特定抵達禮遇，不屬聯盟權益。 官方公告預計2027/6起，電子券採每人1張（最多4張）並可用國內、國際 Sakura，海外合作館及頭等／Diamond Premier 不適用；不同券及會籍／艙等權益不得併用。第二、三位同行者哩程券國內2,000不變、國際由2,000調為3,000；JMB Crystal 國內1,000不變。JMB elite／CLUB EST／Crystal／LEXUS／Luxury Card 年度券數另按公告生效日。確切日期待公布。",
    "loungeReviewed": "2026-12-31"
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
        "英航銀卡／寰宇一家藍寶石",
        "英航／聯盟合資格定期航班，商務艙館",
        "1 人，須英航／聯盟合資格航班"
      ],
      [
        "英航金卡／寰宇一家綠寶石",
        "英航／聯盟合資格定期航班，頭等或商務艙館",
        "1 人，須英航／聯盟合資格航班"
      ],
      [
        "英航 Club Europe／Club World／First",
        "定期航班指定館；頭等艙可用指定頭等館及 Concorde Room",
        "依頭等／聯盟資格"
      ],
      [
        "Concorde Room（LHR T5）",
        "英航 First；英航金卡達 70,000 Tier Points 且英航指定消費取得至少 56,000；往後每年 45,000／36,000 門檻可於符合英航或聯盟航班時續享",
        "符合條件會員 1 人"
      ],
      [
        "Chelsea Lounge（JFK T8）",
        "金／銀卡搭 First；或上列額外金卡門檻並搭英航長程或美航長程、橫跨美國及國際短程，其他聯盟航司不適用",
        "符合條件會員 1 人"
      ],
      [
        "英航金卡共掛特例",
        "ba.com 訂 Aer Lingus／Vueling 等合資格共掛航班可用英航頭等／商務館",
        "限本人"
      ],
      [
        "合作會籍",
        "AerClub Platinum／Concierge 搭英航執飛跨大西洋；南航明珠鉑金／金卡搭英航服務並出示 APP 電子卡，指定商務館",
        "1 人"
      ],
      [
        "抵達貴賓室",
        "英航金卡搭 First、Club World、World Traveller Plus 或 World Traveller；銀卡搭 First、Club World",
        "限本人"
      ]
    ],
    "loungeNote": "各館容量以現場為準；頭等館餐飲服務可能另限頭等艙旅客。英航於 2027/1/4 起將皇家約旦航空 Gold Sparrow 認定為寰宇一家紅寶石而非藍寶石，不再僅憑該會籍進館。",
    "loungeSources": [
      [
        "貴賓室",
        "https://www.britishairways.com/content/the-british-airways-club/about-the-club/tiers-and-benefits/lounge-access"
      ],
      [
        "英航 · 頭等貴賓室",
        "https://www.britishairways.com/content/information/lounges/first"
      ],
      [
        "英航 · 寰宇一家禮遇",
        "https://www.britishairways.com/content/information/partners-and-alliances/oneworld/frequent-flyer-benefits"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "杜哈銀卡館及指定外站館；杜哈同行券每年 2 張",
        "限本人"
      ],
      [
        "Privilege Club 金卡",
        "杜哈金卡館及指定外站館；杜哈同行券每年 4 張",
        "1 人"
      ],
      [
        "Privilege Club 白金卡",
        "杜哈白金卡館及指定外站館；合資格商務艙可用 Al Safwa，含白金的 Business Lite 例外；另有杜哈同行券每年 5 張",
        "2 人；Al Safwa 攜伴亦須持 QR 合格商務艙票"
      ],
      [
        "First Elite",
        "杜哈 Al Safwa、Al Mourjan 與指定抵達館",
        "依艙等及會籍"
      ],
      [
        "Business Classic／Comfort／Elite",
        "Al Mourjan South 或 The Garden 及指定抵達館；Al Safwa 可另購，白金例外",
        "限本人"
      ],
      [
        "Business Lite",
        "不含一般商務艙館；合格會籍可用指定會員館，白金另享 Al Safwa 例外",
        "依會籍"
      ],
      [
        "寰宇一家綠寶石／藍寶石",
        "杜哈指定 Platinum／Gold 會員館，不等於 Al Safwa 或 Al Mourjan",
        "1 人"
      ],
      [
        "指定付費館",
        "依票種購買指定館，杜哈單次最長 6 小時；並非所有票種皆可購買所有館",
        "按每人付費"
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
      ],
      [
        "卡達 · 會員分級與攜伴",
        "https://www.qatarairways.com/en-mt/Privilege-Club/member_benefits.html"
      ],
      [
        "卡達 · 各票價／會籍館別及付費表",
        "https://www.qatarairways.com/tradeportal/en-th/ancillaryservices/Lounge-Services.html"
      ],
      [
        "卡達 · Al Mourjan",
        "https://www.qatarairways.com/en/lounges/al-mourjan.html"
      ],
      [
        "卡達 · The Garden",
        "https://www.qatarairways.com/en-ae/lounges/al-mourjan-garden.html"
      ]
    ],
    "loungeNote": "卡達會員攜伴或杜哈同行券須搭乘 QR 銷售且實際執飛的航班，雙方起飛時間相差不逾 3 小時，兌換時會員在場。QR 高端館（倫敦、曼谷、新加坡等）依合格頭等／商務票種，不能只憑聯盟會籍；倫敦 Frequent Flyer Lounge 與貝魯特另有會員資格。各站館別與艙等／卡級請切換「各地貴賓室」；巴黎現行營運與邀請請向報到櫃檯確認。杜哈付費規則與抵達館另有票號、票種限制。",
    "loungeReviewed": "2027-01-01"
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
        "Qantas Club／Regional／International Business；合格 QF、國內JQ、寰宇或指定夥伴（航班依館）",
        "QF合格航班1位成人及最多2位4–17歲兒童"
      ],
      [
        "澳航 Platinum",
        "Qantas Domestic Business／International First 等指定館；合格當日澳航、國內JQ、寰宇或指定夥伴；指定國內抵達亦可用",
        "QF合格航班1位成人及最多2位4–17歲兒童"
      ],
      [
        "澳航 Platinum One",
        "按 Platinum 高階館，國際 JQ 仍依專屬頁可用指定澳航國際館；指定國內抵達亦可用",
        "QF合格航班1成人及2位4–17歲兒童，JQ國際1位合格同行"
      ],
      [
        "寰宇藍寶石／綠寶石",
        "依聯盟合格航班及商務／頭等館；藍寶石不含澳航國內 Business Lounge",
        "1人"
      ],
      [
        "Qantas Club 付費會籍",
        "指定QF／國內JQ與各館合作條款；Flexible不含一般合作館",
        "依會籍類型"
      ]
    ],
    "loungeNote": "自2026/7/1起，Gold／Platinum／Qantas Club搭國際JQ班號不再憑會籍入場；QF共掛、JQ國內、Business Max或Platinum One專屬資格另依規定。澳航自營兒童規則限符合條件的QF銷售且執飛；寰宇一般1人，未滿2歲不計。EK、MU（澳中航線或指定中國國內）、NZ、LA等合作館依各站及票號；Platinum及Platinum One的澳航國內抵達館可按合資格當日航班使用。",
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
      ],
      [
        "澳航 · 現行入場總表",
        "https://www.qantas.com/en-au/at-the-airport/lounges/access"
      ],
      [
        "澳航 · Platinum 抵達",
        "https://www.qantas.com/en-us/frequent-flyer/status-tiers/platinum"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
    "loungeNote": "限星宇實際營運航班，訂位／開票時輸入 COSMILE 卡號，依搭機日卡級享禮遇（2024/5/1 起團體票價產品也適用）；同行者須同班機，入場出示登機證及必要時會員卡。自 2027/1/1 起自營館會員適用至台中、高雄；台中不開放自費入場，高雄商務艙同行者視空間可自費（費用未公開）。容量不足另安排，依各機場規範及生效日期。 高雄機場確認元旦 JX360 離站；其餘首日航班及館別實際入場以機場或航空公司現場公告為準。",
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
      ],
      [
        "高雄機場即時航班動態（1/1 查閱）",
        "https://www.kia.gov.tw/FIDS.html"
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
    "venue": "阿聯酋航空 · 自營及外站合約貴賓室",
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
      ],
      [
        "頭等艙／商務 Saver、Flex、Flex Plus",
        "杜拜頭等或商務館及指定海外 EK 館，Business Special、豪經、經濟需自費（另有合資格會籍除外）",
        "單憑艙等依適用館規"
      ],
      [
        "外站指定合約館",
        "合格頭等艙／商務艙、Skywards 金／白金會員依阿聯酋指定館及實際邀請；非航空聯盟權益",
        "館方及當班邀請為準；不可套用自營館攜伴名額"
      ],
      [
        "搭 flydubai 的 Skywards 金／白金",
        "DXB T2 flydubai 商務館、外站指定 flydubai 館；DXB T3 B/C 金卡用 EK 商務館、白金用 EK 頭等館",
        "T2／海外 flydubai 館本人；T3 金1名成人或兒童，白金1成人及2名未滿17歲兒童"
      ],
      [
        "搭澳航實際執飛的 Skywards 金／白金",
        "金卡澳航 Club 國內館及澳歐亞洲國際商務館；白金另可用國內高階館及適用國際頭等館",
        "金1成人；白金1成人及2名未滿17歲兒童，同班"
      ],
      [
        "Skywards 金／白金加拿大合作",
        "往返 DXB–加拿大 YYZ／YUL 的 EK 或 AC 實際執飛行程及相應轉接，可用 Maple Leaf Lounge",
        "金1成人或兒童；白金1成人及2名未滿17歲兒童，同班"
      ],
      [
        "Skywards+ 訂閱貴賓室券",
        "Classic／Advanced／Premium 分別2／5／10張指定館單次券，限訂閱期間合格 EK 航班，非會籍等級或合約館通用權益",
        "本人或同班同行者每人消耗一張，本人必須一同使用；不保證空位或延續至下期"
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
      ],
      [
        "Skywards · 計畫規則及合作館",
        "https://www.emirates.com/english/skywards/emirates-skywards-programme-rules/"
      ],
      [
        "外站合作館及替代公告",
        "https://www.emirates.com/us/english/experience/our-lounges/partners/"
      ],
      [
        "全球自營館時間規則",
        "https://www.emirates.com/us/english/experience/our-lounges/worldwide/"
      ],
      [
        "加拿大雙邊合作及多倫多 Café",
        "https://www.emirates.com/us/english/travel-partners/air-canada/"
      ]
    ],
    "loungeNote": "會員與同行者須搭乘同一班阿聯酋航空或澳洲航空執飛、掛 EK 班號的航班。金卡可帶 1 名成人或兒童，白金卡的兒童名額適用未滿 17 歲者。杜拜商務艙 Special 票本身不含免費入場。 杜拜及指定外站一般可付費入館最多4小時，未滿2歲免費、2–11歲半價；每4小時超時另計，付款入場後不退費。杜拜商務館 USD175（會員150）、頭等300（會員250）、商務升頭等175（會員150），指定海外155（會員125），皆未稅。曼谷與香港付費服務需管理訂位或客服查詢；香港可否加購依當班確認。會員不適用其他航司執飛的一般 EK 共掛，澳航共掛例外；專屬合作條款另列。 非自營合作館依館方規則，包含未成年人年齡限制；不能以 Emirates 自營館規定推定每館可攜伴或付費。香港具體付費名單與總表有差異，吉達未列具體付費清單。 會員規則另排除阿爾及利亞之會籍入場及業界／員工／旅行社折扣票（ID／AD）；杜拜非轉機的會籍免費入場可限起飛前4小時。憑會籍或訂閱進館須依登機證指定館，非任意來回更換多館。加航合作正式規則另列金1成人或兒童、白金1成人及2名兒童；加航簡介只列1位同行者，額外兒童依當日館方確認。",
    "loungeReviewed": "2027-01-01"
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
        "含商務艙館；2025/3/4 起出票或重開的 Value 一般須付費，2025/11/13 起 Promo 同樣按票價類型；酬賓票按實際兌換票種（Saver Award 等）",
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
        "選定本人使用"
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
        "Etihad Guest Emerald（最高卡級）",
        "阿布達比及合資格外站館依現行會員條款和預選權益",
        "同行名額依帳戶權益與同班資格"
      ],
      [
        "經濟艙",
        "指定機場可付費入場",
        "依當站確認"
      ],
      [
        "升等後的貴賓室",
        "競標或哩程升等成功，僅升等航段按新艙等及現場館別提供",
        "依合資格艙等"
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
      ],
      [
        "Etihad Guest · 現行卡級與權益",
        "https://www.etihad.com/en-tw/etihadguest/tiers-and-benefits"
      ],
      [
        "阿提哈德 · 付費與升等法律條款",
        "https://www.etihad.com/en/legal/terms-and-conditions"
      ],
      [
        "Etihad Guest · 兌換票新名稱",
        "https://www.etihad.com/en-us/news/etihad-guest-introduces-full-flexible-option-across-every-seat-onboard-and-rebrands-guestseat-to-saver-award"
      ]
    ],
    "loungeNote": "會員禮遇限阿提哈德實際營運航班；金卡以上可用全球指定館但不含天合或寰宇一家館，金卡經濟艙不得入 AUH 美國預清關或抵達館；同行同班，阿布達比 FAQ 要求同訂位。自選／Beyond 權益須於抵達機場前選定。阿布達比兩館入口在 A 航廈 C、D 指廊之間。付費入場限起飛前4小時，未滿2歲免費、2–11歲半價、12歲起成人費；僅 EY 實際飛，購買頭等館須持確認商務票，同筆訂位方可代購。"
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
        "限本人"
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
    "loungeNote": "指定 Blue Ribbon Club 館：曼谷 BKK 國內／國際、DMK 國內、蘇梅國內／國際、清邁國內、普吉國內。Premier Plus 同班1人須一起入場、未滿2歲嬰兒不計；Premier 本人。須持 PG 實際執飛當日出發登機證及有效同名會員卡。兌換券180天內有效，視空位。",
    "loungeReviewed": "2026-12-31"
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
        "tigerclub 會員",
        "公開會員權益未列固定貴賓室禮遇；個別活動另依公告",
        "未列明"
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
        "https://static.tigerairtw.com/www/events/TTWprice_zh-tw/index.html"
      ],
      [
        "tigerclub 會員權益",
        "https://www.tigerairtw.com/zh-tw/support/tigerclub"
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
        "PPS Club、KrisFlyer 金卡、星空聯盟金卡或 ScootPlus",
        "搭酷航時，單憑會籍或該機票無法使用新航 SilverKris 貴賓室",
        "不適用"
      ],
      [
        "Solitaire PPS Club",
        "搭酷航經濟艙或 ScootPlus，樟宜 T2 SilverKris 頭等艙區及其他設有此館的機場，視營業時間",
        "1 人，同班機"
      ],
      [
        "付費入場",
        "第一航廈出境後的環亞貴賓室，視現場名額而定",
        "按人購買，2 至 11 歲隨行兒童現場價七折；未滿 2 歲免費"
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
      ],
      [
        "延誤保障條款 · PDF",
        "https://www.hkexpress.com/-/media/Plan/Extras/HK%20Express%20Priority/TNC/hk-express-flight-delay-protection_benefit-booklet_en.pdf"
      ],
      [
        "香港快運優先服務+ 延誤保障繁中條款",
        "https://www.hkexpress.com/-/media/Plan/Extras/HK%20Express%20Priority/TNC/hk-express-flight-delay-protection_benefit-booklet_tc.pdf"
      ]
    ],
    "loungeNote": "須於起飛至少 48 小時前預訂合資格 UO 自營航班並網上加購優先服務+，完成報到並持有效登機證。延誤後依通知 7 天內選擇；同訂位同班旅客須選同一保障。選擇保障當日起最長6個月內限用一次，不得超過券面人數，兒童依館方。現金 HK$80 替代選項僅限香港出發且有本人香港港幣銀行帳戶。 憑證姓名須與登機證一致；指定清單可能含機場餐飲，不是每個機場都提供實體貴賓室。",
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
        "JQ 或 QF 班號國際線，指定 OOL/MEL/SYD/DPS/SIN/BKK/HKT/ICN 館，由報到開始至登機開始",
        "合格票持有人"
      ],
      [
        "澳航 Gold／Platinum 與 Qantas Club",
        "2026/7/1起國際 JQ 班號不再單憑上述會籍入澳航館；可改 QF 共掛、國內 JQ、或合格 Business Max",
        "依澳航會籍及票種"
      ],
      [
        "Platinum One",
        "澳航專屬會籍頁另列 JQ 國際航班入澳航國際館資格",
        "1人，當日合格航班"
      ],
      [
        "抵達或轉機",
        "抵達後及未購買 Business Max 的轉機航段不適用該票價權益",
        "不適用"
      ]
    ],
    "loungeSources": [
      [
        "商務艙 Max 貴賓室",
        "https://www.jetstar.com/au/en/help/lounge-access-for-business-max-passengers"
      ],
      [
        "澳航 · 2026/7/1 捷星國際線規則",
        "https://www.qantas.com/en-au/at-the-airport/lounges/access"
      ],
      [
        "澳航 · Platinum One",
        "https://www.qantas.com/en-au/frequent-flyer/status-tiers/platinum-one/lounge-access"
      ]
    ],
    "loungeReviewed": "2026-12-31",
    "loungeNote": "各館依當日可用容量。ICN T1 28號門附近寰宇一家館；BKK F區3樓 AF/KLM、HKT 國際4樓 Coral。"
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
        "Miles+Bonus 銀卡",
        "4 張指定館券，雅典非申根、塞薩洛尼基及拉納卡；搭 A3/Olympic/星盟",
        "每券本人及1位同班賓客；追加賓客每人再扣1券"
      ],
      [
        "Miles+Bonus 金卡",
        "雅典非申根、塞薩洛尼基、拉納卡愛琴海航空貴賓室",
        "1 人，同班、同時入場"
      ],
      [
        "Miles+Bonus 金卡攜伴",
        "雅典 B 區申根、現因容量改至 Goldair Handling Lounge；第二館預期2027年初開幕",
        "1 人，同班"
      ],
      [
        "Miles+Bonus 白金卡",
        "雅典、塞薩洛尼基及拉納卡愛琴海航空館；搭 A3/Olympic/星盟",
        "同訂位最多8位賓客（共9人），或同班最多3位賓客（共4人）；擇一並同時入場"
      ],
      [
        "金卡／白金卡星盟禮遇",
        "其他適用星盟館",
        "1 人，同班"
      ]
    ],
    "loungeSources": [
      [
        "金卡行李與貴賓室",
        "https://en.aegeanair.com/milesandbonus/about-the-program/gold/"
      ],
      [
        "Miles+Bonus · 銀卡",
        "https://en.aegeanair.com/milesandbonus/about-the-program/silver/"
      ],
      [
        "Miles+Bonus · 白金卡",
        "https://en.aegeanair.com/milesandbonus/about-the-program/platinum/"
      ]
    ],
    "loungeNote": "愛琴海航空自營館未滿2歲嬰兒可免費隨合資格成人入場。銀卡券在升等／續卡時提供，限會籍效期內；雅典第二座申根館尚未開幕，金卡陪同暫維持 Goldair Handling。",
    "loungeReviewed": "2026-12-31"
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
      ],
      [
        "Aeroplan 50K、75K、Super Elite",
        "楓葉貴賓室，合資格當日出發；加航實際執飛抵達可使用加拿大、美國國內館",
        "伴侶、另 1 位賓客及最多 5 名未滿25歲且經濟依賴的家庭子女"
      ],
      [
        "Aeroplan 25K、35K",
        "無不限次會籍入場；2026 起一次性券由 Milestone Benefits 獲取",
        "券按條款"
      ],
      [
        "頭等／商務艙",
        "合資格加航或合作航班，指定館；EK 頭等及商務艙可用 YYZ／YUL 國際館",
        "加航楓葉館額外客人付費"
      ],
      [
        "Signature Suite",
        "YYZ/YVR 加航執飛往歐洲、亞洲、南美、澳紐，原出票 J/C/D/Z/P 或指定高階酬賓票；R 艙、Standard 酬賓票、升等及合作方出票的酬賓票除外",
        "限本人"
      ],
      [
        "Signature Suite 合作禮遇",
        "YYZ/YVR Lufthansa Group HON Circle 搭指定加航或 Lufthansa 集團實際執飛國際航班；LH/LX 國際頭等艙亦可；YYZ 另有 Emirates 實際執飛頭等",
        "HON Circle、LH/LX 頭等可帶1位同班及未滿2歲兒童"
      ],
      [
        "付費楓葉俱樂部",
        "Canada、North America Plus、Worldwide 會籍依區域；合資格航班",
        "Worldwide 可帶 1 人"
      ]
    ],
    "loungeSources": [
      [
        "楓葉貴賓室",
        "https://www.aircanada.com/ca/en/aco/home/fly/premium-services/maple-leaf-lounges.html"
      ],
      [
        "Aeroplan · 現行核心禮遇",
        "https://www.aircanada.com/ca/en/aco/home/aeroplan/status/tiers.html"
      ],
      [
        "Aeroplan · 2026 額外券及會員條件",
        "https://www.aircanada.com/tw/en/aco/home/aeroplan/status/benefits.html"
      ],
      [
        "Aeroplan · 35K 2023 變更公告",
        "https://www.aircanada.com/ca/en/aco/home/aeroplan/news/updates-to-aeroplan-elite-status.html"
      ],
      [
        "Signature Suite · 各站資格",
        "https://www.aircanada.com/co/en/ado/home/fly/premium-services/signature-suite.html"
      ]
    ],
    "loungeNote": "一般出發前 3 小時可進入；轉機不限 3 小時，航班延誤以原起飛時間起算。楓葉館額外賓客通常 59 CAD／USD／EUR／GBP 依館址另加稅。合資格豪經、Latitude、Comfort、Flex 票可於至少起飛前 24 小時加購（49／49／59／79 加幣，現場不可買）。特定加拿大往返或轉接杜拜航線 EK Gold／Platinum 享 YYZ/YUL 楓葉館；Virgin Australia Velocity Gold／Platinum／Beyond 符合加航或維珍澳洲執飛航班可用楓葉館及 Café。高端 Aeroplan 聯名卡及指定 Chase 卡資格另見信用卡分類；部分攜伴優惠有期限。",
    "loungeReviewed": "2026-12-31"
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
      ],
      [
        "頭等艙及鳳凰知音白金卡",
        "國航自營頭等艙館（國航系或星盟實際執飛）；簽約頭等艙館限國航實際執飛",
        "星盟金卡身分可帶 1 位同班旅客"
      ],
      [
        "國航自營公務艙／會員／混艙館",
        "合格頭等、公務艙、白金、金卡、星盟金卡；星盟指定付費會籍亦可",
        "星盟金卡可帶同班 1 人"
      ],
      [
        "國航自營頭等＋公務艙合館",
        "合格頭等、公務艙或鳳凰知音白金，不含僅持金卡",
        "依資格"
      ],
      [
        "國航自營國際抵達館（有設館時）",
        "限國航實際執飛頭等、公務艙或鳳凰知音白金／金卡",
        "依館規"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室資格",
        "https://m.airchina.com.cn/c/invoke/zyxxsRules%40pg"
      ]
    ],
    "loungeReviewed": "2026-12-31",
    "loungeNote": "簽約館資格與自營館不同：國航簽約頭等館限國航實際執飛頭等或鳳凰知音白金；公務艙／混艙館限國航實際執飛頭等、公務艙、白金、金卡或星盟金卡，不含星盟付費會籍。銀卡哩程兌換僅適用國航自營指定館。"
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
        "搭印度航空銷售且實際執飛航班，經濟／豪經僅 DEL、BOM、BLR 國內國際館與指定星盟館；合資格星盟館另按聯盟規則",
        "1 人，同日同班"
      ],
      [
        "頭等／商務艙",
        "依原艙等資格入指定館，會員無須另以卡級入場",
        "按館別及星盟條件"
      ],
      [
        "Cabin Upgrade Voucher",
        "機場使用升等券仍依原艙等貴賓室資格；客服中心使用升等券依新艙等",
        "按艙等及館別"
      ],
      [
        "Air India Express",
        "IX 實際執飛或其共掛航班不提供此會員貴賓室",
        "不適用"
      ]
    ],
    "loungeNote": "會員資格限出發或下一段亦為印度航空銷售且執飛的轉機；合資格星盟館依聯盟入場規則。印度航空會員指定星盟館包括曼谷、法蘭克福、普吉、羽田、仁川、倫敦希斯洛、墨爾本、舊金山、JFK、上海、新加坡、雪梨、多倫多、溫哥華、蘇黎世；其他依星盟合資格館。不得推定所有簽約館均接待經濟艙金卡。",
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
      ],
      [
        "Maharaja Club · 會員問答",
        "https://www.airindia.com/in/en/maharaja-club/faqs.html"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "Koru Silver",
        "自營國內／區域／國際館持有效券，每年2張，依空位；夥伴館不適用",
        "每券每人"
      ],
      [
        "Koru Gold",
        "合格自營國內／區域／國際 Koru Lounge",
        "1人，另最多3位3–17歲兒童"
      ],
      [
        "Koru Platinum／Black",
        "自營國內及國際館、AKL／WLG 區域館3位；其他區域館1位",
        "另最多3位3–17歲兒童；CHC Regional Express 不允許2歲以上同行"
      ],
      [
        "Koru Club／Platinum Nominee／Black Nominee",
        "紐航票號且實際執飛自營館；Koru Club 可另購額外同行",
        "1人，另最多3位3–17歲兒童"
      ],
      [
        "Koru Family Nominee",
        "紐航票號且實際執飛指定館",
        "自營國內／區域依表列兒童條件；國際與合作館本人為主"
      ],
      [
        "Business Premier／同票國內銜接",
        "086票號、NZ銷售且實際執飛的同票國際商務銜接，經濟艙國內段亦可用",
        "商務艙本人"
      ],
      [
        "合作館資格",
        "當日 NZ 開票且合格承運；僅出發、起飛前3小時。Gold/Platinum/Black多為1人；兒童計入同行限額；Silver券及Club Extra Guest不可用",
        "依合作站表"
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
    "loungeNote": "國內暨區域自營館起飛前4小時入場；區域 CHC Regional Express 限本人（2歲以下幼兒依容量）。國際自營兒童3–17歲、2歲以下依館內空間。桃園 J The Infinity；金／白金／Black The Star 1人；Club及指定 Nominee 搭NZ實際執飛可用The Club，Family Nominee 本人。",
    "loungeReviewed": "2026-12-31"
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
        "2人及未滿18歲自家子女"
      ],
      [
        "Miles & More Senator",
        "Senator Lounge，持當日奧航或星盟航班登機證",
        "1人及未滿18歲自家子女"
      ],
      [
        "星空聯盟金卡",
        "Senator Lounge，當日星盟航班",
        "1 人，同班機"
      ],
      [
        "Frequent Traveller",
        "合資格奧航／星盟／Lufthansa Group Business Lounge；Eurowings SMART 或依指定票種",
        "本人"
      ],
      [
        "合格商務艙",
        "Business Lounge；維也納銜接德國或瑞士出發 Lufthansa／SWISS 頭等艙另有 HON 館禮遇",
        "一般商務本人；符合頭等連接2人及未滿18歲自家子女"
      ],
      [
        "一般旅客／豪華經濟艙",
        "維也納 Business Lounge 視空位購券 EUR49 起，奧航豪華經濟艙享20%優惠",
        "一人一券"
      ]
    ],
    "loungeSources": [
      [
        "維也納貴賓室",
        "https://www.austrian.com/us/en/lounges-vienna-airport"
      ],
      [
        "奧航 · 維也納入場及 Eurowings",
        "https://www.austrian.com/ge/en/lounges-vienna-airport"
      ]
    ],
    "loungeReviewed": "2026-12-31",
    "loungeNote": "非申根 G 區施工期間由 G 登機門、奧航服務中心對面直接進入；D 區另有 Business 館。現場僅刷卡；價格依航空公司及艙等。"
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
        "Avianca 集團國際商務艙",
        "出發站國際 VIP／Diamond VIP 館、當日登機證及政府核發照片證件",
        "未滿2歲嬰兒不限"
      ],
      [
        "LifeMiles Red Plus／Silver",
        "會員有效期分別1／2次，Red Plus 不含 Miami",
        "Red Plus 無；Silver 1次"
      ],
      [
        "LifeMiles Gold",
        "有效期20次，普通 VIP 館",
        "8次同行額度；另最多2名未滿18歲子女免費"
      ],
      [
        "LifeMiles Diamond",
        "不限次，含 Diamond VIP 館",
        "12次同行額度；另最多2名未滿18歲子女免費"
      ],
      [
        "LifeMiles Magno",
        "不限次，含 Diamond 館；Miami 資格須依館方確認",
        "不限同行額度，每次最多4人（含未成年）"
      ],
      [
        "LifeMiles Gold／Diamond／Magno 合作館",
        "另有合作館額度2／3／3次；搭 Avianca 或 GOL 可用 GRU/GIG GOL Smiles 額度8次",
        "同行使用同一額度"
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
      ],
      [
        "LifeMiles 會員權益及正式條款",
        "https://www.lifemiles.com/landing/partners/airline/AV-elite?cuid=2fbaafdf235d64d5ca88b6c4f86bd057"
      ]
    ],
    "loungeNote": "會員及同行須持相同出發站及日期的 Avianca／星盟合格登機證，無須同一訂位；未滿2歲嬰兒不扣額度。Gold 以上另可依星盟金卡規則使用聯盟館。Miami 官網摘要只列 Silver/Gold/Diamond，會員條款僅明列 Red Plus 排除。",
    "loungeReviewed": "2026-12-31"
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
        "非洲非申根線早上 Sunrise：SN／星盟實際執飛；申根暫代館限 SN、漢莎集團（含 ITA）或 LOT 實際執飛",
        "限本人"
      ],
      [
        "Miles & More HON Circle／Senator",
        "指定館依當日出發航班；HON 同班 2 人及未滿 18 歲子女，Senator 同班 1 人及未滿 18 歲子女",
        "按會員級別"
      ],
      [
        "Miles & More Frequent Traveller",
        "指定館與航司；The View 不適用",
        "限本人"
      ],
      [
        "星空聯盟金卡",
        "指定館；申根暫代館限官方列明符合資格的航司／航班",
        "1 人，同班機；未滿 2 歲同班嬰兒可另入"
      ],
      [
        "付費入場",
        "非申根非洲線早上 Sunrise 依資格可自費；The Loft 裝修期間申根暫代館不售入場",
        "按每人付款"
      ]
    ],
    "loungeNote": "THE LOFT 裝修期間，申根區改用 Pop-Up Loft（05:00–21:00）及 Sunrise（15:00–20:45）；非申根非洲線 Sunrise 08:00–13:00，另有 The View。請依當日區域與修改後資格，不能將暫代館當成所有星盟商務艙皆可入。",
    "loungeSources": [
      [
        "布魯塞爾貴賓室",
        "https://www.brusselsairlines.com/be/en/extra-services/lounges/brussels-airport-lounges"
      ],
      [
        "布魯塞爾航空 · 裝修及臨時資格",
        "https://www.brusselsairlines.com/in/en/extra-services/lounges/brussels-airport-lounges"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "ConnectMiles Gold／Platinum／Presidential、星空金卡",
        "Copa Club 指定館，合格國際星盟航班",
        "星盟金卡同班1人"
      ],
      [
        "合格商務艙",
        "Copa 或星盟國際商務艙，競標／購買升等含 Copa Club",
        "本人"
      ],
      [
        "Priority Pass",
        "依卡片發行及館方資格",
        "依發行方案"
      ],
      [
        "單次券",
        "Copa 執飛230票號；起飛前4小時內，PTY T1／T2二選一，限本人",
        "未滿2歲嬰兒可同行"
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
      ],
      [
        "單次券官方 FAQ",
        "https://help.copaair.com/hc/en-us/articles/360051948433-How-can-I-access-the-Copa-Club-with-Priority-Pass-or-a-Single-Visit-Pass"
      ],
      [
        "升等 FAQ",
        "https://help.copaair.com/hc/en-us/articles/360051189394-What-is-the-Business-Class-Upgrade-Program"
      ],
      [
        "T2 貴賓室資格 p36",
        "https://www.copaair.com/assets/COPA_Disen%CC%83o%20Memoria%202022_EN_HQ.pdf#page=36"
      ]
    ],
    "loungeNote": "單次券適用指定巴拿馬、哥倫比亞、瓜地馬拉館。現場費用官方 FAQ 為0–4h USD40、4–8h USD50、8–12h USD80，另計當地稅；APP 數位券以實際購入條件為準。",
    "loungeReviewed": "2026-12-31"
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
        "指定星盟館（札格瑞布機場 Primeclass），出示合資格登機證",
        "1 人，同班機"
      ],
      [
        "商務艙",
        "憑合格艙等使用指定館；非申根區出發須在護照查驗前入場",
        "依館規"
      ]
    ],
    "loungeNote": "札格瑞布機場現行設施頁列 Primeclass 館；較早入場 PDF 不足以證明所有現行票價與名單，請以當日航司邀請與聯盟資格確認。",
    "loungeSources": [
      [
        "札格瑞布機場貴賓室",
        "https://www.zagreb-airport.hr/en/passengers/at-the-airport/facilities-services/primeclass-business-lounge/110"
      ],
      [
        "機場會員與攜伴規則",
        "https://www.zagreb-airport.hr/UserDocsImages/dokumenti/Terms%20of%20use%20-%20Prime%20Class%20Lounge.pdf#page=2"
      ],
      [
        "札格瑞布機場 · Primeclass 現行設施",
        "https://www.zagreb-airport.hr/putnici/u-zracnoj-luci/sadrzaji-i-usluge/primeclass-cekaonica-poslovne-klase/198"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "合資格同班1人（依星盟規則）"
      ],
      [
        "國際線商務艙",
        "可憑艙等入場",
        "本人"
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
      ],
      [
        "埃及航空阿拉伯文館別",
        "https://www.egyptair.com/ar/fly/lounges/Pages/default.aspx"
      ],
      [
        "EgyptAir Plus 官方會員入口",
        "https://www.egyptairplus.com/"
      ]
    ],
    "loungeNote": "T3 分國際線與國內線。T2 出發及季節性航廈分別使用指定 CAC 館及 Loloa 館。 CAI 航空官網列國際商務艙及星盟金卡適用；EgyptAir Plus 自有各會籍特殊加碼、銀卡及兒童規定依有效會員條款及當班館別。",
    "loungeReviewed": "2026-12-31"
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
        "憑下一段自 ADD 出發的 Cloud Nine 登機證"
      ],
      [
        "ShebaMiles 白金卡",
        "ShebaMiles Platinum Lounge",
        "同日同航廈搭 ET 的賓客1位；星盟品牌館限同班"
      ],
      [
        "ShebaMiles 金卡或其他星空聯盟金卡",
        "Star Alliance Gold Lounge",
        "ShebaMiles金卡同日同航廈ET賓客1位；星盟品牌館限同班"
      ],
      [
        "ShebaMiles 銀卡",
        "ShebaMiles Silver Lounge",
        "限搭衣索比亞航空，本人"
      ],
      [
        "付費貴賓室券",
        "ADD T2 指定 Cloud Nine／Platinum/Gold 館，網站／APP／票務／機場購買",
        "按票券"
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
      ],
      [
        "ShebaMiles · 各卡級禮遇",
        "https://shebamiles.ethiopianairlines.com/status-and-benefits/program-benefits"
      ],
      [
        "ShebaMiles · 會員條款",
        "https://shebamiles.ethiopianairlines.com/support/terms-and-conditions"
      ],
      [
        "付費入場 · 條款",
        "https://www.ethiopianairlines.com/docs/globallibraries/default-document-library/lounge-access-terms-and-conditions.pdf"
      ]
    ],
    "loungeNote": "阿迪斯阿貝巴 T2 自預計起飛前 5 小時開放入場。憑商務艙使用 Cloud Nine 時須出示本站出發的商務艙登機證。 Cloud Nine 轉機者下一段經濟艙不符資格，即使抵達為商務。ShebaMiles 鉑金／金卡搭 ET 或星盟可用指定館，出發站如非獨立會員館可用頭等或商務館；一般 ET 自營館攜同日同航廈 ET 旅客並同入場，星盟品牌館須同班。ADD 白金／金卡邀1位同日同航廈 ET 旅客；星盟品牌館限同班。付費券可隨航班改日（視名額），主動取消不退款，非自願取消／改道／時間變更等依條款退款。"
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
        "ITA／Lufthansa Group／星盟商務艙",
        "ITA 自營館依合格實際執飛航班；ITA 商務艙亦含國際商務銜接國內經濟艙的自營／簽約館",
        "本人"
      ],
      [
        "Lufthansa Group／星盟頭等艙",
        "ITA 自營館；Lufthansa Group 頭等另有2位及未滿18歲子女",
        "星盟頭等依同班1人"
      ],
      [
        "Miles & More HON Circle",
        "ITA自營館：ITA／LH Group抵達或出發2人+未滿18歲子女；其他星盟依1人；ITA執飛簽約館1人、LH Group合作館2人+子女",
        "依各館規則"
      ],
      [
        "Miles & More Senator",
        "ITA／LH Group自營館1人+未滿18歲子女；其他星盟或ITA簽約館1人；ITA執飛LH Group合作館1人+子女",
        "依各館規則"
      ],
      [
        "Miles & More Frequent Traveller",
        "ITA自營館合格ITA／LH Group／星盟實際執飛；Edelweiss WK不適用，Eurowings EW限SMART；ITA執飛可用指定LH Group夥伴館",
        "限本人"
      ],
      [
        "星空聯盟金卡",
        "星盟實際執飛可用ITA自營館；ITA執飛亦可用簽約／指定夥伴館",
        "1 人，同班機"
      ],
      [
        "Air Canada Maple Leaf Club Worldwide／United Club",
        "合格星盟航班可用ITA自營館，不含一般簽約館",
        "1人，依同班規則"
      ],
      [
        "ITA American Express Oro／Platinum／Centurion",
        "限ITA銷售且執飛、自營館；Oro每年2張、Platinum主或附卡及Centurion可攜伴",
        "Oro本人；Platinum／Centurion1人"
      ]
    ],
    "loungeSources": [
      [
        "各館入場條件",
        "https://www.ita-airways.com/gb/en/book-and-prepare/travel-information/at-the-airport/lounges/lounges-admission"
      ]
    ],
    "loungeReviewed": "2026-12-31",
    "loungeNote": "ITA 自營館 FCO Hangar／Piazza di Spagna、LIN Runway、CTA Piazza Bellini；簽約與漢莎集團合作館資格分開。一般出發當日及同班攜伴；HON／Senator 的特定抵達例外按官方表。"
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
        "HON Circle",
        "同日華沙出發星盟航班；Polonez Gold",
        "1位同班及配偶、自有子女"
      ],
      [
        "Senator／星空金卡",
        "同日華沙出發星盟航班；Polonez Gold",
        "1位同班；非星盟執飛 LO 代碼共享不能攜伴"
      ],
      [
        "Frequent Traveller",
        "LOT、LH、OS、SN、LX、OU 實際執飛指定航班，普通商務館",
        "本人"
      ],
      [
        "星盟商務艙",
        "合格商務艙；同張全程商務票含轉國內經濟／中程豪經亦可依條件入場",
        "本人"
      ],
      [
        "付費入場",
        "LO 實際執飛且 LO 開票之合格國際航班；國內線不適用，Polonez Gold不適用",
        "本人"
      ]
    ],
    "loungeSources": [
      [
        "華沙貴賓室",
        "https://www.lot.com/us/en/legal-documents/rules-of-entry-to-lot-business-lounges"
      ],
      [
        "LOT WAW 現行規則",
        "https://www.lot.com/pl/en/legal-documents/rules-of-entry-to-lot-business-lounges"
      ],
      [
        "Polonez Gold 規則",
        "https://www.lot.com/th/en/legal-documents/rules-of-entry-to-polonez-gold-lounge"
      ],
      [
        "Polonez 2025 改造及資格",
        "https://pressoffice.lot.com/395499-comfort-elegance-and-more-space-lot-polish-airlines-unveils-the-redesigned-polonez-business-lounge"
      ],
      [
        "付費額外服務條款",
        "https://www.lot.com/hr/en/regulations/e-service/terms-and-conditions-of-lot-extra-services"
      ]
    ],
    "loungeNote": "WAW 入場前4小時、每日停留最長4小時（超時可能 PLN150），同日轉機及翌日最遲05:00續程例外；未滿2歲免費（須合資格成人陪同）。只接受實體卡或會員APP，非截圖／PDF。包機經濟／豪經不得單憑星盟會籍入場。ORD 單次券另限 LO 自營長程經濟或豪經。",
    "loungeReviewed": "2026-12-31"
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
        "LH／LX 頭等艙",
        "自營頭等館、Senator、Business；FRA First Class Terminal 限同日確認 LH/LX 頭等航段",
        "自營2位及未滿18歲子女；星盟／簽約館1位"
      ],
      [
        "其他星盟頭等艙",
        "Senator／Business；FRA/MUC頭等館僅國航頭等旅客",
        "1位"
      ],
      [
        "商務艙",
        "Business Lounge；Business Light 不含 United Polaris",
        "本人"
      ],
      [
        "HON Circle",
        "LH集團、星盟、指定共掛；頭等／Senator／Business，FRA FCT另按執飛清單",
        "自營2位及未滿18歲子女，合作館1位"
      ],
      [
        "Senator",
        "LH集團、星盟、指定共掛；Senator／Business",
        "自營1位及未滿18歲子女，合作館1位"
      ],
      [
        "Frequent Traveller",
        "集團、星盟及指定共掛 Business；EW BASIC除外",
        "本人"
      ],
      [
        "星空金卡",
        "星盟航班；EN/EW/4Y指定 UA/AC 金，EN/EW 亦NH金",
        "同班1人"
      ],
      [
        "豪華經濟／經濟",
        "可另購館別；豪經含指定優惠",
        "本人"
      ]
    ],
    "loungeSources": [
      [
        "漢莎貴賓室",
        "https://www.lufthansa.com/ge/en/admission-rules.html"
      ],
      [
        "漢莎完整出發、抵達、同行及簽約館",
        "https://www.lufthansa.com/hk/en/admission-rules"
      ],
      [
        "漢莎館別與付費",
        "https://www.lufthansa.com/xx/en/during-your-trip/lounges"
      ]
    ],
    "loungeNote": "同日合格登機證；同行須同一航班、一起進出。未滿18歲須由家長／監護人陪同。第三方簽約館限 LH 實際執飛，頭等、商務、HON、Senator、星盟金。抵達禮遇：LH/LX頭等可用指定館（不含FCT）；LH集團長程商務等依 Welcome Lounge條款，HON/SEN按當日LH/OS/LX等航班，UA Global Services亦須UA登機證；普通星盟金不含抵達。",
    "loungeReviewed": "2026-12-31"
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
        "搭乘深航或國航，尊鵬閣國際廳免費，國內廳兌換 3,000 公里",
        "限本人"
      ],
      [
        "鳳凰知音金卡、白金卡、星空聯盟金卡",
        "憑合格會籍入場",
        "星盟金卡按聯盟合資格航班可帶同班 1 人"
      ],
      [
        "深航／國航商務艙",
        "憑艙等入場",
        "未列明"
      ],
      [
        "指定星盟付費貴賓室會籍",
        "按尊鵬閣官方資格及星盟航班條件",
        "依計畫條款"
      ]
    ],
    "loungeSources": [
      [
        "尊鵬閣",
        "https://globalpage.shenzhenair.com/zhair/cms/static/pages/wcm/static-navigation/Itinerary/BoadingServices/KingLoungeIntroduction/KingLoungeIntroduction_en?language_id=102"
      ],
      [
        "尊鵬閣 · 繁體中文版",
        "https://globalpage.shenzhenair.com/zhair/cms/static/pages/wcm/static-navigation/Itinerary/BoadingServices/KingLoungeIntroduction/KingLoungeIntroduction_zh?language_id=105"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "Premium 出發館，或約翰尼斯堡自營國際線抵達館；限南非航空實際執飛",
        "限本人"
      ],
      [
        "Voyager 銀卡",
        "國內 Premium 出發館（南非航空銷售或執飛）；國際出發限南非航空實際執飛",
        "限本人"
      ],
      [
        "Voyager 金卡／Elect Gold",
        "自營 Premium 出發館，南非航空銷售或執飛；約翰尼斯堡合格抵達館",
        "1 人；抵達館本人"
      ],
      [
        "Voyager 白金／Elect Platinum／終身白金",
        "合資格自營 Platinum 或 Premium 出發館；南非航空銷售或執飛",
        "白金 2 人、終身白金 3 人；抵達館 1 人；簽約館依會員條款"
      ],
      [
        "星空聯盟金卡",
        "指定 Premium 出發館，須搭乘星盟航班",
        "1 人，同班機"
      ],
      [
        "Velocity Gold／Platinum／The Club",
        "搭乘南非航空，指定國內館及約翰尼斯堡抵達館",
        "1 人"
      ],
      [
        "指定銀行信用卡",
        "Discovery Purple 可入指定 Platinum 館；Discovery Platinum／Black／Purple 可入指定 Premium 館（指定卡規可不限航空）；其他 Investec、Nedbank、Ecobank 依卡別、館別和航班",
        "Discovery 指定出發館 4 人；Purple 抵達館本人；其他依各卡規"
      ]
    ],
    "loungeSources": [
      [
        "各館入場與攜伴人數",
        "https://www.flysaa.com/manage-fly/before-flying/at-the-airport/lounges"
      ],
      [
        "南非航空 · Voyager Platinum",
        "https://voyager.flysaa.com/web/voyager/platinum-membership-benefits"
      ]
    ],
    "loungeNote": "約翰尼斯堡國際抵達館的航空公司資格限南非航空實際執飛抵達；信用卡方案的同行、航班及館別限制不可跨用。簽約館與自營館的攜伴不同（Voyager 白金簽約館 1 人）。",
    "loungeReviewed": "2026-12-31"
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
        "LX／LH 頭等艙",
        "First／Senator／Business／Alpine",
        "自營與Arrival Lounge 2位及未滿18歲子女；簽約／星盟1位"
      ],
      [
        "其他星盟頭等艙",
        "依適用自營及星盟館",
        "1位"
      ],
      [
        "LX 商務艙",
        "Business／Alpine；Business Light 不含 UA Polaris",
        "本人"
      ],
      [
        "HON Circle",
        "同日合資格集團／星盟登機證，含指定頭等館",
        "自營及Arrival 2位及未滿18歲子女；合作1位"
      ],
      [
        "Senator",
        "Senator／Business／Alpine；合資格集團／星盟航班",
        "自營1位及未滿18歲子女，抵達使用出發館本人；Arrival館1位及子女，合作館1位"
      ],
      [
        "Frequent Traveller",
        "Business，集團／星盟適用航班；EW Basic除外",
        "本人"
      ],
      [
        "星盟金卡",
        "Senator／Business，非 Alpine",
        "同班1位"
      ],
      [
        "星盟商務艙",
        "Business，GVA Air Dolomiti 商務艙亦適用",
        "本人"
      ]
    ],
    "loungeSources": [
      [
        "瑞航貴賓室",
        "https://www.swiss.com/mk/en/fly/airport/lounges/admission-rules"
      ],
      [
        "SWISS 完整入場及同行表",
        "https://www.swiss.com/hk/en/fly/airport/lounges/admission-rules"
      ]
    ],
    "loungeNote": "同行須持同班登機證且共同進出，未滿18歲須成人陪同。第三方簽約館限 LX 實際執飛，GVA Air France Lounge限 LX 飛法國的頭等／商務／HON／Senator，不含僅星盟金。抵達館另限指定頭等／商務、HON、Senator、FTL及 UA 星盟金，按航空與登機證。",
    "loungeReviewed": "2026-12-31"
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
        "TAP Miles&Go 銀卡",
        "TAP 實際執飛洲際線指定館；由里斯本出發往葡萄牙本土、離島、歐洲及北非，每會籍年度可入里斯本館 4 次",
        "限本人"
      ],
      [
        "TAP Miles&Go 金卡／Navigator",
        "TAP 或星盟合格航班；里斯本 Tejo／Atlântico 及其他指定館",
        "同班 1 人"
      ],
      [
        "星空聯盟金卡",
        "持當日星盟航班登機證，指定接受金卡的館",
        "1 人，同班機"
      ],
      [
        "商務艙",
        "憑合格艙等使用指定館",
        "限本人"
      ],
      [
        "TAP Platinum Visa",
        "里斯本、波多，TAP／TAP Express 執飛不限票價；訂位先填 TP 會員號碼",
        "依信用卡條款"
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
    ],
    "loungeNote": "銀卡不是星空金卡，TAP 自有館及指定洲際站之特別權益不得套用到所有星盟館。Navigator 里斯本本人另有當日登機證例外，攜伴仍依會員規則。",
    "loungeReviewed": "2026-12-31"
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
        "國際線商務艙及星盟頭等艙",
        "伊斯坦堡 E1 Business 館，土航／星盟合格商務艙及頭等艙",
        "商務本人；頭等 1 人"
      ],
      [
        "星空聯盟金卡",
        "伊斯坦堡 C1 Miles&Smiles 館；持星盟合格航班登機證",
        "1 人，同班機"
      ],
      [
        "Miles&Smiles Elite、Elite Plus",
        "C1 Miles&Smiles 館；土航本人依會員專屬國際線規則，符合條件的其他星盟航班同行者亦可",
        "1 人或配偶及未滿 25 歲子女"
      ],
      [
        "指定星盟付費會籍／Elite Corporate",
        "依伊斯坦堡指定會員館及計畫條款",
        "1 人"
      ],
      [
        "國內線 Classic Plus、Elite",
        "伊斯坦堡 G6/G7 Miles&Smiles 館",
        "Classic Plus 本人，Elite 1 人或配偶及子女"
      ],
      [
        "國內線商務艙、Elite Plus",
        "伊斯坦堡 Business 館",
        "商務本人；Elite Plus 1 人或配偶及子女"
      ],
      [
        "AJet 合作禮遇",
        "Elite／Elite Plus 依指定 AJet 國內及國際館條件",
        "1 人或家庭"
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
      ],
      [
        "土航 · 伊斯坦堡 FAQ",
        "https://www.turkishairlines.com/en-us/istanbul-airport/faq"
      ],
      [
        "土航 · 會員禮遇",
        "https://www.turkishairlines.com/en-int/miles-and-smiles/miles-features/benefits-and-privileges"
      ],
      [
        "土航 · 入場條款",
        "https://www.turkishairlines.com/en-tr/any-questions/lounge/terms-and-conditions/"
      ]
    ],
    "loungeNote": "各站入場及土航家庭攜伴為航司特別規定；不以一般星盟金卡取代。伊斯坦堡國內線付費館起始旅程最多 4 小時、轉機最多 6 小時。",
    "loungeReviewed": "2026-12-31"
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
        "本人"
      ],
      [
        "SkyTeam 商務艙或 Elite Plus",
        "合資格聯盟國際／指定轉機航班",
        "商務本人、Elite Plus 同班1人"
      ],
      [
        "Aerolíneas Plus Oro",
        "同一訂位本人及最多2名同行，起飛至少4小時前客服購買或館櫃檯視空位",
        "USD40／人"
      ]
    ],
    "loungeSources": [
      [
        "Salón Cóndor",
        "https://www.aerolineas.com.ar/salon-condor"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "同一筆訂位須含至少一個國際航段（抵達或出發），合資格票種",
        "1 人，同行程"
      ],
      [
        "Titanio",
        "同一筆訂位須含至少一個國際航段（抵達或出發），合資格票種",
        "2 人，同行程"
      ],
      [
        "Básica 的 V 艙",
        "未含這項會員禮遇",
        "不適用"
      ],
      [
        "合格國際線 Premier／Premier One",
        "出示當日國際線出發登機證；共掛須為相當頭等艙",
        "本人；依票種條款"
      ],
      [
        "商務艙升等及 O 艙",
        "會員頁註明升等不包含 Premier 館",
        "依其他獨立資格"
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
      ],
      [
        "Premier 票價條款",
        "https://www.vuela.aeromexico.com/familias-tarifarias/premier/"
      ],
      [
        "會員禮遇註6及升等限制",
        "https://www.aeromexico.com/es-gt/aeromexico-rewards/conoce"
      ],
      [
        "2026/12 公司公告 p74",
        "https://ir.aeromexico.com/static-files/ec236634-a1ec-4e26-8c48-8f055e7145a9#page=74"
      ]
    ],
    "loungeNote": "2026/9/1 起購買的墨西哥國內線 Premier、Premier One 各種 Básica、Clásica、Flex 皆不含艙等入場。獨立信用卡及天合聯盟資格依各計畫、館別。",
    "loungeReviewed": "2026-12-31"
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
        "SUMA 金卡、白金卡",
        "搭乘天合國際線或同日銜接國際線；出發或合格轉機的實際承運航司指定館",
        "1 人，Air Europa 專屬條款限同班 UX 實際執飛"
      ],
      [
        "天合聯盟 Elite Plus",
        "依聯盟國際線或同日轉接航班，純國內線僅限聯盟指定館；Air Europa 自身館頁列國際線或同日銜接",
        "1 人，同班機"
      ],
      [
        "商務艙",
        "合資格國內或國際出發及轉機指定館",
        "限本人"
      ]
    ],
    "loungeNote": "西班牙國內機場指定館一般限出發前 3 小時，延誤可延長。國際站依各館合約；Air Europa 館頁與一般 FAQ 的攜伴文字並不完全一致，以指定館較嚴格的承運條件為準。",
    "loungeSources": [
      [
        "貴賓室",
        "https://www.aireuropa.com/es/en/aea/aexperience/salas-vip.html"
      ],
      [
        "Air Europa · SUMA Gold",
        "https://www.aireuropa.com/es/en/aea/suma/our-program/cards-and-benefits/suma-gold.html"
      ],
      [
        "Air Europa · FAQ",
        "https://www.aireuropa.com/ch/en/aea/faq.html"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
      ],
      [
        "東航 · 東方小飛人禮遇",
        "https://ecactivity.ceair.com/UI/BASIS184/pc/index.html?id=3192"
      ]
    ],
    "loungeReviewed": "2026-12-31",
    "loungeNote": "限 MU 或 FM 銷售且由 MU 或 FM 實際執飛的當日出發航班，登入電子會員卡。終身／成就／恒久／一般白金適用白金規則，尊享／恒久／一般金銀各按其級別。東方小飛人須滿 2 歲、未滿 12 歲，依規註冊並出示電子會籍，與符合資格的會員搭同班機；2026/11/1 起依新版兒童規則。 中聯航 KN 當日出發（KN/KN、KN/MU 或 FM、MU 或 FM/KN）亦按東上聯條款，限始發站設有東航自營館兒童豁免。澳航合作中澳、新加坡–澳洲等指定航線，另依東航會員手冊澳航專屬條款。"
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
        "GarudaMiles Gold Privilege（付費方案）",
        "雅加達 CGK T3 或峇里島 DPS 國內／國際 Garuda Executive Lounge 5 次免費入場；不適用 Citilink 或非天合航空",
        "依所持付費方案，非一般金卡免費權益"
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
      ],
      [
        "GarudaMiles Gold Privilege",
        "https://www.garuda-indonesia.com/static/en/garudamiles/tentang-garudamiles/goldprivilege.html"
      ],
      [
        "GarudaMiles 會員權益對照",
        "https://www.garuda-indonesia.com/static/en/garudamiles/tentang-garudamiles/benefit-comparison.html?lang=en&loc=garuda&v=590d3082-5a6f-4375-af6a-2d25d0eceb83"
      ]
    ],
    "loungeReviewed": "2026-12-20",
    "loungeNote": "雅加達、峇里島兩站，白金卡持印尼鷹航機票可於起飛前 4 小時入場；搭其他天合聯盟成員航班依 Elite Plus 資格為起飛前 3 小時。搭 Citilink 或非天合聯盟航班不適用白金及 Gold Privilege 禮遇；國內 CGK／DPS 同班共掛可依實際航班判定。"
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
        "肯亞航空商務艙",
        "合格 KQ 航班使用指定館",
        "限本人"
      ],
      [
        "Asante Gold／Platinum、SkyTeam Elite Plus",
        "合格國際線；2025/4/1 起肯亞航空國內指定館亦適用",
        "Asante Gold／Platinum 1人；聯盟按同班規則"
      ],
      [
        "Asante 入門／Silver",
        "指定 Simba／Pride 付費入場享10%／最高15%優惠；依會員兌換條款",
        "按每人資格"
      ],
      [
        "Pride／Simba／Asante 付費入場",
        "0–3小時 USD40、3–6小時75、6–9小時110、9–12小時140",
        "2–12歲半價，未滿2歲免費"
      ],
      [
        "Msafiri 國內線付費",
        "NBO T1D，0–3小時 USD25；Elite Plus 額外邀賓優惠10美元",
        "2–12歲10美元，未滿2歲免費"
      ]
    ],
    "loungeSources": [
      [
        "奈洛比貴賓室",
        "https://www.kenya-airways.com/en-ae/experience/at-the-airport/lounge-services/"
      ],
      [
        "Asante · 會員分級",
        "https://asante.kenya-airways.com/pages/benefit"
      ],
      [
        "肯亞航空 · 報到與會員攜伴",
        "https://www.kenya-airways.com/en-za/book-manage/post-booking/check-in/"
      ]
    ],
    "loungeReviewed": "2026-12-31",
    "loungeNote": "付費館限 KQ、SkyTeam 及 KQ 夥伴航班旅客，依空位、不得轉讓／退款。NBO T1A Pride／Simba、T1C Asante、T1D Msafiri；VVIP 包厢另外收費。"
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
      ],
      [
        "大韓航空頭等艙",
        "頭等艙館；無頭等專館時使用 Prestige",
        "依適用館別／頭等條款"
      ],
      [
        "大韓航空 Prestige 商務艙",
        "Prestige Lounge；Select／Premium／Million Miler 乘坐大韓商務可使用指定更高級館（仁川、洛杉磯 Miler Club；紐約頭等館）",
        "單憑商務艙依館規"
      ],
      [
        "SKYPASS 會員哩程入場",
        "可兌換指定大韓直營 Prestige Lounge",
        "另扣哩程，需符合條件"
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
      ],
      [
        "Morning Calm 會員權益",
        "https://www.koreanair.com/contents/skypass/benefits/tier/morning-calm?hl=zh-hk"
      ]
    ],
    "loungeNote": "貴賓室使用限當日出發站，須出示登機證。Select、Premium、Million Miler 與天合 Elite Plus 依登機證上會員號碼判定，現場不可更換；未滿 2 歲嬰幼兒免費，滿 2 歲按成人條件計算。Morning Calm 可預約，仍依座位供應。",
    "loungeReviewed": "2026-12-31"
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
        "天合聯盟 Elite Plus（Cedar Miles Gold／Platinum 對應）",
        "合格國際航班及指定聯盟貴賓室，按最新聯盟出發／轉機規則",
        "同班1人"
      ],
      [
        "MEA 商務艙",
        "依當班邀請及指定館",
        "本人"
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
        "貝魯特機場 · 航空貴賓室",
        "https://beirutairport.gov.lb/_page.php?page_id=3"
      ],
      [
        "Cedar Miles 官網",
        "https://cedarmiles.mea.com.lb/"
      ],
      [
        "MEA 聯盟會員權益",
        "https://www.mea.com.lb/english/cedar-miles-pages/benefits/skyteam-benefits"
      ]
    ],
    "loungeNote": "BEY Cedar Lounge 位於離境免稅區上方二樓。Silver 的 Beirut Lounge 與 Cedar Lounge 不同，現行指定館請依航空通知；Cedar Miles 自有額外權益與聯盟權益不可混同。",
    "loungeReviewed": "2026-12-31"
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
        "SAS／天合合格當日出發；自營館家庭禮遇",
        "同班機 1 人，或最多 4 位直系家人（配偶、伴侶、父母、子女）"
      ],
      [
        "天合聯盟 Elite Plus",
        "合格當日出發航班，國內線依指定館",
        "1 人，同班機"
      ],
      [
        "商務艙／國內線 Premium",
        "SAS 合格艙等自營館；指定合作館依實際航班",
        "限本人"
      ],
      [
        "指定抵達館",
        "SAS 實際執飛：從亞洲或北美直接抵達的商務艙／金卡，或任何 SAS 航班抵達的鑽石卡",
        "依當地通關與館規"
      ],
      [
        "經濟艙／歐洲以外 Premium 加購",
        "指定 SAS 館，起飛前 3 小時；現場依空位",
        "每人付費，未滿 2 歲免費"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室",
        "https://www.flysas.com/en/travel-info/at-the-airport/lounges"
      ],
      [
        "SAS · 加購貴賓室",
        "https://www.flysas.com/en/travel-extras/lounge-access"
      ],
      [
        "SAS · 新航雙邊禮遇",
        "https://www.flysas.com/en/eurobonus/partners/airlines/singapore-airlines/"
      ]
    ],
    "loungeNote": "SAS 包機不適用；合作館的 Gold、Diamond、Elite Plus 搭 SAS 可帶 1 人，不直接套用自營館家庭規則。另與新航有雙邊 SilverKris 禮遇，EuroBonus 金／鑽石搭新航同班可帶 1 人。",
    "loungeReviewed": "2026-12-31"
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
        "合格國際線或銜接航班；純國內線限指定館",
        "1 人，同班機"
      ],
      [
        "商務艙",
        "布加勒斯特 OTP 等合格出發站憑艙等入場",
        "限本人"
      ]
    ],
    "loungeSources": [
      [
        "貴賓室",
        "https://www.tarom.ro/en/access-business-lounge/"
      ],
      [
        "TAROM · 貴賓室與天合國內線規則",
        "https://www.tarom.ro/en/access-business-lounge"
      ]
    ],
    "loungeNote": "2025/4/1 起天合指定國內線館適用 Elite Plus；一般出發入場限起飛前 3 小時，合格同日或 24 小時內銜接另依聯盟條款。",
    "loungeReviewed": "2026-12-31"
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
        "合格維珍／達美國際線，或依合作站別接受的航班；Clubhouse 與合作館的名單不同",
        "同班機 1 人"
      ],
      [
        "Upper Class／合格 Delta One",
        "指定 Clubhouse 憑艙等入場",
        "限本人"
      ],
      [
        "天合聯盟 Elite Plus",
        "希斯洛 T3 一般聯盟會籍使用 No1 Lounge；Clubhouse 須另符合指定維珍、達美、法荷等票種／會籍",
        "依指定館"
      ],
      [
        "經濟艙／Premium",
        "可預訂指定付費館，不代表可用 Clubhouse",
        "按每人付費"
      ]
    ],
    "loungeNote": "希斯洛與紐約 JFK Clubhouse 一般從起飛前 3 小時起入場；合格同日國際轉機須同一行程，館別及攜伴以各站資格表為準。倫敦夜航 Upper Class 抵達另有 Revivals。",
    "loungeSources": [
      [
        "希斯洛貴賓室",
        "https://www.virginatlantic.com/experience/upper-class/clubhouse-airport-lounges/london-heathrow-clubhouse"
      ],
      [
        "維珍 · 會員等級",
        "https://www.virginatlantic.com/en-US/flying-club/membership-tiers"
      ],
      [
        "維珍 · 貴賓室加購",
        "https://www.virginatlantic.com/experience/upgrades-and-extras/airport-lounges"
      ],
      [
        "維珍 · JFK Clubhouse",
        "https://www.virginatlantic.com/experience/upper-class/clubhouse-airport-lounges/new-york-jfk-clubhouse"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "廈門、福州、泉州、杭州、虹橋、天津、石家莊、南昌廈航集團自營貴賓室",
        "限本人"
      ],
      [
        "白鷺金卡",
        "廈航集團自營或簽約貴賓室",
        "限本人"
      ],
      [
        "白鷺白金卡",
        "廈航集團自營或簽約貴賓室",
        "當日同班1人"
      ],
      [
        "白鷺黑鑽卡",
        "廈航集團自營或簽約貴賓室",
        "當日同班2人"
      ]
    ],
    "loungeSources": [
      [
        "白鷺會員權益",
        "https://cdn-mfemas.xiamenair.com/cms_mobile/newMemberHandbook/fourth/two.html"
      ]
    ],
    "loungeReviewed": "2026-12-31",
    "loungeNote": "依白鷺會員手冊2026年7月版，限 MF／NS／RY 班號且由廈門、河北或江西航空實際執飛、當日出港航班；館別服務級距視站點條件。"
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
        "Alaska Lounge／Lounge+ 會員",
        "18歲以上會員，Alaska 自營館及 HNL Plumeria；Lounge+ 另享指定合作館。限 AS、HA、寰宇或合格夥伴當日登機證",
        "伴侶及未滿21歲子女，或最多2位熟識賓客；幼兒未滿2歲免費"
      ],
      [
        "Alaska／Hawaiian 付費或酬賓頭等／商務艙",
        "AS／HA 實際執飛當日至少一段2,000英里合格票（C/D/E/J/I），自營或 Plumeria；Club 49 赴經離阿拉斯加例外",
        "限本人"
      ],
      [
        "短程／U艙升等",
        "美加墨 AS 升等U艙不含免費館；短程付費或酬賓合格頭等、升等可購USD40單次券",
        "每人1券"
      ],
      [
        "其他寰宇藍寶石、綠寶石",
        "持國泰、日航等計畫會籍，合格航班包含國內；報到前須登錄具資格會籍號碼",
        "1人"
      ],
      [
        "Atmos Gold／Platinum／Titanium",
        "寰宇航班往返美加墨以外地點",
        "1人"
      ],
      [
        "AAdvantage 藍寶石、綠寶石",
        "寰宇航班往返美加墨及加勒比地區以外（墨西哥城例外）",
        "1人"
      ],
      [
        "其他寰宇合資格國際頭等或商務艙",
        "至少一國際段且頭等或商務票須在該國際段；美航指定 JFK–LAX／SFO 頭等另有例外",
        "國際頭等1人；商務本人"
      ],
      [
        "Admirals Club／Citi Executive 主卡、ConciergeKey",
        "合格 AA／AS／HA 銷售且執飛；Citi Executive 附卡不適用，單人資格會籍亦不適用",
        "配偶／伴侶與未滿18歲子女或2位賓客"
      ],
      [
        "Atmos Summit／Business 單日券",
        "Alaska Lounge，不含 HNL Plumeria；一般單次券按指定出發館及3小時限制",
        "一人一券"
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
    "loungeNote": "Alaska Lounge 須在報到前附上符合資格的會籍號碼，單憑會籍卡不足。付費會員的額外同行券優惠USD40，合作館限制各異。",
    "loungeReviewed": "2026-12-31"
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
        "Admirals Club 年費／終身會籍、Citi Executive 主卡、ConciergeKey、合格 AirPass",
        "美航、寰宇一家或愛爾蘭航空銷售或執飛之合資格當日出發／抵達，另依夥伴館承運限制",
        "配偶／伴侶及未滿18歲子女，或最多2位賓客"
      ],
      [
        "國際頭等／商務艙及指定 Flagship 跨洲、夏威夷",
        "合資格美航／寰宇／愛爾蘭航空航線；Admirals Club 涵蓋含加拿大、加勒比、中美洲、墨西哥等指定國際線；Flagship 航線清單另有較窄限制",
        "國際頭等1人；其他合格艙等本人"
      ],
      [
        "AAdvantage Platinum、Platinum Pro、Executive Platinum",
        "Admirals Club：合格指定國際線，含美加、美墨等；Flagship：合格長程國際線，美國往返亞洲、澳洲、歐洲、中東、紐西蘭及指定南美航線",
        "1人，搭合格寰宇航班"
      ],
      [
        "Atmos Gold、Platinum、Titanium",
        "Admirals Club：美國往返亞洲、澳洲、中美洲、歐洲、紐西蘭或南美洲及指定 Flagship 跨洲；Flagship 依其較窄長程國際線資格",
        "1人"
      ],
      [
        "其他寰宇藍寶石、綠寶石（不含 AAdvantage／Atmos）",
        "合資格聯盟銷售且執飛航班，含國內線；Admirals Club 或 Flagship 依館規",
        "1人"
      ],
      [
        "ConciergeKey（Flagship）",
        "當日 AA／寰宇／愛爾蘭航空銷售且實際執飛合格航班",
        "配偶／伴侶及未滿18歲子女，或2人"
      ],
      [
        "Admirals Club 單日券",
        "合格航班，USD79 或7,900哩，依空位",
        "按單日券規則"
      ],
      [
        "Flagship 單次券",
        "指定館現場 USD150 或15,000哩；限購買當日該館一次、購買者須滿21歲",
        "限本人"
      ],
      [
        "Flagship Dining",
        "限指定 Flagship First、Business Plus 或表列 Business 合格航班",
        "依餐廳資格，不等於一般 Flagship 入場"
      ]
    ],
    "loungeSources": [
      [
        "Admirals Club",
        "https://www.aa.com/web/i18n/travel-info/clubs/admirals-club-access.html"
      ],
      [
        "美航 · Flagship 入場",
        "https://www.aa.com/web/i18n/travel-info/clubs/flagship-lounge.html"
      ],
      [
        "美航 · 會員號碼公告",
        "https://www.aa.com/pubcontent/en_US/aadvantage-program/aadvantage-program-updates.html"
      ]
    ],
    "loungeNote": "會籍須於訂位紀錄登錄符合資格的號碼並顯示於登機證；近期美航公告不接受單獨出示會籍卡取代。Admirals Club 國際艙等／AAdvantage 赴加拿大、加勒比或墨西哥若由阿拉斯加實際執飛不適用；出發／抵達在到訪前後24小時。Flagship 國際線不含玻利維亞、哥倫比亞、厄瓜多、蓋亞那、秘魯、蘇利南、委內瑞拉；同日或次日06:00前。持會員、艙等及單次券的兒童規則互有不同。",
    "loungeReviewed": "2026-12-31"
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
        "FJ 班號且自營國際線，楠迪 Premier 或指定商務艙館",
        "限本人"
      ],
      [
        "AAdvantage Platinum、Platinum Pro、Executive Platinum",
        "2025/4/1 起 Fiji Airways 加入 AAdvantage；搭合資格國際航班使用指定館",
        "依寰宇及當班館規"
      ],
      [
        "寰宇藍寶石、綠寶石",
        "寰宇成員銷售且執飛的合格航班；綠寶石可入指定頭等艙館",
        "1人，亦須搭乘聯盟合格航班"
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
      ],
      [
        "美航 · Fiji Airways 現行會籍禮遇",
        "https://www.aa.com/web/i18n/travel-info/partner-airlines/fiji-airways.html"
      ],
      [
        "美航 · 加入 AAdvantage 公告",
        "https://news.aa.com/news/news-details/2025/American-Airlines-expands-its-AAdvantage-partnerships-as-Fiji-Airways-joins-the-award-winning-travel-rewards-program-AADV-03/default.aspx"
      ]
    ],
    "loungeReviewed": "2026-12-31",
    "loungeNote": "Fiji Airways 2025/4/1 起為寰宇正式成員；舊 oneworld connect Tabua 規則不可直接套用現行制度。獨立付費 Tabua Club 新方案以合約為準。"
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
    "venue": "赫爾辛基自營及全球指定合作貴賓室",
    "loungeRows": [
      [
        "Finnair Plus 金卡",
        "HEL 申根或非申根 Business Lounge；AY 班號共掛亦可按自有會員禮遇入場",
        "1人及未滿18歲子女"
      ],
      [
        "Finnair Plus Platinum",
        "HEL Platinum Corner／Platinum Wing，或 Business Lounge",
        "1人及未滿18歲子女"
      ],
      [
        "Finnair Plus Platinum Lumo",
        "HEL Platinum Corner／Platinum Wing，或 Business Lounge",
        "4人及未滿18歲子女"
      ],
      [
        "寰宇綠寶石／藍寶石",
        "綠寶石可用 Platinum Corner／Wing，藍寶石用 Business Lounge；合格航班",
        "1人"
      ],
      [
        "商務艙 Classic／Flex／Saver",
        "Saver 僅日本出發至歐洲的合格行程，HEL Business Lounge",
        "限本人"
      ],
      [
        "Business Light／一般票價及Silver",
        "不含一般免費館；可加購 Business Lounge，Silver 數位通路享折扣；起飛前3小時",
        "按人購買"
      ],
      [
        "Platinum Corner 加購升級",
        "持 Classic／Flex／Saver 或 Finnair Plus Gold 可於館櫃檯加購：成人EUR30或4,800 Avios，兒童EUR15或2,400 Avios；非申根 Platinum Wing 不出售",
        "按人購買"
      ]
    ],
    "loungeSources": [
      [
        "赫爾辛基貴賓室",
        "https://www.finnair.com/en/smooth-travelling-at-helsinki-airport/finnair-lounges-at-helsinki-airport"
      ],
      [
        "芬航全球合作貴賓室及攜伴條款",
        "https://www.finnair.com/en/smooth-travelling-at-helsinki-airport/lounges-around-the-world"
      ]
    ],
    "loungeReviewed": "2026-12-31",
    "loungeNote": "所有聯盟會員賓客皆須搭乘 AY 或寰宇成員銷售且執飛航班，與會員在同一申根／非申根區域出發及一起進入；未滿2歲免費，未滿18歲須成人陪同。自有 Gold／Platinum／Lumo 可搭 AY 銷售的非寰宇共掛航班入 HEL 自營館。 外站合作館限芬航實際承運及AY行銷等指定條件，通常最多3小時；JFK／DOH每人只可帶1位同行（含子女）。另有單艙等航點限制、特定館分流，請切換各地貴賓室。"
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
        "Lounge／Lounge+ 在 Plumeria 須持當日 Alaska 或 Hawaiian 出發登機證（館別專屬條款）；其他 Alaska Lounges 另適用指定聯盟與夥伴",
        "配偶或伴侶及未滿 21 歲子女，或 2 位旅客"
      ],
      [
        "付費或酬賓頭等／商務",
        "AS／HA 實際執飛同日至少一段2,000哩；孤立島際線不符。Club49 特定阿拉斯加航段例外",
        "本人"
      ],
      [
        "Atmos Gold／Platinum／Titanium",
        "搭 oneworld 航班往返美／加／墨以外目的地，含經濟艙；聯盟及指定館例外",
        "1位聯盟合格旅客"
      ],
      [
        "短程頭等或指定升等（U）",
        "無合格長程航段不自動免費；AS 指定單次券 USD40",
        "依個人／館別"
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
      ],
      [
        "Hawaiian · Atmos 與 oneworld",
        "https://www.hawaiianairlines.com/content/partners/oneworld"
      ],
      [
        "HNL 館別專屬條款",
        "https://www.hawaiianairlines.com/content/airport-lounge/location-and-hours"
      ]
    ],
    "loungeNote": "Alaska Lounge／Lounge+ 會員可帶配偶/伴侶及未滿21歲子女，或2名旅客；未滿2歲免收，額外旅客單次USD40依館別。一律以當日合格登機證為準。Premier Club 與 Plumeria 及 Alaska Lounge 是不同館型。",
    "loungeReviewed": "2026-12-31"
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
        "Iberia Club Oro",
        "Iberia 集團執飛或 Iberia 銷售；非 oneworld 執飛限集團有營運的機場",
        "1位合格當日旅客；集團執飛另可帶未滿18歲子女"
      ],
      [
        "Platino／Platino Prime／Infinita",
        "Iberia 集團執飛或 Iberia 銷售；Vueling MAD／BCN特定自營航班",
        "1位；集團執飛另可帶同行子女；VY同行須同班"
      ],
      [
        "Infinita Prime",
        "IB 銷售且集團執飛最多4位，IB 銷售非聯盟執飛1位",
        "集團執飛同行子女可依館規；指定 Vueling 自營航班1位同班"
      ],
      [
        "商務艙",
        "合格 Iberia 商務艙出發",
        "本人"
      ],
      [
        "MAD T4 Emerald Lounge Sorolla",
        "Platino／Platino Prime／Infinita／Infinita Prime／Singular，中短程 H/J/K/M 登機門",
        "依實際館規"
      ],
      [
        "寰宇一家 Sapphire／Emerald",
        "依聯盟合格航班及指定館",
        "1位"
      ]
    ],
    "loungeNote": "各館攜伴及兒童政策可異；LEVEL 航班排除個別 Iberia 會員權益，不能將 Sorolla 當作所有 Emerald 會員皆可用。",
    "loungeSources": [
      [
        "金卡貴賓室",
        "https://www.iberia.com/gb/iberia-club/gold/"
      ],
      [
        "Platino Prime",
        "https://www.iberia.com/us/en/iberia-club/platino-prime/"
      ],
      [
        "Platino",
        "https://www.iberia.com/qa/iberia-club/platinum/"
      ],
      [
        "Infinita",
        "https://www.iberia.com/cl/en/iberia-club/infinita/"
      ],
      [
        "Infinita Prime",
        "https://www.iberia.com/fi/en/iberia-club/infinita-prime/"
      ],
      [
        "Sorolla 2026/9 開幕",
        "https://grupo.iberia.com/news/08092026/iberia-elevates-the-premium-experience-with-the-opening-of-the-emerald-lounge-sorolla"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
    "loungeNote": "一般限出發當日、預定起飛前 3 小時入場，轉機看下一班航班。商務套房旅客及 Enrich 白金會員轉機不受此時限，抵達時可短暫使用一次；不得過夜。現場購券時，2 至 12 歲兒童半價，未滿 2 歲由合格成人陪同免費。符合資格的寰宇一家頭等／商務艙、共掛及聯營夥伴旅客可依指定館規使用。",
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
        "限阿曼航空國際線指定商務艙館；馬斯喀特起飛前3小時；薩拉拉及海塞卜純國內經濟艙不適用",
        "限本人"
      ],
      [
        "Sindbad 金卡",
        "寰宇藍寶石；阿曼航空國際線或符合國際接國內雙段皆 WY 執飛，MCT 前3小時",
        "聯盟合格航班1人"
      ],
      [
        "商務艙／Business Studio",
        "憑合格票種使用指定館；MCT Business Studio 專用館另有門檻",
        "限本人"
      ],
      [
        "Sindbad 哩程兌換",
        "MCT 商務館8,000哩、SLL商務館3,500哩、BKK商務館5,100哩；兌換當日單次有效，不可退回",
        "本人或依兌換規則"
      ]
    ],
    "loungeNote": "銀／金卡搭純阿曼國內線僅商務艙可使用，經濟艙國際／國內銜接雙段均須 WY 實際執飛；員工 AD/ID 票不適用。MCT 經濟艙會籍入場逾3小時另付費。",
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
    "loungeReviewed": "2026-12-31"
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
        "Safar Flyer Gold／Platinum／Ambassador",
        "摩洛哥皇家航空自營及指定合作館；Safar Flyer 禮遇限 AT 銷售且執飛",
        "Gold／Platinum 1人；Ambassador 依身分"
      ],
      [
        "商務艙",
        "AT 商務艙出發登機證",
        "本人"
      ],
      [
        "寰宇一家 Sapphire／Emerald",
        "聯盟銷售且執飛的合資格航班，商務館；Emerald 另可用頭等館（依聯盟例外）",
        "1位合資格旅客"
      ]
    ],
    "loungeNote": "皇家航空本身攜伴與 oneworld 夥伴規則分開適用。",
    "loungeSources": [
      [
        "貴賓室與同行者",
        "https://www.royalairmaroc.com/lr-en/access-to-lounge-areas"
      ],
      [
        "Royal Air Maroc 自營館",
        "https://www.royalairmaroc.com/ma-en/royal-air-maroc-lounges"
      ],
      [
        "Safar Flyer Platinum 條款",
        "https://www.royalairmaroc.com/ca-en/platinum-benefits"
      ],
      [
        "聯盟館別",
        "https://www.royalairmaroc.com/jo-en/our-oneworld-partner-lounges"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "搭乘合格約航航班可用 1,500 哩兌換 Crown Lounge 或依規付費",
        "限兌換者"
      ],
      [
        "Royal Club 金卡、白金卡",
        "憑合格會籍入場",
        "1 人"
      ],
      [
        "商務艙",
        "憑合格艙等入場",
        "限本人"
      ],
      [
        "指定信用卡／自費",
        "依館方方案及信用卡計畫條件",
        "按各方案"
      ]
    ],
    "loungeSources": [
      [
        "安曼貴賓室",
        "https://www.rj.com/en/fly-rj/crown-class/crown-lounge"
      ],
      [
        "約航 · Crown Lounge",
        "https://rjprod-cd.rj.com/en/fly-rj/crown-class/crown-lounge"
      ],
      [
        "約航 · Silver Jay",
        "https://rjprod-cd.rj.com/en/royal-club/welcome-to-royal-club/silver-jay"
      ],
      [
        "約航 · Gold Sparrow",
        "https://rjprod-cd.rj.com/en/royal-club/welcome-to-royal-club/gold-sparrow"
      ]
    ],
    "loungeNote": "安曼 Crown Lounge 商務艙可在起飛前 6 小時內使用，其他艙等限起飛前 3 小時。2027/1/4 起，單憑 Royal Club Gold Sparrow 搭英航實際執飛航班不享 Sapphire 專屬禮遇。",
    "loungeReviewed": "2026-12-31"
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
      ],
      [
        "FlySmiLes 銀卡（指定聯名卡）",
        "官方會員表列本人免費入場，屬航司／聯名卡特別權益，非寰宇聯盟銀卡；適用館及券依聯名卡條件",
        "限本人"
      ],
      [
        "合格頭等艙／商務艙",
        "寰宇成員銷售且執飛的合資格航班，指定對應館",
        "頭等 1 人；商務本人"
      ]
    ],
    "loungeNote": "會籍攜伴雙方均須搭乘寰宇一家成員銷售且執飛的合格航班，通則不要求同班。銀卡聯名權益不能推定在所有聯盟站通用。卡達 Premium 館非僅憑會籍可用，澳航國內商務館非藍寶石資格。",
    "loungeSources": [
      [
        "聯盟貴賓室",
        "https://www.srilankan.com/en_uk/oneworld/ffp-lounge-access"
      ],
      [
        "斯航 · 聯盟與各級會員表",
        "https://www.srilankan.com/ja_jp/oneworld/frequent-flyer-benefits"
      ],
      [
        "斯航 · 聯名卡貴賓室券公告",
        "https://www.srilankan.com/en_uk/corporate/news-details/579"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "預訂 BR／B7 班號並搭乘長榮／立榮自營國際線，桃園 The Club、高雄或曼谷不限艙等，其他外站限豪經艙票或已用哩程／電子憑證確認升等",
        "限本人"
      ],
      [
        "無限萬哩遊金卡",
        "符合上述航班條件的指定館",
        "1 人同班機；桃園、高雄另含未滿 12 歲孩童，其他站孩童計入名額"
      ],
      [
        "無限萬哩遊鑽石卡",
        "符合上述航班條件的指定館，洛杉磯與巴黎另限 1 位",
        "2 人同班機；桃園、高雄另含未滿 12 歲孩童，其他站孩童計入名額"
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
    "loungeNote": "華夏自家會籍待遇限華航或華信自營國際航班，與他航共用班號不適用；不直接適用台灣國內線。華夏卡本人可於桃園、高雄、曼谷、成田、舊金山指定華航自營館以 5,000 哩兌商務區；金卡以上可扣哩另邀同行（商務區每人 5,000 哩；翡翠及晶鑽卡專屬區每人 10,000 哩），當天申請視容量，會員與賓客均須搭當日華航或華信自營國際線，未滿 2 歲嬰兒免扣哩。",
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
        "限 NH 班號且由 AIRDO 實際執飛的日本國內航班；依會員及出發站可用 ANA LOUNGE／合格共用館",
        "合格會員可攜 1 人；未滿 2 歲不計"
      ],
      [
        "ANA SUITE LOUNGE 使用券",
        "符合 NH 共掛及各出發站條件可用指定館；ANA ARRIVAL LOUNGE 例外限 ANA 集團實際執飛",
        "按券及會籍"
      ],
      [
        "HD 自售班號",
        "單憑此班號或航空公司自身會籍不享上述 ANA 禮遇",
        "不適用"
      ]
    ],
    "loungeNote": "須完成報到、當日出發；若共掛航班由沒有 ANA 貴賓室的航廈出發則不適用。名古屋中部國內共用館 2026/9/7 起改 Plaza Premium。ANA 自售付費貴賓室服務限 ANA 實際執飛。",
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
    "loungeReviewed": "2026-12-31"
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
        "限 NH 班號且由 Solaseed Air 實際執飛的日本國內航班；依會員及出發站可用 ANA LOUNGE／合格共用館",
        "合格會員可攜 1 人；未滿 2 歲不計"
      ],
      [
        "ANA SUITE LOUNGE 使用券",
        "符合 NH 共掛及各出發站條件可用指定館；ANA ARRIVAL LOUNGE 例外限 ANA 集團實際執飛",
        "按券及會籍"
      ],
      [
        "6J 自售班號",
        "單憑此班號或航空公司自身會籍不享上述 ANA 禮遇",
        "不適用"
      ]
    ],
    "loungeNote": "須完成報到、當日出發；若共掛航班由沒有 ANA 貴賓室的航廈出發則不適用。名古屋中部國內共用館 2026/9/7 起改 Plaza Premium。ANA 自售付費貴賓室服務限 ANA 實際執飛。",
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
    "loungeReviewed": "2026-12-31"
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
        "MUC/FRA 漢莎商務館：101票號 Air Dolomiti 商務票，或 UA/AC/NH 星盟金卡；不含 Senator／頭等館。",
        "同班機 1 人"
      ],
      [
        "多洛米蒂航空商務艙",
        "Business Lounge，票號須以 101 開頭",
        "僅本人"
      ],
      [
        "Miles & More Frequent Traveller",
        "MUC/FRA/MXP 漢莎商務館；其他站 FTL 不適用",
        "本人"
      ],
      [
        "Miles & More Senator",
        "MUC/FRA 商務或 Senator 館；其他合資格站指定館",
        "漢莎 MUC/FRA/MXP 1 同班及未滿18歲子女；簽約館1 同班"
      ],
      [
        "HON Circle",
        "FRA 商務、Senator、頭等館；其他合資格站指定館",
        "漢莎 MUC/FRA/MXP 1 同班及配偶／伴侶、未滿18歲子女；簽約館1 同班"
      ],
      [
        "FRA 接駁漢莎頭等艙",
        "下一段 Lufthansa First，搭 Air Dolomiti 接駁，可用 First Class Terminal 或 T1 A/B 頭等館",
        "依頭等規則"
      ],
      [
        "MIL MXP",
        "僅 LH／UA／AC／NH 核發星盟金卡的合資格乘客用漢莎館；FTL 搭 Air Dolomiti 亦可",
        "合資格星盟金卡同班1人"
      ]
    ],
    "loungeSources": [
      [
        "各機場貴賓室例外",
        "https://www.airdolomiti.eu/services/lounges"
      ]
    ],
    "loungeNote": "需持當日 Air Dolomiti 實際執飛航班登機證，包機不適用。其他機場一般 HON、SEN、星盟金及商務艙可使用指定館；嬰兒不佔同行名額。MUC 另列 ITA VOLARE Premium、Executive、Executive per sempre（需核對有效會籍及當日適用）。Genoa 自2025/6/1整修暫停，Verona 2026/3/1重開。",
    "loungeReviewed": "2026-12-31"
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
        "合格 KLM／KLM Cityhopper 或天合航班，依出發區使用 Crown／指定館",
        "1 人，同班機"
      ],
      [
        "Flying Blue Ultimate",
        "KLM／法航自營館依計畫與條件",
        "最多 8 人，同班機"
      ],
      [
        "商務艙 Standard、Flex",
        "票價含本人入場，依出發區選館；Business Light 不含一般免費館",
        "限本人"
      ],
      [
        "天合聯盟 Elite Plus",
        "合格聯盟國際線、轉機或指定國內線，依館資格",
        "1 人，同班機"
      ]
    ],
    "loungeSources": [
      [
        "皇冠貴賓室",
        "https://www.klm.com/information/airport/crown-lounges"
      ],
      [
        "KLM · 全球貴賓室",
        "https://www.klm.com/information/airport/worldwide-lounges"
      ],
      [
        "KLM · Flying Blue",
        "https://www.klm.com/information/flying-blue/status-and-xp"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "現行國內櫻花館使用券：2026年度活動6次（至2027/3/31），2027年度活動3次；不含共用館",
        "現行本人"
      ],
      [
        "JMB Sapphire／JGC",
        "持合格 JL 班號，設有適用館的機場",
        "櫻花館1人；另可用哩程券帶第2、3位"
      ],
      [
        "JMB Diamond／JGC Premier",
        "指定 Diamond Premier 或櫻花館，持合格 JL 班號",
        "1人；櫻花館另可用券帶第2、3位"
      ]
    ],
    "loungeNote": "限 JL 集團合資格班號；僅出發、不得重複計算 FLY ON 與 JGC，國內線未滿3歲不計同行名額。札幌丘珠與新千歲不同機場。預計2027/6起統一e券，每人扣1張、每次最多4張，國內／國際 Sakura 可用，海外合作館及頭等／Diamond Premier 不適用；部分活動券不含國內共用館。確切生效日待公告。",
    "loungeSources": [
      [
        "日航國內線入場資格",
        "https://www.jal.co.jp/jp/ja/dom/service/lounge/member/index.html"
      ],
      [
        "機場貴賓室一覽",
        "https://www.jal.co.jp/ja-tw/jal-experience-dom/lounge/features.html"
      ],
      [
        "JAL FLY ON 貴賓室禮遇",
        "https://www.jal.co.jp/jp/ja/jalmile/flyon/status-service/lounge/"
      ],
      [
        "2027 e券改制公告",
        "https://www.jal.co.jp/jp/ja/info/2026/jmb/lounge_coupon/"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "現行國內櫻花館使用券：2026年度活動6次（至2027/3/31），2027年度活動3次；不含共用館",
        "現行本人"
      ],
      [
        "JMB Sapphire／JGC",
        "持合格 JL 班號，設有適用館的機場",
        "櫻花館1人；另可用哩程券帶第2、3位"
      ],
      [
        "JMB Diamond／JGC Premier",
        "指定 Diamond Premier 或櫻花館，持合格 JL 班號",
        "1人；櫻花館另可用券帶第2、3位"
      ]
    ],
    "loungeNote": "限 JL 集團合資格班號；僅出發、不得重複計算 FLY ON 與 JGC，國內線未滿3歲不計同行名額。札幌丘珠與新千歲不同機場。預計2027/6起統一e券，每人扣1張、每次最多4張，國內／國際 Sakura 可用，海外合作館及頭等／Diamond Premier 不適用；部分活動券不含國內共用館。確切生效日待公告。",
    "loungeSources": [
      [
        "日航國內線入場資格",
        "https://www.jal.co.jp/jp/ja/dom/service/lounge/member/index.html"
      ],
      [
        "機場貴賓室一覽",
        "https://www.jal.co.jp/ja-tw/jal-experience-dom/lounge/features.html"
      ],
      [
        "JAL FLY ON 貴賓室禮遇",
        "https://www.jal.co.jp/jp/ja/jalmile/flyon/status-service/lounge/"
      ],
      [
        "2027 e券改制公告",
        "https://www.jal.co.jp/jp/ja/info/2026/jmb/lounge_coupon/"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "當日合資格 QF 或澳洲國內 JQ 航班及指定夥伴；同行者須搭乘當日合資格航班",
        "1 位成人；兒童依館規"
      ],
      [
        "Flexible 會籍",
        "限澳航自營指定館，不含一般合作館；合格 QF／JQ 航班",
        "無成人攜伴；4–17 歲最多 2 位，0–3 歲免費"
      ]
    ],
    "loungeSources": [
      [
        "Qantas Club",
        "https://www.qantas.com/en-tw/at-the-airport/lounges/qantas-club/access"
      ],
      [
        "澳航 · Qantas Club 入場",
        "https://www.qantas.com/en-au/at-the-airport/lounges/qantas-club/access"
      ],
      [
        "澳航 · Flexible 2026/7/1 起條款",
        "https://www.qantas.com/en-au/at-the-airport/lounges/qantas-club/flexible-membership-terms-post-jul-2026"
      ]
    ],
    "loungeNote": "Flexible 規則自 2026/7/1 更新。合作館及國際線地點另依澳航表列資格。",
    "loungeReviewed": "2026-12-31"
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
    "loungeNote": "限南航銷售且實際執飛之合資格航班，同行者須當日搭乘南航航班，並與會員同時入場；銀卡本人、金卡 1 人、鉑金 2 人。",
    "loungeSources": [
      [
        "會員貴賓室權益",
        "https://www.csair.com/newh5/en/membermanual/level/benefits/"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "金鵬白金卡／金卡",
        "購買金鵬成員航空實際執飛航班且持有效會籍；依自營與簽約站別",
        "白金2位、金卡1位同行程旅客；自營館可要求同日同班"
      ],
      [
        "金鵬銀卡",
        "部分指定航司與自營／冠名館依規則，本人",
        "限本人"
      ],
      [
        "合格公務艙",
        "指定自營或簽約館，依出港票種與當班邀請",
        "依館規"
      ]
    ],
    "loungeNote": "自2025/4/15起原則使用電子會籍卡，舊實體卡有效期間仍可使用；出示登機證及同名有效會籍。桃園站環亞茶嶼軒A區或山雲軒A1區，銀卡資格仍依當班。",
    "loungeSources": [
      [
        "合作貴賓室",
        "https://www.hainanairlines.com/HUPortal/dyn/portal/DisplayPage?COUNTRY_SITE=TW&LANGUAGE=TW&PAGE=AIST&SITE=CBHZCBHZ"
      ],
      [
        "海航 · 金鵬會員權益",
        "https://m.hnair.com/cms/hysc/bzfw/zxyhfw/"
      ],
      [
        "海航 · 自營與冠名貴賓室",
        "https://www.hnair.com/dachenghaihang/gbxxs/jnqtdqxxs/"
      ],
      [
        "金鵬 · 電子卡公告",
        "https://ffp.hnair.com/FFPClub/cn/jpjh/jlbxw/xwgg/202503/t20250321_74043.html"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
        "Low Fare／Value Pack Lite／Value Pack／Premium Flex",
        "機票本身無一般免費貴賓室；亞航 X Premium Flatbed 不提供於 AK",
        "不適用"
      ],
      [
        "合資格 Tune Protect Delay Lounge Pass",
        "限保險明列本服務的產品；獨立登記碼，原訂起飛至少3小時前註冊（明訂自動登記的產品例外）；起飛前24小時內公布且延誤至少2小時",
        "每人獨立券，不可轉讓"
      ]
    ],
    "loungeNote": "符合條件由系統發送 LoungeKey QR，單次使用，發券起30天有效，可於參與館依館規使用。取消、改期非合格延誤，改航班須重登記；不得以自費入場求補償。亞航 X Premium Flatbed 指定 KUL／MEL 館不屬 AK 禮遇。",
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
      ],
      [
        "AirAsia · 座位與 Flatbed 適用航司",
        "https://support.airasia.com/s/article/All-You-Need-To-Know-About-Our-Seat-Policy?language=zh_TW"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
      ],
      [
        "宿霧航空 · 票價組合",
        "https://help.cebupacificair.com/article/cebu-pacific-fare-bundles-120434"
      ]
    ],
    "loungeReviewed": "2026-12-31",
    "loungeNote": "GO Basic／GO Easy／GO Flexi 票價組合未列一般免費館；機場另售環亞入場不等同航空權益。桃園出境須核對實際航廈。"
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
        "限越捷執飛的越南國內航班，機場須提供服務；完成 SkyJoy eKYC、訂位填會員號碼，入場出示登機證及 App",
        "未列明"
      ],
      [
        "SkyBoss、Business",
        "可在提供服務的機場於起飛前 3 小時內使用指定貴賓室；泰國國內線不適用",
        "依票種、航線及指定優惠"
      ],
      [
        "SkyJoy Lounge Privilege Package（Red、Silver、Gold）",
        "以 SkyPoint 兌換後 30 天內啟用；限越捷實際執飛越南國內線，起飛前 3 小時，權益至啟用當日 23:59。須完成身分驗證並錄入會員號碼、出生日期",
        "僅啟用者本人；不可轉讓或退款"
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
      ],
      [
        "SkyJoy 機場會員權益操作",
        "https://skyjoy.vietjetair.com/en/guide-to-airport-priority-perks-for-skyjoy-members/"
      ],
      [
        "SkyJoy 2026/11/27 貴賓室兌換方案",
        "https://skyjoy.vietjetair.com/en/lounge-privileges-a-first-class-start-to-your-journey/"
      ],
      [
        "越捷官方貴賓室名單",
        "https://www1.vietjetair.com/en/pages/luxury-service-1689910019892/luxury-lounge-1607076580222"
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
    "loungeReviewed": "2026-12-31",
    "loungeNote": "Basic／Regular／Plus／Family Plus／Flexi Plus 官方票價均未列免費館；Fast Track 不等於貴賓室。指定機場可依館方條件另購。"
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
        "Inclusive Plus（原 FLEXI）",
        "英國 BHX／BRS／EDI／JER／LGW 北航廈／LTN／MAN T2／STN 指定館起飛前最多 3 小時；MXP T2、LIN 登機前最多 2 小時；TLS 限 ORY、LYS 航線，NCE 限 ORY 航線，登機前 2 小時",
        "限持該票本人"
      ],
      [
        "其他票價／easyJet Plus",
        "可自費加購指定館，Plus 本身不包含一般免費入場",
        "每人付費"
      ]
    ],
    "loungeNote": "Inclusive Plus 僅於出發前 3 個月內經旅行通路販售，受航班與館內容量限制；未使用不得退費。憑本人登機證。",
    "loungeSources": [
      [
        "票價與貴賓室",
        "https://www.easyjet.com/en/help/booking-and-check-in/our-routes-fares-and-products"
      ]
    ],
    "loungeReviewed": "2026-12-31"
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
    "loungeNote": "奧斯汀、納許維爾預計 2027 年末開業，巴爾的摩與檀香山預計 2028 年，丹佛預計 2029 年；整體至少規劃 11 間。2027 年將推出 Chase 發行的高階 Rapid Rewards 信用卡提供入場資格；完整條款尚未公布。",
    "loungeSources": [
      [
        "貴賓室計畫",
        "https://newsroom.southwest.com/news-and-stories/news-release/southwest-icon-lounge-is-denver-bound-planned-as-the-largest-airline-lounge-in-t-MCGMSAXEFS7JFA5LQCG4GBNJ6WMY"
      ],
      [
        "貴賓室計畫",
        "https://newsroom.southwest.com/news-and-stories/news-release/southwest-airlines-first-ever-lounges-to-debut-in-austin-baltimore-honolulu-and-MCITWQHOTTAVHDDKZ2TMPZFYBAGE"
      ]
    ],
    "loungeReviewed": "2026-12-31"
  }
};
