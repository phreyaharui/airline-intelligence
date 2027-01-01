'use strict';
// Run with node tests/accrual.cjs. Exercise the shipped data and UI handlers
// with a small DOM stub. Visual layout and remote URLs require separate checks.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

function app(now = '2026-12-19T02:00:00Z') {
  const nodes = new Map();
  function lookup(key) {
    if (!nodes.has(key)) nodes.set(key, {
      id: key.replace(/^#/, ''), value: '', innerHTML: '', textContent: '', dataset: {},
      replaceChildren(...options) { this.value = options[0].value; },
      addEventListener(type, fn) { this['on' + type] = fn; },
      classList: { add() {}, remove() {} },
      querySelectorAll() { return []; },
      querySelector(selector) { return lookup(key + ' ' + selector); },
      focus() {}, showModal() { this.open = true; }, close() { this.open = false; }
    });
    return nodes.get(key);
  }
  const env = vm.createContext({
    document: { querySelector: lookup, querySelectorAll: () => [], body: lookup('body'), addEventListener() {} },
    location: { search: '' }, URL, URLSearchParams,
    Option: function (text, value) { this.text = text; this.value = value; },
    Date: class extends Date { constructor(...args) { super(...(args.length ? args : [now])); } }
  });
  for (const [, file] of read('index.html').matchAll(/<script src="([^"?]+)/g)) {
    vm.runInContext(read(file), env, { filename: file });
  }
  const run = code => vm.runInContext(code, env);
  const html = () => lookup('#groups').innerHTML;
  function search(text, target = '') {
    lookup('#search').value = text;
    run('topic=0; memberView="cross"; section="all"; creditTarget=""; input.oninput()');
    if (target) lookup('#groups').onchange({ target: { id: 'creditTarget', value: target } });
    const results = run('findRows().flatMap(a => creditMatches(a, queryInfo().q))');
    assert.equal((html().match(/class="creditLine"/g) || []).length, results.length, text);
    assert.ok(!html().includes('undefined'), text);
    return Array.from(results, key).sort();
  }
  return { run, search, html };
}

const key = rule => rule.fly + '>' + rule.to;
const { run, search, html } = app();
// Birthday eligibility is source-backed and absence never means no benefit.
const birthdayLedger=JSON.parse(read('tests/birthday-coverage-20261225.json'));
assert.equal(birthdayLedger.rows.length,137);
assert.deepEqual(birthdayLedger.rows.map(x=>x.id).sort(),Array.from(run('directoryBrands.map(a=>a.id)')).sort());
for(const row of birthdayLedger.rows){
  const record=run('birthdayBenefitRecord(profileById.get('+JSON.stringify(row.id)+'))');
  const markup=run('birthdayBenefit(profileById.get('+JSON.stringify(row.id)+'))');
  if(['confirmed','confirmed_with_source_limit'].includes(row.status)){
    assert.ok(record&&record.rows.length&&record.sources.length,row.id);
    assert.ok(record.sources.every(([,url])=>run('sourceAddress('+JSON.stringify(url)+')')),row.id+' official links');
    assert.match(markup,/生日禮遇/);
    assert.match(markup,/通路/);
    assert.ok(markup.includes(record.date.replaceAll('-', '.')),row.id+' check date');
  }else {assert.equal(record,null,row.id);assert.equal(markup,'',row.id);}
}
const birthday=id=>run('birthdayBenefit(profileById.get('+JSON.stringify(id)+'))');
assert.match(birthday('BR'),/最高的一個 BR 航段/);
assert.match(birthday('BR'),/不計升卡／續卡/);
assert.match(birthday('BR'),/25%[\s\S]*50%[\s\S]*100%/);
assert.match(birthday('CI'),/未明文說明同月多次/);
assert.equal(run("birthdayBenefitRecord(profileById.get('SQ'))===birthdayBenefitRecord(profileById.get('TR'))"),true);
assert.match(birthday('PG'),/2026-12-31/);
assert.match(app('2027-01-01T04:00:00Z').run("birthdayBenefit(profileById.get('PG'))"),/活動已截止/);

// Taipei date boundary (UTC+8), including issued-voucher validity and mixed-duration offers.
const birthdayBefore=app('2026-12-31T15:59:59Z').run;
const birthdayAfter=app('2026-12-31T16:00:00Z').run;
for(const id of ['CA','NX','HU','PG']){
 const code='birthdayBenefit(profileById.get('+JSON.stringify(id)+'))';
 assert.match(birthdayBefore(code),/限時活動至 2026-12-31/);
 assert.doesNotMatch(birthdayBefore(code),/class="birthdayBadge birthdayExpired"/);
 assert.match(birthdayAfter(code),/class="birthdayBadge birthdayExpired">活動已截止/);
}
for(const id of ['CA','NX'])assert.match(birthdayAfter('birthdayBenefit(profileById.get('+JSON.stringify(id)+'))'),/已領取的券仍依各券有效期限及條件使用；使用及旅行均限發放後 90 天/);
assert.match(birthdayAfter("birthdayBenefit(profileById.get('HU'))"),/已領取的升艙券仍依各券有效期限及條件使用，領取日起六個月內的航班適用/);
assert.match(birthdayAfter("birthdayBenefit(profileById.get('PG'))"),/次月底入帳；不代表 2027 年搭乘或登錄仍適用/);
const hxBefore=birthdayBefore("birthdayBenefit(profileById.get('HX'))");
const hxAfter=birthdayAfter("birthdayBenefit(profileById.get('HX'))");
assert.match(hxBefore,/class="birthdayBadge">香港出發生日禮遇／定級積分/);
assert.doesNotMatch(hxBefore,/活動已截止/);
assert.match(hxAfter,/class="birthdayBadge">香港出發生日禮遇</);
assert.match(hxAfter,/金鵬會員（2026 年 12 月）（活動已截止）/);
assert.match(hxAfter,/另有金鵬限時生日定級積分（活動已截止）/);
assert.match(hxAfter,/Club Autus/);
assert.doesNotMatch(hxAfter,/class="birthdayBadge birthdayExpired"/);

