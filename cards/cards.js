'use strict';
// Eligibility comes from a verified room entry, never its name or another issuer's network.
const amexIds=['amexblack','amex','amexeva'];
const amexProof='請備妥有效實體卡、當日同名登機證及護照或政府核發的身分證件。';
const accessPlans = {
  amexblack: {
    label:'美國運通 Centurion 卡（黑卡）',badge:'Centurion 黑卡',terms:'at.1',
    aliases:'amex american express centurioncard centurion卡 黑卡 美運黑卡 美國運通黑卡 百夫長卡',
    tip:'全球逾 1,550 間已包含 Priority Pass（PP）。使用 PP 須先申辦會籍，並確認適用館別、免費次數及同行費用。',
    entry:amexProof
  },
  amex: {
    label:'美國運通簽帳白金卡',badge:'美運簽帳白金',terms:'at.1',
    aliases:'amex american express 大白 美運白金 美運簽帳白金卡 platinum 白金簽帳卡',
    tip:'直接出示卡片入場。環亞只限主卡本人免費。若持另行申辦的 Priority Pass，請切換會籍查詢。',
    entry:amexProof
  },
  amexeva: {
    label:'美國運通長榮航空簽帳白金卡',badge:'長榮簽帳白金',terms:'at.1',
    aliases:'amex american express eva evaair br platinum 長白 長榮白金卡 長榮簽帳白金卡 長榮聯名卡 長榮聯名白金卡 美運長榮 長榮航空白金卡',
    tip:'長榮自營館限持卡人搭乘長榮實際承運的國際線出發。桃園依艙等分館，高雄另有指定館。',
    entry:amexProof
  },
  visa: {
    label:'Visa 商務卡 · 台灣 U.First', badge:'Visa 台灣 U.First', terms:'visa.tw', aliases:'威士 visa商務無限卡 visa商務御璽卡 ufirst 台灣發卡',
    from:'2026-01-01', applyUntil:'2026-12-31', until:'2027-03-31',
    tip:'限台灣發行的 Visa 商務無限卡及商務御璽卡。線上申請每次 NT$399，每人每月最多 4 次，兩卡別每月共 300 人次。限本人。本頁先列台灣 6 間。',
    entry:'限台灣發行的 Visa 商務無限卡及商務御璽卡本人，不能攜伴。每次 NT$399，每人每月最多 4 次，兩卡別每月共 300 人次。線上申請後 24 小時內簡訊通知，1 個工作天後才可使用。每組電子卡限用 1 次，請備妥電子卡、護照及當日登機證。館方可限制停留 2 小時，同日同機場再次入場須間隔 2 小時並另扣次數。'
  },
  vca: {
    label:'Visa Airport Companion · 加拿大發卡', badge:'Visa 加拿大 VAC', terms:'vac.ca', aliases:'威士 vac 加拿大發行 visa加拿大 canada canadian',
    tip:'限加拿大發行的指定 Visa 卡。先在官網或 App 登記。免費額度依卡別及會員年度計算，可與同行者共用，部分卡別沒有免費額度。超額每人次 US$32，預約可能另收費。',
    entry:'限加拿大發行的指定 Visa 卡，須事先登記。請備妥當日登機證、App 或官網的會員 QR Code。每會員年度的免費次數依卡別而異，可與同行者共用。部分卡片僅有會籍，超額每人次 US$32。預約須本人到場，另核對預約費及同行人數。'
  },
  vac: {
    label:'Visa 專屬館 · 巴西與阿根廷', badge:'Visa 南美專屬館', terms:'vac.br', aliases:'威士 vac visaairportcompanion 南美',
    tip:'聖保羅 GRU 適用 Visa Infinite，布宜諾斯艾利斯 EZE 適用 Visa Signature。請依各館條款核對發卡地、入場方式及費用。',
    entry:'請備妥護照、同名登機證及該館要求的信用卡或入場碼。本人及同行者是否免費、可用次數與費用請依發卡行及 App 顯示確認。'
  },
  dc: {
    label:'Diners Club · 全球名錄', badge:'大來全球', terms:'diners.global', aliases:'大來 大來卡 dinersclub international dci 大来',
    tip:'大來國際名錄選列。各地發卡機構的參與方式不同，請先向發卡機構確認可用館別、免費次數、同行費用及所需憑證。',
    entry:'先以 Diners Club Travel Tools 查看館別及入場時段，備妥大來卡、身分證件和當日登機證。免費額度及同行費另依發卡條款。若發卡機構要求使用 Priority Pass，請另查該會籍。'
  },
  dcjp: {
    label:'Diners Club · 日本發卡', badge:'大來日本發卡', terms:'diners.jp', aliases:'大來 大來卡 dinersclub ダイナースクラブ 大来 日本大來',
    tip:'限日本發行的指定大來卡，收錄日本境內機場。持卡人本人不限次，家族卡須各自出示。Premier 通常可免費攜伴 1 人，部分館別另有規定。Gold 請留意排除館別。',
    entry:'限日本發行的指定大來卡。本人不限次，主卡和家族卡各自出示實體卡及當日搭機證明。原則上限出發，抵達使用請先查館別條款。同行費用請刷大來卡。'
  },
  ukr: {
    label:'銀聯韓國 · 鑽石／白金卡', badge:'銀聯韓國', terms:'up.kr', aliases:'unionpay 銀聯卡 银联 韓國銀聯 鑽石卡 白金卡 diamond platinum',
    from:'2026-01-01', until:'2026-12-31',
    tip:'限韓國發行且已加入此服務的銀聯鑽石卡或白金卡。本人免費次數依發卡行，同行折扣須以指定卡付款。',
    entry:'限韓國發行的指定銀聯鑽石卡及白金卡。出示信用卡和當日機票供櫃檯核驗。請先向發卡行確認是否提供此服務及剩餘免費次數。'
  },
  uhk: {
    label:'銀聯港澳 · 鑽石／商務卡', badge:'銀聯港澳 LoungeKey', terms:'up.hk', aliases:'unionpay 銀聯卡 银联 香港 澳門 鑽石卡 商務卡 diamond business loungekey',
    from:'2026-04-30', until:'2027-10-19',
    tip:'港澳發行的銀聯鑽石卡或商務卡主卡，最近連續兩期帳單同卡合資格消費合計滿 HK$15,000，登記並上傳帳單獲核准後享 2 次，可與同行者共用，名額有限。請依送件日核對會籍期限。',
    entry:'限港澳發行的銀聯鑽石卡或商務卡主卡。同卡最近連續兩期帳單合資格消費滿 HK$15,000，消費至 2027.06.10，申請至 06.30。登記上傳帳單核准後限量 2 次，可與同行者共用。2026 年底前送件的會籍至 2027.04.19，2027 年上半年送件至 10.19。入場請指明 LoungeKey，出示會員憑證及登機證。超額或另付費攜伴每人次 US$35，2027.01.06 起 US$38。'
  },
  uprestige: {
    label:'銀聯港澳 · Diamond Prestige', badge:'銀聯港澳 Prestige', terms:'up.prestige', aliases:'unionpay 銀聯卡 银联 香港 澳門 鑽石卡 鑽石prestige loungekey',
    from:'2026-05-22', until:'2026-12-31',
    tip:'限港澳發行的銀聯 Diamond Prestige 主卡。免事前登記，活動期間每卡最多免費 10 次，名額有限。請先確認同行者扣次及收費方式。',
    entry:'限港澳發行的銀聯 Diamond Prestige 主卡。免事前登記，請指明 LoungeKey，出示登機證並刷實體卡驗證。活動期間每卡限量免費 10 次，超額每人次 US$35。同行者須一起登記，簽名前請核對人數及收費。'
  },
  mc: {
    label:'Mastercard · LoungeKey',badge:'Mastercard LoungeKey',terms:'m1.0',aliases:'萬事達 萬事達卡 mastercard airport experiences mc mae',
    tip:'請先確認卡片已加入 Mastercard Airport Experiences，並登入查看可用館別、剩餘次數及攜伴費用。',
    entry:'入場時指定使用 LoungeKey，出示合資格的 Mastercard 或該館接受的數位入場碼及登機證。本人和同行者都可能按次收費，請核對登記人數。'
  },
  pp: {
    label:'Priority Pass', badge:'Priority Pass', terms:'ppg.3', aliases:'pp pp卡 新貴通',
    tip:'先確認發卡行是否要求申請或啟用會籍。免費次數、攜伴費和據點依方案而異。台灣美運一般與長榮簽帳白金的主卡及最多 2 位附卡會員須提前 14 個工作天各自申請。限本人免費，攜伴自費，不含餐廳抵用及外帶餐盒。',
    entry:'出示該館接受的 Priority Pass 憑證和當日登機證。攜伴上限與免費名額分開計算，請在登記前核對同行人數及費用。'
  },
  dp: {
    label:'龍騰出行 DragonPass', badge:'龍騰出行', terms:'dpgen.0', aliases:'dp 龍騰卡',
    tip:'確認發卡行配發的龍騰會籍或使用券仍有效，於 App 查詢可用館別、點數及攜伴費。',
    entry:'出示龍騰電子會員卡或指定憑證、登機證及護照。攜伴可能另扣點數或收費，請先確認同行人數與剩餘額度。'
  },
  jp: {
    label:'JCB 金卡以上 · 日本及夏威夷', badge:'JCB 指定館', terms:'jcb.0', aliases:'jcb gold 晶緻 極緻 白金',
    from:'2026-04-01', until:'2027-03-31',
    tip:'台灣發行的 JCB 金卡、白金卡、晶緻卡本人每期最多免費 6 次，極緻卡 8 次。同行者另計費。',
    entry:'金卡、白金卡、晶緻卡本人本期最多免費 6 次，極緻卡 8 次。出示 JCB 實體卡及同名機票或登機證。一張登機證限用出發或抵達其中一館。同行者及超額使用依各館定價，部分館別不接受超額付費入場。'
  },
  lk: {
    label:'JCB 白金以上 · LoungeKey', badge:'JCB LoungeKey', terms:'jcb.0', aliases:'lk 白金 晶緻 極緻',
    from:'2026-01-01', until:'2026-12-31',
    tip:'台灣發行的 JCB 白金卡、晶緻卡本人每卡每年最多免費 2 次，極緻卡 8 次。僅適用日本及夏威夷以外的 JCB 指定館。超額或攜伴每人每次 35 美元，兒童費用依館別。',
    entry:'白金卡、晶緻卡本人每卡每年最多免費 2 次，極緻卡 8 次。出發及轉機分次計算。指定使用 LoungeKey，出示 JCB 卡及同名登機證。免費入場驗卡時預授權 1 美元，後續退回。超額或攜伴每人每次 35 美元，兒童依館別。核對同行人數時請扣除持卡人。'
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
const plazaBlack='依公開資料推定，台灣黑卡主卡本人可憑實體卡免費入場，無須出示 PP。';
const plazaLimits='台灣美運未逐館列明黑卡條款，附卡、攜伴及兒童待遇請先向黑卡會員服務確認。';
const plazaRefs=['ax.twglobal','ax.ppl','at.1','ax.rankTW','ax.reportTW'];
const escapeCheck='台灣條款列本人及最多 2 位同行者免費。美國館方另要求以美國發行的美運卡訂購機票，持台灣卡請先向館方確認。';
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
      if(black) lines=[blackGuests,side?'美運全球常見問題明列 90 分鐘限制僅適用白金及 Delta Reserve。台灣白金館別頁用語較廣，提早抵達請向館方確認。':'黑卡攜伴與入場時間依館方黑卡規則辦理。'];
      else lines=[platinumGuests,side?'含轉機在內，只能在起飛前 90 分鐘內進入 Sidecar。':'出發限預定起飛前 3 小時，同日轉機限下一班起飛前 5 小時內。無法使用黑卡專屬區。'];
      lines.push('未滿 18 歲須由家長或監護人陪同。');
      sources=['ax.centurion',...(side?['ax.directory']:[]),...common];
      break;
    }
    case 'mexico': {
      lines=['墨西哥館方接受享有 Centurion Lounge 權益的海外非聯名卡。附卡、同行者名額與餐飲收費請按當地條款確認。'];
      if(!black) lines.push('台灣簽帳白金入場時限為起飛前 3 小時，同日轉機為下一班起飛前 5 小時。');
      sources=['ax.mexRules','ax.directory',...common];
      break;
    }
    case 'local': {
      lines=[black?'黑卡本人可入場。':'主卡及附屬卡可入場。台灣條款列出發前 3 小時、同日轉機前 5 小時。','國際館有獨立攜伴規範，請先核對免費人數、子女年齡及收費。'];
      sources=['ax.directory',...common];
      break;
    }
    case 'australia':
      lines=black?['本人免費。澳洲館方列最多 2 位賓客，另可攜持卡人 17 歲以下子女。']:
        [platinumGuests,'台灣條款列出發前 3 小時、轉機前 5 小時。澳洲館方另列持卡人 17 歲以下子女，台灣卡能否額外攜帶請先確認。'];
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
      lines=['主卡、附屬卡限當日搭乘達美或 Delta Connection 實際營運航班。基本經濟艙（含 E 艙）不適用，酬賓機票等可能受限。','起飛前 3 小時內入場，達美轉機可在轉機期間使用。同班機賓客須用這張卡付費，費用依館方。','限年滿 18 歲。自助酒吧館未滿 21 歲須由成年監護人陪同。此權益不含 Delta One Lounge。'];
      sources=[...common,'ax.delta'];
      break;
    case 'escape':
      lines=[escapeCheck,'未滿 2 歲兒童由成人陪同可免費入場。鳳凰城同日不得以美運卡同時使用 Escape 與 Centurion Lounge。'];
      sources=[...common,'ax.escape'];
      break;
    case 'eva':
      lines=[evaOnly];
      sources=['ax.evatw','ax.eva'];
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
  ['Sidecar 小型貴賓室','LAS 可免費帶 2 位賓客，或帶配偶／同居伴侶及未滿 18 歲子女。美運全球常見問題說明黑卡不受白金的 90 分鐘限制。','LAS 主、附卡各可免費帶 1 位同班機旅客。起飛前 90 分鐘內才能進入，轉機亦同。','LAS 拉斯維加斯 D 指廊已營業，供應小盤料理與飲品。CLT 夏洛特 A 指廊預計 2027 年開幕，規則待公告。',['ax.directory','ax.centurion','at.1','ax.growth']],
  ['澳洲、印度與阿根廷','雪梨、墨爾本列 2 位賓客及持卡人 17 歲以下子女。德里與布宜諾斯艾利斯請另核攜伴規則。','澳洲館方另列子女規定。台灣卡能否額外攜帶請先確認。德里與布宜諾斯艾利斯請另核攜伴規則。','孟買 T2 國內線館暫停營業。美運公告黑卡改至 Coco Club，白金改至 Adani Lounge。',['ax.australia','ax.bomClosed','ax.directory']],
  ['墨西哥與斯德哥爾摩','墨西哥接受有此權益的海外非聯名卡。斯德哥爾摩須另核 Access Card 資格。','一般白金可查墨西哥館。斯德哥爾摩須另核 Access Card 資格。','長白另行確認。台灣長榮卡介紹列出墨西哥及瑞典，當地條款另有聯名卡限制，兩地均不計入長白直接入場館數。',['ax.evaglobal','ax.mexRules','ax.arnLocal','ax.arnPlat']],
  ['環亞 Plaza Premium',plazaBlack+plazaLimits,'直接憑卡限主卡本人免費。附卡、同行者自費，幼兒依館別。不含外帶餐盒。','黑卡依台灣美運合作網絡、環亞館別名錄、卡優資料及 2024 年台灣黑卡權益紀錄交叉查核。',plazaRefs],
  ['Priority Pass','全球網絡包含 PP，須另行登錄。請向黑卡會員服務確認會籍、次數及同行費。',ppTW,'PP 名錄與美運直接入場名錄有重疊，同一館只計一次。攜伴上限與免費名額分開計算。',['ax.platinum','at.1']],
  ['Delta Sky Club','達美條款明列美國發行的指定 Centurion 卡。台灣黑卡請先核對資格及入場時間。','主、附卡搭當日達美或 Delta Connection 營運航班，基本經濟艙除外。同班機賓客另付費。','美國發行白金卡的 10 次額度不直接套用台灣卡。此權益不含 Delta One Lounge。',['ax.delta','at.1','ax.twglobal']],
  ['Escape Lounges · 美國','館方列本人與最多 2 位賓客，另有美國發卡購票條件。台灣黑卡請先確認。',escapeCheck,'不適用於澳洲布里斯本 Escape。',['ax.escape','at.1']],
  ['長榮航空自營貴賓室','黑卡未列此聯名卡禮遇。','一般簽帳白金不含此禮遇。','限長榮聯名卡。'+evaOnly+'桃園經濟艙用 The Club、豪經艙用 The Star。購買且搭乘商務艙級別可用 The Garden，排除 I 艙酬賓票、Z 艙升等及非自願升等。高雄另有指定館。',['ax.eva','ax.evatw']]
];

