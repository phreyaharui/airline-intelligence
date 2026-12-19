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
      classList: { add() {}, remove() {} },
      querySelectorAll() { return []; },
      querySelector(selector) { return lookup(key + ' ' + selector); },
      getBoundingClientRect() {return {top:0}}, contains(){return false}, setAttribute(){}, focus() {}, showModal() { this.open = true; }, close() { this.open = false; }
    });
    return nodes.get(key);
  }
  const env = vm.createContext({
    document: { querySelector: lookup, querySelectorAll: () => [], body: lookup('body'), addEventListener() {} },
    location: { search, href:'https://example.com/awards/'+search },history:{replaceState(){}},matchMedia:()=>({matches:false,addEventListener(){}}), URL, URLSearchParams,
    Option: function (text, value) { this.text = text; this.value = value; },
    Date: class extends Date { constructor(...args) { super(...(args.length ? args : [now])); } }
  });
  for (const [, file] of read('index.html').matchAll(/<script src="([^"?]+)/g)) {
    vm.runInContext(read(file), env, { filename: file });
  }
  const run = code => vm.runInContext(code, env);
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
          ";booking='';direction='';refreshFilters();fillMatrix();$('#matrix').innerHTML");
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
// Live chart values are checked against airline publications separately.
// These representative cases catch misrouted programmes and units.
assert.match(panel('NH&partner=BR'), /11,500／21,500/);
assert.match(panel('NH&partner=BR'), /30,000／59,000/);
assert.match(panel('CI&partner=QF'), /22,500/);
assert.match(panel('CI&partner=DL&route=2'), /110,000/);
assert.match(panel('CI&partner=VS&route=3'), /120,000/);
assert.match(panel('CI&partner=SK'), /豪華經濟艙.*?ticketCode">F</);
assert.match(panel('CI&level=2'), /20,000/);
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
assert.match(panel('JX&route=2'), /130,000/);
assert.match(panel('JX&route=3'), /奧克蘭/);
assert.match(panel('AF'), /Light、Standard 和 Flex/);
assert.match(panel('KL'), /Light、Standard 和 Flex/);
assert.doesNotMatch(panel('RO'), /Light、Standard 和 Flex/);
assert.match(panel('EY&partner=JX'), /75,000／140,000／200,000/);
assert.match(panel('JX&partner=EY&route=4'), /520,000/);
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
assert(stats.records >= 87 && stats.own >= 78 && stats.groups >= 340 && stats.visiblePairs >= 1490);
console.log('PASS award ticket data and rendered selections', stats);
