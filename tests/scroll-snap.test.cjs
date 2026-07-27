const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('index.html', 'utf8');

test('the page uses vertical proximity scroll snapping', () => {
  assert.match(html, /html\{[^}]*scroll-snap-type:\s*y proximity/);
});

test('primary page sections align to the start of the scroll viewport', () => {
  assert.match(html, /main\s*>\s*section[^{}]*\{[^}]*scroll-snap-align:\s*start/);
  assert.match(html, /main\s*>\s*\.strip[^{}]*\{[^}]*scroll-snap-align:\s*start/);
  assert.match(html, /footer[^{}]*\{[^}]*scroll-snap-align:\s*start/);
});
