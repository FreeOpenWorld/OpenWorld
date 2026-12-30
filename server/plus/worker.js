/* Open World: who has Plus.

   The site is made of plain files and keeps no secret. But only Stripe knows who has paid, and it tells that to a server, not to a
   page. This file is that server: a Cloudflare Worker on the free plan, with two small tables (a D1 database).

   Plus is paid for once and stays. (A subscription, which begins, goes on and ends, is understood as well, should there ever be one.)

   POST /stripe    Stripe reports that somebody has paid, or that the money went back. Whatever is not signed with the secret that only
                   Stripe and this Worker share is refused.
   GET  /plus      the page asks for the one who is signed in there: { plus, since, until, ending, back }. Who that is, is read from the
                   pass that Google signed for this browser (a Firebase ID token), never from what the page says. So nobody can ask
                   about somebody else. until is null for what was paid once; back is when it was taken back, or null.
   DELETE /plus    whoever deletes the account at Open World is forgotten here too, once no subscription runs any more.
   POST /back      whoever bought takes the contract back, within the fourteen days that the law gives: { name, mail }. The answer says
                   when it arrived. The money itself goes back by the keeper's hand, in Stripe; Stripe then reports it here.
   GET  /back      what was taken back and is not paid back yet, for the keeper alone.
   GET  /          whether the table and the secret are there, for whoever sets this up. It names neither.

   What is kept: the number Stripe gave the payment, the number of the account at Open World, whether it is paid, and when. Of somebody
   who takes it back, the name and the e-mail address written into the form, until ninety days after the money went back. No postal
   address and no card: those stay with Stripe.

   What it needs, set in Cloudflare's own page (README.md beside this file):
     DB               the D1 database, as a binding
     STRIPE_SIGNING   the signing secret of the webhook, as a secret. Only the keeper ever sees it
     PAYMENT_LINK     the number of the payment link (plink_...). It is no secret. With it only what was bought through that link counts, whatever
                      was paid there: also less, or nothing, with a code that the keeper has given away. Without it a payment counts if it names
                      an account and is as large as the price: so a small gift through the other link gives nobody Plus */

const PROJECT = 'open-world-earth', SITES = ['https://freeopenworld.github.io'];
const KEYS = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
const GRACE = 3 * 86400, RUNS = ['active', 'trialing', 'past_due']; // a payment that fails is tried again by Stripe for some days; meanwhile nothing is taken away
const PRICE = 1000; // in cents: ten euros, all taxes in it. js/guide.js names the same price
const KEEPER = 'KbhGDa094jXLdFYQrUQIi7piZnD3', DAYS = 15 * 86400; // the keeper's account, as in firestore.rules. Fourteen days to take it back, and one more, because the last of them ends at midnight where the buyer lives
const enc = new TextEncoder(), dec = new TextDecoder(), UID = /^[A-Za-z0-9]{20,40}$/;

const TABLE = ['CREATE TABLE IF NOT EXISTS plus (sub TEXT PRIMARY KEY, uid TEXT, status TEXT, until INTEGER, ending INTEGER, at INTEGER)', 'CREATE INDEX IF NOT EXISTS plus_uid ON plus (uid)', 'CREATE TABLE IF NOT EXISTS back (sub TEXT PRIMARY KEY, uid TEXT, name TEXT, mail TEXT, at INTEGER, done INTEGER)'];
const made = new WeakSet(); let keys = { until: 0, list: [] };
const table = async env => { if (made.has(env.DB)) return; for (const q of TABLE) await env.DB.prepare(q).run(); await env.DB.prepare('DELETE FROM back WHERE done < ?1').bind(Math.floor(Date.now() / 1000) - 90 * 86400).run(); made.add(env.DB); };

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
const whose = (env, sub, uid) => env.DB.prepare('INSERT INTO plus (sub, uid) VALUES (?1, ?2) ON CONFLICT (sub) DO UPDATE SET uid = excluded.uid WHERE plus.uid IS NULL').bind(sub, uid).run();
const state = (env, sub, status, until, ending, at) => env.DB.prepare(`INSERT INTO plus (sub, status, until, ending, at) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT (sub) DO UPDATE SET status = excluded.status, until = excluded.until, ending = excluded.ending, at = excluded.at
    WHERE plus.at IS NULL OR excluded.at > plus.at OR (excluded.at = plus.at AND excluded.status IN ('active', 'trialing', 'canceled', 'refunded'))`).bind(sub, status, until, ending, at).run();
