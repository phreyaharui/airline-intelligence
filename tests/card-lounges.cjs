'use strict';
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const load=name=>readFileSync(join(__dirname,'..',name),'utf8');
const {guide,plans,findRooms,currentPlan,planAt,unionPayTerms,sourceAddress,amexEntry,entryMethod,amexComparison,amexRelated}=vm.runInNewContext(
  ['source-links.js','cards/data.js','cards/cards.js'].map(load).join('\n')+
  '\n({guide:cardLoungeGuide,plans:accessPlans,findRooms,currentPlan,planAt,unionPayTerms,sourceAddress,amexEntry,entryMethod,amexComparison,amexRelated})',{URL});
const keys=new Set();
const checkSource=id=>assert.ok(id && sourceAddress(guide.links[id]),'Missing official link '+id);
for(const [id,plan] of Object.entries(plans)){
  checkSource(plan.terms);
  if(plan.until){
    assert.ok(plan.from<plan.until);
    for(const date of [plan.from,plan.until]) assert.ok(currentPlan(id,date));
    assert.ok(!currentPlan(id,'2025-01-01'));
  }
}
for(const r of [...guide.rooms,...guide.pending]){
  assert.ok(guide.airports[r.code]&&r.terminal&&r.name);
  const physical=[r.code,r.terminal,r.name].join('/');
  // A suspension is per program. Other methods may still serve this room.
  const key=guide.pending.includes(r)?physical+'/'+r.program:physical;
  assert.ok(!keys.has(key),key);
  keys.add(key);
  for(const id of r.sources||[]) checkSource(id);
  if(guide.pending.includes(r)){
    assert.ok(r.reason && !r.methods && plans[r.program]);
    assert.ok(!guide.rooms.some(x=>[x.code,x.terminal,x.name].join('/')===physical&&x.methods[r.program]));
    continue;
  }
  assert.ok(r.hours&&r.place&&Object.keys(r.methods).length);
  for(const [id,method] of Object.entries(r.methods)){
    assert.ok(plans[id],key);
    if(method.basis==='editorial'){
      assert.equal(id,'amexblack');
      assert.equal(r.amexNetwork,'eva');
      assert.equal(r.code,'TPE');
      assert.equal(r.terminal,'T2');
      const garden=r.name==='長榮航空 · The Garden';
      assert.deepEqual(Object.keys(method),garden?['basis','until','excludesUpgradesAndAwards']:['basis','until']);
      assert.equal(method.excludesUpgradesAndAwards,garden?true:undefined);
      assert.equal(method.until,'2027-02-28');
      assert.ok(r.sources.includes('ax.taipei'));
      assert.equal(new URL(guide.links['ax.taipei']).hostname,'www.evaair.com');
      continue;
    }
    checkSource(method.source);
    if(method.terms) checkSource(method.terms);
    const host=new URL(guide.links[method.source]).hostname;
    // WSI publishes the accepted programmes directly on the airport website.
    if(r.code==='WSI'&&r.name==='The Rayleigh Lounge'&&['pp','dp'].includes(id)){
      assert.equal(guide.links[method.source],'https://www.wsiairport.com.au/premium-journey-wsi');
      continue;
    }
    assert.equal(host,{pp:'www.prioritypass.com',mc:'airport.mastercard.com',lk:'www.tw.jcb',jp:'www.tw.jcb',amex:'www.americanexpress.com',amexblack:'www.americanexpress.com',
      amexeva:r.amexNetwork==='eva'?'www.evaair.com':'www.americanexpress.com',dp:((r.code==='CTS'&&r.name==='Café Sky Library')||['SPN','NAN','PEN','KTI','USM','CXR','CNX','HKT','CEB','CMB','KHI','ISB','MAA','HYD','CCU','COK','KWI','AMM','RUH','JED','DMM'].includes(r.code)||r.code==='HND'&&!(r.terminal==='T1'&&r.name==='POWER LOUNGE NORTH')||r.code==='ICN'&&!r.name.includes('268')||r.code==='BKK'&&(/Cocoon|Miracle First Class Lounge · D 區|Plaza Premium/.test(r.name))||['DMK','SGN','HAN'].includes(r.code)||r.code==='TPE'&&r.name==='東方宇逸貴賓室'||r.code==='HKG'&&(/1 號閘口|Rhythms|Autus/.test(r.name))||r.code==='SIN'&&!r.name.includes('環亞')||r.code==='MCT'&&r.name==='Primeclass Lounge'||r.code==='MED'&&r.name!=='Madinah Primeclass Lounge'||r.code==='SAW'&&r.terminal==='國內線'||r.code==='ESB'&&r.terminal==='國內線'||r.code==='BLR'&&r.name!=='080 Arrival Lounge'||r.code==='MLE'&&r.name==='Moonimaa Lounge'||r.code==='DAD'&&r.name!=='Vanda Lounge'||r.code==='PQC'&&r.name!=='SH Premium Lounge Phu Quoc 2'||r.code==='KUL'&&(/Sphere|公共區/.test(r.name))||r.code==='DEL'||r.code==='CAN'&&r.name==='Lounge L35'||['AUH','DOH','IST'].includes(r.code)||r.code==='DXB'&&(/Marhaba Lounge · [AB]|Ahlan Business|Ahlan First/.test(r.name))||r.code==='SYD'&&(/出境區|The House/.test(r.name))||r.code==='MEL'&&(/Aspire Lounge|Plaza Premium Lounge/.test(r.name))||['FCO','HEL','ARN','BCN','MAD'].includes(r.code)||r.code==='FRA'&&r.name==='LuxxLounge'||r.code==='MUC'&&r.name==='Airport Lounge Europe'||r.code==='BUD'&&r.name==='Platinum Lounge · 申根'||['SFO','LGA'].includes(r.code)&&r.name==='Air Canada Maple Leaf Lounge'||r.code==='IAD'&&/Air France - KLM|Turkish Airlines/.test(r.name)||r.code==='PUJ'&&r.name.includes('A16')||['MDE','UIO'].includes(r.code)||r.code==='CAI'&&r.name.includes('3F')||['CMN','RAK','TNG','AGA','FEZ','TUN','KGL','EBB','MRU','MPM','GBE'].includes(r.code)||r.code==='NBO'&&/Simba|Mount Kenya|Mara Lounge|Plaza Premium/.test(r.name))?'www.dragonpass.com':'en.dragonpass.com.cn',
      jcbuf:'vip.canlead.com.tw',visa:'www.youfirst.com.tw',cathayuf:'www.youfirst.com.tw',cathayeva:'www.evaair.com',vca:'www.visaairportcompanion.ca',vac:r.code==='GRU'?'www.visa.com.br':'www.visa.com.ar',
      dc:'www.dinersclub.com',dcjp:'www.diners.co.jp',ukr:'www.unionpayintl.com',
      uhk:'loungekey.com',uprestige:'loungekey.com'}[id]);
  }
}
const find=(airport='',program='',terminal='',query='',day='2026-12-20')=>
  findRooms(guide,{airport,program,terminal,query},day);
assert.equal(find().length,guide.rooms.filter(r=>Object.keys(r.methods).some(id=>currentPlan(id,"2026-12-20")&&(!r.methods[id].until||"2026-12-20"<=r.methods[id].until))).length);
assert.equal(find('TPE').length,9);
assert.equal(find('CTS','','','', '2026-12-31').length,4);
assert.equal(find('CTS','amex').length,1);
assert.equal(find('CTS','amexeva').length,1);
assert.equal(find('CTS','amexblack').length,0);
assert.equal(find('CTS','pp')[0].room.name,'Café Sky Library');
assert.match(find('CTS','pp')[0].room.methods.pp.window,/18:00/);
assert.equal(find('CTS','dp')[0].room.methods.dp.window,'11:00–17:00');
assert.equal(find('CTS','pp','','抵達').length,0);
assert.equal(find('CTS','pp','','國內線').length,1);
assert.equal(find('AOJ','pp').length,1);
assert.match(find('AOJ','pp')[0].room.methods.pp.rule,/海外銀行.*3 小時/);
assert.equal(find('HSG','pp').length,1);
assert.match(find('HSG','pp')[0].room.methods.pp.rule,/24 小時/);
assert.equal(find('YGJ','pp','','國內線').length,0);
assert.equal(find('YGJ','pp','','國際線').length,1);

