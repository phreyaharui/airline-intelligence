// Birthday perks: only source-backed offers, not a claim about programmes absent from this list.
// Booking channel is distinct from the carrier/fare, registration or redemption channel.
const birthdayBenefitsData = {
 BR:{
  label:"生日贈哩",date:"2026-12-24",
  rows:[["綠卡","無"],["銀卡","加贈 25%"],["金卡","加贈 50%"],["鑽石卡","加贈 100%"]],
  conditions:[
   ["搭乘期間與次數","生日當月；僅取當月符合規定且卡籍哩程最高的一個 BR 航段，不是每航段加贈。"],
   ["訂票通路","會員公開條款未明文限定直接訂票；旅行社／第三方票須符合原本累哩與班號條件，不保證所有票種。"],
   ["航班及票種","搭乘長榮班機且合格累積卡籍哩程；贈哩按購票艙等卡籍哩程計算，非共用班號或伙伴飛行的普遍權益。"],
   ["入帳及限制","次月 10 日自動入帳。僅獎勵哩程，不計升卡／續卡；與聯名信用卡生日搭機贈哩擇一。鑽石卡另有生日月 US$100 免稅品預購電子抵用券（效期一年、本人使用；非贈哩）。"]
  ],
  sources:[["銀卡官方生日贈哩","https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/silver-card/"],["金卡官方生日贈哩","https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/gold-card/"],["鑽石卡官方生日贈哩","https://www.evaair.com/zh-tw/infinity-mileagelands/about-infinity-mileagelands/tiers-and-privileges/membership-benefit/diamond-card/"],["官方會員常見問答","https://www.evaair.com/zh-tw/customer-services/faq/detail.html?FaqCategories=member-new-benefits-faq"]]
 },
 CI:{
  label:"生日贈哩",date:"2026-12-24",
  rows:[["華夏卡","未列生日哩程禮遇"],["金卡","2,000 哩"],["翡翠卡","5,000 哩"],["晶鑽卡","10,000 哩"]],
  conditions:[
   ["搭乘期間與次數","生日當月搭乘；官網列固定額度，未明文說明同月多次搭機是否重複加贈，不假設逐段贈送。"],
   ["訂票通路","公開卡級條款未明文限定官網或 App；旅行社開票仍須符合下列付費航班條件。"],
   ["航班及票種","華航／華信自營國際線付費機票；其他航空實際承運的聯營班號不適用。訂位購票時主動提供會員號碼。"],
   ["入帳及限制","公開卡級總覽未明示特定入帳日及每一訂位艙等例外；購票前核對適用票種。生日贈哩與會籍積分分開。"]
  ],
  sources:[["華夏會員禮遇總覽","https://www.china-airlines.com/tw/zh/member/planning/introduction/membership-benefits"],["金卡付費票規則","https://www.china-airlines.com/cn/en/member/planning/introduction/membership-benefits/gold.html"],["翡翠卡規則","https://www.china-airlines.com/sea/zh/member/planning/introduction/membership-benefits/emerald"],["晶鑽卡規則","https://www.china-airlines.com/tw/zh/member/planning/introduction/membership-benefits/paragon.html"]]
 },
 SQ:{
  label:"生日贈哩",date:"2026-12-24",
  rows:[["KrisFlyer","1,000 哩"],["Elite Silver／Elite Gold","1,500 哩"],["PPS Club","2,000 哩"]],
  conditions:[
   ["搭乘期間與次數","生日當月起算三個曆月內，首次合格新航或酷航實際承運航段，只贈一次，不可自行選擇航段。"],
   ["訂票通路","官方生日優惠條款未明文限官網或 App；重點是符合全額付費及 KrisFlyer 累哩條件。"],
   ["航班及票種","新航／酷航實際承運；須全額付費，不適用全額或部分哩程付款或使用抵用券的航班。"],
   ["入帳及限制","該航段哩程入帳後發放，條款列航段哩程於搭乘後四週內反映；生日獎勵補登需於搭乘後一個月內提出。生日獎勵哩程有效期三年。"]
  ],
  sources:[["KrisFlyer 生日獎勵條款","https://www.singaporeair.com/en_UK/bd/plan-travel/promotions/global/kf/tnc-promo/kfbirthday-tnc-jan23/"]]
 },
 EK:{
  label:"個別生日優惠",date:"2026-12-24",
  rows:[["活躍 Skywards 會員","依個人生日優惠，非統一固定贈哩"]],
  conditions:[
   ["適用期間","會員生日月份；可能提供航班加贈哩程或指定購物／活動優惠。"],
   ["訂票通路","官方公告未公布所有航班生日優惠的統一通路及票價規定，以個人收到的 Skywards 優惠及其條款為準。"],
   ["申請及限制","Skywards Exclusives 活動折抵為獨立優惠，須直接收到相應電郵，限指定活動及有效期；不是航班贈哩。"]
  ],
  sources:[["Skywards 官方生日禮遇公告","https://www.emirates.com/media-centre/emirates-skywards-launches-miles-more-rewarding-with-rewards-for-every-family-member/"],["指定活動生日優惠條款","https://www.emirates.com/au/english/special-offers/skywards-birthday-offer-skywards-exclusives"]]
 },
 PG:{
  label:"2026 限時生日積分",date:"2026-12-24",until:"2026-12-31",
  rows:[["合格 FlyerBonus 會員","生日月合格航班總積分為基礎積分 × 2"]],
  conditions:[
   ["期間與登錄","2026/1/1–12/31 搭乘生日月航班；須在搭乘前透過指定活動連結登錄，會員資格亦須已確認。2027 不自動延續。"],
   ["訂票通路","活動條款未限制只可官網開票；一般累積條款接受訂位中心、官網及旅行社，訂位或報到時需提供會員號碼。"],
   ["航班及票種","限曼谷航空班號與實際執飛，能累積基礎積分的票；酬賓票及 X、Z、S 艙除外。"],
   ["入帳及限制","次月底入帳；不可補登本活動贈點，不計會籍升保級。"]
  ],
  sources:[["FlyerBonus 2026 生日月活動","https://flyerbonus.bangkokair.com/promotions/hbd26x2"],["FlyerBonus 一般累積條款","https://flyerbonus.bangkokair.com/flyerbonus/terms-and-conditions/general-conditions"]]
 },
 TP:{
  label:"生日哩程／抵用券",date:"2026-12-24",
  rows:[["一般會員","500 獎勵哩程"],["Silver","€35 抵用券"],["Gold","€50 抵用券"],["Navigator","€60 抵用券"]],
  conditions:[
   ["搭乘及使用期間","一般會員須生日當月及後兩月內完成 TAP 來回付費旅程，不適用酬賓票；贈哩在優惠發放三個月後入帳。高階會員生日券自生日起三個月內完成開票／購買服務，旅行日期不限。"],
   ["訂票通路","一般會員獎勵條款未明文限直接訂票。Silver／Gold／Navigator 抵用券明定 TAP 官網（輸入代碼）或訂位中心付款前告知；不可當成旅行社可用折扣。"],
   ["航班及票種","高階抵用券限 TAP／TAP Express 執飛，非其他航司共掛；經濟及商務艙、指定幣別，不能用於酬賓票或與 Cash&Miles、優惠碼及其他 TAP 抵用券疊加。"],
   ["領取及限制","同意接收會員電郵並確認電郵資料；高階抵用券生日寄發，限一次使用，不找零，改退票不退券。"]
  ],
  sources:[["TAP Miles&Go 生日優惠及通路條款","https://www.flytap.com/en-mx/miles-and-go/happy-miles"]]
 },
 BT:{
  label:"生日酬賓票點數折扣",date:"2026-12-24",
  rows:[["Club／Executive／VIP","酬賓機票所需點數減半（非贈點）"]],
  conditions:[
   ["期間與次數","生日當天及接下來兩天可申請；旅行須在收到電郵後一年內，最多同一訂位兩張票且會員本人必須同行。"],
   ["訂票通路","透過 airBaltic Club 指定生日優惠／Rewards Shop 申請酬賓票，依會員電郵指示；並非旅行社一般付費機票折扣。"],
   ["航班及票種","合格 airBaltic 酬賓航班、視獎勵機位而定；KLM／法航執飛共掛班不適用。每張最多一次來回（合格轉機另依規則）。"],
   ["其他限制","只減所需點數；另付稅金、服務費等，不能與其他 Club 折扣合併。"]
  ],
  sources:[["airBaltic Club 生日優惠與條款","https://www.airbaltic.com/en/airbaltic-club/airbaltic-club-offers"],["會員等級禮遇","https://www.airbaltic.com/en/airbaltic-club/airbaltic-club-levels-benefits"],["夥伴航班例外","https://www.airbaltic.com/en/airbaltic-club/partnership-with-klm-air-france"]]
 },
 VN:{
  label:"生日贈哩",date:"2026-12-24",
  rows:[["Silver","無"],["Titanium","1,000 哩"],["Gold","1,500 哩"],["Platinum","2,000 哩"],["Million Miler","2,000 哩"]],
  conditions:[
   ["生日禮遇","官方卡級總覽將生日贈哩獨立於搭機後額外贈哩；一般級別未列此項。"],
   ["訂票通路與票種","該表未列直接訂票、特定票種或生日當月搭乘要求，不宜套用搭機加碼規則；領取細節以會員中心為準。"],
   ["入帳及限制","官方表採獎勵哩程而非卡籍哩程，未載統一入帳日期或申請方式。"]
  ],
  sources:[["Lotusmiles 等級官方禮遇表","https://www.vietnamairlines.com/my/en/lotusmiles/member-benefits/tier-benefits-eligibility"]]
 },
 MF:{
  label:"生日獎勵哩程／定級點數",date:"2026-12-24",
  rows:[["白鷺會員","符合條件的生日搭乘額外 2 定級點數（每年一次）"],["銀／金／白金／黑鑽","生日當天合格航班獎勵哩程雙倍；另有符合條件的 2 定級點數，每年一次"]],
  conditions:[
   ["搭乘期間與次數","生日當天而非生日整月。貴賓會員雙倍獎勵哩程依購票艙等計算；2 定級點數另計，每年一次。"],
   ["訂票通路","2026/11/27 會員手冊的生日條款未明文限定官網；須符合相應班號、實際執飛及合格累積條件。"],
   ["航班及票種","MF／NS／RY 班號且由廈門航空、河北航空或江西航空實際執飛；按合格訂位艙等及點數規則。"],
   ["入帳及限制","雙倍額外獎勵哩程不計升保級；另外 2 定級點數為手冊獨立列出的生日禮遇。"]
  ],
  sources:[["2026/11/27 官方會員手冊：雙倍生日贈哩（PDF 第30頁）","https://rescms.xiamenair.cn/cmsresource/upload/files/2026/11/Egret_Miles_Membership_Guide_-November_27%2C_2026.pdf#page=30"],["官方會員手冊：生日額外定級點數（PDF 第33頁）","https://rescms.xiamenair.cn/cmsresource/upload/files/2026/11/Egret_Miles_Membership_Guide_-November_27%2C_2026.pdf#page=33"]]
 },
 JL:{
  label:"日本地區限時生日贈哩",date:"2026-12-24",until:"2027-08-31",
  rows:[["JMB 日本地區會員（各級）","300 哩（期間首次合格搭乘）"]],
  conditions:[
   ["搭乘期間與次數","生日當月及次月首次合格國內線搭乘。官網目前明列至 2027 年 7 月生日會員（可搭乘至 8 月 31 日）；並非全年永久權益。"],
   ["訂票通路","活動條款未明文限定官網購票；需符合 JAL 集團日本國內線可累積飛行哩程的運價。"],
   ["登錄及會員地區","僅日本地區 JMB 帳戶；需在適用搭乘期間結束前登入登錄活動，登錄可先於或晚於搭乘。"],
   ["入帳及限制","完成登錄與合格搭乘後，翌月上旬入帳；不適用非日本地區帳戶或國際線。"]
  ],
  sources:[["JAL 日本地區生日哩程活動","https://www.jal.co.jp/jp/ja/121campaign/2025/birthday-mile/"]]
 },
 GA:{
  label:"白金會員生日贈哩",date:"2026-12-24",
  rows:[["GarudaMiles Platinum","生日獎勵哩程（未公布固定數量）"]],
  conditions:[
   ["適用會籍","官網權益表列白金會員生日獎勵，年度報告亦記載此禮遇；其他卡級不推定適用。"],
   ["訂票通路與票種","公開權益表未列專屬通路、合格航段或票價限制，具體條件依會員收到的通知及官方條款。"],
   ["其他限制","不可將聯名金融卡 bluRoyal 生日活動視為每位 GarudaMiles 會員的通用權益。"]
  ],
  sources:[["GarudaMiles 官方會員權益比較","https://www.garuda-indonesia.com/static/en/garudamiles/tentang-garudamiles/benefit-comparison.html"],["2024 年度報告 PDF 第257頁","https://www.garuda-indonesia.com/static/content/dam/garuda/hubungan-investor/AR-GARUDA-2024-02052025.pdf#page=257"]]
 },
 TK:{
  label:"生日機上蛋糕",date:"2026-12-24",
  rows:[["Miles&Smiles 會員（各級）","可申請慶祝蛋糕（非贈哩）"]],
  conditions:[
   ["搭乘期間與次數","生日前後各三天內，合格國際線；每趟來回僅一次。"],
   ["訂票及申請通路","購票通路無明文限制；蛋糕需透過土航訂位客服或直營售票處申請，起飛前至少 24 小時，同行者亦須為會員。"],
   ["航班限制","限土耳其航空實際執飛國際線，國內線不適用；共掛班也須土航執飛。異動需重新申請。"],
   ["其他限制","依實際航班作業安排，不保證提供；此為機上服務，非哩程贈送。"]
  ],
  sources:[["Miles&Smiles 官方慶祝蛋糕條款","https://www.turkishairlines.com/en-ca/miles-and-smiles/miles-features/celebration-cake/"],["土航會員禮遇","https://www.turkishairlines.com/en-int/miles-and-smiles/miles-features/benefits-and-privileges"]]
 }
};
// KrisFlyer explicitly covers Scoot-operated qualifying flights. This does not extend the
// reward to all partners merely sharing the programme.
const birthdayBenefitsAliases={TR:"SQ"};
