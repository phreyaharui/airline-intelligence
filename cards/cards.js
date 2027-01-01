'use strict';
// Eligibility comes from a verified room entry, never its name or another issuer's network.
const amexIds=['amexblack','amex','amexeva'];
const amexProof='請備妥有效實體卡、當日同名登機證及護照或政府核發的身分證件。';
const accessPlans = {
  amexblack: {
    label:'美國運通 Centurion 卡（黑卡）',badge:'Centurion 黑卡',terms:'at.1',reviewRefs:['ax.twglobal','ax.centurion'],
    aliases:'amex american express centurioncard centurion卡 黑卡 美運黑卡 美國運通黑卡 百夫長卡',
    tip:'全球逾 1,550 間已包含 Priority Pass（PP）。使用 PP 須先申辦會籍，並確認適用館別、免費次數及同行費用。桃園長榮自營四館黑卡禮遇使用至 2027/2/28 為止，期滿續約尚無定案。',
    entry:amexProof
  },
  amex: {
    label:'美國運通簽帳白金卡',badge:'美運簽帳白金',terms:'at.1',reviewRefs:['ax.platinum'],
    aliases:'amex american express 大白 美運白金 美運簽帳白金卡 platinum 白金簽帳卡',
    tip:'直接出示卡片入場。環亞只限主卡本人免費。若持另行申辦的 Priority Pass，請切換會籍查詢。',
    entry:amexProof
  },
  amexeva: {
    label:'美國運通長榮航空簽帳白金卡',badge:'長榮簽帳白金',terms:'at.1',reviewRefs:['ax.eva','ax.evatw','ax.platinum'],
    aliases:'amex american express eva evaair br platinum 長白 長榮白金卡 長榮簽帳白金卡 長榮聯名卡 長榮聯名白金卡 美運長榮 長榮航空白金卡',
    tip:'長榮自營館限持卡人搭乘長榮實際承運的國際線出發。桃園依艙等分館，The Star／The Club 本期至 2027/2/28；豪經及經濟艙另可憑有效 PP 使用指定環亞或東方宇逸。高雄另有指定館。',
    entry:amexProof
  },
  cathayuf: {
    label:'國泰世華長榮聯名卡 · U.First', badge:'國泰世華 U.First', terms:'cu.eva.uf', reviewRefs:['cu.eva.bank','cu.eva.air','cu.eva.list'], aliases:'國泰世華 國泰長榮 國泰世華長榮聯名卡 極致無限卡 無限卡 極致御璽卡 御璽卡 ufirst 肯驛',
    from:'2027-01-01', until:'2027-12-31',
    tip:'極致無限卡正、附卡歸戶共 10 次免費，每人每日最多 2 次；餐廳套餐與貴賓室同池。其他三卡指定正卡本人及頂級卡用罄可另購 NT$850。下方列台灣已公布館別；海外與餐廳名單請查官方電子卡。',
    entry:'極致無限卡已繳年費、交易功能正常之正卡及名下附卡共享 10 次年度免費用量，限各持卡本人，每人以台灣時間每日最多 2 次；餐廳套餐可扣其中 1 次，同日第 2 客起 NT$850/客，超過每日 2 次亦 NT$850/次。全戶額度用盡、電子卡經系統核銷失效後，至專屬網站另購 NT$850/次。無限卡、極致御璽卡、御璽卡正卡有效持卡人可 NT$850/次，附卡資格請向發卡行確認。同行者不能扣免費次數，另付費，次月由正卡帳戶扣款；年滿 2 歲通常按成人計，各館可有不同規則。先申辦及綁定各自的電子卡，憑當日登機證、護照與電子卡/QR 入場，注意正附卡使用紀錄可能有延遲。館方可限制每次 2 小時。台灣發行 U.First 不提供長榮與華航貴賓室；長榮實體聯名卡指定館是另一權益。'
  },
  cathayeva: {
    label:'國泰世華長榮聯名卡 · 航空公司指定館', badge:'國泰世華長榮指定館', terms:'cu.eva.air', reviewRefs:['cu.eva.bank','cu.eva.tsa'], aliases:'國泰世華 國泰長榮 國泰世華長榮聯名卡 極致無限卡 無限卡 長榮實體聯名卡 國泰世華航空',
    from:'2027-01-01', until:'2027-12-31',
    tip:'極致無限卡持卡本人搭台灣出發長榮／立榮實際營運國際線，依艙等使用指定館；普通無限卡僅享 The Club 付費使用。與 U.First 免費額度完全分開。',
    entry:'僅適用台灣出發之長榮／立榮實際營運國際航班，出示當日登機證及適用實體長榮聯名卡。限符合條件的持卡本人；人數受現場容量管控。其他航司執飛共掛航班不適用；不扣 U.First 次數。'
  },
  visa: {
    label:'Visa 商務卡 · 台灣 U.First', badge:'Visa 台灣 U.First', terms:'visa.tw', aliases:'威士 visa商務無限卡 visa商務御璽卡 ufirst 台灣發卡',
    from:'2026-01-01', applyUntil:'2026-12-31', until:'2027-03-31',
    tip:'限台灣發行的 Visa 商務無限卡及商務御璽卡。線上申請每次 NT$399，每人每月最多 4 次，兩卡別每月共 300 人次。限本人。',
    entry:'限台灣發行的 Visa 商務無限卡及商務御璽卡本人，不能攜伴。每次 NT$399，每人每月最多 4 次，兩卡別每月共 300 人次。線上申請後 24 小時內簡訊通知，1 個工作天後才可使用。每組電子卡自申請起 3 個月內限用 1 次，未使用且在有效期內可申請取消退款。台灣發行 U.First 卡不提供長榮與華航貴賓室。請備妥電子卡、護照及當日登機證。館方可限制停留 2 小時，同日同機場再次入場須間隔 2 小時並另扣次數。'
  },
  vca: {
    label:'Visa Airport Companion · 加拿大發卡', badge:'Visa 加拿大 VAC', terms:'vac.ca', reviewRefs:['vac.ca.privilege'], aliases:'威士 vac 加拿大發行 visa加拿大 canada canadian',
    tip:'限加拿大發行的指定 Visa 卡。須先在官網或 App 登記。免費額度依發卡行及卡別計算；加拿大 Infinite Privilege 公告每會員年度 6 次，可與同行者共用，超額每人次 US$32（費用可能調整）。',
    entry:'限加拿大發行的指定 Visa 卡，須事先登記。請備妥當日登機證及同名憑證。加拿大 Infinite Privilege 須年滿18歲登記，每會員年度 6 次免費額度可本人或同行者使用，每登記周年更新；超額每人次 US$32（費用可能調整）。館方接受時可出示實體卡、會員 QR Code 或紙本／電子憑證。其他卡別以發卡行及 App 為準。'
  },
  vac: {
    label:'Visa 專屬館 · 巴西與阿根廷', badge:'Visa 南美專屬館', terms:'vac.br', reviewRefs:['vipVisa','vipEze'], aliases:'威士 vac visaairportcompanion 南美',
    tip:'聖保羅 GRU 適用 Visa Infinite，布宜諾斯艾利斯 EZE 適用阿根廷發行的 Visa Signature。入場方式與費用依發卡地及館別而異。',
    entry:'請備妥護照、同名登機證及館方要求的信用卡或入場碼。GRU 限國際航班，起飛前4小時內入場、最多停留3小時；拉美及加勒比（委內瑞拉除外）發卡以 VAC 產生 QR Code，其他地區依櫃檯驗證及費用規則。EZE 阿根廷 Visa Signature 須提前24小時透過 VAC 預約。免費額度與費用依發卡行、館方及 App。'
  },
  dc: {
    label:'Diners Club · 全球名錄', badge:'大來全球', terms:'diners.global', reviewRefs:['diners.faq'], aliases:'大來 大來卡 dinersclub international dci 大来',
    tip:'適用館別、免費次數、同行費用及所需憑證依發卡機構而異。',
    entry:'先以 Diners Club Travel Tools 查看館別及入場時段，備妥大來卡、身分證件和當日登機證。免費額度及同行費另依發卡條款。部分館別只接受 Priority Pass 數位會員 QR Code；附卡會員須各自出示合格憑證，否則按同行者計費。'
  },
  dcjp: {
    label:'Diners Club · 日本發卡', badge:'大來日本發卡', terms:'diners.jp', aliases:'大來 大來卡 dinersclub ダイナースクラブ 大来 日本大來',
    tip:'持日本發行的指定大來卡，可查詢日本境內機場貴賓室。持卡人本人不限次，家族卡須各自出示。Premium 通常可免費攜伴 1 人，部分館別另有規定。Gold 請留意排除館別。',
    entry:'限日本發行的指定大來卡。本人不限次，主卡和家族卡各自出示實體卡及當日搭機證明。原則上限出發，抵達例外請查館別條款；停留時間依館別約2–5小時，Apple Pay / Google Pay 卡片畫面不接受。同行費用請刷大來卡。'
  },
  ukr: {
    label:'銀聯韓國 · 鑽石／白金卡', badge:'銀聯韓國', terms:'up.kr', reviewRefs:['up.kr.global'], aliases:'unionpay 銀聯卡 银联 韓國銀聯 鑽石卡 白金卡 diamond platinum',
    from:'2026-01-01', until:'2026-12-31',
    tip:'限韓國發行且已加入此服務的銀聯鑽石卡或白金卡。本人免費次數依發卡行，同行折扣須以指定卡付款。',
    entry:'限韓國發行的指定銀聯鑽石卡及白金卡。出示信用卡和當日機票供櫃檯核驗。適用資格及剩餘免費次數依發卡行規定。'
  },
  uhk: {
    label:'銀聯港澳 · 鑽石／商務卡', badge:'銀聯港澳 LoungeKey', terms:'up.hk', aliases:'unionpay 銀聯卡 银联 香港 澳門 鑽石卡 商務卡 diamond business loungekey',
    from:'2026-04-30', until:'2027-10-19',
    tip:'港澳發行的銀聯鑽石卡或商務卡主卡，最近連續兩期帳單同卡合資格消費合計滿 HK$15,000，登記並上傳帳單獲核准後享 2 次，可與同行者共用，名額有限。會籍效期依送件日而定。',
    entry:'限港澳發行的銀聯鑽石卡或商務卡主卡。同卡最近連續兩期帳單合資格消費滿 HK$15,000，實體卡與虛擬卡消費不得合併。消費至 2027.06.10，申請至 06.30。登記上傳帳單核准後限量 2 次，可與同行者共用。2026 年底前送件的會籍至 2027.04.19，2027 年上半年送件至 10.19。入場請指明 LoungeKey，出示會員憑證及登機證。'
  },
  uprestige: {
    label:'銀聯港澳 · Diamond Prestige', badge:'銀聯港澳 Prestige', terms:'up.prestige', aliases:'unionpay 銀聯卡 银联 香港 澳門 鑽石卡 鑽石prestige loungekey',
    from:'2026-05-22', until:'2027-06-30',
    tip:'限港澳發行的銀聯 Diamond Prestige 主卡本人免費。至 2027.01.31 每卡本期共 10 次，2027.02.01–06.30 另有 5 次。同行者另付費。',
    entry:'限港澳發行的銀聯 Diamond Prestige 主卡本人，機場與中國高鐵貴賓室共用額度。免事先登記，請指明 LoungeKey，出示登機證並刷實體卡驗證。同行者須一同登記及入場，不能共用免費次數。'
  },
  mc: {
    label:'Mastercard · LoungeKey',badge:'Mastercard LoungeKey',terms:'m1.0',reviewRefs:['mc.conditions','mc.registration'],aliases:'萬事達 萬事達卡 mastercard airport experiences mc mae',
    tip:'卡片須加入 Mastercard Airport Experiences。登入後可查看適用館別、剩餘次數及攜伴費用。',
    entry:'入場時指定使用 LoungeKey，出示合資格的 Mastercard 或該館接受的數位入場碼及登機證。本人和同行者都可能按次收費，請核對登記人數。'
  },
  pp: {
    label:'Priority Pass', badge:'Priority Pass', terms:'ppg.3', reviewRefs:['ax.platinum','at.1'], aliases:'pp pp卡 新貴通',
    tip:'部分發卡行要求事先申請或啟用會籍。免費次數、攜伴費和據點依方案而異。台灣美運一般與長榮簽帳白金的主卡及最多 2 位附卡會員須提前 14 個工作天各自申請。限本人免費，攜伴自費，不含餐廳抵用及外帶餐盒。',
    entry:'出示該館接受的 Priority Pass 憑證和當日登機證。攜伴上限與免費名額分開計算，請在登記前核對同行人數及費用。'
  },
  dp: {
    label:'龍騰出行 DragonPass', badge:'龍騰出行', terms:'dpgen.0', reviewRefs:['dpgen.terms','dpgen.memberships'], aliases:'dp 龍騰卡',
    tip:'須持有效龍騰會籍或使用券。開啟 App 可查看適用館別、點數及攜伴費。',
    entry:'出示龍騰電子會員卡或指定憑證、登機證及護照。攜伴須與會員同班機；自購 Solo Travel 僅本人、Better Travel 每次最多 1 位同行、Travel Together 最多 5 位同行，仍須有足夠使用券。發卡行贈送方案依個別條款；預約可能另收費。'
  },
  jp: {
    label:'JCB 金卡以上 · 日本及夏威夷', badge:'JCB 指定館', terms:'jcb.0', aliases:'jcb gold 晶緻 極緻 白金',
    from:'2026-04-01', until:'2027-03-31',
    tip:'台灣發行的 JCB 金卡、白金卡、晶緻卡本人每期最多免費 6 次，極緻卡 8 次。同行者另計費。',
    entry:'金卡、白金卡、晶緻卡本人本期最多免費 6 次，極緻卡 8 次。出示 JCB 實體卡及同名機票或登機證。一張登機證限用出發或抵達其中一館。同行者及超額使用依各館定價，部分館別不接受超額付費入場。'
  },
  jcbuf: {
    label:'JCB 極緻／晶緻卡 · U.First 台日韓', badge:'JCB U.First', terms:'jcb.uf.terms', reviewRefs:['jcb.uf.list','jcb.uf.2027'], aliases:'jcb 晶緻 晶緻卡 極緻 極緻卡 eternity precious ufirst 肯驛 台日韓',
    from:'2027-01-01', until:'2027-12-31',
    tip:'台灣發行的極緻卡每手機號碼／每卡每年依申請日最多 4 次免費，活動全體每月共 300 次；晶緻信用卡／簽帳金融卡及極緻卡超額可自費 NT$900/次。須事先線上申請電子卡，限本人。另有餐飲據點，本站只列已確認貴賓室。',
    entry:'期間以台北時間計，2027/1/1 至 12/31 申請及使用。極緻卡（Eternity）每手機號碼／每卡每年依申請日最多 4 次免費，活動全體每月 300 次，月初 00:00 開放；未完成或取消等訂單名額可能釋回。晶緻信用卡、晶緻簽帳金融卡（Precious）或極緻卡超額每次 NT$900，付費方案無次數上限；正、附卡各自申請，持卡人本人使用，須有效卡且直接刷卡付款，不適用行動錢包。先上網預約及 NT$1 預授權（不請款），24 小時內簡訊核發電子卡，啟用後出示當日登機證、護照與電子卡；電子會員資格一年不等於可超過活動期使用。貴賓室最多停留 2 小時，同日同機場不同貴賓室間隔至少 2 小時；餐飲據點須間隔至少 5 小時。同行另付費，未滿 2 歲原則免費，2 歲起收費，各館規則優先。未公開之入場限制以館方為準。'
  },
  lk: {
    label:'JCB 白金以上 · LoungeKey', badge:'JCB LoungeKey', terms:'jcb.0', reviewRefs:['jcb.renew2027'], aliases:'lk 白金 晶緻 極緻',
    from:'2026-01-01', until:'2026-12-31',
    renewal:{from:'2027-01-01',until:'2027-12-31',terms:'jcb.renew2027',
      tip:'台灣 JCB 白金以上 LoungeKey 續辦，2027/1/1 免費額度重置；適用館別維持 2026 年名單，同行每人每次 38 美元。各卡年度免費次數與超額費用以 1/4 起更新的官方細則為準。',
      entry:'本期自 2027/1/1 至 12/31，免費額度於 1/1 重置，指定館別不變。同行每人每次 38 美元；年度免費次數、本人超額費用及驗卡方式以 JCB 台灣最新條款與發卡行為準。日本及夏威夷適用另一方案。'},
    tip:'台灣發行的 JCB 白金卡、晶緻卡本人每卡每年最多免費 2 次，極緻卡 8 次。僅適用日本及夏威夷以外的 JCB 指定館。超額或攜伴每人每次 35 美元，兒童費用依館別。',
    entry:'白金卡、晶緻卡本人每卡每年最多免費 2 次，極緻卡 8 次。出發及轉機分次計算。請指明使用 LoungeKey，出示 JCB 卡及同名登機證。實體卡免註冊，虛擬卡須先註冊。免費入場驗卡預授權 1 美元，另行註冊帳戶時預授權 3.25 美元，均會退回。超額或攜伴每人每次 35 美元，兒童依館別。同行人數不含持卡人。'
  }
};
// The two Taiwan Platinum cards share direct partner access only where both are listed.
function entryMethod(room,id){
  const m=room.methods[id];
  return m?.sameAs ? {...room.methods[m.sameAs],...m} : m;
}
const blackGuests='持卡人可免費攜伴，最多 2 位賓客，或選擇攜家人（配偶或同居伴侶及未滿 18 歲子女）。家人與賓客需全程由持卡人陪同，兩種名額不能合併。';
const platinumGuests='主卡、附屬卡本人免費，每位持卡人可免費帶 1 位同班機旅客。';
const ppTW='主卡與名下最多 2 位附屬卡會員可各自申請，請提前 14 個工作天辦理。各憑自己的 Priority Pass 會員證免費入場，同行親友另計費。不含餐廳、酒吧及外帶餐盒。';
const plazaBlack='符合資格的台灣黑卡主卡本人可憑實體卡免費入場，無須出示 PP。';
const plazaLimits='附卡、攜伴及兒童優惠依發卡地和館別規定。';
const plazaRefs=['ax.twglobal','ax.ppl','at.1'];
const escapeCheck='台灣卡權益包含本人及最多 2 位同行者免費。美國館方另要求以美國發行的美運卡訂購機票。';
// The airport page documents location and hours. The Centurion rule is supplied separately.
const evaBoardingNotice='航班準點時館內不提供登機廣播，請於起飛前 20 分鐘抵達登機門。';
const evaGardenLimit='升等票及哩程兌換票不適用。';
const evaBlackPeriod='本期使用至 2027/2/28 為止，期滿續約尚無定案。';
const taipeiDate=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'}).format(new Date());
const evaBlack='台灣 Centurion 卡本期不限艙等，可使用桃園機場長榮航空各級貴賓室。憑黑卡進入 The Garden 時，'+evaGardenLimit+evaBlackPeriod;
function evaBlackAccess(room,day=taipeiDate()){
  const method=room.methods.amexblack;
  const expired=method.until&&day>method.until;
  return (expired?'原憑 Centurion 黑卡不限艙等':'憑 Centurion 黑卡不限艙等')+(method.excludesUpgradesAndAwards?'，但'+evaGardenLimit:'。')+evaBlackPeriod+(expired?'本期已屆滿，請勿視為現行入場權益。':'');
}
const evaOnly='限主卡或附屬卡本人免費，不可攜伴。須搭乘長榮實際承運的國際線出發，出示長榮簽帳白金實體卡與當日登機證。';
function amexEntry(room,id){
  const method=entryMethod(room,id);
  if(!method||!amexIds.includes(id)) return null;
  const black=id==='amexblack';
  const common=['at.1'];
  let lines=[],sources=[];
  switch(room.amexNetwork){
    case 'centurion':
    case 'sidecar': {
      const side=room.amexNetwork==='sidecar';
      if(black) lines=side?['Centurion Network 公開規則列最多免費帶 2 位賓客，或攜配偶／同居伴侶及未滿 18 歲子女，兩種名額不可合併。','網路通則列 90 分鐘限制適用白金及 Delta Reserve；台灣黑卡當站入場時間仍依館方確認。']:[blackGuests,'黑卡攜伴與入場時間依館方黑卡規則辦理。'];
      else lines=side?[platinumGuests,'LAS 台灣館方訪客政策列第 2 位起適用收費：18 歲以上 US$50、2–17 歲 US$30；未滿 2 歲憑嬰兒登機證或年齡證明免費，額外攜伴收費依現場條款。','含轉機在內，只能在起飛前 90 分鐘內進入 Sidecar。']:[platinumGuests,'出發限預定起飛前 3 小時，同日轉機限下一班起飛前 5 小時內。無法使用黑卡專屬區。'];
      lines.push('未滿 18 歲須由家長或監護人陪同。');
      sources=['ax.centurion',...(side?['ax.las','ax.directory']:[]),...common];
      break;
    }
    case 'mexico': {
      lines=['墨西哥館方接受享有 Centurion Lounge 權益的海外非聯名卡。附卡資格、同行名額與餐飲收費依當地規定。'];
      if(!black) lines.push('台灣簽帳白金入場時限為起飛前 3 小時，同日轉機為下一班起飛前 5 小時。');
      sources=['ax.mexRules','ax.directory',...common];
      break;
    }
    case 'local': {
      lines=[black?'黑卡本人可入場。':'主卡及附屬卡可入場。台灣條款列出發前 3 小時、同日轉機前 5 小時。','免費攜伴人數、子女年齡限制及收費依館別而異。'];
      sources=['ax.directory',...common];
      break;
    }
    case 'australia':
      lines=black?['本人免費。澳洲館方列最多 2 位賓客，另可攜持卡人 17 歲以下子女。']:
        [platinumGuests,'台灣條款列出發前 3 小時、轉機前 5 小時。持卡人 17 歲以下子女能否額外入場，依發卡地及館方規定。'];
      lines.push('未滿 18 歲須由家長或監護人陪同。');
      sources=['ax.australia',...common];
      break;
    case 'plaza':
      if(black){
        lines=[plazaBlack,plazaLimits];
        sources=plazaRefs;
      }else{
        lines=['直接出示卡片限主卡本人免費。附屬卡及同行親友自費，幼兒依館別規定。外帶餐盒不適用。'];
        sources=common;
      }
      break;
    case 'delta':
      lines=['主卡、附屬卡限當日搭乘達美或 Delta Connection 實際營運航班。基本經濟艙（含 E 艙）不適用，酬賓機票等可能受限。登機證須列有貴賓室所在機場，姓名須與卡片相符。','起飛前 3 小時內入場，達美轉機可在轉機期間使用。同班機賓客須用這張卡付費，費用依館方。','限年滿 18 歲。自助酒吧館未滿 21 歲須由成年監護人陪同。此權益不含 Delta One Lounge。'];
      sources=[...common,'ax.delta'];
      break;
    case 'escape':
      lines=[escapeCheck,'未滿 2 歲兒童由成人陪同可免費入場。鳳凰城同日不得以美運卡同時使用 Escape 與 Centurion Lounge。'];
      sources=[...common,'ax.escape'];
      break;
    case 'eva':
      if(black){
        lines=[evaBlackAccess(room)];
        sources=[];
      }else{
        lines=[evaOnly];
        sources=['ax.evatw','ax.eva'];
      }
      break;
    default: throw new Error('Missing Amex network for '+room.code);
  }
  if(room.amexNetwork!=='eva') lines.push(accessPlans[id].entry);
  if(method.rule) lines.splice(black&&room.amexNetwork==='plaza'?1:0,0,method.rule);
  return {lines,sources};
}

