'use strict';
const assert=require('node:assert/strict');
const path=require('node:path');
const engines=require('playwright');
const engine=process.env.ATLAS_ENGINE||'chromium';
const base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/',root=path.resolve(__dirname,'..');
const storageKey='airline-atlas.memory.v1';
(async()=>{
 const browser=await engines[engine].launch({executablePath:engine==='chromium'?(process.env.CHROMIUM_PATH||undefined):undefined});
 async function pageFor(width,blocked=false){
  const page=await browser.newPage({viewport:{width,height:844},isMobile:width<660,hasTouch:width<660,locale:'zh-TW',reducedMotion:'reduce'});
  if(blocked)await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Blocked','SecurityError')}}));
  if(!process.env.ATLAS_PUBLIC_BASE)await page.route('**/*',r=>{
   const url=new URL(r.request().url()),file=path.join(root,url.pathname.replace(/\/$/,'/index.html'));
   return url.origin+'/'===base&&file.startsWith(root+path.sep)?r.fulfill({path:file}):r.abort();
  });
  return page;
 }
 try{
  for(const width of [320,390,1366]){
   const p=await pageFor(width),errors=[];p.on('pageerror',e=>errors.push(e.message));
   const visible=async s=>assert.ok(await p.locator(s).isVisible(),s);
   await p.goto(base);await visible('#homeQuick');assert.ok(!await p.locator('#homeMemory').isVisible());
   const strip=await p.locator('#homeQuick').boundingBox(),updateTop=await p.locator('#recentUpdate summary').boundingBox(),reverseTop=await p.locator('.homeReverse').boundingBox();
   assert.ok(strip.height<=48&&Math.abs(updateTop.y-reverseTop.y)<=1,'empty quick info must share one compact row');
   assert.ok(updateTop.height>=44&&reverseTop.height>=44,'accessible touch targets');
   assert.ok(!await p.locator('#country').isVisible());await visible('#filterButton');
   assert.equal(await p.locator('#filterCount').isVisible(),false);
   await p.fill('#search','BR');await p.click('#filterButton');await visible('#country');
   await p.selectOption('#country','台灣');await p.click('#filterSheet [data-group=star]');
   assert.match(await p.locator('#showResults').innerText(),/1 筆/);
   await p.click('#showResults');await visible('#active');
   assert.equal(await p.locator('#filterCount').innerText(),'2');
   assert.equal(await p.inputValue('#search'),'BR');assert.equal(await p.inputValue('#country'),'台灣');
   assert.equal(await p.locator('#menu [data-group=star]').getAttribute('aria-pressed'),'true');
   assert.match(await p.locator('#active').innerText(),/星空聯盟.*台灣/);
   await p.click('#filterButton');assert.equal(await p.inputValue('#country'),'台灣');
   assert.equal(await p.locator('#filterSheet [data-group=star]').getAttribute('aria-pressed'),'true');
   await p.click('#resetFilter');assert.equal(await p.inputValue('#search'),'BR');
   await p.click('#dismissFilter');assert.ok(!await p.locator('#active').isVisible());
   assert.ok(!await p.locator('#filterCount').isVisible());
   await p.fill('#search','');await visible('#homeQuick');
   assert.equal(await p.locator('#groups .catalogSwitch').count(),0,'low frequency switches now in filter');
   await p.click('#filterButton');await visible('#filterBrandView');
   await p.click('[data-filter-catalog=past]');assert.equal(await p.locator('[data-filter-catalog=past]').getAttribute('aria-pressed'),'true');
   await p.click('#showResults');assert.match(await p.locator('#active').innerText(),/停航與歷史/);
   assert.equal(await p.locator('#filterCount').innerText(),'1');assert.ok(!await p.locator('#homeQuick').isVisible());
   await p.click('#clearConditions');await visible('#homeQuick');
   await p.click('#filterButton');assert.equal(await p.locator('[data-filter-catalog=live]').getAttribute('aria-pressed'),'true');
   await p.click('#filterRoster');await p.click('#showResults');assert.equal(await p.locator('.glance:visible').count(),0);
   await p.click('#filterButton');await p.click('#filterRoster');await p.click('#showResults');assert.ok(await p.locator('.glance:visible').count()>0);
   if(width===1366){
    const [menu,directory,quick,update,headline]=await Promise.all(['#menu','.directory','#homeQuick','.homeUpdate','.updateHeadline'].map(sel=>p.locator(sel).boundingBox()));
    assert.ok(menu.x+menu.width<directory.x,'desktop menu must remain left of directory');
    assert.ok(Math.abs(menu.y-directory.y)<=3,'desktop sidebar and directory should align');
    assert.ok(quick.x>=directory.x&&quick.x+quick.width<=directory.x+directory.width+1,'quick cards contained in main column');
    assert.ok(update.width>=310&&headline.width>=100&&headline.height<=40,'update must not wrap vertically');
    assert.ok((await p.locator('.family').first().boundingBox()).y<720,'first airline family visible above fold');
   }
   await p.click('#recentUpdate summary');await visible('#recentUpdate ul');
   assert.match(await p.locator('#recentUpdate').innerText(),/非航空資料重新查核/);
   await p.fill('#search','BR');assert.ok(!await p.locator('#homeQuick').isVisible());await p.fill('#search','');await visible('#homeQuick');
   await p.evaluate(()=>{localStorage.setItem('hotel-fav-v3','untouched');localStorage.setItem('hotel-recents-v3','untouched')});
   await p.click('[data-memory-open]');assert.equal(await p.locator('[data-memory-air]').count(),0);
   await p.click('#memoryClose');await p.goto(base+'?topic=membership&airline=AS');await visible('#detail');assert.match(await p.locator('#modalTitle').innerText(),/阿拉斯加/);
   await p.click('[data-favorite=AS]');assert.equal(await p.locator('[data-favorite=AS]').getAttribute('aria-pressed'),'true');
   await p.goto(base+'?topic=membership&airline=HA');assert.match(await p.locator('#modalTitle').innerText(),/夏威夷/);
   await p.click('[data-favorite=HA]');await p.click('#close');
   await p.goto(base);await visible('#homeMemory');assert.equal(await p.locator('[data-memory-quick]').count(),2);
   assert.deepEqual(await p.locator('[data-memory-quick]').evaluateAll(els=>els.map(x=>x.dataset.memoryQuick)),['HA','AS']);
   await p.click('[data-memory-quick=HA]');assert.match(await p.locator('#modalTitle').innerText(),/夏威夷/);await p.click('#close');
   await p.click('[data-memory-open]');assert.equal(await p.locator('#memoryContent section').first().locator('[data-memory-air]').count(),2);
   assert.equal(await p.locator('#memoryContent section').last().locator('[data-memory-air]').count(),2);
   await p.locator('#memoryContent section').first().locator('[data-memory-air=HA]').click();assert.match(await p.locator('#modalTitle').innerText(),/夏威夷/);
   await p.click('#close');await p.goto(base+'awards/?airline=BR&view=ticket');await visible('#reverseOpen');
   await p.click('[data-memory-open]');assert.equal(await p.locator('#memoryContent section').first().locator('[data-memory-air]').count(),2);
   await p.click('#memoryClear');assert.equal(await p.locator('#memoryContent section').last().locator('[data-memory-air]').count(),0);
   const stored=await p.evaluate(key=>({data:JSON.parse(localStorage.getItem(key)),hotel:localStorage.getItem('hotel-fav-v3'),recents:localStorage.getItem('hotel-recents-v3')}),storageKey);
   assert.deepEqual(stored,{data:{favorites:['HA','AS'],recent:[]},hotel:'untouched',recents:'untouched'});
   await p.locator('#memoryContent section').first().locator('[data-memory-remove=HA]').click();
   assert.equal(await p.locator('#memoryContent section').first().locator('[data-memory-air]').count(),1);await p.click('#memoryClose');
   await p.goto(base);assert.deepEqual(await p.locator('[data-memory-quick]').evaluateAll(els=>els.map(x=>x.dataset.memoryQuick)),['AS']);
   await p.goto(base+'awards/?airline=BR&view=ticket');
   await p.click('#reverseOpen');await p.selectOption('#reverseOp','CX');
   assert.equal(await p.locator('[data-reverse-plan=CX] a').count(),2);
   assert.equal(await p.locator('#reverseList [data-reverse-plan]:not([data-reverse-plan=CX])').count(),18);
   assert.equal(await p.locator('#reverseList [data-reverse-plan]:not([data-reverse-plan=CX]) a').count(),18);
   await p.reload();assert.equal(await p.inputValue('#reverseOp'),'CX');
   await p.selectOption('#reverseOp','JX');assert.equal(await p.locator('#reverseList [data-reverse-plan]:not([data-reverse-plan=JX]) a').count(),2);
   assert.deepEqual(await p.locator('#reverseList [data-reverse-plan]:not([data-reverse-plan=JX])').evaluateAll(els=>els.map(x=>x.dataset.reversePlan).sort()),['AS','EY']);
   await p.selectOption('#reverseOp','BR');assert.equal(await p.locator('[data-reverse-plan=NH] a').count(),2);
   assert.match(await p.locator('[data-reverse-plan=NH] a').first().getAttribute('href'),/airline=NH.*partner=BR/);
   await p.selectOption('#reverseOp','IT');assert.match(await p.locator('#reverseList').innerText(),/尚未收錄|0 個夥伴/);
   await p.click('#reverseClose');assert.match(await p.locator('#chosen').innerText(),/長榮/);assert.equal(await p.locator('#tabs [aria-pressed=true]').getAttribute('data-mode'),'t');
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await p.goto(base+'awards/?airline=EY&network=other&partner=JX&view=ticket');assert.match(await p.locator('#chosen').innerText(),/阿提哈德/);assert.equal(await p.inputValue('#operating'),'JX');
   await p.goto(base);await p.click('.homeReverse');await p.locator('#reverse').waitFor({state:'visible'});assert.equal(await p.inputValue('#reverseOp'),'');
   await p.selectOption('#reverseOp','BR');
   for(const kind of ['upgrade','ticket']){
    const href=await p.locator('[data-reverse-plan=NH] a[href*="view='+kind+'"]').getAttribute('href');
    const q=new URL(href,base+'awards/').href;await p.goto(q);
    assert.match(await p.locator('#chosen').innerText(),/全日空/);
    assert.equal(await p.inputValue('#operating'),'BR');
    await p.click('#reverseOpen');
   }
   if(process.env.ATLAS_SCREENSHOTS&&width!==320)await p.screenshot({path:path.join(process.env.ATLAS_SCREENSHOTS,'reverse-'+width+'.png')});
   await p.click('#reverseClose');await p.goto(base);
   await p.evaluate(key=>localStorage.setItem(key,'{bad json'),storageKey);await p.reload();await p.click('[data-memory-open]');assert.equal(await p.locator('[data-memory-air]').count(),0);
   await p.click('#memoryClose');await p.goto(base+'?topic=brand&airline=CI');await p.click('#close');await p.goto(base);
   assert.equal(await p.locator('[data-memory-quick=CI]').count(),1);
   await p.click('[data-memory-quick=CI]');assert.match(await p.locator('#modalTitle').innerText(),/中華航空/);await p.click('#close');
   await p.click('[data-memory-open]');await p.click('#memoryClear');await p.click('#memoryClose');assert.ok(!await p.locator('#homeMemory').isVisible());
   await p.evaluate(key=>localStorage.setItem(key,JSON.stringify({favorites:['BR','CI','JX','AS'],recent:['BR','CI','AS','CX','NH','JL','SQ']})),storageKey);await p.reload();
   assert.deepEqual(await p.locator('[data-memory-quick]').evaluateAll(els=>els.map(x=>x.dataset.memoryQuick)),['BR','CI','JX','CX','NH','JL']);
   assert.ok((await p.locator('#homeQuick').boundingBox()).height<=94,'populated quick info stays within two compact rows');
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);await p.close();console.log('PASS updates, favorites AS/HA, reverse CX/JX/BR and storage isolation',engine,width);
  }
  const blocked=await pageFor(390,true);const errors=[];blocked.on('pageerror',e=>errors.push(e.message));
  await blocked.goto(base+'?topic=brand&airline=BR');await blocked.click('[data-favorite=BR]');assert.equal(await blocked.locator('[data-favorite=BR]').getAttribute('aria-pressed'),'true');
  await blocked.click('#close');await blocked.click('[data-memory-open]');assert.equal(await blocked.locator('#memoryContent section').first().locator('[data-memory-air=BR]').count(),1);assert.deepEqual(errors,[]);await blocked.close();
  console.log('PASS unavailable localStorage uses in-page fallback',engine);
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
