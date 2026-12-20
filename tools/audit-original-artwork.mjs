// Run from the repository root with full history. Read old drawings only for comparison.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';

const source = 'packages/core/icons/icons.json';
const ledger = 'docs/qa/catalog-artwork.csv';
const read = file => readFileSync(file, 'utf8');
const snapshot = ref => JSON.parse(execFileSync('git', ['show', ref + ':' + source],
  { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }));
const before = snapshot('e3d474eca677298b3e5dd7b89f0a6c2440edd5e2');
const first = snapshot('47c56ec687b2d6bfef8c8f9ed9a71eff610bc997');
const second = snapshot('6431567f6812f16275b81ac10307cdcbe525f578');
const baseline = snapshot('cf8136bc740948302496d013c6f6ad22c0954cbc');
const current = JSON.parse(read(source));
const batches = JSON.parse(read('tools/neural-batches.json'));
const batch = new Map(Object.entries(batches).flatMap(([id, names]) => names.map(n => [n, id])));
assert.equal(batch.size, Object.values(batches).flat().length);
const brandReview = new Set(['airplay', 'bluetooth', 'bluetooth-connected', 'bluetooth-off',
  'bluetooth-searching', 'creative-commons']);
const family = name => name.replace(/-filled$/, '');
const indexed = list => new Map(list.map(icon => [icon.name, icon]));
const [pre, pr19, pr20, base, now] = [before, first, second, baseline, current].map(indexed);
assert.deepEqual([pre.size, pr19.size, pr20.size, base.size, now.size], [536, 1072, 4608, 4608, 4608]);
assert.deepEqual(second, baseline);
assert.deepEqual(current.map(i => i.name), baseline.map(i => i.name));
const retagged = new Set();
for (const [name, icon] of pre) assert.deepEqual(pr19.get(name), icon, name);
for (const [name, { tags, ...icon }] of pr19) {
  const { tags: nextTags, ...next } = pr20.get(name);
  assert.deepEqual(next, icon, name);
  if (JSON.stringify(tags) !== JSON.stringify(nextTags)) retagged.add(name);
}

const credits = new Map();
const sections = read('packages/core/THIRD-PARTY-NOTICES.md').split('## Lucide');
for (const [index, section] of sections.entries()) {
  for (const line of section.split('\n').filter(l => l.startsWith('- '))) {
    const name = line.split(' ')[1];
    assert.ok(base.has(name) && !pre.has(name) && pr19.has(name) === (index === 0), name);
    const credit = index === 0 ? 'Phosphor' : line.includes('legacy') ? 'Lucide legacy' : 'Lucide';
    if (credits.has(name)) assert.equal(credits.get(name), credit);
    credits.set(name, credit);
  }
}
assert.equal(credits.size, 2016);
const tokens = d => d.match(/[a-z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi)
  .map(t => Number.isFinite(Number(t)) ? Number(t) : t);
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
// Compare complete path sequences even when paint or viewport transforms differ.
const shape = i => hash([i.paths.map(tokens), i.elements]);
const fingerprint = i => hash([shape(i), i.stroke, i.fillRule, i.separatePaths, i.transform]);
const historical = new Map();
for (const icon of baseline) {
  const key = shape(icon);
  if (!historical.has(key)) historical.set(key, []);
  historical.get(key).push(icon.name);
}
const approvedIcons = indexed(snapshot('bd72d061'));
const fresh = new Set();
for (const icon of current) {
  const { name, paths, stroke, fillRule, transform, elements, separatePaths, ...meta } = icon;
  const previous = base.get(name);
  if (['01','02','03','04','05','06'].includes(batch.get(family(name)))) assert.deepEqual(icon, approvedIcons.get(name), name);
  if (!batch.has(family(name))) {
    assert.deepEqual(icon, previous, name);
    continue;
  }
  assert.deepEqual(meta, { category: previous.category, tags: previous.tags,
    ...(previous.variant ? { variant: previous.variant } : {}) }, name);
  assert.ok(!transform && !elements && !separatePaths && paths.length, name);
  if (name.endsWith('-filled')) {
    assert.equal(stroke, 'none');
    // The shipped SVG generator requires a lowercase close command for fill.
    assert.ok(paths.every(d => d.trim().endsWith('z')), name);
  } else assert.equal(stroke, undefined);
  const key = shape(icon);
  assert.ok(!historical.has(key) && !fresh.has(key), name + ' matches ' + historical.get(key));
  fresh.add(key);
}
assert.equal(fresh.size, batch.size * 2);
const rows = [['family','category','introduced','credit_at_baseline','retagged_in_20','status',
  'base_outline_sha256','base_filled_sha256','candidate_outline_sha256','candidate_filled_sha256',
  'same_paths_other_baseline_families','batch']];
const counts = {};
let crossCredit = 0;
for (const name of [...base.keys()].filter(n => n === family(n)).sort()) {
  const pair = [name, name + '-filled'];
  const origin = pre.has(name) ? 'pre-19' : pr19.has(name) ? '19' : '20';
  const credit = credits.get(name) ?? 'unlisted';
  const special = brandReview.has(name) || credit === 'Lucide legacy';
  if (special || pre.has(name)) assert.ok(!batch.has(name), name);
  const approved = ['01','02','03','04','05','06'].includes(batch.get(name));
  const status = approved ? 'redrawn-approved' : batch.has(name) ? 'redrawn-awaiting-review' : special ? 'separate-review'
    : pre.has(name) ? 'outside-batches' : 'pending';
  const matches = pair.flatMap(n => historical.get(shape(base.get(n))).filter(m => family(m) !== name));
  if (!credits.has(name) && matches.some(m => credits.has(family(m)))) crossCredit++;
  const key = [origin, credit, status].join(' ');
  counts[key] = (counts[key] ?? 0) + 1;
  rows.push([name, base.get(name).category, origin, credit, pair.some(n => retagged.has(n)), status,
    ...[base, now].flatMap(map => pair.map(n => fingerprint(map.get(n)))), matches.join('|'), batch.get(name) ?? '']);
}
assert.equal(rows.length, 2305);
const csv = rows.map(row => row.join(',')).join('\n') + '\n';
if (process.argv.includes('--check')) assert.ok(read(ledger) === csv, 'Stale artwork ledger');
else writeFileSync(ledger, csv);
console.log({ counts, crossCredit, retaggedGlyphs: retagged.size,
  retaggedFamilies: new Set([...retagged].map(family)).size, newDrawings: fresh.size });
