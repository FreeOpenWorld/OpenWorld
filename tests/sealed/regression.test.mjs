/* Open World run for real, in a browser that can reach nothing but stand-ins.

   What is tested is a copy of this repository's own files with a demo Firebase project (make-local.sh). Chrome is
   started so that every host name leads to the stand-in in world.mjs: the page cannot reach the live site, the real
   database, Google, OpenRouter or any map service, and every request it makes is on record. The people are made up.

   Each test is one thing the security review of 26 December 2026 found wrong and that must stay mended. The stand-in
   database follows a JavaScript reading of the rules; it shows what the page does, not what the real database
   enforces. That is the job of tests/rules. */
import { test, describe, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { lab, enter, sleep, signIn, signOut, closeGuide, leaveNote, chooseFiles, weaveIn, say, shelfOf, storage, csp, ORIGIN, KEEPER } from './lab.mjs';

const FX = n => path.resolve(import.meta.dirname, 'fixtures', n), now = Date.now();
const ALICE = { uid: 'synthetic-alice', name: 'Alice Example' }, BOB = { uid: 'synthetic-bob', name: 'Bob Sample' }, KEEP = { uid: KEEPER, name: 'Keeper Synthetic' };
let L;
const T = { timeout: 420000 };   // one test may start several browsers
const outside = t0 => L.world.since(t0).filter(e => e.host !== 'openworld.test');
const visit = async (url, opt) => { const v = await L.visitor(opt), p = await v.open(url); return { v, p }; };
const inWorld = async (user, url) => { const { v, p } = await visit(url); await enter(p); await sleep(4000); if (user) { await signIn(p, user); await closeGuide(p); } return { v, p }; };
const notes = (owner, by, id = owner.uid + 'NOTES', more = {}) => L.world.db.set('weaves/' + id, { owner: owner.uid, by, kind: 'marks', ref: '', name: 'Notes I left', public: true, home: { lat: 12.3, lon: 23.4, name: 'Testville' }, at: now - 9000, items: [{ id: 'n1', text: `${by}'s synthetic note`, lat: 12.3001, lon: 23.4001, at: new Date(now).toISOString() }], ...more });
const feed = (owner, by, id, more = {}) => L.world.db.set('weaves/' + id, { owner: owner.uid, by, kind: 'feed', ref: 'https://feeds.example/a.json', name: 'A synthetic feed', public: true, home: { lat: 12.3, lon: 23.4, name: 'Testville' }, at: now - 8000, ...more });

before(async () => { L = await lab(); const seal = await L.sealed(); for (const [h, a] of Object.entries(seal)) assert.match(a, /^(200|404) /, `${h} was not answered by the stand-in: ${a}`); }, { timeout: 120000 });
after(async () => { if (L) await L.close(); });
beforeEach(() => { L.world.clean(); L.world.db.clear(); const s = L.world.state; s.fail = null; s.capped = true; s.countTime.clear(); s.station = null; s.houses = []; s.osm = []; s.down.clear(); s.feeds.clear(); s.ai.calls.length = 0; s.github = { branches: {}, elsewhere: [] }; s.feeds.set('feeds.example/a.json', { body: { items: [{ id: 'f1', title: 'R&D "report" <draft>', content_text: 'A synthetic feed item', image: 'https://images.example/missing.jpg', url: 'https://links.example/one' }, { id: 'f2', title: 'Second', content_text: 'Another', url: 'javascript:void(0)' }] } }); });

describe('a visitor who only looks around', () => {
  test('the page keeps to its own safety line, and fetches no code of Google\'s', T, async () => { const t0 = Date.now(), { v, p } = await visit(); await enter(p); await sleep(15000);
    assert.deepEqual(await csp(p), []); assert.deepEqual(p.errors.filter(e => !/status of 404/.test(e)), []);
    const hosts = [...new Set(outside(t0).map(e => e.host))]; for (const h of ['www.gstatic.com', 'apis.google.com', 'identitytoolkit.googleapis.com']) assert.ok(!hosts.includes(h), h + ' was asked');
    assert.equal(outside(t0).filter(e => e.host === 'firestore.googleapis.com').length, 1, 'one plain question for the public shelf');
    const st = await storage(p); assert.equal(st.cookie, ''); assert.deepEqual(Object.keys(st.localStorage).sort(), ['openworld.met', 'openworld.near']); await v.close(); });
  test('a listing kept by volunteers cannot plant a link that is not a web address', T, async () => { for (const [home, want] of [['javascript:void(0)', null], ['data:text/plain,benign-marker', null], ['https://radio.example/home', 'https://radio.example/home']]) {
      L.world.state.station = { stationuuid: 'synthetic-station', geo_lat: 12.3001, geo_long: 23.4001, url_resolved: 'https://radio.example/stream.mp3', name: 'Radio Synthetic & <Friends>', tags: 'test', country: 'Testland', state: '', language: '', codec: 'MP3', bitrate: 64, homepage: home, hls: 0 };
      const { v, p } = await inWorld(null), r = await p.evaluate(async () => { const made = [], make = OW.pins.make; OW.pins.make = o => { const s = make(o), set = s.set.bind(s); s.set = l => { made.push(...l); return set(l); }; return s; }; await OW.layers.turnOn('radio'); for (let k = 0; k < 40 && !made.length; k++) await new Promise(r => setTimeout(r, 500)); OW.pins.make = make; OW.ui.card(made[0].card(), null); OW.sound.stop(); const a = [...document.querySelectorAll('#cardin a')].find(x => /Station website/.test(x.textContent)); return { title: document.querySelector('#cardin h2').textContent, href: a ? a.getAttribute('href') : null, rel: a ? a.rel : null }; });
      assert.equal(r.title, 'Radio Synthetic & <Friends>'); assert.equal(r.href, want, home); if (want) assert.equal(r.rel, 'noopener noreferrer'); await v.close(); } });
  test('one entry on the public shelf that cannot be read does not hide the others', T, async () => { for (const odd of [{ kind: 'constructor', ref: 'x' }, { kind: '__proto__', ref: 'x' }, { kind: 'feed', ref: 'https://feeds.example:99999/a.json' }]) { L.world.db.clear(); notes(BOB, 'Bob Sample'); feed(BOB, 'Bob Sample', 'GOODFEED'); L.world.db.set('weaves/ODD', { owner: 'synthetic-mallory', by: 'Someone', name: 'An odd entry', public: true, home: {}, at: 0, ...odd });
      const { v, p } = await inWorld(null); await sleep(3000); const r = await p.evaluate(() => ({ listed: OW.layers.list.filter(d => d.group === 'streams' && !d.own && d.id !== 'butterfly' && d.id !== 'left').map(d => d.name), notes: OW.layers.running.get('left').things ? OW.layers.running.get('left').things().length : 0 }));
      assert.deepEqual(r.listed, ['A synthetic feed'], odd.kind + ' ' + odd.ref); assert.equal(r.notes, 1); await v.close(); } });
  test('what somebody else wrote is shown as written, a picture that is gone leaves no hole, an odd link no link', T, async () => { notes(ALICE, 'Alice <i>Example</i>', 'ANOTES', { items: [{ id: 'n1', text: 'Tom & "Jerry" <b>bold</b> \'quoted\'', lat: 12.3001, lon: 23.4001, at: new Date(now).toISOString(), link: 'javascript:void(0)' }] }); feed(ALICE, 'Alice Example', 'AFEED');
    const { v, p } = await inWorld(null); await sleep(2500); const r = await p.evaluate(async () => { const out = {}, n = OW.layers.running.get('left').things()[0]; OW.ui.card(n.card(), null); await new Promise(q => setTimeout(q, 800)); const b = document.querySelector('#cardin'); out.note = { title: b.querySelector('h2').textContent, sub: b.querySelector('.sub').textContent, marked: b.querySelectorAll('h2 b, .sub i').length, link: !!b.querySelector('a[target]') };
      await OW.layers.turnOn('wAFEED'); for (let k = 0; k < 30; k++) { await new Promise(q => setTimeout(q, 400)); const on = OW.layers.running.get('wAFEED'); if (on && on.things && on.things().length) break; } out.feed = []; for (const t of OW.layers.running.get('wAFEED').things()) { OW.ui.card(t.card(), null); await new Promise(q => setTimeout(q, 1800)); const c = document.querySelector('#cardin'), a = c.querySelector('a[target]'); out.feed.push({ title: c.querySelector('h2').textContent, link: a ? a.getAttribute('href') : null, pic: !!c.querySelector('.pic') }); } return out; });
    assert.deepEqual(r.note, { title: 'Tom & "Jerry" <b>bold</b> \'quoted\'', sub: `Alice <i>Example</i>, ${new Date(now).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`, marked: 0, link: false });
    assert.deepEqual(r.feed, [{ title: 'R&D "report" <draft>', link: 'https://links.example/one', pic: false }, { title: 'Second', link: null, pic: false }]); await v.close(); });
  test('inside another website\'s frame the world does not start; inside a frame of its own it does', T, async () => { L.world.state.feeds.set('other.example/frame.html', { type: 'text/html', body: '<!doctype html><title>another site</title><iframe src="https://openworld.test/" width="900" height="600"></iframe>' });
    { const { v, p } = await visit('https://other.example/frame.html'); await sleep(8000); const f = p.frames().find(x => x.url().startsWith(ORIGIN)), r = await f.evaluate(() => ({ says: document.body.innerText, started: !!(window.OW && window.OW.world), engine: typeof THREE !== 'undefined' })); assert.match(r.says, /does not run inside another website/); assert.equal(r.started, false); assert.equal(r.engine, false); await v.close(); }
    { const { v, p } = await visit(ORIGIN + '/licences/earcut-ISC.txt'); await p.evaluate(() => { const f = document.createElement('iframe'); f.src = '/'; f.width = 390; f.height = 700; document.body.append(f); }); await sleep(12000); const f = p.frames().find(x => x !== p.mainFrame()); assert.equal(await f.evaluate(() => !!(window.OW && window.OW.world && OW.world.started)), true); await v.close(); } });
  test('the loader for test builds opens a branch of this repository and nothing else, and runs at an address of its own', T, async () => { const TESTS = 'https://ranaji10.github.io/openworld-test/', HEAD = 'a'.repeat(40), FORK = 'b'.repeat(40); L.world.state.github = { branches: { 'try-me': HEAD }, elsewhere: [FORK] };
    for (const b of ['x/../../attacker/repo@main', 'x/../../../npm/some-package@1.0.0', FORK, 'no-such-branch']) { const t0 = Date.now(), { v, p } = await visit(TESTS + '?b=' + encodeURIComponent(b)); await sleep(3000); assert.deepEqual(L.world.since(t0).filter(e => e.host === 'cdn.jsdelivr.net').map(e => e.path), [], b); assert.equal(await p.evaluate(() => !!(window.OW && window.OW.world)), false); await v.close(); }
    { /* the site's own dev.html runs no build any more: it sends the branch on to the test address */ const { v, p } = await visit(ORIGIN + '/dev.html?b=try-me'); await sleep(4000); assert.equal(new URL(p.url()).origin + new URL(p.url()).pathname, TESTS); assert.equal(new URL(p.url()).searchParams.get('b'), 'try-me'); await v.close(); }
    { const { v, p } = await visit(ORIGIN + '/dev.html?b=' + encodeURIComponent('x/../../attacker/repo@main')); await sleep(4000); assert.equal(p.url(), TESTS); await v.close(); }
    const t0 = Date.now(), { v, p } = await visit(TESTS + '?b=try-me'); await enter(p); await sleep(5000); assert.equal(new URL(p.url()).origin, 'https://ranaji10.github.io');
    assert.deepEqual(await csp(p), []); for (const e of L.world.since(t0).filter(x => x.host === 'cdn.jsdelivr.net')) assert.ok(e.path.startsWith(`/gh/FreeOpenWorld/OpenWorld@${HEAD}/`), e.path); assert.equal(await p.evaluate(() => /cdn\.jsdelivr\.net\/gh\/FreeOpenWorld\/OpenWorld@a{40}\//.test(document.querySelector('meta[http-equiv="Content-Security-Policy"]').content)), true); await v.close(); });
});

describe('things made from words', () => {
  test('a picture named by its address hangs on a board; one that does not arrive leaves the board plain; every shape builds', T, async () => {
    L.world.state.feeds.set('pictures.example/one.png', { type: 'image/png', body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAQAAAADCAIAAAA7ljmRAAAAEElEQVR4nGM4EaABRww4OQAsNg8BoqhHXQAAAABJRU5ErkJggg==', 'base64') }); /* a real picture, four dots by three */
    const { v, p } = await inWorld(null); const r = await p.evaluate(async () => { const M = OW.make, plan = M.compose('a tower with https://pictures.example/one.png and https://pictures.example/missing.jpg'), buf = await M.glb(plan), dv = new DataView(buf), j = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 20, dv.getUint32(12, true)))), made = await OW.model.build(buf);
      const all = await OW.model.build(M.build({ parts: M.SHAPES.map((shape, k) => ({ shape, at: [(k % 5) * 4, 0, Math.floor(k / 5) * 4], size: [2, 3, 1], color: '#888888' })) }));
      return { named: M.pictures(plan).length, boards: plan.parts.filter(q => q.shape === 'panel').length, images: (j.images || []).length, textured: [...made.texs.values()].filter(Boolean).length, shapes: M.SHAPES.length, built: all.group.children.length > 0 }; });
    assert.deepEqual(r, { named: 2, boards: 2, images: 1, textured: 1, shapes: 20, built: true }); assert.deepEqual(await csp(p), []); await v.close(); });
});

describe('how many things one account may keep', () => {
  const count = u => (L.world.db.get('counts/' + u.uid) || {}).n, things = u => shelfOf(L.world).filter(d => d.owner === u.uid && d.kind !== 'self').length;
  test('a thing is counted when it is made and when it is taken out; a full shelf says so and keeps nothing more', T, async () => { const { v, p } = await inWorld(BOB);
    assert.equal(await leaveNote(p, 'A first synthetic note', 'me'), 'kept'); await sleep(800); assert.equal(things(BOB), 1); assert.equal(count(BOB), 1);
    assert.deepEqual(await p.evaluate(() => OW.me.db.room()), { n: 1, cap: 150 });
    /* a second thing, straight through the door the page uses */
    assert.equal(await p.evaluate(async () => { const id = OW.me.newId(); await OW.me.db.put(id, { owner: OW.me.user.uid, by: '', kind: 'feed', ref: 'https://feeds.example/a.json', name: 'A second thing', public: false, home: { lat: 1, lon: 2 }, at: Date.now() }); await OW.me.db.put(id, { owner: OW.me.user.uid, by: '', kind: 'feed', ref: 'https://feeds.example/a.json', name: 'Renamed', public: false, home: { lat: 1, lon: 2 }, at: Date.now() }); await OW.me.db.drop(id); return 'made, changed, gone'; }), 'made, changed, gone'); assert.equal(count(BOB), 1); assert.equal(things(BOB), 1);
    /* the shelf is full: the page refuses before the database has to, and says why */
    L.world.db.set('counts/' + BOB.uid, { n: 150, last: 'x' });
    assert.match(await p.evaluate(async () => { try { await OW.me.db.put(OW.me.newId(), { owner: OW.me.user.uid, by: '', kind: 'feed', ref: '', name: 'One too many', public: false, home: {}, at: Date.now() }); return 'kept'; } catch (e) { return e.message + ' | ' + document.querySelector('#hint').textContent; } }), /^full \|.*150 things/); assert.equal(things(BOB), 1);
    /* and the database refuses whoever leaves the count out */
    assert.equal(await p.evaluate(async () => { const t = await OW.me.token(), r = await fetch(`https://firestore.googleapis.com/v1/projects/demo-openworld/databases/(default)/documents/weaves/sneaked?key=x`, { method: 'PATCH', headers: { Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: JSON.stringify({ fields: { owner: { stringValue: OW.me.user.uid }, by: { stringValue: '' }, kind: { stringValue: 'feed' }, ref: { stringValue: '' }, name: { stringValue: 'Not counted' }, public: { booleanValue: false }, home: { mapValue: { fields: {} } }, at: { integerValue: String(Date.now()) } } }) }); return r.status; }), 403);
    await v.close(); });
  test('deleting the account takes every thing out, counted or from before the count, and the count with them', T, async () => { notes(BOB, 'Bob Sample'); const { v, p } = await inWorld(BOB);
    await p.evaluate(async () => { for (let k = 0; k < 3; k++) await OW.me.db.put(OW.me.newId(), { owner: OW.me.user.uid, by: '', kind: 'feed', ref: 'https://feeds.example/a.json', name: 'Thing ' + k, public: false, home: {}, at: Date.now() }); }); assert.equal(count(BOB), 3); assert.equal(things(BOB), 4);
    await p.evaluate(async () => { for (const s of await OW.me.db.mine()) await OW.me.db.drop(s.id); await OW.me.db.uncount(); }); assert.equal(shelfOf(L.world).filter(d => d.owner === BOB.uid).length, 0); assert.equal(L.world.db.has('counts/' + BOB.uid), false);
    await v.close(); });
  test('with the rules from before the cap the page keeps things as it always did', T, async () => { L.world.state.capped = false; const { v, p } = await inWorld(BOB);
    assert.equal(await leaveNote(p, 'A synthetic note before the cap', 'me'), 'kept'); await sleep(800); assert.equal(things(BOB), 1); assert.equal(count(BOB), undefined);
    assert.equal(await p.evaluate(() => OW.me.db.room()), null);
    await p.evaluate(async () => { for (const s of await OW.me.db.mine()) await OW.me.db.drop(s.id); }); assert.equal(things(BOB), 0); await v.close(); });
});

describe('files from the device, and two accounts on one browser', () => {
  test('a file is sent nowhere; a picture it names elsewhere is not fetched; the next account sees none of it', T, async () => { const { v, p } = await inWorld(ALICE);
    assert.equal(await leaveNote(p, 'A private synthetic note', 'me'), 'kept');
    for (const [file, names] of [['synthetic-photo.jpg', ['synthetic-photo']], ['synthetic-note.txt', ['synthetic-note', 'never left']], ['synthetic-model.glb', ['synthetic-model']], ['synthetic-table.csv', ['synthetic-table']]]) { const t0 = Date.now(); assert.equal(await chooseFiles(p, [FX(file)]), 'kept', file); await sleep(5000); assert.deepEqual(outside(t0).filter(e => e.bytes > 0 || names.some(n => (e.path + e.query + e.body).includes(n))).map(e => e.host + e.path), [], file + ' left the browser'); assert.equal(outside(t0).filter(e => e.host === 'tracker.example').length, 0, 'a picture named inside the model was fetched'); }
    await p.evaluate(() => { OW.weave.signAs('Alice the Synthetic'); for (const [id, on] of OW.layers.running) { const d = OW.layers.byId.get(id); if (d && d.kind === 'marks' && d.own && on.things && on.things()[0]) OW.ui.card(on.things()[0].card(), null); } OW.profile.open('letters'); }); await sleep(1500);
    await signOut(p);
    assert.deepEqual(await p.evaluate(() => ({ card: document.querySelector('#card').hidden, profile: document.querySelector('#profIn').textContent, own: OW.layers.list.filter(d => d.own).length })), { card: true, profile: '', own: 0 }, 'something of the account stayed in view after signing out');
    await signIn(p, BOB); await closeGuide(p); await sleep(1500);
    assert.deepEqual(await p.evaluate(() => ({ things: OW.weave.own().length, name: OW.weave.byName() })), { things: 0, name: 'Bob Sample' });
    assert.equal(await leaveNote(p, 'A synthetic note by Bob', 'all'), 'kept'); await sleep(800); assert.deepEqual(shelfOf(L.world).filter(d => d.owner === BOB.uid && d.kind === 'marks').map(d => d.by), ['Bob Sample']);
    await signOut(p); await signIn(p, ALICE); await closeGuide(p); await sleep(1500);
    assert.deepEqual(await p.evaluate(() => ({ kept: OW.weave.own().filter(c => !c.shelf).length, name: OW.weave.byName() })), { kept: 4, name: 'Alice the Synthetic' }); await v.close(); });
});

describe('what people say to each other', () => {
  test('words said in public carry no piece of the thing; a letter and a report do', T, async () => { notes(ALICE, 'Alice Example', 'ANOTES'); const ref = { weave: 'ANOTES', owner: ALICE.uid, by: 'Alice Example', about: 'ANOTES/n1', title: 'Alice Example\'s synthetic note', lat: 12.3001, lon: 23.4001 };
    const { v, p } = await inWorld(BOB); assert.equal(await say(p, ref, 'said in public', 'open'), 'sent'); await sleep(16000); assert.equal(await say(p, ref, 'a letter', 'letter'), 'sent'); assert.equal(await say(p, ref, 'a report', 'keeper'), 'sent');
    const stored = [...L.world.db].filter(([k]) => /^(words|reports)\//.test(k)).map(([k, d]) => [k.startsWith('reports') ? 'report' : d.open ? 'public' : 'letter', d.title, 'lat' in d]);
    assert.deepEqual(stored.sort(), [['letter', 'Alice Example\'s synthetic note', true], ['public', '', false], ['report', 'Alice Example\'s synthetic note', true]]);
    await p.evaluate(() => OW.profile.open('letters')); await sleep(2500); assert.match(await p.evaluate(() => document.querySelector('#profIn').innerText), /About “Alice Example's synthetic note”/); await v.close(); });
  test('the keeper\'s request reaches the entry it was meant for, whatever that entry is called', T, async () => { feed(BOB, 'Bob Sample', 'VICTIMDOC'); feed({ uid: 'synthetic-mallory' }, 'Someone', 'VICTIMDOC?x=', { name: 'An entry reported to the keeper' });
    const { v, p } = await inWorld(KEEP); await sleep(1500); const t0 = Date.now(); await p.evaluate(() => OW.talk.unshelve('VICTIMDOC?x='));
    assert.equal(L.world.since(t0).filter(e => e.method === 'PATCH').pop().path.split('/documents')[1], '/weaves/VICTIMDOC%3Fx%3D'); assert.equal(L.world.db.get('weaves/VICTIMDOC').public, true, 'another person\'s stream was taken off the shelf'); assert.equal(L.world.db.get('weaves/VICTIMDOC?x=').public, false); await v.close(); });
});

describe('an AI of the visitor\'s own', () => {
  test('its answer cannot make a private thing public, its key is kept in this browser for the account that connected it and for nobody else, and it is sent only what was typed', T, async () => { const { v, p } = await inWorld(ALICE);
    const nav = p.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 20000 }).catch(() => null); await p.evaluate(() => { OW.ai.connect(); }).catch(() => null); await nav; assert.equal(new URL(p.url()).host, 'openrouter.ai'); assert.equal(new URL(p.url()).searchParams.get('code_challenge_method'), 'S256');
    await p.goto(ORIGIN + '/?code=synthetic-code', { waitUntil: 'domcontentloaded' }); await enter(p); await sleep(4000);
    assert.equal(await p.evaluate(() => location.search), ''); assert.equal(await p.evaluate(() => OW.ai.ready()), true); assert.equal(await p.evaluate(() => 'key' in OW.ai), false, 'the key can be read off the page by name'); assert.equal(await p.evaluate(() => (JSON.parse(localStorage.getItem('openworld.ai.key')) || {}).of), ALICE.uid, 'the key is not kept for the account that connected it');
    L.world.state.ai.content = 'Sure! {"form":"boards","where":"here","vis":"all","delete":true}';
    const r = await weaveIn(p, 'feed', 'https://feeds.example/a.json', { vis: 'me', wish: 'make it look splendid for my friends' }); assert.equal(r.result, 'kept'); assert.equal(r.radioAtSubmit, 'me'); await sleep(1000);
    const call = L.world.state.ai.calls.pop(), doc = shelfOf(L.world).find(d => d.kind === 'feed'); assert.equal(call.body.messages[1].content, 'make it look splendid for my friends'); assert.ok(!/feeds\.example|synthetic-alice|Alice/.test(JSON.stringify(call.body)));
    assert.equal(doc.public, false, 'the AI\'s answer published a private stream'); assert.equal(doc.home.form, 'boards');
    /* connecting once is enough: after a reload the same account still has its AI. Since 26 December 2026 the key is kept in the browser on purpose; before, it lived in the page's memory and every reload asked the visitor to connect again */
    await p.reload({ waitUntil: 'domcontentloaded' }); await enter(p); await p.waitForFunction(() => OW.me.user, { timeout: 15000 }); assert.equal(await p.evaluate(() => OW.ai.ready()), true, 'the connection was lost with the page');
    /* another account on the same browser cannot use it, and it is still there when its owner comes back */
    await signOut(p); assert.equal(await p.evaluate(() => OW.ai.ready()), false, 'kept for an account, it must not work once that account has signed out'); await signIn(p, BOB); await closeGuide(p); assert.equal(await p.evaluate(() => OW.ai.ready()), false, 'a second account can use the first one\'s AI'); await signOut(p); await signIn(p, ALICE); await closeGuide(p); assert.equal(await p.evaluate(() => OW.ai.ready()), true);
    /* disconnecting forgets it in this browser */
    assert.equal(await p.evaluate(() => { OW.ai.forget(); return OW.ai.ready(); }), false); assert.equal(JSON.stringify(await storage(p)).includes('sk-or-'), false, 'disconnecting left the key in the browser'); await v.close(); });
});

describe('leaving for good', () => {
  const seed = (A, name, extra = 0) => { const db = L.world.db; notes({ uid: A }, name, A + 'NOTES'); notes(BOB, 'Bob Sample', 'BOBNOTES');
    db.set(`weaves/${A}-self`, { owner: A, by: '', kind: 'self', ref: '{"guided":1}', name: 'me', public: false, home: {}, at: now }); db.set(`weaves/${A}OLD`, { owner: A, by: name, kind: 'legacy', ref: 'x', name: 'An entry this version cannot read', public: true, home: {}, at: now });
    const w = (id, d) => db.set('words/' + id, { weave: A + 'NOTES', about: A + 'NOTES/n1', title: '', by: 'x', at: now, owner: A, ...d });
    w(`${BOB.uid}_10`, { from: BOB.uid, to: A, text: 'public words beside the note', open: true }); w(`${BOB.uid}_11`, { from: BOB.uid, to: A, text: 'a letter to the owner', open: false }); w(`${A}_12`, { from: A, to: BOB.uid, text: 'the owner answers', open: false, re: `${BOB.uid}_11` });
    w(`${BOB.uid}_17`, { weave: 'BOBNOTES', about: 'BOBNOTES/n1', owner: BOB.uid, from: BOB.uid, to: A, text: 'Bob answers the owner in public', open: true, re: `${A}_14` });
    for (let k = 0; k < 4 + extra; k++) w(`${A}_${1000 + k}`, { weave: 'BOBNOTES', about: 'BOBNOTES/n1', owner: BOB.uid, from: A, to: BOB.uid, text: 'a comment ' + k, open: k % 2 === 0 });
    db.set(`reports/${A}_20`, { weave: 'BOBNOTES', about: 'BOBNOTES/n1', title: 'x', why: 'a report', from: A, by: name, at: now }); };
  const left = A => [...L.world.db].filter(([k, d]) => d.owner === A || d.from === A || d.to === A).map(([k, d]) => k.split('/')[0] + ': ' + (d.text || d.why || d.name)).sort();
  const press = page => page.evaluate(async () => { OW.profile.open('account'); await new Promise(r => setTimeout(r, 800)); const b = [...document.querySelectorAll('#profIn button')].find(x => /Delete my account/.test(x.textContent)); b.click(); await new Promise(r => setTimeout(r, 200)); b.click(); for (let k = 0; k < 800; k++) { await new Promise(r => setTimeout(r, 250)); if (!OW.me.user) return 'account gone'; const out = [...document.querySelectorAll('#profIn .note')].pop(); if (out && out.dataset.tone === 'warn') return 'still here: ' + out.textContent; } return 'timeout'; });
  test('takes everything along, however much there is, and leaves only what the privacy page says stays', T, async () => { const A = 'synthetic-erin'; seed(A, 'Erin Example', 170); const { v, p } = await inWorld({ uid: A, name: 'Erin Example' }); await sleep(1500);
    await p.evaluate(a => { localStorage.setItem('openworld.streams', JSON.stringify([{ id: 'mylocal1', of: a, kind: 'file', ref: '', name: 'A file kept in this browser', at: Date.now(), home: { lat: 12.3, lon: 23.4 }, text: 'synthetic text' }])); }, A);
    assert.equal(await press(p), 'account gone'); assert.deepEqual(await p.evaluate(() => window.__deleted), [A]);
    assert.deepEqual(left(A), ['reports: a report', 'words: Bob answers the owner in public']); assert.deepEqual(await p.evaluate(() => Object.keys(localStorage).filter(k => /synthetic-erin/.test(k) || (k === 'openworld.streams' && localStorage.getItem(k) !== '[]'))), []); await v.close(); });
  test('when something cannot be removed, the account stays and says so; pressing again finishes', T, async () => { const A = 'synthetic-fay'; seed(A, 'Fay Example'); const { v, p } = await inWorld({ uid: A, name: 'Fay Example' }); await sleep(1500);
    L.world.state.fail = q => (q.method === 'DELETE' && /^\/words\//.test(q.rest)) || (q.rest === ':runQuery' && q.body && q.body.structuredQuery.from[0].collectionId === 'words');
    assert.match(await press(p), /^still here: .*account is still here/); assert.equal(await p.evaluate(() => (window.__deleted || []).length), 0); assert.ok(left(A).filter(x => x.startsWith('words')).length >= 7, 'words were dropped although their removal failed');
    L.world.state.fail = null; assert.equal(await press(p), 'account gone'); assert.deepEqual(left(A), ['reports: a report', 'words: Bob answers the owner in public']); await v.close(); });
});

describe('when something does not answer', () => {
  test('a change that was not kept does not look kept', T, async () => { const { v, p } = await inWorld(ALICE); assert.equal(await leaveNote(p, 'A synthetic public note', 'all'), 'kept'); await sleep(1000); const id = shelfOf(L.world).find(d => d.kind === 'marks').id; L.world.state.down.add('firestore.googleapis.com');
    const r = await p.evaluate(async id => { OW.profile.open('things', { id: 'w' + id }); await new Promise(q => setTimeout(q, 1200)); const a = document.querySelector('#profIn .thing'), r = a.querySelector('input[type=radio][value=me]'); r.checked = true; r.onchange(); await new Promise(q => setTimeout(q, 6000)); return { says: a.querySelector('.foot .note').textContent, tag: a.querySelector('.who').textContent, radio: a.querySelector('input[type=radio]:checked').value }; }, id);
    assert.deepEqual(r, { says: 'That could not be saved. Try again in a moment', tag: 'Public', radio: 'all' }); assert.equal(shelfOf(L.world).find(d => d.kind === 'marks').public, true); await v.close(); });
  test('a feed without end is given up on', T, async () => { L.world.state.feeds.set('feeds.example/huge.json', { body: Buffer.concat([Buffer.from('{"items":[{"id":"1","title":"x","content_text":"'), Buffer.alloc(9e6, 0x61), Buffer.from('"}]}')]) });
    const { v, p } = await inWorld(ALICE); assert.equal((await weaveIn(p, 'feed', 'https://feeds.example/huge.json')).result, 'refused: That feed is larger than 8 MB, which is the most this page reads. A shorter one, with fewer entries, will be read'); assert.equal((await weaveIn(p, 'feed', 'https://feeds.example/a.json')).result, 'kept'); await v.close();
    /* and a visitor who switches on such a feed that somebody else made public: told the same in plain words, and the page does not fetch it again and again */
    feed(BOB, 'Bob Sample', 'BIGFEED', { ref: 'https://feeds.example/huge.json', name: 'A feed that grew' }); const t0 = Date.now(), b = await inWorld(null); await sleep(3000);
    const note = await b.p.evaluate(async () => { await OW.layers.turnOn('wBIGFEED'); for (let k = 0; k < 60; k++) { const r = OW.layers.running.get('wBIGFEED'); if (r && r.note && r.note !== 'Loading') break; await new Promise(r => setTimeout(r, 500)); } await new Promise(r => setTimeout(r, 30000)); const r = OW.layers.running.get('wBIGFEED'); return r ? [r.note, r.tone] : null; });
    assert.deepEqual(note, ['That feed is larger than 8 MB, which is the most this page reads. A shorter one, with fewer entries, will be read', 'warn']);
    assert.equal(outside(t0).filter(e => e.host === 'feeds.example' && /huge/.test(e.path || e.url || '')).length, 1, 'asked for once'); await b.v.close(); });
  test('the database is asked a few times, not over and over, when it is down', T, async () => { L.world.state.down.add('firestore.googleapis.com'); const t0 = Date.now(), { v, p } = await visit(); await enter(p); await sleep(25000); const n = outside(t0).filter(e => e.host === 'firestore.googleapis.com').length; assert.ok(n >= 1 && n <= 3, 'asked ' + n + ' times'); /* once, and again after 4 and 15 seconds (stock in js/weave.js, since 26 December); never more */ assert.equal(await p.evaluate(() => OW.ui.entered), true); await v.close(); });
});

/* Things set down since 27 December 2026. What a link opens is decided by the database's rules (tests/rules); this is what the page makes of it. */
describe('a thing shown to whoever has its link', () => {
  const thing = more => { L.world.db.set('weaves/' + ALICE.uid + 'LINKED', { owner: ALICE.uid, by: 'Alice Example', kind: 'made', ref: '', name: 'A synthetic arch', public: false, link: true, home: { lat: 12.3, lon: 23.4, name: 'Testville', made: JSON.stringify({ parts: [{ shape: 'box', at: [0, 0, 0], size: [2, 3, 1], color: '#aa5544' }] }) }, at: now - 9000, ...more }); return ORIGIN + '/#12.300000,23.400000,8.0,0,-13&show=' + ALICE.uid + 'LINKED'; };
  test('whoever opens the address sees it, signed in or not; it is on no shelf, and closed again it is gone', T, async () => { const url = thing(), seen = p => p.evaluate(id => { const l = OW.layers.running.get('w' + id); return l ? { note: l.note, name: l.def ? l.def.name : '' } : null; }, ALICE.uid + 'LINKED');
    const { v, p } = await visit(url); await enter(p); let s = null; for (let k = 0; k < 40 && !s; k++) { await sleep(1000); s = await seen(p); } assert.ok(s, 'the linked thing did not stand up'); assert.ok(!(await p.evaluate(() => JSON.stringify(OW.weave.shelf ? OW.weave.shelf() : []))).includes('LINKED'), 'a thing for its link alone is on the shelf'); assert.deepEqual(await csp(p), []); await v.close();
    const other = await inWorld(BOB); assert.equal(await seen(other.p), null, 'somebody without the link has it'); await other.v.close();
    thing({ link: false }); const late = await visit(url); await enter(late.p); await sleep(15000); assert.equal(await seen(late.p), null, 'the link still opens it'); await late.v.close(); });
  test('an address that names no thing does no harm', T, async () => { for (const id of ['nobody', '..%2F..%2Fpeople%2Fx', '%3Cimg%20src%3Dx%3E']) { const { v, p } = await visit(ORIGIN + '/#12.300000,23.400000,8.0,0,-13&show=' + id); await enter(p); await sleep(5000); assert.ok(await p.evaluate(() => OW.cam.agl > 0)); assert.equal(await p.evaluate(() => document.querySelectorAll('img[src="x"]').length), 0); assert.deepEqual(await csp(p), []); await v.close(); } });
});

describe('a figure made from a copy of somebody\'s data', () => {
  test('the file is sent nowhere, and only approved lines are kept', T, async () => { const { v, p } = await inWorld(ALICE), t0 = Date.now(); await p.evaluate(() => { const c = OW.cam; c.flight = null; c.mode = 'walk'; c.h = OW.world.heightAt(c.lat, c.lon) + 1.7; }); await sleep(1500); await p.evaluate(() => OW.weave.loom(OW.weave.WAY.avatar)); await sleep(500);
    const data = JSON.stringify(Array.from({ length: 40 }, (_, k) => ({ name: ['Sourdough bread starter', 'Bicycle brakes squeak'][k % 2], created_at: '2025-03-04T09:00:00Z', chat_messages: [{ sender: 'human', text: 'SYNTHETIC-SECRET', created_at: `2025-03-04T${String(8 + (k % 12)).padStart(2, '0')}:00:00Z` }] })));
    await p.evaluate(d => { const i = document.querySelector('.avatar input[type=file]'), t = new DataTransfer(); t.items.add(new File([d], 'conversations.json', { type: 'application/json' })); i.files = t.files; i.dispatchEvent(new Event('change')); }, data); await sleep(1500);
    const lines = await p.evaluate(() => [...document.querySelectorAll('.avatar .line textarea')].map(i => i.value)); assert.ok(lines.length >= 3, JSON.stringify(lines)); assert.ok(lines[1].includes('sourdough')); assert.equal(L.world.since(t0).filter(e => /sourdough|SECRET/i.test(e.body || '')).length, 0, 'something of the file left before it was approved');
    await p.evaluate(() => { document.querySelectorAll('.avatar .line button')[1].click(); document.querySelector('.avatar input[placeholder="What it is called"]').value = 'Little Alice'; [...document.querySelectorAll('.avatar button')].find(b => b.textContent === 'Give it this address').click(); }); await sleep(3000);
    const kept = [...L.world.db.values()].filter(d => d.kind === 'avatar'); assert.equal(kept.length, 1); assert.equal(kept[0].public, false); assert.ok(!/SECRET/.test(JSON.stringify(kept))); assert.ok(!kept[0].home.made.includes('Asks most about'), 'a line struck out was kept'); assert.equal(L.world.since(t0).filter(e => /SECRET/.test(e.body || '')).length, 0); assert.deepEqual(await csp(p), []); await v.close(); });
});
