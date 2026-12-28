/* The archive of the time machine (layers/archive.js), the national grids its pictures may be cut along (js/worker.js),
   and the lists of aerial photos and parcels that change with the country (layers/ground.js, layers/city.js). */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import vm from 'node:vm';
const read = f => fs.readFileSync(new URL('../../' + f, import.meta.url), 'utf8'), worker = read('js/worker.js');
const inside = (la, lo, b) => lo > b[0] && lo < b[2] && la > b[1] && la < b[3], xyz = (url, o) => ({ url, ...o }), wms = (base, layer, o) => xyz(`${base}?SERVICE=WMS&LAYERS=${layer}&BBOX={bbox}`, { size: 512, ...o });
const ctx = { window: { OW: { archive: [], kit: { inside, PRAGUE: [14.22, 49.94, 14.71, 50.18], IPR: { source: ['IPR Praha', 'https://geoportalpraha.cz/en'], licence: 'CC BY 4.0', credit: '© IPR Praha' }, xyz, praha: (s, o) => xyz(`https://gs-pub.praha.eu/${s}?bbox={bbox}`, o), wms } } } }; vm.createContext(ctx); vm.runInContext(read('layers/archive.js'), ctx);
const A = ctx.window.OW.archive, find = (la, lo, h = {}) => A.find(a => a.at(la, lo, { cc: '', state: '', city: '', ...h }));

