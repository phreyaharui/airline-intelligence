'use strict';
// Run with Playwright installed: node tests/mobile.cjs
// CHROMIUM_PATH may point to an existing Chromium executable.
const assert = require('node:assert/strict');
const path = require('node:path');
const {chromium} = require('playwright');

async function test() {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined});
  try {
    const base = 'https://atlas.test/';
    const root = path.resolve(__dirname, '..');
    const errors = [];
    const page = await browser.newPage({isMobile:true, hasTouch:true, locale:'zh-TW', reducedMotion:'reduce'});
    page.setDefaultTimeout(3500);
    page.on('pageerror', err => errors.push(err.message));
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      const name = url.pathname.replace(/\/$/, '/index.html');
      const file = path.join(root, name);
      if (url.origin+'/' !== base || !file.startsWith(root+path.sep)) return route.abort();
      return route.fulfill({path:file});
    });
    const el = selector => page.locator(selector).first();
    const tap = selector => el(selector).tap();
    const top = async selector => (await el(selector).boundingBox()).y;
    async function checkRoster(topic=3) {
      if (topic!==3) await tap('#topics [data-topic="'+topic+'"]');
      const panel=topic===3?4:topic;
      assert.deepEqual(await page.locator('.family').evaluateAll(els=>els.map(e=>e.dataset.id)),
        ['star','sky','one','indie','regional','low']);
      const groups = page.locator('.family');
      assert.equal(await page.locator('.glance:visible').count(),await groups.count());
      assert.equal(await page.locator('.family[open]').count(),0);
      const mismatched = await groups.evaluateAll(items => items.filter(group => {
        const codes = [...group.querySelectorAll('[data-code]')].map(el => el.dataset.code);
        const preview = [...group.nextElementSibling.querySelectorAll('.glanceItem')].map(el => el.dataset.previewAir);
        return !codes.length || codes.join() !== preview.join();
      }).map(group => group.dataset.id));
      assert.deepEqual(mismatched,[]);
      assert.ok(await el('.rosterSwitch').evaluate(el=>el.parentElement.offsetHeight<55));
      await tap('.glanceItem[data-preview-air="BR"]');
      assert.equal(await page.innerText('#modalTitle'),'長榮航空');
      assert.ok(await el('#panel'+panel).isVisible());
      await tap('#close');
      await tap('[data-roster="star"]');
      assert.equal(await page.locator('#rosterGrid button').count(),await page.locator('.family[data-id="star"] [data-code]').count());
      await tap('#rosterGrid [data-preview-air="NH"]');
      assert.equal(await page.innerText('#modalTitle'),'全日空');
      assert.ok(await el('#panel'+panel).isVisible());
      await tap('#close');
      assert.ok(await el('#roster').isVisible());
      await tap('#rosterClose');
      assert.equal(await page.locator('.family[open]').count(),0);
      await tap('.rosterSwitch');
      assert.equal(await page.locator('.glance:visible').count(),0);
      await tap('.rosterSwitch');
      assert.ok(await el('.glance').isVisible());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      console.log('PASS directory preview',page.viewportSize().width,topic);
    }
    async function checkTopics() {
      for (const topic of [0,1,2]) await checkRoster(topic);
      await page.selectOption('#airportFilter','TPE');
      assert.ok(await el('.airportRow').isVisible());
      assert.equal(await page.locator('.glance').count(),0);
      await page.selectOption('#airportFilter','');
      await tap('#topics [data-topic="1"]');
      await tap('[data-bagview="member"]');
      await tap('.glanceItem[data-preview-air="BR"]');
      assert.ok(await el('#panel1 .baggage>.statusBlock:first-child').isVisible());
      await tap('#close');
      await tap('#topics [data-topic="0"]');
      await tap('[data-memberview="upgrade"]');
      assert.equal(await page.locator('.glance:visible').count(),6);
      await tap('[data-memberview="cross"]');
      assert.equal(await page.locator('.glance:visible').count(),6);
      await page.selectOption('#creditTarget','SQ');
      assert.ok(await el('.creditEntry .creditLine').isVisible());
      assert.equal(await page.locator('.glance').count(),0);
      await page.goto(base);
    }
    for (const [width,height] of [[320,640],[360,800],[375,667],[390,844],[430,932]]) {
      await page.setViewportSize({width,height});
      await page.goto(base);
      if (width === 320 || width === 390) {
        await checkRoster();
        await checkTopics();
      }
      assert.equal(await page.locator('.family[open]').count(),0);
      await page.fill('#search','BR');
      assert.ok(await top('[data-code="BR"]') < height-100);
      await tap('#filterButton');
      await page.selectOption('#country','台灣');
      await tap('[data-group="star"]');
      assert.equal(await page.inputValue('#country'),'台灣');
      assert.match(await page.innerText('#showResults'),/1 筆/);
      await tap('#showResults');
      assert.equal(await page.inputValue('#search'),'BR');
      await tap('#clearConditions');
      assert.equal(await page.inputValue('#search'),'BR');
      await tap('[data-code="BR"]');
      await tap('[data-index="0"]');
      const tabs = await top('.tabs');
      await el('#detail').evaluate(d => {d.scrollTop = d.scrollHeight});
      assert.ok(Math.abs(tabs - await top('.tabs')) < 1);
      assert.ok(await top('#close') > 0);
      await tap('[data-index="2"]');
      assert.ok(Math.abs(tabs - await top('.tabs')) < 1);
      assert.ok(!await el('#panel2 .sourceFold a').isVisible());
      await tap('#panel2 .sourceFold summary');
      assert.ok(await el('#panel2 .sourceFold a').isVisible());
      await tap('#close');
      await page.fill('#search','NH');
      assert.ok(!await el('.partnerFold .earnChoice').isVisible());
      await tap('.partnerFold>summary');
      assert.ok(await el('.partnerFold .earnChoice').isVisible());
      await tap('.awardNav');
      await page.waitForURL('**/awards/?airline=NH');
      await tap('[data-mode=t]');
      assert.ok(!await el('.sample small').isVisible());
      await tap('.sample summary');
      assert.ok(await el('.sample small').isVisible());
      await page.evaluate(() => window.scrollTo(0,490));
      assert.ok(Math.abs(await top('.awardDock'))<1);
      await tap('[data-network=same]');
      assert.ok(await el('.planRole').isVisible());
      assert.ok(await el('.operating').isVisible());
      await tap('#open');
      await page.fill('#query','SQ');
      await tap('#airList [data-id="SQ"]');
      assert.match(await page.innerText('#chosen'),/KrisFlyer/);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth<=innerWidth));
      // Pick a single region, compare rates, then return from ticket mode.
      await page.goto(base+'awards/?airline=BR');
      await page.selectOption('#routes',{label:'歐洲'});
      assert.equal(await page.locator('#routes option').count(),9);
      await tap('[data-code="Q"]');
      assert.equal(await page.locator('.upCard').count(),2);
      assert.match(await page.innerText('.upCard.business'),/45,000[\s\S]*60,000/);
      assert.match(await page.innerText('.upCard.premium'),/25,000/);
      await tap('[data-up-table]');
      assert.equal(await page.locator('#sheetBody tbody tr').count(),6);
      assert.equal(await page.locator('#sheetBody tr.upMatch').count(),2);
      await tap('#closeSheet');
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth<=innerWidth));
      assert.equal(new URL(page.url()).searchParams.get('route'),'7');
      await page.reload();
      assert.equal(await page.getAttribute('[data-code][aria-pressed=true]','data-code'),'Q');
      await tap('[data-mode=t]');
      await page.selectOption('#routes',{label:'亞洲與歐洲'});
      assert.equal(await page.locator('.upCard').count(),0);
      assert.match(await page.innerText('#matrix'),/豪(華經濟|經)艙/);
      await tap('[data-mode=u]');
      assert.equal(await page.getAttribute('[data-code][aria-pressed=true]','data-code'),'Q');
      assert.equal(await page.locator('.upCard').count(),2);
      await page.selectOption('#routes',{label:'德里'});
      assert.equal(await page.locator('.upCard.premium').count(),0);
      assert.equal(new URL(page.url()).searchParams.get('route'),'12');
      await page.reload();
      assert.equal(await page.innerText('#routes option:checked'),'德里');
      console.log('PASS',width,height);
    }
    await page.setViewportSize({width:1366,height:850});
    await page.goto(base);
    assert.ok(await el('#menu').isVisible());
    assert.ok(await el('#country').isVisible());
    assert.ok(!await el('#filterButton').isVisible());
    await checkRoster();
    await checkTopics();
    // Partner previews start closed on desktop too. Opening one must not
    // trigger the carrier dialog or hide an explicit partner search.
    assert.ok(await page.locator('.list>.partnerFold').count()>0);
    assert.equal(await page.locator('.list>.partnerFold[open],.list>.earnInline').count(),0);
    await page.fill('#search','NH');
    const fold = el('.list>.partnerFold');
    const toggle = fold.locator(':scope>summary');
    const choice = fold.locator('.earnChoice').first();
    assert.match(await toggle.innerText(),/含跨聯盟/);
    assert.ok(!await choice.isVisible());
    await toggle.press('Enter');
    assert.ok(await choice.isVisible());
    await choice.locator('summary').click();
    assert.ok(await choice.locator('.earnTerms a').first().isVisible());
    assert.ok(!await el('#detail').isVisible());
    await toggle.click();
    assert.ok(!await choice.isVisible());
    await page.click('.list [data-code="NH"]');
    for(const index of [4,0]){
      await page.click('[data-index="'+index+'"]');
      const detail = el('#panel'+index+' .partnerFold');
      assert.ok(await detail.isVisible());
      assert.ok(!await detail.locator('.earnChoice').first().isVisible());
      await detail.locator(':scope>summary').click();
      assert.ok(await detail.locator('.earnChoice').first().isVisible());
    }
    await page.click('#close');
    await page.click('#topics [data-topic="0"]');
    assert.ok(!await choice.isVisible());
    await page.click('[data-memberview="cross"]');
    assert.ok(await el('.creditEntry .creditLine').isVisible());
    console.log('PASS desktop partner disclosures and direct search');
    await page.goto(base+'awards/');
    assert.ok(await el('#picker').isVisible());
    assert.ok(!await el('#open').isVisible());
    await page.selectOption('#routes',{label:'歐洲'});
    await page.click('[data-origin="premium"]');
    await page.click('[data-code="K"]');
    assert.match(await page.innerText('.upCards'),/31,500/);
    assert.equal(await page.locator('.upCard').count(),1);
    await page.click('[data-up-help]');
    assert.match(await page.innerText('#sheetBody'),/Booking class/);
    await page.keyboard.press('Escape');
    assert.ok(!await el('#upgradeSheet').isVisible());
    await page.click('[data-up-table]');
    assert.equal(await page.locator('#sheetBody .upMatch').count(),1);
    await page.keyboard.press('Escape');
    await page.reload();
    assert.equal(await page.getAttribute('[data-origin][aria-pressed=true]','data-origin'),'premium');
    assert.match(await page.innerText('.upCards'),/31,500/);
    await page.click('#airList [data-id="JX"]');
    assert.ok(!await el('[data-code]').isVisible());
    assert.match(await page.innerText('.upCards'),/10,000[\s\S]*18,000/);
    await page.click('[data-origin=business]');
    assert.match(await page.innerText('.upCards'),/25,000/);
    await page.goto(base+'awards/?airline=NH&partner=BR');
    await page.click('[data-origin=premium]');
    await page.click('[data-up-table]');
    assert.ok(await el('#sheetBody .upMatch').isVisible());
    await page.keyboard.press('Escape');
    await page.goto(base+'awards/?airline=UA&cabin=economy&rbd=N');
    assert.match(await page.innerText('.upRestriction'),/不適用/);
    assert.equal(await page.locator('.upCard').count(),0);
    await page.goto(base+'awards/?airline=SQ');
    await page.click('#sqSwap');
    assert.match(await page.innerText('.upGrid'),/Saver/);
    await page.click('[data-mode=t]');
    assert.ok(await el('#matrix .compareGrid').isVisible());
    assert.deepEqual(errors,[]);
    console.log('PASS desktop menu and picker');
  } finally {
    await browser.close();
  }
}
test().catch(err => {console.error(err); process.exitCode=1});
