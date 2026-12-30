/* Open World: avatars out and about.

   js/life.js says what an avatar does at this minute and where; js/figure.js draws people. This file is what lies between:
   it finds the way through the streets (a worker looks it up in the map that is there already), puts each avatar on it as
   far along as the minute says, and keeps a mark over it that tells its name.

   Built for many. However many avatars live round here, only those within sight of you are walked through the streets, sixty
   of them at most and the nearest first; of all others only the mark is moved now and then. A way once found is kept for
   everybody who takes it. Nothing is ever written anywhere: an avatar's day follows from what its maker chose and from the
   clock (js/life.js), so it goes on whether or not somebody looks.

   Come close on foot and it stops, turns to you and says a word, if that is its way. Its card says what it is doing and where
   it lives, opens its journal (js/journal.js), and lets you walk along with it: through the streets behind it, in by its door,
   and round its rooms.

   OW.folk.add(o)          one more: { id, seed, name, fig (js/avatar.js), lat, lon (its door), own, who, by, at, yours, talk,
                           foot, meet } gives { q, off() }
   OW.folk.stream(o)       one avatar as a thing in the list of layers (js/weave.js)
   OW.folk.others(ask)     the layer of everybody else's avatars, asked for by neighbourhood; stranger(o) and gone(id)
   OW.folk.follow(q)       walk along with it
   OW.folk.visit(q)        to its front door
   OW.folk.view(q)         from where one sees it best: a few steps before it while it is out and about, else its front door */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, L = OW.life, H = OW.help, cam = OW.cam, all = new Map(), F = (OW.folk = { all });
  const small = matchMedia('(pointer: coarse)').matches, MOST = (F.MOST = small ? 28 : 60), SEE = 1100, HIGH = 700; // figures at most; metres away and metres up at which a figure is still more than a dot
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, btn = (t, fn, c = 'act') => { const b = el('button', c, t); b.type = 'button'; b.onclick = fn; return b; }, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  if (OW.icons) OW.icons.avatar = 'M7.5 .8A3.1 3.1 0 1 0 7.5 7A3.1 3.1 0 1 0 7.5 .8ZM2 14.2C2 10.2 4.2 8.1 7.5 8.1C10.8 8.1 13 10.2 13 14.2Z';

  /* ---- ways through the streets, each found once ---- */
  const ways = new Map(), queue = []; let asking = 0; const key = p => p.lat.toFixed(5) + ',' + p.lon.toFixed(5);
  const pump = () => { while (asking < 2 && queue.length) { const w = queue.shift(); asking++; OW.world.walk([w.a.lat, w.a.lon], [w.b.lat, w.b.lon]).then(r => { const p = r && r.p; if (!p || p.length < 4) { w.none = true; return; } const n = p.length / 2, cum = new Float64Array(n); for (let i = 1; i < n; i++) cum[i] = cum[i - 1] + G.distance(p[i * 2 - 2], p[i * 2 - 1], p[i * 2], p[i * 2 + 1]); w.p = p; w.cum = cum; w.len = cum[n - 1]; }, () => { w.none = true; w.retry = performance.now() + 20000; }).finally(() => { asking--; w.done(); pump(); }); } };
  const way = (a, b) => { const k = key(a) + '>' + key(b), r = key(b) + '>' + key(a); let w = ways.get(k), back = false; if (!w && ways.has(r)) { w = ways.get(r); back = true; } if (w && w.none && w.retry && performance.now() > w.retry) { ways.delete(k); ways.delete(r); w = null; } if (!w) { w = { a, b, p: null, none: false }; w.found = new Promise(r => { w.done = r; }); ways.set(k, w); if (ways.size > 500) ways.delete(ways.keys().next().value); queue.push(w); pump(); } return { w, back }; };
  /* the same for a page that shows it on a map (js/journal.js): [lat, lon, lat, lon ...] from a to b, or null where the map shows none */
  F.route = async (a, b) => { const { w, back } = way(a, b); await w.found; if (!w.p) return null; const p = Array.from(w.p); if (!back) return p; const out = []; for (let i = p.length - 2; i >= 0; i -= 2) out.push(p[i], p[i + 1]); return out; };
  /* the spot s metres along a way, and which way one faces there */
  const along = ({ w, back }, s, out) => { const c = w.cum, n = c.length, x = clamp(back ? w.len - s : s, 0, w.len); let i = 1, j = n - 1; while (i < j) { const m = (i + j) >> 1; if (c[m] < x) i = m + 1; else j = m; } const p = w.p, f = c[i] > c[i - 1] ? (x - c[i - 1]) / (c[i] - c[i - 1]) : 0, a = i * 2 - 2, b = i * 2; out.lat = p[a] + (p[b] - p[a]) * f; out.lon = p[a + 1] + (p[b + 1] - p[a + 1]) * f; const e = (p[b + 1] - p[a + 1]) * Math.cos(out.lat * G.D2R), d = p[b] - p[a]; out.head = (Math.atan2(e, d) * G.R2D + (back ? 180 : 0) + 360) % 360; return out; };
  const end = ({ w, back }, first) => { const p = w.p, i = first !== back ? 0 : p.length - 2; return { lat: p[i], lon: p[i + 1] }; };

  /* ---- one avatar ---- */
  const lifeOf = o => { const f = o.fig, pet = f.look.pet; return { id: f.seed || o.seed || o.id, lat: o.lat, lon: o.lon, born: f.born || (o.at > 1e12 ? L.date(o.at, f.zone, o.lon) : 0), day: f.day, work: f.work, nature: f.nature && f.nature.length ? f.nature : null, ways: f.ways, goes: f.goes, wish: f.wish || null, has: f.has || null, haunts: f.haunts.map(([k, n, lat, lon]) => ({ k, n, lat, lon })), stops: (f.stops || []).map(s => (s ? { n: s[0], lat: s[1], lon: s[2] } : null)), likes: f.likes, dog: pet === 'dog' || pet === 'pale' }; };
  F.life = lifeOf;
  let fresh = true;
  F.add = o => { let house = null; const q = { id: o.id, o, f: o.fig, a: lifeOf(o), lag: 0, hold: 0, size: 0, met: -1e9, said: 0, at: null, spot: { lat: o.lat, lon: o.lon }, now: null, warm: false, h: null, z: null, look: 0 }; all.set(o.id, q); fresh = true; if (!q.a.haunts.length && q.f.goes.length) places(q); const h = { q, set(p) { Object.assign(o, p); q.f = o.fig; q.a = lifeOf(o); q.warm = false; q.bare = null; fresh = true; if (!q.a.haunts.length && q.f.goes.length) places(q); }, live() { if (OW.homes && o.fig.house && !house) house = OW.homes.add(q); return h; }, off() { if (all.get(o.id) === q) all.delete(o.id); if (house) house.off(); house = null; hush(q); fresh = true; } }; q.self = h; /* the handle. q.h is how high it stands: until 28 December 2026 both were called h, and whoever was met in the street never got a house */ return h; };
  /* What its house is like is no part of what one is told of an avatar far off: it is asked for when somebody comes near */
  const inside = q => { const o = q.o; if (!o.more || cam.agl > 400 || G.distance(cam.lat, cam.lon, o.lat, o.lon) > 220) return; const m = o.more; o.more = null; return m().then(p => { const now = all.get(o.id); if (!p) return; if (now && now.o === o) { now.self.set(p); now.self.live(); } else Object.assign(o, p); /* it was taken off the map meanwhile, and may be put back */ }).catch(() => { o.again = (o.again || 0) + 1; setTimeout(() => { o.more = m; }, Math.min(120000, 3000 * 3 ** (o.again - 1))); }); }; F.inside = inside;
  /* whoever has no places of its own (one made before there were any) goes to those the map shows nearby */
  const tiles = (lat, lon) => { const s = 16384, x = G.merc.x(lon) * s, y = G.merc.y(lat) * s, i = Math.floor(x), j = Math.floor(y), a = x - i < 0.5 ? -1 : 1, b = y - j < 0.5 ? -1 : 1; return [[i, j], [i + a, j], [i, j + b], [i + a, j + b]].filter(t => t[1] >= 0 && t[1] < s).map(([p, q]) => [((p % s) + s) % s, q]); };
  F.pois = async (lat, lon) => (await Promise.all(tiles(lat, lon).map(([x, y]) => OW.layers.poiTile(x, y).catch(() => [])))).flat();
  const places = q => { if (q.asked || G.distance(cam.lat, cam.lon, q.a.lat, q.a.lon) > 4000) return; q.asked = true; F.pois(q.a.lat, q.a.lon).then(l => { q.a = { ...q.a, haunts: L.haunts(q.f.goes, l, q.a) }; q.warm = false; }, () => { q.asked = false; }); };

  /* ---- where it is, roughly: for the mark, and to choose who is walked through the streets ---- */
  const now = () => OW.time.ms(), zone = q => L.off(q.f.zone, now()) ?? ((q.d ?? G.distance(cam.lat, cam.lon, q.a.lat, q.a.lon)) > 400000 ? Math.round(q.a.lon / 15) * 3600 : OW.time.offset), /* the clock of the town it lives in. Where that is not known (made before 28 December 2026, in the evening): the clock of the world is that of the place you are at, and one of yours who lives on another continent goes by the sun there */ moment = q => L.at(q.a, now() - q.lag, zone(q));
  F.zone = zone; /* also for one that is not switched on: { a: its life, f: its fig } */
  /* who has lived here for long has a long life to be read first (js/life.js): a few thousandths of a second in each frame, the nearest first. Until then it counts as being at home */
  const cold = []; const warming = () => { const t0 = performance.now(); while (cold.length && performance.now() - t0 < 4) { const q = cold[0]; if (!all.has(q.id) || q.warm || L.warm(q.a, now() - q.lag, zone(q), 3)) { q.warm = true; cold.shift(); fresh = true; } } };
  const rough = (q, force = true) => { if (!q.warm && !force) { if (!cold.includes(q)) cold.push(q); return q.spot; } const m = (q.now = moment(q)), it = m.it; if (it.stay) { q.spot = it.stay; return it.stay; } const [a, b] = it.go; q.spot = { lat: a.lat + (b.lat - a.lat) * m.u, lon: a.lon + (b.lon - a.lon) * m.u }; return q.spot; };

  /* ---- where exactly, and how it stands: { lat, lon, head, go, step, pose, into, sit, thing, seat, in, h (only where it is known) } or null ---- */
  const out = { lat: 0, lon: 0, head: 0 }, KIND = L.KINDS;
  /* chairs stand outside in the warm half of the year, by day */
  const warm = lat => { const l = OW.time.local(), m = l.getUTCMonth(), h = l.getUTCHours(); return h >= 9 && h < 21 && Math.abs(lat) < 60 && (Math.abs(lat) < 24 || (lat > 0 ? m > 3 && m < 9 : m < 3 || m > 9)); };
  const outdoors = (it, p) => { if (it.doing === 'wait' || it.doing === 'dog') return true; const k = it.doing === 'lunch' ? 'cafe' : it.doing, q = KIND[k]; return !!q && (q.outside || (/^(?:cafe|food|pub)$/.test(k) && warm(p.lat))); };
  const came = (q, it) => { const l = q.now.list, i = l.indexOf(it); for (let k = i - 1; k >= 0; k--) if (l[k].go) return l[k].by === 'foot' && L.far(l[k].go[1], it.stay) < 5 ? l[k] : null; return null; };
  const groups = new Map();
  /* It walks on the right of its way, each as far from the middle as is its wont. Where the way keeps so close to a house that it would walk in the wall, it walks nearer to the middle, or on the left: that is looked at a step ahead */
  const wont = q => 0.35 + 0.55 * L.h01(q.a.id + 'side'), aside = (q, p) => { const m = G.dest(p.lat, p.lon, p.head - 90, p.side), a = G.dest(m[0], m[1], p.head, 0.7), z = OW.world.heightAt(a[0], a[1]); if (z === null) return p.side; for (const s of [wont(q), 0.12, -0.45, -1]) { const c = G.dest(a[0], a[1], p.head + 90, s); if (OW.phys.free(c[0], c[1], z + 0.5, z + 1.6, 0.28)) return s; } return 0; };
  function exact(q) {
    const m = (q.now = moment(q)), it = m.it; if (q.fix) return q.fix;
    if (it.go) {
      if (it.by !== 'foot') return null; const w = way(it.go[0], it.go[1]); if (!w.w.p) return null; const T = (it.to - it.from) * 60, t = m.u * T, v = w.w.len / T, most = it.run ? 4.8 : 2.4; let s = t * v, pace = v; if (v > most) { /* longer than it looked on the map: it takes the tram for what lies between */ pace = 1.5; s = t * pace < 140 ? t * pace : (T - t) * pace < 140 ? w.w.len - (T - t) * pace : -1; if (s < 0) return null; }
      along(w, s, out); const side = (q.side ??= wont(q)), p = G.dest(out.lat, out.lon, out.head + 90, side); return { lat: p[0], lon: p[1], head: out.head, side, go: clamp(pace / 1.3, 0.55, 1), step: s, pose: it.run ? 'run' : 'stand', pet: !!it.dog };
    }
    const s = it.stay; if (s.home) return OW.homes ? OW.homes.spot(q, it, m) : null; if (!outdoors(it, s)) return null;
    /* it stands where its way ended: before the house, not in it */
    const c = came(q, it); let at = s; if (c) { const w = way(c.go[0], c.go[1]); if (w.w.p) at = end(w, false); else if (!w.w.none) return null; } if (OW.world.buildingAt(at.lat, at.lon)) return null;
    const g = groups.get(key(s)) || [q], n = g.length, i = Math.max(0, g.indexOf(q)), sec = (m.m - it.from) * 60, face = L.h01(q.a.id + s.n) * 360;
    if (/^(?:cafe|food|pub|lunch)$/.test(it.doing)) { /* two to a table, facing each other; the tables stand in a row */ const b = L.h01(s.n) * 360, T = (n + 1) >> 1, c = G.dest(at.lat, at.lon, b + 90, ((i >> 1) - (T - 1) / 2) * 1.9), a = b + (i % 2) * 180, p = G.dest(c[0], c[1], a, 0.62), two = i % 2 === 1 || i + 1 < n; return { lat: p[0], lon: p[1], head: (a + 180) % 360, go: 0, step: 0, pose: 'sit', sit: 0.46, seat: true, with: two ? g.slice(i - (i % 2), i - (i % 2) + 2) : undefined, turn: two && Math.floor(sec / 8) % 2 === i % 2 }; }
    if (n > 1 && it.doing !== 'dog') { /* company: they stand together and take turns to speak */ const r = 0.62 + 0.13 * n, a = (i / n) * 360 + L.h01(s.n) * 360, p = G.dest(at.lat, at.lon, a, r), turn = Math.floor(sec / 7) % n === i; return { lat: p[0], lon: p[1], head: (a + 180) % 360, go: 0, step: 0, pose: turn ? 'talk' : 'stand', with: g, turn }; }
    if (it.doing === 'wait') return { lat: at.lat, lon: at.lon, head: face, go: 0, step: 0, pose: 'stand' };
    /* alone in the open: a few steps, a pause to look, a few steps more */
    const leg = 34, k = Math.floor(sec / leg), f = (sec - k * leg) / 13, pt = j => { const a = L.h01(`${q.a.id}|${m.D}|${s.n}|${j}`) * 360, r = j === 0 ? 0 : 3 + 9 * L.h01(`${q.a.id}|${s.n}|${j}r`); return G.dest(at.lat, at.lon, a, r); }, A = pt(k), B = pt(k + 1), d = G.distance(A[0], A[1], B[0], B[1]), u = clamp(f, 0, 1); return { lat: A[0] + (B[0] - A[0]) * u, lon: A[1] + (B[1] - A[1]) * u, head: d > 0.2 ? G.bearing(A[0], A[1], B[0], B[1]) : face, go: f < 1 ? clamp(d / 13 / 1.3, 0.3, 1) : 0, step: u * d, pose: 'stand', pet: !!it.dog };
  }

  /* ---- a word to whoever comes close ---- */
  const talkers = new Map(), hush = q => { const t = talkers.get(q); if (t) { t.e.remove(); talkers.delete(q); } };
  const speak = (q, text, secs = 7) => { hush(q); if (talkers.size > 2) hush(talkers.keys().next().value); const e = el('p', 'spoken', text); e.setAttribute('aria-hidden', 'true'); document.body.append(e); talkers.set(q, { e, until: performance.now() + secs * 1000 }); };
  const greet = q => { const h = OW.time.local().getUTCHours(), it = q.now.it, hi = h < 5 ? 'Hello' : h < 11 ? 'Good morning' : h < 18 ? 'Hello' : 'Good evening', l = q.f.lines.filter(L.whole), n = q.said++; if (n && l.length) return l[(n - 1) % l.length]; const doing = it.run ? 'I am out for a run.' : it.go ? `I am on my way ${it.go[1].home ? 'home' : 'to ' + (it.go[1].n || 'somewhere')}.` : it.doing === 'dog' ? 'We are out for our walk.' : it.stay.home ? 'This is where I live.' : `I like it here${it.stay.n ? ', at ' + it.stay.n : ''}.`; return `${hi}, I am ${q.o.name}. ${doing}`; };

  /* ---- marks: one over every avatar, wherever it is ---- */
  const sets = [null, null], set = own => (sets[own ? 1 : 0] ||= OW.crowd.join(OW.pins.make({ icon: 'avatar', color: own ? '#f0c690' : '#d9b48a', labelRange: 260, alt: 5 }), { own, pulse: 0 }));
  const mark = q => (q.mark ||= { q, title: q.o.name, sub: '', key: q.id + '|avatar', at: q.o.at || 0, who: q.o.who || q.id, lat: q.spot.lat, lon: q.spot.lon, alt: 5, size: 0.86, moving: true, card: () => F.card(q) });
  const lift = q => { const k = mark(q), p = q.at; k.sub = q.now ? L.say(q.now.it) : ''; if (!k.cluster) k.title = q.o.name; if (p && p.z !== null) { k.lat = p.lat; k.lon = p.lon; k.abs = true; k.alt = p.z + (p.pose === 'lie' ? 1 : SITS.test(p.pose) ? 2 : 2.42) * (0.3 + 0.7 * q.f.look.tall); k.foot = k.alt - 0.35; } else { k.lat = q.spot.lat; k.lon = q.spot.lon; k.abs = false; k.alt = 5; k.foot = undefined; } };

  /* ---- every frame ---- */
  const SITS = /^(?:sit|lounge|read|eat|type|lie)$/;
  let crowd = null, tick = 9, fast = 9, live = [], marks = 0, others = '';
  const met = q => q.o.own || q.d < 90 || (q.d < 2500 && !!q.now && (!!q.now.it.go || outdoors(q.now.it, q.now.it.stay))); /* the mark of somebody else's avatar stands where it can be met: over the street, and at its door for whoever is there. Not over a town full of people asleep */
  /* whatever goes wrong with somebody's avatar, the world goes on: that one is left out, and said in the console */
  let slips = 0; F.update = dt => { try { tend(dt); } catch (e) { if (slips++ < 5) console.warn('[avatars]', e); if (slips > 200) F.update = () => {}; for (const q of all.values()) if (!q.o.own && q.now === null) all.delete(q.id); } };
  const tend = dt => {
    if (!OW.world.started) return; if (cold.length) warming(); if (OW.homes) OW.homes.update(dt); if (!all.size && !marks && !talkers.size) { if (crowd) { crowd.off(); crowd = null; } return; } tick += dt; fast += dt; const low = cam.agl < HIGH && !(cam.flight && cam.agl > 400);
    if (F.ride && OW.controls.ride !== ride) F.ride = null; /* somebody else leads now, in by a door or out of it: one no longer walks along, and it is drawn again */
    if (tick > 0.45 || fresh) { tick = 0; const near = []; groups.clear();
      for (const q of all.values()) { const p = rough(q, q.warm || !!q.fix), e = q.at || p, d = G.distance(cam.lat, cam.lon, e.lat, e.lon); q.d = d; /* from where it really is, if that is known: on its way that may be a hundred metres from the straight line, and it was not heard then */ if (q.o.more) inside(q); if (!q.now) continue; if (!q.a.haunts.length && q.f.goes.length && !q.asked) places(q); if (q.fix || (low && d < SEE + 200)) near.push(q); if (q.now.it.stay && !q.now.it.stay.home && !q.fix) { const k = key(q.now.it.stay); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(q); } }
      if (cold.length > 1) cold.sort((x, y) => x.d - y.d);
      for (const g of groups.values()) g.sort((a, b) => (a.a.id < b.a.id ? -1 : 1)); near.sort((a, b) => (b.fix ? 1 : 0) - (a.fix ? 1 : 0) || a.d - b.d); live = near.filter(q => q.now).slice(0, MOST); const on = new Set(live); for (const q of all.values()) if (!on.has(q)) { q.at = null; q.size = 0; }
      const seen = [...all.values()].filter(q => !q.o.own && met(q)).map(q => q.id).join();
      if (fresh || marks !== all.size || seen !== others) { fresh = false; marks = all.size; others = seen; for (const own of [false, true]) { const l = [...all.values()].filter(q => !!q.o.own === own && !q.fix && !q.o.quiet && met(q)); if (l.length || sets[own ? 1 : 0]) { const s = set(own), items = l.map(q => { lift(q); return mark(q); }); s.set(OW.crowd.dress(s, items)); } } } }
    if (!live.length && !crowd) { if (fast > 0.5) { fast = 0; lifted(); } return; }
    const list = [], w = [0, 0, 0], walker = cam.agl < 30 && !cam.flight, T = performance.now();
    for (const q of live) {
      let p = q.d < SEE || q.fix ? exact(q) : null; if (p && p.in === undefined && q.d > SEE) p = null;
      if (p) { const was = q.at, hop = !was || G.distance(was.lat, was.lon, p.lat, p.lon) > 8; /* how high the ground is there: looked up a few times a second, and followed softly */
        if (p.side !== undefined) { if (hop || (q.feel = (q.feel || 0) - dt) < 0) { q.feel = 0.25 + 0.1 * L.h01(q.id); q.want = aside(q, p); if (hop) { q.side = q.want; p = exact(q); } } q.side += clamp(q.want - q.side, -dt * 0.9, dt * 0.9); }
        if (p.h !== undefined) q.z = q.h = p.h; else if (hop || (q.look -= dt) < 0) { q.look = 0.22 + 0.1 * L.h01(q.id); const g = OW.world.heightAt(p.lat, p.lon); q.h = g === null ? null : OW.phys.road(p.lat, p.lon, hop || q.h === null ? g + 1 : q.h) ?? g; } if (q.h === null || q.h === undefined) { q.at = null; continue; } if (hop || q.z === null) q.z = q.h; else q.z += (q.h - q.z) * Math.min(1, dt * 9);
        let head = p.head, pose = p.pose, go = p.go || 0;
        /* somebody is close: it stops and turns to them */
        const d = walker ? G.distance(cam.lat, cam.lon, p.lat, p.lon) : 1e9, ups = Math.abs(cam.h - 1.7 - q.z) < 2.2; if (q.f.ways.talk > 0 && d < 3.4 && ups && !q.fix && !q.o.quiet && pose !== 'lie' && !(F.ride && F.ride.q === q) && T - q.met > 45000 && cam.speed < 4) { q.met = T; q.hold = 9 + q.f.ways.talk * 2; speak(q, greet(q), 8); } if (q.hold > 0) { q.hold -= dt; if (d > 6.5) q.hold = Math.min(q.hold, 0.4); if (go > 0.05) q.lag += dt * 1000; go = 0; if (!SITS.test(pose)) { /* whoever sits stays seated, and speaks from there */ if (d < 9) head = G.bearing(p.lat, p.lon, cam.lat, cam.lon); pose = talkers.has(q) ? 'talk' : 'stand'; } } else if (q.lag > 0) q.lag = Math.max(0, q.lag - dt * 550); /* and then it walks a little faster, until it is on time again */
        if (p.with && walker && d < 16 && p.turn && !talkers.has(q) && q.f.ways.talk > 0) { const l = q.f.lines.filter(L.whole); if (l.length) speak(q, l[Math.floor((q.now.m * 60) / (7 * p.with.length)) % l.length], 6.5); }
        if (hop || q.head === undefined) q.head = head; else q.head = (q.head + ((((head - q.head + 540) % 360) + 360) % 360 - 180) * Math.min(1, dt * 6) + 360) % 360;
        q.gait = hop ? go : (q.gait || 0) + (go - (q.gait || 0)) * Math.min(1, dt * 7); q.at = { lat: p.lat, lon: p.lon, z: q.z, pose, in: p.in, e: p.e, s: p.z, go: q.gait, sit: p.sit }; q.size = Math.min(1, q.size + dt * 3); if (F.ride && F.ride.q === q && F.ride.near) continue; /* one looks out of its own eyes, so to speak */ const look = pose === 'sit' && /^(?:shopping|umbrella|laptop|pack|bag|guitar|flowers)$/.test(q.f.look.carry) ? (q.bare ||= { ...q.f.look, carry: 'none' }) : p.e !== undefined && q.f.look.carry !== 'phones' ? (q.bare ||= { ...q.f.look, carry: 'none' }) : q.f.look;
        OW.frame.toWorld(p.lat, p.lon, q.z, w); list.push({ x: w[0], y: w[1], z: w[2], head: q.head, step: p.step || 0, go: q.gait, pose, into: p.into, sit: p.sit, thing: SITS.test(pose) ? p.thing : '', in: !!p.in, seat: !!p.seat, look, seed: L.h01(q.id) * 40, pet: !!p.pet, size: q.size }); }
      else { q.at = null; q.size = 0; q.head = undefined; } q.lost = !p && q.now.it.go ? (q.lost || 0) + dt : 0; /* a way that the map does not show */
    }
    if (list.length && !crowd) crowd = OW.figure.crowd(MOST); if (crowd) crowd.put(list); if (fast > 0.1) { fast = 0; lifted(); }
    const card = talkers.size && innerWidth > 820 && document.querySelector('#card'), edge = card && !card.hidden ? card.getBoundingClientRect().left - 134 : 1e9; /* an open card beside it: what it says stands to the left of that */
    for (const [q, t] of talkers) { const p = q.at; if (T > t.until || !p) { hush(q); continue; } const at = up => { OW.frame.toWorld(p.lat, p.lon, p.z + up * q.f.look.tall, w); return OW.pins.project(w[0], w[1], w[2]); }, sits = SITS.test(p.pose), s = at(sits ? 1.5 : 1.98); if (!s || q.d > 40) { t.e.hidden = true; continue; } t.e.hidden = false; const slim = innerWidth <= 820, top = slim ? 250 : 160, chin = s[1] < top - 20 && at(sits ? 1.02 : 1.47); /* no room above its head, as over a card on a phone: then below its chin, not across its face */
      t.e.style.transform = `translate(${clamp(s[0], 130, Math.max(130, Math.min(innerWidth - 130, edge)))}px,${chin ? Math.max(chin[1], top - 110) : clamp(s[1], top, Math.max(top, innerHeight - (slim ? 300 : 190)))}px) translate(-50%, ${chin ? 0 : -100}%)`; /* never over the name of the place nor over the bars */ }
  };
  const lifted = () => { for (const s of sets) if (s && s.items.length) { for (const k of s.items) lift(k.q); s.lift(); } };

  /* ================================================================ walking along with it ================================================================
     Out of doors the camera keeps behind it, only as far off as there is free air between the two: it never goes where nothing was looked for first. At home it comes in by the
     door, walks in its footsteps, and while it sits stands where the room gives the best view of it. Into a museum or an office it does not go: it waits outside. And when it
     takes the tram the camera goes along above the roofs. A drag looks round it; any step of your own lets go */
  const wrap = a => ((((a + 180) % 360) + 360) % 360) - 180, eased = u => { const v = clamp(u, 0, 1); return v * v * (3 - 2 * v); };
  F.ride = null; F.along = q => !!F.ride && F.ride.q === q;
  const homely = q => { const it = q.now && q.now.it; return !!it && !!it.stay && !!it.stay.home; };
  /* what the camera has to do just now */
  const state = q => { const it = q.now.it; return homely(q) ? (OW.homes && OW.homes.room(q) ? 'room' : 'wait') : q.at ? 'out' : it.go && (it.by !== 'foot' || q.lost > 2) ? 'over' : 'wait'; };
  /* open ground before a place it has gone into, with the way there free */
  const outside = s => { for (const r of [5, 8, 12, 17, 24, 33, 45]) for (let k = 0; k < 12; k++) { const p = G.dest(s.lat, s.lon, k * 30 + r, r), g = OW.world.heightAt(p[0], p[1]); if (g !== null && OW.phys.free(p[0], p[1], g + 0.5, g + 2.1, 0.45)) return { lat: p[0], lon: p[1], agl: 2.1 }; } return { lat: s.lat, lon: s.lon, agl: 45 }; };
  /* how far one can go back from its head in a direction before something is in the way */
  const back = (s, h, way, a, most) => { let ok = 0; for (let d = 0.35; d <= most + 0.01; d += Math.max(0.2, d * 0.07)) { const v = G.dest(s.lat, s.lon, way, d * Math.cos(a)), up = h + d * Math.sin(a); if (!OW.phys.free(v[0], v[1], up - 0.22, up + 0.22, 0.26)) break; ok = d; } return ok; };
  F.follow = (q, asked) => {
    if (!q.now) rough(q); if (OW.ui) OW.ui.card(null); if (asked !== true && !q.at && !F.sure(q)) return void Promise.race([F.found(q), OW.net.wait(1500)]).then(() => { if (all.has(q.id)) F.follow(q, true); }); /* first its way */ const go = v => OW.controls.flyTo({ exact: true, ...v, done: () => start(q) }), o = q.o;
    if (homely(q)) { const m = q.homeOf, k = o.fig.house; if (m && (m.plan ? OW.indoor.on && OW.indoor.on.X === m.plan.X : m.h.kind === 'cabin' && m.d < 5)) return start(q); const p = OW.homes ? OW.homes.before(o, k ? k.turn : 0, { foot: true }) : { lat: o.lat, lon: o.lon, agl: 1.7, head: 0 }; return G.distance(cam.lat, cam.lon, p.lat, p.lon) < 8 && cam.agl < 8 ? start(q) : go({ lat: p.lat, lon: p.lon, agl: p.agl, heading: p.head, pitch: 2, look: { lat: o.lat, lon: o.lon, up: 1.5 } }); }
    if (!q.at) { /* from far away: straight to where it will be on its way, a few steps behind it */ const time = OW.controls.takes(G.distance(cam.lat, cam.lon, q.spot.lat, q.spot.lon), Math.max(1.5, cam.agl), 2.1), p = soon(q, time) || exact(q); if (p) { const h = p.head ?? 0, v = G.dest(p.lat, p.lon, h + 180, 3); return go({ lat: v[0], lon: v[1], agl: 2.1, heading: h, pitch: -6, time }); } }
    const s = q.at || q.spot, k = state(q); if (k === 'over') { const b = G.dest(s.lat, s.lon, 200, 60); return go({ lat: b[0], lon: b[1], agl: 75, heading: 20, pitch: -45 }); } if (k === 'wait') return go({ ...outside(s), look: { lat: s.lat, lon: s.lon, up: 2 } });
    if (G.distance(cam.lat, cam.lon, s.lat, s.lon) < 14 && cam.agl < 14 && !OW.indoor.on) return start(q); const head = q.head ?? 0, v = G.dest(s.lat, s.lon, head + 180, Math.max(1.2, back(s, q.at.z + 1.6, head + 180, 0.1, 4.8))); go({ lat: v[0], lon: v[1], agl: 2.1, heading: head, pitch: -6 }); };
  const start = (q, still = false) => { if (!all.has(q.id)) return; if (OW.ui) { OW.ui.card(null); if (!still) OW.ui.toast(`You walk along with ${q.o.name}. Drag to look round, step to let go.`, 6000); } const s = q.at || q.spot, d = G.distance(cam.lat, cam.lon, s.lat, s.lon);
    F.ride = { q, kind: '', turn: 0, nod: 0, swing: 0, want: 0, look: cam.heading, last: [cam.heading, cam.pitch], far: 4.8, d: clamp(d, 0.4, 4.8), told: '', blend: 1, t: 0, trail: [], v: 0 }; if (d < 14) blend(F.ride); cam.flight = null; /* one that was still under way, to its door for instance, would wait and go on once one lets go */ cam.mode = 'fly'; cam.hold = null; cam.aim = null; cam.fresh = null; OW.controls.ride = ride; if (OW.ui) OW.ui.mode(); };
  const blend = R => { R.from = { lat: cam.lat, lon: cam.lon, h: cam.h }; R.blend = 0; }, tellOnce = (R, t) => { if (R.told !== t) { R.told = t; if (OW.ui) OW.ui.toast(t, 6500); } };
  const flyOn = (q, v) => { F.ride = null; OW.controls.flyTo({ exact: true, ...v, done: () => start(q, true) }); return true; };
  function ride(dt, zoom) {
    const R = F.ride, q = R && R.q, C = OW.controls; if (!q || !all.has(q.id) || !q.now || C.keys.size || C.touch.x || C.touch.y || C.touch.up || cam.mode !== 'fly') { F.ride = null; return false; }
    const k = state(q), was = [cam.lat, cam.lon], it = q.now.it, says = () => `${q.o.name}: ${L.say(it)}, until ${L.clock(it.to)}`; R.t += dt; R.turn += wrap(cam.heading - R.last[0]); R.nod = clamp(R.nod + cam.pitch - R.last[1], -70, 45); /* what a drag has turned, which swings back by itself */ if (!C.held) { const f = Math.exp(-dt * 0.5); R.turn *= f; R.nod *= f; } R.far = clamp(R.far * Math.exp(zoom * 0.7), 1.6, 40);
    if (k !== R.kind) { const from = R.kind; R.kind = k; R.near = false; R.trail = []; R.goal = R.path = R.sat = null; R.t = 0;
      if (k === 'out' && from) { const s = q.at, d = G.distance(cam.lat, cam.lon, s.lat, s.lon); if (d > 45 || cam.agl > 25) { const v = G.dest(s.lat, s.lon, (q.head ?? 0) + 180, 3); return flyOn(q, { lat: v[0], lon: v[1], agl: 2.2, heading: q.head ?? 0, pitch: -6 }); } R.d = 0.5; if (from === 'room') { R.look = q.head ?? R.look; R.blend = 1; } else blend(R); }
      if (k === 'room') { const r = OW.homes.room(q), here = r.from(cam.lat, cam.lon), inn = (r.m.plan ? OW.indoor.on && OW.indoor.on.X === r.m.plan.X && OW.indoor.level === r.m.level : G.distance(cam.lat, cam.lon, q.o.lat, q.o.lon) < 9 && Math.abs(cam.h - 1.62 - r.y) < 1.2) && r.nav.floor(here[0], here[1]); R.pos = r.nav.near(inn ? here : r.door); R.v = 0; R.blend = 1; R.fresh = !inn; if (!inn) { R.look = (r.turn + 180) % 360; R.turn = R.nod = 0; } }
      if (k === 'wait') { R.blend = 1; const s = q.spot, d = G.distance(cam.lat, cam.lon, s.lat, s.lon); if (from === 'room' || OW.indoor.on || d > 60 || cam.agl > 20) { const p = homely(q) || from === 'room' ? OW.homes.before(q.o, q.f.house ? q.f.house.turn : 0, { foot: true }) : outside(s); if (d > 30 && from !== 'room') return flyOn(q, { lat: p.lat, lon: p.lon, agl: p.agl, look: { lat: s.lat, lon: s.lon, up: 2 } }); R.stand = { lat: p.lat, lon: p.lon, h: (OW.world.heightAt(p.lat, p.lon) ?? cam.ground) + p.agl }; } else R.stand = { lat: cam.lat, lon: cam.lon, h: cam.h }; }
      if (k === 'over') { R.base = { lat: cam.lat, lon: cam.lon, h: cam.h }; R.sky = null; } }
    let lat, lon, h, look, pitch;
    if (k === 'room') {
      /* ---- in its rooms: in its footsteps while it goes about, and then where one sees it best ---- */
      const r = OW.homes.room(q), here = q.at && q.at.e !== undefined, a = here ? [q.at.e, q.at.s] : R.pos, y = (q.head ?? 0) * G.D2R; if (r.m.plan) r.m.plan.soon = r.m.level;
      if (here) { const T = R.trail, l = T[T.length - 1]; if (!l || Math.hypot(a[0] - l[0], a[1] - l[1]) > 0.12) { T.push(a); if (T.length > 160) T.shift(); } let goal = R.goal || R.pos;
        if (q.at.go > 0.12) { let left = 1.75, i = T.length - 1, g = null; while (i > 0 && !g) { const d = Math.hypot(T[i][0] - T[i - 1][0], T[i][1] - T[i - 1][1]); if (d >= left) g = [T[i][0] + ((T[i - 1][0] - T[i][0]) * left) / d, T[i][1] + ((T[i - 1][1] - T[i][1]) * left) / d]; else left -= d; i--; } goal = g || (Math.hypot(a[0] - R.pos[0], a[1] - R.pos[1]) > 2.4 ? T[0] : R.pos); R.sat = null; }
        else if (!R.sat || Math.hypot(a[0] - R.sat[0], a[1] - R.sat[1]) > 0.45) { goal = r.nav.vantage(a, [Math.sin(y), -Math.cos(y)], R.pos) || R.pos; R.sat = a; }
        if (!R.goal || Math.hypot(goal[0] - R.goal[0], goal[1] - R.goal[1]) > 0.22) { R.goal = goal; R.path = (r.nav.path(R.pos, r.nav.near(goal)) || []).slice(1); }
        const far = () => { let n = 0, p = R.pos; for (const x of R.path) { n += Math.hypot(x[0] - p[0], x[1] - p[1]); p = x; } return n; }, along = m => { while (m > 0 && R.path.length) { const x = R.path[0], d = Math.hypot(x[0] - R.pos[0], x[1] - R.pos[1]); if (d <= m) { R.pos = x; R.path.shift(); m -= d; } else { R.pos = [R.pos[0] + ((x[0] - R.pos[0]) * m) / d, R.pos[1] + ((x[1] - R.pos[1]) * m) / d]; m = 0; } } };
        const len = far(); if (R.fresh) { R.fresh = false; if (len > 9) along(len - 5); } /* in a large house one need not go all the way from the door */ R.v += (clamp(len * 1.1, 0, 2.1) - R.v) * Math.min(1, dt * 4); along(R.v * dt); }
      const near = Math.hypot(a[0] - R.pos[0], a[1] - R.pos[1]), high = !here ? 1.4 : q.at.pose === 'lie' ? 0.75 : SITS.test(q.at.pose) ? 1.15 : 1.35 * q.f.look.tall, w = r.to(R.pos), to = near > 0.3 ? (Math.atan2(a[0] - R.pos[0], R.pos[1] - a[1]) * G.R2D + 360) % 360 : R.look;
      R.near = here && near < 0.55; R.look = (R.look + wrap(to - R.look) * Math.min(1, dt * 3.2) + 360) % 360; lat = w[0]; lon = w[1]; h = r.y + 1.62; look = R.look + R.turn; pitch = clamp(near > 0.3 ? Math.atan2(high - 1.62, Math.max(1.2, near)) * G.R2D * 0.8 + R.nod : R.nod, -75, 50); R.told = '';
    } else if (k === 'out') {
      /* ---- in the open, behind it; and where there is no room behind it, at its side ---- */
      const s = q.at, h0 = s.z + 1.55 * q.f.look.tall, shut = !OW.phys.free(s.lat, s.lon, h0 - 0.4, h0 + 0.1, 0.1); R.air = shut ? 0 : (R.air || 0) + dt;
      if (shut || (R.held && R.air < 0.4)) { /* its way leads through a house in which the map knows no passage: the camera does not go into a wall. It waits, looks after it, and is behind it again when it has come out */
        R.held = (R.held || 0) + dt; const to = G.distance(cam.lat, cam.lon, s.lat, s.lon) > 0.5 ? G.bearing(cam.lat, cam.lon, s.lat, s.lon) : R.look; R.look = (R.look + wrap(to - R.look) * Math.min(1, dt * 2) + 360) % 360; R.near = G.distance(cam.lat, cam.lon, s.lat, s.lon) < 0.62; if (R.held > 3) tellOnce(R, says());
        cam.heading = (R.look + R.turn + 720) % 360; cam.pitch = clamp(-3 + R.nod, -80, 40); R.last = [cam.heading, cam.pitch]; cam.speed = 0; cam.v = [0, 0, 0]; return true; }
      if (R.held) { R.held = 0; R.look = q.head ?? R.look; R.want = R.swing = R.turn = 0; R.d = 0.5; R.blend = 1; }
      R.look = (R.look + wrap((q.head ?? R.look) - R.look) * Math.min(1, dt * 2.4) + 360) % 360; pitch = clamp(-9 + R.nod, -80, 16); const a = -pitch * G.D2R, least = Math.min(1.9, R.far), from = x => back(s, h0, R.look + R.turn + x + 180, a, Math.min(4.8, R.far)); R.tried = (R.tried || 0) + dt;
      if (R.tried > 0.3 && !C.held) { R.tried = 0; if (from(R.want) < least) { let best = from(R.want) + 0.8; for (const x of [0, 35, -35, 70, -70, 110, -110, 150, -150]) { const f = from(x); if (f > best) { best = f; R.want = x; if (f > 2.6) break; } } } else if (R.want && from(0) > 2.6) R.want = 0; }
      const sw = wrap(R.want - R.swing); R.swing = Math.abs(sw) < 0.6 ? R.want : R.swing + sw * Math.min(1, dt * 3); look = R.look + R.turn + R.swing; const free = back(s, h0, look + 180, a, R.far); R.d = Math.max(0.05, free < R.d ? free : R.d + (free - R.d) * Math.min(1, dt * 1.8)); R.near = R.d < 0.62; const v = G.dest(s.lat, s.lon, look + 180, R.d * Math.cos(a)); lat = v[0]; lon = v[1]; h = Math.max(h0 + R.d * Math.sin(a), (OW.phys.floor(lat, lon, h0 - 0.4) ?? s.z) + 0.6); R.told = '';
    } else if (k === 'over') {
      /* ---- above the roofs, while it rides: first straight up, then on ---- */
      const s = q.spot; R.sky ||= { lat: s.lat, lon: s.lon }; const e = Math.min(1, dt * 1.2); R.sky.lat += (s.lat - R.sky.lat) * e; R.sky.lon += G.wrapLon(s.lon - R.sky.lon) * e; const g = OW.world.heightAt(R.sky.lat, R.sky.lon) ?? cam.ground, to = it.go ? it.go[1] : s, way = G.distance(s.lat, s.lon, to.lat, to.lon) > 60 ? G.bearing(s.lat, s.lon, to.lat, to.lon) : R.look, up = clamp(R.far * 18, 60, 260); R.look = (R.look + wrap(way - R.look) * Math.min(1, dt * 0.8) + 360) % 360; look = R.look + R.turn; pitch = clamp(-42 + R.nod, -89, 5);
      const b = G.dest(R.sky.lat, R.sky.lon, look + 180, up * 0.95), u = eased(R.t / 3.5), v = eased((R.t - 1.8) / 3.5); lat = R.base.lat + (b[0] - R.base.lat) * v; lon = R.base.lon + G.wrapLon(b[1] - R.base.lon) * v; h = R.base.h + (g + up - R.base.h) * u; tellOnce(R, says());
    } else {
      /* ---- it has gone in somewhere: one waits outside, with a look at the place ---- */
      const s = homely(q) ? q.o : q.spot, p = R.stand, to = G.distance(p.lat, p.lon, s.lat, s.lon) > 1 ? G.bearing(p.lat, p.lon, s.lat, s.lon) : R.look; R.look = (R.look + wrap(to - R.look) * Math.min(1, dt * 2) + 360) % 360; look = R.look + R.turn; pitch = clamp(2 + R.nod, -80, 60); lat = p.lat; lon = p.lon; h = p.h; if (R.t > (homely(q) || it.go ? 4 : 0.3)) tellOnce(R, says()); }
    if (R.blend < 1) { R.blend = Math.min(1, R.blend + dt / 0.9); const e = eased(R.blend), f = Math.min(1, e + 0.1); lat = R.from.lat + (lat - R.from.lat) * e; lon = R.from.lon + G.wrapLon(lon - R.from.lon) * e; h = R.from.h + (h - R.from.h) * e; look = R.last[0] + wrap(look - R.last[0]) * f; pitch = R.last[1] + (pitch - R.last[1]) * f; }
    cam.lat = lat; cam.lon = lon; cam.h = h; cam.heading = (look + 720) % 360; cam.pitch = pitch; R.last = [cam.heading, cam.pitch]; cam.ground = OW.world.heightAt(lat, lon) ?? cam.ground; cam.floor = k === 'room' ? h - 1.62 : cam.ground; cam.agl = Math.max(0.5, h - cam.ground); cam.clear = 1; cam.speed = G.distance(was[0], was[1], lat, lon) / Math.max(dt, 1e-3); cam.v = [0, 0, 0]; return true;
  }
  F.visit = q => { const o = q.o, k = o.fig.house, t = k && isFinite(k.turn) ? k.turn : G.bearing(o.lat, o.lon, cam.lat, cam.lon), p = OW.homes ? OW.homes.before(o, t, { foot: true }) : { lat: o.lat, lon: o.lon, agl: 1.7 }; if (OW.ui) OW.ui.card(null); OW.controls.flyTo({ lat: p.lat, lon: p.lon, agl: p.agl, heading: p.head, pitch: 2, look: { lat: o.lat, lon: o.lon, up: 1.5 }, exact: true, then: 'walk' }); };
  F.view = q => { if (!q.now) rough(q); const o = q.o, k = o.fig.house, time = OW.controls.takes(G.distance(cam.lat, cam.lon, q.spot.lat, q.spot.lon), Math.max(1.5, cam.agl), 1.9), p = homely(q) ? null : soon(q, time) || exact(q); if (p) return { ...facing(q, p, 4.2, 1.9), time, exact: true };
    /* at home, or nowhere to be seen just now (in a theatre, on a tram, on a way the map does not show): its front door, where there is something to look at */
    const turn = k && isFinite(k.turn) ? k.turn : G.bearing(o.lat, o.lon, cam.lat, cam.lon), look = { lat: o.lat, lon: o.lon, up: 1.5 }; if (!OW.homes) return { ...outside(o), look, exact: true }; const d = OW.homes.before(o, turn); return { lat: d.lat, lon: d.lon, agl: d.agl, heading: d.head, pitch: d.pitch, look, exact: true }; };
  /* where it will be in so many seconds: it goes on while one flies there. Null if it will have gone in by then */
  const soon = (q, s) => { const { lag, now } = q; q.lag = lag - s * 1000; const at = exact(q), p = homely(q) ? null : at; q.lag = lag; q.now = now; return p; };
  /* A few steps from it, where one sees it. Of one who walks ahead and to the left, if there is room: so it comes towards one, stops and says a word, and does not run into one. The eyes go with it */
  const facing = (q, p, far, agl) => { const v = OW.phys.before({ lat: p.lat, lon: p.lon, g: p.h ?? OW.world.heightAt(p.lat, p.lon) ?? cam.ground, up: 1.3, s: far, agl, foot: true }, (p.head ?? 0) + (p.go ? 160 : 180)); return { lat: v.lat, lon: v.lon, agl, heading: v.head, pitch: -3, look: { lat: p.lat, lon: p.lon, up: 1.3, at: () => (q.at && q.at.z !== null ? { lat: q.at.lat, lon: q.at.lon, abs: q.at.z + 1.3 } : null) } }; };
  /* does one stand near it, with nothing in between, and has it not gone past already? */
  F.seen = q => { const p = q.at; if (!p || p.z === null || homely(q) || G.distance(cam.lat, cam.lon, p.lat, p.lon) > 10 || (p.go > 0.05 && !(q.hold > 0) && Math.abs(wrap(G.bearing(p.lat, p.lon, cam.lat, cam.lon) - q.head)) > 90)) return false; const o = { lat: p.lat, lon: p.lon, g: p.z, up: 1.3 }; return OW.phys.sight(cam.lat, cam.lon, cam.h, o) && !OW.phys.hidden({ lat: cam.lat, lon: cam.lon, eye: cam.h }, o); };
  /* Where it is on its way is only known once the way is found, and that takes a moment. sure: is it known by now? found: when it is */
  const leg = q => { if (!q.now) rough(q); const it = q.now.it, l = it.go ? (it.by === 'foot' ? it : null) : !it.stay.home && outdoors(it, it.stay) ? came(q, it) : null; return l && way(l.go[0], l.go[1]).w; };
  F.sure = q => { const w = leg(q); return !w || !!w.p || w.none; }; F.found = async q => { const w = leg(q); if (w) await w.found; };
  /* whoever was let in turns to the one who lives there, if nothing stands between the two */
  F.face = q => { const p = q.at; if (!p || p.z === null) return false; const d = G.distance(cam.lat, cam.lon, p.lat, p.lon), h = p.z + (SITS.test(p.pose) ? 1.05 : 1.5) * q.f.look.tall; if (d > 9 || Math.abs(h - cam.h) > 2) return false; for (let x = 0.4; x < d - 0.5; x += 0.3) { const f = x / d, y = cam.h + (h - cam.h) * f; if (!OW.phys.free(cam.lat + (p.lat - cam.lat) * f, cam.lon + (p.lon - cam.lon) * f, y - 0.05, y + 0.05, 0.05)) return false; } OW.controls.aim({ lat: p.lat, lon: p.lon, abs: h }); return true; };
  F.meet = q => { if (!q.now) rough(q); const time = OW.controls.takes(G.distance(cam.lat, cam.lon, q.spot.lat, q.spot.lon), Math.max(1.5, cam.agl), 1.7), p = soon(q, time) || exact(q); OW.controls.flyTo(p ? { ...facing(q, p, 3.1, 1.7), time, exact: true, then: 'walk' } : F.view(q)); };

  /* ---- its card ---- */
  F.now = q => { const it = q.now.it, last = q.now.list[q.now.list.length - 1]; return `${L.say(it)}, until ${L.clock(it.to)}${it === last ? '' : '. Then: ' + (x => x.charAt(0).toLowerCase() + x.slice(1))(L.say(next(q)))}.`; };
  const next = q => { const l = q.now.list, i = l.indexOf(q.now.it); return l.slice(i + 1).find(x => x.doing !== 'wait' && x.doing !== 'ready' && !(x.go && x.to - x.from < 1.5) && L.say(x) !== L.say(q.now.it)) || q.now.it; };
  F.card = q => { const o = q.o, f = q.f; if (!q.now) rough(q); return { far: () => Math.min(...[q.at, o].filter(Boolean).map(p => G.distance(cam.lat, cam.lon, p.lat, p.lon))), title: o.name, sub: [f.does, o.by ? 'by ' + o.by : ''].filter(Boolean).join(', '), build: box => {
    let named = null; const line = el('p', 'livesNow', F.now(q)); box.append(line); const t = setInterval(() => { if (!line.isConnected || !all.has(q.id)) return clearInterval(t); const x = F.now(q); if (line.textContent !== x) line.textContent = x; if (named) named(); }, 1000);
    const p = el('div', 'pair'); p.append(btn('Walk along', () => F.follow(q))); if (OW.journal) p.append(btn('Its journal', () => OW.journal.open(q.id), 'quiet')); const door = btn('Its house', () => { if (!(OW.enter && OW.enter.home(q, false, () => F.face(q)))) F.visit(q); }, 'quiet'), name = () => { const s = OW.enter && OW.enter.home(q, true) ? 'Go in' : 'Its house'; if (door.textContent !== s) door.textContent = s; }; name(); named = name; p.append(door); /* before its door the way is in */ if (q.at && !homely(q) && G.distance(cam.lat, cam.lon, q.at.lat, q.at.lon) > 12) p.append(btn('Meet it', () => F.meet(q), 'quiet')); box.append(p);
    if (f.lines.length || f.likes.length) { const k = el('details', 'knows'); k.append(el('summary', '', 'About it')); for (const s of f.lines) k.append(el('p', '', s)); if (f.likes.length) k.append(el('p', '', 'It likes ' + f.likes.join(', ') + '.')); if (f.speaks.length) k.append(el('p', '', 'It speaks ' + f.speaks.join(', ') + '.')); if (f.of.length) k.append(el('p', 'fine', 'Made from ' + f.of.join(', ') + '.')); box.append(k); }
    if (o.meet) o.meet(box, () => F.now(q)); if (o.own && o.yours) o.yours(box); const ref = o.talk && OW.talk ? o.talk(null) : null; if (ref) OW.talk.attach(box, ref); else if (o.foot) o.foot(box); } }; };

  /* ---- one of them as a thing in the list ---- */
  F.stream = o => {
    const d = { id: o.id, group: 'streams', quiet: true, name: o.name, own: o.own, kind: 'avatar', ref: '', talk: o.talk, about: o.about, source: o.source, licence: o.own ? 'yours' : 'theirs', tag: o.tag, shared: o.shared, go: { name: 'Its front door', lat: o.lat, lon: o.lon, agl: 9, pitch: -20 },
      controls: [{ id: 'along', type: 'button', label: 'Walk along', stop: 'Walk along' }, { id: 'journal', type: 'button', label: 'Its journal', stop: 'Its journal' }, { id: 'door', type: 'button', label: 'Its house', stop: 'Its house' }, ...(o.extra || [])],
      start(on) { const h = F.add(o).live(); on.off(() => h.off()); on.folk = h; on.things = () => [{ ...{ lat: h.q.spot.lat, lon: h.q.spot.lon }, key: mark(h.q).key, title: o.name, moving: true, from: () => F.view(h.q), sure: () => F.sure(h.q), found: () => F.found(h.q), seen: () => F.seen(h.q), card: () => F.card(h.q) }]; let t = 9; on.frame(dt => { t += dt; if (t < 2) return; t = 0; if (h.q.now) on.say(L.say(h.q.now.it)); }); on.onChange(k => { if (k === 'door') F.visit(h.q); if (k === 'along') F.follow(h.q); if (k === 'journal' && OW.journal) OW.journal.open(o.id); }); } };
    OW.layer(d); return d;
  };

  /* ---- the avatars of other people, all in one layer ----
     The world is cut into squares of one and a half to two and a half kilometres (the tiles of zoom 14), and an avatar is
     kept with the name of the square its door lies in. Only the nine squares round you are asked for, and the sixteen
     round those if few live there; each once in ten minutes, and nothing at all while you look from high up. So it makes
     no difference to you, nor to the free database everybody shares, how many avatars live in other towns. */
  const Z = 16384, ring = (lat, lon, r) => { const i = Math.floor(G.merc.x(lon) * Z), j = Math.floor(G.merc.y(lat) * Z), l = []; for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) if (Math.max(Math.abs(a), Math.abs(b)) === r || r === 1) { const y = j + b; if (y >= 0 && y < Z) l.push(`14/${(((i + a) % Z) + Z) % Z}/${y}`); } return l; };
  F.cell = (lat, lon) => `14/${(((Math.floor(G.merc.x(lon) * Z)) % Z) + Z) % Z}/${Math.floor(G.merc.y(lat) * Z)}`; F.ring = ring;
  const strangers = new Map(); let round = null; const enter = x => { x.h = F.add(x.o).live(); };
  F.stranger = o => { F.gone(o.id); const x = { o, h: null }; strangers.set(o.id, x); if (round) enter(x); };
  F.gone = id => { const x = strangers.get(id); if (!x) return; if (x.h) x.h.off(); strangers.delete(id); };
  F.others = (ask, left = () => {}) => { /* ask(squares, most): promises their entries as { id, cell } after calling stranger() for each */
    const asked = new Map(); let busy = false, t = 9, where = '', wait = 0, missed = 0;
    const look = async () => { const c = F.cell(cam.lat, cam.lon), T = performance.now(); if (cam.agl > 4000 || cam.flight || c === where || T < wait) return; where = c; busy = true; const due = l => l.filter(k => !(T - asked.get(k) < 600000));
      const go = async (l, most) => { if (!l.length) return; const got = await ask(l, most), here = new Set(got.map(g => g.id)), cells = new Set(l); for (const k of l) asked.set(k, T); if (got.length < most) for (const [id, x] of [...strangers]) if (cells.has(x.o.cell) && !here.has(id)) { F.gone(id); left(id); } /* whoever is not named any more has moved away, or was made private */ };
      try { await go(due(ring(cam.lat, cam.lon, 1)), 120); if (strangers.size < 60) await go(due(ring(cam.lat, cam.lon, 2)), 60); if (strangers.size > 400) for (const [id, x] of [...strangers]) if (G.distance(cam.lat, cam.lon, x.o.lat, x.o.lon) > 20000) { asked.delete(x.o.cell); F.gone(id); left(id); } missed = 0; } catch (e) { where = ''; wait = performance.now() + Math.min(900000, 60000 * 3 ** missed++); /* a database that does not answer is asked again after a minute, then ever more rarely */ } busy = false; };
    const d = { id: 'folk', group: 'streams', quiet: true, name: 'People who live here', kind: 'avatar', about: 'Avatars that visitors made. They decide for themselves what to do.', source: ['Visitors of Open World', 'https://github.com/FreeOpenWorld/OpenWorld#avatars'], licence: 'theirs',
      controls: [{ id: 'mine', type: 'button', label: 'Make your own', stop: 'Make your own' }],
      start(on) { round = on; for (const x of strangers.values()) enter(x); on.off(() => { round = null; where = ''; for (const x of strangers.values()) { if (x.h) x.h.off(); x.h = null; } }); on.things = () => [...strangers.values()].filter(x => x.h).map(({ o, h }) => ({ lat: h.q.spot.lat, lon: h.q.spot.lon, key: mark(h.q).key, title: o.name, moving: true, who: o.who, from: () => F.view(h.q), sure: () => F.sure(h.q), found: () => F.found(h.q), seen: () => F.seen(h.q), card: () => F.card(h.q) }));
        on.frame(dt => { t += dt; if (t < 1.4) return; t = 0; if (!busy) look(); const l = [...strangers.values()].filter(x => x.h && x.h.q.d < 4000), out = l.filter(x => x.h.q.now && (x.h.q.now.it.go || !x.h.q.now.it.stay.home)).length; on.say(l.length ? `${l.length} ${l.length === 1 ? 'lives' : 'live'} round here, ${out === l.length ? 'and ' + (out === 1 ? 'is' : 'all are') + ' out' : out ? `${out} ${out === 1 ? 'is' : 'are'} out` : 'at home now'}` : cam.agl > 4000 ? 'Come down to a town to meet them' : 'Nobody has settled here yet'); });
        on.onChange(k => { if (k === 'mine' && OW.avatar) OW.avatar.begin(); }); } };
    OW.layer(d); return d;
  };
})();
