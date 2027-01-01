/* Turning one's head with a finger and with a mouse (js/controls.js). The times are given, so that a slow machine measures the same. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import vm from 'node:vm';

const read = f => fs.readFileSync(new URL('../../' + f, import.meta.url), 'utf8'), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const world = ({ width = 411, height = 806, calm = false } = {}) => { const on = {}, listen = { addEventListener() {} }, OW = { sky: { clamp, smooth: (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); } } }, ctx = { window: { OW }, OW, console, performance, innerWidth: width, innerHeight: height, document: { activeElement: null }, matchMedia: () => ({ matches: calm }), THREE: { Matrix4: class {}, Euler: class {}, Vector3: class {}, Quaternion: class {} }, ...listen };
  vm.createContext(ctx); for (const f of ['js/geo.js', 'js/controls.js']) vm.runInContext(read(f), ctx); OW.controls.init({ addEventListener: (t, f) => { on[t] = f; }, focus() {}, setPointerCapture() {} }); const cam = OW.cam; cam.agl = 1.7; cam.h = 200; cam.mode = 'walk';
  const go = (x0, y0, x1, y1, ms, { type = 'touch', rest = 0 } = {}) => { cam.heading = 180; cam.pitch = 0; const n = Math.max(1, Math.round(ms / 16)), ev = (t, x, y) => ({ pointerId: 1, pointerType: type, type: t, clientX: x, clientY: y, timeStamp: 0, button: 0 }); on.pointerdown({ ...ev('pointerdown', x0, y0), timeStamp: 1000 }); for (let i = 1; i <= n; i++) on.pointermove({ ...ev('pointermove', x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n), timeStamp: 1000 + i * 16 }); const under = [cam.heading - 180, cam.pitch]; on.pointerup({ ...ev('pointerup', x1, y1), timeStamp: 1000 + n * 16 + rest }); for (let i = 0; i < 90; i++) OW.controls.runOn(1 / 60); return { under, after: [cam.heading - 180, cam.pitch] }; };
  return { OW, cam, go }; };

describe('turning one’s head', () => {
  test('on a phone one quick swipe is about half a turn, in a room as anywhere', () => { const { go } = world(), r = go(370, 300, 40, 300, 220); assert.ok(r.under[0] > 110 && r.under[0] < 150, r.under[0]); assert.ok(r.after[0] > 150 && r.after[0] < 195, r.after[0]); assert.ok(Math.abs(r.after[1]) < 1); });
  test('a slow finger turns gently, and the picture stays where it let go', () => { const { go } = world(), r = go(300, 300, 100, 300, 1600); assert.ok(r.under[0] > 25 && r.under[0] < 50, r.under[0]); assert.ok(r.after[0] - r.under[0] < 9, 'it ran on'); const hair = go(200, 300, 190, 300, 200); assert.ok(hair.after[0] < 4, hair.after[0]); });
  test('a finger that comes to rest stops dead, and so does whoever wants little motion', () => { const a = world().go(370, 300, 40, 300, 220, { rest: 120 }); assert.equal(a.after[0], a.under[0]); const b = world({ calm: true }).go(370, 300, 40, 300, 220); assert.equal(b.after[0], b.under[0]); });
  test('up and down it goes less far, and never over', () => { const { go } = world(), r = go(200, 250, 200, 520, 300); assert.ok(r.under[1] > 20 && r.under[1] < 45, r.under[1]); assert.ok(r.after[1] < 60, r.after[1]); assert.ok(go(200, 10, 200, 800, 200).after[1] <= 88); });
  test('with a mouse the picture sticks to the pointer as before', () => { const { go, cam } = world({ width: 1280, height: 800 }), r = go(800, 300, 500, 300, 200, { type: 'mouse' }); assert.ok(Math.abs(r.under[0] - (300 * cam.fov) / 800) < 0.01, r.under[0]); assert.equal(r.after[0], r.under[0]); });
  test('held sideways it is no faster than it must be', () => { const r = world({ width: 806, height: 411 }).go(700, 200, 300, 200, 250); assert.ok(r.after[0] > 90 && r.after[0] < 190, r.after[0]); });
});
