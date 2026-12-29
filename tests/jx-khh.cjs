'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'), base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  for(const width of [320,390,1366]){
   const p=await browser.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW'});const errors=[];p.on('pageerror',e=>errors.push(e.message));
   if(!process.env.ATLAS_PUBLIC_BASE)await p.route('**/*',r=>{
    const u=new URL(r.request().url()),file=path.join(root,u.pathname.replace(/\/$/,'/index.html'));
    return u.origin+'/'===base&&file.startsWith(root+path.sep)?r.fulfill({path:file}):r.abort();
   });
   await p.goto(base+'?topic=lounge&airline=JX&airport=KHH');await p.locator('#chooseStation').waitFor({state:'visible'});
   assert.equal(await p.inputValue('#chooseStation'),'KHH');
   assert.match(await p.locator('#airportContent').innerText(),/2027\/1\/1 高雄開站/);
   await p.locator('#airportContent .roomAccess summary').click();
   const khh=await p.locator('#airportContent').innerText();
   assert.match(khh,/GALACTIC Lounge/);assert.match(khh,/東側/);assert.match(khh,/自費/);assert.match(khh,/EXPLORER.*2027\/1\/1 起/s);assert.match(khh,/1 人及未滿 13 歲孩童/);assert.match(khh,/2 人及未滿 13 歲孩童/);
   assert.doesNotMatch(khh,/外站會員指定館/);
   await p.locator('#airportContent .roomDetails summary').click();
   assert.ok(await p.locator('#airportContent a[href*="17657.pdf"]').count());
   await p.selectOption('#chooseStation','RMQ');await p.locator('#airportContent .roomAccess summary').click();
   const rmq=await p.locator('#airportContent').innerText();assert.match(rmq,/2027 年 1 月 1 日起/);assert.match(rmq,/2026\/12\/31/);assert.match(rmq,/餐飲抵用券/);
   await p.locator('[data-lounge-view=benefits]').click();
   await p.locator('#lounge-benefits .policyPart.own .policyToggle').click();const b=await p.locator('#lounge-benefits').innerText();assert.match(b,/高雄/);assert.match(b,/台中/);assert.match(b,/2027\/1\/1/);
   assert.deepEqual(errors,[]);await p.close();console.log('PASS JX KHH station, RMQ transition, benefits',width);
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
