/* Open World: finding one journal among thousands.

   Every avatar keeps a journal (js/journal.js). Until 30 December 2026 the page of each showed the names of all others that were at
   hand, side by side; forty of them fitted there. This is the shelf they stand on now. It is reached from every journal, and shows
   two dozen at a time:

     near here    those who live round the spot one is at, the nearest first: the squares of the map next to one, then the rings of
                  squares further out, until enough have been found or ten kilometres are reached
     newest       those who moved in last, all over the world, back to the very first
     yours        one's own
     looking for  by the beginning of any word of its name, of its town, of what it does or likes
     surprise me  one journal drawn by lot

   Where nobody lives within those ten kilometres, and from high above, it does not stop at saying so: the newest of the whole world follow at once.

   Whoever opens the shelf wants to read, not to wait. So what is certain stands there at once, while further out it is still being asked;
   and how one gets an avatar of one's own is said below the journals, once there are any, and never alone on an empty page.

   So it makes no difference, neither to a reader nor to the free database everybody shares, how many there are: whoever looks through
   the shelf is told of those he sees and of no others.

   The database can only find whole words that were written down beforehand. So with every public avatar the beginnings of its words are
   kept, up to six letters of each, without accents and in small letters: names() makes them, js/weave.js keeps them with it. They stand
   in the field "cells", where other things name the squares they stand in, each with n/ in front. They say nothing that is not told
   openly in the avatar itself, and go when it is made private.

   OW.journals.page(box, o)   the shelf: o.how is 'near', 'new', 'own' or 'find', o.text what is looked for; o.none is called when nobody in
                              the whole world has an avatar one may read
   OW.journals.one(id)        promises what js/journal.js needs for the journal of an avatar that lives far away, or null
   OW.journals.next(who, n)   promises the few who live next to it
   OW.journals.rows(l, open)  a list of them to be read from
   OW.journals.names(s)       the beginnings of the words of an avatar as it is kept (s: its entry on the shelf)
   OW.journals.kit            words, the ways through the shelf and the small faces, for the search for everything (js/find.js)        */
