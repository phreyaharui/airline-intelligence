'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try {
  const base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/',root=path.resolve(__dirname,'..');
  for(const [width,height] of [[320,700],[390,844],[1366,850]]){
   const page=await browser.newPage({viewport:{width,height},isMobile:width<660,hasTouch:width<660,locale:'zh-TW',reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',err=>errors.push(err.message));
   if(!process.env.ATLAS_PUBLIC_BASE)await page.route('**/*',route=>{
    const url=new URL(route.request().url()),file=path.join(root,url.pathname.replace(/\/$/,'/index.html'));
    return url.origin+'/'===base&&file.startsWith(root+path.sep)?route.fulfill({path:file}):route.abort();
   });
   await page.goto(base);
   await page.fill('#search','PPS Club');
   assert.ok(await page.evaluate(()=>upgradeTerms(profileById.get('SQ').program.upgrades).join(' ').includes('Solitaire PPS Club')));
   await page.locator('.entry[data-code=SQ]').first().click();
   const pps=page.locator('.ppsSection');
   assert.equal(await pps.count(),1);
   assert.equal(await page.locator('.tierSet[data-card-brand=SQ] .tier').count(),3);
   assert.deepEqual(await pps.locator('.tierName').allTextContents(),['PPS Club','Solitaire PPS Club']);
   assert.deepEqual(await pps.locator('.tierAlliance').allTextContents(),['星空聯盟金卡','星空聯盟金卡']);
   assert.match(await pps.innerText(),/25,000[\s\S]*50,000[\s\S]*Reserve Value[\s\S]*2,500[\s\S]*2027 PPS Rewards/);
   assert.match(await page.locator('#panel0').innerText(),/40,000／75,000／100,000/);
   assert.doesNotMatch(await page.locator('#upgradeLine').innerText(),/Solitaire/);
   assert.ok(await pps.evaluate(el=>el.scrollWidth<=el.clientWidth+1),'PPS section overflows '+width);
   assert.ok(await page.locator('#detail').evaluate(el=>el.scrollWidth<=el.clientWidth+1),'modal overflows '+width);
   for(const el of await pps.locator('.tierName').all())assert.ok(await el.evaluate(e=>e.scrollWidth<=e.clientWidth+1),'card text overflow '+width);
   await page.locator('.tierSet[data-card-brand=SQ] [data-grade="2"]').click();
   assert.equal(await page.locator('.tierSet[data-card-brand=SQ] [data-grade="2"]').getAttribute('aria-pressed'),'true');
   assert.equal(await pps.locator('[aria-current=true]').count(),0);
   assert.deepEqual(errors,[]);
   if(process.env.ATLAS_SCREENSHOTS){await pps.locator('.ppsTierSet').evaluate(e=>e.scrollIntoView({block:'center'}));await page.screenshot({path:path.join(process.env.ATLAS_SCREENSHOTS,'pps-'+width+'.png')});}
   console.log('PASS PPS modal at '+width);
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
