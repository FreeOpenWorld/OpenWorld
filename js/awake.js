/* Open World: what becomes of the page while nobody looks at it.

   A phone's screen goes dark after half a minute, somebody answers a message, a window is minimised or covered by another. The browser
   then draws no pictures, slows its clocks down and may cut the lines, and a phone that is short of room throws the whole page away:
   whoever comes back finds it loading from the beginning. This file is about all of that.

   The screen stays on while something goes on that one watches without touching anything: the page is opening, one flies, walks along
   with somebody, lets the years run. OW.awake.hold('why', seconds) and OW.awake.free('why'); ten minutes at most, then it may go dark.

   A page that is opening goes on opening out of sight. OW.awake.clock(fn) calls fn ten times a second also where no pictures are
   drawn, and gives back what stops it (js/main.js).

   Whoever comes back finds nothing hanging. OW.awake.onBack(fn) is told how long nobody looked, in milliseconds, and also when the line is
   there again after it was gone: whoever has requests under way asks for them anew, for the old ones may never be answered.

   Out of sight for a while, the page lets go of what it only keeps at hand. OW.awake.onAway(fn).

   And if it was thrown away all the same, or loaded anew: this tab remembers where one was, which page stood open and what the
   picture looked like. OW.awake.was is that memory, or null. The picture is shown at once, and the world comes back behind it. It is
   kept in the storage of this one tab (sessionStorage), goes nowhere, and is gone when the tab is closed.

   A file of the page that does not arrive, because the line broke off, is asked for again by loading the page anew. And once the
   world stands, the files of the page are kept on the device (sw.js), so that the next visit does not wait for them.

   A page that has been open since yesterday, or that came out of that store because the line was slow, may be older than what is
   published by now. It then makes room for the newer one by itself, but never before somebody's eyes and never while something is
   half done: at once if nobody has come in yet, else the next time the tab is out of sight, and one is where one was. Until then a
   line says that there is a newer one, and a click on it brings it. OW.awake.newer is its mark, or empty.                           */
