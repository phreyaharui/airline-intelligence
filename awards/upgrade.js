'use strict';
// The selected original cabin is independent of the destination cabin.
// Only published source labels identify a cabin. Never infer it from an RBD.
let originCabin='';
const originNames={economy:'經濟艙',premium:'豪經艙',business:'商務艙',first:'頭等艙',listed:'其他原票'};
function cabinKey(label){
 const s=band(label);
 if(/豪經艙|豪華經濟艙|優選經濟艙|超級經濟艙|舒適經濟艙|樂享經濟艙|明珠經濟艙/.test(s))return 'premium';
 if(/經濟艙|^Economy Prime|^Clásica |^AM Plus /.test(s))return 'economy';
 if(/商務艙|Business Premier|Business Studio|商務套房/.test(s))return 'business';
 if(/頭等艙|新航套房|La Première|The Residence/.test(s))return 'first';
 return 'listed';
}
function partnerHasFares(p){
 const head=p.headers||p.head;
 return !!head&&/原票/.test(head[0]);
}
const upgradeRows=(p,partner)=>partner?p.grid?.[route]||p.rows:fareRows(p);
const onlyUnique=values=>[...new Set(values)];
function originLabel(key,rows){
 const names=onlyUnique(rows.filter(r=>cabinKey(r[0])===key).map(r=>cabinInfo(r[0]).title));
 if(key==='listed'&&names.length===1)return names[0]||'表列艙碼';
 if(key==='premium'&&names.some(n=>n.includes('舒適艙或豪經艙')))return '舒適艙或豪經艙';
 return originNames[key];
}
function cabinOptions(p,partner,rows){
 const keys=Object.keys(originNames).filter(k=>rows.some(r=>cabinKey(r[0])===k));
 // A link from the old direction filter still identifies the original cabin.
 const legacy=direction&&rows.find(r=>upgradeLeg(r)===direction);
 direction='';
 if(legacy)originCabin=cabinKey(legacy[0]);
 if(!keys.includes(originCabin)){
  const byCode=booking&&keys.find(k=>{
   const group=rows.filter(r=>cabinKey(r[0])===k);
   return fareSelection(p,partner,group).codes.includes(booking);
  });
  originCabin=byCode||keys[0];
 }
 return keys;
}
function fareSelection(p,partner,rows){
 const direct=onlyUnique(rows.flatMap(r=>cabinInfo(r[0]).codes));
 const refs=partner?[]:referenceFares(p,rows);
 const legs=legsIn(rows);
 const checks=partner?new Map():new Map([...fareChecks(p)].filter(([,rule])=>
  !rule.legs||rule.legs.some(leg=>legs.includes(leg))));
 const refCodes=onlyUnique(refs.flatMap(ref=>ref.codes));
 const codes=onlyUnique([...direct,...refCodes,...checks.keys()]);
 const referenceOnly=refCodes.filter(code=>!direct.includes(code)&&!checks.has(code));
 // Do not offer an extra step when every published code returns the same options.
 const fixed=codes.length>0&&!refs.length&&!checks.size&&rows.every(r=>{
  const list=cabinInfo(r[0]).codes;
  return codes.every(c=>list.includes(c));
 });
 return {codes,referenceOnly,checks,refs,fixed};
}
function matchesCode([name],refs,rows,code){
 if(!code||cabinInfo(name).codes.includes(code))return true;
 if(refs.some(r=>r.appliesTo.includes(name)&&r.codes.includes(code)))return true;
 return name.includes('各艙碼')&&rows.some(([other])=>other.startsWith(name.split(' ')[0]+' ')&&cabinInfo(other).codes.includes(code));
}
function upgradeModel(p,partner){
 const all=upgradeRows(p,partner);
 const keys=cabinOptions(p,partner,all);
 const rows=all.filter(row=>cabinKey(row[0])===originCabin);
 const fares=fareSelection(p,partner,rows);
 if(!fares.codes.includes(booking))booking='';
 const check=fares.checks.get(booking);
 const visible=check?[]:rows.filter(r=>matchesCode(r,fares.refs,rows,booking));
 return {all,keys,rows,fares,check,visible};
}
// Reading the full table must not change the active search or its URL.
function selectedUpgradeRows(p,partner){
 const rows=upgradeRows(p,partner).filter(r=>cabinKey(r[0])===originCabin);
 const {refs,checks}=fareSelection(p,partner,rows);
 return new Set(checks.has(booking)?[]:rows.filter(r=>matchesCode(r,refs,rows,booking)));
}
function originControls(model,partner){
 const {all,keys,fares:{codes,referenceOnly,checks,fixed}}=model;
 const label='<span class="upLabel">原票艙等</span>';
 const tabs=keys.length===1?'<div class="upSingle">'+label+'<strong>'+esc(originLabel(keys[0],all))+'</strong></div>':
  label+'<div class="upTabs" role="group" aria-label="原票艙等">'+keys.map(k=>
   '<button type="button" data-origin="'+k+'" aria-pressed="'+(originCabin===k)+'">'+esc(originLabel(k,all))+'</button>').join('')+'</div>';
 let pick='';
 if(codes.length){
  const title=fixed?'適用訂位艙等代碼':'訂位艙等代碼<small>選填</small>';
  const help='<button type="button" class="upHelp" data-up-help aria-haspopup="dialog">'+ic('info')+'在哪裡看？</button>';
  let control;
  if(fixed)control='<div class="upFixed">'+codes.map(esc).join(' / ')+'</div>';
  else if(codes.length<=7&&!checks.size&&!referenceOnly.length){
   control='<div class="upCodes" data-size="'+(codes.length+1)+'" role="group" aria-label="訂位艙等代碼">'+['',...codes].map(c=>
    '<button type="button" data-code="'+esc(c)+'" aria-pressed="'+(booking===c)+'">'+esc(c||'全部')+'</button>').join('')+'</div>';
  }else control=codePicker(partner?'partnerCode':'rbd',codes,referenceOnly,checks);
  pick='<div class="upCode"><div class="upLabel"><span>'+title+'</span>'+help+'</div>'+control+'</div>';
 }
 return '<div class="upFields"><div>'+tabs+'</div>'+pick+'</div>';
}
function marketControls(p){
 const c=p.chart;
 if(!c)return '';
 if(c.zones)return zonePickers(c);
 if(c.groupLabel)return groupedPickers(c);
 const regions=c.useTicketMarkets?marketSelectors(c):c.options.length>1?pickerHTML('routes',c.label,routesFor(p,''),route):
  '<p class="singleRoute">'+esc(c.options[0][0])+'</p>';
 if(!c.levels)return regions;
 if(c.useTicketMarkets){
  const {out}=tripFor(c),{start,end}=c.season;
  const field='<div class="nhDates upgradeDate"><label>搭乘日期（選填）<input id="upgradeDate" type="date" min="'+start+'" max="'+end+'" value="'+esc(out)+'"></label>';
  if(out){
   const season=travelSeason(c.season,c.options[route][3].calendar,out);
   if(season<0)return regions+field+'<span>請選 '+start+' 至 '+end+' 的日期，或清除日期後自行選季節。</span></div>';
   level=season;
   return regions+field+'<strong>'+esc(c.levels[level])+' · 依出發地及日期判定</strong></div>';
  }
  return regions+field+levelButtons(c)+'</div>';
 }
 return regions+levelButtons(c);
}
function levelButtons(c){
 return '<div class="leveled" role="group" aria-label="'+esc(c.levelLabel||'票種')+'">'+c.levels.map((label,i)=>
  '<button type="button" data-level="'+i+'" aria-pressed="'+(i===level)+'">'+esc(label)+'</button>').join('')+'</div>';
}
function upgradeRates(row){
 const rates=cabinRates.get(row);
 if(!rates)return [];
 if(rates.length>1&&rates.every(([,v])=>v===row[2]))return [];
 if(rates.length===1&&rates[0][0]===withPE&&['into','from'].includes(upgradeLeg(row)))return [];
 return rates;
}
function upValue(n,unit){
 if(n===null)return '<span class="upMuted" aria-label="僅提供 Saver">—</span>';
 if(n==='?'||n==='!')return n==='!'?'洽新航':'另查';
 const mark=typeof n==='string'&&n.match(/^(\d+)([†*])$/);
 if(typeof n!=='number'&&!mark)return '<span class="upText">'+line(n)+'</span>';
 return '<strong class="upAmount">'+Number(mark?mark[1]:n).toLocaleString('en-US')+'<small>'+esc(unit)+'</small>'+
  (mark?'<sup>'+mark[2]+'</sup>':'')+'</strong>';
}
// Some partner tables publish the target and the price in one field.
function upgradeOffer(row,partner){
 const [source,to,...values]=row;
 let label=band(to),inline='';
 if(partner&&!values.length){
  const match=label.match(/^(.+?)(?: (\d[\d,]* (?:哩|點|公里))|，(.+))$/);
  if(match){label=match[1].replace(/^升/,'');inline=match[2]||match[3]}
 }
 const title=cabinInfo(label).title||label;
 return {row,source,title,target:label,inline,values:values.map(band),rates:upgradeRates(row)};
}
function sourceText(source){
 const {title,codes}=cabinInfo(source);
 const brand=title.replace(/^(經濟艙|豪經艙|豪華經濟艙|優選經濟艙|商務艙|頭等艙)(?= |$)/,'').trim();
 const name=brand||(!codes.length?title:'');
 return (codes.length?'<b>'+codes.map(esc).join('<wbr>/')+'</b>':'')+(name?'<span>'+esc(name)+'</span>':'');
}
function fareCard(group,p,partner,model){
 const {title}=group[0],key=cabinKey(title),unit=partner?p.unit||'哩':p.chart?.unit||'哩';
 const compare=!partner&&p.chart?.compare;
 const descriptor=partner?(p.headers||p.head).at(-1):p.chart?.columns.at(-1);
 const single=group.length===1?group[0]:null;
 const simple=single&&!single.rates.length&&!compare&&typeof single.values[0]==='number'&&
  !cabinInfo(single.source).title.replace(/^(經濟艙|豪經艙|豪華經濟艙|商務艙)( 經典| 尊寵| 靈活| 標準)?$/,'')&&
  (booking||model.fares.fixed||!model.fares.codes.length);
 const head='<h4><span class="upSeat">'+ic('seat')+'</span>'+esc(title)+'</h4>';
 const metric=simple?upValue(single.values[0],unit):
  compare?'<small>單程哩程</small>':descriptor&&group.some(o=>typeof o.values[0]==='number')?'<small>'+esc(descriptor)+'</small>':'';
 const bar='<div class="upTitle">'+head+metric+'</div>';
 let body='';
 const both=group[0].rates;
 const grid=group.length>1&&both.length===2&&group.every(o=>o.rates.length===2&&o.rates.every(([k,v],i)=>k===both[i][0]&&typeof v==='number'));
 if(grid||compare){
  const columns=compare?p.chart.columns.slice(1):both.map(([k])=>k);
  body='<table class="upGrid" aria-label="'+esc(title)+'所需'+esc(unit)+'"><thead><tr><th scope="col">原票</th>'+
   columns.map(label=>'<th scope="col">'+esc(label)+'</th>').join('')+'</tr></thead><tbody>'+
   group.map(o=>'<tr><th scope="row">'+sourceText(o.source)+'</th>'+
    (compare?o.values:o.rates.map(([,v])=>v)).map(v=>'<td>'+upValue(v,unit)+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
 }else if(!simple){
  body=group.map(o=>{
   const original=sourceText(o.source);
   const row=(left,right)=>'<div class="upLine"><div class="upFare">'+left+'</div><div class="upPrice">'+right+'</div></div>';
   if(o.rates.length){
    const showSource=group.length>1||(!booking&&!model.fares.fixed&&cabinInfo(o.source).codes.length);
    return (showSource?'<div class="upFamily">'+original+'</div>':'')+
     o.rates.map(([condition,v])=>row(/^[兩四]艙等$/.test(condition)?'限'+esc(condition)+'航班':esc(condition),upValue(v,unit))).join('');
   }
   const cost=o.inline?line(o.inline):o.values.map(v=>upValue(v,unit)).join(' ');
   return cost?row(original,cost):'<div class="upFamily">'+original+'</div>';
  }).join('');
 }
 return '<article class="upCard '+key+'">'+bar+body+'</article>';
}
function upgradeResults(p,partner,model){
 const {rows,visible,fares,check}=model;
 const guide=partner?'':fareGuide(p,rows,fares.refs);
 if(check)return '<div class="upRestriction"><b>'+esc(booking)+' 艙 · '+esc(check.status)+'</b><p>'+line(check.note)+'</p>'+eligibilityLink(p)+'</div>';
 const zones=p.chart?.zones&&route>=sqZoneOffset?zoneMessage(visible,true):'';
 const extra=partner&&visible.some(r=>upgradeLeg(r)==='first')?'<p class="context">限當班設有頭等艙並開放夥伴升等的航段，請確認機型及機位。</p>':'';
 const intro=guide+zones+extra;
 if(!mobile.matches)return intro+(partner?partnerMatrix(p,visible):redemptionTable(p,visible));
 const groups=new Map();
 for(const row of visible){
  const item=upgradeOffer(row,partner);
  if(!groups.has(item.title))groups.set(item.title,[]);
  groups.get(item.title).push(item);
 }
 const order=Object.keys(originNames);
 const cards=[...groups.values()].sort((a,b)=>order.indexOf(cabinKey(a[0].title))-order.indexOf(cabinKey(b[0].title)));
 return intro+'<div class="upCards">'+cards.map(g=>fareCard(g,p,partner,model)).join('')+'</div>';
}
function upToolbar(title){
 return '<div class="upToolbar"><h3>'+esc(title)+'</h3><button type="button" data-up-table aria-haspopup="dialog">'+ic('table')+'查看全表</button></div>';
}
function upgradeGuide(guide){
 if(!guide)return '';
 return '<details class="upDistance"><summary>'+esc(guide[0])+ic('chevron')+'</summary>'+
  guide.slice(1).filter(Boolean).map(t=>'<p>'+line(t)+'</p>').join('')+'</details>';
}
function upgradeMethods(methods){
 if(!methods)return '';
 return '<h3 class="upMethodsTitle">升等方式</h3><dl class="upMethods">'+methods.summary.map(([name,description])=>
  '<div><dt>'+esc(name)+'</dt><dd>'+line(description)+'</dd></div>').join('')+'</dl>'+upgradeGuide(methods.guide);
}
function upgradePanel(p,partner=false,prefix=''){
 const structured=partner?partnerHasFares(p):!!(p.chart||p.rbd);
 const scope=p.scope?'<p class="upScope">'+line(p.scope)+'</p>':'';
 const type=partner?'':'<div class="meta"><h3>'+esc(p.chart?.label&&!p.chart?.zones?p.chart.label:tableTitle(p,true,structured))+'</h3><span'+
  (p.pending?' class="pending"':'')+'>'+esc(p.type)+(p.pending?' · 待確認':'')+'</span></div>';
 const market=partner?(p.bands?pickerHTML('band',p.routeLabel,p.bands.map((v,i)=>[i,v]),route):''):marketControls(p);
 if(!partner&&p.chart?.useTicketMarkets){
  const c=p.chart,{out}=tripFor(c);
  if(out&&travelSeason(c.season,c.options[route][3].calendar,out)<0)
   return '<div class="upSearch">'+type+scope+market+'</div>'+sources(p.links);
 }
 const note=p.chart?.options[route][2];
 const context=note?'<p class="upContext">'+line(note)+'</p>':'';
 const info=p.note?'<p class="upNote">'+ic('info')+'<span>'+line(p.note)+'</span></p>':'';
 const details=!partner&&structured&&p.rows.length?'<details class="upRules"><summary>適用票種與申請方式'+ic('chevron')+'</summary><dl>'+
  p.rows.map(([k,v])=>'<dt>'+esc(k)+'</dt><dd>'+line(v)+'</dd>').join('')+'</dl></details>':'';
 const guide=p.distanceGuide;
 const intro=prefix+upgradeMethods(p.methods)+type+(guide?upgradeGuide(guide):scope)+market;
 let content;
 if(structured){
  const model=upgradeModel(p,partner);
  const controls=originControls(model,partner);
  content='<div class="upSearch">'+intro+controls+context+'</div>'+upToolbar(model.check?'升等限制':'升等選項')+
   '<div id="'+(partner?'partnerMatrix':'matrix')+'" aria-live="polite">'+upgradeResults(p,partner,model)+'</div>';
 }else{
  originCabin=direction=booking='';
  const head=p.headers||p.head;
  const items=p.grid?.[route]||p.rows;
  const summary=mobile.matches?'<dl class="upInfo">'+items.map(([name,...vals])=>'<div><dt>'+line(name)+'</dt><dd>'+vals.map(v=>typeof v==='number'?upValue(v,p.unit||'哩'):line(v)).join(' ')+'</dd></div>').join('')+'</dl>':
   partner?partnerMatrix(p):rules(p);
  content='<div class="upSearch">'+intro+'</div>'+upToolbar(mobile.matches&&head?head.join(' · '):'升等說明')+summary;
 }
 return content+'<div class="upFoot">'+(guide?scope:'')+info+details+sources(p.links)+'</div>';
}
function renderUpgradeDialog(help){
 const partner=network!=='own',p=partner?partnerRule():content();
 $('#sheetTitle').textContent=help?'在哪裡看訂位艙等？':selected.zh+(partner?' · '+carrierName(operator):'')+(p.methods?' · '+p.type+'全表':'升等全表');
 let body;
 if(help){
  body='<p>在電子機票或訂位明細找「訂位艙等」或「Booking class」，通常是單一英文字母。請核對要升等的那一段。</p>'+
   '<p>訂位艙等與訂位紀錄代號（PNR）不同。選「全部」可比較表列票種。若找不到原票代碼，請洽航空公司確認資格。</p>';
 }else{
  const structured=partner?partnerHasFares(p):!!(p.chart||p.rbd);
  const matched=structured&&selectedUpgradeRows(p,partner).size;
  const highlight=matched?'<p class="upLegend">藍底為目前查詢的原票'+(booking?'（'+esc(booking)+' 艙）':'')+'</p>':'';
  const subtitle=[p.chart?.groupLabel&&p.chart.options[route][3],partner?p.bands?.[route]:p.chart?.options[route][0],p.chart?.levels?.[level],p.scope].filter(Boolean).join(' · ');
  const checks=partner?[]:onlyUnique([...fareChecks(p).values()]);
  const limitations=checks.map(r=>'<p><b>'+esc(r.codes)+' · '+esc(r.status)+'</b>　'+line(r.note)+'</p>').join('');
  body=(subtitle?'<p>'+line(subtitle)+'</p>':'')+highlight+(partner?partnerMatrix(p):p.chart||p.rbd?redemptionTable(p):rules(p))+
   limitations+(p.note?'<p>'+line(p.note)+'</p>':'');
 }
 $('#sheetBody').innerHTML=body;
}
function openUpgradeDialog(help){
 const dialog=$('#upgradeSheet');
 renderUpgradeDialog(help);
 dialog.showModal();dialog.scrollTop=0;$('#closeSheet').focus({preventScroll:true});
}
