'use strict';
const {readFileSync}=require('node:fs');
const {join}=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const load=name=>readFileSync(join(__dirname,'..',name),'utf8');
const {guide,plans,findRooms,currentPlan,sourceAddress}=vm.runInNewContext(
  ['source-links.js','cards/data.js','cards/cards.js'].map(load).join('\n')+
  '\n({guide:cardLoungeGuide,plans:accessPlans,findRooms,currentPlan,sourceAddress})',{URL});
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
  const key=[r.code,r.terminal,r.name].join('/');
  assert.ok(!keys.has(key),key);
  keys.add(key);
  for(const id of r.sources||[]) checkSource(id);
  if(guide.pending.includes(r)){
    assert.ok(r.reason && !r.methods);
    continue;
  }
  assert.ok(r.hours&&r.place&&Object.keys(r.methods).length);
  for(const [id,method] of Object.entries(r.methods)){
    assert.ok(plans[id],key);
    checkSource(method.source);
    const host=new URL(guide.links[method.source]).hostname;
    assert.equal(host,{pp:'www.prioritypass.com',mc:'airport.mastercard.com',lk:'www.tw.jcb',jp:'www.tw.jcb',amex:'www.americanexpress.com',dp:'en.dragonpass.com.cn'}[id]);
  }
}
const find=(airport='',program='',terminal='',query='',day='2026-12-20')=>
  findRooms(guide,{airport,program,terminal,query},day);
assert.equal(find().length,guide.rooms.length);
assert.equal(find('TPE').length,5);
assert.equal(find('TPE','amex','T2').length,2);
assert.equal(find('TPE','pp','T2').length,3);
assert.equal(find('','', '', 'ＴＰＥ 龍騰').length,5);
assert.equal(find('HND','jp','T3','sky')[0].room.name,'SKY LOUNGE');
assert.equal(find('HND','pp','T3','sky')[0].room.name,'SKY LOUNGE SOUTH');
assert.equal(find('HND','pp','T3','tiat')[0].room.methods.pp.window,'01:00–05:00');
assert.equal(find('SIN','lk','T2').length,0);
assert.equal(find('SIN','lk','T1','','2026-12-31').length,1);
assert.equal(find('SIN','lk','','','2027-01-01').length,0);
assert.ok(find('SIN','pp','T1','','2027-01-01').length);
assert.equal(find('NRT','jp','','','2027-04-01').length,0);
assert.ok(find('NRT','jp','','','2027-03-31').length);
assert.equal(find('','','','JCB','2027-04-01').length,0);
assert.equal(find('ZZZ').length,0);
assert.equal(find('','','','<img src=x>').length,0);
console.log('Lounge guide checks passed.',guide.rooms.length,'rooms,',Object.keys(guide.airports).length,'airports.');

assert.equal(find('TSA','mc').length,1);
assert.equal(find('TPE','mc').length,5);
assert.equal(find('TPE','lk').length,0);
assert.equal(find('TPE','','','LoungeKey').length,5);
assert.equal(find('TPE','','','Visa').length,0);
assert.equal(find('TPE','','','JCB').length,0);
assert.equal(find('FUK','jp','國際線')[0].room.name,'LOUNGE TIME INTERNATIONAL');
assert.equal(find('FUK','pp','國際線')[0].room.name,'Lounge Fukuoka');
assert.equal(find('KIX','jp','T1').length,1);
assert.equal(find('HNL','jp').length,1);
assert.equal(find('HNL','','','日本').length,0);
assert.equal(find('','jp').length,48);
assert.equal(find('','lk').length,18);
assert.equal(find('','','','LoungeKey','2027-01-01').length,find('','mc').length);
assert.equal(find('ICN','mc','T1').length,4);
assert.equal(find('ICN','mc','T2').length,3);
assert.equal(find('HKG','mc','','60')[0].room.methods.mc.window,'08:00–翌日 01:00');

// Region menus must be complete and must not offer duplicate or empty airports.
const airports=Object.keys(guide.airports);
assert.deepEqual(Object.values(guide.regions).flat().join(','),airports.join(','));
for(const code of airports){
  assert.match(code,/^[A-Z]{3}$/);
  assert.ok(find(code).length,code);
}
assert.equal(find('KHH','pp').length,0);
assert.equal(find('KHH','dp')[0].room.name.includes('南苑'),true);
assert.match(find('KHH','dp')[0].room.hours,/20:30/);
assert.equal(find('','','','高雄 龍騰')[0].room.code,'KHH');
assert.equal(find('GMP','dp')[0].room.methods.dp.window,'06:30–19:30');
assert.match(find('GMP','pp')[0].room.methods.pp.rule,/5 小時/);
assert.equal(find('ICN','pp','T2').length,3);
assert.equal(find('DAD','dp','T2').length,1);
assert.equal(find('DAD','pp','T1').length,1);
assert.equal(find('SYD','dp','T1')[0].room.name.includes('抵達'),true);
assert.equal(find('SYD','mc','T1')[0].room.name.includes('出境'),true);
assert.equal(find('AMS','pp','出發大廳 2').length,1);
assert.match(find('LAX','pp')[0].room.warning,/35/);
assert.equal(find('SEA','amex').length,1);
assert.equal(find('LGA','amex','B 航廈').length,1);
assert.equal(find('','','','ＣＤＧ 龍騰')[0].room.code,'CDG');
assert.equal(find('','','','Dubai PP').length,2);
for(const code of airports){
  assert.equal(find('','','',code.toLowerCase()).length,find(code).length,code);
}
assert.equal(find('SGN','','國際航廈').length,find('SGN').length);
assert.equal(find('LAX','','B 航廈').length,find('LAX').length);
assert.equal(find('GUM','mc')[0].room.hours,'23:00–翌日 17:00');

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
assert.equal(find('CNX','pp','國內線').length,1);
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
assert.equal(find('','','','JCB極緻卡','2027-04-01').length,0);
