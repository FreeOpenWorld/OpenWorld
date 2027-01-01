/* Rules for the code that the browser runs, checked by reading it. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url)), read = f => fs.readFileSync(root + f, 'utf8');
const OWN = [...fs.readdirSync(root + 'js').filter(f => f.endsWith('.js') && !f.startsWith('vendor-')).map(f => 'js/' + f), ...fs.readdirSync(root + 'layers').filter(f => f.endsWith('.js')).map(f => 'layers/' + f)];

describe('the tests themselves', () => {
  test('every file of tests is on the list of what is run (tests/package.json)', () => { const { scripts } = JSON.parse(read('tests/package.json')); for (const [dir, what] of [['static', scripts['test:static']], ['sealed', scripts['test:sealed']]]) for (const f of fs.readdirSync(root + 'tests/' + dir)) if (f.endsWith('.test.mjs')) assert.ok(what.includes(`${dir}/${f}`), `${dir}/${f} is run by nobody`); });
});

describe('links that leave the page', () => {
  test('every link that opens a new tab tells it nothing about this one', () => { for (const f of [...OWN, 'index.html', 'privacy.html']) for (const m of read(f).matchAll(/<a\b[^>]*target=\\?["']_blank\\?["'][^>]*>/g)) assert.match(m[0], /rel=\\?["']noopener noreferrer\\?["']/, `${f}: ${m[0].slice(0, 90)}`); });
  test('no window is opened by script, but for the one of Google in which somebody chooses out of their Drive, and the one in which somebody signs in at another service to show that an account is his', () => { for (const f of OWN) if (f !== 'js/drive.js' && f !== 'js/proofs.js') assert.ok(!/window\.open\(/.test(read(f)), f); const q = read('js/proofs.js'); assert.equal((q.match(/window\.open\(/g) || []).length, 1); assert.match(q, /window\.open\(DOOR \+ '#wait'/, 'it begins with a page of this site'); assert.match(q, /to = H\.web\(j\.url \|\| ''\)/, 'and goes on to an address on the open web'); const d = read('js/drive.js'); assert.equal((d.match(/window\.open\(/g) || []).length, 1); assert.match(d, /window\.open\(D\.address\(/); assert.match(d, /AUTH = 'https:\/\/accounts\.google\.com\/o\/oauth2\/v2\/auth'/); });
  const ctx = { window: { OW: { geo: {} } }, URL, console }; ctx.window.window = ctx.window; vm.createContext(ctx); vm.runInContext(read('js/layers.js'), ctx); const H = ctx.window.OW.help;
  test('only a plain web address becomes a link', () => {
    for (const u of ['https://example.org/a?b=1#c', 'http://example.org/', 'HTTPS://Example.org/x']) assert.ok(H.web(u), u);
    for (const u of ['javascript:void(0)', ' javascript:void(0)', 'JaVaScRiPt:void(0)', 'data:text/plain,x', 'vbscript:x', 'file:///etc/hosts', 'blob:https://example.org/1', '#', '', null, undefined, '//example.org/x', 'https://', 'ftp://example.org/', 'web+thing:x', 'java\tscript:void(0)']) assert.equal(H.web(u), '', String(u));
  });
  test('what is not a web address is written as plain words, and words are never read as markup', () => {
    assert.equal(H.out('javascript:void(0)', 'Station <b>website</b>'), 'Station &lt;b&gt;website&lt;/b&gt;');
    assert.equal(H.out('https://example.org/?a=1&b="2"', 'A & B'), '<a href="https://example.org/?a=1&amp;b=%222%22" target="_blank" rel="noopener noreferrer">A &amp; B</a>');
    assert.equal(H.esc(`<img src=x onerror=1> & "q" 'q'`), '&lt;img src=x onerror=1&gt; &amp; &quot;q&quot; &#39;q&#39;');
  });
  test('a card and the credits draw links only through that check', () => { const ui = read('js/ui.js'); assert.ok(!/href="\$\{esc\((?:c\.link|c\.more\[1\]|u|d\.source\[1\]|x\.source\[1\])\)\}"/.test(ui), 'an address goes into a link unchecked'); assert.match(ui, /OW\.help\.web\(c\.link\)/); });
});

describe('ways of running text as code', () => {
  for (const f of OWN) test(`${f}: no eval, no Function from text, no timer from text`, () => { const s = read(f); assert.ok(!/\beval\s*\(/.test(s) && !/new Function\s*\(/.test(s) && !/set(?:Timeout|Interval)\s*\(\s*["'`]/.test(s)); });
  test('only the test-build loader writes a whole document', () => { for (const f of OWN) if (f !== 'js/dev.js') assert.ok(!/document\.write\s*\(/.test(read(f)), f); });
  test('nothing listens to messages from other windows', () => { for (const f of OWN) assert.ok(!/addEventListener\(\s*['"]message['"]/.test(read(f)) && !/window\.onmessage/.test(read(f)), f); });
});

/* One file calls another by name, and nothing in a page without a build step says when that name has gone. On 27 December 2026 OW.indoor.rehang
   went, js/weave.js still called it, and for two days no picture hung in any gallery. */
