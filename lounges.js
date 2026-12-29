// Each entry belongs to the specified operating carrier and airport. Source indices point to the reference pairs below.
const loungeGuide = {
 "airports": {
  "SFO": "舊金山",
  "LAX": "洛杉磯",
  "ORD": "芝加哥歐海爾",
  "EWR": "紐約紐華克",
  "IAH": "休士頓布希",
  "IAD": "華盛頓杜勒斯",
  "NRT": "東京成田",
  "LHR": "倫敦希斯洛",
  "HKG": "香港",
  "GUM": "關島",
  "MEX": "墨西哥城",
  "DEN": "丹佛",
  "TPE": "台北桃園",
  "KHH": "高雄小港",
  "BKK": "曼谷蘇凡納布",
  "TSA": "台北松山",
  "SHA": "上海虹橋",
  "PVG": "上海浦東",
  "PEK": "北京首都",
  "TFU": "成都天府",
  "CAN": "廣州白雲",
  "HGH": "杭州蕭山",
  "SZX": "深圳寶安",
  "XMN": "廈門高崎",
  "MFM": "澳門",
  "HND": "東京羽田",
  "FUK": "福岡",
  "KIX": "大阪關西",
  "CTS": "札幌新千歲",
  "SDJ": "仙台",
  "KMQ": "小松",
  "HKD": "函館",
  "OKA": "沖繩那霸",
  "AOJ": "青森",
  "MYJ": "日本松山",
  "GMP": "首爾金浦",
  "ICN": "首爾仁川",
  "PUS": "釜山金海",
  "UKB": "神戶",
  "HAN": "河內內排",
  "SGN": "胡志明市新山一",
  "DAD": "峴港",
  "CNX": "清邁",
  "DPS": "峇里島登巴薩",
  "CGK": "雅加達",
  "KUL": "吉隆坡",
  "SIN": "新加坡樟宜",
  "MNL": "馬尼拉",
  "CEB": "宿霧",
  "CRK": "克拉克",
  "KTI": "金邊德崇",
  "DEL": "德里",
  "BNE": "布里斯本",
  "YVR": "溫哥華",
  "DFW": "達拉斯沃斯堡",
  "JFK": "紐約甘迺迪",
  "SEA": "西雅圖塔科馬",
  "AMS": "阿姆斯特丹史基浦",
  "MUC": "慕尼黑",
  "MXP": "米蘭馬爾彭薩",
  "CDG": "巴黎戴高樂",
  "VIE": "維也納",
  "SYD": "雪梨",
  "RMQ": "台中清泉崗",
  "PEN": "檳城",
  "ONT": "安大略（加州）",
  "PHX": "鳳凰城",
  "FSZ": "靜岡",
  "SAI": "暹粒",
  "MEL": "墨爾本",
  "PER": "伯斯",
  "KOJ": "鹿兒島",
  "USM": "蘇梅島",
  "CMB": "可倫坡",
  "HKT": "普吉島",
  "FRA": "法蘭克福",
  "YYZ": "多倫多皮爾遜",
  "BOS": "波士頓",
  "MIA": "邁阿密",
  "PHL": "費城",
  "ASP": "愛麗斯泉",
  "HNL": "檀香山",
  "MAD": "馬德里",
  "BCN": "巴塞隆納",
  "BOG": "波哥大",
  "SAL": "聖薩爾瓦多",
  "GUA": "瓜地馬拉市",
  "PTY": "巴拿馬城",
  "EZE": "布宜諾斯艾利斯",
  "BEY": "貝魯特",
  "DOH": "杜哈",
  "DXB": "杜拜",
  "AUH": "阿布達比",
  "NBO": "奈洛比",
  "EDI": "愛丁堡",
  "IST": "伊斯坦堡",
  "CAI": "開羅",
  "ADD": "阿迪斯阿貝巴",
  "JNB": "約翰尼斯堡",
  "CMN": "卡薩布蘭卡",
  "LGW": "倫敦蓋威克",
  "LIS": "里斯本",
  "AMM": "安曼",
  "NGO": "名古屋中部",
  "MAN": "曼徹斯特",
  "TAS": "塔什干",
  "FOC": "福州長樂",
  "TSN": "天津濱海",
  "JJN": "泉州晉江",
  "ZRH": "蘇黎世",
  "HEL": "赫爾辛基",
  "ATL": "亞特蘭大",
  "LAS": "拉斯維加斯",
  "ATH": "雅典",
  "ACC": "阿克拉",
  "BLQ": "波隆那",
  "ORY": "巴黎奧利",
  "FCO": "羅馬菲烏米奇諾",
  "LCA": "拉納卡",
  "SKG": "塞薩洛尼基",
  "FIH": "金夏沙恩吉利",
  "ZAG": "札格瑞布",
  "OTP": "布加勒斯特亨利科安德",
  "DUB": "都柏林",
  "LIN": "米蘭利納特",
  "TLS": "土魯斯",
  "NCE": "尼斯",
  "LTN": "倫敦魯頓",
  "BRS": "布里斯托",
  "BHX": "伯明罕",
  "STN": "倫敦史坦斯特德",
  "JER": "澤西島",
  "PPT": "大溪地法阿",
  "KGL": "吉佳利",
  "KEF": "凱夫拉維克",
  "VCP": "坎皮納斯維拉科波斯",
  "MRU": "模里西斯",
  "AMD": "阿默達巴德",
  "KWI": "科威特",
  "SCL": "聖地牙哥",
  "BAH": "巴林",
  "PQC": "富國島",
  "YYC": "卡加利",
  "BWN": "汶萊",
  "DMK": "曼谷廊曼",
  "ALA": "阿拉木圖",
  "DUR": "德班",
  "CPT": "開普敦",
  "NOU": "努美阿",
  "GIG": "里約熱內盧加利昂",
  "GRU": "聖保羅瓜魯尤斯",
  "ITM": "大阪伊丹",
  "TNN": "台南",
  "CJJ": "清州",
  "HBA": "荷巴特",
  "ADL": "阿得雷德",
  "AKL": "奧克蘭",
  "BLR": "班加羅爾",
  "PKX": "北京大興",
  "BRU": "布魯塞爾",
  "CNS": "凱恩斯",
  "MAA": "清奈",
  "CKG": "重慶江北",
  "CHC": "基督城",
  "CPH": "哥本哈根",
  "DRW": "達爾文",
  "DVO": "達沃",
  "DAC": "達卡",
  "HYD": "海德拉巴",
  "KTM": "加德滿都",
  "COK": "柯枝",
  "CCU": "加爾各答",
  "MLE": "馬列",
  "KNO": "棉蘭瓜拉納穆",
  "BOM": "孟買",
  "SUB": "泗水",
  "WSI": "西雪梨",
  "RGN": "仰光",
  "APW": "阿皮亞法萊奧洛",
  "OOL": "黃金海岸",
  "WLG": "威靈頓",
  "NAN": "楠迪",
  "RAR": "拉洛東加",
  "TIJ": "蒂華納",
  "BER": "柏林布蘭登堡",
  "BEG": "貝爾格勒",
  "PRG": "布拉格",
  "BUD": "布達佩斯",
  "OSL": "奧斯陸",
  "SVO": "莫斯科謝列梅捷沃",
  "LED": "聖彼得堡",
  "VVO": "海參崴",
  "IKT": "伊爾庫茨克",
  "LPQ": "龍坡邦",
  "VTE": "永珍",
  "CXR": "芽莊金蘭",
  "JED": "吉達",
  "GLA": "格拉斯哥",
  "TAO": "青島膠東",
  "SHE": "瀋陽桃仙",
  "DLC": "大連周水子",
  "WUH": "武漢天河",
  "ARN": "斯德哥爾摩阿蘭達",
  "HIJ": "廣島",
  "TAE": "大邱",
  "XIY": "西安咸陽",
  "VDO": "雲屯",
  "VCA": "芹苴",
  "RIX": "里加",
  "AAL": "奧爾堡",
  "AGA": "阿加迪爾",
  "ALC": "阿利坎特",
  "AYT": "安塔利亞",
  "UIH": "歸仁符吉",
  "DLI": "大叻蓮姜",
  "KMG": "昆明長水",
  "YUL": "蒙特婁特魯多",
  "LGA": "紐約拉瓜迪亞",
  "DCA": "華盛頓雷根",
  "CLT": "夏洛特道格拉斯",
  "SLC": "鹽湖城",
  "SAN": "聖地牙哥（加州）",
  "ANC": "安克拉治",
  "PDX": "波特蘭（奧勒岡州）",
  "MSP": "明尼阿波利斯聖保羅",
  "DTW": "底特律都會",
  "BAQ": "巴蘭幾亞",
  "BGA": "布卡拉曼加",
  "CLO": "卡利",
  "CTG": "卡塔赫納",
  "MDE": "麥德林",
  "SJO": "聖荷西（哥斯大黎加）",
  "SDQ": "聖多明哥美洲",
  "UIO": "基多",
  "GYE": "瓜亞基爾",
  "HAV": "哈瓦那何塞馬蒂",
  "LIM": "利馬豪爾赫查維茲",
  "PLZ": "伊莉莎白港",
  "TNR": "安塔那那利佛",
  "LOS": "拉哥斯",
  "ABV": "阿布加",
  "DSS": "達喀爾",
  "BJL": "班竹",
  "RAK": "馬拉喀什",
  "ABJ": "阿必尚",
  "ALG": "阿爾及爾",
  "BKO": "巴馬科",
  "BGF": "班基",
  "BZV": "布拉薩市",
  "CKY": "柯那克里",
  "COO": "柯多努",
  "DLA": "杜阿拉",
  "FNA": "自由城隆吉",
  "LBV": "自由市",
  "LFW": "洛梅",
  "SSG": "馬拉博",
  "ROB": "蒙羅維亞羅伯茲",
  "NIM": "尼阿美",
  "OUA": "瓦加杜古",
  "TUN": "突尼斯",
  "NSI": "雅溫德恩西馬倫",
  "ORN": "奧蘭",
  "NDJ": "恩賈梅納",
  "JIB": "吉布地安布利",
  "HBE": "亞歷山卓博格阿拉伯",
  "HRG": "赫爾格達",
  "SSH": "沙姆沙伊赫",
  "PNR": "黑角",
  "MRA": "米蘇拉塔",
  "NKC": "諾克少",
  "MPM": "馬布多",
  "SEZ": "塞席爾馬埃島",
  "DAR": "三蘭港",
  "JRO": "吉力馬札羅",
  "ZNZ": "桑吉巴",
  "EBB": "恩德培",
  "LUN": "路沙卡",
  "ZQN": "皇后鎮",
  "CBR": "坎培拉",
  "BME": "布魯姆",
  "CFS": "科夫斯港",
  "DPO": "德文港",
  "EMD": "艾默拉爾德",
  "GLT": "格拉德斯通",
  "KGI": "卡爾古利",
  "KTA": "卡拉薩",
  "LST": "朗塞斯頓",
  "MKY": "麥凱",
  "ROK": "羅克漢普頓",
  "TMW": "塔姆沃思",
  "TSV": "湯斯維爾",
  "POM": "莫士比港",
  "HLZ": "漢密爾頓（紐西蘭）",
  "TRG": "陶朗加",
  "NPL": "新普利茅斯",
  "NPE": "納皮爾",
  "PMR": "北帕默斯頓",
  "NSN": "尼爾森",
  "DUD": "達尼丁",
  "IVC": "因弗卡吉爾",
  "MCT": "馬斯喀特",
  "TOY": "富山",
  "TAK": "高松",
  "KMJ": "熊本",
  "CJU": "濟州",
  "SHI": "下地島",
  "TYN": "太原武宿",
  "CTU": "成都雙流",
  "CGQ": "長春龍嘉",
  "HAK": "海口美蘭",
  "HRB": "哈爾濱太平",
  "KWE": "貴陽龍洞堡",
  "CGO": "鄭州新鄭",
  "CSX": "長沙黃花",
  "NNG": "南寧吳圩",
  "HET": "呼和浩特盛樂",
  "LXA": "拉薩貢嘎",
  "WNZ": "溫州龍灣",
  "URC": "烏魯木齊天山",
  "SYX": "三亞鳳凰",
  "NKG": "南京祿口",
  "ZUH": "珠海金灣",
  "SWA": "揭陽潮汕",
  "BKI": "亞庇",
  "KCH": "古晉",
  "JHB": "新山士乃",
  "LGK": "蘭卡威",
  "BPN": "峇里巴板",
  "YIA": "日惹",
  "PKU": "北干巴魯",
  "ILO": "伊洛伊洛",
  "BCD": "巴科洛德",
  "CGY": "卡加延德奧羅",
  "PPS": "公主港",
  "GES": "桑托斯將軍城",
  "OKJ": "岡山"
 },
 "links": [
  [
   "聯航各站位置",
   "https://www.united.com/en/us/fly/travel/airport/united-club-and-lounge-locations.html"
  ],
  [
   "聯航入場條件",
   "https://www.united.com/en/us/fly/travel/airport/lounge-access.html"
  ],
  [
   "聯航票價方案",
   "https://united.mediaroom.com/2026-04-03-United-to-Introduce-Tiered-Fare-Categories%2C-Giving-Customers-More-Options-Across-Every-Type-of-Ticket"
  ],
  [
   "Polaris 位置與規則",
   "https://awardwallet.com/airlines/united-mileageplus/united-polaris-lounge/"
  ],
  [
   "夥伴資格與攜伴",
   "https://milelion.com/2026/04/16/united-cuts-polaris-lounge-access-for-singapore-airlines-and-many-star-alliance-partners/"
  ],
  [
   "機場位置",
   "https://www.flysfo.com/passengers/shop-dine-relax/lounges?page=1"
  ],
  [
   "機場位置",
   "https://www.flychicago.com/ohare/ServicesAmenities/services/Pages/lounges.aspx/"
  ],
  [
   "館別與位置",
   "https://www.flysfo.com/passengers/shop-dine-relax/lounges?page=1"
  ],
  [
   "United Club 攜伴規定",
   "https://awardwallet.com/airlines/united-mileageplus/united-club-access"
  ],
  [
   "館別與位置",
   "https://www.flychicago.com/ohare/ServicesAmenities/services/Pages/lounges.aspx/"
  ],
  [
   "館別與位置",
   "https://businesstravel.united.com/kaohsiung-narita"
  ],
  [
   "館別與位置",
   "https://www.heathrow.com/airline-contact-info/united-airlines"
  ],
  [
   "館別與位置",
   "https://www.hongkongairport.com/en/passenger-guide/airport-facilities-services/airline-lounges"
  ],
  [
   "館別與位置",
   "https://www.guamairport.com/passenger/passenger-services/airport-lounges"
  ],
  [
   "館別與位置",
   "https://loungereview.com/lounges/united-club-mex/"
  ],
  [
   "館別與位置",
   "https://businesstravel.united.com/bangkok-hongkong-usa"
  ],
  [
   "希斯洛機場",
   "https://www.heathrow.com/airline-contact-info/united-airlines"
  ],
  [
   "丹佛機場",
   "https://www.flydenver.com/at-the-airport/lounge-areas/"
  ],
  [
   "聯航外帶服務",
   "https://united.mediaroom.com/2025-02-25-United-Opens-Grab-and-Go-Club-in-Houston"
  ],
  [
   "使用方式",
   "https://onemileatatime.com/news/united-club-fly/"
  ],
  [
   "長榮入場資格",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-infinity/"
  ],
  [
   "桃園機場位置",
   "https://www.taoyuan-airport.com/services_facilities?k=%E8%B2%B4%E8%B3%93%E5%AE%A4&lang=ch&m=ED507406-B7AB-EB11-AB4D-D45D6481BBEB&p=1"
  ],
  [
   "長榮入場資格",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-star/"
  ],
  [
   "館別與位置",
   "https://www.newarkairport.com/explore-ewr/terminals/terminal-c?hl=en-US"
  ],
  [
   "館別與位置",
   "https://united.mediaroom.com/2026-10-21-United-Opens-New-Concourse-at-George-Bush-Intercontinental-Airport-with-More-Gates%2C-Local-Restaurants-and-the-Largest-Airline-Club-in-the-Americas"
  ],
  [
   "館別與位置",
   "https://united.mediaroom.com/2026-11-09-United-Airlines-and-the-Metropolitan-Washington-Airports-Authority-Unveil-First-New-Concourse-in-Two-Decades-at-Washington-Dulles-International-Airport"
  ],
  [
   "館別與位置",
   "https://www.flydenver.com/at-the-airport/lounge-areas/"
  ],
  [
   "長榮 The Club 資格",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-club/"
  ],
  [
   "長榮各地貴賓室",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/partner-lounges/northeast-asia/"
  ],
  [
   "長榮入場資格",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-garden/"
  ],
  [
   "鑽石卡攜伴",
   "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/diamond-card/"
  ],
  [
   "金卡攜伴",
   "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/gold-card/"
  ],
  [
   "長榮入場資格",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-club/"
  ],
  [
   "長榮高雄館",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/kaohsiung-international-airport/"
  ],
  [
   "銀卡資格",
   "https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/silver-card/"
  ],
  [
   "長榮曼谷館",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/bangkok-international-airport/"
  ],
  [
   "長榮各站資料",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/partner-lounges/taiwan/"
  ],
  [
   "長榮各站資料",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/partner-lounges/mainland-china/"
  ],
  [
   "長榮各站資料",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/partner-lounges/northeast-asia/"
  ],
  [
   "長榮各站資料",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/partner-lounges/southeast-asia/"
  ],
  [
   "長榮各站資料",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/partner-lounges/south-asia/"
  ],
  [
   "長榮各站資料",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/partner-lounges/oceania/"
  ],
  [
   "長榮各站資料",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/partner-lounges/north-america/"
  ],
  [
   "長榮各站資料",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/partner-lounges/europe/"
  ],
  [
   "華航各機場與貴賓室",
   "https://www.china-airlines.com/us/zh/prepare-for-the-fly/information/airport-and-vip-lounge"
  ],
  [
   "館別與位置",
   "https://www.china-airlines.com/tw/zh/about-china-airlines/media/news/20180906.html"
  ],
  [
   "華夏卡級與同行名額",
   "https://www.china-airlines.com/tw/zh/member/planning/introduction/membership-benefits.html"
  ],
  [
   "華航哩程兌換",
   "https://www.china-airlines.com/tw/zh/member/miles/redeem/airport-and-in-flight-services.html"
  ],
  [
   "桃園航廈與位置",
   "https://www.delta.com/us/en/delta-sky-club/locations"
  ],
  [
   "館別與位置",
   "https://www.narita-airport.jp/en/service/lounge/airport/"
  ],
  [
   "館別與位置",
   "https://suvarnabhumi.airportthai.co.th/service/facility/detail/230"
  ],
  [
   "館別與位置",
   "https://www.flysfo.com/passengers/shop-dine-relax/lounges"
  ],
  [
   "羽田機場合作名單",
   "https://tokyo-haneda.com/site_resource/service/pdf/lounge_available_airlines_companies_tiat_lounge.pdf#page=1"
  ],
  [
   "福岡機場簽約名單",
   "https://www.fukuoka-airport.jp/en/service/airline-lounge05.html"
  ],
  [
   "會員禮遇",
   "https://www.china-airlines.com/tw/zh/member/planning/introduction/membership-benefits.html"
  ],
  [
   "天合聯盟館別與適用航空",
   "https://www.skyteamlounges.com/lounge/syd-skyteam-lounge-operated-by-plaza-premium-lounge"
  ],
  [
   "天合聯盟館別與適用航空",
   "https://www.skyteamlounges.com/lounge/ams-klm-crown-lounge-52-international"
  ],
  [
   "荷航攜伴條件",
   "https://www.klm.com/information/airport/crown-lounges"
  ],
  [
   "天合聯盟館別與適用航空",
   "https://www.skyteamlounges.com/lounge/lhr-cathay-pacific-business-class-lounge"
  ],
  [
   "天合聯盟館別與適用航空",
   "https://www.skyteamlounges.com/lounge/sin-marhaba-lounge-t3"
  ],
  [
   "天合聯盟館別與適用航空",
   "https://www.skyteamlounges.com/lounge/sfo-delta-sky-club-t1"
  ],
  [
   "溫哥華機場名單",
   "https://www.yvr.ca/en/passengers/dine-shop-and-services/505"
  ],
  [
   "長榮 The Club",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-club/"
  ],
  [
   "星宇各站資訊",
   "https://www.starlux-airlines.com/zh-TW/check-in-fly/travel-information/airport-and-transportation"
  ],
  [
   "星宇桃園館",
   "https://www.starlux-airlines.com/zh-TW/check-in-fly/travel-information/airport-and-transportation"
  ],
  [
   "COSMILE 會員規則",
   "https://webassets2.starlux-airlines.com/zh-TW/Images/COSMILE%20Manual%28zh-TW%29_651%29_tcm5-15727.pdf#page=15"
  ],
  [
   "星宇桃園館",
   "https://www.starlux-airlines.com/zh-TW/check-in-fly/travel-information/airport-and-transportation/taiwan/taoyuan-international-airport-t2"
  ],
  [
   "星宇台中館",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/taiwan/taichung"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/northeast-asia"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-JP/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/osaka"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/fukuoka"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/zh-TW/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/sapporo"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/okinawa"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/hongkong-macau/hongkong-macau"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-Global/check-in-fly/travel-information/airport-and-transportation/hongkong-macau"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/southeast-asia/thailand"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-JP/check-in-fly/travel-information/airport-and-transportation/southeast-asia/thailand/thailand"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/southeast-asia/vietnam"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-NZ/check-in-fly/travel-information/airport-and-transportation/southeast-asia/vietnam/hanoi"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/zh-TW/check-in-fly/travel-information/airport-and-transportation/southeast-asia/vietnam/hochiminh"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-VN/check-in-fly/travel-information/airport-and-transportation/southeast-asia/singapore"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-JP/check-in-fly/travel-information/airport-and-transportation/southeast-asia"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/zh-TW/check-in-fly/travel-information/airport-and-transportation/southeast-asia/malaysia/penang"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-TW/check-in-fly/travel-information/airport-and-transportation/southeast-asia/philippines/Clark"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-Global/check-in-fly/travel-information/airport-and-transportation/southeast-asia/philippines/manila"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-US/check-in-fly/travel-information/airport-and-transportation/north-america"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-NZ/check-in-fly/travel-information/airport-and-transportation/north-america/the-united-states/san-francisco"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-JP/check-in-fly/travel-information/airport-and-transportation/north-america/the-united-states/Seattle"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/north-america/the-united-states/Ontario"
  ],
  [
   "星宇機場資訊",
   "https://www.starlux-airlines.com/en-TW/check-in-fly/travel-information/airport-and-transportation/north-america/the-united-states/Phoenix"
  ],
  [
   "樟宜付費貴賓室",
   "https://www.changiairport.com/en/at-changi/facilities-and-services-directory/plaza-premium-lounge.html"
  ],
  [
   "新航貴賓室",
   "https://www.singaporeair.com/en_UK/us/flying-withus/before-the-flight/lounges/silverkris/"
  ],
  [
   "新航資格表",
   "https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/flying-withus/lounge/SilverKris-Lounge-and-KrisFlyer-Gold-Lounge-Access.pdf"
  ],
  [
   "酷航票價權益",
   "https://www.flyscoot.com/en/book/flying-with-us/scootplus"
  ],
  [
   "桃園付費貴賓室",
   "https://www.plazapremiumlounge.com/en-uk/find/china-regions/taiwan/taipei/taiwan-taoyuan-international-airport/international-departures-terminal-one-zone-d"
  ],
  [
   "桃園航廈",
   "https://help.cebupacificair.com/article/cebu-pacific-destinations-airports-and-terminal-numbers-120302"
  ],
  [
   "越捷各站名單",
   "https://www.vietjetair.com/vi/pages/luxury-service-1689910019892/luxury-lounge-1607076580222"
  ],
  [
   "SkyBoss 權益",
   "https://www.vietjetair.com/zh-TW/faq/skyboss-1619722174599"
  ],
  [
   "票價組合比較",
   "https://static.tigerairtw.com/www/events/newservice_EN/index.html"
  ],
  [
   "關西貴賓室",
   "https://www.kansai-airport.or.jp/en/service/lounge/airline"
  ],
  [
   "延誤貴賓室",
   "https://support.airasia.com/s/article/AirAsia-Travel-Insurance-Delay-Lounge-Pass?language=en_GB"
  ],
  [
   "新航各地銀刃貴賓室",
   "https://www.singaporeair.com/en_UK/tw/flying-withus/before-the-flight/lounges/silverkris/"
  ],
  [
   "新航 · 桃園貴賓室變更（英文）",
   "https://www.singaporeair.com/en_UK/tw/plan-travel/local-promotions/tw-skl-tpe/"
  ],
  [
   "新航入場及攜伴表",
   "https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/flying-withus/lounge/SilverKris-Lounge-and-KrisFlyer-Gold-Lounge-Access.pdf"
  ],
  [
   "樟宜 T3 各館",
   "https://www.singaporeair.com/saar5/pdf/media-centre/220530BackgrounderSilverKrisLounge.pdf"
  ],
  [
   "新航樟宜位置與整修資訊",
   "https://www.singaporeair.com/en_UK/tw/flying-withus/before-the-flight/lounges/silverkris/"
  ],
  [
   "樟宜金卡貴賓室",
   "https://www.singaporeair.com/en_UK/sg/flying-withus/before-the-flight/lounges/krisflyergold/"
  ],
  [
   "ANA 各機場貴賓室",
   "https://www.ana.co.jp/en/sg/travel-information/lounges/"
  ],
  [
   "ANA 松山機場",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/tsa/"
  ],
  [
   "ANA 樟宜貴賓室",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/sin/"
  ],
  [
   "ANA 香港機場",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/hkg/"
  ],
  [
   "羽田貴賓室與攜伴資格",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/hnd/"
  ],
  [
   "成田機場位置",
   "https://www.narita-airport.jp/en/service/lounge/airport/"
  ],
  [
   "全日空成田入場資格",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/nrt/"
  ],
  [
   "尊榮會員各館資格",
   "https://cad.www.ana.co.jp/en/jp/amc/premium/service/priority-flight/detail/"
  ],
  [
   "日航國際線各站貴賓室",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/"
  ],
  [
   "日航本站入場資格",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/tpe/"
  ],
  [
   "日航本站入場資格",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/sin/index.html"
  ],
  [
   "日航曼谷櫻花貴賓室",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/bkk/sakura/index.html"
  ],
  [
   "日航機場指南",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/nrt/index.html"
  ],
  [
   "依艙等查詢",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/member/class.html"
  ],
  [
   "依卡別查詢",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/member/eligibility.html"
  ],
  [
   "日航機場指南",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/hnd/"
  ],
  [
   "鹿兒島櫻花貴賓室",
   "https://www.jal.co.jp/jp/ja/dom/service/lounge/koj/"
  ],
  [
   "日航國內線與 JAC 資格",
   "https://www.jal.co.jp/jp/ja/dom/service/lounge/member/"
  ],
  [
   "泰航各站與入場資格",
   "https://www.thaiairways.com/en-hk/content/ground-services/lounges/"
  ],
  [
   "越航貴賓室與攜伴",
   "https://www.vietnamairlines.com/us/en/travel-information/airports-transit/lotus-lounge/"
  ],
  [
   "越航雪梨出發體驗",
   "https://spirit.vietnamairlines.com/english/vietnam-airlines-787-dreamliner-sydney-to-hanoi-business-class-review.html"
  ],
  [
   "雪梨機場貴賓室",
   "https://www.sydneyairport.com.au/info-sheet/lounges"
  ],
  [
   "天合聯盟館別與適用航空",
   "https://www.skyteamlounges.com/lounge/sfo-china-airlines-lounge"
  ],
  [
   "菲航 myPAL Lounge 各站預購",
   "https://www.philippineairlines.com/ph/en/mypal-travel-boost/mypal-lounge.html"
  ],
  [
   "Mabuhay 入場規則",
   "https://www.philippineairlines.com/content/dam/palportal/migration/files/pdf/Mabuhay_Lounge_House_Rules_Approved_03262026.pdf#page=1"
  ],
  [
   "Premier Elite 攜伴規定",
   "https://www.philippineairlines.com/content/palportal/us/en/home/be-a-member/premier-elite.html"
  ],
  [
   "菲航馬尼拉 T1 館公告",
   "https://www.philippineairlines.com/hk/en/newsevent-listingpage/travel-advisory/construction-works-near-mabuhay-lounge.html"
  ],
  [
   "曼谷航空各站貴賓室",
   "https://www.bangkokair.com/eng/lounge"
  ],
  [
   "Boutique Lounge 規則",
   "https://blog.bangkokair.com/en/bangkok-airways-boutique-lounge/"
  ],
  [
   "Blue Ribbon Club 規則",
   "https://blog.bangkokair.com/en/bangkok-airways-blue-ribbon-lounge/"
  ],
  [
   "ANA 共掛班號",
   "https://www.ana.co.jp/en/jp/guide/lounge/domestic/"
  ],
  [
   "羽田北側入場條件",
   "https://www.ana.co.jp/en/jp/guide/lounge/domestic/hnd-hnd/"
  ],
  [
   "羽田南側入場條件",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/domestic/hnd-south/"
  ],
  [
   "航空公司航廈指引",
   "https://www.solaseedair.jp/service/airport/hnd.html"
  ],
  [
   "航空公司航廈指引",
   "https://www.airdo.jp/zh-tw/departure/airport/haneda/"
  ],
  [
   "日航國內線入場資格",
   "https://www.jal.co.jp/jp/ja/dom/service/lounge/member/index.html"
  ],
  [
   "印尼鷹航貴賓室",
   "https://www.garuda-indonesia.com/static/en/garuda-indonesia-experience/on-ground/premium-service/lounge/index.html?lang=en&loc=id"
  ],
  [
   "印尼鷹航與新航合作規則",
   "https://www.garuda-indonesia.com/sites/en/destination/route-map/rute-codeshare/strategic-airline-partners/ga-sq"
  ],
  [
   "新航會員搭乘印尼鷹航",
   "https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/earn-miles/earn-when-you-fly/other-airlines-partners/GA_FAQ.pdf"
  ],
  [
   "吉隆坡貴賓室",
   "https://www.malaysiaairlines.com/my/en/experience/lounge/.html"
  ],
  [
   "馬航台灣商務艙禮遇",
   "https://www.malaysiaairlines.com/tw/en/plan-trip/cabin-classes/business-class.html"
  ],
  [
   "寰宇一家仁川貴賓室",
   "https://www.oneworld.com/airport-lounges/oneworld-lounges/icn"
  ],
  [
   "仁川適用航空公司",
   "https://www.oneworld.com/news/2024-01-22-oneworld-unveils-its-first-ever-dedicated-lounge-experience-in-seoul"
  ],
  [
   "斯航聯盟貴賓室",
   "https://www.srilankan.com/en_uk/oneworld/ffp-lounge-access"
  ],
  [
   "斯航可倫坡貴賓室",
   "https://www.srilankan.com/en_uk/flying-with-us/serendib-lounge"
  ],
  [
   "印度航空會員資格",
   "https://www.airindia.com/in/en/maharaja-club/terms-conditions.html"
  ],
  [
   "印度航空德里貴賓室",
   "https://www.airindia.com/in/en/newsroom/press-release/Air-India-welcomes-guests-to-new-flagship-Maharaja-Lounge-at-Delhi-Airport-starting-today.html"
  ],
  [
   "泰航貴賓室資格",
   "https://www.thaiairways.com/en-hk/content/ground-services/lounges/"
  ],
  [
   "新航入場及攜伴規定",
   "https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/flying-withus/lounge/SilverKris-Lounge-and-KrisFlyer-Gold-Lounge-Access.pdf"
  ],
  [
   "紐航夥伴貴賓室",
   "https://www.airnewzealand.com/koru/tier-benefits/koru-lounges/partner-lounges"
  ],
  [
   "長榮桃園機場",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/worldwide-airports/?countryCode=TPE"
  ],
  [
   "國際 Koru Lounge",
   "https://www.airnewzealand.com/koru/tier-benefits/koru-lounges/international-lounges"
  ],
  [
   "雪梨機場",
   "https://www.sydneyairport.com.au/info-sheet/airline-lounges-t1"
  ],
  [
   "商務艙 Max 貴賓室",
   "https://www.jetstar.com/au/en/help/lounge-access-for-business-max-passengers"
  ],
  [
   "楓葉貴賓室",
   "https://www.aircanada.com/ca/en/aco/home/fly/premium-services/maple-leaf-lounges.html"
  ],
  [
   "加航倫敦機場",
   "https://www.aircanada.com/tw/en/aco/home/fly/at-the-airport/airport-information/london-heathrow.html"
  ],
  [
   "法蘭克福機場",
   "https://www.frankfurt-airport.com/en/locations/a/air-canada-lounge.html"
  ],
  [
   "Signature Suite 入場資格",
   "https://www.aircanada.com/jp/en/aco/home/fly/premium-services/signature-suite.html"
  ],
  [
   "達美各站貴賓室",
   "https://www.delta.com/us/en/delta-sky-club/locations"
  ],
  [
   "國際夥伴貴賓室資格",
   "https://www.delta.com/ca/en/skymiles/medallion-program/international-partner-skyteam-benefits"
  ],
  [
   "Delta Sky Club",
   "https://www.delta.com/us/en/delta-sky-club/access"
  ],
  [
   "Delta One Lounge 規則及位置",
   "https://www.delta.com/us/en/delta-sky-club/delta-one-lounge"
  ],
  [
   "洛杉磯機場指南",
   "https://www.delta.com/global/en/airports/united-states/los-angeles-sky-club-airport-map"
  ],
  [
   "Sky Club 入場規則",
   "https://www.delta.com/us/en/delta-sky-club/access"
  ],
  [
   "美航各站貴賓室",
   "https://www.aa.com/web/i18n/travel-info/clubs/admirals-club-locations.html"
  ],
  [
   "美航倫敦出發室",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/lhr-club.html"
  ],
  [
   "Admirals Club",
   "https://www.aa.com/web/i18n/travel-info/clubs/admirals-club-access.html"
  ],
  [
   "倫敦抵達貴賓室",
   "https://www.aa.com/web/i18n/travel-info/clubs/arrivals-lounge.html"
  ],
  [
   "美航與英航聯營貴賓室",
   "https://www.aa.com/web/i18n/travel-info/clubs/joint-premium-lounges.html"
  ],
  [
   "美航貴賓室位置與資格",
   "https://www.aa.com/web/i18n/travel-info/clubs/flagship-lounge.html"
  ],
  [
   "洛杉磯各館位置",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/lax-club.html"
  ],
  [
   "澳航各站貴賓室",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations"
  ],
  [
   "新加坡頭等艙室",
   "https://www.qantas.com/en-sg/at-the-airport/lounges/locations/singapore-first"
  ],
  [
   "澳航入場及攜伴規則",
   "https://www.qantas.com/en-sg/at-the-airport/lounges/access"
  ],
  [
   "新加坡國際線室",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/singapore-international"
  ],
  [
   "香港國際線室",
   "https://www.qantas.com/en-gb/at-the-airport/lounges/locations/hong-kong-international"
  ],
  [
   "洛杉磯商務艙室",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/los-angeles-international-business"
  ],
  [
   "洛杉磯頭等艙室",
   "https://www.qantas.com/en-in/at-the-airport/lounges/locations/los-angeles-first"
  ],
  [
   "澳航倫敦位置",
   "https://www.qantas.com/travelinsider/en/business/qantas-business-lounge-access-domestic-international-review"
  ],
  [
   "Qantas Club",
   "https://www.qantas.com/en-tw/at-the-airport/lounges/qantas-club/access"
  ],
  [
   "愛麗斯泉據點",
   "https://www.qantas.com/en-tw/at-the-airport/lounges/locations/alice-springs-qantas-club"
  ],
  [
   "貴賓室計畫",
   "https://newsroom.southwest.com/news-and-stories/news-release/southwest-airlines-first-ever-lounges-to-debut-in-austin-baltimore-honolulu-and-MCITWQHOTTAVHDDKZ2TMPZFYBAGE"
  ],
  [
   "阿拉斯加航空貴賓室名單",
   "https://www.alaskaair.com/en-gb/content/airport-lounge/location-and-hours"
  ],
  [
   "Alaska Lounge",
   "https://www.alaskaair.com/content/airport-lounge/policies-and-rules"
  ],
  [
   "雪梨國際線室",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/sydney-international"
  ],
  [
   "斐濟航空入盟",
   "https://www.oneworld.com/news/2025-03-31-paradise-found-oneworld-welcomes-fiji-airways-to-global-alliance"
  ],
  [
   "Avianca 各站及資格",
   "https://www.avianca.com/en/avianca-experience/at-the-airport/vip-lounges"
  ],
  [
   "貴賓室",
   "https://ayuda.avianca.com/hc/en-us/articles/37716644900635-How-to-access-avianca-VIP-Lounges-when-flying-in-Business-Class-or-holding-a-Lifemiles-Elite-status"
  ],
  [
   "Copa Club 各站位置",
   "https://www.copaair.com/es-br//descubre-copa-airlines/experiencia-en-aeropuerto/copa-club/"
  ],
  [
   "單次券價格與條件",
   "https://help.copaair.com/hc/en-us/articles/360051948433-How-can-I-access-the-Copa-Club-with-Priority-Pass-or-a-Single-Visit-Pass"
  ],
  [
   "Copa Club",
   "https://www.copaair.com/en-gs/news/copa-club-at-t2/"
  ],
  [
   "Salón Cóndor",
   "https://www.aerolineas.com.ar/salon-condor"
  ],
  [
   "Salones Premier 入場規定",
   "https://www.aeromexico.com/en-us/flying-with-us/salones-premier-airport-lounges"
  ],
  [
   "墨西哥城重新開放公告",
   "https://beta.aeromexico.com/es-mx/noticias-am/reapertura-salones-premier"
  ],
  [
   "Premier 票種資格",
   "https://www.vuela.aeromexico.com/branded-fares/premier-one/"
  ],
  [
   "各站貴賓室",
   "https://www.qatarairways.com/en-us/lounges.html"
  ],
  [
   "各站入場條件",
   "https://www.qatarairways.com/en-us/lounges/singapore-premium-lounge.html"
  ],
  [
   "寰宇一家入場條件",
   "https://www.oneworld.com/airport-lounge-results?location=SIN&lounge=1569"
  ],
  [
   "各站入場條件",
   "https://www.qatarairways.com/en-us/lounges/london-heathrow.html"
  ],
  [
   "寰宇一家各館資格",
   "https://www.oneworld.com/airport-lounge-results?location=LHR"
  ],
  [
   "各站入場條件",
   "https://www.qatarairways.com/en-us/lounges/bangkok-premium-lounge.html"
  ],
  [
   "寰宇一家入場條件",
   "https://www.oneworld.com/airport-lounge-results?location=BKK"
  ],
  [
   "各站入場條件",
   "https://www.qatarairways.com/en-us/lounges/beirut-premium-lounge.html"
  ],
  [
   "卡達貴賓室",
   "https://www.qatarairways.com/en-us/lounges.html"
  ],
  [
   "杜哈入場資格",
   "https://www.qatarairways.com/en-us/lounges/al-safwa-lounge.html"
  ],
  [
   "卡達會員權益",
   "https://www.qatarairways.com/en/Privilege-Club/member_benefits.html"
  ],
  [
   "杜哈入場資格",
   "https://www.qatarairways.com/en-us/lounges/al-mourjan.html"
  ],
  [
   "杜哈入場資格",
   "https://www.qatarairways.com/en-qa/lounges/platinum-and-gold-lounges.html"
  ],
  [
   "杜哈入場資格",
   "https://www.qatarairways.com/en-us/lounges/silver-lounge.html"
  ],
  [
   "倫敦各館資格",
   "https://www.oneworld.com/airport-lounge-results?location=LHR"
  ],
  [
   "各站貴賓室",
   "https://www.emirates.com/tw/english/experience/our-lounges/partners/"
  ],
  [
   "各站資格與攜伴",
   "https://www.emirates.com/us/english/experience/our-lounges/paid-lounge-access/"
  ],
  [
   "館址公告",
   "https://www.emirates.com/media-centre/revamped-emirates-lounge-at--hong-kong-international-airport-opens-anew/"
  ],
  [
   "館址公告",
   "https://www.emirates.com/media-centre/emirates-opens-its-most-expansive-lounge-second-only-to-dubai-at-bangkoks-suvarnabhumi-airport/"
  ],
  [
   "杜拜入場與攜伴",
   "https://www.emirates.com/us/english/experience/our-lounges/paid-lounge-access/"
  ],
  [
   "各站貴賓室",
   "https://www.etihad.com/en-ae/plan/fly-with-etihad/lounges"
  ],
  [
   "各站位置與適用航班",
   "https://www.etihad.com/en-ae/plan/fly-with-etihad/lounges"
  ],
  [
   "會員與同行者",
   "https://www.etihad.com/en-ae/help/faq/manage"
  ],
  [
   "各站合約貴賓室",
   "https://www.turkishairlines.com/th-int/flights/fly-different/contracted-lounges/"
  ],
  [
   "土航指定貴賓室",
   "https://www.turkishairlines.com/th-int/flights/fly-different/contracted-lounges/"
  ],
  [
   "國際線貴賓室",
   "https://www.turkishairlines.com/en-th/flights/fly-different/international-lounge/"
  ],
  [
   "香港館公告",
   "https://www.turkishairlines.com/en-gb/press-room/news-press-release/turkish-airlines-opens-ninth-overseas-lounge-in-hong-kong/"
  ],
  [
   "土航海外貴賓室",
   "https://www.turkishairlines.com/en-th/flights/fly-different/international-lounge/"
  ],
  [
   "長榮航空 The Star",
   "https://www.evaair.com/zh-hk/fly-prepare/at-the-airport/lounges/taiwan-taoyuan-international-airport/the-star/"
  ],
  [
   "伊斯坦堡各館",
   "https://www.turkishairlines.com/en-th/flights/fly-different/international-lounge/"
  ],
  [
   "各站貴賓室",
   "https://services.omanair.com/om/en/lounges"
  ],
  [
   "阿曼航空曼谷館",
   "https://services.omanair.com/au/en/lounges-bangkok"
  ],
  [
   "各站貴賓室",
   "https://www.egyptair.com/en/fly/lounges/Pages/default.aspx"
  ],
  [
   "全日空成田入場規則",
   "https://cad.www.ana.co.jp/en/es/travel-information/lounges/narita/"
  ],
  [
   "成田機場航廈",
   "https://www.narita-airport.jp/en/flight/airline-search/msr/"
  ],
  [
   "埃及航空各館",
   "https://www.egyptair.com/en/fly/lounges/Pages/default.aspx"
  ],
  [
   "阿迪斯阿貝巴各館",
   "https://www.ethiopianairlines.com/services/services-at-the-airport/lounges-at-addis-ababa"
  ],
  [
   "成田機場航廈",
   "https://www.narita-airport.jp/en/flight/airline-search/eth/"
  ],
  [
   "各館入場資格",
   "https://www.ethiopianairlines.com/services/services-at-the-airport/lounges-at-addis-ababa"
  ],
  [
   "肯亞航空適用航班",
   "https://www.kenya-airways.com/en-ae/experience/at-the-airport/lounge-services/"
  ],
  [
   "南非各機場貴賓室",
   "https://www.flysaa.com/manage-fly/before-flying/at-the-airport/lounges"
  ],
  [
   "南非航空各館攜伴規則",
   "https://www.flysaa.com/manage-fly/before-flying/at-the-airport/lounges"
  ],
  [
   "各站貴賓室",
   "https://www.royalairmaroc.com/lr-en/access-to-lounge-areas"
  ],
  [
   "摩洛哥皇家航空各站名單",
   "https://www.royalairmaroc.com/lr-en/access-to-lounge-areas"
  ],
  [
   "寰宇一家杜哈各館適用航空公司",
   "https://www.oneworld.com/airport-lounge-results?location=DOH"
  ],
  [
   "安曼 Crown Lounge",
   "https://www.rj.com/en/fly-rj/crown-class/crown-lounge"
  ],
  [
   "安曼貴賓室",
   "https://www.rj.com/en/fly-rj/crown-class/crown-lounge"
  ],
  [
   "卡達各館適用卡別",
   "https://www.qatarairways.com/en-qa/lounges/platinum-and-gold-lounges.html"
  ],
  [
   "約旦皇家航空會員對照",
   "https://www.rj.com/en/royal-club/welcome-to-royal-club/oneworld-benefits"
  ],
  [
   "奈洛比合作館",
   "https://www.kenya-airways.com/en-ae/experience/at-the-airport/lounge-services/"
  ],
  [
   "天合聯盟攜伴政策",
   "https://enews.vietnamairlines.com/2025/03/changes-to-skyteam-lounge-access-policy/"
  ],
  [
   "地勤服務公司館別說明",
   "https://www.meag.com.lb/cedar-lounge"
  ],
  [
   "位置與營運資訊",
   "https://loungereview.com/lounges/middle-east-airlines-cedar-lounge-bey/"
  ],
  [
   "入場資格參考",
   "https://lounge.monster/bey/cedar-lounge"
  ],
  [
   "奈洛比各館",
   "https://www.kenya-airways.com/en-ae/experience/at-the-airport/lounge-services/"
  ],
  [
   "奈洛比入場票價",
   "https://www.kenya-airways.com/en-ae/experience/at-the-airport/lounge-services/"
  ],
  [
   "國泰全球貴賓室",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/worldwide-lounges.html"
  ],
  [
   "台北桃園貴賓室",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/taipei-tpe/cathay-pacific-lounge.html"
  ],
  [
   "艙等及會員資格",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/all-lounges-admittance.html"
  ],
  [
   "會員與攜伴條款",
   "https://www.cathaypacific.com/content/dam/cx/membership/tncs/cathay-membership-programme-tncs-20260817_en.pdf#page=9"
  ],
  [
   "國泰高雄站",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/kaohsiung-khh/china-airlines-lounge.html"
  ],
  [
   "國泰高雄站",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/kaohsiung-khh/southern-premium-lounge.html"
  ],
  [
   "香港貴賓室",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/hong-kong-hkg/the-wing-first.html"
  ],
  [
   "香港貴賓室",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/hong-kong-hkg/the-pier-first.html"
  ],
  [
   "香港貴賓室",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/hong-kong-hkg/the-deck.html"
  ],
  [
   "寰宇堂翻新安排",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/hong-kong-hkg/the-wing.html"
  ],
  [
   "香港貴賓室",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/hong-kong-hkg/the-bridge.html"
  ],
  [
   "香港貴賓室",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/hong-kong-hkg/the-pier.html"
  ],
  [
   "東京羽田貴賓室",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/tokyo-hnd/cathay-pacific-lounge.html"
  ],
  [
   "國泰東京成田站",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/tokyo-nrt/cathay-pacific-lounge.html"
  ],
  [
   "國泰大阪關西站",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/osaka-kix/kix-lounge-kansai.html"
  ],
  [
   "關西機場入場資格",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/osaka-kix/kix-lounge-premium.html"
  ],
  [
   "福岡機場簽約航空公司",
   "https://www.fukuoka-airport.jp/en/service/airline-lounge05.html"
  ],
  [
   "新加坡樟宜貴賓室",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/singapore-sin/cathay-pacific-lounge.html"
  ],
  [
   "曼谷蘇凡納布貴賓室",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/bangkok-bkk/cathay-pacific-lounge.html"
  ],
  [
   "倫敦希斯洛貴賓室",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/london-lhr/cathay-pacific-lounge.html"
  ],
  [
   "甘迺迪機場啟用公告",
   "https://news.cathaypacific.com/%E5%9C%8B%E6%B3%B0%E8%88%AA%E7%A9%BA%E7%B4%90%E7%B4%84%E8%B2%B4%E8%B3%93%E5%AE%A4%E6%96%BC%E6%96%B0%E5%85%A8%E5%85%AD%E8%99%9F%E5%AE%A2%E9%81%8B%E5%A4%A7%E6%A8%93%E9%9A%86%E9%87%8D%E7%99%BB%E5%A0%B4-%E8%BE%A6%E7%90%86%E7%99%BB%E6%A9%9F-qrlhn8"
  ],
  [
   "貴賓室與攜伴",
   "https://www.koreanair.com/contents/plan-your-travel/at-the-airport/lounge?hl=en"
  ],
  [
   "仁川機場貴賓室位置",
   "https://news.koreanair.com/%EB%8C%80%ED%95%9C%ED%95%AD%EA%B3%B5-%EC%9D%BC%EB%93%B1%EC%84%9D%C2%B7%ED%94%84%EB%A0%88%EC%8A%A4%ED%8B%B0%EC%A7%80-%EC%84%9C%ED%8E%B8-%EB%9D%BC%EC%9A%B4%EC%A7%80-%EB%A6%AC%EB%89%B4%EC%96%BC/"
  ],
  [
   "仁川機場設施位置",
   "https://www.airport.kr/ap_en/1546/subview.do"
  ],
  [
   "各站預約與使用資格",
   "https://www.koreanair.com/contents/booking/additional-service/lounge?hl=ja"
  ],
  [
   "成田機場",
   "https://www.narita-airport.jp/zh-tc/service/lounge/airport/"
  ],
  [
   "中部國際機場",
   "https://www.centrair.jp/tzh/service/lounge/kal.html"
  ],
  [
   "福岡機場",
   "https://www.fukuoka-airport.jp/tw/service/airline-lounge04.html"
  ],
  [
   "合作貴賓室",
   "https://www.hainanairlines.com/HUPortal/dyn/portal/DisplayPage?COUNTRY_SITE=TW&LANGUAGE=TW&PAGE=AIST&SITE=CBHZCBHZ"
  ],
  [
   "國航自營貴賓室",
   "https://webresource.airchina.com.cn/zh-TW/content/cpjy/zyxxs/"
  ],
  [
   "國航自營據點",
   "https://webresource.airchina.com.cn/zh-TW/content/cpjy/zyxxs/"
  ],
  [
   "貴賓室資格",
   "https://m.airchina.com.cn/c/invoke/zyxxsRules%40pg"
  ],
  [
   "會員貴賓室權益",
   "https://easternmiles.ceair.com/member/huiyuanshouce/app/zlxz/vipRight2.html"
  ],
  [
   "會員貴賓室權益",
   "https://www.csair.com/newh5/en/membermanual/level/benefits/"
  ],
  [
   "南航成田站",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/internation/18h6gf5pu908d.shtml"
  ],
  [
   "南航名古屋站",
   "https://www.csair.com/tw/tc/tourguide/airport_service/priority_pass/internation/19p454ah42jt8.shtml"
  ],
  [
   "南航蓋威克站",
   "https://www.csair.com/sg/zh/tourguide/airport_service/priority_pass/internation/1hqh9jhhgqp6r.shtml"
  ],
  [
   "南航法航貴賓室安排",
   "https://csair.com/tw/tc/tourguide/airport_service/priority_pass/internation/19p458el6h418.shtml"
  ],
  [
   "南航塔什干站",
   "https://www.csair.com/tw/zh/tourguide/airport_service/priority_pass/internation/19lalc34aqtkm.shtml"
  ],
  [
   "尊鵬閣",
   "https://globalpage.shenzhenair.com/zhair/cms/static/pages/wcm/static-navigation/Itinerary/BoadingServices/KingLoungeIntroduction/KingLoungeIntroduction_en?language_id=102"
  ],
  [
   "白鷺會員權益",
   "https://cdn-mfemas.xiamenair.com/cms_mobile/newMemberHandbook/fourth/two.html"
  ],
  [
   "貴賓室位置",
   "https://www.plazapremiumlounge.com/en-uk/find/china-regions/mainland-china/fuzhou-foc/fuzhou-changle-international-airport/xiamen-airlines-fuzhou-international-first-class-l?currency=CNY&date=2026-10-27&propertycode=PRPRTY1287&time=1132"
  ],
  [
   "貴賓室位置",
   "https://www.plazapremiumlounge.com/en-uk/find/china-regions/mainland-china/fuzhou-foc/fuzhou-changle-international-airport/xiamen-airlines-fuzhou-domestic-first-class-lounge?currency=CNY&date=2026-10-16&propertycode=PRPRTY1286&time=0630"
  ],
  [
   "貴賓室位置",
   "https://www.plazapremiumlounge.com/en-uk/find/china-regions/mainland-china/tianjin/tianjin-binhai-international-airport/xiamen-airlines-tianjin-domestic-first-class-loung?currency=CNY&date=2026-11-07&propertycode=PRPRTY1285&time=2100"
  ],
  [
   "貴賓室位置",
   "https://www.plazapremiumlounge.com/en-uk/find/china-regions/mainland-china/quanzhou-jjn/quanzhou-jinjiang-international-airport-jjn/xiamen-airlines-quanzhou-domestic-first-class-loun?currency=CNY&date=2026-06-16&propertycode=PRPRTY1288&time=1000"
  ],
  [
   "優先服務+",
   "https://www.hkexpress.com/zh-tw/plan-your-trip/hk-express-priority-plus"
  ],
  [
   "貴賓室合作方案",
   "https://www.jejuair.net/ko/premium/jjmembers/jjmembersPartners.do?dataIndex=3"
  ],
  [
   "法航各地貴賓室",
   "https://wwws.airfrance.us/information/prepare/salons"
  ],
  [
   "法航當站貴賓室",
   "https://wwws.airfrance.us/information/prepare/salons/jfk"
  ],
  [
   "法航入場規定",
   "https://wwws.airfrance.us/information/prepare/salons"
  ],
  [
   "法航當站貴賓室",
   "https://wwws.airfrance.us/information/prepare/salons/lax"
  ],
  [
   "法航當站貴賓室",
   "https://wwws.airfrance.us/information/prepare/salons/bkk"
  ],
  [
   "法航當站貴賓室",
   "https://wwws.airfrance.us/information/prepare/salons/iah"
  ],
  [
   "頭等艙貴賓室",
   "https://wwws.airfrance.us/information/prepare/salons/paris-la-premiere"
  ],
  [
   "荷航全球貴賓室",
   "https://www.klm.com/information/airport/worldwide-lounges"
  ],
  [
   "荷航北美皇冠貴賓室",
   "https://news.klm.com/klm-crown-lounges-now-open-at-toronto-and-houston-airports/"
  ],
  [
   "皇冠貴賓室資格",
   "https://www.klm.com/information/airport/crown-lounges"
  ],
  [
   "荷航皇冠貴賓室",
   "https://www.klm.com/information/airport/crown-lounges"
  ],
  [
   "英航入場規則",
   "https://www.britishairways.com/content/the-british-airways-club/about-the-club/tiers-and-benefits/lounge-access"
  ],
  [
   "英航頭等艙入場",
   "https://www.britishairways.com/content/information/lounges/first"
  ],
  [
   "英航攜伴規則",
   "https://www.britishairways.com/content/the-british-airways-club/about-the-club/tiers-and-benefits/lounge-access"
  ],
  [
   "英航紐約 JFK",
   "https://www.britishairways.com/content/en/ie/information/airport-information/new-york-jfk"
  ],
  [
   "英航新加坡貴賓室",
   "https://mediacentre.britishairways.com/news/23012025/british-airways-unveils-refreshed-singapore-lounge-featuring-brand-new-concorde-dining-area-1"
  ],
  [
   "漢莎全球貴賓室",
   "https://www.lufthansa.com/ae/en/during-your-trip/lounges"
  ],
  [
   "華盛頓替代館公告",
   "https://www.lufthansa.com/ae/en/during-your-trip/lounges"
  ],
  [
   "票種規定",
   "https://www.lufthansa.com/ge/en/admission-rules.html"
  ],
  [
   "聯航夥伴入場條件",
   "https://www.united.com/en/us/fly/travel/airport/lounge-access.html"
  ],
  [
   "夥伴票價與攜伴",
   "https://milelion.com/2026/04/16/united-cuts-polaris-lounge-access-for-singapore-airlines-and-many-star-alliance-partners/"
  ],
  [
   "聯航 Polaris 規則",
   "https://awardwallet.com/airlines/united-mileageplus/united-polaris-lounge/"
  ],
  [
   "漢莎頭等航廈規則",
   "https://www.lufthansa.com/ge/en/admission-rules.html"
  ],
  [
   "漢莎紐華克貴賓室",
   "https://www.lufthansa.com/at/en/articles/explore-flying/new-lufthansa-lounge-newark-interview"
  ],
  [
   "漢莎入場條件",
   "https://www.lufthansa.com/ge/en/admission-rules.html"
  ],
  [
   "瑞航全球貴賓室",
   "https://www.swiss.com/xx/en/fly/airport/lounges/lounges-worldwide"
  ],
  [
   "華盛頓替代館公告",
   "https://www.swiss.com/xx/en/fly/airport/lounges/lounges-worldwide"
  ],
  [
   "票種規定",
   "https://www.swiss.com/mk/en/fly/airport/lounges/admission-rules"
  ],
  [
   "瑞航蘇黎世貴賓室",
   "https://www.swiss.com/ch/en/fly/airport/lounges-zurich"
  ],
  [
   "隨行者資格",
   "https://www.swiss.com/mk/en/fly/airport/lounges/admission-rules"
  ],
  [
   "奧航海外貴賓室",
   "https://www.austrian.com/at/en/international-lounges"
  ],
  [
   "華盛頓替代館公告",
   "https://www.austrian.com/at/en/international-lounges"
  ],
  [
   "維也納入場規則",
   "https://www.austrian.com/us/en/lounges-vienna-airport"
  ],
  [
   "芬航全球合作貴賓室",
   "https://www.finnair.com/hk-en/smooth-travelling-at-helsinki-airport/lounges-around-the-world"
  ],
  [
   "寰宇一家紐約名單",
   "https://www.oneworld.com/airport-lounge-results?location=JFK"
  ],
  [
   "航空公司入場資格",
   "https://www.finnair.com/hk-en/smooth-travelling-at-helsinki-airport/lounges-around-the-world"
  ],
  [
   "芬航赫爾辛基貴賓室",
   "https://www.finnair.com/en/smooth-travelling-at-helsinki-airport/finnair-lounges-at-helsinki-airport"
  ],
  [
   "寰宇一家馬德里名單",
   "https://www.oneworld.com/airport-lounge-results?location=MAD"
  ],
  [
   "芬航海外規則",
   "https://www.finnair.com/hk-en/smooth-travelling-at-helsinki-airport/lounges-around-the-world"
  ],
  [
   "維珍各地貴賓室",
   "https://www.virginatlantic.com/en-US/experience/upper-class/clubhouse-airport-lounges"
  ],
  [
   "維珍當站會所",
   "https://www.virginatlantic.com/en-IN/experience/upper-class/clubhouse-airport-lounges/new-york-jfk-clubhouse"
  ],
  [
   "維珍當站會所",
   "https://www.virginatlantic.com/experience/upper-class/clubhouse-airport-lounges/los-angeles-clubhouse"
  ],
  [
   "維珍合作貴賓室",
   "https://www.virginatlantic.com/en-US/experience/upper-class/clubhouse-airport-lounges"
  ],
  [
   "伊比利貴賓室查詢",
   "https://www.iberia.com/gb/vip-lounges/"
  ],
  [
   "航空公司入場資格",
   "https://www.iberia.com/gb/vip-lounges/"
  ],
  [
   "會所位置",
   "https://agencias.iberia.com/en-es/informacion-viaje/aeropuerto/salas-vip/"
  ],
  [
   "登機證資格",
   "https://www.iberia.com/gb/vip-lounges/"
  ],
  [
   "葡航全球貴賓室",
   "https://www.flytap.com/en-pt/manage-booking/extras/lounges"
  ],
  [
   "葡航商務艙各站名單",
   "https://www.flytap.com/en-pt/manage-booking/extras/lounges"
  ],
  [
   "葡航機場貴賓室",
   "https://www.flytap.com/en-pt/manage-booking/extras/lounges"
  ],
  [
   "北歐航空各站貴賓室",
   "https://www.flysas.com/en/travel-info/at-the-airport/lounges"
  ],
  [
   "北歐航空各站規則",
   "https://www.flysas.com/en/travel-info/at-the-airport/lounges"
  ],
  [
   "波航機場貴賓室",
   "https://www.lot.com/us/en/journey/additional-services/executive-lounges"
  ],
  [
   "芝加哥貴賓室",
   "https://www.lot.com/us/en/journey/additional-services/executive-lounges/lot-business-lounge-in-chicago"
  ],
  [
   "ITA 各地貴賓室",
   "https://www.ita-airways.com/gb/en/book-and-prepare/travel-information/at-the-airport/lounges"
  ],
  [
   "當站位置",
   "https://www.ita-airways.com/al/en/book-and-prepare/travel-information/at-the-airport/lounges/hangar-lounge"
  ],
  [
   "艙等與會籍規定",
   "https://www.ita-airways.com/gb/en/book-and-prepare/travel-information/at-the-airport/lounges/lounges-admission"
  ],
  [
   "票種規則",
   "https://www.ita-airways.com/gb/en/book-and-prepare/travel-information/at-the-airport/lounges"
  ],
  [
   "當站位置",
   "https://www.ita-airways.com/it/en/book-and-prepare/travel-information/at-the-airport/lounges/piazza-spagna"
  ],
  [
   "華盛頓替代館公告",
   "https://www.ita-airways.com/gb/en/book-and-prepare/travel-information/at-the-airport/lounges"
  ],
  [
   "愛琴海航空貴賓室查詢",
   "https://en.aegeanair.com/travel-info/travelling-with-aegean/at-the-airport/lounge-finder/"
  ],
  [
   "金卡攜伴規則",
   "https://en.aegeanair.com/milesandbonus/about-the-program/gold/"
  ],
  [
   "金卡適用各站",
   "https://en.aegeanair.com/milesandbonus/about-the-program/gold/"
  ],
  [
   "貴賓室查詢",
   "https://en.aegeanair.com/travel-info/travelling-with-aegean/at-the-airport/lounge-finder/"
  ],
  [
   "布魯塞爾航空全球貴賓室",
   "https://www.brusselsairlines.com/ao/en/extra-services/lounges/worldwide-lounges"
  ],
  [
   "華盛頓替代館公告",
   "https://www.brusselsairlines.com/ao/en/extra-services/lounges/worldwide-lounges"
  ],
  [
   "金夏沙貴賓室",
   "https://www.brusselsairlines.com/gb/en/extra-services/lounges/kinshasa-ndjili-airport-lounge"
  ],
  [
   "札格瑞布機場貴賓室規則",
   "https://www.zagreb-airport.hr/en/passengers/at-the-airport/facilities-services/primeclass-business-lounge/110"
  ],
  [
   "札格瑞布機場貴賓室",
   "https://www.zagreb-airport.hr/en/passengers/at-the-airport/facilities-services/primeclass-business-lounge/110"
  ],
  [
   "機場會員與攜伴規則",
   "https://www.zagreb-airport.hr/UserDocsImages/dokumenti/Terms%20of%20use%20-%20Prime%20Class%20Lounge.pdf#page=2"
  ],
  [
   "TAROM 貴賓室規則",
   "https://www.tarom.ro/en/access-business-lounge/"
  ],
  [
   "TAROM 貴賓室規定",
   "https://www.tarom.ro/en/access-business-lounge/"
  ],
  [
   "歐洲航空各站貴賓室",
   "https://www.aireuropa.com/es/en/aea/aexperience/vip-lounges.html"
  ],
  [
   "歐洲航空指定貴賓室",
   "https://www.aireuropa.com/es/en/aea/aexperience/salas-vip.html"
  ],
  [
   "機場入場規則",
   "https://serviciosvip.aena.es/vip/en/aeropuertos/adolfo-suarez-madrid-barajas/salas-vip/cibeles"
  ],
  [
   "多洛米蒂航空各站規則",
   "https://www.airdolomiti.eu/services/lounges"
  ],
  [
   "瑞安航空票價權益",
   "https://help.ryanair.com/hc/en-us/articles/12888555638161-What-are-Ryanair-s-fare-bundle-options"
  ],
  [
   "都柏林機場常見問題",
   "https://www.dublinairport.com/enhance-your-journey/lounges/faqs"
  ],
  [
   "瑞安票種",
   "https://help.ryanair.com/hc/en-us/articles/12888555638161-What-are-Ryanair-s-fare-bundle-options"
  ],
  [
   "易捷航空票價與貴賓室",
   "https://www.easyjet.com/en/help/booking-and-check-in/our-routes-fares-and-products"
  ],
  [
   "Inclusive Plus 指定機場",
   "https://www.easyjet.com/en/help/booking-and-check-in/our-routes-fares-and-products"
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
   "全日空國內線同行者",
   "https://www.ana.co.jp/en/jp/guide/lounge/domestic/enter/"
  ],
  [
   "日本出發各艙等資格",
   "https://www.jal.co.jp/jp/ja/inter/service/lounge/member/class.html"
  ],
  [
   "越南境內扣哩攜伴",
   "https://www.vietnamairlines.com/us/en/lotusmiles/redeem-mile/other-redemption/business-lounge"
  ],
  [
   "兌換券與兒童點數",
   "https://flyerbonus-official-store.bangkokair.com/airline-services/brc-lounges"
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
   "都柏林 The Martello Lounge",
   "https://www.dublinairport.com/enhance-your-journey/lounges/the-martello-lounge"
  ],
  [
   "都柏林 The Phoenix Lounge",
   "https://www.dublinairport.com/enhance-your-journey/lounges/the-phoenix-lounge"
  ],
  [
   "Premier 與 Premier Plus 入場規定",
   "https://flyerbonus.bangkokair.com/flyerbonus/type-of-membership/premier-lounge-access-conditions"
  ],
  [
   "Sindbad 卡別與聯盟對應",
   "https://sindbad.omanair.com/benefits"
  ],
  [
   "寰宇一家攜伴條款",
   "https://www.oneworld.com/airport-lounges"
  ],
  [
   "GarudaMiles 白金卡入場與攜伴",
   "https://www.garuda-indonesia.com/static/en/garudamiles/tentang-garudamiles/garudamiles-regular.html?lang=en&loc=id"
  ],
  [
   "松山機場 · 聯合貴賓室",
   "https://www.tsa.gov.tw/food/detail?culture=1&id=58d7df11-1738-4b8b-805f-a048753b6173"
  ],
  [
   "松山機場 · 環亞貴賓室",
   "https://www.tsa.gov.tw/food/detail?culture=1&id=ae679ab2-ead8-4243-b28b-15234bc2c561"
  ],
  [
   "日本航空 · 台北松山入場資格",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/tsa/index.html"
  ],
  [
   "日航 · 艙等及攜伴規定",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/member/eligibility.html"
  ],
  [
   "日本航空 · 大阪關西",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/kix/"
  ],
  [
   "日本航空 · 名古屋中部",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/ngo/index.html"
  ],
  [
   "日本航空 · 香港",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/hkg/"
  ],
  [
   "全日空 · 台北松山入場資格",
   "https://www.ana.co.jp/en/id/travel-information/lounges/taipei-songshan/"
  ],
  [
   "中國東方航空 · 松山機場",
   "https://global.ceair.com/global/static/Announcement/TravelTips/AirportInformation/airportinfo/T_Ariport/"
  ],
  [
   "澳門機場 · 貴賓室",
   "https://www.macau-airport.com/zh/lounge-details"
  ],
  [
   "貴賓室 · content.hongkongairlines.com",
   "https://content.hongkongairlines.com/en_HK/airport-information/hong-kong/lounge"
  ],
  [
   "日航 · 捷星日本轉機",
   "https://www.jal.co.jp/jp/en/inter/route/feeder/gk/index.html"
  ],
  [
   "貴賓室 · faq.starflyer.jp",
   "https://faq.starflyer.jp/web/detail.aspx?id=411&isCrawler=1"
  ],
  [
   "日本越洋航空 · 桃園與那霸",
   "https://www.jal.co.jp/tw/zhtw/offers/okinawa-jta/"
  ],
  [
   "貴賓室 1 · airbusan.com",
   "https://www.airbusan.com/content/common/service/lounge"
  ],
  [
   "貴賓室 2 · airbusan.com",
   "https://www.airbusan.com/content/common/service/loungePurchase"
  ],
  [
   "全亞洲航空 · 平躺座椅禮遇",
   "https://support.airasia.com/s/article/airasia-x-premium-flatbed-lounge-access?language=en_GB"
  ],
  [
   "貴賓室 1 · flyroyalbrunei.com",
   "https://www.flyroyalbrunei.com/brunei/en/information/international-airport-lounges/"
  ],
  [
   "貴賓室 2 · flyroyalbrunei.com",
   "https://www.flyroyalbrunei.com/singapore/en/experience/sky-lounge/"
  ],
  [
   "貴賓室 1 · sunphuquocairways.com",
   "https://www.sunphuquocairways.com/gl/en/ticket-info/booking-information/fare-rules/taiwan-vietnam"
  ],
  [
   "貴賓室 2 · sunphuquocairways.com",
   "https://www.sunphuquocairways.com/gl/en/ticket-info/additional-services/business-lounge"
  ],
  [
   "貴賓室 1 · flights.ch.com",
   "https://flights.ch.com/increase/viproom"
  ],
  [
   "貴賓室 2 · flights.ch.com",
   "https://flights.ch.com/order/individual-order"
  ],
  [
   "貴賓室 1 · ir.airastana.com",
   "https://ir.airastana.com/media/8df03f68c82898a/air-astana-fy2025-investor-presentation.pdf#page=32"
  ],
  [
   "貴賓室 2 · ir.airastana.com",
   "https://ir.airastana.com/media/8dd87c2731d2c9e/annual-report-en.pdf#page=91"
  ],
  [
   "貴賓室 · nokair.com",
   "https://www.nokair.com/en/travel-info/nok-air-lounge"
  ],
  [
   "貴賓室 1 · aerlingus.com",
   "https://www.aerlingus.com/localized/en/modals/aerclub-terms-and-conditions.html"
  ],
  [
   "貴賓室 2 · aerlingus.com",
   "https://www.aerlingus.com/localized/en/modals/lounge-terms.html"
  ],
  [
   "貴賓室 1 · icelandair.com",
   "https://www.icelandair.com/support/lounge-access/"
  ],
  [
   "貴賓室 2 · icelandair.com",
   "https://www.icelandair.com/en-ie/support/airports/saga-lounge/"
  ],
  [
   "貴賓室 1 · condor.com",
   "https://www.condor.com/en-de/flights-from-frankfurt-main"
  ],
  [
   "貴賓室 2 · condor.com",
   "https://www.condor.com/en-gb/information-services/flight-extras/airport-lounge/"
  ],
  [
   "海灣航空 · 館別",
   "https://www.gulfair.com/flying-with-us/at-the-airport/falcon-gold-lounge"
  ],
  [
   "巴林機場 · 整修公告",
   "https://www.bahrainairport.bh/airport-service/?category=1574&service=1585"
  ],
  [
   "貴賓室 · kuwaitairways.com",
   "https://www.kuwaitairways.com/en/information/pages/products-services.aspx"
  ],
  [
   "貴賓室 · flydubai.com",
   "https://www.flydubai.com/en/flying-with-us/business-class/business-class-lounge/"
  ],
  [
   "貴賓室 · jetblue.com",
   "https://www.jetblue.com/bluehouse"
  ],
  [
   "貴賓室 · westjet.com",
   "https://www.westjet.com/en-gb/airport/lounges/elevation-lounge-access?searchPage=s-searchPage"
  ],
  [
   "貴賓室 1 · latamairlines.com",
   "https://www.latamairlines.com/gb/en/experience/airport/lounges-and-facilities"
  ],
  [
   "貴賓室 2 · latamairlines.com",
   "https://www.latamairlines.com/us/en/experience/airport/lounges-and-facilities/santiago"
  ],
  [
   "貴賓室 · voegol.com.br",
   "https://www.voegol.com.br/pt-br/servicos-gol/lounge-gol-smiles"
  ],
  [
   "坎皮納斯機場 · 館別",
   "https://www.viracopos.com/en_us/passager/"
  ],
  [
   "貴賓室 1 · virginaustralia.com",
   "https://www.virginaustralia.com/uk/en/travel-info/at-the-airport/lounge/domestic/brisbane/"
  ],
  [
   "貴賓室 2 · virginaustralia.com",
   "https://www.virginaustralia.com/uk/en/travel-info/at-the-airport/lounge/terms-and-conditions/"
  ],
  [
   "貴賓室 · airtahitinui.com",
   "https://www.airtahitinui.com/en/lounge-pass"
  ],
  [
   "貴賓室 1 · aircalin.com",
   "https://www.aircalin.com/en/lounges"
  ],
  [
   "貴賓室 2 · aircalin.com",
   "https://www.aircalin.com/en/lounge-access?rd=1"
  ],
  [
   "貴賓室 · airmauritius.com",
   "https://www.airmauritius.com/en/before-you-fly/customise-your-journey/lounge%20access"
  ],
  [
   "貴賓室 · flyairlink.com",
   "https://www.flyairlink.com/slow-lounge-access"
  ],
  [
   "貴賓室 · rwandair.com",
   "https://www.rwandair.com/rw-en/information/prepare-to-fly/dream-lounge"
  ],
  [
   "日航 · 國際線與日本國內線轉機",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/topics/transit/index.html"
  ],
  [
   "日本航空 · 名古屋中部國內線",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/ngo/index.html"
  ],
  [
   "日本航空 · 大阪關西國內線",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/kix/"
  ],
  [
   "日本航空 · 札幌新千歲國內線",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/spk/sakura.html"
  ],
  [
   "日本航空 · 福岡國內線",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/fuk/sakura.html"
  ],
  [
   "日本航空 · 日本松山國內線",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/myj/"
  ],
  [
   "日本航空 · 鹿兒島國內線",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/koj/"
  ],
  [
   "日本航空 · 沖繩那霸國內線",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/oka/sakura.html"
  ],
  [
   "日本航空 · 小松國內線",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/kmq/"
  ],
  [
   "日本航空 · 大阪伊丹國內線",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/itm/sakura.html"
  ],
  [
   "日航及日本越洋航空 · 桃園報到與出境",
   "https://www.jal.co.jp/jp/en/inter/airport/tpe/info/index.html"
  ],
  [
   "日本航空 · 桃園梅苑位置圖",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/tpe/index.html"
  ],
  [
   "松山機場 · 聯合貴賓室搬遷公告",
   "https://www.tsa.gov.tw/news/detail?culture=1&id=dc7654d6-50b5-430f-a139-ec2d364aaca6&pid=e1cb3b3a-33be-4075-bdf1-3c2acee829ab"
  ],
  [
   "高雄機場 · 貴賓室與服務電話",
   "https://www.kia.gov.tw/FACNSER-service.html"
  ],
  [
   "長榮 · 高雄貴賓室位置",
   "https://www.evaair.com/zh-hk/fly-prepare/at-the-airport/worldwide-airports/?countryCode=KHH"
  ],
  [
   "星宇 · 台中館別與位置",
   "https://www.starlux-airlines.com/en-NZ/check-in-fly/travel-information/airport-and-transportation/taiwan/taichung"
  ],
  [
   "菲律賓航空 · 桃園付費合作館",
   "https://www.philippineairlines.com/th/en/mypal-travel-boost/mypal-lounge.html"
  ],
  [
   "越捷 · 台灣各機場貴賓室表",
   "https://www.vietjetair.com/vi/pages/phong-cho-sang-trong-1578484208407"
  ],
  [
   "越捷 · 英文館別表",
   "https://www1.vietjetair.com/en/pages/luxury-service-1689910019892/luxury-lounge-1607076580222"
  ],
  [
   "山富旅遊 · 票價資訊",
   "https://www.travel4u.com.tw/flight/airline/VJ/"
  ],
  [
   "可依航空台灣總代理",
   "https://www.toe.com.tw/products_detail/59"
  ],
  [
   "長龍航空訪談",
   "https://finance.sina.com.cn/jjxw/2023-10-16/doc-imzrinqk1079305.shtml"
  ],
  [
   "長龍航空聯絡方式",
   "https://www.loongair.cn/Others/AboutUs/Contact.html"
  ],
  [
   "新加坡航空 · 各地合作館、票種及位置",
   "https://www.singaporeair.com/en_UK/id/flying-withus/before-the-flight/lounges/partner/"
  ],
  [
   "新加坡航空 · 各地合作館（中文）",
   "https://www.singaporeair.com/zh_TW/tw/flying-withus/before-the-flight/lounges/partner/"
  ],
  [
   "澳航 · 荷巴特整修及替代服務",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/hobart-qantas-club"
  ],
  [
   "新航 · 合作館入場與攜伴表",
   "https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/flying-withus/lounge/Partner-Lounge-Access.pdf"
  ],
  [
   "布魯塞爾機場 · 貴賓室",
   "https://www.brusselsairport.be/en/passenger/at-the-airport/services/lounges"
  ],
  [
   "新航菲律賓 · 宿霧暫遷",
   "https://www.singaporeair.com/en_UK/ph/flying-withus/before-the-flight/lounges/partner/"
  ],
  [
   "關西機場 · KIX Lounge",
   "https://www.kansai-airport.or.jp/en/service/business/kixlounge"
  ],
  [
   "義大利航空 · 羅馬館別",
   "https://www.ita-airways.com/de/en/book-and-prepare/travel-information/at-the-airport/lounges/piazza-spagna"
  ],
  [
   "西雪梨機場 · 貴賓室",
   "https://www.wsiairport.com.au/corporate/media-releases/premium-travel-takes-wsi"
  ],
  [
   "紐航 · 奧克蘭整修與臨時館",
   "https://www.airnewzealand.com/en-nz/koru/tier-benefits/koru-lounges/international-lounges/auckland-upgrade"
  ],
  [
   "國泰 · 寰宇堂商務館整修",
   "https://www.cathaypacific.com/cx/en_IN/destinations/lounges/hong-kong-hkg/the-wing.html"
  ],
  [
   "西雪梨機場 · Rayleigh Lounge 位置",
   "https://www.wsiairport.com.au/premium-journey-wsi"
  ],
  [
   "新航 · 孟買分區資訊",
   "https://www.singaporeair.com/en_UK/us/flying-withus/before-the-flight/lounges/partner/"
  ],
  [
   "越捷 · 台灣各站服務（中文）",
   "https://newweb.vietjetair.com/zh-tw/pages/%E5%B0%8A%E4%BA%AB%E6%9C%8D%E5%8B%99-1774498268949/%E8%B1%AA%E8%8F%AF%E5%80%99%E6%A9%9F%E5%AE%A4-1703678994780"
  ],
  [
   "查塔姆航空 · 報到",
   "https://www.airchathams.co.nz/book-and-manage/faqs"
  ],
  [
   "奧克蘭機場 · 國際線館別",
   "https://www.prod.aucklandairport.co.nz/eat-and-relax/strata-lounge"
  ],
  [
   "貴賓室 · flydenver.com",
   "https://www.flydenver.com/relax/capital-one-plaza-premium-lounge/"
  ],
  [
   "貴賓室 1 · donmueang.airportthai.co.th",
   "https://donmueang.airportthai.co.th/service/facility/detail/322"
  ],
  [
   "貴賓室 2 · coralthailand.com",
   "https://coralthailand.com/destinations/don-mueang-airport.html"
  ],
  [
   "貴賓室 · hongkongairport.com",
   "https://www.hongkongairport.com/en/passenger-guide/airport-facilities-services/pay-in-corporate-lounges"
  ],
  [
   "貴賓室 · loganair.co.uk",
   "https://www.loganair.co.uk/en-gb/flights-from-glasgow"
  ],
  [
   "貴賓室 · plazapremiumlounge.com",
   "https://www.plazapremiumlounge.com/en-uk/find/asia/malaysia/kuala-lumpur/kuala-lumpur-international-airport"
  ],
  [
   "貴賓室 1 · flyporter.com",
   "https://www.flyporter.com/en-ca/travel-information/at-the-airport/getting-to-our-hub-airports"
  ],
  [
   "貴賓室 2 · torontopearson.com",
   "https://www.torontopearson.com/en/shop-dine-relax/toronto-airport-relax/plaza-premium-lounge-t3-after-can-intl-c32"
  ],
  [
   "貴賓室 1 · trinityairways.com",
   "https://www.trinityairways.com/app/serviceInfo/airportCounter?airportCode=ICN&langCode=en-US&regionCode=US"
  ],
  [
   "Matina Lounge 東翼館 · 仁川第一航廈",
   "https://www.plazapremiumlounge.com/en-uk/find/asia/south-korea/seoul/incheon-international-airport/matina-lounge-east-wing"
  ],
  [
   "貴賓室 1 · airpremia.com",
   "https://www.airpremia.com/a/en/support/airport/webview/ICN"
  ],
  [
   "貴賓室 1 · newsroom.airasia.com",
   "https://newsroom.airasia.com/stories/2026/2/25/airasia-philippines-to-operate-all-international-flights-at-naia-terminal-1-starting-march-29"
  ],
  [
   "貴賓室 2 · marhabaservices.com",
   "https://www.marhabaservices.com/ae/english/global-lounges/manila-terminal-1-lounge.html?referer=widget"
  ],
  [
   "貴賓室 1 · iasc.airport.kr",
   "https://iasc.airport.kr/ap_en/1546/subview.do"
  ],
  [
   "新航 · 桃園銀刃貴賓室終止營運公告",
   "https://www.singaporeair.com/en_UK/jp/corporate/newsroom/newsalert-listing/advisory-on-silverkris-lounge-at-taiwan-taoyuan-international-ai/advisory-on-silverkris-lounge-at-taipei-taoyuan-international-ai/"
  ],
  [
   "新航 · 桃園 A、A1 區地圖與設施",
   "https://www.singaporeair.com/zh_TW/tw/plan-travel/local-promotions/tw-skl-tpe/"
  ],
  [
   "國航 · 台北機場指南",
   "https://webresource.airchina.com.cn/zh-TW/content/travel_info/preparing/conditions/destination/china/tpe/"
  ],
  [
   "桃園機場 · 航空公司與服務電話",
   "https://web.taoyuan-airport.com/airlines"
  ],
  [
   "韓國機場公社 · 清州機場航空公司電話",
   "https://www.airport.co.kr/cheongju/cms/frCon/index.do?CONTENTS_NO=1&MENU_ID=270"
  ],
  [
   "桃園機場 · 出發航班與航廈",
   "https://web.taoyuan-airport.com/flight_depart?lang=en&time=all"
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
  ],
  [
   "羽田機場 · TIAT 使用條件及樓層",
   "https://tokyo-haneda.com/zh-CHT/service/facilities/lounge.html"
  ],
  [
   "中部國際機場 · 環亞合作名單與位置",
   "https://www.centrair.jp/service/lounge/plaza_premium_lounge.html"
  ],
  [
   "中部國際機場 · 環亞入場條件",
   "https://www.centrair.jp/tzh/service/lounge/plaza_premium_lounge.html"
  ],
  [
   "國泰 · 名古屋環亞貴賓室",
   "https://www.cathaypacific.com/cx/en_SG/destinations/lounges/nagoya-ngo/plaza-premium-lounge.html"
  ],
  [
   "星宇 · 名古屋機場指定館",
   "https://www.starlux-airlines.com/en-NZ/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/%20Nagoya"
  ],
  [
   "中部國際機場 · 櫻花貴賓室",
   "https://www.centrair.jp/tzh/service/lounge/sakura.html"
  ],
  [
   "廣島機場 · Maple Lounge 暫停開放公告",
   "https://www.hij.airport.jp/tw/service/lounge_intl.html"
  ],
  [
   "泰航 · Orchid Access 單次付費服務",
   "https://www.thaiairways.com/thaigroundservices/services/commercial-lounge-services/"
  ],
  [
   "全日空 · 大阪關西入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/kix/"
  ],
  [
   "全日空 · 首爾金浦入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/gmp/"
  ],
  [
   "全日空 · 首爾金浦入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/gb/travel-information/lounges/seoul-gimpo/"
  ],
  [
   "全日空 · 上海虹橋入場與攜伴規定",
   "https://www.ana.co.jp/en/tw/travel-information/lounges/shanghai-hongqiao/"
  ],
  [
   "全日空 · 上海浦東入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/pvg/"
  ],
  [
   "全日空 · 北京首都入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/pek/"
  ],
  [
   "全日空 · 廣州白雲入場與攜伴規定",
   "https://www.ana.co.jp/zh/tw/travel-information/lounges/guangzhou/"
  ],
  [
   "全日空 · 大連周水子入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/dlc/"
  ],
  [
   "全日空 · 青島膠東入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/tao/"
  ],
  [
   "全日空 · 廈門高崎入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/xmn/"
  ],
  [
   "全日空 · 杭州蕭山入場與攜伴規定",
   "https://www.ana.co.jp/en/us/travel-information/lounges/hangzhou/"
  ],
  [
   "全日空 · 瀋陽桃仙入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/she/"
  ],
  [
   "全日空 · 武漢天河入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/wuh/"
  ],
  [
   "全日空 · 深圳寶安入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/szx/"
  ],
  [
   "全日空 · 河內內排入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/han/"
  ],
  [
   "全日空 · 香港入場與攜伴規定",
   "https://www.ana.co.jp/zh/tw/travel-information/lounges/hong-kong/"
  ],
  [
   "全日空 · 樟宜機場各館資格",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/sin/"
  ],
  [
   "全日空 · 曼谷蘇凡納布入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/us/travel-information/lounges/bangkok/"
  ],
  [
   "全日空 · 曼谷蘇凡納布入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/bkk/"
  ],
  [
   "全日空 · 胡志明市新山一入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/sgn/"
  ],
  [
   "全日空 · 馬尼拉入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/mnl/"
  ],
  [
   "全日空 · 吉隆坡入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/kul/"
  ],
  [
   "全日空 · 雅加達入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/us/travel-information/lounges/jakarta/"
  ],
  [
   "全日空 · 雪梨入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/syd/"
  ],
  [
   "全日空 · 伯斯入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/per/"
  ],
  [
   "伯斯機場 · Aspire Lounge",
   "https://www.perthairport.com.au/at-the-airport/shop-and-eat/shop/aspire-lounge"
  ],
  [
   "全日空 · 孟買入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/bom/"
  ],
  [
   "全日空 · 德里入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/del/"
  ],
  [
   "全日空 · 檀香山入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/us/travel-information/lounges/honolulu/"
  ],
  [
   "全日空 · 西雅圖塔科馬入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/us/travel-information/lounges/seattle-tacoma/"
  ],
  [
   "全日空 · 溫哥華入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/yvr/"
  ],
  [
   "全日空 · 洛杉磯入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/lax/"
  ],
  [
   "全日空 · 墨西哥城入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/mex/"
  ],
  [
   "全日空 · 紐約甘迺迪入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/jfk/"
  ],
  [
   "全日空 · 紐約甘迺迪入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/ca/travel-information/lounges/new-york/"
  ],
  [
   "全日空 · 華盛頓杜勒斯入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/iad/"
  ],
  [
   "全日空 · 休士頓布希入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/iah/"
  ],
  [
   "全日空 · 舊金山入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/us/travel-information/lounges/san-francisco/"
  ],
  [
   "全日空 · 舊金山入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/sfo/"
  ],
  [
   "全日空 · 芝加哥歐海爾入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/ord/"
  ],
  [
   "全日空 · 倫敦希斯洛入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/lhr/"
  ],
  [
   "全日空 · 巴黎戴高樂入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/cdg/"
  ],
  [
   "全日空 · 布魯塞爾入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/bru/"
  ],
  [
   "全日空 · 維也納入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/vie/"
  ],
  [
   "全日空 · 米蘭馬爾彭薩入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/mxp/"
  ],
  [
   "全日空 · 法蘭克福入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/fra/"
  ],
  [
   "全日空 · 慕尼黑入場與攜伴規定",
   "https://www.ana.co.jp/en/jp/guide/lounge/international/muc/"
  ],
  [
   "全日空 · 斯德哥爾摩阿蘭達入場與攜伴規定",
   "https://www.ana.co.jp/en/us/travel-information/lounges/stockholm/"
  ],
  [
   "全日空 · 伊斯坦堡入場與攜伴規定",
   "https://cad.www.ana.co.jp/en/jp/guide/lounge/international/ist/"
  ],
  [
   "全日空 · 金浦出境動線",
   "https://cad.www.ana.co.jp/en/jp/guide/prepare/airport-guide/international/gmp.html"
  ],
  [
   "全日空 · 金浦館名變更公告",
   "https://cad.www.ana.co.jp/ja/jp/guide/lounge/international/gmp/"
  ],
  [
   "全日空 · 樟宜機場出境動線",
   "https://cad.www.ana.co.jp/en/ca/travel-information/airport-and-city-info/singapore/"
  ],
  [
   "全日空 · 新加坡貴賓室資格（中文）",
   "https://www.ana.co.jp/zh/tw/travel-information/lounges/singapore/"
  ],
  [
   "全日空 · 馬尼拉出發航廈",
   "https://cad.www.ana.co.jp/en/jp/guide/prepare/airport-guide/international/mnl.html"
  ],
  [
   "全日空 · 雅加達出境動線",
   "https://cad.www.ana.co.jp/en/jp/guide/prepare/airport-guide/international/cgk.html"
  ],
  [
   "伯斯機場 · 國際航廈平面圖",
   "https://www.perthairport.com.au/-/media/Files/PASSENGER/At-the-Airport/Terminal-maps/T1-Intl-level-3.pdf?rev=5268c9ab031149db9b49895ca9005391#page=1"
  ],
  [
   "檀香山機場 · 貴賓室位置",
   "https://airports.hawaii.gov/hnl/flights/airport-lounges/"
  ],
  [
   "甘迺迪機場 · 第 6 航廈貴賓室",
   "https://www.jfkairport.com/dine-shop-relax/lounge-and-rest?structureName=Terminal+6"
  ],
  [
   "維珍航空 · 杜勒斯機場館址",
   "https://www.virginatlantic.com/en-us/experience/upper-class/clubhouse-airport-lounges/washington-dc-clubhouse"
  ],
  [
   "樟宜機場 · 新航各館位置",
   "https://www.changiairport.com/en/at-changi/facilities-and-services-directory/singapore-airlines-lounges.html"
  ],
  [
   "新航 · 第二航廈頭等艙銀刃貴賓室啟用",
   "https://silverkris.singaporeair.com/exclusives/airline/lounge/singapore-airlines-new-first-class-lounge-changi-airport/"
  ],
  [
   "新航 · 樟宜第二航廈分階段整修",
   "https://www.singaporeair.com/en_UK/jp/corporate/newsroom/press-release/2025/april-may/changi_airport_t2_lounges/"
  ],
  [
   "墨爾本機場 · 新航新館規劃",
   "https://www.melbourneairport.com.au/corporate/new-singapore-airlines-lounge-landing-at-melbourne-airport"
  ],
  [
   "越捷 · 各站營運航廈",
   "https://newweb.vietjetair.com/zh-tw/pages/%E8%AE%93%E9%A3%9B%E8%A1%8C%E6%9B%B4%E6%84%89%E5%BF%AB-1791364472446/vietjet-%E7%87%9F%E9%81%8B%E8%88%AA%E7%B7%9A%E7%9A%84%E6%A9%9F%E5%A0%B4%E8%88%87%E8%88%AA%E5%BB%88-1794197953441"
  ],
  [
   "越捷 · 票種權益",
   "https://www1.vietjetair.com/en/pages/regulations-policies-1791345381865/fare-rules-1607053453722"
  ],
  [
   "環亞 · 香港 1 號登機門附近館別",
   "https://www.plazapremiumlounge.com/en-uk/find/china-regions/hong-kong/hong-kong/hong-kong-international-airport/plaza-premium-first?currency=HKD&date=2026-11-04&propertycode=PRPRTY757&time=0952"
  ],
  [
   "越捷 · 胡志明市國內線報到處",
   "https://www.vietjetair.com/en/pages/all-vietjet-domestic-flights-will-check-in-at-hall-a-terminal-1-tan-son-nhat-airport-1767949632198"
  ],
  [
   "大韓航空 · 金海國際線館",
   "https://www.koreanair.com/contents/booking/additional-service/lounge"
  ],
  [
   "越捷 · 布拉格航線",
   "https://seo.vietjetair.com/en/pages/vietjet-inaugurates-hanoialmaty-hanoiprague-and-almatyprague-routes-strengthening-asiaeurope-connectivity-1791705196489"
  ],
  [
   "越捷 · 馬爾地夫航線",
   "https://www.vietjetair.com/en/news/news-1697697232035/vietjet-opens-ticket-sales-for-the-ho-chi-minh-city-maldives-route-connecting-vietnam-with-the-holiday-paradise-1791445569851"
  ],
  [
   "越捷 · 澳洲、中亞與印度館別表",
   "https://seo.vietjetair.com/en/pages/luxury-service-1689910019892/luxury-lounge-1607076580222"
  ],
  [
   "布里斯本機場 · 館別與位置",
   "https://www.bne.com.au/passenger/shop-dine-explore/lounges/plaza-premium-lounge"
  ],
  [
   "墨爾本機場 · Aspire Lounge",
   "https://www.melbourneairport.com.au/aspire-lounge"
  ],
  [
   "Swissport · 雪梨貴賓室",
   "https://www.swissport.com/en/network/australasia/australia/syd"
  ],
  [
   "環亞 · 宿霧整修期間臨時館與原址",
   "https://www.plazapremiumlounge.com/en-uk/find/asia/philippines/cebu/mactan-cebu-international-airport/departures-terminal-two"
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
  ],
  [
   "東航 · 東航與上航預約館別",
   "https://selfservice.ceair.com/Static/VipRoom/pc/dest/vipReserve.html"
  ],
  [
   "東航 · 付費預訂規則",
   "https://activity.ceair.com/UI/33673/app/index.html"
  ],
  [
   "東航 · 上海浦東航站指引",
   "https://global.ceair.com/global/static/Announcement/TravelTips/AirportInformation/airportinfo/S_Ariport/"
  ],
  [
   "東航 · 頭等及商務艙專區",
   "https://global.ceair.com/global/static/Announcement/AnnouncementMessage/chinaeasternnewstest/202610/t20261029_30602.html"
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
   "川航 · 昆明停止哩程兌換",
   "https://www.sichuanair.com/affiche/affiche.html?afficheId=752"
  ],
  [
   "川航 · 指定櫃檯辦理哩程兌換",
   "https://www.sichuanair.com/3utcms/webfile/page/affiche/44f719ad-fe6c-48c2-bb95-7c1eea2cf265-1.html"
  ],
  [
   "南航 · 昆明 V7 館",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/1hh1pdi3ife6h.shtml"
  ],
  [
   "南航 · 昆明分區",
   "https://extint.csair.com/content/payLounge/index.html?country=tw&lang=zh"
  ],
  [
   "airBaltic · 合作館別與使用時限",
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
  ],
  [
   "airBaltic · 會員手提額度",
   "https://www.airbaltic.com/en/baggage/cabin-baggage"
  ],
  [
   "IndiGo · Stretch 與 Stretch+ 票價表",
   "https://www.goindigo.in/indigo-stretch/terms-and-conditions.html"
  ],
  [
   "長榮鑽石卡與聯名卡入場規定（註 2）",
   "https://www.evaair.com/zh-tw/infinity-mileagelands/member-special-offers/co-brand-cards/2021-01-01-americanexpress-promotion-card.html"
  ],
  [
   "史基浦機場位置",
   "https://www.schiphol.nl/en/services/schiphol-lounges/"
  ],
  [
   "米蘭機場貴賓室",
   "https://www.milanairports-shop.com/en/vip-lounge"
  ],
  [
   "維也納機場館別與接駁",
   "https://viennaairport.com/en/passengers/airport/lounges/vienna_lounge"
  ],
  [
   "蓋威克機場位置與時間",
   "https://www.gatwickairport.com/premium-services/lounge-airport/lounge-no1.html"
  ],
  [
   "阿蘭達機場位置與時間",
   "https://www.swedavia.com/arlanda/service"
  ],
  [
   "維珍航空 No1 Lounge 入場規則",
   "https://flywith.virginatlantic.com/us/en/upper-class-cabin-and-seats/clubhouse-airport-lounge/london-heathrow-clubhouse/number-1-lounge.html"
  ],
  [
   "紐航與維珍航空合作條件",
   "https://www.airnewzealand.com/co-operation-partners-virgin-atlantic-airways"
  ],
  [
   "法航 T2E · K 登機廳 位置與時間",
   "https://wwws.airfrance.us/information/prepare/salons/cdg2ek"
  ],
  [
   "法航 T2E · L 登機廳 位置與時間",
   "https://wwws.airfrance.us/information/prepare/salons/cdg2el"
  ],
  [
   "法航 T2E · M 登機廳 位置與時間",
   "https://wwws.airfrance.us/information/prepare/salons/cdg2em"
  ],
  [
   "法航 T2F 位置與時間",
   "https://wwws.airfrance.us/information/prepare/salons/cdg2f"
  ],
  [
   "法航 T2G 位置與時間",
   "https://wwws.airfrance.us/information/prepare/salons/cdg2g"
  ],
  [
   "法航 T3 · 申根區 5 樓 位置與時間",
   "https://wwws.airfrance.us/information/prepare/salons/fra"
  ],
  [
   "天合聯盟 · Crown Lounge 25",
   "https://www.skyteamlounges.com/lounge/ams-klm-crown-lounge-25-schengen"
  ],
  [
   "英航希斯洛 T5 各館位置與時間",
   "https://www.britishairways.com/content/en/information/airport-information/london-heathrow-airport/heathrow-t5"
  ],
  [
   "維珍希斯洛出發館",
   "https://www.virginatlantic.com/en-us/experience/upper-class/clubhouse-airport-lounges/london-heathrow-clubhouse"
  ],
  [
   "維珍抵達館資格與營業時間",
   "https://www.virginatlantic.com/experience/upper-class/clubhouse-airport-lounges/london-heathrow-clubhouse/revivals-lounge-at-london-heathrow"
  ],
  [
   "北歐航空各館位置",
   "https://www.flysas.com/se-en/travel-info/at-the-airport/lounges"
  ],
  [
   "哥本哈根機場位置",
   "https://www.cph.dk/en/practical/workspaces-og-lounges/sas-lounge"
  ],
  [
   "奧斯陸機場位置",
   "https://www.avinor.no/en/airport/oslo/info/lounge/"
  ],
  [
   "阿蘭達機場 F26 館",
   "https://www.swedavia.com/arlanda/service/sas-lounge-by-mastercard"
  ],
  [
   "漢莎頭等貴賓室位置",
   "https://www.lufthansa.com/pt/en/first-class-lounges"
  ],
  [
   "法蘭克福機場 A 區位置與時間",
   "https://www.frankfurt-airport.com/en/locations/l/lufthansa-business-lounge/lh-business-lounge-5.html"
  ],
  [
   "法蘭克福機場 B 區位置與時間",
   "https://www.frankfurt-airport.com/en/locations/l/lufthansa-business-lounge/lh-business-lounge.html"
  ],
  [
   "慕尼黑機場漢莎貴賓室",
   "https://www.munich-airport.com/lh-lounge-521172"
  ],
  [
   "法蘭克福機場 A 區位置與時間",
   "https://www.frankfurt-airport.com/en/locations/l/lufthansa-senator-lounge/lh-senator-4.html"
  ],
  [
   "法蘭克福機場 B 區位置與時間",
   "https://www.frankfurt-airport.com/en/locations/l/lufthansa-senator-lounge/lh-senator.html"
  ],
  [
   "法蘭克福機場 Z 區位置與時間",
   "https://www.frankfurt-airport.com/en/locations/l/lufthansa-senator-lounge/lh-senator-3.html"
  ],
  [
   "杜勒斯機場貴賓室位置",
   "https://www.flydulles.com/travel-information/services-amenities/airport-lounges"
  ],
  [
   "休士頓機場法航與荷航貴賓室",
   "https://www.fly2houston.com/airport-business/newsroom/articles/item/air-france-unveils-refreshed-lounge-at-iah-terminal-d/"
  ],
  [
   "休士頓機場 Executive Club",
   "https://www.fly2houston.com/airport-business/newsroom/articles/item/houston-airports-completes-full-renovation-of-iah-executive-club/"
  ],
  [
   "星宇機場及入場資訊",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/north-america"
  ],
  [
   "阿拉斯加航空營業時間",
   "https://www.alaskaair.com/en-au/content/airport-lounge/location-and-hours"
  ],
  [
   "舊金山機場華航貴賓室",
   "https://www.flysfo.com/passengers/flight-info/airlines-sfo/china-airlines"
  ],
  [
   "加航 Café 入場規定",
   "https://www.aircanada.com/tw/en/aco/home/fly/premium-services/accafe.html"
  ],
  [
   "舊金山機場位置與時間",
   "https://www.flysfo.com/passengers/shop-dine-relax/lounges?airline_terminal=2"
  ],
  [
   "蒙特婁機場國內線位置",
   "https://yulsatisfaction.admtl.com/hc/en-ca/articles/29197031444253-Where-is-the-Air-Canada-Maple-Leaf-Lounge-Canada-located"
  ],
  [
   "蒙特婁機場赴美線位置",
   "https://yulsatisfaction.admtl.com/hc/en-ca/articles/29203147839261-Where-is-the-Air-Canada-Maple-Leaf-Lounge-United-States-located"
  ],
  [
   "蒙特婁機場國際線位置",
   "https://yulsatisfaction.admtl.com/hc/en-ca/articles/29198253198621-Where-is-the-Air-Canada-Maple-Leaf-Lounge-International-located"
  ],
  [
   "卡加利機場館別及時間",
   "https://www.yyc.com/shop-dine-relax/lounges"
  ],
  [
   "溫哥華機場 Café",
   "https://www.yvr.ca/en/passengers/dine-shop-and-services/567"
  ],
  [
   "蒙特婁機場 Café",
   "https://yulsatisfaction.admtl.com/hc/en-ca/articles/29092993946269-Where-is-the-Air-Canada-Caf%C3%A9-located"
  ],
  [
   "西捷金卡攜伴",
   "https://www.westjet.com/en-gb/rewards/tiers/gold"
  ],
  [
   "西捷白金卡攜伴",
   "https://www.westjet.com/en-gb/rewards/tiers/platinum"
  ],
  [
   "轉機動線",
   "https://www.prioritypass.com/en-GB/lounges/canada/calgary-international/yyc6-elevation-lounge"
  ],
  [
   "D 指廊位置",
   "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/harry-reid-international/las4-the-club-las"
  ],
  [
   "多倫多 Signature Suite 入場規定及重開公告",
   "https://www.aircanada.com/ca/en/ado/home/fly/premium-services/signature-suite.html"
  ],
  [
   "溫哥華 Signature Suite 入場規定",
   "https://www.aircanada.com/ch/en/aco/home/fly/premium-services/signature-suite.html"
  ],
  [
   "JFK 美航館別與營業時間",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/jfk-club.html"
  ],
  [
   "ORD 美航館別與營業時間",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/ord-club.html"
  ],
  [
   "DFW 美航館別與營業時間",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/dfw-club.html"
  ],
  [
   "CLT 美航館別與營業時間",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/clt-club.html"
  ],
  [
   "Provisions 服務與入場資格",
   "https://www.aa.com/pubcontent/en_US/travel-info/clubs/provisions-lounge.html"
  ],
  [
   "MIA 美航館別與營業時間",
   "https://www.aa.com/pubcontent/en_US/travelInformation/airportAmenities/mia-club.html"
  ],
  [
   "PHL 美航館別與營業時間",
   "https://www.aa.com/pubcontent/en_US/travelInformation/airportAmenities/phl-club.html"
  ],
  [
   "DCA 美航館別與營業時間",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/dca-club.html"
  ],
  [
   "PHX 美航館別與營業時間",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/phx-club.html"
  ],
  [
   "BOS 美航館別與營業時間",
   "https://www.aa.com/pubcontent/en_US/travelInformation/airportAmenities/bos-club.html"
  ],
  [
   "DEN 美航館別與營業時間",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/den-club.html"
  ],
  [
   "SFO 美航館別與營業時間",
   "https://www.aa.com/pubcontent/en_US/travelInformation/airportAmenities/sfo-club.html"
  ],
  [
   "LGA 美航館別與營業時間",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/lga-club.html"
  ],
  [
   "IAH 美航館別與營業時間",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/iah-club.html"
  ],
  [
   "EWR 美航館別與營業時間",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/ewr-club.html"
  ],
  [
   "ATL 美航館別與營業時間",
   "https://www.aa.com/pubcontent/en_US/travelInformation/airportAmenities/atl-club.html"
  ],
  [
   "YYZ 美航館別與營業時間",
   "https://www.aa.com/pubcontent/en_US/travelInformation/airportAmenities/yyz-club.html"
  ],
  [
   "HNL 美航館別與營業時間",
   "https://www.aa.com/pubcontent/en_US/travelInformation/airportAmenities/hnl-club.html"
  ],
  [
   "SEA 達美貴賓室位置及時間",
   "https://www.delta.com/us/en/delta-sky-club/locations?airportCode=SEA"
  ],
  [
   "LGA 達美貴賓室位置及時間",
   "https://www.delta.com/eu/en/airports/united-states/new-york-city-sky-club-laguardia-airport-map"
  ],
  [
   "HNL 達美貴賓室位置及時間",
   "https://www.delta.com/us/en/delta-sky-club/locations?airportCode=HNL"
  ],
  [
   "SFO 達美貴賓室位置及時間",
   "https://www.delta.com/global/en/airports/united-states/san-francisco-sky-club-airport-map"
  ],
  [
   "BOS 達美貴賓室位置及時間",
   "https://www.delta.com/us/en/airports/united-states/boston-sky-club-airport-map"
  ],
  [
   "SLC 達美貴賓室位置及時間",
   "https://www.delta.com/global/en/airports/united-states/salt-lake-city-sky-club-airport-map"
  ],
  [
   "MSP 達美貴賓室位置及時間",
   "https://www.delta.com/us/en/delta-sky-club/locations?airportCode=MSP"
  ],
  [
   "DTW 達美貴賓室位置及時間",
   "https://www.delta.com/us/en/airports/united-states/detroit-sky-club-airport-map"
  ],
  [
   "ATL 達美貴賓室位置及時間",
   "https://www.delta.com/us/en/airports/united-states/atlanta-sky-club-airport-map"
  ],
  [
   "西側衛星廊位置",
   "https://en.dragonpass.com.cn/lounge/10850953"
  ],
  [
   "D18B 位置",
   "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/george-bush-intercontinental/iah7-air-france-lounge"
  ],
  [
   "法航當站貴賓室",
   "https://wwws.airfrance.us/information/prepare/salons/sfo"
  ],
  [
   "法航當站貴賓室",
   "https://wwws.airfrance.us/information/prepare/salons/yul"
  ],
  [
   "法航當站貴賓室",
   "https://wwws.airfrance.us/information/prepare/salons/bos"
  ],
  [
   "M17 附近位置",
   "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/ohare-international/ord11-air-france-lounge"
  ],
  [
   "法航當站貴賓室",
   "https://wwws.airfrance.us/information/prepare/salons/ord"
  ],
  [
   "A 指廊位置",
   "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/washington-dulles-international/iad6-air-france-klm-lounge"
  ],
  [
   "D16 附近位置",
   "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/george-bush-intercontinental/iah6-klm-crown-lounge"
  ],
  [
   "Avianca 各館位置及時間",
   "https://www.avianca.com/es/experiencia-avianca/en-el-aeropuerto/salas-vip"
  ],
  [
   "Avianca 單次入場方案",
   "https://ayuda.avianca.com/hc/es/articles/37716298495515--Cu%C3%A1les-son-los-precios-de-entrada-a-las-Salas-VIP-Avianca"
  ],
  [
   "Copa Club 單次券及嬰兒規定",
   "https://www.copaair.com/assets/Launching-of-Copa-Club-Digital-Passes-through-the-Mobile-App.pdf/#page=1"
  ],
  [
   "聖多明哥機場官方位置",
   "https://aeropuertolasamericas.com/servicios-premium/salas-vip/"
  ],
  [
   "PP 館別位置與出發航班限制",
   "https://www.prioritypass.com/en-GB/lounges/dominican-republic/las-americas-international/sdq4-copa-club"
  ],
  [
   "Azul Fidelidade 會員權益",
   "https://www.voeazul.com.br/us/en/your-trip/azul-app.html"
  ],
  [
   "LATAM 利馬館別與資格",
   "https://www.latamairlines.com/uy/en/experience/airport/lounges-and-facilities/lima"
  ],
  [
   "LATAM 波哥大館別與資格",
   "https://www.latamairlines.com/br/pt/experiencia/aeroporto/lounges-e-salas/bogota"
  ],
  [
   "LATAM 聖保羅館別與資格",
   "https://www.latamairlines.com/pe/es/experiencia/aeropuerto/lounges-y-salones/lounge-sao-paulo"
  ],
  [
   "LATAM 布宜諾斯艾利斯館別與資格",
   "https://www.latamairlines.com/ar/es/experiencia/aeropuerto/lounges-y-salones/lounge-buenos-aires"
  ],
  [
   "澳航聖地牙哥機場",
   "https://www.qantas.com/en-us/at-the-airport/lounges/locations/santiago-partner"
  ],
  [
   "澳航合作館入場條件",
   "https://www.qantas.com/en-tw/at-the-airport/lounges/access"
  ],
  [
   "美航與伊比利航空共用館",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/eze-club.html"
  ],
  [
   "美航 GRU 館別時間",
   "https://www.aa.com/web/i18n/travelInformation/airportAmenities/gru-club.html"
  ],
  [
   "美航 GIG 館別時間",
   "https://www.aa.com/pubcontent/en_US/travelInformation/airportAmenities/gig-club.html"
  ],
  [
   "土航海外合約館攜伴規則",
   "https://www.turkishairlines.com/en-gr/any-questions/lounge/terms-and-conditions/"
  ],
  [
   "星盟館位置",
   "https://www.prioritypass.com/en-GB/lounges/argentina/ministro-pistarini-international/eze3-star-alliance-lounge-buenos-aires"
  ],
  [
   "土航各機場合約館與入場時段",
   "https://www.turkishairlines.com/ja-int/flights/fly-different/contracted-lounges/"
  ],
  [
   "CAC 3E 館位置",
   "https://www.prioritypass.com/en-GB/lounges/egypt/cairo-international/cai-cac-lounge-by-plaza-premium-lounge-and-eas"
  ],
  [
   "Asante Rewards 館別與航廈",
   "https://asante.kenya-airways.com/pages/lounge"
  ],
  [
   "龍騰出行 · Pride 位置",
   "https://en.dragonpass.com.cn/lounge/3941888"
  ],
  [
   "龍騰出行 · Asante 位置",
   "https://en.dragonpass.com.cn/lounge/3942578"
  ],
  [
   "龍騰出行 · Msafiri 位置",
   "https://en.dragonpass.com.cn/lounge/3942664"
  ],
  [
   "模里西斯館位置及 PP 條件",
   "https://www.prioritypass.com/en-GB/lounges/mauritius/sir-seewoosagur-ramgoolam-international/mru-amedee-maingard-lounge"
  ],
  [
   "模里西斯航空海外合作館",
   "https://www.airmauritius.com/en/flying-with-us/airport-lounges/other-lounges"
  ],
  [
   "Shongololo 位置",
   "https://www.prioritypass.com/en-GB/lounges/south-africa/o-r-tambo-international/jnb3-shongololo-lounge"
  ],
  [
   "南非航空各館重新開放公告",
   "https://www.flysaa.com/about-us/leading-carrier/media-center/media-releases/newsroom"
  ],
  [
   "SLOW 各館營業時間",
   "https://www.slow.co.za/"
  ],
  [
   "阿聯酋開羅館位置",
   "https://www.emirates.com/media-centre/emirates-opens-first-dedicated-airport-lounge-in-cairo"
  ],
  [
   "維珍航空約翰尼斯堡館入場資格",
   "https://flywith.virginatlantic.com/gb/en/upper-class-cabin-and-seats/clubhouse-airport-lounge/johannesburg-clubhouse.html"
  ],
  [
   "英航約翰尼斯堡館與頭等餐區",
   "https://mediacentre.britishairways.com/pressrelease/details/11765"
  ],
  [
   "澳航約翰尼斯堡合作館",
   "https://www.qantas.com/en-pf/at-the-airport/lounges/locations/johannesburg-partner"
  ],
  [
   "阿克拉國際館位置",
   "https://www.prioritypass.com/en-GB/lounges/ghana/kotoka-international/acc-adinkra-lounge"
  ],
  [
   "摩洛哥皇家航空卡薩布蘭卡自營館",
   "https://www.royalairmaroc.com/ca-en/royal-air-maroc-lounges"
  ],
  [
   "Sanbra 位置",
   "https://www.prioritypass.com/en-GB/lounges/ghana/kotoka-international/acc2-sanbra-priority-lounge"
  ],
  [
   "The Atelier 位置",
   "https://www.prioritypass.com/en-GB/lounges/nigeria/murtala-muhammed-international/los12-the-atelier-lounge"
  ],
  [
   "開普敦館位置",
   "https://www.prioritypass.com/en-GB/lounges/south-africa/cape-town-international/cpt4-bidvest-premier-lounge"
  ],
  [
   "Twiga 位置",
   "https://www.prioritypass.com/zh-Hant-TW/lounges/tanzania/julius-nyerere-international/dar1-twiga-business-lounge"
  ],
  [
   "Twiga 位置",
   "https://www.prioritypass.com/en-GB/lounges/tanzania/kilimanjaro-international/jro1-twiga-lounge-by-aspire"
  ],
  [
   "Pearl 位置",
   "https://www.prioritypass.com/en-GB/lounges/rwanda/kigali-international-kanombe/kgl-pearl-lounge"
  ],
  [
   "Marhaba 位置",
   "https://www.prioritypass.com/en-GB/lounges/tanzania/abeid-amani-karume-international/znz3-marhaba-zanzibar-south-y3"
  ],
  [
   "Privilege 位置",
   "https://www.prioritypass.com/en-GB/lounges/tunisia/tunis-carthage-international/tun2-privilege-lounge-tunis"
  ],
  [
   "Karibuni 位置",
   "https://www.prioritypass.com/en-GB/lounges/uganda/entebbe-international/ent-karibuni-lounge"
  ],
  [
   "Pearl 館位置",
   "https://www.prioritypass.com/en-GB/lounges/zambia/kenneth-kaunda-international/lun1-pearl-lounge-zambia"
  ],
  [
   "塞席爾館位置",
   "https://www.prioritypass.com/en-GB/lounges/seychelles/seychelles-international/sez-salon-vallee-de-mai"
  ],
  [
   "澳航 · 阿得雷德館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/adelaide-qantas-club"
  ],
  [
   "澳航 · 阿得雷德館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/adelaide-business"
  ],
  [
   "澳航 · 愛麗斯泉館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/alice-springs-qantas-club"
  ],
  [
   "澳航 · 布里斯本館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/brisbane-qantas-club"
  ],
  [
   "澳航 · 布里斯本館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/brisbane-domestic-business"
  ],
  [
   "澳航 · 布魯姆館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/broome-regional"
  ],
  [
   "澳航 · 凱恩斯館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/cairns-qantas-club"
  ],
  [
   "凱恩斯機場 · T2 位置",
   "https://www.cairnsairport.com.au/travelling/airport-guide/lounges/"
  ],
  [
   "澳航 · 坎培拉館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/canberra-qantas-club"
  ],
  [
   "澳航 · 坎培拉館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/canberra-domestic-business"
  ],
  [
   "澳航 · 科夫斯港館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/coffs-harbour-regional"
  ],
  [
   "澳航 · 達爾文館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/darwin-qantas-club"
  ],
  [
   "澳航 · 德文港館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/devonport-regional"
  ],
  [
   "澳航 · 艾默拉爾德館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/emerald-regional"
  ],
  [
   "澳航 · 格拉德斯通館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/gladstone-regional"
  ],
  [
   "澳航 · 黃金海岸館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/gold-coast-qantas-club"
  ],
  [
   "澳航 · 卡爾古利館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/kalgoorlie-regional"
  ],
  [
   "澳航 · 卡拉薩館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/karratha-regional"
  ],
  [
   "澳航 · 朗塞斯頓館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/launceston-regional"
  ],
  [
   "澳航 · 麥凱館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/mackay-regional"
  ],
  [
   "澳航 · 墨爾本館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/melbourne-qantas-club"
  ],
  [
   "澳航 · 墨爾本館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/melbourne-domestic-business"
  ],
  [
   "澳航 · 伯斯館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/perth-qantas-club"
  ],
  [
   "澳航 · 伯斯館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/perth-domestic-business"
  ],
  [
   "澳航 · 羅克漢普頓館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/rockhampton-regional"
  ],
  [
   "澳航 · 雪梨館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/sydney-qantas-club"
  ],
  [
   "澳航 · 雪梨館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/sydney-domestic-business"
  ],
  [
   "澳航 · 塔姆沃思館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/tamworth-regional"
  ],
  [
   "澳航 · 湯斯維爾館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/townsville-qantas-club"
  ],
  [
   "澳航 · 布里斯本館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/brisbane-international"
  ],
  [
   "澳航 · 墨爾本館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/melbourne-international"
  ],
  [
   "澳航 · 墨爾本館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/melbourne-first"
  ],
  [
   "澳航 · 伯斯館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/perth-international"
  ],
  [
   "澳航 · 伯斯館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/perth-partner"
  ],
  [
   "澳航 · 雪梨館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/sydney-first"
  ],
  [
   "澳航 · 奧克蘭館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/auckland-international"
  ],
  [
   "澳航 · 基督城館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/christchurch-partner"
  ],
  [
   "澳航 · 皇后鎮館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/queenstown-partner"
  ],
  [
   "澳航 · 威靈頓館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/wellington-international"
  ],
  [
   "澳航 · 阿皮亞法萊奧洛館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/apia-partner"
  ],
  [
   "澳航 · 楠迪館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/nadi-partner"
  ],
  [
   "澳航 · 努美阿館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/noumea-partner"
  ],
  [
   "澳航 · 莫士比港館位置及時間",
   "https://www.qantas.com/en-au/at-the-airport/lounges/locations/port-moresby-partner"
  ],
  [
   "紐航 · 區域館與攜伴例外",
   "https://www.airnewzealand.com/koru/tier-benefits/koru-lounges/regional-lounges"
  ],
  [
   "紐航 · 國內線館與攜伴",
   "https://www.airnewzealand.com/koru/tier-benefits/koru-lounges/domestic-lounges"
  ],
  [
   "Koru Silver 使用券",
   "https://www.airnewzealand.com/koru/tiers/koru-silver"
  ],
  [
   "威靈頓機場 · 各館開放時間",
   "https://www.wellingtonairport.co.nz/services/lounges/"
  ],
  [
   "基督城機場 · 四館位置與適用航班",
   "https://www.christchurchairport.co.nz/travellers/at-the-airport/information-and-services/airline-lounges/"
  ],
  [
   "奧克蘭機場 · 國際航廈地圖",
   "https://www.aucklandairport.co.nz/content/dam/aia/files/airport-map-pdfs/2026/RetailMapA4_website_26Mar2026.pdf#page=1"
  ],
  [
   "大溪地航空 · 法阿機場服務",
   "https://www.airtahitinui.com/en/tahiti-international-airport-ppt"
  ],
  [
   "布里斯本機場 · 紐航館",
   "https://www.bne.com.au/passenger/shop-dine-explore/lounges/air-new-zealand-lounge"
  ],
  [
   "皇后鎮機場 · 國內線 Koru 與國際線 Manaia",
   "https://www.queenstownairport.co.nz/flights/airline-information/"
  ],
  [
   "維珍澳洲 · 各會籍與抵達後入場",
   "https://www.virginaustralia.com/jp/en/travel-info/at-the-airport/lounge/"
  ],
  [
   "維珍澳洲 · 雪梨館",
   "https://www.virginaustralia.com/jp/en/travel-info/at-the-airport/lounge/domestic/sydney/"
  ],
  [
   "維珍澳洲 · 墨爾本館",
   "https://www.virginaustralia.com/jp/en/travel-info/at-the-airport/lounge/domestic/melbourne/"
  ],
  [
   "維珍澳洲 · 黃金海岸館",
   "https://www.virginaustralia.com/jp/en/travel-info/at-the-airport/lounge/domestic/gold-coast/"
  ],
  [
   "維珍澳洲 · 阿得雷德館",
   "https://www.virginaustralia.com/jp/en/travel-info/at-the-airport/lounge/domestic/adelaide/"
  ],
  [
   "維珍澳洲 · 布里斯本館",
   "https://www.virginaustralia.com/jp/en/travel-info/at-the-airport/lounge/domestic/brisbane/"
  ],
  [
   "維珍澳洲 · 伯斯館",
   "https://www.virginaustralia.com/jp/en/travel-info/at-the-airport/lounge/domestic/perth/"
  ],
  [
   "維珍澳洲 · 坎培拉館",
   "https://www.virginaustralia.com/jp/en/travel-info/at-the-airport/lounge/domestic/canberra/"
  ],
  [
   "維珍澳洲 · 楠迪機場服務",
   "https://www.virginaustralia.com/us/en/travel-info/at-the-airport/guides/international/nadi-fiji/"
  ],
  [
   "維珍澳洲 · 皇后鎮機場服務",
   "https://www.virginaustralia.com/us/en/travel-info/at-the-airport/guides/international/queenstown/"
  ],
  [
   "環亞布里斯本 · 整修公告",
   "https://www.plazapremiumlounge.com/en-uk/find/asia/australia/brisbane/brisbane-airport/international-departures-near-gate-seventy-seven"
  ],
  [
   "菲航 · myPAL 各機場指定館",
   "https://www.philippineairlines.com/id/en/mypal-travel-boost/mypal-lounge.html"
  ],
  [
   "長榮 · 布里斯本機場",
   "https://www.evaair.com/en-global/fly-prepare/at-the-airport/worldwide-airports/?countryCode=BNE"
  ],
  [
   "Escape Lounges · 凱恩斯閉館公告",
   "https://escapelounges.com/au/airport-lounges/cairns/"
  ],
  [
   "西雪梨機場 · 新航旅客入場",
   "https://www.wsiairport.com.au/corporate/media-releases/premium-travel-begins-boarding-wsi"
  ],
  [
   "新航 · 墨爾本新館時程",
   "https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/about-us/information-for-investors/financial-results/slide-q2fy2627.pdf#page=32"
  ],
  [
   "墨爾本機場 · 銀刃貴賓室",
   "https://www.melbourneairport.com.au/relax/singapore-airlines-silverkris-lounge"
  ],
  [
   "伯斯機場 · 各館位置",
   "https://www.perthairport.com.au/at-the-airport/facilities-and-services/"
  ],
  [
   "環亞國際線館位置",
   "https://www.prioritypass.com/en-GB/lounges/australia/adelaide/adl4-plaza-premium-lounge"
  ],
  [
   "伯斯 Aspire · 館方位置",
   "https://www.aspirelounges.com/airport-lounges/perth-international-airport-aspire-lounge"
  ],
  [
   "全日空 · 雪梨外站貴賓室",
   "https://www.ana.co.jp/en/sg/travel-information/lounges/sydney/"
  ],
  [
   "全日空 · 伯斯外站貴賓室",
   "https://www.ana.co.jp/zh/tw/travel-information/lounges/perth/"
  ],
  [
   "貴賓室位置",
   "https://www.prioritypass.com/en-GB/lounges/new-zealand/auckland/akl-strata-lounge"
  ],
  [
   "貴賓室位置",
   "https://www.prioritypass.com/en-GB/lounges/australia/melbourne/mel8-marhaba-lounge"
  ],
  [
   "全亞洲航空 · 墨爾本指定館",
   "https://www.airasia.com/aa/about-us/en/gb/premium-lounge.html"
  ],
  [
   "Aspire 館入口",
   "https://www.prioritypass.com/en-GB/lounges/australia/melbourne/mel11l-the-house"
  ],
  [
   "雪梨 The House 位置",
   "https://www.prioritypass.com/en-GB/lounges/australia/sydney-kingsford-smith/syd16l-the-house"
  ],
  [
   "Aircalin · Business Hibiscus",
   "https://us.aircalin.com/en/business-hibiscus-class"
  ],
  [
   "布里斯本機場 · 澳航館入口",
   "https://www.bne.com.au/passenger/shop-dine-explore/lounges/qantas-lounge"
  ],
  [
   "Club Tiare 金卡攜伴",
   "https://nz.airtahitinui.com/our-loyalty-program-its-advantages?language=en"
  ],
  [
   "大溪地航空 · 雪梨指定館",
   "https://uk.airtahitinui.com/sydney-international-airport-syd"
  ],
  [
   "大溪地航空 · 商務艙貴賓室",
   "https://www.airtahitinui.com/en/airports-and-lounges"
  ],
  [
   "墨爾本機場 · 貴賓室樓層",
   "https://www.melbourneairport.com.au/lounges-in-the-airport"
  ],
  [
   "布里斯本機場 · 阿聯酋館位置",
   "https://www.bne.com.au/passenger/shop-dine-explore/lounges/emirates-lounge"
  ],
  [
   "澳航與斐濟航空 · 航線與共掛班號",
   "https://www.qantas.com/en-tw/where-we-fly/partner-airlines/fiji-airways"
  ],
  [
   "楠迪館位置與時間",
   "https://www.prioritypass.com/en-GB/lounges/fiji/nadi-international/nan1-fiji-airways-premier-lounge"
  ],
  [
   "國泰航空 · 雪梨國際線館",
   "https://www.cathaypacific.com/cx/en_NP/destinations/lounges/sydney-syd/qantas-international-business-lounge.html"
  ],
  [
   "國泰航空 · 雪梨頭等艙館",
   "https://www.cathaypacific.com/cx/en_NP/destinations/lounges/sydney-syd/qantas-international-first-lounge.html"
  ],
  [
   "國泰航空 · 墨爾本國際線館",
   "https://www.cathaypacific.com/cx/en_AU/destinations/lounges/melbourne-mel/qantas-international-business-lounge.html"
  ],
  [
   "國泰航空 · 墨爾本頭等艙館",
   "https://www.cathaypacific.com/cx/en_AU/destinations/lounges/melbourne-mel/qantas-international-first-lounge.html"
  ],
  [
   "國泰航空 · 布里斯本國際線館",
   "https://www.cathaypacific.com/cx/en_ID/destinations/lounges/brisbane-bne/qantas-international-lounge.html"
  ],
  [
   "國泰航空 · 阿得雷德指定館",
   "https://www.cathaypacific.com/cx/en_IN/destinations/lounges/adelaide-adl/plaza-premium-lounge-international-departures.html"
  ],
  [
   "國泰航空 · 伯斯指定館",
   "https://www.cathaypacific.com/cx/en_NZ/destinations/lounges/perth-per/aspire-lounge.html"
  ],
  [
   "國泰航空 · 奧克蘭指定館",
   "https://www.cathaypacific.com/cx/en_CA/destinations/lounges/auckland-akl/air-new-zealand-koru-lounge.html"
  ],
  [
   "國泰航空 · 基督城指定館",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/christchurch-chc/air-new-zealand-international-lounge.html"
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
   "美國預先通關與入場資格",
   "https://www.etihad.com/en-us/abu-dhabi/us-cbp-preclearance"
  ],
  [
   "卡達航空 · 南北兩館位置",
   "https://www.qatarairways.com/en-am/journeys/travel-tips/al-mourjan-business-lounge-guide.html"
  ],
  [
   "The Garden 票種限制",
   "https://www.qatarairways.com/zh-tw/lounges/al-mourjan-garden.html"
  ],
  [
   "Privilege Club 攜伴與同行券",
   "https://www.qatarairways.com/en-qa/Privilege-Club/member_benefits.html"
  ],
  [
   "卡達航空 · Al Safwa 位置",
   "https://m.qatarairways.com/mobile/vta/lounge/viewLoungeDetails.htm?loungeId=1315&platform=DESKTOP"
  ],
  [
   "卡達航空 · Silver Lounge 位置及票種",
   "https://m.qatarairways.com/mobile/vta/lounge/viewLoungeDetails.htm?loungeId=1140&platform=DESKTOP"
  ],
  [
   "Al Mourjan 南館與付費入場",
   "https://www.qatarairways.com/en/lounges/al-mourjan.html"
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
   "iGA Pop-up Lounge 位置",
   "https://en.dragonpass.com.cn/lounge/500420"
  ],
  [
   "阿曼航空 · Sindbad 條款 3.2",
   "https://sindbad.omanair.com/terms-and-conditions"
  ],
  [
   "阿曼航空 · Business Studio 資格與位置",
   "https://services.omanair.com/om/en/faqs-general-questions"
  ],
  [
   "安曼機場館址與 Priority Pass 時段",
   "https://www.prioritypass.com/en-GB/lounges/jordan/queen-alia-international/amm1-crown-lounge"
  ],
  [
   "吉達機場 · AlFursan 館與入場憑證",
   "https://www.kaia.sa/en/Airport-Services/Lounges/Saudia-AlFursan-Lounge"
  ],
  [
   "馬航 · 吉隆坡國內線館",
   "https://www.malaysiaairlines.com/my/en/experience/lounge.html?id=35"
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
   "華航 · 選取機場後查看「貴賓室」",
   "https://www.china-airlines.com/us/zh/prepare-for-the-fly/information/airport-and-vip-lounge.html"
  ],
  [
   "中部機場 · 鶯館合作航空與最晚入場時間",
   "https://www.centrair.jp/tzh/service/lounge/the-coral-lounge-uguisu.html"
  ],
  [
   "Priority Pass · 河內東側館位置",
   "https://www.prioritypass.com/zh-Hant-TW/lounges/vietnam/noi-bai-international/han3-sh-premium-lounge-ha-noi"
  ],
  [
   "Priority Pass · 河內西側館位置",
   "https://www.prioritypass.com/zh-Hant-TW/lounges/vietnam/noi-bai-international/han6-sh-premium-lounge-west-wing"
  ],
  [
   "星宇 · 下地島機場服務",
   "https://www.starlux-airlines.com/en-NZ/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/Shimojishima%20"
  ],
  [
   "星宇 · 仙台機場指定館",
   "https://www.starlux-airlines.com/en-Global/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/Sendai"
  ],
  [
   "星宇 · 函館機場指定館",
   "https://www.starlux-airlines.com/en-TH/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/Hakodate"
  ],
  [
   "星宇 · 熊本機場指定館",
   "https://www.starlux-airlines.com/en-JP/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/Kumamoto"
  ],
  [
   "星宇 · 高松機場指定館",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/Takamatsu"
  ],
  [
   "星宇 · 神戶機場指定館",
   "https://www.starlux-airlines.com/en-NZ/check-in-fly/travel-information/airport-and-transportation/northeast-asia/japan/Kobe"
  ],
  [
   "星宇 · 釜山金海機場指定館",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/northeast-asia/korea"
  ],
  [
   "星宇 · 宿霧機場指定館",
   "https://www.starlux-airlines.com/en-Global/check-in-fly/travel-information/airport-and-transportation/southeast-asia/philippines"
  ],
  [
   "星宇 · 富國島機場指定館",
   "https://www.starlux-airlines.com/en-US/check-in-fly/travel-information/airport-and-transportation/southeast-asia/vietnam/Phu%20Quoc%20Island"
  ],
  [
   "星宇 · 峇里島登巴薩機場指定館",
   "https://www.starlux-airlines.com/en-NZ/check-in-fly/travel-information/airport-and-transportation/southeast-asia/indonesia/bali"
  ],
  [
   "星宇 · 雅加達機場指定館",
   "https://www.starlux-airlines.com/en-AU/check-in-fly/travel-information/airport-and-transportation/southeast-asia/indonesia/jakarta"
  ],
  [
   "河內機場 · Lac Viet 館位置",
   "https://noibaiairport.vn/en/dine-shop/phong-khach-hang-thuong-gia-cao-cap-lac-viet-cang-hang-khong-quoc-te-noi-bai"
  ],
  [
   "星宇 · 河內四館位置與時段",
   "https://www.starlux-airlines.com/en-Global/check-in-fly/travel-information/airport-and-transportation/southeast-asia/vietnam/hanoi"
  ],
  [
   "星宇 · 曼谷蘇凡納布機場指定館",
   "https://www.starlux-airlines.com/en-VN/check-in-fly/travel-information/airport-and-transportation/southeast-asia/thailand"
  ],
  [
   "日航 · 各館貴賓室券適用範圍",
   "https://www.jal.co.jp/jp/ja/jmb/lsp/jgc/common/pdf_sites/lounge-list_261019.pdf#page=1"
  ],
  [
   "日航 · 北京首都出境動線",
   "https://www.jal.co.jp/jp/en/inter/airport/pek/info/index.html"
  ],
  [
   "日航 · 北京首都入場條件及位置",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/pek/"
  ],
  [
   "日航 · 上海浦東出境動線",
   "https://www.jal.co.jp/jp/en/inter/airport/pvg/info/"
  ],
  [
   "日航 · 上海浦東入場條件及位置",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/pvg/"
  ],
  [
   "日航 · 上海虹橋入場條件及位置",
   "https://www.jal.co.jp/jp/ja/inter/service/lounge/sha/index.html"
  ],
  [
   "日航 · 廣州白雲航廈及樓層",
   "https://www.jal.co.jp/jp/en/inter/airport/can/info/"
  ],
  [
   "日航 · 廣州白雲入場條件及位置",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/can/"
  ],
  [
   "日航 · 大連周水子入場條件及位置",
   "https://www.jal.co.jp/jp/ja/inter/service/lounge/dlc/index.html"
  ],
  [
   "日航 · 天津濱海入場條件及位置",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/tsn/"
  ],
  [
   "日航 · 首爾金浦入場條件及位置",
   "https://www.jal.co.jp/jp/ja/inter/service/lounge/gmp/"
  ],
  [
   "日航 · 河內內排入場條件及位置",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/han/"
  ],
  [
   "日航 · 吉隆坡入場條件及位置",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/kul/"
  ],
  [
   "日航 · 馬尼拉入場條件及位置",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/mnl/"
  ],
  [
   "日航 · 胡志明市新山一入場條件及位置",
   "https://www.jal.co.jp/jp/ja/inter/service/lounge/sgn/"
  ],
  [
   "日航 · 雅加達兩館樓層圖",
   "https://www.jal.co.jp/jp/ja/inter/service/lounge/cgk/index.html"
  ],
  [
   "日航 · 雅加達入場條件及位置",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/cgk/"
  ],
  [
   "日航 · 曼谷開放時段及入場資格",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/bkk/"
  ],
  [
   "日航 · 樟宜機場出境動線",
   "https://www.jal.co.jp/jp/en/inter/airport/sin/info/"
  ],
  [
   "大韓航空 · 貴賓室哩程兌換",
   "https://www.koreanair.com/contents/skypass/use-miles/additional-service/lounge"
  ],
  [
   "國航 · 選擇機場查自營館位置",
   "https://ffp.airchina.com.cn/plan/CA_lounge_query.html"
  ],
  [
   "呼和浩特 · 盛樂機場啟用公告",
   "https://global.ceair.com/global/static/Announcement/AnnouncementMessage/notices/202611/t20261119_30722.html"
  ],
  [
   "南航 · 國內線指定館及分區",
   "https://www.csair.com/cn/tourguide/booking/orders/product/jglvxx/"
  ],
  [
   "南航 · 北京大興館別與位置",
   "https://csair.com/cn/tourguide/airport_service/priority_pass/domestic/1dpdb6s1n18bh.shtml"
  ],
  [
   "南航 · 廣州白雲館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9ncm2e62j4.shtml"
  ],
  [
   "南航 · 深圳寶安館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9mtg6ongg.shtml"
  ],
  [
   "南航 · 武漢天河館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9kb42ecktj.shtml"
  ],
  [
   "南航 · 長沙黃花館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9npatpnfv4.shtml"
  ],
  [
   "南航 · 鄭州新鄭館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9k1479ne4s.shtml"
  ],
  [
   "南航 · 瀋陽桃仙館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9n1lnmu8ds.shtml"
  ],
  [
   "南航 · 南寧吳圩館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9n2pppbm51.shtml"
  ],
  [
   "南航 · 長春龍嘉館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9nopqt9t6h.shtml"
  ],
  [
   "南航 · 大連周水子館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9nk90dhhre.shtml"
  ],
  [
   "南航 · 貴陽龍洞堡館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9nh38h9iqm.shtml"
  ],
  [
   "南航 · 哈爾濱太平館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9n85tk22fh.shtml"
  ],
  [
   "南航 · 海口美蘭館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9n6t7875pj.shtml"
  ],
  [
   "南航 · 上海浦東館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9mm86krvmv.shtml"
  ],
  [
   "南航 · 上海虹橋館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9lnc53a53.shtml"
  ],
  [
   "南航 · 三亞鳳凰館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9mvejd5308.shtml"
  ],
  [
   "南航 · 南京祿口館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/1hh1pbt5aeqpv.shtml"
  ],
  [
   "南航 · 重慶江北館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9nnvi3sef0.shtml"
  ],
  [
   "南航 · 珠海金灣館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9jefg04qvk.shtml"
  ],
  [
   "南航 · 揭陽潮汕館別與位置",
   "https://csair.com/cn/tourguide/airport_service/priority_pass/domestic/18h9nr902e4i4.shtml"
  ],
  [
   "南航 · 新加坡樟宜館別與位置",
   "https://www.csair.com/cn/tourguide/airport_service/priority_pass/internation/19ms21d4jdman.shtml"
  ],
  [
   "國航 · 三亞報到航廈及貴賓室",
   "https://m.airchina.com.cn/c/invoke/bdgl/syx%40pgzhcn"
  ],
  [
   "廈航 · 自營館分區、位置與開放時間",
   "https://www.xiamenair.com/zh-ww/article-detail?articleLink=%2Fcms-i18n-ow%2Fcms-zh-ww%2Fcontents%2F7928.json"
  ],
  [
   "東航 · 北京首都與上海虹橋機場指南",
   "https://global.ceair.com/global/static/Announcement/TravelTips/airportguide/airportinfo/DomesticAirportInformation/"
  ],
  [
   "東航 · 北京首都機場分區",
   "https://global.ceair.com/global/static/Announcement/TravelTips/AirportInformation/airportinfo/B_Ariport/"
  ],
  [
   "海航 · 國內各站自營與冠名館",
   "https://www.hainanairlines.com/HUPortal/dyn/portal/DisplayPage?COUNTRY_SITE=OEC&LANGUAGE=CN&PAGE=VLIC&SITE=CBHZCBHZ"
  ],
  [
   "海航 · 北京首都入場與位置",
   "https://www.hainanairlines.com/EG/CN/HNA-Club"
  ],
  [
   "海航 · 自營館及會員分區",
   "https://www.hainanairlines.com/HUPortal/dyn/portal/DisplayPage?COUNTRY_SITE=EG&LANGUAGE=CN&PAGE=DRLO&SITE=CBHZCBHZ"
  ],
  [
   "海航 · 北京首都入場與位置",
   "https://www.hainanairlines.com/HUPortal/dyn/portal/DisplayPage?COUNTRY_SITE=EG&LANGUAGE=CN&PAGE=BJTL&SITE=CBHZCBHZ"
  ],
  [
   "海航 · 海口美蘭入場與位置",
   "https://www.hainanairlines.com/HUPortal/dyn/portal/DisplayPage?COUNTRY_SITE=AU&LANGUAGE=CN&PAGE=HKHC&SITE=CBHZCBHZ"
  ],
  [
   "海航 · 上海浦東入場與位置",
   "https://www.hainanairlines.com/HUPortal/dyn/portal/DisplayPage?COUNTRY_SITE=EG&LANGUAGE=CN&PAGE=SHVP&SITE=CBHZCBHZ"
  ],
  [
   "海航 · 杭州蕭山入場與位置",
   "https://www.hainanairlines.com/INT/CN/Hangzhou-HNA-Club"
  ],
  [
   "越航 · 河內 T2 新館動線",
   "https://enews.vietnamairlines.com/2026/02/lotus-lounge-a-new-space-an-elevated-experience-at-noi-bai-t2-terminal/"
  ],
  [
   "越航 · 胡志明市 T3 兩館與入場資格",
   "https://enews.vietnamairlines.com/2025/05/lotus-lounge-terminal-t3-tan-son-nhat-airport/"
  ],
  [
   "越航 · 河內 T1 Lotus Premier 新館",
   "https://spirit.vietnamairlines.com/bay-cao-khat-vong-5-sao/nang-tam-vna/nasco-khai-truong-lotus-premier-lounge-tai-vi-tri-moi-o-noi-bai.html"
  ],
  [
   "越航 · 峴港國際線館",
   "https://enews.vietnamairlines.com/2019/09/phong-khach-bong-sen-da-nang-hon-ca-su-mong-doi/"
  ],
  [
   "越航 · 金蘭 T2 國際線館",
   "https://spirit.vietnamairlines.com/uncategorized/vietnam-airlines-chinh-thuc-khai-thac-phong-khach-bong-sen-tai-nha-ga-quoc-te-t2-cam-ranh.html"
  ],
  [
   "汶萊皇家航空 · 各機場指定館",
   "https://www.flyroyalbrunei.com/taipei/en/information/international-airport-lounges/"
  ],
  [
   "Royal Skies · 會籍與攜伴",
   "https://www.flyroyalbrunei.com/brunei/en/royal-skies/membership-tier/compare-the-tiers/"
  ],
  [
   "汶萊皇家航空 · 馬尼拉改至 T3",
   "https://www.flyroyalbrunei.com/australia/en/terminal-relocation-for-rb-flight-at-ninoy-aquino-international-airport/"
  ],
  [
   "馬航 · 各地指定合作貴賓室",
   "https://www.malaysiaairlines.com/my/en/experience/lounge/lounge-partners.html"
  ],
  [
   "馬航 · 日本航線分館與開放時間",
   "https://www.malaysiaairlines.com/my/en/experience/our-partners/japan-airlines-partnership.html"
  ],
  [
   "日航 · 成田館別、分層及開放時間",
   "https://www.jal.co.jp/jp/en/inter/service/lounge/nrt/"
  ],
  [
   "寰宇一家 · 入場及攜伴條件",
   "https://www.oneworld.com/airport-lounge-results"
  ],
  [
   "馬航 · 廣州轉至 T2 公告",
   "https://www.malaysiaairlines.com/cn/zh_CN/mh-media-centre/important-for-you/flights-to-from-guangzhou-baiyun-International-airport.html"
  ],
  [
   "日航 · 2026 年 11–12 月國內線館別及營業時間",
   "https://www.jal.co.jp/jp/en/info/2020/dom/200420/"
  ],
  [
   "日航 · 羽田 T1 國內線整修及暫停收費入場公告",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/hnd-renovation/"
  ],
  [
   "日航 · 國內線會籍及轉機資格",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/member/"
  ],
  [
   "日航 · 同行旅客及貴賓室券",
   "https://www.jal.co.jp/jp/en/jalmile/flyon/lounge.html"
  ],
  [
   "日航 · 羽田 T1 北翼國內線頭等貴賓室",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/hnd/first.html"
  ],
  [
   "日航 · 羽田 T1 北翼國內線櫻花貴賓室",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/hnd/sakura.html"
  ],
  [
   "日航 · 羽田 T1 北翼 2026-10-08 重開公告",
   "https://press.jal.co.jp/en/release/202610/009751.html"
  ],
  [
   "日航 · CTS 國內線 Diamond Premier Lounge",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/spk/diamond.html"
  ],
  [
   "日航 · ITM 國內線 Diamond Premier Lounge",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/itm/diamond.html"
  ],
  [
   "日航 · FUK 國內線 Diamond Premier Lounge",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/fuk/diamond.html"
  ],
  [
   "日航 · OKA 國內線 Diamond Premier Lounge",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/oka/diamond.html"
  ],
  [
   "日航 · 成田 T2 國內線櫻花貴賓室",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/nrt/"
  ],
  [
   "日航 · SDJ 國內線櫻花貴賓室",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/sdj/"
  ],
  [
   "日航 · HIJ 國內線櫻花貴賓室",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/hij/"
  ],
  [
   "日航 · OKJ 國內線櫻花貴賓室",
   "https://www.jal.co.jp/jp/en/dom/service/lounge/okj/"
  ],
  [
   "越航 · 胡志明市 T3 Check-in Lounge 官方服務公告",
   "https://enews.vietnamairlines.com/2025/10/launch-of-the-check-in-lounge-service-at-tan-son-nhat-airport/"
  ],
  [
   "仁川星盟館正式開幕 · 長榮轉載星盟公告",
   "https://www.evaair.com/en-global/about-eva-air/news/star-alliance-press-releases/2026-12-17-star-alliance-news.html"
  ],
  [
   "仁川星盟館位置與時段 · 長榮",
   "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/worldwide-airports/?countryCode=ICN"
  ],
  [
   "Enrich 2026 白金提名同行卡條款",
   "https://enrich.malaysiaairlines.com/EnrichUpdates2026.html"
  ],
  [
   "Enrich 正式會員條款",
   "https://enrich.malaysiaairlines.com/en/about-enrich/terms-conditions.html"
  ],
  [
   "馬航 KLIA Golden Lounge 資格與攜伴",
   "https://www.malaysiaairlines.com/tw/zh_tw/experience/lounge.html"
  ],
  [
   "國泰 2026 年 12 月更新 · 2027 館別改裝計畫",
   "https://news.cathaypacific.com/cathay-pacific-unveils-aria-studio-redefining-the-customer-experience-as-part-of-its-continued-investment-in-the-future-vajmi8"
  ],
  [
   "2027 鑽石行政卡禮遇 · 國泰",
   "https://www.cathaypacific.com/cx/zh_TW/faqs/cathay-membership-programme/programme-updates-in-2027/diamond-exec/what-are-the-benefits-of-diamond-exec-status.html"
  ],
  [
   "2027 國泰會籍條款第 13 節",
   "https://www.cathaypacific.com/content/dam/focal-point/cx/membership/programme-update/Cathay-membership-programme-conditions-of-use-2027-enWW.pdf"
  ],
  [
   "日航成田櫻花館資格 · 國泰",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/tokyo-nrt/japan-airlines-sakura-lounge.html"
  ],
  [
   "日航成田頭等館資格 · 國泰",
   "https://www.cathaypacific.com/cx/zh_TW/destinations/lounges/tokyo-nrt/japan-airlines-first-class-lounge.html"
  ],
  [
   "新航 T2 商務館計畫於 2027 年中全面開放",
   "https://silverkris.singaporeair.com/exclusives/journey-with-sia/singapore-airlines/singapore-airlines-in-2026-new-routes-better-lounges-and-more/"
  ],
  [
   "新航葡萄牙文 T2 金卡館暫停公告",
   "https://www.singaporeair.com/pt_BR/br/flying-withus/before-the-flight/lounges/krisflyergold/"
  ],
  [
   "星宇高雄機場 · 館別與位置",
   "https://www.starlux-airlines.com/zh-TW/check-in-fly/travel-information/airport-and-transportation/taiwan/kaohsiung"
  ],
  [
   "COSMILE 7.0.0 · 卡級禮遇（2027/1/1 起）",
   "https://webassets2.starlux-airlines.com/zh-TW/Images/COSMILE%20Program_zh_700_tcm5-17657.pdf#page=15"
  ],
  [
   "COSMILE 7.0.0 · 自營館新制生效日",
   "https://webassets2.starlux-airlines.com/zh-TW/Images/COSMILE%20Program_zh_700_tcm5-17657.pdf#page=16"
  ],
  [
   "星宇高雄開航公告",
   "https://latestnews.starlux-airlines.com/zh-TW/about-us/travel-advisories/advisories/latest-news/from-kaohsiung-to-kobe-okinawa"
  ]
 ],
 "records": {
  "UA": {
   "guide": 0,
   "stations": [
    {
     "code": "SFO",
     "area": "國際航廈 G 區 · 2 樓 G1 附近",
     "name": "United Polaris Lounge 北極星貴賓室",
     "kind": "自營",
     "access": "限合格的聯航 Polaris 票價及下列夥伴長程國際線。",
     "guest": "依票種",
     "note": "星盟金卡、Polaris Base 或 United Club 會籍本身不含本館。長榮、新航商務艙旅客請查所搭航空公司的指定貴賓室。",
     "rules": [
      [
       "聯航 Polaris Standard／Flexible",
       "限本人，可於出發、轉機或抵達時使用"
      ],
      [
       "全日空、漢莎、瑞航長程頭等艙",
       "1 位同班機旅客，限長程段出發站"
      ],
      [
       "全日空、紐航、ITA 長程商務艙",
       "限本人，限長程段出發站"
      ],
      [
       "漢莎、瑞航、奧航、布魯塞爾航空長程商務艙 Basic／Flex",
       "限本人，限長程段出發站"
      ]
     ],
     "links": [
      1,
      2,
      3,
      4,
      5
     ]
    },
    {
     "code": "LAX",
     "area": "T7 · 73 與 75A 號登機門之間",
     "name": "United Polaris Lounge 北極星貴賓室",
     "kind": "自營",
     "access": "限合格的聯航 Polaris 票價及下列夥伴長程國際線。",
     "guest": "依票種",
     "note": "星盟金卡、Polaris Base 或 United Club 會籍本身不含本館。長榮、新航商務艙旅客請查所搭航空公司的指定貴賓室。",
     "rules": [
      [
       "聯航 Polaris Standard／Flexible",
       "限本人，可於出發、轉機或抵達時使用"
      ],
      [
       "全日空、漢莎、瑞航長程頭等艙",
       "1 位同班機旅客，限長程段出發站"
      ],
      [
       "全日空、紐航、ITA 長程商務艙",
       "限本人，限長程段出發站"
      ],
      [
       "漢莎、瑞航、奧航、布魯塞爾航空長程商務艙 Basic／Flex",
       "限本人，限長程段出發站"
      ]
     ],
     "links": [
      1,
      2,
      3,
      4
     ]
    },
    {
     "code": "ORD",
     "area": "T1 · C18 附近",
     "name": "United Polaris Lounge 北極星貴賓室",
     "kind": "自營",
     "access": "限合格的聯航 Polaris 票價及下列夥伴長程國際線。",
     "guest": "依票種",
     "note": "星盟金卡、Polaris Base 或 United Club 會籍本身不含本館。長榮、新航商務艙旅客請查所搭航空公司的指定貴賓室。",
     "rules": [
      [
       "聯航 Polaris Standard／Flexible",
       "限本人，可於出發、轉機或抵達時使用"
      ],
      [
       "全日空、漢莎、瑞航長程頭等艙",
       "1 位同班機旅客，限長程段出發站"
      ],
      [
       "全日空、紐航、ITA 長程商務艙",
       "限本人，限長程段出發站"
      ],
      [
       "漢莎、瑞航、奧航、布魯塞爾航空長程商務艙 Basic／Flex",
       "限本人，限長程段出發站"
      ]
     ],
     "links": [
      1,
      2,
      3,
      4,
      6
     ]
    },
    {
     "code": "EWR",
     "area": "C 航廈 · C102 與 C120 之間",
     "name": "United Polaris Lounge 北極星貴賓室",
     "kind": "自營",
     "access": "限合格的聯航 Polaris 票價及下列夥伴長程國際線。",
     "guest": "依票種",
     "note": "星盟金卡、Polaris Base 或 United Club 會籍本身不含本館。長榮、新航商務艙旅客請查所搭航空公司的指定貴賓室。",
     "rules": [
      [
       "聯航 Polaris Standard／Flexible",
       "限本人，可於出發、轉機或抵達時使用"
      ],
      [
       "全日空、漢莎、瑞航長程頭等艙",
       "1 位同班機旅客，限長程段出發站"
      ],
      [
       "全日空、紐航、ITA 長程商務艙",
       "限本人，限長程段出發站"
      ],
      [
       "漢莎、瑞航、奧航、布魯塞爾航空長程商務艙 Basic／Flex",
       "限本人，限長程段出發站"
      ]
     ],
     "links": [
      1,
      2,
      3,
      4
     ]
    },
    {
     "code": "IAH",
     "area": "E 航廈 · E12 與 United Club 之間",
     "name": "United Polaris Lounge 北極星貴賓室",
     "kind": "自營",
     "access": "限合格的聯航 Polaris 票價及下列夥伴長程國際線。",
     "guest": "依票種",
     "note": "星盟金卡、Polaris Base 或 United Club 會籍本身不含本館。長榮、新航商務艙旅客請查所搭航空公司的指定貴賓室。",
     "rules": [
      [
       "聯航 Polaris Standard／Flexible",
       "限本人，可於出發、轉機或抵達時使用"
      ],
      [
       "全日空、漢莎、瑞航長程頭等艙",
       "1 位同班機旅客，限長程段出發站"
      ],
      [
       "全日空、紐航、ITA 長程商務艙",
       "限本人，限長程段出發站"
      ],
      [
       "漢莎、瑞航、奧航、布魯塞爾航空長程商務艙 Basic／Flex",
       "限本人，限長程段出發站"
      ]
     ],
     "links": [
      1,
      2,
      3,
      4
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C18 附近",
     "name": "United Polaris Lounge 北極星貴賓室",
     "kind": "自營",
     "access": "限合格的聯航 Polaris 票價及下列夥伴長程國際線。",
     "guest": "依票種",
     "note": "星盟金卡、Polaris Base 或 United Club 會籍本身不含本館。長榮、新航商務艙旅客請查所搭航空公司的指定貴賓室。",
     "rules": [
      [
       "聯航 Polaris Standard／Flexible",
       "限本人，可於出發、轉機或抵達時使用"
      ],
      [
       "全日空、漢莎、瑞航長程頭等艙",
       "1 位同班機旅客，限長程段出發站"
      ],
      [
       "全日空、紐航、ITA 長程商務艙",
       "限本人，限長程段出發站"
      ],
      [
       "漢莎、瑞航、奧航、布魯塞爾航空長程商務艙 Basic／Flex",
       "限本人，限長程段出發站"
      ]
     ],
     "links": [
      1,
      2,
      3,
      4,
      643
     ]
    },
    {
     "code": "SFO",
     "area": "國際航廈 G 區 · 3 樓 G6 與 G9 之間。另有 T3 的 F 區圓廳及 E4 附近、T2 安檢後",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "note": "以 MileagePlus 金卡以上資格使用美國境內 United Club，須有合格國際行程。",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      7,
      1,
      8
     ]
    },
    {
     "code": "ORD",
     "area": "T1 · B6、B18、C10，T2 · E7、F9",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "note": "以 MileagePlus 金卡以上資格使用美國境內 United Club，須有合格國際行程。",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      9,
      1,
      8
     ]
    },
    {
     "code": "NRT",
     "area": "T1 · 中央大樓 3 樓，31 號登機門右側 · 08:45–20:30",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      10,
      1,
      8,
      49,
      38
     ],
     "note": "館內設有自助酒吧，未滿 20 歲須有成人陪同。"
    },
    {
     "code": "LHR",
     "area": "T2B · 1 樓 B46 對面入口上樓",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      11,
      1,
      8,
      43
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 7 樓 60 號登機門附近",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      12,
      1,
      8
     ]
    },
    {
     "code": "GUM",
     "area": "登機區 · 10 與 11 號登機門之間 · 04:30–16:45",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      13,
      1,
      8
     ]
    },
    {
     "code": "MEX",
     "area": "T1 · 國際出境 H 區 19 號登機門附近夾層",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      14,
      1,
      8
     ]
    },
    {
     "code": "LAX",
     "area": "T7 · 出境管制區",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "note": "以 MileagePlus 金卡以上資格使用美國境內 United Club，須有合格國際行程。",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      15,
      1,
      8
     ]
    },
    {
     "code": "LHR",
     "area": "T2 · 入境及通關後",
     "name": "United Arrivals Lounge",
     "kind": "自營",
     "access": "搭乘合格聯航 Polaris 商務艙抵達倫敦後使用。",
     "guest": "依當站確認",
     "note": "入境後使用，轉機留在管制區內的旅客請查出境區 United Club。",
     "links": [
      16,
      1,
      3
     ]
    },
    {
     "code": "DEN",
     "area": "B 區 · B60 附近",
     "name": "United Club Fly",
     "kind": "自營",
     "access": "持有效 United Club 入場資格，自助掃描登機證後外帶飲品與輕食。",
     "guest": "限本人",
     "note": "每人須有自己的入場資格，常規 United Club 攜伴名額不適用。",
     "links": [
      17,
      18,
      19
     ]
    },
    {
     "code": "IAH",
     "area": "B 航廈南側",
     "name": "United Club Fly",
     "kind": "自營",
     "access": "持有效 United Club 入場資格，自助掃描登機證後外帶飲品與輕食。",
     "guest": "限本人",
     "note": "每人須有自己的入場資格，常規 United Club 攜伴名額不適用。",
     "links": [
      18,
      19
     ]
    },
    {
     "code": "TPE",
     "area": "T2 · 出境區 4 樓",
     "name": "長榮 The Infinity",
     "kind": "夥伴",
     "access": "持當日聯航合格星盟國際線商務艙登機證。",
     "guest": "依艙等限本人",
     "note": "桃園沒有 United Polaris Lounge。持 Base 票價時請先核對聯航核發的邀請。",
     "links": [
      20,
      1,
      21
     ]
    },
    {
     "code": "TPE",
     "area": "T2 · 出境區 4 樓",
     "name": "長榮 The Star",
     "kind": "夥伴",
     "access": "星盟金卡搭乘同日自桃園出發的聯航航班，出示會籍與登機證。",
     "guest": "1 人，同班機",
     "links": [
      22,
      8,
      21
     ]
    },
    {
     "code": "EWR",
     "area": "C 航廈 · C74、C123",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "note": "以 MileagePlus 金卡以上資格使用美國境內 United Club，須有合格國際行程。",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      23,
      1,
      8
     ]
    },
    {
     "code": "IAH",
     "area": "B 航廈北側 · 夾層",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "note": "以 MileagePlus 金卡以上資格使用美國境內 United Club，須有合格國際行程。",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      24,
      1,
      8
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C7 附近",
     "name": "United Club · C7",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "note": "以 MileagePlus 金卡以上資格使用美國境內 United Club，須有合格國際行程。",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      643,
      1,
      8
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C17 附近",
     "name": "United Club · C17",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "note": "以 MileagePlus 金卡以上資格使用美國境內 United Club，須有合格國際行程。",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      643,
      1,
      8
     ]
    },
    {
     "code": "IAD",
     "area": "D 指廊 · D8 附近",
     "name": "United Club · D8",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "note": "以 MileagePlus 金卡以上資格使用美國境內 United Club，須有合格國際行程。",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      643,
      1,
      8
     ]
    },
    {
     "code": "IAD",
     "area": "E 指廊 · AeroTrain 車站旁，E14、E16 對面",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "note": "以 MileagePlus 金卡以上資格使用美國境內 United Club，須有合格國際行程。",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      25,
      1,
      8,
      643
     ]
    },
    {
     "code": "DEN",
     "area": "A25、B32、B44 附近夾層",
     "name": "United Club",
     "kind": "自營",
     "access": "持當日合格登機證，按下列資格入場。",
     "guest": "依資格",
     "note": "以 MileagePlus 金卡以上資格使用美國境內 United Club，須有合格國際行程。",
     "rules": [
      [
       "合格國際商務艙或 Polaris Base",
       "限本人"
      ],
      [
       "星盟金卡",
       "1 位同班機旅客"
      ],
      [
       "Individual 會籍",
       "限本人"
      ],
      [
       "All Access 會籍",
       "2 位成人，或 1 位成人及未滿 18 歲受扶養子女"
      ],
      [
       "有效單次券",
       "每人 1 張，未滿 2 歲幼兒除外，視容量受理"
      ]
     ],
     "links": [
      26,
      1,
      8
     ]
    },
    {
     "code": "TPE",
     "area": "T2 · 出境區 4 樓",
     "name": "長榮 The Club",
     "kind": "夥伴",
     "access": "星盟金卡搭乘同日自桃園出發的聯航航班，出示會籍與登機證。",
     "guest": "1 人，同班機",
     "note": "星盟金卡可使用 The Star 或 The Club，實際接待區依現場安排。",
     "links": [
      27,
      8,
      21
     ]
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ]
  },
  "BR": {
   "guide": 28,
   "stations": [
    {
     "code": "TPE",
     "area": "T2 · 出境區 4 樓",
     "name": "The Garden",
     "kind": "自營",
     "access": "無限萬哩遊鑽石卡會員搭乘長榮、立榮實際營運的國際線航班或星空聯盟國際線航班，可憑會籍入場，不限艙等及票價產品。",
     "guest": "BR 自營國際線 2 人，另可帶未滿 12 歲孩童，接待區依現場安排",
     "note": "受邀者須同班，館別依現場安排。已具入場資格的銀卡、金卡及鑽石卡搭乘長榮航班，可視空位扣 5,000 哩，另邀 1 位同班旅客使用自營館。桃園 04:30 至 09:30 暫停扣哩攜伴，免費名額依原卡級。",
     "links": [
      29,
      614,
      21,
      30,
      34,
      31
     ]
    },
    {
     "code": "TPE",
     "area": "T2 · 出境區 4 樓",
     "name": "The Infinity",
     "kind": "自營",
     "access": "皇璽桂冠艙、桂冠艙、商務艙或符合資格的星盟頭等及商務艙旅客。",
     "guest": "按艙等或另具的卡級確認",
     "note": "受邀者須同班，館別依現場安排。已具入場資格的銀卡、金卡及鑽石卡搭乘長榮航班，可視空位扣 5,000 哩，另邀 1 位同班旅客使用自營館。桃園 04:30 至 09:30 暫停扣哩攜伴，免費名額依原卡級。",
     "links": [
      20,
      21,
      31,
      34,
      30
     ]
    },
    {
     "code": "TPE",
     "area": "T2 · 出境區 4 樓",
     "name": "The Star",
     "kind": "自營",
     "access": "無限萬哩遊金卡或星盟金卡搭乘星盟航班。",
     "guest": "星盟金卡 1 位同班旅客，長榮金卡搭合格 BR 航班另可帶未滿 12 歲孩童",
     "note": "受邀者須同班，館別依現場安排。已具入場資格的銀卡、金卡及鑽石卡搭乘長榮航班，可視空位扣 5,000 哩，另邀 1 位同班旅客使用自營館。桃園 04:30 至 09:30 暫停扣哩攜伴，免費名額依原卡級。",
     "links": [
      22,
      21,
      31,
      34,
      30
     ]
    },
    {
     "code": "TPE",
     "area": "T2 · 出境區 4 樓",
     "name": "The Club",
     "kind": "自營",
     "access": "銀卡預訂且搭乘長榮或立榮航班，或星盟金卡搭乘星盟航班。",
     "guest": "銀卡免費限本人，星盟金卡 1 位同班機旅客",
     "note": "受邀者須同班，館別依現場安排。已具入場資格的銀卡、金卡及鑽石卡搭乘長榮航班，可視空位扣 5,000 哩，另邀 1 位同班旅客使用自營館。桃園 04:30 至 09:30 暫停扣哩攜伴，免費名額依原卡級。",
     "links": [
      32,
      21,
      31,
      34,
      30
     ]
    },
    {
     "code": "KHH",
     "area": "國際航廈 3 樓 · 安檢及證照查驗後右轉",
     "name": "長榮航空貴賓室",
     "kind": "自營",
     "access": "以預訂 BR 班號、搭長榮國際線為例。",
     "guest": "依卡別",
     "note": "同行者須搭同一班機。已具入場資格的銀卡、金卡及鑽石卡搭乘長榮航班，可視空位扣 5,000 哩，另邀 1 位同班旅客使用自營館。",
     "rules": [
      [
       "銀卡",
       "免費限本人"
      ],
      [
       "金卡",
       "1 人及未滿 12 歲孩童"
      ],
      [
       "鑽石卡",
       "2 人及未滿 12 歲孩童"
      ]
     ],
     "links": [
      33,
      34,
      31,
      30,
      463,
      464
     ]
    },
    {
     "code": "BKK",
     "area": "主航廈 · F 區 3 樓",
     "name": "EVA Air Lounge 曼谷貴賓室",
     "kind": "自營",
     "access": "適用長榮商務艙、無限萬哩遊銀卡以上及星盟金卡。",
     "guest": "依卡別",
     "note": "以長榮自營 BR 班號出境為例，受邀者須同班，未滿 12 歲孩童也占名額。已具入場資格的銀卡、金卡及鑽石卡搭乘長榮航班，可視空位扣 5,000 哩，另邀 1 位同班旅客使用自營館。",
     "rules": [
      [
       "長榮商務艙或銀卡",
       "免費限本人"
      ],
      [
       "長榮金卡或星盟金卡",
       "1 人"
      ],
      [
       "長榮鑽石卡",
       "2 人"
      ]
     ],
     "links": [
      35,
      34,
      31,
      30
     ]
    },
    {
     "code": "TSA",
     "area": "第一航廈 · 國際線出境管制區 3 樓",
     "name": "航空公司聯合貴賓室（長榮稱國際線新聯合貴賓室）",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      36,
      30,
      31,
      400
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 6 樓 5 號登機門旁",
     "name": "SilverKris Lounge 銀刃貴賓室",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31,
      12
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 7 樓 60 號登機門旁",
     "name": "United Club",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31,
      12
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 6 樓 23 號登機門旁",
     "name": "Kyra Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "SHA",
     "area": "T1 A 棟 · 出境後從服務台前搭電扶梯上 4 樓 · 06:00 至末班機",
     "name": "V01 東方航空貴賓室",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "SHA",
     "area": "T1 A 棟 · 出境後從服務台前搭電扶梯上 4 樓 · 07:00–20:00",
     "name": "V02 中國國際航空貴賓室",
     "kind": "夥伴",
     "access": "請依長榮報到櫃檯發出的入場邀請或登機證前往指定館。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "PVG",
     "area": "T2 · 77 號登機門前搭電扶梯上樓 · 06:00–24:00，依航班調整",
     "name": "77 東方航空貴賓室",
     "kind": "夥伴",
     "access": "長榮商務艙、無限萬哩遊鑽石卡及金卡會員，或持豪經艙機票的長榮銀卡會員。",
     "guest": "銀卡限本人。金卡可帶 1 人，鑽石卡可帶 2 人，須搭同班機。",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "PVG",
     "area": "T2 · 69、71 號登機門之間搭電扶梯上樓 · 05:00–翌日 01:00",
     "name": "71 中國國際航空星空聯盟貴賓室",
     "kind": "夥伴",
     "access": "限符合資格的長榮商務艙旅客或星空聯盟金卡會員。",
     "guest": "憑星盟金卡可帶 1 位同班機旅客，長榮會員另依當班邀請。",
     "links": [
      37,
      30,
      31
     ],
     "note": "長榮銀卡搭豪經艙的指定館為 77 號東航館。"
    },
    {
     "code": "PEK",
     "area": "T3-E · E19 登機門左側搭電扶梯上樓 · 04:15–翌日 02:00，依航班調整",
     "name": "中國國際航空商務艙貴賓室",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "TFU",
     "area": "T1 · 安檢及證照查驗後下至 3 樓，電梯後方 · 07:00–22:30，依航班調整",
     "name": "國際頭等艙／商務艙貴賓室",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "CAN",
     "area": "T3 · 國際線出境管制區 4 樓 · 06:00 至末班機",
     "name": "L35 Premium Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "HGH",
     "area": "T4 · 安檢後走左側通道上 5 樓 · 夏季 06:30–23:30，冬季 06:30–22:30",
     "name": "V25 Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "HGH",
     "area": "T4 · 安檢後走右側通道上 5 樓 · 週二、四、六 06:30–翌日 00:50，其餘日 06:30–22:25",
     "name": "V23 Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "SZX",
     "area": "T3 · 3 樓安檢後左轉，依航班開放",
     "name": "深圳航空尊鵬閣",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "SZX",
     "area": "T3 · 3 樓安檢後右轉，往 9 號登機門對面，依航班開放",
     "name": "深圳機場國際貴賓室",
     "kind": "合約",
     "access": "請依長榮報到櫃檯發出的入場邀請或登機證前往指定館。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "XMN",
     "area": "T3 · 通關後往 16、17 號登機門方向，上 3 樓 · 07:00–20:00，依航班調整",
     "name": "7 號國際頭等艙休息室",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "MFM",
     "area": "9、9A 號登機門對面上樓",
     "name": "Plaza Premium First",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "MFM",
     "area": "9、9A 號登機門對面上樓右轉",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      37,
      30,
      31
     ]
    },
    {
     "code": "HND",
     "area": "T3 · 110 號登機門對面搭電扶梯上 4 樓 · 05:00 起，依航班調整",
     "name": "ANA Lounge",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "NRT",
     "area": "T1 · 第 5 衛星廳 4 樓，51 號登機門附近",
     "name": "ANA Lounge",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "NRT",
     "area": "T1 · 第 4 衛星廳 4 樓，近 42 號登機門 · 07:30–21:45",
     "name": "Turkish Airlines Lounge",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "NRT",
     "area": "T1 · 中央大樓 3 樓，31 號登機門右側 · 08:45–20:30",
     "name": "United Club",
     "kind": "夥伴",
     "access": "請依長榮報到櫃檯發出的入場邀請或登機證前往指定館。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31,
      49
     ],
     "note": "館內設有自助酒吧，未滿 20 歲須有成人陪同。"
    },
    {
     "code": "FUK",
     "area": "國際線 · 55 號登機門旁免稅店右側搭電梯上 4 樓 · 07:00–21:00，依航班調整",
     "name": "Lounge Fukuoka",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "KIX",
     "area": "T1 · 國際線 3 樓",
     "name": "KIX Lounge Kansai",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "KIX",
     "area": "T1 · 國際線 3 樓",
     "name": "KIX Lounge Premium",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "CTS",
     "area": "國際線 · 出境後由 69 號登機門對面上 4 樓，依航班開放",
     "name": "Royal Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "SDJ",
     "area": "安檢前 · 從 2 樓商店區上 3 樓右轉到底 · 07:00–20:00",
     "name": "Airport Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ],
     "note": "邀請卡或餐券也可抵用餐飲。安檢前限 3 樓餐廳，安檢後限 MMC café。"
    },
    {
     "code": "KMQ",
     "area": "安檢前 · 2 樓 · 07:00–19:30",
     "name": "Sky Lounge 白山",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ],
     "note": "邀請卡也可改在出境安檢前的 2 樓餐廳使用。"
    },
    {
     "code": "HKD",
     "area": "國內線航廈 2 樓 · 08:00–19:30，依航班調整",
     "name": "Business Lounge A Spring",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "OKA",
     "area": "國際線 2 樓通關後左轉，從 42 號登機門對面搭電梯上 4 樓 · 07:00–20:30",
     "name": "Lounge RYURIN",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "AOJ",
     "area": "安檢前 · 航廈 2 樓 · 06:35–20:25",
     "name": "Airport Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ],
     "note": "持邀請卡或替代餐券，也可在安檢前 2 樓 Tully’s Coffee 或對面的 Mori No Restaurant Ryan 使用。"
    },
    {
     "code": "MYJ",
     "area": "安檢前 · 2 樓商店區旁 · 06:30–19:30",
     "name": "Business Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "MYJ",
     "area": "安檢前 · 3 樓觀景台旁 · 08:30–19:30",
     "name": "Sky Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "GMP",
     "area": "國際線 · 3 樓證照查驗後左轉，近 36 號登機門 · 06:30–20:00",
     "name": "Sky Hub Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "長榮公布的指定聯盟館。符合長榮會員、合格國際線頭等艙／商務艙或星盟金卡資格者依實際航班及當班邀請入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      38,
      30,
      31,
      962,
      963
     ],
     "rules": [
      [
       "長榮銀卡",
       "持豪經艙票或已用哩程、電子憑證確認升等，限本人"
      ],
      [
       "長榮金卡",
       "1 人，同班機"
      ],
      [
       "長榮鑽石卡",
       "2 人，同班機"
      ],
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    },
    {
     "code": "PUS",
     "area": "國際線 · 出境查驗後右轉，3 號登機門對面 · 06:30–21:30",
     "name": "Sky Hub Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "PUS",
     "area": "國際線 · 出境查驗後左轉，搭電扶梯或電梯上 3 樓 · 06:00–22:00",
     "name": "Air Busan Lounge 釜山航空貴賓室",
     "kind": "夥伴",
     "access": "請依長榮報到櫃檯發出的入場邀請或登機證前往指定館。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31,
      414
     ]
    },
    {
     "code": "UKB",
     "area": "T2 · 管制區 1 樓 D 出口對面",
     "name": "Lounge Kobe",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      38,
      30,
      31
     ]
    },
    {
     "code": "HAN",
     "area": "出境安檢後右轉，從 22 號登機門對面上 4 樓 · 05:00–24:00",
     "name": "Song Hong Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ],
     "note": "符合資格的旅客可在 Song Hong 與 NASCO 兩館中擇一使用。"
    },
    {
     "code": "HAN",
     "area": "出境安檢後右轉，從 22 號登機門對面上 4 樓 · 05:00–24:00",
     "name": "NASCO Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ],
     "note": "符合資格的旅客可在 Song Hong 與 NASCO 兩館中擇一使用。"
    },
    {
     "code": "SGN",
     "area": "國際線 · 安檢後左轉，9 與 15 號登機門之間 · 24 小時",
     "name": "Rose Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "SGN",
     "area": "國際線 · 通過 2 樓證照查驗及安檢後上 3 樓 · 24 小時",
     "name": "Le Saigonnais Business Lounge",
     "kind": "合約",
     "access": "請依長榮報到櫃檯發出的入場邀請或登機證前往指定館。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "DAD",
     "area": "T2 · 2 樓安檢後右轉約 100 公尺，上夾層",
     "name": "CIP Orchid Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "DAD",
     "area": "T2 · 2 樓安檢後左轉約 100 公尺，上夾層",
     "name": "Vanda Lounge",
     "kind": "合約",
     "access": "請依長榮報到櫃檯發出的入場邀請或登機證前往指定館。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "CNX",
     "area": "國際線 2 樓 · 8 號登機門對面 · 07:00–23:00",
     "name": "Thai Royal Orchid Lounge",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "DPS",
     "area": "出境夾層",
     "name": "Tujuwan Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "DPS",
     "area": "出境夾層",
     "name": "Garuda Executive Lounge",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "CGK",
     "area": "T3 · 2 樓 6 號登機門附近",
     "name": "Saphire-Plaza Premium Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "KUL",
     "area": "衛星航廈 · 搭機場電車抵達後，往 C21–C27 方向上樓 · 24 小時",
     "name": "Global Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ],
     "note": "非航班作業時段使用，館方會依停留時間另行收費。"
    },
    {
     "code": "SIN",
     "area": "T3 · 3 樓 A 區方向",
     "name": "SATS Premier Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "SIN",
     "area": "T3 · 3 樓 A 區方向",
     "name": "SilverKris Lounge 商務艙區",
     "kind": "夥伴",
     "access": "適用合格商務艙。單憑星盟金卡請查 KrisFlyer Gold 館。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "SIN",
     "area": "T3 · 3 樓 A 區方向",
     "name": "KrisFlyer Gold Lounge",
     "kind": "夥伴",
     "access": "長榮列為指定館，供符合條件的星盟金卡旅客使用。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "MNL",
     "area": "T1 · 7 號登機門後",
     "name": "PAGSS Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "MNL",
     "area": "T1 · 9 號登機門前",
     "name": "Marhaba Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "CEB",
     "area": "T2 · 20 號登機門對面下至 1 樓",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31,
      594
     ],
     "temporaryArea": {
      "start": "2026-10-12",
      "end": "2027-02-28",
      "after": "T2 · 原館整修後的開放位置請依機場指標及當班邀請前往",
      "location": "T2 · 整修期間暫移至 14、15 號登機門附近，Asian Kitchen 旁（原館預計整修至 2027 年 2 月）"
     }
    },
    {
     "code": "CRK",
     "area": "國際線 · 9 號登機門旁",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "CRK",
     "area": "國際線 · 9 號登機門對面上 2 樓",
     "name": "Marhaba Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "KTI",
     "area": "出境後左轉，從餐飲區旁上樓，通過空橋 · 06:00–24:00",
     "name": "Plaza Premium First",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      39,
      30,
      31
     ]
    },
    {
     "code": "DEL",
     "area": "T3 · 15 號登機門方向",
     "name": "Encalm Privé",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      40,
      30,
      31
     ]
    },
    {
     "code": "DEL",
     "area": "T3 · 免稅店上方",
     "name": "Air India Maharaja Lounge",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      40,
      30,
      31
     ]
    },
    {
     "code": "BNE",
     "area": "國際線出境後往 81 號登機門方向，左前方搭電扶梯上樓 · 19:30–翌日 01:00",
     "name": "Escape Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      41,
      30,
      31,
      808
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ]
     ],
     "note": "以上適用長榮班號且自營，兒童計入名額。共掛航班另依班號及訂位資格。Escape 館無淋浴設備。"
    },
    {
     "code": "BNE",
     "area": "國際線出境後往 81 號登機門方向，左前方搭電扶梯上樓 · 20:30–23:30",
     "name": "SilverKris Lounge",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      41,
      30,
      31,
      808
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ]
     ],
     "note": "以上適用長榮班號且自營，兒童計入名額。共掛航班另依班號及訂位資格。依長榮指定時段及邀請入場。"
    },
    {
     "code": "YVR",
     "area": "非美國線國際出發 · 4 樓 D67 與 D68 之間",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "YYZ",
     "area": "T1 · 國內線環亞貴賓室，D 安檢站後 3 樓",
     "name": "Plaza Premium Lounge · 國內線",
     "kind": "合約",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ],
     "note": "國際線環亞館整修期間，長榮邀請旅客改走 D 安檢站。離館後需下至 2 樓，請預留 10–15 分鐘步行至 E 區登機門。"
    },
    {
     "code": "ORD",
     "area": "T5 · M18 附近，07:00–00:00",
     "name": "LOT Business Lounge",
     "kind": "夥伴",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "DFW",
     "area": "D 航廈 4 樓 · D14–D16 對面，自 D18 安檢後搭電扶梯上樓",
     "name": "Plaza Premium First",
     "kind": "合約",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ],
     "note": "起飛前 3 小時 30 分開放，依邀請函分館，未滿 21 歲須成人陪同。此館提供淋浴。"
    },
    {
     "code": "DFW",
     "area": "D 航廈 4 樓 · D14–D16 對面，自 D18 安檢後搭電扶梯上樓",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ],
     "note": "起飛前 3 小時 30 分開放，依邀請函分館，未滿 21 歲須成人陪同。淋浴限 Plaza Premium First 館。"
    },
    {
     "code": "IAH",
     "area": "D 航廈 · D12 旁，起飛前 4 小時開放",
     "name": "Executive Club",
     "kind": "合約",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31,
      645
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "LAX",
     "area": "Tom Bradley 國際航廈 · 中庭鐘塔旁搭電梯至 6 樓，07:30–00:00",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "1 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "JFK",
     "area": "T1 · 安檢後左側，起飛前 4 小時開放",
     "name": "Lufthansa Lounge",
     "kind": "夥伴",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SFO",
     "area": "國際航廈 A 區 · 3 樓安檢後左側",
     "name": "Air France Lounge",
     "kind": "夥伴",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ],
     "note": "長榮於起飛前 3 小時 30 分起安排入場，請依邀請函指定的館別前往。未滿 21 歲須成人陪同。"
    },
    {
     "code": "SFO",
     "area": "國際航廈 A 區 · 4 樓",
     "name": "Golden Gate Lounge",
     "kind": "合約",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ],
     "note": "長榮於起飛前 3 小時 30 分起安排入場，請依邀請函指定的館別前往。未滿 21 歲須成人陪同。"
    },
    {
     "code": "SFO",
     "area": "國際航廈 A 區 · 4 樓",
     "name": "Air India Maharaja Lounge",
     "kind": "夥伴",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ],
     "note": "長榮於起飛前 3 小時 30 分起安排入場，請依邀請函指定的館別前往。未滿 21 歲須成人陪同。"
    },
    {
     "code": "SFO",
     "area": "國際航廈 A 區 · 3 樓 A5 旁",
     "name": "British Airways Lounge",
     "kind": "夥伴",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ],
     "note": "長榮於起飛前 3 小時 30 分起安排入場，請依邀請函指定的館別前往。未滿 21 歲須成人陪同。"
    },
    {
     "code": "SEA",
     "area": "南衛星廊 · 搭電車往 S 區，由 S9 旁上樓，起飛前 3 小時 30 分開放",
     "name": "The Club at SEA",
     "kind": "合約",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "IAD",
     "area": "搭 AeroTrain 前往 A 區 · A19 旁，起飛前 3 小時 30 分開放",
     "name": "Air France Lounge",
     "kind": "夥伴",
     "access": "搭長榮執飛、長榮或立榮班號，或星空聯盟及優連夥伴銷售的聯營航班，依報到時指定館別入場。攜伴名額含未滿 12 歲兒童。",
     "guest": "依長榮會員等級及班號",
     "links": [
      42,
      30,
      31,
      643
     ],
     "rules": [
      [
       "長榮金卡",
       "1 位同班機旅客"
      ],
      [
       "長榮鑽石卡",
       "2 位同班機旅客"
      ],
      [
       "其他聯營票",
       "金卡限本人，鑽石卡可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "AMS",
     "area": "非申根區，D、E 指廊之間搭電梯至 3 樓",
     "name": "Aspire Lounge 41",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      43,
      30,
      31,
      615
     ],
     "note": "未滿 18 歲須由成人陪同。"
    },
    {
     "code": "MUC",
     "area": "T2 主樓 5 樓 H24 對面，或衛星航廈 5 樓 L11 對面",
     "name": "Lufthansa Business Lounge",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      43,
      30,
      31
     ],
     "note": "未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "LHR",
     "area": "T2 · 5 樓，通過安檢後右轉",
     "name": "Lufthansa Lounge",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      43,
      30,
      31
     ],
     "note": "05:00–22:00。未滿 18 歲須由成人陪同。"
    },
    {
     "code": "LHR",
     "area": "T2B · 1 樓 B46 對面入口上樓",
     "name": "United Club",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      43,
      30,
      31
     ],
     "note": "05:00–22:00。未滿 18 歲須由成人陪同。"
    },
    {
     "code": "LHR",
     "area": "T2B · 1 樓 B36 登機門旁",
     "name": "SilverKris Lounge",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      43,
      30,
      31
     ],
     "note": "05:30–22:00。未滿 18 歲須由成人陪同。"
    },
    {
     "code": "MXP",
     "area": "T1 · 護照查驗後往 B50–B59 方向，上至 2 樓",
     "name": "Montale Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      43,
      30,
      31,
      616
     ],
     "note": "12 歲以下須由成人陪同。"
    },
    {
     "code": "MXP",
     "area": "T1 · 護照查驗後往 B71–B83 方向，上至 2 樓",
     "name": "Pergolesi Classic Lounge",
     "kind": "合約",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      43,
      30,
      31,
      616
     ],
     "note": "12 歲以下須由成人陪同。"
    },
    {
     "code": "CDG",
     "area": "T1 · 非申根區，安檢後往免稅區右轉，沿商店走到底搭電梯上樓",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。18 歲以下須由成人陪同。",
     "guest": "依長榮當站安排",
     "note": "長榮金卡、鑽石卡均限 1 位同班機旅客，孩童占名額。",
     "links": [
      43,
      30,
      31
     ]
    },
    {
     "code": "VIE",
     "area": "T3 · 非申根 G 區 3 樓，奧航服務中心對面",
     "name": "Austrian Lounges Non-Schengen",
     "kind": "夥伴",
     "access": "長榮公布的指定館，請依報到時核發的邀請或登機證指示入場。",
     "guest": "依長榮當站安排",
     "links": [
      43,
      30,
      31,
      337
     ],
     "note": "南航廈施工期間，請從 G 登機區直接進入。05:30–23:00。"
    },
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "羽田機場列為合作航空公司。須持該航空公司核發的 TIAT 貴賓室使用券入場。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    },
    {
     "code": "VIE",
     "name": "Vienna Lounge",
     "area": "T1 · C、D 登機區，安檢後、證照查驗前 2 樓",
     "kind": "夥伴",
     "access": "須依長榮報到時指定的館別入場。",
     "guest": "依長榮當站安排",
     "note": "前往 G 登機區請預留搭接駁車及護照查驗時間。",
     "links": [
      43,
      617,
      30,
      31
     ]
    },
    {
     "code": "VIE",
     "name": "Austrian Lounges Schengen",
     "area": "T3 · 申根 F 區 2 樓，護照查驗前",
     "kind": "夥伴",
     "access": "須依長榮報到時指定的館別入場。",
     "guest": "依長榮當站安排",
     "note": "前往 G 登機區請預留護照查驗時間。",
     "links": [
      43,
      337,
      30,
      31
     ]
    }
   ]
  },
  "CI": {
   "guide": 44,
   "stations": [
    {
     "code": "TPE",
     "area": "第一航廈 · 國際線出境管制區 4 樓",
     "name": "華航貴賓室",
     "kind": "自營",
     "access": "以下為華航、華信自營國際線出境的會員資格。商務艙及聯盟旅客依航班邀請入場。",
     "guest": "依卡別",
     "note": "會員與受邀人皆須搭乘當日華航或華信自營國際線出境。當天到館申請，視容量受理。未滿 2 歲同行嬰兒免扣哩，滿 2 歲比照成人。",
     "rules": [
      [
       "華夏卡 · 5,000 哩換商務區",
       "限本人，當日依容量申請"
      ],
      [
       "金卡",
       "免費限本人"
      ],
      [
       "翡翠卡",
       "1 人"
      ],
      [
       "晶鑽卡",
       "2 人"
      ],
      [
       "金卡、翡翠卡、晶鑽卡另邀親友",
       "商務區每人 5,000 哩"
      ],
      [
       "翡翠卡、晶鑽卡另邀親友",
       "專屬區每人 10,000 哩，限設有該區的館別"
      ]
     ],
     "links": [
      45,
      46,
      47,
      48
     ]
    },
    {
     "code": "TPE",
     "area": "第二航廈 · 3 樓 D4 登機門對面",
     "name": "華航貴賓室",
     "kind": "自營",
     "access": "以下為華航、華信自營國際線出境的會員資格。商務艙及聯盟旅客依航班邀請入場。",
     "guest": "依卡別",
     "note": "會員與受邀人皆須搭乘當日華航或華信自營國際線出境。當天到館申請，視容量受理。未滿 2 歲同行嬰兒免扣哩，滿 2 歲比照成人。",
     "rules": [
      [
       "華夏卡 · 5,000 哩換商務區",
       "限本人，當日依容量申請"
      ],
      [
       "金卡",
       "免費限本人"
      ],
      [
       "翡翠卡",
       "1 人"
      ],
      [
       "晶鑽卡",
       "2 人"
      ],
      [
       "金卡、翡翠卡、晶鑽卡另邀親友",
       "商務區每人 5,000 哩"
      ],
      [
       "翡翠卡、晶鑽卡另邀親友",
       "專屬區每人 10,000 哩，限設有該區的館別"
      ]
     ],
     "links": [
      45,
      46,
      47,
      48
     ]
    },
    {
     "code": "TPE",
     "area": "第二航廈 · 國際線出境管制區 4 樓",
     "name": "中華航空貴賓室（梅苑）",
     "kind": "自營",
     "access": "以下為華航、華信自營國際線出境的會員資格。商務艙及聯盟旅客依航班邀請入場。",
     "guest": "依卡別",
     "note": "會員與受邀人皆須搭乘當日華航或華信自營國際線出境。當天到館申請，視容量受理。未滿 2 歲同行嬰兒免扣哩，滿 2 歲比照成人。",
     "rules": [
      [
       "華夏卡 · 5,000 哩換商務區",
       "限本人，當日依容量申請"
      ],
      [
       "金卡",
       "免費限本人"
      ],
      [
       "翡翠卡",
       "1 人"
      ],
      [
       "晶鑽卡",
       "2 人"
      ],
      [
       "金卡、翡翠卡、晶鑽卡另邀親友",
       "商務區每人 5,000 哩"
      ],
      [
       "翡翠卡、晶鑽卡另邀親友",
       "專屬區每人 10,000 哩，限設有該區的館別"
      ]
     ],
     "links": [
      48,
      46,
      47,
      460,
      461
     ]
    },
    {
     "code": "KHH",
     "area": "國際航廈 3 樓 · 出境安檢後左側",
     "name": "華航貴賓室",
     "kind": "自營",
     "access": "以下為華航、華信自營國際線出境的會員資格。商務艙及聯盟旅客依航班邀請入場。",
     "guest": "依卡別",
     "note": "會員與受邀人皆須搭乘當日華航或華信自營國際線出境。當天到館申請，視容量受理。未滿 2 歲同行嬰兒免扣哩，滿 2 歲比照成人。",
     "rules": [
      [
       "華夏卡 · 5,000 哩換商務區",
       "限本人，當日依容量申請"
      ],
      [
       "金卡",
       "免費限本人"
      ],
      [
       "翡翠卡",
       "1 人"
      ],
      [
       "晶鑽卡",
       "2 人"
      ],
      [
       "金卡、翡翠卡、晶鑽卡另邀親友",
       "商務區每人 5,000 哩"
      ],
      [
       "翡翠卡、晶鑽卡另邀親友",
       "專屬區每人 10,000 哩，限設有該區的館別"
      ]
     ],
     "links": [
      46,
      47,
      463,
      262
     ]
    },
    {
     "code": "NRT",
     "area": "T2 本館 · 出境後 2 樓，近 71 號登機門 · 07:35–19:50，依航班調整",
     "name": "Dynasty Lounge 華航貴賓室",
     "kind": "自營",
     "access": "以下為華航、華信自營國際線出境的會員資格。商務艙及聯盟旅客依航班邀請入場。",
     "guest": "依卡別",
     "note": "會員與受邀人皆須搭乘當日華航或華信自營國際線出境。當天到館申請，視容量受理。未滿 2 歲同行嬰兒免扣哩，滿 2 歲比照成人。",
     "rules": [
      [
       "華夏卡 · 5,000 哩換商務區",
       "限本人，當日依容量申請"
      ],
      [
       "金卡",
       "免費限本人"
      ],
      [
       "翡翠卡",
       "1 人"
      ],
      [
       "晶鑽卡",
       "2 人"
      ],
      [
       "金卡、翡翠卡、晶鑽卡另邀親友",
       "商務區每人 5,000 哩"
      ],
      [
       "翡翠卡、晶鑽卡另邀親友",
       "專屬區每人 10,000 哩，限設有該區的館別"
      ]
     ],
     "links": [
      49,
      46,
      47,
      860
     ]
    },
    {
     "code": "BKK",
     "area": "國際線 D 指廊西側 3 樓，近 D8 · 08:00–18:30 · CI834、CI832、CI836、CI840",
     "name": "Dynasty Lounge 華航貴賓室",
     "kind": "自營",
     "access": "適用 CI834、CI832、CI836、CI840 的合格旅客。CI838 請依邀請前往 F 指廊法航館。",
     "guest": "依卡別",
     "note": "會員與受邀人皆須搭乘當日華航或華信自營國際線出境。當天到館申請，視容量受理。未滿 2 歲同行嬰兒免扣哩，滿 2 歲比照成人。",
     "rules": [
      [
       "華夏卡 · 5,000 哩換商務區",
       "限本人，當日依容量申請"
      ],
      [
       "金卡",
       "免費限本人"
      ],
      [
       "翡翠卡",
       "1 人"
      ],
      [
       "晶鑽卡",
       "2 人"
      ],
      [
       "金卡、翡翠卡、晶鑽卡另邀親友",
       "商務區每人 5,000 哩"
      ],
      [
       "翡翠卡、晶鑽卡另邀親友",
       "專屬區每人 10,000 哩，限設有該區的館別"
      ]
     ],
     "links": [
      50,
      46,
      47,
      860
     ]
    },
    {
     "code": "BKK",
     "area": "國際線 F 指廊 3 樓 · CI838",
     "name": "Air France Lounge 法航貴賓室",
     "kind": "合約",
     "access": "適用 CI838 時段，須持華航指定入場邀請。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ],
     "note": "本館不受理華航哩程折抵。華航列示服務時段為 06:30–翌日 02:35。"
    },
    {
     "code": "SFO",
     "area": "國際航廈 A 區 · 4 樓 A1 附近，08:30–23:40",
     "name": "China Airlines Lounge 華航貴賓室",
     "kind": "自營",
     "access": "以下為華航、華信自營國際線出境的會員資格。商務艙及聯盟旅客依航班邀請入場。",
     "guest": "依卡別",
     "note": "會員與受邀人皆須搭乘當日華航或華信自營國際線出境。當天到館申請，視容量受理。未滿 2 歲同行嬰兒免扣哩，滿 2 歲比照成人。",
     "rules": [
      [
       "華夏卡 · 5,000 哩換商務區",
       "限本人，當日依容量申請"
      ],
      [
       "金卡",
       "免費限本人"
      ],
      [
       "翡翠卡",
       "1 人"
      ],
      [
       "晶鑽卡",
       "2 人"
      ],
      [
       "金卡、翡翠卡、晶鑽卡另邀親友",
       "商務區每人 5,000 哩"
      ],
      [
       "翡翠卡、晶鑽卡另邀親友",
       "專屬區每人 10,000 哩，限設有該區的館別"
      ]
     ],
     "links": [
      51,
      46,
      47,
      648
     ]
    },
    {
     "code": "HND",
     "area": "T3 · 國際線出境區 4 樓 · CI221、CI223",
     "name": "TIAT Lounge",
     "kind": "合約",
     "access": "搭 CI221 或 CI223，請依華航報到櫃檯發出的入場邀請前往。",
     "guest": "依華航非自營館規則",
     "links": [
      52,
      46,
      512,
      860
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "HND",
     "area": "T3 · 出境區 4 樓 · CI221、CI223",
     "name": "JAL Sakura Lounge 櫻花貴賓室",
     "kind": "合約",
     "access": "搭 CI221 或 CI223 且獲華航指定使用本館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46,
      122
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ],
     "note": "華航列示服務時段為 06:00–翌日 01:55。"
    },
    {
     "code": "HND",
     "area": "T3 · 出境區 5 樓 · 限 CI221",
     "name": "Delta Sky Club",
     "kind": "合約",
     "access": "華航僅列 CI221 時段，須持當班入場邀請。CI223 請依邀請前往日航櫻花館或 TIAT Lounge。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ],
     "note": "華航旅客適用時段為 09:30–16:30。"
    },
    {
     "code": "FUK",
     "kind": "合約",
     "name": "Lounge Fukuoka",
     "area": "國際航廈 · 出境後從中央免稅店右側入口上 4 樓",
     "access": "華航自營國際線商務艙及合格會員，請依當日邀請入場。",
     "guest": "依航空公司當日邀請",
     "rules": [
      [
       "金卡",
       "限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "非自營館可邀 1 位親友"
      ]
     ],
     "links": [
      53,
      54,
      860
     ]
    },
    {
     "code": "SYD",
     "name": "SkyTeam Lounge",
     "area": "T1 出境後 B 區東側，24 號登機門旁、25 與 26 號門對面",
     "kind": "聯盟",
     "access": "華航自營國際線合格商務艙、受邀會員及天合聯盟 Elite Plus 旅客。依當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "rules": [
      [
       "金卡",
       "限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "非自營館可邀 1 位親友"
      ]
     ],
     "links": [
      55,
      54,
      128
     ],
     "note": "週一、三、六 05:30–13:30，其餘日 05:30–12:30。晚間週四、日 18:00–22:00，其餘日 17:30–22:00。"
    },
    {
     "code": "AMS",
     "name": "KLM Crown Lounge 52",
     "area": "非申根區 · E、F 兩區之間",
     "kind": "夥伴",
     "access": "華航自營國際線合格商務艙、受邀會員及天合聯盟 Elite Plus 旅客。依當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "rules": [
      [
       "金卡",
       "限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "非自營館可邀 1 位親友"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 位同班旅客"
      ]
     ],
     "links": [
      56,
      54,
      57
     ]
    },
    {
     "code": "LHR",
     "name": "Cathay Pacific Business Class Lounge 國泰商務艙貴賓室",
     "area": "T3 · Lounge C，11 號登機門附近",
     "kind": "夥伴",
     "access": "華航自營國際線合格商務艙、受邀會員及天合聯盟 Elite Plus 旅客。依當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "note": "天合聯盟名錄將華航列為本館適用航空。此安排僅適用本航站指定航班。",
     "rules": [
      [
       "金卡",
       "限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "非自營館可邀 1 位親友"
      ]
     ],
     "links": [
      58,
      54
     ]
    },
    {
     "code": "SIN",
     "name": "Marhaba Lounge",
     "area": "T3 · 南側過境大廳 3 樓，依航班開放",
     "kind": "合約",
     "access": "華航自營國際線合格商務艙、受邀會員及天合聯盟 Elite Plus 旅客。依當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "rules": [
      [
       "金卡",
       "限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "非自營館可邀 1 位親友"
      ]
     ],
     "links": [
      59,
      54,
      860
     ]
    },
    {
     "code": "SFO",
     "name": "Delta Sky Club",
     "area": "T1 · C3 附近",
     "kind": "夥伴",
     "access": "華航自營國際線合格商務艙、受邀會員及天合聯盟 Elite Plus 旅客。依當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "note": "華航另有國際航廈 A 區自營館。使用本館請先確認當日可進入的航廈及當班邀請。",
     "rules": [
      [
       "金卡",
       "限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "非自營館可邀 1 位親友"
      ]
     ],
     "links": [
      60,
      54
     ]
    },
    {
     "code": "YVR",
     "name": "SkyTeam Lounge",
     "area": "國際線出境區 · D53",
     "kind": "聯盟",
     "access": "華航自營國際線合格商務艙、受邀會員及天合聯盟 Elite Plus 旅客。依當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "rules": [
      [
       "金卡",
       "限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "非自營館可邀 1 位親友"
      ]
     ],
     "links": [
      61,
      54
     ]
    },
    {
     "code": "NGO",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "area": "T1 · 國際線出境區 2 樓，近 18 號登機門，出境查驗後右轉搭專用電梯",
     "access": "中部國際機場列為合作航空公司。僅限航空公司指定旅客，報到時請確認當班入場邀請。",
     "guest": "以當班邀請為準。自行購買入場券或使用信用卡的規定另計。",
     "links": [
      513,
      514,
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "NGO",
     "area": "T1 · 國際線出境區 2 樓，近 19 號登機門",
     "name": "KAL Lounge",
     "kind": "合約",
     "access": "華航列為適用天合聯盟 Elite Plus 的指定館，須持符合規定的當日國際線登機證。",
     "guest": "Elite Plus 可帶 1 位同班機旅客。",
     "links": [
      860,
      46,
      284
     ],
     "note": "華航列示入場時段為 07:10–13:40、17:45–19:40。"
    },
    {
     "code": "NGO",
     "area": "T1 · 國際線出境區 2 樓，證照查驗後左轉，近 19 號登機門",
     "name": "The Coral Finest Business Class Lounge · Uguisu 鶯",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46,
      861
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ],
     "note": "華航列示 07:00–21:00。週一、三、五、日最晚 20:30 入場，週二、四、六最晚 20:15 入場。"
    },
    {
     "code": "KIX",
     "area": "T1 本館 · 通關後 3 樓 · 06:30–翌日 00:30",
     "name": "KIX Lounge Kansai",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "KIX",
     "area": "T1 本館 · 通關後 3 樓 · 06:30–翌日 00:30",
     "name": "KIX Lounge Premium",
     "kind": "合約",
     "access": "華航僅指定晶鑽卡（Paragon）會員使用本館。商務艙機票本身不含 Premium 館。",
     "guest": "晶鑽卡在非自營館可邀 1 人，同行者可用館別依華航邀請。",
     "links": [
      860,
      46
     ]
    },
    {
     "code": "CTS",
     "area": "國際航廈 · 出境管制區 4 樓，依航班開放",
     "name": "Royal Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "TOY",
     "area": "證照查驗前 · 08:45–17:55",
     "name": "富山機場貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "TAK",
     "area": "航廈 2 樓 · 06:30–19:00",
     "name": "高松機場貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "OKA",
     "area": "國際線出境 · 通過 2 樓證照查驗後搭專用電梯上 4 樓",
     "name": "Lounge RYURIN 琉輪",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ],
     "note": "預定起飛前 2 小時開放。華航列示時段為 08:45–20:35，依航班調整。"
    },
    {
     "code": "ICN",
     "area": "T2 · 253 號登機門附近 4 樓 · 華航時段 06:00–24:00",
     "name": "Korean Air Prestige Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ],
     "note": "同航廈另有其他大韓航空貴賓室，請依當班邀請前往指定入口。"
    },
    {
     "code": "GMP",
     "area": "國際航廈 · 近 34 號登機門，4 樓 · 06:10–19:30",
     "name": "KAL Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "PUS",
     "area": "金海機場國際線出境大廳 3 樓 · 05:30–20:30，依航班調整",
     "name": "Korean Air Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "PEK",
     "area": "T3 · 國際及港澳台出境區，近 E19 登機門 · 24 小時",
     "name": "中國國際航空貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "PEK",
     "area": "T3 · 國際及港澳台出境區，近 E20 登機門 · 24 小時",
     "name": "中國國際航空頭等艙貴賓室",
     "kind": "合約",
     "access": "限華航指定使用頭等艙館的旅客，請核對邀請上的館名。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "PVG",
     "area": "T1 · 安檢後右轉上樓，依航班開放",
     "name": "東方航空 36 號貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "SHA",
     "area": "T1 A 棟 · 國際線出境區 4 樓 · 06:00–19:00",
     "name": "V03 貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "SHA",
     "area": "T1 A 棟 · 國際線出境區 4 樓 · 06:00–20:00",
     "name": "V01 東方航空貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "CAN",
     "area": "T2 · 邊檢後直行約 50 公尺左轉 · 04:30–翌日 00:30，依航班調整",
     "name": "中國南方航空貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "CAN",
     "area": "T2 · 邊檢後直行約 50 公尺右轉，搭電扶梯上樓 · 06:00–翌日 01:00",
     "name": "國際頭等艙貴賓室",
     "kind": "合約",
     "access": "僅限華航指定使用本館的旅客，請確認邀請上的館名。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "SZX",
     "area": "T3 · 安檢後左轉，1 號安檢口對面，依航班開放",
     "name": "深圳航空尊鵬閣國際廳",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "SZX",
     "area": "T3 · 國際及港澳台出境大廳，依航班開放",
     "name": "深圳機場國際貴賓室 ①",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "SZX",
     "area": "T3 · 國際及港澳台出境大廳",
     "name": "深圳機場國際貴賓室 ②",
     "kind": "合約",
     "access": "視 ① 館使用情況加開，請依當班華航邀請入場。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "SZX",
     "area": "T3 · 出境管制區西翼，314 號登機門旁 · 14:00–翌日 02:00",
     "name": "深圳機場國際貴賓室 ③",
     "kind": "合約",
     "access": "CI586 暫不使用本館。其餘航班依華航當日邀請。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "XMN",
     "area": "高崎機場出境大廳 · 近 17 號登機門 · 06:00–20:00",
     "name": "廈門機場貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "FOC",
     "area": "T2 · 國際線安檢後右轉約 200 公尺，依航班開放",
     "name": "福州長樂機場頭等艙候機室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "CKG",
     "area": "江北機場安檢後 · H05 登機門對面，依航班開放",
     "name": "重慶機場貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "WUH",
     "area": "T3 · 334 號登機門對面，起飛前 2 小時開放",
     "name": "1 號頭等艙及商務艙貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ],
     "note": "共掛他航執飛時，請依實際承運航空公司的邀請。"
    },
    {
     "code": "WUH",
     "area": "T3 · 329 號登機門對面，起飛前 2 小時開放",
     "name": "3 號頭等艙及商務艙貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ],
     "note": "共掛他航執飛時，請依實際承運航空公司的邀請。"
    },
    {
     "code": "CNX",
     "area": "國際線 2 樓 · 通過出境查驗後走廊盡頭 · 08:00–23:00，依航班調整",
     "name": "The Coral Executive Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "CNX",
     "area": "國際線 2 樓 · 8 號登機門對面 · 07:30–翌日 00:30，依航班調整",
     "name": "THAI Royal Orchid Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "KUL",
     "area": "T1 · 衛星大樓西區 2 樓夾層 · 24 小時",
     "name": "Malaysia Airlines Golden Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "PEN",
     "area": "出境夾層 · 近 A3 登機門 · 06:00–22:00",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "MNL",
     "area": "T1 · 近 7 號登機門 · 05:00–24:00，依航班調整",
     "name": "PAGSS Top Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "CEB",
     "area": "T2 · 20 號登機門對面下至 1 樓",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46,
      594
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ],
     "temporaryArea": {
      "start": "2026-10-12",
      "end": "2027-02-28",
      "after": "T2 · 原館整修後的開放位置請依機場指標及當班邀請前往",
      "location": "T2 · 整修期間暫移至 14、15 號登機門附近，Asian Kitchen 旁（原館預計整修至 2027 年 2 月）"
     }
    },
    {
     "code": "SGN",
     "area": "國際線出境 3 樓 · 近 18 號登機門 · 24 小時",
     "name": "Lotus Lounge 1",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "SGN",
     "area": "國際線出境 2 樓 · 18 號登機門旁 · 24 小時",
     "name": "Lotus Lounge 2",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "HAN",
     "area": "T2 · 國際線出境 4 樓，近 21 號登機門 · 06:00–翌日 02:00",
     "name": "SH Premium Lounge · 21 號登機門",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46,
      862
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "HAN",
     "area": "T2 · 國際線出境 4 樓，近 37 號登機門 · 06:00–翌日 02:00",
     "name": "SH Premium Lounge · 37 號登機門",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46,
      863
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "HAN",
     "area": "國際線管制區 · 從 36、37 號登機門之間上樓 · 24 小時",
     "name": "Airport Business Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "HAN",
     "area": "國際線管制區 · 從 21、22 號登機門之間上樓 · 24 小時",
     "name": "Lotus Business Class Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "DAD",
     "area": "T2 · 近 6 號登機門，機場首班機起飛前 3 小時至末班機",
     "name": "CIP Orchid Lounge 1",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "DAD",
     "area": "T2 · 夾層，近 5 號登機門，機場首班機起飛前 3 小時至末班機",
     "name": "Vanda Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "DPS",
     "area": "國際線出境 4 樓，依航班開放",
     "name": "Garuda Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "DPS",
     "area": "國際線出境 4 樓，依航班開放",
     "name": "Tujuwan Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "CGK",
     "area": "T3 · 國際線 2 樓，近 6、7 號登機門 · 03:00–24:00",
     "name": "Saphire–Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "CGK",
     "area": "T3 · 國際線出境區 · 04:00–24:00",
     "name": "Garuda Lounge SkyTeam",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "KTI",
     "area": "J1 · 出境區 3 樓夾層 · 06:00–翌日 01:00",
     "name": "Plaza Premium First 環亞優逸庭",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    },
    {
     "code": "RGN",
     "area": "T1 · 出境大廳 2 樓，依航班開放",
     "name": "Mingalar Sky Lounge",
     "kind": "合約",
     "access": "搭華航或華信自營國際線出境，依艙等、會籍及當班邀請使用指定館。",
     "guest": "依華航非自營館規定",
     "links": [
      860,
      46
     ],
     "rules": [
      [
       "華夏金卡",
       "依當班邀請，限本人"
      ],
      [
       "翡翠卡、晶鑽卡",
       "獲邀使用非自營館時，可帶 1 位親友"
      ]
     ]
    }
   ]
  },
  "AE": {
   "guide": 44,
   "stations": [
    {
     "code": "TPE",
     "area": "第一航廈 · 國際線出境管制區 4 樓",
     "name": "華航貴賓室",
     "kind": "夥伴",
     "access": "限華信自營國際線出境，依報到時指定的華航自營館。",
     "guest": "依卡別",
     "note": "國內線不沿用此表。",
     "rules": [
      [
       "華夏卡 · 5,000 哩換商務區",
       "限本人，當日依容量申請"
      ],
      [
       "金卡",
       "限本人"
      ],
      [
       "翡翠卡",
       "1 人"
      ],
      [
       "晶鑽卡",
       "2 人"
      ]
     ],
     "links": [
      45,
      46,
      47,
      48
     ]
    },
    {
     "code": "TPE",
     "area": "第二航廈 · 3 樓 D4 登機門對面",
     "name": "華航貴賓室",
     "kind": "夥伴",
     "access": "限華信自營國際線出境，依報到時指定的華航自營館。",
     "guest": "依卡別",
     "note": "國內線不沿用此表。",
     "rules": [
      [
       "華夏卡 · 5,000 哩換商務區",
       "限本人，當日依容量申請"
      ],
      [
       "金卡",
       "限本人"
      ],
      [
       "翡翠卡",
       "1 人"
      ],
      [
       "晶鑽卡",
       "2 人"
      ]
     ],
     "links": [
      45,
      46,
      47,
      48
     ]
    },
    {
     "code": "KHH",
     "area": "國際航廈 3 樓 · 出境安檢後左側",
     "name": "華航貴賓室",
     "kind": "夥伴",
     "access": "限華信自營國際線出境，依報到時指定的華航自營館。",
     "guest": "依卡別",
     "note": "國內線不沿用此表。",
     "rules": [
      [
       "華夏卡 · 5,000 哩換商務區",
       "限本人，當日依容量申請"
      ],
      [
       "金卡",
       "限本人"
      ],
      [
       "翡翠卡",
       "1 人"
      ],
      [
       "晶鑽卡",
       "2 人"
      ]
     ],
     "links": [
      46,
      47,
      463,
      262
     ]
    }
   ]
  },
  "B7": {
   "guide": 34,
   "stations": [
    {
     "code": "TPE",
     "area": "T2 · 出境區 4 樓",
     "name": "長榮 The Club",
     "kind": "夥伴",
     "access": "無限萬哩遊銀卡本人，須預訂並搭乘長榮或立榮國際線。",
     "guest": "限本人",
     "links": [
      62,
      34
     ]
    },
    {
     "code": "KHH",
     "area": "國際航廈 3 樓 · 安檢及證照查驗後右轉",
     "name": "長榮航空貴賓室",
     "kind": "夥伴",
     "access": "持銀卡以上搭乘合格的立榮國際線。",
     "guest": "依卡別",
     "note": "僅列 BR／B7 自營及自售的國際線，同行者需同班。",
     "rules": [
      [
       "銀卡",
       "限本人"
      ],
      [
       "金卡",
       "1 人及未滿 12 歲孩童"
      ],
      [
       "鑽石卡",
       "2 人及未滿 12 歲孩童"
      ]
     ],
     "links": [
      34,
      31,
      30,
      33,
      463,
      464
     ]
    }
   ]
  },
  "JX": {
   "guide": 63,
   "stations": [
    {
     "code": "TPE",
     "area": "T1 · 管制區 4 樓",
     "name": "GALACTIC Lounge",
     "kind": "自營",
     "access": "星宇實際營運的桃園出境航班，兩館擇一。適用當日及次日凌晨 1 時前起飛的航班。",
     "guest": "依卡別",
     "note": "美航銷售的 AA／JX 聯營商務艙暫不含本項禮遇。同行須搭同一航班。",
     "rules": [
      [
       "頭等艙、商務艙",
       "攜伴另看會籍"
      ],
      [
       "EXPLORER",
       "1 人及未滿 13 歲孩童"
      ],
      [
       "INSIGHTER",
       "2 人及未滿 13 歲孩童"
      ]
     ],
     "links": [
      64,
      65
     ]
    },
    {
     "code": "TPE",
     "area": "T2 · D6 登機門旁",
     "name": "GALACTIC Lounge",
     "kind": "自營",
     "access": "星宇實際營運的桃園出境航班，兩館擇一。適用當日及次日凌晨 1 時前起飛的航班。",
     "guest": "依卡別",
     "note": "美航銷售的 AA／JX 聯營商務艙暫不含本項禮遇。同行須搭同一航班。星宇公告 2026 年 9 月 2 日起分區整修，施工期間照常營業，部分取餐區及座位依現場開放。",
     "rules": [
      [
       "頭等艙、商務艙",
       "攜伴另看會籍"
      ],
      [
       "EXPLORER",
       "1 人及未滿 13 歲孩童"
      ],
      [
       "INSIGHTER",
       "2 人及未滿 13 歲孩童"
      ]
     ],
     "links": [
      66,
      65
     ]
    },
    {
     "code": "RMQ",
     "area": "4、5 號登機門附近",
     "name": "GALACTIC Lounge",
     "kind": "自營",
     "access": "星宇自營航班商務艙旅客可入場；2027 年 1 月 1 日起，符合資格的 COSMILE EXPLORER、INSIGHTER 亦可使用。",
     "guest": "商務艙依當站；會員自 2027/1/1 起依卡級，同班機。",
     "note": "2025/1/25 至 2026/12/31，單憑 COSMILE 會籍不開放台中館，EXPLORER、INSIGHTER 依機場公告使用餐飲抵用券。自 2027/1/1 起依 COSMILE 7.0.0 新制開放會員；舊站頁若仍載原規則，請以新版生效日期及現場安排為準。",
     "links": [
      67,
      65,
      465,
      975,
      976
     ],
     "rules": [
      [
       "商務艙",
       "依當站確認"
      ],
      [
       "EXPLORER（2027/1/1 起）",
       "1 人及未滿 13 歲孩童"
      ],
      [
       "INSIGHTER（2027/1/1 起）",
       "2 人及未滿 13 歲孩童"
      ]
     ]
    },
    {
     "code": "KHH",
     "area": "國際航廈 · 出境證照查驗後右轉（東側） · 配合出境航班營運時間",
     "name": "GALACTIC Lounge",
     "kind": "自營",
     "access": "2027 年 1 月 1 日高雄開航起，商務艙旅客及符合資格的 COSMILE EXPLORER、INSIGHTER（星宇實際營運航班）。",
     "guest": "會員同行者須為同班機。商務艙同行者視空間可自費，費用依現場。",
     "note": "預定 2027/1/1 開航，實際營運以開站情況為準。會員同行者須搭同班機；INSIGHTER／EXPLORER 遇館內空間不足時，星宇依現場安排其他方案。",
     "rules": [
      [
       "商務艙",
       "同行者視空間可自費"
      ],
      [
       "EXPLORER（2027/1/1 起）",
       "1 人及未滿 13 歲孩童"
      ],
      [
       "INSIGHTER（2027/1/1 起）",
       "2 人及未滿 13 歲孩童"
      ]
     ],
     "links": [
      974,
      975,
      976,
      977
     ]
    },
    {
     "code": "NRT",
     "area": "T2 本館 · 南側出境查驗後，從 3 樓搭電扶梯上 4 樓",
     "name": "JAL First Class Lounge",
     "kind": "夥伴",
     "access": "星宇自營航班的頭等艙旅客。",
     "guest": "依頭等艙邀請確認",
     "note": "頭等館按艙等邀請，會員攜伴請另核對館別。",
     "links": [
      68,
      65
     ]
    },
    {
     "code": "NRT",
     "area": "T2 本館 · 南側出境查驗後正前方 3 樓 · 07:00–22:00",
     "name": "JAL Sakura Lounge",
     "kind": "夥伴",
     "access": "星宇自營航班的商務艙旅客。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      68,
      65
     ]
    },
    {
     "code": "KIX",
     "area": "主樓 3 樓",
     "name": "KIX Lounge Premium",
     "kind": "合約",
     "access": "星宇自營航班的頭等艙旅客。",
     "guest": "依頭等艙邀請確認",
     "note": "頭等館按艙等邀請，會員攜伴請另核對館別。",
     "links": [
      69,
      65
     ]
    },
    {
     "code": "KIX",
     "area": "主樓 3 樓",
     "name": "KIX Lounge Kansai",
     "kind": "合約",
     "access": "星宇自營航班的商務艙旅客。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      69,
      65
     ]
    },
    {
     "code": "FUK",
     "area": "國際線出境查驗後上 4 樓 · 出境查驗開始至當日最後登機時間",
     "name": "Lounge Fukuoka",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      70,
      65
     ]
    },
    {
     "code": "CTS",
     "area": "國際線管制區 4 樓",
     "name": "Royal Lounge",
     "kind": "合約",
     "access": "星宇自營航班的頭等艙、商務艙旅客。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      71,
      65
     ]
    },
    {
     "code": "OKA",
     "area": "出境後 4 樓餐飲區，DFS 旁",
     "name": "Lounge RYURIN",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      72,
      65
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 北面離境後右轉，7 樓 5 號登機門附近",
     "name": "The Qantas Hong Kong Lounge",
     "kind": "夥伴",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      73,
      65,
      182,
      12
     ]
    },
    {
     "code": "MFM",
     "area": "夾層 · 10、10A 號登機門對面",
     "name": "Plaza Premium First",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      74,
      65
     ]
    },
    {
     "code": "BKK",
     "area": "國際線 3 樓 C、D 區 · 24 小時",
     "name": "The Coral Finest Business Class Lounge",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      75,
      65
     ]
    },
    {
     "code": "BKK",
     "area": "國際線 3 樓 F 區 · 07:00–翌日 01:00",
     "name": "Air France–KLM SkyLounge",
     "kind": "夥伴",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      75,
      65
     ]
    },
    {
     "code": "BKK",
     "area": "主航廈 · 國際線 3 樓 C、D、F、G 區 · 24 小時",
     "name": "Miracle Lounge",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      75,
      65
     ]
    },
    {
     "code": "BKK",
     "area": "SAT-1 衛星航廈 · 國際線出境 4 樓 · 24 小時",
     "name": "Miracle Lounge · SAT-1",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      877,
      65
     ],
     "note": "請依當班登機航廈及星宇邀請使用。"
    },
    {
     "code": "CNX",
     "area": "國際線出境後右轉，8 號登機門對面 · 07:00–23:00",
     "name": "Thai Royal Orchid Lounge",
     "kind": "夥伴",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      76,
      65
     ]
    },
    {
     "code": "CNX",
     "area": "國際線出境管制區 2 樓 · 08:00–23:00",
     "name": "The Coral Lounge",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      76,
      65
     ]
    },
    {
     "code": "DAD",
     "area": "T2 · 國際線出境查驗後上夾層，首班機起飛前 2 小時至末班機",
     "name": "CIP Orchid Lounge 1",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      77,
      65
     ]
    },
    {
     "code": "DAD",
     "area": "T2 · 國際線出境查驗後上夾層，首班機起飛前 2 小時至末班機",
     "name": "Vanda Lounge",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      77,
      65
     ]
    },
    {
     "code": "HAN",
     "area": "T2 · 國際線出境 4 樓 · 24 小時",
     "name": "Lotus Lounge",
     "kind": "夥伴",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      78,
      65,
      876
     ]
    },
    {
     "code": "HAN",
     "area": "T2 · 國際線出境 4 樓東翼，近 21、22 號登機門 · 06:00–翌日 02:00",
     "name": "SH Premium Lounge Ha Noi 2",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      876,
      65,
      862
     ]
    },
    {
     "code": "HAN",
     "area": "T2 · 國際線出境 4 樓西翼，近 37 號登機門 · 06:00–翌日 02:00",
     "name": "SH Premium Lounge Ha Noi 3",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      876,
      65,
      863
     ]
    },
    {
     "code": "HAN",
     "area": "T2 · 國際線出境 4 樓西翼，近 36、37 號登機門",
     "name": "Lac Viet Premium Lounge",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      876,
      65,
      875
     ],
     "note": "國際航廈首班機起飛前 3 小時開放至末班機。"
    },
    {
     "code": "SGN",
     "area": "國際線 · 從 17、18 號登機門之間的美妝免稅店內搭電梯至 3 樓",
     "name": "Le Saigonnais Business Lounge",
     "kind": "合約",
     "access": "星宇自營航班的頭等艙旅客。",
     "guest": "依頭等艙邀請確認",
     "note": "頭等館按艙等邀請，會員攜伴請另核對館別。",
     "links": [
      79,
      65
     ]
    },
    {
     "code": "SGN",
     "area": "國際線 · 從 17、18 號登機門之間的美妝免稅店內搭電梯至 1 樓",
     "name": "Apricot Business Lounge",
     "kind": "合約",
     "access": "星宇自營航班的商務艙旅客。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      79,
      65
     ]
    },
    {
     "code": "SIN",
     "area": "T2 · 出境轉機區 3 樓",
     "name": "SATS Premier Lounge",
     "kind": "合約",
     "access": "星宇自營航班的頭等艙、商務艙旅客。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      80,
      65
     ]
    },
    {
     "code": "KUL",
     "area": "T1 · 2 樓，近 C21–C27 登機門 · 24 小時",
     "name": "Global Lounge",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      81,
      65
     ],
     "note": "星宇旅客最多使用 3 小時。館內沒有登機廣播，請自行留意登機門及時間。"
    },
    {
     "code": "PEN",
     "area": "國際線出境夾層 · A3 附近",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "note": "限用 3 小時。",
     "links": [
      82,
      65
     ]
    },
    {
     "code": "CRK",
     "area": "國際線管制區 · 9 號登機門旁 · 08:00–翌日 03:00",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      83,
      65
     ]
    },
    {
     "code": "MNL",
     "area": "國際線管制區 · 從 114 號登機門旁搭電梯上 4 樓 · 24 小時",
     "name": "PAGSS Premium Lounge",
     "kind": "合約",
     "access": "星宇指定合作館。請於報到時依艙等或 COSMILE 會籍確認獲邀的館別。",
     "guest": "依卡級及當班邀請確認",
     "links": [
      84,
      65
     ]
    },
    {
     "code": "LAX",
     "area": "Tom Bradley 國際航廈 · 安檢後 5 樓",
     "name": "Qantas First Lounge",
     "kind": "夥伴",
     "access": "星宇自營航班的頭等艙旅客。",
     "guest": "依頭等艙邀請確認",
     "note": "頭等館關閉時改用 Qantas Oneworld Lounge。",
     "links": [
      85,
      65,
      646
     ]
    },
    {
     "code": "LAX",
     "area": "Tom Bradley 國際航廈 · 安檢後 5 樓，06:30 起",
     "name": "Qantas Oneworld Lounge",
     "kind": "夥伴",
     "access": "星宇自營航班的商務艙，以及頭等館關閉時的頭等艙旅客。",
     "guest": "依卡級及當班邀請確認",
     "note": "美國航空銷售、星宇執飛的 AA／JX 聯營商務艙，暫不適用此項權益。未滿 21 歲須成人陪同。",
     "links": [
      85,
      65
     ]
    },
    {
     "code": "SFO",
     "area": "T1 · B6 對面",
     "name": "Alaska Lounge",
     "kind": "夥伴",
     "access": "星宇自營航班的頭等艙、商務艙旅客。",
     "guest": "依卡級及當班邀請確認",
     "note": "美國航空銷售、星宇執飛的 AA／JX 聯營商務艙，暫不適用此項權益。未滿 18 歲須成人陪同。",
     "links": [
      86,
      65,
      189,
      647
     ]
    },
    {
     "code": "SEA",
     "area": "南衛星廊 · S9 上方夾層",
     "name": "The Club at SEA",
     "kind": "合約",
     "access": "星宇自營航班的頭等艙、商務艙旅客。",
     "guest": "依卡級及當班邀請確認",
     "note": "美國航空銷售、星宇執飛的 AA／JX 聯營商務艙，暫不適用此項權益。未滿 18 歲須成人陪同。",
     "links": [
      87,
      65,
      42
     ]
    },
    {
     "code": "ONT",
     "area": "T4 · 410 與 411 號登機門之間",
     "name": "Swissport Aspire Lounge",
     "kind": "合約",
     "access": "星宇自營航班的頭等艙、商務艙旅客。",
     "guest": "依卡級及當班邀請確認",
     "note": "美國航空銷售、星宇執飛的 AA／JX 聯營商務艙，暫不適用此項權益。",
     "links": [
      88,
      65
     ]
    },
    {
     "code": "PHX",
     "area": "T4 · B22 對面",
     "name": "Escape Lounge",
     "kind": "合約",
     "access": "星宇自營航班的頭等艙、商務艙旅客。",
     "guest": "依卡級及當班邀請確認",
     "note": "未滿 18 歲須成人陪同。未滿 21 歲不可坐在吧檯或飲酒。",
     "links": [
      89,
      65
     ]
    },
    {
     "code": "NGO",
     "name": "日本航空 Sakura Lounge 櫻花貴賓室",
     "kind": "夥伴",
     "area": "T1 · 國際線出境查驗後，18 號登機門附近",
     "access": "星宇名古屋站指南列出日航櫻花貴賓室。請依星宇當班邀請入場。",
     "guest": "依星宇核發的入場資格確認。",
     "links": [
      516,
      517,
      513
     ],
     "note": "機場另將星宇列為環亞合作航空。兩館適用條件未分列，請在報到時確認指定館別。"
    },
    {
     "code": "SDJ",
     "area": "安檢前 · 由 2 樓中央電扶梯上 3 樓，右轉到底左側 · 07:00–20:00",
     "name": "Business Lounge East Side",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      865,
      65
     ]
    },
    {
     "code": "HKD",
     "area": "國內線航廈 2 樓 · 08:00–19:30",
     "name": "A Spring",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      866,
      65
     ]
    },
    {
     "code": "KMJ",
     "area": "國內線航廈 2 樓 · 06:30 至末班機",
     "name": "Lounge ASO",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      867,
      65
     ]
    },
    {
     "code": "TAK",
     "area": "安檢前 · 國內線航廈 2 樓東側 · 06:00 至末班機",
     "name": "Lounge Sanuki",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      868,
      65
     ]
    },
    {
     "code": "UKB",
     "area": "T2 · 國際線出境管制區 1 樓，D 出口對面 · 安檢開始至末班機",
     "name": "Lounge Kobe",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      869,
      65
     ]
    },
    {
     "code": "PUS",
     "area": "國際航廈 · 出境查驗後搭電扶梯上 3 樓 · 05:40–22:20，依航班調整",
     "name": "Korean Air Lounge",
     "kind": "合約",
     "access": "星宇自營航班商務艙旅客。持會員身分入場時請核對當班指定館別。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      870,
      65
     ]
    },
    {
     "code": "CEB",
     "area": "T2 · 20 號登機門對面下至 1 樓",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      871,
      65,
      594
     ],
     "temporaryArea": {
      "start": "2026-10-12",
      "end": "2027-02-28",
      "after": "T2 · 原館整修後的開放位置請依機場指標及當班邀請前往",
      "location": "T2 · 整修期間暫移至 14、15 號登機門附近，Asian Kitchen 旁（原館預計整修至 2027 年 2 月）"
     }
    },
    {
     "code": "PQC",
     "area": "國際線出境管制區 · 通過證照查驗後右轉 · 05:30–23:30",
     "name": "The SENS Leisure Lounge",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      872,
      65
     ]
    },
    {
     "code": "DPS",
     "area": "國際線出境區 · 通過證照查驗後步行約 5 分鐘 · 08:00–23:59",
     "name": "Tujuwan Lounge",
     "kind": "合約",
     "access": "星宇自營航班商務艙旅客。持會員身分入場時請核對當班指定館別。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      873,
      65
     ]
    },
    {
     "code": "CGK",
     "area": "T3 國際線出境 2 樓 · 近 6 號登機門 · 10:00–24:00",
     "name": "Saphire–Plaza Premium First",
     "kind": "合約",
     "access": "搭乘星宇自營航班，依艙等或 COSMILE 會籍取得當班入場邀請。",
     "guest": "依卡級與當班指定館別確認。",
     "links": [
      874,
      65
     ],
     "note": "請核對邀請上的 First 館名，附近另有 Plaza Premium Lounge。"
    }
   ]
  },
  "TR": {
   "guide": 90,
   "stations": []
  },
  "5J": {
   "guide": 94,
   "stations": []
  },
  "VJ": {
   "guide": 96,
   "stations": [
    {
     "code": "KHH",
     "area": "國際航廈 3 樓 · 出境安檢後左側",
     "name": "China Airlines Lounge 華航貴賓室",
     "kind": "夥伴",
     "access": "適用越捷 SkyBoss 合格旅客，報到時請確認邀請及開放時間。限航班出發前 3 小時內使用。",
     "guest": "依當站確認",
     "links": [
      96,
      97,
      463,
      262,
      467,
      468,
      486
     ]
    },
    {
     "code": "SIN",
     "area": "出境區夾層",
     "name": "Blossom – SATS Plaza Premium Lounge",
     "kind": "合約",
     "access": "適用越捷 SkyBoss 合格旅客，報到時請確認邀請及開放時間。限航班出發前 3 小時內使用。",
     "guest": "依當站確認",
     "links": [
      96,
      97,
      468
     ]
    },
    {
     "code": "DPS",
     "area": "4 樓",
     "name": "Tujuwan Lounge",
     "kind": "合約",
     "access": "適用越捷 SkyBoss 合格旅客，報到時請確認邀請及開放時間。限航班出發前 3 小時內使用。",
     "guest": "依當站確認",
     "links": [
      96,
      97,
      468
     ]
    },
    {
     "code": "CGK",
     "area": "T3 · 7 號登機門附近",
     "name": "Sapphire Lounge",
     "kind": "合約",
     "access": "適用越捷 SkyBoss 合格旅客，報到時請確認邀請及開放時間。限航班出發前 3 小時內使用。",
     "guest": "依當站確認",
     "links": [
      96,
      97,
      468
     ]
    },
    {
     "code": "FSZ",
     "area": "安檢前 · 2 樓",
     "name": "YOUR Lounge",
     "kind": "合約",
     "access": "適用越捷 SkyBoss 合格旅客，報到時請確認邀請及開放時間。限航班出發前 3 小時內使用。",
     "guest": "依當站確認",
     "links": [
      96,
      97,
      468
     ]
    },
    {
     "code": "SAI",
     "area": "1 號大廳西側 · 3 樓，1、3 號門間",
     "name": "Newrest Lounge",
     "kind": "合約",
     "access": "適用越捷 SkyBoss 合格旅客，報到時請確認邀請及開放時間。限航班出發前 3 小時內使用。",
     "guest": "依當站確認",
     "links": [
      96,
      97,
      468
     ]
    },
    {
     "code": "FUK",
     "kind": "合約",
     "name": "Lounge Fukuoka",
     "area": "國際航廈 · 4 樓",
     "access": "福岡機場列為簽約航空。當班可使用的艙等及會員資格以航空公司核發的邀請為準。限航班出發前 3 小時內使用。",
     "guest": "依航空公司當日邀請",
     "links": [
      53,
      468
     ]
    },
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "越捷指定的 SkyBoss 合作館。報到時請確認當班貴賓室使用券。限航班出發前 3 小時內使用。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512,
      468
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    },
    {
     "code": "NGO",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "area": "T1 · 國際線出境區 2 樓，出境查驗後右轉搭專用電梯",
     "access": "越捷指定的 SkyBoss 合作館，請憑當班入場邀請。限航班出發前 3 小時內使用。",
     "guest": "以當班邀請為準。自行購買入場券或使用信用卡的規定另計。",
     "links": [
      468,
      513,
      514
     ]
    },
    {
     "code": "SGN",
     "name": "Le Saigonnais Lounge",
     "kind": "合約",
     "area": "T1 · 國內線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      586
     ]
    },
    {
     "code": "SGN",
     "name": "Apricot Lounge",
     "kind": "合約",
     "area": "T2 · 國際線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ]
    },
    {
     "code": "HAN",
     "name": "Song Hong Lounge",
     "kind": "合約",
     "area": "T1 · 國內線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ],
     "note": "同站有多間館別，請以當班出發航廈與邀請為準。"
    },
    {
     "code": "HAN",
     "name": "ASG Lounge",
     "kind": "合約",
     "area": "T1 · 國內線 E 廳",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ],
     "note": "同站有多間館別，請以當班出發航廈與邀請為準。"
    },
    {
     "code": "HAN",
     "name": "Song Hong Lounge",
     "kind": "合約",
     "area": "T2 · 國際線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ],
     "note": "同站有多間館別，請以當班出發航廈與邀請為準。"
    },
    {
     "code": "DAD",
     "name": "Business Lounge",
     "kind": "合約",
     "area": "T1 · 國內線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ]
    },
    {
     "code": "DAD",
     "name": "Vanda Lounge",
     "kind": "合約",
     "area": "T2 · 國際線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ]
    },
    {
     "code": "CXR",
     "name": "The Champ Lounge",
     "kind": "合約",
     "area": "T1 · 國內線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ],
     "note": "同站有多間館別，請以當班出發航廈與邀請為準。"
    },
    {
     "code": "CXR",
     "name": "SASCO Lounge",
     "kind": "合約",
     "area": "T2 · 國際線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ],
     "note": "同站有多間館別，請以當班出發航廈與邀請為準。"
    },
    {
     "code": "CXR",
     "name": "Song Hong Lounge",
     "kind": "合約",
     "area": "T2 · 國際線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ],
     "note": "同站有多間館別，請以當班出發航廈與邀請為準。"
    },
    {
     "code": "CXR",
     "name": "Menas Lounge",
     "kind": "合約",
     "area": "T2 · 國際線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ],
     "note": "同站有多間館別，請以當班出發航廈與邀請為準。"
    },
    {
     "code": "VDO",
     "name": "Sun Group Lounge",
     "kind": "合約",
     "area": "國內線、國際線各依出發區域使用",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ]
    },
    {
     "code": "VCA",
     "name": "Airport Lounge",
     "kind": "合約",
     "area": "國內線、國際線各依出發區域使用",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ]
    },
    {
     "code": "NRT",
     "name": "Aspire Lounge",
     "kind": "合約",
     "area": "T2 · 國際線衛星大樓安檢後 2 樓",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      583,
      49
     ]
    },
    {
     "code": "PUS",
     "name": "Korean Air Lounge 大韓航空貴賓室",
     "kind": "夥伴",
     "area": "國際線 3 樓 · 4 號登機門附近",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      587
     ]
    },
    {
     "code": "KUL",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "area": "出境區 2 樓 · G 登機區",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ]
    },
    {
     "code": "VTE",
     "name": "Airport Lounge",
     "kind": "合約",
     "area": "出境區 2 樓",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ]
    },
    {
     "code": "PVG",
     "name": "中國東方航空 77 號貴賓室",
     "kind": "夥伴",
     "area": "4 樓 · 77 號登機門附近",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ]
    },
    {
     "code": "PKX",
     "name": "BCS Lounge",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ]
    },
    {
     "code": "CAN",
     "name": "L35 Lounge",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ]
    },
    {
     "code": "BKK",
     "name": "Miracle Lounge",
     "kind": "合約",
     "area": "國際線 3 樓 · 分館依當日邀請",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ],
     "note": "同站有多間館別，請以當班出發航廈與邀請為準。"
    },
    {
     "code": "BKK",
     "name": "Coral Lounge",
     "kind": "合約",
     "area": "國際線 3 樓 · 分館依當日邀請",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ],
     "note": "同站有多間館別，請以當班出發航廈與邀請為準。"
    },
    {
     "code": "MNL",
     "name": "PAGSS Premium Lounge",
     "kind": "合約",
     "area": "T1 · 管制區東廊 2 號登機門旁",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      583
     ]
    },
    {
     "code": "CEB",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "area": "T2 · 20 號登機門對面搭電梯至 1 樓",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      583,
      594
     ],
     "temporaryArea": {
      "start": "2026-10-12",
      "end": "2027-02-28",
      "after": "T2 · 原館整修後的開放位置請依機場指標及當班邀請前往",
      "location": "T2 · 整修期間暫移至 14、15 號登機門附近，Asian Kitchen 旁（原館預計整修至 2027 年 2 月）"
     }
    },
    {
     "code": "CRK",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "area": "T2 · 國際線出境 3 樓 L3-174",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      583
     ]
    },
    {
     "code": "CMB",
     "name": "Araliya Lounge",
     "kind": "合約",
     "area": "出境登機區附近",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584
     ]
    },
    {
     "code": "PRG",
     "name": "ERSTE Premier Lounge",
     "kind": "合約",
     "area": "T1 · 國際線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      583,
      588
     ]
    },
    {
     "code": "MLE",
     "name": "Koveli Lounge",
     "kind": "合約",
     "area": "2 樓夾層 · 出境查驗與安檢後",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      583,
      589
     ]
    },
    {
     "code": "MEL",
     "name": "Aspire Lounge",
     "kind": "合約",
     "area": "國際線 T2 出境後，從 8 號登機門對面搭電梯到 1 樓",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      590,
      592,
      821
     ]
    },
    {
     "code": "SYD",
     "name": "The House",
     "kind": "合約",
     "area": "T1 出境後往 51–63 號登機門方向，50 號門前",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      590,
      593,
      822
     ]
    },
    {
     "code": "PER",
     "name": "Aspire Lounge",
     "kind": "合約",
     "area": "T1 國際線出境後 3 樓，54 號登機門附近",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      590,
      575,
      815
     ]
    },
    {
     "code": "ALA",
     "name": "Almaty Airport Lounge",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      590
     ]
    },
    {
     "code": "AMD",
     "name": "Semolina Lounge",
     "kind": "合約",
     "area": "出境 1 樓",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      590
     ]
    },
    {
     "code": "COK",
     "name": "Earth Lounge",
     "kind": "合約",
     "area": "T3 · 國際線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      583,
      590
     ]
    },
    {
     "code": "HYD",
     "name": "Encalm Hospitality Private Lounge",
     "kind": "合約",
     "area": "出境區夾層",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      590
     ]
    },
    {
     "code": "BLR",
     "name": "080 Lounge",
     "kind": "合約",
     "area": "T2 · 國際線",
     "access": "搭乘越捷自營航班的合格 SkyBoss 旅客，出發前 3 小時內憑當班邀請入場。",
     "guest": "同行者能否免費入場，依票種及當班邀請而定。",
     "links": [
      468,
      584,
      590
     ]
    }
   ]
  },
  "IT": {
   "guide": 98,
   "stations": []
  },
  "MM": {
   "guide": 99,
   "stations": []
  },
  "AK": {
   "guide": 100,
   "stations": []
  },
  "SQ": {
   "guide": 101,
   "stations": [
    {
     "code": "TPE",
     "area": "T2 · 出境管制區 4 樓 A 區",
     "name": "環亞機場貴賓室 A 區",
     "kind": "合約",
     "access": "限搭乘新航自營航班的合格商務艙旅客、PPS 俱樂部與 KrisFlyer 菁英金卡會員。",
     "guest": "僅憑商務艙票限本人。PPS Club 及 KrisFlyer 菁英金卡會員依新航合作館規定可帶 1 位同班機旅客，請確認登機證指定館別。",
     "note": "A 區另設淋浴間。",
     "rules": [
      [
       "商務艙機票",
       "僅本人"
      ],
      [
       "PPS 俱樂部或 KrisFlyer 菁英金卡",
       "1 位，須同班"
      ]
     ],
     "links": [
      504,
      503,
      474,
      476
     ]
    },
    {
     "code": "TPE",
     "area": "T2 · 出境管制區 4 樓 A1 區",
     "name": "環亞機場貴賓室 A1 區",
     "kind": "合約",
     "access": "限搭乘新航自營航班的合格商務艙旅客、PPS 俱樂部與 KrisFlyer 菁英金卡會員。",
     "guest": "僅憑商務艙票限本人。PPS Club 及 KrisFlyer 菁英金卡會員依新航合作館規定可帶 1 位同班機旅客，請確認登機證指定館別。",
     "note": "A1 區有輕食、飲料、無線網路與充電座。",
     "rules": [
      [
       "商務艙機票",
       "僅本人"
      ],
      [
       "PPS 俱樂部或 KrisFlyer 菁英金卡",
       "1 位，須同班"
      ]
     ],
     "links": [
      504,
      503,
      474,
      476
     ]
    },
    {
     "code": "SIN",
     "area": "T3 · 3 樓 A 區附近",
     "name": "The Private Room",
     "kind": "自營",
     "access": "搭乘新航套房或頭等艙出發。",
     "guest": "僅本人",
     "note": "攜伴可改用 SilverKris 頭等艙區。",
     "links": [
      103,
      104,
      105
     ]
    },
    {
     "code": "SIN",
     "area": "T2、T3 各有一館 · 3 樓，分別靠近 E 區及 A 區 · 24 小時",
     "name": "SilverKris Lounge 頭等艙區",
     "kind": "自營",
     "access": "新航套房、頭等艙旅客，或搭乘新航的 Solitaire PPS Club 會員。",
     "guest": "1 位，須同班",
     "links": [
      103,
      104,
      105,
      580,
      579,
      91
     ],
     "note": "第二航廈頭等艙區於 2025 年 11 月 7 日重新開放。The Private Room 僅設於第三航廈，入場資格另計。"
    },
    {
     "code": "SIN",
     "area": "T2、T3 皆位於 3 樓 · 分別靠 E 區及 A 區 · 24 小時",
     "name": "SilverKris Lounge 商務艙區",
     "kind": "自營",
     "access": "新航商務艙旅客，或搭乘新航的 PPS Club 會員。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "商務艙機票",
       "僅本人"
      ],
      [
       "PPS Club",
       "1 位，須同班"
      ]
     ],
     "note": "第二航廈分階段整修，公告預計 2027 年中全面開放，請依當日開放區域與機場指示前往。",
     "links": [
      103,
      104,
      105,
      579,
      581,
      91,
      972
     ]
    },
    {
     "code": "SIN",
     "area": "T2、T3 皆位於 3 樓 · 分別靠 E 區及 A 區 · T2 整修開放狀況須確認",
     "name": "KrisFlyer Gold Lounge",
     "kind": "自營",
     "access": "KrisFlyer 菁英金卡或星空聯盟金卡，搭乘新航或星盟成員自營經濟艙、優選經濟艙。",
     "guest": "1 位，須同班",
     "links": [
      103,
      104,
      106,
      579,
      581,
      972,
      973
     ],
     "note": "淋浴間和育嬰室僅設於 T3 金卡館。資格依下一段實際執飛的航班判定，酷航航班不適用。 T2 正整修，新航英文和機場名錄列為開放，但新航葡文頁列暫停並指引至 T3。請先確認 T2 當日營運，T3 名錄列 24 小時。"
    },
    {
     "code": "HKG",
     "area": "離境大堂 6 樓 · 5 號登機門附近",
     "name": "SilverKris Lounge",
     "kind": "自營",
     "access": "搭乘新航自營航班，依當日艙等或會籍分區。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "套房、頭等艙或 Solitaire PPS Club",
       "頭等艙區，可帶 1 位同班旅客"
      ],
      [
       "商務艙機票",
       "商務艙區，限本人"
      ],
      [
       "PPS Club、菁英金卡或星盟金卡",
       "商務艙區，可帶 1 位同班旅客"
      ]
     ],
     "links": [
      101,
      103,
      12
     ]
    },
    {
     "code": "LHR",
     "area": "T2B · 1 樓 B36 登機門旁",
     "name": "SilverKris Lounge",
     "kind": "自營",
     "access": "搭乘新航自營航班，依當日艙等或會籍分區。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "套房、頭等艙或 Solitaire PPS Club",
       "頭等艙區，可帶 1 位同班旅客"
      ],
      [
       "商務艙機票",
       "商務艙區，限本人"
      ],
      [
       "PPS Club、菁英金卡或星盟金卡",
       "商務艙區，可帶 1 位同班旅客"
      ]
     ],
     "links": [
      101,
      103,
      43
     ]
    },
    {
     "code": "BKK",
     "area": "D 區 3 樓 · D7 對面",
     "name": "SilverKris Lounge",
     "kind": "自營",
     "access": "新航自營航班商務艙旅客，以及符合資格的 PPS、KrisFlyer 菁英金卡或星盟金卡會員。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "商務艙機票",
       "僅本人"
      ],
      [
       "PPS、菁英金卡或星盟金卡",
       "1 位，須同班"
      ]
     ],
     "links": [
      101,
      103
     ]
    },
    {
     "code": "BNE",
     "area": "國際航廈出境大廳 4 樓 · 81 號登機門附近 · 06:20–08:50、11:35–14:20、15:10–17:55、20:05–22:50",
     "name": "SilverKris Lounge",
     "kind": "自營",
     "access": "新航自營航班商務艙旅客，以及符合資格的 PPS、KrisFlyer 菁英金卡或星盟金卡會員。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "商務艙機票",
       "僅本人"
      ],
      [
       "PPS、菁英金卡或星盟金卡",
       "1 位，須同班"
      ]
     ],
     "links": [
      101,
      103
     ],
     "note": "以上為新航公布時段，依當日航班調整。"
    },
    {
     "code": "MEL",
     "area": "國際線 T2，請依當日邀請前往 · 03:55–06:25、07:15–09:45、13:20–18:55、21:35–24:00",
     "name": "SilverKris Lounge",
     "kind": "自營",
     "access": "搭乘新航自營航班，依當日艙等或會籍分區。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "套房、頭等艙或 Solitaire PPS Club",
       "頭等艙區，可帶 1 位同班旅客"
      ],
      [
       "商務艙機票",
       "商務艙區，限本人"
      ],
      [
       "PPS Club、菁英金卡或星盟金卡",
       "商務艙區，可帶 1 位同班旅客"
      ]
     ],
     "links": [
      101,
      103,
      582,
      811,
      812
     ],
     "note": "新航指南列衛星航廈 1 樓，新館規劃在 3 樓、10 與 11 號登機門旁。搬遷期間請在報到時確認入口。"
    },
    {
     "code": "PER",
     "area": "國際線 T1 出境後 2 樓，52 號登機門對面 · 03:40–06:20、10:50–13:30、14:05–16:45、22:20–翌日 01:00",
     "name": "SilverKris Lounge",
     "kind": "自營",
     "access": "新航自營航班商務艙旅客，以及符合資格的 PPS、KrisFlyer 菁英金卡或星盟金卡會員。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "商務艙機票",
       "僅本人"
      ],
      [
       "PPS、菁英金卡或星盟金卡",
       "1 位，須同班"
      ]
     ],
     "links": [
      101,
      103,
      813
     ],
     "note": "以上為新航公布時段，依當日航班調整。"
    },
    {
     "code": "ICN",
     "area": "T1 出境區 4 樓 · 韓國傳統文化體驗中心對面手扶梯上樓",
     "name": "SilverKris Lounge",
     "kind": "自營",
     "access": "新航自營航班商務艙旅客，以及符合資格的 PPS、KrisFlyer 菁英金卡或星盟金卡會員。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "商務艙機票",
       "僅本人"
      ],
      [
       "PPS、菁英金卡或星盟金卡",
       "1 位，須同班"
      ]
     ],
     "links": [
      101,
      103
     ]
    },
    {
     "code": "SYD",
     "area": "T1 出境後 3 樓，59 號登機門附近 · 05:30–19:00",
     "name": "SilverKris Lounge",
     "kind": "自營",
     "access": "搭乘新航自營航班，依當日艙等或會籍分區。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "套房、頭等艙或 Solitaire PPS Club",
       "頭等艙區，可帶 1 位同班旅客"
      ],
      [
       "商務艙機票",
       "商務艙區，限本人"
      ],
      [
       "PPS Club、菁英金卡或星盟金卡",
       "商務艙區，可帶 1 位同班旅客"
      ]
     ],
     "links": [
      101,
      103,
      128
     ],
     "note": "以上為新航公布時段，依當日航班調整。"
    },
    {
     "code": "FUK",
     "kind": "合約",
     "name": "Lounge Fukuoka",
     "area": "國際航廈 4 樓 · 55 號登機門附近",
     "access": "福岡機場列為簽約航空。當班可使用的艙等及會員資格以航空公司核發的邀請為準。",
     "guest": "依航空公司當日邀請",
     "links": [
      53,
      473,
      476
     ]
    },
    {
     "code": "ADL",
     "area": "國際線 T1，安檢及護照查驗後右轉至 1 樓",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      814
     ]
    },
    {
     "code": "AMD",
     "area": "1 樓 · 2、3 號登機門附近",
     "name": "The Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "AMS",
     "area": "出發大廳 2 · E 指廊旁 3 樓，循 Lounge 41 指標",
     "name": "Swissport Aspire Lounge 41",
     "kind": "合約",
     "access": "限搭乘新航出發的商務艙旅客、PPS Club 或 KrisFlyer 菁英金卡會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      615
     ]
    },
    {
     "code": "AMS",
     "area": "E 指廊旁的 Holland Boulevard，Dutch Bar & Kitchen 後方",
     "name": "Privium ClubLounge West",
     "kind": "合約",
     "access": "限符合資格的 PPS Club 會員。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      615
     ]
    },
    {
     "code": "AKL",
     "area": "國際線 2 樓",
     "name": "紐西蘭航空國際線貴賓室",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      482
     ],
     "note": "奧克蘭國際線館整修期間，請依新航報到時通知的館別入場。"
    },
    {
     "code": "BWN",
     "area": "5 號登機門對面",
     "name": "Sky Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "BLR",
     "area": "國際線出境 · 35 號登機門對面",
     "name": "080 International Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "BCN",
     "area": "北區 P2 樓 · D 區附近",
     "name": "Miró VIP Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "PEK",
     "area": "證照查驗後 · E19、E20 登機門附近",
     "name": "中國國際航空貴賓室",
     "kind": "夥伴",
     "access": "頭等艙區限頭等艙旅客。商務艙區開放商務艙旅客、PPS Club 及 KrisFlyer 菁英金卡會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "PKX",
     "area": "國際線 4 樓 · 88、90 號登機門旁電梯",
     "name": "BCS Lounge",
     "kind": "合約",
     "access": "頭等艙區供頭等艙旅客及 Solitaire PPS Club 會員。商務艙區開放商務艙旅客、PPS Club 及 KrisFlyer 菁英金卡會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "BRU",
     "area": "B 登機區 · B04、B05 附近",
     "name": "The View",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      477
     ]
    },
    {
     "code": "PUS",
     "area": "國際線出境 3 樓 · 4 號登機門附近",
     "name": "Air Busan Lounge",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "CPT",
     "area": "國際出發區，過 A3 登機門後，位於 Icons 餐廳上方",
     "name": "Bidvest Premier Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "CEB",
     "area": "T2 · 國際線安檢後、證照查驗前，20 號登機門對面搭電梯至 1 樓",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      478,
      594
     ],
     "temporaryArea": {
      "start": "2026-10-12",
      "end": "2027-02-28",
      "after": "T2 · 原館整修後的開放位置請依機場指標及當班邀請前往",
      "location": "T2 · 整修期間暫移至 14、15 號登機門附近，Asian Kitchen 旁（原館預計整修至 2027 年 2 月）"
     }
    },
    {
     "code": "TFU",
     "area": "T1 國際線出境 3 樓 · 117 號登機門旁",
     "name": "天府國際頭等艙及商務艙貴賓室",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "MAA",
     "area": "3 樓 · 17 號登機門附近",
     "name": "Travel Club Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "CKG",
     "area": "T3 國際線出境 · H05 登機門對面",
     "name": "國際頭等艙及商務艙貴賓室",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "CHC",
     "area": "國際線出境後，免稅店內",
     "name": "紐西蘭航空國際線貴賓室",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      791
     ]
    },
    {
     "code": "CMB",
     "area": "空橋附近",
     "name": "AASL Lotus Lounge",
     "kind": "合約",
     "access": "限符合資格的 PPS Club 會員。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "CMB",
     "area": "空橋附近",
     "name": "Araliya Lounge",
     "kind": "合約",
     "access": "新航商務艙旅客或 KrisFlyer 菁英金卡會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "CPH",
     "area": "T3 · 往 C 登機區證照查驗前",
     "name": "SAS Scandinavian Lounge",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "DVO",
     "area": "國際線出境區",
     "name": "PAGSS Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "DPS",
     "area": "航廈夾層",
     "name": "Tujuwan Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "DPS",
     "area": "國際線出境區",
     "name": "Garuda Executive Lounge",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "DAC",
     "area": "T2 · 3 樓",
     "name": "Balaka Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "DXB",
     "area": "T1 · D 登機區樓上",
     "name": "Ahlan 頭等艙及商務艙貴賓室",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "FRA",
     "area": "B 登機區 3 樓",
     "name": "Air Canada Maple Leaf Lounge",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ],
     "note": "表定起飛前 3 小時內方可入場。"
    },
    {
     "code": "FRA",
     "area": "B41 登機門附近",
     "name": "Lufthansa Senator Lounge",
     "kind": "夥伴",
     "access": "PPS Club、KrisFlyer 菁英金卡或星空聯盟金卡會員搭新航出發，依會員資格使用 Senator 館。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "FRA",
     "area": "B28 登機門附近",
     "name": "Lufthansa Business Lounge",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "CAN",
     "area": "T2 國際線出境 4 樓",
     "name": "Premium Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "HAN",
     "area": "T2 國際線 4 樓 · 東翼 22 號或西翼 36 號登機門上方",
     "name": "SH Premium Lounge Ha Noi",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "SGN",
     "area": "T2 · 3 樓，17、18 號登機門間",
     "name": "Le Saigonnais Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "HYD",
     "area": "國際線出境 E 層",
     "name": "Encalm Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "IST",
     "area": "國際線出境區 · E1 登機門對面",
     "name": "Turkish Airlines Business Lounge",
     "kind": "夥伴",
     "access": "限新航商務艙旅客。若 PPS Club 或 KrisFlyer 菁英金卡會員要攜伴，請改用 Miles&Smiles 館。",
     "guest": "本館限本人。",
     "links": [
      473,
      476,
      850
     ]
    },
    {
     "code": "IST",
     "area": "國際線出境區 · C1 登機門對面",
     "name": "Turkish Airlines Miles&Smiles Lounge",
     "kind": "夥伴",
     "access": "PPS Club 或 KrisFlyer 菁英金卡會員搭新航商務艙或經濟艙出發。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      850
     ]
    },
    {
     "code": "CGK",
     "area": "T3 國際線出境 · 7 號登機門附近",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "CGK",
     "area": "T3 國際線出境",
     "name": "Garuda Executive Lounge",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "JNB",
     "area": "A 航廈國際出發區，Diner 餐廳上方夾層，A6 登機門旁 · 06:00–翌日 00:30",
     "name": "South African Airways The Lounge (Premium)",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "KTM",
     "area": "國際線出境區",
     "name": "Horizon Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "COK",
     "area": "3 樓 · 美食街旁",
     "name": "Earth Premium Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "CCU",
     "area": "T2 夾層",
     "name": "Travel Club Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "KUL",
     "area": "衛星航廈夾層 · C21 至 C27 附近",
     "name": "Global Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "LGW",
     "area": "北航廈 · 安檢後循 Airport Lounges 指標，穿過雙扇玻璃門後直行",
     "name": "No1 Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      618
     ]
    },
    {
     "code": "LAX",
     "area": "湯姆布萊德利國際航廈 6 樓",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "MLE",
     "area": "國際航廈 T1 · 出境後 2 樓，2、3 號登機門間",
     "name": "Koveli Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "MAN",
     "area": "T2 出境大廳",
     "name": "Executive Lounge",
     "kind": "合約",
     "access": "適用新航商務艙旅客及 PPS Club 會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "MAN",
     "area": "T2 出境大廳",
     "name": "Escape Lounge",
     "kind": "合約",
     "access": "新航指定 KrisFlyer 菁英金卡會員使用。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "MNL",
     "area": "T3 · 出境區 4 樓",
     "name": "First Meridian Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "KNO",
     "area": "1 號候機室附近",
     "name": "Saphire Mandai International Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "MXP",
     "area": "T1 · 非申根區，往 B50–B59 登機門方向",
     "name": "Montale Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      616
     ]
    },
    {
     "code": "BOM",
     "area": "4 樓 · 漢堡王附近",
     "name": "Adani West Wing Lounge",
     "kind": "合約",
     "access": "新航在孟買依艙等及會員身分分配東、西翼。各地版官網對商務艙及會員的指定區域列法不同，請以登機證或櫃檯通知為準。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      474,
      485
     ],
     "note": "表定起飛前 4 小時開放。"
    },
    {
     "code": "BOM",
     "area": "4 樓 · 麥當勞附近",
     "name": "Adani East Wing Lounge",
     "kind": "合約",
     "access": "新航在孟買依艙等及會員身分分配東、西翼。各地版官網對商務艙及會員的指定區域列法不同，請以登機證或櫃檯通知為準。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      474,
      485
     ],
     "note": "表定起飛前 4 小時開放。"
    },
    {
     "code": "MUC",
     "area": "T2 出境 H 區 · H24 登機門對面",
     "name": "Lufthansa Senator Lounge",
     "kind": "夥伴",
     "access": "PPS Club、KrisFlyer 菁英金卡或星空聯盟金卡會員搭新航出發，依會員資格使用 Senator 館。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "MUC",
     "area": "T2 出境 H 區 · H24 登機門對面",
     "name": "Lufthansa Business Lounge",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "NGO",
     "area": "T1 國際線出境 2 樓 · 18 號登機門旁",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      513,
      514
     ]
    },
    {
     "code": "DEL",
     "area": "T3 國際線出境 3 樓",
     "name": "Encalm Privé Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "JFK",
     "area": "安檢後 A 登機區",
     "name": "Virgin Atlantic Clubhouse",
     "kind": "夥伴",
     "access": "搭乘新航出發的頭等艙旅客或 Solitaire PPS Club 會員。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "JFK",
     "area": "3 樓 · 商店區西側 B20 登機門附近",
     "name": "Capital One Lounge",
     "kind": "合約",
     "access": "限搭乘新航出發的商務艙旅客、PPS Club 或 KrisFlyer 菁英金卡會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "JFK",
     "area": "安檢後 · 5 號登機門附近",
     "name": "Air India Maharaja Lounge",
     "kind": "夥伴",
     "access": "限搭乘新航出發的商務艙旅客、PPS Club 或 KrisFlyer 菁英金卡會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "EWR",
     "area": "B 航廈安檢後 · 51 號登機門附近",
     "name": "Lounge & Co",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "KIX",
     "area": "T1 國際線出境 3 樓",
     "name": "KIX Lounge Premium",
     "kind": "合約",
     "access": "新航在關西機場將本館指定給 Solitaire PPS Club 會員。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      479
     ]
    },
    {
     "code": "KIX",
     "area": "T1 國際線出境 3 樓",
     "name": "KIX Lounge Kansai",
     "kind": "合約",
     "access": "限搭乘新航出發的商務艙旅客、PPS Club 或 KrisFlyer 菁英金卡會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      479
     ]
    },
    {
     "code": "CDG",
     "area": "T1 · 連接大樓 3 樓",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "PEN",
     "area": "國際線出境區",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "KTI",
     "area": "出境大廳 3 樓 · 可從 2 樓搭 J1 或 J3 手扶梯",
     "name": "Plaza Premium First",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "HKT",
     "area": "國際航廈出境大廳",
     "name": "The Coral Executive Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "FCO",
     "area": "T3 非申根區 · E 登機區",
     "name": "ITA Airways Piazza di Spagna Lounge",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      480
     ]
    },
    {
     "code": "SFO",
     "area": "T2 · 安檢後左轉，4 樓",
     "name": "Air Canada Maple Leaf Lounge",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "SFO",
     "area": "國際航廈 A 登機區 · 安檢後左轉上 4 樓",
     "name": "Air India Maharaja Lounge",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "CTS",
     "area": "國際航廈 4 樓",
     "name": "Royal Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "SEA",
     "area": "安檢後南衛星廊",
     "name": "The Club at SEA",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "PVG",
     "area": "4 樓夾層 · D71 登機門附近",
     "name": "中國國際航空貴賓室",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "PVG",
     "area": "4 樓夾層 · 77 號登機門附近",
     "name": "中國東方航空貴賓室",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "SZX",
     "area": "T3 · 3 樓，9 號登機門附近",
     "name": "國際商務艙 VIP 貴賓室",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "SAI",
     "area": "出境大廳 · 3 號登機門附近",
     "name": "Angkor Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "SUB",
     "area": "T2 國際線出境 2 樓",
     "name": "Prayana Executive Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "WSI",
     "area": "西雪梨國際機場 · 國際線出境區 1 樓夾層，E 區登機門附近",
     "name": "Rayleigh Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      481,
      484,
      810
     ],
     "note": "請確認機票為 WSI 西雪梨。SYD 雪梨金斯福史密斯機場另有 SilverKris 貴賓室。"
    },
    {
     "code": "HND",
     "area": "T3 主樓 4 樓 · 110 號登機門附近",
     "name": "ANA Suite Lounge",
     "kind": "夥伴",
     "access": "搭乘新航出發的頭等艙旅客或 Solitaire PPS Club 會員。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "HND",
     "area": "T3 主樓 4 樓 · 110 號登機門附近",
     "name": "ANA Lounge",
     "kind": "夥伴",
     "access": "限搭乘新航出發的商務艙旅客、PPS Club 或 KrisFlyer 菁英金卡會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "NRT",
     "area": "T1 · 第 5 衛星廊",
     "name": "ANA Suite Lounge",
     "kind": "夥伴",
     "access": "搭乘新航出發的頭等艙旅客或 Solitaire PPS Club 會員。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "NRT",
     "area": "T1 · 第 2 或第 5 衛星廊（SQ637 僅限第 5 衛星廊）",
     "name": "ANA Lounge",
     "kind": "夥伴",
     "access": "限搭乘新航出發的商務艙旅客、PPS Club 或 KrisFlyer 菁英金卡會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "NRT",
     "area": "T1 · 中央大樓 3 樓，31 號登機門右側 · 08:45–20:30",
     "name": "United Club",
     "kind": "夥伴",
     "access": "限搭乘新航出發的商務艙旅客、PPS Club 或 KrisFlyer 菁英金卡會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476,
      49,
      38
     ],
     "note": "館內設有自助酒吧，未滿 20 歲須有成人陪同。"
    },
    {
     "code": "NRT",
     "area": "T1 · 第 4 衛星廊",
     "name": "Turkish Airlines Lounge",
     "kind": "夥伴",
     "access": "限搭乘新航出發的商務艙旅客、PPS Club 或 KrisFlyer 菁英金卡會員。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "XMN",
     "area": "T3 國際線 · 7、8 號登機門附近",
     "name": "機場貴賓室",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "RGN",
     "area": "國際線 1 樓 · 3 至 6 號登機門附近",
     "name": "Mingalar Sky Business Class Lounge",
     "kind": "合約",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "ZRH",
     "area": "E 區 3 樓 · E37 登機門附近",
     "name": "SWISS Senator Lounge E",
     "kind": "夥伴",
     "access": "PPS Club、KrisFlyer 菁英金卡或星空聯盟金卡會員搭新航出發，依會員資格使用 Senator 館。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "ZRH",
     "area": "E 區 3 樓 · E37 登機門附近",
     "name": "SWISS Business Lounge E",
     "kind": "夥伴",
     "access": "搭乘新航自營航班出發，依當日登機證或報到櫃檯指定入場。他航執飛的共掛航班依承運人規定。",
     "guest": "單憑商務艙機票限本人。符合該館資格的 PPS Club、KrisFlyer 菁英金卡會員可帶 1 位同班機旅客。",
     "links": [
      473,
      476
     ]
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ]
  },
  "NH": {
   "guide": 107,
   "stations": [
    {
     "code": "TSA",
     "area": "第一航廈 · 國際線出境管制區 3 樓",
     "name": "航空公司聯合貴賓室 Airlines VIP Lounge",
     "kind": "合約",
     "access": "適用全日空自營國際線。",
     "guest": "合格會員可帶 1 位同班機旅客。",
     "links": [
      108,
      400
     ],
     "rules": [
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers、星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "此處不接受 ANA SUITE LOUNGE 使用券。"
    },
    {
     "code": "TSA",
     "area": "第一航廈 · 國際線出境管制區 3 樓",
     "name": "環亞機場貴賓室 Plaza Premium Lounge",
     "kind": "合約",
     "access": "適用全日空自營國際線。",
     "guest": "合格會員可帶 1 位同班機旅客。",
     "links": [
      108,
      401
     ],
     "rules": [
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers、星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "此處不接受 ANA SUITE LOUNGE 使用券。"
    },
    {
     "code": "SIN",
     "area": "第二航廈 · 國際線出境 3 樓",
     "name": "SilverKris Lounge 頭等艙區",
     "kind": "夥伴",
     "access": "搭乘全日空自營航班的 ANA 鑽石會員。",
     "guest": "1 位，須同班",
     "links": [
      109,
      536,
      571,
      572
     ]
    },
    {
     "code": "SIN",
     "area": "第二航廈 · 國際線出境 3 樓",
     "name": "SilverKris Lounge 商務艙區",
     "kind": "夥伴",
     "access": "搭乘全日空集團或星盟成員自營航班的商務艙旅客。",
     "guest": "商務艙兼星盟金卡可攜同班 1 位",
     "links": [
      109,
      103,
      536,
      571,
      572
     ]
    },
    {
     "code": "HND",
     "area": "國際線 T2、T3",
     "name": "ANA SUITE LOUNGE",
     "kind": "自營",
     "access": "搭乘 ANA 集團或星盟成員自營航班。",
     "guest": "依入場資格",
     "rules": [
      [
       "頭等艙",
       "1 位，須搭 ANA 集團或星盟自營航班"
      ],
      [
       "ANA 鑽石會員",
       "1 位，須同班"
      ],
      [
       "百萬哩貴賓室卡，限 ANA 集團自營航班",
       "1 位，須同班"
      ]
     ],
     "links": [
      111
     ]
    },
    {
     "code": "HND",
     "area": "國際線 T2、T3",
     "name": "ANA LOUNGE",
     "kind": "自營",
     "access": "搭乘 ANA 集團或星盟成員自營航班，豪經艙須符合 ANA 集團自營航班資格。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙、合格豪經艙，僅憑機票",
       "僅本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 會員或星盟金卡",
       "1 位，須同班"
      ]
     ],
     "links": [
      111
     ]
    },
    {
     "code": "NRT",
     "area": "T1 · 第 5 衛星樓 4 樓",
     "name": "ANA SUITE LOUNGE",
     "kind": "自營",
     "access": "搭乘 ANA 集團或星盟成員自營航班。",
     "guest": "依入場資格",
     "rules": [
      [
       "頭等艙",
       "1 位，須搭 ANA 集團或星盟自營航班"
      ],
      [
       "ANA 鑽石會員",
       "1 位，須同班"
      ],
      [
       "百萬哩貴賓室卡，限 ANA 集團自營航班",
       "1 位，須同班"
      ]
     ],
     "links": [
      112,
      113,
      114
     ]
    },
    {
     "code": "NRT",
     "area": "T1 · 第 5 衛星樓 4 樓、第 2 衛星樓 2 樓",
     "name": "ANA LOUNGE",
     "kind": "自營",
     "access": "搭乘 ANA 集團或星盟成員自營航班，豪經艙須符合 ANA 集團自營航班資格。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙、合格豪經艙，僅憑機票",
       "僅本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 會員或星盟金卡",
       "1 位，須同班"
      ]
     ],
     "links": [
      112,
      113,
      114
     ]
    },
    {
     "code": "FUK",
     "kind": "合約",
     "name": "Lounge Fukuoka",
     "area": "國際航廈 · 4 樓",
     "access": "福岡機場列為簽約航空。當班可使用的艙等及會員資格以航空公司核發的邀請為準。",
     "guest": "依航空公司當日邀請",
     "links": [
      53
     ]
    },
    {
     "code": "KIX",
     "name": "KIX Lounge Premium",
     "kind": "合約",
     "area": "T1 · 國際線安檢後 3 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      520,
      99
     ],
     "rules": [
      [
       "ANA 鑽石會員",
       "可帶 1 位同班機旅客"
      ],
      [
       "ANA Million Miler 貴賓室使用卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "原 ANA LOUNGE 已於 2025 年 5 月 31 日結束營運。商務艙旅客單憑機票請使用 KIX Lounge Kansai。"
    },
    {
     "code": "KIX",
     "name": "KIX Lounge Kansai",
     "kind": "合約",
     "area": "T1 · 國際線安檢後 3 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      520,
      99
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ],
      [
       "ANA Million Miler 貴賓室使用卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "GMP",
     "name": "Korean Air Lounge B 大韓航空 B 館",
     "kind": "夥伴",
     "area": "國際線 · 34 號登機門旁搭電梯或手扶梯上 4 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      521,
      522,
      569,
      570
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "自 2026 年 12 月 17 日起改用大韓航空 B 館，位置與原韓亞航空貴賓室相同。"
    },
    {
     "code": "SHA",
     "name": "V01 Lounge",
     "kind": "合約",
     "area": "T1 · A 棟 4 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      523,
      37
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "PVG",
     "name": "中國國際航空 71 號貴賓室",
     "kind": "夥伴",
     "area": "4 樓夾層 · D71 登機門附近",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      524,
      473
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "PEK",
     "name": "Air China Lounge 中國國際航空貴賓室",
     "kind": "夥伴",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      525
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "CAN",
     "name": "Star Alliance Lounge L35",
     "kind": "聯盟",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      526
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "DLC",
     "name": "First Class Lounge 大連機場貴賓室",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      527
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "TAO",
     "name": "VIP Club 5",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      528
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "XMN",
     "name": "Xiamen Airport Lounge",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      529
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "HGH",
     "name": "中國國際航空 23 號貴賓室",
     "kind": "夥伴",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      530
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "HGH",
     "name": "25 號貴賓室",
     "kind": "合約",
     "area": "T4 · 5 樓左側",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      530,
      37
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SHE",
     "name": "Taoxian International Airport Lounge",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      531
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "WUH",
     "name": "Airport Authority Lounge",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      532
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SZX",
     "name": "Shenzhen Airport Lounge",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      533
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SZX",
     "name": "Shenzhen Airlines KING LOUNGE",
     "kind": "夥伴",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      533
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "HAN",
     "name": "Business Class Lounge",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      534
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "HKG",
     "name": "SilverKris Lounge 銀刃貴賓室",
     "kind": "夥伴",
     "area": "T1 · 6 樓，5 號登機門附近",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      535,
      110,
      12
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "此站不接受 ANA SUITE LOUNGE 使用券。"
    },
    {
     "code": "HKG",
     "name": "United Club",
     "kind": "夥伴",
     "area": "T1 · 7 樓，60 號登機門附近",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      535,
      110,
      12
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "此站不接受 ANA SUITE LOUNGE 使用券。"
    },
    {
     "code": "HKG",
     "name": "Kyra Lounge",
     "kind": "合約",
     "area": "T1 · 6 樓，23 號登機門附近",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      535,
      110,
      12,
      492
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "此站不接受 ANA SUITE LOUNGE 使用券。"
    },
    {
     "code": "SIN",
     "name": "KrisFlyer Gold Lounge",
     "kind": "夥伴",
     "area": "第二航廈 · 國際線出境 3 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      536,
      571,
      572
     ],
     "rules": [
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SIN",
     "name": "SATS Premier Lounge",
     "kind": "合約",
     "area": "第二航廈 · 國際線出境 3 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      536,
      571,
      572
     ],
     "rules": [
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ]
     ],
     "note": "全日空為豪華經濟艙旅客指定此館。持適用會籍者可另查會員館別。"
    },
    {
     "code": "BKK",
     "name": "Thai Airways International Lounge",
     "kind": "夥伴",
     "area": "國際線 · D 區僅限商務艙，其他資格請查指定區域",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      537
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "全日空列明泰航 D 區限商務艙。會員或豪經艙旅客請向報到櫃檯確認可使用的其他區域。"
    },
    {
     "code": "BKK",
     "name": "EVA Air Lounge 長榮航空貴賓室",
     "kind": "夥伴",
     "area": "主航廈 · F 區 3 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      537,
      35,
      34,
      31,
      30
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "BKK",
     "name": "Miracle Lounge",
     "kind": "合約",
     "area": "國際線出境區 · 依當班邀請確認分館",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      537,
      538
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SGN",
     "name": "Le Saigonnais Lounge",
     "kind": "合約",
     "area": "T2 · 國際線出境 3 樓，17、18 號登機門間",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      539,
      473
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "館方依當日人流安排入場，請留意櫃檯通知。"
    },
    {
     "code": "MNL",
     "name": "First Meridian Lounge",
     "kind": "合約",
     "area": "T3 · 國際線出境 4 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      540,
      573,
      473
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "MNL",
     "name": "PAGSS Lounge",
     "kind": "合約",
     "area": "T3 · 國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      540,
      573
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "KUL",
     "name": "Malaysia Airlines Golden Lounge",
     "kind": "夥伴",
     "area": "第一航廈 · 國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      541
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "CGK",
     "name": "Garuda Indonesia Business Class Lounge",
     "kind": "夥伴",
     "area": "T3 · 出境查驗後搭電梯至夾層",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      542,
      574
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "CGK",
     "name": "Saphire-Plaza Premium Lounge",
     "kind": "合約",
     "area": "T3 · 2 樓，6 號登機門附近",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      542,
      39
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SYD",
     "name": "Air New Zealand Lounge 紐西蘭航空貴賓室",
     "kind": "夥伴",
     "area": "國際線 T1 出境後，59 號登機門附近",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      543,
      816,
      128
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "不接受 ANA SUITE LOUNGE 使用券。"
    },
    {
     "code": "PER",
     "name": "Aspire Lounge",
     "kind": "合約",
     "area": "T1 · 國際線出境 3 樓，54 號登機門附近",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      544,
      545,
      575,
      817,
      815
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "不接受 ANA SUITE LOUNGE 使用券。"
    },
    {
     "code": "BOM",
     "name": "Adani Lounge",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      546
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "DEL",
     "name": "Encalm Privé Lounge",
     "kind": "合約",
     "area": "T3 · 國際線出境 3 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      547,
      473
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "HNL",
     "name": "ANA SUITE LOUNGE",
     "kind": "自營",
     "area": "第二航廈 · C4 登機門上方",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      548,
      576
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "ANA 鑽石會員",
       "可帶 1 位同班機旅客"
      ],
      [
       "ANA Million Miler 貴賓室使用卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "鑽石會員另可為第 2 至第 4 位同行者逐人使用 5,000 哩、4 點升等點數或合格使用券。"
    },
    {
     "code": "HNL",
     "name": "ANA LOUNGE",
     "kind": "自營",
     "area": "第二航廈 · C4 登機門上方",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      548,
      576
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ],
      [
       "星盟成員航空公司合格付費貴賓室會籍",
       "可帶 1 位同班機旅客"
      ],
      [
       "ANA Million Miler 貴賓室使用卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "鑽石、白金會員的額外同行者及青銅會員可另查哩程或升等點數使用規則。"
    },
    {
     "code": "SEA",
     "name": "The Club SEA",
     "kind": "合約",
     "area": "南衛星廊 · S9 登機門樓上",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      549,
      42,
      286
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "YVR",
     "name": "Air Canada Maple Leaf Lounge",
     "kind": "夥伴",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      550
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ],
      [
       "星盟成員航空公司合格付費貴賓室會籍",
       "可帶 1 位，須搭全日空或星盟成員自營航班"
      ]
     ]
    },
    {
     "code": "YVR",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      550
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "LAX",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "area": "Tom Bradley 國際航廈 · 6 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      551,
      42
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ],
      [
       "星盟成員航空公司合格付費貴賓室會籍",
       "可帶 1 位，須搭全日空或星盟成員自營航班"
      ]
     ]
    },
    {
     "code": "MEX",
     "name": "Grand Lounge Elite",
     "kind": "合約",
     "area": "T1 · G 入口安檢後往 H 登機區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      552,
      286
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ],
      [
       "星盟成員航空公司合格付費貴賓室會籍",
       "可帶 1 位，須搭全日空或星盟成員自營航班"
      ]
     ]
    },
    {
     "code": "JFK",
     "name": "Aer Lingus Lounge",
     "kind": "夥伴",
     "area": "第 6 航廈 · 自 2026 年 12 月 3 日起",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      553,
      554,
      577
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "ANA 鑽石會員",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "憑商務艙或豪經艙機票入場請前往 HORIZONS T6 LOUNGE。"
    },
    {
     "code": "JFK",
     "name": "HORIZONS T6 LOUNGE",
     "kind": "合約",
     "area": "第 6 航廈 · 自 2026 年 12 月 3 日起",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      553,
      554,
      577
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "IAD",
     "name": "Turkish Airlines Lounge",
     "kind": "夥伴",
     "area": "B 指廊 · B43 旁，B42 對面",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      555,
      322,
      643
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "IAD",
     "name": "Virgin Atlantic Clubhouse",
     "kind": "夥伴",
     "area": "A 區 · A32 登機門對面",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      555,
      578,
      643
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ]
     ]
    },
    {
     "code": "IAH",
     "name": "United Polaris Lounge 北極星貴賓室",
     "kind": "夥伴",
     "area": "E 航廈 · E12 與 United Club 之間 · ANA Basic 不適用",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      556,
      1,
      2,
      3,
      4
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙（不含 Basic 票價）",
       "僅本人，基本票價另查 United Club 資格"
      ]
     ],
     "note": "全日空 Basic 或聯合航空 Base 票價不適用 Polaris。符合其他入場條件者可改查 United Club。"
    },
    {
     "code": "IAH",
     "name": "United Club",
     "kind": "夥伴",
     "area": "國際線 E 航廈",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      556,
      156
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SFO",
     "name": "United Polaris Lounge 北極星貴賓室",
     "kind": "夥伴",
     "area": "國際航廈 G 區 · 2 樓 G1 附近 · ANA Basic 不適用",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      557,
      558,
      1,
      2,
      3,
      4,
      5
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙（不含 Basic 票價）",
       "僅本人，基本票價另查 United Club 資格"
      ]
     ],
     "note": "全日空 Basic 或聯合航空 Base 票價不適用 Polaris。符合其他入場條件者可改查 United Club。"
    },
    {
     "code": "SFO",
     "name": "United Club",
     "kind": "夥伴",
     "area": "國際航廈 G 區 · 3 樓 G6 與 G9 間，NH107 可用",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      557,
      558,
      7
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "ORD",
     "name": "United Polaris Lounge 北極星貴賓室",
     "kind": "夥伴",
     "area": "T1 · C18 附近 · ANA Basic 不適用",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      559,
      1,
      2,
      3,
      4,
      6
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙（不含 Basic 票價）",
       "僅本人，基本票價另查 United Club 資格"
      ]
     ],
     "note": "全日空 Basic 或聯合航空 Base 票價不適用 Polaris。符合其他入場條件者可改查 United Club。"
    },
    {
     "code": "ORD",
     "name": "United Club",
     "kind": "夥伴",
     "area": "T1 · B6、B18、C10，T2 · E7、F9",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      559,
      9
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "LHR",
     "name": "SilverKris Lounge 頭等艙區",
     "kind": "夥伴",
     "area": "T2B · 1 樓 B36 登機門旁",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      560,
      101,
      43
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ]
     ]
    },
    {
     "code": "LHR",
     "name": "SilverKris Lounge 商務艙區",
     "kind": "夥伴",
     "area": "T2B · 1 樓 B36 登機門旁",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      560,
      101,
      43
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "LHR",
     "name": "United Club",
     "kind": "夥伴",
     "area": "T2B · 1 樓 B46 對面入口上樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      560,
      11,
      43
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "CDG",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "area": "T1 · 非申根出境區，連接大樓 3 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      561,
      43,
      473
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "BRU",
     "name": "The View Lounge",
     "kind": "合約",
     "area": "B 廊 · B04 與 B05 登機門附近",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      562,
      473
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "VIE",
     "name": "Austrian Lounge",
     "kind": "夥伴",
     "area": "T3 · 非申根 G 區 3 樓，奧航服務中心對面",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      563,
      337
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ],
     "note": "南航廈施工期間從 G 登機區進入，05:30–23:00。"
    },
    {
     "code": "MXP",
     "name": "Gae Aulenti Premium Lounge",
     "kind": "合約",
     "area": "T1 · 非申根區，往 B50–B59 登機門方向",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      564,
      286,
      616
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金會員",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "MXP",
     "name": "Pergolesi Classic Lounge",
     "kind": "合約",
     "area": "T1 · 非申根區，往 B71–B83 方向上至 2 樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      564,
      43,
      616
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "FRA",
     "name": "Lufthansa Senator Lounge",
     "kind": "夥伴",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      565
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "FRA",
     "name": "Lufthansa Business Lounge",
     "kind": "夥伴",
     "area": "國際線出境區",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      565
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "MUC",
     "name": "Lufthansa Senator Lounge",
     "kind": "夥伴",
     "area": "T2 · 非申根出境區，依當班登機門選館",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      566,
      43
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "MUC",
     "name": "Lufthansa Business Lounge",
     "kind": "夥伴",
     "area": "T2 · 非申根出境區，依當班登機門選館",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      566,
      43
     ],
     "rules": [
      [
       "頭等艙",
       "可帶 1 位搭乘全日空或星盟成員自營航班的旅客"
      ],
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "ARN",
     "name": "Aspire Lounge",
     "kind": "合約",
     "area": "T5 · 非申根 F 指廊，通過護照查驗後上樓",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      567,
      619
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ],
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ],
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "IST",
     "name": "Turkish Airlines Lounge Business",
     "kind": "夥伴",
     "area": "國際線出境區 · E1 登機門對面",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      568,
      850
     ],
     "rules": [
      [
       "商務艙",
       "單憑機票限本人"
      ]
     ]
    },
    {
     "code": "IST",
     "name": "Turkish Airlines Lounge Miles&Smiles",
     "kind": "夥伴",
     "area": "國際線出境區 · C1 登機門對面",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      568,
      850
     ],
     "rules": [
      [
       "ANA 鑽石、白金、Super Flyers 或星空聯盟金卡",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "IST",
     "name": "iGA Pop Up Lounge",
     "kind": "合約",
     "area": "國際線出境區 · A6 登機門對面",
     "access": "搭乘全日空自營國際線由本站出發，以下按入場資格分列。",
     "guest": "依入場資格。",
     "links": [
      568,
      852
     ],
     "rules": [
      [
       "豪華經濟艙",
       "單憑機票限本人"
      ]
     ]
    }
   ]
  },
  "JL": {
   "guide": 115,
   "stations": [
    {
     "code": "TPE",
     "area": "第二航廈 · 國際線出境管制區 4 樓",
     "name": "中華航空貴賓室 梅苑",
     "kind": "夥伴",
     "access": "搭乘日航自營 JL 班號的頭等艙、商務艙、豪經艙或經濟艙 Flex Y，亦開放合格會員。",
     "guest": "JMB 鑽石、藍寶石、JGC Premier 或 JGC 會員可攜 1 位",
     "note": "適用會員可另使用貴賓室券邀請第 2、3 位同行者。",
     "links": [
      116,
      460,
      461
     ]
    },
    {
     "code": "TSA",
     "area": "第一航廈 · 國際線出境管制區 3 樓",
     "name": "航空公司聯合貴賓室 Airlines VIP Lounge",
     "kind": "合約",
     "access": "搭乘日航自營國際線從台北松山出發，依會員身分或機票資格入場。",
     "guest": "JMB Diamond、JGC Premier、JMB Sapphire 或 JAL Global Club 會員可帶 1 位同行者。",
     "links": [
      402,
      400,
      403
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier",
       "本人及 1 位同行者"
      ],
      [
       "JMB Sapphire、JAL Global Club",
       "本人及 1 位同行者"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙、豪華經濟艙",
       "憑艙等限本人"
      ],
      [
       "經濟艙 Flex Y",
       "憑此票價限本人"
      ]
     ],
     "note": "艙等依當班機型提供。一般經濟艙票不含此禮遇。共掛他航執飛時，請查實際承運航空公司的安排。"
    },
    {
     "code": "TSA",
     "area": "第一航廈 · 國際線出境管制區 3 樓",
     "name": "環亞機場貴賓室 Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘日航自營國際線從台北松山出發，依會員身分或機票資格入場。",
     "guest": "JMB Diamond、JGC Premier、JMB Sapphire 或 JAL Global Club 會員可帶 1 位同行者。",
     "links": [
      402,
      401,
      403
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier",
       "本人及 1 位同行者"
      ],
      [
       "JMB Sapphire、JAL Global Club",
       "本人及 1 位同行者"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙、豪華經濟艙",
       "憑艙等限本人"
      ],
      [
       "經濟艙 Flex Y",
       "憑此票價限本人"
      ]
     ],
     "note": "艙等依當班機型提供。一般經濟艙票不含此禮遇。共掛他航執飛時，請查實際承運航空公司的安排。"
    },
    {
     "code": "SIN",
     "area": "T1 · 國際線出境查驗後，往 Marhaba Lounge 指標前行",
     "name": "Marhaba Lounge",
     "kind": "合約",
     "access": "搭乘日航自營 JL 班號的頭等艙、商務艙、豪經艙或經濟艙 Flex Y，亦開放合格會員。",
     "guest": "JMB 鑽石、藍寶石、JGC Premier 或 JGC 會員可攜 1 位",
     "note": "機場升等至豪經艙不適用。適用會員可另使用貴賓室券邀請第 2、3 位同行者。",
     "links": [
      117,
      896
     ]
    },
    {
     "code": "BKK",
     "area": "主航廈 · 出境查驗後下至 3 樓",
     "name": "Sakura Lounge",
     "kind": "自營",
     "access": "搭乘日航自營 JL 班號的頭等艙、商務艙、豪經艙或經濟艙 Flex Y，亦開放合格會員。",
     "guest": "JMB 鑽石、藍寶石、JGC Premier 或 JGC 會員可攜 1 位",
     "note": "上午從 JL708 起飛前 2 小時 30 分開放至 JL32 起飛，晚間從 JL34 起飛前 3 小時開放至 JL728 起飛。客滿時可能改派其他館。機場當日升等豪經艙不適用。合格會員可另以貴賓室券邀請第 2、3 位同行者。",
     "links": [
      118,
      895,
      120
     ]
    },
    {
     "code": "NRT",
     "kind": "自營",
     "guest": "依適用資格",
     "name": "JAL First Class Lounge",
     "area": "T2 · 本館 4 樓",
     "access": "以下為當日日航自營國際線出發的入場資格。",
     "rules": [
      [
       "頭等艙",
       "1 位同班旅客"
      ],
      [
       "JMB Diamond、JGC Premier",
       "1 位同行者"
      ]
     ],
     "links": [
      119,
      120,
      121
     ]
    },
    {
     "code": "NRT",
     "kind": "自營",
     "guest": "依適用資格",
     "name": "Sakura Lounge 櫻花貴賓室",
     "area": "T2 · 本館 3 樓",
     "access": "適用當日日航自營國際線。機場臨時升等豪經艙不適用豪經艙禮遇。",
     "rules": [
      [
       "商務艙、合格豪經艙",
       "僅憑機票限本人"
      ],
      [
       "經濟艙 Flex Y",
       "限本人，首爾、關島航線除外"
      ],
      [
       "JMB Diamond、Sapphire、JGC Premier、JGC",
       "1 位同行者。第 2、3 位可另用貴賓室券"
      ]
     ],
     "links": [
      119,
      120,
      121,
      389
     ]
    },
    {
     "code": "HND",
     "kind": "自營",
     "guest": "依適用資格",
     "name": "JAL First Class Lounge",
     "area": "T3 · 國際線出境區",
     "access": "以下為當日日航自營國際線出發的入場資格。",
     "rules": [
      [
       "頭等艙",
       "1 位同班旅客"
      ],
      [
       "JMB Diamond、JGC Premier",
       "1 位同行者"
      ]
     ],
     "links": [
      122,
      120,
      121
     ]
    },
    {
     "code": "HND",
     "kind": "自營",
     "guest": "依適用資格",
     "name": "Sakura Lounge 櫻花貴賓室",
     "area": "T3 · 本館 4 樓及 Sky View",
     "access": "適用當日日航自營國際線。機場臨時升等豪經艙不適用豪經艙禮遇。",
     "rules": [
      [
       "商務艙、合格豪經艙",
       "僅憑機票限本人"
      ],
      [
       "經濟艙 Flex Y",
       "限本人，首爾、關島航線除外"
      ],
      [
       "JMB Diamond、Sapphire、JGC Premier、JGC",
       "1 位同行者。第 2、3 位可另用貴賓室券"
      ]
     ],
     "links": [
      122,
      120,
      121,
      389
     ]
    },
    {
     "code": "FUK",
     "kind": "合約",
     "name": "Lounge Fukuoka",
     "area": "國際航廈 · 4 樓",
     "access": "福岡機場列為簽約航空。當班可使用的艙等及會員資格以航空公司核發的邀請為準。",
     "guest": "依航空公司當日邀請",
     "links": [
      53
     ]
    },
    {
     "code": "KOJ",
     "area": "國內線出境區",
     "name": "Sakura Lounge 櫻花貴賓室",
     "kind": "自營",
     "access": "搭乘日航集團日本國內線，限當日出發。日本空中通勤（JAC）實際承運時請確認 JL 班號。",
     "guest": "依會員級別",
     "rules": [
      [
       "JMB Diamond、Sapphire、JGC Premier、JGC",
       "1 位，可用券加邀第 2、3 位"
      ],
      [
       "JMB Crystal",
       "本人須用貴賓室券"
      ]
     ],
     "links": [
      123,
      124
     ]
    },
    {
     "code": "KIX",
     "area": "國際線 · 通過 2 樓免稅店區後，由中央搭電扶梯或電梯上 3 樓",
     "name": "KIX Lounge Premium",
     "kind": "合約",
     "access": "搭乘日航自營國際線，艙等以實際航班為準。",
     "guest": "JMB Diamond、JGC Premier、JMB Sapphire 或 JAL Global Club 會員可帶 1 位同行者。",
     "links": [
      404,
      403
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier",
       "本人及 1 位同行者"
      ],
      [
       "JMB Sapphire、JAL Global Club",
       "本人及 1 位同行者"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙、豪華經濟艙",
       "憑艙等限本人"
      ],
      [
       "經濟艙 Flex Y",
       "憑此票價限本人"
      ]
     ],
     "note": "韓國、關島航線不適用 Flex Y 禮遇。JMB elite 或 elite plus 身分本身不含此項入場。上述合資格會員可另以日航貴賓室券邀請第 2、3 位同行者。"
    },
    {
     "code": "NGO",
     "area": "T1 · 國際線出境查驗後，下至 2 樓",
     "name": "Sakura Lounge 櫻花貴賓室",
     "kind": "自營",
     "access": "搭乘日航自營國際線，艙等以實際航班為準。",
     "guest": "JMB Diamond、JGC Premier、JMB Sapphire 或 JAL Global Club 會員可帶 1 位同行者。",
     "links": [
      405,
      403,
      517
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier",
       "本人及 1 位同行者"
      ],
      [
       "JMB Sapphire、JAL Global Club",
       "本人及 1 位同行者"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙、豪華經濟艙",
       "憑艙等限本人"
      ],
      [
       "經濟艙 Flex Y",
       "憑此票價限本人"
      ]
     ],
     "note": "在機場升等豪經艙、共掛他航執飛不適用。上述合資格會員可另以日航貴賓室券邀請第 2、3 位同行者。"
    },
    {
     "code": "HKG",
     "area": "T1 · 北面離境後右轉，7 樓 5 號登機門附近",
     "name": "The Qantas Hong Kong Lounge",
     "kind": "夥伴",
     "access": "搭乘日航自營國際線，艙等以實際航班為準。",
     "guest": "JMB Diamond、JGC Premier、JMB Sapphire 或 JAL Global Club 會員可帶 1 位同行者。",
     "links": [
      406,
      403,
      182,
      12
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier",
       "本人及 1 位同行者"
      ],
      [
       "JMB Sapphire、JAL Global Club",
       "本人及 1 位同行者"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙、豪華經濟艙",
       "憑艙等限本人"
      ],
      [
       "經濟艙 Flex Y",
       "憑此票價限本人"
      ]
     ],
     "note": "在機場升等豪經艙不適用。未滿 18 歲須有成年人陪同。上述合資格會員可另以日航貴賓室券邀請第 2、3 位同行者。"
    },
    {
     "code": "NGO",
     "name": "國內線共用貴賓室 Common Lounge",
     "area": "國內線出境 3 樓 · 通過出發閘口後左側",
     "kind": "合約",
     "access": "搭乘日航集團班號的日本國內線，限出發時使用。若為共掛航班，須另查班號與承運航空公司。",
     "guest": "依會員及票種資格",
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位。第 2、3 位須各使用 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "限會員本人使用貴賓室券入場"
      ],
      [
       "日航國際線頭等或商務艙銜接國內線",
       "須符合轉機條件，部分共掛航班除外。同行者另核對資格。"
      ]
     ],
     "links": [
      451,
      124,
      450
     ]
    },
    {
     "code": "KIX",
     "name": "國內線共用貴賓室 Common Lounge",
     "area": "國內線安檢後上 3 樓",
     "kind": "合約",
     "access": "搭乘日航集團班號的日本國內線，限出發時使用。若為共掛航班，須另查班號與承運航空公司。",
     "guest": "依會員及票種資格",
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位。第 2、3 位須各使用 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "限會員本人使用貴賓室券入場"
      ],
      [
       "日航國際線頭等或商務艙銜接國內線",
       "須符合轉機條件，部分共掛航班除外。同行者另核對資格。"
      ]
     ],
     "links": [
      452,
      124,
      450
     ]
    },
    {
     "code": "CTS",
     "name": "Sakura Lounge 櫻花貴賓室",
     "area": "國內線 3 樓 · 2 樓 12／14 號登機門附近接待處上樓 · 06:30–日航末班起飛",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依會員及票種資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等或商務艙",
       "次日 06:00 前銜接；僅頭等艙可依資格攜伴"
      ],
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位；第 2、3 位各須 1 張貴賓室券"
      ],
      [
       "JMB Crystal",
       "限會員本人憑貴賓室券"
      ],
      [
       "寰宇一家綠寶石或藍寶石",
       "可帶 1 位同行者"
      ]
     ],
     "links": [
      453,
      124,
      450,
      946,
      948,
      949
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。 營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。"
    },
    {
     "code": "FUK",
     "name": "Sakura Lounge 櫻花貴賓室",
     "area": "國內線 2 樓安檢後上 3 樓，接待櫃檯左側 · 06:00–日航末班起飛",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依會員及票種資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等或商務艙",
       "次日 06:00 前銜接；僅頭等艙可依資格攜伴"
      ],
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位；第 2、3 位各須 1 張貴賓室券"
      ],
      [
       "JMB Crystal",
       "限會員本人憑貴賓室券"
      ],
      [
       "寰宇一家綠寶石或藍寶石",
       "可帶 1 位同行者"
      ]
     ],
     "links": [
      454,
      124,
      450,
      946,
      948,
      949
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。 營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。"
    },
    {
     "code": "MYJ",
     "name": "Sakura Lounge 櫻花貴賓室",
     "area": "日本國內線出境區",
     "kind": "自營",
     "access": "搭乘日航集團班號的日本國內線，限出發時使用。若為共掛航班，須另查班號與承運航空公司。",
     "guest": "依會員及票種資格",
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位。第 2、3 位須各使用 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "限會員本人使用貴賓室券入場"
      ],
      [
       "日航國際線頭等或商務艙銜接國內線",
       "須符合轉機條件，部分共掛航班除外。同行者另核對資格。"
      ]
     ],
     "links": [
      455,
      124,
      450
     ]
    },
    {
     "code": "OKA",
     "name": "Sakura Lounge 櫻花貴賓室",
     "area": "國內線出境區 · 06:00–日航末班起飛",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依會員及票種資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等或商務艙",
       "次日 06:00 前銜接；僅頭等艙可依資格攜伴"
      ],
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位；第 2、3 位各須 1 張貴賓室券"
      ],
      [
       "JMB Crystal",
       "限會員本人憑貴賓室券"
      ],
      [
       "寰宇一家綠寶石或藍寶石",
       "可帶 1 位同行者"
      ]
     ],
     "links": [
      457,
      124,
      450,
      946,
      948,
      949
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。 營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。 搭琉球空中通勤 RAC 及 FDA 共掛航班之旅客，不適用。"
    },
    {
     "code": "KMQ",
     "name": "Sakura Lounge 櫻花貴賓室",
     "area": "日本國內線出境區",
     "kind": "自營",
     "access": "搭乘日航集團班號的日本國內線，限出發時使用。若為共掛航班，須另查班號與承運航空公司。",
     "guest": "依會員及票種資格",
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位。第 2、3 位須各使用 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "限會員本人使用貴賓室券入場"
      ],
      [
       "日航國際線頭等或商務艙銜接國內線",
       "須符合轉機條件，部分共掛航班除外。同行者另核對資格。"
      ]
     ],
     "links": [
      458,
      124,
      450
     ]
    },
    {
     "code": "ITM",
     "name": "Sakura Lounge 櫻花貴賓室",
     "area": "國內線 3 樓 · 2 樓入口搭電扶梯 · 06:00–日航末班起飛",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依會員及票種資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等或商務艙",
       "次日 06:00 前銜接；僅頭等艙可依資格攜伴"
      ],
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位；第 2、3 位各須 1 張貴賓室券"
      ],
      [
       "JMB Crystal",
       "限會員本人憑貴賓室券"
      ],
      [
       "寰宇一家綠寶石或藍寶石",
       "可帶 1 位同行者"
      ]
     ],
     "links": [
      459,
      124,
      450,
      946,
      948,
      949
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。 營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。"
    },
    {
     "code": "GRU",
     "area": "T3 國際線 · 出境查驗後搭免稅店對面電扶梯上夾層 · 24 小時",
     "name": "LATAM Lounge",
     "kind": "夥伴",
     "access": "限日本航空銷售、LATAM 自營的合格航班，須具日航寰宇一家綠寶石或藍寶石資格。",
     "guest": "可帶 1 位。",
     "links": [
      707
     ]
    },
    {
     "code": "SCL",
     "area": "T2 國際線 · 安檢後穿過免稅店左轉上 4 樓 · 24 小時",
     "name": "LATAM Premium Lounge",
     "kind": "夥伴",
     "access": "日航寰宇一家綠寶石、藍寶石會員搭乘合格 LATAM 航班。",
     "guest": "依當日邀請資格。",
     "links": [
      439
     ]
    },
    {
     "code": "PEK",
     "area": "T3 · 國際線出境 3 樓",
     "name": "BGS Premium Lounge",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      880,
      879,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ]
    },
    {
     "code": "PVG",
     "area": "T1 · 國際線出境管制區",
     "name": "SAA No.39 Lounge 上海機場 39 號貴賓室",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      882,
      881,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ]
    },
    {
     "code": "SHA",
     "area": "國際線出境 · 安檢後上 4 樓",
     "name": "V01 東方航空貴賓室",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      883,
      878,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ]
    },
    {
     "code": "CAN",
     "area": "T2 · 出境查驗後搭電梯或電扶梯上 4 樓",
     "name": "Premium Lounge",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      885,
      884,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ]
    },
    {
     "code": "DLC",
     "area": "國際線 2 樓 · 安檢後左轉，往 24–28 號登機門方向",
     "name": "First Class Lounge",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      886,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ]
    },
    {
     "code": "TSN",
     "area": "國際線出境區 · 安檢後往樓梯及電梯方向",
     "name": "TBIA First Class Lounge 共用貴賓室",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      887,
      878,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ]
    },
    {
     "code": "GMP",
     "area": "國際航廈 · 出境查驗後左轉，搭電梯或電扶梯上 4 樓",
     "name": "KAL Lounge 大韓航空貴賓室",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      888,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "單憑票種不適用本館"
      ]
     ]
    },
    {
     "code": "HAN",
     "area": "T2 · 國際線出境 4 樓西翼，近 36、37 號登機門",
     "name": "Lac Viet Premium Lounge",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      889,
      875,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ],
     "note": "日航指定三館擇一使用。"
    },
    {
     "code": "HAN",
     "area": "T2 · 國際線出境 4 樓東翼，近 21、22 號登機門",
     "name": "SH Premium Lounge Ha Noi 2",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      889,
      862,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ],
     "note": "日航指定三館擇一使用。"
    },
    {
     "code": "HAN",
     "area": "T2 · 國際線出境 4 樓西翼，近 37 號登機門",
     "name": "SH Premium Lounge Ha Noi 3",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      889,
      863,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ],
     "note": "日航指定三館擇一使用。"
    },
    {
     "code": "KUL",
     "area": "T1 · 通過出境查驗後，搭機場電車前往衛星大樓",
     "name": "Malaysia Airlines Golden Lounge Satellite",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      890,
      878,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ],
     "note": "日航貴賓室券可用於 Golden Lounge 商務艙區，不適用 Platinum 館。"
    },
    {
     "code": "MNL",
     "area": "T3 · 通過 3 樓出境查驗及安檢後上 4 樓",
     "name": "First Meridian Lounge",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      891,
      878,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ]
    },
    {
     "code": "SGN",
     "area": "國際線 · 出境查驗及安檢後搭電梯上 3 樓",
     "name": "Le Saigonnais Business Lounge",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      892,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ]
    },
    {
     "code": "SGN",
     "area": "國際線 · 出境查驗及安檢後搭電梯下至 1 樓",
     "name": "Apricot Business Lounge",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      892,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ]
    },
    {
     "code": "CGK",
     "area": "國際線 · 出境查驗後右轉，搭電扶梯往夾層",
     "name": "Garuda Indonesia Lounge",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      894,
      893,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "單憑票種不適用本館"
      ]
     ],
     "note": "搭豪經艙或經濟艙 Flex Y，請依票種資格改往 Saphire–Plaza Premium Lounge。"
    },
    {
     "code": "CGK",
     "area": "國際線 · 出境查驗後右轉，搭電扶梯往 2 樓",
     "name": "Saphire–Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘日航自營、掛 JL 班號的國際線出境，依當班實際提供的艙等或會籍入場。",
     "guest": "依艙等或會籍",
     "links": [
      893,
      120,
      121
     ],
     "rules": [
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 人。第 2、3 位同行者須各持 1 張日航貴賓室券。"
      ],
      [
       "JMB Crystal",
       "單憑此會籍無法入場"
      ],
      [
       "頭等艙",
       "可帶 1 位同班機旅客"
      ],
      [
       "商務艙",
       "憑艙等限本人"
      ],
      [
       "豪經艙、經濟艙 Flex Y",
       "憑票限本人。機場當日升等豪經艙不適用。"
      ]
     ]
    },
    {
     "code": "HND",
     "area": "T1 · 國內線安檢後 3 樓北翼 · 05:15–日航末班起飛",
     "name": "JAL First Class Lounge（國內線北翼）",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等艙",
       "次日 06:00 前銜接，同行 1 位"
      ],
      [
       "JMB Diamond、JGC Premier",
       "可帶 1 位同行者"
      ],
      [
       "寰宇一家綠寶石",
       "可帶 1 位同行者"
      ]
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。 原 Diamond Premier Lounge 北翼於 2026/10/8 重新開放並更名；南翼暫停營運。 營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。",
     "links": [
      950,
      946,
      948,
      949
     ]
    },
    {
     "code": "HND",
     "area": "T1 · 國內線安檢後 3 樓北翼 · 05:15–日航末班起飛",
     "name": "Sakura Lounge 櫻花貴賓室（國內線北翼）",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等或商務艙",
       "次日 06:00 前銜接；僅頭等艙可依資格攜伴"
      ],
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位；第 2、3 位各須 1 張貴賓室券"
      ],
      [
       "JMB Crystal",
       "限會員本人憑貴賓室券"
      ],
      [
       "寰宇一家綠寶石或藍寶石",
       "可帶 1 位同行者"
      ]
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。 北翼已重新開放。南翼整修期間暫停收費入場。符合資格的會員與機票依當日公告；貴賓室券、扣哩入場可能因擁擠暫停。 營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。",
     "links": [
      951,
      946,
      948,
      949
     ]
    },
    {
     "code": "CTS",
     "area": "國內線 3 樓 · 2 樓 12／14 號登機門附近接待處上樓 · 06:30–日航末班起飛",
     "name": "Diamond Premier Lounge（國內線）",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等艙",
       "次日 06:00 前銜接，同行 1 位"
      ],
      [
       "JMB Diamond、JGC Premier",
       "可帶 1 位同行者"
      ],
      [
       "寰宇一家綠寶石",
       "可帶 1 位同行者"
      ]
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。  營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。",
     "links": [
      953,
      946,
      948,
      949
     ]
    },
    {
     "code": "ITM",
     "area": "國內線 3 樓 · 2 樓入口搭電扶梯 · 06:00–日航末班起飛",
     "name": "Diamond Premier Lounge（國內線）",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等艙",
       "次日 06:00 前銜接，同行 1 位"
      ],
      [
       "JMB Diamond、JGC Premier",
       "可帶 1 位同行者"
      ],
      [
       "寰宇一家綠寶石",
       "可帶 1 位同行者"
      ]
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。  營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。",
     "links": [
      954,
      946,
      948,
      949
     ]
    },
    {
     "code": "FUK",
     "area": "國內線 2 樓安檢後上 3 樓，接待櫃檯右側 · 06:00–日航末班起飛",
     "name": "Diamond Premier Lounge（國內線）",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等艙",
       "次日 06:00 前銜接，同行 1 位"
      ],
      [
       "JMB Diamond、JGC Premier",
       "可帶 1 位同行者"
      ],
      [
       "寰宇一家綠寶石",
       "可帶 1 位同行者"
      ]
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。  營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。",
     "links": [
      955,
      946,
      948,
      949
     ]
    },
    {
     "code": "OKA",
     "area": "國內線出境區 · 06:00–日航末班起飛",
     "name": "Diamond Premier Lounge（國內線）",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等艙",
       "次日 06:00 前銜接，同行 1 位"
      ],
      [
       "JMB Diamond、JGC Premier",
       "可帶 1 位同行者"
      ],
      [
       "寰宇一家綠寶石",
       "可帶 1 位同行者"
      ]
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。  營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。",
     "links": [
      956,
      946,
      948,
      949
     ]
    },
    {
     "code": "NRT",
     "area": "T2 · 國內線本館 3 樓 · 07:00–10:30、13:30–日航末班起飛",
     "name": "Sakura Lounge 櫻花貴賓室（國內線）",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等或商務艙",
       "次日 06:00 前銜接；僅頭等艙可依資格攜伴"
      ],
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位；第 2、3 位各須 1 張貴賓室券"
      ],
      [
       "JMB Crystal",
       "限會員本人憑貴賓室券"
      ],
      [
       "寰宇一家綠寶石或藍寶石",
       "可帶 1 位同行者"
      ]
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。 日航自營航班首班至中午 12:00 起飛的指定旅客，可在接待處以日圓現金 ¥3,000 購買入場；未滿 3 歲免費，不接受信用卡或券。 營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。",
     "links": [
      957,
      946,
      948,
      949
     ]
    },
    {
     "code": "SDJ",
     "area": "國內線出境 2 樓，6 號登機門旁 · 06:20–日航末班起飛",
     "name": "Sakura Lounge 櫻花貴賓室（國內線）",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等或商務艙",
       "次日 06:00 前銜接；僅頭等艙可依資格攜伴"
      ],
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位；第 2、3 位各須 1 張貴賓室券"
      ],
      [
       "JMB Crystal",
       "限會員本人憑貴賓室券"
      ],
      [
       "寰宇一家綠寶石或藍寶石",
       "可帶 1 位同行者"
      ]
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。 FDA 共掛航班除外。 營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。",
     "links": [
      958,
      946,
      948,
      949
     ]
    },
    {
     "code": "HIJ",
     "area": "國內線出發區 · 06:35–日航末班起飛",
     "name": "Sakura Lounge 櫻花貴賓室（國內線）",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等或商務艙",
       "次日 06:00 前銜接；僅頭等艙可依資格攜伴"
      ],
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位；第 2、3 位各須 1 張貴賓室券"
      ],
      [
       "JMB Crystal",
       "限會員本人憑貴賓室券"
      ],
      [
       "寰宇一家綠寶石或藍寶石",
       "可帶 1 位同行者"
      ]
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。  營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。",
     "links": [
      959,
      946,
      948,
      949
     ]
    },
    {
     "code": "OKJ",
     "area": "日本國內線出發區 · 06:15–JL236 起飛、15:15–日航末班起飛",
     "name": "Sakura Lounge 櫻花貴賓室（國內線）",
     "kind": "自營",
     "access": "搭乘合格日航集團日本國內線出發或銜接當班。部分共掛航班除外，請核對班號與實際承運人。",
     "guest": "依機票或會籍資格",
     "rules": [
      [
       "日航國內線頭等艙（含當日銜接）",
       "可帶 1 位同行者"
      ],
      [
       "銜接日航國際線頭等或商務艙",
       "次日 06:00 前銜接；僅頭等艙可依資格攜伴"
      ],
      [
       "JMB Diamond、JGC Premier、JMB Sapphire、JGC",
       "可帶 1 位；第 2、3 位各須 1 張貴賓室券"
      ],
      [
       "JMB Crystal",
       "限會員本人憑貴賓室券"
      ],
      [
       "寰宇一家綠寶石或藍寶石",
       "可帶 1 位同行者"
      ]
     ],
     "note": "國內線未滿 3 歲孩童不計入攜伴人數。聯盟及共掛班號須符合入場條件。  營業時間為日航公布 2026 年 11–12 月表，依當日航班調整。",
     "links": [
      960,
      946,
      948,
      949
     ]
    }
   ]
  },
  "TG": {
   "guide": 125,
   "stations": [
    {
     "code": "BKK",
     "area": "國際線 D 區 3 樓 · D1 登機門附近",
     "name": "Royal First Lounge",
     "kind": "自營",
     "access": "憑當日國際線登機證入場。",
     "guest": "1 位",
     "rules": [
      [
       "泰航或星盟頭等艙",
       "1 位，同日搭乘星盟國際線"
      ],
      [
       "皇家風蘭白金卡",
       "1 位，雙方均須搭泰航國際線"
      ]
     ],
     "links": [
      125
     ]
    },
    {
     "code": "BKK",
     "area": "國際線 D 區 3 樓 · D1 登機門附近",
     "name": "Royal Silk Lounge",
     "kind": "自營",
     "access": "搭乘泰航或星空聯盟成員航班。",
     "guest": "依入場資格",
     "rules": [
      [
       "皇家商務艙或星盟商務艙",
       "僅本人"
      ],
      [
       "皇家風蘭金卡、白金卡或星盟金卡",
       "1 位，同日搭泰航或星盟航班"
      ]
     ],
     "links": [
      125
     ]
    },
    {
     "code": "MNL",
     "area": "T1 · 出境查驗後 9 號登機門附近",
     "name": "Royal Orchid Lounge",
     "kind": "自營",
     "access": "搭乘泰航或星空聯盟成員航班。",
     "guest": "依入場資格",
     "rules": [
      [
       "皇家商務艙或星盟商務艙",
       "僅本人"
      ],
      [
       "皇家風蘭金卡、白金卡或星盟金卡",
       "1 位，同日搭泰航或星盟航班"
      ]
     ],
     "links": [
      125
     ]
    },
    {
     "code": "NGO",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "area": "T1 · 國際線出境區 2 樓，出境查驗後右轉搭專用電梯",
     "access": "中部國際機場列為合作航空公司。僅限航空公司指定旅客，報到時請確認當班入場邀請。",
     "guest": "以當班邀請為準。自行購買入場券或使用信用卡的規定另計。",
     "links": [
      513,
      514
     ]
    },
    {
     "code": "BKK",
     "name": "Royal Silk Lounge（國內線）",
     "kind": "自營",
     "area": "國內線 A 區 2 樓",
     "access": "搭乘泰航或星盟合格出發航班，請依登機區域選館。",
     "guest": "依艙等或卡別。",
     "links": [
      125
     ],
     "rules": [
      [
       "皇家商務艙或星盟商務艙",
       "僅本人"
      ],
      [
       "皇家風蘭金卡、白金卡或星盟金卡",
       "1 位，同日搭泰航或星盟航班"
      ]
     ]
    },
    {
     "code": "BKK",
     "name": "Royal Orchid Lounge（D 區）",
     "kind": "自營",
     "area": "國際線 D 區 3 樓 · D4 登機門附近",
     "access": "搭乘泰航或星盟合格出發航班，請依登機區域選館。",
     "guest": "依艙等或卡別。",
     "links": [
      125
     ],
     "rules": [
      [
       "皇家商務艙或星盟商務艙",
       "僅本人"
      ],
      [
       "皇家風蘭金卡、白金卡或星盟金卡",
       "1 位，同日搭泰航或星盟航班"
      ]
     ],
     "note": "D4 館內分頭等與商務區。頭等區須依邀請，請勿與 D1 的 Royal First Lounge 混淆。"
    },
    {
     "code": "BKK",
     "name": "Royal Orchid Lounge（E 區）",
     "kind": "自營",
     "area": "國際線 E 區 3 樓 · E2 登機門附近",
     "access": "搭乘泰航或星盟合格出發航班，請依登機區域選館。",
     "guest": "依艙等或卡別。",
     "links": [
      125
     ],
     "rules": [
      [
       "皇家商務艙或星盟商務艙",
       "僅本人"
      ],
      [
       "皇家風蘭金卡、白金卡或星盟金卡",
       "1 位，同日搭泰航或星盟航班"
      ]
     ]
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ]
  },
  "VN": {
   "guide": 126,
   "stations": [
    {
     "code": "SYD",
     "area": "T1 出境後 B 區東側，24 號登機門旁、25 與 26 號門對面",
     "name": "SkyTeam Lounge",
     "kind": "聯盟",
     "access": "搭乘越航合格國際線商務艙，或以天合聯盟 Elite Plus 資格入場。",
     "guest": "依當站確認",
     "links": [
      127,
      128,
      126,
      55
     ],
     "note": "週一、三、六 05:30–13:30，其餘日 05:30–12:30。晚間週四、日 18:00–22:00，其餘日 17:30–22:00。"
    },
    {
     "code": "HAN",
     "area": "T2 · 出境安檢後往 22–35 號登機門，從 23 號門對面搭電扶梯至 4 樓",
     "name": "Lotus Lounge（國際線）",
     "kind": "自營",
     "access": "搭越航自營航班，同行者須搭越航或天合聯盟航班。",
     "guest": "依會員資格",
     "links": [
      933,
      126,
      390
     ],
     "rules": [
      [
       "商務艙、付費升等商務艙或 Lotusmiles 金卡",
       "憑艙等或金卡入場，免費攜伴另依資格"
      ],
      [
       "Lotusmiles 白金卡",
       "可帶 1 位"
      ],
      [
       "Lotusmiles 百萬哩會員",
       "可帶 3 位"
      ],
      [
       "另以哩程兌換",
       "同班機每次金卡、白金卡 1 位，百萬哩會員 3 位。須符合指定班號及承運條件。"
      ]
     ],
     "note": "館內另設百萬哩會員、指定貴賓及搭商務艙的白金卡會員專區。"
    },
    {
     "code": "HAN",
     "area": "T1 · 國內線出發區",
     "name": "Lotus Lounge（國內線）",
     "kind": "自營",
     "access": "搭越航自營航班，同行者須搭越航或天合聯盟航班。",
     "guest": "依會員資格",
     "links": [
      935,
      126,
      390
     ],
     "rules": [
      [
       "商務艙、付費升等商務艙或 Lotusmiles 金卡",
       "憑艙等或金卡入場，免費攜伴另依資格"
      ],
      [
       "Lotusmiles 白金卡",
       "可帶 1 位"
      ],
      [
       "Lotusmiles 百萬哩會員",
       "可帶 3 位"
      ],
      [
       "另以哩程兌換",
       "同班機每次金卡、白金卡 1 位，百萬哩會員 3 位。須符合指定班號及承運條件。"
      ]
     ],
     "note": "如獲邀使用 Lotus Premier，請依登機證上的館別前往。"
    },
    {
     "code": "HAN",
     "area": "T1 · 國內線出發區",
     "name": "Lotus Premier Lounge",
     "kind": "自營",
     "access": "搭越航自營航班，同行者須搭越航或天合聯盟航班。",
     "guest": "依會員資格",
     "links": [
      935,
      126
     ],
     "rules": [
      [
       "Lotusmiles 百萬哩會員",
       "可帶 3 位"
      ],
      [
       "商務艙、金卡或白金卡",
       "僅憑艙等或這些卡級請使用一般 Lotus Lounge"
      ]
     ],
     "note": "由 NASCO 營運，另接待越航指定的 VIP、CIP 旅客。"
    },
    {
     "code": "SGN",
     "area": "T2 · 國際出境區",
     "name": "Lotus Lounge（國際線）",
     "kind": "自營",
     "access": "搭越航自營航班，同行者須搭越航或天合聯盟航班。",
     "guest": "依會員資格",
     "links": [
      126,
      390
     ],
     "rules": [
      [
       "商務艙、付費升等商務艙或 Lotusmiles 金卡",
       "憑艙等或金卡入場，免費攜伴另依資格"
      ],
      [
       "Lotusmiles 白金卡",
       "可帶 1 位"
      ],
      [
       "Lotusmiles 百萬哩會員",
       "可帶 3 位"
      ],
      [
       "另以哩程兌換",
       "同班機每次金卡、白金卡 1 位，百萬哩會員 3 位。須符合指定班號及承運條件。"
      ]
     ]
    },
    {
     "code": "SGN",
     "area": "T3 · 4 樓，10 號登機門對面",
     "name": "Lotus Lounge（國內線）",
     "kind": "自營",
     "access": "搭越航自營航班，同行者須搭越航或天合聯盟航班。",
     "guest": "依會員資格",
     "links": [
      934,
      126,
      390
     ],
     "rules": [
      [
       "商務艙、付費升等商務艙或 Lotusmiles 金卡",
       "憑艙等或金卡入場，免費攜伴另依資格"
      ],
      [
       "Lotusmiles 白金卡",
       "可帶 1 位"
      ],
      [
       "另以哩程兌換",
       "同班機每次金卡、白金卡 1 位，百萬哩會員 3 位。須符合指定班號及承運條件。"
      ]
     ],
     "note": "百萬哩會員可使用 13 號登機門對面的 Lotus Premier。"
    },
    {
     "code": "SGN",
     "area": "T3 · 國內線 4 樓，13 號登機門對面",
     "name": "Lotus Premier Lounge",
     "kind": "自營",
     "access": "搭越航自營航班，同行者須搭越航或天合聯盟航班。",
     "guest": "依會員資格",
     "links": [
      934,
      126
     ],
     "rules": [
      [
       "Lotusmiles 百萬哩會員",
       "可帶 3 位"
      ],
      [
       "商務艙、金卡或白金卡",
       "僅憑艙等或這些卡級請使用一般 Lotus Lounge"
      ]
     ],
     "note": "限百萬哩會員及其受邀同行者。"
    },
    {
     "code": "FUK",
     "kind": "合約",
     "name": "Lounge Fukuoka",
     "area": "國際航廈 · 4 樓",
     "access": "福岡機場列為簽約航空。當班可使用的艙等及會員資格以航空公司核發的邀請為準。",
     "guest": "依航空公司當日邀請",
     "links": [
      53
     ]
    },
    {
     "code": "SFO",
     "name": "China Airlines Lounge 華航貴賓室",
     "area": "國際航廈 A 區 · 4 樓 A1 附近",
     "kind": "夥伴",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      129
     ]
    },
    {
     "code": "NGO",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "area": "T1 · 國際線出境區 2 樓，出境查驗後右轉搭專用電梯",
     "access": "中部國際機場列為合作航空公司。僅限航空公司指定旅客，報到時請確認當班入場邀請。",
     "guest": "以當班邀請為準。自行購買入場券或使用信用卡的規定另計。",
     "links": [
      513,
      514
     ]
    },
    {
     "code": "DAD",
     "area": "T2 · 國際線安檢後 2 樓",
     "name": "Lotus Lounge（國際線）",
     "kind": "自營",
     "access": "搭越航自營航班，同行者須搭越航或天合聯盟航班。",
     "guest": "依會員資格",
     "links": [
      936,
      126
     ],
     "rules": [
      [
       "商務艙、付費升等商務艙或 Lotusmiles 金卡",
       "憑艙等或金卡入場，免費攜伴另依資格"
      ],
      [
       "Lotusmiles 白金卡",
       "可帶 1 位"
      ],
      [
       "Lotusmiles 百萬哩會員",
       "可帶 3 位"
      ]
     ]
    },
    {
     "code": "CXR",
     "area": "T2 · 國際線安檢後 2 樓",
     "name": "Lotus Lounge（國際線）",
     "kind": "自營",
     "access": "搭越航自營航班，同行者須搭越航或天合聯盟航班。",
     "guest": "依會員資格",
     "links": [
      937,
      126
     ],
     "rules": [
      [
       "商務艙、付費升等商務艙或 Lotusmiles 金卡",
       "憑艙等或金卡入場，免費攜伴另依資格"
      ],
      [
       "Lotusmiles 白金卡",
       "可帶 1 位"
      ],
      [
       "Lotusmiles 百萬哩會員",
       "可帶 3 位"
      ]
     ]
    }
   ],
   "reviewed": "2026-12-21"
  },
  "PR": {
   "guide": 130,
   "stations": [
    {
     "code": "TPE",
     "area": "報到時請核對預購憑證及指定館別",
     "name": "中華航空貴賓室 China Airlines Dynasty Lounge",
     "kind": "付費",
     "access": "搭乘菲航自營航班，持付費經濟艙或豪經艙機票可預購 myPAL Lounge。",
     "guest": "按人購買",
     "note": "出發前最多使用 3 小時。",
     "links": [
      130,
      466
     ]
    },
    {
     "code": "HKG",
     "area": "",
     "name": "Plaza Premium Lounge",
     "kind": "付費",
     "access": "搭乘菲航自營航班，持付費經濟艙或豪經艙機票可預購 myPAL Lounge。",
     "guest": "按人購買",
     "note": "出發前最多使用 3 小時。",
     "links": [
      130
     ]
    },
    {
     "code": "NRT",
     "area": "",
     "name": "Aspire Lounge",
     "kind": "付費",
     "access": "搭乘菲航自營航班，持付費經濟艙或豪經艙機票可預購 myPAL Lounge。",
     "guest": "按人購買",
     "note": "出發前最多使用 3 小時。",
     "links": [
      130
     ]
    },
    {
     "code": "LAX",
     "area": "",
     "name": "Star Alliance Lounge",
     "kind": "付費",
     "access": "搭乘菲航自營航班，持付費經濟艙或豪經艙機票可預購 myPAL Lounge。",
     "guest": "按人購買",
     "note": "出發前最多使用 3 小時。",
     "links": [
      130
     ]
    },
    {
     "code": "MNL",
     "area": "T1 · 國際線出境區",
     "name": "Mabuhay Lounge（國際線）",
     "kind": "自營",
     "access": "菲航國際線商務艙及符合資格的 Mabuhay Miles 會員，須持當日登機證。",
     "guest": "依卡級及同行航班",
     "links": [
      386,
      131,
      132,
      387,
      130
     ],
     "rules": [
      [
       "Mabuhay Miles Elite",
       "限本人"
      ],
      [
       "Premier Elite",
       "可帶 1 位同班旅客"
      ],
      [
       "Million Miler",
       "可帶 2 位同班旅客"
      ]
     ],
     "note": "Million Miler 專區限該卡級會員及最多 2 位同行者。另有 myPAL Lounge 付費方案，依當班資格及剩餘名額提供。"
    },
    {
     "code": "MNL",
     "area": "T2 · 北翼 7 號登機門附近",
     "name": "Mabuhay Lounge（國內線北翼）",
     "kind": "自營",
     "access": "菲航指定北翼供商務艙、Mabuhay Miles Million Miler／Premier Elite 及符合資格同行者使用，須持當日登機證。",
     "guest": "依卡級，同班機",
     "links": [
      386,
      131,
      132,
      387,
      807,
      466
     ],
     "rules": [
      [
       "Premier Elite",
       "可帶 1 位同班旅客"
      ],
      [
       "Million Miler",
       "可帶 2 位同班旅客"
      ],
      [
       "商務艙同行者",
       "未含於本人艙等或會籍者須另取得入場資格"
      ]
     ],
     "note": "週一、四、六全天。週二、日 00:00–22:00，週三 01:30–23:59，週五 00:00–21:00。依菲航指定館別及當班名額使用。"
    },
    {
     "code": "MNL",
     "area": "T2 · 南翼 10 號登機門附近",
     "name": "Mabuhay Lounge（國內線南翼）",
     "kind": "自營",
     "access": "菲航指定南翼供 Mabuhay Miles Elite、Comfort Class、符合資格的非營收旅客、特殊服務及合作航空旅客與付費使用者，須持當日登機證。",
     "guest": "Elite 限本人；其他同行者依自身資格或付費入場",
     "links": [
      386,
      131,
      132,
      387,
      807,
      466
     ],
     "rules": [
      [
       "Mabuhay Miles Elite",
       "限本人"
      ],
      [
       "myPAL Lounge",
       "標準付費方案 PHP 1,750／人，最早預計起飛前 3 小時入場，依當班資格及名額"
      ]
     ],
     "note": "週二、日全天。週一 00:00–21:00，週三、四、六 00:00–22:00，週五 01:30–23:59。另有 myPAL Lounge 付費方案，依當班資格及剩餘名額提供。"
    },
    {
     "code": "SYD",
     "area": "T1 國際線出境後，50 號登機門前",
     "name": "The House",
     "kind": "付費",
     "access": "搭乘菲航自營航班，持付費經濟艙或豪經艙機票可預購 myPAL Lounge。",
     "guest": "按人購買",
     "note": "出發前最多使用 3 小時。",
     "links": [
      130,
      807,
      593
     ]
    },
    {
     "code": "BKK",
     "area": "",
     "name": "Miracle Lounge",
     "kind": "付費",
     "access": "搭乘菲航自營航班，持付費經濟艙或豪經艙機票可預購 myPAL Lounge。",
     "guest": "按人購買",
     "note": "出發前最多使用 3 小時。",
     "links": [
      130
     ]
    },
    {
     "code": "FUK",
     "kind": "合約",
     "name": "Lounge Fukuoka",
     "area": "國際航廈 · 4 樓",
     "access": "福岡機場列為簽約航空。當班可使用的艙等及會員資格以航空公司核發的邀請為準。",
     "guest": "依航空公司當日邀請",
     "links": [
      53
     ]
    },
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "羽田機場列為合作航空公司。須持該航空公司核發的 TIAT 貴賓室使用券入場。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    },
    {
     "code": "NGO",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "area": "T1 · 國際線出境區 2 樓，出境查驗後右轉搭專用電梯",
     "access": "中部國際機場列為合作航空公司。僅限航空公司指定旅客，報到時請確認當班入場邀請。",
     "guest": "以當班邀請為準。自行購買入場券或使用信用卡的規定另計。",
     "links": [
      513,
      514
     ]
    },
    {
     "code": "MEL",
     "area": "T2 出境後，9、11 號登機門間搭電梯上 3 樓",
     "name": "Marhaba Lounge",
     "kind": "付費",
     "access": "菲航自營航班的合格經濟艙及豪經艙旅客可預購 myPAL Lounge。",
     "guest": "按人購買",
     "links": [
      807,
      819
     ],
     "note": "出發前最多使用 3 小時。請先確認當班可預購。"
    },
    {
     "code": "PER",
     "area": "T1 免稅店後往 54 號登機門方向，右側上樓",
     "name": "Aspire Lounge",
     "kind": "付費",
     "access": "菲航自營航班的合格經濟艙及豪經艙旅客可預購 myPAL Lounge。",
     "guest": "按人購買",
     "links": [
      807,
      575
     ],
     "note": "出發前最多使用 3 小時。請先確認當班可預購。"
    },
    {
     "code": "GUM",
     "area": "西側登機區 7 號登機門對面 · 23:30–翌日 11:30、12:30–17:00",
     "name": "Sagan Bisita Lounge",
     "kind": "付費",
     "access": "菲航自營航班的合格經濟艙及豪經艙旅客可預購 myPAL Lounge。",
     "guest": "按人購買",
     "links": [
      807,
      13
     ],
     "note": "出發前最多使用 3 小時。請先確認當班可預購。"
    },
    {
     "code": "CEB",
     "area": "T1 · 國內線出發區 · 24 小時",
     "name": "Mabuhay Lounge（國內線）",
     "kind": "自營",
     "access": "菲航國內線 Comfort Class 及符合資格的 Mabuhay Miles 會員，須持當日登機證。",
     "guest": "依卡級及同行航班",
     "links": [
      386,
      131,
      132,
      387,
      130
     ],
     "rules": [
      [
       "Mabuhay Miles Elite",
       "限本人"
      ],
      [
       "Premier Elite",
       "可帶 1 位同班旅客"
      ],
      [
       "Million Miler",
       "可帶 2 位同班旅客"
      ]
     ],
     "note": "另有 myPAL Lounge 付費方案，依當班資格及剩餘名額提供。"
    },
    {
     "code": "CEB",
     "area": "T2 · 國際線出境區 · 每日 04:00–08:30",
     "name": "Mabuhay Lounge（國際線）",
     "kind": "自營",
     "access": "菲航國際線商務艙及符合資格的 Mabuhay Miles 會員，須持當日登機證。",
     "guest": "依卡級及同行航班",
     "links": [
      386,
      131,
      132,
      387
     ],
     "rules": [
      [
       "Mabuhay Miles Elite",
       "限本人"
      ],
      [
       "Premier Elite",
       "可帶 1 位同班旅客"
      ],
      [
       "Million Miler",
       "可帶 2 位同班旅客"
      ]
     ]
    },
    {
     "code": "DVO",
     "area": "國內線出發區 · 週五 01:30–22:30，其餘每日 00:15–22:30",
     "name": "Mabuhay Lounge",
     "kind": "自營",
     "access": "菲航國內線 Comfort Class 及符合資格的 Mabuhay Miles 會員，須持當日登機證。",
     "guest": "依卡級及同行航班",
     "links": [
      386,
      131,
      132,
      387,
      130
     ],
     "rules": [
      [
       "Mabuhay Miles Elite",
       "限本人"
      ],
      [
       "Premier Elite",
       "可帶 1 位同班旅客"
      ],
      [
       "Million Miler",
       "可帶 2 位同班旅客"
      ]
     ],
     "note": "另有 myPAL Lounge 付費方案，依當班資格及剩餘名額提供。"
    },
    {
     "code": "ILO",
     "area": "國內線出發區 · 04:00–22:35",
     "name": "Mabuhay Lounge",
     "kind": "自營",
     "access": "菲航國內線 Comfort Class 及符合資格的 Mabuhay Miles 會員，須持當日登機證。",
     "guest": "依卡級及同行航班",
     "links": [
      386,
      131,
      132,
      387,
      130
     ],
     "rules": [
      [
       "Mabuhay Miles Elite",
       "限本人"
      ],
      [
       "Premier Elite",
       "可帶 1 位同班旅客"
      ],
      [
       "Million Miler",
       "可帶 2 位同班旅客"
      ]
     ],
     "note": "另有 myPAL Lounge 付費方案，依當班資格及剩餘名額提供。"
    },
    {
     "code": "BCD",
     "area": "國內線出發區 · 04:00–23:30",
     "name": "Mabuhay Lounge",
     "kind": "自營",
     "access": "菲航國內線 Comfort Class 及符合資格的 Mabuhay Miles 會員，須持當日登機證。",
     "guest": "依卡級及同行航班",
     "links": [
      386,
      131,
      132,
      387,
      130
     ],
     "rules": [
      [
       "Mabuhay Miles Elite",
       "限本人"
      ],
      [
       "Premier Elite",
       "可帶 1 位同班旅客"
      ],
      [
       "Million Miler",
       "可帶 2 位同班旅客"
      ]
     ],
     "note": "另有 myPAL Lounge 付費方案，依當班資格及剩餘名額提供。"
    },
    {
     "code": "CGY",
     "area": "國內線出發區 · 04:00–24:00",
     "name": "Mabuhay Lounge",
     "kind": "自營",
     "access": "菲航國內線 Comfort Class 及符合資格的 Mabuhay Miles 會員，須持當日登機證。",
     "guest": "依卡級及同行航班",
     "links": [
      386,
      131,
      132,
      387
     ],
     "rules": [
      [
       "Mabuhay Miles Elite",
       "限本人"
      ],
      [
       "Premier Elite",
       "可帶 1 位同班旅客"
      ],
      [
       "Million Miler",
       "可帶 2 位同班旅客"
      ]
     ]
    },
    {
     "code": "PPS",
     "area": "國內線出發區 · 05:30–20:00",
     "name": "Mabuhay Lounge",
     "kind": "自營",
     "access": "菲航國內線 Comfort Class 及符合資格的 Mabuhay Miles 會員，須持當日登機證。",
     "guest": "依卡級及同行航班",
     "links": [
      386,
      131,
      132,
      387,
      130
     ],
     "rules": [
      [
       "Mabuhay Miles Elite",
       "限本人"
      ],
      [
       "Premier Elite",
       "可帶 1 位同班旅客"
      ],
      [
       "Million Miler",
       "可帶 2 位同班旅客"
      ]
     ],
     "note": "另有 myPAL Lounge 付費方案，依當班資格及剩餘名額提供。"
    }
   ],
   "reviewed": "2026-12-21"
  },
  "PG": {
   "guide": 134,
   "stations": [
    {
     "code": "BKK",
     "area": "國際線 D 區 3 樓 · D7 登機門對面",
     "name": "Boutique Lounge（國際線）",
     "kind": "自營",
     "access": "搭乘曼谷航空國際線航班，含經濟艙旅客。",
     "guest": "依當站確認",
     "links": [
      134,
      135
     ]
    },
    {
     "code": "BKK",
     "area": "國際線 D 區 3 樓",
     "name": "Blue Ribbon Club Lounge（國際線）",
     "kind": "自營",
     "access": "曼谷航空商務艙可免費入場。FlyerBonus 兌換券限曼谷航空出發航班，成人 4,000 點、2 至 12 歲兒童 2,000 點。Premier 與 Premier Plus 會員須搭乘曼谷航空當日自營出發航班，並出示有效會員卡及登機證。",
     "guest": "Premier Plus 可邀 1 位同班旅客，須一同入場並出示登機證，未滿 2 歲嬰兒不占名額。兌換券一人一券，純商務艙攜伴另查。",
     "links": [
      136,
      391,
      396
     ]
    },
    {
     "code": "BKK",
     "area": "國內線 A 區 2 樓",
     "name": "Boutique Lounge（國內線）",
     "kind": "自營",
     "access": "搭乘曼谷航空國內線航班，含經濟艙旅客。",
     "guest": "依當站確認",
     "links": [
      134,
      135
     ]
    },
    {
     "code": "BKK",
     "area": "國內線 A 區 2 樓",
     "name": "Blue Ribbon Club Lounge（國內線）",
     "kind": "自營",
     "access": "曼谷航空商務艙可免費入場。FlyerBonus 兌換券限曼谷航空出發航班，成人 4,000 點、2 至 12 歲兒童 2,000 點。Premier 與 Premier Plus 會員須搭乘曼谷航空當日自營出發航班，並出示有效會員卡及登機證。",
     "guest": "Premier Plus 可邀 1 位同班旅客，須一同入場並出示登機證，未滿 2 歲嬰兒不占名額。兌換券一人一券，純商務艙攜伴另查。",
     "links": [
      136,
      391,
      396
     ]
    },
    {
     "code": "USM",
     "area": "國際線 6 號登機門 · 出境查驗櫃台旁",
     "name": "Blue Ribbon Club Lounge",
     "kind": "自營",
     "access": "曼谷航空商務艙可免費入場。FlyerBonus 兌換券限曼谷航空出發航班，成人 4,000 點、2 至 12 歲兒童 2,000 點。Premier 與 Premier Plus 會員須搭乘曼谷航空當日自營出發航班，並出示有效會員卡及登機證。",
     "guest": "Premier Plus 可邀 1 位同班旅客，須一同入場並出示登機證，未滿 2 歲嬰兒不占名額。兌換券一人一券，純商務艙攜伴另查。",
     "links": [
      136,
      391,
      396
     ]
    }
   ]
  },
  "6J": {
   "guide": 137,
   "stations": [
    {
     "code": "HND",
     "name": "ANA LOUNGE",
     "kind": "夥伴",
     "area": "T2 國內線 · 北側 60 號門旁、南側 3 樓 62 號門旁",
     "access": "須以全日空 NH 班號預訂、由 Solaseed Air 執飛，並另具 ANA 日本國內線貴賓室資格。",
     "guest": "ANA 鑽石、白金及 Super Flyers 會員可帶同班機 1 人。其他資格另查。",
     "note": "若機票只有 6J 班號，即不適用這項共掛規則。",
     "links": [
      138,
      139,
      140,
      388
     ]
    }
   ]
  },
  "HD": {
   "guide": 137,
   "stations": [
    {
     "code": "HND",
     "name": "ANA LOUNGE",
     "kind": "夥伴",
     "area": "T2 國內線 · 北側 60 號門旁、南側 3 樓 62 號門旁",
     "access": "須以全日空 NH 班號預訂、由 AIRDO 執飛，並另具 ANA 日本國內線貴賓室資格。",
     "guest": "ANA 鑽石、白金及 Super Flyers 會員可帶同班機 1 人。其他資格另查。",
     "note": "若機票只有 HD 班號，即不適用這項共掛規則。",
     "links": [
      138,
      139,
      141,
      388
     ]
    }
   ]
  },
  "JC": {
   "guide": 142,
   "stations": [
    {
     "code": "KOJ",
     "area": "國內線出境區",
     "name": "Sakura Lounge 櫻花貴賓室",
     "kind": "夥伴",
     "access": "搭乘日航集團日本國內線，限當日出發。日本空中通勤（JAC）實際承運時請確認 JL 班號。",
     "guest": "依會員級別",
     "rules": [
      [
       "JMB Diamond、Sapphire、JGC Premier、JGC",
       "1 位，可用券加邀第 2、3 位"
      ],
      [
       "JMB Crystal",
       "本人須用貴賓室券"
      ]
     ],
     "links": [
      123,
      124
     ]
    }
   ]
  },
  "HC": {
   "guide": 142,
   "stations": []
  },
  "GA": {
   "guide": 143,
   "stations": [
    {
     "code": "SIN",
     "area": "T3 · 3 樓 A 區登機門附近",
     "name": "SilverKris Lounge 商務艙區（T3）",
     "kind": "夥伴",
     "access": "搭乘印尼鷹航自營商務艙。",
     "guest": "依當站確認",
     "note": "搭往雅加達、峇里島或泗水的 PPS Club 及 KrisFlyer 菁英金卡商務艙旅客可攜 1 位同班旅客。",
     "links": [
      144,
      145
     ]
    },
    {
     "code": "SIN",
     "area": "T2 · 3 樓 E 區登機門附近",
     "name": "SilverKris Lounge 商務艙區（T2）",
     "kind": "夥伴",
     "access": "搭乘印尼鷹航自營商務艙。",
     "guest": "依當站確認",
     "note": "搭往雅加達、峇里島或泗水的 PPS Club 及 KrisFlyer 菁英金卡商務艙旅客可攜 1 位同班旅客。",
     "links": [
      144,
      145
     ]
    },
    {
     "code": "SIN",
     "area": "",
     "name": "KrisFlyer Gold Lounge",
     "kind": "夥伴",
     "access": "PPS Club、KrisFlyer 菁英金卡搭乘印尼鷹航自營經濟艙或豪經艙前往雅加達、峇里島或泗水。",
     "guest": "1 位，同班機",
     "links": [
      145
     ]
    },
    {
     "code": "CGK",
     "area": "",
     "name": "Garuda Executive Lounge",
     "kind": "自營",
     "access": "下表適用印尼鷹航自營的新加坡航線。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙，僅憑機票",
       "僅本人"
      ],
      [
       "PPS Club、KrisFlyer 菁英金卡",
       "1 位，同班機"
      ]
     ],
     "links": [
      145,
      143,
      399
     ],
     "note": "其他航線也有會籍禮遇。GarudaMiles 白金卡或天合聯盟 Elite Plus 搭印尼鷹航國內線、國際線或合格國際轉機航段，可邀 1 位同班旅客。雅加達、峇里島兩站，白金卡持印尼鷹航機票可於起飛前 4 小時入場。搭其他天合聯盟成員航班則依 Elite Plus 資格，起飛前 3 小時入場。"
    },
    {
     "code": "DPS",
     "area": "",
     "name": "Garuda Executive Lounge",
     "kind": "自營",
     "access": "下表適用印尼鷹航自營的新加坡航線。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙，僅憑機票",
       "僅本人"
      ],
      [
       "PPS Club、KrisFlyer 菁英金卡",
       "1 位，同班機"
      ]
     ],
     "links": [
      145,
      143,
      399
     ],
     "note": "其他航線也有會籍禮遇。GarudaMiles 白金卡或天合聯盟 Elite Plus 搭印尼鷹航國內線、國際線或合格國際轉機航段，可邀 1 位同班旅客。雅加達、峇里島兩站，白金卡持印尼鷹航機票可於起飛前 4 小時入場。搭其他天合聯盟成員航班則依 Elite Plus 資格，起飛前 3 小時入場。"
    },
    {
     "code": "SYD",
     "name": "SkyTeam Lounge",
     "area": "T1 出境後 B 區東側，24 號登機門旁、25 與 26 號門對面",
     "kind": "聯盟",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      55,
      128
     ],
     "note": "週一、三、六 05:30–13:30，其餘日 05:30–12:30。晚間週四、日 18:00–22:00，其餘日 17:30–22:00。"
    },
    {
     "code": "AMS",
     "name": "KLM Crown Lounge 52",
     "area": "非申根區 · E、F 兩區之間",
     "kind": "夥伴",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "rules": [
      [
       "天合聯盟 Elite Plus",
       "1 位同班旅客"
      ]
     ],
     "links": [
      56,
      57
     ]
    },
    {
     "code": "SIN",
     "name": "Marhaba Lounge",
     "area": "T3 · 出境管制區 3 樓",
     "kind": "合約",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      59
     ]
    },
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "羽田機場列為合作航空公司。須持該航空公司核發的 TIAT 貴賓室使用券入場。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    }
   ]
  },
  "MH": {
   "guide": 146,
   "stations": [
    {
     "code": "TPE",
     "area": "第一航廈 · 4 樓，馬航列示 05:00–23:30",
     "name": "China Airlines Lounge 華航貴賓室",
     "kind": "夥伴",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941,
      147
     ]
    },
    {
     "code": "KUL",
     "area": "T1 · 衛星航廈西區 2 樓夾層 · 24 小時",
     "name": "International Golden Lounge",
     "kind": "自營",
     "access": "商務套房、商務艙及 Enrich 白金卡、金卡可免費入場。其他符合資格者可購單次券，共掛票不適用現場購券。",
     "guest": "依艙等、會籍或單次券資格，未滿 2 歲由合格成人陪同免費。",
     "links": [
      146,
      147,
      392,
      393,
      964,
      965,
      966
     ],
     "note": "一般限預定起飛前 3 小時內入場。轉機以後續航班為準，商務套房與 Enrich 白金卡轉機不受此限，抵達可短暫使用一次。不得過夜。 未滿 2 歲由合格成人陪同免費。",
     "rules": [
      [
       "Enrich 主白金卡、金卡",
       "1 位，同班機、同日，須共同登記"
      ],
      [
       "Enrich Platinum Companion 提名白金卡",
       "2026/1/1 起限本人，不可攜伴"
      ],
      [
       "寰宇一家綠寶石、藍寶石",
       "1 位，須搭乘合格寰宇一家航班，不限同班機"
      ],
      [
       "單次入場券",
       "一人一券"
      ]
     ]
    },
    {
     "code": "KUL",
     "area": "T1 · 國際線主航廈 H 區 4 樓夾層 · 05:00–23:59",
     "name": "Regional Golden Lounge",
     "kind": "自營",
     "access": "商務套房、商務艙及 Enrich 白金卡、金卡可免費入場。其他符合資格者可購單次券，共掛票不適用現場購券。",
     "guest": "依艙等、會籍或單次券資格，未滿 2 歲由合格成人陪同免費。",
     "links": [
      146,
      147,
      392,
      393,
      964,
      965,
      966
     ],
     "note": "一般限預定起飛前 3 小時內入場。轉機以後續航班為準，商務套房與 Enrich 白金卡轉機不受此限，抵達可短暫使用一次。不得過夜。 未滿 2 歲由合格成人陪同免費。",
     "rules": [
      [
       "Enrich 主白金卡、金卡",
       "1 位，同班機、同日，須共同登記"
      ],
      [
       "Enrich Platinum Companion 提名白金卡",
       "2026/1/1 起限本人，不可攜伴"
      ],
      [
       "寰宇一家綠寶石、藍寶石",
       "1 位，須搭乘合格寰宇一家航班，不限同班機"
      ],
      [
       "單次入場券",
       "一人一券"
      ]
     ]
    },
    {
     "code": "KUL",
     "area": "T1 國內線主航廈 3 樓 A 登機區 · 05:00–23:59",
     "name": "Domestic Golden Lounge",
     "kind": "自營",
     "access": "限可進入國內線區域的合格旅客，含馬航商務套房、商務艙、Enrich 白金卡及金卡，另可洽購單次券。",
     "guest": "依艙等、會籍或單次券資格，未滿 2 歲由合格成人陪同免費。",
     "links": [
      857,
      392,
      393,
      964,
      965,
      966
     ],
     "note": "一般限預定起飛前 3 小時內入場。轉機以後續航班為準，商務套房與 Enrich 白金卡轉機不受此限，抵達可短暫使用一次。不得過夜。 未滿 2 歲由合格成人陪同免費。",
     "rules": [
      [
       "Enrich 主白金卡、金卡",
       "1 位，同班機、同日，須共同登記"
      ],
      [
       "Enrich Platinum Companion 提名白金卡",
       "2026/1/1 起限本人，不可攜伴"
      ],
      [
       "寰宇一家綠寶石、藍寶石",
       "1 位，須搭乘合格寰宇一家航班，不限同班機"
      ],
      [
       "單次入場券",
       "一人一券"
      ]
     ]
    },
    {
     "code": "ICN",
     "area": "T1 · 4 樓 28 號登機門附近",
     "name": "oneworld Lounge",
     "kind": "聯盟",
     "access": "搭乘馬來西亞航空銷售且自營的航班出發。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙",
       "僅本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位，須搭寰宇一家成員銷售且執飛的航班"
      ]
     ],
     "links": [
      148,
      149,
      941
     ]
    },
    {
     "code": "FUK",
     "area": "國際航廈 4 樓 · 中央免稅店附近",
     "name": "Lounge Fukuoka",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941,
      942,
      53
     ]
    },
    {
     "code": "BKI",
     "area": "主航廈 · 國內線 2 樓 L2A48、L2A49 · 04:00–24:00",
     "name": "Travel Club Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "JHB",
     "area": "航廈 1 樓 · 近 2 號登機門 · 05:00–23:00",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "KCH",
     "area": "國內線出發層 L202A · 04:00–22:30",
     "name": "Travel Club Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "LGK",
     "area": "出發大廳 1 樓，安檢前 · 07:00–22:00",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "PEN",
     "area": "國內線 2 樓 · 近 A1A 登機門 · 06:00–22:00",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "BKK",
     "area": "國際線出境區 3 樓 · 24 小時",
     "name": "Miracle Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "HKT",
     "area": "國際線出境大廳 4 樓 · 06:00–翌日 03:00",
     "name": "The Coral Executive Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "BPN",
     "area": "峇里巴板機場 · 04:00–20:00",
     "name": "Concordia Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "CGK",
     "area": "國際線出境區 1 樓 · 24 小時",
     "name": "Saphire Plaza Premium Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "KNO",
     "area": "出發候機區 · 05:00–21:30",
     "name": "Saphire Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "PKU",
     "area": "航廈地面層 · 06:00–17:00",
     "name": "Blue Sky Premier Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "SUB",
     "area": "T2 · 國際線 1 至 3 號登機門附近夾層 · 04:30–19:30",
     "name": "Concordia Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "YIA",
     "area": "出發航廈 · 07:00–20:00",
     "name": "Concordia Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "MNL",
     "area": "T1 · 西衛星區 9 號登機門旁 · 24 小時",
     "name": "Marhaba Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "KTI",
     "area": "國際線出境區 · 近 G 區登機門 · 06:00–24:00",
     "name": "Plaza Premium First Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "RGN",
     "area": "T1 · 1 樓 · 24 小時",
     "name": "CIP Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "DAD",
     "area": "T2 · 國際線安檢後 · 24 小時",
     "name": "Vanda Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "SGN",
     "area": "國際線出境 2 樓 · 近 17 號登機門 · 24 小時",
     "name": "Jasmine Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "SGN",
     "area": "國際線出境 2 樓 · 近 8 號登機門 · 24 小時",
     "name": "Rose Lounge（原 Le Saigonnais）",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ],
     "note": "與 17 號門附近的 Jasmine 分開，請核對入場邀請。"
    },
    {
     "code": "HAN",
     "area": "T2 · 安檢後東翼 4 樓 · 05:00–翌日 03:00",
     "name": "Song Hong Business Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "SIN",
     "area": "T2 · 3 樓出境轉機大廳 · 24 小時",
     "name": "SATS Premier Lounge",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "PKX",
     "area": "國際線出境查驗後 4 樓 · 06:00–翌日 01:00，依航班調整",
     "name": "中國南方航空國際明珠貴賓室",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "PVG",
     "area": "T2 · 國際線，馬航旅客適用時段 06:00–23:00",
     "name": "77 中國東方航空貴賓室",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "XMN",
     "area": "T3 · 出發層 · 07:00–21:00",
     "name": "廈門機場 T3 頭等艙貴賓室",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "SZX",
     "area": "T3 · 國際線 308、309 號登機門對面 · 24 小時",
     "name": "深圳機場國際 VIP 貴賓室",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "CSX",
     "area": "T2 · 國際線 3 樓，近 46 號登機門 · 08:00 至末班",
     "name": "18 號頭等及商務艙貴賓室",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941
     ]
    },
    {
     "code": "NRT",
     "area": "T2 · 本館 4 樓 · 07:30–22:00",
     "name": "JAL First Class Lounge",
     "kind": "聯盟",
     "access": "持寰宇一家綠寶石會籍，搭聯盟成員銷售且執飛的合格航班。單憑商務艙機票請至櫻花館。",
     "guest": "綠寶石可帶 1 位同樣搭乘寰宇一家成員銷售且執飛航班的旅客。",
     "links": [
      941,
      942,
      943,
      944
     ]
    },
    {
     "code": "NRT",
     "area": "T2 · 本館 3 樓 · 07:30–22:00",
     "name": "JAL Sakura Lounge 櫻花貴賓室",
     "kind": "聯盟",
     "access": "搭馬航銷售及執飛的合格航班，依艙等或聯盟會籍入場。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941,
      942,
      943,
      944
     ],
     "rules": [
      [
       "商務艙",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可帶 1 位搭聯盟成員銷售且執飛航班的旅客"
      ]
     ]
    },
    {
     "code": "KIX",
     "area": "T1 · 國際線出境區 3 樓 · 06:30–翌日 00:30",
     "name": "KIX Lounge Premium",
     "kind": "合約",
     "access": "限馬航指定的 Premium 館旅客。請核對當班邀請上的館名，商務艙機票本身不保證可使用本館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941,
      942
     ]
    },
    {
     "code": "KIX",
     "area": "T1 · 國際線出境區 3 樓",
     "name": "KIX Lounge Kansai",
     "kind": "合約",
     "access": "馬航商務艙、商務套房或 Enrich 金卡、白金卡旅客，須依當班邀請使用指定合作館。",
     "guest": "依當班邀請及會籍確認攜伴。吉隆坡 Golden Lounge 的單次券不適用。",
     "links": [
      941,
      942
     ],
     "note": "與同樓層的 Premium 分館適用資格不同。"
    }
   ],
   "reviewed": "2026-12-21"
  },
  "UL": {
   "guide": 150,
   "stations": [
    {
     "code": "ICN",
     "area": "T1 · 4 樓 28 號登機門附近",
     "name": "oneworld Lounge",
     "kind": "聯盟",
     "access": "搭乘斯里蘭卡航空銷售且自營的航班出發。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙",
       "僅本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位，須搭寰宇一家成員銷售且執飛的航班"
      ]
     ],
     "links": [
      148,
      149
     ]
    },
    {
     "code": "CMB",
     "area": "出境大廳 1 樓",
     "name": "Serendib Lounge",
     "kind": "自營",
     "access": "斯里蘭卡航空指定高階會員及符合資格的高艙等旅客。",
     "guest": "依當站確認",
     "links": [
      151
     ]
    }
   ]
  },
  "AI": {
   "guide": 152,
   "stations": [
    {
     "code": "BLR",
     "area": "T2 國內線安檢後 4 樓 · 24 小時",
     "name": "Air India Lounge",
     "kind": "自營",
     "access": "印度航空頭等艙、商務艙及不限艙等的 Maharaja Club 白金卡、金卡會員。",
     "guest": "Maharaja Club 白金卡、金卡搭乘印度航空銷售且執飛的合格航班可帶 1 位同班機旅客。",
     "links": [
      859,
      152
     ]
    },
    {
     "code": "BLR",
     "area": "T2 國際線出境及安檢後 3 樓 · 24 小時",
     "name": "080 International Lounge",
     "kind": "合約",
     "access": "印度航空頭等艙、商務艙及不限艙等的 Maharaja Club 白金卡、金卡會員。",
     "guest": "Maharaja Club 白金卡、金卡搭乘印度航空銷售且執飛的合格航班可帶 1 位同班機旅客。",
     "links": [
      859,
      152
     ]
    },
    {
     "code": "DEL",
     "area": "T3 國際線 · 免稅區上方夾層 · 24 小時",
     "name": "The Maharaja Lounge",
     "kind": "自營",
     "access": "印度航空頭等艙、商務艙、Maharaja Club 金卡及白金卡、符合資格的星盟金卡。",
     "guest": "依當站確認",
     "note": "設有商務艙及頭等艙專區。",
     "links": [
      153,
      152,
      858
     ]
    },
    {
     "code": "DEL",
     "area": "T3 國內線 2 樓，出口前美食街附近 · 24 小時",
     "name": "Air India Lounge",
     "kind": "自營",
     "access": "印度航空頭等艙、商務艙及不限艙等的 Maharaja Club 白金卡、金卡會員。",
     "guest": "Maharaja Club 白金卡、金卡搭乘印度航空銷售且執飛的合格航班可帶 1 位同班機旅客。",
     "links": [
      858,
      152
     ]
    },
    {
     "code": "DEL",
     "area": "T2 安檢後，走樓梯或搭電梯到夾層 · 24 小時",
     "name": "Encalm Lounge",
     "kind": "合約",
     "access": "印度航空頭等艙、商務艙及不限艙等的 Maharaja Club 白金卡、金卡會員。",
     "guest": "Maharaja Club 白金卡、金卡搭乘印度航空銷售且執飛的合格航班可帶 1 位同班機旅客。",
     "links": [
      858,
      152
     ]
    },
    {
     "code": "BKK",
     "area": "國際線 D 區 3 樓 · D1 登機門附近",
     "name": "Royal Silk Lounge",
     "kind": "夥伴",
     "access": "搭乘印度航空銷售且自營的航班出發。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙",
       "僅本人"
      ],
      [
       "Maharaja Club 金卡、白金卡持星盟金卡",
       "1 位，同班機"
      ]
     ],
     "links": [
      152,
      154
     ]
    },
    {
     "code": "SIN",
     "area": "T2、T3",
     "name": "KrisFlyer Gold Lounge",
     "kind": "夥伴",
     "access": "Maharaja Club 金卡、白金卡持星盟金卡，搭乘印度航空銷售且自營的經濟艙或豪經艙。",
     "guest": "1 位，同班機",
     "links": [
      152,
      155
     ]
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ]
  },
  "NZ": {
   "guide": 156,
   "stations": [
    {
     "code": "TPE",
     "area": "T2 · 出境 4 樓",
     "name": "長榮 The Infinity",
     "kind": "夥伴",
     "access": "持紐航商務艙登機證出發。",
     "guest": "僅本人",
     "note": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "links": [
      156,
      157,
      20
     ]
    },
    {
     "code": "TPE",
     "area": "T2 · 出境 4 樓",
     "name": "長榮 The Star",
     "kind": "夥伴",
     "access": "Koru Gold、Platinum 或 Black 會員搭乘紐航出發。",
     "guest": "1 人，須同班",
     "note": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "links": [
      156,
      157,
      22
     ]
    },
    {
     "code": "TPE",
     "area": "T2 · 出境 4 樓",
     "name": "長榮 The Club",
     "kind": "夥伴",
     "access": "限搭乘紐航自營航班的指定會籍。",
     "guest": "依會籍",
     "note": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "rules": [
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "1 人，須同班"
      ],
      [
       "Koru Family Nominee",
       "僅本人"
      ]
     ],
     "links": [
      156,
      157,
      27
     ]
    },
    {
     "code": "HKG",
     "area": "",
     "name": "國泰航空商務艙貴賓室",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club 及各類 Nominee",
       "此項合作禮遇不適用"
      ]
     ],
     "note": "紐航官網亦列入國泰執飛的 NZ49xx 航班。限紐航自營的會員禮遇仍依表列限制辦理。"
    },
    {
     "code": "HKG",
     "area": "T1 · 6 樓，5 號登機門附近",
     "name": "新加坡航空 SilverKris Lounge",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156,
      12
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航自營，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ],
     "note": "紐航官網亦列入國泰執飛的 NZ49xx 航班。限紐航自營的會員禮遇仍依表列限制辦理。"
    },
    {
     "code": "NRT",
     "area": "T1 · 第 4 衛星廊",
     "name": "土耳其航空貴賓室",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航自營，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ]
    },
    {
     "code": "LAX",
     "area": "湯姆布萊德利國際航廈",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "搭 NZ 班號且由紐航或聯航執飛，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "搭 NZ 班號且由紐航或聯航執飛，限本人"
      ]
     ]
    },
    {
     "code": "YVR",
     "area": "國際出發區",
     "name": "加航 Maple Leaf Lounge",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航自營，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ]
    },
    {
     "code": "PVG",
     "area": "",
     "name": "中國國際航空商務艙貴賓室",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航自營，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ]
    },
    {
     "code": "JFK",
     "area": "T1",
     "name": "漢莎航空貴賓室",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航自營，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ]
    },
    {
     "code": "DPS",
     "area": "",
     "name": "Tujuwan Lounge",
     "kind": "合約",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航自營，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ]
    },
    {
     "code": "NRT",
     "area": "T1 · 日本國際線出境區",
     "name": "ANA Lounge",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SIN",
     "area": "T3",
     "name": "新加坡航空 SilverKris Lounge",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Platinum、Black",
       "自新加坡搭紐航或新航往紐西蘭，限本人。其他航線請查 KrisFlyer Gold Lounge。"
      ]
     ]
    },
    {
     "code": "SIN",
     "area": "T3",
     "name": "新加坡航空 KrisFlyer Gold Lounge",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位同班機旅客"
      ],
      [
       "Koru Platinum、Black",
       "搭乘適用航線，改用本館時請核對當班攜伴資格。"
      ]
     ]
    },
    {
     "code": "SIN",
     "area": "T3",
     "name": "SATS Premier Lounge",
     "kind": "合約",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限本人"
      ]
     ],
     "note": "限紐航開票、NZ 班號，搭紐航或新航自新加坡前往紐西蘭。"
    },
    {
     "code": "SFO",
     "area": "",
     "name": "United Polaris Lounge",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ]
     ],
     "note": "Koru Gold、Platinum、Black 另查 United Club。Koru Club 及 Nominee 請在報到櫃檯確認餐飲券。"
    },
    {
     "code": "ADL",
     "area": "國內線出發層，22 號登機門對面",
     "name": "Qantas Club",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156,
      744
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航自營，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ]
    },
    {
     "code": "APW",
     "area": "國際線出境後，3、4 號登機門附近",
     "name": "Faleolo Airport Lounge",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156,
      783
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club 及各類 Nominee",
       "此項合作禮遇不適用"
      ]
     ]
    },
    {
     "code": "PEK",
     "area": "北京首都機場",
     "name": "中國國際航空商務艙貴賓室",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club 及各類 Nominee",
       "此項合作禮遇不適用"
      ]
     ],
     "note": "亦涵蓋由中國國際航空執飛的合格 NZ3xxx 航班。"
    },
    {
     "code": "OOL",
     "area": "安檢後左側",
     "name": "Qantas Club",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156,
      759
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航自營，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ],
     "note": "限紐航往返澳洲與紐西蘭的航班。"
    },
    {
     "code": "HKG",
     "area": "T1 · 7 樓，60 號登機門附近",
     "name": "United Club",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156,
      12
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club 及各類 Nominee",
       "此項合作禮遇不適用"
      ]
     ],
     "note": "紐航名單涵蓋國泰執飛的 NZ49xx，實際安排依當班邀請。"
    },
    {
     "code": "HNL",
     "area": "檀香山機場",
     "name": "United Club",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航自營，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ]
    },
    {
     "code": "IAH",
     "area": "E 航廈",
     "name": "United Polaris Lounge",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ]
     ],
     "note": "紐航公布本館較早結束服務。出發前請確認當日開放情形。"
    },
    {
     "code": "IAH",
     "area": "E 航廈",
     "name": "United Club",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航自營，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ]
    },
    {
     "code": "LHR",
     "area": "T3 · 安檢後往 10 號登機門，循 Lounge F 指標，05:00–22:00",
     "name": "No1 Lounge Heathrow",
     "kind": "夥伴",
     "access": "Koru Gold、Platinum、Black 會員從倫敦搭乘維珍航空執飛的指定航班。可攜 1 位同班機旅客，須一同入場。",
     "guest": "依票種和會籍",
     "links": [
      621,
      620
     ],
     "rules": [
      [
       "前往舊金山",
       "須為 NZ 班號"
      ],
      [
       "前往洛杉磯",
       "須由紐航開票，並銜接紐航自營航班，可持 VS 班號"
      ]
     ],
     "note": "Koru Club 不適用。搭乘維珍航空執飛的航班無法憑此使用星盟貴賓室。"
    },
    {
     "code": "NOU",
     "area": "出發大廳 2 樓，從免稅品提貨處與酒吧間搭電梯",
     "name": "Salon Hibiscus",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156,
      785
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "搭 NZ 班號且由紐航或 Aircalin 執飛，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ]
    },
    {
     "code": "PPT",
     "area": "法阿機場 T1 國際線安檢後，候機區樓上",
     "name": "Air Tahiti Nui Lounge",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156,
      793
     ],
     "rules": [
      [
       "商務艙機票",
       "限本人"
      ],
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航自營，1 位同班機旅客"
      ],
      [
       "Koru Family Nominee",
       "限紐航自營，僅本人"
      ]
     ]
    },
    {
     "code": "SFO",
     "area": "舊金山機場",
     "name": "United Club",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ]
     ],
     "note": "含聯航執飛的 NZ98xx。Koru Club 及 Nominee 請在報到櫃檯確認餐飲券。"
    },
    {
     "code": "SFO",
     "area": "舊金山機場",
     "name": "Virgin Atlantic Clubhouse",
     "kind": "夥伴",
     "access": "限紐航開票的合格出發航班，起飛前 3 小時內使用。兒童計入攜伴名額，Koru Silver 使用券與 Koru Club 額外攜伴加購不適用。",
     "guest": "依票種和會籍",
     "links": [
      156
     ],
     "rules": [
      [
       "Koru Gold、Platinum、Black",
       "1 位同班機旅客"
      ]
     ],
     "note": "請先確認航班符合維珍航空合作條件。Koru Gold 限搭乘維珍航空執飛的 NZ 班號航班。"
    },
    {
     "code": "SYD",
     "area": "T1 出境後 59 號登機門附近 · 06:00–21:00，配合航班調整",
     "name": "Sydney International Koru Lounge",
     "kind": "自營",
     "access": "限紐航國際線出發的合格旅客。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "視當日空間及會員資格",
     "links": [
      158,
      159,
      128,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位同行者"
      ],
      [
       "Koru Platinum、Black",
       "3 位同行者"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航開票且自營，1 位同行者"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，須有有效使用券並視空位受理"
      ]
     ],
     "note": "雪梨館開放合格轉機旅客。 Gold、Platinum、Black、Koru Club、Platinum Nominee 及 Black Nominee 另可帶至多 3 位 3 至 17 歲兒童，依當日容量辦理。"
    },
    {
     "code": "MEL",
     "area": "國際線出發區",
     "name": "Melbourne International Koru Lounge",
     "kind": "自營",
     "access": "限紐航國際線出發的合格旅客。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "視當日空間及會員資格",
     "links": [
      158,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位同行者"
      ],
      [
       "Koru Platinum、Black",
       "3 位同行者"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航開票且自營，1 位同行者"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，須有有效使用券並視空位受理"
      ]
     ],
     "note": " Gold、Platinum、Black、Koru Club、Platinum Nominee 及 Black Nominee 另可帶至多 3 位 3 至 17 歲兒童，依當日容量辦理。"
    },
    {
     "code": "AKL",
     "area": "國際線出境區 · 整修期間依報到通知分館",
     "name": "Auckland International Koru Lounge",
     "kind": "自營",
     "access": "限紐航國際線出發的合格旅客。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "視當日空間及會員資格",
     "links": [
      158,
      482,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位同行者"
      ],
      [
       "Koru Platinum、Black",
       "3 位同行者"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航開票且自營，1 位同行者"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，須有有效使用券並視空位受理"
      ]
     ],
     "note": "整修預計持續至 2027 年底。整修期間依報到分配使用。Silver 使用券於 05:00–09:00 及 16:00–19:00 受限。合格轉機旅客可使用。 Gold、Platinum、Black、Koru Club、Platinum Nominee 及 Black Nominee 另可帶至多 3 位 3 至 17 歲兒童，依當日容量辦理。"
    },
    {
     "code": "AKL",
     "area": "國際線出境區 2 樓，往登機門方向 · 05:00–10:00、15:30–21:15，限受邀旅客",
     "name": "The Lookout Lounge",
     "kind": "自營",
     "access": "限報到時收到 Air NZ App 或簡訊邀請者。館內無洗手間，可使用航廈 1、2 樓設施。",
     "guest": "視當日空間及會員資格",
     "links": [
      158,
      482,
      792,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位同行者"
      ],
      [
       "Koru Platinum、Black",
       "3 位同行者"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航開票且自營，1 位同行者"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，須有有效使用券並視空位受理"
      ]
     ],
     "note": "整修期間的臨時館，僅於尖峰時段開放。須於機場報到時收到 Air NZ App 或簡訊邀請，銀卡使用券可能受限。 Gold、Platinum、Black、Koru Club、Platinum Nominee 及 Black Nominee 另可帶至多 3 位 3 至 17 歲兒童，依當日容量辦理。"
    },
    {
     "code": "WLG",
     "area": "國際線安檢及護照查驗後，穿過免稅店右轉 · 起飛前 90 分鐘開放",
     "name": "Wellington International Koru Lounge",
     "kind": "自營",
     "access": "限紐航國際線出發的合格旅客。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "視當日空間及會員資格",
     "links": [
      158,
      790,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位同行者"
      ],
      [
       "Koru Platinum、Black",
       "3 位同行者"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航開票且自營，1 位同行者"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，須有有效使用券並視空位受理"
      ]
     ],
     "note": "本館不開放過境使用。 Gold、Platinum、Black、Koru Club、Platinum Nominee 及 Black Nominee 另可帶至多 3 位 3 至 17 歲兒童，依當日容量辦理。"
    },
    {
     "code": "CHC",
     "area": "國際出發區免稅店內 · 起飛前 2 小時 30 分鐘開放",
     "name": "Christchurch International Koru Lounge",
     "kind": "自營",
     "access": "限紐航國際線出發的合格旅客。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "視當日空間及會員資格",
     "links": [
      158,
      791,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位同行者"
      ],
      [
       "Koru Platinum、Black",
       "3 位同行者"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航開票且自營，1 位同行者"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，須有有效使用券並視空位受理"
      ]
     ],
     "note": "本館不開放過境使用。 Gold、Platinum、Black、Koru Club、Platinum Nominee 及 Black Nominee 另可帶至多 3 位 3 至 17 歲兒童，依當日容量辦理。"
    },
    {
     "code": "BNE",
     "area": "國際線出境後，82 號登機門附近夾層 · 紐航班機起飛前 3 小時開放",
     "name": "Brisbane International Koru Lounge",
     "kind": "自營",
     "access": "限紐航國際線出發的合格旅客。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "視當日空間及會員資格",
     "links": [
      158,
      794,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位同行者"
      ],
      [
       "Koru Platinum、Black",
       "3 位同行者"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航開票且自營，1 位同行者"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，須有有效使用券並視空位受理"
      ]
     ],
     "note": " Gold、Platinum、Black、Koru Club、Platinum Nominee 及 Black Nominee 另可帶至多 3 位 3 至 17 歲兒童，依當日容量辦理。"
    },
    {
     "code": "PER",
     "area": "T1 出境後 2 樓，52A 號登機門旁",
     "name": "Perth International Koru Lounge",
     "kind": "自營",
     "access": "限紐航國際線出發的合格旅客。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "視當日空間及會員資格",
     "links": [
      158,
      777,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位同行者"
      ],
      [
       "Koru Platinum、Black",
       "3 位同行者"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航開票且自營，1 位同行者"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，須有有效使用券並視空位受理"
      ]
     ],
     "note": " Gold、Platinum、Black、Koru Club、Platinum Nominee 及 Black Nominee 另可帶至多 3 位 3 至 17 歲兒童，依當日容量辦理。"
    },
    {
     "code": "NAN",
     "area": "楠迪國際線出境區 · 紐航 Koru 館，與斐濟航空 Premier 館分開",
     "name": "Nadi International Koru Lounge",
     "kind": "自營",
     "access": "限紐航國際線出發的合格旅客。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "視當日空間及會員資格",
     "links": [
      158,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位同行者"
      ],
      [
       "Koru Platinum、Black",
       "3 位同行者"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航開票且自營，1 位同行者"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，須有有效使用券並視空位受理"
      ]
     ],
     "note": " Gold、Platinum、Black、Koru Club、Platinum Nominee 及 Black Nominee 另可帶至多 3 位 3 至 17 歲兒童，依當日容量辦理。"
    },
    {
     "code": "RAR",
     "area": "拉洛東加國際線出境區 · 設有淋浴間",
     "name": "Rarotonga International Koru Lounge",
     "kind": "自營",
     "access": "限紐航國際線出發的合格旅客。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "視當日空間及會員資格",
     "links": [
      158,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位同行者"
      ],
      [
       "Koru Platinum、Black",
       "3 位同行者"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "限紐航開票且自營，1 位同行者"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，須有有效使用券並視空位受理"
      ]
     ],
     "note": " Gold、Platinum、Black、Koru Club、Platinum Nominee 及 Black Nominee 另可帶至多 3 位 3 至 17 歲兒童，依當日容量辦理。"
    },
    {
     "code": "AKL",
     "area": "國內航廈 · 國內線出發區",
     "name": "Domestic Koru Lounge · 國內線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      788,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "3 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "WLG",
     "area": "西南指廊 2 樓，13–17 號登機門旁 · 每日首班機前 1 小時至末班機",
     "name": "Domestic Koru Lounge · 國內線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      788,
      789,
      790,
      787
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "3 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "另設 Regional Koru Lounge，位於主航廈 1 樓區域登機門附近，平日開放。機場公告該區域館 12 月 19 日至 1 月 26 日休館，出發前請確認。具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "CHC",
     "area": "國內線出發區 · 每日首班機前 1 小時至末班機",
     "name": "Domestic Koru Lounge · 國內線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      788,
      789,
      791
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "3 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "ZQN",
     "area": "國內線出發區 1 樓 · 每日開放",
     "name": "Domestic Koru Lounge · 國內線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      788,
      789,
      795
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "3 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "AKL",
     "area": "區域線登機門旁 1 樓 · 首班區域線起飛前 1 小時開放",
     "name": "Regional Koru Lounge · 區域線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      787,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "3 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "CHC",
     "area": "地面層 Fly Thru Café 後方，3–14 號登機門旁",
     "name": "Christchurch Regional Express Lounge",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      787,
      789,
      791
     ],
     "rules": [
      [
       "合格旅客",
       "不接受攜伴，3 歲以上兒童也無法入場。2 歲以下幼兒視空位安排。"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，須持有效使用券並視空位受理"
      ]
     ],
     "note": "需要攜伴時，請先確認能否前往一般國內線館。"
    },
    {
     "code": "HLZ",
     "area": "登機門上方樓層",
     "name": "Regional Koru Lounge · 區域線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      787,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "1 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "TRG",
     "area": "區域線候機區",
     "name": "Regional Koru Lounge · 區域線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      787,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "1 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "NPL",
     "area": "航廈地面層",
     "name": "Regional Koru Lounge · 區域線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      787,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "1 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "NPE",
     "area": "航廈 1 樓",
     "name": "Regional Koru Lounge · 區域線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      787,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "1 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "PMR",
     "area": "航廈 1 樓 · 預計 2027 年 2 月起整修",
     "name": "Regional Koru Lounge · 區域線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      787,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "1 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "新館預計於 2027 年中開放，施工期間替代安排請查紐航公告。具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "NSN",
     "area": "報到區上方夾層",
     "name": "Regional Koru Lounge · 區域線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      787,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "1 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "DUD",
     "area": "區域線候機區",
     "name": "Regional Koru Lounge · 區域線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      787,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "1 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    },
    {
     "code": "IVC",
     "area": "登機門旁 · 首班機前 1 小時至末班機，噴射機執飛日另有安檢",
     "name": "Regional Koru Lounge · 區域線",
     "kind": "自營",
     "access": "限紐航合格國內線，最早於起飛前 4 小時入場。同張 086 聯程機票銜接紐航國際線 Business Premier，且出發航段為 NZ 班號並由紐航執飛，亦可憑票使用。",
     "guest": "依下列資格",
     "links": [
      787,
      789
     ],
     "rules": [
      [
       "Koru Gold",
       "1 位"
      ],
      [
       "Koru Platinum、Black",
       "1 位"
      ],
      [
       "Koru Club、Platinum Nominee、Black Nominee",
       "須紐航開票且自營，可帶 1 位"
      ],
      [
       "Koru Family Nominee",
       "限紐航開票且自營，僅本人"
      ],
      [
       "Koru Silver",
       "限紐航開票且自營，每年 2 張單次券，視空位受理"
      ]
     ],
     "note": "有噴射機航班當天，09:30–10:00 間因安檢短暫關閉。已入館旅客需離場，再次安檢後才能返回。具攜伴資格的會員另可帶最多 3 位 3 至 17 歲兒童。同行者須搭乘紐航自營國內線並同時入場，2 歲以下幼兒依空位安排。"
    }
   ]
  },
  "JQ": {
   "guide": 160,
   "stations": [
    {
     "code": "SIN",
     "area": "T1 · 出境後左轉搭手扶梯",
     "name": "Qantas Singapore International Lounge",
     "kind": "夥伴",
     "access": "商務艙搭配 Max 套票，搭乘 JQ 或 QF 班號國際線出發。",
     "guest": "依當站確認",
     "note": "自開放報到起至開始登機前使用。",
     "links": [
      160
     ]
    },
    {
     "code": "DPS",
     "area": "3 樓搭電梯至夾層",
     "name": "Premier Lounge",
     "kind": "合約",
     "access": "商務艙搭配 Max 套票，搭乘 JQ 或 QF 班號國際線出發。",
     "guest": "依當站確認",
     "note": "自開放報到起至開始登機前使用。",
     "links": [
      160
     ]
    },
    {
     "code": "BKK",
     "area": "國際線 F 區 3 樓 · F2 附近",
     "name": "Air France–KLM Lounge",
     "kind": "夥伴",
     "access": "商務艙搭配 Max 套票，搭乘 JQ 或 QF 班號國際線出發。",
     "guest": "依當站確認",
     "note": "自開放報到起至開始登機前使用。",
     "links": [
      160
     ]
    },
    {
     "code": "HKT",
     "area": "國際出發區 4 樓",
     "name": "The Coral Executive Lounge",
     "kind": "合約",
     "access": "商務艙搭配 Max 套票，搭乘 JQ 或 QF 班號國際線出發。",
     "guest": "依當站確認",
     "note": "自開放報到起至開始登機前使用。",
     "links": [
      160
     ]
    },
    {
     "code": "ICN",
     "area": "T1 · 28 號登機門附近",
     "name": "oneworld Lounge",
     "kind": "聯盟",
     "access": "商務艙搭配 Max 套票，搭乘 JQ 或 QF 班號國際線出發。",
     "guest": "依當站確認",
     "note": "自開放報到起至開始登機前使用。",
     "links": [
      160
     ]
    },
    {
     "code": "OOL",
     "area": "安檢後左側",
     "name": "Gold Coast Qantas Club",
     "kind": "夥伴",
     "access": "限國際線商務艙搭配 Max 套票，搭乘 JQ 或 QF 班號的合格班機。",
     "guest": "套票權益限合格旅客，攜伴另依會籍。",
     "links": [
      160,
      759
     ],
     "note": "自開放報到至開始登機。抵達或轉機續程未購買此套票時無法使用。"
    },
    {
     "code": "MEL",
     "area": "T2 出境後 1 樓，從出發大廳進入",
     "name": "Qantas International Lounge",
     "kind": "夥伴",
     "access": "限國際線商務艙搭配 Max 套票，搭乘 JQ 或 QF 班號的合格班機。",
     "guest": "套票權益限合格旅客，攜伴另依會籍。",
     "links": [
      160,
      774
     ],
     "note": "自開放報到至開始登機。抵達或轉機續程未購買此套票時無法使用。"
    },
    {
     "code": "SYD",
     "area": "T1 出境後從 3 樓出發層搭電扶梯",
     "name": "Qantas Sydney International Lounge",
     "kind": "夥伴",
     "access": "限國際線商務艙搭配 Max 套票，搭乘 JQ 或 QF 班號的合格班機。",
     "guest": "套票權益限合格旅客，攜伴另依會籍。",
     "links": [
      160,
      191
     ],
     "note": "自開放報到至開始登機。抵達或轉機續程未購買此套票時無法使用。"
    }
   ]
  },
  "AC": {
   "guide": 161,
   "stations": [
    {
     "code": "LHR",
     "area": "T2B",
     "name": "Air Canada Maple Leaf Lounge",
     "kind": "自營",
     "access": "星空聯盟金卡搭乘加航出發，須出示會員卡及當日有效機票或登機證。",
     "guest": "免費 1 人，須同班",
     "links": [
      161,
      162
     ]
    },
    {
     "code": "FRA",
     "area": "T1 · B 區 3 樓",
     "name": "Air Canada Maple Leaf Lounge",
     "kind": "自營",
     "access": "星空聯盟金卡搭乘加航出發，須出示會員卡及當日有效機票或登機證。",
     "guest": "免費 1 人，須同班",
     "links": [
      161,
      163
     ]
    },
    {
     "code": "LAX",
     "area": "T6",
     "name": "Air Canada Maple Leaf Lounge",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "YYZ",
     "area": "國際出發區 · E77 旁上層",
     "name": "Air Canada Signature Suite",
     "kind": "自營",
     "access": "多倫多國際出發，依開票艙等、承運航空或會籍判斷。",
     "guest": "依下列資格",
     "note": "加航 Signature Class 付費票須原訂 J/C/D/Z/P。Aeroplan 限商務或頭等 Latitude 獎勵票 J/C/D/Z/P/I。R 艙升等、Standard 獎勵票、星盟升等及其他航空公司開立的商務艙獎勵票不適用。",
     "links": [
      661,
      164
     ],
     "rules": [
      [
       "加航自營 Signature Class",
       "飛歐洲、亞洲、南美、澳洲或紐西蘭，符合下列票種限本人"
      ],
      [
       "HON Circle",
       "搭加航、Rouge、Express、漢莎、瑞航、奧航、布魯塞爾航空或 Air Dolomiti 國際線，不限艙等，可攜 1 位同班機旅客及未滿 2 歲幼兒"
      ],
      [
       "漢莎或瑞航國際線頭等艙",
       "可攜 1 位同班機旅客及未滿 2 歲幼兒"
      ],
      [
       "阿聯酋自營頭等艙",
       "憑當日合格機票入場"
      ]
     ]
    },
    {
     "code": "YYZ",
     "area": "T1 · 加拿大國內線出發",
     "name": "Air Canada Maple Leaf Lounge · 國內線",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ],
     "note": "上述 Aeroplan 會員搭乘加航、Rouge 或 Express 抵達時亦可使用此國內線館。"
    },
    {
     "code": "YYZ",
     "area": "T1 · 美國預先清關區",
     "name": "Air Canada Maple Leaf Lounge · 赴美線",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "YYZ",
     "area": "T1 · 非美國線國際出發",
     "name": "Air Canada Maple Leaf Lounge · 國際線",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ],
     "note": "Signature Suite 須另外符合資格。"
    },
    {
     "code": "YYZ",
     "area": "T1 · 國內線 D20 對面，05:00–21:30",
     "name": "Air Canada Café",
     "kind": "自營",
     "access": "限搭乘已確認的加航國內線出發航班。原訂起飛前 3 小時內入場，轉機旅客例外。",
     "guest": "依下列資格",
     "links": [
      649,
      161
     ],
     "rules": [
      [
       "商務艙、Premium Rouge",
       "持當日合格登機證"
      ],
      [
       "Aeroplan 50K、75K、Super Elite 或星盟金卡",
       "須出示會員資格，同行者依 Café 規定入場"
      ]
     ]
    },
    {
     "code": "YVR",
     "area": "國際線楓葉貴賓室 2 樓 · D52 旁",
     "name": "Air Canada Signature Suite",
     "kind": "自營",
     "access": "溫哥華國際出發，依開票艙等、承運航空或會籍判斷。",
     "guest": "依下列資格",
     "note": "加航 Signature Class 付費票須原訂 J/C/D/Z/P。Aeroplan 限商務或頭等 Latitude 獎勵票 J/C/D/Z/P/I。R 艙升等、Standard 獎勵票、星盟升等及其他航空公司開立的商務艙獎勵票不適用。",
     "links": [
      662
     ],
     "rules": [
      [
       "加航自營 Signature Class",
       "飛歐洲、亞洲、南美、澳洲或紐西蘭，符合下列票種限本人"
      ],
      [
       "HON Circle",
       "搭加航、Rouge、Express、漢莎、瑞航、奧航、布魯塞爾航空或 Air Dolomiti 國際線，不限艙等，可攜 1 位同班機旅客及未滿 2 歲幼兒"
      ],
      [
       "漢莎或瑞航國際線頭等艙",
       "可攜 1 位同班機旅客及未滿 2 歲幼兒"
      ]
     ]
    },
    {
     "code": "YVR",
     "area": "加拿大國內線出發區",
     "name": "Air Canada Maple Leaf Lounge · 國內線",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ],
     "note": "上述 Aeroplan 會員搭乘加航、Rouge 或 Express 抵達時亦可使用此國內線館。"
    },
    {
     "code": "YVR",
     "area": "美國預先清關區",
     "name": "Air Canada Maple Leaf Lounge · 赴美線",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "YVR",
     "area": "非美國線國際出發區 · D52 旁，與 Signature Suite 共用入口",
     "name": "Air Canada Maple Leaf Lounge · 國際線",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161,
      164
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ],
     "note": "Signature Suite 須另外符合資格。"
    },
    {
     "code": "YVR",
     "area": "國內線 · C50 附近，05:00–00:00",
     "name": "Air Canada Café",
     "kind": "自營",
     "access": "限搭乘已確認的加航國內線出發航班。原訂起飛前 3 小時內入場，轉機旅客例外。",
     "guest": "依下列資格",
     "links": [
      649,
      161,
      655
     ],
     "rules": [
      [
       "商務艙、Premium Rouge",
       "持當日合格登機證"
      ],
      [
       "Aeroplan 50K、75K、Super Elite 或星盟金卡",
       "須出示會員資格，同行者依 Café 規定入場"
      ]
     ]
    },
    {
     "code": "LHR",
     "area": "T2 · 領取行李後出管制區左側",
     "name": "Arrivals Lounge",
     "kind": "合約",
     "access": "搭加航國際線抵達的商務艙旅客或 Super Elite 會員。",
     "guest": "Super Elite 可帶 1 人",
     "links": [
      162
     ]
    },
    {
     "code": "LGA",
     "area": "B 航廈 · 東側指廊",
     "name": "Air Canada Maple Leaf Lounge",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SFO",
     "area": "T2 · 安檢後 4 樓，05:30–19:15",
     "name": "Air Canada Maple Leaf Lounge",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161,
      650,
      473
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "YUL",
     "area": "國內線出發區 · 3–5 號登機門附近",
     "name": "Air Canada Maple Leaf Lounge · 國內線",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161,
      651
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ],
     "note": "上述 Aeroplan 會員搭乘加航、Rouge 或 Express 抵達時亦可使用此國內線館。"
    },
    {
     "code": "YUL",
     "area": "美國預先清關區 · 73 號登機門旁",
     "name": "Air Canada Maple Leaf Lounge · 赴美線",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161,
      652
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "YUL",
     "area": "非美國線國際出發區 · 52 號登機門旁",
     "name": "Air Canada Maple Leaf Lounge · 國際線",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161,
      653
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "YUL",
     "area": "國內線 · 5 號登機門附近，楓葉貴賓室下方",
     "name": "Air Canada Café",
     "kind": "自營",
     "access": "限搭乘已確認的加航國內線出發航班。原訂起飛前 3 小時內入場，轉機旅客例外。",
     "guest": "依下列資格",
     "links": [
      649,
      161,
      656
     ],
     "rules": [
      [
       "商務艙、Premium Rouge",
       "持當日合格登機證"
      ],
      [
       "Aeroplan 50K、75K、Super Elite 或星盟金卡",
       "須出示會員資格，同行者依 Café 規定入場"
      ]
     ]
    },
    {
     "code": "YYC",
     "area": "國內線航廈 · C 指廊安檢後，04:00–翌日 01:00",
     "name": "Air Canada Maple Leaf Lounge · 國內線",
     "kind": "自營",
     "access": "持當日合格的加航或星盟出發登機證。原訂起飛前 3 小時內可進入，轉機旅客可提早使用。",
     "guest": "依下列資格",
     "links": [
      161,
      654
     ],
     "rules": [
      [
       "商務艙或頭等艙",
       "憑合格機票本人入場，同行者另付費"
      ],
      [
       "Aeroplan 50K、75K、Super Elite",
       "可帶伴侶、另 1 位賓客及最多 5 名未滿 25 歲的受扶養子女"
      ],
      [
       "其他星空聯盟金卡",
       "免費帶 1 位同班機旅客"
      ]
     ],
     "note": "上述 Aeroplan 會員搭乘加航、Rouge 或 Express 抵達時亦可使用此國內線館。"
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ]
  },
  "DL": {
   "guide": 165,
   "stations": [
    {
     "code": "TPE",
     "area": "第二航廈 · 3 樓 D4 登機門對面",
     "name": "華航貴賓室 D4",
     "kind": "夥伴",
     "access": "達美官網列為桃園合作站點，適用當日合格國際線 Delta One 旅客。",
     "guest": "依當站確認",
     "note": "請依當日出發航廈及報到時的指定貴賓室入場。",
     "links": [
      165,
      166,
      45,
      48
     ]
    },
    {
     "code": "TPE",
     "area": "第二航廈 · 國際線出境管制區 4 樓",
     "name": "中華航空貴賓室（梅苑）",
     "kind": "夥伴",
     "access": "達美官網列為桃園合作站點，適用當日合格國際線 Delta One 旅客。",
     "guest": "依當站確認",
     "note": "請依當日出發航廈及報到時的指定貴賓室入場。",
     "links": [
      165,
      166,
      460,
      461
     ]
    },
    {
     "code": "TPE",
     "area": "第一航廈 · 國際線出境管制區 4 樓",
     "name": "華航貴賓室（第一航廈）",
     "kind": "夥伴",
     "access": "達美官網列為桃園合作站點，適用當日合格國際線 Delta One 旅客。",
     "guest": "依當站確認",
     "note": "請依當日出發航廈及報到時的指定貴賓室入場。",
     "links": [
      165,
      166,
      48
     ]
    },
    {
     "code": "HND",
     "area": "T3 · 過 114 號登機門及美食街後上 5 樓",
     "name": "Delta Sky Club",
     "kind": "自營",
     "access": "持當日達美國際線 Delta One 機票，或符合 Sky Club 會籍規定。",
     "guest": "依當站確認",
     "links": [
      165,
      167
     ]
    },
    {
     "code": "JFK",
     "area": "T4 · A、B 廊之間，主安檢站旁 · 04:30–23:00",
     "name": "Delta One Lounge",
     "kind": "自營",
     "access": "當日出發或抵達旅客須能進入管制區。搭乘指定夥伴航班時，限當日出發或轉機使用。",
     "guest": "未滿 2 歲兒童免費",
     "note": "單憑美國運通卡或 Sky Club 會籍無法入場。2027 年 1 月 19 日起，Basic Business 不適用。",
     "rules": [
      [
       "達美 Delta One",
       "限本人，未滿 2 歲幼兒免費"
      ],
      [
       "Delta 360° 搭 Delta One 或 Delta First（不含 First Basic）",
       "可攜配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者。每人 100 美元，須搭當日達美自營班機"
      ],
      [
       "指定夥伴艙等",
       "法航 La Première、法航長程商務、荷航商務、大韓頭等或 Prestige、維珍 Upper Class、LATAM Premium Business，同行者須另具資格"
      ]
     ],
     "links": [
      168
     ]
    },
    {
     "code": "JFK",
     "area": "T4 · A8 附近，05:00–22:30",
     "name": "Delta Sky Club · A",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      48,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "JFK",
     "area": "T4 · B31 附近，04:45–23:30",
     "name": "Delta Sky Club · B",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      48,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SEA",
     "area": "A 區 · A11 附近 Sky Club 上層",
     "name": "Delta One Lounge",
     "kind": "自營",
     "access": "當日出發或抵達旅客須能進入管制區。搭乘指定夥伴航班時，限當日出發或轉機使用。",
     "guest": "未滿 2 歲兒童免費",
     "note": "單憑美國運通卡或 Sky Club 會籍無法入場。2027 年 1 月 19 日起，Basic Business 不適用。",
     "rules": [
      [
       "達美 Delta One",
       "限本人，未滿 2 歲幼兒免費"
      ],
      [
       "Delta 360° 搭 Delta One 或 Delta First（不含 First Basic）",
       "可攜配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者。每人 100 美元，須搭當日達美自營班機"
      ],
      [
       "指定夥伴艙等",
       "法航 La Première、法航長程商務、荷航商務、大韓頭等或 Prestige、維珍 Upper Class、LATAM Premium Business，同行者須另具資格"
      ]
     ],
     "links": [
      168
     ]
    },
    {
     "code": "SEA",
     "area": "A 指廊 · A1 附近，04:15–23:35",
     "name": "Delta Sky Club · A1",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      681,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SEA",
     "area": "A 指廊 · A11 附近，05:00–22:30",
     "name": "Delta Sky Club · A11",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      681,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "BOS",
     "area": "E 航廈 · 從 E13 Sky Club 進入",
     "name": "Delta One Lounge",
     "kind": "自營",
     "access": "當日出發或抵達旅客須能進入管制區。搭乘指定夥伴航班時，限當日出發或轉機使用。",
     "guest": "未滿 2 歲兒童免費",
     "note": "本站不接受法航、荷航商務艙，可改查 E 航廈法航館或 A、E 航廈 Sky Club。單憑美國運通卡或 Sky Club 會籍無法入場。2027 年 1 月 19 日起，Basic Business 不適用。",
     "rules": [
      [
       "達美 Delta One",
       "限本人，未滿 2 歲幼兒免費"
      ],
      [
       "Delta 360° 搭 Delta One 或 Delta First（不含 First Basic）",
       "可攜配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者。每人 100 美元，須搭當日達美自營班機"
      ],
      [
       "指定夥伴艙等",
       "法航 La Première、大韓頭等或 Prestige、維珍 Upper Class、LATAM Premium Business，同行者須另具資格"
      ]
     ],
     "links": [
      168
     ]
    },
    {
     "code": "BOS",
     "area": "A 航廈 · 主樓 A6 旁",
     "name": "Delta Sky Club · A6",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      685,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "BOS",
     "area": "A 航廈 · 衛星廊 A18 旁",
     "name": "Delta Sky Club · A18",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      685,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "BOS",
     "area": "E 航廈 · 國際線 E13 旁",
     "name": "Delta Sky Club · E13",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      685,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "LAX",
     "area": "T3 · 美食街對面 · 04:15–23:30",
     "name": "Delta One Lounge",
     "kind": "自營",
     "access": "當日出發或抵達旅客須能進入管制區。搭乘指定夥伴航班時，限當日出發或轉機使用。",
     "guest": "未滿 2 歲兒童免費",
     "note": "單憑美國運通卡或 Sky Club 會籍無法入場。2027 年 1 月 19 日起，Basic Business 不適用。",
     "rules": [
      [
       "達美 Delta One",
       "限本人，未滿 2 歲幼兒免費"
      ],
      [
       "Delta 360° 搭 Delta One 或 Delta First（不含 First Basic）",
       "可攜配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者。每人 100 美元，須搭當日達美自營班機"
      ],
      [
       "指定夥伴艙等",
       "法航 La Première、法航長程商務、荷航商務、大韓頭等或 Prestige、維珍 Upper Class、LATAM Premium Business，同行者須另具資格"
      ]
     ],
     "links": [
      168
     ]
    },
    {
     "code": "LAX",
     "area": "T2 · 夾層 · 初期開放，整修分階段進行",
     "name": "Delta One Lounge",
     "kind": "自營",
     "access": "當日出發或抵達旅客須能進入管制區。搭乘指定夥伴航班時，限當日出發或轉機使用。",
     "guest": "未滿 2 歲兒童免費",
     "note": "T2 已分階段開放。單憑美國運通卡或 Sky Club 會籍無法入場。2027 年 1 月 19 日起，Basic Business 不適用。",
     "rules": [
      [
       "達美 Delta One",
       "限本人，未滿 2 歲幼兒免費"
      ],
      [
       "Delta 360° 搭 Delta One 或 Delta First（不含 First Basic）",
       "可攜配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者。每人 100 美元，須搭當日達美自營班機"
      ],
      [
       "指定夥伴艙等",
       "法航 La Première、法航長程商務、荷航商務、大韓頭等或 Prestige、維珍 Upper Class、LATAM Premium Business，同行者須另具資格"
      ]
     ],
     "links": [
      168
     ]
    },
    {
     "code": "SYD",
     "name": "SkyTeam Lounge",
     "area": "T1 出境後 B 區東側，24 號登機門旁、25 與 26 號門對面",
     "kind": "聯盟",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      55,
      128
     ],
     "note": "週一、三、六 05:30–13:30，其餘日 05:30–12:30。晚間週四、日 18:00–22:00，其餘日 17:30–22:00。"
    },
    {
     "code": "AMS",
     "name": "KLM Crown Lounge 52",
     "area": "非申根區 · E、F 兩區之間",
     "kind": "夥伴",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "rules": [
      [
       "天合聯盟 Elite Plus",
       "1 位同班旅客"
      ]
     ],
     "links": [
      56,
      57
     ]
    },
    {
     "code": "LAX",
     "area": "T3 · Sky Way，04:15–翌日 00:30",
     "name": "Delta Sky Club",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      169,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "羽田機場列為合作航空公司。須持該航空公司核發的 TIAT 貴賓室使用券入場。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    },
    {
     "code": "LGA",
     "area": "C 航廈 · 安檢出口左側，04:45–21:30，週六至 19:30",
     "name": "Delta Sky Club",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      682,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "HNL",
     "area": "主指廊 · F1 對面，06:45–23:15",
     "name": "Delta Sky Club",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      683,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SFO",
     "area": "T1 · 2 樓 C3、C4 附近，04:30–23:30",
     "name": "Delta Sky Club",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      684,
      170,
      51
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SLC",
     "area": "A 指廊 2 樓 · 機場廣場東側，04:45–23:15",
     "name": "Delta Sky Club · A",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      686,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SLC",
     "area": "B 指廊中央 · 05:45–22:30",
     "name": "Delta Sky Club · B",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      686,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "MSP",
     "area": "C12 旁，06:00–22:00",
     "name": "Delta Sky Club · C",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      687,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "MSP",
     "area": "F 指廊入口，04:15–22:15",
     "name": "Delta Sky Club · F／G",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      687,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "MSP",
     "area": "G17、G18 附近，06:00–22:00",
     "name": "Delta Sky Club · G",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      687,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "DTW",
     "area": "The Link 登機層 A38 對面，04:15–22:30",
     "name": "Delta Sky Club · A38",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      688,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "DTW",
     "area": "登機層 A43 對面，07:00–21:00",
     "name": "Delta Sky Club · A43",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      688,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "DTW",
     "area": "快線電車北站 2 樓，A68 對面，06:00–21:00，週六 06:30–12:30",
     "name": "Delta Sky Club · A68",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      688,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "DTW",
     "area": "快線電車南站 2 樓，A18 對面，06:00–21:00，週六 06:30–12:30",
     "name": "Delta Sky Club · A18",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      688,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "DTW",
     "area": "登機層 C9 與 B2 之間，06:00–21:00",
     "name": "Delta Sky Club · B／C",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      688,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "ATL",
     "area": "A 指廊中央 2 樓，05:30–22:30",
     "name": "Delta Sky Club · A",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      689,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "ATL",
     "area": "A17 附近，06:00–22:00",
     "name": "Delta Sky Club · A17",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      689,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "ATL",
     "area": "B18 附近，05:30–22:30",
     "name": "Delta Sky Club · B18",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      689,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ],
     "note": "整修期間維持營業。"
    },
    {
     "code": "ATL",
     "area": "C37 附近，06:45–22:30",
     "name": "Delta Sky Club · C37",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      689,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "ATL",
     "area": "D 指廊中央 D18 附近，06:00–22:00",
     "name": "Delta Sky Club · D18",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      689,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "ATL",
     "area": "E15 對面，06:30–22:30",
     "name": "Delta Sky Club · E15",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      689,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ],
     "note": "整修期間維持營業，洗手間部分暫停使用。"
    },
    {
     "code": "ATL",
     "area": "F 指廊夾層，06:45–00:00",
     "name": "Delta Sky Club · F",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      689,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "ATL",
     "area": "T6 附近，04:30–21:00",
     "name": "Delta Sky Club · T",
     "kind": "自營",
     "access": "持當日合格登機證。美國與加勒比地區間航班不列入此處的國際線資格。信用卡及付費會員另依達美條款。",
     "guest": "依下列資格",
     "links": [
      689,
      170
     ],
     "rules": [
      [
       "當日 Delta One",
       "含銜接同日國際線 Delta One 的國內航段"
      ],
      [
       "其他天合聯盟航空國際線頭等艙、商務艙",
       "全程各航段須確認為頭等艙或商務艙"
      ],
      [
       "達美金卡、白金、鑽石會員",
       "合格國際線 Premium Select、Delta One 或夥伴對應艙等可攜 1 位，同行者也須搭合格艙等"
      ],
      [
       "其他天合聯盟 Elite Plus",
       "合格國際行程可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "SCL",
     "area": "T2 國際線 · 安檢後穿過免稅店左轉上 4 樓 · 標準時間 05:00–00:00，日光節約時間 05:00–翌日 01:00",
     "name": "LATAM Signature Lounge",
     "kind": "夥伴",
     "access": "持當日達美或 LATAM 合格國際線登機證，依達美艙等或會籍入場。",
     "guest": "依下列資格",
     "links": [
      439
     ],
     "rules": [
      [
       "Delta One",
       "限當日該航段，轉機後搭經濟艙不適用"
      ],
      [
       "SkyMiles Diamond、Platinum Medallion",
       "可帶 1 位"
      ]
     ]
    },
    {
     "code": "SCL",
     "area": "T2 國際線 · 安檢後穿過免稅店左轉上 4 樓 · 24 小時",
     "name": "LATAM Premium Lounge",
     "kind": "夥伴",
     "access": "持當日達美或 LATAM 合格國際線登機證，依達美艙等或會籍入場。",
     "guest": "依下列資格",
     "links": [
      439
     ],
     "rules": [
      [
       "SkyMiles Gold Medallion",
       "可帶 1 位，須出示有效會籍證明"
      ]
     ]
    },
    {
     "code": "LIM",
     "area": "國際線 · 安檢後右轉經免稅區上 4 樓，走廊盡頭右側 · 04:30–00:00",
     "name": "LATAM Signature Lounge",
     "kind": "夥伴",
     "access": "持當日達美或 LATAM 合格國際線登機證，依達美艙等或會籍入場。",
     "guest": "依下列資格",
     "links": [
      705
     ],
     "rules": [
      [
       "Delta One",
       "限當日該航段，轉機後搭經濟艙不適用"
      ],
      [
       "SkyMiles Diamond、Platinum Medallion",
       "可帶 1 位"
      ]
     ]
    },
    {
     "code": "LIM",
     "area": "國際線 · 安檢後右轉經免稅區上 4 樓，走廊盡頭右側 · 24 小時",
     "name": "LATAM Premium Lounge",
     "kind": "夥伴",
     "access": "持當日達美或 LATAM 合格國際線登機證，依達美艙等或會籍入場。",
     "guest": "依下列資格",
     "links": [
      705
     ],
     "rules": [
      [
       "SkyMiles Gold Medallion",
       "可帶 1 位，須出示有效會籍證明"
      ]
     ]
    },
    {
     "code": "BOG",
     "area": "國際線 A1 對面 3 樓 · 24 小時",
     "name": "LATAM Lounge",
     "kind": "夥伴",
     "access": "須持當日達美或 LATAM 合格國際線登機證。",
     "guest": "依下列資格",
     "links": [
      706
     ],
     "rules": [
      [
       "Delta One",
       "憑當日適用航段登機證，限本人"
      ],
      [
       "SkyMiles Diamond、Platinum、Gold Medallion",
       "可帶 1 位，須出示有效會籍證明"
      ]
     ]
    },
    {
     "code": "GRU",
     "area": "T3 國際線 · 出境查驗後搭免稅店對面電扶梯上夾層 · 24 小時",
     "name": "LATAM Lounge",
     "kind": "夥伴",
     "access": "須持當日達美或 LATAM 合格國際線登機證。",
     "guest": "依下列資格",
     "links": [
      707
     ],
     "rules": [
      [
       "Delta One",
       "憑當日適用航段登機證，限本人"
      ],
      [
       "SkyMiles Diamond、Platinum、Gold Medallion",
       "可帶 1 位，須出示有效會籍證明"
      ]
     ]
    },
    {
     "code": "EZE",
     "area": "B 航廈國際線 · 9 號門對面 2 樓 · 配合 LATAM 及達美國際航班",
     "name": "LATAM Lounge",
     "kind": "夥伴",
     "access": "須持當日達美或 LATAM 合格國際線登機證。",
     "guest": "依下列資格",
     "links": [
      708
     ],
     "rules": [
      [
       "Delta One",
       "憑當日適用航段登機證，限本人"
      ],
      [
       "SkyMiles Diamond、Platinum、Gold Medallion",
       "可帶 1 位，須出示有效會籍證明"
      ]
     ]
    }
   ]
  },
  "AA": {
   "guide": 171,
   "stations": [
    {
     "code": "LHR",
     "area": "T3 · 出境護照查驗後 H 區",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "搭美航合格國際線頭等艙或商務艙出發。",
     "guest": "依票種",
     "rules": [
      [
       "國際頭等艙",
       "1 人，須持合格聯盟登機證"
      ],
      [
       "商務艙",
       "僅本人"
      ]
     ],
     "links": [
      172,
      173
     ]
    },
    {
     "code": "LHR",
     "area": "T3 · 出海關右轉至 2 樓",
     "name": "Arrivals Lounge",
     "kind": "自營",
     "access": "當日搭美航抵達的 Flagship First、Business Plus、Business 或寰宇一家綠寶石會員。",
     "guest": "僅本人",
     "links": [
      174
     ]
    },
    {
     "code": "JFK",
     "area": "T8 · 14 號登機門上方，04:15–23:30",
     "name": "Chelsea Lounge",
     "kind": "自營",
     "access": "美航執飛的指定當日 Flagship First 或 Business Plus 航班。",
     "guest": "依票種",
     "rules": [
      [
       "Flagship First 國際線",
       "1 人"
      ],
      [
       "Flagship First 跨美國線、Business Plus",
       "僅本人"
      ]
     ],
     "links": [
      175
     ]
    },
    {
     "code": "JFK",
     "area": "T8 · 14 號登機門上方，04:15–23:30",
     "name": "Soho Lounge",
     "kind": "自營",
     "access": "AAdvantage Executive Platinum 或 Platinum Pro 搭乘當日合格國際航班。",
     "guest": "1 人",
     "links": [
      175
     ]
    },
    {
     "code": "JFK",
     "area": "T8 · 12 號登機門上方，04:15–翌日 01:15",
     "name": "Greenwich Lounge",
     "kind": "自營",
     "access": "搭乘當日合格 Flagship Business，例如紐約至倫敦、洛杉磯或舊金山。",
     "guest": "僅本人",
     "links": [
      175
     ]
    },
    {
     "code": "JFK",
     "area": "T8 · C 指廊 3 樓，42 號登機門對面，04:15–22:30",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      663,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "ORD",
     "area": "T3 · H、K 區交接處 · 04:15–22:15",
     "name": "Flagship Lounge",
     "kind": "自營",
     "access": "依美航當日指定國際線、跨洲或特定國內線，以及票面 Flagship 資格判定。",
     "guest": "依資格",
     "rules": [
      [
       "合格國際線頭等艙",
       "1 位"
      ],
      [
       "其他合格頭等艙或商務艙",
       "限本人"
      ],
      [
       "AAdvantage 白金以上或 Atmos Gold 以上",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位"
      ],
      [
       "ConciergeKey",
       "直系家庭成員或最多 2 位同行者"
      ],
      [
       "單次入場券",
       "限本人，現場視容量出售"
      ]
     ],
     "note": "年滿 21 歲可購買單次券，每位 150 美元或 15,000 哩。館內 Flagship Dining 另有資格限制。",
     "links": [
      176
     ]
    },
    {
     "code": "ORD",
     "area": "T3 · G8 對面，06:00–22:15",
     "name": "Admirals Club · G",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      664,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "ORD",
     "area": "T3 · H6 與 K6 間通道，04:15–22:15",
     "name": "Admirals Club · H／K",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      664,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "ORD",
     "area": "T3 · L1 前方，05:00–21:45",
     "name": "Admirals Club · L",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      664,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "DFW",
     "area": "D 航廈 · D23 附近 · 05:00–23:15",
     "name": "Flagship Lounge",
     "kind": "自營",
     "access": "依美航當日指定國際線、跨洲或特定國內線，以及票面 Flagship 資格判定。",
     "guest": "依資格",
     "rules": [
      [
       "合格國際線頭等艙",
       "1 位"
      ],
      [
       "其他合格頭等艙或商務艙",
       "限本人"
      ],
      [
       "AAdvantage 白金以上或 Atmos Gold 以上",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位"
      ],
      [
       "ConciergeKey",
       "直系家庭成員或最多 2 位同行者"
      ],
      [
       "單次入場券",
       "限本人，現場視容量出售"
      ]
     ],
     "note": "年滿 21 歲可購買單次券，每位 150 美元或 15,000 哩。館內 Flagship Dining 另有資格限制。",
     "links": [
      176
     ]
    },
    {
     "code": "DFW",
     "area": "A 航廈 · A24 對面，04:00–22:15",
     "name": "Admirals Club · A",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      665,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "DFW",
     "area": "B 航廈 · B3 與 B4 之間，05:30–22:15",
     "name": "Admirals Club · B",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      665,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "DFW",
     "area": "C 航廈 · C19 與 C20 之間，05:00–22:15",
     "name": "Admirals Club · C",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      665,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "DFW",
     "area": "D 航廈 · D24 附近，05:00–22:15",
     "name": "Admirals Club · D",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      665,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "LAX",
     "area": "T4 · 41 號登機門附近 · 04:30–翌日 01:00",
     "name": "Flagship Lounge",
     "kind": "自營",
     "access": "依美航當日指定國際線、跨洲或特定國內線，以及票面 Flagship 資格判定。",
     "guest": "依資格",
     "rules": [
      [
       "合格國際線頭等艙",
       "1 位"
      ],
      [
       "其他合格頭等艙或商務艙",
       "限本人"
      ],
      [
       "AAdvantage 白金以上或 Atmos Gold 以上",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位"
      ],
      [
       "ConciergeKey",
       "直系家庭成員或最多 2 位同行者"
      ],
      [
       "單次入場券",
       "限本人，現場視容量出售"
      ]
     ],
     "note": "年滿 21 歲可購買單次券，每位 150 美元或 15,000 哩。館內 Flagship Dining 另有資格限制。",
     "links": [
      176
     ]
    },
    {
     "code": "MIA",
     "area": "D 區 · D30 附近 · 05:00–22:30",
     "name": "Flagship Lounge",
     "kind": "自營",
     "access": "依美航當日指定國際線、跨洲或特定國內線，以及票面 Flagship 資格判定。",
     "guest": "依資格",
     "rules": [
      [
       "合格國際線頭等艙",
       "1 位"
      ],
      [
       "其他合格頭等艙或商務艙",
       "限本人"
      ],
      [
       "AAdvantage 白金以上或 Atmos Gold 以上",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位"
      ],
      [
       "ConciergeKey",
       "直系家庭成員或最多 2 位同行者"
      ],
      [
       "單次入場券",
       "限本人，現場視容量出售"
      ]
     ],
     "note": "年滿 21 歲可購買單次券，每位 150 美元或 15,000 哩。館內 Flagship Dining 另有資格限制。",
     "links": [
      176
     ]
    },
    {
     "code": "MIA",
     "area": "北航廈 · D30 對面，05:00–22:30",
     "name": "Admirals Club · D30",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      668,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "MIA",
     "area": "北航廈 · D15 上方 3 樓，05:30–22:30",
     "name": "Admirals Club · D15",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      668,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "PHL",
     "area": "A 西航廈 · A15、A16 之間夾層 · 08:00–21:30",
     "name": "Flagship Lounge",
     "kind": "自營",
     "access": "依美航當日指定國際線、跨洲或特定國內線，以及票面 Flagship 資格判定。",
     "guest": "依資格",
     "rules": [
      [
       "合格國際線頭等艙",
       "1 位"
      ],
      [
       "其他合格頭等艙或商務艙",
       "限本人"
      ],
      [
       "AAdvantage 白金以上或 Atmos Gold 以上",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位"
      ],
      [
       "ConciergeKey",
       "直系家庭成員或最多 2 位同行者"
      ],
      [
       "單次入場券",
       "限本人，現場視容量出售"
      ]
     ],
     "note": "年滿 21 歲可購買單次券，每位 150 美元或 15,000 哩。館內 Flagship Dining 另有資格限制。",
     "links": [
      176
     ]
    },
    {
     "code": "PHL",
     "area": "西側 A 航廈 · A15 與 A16 之間夾層，05:00–21:30",
     "name": "Admirals Club · A West",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      669,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "PHL",
     "area": "B、C 航廈之間 3 樓 · 04:30–21:30",
     "name": "Admirals Club · B／C",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      669,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "PHL",
     "area": "F 航廈 · 美食街上方 2 樓，06:30–21:30",
     "name": "Admirals Club · F",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      669,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "LAX",
     "area": "Tom Bradley 國際航廈 B · 151 與 153 號門之間，04:30–翌日 00:15",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      177,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "LAX",
     "area": "T4 · 41 號登機門附近，04:30–翌日 01:00",
     "name": "Admirals Club · T4",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      177,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "LAX",
     "area": "區域航廈 · 52D、52E 對面，06:15–21:15，依航班調整",
     "name": "Admirals Club · American Eagle",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      177,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "LHR",
     "area": "T3 · 出境護照查驗後 H 區",
     "name": "International First Class Lounge",
     "kind": "自營",
     "access": "限符合美航或寰宇一家銷售及執飛條件的當日航班。",
     "guest": "依資格",
     "rules": [
      [
       "合格國際線頭等艙",
       "1 位"
      ],
      [
       "ConciergeKey、AAdvantage Executive Platinum 或 Platinum Pro",
       "指定國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石會員",
       "合格聯盟航班可帶 1 位"
      ]
     ],
     "links": [
      176
     ]
    },
    {
     "code": "CLT",
     "area": "B 指廊 · B3 與 B5 之間，05:15–22:45",
     "name": "Admirals Club · B",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      666,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "CLT",
     "area": "C、D 指廊交會處 · 05:15–22:45",
     "name": "Admirals Club · D",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      666,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "CLT",
     "area": "A 指廊 · A1 旁，至 21:15",
     "name": "Provisions by Admirals Club",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      666,
      173,
      667
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ],
     "note": "以外帶輕食及無酒精飲料為主，可站立用餐。清晨開放時間請依當日公告。"
    },
    {
     "code": "DCA",
     "area": "T2 · C24 旁夾層，04:45–22:15，週六至 21:15",
     "name": "Admirals Club · C",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      670,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ],
     "note": "D36 館整修暫停開放，請使用 C 或 E 指廊館。"
    },
    {
     "code": "DCA",
     "area": "T2 · E46 旁夾層，04:15–22:15，週六至 20:45",
     "name": "Admirals Club · E",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      670,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "PHX",
     "area": "A7–A9 上方，05:30–00:00",
     "name": "Admirals Club · A7",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      671,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "PHX",
     "area": "A19–A21 之間，03:30–21:00",
     "name": "Admirals Club · A19",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      671,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "PHX",
     "area": "B5、B7 上方，05:30–21:00",
     "name": "Admirals Club · B",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      671,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "BOS",
     "area": "B 航廈 · 安檢後上層 B4 旁，04:00–20:30",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      672,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "DEN",
     "area": "C 指廊 · 32 號登機門附近夾層，04:30–23:30",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      673,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "SFO",
     "area": "T1 · B13 附近，04:30–23:30",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      674,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "LGA",
     "area": "B 航廈 · A 指廊 30 與 31 號登機門附近，04:30–21:30",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      675,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "IAH",
     "area": "A 航廈 · A25 與 A26 附近，04:15–19:45",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      676,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "EWR",
     "area": "A 航廈 · A8 對面夾層，04:00–19:15",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      677,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "ATL",
     "area": "T 指廊 · T11 對面，05:00–20:00，週六至 19:45",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      678,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "YYZ",
     "area": "T3 · 轉機層免稅店附近，05:00–19:15，週六至 18:00",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      679,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "HNL",
     "area": "T2 · 3 號中央安檢站對面，The Local @HNL 樓上 3 樓，04:45–23:00",
     "name": "Admirals Club / Sakura Lounge",
     "kind": "自營",
     "access": "會員須持當日由美航、寰宇一家成員或愛爾蘭航空銷售或執飛的出發或抵達登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      680,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ],
     "note": "與日本航空共用，以上為美航使用時段。"
    },
    {
     "code": "EZE",
     "area": "B 航廈國際線，9 號門對面上層 · 07:00–23:00",
     "name": "Admirals Club / Iberia VIP Lounge",
     "kind": "自營",
     "access": "會員須持當日美航、寰宇一家或愛爾蘭航空銷售或執飛的合格登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      711,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "GRU",
     "area": "T3 免稅區上方，3 樓夾層 · 11:00–23:35",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日美航、寰宇一家或愛爾蘭航空銷售或執飛的合格登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      712,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "GIG",
     "area": "南指廊 3 樓 · 14:00–23:30",
     "name": "Admirals Club",
     "kind": "自營",
     "access": "會員須持當日美航、寰宇一家或愛爾蘭航空銷售或執飛的合格登機證。憑艙等入場限指定航線。",
     "guest": "依下列資格",
     "links": [
      713,
      173
     ],
     "rules": [
      [
       "Admirals Club 會員",
       "可帶配偶或伴侶及未滿 18 歲子女，或最多 2 名賓客。賓客須持當日美航或寰宇一家登機證"
      ],
      [
       "合格國際線頭等艙",
       "可帶 1 位持合格寰宇一家登機證的旅客"
      ],
      [
       "合格商務艙或其他合格頭等艙",
       "憑機票限本人"
      ],
      [
       "AAdvantage 白金、白金 Pro、行政白金",
       "合格國際線可帶 1 位"
      ],
      [
       "其他寰宇一家綠寶石、藍寶石",
       "合格聯盟航班可帶 1 位。Atmos 會員限指定國際線及跨美國 Flagship 航班"
      ]
     ]
    },
    {
     "code": "SCL",
     "area": "安檢後 C 指廊，11 號門對面",
     "name": "Primeclass Pacífico Lounge",
     "kind": "夥伴",
     "access": "限持 Admirals Club 會員證，或符合資格的 Citi AAdvantage Executive 主卡及當日美航自營出發登機證。",
     "guest": "會員可帶配偶或伴侶及未滿 18 歲子女，或最多 2 位同行者，依現場容量受理。",
     "links": [
      171
     ],
     "note": "單日券及上述聯名卡的附卡不適用。"
    }
   ]
  },
  "QF": {
   "guide": 178,
   "stations": [
    {
     "code": "SIN",
     "area": "T1 · 通關後右轉",
     "name": "Qantas Singapore First Lounge",
     "kind": "自營",
     "access": "澳航 Platinum、Platinum One 持當日澳航自營 QF 班號機票。",
     "guest": "1 名搭乘當日合格航班的成人",
     "links": [
      179,
      180
     ]
    },
    {
     "code": "SIN",
     "area": "T1 · 通關後左轉搭手扶梯",
     "name": "Qantas Singapore International Lounge",
     "kind": "自營",
     "access": "澳航 Gold、Platinum 或 Platinum One 搭乘當日澳航自營 QF 班號國際線。",
     "guest": "1 名搭乘當日合格航班的成人",
     "links": [
      181,
      180
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 北面離境後右轉，7 樓 5 號登機門附近",
     "name": "Qantas Hong Kong International Lounge",
     "kind": "自營",
     "access": "澳航 Gold、Platinum 或 Platinum One 搭乘當日澳航自營 QF 班號國際線。",
     "guest": "1 名搭乘當日合格航班的成人",
     "links": [
      182,
      180,
      12
     ]
    },
    {
     "code": "LAX",
     "area": "Tom Bradley 國際航廈 · 出境管制區 5 樓，06:30–00:00",
     "name": "Los Angeles Business Lounge",
     "kind": "自營",
     "access": "澳航 Gold、Platinum 或 Platinum One 搭乘當日澳航自營 QF 班號國際線。",
     "guest": "1 名搭乘當日合格航班的成人",
     "links": [
      183,
      180
     ]
    },
    {
     "code": "LAX",
     "area": "Tom Bradley 國際航廈 · 出境管制區 5 樓，11:00 至澳航末班機出發",
     "name": "Qantas Los Angeles First Lounge",
     "kind": "自營",
     "access": "澳航 Platinum、Platinum One 持當日澳航自營 QF 班號機票。",
     "guest": "1 名搭乘當日合格航班的成人",
     "links": [
      184,
      180
     ]
    },
    {
     "code": "LHR",
     "area": "T3",
     "name": "Qantas London Lounge",
     "kind": "自營",
     "access": "澳航 Gold、Platinum 或 Platinum One 搭乘當日澳航自營 QF 班號國際線。",
     "guest": "1 名搭乘當日合格航班的成人",
     "links": [
      185,
      180
     ]
    },
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "羽田機場列為合作航空公司。須持該航空公司核發的 TIAT 貴賓室使用券入場。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    },
    {
     "code": "SCL",
     "area": "T2 國際線 · 安檢後穿過免稅店左轉上 4 樓 · 澳航自營班機起飛前 3 小時開放",
     "name": "LATAM Lounge",
     "kind": "夥伴",
     "access": "依澳航合格國際線班號、艙等及會員資格，由合作館安排入場。",
     "guest": "依下列資格",
     "links": [
      709,
      710
     ],
     "rules": [
      [
       "澳航商務艙",
       "憑艙等限本人"
      ],
      [
       "寰宇一家綠寶石、藍寶石",
       "可帶 1 位搭乘寰宇一家班號的合格旅客"
      ]
     ]
    },
    {
     "code": "JNB",
     "area": "國際航廈出發夾層 · 澳航公布 15:00–22:00",
     "name": "British Airways Lounge",
     "kind": "夥伴",
     "access": "澳航指定合作館，須持合格的當日續程登機證及艙等或會籍資格。",
     "guest": "具攜伴資格者須與同行者搭乘同班機。",
     "links": [
      730,
      180
     ],
     "note": "搭乘澳航銷售及執飛的合格頭等艙，或持符合資格的 Chairman’s Lounge、Platinum One 會籍，可使用 First 餐區並帶 1 位同班機旅客。"
    },
    {
     "code": "ADL",
     "area": "國內線出發層，22 號登機門對面 · 澳航自營航班起飛前 1 小時開放，最晚至 21:15",
     "name": "Qantas Club",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      744,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "ADL",
     "area": "國內及國際線出發，通關前，22 號登機門對面 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Domestic Business Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      745,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航商務艙",
       "可帶 1 位符合當日航班條件的旅客"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "寰宇一家綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ],
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "阿得雷德適用，1 位同日搭乘合格航班的旅客"
      ]
     ],
     "note": "國際線旅客請預留出境查驗時間。攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "ASP",
     "area": "9 號登機門旁 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Club",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      746,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "BNE",
     "area": "國內線出發層，22 號登機門附近 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Club",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      747,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "BNE",
     "area": "國內線出發層，22 號登機門附近，Qantas Club 櫃檯右側 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Domestic Business Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      748,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航商務艙",
       "可帶 1 位符合當日航班條件的旅客"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "寰宇一家綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "僅憑寰宇一家藍寶石會籍無法使用此商務艙館，可改查 Qantas Club。攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "BME",
     "area": "安檢後上層 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Regional Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      749,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "CNS",
     "area": "國內線 T2，安檢後往 20 號登機門方向搭電扶梯上樓 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Club",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      750,
      180,
      398,
      186,
      751
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "CBR",
     "area": "安檢後右轉，搭電扶梯上樓至貴賓室大廳 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Club",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      752,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "CBR",
     "area": "安檢後右轉，搭電扶梯上樓至貴賓室大廳 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Domestic Business Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      753,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航商務艙",
       "可帶 1 位符合當日航班條件的旅客"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "寰宇一家綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "僅憑寰宇一家藍寶石會籍無法使用此商務艙館，可改查 Qantas Club。攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "CFS",
     "area": "地面層，報到櫃檯旁 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Regional Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      754,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "DRW",
     "area": "1 樓，4 號登機門旁，國際線旅客請在出境前使用 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Club",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      755,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "DPO",
     "area": "安檢後，登機門旁 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Regional Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      756,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "GLT",
     "area": "通過 3 號登機門後，航廈盡頭 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Regional Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      758,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "OOL",
     "area": "安檢後左側 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Club",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      759,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "KGI",
     "area": "地面層，報到櫃檯旁 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Regional Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      760,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "KTA",
     "area": "安檢後夾層 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Regional Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      761,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "LST",
     "area": "報到櫃檯旁 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Regional Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      762,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "MKY",
     "area": "出發大廳 1 樓 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Regional Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      763,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "MEL",
     "area": "國內線 T1，安檢後從 1 樓搭電扶梯上樓 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Club",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      764,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。臨時出口在館內中央的 12 號樓梯，也可搭櫃檯對面電梯。"
    },
    {
     "code": "MEL",
     "area": "國內線 T1，安檢後從 1 樓搭電扶梯上樓 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Domestic Business Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      765,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航商務艙",
       "可帶 1 位符合當日航班條件的旅客"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "寰宇一家綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "僅憑寰宇一家藍寶石會籍無法使用此商務艙館，可改查 Qantas Club。攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。臨時出口在館內中央的 12 號樓梯，也可搭櫃檯對面電梯。"
    },
    {
     "code": "PER",
     "area": "國內線 T4，從出發層搭電扶梯 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Club",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      766,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "PER",
     "area": "國內線 T4 出發層，15 號登機門旁 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Domestic Business Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      767,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航商務艙",
       "可帶 1 位符合當日航班條件的旅客"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "寰宇一家綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "僅憑寰宇一家藍寶石會籍無法使用此商務艙館，可改查 Qantas Club。攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "ROK",
     "area": "安檢後 1 樓 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Regional Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      768,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "SYD",
     "area": "國內線 T3，4、5 號登機門對面 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Club",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      769,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "SYD",
     "area": "國內線 T3，4、5 號登機門對面 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Domestic Business Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      770,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航商務艙",
       "可帶 1 位符合當日航班條件的旅客"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "寰宇一家綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "僅憑寰宇一家藍寶石會籍無法使用此商務艙館，可改查 Qantas Club。攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "TMW",
     "area": "安檢後出發大廳 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Regional Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      771,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "TSV",
     "area": "安檢後地面層左側 · 澳航自營航班起飛前 1 小時開放，至澳航末班機出發",
     "name": "Qantas Club",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      772,
      180,
      398,
      186
     ],
     "rules": [
      [
       "澳航金卡、Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "澳航 Platinum、Platinum One",
       "2 位"
      ],
      [
       "Qantas Club Flexible",
       "限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "攜伴須搭同日合格航班。澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "BNE",
     "area": "國際航廈安檢後 3 樓 · 05:15–23:30",
     "name": "Qantas International Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      773,
      180,
      398
     ],
     "rules": [
      [
       "澳航頭等艙、商務艙",
       "可帶 1 位搭乘當日合格航班的旅客"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "MEL",
     "area": "T2 出境後 1 樓，從出發大廳進入 · 04:45–24:00",
     "name": "Qantas International Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      774,
      180,
      398
     ],
     "rules": [
      [
       "澳航頭等艙、商務艙",
       "可帶 1 位搭乘當日合格航班的旅客"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "MEL",
     "area": "T2 出境後 3 樓，從 9、10 號登機門附近搭電扶梯 · 04:45–24:00",
     "name": "Qantas First Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      775,
      180,
      398
     ],
     "rules": [
      [
       "澳航頭等艙、Platinum、Platinum One",
       "可帶 1 位搭乘當日合格航班的旅客"
      ],
      [
       "寰宇一家綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "PER",
     "area": "T3 護照查驗後，出發層 1 樓 · 國際線起飛前 3 小時開放",
     "name": "Qantas International Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      776,
      180,
      398
     ],
     "rules": [
      [
       "澳航頭等艙、商務艙",
       "可帶 1 位搭乘當日合格航班的旅客"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "PER",
     "area": "T1 出境後 2 樓，通過免稅店，在 52A 號登機門旁 · 澳航自營航班起飛前 2 小時 30 分鐘",
     "name": "Air New Zealand International Koru Lounge",
     "kind": "夥伴",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      777,
      180
     ],
     "rules": [
      [
       "澳航商務艙",
       "依艙等限本人"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位同班機旅客"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位同班機旅客"
      ]
     ],
     "note": "合作館的兒童名額另依館方規定。請先確認是 T1 出發，澳航自營國際線館在 T3。"
    },
    {
     "code": "SYD",
     "area": "T1 出境後從 3 樓出發層搭電扶梯 · 05:00–22:00",
     "name": "Qantas Sydney International Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      191,
      180,
      398
     ],
     "rules": [
      [
       "澳航頭等艙、商務艙",
       "可帶 1 位搭乘當日合格航班的旅客"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "SYD",
     "area": "T1 出境後從 3 樓出發層搭電扶梯或電梯 · 05:00–22:00",
     "name": "Qantas First Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      778,
      180,
      398
     ],
     "rules": [
      [
       "澳航頭等艙、Platinum、Platinum One",
       "可帶 1 位搭乘當日合格航班的旅客"
      ],
      [
       "寰宇一家綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "AKL",
     "area": "國際航廈出境後 2 樓 · 04:00–20:00",
     "name": "Qantas International Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      779,
      180,
      398
     ],
     "rules": [
      [
       "澳航頭等艙、商務艙",
       "可帶 1 位搭乘當日合格航班的旅客"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "CHC",
     "area": "國際線出境後 1 樓，29 號登機門對面 · 澳航自營航班起飛前 90 分鐘",
     "name": "Manaia Lounge",
     "kind": "夥伴",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      780,
      180
     ],
     "rules": [
      [
       "澳航商務艙",
       "依艙等限本人"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位同班機旅客"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位同班機旅客"
      ]
     ],
     "note": "合作館的兒童名額另依館方規定。"
    },
    {
     "code": "ZQN",
     "area": "國際線出境後上樓，8 號登機門對面 · 澳航或捷星航班起飛前 2 小時",
     "name": "Manaia Lounge",
     "kind": "夥伴",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      781,
      180
     ],
     "rules": [
      [
       "澳航商務艙",
       "依艙等限本人"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位同班機旅客"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位同班機旅客"
      ]
     ],
     "note": "合作館的兒童名額另依館方規定。"
    },
    {
     "code": "WLG",
     "area": "國際航廈出境候機區 · 04:00–06:00，之後於澳航自營航班起飛前 2 小時開放至末班機",
     "name": "Qantas International Lounge",
     "kind": "自營",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      782,
      180,
      398
     ],
     "rules": [
      [
       "澳航頭等艙、商務艙",
       "可帶 1 位搭乘當日合格航班的旅客"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 位搭乘聯盟成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "澳航自營館另可帶 0 至 3 歲兒童及最多 2 位 4 至 17 歲兒童。"
    },
    {
     "code": "APW",
     "area": "國際線出境後，3、4 號登機門附近 · 澳航自營航班起飛前 3 小時",
     "name": "Faleolo Airport Lounge",
     "kind": "夥伴",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      783,
      180
     ],
     "rules": [
      [
       "澳航商務艙",
       "依艙等限本人"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位同班機旅客"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位同班機旅客"
      ]
     ],
     "note": "合作館的兒童名額另依館方規定。"
    },
    {
     "code": "NAN",
     "area": "國際線出境後，免稅店後方地面層 · 起飛前 3 小時",
     "name": "Fiji Airways Premier Lounge",
     "kind": "夥伴",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      784,
      180
     ],
     "rules": [
      [
       "澳航商務艙",
       "依艙等限本人"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位同班機旅客"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位同班機旅客"
      ]
     ],
     "note": "合作館的兒童名額另依館方規定。"
    },
    {
     "code": "NOU",
     "area": "出發大廳 2 樓，從免稅品提貨處與酒吧間搭電梯 · 起飛前 3 小時",
     "name": "Aircalin Hibiscus Lounge",
     "kind": "夥伴",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      785,
      180
     ],
     "rules": [
      [
       "澳航商務艙",
       "依艙等限本人"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位同班機旅客"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位同班機旅客"
      ]
     ],
     "note": "合作館的兒童名額另依館方規定。"
    },
    {
     "code": "POM",
     "area": "國際航廈安檢後，3、4 號登機門附近 · 澳航自營航班起飛前 4 小時",
     "name": "Paradise Lounge · Air Niugini",
     "kind": "夥伴",
     "access": "依澳航自營、QF 班號的當日出發航班及登機證入場。",
     "guest": "依下列資格",
     "links": [
      786,
      180
     ],
     "rules": [
      [
       "澳航商務艙",
       "依艙等限本人"
      ],
      [
       "澳航金卡、Platinum、Platinum One",
       "1 位同班機旅客"
      ],
      [
       "Qantas Club 1 年或 2 年會籍",
       "1 位同班機旅客"
      ]
     ],
     "note": "合作館的兒童名額另依館方規定。"
    }
   ]
  },
  "QL": {
   "guide": 186,
   "stations": [
    {
     "code": "ASP",
     "area": "9 號登機門旁 · 澳航自營航班起飛前 1 小時開放至末班機出發",
     "name": "Alice Springs Qantas Club",
     "kind": "夥伴",
     "access": "持 Qantas Club 1 年或 2 年會籍，下一段搭當日 QF 班號航班。",
     "guest": "1 人，須搭乘當日合格航班",
     "links": [
      187,
      186,
      180
     ]
    }
   ]
  },
  "WN": {
   "guide": 188,
   "stations": []
  },
  "AS": {
   "guide": 189,
   "stations": [
    {
     "code": "LHR",
     "area": "T3",
     "name": "Qantas London Lounge",
     "kind": "夥伴",
     "access": "Alaska Lounge+ 會員搭乘當日自營國際線，持付費或酬賓票。",
     "guest": "配偶或伴侶及未滿 21 歲子女，或 2 位旅客，均須同班",
     "note": "適用非頭等艙貴賓室。",
     "links": [
      189,
      185
     ]
    },
    {
     "code": "SEA",
     "area": "N13–N18 上方夾層 · 05:00–23:00",
     "name": "Alaska Lounge · N",
     "kind": "自營",
     "access": "會員與同行者均須出示當日合格登機證。",
     "guest": "依下列資格",
     "links": [
      190,
      189,
      647
     ],
     "rules": [
      [
       "Alaska Lounge 或 Lounge+ 會員",
       "可帶配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者"
      ],
      [
       "阿拉斯加或夏威夷航空付費或酬賓頭等艙",
       "當日至少 1 段自營航班達 2,000 哩。Club 49 會員往返或經阿拉斯加州不受里程限制"
      ],
      [
       "美、加、墨境內及區間 U 艙升等",
       "升等本身不含免費入場"
      ]
     ]
    },
    {
     "code": "SEA",
     "area": "C16 旁夾層 · 05:00–19:00，2026 年 12 月 24、25 日休館，請改往 D 或 N 指廊",
     "name": "Alaska Lounge · C",
     "kind": "自營",
     "access": "會員與同行者均須出示當日合格登機證。",
     "guest": "依下列資格",
     "links": [
      190,
      189,
      647
     ],
     "rules": [
      [
       "Alaska Lounge 或 Lounge+ 會員",
       "可帶配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者"
      ],
      [
       "阿拉斯加或夏威夷航空付費或酬賓頭等艙",
       "當日至少 1 段自營航班達 2,000 哩。Club 49 會員往返或經阿拉斯加州不受里程限制"
      ],
      [
       "美、加、墨境內及區間 U 艙升等",
       "升等本身不含免費入場"
      ]
     ]
    },
    {
     "code": "SEA",
     "area": "4 號安檢站後方 · 05:00–23:00",
     "name": "Alaska Lounge · D",
     "kind": "自營",
     "access": "會員與同行者均須出示當日合格登機證。",
     "guest": "依下列資格",
     "links": [
      190,
      189,
      647
     ],
     "rules": [
      [
       "Alaska Lounge 或 Lounge+ 會員",
       "可帶配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者"
      ],
      [
       "阿拉斯加或夏威夷航空付費或酬賓頭等艙",
       "當日至少 1 段自營航班達 2,000 哩。Club 49 會員往返或經阿拉斯加州不受里程限制"
      ],
      [
       "美、加、墨境內及區間 U 艙升等",
       "升等本身不含免費入場"
      ]
     ]
    },
    {
     "code": "LAX",
     "area": "T6 · 64 號登機門附近夾層，05:00–23:00",
     "name": "Alaska Lounge",
     "kind": "自營",
     "access": "會員與同行者均須出示當日合格登機證。",
     "guest": "依下列資格",
     "links": [
      190,
      189,
      647
     ],
     "rules": [
      [
       "Alaska Lounge 或 Lounge+ 會員",
       "可帶配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者"
      ],
      [
       "阿拉斯加或夏威夷航空付費或酬賓頭等艙",
       "當日至少 1 段自營航班達 2,000 哩。Club 49 會員往返或經阿拉斯加州不受里程限制"
      ],
      [
       "美、加、墨境內及區間 U 艙升等",
       "升等本身不含免費入場"
      ]
     ]
    },
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "羽田機場列為合作航空公司。須持該航空公司核發的 TIAT 貴賓室使用券入場。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    },
    {
     "code": "SFO",
     "area": "T1 · B6 對面，05:00–23:00",
     "name": "Alaska Lounge",
     "kind": "自營",
     "access": "會員與同行者均須出示當日合格登機證。",
     "guest": "依下列資格",
     "links": [
      190,
      189,
      647
     ],
     "rules": [
      [
       "Alaska Lounge 或 Lounge+ 會員",
       "可帶配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者"
      ],
      [
       "阿拉斯加或夏威夷航空付費或酬賓頭等艙",
       "當日至少 1 段自營航班達 2,000 哩。Club 49 會員往返或經阿拉斯加州不受里程限制"
      ],
      [
       "美、加、墨境內及區間 U 艙升等",
       "升等本身不含免費入場"
      ]
     ]
    },
    {
     "code": "PDX",
     "area": "南廳夾層 · 04:30–22:30",
     "name": "Alaska Lounge",
     "kind": "自營",
     "access": "會員與同行者均須出示當日合格登機證。",
     "guest": "依下列資格",
     "links": [
      190,
      189,
      647
     ],
     "rules": [
      [
       "Alaska Lounge 或 Lounge+ 會員",
       "可帶配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者"
      ],
      [
       "阿拉斯加或夏威夷航空付費或酬賓頭等艙",
       "當日至少 1 段自營航班達 2,000 哩。Club 49 會員往返或經阿拉斯加州不受里程限制"
      ],
      [
       "美、加、墨境內及區間 U 艙升等",
       "升等本身不含免費入場"
      ]
     ]
    },
    {
     "code": "ANC",
     "area": "C 指廊 · C1 附近，05:00–翌日 01:00，2026 年 12 月 24 日提早於 19:00 關閉，25 日於 15:30 關閉",
     "name": "Alaska Lounge",
     "kind": "自營",
     "access": "會員與同行者均須出示當日合格登機證。",
     "guest": "依下列資格",
     "links": [
      190,
      189,
      647
     ],
     "rules": [
      [
       "Alaska Lounge 或 Lounge+ 會員",
       "可帶配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者"
      ],
      [
       "阿拉斯加或夏威夷航空付費或酬賓頭等艙",
       "當日至少 1 段自營航班達 2,000 哩。Club 49 會員往返或經阿拉斯加州不受里程限制"
      ],
      [
       "美、加、墨境內及區間 U 艙升等",
       "升等本身不含免費入場"
      ]
     ]
    },
    {
     "code": "LAS",
     "area": "T3 · E2 對面",
     "name": "The Club LAS · T3",
     "kind": "夥伴",
     "access": "Alaska Lounge+ 會員，須從本站搭乘當日阿拉斯加或夏威夷航空班機出發。",
     "guest": "配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者，視現場容量受理。",
     "links": [
      189,
      190
     ]
    },
    {
     "code": "LAS",
     "area": "D 指廊 · D33 附近",
     "name": "The Club LAS · D",
     "kind": "夥伴",
     "access": "Alaska Lounge+ 會員，須從本站搭乘當日阿拉斯加或夏威夷航空班機出發。",
     "guest": "配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者，視現場容量受理。",
     "links": [
      189,
      190,
      660
     ]
    },
    {
     "code": "PHX",
     "area": "T3 · E、F 指廊之間",
     "name": "Escape Lounge",
     "kind": "夥伴",
     "access": "Alaska Lounge+ 會員，須從本站搭乘當日阿拉斯加或夏威夷航空班機出發。",
     "guest": "配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者，視現場容量受理。",
     "links": [
      189,
      190
     ],
     "note": "同行者限起飛前 3 小時內入場。"
    },
    {
     "code": "SAN",
     "area": "T2 · 東側安檢站與通往西側的空橋之間",
     "name": "Aspire Lounge",
     "kind": "夥伴",
     "access": "Alaska Lounge+ 會員，須從本站搭乘當日阿拉斯加或夏威夷航空班機出發。",
     "guest": "配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者，視現場容量受理。",
     "links": [
      189,
      190
     ]
    },
    {
     "code": "HNL",
     "area": "T1 · 3 樓",
     "name": "The Plumeria Lounge",
     "kind": "夥伴",
     "access": "Alaska Lounge 或 Lounge+ 會員，須從本站搭乘當日阿拉斯加或夏威夷航空班機出發。",
     "guest": "配偶或伴侶及未滿 21 歲子女，或最多 2 位同行者，視現場容量受理。",
     "links": [
      189,
      190
     ]
    }
   ]
  },
  "HA": {
   "guide": 189,
   "stations": [
    {
     "code": "HNL",
     "area": "T1 · 3 樓",
     "name": "The Plumeria Lounge",
     "kind": "自營",
     "access": "Alaska Lounge 或 Lounge+ 會員須從檀香山搭乘當日阿拉斯加或夏威夷航空航班出發。",
     "guest": "配偶或伴侶及未滿 21 歲子女，或 2 位同行旅客",
     "links": [
      190,
      189
     ]
    },
    {
     "code": "SYD",
     "area": "T1 出境後從 3 樓出發層搭電扶梯 · 05:00–22:00",
     "name": "Qantas Sydney International Lounge",
     "kind": "夥伴",
     "access": "Alaska Lounge+ 會員搭乘當日自營國際線，持付費或酬賓票。",
     "guest": "配偶或伴侶及未滿 21 歲子女，或 2 位旅客，均須同班",
     "links": [
      189,
      191
     ]
    }
   ]
  },
  "FJ": {
   "guide": 180,
   "stations": [
    {
     "code": "SIN",
     "area": "T1 · 出境後左轉搭手扶梯",
     "name": "Qantas Singapore International Lounge",
     "kind": "夥伴",
     "access": "持寰宇一家藍寶石或綠寶石會籍，搭乘 FJ 銷售並執飛的國際線出發。",
     "guest": "1 人，須搭乘寰宇一家合格航班",
     "links": [
      181,
      180,
      192
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 北面離境後右轉，7 樓 5 號登機門附近",
     "name": "Qantas Hong Kong International Lounge",
     "kind": "夥伴",
     "access": "持寰宇一家藍寶石或綠寶石會籍，搭乘 FJ 銷售並執飛的國際線出發。",
     "guest": "1 人，須搭乘寰宇一家合格航班",
     "links": [
      182,
      180,
      192,
      12
     ]
    },
    {
     "code": "NAN",
     "area": "國際線出境後，免稅店後方地面層 · 05:00–23:00，依航班調整",
     "name": "Fiji Airways Premier Lounge",
     "kind": "自營",
     "access": "適用由斐濟航空銷售並執飛的合格國際線出發。",
     "guest": "依下列資格",
     "links": [
      192,
      398,
      784,
      830,
      831
     ],
     "rules": [
      [
       "合格商務艙",
       "依艙等限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "紐航 Koru 館另有入場資格。"
    },
    {
     "code": "SYD",
     "area": "T1 出境後從 3 樓出發層搭電扶梯 · 05:00–22:00",
     "name": "Qantas Sydney International Lounge",
     "kind": "夥伴",
     "access": "適用由斐濟航空銷售並執飛的合格國際線出發。",
     "guest": "依下列資格",
     "links": [
      192,
      398,
      191,
      830,
      180
     ],
     "rules": [
      [
       "合格商務艙",
       "依艙等限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "僅限館方營業時段，請確認當日航班是否可到達該館。"
    },
    {
     "code": "SYD",
     "area": "T1 出境後從 3 樓出發層搭電扶梯或電梯 · 05:00–22:00",
     "name": "Qantas First Lounge",
     "kind": "夥伴",
     "access": "適用由斐濟航空銷售並執飛的合格國際線出發。",
     "guest": "依下列資格",
     "links": [
      192,
      398,
      778,
      830,
      180
     ],
     "rules": [
      [
       "寰宇一家綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "持商務艙機票或藍寶石會籍可查澳航國際線商務艙館。"
    },
    {
     "code": "MEL",
     "area": "T2 出境後 1 樓，從出發大廳進入 · 04:45–24:00",
     "name": "Qantas International Lounge",
     "kind": "夥伴",
     "access": "適用由斐濟航空銷售並執飛的合格國際線出發。",
     "guest": "依下列資格",
     "links": [
      192,
      398,
      774,
      830,
      180
     ],
     "rules": [
      [
       "合格商務艙",
       "依艙等限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "僅限館方營業時段，請確認當日航班是否可到達該館。"
    },
    {
     "code": "MEL",
     "area": "T2 出境後 3 樓，從 9、10 號登機門附近搭電扶梯 · 04:45–24:00",
     "name": "Qantas First Lounge",
     "kind": "夥伴",
     "access": "適用由斐濟航空銷售並執飛的合格國際線出發。",
     "guest": "依下列資格",
     "links": [
      192,
      398,
      775,
      830,
      180
     ],
     "rules": [
      [
       "寰宇一家綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "持商務艙機票或藍寶石會籍可查澳航國際線商務艙館。"
    },
    {
     "code": "BNE",
     "area": "國際航廈安檢後 3 樓 · 05:15–23:30",
     "name": "Qantas International Lounge",
     "kind": "夥伴",
     "access": "適用由斐濟航空銷售並執飛的合格國際線出發。",
     "guest": "依下列資格",
     "links": [
      192,
      398,
      773,
      830,
      180
     ],
     "rules": [
      [
       "合格商務艙",
       "依艙等限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "僅限館方營業時段，請確認當日航班是否可到達該館。"
    },
    {
     "code": "AKL",
     "area": "國際航廈出境後 2 樓 · 04:00–20:00",
     "name": "Qantas International Lounge",
     "kind": "夥伴",
     "access": "適用由斐濟航空銷售並執飛的合格國際線出發。",
     "guest": "依下列資格",
     "links": [
      192,
      398,
      779,
      830,
      180
     ],
     "rules": [
      [
       "合格商務艙",
       "依艙等限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "僅限館方營業時段，請確認當日航班是否可到達該館。"
    },
    {
     "code": "WLG",
     "area": "國際航廈出境候機區 · 04:00–06:00，其餘時段配合澳航班機",
     "name": "Qantas International Lounge",
     "kind": "夥伴",
     "access": "適用由斐濟航空銷售並執飛的合格國際線出發。",
     "guest": "依下列資格",
     "links": [
      192,
      398,
      782,
      830,
      180
     ],
     "rules": [
      [
       "合格商務艙",
       "依艙等限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "僅限館方營業時段，請確認當日航班是否可到達該館。"
    },
    {
     "code": "CHC",
     "area": "國際線出境後，29 號登機門對面",
     "name": "Manaia Lounge",
     "kind": "合約",
     "access": "搭乘斐濟航空自營國際線，依合格票種、會籍及當班邀請入場。",
     "guest": "以當日邀請所列名額為準。",
     "links": [
      791,
      830,
      398
     ],
     "note": "請在報到時確認合作館的當班使用安排。"
    }
   ]
  },
  "AV": {
   "guide": 193,
   "stations": [
    {
     "code": "MAD",
     "area": "T4S · 候機區 2 樓",
     "name": "Neptuno VIP Lounge",
     "kind": "合約",
     "access": "搭乘 Avianca 自營國際線，持 INSIGNIA 商務艙票或 LifeMiles Magno、Diamond、Gold 會籍。",
     "guest": "依當站確認",
     "links": [
      193
     ]
    },
    {
     "code": "BCN",
     "area": "安檢後往 D 區",
     "name": "Joan Miró VIP Lounge",
     "kind": "合約",
     "access": "搭乘 Avianca 自營國際線，持 INSIGNIA 商務艙票或 LifeMiles Magno、Diamond、Gold 會籍。",
     "guest": "依當站確認",
     "links": [
      193
     ]
    },
    {
     "code": "MIA",
     "area": "J 區 3 樓 · J4 登機門對面",
     "name": "Avianca VIP Lounge",
     "kind": "自營",
     "access": "搭 Avianca 美洲線商務艙，或具合格 LifeMiles 菁英、星空聯盟金卡資格。",
     "guest": "依資格",
     "note": "LifeMiles 會員每位同行人扣 1 次可用入場額度。Gold、Diamond 另可免費帶最多 2 名未滿 18 歲兒童。",
     "links": [
      193,
      194
     ]
    },
    {
     "code": "BOG",
     "area": "T1 國內線 2 樓，D1、D2 對面 · 04:00–22:30",
     "name": "Avianca Gold Lounge · 國內線",
     "kind": "自營",
     "access": "須持當日從本站出發的合格 Avianca 集團或星盟航班登機證及附照片證件。",
     "guest": "依下列資格",
     "links": [
      699,
      193,
      194,
      700
     ],
     "rules": [
      [
       "Business Class Americas",
       "憑合格商務艙登機證入場"
      ],
      [
       "LifeMiles Magno",
       "最多 4 位，含最多 2 名未成年同行者"
      ],
      [
       "LifeMiles Diamond、Gold",
       "最多 2 名未滿 18 歲兒童免費"
      ],
      [
       "LifeMiles Silver、Red Plus",
       "須有有效會籍及可用額度"
      ],
      [
       "星空聯盟金卡或合格商務艙",
       "依星盟資格使用指定館別"
      ]
     ],
     "note": "LifeMiles 會員每位同行者扣 1 次可用額度。未滿 2 歲嬰兒免費，同行者須符合出發機場、日期及航空公司條件。"
    },
    {
     "code": "BOG",
     "area": "T1 國內線 2 樓，D1、D2 對面 · 04:00–22:30",
     "name": "Avianca Diamond Lounge · 國內線",
     "kind": "自營",
     "access": "須持當日從本站出發的合格 Avianca 集團或星盟航班登機證及附照片證件。限符合 Diamond 館入場資格的會員。",
     "guest": "依下列資格",
     "links": [
      699,
      193,
      194
     ],
     "rules": [
      [
       "LifeMiles Diamond",
       "最多 2 名未滿 18 歲兒童免費"
      ]
     ],
     "note": "LifeMiles 會員每位同行者扣 1 次可用額度。未滿 2 歲嬰兒免費，同行者須符合出發機場、日期及航空公司條件。"
    },
    {
     "code": "MDE",
     "area": "國內線安檢後 2 樓，3 號門對面 · 04:15–23:00",
     "name": "Avianca VIP Lounge · 國內線",
     "kind": "自營",
     "access": "須持當日從本站出發的合格 Avianca 集團或星盟航班登機證及附照片證件。",
     "guest": "依下列資格",
     "links": [
      699,
      193,
      194,
      700
     ],
     "rules": [
      [
       "Business Class Americas",
       "憑合格商務艙登機證入場"
      ],
      [
       "LifeMiles Magno",
       "最多 4 位，含最多 2 名未成年同行者"
      ],
      [
       "LifeMiles Diamond、Gold",
       "最多 2 名未滿 18 歲兒童免費"
      ],
      [
       "LifeMiles Silver、Red Plus",
       "須有有效會籍及可用額度"
      ],
      [
       "星空聯盟金卡或合格商務艙",
       "依星盟資格使用指定館別"
      ]
     ],
     "note": "LifeMiles 會員每位同行者扣 1 次可用額度。未滿 2 歲嬰兒免費，同行者須符合出發機場、日期及航空公司條件。"
    },
    {
     "code": "MDE",
     "area": "國內線安檢後 2 樓，3 號門對面 · 04:15–23:00",
     "name": "Avianca Diamond Lounge · 國內線",
     "kind": "自營",
     "access": "須持當日從本站出發的合格 Avianca 集團或星盟航班登機證及附照片證件。限符合 Diamond 館入場資格的會員。",
     "guest": "依下列資格",
     "links": [
      699,
      193,
      194
     ],
     "rules": [
      [
       "LifeMiles Diamond",
       "最多 2 名未滿 18 歲兒童免費"
      ]
     ],
     "note": "LifeMiles 會員每位同行者扣 1 次可用額度。未滿 2 歲嬰兒免費，同行者須符合出發機場、日期及航空公司條件。"
    },
    {
     "code": "CLO",
     "area": "國內線 A、B 指廊，安檢後 2 樓右側 · 04:15–22:30",
     "name": "Avianca VIP Lounge · 國內線",
     "kind": "自營",
     "access": "須持當日從本站出發的合格 Avianca 集團或星盟航班登機證及附照片證件。",
     "guest": "依下列資格",
     "links": [
      699,
      193,
      194,
      700
     ],
     "rules": [
      [
       "Business Class Americas",
       "憑合格商務艙登機證入場"
      ],
      [
       "LifeMiles Magno",
       "最多 4 位，含最多 2 名未成年同行者"
      ],
      [
       "LifeMiles Diamond、Gold",
       "最多 2 名未滿 18 歲兒童免費"
      ],
      [
       "LifeMiles Silver、Red Plus",
       "須有有效會籍及可用額度"
      ],
      [
       "星空聯盟金卡或合格商務艙",
       "依星盟資格使用指定館別"
      ]
     ],
     "note": "LifeMiles 會員每位同行者扣 1 次可用額度。未滿 2 歲嬰兒免費，同行者須符合出發機場、日期及航空公司條件。"
    },
    {
     "code": "CTG",
     "area": "國內線安檢後 2 樓，電梯旁 · 04:00–22:00",
     "name": "Avianca VIP Lounge · 國內線",
     "kind": "自營",
     "access": "須持當日從本站出發的合格 Avianca 集團或星盟航班登機證及附照片證件。",
     "guest": "依下列資格",
     "links": [
      699,
      193,
      194,
      700
     ],
     "rules": [
      [
       "Business Class Americas",
       "憑合格商務艙登機證入場"
      ],
      [
       "LifeMiles Magno",
       "最多 4 位，含最多 2 名未成年同行者"
      ],
      [
       "LifeMiles Diamond、Gold",
       "最多 2 名未滿 18 歲兒童免費"
      ],
      [
       "LifeMiles Silver、Red Plus",
       "須有有效會籍及可用額度"
      ],
      [
       "星空聯盟金卡或合格商務艙",
       "依星盟資格使用指定館別"
      ]
     ],
     "note": "LifeMiles 會員每位同行者扣 1 次可用額度。未滿 2 歲嬰兒免費，同行者須符合出發機場、日期及航空公司條件。"
    },
    {
     "code": "BAQ",
     "area": "國內線 11 號門斜對面 · 05:00–22:00",
     "name": "Avianca VIP Lounge · 國內線",
     "kind": "自營",
     "access": "須持當日從本站出發的合格 Avianca 集團或星盟航班登機證及附照片證件。",
     "guest": "依下列資格",
     "links": [
      699,
      193,
      194,
      700
     ],
     "rules": [
      [
       "Business Class Americas",
       "憑合格商務艙登機證入場"
      ],
      [
       "LifeMiles Magno",
       "最多 4 位，含最多 2 名未成年同行者"
      ],
      [
       "LifeMiles Diamond、Gold",
       "最多 2 名未滿 18 歲兒童免費"
      ],
      [
       "LifeMiles Silver、Red Plus",
       "須有有效會籍及可用額度"
      ],
      [
       "星空聯盟金卡或合格商務艙",
       "依星盟資格使用指定館別"
      ]
     ],
     "note": "LifeMiles 會員每位同行者扣 1 次可用額度。未滿 2 歲嬰兒免費，同行者須符合出發機場、日期及航空公司條件。"
    },
    {
     "code": "BGA",
     "area": "國內線安檢後 2 樓，5 號門斜對面 · 05:00–21:00",
     "name": "Avianca VIP Lounge · 國內線",
     "kind": "自營",
     "access": "須持當日從本站出發的合格 Avianca 集團或星盟航班登機證及附照片證件。",
     "guest": "依下列資格",
     "links": [
      699,
      193,
      194,
      700
     ],
     "rules": [
      [
       "Business Class Americas",
       "憑合格商務艙登機證入場"
      ],
      [
       "LifeMiles Magno",
       "最多 4 位，含最多 2 名未成年同行者"
      ],
      [
       "LifeMiles Diamond、Gold",
       "最多 2 名未滿 18 歲兒童免費"
      ],
      [
       "LifeMiles Silver、Red Plus",
       "須有有效會籍及可用額度"
      ],
      [
       "星空聯盟金卡或合格商務艙",
       "依星盟資格使用指定館別"
      ]
     ],
     "note": "LifeMiles 會員每位同行者扣 1 次可用額度。未滿 2 歲嬰兒免費，同行者須符合出發機場、日期及航空公司條件。"
    },
    {
     "code": "BOG",
     "area": "T1 出境查驗後走廊末端 3 樓 · 03:30–00:00",
     "name": "Avianca Diamond Lounge · 國際線",
     "kind": "自營",
     "access": "須持當日從本站出發的合格 Avianca 集團或星盟航班登機證及附照片證件。",
     "guest": "依下列資格",
     "links": [
      699,
      193,
      194
     ],
     "rules": [
      [
       "Business Class INSIGNIA",
       "憑當日合格商務艙登機證入場"
      ],
      [
       "LifeMiles Magno",
       "最多 4 位，含最多 2 名未成年同行者"
      ],
      [
       "LifeMiles Diamond",
       "最多 2 名未滿 18 歲兒童免費"
      ]
     ],
     "note": "LifeMiles 會員每位同行者扣 1 次可用額度。未滿 2 歲嬰兒免費，同行者須符合出發機場、日期及航空公司條件。"
    },
    {
     "code": "BOG",
     "area": "T1 出境查驗後走廊末端 · 03:30–00:00",
     "name": "Avianca Gold Lounge · 國際線",
     "kind": "自營",
     "access": "須持當日從本站出發的合格 Avianca 集團或星盟航班登機證及附照片證件。",
     "guest": "依下列資格",
     "links": [
      699,
      193,
      194
     ],
     "rules": [
      [
       "Business Class Americas",
       "憑合格商務艙登機證入場"
      ],
      [
       "LifeMiles Magno",
       "最多 4 位，含最多 2 名未成年同行者"
      ],
      [
       "LifeMiles Diamond、Gold",
       "最多 2 名未滿 18 歲兒童免費"
      ],
      [
       "LifeMiles Silver、Red Plus",
       "須有有效會籍及可用額度"
      ],
      [
       "星空聯盟金卡或合格商務艙",
       "依星盟資格使用指定館別"
      ]
     ],
     "note": "LifeMiles 會員每位同行者扣 1 次可用額度。未滿 2 歲嬰兒免費，同行者須符合出發機場、日期及航空公司條件。"
    },
    {
     "code": "SAL",
     "area": "國際線 10 號門對面 · 05:00–22:00，週二、四、六至 22:30",
     "name": "Avianca VIP Lounge",
     "kind": "自營",
     "access": "須持當日從本站出發的合格 Avianca 集團或星盟航班登機證及附照片證件。",
     "guest": "依下列資格",
     "links": [
      699,
      193,
      194
     ],
     "rules": [
      [
       "Business Class Americas",
       "憑合格商務艙登機證入場"
      ],
      [
       "LifeMiles Magno",
       "最多 4 位，含最多 2 名未成年同行者"
      ],
      [
       "LifeMiles Diamond、Gold",
       "最多 2 名未滿 18 歲兒童免費"
      ],
      [
       "LifeMiles Silver、Red Plus",
       "須有有效會籍及可用額度"
      ],
      [
       "星空聯盟金卡或合格商務艙",
       "依星盟資格使用指定館別"
      ]
     ],
     "note": "LifeMiles 會員每位同行者扣 1 次可用額度。未滿 2 歲嬰兒免費，同行者須符合出發機場、日期及航空公司條件。"
    },
    {
     "code": "UIO",
     "area": "國際線候機區，A11 對面 · 24 小時",
     "name": "Sala VIP Internacional",
     "kind": "合約",
     "access": "限搭乘 Avianca 自營國際航班的商務艙或 LifeMiles Magno、Diamond、Gold 會員。",
     "guest": "依當站邀請，請於報到時確認。",
     "links": [
      193,
      699
     ]
    },
    {
     "code": "GYE",
     "area": "國際線出境候機區，依 Avianca 邀請指引往 10 號門斜對面 · 24 小時",
     "name": "Aeropuertos VIP Club",
     "kind": "合約",
     "access": "限搭乘 Avianca 自營國際航班的商務艙或 LifeMiles Magno、Diamond、Gold 會員。",
     "guest": "依當站邀請，請於報到時確認。",
     "links": [
      193,
      699
     ]
    },
    {
     "code": "LIM",
     "area": "國際線主安檢站後，4 樓 · 24 小時",
     "name": "The Club LIM",
     "kind": "合約",
     "access": "限搭乘 Avianca 自營國際航班的商務艙或 LifeMiles Magno、Diamond、Gold 會員。",
     "guest": "依當站邀請，請於報到時確認。",
     "links": [
      193,
      699
     ]
    },
    {
     "code": "SCL",
     "area": "國際線安檢後 E 指廊 · 24 小時",
     "name": "Salón Lagos",
     "kind": "合約",
     "access": "限搭乘 Avianca 自營國際航班的商務艙或 LifeMiles Magno、Diamond、Gold 會員。",
     "guest": "依當站邀請，請於報到時確認。",
     "links": [
      193,
      699
     ]
    }
   ]
  },
  "CM": {
   "guide": 195,
   "stations": [
    {
     "code": "BOG",
     "area": "國際線夾層 · A6 附近搭電扶梯下樓 · 03:00–21:30",
     "name": "Copa Club Bogotá",
     "kind": "自營",
     "access": "單次券限 230 開頭機票、搭 Copa 自營航班且館內有空位時購買。",
     "guest": "依下列資格",
     "links": [
      195,
      196,
      701
     ],
     "rules": [
      [
       "單次入場券",
       "一券一人，可帶未滿 2 歲嬰兒。未滿 18 歲須由成人陪同。"
      ],
      [
       "Priority Pass",
       "依持有的會籍、入場時段及各館規定"
      ]
     ],
     "note": "單次券每人 4 小時內 40 美元、4 至 8 小時 50 美元、8 至 12 小時 80 美元，另加當地稅。"
    },
    {
     "code": "GUA",
     "area": "國際線北區 14 號門旁 · 03:30–16:30",
     "name": "Copa Club Guatemala",
     "kind": "自營",
     "access": "單次券限 230 開頭機票、搭 Copa 自營航班且館內有空位時購買。",
     "guest": "依下列資格",
     "links": [
      195,
      196,
      701
     ],
     "rules": [
      [
       "單次入場券",
       "一券一人，可帶未滿 2 歲嬰兒。未滿 18 歲須由成人陪同。"
      ],
      [
       "Priority Pass",
       "依持有的會籍、入場時段及各館規定"
      ]
     ],
     "note": "單次券每人 4 小時內 40 美元、4 至 8 小時 50 美元、8 至 12 小時 80 美元，另加當地稅。"
    },
    {
     "code": "PTY",
     "area": "T1 · 130 與 133 號門上方 2 樓 · 05:30–22:15",
     "name": "Copa Club T1",
     "kind": "自營",
     "access": "單次券限 230 開頭機票、搭 Copa 自營航班且館內有空位時購買。",
     "guest": "依下列資格",
     "links": [
      195,
      196,
      701
     ],
     "rules": [
      [
       "單次入場券",
       "一券一人，可帶未滿 2 歲嬰兒。未滿 18 歲須由成人陪同。"
      ],
      [
       "Priority Pass",
       "依持有的會籍、入場時段及各館規定"
      ]
     ],
     "note": "單次券每人 4 小時內 40 美元、4 至 8 小時 50 美元、8 至 12 小時 80 美元，另加當地稅。巴拿馬 T1、T2 只能擇一使用。"
    },
    {
     "code": "PTY",
     "area": "T2 · 208 號門旁搭電梯或電扶梯上 3 樓 · 05:30–22:15",
     "name": "Copa Club T2",
     "kind": "自營",
     "access": "單次券限 230 開頭機票、搭 Copa 自營航班且館內有空位時購買。",
     "guest": "依下列資格",
     "links": [
      195,
      196,
      701,
      197
     ],
     "rules": [
      [
       "合格商務艙、PreferMember 及星空聯盟金卡",
       "依當日航班、會籍與邀請入場"
      ],
      [
       "單次入場券",
       "一券一人，可帶未滿 2 歲嬰兒。未滿 18 歲須由成人陪同。"
      ],
      [
       "Priority Pass",
       "依持有的會籍、入場時段及各館規定"
      ]
     ],
     "note": "單次券每人 4 小時內 40 美元、4 至 8 小時 50 美元、8 至 12 小時 80 美元，另加當地稅。巴拿馬 T1、T2 只能擇一使用。"
    },
    {
     "code": "SJO",
     "area": "國際線 17 號登機門旁上層 · 04:30–20:00",
     "name": "Copa Club San José",
     "kind": "自營",
     "access": "依 Copa 當日合格航班及邀請入場。本站不在 Copa 單次券適用機場內。",
     "guest": "依邀請資格",
     "links": [
      195,
      196
     ]
    },
    {
     "code": "SDQ",
     "area": "國際線 B 航廈 2 樓北指廊，B4 對面",
     "name": "Copa Club Santo Domingo",
     "kind": "自營",
     "access": "請持 Copa 當日合格航班登機證向航空公司確認入場。本站不適用 Copa 單次券。",
     "guest": "依邀請資格",
     "links": [
      702,
      703,
      196
     ]
    }
   ]
  },
  "AR": {
   "guide": 198,
   "stations": [
    {
     "code": "EZE",
     "area": "國際出發區",
     "name": "Salón Cóndor",
     "kind": "自營",
     "access": "搭乘阿根廷航空國際或區域航班，或符合天合聯盟資格。",
     "guest": "依下列資格",
     "links": [
      198
     ],
     "rules": [
      [
       "阿根廷航空商務艙或豪華經濟艙",
       "符合條件的本人免費"
      ],
      [
       "Aerolíneas Plus Platino",
       "最多 1 位"
      ],
      [
       "Aerolíneas Plus Diamante",
       "最多 3 位"
      ],
      [
       "天合聯盟商務艙",
       "合格商務艙旅客免費"
      ],
      [
       "天合聯盟 Elite Plus",
       "最多 1 位"
      ],
      [
       "Aerolíneas Plus Oro",
       "本人及同筆訂位最多 2 位同行者，每人 40 美元"
      ]
     ],
     "note": "Oro 會員可於起飛至少 4 小時前透過客服購買，或在櫃檯依空位購買。"
    }
   ]
  },
  "AM": {
   "guide": 199,
   "stations": [
    {
     "code": "MEX",
     "area": "T2 · 國際線",
     "name": "Salón Premier Internacional",
     "kind": "自營",
     "access": "持當日國際線出發 Premier 艙登機證，於櫃台出示。",
     "guest": "依當站確認",
     "links": [
      200,
      201
     ]
    },
    {
     "code": "SFO",
     "name": "Delta Sky Club",
     "area": "T1 · C3 附近",
     "kind": "夥伴",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      60
     ]
    },
    {
     "code": "BOG",
     "area": "國際線 A1 對面 3 樓 · 24 小時",
     "name": "LATAM Lounge",
     "kind": "夥伴",
     "access": "憑墨西哥航空合格商務艙登機證使用。",
     "guest": "憑艙等限本人。",
     "links": [
      706
     ]
    }
   ]
  },
  "QR": {
   "guide": 202,
   "stations": [
    {
     "code": "SIN",
     "area": "T1",
     "name": "Qatar Airways Premium Lounge",
     "kind": "自營",
     "access": "限搭乘卡達航空或寰宇一家航班的付費頭等艙及符合貴賓室資格的付費商務艙旅客。",
     "guest": "僅本人",
     "links": [
      203,
      204
     ]
    },
    {
     "code": "LHR",
     "area": "T4",
     "name": "Qatar Airways Premium Lounge",
     "kind": "自營",
     "access": "搭乘卡達航空頭等艙，或商務艙 Classic、Comfort、Elite 票種。",
     "guest": "依當站確認",
     "links": [
      205,
      206
     ]
    },
    {
     "code": "BKK",
     "area": "D 區 · 3 樓",
     "name": "Qatar Airways Premium Lounge",
     "kind": "自營",
     "access": "限搭乘卡達航空或寰宇一家航班的付費頭等艙及符合貴賓室資格的付費商務艙旅客。",
     "guest": "僅本人",
     "links": [
      207,
      208
     ]
    },
    {
     "code": "BEY",
     "area": "",
     "name": "Qatar Airways Premium Lounge",
     "kind": "自營",
     "access": "搭乘卡達航空頭等艙，或持附貴賓室資格的商務艙機票。",
     "guest": "依當站確認",
     "links": [
      209,
      210
     ]
    },
    {
     "code": "DOH",
     "area": "南區免稅廣場 B 指廊 3 樓，從黃色燈熊右側搭電梯或電扶梯",
     "name": "Al Safwa First Lounge",
     "kind": "自營",
     "access": "搭乘卡達航空頭等艙，或持 Privilege Club 白金卡搭卡達航空商務艙。",
     "guest": "依當站確認",
     "links": [
      211,
      847,
      846
     ],
     "note": "單憑白金卡搭經濟艙，或單憑寰宇一家綠寶石會籍，均不能使用本館。"
    },
    {
     "code": "DOH",
     "area": "南區 · 黃色燈熊（Lamp Bear）旁",
     "name": "Al Mourjan Business Lounge South",
     "kind": "自營",
     "access": "卡達航空頭等艙、商務艙 Classic、Comfort、Elite，以及寰宇一家合格頭等艙、商務艙旅客。",
     "guest": "同行者須另具入場資格。",
     "links": [
      849,
      844
     ],
     "note": "商務艙 Lite 與經濟艙可向報到櫃檯、旅行社或卡達航空營業處洽購南館入場。"
    },
    {
     "code": "DOH",
     "area": "北區 · C 指廊，俯瞰 The Orchard，近 C、D、E 登機區",
     "name": "Al Mourjan Business Lounge – The Garden",
     "kind": "自營",
     "access": "卡達航空頭等艙、商務艙 Classic、Comfort、Elite，以及寰宇一家合格頭等艙、商務艙旅客。",
     "guest": "同行者須另具入場資格。",
     "links": [
      845,
      844
     ],
     "note": "商務艙 Lite 不適用本館。持南館付費入場憑證請前往南區。"
    },
    {
     "code": "DOH",
     "area": "1 樓 · A1",
     "name": "Platinum Lounge South",
     "kind": "自營",
     "access": "Privilege Club 白金卡或寰宇一家綠寶石。",
     "guest": "依下列資格",
     "links": [
      214,
      846,
      398
     ],
     "rules": [
      [
       "Privilege Club 白金卡",
       "最多 2 人"
      ],
      [
       "寰宇一家綠寶石",
       "1 位搭乘合格寰宇一家航班的旅客"
      ]
     ],
     "note": "以 Privilege Club 會籍攜伴時，雙方均須搭卡達航空銷售且執飛的航班，起飛時間相差不得超過 3 小時。寰宇一家紅寶石可另購本館入場。"
    },
    {
     "code": "DOH",
     "area": "1 樓 · A1",
     "name": "Gold Lounge South",
     "kind": "自營",
     "access": "Privilege Club 金卡、白金卡或寰宇一家藍寶石、綠寶石。",
     "guest": "依下列資格",
     "links": [
      214,
      846,
      398
     ],
     "rules": [
      [
       "Privilege Club 白金卡",
       "最多 2 人"
      ],
      [
       "Privilege Club 金卡",
       "1 人"
      ],
      [
       "寰宇一家綠寶石、藍寶石",
       "1 位搭乘合格寰宇一家航班的旅客"
      ]
     ],
     "note": "以 Privilege Club 會籍攜伴時，雙方均須搭卡達航空銷售且執飛的航班，起飛時間相差不得超過 3 小時。寰宇一家紅寶石可另購本館入場。"
    },
    {
     "code": "DOH",
     "area": "2 樓 · C14",
     "name": "Platinum & Gold Lounge North",
     "kind": "自營",
     "access": "Privilege Club 金卡、白金卡或寰宇一家藍寶石、綠寶石。",
     "guest": "依下列資格",
     "links": [
      214,
      846,
      398
     ],
     "rules": [
      [
       "Privilege Club 白金卡",
       "最多 2 人"
      ],
      [
       "Privilege Club 金卡",
       "1 人"
      ],
      [
       "寰宇一家綠寶石、藍寶石",
       "1 位搭乘合格寰宇一家航班的旅客"
      ]
     ],
     "note": "以 Privilege Club 會籍攜伴時，雙方均須搭卡達航空銷售且執飛的航班，起飛時間相差不得超過 3 小時。寰宇一家紅寶石可另購本館入場。"
    },
    {
     "code": "DOH",
     "area": "南區免稅廣場 1 樓，B1 登機門旁 · 24 小時",
     "name": "Silver Lounge South",
     "kind": "自營",
     "access": "Privilege Club 銀卡以上、卡達航空頭等艙及商務艙 Classic、Comfort、Elite。",
     "guest": "銀卡限本人。另有有效同行券者須由會員本人在場兌換。",
     "links": [
      215,
      848,
      846
     ],
     "note": "單憑商務艙 Lite 票無法入場。寰宇一家紅寶石可洽購。"
    },
    {
     "code": "LHR",
     "area": "T4 · 2 樓，6 號登機門對面",
     "name": "Qatar Airways Frequent Flyer Lounge",
     "kind": "自營",
     "access": "Privilege Club 銀卡以上及寰宇一家藍寶石、綠寶石會員。",
     "guest": "依當站確認",
     "links": [
      216
     ]
    },
    {
     "code": "GRU",
     "area": "T3 國際線 · 出境查驗後搭免稅店對面電扶梯上夾層 · 24 小時",
     "name": "LATAM Lounge",
     "kind": "夥伴",
     "access": "以下會籍權益限搭乘卡達航空 QR774。",
     "guest": "依下列資格",
     "links": [
      707
     ],
     "rules": [
      [
       "寰宇一家綠寶石、藍寶石",
       "可帶 1 位"
      ],
      [
       "Privilege Club Silver",
       "限本人"
      ]
     ]
    }
   ]
  },
  "EK": {
   "guide": 217,
   "stations": [
    {
     "code": "HKG",
     "area": "7 樓 · 40 號登機門旁",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙、商務艙 Saver、Flex 或 Flex Plus，或持 Skywards 金卡、白金卡。",
     "guest": "依資格區分",
     "rules": [
      [
       "金卡",
       "同班 1 人"
      ],
      [
       "白金卡",
       "同班 1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "links": [
      218,
      219,
      12
     ]
    },
    {
     "code": "BKK",
     "area": "SAT-1 · 4 樓",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙、商務艙 Saver、Flex 或 Flex Plus，或持 Skywards 金卡、白金卡。",
     "guest": "依資格區分",
     "rules": [
      [
       "金卡",
       "同班 1 人"
      ],
      [
       "白金卡",
       "同班 1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "links": [
      218,
      220
     ]
    },
    {
     "code": "NRT",
     "area": "",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙、商務艙 Saver、Flex 或 Flex Plus，或持 Skywards 金卡、白金卡。",
     "guest": "依資格區分",
     "rules": [
      [
       "金卡",
       "同班 1 人"
      ],
      [
       "白金卡",
       "同班 1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "links": [
      218
     ]
    },
    {
     "code": "SIN",
     "area": "",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙、商務艙 Saver、Flex 或 Flex Plus，或持 Skywards 金卡、白金卡。",
     "guest": "依資格區分",
     "rules": [
      [
       "金卡",
       "同班 1 人"
      ],
      [
       "白金卡",
       "同班 1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "links": [
      218
     ]
    },
    {
     "code": "LHR",
     "area": "",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙、商務艙 Saver、Flex 或 Flex Plus，或持 Skywards 金卡、白金卡。",
     "guest": "依資格區分",
     "rules": [
      [
       "金卡",
       "同班 1 人"
      ],
      [
       "白金卡",
       "同班 1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "links": [
      218
     ]
    },
    {
     "code": "LAX",
     "area": "",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙、商務艙 Saver、Flex 或 Flex Plus，或持 Skywards 金卡、白金卡。",
     "guest": "依資格區分",
     "rules": [
      [
       "金卡",
       "同班 1 人"
      ],
      [
       "白金卡",
       "同班 1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "links": [
      218
     ]
    },
    {
     "code": "JFK",
     "area": "",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙、商務艙 Saver、Flex 或 Flex Plus，或持 Skywards 金卡、白金卡。",
     "guest": "依資格區分",
     "rules": [
      [
       "金卡",
       "同班 1 人"
      ],
      [
       "白金卡",
       "同班 1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "links": [
      218
     ]
    },
    {
     "code": "CDG",
     "area": "",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙、商務艙 Saver、Flex 或 Flex Plus，或持 Skywards 金卡、白金卡。",
     "guest": "依資格區分",
     "rules": [
      [
       "金卡",
       "同班 1 人"
      ],
      [
       "白金卡",
       "同班 1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "links": [
      218
     ]
    },
    {
     "code": "DXB",
     "area": "T3 · A、B、C 指廊",
     "name": "Emirates Business Class Lounge",
     "kind": "自營",
     "access": "頭等艙、商務艙 Saver、Flex、Flex Plus 或 Skywards 銀卡以上會員。",
     "guest": "依資格區分",
     "rules": [
      [
       "商務艙 Saver、Flex、Flex Plus",
       "憑機票限本人"
      ],
      [
       "Skywards 銀卡",
       "限本人"
      ],
      [
       "Skywards 金卡",
       "1 位成人或兒童"
      ],
      [
       "Skywards 白金卡",
       "1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "links": [
      221
     ],
     "note": "商務艙 Special、豪華經濟艙或經濟艙票本身不含免費入場。可視空位付費，限起飛前 4 小時內。攜伴須同搭 EK 班號且由阿聯酋或澳航執飛的同一班機。"
    },
    {
     "code": "DXB",
     "area": "T3 · A、B 指廊。C 指廊頭等艙館暫停開放，請改往 B 指廊。",
     "name": "Emirates First Class Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙或持 Skywards 白金卡。",
     "guest": "Skywards 白金卡可攜 1 位成人及 2 位未滿 17 歲兒童，須搭同班 EK 班號的阿聯酋或澳航航班。",
     "links": [
      221
     ]
    },
    {
     "code": "CAI",
     "area": "T2 國際線出發區 2 樓，第二道安檢及免稅區上方",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙、商務艙 Saver、Flex、Flex Plus，或持 Skywards 金卡或白金卡。",
     "guest": "依下列資格",
     "links": [
      218,
      727
     ],
     "rules": [
      [
       "Skywards 金卡",
       "可帶 1 位成人或兒童"
      ],
      [
       "Skywards 白金卡",
       "可帶 1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "note": "同行者須搭乘同班 EK 班號的阿聯酋或澳航航班。商務艙 Special 本身不含入場。開羅館不開放付費入場。"
    },
    {
     "code": "CPT",
     "area": "國際線出境管制區",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙、商務艙 Saver、Flex、Flex Plus，或持 Skywards 金卡或白金卡。",
     "guest": "依下列資格",
     "links": [
      218
     ],
     "rules": [
      [
       "Skywards 金卡",
       "可帶 1 位成人或兒童"
      ],
      [
       "Skywards 白金卡",
       "可帶 1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "note": "同行者須搭乘同班 EK 班號的阿聯酋或澳航航班。商務艙 Special 本身不含入場。另有付費入場，視空位供應。"
    },
    {
     "code": "JNB",
     "area": "國際出發區 A 航廈",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘阿聯酋頭等艙、商務艙 Saver、Flex、Flex Plus，或持 Skywards 金卡或白金卡。",
     "guest": "依下列資格",
     "links": [
      218
     ],
     "rules": [
      [
       "Skywards 金卡",
       "可帶 1 位成人或兒童"
      ],
      [
       "Skywards 白金卡",
       "可帶 1 位成人及 2 位未滿 17 歲兒童"
      ]
     ],
     "note": "同行者須搭乘同班 EK 班號的阿聯酋或澳航航班。商務艙 Special 本身不含入場。另有付費入場，視空位供應。"
    },
    {
     "code": "SYD",
     "area": "國際線 T1 出境後 3 樓，58 號登機門附近 · 04:00–08:30、17:10–21:15",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘合格阿聯酋航班，依艙等、票價或會籍入場。",
     "guest": "依下列資格",
     "links": [
      218,
      128
     ],
     "rules": [
      [
       "頭等艙、商務艙 Saver、Flex、Flex Plus",
       "依票種限本人"
      ],
      [
       "Skywards 金卡",
       "1 位成人或兒童"
      ],
      [
       "Skywards 白金卡",
       "1 位成人及 2 位未滿 17 歲兒童"
      ],
      [
       "經濟艙、豪經艙、商務艙 Special",
       "單憑票種需付費，視空位供應"
      ]
     ],
     "note": "攜伴須符合同行航班條件。付費入場限預定起飛前 4 小時內，每人未稅 155 美元，Skywards 會員未稅 125 美元。"
    },
    {
     "code": "MEL",
     "area": "國際線 T2 安檢後 3 樓，10 號登機門附近",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘合格阿聯酋航班，依艙等、票價或會籍入場。",
     "guest": "依下列資格",
     "links": [
      218,
      828
     ],
     "rules": [
      [
       "頭等艙、商務艙 Saver、Flex、Flex Plus",
       "依票種限本人"
      ],
      [
       "Skywards 金卡",
       "1 位成人或兒童"
      ],
      [
       "Skywards 白金卡",
       "1 位成人及 2 位未滿 17 歲兒童"
      ],
      [
       "經濟艙、豪經艙、商務艙 Special",
       "單憑票種需付費，視空位供應"
      ]
     ],
     "note": "攜伴須符合同行航班條件。付費入場限預定起飛前 4 小時內，每人未稅 155 美元，Skywards 會員未稅 125 美元。"
    },
    {
     "code": "BNE",
     "area": "國際航廈安檢後 3 樓，75 號登機門附近",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘合格阿聯酋航班，依艙等、票價或會籍入場。",
     "guest": "依下列資格",
     "links": [
      218,
      829
     ],
     "rules": [
      [
       "頭等艙、商務艙 Saver、Flex、Flex Plus",
       "依票種限本人"
      ],
      [
       "Skywards 金卡",
       "1 位成人或兒童"
      ],
      [
       "Skywards 白金卡",
       "1 位成人及 2 位未滿 17 歲兒童"
      ],
      [
       "經濟艙、豪經艙、商務艙 Special",
       "單憑票種需付費，視空位供應"
      ]
     ],
     "note": "攜伴須符合同行航班條件。付費入場限預定起飛前 4 小時內，每人未稅 155 美元，Skywards 會員未稅 125 美元。"
    },
    {
     "code": "PER",
     "area": "國際線 T1 安檢後 1 樓",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘合格阿聯酋航班，依艙等、票價或會籍入場。",
     "guest": "依下列資格",
     "links": [
      218,
      813
     ],
     "rules": [
      [
       "頭等艙、商務艙 Saver、Flex、Flex Plus",
       "依票種限本人"
      ],
      [
       "Skywards 金卡",
       "1 位成人或兒童"
      ],
      [
       "Skywards 白金卡",
       "1 位成人及 2 位未滿 17 歲兒童"
      ],
      [
       "經濟艙、豪經艙、商務艙 Special",
       "單憑票種需付費，視空位供應"
      ]
     ],
     "note": "攜伴須符合同行航班條件。付費入場限預定起飛前 4 小時內，每人未稅 155 美元，Skywards 會員未稅 125 美元。"
    },
    {
     "code": "AKL",
     "area": "國際航廈出境後 2 樓，Strata 與澳航館之間",
     "name": "Emirates Lounge",
     "kind": "自營",
     "access": "搭乘合格阿聯酋航班，依艙等、票價或會籍入場。",
     "guest": "依下列資格",
     "links": [
      218,
      792
     ],
     "rules": [
      [
       "頭等艙、商務艙 Saver、Flex、Flex Plus",
       "依票種限本人"
      ],
      [
       "Skywards 金卡",
       "1 位成人或兒童"
      ],
      [
       "Skywards 白金卡",
       "1 位成人及 2 位未滿 17 歲兒童"
      ],
      [
       "經濟艙、豪經艙、商務艙 Special",
       "單憑票種需付費，視空位供應"
      ]
     ],
     "note": "攜伴須符合同行航班條件。付費入場限預定起飛前 4 小時內，每人未稅 155 美元，Skywards 會員未稅 125 美元。"
    },
    {
     "code": "CHC",
     "area": "國際線出境後，29 號登機門對面",
     "name": "Manaia Lounge",
     "kind": "合約",
     "access": "限阿聯酋當日出發的受邀旅客，請憑當班登機證或邀請入場。",
     "guest": "依阿聯酋當班邀請。",
     "links": [
      791,
      218
     ],
     "note": "此為合作館，阿聯酋自營館的單次付費方案不適用。"
    }
   ]
  },
  "EY": {
   "guide": 222,
   "stations": [
    {
     "code": "JFK",
     "area": "T4",
     "name": "Etihad Lounge",
     "kind": "夥伴",
     "access": "搭乘阿提哈德航空且享有貴賓室權益的旅客，起飛前 3.5 小時開放入場。",
     "guest": "依當站確認",
     "links": [
      223,
      224
     ]
    },
    {
     "code": "IAD",
     "area": "A 廊 · A14 登機門旁",
     "name": "Etihad Lounge",
     "kind": "夥伴",
     "access": "搭乘阿提哈德航空且享有貴賓室權益的旅客，起飛前 3.5 小時開放入場。",
     "guest": "依當站確認",
     "links": [
      223,
      224,
      643
     ]
    },
    {
     "code": "LHR",
     "area": "T4 · 5 號登機門旁",
     "name": "Gulf Air Lounge",
     "kind": "夥伴",
     "access": "EY068 的 The Residence 及頭等艙旅客，或 EY062、064、066 享入場權益的旅客。",
     "guest": "依當站確認",
     "note": "倫敦館整修期間適用，依當日公告為準。",
     "links": [
      223,
      224
     ]
    },
    {
     "code": "LHR",
     "area": "T4 · 10 號登機門旁",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "EY068 商務艙及符合資格的 Etihad Guest 會員。",
     "guest": "依當站確認",
     "note": "倫敦館整修期間適用，依當日公告為準。",
     "links": [
      223,
      224
     ]
    },
    {
     "code": "AUH",
     "area": "A 航廈 · C、D 指廊之間，往美國預先通關區前",
     "name": "Business Lounge",
     "kind": "自營",
     "access": "搭乘阿提哈德執飛的航班，依商務艙票種或已選定的 Etihad Guest 禮遇入場。",
     "guest": "依下列資格",
     "links": [
      223,
      224,
      841,
      842
     ],
     "rules": [
      [
       "商務艙 Comfort、Deluxe",
       "含本人入場"
      ],
      [
       "商務艙 Value",
       "一般須另付費，另有適用會籍禮遇者除外"
      ],
      [
       "銀卡、金卡",
       "須已選用貴賓室禮遇。金卡可帶同筆訂位 1 人"
      ],
      [
       "另購入場",
       "可預訂，限預定起飛前 4 小時內"
      ]
     ],
     "note": "上述商務艙票種適用於 2025 年 3 月 4 日起開立或重開的一般機票，GuestSeat 哩程票請依兌換條件確認。"
    },
    {
     "code": "AUH",
     "area": "A 航廈 · C、D 指廊之間，往美國預先通關區前",
     "name": "First Lounge",
     "kind": "自營",
     "access": "搭乘阿提哈德執飛的 The Residence 或頭等艙，或持已選用頭等艙館禮遇的 Etihad Guest 會籍。",
     "guest": "依下列資格",
     "links": [
      223,
      224,
      842
     ],
     "rules": [
      [
       "白金卡",
       "同筆訂位 1 人"
      ],
      [
       "鑽石卡",
       "同筆訂位 2 人"
      ],
      [
       "商務艙旅客",
       "可預購頭等艙館入場，限預定起飛前 4 小時內"
      ]
     ]
    }
   ]
  },
  "TK": {
   "guide": 225,
   "stations": [
    {
     "code": "TPE",
     "area": "第二航廈 · 出發時確認環亞接待區",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      226,
      227
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 7 樓，40 號登機門附近",
     "name": "Turkish Airlines Lounge",
     "kind": "自營",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      228,
      227,
      12
     ]
    },
    {
     "code": "NRT",
     "area": "T1 南翼 · 第 4 衛星樓 47 號登機門旁",
     "name": "Turkish Airlines Lounge",
     "kind": "自營",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      229
     ]
    },
    {
     "code": "BKK",
     "area": "D 區 · 過 D8 後右側",
     "name": "Turkish Airlines Lounge",
     "kind": "自營",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      229
     ]
    },
    {
     "code": "JFK",
     "area": "T1 · 2、3 號登機門旁",
     "name": "Turkish Airlines Lounge",
     "kind": "自營",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      229
     ]
    },
    {
     "code": "IAD",
     "area": "B 指廊 · B43 旁，B42 對面",
     "name": "Turkish Airlines Lounge",
     "kind": "自營",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      229,
      643
     ]
    },
    {
     "code": "EDI",
     "area": "2 樓 · 16 號登機門旁",
     "name": "Turkish Airlines Lounge",
     "kind": "自營",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      229
     ]
    },
    {
     "code": "LHR",
     "area": "T2",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      226,
      227
     ]
    },
    {
     "code": "HND",
     "area": "T3",
     "name": "ANA Lounge",
     "kind": "夥伴",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      226,
      227
     ]
    },
    {
     "code": "SIN",
     "area": "T1",
     "name": "SATS Premier Lounge",
     "kind": "合約",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      226,
      227
     ]
    },
    {
     "code": "CDG",
     "area": "T1",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      226,
      227
     ]
    },
    {
     "code": "PVG",
     "area": "T2",
     "name": "Air China Business Lounge 71",
     "kind": "夥伴",
     "access": "搭乘土航國際線商務艙或持符合資格的 Miles&Smiles 會籍，報到時確認入場。",
     "guest": "依當站確認",
     "links": [
      226,
      227
     ]
    },
    {
     "code": "TPE",
     "area": "T2",
     "name": "The Star",
     "kind": "夥伴",
     "access": "星空聯盟金卡會員持當日星空聯盟航班登機證。",
     "guest": "可帶 1 位同班機旅客。",
     "links": [
      230,
      8,
      22
     ]
    },
    {
     "code": "IST",
     "area": "國際線出境區 · C1 登機門對面",
     "name": "Turkish Airlines Lounge Miles&Smiles",
     "kind": "自營",
     "access": "搭乘國際線的星空聯盟金卡及土航 Elite、Elite Plus 會員。",
     "guest": "依會籍區分",
     "rules": [
      [
       "星空聯盟金卡",
       "同班 1 人"
      ],
      [
       "Elite、Elite Plus 搭土航",
       "1 人或配偶與未滿 25 歲子女"
      ]
     ],
     "links": [
      231,
      850
     ]
    },
    {
     "code": "IST",
     "area": "國際線出境區 · E1 登機門對面",
     "name": "Turkish Airlines Lounge Business",
     "kind": "自營",
     "access": "搭乘土航或其他星空聯盟國際線商務艙，或星盟國際線頭等艙。",
     "guest": "憑商務艙機票限本人，星盟頭等艙可攜 1 人。",
     "links": [
      231,
      850
     ]
    },
    {
     "code": "IST",
     "area": "國內線 · 從 G6、G7 登機門對面搭電梯，亦可使用航廈外專用入口",
     "name": "Turkish Airlines Lounge Business · 國內線",
     "kind": "自營",
     "access": "搭乘土航國內線商務艙或持 Miles&Smiles Elite Plus 會籍。",
     "guest": "Elite Plus 可帶 1 人，或配偶及子女。",
     "links": [
      851,
      850
     ]
    },
    {
     "code": "IST",
     "area": "國內線 · 從 G6、G7 登機門對面搭電梯，亦可使用航廈外專用入口",
     "name": "Turkish Airlines Lounge Miles&Smiles · 國內線",
     "kind": "自營",
     "access": "搭乘土航國內線，依會籍入場。",
     "guest": "依下列資格",
     "links": [
      851,
      850
     ],
     "rules": [
      [
       "Classic Plus",
       "不限艙等，限本人"
      ],
      [
       "Elite",
       "可帶 1 人，或配偶及子女"
      ],
      [
       "星空聯盟金卡",
       "可帶同班機 1 人"
      ],
      [
       "Classic",
       "可付費入場"
      ]
     ]
    },
    {
     "code": "GRU",
     "area": "T3 · 23:00–翌日 02:00",
     "name": "Espaço Banco Safra Lounge",
     "kind": "合約",
     "access": "僅適用土耳其航空當日合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星空聯盟金卡",
       "可帶 1 位符合條件的同行者"
      ]
     ],
     "note": "此為土航公告的使用時段。"
    },
    {
     "code": "EZE",
     "area": "國際線 2 樓，9 號門對面 · 24 小時",
     "name": "Star Alliance Lounge",
     "kind": "合約",
     "access": "僅適用土耳其航空當日合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      715
     ],
     "rules": [
      [
       "土航商務艙",
       "憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星空聯盟金卡",
       "可帶 1 位符合條件的同行者"
      ]
     ],
     "note": "此為土航公告的使用時段。"
    },
    {
     "code": "BOG",
     "area": "國際線 · 04:00–23:00",
     "name": "Avianca VIP Lounge",
     "kind": "合約",
     "access": "僅適用土耳其航空當日合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      699
     ],
     "rules": [
      [
       "土航商務艙",
       "憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星空聯盟金卡",
       "可帶 1 位符合條件的同行者"
      ]
     ],
     "note": "此為土航公告的使用時段。"
    },
    {
     "code": "BOG",
     "area": "國際線 T1 · A6 附近夾層 · 03:00–21:00",
     "name": "Copa Club Bogotá",
     "kind": "合約",
     "access": "僅適用土耳其航空當日合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      195
     ],
     "rules": [
      [
       "土航商務艙",
       "憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星空聯盟金卡",
       "可帶 1 位符合條件的同行者"
      ]
     ],
     "note": "此為土航公告的使用時段。"
    },
    {
     "code": "PTY",
     "area": "T1 · 130 號門附近 · 05:30–21:30",
     "name": "Copa Club T1",
     "kind": "合約",
     "access": "僅適用土耳其航空當日合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      195
     ],
     "rules": [
      [
       "土航商務艙",
       "憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星空聯盟金卡",
       "可帶 1 位符合條件的同行者"
      ]
     ],
     "note": "此為土航公告的使用時段。"
    },
    {
     "code": "PTY",
     "area": "T2 · 208 號門附近 · 05:30–21:00",
     "name": "Copa Club T2",
     "kind": "合約",
     "access": "僅適用土耳其航空當日合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      195
     ],
     "rules": [
      [
       "土航商務艙",
       "憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星空聯盟金卡",
       "可帶 1 位符合條件的同行者"
      ]
     ],
     "note": "此為土航公告的使用時段。"
    },
    {
     "code": "HAV",
     "area": "T3 · 24 小時",
     "name": "Salón CIP",
     "kind": "合約",
     "access": "僅適用土耳其航空當日合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星空聯盟金卡",
       "可帶 1 位符合條件的同行者"
      ]
     ],
     "note": "此為土航公告的使用時段。"
    },
    {
     "code": "NBO",
     "area": "T1E 國際出發區，3 號登機門旁 · 24 小時",
     "name": "Turkish Airlines Star Alliance Lounge",
     "kind": "自營",
     "access": "搭乘土航國際航班，憑合格艙等或會籍入場。",
     "guest": "依下列資格",
     "links": [
      229,
      714,
      716
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ]
    },
    {
     "code": "ALG",
     "area": "2 號大廳 · 配合航班",
     "name": "Salon SGSIA",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "ALG",
     "area": "T4 · 配合航班",
     "name": "Air Algérie Catering",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "ORN",
     "area": "T1 · 配合航班",
     "name": "Air Algérie Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "COO",
     "area": "主航廈 · 24 小時",
     "name": "AHS Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "OUA",
     "area": "主航廈 · 24 小時",
     "name": "Yennenga Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "OUA",
     "area": "T1 · 24 小時",
     "name": "Salon CIP",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "OUA",
     "area": "主航廈 · 24 小時",
     "name": "Servair Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "DLA",
     "area": "T1 · 配合航班",
     "name": "MTN Lounge Doualair",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "NSI",
     "area": "T1 · 24 小時",
     "name": "Salon Privatif",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "NDJ",
     "area": "主航廈 · 配合航班",
     "name": "Tchad Handling Services",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "FIH",
     "area": "國際航廈 · 24 小時",
     "name": "Salon VIP",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "JIB",
     "area": "主航廈 · 24 小時",
     "name": "Salon CIP",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "HBE",
     "area": "T1 · 24 小時",
     "name": "National Logistics SAE",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "CAI",
     "area": "T3 出發區，依當日登機門指定館別 · 24 小時",
     "name": "EGYPTAIR Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      237
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "HRG",
     "area": "T1 · 24 小時",
     "name": "National Logistics SAE",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "SSH",
     "area": "T1 · 24 小時",
     "name": "Pearl Assist",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "ADD",
     "area": "T2 A13 登機門對面 · 24 小時",
     "name": "Cloud Nine Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      240
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "LBV",
     "area": "T1 · 至當日末班機",
     "name": "Salon Samba",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "BJL",
     "area": "國際出發區 · 24 小時",
     "name": "Roumieh",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "ACC",
     "area": "T3 出發大廳 3 樓，C3 對面 · 05:00–翌日 01:00",
     "name": "Sanbra Priority Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      733
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "CKY",
     "area": "T1 · 週一 12:00–00:00，週二 14:00–翌日 02:00，週三 18:00–00:00，週四 07:00–16:00，週五、日 06:00–00:00，週六 03:00–21:00",
     "name": "Salon Nimba",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "ABJ",
     "area": "主航廈 · 24 小時",
     "name": "Aeria VIP Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "PNR",
     "area": "主航廈 · 24 小時",
     "name": "Salon Ébène",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "MRA",
     "area": "主航廈 · 24 小時",
     "name": "Altaie Company Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "TNR",
     "area": "C 航廈 · 24 小時",
     "name": "Primeclass Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "BKO",
     "area": "T1 · 24 小時",
     "name": "Bravia Platinum",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "NKC",
     "area": "主航廈 · 起飛前 4 小時開放",
     "name": "Ya Marhaba",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "MRU",
     "area": "T1，28 號門對面 · 06:00–23:00",
     "name": "Amédée Maingard Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "CMN",
     "area": "T1 · 24 小時",
     "name": "Le Zénith I Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "RAK",
     "area": "T1 · 24 小時",
     "name": "L’Oasis VIP Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "MPM",
     "area": "A 航廈 · 04:30 至末班機",
     "name": "FNB by Pearl Assist",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "NIM",
     "area": "主航廈 · 24 小時",
     "name": "Salon CIP",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "ABV",
     "area": "國際航廈 · 04:00–00:00",
     "name": "SDS Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "LOS",
     "area": "T2 · 配合航班",
     "name": "Sapphire Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      344
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "KGL",
     "area": "主航廈免稅店後方 · 24 小時",
     "name": "Pearl Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      738
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "DSS",
     "area": "T1 · 24 小時",
     "name": "Odyssée Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "DSS",
     "area": "T1 · 24 小時",
     "name": "Infinite Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "DSS",
     "area": "T1 · 24 小時",
     "name": "Topkapi Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "SEZ",
     "area": "國際出發區 1 樓 · 配合航班",
     "name": "Salon Vallée de Mai",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      743
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "FNA",
     "area": "主航廈 · 24 小時",
     "name": "McLeod Airport Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "CPT",
     "area": "國際航廈，過 A3 登機門後 · 04:00–翌日 00:30",
     "name": "Bidvest Premier Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      735
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "JNB",
     "area": "A 航廈國際出發區夾層 · 07:00–23:30",
     "name": "SAA Premium Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      243
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "DAR",
     "area": "T3，2 樓 C4 登機門對面 · 24 小時",
     "name": "Twiga Business Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      736
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "JRO",
     "area": "主航廈，3、4 號門附近 · 週一、三、五、日 24 小時，週二、四、六 05:00–22:00",
     "name": "Twiga Lounge by Aspire",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      737
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以上為土航旅客適用時段，持信用卡入場時段另計。"
    },
    {
     "code": "ZNZ",
     "area": "T3，1、2 號門旁 · 24 小時",
     "name": "Marhaba Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      739
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "TUN",
     "area": "T1 免稅店附近 · 24 小時",
     "name": "Privilege Lounge Tunis",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      740
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "EBB",
     "area": "國際出發區，靠近登機門 · 24 小時",
     "name": "Karibuni Lounge",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      741
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "以土航邀請所列館別及使用時段為準。"
    },
    {
     "code": "LUN",
     "area": "國際出發區 2 樓，4 號門附近 · 配合航班",
     "name": "Pearl Lounge Zambia",
     "kind": "合約",
     "access": "限搭乘當日土耳其航空合格國際線，由報到櫃檯指定館別。",
     "guest": "依下列資格",
     "links": [
      716,
      714,
      742
     ],
     "rules": [
      [
       "土航商務艙",
       "僅憑艙等限本人"
      ],
      [
       "Miles&Smiles Elite、Elite Plus 或星盟金卡",
       "可帶 1 位合格同行者"
      ]
     ],
     "note": "土航標示 T3，館方入場指南標示 T2。請在報到時依當日邀請確認航廈及通行方式。"
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ]
  },
  "WY": {
   "guide": 232,
   "stations": [
    {
     "code": "MCT",
     "area": "馬斯喀特出發區",
     "name": "Oman Air Business Class Lounge",
     "kind": "自營",
     "access": "依阿曼航空票種或 Sindbad 會籍入場。",
     "guest": "依下列資格",
     "links": [
      853,
      397,
      398
     ],
     "rules": [
      [
       "商務艙、Business Studio",
       "憑合格機票入場"
      ],
      [
       "Sindbad 銀卡、金卡搭國際線經濟艙",
       "限預定起飛前 3 小時內，純國內線經濟艙不適用"
      ],
      [
       "國內線與國際線互轉",
       "兩段均由阿曼航空執飛，銀卡及金卡可在下一段起飛前 3 小時內入場"
      ],
      [
       "金卡按寰宇一家藍寶石資格",
       "可帶 1 人，雙方須搭聯盟成員銷售及執飛的合格航班"
      ]
     ],
     "note": "員工優惠票 AD／ID 不適用銀卡及金卡的貴賓室權益。"
    },
    {
     "code": "MCT",
     "area": "出境證照查驗後 1 樓",
     "name": "Oman Air Business Studio Lounge",
     "kind": "自營",
     "access": "限持阿曼航空 Business Studio 機票的旅客。",
     "guest": "同行者須另具資格，請依入場邀請確認。",
     "links": [
      854
     ],
     "note": "一般商務艙及單憑 Sindbad 金卡、銀卡無法使用本館。"
    },
    {
     "code": "BKK",
     "area": "3 樓 · E、G 區交界，祈禱室對面",
     "name": "Oman Air Lounge",
     "kind": "自營",
     "access": "阿曼航空商務艙、Sindbad 金卡及搭乘國際線的銀卡旅客可入場，其他旅客可洽付費入場。",
     "guest": "金卡按寰宇一家藍寶石資格可邀 1 人，雙方皆須搭聯盟成員銷售且執飛的合格航班。其他資格另查。",
     "links": [
      233,
      397,
      398
     ]
    }
   ]
  },
  "MS": {
   "guide": 234,
   "stations": [
    {
     "code": "NRT",
     "area": "T1 南翼",
     "name": "ANA Lounge",
     "kind": "夥伴",
     "access": "搭乘星空聯盟執飛航班的商務艙旅客或星空聯盟金卡會員。",
     "guest": "商務艙僅本人，星空聯盟金卡可攜同班 1 人",
     "links": [
      235,
      236
     ]
    },
    {
     "code": "CAI",
     "area": "T3 國際線 3 樓免稅店後左轉往 F 區，右手側 · 24 小時",
     "name": "Alioth Lounge",
     "kind": "自營",
     "access": "埃及航空國際線商務艙或符合資格的星空聯盟金卡，依登機區及當日邀請入場。",
     "guest": "同行者須另具資格或取得航空公司邀請。",
     "links": [
      237
     ]
    },
    {
     "code": "CAI",
     "area": "T3 國際線 3 樓免稅店後右轉往 G 區 · 24 小時",
     "name": "Gienah Lounge",
     "kind": "自營",
     "access": "埃及航空國際線商務艙或符合資格的星空聯盟金卡，依登機區及當日邀請入場。",
     "guest": "同行者須另具資格或取得航空公司邀請。",
     "links": [
      237
     ]
    },
    {
     "code": "CAI",
     "area": "T3 國際線 往 F 區，經 Alioth 及第一段電動步道，F10 前左側 · 24 小時",
     "name": "Almeisan Lounge",
     "kind": "自營",
     "access": "埃及航空國際線商務艙或符合資格的星空聯盟金卡，依登機區及當日邀請入場。",
     "guest": "同行者須另具資格或取得航空公司邀請。",
     "links": [
      237
     ]
    },
    {
     "code": "CAI",
     "area": "T3 國內線 4 樓，免稅店後往 F 區左側 · 03:00–23:59",
     "name": "Elteir Lounge (MS Lounge)",
     "kind": "自營",
     "access": "T3 國內線出發旅客，須取得埃及航空的本館入場資格。",
     "guest": "同行者須另具資格或取得航空公司邀請。",
     "links": [
      237
     ]
    },
    {
     "code": "CAI",
     "area": "T2 出發區，往 E 區通過 T2 安檢後右側 · 24 小時",
     "name": "CAC Lounge",
     "kind": "合約",
     "access": "限登機門位於 T2 且符合埃及航空貴賓室資格的旅客。",
     "guest": "同行者須另具資格或取得航空公司邀請。",
     "links": [
      237
     ]
    },
    {
     "code": "CAI",
     "area": "季節性航廈出發區 · 24 小時",
     "name": "Loloa Lounge",
     "kind": "合約",
     "access": "限從季節性航廈搭乘埃及航空且持當日貴賓室邀請的旅客。",
     "guest": "同行者須另具資格或取得航空公司邀請。",
     "links": [
      237
     ]
    }
   ]
  },
  "ET": {
   "guide": 238,
   "stations": [
    {
     "code": "NRT",
     "area": "T1 南翼",
     "name": "ANA Lounge",
     "kind": "夥伴",
     "access": "搭乘星空聯盟執飛航班的商務艙旅客或星空聯盟金卡會員。",
     "guest": "商務艙僅本人，星空聯盟金卡可攜同班 1 人",
     "links": [
      235,
      239
     ]
    },
    {
     "code": "ADD",
     "area": "T2 出發層 A13 登機門對面 · 24 小時",
     "name": "Cloud Nine Lounge",
     "kind": "自營",
     "access": "須持從本站出發的 Cloud Nine 商務艙登機證。轉機時只看下一段艙等，抵達段搭商務艙、續程經濟艙無法憑前段入場。",
     "guest": "依會籍及當日航班規定。",
     "links": [
      240
     ],
     "note": "預計起飛前 5 小時起可入場。轉機旅客通過安檢後上樓至出發層，左轉往 A13。"
    },
    {
     "code": "ADD",
     "area": "T2 出發層 A13 登機門對面 · 24 小時",
     "name": "ShebaMiles Platinum Lounge",
     "kind": "自營",
     "access": "限衣索比亞航空 ShebaMiles 白金卡會員。",
     "guest": "依會籍及當日航班規定。",
     "links": [
      240
     ],
     "note": "預計起飛前 5 小時起可入場。轉機旅客通過安檢後上樓至出發層，左轉往 A13。"
    },
    {
     "code": "ADD",
     "area": "T2 出發層 A13 登機門對面 · 24 小時",
     "name": "Star Alliance Gold Lounge",
     "kind": "自營",
     "access": "ShebaMiles 金卡或其他星空聯盟金卡會員。",
     "guest": "依會籍及當日航班規定。",
     "links": [
      240
     ],
     "note": "預計起飛前 5 小時起可入場。轉機旅客通過安檢後上樓至出發層，左轉往 A13。"
    },
    {
     "code": "ADD",
     "area": "T2 出發大廳內側走廊，靠近 A13",
     "name": "ShebaMiles Silver Lounge",
     "kind": "自營",
     "access": "限衣索比亞航空 ShebaMiles 銀卡會員。",
     "guest": "依會籍及當日航班規定。",
     "links": [
      240
     ],
     "note": "預計起飛前 5 小時起可入場。轉機旅客通過安檢後上樓至出發層，左轉往 A13。"
    },
    {
     "code": "NBO",
     "area": "T1A 國際線 2 樓，17 號門附近",
     "name": "Pride Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718,
      719
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    },
    {
     "code": "NBO",
     "area": "T1A 國際線出發區",
     "name": "Simba Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ]
  },
  "SA": {
   "guide": 242,
   "stations": [
    {
     "code": "JNB",
     "area": "A 航廈國際線出發免稅區，搭電扶梯上夾層 · 06:00–翌日 00:30",
     "name": "The Lounge · Premium 國際出發館",
     "kind": "自營",
     "access": "南非航空商務艙及 Voyager 銀卡須搭乘自營航班。Voyager 金卡以上本人及同行者可搭自營或南非航空銷售的航班。",
     "guest": "依下列資格",
     "links": [
      243,
      725
     ],
     "rules": [
      [
       "自營商務艙或 Voyager 銀卡、Silver Elect",
       "限本人"
      ],
      [
       "Voyager 金卡、Gold Elect",
       "1 位"
      ],
      [
       "Voyager 終身白金卡",
       "3 位"
      ],
      [
       "Voyager 白金卡、Platinum Elect",
       "2 位"
      ],
      [
       "星空聯盟金卡",
       "本人和同行者均須搭乘星盟航班，可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "JNB",
     "area": "A 航廈國際線出發免稅區，搭電扶梯上夾層 · 06:00–翌日 00:30",
     "name": "The Lounge · Platinum 國際出發館",
     "kind": "自營",
     "access": "本人及同行者須搭乘南非航空執飛或銷售的航班。",
     "guest": "依下列資格",
     "links": [
      243,
      725
     ],
     "rules": [
      [
       "Voyager 終身白金卡",
       "3 位"
      ],
      [
       "Voyager 白金卡、Platinum Elect",
       "2 位"
      ]
     ]
    },
    {
     "code": "JNB",
     "area": "國際線入境海關後左側搭電梯至 1 樓 · 04:30–12:30",
     "name": "SAA Arrivals Lounge · 國際抵達館",
     "kind": "自營",
     "access": "限南非航空自營國際線抵達。本人及同行者須符合抵達航班條件。",
     "guest": "依下列資格",
     "links": [
      243
     ],
     "rules": [
      [
       "商務艙、Voyager 金卡或 Gold Elect",
       "限本人"
      ],
      [
       "Voyager 終身白金卡、白金卡或 Platinum Elect",
       "可帶 1 位"
      ]
     ],
     "note": "單憑星空聯盟金卡無法使用此抵達館。"
    },
    {
     "code": "JNB",
     "area": "B 航廈國內線安檢後右轉，搭電梯至 3 樓正前方 · 04:30–21:00",
     "name": "The Lounge · Premium 國內線",
     "kind": "自營",
     "access": "商務艙限自營航班。Voyager 會員及其同行者須搭乘南非航空執飛或銷售的航班。",
     "guest": "依下列資格",
     "links": [
      243
     ],
     "rules": [
      [
       "自營商務艙、Voyager 銀卡或 Silver Elect",
       "限本人"
      ],
      [
       "Voyager 金卡、Gold Elect",
       "1 位"
      ],
      [
       "Voyager 終身白金卡",
       "3 位"
      ],
      [
       "Voyager 白金卡、Platinum Elect",
       "2 位"
      ],
      [
       "星空聯盟金卡",
       "本人和同行者均須搭乘星盟航班，可帶 1 位同班機旅客"
      ],
      [
       "Velocity Gold、Platinum、The Club",
       "可帶 1 位，雙方均須搭乘南非航空"
      ]
     ]
    },
    {
     "code": "JNB",
     "area": "B 航廈國內線安檢後右轉，搭電梯至 3 樓正前方 · 04:30–21:00",
     "name": "The Lounge · Platinum 國內線",
     "kind": "自營",
     "access": "本人及同行者須搭乘南非航空執飛或銷售的航班。",
     "guest": "依下列資格",
     "links": [
      243
     ],
     "rules": [
      [
       "Voyager 終身白金卡",
       "3 位"
      ],
      [
       "Voyager 白金卡、Platinum Elect",
       "2 位"
      ]
     ]
    },
    {
     "code": "CPT",
     "area": "國內線管制區 4 樓 · 週一至五 04:30–21:00，週六、日 05:30–21:00",
     "name": "The Lounge · Premium 國內線",
     "kind": "自營",
     "access": "商務艙限自營航班。Voyager 會員及其同行者須搭乘南非航空執飛或銷售的航班。",
     "guest": "依下列資格",
     "links": [
      243
     ],
     "rules": [
      [
       "自營商務艙、Voyager 銀卡或 Silver Elect",
       "限本人"
      ],
      [
       "Voyager 金卡、Gold Elect",
       "1 位"
      ],
      [
       "Voyager 終身白金卡",
       "3 位"
      ],
      [
       "Voyager 白金卡、Platinum Elect",
       "2 位"
      ],
      [
       "星空聯盟金卡",
       "本人和同行者均須搭乘星盟航班，可帶 1 位同班機旅客"
      ],
      [
       "Velocity Gold、Platinum、The Club",
       "可帶 1 位，雙方均須搭乘南非航空"
      ]
     ]
    },
    {
     "code": "CPT",
     "area": "國內線管制區 4 樓 · 週一至五 04:30–21:00，週六、日 05:30–21:00",
     "name": "The Lounge · Platinum 國內線",
     "kind": "自營",
     "access": "本人及同行者須搭乘南非航空執飛或銷售的航班。",
     "guest": "依下列資格",
     "links": [
      243
     ],
     "rules": [
      [
       "Voyager 終身白金卡",
       "3 位"
      ],
      [
       "Voyager 白金卡、Platinum Elect",
       "2 位"
      ]
     ]
    },
    {
     "code": "DUR",
     "area": "國內線管制區 3 樓 · 週一至六 04:30–20:00，週日 05:30–20:00",
     "name": "The Lounge · Premium 國內線",
     "kind": "自營",
     "access": "商務艙限自營航班。Voyager 會員及其同行者須搭乘南非航空執飛或銷售的航班。",
     "guest": "依下列資格",
     "links": [
      243
     ],
     "rules": [
      [
       "自營商務艙、Voyager 銀卡或 Silver Elect",
       "限本人"
      ],
      [
       "Voyager 金卡、Gold Elect",
       "1 位"
      ],
      [
       "Voyager 終身白金卡",
       "3 位"
      ],
      [
       "Voyager 白金卡、Platinum Elect",
       "2 位"
      ],
      [
       "星空聯盟金卡",
       "本人和同行者均須搭乘星盟航班，可帶 1 位同班機旅客"
      ],
      [
       "Velocity Gold、Platinum、The Club",
       "可帶 1 位，雙方均須搭乘南非航空"
      ]
     ]
    },
    {
     "code": "PLZ",
     "area": "國內出發區 1 樓夾層 · 06:00–19:00",
     "name": "The Lounge · Premium 國內線",
     "kind": "自營",
     "access": "商務艙限自營航班。Voyager 會員及其同行者須搭乘南非航空執飛或銷售的航班。",
     "guest": "依下列資格",
     "links": [
      243,
      725
     ],
     "rules": [
      [
       "自營商務艙、Voyager 銀卡或 Silver Elect",
       "限本人"
      ],
      [
       "Voyager 金卡、Gold Elect",
       "1 位"
      ],
      [
       "Voyager 終身白金卡",
       "3 位"
      ],
      [
       "Voyager 白金卡、Platinum Elect",
       "2 位"
      ],
      [
       "星空聯盟金卡",
       "本人和同行者均須搭乘星盟航班，可帶 1 位同班機旅客"
      ],
      [
       "Velocity Gold、Platinum、The Club",
       "可帶 1 位，雙方均須搭乘南非航空"
      ]
     ]
    }
   ]
  },
  "AT": {
   "guide": 244,
   "stations": [
    {
     "code": "DXB",
     "area": "",
     "name": "Marhaba Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空的 Safar Flyer 金卡、白金卡會員。",
     "guest": "依當站確認",
     "links": [
      245
     ]
    },
    {
     "code": "FRA",
     "area": "",
     "name": "Primeclass Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空的 Safar Flyer 金卡、白金卡會員。",
     "guest": "依當站確認",
     "links": [
      245
     ]
    },
    {
     "code": "LHR",
     "area": "",
     "name": "Heathrow Premium Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空的 Safar Flyer 金卡、白金卡會員。",
     "guest": "依當站確認",
     "links": [
      245
     ]
    },
    {
     "code": "LGW",
     "area": "",
     "name": "No1 Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空的 Safar Flyer 金卡、白金卡會員。",
     "guest": "依當站確認",
     "links": [
      245
     ]
    },
    {
     "code": "CDG",
     "area": "",
     "name": "Extime Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空的 Safar Flyer 金卡、白金卡會員。",
     "guest": "依當站確認",
     "links": [
      245
     ]
    },
    {
     "code": "AMS",
     "area": "",
     "name": "Aspire Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空的 Safar Flyer 金卡、白金卡會員。",
     "guest": "依當站確認",
     "links": [
      245
     ]
    },
    {
     "code": "BCN",
     "area": "",
     "name": "Joan Miró VIP Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空的 Safar Flyer 金卡、白金卡會員。",
     "guest": "依當站確認",
     "links": [
      245
     ]
    },
    {
     "code": "MAD",
     "area": "",
     "name": "Iberia Premium Lounge Velázquez",
     "kind": "夥伴",
     "access": "搭乘摩洛哥皇家航空的 Safar Flyer 金卡、白金卡會員。",
     "guest": "依當站確認",
     "links": [
      245
     ]
    },
    {
     "code": "LIS",
     "area": "",
     "name": "ANA Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空的 Safar Flyer 金卡、白金卡會員。",
     "guest": "依當站確認",
     "links": [
      245
     ]
    },
    {
     "code": "DOH",
     "area": "北區 · C 指廊，俯瞰 The Orchard，近 C、D、E 登機區",
     "name": "Al Mourjan Business Lounge – The Garden",
     "kind": "夥伴",
     "access": "搭乘寰宇一家指定航空公司合資格的商務艙或頭等艙，依票種確認。",
     "guest": "依當站確認",
     "links": [
      246,
      844,
      845
     ]
    },
    {
     "code": "CMN",
     "area": "T1 國際線出發區",
     "name": "Le Zénith I Lounge",
     "kind": "自營",
     "access": "搭乘摩洛哥皇家航空合格航班，憑當日登機證與 Safar Flyer 會籍或商務艙邀請入場。",
     "guest": "依下列資格",
     "links": [
      245,
      732
     ],
     "rules": [
      [
       "Safar Flyer 金卡、白金卡",
       "可帶 1 位同行者"
      ],
      [
       "商務艙",
       "憑當日貴賓室邀請入場"
      ]
     ]
    },
    {
     "code": "CMN",
     "area": "國內線出發區",
     "name": "Le Médina Lounge",
     "kind": "自營",
     "access": "搭乘摩洛哥皇家航空合格航班，憑當日登機證與 Safar Flyer 會籍或商務艙邀請入場。",
     "guest": "依下列資格",
     "links": [
      245,
      732
     ],
     "rules": [
      [
       "Safar Flyer 金卡、白金卡",
       "可帶 1 位同行者"
      ],
      [
       "商務艙",
       "憑當日貴賓室邀請入場"
      ]
     ]
    },
    {
     "code": "ABJ",
     "area": "國際出發區",
     "name": "Aeria Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "ABV",
     "area": "國際出發區",
     "name": "Menzies",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "ACC",
     "area": "T3 出發大廳 3 樓，C3 登機門對面",
     "name": "Sanbra Priority Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245,
      733
     ]
    },
    {
     "code": "AGA",
     "area": "國內線出發區",
     "name": "ONDA Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "ALG",
     "area": "國際出發區",
     "name": "VIP Air Algérie Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "BKO",
     "area": "國際出發區",
     "name": "Zira Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "BGF",
     "area": "國際出發區",
     "name": "Privéle VIP Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "BJL",
     "area": "國際出發區",
     "name": "Lounge First Class",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "BZV",
     "area": "國際出發區",
     "name": "Ebène Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "CKY",
     "area": "國際出發區",
     "name": "Nimba Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "COO",
     "area": "國際出發區",
     "name": "AHS Business Class Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "DSS",
     "area": "國際出發區",
     "name": "Infinite Airport Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "DLA",
     "area": "國際出發區",
     "name": "Doualair VIP Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "FNA",
     "area": "國際出發區",
     "name": "Summa VIP Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "FIH",
     "area": "國際出發區",
     "name": "Le Meilleur Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "LOS",
     "area": "T2 出境安檢後 1 樓",
     "name": "The Atelier Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245,
      734
     ]
    },
    {
     "code": "CAI",
     "area": "依當日出發航廈前往指定 AHLEIN Premium 館",
     "name": "AHLEIN Premium Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "LBV",
     "area": "國際出發區",
     "name": "Samba Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "LFW",
     "area": "國際出發區",
     "name": "Kormsa Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "SSG",
     "area": "國際出發區",
     "name": "VIPA Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "RAK",
     "area": "T1 出發區",
     "name": "L’Oasis VIP Lounge",
     "kind": "自營",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "Safar Flyer 金卡或白金卡可帶 1 位。",
     "links": [
      245,
      716
     ]
    },
    {
     "code": "ROB",
     "area": "國際出發區",
     "name": "VIP RIA Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "NIM",
     "area": "國際出發區",
     "name": "CIP Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "OUA",
     "area": "國際出發區",
     "name": "Private Lounge Zoodo",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "TUN",
     "area": "國際出發區",
     "name": "VIP Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    },
    {
     "code": "NSI",
     "area": "國際出發區",
     "name": "Gold First Class Lounge",
     "kind": "合約",
     "access": "搭乘摩洛哥皇家航空合格航班，購票時登錄 Safar Flyer 會員號碼或報到時出示金卡、白金卡，依當日指定館別入場。",
     "guest": "合作館攜伴須依當日邀請。",
     "links": [
      245
     ]
    }
   ]
  },
  "RJ": {
   "guide": 247,
   "stations": [
    {
     "code": "AMM",
     "area": "國際線出境安檢後，經免稅店搭專用電梯至 4 樓 · 24 小時",
     "name": "Crown Lounge",
     "kind": "自營",
     "access": "搭乘約旦皇家航空出發，依票種或 Royal Club 會籍使用。",
     "guest": "依下列資格",
     "links": [
      248,
      855
     ],
     "rules": [
      [
       "Crown 商務艙",
       "起飛前 6 小時內入場"
      ],
      [
       "金卡、白金卡",
       "可帶 1 人"
      ],
      [
       "銀卡",
       "可用 1,500 哩兌換"
      ],
      [
       "其他旅客",
       "可預購或現場付費"
      ]
     ],
     "note": "非商務艙旅客限起飛前 3 小時內使用。信用卡方案另有攜伴與費用規定。"
    },
    {
     "code": "DOH",
     "area": "1 樓 · A1",
     "name": "Platinum Lounge South",
     "kind": "夥伴",
     "access": "搭乘約旦皇家航空且持有寰宇一家綠寶石會籍。",
     "guest": "依當站確認",
     "links": [
      249,
      250
     ]
    },
    {
     "code": "DOH",
     "area": "1 樓 · A1",
     "name": "Gold Lounge South",
     "kind": "夥伴",
     "access": "搭乘約旦皇家航空且持有寰宇一家藍寶石、綠寶石會籍。",
     "guest": "依當站確認",
     "links": [
      249,
      250
     ]
    },
    {
     "code": "DOH",
     "area": "2 樓 · C14",
     "name": "Platinum & Gold Lounge North",
     "kind": "夥伴",
     "access": "搭乘約旦皇家航空且持有寰宇一家藍寶石、綠寶石會籍。",
     "guest": "依當站確認",
     "links": [
      249,
      250
     ]
    },
    {
     "code": "DOH",
     "area": "北區 · C 指廊，俯瞰 The Orchard，近 C、D、E 登機區",
     "name": "Al Mourjan Business Lounge – The Garden",
     "kind": "夥伴",
     "access": "搭乘寰宇一家指定航空公司合資格的商務艙或頭等艙，依票種確認。",
     "guest": "依當站確認",
     "links": [
      246,
      844,
      845
     ]
    }
   ]
  },
  "SV": {
   "guide": 856,
   "stations": [
    {
     "code": "JED",
     "area": "T1 · 24 小時",
     "name": "AlFursan Lounge",
     "kind": "自營",
     "access": "憑沙烏地航空當班入場資格或適用的 AlFursan 會員權益。各艙等也可憑符合資格的方案或入場券使用。",
     "guest": "依入場憑證確認，同行者須有相應資格。",
     "links": [
      856
     ],
     "note": "僅持一般經濟艙登機證不保證免費入場。"
    },
    {
     "code": "NBO",
     "area": "T1A 國際線 2 樓，17 號門附近",
     "name": "Pride Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718,
      719
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    },
    {
     "code": "NBO",
     "area": "T1A 國際線出發區",
     "name": "Simba Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    }
   ]
  },
  "ME": {
   "guide": 252,
   "stations": [
    {
     "code": "BEY",
     "area": "國際線證照查驗後上樓",
     "name": "MEA Cedar Lounge",
     "kind": "自營",
     "access": "適用中東航空合格商務艙旅客及天合聯盟 Elite Plus 會員，請按當日邀請入場。",
     "guest": "依資格",
     "rules": [
      [
       "卡面標示天合聯盟 Elite Plus",
       "搭乘合格國際線可帶 1 位同班旅客"
      ],
      [
       "僅憑合格商務艙機票",
       "限本人"
      ]
     ],
     "links": [
      253,
      254,
      255,
      252
     ]
    }
   ]
  },
  "KQ": {
   "guide": 256,
   "stations": [
    {
     "code": "NBO",
     "area": "T1A 國際線 2 樓，17 號門附近 · 24 小時",
     "name": "Pride Lounge",
     "kind": "自營",
     "access": "肯亞航空商務艙及符合資格的天合聯盟 Elite Plus 會員可入場。經濟艙購券視座位供應。",
     "guest": "依下列資格",
     "links": [
      257,
      718,
      719
     ],
     "rules": [
      [
       "商務艙、合格會籍",
       "攜伴依當日航班與會籍規定"
      ],
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "付費券不可轉讓或退費。"
    },
    {
     "code": "NBO",
     "area": "T1A 國際線出發區 · 24 小時",
     "name": "Simba Lounge",
     "kind": "自營",
     "access": "肯亞航空商務艙及符合資格的天合聯盟 Elite Plus 會員可入場。經濟艙購券視座位供應。",
     "guest": "依下列資格",
     "links": [
      257,
      718
     ],
     "rules": [
      [
       "商務艙、合格會籍",
       "攜伴依當日航班與會籍規定"
      ],
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "付費券不可轉讓或退費。"
    },
    {
     "code": "NBO",
     "area": "T1C 國際線 1 樓，6 號門旁 · 24 小時",
     "name": "Asante Lounge",
     "kind": "自營",
     "access": "肯亞航空商務艙及符合資格的天合聯盟 Elite Plus 會員可入場。經濟艙購券視座位供應。",
     "guest": "依下列資格",
     "links": [
      257,
      718,
      720
     ],
     "rules": [
      [
       "商務艙、合格會籍",
       "攜伴依當日航班與會籍規定"
      ],
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "付費券不可轉讓或退費。"
    },
    {
     "code": "NBO",
     "area": "T1D 國內線地面層，1 號門旁",
     "name": "Msafiri Lounge",
     "kind": "自營",
     "access": "限肯亞航空國內線。符合資格的天合聯盟 Elite Plus 會員可依會籍使用，付費邀請另計。",
     "guest": "依下列資格",
     "links": [
      241,
      718,
      721
     ],
     "rules": [
      [
       "成人受邀旅客",
       "前 3 小時每人 25 美元"
      ],
      [
       "Elite Plus 邀請優惠",
       "每位受邀旅客 10 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲 10 美元，未滿 2 歲免費"
      ]
     ],
     "note": "付費入場服務時間為 05:00–翌日 00:01，視現場空位供應。"
    }
   ]
  },
  "CX": {
   "guide": 258,
   "stations": [
    {
     "code": "TPE",
     "area": "T1 · 4 樓",
     "name": "國泰航空貴賓室",
     "kind": "自營",
     "access": "國泰銷售並執飛航班的頭等艙、商務艙乘客或銀卡以上會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙或銀卡",
       "限本人"
      ],
      [
       "頭等艙或金卡",
       "1 人"
      ],
      [
       "鑽石卡",
       "2 人"
      ]
     ],
     "links": [
      259,
      260,
      261
     ],
     "note": "依國泰會員身分攜伴時，同行者須同一筆訂位，或同日搭乘相同航線，並與會員一起入場。寰宇一家會籍另按聯盟資格。"
    },
    {
     "code": "KHH",
     "area": "國際航廈 3 樓 · 出境安檢後左側",
     "name": "中華航空貴賓室",
     "kind": "夥伴",
     "access": "依國泰報到櫃檯指定的貴賓室入場。",
     "guest": "依當站確認",
     "links": [
      262,
      463
     ]
    },
    {
     "code": "KHH",
     "area": "國際航廈 3 樓 · 出境安檢後左側",
     "name": "南苑貴賓室",
     "kind": "合約",
     "access": "依國泰報到櫃檯指定的貴賓室入場。",
     "guest": "依當站確認",
     "links": [
      263,
      463
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 7 樓，1–4 號登機門旁",
     "name": "寰宇堂頭等貴賓室",
     "kind": "自營",
     "access": "國泰合資格頭等艙乘客或鑽石卡會員。",
     "guest": "頭等艙 1 人，鑽石卡 2 人",
     "note": "重開初期，憑其他寰宇一家航空公司的頭等艙或綠寶石會籍入場者，請改用玉衡堂頭等貴賓室。",
     "links": [
      264,
      260,
      261,
      12
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 6 樓，63 號登機門旁",
     "name": "玉衡堂頭等貴賓室",
     "kind": "自營",
     "access": "國泰合資格頭等艙乘客或鑽石卡會員。",
     "guest": "頭等艙 1 人，鑽石卡 2 人",
     "note": "寰宇一家綠寶石會員也可依資格入場。",
     "links": [
      265,
      260,
      261,
      12
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 7 樓，6 號登機門旁",
     "name": "玲瓏堂",
     "kind": "自營",
     "access": "國泰銷售並執飛航班的頭等艙、商務艙乘客或銀卡以上會員。",
     "guest": "依入場資格",
     "note": "寰宇堂商務貴賓室翻新期間可改用本室。",
     "rules": [
      [
       "商務艙或銀卡",
       "限本人"
      ],
      [
       "頭等艙或金卡",
       "1 人"
      ],
      [
       "鑽石卡",
       "2 人"
      ]
     ],
     "links": [
      266,
      260,
      261,
      267,
      12
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 6 樓，35 號登機門旁",
     "name": "逸連堂",
     "kind": "自營",
     "access": "國泰銷售並執飛航班的頭等艙、商務艙乘客或銀卡以上會員。",
     "guest": "依入場資格",
     "note": "另設頭等艙與國泰鑽石卡會員專屬休憩區。",
     "rules": [
      [
       "商務艙或銀卡",
       "限本人"
      ],
      [
       "頭等艙或金卡",
       "1 人"
      ],
      [
       "鑽石卡",
       "2 人"
      ]
     ],
     "links": [
      268,
      260,
      261,
      12
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 6 樓，65 號登機門旁",
     "name": "玉衡堂商務貴賓室",
     "kind": "自營",
     "access": "國泰銷售並執飛航班的頭等艙、商務艙乘客或銀卡以上會員。",
     "guest": "依入場資格",
     "note": "館內閱覽間及茗茶坊整修暫停開放，其餘服務依現場公告。",
     "rules": [
      [
       "商務艙或銀卡",
       "限本人"
      ],
      [
       "頭等艙或金卡",
       "1 人"
      ],
      [
       "鑽石卡",
       "2 人"
      ]
     ],
     "links": [
      269,
      260,
      261,
      12
     ]
    },
    {
     "code": "HND",
     "area": "T3 · 6 樓",
     "name": "國泰航空貴賓室",
     "kind": "自營",
     "access": "國泰銷售並執飛航班的頭等艙、商務艙乘客或銀卡以上會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙或銀卡",
       "限本人"
      ],
      [
       "頭等艙或金卡",
       "1 人"
      ],
      [
       "鑽石卡",
       "2 人"
      ]
     ],
     "links": [
      270,
      260,
      261
     ]
    },
    {
     "code": "NRT",
     "area": "T2 中央區 · 安檢後 3 樓，南翼離境處對面 · 07:30–22:00",
     "name": "日本航空櫻花貴賓室",
     "kind": "夥伴",
     "access": "依國泰當班邀請，符合艙等或會籍資格者使用指定日航館。",
     "guest": "依艙等或會籍資格",
     "note": "國泰自營館自 2026/5/11 起暫停整修，預計 2027 年重開，日期待公告。請依國泰指定館入場。",
     "links": [
      271,
      967,
      970
     ],
     "rules": [
      [
       "國泰頭等艙",
       "1 位"
      ],
      [
       "國泰鑽石卡",
       "2 位"
      ],
      [
       "寰宇一家綠寶石",
       "1 位"
      ],
      [
       "國泰商務艙、銀卡",
       "限本人"
      ],
      [
       "國泰金卡、寰宇一家藍寶石",
       "1 位"
      ]
     ]
    },
    {
     "code": "NRT",
     "area": "T2 中央區 · 安檢後 4 樓，南翼離境處對面 · 07:30–22:00",
     "name": "日本航空頭等貴賓室",
     "kind": "夥伴",
     "access": "依國泰當班邀請，符合艙等或會籍資格者使用指定日航館。",
     "guest": "依艙等或會籍資格",
     "note": "國泰自營館自 2026/5/11 起暫停整修，預計 2027 年重開，日期待公告。請依國泰指定館入場。",
     "links": [
      271,
      967,
      971
     ],
     "rules": [
      [
       "國泰頭等艙",
       "1 位"
      ],
      [
       "國泰鑽石卡",
       "2 位"
      ],
      [
       "寰宇一家綠寶石",
       "1 位"
      ]
     ]
    },
    {
     "code": "KIX",
     "area": "T1 · 國際線安檢後 3 樓",
     "name": "KIX Lounge Kansai",
     "kind": "合約",
     "access": "依國泰報到櫃檯指定的貴賓室入場。",
     "guest": "依當站確認",
     "links": [
      272
     ]
    },
    {
     "code": "KIX",
     "area": "T1 · 國際線安檢後 3 樓",
     "name": "KIX Lounge Premium",
     "kind": "合約",
     "access": "依國泰頭等艙、鑽石卡或寰宇一家綠寶石資格入場。",
     "guest": "依入場資格",
     "rules": [
      [
       "國泰頭等艙或寰宇一家綠寶石",
       "1 人"
      ],
      [
       "國泰鑽石卡",
       "2 人"
      ]
     ],
     "links": [
      273
     ]
    },
    {
     "code": "FUK",
     "area": "國際航廈 4 樓",
     "name": "Lounge Fukuoka",
     "kind": "合約",
     "access": "國泰商務艙或持該航空公司入場邀請的旅客。",
     "guest": "依當站確認",
     "links": [
      274
     ]
    },
    {
     "code": "SIN",
     "area": "T4 · 過境大廳夾層",
     "name": "國泰航空貴賓室",
     "kind": "自營",
     "access": "國泰銷售並執飛航班的頭等艙、商務艙乘客或銀卡以上會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙或銀卡",
       "限本人"
      ],
      [
       "頭等艙或金卡",
       "1 人"
      ],
      [
       "鑽石卡",
       "2 人"
      ]
     ],
     "links": [
      275,
      260,
      261
     ]
    },
    {
     "code": "BKK",
     "area": "G 登機廊 3 樓",
     "name": "國泰航空貴賓室",
     "kind": "自營",
     "access": "國泰銷售並執飛航班的頭等艙、商務艙乘客或銀卡以上會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙或銀卡",
       "限本人"
      ],
      [
       "頭等艙或金卡",
       "1 人"
      ],
      [
       "鑽石卡",
       "2 人"
      ]
     ],
     "links": [
      276,
      260,
      261
     ]
    },
    {
     "code": "LHR",
     "area": "T3 · C 區，11 號登機門旁",
     "name": "國泰航空頭等貴賓室",
     "kind": "自營",
     "access": "國泰合資格頭等艙乘客或鑽石卡會員。",
     "guest": "頭等艙 1 人，鑽石卡 2 人",
     "links": [
      277,
      260,
      261
     ]
    },
    {
     "code": "LHR",
     "area": "T3 · C 區，11 號登機門旁",
     "name": "國泰航空商務貴賓室",
     "kind": "自營",
     "access": "國泰銷售並執飛航班的頭等艙、商務艙乘客或銀卡以上會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "商務艙或銀卡",
       "限本人"
      ],
      [
       "頭等艙或金卡",
       "1 人"
      ],
      [
       "鑽石卡",
       "2 人"
      ]
     ],
     "links": [
      277,
      260,
      261
     ]
    },
    {
     "code": "JFK",
     "area": "T6",
     "name": "國泰航空貴賓室",
     "kind": "自營",
     "access": "國泰銷售並執飛航班的頭等艙、商務艙乘客或銀卡以上會員。",
     "guest": "依入場資格",
     "note": "國泰公告自 2026 年 12 月 15 日起啟用。",
     "rules": [
      [
       "商務艙或銀卡",
       "限本人"
      ],
      [
       "頭等艙或金卡",
       "1 人"
      ],
      [
       "鑽石卡",
       "2 人"
      ]
     ],
     "links": [
      278,
      260,
      261
     ]
    },
    {
     "code": "NGO",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "area": "T1 · 國際線出境區 2 樓，出境查驗後右轉搭專用電梯",
     "access": "中部國際機場列為合作航空公司。僅限航空公司指定旅客，報到時請確認當班入場邀請。",
     "guest": "以當班邀請為準。自行購買入場券或使用信用卡的規定另計。",
     "links": [
      515,
      513,
      514
     ]
    },
    {
     "code": "SYD",
     "area": "T1 出境後從 3 樓出發層搭電扶梯 · 05:00–22:00",
     "name": "Qantas Sydney International Lounge",
     "kind": "夥伴",
     "access": "限國泰銷售並執飛的合格國際航班，由當站出發。",
     "guest": "依下列資格",
     "links": [
      832,
      191,
      398
     ],
     "rules": [
      [
       "合格商務艙",
       "依艙等限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "不接受國泰會員階段獎賞的 Lounge Pass。"
    },
    {
     "code": "SYD",
     "area": "T1 出境後從 3 樓出發層搭電扶梯或電梯 · 05:00–22:00",
     "name": "Qantas First Lounge",
     "kind": "夥伴",
     "access": "限國泰銷售並執飛的合格國際航班，由當站出發。",
     "guest": "依下列資格",
     "links": [
      833,
      778,
      398
     ],
     "rules": [
      [
       "寰宇一家綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ],
      [
       "合格頭等艙",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "不接受國泰會員階段獎賞的 Lounge Pass。"
    },
    {
     "code": "MEL",
     "area": "T2 出境後 1 樓，從出發大廳進入 · 週三 05:30–23:15，其餘日 04:45–23:15",
     "name": "Qantas International Lounge",
     "kind": "夥伴",
     "access": "限國泰銷售並執飛的合格國際航班，由當站出發。",
     "guest": "依下列資格",
     "links": [
      834,
      774,
      398
     ],
     "rules": [
      [
       "合格商務艙",
       "依艙等限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "不接受國泰會員階段獎賞的 Lounge Pass。"
    },
    {
     "code": "MEL",
     "area": "T2 出境後 3 樓，從 9、10 號登機門附近搭電扶梯 · 週三 05:30–23:15，其餘日 04:45–23:15",
     "name": "Qantas First Lounge",
     "kind": "夥伴",
     "access": "限國泰銷售並執飛的合格國際航班，由當站出發。",
     "guest": "依下列資格",
     "links": [
      835,
      775,
      398
     ],
     "rules": [
      [
       "寰宇一家綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ],
      [
       "合格頭等艙",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "不接受國泰會員階段獎賞的 Lounge Pass。"
    },
    {
     "code": "BNE",
     "area": "國際航廈安檢後 3 樓 · 國泰航班起飛前 3 小時開放",
     "name": "Qantas International Lounge",
     "kind": "夥伴",
     "access": "限國泰銷售並執飛的合格國際航班，由當站出發。",
     "guest": "依下列資格",
     "links": [
      836,
      773,
      398,
      824
     ],
     "rules": [
      [
       "合格商務艙",
       "依艙等限本人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可帶 1 位搭乘寰宇一家成員銷售並執飛航班的旅客"
      ]
     ],
     "note": "不接受國泰會員階段獎賞的 Lounge Pass。機場及澳航標示入口在安檢後 3 樓，請在報到時確認當班動線。"
    },
    {
     "code": "ADL",
     "area": "T1 國際線出境區 1 樓，18–20 號登機門之間",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "限國泰合格國際線出發，請依當班艙等、會籍與報到櫃檯核發的邀請入場。",
     "guest": "合作館依國泰當班邀請，攜伴請在報到時確認。",
     "links": [
      837,
      814,
      398
     ],
     "note": "未滿 18 歲須有成人陪同。"
    },
    {
     "code": "PER",
     "area": "T1 國際線出境後 3 樓 · 國泰航班起飛前 3 小時開放",
     "name": "Aspire Lounge",
     "kind": "合約",
     "access": "限國泰合格國際線出發，請依當班艙等、會籍與報到櫃檯核發的邀請入場。",
     "guest": "合作館依國泰當班邀請，攜伴請在報到時確認。",
     "links": [
      838,
      575,
      398
     ]
    },
    {
     "code": "AKL",
     "area": "國際航廈出境區",
     "name": "Air New Zealand Koru Lounge",
     "kind": "合約",
     "access": "限國泰合格國際線出發，請依當班艙等、會籍與報到櫃檯核發的邀請入場。",
     "guest": "合作館依國泰當班邀請，攜伴請在報到時確認。",
     "links": [
      839,
      482,
      398
     ],
     "note": "紐航館整修期間，請以國泰報到時分配的館別為準。"
    },
    {
     "code": "CHC",
     "area": "國際線通關後右轉，穿過免稅店",
     "name": "Air New Zealand International Lounge",
     "kind": "合約",
     "access": "限國泰合格國際線出發，請依當班艙等、會籍與報到櫃檯核發的邀請入場。",
     "guest": "合作館依國泰當班邀請，攜伴請在報到時確認。",
     "links": [
      840,
      791,
      398
     ],
     "note": "國泰指定紐航館，機場另列 Manaia 為部分國泰航班合作館，請先查看當班邀請。"
    }
   ]
  },
  "KE": {
   "guide": 279,
   "stations": [
    {
     "code": "ICN",
     "area": "T2 · 4 樓，250 號登機門對面",
     "name": "Korean Air First Class Lounge",
     "kind": "自營",
     "access": "搭乘大韓航空頭等艙。",
     "guest": "依當站確認",
     "links": [
      279,
      280
     ]
    },
    {
     "code": "ICN",
     "area": "T2 · 4 樓，248 號登機門對面",
     "name": "Korean Air Miler Club Lounge",
     "kind": "自營",
     "access": "搭乘大韓航空商務艙且持有 Morning Calm Select、Morning Calm Premium 或 Million Miler 會籍。",
     "guest": "依當站確認",
     "links": [
      279,
      280,
      281
     ]
    },
    {
     "code": "ICN",
     "area": "T2 · 4 樓，248–249 號登機門對面",
     "name": "Korean Air Prestige Lounge West",
     "kind": "自營",
     "access": "大韓航空頭等艙、商務艙旅客及符合資格的會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "Morning Calm Select、Morning Calm Premium 或 Million Miler",
       "1 人，當日搭大韓或天合聯盟航班"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 人，須同班國際線"
      ],
      [
       "Morning Calm Club",
       "同搭 KE 班號，另扣 1 次，每兩年共 4 次"
      ]
     ],
     "links": [
      279,
      280,
      282
     ]
    },
    {
     "code": "ICN",
     "area": "T2 · 4 樓，253 號登機門對面",
     "name": "Korean Air Prestige Lounge East Left",
     "kind": "自營",
     "access": "大韓航空頭等艙、商務艙旅客及符合資格的會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "Morning Calm Select、Morning Calm Premium 或 Million Miler",
       "1 人，當日搭大韓或天合聯盟航班"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 人，須同班國際線"
      ],
      [
       "Morning Calm Club",
       "同搭 KE 班號，另扣 1 次，每兩年共 4 次"
      ]
     ],
     "links": [
      279,
      281,
      280
     ]
    },
    {
     "code": "ICN",
     "area": "T2 · 4 樓，253 號登機門對面",
     "name": "Korean Air Prestige Lounge East Right",
     "kind": "自營",
     "access": "大韓航空頭等艙、商務艙旅客及符合資格的會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "Morning Calm Select、Morning Calm Premium 或 Million Miler",
       "1 人，當日搭大韓或天合聯盟航班"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 人，須同班國際線"
      ],
      [
       "Morning Calm Club",
       "同搭 KE 班號，另扣 1 次，每兩年共 4 次"
      ]
     ],
     "links": [
      279,
      281,
      280
     ]
    },
    {
     "code": "ICN",
     "area": "T2 · 4 樓，281 號登機門對面",
     "name": "Korean Air Prestige Lounge Garden East",
     "kind": "自營",
     "access": "大韓航空頭等艙、商務艙旅客及符合資格的會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "Morning Calm Select、Morning Calm Premium 或 Million Miler",
       "1 人，當日搭大韓或天合聯盟航班"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 人，須同班國際線"
      ],
      [
       "Morning Calm Club",
       "同搭 KE 班號，另扣 1 次，每兩年共 4 次"
      ]
     ],
     "links": [
      279,
      281,
      280
     ]
    },
    {
     "code": "ICN",
     "area": "T2 · 4 樓，218 號登機門對面",
     "name": "Korean Air Prestige Lounge Garden West",
     "kind": "自營",
     "access": "大韓航空頭等艙、商務艙旅客及符合資格的會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "Morning Calm Select、Morning Calm Premium 或 Million Miler",
       "1 人，當日搭大韓或天合聯盟航班"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 人，須同班國際線"
      ],
      [
       "Morning Calm Club",
       "同搭 KE 班號，另扣 1 次，每兩年共 4 次"
      ]
     ],
     "links": [
      279,
      281,
      280
     ]
    },
    {
     "code": "NRT",
     "area": "T1 · 中央大樓安檢後 3 樓",
     "name": "KAL Lounge",
     "kind": "自營",
     "access": "大韓航空頭等艙、商務艙旅客及符合資格的會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "Morning Calm Select、Morning Calm Premium 或 Million Miler",
       "1 人，當日搭大韓或天合聯盟航班"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 人，須同班國際線"
      ],
      [
       "Morning Calm Club",
       "同搭 KE 班號，另扣 1 次，每兩年共 4 次"
      ]
     ],
     "links": [
      279,
      283,
      282
     ]
    },
    {
     "code": "NGO",
     "area": "T1 · 國際線管制區 2 樓",
     "name": "KAL Lounge",
     "kind": "自營",
     "access": "大韓航空頭等艙、商務艙旅客及符合資格的會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "Morning Calm Select、Morning Calm Premium 或 Million Miler",
       "1 人，當日搭大韓或天合聯盟航班"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 人，須同班國際線"
      ],
      [
       "Morning Calm Club",
       "同搭 KE 班號，另扣 1 次，每兩年共 4 次"
      ]
     ],
     "links": [
      279,
      284,
      282
     ]
    },
    {
     "code": "FUK",
     "area": "國際航廈 3 樓 · 56 號登機門前",
     "name": "Korean Air Lounge",
     "kind": "自營",
     "access": "大韓航空頭等艙、商務艙旅客及符合資格的會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "Morning Calm Select、Morning Calm Premium 或 Million Miler",
       "1 人，當日搭大韓或天合聯盟航班"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 人，須同班國際線"
      ],
      [
       "Morning Calm Club",
       "同搭 KE 班號，另扣 1 次，每兩年共 4 次"
      ]
     ],
     "links": [
      279,
      285,
      282
     ]
    },
    {
     "code": "KIX",
     "area": "T1 · 國際線安檢後 3 樓",
     "name": "KIX Lounge Kansai",
     "kind": "合約",
     "access": "大韓航空列為可預約的貴賓室，持 KE 班號機票及適用憑證可事先預約。",
     "guest": "依當站確認",
     "links": [
      282
     ]
    },
    {
     "code": "LAX",
     "area": "",
     "name": "Korean Air Miler Club Lounge",
     "kind": "自營",
     "access": "搭乘大韓航空商務艙且持有 Morning Calm Select、Morning Calm Premium 或 Million Miler 會籍。",
     "guest": "依當站確認",
     "links": [
      279
     ]
    },
    {
     "code": "LAX",
     "area": "",
     "name": "Korean Air Prestige Lounge",
     "kind": "自營",
     "access": "大韓航空頭等艙、商務艙旅客及符合資格的會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "Morning Calm Select、Morning Calm Premium 或 Million Miler",
       "1 人，當日搭大韓或天合聯盟航班"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 人，須同班國際線"
      ],
      [
       "Morning Calm Club",
       "同搭 KE 班號，另扣 1 次，每兩年共 4 次"
      ]
     ],
     "links": [
      279,
      282
     ]
    },
    {
     "code": "JFK",
     "area": "",
     "name": "Korean Air Prestige Lounge",
     "kind": "自營",
     "access": "大韓航空頭等艙、商務艙旅客及符合資格的會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "Morning Calm Select、Morning Calm Premium 或 Million Miler",
       "1 人，當日搭大韓或天合聯盟航班"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 人，須同班國際線"
      ],
      [
       "Morning Calm Club",
       "同搭 KE 班號，另扣 1 次，每兩年共 4 次"
      ]
     ],
     "links": [
      279,
      282
     ]
    },
    {
     "code": "HNL",
     "area": "",
     "name": "Korean Air Lounge",
     "kind": "自營",
     "access": "大韓航空頭等艙、商務艙旅客及符合資格的會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "Morning Calm Select、Morning Calm Premium 或 Million Miler",
       "1 人，當日搭大韓或天合聯盟航班"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 人，須同班國際線"
      ],
      [
       "Morning Calm Club",
       "同搭 KE 班號，另扣 1 次，每兩年共 4 次"
      ]
     ],
     "links": [
      279,
      282
     ]
    },
    {
     "code": "JFK",
     "area": "",
     "name": "Korean Air First Class Lounge",
     "kind": "自營",
     "access": "大韓航空頭等艙旅客，或搭乘該公司商務艙的 Morning Calm Select、Morning Calm Premium、Million Miler 會員。",
     "guest": "依當站確認",
     "links": [
      279
     ]
    },
    {
     "code": "SYD",
     "name": "SkyTeam Lounge",
     "area": "T1 出境後 B 區東側，24 號登機門旁、25 與 26 號門對面",
     "kind": "聯盟",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      55,
      128
     ],
     "note": "週一、三、六 05:30–13:30，其餘日 05:30–12:30。晚間週四、日 18:00–22:00，其餘日 17:30–22:00。"
    },
    {
     "code": "AMS",
     "name": "KLM Crown Lounge 52",
     "area": "非申根區 · E、F 兩區之間",
     "kind": "夥伴",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "rules": [
      [
       "天合聯盟 Elite Plus",
       "1 位同班旅客"
      ]
     ],
     "links": [
      56,
      57
     ]
    },
    {
     "code": "YVR",
     "name": "SkyTeam Lounge",
     "area": "國際線出境區 · D53",
     "kind": "聯盟",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      61
     ]
    },
    {
     "code": "GMP",
     "area": "金浦機場 · 國內線航廈出發區",
     "name": "Korean Air Lounge · 國內線",
     "kind": "自營",
     "access": "大韓航空商務艙、合格會員或持有效入場券的旅客。請依出發航廈選擇館別。",
     "guest": "依資格",
     "links": [
      279,
      587,
      897
     ],
     "rules": [
      [
       "Million Miler、Morning Calm Premium 或 Select",
       "可帶 1 位當日搭乘大韓航空或天合聯盟航班的旅客。"
      ],
      [
       "Morning Calm Club",
       "每兩年 4 次，可另扣 1 次帶 1 位搭乘 KE 班號航班的旅客。"
      ],
      [
       "SKYPASS 貴賓室券",
       "2,000 哩／人，限搭機當天在出發機場使用，須持 KE 班號機票。"
      ]
     ],
     "note": "哩程券每人 1 張，滿 2 歲比照成人。可預約入場，未預約時依現場空位安排。"
    },
    {
     "code": "GMP",
     "area": "金浦機場 · 國際線出境區，請依報到時指定的入口前往",
     "name": "Korean Air Lounge · 國際線",
     "kind": "自營",
     "access": "大韓航空商務艙、合格會員或持有效入場券的旅客。請依出發航廈選擇館別。",
     "guest": "依資格",
     "links": [
      279,
      587,
      897
     ],
     "rules": [
      [
       "Million Miler、Morning Calm Premium 或 Select",
       "可帶 1 位當日搭乘大韓航空或天合聯盟航班的旅客。"
      ],
      [
       "Morning Calm Club",
       "每兩年 4 次，可另扣 1 次帶 1 位搭乘 KE 班號航班的旅客。"
      ],
      [
       "天合聯盟 Elite Plus",
       "可帶 1 位同班國際線旅客。"
      ],
      [
       "SKYPASS 貴賓室券",
       "4,000 哩／人，限搭機當天在出發機場使用，須持 KE 班號機票。"
      ]
     ],
     "note": "哩程券每人 1 張，滿 2 歲比照成人。可預約入場，未預約時依現場空位安排。"
    },
    {
     "code": "PUS",
     "area": "金海機場 · 國內線航廈出發區",
     "name": "Korean Air Lounge · 國內線",
     "kind": "自營",
     "access": "大韓航空商務艙、合格會員或持有效入場券的旅客。請依出發航廈選擇館別。",
     "guest": "依資格",
     "links": [
      279,
      587,
      897
     ],
     "rules": [
      [
       "Million Miler、Morning Calm Premium 或 Select",
       "可帶 1 位當日搭乘大韓航空或天合聯盟航班的旅客。"
      ],
      [
       "Morning Calm Club",
       "每兩年 4 次，可另扣 1 次帶 1 位搭乘 KE 班號航班的旅客。"
      ],
      [
       "SKYPASS 貴賓室券",
       "2,000 哩／人，限搭機當天在出發機場使用，須持 KE 班號機票。"
      ]
     ],
     "note": "哩程券每人 1 張，滿 2 歲比照成人。可預約入場，未預約時依現場空位安排。"
    },
    {
     "code": "PUS",
     "area": "金海機場 · 國際線出境查驗後搭電扶梯上 3 樓",
     "name": "Korean Air Lounge · 國際線",
     "kind": "自營",
     "access": "大韓航空商務艙、合格會員或持有效入場券的旅客。請依出發航廈選擇館別。",
     "guest": "依資格",
     "links": [
      279,
      587,
      897,
      870
     ],
     "rules": [
      [
       "Million Miler、Morning Calm Premium 或 Select",
       "可帶 1 位當日搭乘大韓航空或天合聯盟航班的旅客。"
      ],
      [
       "Morning Calm Club",
       "每兩年 4 次，可另扣 1 次帶 1 位搭乘 KE 班號航班的旅客。"
      ],
      [
       "天合聯盟 Elite Plus",
       "可帶 1 位同班國際線旅客。"
      ],
      [
       "SKYPASS 貴賓室券",
       "4,000 哩／人，限搭機當天在出發機場使用，須持 KE 班號機票。"
      ]
     ],
     "note": "哩程券每人 1 張，滿 2 歲比照成人。可預約入場，未預約時依現場空位安排。"
    },
    {
     "code": "CJU",
     "area": "濟州機場 · 出發大廳，請在通過安檢前確認入口",
     "name": "Korean Air Lounge",
     "kind": "自營",
     "access": "大韓航空商務艙、合資格會員或持有效貴賓室券的出境旅客。",
     "guest": "依會籍及航班",
     "links": [
      279,
      587,
      897
     ],
     "rules": [
      [
       "Million Miler、Morning Calm Premium 或 Select",
       "可帶 1 位當日搭乘大韓或天合聯盟航班的旅客。"
      ],
      [
       "Morning Calm Club",
       "每兩年 4 次，攜帶 1 位搭乘 KE 班號航班的旅客另扣 1 次。"
      ],
      [
       "天合聯盟 Elite Plus",
       "合格國際線可帶 1 位同班機旅客。"
      ],
      [
       "SKYPASS 貴賓室券",
       "國內線每人 2,000 哩，國際線每人 4,000 哩。須持當日 KE 班號機票。"
      ]
     ]
    }
   ]
  },
  "HU": {
   "guide": 286,
   "stations": [
    {
     "code": "TPE",
     "area": "T2 · 出境大廳 A 區",
     "name": "環亞機場貴賓室 茶嶼軒",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "TPE",
     "area": "T2 · 出境大廳 A1 區",
     "name": "環亞機場貴賓室 山雲軒",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "NRT",
     "area": "T2 · 衛星大樓 82 號登機門旁搭電梯至 2 樓",
     "name": "Aspire Airport Lounge",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "HND",
     "area": "T3 · 111 號登機門對面搭電梯至 4 樓",
     "name": "TIAT Lounge",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286,
      52,
      512
     ]
    },
    {
     "code": "ICN",
     "area": "T1 · 西翼 4 樓，29 號登機門旁",
     "name": "Sky Hub Lounge West Wing",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 國際線 1 號登機門旁",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 國際線 35 號登機門旁",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "HKG",
     "area": "T1 · 國際線 60 號登機門旁",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "SIN",
     "area": "T4 · 2M 層",
     "name": "Blossom Lounge",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "BKK",
     "area": "A、C、D、F、G 區或衛星大樓，依邀請卡指定",
     "name": "Miracle Lounge Business Class",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "BKK",
     "area": "C 或 D 區，依邀請卡指定",
     "name": "The Coral Finest Business Class",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "HKT",
     "area": "14 號登機門旁",
     "name": "The Coral Executive Lounge",
     "kind": "合約",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "HAN",
     "area": "T2 · 國際線，從 23 號登機門對面搭電扶梯至 4 樓",
     "name": "Lotus Lounge",
     "kind": "夥伴",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      933,
      286
     ],
     "note": "海航旅客可用時段為當班開放報到至登機結束。"
    },
    {
     "code": "LHR",
     "area": "T3 · 安檢後 F 區",
     "name": "British Airways Galleries Club Lounge",
     "kind": "夥伴",
     "access": "搭乘海航出發航班，依報到櫃檯的貴賓室邀請入場。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "MAN",
     "area": "T2 · 出境大廳上層",
     "name": "Executive Lounge",
     "kind": "合約",
     "access": "海航商務艙或金鵬白金卡旅客。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "MAN",
     "area": "T2 · 出境大廳上層",
     "name": "Escape Lounge",
     "kind": "合約",
     "access": "海航指定的其他高卡會員，依報到櫃檯安排。",
     "guest": "依當站確認",
     "links": [
      286
     ]
    },
    {
     "code": "BOS",
     "area": "E 航廈 · E4 登機門附近下至 2 樓",
     "name": "Air France Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "YYZ",
     "area": "國際航廈 · C32 登機門附近",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "SEA",
     "area": "南衛星廊 2 樓 · S9 登機門附近",
     "name": "The Club at SEA",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "YVR",
     "area": "國際出境大廳 D 翼 4 樓 · 美食街附近",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "TIJ",
     "area": "主航廈 A 廊 · 安檢後右側",
     "name": "VIP Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "MEX",
     "area": "T1 · G 入口安檢後往 H 登機區",
     "name": "Grand Lounge Elite",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "EDI",
     "area": "5 號登機門對面",
     "name": "British Airways Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "CDG",
     "area": "T1 國際線免稅店旁",
     "name": "Extime Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "BER",
     "area": "E1 樓 · A20 登機門附近",
     "name": "Lounge Tempelhof",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "BRU",
     "area": "B 廊 · B04、B05 登機門附近電梯上樓",
     "name": "The View",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "BEG",
     "area": "免稅區出口右後方 · A4 登機門對面",
     "name": "Business Club DUFRY",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "DUB",
     "area": "T1 · 報到櫃檯 5 附近上樓，通過快速安檢後",
     "name": "Phoenix Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "FCO",
     "area": "T3 · 證照查驗後往 E 登機區上層",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "MAD",
     "area": "T1 · 2 樓，B26 至 B29 附近",
     "name": "Cibeles VIP Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "MXP",
     "area": "T1 · 非申根區，往 B50–B59 登機門方向",
     "name": "Gae Aulenti Premium Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286,
      616
     ]
    },
    {
     "code": "VIE",
     "area": "T1 · 免稅店後右轉上 2 樓，證照查驗前",
     "name": "Vienna Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286,
      617
     ]
    },
    {
     "code": "PRG",
     "area": "證照查驗後往 B 廊 · Relay 對面搭電梯到 2 樓",
     "name": "Erste Premier Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "BUD",
     "area": "T2B · 非申根區 3 樓",
     "name": "Celebi Platinum Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "OSL",
     "area": "E 登機區 · 星巴克旁上 2 樓",
     "name": "OSL Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "SVO",
     "area": "C 航廈 · 143 號登機門附近",
     "name": "Malevich Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "LED",
     "area": "國際線登機區 4 樓",
     "name": "Business Lounges",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "VVO",
     "area": "證照查驗後候機區",
     "name": "Primorye Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "IKT",
     "area": "國際航廈出境安檢後右側",
     "name": "High Comfort Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "PEN",
     "area": "國際線出境夾層 · 從 A3 附近上樓",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "KIX",
     "area": "安檢後通過免稅店，從休息大廳上 3 樓",
     "name": "KIX Lounge Kansai",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "CTS",
     "area": "安檢及通關後 4 樓",
     "name": "Royal Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "MFM",
     "area": "候機區閣樓 · 9、9A 登機門對面電梯",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "KTI",
     "area": "出境查驗後往左側上 3 樓",
     "name": "Plaza Premium First",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ],
     "note": "館內不提供登機提醒，請自行留意登機時間。"
    },
    {
     "code": "SGN",
     "area": "安檢後從 18 號登機門旁上 3 樓",
     "name": "Le Saigonnais Business Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "LPQ",
     "area": "出境 2 樓 · 4 號登機門旁",
     "name": "Sabaidee Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "VTE",
     "area": "1、2 號登機門旁",
     "name": "L-JATS Airline Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "KUL",
     "area": "T2 · P 登機區，安檢口旁上 2 樓",
     "name": "Travel Club Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "CGK",
     "area": "T3 國際線出境 2 樓 · 6 號登機門附近",
     "name": "Saphire Plaza Premium Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "CXR",
     "area": "T2 · 安檢後左轉至底，往 1 至 3 號登機門",
     "name": "Suncoast Business Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "AKL",
     "area": "國際線 · 安檢後右轉，穿過免稅區搭電梯上樓",
     "name": "Strata Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286,
      818
     ],
     "note": "未滿 18 歲須由家長或法定監護人全程陪同。"
    },
    {
     "code": "MEL",
     "area": "T2 · 9、11 號登機門間搭電梯上 3 樓",
     "name": "Marhaba Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286,
      819
     ],
     "note": "須出示邀請卡及機票，未滿 18 歲不得單獨入場。"
    },
    {
     "code": "SYD",
     "area": "T1 出境後 B 區東側，24 號登機門旁、25 與 26 號門對面",
     "name": "SkyTeam Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286,
      55,
      128
     ],
     "note": "週一、三、六 05:30–13:30，其餘日 05:30–12:30。晚間週四、日 18:00–22:00，其餘日 17:30–22:00。"
    },
    {
     "code": "AUH",
     "area": "D 廊",
     "name": "Pearl Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ]
    },
    {
     "code": "CAI",
     "area": "T3 國際線 E 指廊，出境查驗處步行約 30 秒",
     "name": "CAC Lounge by Plaza Premium Lounge & EAS · 3E",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286,
      717
     ],
     "note": "自該班報到櫃檯開始辦理手續起，至登機結束前使用。"
    },
    {
     "code": "DXB",
     "area": "D12 與 D13 間中庭上 3 樓",
     "name": "Marhaba Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ],
     "note": "未滿 18 歲須由成人陪同。"
    },
    {
     "code": "JED",
     "area": "T1 · 2 樓，免稅店後方",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "海航公布的出境合作館。須依當班報到櫃檯核發的邀請入場，服務時間配合航班作業。",
     "guest": "以該站邀請為準，金鵬會員一般攜伴名額不直接套用。",
     "links": [
      286
     ],
     "note": "未滿 12 歲須有成人陪同。"
    },
    {
     "code": "PEK",
     "area": "T2 · 國際線 212 號登機門對面",
     "name": "海翼堂 HNA Club",
     "kind": "自營",
     "access": "搭海南航空國際線出發，商務艙及金鵬貴賓會員依當班資格入場。",
     "guest": "依卡級與艙等",
     "links": [
      927,
      928
     ],
     "rules": [
      [
       "金鵬白金卡",
       "可帶 2 位同行程旅客"
      ],
      [
       "金鵬金卡",
       "可帶 1 位同行程旅客"
      ]
     ]
    },
    {
     "code": "PEK",
     "area": "T2 · 國內線 33 號登機門附近的交叉口 · 首班起飛前 90 分鐘至末班",
     "name": "海翼軒 HNA Club",
     "kind": "自營",
     "access": "商務艙旅客及金鵬白金卡會員使用海翼軒。",
     "guest": "依卡級與艙等",
     "links": [
      929,
      928
     ],
     "rules": [
      [
       "商務艙",
       "依艙等限本人"
      ],
      [
       "金鵬白金卡",
       "可帶 2 位同日同班旅客"
      ]
     ]
    },
    {
     "code": "PEK",
     "area": "T2 · 國內線 33 號登機門附近的交叉口 · 首班起飛前 90 分鐘至末班",
     "name": "金鵬閣 Fortune Wings Lounge",
     "kind": "自營",
     "access": "金鵬金卡、銀卡會員使用金鵬閣。",
     "guest": "依卡級與艙等",
     "links": [
      929,
      928
     ],
     "rules": [
      [
       "金鵬金卡",
       "可帶 1 位同日同班旅客"
      ],
      [
       "金鵬銀卡",
       "限本人"
      ]
     ],
     "note": "亦接待金鹿卡會員。"
    },
    {
     "code": "HAK",
     "area": "T2 · 國內線 47 號登機門對面 · 首班起飛前 90 分鐘至末班",
     "name": "海翼軒 HNA Club",
     "kind": "自營",
     "access": "商務艙旅客及金鵬白金卡會員使用海翼軒。",
     "guest": "依卡級與艙等",
     "links": [
      930,
      928
     ],
     "rules": [
      [
       "商務艙",
       "依艙等限本人"
      ],
      [
       "金鵬白金卡",
       "可帶 2 位同日同班旅客"
      ]
     ]
    },
    {
     "code": "HAK",
     "area": "T2 · 國內線 47 號登機門對面 · 首班起飛前 90 分鐘至末班",
     "name": "金鵬閣 Fortune Wings Lounge",
     "kind": "自營",
     "access": "金鵬金卡、銀卡會員使用金鵬閣。",
     "guest": "依卡級與艙等",
     "links": [
      930,
      928
     ],
     "rules": [
      [
       "金鵬金卡",
       "可帶 1 位同日同班旅客"
      ],
      [
       "金鵬銀卡",
       "限本人"
      ]
     ]
    },
    {
     "code": "PVG",
     "area": "T2 · 國內線 C89 登機門上方平台 · 首班起飛前 90 分鐘至末班",
     "name": "海翼軒 HNA Club",
     "kind": "自營",
     "access": "搭海南航空或大新華航空出發。另接受金鹿卡、指定飛行通會員及持有效使用券的洲際優悅會會員。",
     "guest": "依卡級與艙等",
     "links": [
      931,
      928
     ],
     "rules": [
      [
       "商務艙",
       "依艙等限本人"
      ],
      [
       "金鵬白金卡",
       "可帶 2 位同日同班旅客"
      ],
      [
       "金鵬金卡",
       "可帶 1 位同日同班旅客"
      ],
      [
       "金鵬銀卡",
       "限本人"
      ]
     ]
    },
    {
     "code": "HGH",
     "area": "T3 · 國內線安檢後搭電扶梯至 3 樓 · 首班起飛前 90 分鐘至末班",
     "name": "海翼軒 HNA Club",
     "kind": "自營",
     "access": "搭海南航空出發，依艙等或金鵬會籍入場。",
     "guest": "依卡級與艙等",
     "links": [
      932,
      928
     ],
     "rules": [
      [
       "商務艙",
       "依艙等限本人"
      ],
      [
       "金鵬白金卡",
       "可帶 2 位同日同班旅客"
      ],
      [
       "金鵬金卡",
       "可帶 1 位同日同班旅客"
      ],
      [
       "金鵬銀卡",
       "限本人"
      ]
     ],
     "note": "亦接待金鹿卡會員。"
    },
    {
     "code": "CKG",
     "area": "T3A · 國內線安檢後下樓，往 E 指廊約 300 公尺，E09 對面 · 首班前 2 小時至末班登機結束",
     "name": "海航貴賓室",
     "kind": "夥伴",
     "access": "搭海南航空出發，依艙等或金鵬會籍入場。",
     "guest": "依卡級與艙等",
     "links": [
      926,
      928
     ],
     "rules": [
      [
       "商務艙",
       "依艙等限本人"
      ],
      [
       "金鵬白金卡",
       "可帶 2 位同日同班旅客"
      ],
      [
       "金鵬金卡",
       "可帶 1 位同日同班旅客"
      ],
      [
       "金鵬銀卡",
       "限本人"
      ]
     ]
    },
    {
     "code": "TYN",
     "area": "T1 · 101 號登機門右側 · 首班起飛前 90 分鐘至末班",
     "name": "海航貴賓室",
     "kind": "夥伴",
     "access": "搭海南航空出發，依艙等或金鵬會籍入場。",
     "guest": "依卡級與艙等",
     "links": [
      926,
      928
     ],
     "rules": [
      [
       "商務艙",
       "依艙等限本人"
      ],
      [
       "金鵬白金卡",
       "可帶 2 位同日同班旅客"
      ],
      [
       "金鵬金卡",
       "可帶 1 位同日同班旅客"
      ],
      [
       "金鵬銀卡",
       "限本人"
      ]
     ]
    },
    {
     "code": "URC",
     "area": "北航站區 · 3 樓，安檢後向左約 180 公尺 · 首班起飛前 90 分鐘至末班",
     "name": "海翼軒 HNA Club",
     "kind": "自營",
     "access": "搭海南航空出發，依艙等或金鵬會籍入場。",
     "guest": "依卡級與艙等",
     "links": [
      926,
      928
     ],
     "rules": [
      [
       "商務艙",
       "依艙等限本人"
      ],
      [
       "金鵬白金卡",
       "可帶 2 位同日同班旅客"
      ],
      [
       "金鵬金卡",
       "可帶 1 位同日同班旅客"
      ],
      [
       "金鵬銀卡",
       "限本人"
      ]
     ]
    },
    {
     "code": "CAN",
     "area": "T3 · 出發大廳西側 2 樓，B817 對面 · 05:00 至末班",
     "name": "海航 L33 貴賓室",
     "kind": "夥伴",
     "access": "搭海南航空出發，依艙等或金鵬會籍入場。",
     "guest": "依卡級與艙等",
     "links": [
      926,
      928
     ],
     "rules": [
      [
       "商務艙",
       "依艙等限本人"
      ],
      [
       "金鵬白金卡",
       "可帶 2 位同日同班旅客"
      ],
      [
       "金鵬金卡",
       "可帶 1 位同日同班旅客"
      ],
      [
       "金鵬銀卡",
       "限本人"
      ]
     ]
    },
    {
     "code": "SZX",
     "area": "T3 · 4 樓出發大廳安檢後左側，下行電梯前 · 24 小時",
     "name": "海航貴賓室",
     "kind": "夥伴",
     "access": "搭海南航空出發，依艙等或金鵬會籍入場。",
     "guest": "依卡級與艙等",
     "links": [
      926,
      928
     ],
     "rules": [
      [
       "商務艙",
       "依艙等限本人"
      ],
      [
       "金鵬白金卡",
       "可帶 2 位同日同班旅客"
      ],
      [
       "金鵬金卡",
       "可帶 1 位同日同班旅客"
      ],
      [
       "金鵬銀卡",
       "限本人"
      ]
     ]
    }
   ],
   "reviewed": "2026-12-21"
  },
  "CA": {
   "guide": 898,
   "stations": [
    {
     "code": "FUK",
     "area": "國際航廈 4 樓",
     "name": "Lounge Fukuoka",
     "kind": "合約",
     "access": "國航商務艙或持該航空公司入場邀請的旅客。",
     "guest": "依當站確認",
     "links": [
      274
     ]
    },
    {
     "code": "PEK",
     "area": "T3E · 國際線 2 樓，中央水景東側",
     "name": "國航國際商務艙貴賓室（T3）",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 5,000 公里入場"
      ]
     ]
    },
    {
     "code": "PEK",
     "area": "T3E · 國際線 2 樓，中央水景西側",
     "name": "國航國際頭等艙貴賓室",
     "kind": "自營",
     "access": "限符合資格的頭等艙旅客或鳳凰知音白金卡會員。",
     "guest": "鳳凰知音白金卡搭星盟成員自營航班可帶 1 位同班旅客。其他旅客依邀請入場。",
     "links": [
      898,
      289
     ]
    },
    {
     "code": "PEK",
     "area": "T2 · 國際線 2 樓，安檢後右轉約 50 公尺",
     "name": "國航國際商務艙貴賓室（T2）",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 5,000 公里入場"
      ]
     ]
    },
    {
     "code": "PEK",
     "area": "T3C · 入境 2 樓行李提領大廳",
     "name": "國航國際抵達貴賓室",
     "kind": "自營",
     "access": "僅限國航實際承運的國際抵達航班。頭等艙、商務艙旅客及鳳凰知音白金卡、金卡會員可用。",
     "guest": "依抵達館邀請，其他航空公司的星盟金卡不適用。",
     "links": [
      898,
      289
     ]
    },
    {
     "code": "PEK",
     "area": "T2 · 國內線 32、33 號登機門之間",
     "name": "國航國內線貴賓室（T2）",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "PEK",
     "area": "T3C · 國內線 3 樓浮島區",
     "name": "國航浮島貴賓會員室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "PEK",
     "area": "T3C · 國內線 3 樓浮島區",
     "name": "國航浮島頭等及商務艙貴賓室",
     "kind": "自營",
     "access": "符合資格的頭等艙、商務艙旅客或鳳凰知音白金卡會員。",
     "guest": "鳳凰知音白金卡搭星盟成員自營航班可帶 1 位同班旅客。其他旅客依邀請入場。",
     "links": [
      898,
      289
     ]
    },
    {
     "code": "PEK",
     "area": "T3C · 國內線 2 樓西側",
     "name": "國航紫軒頭等艙貴賓室",
     "kind": "自營",
     "access": "限符合資格的頭等艙旅客或鳳凰知音白金卡會員。",
     "guest": "鳳凰知音白金卡搭星盟成員自營航班可帶 1 位同班旅客。其他旅客依邀請入場。",
     "links": [
      898,
      289
     ]
    },
    {
     "code": "PEK",
     "area": "T3C · 2 樓西指廊北端，57、58 號登機門旁",
     "name": "國航國內線貴賓室 C57",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "PEK",
     "area": "T3C · 2 樓東指廊南端，51、52 號登機門旁",
     "name": "國航國內線貴賓室 C51",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "PEK",
     "area": "T3C · 3 樓，近 C04 登機門",
     "name": "國航國內快線貴賓室 C04",
     "kind": "自營",
     "access": "限當班獲指定使用快線館的旅客。請核對航線及登機證上的邀請。",
     "guest": "依當班快線館邀請。",
     "links": [
      898,
      289
     ]
    },
    {
     "code": "PVG",
     "area": "T2 · 國際線 4、5 樓",
     "name": "國航國際商務艙貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 5,000 公里入場"
      ]
     ]
    },
    {
     "code": "PVG",
     "area": "T2 · 國際線 4 樓",
     "name": "國航國際頭等艙貴賓室",
     "kind": "自營",
     "access": "限符合資格的頭等艙旅客或鳳凰知音白金卡會員。",
     "guest": "鳳凰知音白金卡搭星盟成員自營航班可帶 1 位同班旅客。其他旅客依邀請入場。",
     "links": [
      898,
      289
     ]
    },
    {
     "code": "PVG",
     "area": "T2 · 國內出發區，67 號登機門對面",
     "name": "國航國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "TPE",
     "name": "華航貴賓室 D4",
     "kind": "夥伴",
     "area": "第二航廈 · 出境 3 樓，D4 登機門對面",
     "access": "國航台北站指定的華航合作館，請於國航報到時確認入場邀請。",
     "guest": "依國航當班邀請，華航自營航班的攜伴規則不直接適用。",
     "links": [
      505,
      45,
      506
     ],
     "note": "同航廈 4 樓另有梅苑，國航機場指南指向 D4 館。"
    },
    {
     "code": "NGO",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "area": "T1 · 國際線出境區 2 樓，出境查驗後右轉搭專用電梯",
     "access": "中部國際機場列為合作航空公司。僅限航空公司指定旅客，報到時請確認當班入場邀請。",
     "guest": "以當班邀請為準。自行購買入場券或使用信用卡的規定另計。",
     "links": [
      513,
      514
     ]
    },
    {
     "code": "SHA",
     "area": "T1 · A 樓 4 樓",
     "name": "國航國際線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 5,000 公里入場"
      ]
     ]
    },
    {
     "code": "SHA",
     "area": "T2 · 國內線 3 樓",
     "name": "國航國內線頭等及商務艙貴賓室 V3",
     "kind": "自營",
     "access": "符合資格的頭等艙、商務艙旅客或鳳凰知音白金卡會員。",
     "guest": "鳳凰知音白金卡搭星盟成員自營航班可帶 1 位同班旅客。其他旅客依邀請入場。",
     "links": [
      898,
      289
     ]
    },
    {
     "code": "SHA",
     "area": "T2 · 3 樓，近 36 號登機門",
     "name": "國航國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ]
    },
    {
     "code": "CTU",
     "area": "T2 · 3 樓，155 號登機門對面夾層",
     "name": "國航國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ]
    },
    {
     "code": "TFU",
     "area": "T2 · 頭等及商務艙 1 號安檢口後約 10 公尺，2 樓",
     "name": "國航紫宸國內線頭等及商務艙貴賓室",
     "kind": "自營",
     "access": "符合資格的頭等艙、商務艙旅客或鳳凰知音白金卡會員。",
     "guest": "鳳凰知音白金卡搭星盟成員自營航班可帶 1 位同班旅客。其他旅客依邀請入場。",
     "links": [
      898,
      289
     ]
    },
    {
     "code": "TFU",
     "area": "T2 · 頭等及商務艙 1 號安檢口後約 10 公尺，4 樓",
     "name": "國航紫宸國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "DLC",
     "area": "國內線 2 樓，20 號登機門對面",
     "name": "國航國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "CAN",
     "area": "T3 · 4 樓西側",
     "name": "國航紫宸貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "KWE",
     "area": "T3 · 安檢後左轉約 150 公尺，從 407 號登機門斜對面搭電扶梯至 3 樓",
     "name": "國航紫宸國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "HGH",
     "area": "T4 · 2 樓，國內線安檢後左轉",
     "name": "國航紫宸國內線貴賓室 V17",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "HGH",
     "area": "T4 · 4 樓，通過海關後右側浮島區",
     "name": "國航紫宸國際線貴賓室 V23",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 5,000 公里入場"
      ]
     ]
    },
    {
     "code": "HET",
     "area": "盛樂機場 · 出發層（10M 層）安檢後，北側貴賓中心 B 區",
     "name": "國航紫宸貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      899,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "2026 年 11 月 26 日起改由盛樂機場起降。"
    },
    {
     "code": "LXA",
     "area": "T3 · 3 樓，9 號登機門斜對面",
     "name": "國航國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "TSN",
     "area": "T2 與 T1 東指廊連接處，近 118、201 號登機門",
     "name": "國航國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "TSN",
     "area": "國際線安檢後 2 樓，6 號登機門對面",
     "name": "國航國際線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 5,000 公里入場"
      ]
     ]
    },
    {
     "code": "WNZ",
     "area": "T2 · 從 214 號登機門斜對面搭電扶梯前往",
     "name": "國航國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "URC",
     "area": "北航站區 · 中指廊 13.3 公尺層",
     "name": "國航紫宸國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "WUH",
     "area": "T3 · 東一指廊",
     "name": "國航國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "CKG",
     "area": "T3 · 3 樓西側，4 樓安檢區正下方",
     "name": "國航國內線貴賓室",
     "kind": "自營",
     "access": "搭國航、國航系或星空聯盟成員實際承運的出發航班，依登機證與會籍使用指定館。",
     "guest": "依艙等與會籍",
     "links": [
      898,
      289,
      288
     ],
     "rules": [
      [
       "頭等艙、商務艙",
       "依當班艙等及分館邀請"
      ],
      [
       "鳳凰知音金卡、白金卡及其他星盟金卡",
       "搭星盟成員自營航班可帶 1 位同班旅客"
      ],
      [
       "鳳凰知音銀卡",
       "搭國航、深航或山航實際承運航班，指定館可扣 3,000 公里入場"
      ]
     ],
     "note": "搭國航自營航班另可查詢付費預訂，僅適用訂單指定的館別。"
    },
    {
     "code": "CKG",
     "area": "T3 · 3 樓西側，4 樓安檢區正下方",
     "name": "國航國內線頭等及商務艙貴賓室",
     "kind": "自營",
     "access": "符合資格的頭等艙、商務艙旅客或鳳凰知音白金卡會員。",
     "guest": "鳳凰知音白金卡搭星盟成員自營航班可帶 1 位同班旅客。其他旅客依邀請入場。",
     "links": [
      898,
      289
     ]
    },
    {
     "code": "SYX",
     "area": "國內線安檢後 · 國航在 T3 出發層 F 島報到",
     "name": "三亞鳳凰機場貴賓室",
     "kind": "合約",
     "access": "搭乘國航國內線出發，依艙等或鳳凰知音卡級入場。",
     "guest": "依入場資格",
     "links": [
      922
     ],
     "rules": [
      [
       "頭等艙、鳳凰知音白金卡或金卡",
       "可帶 1 位當日同班旅客"
      ],
      [
       "商務艙",
       "依艙等限本人"
      ]
     ]
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ],
   "reviewed": "2026-12-21"
  },
  "MU": {
   "guide": 290,
   "stations": [
    {
     "code": "FUK",
     "area": "國際航廈 4 樓",
     "name": "Lounge Fukuoka",
     "kind": "合約",
     "access": "東航商務艙或持該航空公司入場邀請的旅客。",
     "guest": "依當站確認",
     "links": [
      274
     ]
    },
    {
     "code": "SHA",
     "area": "T2 · 21 公尺層，從 B、C 報到區對面搭電扶梯至 4 樓",
     "name": "東航 V21S 頭等及商務艙貴賓室",
     "kind": "自營",
     "access": "持當日東航或上海航空頭等艙或商務艙登機證。",
     "guest": "僅本人",
     "note": "本廳僅依艙等入場。",
     "links": [
      290,
      601,
      924
     ]
    },
    {
     "code": "SHA",
     "area": "T1 · 國際出發區 · 06:00 至末班",
     "name": "虹橋機場 V01 貴賓室",
     "kind": "合約",
     "access": "搭東航或上航航班，依當班邀請或有效的 V01 預約碼入場。",
     "guest": "依邀請或預約方式",
     "links": [
      924,
      598,
      290
     ],
     "rules": [
      [
       "當班邀請",
       "依艙等及會籍使用指定館別"
      ],
      [
       "預約碼",
       "限本人，起飛前 48 小時內確認預約，預定起飛前 3 小時起至登機結束可用"
      ]
     ],
     "note": "預約成功後不可退改，館內不提供登機廣播。"
    },
    {
     "code": "SHA",
     "area": "T1 · 國際出發區 · 06:00 至末班",
     "name": "虹橋機場 V02 貴賓室",
     "kind": "合約",
     "access": "搭東航國際線的商務艙旅客及東方萬里行白金卡、金卡、銀卡會員，依當班邀請入場。",
     "guest": "按當班邀請及會籍規定。",
     "links": [
      924,
      290
     ],
     "note": "V01 的預約碼不適用本館。"
    },
    {
     "code": "SHA",
     "area": "T1 · 國際出發區 · 06:00 至末班",
     "name": "虹橋機場 V03 貴賓室",
     "kind": "合約",
     "access": "搭東航國際線的商務艙旅客及東方萬里行白金卡、金卡、銀卡會員，依當班邀請入場。",
     "guest": "按當班邀請及會籍規定。",
     "links": [
      924,
      290
     ],
     "note": "V01 的預約碼不適用本館。"
    },
    {
     "code": "SHA",
     "area": "T2 · 國內線，從 46 號登機門對面上至 3 樓",
     "name": "東航 V2 貴賓室",
     "kind": "自營",
     "access": "依當班邀請與會籍使用指定的國內線館。",
     "guest": "同行者須搭同班機，依東方萬里行卡級及當班分區入場。",
     "links": [
      924,
      290
     ]
    },
    {
     "code": "SHA",
     "area": "T2 · 國內線，從 61–64 號登機門附近上至 3 樓",
     "name": "東航 V28 貴賓室",
     "kind": "自營",
     "access": "依當班邀請與會籍使用指定的國內線館。",
     "guest": "同行者須搭同班機，依東方萬里行卡級及當班分區入場。",
     "links": [
      924,
      290
     ]
    },
    {
     "code": "SFO",
     "name": "China Airlines Lounge 華航貴賓室",
     "area": "國際航廈 A 區 · 4 樓 A1 附近",
     "kind": "夥伴",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      129
     ]
    },
    {
     "code": "YVR",
     "name": "SkyTeam Lounge",
     "area": "國際線出境區 · D53",
     "kind": "聯盟",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      61
     ]
    },
    {
     "code": "TSA",
     "area": "第一航廈 · 國際線出境管制區 3 樓",
     "name": "航空公司聯合貴賓室 Airlines VIP Lounge",
     "kind": "合約",
     "access": "東航松山機場指南列出國際線聯合貴賓室，請憑當班邀請確認入場。",
     "guest": "名額請洽報到櫃檯。",
     "links": [
      408,
      400,
      462
     ],
     "note": "機場公告自 2024 年 8 月 24 日遷至 3 樓。東航指南仍列舊址，請依機場標示前往。"
    },
    {
     "code": "PVG",
     "name": "東航 35 號貴賓室",
     "kind": "自營",
     "area": "T1 · 中國境內線安檢通道附近",
     "access": "當日搭乘東航或上航自營航班，請按機票、會籍與當班分館邀請入場，另可查詢預訂名額。",
     "guest": "依各自資格。",
     "links": [
      600,
      290,
      598,
      599
     ],
     "rules": [
      [
       "東方萬里行白金卡",
       "可帶 1 位同行者及 2 位東方小飛人會員，均須同班"
      ],
      [
       "金卡、銀卡",
       "可帶 2 位同班東方小飛人會員。金卡搭頭等或商務艙可另帶 1 位同班旅客"
      ],
      [
       "另購預約碼",
       "限本人，預定起飛前 3 小時起至登機結束可用"
      ]
     ],
     "note": "會員須使用符合卡級的區域。S1 衛星廳另有館別。"
    },
    {
     "code": "PVG",
     "name": "東航 36 號貴賓室",
     "kind": "自營",
     "area": "T1 · 國際及地區線安檢通道附近",
     "access": "當日搭乘東航或上航自營航班，請按機票、會籍與當班分館邀請入場，另可查詢預訂名額。",
     "guest": "依各自資格。",
     "links": [
      600,
      290,
      598,
      599,
      601
     ],
     "rules": [
      [
       "東方萬里行白金卡",
       "可帶 1 位同行者及 2 位東方小飛人會員，均須同班"
      ],
      [
       "金卡、銀卡",
       "可帶 2 位同班東方小飛人會員。金卡搭頭等或商務艙可另帶 1 位同班旅客"
      ],
      [
       "另購預約碼",
       "限本人，預定起飛前 3 小時起至登機結束可用"
      ]
     ],
     "note": "頭等與商務艙另設專區。會員須使用符合卡級的區域。S1 衛星廳另有館別。"
    },
    {
     "code": "PVG",
     "name": "東航 101 號貴賓室",
     "kind": "自營",
     "area": "S1 衛星廳 · 境內線 · H101 登機門附近，搭電梯至 5 樓",
     "access": "當日搭乘東航或上航，由 S1 衛星廳出發，按艙等、卡級及當班指定館別入場。",
     "guest": "請先確認所屬區域是否接受攜伴，T1 預訂碼不保證適用。",
     "links": [
      600,
      290
     ]
    },
    {
     "code": "PVG",
     "name": "東航 137 號貴賓室",
     "kind": "自營",
     "area": "S1 衛星廳 · 國際及地區線 · G137 登機門附近，搭電梯至 5 樓",
     "access": "當日搭乘東航或上航，由 S1 衛星廳出發，按艙等、卡級及當班指定館別入場。",
     "guest": "請先確認所屬區域是否接受攜伴，T1 預訂碼不保證適用。",
     "links": [
      600,
      290
     ]
    },
    {
     "code": "PVG",
     "name": "東航 119 號貴賓室",
     "kind": "自營",
     "area": "S1 衛星廳 · 國際及地區線 · G119 登機門附近，搭電梯至 5 樓",
     "access": "當日搭乘東航或上航，由 S1 衛星廳出發，按艙等、卡級及當班指定館別入場。",
     "guest": "請先確認所屬區域是否接受攜伴，T1 預訂碼不保證適用。",
     "links": [
      600,
      290
     ]
    },
    {
     "code": "PEK",
     "area": "T2 · 國內線安檢後，從 美食街東側搭電梯至 3 樓 · 首班前 90 分鐘至末班",
     "name": "東航 V1 要客貴賓室",
     "kind": "自營",
     "access": "限東航指定 VIP 旅客，其他旅客請查 V2 館。",
     "guest": "依個別邀請。",
     "links": [
      924,
      925,
      290
     ],
     "note": "在 90 號登機門搭乘國際航班的國內段，無貴賓室服務。"
    },
    {
     "code": "PEK",
     "area": "T2 · 國內線安檢後，從 美食街東側搭電扶梯至 3 樓 · 首班前 90 分鐘至末班",
     "name": "東航 V2 國內線貴賓室",
     "kind": "自營",
     "access": "限東航實際承運的合格頭等、商務艙及東方萬里行白金卡、金卡、銀卡會員等。天合聯盟 Elite Plus 須銜接 24 小時內的聯盟國際航班。",
     "guest": "視會籍及航程而定，同行者需符合當班資格。",
     "links": [
      924,
      925,
      290
     ],
     "note": "在 90 號登機門搭乘國際航班的國內段，無貴賓室服務。"
    }
   ],
   "reviewed": "2026-12-21"
  },
  "CZ": {
   "guide": 291,
   "stations": [
    {
     "code": "NRT",
     "area": "T1 · 中央大樓 3 樓",
     "name": "Narita TraveLounge",
     "kind": "合約",
     "access": "南航頭等艙、商務艙旅客，或明珠銀卡、金卡、鉑金卡會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "明珠銀卡",
       "僅本人"
      ],
      [
       "明珠金卡",
       "1 人，當日搭南航"
      ],
      [
       "明珠鉑金卡",
       "2 人，當日搭南航"
      ]
     ],
     "note": "攜伴者須與會員一同入場。",
     "links": [
      292,
      291
     ]
    },
    {
     "code": "NGO",
     "area": "國際線出境區 2 樓",
     "name": "日本航空櫻花貴賓室",
     "kind": "夥伴",
     "access": "搭乘南航商務艙。",
     "guest": "依當站確認",
     "links": [
      293
     ]
    },
    {
     "code": "LGW",
     "area": "南航廈 · 出境貴賓室樓層",
     "name": "No.1 Lounge",
     "kind": "合約",
     "access": "搭乘南航出發航班，依報到櫃檯指定入場。",
     "guest": "依當站確認",
     "links": [
      294
     ]
    },
    {
     "code": "CDG",
     "area": "K 候機區夾層，安檢後左側",
     "name": "法國航空貴賓室",
     "kind": "夥伴",
     "access": "南航頭等艙、商務艙旅客，或明珠銀卡、金卡、鉑金卡會員。",
     "guest": "依入場資格",
     "note": "依出發候機區使用。攜伴者須與會員一同入場。",
     "rules": [
      [
       "明珠銀卡",
       "僅本人"
      ],
      [
       "明珠金卡",
       "1 人，當日搭南航"
      ],
      [
       "明珠鉑金卡",
       "2 人，當日搭南航"
      ]
     ],
     "links": [
      295,
      291
     ]
    },
    {
     "code": "CDG",
     "area": "L 候機區 2 樓，安檢後右轉",
     "name": "法國航空貴賓室",
     "kind": "夥伴",
     "access": "南航頭等艙、商務艙旅客，或明珠銀卡、金卡、鉑金卡會員。",
     "guest": "依入場資格",
     "note": "依出發候機區使用。攜伴者須與會員一同入場。",
     "rules": [
      [
       "明珠銀卡",
       "僅本人"
      ],
      [
       "明珠金卡",
       "1 人，當日搭南航"
      ],
      [
       "明珠鉑金卡",
       "2 人，當日搭南航"
      ]
     ],
     "links": [
      295,
      291
     ]
    },
    {
     "code": "CDG",
     "area": "M 候機區中央，DIOR 旁",
     "name": "法國航空貴賓室",
     "kind": "夥伴",
     "access": "南航頭等艙、商務艙旅客，或明珠銀卡、金卡、鉑金卡會員。",
     "guest": "依入場資格",
     "note": "依出發候機區使用。攜伴者須與會員一同入場。",
     "rules": [
      [
       "明珠銀卡",
       "僅本人"
      ],
      [
       "明珠金卡",
       "1 人，當日搭南航"
      ],
      [
       "明珠鉑金卡",
       "2 人，當日搭南航"
      ]
     ],
     "links": [
      295,
      291
     ]
    },
    {
     "code": "TAS",
     "area": "航廈右側",
     "name": "CIP Lounge",
     "kind": "合約",
     "access": "南航頭等艙、商務艙旅客，或明珠銀卡、金卡、鉑金卡會員。",
     "guest": "依入場資格",
     "rules": [
      [
       "明珠銀卡",
       "僅本人"
      ],
      [
       "明珠金卡",
       "1 人，當日搭南航"
      ],
      [
       "明珠鉑金卡",
       "2 人，當日搭南航"
      ]
     ],
     "note": "攜伴者須與會員一同入場。",
     "links": [
      296,
      291
     ]
    },
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "羽田機場列為合作航空公司。須持該航空公司核發的 TIAT 貴賓室使用券入場。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    },
    {
     "code": "NBO",
     "area": "T1A 國際線 2 樓，17 號門附近",
     "name": "Pride Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718,
      719
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    },
    {
     "code": "NBO",
     "area": "T1A 國際線出發區",
     "name": "Simba Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    },
    {
     "code": "PKX",
     "area": "國內線 3 樓 · 西指廊入口，距 VIP 安檢口約 100 公尺",
     "name": "南航國內 1 號明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      901,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "PKX",
     "area": "國內線 3 樓 · 西南指廊末端，距 VIP 安檢口約 650 公尺",
     "name": "南航國內 2 號明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      901,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "PKX",
     "area": "國內線 3 樓 · 西側頭等及商務艙安檢後右轉約 50 公尺",
     "name": "南航國內 3 號明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      901,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "PKX",
     "area": "國際出境查驗後西側 · 航廈中央 3、4 樓",
     "name": "南航國際明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      901,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "CAN",
     "area": "T2 · 國內線 3 樓，頭等及商務艙安檢後",
     "name": "南航國內明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      902,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "艙等區與會員區分開。同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "CAN",
     "area": "T2 · 國際出境免稅店後方，4 樓夾層",
     "name": "南航國際明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      902,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "艙等區與會員區分開。同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "SZX",
     "area": "T3 · 主樓東側，從 21 號登機門附近搭電扶梯下至 2 樓",
     "name": "南航 V3 明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      903,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "持付費產品請核對適用館別。同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "SZX",
     "area": "T3 · 2 樓東指廊北側，十字路口右轉，近 27 號登機門",
     "name": "南航 V2 貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      903,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "SZX",
     "area": "衛星廳 4 樓 · 560 號登機門上方",
     "name": "南航衛星廳貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      903,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "WUH",
     "area": "T3 · 國內線 2 樓，B 區安檢後下樓",
     "name": "南航 V1 頭等及商務艙貴賓室",
     "kind": "自營",
     "access": "限南航頭等艙、商務艙及獲邀使用此館的旅客。",
     "guest": "單憑艙等限本人，會員請依當班指定館別入場。",
     "links": [
      904,
      291
     ]
    },
    {
     "code": "WUH",
     "area": "T3 · 國內線 2 樓，B 區安檢後下樓",
     "name": "南航 V2 明珠菁英會員貴賓室",
     "kind": "自營",
     "access": "南航明珠會員憑當日登機證與會籍，依當班指定的會員區入場。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      904,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "銀卡另有專區，整修期間請依當班指引。同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "CSX",
     "area": "T2 · 國內線 A、B 指廊之間，6 號安檢口後右轉 · 首班前 90 分鐘至末班",
     "name": "南航 V1 頭等及商務艙貴賓室",
     "kind": "自營",
     "access": "限南航頭等艙、商務艙及獲邀使用此館的旅客。",
     "guest": "單憑艙等限本人，會員請依當班指定館別入場。",
     "links": [
      905,
      291
     ]
    },
    {
     "code": "CSX",
     "area": "T2 · 國內線 3 樓，B 區 8–16 號安檢口後南側 · 首班前 90 分鐘至末班",
     "name": "南航 V2 明珠菁英會員貴賓室",
     "kind": "自營",
     "access": "南航明珠金卡、銀卡使用 V2 會員館，頭等艙與商務艙旅客請至 V1。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      905,
      291
     ],
     "rules": [
      [
       "明珠金卡",
       "可帶 1 位同班旅客，須一起入場"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ]
    },
    {
     "code": "CGO",
     "area": "T2 · 國內線 4 樓最南側 · 06:10 至末班",
     "name": "南航 V1 明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      906,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "A 區供頭等及商務艙旅客使用，B 區供菁英會員使用。同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "SHE",
     "area": "國內線 21 號登機門對面 · 首班前 90 分鐘至末班",
     "name": "南航國內頭等及商務艙貴賓室",
     "kind": "自營",
     "access": "限南航頭等艙、商務艙及獲邀使用此館的旅客。",
     "guest": "單憑艙等限本人，會員請依當班指定館別入場。",
     "links": [
      907,
      291
     ]
    },
    {
     "code": "SHE",
     "area": "國內線 3 樓 · 頭等及商務艙館樓上，首班前 90 分鐘至末班",
     "name": "南航國內明珠會員貴賓室",
     "kind": "自營",
     "access": "南航明珠會員憑當日登機證與會籍，依當班指定的會員區入場。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      907,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "SHE",
     "area": "國際線 2 樓 · 安檢後往登機門走約 500 公尺，國際線首班前 90 分鐘至末班",
     "name": "南航國際線貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      907,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "NNG",
     "area": "T2 · 國內線 3 樓東指廊 · 06:30 至南航末班",
     "name": "南航國內明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      908,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "上層供頭等及商務艙旅客使用，下層為會員區。同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "NNG",
     "area": "T2 · 國際線出境區",
     "name": "國際線頭等及商務艙貴賓室",
     "kind": "合約",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定合作館。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      908,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "CGQ",
     "area": "T2 · 國內線安檢後，12 號登機門對面 · 06:00 至末班",
     "name": "南航明珠會員貴賓室",
     "kind": "自營",
     "access": "南航當地規定列明珠金卡、銀卡會員。頭等艙與商務艙旅客請至 13 號登機門對面。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      909,
      291
     ],
     "rules": [
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "CGQ",
     "area": "T2 · 國內線安檢後，13 號登機門對面 · 06:00 至末班",
     "name": "南航頭等艙貴賓室",
     "kind": "自營",
     "access": "限南航頭等艙、商務艙及獲邀使用此館的旅客。",
     "guest": "單憑艙等限本人，會員請依當班指定館別入場。",
     "links": [
      909,
      291
     ]
    },
    {
     "code": "DLC",
     "area": "國內線安檢後右轉，從 14 號登機門對面搭電扶梯上樓 · 05:30 至南航國內線末班",
     "name": "南航國內線貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      910,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "DLC",
     "area": "國際線安檢後右轉，23 號登機門正對面 · 有南航國際線時 06:30 至末班",
     "name": "南航國際線貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      910,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "KWE",
     "area": "T3 · 國內線安檢後左轉，在 407 號登機門左前方搭電扶梯下樓 · 05:50 至末班",
     "name": "南航國內頭等及商務艙貴賓室",
     "kind": "自營",
     "access": "限南航頭等艙、商務艙及獲邀使用此館的旅客。",
     "guest": "單憑艙等限本人，會員請依當班指定館別入場。",
     "links": [
      911,
      291
     ],
     "note": "持入場券者請依票券指定區域使用。"
    },
    {
     "code": "KWE",
     "area": "T3 · 國內線安檢後左轉，在 407 號登機門左前方搭電扶梯下樓 · 05:50 至末班",
     "name": "南航國內明珠會員貴賓室",
     "kind": "自營",
     "access": "南航明珠會員憑當日登機證與會籍，依當班指定的會員區入場。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      911,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "持入場券者請依票券指定區域使用。同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "KMG",
     "area": "安檢後 23 號登機門旁，F1-B-207 · 首班前 90 分鐘至末班",
     "name": "南航 V7 明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      606,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "供餐時段為 06:30–09:00、11:30–14:00、17:30–20:00。同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "HRB",
     "area": "國內線 2 樓 · C1、C2 交界，32 號登機門斜對面 · 06:00 至末班",
     "name": "南航明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      912,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "HAK",
     "area": "T2 · 東指廊 2 樓夾層 · 05:10 至末班",
     "name": "南航明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      913,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "PVG",
     "area": "S2 衛星廳 · 4 樓 152 號 · 05:00 至末班",
     "name": "南航 152 號明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      914,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "SHA",
     "area": "T2 · 3 樓安檢後 · 06:30 至末班",
     "name": "南航 V26 明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      915,
      291,
      900
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "SYX",
     "area": "國內線 · 依當班指示前往南航館 · 05:00–23:00，依航班調整",
     "name": "南航頭等及商務艙貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      916,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "本站亦接受符合資格的明珠金卡、銀卡會員。同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "NKG",
     "area": "T1 · 國內線安檢後，115 號登機門斜對面 · 08:45–22:00",
     "name": "南航 V5 明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      917,
      291,
      900
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "CKG",
     "area": "T3A · 國內線 G 指廊入口",
     "name": "南航明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      918,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "會員與頭等、商務艙旅客分區。同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "ZUH",
     "area": "2 樓 · 安檢後約 10 公尺，近 1 號登機門 · 07:00–20:10",
     "name": "南航明珠貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      919,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "SWA",
     "area": "國內線出發區",
     "name": "南航國內線貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      920,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "SWA",
     "area": "國際線出境區",
     "name": "南航國際線貴賓室",
     "kind": "自營",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定區域。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      920,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    },
    {
     "code": "SIN",
     "area": "T1 · 出境轉機大廳 3 樓 · 24 小時",
     "name": "Dnata Marhaba Lounge",
     "kind": "合約",
     "access": "搭乘當日南航航班的頭等艙、商務艙旅客及符合資格的明珠會員，按登機證或入場通知使用指定合作館。",
     "guest": "同行者須當日搭南航，與會員一同入場。",
     "links": [
      921,
      291
     ],
     "rules": [
      [
       "明珠鉑金卡",
       "可帶 2 位"
      ],
      [
       "明珠金卡",
       "可帶 1 位"
      ],
      [
       "明珠銀卡",
       "限本人"
      ]
     ],
     "note": "同行者須與會員一起入場，並於當日搭乘南航航班。"
    }
   ],
   "reviewed": "2026-12-21"
  },
  "ZH": {
   "guide": 297,
   "stations": [
    {
     "code": "SZX",
     "area": "國際線 · 1 號安檢通道對面",
     "name": "尊鵬閣國際廳",
     "kind": "自營",
     "access": "深航或國航商務艙、鳳凰知音金卡或白金卡、星空聯盟金卡。",
     "guest": "依當站確認",
     "note": "鳳凰知音銀卡搭乘深航或國航，國際廳免費。",
     "links": [
      297
     ]
    },
    {
     "code": "SZX",
     "area": "國內線 · 2 樓，安檢後往 14–19 號登機門",
     "name": "尊鵬閣1 號廳",
     "kind": "自營",
     "access": "深航或國航商務艙、鳳凰知音金卡或白金卡、星空聯盟金卡。",
     "guest": "依當站確認",
     "note": "鳳凰知音銀卡搭乘深航或國航，國內廳須兌換 3,000 公里。",
     "links": [
      297
     ]
    },
    {
     "code": "SZX",
     "area": "國內線 · 52 號登機門旁",
     "name": "尊鵬閣2 號廳",
     "kind": "自營",
     "access": "深航或國航商務艙、鳳凰知音金卡或白金卡、星空聯盟金卡。",
     "guest": "依當站確認",
     "note": "鳳凰知音銀卡搭乘深航或國航，國內廳須兌換 3,000 公里。",
     "links": [
      297
     ]
    },
    {
     "code": "SZX",
     "area": "國內線 · 20 號登機門旁",
     "name": "尊鵬閣3 號廳",
     "kind": "自營",
     "access": "深航或國航商務艙、鳳凰知音金卡或白金卡、星空聯盟金卡。",
     "guest": "依當站確認",
     "note": "鳳凰知音銀卡搭乘深航或國航，國內廳須兌換 3,000 公里。",
     "links": [
      297
     ]
    },
    {
     "code": "SZX",
     "area": "國內線 · 衛星大樓 3 樓，520 號登機門上方",
     "name": "尊鵬閣5 號廳",
     "kind": "自營",
     "access": "深航或國航商務艙、鳳凰知音金卡或白金卡、星空聯盟金卡。",
     "guest": "依當站確認",
     "note": "鳳凰知音銀卡搭乘深航或國航，國內廳須兌換 3,000 公里。",
     "links": [
      297
     ]
    },
    {
     "code": "NGO",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "area": "T1 · 國際線出境區 2 樓，出境查驗後右轉搭專用電梯",
     "access": "中部國際機場列為合作航空公司。僅限航空公司指定旅客，報到時請確認當班入場邀請。",
     "guest": "以當班邀請為準。自行購買入場券或使用信用卡的規定另計。",
     "links": [
      513,
      514
     ]
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ]
  },
  "MF": {
   "guide": 298,
   "stations": [
    {
     "code": "FOC",
     "area": "T2 · 出境查驗後右轉約 120 公尺 · 廈航集團國際線開始報到至末班",
     "name": "廈航國際線貴賓室",
     "kind": "自營",
     "access": "當日搭廈航集團航班，憑合格艙等邀請或白鷺會籍使用指定區域。",
     "guest": "依白鷺卡級",
     "links": [
      923,
      298
     ],
     "rules": [
      [
       "白鷺銀卡、金卡",
       "限本人，銀卡限指定機場的集團自營館"
      ],
      [
       "白鷺白金卡",
       "可帶 1 位當日同班旅客"
      ],
      [
       "白鷺黑鑽卡",
       "可帶 2 位當日同班旅客"
      ]
     ]
    },
    {
     "code": "FOC",
     "area": "T2 · 頭等及商務艙安檢後左轉約 100 公尺，位於下樓電扶梯前 · 廈航集團國內線開始報到至末班",
     "name": "廈航國內線貴賓室",
     "kind": "自營",
     "access": "當日搭廈航集團航班，憑合格艙等邀請或白鷺會籍使用指定區域。",
     "guest": "依白鷺卡級",
     "links": [
      923,
      298
     ],
     "rules": [
      [
       "白鷺銀卡、金卡",
       "限本人，銀卡限指定機場的集團自營館"
      ],
      [
       "白鷺白金卡",
       "可帶 1 位當日同班旅客"
      ],
      [
       "白鷺黑鑽卡",
       "可帶 2 位當日同班旅客"
      ]
     ]
    },
    {
     "code": "TSN",
     "area": "T2 · 23 號貴賓室，230 號登機門對面 · 06:00 至廈航末班",
     "name": "廈航國內線貴賓室",
     "kind": "自營",
     "access": "當日搭廈航集團航班，憑合格艙等邀請或白鷺會籍使用指定區域。",
     "guest": "依白鷺卡級",
     "links": [
      923,
      298
     ],
     "rules": [
      [
       "白鷺銀卡、金卡",
       "限本人，銀卡限指定機場的集團自營館"
      ],
      [
       "白鷺白金卡",
       "可帶 1 位當日同班旅客"
      ],
      [
       "白鷺黑鑽卡",
       "可帶 2 位當日同班旅客"
      ]
     ]
    },
    {
     "code": "JJN",
     "area": "貴賓服務區 2 樓 C217 室 · 05:30 至末班",
     "name": "廈航國內線貴賓室",
     "kind": "自營",
     "access": "當日搭廈航集團航班，憑合格艙等邀請或白鷺會籍使用指定區域。",
     "guest": "依白鷺卡級",
     "links": [
      923,
      298
     ],
     "rules": [
      [
       "白鷺銀卡、金卡",
       "限本人，銀卡限指定機場的集團自營館"
      ],
      [
       "白鷺白金卡",
       "可帶 1 位當日同班旅客"
      ],
      [
       "白鷺黑鑽卡",
       "可帶 2 位當日同班旅客"
      ]
     ]
    },
    {
     "code": "SYD",
     "name": "SkyTeam Lounge",
     "area": "T1 出境後 B 區東側，24 號登機門旁、25 與 26 號門對面",
     "kind": "聯盟",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      55,
      128
     ],
     "note": "週一、三、六 05:30–13:30，其餘日 05:30–12:30。晚間週四、日 18:00–22:00，其餘日 17:30–22:00。"
    },
    {
     "code": "YVR",
     "name": "SkyTeam Lounge",
     "area": "國際線出境區 · D53",
     "kind": "聯盟",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      61
     ]
    },
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "羽田機場列為合作航空公司。須持該航空公司核發的 TIAT 貴賓室使用券入場。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    },
    {
     "code": "NGO",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "area": "T1 · 國際線出境區 2 樓，出境查驗後右轉搭專用電梯",
     "access": "中部國際機場列為合作航空公司。僅限航空公司指定旅客，報到時請確認當班入場邀請。",
     "guest": "以當班邀請為準。自行購買入場券或使用信用卡的規定另計。",
     "links": [
      513,
      514
     ]
    },
    {
     "code": "XMN",
     "area": "近 3 號登機門 · 廈航開始報到至末班",
     "name": "廈航國內線貴賓室",
     "kind": "自營",
     "access": "當日搭廈航集團航班，憑合格艙等邀請或白鷺會籍使用指定區域。",
     "guest": "依白鷺卡級",
     "links": [
      923,
      298
     ],
     "rules": [
      [
       "白鷺銀卡、金卡",
       "限本人，銀卡限指定機場的集團自營館"
      ],
      [
       "白鷺白金卡",
       "可帶 1 位當日同班旅客"
      ],
      [
       "白鷺黑鑽卡",
       "可帶 2 位當日同班旅客"
      ]
     ],
     "note": "頭等艙與金銀卡會員分區。"
    },
    {
     "code": "XMN",
     "area": "從 12 至 15 號登機門間搭專用電梯下至 1 樓 · 廈航國際線開始報到至末班",
     "name": "廈航國際線貴賓室",
     "kind": "自營",
     "access": "當日搭廈航集團航班，憑合格艙等邀請或白鷺會籍使用指定區域。",
     "guest": "依白鷺卡級",
     "links": [
      923,
      298
     ],
     "rules": [
      [
       "白鷺銀卡、金卡",
       "限本人，銀卡限指定機場的集團自營館"
      ],
      [
       "白鷺白金卡",
       "可帶 1 位當日同班旅客"
      ],
      [
       "白鷺黑鑽卡",
       "可帶 2 位當日同班旅客"
      ]
     ]
    },
    {
     "code": "HGH",
     "area": "T3 · B40 登機門對面 · 06:00 至廈航末班",
     "name": "廈航國內線貴賓室",
     "kind": "自營",
     "access": "當日搭廈航集團航班，憑合格艙等邀請或白鷺會籍使用指定區域。",
     "guest": "依白鷺卡級",
     "links": [
      923,
      298
     ],
     "rules": [
      [
       "白鷺銀卡、金卡",
       "限本人，銀卡限指定機場的集團自營館"
      ],
      [
       "白鷺白金卡",
       "可帶 1 位當日同班旅客"
      ],
      [
       "白鷺黑鑽卡",
       "可帶 2 位當日同班旅客"
      ]
     ]
    }
   ],
   "reviewed": "2026-12-21"
  },
  "UO": {
   "guide": 303,
   "stations": []
  },
  "7C": {
   "guide": 304,
   "stations": []
  },
  "AF": {
   "guide": 305,
   "stations": [
    {
     "code": "JFK",
     "area": "T1 · 1 號門旁，週一、三、五、日 12:00–00:00，週二、四、六 07:00–00:00",
     "name": "Air France Lounge",
     "kind": "自營",
     "access": "限本人出發航廈。同行者須一同到櫃檯，並搭乘同班法航、荷航或天合聯盟班機，視容量入場。",
     "guest": "依下列資格",
     "links": [
      306,
      305
     ],
     "rules": [
      [
       "La Première",
       "可攜 1 位同行者，另可帶未滿 12 歲兒童"
      ],
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue 金卡",
       "1 位同行者"
      ],
      [
       "Flying Blue 白金卡",
       "1 位同行者，另可帶未滿 18 歲兒童"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 位同行者"
      ],
      [
       "天合聯盟 Elite Plus",
       "起飛前 3 小時內或轉機期間，可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "LAX",
     "area": "Tom Bradley 國際航廈 · 經地下通道到西側衛星廊 6 樓，09:00–23:30",
     "name": "Air France Lounge",
     "kind": "自營",
     "access": "限本人出發航廈。同行者須一同到櫃檯，並搭乘同班法航、荷航或天合聯盟班機，視容量入場。",
     "guest": "依下列資格",
     "links": [
      308,
      305,
      690
     ],
     "rules": [
      [
       "La Première",
       "可攜 1 位同行者，另可帶未滿 12 歲兒童"
      ],
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue 金卡",
       "1 位同行者"
      ],
      [
       "Flying Blue 白金卡",
       "1 位同行者，另可帶未滿 18 歲兒童"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 位同行者"
      ],
      [
       "天合聯盟 Elite Plus",
       "起飛前 3 小時內或轉機期間，可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "BKK",
     "area": "",
     "name": "Air France Lounge",
     "kind": "自營",
     "access": "限出發航廈，受邀旅客須同行並一起到櫃檯報到。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "僅本人"
      ],
      [
       "Flying Blue 金卡、白金卡",
       "1 人"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 人"
      ]
     ],
     "links": [
      309,
      307
     ]
    },
    {
     "code": "IAH",
     "area": "D 航廈 · D18 附近，D18B 對面",
     "name": "Air France Lounge",
     "kind": "自營",
     "access": "限本人出發航廈。同行者須一同到櫃檯，並搭乘同班法航、荷航或天合聯盟班機，視容量入場。",
     "guest": "依下列資格",
     "links": [
      310,
      305,
      644,
      691
     ],
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue 金卡",
       "1 位同行者"
      ],
      [
       "Flying Blue 白金卡",
       "1 位同行者，另可帶未滿 18 歲兒童"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 位同行者"
      ],
      [
       "天合聯盟 Elite Plus",
       "起飛前 3 小時內或轉機期間，可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "CDG",
     "area": "巴黎戴高樂機場 · La Première 專屬接待區",
     "name": "La Première Lounge",
     "kind": "自營",
     "access": "搭乘法航 La Première 頭等艙。",
     "guest": "依當站確認",
     "links": [
      311
     ]
    },
    {
     "code": "CDG",
     "area": "T2E · K 登機廳，05:30–23:30",
     "name": "Air France Lounge · T2E K",
     "kind": "自營",
     "access": "限出發航廈，請依登機證上的登機廳選館。受邀旅客須搭乘法航、荷航或天合聯盟航班，與會員一同報到，視現場空位入場。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 人"
      ],
      [
       "Flying Blue 白金卡",
       "1 人及未滿 18 歲子女"
      ],
      [
       "Flying Blue 金卡",
       "1 人"
      ],
      [
       "天合聯盟 Elite Plus",
       "同班機 1 人。起飛前 3 小時內入場，轉機不受此時限。"
      ]
     ],
     "links": [
      622,
      307
     ],
     "note": "無成人陪同的未成年旅客無法入場。"
    },
    {
     "code": "CDG",
     "area": "T2E · L 登機廳，05:30–23:30",
     "name": "Air France Lounge · T2E L",
     "kind": "自營",
     "access": "限出發航廈，請依登機證上的登機廳選館。受邀旅客須搭乘法航、荷航或天合聯盟航班，與會員一同報到，視現場空位入場。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 人"
      ],
      [
       "Flying Blue 白金卡",
       "1 人及未滿 18 歲子女"
      ],
      [
       "Flying Blue 金卡",
       "1 人"
      ],
      [
       "天合聯盟 Elite Plus",
       "同班機 1 人。起飛前 3 小時內入場，轉機不受此時限。"
      ]
     ],
     "links": [
      623,
      307
     ],
     "note": "無成人陪同的未成年旅客無法入場。"
    },
    {
     "code": "CDG",
     "area": "T2E · M 登機廳，05:30–17:00",
     "name": "Air France Lounge · T2E M",
     "kind": "自營",
     "access": "限出發航廈，請依登機證上的登機廳選館。受邀旅客須搭乘法航、荷航或天合聯盟航班，與會員一同報到，視現場空位入場。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 人"
      ],
      [
       "Flying Blue 白金卡",
       "1 人及未滿 18 歲子女"
      ],
      [
       "Flying Blue 金卡",
       "1 人"
      ],
      [
       "天合聯盟 Elite Plus",
       "同班機 1 人。起飛前 3 小時內入場，轉機不受此時限。"
      ]
     ],
     "links": [
      624,
      307
     ],
     "note": "無成人陪同的未成年旅客無法入場。"
    },
    {
     "code": "CDG",
     "area": "T2F，05:30–22:00",
     "name": "Air France Lounge · T2F",
     "kind": "自營",
     "access": "限出發航廈，請依登機證上的登機廳選館。受邀旅客須搭乘法航、荷航或天合聯盟航班，與會員一同報到，視現場空位入場。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 人"
      ],
      [
       "Flying Blue 白金卡",
       "1 人及未滿 18 歲子女"
      ],
      [
       "Flying Blue 金卡",
       "1 人"
      ],
      [
       "天合聯盟 Elite Plus",
       "同班機 1 人。起飛前 3 小時內入場，轉機不受此時限。"
      ]
     ],
     "links": [
      625,
      307
     ],
     "note": "無成人陪同的未成年旅客無法入場。"
    },
    {
     "code": "CDG",
     "area": "T2G，05:30–22:00",
     "name": "Air France Lounge · T2G",
     "kind": "自營",
     "access": "限出發航廈，請依登機證上的登機廳選館。受邀旅客須搭乘法航、荷航或天合聯盟航班，與會員一同報到，視現場空位入場。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 人"
      ],
      [
       "Flying Blue 白金卡",
       "1 人及未滿 18 歲子女"
      ],
      [
       "Flying Blue 金卡",
       "1 人"
      ],
      [
       "天合聯盟 Elite Plus",
       "同班機 1 人。起飛前 3 小時內入場，轉機不受此時限。"
      ]
     ],
     "links": [
      626,
      307
     ],
     "note": "無成人陪同的未成年旅客無法入場。"
    },
    {
     "code": "SFO",
     "name": "Delta Sky Club",
     "area": "T1 · C3 附近",
     "kind": "夥伴",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      60
     ]
    },
    {
     "code": "SFO",
     "area": "國際航廈 A 區 · 安檢後左側 3 樓，近 A1，10:00–20:30",
     "name": "Air France Lounge",
     "kind": "自營",
     "access": "限本人出發航廈。同行者須一同到櫃檯，並搭乘同班法航、荷航或天合聯盟班機，視容量入場。",
     "guest": "依下列資格",
     "links": [
      692,
      305,
      51
     ],
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue 金卡",
       "1 位同行者"
      ],
      [
       "Flying Blue 白金卡",
       "1 位同行者，另可帶未滿 18 歲兒童"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 位同行者"
      ],
      [
       "天合聯盟 Elite Plus",
       "起飛前 3 小時內或轉機期間，可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "YVR",
     "name": "SkyTeam Lounge",
     "area": "國際線出境區 · D53",
     "kind": "聯盟",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      61
     ]
    },
    {
     "code": "FRA",
     "area": "T3 · 申根區 5 樓，05:30–20:30",
     "name": "Air France Lounge · T3",
     "kind": "自營",
     "access": "限出發航廈，請依登機證上的登機廳選館。受邀旅客須搭乘法航、荷航或天合聯盟航班，與會員一同報到，視現場空位入場。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 人"
      ],
      [
       "Flying Blue 白金卡",
       "1 人及未滿 18 歲子女"
      ],
      [
       "Flying Blue 金卡",
       "1 人"
      ],
      [
       "天合聯盟 Elite Plus",
       "同班機 1 人。起飛前 3 小時內入場，轉機不受此時限。"
      ]
     ],
     "links": [
      627,
      307
     ],
     "note": "無成人陪同的未成年旅客無法入場。"
    },
    {
     "code": "YUL",
     "area": "非美國線國際出境區 · 1 樓 55、57 號登機門之間，05:00–22:00",
     "name": "Air France Lounge",
     "kind": "自營",
     "access": "限本人出發航廈。同行者須一同到櫃檯，並搭乘同班法航、荷航或天合聯盟班機，視容量入場。",
     "guest": "依下列資格",
     "links": [
      693,
      305
     ],
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue 金卡",
       "1 位同行者"
      ],
      [
       "Flying Blue 白金卡",
       "1 位同行者，另可帶未滿 18 歲兒童"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 位同行者"
      ],
      [
       "天合聯盟 Elite Plus",
       "起飛前 3 小時內或轉機期間，可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "BOS",
     "area": "E 航廈 · 安檢後右轉往 E4，搭專用電梯或走樓梯，08:00–22:30",
     "name": "Air France Lounge",
     "kind": "自營",
     "access": "限本人出發航廈。同行者須一同到櫃檯，並搭乘同班法航、荷航或天合聯盟班機，視容量入場。",
     "guest": "依下列資格",
     "links": [
      694,
      305,
      685
     ],
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue 金卡",
       "1 位同行者"
      ],
      [
       "Flying Blue 白金卡",
       "1 位同行者，另可帶未滿 18 歲兒童"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 位同行者"
      ],
      [
       "天合聯盟 Elite Plus",
       "起飛前 3 小時內或轉機期間，可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "ORD",
     "area": "T5 · 免稅店後 M17 附近，05:30–23:30",
     "name": "Air France Lounge",
     "kind": "自營",
     "access": "限本人出發航廈。同行者須一同到櫃檯，並搭乘同班法航、荷航或天合聯盟班機，視容量入場。",
     "guest": "依下列資格",
     "links": [
      696,
      305,
      695
     ],
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue 金卡",
       "1 位同行者"
      ],
      [
       "Flying Blue 白金卡",
       "1 位同行者，另可帶未滿 18 歲兒童"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 位同行者"
      ],
      [
       "天合聯盟 Elite Plus",
       "起飛前 3 小時內或轉機期間，可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "IAD",
     "area": "A 指廊 · A19 旁，A22 對面",
     "name": "Air France Lounge",
     "kind": "自營",
     "access": "限本人出發航廈。同行者須一同到櫃檯，並搭乘同班法航、荷航或天合聯盟班機，視容量入場。",
     "guest": "依下列資格",
     "links": [
      643,
      305,
      697
     ],
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue 金卡",
       "1 位同行者"
      ],
      [
       "Flying Blue 白金卡",
       "1 位同行者，另可帶未滿 18 歲兒童"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 位同行者"
      ],
      [
       "天合聯盟 Elite Plus",
       "起飛前 3 小時內或轉機期間，可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "NBO",
     "area": "T1A 國際線 2 樓，17 號門附近",
     "name": "Pride Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718,
      719
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    },
    {
     "code": "NBO",
     "area": "T1A 國際線出發區",
     "name": "Simba Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    }
   ]
  },
  "KL": {
   "guide": 312,
   "stations": [
    {
     "code": "IAH",
     "area": "D 航廈 · D16 附近，06:00–21:00",
     "name": "KLM Crown Lounge",
     "kind": "自營",
     "access": "持當日出發或轉機的合格登機證。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑票入場"
      ],
      [
       "Flying Blue 金卡、白金卡",
       "同班機 1 人"
      ]
     ],
     "links": [
      313,
      314,
      644,
      698
     ]
    },
    {
     "code": "YYZ",
     "area": "",
     "name": "KLM Crown Lounge",
     "kind": "自營",
     "access": "持當日出發或轉機的合格登機證。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑票入場"
      ],
      [
       "Flying Blue 金卡、白金卡",
       "同班機 1 人"
      ]
     ],
     "links": [
      313,
      314
     ]
    },
    {
     "code": "AMS",
     "area": "申根區 · D 指廊對面 2 樓，循 Lounge 25 指標",
     "name": "KLM Crown Lounge 25",
     "kind": "自營",
     "access": "當日搭乘荷航營運的航班或天合聯盟國際線，出發或轉機時依登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 位同班機旅客"
      ],
      [
       "Flying Blue 金卡、白金卡",
       "1 位同班機旅客"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 位同班機旅客，當日轉機須留意起飛前 3 小時的入場限制。"
      ]
     ],
     "links": [
      315,
      628
     ]
    },
    {
     "code": "AMS",
     "area": "非申根區 · E、F 指廊之間，循 Lounge 52 指標",
     "name": "KLM Crown Lounge 52",
     "kind": "自營",
     "access": "當日搭乘荷航營運的航班或天合聯盟國際線，出發或轉機時依登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 位同班機旅客"
      ],
      [
       "Flying Blue 金卡、白金卡",
       "1 位同班機旅客"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 位同班機旅客，當日轉機須留意起飛前 3 小時的入場限制。"
      ]
     ],
     "links": [
      315,
      56,
      615
     ]
    },
    {
     "code": "SFO",
     "name": "Delta Sky Club",
     "area": "T1 · C3 附近",
     "kind": "夥伴",
     "access": "限搭乘合格國際線的商務艙或天合聯盟 Elite Plus 旅客，依實際承運航空與當日邀請確認。",
     "guest": "依會員計畫及當站邀請確認",
     "links": [
      60
     ]
    },
    {
     "code": "NBO",
     "area": "T1A 國際線 2 樓，17 號門附近",
     "name": "Pride Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718,
      719
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    },
    {
     "code": "NBO",
     "area": "T1A 國際線出發區",
     "name": "Simba Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    }
   ]
  },
  "BA": {
   "guide": 316,
   "stations": [
    {
     "code": "LHR",
     "area": "T5A 南側 · 05:00–22:30",
     "name": "Concorde Room",
     "kind": "自營",
     "access": "搭乘英航定期航班頭等艙，或另達 Concorde Room 門檻的金卡會員。",
     "guest": "持英航銀卡、金卡搭頭等艙可攜 1 人",
     "note": "金卡跨艙使用須符合額外年度會籍點數及指定消費條件。",
     "links": [
      629,
      317,
      318
     ]
    },
    {
     "code": "LHR",
     "area": "T5A 南側 · 05:00–22:30",
     "name": "Galleries First Lounge",
     "kind": "自營",
     "access": "持當日符合資格的登機證。",
     "guest": "依下列資格",
     "rules": [
      [
       "英航頭等艙",
       "可入場，銀卡或金卡可攜 1 人"
      ],
      [
       "英航金卡、寰宇一家綠寶石",
       "可攜 1 人"
      ]
     ],
     "links": [
      629,
      318
     ],
     "note": "從 T5C 登機，請至少在起飛前 40 分鐘離開貴賓室。"
    },
    {
     "code": "LHR",
     "area": "T5A 北側 · 05:00–22:30",
     "name": "Galleries Club Lounge · T5A 北側",
     "kind": "自營",
     "access": "持當日符合資格的登機證。",
     "guest": "依下列資格",
     "rules": [
      [
       "英航頭等艙、Club World、Club Europe",
       "可憑艙等入場，攜伴依會籍"
      ],
      [
       "英航銀卡、金卡",
       "可攜 1 人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可攜 1 人"
      ],
      [
       "AerClub Platinum、Concierge",
       "符合資格的跨大西洋行程可攜 1 人，加勒比海航線除外"
      ]
     ],
     "links": [
      629,
      318
     ],
     "note": "從 T5C 登機，請至少在起飛前 40 分鐘離開貴賓室。"
    },
    {
     "code": "LHR",
     "area": "T5A 南側 · 05:00–22:30",
     "name": "Galleries Club Lounge · T5A 南側",
     "kind": "自營",
     "access": "持當日符合資格的登機證。",
     "guest": "依下列資格",
     "rules": [
      [
       "英航頭等艙、Club World、Club Europe",
       "可憑艙等入場，攜伴依會籍"
      ],
      [
       "英航銀卡、金卡",
       "可攜 1 人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可攜 1 人"
      ],
      [
       "AerClub Platinum、Concierge",
       "符合資格的跨大西洋行程可攜 1 人，加勒比海航線除外"
      ]
     ],
     "links": [
      629,
      318
     ],
     "note": "從 T5C 登機，請至少在起飛前 40 分鐘離開貴賓室。"
    },
    {
     "code": "LHR",
     "area": "T5B · 05:30–22:30",
     "name": "Galleries Club Lounge · T5B",
     "kind": "自營",
     "access": "持當日符合資格的登機證。",
     "guest": "依下列資格",
     "rules": [
      [
       "英航頭等艙、Club World、Club Europe",
       "可憑艙等入場，攜伴依會籍"
      ],
      [
       "英航銀卡、金卡",
       "可攜 1 人"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "可攜 1 人"
      ],
      [
       "AerClub Platinum、Concierge",
       "符合資格的跨大西洋行程可攜 1 人，加勒比海航線除外"
      ]
     ],
     "links": [
      629,
      318
     ],
     "note": "從 T5C 登機，請至少在起飛前 40 分鐘離開貴賓室。"
    },
    {
     "code": "JFK",
     "area": "T8 · 14 號登機門上方，04:15–23:30",
     "name": "Chelsea Lounge",
     "kind": "自營",
     "access": "搭英航長程頭等艙，或達 Chelsea 額外會籍門檻的合格旅客。",
     "guest": "英航銀卡、金卡搭頭等艙可攜 1 人",
     "note": "英航與美國航空共同營運。",
     "links": [
      319,
      318,
      175
     ]
    },
    {
     "code": "JFK",
     "area": "T8 · 14 號登機門上方，04:15–23:30",
     "name": "Soho Lounge",
     "kind": "自營",
     "access": "持英航金卡搭乘符合資格的航班。",
     "guest": "依當站確認",
     "note": "英航與美國航空共同營運。",
     "links": [
      319,
      318,
      175
     ]
    },
    {
     "code": "JFK",
     "area": "T8 · 12 號登機門上方，04:15–翌日 01:15",
     "name": "Greenwich Lounge",
     "kind": "自營",
     "access": "搭英航 Club World 商務艙或持英航銀卡搭乘合格航班。",
     "guest": "依當站確認",
     "note": "英航與美國航空共同營運。",
     "links": [
      319,
      318,
      175
     ]
    },
    {
     "code": "SIN",
     "area": "T1",
     "name": "British Airways Lounge",
     "kind": "自營",
     "access": "搭乘英航頭等艙或 Club World 商務艙，或持英航金、銀卡或寰宇一家綠寶石、藍寶石。",
     "guest": "英航金卡、銀卡可攜 1 人",
     "note": "館內 Concorde Dining 專區另有資格限制。",
     "links": [
      320,
      318
     ]
    },
    {
     "code": "NBO",
     "area": "T1A 國際線 2 樓，17 號門附近",
     "name": "Pride Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718,
      719
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    },
    {
     "code": "NBO",
     "area": "T1A 國際線出發區",
     "name": "Simba Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    },
    {
     "code": "JNB",
     "area": "國際航廈出發夾層",
     "name": "British Airways Lounge",
     "kind": "自營",
     "access": "搭乘英航定期航班的 Club World、First 旅客，或持合格會員資格搭乘英航或寰宇一家航班。",
     "guest": "依下列資格",
     "links": [
      318,
      729,
      730
     ],
     "rules": [
      [
       "英航銀卡、金卡或寰宇一家藍寶石、綠寶石",
       "可帶 1 位搭乘英航或寰宇一家航班的旅客"
      ],
      [
       "Club World",
       "憑艙等限本人"
      ]
     ],
     "note": "館內另有指定頭等艙用餐區。"
    }
   ]
  },
  "LH": {
   "guide": 321,
   "stations": [
    {
     "code": "IAD",
     "area": "B 指廊 · B43 旁，B42 對面",
     "name": "Turkish Airlines Lounge",
     "kind": "夥伴",
     "access": "頭等艙、商務艙旅客及 HON Circle、Senator 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      322,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C18 附近",
     "name": "United Polaris Lounge",
     "kind": "夥伴",
     "access": "持合格的當日長程國際線機票，限該航段出發站使用。",
     "guest": "依當站確認",
     "note": "Business Light 票種不適用。漢莎貴賓室整修期間開放替代入場。",
     "rules": [
      [
       "頭等艙",
       "1 位同班旅客"
      ],
      [
       "商務艙 Basic 或 Flex",
       "限本人"
      ]
     ],
     "links": [
      322,
      323,
      324,
      325,
      326,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C17 附近",
     "name": "United Club",
     "kind": "夥伴",
     "access": "頭等艙、商務艙旅客及 HON Circle、Senator 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      322,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "B 指廊 · AeroTrain 車站對面，由登機層搭電梯前往",
     "name": "British Airways Lounge",
     "kind": "夥伴",
     "access": "頭等艙旅客或 HON Circle 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      322,
      643
     ]
    },
    {
     "code": "FRA",
     "area": "獨立頭等航廈",
     "name": "First Class Terminal",
     "kind": "自營",
     "access": "當日已確認的漢莎或瑞航自營頭等艙，或 HON Circle 會員搭乘指定集團航班。",
     "guest": "頭等艙可攜同班機 2 人及未滿 18 歲子女",
     "note": "同行者須一起進出。",
     "links": [
      327
     ]
    },
    {
     "code": "FRA",
     "area": "T1 · A13 登機門旁（申根），或 B22 與 B24 之間（非申根）",
     "name": "Lufthansa First Class Lounge",
     "kind": "自營",
     "access": "限當日符合資格的出發航班。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "中國國際航空頭等艙",
       "可攜 1 位同班機旅客"
      ]
     ],
     "links": [
      636,
      323
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。此處為 T1 內的貴賓室，獨立頭等航廈另有入場限制。"
    },
    {
     "code": "FRA",
     "area": "T1 · A 區 2 樓，05:00–22:00",
     "name": "Lufthansa Business Lounge A",
     "kind": "自營",
     "access": "持當日漢莎或合格星盟航班出發登機證，依實際登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ],
      [
       "商務艙、Miles & More Frequent Traveller",
       "僅憑此資格限本人"
      ]
     ],
     "links": [
      637,
      323
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "FRA",
     "area": "T1 · B 區 2 樓，06:00–22:00",
     "name": "Lufthansa Business Lounge B",
     "kind": "自營",
     "access": "持當日漢莎或合格星盟航班出發登機證，依實際登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ],
      [
       "商務艙、Miles & More Frequent Traveller",
       "僅憑此資格限本人"
      ]
     ],
     "links": [
      638,
      323
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "FRA",
     "area": "T1 · A 區 2 樓，05:00–22:00",
     "name": "Lufthansa Senator Lounge A",
     "kind": "自營",
     "access": "持當日漢莎或合格星盟航班出發登機證，依實際登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ]
     ],
     "links": [
      640,
      323
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "FRA",
     "area": "T1 · B 區 3 樓，06:00–22:00",
     "name": "Lufthansa Senator Lounge B",
     "kind": "自營",
     "access": "持當日漢莎或合格星盟航班出發登機證，依實際登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ]
     ],
     "links": [
      641,
      323
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "FRA",
     "area": "T1 · Z 區 3 樓，05:00–22:00",
     "name": "Lufthansa Senator Lounge Z",
     "kind": "自營",
     "access": "持當日漢莎或合格星盟航班出發登機證，依實際登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ]
     ],
     "links": [
      642,
      323
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "EWR",
     "area": "",
     "name": "Lufthansa Lounge",
     "kind": "自營",
     "access": "搭乘漢莎自營航班的合格商務艙旅客或星空聯盟金卡會員。",
     "guest": "星盟金卡可攜同班機 1 人",
     "links": [
      328,
      329
     ]
    },
    {
     "code": "MUC",
     "area": "T2 主樓 G21、H21 或衛星航廈 K11、L11 旁，按出發區域進入",
     "name": "Lufthansa First Class Lounge",
     "kind": "自營",
     "access": "限當日符合資格的出發航班。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "中國國際航空頭等艙",
       "可攜 1 位同班機旅客"
      ]
     ],
     "links": [
      636,
      323
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "MUC",
     "area": "T2 · 依登機區前往主樓或衛星航廈 4、5 樓",
     "name": "Lufthansa Business Lounge",
     "kind": "自營",
     "access": "持當日漢莎或合格星盟航班出發登機證，依登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ],
      [
       "商務艙、Miles & More Frequent Traveller",
       "僅憑此資格限本人"
      ]
     ],
     "links": [
      639,
      323
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "MUC",
     "area": "T2 · 依登機區前往主樓或衛星航廈 4、5 樓",
     "name": "Lufthansa Senator Lounge",
     "kind": "自營",
     "access": "持當日漢莎或合格星盟航班出發登機證，依登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ]
     ],
     "links": [
      639,
      323
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ]
  },
  "LX": {
   "guide": 330,
   "stations": [
    {
     "code": "IAD",
     "area": "B 指廊 · B43 旁，B42 對面",
     "name": "Turkish Airlines Lounge",
     "kind": "夥伴",
     "access": "頭等艙、商務艙旅客及 HON Circle、Senator 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      331,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C18 附近",
     "name": "United Polaris Lounge",
     "kind": "夥伴",
     "access": "持合格的當日長程國際線機票，限該航段出發站使用。",
     "guest": "依當站確認",
     "note": "Business Light 票種不適用。漢莎貴賓室整修期間開放替代入場。",
     "rules": [
      [
       "頭等艙",
       "1 位同班旅客"
      ],
      [
       "商務艙 Basic 或 Flex",
       "限本人"
      ]
     ],
     "links": [
      331,
      332,
      324,
      325,
      326,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C17 附近",
     "name": "United Club",
     "kind": "夥伴",
     "access": "頭等艙、商務艙旅客及 HON Circle、Senator 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      331,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "B 指廊 · AeroTrain 車站對面，由登機層搭電梯前往",
     "name": "British Airways Lounge",
     "kind": "夥伴",
     "access": "頭等艙旅客或 HON Circle 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      331,
      643
     ]
    },
    {
     "code": "ZRH",
     "area": "A 區 · 05:30–22:00",
     "name": "SWISS First Lounge A",
     "kind": "自營",
     "access": "當日搭乘瑞航或漢莎頭等艙的出發與抵達旅客，以及符合資格的 HON Circle 會員。",
     "guest": "依下列資格",
     "links": [
      333,
      334
     ],
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ]
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "ZRH",
     "area": "E 區 · 06:00–22:30",
     "name": "SWISS First Lounge E",
     "kind": "自營",
     "access": "當日搭乘瑞航或漢莎頭等艙的出發與抵達旅客，以及符合資格的 HON Circle 會員。",
     "guest": "依下列資格",
     "links": [
      333,
      334
     ],
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ]
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "ZRH",
     "area": "A 區 · 05:30–22:00",
     "name": "SWISS Business Lounge A",
     "kind": "自營",
     "access": "持當日瑞航或合格星盟航班的出發登機證，請依實際登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ],
      [
       "商務艙、Miles & More Frequent Traveller",
       "僅憑此資格限本人"
      ]
     ],
     "links": [
      333,
      334
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "ZRH",
     "area": "A 區 · 05:30–22:00",
     "name": "SWISS Senator Lounge A",
     "kind": "自營",
     "access": "持當日瑞航或合格星盟航班的出發登機證，請依實際登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ]
     ],
     "links": [
      333,
      334
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "ZRH",
     "area": "D 區 · 05:30–22:00",
     "name": "SWISS Business Lounge D",
     "kind": "自營",
     "access": "持當日瑞航或合格星盟航班的出發登機證，請依實際登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ],
      [
       "商務艙、Miles & More Frequent Traveller",
       "僅憑此資格限本人"
      ]
     ],
     "links": [
      333,
      334
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "ZRH",
     "area": "D 區 · 05:30–22:00",
     "name": "SWISS Senator Lounge D",
     "kind": "自營",
     "access": "持當日瑞航或合格星盟航班的出發登機證，請依實際登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ]
     ],
     "links": [
      333,
      334
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "ZRH",
     "area": "E 區 · 06:00–22:00",
     "name": "SWISS Business Lounge E",
     "kind": "自營",
     "access": "持當日瑞航或合格星盟航班的出發登機證，請依實際登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ],
      [
       "商務艙、Miles & More Frequent Traveller",
       "僅憑此資格限本人"
      ]
     ],
     "links": [
      333,
      334
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "ZRH",
     "area": "E 區 · 06:00–22:00",
     "name": "SWISS Senator Lounge E",
     "kind": "自營",
     "access": "持當日瑞航或合格星盟航班的出發登機證，請依實際登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "其他星盟頭等艙",
       "同班機 1 人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ]
     ],
     "links": [
      333,
      334
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "ZRH",
     "area": "A 區 · 05:30–18:00",
     "name": "SWISS Alpine Lounge A",
     "kind": "自營",
     "access": "持當日符合資格的出發登機證。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎自營頭等艙、HON Circle",
       "同班機 2 人及未滿 18 歲子女"
      ],
      [
       "漢莎集團商務艙",
       "憑機票限本人"
      ],
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "搭乘星盟航班，可攜 1 位同班機旅客"
      ]
     ],
     "links": [
      333,
      334
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "ZRH",
     "area": "入境大廳 2 · 通關後，亦可由入境大廳 1 前往，06:00–13:00",
     "name": "SWISS Arrival Lounge",
     "kind": "自營",
     "access": "僅供當日抵達旅客，請出示抵達航班登機證。",
     "guest": "依下列資格",
     "rules": [
      [
       "瑞航或漢莎頭等艙",
       "可攜 2 人及未滿 18 歲子女"
      ],
      [
       "瑞航或漢莎商務艙",
       "限本人"
      ],
      [
       "HON Circle、Senator",
       "限瑞航、奧航、布魯塞爾航空、雪絨花或歐洲之翼抵達，攜伴依會籍"
      ],
      [
       "Frequent Traveller",
       "限瑞航、奧航、漢莎或布魯塞爾航空抵達，僅本人"
      ],
      [
       "星空聯盟金卡",
       "限聯合航空會籍，僅本人"
      ]
     ],
     "links": [
      333,
      334
     ],
     "note": "同行者須一同進出。未滿 18 歲須由父母或法定監護人陪同。"
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ]
  },
  "OS": {
   "guide": 335,
   "stations": [
    {
     "code": "IAD",
     "area": "B 指廊 · B43 旁，B42 對面",
     "name": "Turkish Airlines Lounge",
     "kind": "夥伴",
     "access": "商務艙旅客及 HON Circle、Senator 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      336,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C18 附近",
     "name": "United Polaris Lounge",
     "kind": "夥伴",
     "access": "持合格的當日長程國際線機票，限該航段出發站使用。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "rules": [
      [
       "商務艙 Basic 或 Flex",
       "限本人"
      ]
     ],
     "links": [
      336,
      324,
      325,
      326,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C17 附近",
     "name": "United Club",
     "kind": "夥伴",
     "access": "商務艙旅客及 HON Circle、Senator 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      336,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "B 指廊 · AeroTrain 車站對面，由登機層搭電梯前往",
     "name": "British Airways Lounge",
     "kind": "夥伴",
     "access": "HON Circle 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      336,
      643
     ]
    },
    {
     "code": "VIE",
     "area": "T3 · 申根 F 區 2 樓 05:00–22:30，非申根 G 區 3 樓 05:30–23:00",
     "name": "Austrian HON Circle Lounge",
     "kind": "自營",
     "access": "持當日自維也納出發的奧航或星盟航班登機證及 HON Circle 會員卡，或自維也納直飛銜接當日自德國或瑞士出發的漢莎或瑞航頭等艙。",
     "guest": "同班機 2 人及未滿 18 歲子女",
     "links": [
      337
     ],
     "note": "南航廈施工期間，G 區入口位於奧航服務中心對面。"
    },
    {
     "code": "VIE",
     "area": "T3 · 申根 F 區 2 樓 05:00–22:30，非申根 G 區 3 樓 05:30–23:00",
     "name": "Austrian Senator Lounge",
     "kind": "自營",
     "access": "持有效會員卡及當日從維也納出發的奧航或星盟航班登機證。同行者須出示同班機登機證。",
     "guest": "依卡別",
     "rules": [
      [
       "Miles & More Senator",
       "同班機 1 人及未滿 18 歲子女"
      ],
      [
       "星空聯盟金卡",
       "1 人，同班機"
      ],
      [
       "僅持商務艙票或 Frequent Traveller 卡",
       "無法憑此資格使用 Senator Lounge"
      ]
     ],
     "links": [
      337
     ],
     "note": "南航廈施工期間，G 區入口位於奧航服務中心對面。"
    },
    {
     "code": "VIE",
     "area": "T3 · 申根 F 區 2 樓 05:00–22:30，非申根 G 區 3 樓 05:30–23:00。另有非申根 D 區館 07:30–19:30",
     "name": "Austrian Business Lounge",
     "kind": "自營",
     "access": "維也納當日出發的奧航或星盟商務艙，或持該航班經濟艙登機證的 Miles & More Frequent Traveller。其他旅客持當日出發登機證可視空位現場購券。",
     "guest": "現場購券一人一券，不可轉讓。",
     "note": "南航廈施工期間，G 區入口位於奧航服務中心對面。Business Lounge 現場購券 39 歐元起，依航空公司與艙等計價。限信用卡付款，不可退款。",
     "links": [
      337
     ]
    }
   ]
  },
  "AY": {
   "guide": 338,
   "stations": [
    {
     "code": "JFK",
     "area": "T8 · 12 號登機門上方，04:15–翌日 01:15",
     "name": "Greenwich Lounge",
     "kind": "夥伴",
     "access": "持合格商務艙機票或寰宇一家藍寶石、綠寶石會籍。",
     "guest": "依當站確認",
     "links": [
      339,
      340,
      175
     ]
    },
    {
     "code": "HEL",
     "area": "非申根區 · 52 號登機門旁，10:30–午夜",
     "name": "Finnair Platinum Wing",
     "kind": "自營",
     "access": "當日從非申根區出發，航班須由寰宇一家航空公司銷售並執飛。符合下列資格的芬航會員另可搭 AY 班號的共掛航班。",
     "guest": "依下列資格",
     "rules": [
      [
       "Platinum",
       "1 人及未滿 18 歲子女"
      ],
      [
       "Platinum Lumo",
       "4 人及未滿 18 歲子女"
      ],
      [
       "寰宇一家綠寶石",
       "1 人"
      ]
     ],
     "links": [
      341
     ],
     "note": "同行者須搭寰宇一家銷售並執飛的航班，與會員從同一區出發，並一起至櫃檯報到。"
    },
    {
     "code": "HEL",
     "area": "非申根區 · 52 號登機門旁，05:30–午夜",
     "name": "Finnair Business Lounge · 非申根區",
     "kind": "自營",
     "access": "當日從非申根區出發，航班須由寰宇一家航空公司銷售並執飛。符合下列資格的芬航會員另可搭 AY 班號的共掛航班。",
     "guest": "依下列資格",
     "note": "同行者須搭寰宇一家銷售並執飛的航班，與會員從同一區出發，並一起至櫃檯報到。Business Saver 限日本出發往歐洲的適用行程。",
     "rules": [
      [
       "商務艙 Classic、Flex、Saver",
       "僅本人"
      ],
      [
       "Finnair Plus 金卡、白金卡",
       "1 人及未滿 18 歲子女"
      ],
      [
       "Finnair Plus Platinum Lumo",
       "4 人及未滿 18 歲子女"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 人"
      ]
     ],
     "links": [
      341
     ]
    },
    {
     "code": "HEL",
     "area": "申根區 · 21 號登機門旁 3 樓，05:00–23:30",
     "name": "Finnair Platinum Corner",
     "kind": "自營",
     "access": "當日從申根區出發，航班須由寰宇一家航空公司銷售並執飛。符合下列資格的芬航會員另可搭 AY 班號的共掛航班。",
     "guest": "依下列資格",
     "rules": [
      [
       "Platinum",
       "1 人及未滿 18 歲子女"
      ],
      [
       "Platinum Lumo",
       "4 人及未滿 18 歲子女"
      ],
      [
       "寰宇一家綠寶石",
       "1 人"
      ]
     ],
     "links": [
      341
     ],
     "note": "同行者須搭寰宇一家銷售並執飛的航班，與會員從同一區出發，並一起至櫃檯報到。"
    },
    {
     "code": "HEL",
     "area": "申根區 · 21 號登機門旁 3 樓，05:00–23:30",
     "name": "Finnair Business Lounge · 申根區",
     "kind": "自營",
     "access": "當日從申根區出發，航班須由寰宇一家航空公司銷售並執飛。符合下列資格的芬航會員另可搭 AY 班號的共掛航班。",
     "guest": "依下列資格",
     "note": "同行者須搭寰宇一家銷售並執飛的航班，與會員從同一區出發，並一起至櫃檯報到。Business Saver 限日本出發往歐洲的適用行程。",
     "rules": [
      [
       "商務艙 Classic、Flex、Saver",
       "僅本人"
      ],
      [
       "Finnair Plus 金卡、白金卡",
       "1 人及未滿 18 歲子女"
      ],
      [
       "Finnair Plus Platinum Lumo",
       "4 人及未滿 18 歲子女"
      ],
      [
       "寰宇一家藍寶石、綠寶石",
       "1 人"
      ]
     ],
     "links": [
      341
     ]
    },
    {
     "code": "MAD",
     "area": "T4 · 安檢後",
     "name": "Iberia Premium Lounge Dalí",
     "kind": "夥伴",
     "access": "持符合條件的芬航商務艙票或寰宇一家藍寶石、綠寶石會籍。",
     "guest": "依當站確認",
     "links": [
      342,
      343
     ]
    },
    {
     "code": "NGO",
     "name": "Plaza Premium Lounge 環亞貴賓室",
     "kind": "合約",
     "area": "T1 · 國際線出境區 2 樓，出境查驗後右轉搭專用電梯",
     "access": "中部國際機場列為合作航空公司。僅限航空公司指定旅客，報到時請確認當班入場邀請。",
     "guest": "以當班邀請為準。自行購買入場券或使用信用卡的規定另計。",
     "links": [
      513,
      514
     ]
    }
   ]
  },
  "VS": {
   "guide": 344,
   "stations": [
    {
     "code": "JFK",
     "area": "安檢後 · A5 登機門樓上",
     "name": "Virgin Atlantic Clubhouse",
     "kind": "自營",
     "access": "搭乘維珍航空 Upper Class 出發。",
     "guest": "依當站確認",
     "links": [
      345
     ]
    },
    {
     "code": "LAX",
     "area": "湯姆布萊德利國際航廈 · 安檢後 6 樓",
     "name": "Virgin Atlantic Clubhouse",
     "kind": "自營",
     "access": "搭乘維珍航空 Upper Class 出發。",
     "guest": "依當站確認",
     "links": [
      346
     ]
    },
    {
     "code": "BOS",
     "area": "E 航廈 2 樓 · 11 號門對面",
     "name": "Delta Sky Club",
     "kind": "夥伴",
     "access": "搭乘維珍航空 Upper Class 或持 Flying Club 金卡出發。",
     "guest": "Flying Club 金卡可攜同班機 1 人",
     "links": [
      347
     ]
    },
    {
     "code": "ATL",
     "area": "F 區夾層",
     "name": "Delta Sky Club",
     "kind": "夥伴",
     "access": "搭乘維珍航空 Upper Class 或持 Flying Club 金卡出發。",
     "guest": "Flying Club 金卡可攜同班機 1 人",
     "links": [
      347
     ]
    },
    {
     "code": "LAS",
     "area": "T3 · E2 登機門對面",
     "name": "The Club",
     "kind": "合約",
     "access": "搭乘維珍航空 Upper Class 或持 Flying Club 金卡出發。",
     "guest": "同班機 1 人",
     "links": [
      347
     ]
    },
    {
     "code": "LHR",
     "area": "T3 · 安檢後 H 區，05:30–22:30 或最後一班航班起飛",
     "name": "Virgin Atlantic Clubhouse",
     "kind": "自營",
     "access": "起飛前 3 小時內入場。轉機須為當日同一行程的國際線。",
     "guest": "依下列資格",
     "rules": [
      [
       "維珍 Upper Class、國際線 Delta One",
       "憑艙等限本人"
      ],
      [
       "Flying Club 金卡",
       "搭維珍或達美國際線，可帶 1 位同班機旅客"
      ],
      [
       "達美白金、鑽石或 Flying Blue 白金",
       "搭維珍或達美國際線豪經艙，可帶 1 位同班機旅客"
      ]
     ],
     "links": [
      630
     ],
     "note": "僅憑其他天合聯盟會籍，請依邀請前往 No1 Lounge。"
    },
    {
     "code": "LHR",
     "area": "T3 · 抵達大廳，出海關後循指標前進，05:00–12:30",
     "name": "Revivals Lounge",
     "kind": "自營",
     "access": "抵達倫敦後使用，所有資格均限本人。",
     "guest": "依下列資格",
     "rules": [
      [
       "維珍 Upper Class、Delta One",
       "憑艙等入場"
      ],
      [
       "Flying Club 金卡",
       "搭維珍或達美抵達"
      ],
      [
       "達美白金、鑽石",
       "從美國搭維珍或達美抵達"
      ],
      [
       "Velocity Platinum、The Club",
       "搭維珍抵達"
      ]
     ],
     "links": [
      631
     ]
    },
    {
     "code": "LHR",
     "area": "T3 · 安檢後往 10 號登機門，循 Lounge F 指標，05:00–22:00",
     "name": "No1 Lounge Heathrow",
     "kind": "合約",
     "access": "限符合下列資格的出發旅客，可帶 1 位同班機旅客，須一同入場。",
     "guest": "依下列資格",
     "rules": [
      [
       "天合聯盟 Elite Plus",
       "依當日航班資格入場"
      ],
      [
       "達美白金、鑽石或 Flying Blue 白金",
       "維珍或達美的經濟艙、Main Cabin 或 Comfort+"
      ],
      [
       "Velocity Gold、Platinum、Beyond",
       "搭維珍自營航班"
      ],
      [
       "紐航 Koru Gold、Platinum、Black",
       "限往舊金山或洛杉磯的指定行程，依紐航開票、班號及轉機條件"
      ]
     ],
     "links": [
      620,
      621
     ]
    },
    {
     "code": "JNB",
     "area": "國際出發安檢後，購物區夾層 · 起飛前 3 小時開放",
     "name": "Virgin Atlantic Clubhouse",
     "kind": "自營",
     "access": "限合資格國際線。轉機時須符合當日同一行程規定。",
     "guest": "依下列資格",
     "links": [
      728,
      344
     ],
     "rules": [
      [
       "維珍 Upper Class 或 Flying Club Gold",
       "可帶 1 位同班機旅客"
      ],
      [
       "SkyTeam Elite Plus",
       "搭乘維珍或達美國際線，可帶 1 位同班機旅客"
      ],
      [
       "Velocity Gold、Platinum、Beyond",
       "搭乘維珍，可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "CPT",
     "area": "國際線安檢後左轉至走廊盡頭，Icons 餐廳上方 · 05:00–23:00",
     "name": "Bidvest Lounge",
     "kind": "合約",
     "access": "搭乘維珍航空航班，自起飛前 3 小時起入場。",
     "guest": "依下列資格",
     "links": [
      344
     ],
     "rules": [
      [
       "Upper Class",
       "憑艙等限本人"
      ],
      [
       "Flying Club Gold",
       "可帶 1 位同班機旅客"
      ]
     ]
    },
    {
     "code": "LOS",
     "area": "安檢後出發候機區 · 06:30–22:00",
     "name": "Sapphire Lounge",
     "kind": "合約",
     "access": "搭乘維珍航空航班，自起飛前 3 小時起入場。",
     "guest": "依下列資格",
     "links": [
      344
     ],
     "rules": [
      [
       "Upper Class",
       "憑艙等限本人"
      ],
      [
       "Flying Club Gold",
       "可帶 1 位同班機旅客"
      ]
     ]
    }
   ]
  },
  "IB": {
   "guide": 348,
   "stations": [
    {
     "code": "JFK",
     "area": "T8 · 12 號登機門上方，04:15–翌日 01:15",
     "name": "Greenwich Lounge",
     "kind": "夥伴",
     "access": "持合格商務艙機票或寰宇一家藍寶石、綠寶石會籍。",
     "guest": "依當站確認",
     "links": [
      339,
      349,
      175
     ]
    },
    {
     "code": "MAD",
     "area": "T4 · 安檢後",
     "name": "Iberia Premium Lounge Dalí",
     "kind": "自營",
     "access": "依伊比利航空登機證標示的艙等或會員入場資格。",
     "guest": "依當站確認",
     "links": [
      350,
      351
     ]
    },
    {
     "code": "MAD",
     "area": "T4S · S 區 1 樓",
     "name": "Iberia Premium Lounge Velázquez",
     "kind": "自營",
     "access": "依伊比利航空登機證標示的艙等或會員入場資格。",
     "guest": "依當站確認",
     "links": [
      350,
      351
     ]
    },
    {
     "code": "GRU",
     "area": "T3 國際線 · 出境查驗後搭免稅店對面電扶梯上夾層 · 24 小時",
     "name": "LATAM Lounge",
     "kind": "夥伴",
     "access": "依伊比利航空艙等、班號、承運航空與會籍適用。",
     "guest": "依下列資格",
     "links": [
      707
     ],
     "rules": [
      [
       "伊比利航空自營商務艙",
       "憑艙等限本人"
      ],
      [
       "寰宇一家綠寶石、藍寶石",
       "搭伊比利航空自營航班可帶 1 位"
      ],
      [
       "Iberia Club Oro、Platino、Platino Prime、Infinita、Infinita Prime 或 Singular",
       "搭伊比利執飛或銷售的合格航班可帶 1 位。Infinita Prime 搭伊比利自營最多 4 位"
      ],
      [
       "伊比利航空綠寶石、藍寶石會員",
       "另可於 LATAM 執飛 GRU–MAD 或合格 LATAM 執飛聯營班機時攜伴 1 位"
      ]
     ]
    },
    {
     "code": "BOG",
     "area": "國際線 A1 對面 3 樓 · 24 小時",
     "name": "LATAM Lounge",
     "kind": "夥伴",
     "access": "憑商務艙或指定會籍與登機證入場。",
     "guest": "依下列資格",
     "links": [
      706
     ],
     "rules": [
      [
       "伊比利航空商務艙",
       "限本人"
      ],
      [
       "伊比利航空綠寶石、藍寶石會員",
       "搭 LATAM 可帶 1 位，須提供會員證明"
      ]
     ]
    },
    {
     "code": "SCL",
     "area": "T2 國際線 · 安檢後穿過免稅店左轉上 4 樓 · 24 小時",
     "name": "LATAM Premium Lounge",
     "kind": "夥伴",
     "access": "伊比利航空綠寶石、藍寶石會員搭乘 LATAM 執飛的 SCL–MAD 航班。",
     "guest": "依當日邀請資格。",
     "links": [
      439
     ]
    },
    {
     "code": "EZE",
     "area": "B 航廈國際線 · 9 號門對面，9 與 10 號門附近上層",
     "name": "Admirals Club / Iberia VIP Lounge",
     "kind": "自營",
     "access": "依伊比利航空登機證標示的艙等或會員入場資格。",
     "guest": "依票種及會籍",
     "links": [
      350,
      351,
      711
     ],
     "note": "與美國航空共用，請依當日邀請確認入場時段。"
    }
   ]
  },
  "TP": {
   "guide": 352,
   "stations": [
    {
     "code": "AMS",
     "area": "",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "持葡航商務艙合格機票自本站出發。",
     "guest": "依當站確認",
     "links": [
      353
     ]
    },
    {
     "code": "ATH",
     "area": "",
     "name": "Aegean Lounge",
     "kind": "夥伴",
     "access": "持葡航商務艙合格機票自本站出發。",
     "guest": "依當站確認",
     "links": [
      353
     ]
    },
    {
     "code": "BOS",
     "area": "",
     "name": "The Club",
     "kind": "合約",
     "access": "持葡航商務艙合格機票自本站出發。",
     "guest": "依當站確認",
     "links": [
      353
     ]
    },
    {
     "code": "BLQ",
     "area": "",
     "name": "Prima Vista Lounge",
     "kind": "合約",
     "access": "持葡航商務艙合格機票自本站出發。",
     "guest": "依當站確認",
     "links": [
      353
     ]
    },
    {
     "code": "ORY",
     "area": "1B 航廈 · 安檢前公共區",
     "name": "TAP Premium Lounge",
     "kind": "自營",
     "access": "葡航商務艙或符合該站資格的 TAP Miles&Go 金卡、Navigator 會員。",
     "guest": "依當站確認",
     "links": [
      354
     ]
    },
    {
     "code": "LIS",
     "area": "T1 · 申根區",
     "name": "TAP Premium Lounge Tejo",
     "kind": "自營",
     "access": "葡航商務艙或符合該站資格的 TAP Miles&Go 金卡、Navigator 會員。",
     "guest": "依當站確認",
     "links": [
      354
     ]
    },
    {
     "code": "LIS",
     "area": "T1 · 非申根區",
     "name": "TAP Premium Lounge Atlântico",
     "kind": "自營",
     "access": "葡航商務艙或符合該站資格的 TAP Miles&Go 金卡、Navigator 會員。",
     "guest": "依當站確認",
     "links": [
      354
     ]
    },
    {
     "code": "ACC",
     "area": "T3 國際出發區，靠近 C4 登機門",
     "name": "Adinkra Lounge",
     "kind": "合約",
     "access": "葡航商務艙、Miles&Go Navigator 或金卡及星空聯盟金卡，須符合當日出發航班條件。",
     "guest": "依當日會籍及航班資格。",
     "links": [
      353,
      731
     ],
     "note": "Miles&Go 銀卡限搭乘葡航自營洲際航班。"
    },
    {
     "code": "DSS",
     "area": "國際出發區",
     "name": "Infinity Lounge",
     "kind": "合約",
     "access": "葡航商務艙、Miles&Go Navigator 或金卡及星空聯盟金卡，須符合當日出發航班條件。",
     "guest": "依當日會籍及航班資格。",
     "links": [
      353
     ],
     "note": "Miles&Go 銀卡限搭乘葡航自營洲際航班。"
    },
    {
     "code": "BJL",
     "area": "國際出發區",
     "name": "Excel Lounge",
     "kind": "合約",
     "access": "葡航商務艙、Miles&Go Navigator 或金卡及星空聯盟金卡，須符合當日出發航班條件。",
     "guest": "依當日會籍及航班資格。",
     "links": [
      353
     ],
     "note": "Miles&Go 銀卡限搭乘葡航自營洲際航班。"
    },
    {
     "code": "CMN",
     "area": "國際出發區，依航班邀請指定館別",
     "name": "Aspire Lounge",
     "kind": "合約",
     "access": "葡航商務艙、Miles&Go Navigator 或金卡及星空聯盟金卡，須符合當日出發航班條件。",
     "guest": "依當日會籍及航班資格。",
     "links": [
      353
     ],
     "note": "Miles&Go 銀卡不適用此館。"
    }
   ]
  },
  "SK": {
   "guide": 355,
   "stations": [
    {
     "code": "EWR",
     "area": "B 航廈",
     "name": "SAS Lounge",
     "kind": "自營",
     "access": "持當日北歐航空或天合聯盟自本站出發的登機證。",
     "guest": "依下列資格",
     "rules": [
      [
       "EuroBonus 金卡、鑽石卡",
       "同班機 1 人，或最多 4 位家人（配偶、伴侶、父母、子女）"
      ],
      [
       "商務艙、天合聯盟 Elite Plus",
       "依當站確認"
      ]
     ],
     "links": [
      356
     ]
    },
    {
     "code": "CPH",
     "area": "T3 · 安檢後申根區，往 C 指廊，護照查驗前",
     "name": "SAS Lounge",
     "kind": "自營",
     "access": "持當日從本站出發的北歐航空或天合聯盟航班登機證，依出發區域選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙",
       "憑機票入場"
      ],
      [
       "EuroBonus 金卡、鑽石卡",
       "同班機 1 人，或最多 4 位同班機家人（配偶、伴侶、父母、子女）"
      ],
      [
       "天合聯盟 Elite Plus",
       "依適用航班及聯盟攜伴規定"
      ]
     ],
     "links": [
      356,
      632,
      633
     ],
     "note": "未滿 18 歲須由成人陪同。北歐航空包機不適用。"
    },
    {
     "code": "OSL",
     "area": "國內線 · A2 登機門對面",
     "name": "SAS Domestic Lounge",
     "kind": "自營",
     "access": "持當日從本站出發的北歐航空或天合聯盟航班登機證，依出發區域選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "國內線 Premium",
       "憑機票入場"
      ],
      [
       "EuroBonus 金卡、鑽石卡",
       "同班機 1 人，或最多 4 位同班機家人（配偶、伴侶、父母、子女）"
      ],
      [
       "天合聯盟 Elite Plus",
       "依適用航班及聯盟攜伴規定"
      ]
     ],
     "links": [
      356,
      632,
      634
     ],
     "note": "未滿 18 歲須由成人陪同。北歐航空包機不適用。"
    },
    {
     "code": "OSL",
     "area": "國際線 · 申根區，E2 登機門旁上樓",
     "name": "SAS Lounge",
     "kind": "自營",
     "access": "持當日從本站出發的北歐航空或天合聯盟航班登機證，依出發區域選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙",
       "憑機票入場"
      ],
      [
       "EuroBonus 金卡、鑽石卡",
       "同班機 1 人，或最多 4 位同班機家人（配偶、伴侶、父母、子女）"
      ],
      [
       "天合聯盟 Elite Plus",
       "依適用航班及聯盟攜伴規定"
      ]
     ],
     "links": [
      356,
      632,
      634
     ],
     "note": "未滿 18 歲須由成人陪同。北歐航空包機不適用。"
    },
    {
     "code": "ARN",
     "area": "T5 · 申根區，E1 登機門旁",
     "name": "SAS Lounge",
     "kind": "自營",
     "access": "持當日從本站出發的北歐航空或天合聯盟航班登機證，依出發區域選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙",
       "憑機票入場"
      ],
      [
       "EuroBonus 金卡、鑽石卡",
       "同班機 1 人，或最多 4 位同班機家人（配偶、伴侶、父母、子女）"
      ],
      [
       "天合聯盟 Elite Plus",
       "依適用航班及聯盟攜伴規定"
      ]
     ],
     "links": [
      356,
      632,
      619
     ],
     "note": "未滿 18 歲須由成人陪同。北歐航空包機不適用。"
    },
    {
     "code": "ARN",
     "area": "T5 · F26 登機門附近",
     "name": "SAS Lounge by Mastercard",
     "kind": "自營",
     "access": "持當日從本站出發的北歐航空或天合聯盟航班登機證，依出發區域選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙",
       "憑機票入場"
      ],
      [
       "EuroBonus 金卡、鑽石卡",
       "同班機 1 人，或最多 4 位同班機家人（配偶、伴侶、父母、子女）"
      ],
      [
       "天合聯盟 Elite Plus",
       "依適用航班及聯盟攜伴規定"
      ]
     ],
     "links": [
      356,
      632,
      635
     ],
     "note": "未滿 18 歲須由成人陪同。北歐航空包機不適用。館名中的 Mastercard 為合作品牌，請依登機證及航空公司會籍確認資格。"
    }
   ]
  },
  "LO": {
   "guide": 357,
   "stations": [
    {
     "code": "ORD",
     "area": "T5 · 安檢站附近",
     "name": "LOT Business Lounge Chicago",
     "kind": "自營",
     "access": "波航商務艙或符合資格的星空聯盟金卡持有人。",
     "guest": "依當站確認",
     "note": "其他旅客可線上或於櫃檯付費入場，50 美元起。",
     "links": [
      358
     ]
    },
    {
     "code": "ICN",
     "area": "T1 · 從 42 號登機門對面上 4 樓，通過空橋 · 06:00–23:30",
     "name": "Star Alliance Lounge",
     "kind": "聯盟",
     "access": "搭乘合格星空聯盟成員執飛的國際線頭等艙、商務艙，或持星空聯盟金卡搭乘成員執飛的出發航班；依實際航班及資格入場。",
     "guest": "依艙等或星盟金卡資格",
     "links": [
      962,
      963
     ],
     "rules": [
      [
       "星空聯盟金卡",
       "1 人，須同班機"
      ],
      [
       "國際線頭等艙",
       "1 人，須搭乘合格星盟航班"
      ],
      [
       "國際線商務艙",
       "限本人"
      ]
     ],
     "note": "2026/12/17 星盟公告已開幕，接替原韓亞商務艙西館；依當班指示及現場營運安排入場。"
    }
   ]
  },
  "AZ": {
   "guide": 359,
   "stations": [
    {
     "code": "FCO",
     "area": "A 登機區 · 義大利國內線與申根航班",
     "name": "Hangar Lounge",
     "kind": "自營",
     "access": "搭乘 ITA 自營航班。短程商務艙 Classic 票價另依會員資格入場。",
     "guest": "依下列資格",
     "rules": [
      [
       "合格商務艙、Frequent Traveller",
       "僅本人"
      ],
      [
       "星空聯盟金卡",
       "同班機 1 人"
      ]
     ],
     "links": [
      360,
      361,
      362
     ]
    },
    {
     "code": "FCO",
     "area": "E 登機區 · 非申根及洲際航班",
     "name": "Piazza di Spagna",
     "kind": "自營",
     "access": "搭乘 ITA 自營航班。短程商務艙 Classic 票價另依會員資格入場。",
     "guest": "依下列資格",
     "rules": [
      [
       "合格商務艙、Frequent Traveller",
       "僅本人"
      ],
      [
       "星空聯盟金卡",
       "同班機 1 人"
      ]
     ],
     "links": [
      363,
      361,
      362
     ]
    },
    {
     "code": "IAD",
     "area": "B 指廊 · B43 旁，B42 對面",
     "name": "Turkish Airlines Lounge",
     "kind": "夥伴",
     "access": "商務艙旅客及 HON Circle、Senator 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      364,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C17 附近",
     "name": "United Club",
     "kind": "夥伴",
     "access": "商務艙旅客及 HON Circle、Senator 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      364,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "B 指廊 · AeroTrain 車站對面，由登機層搭電梯前往",
     "name": "British Airways Lounge",
     "kind": "夥伴",
     "access": "HON Circle 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      364,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C18 附近",
     "name": "United Polaris Lounge",
     "kind": "夥伴",
     "access": "持合格的當日長程國際線機票，限該航段出發站使用。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "rules": [
      [
       "合格商務艙",
       "限本人"
      ]
     ],
     "links": [
      364,
      324,
      325,
      326,
      643
     ]
    },
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "羽田機場列為合作航空公司。須持該航空公司核發的 TIAT 貴賓室使用券入場。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    }
   ]
  },
  "A3": {
   "guide": 365,
   "stations": [
    {
     "code": "ATH",
     "area": "B 區 · 申根區",
     "name": "Goldair Handling Lounge",
     "kind": "合約",
     "access": "Miles+Bonus 金卡攜同班機賓客出發時，兩人依安排至本館。",
     "guest": "同班機 1 人",
     "links": [
      366
     ]
    },
    {
     "code": "ATH",
     "area": "非申根區",
     "name": "AEGEAN Business Lounge",
     "kind": "自營",
     "access": "Miles+Bonus 金卡搭愛琴海、奧林匹克航空或星盟航班。",
     "guest": "同班機 1 人",
     "links": [
      367,
      368
     ]
    },
    {
     "code": "LCA",
     "area": "",
     "name": "AEGEAN Business Lounge",
     "kind": "自營",
     "access": "Miles+Bonus 金卡搭愛琴海、奧林匹克航空或星盟航班。",
     "guest": "同班機 1 人",
     "links": [
      367,
      368
     ]
    },
    {
     "code": "SKG",
     "area": "",
     "name": "AEGEAN Business Lounge",
     "kind": "自營",
     "access": "Miles+Bonus 金卡搭愛琴海、奧林匹克航空或星盟航班。",
     "guest": "同班機 1 人",
     "links": [
      367,
      368
     ]
    }
   ]
  },
  "SN": {
   "guide": 369,
   "stations": [
    {
     "code": "IAD",
     "area": "B 指廊 · B43 旁，B42 對面",
     "name": "Turkish Airlines Lounge",
     "kind": "夥伴",
     "access": "商務艙旅客及 HON Circle、Senator 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      370,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C18 附近",
     "name": "United Polaris Lounge",
     "kind": "夥伴",
     "access": "持合格的當日長程國際線機票，限該航段出發站使用。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "rules": [
      [
       "商務艙 Basic 或 Flex",
       "限本人"
      ]
     ],
     "links": [
      370,
      324,
      325,
      326,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "C 指廊 · C17 附近",
     "name": "United Club",
     "kind": "夥伴",
     "access": "商務艙旅客及 HON Circle、Senator 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      370,
      643
     ]
    },
    {
     "code": "IAD",
     "area": "B 指廊 · AeroTrain 車站對面，由登機層搭電梯前往",
     "name": "British Airways Lounge",
     "kind": "夥伴",
     "access": "HON Circle 會員。",
     "guest": "依當站確認",
     "note": "漢莎貴賓室整修期間適用，請以當日安排為準。",
     "links": [
      370,
      643
     ]
    },
    {
     "code": "FIH",
     "area": "布魯塞爾航空登機門對面 · 飛往布魯塞爾的航班起飛前 4 小時開放",
     "name": "The Suite",
     "kind": "自營",
     "access": "當日出發，依艙等或會員資格入場。",
     "guest": "依當日航班資格",
     "note": "Economy Flex 和豪華經濟艙票本身不含入場。",
     "links": [
      371
     ],
     "rules": [
      [
       "布魯塞爾航空自營商務艙",
       "憑艙等限本人"
      ],
      [
       "星空聯盟金卡搭乘合格星盟航班",
       "可帶 1 名同班機同行者，另可帶同班機未滿 2 歲嬰兒"
      ]
     ]
    }
   ]
  },
  "OU": {
   "guide": 372,
   "stations": [
    {
     "code": "ZAG",
     "area": "申根出發區 2 樓 · 23 號門對面",
     "name": "Primeclass Business Lounge",
     "kind": "合約",
     "access": "搭乘克羅埃西亞航空的合格商務艙或星空聯盟金卡旅客。",
     "guest": "星盟金卡 1 人",
     "note": "非申根航班請於護照查驗前入場。",
     "links": [
      373,
      374
     ]
    }
   ]
  },
  "RO": {
   "guide": 375,
   "stations": [
    {
     "code": "OTP",
     "area": "",
     "name": "Business Lounge",
     "kind": "合約",
     "access": "搭乘合格航班的商務艙或天合聯盟 Elite Plus 旅客。",
     "guest": "Elite Plus 可攜同班機 1 人",
     "links": [
      376
     ]
    }
   ]
  },
  "UX": {
   "guide": 377,
   "stations": [
    {
     "code": "MAD",
     "area": "T1 · 登機區 2 樓",
     "name": "Sala VIP Cibeles",
     "kind": "合約",
     "access": "持 T1 非申根航班登機證，限歐洲航空指定此館的合格商務艙或會員。",
     "guest": "SUMA 金卡、白金卡或 Elite Plus 可攜同班機 1 人",
     "note": "會員及同行者須搭乘同一班歐洲航空自營航班。",
     "links": [
      378,
      379
     ]
    }
   ]
  },
  "EN": {
   "guide": 380,
   "stations": [
    {
     "code": "MUC",
     "area": "",
     "name": "Lufthansa Business Lounge",
     "kind": "夥伴",
     "access": "須持符合以下資格的多洛米蒂航空機票或會籍。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙票號 101 開頭",
       "僅本人"
      ],
      [
       "聯航、加航或全日空核發的星盟金卡",
       "同班機 1 人"
      ],
      [
       "Miles & More Frequent Traveller",
       "依當站確認"
      ]
     ],
     "links": [
      380
     ]
    },
    {
     "code": "MUC",
     "area": "",
     "name": "Lufthansa Senator Lounge",
     "kind": "夥伴",
     "access": "持 Miles & More Senator 會籍搭乘合格航班。",
     "guest": "同班機 1 人，另可攜未滿 18 歲子女",
     "links": [
      380
     ]
    },
    {
     "code": "FRA",
     "area": "",
     "name": "Lufthansa Business Lounge",
     "kind": "夥伴",
     "access": "須持符合以下資格的多洛米蒂航空機票或會籍。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙票號 101 開頭",
       "僅本人"
      ],
      [
       "聯航、加航或全日空核發的星盟金卡",
       "同班機 1 人"
      ],
      [
       "Miles & More Frequent Traveller",
       "依當站確認"
      ]
     ],
     "links": [
      380
     ]
    },
    {
     "code": "FRA",
     "area": "",
     "name": "Lufthansa Senator Lounge",
     "kind": "夥伴",
     "access": "持 Miles & More Senator 會籍搭乘合格航班。",
     "guest": "同班機 1 人，另可攜未滿 18 歲子女",
     "links": [
      380
     ]
    },
    {
     "code": "FRA",
     "area": "",
     "name": "Lufthansa First Class Lounge",
     "kind": "夥伴",
     "access": "持 HON Circle 會籍搭乘合格航班。",
     "guest": "同班機 1 人，另可攜配偶或伴侶及未滿 18 歲子女",
     "links": [
      380
     ]
    }
   ]
  },
  "WA": {
   "guide": 312,
   "stations": [
    {
     "code": "AMS",
     "area": "申根區 · D 指廊對面 2 樓，循 Lounge 25 指標",
     "name": "KLM Crown Lounge 25",
     "kind": "夥伴",
     "access": "當日搭乘荷航營運的航班或天合聯盟國際線，出發或轉機時依登機區選館。",
     "guest": "依下列資格",
     "rules": [
      [
       "商務艙 Standard、Flex",
       "憑機票限本人"
      ],
      [
       "Flying Blue Ultimate",
       "最多 8 位同班機旅客"
      ],
      [
       "Flying Blue 金卡、白金卡",
       "1 位同班機旅客"
      ],
      [
       "天合聯盟 Elite Plus",
       "1 位同班機旅客，當日轉機須留意起飛前 3 小時的入場限制。"
      ]
     ],
     "links": [
      315,
      628
     ]
    }
   ]
  },
  "FR": {
   "guide": 381,
   "stations": []
  },
  "U2": {
   "guide": 384,
   "stations": [
    {
     "code": "MXP",
     "area": "T2",
     "name": "Alda Merini Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，登機前最多 2 小時。",
     "guest": "依當站確認",
     "links": [
      385
     ]
    },
    {
     "code": "LIN",
     "area": "",
     "name": "Leonardo Exclusive Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，登機前最多 2 小時。",
     "guest": "依當站確認",
     "links": [
      385
     ]
    },
    {
     "code": "TLS",
     "area": "",
     "name": "La Croix du Sud Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，登機前最多 2 小時。",
     "guest": "依當站確認",
     "note": "限飛往巴黎奧利或里昂。",
     "links": [
      385
     ]
    },
    {
     "code": "NCE",
     "area": "",
     "name": "Infinity Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，登機前最多 2 小時。",
     "guest": "依當站確認",
     "note": "限飛往巴黎奧利。",
     "links": [
      385
     ]
    },
    {
     "code": "LGW",
     "area": "北航廈",
     "name": "My Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，起飛前最多 3 小時。",
     "guest": "依當站確認",
     "links": [
      385
     ]
    },
    {
     "code": "LTN",
     "area": "",
     "name": "My Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，起飛前最多 3 小時。",
     "guest": "依當站確認",
     "links": [
      385
     ]
    },
    {
     "code": "MAN",
     "area": "T2",
     "name": "Escape Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，起飛前最多 3 小時。",
     "guest": "依當站確認",
     "links": [
      385
     ]
    },
    {
     "code": "BRS",
     "area": "",
     "name": "Escape Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，起飛前最多 3 小時。",
     "guest": "依當站確認",
     "links": [
      385
     ]
    },
    {
     "code": "EDI",
     "area": "",
     "name": "Escape Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，起飛前最多 3 小時。",
     "guest": "依當站確認",
     "links": [
      385
     ]
    },
    {
     "code": "BHX",
     "area": "",
     "name": "No1 Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，起飛前最多 3 小時。",
     "guest": "依當站確認",
     "links": [
      385
     ]
    },
    {
     "code": "STN",
     "area": "",
     "name": "Escape Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，起飛前最多 3 小時。",
     "guest": "依當站確認",
     "links": [
      385
     ]
    },
    {
     "code": "JER",
     "area": "",
     "name": "No1 Lounge",
     "kind": "合約",
     "access": "持 Inclusive Plus 登機證，起飛前最多 3 小時。",
     "guest": "依當站確認",
     "links": [
      385
     ]
    }
   ]
  },
  "NX": {
   "guide": 409,
   "stations": [
    {
     "code": "MFM",
     "area": "離境管制區 2 樓",
     "name": "澳門航空貴賓室",
     "kind": "自營",
     "access": "商務艙可用澳門航空自營館，會員及其他票種請核對當班邀請。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      409
     ]
    }
   ]
  },
  "HX": {
   "guide": 410,
   "stations": [
    {
     "code": "HKG",
     "area": "T1 中場客運廊 · 7 樓，201 至 230 號登機門附近",
     "name": "遨堂 Club Autus",
     "kind": "自營",
     "access": "港航商務艙（不含非自願升等）、金鵬俱樂部白金、金、銀卡旅客可用。須持當日登機證。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      410,
      12
     ]
    }
   ]
  },
  "GK": {
   "guide": 411,
   "stations": [
    {
     "code": "NGO",
     "area": "國內線出境 3 樓 · 通過出發閘口後左側",
     "name": "國內線共用貴賓室 Common Lounge",
     "kind": "夥伴",
     "access": "須以同一張機票銜接日航國際線與捷星日本執飛的 JL 共掛國內線。一般 GK 自售票不適用。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      411,
      450,
      451
     ],
     "rules": [
      [
       "日航國際線頭等或商務艙",
       "符合當日轉機條件可用。攜伴須另核對資格。"
      ],
      [
       "日航國際線豪經艙或經濟艙 Flex Y",
       "僅憑該票限國際線出發館，無法使用本國內線館。"
      ]
     ]
    },
    {
     "code": "KIX",
     "area": "國內線安檢後上 3 樓",
     "name": "國內線共用貴賓室 Common Lounge",
     "kind": "夥伴",
     "access": "須以同一張機票銜接日航國際線與捷星日本執飛的 JL 共掛國內線。一般 GK 自售票不適用。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      411,
      450,
      452
     ],
     "rules": [
      [
       "日航國際線頭等或商務艙",
       "符合當日轉機條件可用。攜伴須另核對資格。"
      ],
      [
       "日航國際線豪經艙或經濟艙 Flex Y",
       "僅憑該票限國際線出發館，無法使用本國內線館。"
      ]
     ]
    },
    {
     "code": "CTS",
     "area": "國內線 3 樓 · 接待櫃檯左側",
     "name": "Sakura Lounge 櫻花貴賓室",
     "kind": "夥伴",
     "access": "須以同一張機票銜接日航國際線與捷星日本執飛的 JL 共掛國內線。一般 GK 自售票不適用。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      411,
      450,
      453
     ],
     "rules": [
      [
       "日航國際線頭等或商務艙",
       "符合當日轉機條件可用。攜伴須另核對資格。"
      ],
      [
       "日航國際線豪經艙或經濟艙 Flex Y",
       "僅憑該票限國際線出發館，無法使用本國內線館。"
      ]
     ]
    },
    {
     "code": "FUK",
     "area": "日本國內線出境區",
     "name": "Sakura Lounge 櫻花貴賓室",
     "kind": "夥伴",
     "access": "須以同一張機票銜接日航國際線與捷星日本執飛的 JL 共掛國內線。一般 GK 自售票不適用。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      411,
      450,
      454
     ],
     "rules": [
      [
       "日航國際線頭等或商務艙",
       "符合當日轉機條件可用。攜伴須另核對資格。"
      ],
      [
       "日航國際線豪經艙或經濟艙 Flex Y",
       "僅憑該票限國際線出發館，無法使用本國內線館。"
      ]
     ]
    },
    {
     "code": "MYJ",
     "area": "日本國內線出境區",
     "name": "Sakura Lounge 櫻花貴賓室",
     "kind": "夥伴",
     "access": "須以同一張機票銜接日航國際線與捷星日本執飛的 JL 共掛國內線。一般 GK 自售票不適用。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      411,
      450,
      455
     ],
     "rules": [
      [
       "日航國際線頭等或商務艙",
       "符合當日轉機條件可用。攜伴須另核對資格。"
      ],
      [
       "日航國際線豪經艙或經濟艙 Flex Y",
       "僅憑該票限國際線出發館，無法使用本國內線館。"
      ]
     ]
    },
    {
     "code": "KOJ",
     "area": "日本國內線出境區",
     "name": "Sakura Lounge 櫻花貴賓室",
     "kind": "夥伴",
     "access": "須以同一張機票銜接日航國際線與捷星日本執飛的 JL 共掛國內線。一般 GK 自售票不適用。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      411,
      450,
      456
     ],
     "rules": [
      [
       "日航國際線頭等或商務艙",
       "符合當日轉機條件可用。攜伴須另核對資格。"
      ],
      [
       "日航國際線豪經艙或經濟艙 Flex Y",
       "僅憑該票限國際線出發館，無法使用本國內線館。"
      ]
     ]
    },
    {
     "code": "OKA",
     "area": "日本國內線出境區",
     "name": "Sakura Lounge 櫻花貴賓室",
     "kind": "夥伴",
     "access": "須以同一張機票銜接日航國際線與捷星日本執飛的 JL 共掛國內線。一般 GK 自售票不適用。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      411,
      450,
      457
     ],
     "rules": [
      [
       "日航國際線頭等或商務艙",
       "符合當日轉機條件可用。攜伴須另核對資格。"
      ],
      [
       "日航國際線豪經艙或經濟艙 Flex Y",
       "僅憑該票限國際線出發館，無法使用本國內線館。"
      ]
     ]
    }
   ]
  },
  "7G": {
   "guide": 412,
   "stations": [
    {
     "code": "HND",
     "area": "國內線第一航廈",
     "name": "AIRPORT LOUNGE／POWER LOUNGE",
     "kind": "合約",
     "access": "VEGA 會員搭星悅航空國內線出發，可使用羽田第一航廈指定館。第二航廈僅限符合轉機條件的旅客，不含 POWER LOUNGE PREMIUM。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      412
     ]
    }
   ]
  },
  "NU": {
   "guide": 413,
   "stations": [
    {
     "code": "TPE",
     "area": "第二航廈 · 國際線出境管制區 4 樓",
     "name": "中華航空貴賓室（梅苑）",
     "kind": "夥伴",
     "access": "桃園與那霸間的豪華經濟艙可使用出發地指定館。當日在機場升等不適用，經濟艙須另具會員等資格。",
     "guest": "同行者須另向航空公司查詢免費攜伴資格。",
     "links": [
      413,
      460,
      461
     ]
    },
    {
     "code": "OKA",
     "area": "國際線",
     "name": "Lounge 琉輪",
     "kind": "合約",
     "access": "桃園與那霸間的豪華經濟艙可使用出發地指定館。當日在機場升等不適用，經濟艙須另具會員等資格。",
     "guest": "同行者須另向航空公司查詢免費攜伴資格。",
     "links": [
      413
     ]
    }
   ]
  },
  "BX": {
   "guide": 414,
   "stations": [
    {
     "code": "PUS",
     "area": "金海機場國際線出境 3 樓",
     "name": "Air Busan Lounge",
     "kind": "自營",
     "access": "釜山出發國際線 Premium 或 Smart Up 套餐含入場，其他旅客可查詢付費加購。當日須出示登機證。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      414,
      415
     ]
    }
   ]
  },
  "D7": {
   "guide": 416,
   "stations": [
    {
     "code": "KUL",
     "area": "",
     "name": "Travel Club Lounge",
     "kind": "合約",
     "access": "2026 年 12 月 1 日起，D7 Premium Flatbed 票可在吉隆坡或墨爾本出發當日使用指定館 3 小時。ZoneUp 升等不適用。",
     "guest": "每張合格登機證限本人入場 1 次。",
     "links": [
      416
     ]
    },
    {
     "code": "MEL",
     "area": "T2 出境後，從 8 號登機門對面搭電梯到 1 樓",
     "name": "Aspire Lounge · The House by Aspire",
     "kind": "合約",
     "access": "2026 年 12 月 1 日起，D7 Premium Flatbed 票可在吉隆坡或墨爾本出發當日使用指定館 3 小時。ZoneUp 升等不適用。",
     "guest": "每張合格登機證限本人入場 1 次。",
     "links": [
      416,
      820,
      592,
      821
     ]
    }
   ]
  },
  "BI": {
   "guide": 938,
   "stations": [
    {
     "code": "BWN",
     "area": "汶萊國際機場 · 出發區",
     "name": "Sky Lounge",
     "kind": "自營",
     "access": "Royal Skies 銀卡的免費入場限本館。商務艙及金卡旅客另可進入商務艙專區。",
     "guest": "金卡可帶 1 位同行者。",
     "links": [
      418,
      939,
      938
     ],
     "rules": [
      [
       "Royal Skies 金卡",
       "可帶 1 位同行者"
      ],
      [
       "現場付費",
       "成人 BND 55，2–11 歲 BND 45"
      ],
      [
       "預付",
       "成人 BND 45，2–11 歲 BND 36"
      ]
     ],
     "note": "付費入場含 3 小時，續時每小時 BND 12。嬰兒免費，已購權益不可轉讓或退款。"
    },
    {
     "code": "TPE",
     "area": "第一航廈 · 出境區 4 樓",
     "name": "China Airlines Lounge 華航貴賓室",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "SIN",
     "area": "T2 · 3 樓南側轉機區，近轉機櫃檯 F",
     "name": "Ambassador Transit Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "BKK",
     "area": "國際線 D 指廊 · 近 D5、D6 登機門",
     "name": "Miracle Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "PKX",
     "area": "國際線 E 指廊 · 近 E94 登機門",
     "name": "BCS International Premier Lounge P24",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "HGH",
     "area": "T4 · 出發大廳 5 樓",
     "name": "V25 Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "SGN",
     "area": "國際出境區 2 樓 · 近 17 號登機門",
     "name": "Jasmine Business Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "CGK",
     "area": "T3 · 國際線主樓候機區 1 樓",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "BKI",
     "area": "國際出境 3 樓 · 近 B6 登機門",
     "name": "Travel Club Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "KUL",
     "area": "T1 · 衛星航廈夾層",
     "name": "Global Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "NNG",
     "area": "T2 · 國際線出境區",
     "name": "International First Class Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "SUB",
     "area": "T2 · 出發區 2 樓",
     "name": "Prayana Executive Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "NRT",
     "area": "第 1 衛星樓 · 出境後 4 樓",
     "name": "Narita Premier Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "MAA",
     "area": "T2 · 3 樓，出境查驗及安檢後",
     "name": "Travel Club Lounge BCL",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "DXB",
     "area": "T1 · D 指廊出發區",
     "name": "Marhaba Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "JED",
     "area": "T1 · 出境區",
     "name": "Wellcome Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "MEL",
     "area": "國際航廈 · 3 樓出發區",
     "name": "Marhaba Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "LHR",
     "area": "T4 · 近 10A 登機門",
     "name": "Plaza Premium Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "HKG",
     "area": "國際出境層 · 近 1 號登機門",
     "name": "Plaza Premium Lounge（1 號門）",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "HKG",
     "area": "國際出境層 · 近 35 號登機門",
     "name": "Plaza Premium Lounge（35 號門）",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "HKG",
     "area": "國際出境層 · 近 60 號登機門",
     "name": "Plaza Premium Lounge（60 號門）",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939
     ]
    },
    {
     "code": "MNL",
     "area": "T3 · 馬尼拉國際線，依報到時指定入口前往",
     "name": "PAGSS Lounge",
     "kind": "合約",
     "access": "搭汶萊皇家航空出發，商務艙或 Royal Skies 金卡可使用當站指定館。銀卡免費禮遇僅限汶萊機場。",
     "guest": "Royal Skies 金卡可帶 1 位同行者。僅憑商務艙機票的攜伴資格依邀請確認。",
     "links": [
      938,
      939,
      940
     ],
     "note": "2027 年 1 月 1 日起改用 T3 安檢後 4 樓的 First Meridian Lounge。",
     "change": {
      "fromDate": "2027-01-01",
      "name": "First Meridian Lounge",
      "area": "T3 · 國際線安檢後 4 樓",
      "note": ""
     }
    }
   ],
   "reviewed": "2026-12-21"
  },
  "9G": {
   "guide": 419,
   "stations": [
    {
     "code": "TPE",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "Plaza Premium Lounge 環亞機場貴賓室",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    },
    {
     "code": "PQC",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "Sun Executive Lounge",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    },
    {
     "code": "HAN",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "SH Premium Lounge HAN 2",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    },
    {
     "code": "SGN",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "Jasmine、Hala 或 Apricot",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    },
    {
     "code": "ICN",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "oneworld Lounge",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    },
    {
     "code": "HKG",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "Plaza Premium Lounge",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    },
    {
     "code": "SIN",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "SATS Lounge",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    },
    {
     "code": "BKK",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "Coral Finest Business Class Lounge",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    },
    {
     "code": "TFU",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "International First Class and Business Class Lounge",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    },
    {
     "code": "KUL",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "Travel Club Lounge",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    },
    {
     "code": "PVG",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "China Eastern Airlines Lounge",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    },
    {
     "code": "AMD",
     "area": "國際線出發，購買前請確認當日開放館別",
     "name": "Adani Silver Lounge",
     "kind": "付費",
     "access": "國際線可加購指定貴賓室，航司訂位頁依出發站報價。台灣出發的經濟艙票價表亦列為付費服務。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      419,
      420
     ]
    }
   ]
  },
  "9C": {
   "guide": 421,
   "stations": [
    {
     "code": "PVG",
     "area": "依購買憑證所列館別",
     "name": "春秋航空付費貴賓室服務",
     "kind": "付費",
     "access": "可加購指定機場貴賓室。上海浦東、石家莊、重慶等列在服務範圍，請核對出發航廈及實際銷售館別。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      421,
      422
     ]
    }
   ]
  },
  "KC": {
   "guide": 423,
   "stations": [
    {
     "code": "ALA",
     "area": "新航廈",
     "name": "The Shanyraq",
     "kind": "自營",
     "access": "商務艙、Nomad Club 鑽石及金卡可使用指定 Shanyraq 貴賓室。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      423,
      424
     ]
    }
   ]
  },
  "DD": {
   "guide": 425,
   "stations": [
    {
     "code": "DMK",
     "area": "廊曼機場",
     "name": "Nok Air Lounge",
     "kind": "自營",
     "access": "Nok Max 登機證持有人及符合資格的 Nok Fan Club 會員可用。Nok Smile 會員每年 1 次，請核對會員紀錄。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      425
     ]
    }
   ]
  },
  "EI": {
   "guide": 426,
   "stations": [
    {
     "code": "DUB",
     "area": "都柏林",
     "name": "Aer Lingus Lounge",
     "kind": "自營",
     "access": "AerClub 銀卡、白金卡及 Concierge 會員須出示有效電子會員卡並符合航班及館別條件。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      426,
      427
     ]
    },
    {
     "code": "LHR",
     "area": "倫敦希斯洛",
     "name": "Aer Lingus Lounge",
     "kind": "自營",
     "access": "AerClub 銀卡、白金卡及 Concierge 會員須出示有效電子會員卡並符合航班及館別條件。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      426,
      427
     ]
    }
   ]
  },
  "FI": {
   "guide": 428,
   "stations": [
    {
     "code": "KEF",
     "area": "凱夫拉維克",
     "name": "Icelandair Saga Lounge",
     "kind": "自營",
     "access": "Saga Premium 旅客在 KEF 仍有入場資格。2025 年 4 月起部分外站禮遇調整，不可將此規則套用全部外站。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      428,
      429
     ]
    }
   ]
  },
  "DE": {
   "guide": 430,
   "stations": [
    {
     "code": "FRA",
     "area": "第一航廈",
     "name": "Lufthansa Lounge",
     "kind": "夥伴",
     "access": "商務艙可在指定機場使用合作館。法蘭克福列有漢莎航空館及 Luxx Lounge，請核對航班當日開放區域。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      430,
      431
     ]
    },
    {
     "code": "FRA",
     "area": "B、C 區之間的樓廊",
     "name": "Luxx Lounge",
     "kind": "合約",
     "access": "商務艙可在指定機場使用合作館。法蘭克福列有漢莎航空館及 Luxx Lounge，請核對航班當日開放區域。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      430,
      431
     ]
    }
   ]
  },
  "GF": {
   "guide": 432,
   "stations": [
    {
     "code": "BAH",
     "area": "巴林國際機場 · Falcon Gold Lounge 整修期間改用 The Pearl Lounge",
     "name": "The Pearl Lounge（整修期間替代館）",
     "kind": "合約",
     "access": "限海灣航空實際執飛的合格航班。由其他航空公司執飛的共掛航班不含此項免費入場。",
     "guest": "依下列資格",
     "links": [
      432,
      433
     ],
     "rules": [
      [
       "Falcon Gold 商務艙",
       "依入場邀請"
      ],
      [
       "Falconflyer 銀卡",
       "憑本人會籍入場"
      ],
      [
       "Falconflyer 金卡",
       "可免費帶 1 人"
      ],
      [
       "Falconflyer 黑卡",
       "可免費帶 2 人"
      ]
     ],
     "note": "一般在起飛前 3–4 小時開放入場，請依當班通知。巴林機場公告自 2026 年 10 月 7 日起整修，原有資格不變，請於報到時確認當日使用館別。"
    },
    {
     "code": "DXB",
     "area": "T1 · 免稅店上層",
     "name": "Falcon Gold Lounge",
     "kind": "自營",
     "access": "限海灣航空實際執飛的合格航班。由其他航空公司執飛的共掛航班不含此項免費入場。",
     "guest": "依下列資格",
     "links": [
      432,
      433
     ],
     "rules": [
      [
       "Falcon Gold 商務艙",
       "依入場邀請"
      ],
      [
       "Falconflyer 銀卡",
       "憑本人會籍入場"
      ],
      [
       "Falconflyer 金卡",
       "可免費帶 1 人"
      ],
      [
       "Falconflyer 黑卡",
       "可免費帶 2 人"
      ]
     ],
     "note": "一般在起飛前 3–4 小時開放入場，請依當班通知。"
    },
    {
     "code": "LHR",
     "area": "倫敦希斯洛",
     "name": "Falcon Gold Lounge",
     "kind": "自營",
     "access": "海灣航空列有 Falcon Gold Lounge，請依票種、會籍及當日邀請確認資格。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      432,
      433
     ]
    }
   ]
  },
  "KU": {
   "guide": 434,
   "stations": [
    {
     "code": "KWI",
     "area": "第四航廈",
     "name": "Bayan Lounge",
     "kind": "自營",
     "access": "持頭等或商務艙票的旅客可使用科威特機場 Bayan Lounge。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      434
     ]
    }
   ]
  },
  "FZ": {
   "guide": 435,
   "stations": [
    {
     "code": "DXB",
     "area": "第二航廈",
     "name": "flydubai Business Class Lounge",
     "kind": "自營",
     "access": "搭乘 flydubai 從杜拜第二航廈出發的商務艙、Emirates Skywards 白金與金卡會員可入場。經濟艙金卡旅客仍需回指定登機門。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      435
     ]
    }
   ]
  },
  "B6": {
   "guide": 436,
   "stations": [
    {
     "code": "JFK",
     "area": "第五航廈，526 號登機門對面",
     "name": "BlueHouse",
     "kind": "自營",
     "access": "Mosaic 4、JetBlue Premier 持卡人及符合條件的 Mint／Mint Flex 旅客可入場。Main Base 與 EvenMore Base 不適用。",
     "guest": "Mosaic 4 或 Premier 持卡人可免費帶 1 位，其他身分依方案。",
     "links": [
      436
     ]
    },
    {
     "code": "BOS",
     "area": "C 航廈",
     "name": "BlueHouse",
     "kind": "自營",
     "access": "Mosaic 4、JetBlue Premier 持卡人及符合條件的 Mint／Mint Flex 旅客可入場。Main Base 與 EvenMore Base 不適用。",
     "guest": "Mosaic 4 或 Premier 持卡人可免費帶 1 位，其他身分依方案。",
     "links": [
      436
     ]
    }
   ]
  },
  "WS": {
   "guide": 437,
   "stations": [
    {
     "code": "YYC",
     "area": "國內線 B 指廊 2 樓 · 05:00–22:15",
     "name": "WestJet Elevation Lounge",
     "kind": "自營",
     "access": "A、B、C 區旅客可用。D 區國際線旅客須從 B 或 C 安檢站進入。赴美線無法前往。",
     "guest": "依下列資格",
     "links": [
      437,
      657,
      658,
      659
     ],
     "rules": [
      [
       "WestJet Rewards 白金、金卡",
       "可攜最多 5 名直系親屬，含配偶、同居伴侶或 24 歲以下受扶養子女，皆須持當日西捷登機證"
      ],
      [
       "銀卡、Teal",
       "須持有效貴賓室使用券"
      ],
      [
       "波音 787-9 商務艙",
       "含購買商務艙票的銜接航段"
      ],
      [
       "Delta One",
       "當日國際行程須包含卡加利"
      ]
     ],
     "note": "未滿 18 歲須有成人陪同。"
    }
   ]
  },
  "LA": {
   "guide": 438,
   "stations": [
    {
     "code": "SCL",
     "area": "T2 國際線 · 安檢後穿過免稅店左轉上 4 樓 · 標準時間 05:00–00:00，日光節約時間 05:00–翌日 01:00",
     "name": "LATAM Signature Lounge",
     "kind": "自營",
     "access": "會籍適用 LATAM 航班及透過 LATAM 購買的合格夥伴航班。",
     "guest": "依下列資格",
     "links": [
      439,
      438
     ],
     "rules": [
      [
       "LATAM Premium Business",
       "限本人"
      ],
      [
       "LATAM Pass Black Signature",
       "可帶 1 位同行者及符合規定的直系家人"
      ],
      [
       "LATAM Pass Black",
       "可帶 1 位"
      ]
     ],
     "note": "憑艙等入場須持當日該航段的合格國際線登機證，轉機後搭經濟艙不適用。"
    },
    {
     "code": "SCL",
     "area": "T2 國際線 · 安檢後穿過免稅店左轉上 4 樓 · 24 小時",
     "name": "LATAM Premium Lounge",
     "kind": "自營",
     "access": "會籍適用 LATAM 航班及透過 LATAM 購買的合格夥伴航班。",
     "guest": "依下列資格",
     "links": [
      439,
      438
     ],
     "rules": [
      [
       "LATAM Premium Economy",
       "限本人"
      ],
      [
       "LATAM Pass Platinum",
       "可帶 1 位"
      ]
     ],
     "note": "憑艙等入場須持當日該航段的合格國際線登機證，轉機後搭經濟艙不適用。"
    },
    {
     "code": "LIM",
     "area": "國際線 · 安檢後右轉經免稅區上 4 樓，走廊盡頭右側 · 04:30–00:00",
     "name": "LATAM Signature Lounge",
     "kind": "自營",
     "access": "會籍適用 LATAM 航班及透過 LATAM 購買的合格夥伴航班。",
     "guest": "依下列資格",
     "links": [
      705,
      438
     ],
     "rules": [
      [
       "LATAM Premium Business",
       "限本人"
      ],
      [
       "LATAM Pass Black Signature",
       "可帶 1 位同行者及符合規定的直系家人"
      ],
      [
       "LATAM Pass Black",
       "可帶 1 位"
      ]
     ],
     "note": "憑艙等入場須持當日該航段的合格國際線登機證，轉機後搭經濟艙不適用。"
    },
    {
     "code": "LIM",
     "area": "國際線 · 安檢後右轉經免稅區上 4 樓，走廊盡頭右側 · 24 小時",
     "name": "LATAM Premium Lounge",
     "kind": "自營",
     "access": "會籍適用 LATAM 航班及透過 LATAM 購買的合格夥伴航班。利馬 Platinum 另適用於 LATAM 未營運航線的合格夥伴航班。",
     "guest": "依下列資格",
     "links": [
      705,
      438
     ],
     "rules": [
      [
       "LATAM Premium Economy",
       "限本人"
      ],
      [
       "LATAM Pass Platinum",
       "可帶 1 位"
      ]
     ],
     "note": "憑艙等入場須持當日該航段的合格國際線登機證，轉機後搭經濟艙不適用。"
    },
    {
     "code": "SCL",
     "area": "T2 國際線 · 安檢後穿過免稅店左轉上 4 樓 · 標準時間 05:00–00:00，日光節約時間 05:00–翌日 01:00",
     "name": "LATAM WorldMember Lounge",
     "kind": "自營",
     "access": "限 Santander WorldMember、WorldMember Limited 主卡，搭乘 LATAM 或透過 LATAM 購買的合格夥伴航班。",
     "guest": "可帶 1 位，附卡不適用。",
     "links": [
      439
     ]
    },
    {
     "code": "BOG",
     "area": "國際線 A1 對面 3 樓 · 24 小時",
     "name": "LATAM Lounge",
     "kind": "自營",
     "access": "會籍適用 LATAM 航班及透過 LATAM 購買的合格夥伴航班。",
     "guest": "依下列資格",
     "links": [
      706,
      438
     ],
     "rules": [
      [
       "LATAM Premium Business、Premium Economy",
       "限本人"
      ],
      [
       "LATAM Pass Black Signature",
       "可帶 1 位同行者及符合規定的直系家人"
      ],
      [
       "LATAM Pass Black、Platinum",
       "可帶 1 位"
      ]
     ],
     "note": "憑艙等入場須持當日該航段的合格國際線登機證，轉機後搭經濟艙不適用。"
    },
    {
     "code": "GRU",
     "area": "T3 國際線 · 出境查驗後搭免稅店對面電扶梯上夾層 · 24 小時",
     "name": "LATAM Lounge",
     "kind": "自營",
     "access": "依 LATAM 當日國際線艙等或會籍使用。",
     "guest": "依下列資格",
     "links": [
      707,
      438
     ],
     "rules": [
      [
       "LATAM Premium Business、Premium Economy",
       "限本人"
      ],
      [
       "LATAM Pass Black Signature",
       "搭 LATAM 自營航班可帶 1 位同行者及符合規定的直系家人"
      ],
      [
       "LATAM Pass Black、Platinum",
       "可帶 1 位"
      ],
      [
       "Black Signature、Black、Platinum 搭指定夥伴航班",
       "搭達美、卡達、伊比利或透過 LATAM 購買的適用夥伴航班，限 1 位同班機旅客"
      ]
     ],
     "note": "憑艙等入場須持當日該航段的合格國際線登機證，轉機後搭經濟艙不適用。"
    },
    {
     "code": "EZE",
     "area": "B 航廈國際線 · 9 號門對面 2 樓 · 配合 LATAM 及達美國際航班",
     "name": "LATAM Lounge",
     "kind": "自營",
     "access": "會籍適用 LATAM 航班及透過 LATAM 購買的合格夥伴航班。",
     "guest": "依下列資格",
     "links": [
      708,
      438
     ],
     "rules": [
      [
       "LATAM Premium Business、Premium Economy",
       "限本人"
      ],
      [
       "LATAM Pass Black Signature",
       "可帶 1 位同行者及符合規定的直系家人"
      ],
      [
       "LATAM Pass Black、Platinum",
       "可帶 1 位"
      ]
     ],
     "note": "憑艙等入場須持當日該航段的合格國際線登機證，轉機後搭經濟艙不適用。"
    }
   ]
  },
  "G3": {
   "guide": 440,
   "stations": [
    {
     "code": "GRU",
     "area": "T2 出發層東側 · 05:00–翌日 01:00",
     "name": "Lounge GOL Smiles · 國際線",
     "kind": "自營",
     "access": "須持本站國際線出發登機證，抵達旅客不能入場。",
     "guest": "依下列資格",
     "links": [
      440
     ],
     "rules": [
      [
       "Premium Economy、GOL Premium、Business INSIGNIA",
       "合格票價可免費入場"
      ],
      [
       "Smiles Diamante",
       "可免費攜伴 1 位"
      ],
      [
       "Smiles Magno",
       "可帶配偶、子女及另 1 位同行者，子女須出示有效證件"
      ]
     ]
    },
    {
     "code": "GRU",
     "area": "T2 出發層西側 · 06:00–00:00",
     "name": "Lounge GOL Smiles · 國內線",
     "kind": "自營",
     "access": "須持本站國內線出發登機證，抵達旅客不能入場。",
     "guest": "依下列資格",
     "links": [
      440
     ],
     "rules": [
      [
       "Premium Economy、GOL Premium、Business INSIGNIA",
       "合格票價可免費入場"
      ],
      [
       "Smiles Diamante",
       "可免費攜伴 1 位"
      ],
      [
       "Smiles Magno",
       "可帶配偶、子女及另 1 位同行者，子女須出示有效證件"
      ]
     ]
    },
    {
     "code": "GIG",
     "area": "T2 南指廊 3 樓 · 05:00–23:00",
     "name": "Lounge GOL Smiles · 國際線",
     "kind": "自營",
     "access": "須持本站國際線出發登機證，抵達旅客不能入場。",
     "guest": "依下列資格",
     "links": [
      440
     ],
     "rules": [
      [
       "Premium Economy、GOL Premium、Business INSIGNIA",
       "合格票價可免費入場"
      ],
      [
       "Smiles Diamante",
       "可免費攜伴 1 位"
      ],
      [
       "Smiles Magno",
       "可帶配偶、子女及另 1 位同行者，子女須出示有效證件"
      ]
     ]
    },
    {
     "code": "GIG",
     "area": "T2 · B36、B37 對面 · 06:00–22:00，週三、五至 23:00",
     "name": "Lounge GOL Smiles · 國內線",
     "kind": "自營",
     "access": "須持本站國內線出發登機證，抵達旅客不能入場。",
     "guest": "依下列資格",
     "links": [
      440
     ],
     "rules": [
      [
       "Premium Economy、GOL Premium、Business INSIGNIA",
       "合格票價可免費入場"
      ],
      [
       "Smiles Diamante",
       "可免費攜伴 1 位"
      ],
      [
       "Smiles Magno",
       "可帶配偶、子女及另 1 位同行者，子女須出示有效證件"
      ]
     ]
    }
   ]
  },
  "AD": {
   "guide": 441,
   "stations": [
    {
     "code": "VCP",
     "area": "坎皮納斯維拉科波斯 · 國際線出境區",
     "name": "Azul Lounge",
     "kind": "自營",
     "access": "Azul Fidelidade 依會員權益提供免費入場。請先在 Azul App 確認適用資格，另可依現場名額購買單次券。",
     "guest": "攜伴及收費依當日適用方案。",
     "links": [
      441,
      704
     ]
    }
   ]
  },
  "VA": {
   "guide": 796,
   "stations": [
    {
     "code": "SYD",
     "area": "國內線航廈，安檢後右側，或從美食街搭電扶梯",
     "name": "Virgin Australia Lounge · 國內線",
     "kind": "自營",
     "access": "限當日維珍澳洲合格航班。每日首班機起飛前 60 分鐘至末班機開始登機。",
     "guest": "依下列資格",
     "links": [
      796,
      797,
      443
     ],
     "rules": [
      [
       "商務艙",
       "限本人"
      ],
      [
       "Velocity Gold",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Platinum、Platinum Plus",
       "3 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "貴賓室會員或終身會員",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Silver",
       "使用單次券，每人 1 張。同行者須搭乘當日維珍澳洲航班。"
      ]
     ],
     "note": "有空位時，商務艙、Velocity Gold 以上或貴賓室會員也可於抵達後使用至落地後 60 分鐘。金卡以上受邀賓客可以不搭機，但須與會員同進同出。未滿 2 歲免費。"
    },
    {
     "code": "MEL",
     "area": "國內線 T3，安檢後右轉",
     "name": "Virgin Australia Lounge · 國內線",
     "kind": "自營",
     "access": "限當日維珍澳洲合格航班。每日首班機起飛前 60 分鐘至末班機開始登機。",
     "guest": "依下列資格",
     "links": [
      796,
      798,
      443
     ],
     "rules": [
      [
       "商務艙",
       "限本人"
      ],
      [
       "Velocity Gold",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Platinum、Platinum Plus",
       "3 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "貴賓室會員或終身會員",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Silver",
       "使用單次券，每人 1 張。同行者須搭乘當日維珍澳洲航班。"
      ]
     ],
     "note": "有空位時，商務艙、Velocity Gold 以上或貴賓室會員也可於抵達後使用至落地後 60 分鐘。金卡以上受邀賓客可以不搭機，但須與會員同進同出。未滿 2 歲免費。"
    },
    {
     "code": "OOL",
     "area": "航廈南端，18 號登機門對面",
     "name": "Virgin Australia Lounge · 國內線",
     "kind": "自營",
     "access": "限當日維珍澳洲合格航班。每日首班機起飛前 60 分鐘至末班機開始登機。國內與國際線同航廈，搭乘維珍澳洲自營國際線的合格旅客出境前也可使用。",
     "guest": "依下列資格",
     "links": [
      796,
      799,
      443
     ],
     "rules": [
      [
       "商務艙",
       "限本人"
      ],
      [
       "Velocity Gold",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Platinum、Platinum Plus",
       "3 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "貴賓室會員或終身會員",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Silver",
       "使用單次券，每人 1 張。同行者須搭乘當日維珍澳洲航班。"
      ]
     ],
     "note": "有空位時，商務艙、Velocity Gold 以上或貴賓室會員也可於抵達後使用至落地後 60 分鐘。金卡以上受邀賓客可以不搭機，但須與會員同進同出。未滿 2 歲免費。"
    },
    {
     "code": "ADL",
     "area": "國內線出發層，15 號登機門對面",
     "name": "Virgin Australia Lounge · 國內線",
     "kind": "自營",
     "access": "限當日維珍澳洲合格航班。每日首班機起飛前 60 分鐘至末班機開始登機。國內與國際線同航廈，搭乘維珍澳洲自營國際線的合格旅客出境前也可使用。",
     "guest": "依下列資格",
     "links": [
      796,
      800,
      443
     ],
     "rules": [
      [
       "商務艙",
       "限本人"
      ],
      [
       "Velocity Gold",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Platinum、Platinum Plus",
       "3 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "貴賓室會員或終身會員",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Silver",
       "使用單次券，每人 1 張。同行者須搭乘當日維珍澳洲航班。"
      ]
     ],
     "note": "有空位時，商務艙、Velocity Gold 以上或貴賓室會員也可於抵達後使用至落地後 60 分鐘。金卡以上受邀賓客可以不搭機，但須與會員同進同出。未滿 2 歲免費。"
    },
    {
     "code": "BNE",
     "area": "國內線出發層，41 號登機門對面",
     "name": "Virgin Australia Lounge · 國內線",
     "kind": "自營",
     "access": "限當日維珍澳洲合格航班。每日首班機起飛前 60 分鐘至末班機開始登機。",
     "guest": "依下列資格",
     "links": [
      796,
      801,
      443
     ],
     "rules": [
      [
       "商務艙",
       "限本人"
      ],
      [
       "Velocity Gold",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Platinum、Platinum Plus",
       "3 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "貴賓室會員或終身會員",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Silver",
       "使用單次券，每人 1 張。同行者須搭乘當日維珍澳洲航班。"
      ]
     ],
     "note": "有空位時，商務艙、Velocity Gold 以上或貴賓室會員也可於抵達後使用至落地後 60 分鐘。金卡以上受邀賓客可以不搭機，但須與會員同進同出。未滿 2 歲免費。"
    },
    {
     "code": "PER",
     "area": "國內線 T1，安檢後左轉",
     "name": "Virgin Australia Lounge · 國內線",
     "kind": "自營",
     "access": "限當日維珍澳洲合格航班。每日首班機起飛前 60 分鐘至末班機開始登機。",
     "guest": "依下列資格",
     "links": [
      796,
      802,
      443
     ],
     "rules": [
      [
       "商務艙",
       "限本人"
      ],
      [
       "Velocity Gold",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Platinum、Platinum Plus",
       "3 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "貴賓室會員或終身會員",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Silver",
       "使用單次券，每人 1 張。同行者須搭乘當日維珍澳洲航班。"
      ]
     ],
     "note": "有空位時，商務艙、Velocity Gold 以上或貴賓室會員也可於抵達後使用至落地後 60 分鐘。金卡以上受邀賓客可以不搭機，但須與會員同進同出。未滿 2 歲免費。"
    },
    {
     "code": "CBR",
     "area": "國內線西指廊 3 樓",
     "name": "Virgin Australia Lounge · 國內線",
     "kind": "自營",
     "access": "限當日維珍澳洲合格航班。每日首班機起飛前 60 分鐘至末班機開始登機。",
     "guest": "依下列資格",
     "links": [
      796,
      803,
      443
     ],
     "rules": [
      [
       "商務艙",
       "限本人"
      ],
      [
       "Velocity Gold",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Platinum、Platinum Plus",
       "3 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "貴賓室會員或終身會員",
       "1 位賓客及最多 3 位 2 至 17 歲兒童"
      ],
      [
       "Velocity Silver",
       "使用單次券，每人 1 張。同行者須搭乘當日維珍澳洲航班。"
      ]
     ],
     "note": "有空位時，商務艙、Velocity Gold 以上或貴賓室會員也可於抵達後使用至落地後 60 分鐘。金卡以上受邀賓客可以不搭機，但須與會員同進同出。未滿 2 歲免費。"
    }
   ]
  },
  "TN": {
   "guide": 444,
   "stations": [
    {
     "code": "PPT",
     "area": "法阿機場國際候機區 1 樓，免稅店旁",
     "name": "Air Tahiti Nui Lounge",
     "kind": "自營",
     "access": "Poerava 商務艙或持當站有效 Lounge Pass，依當日出發航班入場。",
     "guest": "依下列資格",
     "links": [
      444,
      825,
      827,
      793
     ],
     "rules": [
      [
       "Club Tiare GOLD",
       "搭乘大溪地航空航班，1 位同班機旅客"
      ],
      [
       "Lounge Pass",
       "6,000 太平洋法郎，按人計費"
      ]
     ],
     "note": "請在訂位時確認當班的 Lounge Pass 適用條件。"
    },
    {
     "code": "AKL",
     "area": "國際航廈出境後 2 樓，循 Premium Lounges 指標上樓左側",
     "name": "Strata Lounge",
     "kind": "夥伴",
     "access": "Poerava 商務艙或持當站有效 Lounge Pass，依當日出發航班入場。",
     "guest": "依下列資格",
     "links": [
      444,
      825,
      827,
      792
     ],
     "rules": [
      [
       "Club Tiare GOLD",
       "搭乘大溪地航空航班，1 位同班機旅客"
      ],
      [
       "Lounge Pass",
       "85 紐元，按人計費"
      ]
     ],
     "note": "請在訂位時確認當班的 Lounge Pass 適用條件。"
    },
    {
     "code": "SYD",
     "area": "T1 出境後 3 樓 · 05:00–22:00",
     "name": "Qantas International Business Lounge",
     "kind": "夥伴",
     "access": "Poerava 商務艙或持當站有效 Lounge Pass，依當日出發航班入場。",
     "guest": "依下列資格",
     "links": [
      444,
      825,
      827,
      826,
      191
     ],
     "rules": [
      [
       "Club Tiare GOLD",
       "搭乘大溪地航空航班，1 位同班機旅客"
      ],
      [
       "Lounge Pass",
       "依訂位可購選項，按人計費"
      ]
     ],
     "note": "共掛航班由實際承運人確認資格，請依當日邀請入場。"
    }
   ]
  },
  "SB": {
   "guide": 445,
   "stations": [
    {
     "code": "NOU",
     "area": "La Tontouta 機場 2 樓 · 往巴黎、曼谷、新加坡、大溪地提前 2 小時 30 分鐘，其餘指定航線提前 2 小時開放",
     "name": "Hibiscus Lounge",
     "kind": "自營",
     "access": "Business Hibiscus 依商務艙資格入場。SB 班號且由 Aircalin 自營的經濟艙及豪經艙可加購。",
     "guest": "依下列資格",
     "links": [
      445,
      446,
      823
     ],
     "rules": [
      [
       "經濟艙、豪經艙加購",
       "6,000 太平洋法郎／人，限本人使用"
      ],
      [
       "使用時段",
       "當日報到後至登機前，最多 3 小時"
      ]
     ],
     "note": "出發前最晚 24 小時預購，依空位供應。未成年人須有成人陪同，滿 2 歲同價。經曼谷往巴黎加購兩地套票為 12,000 太平洋法郎。"
    },
    {
     "code": "SYD",
     "area": "T1 出境後 3 樓，從出發層搭電扶梯",
     "name": "Qantas International Business Lounge",
     "kind": "夥伴",
     "access": "Business Hibiscus 依商務艙資格入場。SB 班號且由 Aircalin 自營的經濟艙及豪經艙可加購。",
     "guest": "依下列資格",
     "links": [
      445,
      446,
      823
     ],
     "rules": [
      [
       "經濟艙、豪經艙加購",
       "80 澳元／人，限本人使用"
      ],
      [
       "使用時段",
       "當日報到後至登機前，最多 3 小時"
      ]
     ],
     "note": "出發前最晚 24 小時預購，依空位供應。未成年人須有成人陪同，滿 2 歲同價。"
    },
    {
     "code": "BNE",
     "area": "國際航廈，請在報到時確認入口",
     "name": "Qantas International Lounge",
     "kind": "夥伴",
     "access": "Business Hibiscus 依商務艙資格入場。SB 班號且由 Aircalin 自營的經濟艙及豪經艙可加購。",
     "guest": "依下列資格",
     "links": [
      445,
      446,
      823,
      824
     ],
     "rules": [
      [
       "經濟艙、豪經艙加購",
       "80 澳元／人，限本人使用"
      ],
      [
       "使用時段",
       "當日報到後至登機前，最多 3 小時"
      ]
     ],
     "note": "出發前最晚 24 小時預購，依空位供應。未成年人須有成人陪同，滿 2 歲同價。機場標示安檢後 3 樓，Aircalin 另列臨時報到區入口。請先詢問地勤再通關。"
    },
    {
     "code": "AKL",
     "area": "國際航廈出境後 · 起飛前 2 小時開放",
     "name": "Air New Zealand International Lounge",
     "kind": "夥伴",
     "access": "Business Hibiscus 依商務艙資格入場。SB 班號且由 Aircalin 自營的經濟艙及豪經艙可加購。",
     "guest": "依下列資格",
     "links": [
      445,
      446,
      823
     ],
     "rules": [
      [
       "經濟艙、豪經艙加購",
       "88 紐元／人，限本人使用"
      ],
      [
       "使用時段",
       "當日報到後至登機前，最多 3 小時"
      ]
     ],
     "note": "出發前最晚 24 小時預購，依空位供應。未成年人須有成人陪同，滿 2 歲同價。"
    },
    {
     "code": "PPT",
     "area": "T1 國際線安檢後，候機區樓上 · 起飛前 3 小時開放",
     "name": "Air Tahiti Nui Lounge",
     "kind": "夥伴",
     "access": "Business Hibiscus 依商務艙資格入場。SB 班號且由 Aircalin 自營的經濟艙及豪經艙可加購。",
     "guest": "依下列資格",
     "links": [
      445,
      446,
      823
     ],
     "rules": [
      [
       "經濟艙、豪經艙加購",
       "6,000 太平洋法郎／人，限本人使用"
      ],
      [
       "使用時段",
       "當日報到後至登機前，最多 3 小時"
      ]
     ],
     "note": "出發前最晚 24 小時預購，依空位供應。未成年人須有成人陪同，滿 2 歲同價。"
    },
    {
     "code": "NAN",
     "area": "國際線免稅店後方地面層 · 05:00–23:00，配合航班調整",
     "name": "Fiji Airways Premier Lounge",
     "kind": "夥伴",
     "access": "Business Hibiscus 依商務艙資格入場。SB 班號且由 Aircalin 自營的經濟艙及豪經艙可加購。",
     "guest": "依下列資格",
     "links": [
      445,
      446,
      823
     ],
     "rules": [
      [
       "經濟艙、豪經艙加購",
       "122 斐濟元／人，限本人使用"
      ],
      [
       "使用時段",
       "當日報到後至登機前，最多 3 小時"
      ]
     ],
     "note": "出發前最晚 24 小時預購，依空位供應。未成年人須有成人陪同，滿 2 歲同價。"
    }
   ]
  },
  "MK": {
   "guide": 447,
   "stations": [
    {
     "code": "MRU",
     "area": "國際出發區，安檢後經 MDFP 免稅店右轉",
     "name": "Amédée Maingard Lounge",
     "kind": "自營",
     "access": "商務艙及 Kestrelflyer 金卡免費。依模里西斯航空資格最多可在出發前使用 4 小時。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      447,
      722
     ],
     "rules": [
      [
       "商務艙或 Kestrelflyer 金卡",
       "同行者依個別資格"
      ],
      [
       "經濟艙成人",
       "每人 55 歐元，視供應情況"
      ],
      [
       "經濟艙兒童",
       "2–12 歲 35 歐元，未滿 2 歲免費"
      ]
     ],
     "note": "另持 PP 或 Mastercard 會籍入場時，依該方案的 3 小時上限。"
    },
    {
     "code": "TNR",
     "area": "C 航廈國際出發層，證照查驗後",
     "name": "Primeclass Lounge",
     "kind": "合約",
     "access": "模里西斯航空商務艙及 Kestrelflyer 金卡會員免費入場。",
     "guest": "同行者須另具資格或取得航空公司邀請。",
     "links": [
      723
     ]
    },
    {
     "code": "CPT",
     "area": "國際航廈出發區，依當日邀請指引",
     "name": "Bidvest Premier Lounge",
     "kind": "合約",
     "access": "模里西斯航空商務艙及 Kestrelflyer 金卡會員免費入場。",
     "guest": "同行者須另具資格或取得航空公司邀請。",
     "links": [
      723
     ]
    },
    {
     "code": "JNB",
     "area": "出境後左轉往 A7–A18，經法航館後搭電扶梯至左側 · 06:00–22:00",
     "name": "Shongololo Lounge",
     "kind": "合約",
     "access": "模里西斯航空商務艙及 Kestrelflyer 金卡會員免費入場。",
     "guest": "同行者須另具資格或取得航空公司邀請。",
     "links": [
      723,
      724
     ],
     "note": "最多停留 4 小時，未滿 2 歲免費。"
    }
   ]
  },
  "4Z": {
   "guide": 448,
   "stations": [
    {
     "code": "JNB",
     "area": "國際航廈出發區 · 24 小時",
     "name": "SLOW International",
     "kind": "合約",
     "access": "須搭乘 Airlink 合格航班。以登機時間計算，登機前 90 分鐘起可入場。",
     "guest": "依下列資格",
     "links": [
      448,
      726
     ],
     "rules": [
      [
       "商務艙",
       "C、J、Z、D 艙"
      ],
      [
       "全額經濟艙",
       "限 Y 艙"
      ],
      [
       "Skybucks Emerald",
       "依會籍及當日航班資格"
      ]
     ],
     "note": "國際館不適用國內線尖峰限制。同行者須另具資格。"
    },
    {
     "code": "JNB",
     "area": "國內航廈出發區 · 週一至四 04:30–20:30，週五至日 04:30–21:00",
     "name": "SLOW Lounge · 國內線",
     "kind": "合約",
     "access": "須搭乘 Airlink 合格航班。以登機時間計算，登機前 90 分鐘起可入場。",
     "guest": "依下列資格",
     "links": [
      448,
      726
     ],
     "rules": [
      [
       "商務艙",
       "C、J、Z、D 艙"
      ],
      [
       "全額經濟艙",
       "限 Y 艙"
      ],
      [
       "Skybucks Emerald",
       "依會籍及當日航班資格"
      ]
     ],
     "note": "尖峰時段另有限制，週一至五 05:00–07:00、13:00–17:30 及週日 15:00–17:30。同行者須另具資格。"
    },
    {
     "code": "CPT",
     "area": "國內航廈出發區 · 04:30–20:30，週六至 20:00",
     "name": "SLOW Lounge · 國內線",
     "kind": "合約",
     "access": "須搭乘 Airlink 合格航班。以登機時間計算，登機前 90 分鐘起可入場。",
     "guest": "依下列資格",
     "links": [
      448,
      726
     ],
     "rules": [
      [
       "商務艙",
       "C、J、Z、D 艙"
      ],
      [
       "全額經濟艙",
       "限 Y 艙"
      ],
      [
       "Skybucks Emerald",
       "依會籍及當日航班資格"
      ]
     ],
     "note": "尖峰時段另有限制，週一至五 05:00–07:00、13:00–17:30 及週日 15:00–17:30。同行者須另具資格。"
    },
    {
     "code": "DUR",
     "area": "國內航廈出發區 · 04:30–20:30，週五、日至 21:00",
     "name": "SLOW Lounge · 國內線",
     "kind": "合約",
     "access": "須搭乘 Airlink 合格航班。以登機時間計算，登機前 90 分鐘起可入場。",
     "guest": "依下列資格",
     "links": [
      448,
      726
     ],
     "rules": [
      [
       "商務艙",
       "C、J、Z、D 艙"
      ],
      [
       "全額經濟艙",
       "限 Y 艙"
      ],
      [
       "Skybucks Emerald",
       "依會籍及當日航班資格"
      ]
     ],
     "note": "尖峰時段另有限制，週一至五 05:00–07:00、13:00–17:30 及週日 15:00–17:30。同行者須另具資格。"
    }
   ]
  },
  "WB": {
   "guide": 449,
   "stations": [
    {
     "code": "KGL",
     "area": "吉佳利國際機場出發區",
     "name": "Dream Lounge",
     "kind": "自營",
     "access": "盧安達航空商務艙或符合資格的 DreamMiles 菁英會員。其他旅客可至館內櫃檯詢問付費入場，視空位供應。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      449
     ]
    },
    {
     "code": "NBO",
     "area": "T1A 國際線 2 樓，17 號門附近",
     "name": "Pride Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718,
      719
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    },
    {
     "code": "NBO",
     "area": "T1A 國際線出發區",
     "name": "Simba Lounge",
     "kind": "付費",
     "access": "肯亞航空提供合作航班旅客現場購券，視座位供應。免費入場須另有承運航空公司邀請或符合會籍資格。",
     "guest": "依下列資格",
     "links": [
      241,
      718
     ],
     "rules": [
      [
       "成人入場券",
       "前 3 小時 40 美元，3–6 小時 75 美元，6–9 小時 110 美元，9–12 小時 140 美元"
      ],
      [
       "兒童及嬰兒",
       "2–12 歲半價，未滿 2 歲免費"
      ]
     ],
     "note": "同行者逐人計費，入場券不可轉讓或退費。"
    }
   ]
  },
  "HO": {
   "guide": 512,
   "stations": [
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "羽田機場列為合作航空公司。須持該航空公司核發的 TIAT 貴賓室使用券入場。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    }
   ]
  },
  "SC": {
   "guide": 512,
   "stations": [
    {
     "code": "HND",
     "name": "TIAT Lounge",
     "kind": "合約",
     "area": "第三航廈 · 國際線出境區 4 樓",
     "access": "羽田機場列為合作航空公司。須持該航空公司核發的 TIAT 貴賓室使用券入場。",
     "guest": "依航空公司核發的使用券，不預設可免費攜伴。",
     "links": [
      52,
      512
     ],
     "note": "館方規定每次最多使用 3 小時。僅列持航空公司使用券的入場方式。"
    }
   ]
  },
  "QH": {
   "guide": 597,
   "stations": [
    {
     "code": "HAN",
     "name": "First Lounge by Bamboo Airways",
     "kind": "自營",
     "area": "T1 · 國內線 3 樓",
     "access": "越竹國內線出發，每次最長 3 小時。會員須搭 QH 班號的越竹自營定期航班。",
     "guest": "按卡級或機票。",
     "links": [
      595,
      596,
      597
     ],
     "rules": [
      [
       "商務艙、Diamond",
       "憑此資格限本人"
      ],
      [
       "First 會員",
       "可帶 1 位當日搭乘越竹的旅客，須一同入場"
      ],
      [
       "經濟艙加購",
       "憑有效的 C-lounge 使用券"
      ]
     ]
    },
    {
     "code": "SGN",
     "name": "The SENS Business Lounge",
     "kind": "付費",
     "area": "國內線 T3 · 4 樓，1 至 9 號登機門附近",
     "access": "越竹經濟艙可於起飛至少 3 小時前加購 C-lounge 使用券。憑訂購確認入場，最多使用 3 小時。",
     "guest": "持券成人可免費帶 1 位未滿 5 歲兒童。其他同行者請另查票價。",
     "links": [
      597
     ],
     "note": "此處列的是加購方案。會員或商務艙免費入場請另確認當班指定館別。"
    },
    {
     "code": "SGN",
     "name": "SH Premium Lounge Tan Son Nhat",
     "kind": "付費",
     "area": "國內線 T3 · 安檢後 4 樓，12 號登機門附近",
     "access": "越竹經濟艙可於起飛至少 3 小時前加購 C-lounge 使用券。憑訂購確認入場，最多使用 3 小時。",
     "guest": "持券成人可免費帶 2 位未滿 5 歲兒童。其他同行者請另查票價。",
     "links": [
      597
     ],
     "note": "此處列的是加購方案。會員或商務艙免費入場請另確認當班指定館別。"
    },
    {
     "code": "UIH",
     "name": "SH Premium Lounge Phu Cat",
     "kind": "付費",
     "area": "國內線出發區",
     "access": "越竹經濟艙可於起飛至少 3 小時前加購 C-lounge 使用券。憑訂購確認入場，最多使用 3 小時。",
     "guest": "持券成人可免費帶 2 位未滿 2 歲幼兒。其他同行者請另查票價。",
     "links": [
      597
     ],
     "note": "此處列的是加購方案。會員或商務艙免費入場請另確認當班指定館別。"
    },
    {
     "code": "DLI",
     "name": "SH Premium Lounge Lien Khuong",
     "kind": "付費",
     "area": "國內線出發區",
     "access": "越竹經濟艙可於起飛至少 3 小時前加購 C-lounge 使用券。憑訂購確認入場，最多使用 3 小時。",
     "guest": "持券成人可免費帶 2 位未滿 2 歲幼兒。其他同行者請另查票價。",
     "links": [
      597
     ],
     "note": "此處列的是加購方案。會員或商務艙免費入場請另確認當班指定館別。"
    },
    {
     "code": "CXR",
     "name": "CIAS Lounge",
     "kind": "付費",
     "area": "國內線出發區",
     "access": "越竹經濟艙可於起飛至少 3 小時前加購 C-lounge 使用券。憑訂購確認入場，最多使用 3 小時。",
     "guest": "持券成人可免費帶 1 位未滿 2 歲幼兒。其他同行者請另查票價。",
     "links": [
      597
     ],
     "note": "此處列的是加購方案。會員或商務艙免費入場請另確認當班指定館別。"
    }
   ]
  },
  "FM": {
   "guide": 290,
   "stations": [
    {
     "code": "SHA",
     "area": "T2 · 21 公尺層，從 B、C 報到區對面搭電扶梯至 4 樓",
     "name": "東航 V21S 頭等及商務艙貴賓室",
     "kind": "夥伴",
     "access": "持當日東航或上海航空頭等艙或商務艙登機證。",
     "guest": "僅本人",
     "note": "本廳僅依艙等入場。",
     "links": [
      290,
      601,
      924
     ]
    },
    {
     "code": "SHA",
     "area": "T1 · 國際出發區 · 06:00 至末班",
     "name": "虹橋機場 V01 貴賓室",
     "kind": "合約",
     "access": "搭東航或上航航班，依當班邀請或有效的 V01 預約碼入場。",
     "guest": "依邀請或預約方式",
     "links": [
      924,
      598,
      290
     ],
     "rules": [
      [
       "當班邀請",
       "依艙等及會籍使用指定館別"
      ],
      [
       "預約碼",
       "限本人，起飛前 48 小時內確認預約，預定起飛前 3 小時起至登機結束可用"
      ]
     ],
     "note": "預約成功後不可退改，館內不提供登機廣播。"
    },
    {
     "code": "PVG",
     "name": "東航 35 號貴賓室",
     "kind": "夥伴",
     "area": "T1 · 中國境內線安檢通道附近",
     "access": "當日搭乘東航或上航自營航班，請按機票、會籍與當班分館邀請入場，另可查詢預訂名額。",
     "guest": "依各自資格。",
     "links": [
      600,
      290,
      598,
      599
     ],
     "rules": [
      [
       "東方萬里行白金卡",
       "可帶 1 位同行者及 2 位東方小飛人會員，均須同班"
      ],
      [
       "金卡、銀卡",
       "可帶 2 位同班東方小飛人會員。金卡搭頭等或商務艙可另帶 1 位同班旅客"
      ],
      [
       "另購預約碼",
       "限本人，預定起飛前 3 小時起至登機結束可用"
      ]
     ],
     "note": "會員須使用符合卡級的區域。S1 衛星廳另有館別。"
    },
    {
     "code": "PVG",
     "name": "東航 36 號貴賓室",
     "kind": "夥伴",
     "area": "T1 · 國際及地區線安檢通道附近",
     "access": "當日搭乘東航或上航自營航班，請按機票、會籍與當班分館邀請入場，另可查詢預訂名額。",
     "guest": "依各自資格。",
     "links": [
      600,
      290,
      598,
      599,
      601
     ],
     "rules": [
      [
       "東方萬里行白金卡",
       "可帶 1 位同行者及 2 位東方小飛人會員，均須同班"
      ],
      [
       "金卡、銀卡",
       "可帶 2 位同班東方小飛人會員。金卡搭頭等或商務艙可另帶 1 位同班旅客"
      ],
      [
       "另購預約碼",
       "限本人，預定起飛前 3 小時起至登機結束可用"
      ]
     ],
     "note": "頭等與商務艙另設專區。會員須使用符合卡級的區域。S1 衛星廳另有館別。"
    },
    {
     "code": "PVG",
     "name": "東航 101 號貴賓室",
     "kind": "夥伴",
     "area": "S1 衛星廳 · 境內線 · H101 登機門附近，搭電梯至 5 樓",
     "access": "當日搭乘東航或上航，由 S1 衛星廳出發，按艙等、卡級及當班指定館別入場。",
     "guest": "請先確認所屬區域是否接受攜伴，T1 預訂碼不保證適用。",
     "links": [
      600,
      290
     ]
    },
    {
     "code": "PVG",
     "name": "東航 137 號貴賓室",
     "kind": "夥伴",
     "area": "S1 衛星廳 · 國際及地區線 · G137 登機門附近，搭電梯至 5 樓",
     "access": "當日搭乘東航或上航，由 S1 衛星廳出發，按艙等、卡級及當班指定館別入場。",
     "guest": "請先確認所屬區域是否接受攜伴，T1 預訂碼不保證適用。",
     "links": [
      600,
      290
     ]
    },
    {
     "code": "PVG",
     "name": "東航 119 號貴賓室",
     "kind": "夥伴",
     "area": "S1 衛星廳 · 國際及地區線 · G119 登機門附近，搭電梯至 5 樓",
     "access": "當日搭乘東航或上航，由 S1 衛星廳出發，按艙等、卡級及當班指定館別入場。",
     "guest": "請先確認所屬區域是否接受攜伴，T1 預訂碼不保證適用。",
     "links": [
      600,
      290
     ]
    }
   ],
   "reviewed": "2026-12-21"
  },
  "3U": {
   "guide": 603,
   "stations": [
    {
     "code": "KMG",
     "name": "南航 V7 明珠貴賓室",
     "kind": "夥伴",
     "area": "中國境內線 · 安檢後，請依 V7 指標前往",
     "access": "限搭乘川航班號且由川航自營的境內線當日出發。昆明自 2025 年 1 月 1 日起停止哩程兌換入場，會員禮遇仍適用。",
     "guest": "依卡級。",
     "links": [
      602,
      603,
      604,
      606,
      607
     ],
     "rules": [
      [
       "金熊貓金卡",
       "限本人"
      ],
      [
       "白金卡、終身白金卡",
       "可帶 1 位同班旅客"
      ]
     ],
     "note": "昆明不提供額外攜帶 1 位未滿 12 歲兒童的名額。兩家航空公司的頁面列出不同登機門，請依現場指引前往。"
    }
   ]
  },
  "BT": {
   "guide": 608,
   "stations": [
    {
     "code": "RIX",
     "name": "Primeclass Business Lounge",
     "kind": "合約",
     "area": "安檢後 · 轉機中心旁，往 C 登機門方向",
     "access": "持當日 airBaltic 機票並搭乘該公司自營航班的商務艙旅客或 airBaltic Club VIP 會員。每次最多 3 小時。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      608,
      609,
      610,
      611
     ],
     "note": "憑 VIP 會員身分入場，須同時出示有效登機證與 VIP 卡。"
    },
    {
     "code": "AAL",
     "name": "Aalborg Airport Lounge",
     "kind": "合約",
     "area": "機場單一航廈",
     "access": "持當日 airBaltic 機票並搭乘該公司自營航班的商務艙旅客或 airBaltic Club VIP 會員。每次最多 3 小時。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      608
     ]
    },
    {
     "code": "AGA",
     "name": "Pearl Lounge",
     "kind": "合約",
     "area": "主航廈出發區，依 airBaltic 邀請指引前往",
     "access": "持當日 airBaltic 機票並搭乘該公司自營航班的商務艙旅客或 airBaltic Club VIP 會員。每次最多 3 小時。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      608
     ],
     "note": "限當日合格自營航班。國際線 Aspire Lounge 的信用卡權益另計。"
    },
    {
     "code": "ALC",
     "name": "Costa Blanca VIP Lounge",
     "kind": "合約",
     "area": "登機區 1 樓",
     "access": "持當日 airBaltic 機票並搭乘該公司自營航班的商務艙旅客或 airBaltic Club VIP 會員。每次最多 3 小時。",
     "guest": "免費攜伴名額請洽當班航空公司。",
     "links": [
      608
     ]
    }
   ]
  }
 },
 "advisories": {
  "5J": {
   "TPE": {
    "title": "機場另購",
    "text": "第一航廈出境區 4 樓 D 區的環亞貴賓室提供自費入場。此為館方服務，搭乘宿霧太平洋不保證入場。",
    "links": [
     95,
     94
    ]
   }
  },
  "VJ": {
   "TPE": {
    "title": "報到時詢問指定館別",
    "text": "持 SkyBoss 等合格機票的旅客，請在第一航廈越捷報到櫃檯詢問當班指定館別，再依邀請前往。",
    "links": [
     486,
     467,
     468,
     469,
     583
    ]
   },
   "RMQ": {
    "title": "未提供貴賓室",
    "text": "越捷的機場表將此站列為無貴賓室服務。持有其他入場憑證的旅客，請另向發卡機構或館方確認。",
    "links": [
     486,
     467
    ]
   },
   "TNN": {
    "title": "未提供貴賓室",
    "text": "越捷的機場表將此站列為無貴賓室服務。持有其他入場憑證的旅客，請另向發卡機構或館方確認。",
    "links": [
     486,
     467
    ]
   },
   "HIJ": {
    "title": "Maple Lounge 整修暫停開放",
    "text": "廣島機場國際線 2 樓 Maple Lounge 自 2026 年 8 月 17 日起整修，公告停用至 2027 年 2 月 28 日。當日替代安排請洽航空公司。",
    "links": [
     518,
     468
    ],
    "through": "2027-02-28",
    "afterTitle": "Maple Lounge 整修後入場安排",
    "afterText": "整修後的開放日期依館方公告，當班入場安排請洽航空公司。"
   },
   "XIY": {
    "title": "未提供貴賓室",
    "text": "越捷貴賓室名單將此站列為未提供服務。其他入場憑證請另向館方確認。",
    "links": [
     468
    ]
   },
   "TAE": {
    "title": "未提供貴賓室",
    "text": "越捷貴賓室名單將此站列為未提供服務。其他入場憑證請另向館方確認。",
    "links": [
     468
    ]
   },
   "DEL": {
    "title": "報到航廈與入場邀請",
    "text": "請到機票所列航廈的越捷櫃檯報到，再依當班邀請前往指定貴賓室。",
    "links": [
     583,
     468
    ]
   },
   "KIX": {
    "title": "國際線貴賓室位置",
    "text": "國際線 KIX Lounge Kansai 位於第一航廈 3 樓，國內線另有名稱相近的館別。請依越捷當班邀請前往。",
    "links": [
     468,
     99
    ]
   },
   "HKG": {
    "title": "環亞貴賓室入場邀請",
    "text": "1 號登機門附近為 Plaza Premium First。入場前請查看越捷當班邀請是否涵蓋 First 館。",
    "links": [
     468,
     585
    ]
   },
   "BNE": {
    "title": "Plaza Premium Lounge 整修暫停開放",
    "text": "國際航廈 3 樓、77 號登機門附近的環亞館公告整修至 2027 年 1 月 20 日。持 SkyBoss 合格機票，請在越捷報到時詢問當班替代安排。",
    "links": [
     806,
     468,
     584,
     590,
     591
    ],
    "through": "2027-01-20",
    "afterTitle": "Plaza Premium Lounge 整修後安排",
    "afterText": "請先確認 77 號登機門附近的環亞館是否已恢復服務。持 SkyBoss 合格機票，請在越捷報到時詢問當班替代安排。"
   }
  },
  "RF": {
   "TPE": {
    "title": "入場資格請洽航空公司",
    "text": "桃園第一航廈 3 樓由熊航服務代理，機場服務電話 03-383-3519。指定館別與免費入場資格請洽可依航空。",
    "links": [
     506,
     508,
     470
    ]
   },
   "CJJ": {
    "title": "入場資格請洽航空公司",
    "text": "清州機場公布的可依航空櫃檯電話為 +82 43-210-6521。指定館別及入場資格請洽當班航空公司。",
    "links": [
     507,
     470
    ]
   }
  },
  "GJ": {
   "HGH": {
    "title": "T3 自營館 · 入場券與攜伴",
    "text": "長龍航空在杭州蕭山 T3 設有自營貴賓室。搭乘中國境內線公務艙或持乘雲金卡的旅客，可在報到時向長龍航空詢問入場券及攜伴條件。",
    "links": [
     471,
     509,
     510,
     511
    ]
   }
  },
  "NZ": {
   "HBA": {
    "title": "整修暫停開放",
    "text": "荷巴特機場 Qantas Club 整修中。澳航與紐航列出的預計復業時間不同，請先查澳航最新開放公告。",
    "links": [
     156,
     475
    ]
   }
  },
  "SQ": {
   "DRW": {
    "title": "暫停提供貴賓室",
    "text": "新航將達爾文站列為暫停服務。重開日期與替代安排請向新航確認。",
    "links": [
     473,
     474
    ]
   },
   "TPE": {
    "title": "銀刃貴賓室已於 2026 年 11 月 1 日結束營運",
    "text": "第二航廈的 SilverKris 銀刃貴賓室因機場改建停止營運。搭乘新航自營航班的合格商務艙旅客、PPS Club 與 KrisFlyer 菁英金卡會員改用 4 樓環亞貴賓室，請按當班邀請前往 A 或 A1 區。",
    "links": [
     503,
     504
    ]
   },
   "CNS": {
    "title": "Escape Lounge 已永久關閉",
    "text": "國際航廈 3 號登機門附近的 Escape Lounge 已結束營業。請在新航報到時確認當班替代安排。國內線 T2 的 Qantas Club 另有入場資格。",
    "links": [
     809,
     473
    ]
   },
   "SIN": {
    "title": "第二航廈商務與金卡館分階段整修",
    "text": "第二航廈銀刃商務館預計 2027 年中全面開放；新航英文及機場名錄仍列 T2 金卡館開放，葡文官網則稱暫停開放、請改用 T3。跨航廈前請確認當日營運。第三航廈金卡館名錄列 24 小時。",
    "links": [
     972,
     106,
     973,
     579
    ]
   }
  },
  "CX": {
   "HKG": {
    "title": "寰宇堂商務館暫停開放",
    "text": "寰宇堂商務館翻修中，國泰預計於 2027 年重開，實際日期待公告。合資格旅客可前往玲瓏堂、玉衡堂商務館或逸連堂。寰宇堂頭等館另有入場限制。 2027/1/1 起新增鑽石行政卡（Diamond Exec）。鑽石行政卡搭乘國泰航班可攜兩位同行者，搭乘寰宇一家航空公司航班的聯盟禮遇為一位；國泰自營館另依 2027 會籍條款第 13 節（合資格國泰銷售或執飛航班／寰宇一家銷售且執飛航班）可攜兩位。實際入場需符合館別、航班及攜伴條款；其他航空自營館勿直接套用國泰名額。",
    "links": [
     483,
     12,
     967,
     968,
     969
    ],
    "through": "2026-12-31",
    "afterTitle": "寰宇堂商務館暫停開放 · 鑽石行政卡新制",
    "afterText": "寰宇堂商務館翻修中，國泰預計於 2027 年重開，實際日期待公告。合資格旅客可前往玲瓏堂、玉衡堂商務館或逸連堂。寰宇堂頭等館另有入場限制。 自 2027/1/1 起，鑽石行政卡搭乘國泰航班可攜兩位同行者，搭乘寰宇一家航空公司航班的聯盟禮遇為一位；國泰自營館另依 2027 會籍條款第 13 節（合資格國泰銷售或執飛航班／寰宇一家銷售且執飛航班）可攜兩位。實際入場需符合館別、航班及攜伴條款；其他航空自營館勿直接套用國泰名額。"
   },
   "NRT": {
    "title": "國泰自營館暫停開放 · 改用指定日航館",
    "text": "國泰 T2 2 樓 71 號登機門附近自營館自 2026/5/11 暫停開放，預計 2027 年重開。合資格旅客依艙等、會籍及當班邀請使用日航頭等或櫻花館。2027 鑽石行政卡須依日航外站最新邀請確認。",
    "links": [
     271,
     967,
     971,
     970,
     968
    ]
   }
  },
  "3C": {
   "AKL": {
    "title": "航廈限制",
    "text": "查塔姆航空從奧克蘭國內航廈 A 區辦理報到。機場的 Strata Lounge 位於國際線出境區，搭國內線不能直接前往。",
    "links": [
     487,
     488
    ]
   }
  },
  "F9": {
   "DEN": {
    "title": "機場另購",
    "text": "丹佛機場 A 登機區的 Capital One Lounge 列有單次付費入場方案，視當日容量及現場條件而定。 此為機場另售的付費服務。",
    "links": [
     489
    ]
   }
  },
  "FD": {
   "DMK": {
    "title": "機場另購",
    "text": "曼谷廊曼國際線第一航廈管制區有 Miracle Lounge、The Coral Executive Lounge。國內線第二航廈另設館別，不能跨區使用。 此為機場另售的付費服務。",
    "links": [
     490,
     491
    ]
   }
  },
  "HB": {
   "HKG": {
    "title": "機場另購",
    "text": "香港機場另有自費貴賓室，部分位於第一航廈。請先確認出境後可抵達的區域，再向館方預訂。 此為機場另售的付費服務。",
    "links": [
     492
    ]
   }
  },
  "LM": {
   "GLA": {
    "title": "機場另購",
    "text": "洛根航空表示在格拉斯哥沒有自營館。另有機場 UpperDeck Lounge，須獨立確認入場與付費方式，機票本身不保證入場。 此為機場另售的付費服務。",
    "links": [
     493
    ]
   }
  },
  "OD": {
   "KUL": {
    "title": "機場另購",
    "text": "若由吉隆坡第一航廈國際線出發，可另查 Contact Pier 的 Plaza Premium Lounge。請核對實際出發航廈。 此為機場另售的付費服務。",
    "links": [
     494
    ]
   }
  },
  "PD": {
   "YYZ": {
    "title": "機場另購",
    "text": "多倫多皮爾遜機場第三航廈的 Plaza Premium Lounge 有單次使用方案。應依國內、國際或美國出境區選館，不適用市區的 YTZ 機場。 此為機場另售的付費服務。",
    "links": [
     495,
     496
    ]
   }
  },
  "SL": {
   "DMK": {
    "title": "機場另購",
    "text": "曼谷廊曼國際線第一航廈管制區有 Miracle Lounge、The Coral Executive Lounge。國內線第二航廈另設館別，不能跨區使用。 此為機場另售的付費服務。",
    "links": [
     490,
     491
    ]
   }
  },
  "TW": {
   "ICN": {
    "title": "機場另購",
    "text": "若由仁川第一航廈國際線出發，可向 Matina Lounge 東翼館另購入場，位置在 4 樓、11 號登機門附近。請先核對航廈及開放時段，機票本身不保證入場。",
    "links": [
     497,
     498
    ]
   }
  },
  "YP": {
   "ICN": {
    "title": "機場另購",
    "text": "若由仁川第一航廈國際線出發，可向 Matina Lounge 東翼館另購入場，位置在 4 樓、11 號登機門附近。請先核對航廈及開放時段，機票本身不保證入場。",
    "links": [
     499,
     498
    ]
   }
  },
  "Z2": {
   "MNL": {
    "title": "機場另購",
    "text": "菲亞洲航空公告馬尼拉國際線自 2026 年 3 月 29 日起移至第一航廈。出境旅客可另洽西側衛星廊 9 號登機門旁的 marhaba Lounge。 此為機場另售的付費服務。",
    "links": [
     500,
     501
    ]
   }
  },
  "ZE": {
   "ICN": {
    "title": "機場另購",
    "text": "若由仁川第一航廈國際線出發，可向 Matina Lounge 東翼館另購入場，位置在 4 樓、11 號登機門附近。請先核對航廈及開放時段，機票本身不保證入場。",
    "links": [
     502,
     498
    ]
   }
  },
  "TR": {
   "SIN": {
    "title": "機場另購",
    "text": "樟宜第一航廈出境區的 Plaza Premium Lounge 可自費入場，座位依現場供應。單憑 ScootPlus 或星盟金卡不含新航 SilverKris 入場資格。",
    "links": [
     91,
     92,
     90,
     93
    ]
   }
  },
  "FR": {
   "DUB": {
    "title": "機場另購",
    "text": "瑞安機票未含貴賓室。安檢後可向都柏林機場另購 The Martello Lounge（兩航廈連通道）或 The Phoenix Lounge（第一航廈）入場服務，按人計費。",
    "links": [
     383,
     394,
     395
    ]
   }
  },
  "CI": {
   "HIJ": {
    "title": "Maple Lounge 整修暫停開放",
    "text": "廣島機場國際線 2 樓 Maple Lounge 自 2026 年 8 月 17 日起整修，公告停用至 2027 年 2 月 28 日。當日替代安排請洽航空公司。",
    "links": [
     518,
     860
    ],
    "through": "2027-02-28",
    "afterTitle": "Maple Lounge 整修後入場安排",
    "afterText": "整修後的開放日期依館方公告，當班入場安排請洽航空公司。"
   },
   "KOJ": {
    "title": "入場安排與聯盟資格",
    "text": "本站不適用天合聯盟 Elite Plus 貴賓室禮遇。其他入場資格與當班安排請在報到時向華航確認。",
    "links": [
     860
    ]
   },
   "KMJ": {
    "title": "入場安排與聯盟資格",
    "text": "本站不適用天合聯盟 Elite Plus 貴賓室禮遇。其他入場資格與當班安排請在報到時向華航確認。",
    "links": [
     860
    ]
   }
  },
  "CA": {
   "HIJ": {
    "title": "Maple Lounge 整修暫停開放",
    "text": "廣島機場國際線 2 樓 Maple Lounge 自 2026 年 8 月 17 日起整修，公告停用至 2027 年 2 月 28 日。當日替代安排請洽航空公司。",
    "links": [
     518
    ],
    "through": "2027-02-28",
    "afterTitle": "Maple Lounge 整修後入場安排",
    "afterText": "整修後的開放日期依館方公告，當班入場安排請洽航空公司。"
   }
  },
  "MU": {
   "HIJ": {
    "title": "Maple Lounge 整修暫停開放",
    "text": "廣島機場國際線 2 樓 Maple Lounge 自 2026 年 8 月 17 日起整修，公告停用至 2027 年 2 月 28 日。當日替代安排請洽航空公司。",
    "links": [
     518
    ],
    "through": "2027-02-28",
    "afterTitle": "Maple Lounge 整修後入場安排",
    "afterText": "整修後的開放日期依館方公告，當班入場安排請洽航空公司。"
   }
  },
  "TG": {
   "BKK": {
    "title": "Orchid Access 另售入場券",
    "text": "E 區東側 3 樓 E1 登機門附近的 Orchid Access 可自費入場，各航空公司及各艙等旅客皆可洽購，現場名額視容量而定。",
    "links": [
     519,
     125
    ]
   }
  },
  "NH": {
   "DEL": {
    "title": "印度航空館不開放給全日空旅客",
    "text": "印度航空貴賓室雖已於 2026 年 2 月 16 日重新開放，全日空仍公告本公司執飛航班不適用，請使用指定的 Encalm Privé Lounge。",
    "links": [
     547
    ]
   }
  },
  "BT": {
   "AMS": {
    "title": "暫停提供貴賓室",
    "text": "airBaltic 將此站列為暫停服務，出發前請再確認開放狀況。",
    "links": [
     608
    ]
   },
   "AYT": {
    "title": "未提供貴賓室",
    "text": "airBaltic 將此站列為未提供服務。",
    "links": [
     608
    ]
   }
  },
  "6E": {
   "IST": {
    "title": "Stretch+ 票價含入場",
    "text": "IndiGo 的國際線票價表列此站適用 Stretch+ 免費入場，Stretch 未含此項。指定館別、航廈及攜伴請於報到時確認。",
    "links": [
     613
    ]
   },
   "MAN": {
    "title": "Stretch+ 票價含入場",
    "text": "IndiGo 的國際線票價表列此站適用 Stretch+ 免費入場，Stretch 未含此項。指定館別、航廈及攜伴請於報到時確認。",
    "links": [
     613
    ]
   },
   "AMS": {
    "title": "Stretch+ 票價含入場",
    "text": "IndiGo 的國際線票價表列此站適用 Stretch+ 免費入場，Stretch 未含此項。指定館別、航廈及攜伴請於報到時確認。",
    "links": [
     613
    ]
   },
   "ATH": {
    "title": "Stretch+ 票價含入場",
    "text": "IndiGo 的國際線票價表列此站適用 Stretch+ 免費入場，Stretch 未含此項。指定館別、航廈及攜伴請於報到時確認。",
    "links": [
     613
    ]
   },
   "LHR": {
    "title": "Stretch+ 票價含入場",
    "text": "IndiGo 的國際線票價表列此站適用 Stretch+ 免費入場，Stretch 未含此項。指定館別、航廈及攜伴請於報到時確認。",
    "links": [
     613
    ]
   }
  },
  "QF": {
   "EMD": {
    "title": "區域貴賓室暫停開放",
    "text": "報到櫃檯旁的 Regional Lounge 暫停服務，復業時間依澳航公告。",
    "links": [
     757
    ]
   },
   "HBA": {
    "title": "Qantas Club 整修暫停開放",
    "text": "澳航預計 2027 年初恢復營業。請在出發前查閱館方復業公告。",
    "links": [
     475
    ]
   }
  },
  "VA": {
   "NAN": {
    "title": "未提供自營或合作館",
    "text": "本站無維珍澳洲自營館或合作館。如持有其他入場憑證，請另查信用卡與會籍資格。",
    "links": [
     804
    ]
   },
   "ZQN": {
    "title": "未提供自營或合作館",
    "text": "本站無維珍澳洲自營館或合作館。如持有其他入場憑證，請另查信用卡與會籍資格。",
    "links": [
     805
    ]
   }
  },
  "PR": {
   "BNE": {
    "title": "Plaza Premium Lounge 整修暫停開放",
    "text": "國際航廈 3 樓、77 號登機門附近的環亞館公告整修至 2027 年 1 月 20 日。已預購 myPAL Lounge 者，請向菲航確認當班安排。",
    "links": [
     806,
     807,
     591
    ],
    "through": "2027-01-20",
    "afterTitle": "Plaza Premium Lounge 整修後安排",
    "afterText": "請先確認 77 號登機門附近的環亞館是否已恢復服務。已預購 myPAL Lounge 者，請向菲航確認當班安排。"
   },
   "GES": {
    "title": "Mabuhay Lounge 暫停開放",
    "text": "桑托斯將軍城館維修中，菲航尚未公告恢復日期。",
    "links": [
     386
    ]
   }
  },
  "EK": {
   "DXB": {
    "title": "C 指廊頭等艙館暫停開放",
    "text": "阿聯酋航空請符合資格的旅客改往 T3 的 B 指廊頭等艙館。請預留往返登機門的時間。",
    "links": [
     221
    ]
   }
  },
  "EY": {
   "AUH": {
    "title": "赴美預先通關貴賓室暫停開放",
    "text": "請在出發前向阿提哈德確認當日是否開放。符合資格的赴美旅客可先使用 C、D 指廊間的指定館，再前往美國預先通關區，並預留通關時間。",
    "links": [
     842,
     843
    ]
   }
  },
  "JX": {
   "SHI": {
    "title": "下地島機場未設貴賓室",
    "text": "星宇旅客可於報到時向櫃檯洽詢當日提供的候機服務。",
    "links": [
     864
    ]
   },
   "KHH": {
    "title": "2027/1/1 高雄開站",
    "text": "預定每日飛往神戶（UKB）及沖繩（OKA），GALACTIC Lounge 依新會員手冊同步開放符合資格的會員。正式開站及可用設施以航空公司與機場公告為準。",
    "links": [
     977,
     974,
     976
    ]
   }
  },
  "MH": {
   "CAN": {
    "title": "馬航廣州航班使用 T2",
    "text": "馬航自營航班在 T2 報到及出境。請於報到時依當班邀請確認合作館與入口。",
    "links": [
     945
    ]
   }
  },
  "JL": {
   "HND": {
    "title": "T1 國內線南翼整修，北翼營業中",
    "text": "北翼 JAL First Class Lounge 與 Sakura Lounge 已於 2026/10/8 重開；南翼原 Diamond Premier Lounge 及 Sakura Lounge 於同日閉館整修，公告預計至 2027 年 5 月，預計 6 月復業。整修期間暫停國內線櫻花貴賓室付費入場；貴賓室券或扣哩入場可能因擁擠暫停。因客滿無法入場的合資格旅客可洽櫃檯領替代券，但憑貴賓室券或扣哩入場者不適用替代券，領券後亦不可再入場。國際線 T3 不屬於此公告。",
    "links": [
     947,
     952,
     946
    ],
    "through": "2027-05-31",
    "afterTitle": "T1 國內線南翼整修後安排",
    "afterText": "日航原公告預計 2027 年 6 月復業；實際重開日期及付費入場恢復情況請先以日航公告確認。北翼及 T3 國際線館別各自有獨立入場資格。"
   }
  },
  "VN": {
   "SGN": {
    "title": "T3 國內線 Check-in Lounge（安檢前報到服務）",
    "text": "2025/10/15 起，越航於第三航廈第一個入口旁設專屬報到空間。越航商務艙、Lotusmiles 白金卡、百萬哩會員及指定 VIP／CIP 可使用；是辦理報到的服務，與安檢後 4 樓 Lotus Lounge 及百萬哩專屬 Lotus Premier Lounge 不同。",
    "links": [
     961,
     934
    ]
   }
  }
 }
};
