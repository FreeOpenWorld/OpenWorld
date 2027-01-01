/* Shared set-up for the sealed local tests: the stand-in internet (world.mjs) and a headless Chrome that can reach
   nothing else. Every host name resolves to the stand-in; there is no proxy; so the page cannot fall back to production. */
import puppeteer from 'puppeteer-core';
import { startWorld, SITE } from './world.mjs';
export { SITE, KEEPER, PROJECT, enc, dec } from './world.mjs';

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
/* The copy of the site that is tested: OW_ROOT if given, else a fresh copy of this repository's files with a demo
   Firebase project in place of the real one (make-local.sh refuses to finish if the real one is still named). */
export const ORIGIN = 'https://' + SITE, ROOT = process.env.OW_ROOT || path.join(HERE, '.local');
export function prepare() {
  if (!process.env.OW_ROOT) execFileSync('sh', [path.join(HERE, 'make-local.sh'), path.join(HERE, '..', '..'), ROOT], { stdio: 'pipe' });
  if (!fs.existsSync(path.join(HERE, 'key.pem'))) execFileSync('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', path.join(HERE, 'key.pem'), '-out', path.join(HERE, 'cert.pem'), '-days', '30', '-subj', '/CN=openworld.test'], { stdio: 'pipe' });   /* a throw-away certificate for the stand-in; never committed */
}
const CHROME = process.env.CHROME || ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'].find(p => fs.existsSync(p));
export const sleep = ms => new Promise(r => setTimeout(r, ms));
export async function lab({ port = +(process.env.OW_PORT || 8443), root = ROOT } = {}) {
  prepare(); if (!CHROME) throw new Error('No Chrome found. Set CHROME to the path of a Chrome or Chromium.');
  const world = await startWorld({ root, port });
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', protocolTimeout: 420000 /* longer than the longest wait of a test: a raindrop takes its time here */,
    args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-proxy-server', `--host-resolver-rules=MAP * 127.0.0.1:${port}`, '--ignore-certificate-errors', '--window-size=1280,800', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--autoplay-policy=no-user-gesture-required'] });
  /* a visitor: a browser profile of its own (fresh storage) */
  const inside = new Set(); /* whoever has not left yet */
  const visitor = async ({ geo } = {}) => { const ctx = await browser.createBrowserContext(); inside.add(ctx); if (geo) await ctx.overridePermissions(ORIGIN, ['geolocation']); const open = async (url = ORIGIN + '/') => { const page = await ctx.newPage(); await page.setViewport({ width: 1280, height: 800 }); page.errors = []; await page.evaluateOnNewDocument(() => { window.__csp = []; document.addEventListener('securitypolicyviolation', e => window.__csp.push(e.violatedDirective + ' <- ' + String(e.blockedURI).slice(0, 80))); }); page.on('pageerror', e => page.errors.push(String(e.message || e))); page.on('console', m => { if (m.type() === 'error') page.errors.push('console: ' + m.text().slice(0, 300)); }); if (geo) await page.setGeolocation(geo); await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 }); return page; }; return { ctx, open, close: () => { inside.delete(ctx); return ctx.close(); } }; };
  /* a test that stopped half way leaves its pages open, and each goes on drawing a world and slows the next test down */
  const tidy = async () => { for (const c of inside) { inside.delete(c); await c.close().catch(() => {}); } };
  /* proof that the seal holds: a request to the real database's host name is answered by the stand-in */
  const sealed = async () => { const v = await visitor(), p = await v.open(ORIGIN + '/licences/earcut-ISC.txt'); const r = await p.evaluate(async () => { const out = {}; for (const h of ['firestore.googleapis.com', 'identitytoolkit.googleapis.com', 'ranaji10.github.io', 'example.com']) { try { const x = await fetch('https://' + h + '/seal-check'); out[h] = x.status + ' ' + (await x.text()).slice(0, 40); } catch (e) { out[h] = 'failed: ' + e.message; } } return out; }); await v.close(); return r; };
  return { world, browser, visitor, tidy, sealed, close: async () => { await browser.close(); await world.close(); } };
}
/* wait until the world stands, then enter it. The title offers the way in much sooner (js/ui.js), but what the tests do inside needs ground under it */
export async function enter(page, { timeout = 90000, how } = {}) {
  await page.waitForFunction(() => window.OW && OW.ui && OW.view && OW.view.settled && (OW.ui.entered || (document.querySelector('#go') && !document.querySelector('#go').hidden)), { timeout, polling: 500 });
  await page.evaluate(() => { if (!OW.ui.entered) { try { localStorage.setItem('openworld.met', '1'); } catch (e) { /* fine */ } const g = document.querySelector('#go'); g.click(); if (!OW.ui.entered) { const s = document.querySelector('#bootSkip'); if (s) s.click(); } } });
  await page.waitForFunction(() => OW.ui.entered, { timeout: 20000, polling: 300 });
}
export const signIn = async (page, user) => { await page.evaluate(async u => { window.__nextUser = u; await OW.me.load(); await OW.me.signIn(); }, user); await page.waitForFunction(u => OW.me.user && OW.me.user.uid === u.uid, { timeout: 15000 }, user); await sleep(1500); };
export const signOut = async page => { await page.evaluate(() => OW.me.signOut()); await page.waitForFunction(() => !OW.me.user, { timeout: 15000 }); await sleep(800); };
export const storage = page => page.evaluate(async () => { const ls = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k !== 'fakeauth.user') ls[k] = localStorage.getItem(k).slice(0, 160); } const ss = {}; for (let i = 0; i < sessionStorage.length; i++) { const k = sessionStorage.key(i); ss[k] = sessionStorage.getItem(k).slice(0, 80); } const idb = {}; for (const d of await indexedDB.databases()) { idb[d.name] = await new Promise(res => { const r = indexedDB.open(d.name); r.onsuccess = () => { const db = r.result, names = [...db.objectStoreNames]; if (!names.length) { db.close(); return res([]); } const t = db.transaction(names, 'readonly'), out = []; let left = names.length; for (const n of names) { const q = t.objectStore(n).getAllKeys(); q.onsuccess = () => { out.push(...q.result.map(k => n + ':' + String(k).slice(0, 90))); if (!--left) { db.close(); res(out); } }; } }; r.onerror = () => res(['(unreadable)']); }); } return { localStorage: ls, sessionStorage: ss, indexedDB: idb, cookie: document.cookie }; });
/* the log, folded: one line per host, with how often and an example */
export const hosts = entries => { const m = new Map(); for (const e of entries) { const k = e.host; if (!m.has(k)) m.set(k, { n: 0, first: e, mocked: e.mocked, methods: new Set() }); const x = m.get(k); x.n++; x.methods.add(e.method); } return [...m].map(([h, x]) => ({ host: h, n: x.n, methods: [...x.methods].join(','), mocked: x.mocked, example: (x.first.path + x.first.query).slice(0, 170) })); };

