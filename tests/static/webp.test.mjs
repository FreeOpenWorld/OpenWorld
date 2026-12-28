/* Heights come packed into pictures without loss. Where a browser does not hand out the exact dots of a picture
   (seen in Safari on a Mac), the page unpacks the file by hand (js/worker.js, unpackWebp). The pictures here were made with the reference encoder by
   tests/tools/make-webp.py, which wrote down a checksum of their dots. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const src = fs.readFileSync(new URL('../../js/worker.js', import.meta.url), 'utf8'), LIST = JSON.parse(fs.readFileSync(new URL('./fixtures/webp.json', import.meta.url), 'utf8'));
const from = src.indexOf('  const PLANE = '), to = src.indexOf('  async function unpackPng(ab)'), unpack = new Function(src.slice(from, to) + '\nreturn unpackWebp;')();
const bytes = o => { const b = Buffer.from(o.file, 'base64'); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); };
const total = p => { let s = 2166136261; for (let i = 0; i < p.w * p.h * 4; i += 4) for (const k of [p.r, 1, 2 - p.r, 3]) s = Math.imul(s ^ p.d[p.off + i + k], 16777619) >>> 0; return s; };

describe('a picture without loss, unpacked by hand', () => {
  for (const o of LIST) test(o.name, () => { const p = unpack(bytes(o)); assert.deepEqual([p.w, p.h], [o.w, o.h]); assert.equal(p.stride, o.w * 4); assert.equal(total(p), o.sum); });
  test('a file that is cut off or is something else is refused, and quickly', () => {
    const whole = bytes(LIST.find(o => o.name === 'copies')), t = Date.now();
    for (const b of [new ArrayBuffer(0), new Uint8Array(40).buffer, whole.slice(0, 25), whole.slice(0, whole.byteLength >> 1), new TextEncoder().encode('<html>no such tile</html>'.repeat(9)).buffer]) assert.throws(() => unpack(b));
    const r = new Uint8Array(whole.slice(0)); let seed = 1; for (let k = 0; k < 60; k++) { const c = r.slice(); for (let i = 0; i < 4; i++) { seed = Math.imul(seed, 48271) >>> 0; c[21 + (seed % (c.length - 21))] ^= 1 << (seed >>> 29); } try { unpack(c.buffer); } catch (e) { /* refused, which is right */ } }
    assert.ok(Date.now() - t < 20000, 'damaged files must not hold the painter up'); });
  test('the painters try the browser first, prove it once, and turn to the old source last', () => { const a = src.indexOf('const demTile ='), b = src.slice(a, a + 1800); assert.ok(b.indexOf('await pixels(') < b.indexOf('unpackWebp(ab)') && b.indexOf('unpackWebp(ab)') < b.indexOf('elevation-tiles-prod')); assert.ok(/!px \|\| !proven/.test(b) && /alike\(px, own\)/.test(b)); });
});
