'use strict';
const assert=require('node:assert/strict'),path=require('node:path');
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
   for(const embedded of [false,true]){
    await p.clock.setFixedTime(new Date('2027-02-28T15:59:59Z'));
    await p.goto(base+(embedded?'?topic=lounge&view=cards&':'cards/?')+'airport=TPE&program=amexblack');
    const panel=embedded?p.locator('#cardPanel'):p;
    const rooms=panel.locator('#list article'),eva=rooms.filter({hasText:/長榮航空 · The (Garden|Infinity|Star|Club)/});
    await panel.locator('#program').waitFor({state:'visible'});
    assert.equal(await eva.count(),4);
    assert.equal(await rooms.count(),8);
    for(const room of await eva.all()){
      assert.match(await room.innerText(),/使用至 2027\/2\/28 為止/);
    }
    await eva.filter({hasText:'The Garden'}).locator('summary').click();
    assert.match(await eva.filter({hasText:'The Garden'}).innerText(),/升等票及哩程兌換票不適用/);
    await p.clock.setFixedTime(new Date('2027-02-28T16:00:00Z'));await p.reload();
    assert.equal(await eva.count(),0);assert.equal(await rooms.count(),4);
    const notice=panel.locator('.axUpdate').filter({hasText:'黑卡本期禮遇已屆滿'});
    assert.equal(await notice.count(),4);
    for(const n of await notice.all())assert.match(await n.innerText(),/期滿續約尚無定案.*本期已屆滿/s);
    await panel.locator('#program').selectOption('amexeva');
    assert.equal(await rooms.filter({hasText:'The Garden'}).count(),1);
    assert.equal(await rooms.filter({hasText:'The Star'}).count(),0);
   }
   assert.deepEqual(errors,[]);
   await p.close();console.log('PASS EVA black expiry Taipei boundary embedded/standalone',width);
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
