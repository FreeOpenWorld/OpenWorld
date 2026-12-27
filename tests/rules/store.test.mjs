/* The rules of the store for files on Google's own emulator of the Realtime Database: the same questions as
   tests/static/store.test.mjs asks in JavaScript, here with the real thing answering. Started by rules/run.sh. */
import { test, describe, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { CASES } from './store.matrix.mjs';
const HOST = process.env.STORE_EMULATOR_HOST; if (!HOST) throw new Error('Start this through rules/run.sh');
const rules = fs.readFileSync(new URL('../../store.rules.json', import.meta.url), 'utf8'), b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
/* somebody who does not exist: the emulator takes a token without a signature */
const token = uid => { const t = Math.floor(Date.now() / 1000); return `${b64({ alg: 'none', kid: 'fakekid', type: 'JWT' })}.${b64({ sub: uid, user_id: uid, iat: t, exp: t + 3600, auth_time: t, iss: 'https://securetoken.google.com/demo-openworld', aud: 'demo-openworld', firebase: { sign_in_provider: 'google.com', identities: {} } })}.`; };
const url = (path, ns, uid) => `http://${HOST}/${path}.json?ns=${ns}` + (uid ? '&auth=' + encodeURIComponent(token(uid)) : ''), owner = { Authorization: 'Bearer owner', 'Content-Type': 'application/json' };
describe('the store for files, on the emulator', () => {
  let n = 0;
  before(async () => { const r = await fetch(`http://${HOST}/.settings/rules.json?ns=demo-check`, { method: 'PUT', headers: owner, body: rules }); assert.equal(r.status, 200, 'the emulator does not take the rules: ' + (await r.text())); });
  for (const [what, seed, ask, right] of CASES) test(`${right ? 'allowed' : 'refused'}: ${what}`, async () => {
    const ns = 'demo-store-' + ++n; let r = await fetch(`http://${HOST}/.settings/rules.json?ns=${ns}`, { method: 'PUT', headers: owner, body: rules }); assert.equal(r.status, 200); r = await fetch(url('', ns).replace('/.json', '/.json'), { method: 'PUT', headers: owner, body: JSON.stringify(seed) }); assert.equal(r.status, 200, 'the seed was not taken');
    const yes = async q => { if (q.ok) return true; const t = await q.text(); assert.match(t, /ermission denied/, `refused for another reason: ${q.status} ${t}`); return false; };
    const got = await ask({ read: async (p, who) => yes(await fetch(url(p, ns, who))), patch: async (u, who) => yes(await fetch(url('', ns, who), { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(u) })) });
    assert.equal(got, right); });
});
