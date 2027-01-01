'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
assert.equal(g.records.FI.stations.length,16);assert.equal(new Set(g.records.FI.stations.map(r=>r.code)).size,13);assert.ok(!g.records.FI.stations.some(r=>r.code==='CDG'));assert.equal(g.records.FI.stations.filter(r=>r.code==='ARN').length,2);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
for(const width of [320,390,1366]){const p=await b.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort()});
await p.goto(base+'?topic=lounge&airline=FI&airport=JFK');await p.locator('#chooseStation').waitFor({state:'visible'});assert.match(await p.locator('#airportContent').innerText(),/Horizons Lounge.*T6.*10:00–02:00/s);assert.match(await p.locator('[data-lounge-view=airports]').innerText(),/13 座/);
await p.locator('.roomAccess summary').click();
assert.match(await p.locator('#airportContent').innerText(),/2025\/4\/1 後購買一般 Saga Premium 只含 KEF/);
await p.selectOption('#chooseStation','FRA');assert.match(await p.locator('#airportContent').innerText(),/Air France KLM Lounge.*T3.*05:00–21:30/s);
await p.selectOption('#chooseStation','CPH');assert.equal(await p.locator('#airportContent .roomCard').count(),1);assert.match(await p.locator('#airportContent').innerText(),/Aviator Lounge 暫停營業公告/);
await p.selectOption('#chooseStation','ARN');assert.match(await p.locator('#airportContent').innerText(),/SAS Lounge.*Pearl Lounge.*06:30–20:00/s);await p.locator('.roomAccess summary').nth(1).click();assert.match(await p.locator('#airportContent').innerText(),/Saga Silver 可使用/);
await p.selectOption('#chooseStation','CDG');assert.equal(await p.locator('#airportContent .roomCard').count(),0);assert.match(await p.locator('#airportContent').innerText(),/目前無航空公司指定貴賓室/);assert.deepEqual(errors,[]);await p.close();console.log('PASS Icelandair airport assignment and fare exceptions',width)}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
