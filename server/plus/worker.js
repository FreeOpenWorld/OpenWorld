/* Open World: who has Plus.

   The site is made of plain files and keeps no secret. But only Stripe knows who has paid, and it tells that to a server, not to a
   page. This file is that server: a Cloudflare Worker on the free plan, with one small table (a D1 database). It does two things
   and nothing else.

   POST /stripe    Stripe reports that a subscription began, went on, or ended. Whatever is not signed with the secret that only
                   Stripe and this Worker share is refused.
   GET  /plus      the page asks for the one who is signed in there: { plus, until, ending }. Who that is, is read from the pass
                   that Google signed for this browser (a Firebase ID token), never from what the page says. So nobody can ask about
                   somebody else.
   DELETE /plus    whoever deletes the account at Open World is forgotten here too, once no subscription runs any more.
   GET  /          whether the table and the secret are there, for whoever sets this up. It names neither.

   What is kept: the number Stripe gave the subscription, the number of the account at Open World, whether the subscription runs and
   until when. No name, no address, no card: those stay with Stripe.

   What it needs, set in Cloudflare's own page (README.md beside this file):
     DB               the D1 database, as a binding
     STRIPE_SIGNING   the signing secret of the webhook, as a secret. Only the keeper ever sees it
     PAYMENT_LINK     optional: the number of the payment link (plink_...). Then only what was bought through it counts */

const PROJECT = 'open-world-earth', SITES = ['https://freeopenworld.github.io'];
const KEYS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const GRACE = 3 * 86400, RUNS = ['active', 'trialing', 'past_due']; // a payment that fails is tried again by Stripe for some days; meanwhile nothing is taken away
const enc = new TextEncoder(), dec = new TextDecoder();

const TABLE = ['CREATE TABLE IF NOT EXISTS plus (sub TEXT PRIMARY KEY, uid TEXT, status TEXT, until INTEGER, ending INTEGER, at INTEGER)', 'CREATE INDEX IF NOT EXISTS plus_uid ON plus (uid)'];
const made = new WeakSet(); let keys = { until: 0, list: [] };
const table = async env => { if (made.has(env.DB)) return; for (const q of TABLE) await env.DB.prepare(q).run(); made.add(env.DB); };

/* ---- Stripe ---- */
const bytes = hex => Uint8Array.from(hex.match(/../g), h => parseInt(h, 16));
export async function signed(body, header, secret, now = Date.now()) {
  const t = +(/(?:^|,)\s*t=(\d{9,12})(?:,|$)/.exec(header || '') || [])[1], sigs = [...String(header || '').matchAll(/(?:^|,)\s*v1=([0-9a-f]{64})(?=,|$)/g)].map(m => m[1]);
  if (!secret || !t || !sigs.length || Math.abs(now / 1000 - t) > 300) return false;
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  for (const s of sigs) if (await crypto.subtle.verify('HMAC', key, bytes(s), enc.encode(`${t}.${body}`))) return true;
  return false;
}
/* Reports can come twice, late, and in the wrong order. Each says when it was written: an older one never changes what a newer one said. Two of
   the same second are told apart by what they report (made, changed, ended), and then only by what counts more. */
const RANK = { created: 0, updated: 1, deleted: 2 };
export async function heard(e, env) {
  const o = (e && e.data && e.data.object) || {}, id = v => (typeof v === 'string' ? v : v && typeof v.id === 'string' ? v.id : '');
  if (e.livemode !== true) return 'not live'; // what is tried out in Stripe's sandbox gives nobody anything here
  if (e.type === 'checkout.session.completed') {
    const uid = String(o.client_reference_id || ''), sub = id(o.subscription); if (o.mode !== 'subscription' || !sub) return 'no subscription';
    if (env.PAYMENT_LINK && id(o.payment_link) !== env.PAYMENT_LINK) return 'another link'; if (!/^[A-Za-z0-9]{20,40}$/.test(uid)) return 'nobody named';
    await env.DB.prepare('INSERT INTO plus (sub, uid) VALUES (?1, ?2) ON CONFLICT (sub) DO UPDATE SET uid = excluded.uid WHERE plus.uid IS NULL').bind(sub, uid).run(); return 'whose';
  }
  const m = /^customer\.subscription\.(created|updated|deleted)$/.exec(e.type || ''); if (!m || !o.id) return 'not for us';
  const ends = [o.current_period_end, ...((o.items && o.items.data) || []).map(i => i.current_period_end)].filter(Number.isFinite), until = ends.length ? Math.max(...ends) : 0, status = m[1] === 'deleted' ? 'canceled' : String(o.status || '');
  await env.DB.prepare(`INSERT INTO plus (sub, status, until, ending, at) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT (sub) DO UPDATE SET status = excluded.status, until = excluded.until, ending = excluded.ending, at = excluded.at
    WHERE plus.at IS NULL OR excluded.at > plus.at OR (excluded.at = plus.at AND excluded.status IN ('active', 'trialing', 'canceled'))`).bind(o.id, status, until, o.cancel_at_period_end || o.cancel_at ? 1 : 0, (e.created || 0) * 10 + RANK[m[1]]).run();
  return 'state';
}

