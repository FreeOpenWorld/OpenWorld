/* The copy of a LinkedIn account (js/exports.js) and the path through a life that is laid out from it (js/path.js): what
   is read, what is never opened, how a place is found, and how the stations lie on the ground. Everybody here is made up. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import vm from 'node:vm';
import { zip } from '../tools/zip.mjs';
import { FILES, places } from '../tools/linkedin.mjs';
const read = f => fs.readFileSync(new URL('../../' + f, import.meta.url), 'utf8'), plain = x => JSON.parse(JSON.stringify(x)), short = (s, n = 220) => (String(s).length > n ? String(s).slice(0, n) + '…' : String(s)), asked = [];
const ctx = { window: { OW: { help: { short }, icons: {}, net: { json: async u => { asked.push(u); return { features: places(decodeURIComponent(/[?&]q=([^&]*)/.exec(u)[1])) }; } } } }, console, TextDecoder, TextEncoder, Response, Blob, File, DecompressionStream, setTimeout, clearTimeout, URL, document: {} }; ctx.OW = ctx.window.OW; vm.createContext(ctx); for (const f of ['js/geo.js', 'js/exports.js', 'js/path.js']) vm.runInContext(read(f), ctx);
const { help: H, path: P, geo: G } = ctx.window.OW, spied = (l, opened) => ({ name: 'Complete_LinkedInDataExport', list: l.map(([n, b]) => ({ name: 'Complete_LinkedInDataExport/' + n, size: b.length, blob: async () => { opened.push(n); return new Blob([b]); } })) });
const PRIVATE = /messages|Connections|Invitations|PhoneNumbers|Profile\.csv|Comments|Applications/;

describe('the copy of a LinkedIn account', () => {
  const check = r => { assert.equal(r.from, 'LinkedIn'); assert.deepEqual(plain(r.parts), { mark: 3, school: 2, job: 2, praise: 1, post: 2 }); assert.ok(!/SECRET|HIDDEN/.test(JSON.stringify(plain(r))), 'something private came along');
    const p = plain(r.path); assert.deepEqual(p.map(s => [s.kind, s.title, s.from, s.to || '']), [['school', 'MICA', '2004', '2006'], ['school', 'Westville Technical School', '2006', '2010'], ['job', 'Hill & Sons', '2010-03', '2015-05'], ['job', 'Tidewater Works', '2015-06', '']]);
    assert.match(p[2].text, /Clerk of the Quarter/, 'a prize stands with the job of its time'); assert.match(p[3].text, /Knots, The Rope Board/); assert.match(p[3].text, /Kept the harbour\.\n- Counted the ships\n- Lit the lamps/, 'lines that were run together are lines again');
    const first = [...r.items].map(i => i.text).find(t => /Second line/.test(t)); assert.equal(first, 'First line.\n\nSecond line, with a "word" in it.'); assert.equal(r.praise.length, 1); assert.match(r.praise[0].text, /Ada wrote everything down/); };
  test('jobs, schools, posts and recommendations are read, as a .zip and as a folder; messages, contacts and numbers are not even opened', async () => {
    check(await H.readExport(await H.parcel([new File([zip(FILES)], 'Complete_LinkedInDataExport.zip')]))); const opened = []; check(await H.readExport(spied(FILES, opened))); assert.ok(opened.length >= 5); for (const n of opened) assert.ok(!PRIVATE.test(n), n + ' was opened'); });
  test('out of a heap of unknown tables none is guessed: until December 2026 the largest was taken, which in this copy is the messages', async () => {
    const opened = [], heap = spied([['messages.csv', FILES[0][1]], ['alpha.csv', Buffer.from('a,b\n1,2\n')], ['beta.csv', Buffer.from('a,b\n1,2\n')]], opened); await assert.rejects(async () => H.readExport(heap), /Choose the one you mean/); assert.deepEqual(opened, []);
    await assert.rejects(async () => H.readExport(spied([['messages.csv', FILES[0][1]]], opened))); assert.deepEqual(opened, [], 'nor when the messages are all there is'); });
});

describe('a path through a life (js/path.js)', () => {
  test('stations are bounded, known, in the order of the years, and each has a place on Earth', () => {
    const l = P.clean([{ id: 'b', kind: 'job', title: 'B', lat: 1, lon: 2, from: '2010', to: '2012-05', text: 'x'.repeat(9000), extra: 'no' }, { id: 'a', kind: 'evil', title: '  A\n a ', lat: 3, lon: 4, from: '1990-13' }, { title: 'nowhere' }, { title: 'off', lat: 95, lon: 0 }, { lat: 1, lon: 1 }, { id: 'b', title: 'C', lat: 5, lon: 6, from: '2001' }, 'text', null]); assert.deepEqual(plain(l).map(s => [s.title, s.kind, s.from, s.to]), [['C', 'other', '2001', ''], ['B', 'job', '2010', '2012-05'], ['A a', 'other', '', '']]);
    assert.equal(new Set(l.map(s => s.id)).size, 3, 'two of one name are told apart'); assert.ok(l[1].text.length <= 1401); assert.ok(!('extra' in l[1])); assert.equal(P.clean('x').length, 0); assert.ok(P.clean(Array.from({ length: 200 }, (_, i) => ({ title: 't' + i, lat: 1, lon: 1 }))).length <= 60); });
  test('its years in words', () => { const w = (from, to) => P.when({ from, to }); assert.equal(w('2010-03', '2015-05'), 'March 2010 to May 2015'); assert.equal(w('2015-06', ''), 'since June 2015'); assert.equal(w('', '1999'), 'until 1999'); assert.equal(w('2001', '2001'), '2001'); assert.equal(w('', ''), ''); });
  test('a town is found also by the way LinkedIn writes it; a school only by its own name; what is not sure is left open', async () => {
    assert.equal((await P.find('Eastport Area, Testland', 'town')).lat, 12.4); assert.equal((await P.find('Westville Technical School', 'school')).lat, 12.346); assert.equal(await P.find('MICA', 'school'), null, 'a village that sounds alike is no school'); assert.equal((await P.find('mica', 'typed')).lat, 47.1, 'who writes it themselves gets the best answer'); assert.deepEqual(plain(await P.find('50.1, 14.4')), { lat: 50.1, lon: 14.4, name: '50.1, 14.4' }); assert.equal(await P.find(' '), null); for (const u of asked) assert.ok(u.startsWith('https://photon.komoot.io/api/?q=')); });
  test('stations of one town stand along a short walk that points onwards; between towns the thread goes through the air', () => {
    const it = P.clean([{ id: 'a', title: 'A', lat: 50, lon: 14, from: '2000' }, { id: 'b', title: 'B', lat: 50.0005, lon: 14.0005, from: '2001' }, { id: 'c', title: 'C', lat: 50, lon: 14, from: '2002' }, { id: 'd', title: 'D', lat: 48, lon: 14, from: '2003' }]), L = P.lay(it); assert.equal(L.towns.length, 2); const d = (a, b) => G.distance(a.lat, a.lon, b.lat, b.lon), s = L.stand; assert.ok(Math.abs(d(s[0], s[2]) - 15) < 0.3, String(d(s[0], s[2]))); assert.ok(d(s[0], s[1]) > 7 && d(s[0], s[1]) < 11); assert.ok(s[2].lat < s[0].lat, 'the walk points to the next town, in the south'); assert.deepEqual(plain(L.thread).map(t => t.air), [false, false, true]);
    const bow = P.bow(L.thread[2]), top = Math.max(...bow.map(p => p[2])); assert.ok(top > 30000 && top < 60000, `the bow is ${top} m high`); assert.ok(bow[0][2] < 1 && bow[bow.length - 1][2] < 1); });
});
