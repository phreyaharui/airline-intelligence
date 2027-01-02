'use strict';
// Apply the same Taipei date to lounge offers and earning rules.
const localToday=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Taipei'}).format(new Date());
// Manila follows the same UTC+8 calendar as Taipei. Apply a scheduled
// replacement before building the station lists, search index and room cards.
for(const {stations} of Object.values(loungeGuide.records)){
 for(const room of stations){
  if(!room.change||localToday<room.change.fromDate)continue;
  const {name,area,note}=room.change;
  Object.assign(room,{name,area,note});
 }
}
// All members of an alliance share this exact policy. A lounge's operator
// and the carrier issuing an invitation are independent of alliance status.
const worldStatusBookingNote='憑聯盟會籍使用禮遇時，訂位紀錄（PNR）及登機證應使用具合格會籍的會員號碼；卡面與訂位或登機證不符時，航司可拒絕入場，亦可限制訂位／報到後變更會員號碼。同一航班不得假設可用一個計畫累哩並憑另一計畫卡籍入場。合格艙等、付費會員及信用卡入場資格另依各自條款。';
const networkLoungePolicies = {
 star:{
  name:'星空聯盟',
  scope:'憑聯盟會籍或艙等，於出發當日使用指定館。',
  rows:[
   ['星空聯盟金卡','持星盟成員執飛的出發登機證，使用接受金卡的指定館','1 人，同班機'],
   ['國際線頭等艙','搭乘合格星盟國際線；依 ANA 公告，自 2027/1/1 起同行者須與本人搭同班機。此前新航 SilverKris 頭等艙館已限同班機',localToday>='2027-01-01'?'1 人，同班機':'1 人，2027/1/1 起限同班機'],
   ['國際線商務艙','憑合格商務艙登機證使用出發站指定館','限本人'],
   ['合資格付費貴賓室會員','僅限適用會員計畫與合作指定館；加拿大航空 Worldwide、North America Plus、Canada 方案的館別範圍不同','依方案及館方條款']
  ],
  sources:[
   ['星盟館入場與攜伴 · 全日空','https://www.ana.co.jp/en/jp/guide/lounge/international/lax/'],
   ['SilverKris 攜伴規則 · 新加坡航空 PDF','https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/flying-withus/lounge/SilverKris-Lounge-and-KrisFlyer-Gold-Lounge-Access.pdf#page=1'],
   ['星盟金卡同班機規定 · 加拿大航空','https://www.aircanada.com/us/en/ado/home/aeroplan/news/star-alliance-lounges.html'],
   ['2027/1/1 頭等艙同行者限制 · ANA','https://www.ana.co.jp/ja/tw/travel-information/lounges/san-francisco/'],
   ['ANA 羽田付費會員與入場資格','https://www.ana.co.jp/en/jp/guide/lounge/international/hnd/'],
   ['加拿大航空 Maple Leaf Lounge 方案','https://www.aircanada.com/ca/en/aco/home/fly/premium-services/maple-leaf-lounges.html'],
   ['加拿大航空付費會員條款','https://www.aircanada.com/content/dam/aircanada/portal/html/dailog-box/booking-flow/mll_terms_en.html']
  ]
 },
 sky:{
  name:'天合聯盟',
  scope:'憑聯盟會籍或艙等使用指定館。一般出發限起飛前 3 小時；符合條件的同日或 24 小時內轉機仍依聯盟銜接規則。自 2025/4/1 起 Elite Plus 純國內線資格限指定館，並非所有成員國內線；達美及阿根廷航空另有條件。',
  rows:[
   ['Elite Plus','搭乘成員執飛的合格國際線或其銜接航班。純國內行程限指定館','1 人，同班機'],
   ['頭等艙、商務艙','搭乘含貴賓室權益的國際線票種，使用出發站指定館','依票種']
  ],
  sources:[
   ['天合聯盟國內線及攜伴規則 · 聯盟公告','https://www.skyteam.com/en/about/press-releases/press-releases-2025/changes-to-skyteam-lounge-access-policy'],
   ['天合聯盟館別與資格 · 荷航','https://www.klm.com/information/airport/crown-lounges'],
   ['達美 SkyMiles 計畫規則','https://www.delta.com/us/en/skymiles/program-resources/program-rules?staticurl=t'],
   ['天合聯盟攜伴與轉機 · 越航','https://enews.vietnamairlines.com/2025/03/changes-to-skyteam-lounge-access-policy/'],
   ['TAROM · 貴賓室與天合國內線規則', 'https://www.tarom.ro/en/access-business-lounge']
  ]
 },
 one:{
  name:'寰宇一家',
  scope:'本人與同行者均須搭乘寰宇一家成員銷售且執飛的合格航班，通則未限定同班機；限出發當天或次日 06:00 前。未滿 2 歲幼兒不計入攜伴名額。合格國際長程（表定超過 5 小時）頭等／商務艙銜接同日或次日 06:00 前的聯盟國內線或短程國際線，可憑長程航班艙等使用指定館；不含抵達館、Spa 或餐前設施。'+worldStatusBookingNote,
  rows:[
   ['綠寶石 Emerald','指定頭等艙、商務艙或會員貴賓室','1 人'],
   ['藍寶石 Sapphire','指定商務艙或會員貴賓室，澳航國內線商務艙館除外','1 人'],
   ['頭等艙','憑合格機票使用頭等艙館，未設置時可用商務艙或會員館','1 人'],
   ['商務艙','憑合格機票使用指定商務艙館','限本人']
  ],
  sources:[['寰宇一家入場與例外條款','https://www.oneworld.com/airport-lounges'],['美航會員號碼與入場提醒','https://www.aa.com/pubcontent/en_US/aadvantage-program/aadvantage-program-updates.html']]
 }
};
for(const policy of Object.values(networkLoungePolicies)){
 for(const items of [policy.rows,policy.sources]){
  items.forEach(Object.freeze);
  Object.freeze(items);
 }
 Object.freeze(policy);
}
Object.freeze(networkLoungePolicies);

