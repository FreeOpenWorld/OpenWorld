/* Windows (js/indoor.js) and what hangs on the walls (js/hang.js), in a made-up house with nothing drawn; and the list of
   the National Gallery of Art (data/nga.js). */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import vm from 'node:vm';
import { house, GROUND } from '../tools/house.mjs';
const box = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1], [x0, z0]], room = (b, level, tags = {}) => ({ line: box(...b), tags: { indoor: 'room', level, ...tags } }), hall = (b, level) => ({ line: box(...b), tags: { indoor: 'corridor', level } }), near = (a, b, d = 0.05) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`);
const DOOR = { node: [12, 0], tags: { entrance: 'main', door: 'hinged', level: '0' } }, OPEN = [hall([-11.8, -6.8, 11.8, 6.8], '0-2'), DOOR], floor = (h, l) => h.I.kit.floorOf(h.plan(), l), plain = v => JSON.parse(JSON.stringify(v));

describe('windows', () => {
  test('sit where the drawn front has them: one for every 2.75 m of wall, on every floor above the ground', async () => {
    const h = await house({}, OPEN), [f0, f1, f2] = [0, 1, 2].map(l => floor(h, l)); // the front is 24 by 14 m: nine windows on a long side, five on a short one
    assert.equal(f1.panes.length, 28); assert.equal(f2.panes.length, 28); assert.equal(f0.panes.length, 27, 'none where the door is');
    const north = plain(f1.panes).filter(w => w.nz < -0.9).map(w => w.x).sort((a, b) => a - b); assert.equal(north.length, 9); north.forEach((x, k) => near(x, -12 + (24 / 9) * (k + 0.5))); for (const w of f1.panes) { assert.ok(w.sill >= 0.5 && w.head > w.sill + 0.7 && w.head < h.plan().X.hL, 'between floor and ceiling'); near(w.h, w.nz ? (24 / 9) * 0.21 : (14 / 5) * 0.21, 0.02); }
  });
  test('there is none below the ground, and on a slope none where the land stands before it', async () => {
    const h = await house({}, [hall([-11.8, -6.8, 11.8, 6.8], '-1-1'), DOOR]); assert.equal(floor(h, -1).panes.length, 0); assert.equal(floor(h, 0).panes.length, 27);
    const s = await house({ land: (x, z) => (z < -6 ? 3 : 0) }, OPEN), f = floor(s, 0); assert.equal(f.panes.filter(w => w.nz < -0.9).length, 0, 'the north side is in the hill'); assert.equal(f.panes.filter(w => w.nz > 0.9).length, 9);
  });
  test('they go through a room’s own wall that was drawn a little inside the house, or a little outside it', async () => {
    for (const off of [0.4, -0.4]) { const h = await house({}, [room([-12 + off, -7 + off, 12 - off, 7 - off], '0-2'), DOOR]), f = floor(h, 1); assert.equal(f.panes.length, 28); for (const w of f.panes) { assert.equal(w.skin.length, 1, 'the room’s wall is cut as well'); if (off > 0) near(w.deep, off, 0.02); else assert.ok(w.out > 0.4, 'the opening reaches out to it'); } }
  });
  test('an inner wall that meets the front makes a window narrower, and never runs through it', async () => {
    for (const x of [0.2, 1.1, -3.1, 4.7]) { const h = await house({}, [room([-12, -7, x, 7], '0-2'), room([x, -7, 12, 7], '0-2'), DOOR]); for (const w of floor(h, 1).panes) if (Math.abs(w.nz) > 0.9) assert.ok(Math.abs(w.x - x) > w.h + 0.05, `the wall at ${x} runs through the window at ${w.x}`); }
  });
  test('they let nobody out: the wall stays solid', async () => { const h = await house({}, OPEN), w = floor(h, 0).panes.find(w => w.nz > 0.9); h.stand(w.x, 0); assert.equal(await h.walk(w.x, 12, { secs: 6 }), false); assert.ok(h.here()[1] < 7, 'stopped at the window'); });
});

/* a museum of two rooms on one floor. The left one is number 7, the right one is the Blue Hall */
const MUSEUM = [room([-11.8, -6.8, -0.2, 6.8], '0', { ref: '7' }), room([0.2, -6.8, 11.8, 6.8], '0', { name: 'Blue Hall' }), { node: [0, 0], tags: { door: 'no', level: '0' } }, DOOR];
const work = (id, w, h, more = {}) => ({ id, title: 'Work ' + id, w, h, ...more });

describe('works on the walls', () => {
  test('a room is known by its number or its name, in whatever language; a showcase or a depot is no room', async () => {
    const { OW } = await house({ wd: 'Q1' }, MUSEUM), s = l => { const r = OW.hang.signs(l); return r && [[...r.no], [...r.names]]; };
    assert.deepEqual(s(['Room 837', 'salle 837']), [['837'], []]); assert.deepEqual(s(['Salle des États, Louvre', 'Saal der Staaten - Saal 711']), [['711'], ['salle des etats', 'louvre', 'saal der staaten']]); assert.equal(s(['Room 170, display case 39']), null); assert.equal(s(['réserves du musée du Louvre']), null); assert.equal(s(['Louvre Museum storage']), null);
    const row = (q, n) => ({ r: { value: 'http://www.wikidata.org/entity/' + q }, n: { value: n } }), known = OW.hang.known([row('Q1', 'Room 1|Italian paintings'), row('Q2', 'Room 2|Italian paintings'), row('Q3', 'Room 3|Italian paintings'), row('Q4', 'Room 4|Italian paintings'), row('Q5', 'Room 5|Grande Galerie'), row('Q6', 'Room 6|Grande Galerie')]); assert.deepEqual(plain(known.map(k => [k.q, [...k.names]])), [['Q1', []], ['Q2', []], ['Q3', []], ['Q4', []], ['Q5', ['grande galerie']], ['Q6', ['grande galerie']]], 'a name four rooms share tells none of them');
  });
  test('the walls of a room are its sides without doors and windows, and each knows its point of the compass', async () => {
    const h = await house({ wd: 'Q1' }, MUSEUM), p = h.plan(), F = floor(h, 0), r = p.polys.find(q => q.ref === '7'), w = h.OW.hang.walls(p, F, r); assert.deepEqual([...new Set(w.map(s => s.side))].sort(), ['E', 'N', 'S', 'W']);
    for (const s of w) { const m = [s.x + s.tx * s.len / 2, s.z + s.tz * s.len / 2]; if (s.side === 'N') near(m[1], -6.8); if (s.side === 'S') near(m[1], 6.8); if (s.side === 'W') near(m[0], -11.8); if (s.side === 'E') near(m[0], -0.2); for (const q of F.panes) assert.ok(Math.abs((q.x - m[0]) * s.nx + (q.z - m[1]) * s.nz) > 0.95 || Math.abs((q.x - m[0]) * s.tx + (q.z - m[1]) * s.tz) > s.len / 2 + q.h - 0.01, 'no window in it'); }
    assert.ok(w.filter(s => s.side === 'E').every(s => Math.abs(s.z + s.tz * s.len / 2) > 0.6), 'no door in it'); assert.equal(w.filter(s => s.side === 'E').length, 2);
  });
  test('every work gets a place of its own, on its own wall where that is known, at its real size', async () => {
    const h = await house({ wd: 'Q1' }, MUSEUM), p = h.plan(), F = floor(h, 0), r = p.polys.find(q => q.ref === '7'), ws = h.OW.hang.walls(p, F, r), high = p.X.hL, list = [work(1, 1.8, 1.2, { side: 'E' }), work(2, 0.5, 0.7, { side: 'E' }), work(3, 0.4, 0.5, { side: 'E' }), work(4, 0.6, 0.6, { side: 'N' }), ...Array.from({ length: 6 }, (_, k) => work(10 + k, 0.4, 0.4))], { hooks, left } = h.OW.hang.fill(ws, list, high);
    assert.equal(left.length, 0); assert.equal(hooks.length, 10); for (const k of hooks) { if (k.k.side) assert.equal(k.side, k.k.side); near(k.w, k.k.w); near(k.h, k.k.h); assert.ok(k.y - k.h / 2 > 0.25 && k.y + k.h / 2 < high, 'between floor and ceiling'); }
    for (const a of hooks) for (const b of hooks) if (a !== b && a.nx === b.nx && a.nz === b.nz) assert.ok(Math.hypot(a.x - b.x, a.z - b.z) > (a.w + b.w) / 2 + 0.1, `works ${a.k.id} and ${b.k.id} hang over each other`);
  });
  test('one too tall for the storey is shown smaller; what finds no room is given back and not piled up', async () => {
    const h = await house({ wd: 'Q1' }, MUSEUM), p = h.plan(), F = floor(h, 0), r = p.polys.find(q => q.ref === '7'), ws = h.OW.hang.walls(p, F, r), [big] = h.OW.hang.fill(ws, [work(1, 5, 7)], p.X.hL).hooks; assert.ok(big.h < p.X.hL - 0.4 && big.s < 1); near(big.w / big.h, 5 / 7); const many = h.OW.hang.fill(ws, Array.from({ length: 60 }, (_, k) => work(k, 1, 1)), p.X.hL); assert.ok(many.left.length > 20); assert.equal(many.hooks.length + many.left.length, 60);
  });
  test('the works Wikidata places in a room hang in that room and in no other', async () => {
    const asked = [], u = q => ({ value: 'http://www.wikidata.org/entity/' + q }), v = value => ({ value }), one = (w, r, l) => ({ w: u(w), r: u(r), l: v(l), img: v(`http://commons.wikimedia.org/wiki/Special:FilePath/${l}.jpg`), h: v('60'), b: v('90') });
    const wikidata = async (on, q) => { asked.push(q); if (/GROUP_CONCAT/.test(q)) return [{ r: u('Q71'), n: v('Room 7|salle 7') }, { r: u('Q72'), n: v('Blue Hall, Test Museum') }, { r: u('Q73'), n: v('Room 9') }]; if (/VALUES \?r/.test(q)) return [one('Q1001', 'Q71', 'Seven'), one('Q1002', 'Q72', 'Blue')].filter(w => q.includes(w.r.value.split('/').pop())); return []; };
    const h = await house({ wd: 'Q1', help: { wikidata } }, MUSEUM); h.OW.net.json = async url => (/imageinfo/.test(url) ? { query: { pages: ['Seven', 'Blue'].filter(n => url.includes(n)).map(n => ({ title: `File:${n}.jpg`, imageinfo: [{ thumburl: `https://thumb.example/500px-${n}.jpg`, width: 3000, height: 2000, descriptionurl: 'https://commons.example/' + n, extmetadata: { LicenseShortName: { value: 'CC0' }, Artist: { value: 'A. Painter' } } }] })) } } : {});
    h.stand(-6, 0); await h.tick(30); const hooks = h.OW.hang.on.hooks, by = t => hooks.find(k => k.k.title === t); assert.ok(!asked.some(q => q.includes('Q73')), 'a room that is not on the map is not asked about'); assert.equal(hooks.length, 2); assert.ok(by('Seven').x < 0 && by('Blue').x > 0); near(by('Seven').h, 0.6); near(by('Seven').w, 0.9);
  });
});

