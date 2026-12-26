/* Rules for the code that the browser runs, checked by reading it. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url)), read = f => fs.readFileSync(root + f, 'utf8');
const OWN = [...fs.readdirSync(root + 'js').filter(f => f.endsWith('.js') && !f.startsWith('vendor-')).map(f => 'js/' + f), ...fs.readdirSync(root + 'layers').filter(f => f.endsWith('.js')).map(f => 'layers/' + f)];

describe('links that leave the page', () => {
  test('every link that opens a new tab tells it nothing about this one', () => { for (const f of [...OWN, 'index.html', 'privacy.html']) for (const m of read(f).matchAll(/<a\b[^>]*target=\\?["']_blank\\?["'][^>]*>/g)) assert.match(m[0], /rel=\\?["']noopener noreferrer\\?["']/, `${f}: ${m[0].slice(0, 90)}`); });
  test('no window is opened by script', () => { for (const f of OWN) assert.ok(!/window\.open\(/.test(read(f)), f); });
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

describe('the database door (js/me.js)', () => {
  const s = read('js/me.js');
  test('the name of an entry is always written as one piece of the address', () => { assert.ok(!/ask\(\s*['"`]\/(?:weaves|words|reports|\$\{coll\})\//.test(s), 'an entry name is joined into an address as it comes'); assert.match(s, /const at = \(coll, id\) => `\/\$\{coll\}\/\$\{encodeURIComponent\(String\(id\)\)\}`/); });
});

describe('what the weaver must keep doing (js/weave.js, js/talk.js, js/guide.js)', () => {
  const w = read('js/weave.js'), t = read('js/talk.js'), g = read('js/guide.js');
  test('a kind is looked up among the ways only', () => assert.match(w, /const WAY = Object\.assign\(Object\.create\(null\)/));
  test('each entry of the public shelf is read by itself', () => assert.match(w, /for \(const s of l\) \{ if \(docs\.has\('w' \+ s\.id\)\) continue; try \{ put\(s\); \} catch/));
  test('an AI\'s answer can make a thing private, never public', () => { assert.match(g, /vis: j\.vis === 'me' \? 'me' : null/); assert.ok(!/j\.vis === 'all'/.test(g)); });
  test('words said in public carry no title and no spot of the thing', () => assert.match(t, /title: open \? '' : H\.short\(ref\.title/));
  test('leaving for good does not swallow a failure', () => { const f = t.slice(t.indexOf('T.forgetMe = async'), t.indexOf('mail = null; };', t.indexOf('T.forgetMe = async'))); assert.ok(f.length > 50 && !/catch/.test(f), 'forgetMe hides errors'); });
  test('the name a visitor signs with is kept per account', () => { assert.match(w, /const byKey = \(\) => BY \+ '\.' \+/); for (const f of OWN) assert.ok(!/localStorage\.setItem\(\s*(?:'openworld\.by'|BY|W\(\)\.BY)\s*,/.test(read(f)), f + ' writes the shared name'); });
});

describe('the map of what may be fetched', () => {
  test('nothing in the code asks for a plain-http address', () => { for (const f of OWN) for (const m of read(f).matchAll(/["'`]http:\/\/[^"'`\s]+/g)) assert.ok(/^.http:\/\/www\.(w3\.org|wikidata\.org\/(entity|prop))/.test(m[0]) || /replace\(\s*$/.test(read(f).slice(Math.max(0, m.index - 9), m.index)), `${f}: ${m[0]}`); });
});
