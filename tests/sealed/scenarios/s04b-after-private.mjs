/* S9 continued: what a signed-out visitor can still read after the owner made a commented note private.
   The stand-in database is seeded directly with the state that s04 produces through the forms. */
import { lab, enter, sleep, signIn, closeGuide } from '../lab.mjs';
const A = 'synthetic-alice', B = 'synthetic-bob', now = Date.now(), NOTE = 'A synthetic note that was public and is private now';
const L = await lab(), out = {};
try {
  const db = L.world.db;
  db.set('weaves/NOTESDOC', { owner: A, by: 'Alice Example', kind: 'marks', ref: '', name: 'Notes I left', public: true, home: { lat: 12.3, lon: 23.4, name: 'Testville' }, at: now - 5000, items: [{ id: 'n1', text: NOTE, lat: 12.30012, lon: 23.40034, at: new Date(now - 5000).toISOString() }] });
  db.set(`words/${B}_1`, { weave: 'NOTESDOC', about: 'NOTESDOC/n1', title: NOTE.slice(0, 60), from: B, by: 'Bob Sample', at: now - 3000, lat: 12.30012, lon: 23.40034, owner: A, to: A, text: 'Bob said this in public', open: true });
  db.set(`words/${B}_2`, { weave: 'NOTESDOC', about: 'NOTESDOC/n1', title: NOTE.slice(0, 60), from: B, by: 'Bob Sample', at: now - 2000, lat: 12.30012, lon: 23.40034, owner: A, to: A, text: 'Bob wrote this in a letter', open: false });
  const v = await L.visitor(), p = await v.open(); await enter(p); await sleep(8000);
  const look = () => p.evaluate(async () => { const on = OW.layers.running.get('left'), l = on && on.things ? on.things() : []; const r = { notesInWorld: l.length }; if (l.length) { OW.ui.card(l[0].card(), null); await new Promise(q => setTimeout(q, 4000)); r.saidBeside = [...document.querySelectorAll('#cardin .said .word')].map(w => w.innerText.replace(/\n+/g, ' | ').slice(0, 90)); OW.ui.card(null); } return r; });
  out.whilePublic = await look();
  db.get('weaves/NOTESDOC').public = false;   // the owner switches it to private
  await p.reload({ waitUntil: 'domcontentloaded' }); await enter(p); await sleep(8000);
  out.afterPrivate_signedOutVisitor = await look();
  out.afterPrivate_plainQuestions = await p.evaluate(async () => { const r = {}; try { r.publicWords = (await OW.me.db.find('words', [['open', true]], false, 80)).map(w => ({ aboutThing: w.about, title: w.title, lat: w.lat, lon: w.lon, by: w.by, text: w.text })); } catch (e) { r.publicWords = 'refused ' + e.message; } try { r.shelf = (await OW.me.db.public()).length; } catch (e) { r.shelf = 'refused'; } return r; });
  /* the owner deletes the notes stream altogether: what of the words is left? */
  db.delete('weaves/NOTESDOC');
  out.afterDeletingTheStream = await p.evaluate(async () => (await OW.me.db.find('words', [['open', true]], false, 80)).map(w => ({ title: w.title, lat: w.lat, lon: w.lon })));
  out.wordsLeftInStore = [...db.keys()].filter(k => k.startsWith('words/')).length;
  await v.close();
} catch (e) { out.error = String(e && e.stack || e); }
await L.close();
console.log(JSON.stringify(out, null, 1));
