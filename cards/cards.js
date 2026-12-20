'use strict';
const accessPlans = {
  amex: {
    label:'美國運通簽帳白金卡', badge:'美國運通簽帳白金', terms:'at.1', aliases:'amex american express 大白 長榮簽帳白金 美國運通簽帳白金卡',
    tip:'台灣發行的簽帳白金卡及長榮航空簽帳白金卡。此處列可持卡入場的館別。另有 Priority Pass 會籍時，請切換方案查詢。',
    entry:'出示實體卡、同名當日登機證及護照或政府核發的身分證件。'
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
    label:'JCB 金卡以上 · 日本指定館', badge:'JCB 日本', terms:'jcb.0', aliases:'日本 jcb gold 晶緻 極緻 白金',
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
        const search=[...terms,simplify(plan.label),...plan.aliases.split(' ').map(simplify)];
        return words.every(word=>['pp','dp','lk','amex','jcb'].includes(word)?(word==='jcb'?id==='jp'||id==='lk':id===word):search.some(part=>part.includes(word)));
      });
      if(!matched.length) continue;
      results.push({room,methods:matched});
    }else results.push({room,methods});
  }
  return results;
}
function startGuide(guide){
  const $=id=>document.getElementById(id);
  const airport=$('airport'), program=$('program'), search=$('search');
  const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'});
  const today=()=>date.format(new Date());
  let day=today();
  const params=new URLSearchParams(location.search);
  const code=(params.get('airport')||'').toUpperCase();
  const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  const link=(key,label)=>{
    const url=sourceAddress(guide.links[key]);
    return url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' <span aria-hidden="true">↗</span></a>':'';
  };
  const sources={
    'hg35.3':'環亞官網','ops.0':'環亞官網','ax.3':'美國運通','tp.1':'Priority Pass','nar.0':'IASS 官網','klp.0':'飯店官網',
    'LHRtime.0':'美國運通營業時間','LAXtime.1':'美國運通營業時間','JFKtime.0':'美國運通營業時間'
  };
  const external=keys=>keys.map(key=>link(key,sources[key]||'機場官網')).join(' ');
  const validTime=plan=>plan.until?'適用期間 '+plan.from.replaceAll('-','.')+' – '+plan.until.replaceAll('-','.'):'';
  const badge=id=>'<span class="tag '+id+'">'+accessPlans[id].badge+'</span>';
  const icon=path=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+path+'</svg>';
  const pin=icon('<path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>');
  const clock=icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>');
  const chevron=icon('<path d="m6 9 6 6 6-6"/>');
  const route=$('back').getAttribute('href');
  $('date').textContent=guide.updated;
  for(const [id,plan] of Object.entries(accessPlans)){
    program.add(new Option(plan.label,id));
  }
  for(const [id,[name]] of Object.entries(guide.airports)) airport.add(new Option(id+' '+name,id));
  if(/^[A-Z]{3}$/.test(code)){
    if(!Object.hasOwn(guide.airports,code)) airport.add(new Option(code+' 尚未收錄',code));
    airport.value=code;
  }
  const requested=params.get('program');
  if(Object.hasOwn(accessPlans,requested)) program.value=requested;
  const terminals=()=>[...new Set(guide.rooms.filter(r=>r.code===airport.value).map(r=>r.terminal))];
  const deepTerminal=params.get('terminal');
  let terminal=terminals().includes(deepTerminal)?deepTerminal:'';
  $('helptext').innerHTML='<p>請先在發卡行 App 或官網查「機場貴賓室」。若權益寫的是 Priority Pass 或龍騰，請用該會籍查詢。僅憑 Visa 或 Mastercard 標誌無法判定入場資格。</p>'+
    '<p>美國運通、JCB 以台灣發卡條款為準。本頁僅選列已核對的館別，未收錄不代表無法使用。</p>'+
    '<div class="links">'+link('at.1','美國運通')+link('jcb.0','JCB 台灣')+link('m1.0','Mastercard 常見問題')+link('dpgen.0','龍騰常見問題')+'</div>';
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
      '<div class="links">'+more+link(plan.terms,id==='pp'?'攜伴規則':id==='dp'?'會籍說明':'卡別條款')+'</div></section>';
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
      '<p>時間均為機場當地時間。免費次數及使用資格依發卡行與個人方案而定。</p>';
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
    const empty=ap&&!Object.hasOwn(guide.airports,ap)?esc(ap)+' 尚未收錄信用卡貴賓室':expired?'這期權益目前不適用':'沒有符合條件的館別';
    let html=rows.length?'':'<section class="empty"><h2>'+empty+'</h2><p>本頁僅收錄部分機場與方案，請向發卡行確認可用據點。</p><button id="all" type="button">查看全部館別</button></section>';
    for(const [key,items] of groups){
      html+='<section class="group"><h2><span>'+key+'</span>'+guide.airports[key][0]+'<small>'+items.length+' 間</small></h2><div class="grid">'+items.map(card).join('')+'</div></section>';
    }
    for(const r of pending){
      html+='<aside><b>待確認　'+r.terminal+' '+r.name+'</b><p>'+r.reason+'</p><div class="links">'+external(r.sources)+'</div></aside>';
    }
    $('list').innerHTML=html;
    $('back').setAttribute('href',route+(ap?'&airport='+encodeURIComponent(ap):''));
    if(/^https?:$/.test(location.protocol)){
      const share=new URLSearchParams();
      if(ap) share.set('airport',ap);
      if(id) share.set('program',id);
      if(terminal) share.set('terminal',terminal);
      // Never copy arbitrary search text to a URL.
      const next=location.pathname+(share.size?'?'+share:'')+location.hash;
      if(next!==location.pathname+location.search+location.hash) history.replaceState(null,'',next);
    }
  }
  function reset(){
    airport.value=program.value=search.value=terminal='';
    render();
    program.focus();
  }
  airport.addEventListener('change',()=>{terminal='';render()});
  program.addEventListener('change',render);
  search.addEventListener('input',render);
  $('clear').addEventListener('click',reset);
  $('list').addEventListener('click',e=>{if(e.target.id==='all') reset()});
  $('facets').addEventListener('click',e=>{
    const target=e.target.closest('button');
    if(!target) return;
    terminal=target.dataset.terminal;
    render();
    $('facets').querySelector('[aria-pressed="true"]').focus({preventScroll:true});
  });
  const refresh=()=>{if(today()!==day) render()};
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('pageshow',refresh);
  window.setInterval(refresh,60000);
  render();
}
if(typeof document!=='undefined') startGuide(loungeGuide);
