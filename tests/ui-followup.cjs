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
   // Wait for the actual expected UI state after input/filter changes.
   const visible=async s=>{await p.locator(s).waitFor({state:'visible',timeout:5000});assert.ok(await p.locator(s).isVisible(),s)};
   await p.goto(base);await visible('#homeQuick');assert.ok(!await p.locator('#homeMemory').isVisible());
   const strip=await p.locator('#homeQuick').boundingBox(),updateTop=await p.locator('#recentUpdate summary').boundingBox(),reverseTop=await p.locator('.homeReverse').boundingBox();
   const notice=await p.locator('.site-notice').boundingBox(),date=await p.locator('.review-date').boundingBox(),main=await p.locator('main.wrap').boundingBox();
   assert.equal(await p.locator('#recentUpdate').count(),1,'one update disclosure');
   assert.ok(strip.y>=date.y+date.height&&strip.y-notice.y-notice.height<=9&&main.y>=strip.y+strip.height,'latest update directly below banner date and before directory');
   assert.ok(strip.height<=56&&Math.abs(updateTop.y-reverseTop.y)<=1,'empty quick info must share one compact row');
   await visible('.updateHeadline');
   assert.ok((await p.locator('.updateHeadline').boundingBox()).height<=32,'latest headline visible at all widths');
   const dateValue=await p.locator('.review-date time').getAttribute('datetime');
   assert.match(dateValue,/^\d{4}-\d{2}-\d{2}$/,'underlying data review date is distinct');
   assert.match(await p.locator('#recentUpdate time').getAttribute('datetime'),/^\d{4}-\d{2}-\d{2}$/,'separate publication date');
   assert.ok((await p.locator('footer .site-meta').innerText()).includes(dateValue.replaceAll('-','.')),'review date agrees with footer');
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
   // The dialog's close event moves the shared menu back and restores focus.
   // Wait for that actual UI transition before simulating a new search action.
   await p.locator('main.wrap > #menu').waitFor({state:'attached'});
   await p.locator('#search').click();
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
    assert.ok(quick.x<=menu.x&&quick.x+quick.width>=directory.x+directory.width-1&&quick.y+quick.height<=directory.y,'quick row spans full banner width above the directory');
    assert.ok(update.width>=310&&headline.width>=100&&headline.height<=40,'update must not wrap vertically');
    assert.ok((await p.locator('.family').first().boundingBox()).y<720,'first airline family visible above fold');
   }
   await p.click('#recentUpdate summary');await visible('#recentUpdate ul');
   assert.match(await p.locator('#recentUpdate').innerText(),/非全站重新查核|非航空資料重新查核|行李及哩程等不在此次範圍/);
   const updateCount=await p.locator('#recentUpdate li').count();assert.ok(updateCount>=1&&updateCount<=3,'summary lists actual latest changes');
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
   const awardDate=await p.locator('.review-date time').getAttribute('datetime');
   assert.match(awardDate,/^\d{4}-\d{2}-\d{2}$/);
   assert.ok((await p.locator('footer .site-meta').innerText()).includes(awardDate.replaceAll('-','.')),'awards data date agrees with footer');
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
   // CI's new table and the suspended China Southern partnership are scoped
   // to partners; the airlines' own awards are unchanged.
   await p.clock.setFixedTime(new Date('2026-12-27T15:59:59Z'));
   await p.goto(base+'awards/?airline=CI&partner=VS&view=ticket&route=2');
   assert.match(await p.locator('#partnerMatrix').innerText(),/160,000/);
   assert.match(await p.locator('.crossHelp summary').first().innerText(),/12\/28 起新制哩程/);
   await p.locator('.crossHelp summary').first().click();
   assert.match(await p.locator('.crossHelp').first().innerText(),/210,000/);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await p.clock.setFixedTime(new Date('2026-12-27T16:00:00Z'));
   await p.goto(base+'awards/?airline=CI&partner=VS&view=ticket&route=2');
   assert.match(await p.locator('#partnerMatrix').innerText(),/210,000/);
   assert.equal(await p.locator('#routeGroup option').count(),11);
   assert.equal(await p.locator('#band option').count(),11);
   await p.selectOption('#routeGroup',{label:'南美'});
   await p.selectOption('#band',{label:'西南太平洋'});
   assert.match(await p.locator('#partnerMatrix').innerText(),/310,000/);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await p.clock.setFixedTime(new Date());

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
   assert.ok((await p.locator('#homeQuick').boundingBox()).height<=104,'populated quick info stays within two compact rows');
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   // Selected airport deep links must distinguish an actual lounge from a check-in service.
   await p.clock.setFixedTime(new Date('2026-12-24T03:00:00Z'));
   await p.goto(base+'?topic=lounge&airline=JL&airport=HND');
   await visible('#airportContent .stationNotice');assert.equal(await p.locator('#airportContent .roomCard').count(),4);
   assert.match(await p.locator('#airportContent .stationNotice summary').innerText(),/T1 國內線南翼整修，北翼營業中/);
   await p.click('#airportContent .stationNotice summary');
   const hndNotice=await p.locator('#airportContent .stationNotice').innerText();
   assert.match(hndNotice,/2026\/10\/8 重開/);assert.match(hndNotice,/貴賓室券或扣哩入場可能因擁擠暫停/);
   assert.match(hndNotice,/不適用替代券/);
   const domestic=p.locator('#airportContent .roomCard').filter({hasText:'Sakura Lounge 櫻花貴賓室（國內線北翼）'});
   assert.equal(await domestic.count(),1);await domestic.locator('.roomAccess summary').click();
   assert.match(await domestic.innerText(),/05:15/);assert.match(await domestic.innerText(),/扣哩入場可能因擁擠暫停/);
   await p.goto(base+'?topic=lounge&airline=VN&airport=SGN');
   await visible('#airportContent .stationNotice');assert.equal(await p.locator('#airportContent .roomCard').count(),3);
   assert.match(await p.locator('#airportContent .stationNotice summary').innerText(),/安檢前報到服務/);
   await p.click('#airportContent .stationNotice summary');assert.match(await p.locator('#airportContent .stationNotice').innerText(),/與安檢後 4 樓 Lotus Lounge/);
   assert.equal(await p.locator('#airportContent .roomCard').filter({hasText:'Check-in Lounge'}).count(),0);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   // Shared ICN lounge is a real alliance room; retain SQ's own lounge and BR's own status-specific invitation.
   await p.goto(base+'?topic=lounge&airline=SQ&airport=ICN');
   assert.equal(await p.locator('#airportContent .roomCard').count(),2);
   const starRoom=p.locator('#airportContent .roomCard').filter({hasText:'Star Alliance Lounge'});
   assert.match(await starRoom.innerText(),/42 號登機門/);await starRoom.locator('.roomAccess summary').click();
   assert.match(await starRoom.innerText(),/星空聯盟金卡/);assert.match(await starRoom.innerText(),/國際線商務艙/);
   await p.goto(base+'?topic=lounge&airline=BR&airport=ICN');
   await p.click('#airportContent .roomAccess summary');assert.match(await p.locator('#airportContent .roomCard').innerText(),/長榮鑽石卡/);
   await p.goto(base+'?topic=lounge&airline=MH&airport=KUL');
   assert.equal(await p.locator('#airportContent .roomCard').count(),3);
   for(const room of await p.locator('#airportContent .roomCard').all()){
    await room.locator('.roomAccess summary').click();
    const txt=await room.innerText();assert.match(txt,/2026\/1\/1 起限本人，不可攜伴/);assert.match(txt,/同班機、同日/);assert.match(txt,/未滿 2 歲/);
   }
   await p.goto(base+'?topic=lounge&airline=CX&airport=NRT');
   assert.equal(await p.locator('#airportContent .roomCard').count(),2);
   assert.match(await p.locator('#airportContent .roomCard').filter({hasText:'日本航空櫻花貴賓室'}).innerText(),/3 樓/);
   assert.match(await p.locator('#airportContent .roomCard').filter({hasText:'日本航空頭等貴賓室'}).innerText(),/4 樓/);
   await p.click('#airportContent .stationNotice summary');assert.match(await p.locator('#airportContent .stationNotice').innerText(),/預計 2027 年重開/);
   await p.goto(base+'?topic=lounge&airline=CX&airport=HKG');
   await p.click('#airportContent .stationNotice summary');assert.match(await p.locator('#airportContent .stationNotice').innerText(),/2027\/1\/1 起新增鑽石行政卡/);
   await p.goto(base+'?topic=lounge&airline=SQ&airport=SIN');
   await p.click('#airportContent .stationNotice summary');assert.match(await p.locator('#airportContent .stationNotice').innerText(),/葡文官網則稱暫停開放/);
   await p.clock.setFixedTime(new Date('2026-12-31T16:00:00Z'));
   // Local-date overnight closure must remain visible across midnight for every visitor.
   await p.clock.setFixedTime(new Date('2027-01-01T16:01:00Z'));
   await p.goto(base+'?topic=lounge&view=cards&airport=TPE&program=pp');
   const oriental=p.locator('#cardPanel article').filter({hasText:'東方宇逸貴賓室'});
   assert.equal(await oriental.count(),1);assert.match(await oriental.innerText(),/今日（2027.01.02）05:00–24:00/);
   await p.clock.setFixedTime(new Date('2027-01-01T21:01:00Z'));
   await p.reload();assert.match(await oriental.innerText(),/今日（2027.01.02）05:00–24:00/);
   await p.clock.setFixedTime(new Date('2027-01-27T16:01:00Z'));
   await p.reload();assert.match(await oriental.innerText(),/24 小時/);assert.doesNotMatch(await oriental.innerText(),/特殊營業時間/);
   await p.goto(base+'?topic=lounge&airline=PR&airport=MNL');
   const north=p.locator('#airportContent .roomCard').filter({hasText:'Mabuhay Lounge（國內線北翼）'});
   const south=p.locator('#airportContent .roomCard').filter({hasText:'Mabuhay Lounge（國內線南翼）'});
   await north.locator('.roomAccess summary').click();await south.locator('.roomAccess summary').click();
   assert.match(await north.innerText(),/Million Miler.*Premier Elite/);assert.doesNotMatch(await north.innerText(),/Comfort Class/);
   assert.match(await south.innerText(),/Elite.*Comfort Class/);assert.match(await south.innerText(),/PHP 1,750/);
   await p.clock.setFixedTime(new Date('2026-12-31T16:00:00Z'));
   await p.goto(base+'?topic=lounge&airline=CX&airport=HKG');
   assert.match(await p.locator('#airportContent .stationNotice summary').innerText(),/鑽石行政卡新制/);
   await p.click('#airportContent .stationNotice summary');assert.match(await p.locator('#airportContent .stationNotice').innerText(),/聯盟禮遇為一位/);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);await p.close();console.log('PASS updates, favorites AS/HA, reverse CX/JX/BR, storage isolation, HND, SGN, ICN, KUL, NRT, SIN and dated HKG advisories',engine,width);
  }
  const blocked=await pageFor(390,true);const errors=[];blocked.on('pageerror',e=>errors.push(e.message));
  await blocked.goto(base+'?topic=brand&airline=BR');await blocked.click('[data-favorite=BR]');assert.equal(await blocked.locator('[data-favorite=BR]').getAttribute('aria-pressed'),'true');
  await blocked.click('#close');await blocked.click('[data-memory-open]');assert.equal(await blocked.locator('#memoryContent section').first().locator('[data-memory-air=BR]').count(),1);assert.deepEqual(errors,[]);await blocked.close();
  console.log('PASS unavailable localStorage uses in-page fallback',engine);
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
