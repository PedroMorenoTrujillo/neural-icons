// Exercise the exact public subpaths of a locally packed build, outside the workspace.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const dir = mkdtempSync(join(tmpdir(), 'neural-artwork-'));
try {
  const pkg = JSON.parse(readFileSync('packages/core/icons/icons.json', 'utf8'));
  const names = readFileSync('docs/qa/catalog-artwork.csv', 'utf8').split('\n')
    .filter(row => row.includes(',redrawn-')).map(row => row.split(',')[0]);
  const expected = pkg.filter(i => names.includes(i.name.replace(/-filled$/, '')));
  writeFileSync(join(dir, 'expected.json'), JSON.stringify(expected));
  writeFileSync(join(dir, 'package.json'), '{"private":true}');
  const archive = execFileSync('npm', ['pack', './dist/packages/core', '--pack-destination', dir,
    '--silent', '--ignore-scripts'], { encoding: 'utf8' }).trim();
  execFileSync('npm', ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund',
    join(dir, archive)], { cwd: dir });
  writeFileSync(join(dir, 'check.mjs'), `
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { neuralIcons } from '@neural-icons/core/catalog';
const expected = JSON.parse(readFileSync('expected.json', 'utf8'));
assert.ok(expected.length >= 12);
assert.equal(neuralIcons.length, 4608);
for (const { name, paths, category, tags } of expected) {
  const entry = await import('@neural-icons/core/icons/' + name);
  assert.equal(Object.keys(entry).length, 1);
  const [icon] = Object.values(entry);
  assert.equal(icon.name, name);
  assert.deepEqual(icon.paths, paths);
  assert.deepEqual(icon.tags, tags);
  assert.equal(icon.category, category);
  assert.equal(icon, neuralIcons.find(i => i.name === name));
  const svg = readFileSync(new URL(import.meta.resolve('@neural-icons/core/svg/' + name + '.svg')), 'utf8');
  const filled = name.endsWith('-filled');
  assert.ok(svg.includes(filled ? 'fill="currentColor"' : 'stroke="currentColor"'), name);
  // Filled counters share a compound path under the evenodd fill rule.
  const svgPaths = filled ? [paths.join(' ')] : paths;
  assert.deepEqual([...svg.matchAll(/ d="([^"]+)"/g)].map(m => m[1]), svgPaths);
}
console.log('Verified ' + expected.length + ' granular modules, SVGs and catalog identities in isolated package');
`);
  execFileSync(process.execPath, ['check.mjs'], { cwd: dir, stdio: 'inherit' });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
