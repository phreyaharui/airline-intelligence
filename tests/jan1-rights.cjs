'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
const base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/',root=path.resolve(__dirname,'..');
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
   await p.clock.setFixedTime(new Date('2026-12-31T15:59:59Z'));
   await p.goto(base+'?topic=lounge&view=cards&airport=KHH&program=jcbuf');
   const panel=p.locator('#cardPanel');
   await panel.locator('#program').waitFor({state:'visible'});
   assert.equal(await panel.locator('#program').inputValue(),'jcbuf');
   assert.equal(await panel.locator('article').count(),0);
   assert.match(await panel.locator('#guide').innerText(),/2027.01.01.*起適用/);
   await p.clock.setFixedTime(new Date('2026-12-31T16:00:00Z'));await p.reload();
   const room=panel.locator('article');
   assert.equal(await room.count(),1);assert.match(await room.innerText(),/南苑貴賓室.*JCB U.First/s);
   await room.locator('summary').click();
   assert.match(await room.innerText(),/4 次免費.*300 次.*NT\$900/s);
   assert.equal(await room.locator('a[href*="viproom/location.aspx"]').count(),1);
   assert.ok(await panel.locator('#guide a[href*="viproom/location.aspx"]').count());
   await panel.locator('#airport').selectOption('TPE');
   assert.equal(await room.count(),5);
   await panel.locator('#airport').selectOption('CTS');assert.equal(await room.count(),0);
   await p.goto(base+'cards/?airport=NRT&program=jcbuf');
   assert.equal(await p.locator('#program').inputValue(),'jcbuf');
   assert.equal(await p.locator('#list article').count(),5);
   assert.equal(await p.locator('#list article').filter({hasText:'Aspire Lounge'}).count(),1);
   await p.clock.setFixedTime(new Date('2028-01-01T00:00:00Z'));await p.reload();
   assert.equal(await p.locator('#list article').count(),0);
   assert.deepEqual(errors,[]);
   await p.close();console.log('PASS Jan 1 JCB distinct plan, boundary, venue filters and standalone',width);
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