assert.equal(find('TPE','amex','T2').length,2);
assert.equal(find('TPE','pp','T2').length,3);
assert.equal(find('','', '', 'ＴＰＥ 龍騰').length,5);
assert.equal(find('HND','jp','T3','sky')[0].room.name,'SKY LOUNGE');
assert.equal(find('HND','pp','T3','sky')[0].room.name,'SKY LOUNGE SOUTH');
assert.equal(find('HND','pp','T3','tiat')[0].room.methods.pp.window,'01:00–05:00');
assert.equal(find('HND','pp','T2','PREMIUM')[0].room.name,'POWER LOUNGE PREMIUM');
assert.match(find('HND','pp','T2','PREMIUM')[0].room.methods.pp.rule,/未滿 4 歲免費/);
assert.equal(find('HND','pp','T2','Us').length,0);
assert.equal(find('HND','pp','T2','Lounge US').length,1);
assert.match(find('HND','pp','','NODOKA')[0].room.methods.pp.rule,/12 小時.*3 小時.*3,400/);
assert.ok(!find('HND','pp','','抵達').some(x=>x.room.name.includes('NODOKA')));
assert.ok(!find('HND','amex','','NODOKA').length);
assert.match(find('HND','pp','T2','Lounge Us')[0].room.note,/4 樓北側/);
assert.equal(find('SIN','lk','T2').length,0);
assert.equal(find('SIN','lk','T1','','2026-12-31').length,1);
assert.equal(find('SIN','lk','','','2027-01-01').length,3);
assert.match(planAt('lk','2026-12-31').entry,/35 美元/);
assert.match(planAt('lk','2027-01-01').entry,/38 美元/);
assert.equal(planAt('lk','2027-01-01').terms,'jcb.renew2027');
assert.ok(!currentPlan('lk','2028-01-01'));
assert.ok(find('SIN','pp','T1','','2027-01-01').length);
assert.equal(find('NRT','jp','','','2027-04-01').length,0);
assert.ok(find('NRT','jp','','','2027-03-31').length);
assert.equal(find('','','','JCB','2027-04-01').length,53);
assert.equal(find('ZZZ').length,0);
assert.equal(find('','','','<img src=x>').length,0);
console.log('Lounge guide checks passed.',guide.rooms.length,'rooms,',Object.keys(guide.airports).length,'airports.');

assert.equal(find('TSA','mc').length,1);
assert.equal(find('TPE','mc').length,5);
assert.equal(find('TPE','lk').length,0);
assert.equal(find('TPE','','','LoungeKey').length,5);
assert.equal(find('TPE','','','Visa').length,5);
assert.equal(find('TPE','','','JCB').length,0);
assert.equal(find('FUK','jp','國際線')[0].room.name,'LOUNGE TIME INTERNATIONAL');
assert.equal(find('FUK','pp','國際線')[0].room.name,'Lounge Fukuoka');
assert.equal(find('KIX','jp','T1').length,1);
assert.equal(find('HNL','jp').length,1);
assert.equal(find('HNL','','','日本').length,0);
assert.equal(find('','jp').length,48);
assert.equal(find('','lk').length,18);
const lk2027=guide.rooms.filter(r=>r.methods.mc||r.methods.uhk||r.methods.lk);
assert.equal(find('','','','LoungeKey','2027-01-01').length,lk2027.length);
assert.equal(find('ICN','mc','T1').length,4);
assert.equal(find('ICN','mc','T2').length,3);
assert.equal(find('HKG','mc','','60')[0].room.methods.mc.window,'08:00–翌日 01:00');

// A status-only airport must show a notice even if no lounge can currently be entered.
const airports=Object.keys(guide.airports);
assert.deepEqual(Object.values(guide.regions).flat().join(','),airports.join(','));
for(const code of airports){
  assert.match(code,/^[A-Z]{3}$/);
  assert.ok(find(code).length||amexRelated(guide,{airport:code,query:''}).notices.length,code);
}
assert.equal(find('KHH','pp').length,0);
assert.equal(find('KHH','dp')[0].room.name.includes('南苑'),true);
assert.match(find('KHH','dp')[0].room.hours,/20:30/);
assert.equal(find('','','','高雄 龍騰')[0].room.code,'KHH');
assert.equal(find('GMP','dp')[0].room.methods.dp.window,'06:30–19:30');
assert.match(find('GMP','pp')[0].room.methods.pp.rule,/5 小時/);
assert.equal(find('ICN','pp','T2').length,3);
assert.equal(find('DAD','dp','T2').length,1);
assert.equal(find('DAD','pp','T1').length,2);
assert.ok(find('SYD','dp','T1').some(x=>x.room.name.includes('抵達')));
assert.equal(find('SYD','mc','T1')[0].room.name.includes('出境'),true);
assert.equal(find('AMS','pp','出發大廳 2').length,1);
assert.match(find('LAX','pp')[0].room.warning,/35/);
assert.equal(find('SEA','amex').length,3);
assert.equal(find('LGA','amex','B 航廈').length,1);
assert.equal(find('','','','ＣＤＧ 龍騰')[0].room.code,'CDG');
assert.equal(find('','','','Dubai PP').length,11);
for(const code of airports){
  assert.equal(find('','','',code.toLowerCase()).length,find(code).length,code);
}
assert.equal(find('SGN','','國際航廈').length,2);
assert.equal(find('LAX','','B 航廈').length+1,find('LAX').length);
assert.equal(find('LAX','','T3')[0].room.name,'Delta Sky Club');
assert.equal(find('GUM','mc')[0].room.hours,'23:30–翌日 11:30、12:30–17:00');

// Each benefit and entry window is scoped to the specific membership.
assert.match(plans.lk.entry,/2 次.*8 次.*35 美元/);
assert.match(plans.jp.entry,/6 次.*8 次/);
assert.equal(find('SIN','','','JCB 金卡').length,0);
assert.equal(find('SIN','','','JCB 白金').length,find('SIN','lk').length);
assert.equal(find('TPE','amex','T2','Terroir').length,1);
assert.match(find('TPE','amex','T1','Blossom')[0].room.methods.amex.rule,/轉機/);
assert.equal(find('TPE','pp','T2','Terroir')[0].room.methods.pp.window,'05:00–23:00');
assert.equal(find('TPE','dp','T2','Terroir')[0].room.methods.dp.window,'05:00–23:59');
assert.equal(find('TPE','mc','T2','Terroir')[0].room.methods.mc.window,'05:00–23:00');
assert.equal(find('TSA','pp')[0].room.methods.pp.window,'05:30–20:00');
assert.equal(find('TSA','pp')[0].room.hours,'05:30–20:30');
assert.equal(find('CDG','dp','T1').length,0);
assert.equal(find('CDG','dp','T2C')[0].room.name,'Salon Paris');
assert.ok(guide.pending.some(p=>p.code==='CDG'&&p.program==='dp'&&p.terminal==='T1'));
assert.equal(find('CNX','pp','國內線').length,2);
assert.equal(find('CNX','mc','國際線').length,1);
assert.equal(find('DAD','pp','T2','Vanda')[0].room.methods.pp.window,'09:00–翌日 01:00');
assert.equal(find('DAD','dp','T2','Vanda')[0].room.methods.dp.window,'06:00–23:59');
assert.match(find('HND','pp','T1','CENTRAL')[0].room.methods.pp.rule,/日本當地.*未滿 4 歲/);
assert.match(find('KUL','pp','T1','Sphere')[0].room.methods.pp.rule,/攜伴 4 人/);
assert.match(find('SGN','mc','','Rose')[0].room.methods.mc.rule,/每位成人.*2 名未滿 5 歲/);
assert.ok(!find('SGN','lk','','Rose')[0].room.methods.lk.rule);
for(const r of guide.rooms){
 if(r.alertUntil) assert.match(r.alertUntil,/^20[0-9]{2}-[0-9]{2}-[0-9]{2}$/);
 for(const v of Object.values(r.methods)) assert.doesNotMatch(v.rule||'',/歲免費。.*歲免費。/);
}

assert.equal(find('TPE','','','The Crest').length,1);
assert.equal(find('TPE','','','Zone A').length,1);
assert.equal(find('TPE','','','A1 區').length,1);
assert.equal(find('SIN','','','JCB白金卡').length,find('SIN','lk').length);
assert.equal(find('HND','','','JCB晶緻卡').length,find('HND','jp').length);
assert.equal(find('','','','JCB極緻卡','2027-04-01').length,53);