(function () {
  'use strict';
  const D = document; if (window.OW === null) return; /* inside another website: nothing runs there (js/config.js) */

  /* ---- a file that did not arrive ----
     The files run one after the other and each builds on the ones before, so with one of them missing the page stands still for good. This is the second file:
     it finds out about the style sheets and the first one by looking, and about all others by listening until the last has run */
  const TRIES = 'openworld.tries'; let lacking = false;
  const lack = () => {
    if (lacking) return; lacking = true; let l = []; try { l = JSON.parse(sessionStorage.getItem(TRIES) || '[]').filter(t => Date.now() - t < 120000); } catch (e) { l = [0, 0, 0, 0]; }
    const say = t => { const p = D.getElementById('bootSay'); if (p) p.textContent = t; }, over = l.length >= 4; say(over ? 'A part of this page did not arrive. Reload it, please.' : 'A part of this page did not arrive. Asking for it again');
    if (over) { D.documentElement.classList.remove('again'); for (const [id, f] of [['last', e => e.remove()], ['boot', e => e.classList.add('stuck')]]) { const e = D.getElementById(id); if (e) f(e); } return; }
    const go = () => { if (D.hidden || navigator.onLine === false) { setTimeout(go, 500); return; } sessionStorage.setItem(TRIES, JSON.stringify([...l, Date.now()])); location.reload(); }; setTimeout(go, 1500 * 2 ** l.length);
  };
  const hear = e => { const t = e.target; if (t && t.tagName === 'SCRIPT' && /\?v=/.test(t.src)) lack(); }; addEventListener('error', hear, true); D.addEventListener('DOMContentLoaded', () => { removeEventListener('error', hear, true); if (!lacking) try { sessionStorage.removeItem(TRIES); } catch (e) { /* fine */ } });
  if (!window.OW || [...D.querySelectorAll('link[rel="stylesheet"]')].some(l => !l.sheet)) lack();
  const OW = (window.OW = window.OW || {}), A = (OW.awake = {});

  /* ---- all files have run ----
     The database is asked while the files are still coming in, and may answer before the last of them has run. What is made of an answer needs them all: until 30 December
     2026 a path that came too early was left out without a word, whoever had its link stood before nothing. A.whole is kept as soon as js/main.js, the last one, is through */
  A.whole = new Promise(done => { A.begun = done; });

  /* ---- the screen stays on ---- */
  const why = new Map(); let lock = null, asking = false;
  const tend = async () => {
    if (!navigator.wakeLock) return; const want = why.size > 0 && !D.hidden;
    if (want && !lock && !asking) { asking = true; try { const l = await navigator.wakeLock.request('screen'); lock = l; l.addEventListener('release', () => { if (lock === l) lock = null; }); } catch (e) { /* the battery is low, or this browser does not want to: then it goes dark as ever */ } asking = false; if (lock && (!why.size || D.hidden)) tend(); }
    else if (!want && lock) { const l = lock; lock = null; l.release().catch(() => {}); }
  };
  A.hold = (k, most = 600) => { clearTimeout(why.get(k)); why.set(k, setTimeout(() => A.free(k), most * 1000)); tend(); };
  A.free = k => { if (!why.has(k)) return; clearTimeout(why.get(k)); why.delete(k); tend(); };
  A.held = () => [...why.keys()];

  /* ---- a clock that ticks where no pictures are drawn ----
     The page's own timers run once a second in a hidden tab, later once a minute. Those of a worker are left alone. */
  A.clock = fn => {
    let w = null, u = '', t = 0;
    try { u = URL.createObjectURL(new Blob(['setInterval(function () { postMessage(0); }, 100);'], { type: 'text/javascript' })); w = new Worker(u); w.onmessage = fn; w.onerror = () => { if (!t) t = setInterval(fn, 100); }; } catch (e) { t = setInterval(fn, 100); }
    return () => { if (w) w.terminate(); if (u) URL.revokeObjectURL(u); clearInterval(t); w = null; };
  };

  /* ---- away, and back ---- */
  const backs = new Set(), aways = new Set(), tell = (l, v) => { for (const f of [...l]) { try { f(v); } catch (e) { console.warn('[awake]', e); } } };
  A.onBack = fn => { backs.add(fn); return () => backs.delete(fn); }; A.onAway = fn => { aways.add(fn); return () => aways.delete(fn); };
  let left = 0, resting = 0, rested = false; const rest = () => { clearTimeout(resting); if (rested || !left) return; rested = true; tell(aways); };
  const LONG = 20000; /* so long out of sight before anything is let go: a glance at a message costs nothing */
  D.addEventListener('visibilitychange', () => {
    if (D.hidden) { left = Date.now(); rested = false; A.keep(); clearTimeout(resting); resting = setTimeout(rest, LONG); tend(); return; }
    clearTimeout(resting); const ms = left ? Date.now() - left : 0; left = 0; tend(); if (ms > 2500) tell(backs, ms);
  });
  D.addEventListener('freeze', rest); /* some browsers say so before they stop a page altogether */
  addEventListener('pagehide', () => A.keep());
  let cut = navigator.onLine === false; addEventListener('offline', () => { cut = true; }); addEventListener('online', () => { if (!cut) return; cut = false; tell(backs, 0); });
  /* for whoever waits before he asks once more: ms from now, at once when somebody comes back or the line does, and never while there is no line at all */
  A.line = (ms = 8000) => new Promise(done => { const t0 = Date.now(); let now = false; const off = A.onBack(() => { now = true; }), t = setInterval(() => { if (navigator.onLine === false || !(now || Date.now() - t0 >= ms)) return; clearInterval(t); off(); done(); }, 250); });

  /* ---- where one was ----
     What is kept is asked of js/main.js (A.state) and js/profile.js (A.page) at the moment the page goes out of sight. */
  const KEY = 'openworld.was', DAY = 86400000; A.state = () => null; A.page = () => null; A.was = null;
  A.keep = () => { try { const s = A.state(); if (s) sessionStorage.setItem(KEY, JSON.stringify({ ...s, page: A.page(), t: Date.now() })); } catch (e) { /* no room, or no storage: then the page opens as for a new visitor */ } };
  A.forget = () => { try { sessionStorage.removeItem(KEY); } catch (e) { /* fine */ } };
  /* Loaded anew, by the browser or by hand, or come back to: then one is where one was. Somebody who types the address or follows a link begins anew, and an
     address that names a spot of its own goes before the memory */
  try {
    const n = performance.getEntriesByType('navigation')[0], anew = D.wasDiscarded === true || !!(n && n.type !== 'navigate' && n.type !== 'prerender'), w = anew ? JSON.parse(sessionStorage.getItem(KEY) || 'null') : null;
    if (w && Date.now() - w.t < DAY && Array.isArray(w.at) && w.at.length === 5 && w.at.every(v => typeof v === 'number' && isFinite(v)) && Math.abs(w.at[0]) <= 90 && (!/^#-?\d/.test(location.hash) || w.hash === location.hash)) A.was = w;
  } catch (e) { /* then there is no memory */ }
  /* ---- the files of this page stay on the device ----
     Once the world stands, and only at the site's own address: a build that is being tried out (dev.html) takes its files from elsewhere */
  A.files = () => {
    const s = D.querySelector('script[src*="js/awake.js"]'), v = s && (/\?v=([\w-]+)/.exec(s.src) || [])[1]; if (!v || !navigator.serviceWorker || location.protocol !== 'https:' || D.querySelector('base') || !/\/(?:index\.html)?$/.test(location.pathname)) return;
    const sw = navigator.serviceWorker, ask = w => { if (w) w.postMessage({ v }); }; let looked = Date.now(); sw.onmessage = e => { /* from sw.js, and from nobody else */ const n = e.data && e.data.here; if (typeof n === 'string' && n > v) A.make(n); }; /* the marks are days with a letter: the later one is the greater */
    sw.register('sw.js', { updateViaCache: 'none' }).then(r => { r.addEventListener('updatefound', () => { const w = r.installing; if (w) w.addEventListener('statechange', () => { if (w.state === 'activated') ask(w); }); }); const look = () => { if (D.hidden || Date.now() - looked < 600000) return; looked = Date.now(); r.update().then(() => ask(r.active), () => {}); }; A.onBack(look); setInterval(look, 1800000); return sw.ready; }).then(r => ask(r.active)).catch(e => console.info('[files]', e.message));
  };
  /* make room for a newer version. Nothing is thrown away for it: no form that is being filled in, no talk, nothing that is being heard or looked at right now */
  const NEWER = 'openworld.newer'; A.newer = '';
  const bound = () => why.size > 0 || !!(OW.sound && OW.sound.el) || !!D.querySelector('#making:not([hidden]), #loom[open], #card.talking:not([hidden]), [aria-busy=true]') || [...D.querySelectorAll('textarea, input:not([type]), input[type=text], input[type=search], input[type=url]')].some(i => i.value && i.value !== i.defaultValue && i.offsetParent);
  A.renew = () => { try { sessionStorage.setItem(NEWER, A.newer); } catch (e) { /* then it may be offered once more */ } A.keep(); location.reload(); };
  A.make = n => {
    let tried = ''; try { tried = sessionStorage.getItem(NEWER) || ''; } catch (e) { /* fine */ } if (A.newer === n || tried >= n) return; /* once for each version: whoever still gets the old one after that is behind a line that keeps it */ A.newer = n;
    if (!(OW.ui && OW.ui.entered) && !(OW.ui && OW.ui.touched) && !bound()) return A.renew();
    if (OW.ui && OW.ui.hail) OW.ui.hail('There is a newer version of this page', 'Load it', A.renew); let t = 0; D.addEventListener('visibilitychange', () => { clearTimeout(t); if (D.hidden) t = setTimeout(() => { if (D.hidden && !bound()) A.renew(); }, 8000); });
  };

  A.lift = () => {}; /* the world stands again: the picture goes */
  if (A.was && /^data:image\/jpeg;base64,[\w+/=]+$/.test(A.was.pic || '')) { const im = D.createElement('img'), w = D.getElementById('world'); im.id = 'last'; im.alt = ''; im.src = A.was.pic; if (w) w.after(im); else D.body.append(im); D.documentElement.classList.add('again'); A.lift = () => { im.classList.add('gone'); D.documentElement.classList.remove('again'); setTimeout(() => im.remove(), 900); A.lift = () => {}; }; }
})();
