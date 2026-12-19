'use strict';
// Each entry covers ONE direction, keyed by operating
// airline and receiving programme. Never infer eligibility from an award chart.
// 2026-12-19: reviewed KrisFlyer, TrueBlue, Saga Club, Etihad Guest, Eastern Miles and PR codeshares. Other entries as of 2026-12-18.
// Shared accounts use a representative airline for their alliance and name.
const creditPrograms = {
  CX:'國泰・亞洲萬里通', NH:'全日空 ANA Mileage Club', JL:'日本航空 JAL Mileage Bank',
  SQ:'新加坡航空 KrisFlyer', QF:'澳洲航空 Qantas Frequent Flyer', KE:'大韓航空 SKYPASS',
  SK:'北歐航空 EuroBonus', VS:'維珍航空 Flying Club', VN:'越南航空 Lotusmiles',
  AF:'法航／荷航 Flying Blue', LH:'漢莎集團 Miles & More'
};
const crossAccruals = (()=>{
 const cathay='https://www.cathaypacific.com/cx/zh_TW/our-partners/';
 const virgin='https://www.virginatlantic.com/en-US/flying-club/airline-partners/';
 const ana='https://www.ana.co.jp/zh/tw/amc/partner-airlines/';
 const jal='https://www.jal.co.jp/jp/en/jmb/earn/travel/flight/';
 const flyingBlue='https://www.flyingblue.com/en/earn/partners/airline-';
 const skypass='https://www.koreanair.com/contents/skypass/earn-miles/partner-airlines/others';
 const qantas='https://www.qantas.com/en-au/frequent-flyer/calculators/earning-tables/categories';
 const lhGroup='限國泰指定航段。經濟艙 Y、B、M、U 累積 100%，H、Q、V、W、S 累積 50%。';
 return [
  // Verified each direction separately, including routes unique to one programme.
  {"fly":"GA","to":"SQ","limit":"限指定印尼航段","note":"新加坡往返雅加達、峇里島及指定印尼國內線適用。商務艙 C/D/I/J 累積 125%，經濟艙 Y 為 100%、B/K/M/N/W 為 80%、H/Q/S/T/V 為 30%、L 為 10%。不計入 KrisFlyer 菁英會籍。航線請查新航累積表註 5。","url":"https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/charts/KFOALLevels_Nov2026.pdf#page=3","more":"https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/charts/KFOALLevels_Nov2026.pdf#page=4","moreLabel":"航線及限制","reviewed":"2026-12-19"},
  {"fly":"MH","to":"SQ","limit":"限指定航線及訂位艙等","note":"適用新加坡往返吉隆坡、古晉，以及吉隆坡往返倫敦希斯洛等指定航段。商務艙 A/F 累積 150%、C/D/J 為 125%、Z 為 110%。經濟艙 B/H/Y 為 100%、K/L/M/V 為 50%、N/Q/S 為 25%。詳見累積表註 6。","url":"https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/charts/KFOALLevels_Nov2026.pdf#page=3","more":"https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/charts/KFOALLevels_Nov2026.pdf#page=4","moreLabel":"航線及限制","reviewed":"2026-12-19"},
  {"fly":"SQ","to":"MH","limit":"限新加坡往返 11 個航點","note":"新航執飛新加坡往返 KUL、PEN、BCN、BRU、CPH、FCO、LHR、ZRH、IST、CPT、JNB。頭等艙 F/A 累積 150%，商務艙 Z/C/J/U 為 125%、D 為 110%，豪經艙 S/T/P 為 110%、L/R 為 100%，經濟艙 Y/B/E 為 100%、M/H/W 為 50%、Q/N/V/K 為 25%。","url":"https://enrich.malaysiaairlines.com/en/partners/airlines/singapore-airlines.html","reviewed":"2026-12-19"},
  {"fly":"SQ","to":"GA","limit":"僅限指定合作航段","note":"搭新航執飛的指定航段可累積 GarudaMiles，例如新加坡往返雅加達及峇里島。請於訂位時提供會員號碼，實際適用航段、艙等及累積比例須由印尼鷹航確認。","url":"https://www.singaporeair.com/zh_TW/tw/plan-travel/partner-airlines/Garuda-Indonesia/","reviewed":"2026-12-19"},
  {"fly":"SQ","to":"AS","limit":"限指定購票通路","note":"2025 年 9 月 1 日後訂購、2026 年起搭乘的新航航班，須透過 alaskaair.com 購買合格機票才能累積 Atmos 點數。2025 年 8 月 31 日前（含）已訂妥的舊票，請保留訂位日期證明並申請補登。","url":"https://www.alaskaair.com/atmosrewards/content/partners/airlines/singapore-airlines","reviewed":"2026-12-19"},
  {fly:'CI',to:'QF',"marketing":"QF",limit:'限 QF 班號',note:'華航執飛的共掛航班（如台北往返雪梨），須持合資格的 QF 班號機票，才能累積澳航點數與 Status Credits。CI 班號不適用。',url:'https://www.qantas.com/en-au/where-we-fly/partner-airlines/china-airlines'},
  {fly:'NH',to:'VS',limit:'限指定艙等',note:'限全日空執飛的合資格付費機票。經濟艙 Y、B、M 累積 100% Virgin Points，L、K 為 30%。另可累積 Tier Points。',url:virgin+'all-nippon-airways'},
  {fly:'NH',to:'VN',limit:'限 NH 班號及共掛航線',note:'限全日空執飛且掛 NH 班號，航線須在兩家共掛清單內。依全日空訂位艙等累積獎勵哩程，經濟艙 L、K 為 30%。',url:'https://www.vietnamairlines.com/go/en/lotusmiles/earn-miles/earn-miles-after-flights/20'},
  {fly:'SQ',to:'SK',limit:'指定艙等含會籍點數',note:'合資格機票可同時累積 Bonus Points 和 Level Points。依飛行距離與訂位艙等計算，經濟艙 K、N、Q、V 為 50%。',url:'https://www.flysas.com/us-en/eurobonus/partners/airlines/singapore-airlines/'},
  {fly:'AC',to:'CX',limit:'限指定加拿大國內線',note:'限 AC 班號、加航執飛的指定加拿大國內線，如溫哥華往返多倫多、多倫多往返蒙特婁。Economy Basic 不累積。',url:'https://www.cathaypacific.com/cx/en_TW/our-partners/air-canada.html?cxsource=LANGUAGE_SELECTOR_EN_MM'},
  {fly:'CA',to:'CX',limit:'限指定艙等',note:'依訂位艙等及實際飛行距離計算。經濟艙 Y、B 累積 100%，M、U 為 75%，L、K、P 為 25%。',url:cathay+'air-china.html'},
  {fly:'NZ',to:'CX',limit:'限香港與奧克蘭',note:'僅限香港往返奧克蘭。經濟艙 Y、B、M 累積 100%，H、Q、V、W、T 為 50%。',url:cathay+'air-new-zealand.html'},
  {fly:'NZ',to:'VS',limit:'航線及艙等限制',note:'限紐航執飛。部分航線另有排除艙等，例如舊金山飛奧克蘭的 U、E、M、Q、X、N、O 均不累積。',url:virgin+'air-new-zealand'},
  {fly:'LH',to:'CX',limit:'限指定航段',note:lhGroup,url:cathay+'lufthansa.html'},
  {fly:'LX',to:'CX',limit:'限指定航段',note:lhGroup,url:cathay+'swiss-air.html'},
  {fly:'OS',to:'CX',limit:'限指定航段',note:lhGroup,url:cathay+'austrian-airlines.html'},
  {fly:'SA',to:'VS',limit:'限指定艙等',note:'限南非航空執飛，國內線及國際線分開計算。國際線經濟艙 Y、B、M、K 累積 100% Virgin Points，L、W、G 為 25%。',url:virgin+'south-african-airways'},
  {fly:'AF',to:'JL',limit:'日法線有限制',note:'法航自營航班按訂位艙等計算。日本往返巴黎的經濟艙僅 Y、B 可累積，不計入 FLY ON 會籍。',url:jal+'af/'},
  {fly:'AF',to:'QF',limit:'限指定 AF 班號及艙等',note:'法航執飛的 AF 班號按航線與訂位艙等累積澳航點數。法國境內、歐洲區間與其他國際線適用的艙等不同。',url:qantas},
  {fly:'KL',to:'QF',limit:'限指定 KL 班號及艙等',note:'荷航執飛的 KL 班號依航線及訂位艙等累積澳航點數。X、A、O 艙的 Classic Flight Rewards 酬賓票不適用。',url:qantas},
  {fly:'MU',to:'QF',limit:'限指定 MU 班號及艙等',note:'東航執飛的 MU 班號依訂位艙等累積澳航點數。中國境內與其他航線的計算級距不同，請查東航對照表。',url:qantas},
  {fly:'KE',to:'JL',limit:'限日韓共掛、KE 班號',note:'限日航與大韓共掛的日韓航線，機票須列 KE 班號。經濟艙 Y、B 累積 100%，K、L、U 為 30%。不計入 FLY ON 會籍。',url:jal+'ke/index.html'},
  {"fly":"SK","to":"SQ","limit":"GO Light 另有限制","note":"限北歐航空執飛的合格定期航班。歐洲航班的 GO Light 全部排除，其他國際線的 GO Light K/L 艙也不適用。合格艙等按飛行距離累積 100% 或 125%，不計入菁英會籍。","url":"https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/charts/KFOALLevels_Nov2026.pdf#page=3","more":"https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/plan-travel/partner-airlines/SingaporeAirlines_ScandinavianAirlines_FAQ.pdf#page=1","moreLabel":"航班與會籍限制","reviewed":"2026-12-19"},
  {fly:'VN',to:'NH',limit:'限共掛航線',note:'僅限全日空公布的共掛航線，如成田往返河內、河內往返胡志明市。依越航實際訂位艙等計算，經濟艙 L、Q 為 50%。',url:ana+'vietnam-airlines/'},
  {fly:'VS',to:'NH',limit:'不含會籍點數',note:'依維珍航空訂位艙等計算，經濟艙 Y、V 累積 100%，T 為 30%。不累積 ANA Premium Points。',url:ana+'virgin-atlantic/'},
  {fly:'AA',to:'KE',limit:'限仁川與達拉斯',note:'僅限仁川往返達拉斯的合資格美航航班。經濟艙 Y、B、H 可累積 100%，E、T、U、X、Z 不累積。',url:skypass},
  {fly:'JL',to:'KE',limit:'限日韓航線',note:'限日本與韓國之間的日航國際線。經濟艙 Y、B 累積 100%，K、M 為 50%，Q、N、U、T、Z 不累積。',url:skypass},
  {fly:'JL',to:'AF',limit:'日法線有限制',note:'日航自營的 JL 班號依國內線與長程線分表計算。日本往返法國的 H、K、M、L、V、S、O、G、Q、N、Z 艙不累積。',url:flyingBlue+'japan-airlines'},
  {fly:'QF',to:'AF',limit:'限合資格 QF 班號',note:'澳航執飛且掛 QF 班號的合資格機票可累積哩程，經濟艙 K、M 為 50%。不累積 XP 或菁英會員額外哩程。',url:flyingBlue+'qantas-airways'},
  {fly:'CX',to:'LH',limit:'限指定航段',note:'國泰執飛的香港往返奧克蘭、凱恩斯、墨爾本及雪梨航線適用。香港往返蘇黎世、法蘭克福僅限指定共掛航班。',url:'https://www.miles-and-more.com/ch/en/earn/cathay-pacific-airways/partner/airlines/cathay-pacific-airways/earn/basic-offer/cathay-pacific-airways_earn_basic_4m.html'}
 ];
})();

