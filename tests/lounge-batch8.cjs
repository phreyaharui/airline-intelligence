'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
for(const [id,n] of Object.entries({SC:10,MF:13,MU:38,KE:26}))assert.equal(g.records[id].stations.length,n,id);
assert.equal(new Set(g.records.MU.stations.map(r=>r.code)).size,20);
assert.equal(g.records.KE.stations.filter(r=>r.code==='ICN').length,8);
assert.equal(g.records.MU.stations.filter(r=>r.code==='TPE').length,2);
for(const code of ['NRT','ICN','JFK'])assert.ok(g.advisories.MU[code]&&!g.records.MU.stations.some(r=>r.code===code));
for(const code of ['XMN','KHN','SJW','CSX'])assert.ok(g.advisories.MF[code]);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
for(const width of [320,390,1366]){
const p=await b.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort()});
async function go(id,airport){await p.goto(base+'?topic=lounge&airline='+id+'&airport='+airport);await p.locator('#chooseStation').waitFor({state:'visible'});return p.locator('#airportContent')}
async function expand(c){for(const sel of ['.stationNotice:not([open]) summary','.roomAccess:not([open]) summary'])while(await c.locator(sel).count())await c.locator(sel).first().click()}
let c=await go('SC','TNA');await expand(c);assert.match(await c.innerText(),/嬰兒不限制數量/);assert.match(await c.innerText(),/登機口升艙券不含/);
await p.selectOption('#chooseStation','KHN');await expand(c);assert.match(await c.innerText(),/251–254/);assert.match(await c.innerText(),/同行者須同班/);
await p.selectOption('#chooseStation','PVG');assert.equal(await c.locator('.roomCard').count(),2);assert.match(await c.innerText(),/S2衛星廳4樓/);
c=await go('MF','SHA');await expand(c);assert.match(await c.innerText(),/石家莊、南昌/);assert.match(await c.innerText(),/白鷺黑鑽卡/);
await p.selectOption('#chooseStation','LAX');await expand(c);assert.match(await c.innerText(),/未滿21歲/);
c=await go('MU','XIY');assert.equal(await c.locator('.roomCard').count(),3);await expand(c);assert.match(await c.innerText(),/V20/);assert.match(await c.innerText(),/149號/);assert.match(await c.innerText(),/V35/);
await p.selectOption('#chooseStation','TPE');assert.equal(await c.locator('.roomCard').count(),2);await expand(c);assert.match(await c.innerText(),/D4登機門/);assert.match(await c.innerText(),/不是兩館任選/);
await p.selectOption('#chooseStation','ICN');assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/4011/);
c=await go('KE','ICN');assert.equal(await c.locator('.roomCard').count(),8);await expand(c);assert.match(await c.innerText(),/年滿2歲須比照成人/);assert.match(await c.innerText(),/最多預約4張/);assert.match(await c.innerText(),/G249/);
for(const id of ['EY','SV']){c=await go(id,'ICN');await expand(c);assert.match(await c.innerText(),/不同；使用時段及資格依本航司/)}
assert.deepEqual(errors,[]);assert.ok(await p.locator('#detail').evaluate(x=>x.scrollWidth<=x.clientWidth+1));await p.close();console.log('PASS batch 8 lounge details',width);
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
