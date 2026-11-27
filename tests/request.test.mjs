// Memori chat harus ikut terkirim di setiap format provider; validasi konfigurasi harus menolak input kosong.
import { test } from 'node:test';
import assert from 'node:assert/strict';

globalThis.window = globalThis.window || { I18N: { t: (k) => k }, matchMedia: () => ({ matches: false }) };
globalThis.localStorage = globalThis.localStorage || {
  _m: new Map(),
  getItem(k) { return this._m.has(k) ? this._m.get(k) : null; },
  setItem(k, v) { this._m.set(k, String(v)); },
  removeItem(k) { this._m.delete(k); }
};

const { buildRequest } = await import('../js/provider.js');
const { validateConfig } = await import('../providers/registry.js');

const history = [{ role: 'user', content: 'Halo' }];
const MEMO = 'Saya sedang belajar Rust.';

function systemTextOf(provider, body) {
  if (provider === 'Gemini (Google)') return body.systemInstruction.parts[0].text;
  if (provider === 'Claude (Anthropic)') return body.system;
  if (provider === 'Perplexity') return body.messages[0].content;
  return body.messages[0].content;
}

const cases = [
  ['Gemini (Google)', 'gemini-2.5-flash-lite', 'key-gemini'],
  ['Claude (Anthropic)', 'claude-sonnet-5', 'key-claude'],
  ['OpenAI', 'gpt-4o', 'key-openai'],
  ['OpenRouter', 'openai/gpt-5.6', 'key-or'],
  ['Perplexity', 'sonar', 'key-pplx'],
];

for (const [provider, model, apiKey] of cases) {
  test(`memory is included in the system text for ${provider}`, () => {
    const req = buildRequest({ provider, model, apiKey, baseUrl: '', proxyUrl: '', temp: 0.7, maxTokens: 256, memoryText: MEMO }, history);
    const body = JSON.parse(req.body);
    assert.ok(systemTextOf(provider, body).includes(MEMO), `${provider} did not send memory`);
  });

  test(`no memory means the plain system prompt for ${provider}`, () => {
    const req = buildRequest({ provider, model, apiKey, baseUrl: '', proxyUrl: '', temp: 0.7, maxTokens: 256, memoryText: '' }, history);
    const body = JSON.parse(req.body);
    assert.ok(!systemTextOf(provider, body).includes('Catatan dari pengguna'));
  });
}

test('validateConfig rejects a missing model, a model with spaces, and a missing key', () => {
  assert.deepEqual(validateConfig({ provider: 'OpenAI', model: '', apiKey: 'k' }), { code: 'model' });
  assert.deepEqual(validateConfig({ provider: 'OpenAI', model: 'gpt 4o', apiKey: 'k' }), { code: 'model' });
  assert.deepEqual(validateConfig({ provider: 'OpenAI', model: 'gpt-4o', apiKey: '' }), { code: 'key' });
});

test('validateConfig accepts a valid config and the default free proxy without a key', () => {
  assert.equal(validateConfig({ provider: 'OpenAI', model: 'gpt-4o', apiKey: 'k' }), null);
  assert.equal(validateConfig({ provider: 'Gemini (Google)', model: 'gemini-2.5-flash-lite', apiKey: '' }), null);
});

test('validateConfig rejects an unknown provider', () => {
  assert.deepEqual(validateConfig({ provider: 'Nope', model: 'x', apiKey: 'k' }), { code: 'provider' });
});

test('describeError always carries a technical detail for developer mode', async () => {
  const { describeError, ApiError } = await import('../js/provider.js');
  const info = describeError(new ApiError(429, 'quota habis dari server', 'quota'), 'OpenAI');
  assert.ok(info.title && info.body);
  assert.equal(info.detail, 'quota habis dari server');
  const net = describeError(new TypeError('Failed to fetch'), 'OpenAI');
  assert.equal(net.detail, 'Failed to fetch');
});