// Never infer a card programme from a partner network, airport or lounge brand.
assert.equal(find('','','','ＶＩＳＡ').length,84);
assert.equal(find('TPE','visa','T2').length,2);
assert.equal(find('TPE','visa','','Zone A').length,0);
assert.equal(find('TPE','visa','','Zone A1').length,1);
assert.equal(find('TSA','','','U.First').length,1);
assert.equal(find('KHH','','','威士').length,1);
assert.equal(find('TPE','vac').length,0);
assert.equal(find('TPE','visa','','','2027-01-01').length,4);
assert.equal(find('TPE','visa','','','2027-04-01').length,0);
assert.ok(plans.visa.applyUntil<plans.visa.until);
assert.match(plans.visa.entry,/不能攜伴.*399.*4 次.*300/);
assert.equal(find('GRU','','','VAC')[0].room.name,'Visa Infinite Lounge');
assert.equal(find('EZE','','','Visa Signature').length,1);
assert.equal(find('SIN','dc').length,9);
for(const id of ['pp','mc']){
  assert.equal(find('SIN',id).length,10);
  assert.equal(find('SIN',id,'','Marhaba').length,2);
  assert.match(find('SIN',id,'T1','Marhaba')[0].room.methods[id].rule,/轉機旅客不適用/);
  assert.match(find('SIN',id,'T3','Marhaba')[0].room.warning,/02:00–05:00/);
  assert.match(find('SIN',id,'','Jewel')[0].room.methods[id].rule,/當日.*3 小時.*未滿 3 歲/);
  assert.equal(find('HKG',id,'','Kyra').length,2);
  assert.equal(find('HKG',id,'','Kyra 40')[0].room.hours,'06:00–00:00');
  assert.equal(find('HKG',id,'','Kyra 23')[0].room.hours,'05:30–00:00');
  assert.equal(find('ICN',id,'T1').length,4);
  assert.equal(find('ICN',id,'T1 登機棟','115').length,1);
  assert.match(find('ICN',id,'T1 登機棟','115')[0].room.methods[id].rule,/5 小時.*3 歲/);
}
assert.match(find('ICN','pp','T1','SKY HUB 東翼')[0].room.methods.pp.rule,/不接受兒童/);
assert.match(find('ICN','pp','T1','SKY HUB 西翼')[0].room.methods.pp.rule,/未滿 3 歲免費/);
assert.match(find('ICN','pp','T1','Matina 東翼')[0].room.methods.pp.rule,/07:00–19:30/);
assert.equal(find('SIN','dc','','Jewel').length,0);
assert.equal(find('SIN','lk').length,3);
assert.equal(find('HKG','amexblack','','Kyra').length,0);
for(const [terminal,near] of [['T1','Bench'],['T2','Asian Kitchen']]){
  const room=find('CEB','pp',terminal)[0].room;
  assert.ok(room.place.includes(near));
  assert.ok(find('CEB','pp',terminal,'','2027-02-28')[0].room.place.includes(near));
  assert.match(find('CEB','pp',terminal,'','2027-03-01')[0].room.place,/機場指標/);
  assert.equal(find('CEB','pp',terminal,near,'2027-03-01').length,0);
  assert.match(room.warning,/預計整修至 2027 年 2 月/);
  assert.match(guide.links[room.sources[0]],/plazapremiumlounge\.com.*cebu/);
}
assert.match(plans.lk.entry,/虛擬卡須先註冊.*3\.25/);
assert.equal(find('HND','','','大來').length,6);
assert.equal(find('HND','dcjp','T2','南').length,0);
assert.equal(find('NRT','dcjp').length,4);
assert.match(find('NRT','dcjp','','NOA')[0].room.methods.dcjp.rule,/Gold.*34/);
assert.equal(find('FUK','dcjp','','KAL')[0].room.methods.dcjp.window,'08:00–15:00、18:30–21:00');
assert.equal(find('ICN','ukr').length,9);
assert.equal(find('ICN','ukr','','','2027-01-01').length,0);
assert.equal(find('ICN','uhk','','Gold').length,0);
assert.equal(find('KHH','','','UnionPay').length,0);
assert.equal(find('HKG','','','銀聯').length,3);
for(const id of ['uhk','uprestige']){
  for(const [code,count] of Object.entries({TPE:5,TSA:1,NRT:4,KIX:1,ICN:8,SIN:10,HKG:3})){
    const rows=find(code,id);
    assert.equal(rows.length,count,id+code);
    for(const {room} of rows){
      const url=new URL(guide.links[room.methods[id].source]);
      assert.equal(url.searchParams.get('airportcode'),code);
      assert.ok(url.pathname.includes(id==='uhk'?'/unionpay2024/':'/unionpaydiamondprestige2026/'));
    }
  }
}
for(const date of ['2026-12-31','2027-01-01','2027-01-31','2027-02-01','2027-06-30']){
  assert.equal(find('TPE','uprestige','','',date).length,5);
  assert.equal(find('','uprestige','','',date).length,32);
}
assert.equal(find('','uprestige','','','2027-07-01').length,0);
assert.match(plans.uprestige.entry,/不能共用免費次數/);
assert.match(plans.uhk.entry,/可與同行者共用/);
for(const id of ['uprestige','uhk']){
  assert.match(unionPayTerms(id,'2027-01-05'),/US\$35.*US\$38/);
  assert.doesNotMatch(unionPayTerms(id,'2027-01-06'),/US\$35/);
  assert.match(unionPayTerms(id,'2027-01-06'),/US\$38/);
}
assert.match(unionPayTerms('uprestige','2027-01-31'),/10 次.*5 次/);
assert.doesNotMatch(unionPayTerms('uprestige','2027-02-01'),/10 次/);
assert.match(unionPayTerms('uprestige','2027-02-01'),/5 次/);
assert.equal(unionPayTerms('lk','2026-12-20'),'');
assert.equal(find('TPE','uhk','','','2027-10-19').length,5);
assert.equal(find('TPE','uhk','','','2027-10-20').length,0);
assert.equal(find('SIN','','','Jewel 銀聯')[0].room.name,'Changi Lounge');
assert.equal(find('','','','大來卡').length,130);
assert.equal(find('','','','Diners Club').length,130);

assert.equal(find('HKG','uprestige','','60')[0].room.methods.uprestige.window,'06:00–翌日 01:00');
for(const id of ['uhk','uprestige']){
  assert.equal(find('HKG',id,'','35')[0].room.methods[id].window,'23:00–翌日 01:00、06:00–15:00');
}
assert.equal(find('','vac','','Infinite').length,1);
assert.equal(find('','vac','','Signature').length,1);
assert.equal(find('','','','Visa 商務御璽卡').length,6);

// The Canadian directory and Taiwan U.First card offer have separate eligibility.
assert.equal(find('TPE','vca').length,5);
assert.equal(find('TPE','vca','T2').length,3);
assert.equal(find('TPE','vca','','Zone A').length,1);
assert.equal(find('TPE','','','Visa 台灣發卡').length,4);
assert.equal(find('TPE','','','Visa 加拿大發卡').length,5);
assert.equal(find('TPE','','','VISA Airport Companion').length,5);
assert.equal(find('TPE','','','VISA','2027-04-01').length,5);
assert.equal(find('TPE','visa','','A1 區','2027-04-01').length,0);
assert.equal(find('KIX','vca').length,1);
assert.equal(find('KIX','vca')[0].room.name,'SOUTH LOUNGE');
assert.equal(find('HND','jp','','PREMIUM').length,0);
assert.equal(find('HND','vca','T3').length,1);
assert.equal(find('ICN','vca').length,8);
assert.equal(find('ICN','vca','','Matina Gold').length,0);
assert.equal(find('SIN','vca').length,10);
assert.equal(find('HAN','vca','','Lac Viet')[0].room.methods.vca.window,'06:00 至末班機');
assert.equal(find('HKG','vca','T2')[0].room.place.includes('安檢前'),true);
assert.equal(find('CDG','vca','T2C').length,1);
assert.equal(find('FRA','vca').length,1);
assert.equal(find('SYD','vca').length,2);
assert.equal(find('LHR','vca').length,5);
assert.equal(find('YVR','vca').length,1);
assert.equal(find('EZE','vac')[0].room.methods.vac.terms,'vipEze');
assert.equal(find('','dcjp').filter(({room:r})=>r.methods.dcjp.excludesPremierGuest).length,6);
assert.match(plans.vca.entry,/加拿大.*會員年度.*32/);
assert.equal(find('','vca').length,82);
const canadianSources=new Map();
for(const {room} of find('','vca')){
  const method=room.methods.vca;
  const url=new URL(guide.links[method.source]);
  if(url.pathname==='/lounges'){
    const key=url.searchParams.get('airport');
    assert.ok(key);
    assert.equal(url.searchParams.get('type'),'1');
    if(canadianSources.has(key)) assert.equal(canadianSources.get(key),room.code);
    canadianSources.set(key,room.code);
  }else{
    assert.equal(url.pathname,'/lounge/details');
    assert.match(url.searchParams.get('loungeCode'),/^N[0-9]+$/);
  }
}

