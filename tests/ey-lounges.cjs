'use strict';
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),vm=require('node:vm');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
const g=vm.runInNewContext(fs.readFileSync(path.join(root,'lounges.js'),'utf8')+';loungeGuide');
const records=g.records.EY.stations;
assert.equal(records.length,119);
assert.equal(new Set(records.map(x=>x.code)).size,97);
assert.equal(new Set(records.map(x=>[x.code,x.name,x.area].join('|'))).size,records.length);
assert.equal(records.filter(r=>r.code==='BKK').length,12);
assert.ok(records.every(r=>r.area&&r.access&&r.guest&&g.airports[r.code]&&r.links.includes(223)));
assert.ok(!records.some(r=>['CCJ','JAI','KBL','JTR'].includes(r.code)));
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  for(const width of [320,390,1366]){
   const p=await browser.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'}),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{
    const u=new URL(r.request().url()),f=path.join(root,u.pathname.replace(/\/$/,'/index.html'));
    return u.origin+'/'===base&&f.startsWith(root+path.sep)?r.fulfill({path:f}):r.abort();
   });
   await p.goto(base+'?topic=lounge&airline=EY&airport=TPE');
   await p.locator('#chooseStation').waitFor({state:'visible'});
   assert.equal(await p.inputValue('#chooseStation'),'TPE');
   const airport=p.locator('#airportContent');
   assert.match(await airport.innerText(),/Plaza Premium Lounge/);
   await airport.locator('.roomAccess summary').click();
   assert.match(await airport.innerText(),/Comfort／Deluxe.*Emerald.*Platinum.*Gold/s);
   await airport.locator('.roomDetails summary').click();
   assert.match(await airport.innerText(),/05:00–23:00/);
   assert.ok(await airport.locator('a[href*="/plan/fly-with-etihad/lounges"]').count());
   await p.selectOption('#chooseStation','BKK');
   assert.equal(await airport.locator('.roomCard').count(),12);
   await airport.locator('.roomAccess summary').first().click();
   assert.match(await airport.innerText(),/EY401、EY405、EY407/);
   await airport.locator('.roomAccess summary').nth(1).click();assert.match(await airport.innerText(),/EY403/);
   await p.selectOption('#chooseStation','MNL');
   await airport.locator('.roomAccess summary').click();
   assert.match(await airport.innerText(),/3,000 獎勵哩/);
   await p.selectOption('#chooseStation','CCJ');
   assert.match(await airport.innerText(),/Bird Lounge 暫停營業/);
   assert.equal(await airport.locator('.roomCard').count(),0);
   await p.goto(base+'?topic=lounge&airline=EY&airport=PKX');await p.locator('#chooseStation').waitFor({state:'visible'});
   assert.match(await airport.innerText(),/BCS International Premier Lounge/);
   assert.ok(await p.locator('#chooseStation option[value="KTI"]').count());
   assert.ok(await p.locator('#chooseStation option[value="ISB"]').count());
   assert.deepEqual(errors,[]);
   await p.close();console.log('PASS EY direct filters, terminal details, flight-specific access, no-lounge advisory',width);
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
