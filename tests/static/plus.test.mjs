/* The small server that knows who has Plus (server/plus/worker.js), run here with a made-up secret, made-up people and a table in memory.
   Nothing of it reaches Stripe, Google or Cloudflare. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac, generateKeyPairSync, createSign } from 'node:crypto';
import worker, { signed, heard, who, best } from '../../server/plus/worker.js';

let DatabaseSync = null; try { ({ DatabaseSync } = await import('node:sqlite')); } catch (e) { /* Node before 22.13: what needs the table is left out */ } const skip = DatabaseSync ? false : 'this Node has no SQLite';

const SECRET = 'whsec_made_up_for_this_test', ANNA = 'AnnaAnnaAnnaAnnaAnnaAnna1234', BORIS = 'BorisBorisBorisBorisBoris123', NOW = Date.now(), S = Math.floor(NOW / 1000);
/* Cloudflare's D1, as far as the server uses it */
const d1 = () => { const db = new DatabaseSync(':memory:'), order = q => [...q.matchAll(/\?(\d)/g)].map(m => +m[1] - 1); return { db, prepare: q => { const plain = q.replace(/\?\d/g, '?'), at = order(q); let v = []; const o = { bind: (...a) => { v = a; return o; }, run: async () => { db.prepare(plain).run(...at.map(i => v[i])); return {}; }, all: async () => ({ results: db.prepare(plain).all(...at.map(i => v[i])) }) }; return o; } }; };
const world = () => ({ DB: d1(), STRIPE_SIGNING: SECRET });
const sign = (body, t = S, secret = SECRET) => `t=${t},v1=${createHmac('sha256', secret).update(`${t}.${body}`).digest('hex')},v0=${'0'.repeat(64)}`;
const send = (env, e, head) => { const body = JSON.stringify(e); return worker.fetch(new Request('https://plus.test/stripe', { method: 'POST', body, headers: { 'Stripe-Signature': head === undefined ? sign(body) : head } }), env); };
const bought = (sub, uid, more = {}) => ({ type: 'checkout.session.completed', livemode: true, created: S, data: { object: { mode: 'subscription', subscription: sub, client_reference_id: uid, payment_link: 'plink_1', ...more } } });
const state = (sub, kind, status, at = S, more = {}) => ({ type: 'customer.subscription.' + kind, livemode: true, created: at, data: { object: { id: sub, status, cancel_at_period_end: false, items: { data: [{ current_period_end: S + 30 * 86400 }] }, ...more } } });
/* Google's part: a key of our own, handed out where the server looks for Google's */
const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 }), jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'k1', alg: 'RS256', use: 'sig' }, b64 = o => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
const pass = (uid, more = {}, head = {}, key = privateKey) => { const h = b64({ alg: 'RS256', kid: 'k1', ...head }), c = b64({ iss: 'https://securetoken.google.com/open-world-earth', aud: 'open-world-earth', sub: uid, iat: S - 10, auth_time: S - 1000, exp: S + 3000, ...more }), s = createSign('RSA-SHA256').update(`${h}.${c}`).sign(key).toString('base64url'); return `${h}.${c}.${s}`; };
let asked = 0; globalThis.fetch = async u => { asked++; assert.match(String(u), /^https:\/\/www\.googleapis\.com\/service_accounts\/v1\/jwk\/securetoken@/); return new Response(JSON.stringify({ keys: [jwk] }), { headers: { 'Cache-Control': 'public, max-age=20000' } }); };
const ask = async (env, token, method = 'GET', origin = 'https://freeopenworld.github.io') => { const r = await worker.fetch(new Request('https://plus.test/plus', { method, headers: { Origin: origin, ...(token ? { Authorization: 'Bearer ' + token } : {}) } }), env); return { status: r.status, may: r.headers.get('Access-Control-Allow-Origin'), ...(await r.json()) }; };

