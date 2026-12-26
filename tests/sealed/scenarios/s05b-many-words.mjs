/* S10: deleting an account. A synthetic account with a stream, notes, a comment, a sent letter, a received letter, a
   report and its private settings entry; then what is left. Then two interrupted deletions and what a retry does. */
import { lab, enter, sleep, signIn, closeGuide, KEEPER } from '../lab.mjs';
const B = 'synthetic-bob', now = Date.now();
const seed = (db, A, name, extraWords = 0) => {
  db.set(`weaves/${A}-self`, { owner: A, by: '', kind: 'self', ref: '{"guided":1}', name: 'me', public: false, home: {}, at: now });
  db.set(`weaves/${A}NOTES`, { owner: A, by: name, kind: 'marks', ref: '', name: 'Notes I left', public: true, home: { lat: 12.3, lon: 23.4, name: 'Testville' }, at: now - 9000, items: [{ id: 'n1', text: `${name}'s synthetic note`, lat: 12.3001, lon: 23.4001, at: new Date(now).toISOString() }] });
  db.set(`weaves/${A}FEED`, { owner: A, by: name, kind: 'feed', ref: 'https://feeds.example/a.json', name: 'A synthetic feed', public: false, home: { lat: 12.3, lon: 23.4, name: 'Testville' }, at: now - 8000 });
  db.set(`weaves/${A}OLD`, { owner: A, by: name, kind: 'legacy', ref: 'something an older version wrote', name: 'An entry this version cannot read', public: true, home: {}, at: now - 7000 });
  db.set('weaves/BOBNOTES', { owner: B, by: 'Bob Sample', kind: 'marks', ref: '', name: 'Notes I left', public: true, home: { lat: 12.3, lon: 23.4, name: 'Testville' }, at: now - 9500, items: [{ id: 'b1', text: "Bob's synthetic note", lat: 12.3002, lon: 23.4002, at: new Date(now).toISOString() }] });
  const w = (id, d) => db.set('words/' + id, { weave: `${A}NOTES`, about: `${A}NOTES/n1`, title: `${name}'s synthetic note`, by: 'x', at: now, lat: 12.3001, lon: 23.4001, owner: A, ...d });
  w(`${B}_10`, { from: B, to: A, by: 'Bob Sample', text: 'public words Bob said beside the note', open: true });
  w(`${B}_11`, { from: B, to: A, by: 'Bob Sample', text: 'a letter Bob wrote to the owner', open: false });
  w(`${A}_12`, { from: A, to: B, by: name, text: 'the owner answers Bob in a letter', open: false, re: `${B}_11` });
  w(`${A}_13`, { from: A, to: B, by: name, text: 'the owner answers Bob in public', open: true, re: `${B}_10` });
  w(`${A}_14`, { weave: 'BOBNOTES', about: 'BOBNOTES/b1', title: "Bob's synthetic note", owner: B, from: A, to: B, by: name, text: 'a comment the owner left beside a thing of Bob', open: true });
  w(`${A}_15`, { weave: 'BOBNOTES', about: 'BOBNOTES/b1', title: "Bob's synthetic note", owner: B, from: A, to: B, by: name, text: 'a letter the owner sent Bob', open: false });
  w(`${B}_16`, { weave: 'BOBNOTES', about: 'BOBNOTES/b1', title: "Bob's synthetic note", owner: B, from: B, to: A, by: 'Bob Sample', text: 'Bob answers the owner in a letter', open: false, re: `${A}_15` });
  w(`${B}_17`, { weave: 'BOBNOTES', about: 'BOBNOTES/b1', title: "Bob's synthetic note", owner: B, from: B, to: A, by: 'Bob Sample', text: 'Bob answers the owner in public', open: true, re: `${A}_14` });
  for (let k = 0; k < extraWords; k++) w(`${A}_${1000 + k}`, { weave: 'BOBNOTES', about: 'BOBNOTES/b1', title: "Bob's synthetic note", owner: B, from: A, to: B, by: name, text: 'one of many comments ' + k, open: true });
  db.set(`reports/${A}_20`, { weave: 'BOBNOTES', about: 'BOBNOTES/b1', title: "Bob's synthetic note", why: 'a report the owner sent the keeper', from: A, by: name, at: now, lat: 12.3002, lon: 23.4002 });
};
const left = (db, A) => { const mine = [...db].filter(([k, d]) => d.owner === A || d.from === A || d.to === A || k.includes(A)); return mine.map(([k, d]) => `${k.split('/')[0]}: ${d.text || d.why || d.name}${k.startsWith('words') ? (d.open ? ' [public]' : ' [letter]') : d.public === true ? ' [public]' : ''}`.replace(A, '<uid>')); };
const pressDelete = page => page.evaluate(async () => { OW.profile.open('account'); await new Promise(r => setTimeout(r, 800)); const b = [...document.querySelectorAll('#profIn button')].find(x => /Delete my account/.test(x.textContent)); b.click(); await new Promise(r => setTimeout(r, 200)); const label = b.textContent; b.click(); for (let k = 0; k < 700; k++) { await new Promise(r => setTimeout(r, 250)); const out = [...document.querySelectorAll('#profIn .note')].pop(); if (!OW.me.user) return { asked: label, result: 'account gone' }; if (out && out.dataset.tone === 'warn') return { asked: label, result: 'message: ' + out.textContent, button: b.textContent, stillSignedIn: !!OW.me.user }; } return { asked: label, result: 'timeout' }; });
const L = await lab(), out = {};
try {
  const db = L.world.db;
  /* 2. more words than one look fetches */
  { const A = 'synthetic-erin'; seed(db, A, 'Erin Example', 170); const v = await L.visitor(), p = await v.open(); await enter(p); await sleep(5000); await signIn(p, { uid: A, name: 'Erin Example' }); await closeGuide(p); await sleep(2500);
    out.manyWords = { wordsWrittenBefore: [...db].filter(([k, d]) => k.startsWith('words/') && d.from === A).length, press: await pressDelete(p) }; await sleep(1000);
    out.manyWords.wordsOfTheirsLeft = [...db].filter(([k, d]) => k.startsWith('words/') && d.from === A).length; out.manyWords.publicOnesLeft = [...db].filter(([k, d]) => k.startsWith('words/') && d.from === A && d.open).length;
    await v.close(); db.clear(); }
} catch (e) { out.error = String(e && e.stack || e); }
await L.close();
console.log(JSON.stringify(out, null, 1));
