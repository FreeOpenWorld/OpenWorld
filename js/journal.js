/* Open World: the journals of the avatars.

   An avatar decides for itself what to do with its day (js/life.js), and in the evening it writes down what became of it, in its own
   voice (js/diary.js). This is the page on which its journal is read: one day at a time, back to the day it moved in. Beside the
   words lies a small map with the way it took. A slider goes through the day, the dot on the map with it. A place named in the
   text shows itself on the map, and from there one can go to it in the world. The hours of the day, one line each, are folded away below.

   Nothing of a journal is kept anywhere: it follows from the avatar and the date, so it reads the same for everybody. While a day is
   not over its page is not either; until the evening the book therefore opens at the day before.

   Whoever has no avatar reads those of the avatars that live near by. Where nobody lives, the shelf on which all of them stand opens
   instead (js/journals.js): it asks who lives a little further off, and shows the newest of the whole world if nobody does. Until the evening of
   30 December 2026 such a place got a made-up page, or, from high up and in the mountains, nothing but the button to make an avatar, as if there
   were no journals at all. The made-up page is left for a world in which nobody has an avatar yet; it is written out of the real places around, and
   says so. From every journal the way leads to the shelf, however many there are, and at its foot to those of the next neighbours.

   OW.journal.open(id)       the journal of that avatar (as OW.folk.all names it), or of the first of yours
   OW.journal.live()         one line for the menu: what is going on in it at this moment
   OW.menu.journal(box, o)   the page itself, one of those behind the menu (js/profile.js)                              */
