const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

function classList(initial = []) {
  const values = new Set(initial);
  return {
    add: (...names) => names.forEach((name) => values.add(name)),
    remove: (...names) => names.forEach((name) => values.delete(name)),
    contains: (name) => values.has(name),
  };
}

function loadLoaderScript(html) {
  const match = html.match(/\/\* ---- Loading screen:[\s\S]*?(\(function\(\)\{[\s\S]*?\}\)\(\);)/);
  assert.ok(match, 'loader script should exist');
  return match[1];
}

test('video end reveals the hero and unlocks scrolling without waiting for window load', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const listeners = {};
  const timers = [];
  const loaderClasses = classList();
  const bodyClasses = classList(['is-loading']);
  const video = {
    addEventListener: (name, callback) => { listeners[name] = callback; },
    play: () => Promise.resolve(),
  };
  const loader = {
    classList: loaderClasses,
    querySelector: (selector) => selector === 'video' ? video : null,
  };
  const context = {
    document: {
      readyState: 'loading',
      body: { classList: bodyClasses },
      getElementById: (id) => id === 'loader' ? loader : null,
    },
    addEventListener: (name, callback) => { listeners[`window:${name}`] = callback; },
    setTimeout: (callback, delay) => { timers.push({ callback, delay }); return timers.length; },
    Date: { now: () => 1000 },
  };

  vm.runInNewContext(loadLoaderScript(html), context);
  assert.equal(typeof listeners.ended, 'function', 'video ended handler should be registered');

  listeners.ended();
  timers.filter(({ delay }) => delay <= 1000).forEach(({ callback }) => callback());

  assert.equal(loaderClasses.contains('done'), true, 'loader should be hidden as soon as the video ends');
  assert.equal(bodyClasses.contains('is-loading'), false, 'page scrolling should be unlocked as soon as the video ends');
});

test('loading state is present in markup and locks page scrolling', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  assert.match(html, /<body class="is-loading">/);
  assert.match(html, /body\.is-loading\s*\{[^}]*overflow\s*:\s*hidden/);
});
