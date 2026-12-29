/* Open World: the journals of the avatars.

   An avatar decides for itself what to do with its day (js/life.js), and writes down in the evening what became of it. This is
   the page on which its journal is read: one day at a time, back to the day it moved in. Beside the words lies a small map
   with the way it took. A slider goes through the day, the dot on the map with it, and whatever is touched (a line, a
   place on the map) shows the other. From every place one can go there in the world itself.

   Nothing of a journal is kept anywhere: it follows from the avatar and the date, so it reads the same for everybody, and
   today's page ends where today has got to.

   OW.journal.open(id)       the journal of that avatar (as OW.folk.all names it), or of the first of yours
   OW.menu.journal(box, o)   the page itself, one of those behind the menu (js/profile.js)                              */
(function () {
  'use strict';
  const OW = window.OW, H = OW.help, L = OW.life, G = OW.geo, J = (OW.journal = {});
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, btn = (t, fn, c = 'act') => { const b = el('button', c, t); b.type = 'button'; b.onclick = fn; return b; };
  const go = s => { OW.profile.close(); if (!OW.ui.visit({ lat: s.lat, lon: s.lon, alt: 4, wide: 6 })) OW.see({ lat: s.lat, lon: s.lon }); };
  J.open = id => OW.profile.open('journal', { id });
  /* yours, whether or not they are switched on just now, and the one that was asked for */
  const mine = () => (OW.weave && OW.weave.own && OW.me && OW.me.user ? OW.weave.own().filter(c => c.shelf && c.s && c.s.kind === 'avatar') : []);
  const some = id => { const q = OW.folk && OW.folk.all.get(id); if (q) return { id, name: q.o.name, a: q.a, f: q.f, own: q.o.own }; const c = mine().find(x => x.id === id), s = c && c.s, w = s && OW.avatar.whole(s); return w ? { id, name: s.name, f: w.fig, own: true, a: OW.folk.life({ id, seed: s.id, at: s.at, lat: +s.home.lat, lon: +s.home.lon, fig: w.fig }) } : null; };
  J.count = () => mine().length;
  const rest = () => new Promise(r => setTimeout(r, 0)), day = D => new Date(D * 864e5).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  let turn = 0, close = null;

  async function page(box, o) {
    const me = ++turn, here = () => me === turn && box.isConnected; if (close) close(); close = null; const wrap = el('div', 'journal'), l = mine(), id = (o && o.id) || (l[0] && l[0].id), who = id && some(id); box.replaceChildren(wrap);
    if (!who) { wrap.append(el('h2', '', 'Journals'), el('p', 'lead', 'Every avatar keeps one. Make one, and read what it did today.'), btn('Make an avatar', () => { OW.profile.close(); OW.avatar.begin(); }, 'ring next')); return; }
    const top = el('header'), title = el('h2', '', `The journal of ${who.name}`), sheet = el('div', 'open'); wrap.append(top, sheet); top.append(title);
    if (l.length > 1 && who.own) { const s = el('div', 'pills'); for (const c of l.slice(0, 40)) { const b = btn(c.s.name, () => page(box, { id: c.id }), 'pill'); b.setAttribute('aria-pressed', c.id === id); s.append(b); } top.append(s); }
    const wait = el('p', 'fine', 'Finding the page'); sheet.append(wait); let a = who.a;
    /* one that has no places of its own yet goes to those the map shows round its house */
    if (!a.haunts.length && a.goes && a.goes.length) try { a = { ...a, haunts: L.haunts(a.goes, await OW.folk.pois(a.lat, a.lon), a) }; } catch (e) { /* then it stays in */ } if (!here()) return;
    const ms = () => OW.time.ms(), off = OW.folk.zone({ a, f: who.f }), t0 = ms(); while (!L.warm(a, t0, off, 10)) { await rest(); if (!here()) return; }
    const now = L.at(a, t0, off), first = a.born > 0 ? Math.min(a.born, now.D) : now.D - 27; let D = o && o.D ? Math.max(first, Math.min(now.D, o.D)) : now.D, map = null, timer = 0; close = () => { if (map) map.off(); map = null; cancelAnimationFrame(timer); timer = 0; };

    const show = async () => {
      if (map) map.off(); map = null; cancelAnimationFrame(timer); timer = 0; const mark = ++show.n, still = () => here() && mark === show.n, today = D === now.D, until = today ? L.at(a, ms(), off).m : Infinity, list = L.day(a, D), said = L.tell(a, D, { until, off });
      /* the date, and the way to the pages before and after it */
      const nav = el('div', 'leaf'), back = btn('‹', () => { D--; show(); }, 'ring round'), on = btn('›', () => { D++; show(); }, 'ring round'), when = el('div'); back.setAttribute('aria-label', 'The day before'); on.setAttribute('aria-label', 'The day after'); back.disabled = D <= first; on.disabled = today; when.append(el('h3', '', day(D)), el('p', 'fine', `${!today ? '' : Math.floor((ms() / 1000 + off) / 86400) > D ? 'Not over yet. ' : 'Today. '}Day ${D - first + 1}${a.born ? ' here' : ''}`)); nav.append(back, when, on); if (!today) nav.append(btn('Today', () => { D = now.D; show(); }, 'quiet'));
      const words = el('ol', 'words'), side = el('div', 'went'); sheet.replaceChildren(nav, words, side); if (!said.length) words.append(el('li', 'fine', 'Still asleep.'));

      /* ---- where it was: each place once, in the order it came there ---- */
      const spots = [], spotOf = p => spots.find(s => G.distance(s.lat, s.lon, p.lat, p.lon) < 12), home = { id: 'home', lat: a.lat, lon: a.lon, t: 'Its home', n: '⌂', tone: 'home' }; for (const it of list) if (it.stay && !it.stay.home && it.from <= until && it.doing !== 'wait' && it.stay.n && !spotOf(it.stay)) spots.push({ id: 's' + spots.length, lat: it.stay.lat, lon: it.stay.lon, t: it.stay.n, n: spots.length + 1 });
      const legs = list.filter(x => x.go && x.from <= until), marks = [home, ...spots]; let move = () => {};
      /* the words, each with its hour, and touched each shows its place */
      const rows = said.map(e => { const li = el('li'), b = el('button', 'entry'), s = e.lat !== undefined && e.n ? spotOf(e) : null; b.type = 'button'; b.append(el('small', '', L.clock(e.m)), el('span', '', e.text)); b.onclick = () => move(e.m + 0.2, true); li.append(b); if (s) { b.dataset.n = s.n; li.append(btn('Go there', () => go(s), 'quiet')); } words.append(li); return { e, li }; });
      if (today) { const cur = L.at(a, ms(), off).it; words.append(el('li', 'nowline', `${L.say(cur)}, until ${L.clock(cur.to)}.`)); } else { const n = L.next(a, D); if (n) words.append(el('li', 'nextline', n)); }

      /* ---- the map, and the day on a slider ---- */
      if (!spots.length && !legs.length) { side.append(el('p', 'fine', today ? 'It has not been out yet.' : 'It stayed in all day.')); } else {
        const frame = el('div', 'frame'), bar = el('div', 'run'), r = el('input'), play = btn('Play the day', () => (timer ? stop() : start()), 'act'), told = el('p', 'told'), from = list[0].from, end = Math.min(until, list[list.length - 1].from); r.type = 'range'; const lo = Math.floor(from), hi = Math.max(Math.ceil(end), lo + 1); r.min = lo; r.max = hi; r.step = 1; r.value = hi; r.setAttribute('aria-label', 'The hour of that day');
        map = OW.atlas.make({ label: `Where ${who.name} was`, mark: k => { const s = marks.find(x => x.id === k), it = s && list.find(x => x.stay && G.distance(x.stay.lat, x.stay.lon, s.lat, s.lon) < 12 && x.from <= until && (s.id !== 'home' || x.stay.home)); if (it) move(it.from + 0.2, true); } }); frame.append(map.el); bar.append(play, r); side.append(frame, bar, told);
        const way = legs.map(x => ({ it: x, ride: x.by !== 'foot', p: [x.go[0].lat, x.go[0].lon, x.go[1].lat, x.go[1].lon] })), put = () => map && map.set({ marks, lines: way }); put(); map.fit([[a.lat, a.lon], ...spots.map(s => [s.lat, s.lon]), ...way.flatMap(w => [[w.p[0], w.p[1]], [w.p[2], w.p[3]]])], 420);
        const along = (p, f) => { let len = 0; const c = [0]; for (let i = 2; i < p.length; i += 2) c.push((len += G.distance(p[i - 2], p[i - 1], p[i], p[i + 1]))); const to = len * f; let i = 1; while (i < c.length - 1 && c[i] < to) i++; const u = c[i] > c[i - 1] ? (to - c[i - 1]) / (c[i] - c[i - 1]) : 0; return [p[i * 2 - 2] + (p[i * 2] - p[i * 2 - 2]) * u, p[i * 2 - 1] + (p[i * 2 + 1] - p[i * 2 - 1]) * u]; };
        let at = hi; move = (m, go) => { if (go) stop(); at = Math.max(lo, Math.min(hi, m)); r.value = Math.round(at); let it = list[0]; for (const x of list) if (x.from <= at) it = x; const k = way.findIndex(w => w.it === it); let n = way.filter(w => w.it.to <= at).length, f = 0, p = it.stay || it.go[0]; if (k >= 0) { f = Math.min(1, (at - it.from) / (it.to - it.from)); const q = along(way[k].p, f); p = { lat: q[0], lon: q[1] }; n = k; } if (map) map.done(n, f).go(p.lat, p.lon).on(it.stay ? (it.stay.home ? 'home' : (spotOf(it.stay) || {}).id) : null); told.replaceChildren(el('b', '', L.clock(at)), document.createTextNode(' ' + L.say(it))); r.setAttribute('aria-valuetext', `${L.clock(at)} ${L.say(it)}`); let cur = null; for (const x of rows) { if (x.e.m <= at + 0.5) cur = x; } for (const x of rows) x.li.classList.toggle('on', x === cur); if (cur && go) cur.li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
        const stop = () => { cancelAnimationFrame(timer); timer = 0; play.textContent = 'Play the day'; }, start = () => { if (at >= hi - 1) at = lo; play.textContent = 'Pause'; let was = 0; /* what it did at home goes by quickly, its ways slowly enough to follow */ const step = t => { if (!still()) return; const dt = was ? Math.min(0.1, (t - was) / 1000) : 0; was = t; let it = list[0]; for (const x of list) if (x.from <= at) it = x; move(at + dt * (it.go ? Math.max(4, (it.to - it.from) / 3.2) : Math.max(30, Math.min(260, (it.to - it.from) / 1.4)))); if (at >= hi) return stop(); timer = requestAnimationFrame(step); }; timer = requestAnimationFrame(step); };
        r.oninput = () => move(+r.value, true); move(today ? until : lo);
        /* the real ways through the streets come one after the other */
        for (const w of way) if (!w.ride) OW.folk.route(w.it.go[0], w.it.go[1]).then(p => { if (!p || p.length < 4 || !still() || !map) return; w.p = p; put(); move(at); }, () => {}); }

      /* the places it has taken to by then */
      const fond = L.fond(a, today ? D - 1 : D); if (fond.length) { const f = el('p', 'fond'); f.append(el('span', '', 'It has taken to ')); fond.slice(0, 5).forEach((x, i) => { if (i) f.append(', '); f.append(btn(`${x.n}`, () => go(x), 'name')); }); side.append(f); }
      const q = OW.folk.all.get(id); if (today && q) side.append(btn(`Walk along with ${who.name}`, () => { OW.profile.close(); OW.folk.follow(q); })); };
    show.n = 0; await show(); }
  J.page = page; if (OW.menu) OW.menu.journal = page;
})();
