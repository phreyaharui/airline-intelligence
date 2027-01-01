'use strict';
// Run with Playwright installed: node tests/ui-upgrade.cjs
const assert=require('node:assert/strict');
const path=require('node:path');
const engines=require('playwright');
const engine=process.env.ATLAS_ENGINE||'chromium';
(async()=>{
 const browser=await engines[engine].launch({executablePath:engine==='chromium'?(process.env.CHROMIUM_PATH||undefined):undefined});
 try {
  const base=process.env.ATLAS_PUBLIC_BASE||'https://atlas.test/',root=path.resolve(__dirname,'..');
  for(const [width,height] of [[320,700],[390,844],[1366,850]]){
   const page=await browser.newPage({viewport:{width,height},isMobile:width<660,hasTouch:width<660,locale:'zh-TW',reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',err=>errors.push(err.message));
   if(!process.env.ATLAS_PUBLIC_BASE)await page.route('**/*',route=>{
    const url=new URL(route.request().url()),file=path.join(root,url.pathname.replace(/\/$/,'/index.html'));
    return url.origin+'/'===base&&file.startsWith(root+path.sep)?route.fulfill({path:file}):route.abort();
   });
   const labels=['品牌圖鑑','會員制度','行李額度','貴賓室','哩程兌換'];
   async function primary(){
    const tabs=page.locator('.siteNav > :is(button,a)');
    assert.deepEqual(await tabs.allTextContents(),labels);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    const boxes=await Promise.all((await tabs.all()).map(el=>el.boundingBox()));
    assert.ok(boxes.every(b=>b&&b.height>=44&&b.y===boxes[0].y));
    assert.ok(Math.max(...boxes.map(b=>b.width))-Math.min(...boxes.map(b=>b.width))<=1);
   }
   await page.goto(base);
   await primary();
   assert.equal(await page.locator('.siteNav [aria-pressed=true]').textContent(),labels[0]);
   await page.click('#compareOpen');
   assert.ok(await page.locator('#comparison').isVisible());
   assert.deepEqual(await page.locator('.compareCard').evaluateAll(els=>els.map(el=>el.dataset.compareAirline)),['BR','CI','JX']);
   const br=page.locator('[data-compare-airline=BR]');
   if(process.env.ATLAS_SCREENSHOTS&&width!==320)await page.screenshot({path:path.join(process.env.ATLAS_SCREENSHOTS,'compare-'+width+'.png')});
   assert.match(await br.innerText(),/30,000 哩且 4 段[\s\S]*40,000 哩/);
   assert.match(await page.locator('[data-compare-airline=CI]').innerText(),/華夏/);
   assert.match(await page.locator('[data-compare-airline=JX]').innerText(),/COSMILE/);
   assert.ok(await page.locator('#compareAirline2 option[value=BR]').isDisabled());
   assert.ok(await page.locator('#compareAirline1 option[value=CI]').isDisabled());
   const cards=await Promise.all((await page.locator('.compareCard').all()).map(el=>el.boundingBox()));
   if(width>=900)assert.ok(cards.every(c=>c.y===cards[0].y)&&cards[0].x<cards[1].x);
   else assert.ok(cards.every(c=>Math.abs(c.x-cards[0].x)<1)&&cards[0].y<cards[1].y&&cards[1].y<cards[2].y);
   await page.click('[data-compare=baggage]');
   assert.match(await br.innerText(),/手提行李[\s\S]*免費託運/);
   await page.selectOption('#compareBagScope','premium');
   assert.match(await br.innerText(),/豪華經濟艙/);
   await page.selectOption('#compareBagScope','member');
   assert.match(await br.innerText(),/會員行李額度/);
   await page.click('[data-compare=lounge]');
   assert.match(await br.innerText(),/攜伴/);
   assert.match(await br.innerText(),/星空聯盟/);
   await page.selectOption('#compareAirline3','');
   assert.equal(await page.locator('.compareCard').count(),2);
   await page.selectOption('#compareAirline2','IT');
   assert.equal(await page.locator('[data-compare-airline=IT]').count(),1);
   assert.ok(await page.locator('#comparison').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   await page.click('#compareClose');
   assert.ok(!await page.locator('#comparison').isVisible());
   // Reopening preserves selection; switching comparison never resets directory.
   await page.click('#compareOpen');
   assert.equal(await page.inputValue('#compareAirline2'),'IT');
   await page.click('#compareClose');

   // Regression: open mileage page without picking an airline; switching tabs must
   // not silently carry its default BR selection or open any detail modal.
   await page.goto(base+'awards/');
   for(const topic of ['brand','membership','baggage','lounge']){
    await page.goto(base+'awards/');
    const nav=page.locator('[data-directory-topic='+topic+']');
    assert.equal(await nav.getAttribute('href'),'../?topic='+topic);
    await nav.click();await page.waitForURL('**/?topic='+topic);
    await page.locator('#groups').waitFor({state:'visible'});
    assert.equal(await page.locator('#detail').isVisible(),false,topic+' must show directory');
    assert.equal(await page.locator('#search').inputValue(),'');
   }
   await page.goto(base);
   if(width<660)assert.ok((await page.locator('.banner').boundingBox()).height<=115);
   await page.fill('#search','BR');
   await page.click('#topics [data-topic="0"]');
   assert.equal(await page.inputValue('#search'),'BR');
   assert.equal(await page.locator('.siteNav [aria-pressed=true]').textContent(),labels[1]);
   await page.click('.awardNav');
   await page.waitForURL('**/awards/?airline=BR');
   await primary();
   assert.equal(await page.locator('.siteNav [aria-current=page]').textContent(),labels[4]);
   if(process.env.ATLAS_SCREENSHOTS&&width===390)await page.screenshot({path:path.join(process.env.ATLAS_SCREENSHOTS,'awards-390.png')});
   assert.match(await page.innerText('#chosen'),/長榮航空/);
   if(width<660)assert.ok((await page.locator('.banner').boundingBox()).height<=70);
   await page.click('[data-mode=t]');
   assert.ok(await page.locator('[data-mode=t][aria-pressed=true]').isVisible());
   await page.click('[data-directory-topic=membership]');
   await page.waitForURL('**/?topic=membership');
   await page.locator('#groups').waitFor({state:'visible'});
   assert.equal(await page.locator('#detail').isVisible(),false);
   // Explicit, carrier-specific profile link still opens the right airline.
   await page.goto(base+'awards/?airline=BR');
   await page.click('#profile');
   await page.waitForURL('**/?airline=BR');
   await page.locator('#detail').waitFor({state:'visible'});
   assert.equal(await page.innerText('#modalTitle'),'長榮航空');
   assert.ok(await page.locator('#panel0').isVisible());
   const evaCards=page.locator('.tierSet[data-card-brand=BR] .tier');
   assert.equal(await evaCards.count(),4);
   assert.equal(await evaCards.locator('.tierBrandCode').count(),0);
   assert.deepEqual(await evaCards.locator('.tierName').allTextContents(),['綠卡','銀卡','金卡','鑽石卡']);
   assert.equal(await evaCards.locator('.tierMarks').count(),4);
   if(process.env.ATLAS_SCREENSHOTS&&width!==320)await page.screenshot({path:path.join(process.env.ATLAS_SCREENSHOTS,'card-'+width+'.png')});
   assert.deepEqual(await evaCards.locator('.tierAlliance').allTextContents(),['無聯盟會籍','星空聯盟銀卡','星空聯盟金卡','星空聯盟金卡']);
   assert.equal(await evaCards.locator('.tierMotif').count(),4);
   assert.equal(await evaCards.locator('.wing').count(),0);
   const evaMotif=await evaCards.first().locator('.tierMotif').innerHTML();
   assert.ok(await page.locator('#detail').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   await page.click('.tierSet .tier[data-grade="2"]');
   assert.equal(await evaCards.nth(2).getAttribute('aria-pressed'),'true');
   assert.ok(await page.locator('[data-upgrade-grade="2"][aria-current=true]').isVisible());
   const alliancePanel=page.locator('#allianceBenefitsContent');
   assert.match(await alliancePanel.innerText(),/星空聯盟金卡[\s\S]*20 kg[\s\S]*Gold Track/);
   assert.equal(await alliancePanel.locator('dt').count(),6);
   assert.ok(await alliancePanel.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   await page.click('.tierSet .tier[data-grade="1"]');
   assert.match(await alliancePanel.innerText(),/星空聯盟銀卡[\s\S]*無聯盟共通額外額度/);
   await page.click('.tierSet .tier[data-grade="0"]');
   assert.match(await alliancePanel.innerText(),/無聯盟會籍[\s\S]*沒有聯盟共通會籍禮遇/);
   assert.equal(await alliancePanel.locator('dt').count(),0);

   const birthdayDetails=page.locator('.birthdayBenefits');
   assert.equal(await birthdayDetails.count(),1);
   await birthdayDetails.locator(':scope > summary').click();
   const birthdayPanel=birthdayDetails.locator('.birthdayPanel');
   assert.ok(await birthdayPanel.isVisible());
   assert.match(await birthdayPanel.innerText(),/25%[\s\S]*50%[\s\S]*100%[\s\S]*最高的一個 BR 航段[\s\S]*訂票通路/);
   assert.ok(await birthdayPanel.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   assert.ok(await birthdayPanel.locator('a').count()>=3);
   if(process.env.ATLAS_SCREENSHOTS)await birthdayPanel.screenshot({path:path.join(process.env.ATLAS_SCREENSHOTS,'birthday-'+width+'.png')});
   await birthdayDetails.locator(':scope > summary').click();

   for(const [id,expect] of [['HU',/定級積分 100%/],['HX',/Club Autus/],['3U',/雙倍飛行里程/],['VJ',/2,500 SkyPoints/],['B7',/US\$100/],['AE',/2,000 哩/],['NU',/300 哩/],['UL',/1,000 哩/],['BX',/5 枚迷你章/],['QH',/1,500 點/],['A3',/3,000 獎勵哩程/],['9G',/500 獎勵點數/],['FZ',/勿將 EK 航班權益直接套用 FZ/],['VS',/2,000 Virgin Points/],['CA',/90天/],['NX',/CNY 300/],['GJ',/生日月積分翻倍[\s\S]*不能直接套用生日回饋/]]){
    await page.goto(base+'?topic=membership&airline='+id);
    const details=page.locator('.birthdayBenefits');
    assert.equal(await details.count(),1,id+' birthday panel');
    await details.locator(':scope > summary').click();
    const panel=details.locator('.birthdayPanel');
    assert.ok(await panel.isVisible(),id);
    assert.match(await panel.innerText(),expect,id);
    assert.ok(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1),id+' overflow');
    assert.ok(await panel.locator('a').count()>0,id+' sources');
   }


   // Freeze the date at Taipei midnight on both sides of the campaign cutoff.
   for(const [instant,closed] of [['2026-12-31T15:59:59Z',false],['2026-12-31T16:00:00Z',true]]){
    await page.clock.setFixedTime(new Date(instant));
    for(const id of ['CA','NX','HU','HX','PG']){
     await page.goto(base+'?topic=membership&airline='+id);
     const b=page.locator('.birthdayBenefits');await b.locator(':scope > summary').click();
     const panel=b.locator('.birthdayPanel');assert.ok(await panel.isVisible(),id);
     assert.ok(await panel.evaluate(el=>el.scrollWidth<=el.clientWidth+1),id+' expiration overflow');
     assert.equal(await b.locator('.birthdayBadge.birthdayExpired').count(),closed&&id!=='HX'?1:0,id+' expiry badge');
     const body=await panel.innerText();
     if(id==='HX'){
      assert.match(body,/Club Autus/);
      assert.equal((await b.locator('.birthdayBadge').innerText()),closed?'香港出發生日禮遇':'香港出發生日禮遇／定級積分');
      assert.equal(body.includes('金鵬會員（2026 年 12 月）（活動已截止）'),closed);
     }else if(closed){
      if(id==='CA'||id==='NX')assert.match(body,/已領取的券仍依各券有效期限及條件使用/);
      if(id==='HU')assert.match(body,/已領取的升艙券仍依各券有效期限及條件使用/);
      if(id==='PG')assert.match(body,/次月底入帳；不代表 2027 年搭乘或登錄仍適用/);
     }else assert.match(body,/限時活動至 2026-12-31/);
    }
   }
   await page.clock.setFixedTime(new Date());
   await page.goto(base+'?topic=membership&airline=CI');
   const ciCards=page.locator('.tierSet[data-card-brand=CI] .tier');
   assert.equal(await ciCards.count(),4);
   const ciMotif=await ciCards.first().locator('.tierMotif').innerHTML();
   assert.notEqual(ciMotif,evaMotif);
   assert.deepEqual(await ciCards.locator('.tierAlliance').allTextContents(),['無聯盟會籍','天合聯盟 · Elite','天合聯盟 · Elite Plus','天合聯盟 · Elite Plus']);
   await ciCards.nth(1).click();assert.match(await alliancePanel.innerText(),/Elite[\s\S]*10 kg/);
   await ciCards.nth(2).click();assert.match(await alliancePanel.innerText(),/Elite Plus[\s\S]*20 kg[\s\S]*24 小時/);
   assert.ok(await alliancePanel.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   await page.goto(base+'?topic=membership&airline=CX');
   const cxCards=page.locator('.tierSet[data-card-brand=CX] .tier');
   await cxCards.filter({has:page.locator('.tierAlliance',{hasText:'Ruby'})}).first().click();
   assert.match(await alliancePanel.innerText(),/Ruby[\s\S]*無共通優先登機/);
   await cxCards.filter({has:page.locator('.tierAlliance',{hasText:'Sapphire'})}).first().click();
   assert.match(await alliancePanel.innerText(),/Sapphire[\s\S]*15 kg[\s\S]*會員號碼/);
   await cxCards.filter({has:page.locator('.tierAlliance',{hasText:'Emerald'})}).first().click();
   assert.match(await alliancePanel.innerText(),/Emerald[\s\S]*20 kg[\s\S]*會員號碼/);
   assert.ok(await alliancePanel.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   assert.ok(await page.locator('#detail').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   if(process.env.ATLAS_SCREENSHOTS)await alliancePanel.screenshot({path:path.join(process.env.ATLAS_SCREENSHOTS,'alliance-benefits-'+width+'.png')});

   await page.goto(base+'?topic=membership&airline=JX');
   const jxCards=page.locator('.tierSet[data-card-brand=JX] .tier');
   assert.equal(await jxCards.count(),4);
   const jxMotif=await jxCards.first().locator('.tierMotif').innerHTML();
   assert.notEqual(jxMotif,ciMotif);
   assert.notEqual(jxMotif,evaMotif);
   assert.equal(await jxCards.locator('.tierAlliance').count(),0);
   assert.equal(await page.locator('.allianceBenefits').count(),0);
   for(const [id,expected] of [
    ['KE',['無聯盟會籍','天合聯盟 · Elite','天合聯盟 · Elite Plus','天合聯盟 · Elite Plus','天合聯盟 · Elite Plus']],
    ['VN',['無聯盟會籍','無聯盟會籍','天合聯盟 · Elite','天合聯盟 · Elite','天合聯盟 · Elite Plus','天合聯盟 · Elite Plus']],
    ['JL',['無聯盟會籍','寰宇一家 · Ruby','寰宇一家 · Sapphire','寰宇一家 · Emerald','寰宇一家 · Emerald']]
   ]){
    await page.goto(base+'?topic=membership&airline='+id);
    const mapped=page.locator('.tierSet[data-card-brand='+id+'] .tierAlliance');
    assert.deepEqual(await mapped.allTextContents(),expected,id);
    assert.ok(await page.locator('#detail').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    if(id==='KE'){
     assert.match(await page.locator('.tierSet[data-card-brand=KE]').innerText(),/Morning Calm Select/);
     await page.click('.tierSet[data-card-brand=KE] .tier[data-grade="2"]');
     assert.equal(await page.locator('.tierSet[data-card-brand=KE] .tier[data-grade="2"]').getAttribute('aria-pressed'),'true');
    }
    if(id==='JL')assert.match(await page.locator('.allianceTierNote').innerText(),/JGC Crystal/);
   }
   if(width===1366){
    const arts=await page.evaluate(()=>directoryBrands.filter(a=>a.program?.tiers?.includes('→')&&!introOnly(a)).map(a=>({id:a.id,art:tierArt(a),colors:tierScheme(a).cards.map(c=>c.tone)})));
    assert.equal(new Set(arts.map(a=>a.art)).size,arts.length,'distinct membership illustrations across carriers');
    assert.ok(arts.every(a=>a.colors.length>1&&!a.colors.includes(undefined)));
    const allCardsOmitRedundantCode=await page.evaluate(()=>directoryBrands.filter(a=>a.program?.tiers?.includes('→')&&!introOnly(a)).every(a=>!membershipLevels(a,tierScheme(a)).includes('tierBrandCode')));
    assert.ok(allCardsOmitRedundantCode,'no redundant airport/airline code on any membership card');
    console.log('PASS',arts.length,'distinct membership card illustrations');
   }

   assert.deepEqual(errors,[]);
   if(width===1366){
    // Every active carrier's compare view must handle sparse or absent data.
    const failures=await page.evaluate(()=>{
     const bad=[];
     for(const a of directoryBrands){
      for(const [mode,fn] of Object.entries({membership:compareMembership,baggage:compareBag,lounge:compareLounge})){
       const scopes=mode==='baggage'?['all','premium','business','first','special','member']:['all'];
       for(const scope of scopes)try{
        compareBagScope=scope;
        const html=fn(a);
        if(!html||html.includes('undefined'))bad.push(a.id+':'+mode+':'+scope+':undefined');
       }catch(e){bad.push(a.id+':'+mode+':'+scope+':'+e.message)}
      }
     }
     return bad;
    });
    assert.deepEqual(failures,[]);
   }
   // Future Oceania route rates are published, but availability remains unconfirmed.
   for(const [index,amount] of [[3,'18,000'],[4,'60,000']]){
    await page.goto(base+'awards/?view=upgrade&airline=JX&route='+index+'&rbd=L');
    assert.match(await page.innerText('#panel'),new RegExp(amount));
    assert.match(await page.innerText('#panel'),/2027\/3\/23/);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   }
   await page.goto(base+'awards/?view=ticket&airline=JX&route=4');
   assert.match(await page.innerText('#panel'),/90,000/);
   assert.match(await page.innerText('#panel'),/兩艙等/);
   await page.goto(base+'awards/?view=ticket&airline=BR&partner=NH');
   assert.match(await page.innerText('#panel'),/不可使用共享帳戶/);
   await page.goto(base+'awards/?view=ticket&airline=TG&route=74');
   assert.match(await page.innerText('#matrix'),/35,000/);
   assert.match(await page.innerText('#matrix'),/60,000/);
   assert.match(await page.innerText('#panel'),/僅曼谷出發/);
   assert.match(await page.innerText('#panel'),/Smart Miles Pay Lite/);
   assert.deepEqual(await page.locator('#matrix .ticketCode').allTextContents(),['T','Z']);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.goto(base+'awards/?view=ticket&airline=TG&route=0');
   assert.deepEqual(await page.locator('#matrix .ticketCode').allTextContents(),['X','I']);
   await page.goto(base+'awards/?view=ticket&airline=TG&partner=NH');
   assert.match(await page.innerText('#panel'),/2026\/12\/17 起不再有效/);
   await page.goto(base+'awards/?view=ticket&airline=KE');
   assert.match(await page.innerText('#panel'),/此表為 SKYPASS 哩程/);
   await page.locator('details > summary').filter({hasText:'訂位與開票規則'}).click();
   assert.match(await page.innerText('#panel'),/商務 22,500／33,750/);
   assert.match(await page.innerText('#panel'),/100\s哩轉 82 SKYPASS 哩/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.goto(base+'awards/?view=upgrade&airline=KE');
   await page.locator('details > summary').filter({hasText:'適用票種與申請方式'}).click();
   assert.match(await page.innerText('#panel'),/10,000／15,000\s哩/);
   assert.match(await page.innerText('#panel'),/不可升豪經艙或頭等艙/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.goto(base+'awards/?view=ticket&airline=KE&partner=AF');
   assert.match(await page.innerText('#panel'),/僅限 SKYPASS 哩程；原韓亞獨立哩程不可兌換夥伴/);
   await page.goto(base+'awards/?view=upgrade&airline=MH');
   await page.locator('details > summary').filter({hasText:'適用票種與申請方式'}).click();
   assert.match(await page.innerText('#panel'),/2026\/12\/15/);
   assert.match(await page.innerText('#panel'),/5,000\s點起/);
   assert.match(await page.innerText('#panel'),/須親臨 KLIA 報到櫃台/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.goto(base+'awards/?view=upgrade&airline=NH');
   await page.locator('details > summary').filter({hasText:'適用票種與申請方式'}).click();
   assert.match(await page.innerText('#panel'),/2027\/3\/31/);
   assert.match(await page.innerText('#panel'),/2026\/5\/19 起/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.goto(base+'awards/?view=ticket&airline=JL');
   await page.locator('details > summary').filter({hasText:'訂位與開票規則'}).click();
   assert.match(await page.innerText('#panel'),/出發當天的機場臨櫃/);
   assert.match(await page.innerText('#panel'),/PLUS 依預估剩餘機位浮動/);
   await page.goto(base+'awards/?view=upgrade&airline=JL');
   await page.locator('details > summary').filter({hasText:'適用票種與申請方式'}).click();
   assert.match(await page.innerText('#panel'),/出發當日機場臨櫃升等/);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   assert.deepEqual(errors,[]);
   console.log('PASS primary navigation, comparison, membership illustrations, and BR context',engine,width);
   await page.close();
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
