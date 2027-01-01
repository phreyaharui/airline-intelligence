'use strict';
// Expand only published pairs. Some awards have different prices or no
// published fare in the other direction. Keep their original route indices.
function expandRoutes({places,legs,classes}){
 return legs.map(([from,to,...rates])=>{
  const rows=rates.map((n,i)=>[].concat(classes[i],n));
  return [places[to],rows,'',places[from]];
 });
}
for(const {t,u} of Object.values(awards)){
 for(const c of [t.chart,u?.chart]){
  if(c?.routes)c.options.push(...expandRoutes(c.routes));
 }
}
// Garuda publishes ticket and upgrade rates for the same one-way routes.
// Keep the two views in sync, including routes in only one of the two PDFs.
if(awards.GA?.routes){
 const {u,t,routes}=awards.GA;
 const upgrades=[];
 for(const [name,economy,business,high,low,source] of routes){
  const note=source?'此航線僅列於其中一份官方表，請確認實際班次及機位。':'';
  // Both fare bands list G. Do not select a rate on the traveller's behalf.
  const rates=[low,high,'請洽印尼鷹航',high];
  upgrades.push([name,u.chart.classes.map((pair,i)=>[...pair,rates[i]]),note]);
  const ticketNote=source?'此航線僅列於第'+(source===1?'一':'二')+'份官方表，請向印尼鷹航確認哩程與機位。':'';
  t.chart.options.push([name,[['經濟艙',economy],['商務艙',business]],ticketNote]);
 }
 if(u.chart.firstGuide)u.guides={[upgrades.length]:u.chart.firstGuide};
 u.chart.options.unshift(...upgrades);
}
// Combine equivalent fares for display only. Keep the old route IDs as
// aliases so saved links open the same market after the menus are merged.
const cabinRates=new WeakMap();
function groupCabinRoutes(id,label,filterBy,groups){
 const p=awards[id].u,chart=p.chart,original=chart.options;
 chart.label=label;
 chart.filterBy=filterBy;
 chart.routeIds=groups.map(([,ids])=>ids);
 chart.options=groups.map(([name,ids,conditions,context,sourceIds=ids])=>{
  const combined=new Map();
  for(const [i,index] of sourceIds.entries()){
   for(const [source,target,amount] of original[index][1]){
    const key=JSON.stringify([source,target]);
    if(!combined.has(key))combined.set(key,[source,target,amount]);
    const row=combined.get(key);
    if(conditions){
     if(!cabinRates.has(row))cabinRates.set(row,[]);
     cabinRates.get(row).push([conditions[i],amount]);
    }
   }
  }
  return [name,[...combined.values()],context??original[sourceIds[0]][2]];
 });
}
const withoutPE='無豪經艙',withPE='有豪經艙';
const noPEOnly='限未設豪經艙的航班。';
const withPEOnly='限設有豪經艙的航班。';
const brOptions=awards.BR.u.chart.options;
groupCabinRoutes('BR','航線區間','region',[
 ['東北亞（日本、韓國）',[0],null,noPEOnly],
 ['港澳',[1],null,noPEOnly],
 ['中國大陸',[2,3],[withoutPE,withPE]],
 ['東南亞',[4,5],[withoutPE,withPE]],
 // Delhi shares only the two-cabin rate. Keep the old link for the combined market.
 ['德里',[12],null,noPEOnly,[4]],
 ['大洋洲',[6],null,noPEOnly],
 ['歐洲',[7,8],[withoutPE,withPE],'',[8,7]],
 ['美西等',[9,10],[withoutPE,withPE],brOptions[10][2],[10,9]],
 ['美東等',[11],null,withPEOnly+brOptions[11][2].replace(brOptions[7][2],'')]
]);
awards.BR.u.scope='每人每段，依當班實際銷售的艙等計算。';
awards.BR.u.rows.push(['哩程直升商務艙',brOptions[7][2]]);
groupCabinRoutes('JX','航線區間','region',[
 ['亞洲區內',[0,1],['兩艙等','四艙等'],''],
 ['亞洲與美洲、歐洲',[2],null,'適用於四艙等航班。'],
 ['澳洲與紐西蘭',[3]],
 ['亞洲與大洋洲',[4]]
]);
awards.JX.u.scope='每人每段限升一級，依當班座艙配置為準。';
const dlOptions=awards.DL.u.chart.options;
groupCabinRoutes('DL','升等方式','method',[
 ['訂位中心 · 哩程升等',[0]],
 ['升等券 · Delta One 航班',[1,2],[withPE,withoutPE],''],
 ['升等券 · 美國國內線 Delta First',[3]]
]);
awards.DL.u.scope='限達美自營航班。';
awards.DL.u.eligibility=['原票子艙等','升等券僅列公開運價，哩程升等另有航線限制。'];
awards.DL.u.rows.push(['設有豪經艙的 Delta One 航班',dlOptions[1][2]],['未設豪經艙的 Delta One 航班',dlOptions[2][2]]);
// Keep distinct geographic scopes and their original-ticket lookup indexes.
for(const id of ['AF','KL','B7']){
 for(const option of awards[id].u.chart.options){
  const [area,config]=option[0].split(' · ');
  if(!['設有豪經艙','未設豪經艙','兩艙等'].includes(config))continue;
  option[0]=area;
  option[2]=(config==='設有豪經艙'?withPEOnly:noPEOnly)+option[2];
 }
}
const $=selector=>document.querySelector(selector);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=name=>'<svg class="icon" aria-hidden="true"><use href="#'+name+'"/></svg>';
const normal=s=>String(s||'').normalize('NFKC').toLowerCase().replaceAll('臺','台').replace(/\s+/g,'');
const tail=a=>'<img alt="" width="35" height="31" src="../marks/tail/'+(awards[a.id].tail||a.id)+'.png">';
const names={u:'座艙升等',t:'免費票兌換'};
const params=new URLSearchParams(location.search);
const byId=new Map(airlines.map(a=>[a.id,a]));
const mobile=matchMedia('(max-width:760px)'),picker=$('#mobilePicker'),query=$('#query'),list=$('#airList');
const linkKey=params.get('airline')?.trim().toUpperCase();
const requestedBrand=profileById.get(linkedBrandId(linkKey));
if(localOnlyIds.has(linkKey))location.replace('../?topic=brand&group=regional');
else if(formerOperators.has(linkKey))location.replace('../?topic=brand&airline='+formerOperators.get(linkKey));
else if(requestedBrand&&(introOnly(requestedBrand)||requestedBrand.category))location.replace('../?topic=brand&airline='+encodeURIComponent(requestedBrand.id));
const ordered=listedAirlines.filter(a=>!introOnly(a)).sort((a,b)=>Number(b.country==='台灣')-Number(a.country==='台灣'));
const keys=new Map(airlines.map(a=>[a.id,normal([a.zh,a.en,a.aliases,a.country,a.program.name,a.code,a.icao,a.id,awards[a.id].short,a.keywords].join(' '))]));
let selected=ordered.find(a=>a.id===requestedBrand?.id)||byId.get('BR');
let preference=params.get('view')==='ticket'?'t':'u';
let mode=preference,route=0,level=0,booking='';
const saved=new Map();
// Values always run from the mileage account to the operating partner.
// Programme aliases share rules, but never create missing reciprocal rights.
const {programs,aliases,extra}=partnerData;
for(const program of Object.values(programs)){
 for(const rule of program.t){
  if(!rule.routes?.legs)continue;
  rule.options=expandRoutes(rule.routes);
  rule.bands=rule.options.map(([to,,,from])=>from+' → '+to);
  rule.grid=rule.options.map(option=>option[1]);
 }
}
// China Airlines has a dated SkyTeam-only change. Keep the pre-change
// examples and original route indexes; do not alter CI/AE own-metal or
// the separate Qantas/JetBlue partner products.
const ciSkyTeam=programs.CI.skyteamTransition;
const ciIssueDay=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'}).format(new Date());
const ciNewRegime=ciIssueDay>=ciSkyTeam.effective;
const ciDestinationOrder=[0,1,7,4,2,3,5,6,8,9,10]; // first four preserve deep links
function ciSkyTeamRates(from,to){
 return ciSkyTeam.roundtripThousands[Math.min(from,to)][Math.abs(from-to)];
}
function ciSkyTeamRows(rule,from,to){
 const rates=ciSkyTeamRates(from,to);
 return rule.grid[0].map(([cabin])=>{
  const index=cabin.startsWith('豪華經濟艙')?1:cabin.startsWith('商務艙')?2:0;
  const full=rates[index]*1000;
  return rule.headers.length===2?[cabin,full]:[cabin,full/2,full];
 });
}
for(const rule of programs.CI.t.filter(r=>r.ciSkyTeam)){
 rule.links=[...rule.links,...ciSkyTeam.sources];
 rule.note=[rule.note,ciSkyTeam.transition,ciSkyTeam.suspension].filter(Boolean).join(' ');
 if(!ciNewRegime){
  rule.scope+=' 下表為 2026/12/27（含）前開票舊制範例。';
  rule.upcomingGrid=ciDestinationOrder.slice(0,4).map(to=>ciSkyTeamRows(rule,0,to));
  continue;
 }
 const rows=ciSkyTeam.regions.flatMap((name,from)=>ciDestinationOrder.map(to=>
  [ciSkyTeam.regions[to],ciSkyTeamRows(rule,from,to),'',name]));
 rule.scope=rule.to.includes('MU')?'含東航或上航的天合聯盟行程仍暫停開立單程；此為新制來回表。':'2026/12/28 起新開票，依起訖區域與艙等查表，限適用自營航班，單程僅可轉機。';
 rule.ticketGuide=['轉機與中停怎麼判斷？','新開票或變更行程的來回酬賓票不含中停；如有中停需求須按照各段分別兌換並開票。混合艙等以最高艙等計算。表列區域與艙等不保證航班或機位存在。'];
 rule.groupLabel='出發區域';
 rule.routeLabel='抵達區域';
 rule.options=rows;
 rule.bands=rows.map(([to,,,from])=>from+' → '+to);
 rule.grid=rows.map(row=>row[1]);
}
const sponsor=(id=selected.id)=>aliases[id]||id;
const titles={own:'自家航班',same:'同聯盟',cross:'跨聯盟',other:'其他夥伴'};
const allianceNames={star:'星空聯盟',sky:'天合聯盟',one:'寰宇一家'};
const carrierName=id=>byId.get(id)?.zh||extra[id]||id;
const carrierTag=id=>id?carrierName(id)+' '+id:'請選擇執飛航空';
const allianceOf=id=>byId.get(id)?.alliance;
const relation=(from,to)=>{
 const a=allianceOf(from),b=allianceOf(to);
 return a&&b?(a===b?'same':'cross'):'other';
};
const networksById=new Map(),reverseIndex=new Map(),rulesByPair=new Map();
const pairKey=(from,to,m)=>[from,to,m].join('/');
const preferred=['BR','CI','JX','NH','JL','SQ','CX','KE','TG','UA','DL','QF','BA','LH','AF','KL','AA','AC','QR','AS'];
const rank=id=>preferred.includes(id)?preferred.indexOf(id):100;
const byRank=(a,b)=>rank(a)-rank(b)||a.localeCompare(b);
for(const [from,program] of Object.entries(programs)){
 const groups={own:true};
 for(const kind of ['u','t'])for(const rule of program[kind]||[]){
  for(const to of rule.to){
   const group=relation(from,to);
   (groups[group]??={u:[],t:[]})[kind].push(to);
   if(!reverseIndex.has(to))reverseIndex.set(to,new Map());
   const plans=reverseIndex.get(to);
   if(!plans.has(from))plans.set(from,[]);
   plans.get(from).push(kind);
   rulesByPair.set(pairKey(from,to,kind),rule);
  }
 }
 for(const g of Object.values(groups))if(g!==true)for(const opts of [g.u,g.t])opts.sort(byRank);
 networksById.set(from,groups);
}
// Shared-account airlines can be partners of the programme's lead carrier.
// Keep their own flights on the first tab.
for(const [id,owner] of Object.entries(aliases)){
 const filtered={own:true};
 for(const [rel,opts] of Object.entries(networksById.get(owner))){
  if(rel==='own')continue;
  const u=opts.u.filter(to=>to!==id),t=opts.t.filter(to=>to!==id);
  if(u.length||t.length)filtered[rel]={u,t};
 }
 networksById.set(id,filtered);
}
const optionsFor=id=>networksById.get(id)||{own:true};
let network='own',operator='';
const partnerKey=()=>[selected.id,network,mode].join('/');
const partnerRule=()=>rulesByPair.get(pairKey(sponsor(),operator,mode));