(function () {
  'use strict';
  const OW = window.OW, H = OW.help, L = OW.life, Y = OW.diary, G = OW.geo, J = (OW.journal = {});
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, btn = (t, fn, c = 'act') => { const b = el('button', c, t); b.type = 'button'; b.onclick = fn; return b; };
  const go = s => { OW.profile.leave(); if (!OW.ui.visit({ lat: s.lat, lon: s.lon, alt: 4, wide: 6 })) OW.see({ lat: s.lat, lon: s.lon }); }, low = s => s.charAt(0).toLowerCase() + s.slice(1);
  /* a place in a sentence: a link to it that breaks with the line. A touch shows it on the map beside the words; opened in a new tab, the world begins there */
  const name = (x, fn) => { const l = el('a', 'name', x.t); l.href = `#${(+x.lat).toFixed(6)},${(+x.lon).toFixed(6)},60`; l.title = 'Show it on the map'; l.onclick = e => { if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return; e.preventDefault(); fn(x); }; return l; };
  J.open = id => OW.profile.open('journal', { id });
  /* what stands open just now, for the tab to remember while nobody looks at it (js/awake.js) */
  let at = {}; J.where = () => at;
  /* yours, whether or not they are switched on just now; those of others that live near by, the nearest first */
  const mine = () => (OW.weave && OW.weave.own && OW.me && OW.me.user ? OW.weave.own().filter(c => c.shelf && c.s && c.s.kind === 'avatar') : []);
  /* Near is where each has its home, not where it is at this hour: so of two neighbours each is found from the other, also while one of them is out */
  const NEAR = 15000, apart = (q, p) => G.distance(p.lat, p.lon, q.a.lat, q.a.lon), near = at => { const c = OW.cam; return OW.folk ? [...OW.folk.all.values()].filter(q => !q.o.own && q.id !== 'draft' && apart(q, at || c) < NEAR).sort((x, y) => apart(x, c) - apart(y, c)).slice(0, 24) : []; };
  const some = id => { const q = OW.folk && OW.folk.all.get(id); if (q) return { id, name: q.o.name, a: q.a, f: q.f, own: q.o.own }; const c = mine().find(x => x.id === id), s = c && c.s, w = s && OW.avatar.whole(s); return w ? { id, name: s.name, f: w.fig, own: true, a: OW.folk.life({ id, seed: s.id, at: s.at, lat: +s.home.lat, lon: +s.home.lon, fig: w.fig }) } : null; };
  /* nobody lives here: somebody who could. What it is like follows from the spot, so whoever looks again finds the same one */
  const could = async () => { const c = OW.cam, lat = +c.lat.toFixed(3), lon = +c.lon.toFixed(3), r = k => L.h01(`${lat}|${lon}|${k}`), pick = (k, l) => l[Math.floor(r(k) * l.length)]; if (c.agl > 60000) return null; const f = OW.avatar.clean({ v: 3, seed: 'spot' + Math.floor(r('seed') * 1e8).toString(36), born: Math.floor(Date.now() / 864e5) - 12 - Math.floor(r('born') * 60), lines: ['Hello.'], likes: [pick('like', ['old maps', 'bridges', 'trains', 'birds', 'bread', 'jazz', 'stars'])], nature: pick('nature', [['curious'], ['dreamy'], ['shy', 'curious'], ['sociable'], ['orderly', 'calm'], ['restless'], ['homely', 'dreamy'], ['calm', 'late']]), day: { up: 7, bed: 23, work: null, days: [] }, goes: ['park', 'cafe', 'view', 'library', 'museum', 'food'], haunts: [], stops: [] }); if (!f) return null;
    const a = OW.folk.life({ id: 'could', seed: f.seed, at: 0, lat, lon, fig: f }); try { a.haunts = L.haunts(a.goes, await OW.folk.pois(lat, lon), a); } catch (e) { return null; } return a.haunts.length > 2 ? { id: '', name: '', a, f, own: false } : null; };
  J.count = () => mine().length;
  J.live = () => { const l = mine(), n = near(); for (const c of l) { const q = OW.folk && OW.folk.all.get(c.id); if (q && q.now) return `${q.o.name}: ${low(L.say(q.now.it))}`; } return l.length ? `${H.short(l[0].s.name, 24)} keeps one` : n.length === 1 ? `${H.short(n[0].o.name, 24)} lives near here` : n.length ? `${n.length} avatars live near here` : 'What an avatar writes about its day'; };
  const rest = () => new Promise(r => setTimeout(r, 0)), day = D => new Date(D * 864e5).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', ...(new Date(D * 864e5).getUTCFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }), timeZone: 'UTC' });
  let turn = 0, close = null;

  async function page(box, o) {
    const me = ++turn, here = () => me === turn && box.isConnected; if (close) close(); close = null; const A = OW.journals, shelf = back => { turn++; if (close) close(); close = null; at = { how: 'shelf' }; J.where = () => ({ ...A.last() }); box.scrollTop = 0; A.page(box, { back }); }; const onShelf = q => { turn++; box.scrollTop = 0; J.where = () => ({ ...A.last() }); return A.page(box, q); }; if (A && o && (o.how || o.text)) return onShelf(o);
    const l = mine(), first0 = l[0] ? l[0].id : (near()[0] || {}).id; if (A && !(o && (o.id || o.made)) && !first0) return onShelf({ how: 'near', none: () => page(box, { made: true }) }); /* nobody is at hand: whoever there is, near or far */ J.where = () => at;
    const wrap = el('div', 'journal'), top = el('header'), sheet = el('div', 'open'); let id = (o && o.id) || first0, who = id && some(id); at = { id: id || '' }; box.replaceChildren(wrap); wrap.append(top, sheet); box.scrollTop = 0;
    /* one that lives somewhere else in the world, or that is not known yet because the page has only just opened */
    if (!who && id && A) { const wait = el('p', 'fine', 'Finding the journal'); sheet.append(wait); who = await A.one(id); if (!here()) return; wait.remove(); } if (!who && first0 && first0 !== id) { id = first0; who = some(id); at = { id }; }
    /* a name takes an s only if it is one: some are whole sentences */
    const plain = who && who.name.length < 19 && !/['’.,!?]/.test(who.name); top.append(el('h2', '', !who ? 'Journals' : plain ? `${who.name}’s journal` : who.name)); if (who && !plain) top.append(el('p', 'lead', 'Its journal'));
    const begin = el('div', 'pair'); begin.append(btn('Make an avatar', () => { OW.profile.close(); const go = () => OW.avatar.begin(); if (OW.me && OW.me.user) go(); else OW.weave.enter(go); }, 'ring next'));
    if (!who) { const wait = el('p', 'fine', 'Finding the page'); sheet.append(wait); who = await could(); if (!here()) return; wait.remove(); top.append(el('p', 'lead', who ? 'Nobody lives near here yet. If somebody did, the journal might read like this. Every avatar keeps one.' : 'Every avatar keeps one: where it went, what it thought about it, and what it wants to do tomorrow.'), begin); if (!who) return; }
    /* the way to all others stands at the head of each. Whoever has a few of his own finds those beside it */
    if (A) { const s = el('div', 'pills'); s.setAttribute('role', 'group'); s.setAttribute('aria-label', 'Whose journal'); const all = btn('All journals', () => { if (o && o.from === 'shelf') return OW.profile.back(); /* it stands one step back, as it was left */ OW.profile.step(); shelf(false); }, 'pill all'); s.append(all); if (l.length > 1 && l.length < 7) for (const c of l) { const b = btn(H.short(c.s.name, 32), () => { if (c.id !== id) OW.profile.step(); page(box, { id: c.id }); }, 'pill'); b.setAttribute('aria-pressed', c.id === id); s.append(b); } top.append(s); }
    const wait = el('p', 'fine', 'Finding the page'); sheet.append(wait); let a = who.a;
    /* one that has no places of its own yet goes to those the map shows round its house */
    if (!a.haunts.length && a.goes && a.goes.length) try { a = { ...a, haunts: L.haunts(a.goes, await OW.folk.pois(a.lat, a.lon), a) }; } catch (e) { /* then it stays in */ } if (!here()) return;
    const ms = () => OW.time.ms(), off = OW.folk.zone({ a, f: who.f }), t0 = ms(); a.zone = a.zone || who.f.zone || ''; while (!L.warm(a, t0, off, 10)) { await rest(); if (!here()) return; }
    /* the weather of those days, if it comes soon; a page can do without */
    const weather = await Promise.race([Y.weather(a.lat, a.lon), new Promise(r => setTimeout(() => r(null), 2500))]); if (!here()) return;
    const now = L.at(a, t0, off), first = a.born > 0 ? Math.min(a.born, now.D) : now.D - 27, finished = () => L.day(a, now.D).slice(-1)[0].from <= L.at(a, ms(), off).m, latest = who.id && !finished() && now.D > first ? now.D - 1 : now.D; let D = o && o.D ? Math.max(first, Math.min(now.D, o.D)) : who.id ? latest : now.D - 1, map = null, timer = 0; close = () => { if (map) map.off(); map = null; cancelAnimationFrame(timer); timer = 0; };

    const show = async () => { at = { id: id || '', D };
      if (map) map.off(); map = null; cancelAnimationFrame(timer); timer = 0; const mark = ++show.n, still = () => here() && mark === show.n, today = D === now.D, until = today ? L.at(a, ms(), off).m : Infinity, list = L.day(a, D), said = L.tell(a, D, { until, off }), leaf = Y.page(a, D, { until, off, weather, lines: who.id ? who.f.lines : [] }), sky = weather && weather.get(D);
      /* the date, and the way to the pages before and after it */
      const nav = el('div', 'leaf'), back = btn('‹', () => { D--; show(); }, 'ring round'), on = btn('›', () => { D++; show(); }, 'ring round'), when = el('div'); back.setAttribute('aria-label', 'The day before'); on.setAttribute('aria-label', 'The day after'); back.disabled = D <= first; on.disabled = today;
      when.append(el('h3', '', day(D)), el('p', 'fine', [today ? (leaf.open ? 'Today, not over yet' : 'Today') : D === now.D - 1 ? 'Yesterday' : '', a.born && who.id ? `day ${D - first + 1} here` : '', sky && !leaf.open ? Y.sky(sky) : ''].filter(Boolean).join(', ').replace(/^./, c => c.toUpperCase()))); nav.append(back, when, on); if (D < now.D - 1) nav.append(btn('The newest', () => { D = latest; show(); }, 'quiet'));

      /* ---- what it wrote ---- */
      const text = el('article', 'diary'), side = el('div', 'went'); let move = () => {}, show1 = null, km = 0; text.append(el('h3', '', leaf.title)); sheet.replaceChildren(nav, text, side);
      const touch = r => { if (!map) return go(r); if (r.m !== undefined) move(r.m + 0.2, true); else show1(r); const b = side.getBoundingClientRect(), s = box.getBoundingClientRect(); if (b.top > s.bottom - 160 || b.top < s.top - 40) side.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
      for (const q of leaf.paras) { const p = el('p'); for (const x of q) { if (typeof x === 'string') { p.append(x); continue; } p.append(name(x, touch)); } text.append(p); } if (!leaf.paras.length) text.append(el('p', '', 'Still asleep.'));
      if (today && leaf.open) { const cur = L.at(a, ms(), off).it; text.append(el('p', 'nowline', `${L.say(cur)}, until ${L.clock(cur.to)}. It goes on writing in the evening.`)); }
      else if (D === now.D - 1 && who.id) { const cur = L.at(a, ms(), off).it, p = el('p', 'nowline', `Just now: ${low(L.say(cur))}. `); p.append(btn('Today so far', () => { D = now.D; show(); }, 'quiet')); text.append(p); }

      /* ---- where it was: each place once, in the order it came there ---- */
      const spots = [], spotOf = p => spots.find(s => G.distance(s.lat, s.lon, p.lat, p.lon) < 12), home = { id: 'home', lat: a.lat, lon: a.lon, t: 'Its home', n: '⌂', tone: 'home' }; for (const it of list) if (it.stay && !it.stay.home && it.from <= until && it.doing !== 'wait' && it.stay.n && !spotOf(it.stay)) spots.push({ id: 's' + spots.length, lat: it.stay.lat, lon: it.stay.lon, t: it.stay.n, n: spots.length + 1 });
      const legs = list.filter(x => x.go && x.from <= until), marks = [home, ...spots];
      /* the hours, one line each, for whoever wants to know exactly */
      const hours = el('details', 'hours'), words = el('ol', 'words'); hours.append(el('summary', '', 'Hour by hour'), words); if (!said.length) words.append(el('li', 'fine', 'Still asleep.'));
      const rows = said.map(e => { const li = el('li'), b = el('button', 'entry'); b.type = 'button'; b.append(el('small', '', L.clock(e.m)), el('span', '', e.text)); b.onclick = () => move(e.m + 0.2, true); li.append(b); words.append(li); return { e, li }; });

      /* ---- the map, and the day on a slider ---- */
      if (!spots.length && !legs.length) { side.append(el('p', 'fine', today && leaf.open ? 'It has not been out yet.' : 'It stayed in all day, so there is no way to show.')); } else {
        const frame = el('div', 'frame'), bar = el('div', 'run'), r = el('input'), play = btn('Play the day', () => (timer ? stop() : start()), 'act'), told = el('div', 'told'), say = el('p'), there = btn('Go there', () => go(at0), 'act'), from = list[0].from, end = Math.min(until, list[list.length - 1].from); let at0 = home; r.type = 'range'; const lo = Math.floor(from), hi = Math.max(Math.ceil(end), lo + 1); r.min = lo; r.max = hi; r.step = 1; r.value = hi; r.setAttribute('aria-label', 'The hour of that day');
        map = OW.atlas.make({ label: who.name ? `Where ${who.name} was` : 'Where it was', mark: k => { const s = marks.find(x => x.id === k), it = s && list.find(x => x.stay && G.distance(x.stay.lat, x.stay.lon, s.lat, s.lon) < 12 && x.from <= until && (s.id !== 'home' || x.stay.home)); if (it) move(it.from + 0.2, true); else if (s) show1(s); } }); frame.append(map.el); bar.append(play, r); told.append(say, there); side.append(frame, bar, told);
        const way = legs.map(x => ({ it: x, ride: x.by !== 'foot', p: [x.go[0].lat, x.go[0].lon, x.go[1].lat, x.go[1].lon] })), put = () => map && map.set({ marks, lines: way }); put(); map.fit([[a.lat, a.lon], ...spots.map(s => [s.lat, s.lon]), ...way.flatMap(w => [[w.p[0], w.p[1]], [w.p[2], w.p[3]]])], 420);
        const along = (p, f) => { let len = 0; const c = [0]; for (let i = 2; i < p.length; i += 2) c.push((len += G.distance(p[i - 2], p[i - 1], p[i], p[i + 1]))); const to = len * f; let i = 1; while (i < c.length - 1 && c[i] < to) i++; const u = c[i] > c[i - 1] ? (to - c[i - 1]) / (c[i] - c[i - 1]) : 0; return [p[i * 2 - 2] + (p[i * 2] - p[i * 2 - 2]) * u, p[i * 2 - 1] + (p[i * 2 + 1] - p[i * 2 - 1]) * u]; };
        let at = hi; move = (m, own) => { if (own) stop(); there.hidden = false; at = Math.max(lo, Math.min(hi, m)); r.value = Math.round(at); let it = list[0]; for (const x of list) if (x.from <= at) it = x; const k = way.findIndex(w => w.it === it); let n = way.filter(w => w.it.to <= at).length, f = 0, p = it.stay || it.go[0]; if (k >= 0) { f = Math.min(1, (at - it.from) / (it.to - it.from)); const q = along(way[k].p, f); p = { lat: q[0], lon: q[1] }; n = k; } if (map) map.done(n, f).go(p.lat, p.lon).on(it.stay ? (it.stay.home ? 'home' : (spotOf(it.stay) || {}).id) : null); at0 = p; say.replaceChildren(el('b', '', L.clock(at)), document.createTextNode(' ' + L.say(it))); r.setAttribute('aria-valuetext', `${L.clock(at)} ${L.say(it)}`); let cur = null; for (const x of rows) { if (x.e.m <= at + 0.5) cur = x; } for (const x of rows) x.li.classList.toggle('on', x === cur); };
        /* a place it only thought of: it is shown, though it was not there on that day */
        show1 = x => { stop(); let k = marks.find(q => G.distance(q.lat, q.lon, x.lat, x.lon) < 12); if (!k) { k = { id: 'thought', lat: x.lat, lon: x.lon, t: x.t || x.n, n: '', tone: '' }; if (map) map.set({ marks: [...marks, k], lines: way }); } at0 = k; say.textContent = k.t; if (map) map.on(k.id).at(k.lat, k.lon, 700); };
        const stop = () => { cancelAnimationFrame(timer); timer = 0; play.textContent = 'Play the day'; OW.awake.free('day'); }, start = () => { if (at >= hi - 1) at = lo; play.textContent = 'Pause'; OW.awake.hold('day', 240); /* the screen of a phone stays on while one watches */ let was = 0; /* what it did at home goes by quickly, its ways slowly enough to follow */ const step = t => { if (!still()) return; const dt = was ? Math.min(0.1, (t - was) / 1000) : 0; was = t; let it = list[0]; for (const x of list) if (x.from <= at) it = x; move(at + dt * (it.go ? Math.max(4, (it.to - it.from) / 3.2) : Math.max(30, Math.min(260, (it.to - it.from) / 1.4)))); if (at >= hi) return stop(); timer = requestAnimationFrame(step); }; timer = requestAnimationFrame(step); };
        r.oninput = () => move(+r.value, true); move(hi); for (const w of way) if (!w.ride) km += (L.far(w.it.go[0], w.it.go[1]) * 1.3) / 1000; if (!(today && leaf.open)) { if (map) map.go(null); say.textContent = `${spots.length} ${spots.length === 1 ? 'place' : 'places'}, ${km.toFixed(1)} kilometres on foot`; there.hidden = true; }
        /* the real ways through the streets come one after the other */
        for (const w of way) if (!w.ride) OW.folk.route(w.it.go[0], w.it.go[1]).then(p => { if (!p || p.length < 4 || !still() || !map) return; w.p = p; put(); if (!there.hidden && at0.id === undefined) move(at); }, () => {}); }
      side.append(hours);

      /* the places it has taken to by then */
      const fond = L.fond(a, today ? D - 1 : D); if (fond.length > 1) { const f = el('p', 'fond'); f.append(el('span', '', 'It has taken to ')); fond.slice(0, 5).forEach((x, i) => { if (i) f.append(', '); f.append(name({ ...x, t: x.n }, touch)); }); side.append(f); }
      const q = who.id && OW.folk.all.get(id); if (q) { const p = el('div', 'pair'); if (OW.mind) p.append(btn(plain ? `Talk to ${who.name}` : 'Talk to it', () => { OW.profile.leave(); const w = OW.profile.way(); OW.mind.open(q, () => OW.profile.resume(w)); })); /* and from the talk back to this page */ p.append(btn('Walk along', () => { OW.profile.close(); OW.folk.follow(q); }, 'quiet')); side.append(p); } else if (who.far) side.append(btn('Go to where it lives', () => go({ lat: a.lat, lon: a.lon }))); };
    /* at the foot: the journals of the next neighbours. So one can go from door to door, all over the world */
    if (A && who.id) { const foot = el('footer', 'next'); foot.hidden = true; wrap.append(foot); A.next({ id: who.id, a }).then(n => { if (!here() || !n.length) return; foot.append(el('h4', '', n.length === 1 ? 'A neighbour’s journal' : 'The neighbours’ journals'), A.rows(n, x => page(box, { id: x.id, from: o && o.from }), { lat: a.lat, lon: a.lon }, 'away'), btn('All journals', () => shelf(o && o.from === 'shelf'), 'quiet')); foot.hidden = false; }, () => {}); }
    if (!l.length && who.id) { const own = el('footer'); own.append(el('p', 'fine', 'Every avatar keeps a journal. One of your own would live where you put it.'), begin); wrap.append(own); }
    show.n = 0; await show(); }
  J.page = page; if (OW.menu) OW.menu.journal = page;
})();