(function () {
  'use strict';
  const OW = window.OW, H = OW.help, G = OW.geo, me = OW.me, S = (OW.journals = {}), FAR = ['owner', 'by', 'kind', 'ref', 'name', 'public', 'home', 'at'], PAGE = 24, RINGS = 6;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, btn = (t, fn, c = 'act') => { const b = el('button', c, t); b.type = 'button'; b.onclick = fn; return b; };
  const db = () => (OW.firebase && me && me.db ? me.db : null), here = () => ({ lat: OW.cam.lat, lon: OW.cam.lon });

  /* ---- words ----
     Small letters without accents, so that Zofie finds Žofie. Letters that are no accent but a sign of their own are written as one writes them where they are missing */
  const LIKE = { ł: 'l', ß: 'ss', đ: 'd', ð: 'd', ø: 'o', æ: 'ae', œ: 'oe', ı: 'i', þ: 'th' }, PICTURED = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u, LONG = 6;
  const words = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[łßđðøæœıþ]/g, c => LIKE[c]).split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean);
  const least = w => (PICTURED.test(w) ? 1 : 2), key = w => 'n/' + [...w].slice(0, LONG).join('');
  S.names = s => {
    const f = OW.avatar.clean(((s || {}).home || {}).made), out = new Set(); if (!f) return [];
    const take = (text, from) => { for (const w of words(text)) { const l = [...w]; for (let k = Math.min(l.length, Math.max(from, least(w))); k <= Math.min(LONG, l.length); k++) if (out.size < 160) out.add('n/' + l.slice(0, k).join('')); } };
    take(s.name, 2); take(s.home.name, 2); take(f.does, 3); for (const t of f.likes) take(t, 3); return [...out].sort();
  };
  /* does it fit: every word that was typed is the beginning of one of its words. How well: its name counts most, then its town */
  const fits = (x, typed) => { let sum = 0; for (const w of typed) { const i = [x.name, x.town, x.f.does, x.f.likes.join(' ')].findIndex(t => words(t).some(q => q.startsWith(w))); if (i < 0) return -1; sum += [4, 2, 1, 1][i]; } return sum; };

  /* ---- who they are ---- */
  const known = new Map(), keep = s => { known.delete(s.id); known.set(s.id, s); if (known.size > 600) known.delete(known.keys().next().value); return s; };
  const read = s => { const w = s && s.kind === 'avatar' ? OW.avatar.whole(s) : null, h = (s || {}).home || {}; if (!w || !isFinite(+h.lat) || !isFinite(+h.lon) || typeof s.name !== 'string') return null; return { id: 'w' + s.id, s, name: H.short(s.name, 60), f: w.fig, lat: +h.lat, lon: +h.lon, town: H.short(h.name || '', 60), at: +s.at || 0, own: !!(me && me.user && s.owner === me.user.uid) }; };
  const own = () => (OW.weave && OW.weave.own && me && me.user ? OW.weave.own().filter(c => c.shelf && c.s && c.s.kind === 'avatar').map(c => read(c.s)).filter(Boolean) : []);
  /* those that are in the world just now */
  const loaded = () => (OW.folk ? [...OW.folk.all.values()].filter(q => q.id !== 'draft' && !q.o.own).map(q => ({ id: q.id, name: q.o.name, f: q.f, lat: q.a.lat, lon: q.a.lon, town: q.o.town || '', at: +q.o.at || 0, own: false })) : []);
  const life = x => ({ id: x.id, name: x.name, f: x.f, own: x.own, town: x.town, far: true, a: OW.folk.life({ id: x.id, seed: x.s.id, at: x.at, lat: x.lat, lon: x.lon, fig: x.f }) });
  S.one = async id => { if (!/^w[\w-]{1,64}$/.test(id || '')) return null; const k = id.slice(1); let s = known.get(k); if (!s && db()) try { s = await db().one(k); } catch (e) { return null; } const x = s && read(s); if (!x) return null; keep(s); return life(x); };
  const far = (x, p) => G.distance(p.lat, p.lon, x.lat, x.lon), say = d => (d < 950 ? `${Math.max(10, Math.round(d / 10) * 10)} m` : d < 9500 ? `${(d / 1000).toFixed(1)} km` : `${Math.round(d / 1000).toLocaleString('en')} km`);

  /* ---- ways to go through the shelf ----
     Each is a source: more() promises the next ones, or none when it has come to its end. What one was told already is not told twice */
  const uniq = seen => l => l.filter(x => x && !seen.has(x.id) && seen.add(x.id));
  /* The squares next to the spot are asked about first, alone: where many live they are enough. What lies further out is asked about all at the same time and not ring after ring. Where few live that were
     nine questions, one after the other, and on a slow line or a busy phone one looked at an empty shelf until the last had been answered.
     o.bits: more() hands over what each of these steps has brought, instead of two dozen at once. sure: up to this many metres nobody else can turn up any more */
  const nearby = (at, o = {}) => { const fresh = uniq(new Set()), side = 0.99 * 40075016.7 / 16384 * Math.cos(at.lat * Math.PI / 180), ask = q => db().find('weaves', [['public', true], ['kind', 'avatar'], ['ref', q.c]], false, 60, { only: FAR, ...(q.from ? { from: q.from } : {}) }); let todo = [], ring = 0, any = false, told = false;
    return { at, async more() { if (!db()) { told = true; return fresh(loaded().filter(x => far(x, at) < 15000)).sort((a, b) => far(a, at) - far(b, at)); } /* a copy of the site without a shelf */
      const out = []; do { if (!todo.length) { const c = [], to = ring < 1 ? 1 : ring < 3 && any ? 3 : RINGS; while (ring < to) c.push(...OW.folk.ring(at.lat, at.lon, ++ring)); for (let i = 0; i < c.length; i += 30) todo.push({ c: c.slice(i, i + 30), from: null }); }
        const l = await Promise.all(todo.map(ask)); /* if one of them fails, nothing has changed, and all are asked again */ todo = todo.filter((q, i) => l[i].length === 60 && (q.from = l[i][59].id)); for (const got of l) out.push(...fresh(got.map(s => read(keep(s))))); any = any || out.length > 0; } while (!o.bits && out.length < PAGE && (todo.length || ring < RINGS));
      return out.sort((a, b) => far(a, at) - far(b, at)); }, get done() { return db() ? !todo.length && ring >= RINGS : told; }, get sure() { return db() && !todo.length ? ring * side : 0; } }; };
  const newest = () => { const fresh = uniq(new Set()); let after = null, done = false; return { async more() { const got = db() ? await db().find('weaves', [['public', true], ['kind', ['avatar']]], false, PAGE, { only: FAR, newest: true, after }) : []; done = got.length < PAGE; if (got.length) after = got[got.length - 1].at; return fresh(got.map(s => read(keep(s)))); }, get done() { return done; } }; };
  const search = text => { const typed = words(text).filter(w => [...w].length >= least(w)), at = here(), fresh = uniq(new Set()); let from = null, done = !typed.length, first = true; const lead = typed.slice().sort((a, b) => b.length - a.length)[0];
    return { typed, async more() { if (!typed.length) return []; let got = []; if (db()) { const l = await db().find('weaves', [['public', true], ['cells', [key(lead)]]], false, 60, { only: FAR, ...(from ? { from } : {}) }); done = l.length < 60; if (l.length) from = l[l.length - 1].id; got = l.map(s => read(keep(s))); } else done = true;
      /* those that are at hand are looked through as well: some were made before their words were kept with them */
      if (first) got.push(...own(), ...loaded(), ...[...known.values()].map(read)); first = false; return fresh(got.filter(x => x && fits(x, typed) >= 0)).sort((a, b) => fits(b, typed) - fits(a, typed) || far(a, at) - far(b, at)); }, get done() { return done; } }; };
  const mine = () => { let done = false; return { async more() { done = true; return own().sort((a, b) => b.at - a.at); }, get done() { return done; } }; };
  /* a lot is drawn: a name of twenty letters by chance, and whoever comes next in the order of the names */
  const lot = async not => { if (db()) for (let k = 0; k < 3; k++) { const l = await db().find('weaves', [['public', true], ['kind', 'avatar']], false, 3, { only: FAR, from: me.newId() }).catch(() => []), x = l.map(s => read(keep(s))).filter(q => q && q.id !== not)[0]; if (x) return x; } const l = [...loaded(), ...own()].filter(q => q.id !== not); return l[Math.floor(Math.random() * l.length)] || null; };
  S.kit = { words, key, least, LONG, FAR, read, keep, fits, nearby, newest, search, face: f => face(f) };
  const doors = new Map(); S.next = async (who, n = 3) => { if (doors.has(who.id)) return doors.get(who.id); const a = who.a, at = { lat: a.lat, lon: a.lon }, l = [...loaded(), ...own()].filter(x => x.id !== who.id && far(x, at) < 15000); if (l.length < n && db()) try { const got = await db().find('weaves', [['public', true], ['kind', 'avatar'], ['ref', OW.folk.ring(at.lat, at.lon, 1)]], false, 12, { only: FAR }); for (const s of got) { const x = read(keep(s)); if (x && x.id !== who.id && !l.some(q => q.id === x.id)) l.push(x); } } catch (e) { /* then those that are at hand */ } const out = l.sort((x, y) => far(x, at) - far(y, at)).slice(0, n); if (out.length) doors.set(who.id, out); return out; };

  /* ---- a small picture of each: its hair, its skin, its coat ---- */
  const svg = (n, a) => { const e = document.createElementNS('http://www.w3.org/2000/svg', n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const HAIR = { long: 'M12.4 27.5V17.4a7.6 7.6 0 0 1 15.2 0v10.1c-2.2-.6-2.6-3.2-2.6-6.6v-3.4c-3.4 0-6.3-1-7.7-3-.4 1.6-1.2 2.6-2.3 3.2v3.4c0 3.3-.5 5.8-2.6 6.3Z', short: 'M12.7 17.6a7.3 7.3 0 0 1 14.6 0c-.5-1.7-1.2-2.8-2.2-3.4-2.4.8-6.4.7-8.7-.9-1.8.7-3 2.2-3.7 4.3Z', curly: 'M12.3 18.8c-1.7-1.4-1.4-3.6 0-4.4-.3-2 1.2-3.6 2.9-3.4.7-1.7 2.9-2.3 4.4-1.3 1.6-1.1 3.9-.5 4.6 1.3 1.8-.2 3.2 1.4 2.9 3.3 1.7.8 1.9 3.1.5 4.5-.5-1.9-1.3-3-2.4-3.7-2.8.8-7.3.7-9.6-.6-1.7.8-2.8 2.300-3.300 4.300Z' };
  const face = f => { const k = f.look, s = svg('svg', { viewBox: '0 0 40 40', 'aria-hidden': 'true', class: 'face' }), put = (n, a) => s.append(svg(n, a)); put('circle', { cx: 20, cy: 20, r: 20, fill: '#5d554d' }); /* neither the darkest hair nor the lightest skin is lost on it */ if (k.cut === 'scarf') put('path', { d: 'M10.6 30c1-3 .9-7.400.9-11.600a8.500 8.500 0 0 1 17 0c0 4.200-.1 8.600.9 11.600Z', fill: k.hair }); if (k.cut === 'bun') put('circle', { cx: 20, cy: 8.6, r: 3.1, fill: k.hair }); put('path', { d: 'M7.200 36c.9-6.400 5.600-9.700 12.800-9.700S31.900 29.600 32.800 36A20 20 0 0 1 7.200 36Z', fill: k.coat }); put('path', { d: 'M17.200 22h5.600v5.200a2.800 2.800 0 0 1-5.600 0Z', fill: k.skin }); put('circle', { cx: 20, cy: 18, r: 6.7, fill: k.skin });
    if (HAIR[k.cut]) put('path', { d: HAIR[k.cut], fill: k.hair }); else if (k.cut === 'bun') put('path', { d: HAIR.short, fill: k.hair }); else if (k.cut === 'cap') put('path', { d: 'M12.900 16.400a7.200 7.200 0 0 1 14-1.200l4 1.300c.6.200.5 1-.1 1Z', fill: k.hair }); else if (k.cut === 'hat') put('path', { d: 'M9.200 16.300c0-.9 2-1.300 4.200-1.500l1-5.100c.2-.9 1-1.300 1.800-1l3.800 1 3.800-1c.8-.3 1.600.1 1.800 1l1 5.100c2.200.200 4.200.600 4.200 1.500 0 1.200-21.600 1.200-21.600 0Z', fill: k.hair }); else if (k.cut === 'scarf') put('path', { d: 'M12.900 17.600a7.200 7.200 0 0 1 14.200 0c-3-3.100-11.200-3.100-14.200 0Z', fill: k.hair }); return s; };
  const listed = l => (l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0] || '');
  S.rows = (l, open, at = here(), there = 'from here') => { const out = el('ol', 'readers'); for (const x of l) { const b = el('button', 'reader'), t = el('span'); b.type = 'button'; const d = far(x, at), town = x.town && !/^\d/.test(x.town) ? x.town : '', likes = x.f.likes.filter(OW.life.whole).slice(0, 3) /* nothing that was cut short in a copy of somebody's data */; t.append(el('b', '', x.name), el('i', '', [x.own ? 'Yours' : '', town, `${say(d)} ${there}`].filter(Boolean).join(', ')), el('i', '', likes.length ? 'Likes ' + listed(likes) : OW.life.whole(x.f.does) ? x.f.does : '')); b.append(face(x.f), t); b.onclick = () => open(x); const li = el('li'); li.append(b); out.append(li); } return out; };

  /* ---- the page ---- */
  let last = { how: '', text: '', list: null, top: 0 }, turn = 0; S.last = () => ({ how: last.how, text: last.text });
  S.page = (box, o = {}) => {
    const again = o.back && last.list, how0 = again ? last.how : o.how || (o.text ? 'find' : last.how || 'near'), me1 = ++turn, live = () => me1 === turn && box.isConnected, wrap = el('div', 'journal shelf'), top = el('header'), field = el('input'), pills = el('div', 'pills'), note = el('p', 'fine state'), list = el('div'), more = btn('Show more', () => next(), 'act'), foot = el('div', 'pair'); note.setAttribute('role', 'status');
    const open = x => { last.top = box.scrollTop; if (OW.profile.step) OW.profile.step(); OW.journal.page(box, { id: x.id, from: 'shelf' }); };
    top.append(el('h2', '', 'Journals'), el('p', 'lead', 'Every avatar keeps one: where it went, and what it thought about it.')); field.type = 'search'; field.placeholder = 'A name, a town, or something it likes'; field.setAttribute('aria-label', 'Look for a journal'); field.autocomplete = 'off'; field.spellcheck = false; field.enterKeyHint = 'search'; field.maxLength = 60; field.value = again ? last.text : o.text || (how0 === 'find' ? last.text : '');
    pills.setAttribute('role', 'group'); pills.setAttribute('aria-label', 'Which journals'); const mineN = own().length, WAYS = [['near', 'Near here'], ['new', 'Newest'], ...(mineN ? [['own', `Yours ${mineN}`]] : [])], but = new Map(WAYS.map(([k, t]) => { const b = btn(t, () => { chosen = true; field.value = ''; begin(k); }, 'pill'); pills.append(b); return [k, b]; }));
    const any = btn('Surprise me', async () => { any.disabled = true; const x = await lot(null).catch(() => null); any.disabled = false; if (!live()) return; if (x) open(x); else note.textContent = 'There is none to draw from yet.'; }, 'pill lot'); pills.append(any);
    top.append(field, pills); foot.append(more); wrap.append(top, note, list, foot); box.replaceChildren(wrap); let src = null, how = '', shown = [], waiting = [], busy = false, run = 0, alone = '', chosen = false; /* chosen: the visitor has pressed or typed something here himself */
    /* whoever has none yet is told here how to get one: after the journals, never instead of them */
    const invite = !mineN && OW.avatar ? el('footer') : null; if (invite) { invite.append(el('p', 'fine', 'One of your own would live where you put it, and write about its days.'), btn('Make an avatar', () => { OW.profile.close(); const go = () => OW.avatar.begin(); if (me && me.user) go(); else OW.weave.enter(go); }, 'act')); invite.hidden = !again; wrap.append(invite); }
    const EMPTY = { near: 'Nobody lives within ten kilometres of here yet.', new: 'No avatar is open to everybody yet.', own: 'You have none yet.', find: 'No journal fits that. Try the beginning of one word, such as a name or a town.' };
    const draw = l => { if (!l.length) return; const r = S.rows(l, open); if (list.firstChild) list.firstChild.append(...r.children); else list.append(r); shown.push(...l); if (invite) invite.hidden = false; };
    /* the next two dozen: first what was fetched already, then what the source brings. A source may bring many at once, or none and yet not be at its end */
    const next = async () => { if (busy || !src) return; busy = true; more.disabled = true; const mark = run, had = shown.length, room = () => PAGE + had - shown.length; if (!had) { note.textContent = 'Looking'; note.dataset.tone = 'load'; }
      try { while (waiting.length < room() && !src.done) { const l = await src.more(); if (mark !== run || !live()) return; waiting.push(...l); if (src.sure) { waiting.sort((a, b) => far(a, src.at) - far(b, src.at)); let k = 0; while (k < waiting.length && k < room() && far(waiting[k], src.at) < src.sure) k++; draw(waiting.splice(0, k)); } } }
      catch (e) { if (mark !== run || !live()) return; busy = false; if (invite) invite.hidden = false; more.disabled = false; more.hidden = false; more.textContent = 'Try again'; note.dataset.tone = 'warn'; note.textContent = 'The shelf does not answer just now.'; console.info('[journals]', e && e.message); return; }
      /* nobody near: then those who moved in last, wherever that was. And if there is nobody at all, whoever opened the shelf knows what to show instead */
      if (!waiting.length && !shown.length && src.done) { busy = false; if (how === 'near') return begin('new', '', EMPTY.near + ' '); if (how === 'new' && !chosen && o.none) return o.none(); busy = true; }
      draw(waiting.splice(0, room())); if (invite) invite.hidden = false; busy = false; more.disabled = false; more.textContent = 'Show more'; more.hidden = !waiting.length && src.done; delete note.dataset.tone; note.textContent = shown.length ? (more.hidden ? (shown.length === 1 ? 'One journal' : `${shown.length} journals`) + (how === 'near' ? ` within ten kilometres` : '') : how === 'near' ? `The ${shown.length} nearest` : how === 'new' ? `The ${shown.length} newest` : `The first ${shown.length}`) : EMPTY[how]; if (alone && how === 'new' && shown.length) note.textContent = alone + (shown.length === 1 ? 'This one moved in last.' : 'These moved in last.'); last.list = { shown: shown.slice(), waiting: waiting.slice(), src, said: note.textContent }; if (had && shown.length > had) { const b = list.querySelectorAll('.reader')[had]; if (b && OW.ui && OW.ui.keys && OW.ui.keys()) b.focus({ preventScroll: true }); } };
    const begin = (k, text = '', why = '') => { run++; busy = false; alone = why; how = k; shown = []; waiting = []; list.replaceChildren(); more.hidden = true; for (const [n, b] of but) b.setAttribute('aria-pressed', n === k); last = { how: k, text, list: null, top: 0 }; src = k === 'find' ? search(text) : k === 'new' ? newest() : k === 'own' ? mine() : nearby(here(), { bits: true }); if (k === 'find' && !src.typed.length) { note.textContent = 'Two letters at least.'; if (invite) invite.hidden = false; return; } next(); };
    let t = 0; const look = () => { const v = field.value.trim(); clearTimeout(t); if (v === (how === 'find' ? last.text : '')) return; chosen = true; if (v) begin('find', v); else begin('near'); }; field.oninput = () => { clearTimeout(t); t = setTimeout(look, 450); }; field.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); look(); field.blur(); } };
    if (again) { how = last.how; for (const [n, b] of but) b.setAttribute('aria-pressed', n === how); ({ src } = last.list); waiting = last.list.waiting.slice(); draw(last.list.shown); more.hidden = !waiting.length && src.done; note.textContent = last.list.said; const y = last.top; requestAnimationFrame(() => { if (live()) box.scrollTop = y; }); } else if (how0 === 'find' && field.value) begin('find', field.value.trim()); else { const k = how0 === 'find' || (how0 === 'own' && !mineN) ? 'near' : how0; begin(k === 'near' && OW.cam.agl > 60000 ? 'new' : k); /* from up there nothing is near */ }
  };
})();
