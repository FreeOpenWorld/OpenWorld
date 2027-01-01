/* Who may do what in Open World's database: the permissions table as tests.

   Run against the Firestore emulator with a demo project (the name starts with "demo-", which the emulator never
   lets through to a real project) and people who do not exist. Each case states what the published behaviour
   promises (README.md, privacy.html) and asserts that the rules allow or refuse it.

   suite(file, { strict })   file: the rules to load. strict = false is for the rules as published today: the cases
   marked GAP describe things today's rules allow although the site promises otherwise; they are run and reported
   as "todo", so the run stays green while the gap stays visible. strict = true is for rules/firestore.proposed.rules,
   where the same cases must pass. */
import { test, describe, before, after, beforeEach } from 'node:test';
import fs from 'node:fs';
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, query, where, getDocs, limit, writeBatch } from 'firebase/firestore';

const [HOST, PORT] = (process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8085').split(':');
const A = 'aliceOwnerSynthetic0000000001', B = 'bobWriterSynthetic00000000002', C = 'carolStrangerSynthetic0000003';   // nobody real

export function suite(file, { strict }) {
  const rules = fs.readFileSync(file, 'utf8'), K = (/request\.auth\.uid == '([^']+)'/.exec(rules) || [])[1];   // the keeper's id is read from the rules, never written here
  const gap = strict ? {} : { todo: 'GAP in the rules as published: allowed today, against what the site promises' };
  let env, db;
  const as = uid => (uid ? env.authenticatedContext(uid) : env.unauthenticatedContext()).firestore();
  const now = () => Date.now();
  const weave = (owner, more = {}) => ({ owner, by: 'A name', kind: 'marks', ref: '', name: 'Notes I left', public: true, home: { lat: 12.3, lon: 23.4, name: 'Testville' }, at: now(), items: [{ id: 'n1', text: 'first note', lat: 12.3, lon: 23.4 }, { id: 'n2', text: 'second note', lat: 12.31, lon: 23.41 }], ...more });
  const word = (from, more = {}) => { const at = more.at ?? now(); return { id: `${from}_${Math.floor(at / 15000)}`, data: { weave: 'pubA', about: 'pubA/n1', title: '', owner: A, to: A, from, by: 'A name', text: 'hello', open: true, at, ...more } }; };
  const report = (from, more = {}) => { const at = more.at ?? now(); return { id: `${from}_${Math.floor(at / 60000)}`, data: { weave: 'pubA', about: 'pubA/n1', title: 'first note', why: 'something is off', from, by: 'A name', at, ...more } }; };
  /* Rules with the cap (a match for /counts/): a thing is made in one batch with its owner's count going up by one. put() does
     that wherever the rules ask for it, so every older case says what it always said; bare() writes the entry alone. */
  const capped = /match \/counts\//.test(rules), bare = (who, path, data) => setDoc(doc(as(who), path), data);
  const counted = async who => { let n = 0; await env.withSecurityRulesDisabled(async ctx => { const d = await getDoc(doc(ctx.firestore(), 'counts/' + who)); n = d.exists() ? d.data().n : 0; }); return n; };
  const seedCount = (who, n, last = 'seeded') => env.withSecurityRulesDisabled(ctx => setDoc(doc(ctx.firestore(), 'counts/' + who), { n, last }));
  const put = async (who, path, data) => { const [coll, ...rest] = path.split('/'), id = rest.join('/'); if (!capped || coll !== 'weaves' || !who || id.endsWith('-self')) return bare(who, path, data); const s = as(who), b = writeBatch(s); b.set(doc(s, 'weaves', id), data); b.set(doc(s, 'counts/' + who), { n: (await counted(who)) + 1, last: id }); return b.commit(); };
  const take = async (who, id, step = -1) => { const s = as(who), b = writeBatch(s); b.delete(doc(s, 'weaves', id)); b.set(doc(s, 'counts/' + who), { n: (await counted(who)) + step, last: id }); return b.commit(); };

  describe(`${strict ? 'proposed' : 'published'} rules: ${file.split('/').slice(-2).join('/')}`, () => {
    before(async () => { env = await initializeTestEnvironment({ projectId: 'demo-openworld', firestore: { host: HOST, port: +PORT, rules } }); if (!K) throw new Error('no keeper named in the rules'); });
    after(async () => { await env.cleanup(); });
    beforeEach(async () => {
      await env.clearFirestore();
      await env.withSecurityRulesDisabled(async ctx => { const s = ctx.firestore(), t = now();
        await setDoc(doc(s, 'weaves/pubA'), weave(A));
        await setDoc(doc(s, 'weaves/privA'), weave(A, { public: false, kind: 'feed', ref: 'https://feeds.example/a.json', name: 'A private feed', items: [] }));
        await setDoc(doc(s, `weaves/${A}-self`), weave(A, { public: false, kind: 'self', ref: '{}', name: 'me', home: {}, by: '', items: [] }));
        await setDoc(doc(s, 'weaves/pubB'), weave(B, { name: 'Bob\'s notes' }));
        await setDoc(doc(s, 'words/openBA'), { weave: 'pubA', about: 'pubA/n1', title: '', owner: A, to: A, from: B, by: 'Bob', text: 'said in public beside Alice\'s note', open: true, at: t - 60000 });
        await setDoc(doc(s, 'words/letterBA'), { weave: 'pubA', about: 'pubA/n1', title: 'first note', owner: A, to: A, from: B, by: 'Bob', text: 'a letter to Alice', open: false, at: t - 50000 });
        await setDoc(doc(s, 'words/letterAB'), { weave: 'pubA', about: 'pubA/n1', title: 'first note', owner: A, to: B, from: A, by: 'Alice', text: 'Alice answers Bob', open: false, at: t - 40000, re: 'letterBA' });
        await setDoc(doc(s, 'words/openAB'), { weave: 'pubA', about: 'pubA/n1', title: '', owner: A, to: B, from: A, by: 'Alice', text: 'Alice answers Bob in public', open: true, at: t - 30000, re: 'openBA' });
        await setDoc(doc(s, 'reports/repB'), { weave: 'pubA', about: 'pubA/n1', title: 'first note', why: 'Bob reports it', from: B, by: 'Bob', at: t - 20000 });
        await setDoc(doc(s, 'reports/repA'), { weave: 'pubB', about: 'pubB', title: 'Bob\'s notes', why: 'Alice reports it', from: A, by: 'Alice', at: t - 10000 });
      });
    });

    describe('streams and notes: private ones are their owner\'s alone', () => {
      test('a public stream can be read by a visitor who is not signed in', () => assertSucceeds(getDoc(doc(as(null), 'weaves/pubA'))));
      test('a private stream cannot be read signed out', () => assertFails(getDoc(doc(as(null), 'weaves/privA'))));
      test('a private stream can be read by its owner', () => assertSucceeds(getDoc(doc(as(A), 'weaves/privA'))));
      test('a private stream cannot be read by another signed-in visitor', () => assertFails(getDoc(doc(as(C), 'weaves/privA'))));
      test('a private stream cannot be read by the keeper', () => assertFails(getDoc(doc(as(K), 'weaves/privA'))));
      test('the private settings entry cannot be read by anybody else', () => assertFails(getDoc(doc(as(B), `weaves/${A}-self`))));
      test('the list of public streams can be asked for signed out', () => assertSucceeds(getDocs(query(collection(as(null), 'weaves'), where('public', '==', true), limit(300)))));
      test('public things of some kinds only can be asked for signed out', () => assertSucceeds(getDocs(query(collection(as(null), 'weaves'), where('public', '==', true), where('kind', 'in', ['marks', 'feed', 'made']), limit(300)))));
      test('so can the public avatars whose door lies in one of a few squares', async () => { await env.withSecurityRulesDisabled(async ctx => { for (const [id, more] of [['folkA', { public: true, ref: '14/1/2' }], ['folkB', { public: true, ref: '14/9/9' }], ['folkC', { public: false, ref: '14/1/2' }]]) await setDoc(doc(ctx.firestore(), 'weaves/' + id), weave(A, { kind: 'avatar', ...more })); }); const l = await assertSucceeds(getDocs(query(collection(as(null), 'weaves'), where('public', '==', true), where('kind', '==', 'avatar'), where('ref', 'in', ['14/1/2', '14/1/3', '']), limit(120)))); const ids = l.docs.map(d => d.id).join(); if (ids !== 'folkA') throw new Error('got ' + ids); });
      const sq = /'cells'/.test(rules) ? {} : { todo: 'squares are proposed, not published: these rules know no such field' };
      test('so can whatever is public and stands in one of a few squares', async () => { await env.withSecurityRulesDisabled(async ctx => { for (const [id, more] of [['hereA', { cells: ['12/1/2', '12/5/5'] }], ['hereB', { cells: ['12/9/9'] }], ['hereC', { public: false, cells: ['12/1/2'] }]]) await setDoc(doc(ctx.firestore(), 'weaves/' + id), weave(A, more)); }); const l = await assertSucceeds(getDocs(query(collection(as(null), 'weaves'), where('public', '==', true), where('cells', 'array-contains-any', ['12/1/2', '12/1/3']), limit(150)))); if (l.size !== 1 || l.docs[0].id !== 'hereA') throw new Error(l.docs.map(d => d.id).join()); });
      test('but not what is private and stands there', () => assertFails(getDocs(query(collection(as(C), 'weaves'), where('cells', 'array-contains-any', ['12/1/2'])))));
      test('a thing may name the squares it stands in, three hundred at most, and as a list', sq, async () => { await assertSucceeds(put(A, 'weaves/squares1', weave(A, { cells: Array.from({ length: 300 }, (_, i) => '12/1/' + i) }))); await assertFails(put(A, 'weaves/squares2', weave(A, { cells: Array.from({ length: 301 }, (_, i) => '12/1/' + i) }))); await assertFails(put(A, 'weaves/squares3', weave(A, { cells: '12/1/2' }))); await assertSucceeds(put(A, 'weaves/squares4', weave(A))); });
      test('but not the private ones of a square', () => assertFails(getDocs(query(collection(as(C), 'weaves'), where('kind', '==', 'avatar'), where('ref', 'in', ['14/1/2'])))));
      test('the whole shelf cannot be listed', () => assertFails(getDocs(collection(as(null), 'weaves'))));
      test('an owner can list their own streams, private ones included', () => assertSucceeds(getDocs(query(collection(as(A), 'weaves'), where('owner', '==', A)))));
      test('nobody else can list an owner\'s streams', () => assertFails(getDocs(query(collection(as(C), 'weaves'), where('owner', '==', A)))));
      test('the keeper cannot list an owner\'s streams either', () => assertFails(getDocs(query(collection(as(K), 'weaves'), where('owner', '==', A)))));
      test('the private ones cannot be listed by asking for public == false', () => assertFails(getDocs(query(collection(as(C), 'weaves'), where('public', '==', false)))));
    });

    describe('a thing shown to whoever has its link', () => {
      const lk = /function linked\(\)/.test(rules) ? {} : { todo: 'showing by link is proposed, not published: these rules know only public and private' };
      const seed = (more = {}) => env.withSecurityRulesDisabled(ctx => setDoc(doc(ctx.firestore(), 'weaves/linkA'), weave(A, { public: false, link: true, name: 'A house for three friends', ...more })));
      test('whoever has the link can read it, signed out', lk, async () => { await seed(); await assertSucceeds(getDoc(doc(as(null), 'weaves/linkA'))); });
      test('and signed in as somebody else', lk, async () => { await seed(); await assertSucceeds(getDoc(doc(as(C), 'weaves/linkA'))); });
      test('once its owner switches the link off, nobody else can', lk, async () => { await seed(); await assertSucceeds(updateDoc(doc(as(A), 'weaves/linkA'), { link: false })); await assertFails(getDoc(doc(as(null), 'weaves/linkA'))); await assertFails(getDoc(doc(as(C), 'weaves/linkA'))); });
      test('it cannot be found by asking for things shown by link', async () => { await seed(); await assertFails(getDocs(query(collection(as(null), 'weaves'), where('link', '==', true)))); await assertFails(getDocs(query(collection(as(C), 'weaves'), where('link', '==', true), limit(1)))); });
      test('nor by asking for its owner\'s things, or for what is not public', async () => { await seed(); await assertFails(getDocs(query(collection(as(C), 'weaves'), where('owner', '==', A)))); await assertFails(getDocs(query(collection(as(C), 'weaves'), where('public', '==', false)))); });
      test('it is not in the list of public things', async () => { await seed(); const l = await getDocs(query(collection(as(null), 'weaves'), where('public', '==', true), limit(300))); if (l.docs.some(d => d.id === 'linkA')) throw new Error('listed'); });
      test('whoever has the link cannot change it, open it to others or take it out', async () => { await seed(); for (const w of [C, B]) { await assertFails(updateDoc(doc(as(w), 'weaves/linkA'), { name: 'mine now' })); await assertFails(updateDoc(doc(as(w), 'weaves/linkA'), { public: true })); await assertFails(deleteDoc(doc(as(w), 'weaves/linkA'))); } await assertFails(updateDoc(doc(as(null), 'weaves/linkA'), { name: 'x' })); });
      test('a thing can be made with its link on, by its owner, and counted', lk, () => assertSucceeds(put(C, 'weaves/newLink', weave(C, { public: false, link: true }))));
      test('link is yes or no and nothing else', async () => { await assertFails(put(C, 'weaves/newLink', weave(C, { public: false, link: 'yes' }))); await assertFails(put(C, 'weaves/newLink', weave(C, { public: false, link: 1 }))); });
      test('a private thing stays private: no link field, nobody else reads it', () => assertFails(getDoc(doc(as(C), 'weaves/privA'))));
      test('nobody but its owner can switch the link of a private thing on, not even the keeper', async () => { await assertFails(updateDoc(doc(as(K), 'weaves/privA'), { link: true })); await assertFails(updateDoc(doc(as(C), 'weaves/privA'), { link: true })); });
      test('the keeper cannot switch the link of a public thing on', () => assertFails(updateDoc(doc(as(K), 'weaves/pubA'), { link: true })));
      test('the keeper can switch a link off, and change nothing else in the thing', lk, async () => { await seed(); await assertFails(updateDoc(doc(as(K), 'weaves/linkA'), { name: 'other words' })); await assertFails(updateDoc(doc(as(K), 'weaves/linkA'), { public: true })); await assertSucceeds(updateDoc(doc(as(K), 'weaves/linkA'), { link: false })); });
      test('nothing can be said in public beside it, and no letter written about it: it is not public', async () => { await seed(); for (const open of [true, false]) { const w = word(C, { weave: 'linkA', about: 'linkA', open, title: open ? '' : 'A house' }); await assertFails(setDoc(doc(as(C), 'words/' + w.id), w.data)); } });
      test('a floor and solid walls can be kept, within bounds', lk, async () => { const h = { lat: 1, lon: 2 }; await assertSucceeds(put(C, 'weaves/newLevel', weave(C, { public: false, home: { ...h, level: 3, solid: false } }))); await assertFails(put(C, 'weaves/newLevel2', weave(C, { public: false, home: { ...h, level: 1e6 } }))); await assertFails(put(C, 'weaves/newLevel3', weave(C, { public: false, home: { ...h, solid: 'yes' } }))); });
    });

    describe('an account at another service is only kept with a proof that it is one\'s own', () => {
      const pr = /function foreign\(/.test(rules) ? {} : { todo: 'proofs are proposed, not published: these rules take any name' }, proof = 'x'.repeat(200) + '.' + 'y'.repeat(86), away = (who, more = {}) => { const d = weave(who, { kind: 'bsky', ref: 'synthetic.bsky.social', name: 'Synthetic', ...more }); delete d.items; return d; }, old = (id, d) => env.withSecurityRulesDisabled(ctx => setDoc(doc(ctx.firestore(), 'weaves/' + id), d));
      for (const kind of ['bsky', 'masto', 'github', 'inat', 'osm', 'listen', 'commons', 'wiki', 'feed']) test(`${kind}: without a proof it is not kept, be it ever so private`, pr, async () => { await assertFails(put(C, 'weaves/newC', away(C, { kind, public: false }))); await assertFails(put(C, 'weaves/newC', away(C, { kind }))); });
      test('with one it is, and may be opened and changed', pr, async () => { await assertSucceeds(put(C, 'weaves/newC', away(C, { proof }))); await assertSucceeds(updateDoc(doc(as(C), 'weaves/newC'), { name: 'Another name' })); });
      test('a proof is a text of a proof\'s length', pr, async () => { for (const bad of ['', 'short', 5, true, ['x'.repeat(200)], 'x'.repeat(1101)]) await assertFails(put(C, 'weaves/newC', away(C, { proof: bad }))); });
      test('what was kept before there were proofs may be moved and closed, but not opened, and not made into another account', pr, async () => { await old('oldC', away(C, { public: false })); const d = doc(as(C), 'weaves/oldC'); await assertSucceeds(updateDoc(d, { name: 'Moved' })); await assertFails(updateDoc(d, { public: true })); await assertFails(updateDoc(d, { link: true })); await assertFails(updateDoc(d, { ref: 'somebody.else' })); await assertSucceeds(updateDoc(d, { public: true, proof })); });
      test('nor can something else be turned into an account', pr, async () => { await old('noteC', weave(C, { public: false })); await assertFails(updateDoc(doc(as(C), 'weaves/noteC'), { kind: 'bsky', ref: 'synthetic.bsky.social' })); });
      test('what names nobody needs none', async () => { await assertSucceeds(put(C, 'weaves/newC', weave(C))); });
    });

    describe('how many things one account may keep (the cap)', () => {
      const cap = capped ? {} : { todo: 'the cap is proposed, not published: these rules have none' };
      test('a thing cannot be made without being counted', cap, () => assertFails(bare(C, 'weaves/newC', weave(C))));
      test('a thing made together with its count is kept, and the count says one', cap, async () => { await assertSucceeds(put(C, 'weaves/newC', weave(C))); if ((await counted(C)) !== 1) throw new Error('the count is ' + (await counted(C))); });
      test('the count cannot be written by itself', cap, () => assertFails(bare(C, 'counts/' + C, { n: 1, last: 'newC' })));
      test('nor for a thing that was there before', cap, () => assertFails(bare(A, 'counts/' + A, { n: 1, last: 'pubA' })));
      test('one thing cannot be counted as none: a count that stays where it was', cap, async () => { await seedCount(C, 3); const s = as(C), b = writeBatch(s); b.set(doc(s, 'weaves/newC'), weave(C)); b.set(doc(s, 'counts/' + C), { n: 3, last: 'newC' }); await assertFails(b.commit()); });
      test('two things cannot be made on one count', cap, async () => { const s = as(C), b = writeBatch(s); b.set(doc(s, 'weaves/newC'), weave(C)); b.set(doc(s, 'weaves/newC2'), weave(C)); b.set(doc(s, 'counts/' + C), { n: 1, last: 'newC' }); await assertFails(b.commit()); });
      test('the count cannot name somebody else\'s new thing', cap, async () => { const s = as(C), b = writeBatch(s); b.set(doc(s, 'counts/' + C), { n: 1, last: 'pubB' }); await assertFails(b.commit()); });
      test('nobody writes another account\'s count', cap, async () => { const s = as(C), b = writeBatch(s); b.set(doc(s, 'weaves/newC'), weave(C)); b.set(doc(s, 'counts/' + B), { n: 1, last: 'newC' }); await assertFails(b.commit()); });
      test('at the limit nothing more can be made', cap, async () => { await seedCount(C, 150); await assertFails(put(C, 'weaves/newC', weave(C))); });
      test('one below the limit one more can', cap, async () => { await seedCount(C, 149); await assertSucceeds(put(C, 'weaves/newC', weave(C))); });
      test('the count cannot be set back by hand', cap, async () => { await seedCount(C, 150); await assertFails(bare(C, 'counts/' + C, { n: 0, last: 'seeded' })); await assertFails(updateDoc(doc(as(C), 'counts/' + C), { n: 149 })); });
      test('a counted thing is taken out together with its count going down', cap, async () => { await put(C, 'weaves/newC', weave(C)); await assertSucceeds(take(C, 'newC')); if ((await counted(C)) !== 0) throw new Error('the count is ' + (await counted(C))); });
      test('a counted thing cannot be taken out while the count stays', cap, async () => { await put(C, 'weaves/newC', weave(C)); await assertFails(deleteDoc(doc(as(C), 'weaves/newC'))); });
      test('the count cannot go down for a thing that stays', cap, async () => { await put(C, 'weaves/newC', weave(C)); await assertFails(bare(C, 'counts/' + C, { n: 0, last: 'newC' })); });
      test('nor twice for one thing', cap, async () => { await put(C, 'weaves/newC', weave(C)); await put(C, 'weaves/newC2', weave(C)); await assertFails(take(C, 'newC', -2)); });
      test('a thing from before the count can be taken out without it', cap, () => assertSucceeds(deleteDoc(doc(as(A), 'weaves/pubA'))));
      test('the settings entry is not counted', cap, async () => { await assertSucceeds(bare(C, `weaves/${C}-self`, weave(C, { public: false, kind: 'self', ref: '{}', name: 'me', home: {}, by: '', items: [] }))); await assertSucceeds(deleteDoc(doc(as(C), `weaves/${C}-self`))); });
      test('the settings entry cannot stand in for a thing in the count', cap, async () => { const s = as(C), b = writeBatch(s); b.set(doc(s, `weaves/${C}-self`), weave(C, { public: false })); b.set(doc(s, 'counts/' + C), { n: 1, last: C + '-self' }); await assertFails(b.commit()); });
      test('a count can be read by its account and by nobody else', cap, async () => { await seedCount(C, 2); await assertSucceeds(getDoc(doc(as(C), 'counts/' + C))); await assertFails(getDoc(doc(as(B), 'counts/' + C))); await assertFails(getDoc(doc(as(K), 'counts/' + C))); await assertFails(getDoc(doc(as(null), 'counts/' + C))); });
      test('a count can be removed only when it stands at none', cap, async () => { await seedCount(C, 2); await assertFails(deleteDoc(doc(as(C), 'counts/' + C))); await seedCount(C, 0); await assertSucceeds(deleteDoc(doc(as(C), 'counts/' + C))); });
      test('a count holds nothing but the number and the name', cap, async () => { const s = as(C), b = writeBatch(s); b.set(doc(s, 'weaves/newC'), weave(C)); b.set(doc(s, 'counts/' + C), { n: 1, last: 'newC', stuffing: 'x'.repeat(1000) }); await assertFails(b.commit()); });
    });

    describe('making and changing a stream', () => {
      test('a signed-in visitor can make one', () => assertSucceeds(put(C, 'weaves/newC', weave(C))));
      test('signed out, nobody can', () => assertFails(put(null, 'weaves/newX', weave(C))));
      test('not in another person\'s name', () => assertFails(put(C, 'weaves/newC', weave(A))));
      for (const [what, more] of [['an extra field', { admin: true }], ['an empty name', { name: '' }], ['a name of 61 letters', { name: 'x'.repeat(61) }], ['a signature of 41 letters', { by: 'x'.repeat(41) }], ['a kind of 13 letters', { kind: 'x'.repeat(13) }], ['an address of 601 letters', { ref: 'x'.repeat(601) }], ['301 notes', { items: Array.from({ length: 301 }, (_, i) => ({ id: 'n' + i })) }], ['public that is not yes or no', { public: 'yes' }], ['a home that is no map', { home: 'here' }], ['a time that is no number', { at: 'now' }]])
        test(`not with ${what}`, () => assertFails(put(C, 'weaves/newC', weave(C, more))));
      test('its owner can rename it', () => assertSucceeds(updateDoc(doc(as(A), 'weaves/pubA'), { name: 'Renamed' })));
      test('its owner can make it private, and public again', async () => { await assertSucceeds(updateDoc(doc(as(A), 'weaves/pubA'), { public: false })); await assertSucceeds(updateDoc(doc(as(A), 'weaves/pubA'), { public: true })); });
      test('its owner cannot hand it to somebody else', () => assertFails(updateDoc(doc(as(A), 'weaves/pubA'), { owner: B })));
      test('another visitor cannot change it', () => assertFails(updateDoc(doc(as(B), 'weaves/pubA'), { name: 'Mine now' })));
      test('another visitor cannot make it private', () => assertFails(updateDoc(doc(as(B), 'weaves/pubA'), { public: false })));
      test('its owner can remove it', () => assertSucceeds(deleteDoc(doc(as(A), 'weaves/pubA'))));
      test('another visitor cannot remove it', () => assertFails(deleteDoc(doc(as(B), 'weaves/pubA'))));
      test('the keeper cannot remove it', () => assertFails(deleteDoc(doc(as(K), 'weaves/pubA'))));
      test('GAP: an entry cannot be named with a question mark (a name that reads as part of an address)', gap, () => assertFails(put(C, 'weaves/pubA?x=', weave(C))));
      test('GAP: nobody can take another visitor\'s settings name', gap, () => assertFails(put(C, `weaves/${B}-self`, weave(C, { public: false }))));
      test('a visitor can make their own settings entry', () => assertSucceeds(put(C, `weaves/${C}-self`, weave(C, { public: false, kind: 'self', ref: '{}', name: 'me', home: {}, by: '', items: [] }))));
    });

    describe('what a stored thing may hold (proposed on 27 December 2026)', () => {
      test('a thing with every field the page writes can be made', () => assertSucceeds(put(A, 'weaves/full1', weave(A, { kind: 'made', public: false, items: [], home: { lat: 50.1, lon: 14.39, name: 'Praha', turn: 90, size: 1.5, lift: 2, form: 'pages', life: 'turn', words: 'a gate of light', made: JSON.stringify({ title: 'A gate', parts: [] }), shown: 1, first: 'The first version', versions: ['https://models.example/a.glb'] } }))));
      test('a home with a field the page does not know is refused', gap, () => assertFails(put(A, 'weaves/odd1', weave(A, { home: { lat: 1, lon: 2, stuffing: 'x'.repeat(500000) } }))));
      test('a plan far larger than any the page writes is refused', gap, () => assertFails(put(A, 'weaves/big1', weave(A, { kind: 'made', home: { lat: 1, lon: 2, made: 'x'.repeat(40001) } }))));
      test('a place off the Earth is refused', gap, () => assertFails(put(A, 'weaves/far1', weave(A, { home: { lat: 91, lon: 2 } }))));
      test('more than twelve versions are refused', gap, () => assertFails(put(A, 'weaves/ver1', weave(A, { kind: 'model', home: { lat: 1, lon: 2, versions: Array.from({ length: 13 }, (_, i) => 'https://models.example/' + i + '.glb') } }))));
      test('a time far in the future is refused', gap, () => assertFails(put(A, 'weaves/fut1', weave(A, { at: now() + 3 * 86400000 }))));
      test('the owner can still change a thing that was stored before', () => assertSucceeds(updateDoc(doc(as(A), 'weaves/pubA'), { name: 'Renamed' })));
    });

    describe('the keeper: takes public things off the shelf, removes notes, and nothing else', () => {
      test('can make a public stream private', () => assertSucceeds(updateDoc(doc(as(K), 'weaves/pubA'), { public: false })));
      test('it stays its owner\'s', async () => { await updateDoc(doc(as(K), 'weaves/pubA'), { public: false }); await assertSucceeds(getDoc(doc(as(A), 'weaves/pubA'))); await assertFails(getDoc(doc(as(K), 'weaves/pubA'))); });
      test('cannot make a private stream public', () => assertFails(updateDoc(doc(as(K), 'weaves/privA'), { public: true })));
      test('cannot rename a stream', () => assertFails(updateDoc(doc(as(K), 'weaves/pubA'), { name: 'The keeper was here' })));
      test('cannot change who it is signed by', () => assertFails(updateDoc(doc(as(K), 'weaves/pubA'), { by: 'Somebody else' })));
      test('can remove one note from a public list', () => assertSucceeds(updateDoc(doc(as(K), 'weaves/pubA'), { items: [{ id: 'n1', text: 'first note', lat: 12.3, lon: 23.4 }] })));
      test('cannot add a note', () => assertFails(updateDoc(doc(as(K), 'weaves/pubA'), { items: [...weave(A).items, { id: 'n3', text: 'the keeper\'s own', lat: 1, lon: 1 }] })));
      test('GAP: cannot put other words into a note that stays', gap, () => assertFails(updateDoc(doc(as(K), 'weaves/pubA'), { items: [{ id: 'n1', text: 'words the owner never wrote', lat: 12.3, lon: 23.4 }, { id: 'n2', text: 'second note', lat: 12.31, lon: 23.41 }] })));
      test('an ordinary visitor has none of these powers', () => assertFails(updateDoc(doc(as(C), 'weaves/pubA'), { items: [] })));
    });

    describe('letters: the two of them, and nobody else', () => {
      test('the writer can read it', () => assertSucceeds(getDoc(doc(as(B), 'words/letterBA'))));
      test('the one it is written to can read it', () => assertSucceeds(getDoc(doc(as(A), 'words/letterBA'))));
      test('an unrelated signed-in visitor cannot', () => assertFails(getDoc(doc(as(C), 'words/letterBA'))));
      test('a visitor who is not signed in cannot', () => assertFails(getDoc(doc(as(null), 'words/letterBA'))));
      test('the keeper cannot', () => assertFails(getDoc(doc(as(K), 'words/letterBA'))));
      test('the inbox: one\'s own letters can be listed', () => assertSucceeds(getDocs(query(collection(as(A), 'words'), where('to', '==', A), limit(150)))));
      test('the outbox: one\'s own letters can be listed', () => assertSucceeds(getDocs(query(collection(as(A), 'words'), where('from', '==', A), limit(150)))));
      test('another person\'s inbox cannot be listed', () => assertFails(getDocs(query(collection(as(C), 'words'), where('to', '==', A)))));
      test('another person\'s outbox cannot be listed', () => assertFails(getDocs(query(collection(as(C), 'words'), where('from', '==', A)))));
      test('the keeper cannot list anybody\'s inbox', () => assertFails(getDocs(query(collection(as(K), 'words'), where('to', '==', A)))));
      test('all letters cannot be listed by asking for open == false', () => assertFails(getDocs(query(collection(as(K), 'words'), where('open', '==', false)))));
      test('everything cannot be listed without a question', () => assertFails(getDocs(collection(as(C), 'words'))));
      test('the one it is written to can remove it', () => assertSucceeds(deleteDoc(doc(as(A), 'words/letterBA'))));
      test('its writer can remove it', () => assertSucceeds(deleteDoc(doc(as(B), 'words/letterBA'))));
      test('an unrelated visitor cannot remove it', () => assertFails(deleteDoc(doc(as(C), 'words/letterBA'))));
      test('the keeper cannot remove a letter', () => assertFails(deleteDoc(doc(as(K), 'words/letterBA'))));
      test('nobody can change what was written', () => assertFails(updateDoc(doc(as(B), 'words/letterBA'), { text: 'something else' })));
    });

    describe('words said in public', () => {
      test('every visitor can read them, signed out too', () => assertSucceeds(getDoc(doc(as(null), 'words/openBA'))));
      test('those beside one thing can be listed signed out', () => assertSucceeds(getDocs(query(collection(as(null), 'words'), where('about', '==', 'pubA/n1'), where('open', '==', true), limit(80)))));
      test('a signed-in visitor can say something beside a public thing', () => { const w = word(C); return assertSucceeds(put(C, 'words/' + w.id, w.data)); });
      test('and can write its owner a letter', () => { const w = word(C, { open: false, title: 'first note', lat: 12.3, lon: 23.4 }); return assertSucceeds(put(C, 'words/' + w.id, w.data)); });
      test('signed out, nobody can', () => { const w = word(C); return assertFails(put(null, 'words/' + w.id, w.data)); });
      test('not under another name of entry (more than four a minute)', () => { const w = word(C); return assertFails(put(C, 'words/' + C + '_1', w.data)); });
      test('not twice in the same quarter minute', async () => { const w = word(C); await assertSucceeds(put(C, 'words/' + w.id, w.data)); await assertFails(put(C, 'words/' + w.id, { ...w.data, text: 'again' })); });
      test('not in somebody else\'s name', () => { const w = word(C, { from: B }); return assertFails(put(C, 'words/' + w.id, w.data)); });
      test('not to anybody but the owner of the thing', () => { const w = word(C, { to: B }); return assertFails(put(C, 'words/' + w.id, w.data)); });
      test('not to oneself', () => { const w = word(A, { to: A }); return assertFails(put(A, 'words/' + w.id, w.data)); });
      test('not about a private thing', () => { const w = word(C, { weave: 'privA', about: 'privA' }); return assertFails(put(C, 'words/' + w.id, w.data)); });
      test('not about a thing that does not exist', () => { const w = word(C, { weave: 'nothing', about: 'nothing' }); return assertFails(put(C, 'words/' + w.id, w.data)); });
      test('not with a wrong owner beside it', () => { const w = word(C, { owner: B, to: B }); return assertFails(put(C, 'words/' + w.id, w.data)); });
      for (const [what, more] of [['an extra field', { pinned: true }], ['no text', { text: '' }], ['a text of 1001 letters', { text: 'x'.repeat(1001) }], ['a time ten minutes old', { at: Date.now() - 600000 }], ['a time ten minutes ahead', { at: Date.now() + 600000 }]])
        test(`not with ${what}`, () => { const w = word(C, more); return assertFails(put(C, 'words/' + w.id, w.data)); });
      test('the owner of the thing can answer somebody who wrote first', () => { const w = word(A, { to: B, open: false, title: 'first note', re: 'letterBA' }); return assertSucceeds(put(A, 'words/' + w.id, w.data)); });
      test('the owner cannot write to somebody who never wrote', () => { const w = word(A, { to: C, open: false, title: 'first note', re: 'letterBA' }); return assertFails(put(A, 'words/' + w.id, w.data)); });
      test('the owner cannot write first', () => { const w = word(A, { to: B, open: false, title: 'first note' }); return assertFails(put(A, 'words/' + w.id, w.data)); });
      test('GAP: words cannot be set beside one thing while naming another', gap, () => { const w = word(C, { weave: 'pubA', about: 'pubB' }); return assertFails(put(C, 'words/' + w.id, w.data)); });
      test('GAP: public words carry no piece of the thing (no title, no spot)', gap, () => { const w = word(C, { title: 'first note', lat: 12.3, lon: 23.4 }); return assertFails(put(C, 'words/' + w.id, w.data)); });
      test('their writer can remove them', () => assertSucceeds(deleteDoc(doc(as(B), 'words/openBA'))));
      test('the owner of the thing can remove them', () => assertSucceeds(deleteDoc(doc(as(A), 'words/openBA'))));
      test('the keeper can remove them', () => assertSucceeds(deleteDoc(doc(as(K), 'words/openBA'))));
      test('an unrelated visitor cannot remove them', () => assertFails(deleteDoc(doc(as(C), 'words/openBA'))));
      test('the one a public answer was given to cannot remove it (it is the owner\'s)', () => assertFails(deleteDoc(doc(as(B), 'words/openAB'))));
    });

    describe('reports: anybody signed in can send one, only the keeper reads them', () => {
      test('a signed-in visitor can send one', () => { const r = report(C); return assertSucceeds(put(C, 'reports/' + r.id, r.data)); });
      test('signed out, nobody can', () => { const r = report(C); return assertFails(put(null, 'reports/' + r.id, r.data)); });
      test('not under another name of entry (more than one a minute)', () => { const r = report(C); return assertFails(put(C, 'reports/' + C + '_1', r.data)); });
      test('not in somebody else\'s name', () => { const r = report(C, { from: B }); return assertFails(put(C, 'reports/' + r.id, r.data)); });
      for (const [what, more] of [['no reason', { why: '' }], ['a reason of 501 letters', { why: 'x'.repeat(501) }], ['an extra field', { urgent: true }], ['a time ten minutes old', { at: Date.now() - 600000 }]])
        test(`not with ${what}`, () => { const r = report(C, more); return assertFails(put(C, 'reports/' + r.id, r.data)); });
      test('the keeper can read one', () => assertSucceeds(getDoc(doc(as(K), 'reports/repB'))));
      test('the keeper can list them', () => assertSucceeds(getDocs(query(collection(as(K), 'reports'), limit(100)))));
      test('the one who sent it cannot read it back', () => assertFails(getDoc(doc(as(B), 'reports/repB'))));
      test('an unrelated visitor cannot read or list them', async () => { await assertFails(getDoc(doc(as(C), 'reports/repB'))); await assertFails(getDocs(query(collection(as(C), 'reports'), limit(1)))); });
      test('signed out, nobody can read them', () => assertFails(getDocs(collection(as(null), 'reports'))));
      test('the keeper can clear one', () => assertSucceeds(deleteDoc(doc(as(K), 'reports/repB'))));
      test('the one who sent it cannot remove it (it stays until the keeper has dealt with it)', () => assertFails(deleteDoc(doc(as(B), 'reports/repB'))));
      test('nobody can change one', () => assertFails(updateDoc(doc(as(K), 'reports/repB'), { why: 'changed' })));
    });

    describe('leaving for good: what an account can take along', () => {
      test('every stream of theirs, the settings entry included', async () => { for (const id of ['pubA', 'privA', `${A}-self`]) await assertSucceeds(deleteDoc(doc(as(A), 'weaves/' + id))); });
      test('the words and letters they wrote', async () => { await assertSucceeds(deleteDoc(doc(as(A), 'words/letterAB'))); await assertSucceeds(deleteDoc(doc(as(A), 'words/openAB'))); });
      test('the letters written to them, and what others said in public beside their things', async () => { await assertSucceeds(deleteDoc(doc(as(A), 'words/letterBA'))); await assertSucceeds(deleteDoc(doc(as(A), 'words/openBA'))); });
      test('the three questions the page asks for that are all allowed', async () => { const s = as(A); await assertSucceeds(getDocs(query(collection(s, 'words'), where('from', '==', A), limit(150)))); await assertSucceeds(getDocs(query(collection(s, 'words'), where('to', '==', A), where('open', '==', false), limit(150)))); await assertSucceeds(getDocs(query(collection(s, 'words'), where('to', '==', A), where('open', '==', true), where('owner', '==', A), limit(150)))); });
      test('not their reports: those stay with the keeper, as the privacy page says', () => assertFails(deleteDoc(doc(as(A), 'reports/repA'))));
    });

    describe('after the owner makes a public thing private', () => {
      beforeEach(() => env.withSecurityRulesDisabled(ctx => updateDoc(doc(ctx.firestore(), 'weaves/pubA'), { public: false })));
      test('a second visitor can no longer read it', () => assertFails(getDoc(doc(as(C), 'weaves/pubA'))));
      test('it is no longer in the list of public streams', async () => { const l = await getDocs(query(collection(as(null), 'weaves'), where('public', '==', true))); if (l.docs.some(d => d.id === 'pubA')) throw new Error('still listed'); });
      test('nobody can say anything new about it', () => { const w = word(C); return assertFails(put(C, 'words/' + w.id, w.data)); });
      test('what was said beside it in public can still be read (the privacy page says so)', () => assertSucceeds(getDoc(doc(as(null), 'words/openBA'))));
      test('the letters about it stay with their two people', async () => { await assertSucceeds(getDoc(doc(as(B), 'words/letterBA'))); await assertFails(getDoc(doc(as(C), 'words/letterBA'))); });
    });

    describe('everything else', () => {
      test('no other collection can be read', () => assertFails(getDoc(doc(as(A), 'users/' + A))));
      test('no other collection can be written', () => assertFails(put(A, 'users/' + A, { admin: true })));
      test('the keeper has no power over other collections', () => assertFails(put(K, 'settings/site', { open: true })));
    });
  });
}
