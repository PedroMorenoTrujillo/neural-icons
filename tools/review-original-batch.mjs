import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const names = ['backpack', 'coffee', 'gift', 'cassette-tape', 'microwave', 'washing-machine'];
const sizes = [16, 20, 24, 32, 80];
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 900, height: 780 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
  const row = name => '<section><strong>' + name + '</strong>' + sizes.map(size =>
    '<div>' + ['', '-filled'].map(suffix => readFileSync('packages/core/svg/' + name + suffix + '.svg', 'utf8')
      .replace('width="24" height="24"', 'width="' + size + '" height="' + size + '"')).join('') + '</div>').join('') + '</section>';
  await page.setContent(`<style>
  body{margin:0;font:15px system-ui}
  article{background:#fff;color:#1658b6;padding:12px 24px}
  article+article{background:#132037;color:#9cc8ff}
  section{display:grid;grid-template-columns:172px 116px 116px 116px 130px 1fr;height:100px;align-items:center;border-bottom:1px solid #838fa833}
  div{display:flex;align-items:center;justify-content:center;gap:16px}
  header{height:36px;display:grid;grid-template-columns:172px 116px 116px 116px 130px 1fr;align-items:center}
  </style>` + ['Light','Dark'].map(theme => '<article><header><b>' + theme + ' · Neural</b>' +
    sizes.map(n => '<div>' + n + ' px</div>').join('') + '</header>' + names.map(row).join('') + '</article>').join(''));
  const checks = await page.locator('svg').evaluateAll(nodes => nodes.map(svg => {
    const b = svg.getBBox();
    return b.width > 0 && b.height > 0 && b.x >= 1 && b.y >= 1 &&
      b.x + b.width <= 23 && b.y + b.height <= 23 &&
      svg.getAttribute('viewBox') === '0 0 24 24';
  }));
  assert.deepEqual(errors, []);
  assert.equal(checks.length, names.length * sizes.length * 4);
  assert.ok(checks.every(Boolean));
  await page.screenshot({path:'docs/qa/original-batch-01.png',fullPage:true});
  console.log(checks.length + ' rendered SVGs checked for geometry bounds and viewBox');
} finally { await browser.close(); }
