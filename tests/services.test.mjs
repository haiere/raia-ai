// Layanan murni: memori per chat dan aturan penyedia cadangan.
import { test } from 'node:test';
import assert from 'node:assert/strict';

globalThis.window = globalThis.window || { I18N: { t: (k) => k }, matchMedia: () => ({ matches: false }) };

const { normalizeMemory, memoryPromptText } = await import('../services/memoryService.js');
const { isRetryable, pickFallback } = await import('../services/chatService.js');
const { ApiError } = await import('../js/provider.js');

test('normalizeMemory clamps length and defaults to enabled', () => {
  assert.deepEqual(normalizeMemory(undefined), { enabled: true, text: '' });
  assert.equal(normalizeMemory({ text: 'x'.repeat(5000) }).text.length, 2000);
  assert.equal(normalizeMemory({ enabled: false, text: 'a' }).enabled, false);
});

test('memoryPromptText is empty when memory is off or blank', () => {
  assert.equal(memoryPromptText({ enabled: false, text: 'catatan' }), '');
  assert.equal(memoryPromptText({ enabled: true, text: '   ' }), '');
  assert.equal(memoryPromptText({ enabled: true, text: '  Rust  ' }), 'Rust');
});

test('isRetryable allows transient errors only', () => {
  assert.equal(isRetryable(new TypeError('Failed to fetch')), true);
  assert.equal(isRetryable(new ApiError(429, '', 'rate_limited')), true);
  assert.equal(isRetryable(new ApiError(503, '', 'server')), true);
  assert.equal(isRetryable(new ApiError(401, '', 'auth')), false);
  assert.equal(isRetryable(new ApiError(400, '', 'validation')), false);
  assert.equal(isRetryable(new Error('other')), false);
});

test('pickFallback returns a custom provider config with its own key', () => {
  const custom = { 'custom:abc': { apiKey: 'k2', model: 'm2', baseUrl: 'https://x.example/v1' } };
  const find = (k) => (custom[k] ? custom[k] : null);
  const base = { provider: 'OpenAI', model: 'gpt-4o', apiKey: 'k1', baseUrl: '' };
  const fb = pickFallback(base, 'custom:abc', find);
  assert.equal(fb.provider, 'custom:abc');
  assert.equal(fb.apiKey, 'k2');
  assert.equal(fb.model, 'm2');
  assert.equal(pickFallback(base, '', find), null);
  assert.equal(pickFallback({ ...base, provider: 'custom:abc' }, 'custom:abc', find), null);
  assert.equal(pickFallback(base, 'custom:none', find), null);
});
