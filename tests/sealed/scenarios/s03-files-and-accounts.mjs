/* S7-S8: files from the device (a photo that carries a position, a text, a 3D model that names a picture kept
   elsewhere, a table that names pictures and links kept elsewhere), then signing out and another account signing in
   on the same browser. All people here are synthetic. */
import { lab, enter, storage, hosts, sleep, signIn, signOut, closeGuide, leaveNote, chooseFiles, shelfOf, csp } from '../lab.mjs';
import path from 'node:path'; import fs from 'node:fs'; import crypto from 'node:crypto';
const FX = n => path.resolve(import.meta.dirname, '../fixtures', n), ALICE = { uid: 'synthetic-alice', name: 'Alice Example' }, BOB = { uid: 'synthetic-bob', name: 'Bob Sample' };
const L = await lab(), out = {};
const outside = (t0) => L.world.since(t0).filter(e => e.host !== 'openworld.test');
const uploads = (t0, names) => outside(t0).filter(e => e.bytes > 0 || names.some(n => (e.path + e.query + e.body).includes(n)));
try {
  const v = await L.visitor(), p = await v.open(); await enter(p); await sleep(6000);
  let t0 = Date.now(); await signIn(p, ALICE); await closeGuide(p);
  out.signIn = { hosts: hosts(outside(t0)).map(h => `${h.host} ${h.methods} x${h.n}`), who: await p.evaluate(() => document.querySelector('#who').textContent) };
  /* a private note and a public one (the first note decides the visibility of the notes stream; here private) */
  out.note1 = await leaveNote(p, 'Synthetic private note: Tom & "Jerry" <b>bold</b> \'quoted\'', 'me'); await sleep(1500);
  /* the photo */
  t0 = Date.now(); out.photo = { said: await chooseFiles(p, [FX('synthetic-photo.jpg')]) }; await sleep(14000);
  const bytes = fs.readFileSync(FX('synthetic-photo.jpg'));
  out.photo.cam = await p.evaluate(() => [+OW.cam.lat.toFixed(4), +OW.cam.lon.toFixed(4)]); out.photo.hash = await p.evaluate(() => location.hash);
  out.photo.requestsWithBody = uploads(t0, ['synthetic-photo']).map(e => `${e.method} ${e.host}${e.path} ${e.bytes}b`);
  out.photo.sentCoords = [...new Set(outside(t0).filter(e => /33\.3|44\.4|-44\.4/.test(decodeURIComponent(e.query))).map(e => e.host + e.path + ' ' + decodeURIComponent(e.query).slice(0, 110)))].slice(0, 8);
  out.photo.tileHosts = [...new Set(outside(t0).filter(e => /tiles|gibs|s3\.amazonaws|overpass/.test(e.host)).map(e => e.host))];
  out.photo.kept = await p.evaluate(() => JSON.parse(localStorage.getItem('openworld.streams') || '[]').map(s => ({ kind: s.kind, name: s.name, home: s.home, pics: s.pics })));
  /* the text */
  t0 = Date.now(); out.text = { said: await chooseFiles(p, [FX('synthetic-note.txt')]) }; await sleep(5000);
  out.text.requestsWithBody = uploads(t0, ['synthetic-note', 'never left']).map(e => `${e.method} ${e.host}${e.path} ${e.bytes}b`);
  out.text.kept = await p.evaluate(() => JSON.parse(localStorage.getItem('openworld.streams') || '[]').filter(s => s.kind === 'file').map(s => ({ name: s.name, chars: (s.text || '').length, home: s.home })));
  /* the model, which names a picture kept on another server */
  t0 = Date.now(); out.model = { said: await chooseFiles(p, [FX('synthetic-model.glb')]) }; await sleep(6000);
  out.model.requestsWithBody = uploads(t0, ['synthetic-model']).map(e => `${e.method} ${e.host}${e.path} ${e.bytes}b`);
  out.model.askedTracker = outside(t0).filter(e => e.host === 'tracker.example').length;
  /* the table, which names pictures and links kept elsewhere */
  t0 = Date.now(); out.table = { said: await chooseFiles(p, [FX('synthetic-table.csv')]) }; await sleep(9000);
  out.table.requestsWithBody = uploads(t0, ['synthetic-table']).map(e => `${e.method} ${e.host}${e.path} ${e.bytes}b`);
  out.table.asked = [...new Set(outside(t0).filter(e => /example$/.test(e.host)).map(e => e.host + e.path))];
  out.table.cards = await p.evaluate(() => { const res = []; for (const [id, on] of OW.layers.running) { const d = OW.layers.byId.get(id); if (!d || d.kind !== 'file' || !on.things) continue; for (const t of on.things()) { const c = t.card(); OW.ui.card(c, null); const a = document.querySelector('#cardin a[target]'), im = document.querySelector('#cardin img'); res.push({ title: document.querySelector('#cardin h2').textContent, link: a ? a.getAttribute('href') : null, img: im ? im.getAttribute('src') : null }); } } OW.ui.card(null); return res; });
  out.shelfAfterFiles = shelfOf(L.world).map(d => ({ id: d.id.slice(0, 6) + '…', kind: d.kind, public: d.public, items: (d.items || []).length }));
  out.storageSignedIn = await storage(p);
  /* open the card of the private note, then sign out with it open */
  out.cardBeforeSignOut = await p.evaluate(() => { for (const [id, on] of OW.layers.running) { const d = OW.layers.byId.get(id); if (d && d.kind === 'marks' && d.own && on.things) { const t = on.things()[0]; if (t) { OW.ui.card(t.card(), null); return document.querySelector('#cardin').innerText.slice(0, 160); } } } return null; });
  await p.evaluate(() => { if (OW.weave.signAs) OW.weave.signAs('Alice the Synthetic'); else try { localStorage.setItem('openworld.by', 'Alice the Synthetic'); } catch (e) {} });   // the name Alice chose to sign with
  await p.evaluate(() => OW.profile.open('letters')); await sleep(1200);
  t0 = Date.now(); await signOut(p);
  out.afterSignOut = { who: await p.evaluate(() => document.querySelector('#who').textContent), cardStillShows: await p.evaluate(() => (document.querySelector('#card').hidden ? null : document.querySelector('#cardin').innerText.slice(0, 160))), profileOpen: await p.evaluate(() => document.querySelector('#profile').open), profileDomStill: await p.evaluate(() => document.querySelector('#profIn').innerText.slice(0, 120)), layers: await p.evaluate(() => OW.layers.list.filter(d => d.group === 'streams').map(d => ({ name: d.name, own: !!d.own, tag: d.tag ? d.tag() : '', on: OW.layers.running.has(d.id) }))), storage: await storage(p) };
  /* another account on the same browser */
  await signIn(p, BOB); await closeGuide(p); await sleep(1500);
  out.bobSees = { who: await p.evaluate(() => document.querySelector('#who').textContent), streams: await p.evaluate(() => OW.layers.list.filter(d => d.group === 'streams').map(d => ({ name: d.name, own: !!d.own, tag: d.tag ? d.tag() : '', on: OW.layers.running.has(d.id) }))), ownInProfile: await p.evaluate(() => OW.weave.own().map(c => ({ name: c.s.name, kind: c.s.kind, shelf: c.shelf, pics: (c.s.pics || []).map(q => [q.t, q.lat, q.lon]), text: (c.s.text || '').slice(0, 40) }))), defaultNameBesideWhatBobLeaves: await p.evaluate(() => OW.weave.byName()), unread: await p.evaluate(() => OW.talk.unread) };
  out.bobNote = await leaveNote(p, 'Synthetic note by Bob', 'all'); await sleep(1200);
  out.bobNoteSignedAs = shelfOf(L.world).filter(d => d.owner === BOB.uid && d.kind === 'marks').map(d => d.by);
  /* Alice comes back on the same browser: are her files there again? */
  await signOut(p); await signIn(p, ALICE); await closeGuide(p); await sleep(1500);
  out.aliceBack = { ownInProfile: await p.evaluate(() => OW.weave.own().map(c => c.s.name + (c.shelf ? ' (shelf)' : ' (this browser)'))), name: await p.evaluate(() => OW.weave.byName()) };
  out.csp = await csp(p);
  out.errors = p.errors.filter(e => !/40[34]/.test(e)).slice(0, 8);
  await v.close();
} catch (e) { out.error = String(e && e.stack || e); }
await L.close();
console.log(JSON.stringify(out, null, 1));
