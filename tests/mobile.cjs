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
    for (const [width,height] of [[320,640],[360,800],[375,667],[390,844],[430,932]]) {
      await page.setViewportSize({width,height});
      await page.goto(base);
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
      await tap('[data-dir="business"]');
      await page.selectOption('#rbd','Q');
      assert.equal(await page.locator('#matrix tbody tr').count(),1);
      assert.equal(await page.locator('.cabinRate').count(),2);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth<=innerWidth));
      assert.equal(new URL(page.url()).searchParams.get('route'),'7');
      await page.reload();
      assert.equal(await page.inputValue('#rbd'),'Q');
      await tap('[data-mode=t]');
      await page.selectOption('#routes',{label:'亞洲與歐洲'});
      assert.equal(await page.locator('.cabinRate').count(),0);
      assert.match(await page.innerText('#matrix'),/豪(華經濟|經)艙/);
      await tap('[data-mode=u]');
      assert.equal(await page.inputValue('#rbd'),'Q');
      assert.equal(await page.locator('.cabinRate').count(),2);
      await page.selectOption('#routes',{label:'德里'});
      assert.equal(await page.locator('[data-dir="into"]').count(),0);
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
    await page.goto(base+'awards/');
    assert.ok(await el('#picker').isVisible());
    assert.ok(!await el('#open').isVisible());
    assert.deepEqual(errors,[]);
    console.log('PASS desktop menu and picker');
  } finally {
    await browser.close();
  }
}
test().catch(err => {console.error(err); process.exitCode=1});