// Records for independent partners and shared programmes.
// The airline in "to" identifies the account, not the operating carrier.
Object.assign(creditPrograms, {
  "MH": "馬來西亞航空 Enrich",
  "GA": "印尼鷹航 GarudaMiles",
  "B6": "捷藍航空 TrueBlue",
  "FI": "冰島航空 Saga Club",
  "JX": "星宇航空 COSMILE",
  "AS": "阿拉斯加航空 Atmos Rewards",
  "EY": "阿提哈德航空 Etihad Guest",
  "EK": "阿聯酋航空 Emirates Skywards",
  "PR": "菲律賓航空 Mabuhay Miles",
  "PG": "曼谷航空 FlyerBonus",
  "CZ": "南航明珠俱樂部 Sky Pearl Club",
  "HU": "金鵬俱樂部 Fortune Wings Club",
  "BR": "長榮航空 無限萬哩遊",
  "AA": "美國航空 AAdvantage",
  "VA": "維珍澳洲航空 Velocity",
  "QR": "卡達航空 Privilege Club",
  "DL": "達美航空 SkyMiles",
  "LA": "南美航空 LATAM Pass",
  "PD": "波特航空 VIPorter",
  "CA": "鳳凰知音 PhoenixMiles",
  "MU": "東方萬里行 Eastern Miles",
  "AC": "加拿大航空 Aeroplan",
  "UA": "聯合航空 MileagePlus",
  "HO": "吉祥航空 如意俱樂部",
  "WS": "西捷航空 WestJet Rewards",
  "BT": "波羅的海航空 airBaltic Club",
  "3U": "四川航空 金熊貓俱樂部"
});
// PAL codeshare chart effective 2026-10-20. Use the PR marketing code and
// route-specific one-way mileage, never an airline-wide earning percentage.
// NH also has a separate own-code arrangement and expiry, kept below.
const palCodeshares = [
  ["BI","馬尼拉 ↔ 汶萊","限汶萊皇家航空執飛的 MNL–BWN。單程依票面艙等累積，O/U 78 哩、T/E/K 391 哩、X/B/V/Q 586 哩、H/M/L/S/Y 或 N/W 781 哩、Z/I 976 哩、D/C/J 1,172 哩。單憑 BI 班號不適用這張表。"],
  ["CI","馬尼拉、宿霧往返台灣","華航執飛。台北–馬尼拉單程依票面艙等累積，O/U 73 哩、T/E/K 366 哩、X/B/V/Q 548 哩、H/M/L/S/Y 或 N/W 731 哩、Z/I 914 哩、D/C/J 1,097 哩。高雄–馬尼拉及台北–宿霧也有列入，哩程另計。"],
  ["GF","巴林 ↔ 馬尼拉","海灣航空執飛的 BAH–MNL，O/U、T/E/K 均為 0 哩。X/B/V/Q、N/W 或 Z/I 單程 2,290 哩、H/M/L/S/Y 3,435 哩、D/C/J 4,580 哩。"],
  ["TK","伊斯坦堡 ↔ 馬尼拉","土航執飛的 IST–MNL，O/U、T/E/K 均為 0 哩。X/B/V/Q、N/W 或 Z/I 單程 2,833 哩、H/M/L/S/Y 4,250 哩、D/C/J 5,666 哩。"],
  ["PG","曼谷往返指定泰國航點","曼谷航空執飛，曼谷往返清邁、蘇美島、喀比、南邦、普吉島、素可泰及桐艾。以曼谷–清邁為例，Y 艙單程 424 哩。"],
  ["MH","吉隆坡往返指定航點","馬航執飛，含吉隆坡往返馬尼拉、檳城、古晉、亞庇等表列航點。以吉隆坡–馬尼拉為例，Y 艙單程 1,545 哩。"],
  ["CX","香港 ↔ 宿霧","國泰執飛的 HKG–CEB。單程 O/U 106 哩、T/E/K 530 哩、X/B/V/Q 795 哩、H/M/L/S/Y 或 N/W 1,060 哩、Z/I 1,325 哩、D/C/J 1,590 哩。"],
  ["WS","加拿大境內指定航段","西捷執飛，限多倫多、溫哥華往返表列航點。以溫哥華–卡加利為例，Y 艙單程 427 哩。"],
  ["HA","檀香山往返夏威夷各島","菲航列為夏威夷航空的島際航段，限檀香山往返 ITO、KOA、LIH、OGG。以檀香山–希洛為例，Y 艙單程 216 哩。請認明 PR 票面班號，勿套用於一般 AS 班號。"],
  ["MF","馬尼拉往返廈門、泉州","廈門航空執飛。Y 艙單程馬尼拉–廈門 714 哩、馬尼拉–泉州 729 哩。其他艙等依菲航聯營表。"],
  ["SQ","新加坡往返指定航點","新航執飛，限新加坡往返 MNL、CPH、FRA、MXP、CDG、FCO、ZRH。以新加坡–馬尼拉為例，Y 艙單程 1,476 哩。"],
  ["AA","美國境內指定航段","美航執飛，限洛杉磯、舊金山、西雅圖往返表列航點。以洛杉磯–亞特蘭大為例，Y 艙單程 1,943 哩。"],
  ["GA","雅加達往返指定印尼航點","印尼鷹航執飛，限雅加達往返峇里島（DPS）、班賈爾馬辛（BDJ）及泗水（SUB）。雅加達–峇里島 Y 艙單程 602 哩。"],
  ["SV","馬尼拉及沙國境內指定航段","沙烏地阿拉伯航空執飛，含馬尼拉往返吉達、利雅德及指定沙國境內航段。以馬尼拉–吉達為例，Y 艙單程 5,341 哩。"],
  ["QR","杜哈往返指定菲律賓及歐洲航點","卡達航空執飛，含杜哈往返馬尼拉、宿霧、克拉克、達沃及指定歐洲航點。以杜哈–馬尼拉為例，Y 艙單程 4,526 哩。"]
].map(([fly,route,note])=>({
  fly,to:'PR',marketing:'PR',limit:'限 PR 共掛班號 · '+route,note,
  url:'https://www.philippineairlines.com/tw/zh_tw/earn-miles/categories-partner/flight/partner-airlines/codeshare-partners-accrual.html',reviewed:'2026-12-19'
}));

