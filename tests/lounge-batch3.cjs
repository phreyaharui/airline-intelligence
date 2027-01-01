'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
const counts={TP:[111,77],WY:[7,5],KU:[4,1],RJ:[8,5],UL:[5,4]};
for(const [id,[n,a]] of Object.entries(counts)){const rows=g.records[id].stations;assert.equal(rows.length,n,id);assert.equal(new Set(rows.map(r=>r.code)).size,a,id)}
const tp=g.records.TP.stations;
assert.equal(tp.filter(r=>r.code==='CPH').length,0);assert.ok(g.advisories.TP.CPH);
assert.equal(tp.filter(r=>r.code==='LHR').length,5);assert.equal(tp.filter(r=>r.code==='VIE').length,2);
assert.equal(tp.filter(r=>r.code==='FCO').length,3);assert.equal(tp.filter(r=>r.code==='GRU').length,2);
assert.equal(tp.filter(r=>r.code==='BRU').length,2);
assert.equal(tp.filter(r=>r.code==='MPM').length,1);
for(const code of ['WY','RJ','UL'])assert.ok(g.records[code].stations.some(r=>r.code==='DXB'&&r.name==='Ahlan Business Class Lounge'&&!r.name.includes('First')));
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});try{
for(const width of [320,390,1366]){
 const p=await b.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort()});
 async function go(id,airport){await p.goto(base+'?topic=lounge&airline='+id+'&airport='+airport);await p.locator('#chooseStation').waitFor({state:'visible'});return p.locator('#airportContent');}
 async function expand(c){for(const s of await c.locator('.roomAccess summary').all())await s.click();}
 let c=await go('TP','ORD');assert.match(await c.innerText(),/LOT Business Lounge.*T5.*08:00–24:00/s);assert.match(await p.locator('[data-lounge-view=airports]').innerText(),/77 座/);await expand(c);assert.match(await c.innerText(),/Miles&Go Gold／Navigator.*同行1位/s);
 await p.selectOption('#chooseStation','VIE');await expand(c);assert.equal(await c.locator('.roomCard').count(),2);assert.match(await c.innerText(),/Austrian Business Class Lounge.*合格葡航商務艙.*不列此資格.*Austrian Senator Lounge.*不列單憑商務艙資格.*同行1位/s);
 await p.selectOption('#chooseStation','CPH');assert.equal(await c.locator('.roomCard').count(),0);assert.match(await c.innerText(),/Aviator 暫時停用/);
 await p.selectOption('#chooseStation','BRU');assert.equal(await c.locator('.roomCard').count(),2);assert.match(await c.innerText(),/Pop-up Loft.*Sunrise Lounge/s);
 await p.selectOption('#chooseStation','MPM');assert.match(await c.innerText(),/FNB Lounge 整修期替代保留區/);
 await p.selectOption('#chooseStation','GRU');assert.equal(await c.locator('.roomCard').count(),2);
 c=await go('WY','DXB');await expand(c);assert.match(await c.innerText(),/Ahlan Business Class Lounge.*24小時/s);assert.equal(await c.locator('.roomCard').count(),1);
 c=await go('KU','KWI');await expand(c);assert.match(await c.innerText(),/Platinum 不限艙等/);
 c=await go('RJ','AMM');await expand(c);assert.match(await c.innerText(),/1,500 哩/);assert.match(await c.innerText(),/起飛前 ?3 ?小時/);
 c=await go('UL','CMB');assert.match(await c.innerText(),/短程會員入場例外/);await expand(c);assert.match(await c.innerText(),/MLE、GAN、TRV、TRZ、MAA、IXM、BLR、COK、CJB、HYD/);
 assert.deepEqual(errors,[]);assert.ok(await p.locator('#detail').evaluate(x=>x.scrollWidth<=x.clientWidth+1));await p.close();console.log('PASS third batch airport and rights',width);
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
