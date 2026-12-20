// Compare rendered output only after design. Never use baseline SVGs as drawing inputs.
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const base = 'cf8136bc740948302496d013c6f6ad22c0954cbc';
const dir = 'packages/core/svg/';
const families = readFileSync('docs/qa/catalog-artwork.csv', 'utf8').trim().split('\n')
  .slice(1).map(row => row.split(','));
const variants = name => [name, name + '-filled'];
const old = families.flatMap(([name]) => variants(name));
const changed = families.filter(row => row[5].startsWith('redrawn-')).flatMap(([name]) => variants(name));
assert.equal(old.length, 4608);
assert.ok(changed.length);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const seen = new Map();
  const matches = [];
  for (const [source, names] of [['baseline', old], ['candidate', changed]]) {
    for (let i = 0; i < names.length; i += 128) {
      const part = names.slice(i, i + 128);
      const files = part.map(n => dir + n + '.svg');
      let svgs;
      if (source === 'baseline') {
        const bytes = execFileSync('git', ['cat-file', '--batch'], {
          input: files.map(f => base + ':' + f + '\n').join(''), maxBuffer: 8 * 1024 * 1024
        });
        let start = 0;
        svgs = files.map(() => {
          const newline = bytes.indexOf(10, start);
          const [, type, size] = bytes.toString('ascii', start, newline).split(' ');
          assert.equal(type, 'blob');
          start = newline + 1;
          const xml = bytes.toString('utf8', start, start + Number(size));
          start += Number(size) + 1;
          return xml;
        });
        assert.equal(start, bytes.length);
      } else {
        svgs = files.map(file => readFileSync(file, 'utf8'));
      }
      const keys = await page.evaluate(async list => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 96;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        const result = [];
        for (const xml of list) {
          const image = new Image();
          image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
          await image.decode();
          ctx.clearRect(0, 0, 96, 96);
          ctx.drawImage(image, 0, 0, 96, 96);
          result.push(canvas.toDataURL());
        }
        return result;
      }, svgs);
      for (const [j, key] of keys.entries()) {
        const label = source + '/' + part[j];
        if (source === 'candidate' && seen.has(key)) matches.push([label, seen.get(key)]);
        if (!seen.has(key)) seen.set(key, label);
      }
    }
  }
  console.log({ baseline: old.length, candidate: changed.length, matches });
  assert.deepEqual(matches, []);
} finally {
  await browser.close();
}