function currentPlan(id,day){
  const plan=accessPlans[id];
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
  return query.trim().replace(/priority\s+pass/ig,'PriorityPass').replace(/(centurion|百夫長)\s+卡/ig,'$1卡').replace(/side[\s-]+car/ig,'Sidecar').split(/\s+/).filter(Boolean).map(simplify);
}
function roomMatches(guide,room,words,id){
  const common=[room.code,...guide.airports[room.code],room.terminal,room.name,room.place||'',room.features||'',room.note||''];
  if(room.aliases) common.push(...room.aliases);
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
    if(/^(?:jcb)?(?:白金|晶緻|極緻)卡?$/.test(word) && (word.startsWith('jcb')||id==='jp'||id==='lk')) return id==='jp'||id==='lk';
    if(room.code==='TPE'&&/^(?:zone)?(?:a1?|c|d)(?:區)?$/.test(word)){
      const zone=word.replace(/^zone/,'').replace(/區$/,'');
      return room.aliases?.some(v=>simplify(v)==='zone'+zone)||false;
    }
    if(id==='vac'&&['infinite','無限','無限卡','visa無限卡','visainfinite'].includes(word)) return room.code==='GRU';
    if(id==='vac'&&['signature','御璽','御璽卡','visa御璽卡','visasignature'].includes(word)) return room.code==='EZE';
    if(word==='jcb') return id==='jp'||id==='lk';
    if(word==='lk'||word==='loungekey') return ['lk','mc','uhk','uprestige'].includes(id);
    if(['visa','威士','visa卡'].includes(word)) return ['visa','vca','vac'].includes(id);
    if(['vac','visaairportcompanion'].includes(word)) return id==='vca'||id==='vac';
    if(['ufirst','visa商務卡'].includes(word)) return id==='visa';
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
const axChecks={
  delta:['Delta Sky Club','達美細則明列美國發行的指定 Centurion 卡。台灣黑卡能否使用、攜伴費及入場時限，須另向美運確認。請勿套用美國卡的 3 小時豁免。',['ax.delta','at.1']],
  escape:['Escape Lounges','館方列 Centurion 本人與最多 2 位賓客免費，另要求用美國發行的美運卡訂票。僅持台灣黑卡無法證明符合購票條件。',['ax.escape','ax.phoenix','ax.phxtime']],
  mexico:['墨西哥 Centurion Lounge','台灣長榮卡介紹列墨西哥，當地條款排除海外聯名卡。出發前請先確認這張卡是否有例外。',['ax.mexRules','ax.evaglobal']]
};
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
function amexRelated(guide,{airport,program,terminal,query}){
  const words=roomWords(query);
  const result={checks:[],notices:[],taiwanPP:[]};
  if(program&&!amexIds.includes(program))return result;
  const atLocation=r=>(!airport||r.code===airport)&&(!terminal||r.terminal===terminal);
  const matches=(r,id,terms=words)=>atLocation(r)&&(!program||id===program)&&roomMatches(guide,r,terms,id);
  const {card,terms,ppWords,ppOnly,tw}=amexQuery(guide,airport,program,words);
  // A separate PP membership can cover lounges outside Amex's direct network.
  if(card==='amexblack'){
    result.taiwanPP=guide.rooms.filter(r=>tw.includes(r.code)&&r.methods.pp&&matches(r,card,ppWords));
  }
  if(card==='amexblack'||card==='amexeva'){
    result.checks=guide.rooms.filter(r=>!r.methods[card]&&
      (card==='amexblack'?r.centurionReview:r.amexNetwork==='mexico')&&
      (!ppOnly||r.methods.pp)&&matches(r,card,ppOnly?ppWords:terms));
  }
  if(!ppOnly&&(airport||program||words.length)) result.notices=guide.amexNotices.filter(r=>amexIds.some(id=>matches(r,id)));
  return result;
}
function findRooms(guide,filters,day){
  const words=roomWords(filters.query);
  const {byName,terms,ppWords,ppOnly}=amexQuery(guide,filters.airport,filters.program,words);
  const results=[];
  for(const room of guide.rooms){
    if(filters.airport && room.code!==filters.airport) continue;
    if(filters.terminal && room.terminal!==filters.terminal) continue;
    const methods=Object.keys(room.methods).filter(id=>currentPlan(id,day) && (!filters.program||id===filters.program));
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
function startGuide(guide, host=null){
  const root=host?host.root:document;
  const $=id=>root.getElementById(id);
  const airport=$('airport'), program=$('program'), search=host?host.search:$('search');
  const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'});
  const today=()=>date.format(new Date());
  let day=today();
  const params=new URLSearchParams(location.search);
  const code=host?host.airport:(params.get('airport')||'').toUpperCase();
  const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  const link=(key,label)=>{
    const url=sourceAddress(guide.links[key]);
    return url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' <span aria-hidden="true">↗</span></a>':'';
  };
  const sources={
    'ax.rankTW':'卡優・機場貴賓室比較','ax.reportTW':'台灣黑卡權益紀錄（2024）',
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
    'ax.eva':'長榮航空資格','ax.evatw':'長榮聯名卡條款','ax.platinum':'台灣美運旅遊權益','at.1':'台灣美運條款',
    'ax.taipei':'長榮桃園各館時間','ax.kaohsiung':'長榮高雄館時間','ax.phoenix':'鳳凰城機場','ax.phxtime':'美運館別公告',
    'ax.sydtime':'美運雪梨館','ax.amstime':'美運開館公告','ax.lasTime':'Sidecar 時間',
    ...Object.fromEntries(['hndDLtime','laxDLtime','sea1DLtime','sea11DLtime','hrMFM','hrCRK','hrYVR','hrYYZ'].map(k=>['ax.'+k,'美運公告時段'])),
    'hkg.rhythms':'環亞官網','hkg.autus':'香港航空','sk.icn':'環亞官網','mat.gold':'Walkerhill 官網','jewelSG':'星耀樟宜',
    'jp69':'IASS 官網','ckczs.1':'館別位置（Orico）','hg35.3':'環亞官網','ops.0':'環亞官網','ax.3':'美國運通','nar.0':'IASS 官網','klp.0':'飯店官網',
    'dp.CDG':'龍騰出行','yul.op':'法國航空','LHRtime.0':'美國運通營業時間','LAXtime.1':'美國運通營業時間','JFKtime.0':'美國運通營業時間'
  };
  const external=keys=>keys.map(key=>link(key,sources[key]||'機場官網')).join(' ');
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
    ['美國運通（台灣）',amexIds],['Visa',['visa','vca','vac']],['Mastercard',['mc']],
    ['JCB',['jp','lk']],['Diners Club 大來',['dc','dcjp']],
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
      const opt=new Option(value+' · 尚未收錄',value);
      opt.dataset.missing='1';
      airport.add(opt);
    }
    airport.value=value;
  }
  selectAirport(code);
  const requested=!host||params.get('view')==='cards'?params.get('program'):null;
  if(Object.hasOwn(accessPlans,requested)) program.value=requested;
  const terminals=()=>[...new Set([...guide.rooms,...guide.pending,...guide.amexNotices].filter(r=>r.code===airport.value).map(r=>r.terminal))];
  const deepTerminal=!host||params.get('view')==='cards'?params.get('terminal'):null;
  let terminal=terminals().includes(deepTerminal)?deepTerminal:'';
  $('helptext').innerHTML='<p>請先在發卡行 App 或官網查「機場貴賓室」。若權益寫的是 Priority Pass 或龍騰，請用該會籍查詢。僅憑 Visa 或 Mastercard 標誌無法判定入場資格。</p>'+
    '<p>請先確認發卡地及方案名稱。Visa 台灣商務卡 U.First、加拿大發卡的 Visa Airport Companion 及南美專屬館各有適用條件。使用 LoungeKey 也請依卡別選擇方案。</p>'+
    '<p>美國運通、JCB 以台灣發卡條款為準。大來與銀聯請留意發卡地。這裡只列已核對的館別，未收錄仍可向發卡行查詢。</p>'+
    '<div class="links">'+link('at.1','美國運通')+link('jcb.0','JCB 台灣')+link('m1.0','Mastercard 常見問題')+link('vc6.1','Visa 台灣')+link('visa.tw','Visa 商務卡')+link('vac.ca.list','Visa 加拿大名錄')+link('vac.br','Visa 巴西')+link('diners.global','Diners Club')+link('up.hk','銀聯港澳')+link('up.kr','銀聯韓國')+link('dpgen.0','龍騰常見問題')+'</div>';
  const axLinks=keys=>keys.map(key=>link(key,sources[key]||'館別資訊')).join(' ');
  const axButtons=[['amexblack','Centurion 黑卡'],['amex','簽帳白金'],['amexeva','長榮白金']];
  const countNetwork=(...nets)=>guide.rooms.filter(r=>nets.includes(r.amexNetwork)).length;
  const core=countNetwork('centurion','local','australia'), sideCount=countNetwork('sidecar');
  const coming=guide.amexNotices.filter(r=>r.amexNetwork==='sidecar').length;
  const blackTotal=guide.rooms.filter(r=>r.methods.amexblack).length;
  const partners=guide.rooms.filter(r=>r.centurionReview);
  const dual=partners.filter(r=>r.methods.pp).length;
  const axTotals='<div class="axTotals"><h3>全球權益與本站收錄範圍</h3>'+
    '<p>台灣美運列黑卡與一般簽帳白金全球逾 1,550 間，長榮簽帳白金逾 1,500 間。<strong>全球館數已包含 Priority Pass（PP）。</strong></p>'+
    '<p>PP 需另行申請。兩種入場方式可能適用同一間館，本站按實體館別計數，每館只算一次。</p>'+
    '<div class="links">'+axLinks(['ax.twglobal','ax.platinum','ax.evaglobal'])+'</div></div>'+
    '<div class="axTotals"><h3>黑卡主卡直接入場名單 · '+blackTotal+' 間</h3>'+
    '<p>一般館 '+core+' 間、Sidecar '+sideCount+' 間、墨西哥 '+countNetwork('mexico')+' 間、環亞 '+countNetwork('plaza')+' 間。環亞資格依公開資料推定，附卡與攜伴待確認。</p>'+
    '<p>另有 '+partners.length+' 間黑卡資格待確認，未計入名單，其中 '+dual+' 間另收 PP。長白另有 '+countNetwork('eva')+' 間長榮指定館，墨西哥資格待確認。</p>'+
    '<p>2026.10.01 起，三張卡的漢莎航空貴賓室禮遇均已終止。'+link('ax.lhEnd','美運公告')+'</p></div>';
  const axPanel=document.createElement('section');
  axPanel.className='axPanel';
  axPanel.setAttribute('aria-label','台灣美國運通卡別與權益');
  axPanel.innerHTML='<div class="axTop"><span>美國運通 · 台灣發卡</span>'+
    '<span class="axDate">查核日 '+esc(guide.amexUpdated)+'</span></div>'+
    '<div class="axButtons" role="group" aria-label="依美國運通卡別查詢">'+axButtons.map(([key,label])=>
      '<button type="button" data-ax="'+key+'">'+label+'</button>').join('')+'</div>'+
    '<div class="axActions"><button type="button" class="axToggle" aria-expanded="false" aria-controls="axComparison">比較三張卡的入場與攜伴規定'+chevron+'</button>'+
    '<button type="button" class="axSide" aria-pressed="false">Sidecar 小型館 · '+sideCount+' 營業中／'+coming+' 籌備中</button>'+
    '<button type="button" data-ax="pp" class="axPP">查 Priority Pass 館別 →</button></div>'+
    '<div id="axComparison" hidden>'+axTotals+amexComparison.map(([title,black,white,note,refs])=>{
      const evaOnly=refs.includes('ax.eva');
      return '<section class="axSection"><h3>'+esc(title)+'</h3>'+
        '<div class="axPair"><div><h4>Centurion 黑卡</h4><p>'+esc(black)+'</p></div>'+
        '<div><h4>'+(evaOnly?'一般簽帳白金':'一般及長榮簽帳白金')+'</h4><p>'+esc(white)+'</p></div></div>'+
        (note?'<p class="'+(evaOnly?'axEva':'axNote')+'">'+esc(note)+'</p>':'')+
        '<div class="links">'+axLinks(refs)+'</div></section>';
    }).join('')+'</div>';
  $('guide').before(axPanel);
  const compareToggle=axPanel.querySelector('.axToggle');
  compareToggle.addEventListener('click',()=>{
    const content=$('axComparison');
    content.hidden=!content.hidden;
    compareToggle.setAttribute('aria-expanded',String(!content.hidden));
  });
  const sideButton=axPanel.querySelector('.axSide');
  sideButton.addEventListener('click',()=>{
    const clear=sideButton.getAttribute('aria-pressed')==='true';
    if(!clear){
      selectAirport('');
      terminal='';
      if(!amexIds.includes(program.value))program.value='';
      $('axComparison').hidden=true;
      compareToggle.setAttribute('aria-expanded','false');
    }
    search.value=clear?'':'Sidecar';
    render();
  });
  const pickPlan=id=>{
    program.value=id;
    if(id==='pp'&&simplify(search.value)==='sidecar')search.value='';
    if(id==='pp'||amexIds.includes(id)){
      // A card-name search should not suppress another card's list after switching.
      search.value=search.value.trim().replace(/priority\s+pass/ig,'PriorityPass').replace(/(centurion|百夫長)\s+卡/ig,'$1卡').split(/\s+/).filter(w=>!isAmexWord(simplify(w))&&!['pp','prioritypass','新貴通'].includes(simplify(w))).join(' ');
    }
    render();
  };
  for(const btn of axPanel.querySelectorAll('[data-ax]')){
    btn.addEventListener('click',()=>pickPlan(btn.dataset.ax));
  }
  function amexInfo(room,ids){
    const lines=[];
    const platinum=ids.filter(id=>id==='amex'||id==='amexeva');
    for(const id of ids){
      if(id===platinum[1]) continue;
      const {lines:rules,sources:refs}=amexEntry(room,id);
      const method=entryMethod(room,id);
      const title=platinum.length===2 && id===platinum[0]?'一般及長榮簽帳白金卡':accessPlans[id].label;
      const roomLink=refs.includes(method.source)?'':link(method.source,'館別資訊');
      lines.push('<section class="method axMethod"><h4>'+esc(title)+'</h4>'+
        rules.map((text,i)=>'<p'+(i?'':' class="keyRule"')+'>'+esc(text)+'</p>').join('')+
        '<div class="links">'+roomLink+axLinks(refs)+'</div></section>');
    }
    return lines.join('');
  }
  function methodInfo(room,id){
    const plan=accessPlans[id], method=room.methods[id];
    let text=plan.entry;
    if(plan.applyUntil&&day>plan.applyUntil) text='本期已停止申請。限持有未到期電子卡的本人，不能攜伴。每組限用 1 次，請備妥電子卡、護照及當日登機證。同日同機場再次入場須間隔 2 小時並另扣次數。';
    if(id==='dcjp'&&!method.excludesPremierGuest) text+='Premier 持卡人可免費攜伴 1 人。';
    const terms=method.terms||plan.terms;
    const more=method.source!==terms?link(method.source,'館別資訊'):'';
    return '<section class="method"><h4>'+plan.label+'</h4>'+
      (plan.until?'<small>'+validTime(plan)+'</small>':'')+
      '<p>'+(id==='jp'||id==='lk'?'限台灣發行的指定卡別。':'')+(method.rule?'<strong>'+esc(method.rule)+'</strong> ':'')+text+'</p>'+
      '<div class="links">'+more+link(terms,id==='pp'?'攜伴規則':id==='dp'||id==='mc'?'方案說明':'卡別條款')+'</div></section>';
  }
  function card({room:r,methods}){
    const ax=amexIds.filter(id=>methods.includes(id));
    const standard=methods.filter(id=>!amexIds.includes(id));
    const windowRules=[...new Set(methods.map(id=>{
      const window=entryMethod(r,id).window;
      if(!window) return '';
      const label=amexIds.includes(id)&&ax.length>1?'美運一般及長榮簽帳白金':accessPlans[id].badge;
      return '<div class="limit">'+label+' 入場時段 '+esc(window)+'</div>';
    }))].join('');
    const notice=!ax.length?'':r.amexNetwork==='escape'?'美運卡請先確認美國發卡購票條件。':
      r.amexNetwork==='delta'?'限符合資格的達美航班及票種。':
      r.amexNetwork==='plaza'&&ax.includes('amexblack')?'依公開資料推定，黑卡主卡本人可憑卡免費入場。附卡與攜伴待確認。':
      r.amexNetwork==='plaza'?'台灣簽帳白金直接入場限主卡本人免費。':
      r.amexNetwork==='eva'?(r.methods.amexeva.rule?.split('。')[0]||'限長榮實際承運的國際線出發')+'。':
      r.amexNetwork==='sidecar'?(ax.includes('amexblack')&&ax.length===1?'黑卡不適用白金的 90 分鐘限制。':'簽帳白金限起飛前 90 分鐘，含轉機。'):
      r.amexNetwork==='mexico'?'當地條款排除海外聯名卡，長白請先確認。':'';
    return '<article><div class="name"><span class="terminal">'+esc(r.terminal)+'</span><h3>'+esc(r.name)+'</h3></div>'+
      '<p class="line">'+pin+esc(r.place)+'</p><p class="line">'+clock+esc(r.hours)+'</p>'+windowRules+
      (r.warning&&(!r.alertUntil||day<=r.alertUntil)?'<p class="warning">'+esc(r.warning)+'</p>':'')+
      (notice?'<p class="axNotice">'+esc(notice)+'</p>':'')+
      '<div class="tags">'+[...ax,...standard].map(badge).join('')+'</div>'+
      '<details><summary>入場方式與攜伴規定'+chevron+'</summary><div class="more">'+
      (r.features?'<p><b>設施</b>　'+esc(r.features)+'</p>':'')+
      (r.note?'<p>'+esc(r.note)+'</p>':'')+
      (r.sources?'<div class="links">'+external(r.sources)+'</div>':'')+
      amexInfo(r,ax)+(ax.includes('amexblack')&&r.amexNetwork==='plaza'&&r.methods.pp&&!standard.includes('pp')?
        '<section class="method"><h4>另持 Priority Pass 入場</h4><p>須有有效 PP 會籍，免費次數及攜伴費依會籍而定。</p>'+
        '<p>PP 名錄時段 '+esc(r.methods.pp.window||r.hours)+'。'+esc(r.methods.pp.rule)+'</p>'+link(r.methods.pp.source,'PP 入場規定')+'</section>':'')+
      standard.map(id=>methodInfo(r,id)).join('')+'</div></details></article>';
  }
  function checkedRoom(r){
    const name=r.code+' · '+r.terminal+'　'+r.name;
    const review=r.centurionReview;
    if(!review)return '<li>'+link(r.methods.amex.source,name)+'<small>'+esc(r.place)+'</small></li>';
    const pp=r.methods.pp;
    const ppTag=pp?'<span class="axPPok">另收 PP</span>':r.amexNetwork==='escape'?
      '<span class="axPPno">此館不收 PP</span>':'<span class="axPPno">PP 未列此館</span>';
    const hours=pp?.window||r.hours;
    const route=pp?'<div class="axAlt"><b>PP 名錄</b> · '+esc(hours)+
      '<p>'+esc(pp.rule)+'</p>'+link(pp.source,'PP 館別條款')+'</div>':'';
    const extra=review.source?' '+link(review.source,sources[review.source]):'';
    return '<li><div class="axCheckedName"><b>'+esc(name)+'</b>'+ppTag+'</div>'+
      '<small>'+esc(r.place)+(pp?'':' · '+esc(hours))+'</small><p>'+esc(review.note)+'</p>'+
      (r.warning&&(!r.alertUntil||day<=r.alertUntil)&&!['ax.jade','ax.crest'].includes(review.source)?'<small>'+esc(r.warning)+'</small>':'')+
      '<div class="links">'+link(r.methods.amex.source,'美運館別位置')+extra+'</div>'+route+'</li>';
  }
  function taiwanOptions(rooms,expand){
    if(!rooms.length)return '';
    const overlap=rooms.filter(r=>r.methods.amexblack).length;
    const info=overlap?'其中 '+overlap+' 間環亞也列入黑卡主卡名單，館數不重複計算。'+
      (rooms.length>overlap?'東方宇逸請使用符合資格的 PP 會籍。':''):'本站僅查到此館接受 PP，未確認可直接出示台灣黑卡。';
    const items=rooms.map(r=>{
      const pp=r.methods.pp;
      const label=r.name.replace('環亞機場貴賓室 · ','環亞 ')+(r.aliases?.[0]?' '+r.aliases[0]:'');
      const alert=r.warning&&(!r.alertUntil||day<=r.alertUntil)?'<p class="axAlert">'+esc(r.warning)+'</p>':'';
      return '<li><details><summary><span>'+esc(r.code+' '+r.terminal)+'</span>'+esc(label)+'</summary>'+
        '<div><p>'+esc(r.place)+'</p><p>PP 名錄時段 '+esc(pp.window||r.hours)+'</p><p>'+esc(pp.rule)+'</p>'+
        (r.note?'<p>'+esc(r.note)+'</p>':'')+alert+link(pp.source,'PP 入場規定')+'</div></details></li>';
    }).join('');
    const other=rooms.some(r=>r.code==='TPE')&&rooms.some(r=>r.code==='TSA')?
      '<p class="axDining">'+link('ax.khhPP','高雄')+'、'+link('ax.rmqPP','台中')+' 的 PP 名錄僅列餐飲，不計入館數。</p>':'';
    return '<details class="axTaiwan"'+(expand?' open':'')+'><summary>台灣 · Priority Pass 可用館別（'+rooms.length+' 間）'+(rooms.length>overlap?'含東方宇逸':'')+'</summary>'+
      '<p>須出示有效 PP 會員證，適用館別、免費次數及攜伴費依個人會籍而定。</p>'+
      '<ul>'+items+'</ul><p>'+info+'</p><div class="links">'+link('ax.twglobal','台灣美運權益')+
      (overlap?link('ax.ppl','環亞合作名單'):'')+'</div>'+other+'</details>';
  }
  function checkList(checks,expand){
    if(!checks.length)return '';
    const black=!!checks[0].centurionReview;
    const ppCount=checks.filter(r=>r.methods.pp).length;
    const label=black?'黑卡直接入場待確認 · '+checks.length+' 間'+(ppCount?'，其中 '+ppCount+' 間另收 PP':''):
      '長榮簽帳白金 · '+checks.length+' 間待確認';
    const blocks=Object.entries(axChecks).map(([network,[title,reason,refs]])=>{
      const rooms=checks.filter(r=>r.amexNetwork===network);
      if(!rooms.length)return '';
      return '<section><h4>'+esc(title)+' · '+rooms.length+' 間</h4><p>'+esc(reason)+'</p><div class="links">'+axLinks(refs)+'</div><ul>'+
        rooms.map(checkedRoom).join('')+'</ul></section>';
    }).join('');
    const info=black?'台灣黑卡直接入場資格須另核對。標示「另收 PP」的館接受合資格的 PP 會籍，免費次數與攜伴費依個人方案而定。 '+link('ax.twglobal','美運合作網絡'):
      '下列連結供核對館名與位置，長榮聯名卡資格仍待確認。';
    return '<details class="axChecks"'+(expand?' open':'')+'><summary>'+label+'</summary><p>'+info+'</p>'+blocks+'</details>';
  }
  function noticeList(notices,expand){
    if(!notices.length)return '';
    return '<details class="axUpdates"'+(expand?' open':'')+'><summary>籌備、暫停與其他限制 · '+notices.length+' 則</summary>'+
      notices.map(r=>'<div class="axUpdate"><span>'+esc(r.status)+'</span><b>'+esc(r.code+' '+guide.airports[r.code][0]+' · '+r.terminal)+'</b><h4>'+esc(r.name)+'</h4><p>'+esc(r.reason)+'</p><div class="links">'+axLinks(r.sources)+'</div></div>').join('')+'</details>';
  }
  function render(){
    day=today();
    const ap=airport.value, id=program.value, plan=accessPlans[id], query=search.value;
    axPanel.hidden=!!id&&!amexIds.includes(id)&&id!=='pp';
    for(const btn of axPanel.querySelectorAll('.axButtons button')) btn.setAttribute('aria-pressed',String(id===btn.dataset.ax));
    axPanel.querySelector('.axPP').hidden=id==='pp';
    sideButton.hidden=id==='pp';
    sideButton.setAttribute('aria-pressed',String(simplify(query)==='sidecar'&&!ap&&!terminal));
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
    const tip=sideQuery&&amexIds.includes(id)?sideTip:plan?.tip;
    $('guide').innerHTML=plan?'<p>'+(expired?'本期權益已不在適用期間，請查閱最新公告。':plan.applyUntil&&day>plan.applyUntil?'請依簡訊及電子卡顯示的期限確認可用日期。':tip)+
      (plan.until?' <b>'+validTime(plan)+'</b>':'')+' '+(id==='vac'?link('vipVisa','聖保羅條款')+' '+link('vipEze','布宜諾斯艾利斯條款'):link(sideQuery&&amexIds.includes(id)?'ax.directory':id==='amexeva'?'ax.evatw':plan.terms,'官方說明'))+(id==='vca'?' '+link('vac.ca.list','查完整名錄'):'')+(id==='pp'?' '+link('at.1','美國運通條款'):'')+'</p>':
      (visa?'<p>請依發卡地選擇方案。台灣商務卡適用 U.First，加拿大 VAC 以加拿大發行的指定卡為限。南美專屬館另有入場條件。</p>':
      '<p>僅列已查核的合作館別。時間為機場當地時間。請依所持方案查看免費次數、兒童與攜伴規定，並向發卡行確認資格。</p>');
    const filters={airport:ap,program:id,terminal,query};
    const rows=findRooms(guide,filters,day);
    const {checks,notices,taiwanPP}=amexRelated(guide,filters);
    const twOnly=taiwanPP.length>0&&!rows.length&&!checks.length;
    const diningOnly=!rows.length&&['amexblack','pp'].includes(id)&&['KHH','RMQ'].includes(ap);
    const groups=new Map();
    for(const row of rows){
      const key=row.room.code;
      if(!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(row);
    }
    const pending=guide.pending.filter(r=>{
      if(!currentPlan(r.program,day)) return false;
      if((ap&&r.code!==ap)||(terminal&&r.terminal!==terminal)||(id&&id!==r.program)) return false;
      const words=query.trim().split(/\s+/).filter(Boolean).map(simplify);
      const location=[r.code,...guide.airports[r.code]].map(simplify);
      if(!ap&&!words.some(w=>location.includes(w))) return false;
      const plan=accessPlans[r.program];
      const terms=[...location,simplify(r.name),simplify(r.terminal),simplify(plan.label),...plan.aliases.split(' ').map(simplify)];
      return words.every(w=>terms.some(t=>t.includes(w)));
    });
    const blackList=rows.length>0&&rows.every(row=>row.methods.length===1&&row.methods[0]==='amexblack');
    const plazaCount=rows.filter(row=>row.room.amexNetwork==='plaza').length;
    const tally=blackList?'黑卡主卡名單 '+rows.length+' 間'+(plazaCount?'（含環亞 '+plazaCount+' 間，依公開資料推定）':''):
      checks.length&&rows.length?'已查核 '+(rows.length+checks.length)+' 間 · '+rows.length+' 間有入場依據':
      rows.length?groups.size+' 座機場 · '+rows.length+' 間貴賓室':'';
    $('count').textContent=twOnly?'PP 名錄 '+taiwanPP.length+' 間':
      diningOnly?'PP 僅列餐飲':[tally,checks.length?checks.length+(checks[0].centurionReview?' 間須核對直接入場資格':' 間待確認'):'',notices.length?notices.length+' 則館別公告':'',pending.length?pending.length+' 項暫停或待確認':''].filter(Boolean).join(' · ')||'0 間貴賓室';
    $('clear').disabled=!(ap||id||terminal||query);
    const lookup=diningOnly?'Priority Pass 在此機場僅列 homee KITCHEN 餐飲，未列實體貴賓室。'+link(ap==='KHH'?'ax.khhPP':'ax.rmqPP','PP 機場名錄'):
      id==='amexblack'?'此條件下尚無已確認的黑卡館別。請先向黑卡會員服務核對合作館、附屬卡與同行者資格。':expired?'請先核對最新卡別條款，再改選其他入場方案。':visa?'目前條件沒有已核對的 Visa 館別。請核對發卡地與卡別，再到對應方案查詢完整名錄。':ap&&!Object.hasOwn(guide.airports,ap)?'這座機場尚未完成信用卡館別查核，未收錄不代表沒有可用館別。':'此處只列已查核的合作館別。可更換方案或航廈，並向發卡行確認其他可用據點。';
    const empty=diningOnly?'此機場的 PP 項目為餐飲服務':ap&&!Object.hasOwn(guide.airports,ap)?esc(ap)+' 尚未收錄信用卡貴賓室':expired?'這期權益目前不適用':'沒有符合條件的館別';
    let html=rows.length||checks.length||notices.length||taiwanPP.length?'':'<section class="empty"><h2>'+empty+'</h2><p>'+lookup+(visa?' '+link('visa.list','U.First 名錄')+' '+link('vac.ca.list','Visa 加拿大名錄')+' '+link('vac.br','Visa 巴西'):'')+'</p><button id="all" type="button">'+(ap&&Object.hasOwn(guide.airports,ap)?'查看此機場全部館別':'查看全部館別')+'</button></section>';
    html+=taiwanOptions(taiwanPP,twOnly);
    html+=checkList(checks,!!ap||!rows.length||checks.length<=4);
    const updates=noticeList(notices,!!ap||!rows.length||notices.length===1);
    if(notices.length!==1||!rows.length)html+=updates;
    for(const [key,items] of groups){
      html+='<section class="group"><h2><span>'+key+'</span>'+guide.airports[key][0]+'<small>'+items.length+' 間</small></h2><div class="grid">'+items.map(card).join('')+'</div></section>';
    }
    if(notices.length===1&&rows.length)html+=updates;
    for(const r of pending){
      html+='<aside><b>'+esc(r.status||'待確認')+'　'+esc(r.code)+' '+esc(r.terminal)+' '+esc(r.name)+'</b><p>'+esc(r.reason)+'</p><div class="links">'+external(r.sources)+'</div></aside>';
    }
    $('list').innerHTML=html;
    if(host) host.change({airport:ap,program:id,terminal,query,count:rows.length,blackList,checks:checks.length,notices:notices.length,ppCount:twOnly?taiwanPP.length:0,diningOnly});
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
    render();
    program.focus();
  }
  function removeLocationTerm(){
    const word=simplify(search.value);
    if(word&&Object.entries(guide.airports).some(([id,[name]])=>simplify(id)===word||simplify(name)===word))search.value='';
  }
  airport.addEventListener('change',()=>{terminal='';removeLocationTerm();render()});
  program.addEventListener('change',()=>pickPlan(program.value));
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
  const refresh=()=>{if((!host||host.visible())&&today()!==day) render()};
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
