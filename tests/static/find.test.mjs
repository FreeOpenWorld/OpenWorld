/* The search for everything (js/find.js) and its list of sights (data/sights.js), checked without a browser: what is kept so that a thing can be
   found, how a question is understood, what is proposed, and in which order the answers stand. The people and the things they left are made up;
   the sights are the ones of the site. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import vm from 'node:vm';
import { KINDS, USUAL, called, height } from '../tools/make-sights.mjs';
const read = f => fs.readFileSync(new URL('../../' + f, import.meta.url), 'utf8'), plain = x => JSON.parse(JSON.stringify(x)), short = (s, n = 220) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n) + '…' : s; };
const DEJVICE = { lat: 50.0995, lon: 14.3945, agl: 1.7, heading: 0, pitch: 0, mode: 'walk' };
/* a page with nothing in it but the search and what it leans on */
const page = (at = DEJVICE, more = {}) => {
  const went = [], ctx = { window: {}, console, URL, performance, Intl, setTimeout: () => 0, clearTimeout() {}, navigator: {}, addEventListener() {}, document: { currentScript: { src: 'https://x.test/js/find.js?v=1' }, createElement: () => ({}) } };
  ctx.window.OW = { cam: { ...at }, icons: {}, help: { short, esc: s => s, script: async () => {} }, layers: { list: [{ id: 'quakes', name: 'Earthquakes', group: 'nature', about: 'Every recorded quake.' }, { id: 'planes', name: 'Aircraft overhead', group: 'moving', about: 'Planes at their true height.' }, { id: 'left', name: 'Notes people left', group: 'streams', about: '' }], running: new Map(), byId: new Map() }, net: {}, me: null, menu: { items: () => ({ main: [{ id: 'journal', name: 'Journals' }], rest: [['find', 'Find anything'], ['support', 'Support this']] }) }, see: p => went.push(['see', p]), go: p => went.push(['go', p]), ...more };
  vm.createContext(ctx); for (const f of ['js/geo.js', 'js/journals.js', 'js/find.js']) vm.runInContext(read(f), ctx, f);
  const src = read('js/ui.js'), a = src.indexOf('  const HOME = {'), b = src.indexOf('  OW.places = { HOME, ORBIT, POOL };'); vm.runInContext(`(function () { const OW = window.OW, G = OW.geo; ${src.slice(a, b)} OW.places = { HOME, ORBIT, POOL }; })()`, ctx, 'js/ui.js'); ctx.window.OW.went = went; ctx.run = f => vm.runInContext(read(f), ctx, f); return ctx.window.OW;
};
const world = (at, more) => { const OW = page(at, more), w = { OW: {} }; new Function('window', read('data/sights.js'))(w); OW.find.read(w.OW.SIGHTS); OW.data = w.OW.SIGHTS; return OW; };
const dice = (seed = 7) => () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff, km = (OW, r) => OW.geo.distance(OW.cam.lat, OW.cam.lon, r.lat, r.lon) / 1000;

