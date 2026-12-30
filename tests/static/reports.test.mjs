/* From a report on the site to an issue at GitHub: the small server (server/reports/worker.js) with a table in memory, and the job (take.mjs) against a
   made-up GitHub. Nothing here reaches Cloudflare or GitHub, and nobody in it exists. */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import { generateKeyPairSync, createSign } from 'node:crypto';
import worker, { clean, cover, picture, network, job } from '../../server/reports/worker.js';
import { run, issue, title, page, odd, same, alike, wrote, SERVER } from '../../server/reports/take.mjs';
import { d1 } from '../tools/d1.mjs';

const skip = d1 ? false : 'this Node has no SQLite';
const S = Math.floor(Date.now() / 1000), SITE = 'https://freeopenworld.github.io';
const world = () => ({ DB: d1() });
/* the pass of a run, signed with a key of our own that is handed out where the server looks for GitHub's */
const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 }), jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'k1' }, b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const RUN = { iss: 'https://token.actions.githubusercontent.com', aud: 'openworld-reports', repository: 'FreeOpenWorld/OpenWorld', ref: 'refs/heads/main', workflow_ref: 'FreeOpenWorld/OpenWorld/.github/workflows/reports.yml@refs/heads/main', event_name: 'schedule', iat: S - 5, nbf: S - 5, exp: S + 300 };
const pass = (more = {}, head = {}, key = privateKey) => { const h = b64({ alg: 'RS256', kid: 'k1', ...head }), c = b64({ ...RUN, ...more }); return `${h}.${c}.${createSign('RSA-SHA256').update(`${h}.${c}`).sign(key).toString('base64url')}`; };
globalThis.fetch = async u => { assert.equal(String(u), 'https://token.actions.githubusercontent.com/.well-known/jwks'); return new Response(JSON.stringify({ keys: [jwk] })); };
const call = (env, path, o = {}) => worker.fetch(new Request(SERVER + path, { ...o, headers: { ...(o.origin === null ? {} : { Origin: o.origin || SITE }), 'CF-Connecting-IP': o.ip || '203.0.113.7', ...(o.pass ? { Authorization: 'Bearer ' + o.pass } : {}) } }), env), read = async r => ({ status: r.status, may: r.headers.get('Access-Control-Allow-Origin'), ...(await r.json()) });
const send = async (env, r, o = {}) => read(await call(env, '/report', { method: 'POST', body: JSON.stringify(r), ...o }));
const JPEG = 'data:image/jpeg;base64,' + Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(600, 7), Buffer.from([0xff, 0xd9])]).toString('base64');
const R = { text: 'I pressed Walk along and was taken to a square. There was the sign of the person, but no person.', version: '2026-12-30d', spot: '50.10020,14.39540,2.5,185,2', device: 'Chrome 142, Android', screen: '390 x 844, touch', on: 'aerial, mesh', steps: ['-31 s  Something new', '-12 s  Walk along'], lang: 'en' };

