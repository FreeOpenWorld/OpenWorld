/* What the pages themselves must say to the browser. GitHub Pages sends no headers of our own, so the safety line
   (Content-Security-Policy) has to stand in each page, and nothing in a page may need it loosened. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url)), read = f => fs.readFileSync(root + f, 'utf8');
const PAGES = ['index.html', 'privacy.html', 'terms.html', 'dev.html', '404.html', 'drive.html', 'signin.html'];
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map(m => m[0]);
const attr = (tag, name) => (new RegExp(`\\b${name}\\s*=\\s*"([^"]*)"`, 'i').exec(tag) || new RegExp(`\\b${name}\\s*=\\s*'([^']*)'`, 'i').exec(tag) || [])[1];
const policy = html => { const m = tags(html, 'meta').find(t => /http-equiv\s*=\s*["']?Content-Security-Policy/i.test(t)); if (!m) return null; return Object.fromEntries(attr(m, 'content').split(';').map(s => s.trim()).filter(Boolean).map(d => { const [k, ...v] = d.split(/\s+/); return [k, v]; })); };

describe('index.html', () => {
  const html = read('index.html'), csp = policy(html);
  test('carries a Content-Security-Policy, first thing in the head after the character set', () => {
    assert.ok(csp, 'no policy');
    const head = html.slice(html.indexOf('<head>') + 6, html.indexOf('</head>')).replace(/<!--[\s\S]*?-->/g, ''), first = [...head.matchAll(/<(\w+)\b[^>]*>/g)].slice(0, 2).map(m => m[0]);
    assert.match(first[0], /<meta charset/i); assert.match(first[1], /Content-Security-Policy/i);
  });
  test('refuses everything it does not name', () => { assert.deepEqual(csp['default-src'], ["'none'"]); assert.deepEqual(csp['object-src'], ["'none'"]); assert.ok(csp['base-uri']); assert.ok(csp['form-action']); });
  test('runs script files only: nothing written into a page, no eval, no script from just anywhere', () => {
    for (const d of ['script-src', 'style-src']) for (const bad of ["'unsafe-inline'", "'unsafe-eval'", '*', 'https:', 'http:', 'data:', 'blob:']) assert.ok(!csp[d].includes(bad), `${d} allows ${bad}`);
    for (const s of csp['script-src']) assert.ok(s === "'self'" || /^https:\/\/[a-z0-9.-]+\//.test(s) || /^https:\/\/apis\.google\.com$/.test(s), `script-src ${s}`);
  });
  test('uses nothing a policy in a page cannot do', () => { for (const d of ['frame-ancestors', 'report-uri', 'report-to', 'sandbox']) assert.ok(!(d in csp), `${d} only works as a header`); });
  test('says how much of the address other sites are told', () => assert.match(html, /<meta name="referrer" content="(strict-origin-when-cross-origin|strict-origin|same-origin)">/));
  test('frames only the helper of the sign-in', () => assert.deepEqual(csp['frame-src'], ['https://open-world-earth.firebaseapp.com']));
});

describe('every page', () => {
  for (const f of PAGES) {
    const html = read(f);
    test(`${f}: no script written into the page`, () => { for (const t of tags(html, 'script')) assert.ok(attr(t, 'src'), `an inline script in ${f}`); });
    test(`${f}: no handlers or styles written into tags, no style block`, () => { const body = html.replace(/<!--[\s\S]*?-->/g, ''); assert.ok(!/<[^>]+\son[a-z]+\s*=/i.test(body), 'an on...= attribute'); assert.ok(!/<[^>]+\sstyle\s*=/i.test(body), 'a style= attribute'); assert.ok(!/<style\b/i.test(body), 'a <style> block'); });
    test(`${f}: scripts and styles come from this site's own files`, () => { for (const t of [...tags(html, 'script'), ...tags(html, 'link').filter(l => /rel="(stylesheet|preload)"/.test(l))]) { const u = attr(t, 'src') || attr(t, 'href'); assert.ok(!/^(https?:)?\/\//.test(u) || (attr(t, 'integrity') && /crossorigin/.test(t)), `${u} comes from elsewhere without an integrity check`); } });
    test(`${f}: nothing is fetched over plain http`, () => { for (const m of html.matchAll(/(?:src|href|action)\s*=\s*["']http:\/\/[^"']+/gi)) assert.fail(m[0]); });
  }
  test('index.html asks for every script early, all at once, by the same address the tag at the foot uses', () => { const html = read('index.html'), early = tags(html, 'link').filter(l => /rel="preload"/.test(l) && /as="script"/.test(l)).map(l => attr(l, 'href')), run = tags(html, 'script').map(t => attr(t, 'src')); assert.deepEqual(early, run); });
  test('the words of a shared link are short enough that no app cuts them', () => { const html = read('index.html'), say = n => { const t = tags(html, 'meta').find(m => attr(m, 'property') === n || attr(m, 'name') === n); assert.ok(t, n + ' is missing'); return attr(t, 'content'); }; for (const n of ['og:title', 'og:description', 'twitter:title', 'twitter:description']) assert.ok(say(n).length <= 40, `${n} is ${say(n).length} letters long`); assert.match(say('og:image'), /^https:\/\/freeopenworld\.github\.io\/OpenWorld\/preview\.jpg/); });
  for (const f of ['privacy.html', 'terms.html']) test(`${f} runs no script at all and has a policy of its own`, () => { const html = read(f), csp = policy(html); assert.equal(tags(html, 'script').length, 0); assert.deepEqual(csp['default-src'], ["'none'"]); assert.ok(!('script-src' in csp)); });
  test('every file index.html names exists, and all carry the same version mark', () => { const html = read('index.html'), marks = new Set(); for (const t of [...tags(html, 'script'), ...tags(html, 'link').filter(l => /stylesheet/.test(l))]) { const u = attr(t, 'src') || attr(t, 'href'), [file, q] = u.split('?'); assert.ok(fs.existsSync(root + file), file + ' is missing'); marks.add(q); } assert.equal(marks.size, 1, 'mixed version marks: ' + [...marks]); });
  test('sw.js, which keeps the files on the device, carries the same mark: without a new one no browser would fetch the new files', () => { const v = (/js\/config\.js\?v=([\w-]+)/.exec(read('index.html')) || [])[1], w = read('sw.js'); assert.equal((/const V = '([\w-]+)'/.exec(w) || [])[1], v); });
  test('the first script is the configuration, which also keeps the page out of other sites\' frames', () => { const first = attr(tags(read('index.html'), 'script')[0], 'src'); assert.match(first, /^js\/config\.js\?/); const c = read('js/config.js'); assert.match(c, /window\.top === window\.self \|\| window\.top\.location\.origin === window\.location\.origin/); assert.match(c, /window\.stop\(\)/); });
});