// Separate card, cabin, operating carrier and membership routes.
['ax.twglobal','ax.lhEnd','ax.platinum','ax.evaglobal'].forEach(checkSource);
for(const [,,, ,refs] of amexComparison) refs.forEach(checkSource);
const ids=['amexblack','amex','amexeva'];
for(const r of guide.rooms){
  const matches=ids.filter(id=>r.methods[id]);
  if(!matches.length)continue;
  const all=['centurion','australia','sidecar','local','plaza'].includes(r.amexNetwork);
  if(r.amexNetwork==='eva'){
    const expected=r.code==='TPE'?['amexblack']:[];
    if(!r.name.endsWith('The Infinity'))expected.push('amexeva');
    assert.deepEqual(matches,expected);
  }else if((['CTS','NGO'].includes(r.code)||r.code==='PEN'&&r.terminal==='國內線')&&r.name.startsWith('Plaza Premium Lounge')){
    assert.deepEqual(matches,['amex','amexeva']); // CTS issuer confirms Platinum; independent Centurion listing not yet verified.
  }else{
    assert.deepEqual(matches,all?ids:r.amexNetwork==='mexico'?['amexblack','amex']:['amex','amexeva']);
  }
  if(r.methods.amex&&r.methods.amexeva){
    assert.equal(entryMethod(r,'amexeva').window,r.methods.amex.window);
    assert.equal(entryMethod(r,'amexeva').rule,r.methods.amex.rule);
    assert.equal(entryMethod(r,'amexeva').source,r.methods.amex.source);
  }
  for(const id of matches){
    const detail=amexEntry(r,id);
    assert.ok(detail.lines.length);
    detail.sources.forEach(checkSource);
    if(id==='amexblack')assert.doesNotMatch(detail.lines.join(''),/出發前 3 小時|1 位同班機|限起飛前 90/);
  }
}
const rules=(code,id,query='')=>amexEntry(find(code,id,'',query)[0].room,id).lines.join('');
// EVA's co-brand cabin rules do not establish eligibility for a Taiwan Centurion Card.
const evaComparison=amexComparison.find(row=>row[4].includes('ax.eva'));
assert.match(evaComparison[1],/Centurion.*不限艙等.*各級貴賓室.*The Garden.*升等票及哩程兌換票不適用/);
assert.doesNotMatch(evaComparison[1],/商務艙|經濟艙|不可攜伴/);
assert.match(evaComparison[3],/長榮簽帳白金卡.*經濟艙用 The Club.*豪經艙用 The Star.*商務艙.*The Garden/);
const tpeBlack=find('TPE','amexblack','T2','長榮');
assert.deepEqual(Array.from(tpeBlack,row=>row.room.name.split(' · ')[1]),['The Garden','The Infinity','The Star','The Club']);
for(const {room} of tpeBlack){
  const detail=amexEntry(room,'amexblack');
  assert.equal(room.methods.amexblack.basis,'editorial');
  assert.match(detail.lines.join(''),/不限艙等/);
  assert.doesNotMatch(detail.lines.join(''),/限搭乘|僅限|不可攜伴|I 艙|Z 艙/);
  if(room.name.endsWith('The Garden')){
    assert.match(detail.lines[0],/憑 Centurion 黑卡不限艙等.*升等票及哩程兌換票不適用/);
    assert.match(room.note,/長榮鑽石卡.*國際線.*憑會籍入場，不限艙等及票價產品/);
    assert.ok(room.sources.includes('ax.eva'));
  }else{
    assert.doesNotMatch(detail.lines.join(''),/升等|酬賓票|兌換票/);
  }
  assert.equal(detail.sources.length,0);
  assert.ok(!room.methods.pp&&!room.methods.amex);
}
assert.equal(find('TPE','amexeva','T2','Infinity').length,0);
assert.equal(find('TPE','amexblack','T2','The Infinity')[0].room.hours,'04:30–23:30');
assert.equal(find('TPE','amexblack','','長榮 PP').length,0);
assert.equal(find('KHH','amexblack').length,0);
assert.equal(find('TSA','amexblack','','長榮').length,0);
assert.equal(find('TPE','amexblack').length,8);
assert.equal(find('TPE','amex').length,4);
assert.equal(find('TPE','amexeva').length,7);
assert.equal(find('TPE','amexeva','T2','Garden').length,1);
assert.equal(find('TPE','amexeva','T2','Star','2027-02-28').length,1);
assert.equal(find('TPE','amexeva','T2','Club','2027-02-28').length,1);
assert.equal(find('TPE','amexeva','T2','Star','2027-03-01').length,0);
assert.equal(find('TPE','amexeva','T2','Club','2027-03-01').length,0);
for(const name of ['Garden','Infinity','The Star','The Club']){
  assert.equal(find('TPE','amexblack','T2',name,'2027-02-28').length,1);
  assert.equal(find('TPE','amexblack','T2',name,'2027-03-01').length,0);
}
assert.equal(find('TPE','amexblack','','','2027-02-28').length,8);
assert.equal(find('TPE','amexblack','','','2027-03-01').length,4);
assert.equal(find('TPE','amexeva','T2','Garden','2027-03-01').length,1);
assert.equal(amexRelated(guide,{airport:'TPE',program:'amexblack',terminal:'T2',query:'長榮'},'2027-03-01').notices.filter(r=>r.status.includes('屆滿')).length,4);
assert.equal(find('TPE','amexeva','T2','Garden','2027-03-01').length,1);

