/* Open World: who you are here, and the shelf where your streams are kept.

   Signing in is with a Google account, through a Firebase project on its no-cost plan (named in index.html). Google
   tells this page a name and a picture; nothing else is asked for and nothing is ever posted anywhere. What somebody
   weaves in while signed in is kept in that project's database, in the EU, so it follows them to any device. Each
   stream there is private (its owner alone can read it) or public (every visitor finds it in the list). The rules
   that enforce this live in the Firebase console, under Firestore, Rules; firestore.rules is the copy of them.

   Google's own code is fetched only when somebody opens the sign-in, or was signed in the last time. Everybody else
   gets the list of public streams with one plain question to the database and never loads it.

   OW.me.user       null, or { uid, name, pic }
   OW.me.ready      a promise: it is now known whether somebody is signed in
   OW.me.load()     fetch Google's part ahead of the click, so that the window it opens is not held back as a pop-up
   OW.me.signIn()   opens Google's own window. Call it straight from a click, after load() has finished
   OW.me.signOut(), OW.me.remove() (deletes the account here), OW.me.watch(fn) (told of every change)
   OW.me.db         public(kinds), near(squares) (avatars), mine(), one(id) (a thing shown by its link), put(id, stream), drop(id); and for what people say to each other (js/talk.js):
                    find(collection, [[field, value]...], signed), add(collection, id, entry), fix(...), del(collection, id)
   OW.me.self       get(), set({ ... }): a few settings that follow you, such as whether the welcome has been shown; mind(text): what avatars remember of you */
