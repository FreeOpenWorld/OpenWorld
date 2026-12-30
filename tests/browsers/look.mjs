/* Looks at the site as it stands on the web, in a real Chrome or Firefox with the real map: to try out what somebody has reported.

   Runs on GitHub's machine (.github/workflows/look.yml), because neither the sealed tests nor whoever tries a report out in the cloud can reach the
   live site. It opens it at a spot, does what DO says, and writes down what it saw: when the world stood, how it went on, every error, and
   pictures (base64 in the log; pictures.mjs makes files of them again).

   AT      the spot as it stands in the address, after the #:  50.10020,14.39540,2.5,185,2&on=aerial,mesh   Empty: as a stranger opens it
   SCREEN  390x844 (narrower than 768: a phone with fingers) or 1280x800, the default
   BUILD   a commit of this repository: its test build instead of the live site
   BROWSER firefox, or nothing for Chrome. Firefox knows no phone here: it looks at the size alone
   DO      what to do there, a few lines of JavaScript with these at hand (never copy any out of a report: write them yourself):
             await press('Something new')    a button, by the words on it or by its CSS selector
             await wait(8)                   seconds
             await shot('there')             a picture
             await js(() => OW.cam.agl)      something asked of the page, or done in it; the answer is written down
             page                            puppeteer's page, for everything else
   There is no graphics card in that machine: the browser reckons the picture itself, a few of them a second. So it shows what is wrong, never how
   fast it is. It signs in as nobody, and nothing it does is kept. */
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const E = process.env, LIVE = 'https://freeopenworld.github.io/OpenWorld/', TRY = 'https://ranaji10.github.io/openworld-test/', at = (E.AT || '').replace(/^#/, ''), build = /^[0-9a-f]{7,40}$/.test(E.BUILD || '') ? E.BUILD : '', [w, h] = (/^\d{3,4}x\d{3,4}$/.test(E.SCREEN || '') ? E.SCREEN : '1280x800').split('x').map(Number), phone = Math.min(w, h) < 768 && E.BROWSER !== 'firefox', FOX = E.BROWSER === 'firefox';
const CHROME = E.CHROME || ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser'].find(p => fs.existsSync(p));
const sleep = s => new Promise(r => setTimeout(r, s * 1000)), t0 = Date.now(), say = (what, v) => console.log(`${((Date.now() - t0) / 1000).toFixed(1).padStart(6)} s  ${what}${v === undefined ? '' : ': ' + (typeof v === 'string' ? v : JSON.stringify(v))}`), plain = s => String(s).replace(/\s+/g, ' ').slice(0, 400);
const browser = await puppeteer.launch(FOX ? { browser: 'firefox', executablePath: E.FIREFOX || '/usr/bin/firefox', headless: true, protocolTimeout: 240000, extraPrefsFirefox: { 'webgl.force-enabled': true }, args: [`--width=${w}`, `--height=${h}`] } : { executablePath: CHROME, headless: 'new', protocolTimeout: 240000, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', `--window-size=${w},${h}`, '--autoplay-policy=no-user-gesture-required', ...(E.CHROME_FLAGS || '').split('|').filter(Boolean)] });
let failed = false, end = async () => {};
try {
  say('the browser', await browser.version()); const page = await browser.newPage(); await page.setViewport({ width: w, height: h, ...(phone ? { isMobile: true, hasTouch: true, isLandscape: w > h } : {}) });
  page.on('pageerror', e => say('AN ERROR', plain(e.stack || e.message))); page.on('console', m => { if (/^(?:error|warn)/.test(m.type()) && !/GL Driver Message|extension not supported|^Failed to load resource/.test(m.text()) /* the machine without a graphics card; and what did not come is counted at the end */) say(m.type() === 'error' ? 'an error written down' : 'a warning', plain(m.text())); });
  const silent = new Map(); page.on('requestfailed', r => { try { const k = new URL(r.url()).host + ' ' + ((r.failure() || {}).errorText || ''); silent.set(k, (silent.get(k) || 0) + 1); } catch (e) { /* no address */ } }); page.on('response', r => { if (r.status() >= 400) { const k = new URL(r.url()).host + ' ' + r.status(); silent.set(k, (silent.get(k) || 0) + 1); } });
  await page.evaluateOnNewDocument(() => { document.addEventListener('securitypolicyviolation', e => console.warn('held back by the safety line: ' + e.violatedDirective + ' ' + String(e.blockedURI).slice(0, 120))); });
  const js = async (f, ...a) => { const v = await page.evaluate(f, ...a); say('the page says', v === undefined ? 'nothing' : v); return v; }, wait = sleep;
  const state = () => page.evaluate(() => (window.OW && OW.view ? { stands: !!OW.view.settled, inside: !!(OW.ui && OW.ui.entered), at: [OW.cam.lat.toFixed(5), OW.cam.lon.toFixed(5), +OW.cam.agl.toFixed(1)].join(), how: OW.cam.flight ? 'on the way' : OW.cam.mode, place: OW.here ? OW.here.city || OW.here.country || '' : '', loading: OW.coming && OW.coming.on ? OW.coming.left : 0, card: (document.querySelector('#card:not([hidden]) h2') || {}).textContent || '', fps: OW.view.fps } : { title: (document.querySelector('#bootSay') || {}).textContent || 'nothing yet' }));
  const shot = async name => { const b = await page.screenshot({ type: 'jpeg', quality: 60, encoding: 'base64' }), n = Math.ceil(b.length / 7000); say(`a picture, ${name}`, await state()); for (let i = 0; i < n; i++) console.log(`PIC look-${String(name).replace(/[^\w-]+/g, '-')} ${i + 1}/${n} ${b.slice(i * 7000, i * 7000 + 7000)}`); };
  const press = async what => { const r = await page.evaluate(what => { const shown = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && e.getClientRects().length && e.getBoundingClientRect().right > 0, name = e => (e.getAttribute('aria-label') || e.textContent || '').replace(/\s+/g, ' ').trim(), all = [...document.querySelectorAll('button, a[href], summary, [role=button], label')].filter(shown), low = what.toLowerCase(); let e = null; try { e = document.querySelector(what); } catch (x) { /* no selector */ } if (!e || !shown(e)) e = all.find(b => name(b).toLowerCase() === low) || all.find(b => name(b).toLowerCase().startsWith(low)) || null; if (!e) return { no: all.map(name).filter(Boolean).slice(0, 60) }; e.scrollIntoView({ block: 'nearest' }); const b = e.getClientRects()[0], x = b.left + b.width / 2, y = b.top + b.height / 2, top = document.elementFromPoint(x, y); return { x, y, free: !!top && (top === e || e.contains(top)), over: top && (top.id || top.className || top.tagName), name: name(e).slice(0, 60) }; }, what); if (r.no) throw new Error(`there is no button "${what}". There are: ${r.no.join(' | ')}`); say('press', `${r.name}${r.free ? '' : `, although "${r.over}" lies over it`}`); if (phone) await page.touchscreen.tap(r.x, r.y); else await page.mouse.click(r.x, r.y); await sleep(0.6); };
  end = async () => { say('what a report would hold', await page.evaluate(() => (window.OW && OW.report ? OW.report.gather() : null))); if (silent.size) say('what did not come', Object.fromEntries([...silent].slice(0, 40))); };
  const url = (E.SITE || (build ? `${TRY}?b=${build}` : LIVE)) + (at ? '#' + at : ''); say('opens', `${url}, ${w} x ${h}${phone ? ', with fingers' : ''}`); await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 90000 });
  let last = ''; for (let k = 0; k < 180; k++) { const s = await state().catch(e => ({ title: plain(e.message) })), x = s.title || (s.stands ? 'stands' : 'comes'); if (x !== last) say('the world', (last = x)); if (s.stands) break; await sleep(0.5); } await shot('opened');
  if (E.DO || at) { /* in, past the title */ await page.evaluate(() => { try { localStorage.setItem('openworld.met', '1'); } catch (e) { /* fine */ } if (window.OW && OW.ui && !OW.ui.entered) { const g = document.querySelector('#go'); if (g && !g.hidden) g.click(); const s = document.querySelector('#bootSkip'); if (s && !s.hidden) s.click(); } }); await sleep(8); await shot('inside'); }
  if (E.DO) { const run = Object.getPrototypeOf(async function () {}).constructor; await new run('press', 'wait', 'shot', 'js', 'page', 'say', E.DO)(press, wait, shot, js, page, say); await shot('at-the-end'); }
} catch (e) { failed = true; say('STOPPED', plain(e.stack || e)); }
await end().catch(() => {}); await browser.close(); process.exit(failed ? 1 : 0);
