'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const base=path.resolve(__dirname,'..');
const c=vm.createContext({});
for(const f of ['airlines.js','catalog.js','lounges.js'])vm.runInContext(fs.readFileSync(path.join(base,f),'utf8'),c);
const roster=vm.runInContext('directoryBrands.map(a=>a.id)',c);
const data=vm.runInContext('loungeGuide',c);
const queue=require('./lounge-coverage-20270101.json');
assert.equal(queue.total,137,'baseline scope');
assert.equal(queue.airlines.length,queue.total);
assert.equal(new Set(queue.airlines.map(a=>a.code)).size,queue.total);
assert.ok(queue.airlines.every(a=>roster.includes(a.code)),'every current-round brand appears in catalog');
for(const a of queue.airlines){
 assert.ok(['pending','partial','confirmed','no-published-benefit'].includes(a.status),a.code);
 if(a.status!=='pending'){
  assert.match(a.checked,/^\d{4}-\d{2}-\d{2}$/);
  assert.ok(a.sources.length&&a.sources.every(s=>s.startsWith('https://'))&&a.note,a.code+' missing evidence or scope');
 }
 assert.ok(Number.isInteger(a.roomRecords)&&Number.isInteger(a.airportCount)&&a.roomRecords>=a.airportCount,a.code);
}
for(const id of ['EY','EK','QR','GF','FI','TP','WY','KU','RJ','UL','SV','UX','AR','KC','ME','HX','FZ','3U','HO','NX','OU','RO','KE','SC','MF','MU','BT','G3','WB','KQ','HU','A3','EI','AD','MS','ET','LO','AY','NH','VY','B6','BX','D7','TR','UO','WN']){
 const a=queue.airlines.find(a=>a.code===id),rows=data.records[id].stations;
 assert.equal(rows.length,a.roomRecords,id);
 assert.equal(new Set(rows.map(r=>r.code)).size,a.airportCount,id);
}
console.log('PASS comprehensive lounge review coverage',queue.airlines.reduce((m,a)=>(m[a.status]=(m[a.status]||0)+1,m),{}));
