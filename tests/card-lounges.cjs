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
assert.equal(find('ICN','mc').length,4);
assert.equal(find('ICN').length,4);
assert.equal(find('HKG','mc','','60')[0].room.methods.mc.window,'08:00–翌日 01:00');
