'use strict';
// Run with node tests/award-tickets.cjs. Exercise the shipped data and UI handlers
// with a small DOM stub. Visual layout and remote URLs require separate checks.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = file => fs.readFileSync(path.join(__dirname, '..', 'awards', file), 'utf8');

function app(search = "", now = '2026-12-19T02:00:00Z') {
  const nodes = new Map();
  function lookup(key) {
    if (!nodes.has(key)) nodes.set(key, {
      id: key.replace(/^#/, ''), value: '', innerHTML: '', textContent: '', dataset: {},
      replaceChildren(...options) { this.value = options[0].value; },
      addEventListener(type, fn) { this['on' + type] = fn; },
      classList: { add() {}, remove() {}, toggle() {} },
      querySelectorAll() { return []; },
      querySelector(selector) { return lookup(key + ' ' + selector); },
      getBoundingClientRect() {return {top:0}}, contains(){return false}, setAttribute(){}, focus() {}, showModal() { this.open = true; }, close() { this.open = false; }
    });
    return nodes.get(key);
  }
  const env = vm.createContext({
    document: { querySelector: lookup, querySelectorAll: () => [], body: lookup('body'), addEventListener() {} },
    location: { search, href:'https://example.com/awards/'+search },history:{replaceState(){}},matchMedia:()=>({matches:false,addEventListener(type,fn){this['on'+type]=fn}}), URL, URLSearchParams,
    Option: function (text, value) { this.text = text; this.value = value; },
    Date: class extends Date { constructor(...args) { super(...(args.length ? args : [now])); } }
  });
  for (const [, file] of read('index.html').matchAll(/<script src="([^"?]+)/g)) {
    vm.runInContext(read(file), env, { filename: file });
  }
  const run = code => vm.runInContext(code, env);
  run.use = values => Object.assign(env, values);
  return run;
}
const run = app('?airline=BR&view=ticket');
const records = run('awards');
const plans = run('programs');
const stats = { records: 0, own: 0, info: 0, chartViews: 0, groups: 0, pairs: 0, visiblePairs: 0, bandViews: 0 };
const html = (value, name) => {
  assert(value.length > 30, name);
  assert.doesNotMatch(value, /undefined|NaN|\[object Object\]|href=""/, name);
};
function sources(rule, id) {
  assert(rule.links.length, id);
  for (const [name, url] of rule.links) {
    assert(name.trim() && new URL(url).protocol === 'https:', id + ' ' + url);
  }
}
for (const [id, rec] of Object.entries(records)) {
  const t = rec.t;
  sources(t, id);
  stats.records++;
  if (t.chart) {
    const chart = t.chart;
    for (const [label, rows] of chart.options) {
      assert(label && rows.length, id);
      for (const row of rows) {
        assert.equal(row.length, chart.columns.length, id + ' ' + label);
        for (const value of row.slice(1)) if (Array.isArray(value)) {
          assert.equal(value.length, chart.levels.length, id + ' ' + label);
        }
      }
    }
  }
}
for (const [id, plan] of Object.entries(plans)) {
  const seen = new Set();
  for (const rule of plan.t) {
    sources(rule, id);
    stats.groups++;
    assert(rule.to.length && rule.scope, id);
    if (rule.bands) assert.equal(rule.bands.length, rule.grid.length, id);
    for (const rows of (rule.grid || [rule.rows])) {
      assert(rows.length, id);
      for (const row of rows) {
        assert.equal(row.length, (rule.headers || rule.head || ['k','v']).length, id);
        assert(row.every(v => typeof v === 'number' ? v > 0 : v.trim()), id);
      }
    }
    for (const op of rule.to) {
      assert(!seen.has(op) && op !== id, id + '/' + op);
      seen.add(op);
      stats.pairs++;
    }
  }
}
// Exercise the selectors after aliases and self-references have been filtered.
for (const a of run('ordered')) {
  const id = a.id;
  if (a.awardMode === 'info') stats.info++;
  else stats.own++;
  run("preference='t'; network='own'; choose('" + id + "')");
  assert.equal(run('mode'), 't');
  html(run("$('#panel').innerHTML"), id);
  const chart = records[id].t.chart;
  if (chart) {
    for (let i = 0; i < chart.options.length; i++) {
      for (let l = 0; l < (chart.levels?.length || 1); l++) {
        const matrix = run("route=" + i + ";level=" + l +
          ";booking='';direction='';fillMatrix();$('#matrix').innerHTML");
        html(matrix, id + '/' + i + '/' + l);
        assert(matrix.includes('<tbody><tr>'), id);
        stats.chartViews++;
      }
    }
  }
  for (const [group, opts] of Object.entries(run('optionsFor(selected.id)'))) {
    if (group === 'own') continue;
    for (const to of opts.t) {
      run("network='" + group + "';preference='t';operator='" + to + "';positions();draw()");
      assert.equal(run('operator'), to);
      assert.equal(run('mode'), 't');
      const rule = run('partnerRule()');
      assert(rule.to.includes(to) && id !== to);
      stats.visiblePairs++;
      html(run("$('#panel').innerHTML"), id + '/' + to);
      for (let i = 0; i < (rule.bands?.length || 0); i++) {
        html(run("route=" + i + ";drawPartner();$('#panel').innerHTML"), id + '/' + to + '/' + i);
        stats.bandViews++;
      }
    }
  }
}
const panel = query => {
  const enter = app('?view=ticket&airline=' + query);
  assert.equal(enter('mode'), 't');
  return enter("$('#panel').innerHTML + $('#matrix').innerHTML");
};
// The two legs can differ both in season and in the underlying price.
{
 const dated=app('?view=ticket&airline=KE');
 const pick=(id,start,end)=>dated("route=awards["+JSON.stringify(id)+"].t.chart.options.findIndex(o=>o[3]?.from==="+JSON.stringify(start)+"&&o[3].to==="+JSON.stringify(end)+");route");
 const use=id=>dated("preference='t';network='own';choose('"+id+"');route=0;level=0;tripFor(content().chart).byDate=true;draw()");
 const day=(out,back='')=>{
  for(const [id,value] of [['tripOut',out],['tripBack',back]])dated("$('#panel').onchange({target:"+JSON.stringify({id,value})+"})");
  return dated("$('#matrix').innerHTML");
 };
 for(const [id,n] of [['KE',55],['6J',28],['HD',22],['VN',16]]){
  use(id);
  const c=records[id].t.chart;
  assert.equal(c.options.length,n);
  assert.equal(new Set(c.options.map(o=>o[0])).size,n);
  for(const [i,[name,rows,,meta]] of c.options.entries()){
   if(!meta)continue;
   const other=c.options[meta.reverse];
   assert.equal(other[3].reverse,i,name);
   assert(c.season.calendars[meta.calendar],name);
   assert.deepEqual(rows.map(r=>r[0]),other[1].map(r=>r[0]),name);
   dated("route="+i+";draw()");
   for(const x of [c.season.start,c.season.end]){
    const result=day(x,x);
    assert.match(result,/來回合計/);
    assert.doesNotMatch(result,/undefined|NaN|—/);
   }
  }
  dated("route=0");
  assert.doesNotMatch(day('2026-12-25','2026-12-24'),/<table/);
  assert.doesNotMatch(day('2026-12-24','2028-01-01'),/<table/);
  assert.doesNotMatch(day('2026-11-31'),/<table/);
 }
 use('KE');
 assert(pick('KE','東北亞（含台灣）','北美')>=0);
 assert.match(day('2026-12-24','2026-12-26'),/去程 淡季 · 回程 旺季.*35,000.*52,500.*87,500.*62,500.*92,500.*155,000/);
 assert.match(day('2027-12-25','2027-12-26'),/去程 淡季 · 回程 淡季/);
 assert(pick('KE','東南亞／關島','西南亞')>=0);
 assert.match(day('2027-01-15','2027-01-18'),/62,500.*60,000.*122,500/);
 assert(pick('KE','韓國','韓國')>=0);
 assert.match(day('2027-01-04'),/旺季.*7,500.*9,000/);
 assert(pick('KE','北美','歐洲／中東')<0);
 assert.equal(records.KE.t.chart.options.filter(o=>o[1].some(r=>r[0]==='豪華經濟艙')).length,2);
 use('6J');
 assert.match(day('2026-12-24','2026-12-25'),/旺季.*一般.*8,000.*6,000.*14,000/);
 assert.match(day('2027-01-05','2027-01-06'),/淡季.*旺季.*5,000.*8,000.*13,000/);
 assert(pick('6J','沖繩那霸','石垣')>=0);
 assert.match(day('2027-02-05'),/4,500/);
 use('HD');
 assert.match(day('2026-12-17','2026-12-18'),/淡季.*旺季.*6,000.*9,000.*15,000/);
 assert.doesNotMatch(day('2027-03-28'),/<table/);
 use('VN');
 assert.match(day('2026-12-24','2026-12-26'),/旺季.*一般.*24,000.*18,000.*42,000.*60,000.*50,000.*110,000/);
 assert.doesNotMatch(day('2027-01-01'),/<table/);
 assert.doesNotMatch(panel('VN&route=2'),/data-trip-date/);
 assert.match(panel('VN&route=15&level=1'),/70,000.*150,000.*300,000/);
 assert.match(panel('VN&route=10&level=0'),/35,000.*65,000.*90,000/);
 console.log('PASS seasonal tickets, asymmetric fares, directional calendars, range limits');
}
// Live chart values are checked against airline publications separately.
// These representative cases catch misrouted programmes and units.
assert.match(panel('NH&partner=BR'), /11,500／21,500/);
assert.match(panel('NH&partner=BR'), /30,000／59,000/);
{
 const nh=app('?view=ticket&airline=NH');
 const c=records.NH.t.chart;
 assert.equal(c.options.length,25);
 assert.equal(c.options.reduce((n,o)=>n+o[1].length,0),93);
 assert.match(panel('NH'),/亞洲 1（含台北）.*8,500.*17,000/);
 assert.match(panel('NH&route=1&level=2'),/亞洲 2.*85,500.*171,000/);
 assert.match(panel('NH&nhFrom=1'),/id="nhFrom".*value="1" selected/);
 for(const [i,[,rows,,[a,b]]] of c.options.entries()){
  assert.equal(nh('nhRoute('+a+','+b+')'),i);
  assert.equal(nh('nhRoute('+b+','+a+')'),i);
  for(const [,one,both] of rows)for(const [j,value] of one.entries()){
   assert(value>0&&value*2===both[j]);
  }
 }
 for(const [a,b] of [[5,6],[5,7],[6,7],[3,3]])assert.equal(nh('nhRoute('+a+','+b+')'),-1);
 const change=(id,value)=>nh("$('#panel').onchange({target:"+JSON.stringify({id,value})+"})");
 const view=()=>nh("$('#matrix').innerHTML");
 change('nhTo','6');
 assert.match(view(),/北美.*54,000.*108,000/);
 assert.doesNotMatch(nh("$('#panel').innerHTML"),/data-nh-date/);
 nh("changeNH('nhSwap')");
 assert.equal(nh("nhSelection().join()"),'6,3');
 change('nhTo','1');
 change('nhFrom','7');
 assert.match(view(),/82,500.*165,000/);
 change('nhFrom','3');
 nh("nh.byDate=true;draw()");
 change('nhOut','2027-02-03');
 assert.match(view(),/淡季 L.*8,500/);
 change('nhBack','2027-02-04');
 assert.match(view(),/旺季 H.*8,500.*15,000.*23,500/);
 assert.match(view(),/24,000.*32,500.*56,500/);
 change('nhBack','2027-01-30');
 assert.doesNotMatch(view(),/<table/);
 change('nhBack','2028-04-01');
 assert.doesNotMatch(view(),/<table/);
 change('nhBack','');
 change('nhOut','2028-02-29');
 assert.match(view(),/一般 R.*10,000/);
 change('nhTo','1');
 assert.equal(nh("nhSeason(nhChart.ana.calendars[1],'2028-02-29')"),0);
 assert.equal(nh("nhSeason(nhChart.ana.calendars[2],'2026-04-28')"),2);
 // Each calendar must cover every published day exactly once, including leap day.
 for(const cal of c.ana.calendars){
  for(let d=Date.UTC(2026,0,1);d<Date.UTC(2028,3,1);d+=86400000){
   const iso=new Date(d).toISOString(),day=iso.slice(5,10).replace('-','');
   const ranges=cal.years[iso.slice(0,4)].join(' ').split(' ');
   assert.equal(ranges.filter(r=>r.slice(0,4)<=day&&day<=r.slice(-4)).length,1,cal.label+iso);
  }
 }
 console.log('PASS ANA 25 zone pairs, 93 cabin rows, three calendars, mixed seasons and legacy links');
}
assert.match(panel('CI&partner=QF'), /22,500/);
assert.match(panel('CI&partner=DL&route=2'), /110,000/);
assert.match(panel('CI&partner=VS&route=3'), /120,000/);
assert.match(panel('CI&partner=SK'), /豪華經濟艙.*?ticketCode">F</);
assert.match(panel('CI&level=2'), /20,000/);
// CI SkyTeam transition takes effect on the Taipei calendar date; CI/AE own
// rates and the distinct Qantas/JetBlue products must not be changed.
{
 const legacy=app('?view=ticket&airline=CI&partner=VS&route=2','2026-12-27T15:59:59Z');
 assert.equal(legacy('ciNewRegime'),false);
 assert.match(legacy("$('#panel').innerHTML"),/12\/27（含）前開票舊制/);
 assert.match(legacy("$('#panel').innerHTML"),/12\/28 起新制哩程[\s\S]*77,500[\s\S]*105,000/);
 assert.deepEqual(Array.from(legacy('partnerRule().grid[2][2]')),['商務艙 G',80000,160000]);
 const dated=app('?view=ticket&airline=CI&partner=VS&route=2','2026-12-27T16:00:00Z');
 assert.equal(dated('ciNewRegime'),true);
 assert.equal(dated('partnerRule().options.length'),121);
 assert.equal(dated('partnerRule().options[2][3]'),'東北亞');
 assert.equal(dated('partnerRule().options[2][0]'),'北美');
 assert.deepEqual(Array.from(dated('partnerRule().grid[2][2]')),['商務艙 G',105000,210000]);
 assert.match(dated("$('#panel').innerHTML"),/首次僅改日期或航班，仍免改票手續費/);
 assert.match(dated("$('#panel').innerHTML"),/再次更改收 USD 100/);
 assert.doesNotMatch(dated("$('#panel').innerHTML"),/12\/28 起新制哩程（同區間）/);
 const check=dated('ciSkyTeam');
 assert.equal(check.roundtripThousands.reduce((n,r)=>n+r.length,0),66);
 assert.equal(check.roundtripThousands.flat().reduce((n,r)=>n+r.length,0),198);
 for(let i=0;i<11;i++)for(let j=0;j<11;j++){
  assert.deepEqual(Array.from(dated('ciSkyTeamRates('+i+','+j+')')),Array.from(dated('ciSkyTeamRates('+j+','+i+')')));
 }
 assert.deepEqual(Array.from(dated('ciSkyTeamRates(0,10)')),[110,125,190]);
 assert.deepEqual(Array.from(dated('ciSkyTeamRates(9,10)')),[165,230,310]);
 const mu=app('?view=ticket&airline=CI&partner=MU&route=2','2026-12-28T01:00:00Z');
 assert.deepEqual(Array.from(mu('partnerRule().headers')),['艙等與代碼','來回哩程']);
 assert.deepEqual(Array.from(mu('partnerRule().grid[2][1]')),['商務艙 O',210000]);
 assert.match(mu("$('#panel').innerHTML"),/仍暫停開立單程/);
 assert.equal(dated('sponsor(\'AE\')'),'CI');
 assert.ok(dated("optionsFor('AE').same.t.includes('DL')"));
 assert.equal(dated("rulesByPair.has(pairKey('CI','CZ','t'))"),false);
 assert.equal(dated("rulesByPair.has(pairKey('CZ','CI','t'))"),false);
 assert.equal(dated("reverseIndex.get('CZ')?.has('CI')"),false);
 assert.equal(dated("reverseIndex.get('CI')?.has('CZ')"),false);
 assert.equal(dated("optionsFor('AE').other.t.includes('CZ')"),false);
 for(const [id,partner] of [['CI','QF'],['CI','B6']]){
  const before=app('?view=ticket&airline='+id+'&partner='+partner,'2026-12-27T15:59:59Z');
  const after=app('?view=ticket&airline='+id+'&partner='+partner,'2026-12-27T16:00:00Z');
  assert.deepEqual(JSON.stringify(before('partnerRule()')),JSON.stringify(after('partnerRule()')));
 }
 console.log('PASS China Airlines 11-zone dated SkyTeam transition, old-ticket exception, MU/FM, CZ suspension and own/other products');
}

assert.match(panel('CM'), /待確認/);
assert.equal(records.SQ.t.chart.options.length, 3 + 13 * 13);
for (const id of ['EK', 'EY']) {
  for (const rule of plans[id].t) {
    if (!rule.head || !rule.rows[0][0].includes('哩')) continue;
    let next = 0;
    for (const [label, value] of rule.rows) {
      const match = /^(\d+)(?:–(\d+))? 哩(以上)?$/.exec(label.replaceAll(',', ''));
      assert(match, id + ' ' + label);
      assert.equal(Number(match[1]), next, id + '/' + rule.to + ' ' + label);
      if (!match[2] && !match[3]) assert.match(value, /級距重疊/);
      else assert.equal(value.split('／').length, rule.head[1].split('／').length);
      next = Number(match[2] || match[1]) + 1;
    }
  }
}
assert.match(panel('JL&route=1'), /121,000/);
assert.match(panel('JL&route=3'), /158,000/);
// Published single-direction networks must never invent a reverse trip.
{
 for(const [id,n] of Object.entries({JL:42,MH:55,TG:84,TR:233,KQ:979,VJ:107,CZ:45,MF:15,MU:10,QF:10,JQ:10,AY:8,UX:7})){
  const c=records[id].t.chart;
  assert.equal(c.options.length,n,id);
  assert.equal(new Set(c.options.map(([name,,,group])=>JSON.stringify([group,name]))).size,n,id);
  if(c.groupLabel)assert(c.options.every(o=>o[3]?.trim()),id);
  if(c.routes)assert(c.routes.legs.every(([a,b,...rates])=>c.routes.places[a]&&c.routes.places[b]&&rates.length===c.routes.classes.length&&rates.every(n=>n>0)),id);
 }
 const tr=app('?view=ticket&airline=TR');
 const change=(r,id,value)=>r("$('#panel').onchange({target:"+JSON.stringify({id,value})+"})");
 assert.match(tr("$('#matrix').innerHTML"),/6,500.*12,500/);
 tr('history.replaceState=(_s,_t,url)=>{location.href=url.href}');
 change(tr,'routeGroup','0');
 assert.match(tr("$('#matrix').innerHTML"),/9,500.*15,000/);
 assert.equal(new URL(tr('location.href')).searchParams.get('route'),'0');
 assert.match(panel('JL&route=33'),/502,000.*淡季.*110,000.*平季.*125,000.*旺季.*140,000/);
 assert.match(panel('MH'),/13,200.*36,000/);
 assert.equal(records.PR.t.chart.options.length,32);
 assert.match(panel('PR'),/9,500.*17,500/);
 assert.match(panel('PR&route=2'),/9,500.*16,500.*17,500/);
 assert.match(panel('PR&route=24'),/3,500.*5,500/);
 assert.match(panel('VJ'),/台北桃園 TPE.*7,000/);
 assert.match(panel('QF'),/9,200.*19,300/);
 assert.match(panel('JQ'),/5,700.*14,500/);
 const tg=app('?view=ticket&airline=TG&partner=NH');
 assert.equal(tg('partnerRule().grid.length'),144);
 assert.equal(tg("partnerRule().grid.flat().filter(r=>String(r[1]).includes('PDF')).length"),12);
 change(tg,'routeGroup','120');
 change(tg,'band','128');
 assert.match(tg("$('#panel').innerHTML"),/PDF 42,500.*網頁 55,000/);
 console.log('PASS grouped award routes, flight exceptions, zero route links and conflicting THAI charts');
}
assert.match(panel('JX&route=2'), /130,000/);
assert.match(panel('JX&route=3'), /奧克蘭/);
assert.match(panel('JX&route=4'), /90,000/);
assert.match(panel('JX&route=4'), /2027\/3\/23/);
assert.deepEqual(Array.from(records.JX.t.chart.options[4][1],r=>r[0]),['經濟艙','商務艙']);
assert.deepEqual(Array.from(records.JX.t.chart.options[3][1],r=>r[0]),['經濟艙','商務艙']);
// ROP Smart Miles Pay Lite is BKK-origin only and never an upgrade rate.
const lite=records.TG.t.chart.options.slice(73);
assert.equal(lite.length,11);
assert.deepEqual(Array.from(lite[1][1],r=>Array.from(r)),[['經濟艙（Lite）',35000],['商務艙（Lite）',60000]]);
assert(lite.every(o=>o[3]==='曼谷出發直飛 · Smart Miles Pay Lite'&&o[1].length===2&&o[2].includes('僅曼谷出發')));
assert(!lite.some(o=>/廈門|峴港/.test(o[2])));
assert.match(panel('TG&route=74'),/35,000.*60,000/);
assert.match(panel('TG&route=74'),/僅曼谷出發/);
assert.match(panel('TG&route=74'),/ticketCode">T<.*ticketCode">Z</);
assert.match(panel('TG&route=0'),/17,500.*30,000/);
assert.match(panel('TG&partner=NH'),/2026\/12\/17 起不再有效/);
// The retained Asiana balance must never be presented as standard SKYPASS rates.
assert.match(panel('KE'),/原韓亞哩程.*2026\/12\/17/);
assert.match(panel('KE'),/商務 22,500／33,750/);
assert.match(panel('KE'),/100(?: |&nbsp;)哩轉 82 SKYPASS 哩/);
assert.match(panel('KE'),/不可部分轉換或撤回/);
assert.match(panel('KE&partner=AF'),/僅限 SKYPASS 哩程；原韓亞獨立哩程不可兌換夥伴機票或升等/);
assert([...plans.KE.t,...plans.KE.u].every(r=>r.note.includes('原韓亞獨立哩程不可兌換夥伴')));
for(const mobile of [false,true]){
 const ke=app('?view=upgrade&airline=KE');
 assert.match(ke('mobile.matches='+mobile+';draw();$("#panel").innerHTML'),/10,000／15,000(?: |&nbsp;)哩/);
 assert.match(ke('$("#panel").innerHTML'),/不可升豪經艙或頭等艙/);
 const mh=app('?view=upgrade&airline=MH');
 assert.match(mh('mobile.matches='+mobile+';draw();$("#panel").innerHTML'),/2026\/12\/15/);
 assert.match(mh('$("#panel").innerHTML'),/5,000(?: |&nbsp;)點起/);
 assert.match(mh('$("#panel").innerHTML'),/酬賓票不得使用/);
 assert.match(mh('$("#panel").innerHTML'),/須親臨 KLIA 報到櫃台/);
}

assert(!plans.TG.t.some(r=>r.to.includes('OZ')));
for(const mobile of [false,true]){
 const view=app('?view=upgrade&airline=NH');
 assert.match(view('mobile.matches='+mobile+';draw();$("#panel").innerHTML'),/2026\/5\/19 起/);
 assert.match(view('$("#panel").innerHTML'),/2027\/3\/31/);
 assert.match(view('$("#panel").innerHTML'),/50,000/);
 const jl=app('?view=upgrade&airline=JL');
 assert.match(jl('mobile.matches='+mobile+';draw();$("#panel").innerHTML'),/出發當日機場臨櫃升等/);
}
assert.match(panel('JL'),/PLUS 依預估剩餘機位浮動/);
assert.match(panel('JL'),/出發當天的機場臨櫃/);
assert.match(panel('BR'), /共享帳戶/);
assert.match(panel('CX'), /2027\/1\/5 00:00/);
assert.match(panel('CX&partner=JL'), /僅改航班日期仍沿用舊哩程/);
assert.match(panel('SQ'), /5,000(?: |&nbsp;)哩/);
assert.match(panel('TR'), /ScootPlus（預告）/);
assert.match(panel('BR&partner=NH'), /不可使用共享帳戶/);
assert.match(panel('AF'), /Light、Standard 和 Flex/);
assert.match(panel('KL'), /Light、Standard 和 Flex/);
assert.doesNotMatch(panel('RO'), /Light、Standard 和 Flex/);
assert.match(panel('EY&partner=JX'), /75,000／140,000／200,000/);
assert.match(panel('JX&partner=EY&route=4'), /520,000/);
assert.match(panel('JX&partner=EY'), /其他專屬地面禮遇不適用/);
assert.match(panel('JX&partner=AS'), /限美國國內線/);
assert.match(panel('AT&partner=CX&route=4'), /80,000/);
assert.match(panel('EK&partner=A3'), /級距重疊/);
assert.match(panel('EY&partner=NH'), /級距重疊/);
assert.doesNotMatch(panel('EY&partner=JX'), /級距重疊/);
assert.match(panel('CI&partner=MU'), /暫停開立/);
assert.match(panel('GA&route=77'), /第二份官方表/);
assert.match(panel('DL'), /travel-with-miles/);
for (const [a,b] of [[7,12],[12,7]]) {
  const matrix = panel('SQ&route=' + run('sqZoneIndex(' + a + ',' + b + ')'));
  for (const amount of ['42,500','76,500']) assert(matrix.includes(amount + '<small>哩</small><sup>†</sup>'));
}
assert(stats.records >= 87 && stats.own >= 78 && stats.groups >= 340 - 2 && stats.visiblePairs >= 1490 - 2 /* documented CI/CZ reciprocal suspension; AE is intro-only */);
console.log('PASS award ticket data and rendered selections', stats);

// Configuration belongs with the fare, never in a separate route selector.
const configLabel = /豪(?:華)?經濟?艙|[兩三四]艙等/;
for (const [id, rec] of Object.entries(records)) {
  for (const type of ['u','t']) {
    for (const [label] of rec[type].chart?.options || []) assert.doesNotMatch(label, configLabel, id);
    for (const rule of plans[id]?.[type] || []) {
      for (const label of rule.bands || []) assert.doesNotMatch(label, configLabel, id);
    }
  }
}
// Each previously published fare must be present under its old URL, with
// its original cabin condition. Also catch order changes in the source data.
const raw = vm.runInNewContext(read('data.js') + ';awards');
for (const id of ['BR','JX','DL']) {
  const chart = records[id].u.chart;
  const originals = raw[id].u.chart.options;
  for (const [index,[label,rows]] of originals.entries()) {
    const route = chart.routeIds.findIndex(ids => ids.includes(index));
    assert.ok(route>=0,label);
    for (const [source,target,amount] of rows) {
      const row = chart.options[route][1].find(r=>r[0]===source && r[1]===target);
      assert.ok(row,label);
      const rates = run('cabinRates').get(row);
      if (rates) {
        const condition = label.includes('未設豪經艙') || label.includes('無豪經艙') ? '無豪經艙' :
          label.match(/[兩四]艙等/)?.[0] || '有豪經艙';
        assert.ok(rates.some(([c,v])=>c===condition && v===amount),label);
      } else assert.equal(row[2],amount,label);
    }
  }
}
function upgrade(query, expected) {
  const enter = app('?view=upgrade&airline=' + query);
  enter('mobile.matches=true; mobile.onchange()');
  assert.equal(enter('content().chart.options[route][0]'),expected);
  const view = enter("$('#panel').innerHTML");
  html(view,query);
  return view;
}
for (const i of [7,8]) {
  const view = upgrade('BR&route='+i+'&direction=business&rbd=Q','歐洲');
  assert.match(view,/無豪經艙.*45,000.*有豪經艙.*60,000/);
  assert.equal(view.match(/<article/g).length,2);
  assert.match(view,/豪經艙.*25,000/);
  assert.doesNotMatch(view,/35,000|50,000/);
}
const west = upgrade('BR&route=10&direction=business&rbd=M','美西等');
assert.equal(west.match(/60,000/g).length,1);
assert.doesNotMatch(west,/upLine.*無豪經艙/);
assert.match(upgrade('BR&route=4&direction=business&rbd=Q','東南亞'),/15,000.*25,000/);
assert.doesNotMatch(upgrade('BR&route=12','德里'),/25,000|豪經艙 U/);
assert.match(upgrade('BR&route=3&direction=business&rbd=Q','中國大陸'),/15,000.*18,000/);
assert.match(upgrade('JX&route=1&rbd=L','亞洲區內'),/四艙等.*10,000.*兩艙等.*18,000/);
assert.match(upgrade('JX&route=3&rbd=L','澳洲與紐西蘭'),/18,000/);
assert.match(upgrade('JX&route=4&rbd=L','亞洲與大洋洲'),/60,000/);
for (const [index, amount] of [[3,'18,000'],[4,'60,000']]) {
 const desktop=app('?view=upgrade&airline=JX&route='+index+'&rbd=L');
 assert.match(desktop("$('#panel').innerHTML"),new RegExp(amount));
 assert.match(desktop("$('#panel').innerHTML"),/2027\/3\/23/);
}
assert.match(upgrade('DL&route=2&direction=business','升等券 · Delta One 航班'),/無豪經艙/);
assert.match(upgrade('DL&route=1&direction=into','升等券 · Delta One 航班'),/全球升等券/);
for(const id of ['AF','KL']) assert.match(upgrade(id+'&route=0','洲際線'),/設有豪經艙/);
assert.match(records.B7.u.chart.options[0][2],/未設豪經艙/);
console.log('PASS grouped routes, original rates and previous links');

// Changing the viewport must keep the selection, while desktop filters the
// actual table rows and the dialog still compares the whole route.
{
 const br=app('?view=upgrade&airline=BR&route=7&rbd=Q');
 const panel=()=>br("$('#panel').innerHTML");
 const dataRows=v=>(v.match(/<th scope="row">/g)||[]).length;
 assert.equal(dataRows(panel()),2);
 assert.match(panel(),/原票艙等<\/th>.*升等後<\/th>.*每段哩程<\/th>/);
 assert.match(panel(),/<mark>Q<\/mark>.*無豪經艙.*45,000.*有豪經艙.*60,000/);
 assert.match(panel(),/豪經艙.*25,000/);
 assert.doesNotMatch(panel(),/upCards|35,000|50,000/);
 const before=br('[route,originCabin,booking].join()');
 br('openUpgradeDialog(false)');
 const full=br("$('#sheetBody').innerHTML");
 assert(dataRows(full)>2);
 assert.equal((full.match(/class="upMatch"/g)||[]).length,2);
 br('mobile.matches=true;mobile.onchange()');
 assert.match(panel(),/upCards/);
 assert.doesNotMatch(panel(),/class="upgradeGrid/);
 br('mobile.matches=false;mobile.onchange()');
 assert.equal(dataRows(panel()),2);
 assert.equal(br('[route,originCabin,booking].join()'),before);
 const desktop=id=>app('?view=upgrade&airline='+id)("$('#panel').innerHTML");
 assert.match(desktop('SQ'),/原票艙等<\/th>.*升等後<\/th>.*Saver<\/th>.*Advantage<\/th>/);
 const sq=app('?view=upgrade&airline=SQ');
 sq('openUpgradeDialog(false)');
 assert.match(sq("$('#sheetBody').innerHTML"),/splitUpgrade/);
 sq('mobile.matches=true;mobile.onchange()');
 assert.match(sq("$('#sheetBody').innerHTML"),/nextCabin/);
 assert.doesNotMatch(sq("$('#sheetBody').innerHTML"),/splitUpgrade/);
 assert.match(desktop('OS&partner=BR'),/升等後<\/th>.*每段哩程<\/th>.*商務艙.*30,000/);
 assert.match(desktop('BR&partner=NH'),/升等後艙別<\/th>/);
 assert.match(desktop('CX'),/依航班報價/);
}

// Do not apply the ticket chart's directional fares to cabin upgrades.
{
 const ke=app('?airline=KE&view=upgrade');
 const change=(id,value)=>ke("$('#panel').onchange({target:"+JSON.stringify({id,value})+"});$('#panel').innerHTML");
 assert.equal(ke('content().chart.options.length'),55);
 const north=ke("content().chart.options.findIndex(o=>o[3].from==='北美'&&o[3].to==='韓國')");
 assert(north>=0);
 change('marketFrom',String(north));
 assert.match(change('upgradeDate','2026-12-18'),/旺季.*60,000/);
 assert.match(change('marketTo',String(ke('content().chart.options[route][3].reverse'))),/淡季.*40,000/);
 assert.doesNotMatch(change('upgradeDate','2028-01-01'),/40,000|60,000/);
 assert.match(change('upgradeDate',''),/data-level/);
 for(const [id,n] of Object.entries({MH:9,QR:14,UL:193,PG:4,SA:4,MF:14}))assert.equal(records[id].u.chart.options.length,n,id);
 const jal=records.JL.u.chart.options;
 assert.equal(jal.length,14);
 for(const [city,rates] of [['首爾',[9000,12000,12000]],['馬尼拉',[9000,12000,12000,25000]],['莫斯科',[15000,25000,25000]],['海參崴',[9000,12000,12000]]]){
  const rows=jal.find(([name])=>name.endsWith(city))[1];
  assert.deepEqual(Array.from(rows,r=>r[2]),rates,city);
 }
 for(const small of [false,true]){
  const view=q=>app('?view=upgrade&airline='+q)('mobile.matches='+small+';draw();$("#panel").innerHTML');
  assert.match(view('MH&rbd=Y'),/38,000.*30,000.*20,000/);
  assert.match(view('MH&route=5&rbd=O'),/Promo.*50,000/);
  assert.match(view('MH&route=8&cabin=business&rbd=Z'),/115,000/);
  assert.match(view('QR&rbd=O'),/68,250.*136,500/);
  assert.doesNotMatch(view('QR&rbd=W'),/68,250|136,500/);
  assert.match(view('UL&rbd=N'),/38,500/);
  assert.match(view('UL&route=1&rbd=O'),/19,800/);
  assert.match(view('MF&route=13'),/14,000.*18,000/);
  assert.match(view('PR'),/12,000/);
  assert.doesNotMatch(view('PR'),/H\/M\/L|17,500|9,500/);
  assert.match(view('PR&route=11'),/25,500.*30,000/);
  assert.match(view('PR&route=31&cabin=premium&rbd=N'),/非 N9/);
  assert.doesNotMatch(view('PR&route=31'),/12,000/);
  assert.match(view('A3&rbd=U'),/不適用/);
  assert.doesNotMatch(view('UX'),/單程 32,000/);
 }
 console.log('PASS upgrade seasons by origin, fare families, caps, exclusions and fare differences');
}
// United publishes a points table, not a conversion to MileagePlus miles.
{
 const ua=app('?view=upgrade&airline=UA&rbd=W');
 for(const small of [false,true]){
  ua('mobile.matches='+small+';draw()');
  const view=ua("$('#panel').innerHTML");
  assert.match(view,/哩程升等.*一般會員.*先扣哩程.*現金.*PlusPoints.*確認升等後才扣點/);
  assert.match(view,/MileagePlus Upgrade Awards.*下表只列 PlusPoints.*2027 年 1 月 31 日.*40 PlusPoints/);
  assert.doesNotMatch(view,/80 PlusPoints/);
 }
 ua('openUpgradeDialog(false)');
 assert.match(ua("$('#sheetTitle').textContent"),/PlusPoints/);
 assert.match(ua("$('#sheetBody').innerHTML"),/不適用哩程升等.*80 PlusPoints/);
 const restricted=app('?view=upgrade&airline=UA&rbd=N')("$('#panel').innerHTML");
 assert.match(restricted,/Basic Economy 不能申請 PlusPoints 或 MileagePlus 哩程升等/);
 assert.doesNotMatch(restricted,/40 PlusPoints/);
 assert.doesNotMatch(panel('UA'),/upMethods/);
}

// Exercise the actual selectors for every market, season, cabin and code.
// Reference fares and exclusions may narrow a result but never create a price.
const ups={carriers:0,own:0,structured:0,partners:0,markets:0,origins:0,codes:0,checks:0};
function verifyUpgrade(p,partner){
 const id=selected.id+(partner?'/'+operator:'');
 const structured=partner?partnerHasFares(p):!!(p.chart||p.rbd);
 if(!partner&&structured)ups.structured++;
 const regions=(partner?p.bands:p.chart?.options)?.length||1;
 for(route=0;route<regions;route++)for(level=0;level<(p.chart?.levels?.length||1);level++){
  originCabin=direction=booking='';
  const scope=id+'/'+route+'/'+level;
  const out=upgradePanel(p,partner);
  html(out,scope);
  ups.markets++;
  assert(out.includes('data-up-table'),scope);
  assert(!out.includes('data-dir='),scope);
  if(!structured){
   assert(out.includes('<table'),scope);
   mobile.matches=true;
   assert(upgradePanel(p,partner).includes('upInfo'),scope);
   mobile.matches=false;
   continue;
  }
  function bothViews(model){
   const desktop=upgradeResults(p,partner,model);
   html(desktop,scope);
   assert(!desktop.includes('upCard'),scope);
   if(model.check){
    assert(!desktop.includes('<table')&&desktop.includes(esc(model.check.status)),scope);
   }else{
    assert.equal((desktop.match(/<th scope="row">/g)||[]).length,model.visible.length,scope);
    const cols=(desktop.match(/<th scope="col">/g)||[]).length;
    assert(cols>=2,scope);
    assert.equal((desktop.match(/<td[ >]/g)||[]).length,model.visible.length*(cols-1),scope);
    for(const row of model.visible){
     for(const v of row.slice(2).map(band))if(typeof v==='number')assert(desktop.includes(v.toLocaleString('en-US')),scope);
    }
   }
   mobile.matches=true;
   const cards=upgradeResults(p,partner,model);
   mobile.matches=false;
   return cards;
  }
  const full=partner?partnerMatrix(p):redemptionTable(p);
  html(full,scope+' full');
  const all=upgradeRows(p,partner);
  assert(all.length,scope+' missing rows');
  assert.equal((full.match(/<tr[^>]*>/g)||[]).length,all.length+1,scope+' whole table');
  const included=new Set();
  const allCodes=new Set();
  for(const key of upgradeModel(p,partner).keys){
   originCabin=key;booking='';
   const base=upgradeModel(p,partner);
   const rendered=bothViews(base);
   html(rendered,scope+' '+key);
   assert(rendered.includes('upCard'),scope+' '+key);
   base.visible.forEach(r=>included.add(r));
   ups.origins++;
   for(const code of base.fares.codes){
    allCodes.add(code);
    booking=code;
    const model=upgradeModel(p,partner);
    assert.equal(booking,code,scope);
    assert.equal(originCabin,key,scope);
    const cards=bothViews(model);
    html(cards,scope+' '+key+' '+code);
    ups.codes++;
    if(model.check){
     ups.checks++;
     assert(!cards.includes('upCard'),scope+' '+code);
     assert(cards.includes(esc(model.check.status)),scope);
    }else{
     assert(model.visible.length&&cards.includes('upCard'),scope+' '+code);
     for(const row of model.visible){
      assert.equal(cabinKey(row[0]),key,scope);
      assert(cards.includes(esc(upgradeOffer(row,partner).title)),scope);
      for(const v of row.slice(2).map(band))if(typeof v==='number')assert(cards.includes(v.toLocaleString('en-US')),scope+' '+v);
     }
    }
   }
  }
  assert.equal(included.size,all.length,scope+' missing option');
  if(!partner)for(const code of fareChecks(p).keys())assert(allCodes.has(code),scope+' missing restriction '+code);
 }
}
run.use({ups,html,assert});
run('globalThis.verify='+verifyUpgrade.toString());
run(`
for(const a of ordered){
 selected=a;network='own';preference='u';operator='';positions();
 ups.carriers++;
 if(mode==='u'){ups.own++;verify(content(),false)}
 for(const [net,options] of Object.entries(optionsFor(a.id))){
  if(net==='own')continue;
  for(const op of options.u){
   network=net;operator=op;preference='u';positions();
   assert.equal(mode,'u');
   ups.partners++;
   verify(partnerRule(),true);
  }
 }
}
`);
assert(ups.structured>=60&&ups.partners>300&&ups.checks>0);
console.log('PASS original cabins and upgrade conditions',ups);
