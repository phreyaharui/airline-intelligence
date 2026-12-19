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

// Exercise the profile renderer for service, directory and historical entries.
run('topic=0; memberView="program"; choose("all")');
for (const id of run('profileById.keys()')) {
  run('openAirline(' + JSON.stringify(id) + ')');
  assert.ok(run('dlg.open && $("#detailContent").innerHTML.length > 0'), id);
  run('dlg.close()');
}
console.log('PASS', rules.length, 'directions,', operators.size, 'operators,',
  programs.size, 'programmes,', run('profileById.size'), 'profiles');