const key=()=>selected.id+'-'+mode;
const content=()=>awards[selected.id][mode];
const bounded=(val,size)=>{const i=Number(val);return Number.isInteger(i)&&i>=0&&i<size?i:0};
function positions(fromURL=false){
 if(fromURL){
  network=params.get('network')||'own';
  operator=params.get('partner')?.toUpperCase()||'';
  if(operator)network=operator===selected.id?'own':relation(sponsor(),operator);
 }
 const groups=optionsFor(selected.id);
 if(!groups[network]||network==='own'){network='own';operator=''}
 if(network!=='own'){
  const opts=groups[network];
  if(fromURL&&operator&&!opts[preference].includes(operator)){
   const alternative=preference==='t'?'u':'t';
   if(opts[alternative].includes(operator))preference=alternative;
  }
  mode=opts[preference].length?preference:(preference==='t'?'u':'t');
  const savedPartner=saved.get(partnerKey());
  if(!opts[mode].includes(operator))operator=opts[mode].includes(savedPartner?.operator)?savedPartner.operator:opts[mode][0];
  route=bounded(fromURL?params.get('route'):savedPartner?.operator===operator?savedPartner.route:0,partnerRule()?.bands?.length);
  const wanted=fromURL?params.get('direction'):savedPartner?.operator===operator?savedPartner.direction:'';
  level=0;
  direction=mode==='u'&&partnerDirections(partnerRule(),route).includes(wanted)?wanted:'';
  booking=(fromURL?params.get('rbd'):savedPartner?.operator===operator?savedPartner.booking:'')?.toUpperCase()||'';
  originCabin=mode==='u'&&(fromURL?params.get('cabin'):savedPartner?.operator===operator&&savedPartner.originCabin)||'';
  if(mode!=='u')booking='';
  return;
 }
 mode=selected.awardMode? 't':preference;
 const c=content().chart,previous=saved.get(key());
 const requestedRoute=fromURL?params.get('route'):previous?.route;
 const routeIndex=fromURL&&c?.routeIds&&requestedRoute!=null?
  c.routeIds.findIndex(ids=>ids.includes(Number(requestedRoute))):requestedRoute;
 route=bounded(routeIndex??c?.defaultRoute,c?.options.length);
 level=bounded(fromURL?params.get('level'):previous?.level,c?.levels?.length);
 booking=(fromURL?params.get('rbd'):previous?.booking)?.toUpperCase()||'';
 originCabin=mode==='u'&&(fromURL?params.get('cabin'):previous?.originCabin)||'';
 if(mode!=='u')booking='';
 const wanted=fromURL?params.get('direction'):previous?.direction;
 setDirection(fromURL&&params.has('route')&&wanted&&c&&!routesFor(content(),wanted).some(([i])=>i===route)?'':wanted);
}
function saveSelection(){
 if(network==='own')saved.set(key(),{route,level,booking,direction,originCabin});
 else saved.set(partnerKey(),{route,operator,direction,booking,originCabin});
}
function remember(){
 saveSelection();
 const publicRoute=network==='own'?content().chart?.routeIds?.[route]?.[0]??route:route;
 const url=new URL(location.href);
 url.searchParams.set('airline',selected.id);
 url.searchParams.set('view',mode==='u'?'upgrade':'ticket');
 for(const [k,v] of [['network',network==='own'?'':network],['partner',network==='own'?'':operator],['route',publicRoute],['level',level],['rbd',booking],['cabin',originCabin],['direction',direction]]){
  if(v||(k==='route'&&network==='own'&&(content().chart?.zones||content().chart?.defaultRoute)))url.searchParams.set(k,String(v));else url.searchParams.delete(k);
 }
 if(network==='own'&&content().chart?.ana&&nhSelection()[0]!==nhPair(route)[0])url.searchParams.set('nhFrom',String(nh.from));
 else url.searchParams.delete('nhFrom');
 history.replaceState(null,'',url);
}
const planFilter=$('#planFilter');
planFilter.onchange=()=>{query.value='';renderList(true)};
function filtered(){
 const term=normal(query.value);
 const [group,kind,dir]=planFilter.value.split('-');
 const pool=!group?ordered:ordered.filter(a=>{
  if(group==='own')return !a.awardMode&&directionsFor(awards[a.id].u).includes(dir);
  const ops=optionsFor(a.id)[group]?.[kind];
  return !aliases[a.id]&&ops?.length&&(!dir||ops.some(to=>partnerBand(a.id,to,dir)>=0));
 });
 if(!term)return pool;
 const exact=pool.filter(a=>[a.id,a.code,a.icao].some(s=>s&&term===normal(s)));
 return exact.length?exact:pool.filter(a=>keys.get(a.id).includes(term));
}
function renderList(reveal=false){
 const shown=filtered();
 $('#count').textContent=shown.length+' 筆';
 $('#reset').hidden=!query.value;
 list.innerHTML=shown.map(a=>'<button class="air" type="button" data-id="'+a.id+'" aria-pressed="'+(selected===a)+'">'+tail(a)+'<span>'+esc(a.zh)+'</span><small>'+esc(a.code)+'</small></button>').join('')||
  '<div class="zero">找不到符合的航空公司<button type="button" data-clear>顯示全部</button></div>';
 list.scrollTop=0;
 const on=list.querySelector('[aria-pressed=true]');
 if(reveal&&on){
  const delta=on.getBoundingClientRect().top-list.getBoundingClientRect().top;
  if(delta+on.offsetHeight>list.clientHeight)list.scrollTop=delta-list.clientHeight/2;
 }
}
function resetSearch(){query.value='';planFilter.value='';renderList(true);query.focus({preventScroll:true})}
// Reset the reading position only when the overall context changes.
function revealSelection(){
 const top=$('.detail').getBoundingClientRect().top;
 if(mobile.matches&&top<0)window.scrollBy(0,top);
}
function choose(id){
 if(planFilter.value){
  const [group,kind]=planFilter.value.split('-');
  network=group;preference=kind;operator='';
 }else if(selected.id!==id){network='own';operator=''}
 selected=byId.get(id);positions();
 AtlasMemory.record(id);
 const dir=planFilter.value.split('-')[2];
 if(dir&&network==='own'){booking='';setDirection(dir)}
 else if(dir){
  const match=to=>partnerBand(sponsor(),to,dir)>=0;
  if(!match(operator))operator=optionsFor(selected.id)[network].u.find(match);
  if(!partnerDirections(partnerRule(),route).includes(dir))route=partnerBand(sponsor(),operator,dir);
  direction=dir;
 }
 if(picker.open)picker.close();
 for(const b of list.querySelectorAll('.air'))b.setAttribute('aria-pressed',String(b.dataset.id===selected.id));
 draw();remember();
 revealSelection();
 if(!mobile.matches&&$('.carrier').getBoundingClientRect().top<0)$('.carrier').scrollIntoView({block:'start'});
}
query.addEventListener('input',()=>renderList());
query.onkeydown=e=>{
 if(e.isComposing)return;
 if(e.key==='Enter'&&filtered().length){e.preventDefault();choose(filtered()[0].id)}
 if(e.key==='ArrowDown'){e.preventDefault();list.querySelector('.air')?.focus()}
 if(e.key==='Escape'&&query.value){e.preventDefault();resetSearch()}
};
$('#reset').onclick=resetSearch;
list.onclick=e=>{
 const b=e.target.closest('[data-id]');
 if(b)choose(b.dataset.id);
 if(e.target.closest('[data-clear]'))resetSearch();
};
$('#open').onclick=()=>{
 picker.append($('#chooser'));
 query.value='';
 picker.showModal();
 renderList(true);
 $('#dismiss').focus({preventScroll:true});
};
$('#dismiss').onclick=()=>picker.close();
picker.onclick=e=>{if(e.target===picker&&e.clientY<picker.getBoundingClientRect().top)picker.close()};
picker.onclose=()=>{$('#picker').append($('#chooser'));query.value='';planFilter.value='';renderList(true)};
mobile.addEventListener('change',()=>{
 if(picker.open)picker.close();else renderList(true);
 draw();
 if($('#upgradeSheet').open&&$('#sheetBody').querySelector('table'))renderUpgradeDialog(false);
});
$('#tabs').onclick=e=>{
 const b=e.target.closest('[data-mode]');
 if(!b||b.dataset.mode===mode)return;
 const previous=network==='own'?content().chart:null;
 const prior=previous&&(previous.compare||previous.linkRoutes)?previous.options[route][0]:null;
 preference=b.dataset.mode;positions();
 if(prior&&(content().chart?.compare||content().chart?.linkRoutes)){
  const next=content().chart.options.findIndex(([label])=>label===prior);
  if(next>=0)route=next;
 }
 draw();remember();revealSelection();
};
const line=text=>esc(text).replace(/(\d[\d,]*) (哩|點|公里|元|英鎊|美元|小時|分鐘|Avios)/g,'$1&nbsp;$2');
const rules=p=>'<table aria-label="'+esc(selected.zh+names[mode])+'"><tbody>'+p.rows.map(([k,v])=>'<tr><th scope="row">'+esc(k)+'</th><td>'+line(v)+'</td></tr>').join('')+'</tbody></table>';
// Use only the codes published for this award. A ticket and an upgrade
// in the same physical cabin may require different booking classes.
function band(value){return Array.isArray(value)?value[level]:value}
function cabinInfo(label){
 if(band(label).includes('國內線另含'))return {title:band(label),codes:[]};
 const match=band(label).trim().match(/^(.*?)(?:\s+|^)([A-Z](?:\/[A-Z])*)$/);
 return match?{title:match[1],codes:match[2].split('/')}:{title:band(label),codes:[]};
}
function cabin(label,active=''){
 const {title,codes}=cabinInfo(label);
 const value=codes.map(c=>c===active?'<mark>'+esc(c)+'</mark>':esc(c)).join('<wbr>/');
 return '<span class="cabin">'+esc(title)+'</span>'+(value?'<span class="booking">'+value+'</span>':'');
}
// A direction requires an explicit pair of cabins. Booking codes alone are
// ambiguous across carriers, and a product called a suite need not be First.
let direction='';
const directions={'':'全部升等',into:'經濟 → 豪經',business:'經濟 → 商務',from:'豪經 → 商務',
 first:'商務 → 頭等',ecoFirst:'經濟 → 頭等',premiumFirst:'豪經 → 頭等',domestic:'北美頭等艙',studio:'商務套房',residence:'頭等 → 官邸'};
