'use strict';
const accessPlans = {
  amex: {
    label:'美國運通簽帳白金卡', badge:'美國運通簽帳白金', terms:'at.1', aliases:'amex american express 大白 長榮簽帳白金 美國運通簽帳白金卡',
    tip:'台灣發行的美國運通簽帳白金卡及長榮航空簽帳白金卡適用。百夫長接受主卡和附屬卡，環亞免費權益限主卡本人。若使用另行申請的 Priority Pass，請切換方案。',
    entry:'出示實體卡、同名當日登機證及護照或政府核發的身分證件，行動支付無法代替實體卡。'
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
    tip:'先確認發卡行是否要求申請或啟用會籍。免費次數、攜伴費和據點依方案而異。台灣美國運通簽帳白金卡附贈的會籍限貴賓室，不含餐廳抵用或外帶餐盒。',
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
function currentPlan(id,day){
  const plan=accessPlans[id];
  return Boolean(plan && (!plan.from || (day>=plan.from && day<=plan.until)));
}
function simplify(value){
  return value.normalize('NFKC').toLowerCase().replace(/臺/g,'台').replace(/[\s.·‧–-]/g,'');
}
function findRooms(guide,filters,day){
  const words=filters.query.trim().split(/\s+/).filter(Boolean).map(simplify);
  const results=[];
  for(const room of guide.rooms){
    if(filters.airport && room.code!==filters.airport) continue;
    if(filters.terminal && room.terminal!==filters.terminal) continue;
    const methods=Object.keys(room.methods).filter(id=>currentPlan(id,day) && (!filters.program||id===filters.program));
    if(!methods.length) continue;
    if(words.length){
      const common=[room.code,...guide.airports[room.code],room.terminal,room.name,room.place,room.features,room.note||''];
      if(room.aliases) common.push(...room.aliases);
      if(room.name.startsWith('環亞')) common.push('Plaza Premium Lounge');
      if(room.name.includes('Centurion')) common.push('百夫長');
      const terms=common.map(simplify);
      const matched=methods.filter(id=>{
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
          if(['pp','dp','amex','mc'].includes(word)) return id===word;
          return search.some(part=>part.includes(word));
        });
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
    ['美國運通',['amex']],['Visa',['visa','vca','vac']],['Mastercard',['mc']],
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
  const terminals=()=>[...new Set([...guide.rooms,...guide.pending].filter(r=>r.code===airport.value).map(r=>r.terminal))];
  const deepTerminal=!host||params.get('view')==='cards'?params.get('terminal'):null;
  let terminal=terminals().includes(deepTerminal)?deepTerminal:'';
  $('helptext').innerHTML='<p>請先在發卡行 App 或官網查「機場貴賓室」。若權益寫的是 Priority Pass 或龍騰，請用該會籍查詢。僅憑 Visa 或 Mastercard 標誌無法判定入場資格。</p>'+
    '<p>請先確認發卡地及方案名稱。Visa 台灣商務卡 U.First、加拿大發卡的 Visa Airport Companion 及南美專屬館各有適用條件。使用 LoungeKey 也請依卡別選擇方案。</p>'+
    '<p>美國運通、JCB 以台灣發卡條款為準。大來與銀聯請留意發卡地。這裡只列已核對的館別，未收錄仍可向發卡行查詢。</p>'+
    '<div class="links">'+link('at.1','美國運通')+link('jcb.0','JCB 台灣')+link('m1.0','Mastercard 常見問題')+link('vc6.1','Visa 台灣')+link('visa.tw','Visa 商務卡')+link('vac.ca.list','Visa 加拿大名錄')+link('vac.br','Visa 巴西')+link('diners.global','Diners Club')+link('up.hk','銀聯港澳')+link('up.kr','銀聯韓國')+link('dpgen.0','龍騰常見問題')+'</div>';
  function methodInfo(room,id){
    const plan=accessPlans[id], method=room.methods[id];
    let text=plan.entry;
    if(id==='amex'){
      text+=room.name.includes('Centurion')?
        '主卡與附屬卡本人免費，每次限攜 1 位同班機旅客。未滿 18 歲須家長或監護人陪同。限預定起飛前 3 小時內入場，轉機則為下一班起飛前 5 小時內。':
        '環亞限主卡本人享免費入場，附屬卡及同行親友原則上自費，兒童依館別。外帶餐盒不適用。';
    }
    if(plan.applyUntil&&day>plan.applyUntil) text='本期已停止申請。限持有未到期電子卡的本人，不能攜伴。每組限用 1 次，請備妥電子卡、護照及當日登機證。同日同機場再次入場須間隔 2 小時並另扣次數。';
    if(id==='dcjp'&&!method.excludesPremierGuest) text+='Premier 持卡人可免費攜伴 1 人。';
    const terms=method.terms||plan.terms;
    const more=method.source!==terms?link(method.source,'館別資訊'):'';
    return '<section class="method"><h4>'+plan.label+'</h4>'+
      (plan.until?'<small>'+validTime(plan)+'</small>':'')+
      '<p>'+(id==='amex'?'台灣發行的簽帳白金卡（含長榮航空簽帳白金卡）。':id==='jp'||id==='lk'?'限台灣發行的指定卡別。':'')+(method.rule?'<strong>'+esc(method.rule)+'</strong> ':'')+text+'</p>'+
      '<div class="links">'+more+link(terms,id==='pp'?'攜伴規則':id==='dp'||id==='mc'?'方案說明':'卡別條款')+'</div></section>';
  }
  function card({room:r,methods}){
    const windowRules=methods.filter(id=>r.methods[id].window)
      .map(id=>'<div class="limit">'+accessPlans[id].badge+' 入場時段 '+esc(r.methods[id].window)+'</div>').join('');
    return '<article><div class="name"><span class="terminal">'+esc(r.terminal)+'</span><h3>'+esc(r.name)+'</h3></div>'+
      '<p class="line">'+pin+esc(r.place)+'</p><p class="line">'+clock+esc(r.hours)+'</p>'+windowRules+
      (r.warning&&(!r.alertUntil||day<=r.alertUntil)?'<p class="warning">'+esc(r.warning)+'</p>':'')+
      '<div class="tags">'+methods.map(badge).join('')+'</div>'+
      '<details><summary>入場方式與攜伴規定'+chevron+'</summary><div class="more">'+
      (r.features?'<p><b>設施</b>　'+esc(r.features)+'</p>':'')+
      (r.note?'<p>'+esc(r.note)+'</p>':'')+
      (r.sources?'<div class="links">'+external(r.sources)+'</div>':'')+
      methods.map(id=>methodInfo(r,id)).join('')+'</div></details></article>';
  }
  function render(){
    day=today();
    const ap=airport.value, id=program.value, plan=accessPlans[id], query=search.value;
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
    $('guide').innerHTML=plan?'<p>'+(expired?'本期權益已不在適用期間，請查閱最新公告。':plan.applyUntil&&day>plan.applyUntil?'請依簡訊及電子卡顯示的期限確認可用日期。':plan.tip)+
      (plan.until?' <b>'+validTime(plan)+'</b>':'')+' '+(id==='vac'?link('vipVisa','聖保羅條款')+' '+link('vipEze','布宜諾斯艾利斯條款'):link(plan.terms,'官方說明'))+(id==='vca'?' '+link('vac.ca.list','查完整名錄'):'')+(id==='pp'?' '+link('at.1','美國運通條款'):'')+'</p>':
      (visa?'<p>請依發卡地選擇方案。台灣商務卡適用 U.First，加拿大 VAC 以加拿大發行的指定卡為限。南美專屬館另有入場條件。</p>':
      '<p>僅列已查核的合作館別。時間為機場當地時間。請依所持方案查看免費次數、兒童與攜伴規定，並向發卡行確認資格。</p>');
    const rows=findRooms(guide,{airport:ap,program:id,terminal,query},day);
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
    $('count').textContent=groups.size+' 座機場 · '+rows.length+' 間貴賓室'+(pending.length?' · 另有 '+pending.length+' 項暫停或待確認':'');
    $('clear').disabled=!(ap||id||terminal||query);
    const lookup=expired?'請先核對最新卡別條款，再改選其他入場方案。':visa?'目前條件沒有已核對的 Visa 館別。請核對發卡地與卡別，再到對應方案查詢完整名錄。':ap&&!Object.hasOwn(guide.airports,ap)?'這座機場尚未完成信用卡館別查核，未收錄不代表沒有可用館別。':'此處只列已查核的合作館別。可更換方案或航廈，並向發卡行確認其他可用據點。';
    const empty=ap&&!Object.hasOwn(guide.airports,ap)?esc(ap)+' 尚未收錄信用卡貴賓室':expired?'這期權益目前不適用':'沒有符合條件的館別';
    let html=rows.length?'':'<section class="empty"><h2>'+empty+'</h2><p>'+lookup+(visa?' '+link('visa.list','U.First 名錄')+' '+link('vac.ca.list','Visa 加拿大名錄')+' '+link('vac.br','Visa 巴西'):'')+'</p><button id="all" type="button">'+(ap&&Object.hasOwn(guide.airports,ap)?'查看此機場全部館別':'查看全部館別')+'</button></section>';
    for(const [key,items] of groups){
      html+='<section class="group"><h2><span>'+key+'</span>'+guide.airports[key][0]+'<small>'+items.length+' 間</small></h2><div class="grid">'+items.map(card).join('')+'</div></section>';
    }
    for(const r of pending){
      html+='<aside><b>'+esc(r.status||'待確認')+'　'+esc(r.code)+' '+esc(r.terminal)+' '+esc(r.name)+'</b><p>'+esc(r.reason)+'</p><div class="links">'+external(r.sources)+'</div></aside>';
    }
    $('list').innerHTML=html;
    if(host) host.change({airport:ap,program:id,terminal,query,count:rows.length});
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
  program.addEventListener('change',render);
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
