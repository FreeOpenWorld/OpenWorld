/* Open World: is that account really yours?

   People bring here what they have elsewhere: posts on Bluesky become animals, a project at GitHub a tree (js/weave.js). Until 1 January 2027 one only typed a name, and it could be
   anybody's. A script could have filled the world with made-up or strangers' names, and so could a hand. Now whoever wants to keep such a thing shows once that the account is his: he puts a
   short code where only the owner of that account can write, and this file looks whether it stands there: a Cloudflare Worker on the free plan.

   The code is made from the account here, the service and the name there. So nobody can use the code of somebody else, and none of them has to be kept. When it was found, a proof is handed
   out: a line that says who showed what and when, signed with a key that only this Worker has. It stands beside the thing in the database, and every page that shows a thing of somebody else
   checks it with the public half of that key (js/proofs.js). A thing without a proof, or with a made-up one, is shown to nobody. So whoever writes names into the database writes for nobody.

   GET  /key                          -> the public half of the key, as a JWK
   POST /code    { kind, ref }        -> { code }                     with the pass of whoever is signed in
   POST /check   { kind, ref }        -> { proof }, or { why }        the same
   GET  /                             -> { ok, table, key }

   What it keeps, in one small table (D1): its key, and when which account asked, for an hour, so that nobody uses it to look up pages without end: twelve times an hour. It writes no log. It
   reads only what is public, at the address the service itself has for it, and takes nothing out of it but whether the code stands there.

   What it needs, set in Cloudflare's own page (README.md beside this file): a table bound as DB. No secret: the key is made here, at the first question, and never leaves the table. */

