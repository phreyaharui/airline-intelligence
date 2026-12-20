'use strict';
// Use one entry per location. Each access method has its own eligibility and hours.
const cardLoungeGuide = {
  updated: '2026.12.20',
  airports: {
    "TPE": [
      "台北桃園",
      "桃園國際機場 臺北 台灣 Taiwan Taipei Taoyuan"
    ],
    "TSA": [
      "台北松山",
      "台北松山 臺北松山 Songshan Taiwan Taipei 台灣"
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
    "NGO": [
      "名古屋中部",
      "日本 Japan Nagoya Chubu Centrair"
    ],
    "CTS": [
      "札幌新千歲",
      "日本 Japan Sapporo New Chitose"
    ],
    "FUK": [
      "福岡",
      "日本 Japan Fukuoka"
    ],
    "OKA": [
      "沖繩那霸",
      "日本 Japan Okinawa Naha"
    ],
    "ICN": [
      "首爾仁川",
      "韓國 Seoul Incheon Korea"
    ],
    "SIN": [
      "新加坡樟宜",
      "Singapore Changi"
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
    "HNL": [
      "檀香山",
      "美國 夏威夷 Honolulu Hawaii USA"
    ],
    "LAX": [
      "洛杉磯",
      "美國 Los Angeles USA"
    ],
    "SFO": [
      "舊金山",
      "美國 三藩市 San Francisco USA"
    ],
    "JFK": [
      "紐約甘迺迪",
      "美國 New York Kennedy USA"
    ],
    "LHR": [
      "倫敦希斯洛",
      "英國 London Heathrow UK"
    ],
    "FRA": [
      "法蘭克福",
      "德國 Frankfurt Germany"
    ],
    "AKJ": [
      "旭川",
      "日本 Japan Asahikawa"
    ],
    "AOJ": [
      "青森",
      "日本 Japan Aomori"
    ],
    "AXT": [
      "秋田",
      "日本 Japan Akita"
    ],
    "FSZ": [
      "富士山靜岡",
      "日本 Japan Mt Fuji Shizuoka"
    ],
    "HIJ": [
      "廣島",
      "日本 Japan Hiroshima"
    ],
    "HKD": [
      "函館",
      "日本 Japan Hakodate"
    ],
    "HSG": [
      "九州佐賀",
      "日本 Japan Saga"
    ],
    "ITM": [
      "大阪伊丹",
      "日本 Japan Osaka Itami"
    ],
    "IZO": [
      "出雲",
      "日本 Japan Izumo Enmusubi"
    ],
    "KCZ": [
      "高知龍馬",
      "日本 Japan Kochi Ryoma"
    ],
    "KIJ": [
      "新潟",
      "日本 Japan Niigata"
    ],
    "KKJ": [
      "北九州",
      "日本 Japan Kitakyushu"
    ],
    "KMI": [
      "宮崎",
      "日本 Japan Miyazaki"
    ],
    "KMJ": [
      "阿蘇熊本",
      "日本 Japan Aso Kumamoto"
    ],
    "KMQ": [
      "小松",
      "日本 Japan Komatsu"
    ],
    "KOJ": [
      "鹿兒島",
      "日本 Japan Kagoshima"
    ],
    "MYJ": [
      "日本松山",
      "日本 Japan Matsuyama 愛媛"
    ],
    "NGS": [
      "長崎",
      "日本 Japan Nagasaki"
    ],
    "OIT": [
      "大分",
      "日本 Japan Oita"
    ],
    "OKJ": [
      "岡山桃太郎",
      "日本 Japan Okayama Momotaro"
    ],
    "SDJ": [
      "仙台",
      "日本 Japan Sendai"
    ],
    "TAK": [
      "高松",
      "日本 Japan Takamatsu"
    ],
    "TKS": [
      "德島",
      "日本 Japan Tokushima"
    ],
    "TOY": [
      "富山",
      "日本 Japan Toyama"
    ],
    "UBJ": [
      "山口宇部",
      "日本 Japan Yamaguchi Ube"
    ],
    "UKB": [
      "神戶",
      "日本 Japan Kobe"
    ],
    "YGJ": [
      "米子鬼太郎",
      "日本 Japan Yonago Kitaro"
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
    "cjak.0": "https://www.prioritypass.com/zh-Hant-TW/lounges/japan/fukuoka-itazuke-air-base/fuk3-lounge-fukuoka",
    "ckczs.1": "https://www.orico.co.jp/creditcard/service/gold/airport/kouchi/",
    "ckom.0": "https://www.komatsuairport.jp/facility/service02.html",
    "ckorea.3": "https://www.airport.kr/ap_en/1546/subview.do",
    "ckorea4.0": "https://en.dragonpass.com.cn/lounge/101957",
    "cmbk3.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKK3",
    "cmbk6.0": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=BKK6",
    "cmbkk.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKK2",
    "cmbkk.3": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=BKK1",
    "cmfra.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=FRA15",
    "cmfra.1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=FRA3",
    "cmfuk.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=FUK3",
    "cmhanoi.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HAN3",
    "cmhkg.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HKG4",
    "cmhkg.1": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=HKG5",
    "cmhkg.2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HKG10",
    "cmhn.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HNL5",
    "cmicn.1": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=ICN8",
    "cmicn.2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ICN2",
    "cmicn.3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ICN3",
    "cmicn.4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ICN9",
    "cmkix.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KIX12",
    "cmkl.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KUL11",
    "cmlhr.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LHR31",
    "cmnrt.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=NRT12",
    "cmnrt.1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TOK",
    "cmnrt.2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=NRT13",
    "cmpvg.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PVG6",
    "cmsg.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SGN5",
    "cmsin.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SIN14",
    "cmsin.1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SIN12",
    "cmsin.2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SIN13",
    "cmsin4.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SIN20",
    "cmsinpp.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SIN16",
    "cmtaya.0": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/TSA/Plaza-Premium-Lounge-Internationales-Terminal-PBdBbr647m/",
    "cmtpe.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TPE9",
    "cmtsa.0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TSA3",
    "cmtyo.0": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=TYO",
    "cttsa.0": "https://www.prioritypass.com/en-GB/lounges/taiwan-region/taipei-songshan/tsa3-plaza-premium-lounge",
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
    "fszos.0": "https://www.mtfuji-shizuokaairport.jp/enjoy/service/lounge-69221/",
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
    "iphnl.0": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/honolulu-international/hnl5-i-a-s-s-hawaii-lounge",
    "itmos.1": "https://www.osaka-airport.co.jp/lounge/lounge-osaka",
    "jcb.0": "https://www.tw.jcb/zh-tw/consumers/platinum/airport-lounge/index.html",
    "jp31": "https://www.hokkaido-airports.com/zh-CHT/asahikawa/service/",
    "jp32": "https://www.hokkaido-airports.com/zh-CHT/new-chitose/service/waitingroom-lounge/dmstc-lounge/",
    "jp33": "https://www.hokkaido-airports.com/zh-CHT/hakodate/service/waitingroom-lounge/business-lounge/",
    "jp34": "https://www.aomori-airport.co.jp/facility/lounge",
    "jp35": "https://www.akita-airport.com/tw/pages/tw-service",
    "jp36": "https://www.sendai-airport.co.jp/service/business-lounge.html",
    "jp41": "https://www.centrair.jp/tzh/service/lounge/premium.html",
    "jp42": "https://www.niigata-airport.gr.jp/facility/detail/?lang=zhHant&uid=jr6jDeMhxFTu3KE9hHBaYeJ0RHFr6tLf7IAJIzsdJbEbVYI2YX4hmVpINET5eUPR",
    "jp43": "https://www.toyama-airport.co.jp/feetup/551",
    "jp48": "https://www.okayama-airport.org/facility/2647",
    "jp49": "https://www.hij.airport.jp/tw/service/lounge.html",
    "jp50": "https://www.yonago-air.com/shop/lounge-daisen",
    "jp51": "https://www.izumo-airport.co.jp/airport-guide/card-lounge",
    "jp52": "https://www.yamaguchiube-airport.jp/shopping_other/kirara/",
    "jp53": "https://www.takamatsu-airport.com/shop/loungesanuki/",
    "jp54": "https://www.tokushima-airport.co.jp/en/lounge/",
    "jp55": "https://www.matsuyama-airport.co.jp/service/business-lounge.html",
    "jp56": "https://www.matsuyama-airport.co.jp/service/skylounge.html",
    "jp58": "https://www.fukuoka-airport.jp/tw/service/card-lounge01.html",
    "jp59": "https://www.fukuoka-airport.jp/tw/service/card-lounge01-s.html",
    "jp60": "https://www.fukuoka-airport.jp/tw/service/card-lounge02.html",
    "jp61": "https://english.kitakyu-air.jp/rev-airport-guide/rev-lounge.html",
    "jp62": "https://saga-ab.jp/furniture_service/lounge/",
    "jp64": "https://nagasaki-airport.jp/tw/facility/guide/",
    "jp65": "https://www.kumamoto-airport.co.jp/zh-TW/facilities/lounge/",
    "jp66": "https://www.miyazaki-airport.co.jp/shisetsu/cardlounge",
    "jp67": "https://www.koj-ab.co.jp/hant/service/skylounge-nanohana.html",
    "jp68": "https://www.naha-airport.co.jp/zh-hant/service/pay_area/lounge-hana/",
    "jp69": "https://www.iass.co.jp/en/lounge/hawaii.html",
    "kix.0": "https://www.prioritypass.com/en-GB/lounges/japan/kansai-international/kix12-airport-cafe-lounge-nodoka",
    "kixno.0": "https://www.kansai-airport.or.jp/tw/service/lounge/credit-card",
    "kl.2": "https://www.prioritypass.com/zh-Hant-TW/lounges/malaysia/kuala-lumpur-international/kul11-sphere-lounge",
    "klp.0": "https://www.samasamahotels.com/sphere/",
    "lh.0": "https://www.prioritypass.com/en-GB/lounges/united-kingdom/heathrow/lhr31-blush-lounge-by-plaza-premium-group",
    "m1.0": "https://airport.mastercard.com/en/faq",
    "mvpp.1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TPE7",
    "mvpp.2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TPE5",
    "mvpp.3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TPE6",
    "nar.0": "https://www.iass.co.jp/en/lounge/narita.html",
    "narpp.0": "https://www.prioritypass.com/en-GB/lounges/japan/narita-international/tyo-executive-lounge-2",
    "oitos.0": "https://www.oita-airport.jp/guide/loungekunisaki.s",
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
    "tp.2": "https://www.prioritypass.com/zh-Hant-TW/lounges/taiwan-region/taiwan-taoyuan-international/tpe9-oriental-club-lounge",
    "ukbos.0": "https://www.kairport.co.jp/tw/service/lounge/lounge-kobe",
    "vc6.1": "https://www.visa.com.tw/support.html"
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
        },
        "mc": {
          "source": "mvpp.2",
          "rule": "最多停留 2 小時。方案名錄列 05:00–23:00，請先確認館方時間。"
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
        },
        "mc": {
          "source": "mvpp.3",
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
        },
        "mc": {
          "source": "mvpp.1",
          "rule": "最多停留 2 小時。方案名錄列 05:00–21:00，請先確認館方時間。"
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
        },
        "mc": {
          "source": "cmtpe.0",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "note": "Oriental Club Lounge。23:00–翌日 05:00 座位和餐飲有限，暫停淋浴服務。"
    },
    {
      "code": "TSA",
      "terminal": "T1",
      "name": "環亞機場貴賓室",
      "place": "國際線出境後 3 樓，近 8 號登機門",
      "hours": "05:30–20:00",
      "methods": {
        "amex": {
          "source": "cmtaya.0",
          "rule": "最多停留 2 小時。"
        },
        "pp": {
          "source": "cttsa.0",
          "rule": "最多停留 2 小時。"
        },
        "mc": {
          "source": "cmtsa.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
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
        },
        "mc": {
          "source": "cmhkg.1",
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
        },
        "mc": {
          "source": "cmhkg.0",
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
        },
        "mc": {
          "source": "cmhkg.2",
          "rule": "最多停留 2 小時。",
          "window": "08:00–翌日 01:00"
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
        },
        "mc": {
          "source": "cmnrt.1",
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
      "terminal": "T1",
      "name": "IASS Superior Lounge · NOA",
      "place": "國際線出境後 3 樓，近 26 號登機門",
      "hours": "07:30–21:00",
      "methods": {
        "pp": {
          "source": "ppn.2",
          "rule": "最多停留 2 小時。"
        },
        "mc": {
          "source": "cmnrt.0",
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
        },
        "mc": {
          "source": "cmtyo.0",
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
        },
        "mc": {
          "source": "cmnrt.2",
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
        },
        "mc": {
          "source": "cmkix.0",
          "rule": "最多停留 3 小時。本人及同行者均須持 12 小時內出發的登機證，餐飲及淋浴依所選組合提供。"
        }
      },
      "features": "飲料、淋浴"
    },
    {
      "code": "KIX",
      "terminal": "T1",
      "name": "NORTH LOUNGE",
      "place": "國際線出境後 3 樓北側",
      "hours": "07:00–23:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "kixno.0"
      ]
    },
    {
      "code": "NGO",
      "terminal": "T1",
      "name": "Premium Lounge Centrair",
      "place": "第 1 航廈 3 樓出發大廳",
      "hours": "06:45–20:45",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "note": "搭乘第 2 航廈航班的旅客可在第 1 航廈使用，請預留移動時間。",
      "sources": [
        "jp41"
      ]
    },
    {
      "code": "CTS",
      "terminal": "國內線",
      "name": "Super Lounge",
      "place": "國內線航廈 3 樓",
      "hours": "07:00–20:30",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp32"
      ]
    },
    {
      "code": "CTS",
      "terminal": "國內線",
      "name": "Super Lounge Annex",
      "place": "國內線航廈 4 樓",
      "hours": "07:00–20:30",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp32"
      ]
    },
    {
      "code": "FUK",
      "terminal": "國內線",
      "name": "LOUNGE TIME / NORTH",
      "place": "國內線航廈安檢前 1 樓",
      "hours": "06:00–20:30",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp58"
      ]
    },
    {
      "code": "FUK",
      "terminal": "國內線",
      "name": "LOUNGE TIME / SOUTH",
      "place": "國內線航廈安檢後 2 樓",
      "hours": "06:00–21:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp59"
      ]
    },
    {
      "code": "FUK",
      "terminal": "國際線",
      "name": "LOUNGE TIME INTERNATIONAL",
      "place": "國際線出境後 3 樓，近 56 號登機門",
      "hours": "出境審查開始至 21:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp60"
      ]
    },
    {
      "code": "FUK",
      "terminal": "國際線",
      "name": "Lounge Fukuoka",
      "place": "國際線出境後 4 樓",
      "hours": "07:00–21:15",
      "methods": {
        "pp": {
          "source": "cjak.0",
          "rule": "最多停留 3 小時。最多攜伴 4 人。"
        },
        "mc": {
          "source": "cmfuk.0",
          "rule": "最多停留 3 小時。最多攜伴 4 人。開放時間依航班調整，請先確認。"
        }
      },
      "features": "飲料、付費會議設施",
      "note": "同航廈的 LOUNGE TIME INTERNATIONAL 位於 3 樓，請依權益選館。"
    },
    {
      "code": "OKA",
      "terminal": "國內線",
      "name": "Lounge Hana",
      "place": "國內線 4 樓",
      "hours": "08:00–20:00，最後受理 19:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "飲料",
      "sources": [
        "jp68"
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
          "rule": "最多停留 5 小時，不接受兒童入場。"
        },
        "mc": {
          "source": "cmicn.1",
          "rule": "最多停留 5 小時。"
        },
        "dp": {
          "source": "ckorea4.0",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "餐飲",
      "sources": [
        "ckorea.3"
      ],
      "warning": "登機門依仁川機場公告。部分權益名錄標示為 25 號，請依現場指標確認。"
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
        },
        "mc": {
          "source": "cmicn.4",
          "rule": "最多停留 5 小時。"
        }
      },
      "features": "餐飲",
      "sources": [
        "ckorea.3"
      ],
      "warning": "登機門依仁川機場公告。部分權益名錄標示為 29 號，請依現場指標確認。"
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
        },
        "mc": {
          "source": "cmicn.2",
          "rule": "最多停留 3 小時。本人及同行者均須出示已確認的當日登機證。"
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
        },
        "mc": {
          "source": "cmicn.3",
          "rule": "最多停留 3 小時。本人及同行者均須出示已確認的當日登機證。"
        }
      },
      "features": "餐飲",
      "sources": [
        "icnic.1"
      ]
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
        },
        "mc": {
          "source": "cmsin.1",
          "rule": "最多停留 3 小時。"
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
        },
        "mc": {
          "source": "cmsinpp.0",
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
        },
        "mc": {
          "source": "cmsin.2",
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
        },
        "mc": {
          "source": "cmsin.0",
          "rule": "最多停留 3 小時。"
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
        },
        "mc": {
          "source": "cmsin4.0",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴",
      "sources": [
        "sg4.1"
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
        },
        "mc": {
          "source": "cmbkk.3",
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
        },
        "mc": {
          "source": "cmbk3.0",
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
        },
        "mc": {
          "source": "cmbk6.0",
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
        },
        "mc": {
          "source": "cmbkk.0",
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
        },
        "mc": {
          "source": "cmpvg.0",
          "rule": "最多停留 2 小時。限出發旅客。",
          "window": "06:00 至末班機"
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
        },
        "mc": {
          "source": "cmkl.0",
          "rule": "最多停留 3 小時。方案名錄列 07:00–23:00，請先確認館方時間。"
        }
      },
      "features": "餐飲",
      "warning": "飯店與會籍方案公告的開門時間不同，早班機旅客請先向館方確認。",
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
        },
        "mc": {
          "source": "cmsg.0",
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
        },
        "mc": {
          "source": "cmhanoi.0",
          "rule": "最多停留 3 小時。"
        }
      },
      "features": "餐飲、Wi-Fi"
    },
    {
      "code": "HNL",
      "terminal": "T2",
      "name": "IASS Hawaii Lounge",
      "place": "安檢後往中央指廊 Garden Court，搭電梯或走樓梯至地面層",
      "hours": "07:30–18:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "iphnl.0"
        },
        "mc": {
          "source": "cmhn.0"
        }
      },
      "features": "無酒精飲料、Wi-Fi，不供餐",
      "sources": [
        "jp69"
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
        },
        "mc": {
          "source": "cmlhr.0",
          "rule": "最多停留 2 小時。限國際線及轉機旅客。"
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
        },
        "mc": {
          "source": "cmfra.1",
          "rule": "最多停留 3 小時。須出示當日出發登機證。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "note": "轉機旅客需先離開管制區，請確認入境資格並預留再次安檢的時間。"
    },
    {
      "code": "FRA",
      "terminal": "T3",
      "name": "Priority Lounge",
      "place": "國際線安檢與證照查驗後 5 樓",
      "hours": "06:15–21:15",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "pp": {
          "source": "fr3.0",
          "rule": "最多停留 3 小時。"
        },
        "mc": {
          "source": "cmfra.0",
          "rule": "最多停留 3 小時。限國際線。"
        }
      },
      "features": "餐飲、安靜區"
    },
    {
      "code": "AKJ",
      "terminal": "國內線",
      "name": "LOUNGE TAISETSU",
      "place": "國內線航廈 3 樓",
      "hours": "08:00–20:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp31"
      ]
    },
    {
      "code": "AOJ",
      "terminal": "航廈",
      "name": "Airport Lounge",
      "place": "旅客航廈 2 樓",
      "hours": "首班機起飛前 1 小時至末班機起飛前 15 分鐘",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp34"
      ]
    },
    {
      "code": "AXT",
      "terminal": "國內線",
      "name": "ROYALSKY LOUNGE",
      "place": "國內線航廈 2 樓",
      "hours": "06:50–20:35",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp35"
      ]
    },
    {
      "code": "FSZ",
      "terminal": "航廈",
      "name": "YOUR LOUNGE",
      "place": "旅客航廈 2 樓，美食街旁",
      "hours": "06:40–18:30",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "fszos.0"
      ]
    },
    {
      "code": "HIJ",
      "terminal": "國內線",
      "name": "YAMANAMI VILLA",
      "place": "航廈 3 樓，國內線貴賓室",
      "hours": "06:45–20:40",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp49"
      ]
    },
    {
      "code": "HKD",
      "terminal": "國內線",
      "name": "Business Lounge A Spring.",
      "place": "國內線航廈 2 樓",
      "hours": "07:00–19:30",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp33"
      ]
    },
    {
      "code": "HSG",
      "terminal": "航廈",
      "name": "Premium Lounge SAGANOGARA",
      "place": "旅客航廈 2 樓",
      "hours": "08:30 至國內線末班機開始登機",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp62"
      ]
    },
    {
      "code": "ITM",
      "terminal": "中央航廈",
      "name": "Lounge Osaka",
      "place": "中央航廈 3 樓，飯店及信用卡貴賓室區",
      "hours": "06:30–20:00，最後受理 19:45",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "itmos.1"
      ]
    },
    {
      "code": "IZO",
      "terminal": "國內線",
      "name": "Izumo Enmusubi Airport Lounge",
      "place": "國內線出發大廳 2 樓，安檢口對面",
      "hours": "首班機起飛前 50 分鐘至 19:15",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "電話亭",
      "sources": [
        "jp51"
      ]
    },
    {
      "code": "KCZ",
      "terminal": "航廈",
      "name": "LOUNGE BLUE SKY",
      "place": "安檢前，旅客航廈 2 樓",
      "hours": "依首末班機調整，出發前請確認",
      "methods": {
        "jp": {
          "source": "jcb.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "",
      "sources": [
        "ckczs.1"
      ]
    },
    {
      "code": "KIJ",
      "terminal": "航廈",
      "name": "Airium Lounge",
      "place": "旅客航廈 3 樓",
      "hours": "07:10–19:20，最後受理 19:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp42"
      ]
    },
    {
      "code": "KKJ",
      "terminal": "國內線",
      "name": "Lounge Himawari",
      "place": "國內線安檢後 2 樓候機區",
      "hours": "07:00–21:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp61"
      ]
    },
    {
      "code": "KMI",
      "terminal": "航廈",
      "name": "Bougain Lounge Hinata",
      "place": "旅客航廈 1 樓大廳西側",
      "hours": "07:00–20:00",
      "methods": {
        "jp": {
          "source": "jcb.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "",
      "sources": [
        "jp66"
      ]
    },
    {
      "code": "KMJ",
      "terminal": "航廈",
      "name": "Lounge ASO",
      "place": "航廈 3 樓登機候機區",
      "hours": "06:30 至末班機起飛",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp65"
      ]
    },
    {
      "code": "KMQ",
      "terminal": "航廈",
      "name": "SkyLounge Hakusan",
      "place": "旅客航廈 2 樓",
      "hours": "07:00–19:30",
      "methods": {
        "jp": {
          "source": "jcb.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "",
      "sources": [
        "ckom.0"
      ]
    },
    {
      "code": "KOJ",
      "terminal": "國內線",
      "name": "Sky Lounge Nanohana",
      "place": "國內線航廈",
      "hours": "07:00–20:00",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "自助飲料、報刊",
      "sources": [
        "jp67"
      ]
    },
    {
      "code": "MYJ",
      "terminal": "航廈",
      "name": "Business Lounge",
      "place": "旅客航廈 2 樓",
      "hours": "06:00–19:30，最後受理 19:15",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp55"
      ]
    },
    {
      "code": "MYJ",
      "terminal": "航廈",
      "name": "Sky Lounge",
      "place": "旅客航廈 3 樓",
      "hours": "08:30–19:30，最後受理 19:15",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp56"
      ]
    },
    {
      "code": "NGS",
      "terminal": "航廈",
      "name": "Business Lounge Azalea",
      "place": "旅客航廈 2 樓",
      "hours": "06:45–20:40",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp64"
      ]
    },
    {
      "code": "OIT",
      "terminal": "國內線",
      "name": "Lounge Kunisaki",
      "place": "國內線安檢後 2 樓候機區",
      "hours": "06:40 至末班機起飛前 15 分鐘",
      "methods": {
        "jp": {
          "source": "jcb.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "",
      "sources": [
        "oitos.0"
      ]
    },
    {
      "code": "OKJ",
      "terminal": "航廈",
      "name": "Lounge Muscat",
      "place": "旅客航廈 3 樓",
      "hours": "07:15–19:45",
      "methods": {
        "jp": {
          "source": "jcb.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "",
      "sources": [
        "jp48"
      ]
    },
    {
      "code": "SDJ",
      "terminal": "航廈",
      "name": "Business Lounge EAST SIDE",
      "place": "旅客航廈 3 樓",
      "hours": "07:00–20:30",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp36"
      ]
    },
    {
      "code": "TAK",
      "terminal": "國內線",
      "name": "Lounge Sanuki",
      "place": "國內線出發大廳 2 樓東側",
      "hours": "06:00 至末班機安檢截止",
      "methods": {
        "jp": {
          "source": "jcb.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "插座、USB 充電",
      "sources": [
        "jp53"
      ]
    },
    {
      "code": "TKS",
      "terminal": "航廈",
      "name": "Airport Lounge Vortis",
      "place": "旅客航廈 3 樓",
      "hours": "06:45–20:05",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "sources": [
        "jp54"
      ]
    },
    {
      "code": "TOY",
      "terminal": "國內線",
      "name": "Lounge Raicho",
      "place": "國內線 2 樓",
      "hours": "06:00–07:05、08:30–17:45，週四第二時段至 18:05",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "Wi-Fi",
      "sources": [
        "jp43"
      ]
    },
    {
      "code": "UBJ",
      "terminal": "國內線",
      "name": "Lounge Kirara",
      "place": "國內線航廈 3 樓",
      "hours": "06:40–20:00",
      "methods": {
        "jp": {
          "source": "jcb.0",
          "rule": "最多停留 2 小時。"
        }
      },
      "features": "",
      "sources": [
        "jp52"
      ]
    },
    {
      "code": "UKB",
      "terminal": "T1",
      "name": "Lounge Kobe",
      "place": "第 1 航廈安檢後 2 樓",
      "hours": "06:15 至末班機起飛前 10 分鐘",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "飲料、報刊、網路",
      "sources": [
        "ukbos.0"
      ]
    },
    {
      "code": "YGJ",
      "terminal": "航廈",
      "name": "Lounge Daisen",
      "place": "旅客航廈 2 樓",
      "hours": "首班機起飛前 1 小時至末班機起飛前 15 分鐘",
      "methods": {
        "jp": {
          "source": "jcb.0"
        }
      },
      "features": "",
      "note": "末班機預定起飛前 30 分鐘停止受理。",
      "sources": [
        "jp50"
      ]
    }
  ]
};
