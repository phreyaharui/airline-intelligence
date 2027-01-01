'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined});
 try{
  const base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/',root=path.resolve(__dirname,'..');
  for(const [width,height] of [[320,700],[390,844],[1366,850]]){
   const page=await browser.newPage({viewport:{width,height},isMobile:width<660,hasTouch:width<660,locale:'zh-TW',reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',err=>errors.push(err.message));
   if(!process.env.ATLAS_PUBLIC_BASE)await page.route('**/*',route=>{
    const url=new URL(route.request().url()),file=path.join(root,url.pathname.replace(/\/$/,'/index.html'));
    return url.origin+'/'===base&&file.startsWith(root+path.sep)?route.fulfill({path:file}):route.abort();
   });
   await page.goto(base+'?topic=lounge&airline=QR');
   assert.match(await page.locator('[data-lounge-view=airports]').innerText(),/146 座/);
   await page.locator('[data-lounge-view=airports]').click();
   const picker=page.locator('#chooseStation');
   const options=await picker.locator('option').evaluateAll(els=>els.map(e=>e.value));
   assert.ok(options.length>=145);
   for(const code of ['DOH','SIN','LHR','CDG','BKK','BEY','HKG','NRT','JFK','MEL','BNE','KIX','NBO','KTI'])assert.ok(options.includes(code),code);
   assert.equal(await picker.inputValue(),'DOH');
   assert.match(await page.locator('#airportContent').innerText(),/Al Safwa First Lounge[\s\S]*Al Maha Lounge North/);
   const check=async(code,regex)=>{
    await picker.selectOption(code);
    assert.match(await page.locator('#airportContent').innerText(),regex,code);
    assert.ok(await page.locator('#detail').evaluate(el=>el.scrollWidth<=el.clientWidth+1),code+' overflow '+width);
   };
   await check('LHR',/Qatar Airways Premium Lounge[\s\S]*Qatar Airways Frequent Flyer Lounge/);
   await check('BKK',/Qatar Airways Premium Lounge[\s\S]*Miracle First Class Lounge[\s\S]*Miracle Business Class Lounge[\s\S]*Oman Air/);
   await check('NRT',/Japan Airlines First Class Lounge[\s\S]*Japan Airlines Sakura Lounge/);
   await check('JFK',/Soho Lounge[\s\S]*Admirals Club[\s\S]*Greenwich Lounge/);
   await check('KTI',/金邊新機場指定館請洽報到櫃檯/);
   await check('CDG',/出發前向卡達航空確認當班貴賓室/);
   await page.goto(base+'?topic=lounge&airline=QR&airport=ICN');
   assert.equal(await page.locator('#chooseStation').inputValue(),'ICN');
   assert.match(await page.locator('#airportContent').innerText(),/oneworld Lounge/);
   await page.locator('.roomAccess').first().evaluate(el=>el.open=true);
   assert.match(await page.locator('#airportContent').innerText(),/Privilege Club 銀卡以上/);
   assert.deepEqual(errors,[]);
   console.log('PASS QR airport picker, station cases and direct URLs '+width);
   await page.close();
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