describe('the list of sights', () => {
  const OW = world(), D = OW.data, rows = D.rows.split('\n').map(l => l.split('|')), homes = D.homes.split('\n').map(l => l.split('|'));
  test('every line reads: a name, a place on Earth, a kind that is known, and how often it is read about, the best known first', () => {
    assert.ok(rows.length > 6000 && rows.length < 16000, String(rows.length)); assert.deepEqual(plain(D.kinds), KINDS.map(k => k.slice(0, 2))); assert.deepEqual(plain(D.usual), USUAL); let was = 1e9;
    for (const r of rows) { const [name, la, lo, k, v, cc = '', h = ''] = r, what = r.join('|'); assert.ok(name && name.length <= 70 && !/[<>`\\]/.test(name), what); assert.ok(Math.abs(+la) < 85.1 && Math.abs(+lo) <= 180 && la !== '' && lo !== '', what); assert.ok(D.kinds[+k], what); assert.ok(+v >= 1 && +v <= was, what); was = +v; assert.match(cc, /^(?:[A-Z]{2}(?: [A-Z]{2})*)?$/, what); assert.match(h, /^\d*$/, what); assert.ok(r.length <= 7, what); }
    for (const h of homes) { assert.ok(h[0] && Math.abs(+h[1]) < 85 && Math.abs(+h[2]) <= 180 && +h[3] >= 1 && (h[4] === undefined || h[4] === '' || D.what[+h[4]]), h.join('|')); }
    assert.ok(read('data/sights.js').length < 900000, 'too much to fetch for a search');
  });
  test('what the world comes to see is in it, and there is something in every part of the world', () => {
    const has = new Set(rows.map(r => r[0]));
    for (const n of ['Eiffel Tower', 'Colosseum', 'Taj Mahal', 'Machu Picchu', 'Stonehenge', 'Petra', 'Pompeii', 'Great Wall of China', 'Hagia Sophia', 'Angkor Wat', 'Chichen Itza', 'Acropolis of Athens', 'London Eye', 'Red Fort', 'Schönbrunn Palace', 'Sagrada Família', 'Matterhorn', 'Mount Fuji', 'Uluru', 'Niagara Falls', 'Prague Castle', 'Charles Bridge', 'Dancing House', 'Sinhagad', 'Raigad Fort', 'Gateway of India', 'Sydney Opera House', 'Golden Gate Bridge', 'Robben Island', 'Giant\'s Causeway', 'Kaaba', 'Atomium', 'Pravčická brána']) assert.ok(has.has(n), n + ' is missing');
    const of = new Set(rows.flatMap(r => (r[5] || '').split(' ')).filter(Boolean)); assert.ok(of.size > 180, of.size + ' countries');
  });
  test('and what is read about for another reason than its looks is not: camps, prisons, private islands, nuclear sites, and what no longer stands', () => {
    const has = new Set(rows.map(r => r[0])); for (const n of ['Little Saint James', 'Great Saint James', 'Neverland Ranch', 'Nutty Putty Cave', 'Rikers Island', 'Guantanamo Bay detention camp', 'Auschwitz concentration camp', 'Dachau concentration camp', 'Pickaxe Mountain', 'Sniper Alley', 'Herbertstraße', 'Sex Machines Museum', 'Constantinople', 'Suicide Cliff', 'Tuileries Palace', 'Colossus of Rhodes', 'Library of Alexandria', 'Berlin Wall', 'Paris', 'Cologne', 'Japan']) assert.ok(!has.has(n), n + ' should not be proposed'); assert.ok(!rows.some(r => /concentration camp|extermination|massacre|shooting|\bsex\b|erotic/i.test(r[0])), String(rows.find(r => /concentration camp|extermination|massacre|shooting|\bsex\b|erotic/i.test(r[0]))));
  });
  test('names and heights are made as they should be', () => {
    assert.equal(called({ t: 'Petra (disambiguated)', n: 'Petra' }), 'Petra'); assert.equal(called({ n: 'column of the Virgin Mary' }), 'Column of the Virgin Mary'); assert.equal(called({ n: 'Q12345' }), ''); assert.equal(called({ t: 'A|B\nC' }), 'A B C'); assert.equal(called({ t: 'iPod touch', n: '' }), 'IPod touch');
    assert.ok(height({ kind: 'skyscraper', h: 828 }, 'tower') > 900); assert.ok(height({ kind: 'tower', h: 40 }, 'tower') < 200); assert.equal(height({ kind: 'castle' }, 'castle'), USUAL.castle); assert.ok(height({ kind: 'island', a: 8.336e9 }, 'island') > 60000); assert.ok(height({ kind: 'lake', a: 3e4 }, 'water') >= 320);
  });
});

describe('what people left can be found by its words', () => {
  const OW = page(), N = s => plain(OW.find.names(s)), at = { lat: 50.1, lon: 14.4, name: 'Praha' };
  test('of every word the first three letters, of a longer one the first six too, without accents; never who left it', () => {
    const n = N({ kind: 'marks', by: 'Žofie Nováková', owner: 'zofieuid', name: 'Notes I left', items: [{ id: 'a', text: 'Best trdelník by the old crane!', lat: 50.1, lon: 14.4 }] }); assert.deepEqual(n, ['n/bes', 'n/cra', 'n/old', 'n/trd', 'n/trdeln']);
    for (const s of [{ kind: 'show', name: 'Harbour', items: [{ title: 'Two gulls' }], home: at }, { kind: 'model', name: 'Harbour', home: at }, { kind: 'made', name: 'Harbour', home: { ...at, words: 'two gulls in bronze' } }, { kind: 'fit', name: 'Harbour', home: at }, { kind: 'sim', name: 'Harbour', home: at }]) { const n = N({ ...s, by: 'Somebody Secret' }); assert.ok(n.includes('n/harbou') && n.includes('n/pra'), s.kind + ': ' + n); assert.ok(!n.some(k => /som|sec/.test(k)), s.kind); if (s.kind === 'show' || s.kind === 'made') assert.ok(n.includes('n/gul'), s.kind); }
  });
  test('streams named after an account are not looked for, and of a life only the title and the town', () => {
    for (const kind of ['bsky', 'masto', 'inat', 'commons', 'osm', 'wiki', 'listen', 'github', 'avatar', 'file', 'pics', undefined]) assert.deepEqual(N({ kind, name: '@somebody.social', home: at }), [], String(kind)); assert.deepEqual(N(null), []);
    assert.deepEqual(N({ kind: 'path', name: 'My way', home: at, items: [{ title: 'Charles University', what: 'Medicine', place: 'Hradec', text: 'A hard year' }] }), ['n/pra', 'n/way']);
  });
  test('Chinese and Japanese count from the first sign; words of every sentence are left out; and it never grows beyond its room', () => {
    assert.ok(N({ kind: 'marks', items: [{ text: '東京タワー' }] }).includes('n/東')); assert.deepEqual(N({ kind: 'marks', items: [{ text: 'the and with und der mit' }] }), []); const long = N({ kind: 'marks', items: Array.from({ length: 100 }, (_, i) => ({ text: `word${i} another${i} third${i * 7}` })) }); assert.ok(long.length <= 95); assert.ok(long.every(k => /^n\/.{1,8}$/.test(k)));
    assert.deepEqual(N({ kind: 'marks', items: [null, {}, { text: 5 }, { text: '<b>&amp;</b>' }] }), ['n/amp']);
  });
  test('and the search asks for the key that was kept: from the third letter on, for whatever follows', async () => {
    const asked = [], s = { id: 'NOTE1', kind: 'marks', public: true, by: 'Bob', items: [{ id: 'a', text: 'Best trdelník by the old crane', lat: 50.11, lon: 14.41, at: 1 }, { id: 'b', text: 'Something else', lat: 50.12, lon: 14.41 }] }, OW = page(DEJVICE, { firebase: {}, me: { db: { find: async (coll, f, signed, most, o) => { asked.push([coll, f, signed, most, o]); return f[1][1].some(k => OW.find.names(s).includes(k)) ? [s] : []; } } } });
    for (const [q, n] of [['trd', 1], ['trdel', 1], ['TRDELNÍK', 1], ['old trdelnik', 1], ['trdelnikx', 0], ['crane best', 1], ['tr', 0], ['the', 0], ['bob', 0]]) assert.equal((await OW.find.beyond(q)).length, n, q); const r = (await OW.find.beyond('trdelnik'))[0]; assert.deepEqual([r.is, r.name, r.lat, r.why], ['left', 'Best trdelník by the old crane', 50.11, 'Note, 1 January 1970']);
    assert.ok(asked.every(a => a[0] === 'weaves' && a[1][0][0] === 'public' && a[1][0][1] === true && a[2] === false && a[3] === 40), 'only what is public is asked for'); const keys = asked.map(a => String(a[1][1][1])); assert.equal(new Set(keys).size, keys.length, 'the same is not asked twice'); assert.ok(!keys.includes('n/the') && !keys.some(k => k === 'n/tr'));
  });
});

describe('a question is understood', () => {
  const { find: F } = page(), A = q => { const r = F.ask(q); return r && [r.label, r.other || r.of.join('+'), r.place, r.near]; };
  test('the name of a kind, one or many, alone or with a place', () => {
    assert.deepEqual(A('castles'), ['castles', 'castle+fortress+fort+citadel+château', '', true]); assert.deepEqual(A('Castles near Vienna').slice(2), ['Vienna', true]); assert.deepEqual(A('castles in the Netherlands').slice(2), ['Netherlands', false]); assert.deepEqual(A('churches near me').slice(2), ['', true]); assert.deepEqual(A('libraries')[0], 'libraries'); assert.deepEqual(A('volcanoes in Iceland').slice(0, 3), ['volcanoes', 'volcano', 'Iceland']); assert.deepEqual(A('abbeys')[1], 'monastery'); assert.deepEqual(A('3D models near Brno'), ['3d models', 'model', 'Brno', true]); assert.deepEqual(A('houses in Prague').slice(1), ['house', 'Prague', false]); assert.deepEqual(A('theme parks')[1], 'theme park+amusement park'); assert.deepEqual(A('people near Kraków').slice(1, 3), ['people', 'Kraków']);
  });
  test('a name is no question', () => { for (const q of ['Prague', 'Castle Street', 'Museumplein', 'Prague Castle', 'Baden bei Wien', 'constructor', 'toString', '', '  ', 'near', 'in', '50.1, 14.4']) assert.equal(F.ask(q), null, q); });
  test('and answered: near, in, or the best known of all', async () => {
    const OW = world(), F = OW.find, V = { geometry: { coordinates: [16.3725, 48.2083] }, properties: { name: 'Vienna', type: 'city', osm_value: 'city', extent: [16.18, 48.32, 16.58, 48.12] } }, S = { geometry: { coordinates: [-4, 56.8] }, properties: { name: 'Scotland', type: 'state', extent: [-13.7, 60.9, 0, 54.6] } }, C = { geometry: { coordinates: [15.3, 49.8] }, properties: { name: 'Czechia', type: 'country', osm_value: 'country', countrycode: 'CZ', extent: [12.09, 51.06, 18.86, 48.55] } }; OW.path = { ask: async q => ({ Vienna: [V], Scotland: [S], Czechia: [C] }[q] || []) };
    const near = await F.kind(F.ask('castles')); assert.equal(near.title, 'Castles near here'); assert.ok(near.rows.some(r => r.name === 'Prague Castle')); assert.ok(near.rows.every(r => km(OW, r) < 45), 'near means near'); const v = await F.kind(F.ask('castles near Vienna')); assert.equal(v.title, 'Castles near Vienna'); assert.ok(v.rows.length >= 4 && v.rows.every(r => OW.geo.distance(48.2083, 16.3725, r.lat, r.lon) < 75000), v.rows.map(r => r.name).join()); assert.ok(!v.rows.some(r => /Prague/.test(r.name)));
    const s = await F.kind(F.ask('castles in Scotland')); assert.equal(s.title, 'Castles in Scotland'); assert.ok(s.rows.some(r => r.name === 'Edinburgh Castle')); const c = await F.kind(F.ask('castles in Czechia')); assert.ok(c.rows.length === 8 && c.rows.every(r => r.r.cc.split(' ').includes('CZ')), c.rows.map(r => r.name + r.r.cc).join()); const g = await F.kind(F.ask('geysers')); assert.equal(g.title, 'The best known geysers', 'none is near: then the best known of all'); assert.ok(g.rows.length > 1); assert.deepEqual(plain((await F.kind(F.ask('castles near Nowhereville'))).rows), []);
  });
});

describe('what the field proposes', () => {
  test('near here first, by their fame and how near they are; then the rest of the world; each time something else', () => {
    const OW = world(), rnd = dice(), seen = new Map(); let same = 0, was = '';
    for (let i = 0; i < 60; i++) { const s = OW.find.suggest(rnd); assert.deepEqual(plain(s.map(p => p.title)), ['Near here', 'Somewhere else']); const [near, away] = s.map(p => p.rows), sights = near.filter(r => r.is === 'sight'); assert.ok(sights.length === 3 && sights.every(r => km(OW, r) < 13), sights.map(r => r.name + km(OW, r)).join()); assert.ok(near.length <= 6); for (let k = 1; k < near.length; k++) assert.ok(km(OW, near[k]) >= km(OW, near[k - 1]), 'the nearest first'); assert.ok(near.filter(r => r.is === 'house').every(r => r.name && !/house with mapped rooms/i.test(r.name)));
      assert.equal(new Set([...near, ...away].map(r => r.name)).size, near.length + away.length, 'nothing twice'); assert.ok(away.filter(r => r.is === 'sight').every(r => km(OW, r) > 60)); assert.ok(away.length >= 5 && away.length <= 7, String(away.length)); assert.ok(!away.some(r => r.name === 'Vítězné náměstí'), 'one is there already'); for (const r of sights) seen.set(r.name, (seen.get(r.name) || 0) + 1); const now = sights.map(r => r.name).join(); same += now === was; was = now; }
    assert.ok(seen.size > 8, 'many take their turn: ' + [...seen].join('; ')); assert.ok(same < 6); const famous = (seen.get('Prague Castle') || 0) + (seen.get('Charles Bridge') || 0) + (seen.get('Prague astronomical clock') || 0) + (seen.get('Dancing House') || 0); assert.ok(famous > 40, 'the best known come most often: ' + famous);
  });
  test('it says how well known a sight is, in words anybody understands', () => { const OW = world(), r = OW.find.local('eiffel tower').sights[0].r, row = OW.find.merge('eiffel tower', [])[0]; assert.equal(row.name, 'Eiffel Tower'); assert.match(row.why, /^Tower, France\. Read about [3-9](?:\.\d)? million times a year$/); assert.ok(r.v > 3000); });
  test('from high above nothing is near, from the middle of the sea neither; far from Prague the square where this world began is one of them', () => {
    for (const at of [{ lat: 38, lon: 18, agl: 11500000 }, { lat: -48.9, lon: -123.4, agl: 200 }]) { const OW = world({ ...DEJVICE, ...at, mode: 'fly' }), s = OW.find.suggest(dice(3)); assert.equal(s.length, 1, JSON.stringify(at)); assert.equal(s[0].title, ''); assert.ok(s[0].rows.length >= 7 && s[0].rows.some(r => r.name === 'Vítězné náměstí')); assert.equal(s[0].rows.some(r => r.name === 'Orbit'), at.agl < 2e6); }
  });
  test('without the list of sights it still proposes places', () => { const OW = page(), s = OW.find.suggest(dice(5)); assert.equal(s.length, 1); assert.ok(s[0].rows.length >= 4 && s[0].rows.every(r => typeof r.go === 'function')); });
  test('a lot: the heavier the more often, what came just before less often, nothing twice, and it ends', () => { const { find: F } = page(), l = [{ name: 'a' }, { name: 'b' }, { name: 'c' }], w = { a: 8, b: 1, c: 0 }, rnd = dice(11); let a = 0; for (let i = 0; i < 400; i++) a += F.lot(l, x => w[x.name], 1, rnd)[0].name === 'a'; assert.ok(a > 320 && a < 390, String(a)); assert.deepEqual(plain(F.lot(l, x => w[x.name], 5, rnd).map(x => x.name).sort()), ['a', 'b'], 'who has no ticket is not drawn'); assert.deepEqual(plain(F.lot([], () => 1, 3, rnd)), []); });
  test('a sight with a view of its own is seen from there, any other from as high up as its size asks', () => { const OW = world(), go = n => { OW.went.length = 0; OW.find.merge(n, []).find(r => r.name === n).go(); return OW.went[0]; }; const p = go('Taj Mahal'); assert.equal(p[0], 'go'); assert.equal(p[1].agl, 160); const k = go('Karlštejn'); assert.equal(k[0], 'see'); assert.ok(k[1].agl > 150 && k[1].agl < 400 && Math.abs(k[1].lat - 49.939) < 0.01, JSON.stringify(k)); });
});

describe('the answers, and which of them comes first', () => {
  const P = (name, lat, lon, kind, why) => ({ name, lat, lon, kind, why: why || kind, agl: 500, pitch: -30 }), OW = world(), names = (q, places) => plain(OW.find.merge(q, places).map(r => r.name));
  test('a city before the sights that carry its name; the sight itself before a village of that name; one and the same not twice', () => {
    const prague = names('prague', [P('Prague', 50.0874, 14.4213, 'city'), P('Prague', 35.48, -96.69, 'town'), P('Prague Castle', 50.0909, 14.4005, 'castle')]); assert.equal(prague[0], 'Prague'); assert.ok(prague.includes('Prague Castle')); assert.equal(prague.filter(n => n === 'Prague Castle').length, 1);
    assert.equal(names('eiffel tower', [P('Eiffel Tower', 48.8584, 2.2945, 'attraction')])[0], 'Eiffel Tower'); assert.equal(names('charles', [P('Charles', 40, -80, 'village')])[0], 'Charles Bridge'); assert.equal(names('petra', [P('Petra', 39.6, 3.11, 'town')])[0], 'Petra'); const t = names('telc', [P('Telč', 49.184, 15.4527, 'town')]); assert.equal(t[0], 'Telč', 'the town is not taken for its castle');
  });
  test('without accents, by the beginning of any word, in any order', () => { assert.ok(names('karlstejn', []).includes('Karlštejn')); assert.equal(names('castle pra', [])[0], 'Prague Castle'); assert.deepEqual(names('zzzzqq', []), []); assert.deepEqual(names('p', []), [], 'one letter says nothing'); });
  test('layers and pages of the menu are found by their names, houses by theirs', () => { const l = OW.find.merge('earthquakes', []); assert.equal(l[0].is, 'layer'); assert.equal(l[0].name, 'Earthquakes'); assert.equal(OW.find.merge('journals', [])[0].is, 'page'); assert.ok(!OW.find.merge('notes people', []).some(r => r.is === 'layer'), 'a stream of somebody is no layer'); });
  test('only what is public, or one’s own, is found among the things that are here', () => { const s = (id, o) => ['w' + id, { id, kind: 'marks', by: 'B', items: [{ id: 'x', text: 'The lantern ' + id, lat: 50.1, lon: 14.4, at: 5 }], ...o }], OW = page(DEJVICE, { weave: { docs: new Map([s('A', { public: true, owner: 'b' }), s('B', { public: false, owner: 'b' }), s('C', { public: false, owner: 'me' }), s('D', { link: true, public: false, owner: 'b' })]), standsAt: () => null }, me: { user: { uid: 'me' } } }); assert.deepEqual(plain(OW.find.local('lantern').left.map(r => r.name).sort()), ['The lantern A', 'The lantern C']); });
});
