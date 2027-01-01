'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
const ux=g.records.UX.stations;
assert.match(g.advisories.JX.KHH.text,/JX360 08:58.*JX361 16:02.*JX362 17:42.*JX363 21:57/);
assert.ok(g.airports.AEP);
assert.equal(ux.length,56);assert.equal(new Set(ux.map(r=>r.code)).size,50);
for(const code of ['FRA','BRU','GVA','LIM','CCS','HAV','ORY']){assert.equal(ux.filter(r=>r.code===code).length,0);assert.ok(g.advisories.UX[code]);}
assert.equal(ux.filter(r=>r.code==='PMI').length,2);assert.ok(!ux.some(r=>r.name.includes('Formentor')));
assert.equal(ux.filter(r=>r.code==='MAD').length,3);
for(const [code,n] of Object.entries({AR:2,KC:2,ME:2}))assert.equal(g.records[code].stations.length,n);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
for(const width of [320,390,1366]){
const p=await b.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort()});
async function go(id,airport){await p.goto(base+'?topic=lounge&airline='+id+'&airport='+airport);await p.locator('#chooseStation').waitFor({state:'visible'});return p.locator('#airportContent')}
async function expand(c){for(const s of await c.locator('.roomAccess summary').all())await s.click()}
let c=await go('UX','MAD');assert.equal(await c.locator('.roomCard').count(),3);await expand(c);assert.match(await c.innerText(),/國際天合航班或同日轉接國際航班/);assert.match(await c.innerText(),/同班 UX 自營航班旅客/);
await p.selectOption('#chooseStation','PMI');assert.equal(await c.locator('.roomCard').count(),2);await c.locator('.stationNotice summary').click();assert.match(await c.innerText(),/Formentor 整修關閉/);
await p.selectOption('#chooseStation','FRA');assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/非申根 SkyTeam Lounge/);
await p.selectOption('#chooseStation','VVI');await expand(c);assert.match(await c.innerText(),/未滿12歲免費/);
c=await go('AR','AEP');await expand(c);assert.match(await c.innerText(),/大於12歲/);assert.match(await c.innerText(),/限本人/);
c=await go('KC','ALA');assert.match(await c.innerText(),/T2 國際航廈/);
c=await go('ME','FRA');assert.match(await c.innerText(),/非申根區.*07:00–20:00/);
assert.deepEqual(errors,[]);assert.ok(await p.locator('#detail').evaluate(x=>x.scrollWidth<=x.clientWidth+1));await p.close();console.log('PASS batch 5 lounge details',width);
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
