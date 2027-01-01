'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
assert.equal(g.records.GF.stations.length,30);assert.equal(new Set(g.records.GF.stations.map(r=>r.code)).size,29);assert.equal(g.records.GF.stations.filter(r=>r.code==='DOH').length,2);
assert.ok(!g.records.GF.stations.some(r=>['MAA','MNL','HYD','COK','CDG','LYP','MUX','PEW','KRT'].includes(r.code)));
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
for(const width of [320,390,1366]){const p=await b.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort()});
await p.goto(base+'?topic=lounge&airline=GF&airport=SIN');await p.locator('#chooseStation').waitFor({state:'visible'});
assert.match(await p.locator('[data-lounge-view=airports]').innerText(),/29 座/);assert.match(await p.locator('#airportContent').innerText(),/SATS Premier Lounge.*T3.*24 小時/s);
await p.locator('.roomAccess summary').click();assert.match(await p.locator('#airportContent').innerText(),/銀卡.*本人.*金卡.*1 位.*黑卡.*2 位/s);
await p.selectOption('#chooseStation','DOH');assert.equal(await p.locator('#airportContent .roomCard').count(),2);assert.match(await p.locator('#airportContent').innerText(),/Oryx Lounge South.*Oryx Lounge North/s);
await p.selectOption('#chooseStation','HYD');assert.equal(await p.locator('#airportContent .roomCard').count(),0);assert.match(await p.locator('#airportContent').innerText(),/合作館名稱與機場現行名錄不同/);
await p.selectOption('#chooseStation','BAH');assert.match(await p.locator('#airportContent').innerText(),/Falcon Gold 自營館整修.*Pearl Lounge/s);assert.deepEqual(errors,[]);assert.ok(await p.locator('#detail').evaluate(x=>x.scrollWidth<=x.clientWidth+1));await p.close();console.log('PASS Gulf Air direct airport navigation and rights',width)}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
