'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
for(const [id,n] of Object.entries({AY:89,NH:82,VY:1,B6:2,BX:1,D7:3,TR:1,UO:0,WN:0}))assert.equal(g.records[id].stations.length,n,id);
assert.equal(new Set(g.records.AY.stations.map(x=>x.code)).size,76);
assert.equal(g.records.AY.stations.filter(x=>x.code==='BRU'||x.code==='MEL').length,0);
assert.match(g.advisories.AY.BRU.text,/領餐券/);
assert.equal(g.records.AY.stations.filter(x=>x.code==='SIN').length,1);
assert.equal(g.records.AY.stations.filter(x=>x.code==='WAW').length,1);
assert.equal(g.records.AY.stations.filter(x=>x.code==='DOH').length,3);
assert.equal(g.records.NH.stations.filter(x=>x.code==='NRT').length,3);
assert.equal(g.records.VY.stations[0].kind,'付費');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
for(const width of [320,390,1366]){
 const p=await b.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort()});
 async function go(id,airport){await p.goto(base+'?topic=lounge&airline='+id+'&airport='+airport);await p.locator('#chooseStation').waitFor({state:'visible'});return p.locator('#airportContent')}
 async function expand(c){for(const sel of ['.stationNotice:not([open]) summary','.roomAccess:not([open]) summary'])while(await c.locator(sel).count())await c.locator(sel).first().click()}
 let c=await go('AY','DOH');await expand(c);assert.equal(await c.locator('.roomCard').count(),3);assert.match(await c.innerText(),/最多1位同行/);assert.match(await c.innerText(),/Al Mourjan/);assert.match(await c.innerText(),/僅本人/);
 await p.selectOption('#chooseStation','JFK');await expand(c);assert.match(await c.innerText(),/最多1位同行（含子女）/);
 await p.selectOption('#chooseStation','DFW');await expand(c);assert.equal(await c.locator('.roomCard').count(),2);assert.match(await c.innerText(),/非僅持商務艙票或 Gold/);
 await p.selectOption('#chooseStation','BRU');await expand(c);assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/領券不代表可進 Diamond Lounge/);
 await p.selectOption('#chooseStation','LAX');await expand(c);assert.match(await c.innerText(),/Tom Bradley 國際航廈/);
 await p.selectOption('#chooseStation','HEL');await expand(c);assert.match(await c.innerText(),/Platinum Corner/);assert.match(await c.innerText(),/非申根 Platinum Wing 不提供付費入場/);
 c=await go('NH','NRT');await expand(c);assert.equal(await c.locator('.roomCard').count(),3);let arrival=c.locator('.roomCard').filter({hasText:'ANA ARRIVAL LOUNGE'});assert.equal(await arrival.count(),1);let x=await arrival.innerText();assert.match(x,/安檢外/);assert.match(x,/1\/4 14:00–17:50/);assert.match(x,/1\/5–2\/3 08:00–17:50/);assert.match(x,/2\/4–14 08:00–18:35/);assert.match(x,/2\/15–3\/27 14:00–18:35/);assert.match(x,/不適用其他星盟航班的抵達旅客/);assert.match(await c.innerText(),/1\/31 13:00–19:10，2\/1起13:00–19:20/);
 c=await go('VY','MAD');await expand(c);assert.equal(await c.locator('.roomCard').count(),1);assert.match(await c.innerText(),/Retiro/);assert.match(await c.innerText(),/Aena目前名錄兩館均開放/);
 c=await go('B6','JFK');await expand(c);assert.match(await c.innerText(),/365日/);assert.match(await c.innerText(),/Main Base、EvenMore Base 全部不適用/);assert.match(await c.innerText(),/未滿18歲須成人陪同/);
 assert.deepEqual(errors,[]);assert.ok(await p.locator('#detail').evaluate(x=>x.scrollWidth<=x.clientWidth+1));await p.close();console.log('PASS batch 11 lounge details',width);
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