// On small screens every section keeps the card name beside the applicable rule.
const amexComparison=[
  ['Centurion Lounge','最多免費帶 2 位賓客，或攜家人（配偶或同居伴侶及未滿 18 歲子女）。家人和賓客需由持卡人陪同。','主、附卡各可免費帶 1 位同班機旅客。出發前 3 小時或同日轉機前 5 小時內入場，不含黑卡專區。','適用美國、香港、東京、倫敦及阿姆斯特丹。自 2026.07.08 起適用簽帳白金新制。',['ax.centurion','at.1']],
  ['Sidecar 小型貴賓室','Centurion Network 列最多免費帶 2 位賓客，或攜配偶／同居伴侶及未滿 18 歲子女；台灣黑卡當站入場時間依館方確認。','LAS 主、附卡各可免費帶 1 位同班機旅客；第 2 位起館方列成人 US$50、2–17 歲 US$30，未滿 2 歲憑證明免費。起飛前 90 分鐘入場，轉機亦同。','LAS 拉斯維加斯 D 指廊已營業，供應小盤料理與飲品。CLT 夏洛特 A 指廊預計 2027 年開幕，規則待公告。',['ax.las','ax.directory','ax.centurion','at.1','ax.growth']],
  ['澳洲、印度與阿根廷','雪梨、墨爾本列 2 位賓客及持卡人 17 歲以下子女。德里與布宜諾斯艾利斯的攜伴名額依各館規定。','澳洲館的子女額外入場資格依發卡地及館方規定。德里與布宜諾斯艾利斯的攜伴名額依各館規定。','孟買 T2 國內線館暫停營業。美運公告黑卡改至 Coco Club，白金改至 Adani Lounge。',['ax.australia','ax.bomClosed','ax.directory']],
  ['墨西哥與斯德哥爾摩','墨西哥接受有此權益的海外非聯名卡。斯德哥爾摩須另持有效 Access Card。','一般白金可查墨西哥館。斯德哥爾摩須另持有效 Access Card。','墨西哥及瑞典另有聯名卡限制，兩地均不計入長白直接入場館數。',['ax.evaglobal','ax.mexRules','ax.arnLocal','ax.arnPlat']],
  ['環亞 Plaza Premium',plazaBlack+plazaLimits,'直接憑卡限主卡本人免費。附卡、同行者自費，幼兒依館別。不含外帶餐盒。','',plazaRefs],
  ['Priority Pass','須另行登錄 PP，免費次數與攜伴費依個人會籍而定。',ppTW,'PP 名錄與美運直接入場名錄有重疊，同一館只計一次。攜伴上限與免費名額分開計算。',['ax.platinum','at.1']],
  ['Delta Sky Club','達美條款明列美國發行的指定 Centurion 卡。','主、附卡搭當日達美或 Delta Connection 營運航班，基本經濟艙除外。同班機賓客另付費。','美國發行白金卡的 10 次額度不直接套用台灣卡。此權益不含 Delta One Lounge。',['ax.delta','at.1','ax.twglobal']],
  ['Escape Lounges · 美國','須以美國發行的美運卡購票。符合資格的 Centurion 卡會員本人與最多 2 位賓客免費。',escapeCheck,'不適用於澳洲布里斯本 Escape。',['ax.escape','at.1']],
  ['長榮航空自營貴賓室',evaBlack,'一般簽帳白金不含長榮聯名卡專屬禮遇。','長榮簽帳白金卡｜'+evaOnly+'桃園經濟艙用 The Club、豪經艙用 The Star（本期皆至 2027/2/28；另可持有效 PP 使用桃園 T2 指定環亞或東方宇逸）。購買且搭乘商務艙級別可用 The Garden，排除 I 艙酬賓票、Z 艙升等及非自願升等。高雄另有指定館。',['ax.taipei','ax.eva','ax.evatw']]
];