assert.equal(find('TPE','amex','','Garden').length,0);
assert.equal(find('KHH','amexeva').length,1);
assert.equal(find('KHH','amex').length,0);
assert.match(rules('TPE','amexeva','Garden'),/I 艙.*Z 艙.*非自願升等.*不可攜伴/);
assert.match(rules('TPE','amexeva','Star'),/豪華經濟艙/);
assert.match(rules('TPE','amexeva','Club'),/經濟艙/);
assert.match(rules('TPE','amexeva','Blossom'),/轉機旅客不適用/);
assert.match(rules('TSA','amex'),/國際線出發/);
assert.match(rules('YVR','amexeva'),/3 小時.*Priority Pass.*2 小時/);
assert.match(rules('LAS','amexeva','Sidecar'),/90 分鐘/);
assert.match(rules('HKG','amexblack','百夫長'),/2 位賓客.*未滿 18 歲/);
assert.match(rules('HKG','amex','百夫長'),/1 位同班機.*3 小時.*5 小時/);
assert.match(rules('SYD','amexblack','百夫長'),/17 歲以下/);
assert.match(rules('HND','amexeva','達美'),/基本經濟艙.*轉機.*付費/);
assert.match(rules('PHX','amex','Escape'),/美國發行/);
assert.equal(find('BNE','amex','','Escape').length,0);
assert.equal(find('HND','amexblack','','Delta').length,0);
assert.equal(find('HND','amex','','Delta One').length,0);
assert.equal(find('PHX','amexblack','','Escape').length,0);
const related=(airport='',program='',query='',terminal='')=>amexRelated(guide,{airport,program,query,terminal});
for(const r of guide.amexNotices){
  assert.ok(r.reason&&r.status&&r.sources.length&&!r.methods&&guide.airports[r.code]);
  r.sources.forEach(checkSource);
  assert.ok(!keys.has([r.code,r.terminal,r.name].join('/')));
}
const reviewText=/實務整理|查核|待確認|公開資料推定|未見可公開引用|卡優|須核對直接入場|已核對的|尚未查到|名錄列|名錄時段|不同頁面|有出入|這裡採用|未計入可用館別|本頁先列/;
for(const [id,p] of Object.entries(plans)){
  assert.doesNotMatch([p.label,p.tip,p.entry].join(''),reviewText,id);
}
for(const r of guide.rooms){
  const description=[r.name,r.hours,r.place,r.note,r.warning,r.features];
  for(const m of Object.values(r.methods))description.push(m.rule,m.window);
  assert.doesNotMatch(description.join(''),reviewText,r.code+' '+r.name);
}
for(const n of guide.pending)assert.doesNotMatch(n.status+n.reason,reviewText);
assert.match(guide.pending.find(n=>n.code==='CDG'&&n.program==='dp').status,/暫停/);
assert.match(find('TPE','pp','','Oriental')[0].room.warning,/清潔閉館/);
assert.match(find('YUL','mc','','Air France')[0].room.warning,/15:30–18:30/);
assert.match(find('AKJ','dcjp')[0].room.methods.dcjp.rule,/¥1,100/);
for(const row of amexComparison) assert.doesNotMatch(row.slice(0,4).join(''),reviewText);
for(const r of guide.amexNotices)assert.doesNotMatch(r.status+r.reason,reviewText);
for(const {room} of find('','amexblack')){
  assert.doesNotMatch(amexEntry(room,'amexblack').lines.join(''),reviewText);
}
for(const filters of [['','amexblack'],['','','黑卡 Priority Pass'],['HND','amexblack','Delta'],
    ['PHX','amexblack','Escape','T3'],['SEA','amexblack','A11'],['','amexeva'],['','','MEX 長白']]){
  assert.deepEqual(Object.keys(related(...filters)).sort(),['notices','taiwanPP']);
}
for(const id of ids){
  for(const q of ['Sidecar','SideCar','Side Car','小型貴賓室','小型館']){
    assert.equal(find('',id,'',q).length,1);
    assert.equal(find('',id,'',q)[0].room.code,'LAS');
    const {notices}=related('',id,q);
    assert.equal(notices.length,1);
    assert.equal(notices[0].code,'CLT');
    assert.match(notices[0].reason,/2027/);
  }
  assert.equal(find('LAS',id).length,2);
  assert.equal(find('CLT',id).length,1);
  assert.equal(find('CLT',id,'A 指廊').length,0);
  assert.equal(related('CLT',id,'','D/E 指廊').notices.length,0);
  assert.equal(related('CLT',id,'','A 指廊').notices.length,1);
  assert.equal(find('BOM',id).length,0);
  assert.match(related('BOM',id).notices[0].reason,/Coco Club.*Adani/);
}
assert.match(rules('LAS','amexblack','Sidecar'),/台灣黑卡當站入場時間仍依館方確認/);
assert.match(rules('LAS','amexeva','Sidecar'),/1 位同班機旅客.*US\$50.*US\$30.*未滿 2 歲/);
assert.match(rules('LAS','amex','Sidecar'),/1 位同班機旅客.*US\$50.*US\$30/);
assert.equal(find('LAS','amexblack','','小型貴賓室')[0].room.hours,'08:00–22:00');
assert.ok(find('LAS','amex','','Sidecar')[0].room.place.includes('D1'));
assert.equal(related('','pp','Sidecar').notices.length,0);
assert.equal(related('','','CLT Sidecar').notices.length,1);
const twPP=related('','amexblack').taiwanPP;
assert.equal(twPP.length,6);
assert.equal(new Set(twPP).size,6);
assert.ok(twPP.every(r=>r.methods.pp));
assert.equal(twPP.filter(r=>r.methods.amexblack).length,5);
assert.equal(related('TPE','amexblack').taiwanPP.length,5);
assert.equal(related('TPE','amexblack','','T1').taiwanPP.length,2);
assert.equal(related('TPE','amexblack','','T2').taiwanPP.length,3);
assert.equal(related('TSA','amexblack').taiwanPP.length,1);
assert.equal(related('KHH','amexblack').taiwanPP.length,0);
for(const id of ['amex','amexeva','pp','visa',''])assert.equal(related('TPE',id).taiwanPP.length,0);
for(const q of ['TPE 黑卡','Centurion 卡 桃園','桃園 Centurion','TPE 黑卡 PP','美運黑卡 TPE']){
  const res=related('','',q);
  assert.equal(res.taiwanPP.length,5,q);
  assert.equal(find('','','',q).length,q.includes('PP')?4:8,q);
}
assert.equal(related('','','台灣 黑卡').taiwanPP.length,6);
assert.equal(related('','amexblack','環亞').taiwanPP.length,5);
assert.equal(related('HKG','amexblack').taiwanPP.length,0);
assert.equal(related('','amexblack','Sidecar').taiwanPP.length,0);
for(const q of ['東方宇逸','Oriental Club Lounge']){
  const res=related('TPE','amexblack',q);
  assert.equal(res.taiwanPP.length,1);
  assert.equal(res.taiwanPP[0].methods.pp.source,'tp.2');
}
['ax.khhPP','ax.rmqPP'].forEach(checkSource);
for(const [area,operator,pp] of [['C','05:00–19:00','05:00–23:00'],['A1','07:00–19:00','05:00–21:00']]){
  const room=find('TPE','amexblack','',area)[0].room;
  assert.equal(room.hours,operator);
  assert.equal(room.methods.pp.listedWindow,pp);
  assert.equal(room.methods.pp.window,operator);
  assert.match(room.methods.pp.rule,/2 小時.*未滿 2 歲免費/);
}
const plaza=find('','amexblack','','環亞').map(row=>row.room);
assert.equal(plaza.length,32);
assert.equal(plaza.filter(r=>r.methods.pp).length,30);
assert.equal(find('TSA','amexblack').length,1);
assert.equal(find('TPE','amexblack','','Oriental').length,0);
assert.equal(find('TPE','amexblack','T1').length,2);
assert.equal(find('TPE','amexblack','T2').length,6);
for(const r of plaza){
  assert.equal(r.amexNetwork,'plaza');
  assert.ok(!r.centurionReview&&r.methods.amex&&r.methods.amexeva);
  assert.ok(r.methods.amexblack.rule&&!r.methods.amexblack.sameAs);
  const {lines,sources}=amexEntry(r,'amexblack');
  assert.match(lines.join(''),/符合資格.*主卡本人.*無須出示 PP.*附卡.*攜伴/);
  assert.doesNotMatch(lines.join(''),/附屬卡及同行親友自費/);
  assert.match(amexEntry(r,'amex').lines.join(''),/附屬卡及同行親友自費/);
  assert.deepEqual(Array.from(sources),['ax.twglobal','ax.ppl','at.1']);
}
const aurora=find('HEL','amexblack')[0].room;
const lumi=find('HEL','pp','','環亞')[0].room;
assert.match(aurora.name,/Aurora/);
assert.match(lumi.name,/Lumi/);
assert.equal(aurora.hours,'10:00–20:00');
assert.match(lumi.hours,/週日 10:00/);
assert.ok(!aurora.methods.pp&&!lumi.methods.amexblack);
assert.equal(find('HEL','amexblack','','Lumi').length,0);
assert.equal(find('HEL','pp','','Aurora').length,0);
assert.equal(find('HEL','amex','','環亞')[0].room,aurora);
assert.equal(find('HEL','amexeva','','環亞')[0].room,aurora);
// Review notes stay in source data, outside the public directory.
const audit=guide.rooms.filter(r=>r.centurionReview);
assert.equal(audit.filter(r=>r.amexNetwork==='delta').length,4);
assert.equal(audit.filter(r=>r.amexNetwork==='escape').length,2);
assert.equal(find('PHX','amexblack','T3','PP').length,0);
assert.ok(find('PHX','pp','T3').some(({room})=>room.amexNetwork==='escape'));
assert.equal(audit.length,6);
assert.equal(audit.filter(r=>r.methods.pp).length,1);
assert.equal(find('PHX','pp','T4','','2026-12-21').filter(e=>e.room.amexNetwork==='escape').length,0);
assert.equal(related('','amexblack','PP').notices.length,0);
assert.equal(find('','amexblack','','PP').length,30);
assert.equal(find('SYD','pp','T1','抵達').length,1);
const sydArr=find('SYD','pp','T1','抵達')[0].room;
assert.match(guide.links[sydArr.methods.pp.source],/syd19-plaza-premium-lounge-international-arrivals/);
assert.equal(sydArr.hours,'06:00–20:00');
assert.equal(sydArr.methods.dp.window,'06:00–18:00');
assert.equal(find('SYD','pp','T1','Priority Pass').length,3);
assert.equal(new Set([...audit,...plaza].map(r=>r.methods.amex.source)).size,38);
assert.equal(new Set([...audit,...plaza].filter(r=>r.methods.pp).map(r=>r.methods.pp.source)).size,31);
for(const r of audit){
  assert.ok(r.centurionReview.note&&r.centurionReview.note.length>=10);
  if(r.centurionReview.source)checkSource(r.centurionReview.source);
  assert.equal(!!r.methods.pp,r.code==='PHX'&&r.terminal==='T3');
  if(r.methods.pp)assert.ok(r.methods.pp.rule);
  assert.equal(amexEntry(r,'amexblack'),null);
  assert.ok(!r.methods.amexblack);
  assert.ok(!find(r.code,'amexblack',r.terminal).some(({room})=>room===r));
}
assert.match(plans.amexblack.tip,/1,550.*Priority Pass/);
assert.match(find('KTI','amexblack')[0].room.methods.pp.rule,/不接受兒童/);
assert.match(find('YVR','amexblack','','環亞')[0].room.methods.amexblack.rule,/3 小時.*2 小時/);
assert.match(audit.find(r=>r.code==='SEA'&&r.name.includes('A11')).centurionReview.note,/Delta One/);
console.log('32 Plaza Premium primary-card listings, %d pending partners, 31 same-room PP routes.',guide.pending.length);
assert.ok(audit.every(r=>!r.methods.amexblack&&r.amexNetwork!=='eva'));
assert.equal(find('MEX','amexblack').length,4);
assert.equal(find('MTY','amex').length,2);
assert.equal(find('MTY','amexeva').length,0);
assert.equal(find('MEX','amexeva').length,0);
assert.equal(find('','amexblack').length,66);
assert.equal(find('','amex').length,72);
assert.equal(find('','amexeva').length,70);
for(const word of ['AMEX','美國運通','美運','American Express']){
  assert.equal(find('','','',word).length,77);
}
for(const [word,id] of [['長白','amexeva'],['長榮簽帳白金','amexeva'],['大白','amex'],['黑卡','amexblack'],['Centurion 卡','amexblack'],['百夫長卡','amexblack']]){
  const list=find('','','',word);
  assert.equal(list.length,find('',id).length,word);
  assert.ok(list.every(row=>row.methods.join(',')===id),word);
}
console.log('Taiwan Amex cards and program-specific room restrictions passed.');

