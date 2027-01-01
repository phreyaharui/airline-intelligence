'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
assert.equal(g.records.HX.stations.length,31);assert.equal(new Set(g.records.HX.stations.map(r=>r.code)).size,29);
assert.equal(g.records.FZ.stations.length,2);assert.equal(Object.keys(g.advisories.FZ).length,132);
for(const c of ['MLE','KOJ','HAN','VTE']){assert.ok(g.advisories.HX[c]);assert.ok(!g.records.HX.stations.some(r=>r.code===c))}
for(const [c,v] of Object.entries(g.advisories.FZ)){assert.ok(g.airports[c],c);assert.ok(!g.records.FZ.stations.some(r=>r.code===c));}
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
for(const width of [320,390,1366]){
const p=await b.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort()});
async function go(id,airport){await p.goto(base+'?topic=lounge&airline='+id+'&airport='+airport);await p.locator('#chooseStation').waitFor({state:'visible'});return p.locator('#airportContent')}
async function expand(c){for(const s of await c.locator('.roomAccess summary').all())await s.click()}
let c=await go('HX','HKG');assert.equal(await c.locator('.roomCard').count(),2);await expand(c);assert.match(await c.innerText(),/白金＋2名/);assert.match(await c.innerText(),/02:30–06:30/);
await p.selectOption('#chooseStation','TPE');assert.equal(await c.locator('.roomCard').count(),2);assert.match(await c.innerText(),/The Terroir/);assert.match(await c.innerText(),/T2 4樓 A1區/);
await p.selectOption('#chooseStation','MLE');assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/國際 T1/);
c=await go('FZ','DXB');assert.equal(await c.locator('.roomCard').count(),2);await expand(c);assert.match(await c.innerText(),/2名未滿17歲兒童/);assert.match(await c.innerText(),/競價升等不含免費貴賓室/);
await p.selectOption('#chooseStation','ALY');assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/不直接套用至 HBE/);
await p.selectOption('#chooseStation','ULH');assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/並非貴賓室/);
await p.selectOption('#chooseStation','JIB');assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/有合作館/);
await p.selectOption('#chooseStation','ASM');assert.match(await c.innerText(),/不提供此項合作館服務/);
assert.deepEqual(errors,[]);assert.ok(await p.locator('#detail').evaluate(x=>x.scrollWidth<=x.clientWidth+1));await p.close();console.log('PASS batch 6 lounge details',width);
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
