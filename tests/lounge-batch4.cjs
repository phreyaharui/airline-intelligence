'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
const rows=g.records.SV.stations;
assert.equal(rows.length,72);assert.equal(new Set(rows.map(r=>r.code)).size,61);
for(const [code,n] of [['JED',2],['JFK',2],['MUC',1],['RUH',3],['NBO',3],['MAA',0],['MLE',0],['ADD',1]])assert.equal(rows.filter(r=>r.code===code).length,n,code);
assert.ok(g.advisories.SV.MLE&&g.advisories.SV.MAA&&g.advisories.SV.BLR);
assert.match(rows.find(r=>r.name==='Hafawa Lounge').access,/僅限頭等艙及 VIP/);
assert.match(rows.find(r=>r.name==='Hafawa Lounge').rules[0][1],/商務艙或 Gold／Silver 不單獨保證/);
assert.match(rows.find(r=>r.code==='JFK'&&r.name.startsWith('Air France')).access,/SV022/);
assert.match(rows.find(r=>r.code==='JFK'&&r.name.startsWith('Turkish')).access,/SV020/);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
for(const width of [320,390,1366]){
 const p=await b.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort()});
 await p.goto(base+'?topic=lounge&airline=SV&airport=JED');await p.locator('#chooseStation').waitFor({state:'visible'});const c=p.locator('#airportContent');
 async function expand(){for(const s of await c.locator('.roomAccess summary').all())await s.click();}
 assert.equal(await c.locator('.roomCard').count(),2);await expand();assert.match(await c.innerText(),/3／2／1 名家人/);assert.match(await c.innerText(),/300 SAR/);assert.match(await c.innerText(),/145 SAR/);
 await p.selectOption('#chooseStation','JFK');await expand();assert.match(await c.innerText(),/SV022 往利雅德/);assert.match(await c.innerText(),/SV020 往吉達/);
 await p.selectOption('#chooseStation','RUH');await expand();await c.locator('.stationNotice summary').click();assert.equal(await c.locator('.roomCard').count(),3);assert.match(await c.innerText(),/頭等艙及 VIP/);assert.match(await c.innerText(),/ELQ/);
 await p.selectOption('#chooseStation','MUC');assert.match(await c.innerText(),/05:00–21:45/);assert.equal(await c.locator('.roomCard').count(),1);
 await p.selectOption('#chooseStation','MLE');assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/Koveli Lounge/);
 assert.deepEqual(errors,[]);assert.ok(await p.locator('#detail').evaluate(x=>x.scrollWidth<=x.clientWidth+1));await p.close();console.log('PASS fourth batch Saudia airport and rights',width);
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
