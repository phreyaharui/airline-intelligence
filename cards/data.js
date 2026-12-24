'use strict';
// Use one entry per location. Each access method has its own eligibility and hours.
const cardLoungeGuide = {
  updated: '2026.12.21',
  amexUpdated: '2026.12.21',
  regions: {
    "台灣": [
      "TPE",
      "TSA",
      "KHH"
    ],
    "香港與澳門": [
      "HKG",
      "MFM"
    ],
    "日本": [
      "HND",
      "NRT",
      "KIX",
      "NGO",
      "CTS",
      "FUK",
      "OKA",
      "AKJ",
      "AOJ",
      "AXT",
      "FSZ",
      "HIJ",
      "HKD",
      "HSG",
      "ITM",
      "IZO",
      "KCZ",
      "KIJ",
      "KKJ",
      "KMI",
      "KMJ",
      "KMQ",
      "KOJ",
      "MYJ",
      "NGS",
      "OIT",
      "OKJ",
      "SDJ",
      "TAK",
      "TKS",
      "TOY",
      "UBJ",
      "UKB",
      "YGJ"
    ],
    "韓國": [
      "ICN",
      "GMP",
      "PUS",
      "CJU"
    ],
    "中國": [
      "PEK",
      "PKX",
      "PVG",
      "SHA",
      "CAN",
      "SZX",
      "XMN",
      "HGH",
      "TFU"
    ],
    "東南亞": [
      "SIN",
      "BKK",
      "DMK",
      "CNX",
      "HKT",
      "USM",
      "KUL",
      "PEN",
      "BKI",
      "SGN",
      "HAN",
      "DAD",
      "CXR",
      "PQC",
      "MNL",
      "CEB",
      "CRK",
      "CGK",
      "DPS",
      "KTI",
      "SAI"
    ],
    "南亞": [
      "DEL",
      "BOM",
      "KTM",
      "CMB",
      "MLE",
      "BLR",
      "MAA",
      "HYD",
      "CCU",
      "COK",
      "DAC",
      "KHI",
      "ISB"
    ],
    "中東與土耳其": [
      "DXB",
      "AUH",
      "DOH",
      "IST",
      "SHJ",
      "MCT",
      "KWI",
      "AMM",
      "RUH",
      "JED",
      "DMM",
      "MED",
      "SAW",
      "ESB"
    ],
    "大洋洲": [
      "SYD",
      "WSI",
      "MEL",
      "BNE",
      "ADL",
      "PER",
      "AKL",
      "CHC",
      "ZQN",
      "NAN",
      "GUM",
      "SPN"
    ],
    "歐洲": [
      "LHR",
      "LGW",
      "CDG",
      "AMS",
      "FRA",
      "MUC",
      "ZRH",
      "VIE",
      "FCO",
      "MXP",
      "MAD",
      "BCN",
      "LIS",
      "ATH",
      "BUD",
      "CPH",
      "HEL",
      "ARN"
    ],
    "美國": [
      "HNL",
      "LAX",
      "SFO",
      "SJC",
      "ONT",
      "SAN",
      "SEA",
      "JFK",
      "LGA",
      "BOS",
      "IAD",
      "DCA",
      "ORD",
      "ATL",
      "MIA",
      "DFW",
      "IAH",
      "DEN",
      "PHX",
      "SLC",
      "LAS",
      "CLT",
      "PHL",
      "EWR"
    ],
    "加拿大": [
      "YVR",
      "YYZ",
      "YUL",
      "YYC"
    ],
    "墨西哥": [
      "MEX",
      "MTY",
      "TIJ"
    ],
    "中美洲": [
      "PTY",
      "GUA",
      "SAL",
      "SJO",
      "LIR",
      "SAP"
    ],
    "加勒比海": [
      "SJU",
      "PUJ",
      "SDQ",
      "MBJ",
      "KIN",
      "NAS",
      "AUA",
      "CUR",
      "BGI",
      "POS"
    ],
    "南美洲": [
      "BOG",
      "BAQ",
      "BGA",
      "MDE",
      "CTG",
      "CLO",
      "UIO",
      "GYE",
      "LIM",
      "CUZ",
      "SCL",
      "EZE",
      "AEP",
      "MVD",
      "ASU",
      "VVI",
      "GRU",
      "GIG",
      "BSB",
      "VCP"
    ],
    "非洲": [
      "CAI",
      "JNB",
      "CPT",
      "DUR",
      "PLZ",
      "GRJ",
      "ELS",
      "HLA",
      "BFN",
      "SSH",
      "HRG",
      "HBE",
      "LXR",
      "CMN",
      "RAK",
      "TNG",
      "AGA",
      "FEZ",
      "TUN",
      "NBO",
      "MBA",
      "ADD",
      "DAR",
      "JRO",
      "ZNZ",
      "KGL",
      "EBB",
      "SEZ",
      "MRU",
      "TNR",
      "ACC",
      "LOS",
      "ABV",
      "DLA",
      "WDH",
      "VFA",
      "LUN",
      "LVI",
      "HRE",
      "MPM",
      "GBE"
    ]
  },
  airports: {
    "TPE": [
      "台北桃園",
      "桃園國際機場 臺北 台灣 Taiwan Taipei Taoyuan"
    ],
    "TSA": [
      "台北松山",
      "台北松山 臺北松山 Songshan Taiwan Taipei 台灣"
    ],
    "KHH": [
      "高雄小港",
      "台灣 Taiwan Kaohsiung 高雄國際機場 小港"
    ],
    "HKG": [
      "香港",
      "赤鱲角 Hong Kong Chek Lap Kok"
    ],
    "MFM": [
      "澳門",
      "澳門 Macau Macao"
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
    ],
    "ICN": [
      "首爾仁川",
      "韓國 Seoul Incheon Korea"
    ],
    "GMP": [
      "首爾金浦",
      "韓國 South Korea Seoul Gimpo 金浦"
    ],
    "PUS": [
      "釜山金海",
      "韓國 South Korea Busan Gimhae"
    ],
    "CJU": [
      "濟州",
      "韓國 South Korea Jeju 濟州島"
    ],
    "PEK": [
      "北京首都",
      "中國 北京 Beijing Capital China"
    ],
    "PKX": [
      "北京大興",
      "中國 北京 Beijing Daxing China"
    ],
    "PVG": [
      "上海浦東",
      "中國 Shanghai Pudong China"
    ],
    "SHA": [
      "上海虹橋",
      "中國 上海 Shanghai Hongqiao China"
    ],
    "CAN": [
      "廣州白雲",
      "中國 廣州 Guangzhou Baiyun China"
    ],
    "SZX": [
      "深圳寶安",
      "中國 深圳 Shenzhen Baoan Bao'an China"
    ],
    "XMN": [
      "廈門高崎",
      "中國 廈門 Xiamen Gaoqi China"
    ],
    "HGH": [
      "杭州蕭山",
      "中國 杭州 Hangzhou Xiaoshan China"
    ],
    "TFU": [
      "成都天府",
      "中國 成都 Chengdu Tianfu China"
    ],
    "SIN": [
      "新加坡樟宜",
      "Singapore Changi"
    ],
    "BKK": [
      "曼谷蘇凡納布",
      "泰國 素萬那普 Bangkok Suvarnabhumi Thailand"
    ],
    "DMK": [
      "曼谷廊曼",
      "泰國 Thailand Bangkok Don Mueang Muang"
    ],
    "CNX": [
      "清邁",
      "泰國 Thailand Chiang Mai"
    ],
    "HKT": [
      "普吉島",
      "泰國 Thailand Phuket"
    ],
    "USM": [
      "蘇梅島",
      "泰國 Thailand Koh Samui"
    ],
    "KUL": [
      "吉隆坡",
      "馬來西亞 Kuala Lumpur Malaysia KLIA"
    ],
    "PEN": [
      "檳城",
      "馬來西亞 Malaysia Penang"
    ],
    "BKI": [
      "亞庇",
      "馬來西亞 Malaysia Sabah Kota Kinabalu 沙巴 哥打京那巴魯"
    ],
    "SGN": [
      "胡志明市新山一",
      "越南 西貢 Ho Chi Minh City Saigon Tan Son Nhat Vietnam"
    ],
    "HAN": [
      "河內內排",
      "越南 Hanoi Noi Bai Vietnam"
    ],
    "DAD": [
      "峴港",
      "越南 Vietnam Da Nang"
    ],
    "CXR": [
      "芽莊金蘭",
      "越南 Vietnam Nha Trang Cam Ranh"
    ],
    "PQC": [
      "富國島",
      "越南 Vietnam Phu Quoc"
    ],
    "MNL": [
      "馬尼拉",
      "菲律賓 Philippines Manila Ninoy Aquino NAIA"
    ],
    "CEB": [
      "宿霧",
      "菲律賓 Philippines Cebu Mactan"
    ],
    "CRK": [
      "克拉克",
      "菲律賓 Philippines Clark"
    ],
    "CGK": [
      "雅加達",
      "印尼 Indonesia Jakarta Soekarno Hatta 蘇卡諾哈達"
    ],
    "DPS": [
      "峇里島登巴薩",
      "印尼 Indonesia Denpasar Bali Ngurah Rai 巴里島"
    ],
    "KTI": [
      "金邊德崇",
      "柬埔寨 Cambodia Phnom Penh Techo"
    ],
    "SAI": [
      "暹粒",
      "柬埔寨 Cambodia Siem Reap Angkor 吳哥窟"
    ],
    "DEL": [
      "德里",
      "印度 India Delhi Indira Gandhi 新德里"
    ],
    "BOM": [
      "孟買",
      "印度 India Mumbai Bombay"
    ],
    "KTM": [
      "加德滿都",
      "尼泊爾 Nepal Kathmandu Tribhuvan"
    ],
    "CMB": [
      "可倫坡",
      "斯里蘭卡 Sri Lanka Colombo Bandaranaike"
    ],
    "MLE": [
      "馬列",
      "馬爾地夫 馬累 馬利 Maldives Male Malé Velana"
    ],
    "BLR": [
      "班加羅爾",
      "印度 India Bengaluru Bangalore Kempegowda 邦加羅爾"
    ],
    "MAA": [
      "清奈",
      "印度 India Chennai Madras 馬德拉斯"
    ],
    "HYD": [
      "海德拉巴",
      "印度 India Hyderabad Rajiv Gandhi"
    ],
    "CCU": [
      "加爾各答",
      "印度 India Kolkata Calcutta"
    ],
    "COK": [
      "柯枝",
      "印度 India Kochi Cochin 科欽"
    ],
    "DAC": [
      "達卡",
      "孟加拉 Bangladesh Dhaka Shahjalal"
    ],
    "KHI": [
      "喀拉蚩",
      "巴基斯坦 Pakistan Karachi Jinnah 卡拉奇"
    ],
    "ISB": [
      "伊斯蘭馬巴德",
      "巴基斯坦 Pakistan Islamabad 伊斯蘭堡"
    ],
    "DXB": [
      "杜拜",
      "阿拉伯聯合大公國 阿聯 UAE Dubai"
    ],
    "AUH": [
      "阿布達比",
      "阿拉伯聯合大公國 阿聯 UAE Abu Dhabi Zayed"
    ],
    "DOH": [
      "杜哈",
      "卡達 Qatar Doha Hamad 哈瑪德"
    ],
    "IST": [
      "伊斯坦堡",
      "土耳其 Turkey Türkiye Istanbul"
    ],
    "SHJ": [
      "沙迦",
      "阿拉伯聯合大公國 阿聯 UAE Sharjah"
    ],
    "MCT": [
      "馬斯喀特",
      "阿曼 Oman Muscat 馬斯開特 馬斯卡特"
    ],
    "KWI": [
      "科威特市",
      "科威特 Kuwait"
    ],
    "AMM": [
      "安曼",
      "約旦 Jordan Amman Queen Alia"
    ],
    "RUH": [
      "利雅德",
      "沙烏地阿拉伯 沙特 Saudi Arabia Riyadh King Khalid"
    ],
    "JED": [
      "吉達",
      "沙烏地阿拉伯 沙特 Saudi Arabia Jeddah King Abdulaziz"
    ],
    "DMM": [
      "達曼",
      "沙烏地阿拉伯 沙特 Saudi Arabia Dammam King Fahd"
    ],
    "MED": [
      "麥地那",
      "沙烏地阿拉伯 沙特 Saudi Arabia Medina Madinah"
    ],
    "SAW": [
      "伊斯坦堡薩比哈",
      "土耳其 Turkey Türkiye Istanbul Sabiha Gokcen Gökçen 格克琴"
    ],
    "ESB": [
      "安卡拉",
      "土耳其 Turkey Türkiye Ankara Esenboga Esenboğa"
    ],
    "SYD": [
      "雪梨",
      "澳洲 Australia Sydney Kingsford Smith 大洋洲 Oceania"
    ],
    "WSI": [
      "西雪梨",
      "澳洲 Australia Western Sydney Nancy-Bird Walton 大洋洲 Oceania"
    ],
    "MEL": [
      "墨爾本",
      "澳洲 Australia Melbourne Tullamarine 大洋洲 Oceania"
    ],
    "BNE": [
      "布里斯本",
      "澳洲 Australia Brisbane 大洋洲 Oceania"
    ],
    "ADL": [
      "阿得雷德",
      "阿德雷德 阿德萊德 澳洲 Australia Adelaide 大洋洲 Oceania"
    ],
    "PER": [
      "伯斯",
      "澳洲 Australia Perth 大洋洲 Oceania"
    ],
    "AKL": [
      "奧克蘭",
      "紐西蘭 New Zealand Auckland 大洋洲 Oceania"
    ],
    "CHC": [
      "基督城",
      "紐西蘭 New Zealand Christchurch 大洋洲 Oceania"
    ],
    "ZQN": [
      "皇后鎮",
      "紐西蘭 New Zealand Queenstown 大洋洲 Oceania"
    ],
    "NAN": [
      "楠迪",
      "斐濟 Fiji Nadi 大洋洲 Oceania"
    ],
    "GUM": [
      "關島",
      "美國 USA Guam Won Pat 大洋洲 Oceania"
    ],
    "SPN": [
      "塞班島",
      "北馬里亞納群島 美國 USA Saipan Northern Mariana Islands 大洋洲 Oceania"
    ],
    "LHR": [
      "倫敦希斯洛",
      "英國 London Heathrow UK"
    ],
    "LGW": [
      "倫敦蓋威克",
      "英國 UK London Gatwick"
    ],
    "CDG": [
      "巴黎戴高樂",
      "法國 France Paris Charles de Gaulle"
    ],
    "AMS": [
      "阿姆斯特丹史基浦",
      "荷蘭 Netherlands Amsterdam Schiphol"
    ],
    "FRA": [
      "法蘭克福",
      "德國 Frankfurt Germany"
    ],
    "MUC": [
      "慕尼黑",
      "德國 Germany Munich"
    ],
    "ZRH": [
      "蘇黎世",
      "瑞士 Switzerland Zurich Zürich"
    ],
    "VIE": [
      "維也納",
      "奧地利 Austria Vienna Schwechat"
    ],
    "FCO": [
      "羅馬菲烏米奇諾",
      "義大利 Italy Rome Leonardo da Vinci Fiumicino"
    ],
    "MXP": [
      "米蘭馬爾彭薩",
      "義大利 Italy Milan Malpensa"
    ],
    "MAD": [
      "馬德里",
      "西班牙 Spain Madrid Barajas"
    ],
    "BCN": [
      "巴塞隆納",
      "西班牙 Spain Barcelona El Prat"
    ],
    "LIS": [
      "里斯本",
      "葡萄牙 Portugal Lisbon"
    ],
    "ATH": [
      "雅典",
      "希臘 Greece Athens"
    ],
    "BUD": [
      "布達佩斯",
      "匈牙利 Hungary Budapest"
    ],
    "CPH": [
      "哥本哈根",
      "丹麥 Denmark Copenhagen Kastrup"
    ],
    "HEL": [
      "赫爾辛基",
      "芬蘭 Finland Helsinki Vantaa"
    ],
    "ARN": [
      "斯德哥爾摩阿蘭達",
      "瑞典 Sweden Stockholm Arlanda"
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
    "SJC": [
      "聖荷西（加州）",
      "美國 USA San Jose San José 矽谷"
    ],
    "ONT": [
      "安大略（加州）",
      "美國 USA Ontario California 加州"
    ],
    "SAN": [
      "聖地牙哥（加州）",
      "美國 USA San Diego California"
    ],
    "SEA": [
      "西雅圖塔科馬",
      "美國 USA Seattle Tacoma SeaTac"
    ],
    "JFK": [
      "紐約甘迺迪",
      "美國 New York Kennedy USA"
    ],
    "LGA": [
      "紐約拉瓜迪亞",
      "美國 USA New York LaGuardia"
    ],
    "BOS": [
      "波士頓",
      "美國 USA Boston Logan"
    ],
    "IAD": [
      "華盛頓杜勒斯",
      "美國 USA Washington Dulles"
    ],
    "DCA": [
      "華盛頓雷根",
      "美國 USA Washington Reagan National"
    ],
    "ORD": [
      "芝加哥歐海爾",
      "美國 USA Chicago O'Hare"
    ],
    "ATL": [
      "亞特蘭大",
      "美國 USA Atlanta Hartsfield Jackson"
    ],
    "MIA": [
      "邁阿密",
      "美國 USA Miami"
    ],
    "DFW": [
      "達拉斯沃斯堡",
      "美國 USA Dallas Fort Worth"
    ],
    "IAH": [
      "休士頓布希",
      "美國 USA Houston Bush"
    ],
    "DEN": [
      "丹佛",
      "美國 USA Denver"
    ],
    "PHX": [
      "鳳凰城",
      "美國 USA Phoenix Sky Harbor"
    ],
    "SLC": [
      "鹽湖城",
      "美國 USA Salt Lake City"
    ],
    "LAS": [
      "拉斯維加斯",
      "美國 USA Las Vegas Harry Reid"
    ],
    "CLT": [
      "夏洛特道格拉斯",
      "美國 USA Charlotte Douglas 夏洛特道葛拉斯"
    ],
    "PHL": [
      "費城",
      "美國 USA Philadelphia"
    ],
    "EWR": [
      "紐華克自由",
      "美國 USA Newark Liberty 紐瓦克 紐約 New York"
    ],
    "YVR": [
      "溫哥華",
      "加拿大 Canada Vancouver"
    ],
    "YYZ": [
      "多倫多皮爾遜",
      "加拿大 Canada Toronto Pearson"
    ],
    "YUL": [
      "蒙特婁特魯多",
      "加拿大 Canada Montreal Montréal Trudeau"
    ],
    "YYC": [
      "卡加利",
      "加拿大 Canada Calgary"
    ],
    "MEX": [
      "墨西哥城",
      "墨西哥 Mexico City"
    ],
    "MTY": [
      "蒙特雷",
      "墨西哥 Mexico Monterrey 蒙特瑞"
    ],
    "TIJ": [
      "蒂華納",
      "墨西哥 Mexico Tijuana"
    ],
    "PTY": [
      "巴拿馬城托庫門",
      "巴拿馬 Panama City Tocumen Panamá 中美洲"
    ],
    "GUA": [
      "瓜地馬拉市拉奧羅拉",
      "瓜地馬拉 Guatemala City La Aurora 中美洲"
    ],
    "SAL": [
      "聖薩爾瓦多",
      "薩爾瓦多 San Salvador El Salvador 中美洲"
    ],
    "SJO": [
      "聖荷西胡安聖瑪麗亞",
      "哥斯大黎加 San Jose San José Costa Rica Juan Santamaría 中美洲"
    ],
    "LIR": [
      "賴比瑞亞瓜納卡斯特",
      "哥斯大黎加 Liberia Daniel Oduber Guanacaste Costa Rica 中美洲"
    ],
    "SAP": [
      "聖佩德羅蘇拉",
      "宏都拉斯 Honduras San Pedro Sula Ramon Villeda Morales 中美洲"
    ],
    "SJU": [
      "聖胡安穆尼奧斯馬林",
      "波多黎各 Puerto Rico San Juan Luis Muñoz Marín 加勒比海"
    ],
    "PUJ": [
      "蓬塔卡納",
      "多明尼加共和國 Punta Cana Dominican Republic 加勒比海"
    ],
    "SDQ": [
      "聖多明哥美洲",
      "多明尼加共和國 Santo Domingo Las Americas Las Américas Dominican Republic 加勒比海"
    ],
    "MBJ": [
      "蒙特哥灣桑斯特",
      "牙買加 蒙特哥貝 Jamaica Montego Bay Sangster 加勒比海"
    ],
    "KIN": [
      "京斯敦諾曼曼利",
      "牙買加 金斯頓 Jamaica Kingston Norman Manley 加勒比海"
    ],
    "NAS": [
      "拿騷平德林",
      "巴哈馬 Nassau Lynden Pindling Bahamas 加勒比海"
    ],
    "AUA": [
      "阿魯巴貝婭特麗克斯女王",
      "Aruba Queen Beatrix Oranjestad 加勒比海"
    ],
    "CUR": [
      "古拉索哈托",
      "庫拉索 Curaçao Curacao Willemstad Hato 加勒比海"
    ],
    "BGI": [
      "布里奇敦格蘭特利亞當斯",
      "巴貝多 Bridgetown Barbados Grantley Adams 加勒比海"
    ],
    "POS": [
      "西班牙港皮亞科",
      "千里達及托巴哥 Port of Spain Piarco Trinidad Tobago 加勒比海"
    ],
    "BOG": [
      "波哥大埃爾多拉多",
      "哥倫比亞 Colombia Bogota Bogotá El Dorado 南美洲"
    ],
    "BAQ": [
      "巴蘭幾亞",
      "哥倫比亞 Colombia Barranquilla Ernesto Cortissoz 南美洲"
    ],
    "BGA": [
      "布卡拉曼加",
      "哥倫比亞 Colombia Bucaramanga Palonegro 南美洲"
    ],
    "MDE": [
      "麥德林何塞瑪麗亞科爾多瓦",
      "哥倫比亞 Colombia Medellin Medellín Jose Maria Cordova 南美洲"
    ],
    "CTG": [
      "卡塔赫納拉斐爾努涅斯",
      "哥倫比亞 Colombia Cartagena Rafael Nuñez 南美洲"
    ],
    "CLO": [
      "卡利阿方索博尼利亞",
      "哥倫比亞 Colombia Cali Alfonso Bonilla Aragon 南美洲"
    ],
    "UIO": [
      "基多蘇克雷元帥",
      "厄瓜多 Ecuador Quito Mariscal Sucre 南美洲"
    ],
    "GYE": [
      "瓜亞基爾何塞華金",
      "厄瓜多 Ecuador Guayaquil Jose Joaquin de Olmedo 南美洲"
    ],
    "LIM": [
      "利馬豪爾赫查維茲",
      "秘魯 Peru Lima Jorge Chavez Chávez 南美洲"
    ],
    "CUZ": [
      "庫斯科",
      "秘魯 Peru Cusco Cuzco Alejandro Velasco Astete 南美洲"
    ],
    "SCL": [
      "聖地牙哥（智利）",
      "智利 Santiago Chile Arturo Merino Benitez 南美洲"
    ],
    "EZE": [
      "布宜諾斯艾利斯埃塞薩",
      "阿根廷 Argentina Buenos Aires Ezeiza Ministro Pistarini 南美洲"
    ],
    "AEP": [
      "布宜諾斯艾利斯荷西紐貝瑞",
      "阿根廷 Argentina Buenos Aires Aeroparque Jorge Newbery 南美洲"
    ],
    "MVD": [
      "蒙特維多卡拉斯科",
      "烏拉圭 Montevideo Carrasco Uruguay 南美洲"
    ],
    "ASU": [
      "亞松森西爾維奧佩蒂羅西",
      "巴拉圭 Asuncion Asunción Paraguay Silvio Pettirossi 南美洲"
    ],
    "VVI": [
      "聖克魯斯維魯維魯",
      "玻利維亞 Santa Cruz Viru Viru Bolivia 南美洲"
    ],
    "GRU": [
      "聖保羅瓜魯尤斯",
      "巴西 Brazil Sao Paulo São Paulo Guarulhos 南美洲"
    ],
    "GIG": [
      "里約熱內盧加利昂",
      "巴西 Brazil Rio de Janeiro Galeao Galeão 南美洲"
    ],
    "BSB": [
      "巴西利亞",
      "巴西 Brazil Brasilia Brasília 南美洲"
    ],
    "VCP": [
      "坎皮納斯維拉科波斯",
      "巴西 Brazil Sao Paulo Campinas Viracopos 南美洲"
    ],
    "CAI": [
      "開羅",
      "埃及 Cairo Egypt 非洲"
    ],
    "JNB": [
      "約翰尼斯堡坦博",
      "南非 Johannesburg OR Tambo O.R. Tambo South Africa 非洲"
    ],
    "CPT": [
      "開普敦",
      "南非 Cape Town South Africa 非洲"
    ],
    "DUR": [
      "德班沙卡國王",
      "南非 Durban King Shaka South Africa 非洲"
    ],
    "PLZ": [
      "伊莉莎白港",
      "南非 Port Elizabeth Gqeberha Chief Dawid Stuurman South Africa 非洲"
    ],
    "GRJ": [
      "喬治",
      "南非 George South Africa 非洲"
    ],
    "ELS": [
      "東倫敦",
      "南非 East London King Phalo South Africa 非洲"
    ],
    "HLA": [
      "蘭塞利亞",
      "南非 Johannesburg Lanseria 約翰尼斯堡 South Africa 非洲"
    ],
    "BFN": [
      "布隆泉",
      "南非 Bloemfontein Bram Fischer South Africa 非洲"
    ],
    "SSH": [
      "沙姆沙伊赫",
      "埃及 Sharm el Sheikh Egypt 非洲"
    ],
    "HRG": [
      "赫爾格達",
      "埃及 Hurghada Egypt 紅海 非洲"
    ],
    "HBE": [
      "亞歷山卓博格阿拉伯",
      "埃及 Alexandria Borg El Arab Egypt 亞歷山大 非洲"
    ],
    "LXR": [
      "路克索",
      "埃及 Luxor Egypt 盧克索 非洲"
    ],
    "CMN": [
      "卡薩布蘭卡穆罕默德五世",
      "摩洛哥 Casablanca Mohammed V Morocco 非洲"
    ],
    "RAK": [
      "馬拉喀什梅納拉",
      "摩洛哥 Marrakech Marrakesh Menara Morocco 非洲"
    ],
    "TNG": [
      "丹吉爾",
      "摩洛哥 Tangier Tanger Morocco 非洲"
    ],
    "AGA": [
      "阿加迪爾",
      "摩洛哥 Agadir Morocco 非洲"
    ],
    "FEZ": [
      "非斯",
      "摩洛哥 Fes Fez Morocco 非洲"
    ],
    "TUN": [
      "突尼斯迦太基",
      "突尼西亞 Tunis Carthage Tunisia 非洲"
    ],
    "NBO": [
      "奈洛比喬莫肯亞塔",
      "肯亞 Nairobi Jomo Kenyatta Kenya 內羅畢 非洲"
    ],
    "MBA": [
      "蒙巴薩莫伊",
      "肯亞 Mombasa Moi Kenya 非洲"
    ],
    "ADD": [
      "阿迪斯阿貝巴博萊",
      "衣索比亞 Addis Ababa Bole Ethiopia 阿迪斯阿巴巴 非洲"
    ],
    "DAR": [
      "三蘭港尼雷爾",
      "坦尚尼亞 Dar es Salaam Julius Nyerere Tanzania 達累斯薩拉姆 非洲"
    ],
    "JRO": [
      "吉力馬札羅",
      "坦尚尼亞 Kilimanjaro Tanzania 乞力馬扎羅 非洲"
    ],
    "ZNZ": [
      "桑吉巴",
      "坦尚尼亞 Zanzibar Abeid Amani Karume Tanzania 尚吉巴 非洲"
    ],
    "KGL": [
      "吉佳利",
      "盧安達 Kigali Rwanda 基加利 非洲"
    ],
    "EBB": [
      "恩德培",
      "烏干達 Entebbe Kampala Uganda 坎帕拉 非洲"
    ],
    "SEZ": [
      "塞席爾馬埃島",
      "塞席爾 Seychelles Mahé Mahe Island Victoria 非洲"
    ],
    "MRU": [
      "模里西斯西沃薩古爾拉姆古蘭",
      "模里西斯 Mauritius Sir Seewoosagur Ramgoolam 非洲"
    ],
    "TNR": [
      "安塔那那利佛伊瓦圖",
      "馬達加斯加 Antananarivo Ivato Madagascar 非洲"
    ],
    "ACC": [
      "阿克拉科托卡",
      "迦納 Accra Kotoka Ghana 非洲"
    ],
    "LOS": [
      "拉哥斯穆爾塔拉穆罕默德",
      "奈及利亞 Lagos Murtala Muhammed Nigeria 非洲"
    ],
    "ABV": [
      "阿布加阿齊基韋",
      "奈及利亞 Abuja Nnamdi Azikiwe Nigeria 非洲"
    ],
    "DLA": [
      "杜阿拉",
      "喀麥隆 Douala Cameroon 非洲"
    ],
    "WDH": [
      "溫荷克霍齊亞庫塔科",
      "納米比亞 Windhoek Hosea Kutako Namibia 溫得和克 非洲"
    ],
    "VFA": [
      "維多利亞瀑布",
      "辛巴威 Victoria Falls Zimbabwe 非洲"
    ],
    "LUN": [
      "路沙卡肯尼斯卡翁達",
      "尚比亞 Lusaka Kenneth Kaunda Zambia 盧薩卡 非洲"
    ],
    "LVI": [
      "李文斯頓",
      "尚比亞 Livingstone Harry Mwanga Nkumbula Zambia 維多利亞瀑布 非洲"
    ],
    "HRE": [
      "哈拉雷穆加比",
      "辛巴威 Harare Robert Mugabe Zimbabwe 非洲"
    ],
    "MPM": [
      "馬布多",
      "莫三比克 Maputo Mozambique 馬普托 非洲"
    ],
    "GBE": [
      "嘉柏隆里",
      "波札那 Gaborone Sir Seretse Khama Botswana 哈博羅內 非洲"
    ]
  },
  links: {
    "hnd.ppPremium": "https://www.prioritypass.com/en-GB/lounges/japan/haneda/hnd20-power-lounge-premium",
    "hnd.ppNodoka": "https://www.prioritypass.com/zh-Hant-TW/lounges/japan/haneda/hnd22-airport-cafe-lounge-nodoka",
    "hnd.nodokaOps": "https://aprecio.jp/hanedanodoka/",
    "ax.jade": "https://www.plazapremiumlounge.com/en-uk/find/china-regions/taiwan/taipei/taiwan-taoyuan-international-airport/international-departures-terminal-one-zone-c",
    "ax.blossom": "https://www.plazapremiumlounge.com/en-uk/find/china-regions/taiwan/taipei/taiwan-taoyuan-international-airport/international-departures-terminal-one-zone-d",
    "ax.crest": "https://www.plazapremiumlounge.com/en-uk/find/china-regions/taiwan/taipei/taiwan-taoyuan-international-airport/international-departures-terminal-two-zone-a-one",
    "pp.SYDarr": "https://www.prioritypass.com/en-GB/lounges/australia/sydney-kingsford-smith/syd19-plaza-premium-lounge-international-arrivals",
    "ax.sydArr": "https://www.plazapremiumlounge.com/en-uk/find/asia/australia/sydney/sydney-airport/international-arrivals-terminal-one",
    "ax.seaAirport": "https://www.delta.com/us/en/delta-sky-club/locations?airportCode=SEA",
    "ax.laxAirport": "https://www.delta.com/global/en/airports/united-states/los-angeles-sky-club-airport-map",
    "ax.hndAirport": "https://www.delta.com/gb/en/delta-sky-club/locations",
    "ax.phxT3": "https://escapelounges.com/us/airport-lounges/phoenix/terminal-3/",
    "ax.phxT4": "https://escapelounges.com/us/airport-lounges/phoenix/terminal-4/",
    "ax.khhPP": "https://www.prioritypass.com/zh-Hant-TW/lounges/taiwan-region/kaohsiung-international",
    "ax.rmqPP": "https://www.prioritypass.com/zh-Hant-TW/lounges/taiwan-region/taichung-taichung-ching-chuan-kang",
    "ax.rankTW": "https://www.cardu.com.tw/rank/cardrank.php?19",
    "ax.reportTW": "https://www.retonkao.com/2024/01/26/latest-annual-benefits-of-taiwan-american-express-black-card-2024/",
    "ax.aurora": "https://www.finavia.fi/en/airports/helsinki-airport/lounges/plaza-premium-lounge-aurora",
    "ax.lumi": "https://www.finavia.fi/en/airports/helsinki-airport/lounges/plaza-premium-lounge-lumi",
    "ax.helHours": "https://www.plazapremiumlounge.com/en-uk/find/europe/finland/helsinki",
    "ax.opMFM": "https://www.plazapremiumlounge.com/en-uk/find/china-regions/macau/macau",
    "ax.opCRK": "https://www.plazapremiumlounge.com/en-uk/find/asia/philippines/clark/clark-international-airport/departures-terminal-two",
    "ax.opYVR": "https://www.plazapremiumlounge.com/en-uk/find/americas/canada/vancouver",
    "ax.opYYZ": "https://www.plazapremiumlounge.com/en-uk/find/americas/canada/toronto",
    "ax.twglobal": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card",
    "ax.lhEnd": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/MUC/Lufthansa-Senator-Lounge-Non-Schengen--Terminal-2-Satellitengeb-ude-OxKAHufGCC/",
    "ax.directory": "https://www.americanexpress.com/en-us/travel/lounges/centurion-network/",
    "ax.lasLaunch": "https://www.americanexpress.com/en-us/newsroom/travel-dining-experiences/american-express-opens-first-ever-sidecar-by-the-centurion-lounge/",
    "ax.growth": "https://www.americanexpress.com/en-us/newsroom/travel-dining-experiences/with-32-locations-and-growing-american-express-expands-its-indu/",
    "ax.clt": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/CLT/-The-Centurion-Lounge--D-E-cp2FkCMVBa/",
    "ax.cltSide": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/CLT/Sidecar-by-the-Centurion-Lounge--A--Ad9GI9SxY0/",
    "ax.cltSyear": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/CLT/Sidecar-by-the-Centurion-Lounge-Coming-Soon-Main-Terminal-Concourse-A-Ad9GI9SxY0/",
    "ax.lasInfo": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/LAS/Sidecar-by-the-Centurion-Lounge-Concourse-D-MRDikR6Vki/",
    "ax.del": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/DEL/-The-Centurion-Lounge---3--9I3BrxTcBc/",
    "ax.eze": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/EZE/The-Centurion-Lounge-Terminal-B-dTfz4sSqSd/",
    "ax.mex10": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/MEX/-The-Centurion-Lounge-1--BS5dOzTIjp/",
    "ax.mex17": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/MEX/-The-Centurion-Lounge--1--HfBUdhq7Bj/",
    "ax.mex23": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/MEX/Centurion-Club---Sala-F1-1--Q0JDcQDRXY",
    "ax.mex2": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/MEX/the-centurion-lounge-terminal2-DrKej2DZbr/",
    "ax.mtyA": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/MTY/Centurion-Club-A--T8Viw5oqRf/",
    "ax.mtyB": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/MTY/american-express-centurion-club-terminalb-3Yk8TT805n",
    "ax.mexRules": "https://www.americanexpress.com/mx/beneficios/centurion-lounge.html",
    "ax.evaglobal": "https://www.americanexpress.com/tw/campaigns/eva-platinum/rewards.html",
    "ax.pontus": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/ARN/American-Express-Lounge-by-Pontus-Frithiof-Terminal-5-wuF8H1KrZa/",
    "ax.arnLocal": "https://www.americanexpress.com/content/dam/amex/se/documents/code-of-conduct-centurion.pdf#page=1",
    "ax.arnPlat": "https://www.americanexpress.com/content/dam/amex/se/documents/amex-pop-up-lounge-tcs-platinum.pdf#page=1",
    "ax.bomClosed": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/BOM/the-american-express-lounge-terminal-2-domestic-FvydWly2vt/",
    "ax.phlClosed": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/PHL/The-Centurion-Lounge-Terminal-A-Ovest-BAUofPQyQa/",
    "ax.lhr5": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/LHR/The-Centurion-Lounge-Coming-Soon-Terminal-5-39XVJXOrjx/",
    "ax.ewr": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/EWR/The-Centurion-Lounge-Coming-Soon-Terminal-A-mZHEN5cwFZ/",
    "ax.bos": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/BOS/The-Centurion-Lounge-Coming-Soon-Terminal-C--z9si3QcopB/",
    "ax.ppl": "https://www.plazapremiumlounge.com/en-uk/americanexpress",
    "ax.cltTime": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/CLT/The-Centurion-Lounge-Main-Terminal-Concourse-D-E-cp2FkCMVBa/",
    "ax.centurion": "https://www.americanexpress.com/en-us/travel/lounges/centurion-network/access/",
    "ax.australia": "https://www.americanexpress.com/en-au/credit-cards/membership-benefits/travel/airport-lounges/the-centurion-lounge/",
    "ax.platinum": "https://www.americanexpress.com/zh-tw/benefits/travel/the-platinum-card/",
    "ax.eva": "https://www.evaair.com/zh-tw/infinity-mileagelands/member-special-offers/co-brand-cards/2021-01-01-americanexpress-promotion-card.html",
    "ax.evatw": "https://www.americanexpress.com/zh-tw/benefits/the-platinum-card/termsandconditions-evaplat/",
    "ax.escape": "https://escapelounges.com/us/access/",
    "ax.delta": "https://www.delta.com/us/en/delta-sky-club/access",
    "ax.taipei": "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/worldwide-airports/?countryCode=TPE",
    "ax.kaohsiung": "https://www.evaair.com/zh-tw/fly-prepare/at-the-airport/worldwide-airports/?countryCode=KHH",
    "ax.phoenix": "https://www.skyharbor.com/at-the-airport/amenities/airport-lounges/",
    "ax.phxtime": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/PHX/The-Centurion-Lounge-A-rogare-4-elNaV6OF3f/",
    "ax.sydtime": "https://www.americanexpress.com/en-au/credit-cards/membership-benefits/travel/airport-lounges/the-centurion-lounge/sydney/index.html",
    "ax.amstime": "https://www.americanexpress.com/en-us/newsroom/travel-dining-experiences/american-express-expands-its-global-lounge-collection-with-new/",
    "ax.lasTime": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/LAS/Sidecar-by-the-Centurion-Concourse-D-MRDikR6Vki/",
    "ax.phx": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/PHX/-The-Centurion-Lounge--4-elNaV6OF3f/",
    "ax.phx3": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/PHX/escape-lounges-the-centurion-studio-partner-terminal-3-nUdpL45s19/",
    "ax.phx4": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/PHX/escape-lounge-terminal-4-tjoOEVpBVD/",
    "ax.las": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/LAS/Sidecar-by-the-Centurion-Concourse-D-MRDikR6Vki/",
    "ax.ams": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/AMS/The-Centurion-Lounge-Main-Terminal-JIw6B8onvm/",
    "ax.syd": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/SYD/The-Centurion-Lounge-1--NzK3EJi2uS/",
    "ax.hndDL": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/HND/Delta-Sky-Club--3-BznGO3bkrd/",
    "ax.laxDL": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/LAX/Delta-Sky-Club-3--WGr0qFHejX/",
    "ax.sea1DL": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/SEA/delta-air-lines-delta-sky-club-concourse-a-ZqCfgThylg/",
    "ax.sea11DL": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/SEA/Delta-Sky-Club-Porte-11-Hall-de-gare-A-b5SwQ7bzBz/",
    "ax.hndDLtime": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/HND/Delta-Sky-Club-Terminal-3-BznGO3bkrd/",
    "ax.laxDLtime": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/LAX/Delta-Sky-Club-Terminal-3-WGr0qFHejX/",
    "ax.sea1DLtime": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/SEA/Delta-Sky-Club-Gate-1-A-Concourse-ZqCfgThylg/",
    "ax.sea11DLtime": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/SEA/Delta-Sky-Club-Gate-11-A-Concourse-b5SwQ7bzBz/",
    "ax.ppMFM": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/MFM/Plaza-Premium-Lounge-Terminal-principal-u4J6FxcDf1/",
    "ax.ppPEN": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/PEN/Plaza-Premium-Lounge-International-Departures--International-Terminal-kKIuOGAE0z/",
    "ax.ppCRK": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/CRK/Plaza-Premium-Lounge--2--2nBN9Bh4hJ/",
    "ax.ppCGK": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/CGK/Saphire---Plaza-Premium-Lounge-Terminal-3-Voli-internazionali-QVSuSMMWo3/",
    "ax.ppKTI": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/KTI/Plaza-Premium-Lounge-International-Terminal-l5kRCgQNVQ/",
    "ax.ppSYD": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/SYD/Plaza-Premium-Lounge-1--qGCFPxNNRd/",
    "ax.ppSYD1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/SYD/Plaza-Premium-Lounge--1--wQI2s1NHNm/",
    "ax.ppHEL": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/HEL/Plaza-Premium-Lounge-Terminal-Principale-Voli-non-Schengen-hEshYvRGVB/",
    "ax.ppYVR": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/YVR/Plaza-Premium-Lounge-partenze-internazionali--Terminal-internazionale-WrjacJPkij",
    "ax.ppYYZ": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/YYZ/Plaza-Premium-Lounge-A-rogare-3-vols-internationaux-hors-tats-Unis--O3yLc1vU2M/",
    "ax.ppCAI2": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/CAI/CAC-Lounge-by-Plaza-Premium-Lounge-EAS-Terminal-3-rvq7Fh2qMB/",
    "ax.hrYVR": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/YVR/Plaza-Premium-Lounge-International-Terminal-Non-USA--WrjacJPkij/",
    "ax.hrYYZ": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/YYZ/Plaza-Premium-Lounge-Terminal-3-International-Non-USA--O3yLc1vU2M/",
    "ax.hrMFM": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/MFM/Plaza-Premium-Lounge-Main-Terminal-u4J6FxcDf1/",
    "ax.hrCRK": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/CRK/Plaza-Premium-Lounge-Terminal-2-International-2nBN9Bh4hJ/",
    "JFKtime.0": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/JFK/The-Centurion-Lounge-Terminal-4-ErTeaB28Ky/",
    "LAXtime.1": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/LAX/the-centurion-lounge-internationales-terminal-4ZPl4dXooC/",
    "LHRtime.0": "https://www.americanexpress.com/en-us/travel/lounges/the-platinum-card/LHR/the-centurion-lounge-terminal-3-OhxqTRVf9E/",
    "at.1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/terms",
    "ax.1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/TPE/plaza-premium-lounge-zone-d-terminal1-XyCFK46AgL/",
    "ax.2": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/TPE/Plaza-Premium-Lounge-Zone-C-Terminal-1-d4kGDtc1jE/",
    "ax.3": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/TPE/Plaza-Premium-Lounge-Zona-A--Terminal-2-CPdHUIZgk5/",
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
    "itmos.1": "https://www.osaka-airport.co.jp/en/lounge/lounge-osaka",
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
    "kixno.0": "https://www.kansai-airport.or.jp/spot/18446",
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
    "ops.0": "https://www.plazapremiumlounge.com/en-uk/find/china-regions/Taiwan/Taipei",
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
    "tp.2": "https://www.prioritypass.com/zh-Hant-TW/lounges/taiwan-region/taiwan-taoyuan-international/tpe9-oriental-club-lounge",
    "ukbos.0": "https://www.kairport.co.jp/tw/service/lounge/lounge-kobe",
    "vc6.1": "https://www.visa.com.tw/support.html",
    "dp.KHH": "https://en.dragonpass.com.cn/lounge/4178605",
    "KHH.airport": "https://www.kia.gov.tw/FACNSER-service.html",
    "pp.GMP0": "https://www.prioritypass.com/en-GB/lounges/south-korea/gimpo-international/gmp4-sky-hub-lounge",
    "mc.GMP0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GMP4",
    "dp.GMP0": "https://en.dragonpass.com.cn/lounge/372631",
    "pp.PUS0": "https://www.prioritypass.com/en-GB/lounges/south-korea/gimhae-international/pus4-sky-hub-lounge",
    "mc.PUS0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PUS4",
    "pp.PUS1": "https://www.prioritypass.com/en-GB/lounges/south-korea/gimhae-international/pus6-n-sky-hub-lounge",
    "mc.PUS1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PUS6",
    "pp.CJU0": "https://www.prioritypass.com/en-GB/lounges/south-korea/jeju-international/cju-korean-air-lounge",
    "pp.ICN10": "https://www.prioritypass.com/en-GB/lounges/south-korea/incheon-international/icn13-matina",
    "mc.ICN10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ICN13",
    "dp.ICN2": "https://en.dragonpass.com.cn/lounge/359240",
    "pp.ICN13": "https://www.prioritypass.com/en-GB/lounges/south-korea/incheon-international/icn14-sky-hub-lounge",
    "mc.ICN13": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ICN14",
    "dp.ICN3": "https://en.dragonpass.com.cn/lounge/372635",
    "pp.ICN14": "https://www.prioritypass.com/en-GB/lounges/south-korea/incheon-international/icn18-sky-hub-lounge",
    "mc.ICN14": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ICN18",
    "pp.MFM0": "https://www.prioritypass.com/en-GB/lounges/macau/macau-international/mfm2-plaza-premium-lounge",
    "mc.MFM0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MFM2",
    "dp.MFM0": "https://en.dragonpass.com.cn/lounge/101473",
    "pp.HKG0": "https://www.prioritypass.com/en-GB/lounges/hong-kong/hong-kong-international-chek-lap-kok/hkg18-kyra-lounge",
    "mc.HKG0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HKG18",
    "pp.CAN0": "https://www.prioritypass.com/en-GB/lounges/china/guangzhou-baiyun-international/can8-premium-lounge",
    "mc.CAN0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CAN8",
    "pp.CAN4": "https://www.prioritypass.com/en-GB/lounges/china/guangzhou-baiyun-international/can32-lounge-l35",
    "mc.CAN4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CAN32",
    "pp.PEK1": "https://www.prioritypass.com/en-GB/lounges/china/beijing-capital-international/pek5-bgs-premier-lounge",
    "mc.PEK1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PEK5",
    "pp.PEK0": "https://www.prioritypass.com/en-GB/lounges/china/beijing-capital-international/pek4-bgs-premier-lounge",
    "mc.PEK0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PEK4",
    "pp.PKX2": "https://www.prioritypass.com/en-GB/lounges/china/beijing-daxing-international/pkx-east-pacific-passenger-lounge",
    "mc.PKX2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PKX",
    "pp.SHA0": "https://www.prioritypass.com/en-GB/lounges/china/shanghai-hongqiao-international/sha13-china-eastern-v01-international-lounge",
    "mc.SHA0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SHA13",
    "pp.SHA2": "https://www.prioritypass.com/en-GB/lounges/china/shanghai-hongqiao-international/sha4-vip-lounge-v03",
    "mc.SHA2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SHA4",
    "pp.SZX0": "https://www.prioritypass.com/en-GB/lounges/china/shenzhen-baoan-international/szx7-international-guest-lounge",
    "mc.SZX0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SZX7",
    "pp.XMN1": "https://www.prioritypass.com/en-GB/lounges/china/xiamen-gaoqi-international/xmn-first-class-lounge-7",
    "mc.XMN1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=XMN",
    "pp.TFU3": "https://www.prioritypass.com/en-GB/lounges/china/chengdu-tianfu-international/tfu2-china-eastern-airlines-lounge",
    "mc.TFU3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TFU2",
    "pp.HGH1": "https://www.prioritypass.com/en-GB/lounges/china/hangzhou-xiaoshan-international/hgh10-vip-lounge",
    "mc.HGH1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HGH10",
    "pp.HGH2": "https://www.prioritypass.com/en-GB/lounges/china/hangzhou-xiaoshan-international/hgh11-vip-lounge-26",
    "mc.HGH2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HGH11",
    "pp.DMK0": "https://www.prioritypass.com/en-GB/lounges/thailand/don-mueang-international/dmk3-miracle-lounge",
    "mc.DMK0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DMK3",
    "pp.CNX1": "https://www.prioritypass.com/zh-Hant-TW/lounges/thailand/chiang-mai-intl/cnx-the-coral-executive-lounge",
    "mc.CNX1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CNX",
    "pp.HKT0": "https://www.prioritypass.com/en-GB/lounges/thailand/phuket-international/hkt2-the-coral-executive-lounge",
    "mc.HKT0": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=HKT2",
    "dp.HKT0": "https://en.dragonpass.com.cn/lounge/8801",
    "pp.HKT3": "https://www.prioritypass.com/en-GB/lounges/thailand/phuket-international/hkt4-coral-premium-departure-lounge",
    "mc.HKT3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HKT4",
    "pp.USM0": "https://www.prioritypass.com/en-GB/lounges/thailand/samui/usm-blue-ribbon-club-lounge",
    "mc.USM0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=USM",
    "pp.DAD3": "https://www.prioritypass.com/en-GB/lounges/vietnam/da-nang-international/dad3-sh-premium-lounge-da-nang",
    "mc.DAD3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DAD3",
    "pp.DAD4": "https://www.prioritypass.com/zh-Hant-TW/lounges/vietnam/da-nang-international/dad-cip-orchid-lounge",
    "mc.DAD4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DAD",
    "dp.DAD": "https://en.dragonpass.com.cn/lounge/398315",
    "pp.CXR0": "https://www.prioritypass.com/en-GB/lounges/vietnam/nha-trang-cam-rahn-international/cxr4-sh-premium-lounge-cam-ranh",
    "mc.CXR0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CXR4",
    "pp.CXR2": "https://www.prioritypass.com/en-GB/lounges/vietnam/nha-trang-cam-rahn-international/cxr1-sun-coast-lounge",
    "mc.CXR2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CXR1",
    "pp.PQC1": "https://www.prioritypass.com/en-GB/lounges/vietnam/phu-quoc-international/pqc1-the-sens-leisure-lounge",
    "mc.PQC1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PQC1",
    "pp.PQC7": "https://www.prioritypass.com/en-GB/lounges/vietnam/phu-quoc-international/pqc-sh-premium-lounge-phu-quoc-1",
    "mc.PQC7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PQC",
    "pp.SGN0": "https://www.prioritypass.com/en-GB/lounges/vietnam/tan-son-nhat-international/sgn4-jasmine-halal-lounge",
    "mc.SGN0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SGN4",
    "pp.MNL0": "https://www.prioritypass.com/en-GB/lounges/philippines/ninoy-aquino-international/mnl1-pagss-premium-lounge",
    "dp.MNL0": "https://en.dragonpass.com.cn/lounge/101886",
    "pp.MNL11": "https://www.prioritypass.com/ko-KR/lounges/philippines/ninoy-aquino-international/mnl10-pagss-lounge",
    "mc.MNL11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MNL10",
    "pp.CEB1": "https://www.prioritypass.com/en-GB/lounges/philippines/cebu-mactan-intl/ceb1-plaza-premium-lounge",
    "mc.CEB1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CEB1",
    "pp.CEB0": "https://www.prioritypass.com/en-GB/lounges/philippines/cebu-mactan-intl/ceb-plaza-premium-lounge",
    "mc.CEB0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CEB",
    "pp.CRK0": "https://www.prioritypass.com/en-GB/lounges/philippines/clark-international/crk2-plaza-premium-lounge",
    "mc.CRK0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CRK2",
    "pp.PEN1": "https://www.prioritypass.com/en-GB/lounges/malaysia/penang-international/pen1-plaza-premium-lounge-international-departures",
    "mc.PEN1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PEN1",
    "pp.PEN6": "https://www.prioritypass.com/en-GB/lounges/malaysia/penang-international/pen-plaza-premium-lounge-domestic-departures",
    "mc.PEN6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PEN",
    "pp.BKI1": "https://www.prioritypass.com/en-GB/lounges/malaysia/kota-kinabalu-international/bki3-travel-club-lounge",
    "mc.BKI1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKI3",
    "pp.BKI3": "https://www.prioritypass.com/en-GB/lounges/malaysia/kota-kinabalu-international/bki2-travel-club-lounge",
    "mc.BKI3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKI2",
    "pp.CGK0": "https://www.prioritypass.com/en-GB/lounges/indonesia/jakarta-soekarno-hatta-intl/cgk15-saphire-lounge",
    "mc.CGK0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CGK15",
    "dp.CGK0": "https://en.dragonpass.com.cn/lounge/399558",
    "pp.CGK1": "https://www.prioritypass.com/en-GB/lounges/indonesia/jakarta-soekarno-hatta-intl/cgk16-saphire-plaza-premium-lounge",
    "mc.CGK1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CGK16",
    "pp.DPS2": "https://www.prioritypass.com/en-GB/lounges/indonesia/ngurah-rai-international/dps9-concordia-lounge",
    "mc.DPS2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DPS9",
    "pp.KTI0": "https://www.prioritypass.com/en-GB/lounges/cambodia/techo-international/kti-plaza-premium-lounge",
    "mc.KTI0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KTI",
    "pp.SAI0": "https://www.prioritypass.com/en-GB/lounges/cambodia/siem-reap-international/sai-angkor-lounge",
    "mc.SAI0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SAI",
    "pp.DEL0": "https://www.prioritypass.com/en-GB/lounges/india/indira-gandhi-international/del15-encalm-lounge",
    "mc.DEL0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DEL15",
    "pp.DEL4": "https://www.prioritypass.com/en-GB/lounges/india/indira-gandhi-international/del20-encalm-lounge-del-arrivals",
    "mc.DEL4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DEL20",
    "pp.BOM1": "https://www.prioritypass.com/en-GB/lounges/india/chhatrapati-shivaji-international/bom20-adani-lounge-east",
    "mc.BOM1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BOM20",
    "pp.MLE6": "https://www.prioritypass.com/en-GB/lounges/maldives/ibrahim-nasir-international/mle2-moonimaa-lounge",
    "mc.MLE6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MLE2",
    "pp.MLE1": "https://www.prioritypass.com/en-GB/lounges/maldives/ibrahim-nasir-international/mle4-huvandhumaa-lounge-new-seaplane-terminal",
    "mc.MLE1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MLE4",
    "pp.CMB0": "https://www.prioritypass.com/en-GB/lounges/sri-lanka/colombo-bandaranaike-intl/cmb-palm-strip-lounge",
    "mc.CMB0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CMB",
    "pp.KTM0": "https://www.prioritypass.com/en-GB/lounges/nepal/tribhuvan-international/ktm-executive-lounge",
    "mc.KTM0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KTM",
    "pp.DXB11": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/dubai-international/dxb10-skyteam-lounge",
    "mc.DXB11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=dxb10",
    "pp.DXB0": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/dubai-international/dxb4-marhaba-lounge",
    "mc.DXB0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DXB4",
    "pp.AUH0": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/abu-dhabi-international/auh12-pearl-lounge",
    "mc.AUH0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=AUH12",
    "pp.DOH10": "https://www.prioritypass.com/en-GB/lounges/qatar/hamad-international/doh2-al-maha-lounge-south-node",
    "mc.DOH10": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=DOH2",
    "pp.DOH0": "https://www.prioritypass.com/en-GB/lounges/qatar/hamad-international/doh6-al-maha-lounge-north-node",
    "mc.DOH0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DOH6",
    "pp.DOH13": "https://www.prioritypass.com/en-GB/lounges/qatar/hamad-international/doh7-al-maha-lounge-southeast",
    "mc.DOH13": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DOH7",
    "pp.IST0": "https://www.prioritypass.com/en-GB/lounges/turkey/istanbul/ist9-iga-lounge-international",
    "mc.IST0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ist9",
    "pp.SYD0": "https://www.prioritypass.com/en-GB/lounges/australia/sydney-kingsford-smith/syd18-plaza-premium-lounge-international-departures",
    "mc.SYD0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SYD18",
    "dp.SYD": "https://en.dragonpass.com.cn/lounge/433297",
    "pp.MEL0": "https://www.prioritypass.com/en-GB/lounges/australia/melbourne/mel8-marhaba-lounge",
    "mc.MEL0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MEL8",
    "dp.MEL1": "https://en.dragonpass.com.cn/lounge/432062",
    "pp.BNE0": "https://www.prioritypass.com/en-GB/lounges/australia/brisbane/bne11-escape-lounges",
    "mc.BNE0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BNE11",
    "pp.PER1": "https://www.prioritypass.com/en-GB/lounges/australia/perth/per2-international-aspire-lounge",
    "mc.PER1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PER2",
    "pp.AKL0": "https://www.prioritypass.com/en-GB/lounges/new-zealand/auckland/akl-strata-lounge",
    "mc.AKL0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=AKL",
    "dp.AKL0": "https://en.dragonpass.com.cn/lounge/101159",
    "pp.CHC0": "https://www.prioritypass.com/en-GB/lounges/new-zealand/christchurch-intl/chc-manaia-lounge",
    "pp.GUM0": "https://www.prioritypass.com/zh-Hant-TW/lounges/guam/antonio-b-won-pat-international-guam-intl/gum2-sagan-bisita",
    "mc.GUM0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GUM2",
    "pp.LHR11": "https://www.prioritypass.com/en-GB/lounges/united-kingdom/heathrow/lhr25-no1-lounge-heathrow",
    "mc.LHR11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LHR25",
    "dp.LHR0": "https://en.dragonpass.com.cn/lounge/101061",
    "pp.LHR12": "https://www.prioritypass.com/en-GB/lounges/united-kingdom/heathrow/lhr35-plaza-premium-lounge",
    "mc.LHR12": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LHR35",
    "pp.LGW0": "https://www.prioritypass.com/en-GB/lounges/united-kingdom/gatwick/lgw14-club-aspire-lounge",
    "mc.LGW0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LGW14",
    "pp.CDG0": "https://www.prioritypass.com/en-GB/lounges/france/paris-charles-de-gaulle/cdg8-yotelair-paris-charles-de-gaulle",
    "mc.CDG0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CDG8",
    "dp.CDG": "https://en.dragonpass.com.cn/lounge/478698",
    "pp.AMS0": "https://www.prioritypass.com/en-GB/lounges/netherlands/amsterdam-schiphol/ams2-aspire-lounge-no-26",
    "mc.AMS0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=AMS2",
    "dp.AMS0": "https://en.dragonpass.com.cn/lounge/101118",
    "pp.AMS10": "https://www.prioritypass.com/zh-Hant-TW/lounges/netherlands/amsterdam-schiphol/ams-aspire-lounge-no-41",
    "mc.AMS10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ams",
    "dp.AMS1": "https://en.dragonpass.com.cn/lounge/101119",
    "pp.FCO0": "https://www.prioritypass.com/en-GB/lounges/italy/leonardo-da-vinci-fiumicino/fco2-plaza-premium-lounge",
    "mc.FCO0": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=FCO2",
    "pp.MXP1": "https://www.prioritypass.com/en-GB/lounges/italy/milan-malpensa/milp-pergolesi-classic-lounge",
    "mc.MXP1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MILP",
    "pp.MUC0": "https://www.prioritypass.com/en-GB/lounges/germany/munich/muc2-airport-lounge-world",
    "mc.MUC0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MUC2",
    "pp.ZRH0": "https://www.prioritypass.com/en-GB/lounges/switzerland/zurich/zrh1-aspire-lounge",
    "mc.ZRH0": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=ZRH1",
    "pp.VIE0": "https://www.prioritypass.com/en-GB/lounges/austria/vienna-international/vie7-vienna-lounge",
    "mc.VIE0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=VIE7",
    "pp.MAD1": "https://www.prioritypass.com/en-GB/lounges/spain/adolfo-suarez-madrid-barajas/madc-cibeles",
    "mc.MAD1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MADC",
    "pp.BCN0": "https://www.prioritypass.com/en-GB/lounges/spain/barcelona-el-prat/bcn8-sala-vip-pau-casals",
    "mc.BCN0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BCN8",
    "pp.BCN10": "https://www.prioritypass.com/en-GB/lounges/spain/barcelona-el-prat/bcn9-sala-vip-miro",
    "mc.BCN10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BCN9",
    "pp.CPH0": "https://www.prioritypass.com/en-GB/lounges/denmark/copenhagen-kastrup/cph1-eventyr-lounge",
    "mc.CPH0": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=CPH1",
    "pp.HEL0": "https://www.prioritypass.com/en-GB/lounges/finland/helsinki-vantaa/hel7-plaza-premium-lounge",
    "mc.HEL0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HEL7",
    "pp.BUD0": "https://www.prioritypass.com/en-GB/lounges/hungary/budapest-ferenc-liszt-international/bud8-skycourt-lounge",
    "mc.BUD0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BUD8",
    "pp.ATH0": "https://www.prioritypass.com/en-GB/lounges/greece/athens-international-eleftherios-venizelos/ath6-skyserv-aristotle-onassis-lounge",
    "mc.ATH0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ATH6",
    "pp.LIS0": "https://www.prioritypass.com/en-GB/lounges/portugal/lisbon-portela/lis6-ana-lounge-lisbon",
    "mc.LIS0": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=LIS6",
    "pp.YVR0": "https://www.prioritypass.com/en-GB/lounges/canada/vancouver-international/yvr7-plaza-premium-lounge-international-departures",
    "mc.YVR0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YVR7",
    "dp.YVR0": "https://en.dragonpass.com.cn/lounge/101133",
    "pp.YYZ0": "https://www.prioritypass.com/en-GB/lounges/canada/toronto-pearson-international/yyz5-plaza-premium-lounge-international-departures",
    "mc.YYZ0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YYZ5",
    "pp.YUL1": "https://www.prioritypass.com/en-GB/lounges/canada/montreal-trudeau-international/yul8-air-france-lounge-montreal",
    "mc.YUL1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YUL8",
    "pp.SEA10": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/seattle-tacoma-international/sea7-the-club-sea",
    "mc.SEA10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=sea7",
    "pp.SEA0": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/seattle-tacoma-international/sea6-the-club-sea",
    "mc.SEA0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SEA6",
    "pp.ORD2": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/ohare-international/ord12-wingtips-lounge-chicago",
    "mc.ORD2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ORD12",
    "pp.BOS0": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/logan-international/bos10-the-lounge",
    "mc.BOS0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BOS10",
    "pp.IAD1": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/washington-dulles-international/iad6-air-france-klm-lounge",
    "mc.IAD1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=IAD6",
    "pp.DFW0": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/dallas-fort-worth-international/dfw7-the-club-dfw",
    "mc.DFW0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DFW7",
    "pp.LAS0": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/harry-reid-international/las3-the-club-las",
    "mc.LAS0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LAS3",
    "pp.SJC0": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/san-jose-international/sjc-the-club-sjc-a15",
    "mc.SJC0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SJC",
    "pp.ATL0": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/hartsfield-jackson-atlanta-international/atl10-the-club-atl",
    "mc.ATL0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ATL10",
    "pp.SFO0": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/san-francisco-international/sfo20-the-club-sfo",
    "mc.SFO0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SFO20",
    "pp.MIA0": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/miami-international/mia14-turkish-airlines-lounge",
    "mc.MIA0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MIA14",
    "pp.IAH1": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/george-bush-intercontinental/iah6-klm-crown-lounge",
    "mc.IAH1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=IAH6",
    "pp.LAX1": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/los-angeles-international/lax23-virgin-atlantic-clubhouse-additional-fee-applies",
    "mc.LAX1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LAX23",
    "pp.ONT0": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/ontario-international/ont1-aspire-lounge",
    "mc.ONT0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ONT1",
    "pp.PHX0": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/phoenix-sky-harbor-international/phx6-escape-lounges",
    "mc.PHX0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PHX6",
    "pp.MEX0": "https://www.prioritypass.com/en-GB/lounges/mexico/mexico-city-international/mex14-the-lounge-mexico-by-global-lounge-network",
    "mc.MEX0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MEX14",
    "pp.GRU1": "https://www.prioritypass.com/en-GB/lounges/brazil/sao-paulo-guarulhos-governador-andre-franco-montoro-international/gru28-w-premium-lounge-the-pier",
    "mc.GRU1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GRU28",
    "pp.CAI0": "https://www.prioritypass.com/en-GB/lounges/egypt/cairo-international/cai-cac-lounge-by-plaza-premium-lounge-and-eas",
    "mc.CAI0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CAI",
    "pp.JNB0": "https://www.prioritypass.com/en-GB/lounges/south-africa/o-r-tambo-international/joh-bidvest-premier-lounge",
    "mc.JNB0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JOH",
    "pp.CPT0": "https://www.prioritypass.com/en-GB/lounges/south-africa/cape-town-international/cpt1-cpt-premier-lounge",
    "mc.CPT0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CPT1",
    "amex.SEA0": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/SEA/Centurion---B-qaepzzmahS",
    "amex.LAS1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/LAS/--D-Pis7BLUc2y/",
    "amex.ATL1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/ATL/---E-KF4QDCUsaM/",
    "amex.MIA1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/MIA/the-centurion-lounge-concourse-d-oqAlwnCGyo",
    "amex.IAH1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/IAH/Salon-The-Centurion--A-rogare-D-szoGgVnikl",
    "amex.DFW0": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/DFW/Centurion---D-y4FS7hGiJz",
    "amex.DEN0": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/DEN/The-Centurion-Lounge-Abfertigungsbereich-C-Y0gab269l3/",
    "amex.LGA1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/LGA/La-sala-Centurion-Terminal-B-rALz196t39",
    "amex.SLC1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/SLC/The-Centurion-Lounge-Abfertigungsbereich-B-QwpjoOEs8k/",
    "amex.MEL0": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/MEL/the-american-express-lounge-terminal-2-international-WA8VPnMo5z/",
    "amex.DCA1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/DCA/The-Centurion-Lounge-2--DtCiyA4Yr2/",
    "tAnew": "https://www.prioritypass.com/en-GB/lounges/taiwan-region/taiwan-taoyuan-international/tpe8-plaza-premium-lounge-zone-a",
    "mcAnew": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TPE8",
    "dpAnew": "https://en.dragonpass.com.cn/lounge/6832",
    "tsa": "https://www.tsa.gov.tw/food/detail?culture=1&id=ae679ab2-ead8-4243-b28b-15234bc2c561",
    "dp.SalonParis": "https://en.dragonpass.com.cn/lounge/4056606",
    "hnd12": "https://www.prioritypass.com/en-GB/lounges/japan/haneda/hnd12-power-lounge-central?default=obOrigUrl_true",
    "pp.DAD1": "https://www.prioritypass.com/en-GB/lounges/vietnam/da-nang-international",
    "mc.DAD1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DAD1",
    "yul.op": "https://wwws.airfrance.ca/en/information/prepare/salons/yul",
    "pp.CNXdom": "https://www.prioritypass.com/en-GB/lounges/thailand/chiang-mai-intl/cnx1-the-coral-executive-lounge",
    "mc.CNXdom": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CNX1",
    "visa.tw": "https://www.youfirst.com.tw/lounge/VISA/index.aspx",
    "visa.list": "https://www.youfirst.com.tw/lounge/visa/service.aspx",
    "vac.br": "https://www.visa.com.br/about-visa/visa-airport-companion.html",
    "vipVisa": "https://www.visa.com.br/dam/VCOM/regional/lac/brazil/about-visa/Visa-airport-companion/Documents/Visa-Infinite-Lounge-TC.pdf#page=2",
    "vipEze": "https://www.visa.com.ar/es_ar/promociones/sala-vip-exclusiva-en-el-aeropuerto-de-ezeiza/154872?locale=es_ar",
    "diners.global": "https://www.dinersclub.com/cardmembers/airport-lounges-details/",
    "diners.jp": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic.html",
    "kal.ngo": "https://www.centrair.jp/tzh/service/lounge/kal.html",
    "kal.fuk": "https://www.fukuoka-airport.jp/tw/service/airline-lounge04.html",
    "up.kr": "https://www.unionpayintl.com/kr/premium/service/doc/service_info_260317.pdf#page=22",
    "up.kr.list": "https://www.unionpayintl.com/kr/premium/service/doc/service_info_260317.pdf#page=21",
    "up.hk": "https://premium.unionpayintl.com/hk/diamond/zh/loungekey-airport-lounge.html",
    "up.prestige": "https://premium.unionpayintl.com/hk/diamond/zh/prestige/airport-lounge-access.html",
    "sk.icn": "https://www.plazapremiumlounge.com/en-uk/find/asia/south-korea/seoul/incheon-international-airport/skyhub-lounge-east-concourse",
    "mat.gold": "https://www.walkerhill.com/transithotel/en/lounge/MatinaGold.jsp",
    "jewelSG": "https://www.jewelchangiairport.com/en/changi-lounge.html",
    "marhabaSG": "https://www.changiairport.com/en/at-changi/facilities-and-services-directory/marhaba-lounge.html",
    "atlSG": "https://www.changiairport.com/in/en/at-changi/facilities-and-services-directory/ambassador-transit-lounge.html",
    "diners.HKG5": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Hong%20Kong.Hong%20Kong.plaza-premium-lounge-33.HKG5/",
    "diners.ICN9": "https://www.dinersclub.com/cardmembers/airport-lounges-details.South%20Korea.Seoul.sky-hub-lounge.ICN9/",
    "diners.ICN2": "https://www.dinersclub.com/cardmembers/airport-lounges-details.South%20Korea.Seoul.matina-1.ICN2/",
    "diners.GMP4": "https://www.dinersclub.com/cardmembers/airport-lounges-details.South%20Korea.Seoul.sky-hub-lounge-4.GMP4/",
    "diners.PUS4": "https://www.dinersclub.com/cardmembers/airport-lounges-details.South%20Korea.Busan.sky-hub-lounge-2.PUS4/",
    "diners.PUS6": "https://www.dinersclub.com/cardmembers/airport-lounges-details.South%20Korea.Busan.n-sky-hub-lounge.PUS6/",
    "diners.CJU": "https://www.dinersclub.com/cardmembers/airport-lounges-details.South%20Korea.Jeju.kal-lounge-7.CJU/",
    "diners.PEK5": "https://www.dinersclub.com/cardmembers/airport-lounges-details.China.Beijing.bgs-premier-lounge-1.PEK5/",
    "diners.PEK4": "https://www.dinersclub.com/cardmembers/airport-lounges-details.China.Beijing.bgs-premier-lounge.PEK4/",
    "diners.PKX": "https://www.dinersclub.com/cardmembers/airport-lounges-details.China.Beijing.east-pacific-passenger-lounge.PKX/",
    "diners.SHA4": "https://www.dinersclub.com/cardmembers/airport-lounges-details.China.Shanghai.business-class-lounge-b11.SHA4/",
    "diners.CAN8": "https://www.dinersclub.com/cardmembers/airport-lounges-details.China.Guangzhou.premium-lounge-5.CAN8/",
    "diners.HGH10": "https://www.dinersclub.com/cardmembers/airport-lounges-details.China.Hangzhou.vip-lounge-34.HGH10/",
    "diners.HGH11": "https://www.dinersclub.com/cardmembers/airport-lounges-details.China.Hangzhou.vip-lounge-26-1.HGH11/",
    "diners.TFU2": "https://www.dinersclub.com/cardmembers/airport-lounges-details.China.Chengdu.china-eastern-airlines-v2-lounge-1.TFU2/",
    "diners.SIN12": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Singapore.Singapore.sats-premier-lounge-1.SIN12/",
    "diners.SIN16": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Singapore.Singapore.plaza-premium-lounge-19.SIN16/",
    "diners.SIN13": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Singapore.Singapore.sats-premier-lounge-2.SIN13/",
    "diners.SIN14": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Singapore.Singapore.sats-premier-lounge.SIN14/",
    "diners.SIN20": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Singapore.Singapore.blossom-lounge.SIN20/",
    "diners.BKK3": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Thailand.Bangkok.louis-tavern-cip-first-class-conc-c-lounge.BKK3/",
    "diners.BKK6": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Thailand.Bangkok.louis-tavern-cip-first-class-conc-f-lounge.BKK6/",
    "diners.BKK2": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Thailand.Bangkok.louis-tavern-cip-first-class-conc-g-lounge-1.BKK2/",
    "diners.DMK3": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Thailand.Bangkok.miracle-lounge-1.DMK3/",
    "diners.CNX": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Thailand.Chiang%20Mai.the-coral-executive-lounge.CNX/",
    "diners.HKT2": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Thailand.Phuket.the-coral-executive-lounge-3.HKT2/",
    "diners.KUL11": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Malaysia.Kuala%20Lumpur.sphere-lounge.KUL11/",
    "diners.PEN": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Malaysia.Penang.plaza-premium-lounge-8.PEN/",
    "diners.BKI2": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Malaysia.Kota%20Kinabalu.travel-club-lounge-7.BKI2/",
    "diners.HAN3": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Vietnam.Hanoi.song-hong-business-lounge.HAN3/",
    "diners.DAD3": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Vietnam.Danang.song-han-business-lounge.DAD3/",
    "diners.DAD": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Vietnam.Danang.le-saigonnais-business-lounge-1.DAD/",
    "diners.MNL1": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Philippines.Manila.pagstop-lounge.MNL1/",
    "diners.CEB1": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Philippines.Cebu.plaza-premium-lounge-53.CEB1/",
    "diners.CRK2": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Philippines.Clark.plaza-premium-lounge-66.CRK2/",
    "diners.CGK16": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Indonesia.Jakarta.saphire-plaza-premium-lounge.CGK16/",
    "diners.DPS9": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Indonesia.Bali.concordia-lounge-10.DPS9/",
    "diners.DXB4": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20Arab%20Emirates.Dubai.marhaba-lounge-11.DXB4/",
    "diners.AUH12": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20Arab%20Emirates.Abu%20Dhabi.pearl-lounge-13.AUH12/",
    "diners.SYD18": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Australia.Sydney.plaza-premium-lounge-international-departures-7.SYD18/",
    "diners.MEL8": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Australia.Melbourne.marhaba-lounge-3.MEL8/",
    "diners.LHR31": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20Kingdom.London.blush-lounge-by-plaza-premium-group.LHR31/",
    "diners.LHR25": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20Kingdom.London.no1-lounge-heathrow.LHR25/",
    "diners.LHR35": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20Kingdom.London.plaza-premium-lounge-75.LHR35/",
    "diners.FRA3": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Germany.Frankfurt.luxxlounge.FRA3/",
    "diners.ZRH1": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Switzerland.Zurich.panorama-lounge.ZRH1/",
    "diners.VIE7": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Austria.Vienna.vienna-lounge.VIE7/",
    "diners.MILP": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Italy.Milan.club-sea-sala-pergolesi.MILP/",
    "diners.BCN8": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Spain.Barcelona.sala-vip-pau-casals.BCN8/",
    "diners.LIS6": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Portugal.Lisbon.ana-lounge.LIS6/",
    "diners.ATH6": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Greece.Athens.aristotle-onassis-lounge.ATH6/",
    "diners.BUD8": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Hungary.Budapest.skycourt-lounge-1.BUD8/",
    "diners.HEL7": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Finland.Helsinki.plaza-premium-lounge-43.HEL7/",
    "diners.HNL5": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20States.Honolulu.iass-hawaii-lounge.HNL5/",
    "diners.SFO20": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%2520States.San%2520Francisco.the-club-sfo.SFO20/",
    "diners.ONT1": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20States.Ontario.aspire-lounge-20.ONT1/",
    "diners.SEA6": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20States.Seattle.the-club-at-sea-1.SEA6/",
    "diners.BOS10": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20States.Boston.the-lounge-3.BOS10/",
    "diners.MIA14": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20States.Miami.turkish-airlines-lounge-1.MIA14/",
    "diners.DFW7": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20States.Dallas.the-club-at-dfw.DFW7/",
    "diners.IAH6": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20States.Houston.klm-crown-lounge-1.IAH6/",
    "diners.PHX6": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20States.Phoenix.escape-lounge-9.PHX6/",
    "diners.LAS3": "https://www.dinersclub.com/cardmembers/airport-lounges-details.United%20States.Las%20Vegas.the-club-at-las-1.LAS3/",
    "diners.YYZ5": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Canada.Toronto.plaza-premium-lounge-intl-departures-1.YYZ5/",
    "diners.YUL8": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Canada.Montreal.air-france-lounge-operated-by-plaza-premium-group.YUL8/",
    "diners.MEX14": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Mexico.Mexico%20City.avianca-operated-by-global-lounge-1.MEX14/",
    "diners.GRU28": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Brazil.Sao%20Paulo.w-lounge-guarulhos-2.GRU28/",
    "diners.JOH": "https://www.dinersclub.com/cardmembers/airport-lounges-details.South%20Africa.Johannesburg.bidvest-premier-lounge-8.JOH/",
    "dcjp.CTS": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/shinchitose.html",
    "dcjp.AKJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/asahikawa.html",
    "dcjp.HKD": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/hakodate.html",
    "dcjp.AOJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/aomori.html",
    "dcjp.AXT": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/akita.html",
    "dcjp.SDJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/sendai.html",
    "dcjp.KIJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/niigata.html",
    "dcjp.TOY": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/toyama.html",
    "dcjp.KMQ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/komatsu.html",
    "dcjp.NRT": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/narita.html",
    "dcjp.HND": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/haneda.html",
    "dcjp.NGO": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/chubukokusai.html",
    "dcjp.FSZ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/fujisanshizuoka.html",
    "dcjp.ITM": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/itami.html",
    "dcjp.UKB": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/kobe.html",
    "dcjp.KIX": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/kansaikokusai.html",
    "dcjp.YGJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/yonago.html",
    "dcjp.HIJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/hiroshima.html",
    "dcjp.UBJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/yamaguchiube.html",
    "dcjp.IZO": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/izumo.html",
    "dcjp.OKJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/okayama.html",
    "dcjp.TKS": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/tokushima.html",
    "dcjp.TAK": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/takamatsu.html",
    "dcjp.MYJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/matsuyama.html",
    "dcjp.KCZ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/kouchi.html",
    "dcjp.KKJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/kitakyushu.html",
    "dcjp.FUK": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/fukuoka.html",
    "dcjp.OIT": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/ooita.html",
    "dcjp.HSG": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/saga.html",
    "dcjp.NGS": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/nagasaki.html",
    "dcjp.KMJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/kumamoto.html",
    "dcjp.KMI": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/miyazaki.html",
    "dcjp.KOJ": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/kagoshima.html",
    "dcjp.OKA": "https://www.diners.co.jp/ja/travel/airport/lounge/lounge_domestic/naha.html",
    "uhk.TPE": "https://loungekey.com/zh-HK/unionpay2024/lounge-finder/airport?airportcode=TPE",
    "uhk.TSA": "https://loungekey.com/zh-HK/unionpay2024/lounge-finder/airport?airportcode=TSA",
    "uhk.NRT": "https://loungekey.com/zh-HK/unionpay2024/lounge-finder/airport?airportcode=NRT",
    "uhk.KIX": "https://loungekey.com/zh-HK/unionpay2024/lounge-finder/airport?airportcode=KIX",
    "uhk.ICN": "https://loungekey.com/zh-HK/unionpay2024/lounge-finder/airport?airportcode=ICN",
    "uhk.SIN": "https://loungekey.com/zh-HK/unionpay2024/lounge-finder/airport?airportcode=SIN",
    "uprestige.TPE": "https://loungekey.com/zh-HK/unionpaydiamondprestige2026/lounge-finder/airport?airportcode=TPE",
    "uprestige.TSA": "https://loungekey.com/zh-HK/unionpaydiamondprestige2026/lounge-finder/airport?airportcode=TSA",
    "uprestige.NRT": "https://loungekey.com/zh-HK/unionpaydiamondprestige2026/lounge-finder/airport?airportcode=NRT",
    "uprestige.KIX": "https://loungekey.com/zh-HK/unionpaydiamondprestige2026/lounge-finder/airport?airportcode=KIX",
    "uprestige.ICN": "https://loungekey.com/zh-HK/unionpaydiamondprestige2026/lounge-finder/airport?airportcode=ICN",
    "uprestige.SIN": "https://loungekey.com/zh-HK/unionpaydiamondprestige2026/lounge-finder/airport?airportcode=SIN",
    "uhk.HKG5": "https://loungekey.com/zh-HK/unionpay2024/lounge-finder/airport?airportcode=HKG&loungecode=HKG5",
    "uhk.HKG4": "https://loungekey.com/zh-HK/unionpay2024/lounge-finder/airport?airportcode=HKG&loungecode=HKG4",
    "uhk.HKG10": "https://loungekey.com/zh-HK/unionpay2024/lounge-finder/airport?airportcode=HKG&loungecode=HKG10",
    "uprestige.HKG5": "https://loungekey.com/zh-HK/unionpaydiamondprestige2026/lounge-finder/airport?airportcode=HKG&loungecode=HKG5",
    "uprestige.HKG4": "https://loungekey.com/zh-HK/unionpaydiamondprestige2026/lounge-finder/airport?airportcode=HKG&loungecode=HKG4",
    "uprestige.HKG10": "https://loungekey.com/zh-HK/unionpaydiamondprestige2026/lounge-finder/airport?airportcode=HKG&loungecode=HKG10",
    "ca.TSA": "https://www.visaairportcompanion.ca/lounges?airport=Songshan+Airport&type=1&lang=en",
    "ca.KHH": "https://www.visaairportcompanion.ca/lounges?airport=Kaohsiung+International+Airport&type=1&lang=en",
    "ca.HKG": "https://www.visaairportcompanion.ca/lounges?airport=Hong+Kong+International+Airport&type=1&lang=en",
    "ca.HND": "https://www.visaairportcompanion.ca/lounges?airport=Tokyo+Haneda+International+Airport&type=1&lang=en",
    "ca.NRT": "https://www.visaairportcompanion.ca/lounges?airport=Narita+International+Airport&type=1&lang=en",
    "ca.FUK": "https://www.visaairportcompanion.ca/lounges?airport=Fukuoka+Airport&type=1&lang=en",
    "ca.ICN": "https://www.visaairportcompanion.ca/lounges?airport=Incheon+International+Airport&type=1&lang=en",
    "ca.GMP": "https://www.visaairportcompanion.ca/lounges?airport=Gimpo+International+Airport&type=1&lang=en",
    "ca.PUS": "https://www.visaairportcompanion.ca/lounges?airport=Gimhae+International+Airport&type=1&lang=en",
    "ca.SIN": "https://www.visaairportcompanion.ca/lounges?airport=Singapore+Changi+Airport&type=1&lang=en",
    "ca.CNX": "https://www.visaairportcompanion.ca/lounges?airport=Chiang+Mai+International+Airport&type=1&lang=en",
    "ca.HKT": "https://www.visaairportcompanion.ca/lounges?airport=Phuket+International+Airport&type=1&lang=en",
    "ca.KUL": "https://www.visaairportcompanion.ca/lounges?airport=Kuala+Lumpur+International+Airport&type=1&lang=en",
    "ca.SGN": "https://www.visaairportcompanion.ca/lounges?airport=Tan+Son+Nhat+International+Airport&type=1&lang=en",
    "ca.HAN": "https://www.visaairportcompanion.ca/lounges?airport=Noi+Bai+International+Airport&type=1&lang=en",
    "ca.DAD": "https://www.visaairportcompanion.ca/lounges?airport=Da+Nang+International+Airport&type=1&lang=en",
    "ca.MNL": "https://www.visaairportcompanion.ca/lounges?airport=Ninoy+Aquino+International+Airport&type=1&lang=en",
    "ca.DPS": "https://www.visaairportcompanion.ca/lounges?airport=Ngurah+Rai+International+Airport&type=1&lang=en",
    "ca.YVR": "https://www.visaairportcompanion.ca/lounges?airport=Vancouver+International+Airport&type=1&lang=en",
    "ca.YYZ": "https://www.visaairportcompanion.ca/lounges?airport=Toronto+Pearson+International+Airport&type=1&lang=en",
    "ca.YUL": "https://www.visaairportcompanion.ca/lounges?airport=Montreal+International+Airport&type=1&lang=en",
    "ca.N01154": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N01154&lang=en",
    "ca.N01155": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N01155&lang=en",
    "ca.N01242": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N01242&lang=en",
    "ca.N01156": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N01156&lang=en",
    "ca.N02372": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N02372&lang=en",
    "vac.ca": "https://visaairportcompanion.ca/terms",
    "vac.ca.list": "https://www.visaairportcompanion.ca/lounges?lang=en",
    "hkg.rhythms": "https://www.plazapremiumlounge.com/en-uk/find/china-regions/hong-kong/hong-kong/hong-kong-international-airport/plaza-premium-lounge-rhythms-landside-terminal-2",
    "hkg.autus": "https://content.hongkongairlines.com/en_HK/airport-information/hong-kong/lounge",
    "kix.south": "https://www.kansai-airport.or.jp/en/node/17241",
    "han.lac": "https://noibaiairport.vn/de/dine-shop/phong-khach-hang-thuong-gia-cao-cap-lac-viet-cang-hang-khong-quoc-te-noi-bai",
    "ca.han.lac": "https://www.visaairportcompanion.ca/lounge/details?lang=en&loungeCode=N04553",
    "ca.KIX": "https://www.visaairportcompanion.ca/lounges?airport=Kansai+International+Airport&type=1&lang=en",
    "ca.DXB": "https://www.visaairportcompanion.ca/lounges?airport=Dubai+International+Airport&type=1&lang=en",
    "ca.SYD": "https://www.visaairportcompanion.ca/lounges?airport=Sydney+Kingsford+Smith+Airport&type=1&lang=en",
    "ca.MEL": "https://www.visaairportcompanion.ca/lounges?airport=Melbourne+Airport&type=1&lang=en",
    "ca.AKL": "https://www.visaairportcompanion.ca/lounges?airport=Auckland+Airport&type=1&lang=en",
    "ca.LHR": "https://www.visaairportcompanion.ca/lounges?airport=London+Heathrow+Airport&type=1&lang=en",
    "ca.CDG": "https://www.visaairportcompanion.ca/lounges?airport=Paris+Charles+de+Gaulle+Airport&type=1&lang=en",
    "ca.AMS": "https://www.visaairportcompanion.ca/lounges?airport=Amsterdam+Airport+Schiphol&type=1&lang=en",
    "ca.FRA": "https://www.visaairportcompanion.ca/lounges?airport=Frankfurt+Airport&type=1&lang=en",
    "ca.FCO": "https://www.visaairportcompanion.ca/lounges?airport=Rome+Fiumicino+Airport&type=1&lang=en",
    "pp.SIN0": "https://www.prioritypass.com/en-GB/lounges/singapore/singapore-changi-airport/sin0-ambassador-transit-lounge",
    "pp.SIN8": "https://www.prioritypass.com/en-GB/lounges/singapore/singapore-changi-airport/sin8-ambassador-transit-lounge",
    "pp.SIN21": "https://www.prioritypass.com/en-GB/lounges/singapore/singapore-changi-airport/sin21-changi-lounge",
    "pp.SIN9": "https://www.prioritypass.com/en-GB/lounges/singapore/singapore-changi-airport/sin9-marhaba-lounge",
    "pp.SIN17": "https://www.prioritypass.com/en-GB/lounges/singapore/singapore-changi-airport/sin17-marhaba-lounge",
    "mc.SIN9": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SIN9",
    "mc.SIN17": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SIN17",
    "mc.SIN21": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SIN21",
    "mc.SIN8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SIN8",
    "mc.SIN0": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SIN0",
    "diners.SIN9": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Singapore.Singapore.dnata-lounge-1.SIN9/",
    "diners.SIN0": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Singapore.Singapore.ambassador-transit-lounge-1.SIN0/",
    "diners.SIN17": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Singapore.Singapore.dnata-lounge.SIN17/",
    "diners.SIN8": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Singapore.Singapore.ambassador-transit-lounge.SIN8/",
    "pp.HKG19": "https://www.prioritypass.com/en-GB/lounges/hong-kong/hong-kong-international-chek-lap-kok/hkg19-kyra-lounge",
    "mc.HKG19": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HKG19",
    "kyra23": "https://theclubairportlounges.com/lounges/hkg-kyra-lounge-terminal-1",
    "kyra40": "https://theclubairportlounges.com/lounges/hkg-kyra-lounge-terminal-1-level-7",
    "pp.ICN2": "https://www.prioritypass.com/en-GB/lounges/south-korea/incheon-international/icn2-matina",
    "pp.ICN9": "https://www.prioritypass.com/en-GB/lounges/south-korea/incheon-international/icn9-sky-hub-lounge",
    "mc.ICNconcourse": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ICN10",
    "plazaCEB2": "https://www.plazapremiumlounge.com/en-uk/find/asia/philippines/cebu/mactan-cebu-international-airport/departures-terminal-two",
    "plazaCEB1": "https://www.plazapremiumlounge.com/en-uk/find/asia/philippines/cebu/mactan-cebu-international-airport/domestic-departure-terminal-one",
    "orientalDec": "https://www.orientalclublounge.com/news-detail/ChangeOpeningHours-Dec/",
    "orientalJan": "https://www.orientalclublounge.com/news-detail/ChangeOpeningHours-Jan2027/",
    "pp.ICNconcourse": "https://www.prioritypass.com/en-GB/lounges/south-korea/incheon-international/icn10-sky-hub-lounge",
    "lgw.club": "https://www.gatwickairport.com/premium-services/lounge-airport/lounge-club-aspire.html",
    "lgw.pp": "https://www.prioritypass.com/en-GB/lounges/united-kingdom/gatwick",
    "ams.site": "https://www.schiphol.nl/en/services/schiphol-lounges/",
    "vie.t1": "https://viennaairport.com/en/passengers/airport/lounges/vienna_lounge",
    "fco.t3": "https://www.plazapremiumlounge.com/en-uk/find/europe/italy/rome/leonardo-da-vinci-fiumicino-airport/schengen-area-departures-terminal-three",
    "mxp.t1": "https://www.milanairports-shop.com/en/vip-lounge",
    "ax.arnTime": "https://www.americanexpress.com/sv-se/travel/lounges/the-platinum-card/ARN/pontus-in-the-air-american-express-lounge-terminal-5-wuF8H1KrZa",
    "pp.LHR.t2": "https://www.prioritypass.com/en-GB/lounges/united-kingdom/heathrow/lhr33-no-1-lounge-heathrow-t2",
    "mc.LHR.t2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LHR33",
    "lgw.north": "https://www.gatwickairport.com/premium-services/lounge-airport/lounge-no1.html",
    "pp.LGW.gat": "https://www.prioritypass.com/en-GB/lounges/united-kingdom/gatwick/lgw15-no1-lounge-gatwick",
    "mc.LGW.gat": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LGW15",
    "fra.af": "https://wwws.airfrance.us/information/prepare/salons/fra",
    "pp.FRA.fra": "https://www.prioritypass.com/en-GB/lounges/germany/frankfurt/fra17-air-france-lounge",
    "mc.FRA.fra": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=FRA17",
    "pp.ZRH.zra": "https://www.prioritypass.com/en-GB/lounges/switzerland/zurich/zrh4-aspire-lounge",
    "mc.ZRH.zra": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=ZRH4",
    "pp.VIE.sky": "https://www.prioritypass.com/en-GB/lounges/austria/vienna-international/vie2-sky-lounge",
    "mc.VIE.sky": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=vie2",
    "pp.FCO.rom": "https://www.prioritypass.com/en-GB/lounges/italy/leonardo-da-vinci-fiumicino/fco4-plaza-premium-lounge",
    "mc.FCO.rom": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=FCO4",
    "pp.MAD.mad": "https://www.prioritypass.com/en-GB/lounges/spain/adolfo-suarez-madrid-barajas/mad2-neptuno-lounge",
    "mc.MAD.mad": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MAD2",
    "pp.ATH.ath": "https://www.prioritypass.com/en-GB/lounges/greece/athens-international-eleftherios-venizelos/ath2-goldair-handling-cip-intra-lounge",
    "mc.ATH.ath": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ATH2",
    "pp.CPH.cph": "https://www.prioritypass.com/en-GB/lounges/denmark/copenhagen-kastrup/cop1-carlsberg-aviator-lounge",
    "mc.CPH.cph": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=COP1",
    "pp.HEL.hels": "https://www.prioritypass.com/en-GB/lounges/finland/helsinki-vantaa/hel5-aspire-lounge-by-gate-27",
    "mc.HEL.hels": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=HEL5",
    "lhr.my": "https://www.heathrow.com/at-the-airport/lounges-hotels-spas/terminal-3/my-lounge",
    "pp.LHR.my": "https://www.prioritypass.com/en-GB/lounges/united-kingdom/heathrow/lhr16-my-lounge",
    "mc.LHR.my": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LHR16",
    "arn.t5": "https://www.swedavia.com/arlanda/service",
    "pp.ARN.arne": "https://www.prioritypass.com/en-GB/lounges/sweden/stockholm-arlanda/arn10-aspire-lounge-schengen",
    "mc.ARN.arne": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ARN10",
    "arn.aspire": "https://www.aspirelounges.com/airport-lounges/stockholm-arlanda-airport-aspire-lounge-non-schengen/",
    "pp.ARN.arnf": "https://www.prioritypass.com/en-GB/lounges/sweden/stockholm-arlanda/arn9-aspire-lounge-non-schengen",
    "mc.ARN.arnf": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ARN9",
    "lhr.blush": "https://www.plazapremiumlounge.com/en-uk/find/europe/united-kingdom/london/london-heathrow-airport/blush-departures-terminal-four",
    "ca.N03497": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N03497&lang=en",
    "ca.N05369": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N05369&lang=en",
    "ca.N00128": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N00128&lang=en",
    "ca.N13122": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N13122&lang=en",
    "ca.N01394": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N01394&lang=en",
    "ca.N00347": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N00347&lang=en",
    "ca.N00348": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N00348&lang=en",
    "ca.N03530": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N03530&lang=en",
    "ca.N05019": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N05019&lang=en",
    "ca.N03537": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N03537&lang=en",
    "ca.N01654": "https://www.visaairportcompanion.ca/lounge/details?loungeCode=N01654&lang=en",
    "pp.NAHNL7": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/honolulu-international/hnl7-premier-club",
    "mc.NAHNL7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HNL7",
    "dp.NA10850953": "https://en.dragonpass.com.cn/lounge/10850953",
    "pp.NAONT": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/ontario-international/ont-aspire-lounge",
    "mc.NAONT": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ONT",
    "pp.NASAN10": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/san-diego-international/san10-aspire-lounge",
    "mc.NASAN10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SAN10",
    "sfo.ci": "https://www.flysfo.com/passengers/flight-info/airlines-sfo/china-airlines",
    "pp.NASFO19": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/san-francisco-international/sfo19-china-airlines-lounge",
    "mc.NASFO19": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SFO19",
    "dp.NA3555693": "https://en.dragonpass.com.cn/lounge/3555693",
    "pp.NASFO11": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/san-francisco-international/sfo11-golden-gate-lounge",
    "mc.NASFO11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SFO11",
    "dp.NA338885": "https://en.dragonpass.com.cn/lounge/338885",
    "dp.NA11096191": "https://en.dragonpass.com.cn/lounge/11096191",
    "pp.NASFO14": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/san-francisco-international/sfo14-virgin-atlantic-clubhouse",
    "mc.NASFO14": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SFO14",
    "sfo.vs": "https://www.flysfo.com/passengers/flight-info/airlines-sfo/virgin-atlantic",
    "pp.NALAS4": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/harry-reid-international/las4-the-club-las",
    "mc.NALAS4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LAS4",
    "pp.NAJFK25": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/john-f-kennedy-international/jfk25-vip-one-lounge",
    "mc.NAJFK25": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JFK25",
    "dp.NA502044": "https://en.dragonpass.com.cn/lounge/502044",
    "pp.NAJFK14": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/john-f-kennedy-international/jfk14-primeclass-lounge",
    "mc.NAJFK14": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JFK14",
    "dp.NA398594": "https://en.dragonpass.com.cn/lounge/398594",
    "pp.NAJFK21": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/john-f-kennedy-international/jfk21-turkish-airlines-lounge",
    "mc.NAJFK21": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JFK21",
    "dp.NA437000": "https://en.dragonpass.com.cn/lounge/437000",
    "pp.NAJFK16": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/john-f-kennedy-international/jfk16-lufthansa-business-lounge",
    "mc.NAJFK16": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JFK16",
    "jfk.af": "https://wwws.airfrance.us/information/prepare/salons/jfk",
    "pp.NAJFK10": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/john-f-kennedy-international/jfk10-air-france-lounge",
    "dp.NA338886": "https://en.dragonpass.com.cn/lounge/338886",
    "pp.NAJFK22": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/john-f-kennedy-international/jfk22-virgin-atlantic-clubhouse",
    "mc.NAJFK22": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JFK22",
    "pp.NAJFK33": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/john-f-kennedy-international/jfk33-air-india-lounge",
    "mc.NAJFK33": "https://airport.mastercard.com/es/lounge-finder/lounge?loungecode=JFK33",
    "pp.NABOS8": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/logan-international/bos8-air-france-lounge",
    "mc.NABOS8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BOS8",
    "dp.NA338878": "https://en.dragonpass.com.cn/lounge/338878",
    "pp.NAIAD11": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/washington-dulles-international/iad11-turkish-airlines-lounge-washington",
    "mc.NAIAD11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=IAD11",
    "pp.NAIAD8": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/washington-dulles-international/iad8-virgin-atlantic-clubhouse",
    "mc.NAIAD8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=IAD8",
    "iad.map": "https://www.flydulles.com/travel-information/services-amenities/airport-lounges",
    "ord.af": "https://wwws.airfrance.us/information/prepare/salons/ord",
    "pp.NAORD11": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/ohare-international/ord11-air-france-lounge",
    "mc.NAORD11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ORD11",
    "pp.NAORD10": "https://www.prioritypass.com/zh-Hant-TW/lounges/united-states-of-america/ohare-international/ord10-swissport-lounge",
    "mc.NAORD10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ORD10",
    "pp.NAATL24": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/hartsfield-jackson-atlanta-international/atl24-the-club-atl",
    "mc.NAATL24": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ATL24",
    "pp.NAMIA15": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/miami-international/mia15-turkish-airlines-lounge",
    "mc.NAMIA15": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MIA15",
    "pp.NACLT5": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/charlotte-douglas-international/clt5-the-club-clt",
    "mc.NACLT5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CLT5",
    "pp.NAIAH7": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/george-bush-intercontinental/iah7-air-france-lounge",
    "mc.NAIAH7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=IAH7",
    "dp.NA338882": "https://en.dragonpass.com.cn/lounge/338882",
    "pp.NADFW14": "https://www.prioritypass.com/en-GB/lounges/united-states-of-america/dallas-fort-worth-international/dfw14-plaza-premium-lounge",
    "mc.NADFW14": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DFW14",
    "dp.NA399774": "https://en.dragonpass.com.cn/lounge/399774",
    "dp.NA10851226": "https://en.dragonpass.com.cn/lounge/10851226",
    "dfw.first": "https://www.plazapremiumlounge.com/en-uk/find/americas/united-states-of-america/dallas-fort-worth/dfw-international-airport/ppfintdeptd",
    "dp.NA10851035": "https://en.dragonpass.com.cn/lounge/10851035",
    "pp.NAYVR9": "https://www.prioritypass.com/en-GB/lounges/canada/vancouver-international/yvr9-plaza-premium-lounge-domestic-departures",
    "mc.NAYVR9": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YVR9",
    "dp.NA101135": "https://en.dragonpass.com.cn/lounge/101135",
    "pp.NAYVR11": "https://www.prioritypass.com/en-GB/lounges/canada/vancouver-international/yvr11-plaza-premium-lounge-domestic-departures",
    "mc.NAYVR11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YVR11",
    "pp.NAYVR10": "https://www.prioritypass.com/en-GB/lounges/canada/vancouver-international/yvr10-plaza-premium-lounge-usa-departures",
    "mc.NAYVR10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YVR10",
    "dp.NA101134": "https://en.dragonpass.com.cn/lounge/101134",
    "dp.NA101129": "https://en.dragonpass.com.cn/lounge/101129",
    "pp.NAYYZ3": "https://www.prioritypass.com/en-GB/lounges/canada/toronto-pearson-international/yyz3-plaza-premium-lounge-domestic-departures",
    "mc.NAYYZ3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YYZ3",
    "dp.NA101131": "https://en.dragonpass.com.cn/lounge/101131",
    "pp.NAYYZ2": "https://www.prioritypass.com/en-GB/lounges/canada/toronto-pearson-international/yyz2-plaza-premium-lounge-usa-transborder",
    "mc.NAYYZ2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YYZ2",
    "dp.NA101127": "https://en.dragonpass.com.cn/lounge/101127",
    "pp.NAYYZ4": "https://www.prioritypass.com/en-GB/lounges/canada/toronto-pearson-international/yyz4-plaza-premium-lounge-domestic-departures",
    "mc.NAYYZ4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YYZ4",
    "pp.NAYYZ6": "https://www.prioritypass.com/zh-Hant-TW/lounges/canada/toronto-pearson-international/yyz6-plaza-premium-lounge-usa-departures",
    "mc.NAYYZ6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YYZ6",
    "dp.NA356970": "https://en.dragonpass.com.cn/lounge/356970",
    "dp.NA406026": "https://en.dragonpass.com.cn/lounge/406026",
    "dp.NA3558139": "https://en.dragonpass.com.cn/lounge/3558139",
    "pp.NAYYC7": "https://www.prioritypass.com/en-GB/lounges/canada/calgary-international/yyc7-aspire-lounge-domestic",
    "mc.NAYYC7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YYC7",
    "pp.NAYYC6": "https://www.prioritypass.com/en-GB/lounges/canada/calgary-international/yyc6-elevation-lounge",
    "mc.NAYYC6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YYC6",
    "dp.NA436800": "https://en.dragonpass.com.cn/lounge/436800",
    "pp.NAYYC4": "https://www.prioritypass.com/en-GB/lounges/canada/calgary-international/yyc4-aspire-lounge-international-departures",
    "mc.NAYYC4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=YYC4",
    "dp.NA346800": "https://en.dragonpass.com.cn/lounge/346800",
    "pp.NAYYC3": "https://www.prioritypass.com/en-GB/lounges/canada/calgary-international/yyc3-aspire-lounge-transborder-departures",
    "mc.NAYYC3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=yyc3",
    "dp.NA101139": "https://en.dragonpass.com.cn/lounge/101139",
    "pp.NAMEX13": "https://www.prioritypass.com/en-GB/lounges/mexico/mexico-city-international/mex13-the-grand-lounge-elite",
    "mc.NAMEX13": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MEX13",
    "pp.NAMEX22": "https://www.prioritypass.com/en-GB/lounges/mexico/mexico-city-international/mex22-viport-lounge",
    "mc.NAMEX22": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MEX22",
    "pp.NAMEX45": "https://www.prioritypass.com/en-GB/lounges/mexico/mexico-city-international/mex45-the-harmony-lounge",
    "mc.NAMEX45": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MEX45",
    "pp.NAMTY8": "https://www.prioritypass.com/en-GB/lounges/mexico/general-mariano-escobedo-international/mty8-oma-premium-lounge",
    "mc.NAMTY8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MTY8",
    "pp.NAMTY10": "https://www.prioritypass.com/en-GB/lounges/mexico/general-mariano-escobedo-international/mty10-oma-premium-lounge",
    "mc.NAMTY10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MTY10",
    "pp.NAMTY9": "https://www.prioritypass.com/en-GB/lounges/mexico/general-mariano-escobedo-international/mty9-oma-premium-lounge",
    "mc.NAMTY9": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MTY9",
    "pp.NATIJ2": "https://www.prioritypass.com/en-GB/lounges/mexico/tijuana-international/tij2-vip-lounge",
    "mc.NATIJ2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TIJ2",
    "dp.dzz.4": "https://en.dragonpass.com.cn/lounge/101126",
    "dp.dny.3": "https://en.dragonpass.com.cn/lounge/405340",
    "dp.dpj": "https://en.dragonpass.com.cn/lounge/412133",
    "dp.dpj.1": "https://en.dragonpass.com.cn/lounge/398595",
    "dp.dpSFO.4": "https://en.dragonpass.com.cn/lounge/412629",
    "la.pPTY3": "https://www.prioritypass.com/en-GB/lounges/panama/tocumen-international/pty3-copa-club",
    "la.mPTY3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PTY3",
    "la.pPTY4": "https://www.prioritypass.com/en-GB/lounges/panama/tocumen-international/pty4-the-lounge-panama-by-global-lounge-network",
    "la.mPTY4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PTY4",
    "la.pPTY5": "https://www.prioritypass.com/en-GB/lounges/panama/tocumen-international/pty5-copa-club",
    "la.mPTY5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PTY5",
    "la.pPTY6": "https://www.prioritypass.com/en-GB/lounges/panama/tocumen-international/pty6-the-lounge",
    "la.mPTY6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PTY6",
    "la.pGUA2": "https://www.prioritypass.com/en-GB/lounges/guatemala/la-aurora-international/gua2-casa-del-ron-aeropuerto",
    "la.mGUA2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GUA2",
    "la.pGUA4": "https://www.prioritypass.com/en-GB/lounges/guatemala/la-aurora-international/gua4-copa-club",
    "la.mGUA4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GUA4",
    "la.pSAL1": "https://www.prioritypass.com/en-GB/lounges/el-salvador/el-salvador-international/sal1-aeroconnections-vip-lounge",
    "la.mSAL1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SAL1",
    "la.pSAL2": "https://www.prioritypass.com/en-GB/lounges/el-salvador/el-salvador-international/sal2-aeroconnections-vip-lounge-2",
    "la.mSAL2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SAL2",
    "la.pSAL3": "https://www.prioritypass.com/en-GB/lounges/el-salvador/el-salvador-international/sal3-casa-del-ron-aeropuerto",
    "la.mSAL3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SAL3",
    "la.pSJO4": "https://www.prioritypass.com/en-GB/lounges/costa-rica/juan-santamaria-international/sjo4-vip-santamaria",
    "la.sjo": "https://www.sjoairport.com/vip-lounges/?lang=en",
    "la.pSJO5": "https://www.prioritypass.com/en-GB/lounges/costa-rica/juan-santamaria-international/sjo5-vip-lounge-costa-rica",
    "la.d385035": "https://en.dragonpass.com.cn/lounge/385035",
    "la.pLIR3": "https://www.prioritypass.com/en-GB/lounges/costa-rica/daniel-oduber-quiros-international/lir3-pura-lounge",
    "la.pSAP2": "https://www.prioritypass.com/en-GB/lounges/honduras/ramon-villeda-morales-international/sap2-salas-internacionales-vip-club",
    "la.mSAP2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SAP2",
    "la.pSJU5": "https://www.prioritypass.com/en-GB/lounges/puerto-rico/luis-munoz-marin-international/sju5-the-lounge-san-juan-at-terminal-a",
    "la.mSJU5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SJU5",
    "la.pSJU6": "https://www.prioritypass.com/en-GB/lounges/puerto-rico/luis-munoz-marin-international/sju6-the-lounge-san-juan-at-terminal-b",
    "la.mSJU6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SJU6",
    "la.pSJU4": "https://www.prioritypass.com/en-GB/lounges/puerto-rico/luis-munoz-marin-international/sju4-the-lounge-san-juan-at-terminal-c",
    "la.mSJU4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SJU4",
    "la.mPUJ4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PUJ4",
    "la.d340899": "https://en.dragonpass.com.cn/lounge/340899",
    "la.pPUJ1": "https://www.prioritypass.com/en-GB/lounges/dominican-republic/punta-cana-international/puj1-vip-lounge-punta-cana-departures",
    "la.mPUJ1": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=PUJ1",
    "la.pPUJ2": "https://www.prioritypass.com/en-GB/lounges/dominican-republic/punta-cana-international/puj2-vip-lounge-departures",
    "la.mPUJ2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PUJ2",
    "la.d340886": "https://en.dragonpass.com.cn/lounge/340886",
    "la.pPUJ3": "https://www.prioritypass.com/en-GB/lounges/dominican-republic/punta-cana-international/puj3-vip-lounge-punta-cana-departures",
    "la.mPUJ3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PUJ3",
    "la.pSDQ3": "https://www.prioritypass.com/es-LA/lounges/dominican-republic/las-americas-international/sdq3-sala-caribe",
    "la.mSDQ3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SDQ3",
    "la.pSDQ4": "https://www.prioritypass.com/en-GB/lounges/dominican-republic/las-americas-international/sdq4-copa-club",
    "la.mSDQ4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SDQ4",
    "la.pMBJ": "https://www.prioritypass.com/zh-Hant-TW/lounges/jamaica/sangster-international/mbj-club-mobay",
    "la.mMBJ": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MBJ",
    "la.d101205": "https://en.dragonpass.com.cn/lounge/101205",
    "la.jm": "https://www.vipattractions.com/faqs/",
    "la.pMBJ2": "https://www.prioritypass.com/en-GB/lounges/jamaica/sangster-international/mbj2-club-mobay-arrivals-lounge",
    "la.mMBJ2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MBJ2",
    "la.pKIN": "https://www.prioritypass.com/en-GB/lounges/jamaica/norman-manley-international/kin-club-kingston",
    "la.mKIN": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KIN",
    "la.d101206": "https://en.dragonpass.com.cn/lounge/101206",
    "la.pNAS2": "https://www.prioritypass.com/en-GB/lounges/bahamas/lynden-pindling-international/nas2-the-lignum-club-at-lpia",
    "la.mNAS2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=NAS2",
    "la.pNAS4": "https://www.prioritypass.com/en-GB/lounges/bahamas/lynden-pindling-international/nas4-the-lounge-nassau",
    "la.pAUA": "https://www.prioritypass.com/en-GB/lounges/aruba/queen-beatrix-international/aua-international-vip-lounge",
    "la.mAUA": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=AUA",
    "la.pAUA1": "https://www.prioritypass.com/en-GB/lounges/aruba/queen-beatrix-international/aua1-international-vip-lounge",
    "la.mAUA1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=AUA1",
    "la.pCUR": "https://www.prioritypass.com/en-GB/lounges/curacao/curacao-hato-international/cur-vip-lounge",
    "la.mCUR": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CUR",
    "la.pBGI": "https://www.prioritypass.com/en-GB/lounges/barbados/grantley-adams-international/bgi-airlines-executive-lounge",
    "la.mBGI": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BGI",
    "la.pTRI": "https://www.prioritypass.com/en-GB/lounges/trinidad-and-tobago/piarco-international/tri-v-i-p-flyers-club",
    "la.mTRI": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TRI",
    "la.pBAQ2": "https://www.prioritypass.com/en-GB/lounges/colombia/ernesto-cortissoz-international/baq2-cumbia-lounge",
    "la.mBAQ2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BAQ2",
    "la.pBAQ3": "https://www.prioritypass.com/en-GB/lounges/colombia/ernesto-cortissoz-international/baq3-macondo-lounge",
    "la.mBAQ3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=baq3",
    "la.pBAQ4": "https://www.prioritypass.com/en-GB/lounges/colombia/ernesto-cortissoz-international/baq4-sala-vip-lounge-las-americas",
    "la.mBAQ4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BAQ4",
    "la.pBGA1": "https://www.prioritypass.com/en-GB/lounges/colombia/palonegro-international/bga1-the-lounge-bucaramanga",
    "la.mBGA1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BGA1",
    "la.pBGA2": "https://www.prioritypass.com/es-LA/lounges/colombia/palonegro-international/bga2-harmony-lounge-bucaramanga",
    "la.mBGA2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BGA2",
    "la.d410729": "https://en.dragonpass.com.cn/lounge/410729",
    "la.pBOG9": "https://www.prioritypass.com/en-GB/lounges/colombia/el-dorado-international/bog9-el-dorado-lounge-international-departures",
    "la.mBOG9": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BOG9",
    "la.d399518": "https://en.dragonpass.com.cn/lounge/399518",
    "la.pBOG10": "https://www.prioritypass.com/en-GB/lounges/colombia/el-dorado-international/bog10-copa-club-international-departures",
    "la.mBOG10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BOG10",
    "la.pBOG11": "https://www.prioritypass.com/en-GB/lounges/colombia/el-dorado-international/bog11-the-lounge-bogota-domestic-departures-concourse-d",
    "la.mBOG11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=bog11",
    "la.pBOG15": "https://www.prioritypass.com/en-GB/lounges/colombia/el-dorado-international/bog15-zeppelin-lounge",
    "la.mBOG15": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BOG15",
    "la.pBOG14": "https://www.prioritypass.com/en-GB/lounges/colombia/el-dorado-international/bog14-harmony-lounge-bogota",
    "la.mBOG14": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BOG14",
    "la.d410725": "https://en.dragonpass.com.cn/lounge/410725",
    "la.d410726": "https://en.dragonpass.com.cn/lounge/410726",
    "la.d437163": "https://en.dragonpass.com.cn/lounge/437163",
    "la.pMDE1": "https://www.prioritypass.com/en-GB/lounges/colombia/jose-maria-cordova-international/mde1-the-lounge-medellin-nacional",
    "la.mMDE1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MDE1",
    "la.pMDE5": "https://www.prioritypass.com/en-GB/lounges/colombia/jose-maria-cordova-international/mde5-harmony-lounge-nacional",
    "la.mMDE5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MDE5",
    "la.pMDE2": "https://www.prioritypass.com/en-GB/lounges/colombia/jose-maria-cordova-international/mde2-the-lounge-medellin-international",
    "la.mMDE2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=mde2",
    "la.pMDE3": "https://www.prioritypass.com/en-GB/lounges/colombia/jose-maria-cordova-international/mde3-harmony-lounge-internacional",
    "la.mMDE3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MDE3",
    "la.pCTG1": "https://www.prioritypass.com/en-GB/lounges/colombia/cartagena-rafael-nunez/ctg1-avianca-sala-vip",
    "la.mCTG1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CTG1",
    "la.pCLO1": "https://www.prioritypass.com/en-GB/lounges/colombia/cali-a-bonilla-aragon-intl/clo1-avianca-sala-vip",
    "la.mCLO1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CLO1",
    "la.pCTG4": "https://www.prioritypass.com/en-GB/lounges/colombia/cartagena-rafael-nunez/ctg4-heroica-vip-lounge-ctg-intl",
    "la.mCTG4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CTG4",
    "la.pCTG5": "https://www.prioritypass.com/en-GB/lounges/colombia/cartagena-rafael-nunez/ctg5-heroica-vip-lounge-ctg-domestic",
    "la.mCTG5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CTG5",
    "la.pCLO4": "https://www.prioritypass.com/zh-Hant-TW/lounges/colombia/cali-a-bonilla-aragon-intl/clo4-sala-vip-lounge-las-americas",
    "la.mCLO4": "https://airport.mastercard.com/es/lounge-finder/lounge?loungecode=CLO4",
    "la.pCLO5": "https://www.prioritypass.com/en-GB/lounges/colombia/cali-a-bonilla-aragon-intl/clo5-elite-lounge",
    "la.mCLO5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CLO5",
    "la.pCLO6": "https://www.prioritypass.com/en-GB/lounges/colombia/cali-a-bonilla-aragon-intl/clo6-elite-air-lounge",
    "la.pUIO": "https://www.prioritypass.com/en-GB/lounges/ecuador/mariscal-sucre-international/uio-sala-vip-internacional",
    "la.mUIO": "https://airport.mastercard.com/es/lounge-finder/lounge?loungecode=UIO",
    "la.pUIO1": "https://www.prioritypass.com/en-GB/lounges/ecuador/mariscal-sucre-international/uio1-sala-vip-domestica",
    "la.mUIO1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=UIO1",
    "la.pUIO2": "https://www.prioritypass.com/en-GB/lounges/ecuador/mariscal-sucre-international/uio2-layover-stay",
    "la.mUIO2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=UIO2",
    "la.pGYE": "https://www.prioritypass.com/en-GB/lounges/ecuador/jose-joaquin-de-olmedo-international/gye-aeropuertos-vip-club",
    "la.mGYE": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GYE",
    "la.pGYE2": "https://www.prioritypass.com/en-GB/lounges/ecuador/jose-joaquin-de-olmedo-international/gye2-aeropuertos-vip-club",
    "la.mGYE2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GYE2",
    "la.pLIM11": "https://www.prioritypass.com/en-GB/lounges/peru/jorge-chavez-international/lim11-the-club-lim",
    "la.mLIM11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LIM11",
    "la.pLIM18": "https://www.prioritypass.com/en-GB/lounges/peru/jorge-chavez-international/lim18-the-club-lim-2",
    "la.mLIM18": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LIM18",
    "la.pLIM16": "https://www.prioritypass.com/en-GB/lounges/peru/jorge-chavez-international/lim16-the-club-at-lim-domestic",
    "la.mLIM16": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LIM16",
    "la.pCUZ2": "https://www.prioritypass.com/en-GB/lounges/peru/cusco-ava-international/cuz2-hanaq-vip-lounge-cusco",
    "la.mCUZ2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CUZ2",
    "la.pSCL8": "https://www.prioritypass.com/en-GB/lounges/chile/arturo-merino-benitez-international/scl8-skyteam-lounge",
    "la.mSCL8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SCL8",
    "la.pSCL11": "https://www.prioritypass.com/en-GB/lounges/chile/arturo-merino-benitez-international/scl11-salones-vip-pacific-club",
    "la.mSCL11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SCL11",
    "la.pSAN2": "https://www.prioritypass.com/en-GB/lounges/chile/arturo-merino-benitez-international/san2-salones-vip-pacific-club",
    "la.sclB": "https://salonesvip.cl/salon-santiago-nacional",
    "la.pSAN4": "https://www.prioritypass.com/en-GB/lounges/chile/arturo-merino-benitez-international/san4-the-lounge",
    "la.sclA": "https://salonesvip.cl/eng/salon-the-lounge-nacional",
    "la.mSAN4": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=SAN4",
    "la.pEZE3": "https://www.prioritypass.com/en-GB/lounges/argentina/ministro-pistarini-international/eze3-star-alliance-lounge-buenos-aires",
    "la.mEZE3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=EZE3",
    "la.pEZE6": "https://www.prioritypass.com/en-GB/lounges/argentina/ministro-pistarini-international/eze6-ezeiza-lounge",
    "la.mEZE6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=EZE6",
    "la.d437246": "https://en.dragonpass.com.cn/lounge/437246",
    "la.pEZE11": "https://www.prioritypass.com/zh-Hant-TW/lounges/argentina/ministro-pistarini-international/eze11-ezeiza-lounge-cabotaje",
    "la.mEZE11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=EZE11",
    "la.d501142": "https://en.dragonpass.com.cn/lounge/501142",
    "la.d3588779": "https://en.dragonpass.com.cn/lounge/3588779",
    "la.pAEP2": "https://www.prioritypass.com/en-GB/lounges/argentina/jorge-newbery-airpark/aep2-amae-lounge-aeroparque",
    "la.mAEP2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=AEP2",
    "la.pMVD2": "https://www.prioritypass.com/en-GB/lounges/uruguay/carrasco-gral-cesareo-l-berisso-international/mvd2-aeropuertos-vip-club-partidas",
    "la.mMVD2": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=MVD2",
    "la.pASU1": "https://www.prioritypass.com/es-LA/lounges/paraguay/silvio-pettirossi-international/asu1-vip-gold",
    "la.mASU1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ASU1",
    "la.pVVI1": "https://www.prioritypass.com/en-GB/lounges/bolivia/viru-viru-international/vvi1-vip-lounge-santa-cruz-de-la-sierra",
    "la.mVVI1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=VVI1",
    "la.pVVI2": "https://www.prioritypass.com/en-GB/lounges/bolivia/viru-viru-international/vvi2-the-lounge-vip",
    "la.mVVI2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=VVI2",
    "la.pVVI3": "https://www.prioritypass.com/en-GB/lounges/bolivia/viru-viru-international/vvi3-the-lounge-vip",
    "la.mVVI3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=VVI3",
    "la.d4192387": "https://en.dragonpass.com.cn/lounge/4192387",
    "la.pGRU21": "https://www.prioritypass.com/en-GB/lounges/brazil/sao-paulo-guarulhos-governador-andre-franco-montoro-international/gru21-w-lounge-guarulhos",
    "la.mGRU21": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GRU21",
    "la.d412815": "https://en.dragonpass.com.cn/lounge/412815",
    "la.mGRU23": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GRU23",
    "la.pGRU24": "https://www.prioritypass.com/en-GB/lounges/brazil/sao-paulo-guarulhos-governador-andre-franco-montoro-international/gru24-w-premium-lounge-the-west",
    "la.mGRU24": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GRU24",
    "la.pGRU26": "https://www.prioritypass.com/en-GB/lounges/brazil/sao-paulo-guarulhos-governador-andre-franco-montoro-international/gru26-the-lounge-sao-paulo-international",
    "la.mGRU26": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GRU26",
    "la.pGRU27": "https://www.prioritypass.com/en-GB/lounges/brazil/sao-paulo-guarulhos-governador-andre-franco-montoro-international/gru27-the-lounge-sao-paulo-domestic",
    "la.mGRU27": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GRU27",
    "la.pGRU30": "https://www.prioritypass.com/en-GB/lounges/brazil/sao-paulo-guarulhos-governador-andre-franco-montoro-international/gru30-advantage-vip-lounge",
    "la.mGRU30": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GRU30",
    "la.d413204": "https://en.dragonpass.com.cn/lounge/413204",
    "la.d413461": "https://en.dragonpass.com.cn/lounge/413461",
    "la.d362619": "https://en.dragonpass.com.cn/lounge/362619",
    "la.gol": "https://www.voegol.com.br/pt-br/servicos-gol/lounge-gol-smiles",
    "la.d406023": "https://en.dragonpass.com.cn/lounge/406023",
    "la.pGIG2": "https://www.prioritypass.com/en-GB/lounges/brazil/rio-de-janeiro-galeao-international/gig2-lounge-gol-smiles-international",
    "la.pGIG9": "https://www.prioritypass.com/en-GB/lounges/brazil/rio-de-janeiro-galeao-international/gig9-lounge-gol-smiles-domestic",
    "la.mGIG9": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GIG9",
    "la.d362621": "https://en.dragonpass.com.cn/lounge/362621",
    "la.pGIG16": "https://www.prioritypass.com/en-GB/lounges/brazil/rio-de-janeiro-galeao-international/gig16-flybondi-by-global-lounge-network",
    "la.mGIG16": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GIG16",
    "la.pGIG7": "https://www.prioritypass.com/en-GB/lounges/brazil/rio-de-janeiro-galeao-international/gig7-plaza-premium-lounge",
    "la.mGIG7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GIG7",
    "la.d8010": "https://en.dragonpass.com.cn/lounge/8010",
    "la.d8009": "https://en.dragonpass.com.cn/lounge/8009",
    "la.pGIG8": "https://www.prioritypass.com/en-GB/lounges/brazil/rio-de-janeiro-galeao-international/gig8-plaza-premium-lounge",
    "la.mGIG8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GIG8",
    "la.d8011": "https://en.dragonpass.com.cn/lounge/8011",
    "la.plG": "https://www.plazapremiumlounge.com/en-uk/find/americas/brazil/rio-de-janeiro/rio-de-janeiro-riogaleao-tom-jobim-international/arrivals-terminal-two",
    "la.pBSB": "https://www.prioritypass.com/en-GB/lounges/brazil/brasilia-international-presidente-j-kubitschek-intl/bsb-aeroportos-vip-club",
    "la.mBSB": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BSB",
    "la.pBSB1": "https://www.prioritypass.com/en-GB/lounges/brazil/brasilia-international-presidente-j-kubitschek-intl/bsb1-aeroportos-vip-club",
    "la.mBSB1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BSB1",
    "la.pBSB2": "https://www.prioritypass.com/en-GB/lounges/brazil/brasilia-international-presidente-j-kubitschek-intl/bsb2-vip-express-club-pier-sul",
    "la.mBSB2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BSB2",
    "la.pBSB3": "https://www.prioritypass.com/en-GB/lounges/brazil/brasilia-international-presidente-j-kubitschek-intl/bsb3-vip-express-club-pier-norte",
    "la.mBSB3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BSB3",
    "la.pVCP3": "https://www.prioritypass.com/en-GB/lounges/brazil/viracopos-campinas-international/vcp3-ambaar-club",
    "la.mVCP3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=VCP3",
    "la.pVCP8": "https://www.prioritypass.com/en-GB/lounges/brazil/viracopos-campinas-international/vcp8-the-lounge-viracopos",
    "la.mVCP8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=VCP8",
    "la.pVCP12": "https://www.prioritypass.com/en-GB/lounges/brazil/viracopos-campinas-international/vcp12-advantage-vip-lounge-regular-entrance",
    "la.mVCP12": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=VCP12F",
    "la.avlocal": "https://www.avianca.com/es/experiencia-avianca/en-el-aeropuerto/salas-vip",
    "la.cmcity": "https://aeropuertolasamericas.com/servicios-premium/salas-vip/",
    "af.pJNB7": "https://www.prioritypass.com/en-GB/lounges/south-africa/o-r-tambo-international/jnb7-aspire-lounge",
    "af.mJNB7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JNB7",
    "af.pJNB3": "https://www.prioritypass.com/en-GB/lounges/south-africa/o-r-tambo-international/jnb3-shongololo-lounge",
    "af.mJNB3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JNB3",
    "af.pJNB5": "https://www.prioritypass.com/en-GB/lounges/south-africa/o-r-tambo-international/jnb5-mashonzha-lounge",
    "af.mJNB5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JNB5",
    "af.pJNB": "https://www.prioritypass.com/en-GB/lounges/south-africa/o-r-tambo-international/jnb-ort-sky-lounge",
    "af.mJNB": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JNB",
    "af.pJNB4": "https://www.prioritypass.com/en-GB/lounges/south-africa/o-r-tambo-international/jnb4-bidvest-premier-lounge",
    "af.mJNB4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JNB4",
    "af.d101502": "https://en.dragonpass.com.cn/lounge/101502",
    "af.d101498": "https://en.dragonpass.com.cn/lounge/101498",
    "af.pCPT4": "https://www.prioritypass.com/en-GB/lounges/south-africa/cape-town-international/cpt4-bidvest-premier-lounge",
    "af.mCPT4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CPT4",
    "af.d431521": "https://en.dragonpass.com.cn/lounge/431521",
    "af.pCPT": "https://www.prioritypass.com/en-GB/lounges/south-africa/cape-town-international/cpt-bidvest-premier-lounge",
    "af.mCPT": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CPT",
    "af.d101497": "https://en.dragonpass.com.cn/lounge/101497",
    "af.pDUR": "https://www.prioritypass.com/en-GB/lounges/south-africa/king-shaka-international/dur-bidvest-premier-lounge",
    "af.mDUR": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DUR",
    "af.d101505": "https://en.dragonpass.com.cn/lounge/101505",
    "af.pDUR1": "https://www.prioritypass.com/en-GB/lounges/south-africa/king-shaka-international/dur1-umphafa-lounge",
    "af.mDUR1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DUR1",
    "af.d101152": "https://en.dragonpass.com.cn/lounge/101152",
    "af.pPLZ": "https://www.prioritypass.com/en-GB/lounges/south-africa/port-elizabeth/plz-bidvest-premier-lounge",
    "af.mPLZ": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PLZ",
    "af.pGRJ": "https://www.prioritypass.com/en-GB/lounges/south-africa/george/grj-bidvest-premier-lounge",
    "af.mGRJ": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GRJ",
    "af.pELS": "https://www.prioritypass.com/en-GB/lounges/south-africa/east-london/els-bidvest-premier-lounge",
    "af.mELS": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ELS",
    "af.pHLA": "https://www.prioritypass.com/en-GB/lounges/south-africa/lanseria-international/hla-bidvest-premier-lounge",
    "af.mHLA": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HLA",
    "af.pBFN": "https://www.prioritypass.com/en-GB/lounges/south-africa/bloemfontein/bfn-bidvest-premier-lounge",
    "af.mBFN": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BFN",
    "af.d101878": "https://en.dragonpass.com.cn/lounge/101878",
    "af.pCAI4": "https://www.prioritypass.com/en-GB/lounges/egypt/cairo-international/cai4-cac-lounge-by-plaza-premium-lounge-and-eas",
    "af.mCAI4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=cai4",
    "af.d101877": "https://en.dragonpass.com.cn/lounge/101877",
    "af.ax1": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/CAI/plaza-premium-lounge-by-cac-eas-terminal-1-UbdpVLe1O4",
    "af.pCAI5": "https://www.prioritypass.com/en-GB/lounges/egypt/cairo-international/cai5-cac-lounge-by-plaza-premium-lounge-and-eas",
    "af.mCAI5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CAI5",
    "af.d345364": "https://en.dragonpass.com.cn/lounge/345364",
    "af.ax2": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/CAI/CAC-Lounge-by-Plaza-Premium-Lounge-EAS--2-Sc6PnmvCK6/",
    "af.pCAI23": "https://www.prioritypass.com/en-GB/lounges/egypt/cairo-international/cai23-cac-lounge-by-plaza-premium-lounge-and-eas-t3-lounge-new",
    "af.mCAI23": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CAI23",
    "af.ax3F": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/CAI/CAC-Lounge-by-Plaza-Premium-Lounge-EAS-Terminal-3F-EfZGsI1FyX/",
    "af.pCAI24": "https://www.prioritypass.com/en-GB/lounges/egypt/cairo-international/cai24-cac-lounge-by-plaza-premium-lounge-and-eas",
    "af.mCAI24": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CAI24",
    "af.d473920": "https://en.dragonpass.com.cn/lounge/473920",
    "af.plS": "https://www.plazapremiumlounge.com/en-uk/find/india-middle-east-south-africa/egypt/cairo/cairo-international-airport-cai/cac-lounge-by-plaza-premium-lounge-eas-interna-2",
    "af.ax3S": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/CAI/CAC-Lounge-by-Plaza-Premium-Lounge-EAS-A-rogare-3S-r7yPFf4hTD/",
    "af.pCAI7": "https://www.prioritypass.com/en-GB/lounges/egypt/cairo-international/cai7-ahlein-premium-lounge",
    "af.mCAI7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CAI7",
    "af.d398393": "https://en.dragonpass.com.cn/lounge/398393",
    "af.pCAI21": "https://www.prioritypass.com/en-GB/lounges/egypt/cairo-international/cai21-ahlein-emerald-lounge",
    "af.mCAI21": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CAI21",
    "af.d3994413": "https://en.dragonpass.com.cn/lounge/3994413",
    "af.pCAI19": "https://www.prioritypass.com/en-GB/lounges/egypt/cairo-international/cai19-ahlein-lounge",
    "af.mCAI19": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CAI19",
    "af.d501803": "https://en.dragonpass.com.cn/lounge/501803",
    "af.pSSH": "https://www.prioritypass.com/es-LA/lounges/egypt/sharm-el-sheikh-international/ssh-pearl-lounge",
    "af.mSSH": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SSH",
    "af.d303489": "https://en.dragonpass.com.cn/lounge/303489",
    "af.pSSH1": "https://www.prioritypass.com/en-GB/lounges/egypt/sharm-el-sheikh-international/ssh1-pearl-lounge",
    "af.mSSH1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SSH1",
    "af.pSSH2": "https://www.prioritypass.com/en-GB/lounges/egypt/sharm-el-sheikh-international/ssh2-pearl-lounge",
    "af.mSSH2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SSH2",
    "af.pHRG1": "https://www.prioritypass.com/en-GB/lounges/egypt/hurghada-international/hrg1-pearl-lounge",
    "af.mHRG1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HRG1",
    "af.pHRG3": "https://www.prioritypass.com/it-IT/lounges/egypt/hurghada-international/hrg3-pearl-lounge",
    "af.mHRG3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HRG3",
    "af.pHRG2": "https://www.prioritypass.com/en-GB/lounges/egypt/hurghada-international/hrg2-pearl-lounge",
    "af.mHRG2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HRG2",
    "af.pHBE": "https://www.prioritypass.com/en-GB/lounges/egypt/borg-el-arab-international/hbe-pearl-lounge",
    "af.mHBE": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HBE",
    "af.pHBE1": "https://www.prioritypass.com/en-GB/lounges/egypt/borg-el-arab-international/hbe1-pearl-lounge",
    "af.mHBE1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HBE1",
    "af.pLXR": "https://www.prioritypass.com/en-GB/lounges/egypt/luxor-international/lxr-pearl-lounge-lxr-int",
    "af.mLXR": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LXR",
    "af.pLXR1": "https://www.prioritypass.com/en-GB/lounges/egypt/luxor-international/lxr1-pearl-lounge-lxr-dom",
    "af.mLXR1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LXR1",
    "af.pCMN8": "https://www.prioritypass.com/en-GB/lounges/morocco/casablanca-mohammed-v-intl/cmn8-casablanca-aspire-lounge",
    "af.mCMN8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CMN8",
    "af.pCMN7": "https://www.prioritypass.com/zh-Hant-TW/lounges/morocco/casablanca-mohammed-v-intl/cmn7-aspire-executive-lounge-casablanca",
    "af.mCMN7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CMN7",
    "af.pRAK4": "https://www.prioritypass.com/en-GB/lounges/morocco/marrakesh-menara/rak4-aspire-lounge-marrakech",
    "af.mRAK4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=RAK4",
    "af.pTNG2": "https://www.prioritypass.com/en-GB/lounges/morocco/tangier-ibn-battouta/tng2-tangier-aspire-lounge",
    "af.mTNG2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TNG2",
    "af.pAGA3": "https://www.prioritypass.com/en-GB/lounges/morocco/agadir-al-massira/aga3-agadir-aspire-lounge",
    "af.mAGA3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=AGA3",
    "af.pFEZ4": "https://www.prioritypass.com/en-GB/lounges/morocco/fes-saiss/fez4-aspire-executive-lounge",
    "af.mFEZ4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=FEZ4",
    "af.pTUN2": "https://www.prioritypass.com/en-GB/lounges/tunisia/tunis-carthage-international/tun2-privilege-lounge-tunis",
    "af.mTUN2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TUN2",
    "af.d4083150": "https://en.dragonpass.com.cn/lounge/4083150",
    "af.d425662": "https://en.dragonpass.com.cn/lounge/425662",
    "af.d385033": "https://en.dragonpass.com.cn/lounge/385033",
    "af.pNBO": "https://www.prioritypass.com/es-LA/lounges/kenya/jomo-kenyatta-international/nbo-mara-lounge",
    "af.mNBO": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=NBO",
    "af.pNBO1": "https://www.prioritypass.com/en-GB/lounges/kenya/jomo-kenyatta-international/nbo1-mount-kenya-lounge",
    "af.mNBO1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=NBO1",
    "af.pNBO2": "https://www.prioritypass.com/en-GB/lounges/kenya/jomo-kenyatta-international/nbo2-turkish-airlines-star-alliance-lounge",
    "af.mNBO2": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=NBO2",
    "af.d499704": "https://en.dragonpass.com.cn/lounge/499704",
    "af.pNBO3": "https://www.prioritypass.com/en-GB/lounges/kenya/jomo-kenyatta-international/nbo3-aspire-nairobi",
    "af.mNBO3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=NBO3",
    "af.d352521": "https://en.dragonpass.com.cn/lounge/352521",
    "af.pNBO5": "https://www.prioritypass.com/en-GB/lounges/kenya/jomo-kenyatta-international/nbo5-plaza-premium-lounge",
    "af.mNBO5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=NBO5",
    "af.nboOp": "https://www.plazapremiumlounge.com/en-uk/find/india-middle-east-south-africa/kenya/nairobi/jomo-kenyatta-international-airport/plaza-premium-lounge-nairobi",
    "af.axNBO": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/NBO/Plaza-Premium-Lounge-Terminal-1C-ulOxVm7eFc/",
    "af.d3941888": "https://en.dragonpass.com.cn/lounge/3941888",
    "af.d3942578": "https://en.dragonpass.com.cn/lounge/3942578",
    "af.d3942664": "https://en.dragonpass.com.cn/lounge/3942664",
    "af.pMBA": "https://www.prioritypass.com/en-GB/lounges/kenya/moi-international/mba-safari-comfort-lounge",
    "af.mMBA": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MBA",
    "af.pMBA1": "https://www.prioritypass.com/en-GB/lounges/kenya/moi-international/mba1-safari-vip-lounge",
    "af.mMBA1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MBA1",
    "af.pMBA2": "https://www.prioritypass.com/en-GB/lounges/kenya/moi-international/mba2-bosphorus-lounge",
    "af.mMBA2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MBA2",
    "af.pMBA3": "https://www.prioritypass.com/en-GB/lounges/kenya/moi-international/mba3-bosphorus-domestic-lounge",
    "af.pADD": "https://www.prioritypass.com/en-GB/lounges/ethiopia/bole-international/add-plaza-premium-lounge",
    "af.mADD": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ADD",
    "af.d416604": "https://en.dragonpass.com.cn/lounge/416604",
    "af.axADD": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/ADD/plaza-premium-lounge-terminal-2-Aq79YpI7fD/",
    "af.pDAR": "https://www.prioritypass.com/en-GB/lounges/tanzania/julius-nyerere-international/dar-cip-lounge",
    "af.mDAR": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DAR",
    "af.pDAR1": "https://www.prioritypass.com/zh-Hant-TW/lounges/tanzania/julius-nyerere-international/dar1-twiga-business-lounge",
    "af.mDAR1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=dar1",
    "af.d416490": "https://en.dragonpass.com.cn/lounge/416490",
    "af.pDAR2": "https://www.prioritypass.com/en-GB/lounges/tanzania/julius-nyerere-international/dar2-equity-aviation-lounge",
    "af.mDAR2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DAR2",
    "af.pJRO1": "https://www.prioritypass.com/en-GB/lounges/tanzania/kilimanjaro-international/jro1-twiga-lounge-by-aspire",
    "af.mJRO1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JRO1",
    "af.pZNZ1": "https://www.prioritypass.com/en-GB/lounges/tanzania/abeid-amani-karume-international/znz1-paradise-arrival-business-lounge",
    "af.mZNZ1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ZNZ1",
    "af.pZNZ3": "https://www.prioritypass.com/en-GB/lounges/tanzania/abeid-amani-karume-international/znz3-marhaba-zanzibar-south-y3",
    "af.mZNZ3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ZNZ3",
    "af.pZNZ5": "https://www.prioritypass.com/en-GB/lounges/tanzania/abeid-amani-karume-international/znz5-the-premium-lounge-departures",
    "af.mZNZ5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ZNZ5",
    "af.pKGL": "https://www.prioritypass.com/en-GB/lounges/rwanda/kigali-international-kanombe/kgl-pearl-lounge",
    "af.mKGL": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KGL",
    "af.pENT": "https://www.prioritypass.com/en-GB/lounges/uganda/entebbe-international/ent-karibuni-lounge",
    "af.mENT": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ENT",
    "af.pSEZ": "https://www.prioritypass.com/en-GB/lounges/seychelles/seychelles-international/sez-salon-vallee-de-mai",
    "af.mSEZ": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SEZ",
    "af.pSEZ1": "https://www.prioritypass.com/en-GB/lounges/seychelles/seychelles-international/sez1-payanke-lounge",
    "af.mSEZ1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SEZ1",
    "af.d399173": "https://en.dragonpass.com.cn/lounge/399173",
    "af.pMRU": "https://www.prioritypass.com/en-GB/lounges/mauritius/sir-seewoosagur-ramgoolam-international/mru-amedee-maingard-lounge",
    "af.mMRU": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MRU",
    "af.pMRU1": "https://www.prioritypass.com/en-GB/lounges/mauritius/sir-seewoosagur-ramgoolam-international/mru1-salon-nenuphar",
    "af.mMRU1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MRU1",
    "af.pTNR": "https://www.prioritypass.com/en-GB/lounges/madagascar/ivato-international/tnr-ivato-primeclass-lounge",
    "af.mTNR": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=TNR",
    "af.pACC": "https://www.prioritypass.com/en-GB/lounges/ghana/kotoka-international/acc-adinkra-lounge",
    "af.mACC": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ACC",
    "af.pACC1": "https://www.prioritypass.com/en-GB/lounges/ghana/kotoka-international/acc1-akwaaba-pearl-lounge",
    "af.mACC1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ACC1",
    "af.pACC2": "https://www.prioritypass.com/en-GB/lounges/ghana/kotoka-international/acc2-sanbra-priority-lounge",
    "af.mACC2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ACC2",
    "af.pACC3": "https://www.prioritypass.com/en-GB/lounges/ghana/kotoka-international/acc3-adinkra-lounge",
    "af.mACC3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ACC3",
    "af.pLOS1": "https://www.prioritypass.com/en-GB/lounges/nigeria/murtala-muhammed-international/los1-sds-lounge-services",
    "af.mLOS1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LOS1",
    "af.pLOS5": "https://www.prioritypass.com/en-GB/lounges/nigeria/murtala-muhammed-international/los5-skyway-premium-lounge",
    "af.mLOS5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LOS5",
    "af.pLOS7": "https://www.prioritypass.com/en-GB/lounges/nigeria/murtala-muhammed-international/los7-llegada-arrival-lounge",
    "af.mLOS7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LOS7",
    "af.pLOS8": "https://www.prioritypass.com/en-GB/lounges/nigeria/murtala-muhammed-international/los8-llegada-arrival-lounge",
    "af.mLOS8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LOS8",
    "af.pLOS12": "https://www.prioritypass.com/en-GB/lounges/nigeria/murtala-muhammed-international/los12-the-atelier-lounge",
    "af.mLOS12": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LOS12",
    "af.pLOS6": "https://www.prioritypass.com/en-GB/lounges/nigeria/murtala-muhammed-international/los6-the-gabfol-lounge",
    "af.mLOS6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LOS6",
    "af.d303442": "https://en.dragonpass.com.cn/lounge/303442",
    "af.pLOS13": "https://www.prioritypass.com/en-GB/lounges/nigeria/murtala-muhammed-international/los13-lounge-one-altclub",
    "af.mLOS13": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LOS13",
    "af.pLOS2": "https://www.prioritypass.com/en-GB/lounges/nigeria/murtala-muhammed-international/los2-vip-lounge",
    "af.mLOS4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=LOS4",
    "af.pABV1": "https://www.prioritypass.com/en-GB/lounges/nigeria/nnamdi-azikiwe-international/abv1-sds-lounge",
    "af.mABV1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ABV1",
    "af.pABV6": "https://www.prioritypass.com/en-GB/lounges/nigeria/nnamdi-azikiwe-international/abv6-pearl-lounge",
    "af.mABV6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ABV6",
    "af.pABV4": "https://www.prioritypass.com/en-GB/lounges/nigeria/nnamdi-azikiwe-international/abv4-the-gabfol-lounge",
    "af.mABV4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ABV4",
    "af.pABV2": "https://www.prioritypass.com/en-GB/lounges/nigeria/nnamdi-azikiwe-international/abv2-lounge-one",
    "af.mABV2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ABV2",
    "af.pABV3": "https://www.prioritypass.com/en-GB/lounges/nigeria/nnamdi-azikiwe-international/abv3-9tysix-lounge",
    "af.mABV3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ABV3",
    "af.pABV5": "https://www.prioritypass.com/en-GB/lounges/nigeria/nnamdi-azikiwe-international/abv5-airspace-lounge",
    "af.mABV5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ABV5",
    "af.pDLA": "https://www.prioritypass.com/en-GB/lounges/cameroon/douala-international/dla-club-market-vip-lounge",
    "af.mDLA": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DLA",
    "af.pDLA1": "https://www.prioritypass.com/en-GB/lounges/cameroon/douala-international/dla1-air-france-lounge",
    "af.mDLA1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DLA1",
    "af.pWDH2": "https://www.prioritypass.com/en-GB/lounges/namibia/hosea-kutako-international/wdh2-paragon-premium-lounge",
    "af.mWDH2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=WDH2",
    "af.d3573901": "https://en.dragonpass.com.cn/lounge/3573901",
    "af.pVFA": "https://www.prioritypass.com/en-GB/lounges/zimbabwe/victoria-falls/vfa-dzimbahwe-executive-lounge",
    "af.mVFA": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=VFA",
    "af.pVFA3": "https://www.prioritypass.com/en-GB/lounges/zimbabwe/victoria-falls/vfa3-pearl-lounge",
    "af.mVFA3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=VFA3",
    "af.pVFA1": "https://www.prioritypass.com/en-GB/lounges/zimbabwe/victoria-falls/vfa1-makuwa-lounge",
    "af.mVFA1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=VFA1",
    "af.pVFA2": "https://www.prioritypass.com/en-GB/lounges/zimbabwe/victoria-falls/vfa2-makuwa-lounge",
    "af.mVFA2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=VFA2",
    "af.pLUN1": "https://www.prioritypass.com/en-GB/lounges/zambia/kenneth-kaunda-international/lun1-pearl-lounge-zambia",
    "af.mLUN1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=lun1",
    "af.pLVI2": "https://www.prioritypass.com/en-GB/lounges/zambia/harry-mwanga-nkumbula-international/lvi2-conniek-livingstone-lounge",
    "af.mLVI2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=lvi2",
    "af.pHRE": "https://www.prioritypass.com/en-GB/lounges/zimbabwe/harare-international/hre-khami-lounge",
    "af.mHRE": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HRE",
    "af.pHRE1": "https://www.prioritypass.com/en-GB/lounges/zimbabwe/harare-international/hre1-the-lounge",
    "af.mHRE1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HRE1",
    "af.pHRE2": "https://www.prioritypass.com/en-GB/lounges/zimbabwe/harare-international/hre2-pearl-lounge",
    "af.mHRE2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HRE2",
    "af.pHRE3": "https://www.prioritypass.com/en-GB/lounges/zimbabwe/harare-international/hre3-premium-luxury-lounge-private",
    "af.mHRE3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HRE3",
    "af.pHRE4": "https://www.prioritypass.com/en-GB/lounges/zimbabwe/harare-international/hre4-blueberry-premium-lounge",
    "af.mHRE4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HRE4",
    "af.pMPM1": "https://www.prioritypass.com/en-GB/lounges/mozambique/maputo-international/mpm1-executivo-2000-lounge",
    "af.mMPM1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MPM1",
    "af.pMPM2": "https://www.prioritypass.com/en-GB/lounges/mozambique/maputo-international/mpm2-executivo-2000",
    "af.mMPM2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MPM2",
    "af.mMPM3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MPM3",
    "af.pGBE": "https://www.prioritypass.com/en-GB/lounges/botswana/sir-seretse-khama-international/gbe-nthula-lounge",
    "af.mGBE": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GBE",
    "af.pGBE1": "https://www.prioritypass.com/en-GB/lounges/botswana/sir-seretse-khama-international/gbe1-pula-lounge",
    "af.mGBE1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GBE1",
    "af.pGBE2": "https://www.prioritypass.com/en-GB/lounges/botswana/sir-seretse-khama-international/gbe2-nthula-lounge",
    "af.mGBE2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=GBE2",
    "af.d102225": "https://en.dragonpass.com.cn/lounge/102225",
    "af.d102224": "https://en.dragonpass.com.cn/lounge/102224",
    "af.d102222": "https://en.dragonpass.com.cn/lounge/102222",
    "oc.mArr": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SYD19",
    "oc.dcArr": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Australia.Sydney.plaza-premium-lounge-international-arrivals-2.SYD19/",
    "oc.pThe": "https://www.prioritypass.com/en-GB/lounges/australia/sydney-kingsford-smith/syd16l-the-house",
    "oc.mThe": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SYD16L",
    "oc.dThe": "https://en.dragonpass.com.cn/lounge/382219",
    "oc.dcThe": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Australia.Sydney.the-house-1.SYD16L/",
    "oc.pAsp": "https://www.prioritypass.com/en-GB/lounges/australia/melbourne/mel11l-the-house",
    "oc.mAsp": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MEL11L",
    "oc.dAsp": "https://en.dragonpass.com.cn/lounge/382215",
    "oc.dcAsp": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Australia.Melbourne.the-house.MEL11L/",
    "oc.operator": "https://www.rex.com.au/ff/LoungeBenefit.aspx?pos=lprl",
    "oc.pSYR": "https://www.prioritypass.com/en-GB/lounges/australia/sydney-kingsford-smith/syd13-rex-lounge",
    "oc.mSYR": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SYD13",
    "oc.dcSYR": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Australia.Sydney.rex-lounge.SYD13/",
    "oc.pMLR": "https://www.prioritypass.com/en-GB/lounges/australia/melbourne/mel5-rex-lounge",
    "oc.mMLR": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MEL5",
    "oc.dcMLR": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Australia.Melbourne.rex-lounge-1.MEL5/",
    "oc.pADR": "https://www.prioritypass.com/en-GB/lounges/australia/adelaide/adl-rex-lounge",
    "oc.mADR": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ADL",
    "oc.syd2": "https://www.plazapremiumlounge.com/en-uk/find/Asia/Australia/Sydney/Sydney-Airport/Plaza-Premium-Lounge-Dom-Dep-T2",
    "oc.aSYD": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/SYD/Plaza-Premium-Lounge-Terminal-2-Domestic--ozRKVeveld/",
    "oc.pMEL": "https://www.prioritypass.com/zh-Hant-TW/lounges/australia/melbourne/mel6-plaza-premium-lounge",
    "oc.mMEL": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MEL6",
    "oc.dcMEL": "https://www.dinersclub.com/cardmembers/airport-lounges-details.Australia.Melbourne.plaza-premium-lounge-41.MEL6/",
    "oc.aMEL": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/MEL/Plaza-Premium-Lounge-Terminal-2-International-Departures-6I2WcQVJXf/",
    "oc.pADL": "https://www.prioritypass.com/en-GB/lounges/australia/adelaide/adl4-plaza-premium-lounge",
    "oc.mADL": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ADL4",
    "oc.aADL": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/ADL/Plaza-Premium-Lounge-Terminal-1-seD2NBAFoV/",
    "oc.pADLd": "https://www.prioritypass.com/en-GB/lounges/australia/adelaide/adl5-plaza-premium-lounge",
    "oc.mADLd": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ADL5",
    "oc.dADLd": "https://en.dragonpass.com.cn/lounge/4798447",
    "oc.aADLd": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/ADL/Plaza-Premium-Lounge-Domestic-Departures--1-oPTrmtnX6G/",
    "oc.wsiOpen": "https://www.wsiairport.com.au/corporate/media-releases/premium-travel-takes-wsi",
    "oc.wsiSq": "https://www.singaporeair.com/en_UK/id/flying-withus/before-the-flight/lounges/partner/",
    "oc.wsi": "https://www.wsiairport.com.au/premium-journey-wsi",
    "oc.aspire": "https://www.aspirelounges.com/airport-lounges/perth-international-airport-aspire-lounge",
    "oc.ep": "https://www.perthairport.com.au/at-the-airport/facilities-and-services/",
    "oc.dPER": "https://en.dragonpass.com.cn/lounge/426087",
    "oc.nzch": "https://www.christchurchairport.co.nz/travellers/at-the-airport/information-and-services/airline-lounges/",
    "oc.aCHC": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/CHC/Manaia-Lounge-Terminal-Internacional-BwYlXjEoYU/",
    "oc.mCHC": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=CHC",
    "oc.dCHC": "https://en.dragonpass.com.cn/lounge/340923",
    "oc.zq": "https://www.queenstownairport.co.nz/at-the-airport/eat-and-drink/manaia-lounge/",
    "oc.plZqn": "https://www.plazapremiumlounge.com/en-uk/find/asia/new-zealand/queenstown/queenstown-airport/manaia-lounge",
    "oc.pZQN": "https://www.prioritypass.com/en-GB/lounges/new-zealand/queenstown/zqn-manaia-lounge",
    "oc.mZQN": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ZQN",
    "oc.dZQN": "https://en.dragonpass.com.cn/lounge/340925",
    "oc.aZQN": "https://www.americanexpress.com/zh-tw/travel/lounges/the-platinum-card/ZQN/Manaia-Lounge-Terminal-Internacional-K7H111l3YJ/",
    "oc.pNAN": "https://www.prioritypass.com/en-GB/lounges/fiji/nadi-international/nan1-fiji-airways-premier-lounge",
    "oc.mNAN": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=NAN1",
    "oc.gm": "https://www.guamairport.com/passenger/passenger-services/airport-lounges",
    "oc.dGUM": "https://en.dragonpass.com.cn/lounge/101143",
    "oc.pSPN": "https://www.prioritypass.com/en-GB/lounges/northern-mariana-islands/saipan-international-francisco-c-ada-intl/spn-hafa-adai-garden",
    "oc.mSPN": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SPN",
    "oc.closure": "https://www.plazapremiumlounge.com/en-uk/find/asia/australia/brisbane/brisbane-airport/international-departures-near-gate-seventy-seven",
    "oc.dPER2": "https://en.dragonpass.com.cn/lounge/426088",
    "oc.dSky": "https://en.dragonpass.com.cn/lounge/6802",
    "as.d101016": "https://en.dragonpass.com.cn/lounge/101016",
    "as.pDXB8": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/dubai-international/dxb8-marhaba-lounge",
    "as.mDXB8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DXB8",
    "as.d339998": "https://en.dragonpass.com.cn/lounge/339998",
    "as.pDXB": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/dubai-international/dxb-ahlan-business-class-lounge",
    "as.mDXB": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DXB",
    "as.d339993": "https://en.dragonpass.com.cn/lounge/339993",
    "as.pDXB20": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/dubai-international/dxb20-ahlan-lounge",
    "as.mDXB20": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DXB20",
    "as.pDXB5": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/dubai-international/dxb5-marhaba-lounge",
    "as.mDXB5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DXB5",
    "as.d101017": "https://en.dragonpass.com.cn/lounge/101017",
    "as.pDXB11": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/dubai-international/dxb11-plaza-premium-lounge",
    "as.mDXB11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DXB11",
    "as.d399003": "https://en.dragonpass.com.cn/lounge/399003",
    "as.pDXB16": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/dubai-international/dxb16-ahlan-lounge",
    "as.mDXB16": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DXB16",
    "as.pDXB3": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/dubai-international/dxb3-marhaba-lounge",
    "as.mDXB3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DXB3",
    "as.pDXB6": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/dubai-international/dxb6-ahlan-lounge-at-b",
    "as.mDXB6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DXB6",
    "as.pDXB13": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/dubai-international/dxb13-ahlan-lounge-c13",
    "as.mDXB13": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DXB13",
    "as.d491995": "https://en.dragonpass.com.cn/lounge/491995",
    "as.d339995": "https://en.dragonpass.com.cn/lounge/339995",
    "as.d500080": "https://en.dragonpass.com.cn/lounge/500080",
    "as.pSHJ": "https://www.prioritypass.com/en-GB/lounges/united-arab-emirates/sharjah-international/shj-the-lounge",
    "as.mSHJ": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=shj",
    "as.d101906": "https://en.dragonpass.com.cn/lounge/101906",
    "as.pMCT5": "https://www.prioritypass.com/en-GB/lounges/oman/muscat-international/mct5-primeclass-lounge",
    "as.mMCT5": "https://airport.mastercard.com/lounge-finder/lounge?loungecode=mct5",
    "as.d398597": "https://en.dragonpass.com.cn/lounge/398597",
    "as.pKWI5": "https://www.prioritypass.com/en-GB/lounges/kuwait/kuwait-international/kwi5-kuwait-airways-dasman-lounge",
    "as.mKWI5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KWI5",
    "as.pKWI4": "https://www.prioritypass.com/en-GB/lounges/kuwait/kuwait-international/kwi4-dasman-premier-lounge",
    "as.mKWI4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KWI4",
    "as.pKWI8": "https://www.prioritypass.com/en-GB/lounges/kuwait/kuwait-international/kwi8-hayakom-lounge",
    "as.mKWI8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KWI8",
    "as.pAMM1": "https://www.prioritypass.com/en-GB/lounges/jordan/queen-alia-international/amm1-crown-lounge",
    "as.mAMM1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=AMM1",
    "as.pAMM4": "https://www.prioritypass.com/en-GB/lounges/jordan/queen-alia-international/amm4-plaza-premium-lounge",
    "as.mAMM4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=AMM4",
    "as.pRUH12": "https://www.prioritypass.com/en-GB/lounges/saudi-arabia/king-khalid-international/ruh12-plaza-premium-lounge",
    "as.mRUH12": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=RUH12",
    "as.pRUH9": "https://www.prioritypass.com/en-GB/lounges/saudi-arabia/king-khalid-international/ruh9-hayyak-lounge",
    "as.mRUH9": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=RUH9",
    "as.pJED6": "https://www.prioritypass.com/en-GB/lounges/saudi-arabia/king-abdulaziz-international/jed6-plaza-premium-lounge-international-departures",
    "as.mJED6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=JED6",
    "as.pDMM2": "https://www.prioritypass.com/en-GB/lounges/saudi-arabia/king-fahd-international/dmm2-plaza-premium-lounge",
    "as.mDMM2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DMM2",
    "as.pMED6": "https://www.prioritypass.com/en-GB/lounges/saudi-arabia/mohammad-bin-abdulaziz/med6-madinah-primeclass-lounge",
    "as.mMED6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MED6",
    "as.d507209": "https://en.dragonpass.com.cn/lounge/507209",
    "as.pMED7": "https://www.prioritypass.com/en-GB/lounges/saudi-arabia/mohammad-bin-abdulaziz/med7-hayyak-vip-lounge-medina",
    "as.mMED7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MED7",
    "as.pMED5": "https://www.prioritypass.com/en-GB/lounges/saudi-arabia/mohammad-bin-abdulaziz/med5-wellcome-lounge",
    "as.mMED5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MED5",
    "as.d398596": "https://en.dragonpass.com.cn/lounge/398596",
    "as.pIST11": "https://www.prioritypass.com/en-GB/lounges/turkey/istanbul/ist11-iga-lounge-dom",
    "as.mIST11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=IST11",
    "as.d400780": "https://en.dragonpass.com.cn/lounge/400780",
    "as.pIST12": "https://www.prioritypass.com/en-GB/lounges/turkey/istanbul/ist12-pop-up-lounge-by-iga",
    "as.mIST12": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=IST12",
    "as.d500420": "https://en.dragonpass.com.cn/lounge/500420",
    "as.pSAW": "https://www.prioritypass.com/en-GB/lounges/turkey/sabiha-gokcen-international/saw-plaza-premium-bosphorus-lounge",
    "as.mSAW": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SAW",
    "as.pSAW3": "https://www.prioritypass.com/en-GB/lounges/turkey/sabiha-gokcen-international/saw3-plaza-premium-lounge-marmara",
    "as.mSAW3": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SAW3",
    "as.d501393": "https://en.dragonpass.com.cn/lounge/501393",
    "as.pSAW1": "https://www.prioritypass.com/en-GB/lounges/turkey/sabiha-gokcen-international/saw1-plaza-premium-lounge",
    "as.mSAW1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SAW1",
    "as.pESB1": "https://www.prioritypass.com/en-GB/lounges/turkey/ankara-esenboga-international/esb1-primeclass-lounge",
    "as.mESB1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ESB1",
    "as.pESB": "https://www.prioritypass.com/en-GB/lounges/turkey/ankara-esenboga-international/esb-primeclass-lounge",
    "as.d101051": "https://en.dragonpass.com.cn/lounge/101051",
    "as.mESB": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ESB",
    "as.pDEL12": "https://www.prioritypass.com/en-GB/lounges/india/indira-gandhi-international/del12-encalm-lounge",
    "as.mDEL12": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DEL12",
    "as.pDEL18": "https://www.prioritypass.com/en-GB/lounges/india/indira-gandhi-international/del18-encalm-lounge-delhi-domestic-t2",
    "as.mDEL18": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DEL18",
    "as.pDEL19": "https://www.prioritypass.com/en-GB/lounges/india/indira-gandhi-international/del19-encalm-lounge-delhi-domestic-t3",
    "as.mDEL19": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DEL19",
    "as.pBOM27": "https://www.prioritypass.com/en-GB/lounges/india/chhatrapati-shivaji-international/bom27-aviserv-lounge-west",
    "as.mBOM27": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BOM27",
    "as.pBLR8": "https://www.prioritypass.com/en-GB/lounges/india/kempegowda-international/blr8-080-domestic-lounge",
    "as.mBLR8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BLR8",
    "as.pBLR11": "https://www.prioritypass.com/en-GB/lounges/india/kempegowda-international/blr11-080-domestic-lounge",
    "as.mBLR11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BLR11",
    "as.pBLR17": "https://www.prioritypass.com/en-GB/lounges/india/kempegowda-international/blr17-t1-lounge-kerbside",
    "as.mBLR17": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BLR17",
    "as.pBLR9": "https://www.prioritypass.com/en-GB/lounges/india/kempegowda-international/blr9-080-lounge-domestic-t2",
    "as.mBLR9": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BLR9",
    "as.pBLR10": "https://www.prioritypass.com/en-GB/lounges/india/kempegowda-international/blr10-080-international-lounge",
    "as.mBLR10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BLR10",
    "as.pBLR12": "https://www.prioritypass.com/en-GB/lounges/india/kempegowda-international/blr12-080-arrival-lounge",
    "as.mBLR12": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BLR12",
    "as.pMAA6": "https://www.prioritypass.com/en-GB/lounges/india/chennai-international/maa6-travel-club",
    "as.mMAA6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MAA6",
    "as.pMAA11": "https://www.prioritypass.com/en-GB/lounges/india/chennai-international/maa11-travel-club",
    "as.mMAA11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MAA11",
    "as.pMAA12": "https://www.prioritypass.com/en-GB/lounges/india/chennai-international/maa12-travel-club",
    "as.mMAA12": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=MAA12",
    "as.pHYD4": "https://www.prioritypass.com/en-GB/lounges/india/rajiv-gandhi-international/hyd4-encalm-lounge",
    "as.mHYD4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HYD4",
    "as.pHYD8": "https://www.prioritypass.com/en-GB/lounges/india/rajiv-gandhi-international/hyd8-encalm-lounge",
    "as.mHYD8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HYD8",
    "as.pCCU6": "https://www.prioritypass.com/en-GB/lounges/india/kolkata-netaji-subhash-chandra-bose-intl/ccu6-travel-club",
    "as.mCCU6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CCU6",
    "as.pCCU7": "https://www.prioritypass.com/en-GB/lounges/india/kolkata-netaji-subhash-chandra-bose-intl/ccu7-travel-club",
    "as.mCCU7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CCU7",
    "as.pCCU9": "https://www.prioritypass.com/en-GB/lounges/india/kolkata-netaji-subhash-chandra-bose-intl/ccu9-travel-club",
    "as.mCCU9": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=CCU9",
    "as.pCOK5": "https://www.prioritypass.com/en-GB/lounges/india/cochin-international/cok5-travel-club-lounge-cok-domestic",
    "as.pCOK2": "https://www.prioritypass.com/en-GB/lounges/india/cochin-international/cok2-earth-lounge",
    "as.mCOK2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=COK2",
    "as.pKTM2": "https://www.prioritypass.com/en-GB/lounges/nepal/tribhuvan-international/ktm2-horizon-lounge-by-soaltee",
    "as.mKTM2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KTM2",
    "as.pCOL": "https://www.prioritypass.com/en-GB/lounges/sri-lanka/colombo-bandaranaike-intl/col-lotus-first-class-lounge",
    "as.mCOL": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=COL",
    "as.pDAC": "https://www.prioritypass.com/en-GB/lounges/bangladesh/shahjalal-international/dac-intercontinental-dhaka-balaka-executive-lounge",
    "as.mDAC": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DAC",
    "as.pDAC1": "https://www.prioritypass.com/en-GB/lounges/bangladesh/shahjalal-international/dac1-skylounge",
    "as.mDAC1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DAC1",
    "as.pDAC2": "https://www.prioritypass.com/en-GB/lounges/bangladesh/shahjalal-international/dac2-mtb-air-lounge",
    "as.mDAC2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DAC2",
    "as.pDAC4": "https://www.prioritypass.com/en-GB/lounges/bangladesh/shahjalal-international/dac4-mtb-air-lounge",
    "as.mDAC4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DAC4",
    "as.pKHI4": "https://www.prioritypass.com/en-GB/lounges/pakistan/jinnah-international/khi4-majestic-lounge",
    "as.mKHI4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KHI4",
    "as.pKHI15": "https://www.prioritypass.com/en-GB/lounges/pakistan/jinnah-international/khi15-prestige-lounge",
    "as.mKHI15": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KHI15",
    "as.pISB": "https://www.prioritypass.com/en-GB/lounges/pakistan/islamabad-international/isb-airline-lounge",
    "as.mISB": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ISB",
    "as.pISB2": "https://www.prioritypass.com/en-GB/lounges/pakistan/islamabad-international/isb2-cip-lounge",
    "as.mISB2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=ISB2",
    "as.pNGO": "https://www.prioritypass.com/en-GB/lounges/japan/chubu-centrair-international/ngo-korean-air-lounge",
    "as.pNGO10": "https://www.prioritypass.com/en-GB/lounges/japan/chubu-centrair-international/ngo10-plaza-premium-lounge",
    "as.mNGO10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=NGO10",
    "as.ngo": "https://www.centrair.jp/en/service/lounge/plaza_premium_lounge.html",
    "as.d475841": "https://en.dragonpass.com.cn/lounge/475841",
    "as.pNGO12": "https://www.prioritypass.com/en-GB/lounges/japan/chubu-centrair-international/ngo12-the-coral-finest-business-class-lounge",
    "as.mNGO12": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=NGO12",
    "as.cen": "https://www.centrair.jp/en/service/lounge/the-coral-lounge-uguisu.html",
    "as.d4161125": "https://en.dragonpass.com.cn/lounge/4161125",
    "as.pPVG16": "https://www.prioritypass.com/en-GB/lounges/china/shanghai-pudong-international/pvg16-china-eastern-airlines-no-36-lounge",
    "as.mPVG16": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PVG16",
    "as.pPVG": "https://www.prioritypass.com/en-GB/lounges/china/shanghai-pudong-international/pvg-vip-lounge-69",
    "as.mPVG": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PVG",
    "as.pPVG20": "https://www.prioritypass.com/en-GB/lounges/china/shanghai-pudong-international/pvg20-juneyao-air-lounge-no-72",
    "as.mPVG20": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PVG20",
    "as.pPVG19": "https://www.prioritypass.com/en-GB/lounges/china/shanghai-pudong-international/pvg19-china-eastern-no-77-lounge",
    "as.mPVG19": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PVG19",
    "as.pPVG8": "https://www.prioritypass.com/en-GB/lounges/china/shanghai-pudong-international/pvg8-vip-lounge-135",
    "as.mPVG8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=PVG8",
    "as.pHGH9": "https://www.prioritypass.com/en-GB/lounges/china/hangzhou-xiaoshan-international/hgh9-vip-lounge-16",
    "as.mHGH9": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HGH9",
    "as.d101006": "https://en.dragonpass.com.cn/lounge/101006",
    "as.d101007": "https://en.dragonpass.com.cn/lounge/101007",
    "as.d101011": "https://en.dragonpass.com.cn/lounge/101011",
    "as.pBKK23": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk23-the-coral-finest-business-class-lounge",
    "as.mBKK23": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKK23",
    "as.d476326": "https://en.dragonpass.com.cn/lounge/476326",
    "as.pBKK25": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk25-the-coral-finest-business-class-lounge-cocoon",
    "as.mBKK25": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKK25",
    "as.pBKK20": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk20-the-coral-finest-business-class-lounge",
    "as.mBKK20": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKK20",
    "as.d430445": "https://en.dragonpass.com.cn/lounge/430445",
    "as.pBKK10": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk10-miracle-first-class-lounge",
    "as.mBKK10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKK10",
    "as.d352525": "https://en.dragonpass.com.cn/lounge/352525",
    "as.pBKK5": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk5-miracle-business-class-lounge",
    "as.mBKK5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKK5",
    "as.pBKK19": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk19-the-coral-executive-lounge",
    "as.mBKK19": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKK19",
    "as.pBKK17": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk17-miracle-lounge",
    "as.mBKK17": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKK17",
    "as.pBKK24": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk24-miracle-first-class-lounge",
    "as.mBKK24": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKK24",
    "as.pBKK26": "https://www.prioritypass.com/en-GB/lounges/thailand/suvarnabhumi/bkk26-miracle-business-class-lounge",
    "as.mBKK26": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=BKK26",
    "as.pDMK1": "https://www.prioritypass.com/en-GB/lounges/thailand/don-mueang-international/dmk1-the-coral-executive-lounge",
    "as.mDMK1": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DMK1",
    "as.pDMK4": "https://www.prioritypass.com/en-GB/lounges/thailand/don-mueang-international/dmk4-miracle-lounge",
    "as.mDMK4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DMK4",
    "as.pDMK": "https://www.prioritypass.com/en-GB/lounges/thailand/don-mueang-international/dmk-the-coral-executive-lounge",
    "as.mDMK": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DMK",
    "as.pDMK7": "https://www.prioritypass.com/en-GB/lounges/thailand/don-mueang-international/dmk7-the-coral-forest-lounge",
    "as.mDMK7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DMK7",
    "as.pDMK8": "https://www.prioritypass.com/en-GB/lounges/thailand/don-mueang-international/dmk8-nok-air-lounge",
    "as.mDMK8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DMK8",
    "as.pHKT": "https://www.prioritypass.com/en-GB/lounges/thailand/phuket-international/hkt-the-coral-executive-lounge",
    "as.mHKT": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HKT",
    "as.pHKT5": "https://www.prioritypass.com/en-GB/lounges/thailand/phuket-international/hkt5-coral-beach-coral-executive-lounge",
    "as.mHKT5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HKT5",
    "as.pHKT6": "https://www.prioritypass.com/en-GB/lounges/thailand/phuket-international/hkt6-bangkok-airways-blue-ribbon-lounge",
    "as.mHKT6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HKT6",
    "as.pKUL27": "https://www.prioritypass.com/en-GB/lounges/malaysia/kuala-lumpur-international/kul27-plaza-premium-lounge",
    "as.mKUL27": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KUL27",
    "as.d470472": "https://en.dragonpass.com.cn/lounge/470472",
    "as.pKUL28": "https://www.prioritypass.com/en-GB/lounges/malaysia/kuala-lumpur-international/kul28-travel-club-lounge",
    "as.mKUL28": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KUL28",
    "as.d496820": "https://en.dragonpass.com.cn/lounge/496820",
    "as.pKUL7": "https://www.prioritypass.com/en-GB/lounges/malaysia/kuala-lumpur-international/kul7-sky-suite-airport-lounge",
    "as.mKUL7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KUL7",
    "as.d353499": "https://en.dragonpass.com.cn/lounge/353499",
    "as.pKUL8": "https://www.prioritypass.com/en-GB/lounges/malaysia/kuala-lumpur-international/kul8-sky-suite-airport-lounge",
    "as.mKUL8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KUL8",
    "as.d444779": "https://en.dragonpass.com.cn/lounge/444779",
    "as.pKUL5": "https://www.prioritypass.com/en-GB/lounges/malaysia/kuala-lumpur-international/kul5-plaza-premium-lounge",
    "as.mKUL5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KUL5",
    "as.pKUL20": "https://www.prioritypass.com/en-GB/lounges/malaysia/kuala-lumpur-international/kul20-travel-club-lounge",
    "as.mKUL20": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KUL20",
    "as.d496761": "https://en.dragonpass.com.cn/lounge/496761",
    "as.pKUL21": "https://www.prioritypass.com/en-GB/lounges/malaysia/kuala-lumpur-international/kul21-travel-club-lounge",
    "as.mKUL21": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=KUL21",
    "as.d496821": "https://en.dragonpass.com.cn/lounge/496821",
    "as.pSGN2": "https://www.prioritypass.com/en-GB/lounges/vietnam/tan-son-nhat-international/sgn2-le-saigonnais-business-lounge",
    "as.mSGN2": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SGN2",
    "as.pSGN8": "https://www.prioritypass.com/en-GB/lounges/vietnam/tan-son-nhat-international/sgn8-the-sens-business-lounge",
    "as.mSGN8": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SGN8",
    "as.pSGN10": "https://www.prioritypass.com/en-GB/lounges/vietnam/tan-son-nhat-international/sgn10-vietnam-airlines-lotus-premier-lounge-sgn-dom-t3",
    "as.mSGN10": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=SGN10",
    "as.pHAN4": "https://www.prioritypass.com/en-GB/lounges/vietnam/noi-bai-international/han4-sh-premium-lounge-ha-noi",
    "as.mHAN4": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HAN4",
    "as.pHAN5": "https://www.prioritypass.com/en-GB/lounges/vietnam/noi-bai-international/han5-asg-sky-lounge",
    "as.mHAN5": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HAN5",
    "as.pHAN6": "https://www.prioritypass.com/en-GB/lounges/vietnam/noi-bai-international/han6-sh-premium-lounge-west-wing",
    "as.mHAN6": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=HAN6",
    "as.pDPS7": "https://www.prioritypass.com/en-GB/lounges/indonesia/ngurah-rai-international/dps7-concordia-lounge",
    "as.mDPS7": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DPS7",
    "as.pDPS11": "https://www.prioritypass.com/en-GB/lounges/indonesia/ngurah-rai-international/dps11-blue-sky-premier-lounge",
    "as.mDPS11": "https://airport.mastercard.com/en/lounge-finder/lounge?loungecode=DPS11"
  },
  pending: [
    {
      "code": "CDG",
      "terminal": "T1",
      "program": "dp",
      "name": "Star Alliance Lounge",
      "status": "龍騰暫停受理",
      "reason": "此館暫不接受龍騰出行。持航空公司邀請函或星空聯盟會籍者，入場資格另依航空公司規定。",
      "sources": [
        "dp.CDG"
      ]
    },
    {
      "code": "YYZ",
      "terminal": "T1",
      "program": "dp",
      "name": "Plaza Premium Lounge · 國際線",
      "status": "龍騰暫停受理",
      "reason": "E77 對面的國際線館暫不接受龍騰。國內線與赴美線館限各自出發區使用。",
      "sources": [
        "dp.dzz.4"
      ]
    },
    {
      "code": "JFK",
      "terminal": "T1",
      "program": "dp",
      "name": "Lufthansa Business Lounge",
      "status": "龍騰暫停受理",
      "reason": "龍騰暫停受理。PP 與 Mastercard 僅於週二、週三傍晚開放。",
      "sources": [
        "dp.dny.3"
      ]
    },
    {
      "code": "JFK",
      "terminal": "T4",
      "program": "dp",
      "name": "Virgin Atlantic Clubhouse",
      "status": "龍騰暫停受理",
      "reason": "龍騰暫停受理。其他方案的入場時段另列。",
      "sources": [
        "dp.dpj"
      ]
    },
    {
      "code": "JFK",
      "terminal": "T4",
      "program": "dp",
      "name": "Air India Lounge",
      "status": "龍騰暫停受理",
      "reason": "龍騰暫停受理。搭乘航空公司指定航班的旅客請依邀請入場。",
      "sources": [
        "dp.dpj.1"
      ]
    },
    {
      "code": "SFO",
      "terminal": "國際航廈 A 區",
      "program": "dp",
      "name": "Virgin Atlantic Clubhouse",
      "status": "龍騰暫停受理",
      "reason": "龍騰暫停受理。PP 與 Mastercard 各有指定時段。",
      "sources": [
        "dp.dpSFO.4"
      ]
    },
    {
      "code": "SCL",
      "terminal": "T1",
      "program": "mc",
      "name": "The Lounge · Nacional",
      "status": "Mastercard 暫停受理",
      "reason": "暫不接受 Mastercard 入場。持其他會籍請依各方案規定。",
      "sources": [
        "la.mSAN4"
      ]
    },
    {
      "code": "CAI",
      "terminal": "T3",
      "program": "dp",
      "name": "CAC VIP G Lounge",
      "status": "龍騰暫停受理",
      "reason": "此館暫不接受龍騰會員入場。",
      "sources": [
        "af.d425662"
      ]
    },
    {
      "code": "TUN",
      "terminal": "T1",
      "program": "dp",
      "name": "AVS Departure Lounge",
      "status": "龍騰暫停受理",
      "reason": "此館暫不接受龍騰會員入場。",
      "sources": [
        "af.d385033"
      ]
    },
    {
      "code": "MBA",
      "terminal": "T1",
      "program": "pp",
      "name": "Safari VIP Lounge",
      "status": "維修期間暫停開放",
      "reason": "國際線旅客請先向 Safari Comfort Lounge 確認替代入場安排。",
      "sources": [
        "af.pMBA1",
        "af.pMBA"
      ]
    },
    {
      "code": "MBA",
      "terminal": "T1",
      "program": "mc",
      "name": "Safari VIP Lounge",
      "status": "維修期間暫停開放",
      "reason": "國際線旅客請先向 Safari Comfort Lounge 確認替代入場安排。",
      "sources": [
        "af.mMBA1",
        "af.mMBA"
      ]
    },
    {
      "code": "LOS",
      "terminal": "國際航廈",
      "program": "mc",
      "name": "The Gabfol Lounge",
      "status": "國際館搬遷暫停營業",
      "reason": "國內線 Arik Air 區另有同名館，僅供符合資格的國內線旅客使用。",
      "sources": [
        "af.mLOS4"
      ]
    },
    {
      "code": "CMN",
      "terminal": "T1",
      "program": "dp",
      "name": "Pearl Lounge",
      "status": "龍騰暫停受理",
      "reason": "此館暫不接受龍騰會員入場。",
      "sources": [
        "af.d102225"
      ]
    },
    {
      "code": "CMN",
      "terminal": "T2",
      "program": "dp",
      "name": "Pearl Lounge (Departures)",
      "status": "龍騰暫停受理",
      "reason": "此館暫不接受龍騰會員入場。",
      "sources": [
        "af.d102224"
      ]
    },
    {
      "code": "AGA",
      "terminal": "國際線",
      "program": "dp",
      "name": "Pearl Lounge",
      "status": "龍騰暫停受理",
      "reason": "此館暫不接受龍騰會員入場。",
      "sources": [
        "af.d102222"
      ]
    },
    {
      "code": "BNE",
      "terminal": "國際線",
      "program": "dp",
      "name": "Plaza Premium Lounge",
      "status": "整修暫停開放",
      "reason": "國際航廈 3 樓、77 號登機門附近。環亞公告整修至 2027 年 1 月 20 日，復業依館方公告。",
      "sources": [
        "oc.closure"
      ]
    },
    {
      "code": "BNE",
      "terminal": "國際線",
      "program": "amex",
      "name": "Plaza Premium Lounge",
      "status": "整修暫停開放",
      "reason": "國際航廈 3 樓、77 號登機門附近。環亞公告整修至 2027 年 1 月 20 日，復業依館方公告。",
      "sources": [
        "oc.closure"
      ]
    },
    {
      "code": "BNE",
      "terminal": "國際線",
      "program": "amexeva",
      "name": "Plaza Premium Lounge",
      "status": "整修暫停開放",
      "reason": "國際航廈 3 樓、77 號登機門附近。環亞公告整修至 2027 年 1 月 20 日，復業依館方公告。",
      "sources": [
        "oc.closure"
      ]
    },
    {
      "code": "BNE",
      "terminal": "國際線",
      "program": "amexblack",
      "name": "Plaza Premium Lounge",
      "status": "整修暫停開放",
      "reason": "國際航廈 3 樓、77 號登機門附近。環亞公告整修至 2027 年 1 月 20 日，復業依館方公告。",
      "sources": [
        "oc.closure"
      ]
    },
    {
      "code": "PER",
      "terminal": "T2",
      "program": "dp",
      "name": "Aspire Lounge · 國內線",
      "status": "龍騰暫停受理",
      "reason": "T2 國內線館暫不接受龍騰入場，T1 國際線館仍依國際航班資格開放。",
      "sources": [
        "oc.dPER2"
      ]
    },
    {
      "code": "SYD",
      "terminal": "T1",
      "program": "dp",
      "name": "SkyTeam Lounge",
      "status": "龍騰暫停受理",
      "reason": "持航空公司邀請的旅客請依當班入場指示前往。",
      "sources": [
        "oc.dSky"
      ]
    },
    {
      "code": "ESB",
      "terminal": "國際線",
      "name": "Primeclass Lounge",
      "program": "mc",
      "status": "整修暫停開放",
      "reason": "國際線原館整修，請向現場人員確認臨時館入口及當日入場資格。",
      "sources": [
        "as.mESB"
      ]
    },
    {
      "code": "CMB",
      "terminal": "主航廈",
      "name": "Lotus First Class Lounge",
      "program": "mc",
      "status": "整修暫停開放",
      "reason": "Mastercard 暫停提供此館的入場服務，恢復時間依該方案公告。",
      "sources": [
        "as.mCOL"
      ]
    }
  ],
  amexNotices: [
    {
      "code": "CLT",
      "terminal": "A 指廊",
      "name": "Sidecar by The Centurion Lounge",
      "amexNetwork": "sidecar",
      "status": "籌備中",
      "reason": "預計 2027 年於主航廈 A 指廊安檢後開幕。入場時間與攜伴規則待公布。現有一般館位於 D/E 指廊。",
      "sources": [
        "ax.cltSide",
        "ax.cltSyear",
        "ax.growth"
      ],
      "aliases": [
        "小型貴賓室",
        "小型館",
        "迷你貴賓室",
        "迷你館"
      ]
    },
    {
      "code": "BOM",
      "terminal": "T2",
      "name": "The Centurion Lounge",
      "amexNetwork": "centurion",
      "status": "暫停營業",
      "reason": "國內線館重開日待公告。美運公告黑卡可改到 T2 Coco Club 餐廳內的貴賓室，簽帳白金可改到 T2 Adani Lounge。替代館開放時間、長榮聯名卡及攜伴資格依館方規定。",
      "sources": [
        "ax.bomClosed"
      ],
      "aliases": [
        "Coco Club",
        "Adani Lounge",
        "印度國內線"
      ]
    },
    {
      "code": "PHL",
      "terminal": "A 航廈西區",
      "name": "The Centurion Lounge",
      "amexNetwork": "centurion",
      "status": "暫停營業",
      "reason": "2026.10.16 起擴建，預計 2027 年底前重新開放。",
      "sources": [
        "ax.phlClosed"
      ],
      "aliases": []
    },
    {
      "code": "EWR",
      "terminal": "A 航廈",
      "name": "The Centurion Lounge",
      "amexNetwork": "centurion",
      "status": "籌備中",
      "reason": "預計 2027 年開幕，位於出境安檢後。",
      "sources": [
        "ax.ewr"
      ],
      "aliases": []
    },
    {
      "code": "LHR",
      "terminal": "T5",
      "name": "The Centurion Lounge",
      "amexNetwork": "centurion",
      "status": "籌備中",
      "reason": "預計 2028 年開幕，位於出境安檢後。現有一般館位於 T3。",
      "sources": [
        "ax.lhr5"
      ],
      "aliases": []
    },
    {
      "code": "BOS",
      "terminal": "C 航廈",
      "name": "The Centurion Lounge",
      "amexNetwork": "centurion",
      "status": "籌備中",
      "reason": "預計 2029 年開幕，位於出境安檢後。",
      "sources": [
        "ax.bos"
      ],
      "aliases": []
    },
    {
      "code": "ARN",
      "terminal": "T5",
      "name": "American Express Lounge by Pontus Frithiof",
      "amexNetwork": "pontus",
      "status": "須持 Access Card",
      "reason": "T5 近 E 登機區，La Girafe 對面，05:00–19:30。限當日出發，須出示有效 Access Card 及同名登機證。符合資格的黑卡主、附卡各可帶 2 位，一般白金主、附卡各可帶 1 位。瑞典條款排除聯名卡。",
      "sources": [
        "ax.pontus",
        "ax.arnLocal",
        "ax.arnPlat",
        "ax.evaglobal",
        "ax.arnTime"
      ],
      "aliases": [
        "Centurion",
        "百夫長",
        "斯德哥爾摩"
      ]
    }
  ],
  rooms: [
    {
      "code": "HND",
      "terminal": "羽田機場花園",
      "name": "Airport Café Lounge NODOKA",
      "place": "T3 相連的羽田機場花園 2 樓公共區，安檢及出境查驗前",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "hnd.ppNodoka",
          "rule": "限持卡人及同行者出示 12 小時內出發的登機證；不適用單純抵達。3 小時內可選指定餐點、每位成人 2 罐啤酒、40 分鐘淋浴（浴巾另收）三選二；停留超過 3 小時至最多 12 小時，可選自費總價折抵 ¥3,400，須在入場時選方案，淋浴另收。未滿 6 歲依 PP 規定免費。"
        }
      },
      "features": "飲料、休憩、淋浴（依方案）",
      "note": "館方公告 24 小時營業。轉機旅客須可進入日本公共區；需預留出境及返回航廈的時間。並非 T3 管制區貴賓室。",
      "sources": [
        "hnd.nodokaOps"
      ],
      "departureZones": [
        "public",
        "dep"
      ]
    },
    {
      "code": "TPE",
      "terminal": "T1",
      "name": "環亞機場貴賓室 · C 區",
      "place": "出境安檢後 4 樓，往 B1–B9 登機門",
      "hours": "05:00–19:00",
      "methods": {
        "amex": {
          "source": "ax.2",
          "rule": "限出發旅客。未滿 2 歲由成人陪同可免費入場。"
        },
        "pp": {
          "source": "tC.0",
          "rule": "最多停留 2 小時，未滿 2 歲免費。",
          "listedWindow": "05:00–23:00",
          "window": "05:00–19:00"
        },
        "dp": {
          "source": "dc.1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mvpp.2",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "visa": {
          "source": "visa.list"
        },
        "uhk": {
          "source": "uhk.TPE"
        },
        "uprestige": {
          "source": "uprestige.TPE"
        },
        "vca": {
          "source": "ca.N01154",
          "rule": "最多停留 2 小時，未滿 2 歲免費。"
        },
        "amexeva": {
          "source": "ax.2",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "前往 T1 的 B 登機區，依環亞 C 區指標入場。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "note": "環亞 C 區為 The Jade，請依航廈和分區指標前往。",
      "sources": [
        "ops.0",
        "ax.jade"
      ],
      "aliases": [
        "The Jade",
        "Zone C"
      ],
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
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
          "source": "ax.1",
          "rule": "限從第一航廈出發，轉機旅客不適用。未滿 2 歲由成人陪同可免費入場。"
        },
        "pp": {
          "source": "tD.0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.5",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mvpp.3",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "visa": {
          "source": "visa.list"
        },
        "uhk": {
          "source": "uhk.TPE"
        },
        "uprestige": {
          "source": "uprestige.TPE"
        },
        "vca": {
          "source": "ca.N01155",
          "rule": "最多停留 2 小時，未滿 2 歲免費。"
        },
        "amexeva": {
          "source": "ax.1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "T1 D 區是 The Blossom，往 A 登機區。美運白金限第一航廈出發，轉機旅客不適用。請依分區找館。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "note": "環亞稱 D 區為 The Blossom，附近有機場公共淋浴間。請依航廈和分區找館。",
      "sources": [
        "ops.0",
        "ax.blossom"
      ],
      "aliases": [
        "The Blossom",
        "Zone D"
      ],
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "TPE",
      "terminal": "T2",
      "name": "環亞機場貴賓室 · A 區",
      "place": "國際線出境管制區 4 樓，出發大廳 A 區",
      "hours": "05:00–00:00",
      "methods": {
        "amex": {
          "source": "ax.3",
          "rule": "限第二航廈出發。未滿 2 歲由成人陪同可免費入場。"
        },
        "pp": {
          "source": "tAnew",
          "window": "05:00–23:00",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dpAnew",
          "window": "05:00–23:59",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mcAnew",
          "window": "05:00–23:00",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "uhk": {
          "source": "uhk.TPE"
        },
        "uprestige": {
          "source": "uprestige.TPE"
        },
        "vca": {
          "source": "ca.N01242",
          "rule": "最多停留 2 小時，未滿 2 歲免費。",
          "window": "05:00–23:59"
        },
        "amexeva": {
          "source": "ax.3",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "The Terroir 位於 T2 A 區，限第二航廈出發旅客。"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴",
      "note": "環亞館名 The Terroir。請依 A 區指標前往，與 A1 區分開。",
      "sources": [
        "ops.0"
      ],
      "aliases": [
        "The Terroir",
        "Zone A"
      ],
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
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
          "source": "ax.4",
          "rule": "限出發旅客。未滿 2 歲由成人陪同可免費入場。"
        },
        "pp": {
          "source": "tA.0",
          "rule": "最多停留 2 小時，未滿 2 歲免費。",
          "listedWindow": "05:00–21:00",
          "window": "07:00–19:00"
        },
        "dp": {
          "source": "dp.4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mvpp.1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "visa": {
          "source": "visa.list"
        },
        "uhk": {
          "source": "uhk.TPE"
        },
        "uprestige": {
          "source": "uprestige.TPE"
        },
        "vca": {
          "source": "ca.N01156",
          "rule": "最多停留 2 小時，未滿 2 歲免費。"
        },
        "amexeva": {
          "source": "ax.4",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "The Crest 位於 T2 A1 區，限出發旅客。請與 A 區的 The Terroir 分開查詢。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "note": "環亞館名 The Crest。請依 A1 區指標前往，與 A 區分開。",
      "sources": [
        "ops.0",
        "ax.crest"
      ],
      "aliases": [
        "The Crest",
        "Zone A1"
      ],
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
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
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "cmtpe.0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "visa": {
          "source": "visa.list"
        },
        "uhk": {
          "source": "uhk.TPE"
        },
        "uprestige": {
          "source": "uprestige.TPE"
        },
        "vca": {
          "source": "ca.N02372",
          "rule": "最多停留 3 小時，未滿 2 歲免費。"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "note": "Oriental Club Lounge。23:00–翌日 05:00 座位和餐飲有限，暫停淋浴服務。",
      "warning": "2026 年 12 月 25 日 23:00 至 26 日 05:00 清潔閉館。",
      "alertUntil": "2026-12-26",
      "timeZone": "Asia/Taipei",
      "specialHours": {
        "2026-12-25": "00:00–23:00",
        "2026-12-26": "05:00–24:00",
        "2027-01-01": "00:00–23:00",
        "2027-01-02": "05:00–24:00",
        "2027-01-09": "00:00–23:00",
        "2027-01-10": "05:00–24:00",
        "2027-01-12": "00:00–23:00",
        "2027-01-13": "05:00–24:00",
        "2027-01-26": "00:00–23:00",
        "2027-01-27": "05:00–24:00"
      },
      "sources": [
        "orientalDec",
        "orientalJan"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "TPE",
      "terminal": "T2",
      "name": "長榮航空 · The Garden",
      "note": "另具長榮鑽石卡會籍者，搭乘長榮、立榮實際營運的國際線航班或星空聯盟國際線航班，可憑會籍入場，不限艙等及票價產品。",
      "place": "出境證照查驗後，搭電扶梯至 4 樓",
      "hours": "05:15–23:30",
      "amexNetwork": "eva",
      "methods": {
        "amexblack": {
          "basis": "editorial",
          "excludesUpgradesAndAwards": true
        },
        "amexeva": {
          "source": "ax.eva",
          "rule": "限購買並實際搭乘商務艙、桂冠艙或皇璽桂冠艙。I 艙酬賓票、Z 艙升等及非自願升等不適用。I、Z 艙旅客可使用商務艙指定貴賓室。",
          "terms": "ax.evatw"
        }
      },
      "sources": [
        "ax.taipei",
        "ax.eva"
      ],
      "aliases": [
        "長榮航空",
        "EVA Air",
        "BR",
        "長榮貴賓室"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "TPE",
      "terminal": "T2",
      "name": "長榮航空 · The Infinity",
      "place": "出境證照查驗後，搭電扶梯至 4 樓",
      "hours": "04:30–23:30",
      "amexNetwork": "eva",
      "methods": {
        "amexblack": {
          "basis": "editorial"
        }
      },
      "sources": [
        "ax.taipei"
      ],
      "aliases": [
        "長榮航空",
        "EVA Air",
        "BR",
        "長榮貴賓室"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "TPE",
      "terminal": "T2",
      "name": "長榮航空 · The Star",
      "place": "出境證照查驗後，搭電扶梯至 4 樓",
      "hours": "04:30–23:30",
      "amexNetwork": "eva",
      "methods": {
        "amexblack": {
          "basis": "editorial"
        },
        "amexeva": {
          "source": "ax.eva",
          "rule": "限搭乘豪華經濟艙。",
          "terms": "ax.evatw"
        }
      },
      "sources": [
        "ax.taipei"
      ],
      "aliases": [
        "長榮航空",
        "EVA Air",
        "BR",
        "長榮貴賓室"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "TPE",
      "terminal": "T2",
      "name": "長榮航空 · The Club",
      "place": "出境證照查驗後，從右側電扶梯上 4 樓右轉",
      "hours": "05:30–10:00、16:00–21:30",
      "amexNetwork": "eva",
      "methods": {
        "amexblack": {
          "basis": "editorial"
        },
        "amexeva": {
          "source": "ax.eva",
          "rule": "限搭乘經濟艙。請留意中午休館時段。",
          "terms": "ax.evatw"
        }
      },
      "sources": [
        "ax.taipei"
      ],
      "aliases": [
        "長榮航空",
        "EVA Air",
        "BR",
        "長榮貴賓室"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "TSA",
      "terminal": "T1",
      "name": "環亞機場貴賓室",
      "place": "國際線出境後 3 樓，近 8 號登機門",
      "hours": "05:30–20:30",
      "methods": {
        "amex": {
          "source": "cmtaya.0",
          "rule": "限國際線出發，最多停留 2 小時。未滿 2 歲兒童由成人陪同可免費入場。"
        },
        "pp": {
          "source": "cttsa.0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:30–20:00"
        },
        "mc": {
          "source": "cmtsa.0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:30–20:00"
        },
        "visa": {
          "source": "visa.list"
        },
        "uhk": {
          "source": "uhk.TSA"
        },
        "uprestige": {
          "source": "uprestige.TSA"
        },
        "vca": {
          "source": "ca.TSA"
        },
        "amexeva": {
          "source": "cmtaya.0",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "僅限國際線出發，國內線無法進入。另持 PP 者最晚 20:00 入場。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "warning": "Priority Pass 和 Mastercard 最晚 20:00 入場。",
      "sources": [
        "tsa",
        "ops.0"
      ],
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "KHH",
      "terminal": "國際線",
      "name": "南苑貴賓室 · Southern Premium Lounge",
      "place": "國際線出境安檢後 3 樓左轉，直行約 200 公尺",
      "hours": "05:30–20:30，視航班調整",
      "methods": {
        "dp": {
          "source": "dp.KHH",
          "rule": "最多停留 2 小時。未滿 2 歲可免費入場。"
        },
        "visa": {
          "source": "visa.list"
        },
        "vca": {
          "source": "ca.KHH"
        }
      },
      "features": "餐飲、Wi-Fi、行李寄放",
      "note": "現場請找「南苑國際商務中心」。",
      "warning": "晚班機旅客請在 20:30 前使用，實際關閉時間隨航班調整。",
      "sources": [
        "KHH.airport"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "KHH",
      "terminal": "國際線",
      "name": "長榮航空貴賓室",
      "place": "國際航廈 3 樓，安檢及證照查驗後右轉",
      "hours": "週一至四、六 05:00–18:00，週五、日 05:00–20:30，依航班調整",
      "amexNetwork": "eva",
      "methods": {
        "amexeva": {
          "source": "ax.eva",
          "terms": "ax.evatw"
        }
      },
      "sources": [
        "ax.kaohsiung"
      ],
      "aliases": [
        "長榮航空",
        "EVA Air",
        "BR",
        "長榮貴賓室"
      ],
      "departureZones": [
        "intl"
      ]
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
        },
        "amexeva": {
          "source": "axk.0",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "axk.0",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、酒吧、淋浴",
      "sources": [
        "hkh.0"
      ],
      "amexNetwork": "centurion",
      "departureZones": [
        "intl"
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
          "source": "hka.1",
          "rule": "未滿 2 歲由成人陪同可免費。"
        },
        "pp": {
          "source": "hk1.0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "cmhkg.1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.HKG5"
        },
        "uhk": {
          "source": "uhk.HKG5",
          "rule": "最多停留 2 小時，未滿 2 歲免費。淋浴另收費。"
        },
        "uprestige": {
          "source": "uprestige.HKG5",
          "rule": "最多停留 2 小時，未滿 2 歲免費。淋浴另收費。"
        },
        "vca": {
          "source": "ca.HKG"
        },
        "amexeva": {
          "source": "hka.1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "T1 出境禁區 6 樓，請依 1 號登機門找館。香港發卡的攜伴條款另訂。"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴",
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HKG",
      "terminal": "T1",
      "name": "環亞機場貴賓室 · 35 號閘口",
      "place": "離境禁區 6 樓，近 35 號登機門",
      "hours": "06:00–翌日 01:00",
      "methods": {
        "amex": {
          "source": "hk3ax.2",
          "rule": "未滿 2 歲由成人陪同可免費。"
        },
        "pp": {
          "source": "hkei.0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "ppdp.2",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "cmhkg.0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "uhk": {
          "source": "uhk.HKG4",
          "rule": "最多停留 2 小時，未滿 2 歲免費。淋浴另收費。01:00–06:00 休館。",
          "window": "23:00–翌日 01:00、06:00–15:00"
        },
        "uprestige": {
          "source": "uprestige.HKG4",
          "rule": "最多停留 2 小時，未滿 2 歲免費。淋浴另收費。01:00–06:00 休館。",
          "window": "23:00–翌日 01:00、06:00–15:00"
        },
        "vca": {
          "source": "ca.HKG"
        },
        "amexeva": {
          "source": "hk3ax.2",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "T1 出境禁區 6 樓，請依 35 號登機門找館。香港發卡的攜伴條款另訂。"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴",
      "sources": [
        "hg35.3"
      ],
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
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
          "source": "hka.0",
          "rule": "未滿 2 歲由成人陪同可免費。"
        },
        "pp": {
          "source": "hk6.0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "ppdp.0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "cmhkg.2",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "08:00–翌日 01:00"
        },
        "uhk": {
          "source": "uhk.HKG10",
          "rule": "最多停留 2 小時，未滿 2 歲免費。淋浴另收費。",
          "window": "06:00–翌日 01:00"
        },
        "uprestige": {
          "source": "uprestige.HKG10",
          "rule": "最多停留 2 小時，未滿 2 歲免費。淋浴另收費。",
          "window": "06:00–翌日 01:00"
        },
        "vca": {
          "source": "ca.HKG"
        },
        "amexeva": {
          "source": "hka.0",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "T1 出境禁區 7 樓。這間環亞與對面的 Centurion Lounge 分別受理入場。"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴",
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HKG",
      "terminal": "T1",
      "name": "Kyra Lounge · 23 號閘口",
      "place": "出境後 6 樓，近 23 號登機門",
      "hours": "05:30–00:00",
      "methods": {
        "pp": {
          "source": "pp.HKG0",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.HKG0",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "最晚 23:30 入場。",
      "aliases": [
        "Gate 23",
        "23 號登機門"
      ],
      "sources": [
        "kyra23",
        "hkh.0"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HKG",
      "terminal": "T1",
      "name": "Kyra Lounge · 40 號閘口",
      "place": "國際線出境西大堂 7 樓，近 40 號登機門",
      "hours": "06:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.HKG19",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.HKG19",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 2 歲免費。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "note": "最晚 23:30 入場。從東大堂可搭機場旅客捷運或步行約 10–15 分鐘，請預留返回登機門的時間。",
      "aliases": [
        "Gate 40",
        "Kyra | Taste by Priceless",
        "Kyra Taste by Priceless"
      ],
      "sources": [
        "kyra40",
        "hkh.0"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HKG",
      "terminal": "T2",
      "name": "Plaza Premium Lounge · Rhythms Landside",
      "place": "航廈抵達大廳公共區，安檢前",
      "hours": "06:00–24:00",
      "features": "休息區、餐飲",
      "aliases": [
        "環亞",
        "Rythms"
      ],
      "sources": [
        "hkg.rhythms"
      ],
      "methods": {
        "vca": {
          "source": "ca.HKG"
        }
      },
      "departureZones": [
        "public",
        "arrival"
      ]
    },
    {
      "code": "HKG",
      "terminal": "T1",
      "name": "香港航空遨堂 · Club Autus",
      "place": "中場客運廊 7 樓，國際線出境管制區",
      "hours": "06:30–翌日 02:30",
      "features": "餐飲、淋浴",
      "aliases": [
        "Hong Kong Airlines"
      ],
      "sources": [
        "hkg.autus"
      ],
      "methods": {
        "vca": {
          "source": "ca.HKG"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MFM",
      "terminal": "主航廈",
      "name": "Plaza Premium Lounge",
      "place": "國際線出境後，從 9、9A 號登機門對面搭電扶梯到夾層",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.MFM0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "06:00–22:00"
        },
        "mc": {
          "source": "mc.MFM0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "06:00–22:00"
        },
        "dp": {
          "source": "dp.MFM0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:00–翌日 02:00"
        },
        "amex": {
          "source": "ax.ppMFM",
          "rule": "未滿 2 歲兒童由成人陪同可免費入場。",
          "window": "05:30–23:00"
        },
        "amexeva": {
          "source": "ax.ppMFM",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "國際線出發。館方營業時間為 05:00–翌日 02:00，黑卡入場時段依館方規定。"
        }
      },
      "features": "兒童遊戲區、付費淋浴",
      "amexNetwork": "plaza",
      "sources": [
        "ax.hrMFM",
        "ax.opMFM"
      ],
      "departureZones": [
        "intl"
      ]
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
          "source": "hnd12",
          "window": "09:00–16:00",
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。本人及同行者須出示當日登機證。未滿 4 歲免費。"
        },
        "dcjp": {
          "source": "dcjp.HND",
          "rule": "同行者每人 ¥1,320，4–12 歲 ¥600，未滿 4 歲免費。"
        },
        "vca": {
          "source": "ca.HND"
        }
      },
      "features": "無酒精飲料",
      "sources": [
        "hnh.2"
      ],
      "departureZones": [
        "public",
        "dom",
        "dep"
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
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。未滿 4 歲免費。"
        },
        "dcjp": {
          "source": "dcjp.HND",
          "rule": "同行者每人 ¥1,320，4–12 歲 ¥600，未滿 4 歲免費。"
        },
        "vca": {
          "source": "ca.HND"
        }
      },
      "features": "無酒精飲料",
      "sources": [
        "hnh.2"
      ],
      "departureZones": [
        "dom"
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
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。未滿 4 歲免費。"
        },
        "dcjp": {
          "source": "dcjp.HND",
          "rule": "同行者每人 ¥1,320，4–12 歲 ¥600，未滿 4 歲免費。"
        },
        "vca": {
          "source": "ca.HND"
        }
      },
      "features": "無酒精飲料",
      "sources": [
        "hnh.2"
      ],
      "departureZones": [
        "dom"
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
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。未滿 4 歲免費。"
        },
        "vca": {
          "source": "ca.HND"
        }
      },
      "features": "無酒精飲料一杯",
      "sources": [
        "hnh.2"
      ],
      "departureZones": [
        "dom"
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
          "rule": "最多停留 3 小時。日本當地機構發行的 PP 會籍不適用。英文 PP 館頁列 06:00–21:30，部分地區頁仍保留舊館時段／位置；請在入場前查會員 App 的有效時段。未滿 4 歲條件依會籍。"
        },
        "vca": {
          "source": "ca.HND"
        }
      },
      "features": "無酒精飲料、兒童區",
      "sources": [
        "hnh.2"
      ],
      "departureZones": [
        "dom"
      ],
      "note": "2026/10/1 新館正式營業；機場原南館已於 9/30 停業。實際館址為 T2 國內線安檢後 4 樓北側，勿前往舊南館。"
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
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。未滿 4 歲免費。"
        },
        "dcjp": {
          "source": "dcjp.HND",
          "rule": "同行者每人 ¥1,320，4–12 歲 ¥600，未滿 4 歲免費。"
        },
        "vca": {
          "source": "ca.HND"
        }
      },
      "features": "無酒精飲料、付費淋浴",
      "sources": [
        "hnh.2"
      ],
      "departureZones": [
        "dom"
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
          "rule": "最多停留 3 小時。日本當地機構發行的 Priority Pass 會籍不適用。未滿 4 歲免費。"
        },
        "dcjp": {
          "source": "dcjp.HND",
          "rule": "抵達後不可使用。同行者每人 ¥1,320，4–12 歲 ¥600，未滿 4 歲免費。"
        },
        "vca": {
          "source": "ca.HND"
        }
      },
      "features": "無酒精飲料",
      "sources": [
        "hnh.2"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.HND",
          "rule": "抵達後不可使用。同行者每人 ¥1,500，4–12 歲 ¥750，未滿 4 歲免費。"
        }
      },
      "features": "無酒精飲料",
      "note": "請前往 4 樓。3 樓的 SKY LOUNGE SOUTH 適用其他方案。",
      "sources": [
        "hnh.2"
      ],
      "departureZones": [
        "intl"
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
          "rule": "最多停留 3 小時，最多攜伴 2 人。未滿 4 歲免費。",
          "window": "01:00–05:00"
        },
        "vca": {
          "source": "ca.HND",
          "rule": "此館全天營業，會籍入場時段以 Visa Airport Companion 顯示為準。"
        }
      },
      "features": "餐飲、淋浴",
      "sources": [
        "hnh.2"
      ],
      "departureZones": [
        "intl"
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
          "rule": "最多停留 3 小時，最多攜伴 2 人。未滿 4 歲免費。"
        }
      },
      "features": "餐飲、淋浴",
      "note": "與 4 樓的 SKY LOUNGE 分館不同。",
      "sources": [
        "hnh.2"
      ],
      "departureZones": [
        "intl"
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
        },
        "amexeva": {
          "source": "axh.0",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "axh.0",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、酒吧、淋浴",
      "sources": [
        "hnh.2"
      ],
      "amexNetwork": "centurion",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HND",
      "terminal": "T2",
      "name": "POWER LOUNGE PREMIUM",
      "place": "國際線出境管制區 3 樓，出境查驗區附近",
      "hours": "06:30–翌日 01:30",
      "features": "餐飲、淋浴",
      "sources": [
        "hnh.2"
      ],
      "methods": {
        "vca": {
          "source": "ca.HND",
          "rule": "最多停留 3 小時。"
        },
        "pp": {
          "source": "hnd.ppPremium",
          "rule": "最多停留 3 小時。PP 最多攜伴 2 位（視容量），費用依所持方案；PP 英文館頁註明未滿 4 歲免費；其餘同行孩童依成人費計，仍按會員當日條件。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "note": "持符合資格的 PP 會員，入場依當日會籍及容量安排。"
    },
    {
      "code": "HND",
      "terminal": "T3",
      "name": "Delta Sky Club",
      "place": "國際線出境區 5 樓，近 114 號登機門",
      "hours": "10:00–21:15",
      "amexNetwork": "delta",
      "methods": {
        "amex": {
          "source": "ax.hndDL"
        },
        "amexeva": {
          "source": "ax.hndDL",
          "sameAs": "amex"
        }
      },
      "sources": [
        "ax.hndDLtime",
        "ax.hndAirport"
      ],
      "aliases": [
        "達美航空",
        "達美飛凡貴賓室",
        "DL"
      ],
      "centurionReview": {
        "note": "羽田 T3 國際線，過 114 號登機門及美食街後上 5 樓。請先核對當日達美航班及票種。",
        "source": "ax.hndAirport"
      },
      "departureZones": [
        "intl"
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
          "rule": "限國內線或轉機旅客。未滿 12 歲免費。",
          "departureZones": [
            "public",
            "dom"
          ]
        },
        "mc": {
          "source": "cmnrt.1",
          "rule": "限抵達、出發或國內線轉機旅客。未滿 12 歲免費。",
          "departureZones": [
            "public",
            "dom",
            "arrival",
            "dep"
          ]
        },
        "dcjp": {
          "source": "dcjp.NRT",
          "excludesPremierGuest": true,
          "rule": "Gold 卡不適用。Premier 免費攜伴及同行券均不適用。每位同行者 US$32，未滿 12 歲免費。"
        },
        "uhk": {
          "source": "uhk.NRT"
        },
        "uprestige": {
          "source": "uprestige.NRT"
        },
        "vca": {
          "source": "ca.NRT"
        }
      },
      "features": "飲料、Wi-Fi",
      "sources": [
        "nar.0"
      ],
      "departureZones": [
        "public"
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
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "cmnrt.0",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        },
        "dcjp": {
          "source": "dcjp.NRT",
          "excludesPremierGuest": true,
          "rule": "Gold 卡不適用。Premier 免費攜伴及同行券均不適用。每位同行者 US$34，未滿 5 歲免費。"
        },
        "uhk": {
          "source": "uhk.NRT"
        },
        "uprestige": {
          "source": "uprestige.NRT"
        },
        "vca": {
          "source": "ca.NRT"
        }
      },
      "features": "餐飲、Wi-Fi",
      "departureZones": [
        "intl"
      ]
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
          "rule": "限抵達、出發或國內線轉機旅客。未滿 12 歲免費。",
          "departureZones": [
            "public",
            "dom",
            "arrival",
            "dep"
          ]
        },
        "mc": {
          "source": "cmtyo.0",
          "rule": "限抵達、出發或國內線轉機旅客。未滿 12 歲免費。",
          "departureZones": [
            "public",
            "dom",
            "arrival",
            "dep"
          ]
        },
        "dcjp": {
          "source": "dcjp.NRT",
          "excludesPremierGuest": true,
          "rule": "Gold 卡不適用。Premier 免費攜伴及同行券均不適用。每位同行者 US$32，未滿 12 歲免費。"
        },
        "uhk": {
          "source": "uhk.NRT"
        },
        "uprestige": {
          "source": "uprestige.NRT"
        },
        "vca": {
          "source": "ca.NRT"
        }
      },
      "features": "飲料、Wi-Fi",
      "sources": [
        "nar.0"
      ],
      "departureZones": [
        "public"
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
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "cmnrt.2",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        },
        "dcjp": {
          "source": "dcjp.NRT",
          "excludesPremierGuest": true,
          "rule": "Gold 卡不適用。Premier 免費攜伴及同行券均不適用。每位同行者 US$34，未滿 5 歲免費。"
        },
        "uhk": {
          "source": "uhk.NRT"
        },
        "uprestige": {
          "source": "uprestige.NRT"
        },
        "vca": {
          "source": "ca.NRT"
        }
      },
      "features": "餐飲、Wi-Fi",
      "departureZones": [
        "intl"
      ]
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
          "rule": "須出示 12 小時內出發的登機證，最多停留 3 小時。餐點及淋浴有選項限制。未滿 6 歲免費。"
        },
        "mc": {
          "source": "cmkix.0",
          "rule": "最多停留 3 小時。本人及同行者均須持 12 小時內出發的登機證，餐飲及淋浴依所選組合提供。未滿 6 歲免費。"
        },
        "dcjp": {
          "source": "dcjp.KIX",
          "rule": "限出發旅客，最多 2 小時。同行者前 30 分鐘開放席 ¥600、隔間席 ¥700，之後每 10 分鐘分別加收 ¥180、¥200。3–11 歲半價，未滿 3 歲免費。"
        },
        "uhk": {
          "source": "uhk.KIX"
        },
        "uprestige": {
          "source": "uprestige.KIX"
        }
      },
      "features": "飲料、淋浴",
      "departureZones": [
        "public",
        "dep"
      ]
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
        },
        "dcjp": {
          "source": "dcjp.KIX",
          "rule": "限國際線出境旅客。同行者每人 ¥2,200，4–12 歲 ¥1,100，未滿 4 歲免費。"
        }
      },
      "features": "",
      "sources": [
        "kixno.0"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "KIX",
      "terminal": "T1",
      "name": "SOUTH LOUNGE",
      "place": "國際線安檢後 3 樓，出境區南側",
      "hours": "08:00–22:00",
      "features": "休息區",
      "aliases": [
        "Airside Lounge"
      ],
      "sources": [
        "kix.south"
      ],
      "methods": {
        "vca": {
          "source": "ca.KIX"
        }
      },
      "departureZones": [
        "intl"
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
        },
        "dcjp": {
          "source": "dcjp.NGO",
          "rule": "同行者每人 ¥1,485，3–11 歲 ¥742，未滿 3 歲免費。"
        }
      },
      "features": "",
      "note": "搭乘第 2 航廈航班的旅客可在第 1 航廈使用，請預留移動時間。",
      "sources": [
        "jp41"
      ],
      "departureZones": [
        "public",
        "dep"
      ]
    },
    {
      "code": "NGO",
      "terminal": "T1",
      "name": "Korean Air Lounge",
      "aliases": [
        "大韓航空貴賓室",
        "KAL Lounge"
      ],
      "place": "國際線出境護照查驗後，近 19 號登機門搭電梯下至 2 樓",
      "hours": "07:10–13:40、17:45–19:45",
      "features": "休息區",
      "sources": [
        "kal.ngo"
      ],
      "methods": {
        "dcjp": {
          "source": "dcjp.NGO",
          "excludesPremierGuest": true,
          "rule": "Gold 卡不適用。Premier 免費攜伴及同行券均不適用。最多攜伴 2 人，每人 US$37，未滿 2 歲免費。兒童須由成人陪同。"
        },
        "pp": {
          "source": "as.pNGO",
          "rule": "未滿 2 歲免費。每位持卡人最多攜伴 2 人，可能按人收費。兒童須由成人陪同。客滿時可能限制入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "NGO",
      "terminal": "T1",
      "name": "Plaza Premium Lounge",
      "place": "國際線出境後，從 18 號登機門旁搭電梯至 2 樓",
      "hours": "07:00–20:30",
      "methods": {
        "pp": {
          "source": "as.pNGO10",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。冬季延長營業期間，請依方案可用時段入場。",
          "window": "07:00–20:30",
          "specialWindow": {
            "start": "2026-12-28",
            "end": "2027-01-04",
            "hours": "07:00–翌日 00:15"
          }
        },
        "mc": {
          "source": "as.mNGO10",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。最晚至 21:00，若當天提早閉館則以閉館時間為準。"
        },
        "dp": {
          "source": "as.d475841",
          "rule": "最多停留 2 小時。未滿 2 歲免費。延長營業日請先確認龍騰可用時段。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ],
      "timeZone": "Asia/Tokyo",
      "sources": [
        "as.ngo"
      ],
      "seasonalHours": [
        {
          "start": "2026-12-28",
          "end": "2027-01-04",
          "hours": "07:00–翌日 00:15"
        },
        {
          "start": "2027-01-18",
          "end": "2027-03-27",
          "hours": "07:00–翌日 00:15",
          "weekdays": true
        }
      ]
    },
    {
      "code": "NGO",
      "terminal": "T1",
      "name": "The Coral Finest Business Class Lounge · Uguisu 鶯",
      "place": "國際線出境後 2 樓，近 19 號登機門",
      "hours": "07:00–21:00，20:15 停止入場",
      "methods": {
        "pp": {
          "source": "as.pNGO12",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "as.mNGO12",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "dp": {
          "source": "as.d4161125",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "sources": [
        "as.cen"
      ],
      "aliases": [
        "The Coral Finest Business Class Lounge A"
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
        },
        "dcjp": {
          "source": "dcjp.CTS",
          "rule": "同行者每人 ¥1,500。"
        }
      },
      "features": "",
      "sources": [
        "jp32"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.CTS",
          "rule": "同行者每人 ¥1,500。"
        }
      },
      "features": "",
      "sources": [
        "jp32"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.FUK",
          "rule": "同行者每人 ¥1,100，3–11 歲 ¥550。"
        },
        "vca": {
          "source": "ca.FUK"
        }
      },
      "features": "",
      "sources": [
        "jp58"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.FUK",
          "rule": "同行者每人 ¥1,100，3–11 歲 ¥550。"
        },
        "vca": {
          "source": "ca.FUK"
        }
      },
      "features": "",
      "sources": [
        "jp59"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.FUK",
          "rule": "抵達後不可使用。同行者每人 ¥1,100，3–11 歲 ¥550。"
        },
        "vca": {
          "source": "ca.FUK"
        }
      },
      "features": "",
      "sources": [
        "jp60"
      ],
      "departureZones": [
        "intl"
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
          "rule": "最多停留 3 小時。最多攜伴 4 人。未滿 2 歲免費。"
        },
        "mc": {
          "source": "cmfuk.0",
          "rule": "最多停留 3 小時。最多攜伴 4 人。開放時間依航班調整。未滿 2 歲免費。"
        }
      },
      "features": "飲料、付費會議設施",
      "note": "同航廈的 LOUNGE TIME INTERNATIONAL 位於 3 樓，請依權益選館。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "FUK",
      "terminal": "國際線",
      "name": "Korean Air Lounge",
      "aliases": [
        "大韓航空貴賓室",
        "KAL Lounge"
      ],
      "place": "國際線出境後 3 樓，56 號登機門對面",
      "hours": "依大韓航空航班，機場列起飛前 2 小時開放",
      "features": "休息區",
      "sources": [
        "kal.fuk"
      ],
      "methods": {
        "dcjp": {
          "source": "dcjp.FUK",
          "excludesPremierGuest": true,
          "rule": "Gold 卡不適用。Premier 免費攜伴及同行券均不適用。最多攜伴 2 人，每人 US$37，未滿 2 歲免費。兒童須由成人陪同。限出境，須同時符合大來入場時段及館方開放時間。",
          "window": "08:00–15:00、18:30–21:00"
        }
      },
      "departureZones": [
        "intl"
      ]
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
        },
        "dcjp": {
          "source": "dcjp.OKA",
          "rule": "同行者每人 ¥1,100，3–11 歲 ¥550。"
        }
      },
      "features": "飲料",
      "sources": [
        "jp68"
      ],
      "departureZones": [
        "dom"
      ]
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
        },
        "dcjp": {
          "source": "dcjp.AKJ",
          "rule": "同行者每人 ¥1,100。入場時段依館方當日安排。"
        }
      },
      "features": "",
      "sources": [
        "jp31"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.AOJ",
          "rule": "同行者每人 ¥845，6–14 歲 ¥418。"
        }
      },
      "features": "",
      "sources": [
        "jp34"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.AXT",
          "rule": "同行者每人 ¥1,100。入場時段依館方當日安排。"
        }
      },
      "features": "",
      "sources": [
        "jp35"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.FSZ",
          "rule": "同行者每人 ¥1,100，4–12 歲 ¥550。入場時段依館方當日安排。"
        }
      },
      "features": "",
      "sources": [
        "fszos.0"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.HIJ",
          "rule": "同行者每人 ¥1,100。"
        }
      },
      "features": "",
      "sources": [
        "jp49"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.HKD",
          "rule": "最多停留 1 小時。同行者每人 ¥1,050。入場時段依館方當日安排。"
        }
      },
      "features": "",
      "sources": [
        "jp33"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.HSG",
          "rule": "同行者每人 ¥1,100，3–11 歲 ¥550。"
        }
      },
      "features": "",
      "sources": [
        "jp62"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.ITM",
          "rule": "同行者每人 ¥1,253，3–17 歲 ¥622。"
        }
      },
      "features": "",
      "sources": [
        "itmos.1"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.IZO",
          "rule": "同行者每人 ¥880，3–11 歲 ¥440。入場時段依館方當日安排。"
        }
      },
      "features": "電話亭",
      "sources": [
        "jp51"
      ],
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "KCZ",
      "terminal": "航廈",
      "name": "LOUNGE BLUE SKY",
      "place": "安檢前，旅客航廈 2 樓",
      "hours": "依首末班機調整",
      "methods": {
        "jp": {
          "source": "jcb.0",
          "rule": "最多停留 2 小時。"
        },
        "dcjp": {
          "source": "dcjp.KCZ",
          "rule": "最多停留 2 小時。同行者每人 ¥1,100，3–11 歲 ¥550。"
        }
      },
      "features": "",
      "sources": [
        "ckczs.1"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.KIJ",
          "rule": "最多停留 2 小時。同行者每人 ¥1,210。入場時段依館方當日安排。"
        }
      },
      "features": "",
      "sources": [
        "jp42"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.KKJ",
          "rule": "最多停留 2 小時。抵達後不可使用。同行者每人 ¥880，3–11 歲 ¥440。"
        }
      },
      "features": "",
      "sources": [
        "jp61"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.KMI",
          "rule": "最多停留 2 小時。同行者每人 ¥1,100，4–12 歲 ¥550。入場時段依館方當日安排。"
        }
      },
      "features": "",
      "sources": [
        "jp66"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.KMJ",
          "rule": "最多停留 2 小時。同行者每人 ¥1,100，3–11 歲 ¥660。"
        }
      },
      "features": "",
      "sources": [
        "jp65"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.KMQ",
          "rule": "最多停留 2 小時。同行者每人 ¥1,100，3–11 歲 ¥550。入場時段依館方當日安排。"
        }
      },
      "features": "",
      "sources": [
        "ckom.0"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.KOJ",
          "rule": "同行首位 ¥880，第 2 位起每人 ¥1,100。3–11 歲首位免費，第 2 位起每人 ¥550。"
        }
      },
      "features": "自助飲料、報刊",
      "sources": [
        "jp67"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.MYJ",
          "rule": "最多停留 2 小時。同行者每人 ¥1,100。入場時段依館方當日安排。"
        }
      },
      "features": "",
      "sources": [
        "jp55"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.MYJ",
          "rule": "最多停留 2 小時。同行者每人 ¥1,100。"
        }
      },
      "features": "",
      "sources": [
        "jp56"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.NGS",
          "rule": "最多停留 2 小時。同行者每人 ¥1,100，4–12 歲 ¥550。入場時段依館方當日安排。"
        }
      },
      "features": "",
      "sources": [
        "jp64"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.OIT",
          "rule": "抵達後不可使用。同行者每人 ¥1,100，3–11 歲 ¥550。"
        }
      },
      "features": "",
      "sources": [
        "oitos.0"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.OKJ",
          "rule": "最多停留 2 小時。同行者每人 ¥1,100，4–12 歲 ¥550。"
        }
      },
      "features": "",
      "sources": [
        "jp48"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.SDJ",
          "rule": "最多停留 1 小時。同行者每人 ¥1,100。"
        }
      },
      "features": "",
      "sources": [
        "jp36"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.TAK",
          "rule": "最多停留 2 小時。同行者每人 ¥1,100，3–11 歲 ¥550。入場時段依館方當日安排。"
        }
      },
      "features": "插座、USB 充電",
      "sources": [
        "jp53"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.TKS",
          "rule": "最多停留 1 小時。同行者每人 ¥1,018，兒童 ¥509。入場時段依館方當日安排。"
        }
      },
      "features": "",
      "sources": [
        "jp54"
      ],
      "departureZones": [
        "public"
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
        },
        "dcjp": {
          "source": "dcjp.TOY",
          "rule": "最多停留 2 小時。同行者每人 ¥1,050，3–11 歲 ¥520。入場時段依館方當日安排。"
        }
      },
      "features": "Wi-Fi",
      "sources": [
        "jp43"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.UBJ",
          "rule": "最多停留 2 小時。同行者每人 ¥1,100，3–11 歲 ¥550。"
        }
      },
      "features": "",
      "sources": [
        "jp52"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.UKB",
          "rule": "抵達後不可使用。同行者每人 ¥1,050。入場時段依館方當日安排。"
        }
      },
      "features": "飲料、報刊、網路",
      "sources": [
        "ukbos.0"
      ],
      "departureZones": [
        "dom"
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
        },
        "dcjp": {
          "source": "dcjp.YGJ",
          "rule": "同行者每人 ¥720，兒童 ¥360。"
        }
      },
      "features": "",
      "note": "末班機預定起飛前 30 分鐘停止受理。",
      "sources": [
        "jp50"
      ],
      "departureZones": [
        "public"
      ]
    },
    {
      "code": "ICN",
      "terminal": "T1",
      "name": "SKY HUB Lounge · 東翼",
      "place": "國際線出境後 4 樓，近 11 號登機門",
      "hours": "00:00–21:30、22:00–24:00",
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
          "rule": "最多停留 5 小時。未滿 3 歲免費。"
        },
        "dp": {
          "source": "ckorea4.0",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        },
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩34,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 ₩22,000，入場年齡依館方規定。"
        },
        "uhk": {
          "source": "uhk.ICN"
        },
        "uprestige": {
          "source": "uprestige.ICN"
        },
        "vca": {
          "source": "ca.ICN"
        }
      },
      "features": "餐飲",
      "sources": [
        "ckorea.3"
      ],
      "aliases": [
        "Sky Hub East Wing"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ICN",
      "terminal": "T1",
      "name": "SKY HUB Lounge · 西翼",
      "place": "國際線出境後 4 樓，近 42 號登機門",
      "hours": "00:00–21:30、22:00–24:00",
      "methods": {
        "lk": {
          "source": "jcb.0"
        },
        "mc": {
          "source": "cmicn.4",
          "rule": "最多停留 5 小時。未滿 3 歲免費。"
        },
        "dc": {
          "source": "diners.ICN9"
        },
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩34,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 ₩22,000，入場年齡依館方規定。"
        },
        "uhk": {
          "source": "uhk.ICN"
        },
        "uprestige": {
          "source": "uprestige.ICN"
        },
        "vca": {
          "source": "ca.ICN"
        },
        "pp": {
          "source": "pp.ICN9",
          "rule": "最多停留 5 小時，未滿 3 歲免費。"
        }
      },
      "features": "餐飲",
      "sources": [
        "ckorea.3"
      ],
      "aliases": [
        "Sky Hub West Wing"
      ],
      "departureZones": [
        "intl"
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
        },
        "mc": {
          "source": "cmicn.2",
          "rule": "最多停留 3 小時。本人及同行者均須出示已確認的當日登機證。未滿 3 歲免費。"
        },
        "dc": {
          "source": "diners.ICN2"
        },
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩34,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 US$19，入場年齡依館方規定。"
        },
        "uhk": {
          "source": "uhk.ICN"
        },
        "uprestige": {
          "source": "uprestige.ICN"
        },
        "vca": {
          "source": "ca.ICN"
        },
        "pp": {
          "source": "pp.ICN2",
          "rule": "最多停留 3 小時。本人及同行者均須出示當日已確認的登機證。未滿 3 歲免費。供餐至 21:30。07:00–19:30 可免費使用淋浴。"
        }
      },
      "features": "餐飲",
      "sources": [
        "icnic.1"
      ],
      "departureZones": [
        "intl"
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
          "source": "im.1",
          "rule": "最多停留 3 小時。本人及同行者均須出示當日已確認的登機證。未滿 3 歲免費。供餐至 21:30。"
        },
        "mc": {
          "source": "cmicn.3",
          "rule": "最多停留 3 小時。本人及同行者均須出示已確認的當日登機證。未滿 3 歲免費。"
        },
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩34,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 US$19，入場年齡依館方規定。"
        },
        "uhk": {
          "source": "uhk.ICN"
        },
        "uprestige": {
          "source": "uprestige.ICN"
        },
        "vca": {
          "source": "ca.ICN"
        }
      },
      "features": "餐飲",
      "sources": [
        "icnic.1"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ICN",
      "terminal": "T2",
      "name": "Matina Lounge",
      "place": "出境後由 252 號登機門旁上 4 樓，通過連通橋",
      "hours": "06:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.ICN10",
          "rule": "最多停留 3 小時。本人及同行者均須出示已確認的當日登機證。未滿 3 歲免費。"
        },
        "mc": {
          "source": "mc.ICN10",
          "rule": "最多停留 3 小時。本人及同行者均須出示已確認的當日登機證。未滿 3 歲免費。"
        },
        "dp": {
          "source": "dp.ICN2",
          "rule": "最多停留 3 小時。適用大韓、法航、達美、荷航旅客，以及往返大邱、金海的國際線旅客。未滿 3 歲免費。"
        },
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩34,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 US$19，入場年齡依館方規定。"
        },
        "uhk": {
          "source": "uhk.ICN"
        },
        "uprestige": {
          "source": "uprestige.ICN"
        },
        "vca": {
          "source": "ca.ICN",
          "rule": "適用航班及航空公司以 Visa Airport Companion 顯示為準。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "供餐至 21:30。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ICN",
      "terminal": "T2",
      "name": "SKY HUB Lounge · 268 號登機門",
      "place": "出境後東翼 4 樓，近 268 號登機門",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.ICN13",
          "rule": "最多停留 5 小時。未滿 3 歲免費。",
          "window": "每日 21:30–22:00 暫停"
        },
        "mc": {
          "source": "mc.ICN13",
          "rule": "最多停留 5 小時。未滿 3 歲免費。",
          "window": "每日 21:30–22:00 暫停"
        },
        "dp": {
          "source": "dp.ICN3",
          "rule": "最多停留 3 小時。未滿 3 歲免費。",
          "window": "24 小時"
        },
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩34,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 ₩22,000，入場年齡依館方規定。每日暫停入場時段依館方安排。"
        },
        "uhk": {
          "source": "uhk.ICN"
        },
        "uprestige": {
          "source": "uprestige.ICN"
        },
        "vca": {
          "source": "ca.ICN",
          "rule": "入場時段以 Visa Airport Companion 顯示為準。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ICN",
      "terminal": "T2",
      "name": "SKY HUB Lounge · 247 號登機門",
      "place": "出境後 4 樓，近 247 號登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.ICN14",
          "rule": "最多停留 5 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "mc.ICN14",
          "rule": "最多停留 5 小時。未滿 3 歲免費。"
        },
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩34,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 ₩22,000，入場年齡依館方規定。"
        },
        "uhk": {
          "source": "uhk.ICN"
        },
        "uprestige": {
          "source": "uprestige.ICN"
        },
        "vca": {
          "source": "ca.ICN"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "每日 21:30–22:00 暫停入場。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ICN",
      "terminal": "T1 登機棟",
      "name": "SKY HUB Lounge · 115 號登機門",
      "place": "國際線出境管制區，登機棟 4 樓，近 115 號登機門",
      "hours": "06:00–22:00，供餐 06:30–21:30",
      "features": "餐飲",
      "sources": [
        "sk.icn"
      ],
      "methods": {
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩34,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 ₩22,000，入場年齡依館方規定。"
        },
        "uhk": {
          "source": "uhk.ICN"
        },
        "uprestige": {
          "source": "uprestige.ICN"
        },
        "vca": {
          "source": "ca.ICN"
        },
        "pp": {
          "source": "pp.ICNconcourse",
          "rule": "限國際線出發，最多停留 5 小時，未滿 3 歲免費。"
        },
        "mc": {
          "source": "mc.ICNconcourse",
          "rule": "限國際線出發，最多停留 5 小時，未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ICN",
      "terminal": "T2",
      "name": "Matina Gold Lounge",
      "place": "出境後 4 樓，249 號登機門對面",
      "hours": "06:00–22:00，21:30 停止供餐",
      "features": "餐飲、淋浴（至 20:00）",
      "note": "最多停留 3 小時。請留意 Matina Gold 與一般 Matina 的位置及費率不同。",
      "sources": [
        "mat.gold"
      ],
      "methods": {
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩44,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 US$22，入場年齡依館方規定。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "GMP",
      "terminal": "國際線",
      "name": "Sky Hub Lounge",
      "place": "國際線出境安檢後 2 樓，近 35、R1 號登機門",
      "hours": "06:30–20:00",
      "methods": {
        "pp": {
          "source": "pp.GMP0",
          "rule": "最多停留 5 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "mc.GMP0",
          "rule": "最多停留 5 小時。未滿 3 歲免費。"
        },
        "dp": {
          "source": "dp.GMP0",
          "rule": "最多停留 3 小時。未滿 3 歲免費。19:30 截止入場及供餐。",
          "window": "06:30–19:30"
        },
        "dc": {
          "source": "diners.GMP4"
        },
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩34,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 ₩22,000，入場年齡依館方規定。請依 35、R1 號登機門附近的 Sky Hub 指標前往。"
        },
        "vca": {
          "source": "ca.GMP"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PUS",
      "terminal": "國際線",
      "name": "Sky Hub Lounge",
      "place": "國際線出境安檢後 2 樓，9 與 10 號登機門之間",
      "hours": "06:30–21:30",
      "methods": {
        "pp": {
          "source": "pp.PUS0",
          "rule": "最多停留 5 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "mc.PUS0",
          "rule": "最多停留 5 小時。未滿 3 歲免費。"
        },
        "dc": {
          "source": "diners.PUS4"
        },
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩34,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 ₩22,000，入場年齡依館方規定。"
        },
        "vca": {
          "source": "ca.PUS"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "營業時間可能隨航班調整。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PUS",
      "terminal": "國際線",
      "name": "N Sky Hub Lounge",
      "place": "國際線出境安檢後 2 樓，2、3 號登機門對面",
      "hours": "06:30–21:30",
      "methods": {
        "pp": {
          "source": "pp.PUS1",
          "rule": "最多停留 5 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "mc.PUS1",
          "rule": "最多停留 5 小時。未滿 3 歲免費。"
        },
        "dc": {
          "source": "diners.PUS6"
        },
        "ukr": {
          "source": "up.kr.list",
          "rule": "以指定銀聯卡付款，同行成人最多 2 人享每人 ₩34,000。36 個月以下兒童免費（含 36 個月），超過 36 個月至 10 歲每人 ₩22,000，入場年齡依館方規定。"
        },
        "vca": {
          "source": "ca.PUS"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CJU",
      "terminal": "主航廈",
      "name": "Korean Air Lounge",
      "place": "安檢前 3 樓，距報到櫃檯約 50 公尺",
      "hours": "06:00–21:00",
      "methods": {
        "pp": {
          "source": "pp.CJU0",
          "rule": "兒童須由成人陪同。座位有限，可能管制入場。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.CJU"
        }
      },
      "features": "",
      "departureZones": [
        "public",
        "dom",
        "intl",
        "dep"
      ]
    },
    {
      "code": "PEK",
      "terminal": "T2",
      "name": "BGS Premier Lounge",
      "place": "國際線出境後，5 號登機門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.PEK1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.PEK1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.PEK5"
        }
      },
      "features": "按摩椅、休息區",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PEK",
      "terminal": "T3E",
      "name": "BGS Premier Lounge",
      "place": "國際線出境後，近 E19 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.PEK0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.PEK0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.PEK4"
        }
      },
      "features": "按摩椅",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PKX",
      "terminal": "主航廈",
      "name": "East Pacific Passenger Lounge",
      "place": "國際線安檢後搭電梯下至 3 樓，依 Pay Lounge 指標前進",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.PKX2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.PKX2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.PKX"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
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
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "cmpvg.0",
          "rule": "最多停留 2 小時。限出發旅客。未滿 2 歲免費。",
          "window": "06:00 至末班機"
        }
      },
      "features": "餐飲、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PVG",
      "terminal": "T1",
      "name": "中國東方航空 36 號貴賓室",
      "place": "國際線出境區，近 10、11 號安檢通道，請依 36 號貴賓室指標前往",
      "hours": "05:30 至東航末班機",
      "methods": {
        "pp": {
          "source": "as.pPVG16",
          "rule": "最多停留 2 小時。未滿 2 歲免費。限搭乘東航（MU）、上海航空（FM）、中國聯合航空（KN）或天合聯盟成員航空公司。"
        },
        "mc": {
          "source": "as.mPVG16",
          "rule": "最多停留 2 小時。未滿 2 歲免費。限搭乘東航（MU）、上海航空（FM）、中國聯合航空（KN）或天合聯盟成員航空公司。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "China Eastern Airlines Lounge",
        "東航",
        "No.36"
      ],
      "warning": "限搭乘東航、上海航空、中國聯合航空或天合聯盟成員航空的旅客。"
    },
    {
      "code": "PVG",
      "terminal": "T2",
      "name": "VIP Lounge 69",
      "place": "國際線出境區 69 號登機門附近，依指標上樓",
      "hours": "06:00 至末班機",
      "methods": {
        "pp": {
          "source": "as.pPVG",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mPVG",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PVG",
      "terminal": "T2",
      "name": "吉祥航空 72 號貴賓室",
      "place": "國際線出境區 4 樓，近 D73 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pPVG20",
          "rule": "最多停留 2 小時。未滿 2 歲免費。客滿時可能限制入場。"
        },
        "mc": {
          "source": "as.mPVG20",
          "rule": "最多停留 2 小時。未滿 2 歲免費。客滿時可能限制入場。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "Juneyao Air Lounge No.72"
      ]
    },
    {
      "code": "PVG",
      "terminal": "T2",
      "name": "中國東方航空 77 號貴賓室",
      "place": "國際線安檢後右轉，搭 77 號登機門對面的電梯上 4 樓",
      "hours": "24 小時，可能依東航班表調整",
      "methods": {
        "pp": {
          "source": "as.pPVG19",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mPVG19",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "China Eastern Airlines Lounge",
        "東航",
        "No.77"
      ]
    },
    {
      "code": "PVG",
      "terminal": "S1",
      "name": "VIP Lounge 135",
      "place": "國際線出境後，衛星廳 135B 登機門旁",
      "hours": "06:00 至末班機",
      "methods": {
        "pp": {
          "source": "as.pPVG8",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mPVG8",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SHA",
      "terminal": "T1",
      "name": "China Eastern V01 International Lounge",
      "place": "國際線出境安檢後 4 樓，走廊盡頭",
      "hours": "05:45 至東航末班機",
      "methods": {
        "pp": {
          "source": "pp.SHA0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.SHA0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SHA",
      "terminal": "T1",
      "name": "VIP Lounge V03",
      "place": "國際線出境後，A 樓搭電梯到 4 樓右轉",
      "hours": "06:00 至末班機",
      "methods": {
        "pp": {
          "source": "pp.SHA2",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.SHA2",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.SHA4"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CAN",
      "terminal": "T2",
      "name": "Premium Lounge",
      "place": "國際線安檢後 3 樓右轉，依貴賓室指標前進",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.CAN0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.CAN0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.CAN8"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CAN",
      "terminal": "T3",
      "name": "Lounge L35",
      "place": "國際線安檢後 4 樓，直行約 30 公尺右側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.CAN4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.CAN4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SZX",
      "terminal": "T3",
      "name": "International Guest Lounge",
      "place": "國際線出境後，近 308、309 號登機門",
      "hours": "首班機起飛前 3 小時至末班機",
      "methods": {
        "pp": {
          "source": "pp.SZX0",
          "rule": "不接受兒童入場。"
        },
        "mc": {
          "source": "mc.SZX0",
          "rule": "未滿 2 歲可免費入場。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "兒童入場年齡與費用依所持會籍而異。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "XMN",
      "terminal": "T3",
      "name": "First Class Lounge 7",
      "place": "國際線安檢後，從 17 號登機門搭電扶梯上樓",
      "hours": "07:00–20:00",
      "methods": {
        "pp": {
          "source": "pp.XMN1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.XMN1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HGH",
      "terminal": "T3",
      "name": "VIP Lounge",
      "place": "國內線出發安檢前 2 樓，近 13 號門",
      "hours": "06:30–22:00",
      "methods": {
        "pp": {
          "source": "pp.HGH1",
          "rule": "最多停留 2 小時。本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.HGH1",
          "rule": "最多停留 2 小時。本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.HGH10"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "HGH",
      "terminal": "T4",
      "name": "VIP Lounge 26",
      "place": "國內線出發安檢前 4 樓，近 29 號門",
      "hours": "06:30–22:00",
      "methods": {
        "pp": {
          "source": "pp.HGH2",
          "rule": "最多停留 2 小時。本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.HGH2",
          "rule": "最多停留 2 小時。本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.HGH11"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "HGH",
      "terminal": "T4",
      "name": "VIP Lounge 16",
      "place": "國內線安檢後，2 樓左轉約 100 公尺",
      "hours": "06:30–22:00",
      "methods": {
        "pp": {
          "source": "as.pHGH9",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mHGH9",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "TFU",
      "terminal": "T2",
      "name": "China Eastern Airlines Lounge",
      "place": "國內線安檢後 2 樓，214 號登機門對面",
      "hours": "06:00 至東航末班機",
      "methods": {
        "pp": {
          "source": "pp.TFU3",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.TFU3",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.TFU2"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "限搭乘中國東方航空（MU）、上海航空（FM）或中國聯合航空（KN）的國內線出發旅客。",
      "departureZones": [
        "dom"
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
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dps.0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "lk": {
          "source": "jcb.0"
        },
        "mc": {
          "source": "cmsin.1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.SIN12"
        },
        "uhk": {
          "source": "uhk.SIN"
        },
        "uprestige": {
          "source": "uprestige.SIN"
        },
        "vca": {
          "source": "ca.SIN"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "departureZones": [
        "intl"
      ]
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
          "rule": "最多停留 2 小時。未滿 2 歲由成人陪同可免費。"
        },
        "pp": {
          "source": "s1.3",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dph.0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "cmsinpp.0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.SIN16"
        },
        "uhk": {
          "source": "uhk.SIN"
        },
        "uprestige": {
          "source": "uprestige.SIN"
        },
        "vca": {
          "source": "ca.SIN"
        },
        "amexeva": {
          "source": "sina.1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T1 國際線管制區旅客。T4 的 Blossom 是另一間貴賓室。"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴",
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
      ]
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
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dps.2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "cmsin.2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.SIN13"
        },
        "uhk": {
          "source": "uhk.SIN"
        },
        "uprestige": {
          "source": "uprestige.SIN"
        },
        "vca": {
          "source": "ca.SIN"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "departureZones": [
        "intl"
      ]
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
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dps.1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "lk": {
          "source": "jcb.0"
        },
        "mc": {
          "source": "cmsin.0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.SIN14"
        },
        "uhk": {
          "source": "uhk.SIN"
        },
        "uprestige": {
          "source": "uprestige.SIN"
        },
        "vca": {
          "source": "ca.SIN"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "departureZones": [
        "intl"
      ]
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
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "lk": {
          "source": "jcb.0"
        },
        "mc": {
          "source": "cmsin4.0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.SIN20"
        },
        "uhk": {
          "source": "uhk.SIN"
        },
        "uprestige": {
          "source": "uprestige.SIN"
        },
        "vca": {
          "source": "ca.SIN"
        }
      },
      "features": "餐飲、Wi-Fi、付費淋浴",
      "sources": [
        "sg4.1"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SIN",
      "terminal": "星耀樟宜",
      "name": "Changi Lounge",
      "aliases": [
        "Jewel"
      ],
      "place": "Jewel 1 樓公共區，近 E 區電梯、提前報到櫃檯對面。轉機旅客須先入境新加坡。",
      "hours": "06:00–22:00，21:00 停止供餐",
      "features": "餐飲、Wi-Fi",
      "note": "館方公告淋浴設施暫停開放。",
      "methods": {
        "uhk": {
          "source": "uhk.SIN"
        },
        "uprestige": {
          "source": "uprestige.SIN"
        },
        "vca": {
          "source": "ca.SIN"
        },
        "pp": {
          "source": "pp.SIN21",
          "rule": "本人及同行者均須出示當日已確認的登機證。最多停留 3 小時，未滿 3 歲免費。每人含 1 份熱食、1 杯啤酒，另有無酒精飲料及點心。"
        },
        "mc": {
          "source": "mc.SIN21",
          "rule": "本人及同行者均須出示當日已確認的登機證。最多停留 3 小時，未滿 3 歲免費。每人含 1 份熱食、1 杯啤酒，另有無酒精飲料及點心。"
        }
      },
      "sources": [
        "jewelSG"
      ],
      "departureZones": [
        "public",
        "dep"
      ]
    },
    {
      "code": "SIN",
      "terminal": "T1",
      "name": "Marhaba Lounge",
      "place": "出境證照查驗後上 3 樓，水晶玉拉麵小籠包餐廳對面",
      "hours": "24 小時",
      "features": "餐飲、Wi-Fi",
      "sources": [
        "marhabaSG"
      ],
      "methods": {
        "uhk": {
          "source": "uhk.SIN"
        },
        "uprestige": {
          "source": "uprestige.SIN"
        },
        "vca": {
          "source": "ca.SIN"
        },
        "pp": {
          "source": "pp.SIN17",
          "rule": "轉機旅客不適用。最多停留 3 小時，未滿 6 歲免費。"
        },
        "mc": {
          "source": "mc.SIN17",
          "rule": "轉機旅客不適用。最多停留 3 小時，未滿 6 歲免費。"
        },
        "dc": {
          "source": "diners.SIN17",
          "rule": "轉機旅客不適用。最多停留 3 小時，未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SIN",
      "terminal": "T3",
      "name": "Marhaba Lounge",
      "place": "出境轉機區 3 樓，Singapore Food Street 對面",
      "hours": "24 小時",
      "features": "餐飲、Wi-Fi",
      "sources": [
        "marhabaSG"
      ],
      "methods": {
        "uhk": {
          "source": "uhk.SIN"
        },
        "uprestige": {
          "source": "uprestige.SIN"
        },
        "vca": {
          "source": "ca.SIN"
        },
        "pp": {
          "source": "pp.SIN9",
          "rule": "最多停留 3 小時，未滿 6 歲免費。開放時間可能隨航班調整。"
        },
        "mc": {
          "source": "mc.SIN9",
          "rule": "最多停留 3 小時，未滿 6 歲免費。開放時間可能隨航班調整。"
        },
        "dc": {
          "source": "diners.SIN9",
          "rule": "最多停留 3 小時，未滿 6 歲免費。開放時間可能隨航班調整。"
        }
      },
      "warning": "整修期間座位減少，館內洗手間及淋浴暫停使用。每日 02:00–05:00 僅供飲料。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SIN",
      "terminal": "T2",
      "name": "Ambassador Transit Lounge",
      "place": "出境轉機區 3 樓，往向日葵花園（Sunflower Garden）途中",
      "hours": "24 小時",
      "features": "餐飲、Wi-Fi",
      "sources": [
        "atlSG"
      ],
      "methods": {
        "uhk": {
          "source": "uhk.SIN"
        },
        "uprestige": {
          "source": "uprestige.SIN"
        },
        "vca": {
          "source": "ca.SIN"
        },
        "pp": {
          "source": "pp.SIN8",
          "rule": "最多停留 3 小時，未滿 2 歲免費。酒精飲料供應時間為 06:00–00:00。"
        },
        "mc": {
          "source": "mc.SIN8",
          "rule": "最多停留 3 小時，未滿 2 歲免費。酒精飲料供應時間為 06:00–00:00。酒精飲料、健身房及客房另計費。"
        },
        "dc": {
          "source": "diners.SIN8",
          "rule": "最多停留 3 小時，未滿 2 歲免費。酒精飲料供應時間為 06:00–00:00。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SIN",
      "terminal": "T3",
      "name": "Ambassador Transit Lounge",
      "place": "出境轉機區，從 B1 登機門前搭電扶梯至 3 樓，電影院旁",
      "hours": "24 小時",
      "features": "餐飲、Wi-Fi",
      "sources": [
        "atlSG"
      ],
      "methods": {
        "uhk": {
          "source": "uhk.SIN"
        },
        "uprestige": {
          "source": "uprestige.SIN"
        },
        "vca": {
          "source": "ca.SIN"
        },
        "pp": {
          "source": "pp.SIN0",
          "rule": "最多停留 3 小時，未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.SIN0",
          "rule": "最多停留 3 小時，未滿 2 歲免費。酒精飲料、健身房及客房另計費。"
        },
        "dc": {
          "source": "diners.SIN0",
          "rule": "最多停留 3 小時，未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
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
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "cmbkk.3",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "dp": {
          "source": "as.d101006",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "departureZones": [
        "intl"
      ]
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
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "cmbk3.0",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "dc": {
          "source": "diners.BKK3"
        },
        "dp": {
          "source": "as.d101007",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "departureZones": [
        "intl"
      ]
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
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "cmbk6.0",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "dc": {
          "source": "diners.BKK6"
        }
      },
      "features": "餐飲、Wi-Fi",
      "departureZones": [
        "intl"
      ]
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
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "cmbkk.0",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "dc": {
          "source": "diners.BKK2"
        },
        "dp": {
          "source": "as.d101011",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "The Coral Finest Business Class Lounge · Cosmo",
      "place": "國際線 C 指廊 3 樓，近 C2 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBKK23",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "as.mBKK23",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "dp": {
          "source": "as.d476326",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "06:00–翌日 02:00"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "The Coral Finest Business Class Lounge · Cocoon",
      "place": "國際線 C 指廊 3 樓，近 C1 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBKK25",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "as.mBKK25",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "The Coral Finest Business Class Lounge · D1",
      "place": "國際線 D 指廊 3 樓，D1 登機門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBKK20",
          "rule": "最多停留 2.5 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "as.mBKK20",
          "rule": "最多停留 2.5 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "dp": {
          "source": "as.d430445",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "Miracle First Class Lounge · D 區",
      "place": "國際線出境後 3 樓，D6 登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBKK10",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "as.mBKK10",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "Miracle Business Class Lounge · D 區",
      "place": "國際線出境後 3 樓，D5 登機門對面",
      "hours": "24 小時",
      "methods": {
        "dp": {
          "source": "as.d352525",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "Miracle Business Class Lounge · G 區",
      "place": "國際線 G 指廊 3 樓西側，2 號登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBKK5",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "as.mBKK5",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "The Coral Executive Lounge · 國內線",
      "place": "國內線 A 指廊 2 樓，近行李檢查處",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "as.pBKK19",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "as.mBKK19",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BKK",
      "terminal": "主航廈",
      "name": "Miracle Lounge · 國內線",
      "place": "國內線 D 指廊 2 樓左轉，前行約 60 公尺左側",
      "hours": "05:30–22:00",
      "methods": {
        "pp": {
          "source": "as.pBKK17",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "as.mBKK17",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BKK",
      "terminal": "SAT-1",
      "name": "Miracle First Class Lounge",
      "place": "國際線第一衛星航廈 4 樓，近 S113 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBKK24",
          "rule": "最多停留 2 小時。未滿 3 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "as.mBKK24",
          "rule": "最多停留 2 小時。未滿 3 歲免費。請穿著整齊休閒服裝。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "Satellite 1",
        "衛星航廈"
      ]
    },
    {
      "code": "BKK",
      "terminal": "SAT-1",
      "name": "Miracle Business Class Lounge",
      "place": "國際線第一衛星航廈 4 樓，近 S113 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBKK26",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "as.mBKK26",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "Satellite 1",
        "衛星航廈"
      ]
    },
    {
      "code": "DMK",
      "terminal": "T1",
      "name": "Miracle Lounge",
      "place": "國際線出境後 3 樓左轉，King Power 免稅店對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.DMK0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.DMK0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.DMK3"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DMK",
      "terminal": "T1",
      "name": "The Coral Executive Lounge",
      "place": "國際線出境查驗後 3 樓，退稅櫃檯旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDMK1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDMK1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DMK",
      "terminal": "T2",
      "name": "Miracle Lounge",
      "place": "國內線安檢後 3 樓右轉，往 51 號登機門方向右側",
      "hours": "05:30–20:00",
      "methods": {
        "pp": {
          "source": "as.pDMK4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDMK4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "DMK",
      "terminal": "T2",
      "name": "The Coral Executive Lounge",
      "place": "國內線安檢後 3 樓右轉，往 51 號登機門方向右側",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "as.pDMK",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDMK",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "DMK",
      "terminal": "T2",
      "name": "The Coral Forest Lounge",
      "place": "國內線出發 2 樓，近 72–78 號登機門",
      "hours": "05:00–20:00",
      "methods": {
        "pp": {
          "source": "as.pDMK7",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "as.mDMK7",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "DMK",
      "terminal": "T2",
      "name": "Nok Air Lounge",
      "place": "國內線安檢後右轉，41–46 與 50–56 號登機區之間",
      "hours": "04:00–21:00",
      "methods": {
        "pp": {
          "source": "as.pDMK8",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDMK8",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "CNX",
      "terminal": "國際線",
      "name": "The Coral Executive Lounge",
      "place": "國際線出境後 2 樓，退稅處旁",
      "hours": "07:00–23:00",
      "methods": {
        "pp": {
          "source": "pp.CNX1",
          "rule": "最多停留 3 小時。免費酒精飲品限啤酒。"
        },
        "mc": {
          "source": "mc.CNX1",
          "rule": "最多停留 3 小時。免費酒精飲品限啤酒。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.CNX"
        },
        "vca": {
          "source": "ca.CNX"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CNX",
      "terminal": "國內線",
      "name": "The Coral Executive Lounge",
      "place": "國內線出發安檢後 2 樓，近 8 號登機門",
      "hours": "06:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.CNXdom",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "mc.CNXdom",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "vca": {
          "source": "ca.CNX"
        }
      },
      "features": "飲料、休息座位",
      "note": "視現場安排提供 15 分鐘免費肩頸按摩。國際線旅客請改查國際航廈。",
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "HKT",
      "terminal": "國際線",
      "name": "The Coral Executive Lounge",
      "place": "國際線安檢後 4 樓，近 15 號登機門",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.HKT0",
          "rule": "最多停留 3 小時。兒童須由成人陪同。未滿 2 歲免費。",
          "window": "09:00–00:00"
        },
        "mc": {
          "source": "mc.HKT0",
          "rule": "最多停留 3 小時。兒童須由成人陪同。未滿 2 歲免費。",
          "window": "09:00–00:00"
        },
        "dp": {
          "source": "dp.HKT0",
          "rule": "最多停留 3 小時。免費酒精飲品限啤酒。未滿 2 歲免費。",
          "window": "06:00–23:59"
        },
        "dc": {
          "source": "diners.HKT2",
          "rule": "入場時段請查 Diners Club Travel Tools。"
        },
        "vca": {
          "source": "ca.HKT",
          "rule": "入場時段以 Visa Airport Companion 顯示為準。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HKT",
      "terminal": "國際線",
      "name": "The Coral Finest Business Class Lounge (Vista)",
      "place": "國際線出境後 3 樓，近 11 號登機門",
      "hours": "06:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.HKT3",
          "rule": "最多停留 3 小時。兒童須由成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.HKT3",
          "rule": "最多停留 3 小時。兒童須由成人陪同。未滿 2 歲免費。"
        },
        "vca": {
          "source": "ca.HKT"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HKT",
      "terminal": "國內線",
      "name": "The Coral Executive Lounge",
      "place": "國內線出發區 3 樓，近 8 號登機門",
      "hours": "06:00–22:00",
      "methods": {
        "pp": {
          "source": "as.pHKT",
          "rule": "最多停留 3 小時。未滿 2 歲免費。兒童須由成人陪同。"
        },
        "mc": {
          "source": "as.mHKT",
          "rule": "最多停留 3 小時。未滿 2 歲免費。兒童須由成人陪同。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "HKT",
      "terminal": "國內線",
      "name": "Coral Beach · Coral Executive Lounge",
      "place": "國內線出發區 6 號登機門旁",
      "hours": "07:00–21:00",
      "methods": {
        "pp": {
          "source": "as.pHKT5",
          "rule": "最多停留 3 小時。未滿 2 歲免費。兒童須由成人陪同。"
        },
        "mc": {
          "source": "as.mHKT5",
          "rule": "最多停留 3 小時。未滿 2 歲免費。兒童須由成人陪同。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "HKT",
      "terminal": "國內線",
      "name": "Bangkok Airways Blue Ribbon Lounge",
      "place": "國內線出發區 2 樓，近 4 號登機門",
      "hours": "07:30–19:30",
      "methods": {
        "pp": {
          "source": "as.pHKT6",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限曼谷航空實際執飛的航班。"
        },
        "mc": {
          "source": "as.mHKT6",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限曼谷航空實際執飛的航班。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "限搭乘曼谷航空（PG）實際執飛航班。"
    },
    {
      "code": "USM",
      "terminal": "國際線",
      "name": "Blue Ribbon Club Lounge",
      "place": "出境審查後，6 號登機門左側",
      "hours": "06:30–20:00",
      "methods": {
        "pp": {
          "source": "pp.USM0",
          "rule": "最多停留 3 小時。請穿著整齊休閒服裝。客滿時可能限制入場。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.USM0",
          "rule": "最多停留 3 小時。請穿著整齊休閒服裝。客滿時可能限制入場。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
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
          "rule": "最多停留 3 小時，最多攜伴 4 人。未滿 6 歲免費。"
        },
        "mc": {
          "source": "cmkl.0",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        },
        "dc": {
          "source": "diners.KUL11"
        },
        "vca": {
          "source": "ca.KUL"
        }
      },
      "features": "餐飲",
      "warning": "早班機旅客請以飯店 08:00 開門時間安排行程。",
      "sources": [
        "klp.0"
      ],
      "note": "Priority Pass 和 Mastercard 提供當日指定小食，免費酒精飲品限啤酒。",
      "departureZones": [
        "public",
        "dep",
        "dom",
        "intl"
      ]
    },
    {
      "code": "KUL",
      "terminal": "T1",
      "name": "Plaza Premium Lounge · Contact Pier",
      "place": "國際線出境後，主航廈 G2 登機門附近",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKUL27",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mKUL27",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d470472",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ]
    },
    {
      "code": "KUL",
      "terminal": "T1",
      "name": "Travel Club Lounge · 衛星航廈",
      "place": "國際線衛星航廈夾層，近 C11–C17 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKUL28",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "as.mKUL28",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        },
        "dp": {
          "source": "as.d496820",
          "rule": "最多停留 2 小時。未滿 6 歲免費。6–12 歲每人 129 馬幣。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "KUL",
      "terminal": "T1",
      "name": "Sky Suite Airport Lounge",
      "place": "國際線出境後搭電車至 A 衛星航廈，夾層 C5 登機門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKUL7",
          "rule": "最多停留 3 小時。未滿 6 歲免費。請穿著整齊休閒服裝。最多攜伴 4 人。"
        },
        "mc": {
          "source": "as.mKUL7",
          "rule": "最多停留 3 小時。未滿 6 歲免費。請穿著整齊休閒服裝。"
        },
        "dp": {
          "source": "as.d353499",
          "rule": "最多停留 3 小時。未滿 3 歲免費。每人最多 3 杯或罐免費啤酒或葡萄酒。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "KUL",
      "terminal": "T2",
      "name": "Sky Suite Airport Lounge",
      "place": "安檢前，出發大廳 3 樓 S 排報到櫃檯旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKUL8",
          "rule": "最多停留 3 小時。未滿 6 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "as.mKUL8",
          "rule": "最多停留 3 小時。未滿 6 歲免費。請穿著整齊休閒服裝。"
        },
        "dp": {
          "source": "as.d444779",
          "rule": "最多停留 2 小時。未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "public",
        "dep",
        "dom",
        "intl"
      ]
    },
    {
      "code": "KUL",
      "terminal": "T2",
      "name": "Plaza Premium Lounge · 公共區",
      "place": "安檢前，從抵達大廳 Hometown Hainan Coffee 旁搭電動步道至 2M 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKUL5",
          "rule": "最多停留 2 小時。未滿 2 歲免費。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        },
        "mc": {
          "source": "as.mKUL5",
          "rule": "最多停留 2 小時。未滿 2 歲免費。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        }
      },
      "departureZones": [
        "public",
        "dom",
        "intl",
        "dep"
      ],
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ]
    },
    {
      "code": "KUL",
      "terminal": "T2",
      "name": "Travel Club Lounge · L8",
      "place": "國際線出境後，L8 登機門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKUL20",
          "rule": "最多停留 3 小時。未滿 6 歲免費。免費酒類限啤酒。"
        },
        "mc": {
          "source": "as.mKUL20",
          "rule": "最多停留 3 小時。未滿 6 歲免費。免費酒類限啤酒。"
        },
        "dp": {
          "source": "as.d496761",
          "rule": "最多停留 2 小時。未滿 6 歲免費。6–12 歲每人 123 馬幣。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "KUL",
      "terminal": "T2",
      "name": "Travel Club Lounge · 衛星航廈",
      "place": "國際線衛星航廈第 6 區，Sama-Sama 飯店旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKUL21",
          "rule": "最多停留 3 小時。未滿 3 歲免費。免費酒類限啤酒。"
        },
        "mc": {
          "source": "as.mKUL21",
          "rule": "最多停留 3 小時。未滿 3 歲免費。免費酒類限啤酒。"
        },
        "dp": {
          "source": "as.d496821",
          "rule": "最多停留 2 小時。未滿 6 歲免費。往 P 登機區 3 樓。6–12 歲每人 123 馬幣。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "P 登機區",
        "Gate P"
      ]
    },
    {
      "code": "PEN",
      "terminal": "國際線",
      "name": "Plaza Premium Lounge",
      "place": "國際線出境後夾層，近 A3 登機門",
      "hours": "06:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.PEN1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.PEN1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "amex": {
          "source": "ax.ppPEN",
          "rule": "限國際線出發。未滿 2 歲兒童由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "ax.ppPEN",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限國際線出發，請與國內線環亞區分。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PEN",
      "terminal": "國內線",
      "name": "Plaza Premium Lounge",
      "place": "國內線安檢後 2 樓，安檢口對面 S14、S14A",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.PEN6",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "07:00–翌日 02:00"
        },
        "mc": {
          "source": "mc.PEN6",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:00–23:00"
        },
        "dc": {
          "source": "diners.PEN",
          "rule": "入場時段請查 Diners Club Travel Tools。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BKI",
      "terminal": "T1",
      "name": "Travel Club Lounge · 國際線",
      "place": "國際線出境及轉機區，近 B6 登機門",
      "hours": "05:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.BKI1",
          "rule": "未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.BKI1",
          "rule": "最多停留 4 小時。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BKI",
      "terminal": "T1",
      "name": "Travel Club Lounge · 國內線",
      "place": "國內線安檢後，近 A10 登機門",
      "hours": "04:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.BKI3",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "mc.BKI3",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        },
        "dc": {
          "source": "diners.BKI2"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "dom"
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
          "rule": "最多停留 3 小時。每位成人可免費攜帶 2 名未滿 5 歲兒童。"
        },
        "mc": {
          "source": "cmsg.0",
          "rule": "最多停留 3 小時。每位成人可免費攜帶 2 名未滿 5 歲兒童。"
        },
        "vca": {
          "source": "ca.SGN"
        }
      },
      "features": "餐飲、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SGN",
      "terminal": "國際航廈",
      "name": "Jasmine Halal Lounge",
      "place": "國際線出境安檢後左轉，近 17 號登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.SGN0",
          "rule": "最多停留 3 小時。每位成人可免費攜帶 2 名未滿 5 歲兒童。"
        },
        "mc": {
          "source": "mc.SGN0",
          "rule": "最多停留 3 小時。每位成人可免費攜帶 2 名未滿 5 歲兒童。"
        },
        "vca": {
          "source": "ca.SGN"
        }
      },
      "features": "祈禱室、按摩椅、電腦",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SGN",
      "terminal": "T1",
      "name": "Le Saigonnais Business Lounge",
      "place": "國內線出發安檢後，11 號登機門對面",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "as.pSGN2",
          "rule": "最多停留 3 小時。每位成人可免費帶 2 名未滿 5 歲兒童。",
          "window": "06:00–23:50，週二、四至 23:55"
        },
        "mc": {
          "source": "as.mSGN2",
          "rule": "最多停留 3 小時。每位成人可免費帶 2 名未滿 5 歲兒童。",
          "window": "06:00 至末班機"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "SGN",
      "terminal": "T3",
      "name": "The SENS Business Lounge",
      "place": "國內線安檢後 4 樓，近 1–10 號登機門",
      "hours": "04:30–23:30",
      "methods": {
        "pp": {
          "source": "as.pSGN8",
          "rule": "最多停留 3 小時。每位成人可免費帶 2 名未滿 5 歲兒童。"
        },
        "mc": {
          "source": "as.mSGN8",
          "rule": "最多停留 3 小時。每位成人可免費帶 2 名未滿 5 歲兒童。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "SGN",
      "terminal": "T3",
      "name": "Vietnam Airlines Lotus Premier Lounge",
      "place": "國內線出發及轉機區，搭電梯或電扶梯至 4 樓後右轉",
      "hours": "03:00 至末班機",
      "methods": {
        "pp": {
          "source": "as.pSGN10",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mSGN10",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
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
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        },
        "mc": {
          "source": "cmhanoi.0",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        },
        "dc": {
          "source": "diners.HAN3"
        },
        "vca": {
          "source": "ca.HAN"
        }
      },
      "features": "餐飲、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HAN",
      "terminal": "T2",
      "name": "Lac Viet Premium Lounge",
      "place": "國際線出境後西側 4 樓，近 36、37 號登機門",
      "hours": "24 小時",
      "features": "淋浴、休息區",
      "aliases": [
        "Lạc Việt"
      ],
      "sources": [
        "han.lac"
      ],
      "methods": {
        "vca": {
          "source": "ca.han.lac",
          "window": "06:00 至末班機",
          "rule": "最多停留 3 小時，未滿 2 歲免費。"
        }
      },
      "note": "此館全天營業，持加拿大 Visa 卡須依指定時段入場。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HAN",
      "terminal": "T1",
      "name": "SH Premium Lounge Ha Noi",
      "place": "國內線安檢後上 3 樓，依指標前往",
      "hours": "04:30–23:00，可能依航班調整",
      "methods": {
        "pp": {
          "source": "as.pHAN4",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        },
        "mc": {
          "source": "as.mHAN4",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "HAN",
      "terminal": "T1",
      "name": "ASG Sky Lounge",
      "place": "國內線安檢後 2 樓，近 13 號登機門",
      "hours": "05:00 至末班機",
      "methods": {
        "pp": {
          "source": "as.pHAN5",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        },
        "mc": {
          "source": "as.mHAN5",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "HAN",
      "terminal": "T2",
      "name": "SH Premium Lounge Ha Noi 3",
      "place": "國際線出境及轉機區，西翼 4 樓，近 37 號登機門",
      "hours": "06:00–翌日 02:00",
      "methods": {
        "pp": {
          "source": "as.pHAN6",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        },
        "mc": {
          "source": "as.mHAN6",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DAD",
      "terminal": "T1",
      "name": "SH Premium Lounge Da Nang",
      "place": "國內線安檢後 3 樓，近 6 號登機門",
      "hours": "04:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.DAD3",
          "rule": "最多停留 2 小時。每位持卡人可免費攜帶 1 名未滿 2 歲兒童。"
        },
        "mc": {
          "source": "mc.DAD3",
          "rule": "最多停留 2 小時。每位持卡人可免費攜帶 1 名未滿 2 歲兒童。"
        },
        "dc": {
          "source": "diners.DAD3"
        },
        "vca": {
          "source": "ca.DAD"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "DAD",
      "terminal": "T2",
      "name": "CIP Orchid Lounge",
      "place": "國際線出境後夾層，近 6、7 號登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.DAD4",
          "rule": "最多停留 3 小時。"
        },
        "mc": {
          "source": "mc.DAD4",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.DAD"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "aliases": [
        "Orchid Lounge"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DAD",
      "terminal": "T2",
      "name": "Vanda Lounge",
      "place": "國際線出境後夾層，近 4、5 號登機門",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.DAD1",
          "window": "09:00–翌日 01:00",
          "rule": "最多停留 3 小時。"
        },
        "mc": {
          "source": "mc.DAD1",
          "window": "09:00–翌日 01:00",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.DAD",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "06:00–23:59"
        },
        "vca": {
          "source": "ca.DAD",
          "rule": "入場時段以 Visa Airport Companion 顯示為準。"
        }
      },
      "features": "飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CXR",
      "terminal": "T2",
      "name": "SH Premium Lounge Cam Ranh",
      "place": "國際線出境及轉機區 2 樓，近 4、5 號登機門",
      "hours": "08:00–翌日 03:00",
      "methods": {
        "pp": {
          "source": "pp.CXR0",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        },
        "mc": {
          "source": "mc.CXR0",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CXR",
      "terminal": "T2",
      "name": "Sun Coast Lounge",
      "place": "國際線出境後 2 樓，往 1–3 號登機門的電梯對面",
      "hours": "08:00–翌日 02:30",
      "methods": {
        "pp": {
          "source": "pp.CXR2",
          "rule": "最多停留 3 小時。每位成人可免費攜帶 2 名未滿 5 歲兒童。",
          "window": "週一至六 08:00–翌日 02:30"
        },
        "mc": {
          "source": "mc.CXR2",
          "rule": "最多停留 3 小時。每位成人可免費攜帶 2 名未滿 5 歲兒童。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "週日不接受 Priority Pass，Mastercard 每日適用。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PQC",
      "terminal": "國際線",
      "name": "The SENS Leisure Lounge",
      "place": "國際線出境後 2 樓，近 7 號登機門",
      "hours": "05:30–23:30",
      "methods": {
        "pp": {
          "source": "pp.PQC1",
          "rule": "最多停留 3 小時。每位持卡人可免費攜帶 2 名未滿 5 歲兒童。"
        },
        "mc": {
          "source": "mc.PQC1",
          "rule": "最多停留 3 小時。每位持卡人可免費攜帶 2 名未滿 5 歲兒童。"
        }
      },
      "features": "按摩椅",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PQC",
      "terminal": "國內線",
      "name": "SH Premium Lounge Phu Quoc 1",
      "place": "國內線安檢後 2 樓，12 號登機門旁",
      "hours": "06:00–20:00",
      "methods": {
        "pp": {
          "source": "pp.PQC7",
          "rule": "最多停留 3 小時。每位成人可免費攜帶 2 名未滿 5 歲兒童。"
        },
        "mc": {
          "source": "mc.PQC7",
          "rule": "最多停留 3 小時。每位成人可免費攜帶 2 名未滿 5 歲兒童。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "MNL",
      "terminal": "T1",
      "name": "PAGSS Premium Lounge",
      "place": "國際線出境後東側指廊，2 號登機門旁",
      "hours": "全天開放，週一、四 01:30–02:30 暫停",
      "methods": {
        "pp": {
          "source": "pp.MNL0",
          "rule": "最多停留 3 小時。最多攜伴 2 人，未滿 8 歲免費。"
        },
        "dp": {
          "source": "dp.MNL0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.MNL1"
        },
        "vca": {
          "source": "ca.MNL"
        }
      },
      "features": "",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MNL",
      "terminal": "T3",
      "name": "PAGSS Lounge",
      "place": "國際線出境後 4 樓，近 114 號登機門",
      "hours": "00:00–15:00（方案入場時段）",
      "methods": {
        "pp": {
          "source": "pp.MNL11",
          "rule": "最多停留 3 小時。"
        },
        "mc": {
          "source": "mc.MNL11",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CEB",
      "terminal": "T1",
      "name": "Plaza Premium Lounge",
      "place": "國內線出發區，整修期間請至 9 號登機門附近，Bench 服飾店後方",
      "placeAfterAlert": "國內線出境區，整修後開放位置請依機場指標前往",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.CEB1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.CEB1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.CEB1"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "原館預計整修至 2027 年 2 月，實際復業時間請以環亞公告為準。",
      "alertUntil": "2027-02-28",
      "sources": [
        "plazaCEB1"
      ],
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "CEB",
      "terminal": "T2",
      "name": "Plaza Premium Lounge",
      "place": "國際線出境區，整修期間請至 14、15 號登機門附近，Asian Kitchen 旁",
      "placeAfterAlert": "國際線出境區，整修後開放位置請依機場指標前往",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.CEB0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.CEB0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "原館預計整修至 2027 年 2 月，實際復業時間請以環亞公告為準。",
      "alertUntil": "2027-02-28",
      "sources": [
        "plazaCEB2"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CRK",
      "terminal": "T2",
      "name": "Plaza Premium Lounge",
      "place": "國際線出境後 3 樓，L3-174",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.CRK0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "04:30–23:00"
        },
        "mc": {
          "source": "mc.CRK0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "週二、五、六 07:00–12:00，其餘日 09:00–12:00；每日另有 15:00–翌日 02:00"
        },
        "dc": {
          "source": "diners.CRK2",
          "rule": "入場時段請查 Diners Club Travel Tools。"
        },
        "amex": {
          "source": "ax.ppCRK",
          "rule": "限國際線出發。未滿 2 歲兒童由成人陪同可免費入場。",
          "window": "週二、五、六 07:00–12:00，其他日 09:00–12:00。每日另有 15:00–翌日 02:00"
        },
        "amexeva": {
          "source": "ax.ppCRK",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限國際線出發，櫃位 L3-174。館方營業時間為 07:00–12:00、15:00–翌日 02:00，黑卡入場時段依館方規定。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "入場時段依所持卡別或會籍而異。",
      "amexNetwork": "plaza",
      "sources": [
        "ax.hrCRK",
        "ax.opCRK"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CGK",
      "terminal": "T2F",
      "name": "Saphire Lounge",
      "place": "國際線由 2 樓 5 號入口進入，安檢後正對面",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.CGK0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:00–20:00"
        },
        "mc": {
          "source": "mc.CGK0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:00–20:00"
        },
        "dp": {
          "source": "dp.CGK0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "04:00–22:00"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CGK",
      "terminal": "T3",
      "name": "Saphire Plaza Premium Lounge",
      "place": "國際線出境後 2 樓，近 6 號登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.CGK1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.CGK1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.CGK16"
        },
        "amex": {
          "source": "ax.ppCGK",
          "rule": "限第三航廈國際線出發。未滿 2 歲兒童由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "ax.ppCGK",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T3 國際線出發，其他航廈須先確認能否進入管制區。"
        }
      },
      "features": "兒童遊戲區、祈禱室、付費淋浴",
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DPS",
      "terminal": "國際線",
      "name": "Concordia Lounge",
      "place": "國際線出境後搭電梯或走樓梯到 3 樓",
      "hours": "06:00–翌日 02:00",
      "methods": {
        "pp": {
          "source": "pp.DPS2",
          "rule": "未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.DPS2",
          "rule": "未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.DPS9"
        },
        "vca": {
          "source": "ca.DPS"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "峇里島安寧日休館。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DPS",
      "terminal": "國內線",
      "name": "Prayana Lounge",
      "place": "國內線安檢後 2 樓，2 號登機門對面",
      "hours": "05:00–22:00，峇里島安寧日休館",
      "methods": {
        "pp": {
          "source": "as.pDPS7",
          "rule": "未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDPS7",
          "rule": "未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "aliases": [
        "Concordia Lounge"
      ]
    },
    {
      "code": "DPS",
      "terminal": "國內線",
      "name": "Blue Sky Premier Lounge",
      "place": "國內線出發區 2 樓，近 6 號登機門",
      "hours": "05:30–21:30",
      "methods": {
        "pp": {
          "source": "as.pDPS11",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "as.mDPS11",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "KTI",
      "terminal": "國際線",
      "name": "Plaza Premium Lounge",
      "place": "國際線管制區 3 樓 H1，轉機旅客請勿先入境",
      "hours": "06:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.KTI0",
          "rule": "最多停留 2 小時。不接受兒童入場。"
        },
        "mc": {
          "source": "mc.KTI0",
          "rule": "最多停留 2 小時。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "amex": {
          "source": "ax.ppKTI",
          "rule": "限國際線管制區內旅客，最多停留 2 小時。已辦理入境的抵達與轉機旅客無法進入。請穿著整齊休閒服裝。未滿 2 歲兒童由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "ax.ppKTI",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限國際線管制區。轉機請勿先入境。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "兒童入場年齡與費用依所持卡別或會籍而異。",
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SAI",
      "terminal": "國際線",
      "name": "Angkor Lounge",
      "place": "國際線出境後 3 樓，1 號指廊西側，近 1–3 號登機門",
      "hours": "06:00–21:00",
      "methods": {
        "pp": {
          "source": "pp.SAI0",
          "rule": "最多停留 4 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "mc.SAI0",
          "rule": "最多停留 4 小時。未滿 3 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DEL",
      "terminal": "T3",
      "name": "Encalm Lounge",
      "place": "國際線安檢後美食街樓層，Encalm Spa 旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.DEL0",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "mc.DEL0",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DEL",
      "terminal": "T3",
      "name": "Encalm Lounge · 抵達區",
      "place": "抵達區出口前，近美食街。此館位於抵達區，與 T3 出發層分開。",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.DEL4",
          "rule": "最多停留 2 小時。本人及同行者均須出示已確認的當日登機證。未滿 6 歲免費。"
        },
        "mc": {
          "source": "mc.DEL4",
          "rule": "最多停留 2 小時。本人及同行者均須出示已確認的當日登機證。未滿 6 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "arrival"
      ]
    },
    {
      "code": "DEL",
      "terminal": "T1D",
      "name": "The Centurion Lounge",
      "place": "國內線安檢後 4 樓，近 2 號登機門",
      "hours": "24 小時",
      "amexNetwork": "local",
      "methods": {
        "amex": {
          "source": "ax.del"
        },
        "amexeva": {
          "source": "ax.del",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.del",
          "terms": "ax.directory"
        }
      },
      "note": "國內線出發區，請先確認登機證可進入該區。",
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "DEL",
      "terminal": "T1D",
      "name": "Encalm Lounge",
      "place": "國內線出發安檢後，從 4 樓或 5 樓進入",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDEL12",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "as.mDEL12",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "DEL",
      "terminal": "T2",
      "name": "Encalm Lounge",
      "place": "國內線出發安檢後，美食街樓層",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDEL18",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "as.mDEL18",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "DEL",
      "terminal": "T3",
      "name": "Encalm Lounge · 國內線",
      "place": "國內線出發安檢後，美食街樓層",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDEL19",
          "rule": "未滿 6 歲免費。停留上限請在入場前向櫃檯確認。"
        },
        "mc": {
          "source": "as.mDEL19",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BOM",
      "terminal": "T2",
      "name": "Adani Silver International Lounge",
      "place": "國際線安檢後 4 樓，免稅店旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.BOM1",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "mc.BOM1",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BOM",
      "terminal": "T2",
      "name": "Aviserv Lounge · West",
      "place": "安檢前，2 樓抵達大廳 A 門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBOM27",
          "rule": "最多停留 2 小時。未滿 5 歲免費。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        },
        "mc": {
          "source": "as.mBOM27",
          "rule": "最多停留 2 小時。未滿 5 歲免費。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        }
      },
      "departureZones": [
        "public",
        "dep"
      ]
    },
    {
      "code": "KTM",
      "terminal": "國際線",
      "name": "Executive Lounge",
      "place": "出境審查後、安檢前，從右側樓梯或電扶梯上 2 樓",
      "hours": "06:00–23:00",
      "methods": {
        "pp": {
          "source": "pp.KTM0",
          "rule": "每人最多攜伴 2 人，可能另收費。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.KTM0",
          "rule": "每人最多攜伴 2 人，可能另收費。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "KTM",
      "terminal": "國際線",
      "name": "Horizon Lounge by Soaltee",
      "place": "出境證照查驗後、安檢前",
      "hours": "06:00–翌日 01:00",
      "methods": {
        "pp": {
          "source": "as.pKTM2",
          "rule": "最多停留 2 小時。未滿 5 歲免費。"
        },
        "mc": {
          "source": "as.mKTM2",
          "rule": "最多停留 2 小時。未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CMB",
      "terminal": "主航廈",
      "name": "Palm Strip Lounge",
      "place": "國際線出境安檢後，搭免稅店旁電扶梯到 1 樓，再左轉約 20 公尺",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.CMB0",
          "rule": "最多停留 3 小時。未滿 3 歲免費。每位成人最多 4 杯免費酒精飲品。"
        },
        "mc": {
          "source": "mc.CMB0",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CMB",
      "terminal": "主航廈",
      "name": "Lotus First Class Lounge",
      "place": "出境安檢後 1 樓，近 6、7 號登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pCOL",
          "rule": "最多停留 6 小時。未滿 2 歲免費。每位持卡人最多攜伴 6 人，可能按人收費。客滿時可能限制入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MLE",
      "terminal": "國內線",
      "name": "Moonimaa Lounge",
      "place": "國內線航廈正門外右側，報到及安檢前",
      "hours": "06:00–23:00",
      "methods": {
        "pp": {
          "source": "pp.MLE6",
          "rule": "最多停留 2 小時。有服裝規定。未滿 3 歲免費。"
        },
        "mc": {
          "source": "mc.MLE6",
          "rule": "最多停留 2 小時。有服裝規定。未滿 3 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "國際線旅客須在報到前使用，並預留返回國際航廈的時間。",
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "MLE",
      "terminal": "水上飛機航廈",
      "name": "Huvandhumaa Lounge",
      "place": "Maldivian 水上飛機航廈安檢後地面層",
      "hours": "06:00–17:30",
      "methods": {
        "pp": {
          "source": "pp.MLE1",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "mc.MLE1",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BLR",
      "terminal": "T1",
      "name": "080 Domestic Lounge · 2 樓",
      "place": "國內線出發及轉機區 2 樓，Swarovski 上方、Fossil 對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBLR8",
          "rule": "未滿 5 歲免費。限預定起飛前 3 小時內入場。"
        },
        "mc": {
          "source": "as.mBLR8",
          "rule": "未滿 5 歲免費。限預定起飛前 3 小時內入場。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BLR",
      "terminal": "T1",
      "name": "080 Domestic Lounge · 1 樓",
      "place": "國內線安檢後 1 樓，34 號登機門對面、星巴克旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBLR11",
          "rule": "未滿 5 歲免費。限預定起飛前 3 小時內入場。"
        },
        "mc": {
          "source": "as.mBLR11",
          "rule": "未滿 5 歲免費。限預定起飛前 3 小時內入場。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BLR",
      "terminal": "T1",
      "name": "T1 Lounge · Kerbside",
      "place": "安檢前，航廈外抵達大廳 13 號出口附近",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBLR17",
          "rule": "最多停留 2 小時。未滿 5 歲免費。限預定起飛前 2 小時內入場。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        },
        "mc": {
          "source": "as.mBLR17",
          "rule": "最多停留 2 小時。未滿 5 歲免費。限預定起飛前 2 小時內入場。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        }
      },
      "departureZones": [
        "public",
        "dep"
      ]
    },
    {
      "code": "BLR",
      "terminal": "T2",
      "name": "080 Domestic Lounge",
      "place": "國內線安檢後 4 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBLR9",
          "rule": "未滿 5 歲免費。限預定起飛前 2 小時內入場。"
        },
        "mc": {
          "source": "as.mBLR9",
          "rule": "未滿 5 歲免費。限預定起飛前 2 小時內入場。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BLR",
      "terminal": "T2",
      "name": "080 International Lounge",
      "place": "國際線出境安檢後 3 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBLR10",
          "rule": "未滿 5 歲免費。限預定起飛前 3 小時內入場。"
        },
        "mc": {
          "source": "as.mBLR10",
          "rule": "未滿 5 歲免費。限預定起飛前 3 小時內入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BLR",
      "terminal": "T2",
      "name": "080 Arrival Lounge",
      "place": "抵達大廳地面層（Level 0），依貴賓室指標前往",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pBLR12",
          "rule": "最多停留 2 小時。未滿 5 歲免費。限預定起飛前 2 小時內入場。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        },
        "mc": {
          "source": "as.mBLR12",
          "rule": "最多停留 2 小時。未滿 5 歲免費。限預定起飛前 2 小時內入場。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        }
      },
      "departureZones": [
        "public",
        "dep"
      ],
      "warning": "位於抵達大廳，使用 Priority Pass 或 Mastercard 時仍須出示當日後續航班登機證。"
    },
    {
      "code": "MAA",
      "terminal": "T1",
      "name": "Travel Club",
      "place": "國內線出發管制區，從 5 號登機門對面搭電梯至 3 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pMAA6",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        },
        "mc": {
          "source": "as.mMAA6",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "MAA",
      "terminal": "T2",
      "name": "Travel Club",
      "place": "國際線出境查驗及安檢後 3 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pMAA11",
          "rule": "未滿 3 歲免費。請穿著整齊休閒服裝。停留上限請在入場前向櫃檯確認。"
        },
        "mc": {
          "source": "as.mMAA11",
          "rule": "最多停留 3 小時。未滿 3 歲免費。請穿著整齊休閒服裝。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MAA",
      "terminal": "T4",
      "name": "Travel Club",
      "place": "國內線安檢後，17 號登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pMAA12",
          "rule": "最多停留 2 小時。不接受兒童。"
        },
        "mc": {
          "source": "as.mMAA12",
          "rule": "最多停留 2 小時。未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "HYD",
      "terminal": "主航廈",
      "name": "Encalm Lounge · 國際線",
      "place": "國際線出境區 E 層，近 23 號登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pHYD4",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "as.mHYD4",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HYD",
      "terminal": "主航廈",
      "name": "Encalm Lounge · 國內線",
      "place": "國內線安檢後 E 層，國內線轉機櫃檯對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pHYD8",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "as.mHYD8",
          "rule": "最多停留 2 小時。未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "CCU",
      "terminal": "T1",
      "name": "Travel Club",
      "place": "國內線安檢後左轉，位於管制區夾層",
      "hours": "04:00–00:00",
      "methods": {
        "pp": {
          "source": "as.pCCU6",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        },
        "mc": {
          "source": "as.mCCU6",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "CCU",
      "terminal": "T2",
      "name": "Travel Club · 夾層",
      "place": "國際線出境安檢後，夾層右側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pCCU7",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        },
        "mc": {
          "source": "as.mCCU7",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CCU",
      "terminal": "T2",
      "name": "Travel Club · 10 號登機門",
      "place": "國際線出境安檢後，10 號登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pCCU9",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        },
        "mc": {
          "source": "as.mCCU9",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "COK",
      "terminal": "T1",
      "name": "Travel Club Lounge",
      "place": "國內線出發安檢後，搭電梯至 2 樓，肯德基旁",
      "hours": "週二 00:01–13:30、16:00–00:00，其餘日 24 小時",
      "methods": {
        "pp": {
          "source": "as.pCOK5",
          "rule": "最多停留 2 小時。未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "COK",
      "terminal": "T3",
      "name": "Earth Lounge",
      "place": "國際線出境安檢後搭右側電扶梯至 3 樓，美食街左側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pCOK2",
          "rule": "未滿 7 歲免費。請穿著整齊休閒服裝。每位成人免費酒類限 2 份 30 毫升烈酒或 1 瓶 650 毫升啤酒。"
        },
        "mc": {
          "source": "as.mCOK2",
          "rule": "未滿 7 歲免費。請穿著整齊休閒服裝。每位成人免費酒類限 2 份 30 毫升烈酒或 1 瓶 650 毫升啤酒。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DAC",
      "terminal": "T1／T2",
      "name": "InterContinental Dhaka Balaka Executive Lounge",
      "place": "國際線出境安檢後走樓梯至 2 樓，T1、T2 均可抵達",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDAC",
          "rule": "未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDAC",
          "rule": "未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "terminals": [
        "T1",
        "T2"
      ]
    },
    {
      "code": "DAC",
      "terminal": "T1",
      "name": "Skylounge",
      "place": "國際線出境區 2 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDAC1",
          "rule": "最多停留 6 小時。每位持卡人可免費帶 2 名未滿 5 歲兒童。"
        },
        "mc": {
          "source": "as.mDAC1",
          "rule": "最多停留 6 小時。每位持卡人可免費帶 2 名未滿 5 歲兒童。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DAC",
      "terminal": "T1",
      "name": "MTB Air Lounge",
      "place": "國際線出境後搭電梯或走樓梯至 2 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDAC2",
          "rule": "最多停留 6 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDAC2",
          "rule": "最多停留 6 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DAC",
      "terminal": "國內線",
      "name": "MTB Air Lounge",
      "place": "國內線安檢後搭電梯或走樓梯至 1 樓",
      "hours": "06:30–20:30",
      "methods": {
        "pp": {
          "source": "as.pDAC4",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDAC4",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "KHI",
      "terminal": "國際線",
      "name": "Majestic Lounge",
      "place": "出境查驗後 1 樓，近 Zainab 免稅店",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKHI4",
          "rule": "最多停留 3 小時。未滿 13 歲免費。"
        },
        "mc": {
          "source": "as.mKHI4",
          "rule": "最多停留 3 小時。未滿 13 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "KHI",
      "terminal": "國內線",
      "name": "Prestige Lounge",
      "place": "國內線衛星廳，通過最後一道安檢後上 1 樓，近 12 號登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKHI15",
          "rule": "最多停留 3 小時。未滿 12 歲免費。"
        },
        "mc": {
          "source": "as.mKHI15",
          "rule": "最多停留 3 小時。未滿 12 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "ISB",
      "terminal": "主航廈",
      "name": "Airline Lounge",
      "place": "國際線出境及安檢後，出發大廳樓梯上方",
      "hours": "24 小時，可能配合航班調整",
      "methods": {
        "pp": {
          "source": "as.pISB",
          "rule": "未滿 2 歲免費。限預定起飛前 3 小時內入場。"
        },
        "mc": {
          "source": "as.mISB",
          "rule": "未滿 2 歲免費。限預定起飛前 3 小時內入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ISB",
      "terminal": "主航廈",
      "name": "CIP Lounge",
      "place": "國內線安檢後，C3、C4 登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pISB2",
          "rule": "最多停留 2 小時。可接待未滿 2 歲幼兒，費用請先向館方確認。"
        },
        "mc": {
          "source": "as.mISB2",
          "rule": "最多停留 2 小時。可接待未滿 2 歲幼兒，費用請先向館方確認。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "DXB",
      "terminal": "T1",
      "name": "SkyTeam Lounge",
      "place": "國際線 D 指廊貴賓室樓層，美食街旁、DIH Lounge 對面",
      "hours": "02:00–20:00（方案入場時段）",
      "methods": {
        "pp": {
          "source": "pp.DXB11",
          "rule": "最多停留 4 小時。限國際線。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.DXB11",
          "rule": "最多停留 4 小時。限國際線。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DXB",
      "terminal": "T3",
      "name": "Marhaba Lounge · A 指廊",
      "place": "T3 出發層 A 指廊西側，依紅色 Marhaba 指標搭專用電梯",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.DXB0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限阿聯酋航班或澳航共掛航班。入口位於 A2 與 A3 登機門之間。"
        },
        "mc": {
          "source": "mc.DXB0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限阿聯酋航班或澳航共掛航班。入口位於 A2 與 A3 登機門之間。"
        },
        "dc": {
          "source": "diners.DXB4"
        },
        "vca": {
          "source": "ca.DXB"
        },
        "dp": {
          "source": "as.d101016",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限 T3 出發旅客，最多攜伴 9 人。請往 A5 登機門附近搭專用電梯至 5 樓。"
        }
      },
      "features": "付費淋浴，每次限 30 分鐘",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DXB",
      "terminal": "T1",
      "name": "Marhaba Lounge · D 指廊",
      "place": "D 指廊登機門上方，搭電梯或走樓梯至抵達層後左轉再右轉",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDXB8",
          "rule": "最多停留 3 小時。不接受兒童。"
        },
        "mc": {
          "source": "as.mDXB8",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d339998",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DXB",
      "terminal": "T1",
      "name": "Ahlan Business Class Lounge",
      "place": "D 指廊 2 樓，登機門上方美食街附近",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDXB",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDXB",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d339993",
          "rule": "最多停留 4 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DXB",
      "terminal": "T1",
      "name": "Ahlan Lounge · D13",
      "place": "D 指廊國際線出發區，近 D13 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDXB20",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDXB20",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DXB",
      "terminal": "T2",
      "name": "Marhaba Lounge",
      "place": "出境安檢後，F3、F4 登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDXB5",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDXB5",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d101017",
          "rule": "最多停留 2 小時。未滿 2 歲免費。最多攜伴 9 人。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DXB",
      "terminal": "T3",
      "name": "Plaza Premium Lounge · A 指廊",
      "place": "A 指廊西翼，從免稅區搭電梯到 4 樓，A2、A3 登機門之間",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDXB11",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDXB11",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d399003",
          "rule": "最多停留 2 小時。未滿 2 歲免費。免費酒類限啤酒及館選葡萄酒。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ]
    },
    {
      "code": "DXB",
      "terminal": "T3",
      "name": "Ahlan Lounge · A 指廊",
      "place": "A 指廊 A1 登機門附近，搭紀念品店旁的電梯至 6 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDXB16",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限國際線出發或轉機。"
        },
        "mc": {
          "source": "as.mDXB16",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限國際線出發或轉機。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DXB",
      "terminal": "T3",
      "name": "Marhaba Lounge · B 指廊",
      "place": "B 指廊北側，從出發層 3 樓搭專用電梯，近 B21 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDXB3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限阿聯酋航班或澳航共掛航班。"
        },
        "mc": {
          "source": "as.mDXB3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限阿聯酋航班或澳航共掛航班。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DXB",
      "terminal": "T3",
      "name": "Ahlan Lounge at B",
      "place": "B 指廊東側 B26 登機門旁，從 Cadiz Tapas Bar 內進入",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDXB6",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "as.mDXB6",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "note": "往 A 或 C 指廊登機，請預留約 15–20 分鐘。"
    },
    {
      "code": "DXB",
      "terminal": "T3",
      "name": "Ahlan Lounge @C13",
      "place": "C 指廊出境安檢後，近 C13 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDXB13",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDXB13",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d491995",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DXB",
      "terminal": "T1",
      "name": "Ahlan First Class Lounge",
      "place": "D 指廊出境安檢後，近美食街",
      "hours": "24 小時",
      "methods": {
        "dp": {
          "source": "as.d339995",
          "rule": "最多停留 4 小時。未滿 2 歲免費。18:00–翌日 02:00 可能因座位有限而限制入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "AUH",
      "terminal": "A 航廈",
      "name": "Pearl Lounge",
      "place": "安檢後 1 樓，近 D43 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.AUH0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.AUH0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.AUH12"
        },
        "dp": {
          "source": "as.d500080",
          "rule": "最多停留 2 小時。未滿 2 歲免費。會議室及私人房另計費。"
        }
      },
      "features": "祈禱室",
      "note": "齋戒月不供酒精飲品。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DOH",
      "terminal": "主航廈",
      "name": "Al Maha Lounge (South Node)",
      "place": "安檢後南區免稅商場 2 樓，近 A、B、C 登機區",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.DOH10",
          "rule": "最多停留 4 小時。請穿著整齊休閒服裝。兒童須由成人陪同。客滿時可能限制入場。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.DOH10",
          "rule": "最多停留 4 小時。請穿著整齊休閒服裝。兒童須由成人陪同。客滿時可能限制入場。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "尖峰時段 04:00–07:00、17:00–19:00、22:00–翌日 02:00 可能限制入場。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DOH",
      "terminal": "主航廈",
      "name": "Al Maha Lounge (North/Orchard)",
      "place": "出境後北區 1 樓，近 C14 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.DOH0",
          "rule": "最多停留 4 小時。請穿著整齊休閒服裝。兒童須由成人陪同。客滿時可能限制入場。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.DOH0",
          "rule": "最多停留 4 小時。請穿著整齊休閒服裝。兒童須由成人陪同。客滿時可能限制入場。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DOH",
      "terminal": "主航廈",
      "name": "Al Maha Lounge (Southeast)",
      "place": "出境後 1 樓，近 C1–C4 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.DOH13",
          "rule": "最多停留 4 小時。請穿著整齊休閒服裝。兒童須由成人陪同。客滿時可能限制入場。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.DOH13",
          "rule": "最多停留 4 小時。請穿著整齊休閒服裝。兒童須由成人陪同。客滿時可能限制入場。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "IST",
      "terminal": "國際線",
      "name": "IGA Lounge",
      "place": "國際線安檢及證照查驗後，上夾層右轉",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.IST0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.IST0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d398596",
          "rule": "最多停留 2 小時。未滿 2 歲免費。限登機時間前 2 小時內入場。限國際線。"
        }
      },
      "features": "祈禱室、電腦、撞球桌",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "IST",
      "terminal": "國內線",
      "name": "iGA Lounge",
      "place": "國內線出發安檢後右轉，近 G11 登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pIST11",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mIST11",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d400780",
          "rule": "最多停留 2 小時。未滿 2 歲免費。限登機時間前 2 小時內入場。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "IST",
      "terminal": "國際線",
      "name": "iGA Pop-up Lounge",
      "place": "國際線出境或轉機區，A6 登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pIST12",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mIST12",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d500420",
          "rule": "最多停留 2 小時。未滿 2 歲免費。限登機時間前 2 小時內入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SHJ",
      "terminal": "主航廈",
      "name": "The Lounge",
      "place": "出境後經免稅店左轉上 1 樓，轉機櫃檯對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pSHJ",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限預定起飛前 3 小時內入場。客滿時可能限制入場。"
        },
        "mc": {
          "source": "as.mSHJ",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限預定起飛前 3 小時內入場。客滿時可能限制入場。"
        },
        "dp": {
          "source": "as.d101906",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限預定起飛前 3 小時內入場。客滿時可能限制入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MCT",
      "terminal": "主航廈",
      "name": "Primeclass Lounge",
      "place": "國際線出境證照查驗後上 5 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pMCT5",
          "rule": "最多停留 3 小時。未滿 5 歲免費。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        },
        "mc": {
          "source": "as.mMCT5",
          "rule": "最多停留 3 小時。未滿 6 歲免費。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "note": "位於國際線出境區，請先確認登機證可通過證照查驗。"
    },
    {
      "code": "MCT",
      "terminal": "主航廈",
      "name": "Majan Lounge",
      "place": "安檢及證照查驗後，從免稅區搭電梯或電扶梯上 7 樓",
      "hours": "24 小時",
      "methods": {
        "dp": {
          "source": "as.d398597",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ]
    },
    {
      "code": "KWI",
      "terminal": "T1",
      "name": "Kuwait Airways · Dasman Lounge",
      "place": "出境查驗後右轉，22、23 號登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKWI5",
          "rule": "最多停留 3 小時。未滿 2 歲免費。客滿時可能限制入場。"
        },
        "mc": {
          "source": "as.mKWI5",
          "rule": "最多停留 3 小時。未滿 2 歲免費。客滿時可能限制入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "KWI",
      "terminal": "T1",
      "name": "Dasman Premier Lounge",
      "place": "管制區內，通過 26 號登機門後",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKWI4",
          "rule": "最多停留 3 小時。未滿 2 歲免費。客滿時可能限制入場。"
        },
        "mc": {
          "source": "as.mKWI4",
          "rule": "最多停留 3 小時。未滿 2 歲免費。客滿時可能限制入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "KWI",
      "terminal": "T5",
      "name": "Hayakom Lounge",
      "place": "國際線出境後 1 樓，免稅店對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pKWI8",
          "rule": "最多停留 4 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mKWI8",
          "rule": "最多停留 4 小時。可接待未滿 2 歲幼兒，費用請先向館方確認。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "AMM",
      "terminal": "主航廈",
      "name": "Crown Lounge",
      "place": "國際線出境安檢後，經 Aldeasa 免稅店搭前方專用電梯至 4 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pAMM1",
          "rule": "未滿 2 歲免費。限預定起飛前 3 小時內入場。每位持卡人最多攜伴 2 人，可能按人收費。未滿 16 歲須由成人陪同。客滿時可能限制入場。"
        },
        "mc": {
          "source": "as.mAMM1",
          "rule": "未滿 2 歲免費。限預定起飛前 3 小時內入場。每位持卡人最多攜伴 2 人，可能按人收費。未滿 16 歲須由成人陪同。客滿時可能限制入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "AMM",
      "terminal": "主航廈",
      "name": "Plaza Premium Lounge",
      "place": "國際線出境及轉機區，免稅店上方",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pAMM4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mAMM4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ]
    },
    {
      "code": "RUH",
      "terminal": "T1",
      "name": "Plaza Premium Lounge",
      "place": "國際線出境及轉機區夾層，108 號登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pRUH12",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mRUH12",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ]
    },
    {
      "code": "RUH",
      "terminal": "T3",
      "name": "Hayyak Lounge",
      "place": "國際線出境及轉機區，304、306 號登機門之間",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pRUH9",
          "rule": "未滿 5 歲免費。停留上限請在入場前向櫃檯確認。"
        },
        "mc": {
          "source": "as.mRUH9",
          "rule": "最多停留 4 小時。未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "JED",
      "terminal": "T1",
      "name": "Plaza Premium Lounge",
      "place": "國際線出境及轉機區，近 39 號登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pJED6",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mJED6",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ]
    },
    {
      "code": "DMM",
      "terminal": "主航廈",
      "name": "Plaza Premium Lounge",
      "place": "國際線出境後，Al Dawa 藥局對面、Alinma 銀行旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pDMM2",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mDMM2",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ]
    },
    {
      "code": "MED",
      "terminal": "主航廈",
      "name": "Madinah Primeclass Lounge",
      "place": "國際線出境後 1 樓，餐廳區後方，近 109 號登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pMED6",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mMED6",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d507209",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MED",
      "terminal": "主航廈",
      "name": "Hayyak VIP Lounge",
      "place": "國內線出發層 1 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pMED7",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        },
        "mc": {
          "source": "as.mMED7",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "MED",
      "terminal": "主航廈",
      "name": "Wellcome Lounge",
      "place": "國內線安檢後，近 8 號登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pMED5",
          "rule": "最多停留 6 小時。每位持卡人可免費帶 2 名未滿 12 歲兒童。須遵守館內服裝規定。"
        },
        "mc": {
          "source": "as.mMED5",
          "rule": "最多停留 6 小時。每位持卡人可免費帶 2 名未滿 12 歲兒童。須遵守館內服裝規定。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "SAW",
      "terminal": "國際線",
      "name": "Plaza Premium Bosphorus Lounge",
      "place": "出境查驗後右轉，近 205 號登機門。轉機請依 International Transfer 指標前往出發層",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pSAW",
          "rule": "最多停留 2 小時。未滿 2 歲免費。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        },
        "mc": {
          "source": "as.mSAW",
          "rule": "最多停留 2 小時。未滿 2 歲免費。本人及同行者均須出示當日已確認、姓名相符的登機證。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ]
    },
    {
      "code": "SAW",
      "terminal": "國際線",
      "name": "Plaza Premium Lounge · Marmara",
      "place": "國際線出發層，近 205-B 登機門。轉機請從抵達層搭電扶梯上樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pSAW3",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mSAW3",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d501393",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ]
    },
    {
      "code": "SAW",
      "terminal": "國內線",
      "name": "Plaza Premium Lounge",
      "place": "國內線出發安檢後夾層，亦可供國內線轉機旅客使用",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pSAW1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mSAW1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ]
    },
    {
      "code": "ESB",
      "terminal": "國內線",
      "name": "Primeclass Lounge",
      "place": "國內線安檢後，109、110 號登機門之間",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pESB1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "as.mESB1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "ESB",
      "terminal": "國際線",
      "name": "Primeclass Lounge",
      "place": "國際線出境查驗後，搭右側電扶梯至夾層",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "as.pESB",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "as.d101051",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "整修期間可能改用距原館約 150–180 公尺的臨時館，請依現場指標前往。",
      "sources": [
        "as.mESB"
      ]
    },
    {
      "code": "SYD",
      "terminal": "T1",
      "name": "Plaza Premium Lounge · 出境區",
      "place": "國際線出境後，25、26 號登機門對面",
      "hours": "06:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.SYD0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.SYD0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.SYD18"
        },
        "vca": {
          "source": "ca.SYD"
        },
        "amex": {
          "source": "ax.ppSYD",
          "rule": "限第一航廈國際線出發，最多停留 2 小時。未滿 2 歲兒童由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "ax.ppSYD",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T1 國際線出發，安檢後。抵達旅客可另查入境大廳 B 區館。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "2026.12.17 至 12.31 每日 06:00–11:00，Priority Pass 等方案可能因客滿限制入場。",
      "alertUntil": "2026-12-31",
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SYD",
      "terminal": "T1",
      "name": "Plaza Premium Lounge · 抵達區",
      "place": "T1 入境後公共區域，地面層抵達大廳 B 區",
      "hours": "06:00–20:00",
      "methods": {
        "pp": {
          "source": "pp.SYDarr",
          "rule": "限入境後抵達大廳 B 區，最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.SYD",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "06:00–18:00"
        },
        "vca": {
          "source": "ca.SYD"
        },
        "amex": {
          "source": "ax.ppSYD1",
          "rule": "請至抵達區 B，淋浴另付費。未滿 2 歲兒童由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "ax.ppSYD1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "位於入境後的公共區域，仍在管制區內轉機的旅客須先具備入境資格。淋浴另計費。"
        },
        "mc": {
          "source": "oc.mArr",
          "rule": "最多停留 2 小時。未滿 2 歲免費。淋浴另收費。"
        },
        "dc": {
          "source": "oc.dcArr"
        }
      },
      "features": "餐飲、淋浴（另付費）",
      "amexNetwork": "plaza",
      "sources": [
        "ax.sydArr"
      ],
      "departureZones": [
        "intl",
        "arrival"
      ]
    },
    {
      "code": "SYD",
      "terminal": "T1",
      "name": "The Centurion Lounge",
      "place": "國際線出境安檢後，近 50–63 號登機門",
      "hours": "06:00–21:00，夏令時間延長至 22:00",
      "amexNetwork": "australia",
      "methods": {
        "amex": {
          "source": "ax.syd"
        },
        "amexeva": {
          "source": "ax.syd",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.syd",
          "terms": "ax.australia"
        }
      },
      "sources": [
        "ax.sydtime"
      ],
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SYD",
      "terminal": "T1",
      "name": "The House",
      "place": "國際線安檢後往 51–63 號登機門方向，在 50 號登機門前",
      "hours": "05:00–22:00",
      "departureZones": [
        "intl"
      ],
      "methods": {
        "pp": {
          "source": "oc.pThe",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 2 歲免費。高級酒類、單點餐食及淋浴等升級服務每人另付 20 澳元。"
        },
        "mc": {
          "source": "oc.mThe",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 2 歲免費。高級酒類、單點餐食及淋浴等升級服務每人另付 20 澳元。"
        },
        "dp": {
          "source": "oc.dThe",
          "rule": "最多停留 3 小時。未滿 2 歲免費。高級酒類、單點餐食或淋浴等升級服務每人另付 20 澳元。"
        },
        "dc": {
          "source": "oc.dcThe",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 2 歲免費。高級酒類、單點餐食及淋浴等升級服務每人另付 20 澳元。"
        }
      },
      "aliases": [
        "The House by Aspire"
      ]
    },
    {
      "code": "SYD",
      "terminal": "T2",
      "name": "REX Lounge",
      "place": "國內線安檢後，近 G2 號登機門",
      "hours": "週一至五 05:30–19:00，週六 06:00–17:00，週日 07:30–19:00",
      "departureZones": [
        "dom"
      ],
      "methods": {
        "pp": {
          "source": "oc.pSYR",
          "rule": "每位成人可免費帶 2 位未滿 12 歲兒童。"
        },
        "mc": {
          "source": "oc.mSYR",
          "rule": "每位成人可免費帶 2 位未滿 12 歲兒童。"
        },
        "dc": {
          "source": "oc.dcSYR"
        }
      },
      "sources": [
        "oc.operator"
      ],
      "note": "週六請按 Rex 公布的 06:00 開館時間安排行程。"
    },
    {
      "code": "SYD",
      "terminal": "T2",
      "name": "Plaza Premium Lounge · 國內線",
      "place": "國內線出發 B 指廊，49 號登機門對面",
      "hours": "05:30–20:00",
      "departureZones": [
        "dom"
      ],
      "methods": {
        "amex": {
          "source": "oc.aSYD",
          "rule": "直接憑卡最多停留 3 小時。未滿 2 歲由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "oc.aSYD",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T2 國內線出發。"
        }
      },
      "sources": [
        "oc.syd2"
      ],
      "note": "淋浴另計費。",
      "amexNetwork": "plaza"
    },
    {
      "code": "WSI",
      "terminal": "國際線",
      "name": "The Rayleigh Lounge",
      "place": "國際線出境區 1 樓夾層，靠近 E 區登機門",
      "hours": "依當日國際線航班開放",
      "departureZones": [
        "intl"
      ],
      "methods": {
        "pp": {
          "source": "oc.wsi",
          "rule": "西雪梨機場公告接受此會籍。可用次數、攜伴及適用時段請先在自己的會員 App 確認。"
        },
        "dp": {
          "source": "oc.wsi",
          "rule": "西雪梨機場公告接受此會籍。可用次數、攜伴及適用時段請先在自己的會員 App 確認。"
        }
      },
      "note": "另提供現場付費入場，每人 69 澳元，視空位供應。",
      "features": "餐飲、淋浴、Wi-Fi、工作區",
      "sources": [
        "oc.wsiOpen",
        "oc.wsiSq"
      ]
    },
    {
      "code": "MEL",
      "terminal": "T2",
      "name": "Marhaba Lounge",
      "place": "國際線出境後 3 樓，9 與 11 號登機門之間",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.MEL0",
          "rule": "最多停留 3 小時。限國際線。未滿 2 歲免費。",
          "window": "05:00–23:00"
        },
        "mc": {
          "source": "mc.MEL0",
          "rule": "最多停留 3 小時。限國際線。未滿 2 歲免費。",
          "window": "05:00–23:00"
        },
        "dp": {
          "source": "dp.MEL1",
          "rule": "最多停留 3 小時。未滿 18 歲須由成人陪同。淋浴可能另收費。未滿 6 歲免費。",
          "window": "05:00–00:00"
        },
        "dc": {
          "source": "diners.MEL8",
          "window": "05:00–23:00"
        },
        "vca": {
          "source": "ca.MEL",
          "rule": "入場時段以 Visa Airport Companion 顯示為準。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MEL",
      "terminal": "T2",
      "name": "The Centurion Lounge",
      "place": "國際線出境安檢後，從 9A 登機門旁搭電扶梯下樓",
      "hours": "06:00–22:00",
      "methods": {
        "amex": {
          "source": "amex.MEL0"
        },
        "amexeva": {
          "source": "amex.MEL0",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "amex.MEL0",
          "terms": "ax.australia"
        }
      },
      "features": "餐飲、Wi-Fi",
      "amexNetwork": "australia",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MEL",
      "terminal": "T2",
      "name": "Aspire Lounge",
      "place": "國際線安檢後，從 8 號登機門對面搭電梯到 1 樓",
      "hours": "07:00–24:00",
      "departureZones": [
        "intl"
      ],
      "methods": {
        "pp": {
          "source": "oc.pAsp",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 2 歲免費。",
          "window": "07:00–23:59"
        },
        "mc": {
          "source": "oc.mAsp",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "dp": {
          "source": "oc.dAsp",
          "rule": "最多停留 3 小時。未滿 2 歲免費。高級酒類、單點餐食或淋浴等升級服務每人另付 20 澳元。"
        },
        "dc": {
          "source": "oc.dcAsp"
        }
      },
      "aliases": [
        "The House by Aspire"
      ],
      "note": "部分入場憑證仍使用 The House by Aspire 名稱，請循 Aspire 指標前往。"
    },
    {
      "code": "MEL",
      "terminal": "T4",
      "name": "REX Lounge",
      "place": "國內線安檢後，近 30 號登機門",
      "hours": "週一至五 06:00–19:00，週六 06:00–12:00，週日 10:00–19:00",
      "departureZones": [
        "dom"
      ],
      "methods": {
        "pp": {
          "source": "oc.pMLR",
          "rule": "每位成人可免費帶 2 位未滿 12 歲兒童。"
        },
        "mc": {
          "source": "oc.mMLR",
          "rule": "每位成人可免費帶 2 位未滿 12 歲兒童。"
        },
        "dc": {
          "source": "oc.dcMLR"
        }
      },
      "sources": [
        "oc.operator"
      ]
    },
    {
      "code": "MEL",
      "terminal": "T2",
      "name": "Plaza Premium Lounge",
      "place": "國際線出境後，9 號登機門附近的貴賓室區",
      "hours": "08:30–24:00",
      "departureZones": [
        "intl"
      ],
      "methods": {
        "pp": {
          "source": "oc.pMEL",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "08:30–23:59"
        },
        "mc": {
          "source": "oc.mMEL",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "oc.dcMEL"
        },
        "amex": {
          "source": "oc.aMEL",
          "rule": "直接憑卡最多停留 3 小時，使用 Priority Pass 則為 2 小時。未滿 2 歲由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "oc.aMEL",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T2 國際線出發。"
        }
      },
      "amexNetwork": "plaza"
    },
    {
      "code": "BNE",
      "terminal": "國際線",
      "name": "Escape Lounges",
      "place": "國際線出境後 4 樓夾層，近 81 號登機門",
      "hours": "06:00–翌日 01:00",
      "methods": {
        "pp": {
          "source": "pp.BNE0",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。不接受球衣或變裝服飾。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.BNE0",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。不接受球衣或變裝服飾。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "營業時間可能調整，閉館前 30 分鐘停止供餐。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ADL",
      "terminal": "T1",
      "name": "REX Lounge",
      "place": "國內線安檢後，近 10 號登機門",
      "hours": "週一至五 05:00–19:00，週六 05:00–13:30，週日 07:00–19:00",
      "departureZones": [
        "dom"
      ],
      "methods": {
        "pp": {
          "source": "oc.pADR",
          "rule": "每位成人可免費帶 2 位未滿 12 歲兒童。"
        },
        "mc": {
          "source": "oc.mADR",
          "rule": "每位成人可免費帶 2 位未滿 12 歲兒童。"
        }
      },
      "sources": [
        "oc.operator"
      ]
    },
    {
      "code": "ADL",
      "terminal": "T1",
      "name": "Plaza Premium Lounge · 國際線",
      "place": "國際線安檢及護照查驗後右轉，位於 1 樓",
      "hours": "週一、四、六 08:00–13:00，其餘日 08:00–12:00。每日另開放 16:00–21:30",
      "departureZones": [
        "intl"
      ],
      "methods": {
        "pp": {
          "source": "oc.pADL",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "oc.mADL",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "amex": {
          "source": "oc.aADL",
          "rule": "直接憑卡最多停留 3 小時，使用 Priority Pass 則為 2 小時。未滿 2 歲由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "oc.aADL",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T1 國際線出發。"
        }
      },
      "amexNetwork": "plaza"
    },
    {
      "code": "ADL",
      "terminal": "T1",
      "name": "Plaza Premium Lounge · 國內線",
      "place": "國內線安檢後 2 樓，近 16 號登機門",
      "hours": "05:00–20:00",
      "departureZones": [
        "dom"
      ],
      "methods": {
        "pp": {
          "source": "oc.pADLd",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "oc.mADLd",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "oc.dADLd",
          "rule": "最多停留 2 小時。未滿 2 歲免費。須出示續程登機證。"
        },
        "amex": {
          "source": "oc.aADLd",
          "rule": "限國內線出發，未滿 2 歲由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "oc.aADLd",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T1 國內線出發。"
        }
      },
      "amexNetwork": "plaza"
    },
    {
      "code": "PER",
      "terminal": "T1",
      "name": "International Aspire Lounge",
      "place": "T1 國際線出境後，穿過免稅店往 54 號登機門方向，右側上樓至 3 樓",
      "hours": "04:00–翌日 02:00",
      "methods": {
        "pp": {
          "source": "pp.PER1",
          "rule": "最多停留 3 小時。限國際線及轉機旅客，未滿 12 歲須有成人陪同。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.PER1",
          "rule": "最多停留 3 小時。限國際線及轉機旅客，未滿 12 歲須有成人陪同。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "dp": {
          "source": "oc.dPER",
          "rule": "最多停留 3 小時。未滿 2 歲免費。淋浴另付 20 澳元。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ],
      "sources": [
        "oc.aspire",
        "oc.ep"
      ]
    },
    {
      "code": "AKL",
      "terminal": "國際線",
      "name": "Strata Lounge",
      "place": "國際線安檢後 2 樓，依 Premium Lounges 指標上電扶梯後左側",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.AKL0",
          "rule": "最多停留 3 小時。兒童須由成人陪同。請穿著整齊休閒服裝。未滿 2 歲免費。",
          "window": "04:30–翌日 00:30"
        },
        "mc": {
          "source": "mc.AKL0",
          "rule": "最多停留 3 小時。兒童須由成人陪同。請穿著整齊休閒服裝。未滿 2 歲免費。",
          "window": "04:30–翌日 00:30"
        },
        "dp": {
          "source": "dp.AKL0",
          "rule": "最多停留 3 小時。未滿 18 歲須由成人陪同。未滿 2 歲免費。",
          "window": "04:30–00:00"
        },
        "vca": {
          "source": "ca.AKL",
          "rule": "入場時段以 Visa Airport Companion 顯示為準。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CHC",
      "terminal": "國際線",
      "name": "Manaia Lounge",
      "place": "國際線出境後，29 號登機門對面",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.CHC0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "週二、四、六 04:15–22:00。週一、三、五、日 04:15–18:00，另於 20:30 開放至翌日 00:30（週五至 22:00）"
        },
        "amex": {
          "source": "oc.aCHC",
          "rule": "直接憑卡最多停留 3 小時。未滿 2 歲由成人陪同可免費入場。",
          "window": "週二、四、六 04:15–22:00。週一、三、五、日 04:15–18:00，另於 20:30 開放至翌日 00:30（週五至 22:00）"
        },
        "amexeva": {
          "source": "oc.aCHC",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限國際線出發。",
          "window": "週二、四、六 04:15–22:00。週一、三、五、日 04:15–18:00，另於 20:30 開放至翌日 00:30（週五至 22:00）"
        },
        "mc": {
          "source": "oc.mCHC",
          "rule": "最多停留 3 小時。未滿 2 歲免費。淋浴另收費。",
          "window": "每日 04:15–18:00，週一、三、五、六、日另開放 20:00–22:00"
        },
        "dp": {
          "source": "oc.dCHC",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "週二、四、六 04:15–22:00。週一、三、五、日 04:15–18:00，另於 20:30 開放至翌日 00:30（週五至 22:00）"
        }
      },
      "features": "",
      "departureZones": [
        "intl"
      ],
      "sources": [
        "oc.nzch"
      ],
      "note": "國際線出境後使用。晚間場次依入場方案而異，請在離開市區前確認。",
      "amexNetwork": "plaza"
    },
    {
      "code": "ZQN",
      "terminal": "國際線",
      "name": "Manaia Lounge",
      "place": "國際線安檢及護照查驗後，8、9 號登機門上方 1 樓",
      "hours": "依入場方案而異",
      "departureZones": [
        "intl"
      ],
      "methods": {
        "pp": {
          "source": "oc.pZQN",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "10:10–17:30、18:20–21:00"
        },
        "mc": {
          "source": "oc.mZQN",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "10:10–17:30、18:20–21:00"
        },
        "dp": {
          "source": "oc.dZQN",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "10:10–17:30、18:30–21:00"
        },
        "amex": {
          "source": "oc.aZQN",
          "rule": "限國際線出發。未滿 2 歲由成人陪同可免費入場。",
          "window": "07:00–20:30"
        },
        "amexeva": {
          "source": "oc.aZQN",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限國際線出發。",
          "window": "07:00–20:30"
        }
      },
      "sources": [
        "oc.zq",
        "oc.plZqn"
      ],
      "note": "尖峰時段可能因客滿限制入場。環亞合作方案與其他會籍的開放時段不同。",
      "amexNetwork": "plaza"
    },
    {
      "code": "NAN",
      "terminal": "主航廈",
      "name": "Fiji Airways Premier Lounge",
      "place": "國際線出境後，穿過免稅店，在地面層往出發層的電扶梯後方左側",
      "hours": "05:00–23:00",
      "departureZones": [
        "intl"
      ],
      "methods": {
        "pp": {
          "source": "oc.pNAN",
          "rule": "限預定起飛前 3 小時內入場。未滿 3 歲免費。"
        },
        "mc": {
          "source": "oc.mNAN",
          "rule": "限預定起飛前 3 小時內入場。未滿 3 歲免費。"
        }
      },
      "aliases": [
        "斐濟航空"
      ],
      "features": "兒童遊戲區",
      "note": "開放時間可能隨航班調整。"
    },
    {
      "code": "GUM",
      "terminal": "主航廈",
      "name": "Sagan Bisita",
      "place": "西側登機區，7 號登機門對面",
      "hours": "23:30–翌日 11:30、12:30–17:00",
      "methods": {
        "pp": {
          "source": "pp.GUM0",
          "rule": "最多停留 3 小時。"
        },
        "mc": {
          "source": "mc.GUM0",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        },
        "dp": {
          "source": "oc.dGUM",
          "rule": "最多停留 2 小時。未滿 3 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ],
      "sources": [
        "oc.gm"
      ],
      "warning": "機場公告每日 11:30–12:30 休息，晚間 23:30 開館。請依現場開放時間入場。"
    },
    {
      "code": "SPN",
      "terminal": "主航廈",
      "name": "Hafa Adai Garden",
      "place": "通過安檢及證照查驗後，6 號登機門旁",
      "hours": "23:00–翌日 16:30",
      "departureZones": [
        "intl",
        "dom"
      ],
      "methods": {
        "pp": {
          "source": "oc.pSPN",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "oc.mSPN",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        }
      }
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
        },
        "amexeva": {
          "source": "axLHR.0",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "axLHR.0",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、酒吧、淋浴",
      "sources": [
        "LHRtime.0"
      ],
      "amexNetwork": "centurion"
    },
    {
      "code": "LHR",
      "terminal": "T4",
      "name": "Blush Lounge by Plaza Premium Group",
      "place": "安檢後 2 樓，近 2 號登機門",
      "hours": "依入場方案而異",
      "methods": {
        "lk": {
          "source": "jcb.0",
          "window": "週一至四 07:00–10:30，週五 07:00–22:00，週六 07:00–17:30，週日 07:00–10:30、15:30–17:30"
        },
        "pp": {
          "source": "lh.0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。猶太潔食單點菜單另收費。",
          "window": "週一至四 07:00–10:30，週五 07:00–22:00，週六 07:00–17:30，週日 07:00–10:30、15:30–17:30"
        },
        "mc": {
          "source": "cmlhr.0",
          "rule": "最多停留 2 小時。限國際線及轉機旅客。未滿 2 歲免費。猶太潔食單點菜單另收費。",
          "window": "週一至四 07:00–10:30，週五 07:00–22:00，週六 07:00–17:30，週日 07:00–10:30、15:30–17:30"
        },
        "dc": {
          "source": "diners.LHR31",
          "window": "週日至週四 10:30–22:30，週五、六 12:00–22:30",
          "rule": "最多停留 2 小時，未滿 2 歲免費。時段與館方一般安排不同，請先向櫃檯確認。"
        },
        "vca": {
          "source": "ca.N03497",
          "rule": "限預定起飛前 3 小時內入場，最多停留 2 小時。未滿 2 歲免費。部分時段可能限制入場，可另查 T4 的 Plaza Premium Lounge。",
          "window": "週日至週四 10:30–22:30，週五、六 12:00–22:30"
        }
      },
      "features": "餐飲、Wi-Fi",
      "sources": [
        "lhr.blush"
      ]
    },
    {
      "code": "LHR",
      "terminal": "T3",
      "name": "No1 Lounge Heathrow",
      "place": "安檢後從 World Duty Free 左側依 Lounge F、13–22 號登機門指標上樓",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.LHR11",
          "rule": "最多停留 3 小時。請穿著整齊休閒服裝。未滿 12 歲可能限用家庭區，須有成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.LHR11",
          "rule": "請穿著整齊休閒服裝。未滿 12 歲可能限用家庭區，須有成人陪同。限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.LHR0",
          "rule": "限預定起飛前 3 小時內入場，最多停留 3 小時。香檳、調酒另計費。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.LHR25"
        },
        "vca": {
          "source": "ca.N00128",
          "rule": "限預定起飛前 3 小時內入場，最多停留 3 小時。未滿 2 歲免費。香檳及調酒另收費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "尖峰時段可能限流，預約座位另計費。"
    },
    {
      "code": "LHR",
      "terminal": "T3",
      "name": "Plaza Premium Lounge · 抵達區",
      "place": "入境審查後地面層，計程車候車區旁",
      "hours": "06:00–14:00",
      "methods": {
        "pp": {
          "source": "pp.LHR12",
          "rule": "最多停留 2 小時。本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.LHR12",
          "rule": "最多停留 2 小時。本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.LHR35"
        },
        "vca": {
          "source": "ca.N01394",
          "rule": "限國際線抵達區。最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi、付費淋浴"
    },
    {
      "code": "LHR",
      "terminal": "T2",
      "name": "No1 Lounge Heathrow",
      "place": "通過安檢及免稅區後，從 A18 登機門旁搭電梯下樓",
      "hours": "05:00–21:00",
      "methods": {
        "pp": {
          "source": "pp.LHR.t2",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 12 歲須由成人陪同，可能限用家庭區。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.LHR.t2",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 12 歲須由成人陪同，可能限用家庭區。未滿 2 歲免費。"
        },
        "vca": {
          "source": "ca.N05369",
          "rule": "限預定起飛前 3 小時內入場，最多停留 3 小時。未滿 2 歲免費。香檳另收費。"
        }
      },
      "aliases": [
        "No.1 Lounge"
      ],
      "features": "自助餐、安靜區、Wi-Fi",
      "timeZone": "Europe/London",
      "specialHours": {
        "2026-12-25": "06:00–15:00",
        "2026-12-31": "05:00–19:00"
      }
    },
    {
      "code": "LHR",
      "terminal": "T3",
      "name": "My Lounge",
      "place": "安檢後往 9 號登機門方向，循 Lounge D 指標，入口在右側",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.LHR.my",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場，未滿 12 歲須由成人陪同。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.LHR.my",
          "rule": "限預定起飛前 3 小時內入場，未滿 12 歲須由成人陪同。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "vca": {
          "source": "ca.N13122",
          "rule": "限事先預約，不接受現場入場。最多停留 3 小時，未滿 2 歲免費。"
        }
      },
      "features": "安靜區、遊戲室、Wi-Fi",
      "sources": [
        "lhr.my"
      ],
      "timeZone": "Europe/London",
      "specialHours": {
        "2026-12-25": "05:00–20:00"
      }
    },
    {
      "code": "LGW",
      "terminal": "南航廈",
      "name": "Club Aspire Lounge",
      "place": "安檢後依 Airport Lounges 指標上樓，位於 JD Sports 與 InMotion 之間",
      "hours": "06:30–14:00",
      "methods": {
        "pp": {
          "source": "pp.LGW0",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。兒童須由成人陪同。請穿著整齊，勿穿運動服。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.LGW0",
          "rule": "限預定起飛前 3 小時內入場。兒童須由成人陪同。請穿著整齊，勿穿運動服。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "sources": [
        "lgw.club",
        "lgw.pp"
      ],
      "warning": "12 月 25 日休館。"
    },
    {
      "code": "LGW",
      "terminal": "北航廈",
      "name": "No1 Lounge Gatwick",
      "place": "安檢後循 Airport Lounges 指標，穿過雙扇玻璃門後直行",
      "hours": "04:00–20:00",
      "methods": {
        "pp": {
          "source": "pp.LGW.gat",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 12 歲須由成人陪同，可能限用家庭區。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.LGW.gat",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 12 歲須由成人陪同，可能限用家庭區。未滿 2 歲免費。"
        }
      },
      "features": "自助餐、酒吧、Wi-Fi",
      "sources": [
        "lgw.north",
        "lgw.pp"
      ],
      "timeZone": "Europe/London",
      "specialHours": {
        "2026-12-25": "05:30–15:30"
      }
    },
    {
      "code": "CDG",
      "terminal": "T2E",
      "name": "YotelAir Paris Charles de Gaulle",
      "place": "非申根出境區 L 登機廳，依 Instant Paris／YOTEL 指標前進",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.CDG0",
          "rule": "最多停留 3 小時。限非申根出發及轉機旅客。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.CDG0",
          "rule": "最多停留 3 小時。限非申根出發及轉機旅客。請穿著整齊休閒服裝。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "從 K 或 M 登機廳搭接駁電車至 L，請預留回程時間。"
    },
    {
      "code": "CDG",
      "terminal": "T2C",
      "name": "Salon Paris",
      "place": "安檢與護照查驗後，登機區旁",
      "hours": "14:00–22:00",
      "methods": {
        "dp": {
          "source": "dp.SalonParis",
          "rule": "最多停留 3 小時。未滿 2 歲免費。法航旅客優先，餐飲不得外帶。"
        },
        "vca": {
          "source": "ca.N05019",
          "rule": "最多停留 3 小時。未滿 2 歲免費。法航旅客優先，餐飲不得外帶。"
        }
      },
      "features": "素食、飲料、Wi-Fi"
    },
    {
      "code": "AMS",
      "terminal": "出發大廳 1",
      "name": "Aspire Lounge (No.26)",
      "place": "申根區，安檢後右轉至出發大廳 1 的 2 樓，循 Lounge 26 指標",
      "hours": "06:00–21:00",
      "methods": {
        "pp": {
          "source": "pp.AMS0",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 12 歲須有成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.AMS0",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 12 歲須有成人陪同。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.AMS0",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。最多攜伴 3 人。未滿 2 歲免費。"
        },
        "vca": {
          "source": "ca.N00347",
          "rule": "限預定起飛前 3 小時內入場，最多停留 3 小時。未滿 2 歲免費。最多攜伴 3 人。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "M 登機區旅客無法使用。",
      "sources": [
        "ams.site"
      ]
    },
    {
      "code": "AMS",
      "terminal": "出發大廳 2",
      "name": "Aspire Lounge (No.41)",
      "place": "非申根區，E 指廊旁 3 樓 Panorama Deck，循 Lounge 41 指標",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.AMS10",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 12 歲須有成人陪同。未滿 2 歲免費。",
          "window": "06:00–21:00"
        },
        "mc": {
          "source": "mc.AMS10",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝。未滿 12 歲須有成人陪同。20:30 截止入場。未滿 2 歲免費。",
          "window": "06:00–20:30"
        },
        "dp": {
          "source": "dp.AMS1",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。未滿 2 歲免費。",
          "window": "06:00–22:00"
        },
        "vca": {
          "source": "ca.N00348",
          "rule": "限預定起飛前 3 小時內入場，最多停留 3 小時。未滿 2 歲免費。",
          "window": "06:00–22:00"
        }
      },
      "features": "點心飲料、Wi-Fi、付費淋浴",
      "warning": "M 登機區旅客無法使用。",
      "sources": [
        "ams.site"
      ]
    },
    {
      "code": "AMS",
      "terminal": "主航廈",
      "name": "The Centurion Lounge",
      "place": "非申根出境區，E 與 F 指廊間 2 樓，循 Lounge 50 指標",
      "hours": "06:00–21:30",
      "amexNetwork": "centurion",
      "methods": {
        "amex": {
          "source": "ax.ams"
        },
        "amexeva": {
          "source": "ax.ams",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.ams",
          "terms": "ax.centurion"
        }
      },
      "sources": [
        "ax.amstime"
      ],
      "aliases": [
        "Lounge 50"
      ],
      "features": "自助餐、咖啡吧、酒吧、安靜工作區"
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
          "rule": "最多停留 3 小時。未滿 2 歲免費。未滿 12 歲須由成人陪同，可能僅能使用指定區域。"
        },
        "mc": {
          "source": "cmfra.1",
          "rule": "最多停留 3 小時。須出示當日出發登機證。未滿 2 歲免費。未滿 12 歲須由成人陪同，可能僅能使用指定區域。"
        },
        "dc": {
          "source": "diners.FRA3"
        },
        "vca": {
          "source": "ca.N03530",
          "rule": "最多停留 3 小時，未滿 2 歲免費。淋浴另收費。"
        }
      },
      "features": "餐飲、Wi-Fi",
      "note": "轉機旅客須先入境、通關，並預留重新安檢的時間。"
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
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "cmfra.0",
          "rule": "最多停留 3 小時。限國際線。未滿 2 歲免費。"
        }
      },
      "features": "餐飲、安靜區、躺椅（視空位提供）"
    },
    {
      "code": "FRA",
      "terminal": "T3",
      "name": "Air France Lounge",
      "place": "安檢後申根出境區 5 樓，依貴賓室指標前進",
      "hours": "05:30–20:30",
      "methods": {
        "pp": {
          "source": "pp.FRA.fra",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.FRA.fra",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "features": "Wi-Fi、工作區、休息區",
      "sources": [
        "fra.af"
      ],
      "aliases": [
        "法航",
        "法國航空"
      ],
      "warning": "PP 與 Mastercard 均列 05:00–20:00，法航公布 05:30 開館。建議於 05:30–20:00 之間使用。"
    },
    {
      "code": "MUC",
      "terminal": "T1",
      "name": "Airport Lounge World",
      "place": "非申根航班，安檢後在 Pier 搭電梯上 4 樓",
      "hours": "05:00–21:45",
      "methods": {
        "pp": {
          "source": "pp.MUC0",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.MUC0",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi、兒童遊戲區、躺椅（視空位提供）"
    },
    {
      "code": "ZRH",
      "terminal": "主航廈",
      "name": "Aspire Lounge · E 登機區",
      "place": "非申根區，從出境層上至 3 樓，位於 E52 登機門上方",
      "hours": "06:00–21:00",
      "methods": {
        "pp": {
          "source": "pp.ZRH0",
          "rule": "限非申根航班，有服裝規定，未滿 6 歲免費。"
        },
        "mc": {
          "source": "mc.ZRH0",
          "rule": "限非申根航班，有服裝規定，未滿 6 歲免費。免費 Wi-Fi 限 60 分鐘。"
        },
        "dc": {
          "source": "diners.ZRH1"
        }
      },
      "features": "點心飲料、Wi-Fi"
    },
    {
      "code": "ZRH",
      "terminal": "主航廈",
      "name": "Aspire Lounge · Airside Centre",
      "place": "從 Check-in 1 或 2 通過安檢後左轉往 B 登機區，位於 Airside Centre 3 樓",
      "hours": "05:15–21:00",
      "methods": {
        "pp": {
          "source": "pp.ZRH.zra",
          "rule": "未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.ZRH.zra",
          "rule": "未滿 2 歲免費。免費 Wi-Fi 限 60 分鐘。"
        }
      },
      "warning": "僅供從蘇黎世出發的旅客使用，轉機旅客無法入場。"
    },
    {
      "code": "VIE",
      "terminal": "T1",
      "name": "Vienna Lounge",
      "place": "C、D 登機區，安檢後、證照查驗前 2 樓",
      "hours": "04:30–22:00",
      "methods": {
        "pp": {
          "source": "pp.VIE0",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        },
        "mc": {
          "source": "mc.VIE0",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        },
        "dc": {
          "source": "diners.VIE7"
        }
      },
      "features": "餐飲、Wi-Fi、安靜區、兒童遊戲區、祈禱室",
      "note": "申根、非申根及轉機旅客均可使用。往 F、G 登機區須預留接駁車程及通關時間。",
      "sources": [
        "vie.t1"
      ]
    },
    {
      "code": "VIE",
      "terminal": "T3",
      "name": "SKY Lounge",
      "place": "F、G 登機區，安檢後左轉上 2 樓，再右轉循 Lounges 指標，位於護照查驗前",
      "hours": "04:30–23:00",
      "methods": {
        "pp": {
          "source": "pp.VIE.sky",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        },
        "mc": {
          "source": "mc.VIE.sky",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        }
      },
      "note": "申根、非申根及轉機旅客均可使用。前往非申根登機門須預留通關時間。"
    },
    {
      "code": "FCO",
      "terminal": "T3",
      "name": "Plaza Premium Lounge",
      "place": "非申根出境區，通過免稅區後在 E1–E4 附近上樓，位於英航貴賓室旁",
      "hours": "05:00–22:30",
      "methods": {
        "pp": {
          "source": "pp.FCO0",
          "rule": "最多停留 2 小時。限非申根航班。本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.FCO0",
          "rule": "最多停留 2 小時。限非申根航班。本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。淋浴另收費。"
        },
        "vca": {
          "source": "ca.N01654",
          "rule": "限非申根航班，須出示登機證。限起飛前 3 小時內入場。最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "sources": [
        "fco.t3"
      ]
    },
    {
      "code": "FCO",
      "terminal": "T1",
      "name": "Plaza Premium Lounge",
      "place": "安檢後申根出境區夾層",
      "hours": "04:30–21:30",
      "methods": {
        "pp": {
          "source": "pp.FCO.rom",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.FCO.rom",
          "rule": "最多停留 2 小時。未滿 2 歲免費。淋浴另收費。"
        },
        "vca": {
          "source": "ca.N03537",
          "rule": "最多停留 2 小時。未滿 2 歲免費。淋浴另收費。"
        }
      },
      "aliases": [
        "環亞"
      ]
    },
    {
      "code": "MXP",
      "terminal": "T1",
      "name": "Pergolesi Classic Lounge",
      "place": "非申根出境區，護照查驗後往 B71–B83 登機門方向上至 2 樓",
      "hours": "06:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.MXP1",
          "rule": "最多停留 2 小時。限非申根航班。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.MXP1",
          "rule": "最多停留 2 小時。限非申根航班。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.MILP"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "sources": [
        "mxp.t1"
      ]
    },
    {
      "code": "MAD",
      "terminal": "T1",
      "name": "Cibeles",
      "place": "非申根出境後 2 樓，B26 與 B29 登機門之間",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.MAD1",
          "rule": "最多停留 3 小時。限起飛前 3 小時內入場，轉機旅客可提早至 4 小時。每人限攜伴 1 人，須出示同名當日登機證。未滿 18 歲須由成人陪同。未滿 5 歲免費。"
        },
        "mc": {
          "source": "mc.MAD1",
          "rule": "限起飛前 3 小時內入場，轉機旅客可提早至 4 小時。每人限攜伴 1 人，須出示同名當日登機證。未滿 18 歲須由成人陪同。5 歲以下免費。"
        }
      },
      "features": "點心飲料、Wi-Fi"
    },
    {
      "code": "MAD",
      "terminal": "T4S",
      "name": "Neptuno Lounge",
      "place": "非申根出境區，衛星航廈 2 樓黃色區域，玻璃門入口",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.MAD.mad",
          "rule": "最多停留 3 小時。限起飛前 3 小時內入場，轉機旅客可提早至 4 小時。每人限攜伴 1 人，須出示同名當日登機證。未滿 18 歲須由成人陪同。未滿 5 歲免費。"
        },
        "mc": {
          "source": "mc.MAD.mad",
          "rule": "限起飛前 3 小時內入場，轉機旅客可提早至 4 小時。每人限攜伴 1 人，須出示同名當日登機證。未滿 18 歲須由成人陪同。5 歲以下免費。"
        }
      },
      "aliases": [
        "T4 Satellite",
        "Neptuno VIP Lounge"
      ]
    },
    {
      "code": "BCN",
      "terminal": "T1",
      "name": "Sala VIP Pau Casals",
      "place": "申根及國內線，安檢後下樓至 Sky Center 右轉，依 VIP 指標上樓",
      "hours": "04:30 起，關門時間依入場方案",
      "methods": {
        "pp": {
          "source": "pp.BCN0",
          "rule": "最多停留 3 小時。限起飛前 3 小時內入場，轉機旅客可提早至 4 小時。每人限攜伴 1 人，須出示同名當日登機證。未滿 18 歲須由成人陪同。未滿 5 歲免費。",
          "window": "04:30–23:30"
        },
        "mc": {
          "source": "mc.BCN0",
          "rule": "限起飛前 3 小時內入場，轉機旅客可提早至 4 小時。每人限攜伴 1 人，須出示同名當日登機證。未滿 18 歲須由成人陪同。5 歲以下免費。",
          "window": "04:30 至末班機"
        },
        "dc": {
          "source": "diners.BCN8",
          "rule": "入場時段請查 Diners Club Travel Tools。"
        }
      },
      "features": "點心飲料、Wi-Fi"
    },
    {
      "code": "BCN",
      "terminal": "T1",
      "name": "Sala VIP Miró",
      "place": "限 T1 非申根洲際航班，安檢及證照查驗後左轉往 D 區，從 Burger King 前下樓",
      "hours": "06:00–21:00",
      "methods": {
        "pp": {
          "source": "pp.BCN10",
          "rule": "最多停留 3 小時。限起飛前 3 小時內入場，轉機旅客可提早至 4 小時。每人限攜伴 1 人，須出示同名當日登機證。未滿 18 歲須由成人陪同。未滿 5 歲免費。"
        },
        "mc": {
          "source": "mc.BCN10",
          "rule": "限起飛前 3 小時內入場，轉機旅客可提早至 4 小時。每人限攜伴 1 人，須出示同名當日登機證。未滿 18 歲須由成人陪同。5 歲以下免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "aliases": [
        "Miro",
        "Joan Miro"
      ]
    },
    {
      "code": "LIS",
      "terminal": "T1",
      "name": "ANA Lounge",
      "place": "安檢後、護照查驗前，Praça Lisboa 上方 6 樓，近 22 號登機門",
      "hours": "04:00–23:00",
      "methods": {
        "pp": {
          "source": "pp.LIS0",
          "rule": "最多停留 3 小時。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.LIS0",
          "rule": "最多停留 3 小時。06:00–16:00 可能因客滿限制入場。每位成人限 3 杯酒精飲料。淋浴另收費。有服裝規定，未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.LIS6"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "申根、非申根旅客均可使用。前往非申根登機門須預留通關時間。"
    },
    {
      "code": "ATH",
      "terminal": "A 廳",
      "name": "Skyserv Aristotle Onassis Lounge",
      "place": "非申根國際線，安檢與護照查驗後 2 樓，經免稅店往 A7 登機門",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.ATH0",
          "rule": "最多停留 4 小時。有服裝規定。兒童須由成人陪同。未滿 3 歲免費。"
        },
        "mc": {
          "source": "mc.ATH0",
          "rule": "最多停留 4 小時。有服裝規定。兒童須由成人陪同。未滿 3 歲免費。"
        },
        "dc": {
          "source": "diners.ATH6"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "B 廳及衛星航廈出發旅客無法使用。"
    },
    {
      "code": "ATH",
      "terminal": "B 廳",
      "name": "Goldair Handling Lounge Intra",
      "place": "申根航班，安檢後 1 樓，B13 登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.ATH.ath",
          "rule": "最多停留 3 小時。所有旅客均須持登機證。兒童須由成人陪同，未滿 6 歲免費。"
        },
        "mc": {
          "source": "mc.ATH.ath",
          "rule": "最多停留 3 小時。所有旅客均須持登機證。兒童須由成人陪同，未滿 6 歲免費。"
        }
      }
    },
    {
      "code": "BUD",
      "terminal": "T2",
      "name": "SkyCourt Lounge",
      "place": "管制區 2A 與 2B 之間，SkyCourt 美食街夾層",
      "hours": "04:30–21:00",
      "methods": {
        "pp": {
          "source": "pp.BUD0",
          "rule": "最多停留 2 小時。兒童須由成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.BUD0",
          "rule": "最多停留 2 小時。兒童須由成人陪同。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.BUD8"
        }
      },
      "features": "點心飲料、Wi-Fi"
    },
    {
      "code": "CPH",
      "terminal": "T3",
      "name": "Pearl Lounge",
      "place": "通過護照查驗後，非申根 C 指廊 C26 登機門旁",
      "hours": "07:30–20:00",
      "methods": {
        "pp": {
          "source": "pp.CPH0",
          "rule": "最多停留 2 小時。未滿 3 歲免費僅適用於持卡人及登記同行者本人的子女。"
        },
        "mc": {
          "source": "mc.CPH0",
          "rule": "最多停留 2 小時。未滿 3 歲免費僅適用於持卡人及登記同行者本人的子女。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "12:00–16:00 可能因客滿限制入場。"
    },
    {
      "code": "CPH",
      "terminal": "T2",
      "name": "Carlsberg Aviator Lounge",
      "place": "安檢後右轉，位於 A 與 B 指廊之間",
      "hours": "週六 05:00–20:00，其餘每日 05:00–20:30",
      "methods": {
        "pp": {
          "source": "pp.CPH.cph",
          "rule": "最多停留 3 小時。視現場空位受理，未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.CPH.cph",
          "rule": "最多停留 3 小時。視現場空位受理，未滿 2 歲免費。"
        }
      },
      "timeZone": "Europe/Copenhagen",
      "specialHours": {
        "2026-12-24": "05:00–15:30",
        "2026-12-25": "08:00–18:30",
        "2026-12-26": "05:00–20:30",
        "2026-12-31": "05:00–18:00",
        "2027-01-01": "08:00–20:30"
      }
    },
    {
      "code": "HEL",
      "terminal": "主航廈",
      "name": "Plaza Premium Lounge Aurora",
      "place": "非申根出境區，近 40 號登機門",
      "hours": "10:00–20:00",
      "methods": {
        "amex": {
          "source": "ax.ppHEL",
          "rule": "限非申根航班出發，未滿 18 歲須由成人陪同。未滿 2 歲兒童由成人陪同可免費入場。持 PP 請至隔壁的 Lumi。"
        },
        "amexeva": {
          "source": "ax.ppHEL",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "符合資格的 Centurion 卡可使用 Aurora。持 PP 請至隔壁的 Lumi。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "amexNetwork": "plaza",
      "sources": [
        "ax.aurora",
        "ax.helHours"
      ]
    },
    {
      "code": "HEL",
      "terminal": "主航廈",
      "name": "Plaza Premium Lounge Lumi",
      "place": "非申根出境區夾層，34 與 40 號登機門之間，靠近 40 號",
      "hours": "週一至六 06:00–00:00，週日 10:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.HEL0",
          "rule": "本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.HEL0",
          "rule": "最多停留 2 小時。本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.HEL7"
        }
      },
      "features": "點心飲料、Wi-Fi、兒童遊戲區、付費淋浴",
      "aliases": [
        "環亞",
        "環亞機場貴賓室"
      ],
      "sources": [
        "ax.lumi",
        "ax.helHours"
      ],
      "note": "持 Priority Pass 請至 Lumi，與隔壁的美運合作館分開受理。"
    },
    {
      "code": "HEL",
      "terminal": "主航廈",
      "name": "Aspire Lounge by Gate 27",
      "place": "申根區 27 號登機門旁上至 2 樓，輪椅旅客可搭 26 號旁的電梯",
      "hours": "05:00–21:00",
      "methods": {
        "pp": {
          "source": "pp.HEL.hels",
          "rule": "限預定起飛前 3 小時內，依空位受理。請穿著整齊休閒服裝。兒童須由成人陪同，未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.HEL.hels",
          "rule": "限預定起飛前 3 小時內，依空位受理。請穿著整齊休閒服裝。兒童須由成人陪同，未滿 2 歲免費。"
        }
      },
      "note": "從赫爾辛基出發的非申根旅客可在護照查驗前使用，往登機門請另留約 15 分鐘。非申根轉機旅客不適用。"
    },
    {
      "code": "ARN",
      "terminal": "T5",
      "name": "Aspire Lounge · 申根區",
      "place": "安檢後 1 樓，E 指廊 E1 登機門附近",
      "hours": "04:30–20:00",
      "methods": {
        "pp": {
          "source": "pp.ARN.arne",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。請穿著整齊休閒服裝，未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.ARN.arne",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝，未滿 2 歲免費。"
        }
      },
      "sources": [
        "arn.t5"
      ],
      "features": "兒童遊戲區、祈禱室、付費淋浴"
    },
    {
      "code": "ARN",
      "terminal": "T5",
      "name": "Aspire Lounge · 非申根區",
      "place": "通過護照查驗後上樓，位於 F 指廊旁 1 樓",
      "hours": "06:00–20:00",
      "methods": {
        "pp": {
          "source": "pp.ARN.arnf",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝，未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.ARN.arnf",
          "rule": "限預定起飛前 3 小時內入場。請穿著整齊休閒服裝，未滿 2 歲免費。"
        }
      },
      "sources": [
        "arn.t5",
        "arn.aspire"
      ],
      "features": "安靜區、祈禱室、付費淋浴",
      "note": "部分航班另有延長服務，20:00 後請先向館方確認。"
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
          "source": "iphnl.0",
          "rule": "未滿 3 歲免費。"
        },
        "mc": {
          "source": "cmhn.0",
          "rule": "未滿 3 歲免費。"
        },
        "dc": {
          "source": "diners.HNL5"
        }
      },
      "features": "無酒精飲料、Wi-Fi，不供餐",
      "sources": [
        "jp69"
      ]
    },
    {
      "code": "HNL",
      "terminal": "T1",
      "name": "Premier Club",
      "place": "安檢後登機層，A18 附近",
      "hours": "週一至五 05:00–22:00，週六、日 06:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.NAHNL7",
          "rule": "限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。請穿著整齊休閒服裝，餐飲限館內享用。"
        },
        "mc": {
          "source": "mc.NAHNL7",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。請穿著整齊休閒服裝，餐飲限館內享用。"
        }
      }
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
        },
        "amexeva": {
          "source": "axLAX.0",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "axLAX.0",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、酒吧、淋浴",
      "sources": [
        "LAXtime.1"
      ],
      "amexNetwork": "centurion"
    },
    {
      "code": "LAX",
      "terminal": "B 航廈",
      "name": "Virgin Atlantic Clubhouse",
      "place": "Tom Bradley 國際航廈安檢後，搭中庭鐘塔旁電梯至 6 樓",
      "hours": "08:00–22:30",
      "methods": {
        "pp": {
          "source": "pp.LAX1",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.LAX1",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "使用權益仍須現場另付每人 US$35，同行者亦同。12:00–22:30 可能限制入場。"
    },
    {
      "code": "LAX",
      "terminal": "T3",
      "name": "Delta Sky Club",
      "place": "連接第二、第三航廈的 Sky Way 通道",
      "hours": "04:15–翌日 00:30",
      "amexNetwork": "delta",
      "methods": {
        "amex": {
          "source": "ax.laxDL"
        },
        "amexeva": {
          "source": "ax.laxDL",
          "sameAs": "amex"
        }
      },
      "sources": [
        "ax.laxDLtime",
        "ax.laxAirport"
      ],
      "aliases": [
        "達美航空",
        "達美飛凡貴賓室",
        "DL"
      ],
      "centurionReview": {
        "note": "Sky Way 的一般 Sky Club。Delta One Lounge 有獨立資格。",
        "source": "ax.laxAirport"
      }
    },
    {
      "code": "LAX",
      "terminal": "B 航廈",
      "name": "Air France Lounge",
      "place": "國際航廈安檢後，循地下通道往西側衛星廊 201–235 號門，搭電梯至 6 樓",
      "hours": "09:00–23:30",
      "methods": {
        "dp": {
          "source": "dp.NA10850953",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "aliases": [
        "法航",
        "法國航空",
        "West Gates"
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
        },
        "amexeva": {
          "source": "axSFO.1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "axSFO.1",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、酒吧",
      "note": "目前使用第二航廈臨時館，第三航廈原館預計 2027 年重新開放。請依機場最新指標前往。",
      "sources": [
        "sfocl.0"
      ],
      "amexNetwork": "centurion"
    },
    {
      "code": "SFO",
      "terminal": "T1",
      "name": "The Club SFO",
      "place": "安檢後往 B 登機區，近 B4 登機門右側",
      "hours": "04:30–23:30",
      "methods": {
        "pp": {
          "source": "pp.SFO0",
          "rule": "最多停留 2.5 小時。限預定起飛前 2.5 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.SFO0",
          "rule": "限預定起飛前 2.5 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.SFO20"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "國際航廈 A 區安檢後可步行前往，淋浴另計費。"
    },
    {
      "code": "SFO",
      "terminal": "國際航廈 A 區",
      "name": "China Airlines Dynasty Lounge 華航貴賓室",
      "place": "A 區安檢後左轉，上 4 樓，近 A1 登機門",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NASFO19",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "08:00–20:30"
        },
        "mc": {
          "source": "mc.NASFO19",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "08:00–20:30"
        },
        "dp": {
          "source": "dp.NA3555693",
          "rule": "最多停留 3 小時。未滿 2 歲免費。18:00 起可能因客滿限制入場。",
          "window": "09:00–翌日 00:30"
        }
      },
      "warning": "機場另列持卡時段 08:30–18:00，早晚班機請以當日會員 App 及現場安排為準。",
      "aliases": [
        "中華航空",
        "China Airlines Lounge"
      ],
      "sources": [
        "sfo.ci"
      ]
    },
    {
      "code": "SFO",
      "terminal": "國際航廈 A 區",
      "name": "Golden Gate Lounge",
      "place": "過 A 區安檢後向左，上 4 樓後靠右",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NASFO11",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "07:00–20:00"
        },
        "mc": {
          "source": "mc.NASFO11",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "07:00–20:00"
        },
        "dp": {
          "source": "dp.NA338885",
          "rule": "限 A 區出發。最多停留 3 小時。未滿 2 歲免費。11:30–15:30、17:00–23:15 可能限制同行者入場。",
          "window": "09:00–23:15"
        }
      }
    },
    {
      "code": "SFO",
      "terminal": "國際航廈 A 區",
      "name": "Air India Maharajah Lounge",
      "place": "安檢後 4 樓，近 A1 登機門",
      "hours": "07:00–翌日 00:30",
      "methods": {
        "dp": {
          "source": "dp.NA11096191",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "aliases": [
        "印度航空",
        "Maharaja"
      ]
    },
    {
      "code": "SFO",
      "terminal": "國際航廈 A 區",
      "name": "Virgin Atlantic Clubhouse",
      "place": "A 區安檢後左轉，前往 5 樓",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NASFO14",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。請備妥實體或電子會員卡。淋浴每次另收 US$15。",
          "window": "09:00–12:00、17:00–22:30"
        },
        "mc": {
          "source": "mc.NASFO14",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。未滿 2 歲免費。請備妥實體或電子會員卡。",
          "window": "09:00–13:30、18:00–22:30"
        }
      },
      "aliases": [
        "維珍航空",
        "維珍大西洋"
      ],
      "warning": "機場另列 PP 時段 09:00–13:30、18:00–22:30。若持 PP，建議於 09:00–12:00 或 18:00–22:30 前往。",
      "sources": [
        "sfo.vs"
      ]
    },
    {
      "code": "SJC",
      "terminal": "A 航廈",
      "name": "The Club SJC A15",
      "place": "安檢後 3 樓，15 號登機門對面",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.SJC0",
          "rule": "限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.SJC0",
          "rule": "限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi"
    },
    {
      "code": "ONT",
      "terminal": "T4",
      "name": "Aspire Lounge",
      "place": "國內線安檢後左轉，2 樓 410、411 號登機門之間",
      "hours": "週一、三、五、六 04:00–23:00，週二、四、日 04:00–18:00",
      "methods": {
        "pp": {
          "source": "pp.ONT0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.ONT0",
          "rule": "最多停留 3 小時。未滿 2 歲免費。營業至 23:00 的日子，20:00 後可能因客滿限制入場。"
        },
        "dc": {
          "source": "diners.ONT1"
        }
      },
      "features": "點心飲料、Wi-Fi"
    },
    {
      "code": "ONT",
      "terminal": "T2",
      "name": "Aspire Lounge",
      "place": "安檢後左轉，2 樓 209 與 210 號登機門之間",
      "hours": "05:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.NAONT",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NAONT",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "warning": "20:00 後可能限制入場，實際關門時間隨航班調整。"
    },
    {
      "code": "SAN",
      "terminal": "T2",
      "name": "Aspire Lounge",
      "place": "東側安檢後左轉，往 33 號登機門方向，位於 23 與 33 號門之間",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.NASAN10",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NASAN10",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      }
    },
    {
      "code": "SEA",
      "terminal": "A 指廊",
      "name": "The Club SEA",
      "place": "安檢後，A11 登機門對面，可搭航廈電車前往",
      "hours": "05:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.SEA10",
          "rule": "限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.SEA10",
          "rule": "限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi"
    },
    {
      "code": "SEA",
      "terminal": "南衛星廳",
      "name": "The Club SEA",
      "place": "安檢後 S9 登機門上方，搭電梯至夾層",
      "hours": "06:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.SEA0",
          "rule": "限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.SEA0",
          "rule": "限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.SEA6"
        }
      },
      "features": "點心飲料、Wi-Fi"
    },
    {
      "code": "SEA",
      "terminal": "中央航廈",
      "name": "The Centurion Lounge",
      "place": "中央航廈美食街上方夾層，依電梯指標前往",
      "hours": "05:00–22:00",
      "methods": {
        "amex": {
          "source": "amex.SEA0"
        },
        "amexeva": {
          "source": "amex.SEA0",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "amex.SEA0",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "amexNetwork": "centurion"
    },
    {
      "code": "SEA",
      "terminal": "A 指廊",
      "name": "Delta Sky Club · A1",
      "place": "A1 登機門附近",
      "hours": "04:15–23:35",
      "amexNetwork": "delta",
      "methods": {
        "amex": {
          "source": "ax.sea1DL"
        },
        "amexeva": {
          "source": "ax.sea1DL",
          "sameAs": "amex"
        }
      },
      "sources": [
        "ax.sea1DLtime",
        "ax.seaAirport"
      ],
      "aliases": [
        "達美航空",
        "達美飛凡貴賓室",
        "DL"
      ],
      "centurionReview": {
        "note": "西雅圖 A1 館，與 A11 館分開營業。請核對當日航班及票種。",
        "source": "ax.seaAirport"
      }
    },
    {
      "code": "SEA",
      "terminal": "A 指廊",
      "name": "Delta Sky Club · A11",
      "place": "A11 登機門附近",
      "hours": "05:00–22:30",
      "amexNetwork": "delta",
      "methods": {
        "amex": {
          "source": "ax.sea11DL"
        },
        "amexeva": {
          "source": "ax.sea11DL",
          "sameAs": "amex"
        }
      },
      "sources": [
        "ax.sea11DLtime",
        "ax.seaAirport"
      ],
      "aliases": [
        "達美航空",
        "達美飛凡貴賓室",
        "DL"
      ],
      "centurionReview": {
        "note": "西雅圖 A11 的一般 Sky Club。同區的 Delta One Lounge 有獨立資格。",
        "source": "ax.seaAirport"
      }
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
        },
        "amexeva": {
          "source": "axJFK.0",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "axJFK.0",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、酒吧、淋浴",
      "sources": [
        "JFKtime.0"
      ],
      "amexNetwork": "centurion"
    },
    {
      "code": "JFK",
      "terminal": "T1",
      "name": "VIP ONE Lounge",
      "place": "國際線出發層，E、F 報到櫃檯後方，TSA 安檢站旁",
      "hours": "08:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.NAJFK25",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NAJFK25",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.NA502044",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 2 歲免費。入館後可與同行者使用專屬快速安檢通道。"
        }
      },
      "warning": "位於安檢前，請預留通關時間。"
    },
    {
      "code": "JFK",
      "terminal": "T1",
      "name": "Primeclass Lounge",
      "place": "國際線安檢後，8 與 9 號登機門旁",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NAJFK14",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。調酒另收費。",
          "window": "週一、三、五、日 09:00–21:00，週二 09:00、週四 08:30、週六 07:30 開始，均至翌日 01:00"
        },
        "mc": {
          "source": "mc.NAJFK14",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。未滿 2 歲免費。",
          "window": "週一、三、五、日 09:00–21:00，週二 09:00、週四 08:30、週六 07:30 開始，均至翌日 01:00"
        },
        "dp": {
          "source": "dp.NA398594",
          "rule": "最多停留 3 小時。未滿 2 歲免費。前兩杯一般酒精飲品免費，高級酒類另收費。",
          "window": "07:30 起，週二、四、六至翌日 01:00，其餘至 21:00"
        }
      }
    },
    {
      "code": "JFK",
      "terminal": "T1",
      "name": "Turkish Airlines Lounge",
      "place": "國際線安檢後，2 與 3 號登機門之間",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NAJFK21",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。",
          "window": "09:00–00:00"
        },
        "mc": {
          "source": "mc.NAJFK21",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。未滿 2 歲免費。",
          "window": "09:00–00:00"
        },
        "dp": {
          "source": "dp.NA437000",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "09:00–翌日 00:10"
        }
      },
      "note": "請穿著整齊休閒服裝。",
      "aliases": [
        "土耳其航空",
        "土航"
      ]
    },
    {
      "code": "JFK",
      "terminal": "T1",
      "name": "Lufthansa Business Lounge",
      "place": "國際線安檢後左側",
      "hours": "限週二、三 17:30–22:30",
      "methods": {
        "pp": {
          "source": "pp.NAJFK16",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NAJFK16",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "warning": "週四至次週一不接受 PP 或 Mastercard 方案。",
      "aliases": [
        "漢莎航空"
      ]
    },
    {
      "code": "JFK",
      "terminal": "T1",
      "name": "Air France Lounge",
      "place": "國際線安檢後，1 號登機門旁",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NAJFK10",
          "rule": "本人與同行者須出示已確認的當日出發登機證。持卡人須滿 21 歲，兒童須成人陪同。最多停留 3 小時。未滿 2 歲免費。13:00–17:00 可能限流。",
          "window": "07:00–00:00"
        },
        "dp": {
          "source": "dp.NA338886",
          "rule": "持卡人須滿 21 歲，兒童須成人陪同。最多停留 2 小時。未滿 2 歲免費。",
          "window": "07:00–21:00"
        }
      },
      "warning": "週一、三、五、日法航公布 12:00 開館，早班機請留意。",
      "aliases": [
        "法航",
        "法國航空"
      ],
      "sources": [
        "jfk.af"
      ]
    },
    {
      "code": "JFK",
      "terminal": "T4",
      "name": "Virgin Atlantic Clubhouse",
      "place": "安檢後，A4、A5 登機門上方",
      "hours": "05:00–13:30",
      "methods": {
        "pp": {
          "source": "pp.NAJFK22",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。請備妥實體或電子會員卡。淋浴每次另收 US$15。"
        },
        "mc": {
          "source": "mc.NAJFK22",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。未滿 2 歲免費。請備妥實體或電子會員卡。"
        }
      },
      "aliases": [
        "維珍航空",
        "維珍大西洋"
      ]
    },
    {
      "code": "JFK",
      "terminal": "T4",
      "name": "Air India Lounge",
      "place": "國際線安檢後 4 樓，A5 附近",
      "hours": "08:00–22:30",
      "methods": {
        "pp": {
          "source": "pp.NAJFK33",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NAJFK33",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "aliases": [
        "印度航空",
        "Maharaja"
      ]
    },
    {
      "code": "LGA",
      "terminal": "B 航廈",
      "name": "The Centurion Lounge",
      "place": "4 樓，近東側指廊人行天橋入口",
      "hours": "05:00–22:00，週六至 21:00",
      "methods": {
        "amex": {
          "source": "amex.LGA1"
        },
        "amexeva": {
          "source": "amex.LGA1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "amex.LGA1",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "amexNetwork": "centurion"
    },
    {
      "code": "BOS",
      "terminal": "C 航廈",
      "name": "The Lounge",
      "place": "安檢後 1 樓，C19 登機門對面",
      "hours": "06:00–22:00，週一、三、六至 22:30",
      "methods": {
        "pp": {
          "source": "pp.BOS0",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.BOS0",
          "rule": "限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.BOS10"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "40–42 號登機門無法前往。14:30–20:00 可能限制入場。"
    },
    {
      "code": "BOS",
      "terminal": "E 航廈",
      "name": "Air France Lounge",
      "place": "國際線安檢後右轉，循 E4 指標搭專用電梯或走樓梯前往",
      "hours": "08:00–13:30",
      "methods": {
        "pp": {
          "source": "pp.NABOS8",
          "rule": "持卡人須滿 21 歲。最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NABOS8",
          "rule": "持卡人須滿 21 歲。最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.NA338878",
          "rule": "限預定起飛前 3 小時內入場。最多停留 2 小時。未滿 21 歲不得入場。法航及荷航旅客優先。"
        }
      },
      "aliases": [
        "法航",
        "法國航空"
      ]
    },
    {
      "code": "IAD",
      "terminal": "A 指廊",
      "name": "Air France - KLM Lounge",
      "place": "安檢後搭 AeroTrain 往 A 指廊，A19 旁、A22 對面",
      "hours": "07:30–21:00",
      "methods": {
        "pp": {
          "source": "pp.IAD1",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.IAD1",
          "rule": "限預定起飛前 3 小時內入場。本人及同行者均須出示已確認的當日登機證。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "每日 15:00–20:00 不接受此兩項方案入場，其他時段亦可能限流。",
      "sources": [
        "iad.map"
      ]
    },
    {
      "code": "IAD",
      "terminal": "B 指廊",
      "name": "Turkish Airlines Lounge",
      "place": "安檢後上樓右轉，B43 登機門附近",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NAIAD11",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 2 歲免費。",
          "window": "07:15–21:30"
        },
        "mc": {
          "source": "mc.NAIAD11",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 2 歲免費。",
          "window": "07:15–22:00"
        }
      },
      "aliases": [
        "土耳其航空",
        "土航"
      ]
    },
    {
      "code": "IAD",
      "terminal": "A 指廊",
      "name": "Virgin Atlantic Clubhouse",
      "place": "安檢後，A32 登機門對面",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NAIAD8",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。請備妥實體或電子會員卡。淋浴每次另收 US$15。",
          "window": "08:00–15:00、19:00–22:00，週四改為 08:00–16:30、20:30–22:00，週五晚間 19:15 起"
        },
        "mc": {
          "source": "mc.NAIAD8",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。未滿 2 歲免費。請備妥實體或電子會員卡。",
          "window": "09:00–18:00"
        }
      },
      "aliases": [
        "維珍航空",
        "維珍大西洋"
      ]
    },
    {
      "code": "DCA",
      "terminal": "T2",
      "name": "The Centurion Lounge",
      "place": "2 樓南安檢站後，服務台對面",
      "hours": "05:00–21:00，週六至 19:00",
      "methods": {
        "amex": {
          "source": "amex.DCA1"
        },
        "amexeva": {
          "source": "amex.DCA1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "amex.DCA1",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "amexNetwork": "centurion"
    },
    {
      "code": "ORD",
      "terminal": "T5",
      "name": "Wingtips Lounge Chicago",
      "place": "安檢後，近 M19 登機門",
      "hours": "09:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.ORD2",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.ORD2",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi"
    },
    {
      "code": "ORD",
      "terminal": "T5",
      "name": "Air France Lounge",
      "place": "安檢及免稅店後左轉，M17 附近右側",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NAORD11",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著上衣及鞋子。",
          "window": "05:00–22:30"
        },
        "mc": {
          "source": "mc.NAORD11",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著上衣及鞋子。",
          "window": "05:00–20:00"
        }
      },
      "warning": "法航公布 05:30 開館。12:00–17:00 可能限制持卡入場。",
      "aliases": [
        "法航",
        "法國航空"
      ],
      "sources": [
        "ord.af"
      ]
    },
    {
      "code": "ORD",
      "terminal": "T5",
      "name": "Swissport Lounge",
      "place": "安檢後右轉，M13 附近，達美貴賓室對面",
      "hours": "07:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.NAORD10",
          "rule": "限預定起飛前 3 小時內入場。最多停留 3 小時。請穿著整齊休閒服裝，不可穿涼鞋。"
        },
        "mc": {
          "source": "mc.NAORD10",
          "rule": "限預定起飛前 3 小時內入場。未滿 4 歲免費，須穿鞋。"
        }
      },
      "warning": "15:00–20:30 可能限制入場。"
    },
    {
      "code": "ATL",
      "terminal": "F 指廊",
      "name": "The Club ATL",
      "place": "安檢後夾層，禮拜堂旁",
      "hours": "06:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.ATL0",
          "rule": "最多停留 2.5 小時。限預定起飛前 2.5 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.ATL0",
          "rule": "限預定起飛前 2.5 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "13:00–22:00 可能限制入場。"
    },
    {
      "code": "ATL",
      "terminal": "E 指廊",
      "name": "The Centurion Lounge",
      "place": "近 E11 登機門",
      "hours": "06:00–23:00",
      "methods": {
        "amex": {
          "source": "amex.ATL1"
        },
        "amexeva": {
          "source": "amex.ATL1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "amex.ATL1",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "amexNetwork": "centurion"
    },
    {
      "code": "ATL",
      "terminal": "F 指廊",
      "name": "Poppin",
      "place": "安檢後夾層，The Club ATL 旁",
      "hours": "11:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.NAATL24",
          "rule": "限預定起飛前 2.5 小時內入場，最多停留 2.5 小時。未滿 2 歲免費，未滿 18 歲須成人陪同。"
        },
        "mc": {
          "source": "mc.NAATL24",
          "rule": "限預定起飛前 2.5 小時內入場。未滿 2 歲免費，未滿 18 歲須成人陪同。免費酒類限啤酒及葡萄酒。"
        }
      }
    },
    {
      "code": "MIA",
      "terminal": "D、E 指廊",
      "name": "Turkish Airlines Lounge",
      "place": "北航廈 E 指廊安檢後 2 樓，電扶梯左側。D 指廊可經連通道前往",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.MIA0",
          "rule": "最多停留 3 小時。入場須穿著上衣及鞋子。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.MIA0",
          "rule": "最多停留 3 小時。入場須穿著上衣及鞋子。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.MIA14"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "aliases": [
        "土耳其航空",
        "土航"
      ]
    },
    {
      "code": "MIA",
      "terminal": "北航廈",
      "name": "The Centurion Lounge",
      "place": "北航廈 4 樓，D14 登機門對面",
      "hours": "05:00–22:00",
      "methods": {
        "amex": {
          "source": "amex.MIA1"
        },
        "amexeva": {
          "source": "amex.MIA1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "amex.MIA1",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "amexNetwork": "centurion"
    },
    {
      "code": "MIA",
      "terminal": "H、J 指廊",
      "name": "Turkish Airlines Lounge",
      "place": "南航廈安檢後，在 H 與 J 指廊之間搭電梯至 3 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.NAMIA15",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。請穿著整齊休閒服裝，須穿上衣及鞋子。"
        },
        "mc": {
          "source": "mc.NAMIA15",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。請穿著整齊休閒服裝，須穿上衣及鞋子。"
        }
      },
      "aliases": [
        "土耳其航空",
        "土航"
      ]
    },
    {
      "code": "DFW",
      "terminal": "D 航廈",
      "name": "The Club DFW",
      "place": "安檢後夾層，近 D27 登機門",
      "hours": "04:00–22:30",
      "methods": {
        "pp": {
          "source": "pp.DFW0",
          "rule": "限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.DFW0",
          "rule": "限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.DFW7"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "其他航廈旅客可搭 Skylink 前往，請預留往返時間。"
    },
    {
      "code": "DFW",
      "terminal": "D 航廈",
      "name": "The Centurion Lounge",
      "place": "D12 登機門對面",
      "hours": "05:30–22:00",
      "methods": {
        "amex": {
          "source": "amex.DFW0"
        },
        "amexeva": {
          "source": "amex.DFW0",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "amex.DFW0",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "amexNetwork": "centurion"
    },
    {
      "code": "DFW",
      "terminal": "E 航廈",
      "name": "Plaza Premium Lounge",
      "place": "國內線安檢後，E31 登機門附近",
      "hours": "06:00–20:00",
      "methods": {
        "pp": {
          "source": "pp.NADFW14",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NADFW14",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.NA399774",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "aliases": [
        "環亞"
      ]
    },
    {
      "code": "DFW",
      "terminal": "D 航廈",
      "name": "Plaza Premium Lounge",
      "place": "國際線 D18 安檢後搭電扶梯上樓，D15 對面",
      "hours": "07:00–23:00",
      "methods": {
        "dp": {
          "source": "dp.NA10851226",
          "rule": "最多停留 2 小時。未滿 2 歲免費。單點餐食及高級酒類另計。"
        }
      },
      "aliases": [
        "環亞"
      ]
    },
    {
      "code": "DFW",
      "terminal": "D 航廈",
      "name": "Plaza Premium First",
      "place": "國際線 D18 安檢後搭電扶梯上樓，D15 對面",
      "hours": "07:00–22:00",
      "methods": {
        "dp": {
          "source": "dp.NA10851035",
          "rule": "最多停留 2 小時。未滿 2 歲免費。淋浴另收費。"
        }
      },
      "warning": "龍騰列至 23:00，館方公布 22:00 關門。請確認方案包含 First 館。",
      "aliases": [
        "環亞",
        "優逸庭",
        "環亞"
      ],
      "sources": [
        "dfw.first"
      ]
    },
    {
      "code": "IAH",
      "terminal": "D 航廈",
      "name": "KLM Crown Lounge",
      "place": "安檢後近 D16 登機門",
      "hours": "06:00–21:00",
      "methods": {
        "pp": {
          "source": "pp.IAH1",
          "rule": "最多停留 3 小時。兒童須由成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.IAH1",
          "rule": "最多停留 3 小時。兒童須由成人陪同。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.IAH6"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "12:30–21:00 可能限制入場，營業時間隨航班調整。"
    },
    {
      "code": "IAH",
      "terminal": "D 航廈",
      "name": "The Centurion Lounge",
      "place": "近 D6 登機門，搭電梯至入口",
      "hours": "06:00–21:30",
      "methods": {
        "amex": {
          "source": "amex.IAH1"
        },
        "amexeva": {
          "source": "amex.IAH1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "amex.IAH1",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "warning": "擴建期間座位及設施有限，可能臨時閉館。",
      "amexNetwork": "centurion"
    },
    {
      "code": "IAH",
      "terminal": "D 航廈",
      "name": "Air France Lounge",
      "place": "國際線安檢後，D18B 登機門對面",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NAIAH7",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "11:30–16:30"
        },
        "mc": {
          "source": "mc.NAIAH7",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "12:30–17:30"
        },
        "dp": {
          "source": "dp.NA338882",
          "rule": "最多停留 2 小時。未滿 2 歲免費。酒精飲品限年滿 21 歲，每人最多 3 杯。",
          "window": "11:30–16:30"
        }
      },
      "warning": "下午保留給航空公司旅客，持卡入場請依各方案時段。",
      "aliases": [
        "法航",
        "法國航空"
      ]
    },
    {
      "code": "DEN",
      "terminal": "C 指廊",
      "name": "The Centurion Lounge",
      "place": "C46、C48 登機門之間，搭電扶梯上夾層",
      "hours": "05:00–22:00",
      "methods": {
        "amex": {
          "source": "amex.DEN0"
        },
        "amexeva": {
          "source": "amex.DEN0",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "amex.DEN0",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "amexNetwork": "centurion"
    },
    {
      "code": "PHX",
      "terminal": "T3",
      "name": "Escape Lounges",
      "place": "安檢後 4 樓，E 與 F 登機區交會處",
      "hours": "04:30–22:00",
      "methods": {
        "pp": {
          "source": "pp.PHX0",
          "rule": "限預定起飛前 3 小時內入場。兒童須由成人陪同。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.PHX0",
          "rule": "限預定起飛前 3 小時內入場。兒童須由成人陪同。請穿著整齊休閒服裝。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.PHX6"
        },
        "amex": {
          "source": "ax.phx3"
        },
        "amexeva": {
          "source": "ax.phx3",
          "sameAs": "amex"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "amexNetwork": "escape",
      "sources": [
        "ax.phoenix",
        "ax.phxT3"
      ],
      "centurionReview": {
        "note": "T3 可另走 PP。若以美運卡進入，當日不可再使用鳳凰城 Centurion Lounge。",
        "source": "ax.phxT3"
      }
    },
    {
      "code": "PHX",
      "terminal": "T4",
      "name": "The Centurion Lounge",
      "place": "安檢後 3 樓，B21、B22 登機門附近，與 Escape 共用入口",
      "hours": "06:00–21:00",
      "amexNetwork": "centurion",
      "methods": {
        "amex": {
          "source": "ax.phx"
        },
        "amexeva": {
          "source": "ax.phx",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.phx",
          "terms": "ax.centurion"
        }
      },
      "sources": [
        "ax.phxtime",
        "ax.phoenix"
      ],
      "warning": "早晚開放時間可能調整，建議安排在 07:00–20:00 間使用。持美運卡當日僅能擇一使用此館或鳳凰城 Escape。"
    },
    {
      "code": "PHX",
      "terminal": "T4",
      "name": "Escape Lounges",
      "place": "B22 登機門對面上層，與 Centurion Lounge 共用入口",
      "hours": "05:00–22:00",
      "amexNetwork": "escape",
      "methods": {
        "amex": {
          "source": "ax.phx4"
        },
        "amexeva": {
          "source": "ax.phx4",
          "sameAs": "amex"
        }
      },
      "sources": [
        "ax.phoenix",
        "ax.phxtime",
        "ax.phxT4"
      ],
      "centurionReview": {
        "note": "T4 與 Centurion Lounge 共用入口。持美運卡當日須擇一使用。鳳凰城機場明列 PP 僅限 T3。",
        "source": "ax.phxT4"
      }
    },
    {
      "code": "SLC",
      "terminal": "B 指廊",
      "name": "The Centurion Lounge",
      "place": "近 B31 登機門",
      "hours": "04:45–23:15",
      "methods": {
        "amex": {
          "source": "amex.SLC1"
        },
        "amexeva": {
          "source": "amex.SLC1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "amex.SLC1",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "amexNetwork": "centurion"
    },
    {
      "code": "LAS",
      "terminal": "T3",
      "name": "The Club LAS",
      "place": "安檢後 E2 登機門對面",
      "hours": "05:00–00:00",
      "methods": {
        "pp": {
          "source": "pp.LAS0",
          "rule": "最多停留 3 小時。限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.LAS0",
          "rule": "限預定起飛前 3 小時內入場。未滿 18 歲須由成人陪同。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.LAS3"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "16:00–22:00 可能因客滿限制入場。"
    },
    {
      "code": "LAS",
      "terminal": "D 指廊",
      "name": "The Centurion Lounge",
      "place": "D1 登機門對面",
      "hours": "05:00–23:00",
      "methods": {
        "amex": {
          "source": "amex.LAS1"
        },
        "amexeva": {
          "source": "amex.LAS1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "amex.LAS1",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、Wi-Fi、淋浴",
      "amexNetwork": "centurion"
    },
    {
      "code": "LAS",
      "terminal": "D 指廊",
      "name": "Sidecar by The Centurion Lounge",
      "place": "D 指廊，從 D1 登機門對面的 Centurion Lounge 步行可達",
      "hours": "08:00–22:00",
      "amexNetwork": "sidecar",
      "methods": {
        "amex": {
          "source": "ax.las"
        },
        "amexeva": {
          "source": "ax.las",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.las",
          "terms": "ax.centurion"
        }
      },
      "sources": [
        "ax.lasTime",
        "ax.lasInfo",
        "ax.lasLaunch"
      ],
      "features": "掃描桌上 QR Code 點選小盤料理及飲品，送餐到座。",
      "note": "2026.03.04 開幕。與一般館分開，座位有限，同行者可能分桌。未滿 21 歲可用座位較少。",
      "aliases": [
        "小型貴賓室",
        "小型館",
        "迷你貴賓室",
        "迷你館"
      ]
    },
    {
      "code": "LAS",
      "terminal": "D 指廊",
      "name": "The Club LAS",
      "place": "D 登機區 2 樓，往 D33 方向。從 T1 搭藍線、T3 搭紅線電車前往",
      "hours": "05:00–23:30",
      "methods": {
        "pp": {
          "source": "pp.NALAS4",
          "rule": "限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲無法入場，未滿 18 歲須成人陪同。"
        },
        "mc": {
          "source": "mc.NALAS4",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。未滿 18 歲須成人陪同。淋浴另收費。"
        }
      },
      "warning": "11:00–16:00 可能限制入場。攜帶未滿 2 歲幼兒時，PP 與 Mastercard 的規定不同。",
      "aliases": [
        "T1",
        "Terminal 1"
      ]
    },
    {
      "code": "CLT",
      "terminal": "D/E 指廊",
      "name": "The Centurion Lounge",
      "place": "安檢後，D 與 E 指廊交會處的夾層",
      "hours": "05:30–22:30",
      "amexNetwork": "centurion",
      "methods": {
        "amex": {
          "source": "ax.clt"
        },
        "amexeva": {
          "source": "ax.clt",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.clt",
          "terms": "ax.centurion"
        }
      },
      "features": "餐飲、家庭室、淋浴",
      "sources": [
        "ax.cltTime"
      ]
    },
    {
      "code": "CLT",
      "terminal": "A 指廊",
      "name": "The Club CLT",
      "place": "安檢後往 A21–A29 方向，抵達 A22、A21 前左側",
      "hours": "05:00–21:30",
      "methods": {
        "pp": {
          "source": "pp.NACLT5",
          "rule": "限預定起飛前 2.5 小時內入場。未滿 2 歲免費，未滿 18 歲須成人陪同。"
        },
        "mc": {
          "source": "mc.NACLT5",
          "rule": "限預定起飛前 2.5 小時內入場。未滿 2 歲免費，未滿 18 歲須成人陪同。"
        }
      },
      "warning": "14:00–18:30 可能因客滿限制入場。"
    },
    {
      "code": "YVR",
      "terminal": "國際線",
      "name": "Plaza Premium Lounge (International Departures)",
      "place": "國際線出境後 D 指廊 4 樓，D67 與 D68 之間。赴美旅客請往 E 區",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.YVR0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "06:30–翌日 01:00"
        },
        "mc": {
          "source": "mc.YVR0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "06:30–翌日 01:00"
        },
        "dp": {
          "source": "dp.YVR0",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "06:30–翌日 01:30"
        },
        "vca": {
          "source": "ca.YVR",
          "rule": "入場時段以 Visa Airport Companion 顯示為準。"
        },
        "amex": {
          "source": "ax.ppYVR",
          "rule": "限年滿 18 歲的持卡人搭乘非美國線國際航班出發。直接出示美運卡最多停留 3 小時，使用 Priority Pass 則為 2 小時。未滿 2 歲兒童由成人陪同可免費入場。",
          "window": "06:30–翌日 01:00"
        },
        "amexeva": {
          "source": "ax.ppYVR",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限國際線出發，不含赴美航班。憑符合資格的美運卡最多停留 3 小時，PP 最多 2 小時。館方營業時間為 06:30–翌日 01:00，黑卡入場時段依館方規定。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "amexNetwork": "plaza",
      "sources": [
        "ax.hrYVR",
        "ax.opYVR"
      ],
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "國際線 International"
      ]
    },
    {
      "code": "YVR",
      "terminal": "國內線",
      "name": "Plaza Premium Lounge · 國內線 B15",
      "place": "國內線安檢後，3 樓，近 B15 登機門",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NAYVR9",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:00–22:00"
        },
        "mc": {
          "source": "mc.NAYVR9",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:00–22:00"
        },
        "dp": {
          "source": "dp.NA101135",
          "rule": "限預定起飛前 3 小時內入場。最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:00–20:30"
        }
      },
      "aliases": [
        "環亞",
        "加拿大國內線 Domestic"
      ],
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "YVR",
      "terminal": "國內線",
      "name": "Plaza Premium Lounge · 國內線 C29",
      "place": "國內線安檢後，3 樓 C 指廊，近 C29 登機門",
      "hours": "06:45–20:30",
      "methods": {
        "pp": {
          "source": "pp.NAYVR11",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NAYVR11",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "aliases": [
        "環亞",
        "加拿大國內線 Domestic"
      ],
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "YVR",
      "terminal": "赴美線",
      "name": "Plaza Premium Lounge · 赴美線",
      "place": "赴美線安檢後，3 樓，E87 對面、E88 附近",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NAYVR10",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "週一至四 04:45–21:00，週五至日 04:45–22:00"
        },
        "mc": {
          "source": "mc.NAYVR10",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "週一至四 04:45–21:00，週五至日 04:45–22:00"
        },
        "dp": {
          "source": "dp.NA101134",
          "rule": "限預定起飛前 3 小時內入場。最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:00–21:00"
        }
      },
      "aliases": [
        "環亞",
        "赴美線 美國線 US Transborder 美國預先清關"
      ],
      "departureZones": [
        "us"
      ]
    },
    {
      "code": "YYZ",
      "terminal": "T3",
      "name": "Plaza Premium Lounge (International Departures)",
      "place": "國際線安檢後，C32 搭電梯至 AT 轉機層。赴美線請往 A 區",
      "hours": "05:30 起，關門時間依方案",
      "methods": {
        "pp": {
          "source": "pp.YYZ0",
          "rule": "最多停留 2 小時。加拿大國內線及赴美旅客無法使用。未滿 2 歲免費。",
          "window": "05:30–00:00"
        },
        "mc": {
          "source": "mc.YYZ0",
          "rule": "最多停留 2 小時。加拿大國內線及赴美旅客無法使用。未滿 2 歲免費。",
          "window": "05:30–翌日 01:00"
        },
        "dc": {
          "source": "diners.YYZ5",
          "rule": "入場時段請查 Diners Club Travel Tools。"
        },
        "vca": {
          "source": "ca.YYZ",
          "rule": "入場時段以 Visa Airport Companion 顯示為準。"
        },
        "amex": {
          "source": "ax.ppYYZ",
          "rule": "限年滿 18 歲的持卡人從第三航廈搭乘非美國線國際航班出發。未滿 2 歲兒童由成人陪同可免費入場。",
          "window": "05:30–00:00"
        },
        "amexeva": {
          "source": "ax.ppYYZ",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "僅限 T3 非美國線國際出發，不含加拿大國內線。從 C32 附近搭電梯至 AT 層。館方營業時間為 05:30–翌日 01:00，黑卡入場時段依館方規定。"
        },
        "dp": {
          "source": "dp.NA101129",
          "rule": "限預定起飛前 3 小時內入場。最多停留 2 小時。未滿 2 歲免費。限非美國線國際出發。",
          "window": "05:30–00:00"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "amexNetwork": "plaza",
      "sources": [
        "ax.hrYYZ",
        "ax.opYYZ"
      ],
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "國際線 International"
      ]
    },
    {
      "code": "YYZ",
      "terminal": "T1",
      "name": "Plaza Premium Lounge · 國內線",
      "place": "國內線安檢後，3 樓，D20 附近右轉",
      "hours": "05:30–00:00",
      "methods": {
        "pp": {
          "source": "pp.NAYYZ3",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NAYYZ3",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.NA101131",
          "rule": "限預定起飛前 3 小時內入場。最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "aliases": [
        "環亞",
        "加拿大國內線 Domestic"
      ],
      "departureZones": [
        "dom"
      ],
      "warning": "持卡入場限加拿大國內線。持航空公司邀請函者請依報到櫃檯指示。"
    },
    {
      "code": "YYZ",
      "terminal": "T1",
      "name": "Plaza Premium Lounge · 赴美線",
      "place": "赴美線安檢後，F33 至 F55 之間，靠近 F53、F55",
      "hours": "05:30–21:00",
      "methods": {
        "pp": {
          "source": "pp.NAYYZ2",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NAYYZ2",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.NA101127",
          "rule": "限預定起飛前 3 小時內入場。最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "aliases": [
        "環亞",
        "赴美線 美國線 US Transborder 美國預先清關"
      ],
      "departureZones": [
        "us"
      ]
    },
    {
      "code": "YYZ",
      "terminal": "T3",
      "name": "Plaza Premium Lounge · 國內線",
      "place": "國內線安檢後，B22 與 B24 登機門之間",
      "hours": "05:30–22:00",
      "methods": {
        "pp": {
          "source": "pp.NAYYZ4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NAYYZ4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "aliases": [
        "環亞",
        "加拿大國內線 Domestic"
      ],
      "departureZones": [
        "dom"
      ],
      "warning": "整修期間照常營業，部分區域可能暫停開放。"
    },
    {
      "code": "YYZ",
      "terminal": "T3",
      "name": "Plaza Premium Lounge · 赴美線",
      "place": "赴美線安檢後，A10 附近，搭電梯至 T 層",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NAYYZ6",
          "rule": "最多停留 2 小時。",
          "window": "05:30–19:00"
        },
        "mc": {
          "source": "mc.NAYYZ6",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:30–19:00"
        },
        "dp": {
          "source": "dp.NA356970",
          "rule": "限預定起飛前 3 小時內入場。最多停留 2 小時。未滿 2 歲免費。",
          "window": "05:30–19:30"
        }
      },
      "aliases": [
        "環亞",
        "赴美線 美國線 US Transborder 美國預先清關"
      ],
      "departureZones": [
        "us"
      ]
    },
    {
      "code": "YUL",
      "terminal": "主航廈",
      "name": "Air France Lounge",
      "place": "非美國線國際出境區，護照查驗後 1 樓，55 與 57 號登機門之間",
      "hours": "法航公布 05:00–22:00，持卡時段依方案",
      "methods": {
        "pp": {
          "source": "pp.YUL1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "04:00–22:00"
        },
        "mc": {
          "source": "mc.YUL1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.YUL8"
        },
        "vca": {
          "source": "ca.YUL"
        },
        "dp": {
          "source": "dp.NA406026",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "04:00–22:00",
          "specialWindow": {
            "start": "2026-12-28",
            "end": "2027-01-04",
            "hours": "07:00–翌日 00:15"
          }
        }
      },
      "features": "點心飲料、Wi-Fi",
      "warning": "15:30–18:30 限符合資格的法航、荷航旅客，其他時段兩航優先。清晨入場請先確認開館時間。",
      "sources": [
        "yul.op"
      ],
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "法航",
        "法國航空"
      ],
      "timeZone": "America/Toronto"
    },
    {
      "code": "YUL",
      "terminal": "赴美線",
      "name": "Salon Odyssée Desjardins Plaza Premium Lounge",
      "place": "赴美預先清關區 2 樓，81 號登機門上方",
      "hours": "04:00–20:00",
      "methods": {
        "dp": {
          "source": "dp.NA3558139",
          "rule": "限搭乘 72–89 號登機門出發的赴美航班。限預定起飛前 3 小時內入場。最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "aliases": [
        "環亞",
        "赴美線 美國線 US Transborder 美國預先清關"
      ],
      "departureZones": [
        "us"
      ]
    },
    {
      "code": "YYC",
      "terminal": "A 指廊",
      "name": "Aspire Lounge · 國內線",
      "place": "國內線安檢後右轉，A21 附近",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "pp.NAYYC7",
          "rule": "限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NAYYC7",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "aliases": [
        "加拿大國內線 Domestic"
      ]
    },
    {
      "code": "YYC",
      "terminal": "B 指廊",
      "name": "WestJet Elevation Lounge",
      "place": "國內線航廈 2 樓，A、B、C 指廊及國際線 D 指廊旅客可用",
      "hours": "05:00–22:15",
      "methods": {
        "pp": {
          "source": "pp.NAYYC6",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。請穿著整齊。"
        },
        "mc": {
          "source": "mc.NAYYC6",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。未滿 2 歲免費。請穿著整齊。"
        },
        "dp": {
          "source": "dp.NA436800",
          "rule": "限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "warning": "赴美線無法前往。D 區旅客請先於國際航廈託運行李，從 B 或 C 安檢入場，再經 C70–C74 附近通道前往 D 區。",
      "aliases": [
        "西捷航空",
        "加拿大國內線 Domestic",
        "國際線 International"
      ],
      "departureZones": [
        "dom",
        "intl"
      ]
    },
    {
      "code": "YYC",
      "terminal": "D 指廊",
      "name": "Aspire Lounge · 國際線",
      "place": "D 區安檢後依 Lounge 指標至 Chili’s，經接待區搭電梯上樓",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.NAYYC4",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。未滿 2 歲免費。",
          "window": "06:30–20:30"
        },
        "mc": {
          "source": "mc.NAYYC4",
          "rule": "本人與同行者須出示已確認的當日出發登機證。限預定起飛前 3 小時內入場。未滿 2 歲免費。",
          "window": "06:30–20:30"
        },
        "dp": {
          "source": "dp.NA346800",
          "rule": "限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。11:00 前不供酒。",
          "window": "06:30–20:30，週一、四至 19:30"
        }
      },
      "warning": "僅供 D 區國際線出發。",
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "國際線 International"
      ]
    },
    {
      "code": "YYC",
      "terminal": "E 指廊",
      "name": "Aspire Lounge · 赴美線",
      "place": "E 區安檢後穿過免稅店，左側靠近 E70",
      "hours": "04:30–19:00",
      "methods": {
        "pp": {
          "source": "pp.NAYYC3",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.NAYYC3",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "dp.NA101139",
          "rule": "限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "warning": "限從 E 區出發的赴美旅客。",
      "departureZones": [
        "us"
      ],
      "aliases": [
        "赴美線 美國線 US Transborder 美國預先清關"
      ]
    },
    {
      "code": "MEX",
      "terminal": "T1",
      "name": "The Lounge Mexico by Global Lounge Network",
      "place": "安檢後經 J 入口及免稅店，31 號登機門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.MEX0",
          "rule": "最多停留 4 小時。限 T1 出發旅客，每位持卡人可免費攜帶 1 名未滿 12 歲兒童。"
        },
        "mc": {
          "source": "mc.MEX0",
          "rule": "最多停留 4 小時。限 T1 出發旅客，每位持卡人可免費攜帶 1 名未滿 12 歲兒童。"
        },
        "dc": {
          "source": "diners.MEX14"
        }
      },
      "features": "點心飲料、Wi-Fi"
    },
    {
      "code": "MEX",
      "terminal": "T1",
      "name": "The Centurion Lounge · B 區",
      "place": "國內線 B 區，近 10 號登機門",
      "hours": "05:00–23:00",
      "amexNetwork": "mexico",
      "methods": {
        "amex": {
          "source": "ax.mex10"
        },
        "amexblack": {
          "source": "ax.mex10",
          "terms": "ax.directory"
        }
      },
      "note": "部分餐點另計費。"
    },
    {
      "code": "MEX",
      "terminal": "T1",
      "name": "The Centurion Lounge · 17–18 號門",
      "place": "國內線，近 17、18 號登機門",
      "hours": "05:00–22:00",
      "amexNetwork": "mexico",
      "methods": {
        "amex": {
          "source": "ax.mex17"
        },
        "amexblack": {
          "source": "ax.mex17",
          "terms": "ax.directory"
        }
      }
    },
    {
      "code": "MEX",
      "terminal": "T1",
      "name": "The Centurion Lounge · 國際線",
      "place": "國際線安檢後，近 23 號登機門",
      "hours": "05:00–22:00",
      "amexNetwork": "mexico",
      "methods": {
        "amex": {
          "source": "ax.mex23"
        },
        "amexblack": {
          "source": "ax.mex23",
          "terms": "ax.directory"
        }
      }
    },
    {
      "code": "MEX",
      "terminal": "T2",
      "name": "The Centurion Lounge",
      "place": "安檢後搭電梯或電扶梯到夾層，沿走廊再上樓",
      "hours": "05:00–23:00",
      "amexNetwork": "mexico",
      "methods": {
        "amex": {
          "source": "ax.mex2"
        },
        "amexblack": {
          "source": "ax.mex2",
          "terms": "ax.directory"
        }
      }
    },
    {
      "code": "MEX",
      "terminal": "T1",
      "name": "The Grand Lounge Elite",
      "place": "由 G 入口通過安檢後右轉，往 H 登機區",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.NAMEX13",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "mc.NAMEX13",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        }
      }
    },
    {
      "code": "MEX",
      "terminal": "T2",
      "name": "VIPort Lounge",
      "place": "安檢後左轉，75 號登機門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.NAMEX22",
          "rule": "最多停留 3 小時。未滿 5 歲免費。客滿時可登記候位，餐飲限館內享用。"
        },
        "mc": {
          "source": "mc.NAMEX22",
          "rule": "最多停留 3 小時。未滿 5 歲免費。每位成人限 3 杯酒精飲品，餐飲限館內享用。"
        }
      }
    },
    {
      "code": "MEX",
      "terminal": "T2",
      "name": "The Harmony Lounge",
      "place": "安檢後搭電梯至 1 樓，出電梯左轉",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.NAMEX45",
          "rule": "最多停留 4 小時。每位持卡人可免費攜帶 1 名未滿 12 歲兒童。"
        },
        "mc": {
          "source": "mc.NAMEX45",
          "rule": "最多停留 4 小時。每位持卡人可免費攜帶 1 名未滿 12 歲兒童。"
        }
      }
    },
    {
      "code": "MTY",
      "terminal": "A 航廈",
      "name": "The Centurion Lounge",
      "place": "近 4 號登機門",
      "hours": "05:00–22:00",
      "amexNetwork": "mexico",
      "methods": {
        "amex": {
          "source": "ax.mtyA"
        },
        "amexblack": {
          "source": "ax.mtyA",
          "terms": "ax.directory"
        }
      },
      "note": "週六可能提前至 21:00 關閉。"
    },
    {
      "code": "MTY",
      "terminal": "B 航廈",
      "name": "The Centurion Lounge",
      "place": "4 號登機門對面",
      "hours": "05:00–22:00",
      "amexNetwork": "mexico",
      "methods": {
        "amex": {
          "source": "ax.mtyB"
        },
        "amexblack": {
          "source": "ax.mtyB",
          "terms": "ax.directory"
        }
      },
      "note": "週六可能提前至 21:00 關閉。"
    },
    {
      "code": "MTY",
      "terminal": "A 航廈",
      "name": "OMA Premium Lounge",
      "place": "安檢後搭電扶梯上樓右轉，再搭另一座電扶梯下樓至 12 號登機門",
      "hours": "05:00–21:30",
      "methods": {
        "pp": {
          "source": "pp.NAMTY8",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 5 歲免費，每位成人限 3 杯免費酒精飲品。餐飲限館內享用。"
        },
        "mc": {
          "source": "mc.NAMTY8",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 5 歲免費，每位成人限 3 杯免費酒精飲品。餐飲限館內享用。"
        }
      }
    },
    {
      "code": "MTY",
      "terminal": "B 航廈",
      "name": "OMA Premium Lounge",
      "place": "安檢後左轉約 50 公尺，左側往 2 樓的樓梯對面",
      "hours": "05:00–21:30",
      "methods": {
        "pp": {
          "source": "pp.NAMTY10",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 5 歲免費，每位成人限 3 杯免費酒精飲品。餐飲限館內享用。"
        },
        "mc": {
          "source": "mc.NAMTY10",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 5 歲免費，每位成人限 3 杯免費酒精飲品。餐飲限館內享用。"
        }
      }
    },
    {
      "code": "MTY",
      "terminal": "C 航廈",
      "name": "OMA Premium Lounge",
      "place": "限國內線，安檢後右轉至登機區",
      "hours": "05:00–21:30",
      "methods": {
        "pp": {
          "source": "pp.NAMTY9",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 5 歲免費，每位成人限 3 杯免費酒精飲品。餐飲限館內享用。"
        },
        "mc": {
          "source": "mc.NAMTY9",
          "rule": "本人與同行者須出示已確認的當日出發登機證。最多停留 3 小時。未滿 5 歲免費，每位成人限 3 杯免費酒精飲品。餐飲限館內享用。"
        }
      }
    },
    {
      "code": "TIJ",
      "terminal": "主航廈",
      "name": "VIP Lounge",
      "place": "安檢後右側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.NATIJ2",
          "rule": "最多停留 3 小時。未滿 7 歲免費。僅有手提行李的旅客可憑會員卡及登機證使用專屬快速安檢。"
        },
        "mc": {
          "source": "mc.NATIJ2",
          "rule": "最多停留 3 小時。未滿 7 歲免費。僅有手提行李的旅客可憑會員卡及登機證使用專屬快速安檢。"
        }
      },
      "note": "快速安檢入口位於一般安檢前，經 Carl’s Jr. 旁通道上 2 樓。"
    },
    {
      "code": "PTY",
      "terminal": "T1",
      "name": "Copa Club",
      "place": "國際線安檢後 2 樓，130、133 號登機門上方",
      "hours": "05:30–22:15",
      "methods": {
        "pp": {
          "source": "la.pPTY3",
          "rule": "須年滿 18 歲，限起飛前 5 小時內入場，最多攜伴 1 人，費用依方案計算。未滿 2 歲免費，兒童須由成人陪同。"
        },
        "mc": {
          "source": "la.mPTY3",
          "rule": "須年滿 18 歲，限起飛前 5 小時內入場，最多攜伴 1 人，費用依方案計算。未滿 2 歲免費，兒童須由成人陪同。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "巴拿馬航空"
      ]
    },
    {
      "code": "PTY",
      "terminal": "T1",
      "name": "The Lounge Panama by Global Lounge Network",
      "place": "出境查驗後往 101–115 號登機門，Panama Store 對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pPTY4",
          "rule": "限國際線出發及轉機。最多停留 3 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。"
        },
        "mc": {
          "source": "la.mPTY4",
          "rule": "限國際線出發及轉機。最多停留 3 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PTY",
      "terminal": "T2",
      "name": "Copa Club",
      "place": "國際線及轉機區，208 號登機門附近搭電扶梯上 3 樓",
      "hours": "05:30–22:15",
      "methods": {
        "pp": {
          "source": "la.pPTY5",
          "rule": "須年滿 18 歲，限起飛前 5 小時內入場，最多攜伴 1 人，費用依方案計算。未滿 2 歲免費，兒童須由成人陪同。"
        },
        "mc": {
          "source": "la.mPTY5",
          "rule": "須年滿 18 歲，限起飛前 5 小時內入場，最多攜伴 1 人，費用依方案計算。未滿 2 歲免費，兒童須由成人陪同。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "巴拿馬航空"
      ]
    },
    {
      "code": "PTY",
      "terminal": "T2",
      "name": "The Lounge",
      "place": "國際線出境查驗後，204 號門搭電扶梯上 3 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pPTY6",
          "rule": "最多停留 3 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。客滿時限制入場。"
        },
        "mc": {
          "source": "la.mPTY6",
          "rule": "最多停留 3 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。客滿時限制入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "GUA",
      "terminal": "主航廈",
      "name": "Casa del Ron Aeropuerto",
      "place": "北翼出境查驗後約 100 公尺，6 與 7 號登機門之間",
      "hours": "03:30–21:00",
      "methods": {
        "pp": {
          "source": "la.pGUA2",
          "rule": "未滿 1 歲免費。每人最多 3 杯免費酒精飲品。"
        },
        "mc": {
          "source": "la.mGUA2",
          "rule": "未滿 1 歲免費。每人最多 3 杯免費酒精飲品。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ],
      "warning": "元旦、耶穌受難日及聖誕節休館。"
    },
    {
      "code": "GUA",
      "terminal": "主航廈",
      "name": "Copa Club",
      "place": "安檢後左轉，14 號登機門旁",
      "hours": "03:30–16:30",
      "methods": {
        "pp": {
          "source": "la.pGUA4",
          "rule": "持卡人須滿 18 歲。未滿 2 歲免費，兒童須由成人陪同。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "la.mGUA4",
          "rule": "持卡人須滿 18 歲。未滿 2 歲免費，兒童須由成人陪同。請穿著整齊休閒服裝。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ],
      "aliases": [
        "巴拿馬航空"
      ]
    },
    {
      "code": "SAL",
      "terminal": "主航廈",
      "name": "Aeroconnections VIP Lounge · 13 號門",
      "place": "安檢及出境查驗後左轉，13 號登機門旁",
      "hours": "24 小時，依航班調整",
      "methods": {
        "pp": {
          "source": "la.pSAL1",
          "rule": "最多停留 5 小時。未滿 5 歲免費。不可穿短褲。"
        },
        "mc": {
          "source": "la.mSAL1",
          "rule": "最多停留 5 小時。未滿 5 歲免費。不可穿短褲。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ]
    },
    {
      "code": "SAL",
      "terminal": "主航廈",
      "name": "Aeroconnections VIP Lounge · 19 號門",
      "place": "2 樓往 19 號登機門，限國際線及轉機",
      "hours": "24 小時，依航班調整",
      "methods": {
        "pp": {
          "source": "la.pSAL2",
          "rule": "最多停留 5 小時。未滿 5 歲免費。不可穿短褲。"
        },
        "mc": {
          "source": "la.mSAL2",
          "rule": "最多停留 5 小時。未滿 5 歲免費。不可穿短褲。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SAL",
      "terminal": "主航廈",
      "name": "Casa del Ron Aeropuerto",
      "place": "國際線及轉機區 2 樓，14 與 15 號登機門之間",
      "hours": "03:30–21:00",
      "methods": {
        "pp": {
          "source": "la.pSAL3",
          "rule": "未滿 3 歲免費，部分單點餐點另計。"
        },
        "mc": {
          "source": "la.mSAL3",
          "rule": "未滿 3 歲免費，部分單點餐點另計。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "元旦及聖誕節休館。"
    },
    {
      "code": "SJO",
      "terminal": "主航廈",
      "name": "VIP Santamaria · VIP VISA",
      "place": "安檢後 3 樓，5 號登機門附近",
      "hours": "04:30–20:00",
      "methods": {
        "pp": {
          "source": "la.pSJO4",
          "rule": "限起飛前 3 小時內入場。最多攜伴 2 人，未滿 10 歲免費。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ],
      "warning": "請出示 PP 會員憑證，不能直接刷信用卡入場。",
      "sources": [
        "la.sjo"
      ]
    },
    {
      "code": "SJO",
      "terminal": "主航廈",
      "name": "VIP Lounge Costa Rica · VIP MasterCard",
      "place": "安檢後，19 號登機門附近上層",
      "hours": "04:00–20:00",
      "methods": {
        "pp": {
          "source": "la.pSJO5",
          "rule": "限起飛前 3 小時內入場。未滿 10 歲免費。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ],
      "sources": [
        "la.sjo"
      ]
    },
    {
      "code": "SJO",
      "terminal": "主航廈",
      "name": "BAC Credomatic",
      "place": "國際線安檢後 3 樓，依機場指標往 19 號登機門附近上層",
      "hours": "04:30–20:00",
      "methods": {
        "dp": {
          "source": "la.d385035",
          "rule": "最多停留 3 小時，未滿 7 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "note": "龍騰指引標示在 17 號門附近，請認明 BAC Credomatic 招牌。",
      "sources": [
        "la.sjo"
      ]
    },
    {
      "code": "LIR",
      "terminal": "主航廈",
      "name": "Pura Lounge",
      "place": "安檢後 8 號登機門對面",
      "hours": "09:00–17:00",
      "methods": {
        "pp": {
          "source": "la.pLIR3",
          "rule": "最多停留 3 小時，未滿 10 歲免費。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ]
    },
    {
      "code": "SAP",
      "terminal": "主航廈",
      "name": "Salas Internacionales VIP Club",
      "place": "安檢後從登機區走樓梯上 3 樓",
      "hours": "04:00–翌日 01:00，依航班調整",
      "methods": {
        "pp": {
          "source": "la.pSAP2",
          "rule": "未滿 12 歲免費。每人最多 4 杯酒精飲品，餐飲限館內享用。"
        },
        "mc": {
          "source": "la.mSAP2",
          "rule": "未滿 12 歲免費。每人最多 4 杯酒精飲品，餐飲限館內享用。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ]
    },
    {
      "code": "SJU",
      "terminal": "A 航廈",
      "name": "The Lounge San Juan · A",
      "place": "安檢後左轉，穿過免稅店，在右手邊",
      "hours": "06:00–20:00",
      "methods": {
        "pp": {
          "source": "la.pSJU5",
          "rule": "限起飛前 3 小時內入場。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子，客滿時限制入場。"
        },
        "mc": {
          "source": "la.mSJU5",
          "rule": "限起飛前 3 小時內入場。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子，客滿時限制入場。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ]
    },
    {
      "code": "SJU",
      "terminal": "B 航廈",
      "name": "The Lounge San Juan · B",
      "place": "國際線安檢後在免稅店右轉，直走即達",
      "hours": "06:00–20:00",
      "methods": {
        "pp": {
          "source": "la.pSJU6",
          "rule": "限起飛前 3 小時內入場。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子，客滿時限制入場。"
        },
        "mc": {
          "source": "la.mSJU6",
          "rule": "限起飛前 3 小時內入場。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子，客滿時限制入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SJU",
      "terminal": "C 航廈",
      "name": "The Lounge San Juan · C",
      "place": "從 B 安檢站左轉往 C 航廈，依 The Lounge 指標搭電梯按 3R",
      "hours": "06:00–20:00",
      "methods": {
        "pp": {
          "source": "la.pSJU4",
          "rule": "限起飛前 3 小時內入場。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子，客滿時限制入場。"
        },
        "mc": {
          "source": "la.mSJU4",
          "rule": "限起飛前 3 小時內入場。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子，客滿時限制入場。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ]
    },
    {
      "code": "PUJ",
      "terminal": "A 航廈",
      "name": "VIP Lounge · A5/6",
      "place": "國際線出境查驗後，美食街前方，5 與 6 號登機門對面",
      "hours": "11:00–18:30",
      "methods": {
        "mc": {
          "source": "la.mPUJ4",
          "rule": "請出示實體卡或電子卡及從 PUJ 出發的登機證。最多停留 2 小時。"
        },
        "dp": {
          "source": "la.d340899",
          "rule": "請出示實體卡或電子卡及從 PUJ 出發的登機證。最多停留 2 小時。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "限成人入場，不接待兒童。"
    },
    {
      "code": "PUJ",
      "terminal": "A 航廈",
      "name": "VIP Lounge Punta Cana · A16",
      "place": "國際線出境查驗後，16 號登機門附近",
      "hours": "08:00–22:00",
      "methods": {
        "pp": {
          "source": "la.pPUJ1",
          "rule": "請出示實體卡或電子卡及從 PUJ 出發的登機證。最多停留 2 小時。未滿 2 歲免費，兒童須由成人陪同。"
        },
        "mc": {
          "source": "la.mPUJ1",
          "rule": "請出示實體卡或電子卡及從 PUJ 出發的登機證。最多停留 2 小時。未滿 2 歲免費，兒童須由成人陪同。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PUJ",
      "terminal": "B 航廈",
      "name": "VIP Lounge Punta Cana · B24",
      "place": "國際線出境查驗後，美食街後，24 號登機門旁",
      "hours": "08:00–22:00",
      "methods": {
        "pp": {
          "source": "la.pPUJ2",
          "rule": "請出示實體卡或電子卡及從 PUJ 出發的登機證。限起飛前 2 小時內入場。未滿 2 歲免費，兒童須由成人陪同。"
        },
        "mc": {
          "source": "la.mPUJ2",
          "rule": "請出示實體卡或電子卡及從 PUJ 出發的登機證。限起飛前 2 小時內入場。未滿 2 歲免費，兒童須由成人陪同。"
        },
        "dp": {
          "source": "la.d340886",
          "rule": "請出示實體卡或電子卡及從 PUJ 出發的登機證。限起飛前 2 小時內入場。未滿 2 歲免費，兒童須由成人陪同。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "note": "PP 及 Mastercard 指引為 3 樓，龍騰標示 2 樓，請依 B24 旁的 VIP 指標前往。"
    },
    {
      "code": "PUJ",
      "terminal": "B 航廈",
      "name": "VIP Lounge Punta Cana · B29",
      "place": "國際線出境查驗後，美食街後，2 樓 29 號登機門左側",
      "hours": "08:00–22:00",
      "methods": {
        "pp": {
          "source": "la.pPUJ3",
          "rule": "請出示實體卡或電子卡及從 PUJ 出發的登機證。最多停留 2 小時。未滿 2 歲免費，兒童須由成人陪同。"
        },
        "mc": {
          "source": "la.mPUJ3",
          "rule": "請出示實體卡或電子卡及從 PUJ 出發的登機證。最多停留 2 小時。未滿 2 歲免費，兒童須由成人陪同。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SDQ",
      "terminal": "A 航廈",
      "name": "Sala Caribe",
      "place": "國際線安檢後右轉往 A 區，穿過商店約 25 公尺，右轉循 VIP 指標",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pSDQ3",
          "rule": "最多停留 3 小時，未滿 3 歲免費。兒童須由成人陪同。"
        },
        "mc": {
          "source": "la.mSDQ3",
          "rule": "最多停留 3 小時，未滿 3 歲免費。兒童須由成人陪同。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SDQ",
      "terminal": "B 航廈",
      "name": "Copa Club",
      "place": "B 航廈 2 樓北指廊，B4 對面",
      "hours": "05:00–17:00",
      "methods": {
        "pp": {
          "source": "la.pSDQ4",
          "rule": "未滿 2 歲免費。須穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "la.mSDQ4",
          "rule": "未滿 2 歲免費。須穿著整齊休閒服裝。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "限搭乘 Copa 或合資格的星空聯盟聯營航班。聯營旅客請先向 Copa 確認。",
      "aliases": [
        "巴拿馬航空"
      ],
      "sources": [
        "la.cmcity"
      ]
    },
    {
      "code": "MBJ",
      "terminal": "出境",
      "name": "Club Mobay · 出境館",
      "place": "出境安檢後上夾層，右轉往 8、9 號門，入口在 12 號門對面",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "la.pMBJ",
          "rule": "未滿 2 歲免費。客滿時限制入場。",
          "window": "06:00–22:00"
        },
        "mc": {
          "source": "la.mMBJ",
          "rule": "未滿 2 歲免費。客滿時限制入場。",
          "window": "06:00–22:00"
        },
        "dp": {
          "source": "la.d101205",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "04:00–22:00"
        }
      },
      "departureZones": [
        "intl"
      ],
      "note": "出境航廈 1 樓一般安檢區設有快速通道，使用條件依入場方案及現場容量而定。",
      "sources": [
        "la.jm"
      ]
    },
    {
      "code": "MBJ",
      "terminal": "入境",
      "name": "Club Mobay · 抵達館",
      "place": "通過移民查驗及海關後，進入地面交通大廳直行",
      "hours": "06:00–20:00",
      "methods": {
        "pp": {
          "source": "la.pMBJ2",
          "rule": "本人及同行者均須出示已確認的當日登機證。最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "la.mMBJ2",
          "rule": "本人及同行者均須出示已確認的當日登機證。最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "arrival"
      ],
      "warning": "限抵達旅客。入館資格不含專人接機。",
      "sources": [
        "la.jm"
      ]
    },
    {
      "code": "KIN",
      "terminal": "出境",
      "name": "Club Kingston · 出境館",
      "place": "安檢後上樓往西端，經美食街後搭電梯或電扶梯下至夾層",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "la.pKIN",
          "rule": "未滿 2 歲免費。",
          "window": "05:00–21:00"
        },
        "mc": {
          "source": "la.mKIN",
          "rule": "未滿 2 歲免費。",
          "window": "05:00–21:00"
        },
        "dp": {
          "source": "la.d101206",
          "rule": "最多停留 2 小時。未滿 2 歲免費。",
          "window": "04:00–21:00"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "營運商公告出境館為 05:00–20:00，清晨與晚間請先確認。入境館僅供預約接機服務旅客使用。",
      "sources": [
        "la.jm"
      ]
    },
    {
      "code": "NAS",
      "terminal": "國內及國際線",
      "name": "The Lignum Club at LPIA",
      "place": "安檢後 2 樓，電扶梯與美食街之間",
      "hours": "10:00–21:30",
      "methods": {
        "pp": {
          "source": "la.pNAS2",
          "rule": "持卡人須年滿 18 歲。最多停留 3 小時。未滿 2 歲免費。兒童須由成人陪同，禁止穿著短褲或泳裝。"
        },
        "mc": {
          "source": "la.mNAS2",
          "rule": "持卡人須年滿 18 歲。最多停留 3 小時。未滿 2 歲免費。兒童須由成人陪同，禁止穿著短褲或泳裝。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ],
      "warning": "限國內線和非美國目的地的國際線旅客。"
    },
    {
      "code": "NAS",
      "terminal": "赴美線",
      "name": "The Lounge Nassau",
      "place": "美國出發區 2 樓，C41 附近",
      "hours": "06:30–18:30",
      "methods": {
        "pp": {
          "source": "la.pNAS4",
          "rule": "最多停留 3 小時。未滿 2 歲免費。禁止穿著短褲或泳裝。"
        }
      },
      "departureZones": [
        "us"
      ],
      "warning": "限赴美旅客。"
    },
    {
      "code": "AUA",
      "terminal": "主航廈",
      "name": "International VIP Lounge · 2 號門",
      "place": "安檢後搭電梯或電扶梯上 1 樓，左轉往 2 號門",
      "hours": "11:00–19:00",
      "methods": {
        "pp": {
          "source": "la.pAUA",
          "rule": "未滿 12 歲無法入場。"
        },
        "mc": {
          "source": "la.mAUA",
          "rule": "未滿 12 歲無法入場。"
        }
      },
      "departureZones": [
        "intl",
        "us"
      ],
      "warning": "週六僅開放赴美旅客入場。"
    },
    {
      "code": "AUA",
      "terminal": "主航廈",
      "name": "International VIP Lounge · 8 號門",
      "place": "護照查驗後依指標往 8 號門",
      "hours": "10:00–17:00",
      "methods": {
        "pp": {
          "source": "la.pAUA1",
          "rule": "未滿 12 歲無法入場。每位成人最多 3 杯免費酒精飲品。"
        },
        "mc": {
          "source": "la.mAUA1",
          "rule": "未滿 12 歲無法入場。每位成人最多 3 杯免費酒精飲品。"
        }
      },
      "departureZones": [
        "us"
      ],
      "warning": "每日限赴美旅客。"
    },
    {
      "code": "CUR",
      "terminal": "主航廈",
      "name": "VIP Lounge",
      "place": "護照查驗及安檢後左轉，穿過免稅店往西側，4 號門對面",
      "hours": "08:30–20:30",
      "methods": {
        "pp": {
          "source": "la.pCUR",
          "rule": "須出示實體卡或電子卡。最多停留 3 小時，未滿 3 歲免費。"
        },
        "mc": {
          "source": "la.mCUR",
          "rule": "須出示實體卡或電子卡。最多停留 3 小時，未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ]
    },
    {
      "code": "BGI",
      "terminal": "出境航廈",
      "name": "Airlines Executive Lounge",
      "place": "安檢及出境查驗後，12 與 13 號門之間，搭電梯或走樓梯",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "la.pBGI",
          "rule": "未滿 12 歲免費，請穿著整齊。",
          "window": "11:30–20:30"
        },
        "mc": {
          "source": "la.mBGI",
          "rule": "未滿 12 歲免費，請穿著整齊。",
          "window": "11:00–20:00，聖誕節休館"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ]
    },
    {
      "code": "POS",
      "terminal": "主航廈",
      "name": "V.I.P. Flyers’ Club",
      "place": "通過免稅區後，從安檢站右側、1 號門前的樓梯或電扶梯上樓",
      "hours": "05:00–23:30，週六至 19:00",
      "methods": {
        "pp": {
          "source": "la.pTRI",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "la.mTRI",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ],
      "warning": "聖誕節休館。"
    },
    {
      "code": "BOG",
      "terminal": "T1",
      "name": "El Dorado Lounge",
      "place": "國際線出境 A8 對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pBOG9",
          "rule": "最多停留 6 小時，未滿 12 歲免費。"
        },
        "mc": {
          "source": "la.mBOG9",
          "rule": "最多停留 6 小時，未滿 12 歲免費。"
        },
        "dp": {
          "source": "la.d399518",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "自助餐另收費。"
    },
    {
      "code": "BOG",
      "terminal": "T1",
      "name": "Copa Club",
      "place": "國際線安檢後 A6 附近",
      "hours": "03:00–21:30",
      "methods": {
        "pp": {
          "source": "la.pBOG10",
          "rule": "持卡人須年滿 18 歲。未滿 2 歲免費，兒童須由成人陪同。"
        },
        "mc": {
          "source": "la.mBOG10",
          "rule": "持卡人須年滿 18 歲。未滿 2 歲免費，兒童須由成人陪同。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "巴拿馬航空"
      ]
    },
    {
      "code": "BOG",
      "terminal": "T1",
      "name": "The Lounge Bogota",
      "place": "國內線 D 指廊，南側安檢後 1 樓穿過免稅店右轉",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pBOG11",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。可供國內線轉機旅客使用。"
        },
        "mc": {
          "source": "la.mBOG11",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。可供國內線轉機旅客使用。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BOG",
      "terminal": "T1",
      "name": "Zeppelin Lounge",
      "place": "國內線 C 指廊，安檢後 2 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pBOG15",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "la.mBOG15",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BOG",
      "terminal": "T2",
      "name": "Harmony Lounge Bogota",
      "place": "國內線安檢後直走至走廊盡頭",
      "hours": "週一至五 05:30–21:20，週六 05:30–20:20，週日 06:00–21:10",
      "methods": {
        "pp": {
          "source": "la.pBOG14",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子。"
        },
        "mc": {
          "source": "la.mBOG14",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BOG",
      "terminal": "T1",
      "name": "Avianca VIP Lounge · 國際線",
      "place": "國際線安檢及出境查驗後，從 B1 附近電梯前往",
      "hours": "03:30–00:00",
      "methods": {
        "dp": {
          "source": "la.d410725",
          "rule": "請出示龍騰會員憑證，不能直接刷信用卡入場。最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "限搭乘 Avianca、GOL、星空聯盟成員或 Avianca 合作航空公司的適用航班。"
    },
    {
      "code": "BOG",
      "terminal": "T1",
      "name": "Avianca VIP Lounge · 國內線",
      "place": "國內線 D1 附近 2 樓",
      "hours": "04:00–22:30",
      "methods": {
        "dp": {
          "source": "la.d410726",
          "rule": "請出示龍騰會員憑證，不能直接刷信用卡入場。最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "限搭乘 Avianca、GOL、星空聯盟成員或 Avianca 合作航空公司的適用航班。"
    },
    {
      "code": "BOG",
      "terminal": "T1",
      "name": "LATAM Lounge Bogotá",
      "place": "國際線出境 A1 對面 3 樓",
      "hours": "24 小時",
      "methods": {
        "dp": {
          "source": "la.d437163",
          "rule": "限起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。不得併用其他優惠。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "每日 18:00–22:00 限制龍騰入場。"
    },
    {
      "code": "BAQ",
      "terminal": "主航廈",
      "name": "Cumbia Lounge",
      "place": "國際線安檢後右側，Dulcerna 店旁",
      "hours": "05:00–18:00",
      "methods": {
        "pp": {
          "source": "la.pBAQ2",
          "rule": "本人與同行者請備妥當日登機證。最多停留 3 小時，每卡可免費帶 1 名未滿 7 歲兒童。"
        },
        "mc": {
          "source": "la.mBAQ2",
          "rule": "本人與同行者請備妥當日登機證。最多停留 3 小時，每卡可免費帶 1 名未滿 7 歲兒童。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BAQ",
      "terminal": "主航廈",
      "name": "Macondo Lounge",
      "place": "國內線安檢後右側，8 號登機門前",
      "hours": "03:00–22:00",
      "methods": {
        "pp": {
          "source": "la.pBAQ3",
          "rule": "本人與同行者請備妥當日登機證。最多停留 3 小時，每卡可免費帶 1 名未滿 7 歲兒童。"
        },
        "mc": {
          "source": "la.mBAQ3",
          "rule": "本人與同行者請備妥當日登機證。最多停留 3 小時，每卡可免費帶 1 名未滿 7 歲兒童。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BAQ",
      "terminal": "主航廈",
      "name": "Sala VIP Lounge Las Americas",
      "place": "國內線通過安檢後即達",
      "hours": "03:00–23:00",
      "methods": {
        "pp": {
          "source": "la.pBAQ4",
          "rule": "最多停留 3 小時，未滿 5 歲免費，兒童須由成人陪同。"
        },
        "mc": {
          "source": "la.mBAQ4",
          "rule": "最多停留 3 小時，未滿 5 歲免費，兒童須由成人陪同。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "除扣抵使用次數外，持卡人及同行者每人須在入口另付 10 美元。"
    },
    {
      "code": "BGA",
      "terminal": "主航廈",
      "name": "The Lounge Bucaramanga",
      "place": "國內線安檢後 1 樓，5 號登機門旁",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "la.pBGA1",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子。"
        },
        "mc": {
          "source": "la.mBGA1",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BGA",
      "terminal": "主航廈",
      "name": "Harmony Lounge",
      "place": "國內線 1 樓，安檢後左轉",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "la.pBGA2",
          "rule": "最多停留 4 小時。須穿上衣及鞋子。"
        },
        "mc": {
          "source": "la.mBGA2",
          "rule": "最多停留 4 小時。須穿上衣及鞋子。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "未滿 12 歲無法入場。"
    },
    {
      "code": "BGA",
      "terminal": "主航廈",
      "name": "Avianca VIP Lounge",
      "place": "國內線安檢後 2 樓，5 號門附近",
      "hours": "05:00–21:00",
      "methods": {
        "dp": {
          "source": "la.d410729",
          "rule": "請出示龍騰會員憑證，不能直接刷信用卡入場。最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "限搭乘 Avianca、GOL、星空聯盟成員或 Avianca 合作航空公司的適用航班。"
    },
    {
      "code": "MDE",
      "terminal": "國內線",
      "name": "The Lounge Medellín · 國內線",
      "place": "安檢後往 1 號門，搭左側電梯上 3 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pMDE1",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子。"
        },
        "mc": {
          "source": "la.mMDE1",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "MDE",
      "terminal": "國內線",
      "name": "Harmony Lounge · 國內線",
      "place": "安檢後往 1 號門，搭左側電梯上 3 樓",
      "hours": "06:00–21:00",
      "methods": {
        "pp": {
          "source": "la.pMDE5",
          "rule": "最多停留 4 小時。不可穿短褲、夾腳拖或背心。"
        },
        "mc": {
          "source": "la.mMDE5",
          "rule": "最多停留 4 小時。不可穿短褲、夾腳拖或背心。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "未滿 12 歲無法入場。"
    },
    {
      "code": "MDE",
      "terminal": "國際線",
      "name": "The Lounge Medellín · 國際線",
      "place": "出境查驗及免稅店後右轉，從 10 與 11 號門間搭電梯上 2 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pMDE2",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子。"
        },
        "mc": {
          "source": "la.mMDE2",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。須穿上衣及鞋子。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MDE",
      "terminal": "國際線",
      "name": "Harmony Lounge · 國際線",
      "place": "出境查驗及免稅店後右轉，從 10 與 11 號門間搭電梯上 2 樓",
      "hours": "06:00–21:00",
      "methods": {
        "pp": {
          "source": "la.pMDE3",
          "rule": "最多停留 4 小時。須穿上衣及鞋子。"
        },
        "mc": {
          "source": "la.mMDE3",
          "rule": "最多停留 4 小時。須穿上衣及鞋子。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "未滿 12 歲無法入場。"
    },
    {
      "code": "CTG",
      "terminal": "國內線",
      "name": "Avianca Sala VIP",
      "place": "國內線安檢後 2 樓電梯旁",
      "hours": "04:00–22:00",
      "methods": {
        "pp": {
          "source": "la.pCTG1",
          "rule": "未滿 2 歲免費。餐飲限館內享用，16:00 起供應酒精飲品。"
        },
        "mc": {
          "source": "la.mCTG1",
          "rule": "未滿 2 歲免費。餐飲限館內享用，16:00 起供應酒精飲品。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "限搭乘 Avianca、GOL、星空聯盟成員或 Avianca 合作航空公司的適用航班。",
      "sources": [
        "la.avlocal"
      ]
    },
    {
      "code": "CTG",
      "terminal": "國際線",
      "name": "Heroica VIP Lounge · 國際線",
      "place": "安檢後 1 樓，9 號門附近",
      "hours": "04:00–00:00",
      "methods": {
        "pp": {
          "source": "la.pCTG4",
          "rule": "最多停留 3 小時，未滿 7 歲免費。"
        },
        "mc": {
          "source": "la.mCTG4",
          "rule": "最多停留 3 小時，未滿 7 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CTG",
      "terminal": "國內線",
      "name": "Heroica VIP Lounge · 國內線",
      "place": "安檢後 2 樓",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "la.pCTG5",
          "rule": "最多停留 3 小時，不接待兒童。",
          "window": "週一至六 04:00–00:00，週日不開放"
        },
        "mc": {
          "source": "la.mCTG5",
          "rule": "最多停留 3 小時，未滿 7 歲免費。",
          "window": "每日 04:00–00:00"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "週日及兒童入場規定依方案而異。"
    },
    {
      "code": "CLO",
      "terminal": "T1",
      "name": "Avianca Sala VIP",
      "place": "國內線安檢後，A、B 指廊 2 樓，依 Avianca 標示前往",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "la.pCLO1",
          "rule": "未滿 2 歲免費。餐飲限館內享用，16:00 起供應酒精飲品。"
        },
        "mc": {
          "source": "la.mCLO1",
          "rule": "未滿 2 歲免費。餐飲限館內享用，16:00 起供應酒精飲品。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "限搭乘 Avianca、GOL、星空聯盟成員或 Avianca 合作航空公司的適用航班。",
      "sources": [
        "la.avlocal"
      ],
      "note": "館方公告一般開放 04:15–22:30。PP 和 Mastercard 列明持卡入場時段為 05:00–22:00。"
    },
    {
      "code": "CLO",
      "terminal": "T2",
      "name": "Sala VIP Lounge Las Americas",
      "place": "國際線安檢後 2 樓右側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pCLO4",
          "rule": "最多停留 3 小時，每人最多 2 杯免費酒精飲品。"
        },
        "mc": {
          "source": "la.mCLO4",
          "rule": "最多停留 3 小時，未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CLO",
      "terminal": "T1",
      "name": "Elite Lounge",
      "place": "國內線安檢後左側，可供國內線轉機使用",
      "hours": "04:00–00:00",
      "methods": {
        "pp": {
          "source": "la.pCLO5",
          "rule": "最多停留 3 小時，未滿 8 歲免費。"
        },
        "mc": {
          "source": "la.mCLO5",
          "rule": "最多停留 3 小時，未滿 8 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "CLO",
      "terminal": "T1",
      "name": "Elite Air Lounge",
      "place": "國內線安檢後左轉，入口即在左側",
      "hours": "03:30–22:30",
      "methods": {
        "pp": {
          "source": "la.pCLO6",
          "rule": "最多停留 3 小時，未滿 8 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "UIO",
      "terminal": "國際線",
      "name": "Sala VIP Internacional",
      "place": "出境查驗後，免稅店對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pUIO",
          "rule": "最多停留 3 小時，未滿 4 歲免費。"
        },
        "mc": {
          "source": "la.mUIO",
          "rule": "最多停留 3 小時，未滿 4 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "UIO",
      "terminal": "國內線",
      "name": "Sala VIP Doméstica",
      "place": "安檢後，經 2 樓通往候機區的主走廊",
      "hours": "04:00–22:00",
      "methods": {
        "pp": {
          "source": "la.pUIO1",
          "rule": "最多停留 3 小時，未滿 4 歲免費。"
        },
        "mc": {
          "source": "la.mUIO1",
          "rule": "最多停留 3 小時，未滿 4 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "UIO",
      "terminal": "航廈外",
      "name": "Layover Stay",
      "place": "從主航廈經有遮棚的通道，至 Quito Airport Center 2 樓，抵達出口對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pUIO2",
          "rule": "最多停留 4 小時，未滿 3 歲免費。"
        },
        "mc": {
          "source": "la.mUIO2",
          "rule": "最多停留 4 小時，未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "dom",
        "intl",
        "public"
      ],
      "warning": "位於安檢外。國際轉機旅客須能入境厄瓜多，並預留重新安檢時間。"
    },
    {
      "code": "GYE",
      "terminal": "國內線",
      "name": "Aeropuertos VIP Club · 國內線",
      "place": "安檢後 Aerogal 與 Icaro 貴賓室之間",
      "hours": "04:00–23:00",
      "methods": {
        "pp": {
          "source": "la.pGYE",
          "rule": "最多停留 3 小時，未滿 5 歲免費。請穿著整齊。"
        },
        "mc": {
          "source": "la.mGYE",
          "rule": "最多停留 3 小時，未滿 5 歲免費。請穿著整齊。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "GYE",
      "terminal": "國際線",
      "name": "Aeropuertos VIP Club · 國際線",
      "place": "出境查驗及免稅區後，依 Aeropuertos VIP Club 指標前往",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pGYE2",
          "rule": "最多停留 3 小時，未滿 5 歲免費。請穿著整齊。"
        },
        "mc": {
          "source": "la.mGYE2",
          "rule": "最多停留 3 小時，未滿 5 歲免費。請穿著整齊。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "note": "PP 和 Mastercard 標示 8 號門斜對面，Avianca 邀請指引為 10 號門斜對面。",
      "sources": [
        "la.avlocal"
      ]
    },
    {
      "code": "LIM",
      "terminal": "國際線",
      "name": "The Club LIM · 國際線主館",
      "place": "主安檢站後靠右往 Airport Lounges，搭電扶梯上夾層並穿過走廊",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pLIM11",
          "rule": "限起飛前 3 小時內入場。未滿 2 歲免費，未滿 18 歲須有成人陪同。"
        },
        "mc": {
          "source": "la.mLIM11",
          "rule": "限起飛前 3 小時內入場。未滿 2 歲免費，未滿 18 歲須有成人陪同。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "LIM",
      "terminal": "國際線",
      "name": "The Club LIM · D 區",
      "place": "出境查驗後依 D 區登機門指標前往夾層，可供國際轉機使用",
      "hours": "09:00–翌日 01:00",
      "methods": {
        "pp": {
          "source": "la.pLIM18",
          "rule": "限起飛前 3 小時內入場。未滿 2 歲免費，未滿 18 歲須有成人陪同。"
        },
        "mc": {
          "source": "la.mLIM18",
          "rule": "限起飛前 3 小時內入場。未滿 2 歲免費，未滿 18 歲須有成人陪同。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "LIM",
      "terminal": "國內線",
      "name": "The Club LIM · 國內線",
      "place": "安檢及免稅區後搭電梯或電扶梯上夾層",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pLIM16",
          "rule": "限起飛前 3 小時內入場。未滿 2 歲免費，未滿 18 歲須有成人陪同。"
        },
        "mc": {
          "source": "la.mLIM16",
          "rule": "限起飛前 3 小時內入場。未滿 2 歲免費，未滿 18 歲須有成人陪同。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "CUZ",
      "terminal": "國內線",
      "name": "Hanaq VIP Lounge Cusco",
      "place": "安檢後走樓梯至 1 樓，前行約 10 公尺右側",
      "hours": "05:30–22:00",
      "methods": {
        "pp": {
          "source": "la.pCUZ2",
          "rule": "限起飛前 3 小時內入場。未滿 2 歲免費。"
        },
        "mc": {
          "source": "la.mCUZ2",
          "rule": "限起飛前 3 小時內入場。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "SCL",
      "terminal": "T2",
      "name": "SkyTeam Lounge",
      "place": "國際線 E 指廊，從 3 樓搭電梯至 1 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pSCL8",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。"
        },
        "mc": {
          "source": "la.mSCL8",
          "rule": "最多停留 4 小時。每位持卡人可免費帶 1 名未滿 12 歲兒童。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "限天合聯盟航班或其聯營航班。",
      "aliases": [
        "天合聯盟"
      ]
    },
    {
      "code": "SCL",
      "terminal": "T1",
      "name": "Salones VIP Pacific Club · A 區",
      "place": "國內線 A08 至 A17 之間",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pSCL11",
          "rule": "最多停留 6 小時，未滿 2 歲免費。"
        },
        "mc": {
          "source": "la.mSCL11",
          "rule": "最多停留 6 小時，未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "SCL",
      "terminal": "T1",
      "name": "Salones VIP Pacific Club · B 區",
      "place": "國內線 3 樓安檢後搭電扶梯下至 2 樓，B05 右側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pSAN2",
          "rule": "未滿 2 歲免費。PP 公布的停留上限有 2 小時與 6 小時兩種，請於入場時確認離館時間。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "sources": [
        "la.sclB"
      ]
    },
    {
      "code": "SCL",
      "terminal": "T1",
      "name": "The Lounge · Nacional",
      "place": "國內線安檢後，依營運商指引至 A02 和 A03 間",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pSAN4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "PP 仍標示 20A，請依航廈內 The Lounge 指標前往。",
      "sources": [
        "la.sclA"
      ]
    },
    {
      "code": "EZE",
      "terminal": "A 航廈",
      "name": "Sala VIP Visa Signature",
      "place": "國際線出境護照查驗後，近 1 號登機門",
      "hours": "依 Visa Airport Companion 顯示的預約時段",
      "features": "休息區",
      "methods": {
        "vac": {
          "source": "vipEze",
          "terms": "vipEze",
          "rule": "限阿根廷發行的合資格 Visa Signature，於國際線起飛前 24 小時內使用。請至少提前 24 小時透過 App 預約，每筆含本人最多 6 人，費用依 App 顯示。未預約者依現場空位受理。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "EZE",
      "terminal": "B 航廈",
      "name": "The Centurion Lounge",
      "place": "國際線出境區，從 15 號登機門附近的樓梯上 2 樓",
      "hours": "09:00–00:00",
      "amexNetwork": "local",
      "methods": {
        "amex": {
          "source": "ax.eze"
        },
        "amexeva": {
          "source": "ax.eze",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.eze",
          "terms": "ax.directory"
        }
      },
      "features": "自助餐、酒吧、家庭室",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "EZE",
      "terminal": "國際線",
      "name": "Star Alliance Lounge Buenos Aires",
      "place": "安檢及護照查驗後搭電梯或走樓梯上 2 樓，9 號登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pEZE3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。每卡最多攜伴 3 人，未滿 18 歲須由超過 21 歲的成人全程陪同。客滿可登記候位。"
        },
        "mc": {
          "source": "la.mEZE3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。每卡最多攜伴 3 人，未滿 18 歲須由超過 21 歲的成人全程陪同。客滿可登記候位。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "星空聯盟",
        "星盟"
      ]
    },
    {
      "code": "EZE",
      "terminal": "國際線",
      "name": "Ezeiza Lounge",
      "place": "出境查驗後 2 樓，23 號登機門附近",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pEZE6",
          "rule": "最多停留 3 小時。未滿 2 歲免費。國際線出發及轉國際線旅客可用。"
        },
        "mc": {
          "source": "la.mEZE6",
          "rule": "最多停留 3 小時。未滿 2 歲免費。國際線出發及轉國際線旅客可用。"
        },
        "dp": {
          "source": "la.d437246",
          "rule": "最多停留 3 小時。未滿 2 歲免費。未滿 18 歲須有成人陪同，客滿可排候補。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "EZE",
      "terminal": "國內線",
      "name": "AMAE Lounge Doméstico",
      "place": "國內線安檢後地面層",
      "hours": "03:30–18:30",
      "methods": {
        "pp": {
          "source": "la.pEZE11",
          "rule": "最多停留 3 小時。"
        },
        "mc": {
          "source": "la.mEZE11",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "EZE",
      "terminal": "國際線",
      "name": "LATAM Lounge",
      "place": "出境查驗後 2 樓，9 號登機門對面",
      "hours": "00:00–12:00、15:00–22:30",
      "methods": {
        "dp": {
          "source": "la.d501142",
          "rule": "最多停留 3 小時。未滿 2 歲免費。依現場空位受理。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "若未搭乘 LATAM、達美、墨西哥航空或卡達航空，須為 LATAM Pass 會員，可在櫃檯掃碼加入。"
    },
    {
      "code": "EZE",
      "terminal": "國際線",
      "name": "BBVA Lounge",
      "place": "出境查驗後 1 樓，8 號登機門旁",
      "hours": "00:00–19:00、22:00–24:00",
      "methods": {
        "dp": {
          "source": "la.d3588779",
          "rule": "最多停留 3 小時。未滿 2 歲免費。未滿 18 歲須由成人陪同，客滿可候位。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "19:00–22:00 不接受龍騰。"
    },
    {
      "code": "AEP",
      "terminal": "國內線",
      "name": "AMAE Lounge Aeroparque",
      "place": "管制區內 1 樓，1 號登機門附近",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pAEP2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限國內線出發或轉機旅客。"
        },
        "mc": {
          "source": "la.mAEP2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。限國內線出發或轉機旅客。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "MVD",
      "terminal": "主航廈",
      "name": "Aeropuertos VIP Club Partidas · 臨時館",
      "place": "出發管制區，7 與 8 號登機門對面的 VIP Lounge",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pMVD2",
          "rule": "最多停留 3 小時，未滿 12 歲免費。"
        },
        "mc": {
          "source": "la.mMVD2",
          "rule": "最多停留 3 小時，未滿 12 歲免費。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ],
      "warning": "原館整修期間改用臨時館，無淋浴、安靜區及兒童遊戲區。"
    },
    {
      "code": "ASU",
      "terminal": "主航廈",
      "name": "VIP Gold",
      "place": "安檢及證照查驗後，3 與 4 號門之間",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pASU1",
          "rule": "最多停留 3 小時，未滿 6 歲免費。不可穿涼鞋、短褲或背心。"
        },
        "mc": {
          "source": "la.mASU1",
          "rule": "最多停留 3 小時，未滿 6 歲免費。不可穿涼鞋、短褲或背心。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ]
    },
    {
      "code": "VVI",
      "terminal": "國際線",
      "name": "VIP Lounge Santa Cruz de la Sierra",
      "place": "國際線預候機區末端，6 號門附近",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pVVI1",
          "rule": "最多停留 4 小時，未滿 10 歲免費。"
        },
        "mc": {
          "source": "la.mVVI1",
          "rule": "最多停留 4 小時，未滿 10 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "VVI",
      "terminal": "國際線",
      "name": "The Lounge VIP · 國際線",
      "place": "國際線候機區末端，登機門附近右側",
      "hours": "依航班時間開放",
      "methods": {
        "pp": {
          "source": "la.pVVI2",
          "rule": "最多停留 4 小時，未滿 12 歲免費。"
        },
        "mc": {
          "source": "la.mVVI2",
          "rule": "最多停留 4 小時，12 歲以下免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "VVI",
      "terminal": "國內線",
      "name": "The Lounge VIP · 國內線",
      "place": "國內線候機區 2 樓，3 號側門旁",
      "hours": "06:15–21:45",
      "methods": {
        "pp": {
          "source": "la.pVVI3",
          "rule": "最多停留 4 小時，未滿 12 歲免費。"
        },
        "mc": {
          "source": "la.mVVI3",
          "rule": "最多停留 4 小時，12 歲以下免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "GRU",
      "terminal": "T3",
      "name": "W Premium Lounge - The Pier",
      "place": "國際線出境查驗後，指廊末端右側 328 號門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.GRU1",
          "rule": "最多停留 3 小時。限國際線，可能因客滿限制入場。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.GRU1",
          "rule": "最多停留 3 小時。限國際線，可能因客滿限制入場。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.GRU28"
        },
        "dp": {
          "source": "la.d4192387",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "GRU",
      "terminal": "T3",
      "name": "Visa Infinite Lounge",
      "place": "國際線出境安檢及護照查驗後，往登機門方向左側",
      "hours": "24 小時",
      "features": "餐飲、Wi-Fi、淋浴",
      "methods": {
        "vac": {
          "source": "vipVisa",
          "rule": "限已開通國際交易的 Visa Infinite 正、附卡。限國際線起飛前 4 小時內入場，最多停留 3 小時。一般最多攜伴 3 人，未滿 6 歲由家長或監護人陪同免費。"
        }
      },
      "note": "拉丁美洲及加勒比海地區發行的卡片（委內瑞拉除外）請在 Visa Airport Companion 取碼。其他地區發卡請洽現場櫃檯核卡、確認費用。T2 國際線旅客請預留往返時間。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "GRU",
      "terminal": "T1",
      "name": "W Lounge Guarulhos",
      "place": "國內線安檢後，夾層左側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pGRU21",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "la.mGRU21",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "la.d412815",
          "rule": "最多停留 3 小時。未滿 2 歲免費。含快速通關的方案須在 Fast Pass 區出示會員憑證。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "GRU",
      "terminal": "T2",
      "name": "Urban Cowork Airport Lounge",
      "place": "安檢前 E 報到區，靠近 LATAM 櫃檯，搭電扶梯上 2 樓右轉至轉角",
      "hours": "24 小時",
      "methods": {
        "mc": {
          "source": "la.mGRU23",
          "rule": "本人與同行者均須出示當日已確認的登機證。最多停留 3 小時，未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ],
      "warning": "在安檢外，請預留通關時間。"
    },
    {
      "code": "GRU",
      "terminal": "T2",
      "name": "W Premium Lounge · The West",
      "place": "國內線安檢後右轉，免稅店附近，靠近 201–205 號門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pGRU24",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "la.mGRU24",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "整修期間無法使用館內洗手間及淋浴間。"
    },
    {
      "code": "GRU",
      "terminal": "T2",
      "name": "The Lounge São Paulo · 國際線",
      "place": "出境查驗後，搭左側電扶梯至 2 樓夾層",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pGRU26",
          "rule": "限國際線及轉機。每位成人可免費帶 1 名未滿 12 歲兒童。"
        },
        "mc": {
          "source": "la.mGRU26",
          "rule": "限國際線及轉機。每位成人可免費帶 1 名未滿 12 歲兒童。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "GRU",
      "terminal": "T2",
      "name": "The Lounge São Paulo · 國內線",
      "place": "安檢後右轉上夾層，位於 Bradesco 與 GOL 之間",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pGRU27",
          "rule": "限國內線及轉機。每位成人可免費帶 1 名未滿 12 歲兒童。"
        },
        "mc": {
          "source": "la.mGRU27",
          "rule": "限國內線及轉機。每位成人可免費帶 1 名未滿 12 歲兒童。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "GRU",
      "terminal": "T2",
      "name": "Advantage VIP Lounge",
      "place": "國內線安檢後右轉，走廊盡頭再右轉，上一層至電扶梯旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pGRU30",
          "rule": "本人與同行者須持當日已確認的登機證。最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "la.mGRU30",
          "rule": "本人與同行者須持當日已確認的登機證。最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "GRU",
      "terminal": "T2",
      "name": "Plaza Premium Lounge · 國內線出發館",
      "place": "國內線安檢後夾層，201–250 號門區域",
      "hours": "05:00–23:00",
      "methods": {
        "dp": {
          "source": "la.d413204",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "aliases": [
        "環亞"
      ]
    },
    {
      "code": "GRU",
      "terminal": "T2",
      "name": "Plaza Premium Lounge · 抵達館",
      "place": "國內線抵達公共區，靠近 D 報到區",
      "hours": "06:00–22:00",
      "methods": {
        "dp": {
          "source": "la.d413461",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "arrival"
      ],
      "warning": "安檢外，供國內線抵達旅客使用。",
      "aliases": [
        "環亞"
      ]
    },
    {
      "code": "GRU",
      "terminal": "T2",
      "name": "Lounge GOL Smiles · 國際線",
      "place": "國際線出境東側，安檢後左轉搭電扶梯上一層，入口在左側",
      "hours": "05:00–翌日 01:00",
      "methods": {
        "dp": {
          "source": "la.d362619",
          "rule": "最多停留 4 小時，未滿 2 歲免費。尖峰時段可能限搭乘 GOL 的旅客。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "sources": [
        "la.gol"
      ]
    },
    {
      "code": "GRU",
      "terminal": "T3",
      "name": "LATAM VIP Lounge",
      "place": "國際線安檢及出境查驗後 3 樓",
      "hours": "22:30–翌日 15:00",
      "methods": {
        "dp": {
          "source": "la.d406023",
          "rule": "限起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "每日 15:00–22:30 不受理龍騰入場。"
    },
    {
      "code": "GIG",
      "terminal": "T2",
      "name": "Lounge GOL Smiles · 國際線",
      "place": "國際線免稅店後，南指廊 3 樓",
      "hours": "05:00–23:00",
      "methods": {
        "pp": {
          "source": "la.pGIG2",
          "rule": "最多停留 4 小時。未滿 2 歲免費，兒童須由成人陪同。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "限 GOL 或其合資格合作航空公司旅客，依承運航空確認。",
      "sources": [
        "la.gol"
      ]
    },
    {
      "code": "GIG",
      "terminal": "T2",
      "name": "Lounge GOL Smiles · 國內線",
      "place": "國內線安檢後 2 樓，B36、B37 對面",
      "hours": "06:00–22:00，週三、五至 23:00",
      "methods": {
        "pp": {
          "source": "la.pGIG9",
          "rule": "限 GOL 或其合資格合作航空公司旅客，依承運航空確認。最多停留 4 小時。未滿 2 歲免費，兒童須由成人陪同。"
        },
        "mc": {
          "source": "la.mGIG9",
          "rule": "限 GOL 或其合資格合作航空公司旅客，依承運航空確認。最多停留 4 小時。未滿 2 歲免費，兒童須由成人陪同。"
        },
        "dp": {
          "source": "la.d362621",
          "rule": "限搭乘 GOL。最多停留 4 小時，未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "龍騰限 GOL 旅客，PP 和 Mastercard 另接受部分夥伴航班。",
      "sources": [
        "la.gol"
      ]
    },
    {
      "code": "GIG",
      "terminal": "T2",
      "name": "FlyBondi by Global Lounge Network",
      "place": "國際線南指廊 3 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pGIG16",
          "rule": "最多停留 3 小時。每位成人可免費帶 1 名未滿 12 歲兒童。"
        },
        "mc": {
          "source": "la.mGIG16",
          "rule": "最多停留 3 小時。每位成人可免費帶 1 名未滿 12 歲兒童。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "GIG",
      "terminal": "T2",
      "name": "Plaza Premium Lounge · 國內線",
      "place": "國內線安檢後南指廊 1 樓，B27、B28 附近",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pGIG7",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "la.mGIG7",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "la.d8010",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "aliases": [
        "環亞"
      ]
    },
    {
      "code": "GIG",
      "terminal": "T2",
      "name": "Plaza Premium Lounge · 國際線",
      "place": "國際線出境安檢後，南指廊 3 樓",
      "hours": "24 小時",
      "methods": {
        "dp": {
          "source": "la.d8009",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "環亞"
      ]
    },
    {
      "code": "GIG",
      "terminal": "T2",
      "name": "Plaza Premium Lounge · 抵達館",
      "place": "安檢外，停車場大樓 2 樓，依環亞指標前往",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pGIG8",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "la.mGIG8",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "la.d8011",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "arrival"
      ],
      "warning": "位於公共區，國際轉機旅客須能入境巴西。",
      "sources": [
        "la.plG"
      ],
      "aliases": [
        "環亞"
      ]
    },
    {
      "code": "BSB",
      "terminal": "主航廈",
      "name": "Aeroportos VIP Club · 國內線",
      "place": "國內線安檢後，搭第一座電梯或電扶梯上 2 樓，走至盡頭左側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pBSB",
          "rule": "未滿 4 歲免費。"
        },
        "mc": {
          "source": "la.mBSB",
          "rule": "未滿 4 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BSB",
      "terminal": "主航廈",
      "name": "Aeroportos VIP Club · 國際線",
      "place": "國際線候機區，搭電梯或電扶梯至地面層",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pBSB1",
          "rule": "未滿 4 歲免費。"
        },
        "mc": {
          "source": "la.mBSB1",
          "rule": "未滿 4 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "BSB",
      "terminal": "主航廈",
      "name": "VIP Express Club Pier Sul",
      "place": "國內線安檢後在 Dufry 內右轉往 41 號門，南指廊夾層",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "la.pBSB2",
          "rule": "未滿 4 歲免費。",
          "window": "06:00–00:00"
        },
        "mc": {
          "source": "la.mBSB2",
          "rule": "未滿 4 歲免費。",
          "window": "06:00–22:00"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "BSB",
      "terminal": "主航廈",
      "name": "VIP Express Club Pier Norte",
      "place": "國內線安檢後經 Dufry 左轉往 10 號門，北指廊夾層",
      "hours": "06:00–00:00",
      "methods": {
        "pp": {
          "source": "la.pBSB3",
          "rule": "未滿 4 歲免費。"
        },
        "mc": {
          "source": "la.mBSB3",
          "rule": "未滿 4 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "VCP",
      "terminal": "T1",
      "name": "Ambaar Club",
      "place": "國內線管制區 1 樓，美食街附近，可供國內線轉機使用",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pVCP3",
          "rule": "最多停留 4 小時，尖峰時段限起飛前 4 小時內入場。未滿 2 歲免費。"
        },
        "mc": {
          "source": "la.mVCP3",
          "rule": "最多停留 4 小時，尖峰時段限起飛前 4 小時內入場。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "VCP",
      "terminal": "T1",
      "name": "The Lounge Viracopos",
      "place": "國內線安檢後搭電梯至 1 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "la.pVCP8",
          "rule": "每位成人可免費帶 1 名未滿 12 歲兒童。"
        },
        "mc": {
          "source": "la.mVCP8",
          "rule": "每位成人可免費帶 1 名未滿 12 歲兒童。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "VCP",
      "terminal": "T1",
      "name": "Advantage VIP Lounge",
      "place": "國內線出發區 1 樓，安檢前國內線入口旁",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "la.pVCP12",
          "rule": "最多停留 3 小時，未滿 3 歲免費。",
          "window": "24 小時"
        },
        "mc": {
          "source": "la.mVCP12",
          "rule": "最多停留 3 小時，未滿 3 歲免費。",
          "window": "一般入口 04:00–22:00"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "Mastercard 一般入口時段以外，請改走安檢後入口，不含快速通關。"
    },
    {
      "code": "CAI",
      "terminal": "T3",
      "name": "CAC Lounge by Plaza Premium Lounge & EAS · 3E",
      "place": "國際線出境大廳 3 樓，證照查驗後左轉至 E 區走廊盡頭",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.CAI0",
          "rule": "最多停留 2 小時。限國際線。未滿 2 歲免費。"
        },
        "mc": {
          "source": "mc.CAI0",
          "rule": "最多停留 2 小時。限國際線。未滿 2 歲免費。"
        },
        "amex": {
          "source": "ax.ppCAI2",
          "rule": "限第三航廈國際線出發。未滿 2 歲兒童由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "ax.ppCAI2",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "僅限 T3 國際線出發。通過護照查驗後左轉至 E 區走道盡頭，請與 F、S 區館分開查詢。"
        },
        "dp": {
          "source": "af.d101878",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "amexNetwork": "plaza",
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "T3E",
        "E 區",
        "環亞"
      ]
    },
    {
      "code": "CAI",
      "terminal": "T1",
      "name": "CAC Lounge by Plaza Premium Lounge & EAS",
      "place": "國際線安檢及護照查驗後，循 First Class Lounge 指標前往 1 或 2 樓入口",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pCAI4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mCAI4",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "af.d101877",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "amex": {
          "source": "af.ax1",
          "rule": "限 T1 國際線出發。未滿 2 歲由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "af.ax1",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T1 國際線出發。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "amexNetwork": "plaza",
      "aliases": [
        "環亞"
      ]
    },
    {
      "code": "CAI",
      "terminal": "T2",
      "name": "CAC Lounge by Plaza Premium Lounge & EAS",
      "place": "國際線護照查驗後右轉，循 CAC 指標前往出境大廳 1 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pCAI5",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mCAI5",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "af.d345364",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "amex": {
          "source": "af.ax2",
          "rule": "限 T2 國際線出發。未滿 12 歲由成人陪同可免費入場。"
        },
        "amexeva": {
          "source": "af.ax2",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T2 國際線出發。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "amexNetwork": "plaza",
      "aliases": [
        "環亞"
      ]
    },
    {
      "code": "CAI",
      "terminal": "T3",
      "name": "CAC Lounge by Plaza Premium Lounge & EAS · 3F",
      "place": "國際線安檢後，F 區登機門上方",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pCAI23",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mCAI23",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "amex": {
          "source": "af.ax3F",
          "rule": "直接憑卡最多停留 3 小時。未滿 2 歲由成人陪同免費。"
        },
        "amexeva": {
          "source": "af.ax3F",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T3 國際線 F 區。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "T3F",
        "F 區",
        "環亞"
      ],
      "amexNetwork": "plaza"
    },
    {
      "code": "CAI",
      "terminal": "T3",
      "name": "CAC Lounge by Plaza Premium Lounge & EAS · 3S",
      "place": "國際線出境大廳地面層，通過第二次安檢後往前約 20 公尺，入口在左側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pCAI24",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mCAI24",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "af.d473920",
          "rule": "僅限搭乘前往沙烏地阿拉伯的航班。最多停留 2 小時。未滿 2 歲免費。"
        },
        "amex": {
          "source": "af.ax3S",
          "rule": "直接憑卡最多停留 3 小時。未滿 6 歲由成人陪同免費。"
        },
        "amexeva": {
          "source": "af.ax3S",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T3 國際線 S 區。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "龍騰限定飛往沙烏地阿拉伯的旅客。請先確認登機門能否通往 S 區。",
      "sources": [
        "af.plS"
      ],
      "aliases": [
        "T3S",
        "S 區",
        "環亞"
      ],
      "amexNetwork": "plaza"
    },
    {
      "code": "CAI",
      "terminal": "T2",
      "name": "AHLEIN Premium Lounge",
      "place": "國際出發及轉機區，安檢後在免稅店前右轉，依 AHLEIN Premium 指標前往",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pCAI7",
          "rule": "最多停留 3 小時。每位持卡人最多可帶 2 位未滿 2 歲幼兒免費入場。"
        },
        "mc": {
          "source": "af.mCAI7",
          "rule": "最多停留 3 小時。每位持卡人最多可帶 2 位未滿 2 歲幼兒免費入場。"
        },
        "dp": {
          "source": "af.d398393",
          "rule": "最多停留 3 小時。首位未滿 2 歲幼兒免費，其餘同齡幼兒收取標準費用的 50%。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "note": "淋浴另收費。"
    },
    {
      "code": "CAI",
      "terminal": "T2",
      "name": "AHLEIN Emerald Lounge",
      "place": "國際出發及轉機區，證照查驗區上方，搭電梯或電扶梯至 1 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pCAI21",
          "rule": "最多停留 3 小時。每位持卡人最多可帶 2 位未滿 2 歲幼兒免費入場。"
        },
        "mc": {
          "source": "af.mCAI21",
          "rule": "最多停留 3 小時。每位持卡人最多可帶 2 位未滿 2 歲幼兒免費入場。"
        },
        "dp": {
          "source": "af.d3994413",
          "rule": "最多停留 3 小時。未滿 2 歲免費。淋浴另收費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CAI",
      "terminal": "T3",
      "name": "AHLEIN Premium Lounge",
      "place": "國際線出發及轉機區，免稅店右轉靠近 G 區登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pCAI19",
          "rule": "最多停留 3 小時。每位持卡人最多可帶 2 位未滿 2 歲幼兒免費入場。"
        },
        "mc": {
          "source": "af.mCAI19",
          "rule": "最多停留 3 小時。每位持卡人最多可帶 2 位未滿 2 歲幼兒免費入場。"
        },
        "dp": {
          "source": "af.d501803",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "JNB",
      "terminal": "A 航廈",
      "name": "Bidvest Premier Lounge",
      "place": "國際線出境後至免稅區盡頭，在 Out of Africa 店前搭電扶梯至夾層右側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "pp.JNB0",
          "rule": "最多停留 4 小時。未滿 2 歲免費。提早入場須另付費。"
        },
        "mc": {
          "source": "mc.JNB0",
          "rule": "限預定起飛前 4 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        },
        "dc": {
          "source": "diners.JOH"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "note": "國際線出發專用。整修期間仍開放，座位有限時可能暫停入場。",
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "JNB",
      "terminal": "A 航廈",
      "name": "Aspire Lounge",
      "place": "國際線免稅區，A7 登機門前",
      "hours": "10:00–22:00",
      "methods": {
        "pp": {
          "source": "af.pJNB7",
          "rule": "最多停留 4 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mJNB7",
          "rule": "最多停留 4 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "JNB",
      "terminal": "A 航廈",
      "name": "Shongololo Lounge",
      "place": "國際線證照查驗後左轉往 A7–A18，經法航館後搭電扶梯，左側即是",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "af.pJNB3",
          "rule": "最多停留 4 小時。未滿 2 歲免費。酒精飲料自 11:00 起供應。",
          "window": "06:00–23:00"
        },
        "mc": {
          "source": "af.mJNB3",
          "rule": "最多停留 4 小時。未滿 2 歲免費。酒精飲料自 11:00 起供應。",
          "window": "06:00–22:00"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "JNB",
      "terminal": "A 航廈",
      "name": "Mashonzha Lounge",
      "place": "國際線證照查驗後穿過免稅區，循 Emirates 指標上樓左轉，入口在右側",
      "hours": "06:00–22:00",
      "methods": {
        "pp": {
          "source": "af.pJNB5",
          "rule": "最多停留 4 小時。未滿 2 歲免費。酒精飲料自 11:00 起供應。"
        },
        "mc": {
          "source": "af.mJNB5",
          "rule": "最多停留 4 小時。未滿 2 歲免費。酒精飲料自 11:00 起供應。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "JNB",
      "terminal": "B 航廈",
      "name": "ORT Sky Lounge",
      "place": "國內線安檢後右轉，搭電梯至 4 樓左側",
      "hours": "週一至五 04:30–21:00，週六、日 05:00–21:00",
      "methods": {
        "pp": {
          "source": "af.pJNB",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mJNB",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "JNB",
      "terminal": "B 航廈",
      "name": "Bidvest Premier Lounge",
      "place": "國內線安檢後，在糖果店後方搭電扶梯下樓",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "af.pJNB4",
          "rule": "限起飛前 2 小時內入場，最多停留 2 小時。未滿 2 歲不得入場。提早入場須另付費。",
          "window": "週一至五 04:30–21:00，週六、日 05:00–21:00"
        },
        "mc": {
          "source": "af.mJNB4",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。",
          "window": "週一至五 04:30–21:00，週六、日 05:00–21:00"
        },
        "dp": {
          "source": "af.d101502",
          "rule": "限起飛前 2 小時內入場。最多停留 2 小時。未滿 2 歲免費。須出示龍騰會員憑證，無法直接刷銀行卡。",
          "window": "04:30–21:00"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "限國內線。各方案對未滿 2 歲幼兒的規定不同，攜幼兒請先向館方確認。"
    },
    {
      "code": "CPT",
      "terminal": "國際線",
      "name": "CPT Premier Lounge",
      "place": "國際線證照查驗後，出發大廳右側",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "pp.CPT0",
          "rule": "限預定起飛前 4 小時內入場，提早入場須另付費。未滿 2 歲免費。",
          "window": "週一至五 05:30–23:30，週六、日 06:00–23:30"
        },
        "mc": {
          "source": "mc.CPT0",
          "rule": "限預定起飛前 4 小時內入場，提早入場須另付費。未滿 2 歲免費。",
          "window": "週一至五 05:30–23:30，週六、日 06:00–23:30"
        },
        "dp": {
          "source": "af.d101498",
          "window": "05:00–23:30",
          "rule": "限起飛前 4 小時內入場。最多停留 4 小時。未滿 2 歲免費。須出示龍騰會員憑證，無法直接刷銀行卡。"
        }
      },
      "features": "點心飲料、Wi-Fi",
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "Bidvest Premier Lounge Cape Town International 1"
      ]
    },
    {
      "code": "CPT",
      "terminal": "國際線",
      "name": "Bidvest Premier Lounge · International 2",
      "place": "證照查驗後左轉，經 A3 登機門往 B 區電扶梯，位於夾層",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "af.pCPT4",
          "rule": "限預定起飛前 4 小時內入場，提早入場須另付費。未滿 2 歲免費。",
          "window": "04:00–翌日 00:30"
        },
        "mc": {
          "source": "af.mCPT4",
          "rule": "限預定起飛前 4 小時內入場，提早入場須另付費。未滿 2 歲免費。",
          "window": "04:00–翌日 00:30"
        },
        "dp": {
          "source": "af.d431521",
          "rule": "最多停留 4 小時。未滿 2 歲免費。",
          "window": "05:30–23:30"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CPT",
      "terminal": "國內線",
      "name": "Bidvest Premier Lounge",
      "place": "安檢後右轉至走廊盡頭再右轉，搭電梯至 4 樓後前行約 20 公尺",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "af.pCPT",
          "rule": "最多停留 2 小時。未滿 2 歲免費。提早入場須另付費。",
          "window": "週一至五 04:30–19:30，週六、日 04:30–18:30"
        },
        "mc": {
          "source": "af.mCPT",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。",
          "window": "週一至五 04:30–19:30，週六、日 04:30–18:30"
        },
        "dp": {
          "source": "af.d101497",
          "rule": "限起飛前 2 小時內入場。最多停留 2 小時。未滿 2 歲免費。須出示龍騰會員憑證，無法直接刷銀行卡。",
          "window": "04:30–21:00"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "DUR",
      "terminal": "國內線",
      "name": "Bidvest Premier Lounge",
      "place": "安檢後右轉，搭電梯或走樓梯至 3 樓後右轉",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "af.pDUR",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。",
          "window": "05:15–20:15"
        },
        "mc": {
          "source": "af.mDUR",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。",
          "window": "05:15–20:15"
        },
        "dp": {
          "source": "af.d101505",
          "rule": "限起飛前 2 小時內入場。最多停留 2 小時。未滿 2 歲免費。須出示龍騰會員憑證，無法直接刷銀行卡。",
          "window": "05:15–20:30"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "DUR",
      "terminal": "國際線",
      "name": "Umphafa Lounge",
      "place": "通過出境查驗後搭電梯至 3 樓",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "af.pDUR1",
          "rule": "最多停留 4 小時。未滿 2 歲免費。",
          "window": "14:00–19:00"
        },
        "mc": {
          "source": "af.mDUR1",
          "rule": "最多停留 4 小時。未滿 2 歲免費。",
          "window": "14:00–19:00"
        },
        "dp": {
          "source": "af.d101152",
          "rule": "最多停留 4 小時。未滿 3 歲免費。",
          "window": "07:00–21:00"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "PLZ",
      "terminal": "國內線",
      "name": "Bidvest Premier Lounge",
      "place": "安檢後依指標上樓至 Level 1",
      "hours": "週一至五 07:00–19:00，週六 07:00–16:00，週日 10:00–19:00",
      "methods": {
        "pp": {
          "source": "af.pPLZ",
          "rule": "最多停留 2 小時。未滿 2 歲免費。提早入場須另付費。"
        },
        "mc": {
          "source": "af.mPLZ",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "GRJ",
      "terminal": "國內線",
      "name": "Bidvest Premier Lounge",
      "place": "安檢後走樓梯上一層，入口在正前方",
      "hours": "週一至五 07:00–19:00，週六 07:00–15:00，週日 08:30–19:00",
      "methods": {
        "pp": {
          "source": "af.pGRJ",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mGRJ",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "ELS",
      "terminal": "國內線",
      "name": "Bidvest Premier Lounge",
      "place": "地面層安檢後右轉，走廊盡頭",
      "hours": "08:00–18:00",
      "methods": {
        "pp": {
          "source": "af.pELS",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mELS",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "HLA",
      "terminal": "主航廈",
      "name": "Bidvest Premier Lounge",
      "place": "安檢後右轉",
      "hours": "週一至三 06:30–14:30，週四、五 06:30–20:00，週六、日 06:30–19:00",
      "methods": {
        "pp": {
          "source": "af.pHLA",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mHLA",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dep"
      ]
    },
    {
      "code": "BFN",
      "terminal": "主航廈",
      "name": "Bidvest Premier Lounge",
      "place": "安檢後右側",
      "hours": "07:00–19:00",
      "methods": {
        "pp": {
          "source": "af.pBFN",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mBFN",
          "rule": "限預定起飛前 2 小時內入場，提早入場須另付費。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dep"
      ]
    },
    {
      "code": "SSH",
      "terminal": "T1",
      "name": "Pearl Lounge",
      "place": "國際線證照查驗及 X 光安檢後搭電扶梯下一層，再搭電梯至 2 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pSSH",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mSSH",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "af.d303489",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SSH",
      "terminal": "T2",
      "name": "Pearl Lounge · 公共區",
      "place": "地面層，通過報到櫃檯後左轉，往護照查驗處方向",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pSSH1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mSSH1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "public",
        "dep"
      ],
      "warning": "位在出境查驗前，請預留通關時間。"
    },
    {
      "code": "SSH",
      "terminal": "T2",
      "name": "Pearl Lounge · 管制區",
      "place": "國際線最後一道安檢後，地面層 10 號登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pSSH2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mSSH2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HRG",
      "terminal": "T1",
      "name": "Pearl Lounge · 30 號門",
      "place": "出境及最後一道安檢後往 30 號門，從接待處搭電梯或走樓梯上 2 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pHRG1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mHRG1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "此區僅供俄羅斯包機旅客使用。"
    },
    {
      "code": "HRG",
      "terminal": "T1",
      "name": "Pearl Lounge · 36 號門",
      "place": "國際線最後一道安檢後，2 樓 36 號門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pHRG3",
          "rule": "最多停留 3 小時。"
        },
        "mc": {
          "source": "af.mHRG3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HRG",
      "terminal": "T2",
      "name": "Pearl Lounge",
      "place": "國際線第一道 X 光安檢後，公共區報到櫃檯旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pHRG2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mHRG2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl",
        "public",
        "dep"
      ],
      "warning": "限國際線，位在出境查驗前。"
    },
    {
      "code": "HBE",
      "terminal": "T1",
      "name": "Pearl Lounge",
      "place": "國際線安檢後 2 樓，登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pHBE",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mHBE",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HBE",
      "terminal": "T2",
      "name": "Pearl Lounge",
      "place": "國際線最後一道安檢後右側，2 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pHBE1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mHBE1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "LXR",
      "terminal": "國際線",
      "name": "Pearl Lounge",
      "place": "搭電梯至 1 樓，最後一道 X 光安檢後左側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pLXR",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mLXR",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "LXR",
      "terminal": "國內線",
      "name": "Pearl Lounge",
      "place": "地面層最後一道 X 光安檢後右側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pLXR1",
          "rule": "最多停留 3 小時。未滿 2 歲可入場，費用請洽館方。"
        },
        "mc": {
          "source": "af.mLXR1",
          "rule": "最多停留 3 小時。未滿 2 歲可入場，費用請洽館方。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "CMN",
      "terminal": "T1",
      "name": "Casablanca Aspire Lounge",
      "place": "國際線及轉機區 1 樓右側，可從 F4 對面或 2 樓專用電梯進入",
      "hours": "04:00–22:00",
      "methods": {
        "pp": {
          "source": "af.pCMN8",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "af.mCMN8",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "CMN",
      "terminal": "T2",
      "name": "Aspire Executive Lounge Casablanca",
      "place": "國際線及轉機區 1 樓，可從 A8 對面或 2 樓專用電梯進入",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pCMN7",
          "rule": "限預定起飛前 3 小時內入場。"
        },
        "mc": {
          "source": "af.mCMN7",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "RAK",
      "terminal": "國際線",
      "name": "Aspire Lounge Marrakech",
      "place": "出境及安檢後 2 樓，A3 登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pRAK4",
          "rule": "限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "af.mRAK4",
          "rule": "限預定起飛前 3 小時內入場。未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "TNG",
      "terminal": "國際線",
      "name": "Tangier Aspire Lounge",
      "place": "通過證照查驗後，地面層出發登機門旁",
      "hours": "05:00–23:00",
      "methods": {
        "pp": {
          "source": "af.pTNG2",
          "rule": "限預定起飛前 3 小時內入場。最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mTNG2",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "AGA",
      "terminal": "國際線",
      "name": "Agadir Aspire Lounge",
      "place": "國際線及轉機區地面層，靠近登機門",
      "hours": "07:00–22:00",
      "methods": {
        "pp": {
          "source": "af.pAGA3",
          "rule": "限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mAGA3",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "FEZ",
      "terminal": "國際線",
      "name": "Aspire Executive Lounge",
      "place": "安檢後 A1 登機門旁",
      "hours": "07:00–20:00",
      "methods": {
        "pp": {
          "source": "af.pFEZ4",
          "rule": "限預定起飛前 3 小時內入場。最多停留 3 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "af.mFEZ4",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "TUN",
      "terminal": "T1",
      "name": "Privilege Lounge Tunis",
      "place": "國際線及轉機區，證照查驗後 1 樓免稅店附近",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pTUN2",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。最多停留 4 小時。"
        },
        "mc": {
          "source": "af.mTUN2",
          "rule": "限預定起飛前 3 小時內入場。未滿 2 歲免費。"
        },
        "dp": {
          "source": "af.d4083150",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "NBO",
      "terminal": "T2",
      "name": "Mara Lounge",
      "place": "國際線證照查驗後 1 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pNBO",
          "rule": "最多停留 3 小時。每位持卡人限帶 1 名兒童，未滿 12 歲免費。"
        },
        "mc": {
          "source": "af.mNBO",
          "rule": "最多停留 3 小時。每位持卡人限帶 1 名兒童，未滿 12 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "僅限 T2 國際線出發，T1 旅客無法使用。"
    },
    {
      "code": "NBO",
      "terminal": "T2",
      "name": "Mount Kenya Lounge",
      "place": "國內線安檢後 1 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pNBO1",
          "rule": "最多停留 3 小時。每位持卡人限帶 1 名兒童，未滿 12 歲免費。"
        },
        "mc": {
          "source": "af.mNBO1",
          "rule": "最多停留 3 小時。每位持卡人限帶 1 名兒童，未滿 12 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "僅限 T2 國內線出發，T1 旅客無法使用。"
    },
    {
      "code": "NBO",
      "terminal": "T1E",
      "name": "Turkish Airlines Star Alliance Lounge",
      "place": "國際出發層，安檢後沿 13 號門往 4 號門方向走，靠近 3 號門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pNBO2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mNBO2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "af.d499704",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "NBO",
      "terminal": "T1B",
      "name": "Aspire Nairobi",
      "place": "國際線安檢後 11 號門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pNBO3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "af.mNBO3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "dp": {
          "source": "af.d352521",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "NBO",
      "terminal": "T1C",
      "name": "Plaza Premium Lounge",
      "place": "國際線安檢後 2 樓，4 號登機門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pNBO5",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mNBO5",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "amex": {
          "source": "af.axNBO",
          "rule": "直接憑卡最多停留 3 小時。未滿 2 歲由成人陪同免費。"
        },
        "amexeva": {
          "source": "af.axNBO",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限國際線出發，位於 4 號門旁。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "note": "請依國際線 4 號門指標前往。部分卡片指南仍標示 T1D。",
      "sources": [
        "af.nboOp"
      ],
      "amexNetwork": "plaza"
    },
    {
      "code": "NBO",
      "terminal": "T1A",
      "name": "Pride Lounge",
      "place": "國際線免稅店後左轉往 17 號門，搭電梯或走樓梯至 2 樓",
      "hours": "24 小時",
      "methods": {
        "dp": {
          "source": "af.d3941888",
          "rule": "最多停留 4 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "Kenya Airways",
        "肯亞航空"
      ]
    },
    {
      "code": "NBO",
      "terminal": "T1C",
      "name": "Asante Lounge",
      "place": "國際線安檢後 1 樓，6 號門旁",
      "hours": "24 小時",
      "methods": {
        "dp": {
          "source": "af.d3942578",
          "rule": "最多停留 4 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "Kenya Airways",
        "肯亞航空"
      ]
    },
    {
      "code": "NBO",
      "terminal": "T1D",
      "name": "Msafiri Lounge",
      "place": "國內線安檢後地面層，1 號門旁",
      "hours": "24 小時",
      "methods": {
        "dp": {
          "source": "af.d3942664",
          "rule": "最多停留 4 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ],
      "aliases": [
        "Kenya Airways",
        "肯亞航空"
      ]
    },
    {
      "code": "MBA",
      "terminal": "T1",
      "name": "Safari Comfort Lounge",
      "place": "搭電梯或電扶梯至 1 樓，通過檢查後左轉循指標前往",
      "hours": "07:00–18:00",
      "methods": {
        "pp": {
          "source": "af.pMBA",
          "rule": "未滿 6 歲免費。"
        },
        "mc": {
          "source": "af.mMBA",
          "rule": "未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ],
      "warning": "平時僅限國內線。Safari VIP 維修期間暫接待國際線旅客，請依現場指引。"
    },
    {
      "code": "MBA",
      "terminal": "T1",
      "name": "Bosphorus Lounge",
      "place": "國際線 1 樓安檢及證照查驗後右轉，從咖啡店旁樓梯上樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pMBA2",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "af.mMBA2",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MBA",
      "terminal": "T2",
      "name": "Bosphorus Domestic Lounge",
      "place": "國內線第二道安檢後左側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pMBA3",
          "rule": "最多停留 3 小時。未滿 4 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "ADD",
      "terminal": "T2",
      "name": "Plaza Premium Lounge",
      "place": "國際線及轉機區，安檢後 2 樓 A7 登機門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pADD",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mADD",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "dp": {
          "source": "af.d416604",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "amex": {
          "source": "af.axADD",
          "rule": "限國際線出發。"
        },
        "amexeva": {
          "source": "af.axADD",
          "sameAs": "amex"
        },
        "amexblack": {
          "source": "ax.twglobal",
          "rule": "限 T2 國際線出發。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "amexNetwork": "plaza"
    },
    {
      "code": "DAR",
      "terminal": "T3",
      "name": "CIP Lounge",
      "place": "國際線及轉機區，出境後右轉往 C6，經過電梯及商店後左轉走到底",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pDAR",
          "rule": "最多停留 4 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "af.mDAR",
          "rule": "最多停留 4 小時。未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DAR",
      "terminal": "T3",
      "name": "Twiga Business Lounge",
      "place": "國際線及轉機區，出境後 2 樓 C4 登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pDAR1",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "af.mDAR1",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        },
        "dp": {
          "source": "af.d416490",
          "rule": "最多停留 4 小時。未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "DAR",
      "terminal": "T1",
      "name": "Equity Aviation Lounge",
      "place": "安檢後依候機區指標前往",
      "hours": "05:30–20:00",
      "methods": {
        "pp": {
          "source": "af.pDAR2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mDAR2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ]
    },
    {
      "code": "JRO",
      "terminal": "國際線",
      "name": "Twiga Lounge by Aspire",
      "place": "安檢後 3、4 號門附近",
      "hours": "週一、三、五、日 12:00–22:00，週二、四 05:00–22:00，週六 04:00–22:00",
      "methods": {
        "pp": {
          "source": "af.pJRO1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mJRO1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ZNZ",
      "terminal": "T2",
      "name": "Paradise Arrival Business Lounge",
      "place": "國際線抵達地面層，入境護照查驗處左側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pZNZ1",
          "rule": "限抵達旅客。未滿 12 歲免費。持卡人及同行者可在館內出示有效會員憑證，使用快速通關及入境協助服務。"
        },
        "mc": {
          "source": "af.mZNZ1",
          "rule": "限抵達旅客。未滿 12 歲免費。持卡人及同行者可在館內出示有效會員憑證，使用快速通關及入境協助服務。"
        }
      },
      "departureZones": [
        "arrival",
        "intl"
      ]
    },
    {
      "code": "ZNZ",
      "terminal": "T3",
      "name": "Marhaba Zanzibar (South) Y3",
      "place": "國際線及轉機區，出境後直行，右側 1、2 號門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pZNZ3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mZNZ3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ZNZ",
      "terminal": "T2",
      "name": "The Premium Lounge (Departures)",
      "place": "出發區 1 樓，證照查驗櫃檯與香料店之間",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pZNZ5",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mZNZ5",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "KGL",
      "terminal": "國際線",
      "name": "Pearl Lounge",
      "place": "出境管制區免稅商店後方",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pKGL",
          "rule": "最多停留 4 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "af.mKGL",
          "rule": "最多停留 4 小時。未滿 2 歲免費。請穿著整齊休閒服裝。暫停供應熱食。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "EBB",
      "terminal": "國際線",
      "name": "Karibuni Lounge",
      "place": "國際線出發候機區盡頭，靠近登機門",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pENT",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mENT",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "SEZ",
      "terminal": "國際線",
      "name": "Salon Vallée de Mai",
      "place": "安檢後左轉往登機門方向，位於 1 樓",
      "hours": "首班機前 3 小時至末班機，依班表調整",
      "methods": {
        "pp": {
          "source": "af.pSEZ",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mSEZ",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "週三、六 14:00–17:00 座位有限，可能限制入場。",
      "aliases": [
        "Salon Vallee de Mai"
      ]
    },
    {
      "code": "SEZ",
      "terminal": "國內線",
      "name": "Payanke Lounge",
      "place": "安檢前公共區 1 樓，國內線報到櫃檯上方",
      "hours": "04:00–00:00",
      "methods": {
        "pp": {
          "source": "af.pSEZ1",
          "rule": "本人及同行者須出示當日已確認航班的登機證。最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mSEZ1",
          "rule": "本人及同行者須出示當日已確認航班的登機證。最多停留 3 小時。未滿 4 歲免費。"
        },
        "dp": {
          "source": "af.d399173",
          "rule": "最多停留 2 小時。未滿 5 歲免費。可供國內及國際線出發、抵達旅客使用。除糕點外的冷熱餐食另計。",
          "departureZones": [
            "intl",
            "dom",
            "arrival",
            "public",
            "dep"
          ]
        }
      },
      "departureZones": [
        "dom",
        "intl",
        "public",
        "dep"
      ],
      "warning": "位於國內航廈，國際線旅客亦可使用。",
      "aliases": [
        "Payanke CIP Lounge"
      ]
    },
    {
      "code": "MRU",
      "terminal": "國際線",
      "name": "Amédée Maingard Lounge",
      "place": "安檢後經 MDFP 免稅店右轉，入口位於正前方",
      "hours": "05:00–00:00，依航班調整",
      "methods": {
        "pp": {
          "source": "af.pMRU",
          "rule": "最多停留 3 小時。每位持卡人限帶 2 名兒童，未滿 12 歲免費。"
        },
        "mc": {
          "source": "af.mMRU",
          "rule": "最多停留 3 小時。每位持卡人限帶 2 名兒童，未滿 12 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "Amedee Maingard Lounge",
        "Air Mauritius",
        "模里西斯航空"
      ]
    },
    {
      "code": "MRU",
      "terminal": "國際線",
      "name": "Salon Nénuphar",
      "place": "安檢後左轉，19 號門對面",
      "hours": "05:00–23:30，依航班調整",
      "methods": {
        "pp": {
          "source": "af.pMRU1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mMRU1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "aliases": [
        "Salon Nenuphar"
      ]
    },
    {
      "code": "TNR",
      "terminal": "國際線",
      "name": "Primeclass Lounge",
      "place": "國際線及轉機區，安檢及免稅店後 1 樓，出發大廳左側 22A 登機門旁",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pTNR",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mTNR",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ACC",
      "terminal": "T3",
      "name": "Adinkra Lounge",
      "place": "國際線安檢後右轉往 C4 登機門，依指標前往",
      "hours": "06:00–23:00",
      "methods": {
        "pp": {
          "source": "af.pACC",
          "rule": "未滿 2 歲不得入場。"
        },
        "mc": {
          "source": "af.mACC",
          "rule": "未滿 2 歲不得入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ACC",
      "terminal": "T3",
      "name": "Akwaaba Pearl Lounge",
      "place": "國際線出境管制區 5 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pACC1",
          "rule": "最多停留 4 小時。未滿 2 歲免費。淋浴每次另收 15 美元。"
        },
        "mc": {
          "source": "af.mACC1",
          "rule": "最多停留 4 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ACC",
      "terminal": "T3",
      "name": "Sanbra Priority Lounge",
      "place": "國際線出發大廳 3 樓 C3 登機門對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pACC2",
          "rule": "最多停留 4 小時。未滿 4 歲免費。"
        },
        "mc": {
          "source": "af.mACC2",
          "rule": "最多停留 4 小時。未滿 4 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ACC",
      "terminal": "T2",
      "name": "Adinkra Lounge",
      "place": "國內線報到後左轉，1 樓 3 號登機門旁",
      "hours": "06:00–19:00",
      "methods": {
        "pp": {
          "source": "af.pACC3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mACC3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "LOS",
      "terminal": "國際航廈",
      "name": "SDS Lounge Services",
      "place": "國際線出境層 E 區，通關後右轉經工藝品商店，在 Business Mart 免稅店對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pLOS1",
          "rule": "未滿 6 歲免費。請穿著整齊休閒服裝。SPA 須另付費。"
        },
        "mc": {
          "source": "af.mLOS1",
          "rule": "未滿 6 歲免費。請穿著整齊休閒服裝。SPA 須另付費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "LOS",
      "terminal": "國際航廈",
      "name": "Skyway Premium Lounge",
      "place": "自 D 入口安檢後左轉往 E 區約 100 公尺，或從中央安檢口出來後右轉",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pLOS5",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "af.mLOS5",
          "rule": "最多停留 3 小時。未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "LOS",
      "terminal": "國際航廈",
      "name": "Llegada Arrival Lounge · D 區",
      "place": "D 區入境查驗後，行李提領大廳對面",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pLOS7",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "af.mLOS7",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "arrival",
        "intl"
      ],
      "warning": "限國際線抵達旅客。"
    },
    {
      "code": "LOS",
      "terminal": "國際航廈",
      "name": "Llegada Arrival Lounge · E 區",
      "place": "E 區入境查驗後，抵達大廳右側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pLOS8",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "af.mLOS8",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        }
      },
      "departureZones": [
        "arrival",
        "intl"
      ],
      "warning": "限國際線抵達旅客。"
    },
    {
      "code": "LOS",
      "terminal": "T2",
      "name": "The Atelier Lounge",
      "place": "國際出發及轉機區，通關安檢後直行，搭電梯或電扶梯至 1 樓",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pLOS12",
          "rule": "最多停留 3 小時。未滿 12 歲免費。"
        },
        "mc": {
          "source": "af.mLOS12",
          "rule": "最多停留 3 小時。未滿 12 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "LOS",
      "terminal": "國內航廈",
      "name": "The Gabfol Lounge",
      "place": "國內線 GAT 1 的 Arik Air 區，安檢後立即左轉",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "af.pLOS6",
          "rule": "未滿 2 歲免費。酒精飲料僅限年滿 18 歲，僅啤酒免費。",
          "window": "07:00–17:00"
        },
        "mc": {
          "source": "af.mLOS6",
          "rule": "未滿 2 歲免費。酒精飲料僅限年滿 18 歲，僅啤酒免費。",
          "window": "07:00–17:00"
        },
        "dp": {
          "source": "af.d303442",
          "rule": "最多停留 3 小時。未滿 2 歲免費。",
          "window": "06:00–18:00"
        }
      },
      "departureZones": [
        "dom"
      ],
      "warning": "限國內線 GAT 1 出發。"
    },
    {
      "code": "LOS",
      "terminal": "國內航廈",
      "name": "LOUNGE ONE * ALTCLUB",
      "place": "國內線管制區 1 樓，循館名指標前往",
      "hours": "07:00–22:00",
      "methods": {
        "pp": {
          "source": "af.pLOS13",
          "rule": "未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mLOS13",
          "rule": "未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "LOS",
      "terminal": "國內航廈",
      "name": "VIP Lounge",
      "place": "國內線 2 樓安檢後右轉進入出發大廳，再搭電梯或走樓梯至 3 樓",
      "hours": "06:30–23:55，週四至 23:50",
      "methods": {
        "pp": {
          "source": "af.pLOS2",
          "rule": "未滿 2 歲免費。每人限 2 杯免費飲料。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "ABV",
      "terminal": "新國際航廈",
      "name": "SDS Lounge",
      "place": "國際線安檢後循 Premium Lounges 指標左轉，上 3 樓後往 Executive Lounge",
      "hours": "04:00–00:00",
      "methods": {
        "pp": {
          "source": "af.pABV1",
          "rule": "未滿 3 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "af.mABV1",
          "rule": "未滿 3 歲免費。請穿著整齊休閒服裝。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ABV",
      "terminal": "新國際航廈",
      "name": "Pearl Lounge",
      "place": "國際線及轉機區 F 區 0 樓，登機門前最後一道安檢後",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pABV6",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mABV6",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ABV",
      "terminal": "國際航廈",
      "name": "The Gabfol Lounge",
      "place": "2 樓中央安檢區左側 3 號貴賓室",
      "hours": "07:00–23:00",
      "methods": {
        "pp": {
          "source": "af.pABV4",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        },
        "mc": {
          "source": "af.mABV4",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "ABV",
      "terminal": "國內航廈",
      "name": "Lounge One",
      "place": "國內線 B 區安檢後右側，登機門對面",
      "hours": "06:30–20:00",
      "methods": {
        "pp": {
          "source": "af.pABV2",
          "rule": "未滿 5 歲免費。每人限 1 杯免費飲料。"
        },
        "mc": {
          "source": "af.mABV2",
          "rule": "未滿 5 歲免費。每人限 1 杯免費飲料。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "ABV",
      "terminal": "國內航廈",
      "name": "@9tysix Lounge",
      "place": "國內線出發大廳管制區 2 樓",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "af.pABV3",
          "rule": "未滿 5 歲免費。",
          "window": "06:00–22:20，週四至 21:40，週六至 21:10，週日至 22:25"
        },
        "mc": {
          "source": "af.mABV3",
          "rule": "未滿 5 歲免費。",
          "window": "06:00 至末班機"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "ABV",
      "terminal": "國內航廈",
      "name": "Airspace Lounge",
      "place": "國內線 D 區 1 樓，安檢前公共區右側",
      "hours": "07:00–20:00",
      "methods": {
        "pp": {
          "source": "af.pABV5",
          "rule": "最多停留 3 小時。未滿 6 歲免費。"
        },
        "mc": {
          "source": "af.mABV5",
          "rule": "最多停留 3 小時。未滿 6 歲免費。酒精飲料另付費。12 月 25 日及 1 月 1 日休館。"
        }
      },
      "departureZones": [
        "dom",
        "public",
        "dep"
      ],
      "warning": "Mastercard 公布聖誕節及元旦休館，預計當日使用其他方案請先確認。",
      "timeZone": "Africa/Lagos",
      "specialHours": {
        "2026-12-25": "Mastercard 公告休館",
        "2027-01-01": "Mastercard 公告休館"
      }
    },
    {
      "code": "DLA",
      "terminal": "主航廈",
      "name": "Club Market VIP Lounge",
      "place": "安檢及證照查驗前，公共大廳 ATM 附近",
      "hours": "週三、五 15:00–22:30，其餘 07:00–15:00",
      "methods": {
        "pp": {
          "source": "af.pDLA",
          "rule": "未滿 2 歲免費。館內可辦理報到。"
        },
        "mc": {
          "source": "af.mDLA",
          "rule": "未滿 2 歲免費。館內可辦理報到。"
        }
      },
      "departureZones": [
        "public",
        "dep"
      ]
    },
    {
      "code": "DLA",
      "terminal": "主航廈",
      "name": "Air France Lounge",
      "place": "國際線安檢前，通過護照查驗後",
      "hours": "10:00–23:00",
      "methods": {
        "pp": {
          "source": "af.pDLA1",
          "rule": "限起飛前 5 小時內入場。成人陪同的未滿 2 歲幼兒免費。"
        },
        "mc": {
          "source": "af.mDLA1",
          "rule": "限起飛前 5 小時內入場。成人陪同的未滿 2 歲幼兒免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "WDH",
      "terminal": "T2",
      "name": "Paragon Premium Lounge",
      "place": "國際線及轉機區，出境後地面層左側，靠近 1、2 號門",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "af.pWDH2",
          "rule": "最多停留 3 小時。未滿 3 歲免費。",
          "window": "24 小時"
        },
        "mc": {
          "source": "af.mWDH2",
          "rule": "最多停留 3 小時。未滿 3 歲免費。",
          "window": "24 小時"
        },
        "dp": {
          "source": "af.d3573901",
          "rule": "最多停留 3 小時。未滿 3 歲免費。",
          "window": "05:00–20:00"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "VFA",
      "terminal": "國際航廈",
      "name": "Dzimbahwe Executive Lounge",
      "place": "國際線 1 樓，電扶梯上樓後左轉",
      "hours": "06:00–18:00",
      "methods": {
        "pp": {
          "source": "af.pVFA",
          "rule": "最多停留 2 小時。未滿 12 歲不得入場。"
        },
        "mc": {
          "source": "af.mVFA",
          "rule": "最多停留 2 小時。未滿 12 歲不得入場。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "VFA",
      "terminal": "國際航廈",
      "name": "Pearl Lounge",
      "place": "國際線出境後 2 樓，6 號門附近",
      "hours": "05:00–18:00",
      "methods": {
        "pp": {
          "source": "af.pVFA3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mVFA3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "VFA",
      "terminal": "主航廈",
      "name": "Makuwa Lounge · 右側",
      "place": "國際線出境後上 2 樓左轉，經 Café Expresso 和 The Victoria Falls Shop，再左轉，入口在右側",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "af.pVFA1",
          "rule": "最多停留 3 小時。未滿 6 歲免費。",
          "window": "每日 08:00 開放，週一、六至 18:40，週二至 16:40，週三、五至 18:10，週四至 16:00，週日至 18:25"
        },
        "mc": {
          "source": "af.mVFA1",
          "rule": "最多停留 3 小時。未滿 6 歲免費。",
          "window": "08:00 至末班機，依航班調整"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "VFA",
      "terminal": "主航廈",
      "name": "Makuwa Lounge · 左側",
      "place": "國際線出境後上 2 樓左轉，經 Café Expresso 和 The Victoria Falls Shop，入口在左側",
      "hours": "依入場方案而異",
      "methods": {
        "pp": {
          "source": "af.pVFA2",
          "rule": "最多停留 3 小時。未滿 6 歲免費。",
          "window": "每日 08:00 開放，週一、六至 18:40，週二至 16:40，週三、五至 18:10，週四至 16:00，週日至 18:25"
        },
        "mc": {
          "source": "af.mVFA2",
          "rule": "最多停留 3 小時。未滿 6 歲免費。",
          "window": "08:00 至末班機，依航班調整"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "LUN",
      "terminal": "T2",
      "name": "Pearl Lounge Zambia",
      "place": "國際線及轉機區 2 樓，4 號門附近",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pLUN1",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        },
        "mc": {
          "source": "af.mLUN1",
          "rule": "最多停留 3 小時。未滿 5 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ],
      "warning": "由 T1 前往時，須在連通走廊先告知安檢及移民官目的地，並預留返回登機門的時間。"
    },
    {
      "code": "LVI",
      "terminal": "T2",
      "name": "ConnieK Livingstone Lounge",
      "place": "證照查驗後右轉，上 1 樓後直行",
      "hours": "08:00–18:00",
      "methods": {
        "pp": {
          "source": "af.pLVI2",
          "rule": "最多停留 5 小時。未滿 5 歲免費。"
        },
        "mc": {
          "source": "af.mLVI2",
          "rule": "最多停留 5 小時。未滿 5 歲免費。12 月 25 日及耶穌受難日不開放。"
        }
      },
      "departureZones": [
        "dom",
        "intl"
      ],
      "warning": "聖誕節和耶穌受難日可能休館，出發前請確認。",
      "timeZone": "Africa/Lusaka",
      "specialHours": {
        "2026-12-25": "Mastercard 公告休館",
        "2027-03-26": "Mastercard 公告休館"
      }
    },
    {
      "code": "HRE",
      "terminal": "國際航廈",
      "name": "Khami Lounge",
      "place": "出境及安檢後經免稅店左轉，11 號門旁",
      "hours": "04:00–翌日 02:00",
      "methods": {
        "pp": {
          "source": "af.pHRE",
          "rule": "最多停留 3 小時。未滿 3 歲免費。所有兒童須有成人陪同。"
        },
        "mc": {
          "source": "af.mHRE",
          "rule": "最多停留 3 小時。未滿 3 歲免費。所有兒童須有成人陪同。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HRE",
      "terminal": "國際航廈",
      "name": "The Lounge",
      "place": "出境後左轉，0 樓 2 號門對面",
      "hours": "週一 04:00–19:00，週三、五 04:00–翌日 02:00，其餘 06:00–19:00",
      "methods": {
        "pp": {
          "source": "af.pHRE1",
          "rule": "最多停留 3 小時。未滿 12 歲免費。"
        },
        "mc": {
          "source": "af.mHRE1",
          "rule": "最多停留 3 小時。未滿 12 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HRE",
      "terminal": "國際航廈",
      "name": "Pearl Lounge",
      "place": "安檢後經免稅店左轉，搭電梯至 0 樓 5 號門附近",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pHRE2",
          "rule": "最多停留 4 小時。未滿 3 歲免費。"
        },
        "mc": {
          "source": "af.mHRE2",
          "rule": "最多停留 4 小時。未滿 3 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HRE",
      "terminal": "國際航廈",
      "name": "Premium Luxury Lounge (Private)",
      "place": "安檢後左轉，搭電扶梯至 0 樓，位於 1、2 號門之間左側",
      "hours": "24 小時",
      "methods": {
        "pp": {
          "source": "af.pHRE3",
          "rule": "最多停留 4 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mHRE3",
          "rule": "最多停留 4 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "HRE",
      "terminal": "國際航廈",
      "name": "Blueberry Premium Lounge",
      "place": "出境及安檢後，10 號門附近",
      "hours": "07:00–19:00",
      "methods": {
        "pp": {
          "source": "af.pHRE4",
          "rule": "未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mHRE4",
          "rule": "未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MPM",
      "terminal": "國際航廈",
      "name": "Executivo 2000 Lounge",
      "place": "出境安檢後第一個走廊左轉，再左轉至盡頭，1 號門對面",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "af.pMPM1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mMPM1",
          "rule": "最多停留 3 小時。未滿 2 歲免費。熱食暫停供應，提供點心及三明治。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "MPM",
      "terminal": "國內航廈",
      "name": "Executivo 2000",
      "place": "國內線管制區 2 樓，1 號門旁",
      "hours": "05:00–22:00",
      "methods": {
        "pp": {
          "source": "af.pMPM2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mMPM2",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "dom"
      ]
    },
    {
      "code": "MPM",
      "terminal": "國際航廈",
      "name": "BomGarfo Lounge",
      "place": "國際線出境安檢後，出發大廳登機門附近",
      "hours": "04:00–00:00",
      "methods": {
        "mc": {
          "source": "af.mMPM3",
          "rule": "最多停留 3 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "GBE",
      "terminal": "主航廈",
      "name": "Nthula Lounge · 國際線",
      "place": "出境後右轉直行",
      "hours": "06:00–18:00",
      "methods": {
        "pp": {
          "source": "af.pGBE",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        },
        "mc": {
          "source": "af.mGBE",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "GBE",
      "terminal": "主航廈",
      "name": "Pula Lounge",
      "place": "國際線出境後直行，1–4 號門附近",
      "hours": "05:30–19:00",
      "methods": {
        "pp": {
          "source": "af.pGBE1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        },
        "mc": {
          "source": "af.mGBE1",
          "rule": "最多停留 2 小時。未滿 2 歲免費。"
        }
      },
      "departureZones": [
        "intl"
      ]
    },
    {
      "code": "GBE",
      "terminal": "主航廈",
      "name": "Nthula Lounge · 國內線",
      "place": "國內線安檢後上 1 樓左轉，入口在左側",
      "hours": "06:00–18:00",
      "methods": {
        "pp": {
          "source": "af.pGBE2",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。免費酒類僅啤酒及葡萄酒。"
        },
        "mc": {
          "source": "af.mGBE2",
          "rule": "最多停留 2 小時。未滿 2 歲免費。請穿著整齊休閒服裝。免費酒類僅啤酒及葡萄酒。"
        }
      },
      "departureZones": [
        "dom"
      ]
    }
  ]
};