(function () {
  'use strict';
  const OW = window.OW, cfg = OW.firebase, VERSION = '13.5.1', CDN = `https://www.gstatic.com/firebasejs/${VERSION}/`, KEY = 'openworld.me';
  /* Whoever asks to be told of sign-ins after the answer is already known is told at once. Google's part is asked for
     the moment this file runs, and on a first visit after a new version, or on a slow line, its answer used to arrive
     before the files further down the page had run and begun to listen: then you were signed in, your face was at the
     top, and nothing of yours was in the world until you loaded the page again. */
  let said = false;
  const subs = new Set(), me = (OW.me = { user: null, can: !!cfg && location.protocol === 'https:', watch: fn => { subs.add(fn); if (said) Promise.resolve().then(() => { if (subs.has(fn)) try { fn(me.user); } catch (e) { console.warn(e); } }); return () => subs.delete(fn); } }); // can: not from a page opened from disk, which Google will not sign anybody in to
  let sdk = null, got = null, known; me.ready = new Promise(r => (known = r));
  /* somebody was signed in here the last time, and Google has not said yet whether they still are: a page that is opened meanwhile must not greet them as a stranger */
  me.due = () => { try { return !said && me.can && localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
  const tell = (u, unsure) => { me.user = u ? { uid: u.uid, name: (u.displayName || '').trim() || 'A weaver', pic: u.photoURL || '' } : null; try { if (u) localStorage.setItem(KEY, '1'); else if (!unsure) localStorage.removeItem(KEY); } catch (e) { /* private windows may refuse */ } said = true; known(); for (const f of [...subs]) { try { f(me.user); } catch (e) { console.warn(e); } } };
  me.load = () => sdk || (sdk = (async () => {
    const [{ initializeApp }, A] = await Promise.all([import(CDN + 'firebase-app.js'), import(CDN + 'firebase-auth.js')]), auth = A.getAuth(initializeApp(cfg));
    await new Promise(r => { let first = true; A.onAuthStateChanged(auth, u => { tell(u); if (first) { first = false; r(); } }); });
    return (got = { A, auth });
  })().catch(e => { sdk = null; throw e; }));
  me.signIn = () => { if (!got) return Promise.reject(new Error('not-ready')); const p = new got.A.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' }); return got.A.signInWithPopup(got.auth, p).then(() => me.user); };
  me.signOut = async () => { const { A, auth } = await me.load(); await A.signOut(auth); };
  me.token = async () => { const { auth } = await me.load(); return auth.currentUser ? auth.currentUser.getIdToken() : null; };
  /* Deleting an account asks Google once more who you are if the last sign-in is not fresh: that is Firebase's rule. It is
     asked first (me.sure), right at the click and before anything is deleted: after all the deleting the browser would
     hold the window back, and whoever closes it has lost nothing. An error of this first step carries the mark `first`. */
  const again = (A, u) => { const p = new A.GoogleAuthProvider(); if (u.email) p.setCustomParameters({ login_hint: u.email }); return A.reauthenticateWithPopup(u, p); };
  me.sure = async () => { try { if (!got) throw new Error('not-ready'); const { A, auth } = got, u = auth.currentUser; if (!u) return; let at = NaN; try { at = Date.parse((await u.getIdTokenResult()).authTime); /* when somebody signed in here, not on another device of theirs */ } catch (e) { /* then the window asks */ } if (!(Date.now() - at < 180000)) await again(A, u); } catch (e) { e.first = true; throw e; } };
  me.remove = async () => { const { A, auth } = await me.load(), u = auth.currentUser; if (!u) return; try { await A.deleteUser(u); } catch (e) { if (e.code !== 'auth/requires-recent-login') throw e; await again(A, u); await A.deleteUser(u); } };
  me.why = e => { const c = String((e && (e.code || e.message)) || e); return /popup-closed|cancelled-popup/.test(c) ? 'Google’s window was closed too soon' : /popup-blocked/.test(c) ? 'Your browser held back Google’s window. Allow pop-ups for this page and try again' : /unauthorized-domain/.test(c) ? 'Signing in works on the website only' : /network/.test(c) ? 'Google did not answer. Check your connection and try again' : /not-ready/.test(c) ? 'One moment: Google’s part is still on its way' : 'Signing in did not work. Try again in a moment'; };

  /* ---- the shelf: one collection, weaves, read and written with plain questions (Firestore's REST door) ---- */
  const DB = cfg ? `https://firestore.googleapis.com/v1/projects/${cfg.projectId}/databases/(default)/documents` : '';
  const enc = v => (v === null || v === undefined ? { nullValue: null } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : typeof v === 'string' ? { stringValue: v } : Array.isArray(v) ? { arrayValue: { values: v.map(enc) } } : { mapValue: { fields: Object.fromEntries(Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => [k, enc(x)])) } });
  const dec = v => ('stringValue' in v ? v.stringValue : 'booleanValue' in v ? v.booleanValue : 'integerValue' in v ? +v.integerValue : 'doubleValue' in v ? v.doubleValue : 'arrayValue' in v ? (v.arrayValue.values || []).map(dec) : 'mapValue' in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)])) : 'timestampValue' in v ? v.timestampValue : null);
  /* Whatever is not answered within twenty seconds is given up. A question that was under way when the page went out of sight is asked anew as soon as somebody is back
     (js/awake.js), for its answer may never come. What writes is never sent twice by itself */
  const ask = async (path, { method = 'GET', body, signed = true, more = '' } = {}, again = 0) => {
    const t = signed ? await me.token() : null; if (signed && !t) throw new Error('signed-out');
    const reads = method === 'GET' || /^:run(?:Aggregation)?Query$/.test(path), ac = new AbortController(), end = setTimeout(() => ac.abort(), reads ? 20000 : 45000); let woken = false; const off = reads && OW.awake ? OW.awake.onBack(() => { woken = true; ac.abort(); }) : () => {};
    try { const r = await fetch(`${DB}${path}?key=${cfg.apiKey}${more ? '&' + more : ''}`, { method, signal: ac.signal, headers: { ...(t ? { Authorization: 'Bearer ' + t } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body && JSON.stringify(body) }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); }
    catch (e) { if (woken && again < 3) return ask(path, { method, body, signed, more }, again + 1); throw ac.signal.aborted ? new Error('no answer in time') : e; } finally { clearTimeout(end); off(); }
  };
  const find = async (field, value, signed) => (await ask(':runQuery', { method: 'POST', signed, body: { structuredQuery: { from: [{ collectionId: 'weaves' }], where: { fieldFilter: { field: { fieldPath: field }, op: 'EQUAL', value: enc(value) } }, limit: 300 } } })).filter(x => x.document).map(x => ({ id: x.document.name.split('/').pop(), ...dec({ mapValue: { fields: x.document.fields } }) }));
  /* the same door for the other collections (js/talk.js): every entry of one that matches all of a few values; a new entry
     that must not exist yet; a few fields of an entry that must exist; and taking one out */
  const where = fs => { const l = fs.map(([f, v]) => ({ fieldFilter: { field: { fieldPath: f }, op: f === 'cells' ? 'ARRAY_CONTAINS_ANY' : Array.isArray(v) ? 'IN' : 'EQUAL', value: enc(v) } })); /* a list of values: any of them (thirty at most) */ return l.length > 1 ? { compositeFilter: { op: 'AND', filters: l } } : l[0]; };
  const all = async (coll, filters, signed, limit = 300, { only, from, newest, after } = {}) => (await ask(':runQuery', { method: 'POST', signed, body: { structuredQuery: { ...(only ? { select: { fields: only.map(f => ({ fieldPath: f })) } } : {}), from: [{ collectionId: coll }], ...(filters.length ? { where: where(filters) } : {}), ...(newest ? { orderBy: [{ field: { fieldPath: 'at' }, direction: 'DESCENDING' }], ...(after ? { startAt: { values: [enc(after)], before: false } } : {}) /* those older than the last one told */ } : {}), ...(from ? { orderBy: [{ field: { fieldPath: '__name__' }, direction: 'ASCENDING' }], startAt: { values: [{ referenceValue: doc(coll, from) }], before: true } } : {}), limit } } })).filter(x => x.document).map(x => ({ id: x.document.name.split('/').pop(), ...dec({ mapValue: { fields: x.document.fields } }) }));
  /* The name of an entry becomes part of an address. Anybody may name their own entries as they like, so the name is
     always written as one piece of the path (encodeURIComponent): a name with a question mark, a hash or a per cent
     sign in it then still means that entry, and cannot turn the keeper's or the owner's request towards another one. */
  const at = (coll, id) => `/${coll}/${encodeURIComponent(String(id))}`;
  /* How many things one account may keep. The database is shared and free, so its room is everybody's: without a
     limit one account could fill it. The count is an entry of its own, counts/<your id>, and the rules of the
     database (firestore.rules) let a thing be made only together with a count one higher, and taken out together with
     a count one lower, in one step that happens whole or not at all. So the count cannot be skipped or set by hand.
     Your settings entry is no thing and is not counted. Things kept before the count existed are not counted either.
     tally() answers null when the database has no count yet (rules from before the cap): then things are kept as before. */
  const CAP = 150, kept = new Set(), doc = (coll, id) => `projects/${cfg.projectId}/databases/(default)/documents/${coll}/${id}`, code = e => +(/HTTP (\d+)/.exec(String(e && e.message)) || [])[1] || 0;
  const tally = async () => { try { const d = await ask(at('counts', me.user.uid)); return { n: +dec((d.fields || {}).n || { integerValue: '0' }) || 0, time: d.updateTime || null }; } catch (e) { if (code(e) === 404) return { n: 0, time: null }; if (code(e) === 403) return null; throw e; } };
  const count = (t, step, id) => ({ update: { name: doc('counts', me.user.uid), fields: enc({ n: t.n + step, last: String(id) }).mapValue.fields }, currentDocument: t.time ? { updateTime: t.time } : { exists: false } });
  const commit = writes => ask(':commit', { method: 'POST', body: { writes } });
  const full = () => { if (OW.ui && OW.ui.toast) OW.ui.toast(`An account keeps ${CAP} things at most. Take one out first`, 9000); return new Error('full'); };
  async function put(id, d) {
    if (d && d.public === true && OW.help.coverAll) OW.help.coverAll(d);
    const plain = () => ask(at('weaves', id), { method: 'PATCH', body: { fields: enc(d).mapValue.fields } });
    if (kept.has(id) || id === selfId()) return plain();
    for (let go = 0; go < 2; go++) { /* a new thing: made and counted in one step */
      const t = await tally(); if (!t) break; if (t.n >= CAP) throw full();
      try { const r = await commit([{ update: { name: doc('weaves', id), fields: enc(d).mapValue.fields }, currentDocument: { exists: false } }, count(t, 1, id)]); kept.add(id); return r; }
      catch (e) { if (code(e) === 409 && go === 0) { let there = false; try { await ask(at('weaves', id)); there = true; } catch (x) { /* not there: the count was written from another tab meanwhile, so ask it again */ } if (there) break; continue; } if (code(e) === 400 && go === 0) continue; /* the count moved meanwhile (another tab): read it again, once */ throw e; }
    }
    const r = await plain(); kept.add(id); return r;
  }
  async function drop(id) {
    if (id !== selfId()) { const t = await tally(); if (t && t.n > 0) try { const r = await commit([{ delete: doc('weaves', id), currentDocument: { exists: true } }, count(t, -1, id)]); kept.delete(id); return r; } catch (e) { if (![400, 403, 404, 409].includes(code(e))) throw e; /* not counted, or gone already: the plain way below */ } }
    const r = await ask(at('weaves', id), { method: 'DELETE' }); kept.delete(id); return r;
  }
  me.cap = CAP;
  /* How many entries there are that fit, without fetching one: the database counts them. No further than upTo, because a count is paid for by the thousand: whoever is told
     "more than 1,000" knows enough, and a shelf of millions costs no more than that */
  const many = async (coll, filters, upTo = 1001, signed = false) => { const r = await ask(':runAggregationQuery', { method: 'POST', signed, body: { structuredAggregationQuery: { structuredQuery: { from: [{ collectionId: coll }], where: where(filters) }, aggregations: [{ alias: 'n', count: { upTo: String(upTo) } }] } } }), v = ((((r || [])[0] || {}).result || {}).aggregateFields || {}).n; if (!v) throw new Error('no count'); return +v.integerValue || 0; };
  /* The public shelf, for everybody. When the page opens, the newest things of the kinds named are asked for: public(kinds). Whatever else stands
     round the visitor is asked for by the squares it stands in: round(squares, most) (js/weave.js names them). Until 29 December 2026 the whole
     shelf was read by everybody, up to three hundred things, and from the next one on some would never have been shown. Avatars are not among
     them: there may be very many, so they come by smaller squares: near(squares, most) gives those whose door lies in one of these squares (js/folk.js names them), without
     what their houses look like inside, which is fetched one by one when somebody comes near. Where more live than may be told at once, a second
     question begins at a name drawn by lot, so that not the same ones are met by everybody. A database that refuses such a question is asked the old way. */
  const refused = e => { if (code(e) !== 400) throw e; console.info('[streams] the database does not take that question; asking the plain way'); }, FAR = ['owner', 'by', 'kind', 'ref', 'name', 'public', 'home', 'at'];
  const near = async (cells, most = 120) => { const f = [['public', true], ['kind', 'avatar'], ['ref', cells]], l = await all('weaves', f, false, most, { only: FAR }).catch(e => { refused(e); return all('weaves', f.slice(0, 2), false, most); }); if (l.length < most) return l; const seen = new Set(l.map(x => x.id)); return [...l, ...(await all('weaves', f, false, most, { only: FAR, from: me.newId() }).catch(() => [])).filter(x => !seen.has(x.id))]; };
  const shelf = async kinds => { const f = [['public', true], ['kind', kinds.slice(0, 30)]]; return all('weaves', f, false, 90, { newest: true }).catch(e => { refused(e); return all('weaves', f, false); }).catch(e => { refused(e); return find('public', true, false); }); };
  const round = (cells, most = 150) => all('weaves', [['public', true], ['cells', cells]], false, most);
  /* what others say is their account at another service is only handed on with a proof that holds (js/proofs.js), whatever asks for it */
  const proven = async l => { if (!OW.proofs || !OW.proofs.only || !OW.proofs.on) return l; const out = await OW.proofs.only(l); return Object.assign(out === l ? [...l] : out, { had: l.length, last: l[l.length - 1] }); /* how many there were, for whoever asks page by page */ };
  me.db = { public: async kinds => proven(await (kinds ? shelf(kinds) : find('public', true, false))), near, round: async (cells, most) => proven(await round(cells, most)), mine: async () => { const l = await find('owner', me.user.uid, true); for (const x of l) kept.add(x.id); return l; }, one: async id => { const d = await ask(at('weaves', id), { signed: false }), s = { id: String(id), ...dec({ mapValue: { fields: d.fields || {} } }) }; if (!(await proven([s])).length) throw new Error('HTTP 404 (nobody has shown that it is his)'); return s; }, put, drop, room: async () => { const t = await tally(); return t ? { n: t.n, cap: CAP } : null; }, uncount: () => ask(at('counts', me.user.uid), { method: 'DELETE' }).catch(() => {}),
    find: async (coll, ...a) => { const l = await all(coll, ...a); return coll === 'weaves' ? proven(l) : l; }, many, add: (coll, id, d) => ask(at(coll, id, coll === 'words' && d && d.open === true && OW.help.coverAll && OW.help.coverAll(d)), { method: 'PATCH', body: { fields: enc(d).mapValue.fields }, more: 'currentDocument.exists=false' }), del: (coll, id) => ask(at(coll, id), { method: 'DELETE' }),
    fix: (coll, id, d) => ask(at(coll, id), { method: 'PATCH', body: { fields: enc(d).mapValue.fields }, more: Object.keys(d).map(k => 'updateMask.fieldPaths=' + encodeURIComponent(k)).join('&') + '&currentDocument.exists=true' }) };
  /* A few settings of your own (has the welcome been shown), kept as one private entry on your shelf under a name only you
     have. The weaver passes it over: it is no stream. get gives null when there is none yet or it cannot be read. */
  const selfId = () => me.user.uid + '-self', own = async () => { try { const d = await ask(at('weaves', selfId())); return dec({ mapValue: { fields: d.fields || {} } }); } catch (e) { if (code(e) === 404 || code(e) === 403) return null; /* there is none yet */ throw e; } }, keepOwn = (ref, home) => ask(at('weaves', selfId()), { method: 'PATCH', body: { fields: enc({ owner: me.user.uid, by: '', kind: 'self', ref: JSON.stringify(ref).slice(0, 600), name: 'me', public: false, home, at: Date.now() }).mapValue.fields } }), said1 = d => { try { return JSON.parse((d || {}).ref || '{}') || {}; } catch (e) { return {}; } };
  me.self = { get: async () => { try { const d = await own(); return d && said1(d); } catch (e) { return null; } },
    set: async o => { const d = await own(); return keepOwn({ ...said1(d), ...o }, (d && d.home) || {}); },
    /* what avatars remember of you (js/mind.js): a longer text in the same private entry. Without an argument it is read; an error says that it could not be, and then nothing may be written over it */
    mind: async text => { const d = await own(); if (text === undefined) return ((d && d.home) || {}).made || ''; await keepOwn(said1(d), text ? { ...((d && d.home) || {}), made: text } : {}); return text; },
    drop: () => ask(at('weaves', selfId()), { method: 'DELETE' }).catch(() => {}) };
  me.newId = () => { const a = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789', r = crypto.getRandomValues(new Uint8Array(20)); return [...r].map(b => a[b % 62]).join(''); };

  let was = false; try { was = !!localStorage.getItem(KEY); } catch (e) { /* then nobody is remembered */ }
  /* Google's part did not arrive (a phone without a line): for now nobody is signed in, but it is not forgotten that somebody was, and it is asked for again. Until
     30 December 2026 one such failure made the page take its owner for a stranger, also on the next visit */
  const start = a => me.load().catch(e => { console.info('[sign-in]', (e && e.message) || e); if (!said) tell(null, true); if (a < 7) OW.awake.line(4000 * 2 ** a).then(() => { if (!me.user) start(a + 1); }); });
  if (me.can && was) start(0); else known();
})();