describe('the list of the National Gallery of Art', () => {
  const ctx = { window: { OW: {} } }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(new URL('../../data/nga.js', import.meta.url), 'utf8'), ctx); const D = ctx.window.OW.HUNG.nga, all = Object.values(D.rooms).flat();
  test('names for every painting a title, a picture, a wall and a size that can be', () => { assert.match(D.day, /^\d{4}-\d\d-\d\d$/); assert.ok(all.length > 900 && Object.keys(D.rooms).length > 80); assert.equal(new Set(all.map(w => w[0])).size, all.length, 'each hangs once'); for (const w of all) { assert.ok(w[1] && typeof w[1] === 'string', w[0]); assert.match(w[4], /^[0-9a-f]{32}$/); assert.match(w[7], /^[NESW]?$/); assert.ok(w[5] && w[6] ? w[5] > 4 && w[5] < 600 && w[6] > 4 && w[6] < 900 : w[8] > 0, `${w[0]}: ${w[5]} by ${w[6]}`); if (w[8]) assert.ok(w[8] > 0.05 && w[8] < 12, w[0]); } });
  test('its rooms are the rooms of the main floor', () => { for (const k of Object.keys(D.rooms)) assert.match(k, /^M-\d{3}(-[A-Z])?$/); assert.ok(D.rooms['M-006'].some(w => /Ginevra/.test(w[1]))); });
});