// Use the same guest rule when an airline explicitly accepts the
// alliance credential. Preserve carrier cards and ticket-only restrictions.
const starGoldGuest=networkLoungePolicies.star.rows.find(([who])=>who==='星空聯盟金卡')[2];
const elitePlusGuest=networkLoungePolicies.sky.rows.find(([who])=>who==='Elite Plus')[2];
function hostRows(a,rows){
 const credentials={
  star:['星空聯盟金卡','其他航空的星空聯盟金卡','其他航空的星盟金卡'],
  sky:['天合聯盟 Elite Plus','其他天合聯盟航空公司的 Elite Plus']
 }[a.alliance];
 if(!credentials)return rows;
 const guest=a.alliance==='star'?starGoldGuest:elitePlusGuest;
 const qualifiers={
  TG:'搭乘星盟航班，使用接受金卡的指定館',
  ZH:'持當日星盟航班登機證，限接受金卡的指定館',
  UX:'搭乘合格的聯盟國際線或當日銜接航班',
  SK:'搭乘符合天合聯盟入場條件的當日出發航班',
  ET:'搭乘星盟航班，使用 Star Alliance Gold Lounge',
  CM:'第 2 航廈，限接受星盟金卡的指定館',
  TP:'持當日星盟航班登機證，限接受金卡的指定館'
 };
 return rows.flatMap(row=>{
  const [who,where,limit]=row;
  if(credentials.includes(who)&&['1 人','1 人，同班機','未列明'].includes(limit)){
   return [[who,qualifiers[a.id]||where,guest]];
  }
  // Don't attach alliance guest benefits to a local card or to business class.
  const split={
   '天合聯盟 Elite Plus、商務艙':['商務艙','天合聯盟 Elite Plus'],
   '鳳凰知音金卡、白金卡、星空聯盟金卡':['鳳凰知音金卡、白金卡','星空聯盟金卡'],
   '皇家風蘭金卡、白金卡、星空聯盟金卡':['皇家風蘭金卡、白金卡','星空聯盟金卡'],
   'SUMA 金卡、白金卡、天合聯盟 Elite Plus':['SUMA 金卡、白金卡','天合聯盟 Elite Plus'],
   'ShebaMiles 金卡或其他星空聯盟金卡':['ShebaMiles 金卡','其他航空的星空聯盟金卡']
  }[who];
  if(!split)return [row];
  return [[split[0],where,limit],[split[1],qualifiers[a.id]||where,guest]];
 });
}
// Only restrictions on reciprocal access go here.
const atmosRestriction='Atmos Rewards 會員的行程若全程限於美國、加拿大、墨西哥境內或三地之間，不適用聯盟入場權益。';
const allianceExceptions={
 UA:'MileagePlus 金卡以上會員憑星盟金卡使用美國境內 United Club，須有合格的國際行程。',
 DL:'達美金卡、白金卡及鑽石卡會員搭乘法航、荷航時，純申根區內行程不適用。同日銜接合格的申根區外國際線仍可適用。',
 AA:'此處為聯盟資格，Admirals Club 另有自營館規則。AAdvantage 會員僅飛美國國內線或美、加、墨、巴哈馬、百慕達及加勒比地區間航線，通常不適用。墨西哥城及紐約 JFK 直飛洛杉磯、舊金山的指定頭等艙與商務艙另有規定。紐約 JFK 的 Chelsea Lounge 不適用聯盟資格。',
 AS:atmosRestriction,
 HA:atmosRestriction+'夏威夷航空 Premier Club 不適用聯盟資格。',
 BA:'Concorde Room 與紐約 JFK 的 Chelsea Lounge 不適用聯盟入場資格。',
 AY:'單憑芬航 Business Light 機票無法使用貴賓室。',
 QR:'單憑 Business Lite 機票無法入場。杜哈 Al Safwa、Al Mourjan 及曼谷、巴黎、新加坡 Premium Lounge 須符合艙等與票種條件；巴黎館現行營運與邀請請洽航空公司。',
 UL:'FlySmiLes 金卡、白金卡搭斯里蘭卡航空經濟艙往返可倫坡與指定印度、馬爾地夫航點時不適用，部分經可倫坡轉機行程亦受限。其他計畫的綠寶石、藍寶石不受此限制。'
};
const firstLoungeTitles={
 B7:'長榮合作貴賓室',AE:'華航合作貴賓室',HD:'共掛航班貴賓室','6J':'共掛航班貴賓室',EN:'漢莎合作貴賓室',WA:'荷航合作貴賓室',
 JC:'日航集團貴賓室',HC:'日航集團貴賓室',QL:'澳航集團貴賓室',CZ:'自營與合作貴賓室',HU:'自營與合作貴賓室',MH:'Golden Lounge 與合作貴賓室',
 IT:'票價與入場資格',MM:'票價與航廈限制',UO:'航班延誤保障',AK:'航班延誤保障',TR:'票價與付費入場','5J':'機場另購',NZ:'自營與合作貴賓室',
 '7C':'票價與合作使用券',VJ:'指定貴賓室',FR:'票價與付費入場',U2:'合約貴賓室',WN:'自營貴賓室計畫',JQ:'套票與合作貴賓室',
 FJ:'自營與合作貴賓室',OU:'合約貴賓室',UX:'指定貴賓室',RO:'合約貴賓室',SV:'指定貴賓室'
};
// A row group separates the airline's own rooms from its invitations at
// outstations without implying ownership of a contract or alliance lounge.
function setCarrierGroups(part,groups){
 part.groups=groups;
 part.rows=groups.flatMap(group=>group.rows);
}
function buildLoungeSections(a){
 const id=a.id,v=travel[id],rooms=loungeGuide.records[id].stations;
 const codes=(...kinds)=>[...new Set(rooms.filter(r=>kinds.includes(r.kind)).map(r=>r.code))];
 const own=codes('自營'),allied=codes('聯盟');
 const carrierRows=hostRows(a,v.loungeRows);
 const policy=networkLoungePolicies[a.alliance];
 const primary={
  title:firstLoungeTitles[id]||(own.length?'自營貴賓室':'指定貴賓室'),
  kind:own.length?'own':'other',rows:carrierRows,scope:v.venue,note:v.loungeNote,
  codes:own.length?own:codes('夥伴','合約','付費')
 };
 if(v.loungeReviewed)primary.reviewed=v.loungeReviewed;
 const reviewed=loungeGuide.records[id].reviewed;
 if(reviewed&&(!primary.reviewed||reviewed>primary.reviewed))primary.reviewed=reviewed;
 if(id==='7C'&&localToday>v.loungeOfferUntil){
  primary.rows=carrierRows.filter(([who])=>who!=='THE LOUNGE 合作使用券');
  primary.note='THE LOUNGE 原公告期間已過，續約及使用券效期請查濟州航空最新公告。';
 }
 if(id==='BR'){
  primary.scope='長榮會員攜伴以 BR 班號、長榮自營國際線為例。';
  const taoyuan=carrierRows.filter(([who])=>!who.includes(' · '));
  setCarrierGroups(primary,[
   {label:'桃園自營館',rows:taoyuan},
   {label:'高雄、曼谷自營館',rows:[
    ['銀卡','搭乘合格長榮國際線，不限艙等','免費限本人'],
    ['金卡','搭乘合格長榮國際線','1 人，同班機'],
    ['鑽石卡','搭乘合格長榮國際線','2 人，同班機']
   ]},
   {label:'其他外站 · 長榮指定館',rows:[
    ['銀卡','持豪經艙機票，或已使用哩程、電子憑證確認升等','限本人'],
    ['金卡','長榮指定的外站貴賓室','1 人，同班機'],
    ['鑽石卡','洛杉磯、巴黎','1 人，同班機'],
    ['鑽石卡','首爾仁川及其他指定外站','2 人，同班機']
   ]}
  ]);
  primary.note='同行者須搭同班機。桃園及高雄的金卡、鑽石卡可另帶未滿 12 歲孩童，其他機場孩童計入名額。聯營班號另依卡別規定。'+v.loungeNote;
 }
 if(id==='CI'){
  primary.scope='華航、華信自營國際線出境';
  setCarrierGroups(primary,[
   {label:'華航自營館',rows:carrierRows.filter(([,where])=>!where.includes('非自營貴賓室'))},
   {label:'華航指定的非自營館',rows:[
    ['華夏金卡','依當站邀請入場','限本人'],
    ['翡翠卡、晶鑽卡','含雪梨、溫哥華的 SkyTeam Lounge 及指定夥伴館、合約館，依當站邀請入場','1 人']
   ]}
  ]);
 }
 if(id==='QR'){
  primary.title='卡達自營與指定外站貴賓室';
  primary.scope='杜哈自營館、海外 Premium Lounge／Frequent Flyer Lounge 及卡達官網列示的指定外站館。';
  primary.codes=codes('自營','夥伴','合約','付費');
 }
 if(id==='QF'){
  setCarrierGroups(primary,[
   {label:'國際線自營館',rows:v.loungeRows},
   {label:'澳洲國內線',rows:[
    ['澳航金卡','Qantas Club，阿得雷德另可使用國內線商務艙館','1 人'],
    ['澳航 Platinum、Platinum One','國內線商務艙館或 Qantas Club','2 人'],
    ['寰宇一家藍寶石','Qantas Club，不含國內線商務艙館','1 人，亦須搭乘聯盟合格航班'],
    ['寰宇一家綠寶石','國內線商務艙館或 Qantas Club','1 人，亦須搭乘聯盟合格航班']
   ]}
  ]);
 }
 if(id==='NZ'){
  primary.scope='紐航 Koru 會員與商務艙旅客';
  setCarrierGroups(primary,[
   {label:'自營國際 Koru Lounge',rows:v.loungeRows},
   {label:'紐西蘭國內線及區域線 · 起飛前 4 小時內',rows:[
    ['Koru Gold','一般國內線館與區域館','1 人'],
    ['Koru Platinum、Black','一般國內線館、奧克蘭與威靈頓區域館','3 人，其他一般區域館限 1 人'],
    ['Koru Silver','紐航開票且自營，須使用有效單次券，視空位開放','限本人'],
    ['基督城 Regional Express','限合格旅客，3 歲以上兒童無法入場','不接受攜伴，2 歲以下幼兒視空位安排']
   ]},
   {label:'洛杉磯 · 紐航指定的星盟館',rows:[
    ['Koru Gold、Platinum、Black','紐航開票的合格出發航班，起飛前 3 小時內','1 人，同班機'],
    ['商務艙','紐航開票的合格出發航班，起飛前 3 小時內','限本人']
   ]}
  ]);
 }
 if(id==='AC'){
  primary.scope='Maple Leaf Lounge 與 Signature Suite';
  primary.rows=[...carrierRows.map(([who,where,guest])=>[who,'Maple Leaf Lounge。'+where,guest]),
   ['Signature Class','多倫多、溫哥華 Signature Suite 限指定航線及票種，須另核對訂位艙等','限本人']];
  primary.sources=rooms.filter(r=>r.name==='Air Canada Signature Suite').flatMap(r=>r.links.map(i=>loungeGuide.links[i]));
 }
 if(id==='JX'){
  primary.scope='桃園、台中與高雄 GALACTIC Lounge（高雄 2027/1/1 起）';
  primary.rows=v.loungeRows.filter(([,where])=>!where.includes('非自營'));
  primary.note='自 2027/1/1 起，COSMILE 7.0.0 明列桃園、台中及高雄自營館的 EXPLORER、INSIGHTER 攜伴資格。同行者須搭同一班星宇自營航班；實際入場依空間與現場安排。';
  return [primary,{title:'合作貴賓室',kind:'other',scope:'外站指定的非自營館',codes:codes('夥伴','合約'),
   rows:v.loungeRows.filter(([,where])=>where.includes('非自營')),note:'限同一班星宇自營航班，INSIGHTER 可另帶未滿 13 歲孩童。'}];
 }
 if(id==='GA'){
  // Reuse airport-specific conditions without extending them to every route.
  const fromBaliOrJakarta=rooms.filter(r=>['CGK','DPS'].includes(r.code)&&r.name==='Garuda Executive Lounge');
  const [first,second]=fromBaliOrJakarta;
  if(first?.rules&&second&&fromBaliOrJakarta.every(r=>r.access.includes('新加坡'))&&
    JSON.stringify(first.rules)===JSON.stringify(second.rules)){
   setCarrierGroups(primary,[
    {label:'一般入場資格',rows:carrierRows},
    {label:'雅加達、峇里島出發至新加坡',rows:first.rules.map(([who,guest])=>[who,'印尼鷹航自營航班前往新加坡',guest])}
   ]);
   primary.sources=first.links.map(i=>loungeGuide.links[i]);
  }
 }
 if(id==='CX'){
  const nextRule='搭乘國泰航班可攜兩位同行者；搭乘其他寰宇一家航空公司航班的聯盟禮遇為一位。依國泰自營館會籍條款，符合國泰銷售或執飛、或寰宇一家成員銷售且執飛的合資格航班可攜兩位，仍以館別與同行規定為準。';
  primary.note+=' '+(localToday<'2027-01-01'?'2027/1/1 起新增鑽石行政卡（Diamond Exec）：':'鑽石行政卡（Diamond Exec）自 2027/1/1 生效：')+nextRule;
  if(localToday>='2027-01-01'){
   primary.rows=[...carrierRows,['國泰鑽石行政卡（Diamond Exec）','頭等或商務館，國泰自營館依會籍條款、聯盟館另依聯盟規則','國泰館 2 人；其他聯盟航司館依聯盟資格 1 人']];
  }
  primary.sources=[...v.loungeSources,
    ['2027 鑽石行政卡禮遇 · 國泰','https://www.cathaypacific.com/cx/zh_TW/faqs/cathay-membership-programme/programme-updates-in-2027/diamond-exec/what-are-the-benefits-of-diamond-exec-status.html'],
    ['2027 國泰會籍條款第 13 節','https://www.cathaypacific.com/content/dam/focal-point/cx/membership/programme-update/Cathay-membership-programme-conditions-of-use-2027-enWW.pdf']];
 }
 if(id==='MH'){
  primary.scope='吉隆坡自營館與外站指定館';
  setCarrierGroups(primary,[
   {label:'吉隆坡 · Golden Lounge',rows:carrierRows},
   {label:'馬航指定合作館',rows:[['商務艙、商務套房、Enrich 金卡及白金卡','按出發地及當班邀請使用，部分館另有限制','依當班邀請及會籍']]}
  ]);
  primary.note+=' 吉隆坡的單次券不適用於外站合作館。';
 }
 if(id==='HU'){
  primary.scope='海航自營、冠名及外站合作館';
  setCarrierGroups(primary,[
   {label:'自營與冠名館',rows:[
    ['商務艙','依當班指定館別','限本人'],
    ['金鵬白金卡','搭海航航班，依當班指定館別','2 人，同班機'],
    ['金鵬金卡','依當班指定館別','1 人，同班機'],
    ['金鵬銀卡','限接受銀卡的指定館別','限本人']
   ]},
   {label:'桃園 · 第 2 航廈',rows:carrierRows}
  ]);
  primary.note='部分機場將艙等館與會員館分開。桃園合約館適用卡級及攜伴名額以海航當班邀請為準。';
  primary.sources=[['金鵬會員手冊 · 卡級通則','https://ffp.hnair.com/FFPClub/cn/jpjh/hysc/201809/P020260807583597344901.pdf#page=28']];
  const club=rooms.find(r=>r.code==='URC');
  if(club)primary.sources.push(...club.links.map(i=>loungeGuide.links[i]));
 }
 if(id==='JQ'){
  primary.rows=[...v.loungeRows,...rooms.filter(r=>r.kind==='聯盟').map(r=>['商務艙 Max 套票','仁川 '+r.name+'，限 JQ 或 QF 班號國際線出發',r.guest])];
  primary.note='依捷星套票資格入場，使用時段從開放報到至開始登機前。';
  primary.codes=codes('夥伴','聯盟','合約');
 }
 if(id==='A3'){
  primary.scope='自營與指定合作館；白金多位攜伴僅限愛琴海自營館';
  primary.codes=[...new Set([...own,...codes('合約','夥伴')])];
  primary.rows=carrierRows.map(([who,where,guest])=>[who,where.replace('兩人改至','會員與同行者改至'),guest]);
 }
 if(id==='FJ')primary.codes=codes('自營','夥伴','合約');
 if(id==='AE'){
  primary.rows=v.loungeRows.map(([who,where,guest])=>[who,where==='自營貴賓室'?'華航自營館':where==='非自營貴賓室'?'華航指定的非自營館':where,guest]);
 }
 if(id==='DL'){
  primary.sources=[['達美會員特殊規定','https://www.delta.com/us/en/skymiles/medallion-program/gold-medallion-status'],['達美國際夥伴權益','https://www.delta.com/us/en/skymiles/medallion-program/international-partner-skyteam-benefits']];
  primary.note='美國與加勒比海地區之間的航班不適用上述國際線禮遇。Delta One Lounge 另依票種開放。';
  primary.rows.splice(1,0,['達美金卡、白金卡、鑽石卡','搭乘 Delta First 或夥伴同等艙等前往墨西哥、加拿大或中美洲','1 人，亦須搭乘合格艙等']);
 }
 if(!policy)return [primary];
 const secondary=Object.freeze({
  title:'聯盟貴賓室',kind:'alliance',network:policy.name,icon:a.alliance,
  scope:policy.scope,rows:policy.rows,sources:policy.sources,
  exception:allianceExceptions[id],codes:allied
 });
 return [primary,secondary];
}
const loungeSections=new Map(airlines.map(a=>[a.id,buildLoungeSections(a)]));
