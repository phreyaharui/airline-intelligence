// Representative fare examples and access conditions for airlines outside the full tier tables.
const serviceNotes = {
 "NX": {
  "summary": [
   "澳門航空一般經濟艙",
   "1 件 7 kg",
   "另可帶 1 件隨身小包，登機箱 56 × 36 × 23 cm 內",
   "1 件 32 kg",
   "飛悅經濟艙改為 2 件合計 50 kg，每件至多 32 kg。限適用計件制的票價。"
  ],
  "access": "商務艙可用澳門航空自營館，會員及其他票種請核對當班邀請。",
  "warning": "手提額度為通路資料",
  "bagSources": [
   [
    "澳門機場 · 託運",
    "https://www.macau-airport.com/zh/media-centre/news/news-details/32326"
   ],
   [
    "山富旅遊 · 手提參考",
    "https://www.travel4u.com.tw/flight/airline/NX/"
   ]
  ],
  "loungeSources": [
   [
    "澳門機場 · 貴賓室",
    "https://www.macau-airport.com/zh/lounge-details"
   ]
  ]
 },
 "HX": {
  "summary": [
   "香港至第 1、2 區的 Main 經濟艙",
   "1 件 7 kg",
   "大型登機行李限 1 件",
   "1 件 23 kg",
   "同區段 FlexiPlus 可託運 2 件，每件 23 kg。其他區域另查。"
  ],
  "access": "港航商務艙（不含非自願升等）、金鵬俱樂部白金、金、銀卡旅客可用。須持當日登機證。",
  "bagSources": [
   [
    "行李 · content.hongkongairlines.com",
    "https://content.hongkongairlines.com/en_CA/valueadd/Fare_Options"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · content.hongkongairlines.com",
    "https://content.hongkongairlines.com/en_HK/airport-information/hong-kong/lounge"
   ]
  ]
 },
 "HB": {
  "summary": [
   "大灣區航空 GO GO 系列",
   "1 件 7 kg",
   "另可帶 1 件小型隨身物品",
   "依票種",
   "GO GO Promo 不含託運。GO GO 為 1 件 20 kg，Value GO 為 2 件合計 30 kg，Flex GO 為 2 件合計 40 kg。"
  ],
  "access": "香港機場另有自費貴賓室，部分位於第一航廈。請先確認出境後可抵達的區域，再向館方預訂。 這是機場另售的服務，未確認有航空公司提供的免費入場權益。",
  "label": "機場另購",
  "bagSources": [
   [
    "行李 · greaterbay-airlines.com",
    "https://www.greaterbay-airlines.com/tw/en_TW/manage/our-services/baggage.html"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · hongkongairport.com",
    "https://www.hongkongairport.com/en/passenger-guide/airport-facilities-services/pay-in-corporate-lounges"
   ]
  ]
 },
 "GK": {
  "summary": [
   "捷星日本 GK 經濟艙",
   "2 件共 7 kg",
   "主行李及小型物品合計",
   "依套票",
   "先核對訂位內含的託運重量，未包含時可另購。單件上限 32 kg。"
  ],
  "access": "須以同一張機票銜接日航國際線與捷星日本執飛的 JL 共掛國內線。一般 GK 自售票不適用。依日航轉機資格使用。成田第三航廈不提供這項禮遇。",
  "label": "日航轉機與共掛",
  "bagSources": [
   [
    "行李 1 · jetstar.com",
    "https://www.jetstar.com/jp/en/flights/baggage/carry-on-baggage"
   ],
   [
    "行李 2 · jetstar.com",
    "https://www.jetstar.com/jp/en/help/is-checked-baggage-allowance-included-in-my-fare"
   ]
  ],
  "loungeSources": [
   [
    "日航 · 捷星日本轉機",
    "https://www.jal.co.jp/jp/en/inter/route/feeder/gk/index.html"
   ],
   [
    "日航 · 國際線與日本國內線轉機",
    "https://www.jal.co.jp/jp/en/inter/service/lounge/topics/transit/index.html"
   ]
  ]
 },
 "7G": {
  "summary": [
   "日本國內線一般票",
   "2 件共 10 kg",
   "包含隨身物品",
   "2 件各 23 kg",
   "每件三邊合計 158 cm 內。個人及團體套裝旅遊指定票價限 1 件。"
  ],
  "access": "VEGA 會員搭星悅航空國內線出發，可使用羽田第一航廈指定館。第二航廈僅限符合轉機條件的旅客，不含 POWER LOUNGE PREMIUM。",
  "bagSources": [
   [
    "行李 1 · starflyer.jp",
    "https://www.starflyer.jp/checkin/carry-on-luggage.html"
   ],
   [
    "行李 2 · starflyer.jp",
    "https://www.starflyer.jp/checkin/check-in-luggage.html"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · faq.starflyer.jp",
    "https://faq.starflyer.jp/web/detail.aspx?id=411&isCrawler=1"
   ]
  ]
 },
 "NU": {
  "summary": [
   "桃園往返沖繩那霸，經濟與豪經艙",
   "合計 10 kg",
   "日航國際線手提規範，包含隨身物品",
   "2 件各 23 kg",
   "限日本越洋航空這條國際航線，不套用日本國內線規則。"
  ],
  "access": "桃園與那霸間的豪華經濟艙可使用出發地指定館。當日在機場升等不適用，經濟艙須另具會員等資格。",
  "bagSources": [
   [
    "日本越洋航空 · 台灣航線",
    "https://www.jal.co.jp/tw/zhtw/offers/okinawa-jta/"
   ],
   [
    "日航國際線 · 手提行李",
    "https://www.jal.co.jp/tw/zhtw/inter/baggage/inflight/"
   ]
  ],
  "loungeSources": [
   [
    "日本越洋航空 · 桃園與那霸",
    "https://www.jal.co.jp/tw/zhtw/offers/okinawa-jta/"
   ]
  ]
 },
 "ZE": {
  "summary": [
   "一般及折扣票",
   "1 件 10 kg",
   "以旅客運送條款為準",
   "15 kg",
   "特價票須另核對是否含託運。"
  ],
  "access": "若由仁川第一航廈國際線出發，可向 Matina Lounge 東翼館另購入場，位置在 4 樓、11 號登機門附近。請先核對航廈及開放時段，機票本身不保證入場。",
  "label": "機場另購",
  "bagSources": [
   [
    "行李 · main.eastarjet.com",
    "https://main.eastarjet.com/pdf/domestic_conditions_of_carriage_en.pdf#page=15"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · iasc.airport.kr",
    "https://iasc.airport.kr/ap_en/1546/subview.do"
   ],
   [
    "Matina Lounge 東翼館 · 仁川第一航廈",
    "https://www.plazapremiumlounge.com/en-uk/find/asia/south-korea/seoul/incheon-international-airport/matina-lounge-east-wing"
   ]
  ]
 },
 "TW": {
  "summary": [
   "韓國國內線經濟艙",
   "1 件 10 kg",
   "手提行李總重上限",
   "0／15／20 kg",
   "活動票不含，Smart 票 15 kg，一般票 20 kg。國際線依航線另計。"
  ],
  "access": "若由仁川第一航廈國際線出發，可向 Matina Lounge 東翼館另購入場，位置在 4 樓、11 號登機門附近。請先核對航廈及開放時段，機票本身不保證入場。",
  "label": "機場另購",
  "bagSources": [
   [
    "行李 1 · m.trinityairways.com",
    "https://m.trinityairways.com/app/serviceInfo/contents/1148"
   ],
   [
    "行李 2 · trinityairways.com",
    "https://www.trinityairways.com/app/customerCenter/notice/retrieve/12652"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · trinityairways.com",
    "https://www.trinityairways.com/app/serviceInfo/airportCounter?airportCode=ICN&langCode=en-US&regionCode=US"
   ],
   [
    "Matina Lounge 東翼館 · 仁川第一航廈",
    "https://www.plazapremiumlounge.com/en-uk/find/asia/south-korea/seoul/incheon-international-airport/matina-lounge-east-wing"
   ]
  ]
 },
 "BX": {
  "summary": [
   "國際線，關島除外",
   "1 件 10 kg",
   "40 × 20 × 55 cm 內",
   "0 或 1 件 15 kg",
   "特價與活動票不含，實惠及一般票為 1 件 15 kg。關島依專表。"
  ],
  "access": "釜山出發國際線 Premium 或 Smart Up 套餐含入場，其他旅客可查詢付費加購。當日須出示登機證。",
  "bagSources": [
   [
    "行李 1 · airbusan.com",
    "https://www.airbusan.com/content/common/service/baggage/free"
   ],
   [
    "行李 2 · airbusan.com",
    "https://www.airbusan.com/web/individual/booking/easyScheduling"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · airbusan.com",
    "https://www.airbusan.com/content/common/service/lounge"
   ],
   [
    "貴賓室 2 · airbusan.com",
    "https://www.airbusan.com/content/common/service/loungePurchase"
   ]
  ]
 },
 "LJ": {
  "summary": [
   "韓國國內線一般座位",
   "1 件 10 kg",
   "三邊合計 115 cm 內",
   "15 kg",
   "JINI BIZ 為 30 kg，國際線請用航線票規。"
  ],
  "access": "真航空的商務常旅客方案列有機場貴賓室使用券，須核對方案資格、券面館名及有效日期。一般機票不代表已取得使用券。",
  "label": "商務常旅客方案",
  "bagSources": [
   [
    "行李 · files.jinair.com",
    "https://files.jinair.com/documents/%EA%B5%AD%EB%82%B4%EC%97%AC%EA%B0%9D%EC%9A%B4%EC%86%A1%EC%95%BD%EA%B4%80.pdf#page=13"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · files.jinair.com",
    "https://files.jinair.com/documents/%EC%A7%84%EC%97%90%EC%96%B4%20%EC%83%81%EC%9A%A9%EC%9A%B0%EB%8C%80%20%EC%9D%B4%EC%9A%A9%EC%95%88%EB%82%B4%EC%84%9C%282026%29.pdf#page=27"
   ]
  ]
 },
 "RF": {
  "summary": [
   "桃園－清州，台灣售票通路列示",
   "2 件共 10 kg",
   "主手提 1 件及隨身小包 1 件",
   "依票種",
   "Ultra Lite 不含，Basic Lite 為 15 kg。此為通路資料，請核對訂位確認書。"
  ],
  "label": "尚待確認",
  "access": "尚未查到可依航空指定館別或免費入場的公開規定。桃園第一航廈服務電話 03-383-3519，清州站 +82 43-210-6521。",
  "warning": "通路參考，請核對訂位",
  "bagSources": [
   [
    "山富旅遊 · 票種",
    "https://www.travel4u.com.tw/flight/airline/RF/"
   ],
   [
    "可依航空台灣總代理",
    "https://www.toe.com.tw/products_detail/59"
   ]
  ],
  "loungeSources": [
   [
    "可依航空台灣總代理",
    "https://www.toe.com.tw/products_detail/59"
   ],
   [
    "桃園機場 · 航空公司與服務電話",
    "https://web.taoyuan-airport.com/airlines"
   ],
   [
    "韓國機場公社 · 清州機場航空公司電話",
    "https://www.airport.co.kr/cheongju/cms/frCon/index.do?CONTENTS_NO=1&MENU_ID=270"
   ]
  ]
 },
 "SL": {
  "summary": [
   "泰獅航台灣通路機票",
   "1 件 7 kg",
   "56 × 36 × 23 cm 內，電腦包或隨身小包併計。台灣售票通路列示。",
   "依電子機票",
   "部分台灣通路商品含 20 kg。一般機票請查票面免費託運額度，加購請查管理訂位。"
  ],
  "access": "曼谷廊曼國際線第一航廈管制區有 Miracle Lounge、The Coral Executive Lounge。國內線第二航廈另設館別，不能跨區使用。 這是機場另售的服務，未確認有航空公司提供的免費入場權益。",
  "label": "機場另購",
  "warning": "通路參考，請核對訂位",
  "bagSources": [
   [
    "旅行社商品參考",
    "https://www.csf.com.tw/download.php?travelcode=T-A010B&type=pdf#page=10"
   ],
   [
    "泰獅航管理訂位",
    "https://mmb.lionairthai.com/"
   ],
   [
    "山富旅遊 · 泰獅航手提行李",
    "https://www.travel4u.com.tw/flight/airline/SL/"
   ],
   [
    "獅航集團條款 · 泰獅航 SL 託運額度",
    "https://www.lionair.co.id/en/terms-conditions"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · donmueang.airportthai.co.th",
    "https://donmueang.airportthai.co.th/service/facility/detail/322"
   ],
   [
    "貴賓室 2 · coralthailand.com",
    "https://coralthailand.com/destinations/don-mueang-airport.html"
   ]
  ]
 },
 "VZ": {
  "summary": [
   "泰越捷 Eco 經濟艙",
   "7 kg",
   "其他套票手提額度另計",
   "不含",
   "可另購，請確認訂位為 VZ 航班。"
  ],
  "access": "SkyBoss 票價的貴賓室服務排除泰國國內線。國際線仍須有指定館且在航班時段開放。",
  "bagSources": [
   [
    "行李 · www1.vietjetair.com",
    "https://www1.vietjetair.com/en/pages/regulations-policies-1791345381865/fare-rules-1607053453722"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · newlook.vietjetair.com",
    "https://newlook.vietjetair.com/en/pages/regulations-policies-1791345381865/fare-rules-1607053453722"
   ]
  ]
 },
 "FD": {
  "summary": [
   "泰亞洲航空 Value Pack",
   "2 件共 7 kg",
   "登機箱加小型物品",
   "20 kg",
   "Value Pack Lite 的泰國國內線為 15 kg，國際線為 20 kg。基本票不適用套裝額度。"
  ],
  "access": "曼谷廊曼國際線第一航廈管制區有 Miracle Lounge、The Coral Executive Lounge。國內線第二航廈另設館別，不能跨區使用。 這是機場另售的服務，未確認有航空公司提供的免費入場權益。",
  "label": "機場另購",
  "bagSources": [
   [
    "行李 1 · support.airasia.com",
    "https://support.airasia.com/s/article/What-are-the-rules-for-cabin-baggage-on-board?language=en_GB"
   ],
   [
    "行李 2 · support.airasia.com",
    "https://support.airasia.com/s/article/AirAsia-Flights-Value-Pack-Lite?language=en_GB"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · donmueang.airportthai.co.th",
    "https://donmueang.airportthai.co.th/service/facility/detail/322"
   ],
   [
    "貴賓室 2 · coralthailand.com",
    "https://coralthailand.com/destinations/don-mueang-airport.html"
   ]
  ]
 },
 "D7": {
  "summary": [
   "全亞洲航空 Value Pack",
   "2 件共 7 kg",
   "登機箱加小型物品",
   "20 kg",
   "此為加購套裝額度，其他票種請核對訂位。"
  ],
  "access": "2026 年 12 月 1 日起，D7 Premium Flatbed 票可在吉隆坡或墨爾本出發當日使用指定館 3 小時。ZoneUp 升等不適用。",
  "guest": "每張合格登機證限本人入場 1 次。",
  "bagSources": [
   [
    "行李 1 · support.airasia.com",
    "https://support.airasia.com/s/article/What-are-the-rules-for-cabin-baggage-on-board?language=en_GB"
   ],
   [
    "行李 2 · support.airasia.com",
    "https://support.airasia.com/s/article/AirAsia-Flights-Value-Pack-Lite?language=en_GB"
   ]
  ],
  "loungeSources": [
   [
    "全亞洲航空 · 平躺座椅禮遇",
    "https://support.airasia.com/s/article/airasia-x-premium-flatbed-lounge-access?language=en_GB"
   ]
  ]
 },
 "Z2": {
  "summary": [
   "菲亞洲航空 Value Pack",
   "2 件共 7 kg",
   "登機箱加小型物品",
   "20 kg",
   "Value Pack Lite 的菲律賓國內線為 15 kg，國際線為 20 kg。僅限已含套裝的訂位。"
  ],
  "access": "菲亞洲航空公告馬尼拉國際線自 2026 年 3 月 29 日起移至第一航廈。出境旅客可另洽西側衛星廊 9 號登機門旁的 marhaba Lounge。 這是機場另售的服務，未確認有航空公司提供的免費入場權益。",
  "label": "機場另購",
  "bagSources": [
   [
    "行李 1 · support.airasia.com",
    "https://support.airasia.com/s/article/What-are-the-rules-for-cabin-baggage-on-board?language=en_GB"
   ],
   [
    "行李 2 · support.airasia.com",
    "https://support.airasia.com/s/article/AirAsia-Flights-Value-Pack-Lite?language=en_GB"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · newsroom.airasia.com",
    "https://newsroom.airasia.com/stories/2026/2/25/airasia-philippines-to-operate-all-international-flights-at-naia-terminal-1-starting-march-29"
   ],
   [
    "貴賓室 2 · marhabaservices.com",
    "https://www.marhabaservices.com/ae/english/global-lounges/manila-terminal-1-lounge.html?referer=widget"
   ]
  ]
 },
 "BI": {
  "summary": [
   "汶萊皇家航空經濟艙",
   "1 件 7 kg",
   "依登機行李尺寸限制",
   "20 kg 起",
   "依票種與航段調整。商務艙一般額度為 40 kg。"
  ],
  "access": "商務艙和 Royal Skies 金卡可用指定館。銀卡的免費禮遇限汶萊機場 Sky Lounge。",
  "bagSources": [
   [
    "行李 1 · flyroyalbrunei.com",
    "https://www.flyroyalbrunei.com/taipei/en/information/cabin-baggage/"
   ],
   [
    "行李 2 · flyroyalbrunei.com",
    "https://www.flyroyalbrunei.com/brunei/en/information/checked-baggage/"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · flyroyalbrunei.com",
    "https://www.flyroyalbrunei.com/brunei/en/information/international-airport-lounges/"
   ],
   [
    "貴賓室 2 · flyroyalbrunei.com",
    "https://www.flyroyalbrunei.com/singapore/en/experience/sky-lounge/"
   ]
  ]
 },
 "QH": {
  "summary": [
   "越南國內線經濟艙",
   "合計 7 kg",
   "主手提及隨身物品合計",
   "依票種",
   "2026 年 4 月 16 日起開立或重開的票，Saver Max、Smart 另購，Hot Deal、Flex 含 20 kg。"
  ],
  "access": "河內國內線 First Lounge 開放商務艙、Bamboo Club Diamond、First 及持券旅客。國際線的會員禮遇僅限 First，須有指定館。",
  "label": "商務艙、會員與使用券",
  "bagSources": [
   [
    "行李 1 · bambooairways.com",
    "https://bambooairways.com/tw/en/travel-info/baggage-info/carry-on-baggage"
   ],
   [
    "行李 2 · webprod.bambooairways.com",
    "https://webprod.bambooairways.com/vn/en/book/booking-information/fare-rules/domestic-routes"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · bambooairways.com",
    "https://bambooairways.com/cn/en/book/additional-services/business-lounge"
   ],
   [
    "貴賓室 2 · bambooairways.com",
    "https://www.bambooairways.com/vn/en/book/additional-services/business-lounge"
   ],
   [
    "越竹 · 河內 First Lounge",
    "https://www.bambooairways.com/vn/vi/travel-info/airports-and-network/business-lounge"
   ],
   [
    "越竹 · Bamboo Club 會員與攜伴條款",
    "https://www.bambooairways.com/vn/vi/bamboo-club/discover-bamboo-club/introduction/terms-and-conditions"
   ],
   [
    "越竹 · 越南國內線貴賓室使用券",
    "https://www.bambooairways.com/vn/vi/book/additional-services/business-lounge"
   ]
  ],
  "guest": "First 可帶 1 位當日搭乘越竹的旅客一同入場。每次最長 3 小時。",
  "memberBags": {
   "scope": "Bamboo Club · 計重制",
   "columns": [
    "額外託運"
   ],
   "rows": [
    [
     "Emerald",
     "未列加額"
    ],
    [
     "Gold",
     "+5 kg"
    ],
    [
     "Diamond",
     "+10 kg"
    ],
    [
     "First",
     "+20 kg"
    ]
   ],
   "note": "限 QH 班號、越竹自營的定期航班，不含包機。加額以電子機票及報到時的會員認定為準。",
   "sources": [
    [
     "越竹 · Bamboo Club 會員與攜伴條款",
     "https://www.bambooairways.com/vn/vi/bamboo-club/discover-bamboo-club/introduction/terms-and-conditions"
    ]
   ]
  }
 },
 "9G": {
  "summary": [
   "台灣出發往越南，經濟艙",
   "1 件 7 kg",
   "56 × 36 × 23 cm 內",
   "1 件 23 kg",
   "適用官網台灣出發票價表所列經濟艙。"
  ],
  "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
  "label": "國際線付費服務",
  "bagSources": [
   [
    "行李 1 · sunphuquocairways.com",
    "https://www.sunphuquocairways.com/tw/tw/travel-info/baggage/carry-on-baggage"
   ],
   [
    "行李 2 · sunphuquocairways.com",
    "https://www.sunphuquocairways.com/gl/en/ticket-info/booking-information/fare-rules/taiwan-vietnam"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · sunphuquocairways.com",
    "https://www.sunphuquocairways.com/gl/en/ticket-info/booking-information/fare-rules/taiwan-vietnam"
   ],
   [
    "貴賓室 2 · sunphuquocairways.com",
    "https://www.sunphuquocairways.com/gl/en/ticket-info/additional-services/business-lounge"
   ]
  ]
 },
 "SC": {
  "summary": [
   "中國境內一般經濟艙",
   "1 件 5 kg",
   "另可攜帶座椅下小件物品",
   "20 kg",
   "公務艙 30 kg，頭等艙 40 kg。"
  ],
  "access": "公務艙及符合山航規定的貴賓會員可使用指定休息室，館別與可攜伴條件按身分區分。",
  "guest": "公務艙可邀 1 位當日山航實際承運航班旅客，會員權益不疊加。",
  "bagSources": [
   [
    "行李 1 · sda.cn",
    "https://www.sda.cn/channel/baggageServe/index.html"
   ],
   [
    "行李 2 · sda.cn",
    "https://www.sda.cn/baggageServe/free/2907.html"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · sda.cn",
    "https://www.sda.cn/channel/lounge/index.html"
   ]
  ]
 },
 "FM": {
  "summary": [
   "上航中國境內經濟艙",
   "1 件 8 kg",
   "20 × 40 × 55 cm 內",
   "20 kg",
   "中國境內成人、兒童一般經濟艙。特殊票價與國際線另查。"
  ],
  "access": "當日搭乘上航出發，東方萬里行銀卡、金卡、白金卡可按卡級使用指定館。虹橋 T2 的 21 公尺層僅限頭等、商務艙旅客本人。浦東另有預訂服務。",
  "guest": "付費服務一人一碼，原則限 3 小時。會員及艙等禮遇另按各館規定。",
  "label": "東方萬里行、艙等與付費預訂",
  "bagSources": [
   [
    "行李 · global.ceair.com",
    "https://global.ceair.com/global/static/Announcement/TravelTips/dsGeneralCondition/zh_shanghaiAirlinesLuggageRules/shchinaEasternticketbaggageregulations/"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · activity.ceair.com",
    "https://activity.ceair.com/UI/33673/app/index.html"
   ],
   [
    "會員貴賓室權益",
    "https://easternmiles.ceair.com/member/huiyuanshouce/app/zlxz/vipRight2.html"
   ],
   [
    "東航 · 東航與上航預約館別",
    "https://selfservice.ceair.com/Static/VipRoom/pc/dest/vipReserve.html"
   ],
   [
    "東航 · 上海浦東航站指引",
    "https://global.ceair.com/global/static/Announcement/TravelTips/AirportInformation/airportinfo/S_Ariport/"
   ]
  ]
 },
 "3U": {
  "summary": [
   "國際及地區線，公告所列增值經濟艙",
   "1 件 8 kg",
   "20 × 40 × 55 cm 內",
   "2 件各 23 kg",
   "每件三邊合計最多 158 cm。限公告適用航線及增值票種。"
  ],
  "access": "金熊貓金卡、白金卡及終身白金卡搭乘川航自營航班，可使用指定站點的公務艙貴賓室。境內線另須為川航班號。哩程兌換須於當日至指定櫃檯辦理，昆明暫停兌換。",
  "label": "金熊貓俱樂部",
  "guest": "白金、終身白金可帶 1 位同班旅客，金卡限本人。成都雙流、成都天府、重慶、北京的境內線可另帶 1 位未滿 12 歲兒童。",
  "bagSources": [
   [
    "行李 1 · serviceapp.sichuanair.com",
    "https://serviceapp.sichuanair.com/views/staticinfo/static7b2817c998e244adbf77f258a8b88995.html"
   ],
   [
    "行李 2 · sichuanair.com",
    "https://www.sichuanair.com/affiche/702.html"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · serviceapp.sichuanair.com",
    "https://serviceapp.sichuanair.com/views/staticinfo/static6368297f87ec4c25ac1a96fbc8168256.html"
   ],
   [
    "貴賓室 2 · sichuanair.com",
    "https://www.sichuanair.com/affiche/affiche.html?afficheId=752"
   ],
   [
    "川航 · 昆明指定南航 V7 與兒童限制",
    "https://www.sichuanair.com/affiche/749.html"
   ],
   [
    "金熊貓俱樂部 · 境內航班會員權益",
    "https://www.sichuanair.com/goldenpandaclub/member-advancedMembers.html"
   ],
   [
    "川航 · 指定櫃檯辦理哩程兌換",
    "https://www.sichuanair.com/3utcms/webfile/page/affiche/44f719ad-fe6c-48c2-bb95-7c1eea2cf265-1.html"
   ]
  ],
  "memberBags": {
   "scope": "金熊貓俱樂部 · 川航自營航班",
   "columns": [
    "境內線",
    "國際及地區線"
   ],
   "rows": [
    [
     "銀卡",
     "+5 kg",
     "未列加額"
    ],
    [
     "金卡",
     "+15 kg",
     "+1 件"
    ],
    [
     "白金、終身白金",
     "+25 kg",
     "+1 件"
    ]
   ],
   "note": "境內線須同時為川航班號及川航執飛。國際及地區線限自營航線，單件重量按適用航線規則。",
   "sources": [
    [
     "金熊貓俱樂部 · 境內航班會員權益",
     "https://www.sichuanair.com/goldenpandaclub/member-advancedMembers.html"
    ],
    [
     "金熊貓俱樂部 · 國際及地區航線",
     "https://serviceapp.sichuanair.com/views/staticinfo/static6368297f87ec4c25ac1a96fbc8168256.html"
    ]
   ]
  }
 },
 "9C": {
  "summary": [
   "春秋航空經濟艙",
   "7 或 10 kg",
   "超惠飛與優選飛 1 件 7 kg，尊享飛 1 件 10 kg",
   "0 或 20 kg",
   "超惠飛不含，優選飛看套票，含行李的優選飛與尊享飛為 20 kg。"
  ],
  "access": "可加購指定機場貴賓室。上海浦東、石家莊、重慶等列在服務範圍，請核對出發航廈及實際銷售館別。",
  "label": "付費入場",
  "bagSources": [
   [
    "行李 · flights.ch.com",
    "https://flights.ch.com/baggage-rule?intcmp=huanjizhuhuichangpc_191008"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · flights.ch.com",
    "https://flights.ch.com/increase/viproom"
   ],
   [
    "貴賓室 2 · flights.ch.com",
    "https://flights.ch.com/order/individual-order"
   ]
  ]
 },
 "HO": {
  "summary": [
   "中國境內普通經濟艙",
   "1 件 5 kg",
   "隨身物品依航司尺寸要求",
   "20 kg",
   "限普通經濟艙表列子艙，特惠票與國際線另查。"
  ],
  "access": "吉祥航空白金卡搭吉祥航空航班，不限購票艙等，可使用指定公務艙休息室。",
  "guest": "可帶 1 位符合當日航班條件的旅客。",
  "bagSources": [
   [
    "行李 1 · juneyaoair.com",
    "https://www.juneyaoair.com/checkIn/index"
   ],
   [
    "行李 2 · juneyaoair.com",
    "https://www.juneyaoair.com/flight-readiness/baggage/baggage-free"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · staticb2c.juneyaoair.com",
    "https://staticb2c.juneyaoair.com/ad/202310/dd9215bdd7e4412f9a95ba91c7120682_20231031012642.pdf#page=17"
   ]
  ]
 },
 "GJ": {
  "summary": [
   "中國境內一般經濟艙",
   "依票面規定",
   "隨身行李每件 20 × 40 × 55 cm 內，重量另查。",
   "20 kg",
   "中國境內線經濟艙與超級經濟艙各 20 kg，公務艙 40 kg。依 2025 年 3 月 30 日生效的修訂表，特殊票種另查票面。"
  ],
  "access": "長龍航空在杭州蕭山 T3 設有自營貴賓室。中國境內線公務艙及乘雲金卡有旅客使用紀錄，適用票種與攜伴名額尚待確認，請在報到時詢問能否領取入場券。",
  "label": "杭州 T3 自營館 · 資格待核",
  "warning": "運送條款轉載，請核對票面",
  "bagSources": [
   [
    "行李條款修訂表 · 第 7.4.3.3 條（轉載）",
    "https://meiyacommonfile.oss-cn-shenzhen.aliyuncs.com/policy/content61041d1741855614306.pdf#page=2"
   ],
   [
    "長龍航空聯絡方式",
    "https://www.loongair.cn/Others/AboutUs/Contact.html"
   ],
   [
    "攜程 · 運送條款",
    "https://pages.c-ctrip.com/flight/h5/hybrid/booking/content/gj-transport-rule.html"
   ]
  ],
  "loungeSources": [
   [
    "長龍航空訪談",
    "https://finance.sina.com.cn/jjxw/2023-10-16/doc-imzrinqk1079305.shtml"
   ],
   [
    "長龍航空聯絡方式",
    "https://www.loongair.cn/Others/AboutUs/Contact.html"
   ],
   [
    "浙江在線 · 長龍航空貴賓室",
    "https://zjnews.zjol.com.cn/ymkzj/202503/t20250307_30866733.shtml"
   ],
   [
    "飛客 · 杭州 T3 金卡使用紀錄（2026 年 11 月）",
    "https://www.flyert.com.cn/portal.php?aid=532302&mod=view"
   ],
   [
    "飛客 · 杭州 T3 公務艙使用紀錄",
    "https://www.flyert.com.cn/a-507328-1.html"
   ],
   [
    "杭州蕭山機場 · 航廈與航空公司聯絡方式",
    "https://www.hzairport.cn/ride/transfer.html"
   ]
  ]
 },
 "OD": {
  "summary": [
   "馬來西亞巴澤航空經濟艙",
   "7 kg",
   "第三方資料，須核對實際承運為 OD",
   "依訂位",
   "通路列 Super Saver 不含託運，Value 15 kg、Flexi 25 kg。航線與銷售地有差異，請以確認信為準。"
  ],
  "access": "若由吉隆坡第一航廈國際線出發，可另查 Contact Pier 的 Plaza Premium Lounge。請核對實際出發航廈。 這是機場另售的服務，未確認有航空公司提供的免費入場權益。",
  "label": "機場另購",
  "warning": "通路參考，請核對訂位",
  "bagSources": [
   [
    "行李資訊網站",
    "https://www.baggage-allowance.info/airlines/malindo-air/baggage-allowance"
   ],
   [
    "Traveloka 票價參考",
    "https://www.traveloka.com/zh-en/flight/airline/batik-air-malaysia.od"
   ],
   [
    "OD 運送條款",
    "https://cms-cdn.batikair.com/66472e6388f4647bd5f90f87/assets/tandc/gtnc/OD-General-Conditions-of-Carriage.pdf#page=16"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · plazapremiumlounge.com",
    "https://www.plazapremiumlounge.com/en-uk/find/asia/malaysia/kuala-lumpur/kuala-lumpur-international-airport"
   ]
  ]
 },
 "YP": {
  "summary": [
   "經濟艙非美洲線",
   "1 件 10 kg",
   "個人物品計入手提總重",
   "15 或 23 kg",
   "Lite 為 15 kg，Standard 為 1 件 23 kg。美洲線有獨立規定。"
  ],
  "access": "若由仁川第一航廈國際線出發，可向 Matina Lounge 東翼館另購入場，位置在 4 樓、11 號登機門附近。請先核對航廈及開放時段，機票本身不保證入場。",
  "label": "機場另購",
  "bagSources": [
   [
    "行李 1 · airpremia.com",
    "https://www.airpremia.com/a/ko/inflight/class-service/ey"
   ],
   [
    "行李 2 · airpremia.com",
    "https://www.airpremia.com/a/en/support/baggage/free-baggage"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · airpremia.com",
    "https://www.airpremia.com/a/en/support/airport/webview/ICN"
   ],
   [
    "Matina Lounge 東翼館 · 仁川第一航廈",
    "https://www.plazapremiumlounge.com/en-uk/find/asia/south-korea/seoul/incheon-international-airport/matina-lounge-east-wing"
   ]
  ]
 },
 "6E": {
  "summary": [
   "印度國內線一般票",
   "1 件 7 kg",
   "三邊合計 115 cm 內",
   "15 kg",
   "特殊票價與國際轉機聯程可能不同。"
  ],
  "access": "IndiGoStretch 國際票價比較表列 Stretch+ 在 IST、MAN、AMS、ATH、LHR 適用免費入場，Stretch 欄不含此項。實際館名以當班通知為準。",
  "bagSources": [
   [
    "行李 1 · goindigo.in",
    "https://www.goindigo.in/baggage/cabin-baggage.html"
   ],
   [
    "行李 2 · goindigo.in",
    "https://www.goindigo.in/baggage/baggage-allowance.html"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · goindigo.in",
    "https://www.goindigo.in/indigo-stretch/terms-and-conditions.html"
   ]
  ]
 },
 "KC": {
  "summary": [
   "阿斯塔納航空經濟艙",
   "8 kg",
   "一般經濟艙手提上限",
   "看票面件數",
   "含託運的經濟艙每件上限為 23 kg。依票種確認免費件數。"
  ],
  "access": "商務艙、Nomad Club 鑽石及金卡可使用指定 Shanyraq 貴賓室。",
  "bagSources": [
   [
    "行李 · ir.airastana.com",
    "https://ir.airastana.com/en/about-us/company-news/air-astana-introduces-new-baggage-policy/"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · ir.airastana.com",
    "https://ir.airastana.com/media/8df03f68c82898a/air-astana-fy2025-investor-presentation.pdf#page=32"
   ],
   [
    "貴賓室 2 · ir.airastana.com",
    "https://ir.airastana.com/media/8dd87c2731d2c9e/annual-report-en.pdf#page=91"
   ]
  ]
 },
 "DD": {
  "summary": [
   "Nok X-Tra 套票",
   "7 kg",
   "未加購手提升級時，主件 56 × 36 × 23 cm 內",
   "15 或 20 kg",
   "泰國國內線 15 kg，國際線 20 kg，不適用所有促銷機票。"
  ],
  "access": "Nok Max 登機證持有人及符合資格的 Nok Fan Club 會員可用。Nok Smile 會員每年 1 次，請核對會員紀錄。",
  "bagSources": [
   [
    "行李 1 · nokair.com",
    "https://www.nokair.com/en/travel-info/baggage/hand-baggage-allowance"
   ],
   [
    "行李 2 · nokair.com",
    "https://www.nokair.com/en/terms/terms-and-conditions"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · nokair.com",
    "https://www.nokair.com/en/travel-info/nok-air-lounge"
   ]
  ]
 },
 "EI": {
  "summary": [
   "歐洲線 Saver 一般航班",
   "座椅下小包",
   "10 kg 行李若要帶上機須有登機行李權益或付費",
   "1 件 10 kg",
   "可在櫃檯免費託運該件 10 kg 行李，與帶上機二擇一。跨大西洋線另查。"
  ],
  "access": "AerClub 銀卡、白金卡及 Concierge 會員須出示有效電子會員卡並符合航班及館別條件。",
  "bagSources": [
   [
    "行李 1 · aerlingus.com",
    "https://www.aerlingus.com/localized/en/modals/baggage-information.html"
   ],
   [
    "行李 2 · mediacentre.aerlingus.com",
    "https://mediacentre.aerlingus.com/news/19022026/aer-lingus-extends-10kg-carry-on-baggage-policy-across-all-aer-lingus-regional-flights"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · aerlingus.com",
    "https://www.aerlingus.com/localized/en/modals/aerclub-terms-and-conditions.html"
   ],
   [
    "貴賓室 2 · aerlingus.com",
    "https://www.aerlingus.com/localized/en/modals/lounge-terms.html"
   ]
  ]
 },
 "FI": {
  "summary": [
   "冰島航空經濟艙",
   "1 件 10 kg",
   "55 × 40 × 20 cm 內",
   "0 或 1 件 23 kg",
   "Light 另購，Standard 及 Flex 為 1 件 23 kg，多航司聯程另查。"
  ],
  "access": "Saga Premium 旅客在 KEF 仍有入場資格。2025 年 4 月起部分外站禮遇調整，不可將此規則套用全部外站。",
  "bagSources": [
   [
    "行李 · icelandair.com",
    "https://www.icelandair.com/en-ie/support/on-board/classes-of-service//"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · icelandair.com",
    "https://www.icelandair.com/support/lounge-access/"
   ],
   [
    "貴賓室 2 · icelandair.com",
    "https://www.icelandair.com/en-ie/support/airports/saga-lounge/"
   ]
  ]
 },
 "BT": {
  "summary": [
   "airBaltic 自營經濟艙",
   "合計 8 kg",
   "MINI 僅含 1 件 40 × 30 × 15 cm 小包。BASIC、CLASSIC、FLEX 可另帶 1 件 55 × 40 × 23 cm 登機箱。",
   "CLASSIC 1 件 23 kg",
   "MINI、BASIC 不含託運。FLEX 含 2 件合計 46 kg，每件最多 32 kg。"
  ],
  "access": "持當日 airBaltic 機票並搭乘該公司自營航班的商務艙旅客、airBaltic Club VIP 會員可使用指定貴賓室，每次最多 3 小時。在里加憑會籍入場須同時出示 VIP 卡及登機證。",
  "bagSources": [
   [
    "行李 1 · airbaltic.com",
    "https://www.airbaltic.com/en/baggage/cabin-baggage"
   ],
   [
    "行李 2 · airbaltic.com",
    "https://www.airbaltic.com/en/baggage/checked-baggage"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · airbaltic.com",
    "https://www.airbaltic.com/en/extra-services/business-lounge"
   ],
   [
    "airBaltic Club · VIP 入場文件",
    "https://www.airbaltic.com/en/airbaltic-club/airbaltic-club-levels-benefits"
   ],
   [
    "airBaltic · 里加轉機",
    "https://www.airbaltic.com/en/check-in-information/transferring-at-riga-airport"
   ],
   [
    "里加機場 · Primeclass Business Lounge",
    "https://www.riga-airport.com/en/business-lounge"
   ]
  ],
  "memberBags": {
   "scope": "airBaltic Club · 經濟艙手提行李",
   "columns": [
    "件數",
    "合計限重"
   ],
   "rows": [
    [
     "Executive",
     "小包及登機箱各 1 件",
     "共 12 kg"
    ],
    [
     "VIP",
     "小包 1 件及登機箱 2 件",
     "共 24 kg"
    ]
   ],
   "note": "適用 airBaltic 自營經濟艙，含 MINI。小包上限 40 × 30 × 15 cm，登機箱每件 55 × 40 × 23 cm。託運禮遇另查會員規則。",
   "sources": [
    [
     "airBaltic Club · VIP 入場文件",
     "https://www.airbaltic.com/en/airbaltic-club/airbaltic-club-levels-benefits"
    ],
    [
     "airBaltic · 會員手提額度",
     "https://www.airbaltic.com/en/baggage/cabin-baggage"
    ]
   ]
  }
 },
 "DE": {
  "summary": [
   "短中程一般 Economy Classic",
   "合計 8 kg",
   "登機箱 55 × 40 × 23 cm 內，與小包合計",
   "1 件 20 kg",
   "亞美尼亞、黎巴嫩等航線另計。Economy Zero 不適用此免費託運額度。"
  ],
  "access": "商務艙可在指定機場使用合作館。法蘭克福列有漢莎航空館及 Luxx Lounge，請核對航班當日開放區域。",
  "bagSources": [
   [
    "行李 1 · condor.com",
    "https://www.condor.com/eu/fileadmin/dam/agb/eu/agb.pdf#page=31"
   ],
   [
    "行李 2 · condor.com",
    "https://www.condor.com/eu/flight-preparation/baggage-and-animals/carry-on.jsp"
   ],
   [
    "行李 3 · condor.com",
    "https://www.condor.com/en-us/information-services/travel-classes-fares/economy-class/"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · condor.com",
    "https://www.condor.com/en-de/flights-from-frankfurt-main"
   ],
   [
    "貴賓室 2 · condor.com",
    "https://www.condor.com/en-gb/information-services/flight-extras/airport-lounge/"
   ]
  ]
 },
 "VY": {
  "summary": [
   "Fly Light",
   "1 件小包",
   "40 × 30 × 20 cm 內，置於前座下",
   "不含",
   "Fly 套餐可在 10 kg 上方置物櫃行李與 25 kg 託運中擇一。"
  ],
  "access": "部分機場可將 VIP 貴賓室加入訂位。付費前請確認所用航廈和入場時段。",
  "label": "付費入場",
  "bagSources": [
   [
    "行李 1 · help.vueling.com",
    "https://help.vueling.com/hc/en-gb/articles/19798843450129-Bundle-Comparison"
   ],
   [
    "行李 2 · help.vueling.com",
    "https://help.vueling.com/hc/en-gb/articles/19798835176081-Hand-Luggage-Allowance-Cabin-bags-allowance"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · vueling.com",
    "https://www.vueling.com/en/vueling-services/prepare-your-trip/vip-lounges/"
   ]
  ]
 },
 "GF": {
  "summary": [
   "海灣航空經濟艙",
   "依票價試算",
   "官網依票價及航段計算",
   "依航線試算",
   "請用官網輸入實際航段和票價。單件重量上限不等於票價內含額度。"
  ],
  "access": "杜拜及倫敦設有 Falcon Gold Lounge。巴林機場公告自 2026 年 10 月 7 日起整修，期間符合資格者改用 The Pearl Lounge，出發前請確認是否已恢復原館。",
  "bagSources": [
   [
    "行李試算",
    "https://www.gulfair.com/baggage"
   ],
   [
    "收費與服務",
    "https://www.gulfair.com/en/transparency/fees-and-services"
   ]
  ],
  "loungeSources": [
   [
    "海灣航空 · 館別",
    "https://www.gulfair.com/flying-with-us/at-the-airport/falcon-gold-lounge"
   ],
   [
    "巴林機場 · 整修公告",
    "https://www.bahrainairport.bh/airport-service/?category=1574&service=1585"
   ]
  ]
 },
 "KU": {
  "summary": [
   "科威特航空一般經濟艙",
   "1 件 7 kg",
   "另有個人物品規定",
   "2 件各 23 kg",
   "限一般經濟艙適用航線，Saver、Zero Bag 和例外航線另查。"
  ],
  "access": "持頭等或商務艙票的旅客可使用科威特機場 Bayan Lounge。",
  "bagSources": [
   [
    "行李 1 · kuwaitairways.com",
    "https://www.kuwaitairways.com/en/services/baggage/Pages/free-carry-on-baggage.aspx"
   ],
   [
    "行李 2 · kuwaitairways.com",
    "https://www.kuwaitairways.com/en/is/free-baggage?TermId=7beabf1d-d646-436b-9d90-d2ec2b589aa9&TermSetId=1398af64-b101-4a1d-936b-81afe58ce769&TermStoreId=65f1dac6-3b26-4e9f-8eca-108eea71fd98"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · kuwaitairways.com",
    "https://www.kuwaitairways.com/en/information/pages/products-services.aspx"
   ]
  ]
 },
 "FZ": {
  "summary": [
   "杜拜航空經濟艙",
   "1 件 7 kg",
   "55 × 38 × 20 cm 內",
   "0／20／30 kg",
   "Lite 不含，Value 20 kg，Flex 30 kg。個別航線依票面。"
  ],
  "access": "搭乘 flydubai 從杜拜第二航廈出發的商務艙、Emirates Skywards 白金與金卡會員可入場。經濟艙金卡旅客仍需回指定登機門。",
  "bagSources": [
   [
    "行李 1 · flydubai.com",
    "https://www.flydubai.com/en/flying-with-us/baggage/hand-baggage/"
   ],
   [
    "行李 2 · flydubai.com",
    "https://www.flydubai.com/en/flying-with-us/baggage/check-in-baggage/"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · flydubai.com",
    "https://www.flydubai.com/en/flying-with-us/business-class/business-class-lounge/"
   ]
  ]
 },
 "G9": {
  "summary": [
   "阿拉伯航空經濟艙",
   "7 kg ＋ 3 kg",
   "主登機箱 7 kg，個人物品另限 3 kg",
   "按訂位選購",
   "可選 20、30 或 40 kg，限件數依購買方案和航線確認。"
  ],
  "access": "可在指定機場加購貴賓室服務，是否可訂以管理訂位顯示為準。",
  "label": "付費入場",
  "bagSources": [
   [
    "行李 1 · airarabia.com",
    "https://www.airarabia.com/en/help/baggage-enquiries/hand-baggage_baggage-enquiries"
   ],
   [
    "行李 2 · airarabia.com",
    "https://www.airarabia.com/en/manage/add-extras/add-baggage"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · airarabia.com",
    "https://www.airarabia.com/en/manage/add-extras/add-airport-services"
   ],
   [
    "貴賓室 2 · airarabia.com",
    "https://www.airarabia.com/manage/add-extras/add-airport-services"
   ]
  ]
 },
 "B6": {
  "summary": [
   "捷藍航空一般航班",
   "登機箱及小包",
   "各 1 件，小包置於前座下方",
   "依票種",
   "BlueFirst、BlueFirst Flex、Mint 與 Mint Flex 含 2 件託運。一般票請查適用費用。"
  ],
  "access": "Mosaic 4、JetBlue Premier 持卡人及符合條件的 Mint／Mint Flex 旅客可入場。Main Base 與 EvenMore Base 不適用。",
  "guest": "Mosaic 4 或 Premier 持卡人可免費帶 1 位，其他身分依方案。",
  "bagSources": [
   [
    "行李 1 · jetblue.com",
    "https://www.jetblue.com/help/carry-on-bags"
   ],
   [
    "行李 2 · jetblue.com",
    "https://www.jetblue.com/at-the-airport/baggage-information?lid=4lxjluy2gft2"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · jetblue.com",
    "https://www.jetblue.com/bluehouse"
   ],
   [
    "捷藍航空 · 波士頓及紐約入場條件",
    "https://news.jetblue.com/latest-news/press-release-details/2026/Welcome-Home-Boston-JetBlue-to-Open-Second-BlueHouse-Lounge-Adds-New-Access-for-Mint-Customers/default.aspx"
   ]
  ]
 },
 "F9": {
  "summary": [
   "邊疆航空基本機票",
   "1 件個人物品",
   "上方行李櫃用登機箱另購",
   "不含",
   "可單獨購買登機箱及託運，或選含行李的套裝。"
  ],
  "access": "丹佛機場 A 登機區的 Capital One Lounge 列有單次付費入場方案，視當日容量及現場條件而定。 這是機場另售的服務，未確認有航空公司提供的免費入場權益。",
  "label": "機場另購",
  "bagSources": [
   [
    "行李 · faq.flyfrontier.com",
    "https://faq.flyfrontier.com/help/bags-seats-general-info-how-much-does-frontier-charge-for-bags"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · flydenver.com",
    "https://www.flydenver.com/relax/capital-one-plaza-premium-lounge/"
   ]
  ]
 },
 "WS": {
  "summary": [
   "加拿大境內 UltraBasic",
   "1 件個人物品",
   "須置於前方座椅下，額外登機箱適用例外另計",
   "另付費",
   "一般託運單件限 23 kg，超重費與第一件費用分開。"
  ],
  "access": "WestJet Rewards 白金與金卡依會籍享免費入場。銀卡與 Teal 會員要持有效使用券。",
  "bagSources": [
   [
    "行李 1 · westjet.com",
    "https://www.westjet.com/en-us/baggage/carry-on"
   ],
   [
    "行李 2 · westjet.com",
    "https://www.westjet.com/en-ca/baggage/allowance"
   ],
   [
    "行李 3 · westjet.com",
    "https://www.westjet.com/en-ca/legal/travel-terms-conditions/westjet-flights"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · westjet.com",
    "https://www.westjet.com/en-gb/airport/lounges/elevation-lounge-access?searchPage=s-searchPage"
   ]
  ]
 },
 "PD": {
  "summary": [
   "PorterClassic Basic",
   "1 件個人物品",
   "上方置物櫃行李不含在基本票內",
   "另付費",
   "Basic、Standard 的第一件託運另收費，一般每件上限 23 kg。"
  ],
  "access": "多倫多皮爾遜機場第三航廈的 Plaza Premium Lounge 有單次使用方案。應依國內、國際或美國出境區選館，不適用市區的 YTZ 機場。 這是機場另售的服務，未確認有航空公司提供的免費入場權益。",
  "label": "機場另購",
  "bagSources": [
   [
    "行李 1 · flyporter.com",
    "https://www.flyporter.com/en-us/travel-information/baggage/carry-on-allowance"
   ],
   [
    "行李 2 · flyporter.com",
    "https://www.flyporter.com/Content/Documents/en/Conditions-of-Carriage.pdf?version=9.8.5.1Z#page=7"
   ],
   [
    "行李 3 · flyporter.com",
    "https://www.flyporter.com/en-us/travel-information/baggage/checked-allowance"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · flyporter.com",
    "https://www.flyporter.com/en-ca/travel-information/at-the-airport/getting-to-our-hub-airports"
   ],
   [
    "貴賓室 2 · torontopearson.com",
    "https://www.torontopearson.com/en/shop-dine-relax/toronto-airport-relax/plaza-premium-lounge-t3-after-can-intl-c32"
   ]
  ]
 },
 "LA": {
  "summary": [
   "LATAM Plus 經濟艙",
   "1 件 12 kg",
   "限票價包含登機箱的航段",
   "1 或 2 件",
   "每件 23 kg，件數依航線。指定南美國內線 Basic 不含託運。"
  ],
  "access": "聖地牙哥國際線出發，依艙等、LATAM Pass 身分或付費資格分配館別，各區入場條件不同。",
  "bagSources": [
   [
    "行李 1 · latamairlines.com",
    "https://www.latamairlines.com/us/en/help-center/faq/baggage/included/dimensions-weight"
   ],
   [
    "行李 2 · latamairlines.com",
    "https://www.latamairlines.com/gb/en/help-center/faq/purchases/asistance/ticket-fares?msockid=321d452cb4706c7535a753d5b51d6d71"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · latamairlines.com",
    "https://www.latamairlines.com/gb/en/experience/airport/lounges-and-facilities"
   ],
   [
    "貴賓室 2 · latamairlines.com",
    "https://www.latamairlines.com/us/en/experience/airport/lounges-and-facilities/santiago"
   ]
  ]
 },
 "G3": {
  "summary": [
   "巴西境內 Light 一般票",
   "隨身物品及登機箱",
   "依當期票規確認可攜件數、尺寸與重量",
   "另付費",
   "一般託運每件 23 kg，額外行李可透過官網加購。"
  ],
  "access": "Smiles 鑽石會員可使用符合航線的 GOL Smiles Lounge。國內與國際出發區分開，合作卡適用範圍不同。",
  "guest": "Smiles 鑽石會員可免費帶 1 位。",
  "bagSources": [
   [
    "行李 · voegol.com.br",
    "https://www.voegol.com.br/pt/informacao-legal/taxa-de-servico-opcional"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · voegol.com.br",
    "https://www.voegol.com.br/pt-br/servicos-gol/lounge-gol-smiles"
   ]
  ]
 },
 "AD": {
  "summary": [
   "巴西藍色航空一般經濟艙",
   "1 件 10 kg",
   "55 × 35 × 25 cm 內",
   "依票種及會籍",
   "一般託運每件 23 kg。是否含免費件數須核對票價與會員身分。"
  ],
  "access": "坎皮納斯機場列有 Azul 貴賓室，依航班、會員或合作方案核對入場資格。另有付費通行證。",
  "bagSources": [
   [
    "行李 · voeazul.com.br",
    "https://www.voeazul.com.br/pt/pt/sua-viagem/planeje/bagagens"
   ]
  ],
  "loungeSources": [
   [
    "坎皮納斯機場 · 館別",
    "https://www.viracopos.com/en_us/passager/"
   ]
  ]
 },
 "VA": {
  "summary": [
   "澳洲國內線一般經濟艙",
   "上方置物櫃共 8 kg",
   "適用一般、Red 與 Silver 會員",
   "1 件 23 kg",
   "Choice、Flex 的一般及 Red 會員，Lite 另計。高卡會員另有增加件數規定。"
  ],
  "access": "布里斯本國內線館依商務艙、合格 Velocity 會員等身分開放，國際線轉機另核對。",
  "bagSources": [
   [
    "行李 1 · virginaustralia.com",
    "https://www.virginaustralia.com/au/en/travel-info/baggage/carry-on-baggage/"
   ],
   [
    "行李 2 · virginaustralia.com",
    "https://www.virginaustralia.com/au/en/travel-info/baggage/checked-baggage/?cctp=vald_velocity%3Aflying-status%3Aflying-with-virgin-australia%3Aflight-extrasseat-redeem-instructions"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · virginaustralia.com",
    "https://www.virginaustralia.com/uk/en/travel-info/at-the-airport/lounge/domestic/brisbane/"
   ],
   [
    "貴賓室 2 · virginaustralia.com",
    "https://www.virginaustralia.com/uk/en/travel-info/at-the-airport/lounge/terms-and-conditions/"
   ]
  ]
 },
 "TN": {
  "summary": [
   "Moana 經濟艙一般票",
   "10 kg ＋ 3 kg",
   "登機行李 1 件 10 kg，個人物品 1 件 3 kg",
   "1 件 23 kg",
   "聯程與特殊票種以電子機票列示為準。"
  ],
  "access": "在大溪地法阿機場或指定外站可購 Lounge Pass，票券依出發機場適用。",
  "bagSources": [
   [
    "行李 · airtahitinui.com",
    "https://www.airtahitinui.com/en/baggage-allowances"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · airtahitinui.com",
    "https://www.airtahitinui.com/en/lounge-pass"
   ]
  ]
 },
 "SB": {
  "summary": [
   "努美阿往返奧克蘭、雪梨、布里斯本，經濟艙",
   "7 kg",
   "其他長程航線額度不同",
   "1 件 23 kg",
   "限所列航段，往返法國本土與島際航線另有規定。"
  ],
  "access": "可預購努美阿 Hibiscus Lounge 或指定合作館的入場服務，須視容量而定。",
  "bagSources": [
   [
    "行李 1 · aircalin.com",
    "https://www.aircalin.com/en/baggages/cabin-baggages"
   ],
   [
    "行李 2 · us.aircalin.com",
    "https://us.aircalin.com/en/baggages/checked-baggages?rd=1"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 1 · aircalin.com",
    "https://www.aircalin.com/en/lounges"
   ],
   [
    "貴賓室 2 · aircalin.com",
    "https://www.aircalin.com/en/lounge-access?rd=1"
   ]
  ]
 },
 "MK": {
  "summary": [
   "模里西斯航空經濟艙",
   "1 件 7 kg",
   "羅德里格斯航線為 1 件 5 kg",
   "依票面件數",
   "一般每件託運上限 23 kg。免費件數依航線、票價與會籍確認。"
  ],
  "access": "商務艙旅客及 Kestrelflyer 金卡會員可免費入場。",
  "bagSources": [
   [
    "行李 1 · airmauritius.com",
    "https://www.airmauritius.com/en-gb/before-you-fly/baggage/carry-on-baggage"
   ],
   [
    "行李 2 · airmauritius.com",
    "https://www.airmauritius.com/en-gb/before-you-fly/baggage/checked-baggage"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · airmauritius.com",
    "https://www.airmauritius.com/en/before-you-fly/customise-your-journey/lounge%20access"
   ]
  ]
 },
 "4Z": {
  "summary": [
   "南非連接航空經濟艙",
   "1 件 8 kg",
   "56 × 36 × 23 cm 內",
   "合計 20 kg",
   "商務艙一般託運 30 kg，聯程另查。"
  ],
  "access": "指定國內及區域航線的商務艙 C、J、Z、D、全額經濟艙 Y 或符合條件的 Skybucks Emerald 會員適用，尖峰時段受限。",
  "bagSources": [
   [
    "行李 · flyairlink.com",
    "https://www.flyairlink.com/sites/default/files/files/4ZNBR5-Airlink-4Z-Baggage-Policy-20-Nov-26.pdf#page=4"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · flyairlink.com",
    "https://www.flyairlink.com/slow-lounge-access"
   ]
  ]
 },
 "WB": {
  "summary": [
   "盧安達航空經濟艙",
   "合計 10 kg",
   "1 件手提及 1 件個人物品，約翰尼斯堡出發合計 7 kg",
   "1 或 2 件",
   "Lite 1 件，Saver、Classic、Flex 2 件，每件 23 kg。"
  ],
  "access": "盧安達航空班機商務艙旅客可用機場 Dream Lounge。亦可向接待櫃檯洽詢付費入場，視容量而定。",
  "bagSources": [
   [
    "行李 · rwandair.com",
    "https://www.rwandair.com/us-en/information/prepare-to-fly/baggage"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · rwandair.com",
    "https://www.rwandair.com/rw-en/information/prepare-to-fly/dream-lounge"
   ]
  ]
 },
 "LM": {
  "summary": [
   "一般航線 Fly／Fly Flex／Fly Flex +",
   "6 kg",
   "另可攜帶小型手袋",
   "15／23／30 kg",
   "Fly 15 kg、Fly Flex 23 kg、Fly Flex + 30 kg。奧克尼群島島際航班另計。"
  ],
  "access": "洛根航空表示在格拉斯哥沒有自營館。另有機場 UpperDeck Lounge，須獨立確認入場與付費方式，機票本身不保證入場。 這是機場另售的服務，未確認有航空公司提供的免費入場權益。",
  "label": "機場另購",
  "bagSources": [
   [
    "行李 1 · loganair.co.uk",
    "https://www.loganair.co.uk/luggage/"
   ],
   [
    "行李 2 · loganair.co.uk",
    "https://www.loganair.co.uk/faqs/"
   ]
  ],
  "loungeSources": [
   [
    "貴賓室 · loganair.co.uk",
    "https://www.loganair.co.uk/en-gb/flights-from-glasgow"
   ]
  ]
 },
 "3C": {
  "summary": [
   "一般 Saver 或 Full Economy",
   "1 件 7 kg",
   "手提依機型及可用空間安排",
   "1 或 2 件",
   "Saver 1 件，Full Economy 2 件，每件 23 kg。"
  ],
  "access": "查塔姆航空從奧克蘭國內航廈 A 區辦理報到。機場的 Strata Lounge 位於國際線出境區，搭國內線不能直接前往。",
  "label": "航廈限制",
  "bagSources": [
   [
    "行李 · airchathams.co.nz",
    "https://www.airchathams.co.nz/book-and-manage/baggage"
   ]
  ],
  "loungeSources": [
   [
    "查塔姆航空 · 報到",
    "https://www.airchathams.co.nz/book-and-manage/faqs"
   ],
   [
    "奧克蘭機場 · 國際線館別",
    "https://www.prod.aucklandairport.co.nz/eat-and-relax/strata-lounge"
   ]
  ]
 }
};
