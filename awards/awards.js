'use strict';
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
 ['亞洲與美洲、歐洲',[2],null,'適用於四艙等航班。']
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
  if(!partnerCodes(partnerRule()).includes(booking))booking='';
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
 const wanted=fromURL?params.get('direction'):previous?.direction;
 setDirection(fromURL&&params.has('route')&&wanted&&c&&!routesFor(content(),wanted).some(([i])=>i===route)?'':wanted);
}
function remember(){
 if(network==='own')saved.set(key(),{route,level,booking,direction});
 else saved.set(partnerKey(),{route,operator,direction,booking});
 const publicRoute=network==='own'?content().chart?.routeIds?.[route]?.[0]??route:route;
 const url=new URL(location.href);
 url.searchParams.set('airline',selected.id);
 url.searchParams.set('view',mode==='u'?'upgrade':'ticket');
 for(const [k,v] of [['network',network==='own'?'':network],['partner',network==='own'?'':operator],['route',publicRoute],['level',level],['rbd',booking],['direction',direction]]){
  if(v||(k==='route'&&network==='own'&&content().chart?.zones))url.searchParams.set(k,String(v));else url.searchParams.delete(k);
 }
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
});
$('#tabs').onclick=e=>{
 const b=e.target.closest('[data-mode]');
 if(!b||b.dataset.mode===mode)return;
 const previous=network==='own'?content().chart:null;
 const prior=previous&&(previous.compare||previous.linkRoutes)?previous.options[route][0]:null;
 preference=b.dataset.mode;positions();
 if(prior&&(content().chart?.compare||content().chart?.linkRoutes)){
  const next=content().chart.options.findIndex(([label])=>label===prior);
  if(next>=0){
   route=next;
   if(direction&&!routesFor(content(),direction).some(([i])=>i===route))direction='';
   if(!eligible().includes(booking))booking='';
  }
 }
 draw();remember();revealSelection();
};
const line=text=>esc(text).replace(/(\d[\d,]*) (哩|點|公里|元|英鎊|美元|小時|分鐘|Avios)/g,'$1&nbsp;$2');
const rules=p=>'<table aria-label="'+esc(selected.zh+names[mode])+'"><tbody>'+p.rows.map(([k,v])=>'<tr><th scope="row">'+esc(k)+'</th><td>'+line(v)+'</td></tr>').join('')+'</tbody></table>';
// Use only the codes published for this award. A ticket and an upgrade
// in the same physical cabin may require different booking classes.
function band(value){return Array.isArray(value)?value[level]:value}
function cabinInfo(label){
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
 if(!eligible().includes(booking))booking='';
}
function legButtons(choices,rows,target,labels=directions){
 if(!choices.length)return '';
 if(choices.length===1&&rows.every(r=>upgradeLeg(r)===choices[0])){
  return '<div class="oneLeg" aria-label="升等方向">'+labels[choices[0]]+'</div>';
 }
 const dirs=['',...choices];
 return '<div class="cabinTabs" data-count="'+dirs.length+'" role="group" aria-label="升等方向">'+dirs.map(d=>
  '<button type="button" data-dir="'+d+'" aria-controls="'+target+'" aria-pressed="'+(d===direction)+'">'+labels[d]+'</button>'
 ).join('')+'</div>';
}
function directionControls(p){
 if(mode!=='u')return '';
 // Cabin choices follow the selected route or upgrade method in these tables.
 const local=p.chart?.compare||p.chart?.filterBy;
 const rows=local?p.chart.options[route][1]:p.chart?p.chart.options.flatMap(o=>o[1]):p.rbd||[];
 const labels=local&&rows.some(r=>r[1]==='新航套房')?{...directions,first:'商務 → 套房'}:directions;
 return legButtons(legsIn(rows),rows,'matrix',labels);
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
function fareOptions(){
 const p=content();
 if(mode!=='u')return {codes:[],referenceOnly:[]};
 const rows=fareRows(p);
 const direct=codesFor(rows);
 const refs=referenceFares(p,rows).flatMap(ref=>ref.codes);
 const checks=fareChecks(p);
 const codes=[...new Set([...direct,...refs,...checks.keys()])].sort();
 return {codes,checks,referenceOnly:codes.filter(code=>!direct.includes(code)&&!checks.has(code))};
}
// Options valid for the filter, including codes that show an exclusion.
function eligible(){return fareOptions().codes}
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
function partnerCodes(p){
 if(mode!=='u'||!(p?.head||p?.headers))return [];
 return codesFor(p.grid?.[route]||p.rows);
}
function codesFor(rows){
 return [...new Set(rows.filter(r=>!direction||upgradeLeg(r)===direction).flatMap(r=>cabinInfo(r[0]).codes))].sort();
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
 if(!legsIn(content().chart.options[route][1]).includes(direction))direction='';
 if(!eligible().includes(booking))booking='';
 draw();remember();$(focus)?.focus({preventScroll:true});
}
function distanceGuide(guide){
 if(!guide)return '';
 const [title,description,example]=guide;
 const illustration=example?'<small>'+esc(example)+'</small>':'';
 const detail=mobile.matches&&example?
  '<details class="sample"><summary>查看計算範例'+ic('chevron')+'</summary>'+illustration+'</details>':illustration;
 return '<div class="fareGuide"><b>'+esc(title)+'</b>'+esc(description)+detail+'</div>';
}
function controls(p){
 const c=p.chart;
 if(c?.zones){
  return '<p class="single">'+esc(p.scope)+'</p>'+zonePickers(c)+directionControls(p)+
   '<div class="selectors"><div id="byCode"></div></div><div id="matrix" aria-live="polite"></div>';
 }
 const opts=routesFor(p,c?.compare||c?.filterBy?'':direction);
 const destinations=opts.length>1?pickerHTML('routes',c.label,opts,route):c?.options.length>1?'<span class="singleRoute">'+esc(opts[0][1])+'</span>':'';
 const group=c?.levelLabel||(mode==='t'&&selected.id==='CI'?'兌換級別':'搭乘季節');
 const levels=c?.levels?'<div class="leveled" role="group" aria-label="'+esc(group)+'">'+c.levels.map((label,i)=>'<button data-level="'+i+'" type="button" aria-pressed="'+(i===level)+'">'+esc(label)+'</button>').join('')+'</div>':'';
 const scope=c?.options.length===1?[p.scope,c.options[0][0]].filter(Boolean).join(' · '):p.scope;
 const intro=scope&&!p.distanceGuide?'<p class="single">'+esc(scope)+'</p>':'';
 if(c?.filterBy){
  return intro+destinations+levels+directionControls(p)+
   '<div class="selectors"><div id="byCode"></div></div><div id="matrix" aria-live="polite"></div>';
 }
 return intro+directionControls(p)+'<div class="selectors">'+destinations+
  '<div id="byCode"></div></div>'+levels+'<div id="matrix" aria-live="polite"></div>';
}
function refreshFilters(){
 const {codes,referenceOnly,checks}=fareOptions();
 if(!codes.includes(booking))booking='';
 const wrap=$('#byCode');
 wrap.hidden=codes.length===0;
 wrap.innerHTML=codePicker('rbd',codes,referenceOnly,checks);
 const display=$('#routes')?.previousElementSibling;
 if(display)display.textContent=content().chart.options[route][0];
}
// Reuse the source list so the next step follows the selected upgrade method.
function eligibilityLink(p){
 const v=p.verify;
 if(mode!=='u'||!v)return '';
 const label=v.levels?.[level]||v.routes?.[route]||v.source;
 const url=p.links.find(([name])=>name===label)?.[1];
 if(!url)return '';
 return '<a class="eligibilityLink" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label)+' <span aria-hidden="true">↗</span></a>';
}
function fareGuide(p,rows=[],refs=[]){
 const spec=p.levelGuides?.[level]||p.guides?.[route]||p.eligibility;
 if(!spec||mode!=='u')return '';
 const [title,description]=spec;
 const shown=refs.filter(ref=>!booking||ref.codes.includes(booking));
 const unmarked=booking&&rows.some(r=>(!direction||upgradeLeg(r)===direction)&&
  !cabinInfo(r[0]).codes.length&&!r[0].includes('各艙碼')&&!refs.some(ref=>ref.appliesTo.includes(r[0])));
 const key=shown.map(({name,codes})=>'<div>'+cabin(name+' '+(booking||codes.join('/')),booking)+'</div>').join('');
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
function redemptionTable(p){
 const c=p.chart;
 const [label,allRows,note]=c?c.options[route]:[p.scope,p.rbd,''];
 const upgrade=mode==='u';
 const rows=upgrade?fareRows(p):allRows;
 const check=booking&&fareChecks(p).get(booking);
 if(check){
  const title=selected.zh+' '+(label||'')+' '+booking+' 艙升等限制';
  return '<table aria-label="'+esc(title)+'"><tbody><tr><th scope="row">'+
   '<span class="booking"><mark>'+esc(booking)+'</mark> 艙</span></th><td><strong>'+
   esc(check.status)+'</strong><br>'+line(check.note)+eligibilityLink(p)+'</td></tr></tbody></table>';
 }
 const columns=c?.columns||(upgrade?['原票艙等','升等後','兌換條件']:rows[0].length===3?['座艙','代碼','單程'+(p.unit||'點數')]:['座艙','酬賓票代碼']);
 const value=v=>{
  const n=band(v);
  return typeof n==='number'?n.toLocaleString('en-US')+'<small>'+esc(c?.unit||'哩')+'</small>':line(n);
 };
 const head=columns.map(s=>'<th scope="col">'+esc(s)+'</th>').join('');
 const refs=referenceFares(p,rows);
 // A fare family covering all codes within Economy cannot match a
 // Premium Economy booking just because both appear in this chart.
 const matchBooking=([name])=>!booking||cabinInfo(name).codes.includes(booking)||
  refs.some(ref=>ref.appliesTo.includes(name)&&ref.codes.includes(booking))||
  (name.includes('各艙碼')&&rows.some(([other])=>other.startsWith(name.split(' ')[0]+' ')&&cabinInfo(other).codes.includes(booking)));
 const matrix=rows.filter(r=>!upgrade||((!direction||upgradeLeg(r)===direction)&&matchBooking(r)));
 const body=matrix.map(row=>{
  const [name,...values]=row;
  if(c?.compare){
   const dest=upgrade?values.shift():null;
   const origin=upgrade?cabin(name,booking).replace(/ (Standard|Flexi)<\/span>/,'<span class="plan">$1</span></span>'):esc(name);
   const target=dest?'<span class="nextCabin">→ '+esc(dest)+'</span>':'';
   const cells=values.map((n,i)=>{
    if(n===null)return '<td class="saverOnly" aria-label="僅提供 Saver">—</td>';
    const code=!upgrade&&p.rbd?.find(([s])=>s===name+' '+columns[i+1])?.[1];
    if(n==='?'||n==='!')return '<td class="referSQ">'+(n==='!'?'洽新航':'另查')+'</td>';
    const special=typeof n==='string'&&n.match(/^(\d+)([†*])$/);
    const rate=special?value(Number(special[1]))+'<sup>'+special[2]+'</sup>':value(n);
    return '<td>'+rate+(code?'<span class="booking ticketCode">'+esc(code)+'</span>':'')+'</td>';
   });
   return '<tr><th scope="row">'+origin+target+'</th>'+cells.join('')+'</tr>';
  }
  if(upgrade){
   const rates=cabinRates.get(row);
   const priceClass=typeof band(values[1])==='number'?'miles':'price';
   // A premium cabin in the upgrade itself already identifies the configuration.
   const showRates=rates&&(rates.length===1?
    rates[0][0]!==withPE||!['into','from'].includes(upgradeLeg(row)):
    rates.some(([,amount])=>amount!==values[1]));
   const price=showRates?rates.map(([condition,amount])=>
    '<span class="cabinRate"><span class="rateLabel">'+esc(condition)+'</span>'+value(amount)+'</span>'
   ).join(''):value(values[1]);
   return '<tr><th scope="row">'+cabin(name,booking)+'</th><td>'+cabin(values[0])+'</td><td class="'+priceClass+'">'+price+'</td></tr>';
  }
  const code=c?p.rbd?.find(([s])=>s===name)?.[1]:null;
  const seat=!c?esc(name).replace(/ (Saver|Advantage|Classic|Upper Class)$/, '<span class="plan">$1</span>'):esc(name);
  return '<tr><th scope="row">'+seat+(code?'<span class="booking ticketCode">'+esc(code)+'</span>':'')+'</th>'+
   values.map(v=>'<td>'+value(v)+'</td>').join('')+'</tr>';
 }).join('');
 const desc=[selected.zh,label,c?.levels?.[level],names[mode],direction&&directions[direction],booking&&booking+' 艙',c&&rows.some(r=>typeof band(r.at(-1))==='number')?'單位為'+(c.unit||'哩'):''].filter(Boolean).join(' ');
 const style=c?.compare?'amounts w3 compareGrid':upgrade?'upgradeGrid'+(c?'':' flexPrice'):'amounts w'+columns.length+(!c&&columns.length===3?' codePrice':'');
 const overview=c?.zones&&route>=sqZoneOffset?zoneMessage(matrix,upgrade):'';
 return fareGuide(p,rows,refs)+(note?'<p class="context">'+line(note)+'</p>':'')+overview+'<table class="'+style+'" aria-label="'+esc(desc)+'"><thead><tr>'+head+'</tr></thead><tbody>'+body+'</tbody></table>';
}
function fillMatrix(){
 $('#matrix').innerHTML=redemptionTable(content());
}
function tableTitle(p,upgrade,structured){
 if(p.chart?.headline)return p.chart.headline;
 if(p.chart?.compare)return upgrade?'單程升等哩程':'單程兌換哩程';
 if(!structured)return upgrade?'升等條件與方式':'機票兌換方式';
 if(!upgrade)return p.chart?(p.chart.unit==='點'?'酬賓機票所需點數':'酬賓機票所需哩程'):'酬賓票訂位艙等';
 if(!p.chart)return !p.lookup&&!p.checks&&eligible().length?'可升等的子艙等':'升等艙別與條件';
 const unit=p.chart.unit||'哩';
 return '每航段升等'+({點:'點數',公里:'公里數',哩:'哩程',Avios:' Avios'}[unit]||unit);
}
function displayPanel(p){
 const upgrade=mode==='u';
 const structured=!!(p.chart||p.rbd);
 const title=tableTitle(p,upgrade,structured);
 const type=p.type;
 const head='<div class="meta"><h3>'+title+'</h3><span'+(p.pending?' class="pending"':'')+'>'+esc(type)+(p.pending?' · 待確認':'')+'</span></div>';
 const text=p.note?'<p class="sourceNote">'+line(p.note)+'</p>':'';
 const tip=!upgrade&&!/折抵|未查得/.test(type)?'<p class="tip">'+ic('info')+'<span>酬賓機票仍可能另收稅金、燃油附加費或開票費。可換機位以訂位時為準。</span></p>':'';
 const guidance=structured&&p.rows.length?'<dl>'+p.rows.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+line(v)+'</dd>').join('')+'</dl>':'';
 const details=guidance?(p.chart?'<details><summary>'+(upgrade?'適用票種與申請方式':'訂位與開票規則')+ic('chevron')+'</summary>'+guidance+'</details>':'<div class="supplement">'+guidance+'</div>'):'';
 return head+distanceGuide(p.distanceGuide)+(structured?controls(p):fareGuide(p)+rules(p))+detailsForScope(details,text,tip,!!p.chart)+sources(p.links);
}
function detailsForScope(details,text,tip,hasChart){
 return hasChart?text+tip+details:details+text+tip;
}
function sources(links){
 const content='<div class="sources">'+links.map(([label,url])=>'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(label)+'</a>').join('')+'</div>';
 if(!mobile.matches||links.length<2)return content;
 return '<details class="referenceLinks"><summary>兌換資料來源（'+links.length+'）'+ic('chevron')+'</summary>'+content+'</details>';
}
function carrierPicker(ids,id,active,label){
 const opts=ids.map(i=>'<option value="'+i+'" '+(i===active?'selected':'')+'>'+esc(carrierTag(i))+'</option>').join('');
 const symbol=byId.has(active)?tail(byId.get(active)):'';
 return '<label class="operating">'+symbol+'<span class="opName"><span>'+esc(label)+'</span><b>'+esc(carrierTag(active))+'</b></span><select id="'+id+'" aria-label="'+esc(label)+'">'+opts+'</select>'+ic('chevron')+'</label>';
}
function partnerMatrix(p){
 const head=p.headers||p.head;
 const all=p.grid?p.grid[route]:p.rows;
 const rows=mode==='u'?all.filter(r=>(!direction||upgradeLeg(r)===direction)&&(!booking||cabinInfo(r[0]).codes.includes(booking))):all;
 const hdr=head?'<thead><tr>'+head.map(k=>'<th scope="col">'+esc(k)+'</th>').join('')+'</tr></thead>':'';
 const rowLabel=k=>{
  if(mode==='u'&&head&&cabinInfo(k).codes.length)return cabin(k,booking);
  if(p.grid&&mode==='t'&&/ [A-Z]$/.test(k))return esc(k.slice(0,-2))+'<span class="booking ticketCode">'+esc(k.slice(-1))+'</span>';
  return line(k);
 };
 const body=rows.map(([k,...vals])=>'<tr><th scope="row">'+rowLabel(k)+'</th>'+vals.map(v=>'<td>'+(typeof v==='number'?v.toLocaleString('en-US')+'<small>'+esc(p.unit||'哩')+'</small>':line(v))+'</td>').join('')+'</tr>').join('');
 const caption=[selected.zh,carrierName(operator),names[mode],p.bands?.[route],direction&&directions[direction],booking&&booking+' 艙',p.grid?'單位為'+(p.unit||'哩'):''].filter(Boolean).join(' ');
 return '<table class="'+(p.grid?'amounts w'+head.length+(mode==='u'?' awardUp':''):'partnerRows')+'" aria-label="'+esc(caption)+'">'+hdr+'<tbody>'+body+'</tbody></table>';
}
function drawPartner(){
 const p=partnerRule(),ids=optionsFor(selected.id)[network][mode],from=sponsor();
 const single=ids.length===1;
 const start=allianceNames[allianceOf(from)],end=allianceNames[allianceOf(operator)];
 const desc=network==='same'?start:network==='cross'?start+' → '+end:(end||'個別合作');
 const aliased=selected.id!==from?'<p class="programSource">以 '+esc(byId.get(from).program.name)+' 帳戶兌換，適用'+esc(carrierName(from))+'公布的夥伴規則。</p>':'';
 const who=single?'<div class="operating fixed">'+(byId.has(operator)?tail(byId.get(operator)):'')+'<span class="opName"><span>執飛航空</span><b>'+esc(carrierTag(operator))+'</b></span></div>':carrierPicker(ids,'operating',operator,'執飛航空');
 const top='<div class="meta"><h3>'+names[mode]+'<small>'+(single?'':' · '+ids.length+' 家')+'</small></h3><span>'+esc(desc)+'</span></div>';
 const legs=mode==='u'?legButtons(partnerDirections(p,route),p.grid?.[route]||p.rows,'partnerMatrix'):'';
 const firstHint=direction==='first'?'<p class="context">僅限當班設有頭等艙並開放夥伴升等的航段。請向執飛航空確認機型及機位。</p>':'';
 const choose=p.bands?pickerHTML('band',p.routeLabel,p.bands.map((v,i)=>[i,v]),route):'';
 const codes=partnerCodes(p);
 if(!codes.includes(booking))booking='';
 const filters=choose||codes.length?'<div class="selectors">'+choose+codePicker('partnerCode',codes)+'</div>':'';
 const note=p.note?'<p class="sourceNote">'+line(p.note)+'</p>':'';
 const tip=mode==='t'?'<p class="tip">'+ic('info')+'<span>須有開放給此計畫的獎勵機位，稅金及附加費另計。</span></p>':'';
 const hint=network==='cross'&&mode==='t'?'<details class="crossHelp"><summary>跨聯盟升等如何確認？'+ic('chevron')+'</summary><p>目前僅確認這組夥伴可兌換機票。購票前請向哩程計畫客服提供執飛航空、班號與原票訂位代碼，確認有無升等合作、所需哩程及可用機位。</p></details>':'';
 const guide=mode==='t'?distanceGuide(p.ticketGuide??programs[from].ticketGuide):'';
 $('#panel').innerHTML=top+aliased+who+'<p class="pairScope">'+line(p.scope)+'</p>'+guide+legs+filters+firstHint+'<div id="partnerMatrix" aria-live="polite">'+partnerMatrix(p)+'</div>'+note+tip+hint+sources(p.links);
 $('#alert').textContent=selected.zh+'，'+titles[network]+'，'+carrierName(operator)+'，'+names[mode];
}
$('#network').onclick=e=>{
 const b=e.target.closest('[data-network]');
 if(!b||b.dataset.network===network)return;
 network=b.dataset.network;operator='';positions();draw();remember();revealSelection();
};
function reverseFor(to){
 const plans=reverseIndex.get(to);
 const ordered=[...plans.keys()].sort(byRank);
 const items=ordered.map(id=>{
  const buttons=plans.get(id).map(kind=>{
   const path='?airline='+id+'&amp;network='+relation(id,to)+'&amp;partner='+to+'&amp;view='+(kind==='u'?'upgrade':'ticket');
   const label=kind==='u'?'升等':'換票';
   return '<a href="'+path+'" aria-label="用'+esc(carrierName(id))+'哩程'+label+'搭乘'+esc(carrierName(to))+'">'+label+'</a>';
  }).join('');
  return '<li>'+tail(byId.get(id))+'<div><b>'+esc(carrierTag(id))+'</b><small>'+esc(byId.get(id).program.name)+'</small></div>'+buttons+'</li>';
 }).join('');
 $('#reverseList').innerHTML='<p class="opCount">已收錄 '+plans.size+' 個夥伴計畫</p><ul>'+items+'</ul>';
}
function setReverse(to){
 const ids=[...reverseIndex.keys()].sort(byRank);
 if(!to)ids.unshift('');
 $('#opFilter').innerHTML=carrierPicker(ids,'reverseOp',to,'想搭的航空公司');
 if(to)reverseFor(to);else $('#reverseList').innerHTML='';
}
$('#reverse').ontoggle=e=>{if(e.target.open){
 const current=network==='own'?selected.id:operator;
 setReverse(reverseIndex.has(current)?current:'');
}};
$('#opFilter').onchange=e=>{setReverse(e.target.value);$('#reverseOp').focus({preventScroll:true})};

function draw(){
 const a=selected,p=content();

 document.title=a.zh+'・'+(a.awardMode==='info'?'會員服務說明':a.awardMode==='ticket'?'機票兌換方式':names[mode])+'｜航空公司圖鑑';
 $('#chosen').innerHTML='<div class="airName">'+tail(a)+'<h2>'+esc(a.zh)+'</h2><small>'+esc(a.code)+'</small></div><p>'+(network==='own'?'':'<span class="planRole">哩程計畫</span>')+esc(a.program.name)+'</p>';
 $('#brand').src='../marks/logo/'+a.id+'.png';
 $('#profile').href='../?airline='+a.id;
 $('#profile').innerHTML=ic('book')+esc(a.zh)+'的會員制度與旅行資訊';
 const groups=optionsFor(a.id),other=network!=='own';
 const networks=$('#network');
 networks.hidden=Object.keys(groups).length===1;
 const focused=networks.contains(document.activeElement);
 networks.innerHTML=Object.entries(titles).filter(([key])=>groups[key]).map(([key,label])=>'<button type="button" data-network="'+key+'" aria-controls="panel" aria-pressed="'+(key===network)+'">'+label+'</button>').join('');
 if(focused)networks.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 $('#tabs').hidden=other?!(groups[network].u.length&&groups[network].t.length):!!a.awardMode;
 const rev=$('#reverse');
 rev.open=false;
 rev.hidden=false;
 if(other)document.title=a.zh+' → '+carrierName(operator)+'・'+names[mode]+'｜航空公司圖鑑';
 for(const b of document.querySelectorAll('[data-mode]'))b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
 if(other){
  drawPartner();return;
 }else if(a.awardMode==='info'){
  $('#panel').innerHTML='<div class="meta"><h3>座艙升等與免費票兌換</h3></div><p class="summaryText">目前未查得 '+esc(a.program.name)+' 提供哩程升艙或酬賓機票。選位與票價優惠請查閱航空公司規定。</p>'+sources([...awards[a.id].u.links,...p.links]);
 }else{
  $('#panel').innerHTML=displayPanel(p);
  if(p.chart||p.rbd){refreshFilters();fillMatrix()}
 }
 $('#alert').textContent=a.zh+'，'+(a.awardMode==='info'?'會員服務':names[mode]+'，'+p.type);
}
$('#panel').onchange=e=>{
 if(network!=='own'){
  if(e.target.id==='operating'){
   operator=e.target.value;route=0;booking='';
   if(!partnerDirections(partnerRule(),route).includes(direction))direction='';
   draw();remember();
   $('#operating')?.focus({preventScroll:true});
  }else if(e.target.id==='band'){
   route=Number(e.target.value);
   if(!partnerDirections(partnerRule(),route).includes(direction))direction='';
   drawPartner();remember();$('#band')?.focus({preventScroll:true});
  }else if(e.target.id==='partnerCode'){
   booking=e.target.value;
   drawPartner();remember();$('#partnerCode')?.focus({preventScroll:true});
  }
  return;
 }
 if(e.target.id==='sqOrigin'||e.target.id==='sqDest'){
  const [from,to]=sqZonePair(route),v=Number(e.target.value);
  changeSQRoute(e.target.id==='sqOrigin'?sqZoneIndex(v,to):sqZoneIndex(from,v),'#'+e.target.id);
  return;
 }
 if(e.target.id==='routes'){
  route=Number(e.target.value);
  if((content().chart?.compare||content().chart?.filterBy)&&mode==='u'){
   if(content().chart.filterBy==='method')booking='';
   if(!legsIn(content().chart.options[route][1]).includes(direction))direction='';
   if(!eligible().includes(booking))booking='';
   draw();remember();$('#routes')?.focus({preventScroll:true});return;
  }
  refreshFilters();
 }else if(e.target.id==='rbd'){
  booking=e.target.value;
  e.target.previousElementSibling.textContent=e.target.selectedOptions[0].textContent;
 }else return;
 fillMatrix();remember();
};
$('#panel').onclick=e=>{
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
 const d=e.target.closest('[data-dir]');
 if(d){
  if(direction===d.dataset.dir)return;
  booking='';
  if(network==='own')setDirection(d.dataset.dir);
  else direction=d.dataset.dir;
  draw();remember();
  $('#panel [data-dir][aria-pressed="true"]')?.focus({preventScroll:true});
  return;
 }
 const b=e.target.closest('[data-level]');
 if(!b)return;
 level=Number(b.dataset.level);
 for(const s of document.querySelectorAll('[data-level]'))s.setAttribute('aria-pressed',String(b===s));
 refreshFilters();fillMatrix();remember();
};
positions(true);
if(network==='own')saved.set(key(),{route,level,booking,direction});
renderList(true);draw();