function upgradeLeg([source,target]){
 const src=Array.isArray(source)?source[0]:source,dest=Array.isArray(target)?target[0]:target;
 const premium=/(?:豪經艙|豪華經濟艙|優選經濟艙|超級經濟艙|舒適經濟艙|樂享經濟艙|明珠經濟艙)/;
 const economy=!premium.test(src)&&/經濟艙|^Economy Prime|^Clásica |^AM Plus /.test(src);
 if(/北美頭等艙|美國國內線頭等艙/.test(dest))return 'domestic';
 if(/商務套房|Business Studio/.test(dest))return 'studio';
 if(src==='頭等艙'&&dest==='The Residence')return 'residence';
 if(/頭等艙|新航套房|La Première/.test(dest)){
  if(/商務艙/.test(src))return 'first';
  if(economy)return 'ecoFirst';
  if(premium.test(src))return 'premiumFirst';
  return '';
 }
 if(premium.test(dest))return economy?'into':'';
 if(/商務艙|Business Premier|Delta One|Upper Class|Prestige/.test(dest)){
  if(premium.test(src))return 'from';
  if(economy)return 'business';
 }
 return '';
}
function legsIn(rows){
 const found=new Set(rows.map(upgradeLeg));
 return Object.keys(directions).filter(d=>d&&found.has(d));
}
function directionsFor(p){
 if(!p||p.seatsOnly)return [];
 return legsIn(p.chart?p.chart.options.flatMap(o=>o[1]):p.rbd||[]);
}
function routesFor(p,dir){
 return (p.chart?.options||[]).flatMap(([label,rows],i)=>!dir||rows.some(r=>upgradeLeg(r)===dir)?[[i,label]]:[]);
}
function setDirection(dir){
 const p=content();
 direction=mode==='u'&&dir&&directionsFor(p).includes(dir)?dir:'';
 if(direction&&p.chart){
  const choices=routesFor(p,direction);
  if(!choices.some(([i])=>i===route))route=choices[0][0];
 }
}
function partnerDirections(p,index){
 if(!p||!(p.headers||p.head))return [];
 return legsIn(p.grid?.[index]||p.rows||[]);
}
function partnerBand(from,to,dir){
 const p=rulesByPair.get(pairKey(from,to,'u'));
 return p?(p.grid||[p.rows]).findIndex((_,i)=>partnerDirections(p,i).includes(dir)):-1;
}
// Some original codes have only a restriction, never a price. Scope them
// to the selected method and cabin before applying a saved filter.
function fareChecks(p){
 if(mode!=='u'||!p.checks)return new Map();
 const checks=new Map();
 for(const rule of p.checks){
  if(rule.routes&&!rule.routes.includes(route))continue;
  if(rule.levels&&!rule.levels.includes(level))continue;
  if(direction&&rule.legs&&!rule.legs.includes(direction))continue;
  for(const code of rule.codes.split('/'))checks.set(code,rule);
 }
 return checks;
}
// A fare family can have its own upgrade table without a unique booking code.
// Keep the one common rate when an airline doesn't split a route by fare.
function fareRows(p){
 const rows=p.chart?p.chart.options[route][1]:p.rbd||[];
 const family=p.chart?.rowLabels?.[level];
 return family&&rows.length>1?rows.filter(([name])=>name.includes(family)):rows;
}
// A published booking-class chart identifies the original cabin. Keep it
// separate from explicit upgrade eligibility, even when both are searchable.
function referenceFares(p,rows){
 if(!p.lookup||mode!=='u')return [];
 const names=new Set(rows.filter(r=>!direction||upgradeLeg(r)===direction).map(r=>r[0]));
 return p.lookup.filter(group=>!group.routes||group.routes.includes(route))
  .filter(group=>!group.levels||group.levels.includes(level))
  // A paid cabin can span multiple fare brands with different rates.
  .flatMap(group=>Object.entries(group.codes).map(([name,codes])=>({
   name,codes:codes.split('/'),note:group.note,appliesTo:group.appliesTo||[name]
  }))).filter(ref=>ref.appliesTo.some(name=>names.has(name)));
}
function codePicker(id,codes,referenceOnly=[],checks=new Map()){
 const items=codes.map(v=>{
  const status=checks.get(v)?.status||(referenceOnly.includes(v)?'僅對照':'');
  return [v,v+' 艙'+(status?' · '+status:'')];
 });
 return codes.length?pickerHTML(id,'原票子艙等',[['',referenceOnly.length||checks.size?'全部原票艙碼':'全部子艙等'],...items],booking):'';
}
function pickerHTML(id,label,values,current){
 return '<label class="route"><span aria-hidden="true" class="routeValue">'+esc(values.find(v=>v[0]===current)?.[1]||'')+
 '</span><select id="'+id+'" aria-label="'+esc(label)+'">'+values.map(([key,name])=>'<option value="'+esc(key)+'" '+(key===current?'selected':'')+'>'+esc(name)+'</option>').join('')+'</select>'+ic('chevron')+'</label>';
}
// Route 0–2 remain direct-flight examples for old links. Zone rates use
// the same numeric route in upgrade and whole-ticket mode.
let lastZone=awards.SQ.u.chart.defaultRoute,lastExample=0;
function zonePickers(chart){
 const zonal=route>=sqZoneOffset;
 const tabs='<div class="sqViews" role="group" aria-label="查詢方式">'+
  [['zones','13 航區查詢'],['examples','直飛範例']].map(([key,name])=>
  '<button type="button" data-sq="'+key+'" aria-pressed="'+(zonal===(key==='zones'))+'">'+name+'</button>').join('')+'</div>';
 if(!zonal){
  lastExample=route;
  return tabs+pickerHTML('routes',chart.label,chart.options.slice(0,sqZoneOffset).map(([name],i)=>[i,name]),route);
 }
 lastZone=route;
 const [origin,dest]=sqZonePair(route);
 const zone=(id,title,v)=>'<div><span class="zoneLabel">'+title+'</span>'+pickerHTML(id,title,sqZoneLabels,v)+'</div>';
 return tabs+'<div class="zonePickers">'+zone('sqOrigin','出發航區',origin)+
  '<button id="sqSwap" type="button" aria-label="對調出發與抵達航區" title="對調航區"><span aria-hidden="true">⇄</span></button>'+
  zone('sqDest','抵達航區',dest)+'</div>';
}
function changeSQRoute(index,focus){
 route=index;
 draw();remember();$(focus)?.focus({preventScroll:true});
}
// A market can use a different calendar or even a different fare on the return.
// Keep each direction addressable by the existing route parameter.
function expandMarkets(c,markets){
 for(const [from,to,fare,out,back,returnFare=fare] of markets){
  const i=c.options.length;
  function add(a,b,key,calendar,reverse){
   c.options.push([a===b?a+'國內線':a+' → '+b,c.fares[key],c.notes?.[key]||'',{from:a,to:b,calendar,reverse}]);
  }
  add(from,to,fare,out,from===to?i:i+1);
  if(from!==to)add(to,from,c.useTicketMarkets?fare:returnFare,back,i);
 }
}
for(const {t,u} of Object.values(awards)){
 if(t.chart?.markets)expandMarkets(t.chart,t.chart.markets);
 // Korean Air uses the same calendar and regions, but its upgrade rates
 // are independent of the award-ticket chart in both directions.
 if(u?.chart?.useTicketMarkets){
  expandMarkets(u.chart,t.chart.markets);
  u.chart.season=t.chart.season;
 }
}
const seasonState=new WeakMap();
function tripFor(c){
 if(!seasonState.has(c))seasonState.set(c,{byDate:false,out:'',back:''});
 return seasonState.get(c);
}
function marketSelectors(c){
 const {from,to}=c.options[route][3];
 const origins=[...new Set(c.options.map(o=>o[3].from))];
 const choices=c.options.flatMap((o,i)=>o[3].from===from?[[i,o[3].to===from?from+'國內線':o[3].to]]:[]);
 const select=(id,label,values,current)=>'<div><span class="zoneLabel">'+label+'</span>'+pickerHTML(id,label,values,current)+'</div>';
 const fromList=origins.map(a=>{
  // Preserve the destination if possible, otherwise reverse or use a valid pair.
  const find=b=>c.options.findIndex(o=>o[3].from===a&&o[3].to===b);
  const next=a===from?route:a!==to&&find(to)>=0?find(to):find(from)>=0?find(from):c.options.findIndex(o=>o[3].from===a);
  return [next,a];
 });
 return '<div class="zonePickers nhZones">'+select('marketFrom','出發地',fromList,route)+
  '<button type="button" id="marketSwap" aria-label="對調出發地與目的地"><span aria-hidden="true">⇄</span></button>'+
  select('marketTo','目的地',choices,route)+'</div>';
}
function seasonControls(c){
 const trip=tripFor(c),dates=!!c.options[route][3]?.calendar,active=dates&&trip.byDate;
 const places=c.markets?marketSelectors(c):pickerHTML('routes',c.label,c.options.map(([name],i)=>[i,name]),route);
 const tabs='<div class="leveled nhModes" role="group" aria-label="搭乘季節">'+
  c.levels.map((s,i)=>'<button type="button" data-level="'+i+'" aria-pressed="'+(!active&&i===level)+'">'+esc(s)+'</button>').join('')+
  (dates?'<button type="button" data-trip-date aria-pressed="'+active+'">依日期</button>':'')+'</div>';
 const {start,end}=c.season;
 const input=(id,label,value)=>'<label>'+label+'<input id="'+id+'" type="date" min="'+start+'" max="'+end+'" value="'+esc(value)+'"></label>';
 const fields=active?'<div class="nhDates">'+input('tripOut','去程日期',trip.out)+input('tripBack','回程日期（選填）',trip.back)+'</div>':'';
 return places+tabs+fields+'<div id="matrix" aria-live="polite"></div>';
}
// The default season only applies inside the published period.
function travelSeason({start,end,normal,calendars},key,date){
 const years=calendars[key];
 if(!date||date<start||date>end||!years?.[date.slice(0,4)]||!/^\d{4}-\d{2}-\d{2}$/.test(date))return -1;
 const day=new Date(date+'T00:00:00Z');
 if(!Number.isFinite(day.getTime())||day.toISOString().slice(0,10)!==date)return -1;
 const index=nhSeason({years},date);
 return index<0?normal:index;
}
function travelTable(p){
 const c=p.chart,trip=tripFor(c),{start,end}=c.season;
 const [title,rows,note,leg]=c.options[route];
 const [,returns,,reverse]=c.options[leg.reverse];
 const {out,back}=trip;
 const message=s=>'<p class="nhMessage">'+esc(s)+'</p>';
 const limit=start+' 至 '+end;
 if(!out)return message('請選去程日期，可加選回程試算同艙等總額。適用期間為 '+limit+'。');
 const a=travelSeason(c.season,leg.calendar,out),b=travelSeason(c.season,reverse.calendar,back);
 if(a<0||back&&b<0)return message('此航線僅能試算 '+limit+' 的搭乘日期，其他日期請查官網。');
 if(back&&back<out)return message('回程日期不可早於去程日期。');
 const prefix=note?'<p class="context">'+line(note)+'</p>':'';
 const label='去程 '+c.levels[a]+(back?' · 回程 '+c.levels[b]:'')+'（哩）';
 const columns=back?['艙等','去程','回程','來回合計']:['艙等','單程哩程'];
 const body=rows.map(([name,prices])=>{
  const one=prices[a],two=returns.find(r=>r[0]===name)?.[1][b];
  const values=back?[one,two,two==null?null:one+two]:[one];
  const code=p.rbd?.find(r=>r[0]===name)?.[1];
  const tag=code?'<span class="booking ticketCode">'+esc(code)+'</span>':'';
  return '<tr><th scope="row">'+esc(name)+tag+'</th>'+values.map(n=>'<td>'+(n==null?'—':n.toLocaleString('en-US'))+'</td>').join('')+'</tr>';
 }).join('');
 return prefix+'<p class="nhSummary">'+esc(label)+'</p><table class="amounts nhTotal w'+columns.length+'" aria-label="'+esc(title+' '+label)+'"><thead><tr>'+
  columns.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>';
}

