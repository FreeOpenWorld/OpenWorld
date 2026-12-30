/* The shelf of the journals (js/journals.js), checked without a browser: how those who live near a spot are asked for. The database is a stand-in, the people are made up. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import vm from 'node:vm';
const read = f => fs.readFileSync(new URL('../../' + f, import.meta.url), 'utf8'), AT = { lat: 50.1, lon: 14.4 };
/* a page with nothing in it but the shelf; people: [metres to the east, metres to the north] of the spot, at: [when it was asked, when it was answered] */
const shelf = (people, { fail = 0 } = {}) => {
  const ctx = { window: {}, console, performance, document: {} }, asked = []; let turn = 0, open = 0;
  ctx.window.OW = { cam: { ...AT }, help: { short: s => String(s) }, firebase: {}, avatar: { whole: s => ({ fig: s.fig }) } }; vm.createContext(ctx); vm.runInContext(read('js/geo.js'), ctx); const OW = ctx.window.OW, G = OW.geo;
  /* the squares as js/folk.js names them */ const src = read('js/folk.js'), a = src.indexOf('  const Z = 16384, ring = '), b = src.indexOf('\n', a); assert.ok(a > 0); vm.runInContext(`(function () { const OW = window.OW, G = OW.geo; ${src.slice(a, b)} OW.folk = { ring, all: new Map() }; })()`, ctx);
  const cell = (la, lo) => `14/${Math.floor(G.merc.x(lo) * 16384)}/${Math.floor(G.merc.y(la) * 16384)}`, docs = people.map(([e, n], i) => { const p = G.dest(AT.lat, AT.lon, (Math.atan2(e, n) * 180) / Math.PI, Math.hypot(e, n)); return { id: 'P' + String(i).padStart(5, '0'), kind: 'avatar', name: 'Somebody ' + i, public: true, fig: { likes: [], does: '' }, at: i + 1, home: { lat: p[0], lon: p[1], name: 'Testville' }, ref: cell(p[0], p[1]) }; });
  OW.me = { db: { find: async (coll, f, signed, most, o = {}) => { const cells = f.find(x => x[0] === 'ref')[1]; assert.ok(coll === 'weaves' && signed === false && cells.length <= 30 && f[0][0] === 'public' && f[0][1] === true); if (!open) turn++; open++; const no = asked.push({ turn, cells: cells.length }); await new Promise(r => setTimeout(r, 2)); open--; if (no === fail) throw new Error('HTTP 503'); return docs.filter(d => cells.includes(d.ref) && (!o.from || d.id >= o.from)).slice(0, most); } } };
  vm.runInContext(read('js/journals.js'), ctx); return { OW, asked, turns: () => turn };
};
const far = (OW, x) => OW.geo.distance(AT.lat, AT.lon, x.lat, x.lon);

describe('who lives near a spot', () => {
  test('nobody: known after two rounds of questions, not after nine questions in a row', async () => {
    const { OW, asked, turns } = shelf([]), src = OW.journals.kit.nearby(AT, { bits: true }); assert.deepEqual([...await src.more()], []); assert.equal(src.done, false); assert.deepEqual([...await src.more()], []); assert.equal(src.done, true);
    assert.equal(turns(), 2); assert.equal(asked.length, 7); assert.equal(asked[0].cells, 9, 'the squares next to the spot first'); assert.equal(asked.reduce((n, q) => n + q.cells, 0), 169, 'every square within six, none twice');
  });
  test('somebody next door is told of at once, with how far that is certain; the others follow, everybody once and the nearest first', async () => {
    const { OW, turns } = shelf([[300, 0], [-1200, 400], [2500, 0], [-4000, 1000], [0, 8000], [0, 14000]]), src = OW.journals.kit.nearby(AT, { bits: true }), l1 = [...await src.more()]; assert.equal(turns(), 1); assert.ok(l1.length >= 2 && l1[0].name === 'Somebody 0' && l1[1].name === 'Somebody 1'); assert.ok(src.sure > 1500 && src.sure < 1600, 'one square: ' + src.sure);
    const all = [...l1]; while (!src.done) { const l = [...await src.more()]; assert.ok(l.every((x, i) => !i || far(OW, l[i - 1]) <= far(OW, x))); all.push(...l); } assert.equal(turns(), 3); assert.deepEqual(all.map(x => x.name).sort(), [0, 1, 2, 3, 4].map(i => 'Somebody ' + i), 'whoever lives fourteen kilometres off is not near'); assert.equal(src.sure > 9000, true);
  });
  test('whoever is not found within the certain distance after a step does not turn up within it later', async () => {
    let seed = 11; const r = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff, people = Array.from({ length: 90 }, () => { const a = r() * 6.283, d = r() * 9000; return [Math.sin(a) * d, Math.cos(a) * d]; }), { OW } = shelf(people), src = OW.journals.kit.nearby(AT, { bits: true }); let sure = 0, n = 0; while (!src.done) { const l = [...await src.more()]; assert.ok(l.every(x => far(OW, x) >= sure), 'too late'); ({ sure } = src); n += l.length; } assert.equal(n, 90);
  });
  test('where many live the squares next to one are enough; and without steps two dozen come at once', async () => {
    const people = Array.from({ length: 150 }, (_, i) => [((i * 37) % 200) * 5 - 500, ((i * 53) % 200) * 5 - 500]), a = shelf(people), l = [...await a.OW.journals.kit.nearby(AT).more()]; assert.equal(l.length, 60); assert.equal(a.asked.length, 1);
    const b = shelf([[300, 0], [2500, 0], [0, 8000]]), src = b.OW.journals.kit.nearby(AT), all = [...await src.more()]; assert.deepEqual(all.map(x => x.name), ['Somebody 0', 'Somebody 1', 'Somebody 2']); assert.equal(src.done, true); assert.equal(b.turns(), 3);
    const c = shelf(people).OW.journals.kit.nearby(AT, { bits: true }), seen = new Set(); let steps = 0; while (!c.done && steps++ < 20) for (const x of await c.more()) { assert.ok(!seen.has(x.id)); seen.add(x.id); } assert.equal(seen.size, 150, 'more than one answer holds: none left out, none twice');
  });
  test('a question that fails is asked again, and nobody is lost by it', async () => {
    for (const fail of [1, 2, 4]) { const { OW } = shelf([[300, 0], [2500, 0], [0, 8000]], { fail }), src = OW.journals.kit.nearby(AT, { bits: true }), all = []; let broke = 0; while (!src.done && broke < 3) try { all.push(...await src.more()); } catch (e) { broke++; } assert.equal(broke, 1); assert.deepEqual(all.map(x => x.name), ['Somebody 0', 'Somebody 1', 'Somebody 2'], 'the ' + fail + '. failed'); }
  });
});
