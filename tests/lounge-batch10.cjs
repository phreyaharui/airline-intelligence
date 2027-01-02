'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
for(const [id,n] of Object.entries({A3:27,EI:38,AD:1,BT:78,MS:9,ET:8,LO:7}))assert.equal(g.records[id].stations.length,n,id);
assert.equal(new Set(g.records.EI.stations.map(r=>r.code)).size,36);
assert.equal(g.records.EI.stations.filter(r=>r.code==='DUB').length,3);
assert.equal(g.records.EI.stations.filter(r=>r.code==='IND').length,0);
assert.match(g.advisories.EI.IND.text,/餐廳/);
assert.equal(g.records.A3.stations.filter(r=>r.code==='CPH').length,1);
assert.equal(g.records.A3.stations.filter(r=>r.code==='BRU').length,0);
assert.match(g.advisories.A3.BRU.text,/翻修/);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
for(const width of [320,390,1366]){
const p=await b.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort()});
async function go(id,airport){await p.goto(base+'?topic=lounge&airline='+id+'&airport='+airport);await p.locator('#chooseStation').waitFor({state:'visible'});return p.locator('#airportContent')}
async function expand(c){for(const sel of ['.stationNotice:not([open]) summary','.roomAccess:not([open]) summary'])while(await c.locator(sel).count())await c.locator(sel).first().click()}
let c=await go('A3','ATH');await expand(c);assert.match(await c.innerText(),/同訂位最多8位/);assert.match(await c.innerText(),/共9人/);assert.match(await c.innerText(),/Goldair/);await p.selectOption('#chooseStation','CDG');await expand(c);assert.match(await c.innerText(),/Extime/);
c=await go('EI','DUB');await expand(c);assert.equal(await c.locator('.roomCard').count(),3);assert.match(await c.innerText(),/EI109/);assert.match(await c.innerText(),/Revival/);await p.selectOption('#chooseStation','PIT');await expand(c);assert.match(await c.innerText(),/04:30–20:15/);assert.match(await c.innerText(),/銀卡不適用/);await p.selectOption('#chooseStation','IND');await expand(c);assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/餐飲合作/);
c=await go('EI','JFK');await expand(c);assert.match(await c.innerText(),/Gate602/);assert.match(await c.innerText(),/美國未滿21歲/);
c=await go('AD','VCP');await expand(c);assert.match(await c.innerText(),/Diamante Unique/);assert.match(await c.innerText(),/2026\/4\/1/);
c=await go('BT','BGO');await expand(c);assert.match(await c.innerText(),/05:00–19:00/);
c=await go('MS','DUB');await expand(c);assert.match(await c.innerText(),/Martello/);
c=await go('ET','ADD');await expand(c);assert.match(await c.innerText(),/同日同航廈/);assert.match(await c.innerText(),/續程經濟艙/);
c=await go('LO','FCO');await expand(c);assert.match(await c.innerText(),/Prima Vista Domus/);
assert.deepEqual(errors,[]);assert.ok(await p.locator('#detail').evaluate(x=>x.scrollWidth<=x.clientWidth+1));await p.close();console.log('PASS batch 10 lounge details',width);
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