assert.match(birthday('HU'),/50%[\s\S]*80%[\s\S]*100%/);
assert.match(birthday('HU'),/沒有總上限/);
assert.match(birthday('HX'),/香港時間生日當日/);
assert.match(birthday('HX'),/HU\/CN 生日升艙券不適用 HX/);
assert.match(birthday('3U'),/效期 12 個月/);
assert.match(birthday('VJ'),/500 SkyPoints[\s\S]*1,000 SkyPoints[\s\S]*2,000 SkyPoints[\s\S]*2,500 SkyPoints/);
assert.match(birthday('B7'),/生日加贈飛行哩程僅 BR 航段/);
assert.equal(run("birthdayBenefitRecord(profileById.get('CI'))===birthdayBenefitRecord(profileById.get('AE'))"),true);
assert.equal(run("birthdayBenefitRecord(profileById.get('JL'))===birthdayBenefitRecord(profileById.get('NU'))"),true);
assert.match(birthday('UL'),/1,000 哩/);
assert.match(birthday('BX'),/5 枚迷你章/);
assert.match(birthday('QH'),/500 點[\s\S]*1,000 點[\s\S]*1,500 點/);
assert.match(birthday('A3'),/10% 折扣[\s\S]*1,000 獎勵哩程[\s\S]*2,000 獎勵哩程[\s\S]*3,000 獎勵哩程/);
assert.match(birthday('9G'),/100 獎勵點數[\s\S]*300 獎勵點數[\s\S]*500 獎勵點數/);
assert.match(birthday('FZ'),/勿將 EK 航班權益直接套用 FZ/);
assert.match(birthday('VS'),/2,000 Virgin Points/);
assert.match(birthday('VS'),/非 Tier Points/);
assert.match(birthday('CA'),/CNY 200[\s\S]*CNY 300[\s\S]*90天/);
assert.match(birthday('NX'),/NX 掛碼且澳門航空執飛/);
assert.match(birthday('NX'),/不適用 NX 執飛/);
assert.match(birthday('GJ'),/金卡[\s\S]*生日月積分翻倍/);
assert.match(birthday('GJ'),/不能直接套用生日回饋/);
assert.ok(birthdayLedger.rows.every(r=>r.status!=='pending'));
console.log('PASS birthday audit scope and dated official records');
// Alliance membership grades must refer to the exact active profile ladder.
const tierAudit = Array.from(run('directoryBrands.filter(a=>a.alliance).map(a=>({id:a.id,alliance:a.alliance,cards:tierScheme(a).cards.map(c=>c.name),record:tierAllianceRecord(a),labels:tierScheme(a).cards.map(c=>tierAlliance(a,c.name))}))'));
assert.equal(tierAudit.length,59);
assert.equal(tierAudit.flatMap(a=>a.cards).length,259);
assert.equal(tierAudit.flatMap(a=>a.labels).filter(x=>x&&x!=='無聯盟會籍').length,197);
assert.equal(tierAudit.flatMap(a=>a.labels).filter(x=>x==='無聯盟會籍').length,62);
assert.deepEqual(Object.fromEntries(['star','sky','one'].map(g=>[g,tierAudit.filter(a=>a.alliance===g).length])),{star:25,sky:18,one:16});
for(const a of tierAudit){
  assert.ok(a.record&&a.record.sources.length,a.id+' must have official evidence');
  assert.ok(a.record.sources.every(url=>run('sourceAddress('+JSON.stringify(url)+')')),a.id+' source');
  for(const [name,value] of Object.entries(a.record.tiers)){
    assert.ok(a.cards.includes(name),a.id+' unknown card '+name);
    const allowed={star:['Silver','Gold'],sky:['Elite','Elite Plus'],one:['Ruby','Sapphire','Emerald']}[a.alliance];
    assert.ok(value===null||allowed.includes(value),a.id+' invalid alliance grade');
    assert.equal(a.labels[a.cards.indexOf(name)],value===null?'無聯盟會籍':({star:{Silver:'星空聯盟銀卡',Gold:'星空聯盟金卡'},sky:{Elite:'天合聯盟 · Elite','Elite Plus':'天合聯盟 · Elite Plus'},one:{Ruby:'寰宇一家 · Ruby',Sapphire:'寰宇一家 · Sapphire',Emerald:'寰宇一家 · Emerald'}}[a.alliance][value]));
  }
  for(const name of a.cards.filter(name=>!Object.hasOwn(a.record.tiers,name)))assert.equal(a.labels[a.cards.indexOf(name)],'');
}
for(const id of ['JX','AE','B7','HO']){
 assert.equal(run('tierAlliance(profileById.get('+JSON.stringify(id)+'),"Gold")'),'',id+' cannot inherit an alliance badge merely through a partner or shared programme');
}
assert.deepEqual(Array.from(run("tierScheme(profileById.get('BR')).cards.map(c=>tierAlliance(profileById.get('BR'),c.name))")),['無聯盟會籍','星空聯盟銀卡','星空聯盟金卡','星空聯盟金卡']);
assert.deepEqual(Array.from(run("tierScheme(profileById.get('KE')).cards.map(c=>tierAlliance(profileById.get('KE'),c.name))")),['無聯盟會籍','天合聯盟 · Elite','天合聯盟 · Elite Plus','天合聯盟 · Elite Plus','天合聯盟 · Elite Plus']);
assert.equal(run("tierAlliance(profileById.get('VN'),'Gold')"),'天合聯盟 · Elite');
assert.equal(run("tierAlliance(profileById.get('VN'),'Million Miler')"),'天合聯盟 · Elite Plus');
assert.equal(run("tierAlliance(profileById.get('JL'),'Crystal')"),'寰宇一家 · Ruby');
assert.match(run("tierAllianceRecord(profileById.get('JL')).note"),/JGC Crystal/);
assert.equal(run("tierAlliance(profileById.get('RJ'),'Gold Sparrow')"),'寰宇一家 · Sapphire');
console.log('PASS alliance status mapping for '+tierAudit.length+' active profiles');
// All 259 cards use the exact same source-backed tier resolver, including
// explicitly no-status vs unknown and never inheriting partner status.
for(const a of tierAudit){
 const id=JSON.stringify(a.id);
 for(const name of a.cards){
  const markup=run('allianceBenefitsContent(profileById.get('+id+'),'+JSON.stringify(name)+')');
  const grade=a.record.tiers[name];
  assert.ok(!markup.includes('undefined'),a.id+' '+name);
  if(grade===null){assert.match(markup,/沒有聯盟共通會籍禮遇/);assert.ok(!markup.includes('allianceBenefitGrid'));}
  else if(grade===undefined){assert.match(markup,/尚未確認/);assert.ok(!markup.includes('allianceBenefitGrid'));}
  else{assert.ok(markup.includes('allianceBenefitGrid'));assert.equal((markup.match(/<dt>/g)||[]).length,6);assert.ok(markup.includes(a.labels[a.cards.indexOf(name)]));}
 }
}
assert.equal(run("allianceBenefits(profileById.get('JX'),tierScheme(profileById.get('JX')))"),'');
assert.match(run("allianceBenefitsContent(profileById.get('BR'),'not a known tier')"),/尚未確認/);
assert.match(run("allianceBenefitsContent(profileById.get('BR'),'金卡')"),/20 kg[\s\S]*Gold Track/);
assert.match(run("allianceBenefitsContent(profileById.get('CI'),'翡翠卡')"),/20 kg[\s\S]*同班機/);
assert.match(run("allianceBenefitsContent(profileById.get('JL'),'Sapphire')"),/15 kg[\s\S]*會員號碼/);
assert.match(run('networkLoungePolicies.one.scope'),/會員號碼/);
assert.doesNotMatch(run('networkLoungePolicies.star.scope'),/會員號碼/);
assert.doesNotMatch(run('networkLoungePolicies.sky.scope'),/會員號碼/);
assert.match(run('networkLoungePolicies.star.rows[1][1]'),/2027\/1\/1.*同班機/);
assert.match(run('networkLoungePolicies.star.rows[1][2]'),/1 人.*同班機/);
assert.match(run('networkLoungePolicies.one.scope'),/06:00.*未滿 2 歲.*超過 5 小時/);
assert.equal(run("Object.values(loungeGuide.records).flatMap(r=>r.stations).filter(r=>r.code==='ICN' && r.name==='Star Alliance Lounge' && r.rules?.some(([who,rule])=>who==='國際線頭等艙' && rule.includes('2027/1/1 起限同班機'))).length"),13);
console.log('PASS seven alliance benefit profiles, 259 cards, explicit no-status and unknown');


const rules = Array.from(run('earningRules'));
const operators = new Set(rules.map(r => r.fly));
const programs = new Set(rules.map(r => r.to));
const selected = filter => rules.filter(filter).map(key).sort();