// The airport's local date controls holiday hours, independently of card validity in Taiwan.
const schedule=vm.runInNewContext(load('cards/cards.js')+';loungeSchedule',{URL});
const oriental=find('TPE','pp','','Oriental')[0].room;
assert.equal(oriental.timeZone,'Asia/Taipei');
for(const [start,next] of [['2026-12-25','2026-12-26'],['2027-01-01','2027-01-02'],['2027-01-09','2027-01-10'],['2027-01-12','2027-01-13'],['2027-01-26','2027-01-27']]){
  assert.match(schedule(oriental,new Date(start+'T23:01:00+08:00')).hours,/00:00–23:00/);
  assert.match(schedule(oriental,new Date(next+'T00:01:00+08:00')).hours,/05:00–24:00/);
  assert.match(schedule(oriental,new Date(next+'T05:01:00+08:00')).hours,/05:00–24:00/);
}
assert.equal(schedule(oriental,new Date('2027-01-28T00:01:00+08:00')).hours,'24 小時');
assert.equal(schedule(oriental,new Date('2027-01-28T00:01:00+08:00')).upcoming,'');
const euRooms=guide.rooms.filter(r=>guide.regions['歐洲'].includes(r.code));
for(const r of euRooms.filter(r=>r.specialHours)){
  const dates=Object.keys(r.specialHours);
  for(const date of dates){
    const now=new Date(date+'T12:00:00Z');
    const s=schedule(r,now);
    assert.ok(s.hours.includes(r.specialHours[date]));
    for(const other of dates)assert.equal(s.upcoming.includes(other.replaceAll('-','.')),other>date);
  }
  const last=schedule(r,new Date('2027-01-02T09:00:00Z'));
  assert.equal(last.hours,r.hours);
  assert.equal(last.upcoming,'');
}
const heathrow=find('LHR','pp','T2')[0].room;
assert.match(heathrow.place,/A18/);
assert.equal(schedule(heathrow,new Date('2026-12-24T23:59:00Z')).hours,'05:00–21:00');
assert.match(schedule(heathrow,new Date('2026-12-25T00:00:00Z')).hours,/06:00–15:00/);
const cph=find('CPH','pp','T2')[0].room;
assert.match(schedule(cph,new Date('2026-12-31T23:01:00Z')).hours,/08:00–20:30/);
assert.equal(find('LGW','pp','南航廈')[0].room.hours,'06:30–14:00');
assert.equal(find('LGW','mc','北航廈')[0].room.hours,'04:00–20:00');
assert.equal(find('LHR','pp','T3','My Lounge')[0].room.name,'My Lounge');
assert.match(find('LHR','pp','T3','抵達')[0].room.methods.pp.rule,/同行者.*當日登機證/);
assert.deepEqual(Array.from(find('ARN','pp','','申根'),x=>x.room.name),['Aspire Lounge · 申根區']);
assert.equal(find('ARN','mc','','non-Schengen')[0].room.name,'Aspire Lounge · 非申根區');
assert.equal(find('FCO','pp','','申根')[0].room.terminal,'T1');
assert.equal(find('FCO','pp','','非申根')[0].room.terminal,'T3');
assert.equal(find('VIE','mc','T3')[0].room.name,'SKY Lounge');
assert.match(find('ZRH','pp','','Centre')[0].room.warning,/轉機旅客無法入場/);
assert.match(find('FRA','mc','T3','法航')[0].room.warning,/20:00/);
assert.equal(find('CDG','dp','T1').length,0);
assert.equal(find('ARN','amexblack').length,0);
console.log('PASS Europe lounge locations, admission methods and airport-local schedules');

const blush=find('LHR','dc','T4')[0].room;
assert.equal(blush.methods.pp.window,blush.methods.mc.window);
assert.equal(blush.methods.vca.window,blush.methods.dc.window);
assert.notEqual(blush.methods.pp.window,blush.methods.dc.window);
assert.match(find('LHR','vca','T3','My Lounge')[0].room.methods.vca.rule,/限事先預約/);
assert.equal(find('LHR','visa').length,0);
assert.equal(find('FCO','vca','T1').length,1);
assert.equal(find('AMS','vca','出發大廳 2')[0].room.methods.vca.window,'06:00–22:00');

// North America: distinguish airport zones, program hours and infant rules.
for(const [airport,us,dom,intl] of [['YYZ',2,2,2],['YVR',1,2,2],['YYC',1,2,2],['YUL',1,1,1]]){
  for(const [word,n] of [['赴美',us],['transborder',us],['國內線',dom],['國際線',intl]]){
    assert.equal(find(airport,'','',word).length,n,airport+' '+word);
  }
}
assert.equal(find('YYZ','dp','T1','國際線').length,0);
assert.ok(guide.pending.some(r=>r.code==='YYZ'&&r.terminal==='T1'&&r.program==='dp'));
assert.equal(find('SFO','dp','','Virgin').length,0);
assert.equal(find('SFO','pp','','Virgin')[0].room.methods.pp.window,'09:00–12:00、17:00–22:30');
assert.equal(find('SFO','mc','','Virgin')[0].room.methods.mc.window,'09:00–13:30、18:00–22:30');
assert.equal(find('SFO','dp','','華航').length,1);
assert.match(find('LAS','pp','D 指廊')[0].room.methods.pp.rule,/未滿 2 歲無法/);
assert.match(find('LAS','mc','D 指廊')[0].room.methods.mc.rule,/未滿 2 歲免費/);
assert.equal(find('JFK','dp','T4').length,0);
assert.match(find('JFK','dp','T1','VIP ONE')[0].room.warning,/安檢前/);
assert.equal(find('DFW','dp','D 航廈','環亞').length,2);
assert.equal(find('DFW','pp','D 航廈','環亞').length,0);
assert.equal(find('ONT','pp','T2')[0].room.hours,'05:00–00:00');
assert.equal(find('TIJ','mc').length,1);
assert.equal(find('MTY','pp').length,3);
const programWindow=vm.runInNewContext(load('cards/cards.js')+';entryWindow',{URL});
const montreal=find('YUL','dp','','法航')[0].room;
const windowAt=(id,date)=>programWindow(montreal,montreal.methods[id],new Date(date));
assert.match(windowAt('dp','2026-12-28T04:59:59Z'),/^04:00.*2026.12.28/);
assert.match(windowAt('dp','2026-12-28T05:00:00Z'),/^2026.12.28.*07:00–翌日 00:15/);
assert.match(windowAt('dp','2027-01-05T04:59:59Z'),/00:15/);
assert.equal(windowAt('dp','2027-01-05T05:00:00Z'),'04:00–22:00');
assert.match(windowAt('pp','2026-12-30T14:00:00Z'),/04:00–15:30、18:30–22:00/);
console.log('PASS North American departure zones, access programs and holiday windows');

