/* What people set down, checked without a browser: solid bodies, halls, furniture, figures, builds from Minecraft. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../', import.meta.url)), read = f => fs.readFileSync(root + f, 'utf8'), plain = x => JSON.parse(JSON.stringify(x));
class V3 { set() { return this; } } class Any { constructor() {} }
const short = (s, n = 220) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n) + '…' : s; };
const load = (...files) => { const ctx = { window: {}, console, TextEncoder, TextDecoder, Response, Blob, DecompressionStream, URL, setTimeout, clearTimeout, addEventListener() {}, document: { createElement: () => ({}) }, THREE: { Vector3: V3, Matrix4: Any, Euler: Any } }; ctx.window.OW = { cam: { lat: 50, lon: 14, h: 2, heading: 0 }, help: { short, esc: s => s }, layers: { byId: new Map() }, here: {}, net: {} }; vm.createContext(ctx); for (const f of files) vm.runInContext(read(f), ctx); return ctx.window.OW; };

describe('things set down are solid (js/solid.js)', () => {
  const OW = load('js/geo.js', 'js/solid.js'), G = OW.geo, S = OW.solid;
  /* a box from corner to corner as twelve triangles */
  const box = (x0, y0, z0, x1, y1, z1) => { const v = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], q = [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [3, 2, 6, 7], [0, 3, 7, 4], [1, 2, 6, 5]]; return q.flatMap(([a, b, c, d]) => [a, b, c, a, c, d].flatMap(i => v[i])); };
  const lat = 50.1, lon = 14.39, spot = (e, n) => G.offset(lat, lon, e, n), at = { lat, lon, h: 200, turn: 0, s: 1 }, body = S.add({ tris: new Float32Array([...box(-3, 0, -0.1, 3, 3, 0.1), ...box(-3, 0, 1, 3, 0.4, 3)]), at: () => at });
  const near = (a, b, d = 0.02) => assert.ok(Math.abs(a - b) < d, `${a} is not ${b}`);
  test('a wall pushes you out on the side you come from, and only as far as it must', () => { const p = spot(0, 0.3), o = S.push(p[0], p[1], 200.45, 201.9, 0.4); near(o[0], 0); near(o[1], 0.2); const q = spot(0, -0.3); near(S.push(q[0], q[1], 200.45, 201.9, 0.4)[1], -0.2); });
  test('a step away it leaves you alone, and so does a wall that ends below your knees', () => { const p = spot(0, 0.6); assert.deepEqual(plain(S.push(p[0], p[1], 200.45, 201.9, 0.4)), [0, 0]); const q = spot(0, -0.8); assert.deepEqual(plain(S.push(q[0], q[1], 200.45, 201.9, 0.4)), [0, 0]); });
  test('a low block carries you, and the highest thing under your feet counts', () => { const p = spot(0, -2); near(S.floor(p[0], p[1], 200.9), 200.4); assert.equal(S.floor(p[0], p[1], 199.9), null); const q = spot(0, -6); assert.equal(S.floor(q[0], q[1], 205), null); });
  test('turned, enlarged and moved, it is solid where it stands now', () => { Object.assign(at, { turn: 90, s: 2 }); const p = spot(0.5, 0), o = S.push(p[0], p[1], 200.45, 201.9, 0.4); near(Math.abs(o[0]), 0.1, 0.03); near(o[1], 0, 0.03); Object.assign(at, { turn: 0, s: 1 }); });
  test('taken away, nothing is left of it', () => { body.off(); const p = spot(0, 0.1); assert.deepEqual(plain(S.push(p[0], p[1], 200.45, 201.9, 0.4)), [0, 0]); });
});

describe('a gallery holds its pictures (js/room.js)', () => {
  const OW = load('js/geo.js', 'js/solid.js', 'js/room.js'), P = OW.room.plan;
  for (const n of [1, 2, 3, 5, 9, 10, 11, 13, 24, 60, 120]) test(`${n}: a place for each on a wall, none on another, all inside`, () => { const q = P(n); assert.equal(q.slots.length, n); for (const [x, z, nx, nz] of q.slots) { assert.ok(Math.abs(x) <= q.W / 2 && Math.abs(z) <= q.D / 2, 'outside'); assert.equal(Math.hypot(nx, nz), 1); assert.ok(Math.abs(x + nx) < q.W / 2 && Math.abs(z + nz) < q.D / 2, 'faces a wall'); } for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const [x, z, u, v] = q.slots[a], [X, Z, U, W] = q.slots[b]; if (u === U && v === W) assert.ok(Math.hypot(x - X, z - Z) > 2.2, `pictures ${a} and ${b} overlap`); } });
});