assert.equal(new Set(rules.map(key)).size, rules.length, 'duplicate flight / programme');
assert.ok(rules.length > 0);
for (const r of rules) {
  assert.ok(r.note && r.limit && /^https?:\/\//.test(r.url), key(r));
  if (r.more) assert.ok(r.moreLabel && /^https?:\/\//.test(r.more), key(r));
  assert.deepEqual(search(r.fly + ' → ' + r.to), [key(r)]);
  assert.ok(html().includes(run('esc(' + JSON.stringify(r.url) + ')')), key(r));
}
for (const id of operators) {
  assert.deepEqual(search(id), selected(r => r.fly === id), id);
}
for (const id of programs) {
  const expected = selected(r => r.to === id);
  assert.deepEqual(search('', id), expected, id);
  const labels = run('[creditPrograms["' + id + '"], profileById.get("' + id + '").program.name]');
  assert.ok(html().includes(run('pickerValue(creditPrograms[creditTarget])')), id);
  for (const label of labels) assert.deepEqual(search(label), expected, label);
}
for (const scope of ['跨聯盟', '共用計畫']) {
  const kinds = run('earningRules.map(creditKind)');
  assert.deepEqual(search(scope), selected((_, i) => kinds[i] === scope), scope);
}

// Start in the brand directory with unrelated filters, then enter an exact pair.
run('topic=3; section="star"; sel.value="台灣"; input.value="ga sq"; input.oninput()');
assert.equal(run('creditMode() && findRows().length===1 && findRows()[0].id'), 'GA');
assert.deepEqual(search('GA累積到SQ'), ['GA>SQ']);
assert.deepEqual(search('sq->ga'), ['SQ>GA']);
assert.deepEqual(search('JL KL'), ['JL>AF']); // shared Flying Blue account
assert.deepEqual(search('SQ AS'), ['SQ>AS']);
assert.deepEqual(search('KrisFlyer'), selected(r => r.to === 'SQ'));
for (const r of run('creditExceptions')) {
  for (const args of [[key(r)], [r.fly, r.to]]) {
    assert.deepEqual(search(...args), []);
    assert.ok(html().includes('不適用') && html().includes(r.url), key(r));
  }
}
assert.deepEqual(search('華航', 'B6'), []);
assert.match(html(), /無法累積 TrueBlue/);
assert.deepEqual(search('B6 CI'), []);
assert.match(html(), /尚未收錄/);
assert.doesNotMatch(html(), /不適用/);

// Expiry is inclusive through the end of the stated day in Taipei.
for (const [time, active] of [['15:59:59', true], ['16:00:00', false]]) {
  const next = app('2027-03-27T' + time + 'Z');
  for (const pair of ['NH>PR', 'PR>NH']) {
    assert.deepEqual(next.search(pair), active ? [pair] : []);
  }
}

// Exact operating carrier / account direction, including the PR codeshare
// requirement. Do not apply operating-carrier fares to another marketing code.
assert.deepEqual(search('BI PR'), ['BI>PR']);
assert.match(html(), /限 PR 共掛班號/);
assert.match(html(), /MNL–BWN/);
assert.deepEqual(search('CI PR'), ['CI>PR']);
assert.match(html(), /高雄–馬尼拉/);
assert.deepEqual(search('PR 共掛班號'), selected(r => r.marketing === 'PR'));
assert.deepEqual(search('Mabuhay Miles'), selected(r => r.to === 'PR'));
const marketed = new Set(rules.flatMap(r => [r.marketing, r.alsoMarketing]).filter(Boolean));
for (const id of marketed) {
  const expected = selected(r => r.marketing === id || r.alsoMarketing === id);
  assert.deepEqual(search(id + ' 共掛班號'), expected, id);
  assert.deepEqual(search(id + '共掛班號'), expected, id);
}
assert.deepEqual(search('EY 共掛班號'), ['KU>EY', 'OD>EY']);
assert.match(html(), /限 EY 共掛班號/);
assert.doesNotMatch(html(), /EY 自營/);
assert.deepEqual(search('FM 共掛班號'), ['EY>MU']);
assert.deepEqual(search('MU 共掛班號'), ['EY>MU', 'FM>MU', 'JL>MU', 'QF>MU']);
assert.deepEqual(search('MU EY'), ['MU>EY']);
assert.match(html(), /H 在中國境內線為 25%，國際線為 100%/);
assert.deepEqual(search('EY MU'), ['EY>MU']);
assert.match(html(), /MU 或 FM 共掛班號/);
assert.deepEqual(search('JL MU'), ['JL>MU']);
assert.match(html(), /FM 班號不適用/);
assert.deepEqual(search('PG EY'), []);
assert.deepEqual(search('DE EY'), []);
console.log('PASS', marketed.size, 'marketing airline codes');
assert.deepEqual(search('華航', 'B6'), []);
assert.match(html(), /不適用/);

// Exercise real input events for every prefix. Pasting a full airport code
// alone misses switches caused by two-letter airline IDs such as KU in KUL.
function typeQuery(value) {
  run('input.value=""');
  for (const char of value) run('input.value+=' + JSON.stringify(char) + '; input.oninput()');
}
for (const id of programs) {
  const name = run('profileById.get("' + id + '").program.name');
  run('topic=0; memberView="cross"; choose("all")');
  typeQuery(name);
  assert.ok(run('creditMode()'), name);
  const hits = run('findRows().flatMap(a => creditMatches(a, queryInfo().q))');
  assert.deepEqual(Array.from(hits, key).sort(), selected(r => r.to === id), name);
}
for(const topic of [1,2]){
  run('topic='+topic+'; showMemberBags=false; choose("all")');
  const rows=run('findRows().map(a=>a.id)');
  assert.deepEqual(rows,run('directoryBrands.map(a=>a.id)'));
  assert.doesNotMatch(html(),/undefined|NaN|\[object Object\]/);
  for(const id of rows){
    const panel=run('openAirline("'+id+'"); $("#detailContent").innerHTML');
    assert.match(panel,new RegExp('id="panel'+topic+'" >'),id);
    assert.doesNotMatch(panel,/undefined|NaN|\[object Object\]/,id);
    run('dlg.close()');
  }
}
run('topic=1; showMemberBags=true; choose("all")');
assert.ok(run('findRows().every(a=>memberBagsFor(a.id))'));
assert.ok(run('listedAirlines.every(a=>findRows().includes(a))'));
// Piece grants and totals must retain distinct signs. Per-piece limits belong below
// the matrix in every view, including mixed tiers and waived first-bag fees.
let extraCells=0,totalCells=0,pieceProfiles=0;
for(const id of run('memberBagCarriers.map(a=>a.id)')){
  const b=run('memberBagsFor("'+id+'")');
  const expected=[];
  for(const [tier,...row] of b.rows){
    const cells=row.slice(0,b.columns.length);
    for(const [i,value] of cells.entries()){
      if(/計件/.test(b.columns[i]))assert.doesNotMatch(value,/kg|磅|公斤/,id+' '+tier);
      if(!/^(?:\+|共 )\d+ 件/.test(value))continue;
      assert.match(value,/^(?:\+|共 )\d+ 件$/,id+' '+tier);
      const added=value.startsWith('+');
      if(added)extraCells++;else totalCells++;
      expected.push([added?'added':'total',value]);
    }
    if(b.pieceNote)assert.doesNotMatch(row.slice(b.columns.length).join(' '),/kg|磅|公斤/,id);
  }
  if(expected.length||b.columns.some(c=>/計件/.test(c)))assert.ok(b.pieceNote&&b.sources.length,id);
  if(b.pieceNote)pieceProfiles++;
  for(const view of ['memberBagEntry(a)','bags(a,true)','bags(a,false)','memberBagDetails(a)']){
    const markup=run('(a=>'+view+')(profileById.get("'+id+'"))').replaceAll('&nbsp;',' ');
    const key=id+' '+view;
    assert.equal(markup.split('class="bagFine pieceLimit"').length-1,Number(!!b.pieceNote),key);
    if(b.pieceNote)assert.ok(markup.includes(b.pieceNote),key);
    if(expected.some(([cls])=>cls==='total'))assert.match(markup,/<b>託運行李限重<\/b>/,key);
    const counts=Array.from(markup.matchAll(/class="amount (added|total)">((?:\+|共 )\d+ 件)<\/span>/g),m=>[m[1],m[2]]);
    assert.deepEqual(counts,expected,key);
  }
}
const amountMarkup=(value,note='依艙等')=>run('memberAmount('+JSON.stringify(value)+',null,'+JSON.stringify(note)+')').replaceAll('&nbsp;',' ');
assert.match(amountMarkup('+2 件 × 28 kg'),/>\+2 件<\/span>$/);
assert.match(amountMarkup('+1 件'),/>\+1 件<\/span>$/);
assert.match(amountMarkup('+20 kg'),/>\+20 kg</);
assert.match(amountMarkup('共 3 件 × 32 kg'),/class="amount total">共 3 件<\/span>$/);
assert.match(amountMarkup('共 2 件 × 50 磅'),/>共 2 件<\/span>$/);
assert.match(amountMarkup('共 3 件 × 32 kg',''),/共 3 件.*每件 32 kg/);
assert.match(amountMarkup('共 42 kg'),/>共 42 kg<\/span>$/);
assert.match(amountMarkup('+1 件 × 23 kg',''),/每件 23 kg/);
assert.match(amountMarkup('+1 件',''),/限重待確認/);
assert.match(run('memberBagsFor("BR").pieceNote'),/訂位艙等.*23 kg.*32 kg/);
assert.match(run('memberBagsFor("CI").pieceNote'),/搭乘艙等.*23 kg.*28 kg.*32 kg/);
assert.match(run('memberBagsFor("TG").pieceNote'),/銀卡.*23 kg.*32 kg/);
assert.match(run('memberBagsFor("GA").pieceNote'),/原票每件限重相同/);
assert.match(run('memberBagsFor("QR").pieceNote'),/23 kg.*32 kg/);
assert.match(run('memberBagsFor("IB").pieceNote'),/23 kg.*32 kg.*不適用/);
assert.match(run('memberBagsFor("ME").pieceNote'),/承運航空公司確認/);
assert.equal(run('memberBagsFor("UL").rows.find(r=>r[0]==="Gold")[2]'),'+1 件');
assert.match(run('memberBagsFor("UL").pieceNote'),/Gold、Platinum.*23 kg/);
assert.match(run('memberBagsFor("JL").pieceNote'),/Crystal.*23 kg.*其他.*32 kg/);
assert.match(run('memberBagsFor("AA").pieceNote'),/Gold、Platinum.*23 kg.*Platinum Pro.*32 kg/);
assert.match(run('memberBagsFor("AC").pieceNote'),/25K.*23 kg.*35K.*32 kg/);
assert.match(run('memberBagsFor("WN").pieceNote'),/50 磅/);
assert.match(run('memberBagsFor("CX").carry'),/10 kg.*15 kg/);
assert.equal(run('memberBagsFor("IB").rows[0][1]'),'加重不加件');
const sqBags=run('memberBagsFor("SQ")');
assert.deepEqual(Array.from(sqBags.rows,row=>row[1]),['+10 kg','+20 kg','+20 kg','+25 kg','+30 kg','+25 kg','+30 kg']);
assert.deepEqual(Array.from(sqBags.rows,row=>row[2]),['+1 件','+1 件','+1 件','+2 件','+2 件','+2 件','+2 件']);
assert.match(sqBags.pieceNote,/美加.*經濟艙、優選經濟艙每件 23 kg.*商務艙、頭等艙及套房每件 32 kg/);
assert.doesNotMatch(run('memberBagTable(profileById.get("MH"))'),/pieceLimit|限重待確認/);
assert.doesNotMatch(run('memberBagTable(profileById.get("BT"))'),/pieceLimit|限重待確認/);
console.log('PASS per-piece status allowances', {pieceProfiles,extraCells,totalCells});
for(const [id,pattern] of [['QH',/\+20\s*kg/],['3U',/\+25\s*kg/],['BT',/24\s*kg/]]){
 assert.ok(run('findRows().some(a=>a.id==="'+id+'")'));
 const detail=run('bags(profileById.get("'+id+'"),true)').replaceAll('&nbsp;',' ');
 assert.match(detail,pattern);
 assert.ok(detail.indexOf('會員行李額度')<detail.indexOf('託運行李'));
 assert.doesNotMatch(detail,/undefined|NaN/);
}
for (const [q,id] of [['川航白金卡行李','3U'],['越竹Diamond行李','QH'],['BT VIP行李','BT']]){
 run('topic=1;section="all";sel.value=""');typeQuery(q);
 assert.ok(run('showMemberBags'));
 assert.deepEqual(Array.from(run('findRows().map(a=>a.id)')),[id],q);
}
run('showMemberBags=false');
{
  const picker = code => run('airportPicker("airportFilter", ["TPE","OTP"], '+JSON.stringify(code)+', true)');
  assert.match(picker(''), /<option value="">全部機場<\/option>/);
  assert.match(picker(''), /aria-hidden="true">全部機場<\/span>/);
  assert.ok(run('airportPicker("chooseStation", ["OTP"], "OTP").includes(pickerValue(airportLabel("OTP")))'));
  for (const code of ['TPE','OTP']) {
    const markup = picker(code);
    const label = markup.match(/selected>([^<]+)<\/option>/)[1];
    assert.ok(label.startsWith(code+' · '));
    assert.ok(markup.includes('aria-hidden="true">'+label+'</span>'));
  }
}
assert.ok(run('Object.values(serviceNotes).every(n=>n.summary.length===5&&n.access&&n.bagSources.length&&n.loungeSources.length&&[...n.bagSources,...n.loungeSources].every(([,url])=>new URL(url).protocol==="https:"))'));
assert.ok(run('Object.keys(serviceNotes).every(id=>!["機場另購","航廈限制","入場資格請洽航空公司"].includes(serviceNotes[id].label)||!stationCodes(id).length)'));
assert.match(run('bags(profileById.get("GJ"),false)').replaceAll('&nbsp;',' '),/超級經濟艙各 20 kg，公務艙 40 kg/);
assert.match(run('bags(profileById.get("SL"),false)'),/依電子機票/);
const airports = Array.from(run('airportCodes'));
for (const code of airports) {
  const expected = run('loungeCarriers.filter(a=>stationCodes(a.id).includes("' + code + '")).map(a=>a.id)');
  for (const paste of [true, false]) {
    run('topic=2; section="all"; brandView="live"; sel.value=""; selectedAirport=""');
    if (paste) run('input.value="' + code + '"; input.oninput()');
    else typeQuery(code);
    assert.equal(run('topic'), 2, code);
    assert.equal(run('airport'), code);
    assert.deepEqual(run('findRows().map(a=>a.id)'), expected, code);
  }
}
for (const [q, station, carrier] of [
  ['國航桃園','TPE','CA'],['全日空金浦','GMP','NH'],['名古屋星宇','NGO','JX'],
  ['越捷胡志明市','SGN','VJ'],['新航桃園環亞','TPE','SQ'],['NH JFK','JFK','NH'],
  ['日本航空台灣松山機場', 'TSA', 'JL'], ['日航松山', 'TSA', 'JL'], ['TSA JL', 'TSA', 'JL'],
  ['日航松山聯合貴賓室','TSA','JL'], ['日航日本松山','MYJ','JL'],
  ['JAL TSA', 'TSA', 'JL'], ['日本航空台北松山機場', 'TSA', 'JL'], ['桃園 NU','TPE','NU'],
  ['臺灣桃園國際機場', 'TPE'], ['TPE lounge', 'TPE'], ['桃園機場 長榮', 'TPE', 'BR'],
  ['長榮桃園', 'TPE', 'BR'], ['桃園長榮貴賓室', 'TPE', 'BR'],
  ['台北桃園機場星宇', 'TPE', 'JX'], ['華航成田', 'NRT', 'CI'],
  ['EVA Air TPE', 'TPE', 'BR'], ['TPE China Airlines', 'TPE', 'CI'],
  ['China Airlines TPE', 'TPE', 'CI'], ['JAL HND lounge', 'HND', 'JL'],
  ['BRSHA', 'SHA', 'BR'], ['臺灣桃園國際機場長榮', 'TPE', 'BR'],
  ['東航浦東','PVG','MU'],['上航浦東','PVG','FM'],['越竹河內','HAN','QH'],['川航昆明','KMG','3U'],
  ['QantasLink ASP','ASP','QF'],['ASP Qantas Link','ASP','QF'],['澳航區域航空愛麗斯泉','ASP','QF'],
  ['南航大興','PKX','CZ'], ['國航天府','TFU','CA'], ['廈航福州','FOC','MF'], ['馬航亞庇','BKI','MH'],
  ['海航海口','HAK','HU'], ['汶萊皇家桃園','TPE','BI'], ['國航盛樂','HET','CA'], ['南航長沙','CSX','CZ'],
  ['華航關西','KIX','CI'], ['JX PUS','PUS','JX'], ['JL GMP','GMP','JL'], ['大韓航空濟州','CJU','KE'],
  ['CI TPE', 'TPE', 'CI'], ['HND ANA', 'HND', 'NH'], ['ANA HND', 'HND', 'NH']
]) {
  run('topic=2; section="all"; brandView="live"; sel.value=""; selectedAirport=""');
  typeQuery(q);
  assert.equal(run('airport'), station, q);
  if (carrier) assert.deepEqual(Array.from(run('findRows().map(a=>a.id)')), [carrier], q);
}
// Every indexed station must match in both orders, with or without a space.
const stationChecks = run(`(()=>{
 let count=0;
 for(const a of loungeCarriers)for(const code of stationCodes(a.id)){
  for(const alias of [a.id,a.zh,a.en])for(const q of [alias+code,code+alias,alias+' '+code,code+' '+alias]){
   const match=matchAirport(terms(q));
   if(match.code!==code||match.rest!==terms(alias))throw Error('Station mismatch: '+q);
   count++;
  }
 }
 return count;
})()`);
assert.ok(stationChecks>0);
console.log('PASS',stationChecks,'airline / airport name and code combinations');
run('topic=3; input.value="CEB"; input.oninput()');
assert.equal(run('topic'), 3);
assert.equal(run('findRows()[0].id'), '5J');
// Check the actual membership table and the airport cards, including
// both sides of the eligibility boundary for guest redemptions.
const memberTable = id => run('loungeTable(profileById.get("' + id + '"),"member")');
const roomHTML = (id, code, kind) => run('roomList("' + id + '").filter(r=>r.code==="' + code +
  '"&&(!"' + (kind || '') + '"||r.kind==="' + (kind || '') + '")).map(r=>roomCard(r,"' + id + '")).join("")');
assert.equal((roomHTML('BR','TPE').match(/program=amexeva/g)||[]).length,3);
assert.equal((roomHTML('BR','TPE').match(/program=amexblack/g)||[]).length,4);
// The lounge directory shows passenger instructions, not editorial status notes.
const loungeReview=/待確認|尚未查到|未確認|資格待核|已核對的|查核|未列免費攜伴名額|不預設免費攜伴/;
assert.doesNotMatch(run('JSON.stringify(stationAdvisories)'),loungeReview);
assert.doesNotMatch(run('JSON.stringify(Object.values(serviceNotes).map(n=>[n.label,n.access,n.guest]))'),loungeReview);
assert.doesNotMatch(run('JSON.stringify(loungeGuide.records)'),loungeReview);
const evaTpeCards=run('roomList("BR").filter(r=>r.code==="TPE").map(r=>[r.name,roomCard(r,"BR")])');
for(const [name,markup] of evaTpeCards){
  assert.match(markup,/黑卡不限艙等/);
  assert.match(markup,/使用至 2027\/2\/28 為止/);
  assert.equal(markup.includes('升等票及哩程兌換票不適用'),name==='The Garden');
  assert.equal(markup.includes('憑會籍入場，不限艙等及票價產品'),name==='The Garden');
  assert.equal(markup.includes('2021-01-01-americanexpress-promotion-card.html'),name==='The Garden');
  assert.equal(markup.includes('program=amexeva'),name!=='The Infinity');
}
assert.match(roomHTML('BR','KHH'),/program=amexeva/);
for(const code of ['TPE','KHH'])assert.match(roomHTML('BR',code),/不提供登機廣播.*20 分鐘/);
assert.doesNotMatch(roomHTML('BR','BKK'),/program=amexeva/);
assert.match(roomHTML('DL','HND'),/program=amex&amp;terminal=T3/);
assert.doesNotMatch(roomHTML('DL','JFK'),/program=amex/);
for (const id of ['CI', 'BR', 'PG', 'OS', 'GA', 'WY']) {
  const table = memberTable(id);
  assert.ok(table.length);
  assert.doesNotMatch(table, /undefined|NaN|\[object Object\]/);
}
assert.match(memberTable('CI'), /10,000 哩/);
for (const code of ['TPE','KHH','NRT','BKK','SFO']) {
  const card = roomHTML('CI', code, '自營');
  assert.match(card, /5,000 哩/);
  assert.match(card, /10,000 哩/);
  assert.match(card, /未滿 2 歲/);
}
assert.doesNotMatch(roomHTML('CI','SFO','夥伴')+roomHTML('CI','HND'), /10,000 哩/);
for(const id of ['JL','NH']){
  const card=roomHTML(id,'TSA');
  assert.match(card,/航空公司聯合貴賓室/);
  assert.match(card,/Plaza Premium Lounge/);
  assert.match(card,/管制區 3 樓/);
  assert.match(card,/tsa.gov.tw/);
}
// A notice alone must never be counted as an invitation to a named lounge.
for(const [id,code,title] of [
 ['PR','GES','Mabuhay Lounge 暫停開放'],['MH','CAN','馬航廣州航班使用 T2'],
 ['6E','LHR','Stretch+ 票價含入場'],['BT','AMS','暫停提供貴賓室'],['VJ','HIJ','整修暫停開放'],['VJ','DEL','報到航廈與入場邀請'],['VJ','KIX','國際線貴賓室位置'],
 ['5J','TPE','機場另購'],['VJ','TPE','報到時詢問指定館別'],['VJ','TNN','未提供貴賓室'],
 ['SQ','CNS','永久關閉'],['QF','HBA','整修暫停開放'],
 ['VJ','BNE','整修暫停開放'],['PR','BNE','整修暫停開放'],
 ['NZ','HBA','整修暫停開放'],['SQ','DRW','暫停提供貴賓室'],
 ['FR','DUB','機場另購'],['RF','CJJ','入場資格請洽航空公司'],['GJ','HGH','入場券與攜伴']
]){
 run('topic=2; section="all"; sel.value=""; selectedAirport=""');
 typeQuery(id+' '+code);
 assert.equal(run('findRows().length'),0,id+' '+code);
 assert.ok(html().includes(title)&&!html().includes('class="empty"'),id+' '+code);
 assert.ok(run('stationView("'+id+'","'+code+'")').includes(title));
}
// Scoot is not a general lounge-access carrier, but the official Solitaire PPS exception is real.
assert.match(roomHTML('TR','SIN'), /Solitaire PPS Club.*同班/);
assert.match(run('stationView("TR","SIN")'), /機場另購/);
assert.match(roomHTML('D7','KUL'), /機場櫃檯升等不適用/);
assert.match(roomHTML('D7','KUL'), /L8 登機門旁/);
assert.ok(run('Object.entries(stationAdvisories).every(([id,notices])=>loungeCarriers.some(a=>a.id===id)&&Object.entries(notices).every(([c,n])=>airportCodes.includes(c)&&n.links.length&&n.links.every(i=>new URL(loungeRefs[i][1]).protocol==="https:")))'));
for(const query of ['新航桃園銀刃貴賓室','SQ TPE SilverKris Lounge','桃園銀刃']){
 run('topic=2; section="all"; sel.value=""; selectedAirport=""');
 typeQuery(query);
 assert.equal(run('airport'),'TPE',query);
 assert.equal(run('findRows().length'),0,query);
 assert.match(html(),/銀刃貴賓室已於 2026 年 11 月 1 日結束營運/);
}
assert.match(run('airportBody("SQ","TPE")'),/銀刃貴賓室已於.*環亞機場貴賓室 A 區.*環亞機場貴賓室 A1 區/);
assert.doesNotMatch(roomHTML('SQ','TPE'),/SilverKris Lounge 頭等艙區/);
assert.match(roomHTML('SQ','SIN'),/T2、T3 各有一館/);
assert.match(roomHTML('NH','GMP'),/Korean Air Lounge B.*34 號登機門.*4 樓/);
assert.match(roomHTML('NH','JFK'),/Aer Lingus Lounge.*HORIZONS T6 LOUNGE/);
assert.match(roomHTML('NH','DEL'),/Encalm Privé Lounge.*Air India Maharaja Lounge/);
assert.match(run('stationView("NH","DEL")'),/豪華經濟艙單憑機票僅適用 Encalm Privé/);
assert.match(roomHTML('QF','EMD'),/Regional Lounge/);
assert.match(run('stationView("QF","EMD")'),/已恢復營業/);
assert.match(roomHTML('NH','SFO'),/Basic.*NH107/);
assert.match(roomHTML('VJ','SGN'),/Le Saigonnais.*國內線.*Apricot.*國際線/);
assert.match(roomHTML('VJ','HAN'),/T1 · 國內線.*T2 · 國際線/);
assert.match(roomHTML('QH','HAN'),/First Lounge.*Diamond.*同入場/);
assert.match(roomHTML('QH','SGN','付費'),/The SENS.*1 位未滿 5 歲.*SH Premium.*2 位未滿 5 歲/);
assert.match(roomHTML('3U','KMG'),/V7.*停止哩程兌換.*同班旅客/);
assert.match(roomHTML('BT','RIX'),/Primeclass.*VIP 卡/);
assert.match(roomHTML('FM','SHA'),/21 公尺層.*僅本人/);
for(const id of ['MU','FM'])assert.match(roomHTML(id,'PVG'),/35 號.*36 號.*101 號.*137 號.*119 號/);
assert.match(roomHTML('CA','TPE'),/D4 登機門對面/);
assert.ok(run('stationCodes("SC").includes("HND")&&stationCodes("HO").includes("HND")'));
for(const id of ['CA','MU','CI','VJ']){
 assert.equal(roomHTML(id,'HIJ'),'');
 assert.match(run('stationInfo("'+id+'","HIJ","2027-02-28").title'),/暫停開放/);
 assert.match(run('stationInfo("'+id+'","HIJ","2027-03-01").title'),/整修後入場安排/);
}
assert.match(run('airportBody("CX","HKG")'),/寰宇堂商務館暫停開放/);
assert.match(roomHTML('JL','TPE'),/第二航廈.*4 樓/);
assert.match(roomHTML('SQ','NRT'),/SQ637 僅限第 5 衛星廊/);
assert.match(roomHTML('SQ','KIX'),/KIX Lounge Premium.*Solitaire PPS Club.*KIX Lounge Kansai/);
assert.match(roomHTML('NZ','TPE'),/兒童計入攜伴名額/);
for(const [date,temporary] of [['2026-10-11T15:59:59Z',false],['2026-10-11T16:00:00Z',true],
 ['2026-12-21T15:59:59Z',true],['2026-12-21T16:00:00Z',true],
 ['2027-02-28T15:59:59Z',true],['2027-02-28T16:00:00Z',false]]){
 const test=app(date);
 for(const id of ['BR','SQ','VJ','CI','JX']){
  const view=test.run('airportBody("'+id+'","CEB")');
  assert.equal(view.includes('14、15 號登機門'),temporary,date);
  const before=date<'2026-10-11T16:00:00Z';
  assert.equal(view.includes('20 號登機門'),before,date);
  assert.equal(view.includes('預計整修至 2027 年 2 月'),temporary,date);
  assert.equal(view.includes('整修後的開放位置'),!temporary&&!before,date);
  if(id==='SQ')assert.equal(view.includes('安檢後、證照查驗前'),before,date);
 }
}
assert.match(roomHTML('JL','TSA'),/經濟艙 Flex Y/);
assert.match(roomHTML('JL','TSA'),/JMB Crystal.*單憑此會籍無法入場/);
assert.doesNotMatch(roomHTML('JL','TSA'),/櫻花貴賓室|梅苑|第 2、3 位/);
assert.doesNotMatch(roomHTML('JL','MYJ'),/環亞機場貴賓室|聯合貴賓室/);
assert.match(roomHTML('NU','TPE'),/當日在機場升等不適用/);
assert.match(roomHTML('9G','TPE'),/付費/);
assert.match(memberTable('BR'), /5,000 哩/);
for (const code of ['TPE','KHH','BKK']) {
  const card = roomHTML('BR', code, '自營');
  assert.match(card, /5,000 哩/);
  assert.equal(card.includes('04:30'),code==='TPE');
}
for (const code of ['CGK','DPS']) {
  assert.match(roomHTML('GA',code), /國內線/);
  assert.match(roomHTML('GA',code), /4 小時/);
}
assert.match(memberTable('GA'), /新加坡/);
assert.match(memberTable('GA'), /國內線/);
assert.match(roomHTML('PG','BKK'), /Premier Plus/);
assert.match(roomHTML('PG','USM'), /未滿 2 歲/);
assert.ok(run('roomList("PG").filter(r=>r.name.startsWith("Boutique")).every(r=>!roomCard(r,"PG").includes("Premier Plus"))'));
assert.match(roomHTML('WY','BKK'), /藍寶石/);
assert.match(memberTable('OS'), /一人一券/);
assert.match(roomHTML('OS','VIE'), /一人一券/);
assert.match(roomHTML('OS','VIE'), /Austrian Senator Lounge/);
assert.match(roomHTML('OS','VIE'), /Austrian HON Circle Lounge/);
assert.ok(run('loungeCarriers.every(a=>roomList(a.id).every(r=>r.links.length && r.links.every(i=>loungeRefs[i]?.[1]?.startsWith("http"))))'));
const lounges = run('loungeCarriers.flatMap(a => roomList(a.id).map(room => roomCard(room, a.id)))');
for (const room of lounges) assert.doesNotMatch(room, /undefined|NaN|\[object Object\]/);
for (const [time, active] of [['15:59:59', true], ['16:00:00', false]]) {
  const next = app('2026-12-31T' + time + 'Z');
  const table = next.run('loungeTable(profileById.get("7C"),"member")');
  assert.equal(table.includes('THE LOUNGE 合作使用券'), active);
  assert.equal(table.includes('續約'), !active);
}
console.log('PASS', airports.length, 'airports (paste and typing),', lounges.length, 'lounge listings');

// Exercise the profile renderer for service, directory and historical entries.
run('topic=0; memberView="program"; choose("all")');
for (const id of run('profileById.keys()')) {
  run('openAirline(' + JSON.stringify(id) + ')');
  assert.ok(run('dlg.open && $("#detailContent").innerHTML.length > 0'), id);
  run('dlg.close()');
}
console.log('PASS', rules.length, 'directions,', operators.size, 'operators,',
  programs.size, 'programmes,', run('profileById.size'), 'profiles');

// Cabin comparison should use the ticket, not lounge text, upgrades or elite bonuses.
{
  const {run, html} = app();
  const ids = Array.from(run('bagCarriers.map(a=>a.id)'));
  const entries = run('cabinBags');
  const totals = {};
  run("topic=1;showMemberBags=false;choose('all')");
  assert.equal(run('findRows().length'), ids.length);
  for (const [id, cabins] of Object.entries(entries)) {
    assert.ok(ids.includes(id), id);
    const detail = run('bags(profileById.get(' + JSON.stringify(id) + '))');
    assert.match(detail, /class="bagSection cabinComparison"/);
    assert.doesNotMatch(detail, /undefined|NaN|\[object Object\]/);
    assert.ok(run('cabinBagSources['+JSON.stringify(id)+']?.every(([name,url])=>name && sourceAddress(url)) ?? true'));
    for (const [key, row] of Object.entries(cabins)) {
      assert.ok(['premium','business','first','special'].includes(key), id);
      assert.ok(row.length >= 3 && row.length <= 4 && row.every(v=>typeof v==='string' && v.trim()), id);
      totals[key] = (totals[key] || 0) + 1;
      for (const value of row.slice(1,3)) assert.ok(detail.includes(run('bagText('+JSON.stringify(value)+')')), id);
    }
  }
  for (const [cabin, count] of Object.entries(totals)) {
    run('selectedCabin='+JSON.stringify(cabin)+';render()');
    const selected = Array.from(run('findRows().map(a=>a.id)'));
    assert.equal(selected.length, count, cabin);
    assert.equal((html().match(/<tr data-code=/g)||[]).length, count, cabin);
    for (const id of selected) {
      const row = html().split('<tr data-code="'+id+'">')[1].split('</tr>')[0];
      for (const value of entries[id][cabin].slice(1,3)) assert.ok(row.includes(run('bagText('+JSON.stringify(value)+')')), id);
    }
  }
  for (const [q, id, expected] of [['國泰商務艙行李','CX','2 × 32 kg'],['全日空豪經艙','NH','2 × 23 kg'],
      ['CI 豪經','CI','2 × 28 kg'],['SQ business class','SQ','40 kg'],['JX 頭等艙','JX','3 × 32 kg'],
      ['HX 商務艙','HX','15 kg'],['南航豪經艙','CZ','1 × 32 kg'],['9G 商務艙','9G','2 × 23 kg']]) {
    run('input.value='+JSON.stringify(q)+';input.oninput()');
    assert.deepEqual(Array.from(run('findRows().map(a=>a.id)')), [id], q);
    assert.ok(html().replaceAll('&nbsp;',' ').includes(expected), q);
  }
  run("input.value='IT 豪經艙';input.oninput()");
  assert.equal(run('findRows().length'), 0);
  assert.match(html(), /查看代表票價/);
  run("input.value='';showMemberBags=true;render()");
  assert.equal(run('findRows().length'), run('memberBagCarriers.length'));
  assert.doesNotMatch(html(), /class="cabinFilter"/);
  console.log('PASS', ids.length, 'ticket profiles,', Object.keys(entries).length, 'with cabin comparisons', totals);
}

// Check the airline cards as rendered, including access and guest tables.
assert.match(roomHTML('BR','VIE'),/非申根 G 區 3 樓.*奧航服務中心/);
assert.match(roomHTML('NH','VIE'),/G 區 3 樓/);
assert.match(roomHTML('BR','MUC'),/H24.*L11/);
assert.match(roomHTML('BR','LHR'),/B46.*B36/);
assert.match(roomHTML('NZ','LHR'),/My Lounge.*原 Club Aspire.*舊金山.*NZ 班號.*洛杉磯.*銜接紐航自營/);
assert.match(roomHTML('NZ','LHR'),/Lounge D/);
assert.match(roomHTML('VS','LHR'),/Clubhouse.*Revivals Lounge.*No1 Lounge/);
assert.match(roomHTML('KL','AMS'),/Crown Lounge 25.*Crown Lounge 52/);
assert.match(roomHTML('AF','CDG'),/T2E K.*T2E L.*T2E M.*17:00.*T2F.*T2G/);
assert.match(roomHTML('BA','LHR'),/Concorde Room.*Galleries First.*T5A 北側.*T5A 南側.*T5B/);
assert.match(roomHTML('AY','HEL'),/Platinum Wing.*52 號.*Platinum Corner.*21 號/);
assert.match(roomHTML('SK','ARN'),/E1.*F26/);
assert.match(roomHTML('LH','MUC'),/G21.*H21.*K11.*L11/);
assert.match(roomHTML('LX','ZRH'),/SWISS Arrival Lounge.*06:00–13:00/);
console.log('PASS Europe carrier-specific lounge cards');

// Contract invitations and ordinary card access have different scopes.
assert.match(roomHTML('BR','YYZ'),/D 安檢站.*10–15 分鐘/);
assert.match(roomHTML('BR','LAX'),/長榮鑽石卡.*1 位同班機/);
assert.match(roomHTML('BR','SEA'),/長榮鑽石卡.*2 位同班機/);
for(const airport of ['LAX','SFO','SEA','ONT'])assert.match(roomHTML('JX',airport),/AA／JX.*暫不適用/);
assert.match(roomHTML('AC','YYZ'),/HON Circle.*阿聯酋/);
assert.doesNotMatch(roomHTML('AC','YVR'),/阿聯酋/);
assert.match(roomHTML('AC','YUL'),/73 號.*52 號/);
assert.match(roomHTML('WS','YYC'),/赴美線無法前往.*5 名直系親屬/);
assert.match(roomHTML('AA','DCA'),/D36 館整修暫停開放/);
assert.match(roomHTML('AA','JFK'),/Chelsea Lounge.*Greenwich Lounge.*Admirals Club/);
assert.match(roomHTML('UA','IAD'),/C18 附近.*C17 附近.*E14、E16/);
assert.match(roomHTML('DL','BOS'),/不接受法航、荷航商務艙/);
for(const [id,airport,count] of [['AC','YYZ',6],['DL','SEA',3],['DL','ATL',8],['AS','SEA',3],['AA','DFW',5],['AA','PHX',3],['UA','IAD',5]]){
 assert.equal(run('roomList("'+id+'").filter(r=>r.code==="'+airport+'").length'),count,id+' '+airport);
}
console.log('PASS North American contract access, guest rules and separate concourses');

// Check distinct access rules even when the operating lounge is shared.
for(const [id,airport,count] of [['AV','BOG',4],['AV','MDE',2],['CM','PTY',2],['TK','PTY',2],['G3','GRU',2],['G3','GIG',2],['LA','SCL',3],['LA','LIM',2],['DL','LIM',2]]){
 assert.equal(run('roomList("'+id+'").filter(r=>r.code==="'+airport+'").length'),count,id+' '+airport);
}
assert.match(roomHTML('LA','SCL'),/Signature Lounge.*Premium Lounge.*WorldMember Lounge.*附卡不適用/);
assert.match(roomHTML('LA','LIM'),/04:30.*Premium Economy/);
assert.doesNotMatch(roomHTML('LA','LIM'),/WorldMember/);
assert.match(roomHTML('DL','SCL'),/Delta One.*Gold Medallion/);
assert.match(roomHTML('AV','BOG'),/D1、D2.*國際線.*INSIGNIA/);
assert.match(roomHTML('AV','MDE'),/3 號門.*Diamond/);
assert.match(roomHTML('AV','UIO'),/A11/);
assert.match(roomHTML('CM','PTY'),/擇一.*208 號/);
assert.match(roomHTML('CM','SDQ'),/B4.*不適用/);
assert.match(roomHTML('TK','PTY'),/21:30.*21:00/);
assert.match(roomHTML('G3','GRU'),/東側.*Magno.*西側/);
assert.match(roomHTML('G3','GIG'),/B36、B37/);
assert.match(roomHTML('AR','EZE'),/Oro.*40 美元/);
assert.match(roomHTML('AA','EZE'),/Iberia VIP Lounge/);
assert.match(roomHTML('IB','EZE'),/Admirals Club/);
assert.match(roomHTML('QR','GRU'),/QR774/);
assert.match(roomHTML('QF','SCL'),/起飛前 3 小時/);
console.log('PASS Latin American and Caribbean airport and carrier eligibility');

// African hubs use distinct arrival, departure, cabin and paid guest policies.
for(const [id,airport,count] of [['SA','JNB',5],['SA','CPT',2],['4Z','JNB',2],['MS','CAI',6],['KQ','NBO',4],['ET','ADD',4],['AT','CMN',2],['TK','ALG',2],['TK','DSS',3]]){
 assert.equal(run('roomList("'+id+'").filter(r=>r.code==="'+airport+'").length'),count,id+' '+airport);
}
assert.match(roomHTML('SA','JNB'),/國際抵達館.*04:30–12:30.*自營國際線抵達.*單憑星空聯盟金卡無法使用/);
assert.match(roomHTML('4Z','JNB'),/SLOW International.*登機前 90 分鐘.*國內線.*17:30/);
assert.match(roomHTML('SQ','CPT'),/A3.*Icons/);
assert.match(roomHTML('MS','CAI'),/Alioth.*Almeisan.*F10.*Elteir.*國內線.*Loloa/);
assert.match(roomHTML('ET','ADD'),/續程經濟艙.*5 小時.*Silver/);
assert.match(roomHTML('KQ','NBO'),/Pride.*Simba.*Asante.*Msafiri.*T1D.*25 美元/);
assert.match(roomHTML('KL','NBO','付費'),/購券.*40 美元/);
assert.match(roomHTML('MK','MRU'),/4 小時.*55 歐元.*3 小時/);
assert.match(roomHTML('EK','CAI'),/Special.*不開放付費/);
assert.match(roomHTML('VS','JNB'),/Upper Class.*同班機/);
assert.match(roomHTML('AT','AGA'),/國內線/);
assert.match(roomHTML('TP','CMN'),/銀卡不適用/);
assert.match(roomHTML('TK','JNB'),/07:00–23:30/);
assert.match(roomHTML('HU','CAI'),/3E.*指廊/);
console.log('PASS African lounge locations, transfers, guest access and airline hours');

// Oceania: terminal-specific permissions and closures must survive filtering.
for(const [id,airport,count] of [['QF','SYD',4],['QF','MEL',4],['QF','PER',4],['QF','BNE',3],['QF','ADL',2],['QF','HBA',0],['QF','EMD',1],['SQ','CNS',0],['SQ','WSI',1],['NZ','AKL',4],['NZ','CHC',3],['NZ','WLG',2],['NZ','ZQN',1],['VA','BNE',2],['FJ','NAN',1],['CX','MEL',2]]){
 assert.equal(run('roomList("'+id+'").filter(r=>r.code==="'+airport+'").length'),count,id+' '+airport);
}
assert.match(run('stationInfo("SQ","CNS").title'),/永久關閉/);
for(const id of ['VJ','PR']){
 assert.equal(run('roomList("'+id+'").filter(r=>r.code==="BNE").length'),0);
 assert.match(run('stationInfo("'+id+'","BNE","2027-01-20").text'),/1 月 20 日|2027\/01\/20|2027\/1\/20/);
 assert.match(run('stationInfo("'+id+'","BNE","2027-01-21").title'),/整修後安排/);
}
assert.match(roomHTML('QF','SYD'),/Qantas Club.*國內線 T3.*Qantas Domestic Business Lounge.*藍寶石.*Qantas Sydney International Lounge.*Qantas First Lounge/);
assert.match(roomHTML('NZ','CHC'),/Regional Express.*不接受攜伴/);
assert.match(roomHTML('NZ','IVC'),/09:30–10:00/);
assert.match(roomHTML('VA','BNE'),/落地後 60 分鐘/);
assert.match(roomHTML('UA','GUM'),/04:30–16:45/);
assert.match(roomHTML('TN','PPT'),/6,000 太平洋法郎/);
assert.match(roomHTML('BR','BNE'),/19:30–翌日 01:00.*20:30–23:30/);
console.log('PASS Oceania lounge locations, guest rules, opening hours and closures');

// Carrier-specific invitations remain separate from card-network entry.
for(const [id,code,n] of [['QR','DOH',14],['EK','DXB',3],['EY','AUH',2],['TK','IST',4],['WY','MCT',3],['MH','KUL',3],['AI','DEL',3],['AI','BLR',2],['SV','JED',2]]){
  assert.equal(run('roomList("'+id+'").filter(r=>r.code==="'+code+'").length'),n,id+' '+code);
}
assert.match(roomHTML('EK','DXB'),/Special.*C 指廊頭等艙館暫停開放.*B 指廊/);
assert.match(roomHTML('EK','DXB'),/Emirates Lounge（C9）/);
assert.match(roomHTML('QR','DOH'),/Al Mourjan Business Lounge South.*Lite.*洽購南館/);
assert.match(roomHTML('QR','DOH'),/The Garden.*Lite 不適用本館/);
assert.match(roomHTML('QR','DOH'),/Silver Lounge South.*B1.*銀卡限本人/);
assert.match(roomHTML('EY','AUH'),/Comfort、Deluxe.*Value.*另付費.*金卡.*同筆訂位/);
assert.match(run('airportBody("EY","AUH")'),/預先通關貴賓室暫停開放/);
assert.match(roomHTML('WY','MCT'),/國內線經濟艙不適用.*兩段均由阿曼航空執飛.*Business Studio Lounge/);
assert.match(roomHTML('TK','IST'),/國內線.*G6、G7.*Classic Plus/);
assert.match(roomHTML('NH','IST'),/E1.*C1.*A6/);
assert.match(roomHTML('RJ','AMM'),/起飛前 6 小時.*1,500 哩.*起飛前 3 小時/);
assert.match(roomHTML('GF','BAH'),/The Pearl Lounge.*金卡.*1 人.*黑卡.*2 人/);
assert.match(roomHTML('MH','KUL'),/Domestic Golden Lounge.*05:00–23:59.*轉機/);
assert.match(roomHTML('AI','BLR'),/國內線安檢後 4 樓.*國際線出境及安檢後 3 樓/);
assert.match(roomHTML('SQ','SIN'),/淋浴間和育嬰室僅設於 T3.*酷航航班不適用/);
console.log('PASS Asia and Middle East airline lounges, guest rules and alternatives during closures');

// Invitations can differ by flight, ticket and lounge even at the same terminal.
const roomByName=(id,code,part)=>run(`(()=>{
 const entries=roomList("${id}").filter(r=>r.code==="${code}"&&r.name.includes("${part}"));
 if(entries.length!==1)throw Error("Expected one ${id} ${code} ${part}");
 return roomCard(entries[0],"${id}");
})()`);
for(const [id,code,n] of [
 ['CI','HND',3],['CI','KIX',2],['CI','BKK',2],['CI','HAN',4],['CI','NGO',3],['CI','SZX',4],
 ['BR','NRT',3],['BR','PVG',2],['BR','DAD',2],['BR','SHA',2],['BR','PUS',2],['BR','SZX',2],
 ['JX','HAN',4],['JX','BKK',4],['JL','HAN',3],['JL','CGK',2],['KE','GMP',2],['KE','PUS',2]
])assert.equal(run('roomList("'+id+'").filter(r=>r.code==="'+code+'").length'),n,id+' '+code);
assert.match(roomByName('CI','KIX','Premium'),/晶鑽卡.*Paragon/);
assert.doesNotMatch(roomByName('CI','KIX','Premium'),/華夏金卡|翡翠卡/);
assert.match(roomByName('CI','HND','Delta'),/限 CI221.*CI223 請依邀請/);
assert.match(roomByName('CI','HND','TIAT'),/CI221、CI223/);
assert.match(roomByName('CI','BKK','Air France'),/CI838.*不受理華航哩程折抵/);
assert.doesNotMatch(roomByName('CI','BKK','Air France'),/5,000 哩|10,000 哩/);
assert.match(roomByName('CI','SZX','③'),/CI586 暫不使用/);
assert.match(roomByName('CI','NGO','KAL'),/Elite Plus/);
assert.match(roomByName('CI','ICN','Prestige'),/T2.*253/);
for(const [id,code,expected] of [['CI','KMJ',/不適用天合聯盟/],['CI','KOJ',/不適用天合聯盟/],['JX','SHI',/未設貴賓室/]]){
 assert.equal(roomHTML(id,code),'');
 assert.match(run('airportBody("'+id+'","'+code+'")'),expected);
}
assert.match(roomByName('BR','PVG','77'),/持豪經艙機票的長榮銀卡/);
assert.match(roomByName('BR','PVG','71'),/商務艙旅客或星空聯盟金卡/);
assert.doesNotMatch(run('airportBody("BR","PVG")'),/電子憑證確認升等/);
assert.match(roomByName('BR','KUL','Global'),/非航班作業時段.*收費/);
assert.match(roomByName('BR','PUS','Air Busan'),/左轉.*3 樓/);
assert.match(roomByName('BR','PUS','Sky Hub'),/右轉.*3 號/);
for(const id of ['UA','BR','SQ'])assert.match(roomByName(id,'NRT','United Club'),/31 號.*未滿 20 歲/);
assert.match(roomByName('JX','KUL','Global'),/3 小時.*沒有登機廣播/);
assert.match(roomByName('JX','BKK','SAT-1'),/4 樓/);
assert.match(roomByName('JX','PUS','Korean Air'),/商務艙/);
assert.match(roomByName('JX','CGK','Plaza Premium First'),/6 號登機門/);
assert.match(roomByName('JL','CGK','Garuda'),/Flex Y.*單憑票種不適用本館.*Saphire/);
assert.match(roomByName('JL','CGK','Saphire'),/Flex Y.*機場當日升等豪經艙不適用/);
assert.match(roomHTML('JL','GMP'),/4 樓.*Flex Y.*單憑票種不適用/);
assert.match(roomHTML('JL','MNL'),/First Meridian Lounge.*T3/);
assert.match(roomHTML('JL','KUL'),/不適用 Platinum/);
for(const id of ['JL','JX']){
 assert.match(roomByName(id,'HAN','Noi 2'),/東翼.*21、22/);
 assert.match(roomByName(id,'HAN','Noi 3'),/西翼.*37/);
}
for(const code of ['GMP','PUS']){
 const domestic=roomByName('KE',code,'國內線');
 assert.match(domestic,/2,000 哩/);
 assert.doesNotMatch(domestic,/Elite Plus|4,000 哩/);
 assert.match(roomByName('KE',code,'國際線'),/Elite Plus.*4,000 哩/);
}
assert.match(roomHTML('KE','CJU'),/國內線每人 2,000 哩.*國際線每人 4,000 哩/);
console.log('PASS Asian partner lounge invitations, operating airlines, flight exceptions and guest limits');
for(const [id,code] of [['JX','SHI'],['CI','KMJ'],['CI','KOJ'],['CI','HIJ'],['VJ','HIJ']]){
 const panel=run('stationView("'+id+'","'+code+'")');
 assert.ok(panel.includes('<div id="lounge-airports" ><div id="airportContent">'));
 assert.ok(panel.includes('value="'+code+'" selected'));
 assert.equal((panel.match(/class="stationNotice"/g)||[]).length,1);
 assert.doesNotMatch(panel,/class="roomCard"/);
}

// A shared link should reopen the current lounge, not the previous search.
{
 const {run}=app();
 run(`Object.assign(location,{protocol:'https:',pathname:'/atlas/',hash:'#guide'});
   globalThis.history={replaceState(_state,_title,url){this.last=url}};
   topic=2;airport='PVG';dlg.open=true;$('#panel2').hidden=false;
   $('#lounge-airports').hidden=false;$('#chooseStation').value='HND';
   attachStations('CI','HND')`);
 assert.equal(run('history.last'),'/atlas/?topic=lounge&airline=CI&airport=HND#guide');
 assert.equal(run(`$('#chooseStation').value='KMJ';syncLoungeLink();history.last`),
  '/atlas/?topic=lounge&airline=CI&airport=KMJ#guide');
 assert.equal(run(`$('#lounge-airports').hidden=true;syncLoungeLink();history.last`),
  '/atlas/?topic=lounge&airline=CI#guide');
 assert.equal(run('dlg.open=false;syncLoungeLink();history.last'),'/atlas/?topic=lounge&airport=PVG#guide');
 assert.equal(run(`cardView=true;loungeUrl({airport:'BKK',program:'pp',terminal:'SAT-1',airline:'CI'});syncLoungeLink();history.last`),
  '/atlas/?topic=lounge&view=cards&airport=BKK&program=pp&terminal=SAT-1#guide');
 console.log('PASS lounge links follow the open airline and station, preserving directory and card filters');
}

// Keep arrivals, cabin-only rooms and member lounges distinct at a shared airport.
for(const [id,code,n] of [
 ['CA','PEK',11],['CA','TFU',2],['CZ','PKX',4],['MF','FOC',2],['HU','PEK',3],['HU','HAK',2],
 ['MU','SHA',6],['FM','SHA',2],['VN','SGN',3],['PR','MNL',3],['PR','CEB',2],['MH','NRT',2]
])assert.equal(run('roomList("'+id+'").filter(r=>r.code==="'+code+'").length'),n,id+' '+code);
assert.match(roomByName('CA','PEK','國際抵達'),/行李提領.*國航實際承運/);
assert.doesNotMatch(roomByName('CA','PEK','國際抵達')+roomByName('CA','PEK','國際頭等'),/3,000 公里|鳳凰知音銀卡/);
assert.match(roomByName('CA','TFU','國內線頭等'),/2 樓/);
assert.match(roomByName('CA','TFU','紫宸國內線貴賓室'),/4 樓.*3,000 公里/);
assert.match(roomByName('CZ','CSX','V2'),/1 位同班旅客/);
assert.match(roomByName('MF','FOC','國際'),/T2.*120 公尺/);
assert.doesNotMatch(roomHTML('MF','FOC'),/31 號登機門/);
assert.match(roomByName('HU','HAK','金鵬閣'),/47 號.*銀卡/);
assert.match(roomByName('VN','SGN','Premier'),/13 號.*百萬哩.*3 位/);
assert.match(roomByName('VN','SGN','Lotus Lounge（國內線）'),/10 號/);
assert.match(roomHTML('BI','SIN'),/Ambassador Transit/);
assert.match(roomByName('PR','MNL','北翼'),/Million Miler.*Premier Elite/);
assert.doesNotMatch(roomByName('PR','MNL','北翼'),/Comfort Class/);
assert.match(roomByName('PR','MNL','南翼'),/Elite.*Comfort Class/);
assert.match(roomByName('PR','MNL','南翼'),/PHP 1,750/);
assert.doesNotMatch(roomByName('PR','MNL','南翼'),/<th scope="row">(?:Premier Elite|Million Miler)/);
assert.match(roomByName('MH','NRT','Sakura'),/3 樓.*藍寶石/);
assert.match(roomByName('MH','NRT','First Class'),/4 樓.*綠寶石/);
for(const [time,current,old] of [
 ['2026-12-31T15:59:59Z','PAGSS Lounge','First Meridian Lounge'],
 ['2026-12-31T16:00:00Z','First Meridian Lounge','PAGSS Lounge']
]){
 const {run}=app(time);
 const room='roomList("BI").find(r=>r.code==="MNL")';
 assert.equal(run(room+'.name'),current);
 assert.equal(run('roomTerms('+room+').includes(terms("'+old+'"))'),false);
 assert.equal(run('roomTerms('+room+').includes(terms("'+current+'"))'),true);
 const panel=run('airportBody("BI","MNL")');
 if(current.startsWith('First')){
  assert.match(panel,/國際線安檢後 4 樓/);
  assert.doesNotMatch(panel,/PAGSS/);
 }else assert.match(panel,/2027 年 1 月 1 日起改用/);
}
console.log('PASS China and Southeast Asia lounge eligibility, notices and Manila local date rollover');
