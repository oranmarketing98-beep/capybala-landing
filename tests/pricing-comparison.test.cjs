const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');

test('pricing compares the old counter setup with Capybala', () => {
  assert.match(html, /class="pricing-compare"/);
  assert.match(html, /class="compare-column old"/);
  assert.match(html, /class="compare-divider"[^>]*>\s*<span>VS<\/span>/);
  assert.match(html, /class="compare-column better"/);
  assert.match(html, /הדרך הישנה/);
  assert.match(html, /הדרך הטובה יותר/);
  assert.match(html, /assets\/pricing-old\.webp/);
  assert.match(html, /assets\/pricing-capy\.webp/);
  assert.match(html, /1,140\s*₪/);
  assert.match(html, /199\s*₪/);
  assert.match(html, /941\s*₪/);
});

test('comparison footer shows the upfront and monthly costs', () => {
  assert.match(html, /class="compare-bottom"/);
  assert.match(html, /עלות התחלתית/);
  assert.match(html, /129\s*₪/);
  assert.match(html, /לחודש/);
});
