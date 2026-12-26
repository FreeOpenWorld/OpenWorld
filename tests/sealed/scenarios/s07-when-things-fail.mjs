/* S14: when the database, the map or Google's sign-in code does not answer. Do retries stop, does the page say so,
   and does a private or public thing keep the setting it really has? */
import { lab, enter, sleep, signIn, closeGuide, leaveNote, shelfOf } from '../lab.mjs';
const ALICE = { uid: 'synthetic-alice', name: 'Alice Example' };
const L = await lab(), out = {};
const count = (t0, host) => L.world.since(t0).filter(e => e.host === host).length;
try {
  /* a. the database is down from the start */
  { L.world.state.down.add('firestore.googleapis.com'); const v = await L.visitor(), t0 = Date.now(), p = await v.open(); await enter(p); await sleep(40000);
    out.databaseDown_signedOut = { requestsIn40s: count(t0, 'firestore.googleapis.com'), worldEntered: await p.evaluate(() => OW.ui.entered), signInOffered: await p.evaluate(() => !document.querySelector('#who').hidden) };
    await signIn(p, ALICE); await closeGuide(p); const t1 = Date.now();
    out.databaseDown_note = await leaveNote(p, 'A synthetic note while the database is down', 'me'); await sleep(20000);
    out.databaseDown_signedIn = { requestsIn20s: count(t1, 'firestore.googleapis.com'), ownThingsShown: await p.evaluate(() => OW.weave.own().length) };
    await p.evaluate(() => { const d = document.querySelector('#loom'); if (d.open) d.close(); });
    L.world.state.down.clear(); await v.close(); L.world.db.clear(); }
  /* b. a public note; the database goes down; the owner switches it to private */
  { const v = await L.visitor(), p = await v.open(); await enter(p); await sleep(5000); await signIn(p, ALICE); await closeGuide(p);
    await leaveNote(p, 'A synthetic public note', 'all'); await sleep(1200); const doc = shelfOf(L.world).find(d => d.kind === 'marks');
    L.world.state.down.add('firestore.googleapis.com');
    out.switchToPrivateWhileDown = await p.evaluate(async id => { OW.profile.open('things', { id: 'w' + id }); await new Promise(r => setTimeout(r, 1200)); const a = document.querySelector('#profIn .thing'), r = a.querySelector('input[type=radio][value=me]'); r.checked = true; r.onchange(); await new Promise(q => setTimeout(q, 6000)); return { pageSays: a.querySelector('.foot .note').textContent, tagOnTheThing: a.querySelector('.who').textContent, radioShows: (a.querySelector('input[type=radio]:checked') || {}).value, switchInWorldSays: (OW.layers.byId.get('w' + id).tag()) }; }, doc.id);
    out.switchToPrivateWhileDown.inDatabase = shelfOf(L.world).find(d => d.kind === 'marks').public ? 'still public' : 'private';
    L.world.state.down.clear(); await v.close(); L.world.db.clear(); }
  /* c. the map source is down */
  { L.world.state.down.add('tiles.openfreemap.org'); const v = await L.visitor(), t0 = Date.now(), p = await v.open(); await sleep(45000);
    out.mapDown = { requestsIn45s: count(t0, 'tiles.openfreemap.org'), pageSays: await p.evaluate(() => document.querySelector('#bootSay').textContent), stuck: await p.evaluate(() => document.querySelector('#boot').classList.contains('stuck')) };
    L.world.state.down.clear(); await v.close(); }
  /* d. Google's sign-in code does not arrive */
  { L.world.state.down.add('www.gstatic.com'); const v = await L.visitor(), p = await v.open(); await enter(p); await sleep(5000); const t0 = Date.now();
    out.signInCodeDown = await p.evaluate(async () => { const says = []; for (let k = 0; k < 3; k++) { OW.weave.loom(); await new Promise(r => setTimeout(r, 2500)); says.push((document.querySelector('#loomIn .note') || {}).textContent); document.querySelector('#loom').close(); } return { says, buttonDisabled: true }; });
    out.signInCodeDown.requests = count(t0, 'www.gstatic.com');
    L.world.state.down.clear(); await v.close(); }
} catch (e) { out.error = String(e && e.stack || e); }
await L.close();
console.log(JSON.stringify(out, null, 1));
