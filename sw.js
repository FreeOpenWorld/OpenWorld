/* Open World: the files of this page stay on the device.

   GitHub Pages lets a browser keep a file for ten minutes. After that it asks for each of the seventy files again, and on a phone
   whose line has only just woken up that takes longer than everything else. But every file carries the version in its address
   (?v=...), so one that is here already is the right one for ever: it is taken from here, and nobody is asked.

   The page itself is asked for on the line each time, so that a new version is seen at once. If the line says nothing within three
   seconds, the last page is taken whose files are all here, and the world opens with that one. For ten minutes and more after a new
   version was published GitHub may still hand out the old one here and there: if the page that lies here is the later of the two, it
   is taken (when). Whichever version lies here is told to the page (here), so that one that is older than that can make room for it
   (js/awake.js).

   What this touches: the page, the files it names with ?v=, and its fonts. Nothing else: no map, no database, no sign-in, and
   nothing of anybody's own. js/awake.js sets it up once the world stands, so that it never competes with the opening.

   If it ever has to go: publish this file with only these two lines in it. Every browser asks for it afresh on each visit.
     self.addEventListener('install', () => self.skipWaiting());
     self.addEventListener('activate', e => e.waitUntil(caches.delete('openworld-files').then(() => self.registration.unregister())));      */
'use strict';
const V = '2027-01-01f'; /* the version this was published with. A new one here is what makes a browser fetch the new files */
const HERE = new URL('./', self.location).href, STORE = 'openworld-files', FILE = /^(?:js|css|data|layers)\/[\w./-]+\?v=([\w-]+)$/, FONT = /^fonts\/[\w-]+\.woff2$/;
const nameOf = url => (url.startsWith(HERE) ? url.slice(HERE.length).replace(/#.*$/, '') : null), markOf = text => (/js\/config\.js\?v=([\w-]+)/.exec(text) || [])[1];

/* Fetch the page and all its files, and only when every one of them is here put the page beside them and throw the old ones away */
let filling = null;
const fill = () => filling || (filling = (async () => {
  const r = await fetch(HERE, { cache: 'no-cache' }); if (!r.ok || r.redirected) return; const page = r.clone(), text = await r.text(), v = markOf(text), names = [...new Set([...text.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1]).filter(n => FILE.test(n) || FONT.test(n)))];
  if (!v || names.length < 20) return; /* that is not our page: a sign-in page of some hotel, say */
  const c = await caches.open(STORE); await Promise.all(names.map(async n => { const font = FONT.test(n); if (!font && (await c.match(HERE + n))) return; const f = await fetch(HERE + n, font ? { cache: 'no-cache' } : {}); if (!f.ok) throw new Error(n + ': ' + f.status); await c.put(HERE + n, f); }));
  await c.put(HERE, page); const keep = new Set([HERE, ...names.map(n => HERE + n)]); for (const k of await c.keys()) if (!keep.has(k.url)) await c.delete(k);
})().finally(() => { filling = null; }));

self.addEventListener('install', e => {
  /* requests to anybody else need not even be shown to this file, where the browser can be told so */
  if (e.addRoutes) e.waitUntil((async () => { try { await e.addRoutes([{ condition: { not: { urlPattern: new URLPattern({ protocol: 'https', hostname: self.location.hostname, pathname: new URL(HERE).pathname + '*' }) } }, source: 'network' }]); } catch (err) { /* then they are shown to it, and passed over below */ } })());
  e.waitUntil(fill().catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil((async () => { try { if (self.registration.navigationPreload) await self.registration.navigationPreload.enable(); } catch (err) { /* then the page is asked for a moment later */ } })()));
/* the page that is open says which version it is (js/awake.js). If another one lies here, the files are fetched again: just after a new version was published, one of the two may still be the old one */
self.addEventListener('message', e => { const v = e.data && e.data.v; if (typeof v !== 'string') return; e.waitUntil((async () => { const r = await (await caches.open(STORE)).match(HERE); if (!r || markOf(await r.text()) !== v) await fill(); const n = await (await caches.open(STORE)).match(HERE), here = n && markOf(await n.text()); if (here && e.source) e.source.postMessage({ here }); })().catch(() => {})); });

const when = r => Date.parse(r.headers.get('last-modified') || '') || 0; /* the hour of its publishing */
/* what lies here, or nothing if the store of the browser does not say so within four seconds: it can get stuck (Safari, 1 January 2027), and nobody is to stand before an empty page for that */
const kept = url => Promise.race([caches.open(STORE).then(c => c.match(url)).catch(() => undefined), new Promise(done => setTimeout(done, 4000))]);
const file = async r => (await kept(r.url)) || fetch(r);
async function page(e) {
  const live = (async () => (await e.preloadResponse) || fetch(e.request))(); live.catch(() => {}); const had = await kept(HERE); if (!had) return live;
  e.waitUntil(live.catch(() => {})); if (e.request.cache === 'force-cache') return had; /* a tab that is being brought back: the browser itself asks for what it kept */
  const r = await Promise.race([live.catch(() => null), new Promise(done => setTimeout(done, 3000))]); return !r || r.status >= 500 || (when(r) && when(had) > when(r)) ? had : r;
}
self.addEventListener('fetch', e => {
  const r = e.request, n = r.method === 'GET' ? nameOf(r.url) : null; if (n === null) return;
  if (r.mode === 'navigate') { if (/^(?:index\.html)?(?:\?.*)?$/.test(n)) e.respondWith(page(e)); } else if (FILE.test(n) || FONT.test(n)) e.respondWith(file(r));
});