// Only partner flights with an earning table. A redemption page alone
// (for example PG or DE) does not establish mileage accrual.
const etihadPartners = [
  ["NZ","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/air-new-zealand","紐西蘭國內線經濟艙 Y/B/M/H/Q/V 為 100%。跨塔斯曼海及太平洋島嶼航線，經濟艙 Y/B/M/H/Q 為 100%，商務艙 C/D/Z/J 為 150%。亞洲、北美、歐洲航線經濟艙 Y/B/M/H/Q/V/W/T 及豪經艙 U/E/O/A 為 100%，商務艙 C/D/Z/J 為 150%。"],
  ["MU","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/china-eastern-airlines","經濟艙 H 在中國境內線為 25%，國際線為 100%。Y/B/M/E 為 100%，K/L/N/R/S/V 為 50%，T/G/Z 為 25%。豪經艙 W/P 為 110%，商務艙 U 為 150%、J/C/D/Q/I 為 125%，頭等艙 F 為 150%。"],
  ["GA","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/garuda-indonesia","經濟艙 Y/B 為 100%、M/K/N 為 50%、Q/T 為 25%。豪經艙 W 為 100%，商務艙 J/C 為 125%、D/I 為 100%，頭等艙 F/A/P 分別為 200%、175%、160%。"],
  ["SN","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/brussels-airlines","商務艙 J/C/D/Z 為 150%。經濟艙 Y/B 為 100%、M/U/H/Q/V 為 50%、W/S/L/K 為 25%。T、O 另有星號註記，請先確認票種。"],
  ["SK","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/scandinavian-airlines","商務艙 C/D/Z 為 200%，J/Y/S/B/P/A 為 150%。經濟艙 E/M/H/Q/W 為 100%，U/K/L/T/O/V/G 為 50%。"],
  ["TP","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/tap-air-portugal","依票種計算。商務艙 Top Executive、Executive 為 150%，Top Prime、Prime 為 100%。經濟艙 Plus、Classic、Basic、Discount 依序為 100%、70%、30%、10%。"],
  ["UL","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/srilankan-airlines","商務艙 J/C/D/I 分別為 200%、175%、150%、125%。經濟艙 Y/B/P/H 為 125%、K/W/M/E 為 100%、L/R/V/S 為 80%、N/Q/O 為 50%。"],
  ["ET","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/ethiopian-airlines","商務艙 C/J/D 為 125%、P 為 100%。經濟艙 Y/G/S/B 為 100%、M/K/L 為 75%、V/H 為 50%、U/Q/T/E/O/W 為 25%。"],
  ["AT","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/royal-air-maroc","商務艙 J/C/D 為 150%、I 為 125%。Y 為 100%。經濟艙 Q/K/H/B/M/V/S/N/L 為 75%、O/T/R/W 為 50%。"],
  ["SV","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/saudia","頭等艙 F 為 250%、A/P 為 200%。商務艙 J 為 175%、D/C 為 150%、I 為 125%。經濟艙 Y/E/M/B 為 100%、H/K/Q/L 為 75%、V/N/T 為 50%。"],
  ["HX","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/hong-kong-airlines","商務艙 C/D 為 200%、J 為 150%、Z 為 130%、I 為 100%。經濟艙 Y 為 130%、B/H/K 為 100%、L 為 75%、M/N 為 50%、S/X 為 30%、Q/T/V/W 為 10%。"],
  ["MH","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/malaysia-airlines","商務艙 F/A 為 150%、P 為 140%、J/C/D 為 125%、Z 為 100%。經濟艙 Y/B 為 100%、H 為 75%、K/M 為 50%、L 為 25%。"],
  ["VN","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/vietnam-airlines","商務艙 Flex 為 150%、Classic 為 125%。豪經艙 Flex、Classic 為 100%。經濟艙 Flex、Classic、Lite、Super Lite 依序為 90%、55%、20%、10%。"],
  ["AC","https://www.etihad.com/en/etihadguest/our-partners/airlines/air-canada","商務艙 J/C/D/Z/P 為 125%，豪經艙 O/E/N 為 110%。經濟艙 Y/B/M/U/H/Q/V 為 100%、W/G/S/T/L/A 為 50%、K 為 25%。"],
  ["KL","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/klm-royal-dutch-airlines","商務艙 J/C 為 175%、D/I 為 150%、Z 為 125%、O 為 100%。豪經艙 W/S 為 125%、A 為 100%。經濟艙 Y 為 100%、B/M 為 75%、U/K/H/P/F/W 為 50%、L/Q/T/E/N/S/A 為 25%、R/V/G/X 為 20%。"],
  ["AD","https://www.etihad.com/en-us/etihadguest/our-partners/airlines/azul-brazilian-airlines","商務艙為 125%。經濟艙 Full Economy、Discounted、Deep Discounted 分別為 100%、50%、25%。"]
].map(([fly,url,rates])=>({
  fly,to:'EY',limit:fly+' 自營 · 不計會籍',
  note:fly+' 班號且由該航空執飛的合格定期航班，按飛行距離累積。'+rates,
  url,reviewed:'2026-12-19'
}));

// These two carriers have confirmed EY marketing. The partner's own
// flight number is outside this rule, even on the same aircraft.
const etihadCodeshares = [
  ['OD','馬來西亞巴澤航空','吉隆坡轉機時，請逐段核對班號。'],
  ['KU','科威特航空','阿布達比轉機時，請逐段核對班號。']
].map(([fly,operator,example])=>({
  fly,to:'EY',marketing:'EY',limit:'限 EY 共掛班號',
  note:operator+'執飛、阿提哈德以 EY 班號銷售的合格航段可累積獎勵哩程。'+example+'票面為 '+fly+' 班號時，本條不適用。酬賓票、包機除外。',
  url:'https://www.etihad.com/en/help/faq/etihad-guest',
  more:'https://www.etihad.com/en/fly-etihad/our-partners',moreLabel:'共掛夥伴名單',reviewed:'2026-12-19'
}));

