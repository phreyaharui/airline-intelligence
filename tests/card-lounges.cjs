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
assert.equal(find('TPE').length,4);
assert.equal(find('TPE','amex','T2').length,1);
assert.equal(find('TPE','pp','T2').length,2);
assert.equal(find('','', '', 'ＴＰＥ 龍騰').length,4);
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
assert.equal(find('TPE','mc').length,4);
assert.equal(find('TPE','lk').length,0);
assert.equal(find('TPE','','','LoungeKey').length,4);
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