function unionPayTerms(id,day){
  if(id!=='uhk'&&id!=='uprestige')return '';
  const price=day<'2027-01-06'?'US$35，2027.01.06 起改為 US$38':'US$38';
  const fee='本人超額或另付費攜伴，每人每次機場貴賓室收費 '+price+'。';
  if(id==='uhk')return fee;
  const quota=day<'2027-02-01'?'2026.05.22 至 2027.01.31 每卡共 10 次，跨年不重算。2027.02.01 至 06.30 另有 5 次。':'2027.02.01 至 06.30 每卡另有 5 次，不受前期使用次數影響。';
  return quota+'名額有限。'+fee;
}
function planAt(id,day){
  const plan=accessPlans[id];
  return plan?.renewal&&day>=plan.renewal.from?{...plan,...plan.renewal}:plan;
}
function currentPlan(id,day){
  const plan=planAt(id,day);
  return Boolean(plan && (!plan.from || (day>=plan.from && day<=plan.until)));
}
function simplify(value){
  return value.normalize('NFKC').toLowerCase().replace(/臺/g,'台').replace(/[\s.·‧–-]/g,'');
}
function isAmexWord(word){
  return ['amex','美國運通','台灣美國運通','美運','americanexpress','centurion','百夫長','簽帳白金','簽帳白金卡','長榮','黑卡','白金'].includes(word)
    ||amexIds.some(id=>[accessPlans[id].label,...accessPlans[id].aliases.split(' ')].map(simplify).includes(word));
}
function roomWords(query){
  return query.trim().replace(/\blounge\s+us\b/ig,'LoungeUs').replace(/priority\s+pass/ig,'PriorityPass').replace(/(centurion|百夫長)\s+卡/ig,'$1卡').replace(/side[\s-]+car/ig,'Sidecar').split(/\s+/).filter(Boolean).map(simplify);
}
function roomMatches(guide,room,words,id){
  const common=[room.code,...guide.airports[room.code],room.terminal,room.name,room.place||'',room.features||'',room.note||''];
  if(room.aliases) common.push(...room.aliases);
  if(room.terminals) common.push(...room.terminals);
  if(room.amexNetwork==='plaza') common.push('環亞','環亞機場貴賓室','Plaza Premium Lounge');
  if(room.name.includes('Centurion')) common.push('百夫長');
  const terms=common.map(simplify);
  const plan=accessPlans[id];
  const search=[...terms,simplify(id==='jp'?'JCB 金卡以上':plan.label),...plan.aliases.split(' ').map(simplify)];
  if(id==='mc') search.push('mastercardairportexperiences');
  if(id==='vca'||id==='vac') search.push('visaairportcompanion');
  return words.every(word=>{
    if(Object.hasOwn(guide.airports,word.toUpperCase())) return word.toUpperCase()===room.code;
    if(/^(?:jcb)?金卡$/.test(word)) return id==='jp';
    if(/^(?:jcb)?(?:白金|晶緻|極緻)卡?$/.test(word) && (word.startsWith('jcb')||['jp','lk','jcbuf'].includes(id))) return id==='jp'||id==='lk'||(id==='jcbuf'&&!word.includes('白金'));
    if(room.code==='TPE'&&/^(?:zone)?(?:a1?|c|d)(?:區)?$/.test(word)){
      const zone=word.replace(/^zone/,'').replace(/區$/,'');
      return room.aliases?.some(v=>simplify(v)==='zone'+zone)||false;
    }
    if(id==='vac'&&['infinite','無限','無限卡','visa無限卡','visainfinite'].includes(word)) return room.code==='GRU';
    if(id==='vac'&&['signature','御璽','御璽卡','visa御璽卡','visasignature'].includes(word)) return room.code==='EZE';
    // A Schengen-only query must not match the same word inside 非申根.
    if(/^(?:非?申根區?|(?:non)?schengen)$/.test(word)){
      const non=word.startsWith('非')||word.startsWith('non');
      return terms.some(part=>non?/非申根|nonschengen/.test(part):/申根|schengen/.test(part.replace(/非申根|nonschengen/g,'')));
    }
    // Match the accessible departure zone, not a warning directing travellers elsewhere.
    const zones=room.methods?.[id]?.departureZones||room.departureZones;
    if(zones){
      if(/^(赴美線?|美國線|美國預先清關|transborder|us|美國航線)$/.test(word))return zones.includes('us');
      if(/^(抵達|入境|到達|arrivals?)$/.test(word))return zones.includes('arrival');
      if(/^(出發|出境|departures?)$/.test(word))return (zones.includes('dep')||!zones.some(z=>z==='arrival'||z==='public'))&&(word!=='出境'||zones.some(z=>z==='intl'||z==='us'));
      if(/^加拿大國內線?$/.test(word))return guide.regions['加拿大'].includes(room.code)&&zones.includes('dom');
      if(/^(國內線?|domestic)$/.test(word))return zones.includes('dom');
      if(/^(國際線?|international)$/.test(word))return zones.includes('intl');
    }
    if(word==='jcb') return ['jp','lk','jcbuf'].includes(id);
    if(word==='lk'||word==='loungekey') return ['lk','mc','uhk','uprestige'].includes(id);
    if(['visa','威士','visa卡'].includes(word)) return ['visa','vca','vac'].includes(id);
    if(['vac','visaairportcompanion'].includes(word)) return id==='vca'||id==='vac';
    if(word==='ufirst') return ['visa','cathayuf','jcbuf'].includes(id);
    if(word==='visa商務卡') return id==='visa';
    if(['大來','大來卡','大来','diners','dinersclub','dc'].includes(word)) return id==='dc'||id==='dcjp';
    if(['銀聯','銀聯卡','银联','unionpay'].includes(word)) return ['uhk','uprestige','ukr'].includes(id);
    if(['黑卡','百夫長卡','centurion卡','centurioncard'].includes(word)) return id==='amexblack';
    if(word==='長白') return id==='amexeva';
    if(word==='大白') return id==='amex';
    if(word==='escape') return room.name.toLowerCase().startsWith('escape');
    if(['centurion','百夫長'].includes(word)) return room.name.includes('Centurion');
    if(['amex','美運','美國運通','台灣美國運通','americanexpress'].includes(word)) return amexIds.includes(id);
    if(['pp','dp','mc'].includes(word)) return id===word;
    return search.some(part=>part.includes(word));
  });
}
function amexQuery(guide,airport,program,words){
  // In Taiwan searches distinguish the cardholder's options from Centurion-branded lounges.
  const tw=guide.regions['台灣'];
  const inTaiwan=tw.includes(airport)||(!airport&&words.some(w=>tw.includes(w.toUpperCase())||
    ['台灣','台北','桃園','松山','高雄','小港','taiwan','taipei','taoyuan','songshan','kaohsiung'].includes(w)));
  const byName=inTaiwan&&words.some(w=>['centurion','百夫長'].includes(w));
  const card=program||(byName?'amexblack':'')||amexIds.find(id=>words.some(w=>[accessPlans[id].label,...accessPlans[id].aliases.split(' ')].map(simplify).includes(w)&&
    amexIds.every(other=>id===other||!accessPlans[other].aliases.split(' ').map(simplify).includes(w))));
  const terms=byName?words.filter(w=>!['centurion','百夫長'].includes(w)):words;
  const ppWords=terms.filter(w=>!['pp','prioritypass','pp卡','新貴通'].includes(w));
  const ppOnly=card==='amexblack'&&ppWords.length<terms.length;
  return {card,terms,ppWords,ppOnly,tw,byName};
}
// A candidate is never an entry method. Do not infer eligibility from another card.
function amexRelated(guide,{airport,program,terminal,query},day=taipeiDate()){
  const words=roomWords(query);
  const result={notices:[],taiwanPP:[]};
  if(program&&!amexIds.includes(program))return result;
  const atLocation=r=>(!airport||r.code===airport)&&(!terminal||r.terminal===terminal);
  const matches=(r,id,terms=words)=>atLocation(r)&&(!program||id===program)&&roomMatches(guide,r,terms,id);
  const {card,ppWords,ppOnly,tw}=amexQuery(guide,airport,program,words);
  // A separate PP membership can cover lounges outside Amex's direct network.
  if(card==='amexblack'){
    result.taiwanPP=guide.rooms.filter(r=>tw.includes(r.code)&&r.methods.pp&&matches(r,card,ppWords));
  }
  if(!ppOnly&&(airport||program||words.length)) result.notices=guide.amexNotices.filter(r=>amexIds.some(id=>matches(r,id)));
  if(!ppOnly&&(airport||program||words.length)&&(!program||program==='amexblack')&&(!card||card==='amexblack')){
    for(const r of guide.rooms.filter(r=>r.amexNetwork==='eva'&&r.methods.amexblack?.until&&day>r.methods.amexblack.until&&matches(r,'amexblack'))){
      result.notices.push({...r,status:'黑卡本期禮遇已屆滿',reason:evaBlackAccess(r,day),sources:[]});
    }
  }
  return result;
}
function findRooms(guide,filters,day){
  const words=roomWords(filters.query);
  const {byName,terms,ppWords,ppOnly}=amexQuery(guide,filters.airport,filters.program,words);
  const results=[];
  for(const original of guide.rooms){
    const room=original.placeAfterAlert&&day>original.alertUntil?{...original,place:original.placeAfterAlert}:original;
    if(filters.airport && room.code!==filters.airport) continue;
    if(filters.terminal && !(room.terminals||[room.terminal]).includes(filters.terminal)) continue;
    const methods=Object.keys(room.methods).filter(id=>currentPlan(id,day) && (!room.methods[id].until||day<=room.methods[id].until) && (!filters.program||id===filters.program));
    if(!methods.length) continue;
    if(words.length){
      const matched=methods.filter(id=>{
        if(byName&&id!=='amexblack'&&!filters.program)return false;
        if(ppOnly)return id==='amexblack'&&room.methods.pp&&roomMatches(guide,room,ppWords,id);
        return roomMatches(guide,room,byName&&id==='amexblack'?terms:words,id);
      });
      if(!matched.length) continue;
      results.push({room,methods:matched});
    }else results.push({room,methods});
  }
  return results;
}
// Lounge opening days follow the airport clock. Taiwan card expiry still uses Taipei time.
function loungeSchedule(room,now){
  if(!room.specialHours&&!room.seasonalHours) return {hours:room.hours,upcoming:''};
  const local=new Intl.DateTimeFormat('sv-SE',{timeZone:room.timeZone}).format(now);
  const day=new Date(local+'T00:00:00Z').getUTCDay();
  const periods=room.seasonalHours||[];
  const active=periods.find(p=>p.start<=local&&local<=p.end&&(!p.weekdays||(day>0&&day<6)));
  const today=room.specialHours?.[local]||active?.hours;
  const hours=today?'今日（'+local.replaceAll('-','.')+'）'+today:room.hours;
  const upcoming=Object.entries(room.specialHours||{}).filter(([date])=>date>local)
    .map(([date,value])=>[date,date.replaceAll('-','.')+' '+value]);
  for(const p of periods){
    if(p.end<local)continue;
    const dates=[p.start,p.end].map(d=>d.replaceAll('-','.')).join(' 至 ');
    upcoming.push([p.start,dates+(p.weekdays?' 週一至週五 ':' 每日 ')+p.hours]);
  }
  return {hours,upcoming:upcoming.sort(([a],[b])=>a.localeCompare(b)).map(([,label])=>label).join('、')};
}
// A holiday exception for one program must not override other ways into the same lounge.
function entryWindow(room,method,now){
  const special=method.specialWindow;
  if(!special)return method.window;
  const local=new Intl.DateTimeFormat('sv-SE',{timeZone:room.timeZone}).format(now);
  if(local>special.end)return method.window;
  const range=[special.start,special.end].map(date=>date.replaceAll('-','.')).join(' 至 ');
  return (local<special.start?method.window+'，':'')+range+' 改為 '+special.hours;
}
function startGuide(guide, host=null){
  const root=host?host.root:document;
  const $=id=>root.getElementById(id);
  const airport=$('airport'), program=$('program'), search=host?host.search:$('search');
  const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'});
  const today=()=>date.format(new Date());
  const clocks=[...new Set(guide.rooms.filter(r=>r.timeZone).map(r=>r.timeZone))].map(timeZone=>new Intl.DateTimeFormat('sv-SE',{timeZone}));
  const localDays=()=>clocks.map(clock=>clock.format(new Date())).join('/');
  let day=today(),scheduleDays=localDays();
  const params=new URLSearchParams(location.search);
  const code=host?host.airport:(params.get('airport')||'').toUpperCase();
  const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  const link=(key,label)=>{
    const url=sourceAddress(guide.links[key]);
    return url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' <span aria-hidden="true">↗</span></a>':'';
  };
  const sources={
    'as.ngo':'中部機場 · 環亞營業時間','as.cen':'中部機場 · 鶯館最後入場時間',
    'as.mESB':'Mastercard · 整修及臨時館','as.mCOL':'Mastercard · 暫停服務公告',
    'oc.wsiOpen':'西雪梨機場 · 開放與付費入場','oc.wsiSq':'新航 · 位置及設施','oc.ep':'伯斯機場 · 各館樓層',
    'oc.operator':'Rex 各館時間','oc.syd2':'環亞雪梨國內線館','oc.aspire':'Aspire 館方位置',
    'oc.nzch':'基督城機場','oc.zq':'皇后鎮機場','oc.plZqn':'環亞合作館時段','oc.gm':'關島機場',
    'oc.closure':'環亞整修公告','oc.dPER2':'龍騰出行','oc.dSky':'龍騰出行',
    'af.plS':'環亞開羅 3S 館','af.nboOp':'環亞奈洛比館',
    'af.d102225':'龍騰出行','af.d102224':'龍騰出行','af.d102222':'龍騰出行','af.mLOS4':'Mastercard 搬遷公告',
    'af.d385033':'龍騰出行','af.d425662':'龍騰出行','af.mMBA1':'Mastercard 館別狀態',
    'af.mMBA':'Mastercard 替代館','af.pMBA1':'PP 館別資訊','af.pMBA':'PP 替代館',
    'la.sjo':'聖荷西機場','la.jm':'牙買加館方時間','la.sclA':'The Lounge 位置','la.sclB':'Pacific Club 位置',
    'la.gol':'GOL 入場方案','la.plG':'環亞抵達館','la.mSAN4':'Mastercard 館別狀態','la.avlocal':'Avianca 館別指引','la.cmcity':'美洲機場館別',
    'sfo.ci':'舊金山機場・華航','sfo.vs':'舊金山機場・維珍','jfk.af':'法航紐約館','ord.af':'法航芝加哥館',
    'iad.map':'杜勒斯機場','dfw.first':'環亞優逸庭',
    'lhr.blush':'環亞持卡入場時段','lgw.pp':'PP 蓋威克各館時間','fra.af':'法航營業時間','fco.t3':'環亞營業時間','mxp.t1':'米蘭機場館別',
    'ax.arnTime':'美運營業時間','arn.aspire':'Aspire 營業時間',
    'ax.aurora':'赫爾辛基機場・Aurora','ax.lumi':'赫爾辛基機場・Lumi','ax.helHours':'環亞兩館營業時間',
    ...Object.fromEntries(['MFM','CRK','YVR','YYZ'].map(k=>['ax.op'+k,'環亞營業時間'])),
    'ax.jade':'環亞 C 區','ax.blossom':'環亞 D 區','ax.crest':'環亞 A1 區',
    'ax.sydArr':'環亞抵達館公告','ax.seaAirport':'達美西雅圖館','ax.laxAirport':'達美洛杉磯館','ax.hndAirport':'達美貴賓室名錄',
    'ax.phxT3':'Escape T3','ax.phxT4':'Escape T4',
    'ax.twglobal':'美運台灣全球名錄','ax.lhEnd':'漢莎禮遇終止公告','ax.directory':'美運全球名錄與常見問題','ax.growth':'美運展館公告','ax.lasLaunch':'開幕公告','ax.lasInfo':'Sidecar 位置與餐飲',
    'ax.cltTime':'美運營業時間','ax.cltSide':'夏洛特 Sidecar','ax.cltSyear':'預定開幕時間','ax.bomClosed':'孟買替代安排',
    'ax.phlClosed':'費城整修公告','ax.ewr':'紐華克公告','ax.lhr5':'倫敦公告','ax.bos':'波士頓公告','ax.mexRules':'墨西哥館規',
    'ax.evaglobal':'長榮卡權益','ax.arnLocal':'瑞典黑卡條款','ax.arnPlat':'瑞典白金條款','ax.pontus':'斯德哥爾摩館','ax.ppl':'環亞適用館別',
    'ax.centurion':'Centurion 攜伴規定','ax.australia':'澳洲館規','ax.delta':'達美航空','ax.escape':'Escape 入場條款',
    'ax.eva':'長榮鑽石卡與聯名卡入場規定（註 2）','ax.evatw':'長榮聯名卡條款','ax.platinum':'台灣美運旅遊權益','at.1':'台灣美運條款',
    'ax.taipei':'長榮桃園各館時間','ax.kaohsiung':'長榮高雄館時間','ax.phoenix':'鳳凰城機場','ax.phxtime':'美運館別公告',
    'ax.sydtime':'美運雪梨館','ax.amstime':'美運開館公告','ax.lasTime':'Sidecar 時間',
    ...Object.fromEntries(['hndDLtime','laxDLtime','sea1DLtime','sea11DLtime','hrMFM','hrCRK','hrYVR','hrYYZ'].map(k=>['ax.'+k,'美運公告時段'])),
    'kyra23':'Kyra 23 號閘口','kyra40':'Kyra 40 號閘口','orientalDec':'東方宇逸 12 月營業公告','orientalJan':'東方宇逸 1 月營業公告',
    'plazaCEB1':'環亞國內線館公告','plazaCEB2':'環亞國際線館公告',
    'hkg.rhythms':'環亞官網','hkg.autus':'香港航空','sk.icn':'環亞官網','mat.gold':'Walkerhill 官網','jewelSG':'星耀樟宜',
    'jp69':'IASS 官網','ckczs.1':'館別位置（Orico）','hg35.3':'環亞官網','ops.0':'環亞官網','ax.3':'美國運通','nar.0':'IASS 官網','klp.0':'飯店官網',
    'cu.eva.bank':'國泰世華銀行','cu.eva.air':'長榮航空聯名卡條款','cu.eva.uf':'U.First 專案','cu.eva.list':'U.First 台灣據點','jcb.uf.list':'JCB U.First 專屬據點','jcb.uf.nrt':'成田機場館別','jcb.uf.oka':'那霸機場館別','cu.eva.tsa':'長榮航空松山機場資訊','cu.eva.tsaAirport':'松山機場官網','dp.CDG':'龍騰出行','yul.op':'法國航空','LHRtime.0':'美國運通營業時間','LAXtime.1':'美國運通營業時間','JFKtime.0':'美國運通營業時間'
  };
  const external=keys=>keys.map(key=>link(key,sources[key]||(key.startsWith('dp.')?'龍騰出行':'機場官網'))).join(' ');
  const validTime=plan=>plan.applyUntil?
    (day>plan.applyUntil?'申請已截止，僅限未到期的電子卡':'申請至 '+plan.applyUntil.replaceAll('-','.'))+'。每組自申請日起 3 個月內有效。':
    plan.until?'適用期間 '+plan.from.replaceAll('-','.')+' – '+plan.until.replaceAll('-','.'):'';
  const badge=id=>'<span class="tag '+id+'">'+accessPlans[id].badge+'</span>';
  const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+path+'</svg>';
  const pin=icon('<path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>');
  const clock=icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>');
  const chevron=icon('<path d="m6 9 6 6 6-6"/>');
  const route=host?'':$('back').getAttribute('href');
  if(!host) $('date').textContent=guide.updated;
  for(const [label,ids] of [
    ['美國運通（台灣）',amexIds],['國泰世華（台灣）',['cathayuf','cathayeva']],['Visa',['visa','vca','vac']],['Mastercard',['mc']],
    ['JCB',['jp','lk','jcbuf']],['Diners Club 大來',['dc','dcjp']],
    ['銀聯 UnionPay',['uhk','uprestige','ukr']],['貴賓室會籍',['pp','dp']]
  ]){
    const group=document.createElement('optgroup');
    group.label=label;
    for(const id of ids) group.append(new Option(accessPlans[id].label,id));
    program.append(group);
  }
  for(const [label,codes] of Object.entries(guide.regions)){
    const group=document.createElement('optgroup');
    group.label=label;
    for(const id of codes) group.append(new Option(id+' · '+guide.airports[id][0],id));
    airport.append(group);
  }
  function selectAirport(value){
    if(value&&!/^[A-Z]{3}$/.test(value)) value='';
    for(const opt of [...airport.options]) if(opt.dataset.missing) opt.remove();
    if(value&&!Object.hasOwn(guide.airports,value)){
      const opt=new Option(value,value);
      opt.dataset.missing='1';
      airport.add(opt);
    }
    airport.value=value;
  }
  selectAirport(code);
  const requested=!host||params.get('view')==='cards'?params.get('program'):null;
  if(Object.hasOwn(accessPlans,requested)) program.value=requested;
  const terminals=()=>{
    const labels=[...new Set([...guide.rooms,...guide.pending,...guide.amexNotices].filter(r=>r.code===airport.value).flatMap(r=>r.terminals||[r.terminal]))];
    return labels.every(t=>/^T[0-9]+[A-Z]?$/.test(t))?labels.sort((a,b)=>a.localeCompare(b,'en',{numeric:true})):labels;
  };
  const deepTerminal=!host||params.get('view')==='cards'?params.get('terminal'):null;
  let terminal=terminals().includes(deepTerminal)?deepTerminal:'';
  $('helptext').innerHTML='<p>請先在發卡行 App 或官網查「機場貴賓室」。若權益寫的是 Priority Pass 或龍騰，請用該會籍查詢。僅憑 Visa 或 Mastercard 標誌無法判定入場資格。</p>'+
    '<p>請選擇發卡地及適用方案。Visa 台灣商務卡 U.First、加拿大發卡的 Visa Airport Companion 及南美專屬館各有適用條件。使用 LoungeKey 也請依卡別選擇方案。</p>'+
    '<p>美國運通、JCB 適用台灣發卡條款。大來與銀聯的權益依發卡地而異。</p>'+
    '<div class="links">'+link('at.1','美國運通')+link('jcb.0','JCB 台灣')+link('m1.0','Mastercard 常見問題')+link('vc6.1','Visa 台灣')+link('visa.tw','Visa 商務卡')+link('vac.ca.list','Visa 加拿大名錄')+link('vac.br','Visa 巴西')+link('diners.global','Diners Club')+link('up.hk','銀聯港澳')+link('up.kr','銀聯韓國')+link('dpgen.0','龍騰常見問題')+'</div>';
  const axLinks=keys=>keys.map(key=>link(key,sources[key]||'館別資訊')).join(' ');
  const countNetwork=(...nets)=>guide.rooms.filter(r=>nets.includes(r.amexNetwork)).length;
  const core=countNetwork('centurion','local','australia'), sideCount=countNetwork('sidecar');
  const evaCount=id=>guide.rooms.filter(r=>r.amexNetwork==='eva'&&r.methods[id]).length;
  const axTotals=()=>'<div class="axTotals"><h3>全球權益與本站收錄範圍</h3>'+
    '<p>台灣美運列黑卡與一般簽帳白金全球逾 1,550 間，長榮簽帳白金逾 1,500 間。<strong>全球館數已包含 Priority Pass（PP）。</strong></p>'+
    '<p>PP 需另行申請。兩種入場方式可能適用同一間館，本站按實體館別計數，每館只算一次。</p>'+
    '<div class="links">'+axLinks(['ax.twglobal','ax.platinum','ax.evaglobal'])+'</div></div>'+
    '<div class="axTotals"><h3>黑卡主卡適用館別 · '+guide.rooms.filter(r=>r.methods.amexblack&&(!r.methods.amexblack.until||day<=r.methods.amexblack.until)).length+' 間</h3>'+
    '<p>一般館 '+core+' 間、Sidecar '+sideCount+' 間、墨西哥 '+countNetwork('mexico')+' 間、桃園長榮 '+guide.rooms.filter(r=>r.amexNetwork==='eva'&&r.methods.amexblack&&(!r.methods.amexblack.until||day<=r.methods.amexblack.until)).length+' 間、環亞 '+countNetwork('plaza')+' 間。桃園長榮黑卡禮遇'+evaBlackPeriod+'</p>'+
    '<p>長白收錄 '+evaCount('amexeva')+' 間長榮指定館（其中 The Star、The Club 本期至 2027/2/28，期滿須核對續約）。</p>'+
    '<p>2026.10.01 起，三張卡的漢莎航空貴賓室禮遇均已終止。'+link('ax.lhEnd','美運公告')+'</p></div>';
  // Use the same help slot for every issuer. The program select is the only card picker.
  const help=$('helptext').parentElement;
  const amexHelp=document.createElement('details');
  amexHelp.className='help axHelp';
  amexHelp.innerHTML='<summary>美運三卡入場與攜伴規定</summary>'+
    '<p class="axDate">台灣發卡 · 更新日期 '+esc(guide.amexUpdated)+'</p>'+
    '<div class="axTotalsWrap">'+axTotals()+'</div>'+amexComparison.map(([title,black,white,note,refs])=>{
      const evaOnly=refs.includes('ax.eva');
      return '<section class="axSection"><h3>'+esc(title)+'</h3>'+
        '<div class="axPair"><div><h4>Centurion 黑卡</h4><p>'+esc(black)+'</p></div>'+
        '<div><h4>'+(evaOnly?'一般簽帳白金':'一般及長榮簽帳白金')+'</h4><p>'+esc(white)+'</p></div></div>'+
        (note?'<p class="'+(evaOnly?'axEva':'axNote')+'">'+esc(note)+'</p>':'')+
        '<div class="links">'+axLinks(refs)+'</div></section>';
    }).join('');
  help.after(amexHelp);
  const pickPlan=()=>{
    const id=program.value;
    amexHelp.open=help.open=false;
    if(id==='pp'&&simplify(search.value)==='sidecar')search.value='';
    if(id==='pp'||amexIds.includes(id)){
      // A card-name search should not suppress another card's list after switching.
      search.value=search.value.trim().replace(/priority\s+pass/ig,'PriorityPass').replace(/(centurion|百夫長)\s+卡/ig,'$1卡').split(/\s+/).filter(w=>!isAmexWord(simplify(w))&&!['pp','prioritypass','新貴通'].includes(simplify(w))).join(' ');
    }
    render();
  };
  function amexInfo(room,ids){
    const lines=[];
    const platinum=ids.filter(id=>id==='amex'||id==='amexeva');
    for(const id of ids){
      if(id===platinum[1]) continue;
      const {lines:rules,sources:refs}=amexEntry(room,id);
      const method=entryMethod(room,id);
      const title=platinum.length===2 && id===platinum[0]?'一般及長榮簽帳白金卡':accessPlans[id].label;
      const roomLink=method.basis==='editorial'||refs.includes(method.source)?'':link(method.source,'館別資訊');
      const links=roomLink+axLinks(refs.filter(key=>!room.sources?.includes(key)));
      lines.push('<section class="method axMethod"><h4>'+esc(title)+'</h4>'+
        rules.map((text,i)=>'<p'+(i?'':' class="keyRule"')+'>'+esc(text)+'</p>').join('')+
        (links?'<div class="links">'+links+'</div>':'')+'</section>');
    }
    return lines.join('');
  }
  function methodInfo(room,id){
    const plan=planAt(id,day), method=room.methods[id];
    let text=plan.entry+unionPayTerms(id,day);
    if(plan.applyUntil&&day>plan.applyUntil) text='本期已停止申請。限持有未到期電子卡的本人，不能攜伴。每組自申請日起 3 個月內限用 1 次，未使用且仍在期限內可申請取消退款。台灣發行 U.First 卡不提供長榮與華航貴賓室。請備妥電子卡、護照及當日登機證。同日同機場再次入場須間隔 2 小時並另扣次數。';
    if(id==='dcjp'&&!method.excludesPremierGuest) text+='Premier 持卡人可免費攜伴 1 人。';
    const terms=method.terms||plan.terms;
    const more=method.source!==terms?link(method.source,'館別資訊'):'';
    return '<section class="method"><h4>'+plan.label+'</h4>'+
      (plan.until?'<small>'+validTime(plan)+'</small>':'')+
      '<p>'+(id==='jp'||id==='lk'?'限台灣發行的指定卡別。':'')+(method.rule?'<strong>'+esc(method.rule)+'</strong> ':'')+text+'</p>'+
      '<div class="links">'+more+link(terms,id==='pp'?'攜伴規則':id==='dp'||id==='mc'?'方案說明':'卡別條款')+'</div></section>';
  }
  function evaNotice(room,ids){
    const messages=[];
    if(ids.includes('amexblack'))messages.push(evaBlackAccess(room));
    if(ids.includes('amexeva')){
      const rule=room.methods.amexeva.rule?.split('。')[0]||'限長榮實際承運的國際線出發';
      messages.push('長榮簽帳白金卡'+rule+'。');
    }
    return messages.join('');
  }
  function card({room:r,methods}){
    const now=new Date(),schedule=loungeSchedule(r,now);
    const ax=amexIds.filter(id=>methods.includes(id));
    const standard=methods.filter(id=>!amexIds.includes(id));
    const windows=new Map();
    for(const id of methods){
      const hours=entryWindow(r,entryMethod(r,id),now);
      if(!hours) continue;
      if(!windows.has(hours)) windows.set(hours,new Set());
      const label=id!=='amexblack'&&amexIds.includes(id)&&ax.includes('amex')&&ax.includes('amexeva')?'美運一般及長榮簽帳白金':accessPlans[id].badge;
      windows.get(hours).add(label);
    }
    const windowRules=Array.from(windows,([hours,labels])=>
      '<div class="limit">'+esc([...labels].join('、'))+' 入場時段 '+esc(hours)+'</div>').join('');
    const notice=!ax.length?'':r.amexNetwork==='escape'?'須以美國發行的美運卡購票。':
      r.amexNetwork==='delta'?'限符合資格的達美航班及票種。':
      r.amexNetwork==='plaza'&&ax.includes('amexblack')?'符合資格的黑卡主卡本人可憑實體卡免費入場。':
      r.amexNetwork==='plaza'?'台灣簽帳白金直接入場限主卡本人免費。':
      r.amexNetwork==='eva'?evaNotice(r,ax):
      r.amexNetwork==='sidecar'?(ax.includes('amexblack')&&ax.length===1?'黑卡不適用白金的 90 分鐘限制。':'簽帳白金限起飛前 90 分鐘，含轉機。'):
      r.amexNetwork==='mexico'?'當地條款排除海外聯名卡。':'';
    return '<article><div class="name"><span class="terminal">'+esc(r.terminal)+'</span><h3>'+esc(r.name)+'</h3></div>'+
      '<p class="line">'+pin+esc(r.place)+'</p><p class="line">'+clock+esc(schedule.hours)+'</p>'+windowRules+
      (schedule.upcoming?'<p class="warning">特殊營業時間（當地時間）<br>'+schedule.upcoming.split('、').map(esc).join('<br>')+'</p>':'')+
      (r.warning&&(!r.alertUntil||day<=r.alertUntil)?'<p class="warning">'+esc(r.warning)+'</p>':'')+
      (notice?'<p class="axNotice">'+esc(notice)+'</p>':'')+
      '<div class="tags">'+[...ax,...standard].map(badge).join('')+'</div>'+
      '<details><summary>入場方式與攜伴規定'+chevron+'</summary><div class="more">'+
      (r.features?'<p><b>設施</b>　'+esc(r.features)+'</p>':'')+
      (r.note?'<p>'+esc(r.note)+'</p>':'')+
      (r.amexNetwork==='eva'&&['TPE','KHH'].includes(r.code)?'<p>'+esc(evaBoardingNotice)+'</p>':'')+
      (r.sources?'<div class="links">'+external(r.sources)+'</div>':'')+
      amexInfo(r,ax)+(ax.includes('amexblack')&&r.amexNetwork==='plaza'&&r.methods.pp&&!standard.includes('pp')?
        '<section class="method"><h4>另持 Priority Pass 入場</h4><p>須有有效 PP 會籍，免費次數及攜伴費依會籍而定。</p>'+
        '<p>PP 入場時段 '+esc(r.methods.pp.window||r.hours)+'。'+esc(r.methods.pp.rule)+'</p>'+link(r.methods.pp.source,'PP 入場規定')+'</section>':'')+
      standard.map(id=>methodInfo(r,id)).join('')+'</div></details></article>';
  }
  function taiwanOptions(rooms,expand){
    if(!rooms.length)return '';
    const overlap=rooms.filter(r=>r.methods.amexblack).length;
    const info=overlap?'其中 '+overlap+' 間環亞也列入黑卡主卡名單，館數不重複計算。'+
      (rooms.length>overlap?'東方宇逸請使用符合資格的 PP 會籍。':''):'請使用符合資格的 PP 會籍入場。';
    const items=rooms.map(r=>{
      const pp=r.methods.pp;
      const label=r.name.replace('環亞機場貴賓室 · ','環亞 ')+(r.aliases?.[0]?' '+r.aliases[0]:'');
      const schedule=loungeSchedule(r,new Date());
      const alert=(schedule.upcoming?'<p class="axAlert">特殊營業時間（當地時間）<br>'+schedule.upcoming.split('、').map(esc).join('<br>')+'</p>':'')+
        (r.warning&&(!r.alertUntil||day<=r.alertUntil)?'<p class="axAlert">'+esc(r.warning)+'</p>':'');
      return '<li><details><summary><span>'+esc(r.code+' '+r.terminal)+'</span>'+esc(label)+'</summary>'+
        '<div><p>'+esc(r.place)+'</p><p>PP 入場時段 '+esc(pp.window||schedule.hours)+'</p><p>'+esc(pp.rule)+'</p>'+
        (r.note?'<p>'+esc(r.note)+'</p>':'')+alert+link(pp.source,'PP 入場規定')+'</div></details></li>';
    }).join('');
    const other=rooms.some(r=>r.code==='TPE')&&rooms.some(r=>r.code==='TSA')?
      '<p class="axDining">'+link('ax.khhPP','高雄')+'、'+link('ax.rmqPP','台中')+' 的 PP 名錄僅列餐飲，不計入館數。</p>':'';
    return '<details class="axTaiwan"'+(expand?' open':'')+'><summary>台灣 · Priority Pass 可用館別（'+rooms.length+' 間）'+(rooms.length>overlap?'含東方宇逸':'')+'</summary>'+
      '<p>須出示有效 PP 會員證，適用館別、免費次數及攜伴費依個人會籍而定。</p>'+
      '<ul>'+items+'</ul><p>'+info+'</p><div class="links">'+link('ax.twglobal','台灣美運權益')+
      (overlap?link('ax.ppl','環亞合作名單'):'')+'</div>'+other+'</details>';
  }
  function noticeList(notices,expand){
    if(!notices.length)return '';
    return '<details class="axUpdates"'+(expand?' open':'')+'><summary>籌備、暫停與其他限制 · '+notices.length+' 則</summary>'+
      notices.map(r=>'<div class="axUpdate"><span>'+esc(r.status)+'</span><b>'+esc(r.code+' '+guide.airports[r.code][0]+' · '+r.terminal)+'</b><h4>'+esc(r.name)+'</h4><p>'+esc(r.reason)+'</p><div class="links">'+axLinks(r.sources)+'</div></div>').join('')+'</details>';
  }
  function render(){
    day=today();
    amexHelp.querySelector('.axTotalsWrap').innerHTML=axTotals();
    scheduleDays=localDays();
    const ap=airport.value, id=program.value, plan=planAt(id,day), query=search.value;
    help.hidden=amexIds.includes(id);
    amexHelp.hidden=!help.hidden;
    const visa=['visa','vca','vac'].includes(id)||/visa|威士|ufirst|^vac$/i.test(simplify(query));
    const options=terminals();
    $('facets').hidden=options.length<2;
    $('facets').innerHTML=options.length<2?'':['',...options].map(t=>'<button type="button" data-terminal="'+esc(t)+'" aria-pressed="'+(t===terminal)+'">'+esc(t||'全部航廈')+'</button>').join('');
    for(const opt of program.options) if(opt.value){
      const p=accessPlans[opt.value];
      const label=p.label+(currentPlan(opt.value,day)?'':'（非適用期間）');
      if(opt.text!==label) opt.text=label;
    }
    // Mirror the actual option after date-specific labels, deep links and resets.
    for(const field of [airport,program]){
      field.nextElementSibling.textContent=field.selectedOptions[0]?.text||'';
    }
    const expired=id&&!currentPlan(id,day);
    const sideQuery=roomWords(query).some(w=>['sidecar','小型館','小型貴賓室','迷你館','迷你貴賓室'].includes(w));
    const sideTip='Sidecar 提供桌邊送餐，適合短暫停留。LAS 已開幕，CLT 尚在籌備。';
    const tip=sideQuery&&amexIds.includes(id)?sideTip:
      id==='uprestige'&&day>='2027-02-01'?'限港澳發行的銀聯 Diamond Prestige 主卡本人。2027.02.01–06.30 每卡另有 5 次免費額度，同行者另付費。':plan?.tip;
    $('guide').innerHTML=plan?'<p>'+(expired?(plan.from&&day<plan.from?'本期權益將於 '+plan.from.replaceAll('-','.')+' 起適用。'+tip:'本期權益已不在適用期間，請查閱最新公告。'):plan.applyUntil&&day>plan.applyUntil?'請依簡訊及電子卡顯示的期限確認可用日期。':tip)+
      (plan.until?' <b>'+validTime(plan)+'</b>':'')+' '+(id==='vac'?link('vipVisa','聖保羅條款')+' '+link('vipEze','布宜諾斯艾利斯條款'):link(sideQuery&&amexIds.includes(id)?'ax.directory':id==='amexeva'?'ax.evatw':plan.terms,'官方說明'))+(id==='vca'?' '+link('vac.ca.list','查完整名錄'):'')+(id==='cathayuf'?' '+link('cu.eva.list','查據點及餐廳'):id==='jcbuf'?' '+link('jcb.uf.list','JCB 專屬據點（含餐廳）'):'')+(id==='pp'?' '+link('at.1','美國運通條款'):'')+'</p>':
      (visa?'<p>請依發卡地選擇方案。台灣商務卡適用 U.First，加拿大 VAC 以加拿大發行的指定卡為限。南美專屬館另有入場條件。</p>':
      '<p>時間以機場當地時間為準。免費次數、兒童與攜伴規定依卡別或會籍而異。</p>');
    const filters={airport:ap,program:id,terminal,query};
    const rows=findRooms(guide,filters,day);
    const {notices,taiwanPP}=amexRelated(guide,filters,day);
    const twOnly=taiwanPP.length>0&&!rows.length;
    const diningOnly=!rows.length&&['amexblack','pp'].includes(id)&&['KHH','RMQ'].includes(ap);
    const groups=new Map();
    for(const row of rows){
      const key=row.room.code;
      if(!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(row);
    }
    const changes=guide.pending.filter(r=>{
      if(!currentPlan(r.program,day)) return false;
      if((ap&&r.code!==ap)||(terminal&&r.terminal!==terminal)||(id&&id!==r.program)) return false;
      const words=query.trim().split(/\s+/).filter(Boolean).map(simplify);
      const location=[r.code,...guide.airports[r.code]].map(simplify);
      if(!ap&&!words.some(w=>location.includes(w))) return false;
      const plan=accessPlans[r.program];
      const terms=[...location,simplify(r.name),simplify(r.terminal),r.program,simplify(plan.label),...plan.aliases.split(' ').map(simplify)];
      return words.every(w=>terms.some(t=>t.includes(w)));
    });
    // A closure can affect several programmes at the same physical lounge.
    const byNotice=new Map();
    for(const r of changes){
      const key=[r.code,r.terminal,r.name,r.status,r.reason].join('|');
      const prev=byNotice.get(key);
      if(prev)prev.sources=[...new Set([...prev.sources,...r.sources])];
      else byNotice.set(key,{...r});
    }
    const pending=[...byNotice.values()];
    const tally=rows.length?groups.size+' 座機場 · '+rows.length+' 間貴賓室':'';
    $('count').textContent=twOnly?'PP 名錄 '+taiwanPP.length+' 間':
      diningOnly?'PP 僅列餐飲':[tally,notices.length?notices.length+' 則館別公告':'',pending.length?pending.length+' 項館別異動':''].filter(Boolean).join(' · ')||'0 間貴賓室';
    $('clear').disabled=!(ap||id||terminal||query);
    const lookup=diningOnly?'此機場的 Priority Pass 服務為 homee KITCHEN 餐飲。'+link(ap==='KHH'?'ax.khhPP':'ax.rmqPP','PP 機場名錄'):
      id==='amexblack'?'可更換機場或航廈。另持 Priority Pass 者可切換會籍查詢。':expired?'請改選其他入場方案，或查看發卡行最新條款。':visa?'請依發卡地與卡別選擇 Visa 方案，或查詢下方完整名錄。':ap&&!Object.hasOwn(guide.airports,ap)?'可改選其他機場或查看航空公司貴賓室。':'可更換方案或航廈，並向發卡行查詢其他可用據點。';
    const empty=diningOnly?'此機場的 PP 項目為餐飲服務':ap&&!Object.hasOwn(guide.airports,ap)?esc(ap)+' 沒有符合條件的館別':expired?'這期權益目前不適用':'沒有符合條件的館別';
    let html=rows.length||notices.length||taiwanPP.length?'':'<section class="empty"><h2>'+empty+'</h2><p>'+lookup+(visa?' '+link('visa.list','U.First 名錄')+' '+link('vac.ca.list','Visa 加拿大名錄')+' '+link('vac.br','Visa 巴西'):'')+'</p><button id="all" type="button">'+(ap&&Object.hasOwn(guide.airports,ap)?'查看此機場全部館別':'查看全部館別')+'</button></section>';
    html+=taiwanOptions(taiwanPP,twOnly);
    const updates=noticeList(notices,!!ap||!rows.length||notices.length===1);
    if(notices.length!==1||!rows.length)html+=updates;
    for(const [key,items] of groups){
      html+='<section class="group"><h2><span>'+key+'</span>'+guide.airports[key][0]+'<small>'+items.length+' 間</small></h2><div class="grid">'+items.map(card).join('')+'</div></section>';
    }
    if(notices.length===1&&rows.length)html+=updates;
    for(const r of pending){
      html+='<aside><b>'+esc(r.status||'館別公告')+'　'+esc(r.code)+' '+esc(r.terminal)+' '+esc(r.name)+'</b><p>'+esc(r.reason)+'</p><div class="links">'+external(r.sources)+'</div></aside>';
    }
    $('list').innerHTML=html;
    if(host) host.change({airport:ap,program:id,terminal,query,count:rows.length,notices:notices.length,ppCount:twOnly?taiwanPP.length:0,diningOnly});
    else $('back').setAttribute('href',route+(ap?'&airport='+encodeURIComponent(ap):''));
    if(!host&&/^https?:$/.test(location.protocol)){
      const share=new URLSearchParams();
      if(ap) share.set('airport',ap);
      if(id) share.set('program',id);
      if(terminal) share.set('terminal',terminal);
      // Never copy arbitrary search text to a URL.
      const next=location.pathname+(share.size?'?'+share:'')+location.hash;
      if(next!==location.pathname+location.search+location.hash) history.replaceState(null,'',next);
    }
  }
  function reset(keepAirport=false){
    if(!keepAirport||!Object.hasOwn(guide.airports,airport.value)) selectAirport('');
    program.value=search.value=terminal='';
    amexHelp.open=help.open=false;
    render();
    program.focus();
  }
  function removeLocationTerm(){
    const word=simplify(search.value);
    if(word&&Object.entries(guide.airports).some(([id,[name]])=>simplify(id)===word||simplify(name)===word))search.value='';
  }
  airport.addEventListener('change',()=>{terminal='';removeLocationTerm();render()});
  program.addEventListener('change',pickPlan);
  if(!host) search.addEventListener('input',render);
  $('clear').addEventListener('click',()=>reset());
  $('list').addEventListener('click',e=>{if(e.target.id==='all') reset(true)});
  $('facets').addEventListener('click',e=>{
    const target=e.target.closest('button');
    if(!target) return;
    terminal=target.dataset.terminal;
    render();
    $('facets').querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  });
  const refresh=()=>{if((!host||host.visible())&&(today()!==day||localDays()!==scheduleDays)) render()};
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('pageshow',refresh);
  window.setInterval(refresh,60000);
  render();
  return {
    show(value){
      if(value!==airport.value){selectAirport(value);terminal='';removeLocationTerm()}
      render();
    },
    render,
    clearQuery(){search.value='';render()}
  };
}
if(typeof document!=='undefined'&&document.body?.hasAttribute?.('data-card-guide')) startGuide(cardLoungeGuide);
