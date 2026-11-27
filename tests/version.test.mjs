// Memastikan satu sumber versi (js/version.js) konsisten dengan artefak lain.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { APP_VERSION } from '../js/version.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

test('version format is semver-like', () => {
  assert.match(APP_VERSION, /^\d+\.\d+\.\d+$/);
});

test('package.json version matches the single source', () => {
  assert.equal(JSON.parse(read('package.json')).version, APP_VERSION);
});

test('README version badge matches the single source', () => {
  assert.match(read('README.md'), new RegExp(`Version-v${APP_VERSION.replace(/\./g, '\\.')}-`));
});

test('structured data softwareVersion matches the single source', () => {
  const m = read('index.html').match(/"softwareVersion":\s*"([^"]+)"/);
  assert.ok(m, 'softwareVersion missing from index.html');
  assert.equal(m[1], APP_VERSION);
});

test('no hardcoded version literals remain in runtime code', () => {
  const files = ['script.js', 'i18n.js', 'raia-proxy/worker.js', ...['provider', 'router', 'ui', 'settings', 'chat'].map((f) => `js/${f}.js`)];
  // Komentar sejarah (mis. "seperti v1.2.4") boleh ada; yang dilarang adalah
  // nomor versi sebagai string literal di kode, karena itu yang bisa tertinggal saat rilis.
  for (const f of files) {
    assert.doesNotMatch(read(f), /['"`]\d+\.\d+\.\d+['"`]/, `${f} hardcodes a version string`);
  }
});