describe('furniture is a list of known pieces, read with care (js/furnish.js)', () => {
  const OW = load('js/geo.js', 'js/make.js', 'js/furnish.js'), F = OW.furnish;
  test('unknown pieces go, numbers are held within bounds, a colour is a colour', () => { const d = plain(F.clean(JSON.stringify({ sets: [{ n: 'A <b>name</b>'.repeat(9), i: [['sofa', 1e9, 'x', -1e9, 725, 'javascript:1'], ['constructor', 0, 0, 0, 0], ['toString', 1, 1, 1, 1], ['bed2', 1.234, 2, 0, -90, '#a0b0c0'], 7, null] }] }))); assert.equal(d.sets[0].i.length, 2); assert.deepEqual(d.sets[0].i[0], ['sofa', 200, 0, -100, 5]); assert.deepEqual(d.sets[0].i[1], ['bed2', 1.23, 2, 0, 270, '#a0b0c0']); assert.ok(d.sets[0].n.length <= 41); });
  test('no more than six layouts of a hundred and twenty pieces, and what is no list is nothing', () => { const many = { sets: Array.from({ length: 20 }, () => ({ n: 'x', i: Array.from({ length: 500 }, () => ['chair', 1, 1, 0, 0]) })) }, d = F.clean(many); assert.equal(d.sets.length, 6); assert.equal(d.sets[0].i.length, 120); for (const x of [null, 1, 'x', '{', {}, { sets: 1 }, { sets: [] }, 'x'.repeat(50000)]) assert.equal(F.clean(x), null); });
  test('a full thing fits into what the database takes', () => { const d = F.clean({ sets: Array.from({ length: 6 }, (_, k) => ({ n: 'Layout ' + k, i: Array.from({ length: 120 }, () => ['cupboards', -123.45, -123.45, -10.25, 355, '#a0b0c0']) })) }); assert.ok(F.pack(d).length < 40000, String(F.pack(d).length)); });
  test('every piece can be built, stands on the floor and is about as large as it says', () => { for (const [k, [name, w, dp, h, c, parts]] of Object.entries(F.KINDS)) { let x = 0, z = 0, y0 = 9, y1 = 0, n = 0; for (const b of OW.make.raw(parts(c))) for (let i = 0; i < b.p.length; i += 3) { assert.ok(isFinite(b.p[i] + b.p[i + 1] + b.p[i + 2] + b.n[i]), name); x = Math.max(x, Math.abs(b.p[i])); z = Math.max(z, Math.abs(b.p[i + 2])); y0 = Math.min(y0, b.p[i + 1]); y1 = Math.max(y1, b.p[i + 1]); n++; } assert.ok(n > 0 && y0 > -0.001, `${name} sinks to ${y0}`); assert.ok(Math.abs(x * 2 - w) < 0.16 && Math.abs(z * 2 - dp) < 0.2 && Math.abs(y1 - h) < 0.3, `${name}: ${(x * 2).toFixed(2)} x ${(z * 2).toFixed(2)} x ${y1.toFixed(2)}, said ${w} x ${dp} x ${h}`); } });
});

describe('a figure keeps only what was approved (js/avatar.js)', () => {
  const OW = load('js/geo.js', 'js/make.js', 'js/avatar.js'), A = OW.avatar, day = (d, h) => new Date(2025, 4, d, h, 12).toISOString();
  const claude = Array.from({ length: 30 }, (_, k) => ({ uuid: 'u' + k, name: ['Sourdough bread starter', 'Sourdough rye flour ratio', 'Bicycle brakes squeak', 'Prague tram history'][k % 4], created_at: day(1 + (k % 20), 9), chat_messages: [{ sender: 'human', text: 'SECRET WORDS', created_at: day(1 + (k % 20), 9 + (k % 12)) }, { sender: 'assistant', text: 'SECRET ANSWER', created_at: day(1, 3) }] }));
  const gpt = claude.map(c => ({ title: c.name, create_time: Date.parse(c.created_at) / 1000, mapping: { a: { message: { author: { role: 'user' }, create_time: Date.parse(c.chat_messages[0].created_at) / 1000, content: { parts: ['SECRET WORDS'] } } }, b: { message: { author: { role: 'assistant' }, create_time: 1, content: { parts: ['x'] } } }, c: {} } }));
  for (const [n, j] of [['Claude', claude], ['ChatGPT', gpt]]) test(`${n}: hours and subjects are read, and no sentence anybody wrote is among the lines`, async () => { const s = await A.read({ name: 'conversations.json', size: 10, text: async () => JSON.stringify(j) }); assert.equal(s.from, n); assert.equal(s.count, 30); assert.equal(s.asked, 30); assert.equal(s.topics[0], 'sourdough'); assert.ok(s.night[0] >= 20 || s.night[0] <= 2, 'night begins at ' + s.night[0]); assert.ok(!/SECRET/.test(JSON.stringify(s))); assert.ok(s.lines.length >= 2 && s.lines.every(l => l.length <= 160)); });
  test('a file with no conversations says so', async () => { await assert.rejects(A.read({ name: 'x.json', size: 1, text: async () => '{"a":1}' }), /No conversations/); });
  test('what comes from the shelf is held to its form', () => { const f = plain(A.clean(JSON.stringify({ lines: [...Array(20).fill('x'.repeat(500)), 7], night: ['a', 99], coat: 'red;}', sign: 'constructor', evil: 1 }))); assert.equal(f.lines.length, 8); assert.ok(f.lines.every(l => l.length <= 161)); assert.deepEqual(f.night, [23, 7]); assert.equal(f.coat, '#46606b'); assert.equal(f.sign, 'orb'); assert.ok(!('evil' in f)); for (const x of [null, '{', 3, {}, 'x'.repeat(20000)]) assert.equal(A.clean(x), null); });
  test('it has a body', () => { for (const sign of ['orb', 'cube', 'leaf', 'star', 'heart', 'helix', 'book', 'none']) { const p = A.plan(A.clean({ lines: ['x'], sign })); assert.ok(p.parts.length >= 8); assert.ok(OW.make.build(p).byteLength > 1000); } });
});