/* ---- who asks: the pass Google signed for this browser ---- */
const part = s => { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, c => c.charCodeAt(0)); };
export async function who(token, now = Date.now(), get = fetch) {
  const p = String(token || '').split('.'); if (p.length !== 3 || token.length > 6000) return null; let h, c; try { h = JSON.parse(dec.decode(part(p[0]))); c = JSON.parse(dec.decode(part(p[1]))); } catch (e) { return null; }
  if (h.alg !== 'RS256' || !h.kid) return null; const t = now / 1000; if (c.aud !== PROJECT || c.iss !== 'https://securetoken.google.com/' + PROJECT || !(c.exp > t) || !(c.iat < t + 60) || !(c.auth_time < t + 60) || !/^[A-Za-z0-9]{20,40}$/.test(c.sub || '')) return null;
  if (now > keys.until || !keys.list.some(k => k.kid === h.kid)) { if (now < (keys.asked || 0) + 20000 && keys.list.length) return null; /* a made-up name of a key does not send us to Google each time */ const r = await get(KEYS); if (!r.ok) throw new Error('keys'); const age = +(/max-age=(\d+)/.exec(r.headers.get('cache-control') || '') || [])[1] || 3600; keys = { until: now + age * 1000, asked: now, list: (await r.json()).keys || [] }; }
  const k = keys.list.find(x => x.kid === h.kid); if (!k) return null; const key = await crypto.subtle.importKey('jwk', { kty: k.kty, n: k.n, e: k.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  let sig; try { sig = part(p[2]); } catch (e) { return null; } return (await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, sig, enc.encode(p[0] + '.' + p[1]))) ? c.sub : null;
}
/* of several subscriptions of one account the one that lasts longest counts */
export const best = (rows, now = Date.now()) => { const t = now / 1000, l = rows.filter(r => RUNS.includes(r.status) && r.until + GRACE > t).sort((a, b) => a.ending - b.ending || b.until - a.until)[0]; return l ? { plus: true, until: l.until * 1000, ending: !!l.ending } : { plus: false, until: null, ending: false }; };

const answer = (o, status = 200, more = {}) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...more } });
export default {
  async fetch(req, env) {
    const url = new URL(req.url), from = req.headers.get('Origin') || '', may = SITES.includes(from) ? { 'Access-Control-Allow-Origin': from, Vary: 'Origin' } : { Vary: 'Origin' };
    try {
      if (url.pathname === '/stripe' && req.method === 'POST') {
        if (+(req.headers.get('Content-Length') || 0) > 500000) return answer({ error: 'too long' }, 413); const body = await req.text(); if (!(await signed(body, req.headers.get('Stripe-Signature'), env.STRIPE_SIGNING))) return answer({ error: 'not signed' }, 400);
        await table(env); return answer({ heard: await heard(JSON.parse(body), env) });
      }
      if (url.pathname === '/plus') {
        if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...may, 'Access-Control-Allow-Methods': 'GET, DELETE', 'Access-Control-Allow-Headers': 'Authorization', 'Access-Control-Max-Age': '86400' } });
        if (req.method !== 'GET' && req.method !== 'DELETE') return answer({ error: 'not that way' }, 405, may);
        const uid = await who((/^Bearer (.+)$/.exec(req.headers.get('Authorization') || '') || [])[1]); if (!uid) return answer({ error: 'who are you' }, 401, may);
        await table(env); const rows = (await env.DB.prepare('SELECT status, until, ending FROM plus WHERE uid = ?1 AND status IS NOT NULL').bind(uid).all()).results, now = best(rows);
        if (req.method === 'GET') return answer(now, 200, may);
        if (now.plus && !now.ending) return answer({ error: 'cancel first' }, 409, may); await env.DB.prepare('DELETE FROM plus WHERE uid = ?1').bind(uid).run(); return answer({ gone: true }, 200, may);
      }
      if (url.pathname === '/' && req.method === 'GET') { let store = false; try { await table(env); store = true; } catch (e) { /* no table yet */ } return answer({ what: 'Open World: who has Plus', store, stripe: !!env.STRIPE_SIGNING }); }
      return answer({ error: 'nothing here' }, 404);
    } catch (e) { console.error(String((e && e.stack) || e)); return answer({ error: 'not now' }, 500, may); } // Stripe asks again later
  },
};
