/* Open World: the page of a shop, read for one piece of furniture.

   Whoever furnishes a house (js/furnish.js) can give the address of a page on which a piece is sold (js/pieces.js). A page in a browser may
   not read a page of somebody else, so this file does it: a Cloudflare Worker on the free plan. It fetches the page when somebody asks for
   it, takes out four things and forgets the rest: its name, what it says about the measures, one line of description, and how many pictures it has.
   The pictures are asked for one by one, by their number, and only those that the page itself names are fetched. So nobody can fetch
   whatever they like through here.

   POST /page      { url }      -> { name, about, size: { w, d, h } in centimetres, pictures }   or { why }
   POST /picture   { url, n }   -> the n-th picture of that page
   GET  /                       -> { ok: true }

   It says who it is (WHO), and takes a no for a no: a shop that answers 401, 403, 429 or with a page for robots is told to the visitor as closed.
   It keeps nothing, writes no log and sends no cookie. An answer lies in Cloudflare's own cache for an hour at most, under the address of the
   page alone, so that the pictures of a page do not fetch the page each time.
   Not too much of it: 40 pages and 120 pictures in ten minutes from one address, counted in the memory of the machine that answers, which forgets.

   What it needs, set in Cloudflare's own page (README.md beside this file): nothing. */

const SITES = ['https://freeopenworld.github.io', 'https://ranaji10.github.io'], WHO = 'OpenWorld-Furniture/1.0 (+https://freeopenworld.github.io/OpenWorld/; fetched because a visitor asked for this page)';
const PAGE = 3e6, PICTURE = 8e6, SHOWN = 8, WINDOW = 600000, LIMIT = { page: 40, picture: 120 };
const oops = (why, status = 200) => { const e = new Error(why); e.why = why; e.status = status; return e; };

/* an address on the open web: https, a name with a dot in it and a word at its end, no numbers for a name, no port, no name and password before it */
export function open(u) { let q; try { q = new URL(String(u)); } catch (e) { return null; } if (q.protocol !== 'https:' || q.port || q.username || q.password || q.href.length > 1500) return null; const h = q.hostname.toLowerCase().replace(/\.$/, ''); if (!/^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/.test(h) || /(?:^|\.)(?:localhost|local|internal|intranet|lan|home|corp|test|invalid|example|onion|arpa|workers\.dev|pages\.dev)$/.test(h)) return null; q.hash = ''; return q; }
/* every step on the way is looked at again: a page may send one on, but only to another address on the open web */
async function get(q, accept) { for (let k = 0; k < 5; k++) { const r = await fetch(q.href, { redirect: 'manual', headers: { 'User-Agent': WHO, Accept: accept, 'Accept-Language': 'en,cs;q=0.8,de;q=0.7,*;q=0.5' }, signal: AbortSignal.timeout(12000) }); if (![301, 302, 303, 307, 308].includes(r.status)) return { r, at: q }; const to = r.headers.get('location'); if (r.body) await r.body.cancel().catch(() => {}); let n = null; try { n = open(new URL(to, q).href); } catch (e) { /* no address */ } if (!n) throw oops('closed'); q = n; } throw oops('closed'); }
async function bytes(r, most) { if (+r.headers.get('content-length') > most) throw oops('large'); const parts = []; let n = 0; const rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; n += value.length; if (n > most) { await rd.cancel().catch(() => {}); throw oops('large'); } parts.push(value); } const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out; }