describe('builds from Minecraft (js/craft.js)', () => {
  const C = load('js/craft.js').craft, file = n => { const b = fs.readFileSync(root + 'tests/sealed/fixtures/' + n); return b.buffer.slice(b.byteOffset, b.byteOffset + b.length); }, bare = r => Array.from(r.box, v => r.names[v].replace('minecraft:', '').replace(/\[.*/, '')).join();
  let first = null;
  for (const n of ['hut.v2.schem', 'hut.v3.schem', 'hut.nbt', 'hut.litematic']) test(`${n}: the same blocks in the same places`, async () => { const r = await C.read(file(n)); assert.deepEqual(plain(r.size), [7, 6, 7]); const s = bare(r); if (first === null) first = s; assert.equal(s, first); assert.ok(/oak_planks/.test(s) && /lantern/.test(s)); });
  test('hut.schematic: numbers become names', async () => { const s = bare(await C.read(file('hut.schematic'))); for (const n of ['stone_bricks', 'oak_planks', 'glass', 'glowstone', 'spruce_stairs', 'red_wool', 'oak_fence']) assert.ok(s.includes(n), n); });
  test('it becomes a sound model, and faces nobody can see are left out', async () => { const g = await C.glb(file('hut.v2.schem')), dv = new DataView(g.glb); assert.equal(dv.getUint32(0, true), 0x46546c67); assert.equal(dv.getUint32(8, true), g.glb.byteLength); const j = JSON.parse(new TextDecoder().decode(new Uint8Array(g.glb, 20, dv.getUint32(12, true)))); for (const v of j.bufferViews) assert.ok(v.byteOffset + v.byteLength <= j.buffers[0].byteLength && v.byteOffset % 4 === 0); assert.equal(g.blocks, 156); assert.ok(g.faces < 156 * 6); });
  test('a solid cube of 20 has six faces', () => { const m = C.mesh({ size: [20, 20, 20], names: ['air', 'stone'], box: new Uint16Array(8000).fill(1) }); assert.equal(m.blocks, 8000); assert.equal(m.faces, 6); });
  test('what is no build says so', async () => { for (const b of [new ArrayBuffer(2), new TextEncoder().encode('no build at all').buffer, file('synthetic-model.glb')]) await assert.rejects(C.glb(b), /say:/); });
});

describe('rising water travels in the address (layers/whatif.js)', () => {
  const OW = load('js/geo.js'), defs = {}; OW.layer = d => { defs[d.id] = d; }; OW.layers.running = new Map(); const ctx = { window: { OW }, THREE: {}, console }; vm.createContext(ctx); vm.runInContext(read('layers/whatif.js'), ctx); const def = defs.rise, drop = defs.drop;
  test('what it writes it reads again, and nothing else', () => { const on = { base: 185.04, values: {}, get: k => ({ from: 'here', up: 8 })[k] }, s = def.carry(on); assert.equal(s, 'here:8:185.0'); def.read(s); assert.equal(def.controls.find(c => c.id === 'up').value, 8); def.read('here:9999:1'); assert.equal(def.controls.find(c => c.id === 'up').value, 80); for (const x of ['', 'x', 'here:1', 'here:1:2:3', '<b>']) def.read(x); assert.equal(def.controls.find(c => c.id === 'up').value, 80); });
  test('so does the place where a raindrop fell; the visitor\'s own spot only to about a kilometre', () => { const s = drop.carry({ fell: { lat: 50.1046, lon: 14.3893, shy: false } }); assert.equal(s, '50.10460,14.38930'); assert.match(s, /^[\w.,:-]{1,120}$/); assert.equal(drop.carry({ fell: { lat: 50.1046, lon: 14.3893, shy: true } }), '50.10,14.39'); assert.equal(drop.carry({}), ''); const got = []; OW.layers.running.set('drop', { let: p => got.push([p.lat, p.lon]) }); drop.read(s); for (const x of ['', '91,2', '-85,3', '1,2,3', '12.5', '10,190', '<b>']) drop.read(x); assert.deepEqual(got, [[50.1046, 14.3893]]); });
});