test('only what Stripe signed is believed', async () => {
  const b = '{"a":1}'; assert.equal(await signed(b, sign(b), SECRET), true); assert.equal(await signed(b + ' ', sign(b), SECRET), false); assert.equal(await signed(b, sign(b, S, 'whsec_other'), SECRET), false); assert.equal(await signed(b, sign(b, S - 400), SECRET), false, 'an old report sent again'); assert.equal(await signed(b, '', SECRET), false); assert.equal(await signed(b, 't=1,v1=zz', SECRET), false); assert.equal(await signed(b, sign(b), undefined), false, 'as long as no secret is set, nothing is believed');
  if (skip) return; const env = world(); assert.equal((await send(env, bought('sub_1', ANNA), 'nonsense')).status, 400); assert.equal((await ask(env, pass(ANNA))).plus, false);
});
test('bought, renewed, ended', { skip }, async () => {
  const env = world(); assert.equal((await ask(env, pass(ANNA))).plus, false); assert.equal((await send(env, bought('sub_1', ANNA))).status, 200); assert.equal((await ask(env, pass(ANNA))).plus, false, 'whose it is is known, but not yet that it runs'); await send(env, state('sub_1', 'updated', 'active'));
  const a = await ask(env, pass(ANNA)); assert.deepEqual([a.status, a.plus, a.ending, a.until, a.may], [200, true, false, (S + 30 * 86400) * 1000, 'https://freeopenworld.github.io']); assert.equal((await ask(env, pass(BORIS))).plus, false, 'nobody else has it');
  await send(env, state('sub_1', 'updated', 'active', S + 5, { cancel_at_period_end: true })); assert.deepEqual([(await ask(env, pass(ANNA))).plus, (await ask(env, pass(ANNA))).ending], [true, true]); await send(env, state('sub_1', 'deleted', 'canceled', S + 9)); assert.equal((await ask(env, pass(ANNA))).plus, false);
});
test('reports in the wrong order, twice, and in the same second', { skip }, async () => {
  const env = world(); await send(env, state('sub_2', 'updated', 'active')); await send(env, state('sub_2', 'created', 'incomplete')); await send(env, bought('sub_2', BORIS)); await send(env, bought('sub_2', BORIS)); assert.equal((await ask(env, pass(BORIS))).plus, true); await send(env, state('sub_2', 'deleted', 'canceled', S + 60)); await send(env, state('sub_2', 'updated', 'active', S + 30)); assert.equal((await ask(env, pass(BORIS))).plus, false, 'what ended stays ended');
  await send(env, bought('sub_2', ANNA)); assert.equal(env.DB.db.prepare('SELECT uid FROM plus').get().uid, BORIS, 'a subscription never changes hands');
});
test('what gives nobody anything', { skip }, async () => {
  const env = world(); assert.equal(await heard({ ...bought('sub_3', ANNA), livemode: false }, env), 'not live'); assert.equal(await heard(bought('sub_3', 'x'), { ...env }), 'nobody named'); assert.equal(await heard(bought('sub_3', "a'; DROP TABLE plus; --"), env), 'nobody named'); assert.equal(await heard({ ...bought('', ANNA) }, env), 'no subscription'); assert.equal(await heard(bought('sub_3', ANNA, { mode: 'payment', subscription: null }), env), 'no subscription', 'a gift is no subscription'); assert.equal(await heard(bought('sub_3', ANNA, { payment_link: 'plink_2' }), { ...env, PAYMENT_LINK: 'plink_1' }), 'another link'); assert.equal(await heard({ type: 'charge.refunded', livemode: true, data: { object: {} } }, env), 'not for us'); assert.equal(await heard({}, env), 'not live');
});
test('a payment that fails: some days of patience, then it ends', () => {
  const r = (status, days, ending = 0) => ({ status, until: S + days * 86400, ending }); assert.equal(best([r('past_due', -1)]).plus, true); assert.equal(best([r('past_due', -4)]).plus, false); assert.equal(best([r('unpaid', 20)]).plus, false); assert.equal(best([r('incomplete', 20)]).plus, false); assert.equal(best([]).plus, false); assert.equal(best([r('active', 3, 1), r('active', 2)]).ending, false, 'the one that goes on counts before the one that ends');
});
test('who asks is read from Google’s pass, and from nothing else', { skip }, async () => {
  const env = world(), other = generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey; assert.equal(await who(pass(ANNA)), ANNA);
  for (const [t, why] of [['', 'none'], ['a.b.c', 'nonsense'], [pass(ANNA, {}, {}, other), 'signed by somebody else'], [pass(ANNA, { aud: 'another-project' }), 'for another site'], [pass(ANNA, { iss: 'https://example.org' }), 'from somebody else'], [pass(ANNA, { exp: S - 5 }), 'run out'], [pass(ANNA, { iat: S + 900 }), 'from the future'], [pass('../x'), 'a strange number'], [pass(ANNA, {}, { alg: 'none' }), 'unsigned'], [pass(ANNA, {}, { alg: 'HS256' }), 'another way of signing'], [pass(ANNA).split('.').slice(0, 2).join('.') + '.', 'without its signature']]) { assert.equal(await who(t), null, why); assert.equal((await ask(env, t)).status, 401, why); }
  const n = asked; for (let i = 0; i < 5; i++) await who(pass(ANNA, {}, { kid: 'made-up-' + i })); assert.ok(asked - n <= 1, 'made-up keys do not send the server to Google again and again');
  assert.equal((await ask(env, pass(ANNA), 'GET', 'https://example.org')).may, null, 'another website may not read the answer');
});
test('forgotten with the account, but not while it is being paid for', { skip }, async () => {
  const env = world(); await send(env, bought('sub_4', ANNA)); await send(env, state('sub_4', 'updated', 'active')); assert.equal((await ask(env, pass(ANNA), 'DELETE')).status, 409); await send(env, state('sub_4', 'updated', 'active', S + 4, { cancel_at_period_end: true })); assert.equal((await ask(env, pass(ANNA), 'DELETE')).gone, true); assert.equal(env.DB.db.prepare('SELECT COUNT(*) n FROM plus').get().n, 0);
});
test('it says whether it is set up, and gives away nothing', { skip }, async () => {
  const get = async env => (await worker.fetch(new Request('https://plus.test/'), env)).text(); assert.deepEqual(JSON.parse(await get(world())), { what: 'Open World: who has Plus', store: true, stripe: true }); assert.ok(!(await get(world())).includes(SECRET)); assert.equal((await worker.fetch(new Request('https://plus.test/anything'), world())).status, 404); assert.equal((await worker.fetch(new Request('https://plus.test/stripe'), world())).status, 404, 'only by POST');
});