describe('what one file calls in another', () => {
  const plain = f => read(f).replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[^:'"`\\])\/\/[^\n]*/g, '$1'), code = OWN.map(f => [f, plain(f)]), all = code.map(([, s]) => s).join('\n');
  /* a name is there if some file gives it to a part of the page (X.name = ), or has it among the methods of a class or in a list of what it hands out */
  const there = new Map(), has = n => { if (!there.has(n)) there.set(n, new RegExp(`\\.${n.replace(/\$/g, '\\$')} = |[{,]\\s*${n}\\s*[,}:]|(?:^|[;}\\n])\\s*(?:async )?${n}\\([^()]*\\) \\{`).test(all)); return there.get(n); };
  test('is there', () => { const gone = new Set(); let calls = 0; for (const [f, s] of code) for (const m of s.matchAll(/\bOW\.([\w$]+)\.([\w$]+)(?:\?\.)?\(/g)) { calls++; if (!/^(then|catch|has|get|set|add|delete|toString)$/.test(m[2]) && !has(m[2])) gone.add(`${f} calls OW.${m[1]}.${m[2]}`); } assert.ok(calls > 800, String(calls)); assert.deepEqual([...gone], []); });
  test('and the check sees what has gone', () => assert.equal(has('rehang'), false));
});

describe('the database door (js/me.js)', () => {
  const s = read('js/me.js');
  test('the name of an entry is always written as one piece of the address', () => { assert.ok(!/ask\(\s*['"`]\/(?:weaves|words|reports|\$\{coll\})\//.test(s), 'an entry name is joined into an address as it comes'); assert.match(s, /const at = \(coll, id\) => `\/\$\{coll\}\/\$\{encodeURIComponent\(String\(id\)\)\}`/); });
});

describe('what the weaver must keep doing (js/weave.js, js/talk.js, js/guide.js)', () => {
  const w = read('js/weave.js'), t = read('js/talk.js'), g = read('js/guide.js');
  test('a kind is looked up among the ways only', () => assert.match(w, /const WAY = Object\.assign\(Object\.create\(null\)/));
  test('each entry of the public shelf is read by itself', () => assert.match(w, /for \(const s of l\.sort\(old\)\) \{ if \(docs\.has\('w' \+ s\.id\)\) continue; try \{[^]*?const d = put\(s\);[^]*?\} catch/));
  test('an AI\'s answer can make a thing private, never public', () => { assert.match(g, /vis: j\.vis === 'me' \? 'me' : null/); assert.ok(!/j\.vis === 'all'/.test(g)); });
  test('words said in public carry no title and no spot of the thing', () => assert.match(t, /title: open \? '' : H\.short\(ref\.title/));
  test('leaving for good does not swallow a failure', () => { const f = t.slice(t.indexOf('T.forgetMe = async'), t.indexOf('mail = null; };', t.indexOf('T.forgetMe = async'))); assert.ok(f.length > 50 && !/catch/.test(f), 'forgetMe hides errors'); });
  test('the name a visitor signs with is kept per account', () => { assert.match(w, /const byKey = \(\) => BY \+ '\.' \+/); for (const f of OWN) assert.ok(!/localStorage\.setItem\(\s*(?:'openworld\.by'|BY|W\(\)\.BY)\s*,/.test(read(f)), f + ' writes the shared name'); });
});

describe('what is too large is refused in words that help (js/net.js and those who call it)', () => {
  /* js/net.js run by itself, with a stand-in for fetch that offers an answer of a given size */
  const net = async (bytes, o) => { let asked = 0; const ctx = { window: {}, setTimeout, clearTimeout, AbortController, DOMException, Response, Blob, console,
      fetch: async () => { asked++; return new Response(new Uint8Array(bytes), { headers: { 'content-type': 'application/json' } }); } };
    vm.createContext(ctx); vm.runInContext(read('js/net.js'), ctx);
    try { await ctx.window.OW.net.text('https://feeds.example/a.json', { keep: 0, tries: 3, ...o }); return { asked, said: null }; } catch (e) { return { asked, said: e.message, status: e.status }; } };
  test('what fits is read', async () => { const r = await net(1000, { max: 2000 }); assert.equal(r.said, null); });
  test('what is over is refused, the limit is named, and it is not asked for a second time', async () => { const r = await net(3e6, { max: 2e6 }); assert.equal(r.said, 'say:That file is larger than 2 MB'); assert.equal(r.status, 413); assert.equal(r.asked, 1); });
  test('whoever asks can say what it was and what to do about it', async () => { const r = await net(3e6, { max: 2e6, big: 'That feed is too long. A shorter one will be read' }); assert.equal(r.said, 'say:That feed is too long. A shorter one will be read'); });
  const w = read('js/weave.js'), l = read('js/layers.js');
  test('a feed and a model that are over say so with their limit and a way out', () => { assert.match(w, /FEED_BIG = 'That feed is larger than 8 MB[^']+shorter one/); assert.match(w, /MODEL_BIG = 'That model is larger than 40 MB[^']+thinner one/); assert.equal((w.match(/max: FEED_MOST, big: FEED_BIG/g) || []).length, 2); assert.equal((w.match(/max: MODEL_MOST, big: MODEL_BIG/g) || []).length, 5); assert.ok(!/max: (FEED|MODEL)_MOST \}/.test(w)); });
  test('a picture that is over is named as too large, not as kept from other pages', () => assert.match(w, /if \(e && e\.status === 413\) big\+\+; else shut\+\+;/));
  test('a visitor who switches on somebody else\'s stream is told the same words, and the page does not fetch it over and over', () => { assert.match(l, /if \(m\.startsWith\('say:'\)\) return m\.slice\(4\);/); assert.match(l, /next = e && e\.status === 413 \? 0 :/); });
});

describe('a server that lets nobody in is known as silent (js/net.js)', () => {
  const world = answers => { let now = 1e12; const ctx = { window: {}, setTimeout: (f, ms) => setTimeout(f, Math.min(ms, 1)), clearTimeout, AbortController, DOMException, Response, Blob, console, Date: { now: () => now }, fetch: async () => { const [what, took] = answers.length > 1 ? answers.shift() : answers[0]; now += took; if (what === 'nothing') throw new TypeError('Failed to fetch'); return new Response('x', { status: what }); } }; vm.createContext(ctx); vm.runInContext(read('js/net.js'), ctx); const N = ctx.window.OW.net, ask = () => N.text('https://shut.test/1', { tries: 1 }).catch(e => e.message); return { N, ask, later: ms => { now += ms; } }; };
  const silent = w => w.N.silent('https://shut.test/other');
  test('two refusals one after the other, or one question that hung until the browser gave up', async () => { const a = world([['nothing', 200]]); assert.equal(silent(a), false); await a.ask(); assert.equal(silent(a), false, 'once may be a hiccup'); await a.ask(); assert.equal(silent(a), false, 'nor do two at the same moment count'); a.later(3000); await a.ask(); assert.equal(silent(a), true); assert.equal(a.N.silent('https://another.test/'), false); a.later(601000); assert.equal(silent(a), false, 'after ten minutes it is asked again'); const b = world([['nothing', 21000]]); await b.ask(); assert.equal(silent(b), true); });
  test('whoever answered once, be it with an error, is not', async () => { const a = world([[404, 100], ['nothing', 21000]]); await a.ask(); await a.ask(); a.later(3000); await a.ask(); assert.equal(silent(a), false); const b = world([['nothing', 21000], [200, 100]]); await b.ask(); assert.equal(silent(b), true); await b.ask(); assert.equal(silent(b), false, 'and one that answers again is there again'); });
});

describe('a typed question does not wait for the browser’s own store (js/net.js)', () => {
  /* a store that takes its time, as it does while a city is being written into it */
  const world = slow => { let asked = 0; const later = (o, v, ms) => { setTimeout(() => { o.result = v; if (o.onsuccess) o.onsuccess(); }, ms); return o; }, base = { transaction: () => { const t = {}; setTimeout(() => t.oncomplete && t.oncomplete(), slow); return { objectStore: () => ({ get: () => ({ result: { t: Date.now(), v: 'old' } }), put: () => ({}), openCursor: () => ({}) }), set oncomplete(f) { t.oncomplete = f; }, set onerror(f) {}, set onabort(f) {} }; } };
    const ctx = { window: {}, setTimeout, clearTimeout, AbortController, DOMException, Response, Blob, console, indexedDB: { open: () => later({}, base, 0) }, fetch: async () => { asked++; return new Response('new'); } }; vm.createContext(ctx); vm.runInContext(read('js/net.js'), ctx); return { net: ctx.window.OW.net, asked: () => asked }; };
  test('with hurry it is asked anew after that time, without it the older answer is waited for; and what is found in time is taken', async () => {
    const a = world(2400), t0 = performance.now(); assert.equal(await a.net.text('https://x.test/1', { keep: 86400, hurry: 60 }), 'new'); assert.ok(performance.now() - t0 < 2000); assert.equal(await a.net.text('https://x.test/2', { keep: 86400 }), 'old'); assert.equal(a.asked(), 1); const b = world(5); assert.equal(await b.net.text('https://x.test/3', { keep: 86400, hurry: 300 }), 'old'); assert.equal(b.asked(), 0); });
  test('a store that is stuck holds up nothing: after five seconds it is asked on the line, and whoever asks next hardly waits at all', async () => {
    /* ten times as fast as in life */ let now = 1e12, asked = 0; const quick = (f, ms) => setTimeout(() => { now += ms; f(); }, ms / 10), never = { objectStore: () => ({ get: () => ({}), put: () => ({}), openCursor: () => ({}) }) }, ctx = { window: {}, setTimeout: quick, clearTimeout, AbortController, DOMException, Response, Blob, console, Date: { now: () => now }, indexedDB: { open: () => { const o = {}; setTimeout(() => { o.result = { transaction: () => never }; o.onsuccess(); }, 0); return o; } }, fetch: async () => { asked++; return new Response('new'); } }; vm.createContext(ctx); vm.runInContext(read('js/net.js'), ctx); const N = ctx.window.OW.net;
    const t0 = performance.now(); assert.equal(await N.text('https://x.test/1', { keep: 86400 }), 'new'); const first = performance.now() - t0; assert.ok(first > 400 && first < 4000, 'after five seconds: ' + first); /* half a second here; a busy machine may take longer */ const t1 = performance.now(); assert.equal(await N.text('https://x.test/2', { keep: 86400 }), 'new'); assert.equal(await N.recall('a note', 86400), null); assert.ok(performance.now() - t1 < Math.max(300, first * 0.7), 'the next ones hardly wait'); assert.equal(asked, 2); });
  test('the very first question of the page, on which everything else waits, looks there for a moment only', () => assert.match(read('js/world.js'), /const planet = [^\n]+hurry: 1500/));
  test('the search asks like that', () => { assert.match(read('js/path.js'), /photon\.komoot\.io\/api\/[^\n]+hurry: o\.typing \? 150 : 0/); assert.match(read('js/path.js'), /photon\.komoot\.io\/reverse\?[^\n]+osm_tag[^\n]+hurry: 150/); });
});

describe('the map of what may be fetched', () => {
  test('nothing in the code asks for a plain-http address', () => { for (const f of OWN) for (const m of read(f).matchAll(/["'`]http:\/\/[^"'`\s]+/g)) assert.ok(/^.http:\/\/www\.(w3\.org|wikidata\.org\/(entity|prop))/.test(m[0]) || /replace\(\s*$/.test(read(f).slice(Math.max(0, m.index - 9), m.index)), `${f}: ${m[0]}`); });
});

describe('a thing made from words is a plan, read with care whoever wrote it (js/make.js)', () => {
  const ctx = { window: { OW: { geo: {}, help: { short: (s, n = 220) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n) + '…' : s; } } } }, TextEncoder, console }; vm.createContext(ctx); vm.runInContext(read('js/make.js'), ctx); const M = ctx.window.OW.make;
  test('only known shapes stay, and every number is held within bounds', () => {
    const p = M.clean({ title: '<img src=x onerror=1>'.repeat(9), parts: [{ shape: 'script', at: [0, 0, 0], size: [1, 1, 1] }, { shape: 'box', at: ['x', -5, 1e12], size: [1e12, 0, null], color: 'javascript:alert(1)', finish: 'evil', turn: 1e9, ring: { n: 1e9, r: -4, rise: 1e9 } }] });
    assert.equal(p.parts.length, 1); const q = p.parts[0]; assert.deepEqual(JSON.parse(JSON.stringify(q.at)), [-40, 0, 40]); assert.ok(q.size.every(v => v >= 0.05 && v <= 60)); assert.match(q.color, /^#[0-9a-f]{6}$/); assert.equal(q.finish, undefined); assert.ok(q.ring.n <= 72 && q.ring.r >= 0.2 && q.ring.rise <= 3); assert.ok(p.title.length <= 57);
  });
  test('a plan cannot grow without end', () => { const p = M.clean({ parts: Array.from({ length: 500 }, () => ({ shape: 'box', at: [0, 0, 0], size: [1, 1, 1], ring: { n: 72, r: 5 } })) }); assert.ok(M.count(p) <= 420); });
  test('what is no plan is nothing', () => { for (const x of [null, 7, 'box', {}, { parts: 'box' }, { parts: [] }, { parts: [{}] }]) assert.equal(M.clean(x), null); assert.equal(M.read('{"parts":[{"shape":"box"'), null); assert.equal(M.read('x'.repeat(50000)), null); });
  test('words give a plan, the same words the same plan, and the plan a model in glTF form', () => {
    const w = 'a tribute to the lighthouse keepers, in the middle of the harbour square', a = M.compose(w), b = M.compose(w); assert.equal(JSON.stringify(a), JSON.stringify(b)); assert.ok(a.parts.length >= 4);
    const g = M.glb(a), dv = new DataView(g); assert.equal(dv.getUint32(0, true), 0x46546c67); assert.equal(dv.getUint32(8, true), g.byteLength); const n = dv.getUint32(12, true), j = JSON.parse(new TextDecoder().decode(new Uint8Array(g, 20, n))); assert.equal(j.asset.version, '2.0'); assert.ok(j.meshes[0].primitives.length >= 1); for (const v of j.bufferViews) assert.ok(v.byteOffset + v.byteLength <= j.buffers[0].byteLength);
  });
  test('an AI\'s design never decides who may see the thing', () => { const m = read('js/menu.js'), w = read('js/weave.js'); assert.match(w, /kind: 'made', ref: '', name: H\.short\(spec\.title, 56\), at: Date\.now\(\), owner: me\.user\.uid, by: byName\(\), public: false/); assert.ok(!/public:\s*(?:j|got|spec|plan)\./.test(m + w)); });
});