/* ---- what stands on the page ---- */
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', times: '×', deg: '°', eacute: 'é', egrave: 'è', agrave: 'à', auml: 'ä', ouml: 'ö', uuml: 'ü', Auml: 'Ä', Ouml: 'Ö', Uuml: 'Ü', szlig: 'ß', oslash: 'ø', Oslash: 'Ø', aring: 'å', Aring: 'Å', ntilde: 'ñ', ccedil: 'ç' };
const plain = s => String(s ?? '').replace(/&(?:#(\d{1,7})|#x([0-9a-f]{1,6})|([a-z]+));/gi, (m, d, x, n) => { const c = d ? +d : x ? parseInt(x, 16) : 0; return n ? (Object.prototype.hasOwnProperty.call(NAMED, n) ? NAMED[n] : ' ') : c > 31 && c < 0x110000 && !(c >= 0xd800 && c < 0xe000) ? String.fromCodePoint(c) : ' '; }), line = (s, most) => plain(plain(s)).replace(/<[^>]*>/g, ' ').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, most);
const attr = (tag, name) => { const m = new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>"']+))`, 'i').exec(tag); return m ? m[1] ?? m[2] ?? m[3] : null; };
export function read(html, base) {
  const meta = {}, pics = [], add = v => { if (typeof v !== 'string' || !v) return; let q = null; try { q = open(new URL(plain(v), base).href); } catch (e) { return; } if (q && !/\.svg(?:$|\?)/i.test(q.pathname) && !pics.includes(q.href) && pics.length < 24) pics.push(q.href); };
  for (const m of html.matchAll(/<meta\s[^>]{1,2000}>/gi)) { const k = (attr(m[0], 'property') || attr(m[0], 'name') || attr(m[0], 'itemprop') || '').toLowerCase(), v = attr(m[0], 'content'); if (k && v && !(k in meta)) meta[k] = v; if (/^(?:og:image(?::secure_url)?|twitter:image)$/.test(k)) add(v); }
  /* the shop's own card of the product (schema.org), if it has one */
  let product = null; const dig = (o, d) => { if (!o || typeof o !== 'object' || d > 6 || product) return; if (Array.isArray(o)) { for (const x of o.slice(0, 60)) dig(x, d + 1); return; } const t = [].concat(o['@type'] || []).map(String); if (t.some(x => /(?:^|\/)(?:Product|ProductGroup|IndividualProduct|ProductModel)$/.test(x))) { product = o; return; } for (const k of ['@graph', 'mainEntity', 'mainEntityOfPage', 'itemListElement', 'item', 'hasVariant']) if (o[k]) dig(o[k], d + 1); };
  for (const m of html.matchAll(/<script[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]{2,400000}?)<\/script>/gi)) { try { dig(JSON.parse(m[1].trim().replace(/^<!--|-->$/g, '')), 0); } catch (e) { /* not in order: the page is read without it */ } if (product) break; }
  const size = {}, unit = { CMT: 1, cm: 1, MMT: 0.1, mm: 0.1, MTR: 100, m: 100, INH: 2.54, in: 2.54 }, put = (k, v) => { if (size[k] || v === undefined || v === null) return; if (typeof v === 'object') { const n = parseFloat(String(v.value ?? '').replace(',', '.')) * (unit[v.unitCode || v.unitText] || 1); if (n >= 1 && n <= 900) size[k] = Math.round(n * 10) / 10; else if (typeof v.value === 'string') put(k, v.value); return; } const m = /(\d{1,4}(?:[.,]\d{1,2})?)\s*(mm|cm|m|in|")?/i.exec(String(v)); if (m) { const n = parseFloat(m[1].replace(',', '.')) * (unit[(m[2] || 'cm').toLowerCase().replace('"', 'in')] || 1); if (n >= 1 && n <= 900) size[k] = Math.round(n * 10) / 10; } };
  let name = '', about = ''; const list = v => [].concat(v || []);
  if (product) { name = line(typeof product.name === 'string' ? product.name : '', 160); about = line(typeof product.description === 'string' ? product.description : '', 240); for (const i of list(product.image).slice(0, 24)) add(typeof i === 'string' ? i : i && (i.contentUrl || i.url)); put('w', product.width); put('d', product.depth); put('h', product.height); const more = list(product.additionalProperty).slice(0, 80).map(p => p && typeof p === 'object' ? `${line(p.name, 60)}: ${line(typeof p.value === 'object' ? JSON.stringify(p.value) : p.value, 80)} ${line(p.unitText || { CMT: 'cm', MMT: 'mm' }[p.unitCode] || '', 8)}` : '').join('; '), q = measures(`${line(product.name, 300)}; ${more}; ${line(product.description, 4000)}`); for (const k in q) size[k] ??= q[k]; }
  name ||= line(meta['og:title'] || (/<title[^>]*>([\s\S]{1,600}?)<\/title>/i.exec(html) || [])[1], 160); about ||= line(meta['og:description'] || meta.description, 240);
  if (Object.keys(size).length < 3) { const text = plain(html.replace(/<(script|style|noscript|template|svg|head)\b[\s\S]*?<\/\1\s*>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<\/?(?:b|i|em|strong|sup|sub|a|font|mark|small|u|wbr)(?=[\s>])[^>]{0,3000}>/gi, '').replace(/<[^>]{0,3000}>/g, ' ')), q = measures(name + ' ; ' + line(meta.description, 600) + ' ; ' + text); for (const k in q) size[k] ??= q[k]; }
  if (!pics.length) for (const m of html.matchAll(/<img\s[^>]{1,4000}>/gi)) { const w = +attr(m[0], 'width'), s = attr(m[0], 'data-src') || attr(m[0], 'src'); if (s && !/^data:/.test(s) && !(w && w < 200) && !/logo|icon|sprite|pixel|banner/i.test(s)) add(s); if (pics.length >= SHOWN) break; }
  return { name, about, size, pics: pics.slice(0, SHOWN) };
}
/* the very same lines as in js/pieces.js (tests/static/links.test.mjs holds the two together) */
function measures(text) {
  const t = ' ' + String(text || '').replace(/[\u00a0\u202f\s]+/g, ' ').replace(/(\d)[ .](\d{3})(?!\d)/g, '$1$2').slice(0, 400000) + ' ', out = {}, NUM = '(\\d{1,4}(?:[.,]\\d{1,2})?)', UNIT = '(mm|cm|m|in|inch(?:es)?|"|″|”)', by = { mm: 0.1, cm: 1, m: 100, in: 2.54 }, cm = (v, u) => { const k = by[/^(?:in|"|″|”)/i.test(u || '') ? 'in' : (u || 'cm').toLowerCase()] || 1, n = parseFloat(String(v).replace(',', '.')) * k; return n >= 1 && n <= 900 ? Math.round(n * 10) / 10 : null; };
  const NAMES = { w: 'width|overall width|breite|gesamtbreite|šířka|largeur|larghezza|ancho|anchura|szerokość|breedte|bredd', d: 'depth|overall depth|tiefe|gesamttiefe|hloubka|profondeur|profondità|fondo|profundidad|głębokość|diepte|djup', h: 'height|overall height|höhe|gesamthöhe|výška|hauteur|altezza|alto|altura|wysokość|hoogte|höjd', l: 'length|länge|délka|longueur|lunghezza|largo|longitud|długość|lengte|längd', o: 'diameter|durchmesser|průměr|diamètre|diametro|diámetro|średnica|ø' }, long = {};
  for (const [k, names] of Object.entries(NAMES)) { const m = new RegExp(`(?<![\\p{L}])(?:${names})(?: \\((?:cm|mm|in)\\))? ?[:=]? ?(?:approx\\.? |ca\\.? |cca )?${NUM} ?${UNIT}?(?![\\p{L}\\d])`, 'iu').exec(t); if (m) { const v = cm(m[1], m[2] || (/\((cm|mm|in)\)/i.exec(m[0]) || [])[1]); if (v) long[k] = v; } }
  if (long.w) out.w = long.w; if (long.d) out.d = long.d; if (long.h) out.h = long.h; if (long.l) { if (!out.w) out.w = long.l; else if (!out.d) out.d = long.l; } if (long.o) { out.w ??= long.o; out.d ??= long.o; }
  if (Object.keys(out).length < 3) { /* B 120 x T 60 x H 75 cm; W120 D60 H75; š x h x v: 120 x 60 x 75 cm; 120 × 60 × 75 cm */
    const L = { w: 'w|b|š|s|l|larg|largh|sz|br', d: 'd|t|hl|p|prof|g|gł|di', h: 'h|v|a|alt|wys|ho' }, one = (k, s) => new RegExp(`(?<![\\p{L}])(?:${L[k]})\\.? ?:? ?${NUM} ?${UNIT}?(?= ?[x×*/,;]| ?$| [\\p{L}]{1,3}\\.? ?:? ?\\d)`, 'iu').exec(s);
    const lot = new RegExp(`(?<![\\p{L}\\d.,])(?:[\\p{L}]{1,5}\\.? ?:? ?)?${NUM} ?${UNIT}? ?(?:[\\p{L}]{1,5}\\.? ?)?[x×*] ?(?:[\\p{L}]{1,5}\\.? ?:? ?)?${NUM} ?${UNIT}?(?: ?(?:[\\p{L}]{1,5}\\.? ?)?[x×*] ?(?:[\\p{L}]{1,5}\\.? ?:? ?)?${NUM} ?${UNIT}?)?`, 'iu').exec(t);
    if (lot) { const u = lot[6] || lot[4] || lot[2] || 'cm', s = lot[0] + ' ', named = {}; for (const k of ['w', 'd', 'h']) { const m = one(k, s); if (m) named[k] = cm(m[1], m[2] || u); } const three = [cm(lot[1], lot[2] || u), cm(lot[3], lot[4] || u), lot[5] ? cm(lot[5], lot[6] || u) : null]; if (named.w && named.h) for (const k of ['w', 'd', 'h']) { if (named[k]) out[k] ??= named[k]; } else if (three[0] && three[1]) { out.w ??= three[0]; if (three[2]) { out.d ??= three[1]; out.h ??= three[2]; } else out.d ??= three[1]; } } }
  return out; }
export { measures };

/* ---- the door ---- */
const seen = new Map(); /* who asked how often: only in memory, for ten minutes */
function many(ip, what) { const now = Date.now(); if (seen.size > 5000) seen.clear(); const key = what + '|' + (ip.includes(':') ? ip.split(':').slice(0, 4).join(':') : ip), l = (seen.get(key) || []).filter(t => now - t < WINDOW); l.push(now); seen.set(key, l); return l.length > LIMIT[what]; }
async function look(q, ctx) {
  const cache = globalThis.caches && caches.default, key = 'https://openworld-links.cache/' + encodeURIComponent(q.href), had = cache ? await cache.match(key).catch(() => null) : null; if (had) return had.json();
  const { r, at } = await get(q, 'text/html,application/xhtml+xml,image/*;q=0.8,*/*;q=0.5'), type = (r.headers.get('content-type') || '').toLowerCase(); if ([401, 402, 403, 405, 406, 429, 451, 503].includes(r.status)) throw oops('closed'); if (!r.ok) throw oops('gone');
  let o; if (/^image\/(?:jpeg|png|webp|avif|gif)/.test(type)) { if (r.body) await r.body.cancel().catch(() => {}); o = { name: line(decodeURIComponent(at.pathname.split('/').pop() || '').replace(/\.\w+$/, '').replace(/[_-]+/g, ' '), 160), about: '', size: {}, pics: [at.href] }; }
  else { if (!/^(?:text\/html|application\/xhtml\+xml|text\/xml|application\/xml)/.test(type)) throw oops('bad'); const b = await bytes(r, PAGE), cs = (/charset=["']?([\w-]+)/i.exec(type) || /<meta[^>]+charset=["']?([\w-]+)/i.exec(new TextDecoder('latin1').decode(b.subarray(0, 3000))) || [])[1] || 'utf-8'; let t; try { t = new TextDecoder(cs).decode(b); } catch (e) { t = new TextDecoder().decode(b); } o = read(t, at.href); if (/captcha|are you a (?:human|robot)|access denied|enable javascript and cookies/i.test(o.name + ' ' + t.slice(0, 4000)) && !o.pics.length) throw oops('closed'); if (!o.pics.length) throw oops('none'); }
  if (cache) { const p = cache.put(key, new Response(JSON.stringify(o), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=3600' } })).catch(() => {}); if (ctx && ctx.waitUntil) ctx.waitUntil(p); else await p; } return o;
}
export default {
  async fetch(req, env, ctx) {
    const from = req.headers.get('Origin') || '', ok = SITES.includes(from), head = { 'Access-Control-Allow-Origin': ok ? from : SITES[0], Vary: 'Origin', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': "default-src 'none'; sandbox" }, say = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...head, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } }), path = new URL(req.url).pathname;
    if (req.method === 'OPTIONS') return new Response(null, { status: ok ? 204 : 403, headers: { ...head, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
    if (req.method === 'GET' && path === '/') return say({ ok: true }); if (req.method !== 'POST' || (path !== '/page' && path !== '/picture')) return say({ why: 'bad' }, 404); if (!ok) return say({ why: 'bad' }, 403);
    const what = path.slice(1); if (many(req.headers.get('CF-Connecting-IP') || '', what)) return say({ why: 'many' }, 429);
    try {
      const t = await req.text(); if (t.length > 3000) throw oops('bad', 400); let j = null; try { j = JSON.parse(t); } catch (e) { /* said below */ } const q = j && typeof j === 'object' ? open(j.url) : null; if (!q) throw oops('bad', 400); const o = await look(q, ctx); if (what === 'page') return say({ name: o.name, about: o.about, size: o.size, pictures: o.pics.length });
      const p = Number.isInteger(j.n) && j.n >= 0 ? open(o.pics[j.n]) : null; if (!p) throw oops('none', 404); const { r } = await get(p, 'image/webp,image/jpeg,image/png,image/*;q=0.8'), type = (r.headers.get('content-type') || '').toLowerCase().split(';')[0].trim(); if (!r.ok || !/^image\/(?:jpeg|jpg|png|webp|avif|gif)$/.test(type)) throw oops('none', 404); return new Response(await bytes(r, PICTURE), { headers: { ...head, 'Content-Type': type, 'Cache-Control': 'private, max-age=600' } });
    } catch (e) { return say({ why: e.why || 'gone' }, e.why ? e.status || 200 : 200); }
  },
};