export async function heard(e, env) {
  const o = (e && e.data && e.data.object) || {}, id = v => (typeof v === 'string' ? v : v && typeof v.id === 'string' ? v.id : '');
  if (e.livemode !== true) return 'not live'; // what is tried out in Stripe's sandbox gives nobody anything here
  const at = (e.created || 0) * 10;
  /* somebody has paid. Some ways of paying take days: then the first report says that it is not paid yet, and another one comes when it is */
  if (e.type === 'checkout.session.completed' || e.type === 'checkout.session.async_payment_succeeded') {
    const uid = String(o.client_reference_id || ''), sub = id(o.subscription), ours = !!env.PAYMENT_LINK && id(o.payment_link) === env.PAYMENT_LINK; if (env.PAYMENT_LINK && !ours) return 'another link';
    if (o.mode === 'payment') { if (o.payment_status !== 'paid' && !(ours && o.payment_status === 'no_payment_required')) return 'not paid yet'; const pay = id(o.payment_intent) || (ours ? id(o) : ''); /* with a code for all of the price there is no payment, only the visit to the till */ if (!pay || (!ours && (o.currency !== 'eur' || !(o.amount_total >= PRICE)))) return 'not the price'; if (!UID.test(uid)) return 'nobody named'; await whose(env, pay, uid); await state(env, pay, 'paid', 0, 0, at + RANK.created); return 'paid'; }
    if (o.mode !== 'subscription' || !sub) return 'no subscription'; if (!UID.test(uid)) return 'nobody named'; await whose(env, sub, uid); return 'whose';
  }
  /* the money went back, all of it: by the keeper's hand, or because the bank of the buyer took it */
  if (e.type === 'charge.refunded' || e.type === 'charge.dispute.closed') { const pay = id(o.payment_intent); if (!pay || (e.type === 'charge.refunded' ? o.refunded !== true : o.status !== 'lost')) return 'not all of it';
    const known = (await env.DB.prepare('SELECT sub FROM plus WHERE sub = ?1').bind(pay).all()).results.length > 0; if (!known && (o.currency !== 'eur' || !(o.amount >= PRICE))) return 'not the price'; // a gift that was sent back
    await state(env, pay, 'refunded', 0, 0, at + RANK.deleted); await env.DB.prepare('UPDATE back SET done = ?2 WHERE sub = ?1 AND done IS NULL').bind(pay, e.created || 0).run(); return 'refunded'; }
  const m = /^customer\.subscription\.(created|updated|deleted)$/.exec(e.type || ''); if (!m || !o.id) return 'not for us';
  const ends = [o.current_period_end, ...((o.items && o.items.data) || []).map(i => i.current_period_end)].filter(Number.isFinite), until = ends.length ? Math.max(...ends) : 0, status = m[1] === 'deleted' ? 'canceled' : String(o.status || '');
  await state(env, o.id, status, until, o.cancel_at_period_end || o.cancel_at ? 1 : 0, at + RANK[m[1]]);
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
/* what was paid once counts for good; of several subscriptions of one account the one that lasts longest */
export const best = (rows, now = Date.now()) => { const t = now / 1000, once = rows.filter(r => r.status === 'paid').sort((a, b) => a.at - b.at)[0], l = rows.filter(r => RUNS.includes(r.status) && r.until + GRACE > t).sort((a, b) => a.ending - b.ending || b.until - a.until)[0];
  return once ? { plus: true, since: Math.floor(once.at / 10) * 1000, until: null, ending: false } : l ? { plus: true, since: null, until: l.until * 1000, ending: !!l.ending } : { plus: false, since: null, until: null, ending: false }; };
/* Whoever bought takes it back. It counts from the moment it arrives here; pressed twice, the first time counts */
const line = (s, n) => String(s || '').replace(/[\u0000-\u001f\u007f<>]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);
export async function takeBack(env, uid, j, now = Date.now()) {
  const t = Math.floor(now / 1000), name = line(j && j.name, 80), mail = line(j && j.mail, 120); if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return { status: 400, error: 'a name and an address' };
  const row = (await env.DB.prepare("SELECT sub, at FROM plus WHERE uid = ?1 AND status = 'paid' ORDER BY at DESC").bind(uid).all()).results[0]; if (!row) return { status: 404, error: 'nothing bought' }; if (Math.floor(row.at / 10) + DAYS < t) return { status: 409, error: 'too late' };
  await env.DB.prepare('INSERT INTO back (sub, uid, name, mail, at) VALUES (?1, ?2, ?3, ?4, ?5) ON CONFLICT (sub) DO NOTHING').bind(row.sub, uid, name, mail, t).run();
  const b = (await env.DB.prepare('SELECT at, name, mail FROM back WHERE sub = ?1').bind(row.sub).all()).results[0]; return { status: 200, back: b.at * 1000, bought: Math.floor(row.at / 10) * 1000, name: b.name, mail: b.mail };
}

const answer = (o, status = 200, more = {}) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...more } });
export default {
  async fetch(req, env) {
    const url = new URL(req.url), from = req.headers.get('Origin') || '', may = SITES.includes(from) ? { 'Access-Control-Allow-Origin': from, Vary: 'Origin' } : { Vary: 'Origin' };
    try {
      if (url.pathname === '/stripe' && req.method === 'POST') {
        if (+(req.headers.get('Content-Length') || 0) > 500000) return answer({ error: 'too long' }, 413); const body = await req.text(); if (!(await signed(body, req.headers.get('Stripe-Signature'), env.STRIPE_SIGNING))) return answer({ error: 'not signed' }, 400);
        await table(env); return answer({ heard: await heard(JSON.parse(body), env) });
      }
      if (url.pathname === '/plus' || url.pathname === '/back') {
        if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...may, 'Access-Control-Allow-Methods': 'GET, POST, DELETE', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Max-Age': '86400' } });
        const back = url.pathname === '/back'; if (req.method !== 'GET' && req.method !== (back ? 'POST' : 'DELETE')) return answer({ error: 'not that way' }, 405, may);
        const uid = await who((/^Bearer (.+)$/.exec(req.headers.get('Authorization') || '') || [])[1]); if (!uid) return answer({ error: 'who are you' }, 401, may);
        await table(env);
        if (back && req.method === 'POST') { const text = await req.text(); let j = null; try { j = text.length < 2000 ? JSON.parse(text) : null; } catch (e) { /* then nothing is in it */ } const { status, ...said } = await takeBack(env, uid, j); return answer(said, status, may); }
        if (back) return uid === KEEPER ? answer({ open: (await env.DB.prepare('SELECT sub, name, mail, at FROM back WHERE done IS NULL ORDER BY at').all()).results.map(b => ({ payment: b.sub, name: b.name, mail: b.mail, at: b.at * 1000 })) }, 200, may) : answer({ error: 'for the keeper' }, 403, may);
        const rows = (await env.DB.prepare('SELECT status, until, ending, at FROM plus WHERE uid = ?1 AND status IS NOT NULL').bind(uid).all()).results, now = best(rows);
        if (req.method === 'GET') { const b = now.since ? (await env.DB.prepare('SELECT at FROM back WHERE uid = ?1 AND done IS NULL').bind(uid).all()).results[0] : null; return answer({ ...now, back: b ? b.at * 1000 : null }, 200, may); }
        if (now.plus && now.until && !now.ending) return answer({ error: 'cancel first' }, 409, may); await env.DB.prepare('DELETE FROM plus WHERE uid = ?1').bind(uid).run(); return answer({ gone: true }, 200, may);
      }
      if (url.pathname === '/' && req.method === 'GET') { let store = false; try { await table(env); store = true; } catch (e) { /* no table yet */ } return answer({ what: 'Open World: who has Plus', store, stripe: !!env.STRIPE_SIGNING }); }
      return answer({ error: 'nothing here' }, 404);
    } catch (e) { console.error(String((e && e.stack) || e)); return answer({ error: 'not now' }, 500, may); } // Stripe asks again later
  },
};
