/* Open World: polite networking. Few requests at once per server, retries, and a cache that
   survives reloads, so free public services are asked as rarely as possible. */
(function () {
  'use strict';
  const OW = (window.OW = window.OW || {}), mem = new Map(), hosts = new Map();
  const db = new Promise(res => { try { const r = indexedDB.open('openworld', 1); r.onupgradeneeded = () => r.result.createObjectStore('c'); r.onsuccess = () => res(r.result); r.onerror = () => res(null); setTimeout(() => res(null), 2500); } catch (e) { res(null); } });
  const store = async (mode, fn) => { const d = await db; if (!d) return null; return new Promise(res => { try { const t = d.transaction('c', mode), r = fn(t.objectStore('c')); t.oncomplete = () => res(r && r.result); t.onerror = t.onabort = () => res(null); } catch (e) { res(null); } }); };
  /* Nothing waits for that store without end. It can get stuck, in Safari above all, and then whatever waits for it waits for ever: on 1 January 2027 a test stood at “Unfolding the map” for ten minutes, because the
     first question of the page was looking there for an older answer. What has not been found after five seconds is asked for on the line, and for twenty seconds after that nothing is waited for longer than a moment */
  let stuck = -1e9; const soon = (look, ms = Date.now() - stuck < 20000 ? 400 : 5000) => new Promise(res => { const t = setTimeout(() => { if (ms >= 1000) stuck = Date.now(); res(null); }, ms); look.then(v => { clearTimeout(t); res(v); }); });
  const slot = async (url, max) => { const h = url.split('/')[2]; let q = hosts.get(h); if (!q) hosts.set(h, (q = { n: 0, w: [] })); if (q.n >= max) await new Promise(r => q.w.push(r)); else q.n++; return () => { const next = q.w.shift(); if (next) next(); else q.n--; }; };
  const wait = ms => new Promise(r => setTimeout(r, ms));
  class Busy extends Error { constructor(status) { super(status === 429 ? 'asked too often' : 'HTTP ' + status); this.status = status; } }
  /* max: the most bytes an answer may have. For addresses that visitors supply (a feed, a picture, a model): what arrives is
     counted as it comes, and the fetch is dropped the moment it is over, so no page is made to swallow a file without end.
     big: what to tell whoever asked, in words that say what it was, how large it may be and what to do about it. Without
     it the message names the limit. The error carries status 413, so nothing asks for the same file again by itself. */
  class Big extends Error { constructor(max, big) { super('say:' + (big || `That file is larger than ${Math.round(max / 1e6)} MB`)); this.status = 413; } }
  const within = async (r, max, ac, big) => { if (+r.headers.get('content-length') > max) { ac.abort(); throw new Big(max, big); } if (!r.body || !r.body.getReader) return r; const rd = r.body.getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; n += value.byteLength; if (n > max) { ac.abort(); throw new Big(max, big); } parts.push(value); } return new Response(new Blob(parts, { type: r.headers.get('content-type') || '' })); };

  /* Which servers answer at all. Some American states and towns let nobody in from abroad: they refuse without leave for a page to read it, or let every question hang. What counts here is only whether anything ever
     came back. A server that has answered nothing since the page was opened, and left two questions open one after the other, is silent for ten minutes, and whoever would lay its maps on the ground looks for others
     (layers/time.js) or says so (layers/city.js). Where the browser itself gave up after a long wait, one question is enough */
  const doors = new Map(), door = url => { const h = url.split('/')[2]; let d = doors.get(h); if (!d) doors.set(h, (d = { open: false, n: 0, t: 0 })); return d; };
  const left = (url, e, took) => { if (typeof navigator === 'object' && navigator.onLine === false) return; const d = door(url), now = Date.now(); if (e.name === 'TypeError' && took > 15000) d.n = 2; else if (now - d.t > 1500) d.n++; d.t = now; };
  const told = (host, open) => { const d = door('https://' + host + '/'); if (open) d.open = true; else if (!d.open) { d.n = 2; d.t = Date.now(); } }; /* by the workers that paint the ground (js/worker.js) */
  const silent = url => { const d = doors.get(String(url).split('/')[2]); return !!d && !d.open && d.n > 1 && Date.now() - d.t < 600000; };

  /* what is under way just now. When somebody comes back to a page that was out of sight (js/awake.js), it is asked for anew: the old question may have
     been cut off without anybody being told */
  const flying = new Set(), wake = () => { for (const f of flying) { f.woken = true; f.ac.abort(); } };
  async function load(url, o) {
    if (url.startsWith('store:')) { if (!OW.net.stored) throw new Busy(404); return OW.net.stored(url, o.as); } /* a file somebody shows to others: js/files.js knows where it lies */
    const free = await slot(url, o.parallel || 4);
    try {
      for (let a = 0, again = 0; ; a++) {
        const ac = new AbortController(), to = setTimeout(() => ac.abort(), o.timeout || 25000), stop = () => ac.abort(), f = { ac, woken: false };
        if (o.signal) { if (o.signal.aborted) { clearTimeout(to); throw new DOMException('stopped', 'AbortError'); } o.signal.addEventListener('abort', stop); }
        const t0 = Date.now(); flying.add(f); try {
          let r = await fetch(url, { signal: ac.signal, headers: o.headers }); door(url).open = true; if (!r.ok) throw new Busy(r.status); if (o.max) r = await within(r, o.max, ac, o.big);
          return o.as === 'text' ? await r.text() : o.as === 'blob' ? await r.blob() : o.as === 'buffer' ? await r.arrayBuffer() : await r.json();
        } catch (e) { if (f.woken && !(o.signal && o.signal.aborted) && again++ < 5) { a--; continue; } if (!e.status && !(o.signal && o.signal.aborted)) left(url, e, Date.now() - t0); if ((o.signal && o.signal.aborted) || a >= (o.tries ?? 2) - 1 || (e.status && e.status < 500 && e.status !== 429)) throw e; await wait(900 * (a + 1) ** 2); }
        finally { clearTimeout(to); flying.delete(f); if (o.signal) o.signal.removeEventListener('abort', stop); }
      }
    } finally { free(); }
  }
  /* keep: seconds an answer stays good. hurry: how many milliseconds the store of the browser may take to find an older answer. While a photographed city is being
     written into it a look inside waits for its turn, seconds long; whoever has typed a question is not made to wait for that, and it goes out at once */
  function get(url, o = {}) {
    const keep = (o.keep ?? 0) * 1000, k = (o.as || '') + url, hit = mem.get(k);
    if (hit && (hit.busy || Date.now() - hit.t < Math.max(keep, 0))) return hit.p;
    const e = { t: Date.now(), busy: true };
    e.p = (async () => {
      let old = null, look = null; if (keep >= 600000) { look = store('readonly', s => s.get(k)); old = await soon(look, o.hurry || undefined); if (old && Date.now() - old.t < keep) { e.t = old.t; return old.v; } }
      let v; try { v = await load(url, o); } catch (x) { if (look && !old) old = await soon(look, 3000); /* perhaps it has come after all */ if (!old || (o.signal && o.signal.aborted)) throw x; e.t = Date.now() - keep + Math.min(keep, 600000); return old.v; /* an older answer beats none */ } e.t = Date.now(); if (keep >= 600000) store('readwrite', s => s.put({ t: e.t, v }, k)); return v;
    })();
    e.p.then(() => { e.busy = false; if (!keep) mem.delete(k); }, () => mem.delete(k)); mem.set(k, e); return e.p;
  }
  setTimeout(() => store('readwrite', s => { const c = s.openCursor(); c.onsuccess = () => { const q = c.result; if (q) { if (Date.now() - q.value.t > 9 * 86400000 && !String(q.key).startsWith('note:mine:')) q.delete(); /* what a visitor put here to keep (a model file) stays */ q.continue(); } }; return c; }), 8000);
  /* a notebook that survives reloads, for answers that are not tied to one address: recall gives null if nothing fresh enough is written there */
  const notes = new Map();
  async function recall(key, keep) { const m = notes.get(key); if (m && Date.now() - m.t < keep * 1000) return m.v; const old = await soon(store('readonly', s => s.get('note:' + key)), keep > 1e8 ? 30000 : undefined); /* what somebody keeps here for good, his own files, lies nowhere else: that is worth a wait */ if (old && Date.now() - old.t < keep * 1000) { notes.set(key, old); return old.v; } return null; }
  function remember(key, v) { const e = { t: Date.now(), v }; notes.set(key, e); if (notes.size > 400) notes.delete(notes.keys().next().value); store('readwrite', s => s.put(e, 'note:' + key)); }
  OW.net = { json: (u, o) => get(u, { ...o, as: 'json' }), text: (u, o) => get(u, { ...o, as: 'text' }), blob: (u, o) => get(u, { ...o, as: 'blob' }), buffer: (u, o) => get(u, { ...o, as: 'buffer' }), wait, recall, remember, wake, silent, told,
    rest: () => { for (const [k, e] of mem) if (!e.busy && /^(?:blob|buffer)/.test(k)) mem.delete(k); /* pictures and files that are kept at hand: they lie in the store of the browser as well, or can be asked for again */ } };
})();
