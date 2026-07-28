const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');

test('the page uses vertical proximity scroll snapping', () => {
  assert.match(html, /html\{[^}]*scroll-snap-type:\s*y proximity/);
});

test('only full content sections are scroll snap targets', () => {
  assert.match(html, /main\s*>\s*section\s*\{[^}]*scroll-snap-align:\s*start/);
  assert.doesNotMatch(html, /main\s*>\s*section\s*,\s*main\s*>\s*\.strip/);
  assert.doesNotMatch(html, /main\s*>\s*\.strip\s*,\s*footer/);
});