// Eastern Miles distinguishes the marketing code on the same operator.
// A JL ticket and a China Eastern codeshare have different status credit.
const easternCodeshares = [
  {fly:'JL',marketing:'MU',limit:'JL 或 MU 班號',
   note:'日航執飛。JL 班號國際線經濟艙 Y/B 為 100%、H/K/M 為 70%、L/V/S 為 50%、O/G/Q/N/Z 為 30%，不計定級哩程與次數。MU 共掛班號另按東航表計算，例如 Y 艙基本 100% 加獎勵 25%，可計定級。FM 班號不適用。',
   more:'https://easternmiles.ceair.com/member/huiyuanshouce/app/parter-line/RBline.html',moreLabel:'日航班號累積表'},
  {fly:'QF',marketing:'MU',limit:'MU 共掛班號',
   note:'澳航執飛、東航銷售。經濟艙 Y 為基本 100% 加獎勵 25%，B/M/E 為 100%，K/L/N/R/S/V 為 50%，T/G/Z 為 30%。合格航段按標準里程 100% 定級並計 1 次。FM 班號不適用。'},
  {fly:'EY',marketing:'MU',alsoMarketing:'FM',limit:'MU 或 FM 共掛班號',
   note:'阿提哈德執飛、東航或上航銷售，適用 2025 年 6 月 1 日起的合格航段。經濟艙 Y 為基本 100% 加獎勵 25%，B/M/E 為 100%，K/L/N/R/S/V 為 50%，T/G/Z 為 30%。合格航段按標準里程 100% 定級並計 1 次。'}
].map(r=>({...r,url:'https://easternmiles.ceair.com/member/huiyuanshouce/app/US-jflj/lineJF/integralAccumula.html?20200914=',to:'MU',reviewed:'2026-12-19'}));