test('a report comes in, from the site alone, and its sender can ask what became of it', { skip }, async () => {
  const env = world(), a = await send(env, R); assert.equal(a.status, 200); assert.match(a.id, /^[A-Za-z0-9]{22}$/); assert.equal(a.may, SITE); const s = await read(await call(env, '/report/' + a.id)); assert.deepEqual([s.status, s.state, s.issue], [200, 'waiting', null]); assert.ok(!('text' in s), 'nothing of what it says');
  assert.equal((await send(env, R, { origin: 'https://example.org' })).status, 403); assert.equal((await send(env, R, { origin: null })).status, 403); assert.equal((await read(await call(env, '/report/' + 'x'.repeat(22)))).status, 404); assert.equal((await read(await call(env, "/report/a'--"))).status, 404);
  for (const bad of ['', '[]', '{"text":""}', '{"text":"  a "}', '"x"', 'null']) assert.equal((await read(await call(env, '/report', { method: 'POST', body: bad }))).status, 400, bad); assert.equal((await read(await call(env, '/report', { method: 'POST', body: JSON.stringify({ text: 'x'.repeat(700000) }) }))).status, 413);
  const pre = await call(env, '/report', { method: 'OPTIONS' }); assert.equal(pre.status, 204); assert.equal(pre.headers.get('Access-Control-Allow-Methods'), 'POST');
});
test('only what belongs in a report is kept, and what looks private is covered', () => {
  const r = clean({ ...R, text: 'Write to anna.sample@example.org or +420 601 234 567.\r\n\r\n\r\n\r\nMy card 4111 1111 1111 1111\u202e, sk-abcdefghijklmnopqrstuvwx', name: 'Anna', steps: ['a'.repeat(400), '', 5], on: { a: 1 }, spot: "50.1,14.4'); DROP" });
  assert.deepEqual(Object.keys(r).sort(), ['device', 'lang', 'on', 'screen', 'steps', 'text', 'version']); assert.ok(!/anna|601|4111|sk-abc|\u202e/.test(r.text), r.text); assert.ok(!r.text.includes('\n\n\n')); assert.equal(r.steps[0].length, 120); assert.equal(r.steps.length, 2); assert.equal(clean(R).spot, R.spot);
  assert.equal(cover('It happened on 2026-12-30 at 15:44, at 50.10020, 14.39540, version 2026-12-30d, 1920 x 969.'), 'It happened on 2026-12-30 at 15:44, at 50.10020, 14.39540, version 2026-12-30d, 1920 x 969.', 'dates, spots and sizes are no telephone numbers');
});
test('a picture is a small JPEG and nothing else', () => {
  assert.equal(picture(JPEG).length, 606); for (const bad of [null, '', 'data:image/svg+xml;base64,PHN2Zz4=', 'data:image/jpeg;base64,' + Buffer.from('<script>'.repeat(100)).toString('base64'), JPEG.slice(0, -12), 'data:image/jpeg;base64,' + 'A'.repeat(900000), 'https://example.org/a.jpg', 5]) assert.equal(picture(bad), null);
});
test('nobody can flood it', { skip }, async () => {
  const env = world(); for (let i = 0; i < 6; i++) assert.equal((await send(env, R)).status, 200); assert.equal((await send(env, R)).status, 429); assert.equal((await send(env, R, { ip: '203.0.113.8' })).status, 200, 'somebody else still can');
  assert.equal(network('2001:db8:1:2:aaaa::1'), network('2001:db8:1:2:bbbb:cccc:dddd:1')); assert.notEqual(network('2001:db8:1:2::1'), network('2001:db8:1:3::1')); const v = env.DB.db.prepare('SELECT * FROM visits').all(); assert.ok(v.every(x => /^[0-9a-f]{32}$/.test(x.who)), 'no address is written down');
  const n = env.DB.db.prepare('SELECT COUNT(*) n FROM reports').get().n, trap = await send(env, { ...R, website: 'https://example.org' }, { ip: '203.0.113.9' }); assert.equal(trap.state, 'waiting'); assert.equal(env.DB.db.prepare('SELECT COUNT(*) n FROM reports').get().n, n, 'a program that fills in every field is left in its belief');
});
test('the job is known by the pass GitHub signed for this very run', { skip }, async () => {
  const env = world(), other = generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey; assert.equal(await job(pass()), true); assert.equal(await job(pass({ event_name: 'workflow_dispatch' })), true);
  for (const [t, why] of [['', 'none'], ['a.b.c', 'nonsense'], [pass({}, {}, other), 'signed by somebody else'], [pass({ repository: 'Somebody/OpenWorld' }), 'a copy of this repository'], [pass({ workflow_ref: 'FreeOpenWorld/OpenWorld/.github/workflows/other.yml@refs/heads/main' }), 'another workflow'], [pass({ ref: 'refs/heads/try', workflow_ref: RUN.workflow_ref.replace('main', 'try') }), 'another branch'], [pass({ event_name: 'pull_request' }), 'what somebody proposes'], [pass({ aud: 'something-else' }), 'for somebody else'], [pass({ iss: 'https://example.org' }), 'from somebody else'], [pass({ exp: S - 5 }), 'run out'], [pass({}, { alg: 'none' }), 'unsigned'], [pass().split('.').slice(0, 2).join('.') + '.', 'without its signature']])
    { assert.equal(await job(t), false, why); assert.equal((await read(await call(env, '/waiting', { pass: t }))).status, 401, why); assert.equal((await read(await call(env, '/done', { method: 'POST', body: '{}', pass: t }))).status, 401, why); }
});

/* a GitHub that keeps its issues in a list */
const github = () => { const g = { issues: [], comments: [], down: false }; g.get = env => async (u, o = {}) => { const p = String(u); if (p.startsWith(SERVER)) return g.silent ? Promise.reject(new Error('no line')) : worker.fetch(new Request(p, o), env); if (g.down) return new Response('{}', { status: 502 }); assert.match(p, /^https:\/\/api\.github\.com\/repos\/FreeOpenWorld\/OpenWorld\/issues/); assert.equal(o.headers.Authorization, 'Bearer gh-token'); const b = o.body ? JSON.parse(o.body) : null, c = /issues\/(\d+)\/comments$/.exec(p), one = /issues\/(\d+)$/.exec(p);
  if (c) { g.comments.push({ n: +c[1], ...b }); return new Response('{}', { status: 201 }); } if (o.method === 'POST') { const i = { number: g.issues.length + 1, state: 'open', state_reason: null, ...b }; g.issues.push(i); return new Response(JSON.stringify(i), { status: 201 }); } if (one) return new Response(JSON.stringify(g.issues[+one[1] - 1])); return new Response(JSON.stringify([...g.issues].reverse())); }; return g; };
