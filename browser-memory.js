'use strict';
// Preferences stay in this browser. Only exact airline IDs; no raw search text.
const AtlasMemory=(()=>{
 const key='airline-atlas.memory.v1',max={favorites:30,recent:12};
 const clean=(items,kind)=>Array.isArray(items)?[...new Set(items.filter(id=>typeof id==='string'&&/^[A-Z0-9]{2,8}$/.test(id)))].slice(0,max[kind]):[];
 function read(){try{const x=JSON.parse(localStorage.getItem(key)||'null');return {favorites:clean(x?.favorites,'favorites'),recent:clean(x?.recent,'recent')}}catch{return {favorites:[],recent:[]}}}
 let state=read(),config,dialog;
 const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const star='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.3.9-4.5 4.4 1 6.3-5.6-3-5.6 3 1-6.3-4.5-4.4 6.3-.9z"/></svg>';
 const has=id=>state.favorites.includes(id);
 function button(a){return '<button class="memoryStar" type="button" data-favorite="'+esc(a.id)+'" aria-pressed="'+has(a.id)+'" aria-label="'+(has(a.id)?'取消收藏':'收藏')+esc(a.zh)+'">'+star+'</button>'}
 function refresh(){
  if(!config)return;
  for(const b of document.querySelectorAll('[data-favorite]')){
   const a=config.lookup(b.dataset.favorite);if(!a)continue;
   const on=has(a.id);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'取消收藏':'收藏')+a.zh);
  }
  if(dialog?.open)render();
  renderQuick();
 }
 function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}refresh()}
 function toggle(id){if(!config.lookup(id))return;state.favorites=has(id)?state.favorites.filter(i=>i!==id):[id,...state.favorites].slice(0,max.favorites);save()}
 function record(id){if(!config?.lookup(id))return;state.recent=[id,...state.recent.filter(i=>i!==id)].slice(0,max.recent);save()}
 function rows(ids,kind){
  const air=ids.map(id=>config.lookup(id)).filter(Boolean);
  return air.length?'<ul>'+air.map(a=>'<li><button class="memoryLink" type="button" data-memory-air="'+esc(a.id)+'"><span>'+esc(a.zh)+'</span><small>'+esc(a.id)+(a.code&&a.code!==a.id?' · '+esc(a.code):'')+'</small></button><button class="memoryRemove" type="button" data-memory-remove="'+esc(a.id)+'" data-memory-kind="'+kind+'" aria-label="移除'+esc(a.zh)+(kind==='favorites'?'收藏':'查詢紀錄')+'">×</button></li>').join('')+'</ul>':'<p class="memoryEmpty">'+(kind==='favorites'?'還沒有收藏航空。點航空介紹旁的星號即可加入。':'還沒有最近查詢。開啟航空資訊後才會出現。')+'</p>';
 }
 function renderQuick(){
  const target=document.querySelector('#homeMemory');if(!target)return;
  const favorite=state.favorites.map(id=>config.lookup(id)).filter(Boolean).slice(0,3);
  const recent=state.recent.filter(id=>!state.favorites.includes(id)).map(id=>config.lookup(id)).filter(Boolean).slice(0,3);
  const group=(title,items)=>items.length?'<span class="quickMemoryLabel">'+title+'</span>'+items.map(a=>'<button type="button" class="quickMemoryChip" data-memory-quick="'+esc(a.id)+'" aria-label="查看'+esc(a.zh)+'">'+esc(a.zh)+' <small>'+esc(a.id)+'</small></button>').join(''):'';
  target.hidden=!(favorite.length||recent.length);
  target.innerHTML=group('收藏',favorite)+group('最近',recent);
 }
 function render(){dialog.querySelector('#memoryContent').innerHTML='<section><h3>我的收藏 <small>'+state.favorites.filter(id=>config.lookup(id)).length+'</small></h3>'+rows(state.favorites,'favorites')+'</section><section><h3>最近查詢 <button id="memoryClear" type="button" '+(!state.recent.length?'disabled':'')+'>清除紀錄</button></h3>'+rows(state.recent,'recent')+'</section>'}
 function init(options){
  config=options;
  // Non-browser data regression harness has no DOM creation APIs.
  if(!document.createElement)return;
  dialog=document.createElement('dialog');dialog.id='memoryDialog';dialog.setAttribute('aria-labelledby','memoryTitle');
  dialog.innerHTML='<header class="memoryHead"><h2 id="memoryTitle">收藏與最近查詢</h2><button id="memoryClose" type="button" aria-label="關閉收藏與最近查詢" autofocus>×</button></header><p>僅儲存在這個瀏覽器，手機與電腦各自記憶。不需登入。</p><div id="memoryContent"></div>';
  document.body.append(dialog);
  document.addEventListener('click',e=>{
   const b=e.target.closest('[data-favorite],[data-memory-open],[data-memory-air],[data-memory-quick],[data-memory-remove],#memoryClear,#memoryClose');
   if(!b)return;
   if(b.hasAttribute('data-memory-open')){render();dialog.showModal()}
   else if(b.id==='memoryClose')dialog.close();
   else if(b.id==='memoryClear'){state.recent=[];save()}
   else if(b.dataset.favorite)toggle(b.dataset.favorite);
   else if(b.dataset.memoryRemove){const kind=b.dataset.memoryKind;if(Object.hasOwn(max,kind)){state[kind]=state[kind].filter(id=>id!==b.dataset.memoryRemove);save()}}
   else if(b.dataset.memoryAir||b.dataset.memoryQuick){const a=config.lookup(b.dataset.memoryAir||b.dataset.memoryQuick);if(a){if(dialog.open)dialog.close();config.open(a.id)}}
  });
  addEventListener('storage',e=>{if(e.key===key||e.key===null){state=read();refresh()}});
  refresh();
 }
 return {init,button,record,refresh};
})();