const partnerAccruals = [
  ...easternCodeshares,
  ...palCodeshares,
  ...etihadPartners,
  ...etihadCodeshares,
  {"fly":"TR","to":"SQ","limit":"單獨購票與聯程分開算","note":"酷航官網單獨購票，每 1 新加坡元合格票價與加購消費累積 1 哩，稅費及哩程、代金券折抵部分不計。與新航聯程時，酷航航段按飛行距離計算，C/D/I/J/U/Z 為 25%、A/F/P/R/S/Y 為 20%、B/H/M/W 為 15%、N/O/X 為 10%。","url":"https://www.flyscoot.com/zhtw/krisflyer/earn-krisflyer-miles","more":"https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/charts/KFOALLevels_Nov2026.pdf#page=1","moreLabel":"聯程艙等表","shared":true,"reviewed":"2026-12-19"},
  {"fly":"B6","to":"SQ","limit":"依捷藍實際訂位艙等","note":"捷藍執飛的合格航班按飛行距離計算。J/C/D/I 累積 125%、Y/E/K/H/Q/B/V/R/W/M/N 為 100%、Z/O/U/S/P 為 50%、L 為 25%。共掛航班請確認捷藍實際訂位艙等。","url":"https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/charts/KFOALLevels_Nov2026.pdf#page=3","reviewed":"2026-12-19"},
  {"fly":"SQ","to":"B6","limit":"限指定艙等，不計會籍","note":"新航執飛的頭等艙 F/A 及商務艙 Z/C/J/U/D 按飛行距離累積 100%。豪經艙 S/T/P 及經濟艙 Y/B/E/M/H/W 為 50%。其他艙等含 N 不累積，亦不計入 Mosaic 會籍。","url":"https://www.jetblue.com/airline-partners/singapore-airlines","reviewed":"2026-12-19"},
  {"fly":"B6","to":"EY","limit":"限定期航班，不計會籍","note":"捷藍執飛的合格航班，商務艙 J 累積 130%、I/C/D 為 125%，經濟艙 Y/E/K/H/Q/B/V/R/W/M/Z/O/U/S/P/N 為 100%、L 為 25%。包機不適用，不累積 Tier Miles。","url":"https://www.etihad.com/en/etihadguest/our-partners/airlines/jetblue","reviewed":"2026-12-19"},
  {"fly":"EY","to":"B6","limit":"依艙等及飛行距離","note":"空中官邸 P 累積 400%，頭等艙 F/A 為 275%，商務艙 J 為 200%、C/D 為 175%、W/Z 為 130%。經濟艙 R 為 110%、Y/B 為 100%、H/K/M/Q 為 75%、L/V/U/E/G 為 50%、T 為 25%。N/I/O/X/S 不累積。","url":"https://www.jetblue.com/airline-partners/etihad-airways","reviewed":"2026-12-19"},
  {"fly":"QR","to":"B6","limit":"限卡達航空執飛","note":"頭等艙 F/P/A 按飛行距離累積 150%，商務艙 J/C/D/I/R 為 125%，經濟艙 Y/B/H 為 100%、K/M/L/V 為 75%、S/N/Q 為 50%、G/T/O/W 為 25%。","url":"https://www.jetblue.com/airline-partners/qatar-airways","reviewed":"2026-12-19"},
  {"fly":"B6","to":"QR","limit":"限捷藍執飛的合格航班","note":"捷藍執飛的合格航段可累積 Avios。請在卡達航空夥伴頁選擇 JetBlue，核對票面班號、訂位艙等及適用比例。","url":"https://www.qatarairways.com/en-kh/Privilege-Club/our-partners.JETBLUE.html","more":"https://www.qatarairways.com/press-releases/en-WW/215380-qatar-airways-privilege-club-and-jetblue-trueblue-launch-loyalty-partnership/","moreLabel":"合作公告","reviewed":"2026-12-19"},
  {"fly":"UA","to":"B6","limit":"依票價與會員等級計算","note":"透過捷藍官網或 App 購買合格聯航航班，按未稅票價與航空公司附加費計算。一般會員每 1 美元累積 5 點，Mosaic 1、2 級為 8 點，3 級為 9 點，4 級為 10 點。政府稅費不計。","url":"https://www.jetblue.com/jetblue-united","more":"https://news.jetblue.com/latest-news/press-release-details/2025/Blue-Sky-Takes-Flight-JetBlue-and-United-Loyalty-Members-Can-Now-Earn-and-Redeem-Across-Both-Airlines/default.aspx","moreLabel":"合作公告","reviewed":"2026-12-19"},
  {"fly":"B6","to":"UA","limit":"Blue Sky 部分航線除外","note":"在捷藍官網預訂捷藍執飛的合格航班，可輸入 MileagePlus 會員號碼。部分航線排除，請先用聯航 Blue Sky 規則核對行程。","url":"https://news.jetblue.com/latest-news/press-release-details/2025/Blue-Sky-Takes-Flight-JetBlue-and-United-Loyalty-Members-Can-Now-Earn-and-Redeem-Across-Both-Airlines/default.aspx","more":"https://www.united.com/bluesky","moreLabel":"聯航 Blue Sky","reviewed":"2026-12-19"},
  {"fly":"FI","to":"B6","limit":"依冰島航空票種","note":"按飛行距離計算。Saga Premium Flex 累積 150%、Saga Premium 為 125%，經濟艙 Flex 為 100%、Standard 為 50%、Light 為 25%。","url":"https://www.jetblue.com/airline-partners/icelandair","reviewed":"2026-12-19"},
  {"fly":"DE","to":"B6","limit":"依 DE 班號與票種","note":"合格航班每飛行 1 哩，商務艙累積 2 點、豪經艙 1.25 點，經濟艙含 Flex 選項 1 點、Classic 0.75 點、Zero 或 Basic 0.5 點。相同艙碼可能對應不同票種，須同時核對班號及票價名稱。","url":"https://www.jetblue.com/airline-partners/condor","reviewed":"2026-12-19"},
  {"fly":"B6","to":"FI","limit":"公開票價可計會籍","note":"符合條件的定期航班可累積 Saga Points 及 Tier Credits。須實際搭乘，升艙時以原付費艙等計算，部分合約票及優惠票除外。","url":"https://www.icelandair.com/support/terms-and-conditions/conditions-of-saga-club-membership/","more":"https://www.icelandair.com/frequent-flyer/earn-points/","moreLabel":"合作航空","reviewed":"2026-12-19"},
  {"fly":"AS","to":"FI","limit":"公開票價可計會籍","note":"符合條件的定期航班可累積 Saga Points 及 Tier Credits。須實際搭乘，升艙時以原付費艙等計算，部分合約票及優惠票除外。","url":"https://www.icelandair.com/support/terms-and-conditions/conditions-of-saga-club-membership/","more":"https://www.icelandair.com/frequent-flyer/earn-points/","moreLabel":"合作航空","reviewed":"2026-12-19"},
  {"fly":"JX","to":"AS","limit":"星宇官網購票不計會籍","note":"訂星宇航班時填入 Atmos Rewards 會員號碼。透過星宇官網訂位可賺取合資格的獎勵點數，不累積會籍點數。透過阿拉斯加航空購票另依其累積表計算。","url":"https://www.alaskaair.com/atmosrewards/content/partners/airlines/starlux"},
  {"fly":"JX","to":"EY","limit":"限指定艙等，不計會籍","note":"星宇自營定期航班依訂位艙等計算。經濟艙 Y、B、H 累積 100%，K、M、L、V 為 75%，S 為 50%。包機不適用。","url":"https://www.etihad.com/en-us/etihadguest/our-partners/airlines/starlux-airlines"},
  {"fly":"AS","to":"JX","limit":"限 AS 班號及指定承運人","note":"須掛 AS 班號，由阿拉斯加航空、SkyWest 或 Horizon Air 執飛。經濟艙 Y、B 累積 100%，G、X 為 30%。AS 班號由星宇執飛不適用。","url":"https://www.starlux-airlines.com/zh-TW/cosmile/my-cosmile/airline-alliance"},
  {"fly":"EY","to":"JX","limit":"限 EY 班號","note":"限 EY 班號且由阿提哈德或星宇執飛。經濟艙 Y、B、H 獎勵哩程為 100%，K、M、Q、L 為 70%，E、T、G 為 30%。","url":"https://www.starlux-airlines.com/zh-TW/cosmile/my-cosmile/airline-alliance/airline-alliance-EY"},
  {"fly":"EK","to":"QF","marketing":"QF","limit":"EK 或 QF 班號","note":"阿聯酋執飛的合資格 EK、QF 班號都能累積澳航點數。若要累積會籍點數（Status Credits），須選合資格的 QF 班號。","url":"https://www.qantas.com/en-au/where-we-fly/partner-airlines/emirates"},
  {"fly":"EK","to":"JL","limit":"日本往返杜拜有限制","note":"阿聯酋自營 EK 班號按訂位艙等累積。日本往返杜拜的 U、B、M、K、T、L、Q、V 艙不適用。地面接駁巴士不計。","url":"https://www.jal.co.jp/jp/en/jmb/earn/travel/flight/ek/index.html"},
  {"fly":"EK","to":"PG","marketing":"PG","limit":"EK 或 PG 班號，不計會籍","note":"阿聯酋執飛的合資格 EK 或 PG 班號可累積 FlyerBonus 點數。包機及 Cash+Miles 機票不適用，經濟艙 V 不累積。","url":"https://flyerbonus.bangkokair.com/earn-points/airline/emirates-airline"},
  {"fly":"QF","to":"EK","limit":"澳洲國內線有居住地限制","note":"澳航自營 QF 班號依艙等累積。澳洲國內線須銜接阿聯酋或澳航的國際行程，居住於澳洲以外的會員也可累積單獨購買的澳洲國內線。","url":"https://www.emirates.com/english/skywards/partners/qantas/"},
  {"fly":"JL","to":"EK","limit":"日航自營，國內外分表","note":"JL 班號由日航執飛，國內線與國際線分表計算。國際線經濟艙 Y、B 累積 100%，U、T 不累積。","url":"https://www.emirates.com/english/skywards/partners/japan-airlines/"},
  {"fly":"KE","to":"EK","limit":"大韓自營，國內外分表","note":"KE 班號由大韓航空執飛，依航線及艙等計算。國際線經濟艙 Y、B、M、H、E 累積 100%，Q、T 不累積。","url":"https://www.emirates.com/english/skywards/partners/korean-air/"},
  {"fly":"UA","to":"EK","marketing":"EK","limit":"UA 或 EK 班號分表計算","note":"限聯合航空或 United Express 執飛的合資格航班。依機票上的 UA 或 EK 班號查表，其他航空公司的共掛班號不適用。","url":"https://www.emirates.com/english/skywards/partners/united/"},
  {"fly":"AC","to":"EK","marketing":"EK","limit":"限 AC 或 EK 班號","note":"加航執飛，先按票面 AC 或 EK 班號查表。AC 班號的加拿大境內線另有規定，例如經濟艙 Y、B、M、U、H 累積 70%，Q、V、W 為 50%。","url":"https://www.emirates.com/english/skywards/partners/air-canada/"},
  {"fly":"PG","to":"EK","limit":"限曼谷航空自營 PG 班號","note":"依飛行距離及艙等計算。經濟艙 Y、M、K、N、T、L、H 累積 100%，其他航空公司的共掛班號不適用。","url":"https://www.emirates.com/english/skywards/partners/bangkok-airways/"},
  {"fly":"MK","to":"EK","limit":"限 MK 自營航班","note":"模里西斯航空自營 MK 班號按訂位艙等計算。經濟艙 Y、K、H 累積 100%，N、Z 不累積。","url":"https://www.emirates.com/english/skywards/partners/air-mauritius/"},
  {"fly":"AD","to":"EK","limit":"限 AD 自營航班","note":"巴西藍色航空自營 AD 班號按艙等累積。經濟艙 F、E、B、A、Y 累積 100%，T、U、Z 為 25%。入會前航班不適用。","url":"https://www.emirates.com/us/english/skywards/partners/azul/"},
  {"fly":"EY","to":"AA","limit":"限 EY 自營及指定艙等","note":"阿提哈德執飛且掛 EY 班號的合資格公開票價，按距離與艙等累積。經濟艙 Y、B 為 100%，T 為 25%。","url":"https://www.aa.com/web/i18n/travel-info/partner-airlines/etihad-airways.html"},
  {"fly":"EY","to":"NH","limit":"依 EY 訂位艙等","note":"阿提哈德執飛的合資格付費航班，依實際訂位艙等計算。經濟艙 Y、B 累積 100%，H、K、M、Q 為 70%，L、V、U、E、G 為 50%。","url":"https://www.ana.co.jp/zh/tw/amc/partner-airlines/etihad-airways/"},
  {"fly":"EY","to":"AF","limit":"限 EY 自營及指定艙等","note":"阿提哈德執飛且掛 EY 班號，須符合 Flying Blue 公布的訂位艙等。依航段距離計算，酬賓票不適用。","url":"https://www.flyingblue.com/en/earn/partners/airline-etihad-airways?country=EC"},
  {"fly":"PR","to":"NH","limit":"最晚 2027/3/27 起飛","note":"限菲航合資格航班，經濟艙 Y、S、L、M、H、Q 累積 100%，E、T、U、O 為 50%。須於當地時間 2027 年 3 月 27 日當天或以前起飛，事後補登最晚須在日本時間 2027 年 4 月 30 日送達。","url":"https://www.ana.co.jp/ja/ph/amc/partner-airlines/philippine-airlines/","more":"https://cad.www.ana.co.jp/en/jp/notice/2026/2612-pr/","moreLabel":"合作截止公告","until":"2027-03-27"},
  {"fly":"NH","to":"PR","limit":"核對票號，合作至 2027/3/27","note":"全日空執飛。NH 班號搭配 205 開頭票號，只計可兌換哩程。符合共掛航線表的 PR 班號搭配 079 開頭票號，可另計入會籍。兩航司已公告合作將於 2027 年 3 月 27 日終止，出發前請向菲航確認。","url":"https://www.philippineairlines.com/content/palportal/us/en/home/about-us/faqs-mabuhay-miles/earning-miles.html","more":"https://cad.www.ana.co.jp/en/jp/notice/2026/2612-pr/","moreLabel":"合作截止公告","until":"2027-03-27"},
  {"fly":"CZ","to":"AA","limit":"CZ 班號不計會籍點數","note":"南航自營 CZ 班號須符合指定航線、公開票價及訂位艙等。經濟艙 Y 累積 100%，P、B、M、H、K 為 50%。CZ 班號不計 Loyalty Points。","url":"https://www.aa.com/web/i18n/travel-info/partner-airlines/china-southern-airlines.html"},
  {"fly":"AA","to":"CZ","limit":"限美航指定訂位艙等","note":"美航合資格航班依艙等累積南航明珠哩程。經濟艙 Y、H、K、L、M 累積 100%，V、G 為 50%，N、S、Q、O 為 25%。","url":"https://skypearl.csair.com/cn/newsletter/2019/0314_1.html"},
  {"fly":"CZ","to":"QF","marketing":"QF","limit":"限 QF 共掛班號","note":"南航執飛且掛 QF 班號的合資格航班可累積澳航點數與會籍點數。購票時先確認票面班號。","url":"https://www.qantas.com/en-de/where-we-fly/partner-airlines/china-southern-airlines"},
  {"fly":"CZ","to":"3U","limit":"僅限中國大陸境內線","note":"限南航執飛的中國大陸境內航班，不含港澳台。南航自營航班僅累積非定級哩程，川航共掛票須使用 876 開頭票號，另依川航境內線規則計算。","url":"https://serviceapp.sichuanair.com/views/staticinfo/staticc6149353a80344cba4acd93ab59d56fe.html"},
  {"fly":"3U","to":"CZ","limit":"僅限中國大陸境內線","note":"限川航在中國大陸境內的自營航班及與南航共掛的合資格航班。依艙等計算，不含包機，不計升等航段。","url":"https://skypearl.csair.com/cn/earning/fly_other.html?jCountry=us"},
  {"fly":"PG","to":"JL","limit":"限 PG 自營及指定艙等","note":"曼谷航空執飛的 PG 班號依訂位艙等累積。經濟艙 Y、M、K、N、T、L、H 為 100%，V、Q、G、B 為 50%。","url":"https://www.jal.co.jp/jp/en/jmb/earn/travel/flight/pg/"},
  {"fly":"PG","to":"QF","marketing":"QF","limit":"限 QF 共掛班號","note":"曼谷航空執飛、機票列 QF 班號的合資格航班可累積澳航點數與會籍點數。請先確認班號和訂位艙等。","url":"https://www.qantas.com/en-kr/where-we-fly/partner-airlines/bangkok-airways"},
  {"fly":"JL","to":"PG","marketing":"PG","limit":"JL 或 PG 班號，不計會籍","note":"日航執飛的合資格 JL 或 PG 班號可累積 FlyerBonus 點數，排除包機。國內線和國際線的艙等表不同。","url":"https://flyerbonus.bangkokair.com/earn-points/airline/japan-airlines"},
  {"fly":"HU","to":"VA","limit":"限澳紐與大中華地區航線","note":"限海南航空執飛的合資格 HU 班號，航段須在澳洲、紐西蘭、中國大陸、香港、澳門及台灣範圍內，依訂位艙等計算。","url":"https://www.velocityfrequentflyer.com/partners-offers/airlines/hainan-airlines"},
  {"fly":"HO","to":"BR","limit":"優連夥伴，限指定艙等","note":"吉祥航空為星空聯盟優連夥伴。經濟艙 Y、B、M、U 累積 100%，H、Q 為 75%，V、W 為 50%。S、T、K、L 等艙不累積。","url":"https://www.evaair.com/zh-tw/infinity-mileagelands/mileage-award-program/earning-mileage/star-alliance-airline-partners/mileage-table/juneyao.html"},
  {"fly":"HO","to":"SQ","limit":"限指定艙等","note":"吉祥航空執飛的合格航班，商務艙 J/C/D/A/R 累積 125%，經濟艙 B/M/U/Y 為 100%、H/Q/V 為 75%、W 為 50%。","url":"https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/charts/KFOALLevels_Nov2026.pdf#page=2","reviewed":"2026-12-19"},
  {"fly":"HO","to":"NH","limit":"限指定艙等","note":"吉祥航空執飛的 HO 班號按訂位艙等計算。經濟艙 Y、B、M 累積 100%，U、H、Q 為 70%，V、W 為 50%。","url":"https://www.ana.co.jp/en/ph/amc/partner-airlines/juneyao-airlines/"},
  {"fly":"KC","to":"LH","limit":"限指定定期航班","note":"限 Miles & More 列出的定期航班，例如法蘭克福往返阿斯塔納。請核對旅行日期、航段及訂位艙等。","url":"https://www.miles-and-more.com/ch/en/program/partners/air-astana.html"},
  {"fly":"BT","to":"AF","marketing":"AF","alsoMarketing":"KL","limit":"須掛 AF 或 KL 班號","note":"波羅的海航空執飛時，機票須列法航 AF 或荷航 KL 班號。BT 自營且掛 BT 班號及酬賓票不累積。","url":"https://www.flyingblue.com/zh-hk/earn/partners/airline-airbaltic?country=HK"},
  {"fly":"WB","to":"QR","limit":"限合資格 WB 航班","note":"卡達航空會員可在符合資格的盧安達航空航班累積 Avios。請於購票前向 Privilege Club 核對班號及訂位艙等，官網合作頁未列個別比例。","url":"https://www.qatarairways.com/en-us/partners-codeshare/rwandair.html"},
  {"fly":"MK","to":"AF","limit":"限 MK 自營，不計 XP","note":"限模里西斯航空執飛、掛 MK 班號且列於累積表的艙等。不累積 XP 或菁英會員額外哩程。","url":"https://www.flyingblue.com/en/earn/partners/airline-air-mauritius?country=UK"},
  {"fly":"WS","to":"DL","limit":"限 WS 班號及指定艙等","note":"西捷自營 WS 班號按飛行距離及艙等累積。經濟艙 Y、B 為 100%，M 為 50%，T、K、L 為 25%。酬賓票不適用。","url":"https://www.delta.com/us/en/skymiles/how-to-earn-miles/airline-partners"},
  {"fly":"LA","to":"DL","limit":"限指定 LA 航班及艙等","note":"南美航空自營 LA 班號按距離與艙等計算。經濟艙 K、M 為 100%，L、V 為 75%，N、Q 為 50%。酬賓票不適用。","url":"https://www.delta.com/ca/en/skymiles/how-to-earn-miles/airline-partners"},
  {"fly":"LA","to":"QF","marketing":"QF","limit":"LA 或 QF 班號","note":"南美航空執飛的合資格 LA 或 QF 班號可累積澳航點數。若要同時計入會籍，須選合資格的 QF 班號。","url":"https://www.qantas.com/en-us/where-we-fly/partner-airlines/latam-airlines"},
  {"fly":"VA","to":"SQ","limit":"澳洲往返杜哈除外","note":"維珍澳洲航空執飛的合格航班，商務艙 A/C/D/J 累積 200%，經濟艙 B/H/K/L/W/Y 為 100%、E/F/G/I/N/O/P/R/Q/S/T/U/V 為 50%、M 為 25%。澳洲往返杜哈不適用。","url":"https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/charts/KFOALLevels_Nov2026.pdf#page=3","more":"https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/charts/KFOALLevels_Nov2026.pdf#page=4","moreLabel":"航線及限制","reviewed":"2026-12-19"},
  {"fly":"TN","to":"AA","marketing":"AA","limit":"限 AA 共掛班號","note":"大溪地航空執飛的航班必須掛美航 AA 班號，才能累積 AAdvantage 哩程與 Loyalty Points。TN 班號不適用。","url":"https://www.aa.com/pubcontent/en_US/travel-info/partner-airlines/air-tahiti-nui.html"},
  {"fly":"SQ","to":"VA","marketing":"VA","limit":"SQ 或 VA 班號","note":"新航執飛的指定 SQ、VA 班號分表計算。以 KrisFlyer 哩程支付全部或部分票款的訂位不累積。","url":"https://www.velocityfrequentflyer.com/partners-offers/airlines/singapore-airlines"},
  {"fly":"NH","to":"VA","marketing":"VA","limit":"NH 或 VA 班號","note":"須由全日空執飛，依機票上的 NH 或 VA 班號及訂位艙等查表，合資格票價按距離計算。","url":"https://www.velocityfrequentflyer.com/partners-offers/airlines/all-nippon-airways"},
  {"fly":"QR","to":"VA","marketing":"VA","limit":"限指定通路及 QR、VA 班號","note":"依 Velocity 公告，須向維珍澳洲航空直接購買合資格票價並由卡達航空執飛。QR 與 VA 班號分表計算。","url":"https://www.velocityfrequentflyer.com/partners-offers/airlines/qatar-airways"},
  {"fly":"UA","to":"VA","marketing":"VA","limit":"UA 或 VA 班號","note":"聯合航空執飛且掛 UA 或 VA 班號，依票面班號及合資格訂位艙等計算 Velocity 點數。","url":"https://www.velocityfrequentflyer.com/partners-offers/airlines/united-airlines"},
  {"fly":"DL","to":"LA","limit":"依售票航空與艙等","note":"達美執飛的合資格航班，依售票航空、票價和艙等選擇累積表。例如由南美航空售出的 LA 共掛班號適用 LA／DL 表。","url":"https://latampass.latam.com/us/en/associated-airlines/delta"},
  {"fly":"QF","to":"LA","marketing":"LA","limit":"依 LA 或 QF 班號分表","note":"澳航執飛時，掛 LA 班號請查 LA／QF 表，掛 QF 班號請查 QF／QF 表。須同時符合票價與艙等規定。","url":"https://latampass.latam.com/us/en/associated-airlines/qantas"},
  {"fly":"AS","to":"PD","limit":"依購票通路計算","note":"加入 VIPorter 會員號碼。從波特航空購票按合資格消費金額計點，從阿拉斯加航空或旅行社購票則依距離、艙等及適用加成計算。","url":"https://www.flyporter.com/en-us/about-porter/our-airline-partners"},
  {"fly":"FZ","to":"EK","limit":"依航線、票價與卡級","note":"杜拜航空與阿聯酋航空共用 Skywards 帳戶。合資格 FZ 航班可累積獎勵哩程及會籍哩程。","url":"https://www.flydubai.com/en/skywards/earning/","shared":true},
  {"fly":"HX","to":"HU","limit":"依港航累積表","note":"香港航空與海南航空共用金鵬俱樂部帳戶。依港航實際航程、票種與訂位艙等查表，訂位時請使用登記在帳戶內的證件資料。","url":"https://content.hongkongairlines.com/zh_TW/FFP/earn/earn_hx","shared":true},
  {"fly":"NX","to":"CA","limit":"核對班號與訂位艙等","note":"澳門航空使用鳳凰知音帳戶。請核對實際承運人、班號及付費艙等，共掛航班須另查累積比例。","url":"https://static.airchina.com.cn/cms/1516733086690181120.pdf#page=7","shared":true},
  {"fly":"SC","to":"CA","limit":"核對班號與訂位艙等","note":"山東航空使用鳳凰知音帳戶。以實際執飛的航班、票面班號和合資格艙等判斷哩程及定級資格。","url":"https://static.airchina.com.cn/cms/1516733086690181120.pdf#page=7","shared":true},
  {"fly":"FM","to":"MU","marketing":"MU","limit":"核對班號及票號開頭","note":"上海航空與中國東方航空共用東方萬里行帳戶。上航執飛、掛 FM 或 MU 班號的合資格航班，請按 781 或 822 開頭的票號查表。","url":"https://www.ceair.com/global/easternmiles/zh/aboutus/dataDownLoad/memberManual/202406/W020241204488742515864.pdf#page=4","shared":true},
  {"fly":"SB","to":"AF","marketing":"AF","alsoMarketing":"KL","limit":"SB 100–899 或 AF、KL 班號","note":"喀里多尼亞航空執飛的合資格 SB 100–899、AF 或 KL 班號可累積哩程及 XP。酬賓票與瓦利斯往返富圖納的航班不適用。","url":"https://www.flyingblue.com/en/earn/partners/airline-aircalin","shared":true},
  {"fly":"EK","to":"AC","limit":"依出票航空及艙等","note":"阿聯酋執飛的合資格航班可累積 Aeroplan 點數。加航開立的機票（票號以 014 開頭）按合資格金額計算，其他航空公司開票依距離計算。","url":"https://www.aircanada.com/us/en/ado/home/aeroplan/news/emirates.html","more":"https://www.aircanada.com/ca/en/aco/home/aeroplan/partners.html","moreLabel":"出票規則"},
  {"fly":"HO","to":"AC","limit":"限加航認列的航班","note":"吉祥航空列出 Aeroplan 合作。搭乘前請向加航確認實際承運人、班號及訂位艙等，並非所有票價都能累積。","url":"https://www.juneyaoair.com/about/star-alliance"},
  {"fly":"HO","to":"CA","limit":"限鳳凰知音認列的航班","note":"吉祥航空與中國國際航空合作。請按鳳凰知音公布的可累積航段和艙等核對，不適用其他星空聯盟成員的累積表。","url":"https://www.juneyaoair.com/about/star-alliance"},
  {"fly":"HO","to":"UA","limit":"限聯航認列的航班","note":"吉祥航空列出聯合航空為累積夥伴。請按 MileagePlus 當期規則確認航段、票面班號及訂位艙等。","url":"https://www.juneyaoair.com/about/star-alliance"},
  {"fly":"HU","to":"AS","limit":"依購票通路及票價","note":"透過該航空公司或旅行社訂票時，可在合資格訂位中加入 Atmos Rewards 會員號碼。透過阿拉斯加航空購票的累積比例另依其官網規則。","url":"https://www.alaskaair.com/atmosrewards/content/partners/airlines/hainan-airlines"},
  {"fly":"PD","to":"AS","limit":"依購票通路及票價","note":"透過該航空公司或旅行社訂票時，可在合資格訂位中加入 Atmos Rewards 會員號碼。透過阿拉斯加航空購票的累積比例另依其官網規則。","url":"https://www.alaskaair.com/atmosrewards/content/partners/airlines/porter"},
  {"fly":"EI","to":"AS","limit":"依購票通路及票價","note":"透過愛爾蘭航空訂票時，可在合資格訂位中加入 Atmos Rewards 會員號碼。透過阿拉斯加航空購票的累積比例另依其官網規則。","url":"https://www.alaskaair.com/atmosrewards/content/partners/airlines/aer-lingus"},
  {"fly":"TN","to":"AS","limit":"依購票通路及票價","note":"透過該航空公司或旅行社訂票時，可在合資格訂位中加入 Atmos Rewards 會員號碼。透過阿拉斯加航空購票的累積比例另依其官網規則。","url":"https://www.alaskaair.com/atmosrewards/content/partners/airlines/air-tahiti-nui"},
  {"fly":"FI","to":"AS","limit":"依購票通路及票價","note":"透過該航空公司或旅行社訂票時，可在合資格訂位中加入 Atmos Rewards 會員號碼。透過阿拉斯加航空購票的累積比例另依其官網規則。","url":"https://www.alaskaair.com/atmosrewards/content/partners/airlines/icelandair"},
  {"fly":"DE","to":"AS","limit":"依購票通路及票價","note":"透過該航空公司或旅行社訂票時，可在合資格訂位中加入 Atmos Rewards 會員號碼。透過阿拉斯加航空購票的累積比例另依其官網規則。","url":"https://www.alaskaair.com/atmosrewards/content/partners/airlines/condor"},
  {"fly":"HU","to":"EY","limit":"指定艙等，不計會籍","note":"HU 自營定期航班依票面訂位艙等累積，例如經濟艙 Y 為飛行距離的 100%。包機不適用，搭乘這些航班不累積 Tier Miles。","url":"https://www.etihad.com/en-us/etihadguest/our-partners/airlines/hainan-airlines"},
  {"fly":"GF","to":"EY","limit":"指定艙等，不計會籍","note":"GF 自營定期航班依票面訂位艙等累積，例如經濟艙 Y 為飛行距離的 100%。包機不適用，搭乘這些航班不累積 Tier Miles。","url":"https://www.etihad.com/en-us/etihadguest/our-partners/airlines/gulf-air"},
  {"fly":"NH","to":"EY","limit":"指定艙等，不計會籍","note":"NH 自營定期航班依票面訂位艙等累積，例如經濟艙 Y、E 為飛行距離的 100%。包機不適用，搭乘這些航班不累積 Tier Miles。","url":"https://www.etihad.com/en-us/etihadguest/our-partners/airlines/all-nippon-airways"},
  {"fly":"AA","to":"EY","limit":"指定艙等，不計會籍","note":"AA 自營定期航班依票面訂位艙等累積，例如經濟艙 Y、M、H、K、L 為飛行距離的 100%。包機不適用，搭乘這些航班不累積 Tier Miles。","url":"https://www.etihad.com/en-us/etihadguest/our-partners/airlines/american-airlines"},
  {"fly":"AF","to":"EY","limit":"指定艙等，不計會籍","note":"AF 自營定期航班依票面訂位艙等累積，例如經濟艙 Y 為飛行距離的 100%。包機不適用，搭乘這些航班不累積 Tier Miles。","url":"https://www.etihad.com/en-us/etihadguest/our-partners/airlines/air-france"},
  {"fly":"WY","to":"EY","limit":"指定艙等，不計會籍","note":"WY 自營定期航班依票面訂位艙等累積，例如經濟艙 Y、H、M、B 為飛行距離的 100%。包機不適用，搭乘這些航班不累積 Tier Miles。","url":"https://www.etihad.com/en-us/etihadguest/our-partners/airlines/oman-air"},
  {"fly":"UX","to":"EY","limit":"指定艙等，不計會籍","note":"UX 自營定期航班依票面訂位艙等累積，例如經濟艙 Y、B、M、L、E 為飛行距離的 100%。包機不適用，搭乘這些航班不累積 Tier Miles。","url":"https://www.etihad.com/en-us/etihadguest/our-partners/airlines/air-europa"},
  {"fly":"BR","to":"HO","limit":"僅計消費積分","note":"符合資格的長榮航班可累積艙等為 C、J、D、K、L、T、P、Y、B、M、H、S、Q。積分依航程與艙等計算，不計入會籍升等。","url":"https://www.juneyaoair.com/membersArea/clubPartnerFlightIndex"},
  {"fly":"SQ","to":"HO","limit":"僅計消費積分","note":"適用艙等包括 Y、B、E、M。積分依航程與艙等計算，不計入會籍升等。","url":"https://www.juneyaoair.com/membersArea/clubPartnerFlightIndex"},
  {"fly":"NH","to":"HO","limit":"僅計消費積分","note":"適用艙等包括 Y、B、M、U。積分依航程與艙等計算，不計入會籍升等。","url":"https://www.juneyaoair.com/membersArea/clubPartnerFlightIndex"},
  {"fly":"UA","to":"HO","limit":"僅計消費積分","note":"適用艙等包括 Y、B、M、E。積分依航程與艙等計算，不計入會籍升等。","url":"https://www.juneyaoair.com/membersArea/clubPartnerFlightIndex"},
  {"fly":"ZH","to":"HO","limit":"僅計消費積分","note":"適用艙等包括 Y、B、M、U。積分依航程與艙等計算，不計入會籍升等。","url":"https://www.juneyaoair.com/membersArea/clubPartnerFlightIndex"},
  {"fly":"AC","to":"HO","limit":"僅計消費積分","note":"適用艙等包括 Y、B、M、U。積分依航程與艙等計算，不計入會籍升等。加拿大國內線另有艙等限制。","url":"https://www.juneyaoair.com/membersArea/clubPartnerFlightIndex"},
  {"fly":"CA","to":"HO","limit":"僅計消費積分","note":"適用艙等包括 Y、B、M、U。積分依航程與艙等計算，不計入會籍升等。","url":"https://www.juneyaoair.com/membersArea/clubPartnerFlightIndex"},
  {"fly":"AF","to":"WS","limit":"限直接購買的合資格航班","note":"直接向該航空公司訂購並搭乘其執飛的合資格航班，訂位時填入 WestJet Rewards 會員號碼。點數依艙等、距離及會員卡級計算。","url":"https://www.westjet.com/en-ca/rewards/partner-airlines"},
  {"fly":"KL","to":"WS","limit":"限直接購買的合資格航班","note":"直接向該航空公司訂購並搭乘其執飛的合資格航班，訂位時填入 WestJet Rewards 會員號碼。點數依艙等、距離及會員卡級計算。","url":"https://www.westjet.com/en-ca/rewards/partner-airlines"},
  {"fly":"QF","to":"WS","limit":"限直接購買的合資格航班","note":"直接向該航空公司訂購並搭乘其執飛的合資格航班，訂位時填入 WestJet Rewards 會員號碼。點數依艙等、距離及會員卡級計算。","url":"https://www.westjet.com/en-ca/rewards/partner-airlines"},
  {"fly":"DL","to":"WS","limit":"限直接購買的合資格航班","note":"直接向該航空公司訂購並搭乘其執飛的合資格航班，訂位時填入 WestJet Rewards 會員號碼。點數依艙等、距離及會員卡級計算。","url":"https://www.westjet.com/en-ca/rewards/partner-airlines"},
  {"fly":"AF","to":"BT","limit":"限 airBaltic 官網或 App 共掛票","note":"透過 airBaltic 官網或 App 購買由法航執飛的指定共掛航班，訂位時填入會員號碼，每消費 1 歐元可累積 1 點。","url":"https://www.airbaltic.com/en/airbaltic-club/partnership-with-klm-air-france"},
  {"fly":"KL","to":"BT","limit":"限 airBaltic 官網或 App 共掛票","note":"透過 airBaltic 官網或 App 購買由荷航執飛的指定共掛航班，訂位時填入會員號碼，每消費 1 歐元可累積 1 點。","url":"https://www.airbaltic.com/en/airbaltic-club/partnership-with-klm-air-france"},
  {"fly":"AS","to":"HU","limit":"限合資格付費艙等","note":"請確認 AS 自營航班的訂位艙等符合金鵬俱樂部規則，訂位或報到時提供會員號碼。若未入帳，請在搭機次日起 180 天內申請補登。","url":"https://ffp.hnair.com/FFPClub/cn/jpjh/hysc/201809/P020260407633817495169.pdf#page=11","more":"https://ffp.hnair.com/FFPClub/big5/jpjh/cjwt/index.html","moreLabel":"補登方式"},
  {"fly":"VA","to":"HU","limit":"限合資格付費艙等","note":"請確認 VA 自營航班的訂位艙等符合金鵬俱樂部規則，訂位或報到時提供會員號碼。若未入帳，請在搭機次日起 180 天內申請補登。","url":"https://ffp.hnair.com/FFPClub/cn/jpjh/hysc/201809/P020260407633817495169.pdf#page=11","more":"https://ffp.hnair.com/FFPClub/big5/jpjh/cjwt/index.html","moreLabel":"補登方式"},
  {"fly":"EY","to":"HU","limit":"限合資格付費艙等","note":"請確認 EY 自營航班的訂位艙等符合金鵬俱樂部規則，訂位或報到時提供會員號碼。若未入帳，請在搭機次日起 180 天內申請補登。","url":"https://ffp.hnair.com/FFPClub/cn/jpjh/hysc/201809/P020260407633817495169.pdf#page=11","more":"https://ffp.hnair.com/FFPClub/big5/jpjh/cjwt/index.html","moreLabel":"補登方式"}
];

// Confirmed exceptions used only for an exact lookup. Never count as earning partners.
const creditExceptions = [
 {fly:'CI',to:'B6',note:'目前可用 TrueBlue 點數兌換華航機票，搭乘華航執飛的航班無法累積 TrueBlue 點數。',url:'https://www.jetblue.com/airline-partners/china-airlines'},
 {fly:'AS',to:'SQ',note:'自 2025 年 10 月 1 日起，搭乘阿拉斯加航空執飛的航班無法累積 KrisFlyer 哩程。',url:'https://www.singaporeair.com/en_UK/gb/ppsclub-krisflyer/earn-miles/earn-when-you-fly/other-airlines-partners/'}
];
