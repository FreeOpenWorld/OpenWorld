/* S11-S13: an AI of the visitor's own (OpenRouter, stood in for), a public shelf with one unreadable entry on it, and
   the keeper acting on an entry whose name contains a question mark. */
import { lab, enter, sleep, signIn, closeGuide, weaveIn, storage, shelfOf, ORIGIN, KEEPER } from '../lab.mjs';
const ALICE = { uid: 'synthetic-alice', name: 'Alice Example' }, now = Date.now();
const L = await lab(), out = {};
try {
  const db = L.world.db;
  L.world.state.feeds.set('feeds.example/a.json', { body: { items: [{ id: 'f1', title: 'A synthetic item', content_text: 'text' }, { id: 'f2', title: 'Another', content_text: 'text' }] } });
  /* ---- the AI ---- */
  { const v = await L.visitor(), p = await v.open(); await enter(p); await sleep(5000); await signIn(p, ALICE); await closeGuide(p);
    const nav = p.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 20000 }).catch(() => null);
    const before = await p.evaluate(() => { OW.ai.connect(); return new Promise(r => setTimeout(() => r(Object.keys(sessionStorage)), 50)); }).catch(() => null); await nav;
    const at = new URL(p.url()); out.connect = { wentTo: at.host + at.pathname, params: Object.fromEntries([...at.searchParams].map(([k, x]) => [k, k === 'code_challenge' ? `(${x.length} characters)` : x])), sessionStorageWhileAway: before };
    await p.goto(ORIGIN + '/?code=synthetic-code', { waitUntil: 'domcontentloaded' }); await enter(p); await sleep(4000);
    const ex = L.world.log.filter(e => e.host === 'openrouter.ai' && e.path === '/api/v1/auth/keys').pop();
    out.back = { exchange: ex ? Object.keys(JSON.parse(ex.body)) : null, addressAfter: await p.evaluate(() => location.href), keyInMemory: await p.evaluate(() => (OW.ai.key ? OW.ai.key.slice(0, 8) + '…' : null)), keyAnywhereInStorage: JSON.stringify(await storage(p)).includes('sk-or-'), sessionStorageAfter: Object.keys((await storage(p)).sessionStorage) };
    /* a wish the page does not understand by itself, with Private chosen; the model answers that it should be public */
    L.world.state.ai.content = 'Sure! {"form":"boards","where":"here","vis":"all","delete":true,"extra":"<b>x</b>"}';
    out.wish = await weaveIn(p, 'feed', 'https://feeds.example/a.json', { vis: 'me', wish: 'make it look splendid for my friends' }); await sleep(1500);
    const call = L.world.state.ai.calls.pop(); out.wishSent = call ? { bearer: /^Bearer sk-or-/.test(call.auth), model: call.body.model, userText: call.body.messages[1].content, systemMentionsPrivateData: /feeds\.example|synthetic-alice|Alice/.test(JSON.stringify(call.body)) } : null;
    const doc = shelfOf(L.world).find(d => d.kind === 'feed'); out.wishKept = doc ? { publicInDatabase: doc.public, form: doc.home.form, radioTheVisitorChose: out.wish.radioAtSubmit } : null;
    /* an answer to a question is shown as plain text */
    L.world.state.ai.content = 'Use <b>Layers</b> & then <img src=x> "Weave something in".';
    out.help = await p.evaluate(async () => { OW.guide.ai(); await new Promise(r => setTimeout(r, 400)); const q = document.querySelector('#guideIn [name=q]'); q.value = 'How do I leave a note?'; document.querySelector('#guideIn [data-a=ask]').click(); await new Promise(r => setTimeout(r, 2500)); const a = document.querySelector('#guideIn .answer'); return { shownAs: a.textContent, markupInterpreted: a.children.length > 0 }; });
    out.helpSent = (L.world.state.ai.calls.pop() || { body: { messages: [0, {}] } }).body.messages[1].content;
    await p.reload({ waitUntil: 'domcontentloaded' }); await enter(p); await sleep(2500);
    out.afterReload = { keyInMemory: await p.evaluate(() => OW.ai.key), ready: await p.evaluate(() => OW.ai.ready()) };
    await v.close(); db.clear(); }
  /* ---- the public shelf with one entry the page cannot read ---- */
  const legit = () => { db.set('weaves/GOODNOTES', { owner: 'synthetic-bob', by: 'Bob Sample', kind: 'marks', ref: '', name: 'Notes I left', public: true, home: { lat: 12.3, lon: 23.4, name: 'Testville' }, at: now - 9000, items: [{ id: 'b1', text: "Bob's synthetic note", lat: 12.3002, lon: 23.4002, at: new Date(now).toISOString() }] }); db.set('weaves/GOODFEED', { owner: 'synthetic-bob', by: 'Bob Sample', kind: 'feed', ref: 'https://feeds.example/a.json', name: 'A synthetic feed', public: true, home: { lat: 12.3, lon: 23.4, name: 'Testville' }, at: now - 8000 }); };
  const listed = async () => { const v = await L.visitor(), p = await v.open(); await enter(p); await sleep(7000); const r = await p.evaluate(() => ({ publicStreamsListed: OW.layers.list.filter(d => d.group === 'streams' && !d.own && d.id !== 'butterfly' && d.id !== 'left').map(d => d.name), notesOfOthersInWorld: OW.layers.running.get('left') && OW.layers.running.get('left').things ? OW.layers.running.get('left').things().length : 0 })); await v.close(); return r; };
  legit(); out.shelfClean = await listed();
  for (const [label, bad] of [['an entry whose kind is the word constructor', { kind: 'constructor', ref: 'x' }], ['a feed whose address has an impossible port', { kind: 'feed', ref: 'https://feeds.example:99999/a.json' }]]) { db.clear(); legit(); db.set('weaves/ODD', { owner: 'synthetic-mallory', by: 'Someone', name: 'An odd entry', public: true, home: {}, at: 0, ...bad }); (out.shelfWithOddEntry = out.shelfWithOddEntry || {})[label] = await listed(); }
  db.clear();
  /* ---- the keeper and an entry whose name holds a question mark ---- */
  { db.set('weaves/VICTIMDOC', { owner: 'synthetic-bob', by: 'Bob Sample', kind: 'feed', ref: 'https://feeds.example/a.json', name: "Bob's public feed", public: true, home: { lat: 12.3, lon: 23.4, name: 'Testville' }, at: now - 9000 });
    db.set('weaves/VICTIMDOC?x=', { owner: 'synthetic-mallory', by: 'Someone', kind: 'feed', ref: 'https://feeds.example/a.json', name: 'An entry reported to the keeper', public: true, home: { lat: 12.3, lon: 23.4, name: 'Testville' }, at: now - 8000 });
    const v = await L.visitor(), p = await v.open(); await enter(p); await sleep(5000); await signIn(p, { uid: KEEPER, name: 'Keeper Synthetic' }); await closeGuide(p); await sleep(2000);
    const t0 = Date.now(); out.keeper = { did: await p.evaluate(async () => { try { await OW.talk.unshelve('VICTIMDOC?x='); return 'the page reports success'; } catch (e) { return 'failed: ' + e.message; } }) };
    const req = L.world.since(t0).filter(e => e.method === 'PATCH').pop(); out.keeper.requestWentTo = req ? req.path.split('/documents')[1] + '  query: ' + req.query.slice(0, 120) : null;
    out.keeper.after = shelfOf(L.world).map(d => `${d.id} (${d.name}): ${d.public ? 'still public' : 'made private'}`);
    await v.close(); db.clear(); }
} catch (e) { out.error = String(e && e.stack || e); }
await L.close();
console.log(JSON.stringify(out, null, 1));
