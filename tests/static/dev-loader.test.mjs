/* The loader for test builds (js/dev.js) ran at the live site's own address until 27 December 2026. Since then it
   runs at ranaji10.github.io/openworld-test/, where nobody is signed in, and dev.html only sends on. It must still open nothing but the newest commit of a branch that exists in this repository. Here the loader is
   run with stand-ins for the address bar, the page, GitHub and jsDelivr, and every address it asks for is noted. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const src = fs.readFileSync(fileURLToPath(new URL('../../js/dev.js', import.meta.url)), 'utf8');
const HEAD = 'a'.repeat(40), OTHER = 'b'.repeat(40), PAGE = '<!DOCTYPE html><html><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\' https://www.gstatic.com/firebasejs/; base-uri \'self\'"><title>x</title></head><body></body></html>';
/* GitHub as the stand-in knows it: two branches of this repository, and one commit that exists but that no branch here stands at */
const github = path => { const br = { main: HEAD, 'security/hardening': HEAD, dec26b: HEAD }; let m;
  if ((m = /^\/repos\/FreeOpenWorld\/OpenWorld\/branches\/(.+)$/.exec(path))) return br[decodeURIComponent(m[1])] ? { name: m[1], commit: { sha: br[decodeURIComponent(m[1])] } } : null;
  if ((m = /^\/repos\/FreeOpenWorld\/OpenWorld\/commits\/([0-9a-f]+)\/branches-where-head$/.exec(path))) return Object.entries(br).filter(([, s]) => s === m[1]).map(([name]) => ({ name }));
  if ((m = /^\/repos\/FreeOpenWorld\/OpenWorld\/commits\/([0-9a-f]+)$/.exec(path))) { const full = [HEAD, OTHER].find(s => s.startsWith(m[1])); return full ? { sha: full } : null; }
  return null; };
async function run(search, { api = 200, page = PAGE } = {}) {
  const asked = [], said = { textContent: '' }, written = [];
  const fetch = async (u, o) => { asked.push(String(u)); const url = new URL(u);
    if (url.host === 'api.github.com') { if (api !== 200) return { ok: false, status: api, json: async () => ({}) }; const j = github(url.pathname); return { ok: !!j, status: j ? 200 : 404, json: async () => j }; }
    if (url.host === 'cdn.jsdelivr.net') { const ok = url.pathname === `/gh/FreeOpenWorld/OpenWorld@${HEAD}/index.html`; return { ok, status: ok ? 200 : 404, text: async () => (ok ? page : 'Couldn\'t find the requested file.') }; }
    throw new Error('asked for something else: ' + u); };
  const ctx = { location: { search }, URLSearchParams, URL, encodeURIComponent, fetch, document: { getElementById: () => said, open() {}, write: t => written.push(t), close() {} } };
  vm.createContext(ctx); vm.runInContext(src, ctx); for (let k = 0; k < 20; k++) await new Promise(r => setImmediate(r));
  return { asked, said: said.textContent, written: written[0] || null, cdn: asked.filter(u => u.includes('jsdelivr')) };
}

describe('dev.html refuses', () => {
  for (const [what, b] of [['a name that climbs out of the repository', 'x/../../attacker/repo@main'], ['a name that climbs to another corner of the CDN', 'x/../../../npm/some-package@1.0.0'], ['a name with two dots', 'main..x'], ['a name with an at sign', 'main@evil'], ['a name with a quote and a tag', 'main"><b>'], ['a name with a per cent sign', 'x%2f..%2f..%2fa%2fb'], ['a name with a question mark', 'main?x=1'], ['a name that begins with a dot', '.git'], ['a name that begins with a slash', '/x'], ['a name of 121 letters', 'x'.repeat(121)]])
    test(what, async () => { const r = await run('?b=' + encodeURIComponent(b)); assert.equal(r.asked.length, 0, 'it asked for ' + r.asked[0]); assert.equal(r.written, null); assert.match(r.said, /not the name of a branch/); });
  test('a commit that no branch of this repository stands at (a commit in somebody\'s fork looks like this)', async () => { const r = await run('?b=' + OTHER); assert.equal(r.cdn.length, 0); assert.equal(r.written, null); assert.match(r.said, /No branch of this repository/); });
  test('the same commit by a short hash', async () => { const r = await run('?b=' + OTHER.slice(0, 7)); assert.equal(r.cdn.length, 0); assert.equal(r.written, null); });
  test('a branch that does not exist', async () => { const r = await run('?b=nothing-here'); assert.equal(r.cdn.length, 0); assert.equal(r.written, null); });
  test('everything, when GitHub does not answer', async () => { const r = await run('?b=main', { api: 403 }); assert.equal(r.cdn.length, 0); assert.equal(r.written, null); assert.match(r.said, /GitHub/); });
});

describe('dev.html opens', () => {
  for (const [what, b] of [['a branch of this repository', 'main'], ['a branch with a slash in its name', 'security/hardening'], ['a branch whose name looks like a short hash', 'dec26b'], ['the commit a branch stands at, by its full hash', HEAD], ['the same by a short hash', HEAD.slice(0, 9)], ['main, when no branch is named', null]])
    test(what, async () => { const r = await run(b === null ? '' : '?b=' + encodeURIComponent(b));
      assert.deepEqual(r.cdn, [`https://cdn.jsdelivr.net/gh/FreeOpenWorld/OpenWorld@${HEAD}/index.html`], 'files are fetched by the full hash of the commit and from nowhere else');
      assert.ok(r.written.includes(`<head><base href="https://cdn.jsdelivr.net/gh/FreeOpenWorld/OpenWorld@${HEAD}/">`));
      assert.ok(r.written.includes(`script-src 'self' https://cdn.jsdelivr.net/gh/FreeOpenWorld/OpenWorld@${HEAD}/ https://www.gstatic.com/firebasejs/`), 'the page\'s own policy is kept and widened by this build only');
      for (const u of r.asked) assert.ok(/^https:\/\/(api\.github\.com\/repos\/FreeOpenWorld\/OpenWorld\/|cdn\.jsdelivr\.net\/gh\/FreeOpenWorld\/OpenWorld@[0-9a-f]{40}\/)/.test(u), u); });
  test('a build from before the pages had a safety line (an older branch): it opens as it always did, and nothing else in it is touched', async () => {
    const OLD = '<!DOCTYPE html><html><head><meta charset="utf-8"><title>x</title></head><body></body></html>', r = await run('?b=main', { page: OLD });
    assert.equal(r.written, OLD.replace('<head>', `<head><base href="https://cdn.jsdelivr.net/gh/FreeOpenWorld/OpenWorld@${HEAD}/">`)); });
});
