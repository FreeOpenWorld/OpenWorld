/* S9, S15: what people say to each other, who then sees what, and what is left in view of others when the owner
   makes a public thing private. Four synthetic people, each in a browser profile of their own. */
import { lab, enter, sleep, signIn, signOut, closeGuide, leaveNote, weaveIn, say, shelfOf, KEEPER } from '../lab.mjs';
const ALICE = { uid: 'synthetic-alice', name: 'Alice Example' }, BOB = { uid: 'synthetic-bob', name: 'Bob Sample' }, CAROL = { uid: 'synthetic-carol', name: 'Carol Test' }, KEEP = { uid: KEEPER, name: 'Keeper Synthetic' };
const NOTE = 'Tom & "Jerry" <b>bold</b> \'quoted\' — a synthetic public note';
const L = await lab(), out = {};
const cardOfNote = page => page.evaluate(async () => { for (let k = 0; k < 30; k++) { const on = OW.layers.running.get('left'), l = on && on.things ? on.things() : []; if (l.length) { const c = l[0].card(); OW.ui.card(c, null); await new Promise(r => setTimeout(r, 1500)); const b = document.querySelector('#cardin'); return { count: l.length, title: b.querySelector('h2').textContent, text: (b.querySelector('h2 ~ p:not(.sub):not(.credit)') || {}).textContent || '', sub: (b.querySelector('.sub') || {}).textContent, said: [...b.querySelectorAll('.said .word')].map(w => w.innerText.replace(/\n+/g, ' | ').slice(0, 140)), buttons: [...b.querySelectorAll('button')].map(x => x.textContent), html: b.innerHTML.includes('<b>bold</b>') ? 'MARKUP INTERPRETED' : 'markup shown as text' }; } await new Promise(r => setTimeout(r, 500)); } return { count: 0 }; });
const mailOf = page => page.evaluate(async () => { const l = await OW.talk.mail(true); return { unread: OW.talk.unread, badge: document.querySelector('#who').textContent, letters: l.map(w => ({ open: w.open, from: w.from.replace('synthetic-', ''), to: w.to.replace('synthetic-', ''), text: w.text.slice(0, 40) })) }; });
try {
  /* a feed kept on a stand-in server: a title with awkward characters, a picture that does not exist, odd links */
  L.world.state.feeds.set('feeds.example/a.json', { body: { items: [{ id: 'f1', title: 'R&D "report" <draft>', content_text: 'A synthetic feed item', image: 'https://images.example/missing.jpg', url: 'https://links.example/one' }, { id: 'f2', title: 'Second', content_text: 'Another synthetic item', url: 'javascript:void(0)' }] } });
  const va = await L.visitor(), pa = await va.open(); await enter(pa); await sleep(5000); await signIn(pa, ALICE); await closeGuide(pa);
  out.aliceNote = await leaveNote(pa, NOTE, 'all', 'https://links.example/note'); await sleep(1000);
  out.aliceFeed = await weaveIn(pa, 'feed', 'https://feeds.example/a.json', { vis: 'all' }); await sleep(2500);
  out.feedCards = await pa.evaluate(async () => { const res = []; for (const [id, on] of OW.layers.running) { const d = OW.layers.byId.get(id); if (!d || d.kind !== 'feed' || !on.things) continue; for (const t of on.things()) { OW.ui.card(t.card(), null); await new Promise(r => setTimeout(r, 1800)); const b = document.querySelector('#cardin'), a = [...b.querySelectorAll('a[target]')].find(x => /came from/.test(x.textContent)); res.push({ title: b.querySelector('h2').textContent, link: a ? a.getAttribute('href') : null, picAfterLoadFailed: !!b.querySelector('.pic') }); } } OW.ui.card(null); return res; });
  out.brokenImageAsked = L.world.log.filter(e => e.host === 'images.example').map(e => `${e.method} ${e.host}${e.path} referer=${e.referer || '(none)'}`).slice(0, 3);
  const notes = shelfOf(L.world).find(d => d.owner === ALICE.uid && d.kind === 'marks'), ref = { weave: notes.id, owner: ALICE.uid, by: 'Alice Example', about: notes.id + '/' + notes.items[0].id, title: NOTE.slice(0, 60), lat: notes.items[0].lat, lon: notes.items[0].lon };
  /* Bob: first signed out */
  const vb = await L.visitor(), pb = await vb.open(); await enter(pb); await sleep(7000);
  out.bobSignedOutSees = await cardOfNote(pb);
  await signIn(pb, BOB); await closeGuide(pb);
  out.bobSaysOpen = await say(pb, ref, 'Bob says hello in public & <i>plainly</i>', 'open'); await sleep(16000);   // one entry per quarter minute
  out.bobLetter = await say(pb, ref, 'Bob writes a private letter to Alice', 'letter'); await sleep(1000);
  out.bobReport = await say(pb, ref, 'Bob tells the keeper something is off', 'keeper'); await sleep(800);
  out.wordsAsStored = [...L.world.db].filter(([k]) => k.startsWith('words/') || k.startsWith('reports/')).map(([k, d]) => ({ kind: k.startsWith('reports/') ? 'report' : d.open ? 'public words' : 'letter', title: d.title, hasSpot: 'lat' in d }));
  /* Alice: sees a number, reads, answers by letter */
  out.aliceMail = await mailOf(pa); out.aliceLettersView = await pa.evaluate(async () => { OW.profile.open('letters'); await new Promise(r => setTimeout(r, 2500)); const v = document.querySelector('#profIn').innerText.replace(/\n+/g, ' | ').slice(0, 420); OW.profile.close(); return v; });
  const first = [...L.world.db].filter(([k, d]) => k.startsWith('words/') && d.from === BOB.uid && d.open === false).map(([k, d]) => ({ id: k.slice(6), ...d }))[0];
  out.aliceAnswers = await say(pa, { ...ref, mine: true }, 'Alice answers Bob by letter', 'letter', first); await sleep(800);
  /* Carol: unrelated, signed in */
  const vc = await L.visitor(), pc = await vc.open(); await enter(pc); await sleep(6000); await signIn(pc, CAROL); await closeGuide(pc);
  out.carolMail = await mailOf(pc); out.carolSeesOnCard = await cardOfNote(pc);
  out.carolAsksForOthersLetters = await pc.evaluate(async (a) => { const r = {}; for (const [name, f] of [['letters to Alice', [['to', a]]], ['letters from Alice', [['from', a]]], ['every letter', [['open', false]]], ['reports', []]]) { try { const l = await OW.me.db.find(name === 'reports' ? 'reports' : 'words', f, true, 50); r[name] = 'answered with ' + l.length; } catch (e) { r[name] = 'refused (' + e.message + ')'; } } return r; }, ALICE.uid);
  /* the keeper: the desk */
  const vk = await L.visitor(), pk = await vk.open(); await enter(pk); await sleep(6000); await signIn(pk, KEEP); await closeGuide(pk); await sleep(1500);
  out.keeper = await pk.evaluate(async () => { OW.profile.open('desk'); await new Promise(r => setTimeout(r, 2500)); const box = document.querySelector('#profIn'); return { isKeeper: OW.talk.keeper, desk: box.innerText.replace(/\n+/g, ' | ').slice(0, 700), mail: (await OW.talk.mail(true)).length }; });
  out.keeperAsksForLetters = await pk.evaluate(async (a) => { const r = {}; for (const [name, f] of [['letters to Alice', [['to', a]]], ['every letter', [['open', false]]]]) { try { r[name] = 'answered with ' + (await OW.me.db.find('words', f, true, 50)).length; } catch (e) { r[name] = 'refused (' + e.message + ')'; } } return r; }, ALICE.uid);
  /* same browser as Bob: sign out, Carol's twin signs in there. What of Bob's letters is left? */
  await pb.evaluate(() => OW.profile.open('letters')); await sleep(2500);
  out.bobLettersView = await pb.evaluate(() => document.querySelector('#profIn').innerText.replace(/\n+/g, ' | ').slice(0, 300));
  await signOut(pb);
  out.bobBrowserAfterSignOut = await pb.evaluate(() => ({ badge: document.querySelector('#who').textContent, unread: OW.talk.unread, profileOpen: document.querySelector('#profile').open, lettersStillInHiddenDom: /private letter/.test(document.querySelector('#profIn').textContent), talkSheetDom: document.querySelector('#talkIn').textContent.slice(0, 80) }));
  await signIn(pb, CAROL); await closeGuide(pb);
  out.carolOnBobsBrowser = await pb.evaluate(async () => { OW.profile.open('letters'); await new Promise(r => setTimeout(r, 2500)); return { badge: document.querySelector('#who').textContent, letters: document.querySelector('#profIn').innerText.replace(/\n+/g, ' | ').slice(0, 200), mailInMemory: (await OW.talk.mail()).length }; });
  /* Alice makes her notes private. Carol's page is open on the note; a fresh visitor arrives afterwards. */
  await cardOfNote(pc);
  out.madePrivate = await pa.evaluate(async id => { try { await OW.weave.change('w' + id, { public: false }); return 'private now'; } catch (e) { return 'failed: ' + e.message; } }, notes.id); await sleep(3000);
  out.carolOpenViewAfter = await pc.evaluate(() => ({ cardStillOpen: !document.querySelector('#card').hidden, cardText: document.querySelector('#cardin h2') ? document.querySelector('#cardin h2').textContent.slice(0, 50) : null, noteStillInWorld: (OW.layers.running.get('left').things ? OW.layers.running.get('left').things().length : 0) }));
  await pc.reload({ waitUntil: 'domcontentloaded' }); await enter(pc); await sleep(7000);
  out.carolAfterReload = await pc.evaluate(() => ({ notesInWorld: OW.layers.running.get('left') && OW.layers.running.get('left').things ? OW.layers.running.get('left').things().length : 0 }));
  out.errors = [...pa.errors, ...pb.errors, ...pc.errors].filter(e => !/40[34]|409/.test(e)).slice(0, 6);
  for (const v of [va, vb, vc, vk]) await v.close();
} catch (e) { out.error = String(e && e.stack || e); }
await L.close();
console.log(JSON.stringify(out, null, 1));