// Admission depends on the departing area and the program, even at the same gate.
for(const [region,total] of [['中美洲',6],['加勒比海',10],['南美洲',20]]){
  assert.equal(guide.regions[region].length,total);
  for(const code of guide.regions[region])assert.ok(find(code).length,code);
}
assert.equal(find('PTY','pp','T2').length,2);
assert.equal(find('SJO','pp').length,2);
assert.equal(find('SJO','dp').length,1);
assert.equal(find('MBJ','','','入境')[0].room.name,'Club Mobay · 抵達館');
assert.equal(find('MBJ','','','出境').length,1);
assert.equal(find('KIN','','','抵達').length,0);
assert.equal(find('NAS','','','赴美線')[0].room.name,'The Lounge Nassau');
assert.equal(find('NAS','','','國內線')[0].room.name,'The Lignum Club at LPIA');
assert.equal(find('NAS','','','加拿大國內線').length,0);
assert.equal(find('AUA','','','赴美').length,2);
assert.equal(find('PUJ','mc','A 航廈').length,2);
assert.equal(find('PUJ','pp','A 航廈').length,1);
assert.match(find('PUJ','dp','A 航廈').find(x=>x.room.name.includes('A5/6')).room.warning,/限成人/);
assert.equal(find('PUJ','dp','A 航廈').length,2);
assert.match(find('SDQ','pp','B 航廈')[0].room.warning,/聯營/);
assert.equal(find('BOG','','','國內線').length,4);
assert.equal(find('BOG','','','國際線').length,4);
assert.equal(find('BOG','dp').length,4);
assert.equal(find('BOG','dp','','國際線').length,3);
assert.equal(find('BOG','dp','','國內線').length,1);
assert.equal(find('BOG','dp','','出境').length,3);
assert.equal(find('BOG','dp','','出發').length,4);
assert.equal(find('GRU','dp','','抵達').length,1);
assert.equal(find('GRU','dp','','出發').length,5);
assert.equal(find('GIG','dp','','抵達').length,1);
assert.equal(find('LIM','pp','','國際線').length,2);
assert.equal(find('LIM','mc','','國內線').length,1);
assert.equal(find('SCL','mc','','The Lounge').length,0);
assert.ok(guide.pending.some(n=>n.code==='SCL'&&n.program==='mc'));
assert.match(find('SCL','pp','','天合聯盟')[0].room.warning,/聯營/);
const heroica=find('CTG','','國內線','Heroica')[0].room;
assert.match(heroica.methods.pp.rule,/不接待兒童/);
assert.match(heroica.methods.pp.window,/週日不開放/);
assert.match(heroica.methods.mc.rule,/未滿 7 歲免費/);
assert.match(find('EZE','vac')[0].room.methods.vac.rule,/阿根廷發行/);
assert.equal(find('EZE','amex')[0].room.hours,'09:00–00:00');
assert.match(find('MVD','pp')[0].room.place,/7 與 8/);
assert.equal(find('GRU','dp','T3','LATAM')[0].room.hours,'22:30–翌日 15:00');
assert.equal(find('GIG','mc','','GOL').length,1);
assert.equal(find('GIG','pp','','GOL').length,2);
assert.equal(find('GIG','dp','','環亞').length,3);
assert.equal(find('GIG','dp','','抵達').length,1);
console.log('PASS Latin American and Caribbean flights, children, terminal and admission rules');

const africa=guide.regions['非洲'];
assert.equal(africa.length,41);
const africaRooms=guide.rooms.filter(r=>africa.includes(r.code));
assert.equal(africaRooms.length,108);
for(const code of africa)assert.ok(find(code).length,code);
for(const r of africaRooms){
  assert.ok(r.departureZones.length,r.name);
  if(r.hours==='依入場方案而異')for(const m of Object.values(r.methods))assert.ok(m.window,r.name);
}
assert.equal(find('CAI','pp').length,8);
assert.equal(find('CAI','amex','T3').length,3);
assert.equal(find('CAI','amexeva').length,5);
assert.equal(find('CAI','dp','T3','3F').length,1);
assert.match(find('CAI','dp','T3','3S')[0].room.methods.dp.rule,/沙烏地/);
assert.match(rules('CAI','amex','3S'),/3 小時.*未滿 6 歲/);
assert.match(find('CAI','dp','T2','Premium Lounge').find(x=>x.room.name.includes('AHLEIN')).room.methods.dp.rule,/50%/);
assert.equal(find('JNB','pp','','國內線').length,2);
assert.equal(find('JNB','mc','','國際線').length,4);
const bidvest=find('JNB','dp','B 航廈')[0].room;
assert.match(bidvest.methods.pp.rule,/不得入場/);
assert.match(bidvest.methods.mc.rule,/免費/);
assert.match(bidvest.methods.dp.rule,/無法直接刷/);
assert.equal(find('CPT','dp','','國際線').length,2);
assert.equal(find('NBO','dp','','國內線').length,2);
assert.equal(find('NBO','dp','','國際線').length,7);
assert.equal(find('NBO','amexblack','T1C').length,1);
assert.equal(find('NBO','amexblack','T1D').length,0);
assert.equal(find('ADD','pp','T2','A7').length,1);
assert.equal(find('ZNZ','pp','','抵達').length,1);
assert.equal(find('ZNZ','pp','','出發').length,2);
assert.equal(find('SEZ','dp','','抵達').length,1);
assert.equal(find('SEZ','pp','','抵達').length,0);
assert.equal(find('SEZ','dp','','出發').length,1);
assert.equal(find('LOS','pp','','入境').length,2);
assert.equal(find('LOS','pp','','出境').length,4);
assert.equal(find('LOS','mc','','Gabfol').length,1);
assert.equal(find('MBA','pp','','Safari VIP').length,0);
const airspace=find('ABV','mc','','Airspace')[0].room;
assert.equal(airspace.hours,'07:00–20:00');
assert.equal(find('ABV','pp','','Airspace').length,1);
assert.equal(schedule(airspace,new Date('2026-12-24T22:59:59Z')).hours,airspace.hours);
assert.match(schedule(airspace,new Date('2026-12-24T23:00:00Z')).hours,/休館/);
assert.equal(schedule(airspace,new Date('2026-12-25T23:00:00Z')).hours,airspace.hours);
assert.match(schedule(airspace,new Date('2026-12-31T23:00:00Z')).hours,/休館/);
assert.equal(find('CMN','dp').length,2);
assert.equal(guide.pending.filter(r=>r.code==='CMN'&&r.program==='dp').length,2);
assert.match(find('LVI','mc')[0].room.methods.mc.rule,/12 月 25 日/);
assert.match(find('VFA','pp','','Dzimbahwe')[0].room.methods.pp.rule,/未滿 12 歲不得/);
console.log('PASS African lounge access, departures, arrivals, children and closures');

// Oceania. Separate departures, arrivals, reciprocal access and card windows.
const oceania=guide.rooms.filter(r=>guide.regions['大洋洲'].includes(r.code));
assert.equal(oceania.length,23);
assert.equal(new Set(oceania.map(r=>r.code)).size,12);
assert.equal(find('WSI','pp')[0].room,find('WSI','dp')[0].room);
assert.equal(find('WSI','mc').length,0);
assert.equal(find('SYD','','','Rayleigh').length,0);
for(const room of oceania){
  assert.ok(room.departureZones.length);
  if(room.hours==='依入場方案而異'){
    for(const id of Object.keys(room.methods)){
      const m=entryMethod(room,id);
      if(id==='vca')assert.match(m.rule,/入場時段以 Visa Airport Companion/);
      else assert.ok(m.window,room.name+' '+id);
    }
  }
}
assert.equal(find('SYD','','','出境').length,3);
assert.equal(find('SYD','mc','','抵達').length,1);
assert.equal(find('SYD','dp','','出發').length,2);
assert.equal(find('SYD','amex','T2','國內線').length,1);
assert.equal(find('SYD','pp','T2','環亞').length,0);
assert.match(find('SYD','mc','T2')[0].room.hours,/週六 05:30/);
assert.equal(find('MEL','dp','T2','The House')[0].room.name,'Aspire Lounge');
assert.equal(find('ADL','','T1','國內線').length,2);
assert.equal(find('ADL','amex','','國際線').length,1);
assert.match(rules('ADL','amexeva','國際線'),/3 小時.*Priority Pass.*2 小時/);
assert.match(find('MEL','dc','T2','Aspire')[0].room.methods.pp.rule,/起飛前 3 小時/);
assert.match(find('PER','dp','T1')[0].room.methods.dp.rule,/20 澳元/);
assert.equal(find('PER','dp','T2').length,0);
assert.equal(find('BNE','dp').length,0);
assert.equal(guide.pending.filter(r=>r.code==='BNE'&&r.reason.includes('2027 年 1 月 20 日')).length,4);
assert.equal(find('ZQN','','','國內線').length,0);
const manaia=find('ZQN','dp')[0].room;
assert.match(manaia.methods.pp.window,/18:20/);
assert.match(manaia.methods.dp.window,/18:30/);
assert.equal(entryMethod(manaia,'amexeva').window,'07:00–20:30');
assert.match(find('CHC','mc')[0].room.methods.mc.window,/20:00/);
assert.match(find('CHC','pp')[0].room.methods.pp.window,/20:30/);
assert.match(find('NAN','pp')[0].room.methods.pp.rule,/未滿 3 歲/);
assert.match(find('GUM','dp')[0].room.methods.dp.rule,/2 小時/);
assert.equal(find('SPN','mc')[0].room.hours,'23:00–翌日 16:30');
console.log('PASS Oceania card access, terminals, split hours and closures');