/* ---- what a signed-in visitor does, driven through the page's own forms ---- */
/* the welcome after a first sign-in, out of the way. It opens once the account has said that it was not seen yet, and on a slow machine that takes its time: until it is there, or known not to come */
export const closeGuide = page => page.evaluate(async () => { for (let k = 0; k < 40; k++) { const g = document.querySelector('#guide'), u = window.OW && OW.me && OW.me.user; if (g && g.open) return g.close(); let known = false; try { known = !!u && !!localStorage.getItem('openworld.guided.' + u.uid); } catch (e) { /* no store */ } if (!u || known) return; await new Promise(r => setTimeout(r, 200)); } });
/* leave a note where the picture's middle is. vis: 'me' | 'all' (only asked for the first note) */
export const leaveNote = (page, text, vis = 'me', link = '') => page.evaluate(async (text, vis, link) => {
  OW.weave.loom(OW.weave.WAY.marks); await new Promise(r => setTimeout(r, 300));
  const f = document.querySelector('#loomIn form'); f.querySelector('textarea').value = text; if (link) f.querySelector('[name=link]').value = link;
  const r = f.querySelector(`input[name=vis][value=${vis}]`); if (r) r.checked = true;
  f.requestSubmit();
  for (let k = 0; k < 60; k++) { await new Promise(r => setTimeout(r, 250)); if (!document.querySelector('#loom').open) return 'kept'; const n = f.querySelector('.note'); if (n && n.dataset.tone === 'warn') return 'refused: ' + n.textContent; }
  return 'timeout';
}, text, vis, link);
/* choose files in the form "A file from this computer" */
export const chooseFiles = async (page, files) => { await page.evaluate(() => OW.weave.loom(OW.weave.WAY.file)); await sleep(400); const i = await page.$('#loomIn input[type=file]'); await i.uploadFile(...files); for (let k = 0; k < 80; k++) { await sleep(250); const s = await page.evaluate(() => { const d = document.querySelector('#loom'), n = document.querySelector('#loomIn .note'); return !d.open ? 'kept' : n && n.dataset.tone === 'warn' ? 'refused: ' + n.textContent : ''; }); if (s) return s; } return 'timeout'; };
/* weave in by an address or a name, step by step beside the world (js/steps.js): way id as in js/weave.js */
export const weaveIn = (page, way, ref, { vis = 'me' } = {}) => page.evaluate(async (way, ref, vis) => {
  const nap = ms => new Promise(r => setTimeout(r, ms)), box = () => document.querySelector('#making'), over = k => +((/, (\d) of (\d)/.exec((box().querySelector('.over') || {}).textContent || '') || [])[k] || 0), at = () => over(1), next = () => box().querySelector('footer .ring.next').click(), until = async (f, n = 100) => { for (let k = 0; k < n; k++) { const r = f(); if (r) return r; await nap(250); } return null; }, bad = () => { const n = box().querySelector('.note'); return n && n.dataset.tone === 'warn' ? n.textContent : ''; };
  OW.weave.loom(OW.weave.WAY[way]); await until(() => at() === 1, 20); const i = box().querySelector('[data-keep=ref]'); i.value = ref; i.dispatchEvent(new Event('input', { bubbles: true })); next();
  await until(() => bad() || at() === 2); if (bad()) { const why = bad(); OW.steps.end(true); return { result: 'refused: ' + why }; } if (at() !== 2) return { result: 'timeout' }; next(); await until(() => at() === 3, 40); if (over(2) === 4) { /* whose it is (js/proofs.js): with a code, or in a window that comes back by itself */ next(); await until(() => bad() || at() === 4, 120); if (bad()) { const why = bad(); OW.steps.end(true); return { result: 'refused: ' + why }; } }
  const r = box().querySelector(`input[name=svis][value=${vis}]`); if (r && !r.checked) { r.click(); await nap(300); } const shown = (box().querySelector('input[name=svis]:checked') || {}).value; next(); await until(() => bad() || !OW.steps.on); return { result: OW.steps.on ? 'refused: ' + bad() : 'kept', radioAtSubmit: shown };
}, way, ref, vis);
/* say something about a public thing. mode: 'open' | 'letter' | 'keeper' */
export const say = (page, ref, text, mode, re = null) => page.evaluate(async (ref, text, mode, re) => {
  OW.talk.write(ref, { mode, re }); await new Promise(r => setTimeout(r, 300));
  const f = document.querySelector('#talkIn form'); if (!f) return 'no form'; f.querySelector('textarea').value = text; const r = f.querySelector(`input[name=to][value=${mode}]`); if (r) r.checked = true; f.requestSubmit();
  for (let k = 0; k < 60; k++) { await new Promise(r => setTimeout(r, 250)); if (!document.querySelector('#talk').open) return 'sent'; const n = f.querySelector('.note'); if (n && n.dataset.tone === 'warn') return 'refused: ' + n.textContent; }
  return 'timeout';
}, ref, text, mode, re);
export const shelfOf = (world, coll = 'weaves') => [...world.db].filter(([k]) => k.startsWith(coll + '/')).map(([k, d]) => ({ id: k.slice(coll.length + 1), ...d }));

export const csp = page => page.evaluate(() => [...new Set(window.__csp || [])]);
