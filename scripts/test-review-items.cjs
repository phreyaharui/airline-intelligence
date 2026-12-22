'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {scopes, read} = require('./review-items.cjs');

const byScope = {};
const ids = new Set();
for (const scope of Object.keys(scopes)) {
  const rows = read(scope);
  assert.ok(rows.length, scope);
  byScope[scope] = Object.fromEntries(rows.map(row => [row.id, row]));
  for (const row of rows) {
    const key = scope + ':' + row.id;
    assert.match(row.id, /^[A-Za-z0-9._-]+$/);
    assert.ok(!ids.has(key), key);
    ids.add(key);
    assert.ok(row.label && row.data && fs.existsSync(path.join(__dirname, '..', row.file)), key);
    assert.ok(row.urls.every(u => new URL(u).protocol === 'https:'), key);
    assert.equal(new Set(row.urls).size, row.urls.length, key);
    if ('checked' in row) assert.match(row.checked, /^\d{4}-\d\d-\d\d$/, key);
  }
}
assert.throws(() => read('../airlines.js'), /Unknown scope/);
const {profiles, baggage, access, lounges, alliances, cards, plans, earning, awards, partners} = byScope;
assert.ok(profiles.BR.data.profile.program);
assert.ok(baggage.BR.data.data.checked && !baggage.BR.checked);
assert.ok(!baggage.BR.data.data.loungeSources && !access.BR.data.bagSources);
assert.equal(access.BR.checked, access.BR.data.loungeReviewed);
assert.ok(lounges.BR.data.stations.some(s => s.code === 'TPE' && s.links.some(ref => lounges.BR.urls.includes(ref[1]))));
for (const row of Object.values(lounges)) {
  assert.equal(row.checked, row.data.reviewed);
  if (row.id.includes('.')) assert.ok(row.data.title);
}
assert.ok(alliances.star.data.policy.rows.length);
assert.ok(plans.amexblack.data.plan.terms);
assert.ok(cards.TPE.data.entries.some(r => r.methods?.amexblack));
assert.ok(Object.values(cards).some(r => r.data.entries.some(e => e.pending)));
assert.ok(Object.values(cards).every(r => !r.checked));
for (const row of Object.values(earning)) {
  assert.equal(row.id, row.data.row.fly + '-' + row.data.row.to);
  assert.equal(row.checked, row.data.row.reviewed);
}
assert.ok(awards.SQ.data.u.chart && awards.SQ.data.t.chart && partners.BR.data.data.u.length);

// Isolated read: no other data or UI file should be needed for this scope.
const original = fs.readFileSync;
const files = new Set();
try {
  const guide = lounges.BR.data.guide[1];
  let replace = false;
  fs.readFileSync = (file, ...args) => {
    files.add(path.relative(path.join(__dirname, '..'), file));
    const source = original(file, ...args);
    return replace ? source.replaceAll(guide, guide + '#revision') : source;
  };
  assert.deepEqual(read('lounges').find(r => r.id === 'BR'), lounges.BR);
  replace = true;
  const changed = read('lounges').find(r => r.id === 'BR');
  assert.ok(changed.urls.includes(guide + '#revision'));
  assert.notDeepEqual(changed.data, lounges.BR.data);
} finally {
  fs.readFileSync = original;
}
assert.deepEqual([...files], ['lounges.js']);
console.log('Airline review scopes OK:', Object.keys(scopes).length, 'scopes,', ids.size, 'items');
