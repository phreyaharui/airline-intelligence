'use strict';
// Read only the checked-out site's trusted data scripts, like tests/accrual.cjs.
// File names and expressions are fixed here, never supplied by the CLI.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const scopes = {
  profiles: '航空品牌與會籍', baggage: '票種與會員行李', access: '航空貴賓室資格',
  lounges: '航空館別與機場公告', alliances: '聯盟貴賓室規則',
  plans: '信用卡入場方案', cards: '信用卡貴賓室機場',
  earning: '哩程累積方向', awards: '自家升等與換票', partners: '夥伴升等與換票'
};

function load(files, result, setup = '') {
  const context = vm.createContext({}, {codeGeneration: {strings: false, wasm: false}});
  const run = (source, filename) => vm.runInContext(source, context, {filename, timeout: 3000});
  if (setup) run(setup, 'setup');
  for (const file of files) run(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), file);
  return JSON.parse(run('JSON.stringify(' + result + ')', 'export'));
}

function item(id, label, file, data, checked) {
  const links = new Set();
  function visit(value) {
    if (typeof value === 'string' && /^https?:\/\//i.test(value)) links.add(value);
    else if (value && typeof value === 'object') Object.values(value).forEach(visit);
  }
  visit(data);
  return {id, label, file, data, urls: [...links], ...(checked ? {checked} : {})};
}

// Resolve actual references. A changed URL behind a stable key must invalidate
// the previous check. Never attach the whole site's links to every item.
function resolve(links, ids) {
  return [...new Set(ids)].map(key => {
    if (!Object.hasOwn(links, key)) throw new Error('Missing source: ' + key);
    return links[key];
  });
}

function profiles() {
  const {airlines, catalogAdditions, regionalIntroductions, regionalOperators} = load(
    ['airlines.js', 'catalog.js'], '{airlines, catalogAdditions, regionalIntroductions, regionalOperators}');
  return [
    ...airlines.map(a => item(a.id, a.zh, 'airlines.js',
      {profile: a, intro: regionalIntroductions[a.id], operator: regionalOperators[a.id]})),
    ...catalogAdditions.map(a => item(a.id, a.zh, 'catalog.js', a, a.reviewed))
  ];
}

function travelItems(scope) {
  const {travel, serviceNotes, cabinBags, cabinBagSources} = load(
    ['travel.js', 'services.js'], '{travel, serviceNotes, cabinBags, cabinBagSources}');
  return Object.entries({...travel, ...serviceNotes}).map(([id, row]) => {
    const file = Object.hasOwn(travel, id) ? 'travel.js' : 'services.js';
    const fields = Object.entries(row).filter(([key]) =>
      /^(lounge|venue$|access$|guest$|label$)/.test(key) === (scope === 'access'));
    const data = Object.fromEntries(fields);
    // travel.checked describes checked baggage, not a verification date.
    if (scope === 'access') return item(id, id + ' 入場資格', file, data, row.loungeReviewed);
    return item(id, id + ' 行李', file, {data, cabins: cabinBags[id], sources: cabinBagSources[id]});
  });
}

function lounges() {
  const {records, links, airports, advisories} = load(['lounges.js'], 'loungeGuide');
  const items = Object.entries(records).map(([id, record]) => {
    // Hash the resolved references so renumbering the link table changes nothing.
    const stations = record.stations.map(s => ({
      ...s, airport: airports[s.code], links: resolve(links, s.links)
    }));
    return item(id, id + ' 航空館別', 'lounges.js',
      {...record, guide: resolve(links, [record.guide])[0], stations}, record.reviewed);
  });
  // A station notice may exist even if the airline has no confirmed lounge.
  for (const [id, notices] of Object.entries(advisories)) {
    for (const [code, notice] of Object.entries(notices)) {
      items.push(item(id + '.' + code, notice.title, 'lounges.js',
        {...notice, airport: airports[code], links: resolve(links, notice.links)}));
    }
  }
  return items;
}

function alliances() {
  // Skip the date-sensitive station and UI transformations, keep static rules.
  const members = load(['airlines.js'], 'airlines');
  const {networkLoungePolicies, allianceExceptions} = load(
    ['lounge-rules.js'], '{networkLoungePolicies, allianceExceptions}',
    'const airlines = [], loungeGuide = {records:{}};');
  return Object.entries(networkLoungePolicies).map(([id, policy]) => {
    const exceptions = Object.fromEntries(members.filter(a => a.alliance === id && allianceExceptions[a.id])
      .map(a => [a.id, allianceExceptions[a.id]]));
    return item(id, policy.name, 'lounge-rules.js', {policy, exceptions});
  });
}

function cards(scope) {
  const files = ['cards/data.js', 'cards/cards.js'];
  if (scope === 'plans') {
    const {links, accessPlans, amexComparison, unionPay} = load(files,
      '{links: cardLoungeGuide.links, accessPlans, amexComparison, unionPay: unionPayTerms.toString()}');
    const items = Object.entries(accessPlans).map(([id, plan]) => item(id, plan.label, 'cards/cards.js',
      {plan, sources: resolve(links, [plan.terms,...(plan.reviewRefs||[])]), ...(['uhk', 'uprestige'].includes(id) ? {unionPay} : {})}));
    items.push(item('amex-comparison', '美運卡別比較', 'cards/cards.js',
      {amexComparison, sources: resolve(links, amexComparison.flatMap(row => row.at(-1)))}));
    return items;
  }
  const {guide, accessPlans, details} = load(files, `{
    guide: cardLoungeGuide, accessPlans,
    details: cardLoungeGuide.rooms.map(room => amexIds.map(id => amexEntry(room, id)).filter(Boolean))
  }`);
  const {rooms, pending, amexNotices, links, airports} = guide;
  const grouped = Object.groupBy([
    ...rooms.map((room, i) => ({...room, details: details[i]})),
    ...pending.map(room => ({...room, pending: true})),
    ...amexNotices.map(room => ({...room, notice: true}))
  ], r => r.code);
  return Object.entries(grouped).map(([code, entries]) => {
    const refs = [];
    for (const r of entries) {
      refs.push(...(r.sources || []));
      if (r.centurionReview) refs.push(r.centurionReview.source);
      if (r.program) refs.push(accessPlans[r.program].terms);
      for (const detail of r.details || []) refs.push(...detail.sources);
      for (const [key, m] of Object.entries(r.methods || {})) {
        refs.push(accessPlans[key].terms);
        if (m.source) refs.push(m.source);
        if (m.terms) refs.push(m.terms);
      }
    }
    // updated and amexUpdated are page-level, not airport-level review dates.
    return item(code, airports[code][0], 'cards/data.js',
      {airport: airports[code], entries, sources: resolve(links, refs)});
  });
}

function earning() {
  const {creditPrograms, crossAccruals, partnerAccruals, creditExceptions} = load(['earning.js'],
    '{creditPrograms, crossAccruals, partnerAccruals, creditExceptions}');
  return Object.entries({crossAccruals, partnerAccruals, creditExceptions}).flatMap(([kind, rows]) =>
    rows.map(row => item(row.fly + '-' + row.to, row.fly + ' → ' + row.to, 'earning.js',
      {kind, row, program: creditPrograms[row.to]}, row.reviewed)));
}

function read(scope) {
  switch (scope) {
    case 'profiles': return profiles();
    case 'baggage':
    case 'access': return travelItems(scope);
    case 'lounges': return lounges();
    case 'alliances': return alliances();
    case 'plans':
    case 'cards': return cards(scope);
    case 'earning': return earning();
    case 'awards': {
      const awards = load(['awards/data.js', 'awards/krisflyer.js'], 'awards');
      return Object.entries(awards).map(([id, data]) => item(id, id + ' 自家', 'awards/data.js', data));
    }
    case 'partners': {
      const {programs, aliases, extra} = load(['awards/partners.js'], 'partnerData');
      return Object.entries(programs).map(([id, data]) => {
        const shared = Object.keys(aliases).filter(key => aliases[key] === id);
        const carriers = [...(data.t || []), ...(data.u || [])].flatMap(r => r.to);
        const names = Object.fromEntries(carriers.filter(k => Object.hasOwn(extra, k)).map(k => [k, extra[k]]));
        return item(id, id + ' 夥伴', 'awards/partners.js', {data, shared, names});
      });
    }
    default: throw new Error('Unknown scope: ' + scope);
  }
}
module.exports = {scopes, read};
