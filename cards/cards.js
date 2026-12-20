'use strict';
const accessPlans = {
  amex: {
    label:'美國運通簽帳白金卡', badge:'美國運通簽帳白金', terms:'at.1', aliases:'amex american express 大白 長榮簽帳白金 美國運通簽帳白金卡',
    tip:'台灣發行的簽帳白金卡及長榮航空簽帳白金卡。此處列可持卡入場的館別。另有 Priority Pass 會籍時，請切換方案查詢。',
    entry:'出示實體卡、同名當日登機證及護照或政府核發的身分證件。'
  },
  mc: {
    label:'Mastercard · LoungeKey',badge:'Mastercard LoungeKey',terms:'m1.0',aliases:'萬事達 萬事達卡 mastercard airport experiences mc mae',
    tip:'限參加 Mastercard Airport Experiences 的卡片。請先在官方網站確認資格，並查看個人的可用館別和費用。',
    entry:'向櫃檯說明使用 LoungeKey，出示符合 Mastercard Airport Experiences 資格的卡片或數位入場碼，並備妥登機證。同行者及本人可能按次收費。'
  },
  pp: {
    label:'Priority Pass', badge:'Priority Pass', terms:'ppg.3', aliases:'pp pp卡 新貴通',
    tip:'先向發卡行確認是否須申請或啟用會籍。各卡的免費次數、同行費用和可用據點可能不同。',
    entry:'出示有效的 Priority Pass 入場憑證與當日登機證。同行者可能按人次收費，請先確認方案。'
  },
  dp: {
    label:'龍騰出行 DragonPass', badge:'龍騰出行', terms:'dpgen.0', aliases:'dp 龍騰卡',
    tip:'先核對發卡行提供的龍騰會籍或使用券。可用據點、點數及同行費用依方案而定。',
    entry:'備妥龍騰電子會員卡或指定憑證、登機證及護照。同行者可能另扣點數或收費。'
  },
  jp: {
    label:'JCB 金卡以上 · 日本及夏威夷', badge:'JCB 指定館', terms:'jcb.0', aliases:'jcb gold 晶緻 極緻 白金',
    from:'2026-04-01', until:'2027-03-31',
    tip:'限台灣發行的 JCB 金卡、白金卡、晶緻卡及極緻卡。請用實體卡，同行者另計費。',
    entry:'出示本人 JCB 實體卡及同名機票或登機證。一張登機證限用出發或抵達其中一館。限本人依卡別額度使用，同行者另計費。'
  },
  lk: {
    label:'JCB 白金以上 · LoungeKey', badge:'JCB LoungeKey', terms:'jcb.0', aliases:'lk 晶緻 極緻',
    from:'2026-01-01', until:'2026-12-31',
    tip:'台灣發行的 JCB 白金卡、晶緻卡及極緻卡適用。限 JCB 指定館，其他銀行的 LoungeKey 方案請向發卡行查詢。',
    entry:'向櫃檯說明要使用 LoungeKey，出示本人 JCB 卡和同名登機證。本人超額或同行者需付費，請核對簽單上的同行人數。'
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
      if(room.name.startsWith('環亞')) common.push('Plaza Premium Lounge');
      if(room.name.includes('Centurion')) common.push('百夫長');
      const terms=common.map(simplify);
      const matched=methods.filter(id=>{
        const plan=accessPlans[id];
        const search=[...terms,simplify(id==='jp'?'JCB 金卡以上':plan.label),...plan.aliases.split(' ').map(simplify)];
        if(id==='mc') search.push('mastercardairportexperiences');
        return words.every(word=>{
          if(Object.hasOwn(guide.airports,word.toUpperCase())) return word.toUpperCase()===room.code;
          if(word==='jcb') return id==='jp'||id==='lk';
          if(word==='lk'||word==='loungekey') return id==='lk'||id==='mc';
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
    'jp69':'IASS 官網','ckczs.1':'館別位置（Orico）','hg35.3':'環亞官網','ops.0':'環亞官網','ax.3':'美國運通','tp.1':'Priority Pass','nar.0':'IASS 官網','klp.0':'飯店官網',
    'LHRtime.0':'美國運通營業時間','LAXtime.1':'美國運通營業時間','JFKtime.0':'美國運通營業時間'
  };
  const external=keys=>keys.map(key=>link(key,sources[key]||'機場官網')).join(' ');
  const validTime=plan=>plan.until?'適用期間 '+plan.from.replaceAll('-','.')+' – '+plan.until.replaceAll('-','.'):'';
  const badge=id=>'<span class="tag '+id+'">'+accessPlans[id].badge+'</span>';
  const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+path+'</svg>';
  const pin=icon('<path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>');
  const clock=icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>');
  const chevron=icon('<path d="m6 9 6 6 6-6"/>');
  const route=host?'':$('back').getAttribute('href');
  if(!host) $('date').textContent=guide.updated;
  for(const [label,ids] of [['指定卡別',['amex','jp']],['LoungeKey 合作方案',['lk','mc']],['貴賓室會籍',['pp','dp']]]){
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
  const requested=params.get('program');
  if(Object.hasOwn(accessPlans,requested)) program.value=requested;
  const terminals=()=>[...new Set(guide.rooms.filter(r=>r.code===airport.value).map(r=>r.terminal))];
  const deepTerminal=params.get('terminal');
  let terminal=terminals().includes(deepTerminal)?deepTerminal:'';
  $('helptext').innerHTML='<p>請先在發卡行 App 或官網查「機場貴賓室」。若權益寫的是 Priority Pass 或龍騰，請用該會籍查詢。僅憑 Visa 或 Mastercard 標誌無法判定入場資格。</p>'+
    '<p>LoungeKey 合作方案的適用館別各不相同。若卡片權益列出 Visa Airport Companion，請在該服務中查詢實際可用館別。</p>'+
    '<p>美國運通、JCB 以台灣發卡條款為準。本頁僅選列已核對的館別，未收錄不代表無法使用。</p>'+
    '<div class="links">'+link('at.1','美國運通')+link('jcb.0','JCB 台灣')+link('m1.0','Mastercard 常見問題')+link('vc6.1','Visa 台灣')+link('dpgen.0','龍騰常見問題')+'</div>';
  function methodInfo(room,id){
    const plan=accessPlans[id], method=room.methods[id];
    let text=plan.entry;
    if(id==='amex'){
      text+=room.name.includes('Centurion')?
        '主卡與附屬卡適用，每次限攜一位同班機旅客。限預定起飛前 3 小時內入場，轉機則為下一班起飛前 5 小時內。':
        '環亞限主卡本人享免費入場，附屬卡及同行親友自費。外帶餐盒不適用。';
    }
    const more=method.source!==plan.terms?link(method.source,'館別資訊'):'';
    return '<section class="method"><h4>'+plan.label+'</h4>'+
      (plan.until?'<small>'+validTime(plan)+'</small>':'')+
      '<p>'+(id==='amex'?'台灣發行的簽帳白金卡（含長榮航空簽帳白金卡）。':id==='jp'||id==='lk'?'限台灣發行的指定卡別。':'')+(method.rule?'<strong>'+esc(method.rule)+'</strong> ':'')+text+'</p>'+
      '<div class="links">'+more+link(plan.terms,id==='pp'?'攜伴規則':id==='dp'||id==='mc'?'方案說明':'卡別條款')+'</div></section>';
  }
  function card({room:r,methods}){
    const windowRules=methods.filter(id=>r.methods[id].window)
      .map(id=>'<div class="limit">'+accessPlans[id].badge+' 入場時段 '+esc(r.methods[id].window)+'</div>').join('');
    return '<article><div class="name"><span class="terminal">'+esc(r.terminal)+'</span><h3>'+esc(r.name)+'</h3></div>'+
      '<p class="line">'+pin+esc(r.place)+'</p><p class="line">'+clock+esc(r.hours)+'</p>'+windowRules+
      (r.warning?'<p class="warning">'+esc(r.warning)+'</p>':'')+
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
    const visa=/visa|威士/i.test(query);
    const options=terminals();
    $('facets').hidden=options.length<2;
    $('facets').innerHTML=options.length<2?'':['',...options].map(t=>'<button type="button" data-terminal="'+esc(t)+'" aria-pressed="'+(t===terminal)+'">'+esc(t||'全部航廈')+'</button>').join('');
    for(const opt of program.options) if(opt.value){
      const p=accessPlans[opt.value];
      const label=p.label+(currentPlan(opt.value,day)?'':'（非適用期間）');
      if(opt.text!==label) opt.text=label;
    }
    const expired=id&&!currentPlan(id,day);
    $('guide').innerHTML=plan?'<p>'+(expired?'本期權益已不在適用期間，請查閱最新公告。':plan.tip)+
      (plan.until?' <b>'+validTime(plan)+'</b>':'')+' '+link(plan.terms,'官方說明')+'</p>':
      '<p>僅列已查核的合作館別。時間為機場當地時間，免費次數與入場資格依個人方案而定。</p>';
    const rows=findRooms(guide,{airport:ap,program:id,terminal,query},day);
    const groups=new Map();
    for(const row of rows){
      const key=row.room.code;
      if(!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(row);
    }
    const pending=guide.pending.filter(r=>r.code===ap&&(!terminal||r.terminal===terminal)&&!query.trim()&&!id);
    $('count').textContent=groups.size+' 座機場 · '+rows.length+' 間貴賓室'+(pending.length?' · 另有 '+pending.length+' 間待確認':'');
    $('clear').disabled=!(ap||id||terminal||query);
    const lookup=expired?'請先核對最新卡別條款，再改選其他入場方案。':visa?'本頁尚未收錄 Visa 專屬館別。若權益列出 Visa Airport Companion，請用該服務確認。若持有其他會籍，請選擇對應的入場方案。':ap&&!Object.hasOwn(guide.airports,ap)?'這座機場尚未完成信用卡館別查核，未收錄不代表沒有可用館別。':'此處只列已查核的合作館別。可更換方案或航廈，並向發卡行確認其他可用據點。';
    const empty=visa?'如何查詢 Visa 卡權益？':ap&&!Object.hasOwn(guide.airports,ap)?esc(ap)+' 尚未收錄信用卡貴賓室':expired?'這期權益目前不適用':'沒有符合條件的館別';
    let html=rows.length?'':'<section class="empty"><h2>'+empty+'</h2><p>'+lookup+(visa?' '+link('vc6.1','Visa 台灣'):'')+'</p><button id="all" type="button">'+(ap&&Object.hasOwn(guide.airports,ap)?'查看此機場全部館別':'查看全部館別')+'</button></section>';
    for(const [key,items] of groups){
      html+='<section class="group"><h2><span>'+key+'</span>'+guide.airports[key][0]+'<small>'+items.length+' 間</small></h2><div class="grid">'+items.map(card).join('')+'</div></section>';
    }
    for(const r of pending){
      html+='<aside><b>待確認　'+r.terminal+' '+r.name+'</b><p>'+r.reason+'</p><div class="links">'+external(r.sources)+'</div></aside>';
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
