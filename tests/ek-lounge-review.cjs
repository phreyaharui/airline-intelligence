'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const l=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
const ek=l.records.EK.stations;
assert.equal(ek.length,71);
assert.equal(new Set(ek.map(r=>r.code)).size,57);
assert.equal(new Set(ek.map(r=>r.code+"|"+r.name)).size,ek.length);
for(const c of ["MNL","KUL","SGN","DPS","HKT","CGK","ATH","BCN","VIE","WAW"])assert(ek.some(r=>r.code===c&&r.kind==="合約"));
assert.equal(ek.filter(r=>r.code==="NCL").length,2);
assert.match(ek.find(r=>r.code==="NCL"&&r.name==="Aspire Lounge").access,/金卡/);
assert.match(l.advisories.EK.WAW.text,/申根/);
assert.equal(ek.filter(r=>r.code==='TPE').length,2);
assert(ek.filter(r=>r.code==='TPE').every(r=>r.kind==='合約'&&r.guest.includes('未公開')&&r.links.some(i=>l.links[i][1].includes('/our-lounges/partners/'))));
assert(ek.find(r=>r.code==='TPE'&&r.name==='China Airlines Lounge').access.includes('Platinum Class'));
assert(ek.find(r=>r.code==='TPE'&&r.name==='Plaza Premium Lounge').access.includes('Business Class'));
assert.equal(ek.filter(r=>r.code==='DXB').length,3);
assert.equal(ek.find(r=>r.code==='FCO').kind,'合約');
assert(l.advisories.EK.FCO.text.includes('暫')||l.advisories.EK.FCO.title.includes('暫'));
for(const c of ['NCL','ARN'])assert(ek.find(r=>r.code===c).guest.includes('18歲'));
if(process.argv.includes('--data-only')){console.log('PASS Emirates contract lounge data');process.exit(0);}
const engines=require('playwright'),engine=process.env.ATLAS_ENGINE||'chromium';
(async()=>{
 const browser=await engines[engine].launch({executablePath:engine==='chromium'?(process.env.CHROMIUM_PATH||undefined):undefined});
 try{
  for(const width of [320,390,1366]){
   const p=await browser.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{const u=new URL(r.request().url()),file=path.join(root,u.pathname.replace(/\/$/,'/index.html'));return u.origin+'/'===base&&file.startsWith(root+path.sep)?r.fulfill({path:file}):r.abort();});
   await p.goto(base+'?topic=lounge');await p.selectOption('#airportFilter','TPE');
   const row=p.locator('.airportRow[data-code=EK]');await row.waitFor({state:'visible'});assert.match(await row.innerText(),/China Airlines Lounge/);assert.match(await row.innerText(),/Plaza Premium Lounge/);
   await row.locator('.loungeHeading').click();await p.locator('#chooseStation').waitFor({state:'visible'});
   assert.equal(await p.inputValue('#chooseStation'),'TPE');assert.equal(await p.locator('#airportContent .roomCard').count(),2);
   for(const box of await p.locator('#airportContent .roomAccess summary').all())await box.click();
   const text=await p.locator('#airportContent').innerText();assert.match(text,/05:30–23:30/);assert.match(text,/05:30–00:00/);assert.match(text,/Platinum Class/);assert.match(text,/Business Class/);assert.match(text,/金卡適用館別未公開/);
   await p.selectOption('#chooseStation','FCO');assert.match(await p.locator('#airportContent').innerText(),/自營館暫時關閉/);assert.match(await p.locator('#airportContent').innerText(),/Plaza Premium Lounge/);
   await p.selectOption('#chooseStation','DXB');assert.equal(await p.locator('#airportContent .roomCard').count(),3);assert.match(await p.locator('#airportContent').innerText(),/Emirates Lounge（C9）/);
   await p.locator('[data-lounge-view=benefits]').click();await p.locator('#lounge-benefits .policyToggle').first().click();
   assert.match(await p.locator('#lounge-benefits').innerText(),/外站指定合約館/);
   await p.click('#close');
   await p.goto(base+'?topic=lounge&airline=EK&airport=NRT');await p.locator('#chooseStation').waitFor({state:'visible'});assert.equal(await p.inputValue('#chooseStation'),'NRT');assert.match(await p.locator('#airportContent').innerText(),/18:00–22:00/);
   assert.equal(await p.locator('#panel2').evaluate(el=>el.scrollWidth<=el.clientWidth+2),true);assert.deepEqual(errors,[]);
   await p.close();console.log('PASS Emirates public filter, Taiwan contract lounges, location and rights',width);
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