const PROJECT = 'open-world-earth', KEYS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com', SITES = ['https://freeopenworld.github.io', 'https://ranaji10.github.io'], HOUR = 3600, MOST = 12, LONG = 2e6, WHO = 'OpenWorld-Proofs/1.0 (+https://freeopenworld.github.io/OpenWorld/; looks for a code that the owner of this account put there)';
const enc = new TextEncoder(), dec = new TextDecoder(), to64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), part = s => Uint8Array.from(atob(String(s).replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const say = (why, status = 200) => Object.assign(new Error(why), { why, status });

/* whose pass is this? The same check as in server/plus/worker.js */
let keys = { until: 0, list: [] };
export async function who(token, now = Date.now(), get = fetch) {
  const p = String(token || '').split('.'); if (p.length !== 3 || token.length > 6000) return null; let h, c; try { h = JSON.parse(dec.decode(part(p[0]))); c = JSON.parse(dec.decode(part(p[1]))); } catch (e) { return null; }
  if (h.alg !== 'RS256' || !h.kid) return null; const t = now / 1000; if (c.aud !== PROJECT || c.iss !== 'https://securetoken.google.com/' + PROJECT || !(c.exp > t) || !(c.iat < t + 60) || !(c.auth_time < t + 60) || !/^[A-Za-z0-9]{20,40}$/.test(c.sub || '')) return null;
  if (now > keys.until || !keys.list.some(k => k.kid === h.kid)) { if (now < (keys.asked || 0) + 20000 && keys.list.length) return null; const r = await get(KEYS); if (!r.ok) throw new Error('keys'); const age = +(/max-age=(\d+)/.exec(r.headers.get('cache-control') || '') || [])[1] || 3600; keys = { until: now + age * 1000, asked: now, list: (await r.json()).keys || [] }; }
  const k = keys.list.find(x => x.kid === h.kid); if (!k) return null; const key = await crypto.subtle.importKey('jwk', { kty: k.kty, n: k.n, e: k.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  let sig; try { sig = part(p[2]); } catch (e) { return null; } return (await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, sig, enc.encode(p[0] + '.' + p[1]))) ? c.sub : null;
}

/* ---- the key: made once, kept in the table ---- */
const EC = { name: 'ECDSA', namedCurve: 'P-256' }; let own = null;
async function key(env) { if (own && own.db === env.DB) return own; await env.DB.prepare('CREATE TABLE IF NOT EXISTS mine (id INTEGER PRIMARY KEY, jwk TEXT NOT NULL)').run(); await env.DB.prepare('CREATE TABLE IF NOT EXISTS asked (uid TEXT NOT NULL, at INTEGER NOT NULL)').run(); let row = (await env.DB.prepare('SELECT jwk FROM mine WHERE id = 1').all()).results[0];
  if (!row) { const k = await crypto.subtle.generateKey(EC, true, ['sign', 'verify']); await env.DB.prepare('INSERT OR IGNORE INTO mine (id, jwk) VALUES (1, ?1)').bind(JSON.stringify(await crypto.subtle.exportKey('jwk', k.privateKey))).run(); row = (await env.DB.prepare('SELECT jwk FROM mine WHERE id = 1').all()).results[0]; /* of two that came at once the first one counts */ }
  const j = JSON.parse(row.jwk); return (own = { db: env.DB, pub: { kty: j.kty, crv: j.crv, x: j.x, y: j.y }, sign: await crypto.subtle.importKey('jwk', { ...j, key_ops: ['sign'] }, EC, false, ['sign']), stir: await crypto.subtle.importKey('raw', enc.encode('code ' + j.d), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']) }); }
const LETTERS = 'abcdefghjkmnpqrstuvwxyz23456789';
export async function codeOf(env, uid, kind, ref) { const b = new Uint8Array(await crypto.subtle.sign('HMAC', (await key(env)).stir, enc.encode([uid, kind, ref].join('\n')))); return 'openworld-' + [...b.slice(0, 10)].map(v => LETTERS[v % LETTERS.length]).join(''); }
/* the proof: what it says, a dot, and the signature over it */
export async function proofOf(env, uid, kind, ref, now = Date.now()) { const t = to64(enc.encode(JSON.stringify({ v: 1, k: kind, r: ref, u: uid, t: Math.floor(now / 1000) }))); return t + '.' + to64(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, (await key(env)).sign, enc.encode(t))); }

/* ---- where the owner of an account can write, service by service ---- */
/* an address on the open web: https, a name with a dot in it and a word at its end, no numbers for a name, no port, no name and password before it */
export function open(u) { let q; try { q = new URL(String(u)); } catch (e) { return null; } const h = q.hostname.toLowerCase(); if (q.protocol !== 'https:' || q.port || q.username || q.password || q.href.length > 1200 || !/^(?:[a-z0-9-]{1,63}\.)+[a-z][a-z0-9-]{1,62}$/.test(h) || /(?:^|\.)(?:localhost|local|internal|intranet|lan|home|arpa|test|example|invalid|onion)$/.test(h)) return null; return q; }
async function read(u, accept = 'application/json', most = LONG) { let q = open(u); for (let k = 0; q && k < 4; k++) { const r = await fetch(q.href, { redirect: 'manual', headers: { 'User-Agent': WHO, Accept: accept }, signal: AbortSignal.timeout(15000) }); if (r.status > 299 && r.status < 400) { let to = null; try { to = open(new URL(r.headers.get('location') || '', q).href); } catch (e) { /* nowhere */ } q = to; continue; } if (r.status === 404 || r.status === 410 || r.status === 400) throw say('There is no account of that name'); if (!r.ok) throw say('The service does not answer just now. Try again in a while'); const parts = []; let n = 0; const rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; n += value.length; parts.push(value); if (n > most) { rd.cancel(); break; } } const b = new Uint8Array(Math.min(n, most)); let o = 0; for (const p of parts) { const s = p.subarray(0, b.length - o); b.set(s, o); o += s.length; } return dec.decode(b); } throw say('That address leads nowhere'); }
const json = async u => { const t = await read(u); try { return JSON.parse(t); } catch (e) { throw say('The service gave an answer nobody can read'); } }, E = encodeURIComponent, NAME = /^[^\s/?#\\<>"]{1,120}$/;
/* a page of a wiki can be written by anybody: what counts is what its owner himself has written there, in one of the last versions */
const wiki = async (host, name, code) => { const same = a => String(a || '').replace(/_/g, ' ').toLowerCase() === name.replace(/_/g, ' ').toLowerCase(), j = await json(`https://${host}/w/api.php?action=query&format=json&formatversion=2&prop=revisions&rvprop=user|content&rvslots=main&rvlimit=10&titles=${E('User:' + name)}`), p = ((j.query || {}).pages || [])[0] || {}; return (p.revisions || []).some(r => same(r.user) && String(((r.slots || {}).main || {}).content || '').includes(code)); };
export const LOOK = {
  bsky: async (r, c) => { const j = await json(`https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor=${E(r)}`); return `${j.displayName || ''}\n${j.description || ''}`.includes(c); },
  masto: async (r, c) => { const [u, h] = r.split('@'); if (!h || !/^[\w.-]{1,80}$/.test(u)) return false; const has = a => JSON.stringify([a.note, a.display_name, a.fields]).includes(c); let last = null; for (const [host, acct] of [...(h === 'threads.net' ? [] : [[h, u]]), ['mastodon.social', u + '@' + h]]) { try { if (has(await json(`https://${host}/api/v1/accounts/lookup?acct=${E(acct)}`))) return true; last = null; } catch (e) { last = e; } } if (last) throw last; return false; },
  github: async (r, c) => (/^[a-z\d](?:[a-z\d-]{0,38})$/i.test(r) ? (await read('https://github.com/' + r, 'text/html')).includes(c) : false),
  /* iNaturalist tells nobody what somebody wrote about himself, and its pages refuse this server; the notes of a find are open, and only who found it can write them */
  inat: async (r, c) => { const me = u => String((u || {}).login || '').toLowerCase() === r.toLowerCase(), l = (await json(`https://api.inaturalist.org/v1/observations?user_login=${E(r)}&order_by=updated_at&per_page=30`)).results || []; if (l.some(o => me(o.user) && String(o.description || '').includes(c))) return true; const u = ((await json(`https://api.inaturalist.org/v1/users/${E(r)}`)).results || [])[0]; return me(u) && String(u.name || '').includes(c); },
  osm: async (r, c) => { const l = (await json(`https://api.openstreetmap.org/api/0.6/changesets.json?limit=1&display_name=${E(r)}`)).changesets || [], id = l[0] && +l[0].uid; if (!id) throw say('There is no account of that name'); return String(((await json(`https://api.openstreetmap.org/api/0.6/user/${id}.json`)).user || {}).description || '').includes(c); },
  listen: async (r, c) => { const l = (await json(`https://api.listenbrainz.org/1/user/${E(r)}/playlists?count=25`)).playlists || []; return l.some(p => JSON.stringify(p).includes(c)); },
  commons: (r, c) => wiki('commons.wikimedia.org', r, c),
  wiki: (r, c) => { const i = r.indexOf(':'), lang = r.slice(0, i); if (!/^[a-z]{2,3}(?:-[a-z]+)?$/.test(lang)) return false; return wiki(lang + '.wikipedia.org', r.slice(i + 1), c); },
  feed: async (r, c) => (await read(r, 'application/rss+xml, application/atom+xml, application/json, text/csv, text/html;q=0.8, */*;q=0.5')).includes(c),
};

async function often(env, uid, now) { const t = Math.floor(now / 1000); await env.DB.prepare('DELETE FROM asked WHERE at < ?1').bind(t - HOUR).run(); const n = (await env.DB.prepare('SELECT COUNT(*) AS n FROM asked WHERE uid = ?1').bind(uid).all()).results[0].n; if (n >= MOST) return true; await env.DB.prepare('INSERT INTO asked (uid, at) VALUES (?1, ?2)').bind(uid, t).run(); return false; }

export default { async fetch(req, env) {
  const url = new URL(req.url), from = req.headers.get('Origin') || '', may = SITES.includes(from) ? { 'Access-Control-Allow-Origin': from, Vary: 'Origin' } : {}, give = (o, status = 200, more = {}) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...may, ...more } });
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...may, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Max-Age': '86400' } });
  try {
    if (!env.DB) return give({ ok: false, table: false }, url.pathname === '/' ? 200 : 503);
    if (req.method === 'GET' && url.pathname === '/') return give({ ok: true, table: true, key: !!(await key(env)).pub });
    if (req.method === 'GET' && url.pathname === '/key') return give((await key(env)).pub, 200, { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=86400' });
    if (req.method !== 'POST' || !/^\/(?:code|check)$/.test(url.pathname)) return give({ error: 'nothing here' }, 404);
    const uid = await who((/^Bearer (\S+)$/.exec(req.headers.get('Authorization') || '') || [])[1]); if (!uid) return give({ error: 'sign in' }, 401);
    const t = await req.text(); if (t.length > 3000) return give({ error: 'too long' }, 413); let j; try { j = JSON.parse(t); } catch (e) { return give({ error: 'not read' }, 400); }
    const kind = String((j && j.kind) || ''), ref = String((j && j.ref) || ''); if (!Object.prototype.hasOwnProperty.call(LOOK, kind) || !(kind === 'feed' ? open(ref) && ref.length < 600 : NAME.test(ref) || (/^(?:osm|commons|wiki|inat)$/.test(kind) && ref.length < 200 && !/[/?#\\<>"\n]/.test(ref) && ref.trim()))) return give({ error: 'not an account' }, 400);
    const code = await codeOf(env, uid, kind, ref); if (url.pathname === '/code') return give({ code });
    if (await often(env, uid, Date.now())) return give({ why: 'That was tried very often. Wait an hour, then try again' });
    return give((await LOOK[kind](ref, code)) ? { proof: await proofOf(env, uid, kind, ref) } : { why: 'The code does not stand there yet. Some services need a minute until others see a change' });
  } catch (e) { return e && e.why ? give({ why: e.why }) : give({ why: 'The service does not answer just now. Try again in a while' }, 200); }
} };