describe('the archive', () => {
  test('every place says whose its sheets are, and has some for each year from its first to its last', () => {
    assert.ok(A.length >= 20); assert.equal(new Set(A.map(a => a.id)).size, A.length);
    for (const a of A) { assert.ok(a.credit && /^https:\/\//.test(a.source[1]), a.id); assert.equal(a.area.length, 4, a.id); assert.ok(a.area[0] < a.area[2] && a.area[1] < a.area[3], a.id); assert.equal(a.pick(a.until).length, 0, `${a.id} ends in ${a.until}`);
      for (let y = a.from; y < a.until; y++) { const p = a.pick(y); assert.ok(p.length, `${a.id} has nothing for ${y}`); for (const s of p) { assert.ok(s.key && s.name && /^https:\/\//.test(s.tiles.url), a.id); assert.ok(/\{bbox\}|\{z\}/.test(s.tiles.url), s.tiles.url); if (s.tiles.grid) assert.ok(new RegExp(`\\n    ${s.tiles.grid[0]}: \\{`).test(worker), 'the worker knows this grid'); } } } });
  test('the right archive answers for a spot', () => { const is = (id, ...w) => assert.equal((find(...w) || {}).id, id, id);
    is('prague', 50.1, 14.39, { cc: 'CZ', city: 'Prague' }); is('cz', 49.19, 16.6, { cc: 'CZ', state: 'Southeast' }); is('vienna', 48.2, 16.37, { cc: 'AT', city: 'Vienna' }); is('tyrol', 47.27, 11.39, { cc: 'AT', state: 'Tyrol' }); is(undefined, 47.07, 15.44, { cc: 'AT', state: 'Styria' }); is('berlin', 52.52, 13.4, { cc: 'DE', city: 'Berlin' }); is('brandenburg', 52.4, 13.05, { cc: 'DE', state: 'Brandenburg' }); is('hamburg', 53.55, 10, { cc: 'DE', city: 'Hamburg' }); is('saxony', 51.05, 13.74, { cc: 'DE', state: 'Saxony' }); is(undefined, 52.13, 11.63, { cc: 'DE', state: 'Saxony-Anhalt' }); is(undefined, 52.37, 9.73, { cc: 'DE', state: 'Lower Saxony' }); is('flanders', 51.05, 3.72, { cc: 'BE', state: 'Flanders' }); is('wallonia', 50.47, 4.87, { cc: 'BE', state: 'Wallonia' }); is('nl', 52.37, 4.89, { cc: 'NL' }); is(undefined, 12.1, -68.9, { cc: 'NL', state: 'Curaçao' }); is('toronto', 43.65, -79.38, { cc: 'CA' }); is(undefined, 45.5, -73.6, { cc: 'CA' }); });
  test('Prague goes from its plans to the first photograph of the whole country, which asks for a credit of its own', () => { const a = find(50.1, 14.39), p = a.pick(1953); assert.equal(p[0].key, 'cz1953'); assert.ok(/CENIA/.test(p[0].credit) && /MO ČR/.test(p[0].credit)); assert.ok(/IPR/.test(a.credit) && !a.pick(1944)[0].credit); });
  test('the Dutch sheets are the newest of their time', () => { const a = A.find(q => q.id === 'nl'); assert.equal(a.pick(1899)[0].key, 'nl1899'); assert.equal(a.pick(1898)[0].key, 'nl1893'); assert.equal(a.pick(2019)[0].key, 'nl2015'); assert.equal(a.pick(1814).length, 0); });
});

describe('a grid of a country’s own', () => {
  const src = worker.slice(worker.indexOf('  const GRIDS = {'), worker.indexOf('  function urlFor(o, z, x, y) {')), inGrid = vm.runInNewContext(src + '; inGrid');
  /* reckoned with pyproj, see tests/tools/grids.py */
  test('spots lie where the surveyors have them, to a few centimetres', () => { for (const [g, lat, lon, e, n] of [['jtsk', 50.0878, 14.4205, -742858.0, -1042968.64], ['jtsk', 49.1951, 16.6068, -598248.74, -1160744.68], ['rd', 52.37453253, 4.88352559, 120700.91, 487525.73], ['rd', 53.21938317, 6.56820053, 233883.31, 582065.41], ['rd', 51.2, 3.4, 16118.27, 358622.87], ['lest', 59.437, 24.745, 542275.38, 6589030.82], ['lest', 58.38, 26.72, 659081.55, 6474284.18]]) { const p = inGrid(g, lat, lon); assert.ok(Math.hypot(p[0] - e, p[1] - n) < 0.1, `${g} ${lat},${lon}: ${p}`); } });
  test('a map service that is asked in that grid gets the box of the piece', () => { const url = vm.runInNewContext(worker.slice(worker.indexOf('  function urlFor(o, z, x, y) {'), worker.indexOf('  const image = (o, z, x, y) => {')) + '; urlFor', { HALF: 20037508.342789244 }); assert.equal(url({ url: 'q?b={bbox}', grid: ['lest', 300000, 6700000, 2048, 512] }, 10, 3, 2), 'q?b=303072,6696928,304096,6697952'); assert.equal(url({ url: '{z}/{y}/{x}', grid: ['rd', 0, 0, 8, 256] }, 5, 7, 9), '5/9/7'); });
});

describe('what changes with the country', () => {
  const body = (f, a, b) => { const s = read(f), i = s.indexOf(a); assert.ok(i > 0); return s.slice(i, s.indexOf(b, i) + b.length); };
  test('each parcel map has its people, their page and a box or a tile to ask for; a region is only looked for in its own country', () => {
    const LOTS = vm.runInNewContext(body('layers/city.js', '  const lots = (base, layer)', '\n  ];\n') + '; LOTS', { wms: (base, layer, o) => ({ url: `${base}?LAYERS=${layer}&BBOX={bbox}`, ...o }) }); assert.ok(LOTS.length >= 24); const who = (cc, state) => (LOTS.find(a => a[0] === cc && (!a[1] || a[1].test(state || ''))) || [])[2];
    for (const [cc, re, name, page, t] of LOTS) { assert.ok(/^[A-Z]{2}$/.test(cc) && name && /^https:\/\//.test(page) && /^https:\/\//.test(t.url) && /\{bbox\}|\{z\}/.test(t.url), name); assert.ok(re === null || typeof re.test === 'function'); }
    assert.equal(who('DE', 'Lower Saxony'), 'LGLN, CC BY 4.0'); assert.equal(who('DE', 'Saxony'), 'GeoSN'); assert.equal(who('DE', 'Saxony-Anhalt'), undefined, 'its terms could not be read plainly'); assert.equal(who('BE', 'Wallonia'), 'Service public de Wallonie, AGDP'); assert.equal(who('SK'), undefined); });
  test('each aerial photo is asked for in its own region: Lower Saxony is not Saxony', () => { const src = body('layers/ground.js', '  const AERIAL = [', '\n  ];\n'), t = () => ({ url: 'https://x/{z}' }), A = vm.runInNewContext(src + '; AERIAL', { air: t, airWms: t, airArc: t, SWISS: t(), CZ: [12, 48, 19, 51], encodeURIComponent, JSON }), who = (cc, state) => (A.find(a => a[0] === cc && (!a[1] || a[1].test(state || ''))) || [])[2];
    assert.ok(A.length > 40); for (const a of A) assert.ok(a[2] && /^https:\/\//.test(a[3]) && [].concat(a[5]).every(q => q.url), String(a[2]));
    assert.equal(who('DE', 'Lower Saxony'), 'LGLN'); assert.equal(who('DE', 'Niedersachsen'), 'LGLN'); assert.equal(who('DE', 'Saxony'), 'GeoSN'); assert.ok(/LSA|Sachsen-Anhalt/.test(who('DE', 'Saxony-Anhalt'))); assert.ok(who('SI')); assert.ok(/Capital/.test(who('AU', 'Australian Capital Territory'))); });
});
