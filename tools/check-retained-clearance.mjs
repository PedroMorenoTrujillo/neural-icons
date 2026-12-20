// Re-render credited symbols on a padded canvas to distinguish clearance from clipping.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const files = readFileSync('docs/qa/catalog-artwork.csv', 'utf8').trim().split('\n')
  .filter(row => row.split(',')[5] === 'separate-review')
  .flatMap(row => [row.split(',')[0], row.split(',')[0] + '-filled']);
assert.equal(files.length, 48);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const results = await page.evaluate(async list => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const results = [];
    for (const [name, xml] of list) {
      const svg = new DOMParser().parseFromString(xml, 'image/svg+xml').documentElement;
      if (svg.getAttribute('viewBox') !== '0 0 24 24') throw Error(name);
      svg.setAttribute('viewBox', '-6 -6 36 36');
      svg.setAttribute('width', '36');
      svg.setAttribute('height', '36');
      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
      await img.decode();
      for (const size of [16, 20, 24, 32, 96, 384]) {
        const pad = size / 4;
        const side = size + 2 * pad;
        canvas.width = canvas.height = side;
        ctx.drawImage(img, 0, 0, side, side);
        const pixels = ctx.getImageData(0, 0, side, side).data;
        let outside = 0, ink = 0;
        for (let i = 0; i < side * side; i++) {
          if (!pixels[i * 4 + 3]) continue;
          ink++;
          const x = i % side, y = Math.floor(i / side);
          if (x < pad || y < pad || x >= size + pad || y >= size + pad) outside++;
        }
        results.push({ name, size, outside, ink });
      }
    }
    return results;
  }, files.map(name => [name, readFileSync('packages/core/svg/' + name + '.svg', 'utf8')]));
  assert.equal(results.length, files.length * 6);
  assert.deepEqual(results.filter(r => !r.ink || r.outside), []);
  console.log(results.length + ' nonempty credited renders with no ink outside the original viewBox');
} finally {
  await browser.close();
}
