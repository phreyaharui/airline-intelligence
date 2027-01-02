'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
for(const [id,n] of Object.entries({BT:77,G3:4,WB:3,KQ:4,HU:69}))assert.equal(g.records[id].stations.length,n,id);
assert.equal(new Set(g.records.BT.stations.map(r=>r.code)).size,76);
for(const code of ['AMS','LCA','AYT','CFU','DXB','KTT','PLQ','RJK','TMP','TRD','TKU','KAO','BRU','HAJ'])assert.ok(g.advisories.BT[code]&&!g.records.BT.stations.some(r=>r.code===code),code);
assert.equal(g.records.BT.stations.filter(r=>r.code==='ARN').length,2);
assert.equal(g.records.BT.stations.filter(r=>r.code==='MXP').length,1);
assert.equal(g.records.BT.stations.filter(r=>r.code==='CPH').length,1);
assert.equal(g.records.G3.stations.filter(r=>r.code==='GIG'&&r.name.includes('國內')).length,1);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
for(const width of [320,390,1366]){
const p=await b.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort()});
async function go(id,airport){await p.goto(base+'?topic=lounge&airline='+id+'&airport='+airport);await p.locator('#chooseStation').waitFor({state:'visible'});return p.locator('#airportContent')}
async function expand(c){for(const sel of ['.stationNotice:not([open]) summary','.roomAccess:not([open]) summary'])while(await c.locator(sel).count())await c.locator(sel).first().click()}
let c=await go('BT','RIX');await expand(c);assert.match(await c.innerText(),/12歲（含）以下/);assert.match(await c.innerText(),/最多3小時/);
await p.selectOption('#chooseStation','BRU');await expand(c);assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/翻修期間/);
await p.selectOption('#chooseStation','CPH');await expand(c);assert.match(await c.innerText(),/Danske Bank Aviator/);assert.match(await c.innerText(),/Carlsberg Aviator/);
await p.selectOption('#chooseStation','ARN');assert.equal(await c.locator('.roomCard').count(),2);
await p.selectOption('#chooseStation','PMI');await expand(c);assert.match(await c.innerText(),/Formentor/);
c=await go('G3','GIG');await expand(c);assert.match(await c.innerText(),/LoungeKey 不適用/);assert.match(await c.innerText(),/至少6小時/);assert.match(await c.innerText(),/Smiles Magno/);
c=await go('WB','KGL');await expand(c);assert.match(await c.innerText(),/4,000哩/);assert.match(await c.innerText(),/6,000哩/);
c=await go('KQ','NBO');await expand(c);assert.match(await c.innerText(),/最高15%/);assert.match(await c.innerText(),/T1C/);
c=await go('HU','ICN');await expand(c);assert.match(await c.innerText(),/21:30–22:00/);await p.selectOption('#chooseStation','PEN');await expand(c);assert.match(await c.innerText(),/年滿21歲/);
assert.deepEqual(errors,[]);assert.ok(await p.locator('#detail').evaluate(x=>x.scrollWidth<=x.clientWidth+1));await p.close();console.log('PASS batch 9 lounge details',width);
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