const go = (g, env, more = {}) => { const said = []; return run({ token: 'gh-token', pass: pass(), get: g.get(env), log: t => said.push(t), ...more }).then(r => ({ ...r, said: said.join('\n') })); };
test('from the report to the issue, and back to whoever sent it', { skip }, async () => {
  const env = world(), g = github(), a = await send(env, { ...R, pic: JPEG }); assert.equal((await call(env, '/picture/' + env.DB.db.prepare('SELECT mark FROM reports').get().mark)).status, 404, 'no picture before there is an issue'); let r = await go(g, env); assert.deepEqual(r.made, [1]); assert.ok(!r.said.includes('Walk along'), 'the log is public'); const i = g.issues[0];
  assert.equal(i.title, 'I pressed Walk along and was taken to a square'); assert.deepEqual(i.labels, ['report', 'to try']); assert.ok(i.body.includes('https://freeopenworld.github.io/OpenWorld/#50.10020,14.39540,2.5,185,2')); assert.ok(i.body.includes('Something new')); assert.ok(!i.body.includes(a.id), 'the name its sender asks by is not given away'); assert.equal(wrote(i.body), R.text);
  const mark = /picture\/([0-9a-f]{32})\.jpg/.exec(i.body)[1], pic = await call(env, `/picture/${mark}.jpg`); assert.equal(pic.status, 200); assert.equal(pic.headers.get('Content-Type'), 'image/jpeg'); assert.match(pic.headers.get('Content-Security-Policy'), /sandbox/); assert.equal((await pic.arrayBuffer()).byteLength, 606); let s = await read(await call(env, '/report/' + a.id)); assert.deepEqual([s.state, s.issue], ['open', 1]);
  r = await go(g, env); assert.deepEqual(r.made, [], 'once is enough'); const b = await send(env, { ...R, text: 'Pressed walk along, taken to a square, the sign of a person was there but no person at all.' }); r = await go(g, env); assert.deepEqual([r.made, r.added], [[], 1]); assert.equal(g.comments[0].n, 1); assert.match(g.comments[0].body, /^\*\*Reported once more/);
  g.issues[0].labels = [{ name: 'report' }, { name: 'not seen' }]; r = await go(g, env); assert.deepEqual([r.tried, r.closed], [1, 0]); for (const x of [a, b]) { s = await read(await call(env, '/report/' + x.id)); assert.deepEqual([s.state, s.issue, s.why], ['open', 1, 'not seen']); } r = await go(g, env); assert.equal(r.tried, 0, 'told once');
  Object.assign(g.issues[0], { state: 'closed', state_reason: 'completed' }); r = await go(g, env); assert.equal(r.closed, 1); for (const x of [a, b]) { s = await read(await call(env, '/report/' + x.id)); assert.deepEqual([s.state, s.issue, s.why], ['closed', 1, 'mended']); }
});
test('advertising and letters without sense become no issue; a fault in few words does', { skip }, async () => {
  for (const t of ['Buy followers now https://example.org/a', 'https://example.org https://example.net https://example.com look at these', 'Best casino bonus http://example.org', 'aaaaaaaaaaaaaaaaaaaaaaa', 'bcdfghjklmnpqrst', '123']) assert.notEqual(odd({ text: t }), '', t); for (const t of ['Black screen', 'Es lädt nicht', 'Nejde to spustit', '画面が真っ暗です。', 'Broken at https://freeopenworld.github.io/OpenWorld/#50.1,14.4,200', 'The door of the library: I cannot get in!!!', 'see https://en.wikipedia.org/wiki/Prague for the right name of the castle']) assert.equal(odd({ text: t }), '', t);
  const env = world(), g = github(), a = await send(env, { ...R, text: 'Buy followers now https://example.org/a', steps: [] }); const r = await go(g, env); assert.deepEqual([r.made.length, r.aside], [0, 1]); assert.equal((await read(await call(env, '/report/' + a.id))).state, 'set aside');
});
test('what somebody writes calls nobody and breaks nothing at GitHub', () => {
  const bad = { ...R, mark: 'a'.repeat(32), at: 1798641840000, text: 'Hello @torvalds see #1\n```\n<img src=x> [press](https://example.org)\n````\n| a | b |', device: 'x` | @someone |', steps: ['``` @all'] }, i = issue(bad), out = i.body.replace(/(`{3,})text\n[\s\S]*?\n\1/g, '').replace(/(`+) .*? \1/g, '');
  assert.ok(!/@torvalds|@someone|@all|<img|\[press\]/.test(out), out); assert.ok(!/@\w/.test(i.title), i.title); assert.equal(wrote(i.body), bad.text, 'it can be read out again as it was'); assert.equal(title({ text: 'x '.repeat(200) }).length <= 81, true); assert.equal(title({ text: '' }), 'Something went wrong'); assert.ok(page(bad).startsWith('<!-- report ' + bad.mark));
});
test('alike is alike, and two different faults are two', () => {
  const o = t => ({ number: 1, title: t, body: issue({ ...R, text: t, mark: 'b'.repeat(32), at: 1798641840000 }).body }); assert.ok(same({ text: 'After Walk along I stand on a square, there is the sign of a person and no person' }, [o(R.text)])); assert.equal(same({ text: 'After Walk along the sound stops and the menu cannot be closed' }, [o(R.text)]), null); assert.equal(same({ text: 'Black screen' }, [o('Black screen on my phone')]), null, 'too few words to be sure'); assert.ok(alike('the menu cannot be closed on my phone', 'menu cannot be closed on a phone') > 0.5);
});
test('when somebody does not answer: quietly, and nothing is lost or made twice', { skip }, async () => {
  const env = world(), g = github(); await send(env, R); g.down = true; await assert.rejects(go(g, env)); assert.equal(g.issues.length, 0); g.down = false; const twice = g.get(env); let lost = true; const r = await run({ token: 'gh-token', pass: pass(), log: () => {}, get: async (u, o) => { if (lost && String(u).endsWith('/done')) { lost = false; return new Response('{}', { status: 500 }); } return twice(u, o); } }).catch(e => e); assert.ok(r instanceof Error); assert.equal(g.issues.length, 1); const again = await go(g, env); assert.deepEqual([again.made.length, g.issues.length, again.done.length], [0, 1, 1]);
  g.silent = true; assert.equal((await go(g, env, { now: new Date('2026-12-31T14:11:00Z') })).quiet, true); assert.equal((await go(g, env, { now: new Date('2026-12-31T06:11:00Z') })).quiet, false, 'once a day it is said');
});
test('nothing is kept too long', { skip }, async () => {
  const env = world(), g = github(); await send(env, R); await go(g, env); const db = env.DB.db; db.prepare("UPDATE reports SET state = 'closed', moved = ?").run(Date.now() - 91 * 86400000); await call(env, '/waiting', { pass: pass() }); assert.equal(db.prepare('SELECT COUNT(*) n FROM reports').get().n, 0); const old = () => { db.prepare('UPDATE visits SET at = ?').run(Date.now() - 2 * 86400000); db.prepare('UPDATE words SET day = day - 2').run(); }, count = t => db.prepare(`SELECT COUNT(*) n FROM ${t}`).get().n; old(); await send(env, R, { ip: '203.0.113.20' }); assert.deepEqual([count('visits'), count('words')], [1, 1]);
  old(); await call(env, '/waiting', { pass: pass() }); assert.deepEqual([count('visits'), count('words')], [0, 0], 'the word and the counters go too on days when nobody writes');
});
test('what is set aside keeps no picture', { skip }, async () => {
  const env = world(), g = github(); await send(env, { ...R, text: 'Buy followers now https://example.org/a', steps: [], pic: JPEG }); const row = () => env.DB.db.prepare('SELECT state, pic IS NOT NULL AS pic FROM reports').get(); assert.deepEqual({ ...row() }, { state: 'waiting', pic: 1 }); await go(g, env); assert.deepEqual({ ...row() }, { state: 'set aside', pic: 0 });
});
test('the workflow holds no secret, prints nothing somebody wrote, and may do little', () => {
  const y = fs.readFileSync(new URL('../../.github/workflows/reports.yml', import.meta.url), 'utf8'); assert.ok(!/secrets\./.test(y)); assert.ok(!/uses:/.test(y)); assert.match(y, /permissions:\n {2}contents: read\n {2}issues: write\n {2}id-token: write\n/); assert.ok(!/github\.event\./.test(y)); assert.match(y, /node server\/reports\/take\.mjs/); const w = fs.readFileSync(new URL('../../server/reports/worker.js', import.meta.url), 'utf8'), t = fs.readFileSync(new URL('../../server/reports/take.mjs', import.meta.url), 'utf8'); assert.ok(!/console\.log\([^)]*(?:text|body)/.test(w + t)); assert.ok(!/style=|npm |require\(/.test(t));
});
