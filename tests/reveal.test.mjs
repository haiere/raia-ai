// Mode tampilan teks bertahap: teks tidak boleh hilang, dan paragraf tidak tampil setengah-setengah.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createTokenStream } from '../js/chat.js';

function harness() {
  globalThis.window = globalThis.window || {};
  const queue = [];
  globalThis.requestAnimationFrame = (fn) => { queue.push(fn); return queue.length; };
  globalThis.cancelAnimationFrame = () => {};
  const body = { innerHTML: '' };
  const runFrames = () => { let n = 0; while (queue.length && n < 500) { queue.shift()(); n += 1; } };
  return { body, queue, runFrames };
}

test('word mode reveals a partial word first and the full text after flush', () => {
  const { body, queue, runFrames } = harness();
  const msg = { content: '' };
  const stream = createTokenStream(msg, { getBody: () => body, mode: 'word' });
  stream.push('Halo dunia ini ');
  queue.shift()();
  assert.ok(body.innerHTML.includes('Halo'));
  assert.ok(!body.innerHTML.includes('dunia'));
  stream.flush();
  runFrames();
  assert.ok(body.innerHTML.includes('dunia ini'));
  assert.equal(msg.content, 'Halo dunia ini ');
});

test('paragraph mode hides an unfinished paragraph until flush', () => {
  const { body, runFrames } = harness();
  const msg = { content: '' };
  const stream = createTokenStream(msg, { getBody: () => body, mode: 'paragraph' });
  stream.push('Paragraf satu.\n\nParagraf dua belum');
  runFrames();
  assert.ok(body.innerHTML.includes('Paragraf satu.'));
  assert.ok(!body.innerHTML.includes('belum'));
  stream.flush();
  assert.ok(body.innerHTML.includes('Paragraf dua belum'));
});

test('off mode keeps the old behaviour: whole text on the next frame', () => {
  const { body, queue } = harness();
  const msg = { content: '' };
  const stream = createTokenStream(msg, { getBody: () => body, mode: 'off' });
  stream.push('Halo');
  stream.push(' dunia');
  queue.shift()();
  assert.ok(body.innerHTML.includes('Halo dunia'));
});