// ANA publishes one row per unordered zone pair. Preserve the two existing
// route IDs and use the same price in either direction, including on reload.
const nhChart=awards.NH.t.chart;
const nh={from:Number(params.get('nhFrom')),byDate:false,out:'',back:''};
const nhPair=i=>nhChart.options[i][3];
function nhRoute(a,b){
 return a===b?-1:nhChart.options.findIndex(o=>o[3].includes(a)&&o[3].includes(b));
}
function nhSelection(){
 const [a,b]=nhPair(route);
 return nh.from===b?[b,a]:[a,b];
}
function changeNH(id,value){
 const [from,to]=nhSelection();
 const origin=id==='nhSwap'?to:id==='nhFrom'?Number(value):from;
 let dest=id==='nhSwap'?from:id==='nhTo'?Number(value):to;
 if(id==='nhFrom'&&nhRoute(origin,dest)<0)dest=nhRoute(origin,from)>=0?from:1;
 const next=nhRoute(origin,dest);
 if(next<0)return;
 nh.from=origin;
 route=next;
 if(!nhPair(route).includes(1))nh.byDate=false;
 draw();remember();$('#'+id)?.focus({preventScroll:true});
}
// The source calendar lists inclusive MMDD ranges for each season.
// Never extrapolate into dates outside the published calendar.
function nhSeason(calendar,date){
 if(!/^\d{4}-\d\d-\d\d$/.test(date))return -1;
 const year=calendar.years[date.slice(0,4)],day=date.slice(5).replace('-','');
 return year?.findIndex(s=>s.split(' ').some(interval=>{
  const [a,b]=interval.split('-');
  return a<=day&&day<=b;
 }))??-1;
}
function nhCalendars(){
 const pair=nhPair(route);
 return nhChart.ana.calendars.filter(c=>c.zones.some(z=>pair.includes(z)));
}
function nhControls(){
 const c=nhChart,[from,to]=nhSelection(),japan=nhPair(route).includes(1);
 const zones=Object.entries(c.ana.zones).map(([id,name])=>[+id,name]);
 const picker=(id,label,items,current)=>'<div><span class="zoneLabel">'+label+'</span>'+pickerHTML(id,label,items,current)+'</div>';
 const selectors='<div class="zonePickers nhZones">'+picker('nhFrom','出發區域',zones,from)+
  '<button type="button" id="nhSwap" aria-label="對調出發與目的區域"><span aria-hidden="true">⇄</span></button>'+
  picker('nhTo','目的區域',zones.filter(([z])=>nhRoute(from,z)>=0),to)+'</div>';
 const dates=japan&&nh.byDate;
 const tabs='<div class="leveled nhModes" role="group" aria-label="搭乘季節">'+
  c.levels.map((s,i)=>'<button type="button" data-level="'+i+'" aria-pressed="'+(!dates&&level===i)+'">'+esc(s)+'</button>').join('')+
  (japan?'<button type="button" data-nh-date aria-pressed="'+dates+'">依日期</button>':'')+'</div>';
 const input=(id,label,value)=>'<label>'+label+'<input id="'+id+'" type="date" min="2026-01-01" max="2028-03-31" value="'+esc(value)+'"></label>';
 const fields=dates?'<div class="nhDates">'+input('nhOut','去程日期',nh.out)+input('nhBack','回程日期（選填）',nh.back)+'</div>':'';
 const text=japan?'':'<p class="context">經日本轉機，請按起訖區域查表。各航段季節不同時，請向 ANA 確認適用季節。</p>';
 return selectors+text+tabs+fields+'<div id="matrix" aria-live="polite"></div>';
}
function nhGuide(){
 const {zones,cities}=nhChart.ana;
 const pair=nhPair(route),calendars=nhCalendars();
 const details=(title,body)=>'<details class="nhGuide"><summary>'+esc(title)+ic('chevron')+'</summary>'+body+'</details>';
 const date=s=>Number(s.slice(0,2))+'/'+Number(s.slice(2));
 const ranges=s=>s.split(' ').map(r=>'<span>'+r.split('-').map(date).join('–')+'</span>').join('、');
 const calendar=calendars.map(cal=>'<h4>'+esc(cal.label)+'</h4>'+
  Object.entries(cal.years).map(([year,periods])=>'<section><b>'+year+' 年'+(year==='2028'?'（至 3 月 31 日）':'')+'</b><dl>'+
   periods.map((s,i)=>'<dt>'+esc(nhChart.levels[i])+'</dt><dd>'+ranges(s)+'</dd>').join('')+'</dl></section>').join('')).join('');
 const list='<dl>'+Object.entries(zones).map(([id,name])=>'<dt>第 '+id+' 區</dt><dd><b>'+esc(name)+'</b>'+
  (id==='1'?'':' · '+esc(cities[id]))+'</dd>').join('')+'</dl>';
 const correction=pair.includes(1)&&pair.includes(7)?'<p class="sourceNote">頭等艙淡季單程依 ANA 官方 PDF 列為 82,500 哩，來回為 165,000 哩。</p>':'';
 return correction+details('查看淡旺季日期',calendar)+details('查看各區域包含的城市',list);
}
function nhDatedTable(){
 const {out,back}=nh,cal=nhCalendars()[0];
 const [title,rows]=nhChart.options[route];
 const message=s=>'<p class="nhMessage">'+esc(s)+'</p>';
 if(!out)return message('選擇去程日期查單程哩程。加選回程日期可計算同艙等來回總額。');
 const a=nhSeason(cal,out),b=nhSeason(cal,back);
 if(a<0||back&&b<0)return message('目前只收錄 2026 年 1 月 1 日至 2028 年 3 月 31 日的季節表。');
 if(back&&back<out)return message('回程日期不可早於去程日期。');
 const label='去程 '+nhChart.levels[a]+(back?' · 回程 '+nhChart.levels[b]:'')+'（哩）';
 const columns=back?['艙等','去程','回程','來回合計']:['艙等','單程哩程'];
 const body=rows.map(([name,prices])=>{
  const values=back?[prices[a],prices[b],prices[a]+prices[b]]:[prices[a]];
  return '<tr><th scope="row">'+esc(name)+'</th>'+values.map(n=>'<td>'+n.toLocaleString('en-US')+'</td>').join('')+'</tr>';
 }).join('');
 return '<p class="nhSummary">'+esc(label)+'</p><table class="amounts nhTotal w'+columns.length+'" aria-label="'+esc(title+' '+label)+'"><thead><tr>'+
  columns.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>';
}
function distanceGuide(guide){
 if(!guide)return '';
 const [title,description,example]=guide;
 const illustration=example?'<small>'+esc(example)+'</small>':'';
 const detail=mobile.matches&&example?
  '<details class="sample"><summary>查看計算範例'+ic('chevron')+'</summary>'+illustration+'</details>':illustration;
 return '<div class="fareGuide"><b>'+esc(title)+'</b>'+esc(description)+detail+'</div>';
}
// Selecting a new group always lands on a published route. Both controls
// share the flat route index used by deep links, history and saved choices.
function groupedPickers(c,partner=false){
 const group=c.options[route][3],first=new Map(),choices=[];
 c.options.forEach(([name,,,key],i)=>{
  if(!first.has(key))first.set(key,i);
  if(key===group)choices.push([i,name]);
 });
 const pick=(id,title,items,value)=>'<div><span class="zoneLabel">'+esc(title)+'</span>'+pickerHTML(id,title,items,value)+'</div>';
 return '<div class="zonePickers routeGroups">'+pick('routeGroup',c.groupLabel,[...first].map(([key,i])=>[i,key]),first.get(group))+
  pick(partner?'band':'routes',partner?c.routeLabel:c.label,choices,route)+'</div>';
}
// Whole tickets retain the published route and season selectors.
function controls(p){
 if(p.chart?.ana)return nhControls();
 if(p.chart?.season)return seasonControls(p.chart);
 const c=p.chart;
 const destinations=c?.zones?zonePickers(c):c?.groupLabel?groupedPickers(c):
  c?.options.length>1?pickerHTML('routes',c.label,routesFor(p,''),route):'';
 const group=c?.levelLabel||(selected.id==='CI'?'兌換級別':'搭乘季節');
 const levels=c?.levels?'<div class="leveled" role="group" aria-label="'+esc(group)+'">'+c.levels.map((label,i)=>'<button data-level="'+i+'" type="button" aria-pressed="'+(i===level)+'">'+esc(label)+'</button>').join('')+'</div>':'';
 const scope=c?.options.length===1?[p.scope,c.options[0][0]].filter(Boolean).join(' · '):p.scope;
 const intro=scope&&!p.distanceGuide?'<p class="single">'+esc(scope)+'</p>':'';
 return intro+destinations+levels+'<div id="matrix" aria-live="polite"></div>';
}
// Reuse the source list so the next step follows the selected upgrade method.
function eligibilityLink(p){
 const v=p.verify;
 if(mode!=='u'||!v)return '';
 const label=v.levels?.[level]||v.routes?.[route]||v.source;
 const url=p.links.find(([name])=>name===label)?.[1];
 if(!url)return '';
 return '<a class="eligibilityLink" href="'+esc(sourceAddress(url)||'#')+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' <span aria-hidden="true">↗</span></a>';
}
function fareGuide(p,rows=[],refs=[],code=booking){
 const spec=p.levelGuides?.[level]||p.guides?.[route]||p.eligibility;
 if(!spec||mode!=='u')return '';
 const [title,description]=spec;
 const shown=refs.filter(ref=>!code||ref.codes.includes(code));
 const unmarked=code&&rows.some(r=>(!direction||upgradeLeg(r)===direction)&&
  !cabinInfo(r[0]).codes.length&&!r[0].includes('各艙碼')&&!refs.some(ref=>ref.appliesTo.includes(r[0])));
 const key=shown.map(({name,codes})=>'<div>'+cabin(name+' '+(code||codes.join('/')),code)+'</div>').join('');
 const lookup=key?'<div class="fareKey"><b>原票對照 · 須另查升等資格</b>'+key+'<small>'+
   esc([...new Set(shown.map(ref=>ref.note))].join(' '))+'</small></div>':'';
 return '<div class="fareGuide"><b>'+esc(title)+'</b> '+esc(description)+lookup+
  (unmarked?'<small>目前只列有對應艙碼的票種。清除艙碼篩選可查看其他方案。</small>':'')+eligibilityLink(p)+'</div>';
}
function zoneMessage(rows,upgrade){
 const values=rows.flatMap(r=>r.slice(upgrade?2:1)).filter(v=>v!==null);
 const marks=values.join(' ');
 const parts=[];
 const [from,to]=sqZonePair(route);
 if(values.every(v=>v==='?'||v==='!'))parts.push('這組航區與艙等沒有可直接套用的哩程，請向新航確認適用航班與條件。');
 else {
  if((from===4&&to===1)||(from===1&&to===4))parts.push('第 4 區也包含香港。查台北往返新加坡，請選「直飛範例」查看該航線的客艙。');
  else parts.push('航區表不代表有直飛航班或所有客艙，請核對當班機型與機位。');
  if(marks.includes('?'))parts.push('「另查」請洽 KrisFlyer 會員服務中心。');
 }
 if(marks.includes('!'))parts.push('正反向表格不一致的欄位以「洽新航」標示。');
 if(marks.includes('*'))parts.push('＊部分繞行或超距行程不適用。');
 if(marks.includes('†'))parts.push('† 僅限中途不停站的直飛行程。');
 if(rows.some(r=>r.at(-1)===null))parts.push('「—」僅有 Saver。');
 return '<p class="context zoneNote">'+esc(parts.join(' '))+'</p>';
}
// Omit the subset for the full comparison dialog. Inline results share the
// same price formatting, using only rows matched by the cabin and code.
function redemptionTable(p,subset=null){
 const c=p.chart;
 const [label,allRows,note]=c?c.options[route]:[p.scope,p.rbd,''];
 const upgrade=mode==='u';
 const rows=subset??(upgrade?fareRows(p):allRows);
 const columns=c?.columns||(upgrade?['原票艙等','升等後','兌換條件']:rows[0].length===3?['座艙','代碼','單程'+(p.unit||'點數')]:['座艙','酬賓票代碼']);
 const value=v=>{
  const n=band(v);
  return typeof n==='number'?n.toLocaleString('en-US')+'<small>'+esc(c?.unit||'哩')+'</small>':line(n);
 };
 const split=upgrade&&c?.compare&&!mobile.matches;
 const headings=split?['原票艙等','升等後',...columns.slice(1)]:columns;
 const head=headings.map(s=>'<th scope="col">'+esc(s)+'</th>').join('');
 const highlighted=upgrade&&!subset?selectedUpgradeRows(p,false):null;
 const active=subset?booking:'';
 const body=rows.map(row=>{
  const [name,...values]=row;
  const tr=highlighted?.has(row)?'<tr class="upMatch">':'<tr>';
  if(c?.compare){
   const dest=upgrade?values.shift():null;
   const origin=upgrade?cabin(name,active).replace(/ (Standard|Flexi)<\/span>/,'<span class="plan">$1</span></span>'):esc(name);
   const cells=values.map((n,i)=>{
    if(n===null)return '<td class="saverOnly" aria-label="僅提供 Saver">—</td>';
    const code=!upgrade&&p.rbd?.find(([s])=>s===name+' '+columns[i+1])?.[1];
    if(n==='?'||n==='!')return '<td class="referSQ">'+(n==='!'?'洽新航':'另查')+'</td>';
    const special=typeof n==='string'&&n.match(/^(\d+)([†*])$/);
    const rate=special?value(Number(special[1]))+'<sup>'+special[2]+'</sup>':value(n);
    return '<td>'+rate+(code?'<span class="booking ticketCode">'+esc(code)+'</span>':'')+'</td>';
   });
   const next=dest&&!split?'<span class="nextCabin">→ '+esc(dest)+'</span>':'';
   const target=split?'<td>'+cabin(dest)+'</td>':'';
   return tr+'<th scope="row">'+origin+next+'</th>'+target+cells.join('')+'</tr>';
  }
  if(upgrade){
   const rates=upgradeRates(row);
   const priceClass=typeof band(values[1])==='number'?'miles':'price';
   const showRates=rates.length>0;
   const price=showRates?rates.map(([condition,amount])=>
    '<span class="cabinRate"><span class="rateLabel">'+esc(condition)+'</span>'+value(amount)+'</span>'
   ).join(''):value(values[1]);
   return tr+'<th scope="row">'+cabin(name,active)+'</th><td>'+cabin(values[0])+'</td><td class="'+priceClass+'">'+price+'</td></tr>';
  }
  const code=c?p.rbd?.find(([s])=>s===name)?.[1]:null;
  const seat=!c?esc(name).replace(/ (Saver|Advantage|Classic|Upper Class)$/, '<span class="plan">$1</span>'):esc(name);
  return '<tr><th scope="row">'+seat+(code?'<span class="booking ticketCode">'+esc(code)+'</span>':'')+'</th>'+
   values.map(v=>'<td>'+value(v)+'</td>').join('')+'</tr>';
 }).join('');
 const desc=[selected.zh,c?.groupLabel&&c.options[route][3],label,c?.levels?.[level],names[mode],c&&rows.some(r=>typeof band(r.at(-1))==='number')?'單位為'+(c.unit||'哩'):''].filter(Boolean).join(' ');
 const style=split?'amounts compareGrid splitUpgrade':c?.compare?'amounts w3 compareGrid':upgrade?'upgradeGrid'+(c?'':' flexPrice'):'amounts w'+columns.length+(!c&&columns.length===3?' codePrice':'');
 const table='<table class="'+style+'" aria-label="'+esc(desc)+'"><thead><tr>'+head+'</tr></thead><tbody>'+body+'</tbody></table>';
 if(subset)return table;
 const overview=c?.zones&&route>=sqZoneOffset?zoneMessage(rows,upgrade):'';
 return fareGuide(p,rows,referenceFares(p,rows),'')+(note?'<p class="context">'+line(note)+'</p>':'')+overview+table;
}
function fillMatrix(){
 const p=content();
 if(p.chart?.season&&p.chart.options[route][3]?.calendar&&tripFor(p.chart).byDate){
  $('#matrix').innerHTML=travelTable(p);return;
 }
 const dated=p.chart?.ana&&nh.byDate&&nhPair(route).includes(1);
 const note=p.chart?.ana&&!dated?'<p class="sourceNote">來回欄限同季節、同艙等。跨季請將去、回程單程哩程相加。</p>':'';
 $('#matrix').innerHTML=dated?nhDatedTable():redemptionTable(p)+note;
}
function tableTitle(p,upgrade,structured){
 if(p.chart?.headline)return p.chart.headline;
 if(p.chart?.compare)return upgrade?'單程升等哩程':'單程兌換哩程';
 if(!structured)return upgrade?'升等條件與方式':'機票兌換方式';
 if(!upgrade)return p.chart?(p.chart.unit==='點'?'酬賓機票所需點數':'酬賓機票所需哩程'):'酬賓票訂位艙等';
 if(!p.chart)return '升等艙別與條件';
 const unit=p.chart.unit||'哩';
 return '每航段升等'+({點:'點數',公里:'公里數',哩:'哩程',Avios:' Avios'}[unit]||unit);
}
function displayPanel(p){
 if(mode==='u')return upgradePanel(p);
 const structured=!!(p.chart||p.rbd);
 const title=tableTitle(p,false,structured);
 const type=p.type;
 const head='<div class="meta"><h3>'+title+'</h3><span'+(p.pending?' class="pending"':'')+'>'+esc(type)+(p.pending?' · 待確認':'')+'</span></div>';
 const text=p.note?'<p class="sourceNote">'+line(p.note)+'</p>':'';
 const tip=!/折抵|未查得/.test(type)?'<p class="tip">'+ic('info')+'<span>酬賓機票仍可能另收稅金、燃油附加費或開票費。可換機位以訂位時為準。</span></p>':'';
 const guidance=structured&&p.rows.length?'<dl>'+p.rows.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+line(v)+'</dd>').join('')+'</dl>':'';
 const details=guidance?(p.chart?'<details><summary>訂位與開票規則'+ic('chevron')+'</summary>'+guidance+'</details>':'<div class="supplement">'+guidance+'</div>'):'';
 return head+distanceGuide(p.distanceGuide)+(structured?controls(p):fareGuide(p)+rules(p))+(p.chart?.ana?nhGuide():'')+detailsForScope(details,text,tip,!!p.chart)+sources(p.links);
}
function detailsForScope(details,text,tip,hasChart){
 return hasChart?text+tip+details:details+text+tip;
}
function sources(links){
 const content='<div class="sources">'+links.map(([label,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(sourceAddress(url)||'#')+'">'+esc(label)+'</a>').join('')+'</div>';
 if(!mobile.matches||links.length<2)return content;
 return '<details class="referenceLinks"><summary>兌換資料來源（'+links.length+'）'+ic('chevron')+'</summary>'+content+'</details>';
}
function carrierPicker(ids,id,active,label){
 const opts=ids.map(i=>'<option value="'+i+'" '+(i===active?'selected':'')+'>'+esc(carrierTag(i))+'</option>').join('');
 const symbol=byId.has(active)?tail(byId.get(active)):'';
 return '<label class="operating">'+symbol+'<span class="opName"><span>'+esc(label)+'</span><b>'+esc(carrierTag(active))+'</b></span><select id="'+id+'" aria-label="'+esc(label)+'">'+opts+'</select>'+ic('chevron')+'</label>';
}
function partnerMatrix(p,subset=null){
 const original=p.headers||p.head;
 const rows=subset??(p.grid?p.grid[route]:p.rows);
 const upgrade=mode==='u'&&partnerHasFares(p);
 const desktop=upgrade&&!mobile.matches;
 // Some partners put the cabin and charge together. Split only when every
 // row has an explicit charge or condition, leaving cabin-only rules intact.
 const separate=desktop&&original.length===2&&rows.every(row=>upgradeOffer(row,true).inline);
 const head=separate?[original[0],'升等後',original[1].replace(/^(升等後|目標艙等)[與及]/,'')]:original;
 const hdr=head?'<thead><tr>'+head.map(k=>'<th scope="col">'+esc(k)+'</th>').join('')+'</tr></thead>':'';
 const rowLabel=k=>{
  if(mode==='u'&&head&&cabinInfo(k).codes.length)return cabin(k,subset?booking:'');
  if(p.grid&&mode==='t'&&/ [A-Z]$/.test(k))return esc(k.slice(0,-2))+'<span class="booking ticketCode">'+esc(k.slice(-1))+'</span>';
  return line(k);
 };
 const highlighted=upgrade&&!subset?selectedUpgradeRows(p,true):null;
 const body=rows.map(row=>{
  const [k,...vals]=row;
  const first=(highlighted?.has(row)?'<tr class="upMatch">':'<tr>')+'<th scope="row">'+rowLabel(k)+'</th>';
  if(desktop){
   const {target,inline}=upgradeOffer(row,true);
   const rest=separate?[inline]:vals.slice(1);
   return first+'<td>'+cabin(separate?target:vals[0])+'</td>'+rest.map(v=>
    '<td class="'+(typeof v==='number'||/^[0-9,]+ (哩|點|公里)$/.test(v)?'miles':'price')+'">'+
    (typeof v==='number'?v.toLocaleString('en-US')+'<small>'+esc(p.unit||'哩')+'</small>':line(v))+'</td>').join('')+'</tr>';
  }
  return first+vals.map(v=>'<td>'+(typeof v==='number'?v.toLocaleString('en-US')+'<small>'+esc(p.unit||'哩')+'</small>':line(v))+'</td>').join('')+'</tr>';
 }).join('');
 const caption=[selected.zh,carrierName(operator),names[mode],p.bands?.[route],p.grid?'單位為'+(p.unit||'哩'):''].filter(Boolean).join(' ');
 const style=desktop?'upgradeGrid'+(head.length===2?' cabinOnly':''):
  p.grid?'amounts w'+head.length+(mode==='u'?' awardUp':''):'partnerRows';
 return '<table class="'+style+'" aria-label="'+esc(caption)+'">'+hdr+'<tbody>'+body+'</tbody></table>';
}
function drawPartner(){
 const p=partnerRule(),ids=optionsFor(selected.id)[network][mode],from=sponsor();
 const single=ids.length===1;
 const start=allianceNames[allianceOf(from)],end=allianceNames[allianceOf(operator)];
 const desc=network==='same'?start:network==='cross'?start+' → '+end:(end||'個別合作');
 const aliased=selected.id!==from?'<p class="programSource">以 '+esc(byId.get(from).program.name)+' 帳戶兌換，適用'+esc(carrierName(from))+'公布的夥伴規則。</p>':'';
 const who=single?'<div class="operating fixed">'+(byId.has(operator)?tail(byId.get(operator)):'')+'<span class="opName"><span>執飛航空</span><b>'+esc(carrierTag(operator))+'</b></span></div>':carrierPicker(ids,'operating',operator,'執飛航空');
 const top='<div class="meta"><h3>'+names[mode]+'<small>'+(single?'':' · '+ids.length+' 家')+'</small></h3><span>'+esc(desc)+'</span></div>';
 $('#alert').textContent=selected.zh+'，'+titles[network]+'，'+carrierName(operator)+'，'+names[mode];
 if(mode==='u'){
  $('#panel').innerHTML=upgradePanel(p,true,top+aliased+who);
  return;
 }
 const filters=p.groupLabel?groupedPickers(p,true):p.bands?pickerHTML('band',p.routeLabel,p.bands.map((v,i)=>[i,v]),route):'';
 const note=p.note?'<p class="sourceNote">'+line(p.note)+'</p>':'';
 const tip='<p class="tip">'+ic('info')+'<span>須有開放給此計畫的獎勵機位，稅金及附加費另計。</span></p>';
 const hint=network==='cross'?'<details class="crossHelp"><summary>跨聯盟升等如何確認？'+ic('chevron')+'</summary><p>目前僅確認這組夥伴可兌換機票。購票前請向哩程計畫客服提供執飛航空、班號與原票訂位代碼，確認有無升等合作、所需哩程及可用機位。</p></details>':'';
 const guide=distanceGuide(p.ticketGuide??programs[from].ticketGuide);
 const upcoming=p.upcomingGrid?'<details class="crossHelp"><summary>2026/12/28 起新制哩程（同區間）'+ic('chevron')+'</summary>'+partnerMatrix(p,p.upcomingGrid[route])+'<p class="sourceNote">11 區完整新制哩程表請見下方官方 PDF。</p></details>':'';
 $('#panel').innerHTML=top+aliased+who+'<p class="pairScope">'+line(p.scope)+'</p>'+guide+filters+'<div id="partnerMatrix" aria-live="polite">'+partnerMatrix(p)+'</div>'+upcoming+note+tip+hint+sources(p.links);
}
$('#network').onclick=e=>{
 const b=e.target.closest('[data-network]');
 if(!b||b.dataset.network===network)return;
 network=b.dataset.network;operator='';positions();draw();remember();revealSelection();
};
// Only explicitly verified own mileage products qualify. Do not infer from an
// alliance or treat paid upgrades, vouchers, PlusPoints or a cash offset as miles.
function reverseOwnKinds(id){
 const a=byId.get(id),v=awards[id];
 if(!a||!v||a.awardMode==='info')return [];
 const own=[];
 const noUpgrade=new Set(['會員服務','付費升等','付費變更票種','機場付費升等','依航班確認','依航班查詢','點數升等券','PlusPoints 升等','點數或刷卡競標']);
 const noTicket=new Set(['未查得','回饋金折抵','點數折抵','夥伴兌換']);
 if(!a.awardMode&&!v.u.pending&&!noUpgrade.has(v.u.type)&&v.u.links?.length&&(v.u.chart||v.u.rbd))own.push('u');
 if(!v.t.pending&&!noTicket.has(v.t.type)&&v.t.links?.length&&(v.t.chart||v.t.rbd||v.t.rows?.length))own.push('t');
 return own;
}
function reverseFor(to){
 const plans=new Map(reverseIndex.get(to)||[]);
 const own=reverseOwnKinds(to);
 const ids=[...(own.length?[to]:[]),...[...plans.keys()].filter(id=>id!==to).sort(byRank)];
 const items=ids.map(id=>{
  const isOwn=id===to;
  const kinds=isOwn?own:[...new Set(plans.get(id))];
  const buttons=kinds.map(kind=>{
   const path='?airline='+encodeURIComponent(id)+(isOwn?'':'&amp;network='+relation(id,to)+'&amp;partner='+encodeURIComponent(to))+'&amp;view='+(kind==='u'?'upgrade':'ticket');
   const label=kind==='u'?'升等':'換票';
   return '<a href="'+path+'" aria-label="用'+esc(carrierName(id))+'哩程'+label+'搭乘'+esc(carrierName(to))+'">'+label+'</a>';
  }).join('');
  return '<li data-reverse-plan="'+esc(id)+'">'+tail(byId.get(id))+'<div><b>'+esc(carrierTag(id))+'</b><small>'+esc(byId.get(id).program.name)+'</small><span class="reverseRelation">'+(isOwn?'自家計畫':titles[relation(id,to)])+'</span></div>'+buttons+'</li>';
 }).join('');
 $('#reverseList').innerHTML='<p class="opCount">已收錄 '+(own.length?'1 個自家計畫、':'')+ids.filter(id=>id!==to).length+' 個夥伴計畫</p>'+(items?'<ul>'+items+'</ul>':'<p class="reverseEmpty">本站尚未收錄適用的計畫，請直接向航空公司確認。</p>');
}
let reverseOperator='';
function setReverse(to){
 const ids=[...new Set([...reverseIndex.keys(),...ordered.map(a=>a.id)])].sort(byRank);
 reverseOperator=ids.includes(to)?to:'';
 ids.unshift('');
 $('#opFilter').innerHTML=carrierPicker(ids,'reverseOp',reverseOperator,'想搭的航空公司');
 if(reverseOperator)reverseFor(reverseOperator);else $('#reverseList').innerHTML='';
}
function reverseURL(open){
 const url=new URL(location.href);
 if(open){url.searchParams.set('reverse','1');if(reverseOperator)url.searchParams.set('operator',reverseOperator);else url.searchParams.delete('operator')}
 else{url.searchParams.delete('reverse');url.searchParams.delete('operator')}
 history.replaceState(null,'',url);
}
function openReverse(force){
 // Persist the underlying selection as the return target, independent of the dialog.
 remember();
 const current=network==='own'?selected.id:operator;
 setReverse(force??(reverseOperator||current));
 $('#reverse').showModal();
 reverseURL(true);
}
$('#reverseOpen').onclick=()=>openReverse();
$('#reverseClose').onclick=()=>$('#reverse').close();
$('#reverse').addEventListener('close',()=>reverseURL(false));
$('#opFilter').onchange=e=>{setReverse(e.target.value);reverseURL(true);$('#reverseOp').focus({preventScroll:true})};

function draw(){
 $('#panel').classList.toggle('upgradePanel',mode==='u');
 const a=selected,p=content();

 document.title=a.zh+'・'+(a.awardMode==='info'?'會員服務說明':a.awardMode==='ticket'?'機票兌換方式':names[mode])+'｜航空公司圖鑑';
 $('#chosen').innerHTML='<div class="airName">'+tail(a)+'<h2>'+esc(a.zh)+'</h2><small>'+esc(a.code)+'</small>'+AtlasMemory.button(a)+'</div><p>'+(network==='own'?'':'<span class="planRole">哩程計畫</span>')+esc(a.program.name)+'</p>';
 $('#brand').src='../marks/logo/'+a.id+'.png';
 $('#profile').href='../?airline='+a.id;
 // 主導航是整頁主題切換，不應攜帶預設或上次選取的航空公司；明確的 profile 連結才開啟航空資料。
 for(const link of document.querySelectorAll('[data-directory-topic]'))link.href='../?topic='+link.dataset.directoryTopic;
 $('#profile').innerHTML=ic('book')+esc(a.zh)+'的會員制度與旅行資訊';
 const groups=optionsFor(a.id),other=network!=='own';
 const networks=$('#network');
 networks.hidden=Object.keys(groups).length===1;
 const focused=networks.contains(document.activeElement);
 networks.innerHTML=Object.entries(titles).filter(([key])=>groups[key]).map(([key,label])=>'<button type="button" data-network="'+key+'" aria-controls="panel" aria-pressed="'+(key===network)+'">'+label+'</button>').join('');
 if(focused)networks.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 const hideModes=other?!(groups[network].u.length&&groups[network].t.length):!!a.awardMode;
 for(const b of document.querySelectorAll('#tabs [data-mode]'))b.hidden=hideModes;
 $('#tabs').classList.toggle('reverseOnly',hideModes);
 if(other)document.title=a.zh+' → '+carrierName(operator)+'・'+names[mode]+'｜航空公司圖鑑';
 for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
 if(other){
  drawPartner();return;
 }else if(a.awardMode==='info'){
  $('#panel').innerHTML='<div class="meta"><h3>座艙升等與免費票兌換</h3></div><p class="summaryText">目前未查得 '+esc(a.program.name)+' 提供哩程升艙或酬賓機票。選位與票價優惠請查閱航空公司規定。</p>'+sources([...awards[a.id].u.links,...p.links]);
 }else{
  $('#panel').innerHTML=displayPanel(p);
  if(mode==='t'&&(p.chart||p.rbd))fillMatrix();
 }
 $('#alert').textContent=a.zh+'，'+(a.awardMode==='info'?'會員服務':names[mode]+'，'+p.type);
}
$('#panel').onchange=e=>{
 if(network!=='own'){
  if(e.target.id==='operating'){
   operator=e.target.value;route=0;booking='';originCabin='';
   if(!partnerDirections(partnerRule(),route).includes(direction))direction='';
   draw();remember();
   $('#operating')?.focus({preventScroll:true});
  }else if(e.target.id==='band'||e.target.id==='routeGroup'){
   route=Number(e.target.value);
   if(!partnerDirections(partnerRule(),route).includes(direction))direction='';
   drawPartner();remember();$('#'+e.target.id)?.focus({preventScroll:true});
  }else if(e.target.id==='partnerCode'){
   booking=e.target.value;
   drawPartner();remember();$('#partnerCode')?.focus({preventScroll:true});
  }
  return;
 }
 if(e.target.id==='tripOut'||e.target.id==='tripBack'){
  tripFor(content().chart)[e.target.id==='tripOut'?'out':'back']=e.target.value;
  fillMatrix();return;
 }
 if(e.target.id==='nhFrom'||e.target.id==='nhTo'){
  changeNH(e.target.id,e.target.value);return;
 }
 if(e.target.id==='nhOut'||e.target.id==='nhBack'){
  nh[e.target.id==='nhOut'?'out':'back']=e.target.value;
  fillMatrix();return;
 }
 if(e.target.id==='sqOrigin'||e.target.id==='sqDest'){
  const [from,to]=sqZonePair(route),v=Number(e.target.value);
  changeSQRoute(e.target.id==='sqOrigin'?sqZoneIndex(v,to):sqZoneIndex(from,v),'#'+e.target.id);
  return;
 }
 if(e.target.id==='upgradeDate'){
  const c=content().chart;
  tripFor(c).out=e.target.value;
  draw();remember();$('#upgradeDate')?.focus({preventScroll:true});return;
 }
 if(['routes','routeGroup','marketFrom','marketTo'].includes(e.target.id)){
  route=Number(e.target.value);
  if(mode==='u'&&content().chart.filterBy==='method')booking='';
 }else if(e.target.id==='rbd')booking=e.target.value;
 else return;
 const focus=e.target.id;
 draw();remember();$('#'+focus)?.focus({preventScroll:true});
};
$('#closeSheet').onclick=()=>$('#upgradeSheet').close();
$('#upgradeSheet').onclick=e=>{
 if(e.target!==$('#upgradeSheet'))return;
 const box=e.target.getBoundingClientRect();
 if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)e.target.close();
};
$('#panel').onclick=e=>{
 if(e.target.closest('#marketSwap')){
  route=content().chart.options[route][3].reverse;
  draw();remember();$('#marketSwap').focus({preventScroll:true});return;
 }
 if(e.target.closest('#nhSwap')){changeNH('nhSwap');return}
 const sq=e.target.closest('[data-sq],#sqSwap');
 if(sq){
  if(sq.id==='sqSwap'){
   const [from,to]=sqZonePair(route);
   changeSQRoute(sqZoneIndex(to,from),'#sqSwap');
  }else if(sq.getAttribute('aria-pressed')!=='true'){
   changeSQRoute(sq.dataset.sq==='zones'?lastZone:lastExample,'[data-sq="'+sq.dataset.sq+'"]');
  }
  return;
 }
 const action=e.target.closest('[data-origin],[data-code],[data-level],[data-up-help],[data-up-table],[data-nh-date],[data-trip-date]');
 if(!action)return;
 const data=action.dataset;
 if('upHelp' in data||'upTable' in data){openUpgradeDialog('upHelp' in data);return}
 if(action.getAttribute('aria-pressed')==='true')return;
 if('tripDate' in data){
  tripFor(content().chart).byDate=true;draw();
  $('#tripOut').focus({preventScroll:true});return;
 }
 if('nhDate' in data){
  nh.byDate=true;draw();
  $('#nhOut').focus({preventScroll:true});
  return;
 }
 let focus;
 if('origin' in data){originCabin=data.origin;booking='';focus='[data-origin]'}
 else if('code' in data){booking=data.code;focus='[data-code]'}
 else{
  if(network==='own'&&content().chart?.ana)nh.byDate=false;
  if(network==='own'&&content().chart?.season){
   const trip=tripFor(content().chart);
   trip.byDate=false;
   if(mode==='u')trip.out='';
  }
  level=Number(data.level);focus='[data-level]';
 }
 draw();remember();
 $('#panel '+focus+'[aria-pressed="true"]')?.focus({preventScroll:true});
};
AtlasMemory.init({lookup:id=>profileById.get(id),open:id=>{
 if(ordered.some(a=>a.id===id)){planFilter.value='';query.value='';choose(id);renderList(true)}
 else location.href='../?topic=brand&airline='+encodeURIComponent(id);
}});
positions(true);
if(requestedBrand&&!params.has('reverse')&&selected.id===requestedBrand.id)AtlasMemory.record(selected.id);
renderList(true);draw();
saveSelection();
if(params.get('reverse')==='1')openReverse(params.get('operator')?.toUpperCase()??'');