// The direction of travel and the access programme both affect admission.
const asiaCodes=['台灣','香港與澳門','日本','韓國','中國','東南亞','南亞','中東與土耳其'].flatMap(k=>guide.regions[k]);
assert.equal(asiaCodes.length,100);
const asianRooms=guide.rooms.filter(r=>asiaCodes.includes(r.code));
assert.equal(asianRooms.length,361);
for(const r of asianRooms)assert.ok(r.departureZones?.length,r.name);
for(const [code,dom,intl] of [['HND',7,6],['BKK',2,14],['IST',1,2],['SAW',1,2],['KUL',4,9],['SGN',4,3],['PVG',8,8],['ICN',0,10],['TPE',0,9],['DMK',4,4]]){
  assert.equal(find(code,'','','國內線').length,dom,code);
  assert.equal(find(code,'','','國際線').length,intl,code);
}
assert.equal(find('SIN','pp','','出境').length,9);
assert.equal(find('HKG','vca','T2','出境').length,0);
assert.equal(find('DEL','pp','T3','抵達').length,1);
assert.equal(find('DEL','pp','T3','國內線').length,1);
assert.equal(find('DEL','pp','T3','國際線').length,1);
assert.equal(find('BLR','pp','','抵達').length,0);
assert.match(find('BLR','pp','T2','080').find(x=>x.room.name.includes('Arrival')).room.warning,/後續航班/);
assert.equal(find('BKK','pp','SAT-1').length,2);
assert.equal(find('BKK','dp','SAT-1').length,0);
assert.equal(find('BKK','dp','','Cosmo')[0].room.methods.dp.window,'06:00–翌日 02:00');
assert.match(find('BKK','pp','','Coral D1')[0].room.methods.pp.rule,/2.5 小時/);
assert.match(find('BKK','dp','','Coral D1')[0].room.methods.dp.rule,/3 小時/);
assert.match(find('HKT','mc','','Blue Ribbon')[0].room.warning,/實際執飛/);
assert.equal(find('PVG','pp','T1','東航').length,1);
assert.equal(find('PVG','pp','T2').length,5);
assert.equal(find('DAC','pp','T1').length,4);
assert.equal(find('DAC','pp','T2').length,1);
assert.equal(find('DAC','pp','T1','Balaka')[0].room,find('DAC','pp','T2')[0].room);
assert.equal(find('DAC','pp','','Balaka').length,1);
assert.equal(find('DXB','pp','T2').length,1);
assert.equal(find('DXB','pp','T3').length,6);
assert.equal(find('DXB','dp','T3').length,4);
assert.match(find('DXB','pp','T1','Marhaba')[0].room.methods.pp.rule,/不接受兒童/);
assert.match(find('DXB','mc','T1','Marhaba')[0].room.methods.mc.rule,/未滿 2 歲免費/);
assert.match(find('AUH','dp')[0].room.methods.dp.rule,/樓.*D43/);
assert.match(find('AUH','pp')[0].room.methods.pp.rule,/3 小時/);
assert.match(find('MCT','pp')[0].room.methods.pp.rule,/未滿 5 歲/);
assert.match(find('MCT','mc')[0].room.methods.mc.rule,/未滿 6 歲/);
assert.match(find('IST','dp','國內線')[0].room.methods.dp.rule,/登機時間前 ?2 ?小時/);
assert.equal(find('CMB','mc','','Lotus').length,0);
assert.equal(find('CMB','pp','','Lotus').length,1);
assert.equal(find('ESB','mc','國際線').length,0);
assert.equal(find('ESB','mc','國內線').length,1);
const chubu=find('NGO','pp','T1','環亞')[0].room;
const japanAt=iso=>schedule(chubu,new Date(iso));
assert.match(japanAt('2026-12-27T14:59:59Z').hours,/20:30/);
assert.match(japanAt('2026-12-27T15:00:00Z').hours,/00:15/);
assert.match(japanAt('2027-01-04T14:59:59Z').hours,/00:15/);
assert.match(japanAt('2027-01-04T15:00:00Z').hours,/20:30/);
assert.match(japanAt('2027-01-18T01:00:00Z').hours,/00:15/);
assert.match(japanAt('2027-01-23T01:00:00Z').hours,/20:30/);
assert.equal(japanAt('2027-03-28T01:00:00Z').upcoming,'');
assert.match(programWindow(chubu,chubu.methods.pp,new Date('2026-12-31T12:00:00Z')),/00:15/);
assert.equal(programWindow(chubu,chubu.methods.pp,new Date('2027-01-18T01:00:00Z')),'07:00–20:30');
console.log('PASS Asia and Middle East card access, terminals, departure zones and Japanese seasonal hours');

assert.equal(find("TPE","cathayuf","","","2026-12-31").length,0);
assert.equal(find("TPE","cathayuf","","","2027-01-01").length,4);
assert.equal(find("TPE","cathayeva","","","2027-01-01").length,4);
assert.equal(find("TSA","cathayuf","","","2027-01-01").length,1);
assert.equal(find("TSA","cathayeva","","","2027-01-01")[0].room.name,"航空公司聯合貴賓室");
assert.equal(find("KHH","cathayeva","","","2027-01-01").length,1);
assert.equal(find("TPE","cathayuf","","","2028-01-01").length,0);
assert.match(plans.cathayuf.entry,/10 次年度免費.*每人.*每日最多 2 次.*NT\$850/);
assert.ok(find("TPE","cathayuf","","","2027-01-01").every(x=>!x.room.name.includes("長榮航空")));
assert.equal(find('NGO','amex').length,2);
assert.equal(find('NGO','amexblack').length,0);
assert.equal(find('FUK','pp').length,2);
assert.match(find('NRT','jp','T1')[0].room.place,/5 樓/);
assert.equal(find('MYJ','jp','','Sky Lounge')[0].room.specialHours['2027-01-01'],'休館');
assert.match(find('NGS','dcjp')[0].room.methods.dcjp.window,/19:20/);
assert.match(find('KIX','mc','','NODOKA')[0].room.methods.mc.rule,/3,400/);
assert.equal(find('HNL','dc').length,2);

// The separate 2027 JCB U.First campaign is date-scoped, and its selector includes non-lounges. Only matched rooms are listed.
assert.equal(find('','jcbuf','','','2026-12-31').length,0);
assert.equal(find('','jcbuf','','','2027-01-01').length,39);
assert.equal(find('','jcbuf','','','2028-01-01').length,0);
assert.equal(find('TPE','jcbuf','','','2027-01-01').length,5);
assert.equal(find('KHH','jcbuf','','','2027-01-01').length,1);
assert.equal(find('RMQ','jcbuf','','','2027-01-01').length,0);
assert.equal(find('CTS','jcbuf','','','2027-01-01').length,0);
assert.equal(find('UKB','jcbuf','','','2027-01-01').length,0);
assert.equal(find('','jcbuf','','白金','2027-01-01').length,0);
assert.ok(find('','jcbuf','','JCB 晶緻','2027-01-01').length);
assert.equal(find('NRT','jcbuf','','','2027-01-01').length,5);
assert.ok(find('OKA','jcbuf','國際線','','2027-01-01').some(x=>x.room.name.includes('RYURIN')));
assert.match(plans.jcbuf.entry,/4 次免費.*300 次.*NT\$900/);
