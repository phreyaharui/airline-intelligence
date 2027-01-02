'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
for(const [c,n] of Object.entries({'3U':45,HO:4,KE:25,NX:1,OU:1,RO:3}))assert.equal(g.records[c].stations.length,n,c);
assert.equal(new Set(g.records['3U'].stations.map(r=>r.code)).size,25);
assert.equal(Object.keys(g.advisories['3U']).length,143);
for(const c of Object.keys(g.advisories['3U']))assert.ok(g.airports[c],c);
for(const c of ['WUS','ZAT','YSQ','KBV','LSG','XMN'])assert.ok(g.advisories['3U'][c]);
assert.equal(g.records.KE.stations.filter(r=>r.code==='LAX').length,3);
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
for(const width of [320,390,1366]){
const p=await b.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort()});
async function go(id,airport){await p.goto(base+'?topic=lounge&airline='+id+'&airport='+airport);await p.locator('#chooseStation').waitFor({state:'visible'});return p.locator('#airportContent')}
async function expand(c){for(const sel of ['.stationNotice:not([open]) summary','.roomAccess:not([open]) summary']){while(await c.locator(sel).count())await c.locator(sel).first().click()}}
let c=await go('3U','CTU');assert.equal(await c.locator('.roomCard').count(),2);await expand(c);assert.match(await c.innerText(),/額外帶1名未滿12歲兒童/);assert.match(await c.innerText(),/G101/);
await p.selectOption('#chooseStation','CGQ');assert.equal(await c.locator('.roomCard').count(),2);await expand(c);assert.match(await c.innerText(),/金卡不可用/);
await p.selectOption('#chooseStation','WUS');assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/無商務艙休息室/);
await p.selectOption('#chooseStation','KBV');assert.match(await c.innerText(),/不提供會籍貴賓室/);
await p.selectOption('#chooseStation','XMN');assert.match(await c.innerText(),/2027\/1\/21/);
c=await go('HO','PVG');assert.equal(await c.locator('.roomCard').count(),2);await expand(c);assert.match(await c.innerText(),/86號/);assert.match(await c.innerText(),/14天至未滿2歲/);
c=await go('KE','LAX');assert.equal(await c.locator('.roomCard').count(),3);await expand(c);assert.match(await c.innerText(),/上6樓/);assert.match(await c.innerText(),/上5樓/);
c=await go('RO','OTP');assert.equal(await c.locator('.roomCard').count(),3);await expand(c);assert.match(await c.innerText(),/僅 G50–57 出發/);
assert.deepEqual(errors,[]);assert.ok(await p.locator('#detail').evaluate(x=>x.scrollWidth<=x.clientWidth+1));await p.close();console.log('PASS batch 7 lounge details',width);
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
