/* Open World: avatars out and about.

   js/life.js says what an avatar does at this minute and where; js/figure.js draws people. This file is what lies between:
   it finds the way through the streets (a worker looks it up in the map that is there already), puts each avatar on it as
   far along as the minute says, and keeps a mark over it that tells its name.

   Built for many. However many avatars live round here, only those within sight of you are walked through the streets, sixty
   of them at most and the nearest first; of all others only the mark is moved now and then. A way once found is kept for
   everybody who takes it. Nothing is ever written anywhere: an avatar's day follows from what its maker chose and from the
   clock (js/life.js), so it goes on whether or not somebody looks.

   Come close on foot and it stops, turns to you and says a word, if that is its way. Its card says what it is doing, what it
   did today and where it lives, and lets you walk along with it.

   OW.folk.add(o)          one more: { id, seed, name, fig (js/avatar.js), lat, lon (its door), own, who, by, at, yours, talk,
                           foot, meet } gives { q, off() }
   OW.folk.stream(o)       one avatar as a thing in the list of layers (js/weave.js)
   OW.folk.others(ask)     the layer of everybody else's avatars, asked for by neighbourhood; stranger(o) and gone(id)
   OW.folk.follow(q)       walk along with it
   OW.folk.visit(q)        to its front door                                                                             */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, L = OW.life, H = OW.help, cam = OW.cam, all = new Map(), F = (OW.folk = { all });
  const small = matchMedia('(pointer: coarse)').matches, MOST = (F.MOST = small ? 28 : 60), SEE = 1100, HIGH = 700; // figures at most; metres away and metres up at which a figure is still more than a dot
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, btn = (t, fn, c = 'act') => { const b = el('button', c, t); b.type = 'button'; b.onclick = fn; return b; }, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  if (OW.icons) OW.icons.avatar = 'M7.5 .8A3.1 3.1 0 1 0 7.5 7A3.1 3.1 0 1 0 7.5 .8ZM2 14.2C2 10.2 4.2 8.1 7.5 8.1C10.8 8.1 13 10.2 13 14.2Z';

  /* ---- ways through the streets, each found once ---- */
  const ways = new Map(), queue = []; let asking = 0; const key = p => p.lat.toFixed(5) + ',' + p.lon.toFixed(5);
  const pump = () => { while (asking < 2 && queue.length) { const w = queue.shift(); asking++; OW.world.walk([w.a.lat, w.a.lon], [w.b.lat, w.b.lon]).then(r => { const p = r && r.p; if (!p || p.length < 4) { w.none = true; return; } const n = p.length / 2, cum = new Float64Array(n); for (let i = 1; i < n; i++) cum[i] = cum[i - 1] + G.distance(p[i * 2 - 2], p[i * 2 - 1], p[i * 2], p[i * 2 + 1]); w.p = p; w.cum = cum; w.len = cum[n - 1]; }, () => { w.none = true; w.retry = performance.now() + 20000; }).finally(() => { asking--; pump(); }); } };
  const way = (a, b) => { const k = key(a) + '>' + key(b), r = key(b) + '>' + key(a); let w = ways.get(k), back = false; if (!w && ways.has(r)) { w = ways.get(r); back = true; } if (w && w.none && w.retry && performance.now() > w.retry) { ways.delete(k); ways.delete(r); w = null; } if (!w) { w = { a, b, p: null, none: false }; ways.set(k, w); if (ways.size > 500) ways.delete(ways.keys().next().value); queue.push(w); pump(); } return { w, back }; };
  /* the spot s metres along a way, and which way one faces there */
  const along = ({ w, back }, s, out) => { const c = w.cum, n = c.length, x = clamp(back ? w.len - s : s, 0, w.len); let i = 1, j = n - 1; while (i < j) { const m = (i + j) >> 1; if (c[m] < x) i = m + 1; else j = m; } const p = w.p, f = c[i] > c[i - 1] ? (x - c[i - 1]) / (c[i] - c[i - 1]) : 0, a = i * 2 - 2, b = i * 2; out.lat = p[a] + (p[b] - p[a]) * f; out.lon = p[a + 1] + (p[b + 1] - p[a + 1]) * f; const e = (p[b + 1] - p[a + 1]) * Math.cos(out.lat * G.D2R), d = p[b] - p[a]; out.head = (Math.atan2(e, d) * G.R2D + (back ? 180 : 0) + 360) % 360; return out; };
  const end = ({ w, back }, first) => { const p = w.p, i = first !== back ? 0 : p.length - 2; return { lat: p[i], lon: p[i + 1] }; };

  /* ---- one avatar ---- */
  const lifeOf = o => { const f = o.fig, pet = f.look.pet; return { id: f.seed || o.seed || o.id, lat: o.lat, lon: o.lon, day: f.day, work: f.work, ways: f.ways, haunts: f.haunts.map(([k, n, lat, lon]) => ({ k, n, lat, lon })), stops: (f.stops || []).map(s => (s ? { n: s[0], lat: s[1], lon: s[2] } : null)), likes: f.likes, dog: pet === 'dog' || pet === 'pale' }; };
  F.life = lifeOf;
  let fresh = true;
  F.add = o => { let house = null; const q = { id: o.id, o, f: o.fig, a: lifeOf(o), lag: 0, hold: 0, size: 0, met: -1e9, said: 0, at: null, spot: { lat: o.lat, lon: o.lon }, now: null, live: false, h: null, z: null, look: 0 }; all.set(o.id, q); fresh = true; if (!q.a.haunts.length && q.f.goes.length) places(q); const h = { q, set(p) { Object.assign(o, p); q.f = o.fig; q.a = lifeOf(o); q.bare = null; fresh = true; if (!q.a.haunts.length && q.f.goes.length) places(q); }, live() { if (OW.homes && o.fig.house && !house) house = OW.homes.add(q); return h; }, off() { if (all.get(o.id) === q) all.delete(o.id); if (house) house.off(); house = null; hush(q); fresh = true; } }; q.self = h; /* the handle. q.h is how high it stands: until 28 December 2026 both were called h, and whoever was met in the street never got a house */ return h; };
  /* What its house is like is no part of what one is told of an avatar far off: it is asked for when somebody comes near */
  const inside = q => { const o = q.o; if (!o.more || cam.agl > 400 || G.distance(cam.lat, cam.lon, o.lat, o.lon) > 220) return; const m = o.more; o.more = null; return m().then(p => { const now = all.get(o.id); if (!p) return; if (now && now.o === o) { now.self.set(p); now.self.live(); } else Object.assign(o, p); /* it was taken off the map meanwhile, and may be put back */ }).catch(() => { o.again = (o.again || 0) + 1; setTimeout(() => { o.more = m; }, Math.min(120000, 3000 * 3 ** (o.again - 1))); }); }; F.inside = inside;
  /* whoever has no places of its own (one made before there were any) goes to those the map shows nearby */
  const tiles = (lat, lon) => { const s = 16384, x = G.merc.x(lon) * s, y = G.merc.y(lat) * s, i = Math.floor(x), j = Math.floor(y), a = x - i < 0.5 ? -1 : 1, b = y - j < 0.5 ? -1 : 1; return [[i, j], [i + a, j], [i, j + b], [i + a, j + b]].filter(t => t[1] >= 0 && t[1] < s).map(([p, q]) => [((p % s) + s) % s, q]); };
  F.pois = async (lat, lon) => (await Promise.all(tiles(lat, lon).map(([x, y]) => OW.layers.poiTile(x, y).catch(() => [])))).flat();
  const places = q => { if (q.asked || G.distance(cam.lat, cam.lon, q.a.lat, q.a.lon) > 4000) return; q.asked = true; F.pois(q.a.lat, q.a.lon).then(l => { q.a = { ...q.a, haunts: L.haunts(q.f.goes, l, q.a) }; }, () => { q.asked = false; }); };

  /* ---- where it is, roughly: for the mark, and to choose who is walked through the streets ---- */
  const now = () => OW.time.ms(), zone = q => L.off(q.f.zone, now()) ?? (q.d > 400000 ? Math.round(q.a.lon / 15) * 3600 : OW.time.offset), /* the clock of the town it lives in. Where that is not known (made before 28 December 2026, in the evening): the clock of the world is that of the place you are at, and one of yours who lives on another continent goes by the sun there */ moment = q => L.at(q.a, now() - q.lag, zone(q));
  const rough = q => { const m = (q.now = moment(q)), it = m.it; if (it.stay) { q.spot = it.stay; return it.stay; } const [a, b] = it.go; q.spot = { lat: a.lat + (b.lat - a.lat) * m.u, lon: a.lon + (b.lon - a.lon) * m.u }; return q.spot; };

  /* ---- where exactly, and how it stands: { lat, lon, head, go, step, pose, seat, in, h (only where it is known) } or null ---- */
  const out = { lat: 0, lon: 0, head: 0 }, KIND = L.KINDS;
  /* chairs stand outside in the warm half of the year, by day */
  const warm = lat => { const l = OW.time.local(), m = l.getUTCMonth(), h = l.getUTCHours(); return h >= 9 && h < 21 && Math.abs(lat) < 60 && (Math.abs(lat) < 24 || (lat > 0 ? m > 3 && m < 9 : m < 3 || m > 9)); };
  const outdoors = (it, p) => { if (it.doing === 'wait' || it.doing === 'dog') return true; const k = it.doing === 'lunch' ? 'cafe' : it.doing, q = KIND[k]; return !!q && (q.outside || (/^(?:cafe|food|pub)$/.test(k) && warm(p.lat))); };
  const came = (q, it) => { const l = q.now.list, i = l.indexOf(it); for (let k = i - 1; k >= 0; k--) if (l[k].go) return l[k].by === 'foot' && L.far(l[k].go[1], it.stay) < 5 ? l[k] : null; return null; };
  const groups = new Map();
  function exact(q) {
    const m = (q.now = moment(q)), it = m.it; if (q.fix) return q.fix;
    if (it.go) {
      if (it.by !== 'foot') return null; const w = way(it.go[0], it.go[1]); if (!w.w.p) return null; const T = (it.to - it.from) * 60, t = m.u * T, v = w.w.len / T, most = it.run ? 4.8 : 2.4; let s = t * v, pace = v; if (v > most) { /* longer than it looked on the map: it takes the tram for what lies between */ pace = 1.5; s = t * pace < 140 ? t * pace : (T - t) * pace < 140 ? w.w.len - (T - t) * pace : -1; if (s < 0) return null; }
      along(w, s, out); const side = 0.35 + 0.55 * L.h01(q.a.id + 'side'), p = G.dest(out.lat, out.lon, out.head + 90, side); return { lat: p[0], lon: p[1], head: out.head, go: clamp(pace / 1.3, 0.55, 1), step: s, pose: it.run ? 'run' : 'stand', pet: !!it.dog };
    }
    const s = it.stay; if (s.home) return OW.homes ? OW.homes.spot(q, it, m) : null; if (!outdoors(it, s)) return null;
    /* it stands where its way ended: before the house, not in it */
    const c = came(q, it); let at = s; if (c) { const w = way(c.go[0], c.go[1]); if (w.w.p) at = end(w, false); else if (!w.w.none) return null; } if (OW.world.buildingAt(at.lat, at.lon)) return null;
    const g = groups.get(key(s)) || [q], n = g.length, i = Math.max(0, g.indexOf(q)), sec = (m.m - it.from) * 60, face = L.h01(q.a.id + s.n) * 360;
    if (/^(?:cafe|food|pub|lunch)$/.test(it.doing)) { /* two to a table, facing each other; the tables stand in a row */ const b = L.h01(s.n) * 360, T = (n + 1) >> 1, c = G.dest(at.lat, at.lon, b + 90, ((i >> 1) - (T - 1) / 2) * 1.9), a = b + (i % 2) * 180, p = G.dest(c[0], c[1], a, 0.62), two = i % 2 === 1 || i + 1 < n; return { lat: p[0], lon: p[1], head: (a + 180) % 360, go: 0, step: 0, pose: 'sit', seat: true, with: two ? g.slice(i - (i % 2), i - (i % 2) + 2) : undefined, turn: two && Math.floor(sec / 8) % 2 === i % 2 }; }
    if (n > 1 && it.doing !== 'dog') { /* company: they stand together and take turns to speak */ const r = 0.62 + 0.13 * n, a = (i / n) * 360 + L.h01(s.n) * 360, p = G.dest(at.lat, at.lon, a, r), turn = Math.floor(sec / 7) % n === i; return { lat: p[0], lon: p[1], head: (a + 180) % 360, go: 0, step: 0, pose: turn ? 'talk' : 'stand', with: g, turn }; }
    if (it.doing === 'wait') return { lat: at.lat, lon: at.lon, head: face, go: 0, step: 0, pose: 'stand' };
    /* alone in the open: a few steps, a pause to look, a few steps more */
    const leg = 34, k = Math.floor(sec / leg), f = (sec - k * leg) / 13, pt = j => { const a = L.h01(`${q.a.id}|${m.D}|${s.n}|${j}`) * 360, r = j === 0 ? 0 : 3 + 9 * L.h01(`${q.a.id}|${s.n}|${j}r`); return G.dest(at.lat, at.lon, a, r); }, A = pt(k), B = pt(k + 1), d = G.distance(A[0], A[1], B[0], B[1]), u = clamp(f, 0, 1); return { lat: A[0] + (B[0] - A[0]) * u, lon: A[1] + (B[1] - A[1]) * u, head: d > 0.2 ? G.bearing(A[0], A[1], B[0], B[1]) : face, go: f < 1 ? clamp(d / 13 / 1.3, 0.3, 1) : 0, step: u * d, pose: 'stand', pet: !!it.dog };
  }

  /* ---- a word to whoever comes close ---- */
  const talkers = new Map(), hush = q => { const t = talkers.get(q); if (t) { t.e.remove(); talkers.delete(q); } };
  const speak = (q, text, secs = 7) => { hush(q); if (talkers.size > 2) hush(talkers.keys().next().value); const e = el('p', 'spoken', text); e.setAttribute('aria-hidden', 'true'); document.body.append(e); talkers.set(q, { e, until: performance.now() + secs * 1000 }); };
  const greet = q => { const h = OW.time.local().getUTCHours(), it = q.now.it, hi = h < 5 ? 'Hello' : h < 11 ? 'Good morning' : h < 18 ? 'Hello' : 'Good evening', f = q.f, n = q.said++; if (n && f.lines.length) return f.lines[(n - 1) % f.lines.length]; const doing = it.run ? 'I am out for a run.' : it.go ? `I am on my way ${it.go[1].home ? 'home' : 'to ' + (it.go[1].n || 'somewhere')}.` : it.doing === 'dog' ? 'We are out for our walk.' : it.stay.home ? 'This is where I live.' : `I like it here${it.stay.n ? ', at ' + it.stay.n : ''}.`; return `${hi}, I am ${q.o.name}. ${doing}`; };

  /* ---- marks: one over every avatar, wherever it is ---- */
  const sets = [null, null], set = own => (sets[own ? 1 : 0] ||= OW.crowd.join(OW.pins.make({ icon: 'avatar', color: own ? '#f0c690' : '#d9b48a', labelRange: 260, alt: 5 }), { own, pulse: 0 }));
  const mark = q => (q.mark ||= { q, title: q.o.name, sub: '', key: q.id + '|avatar', at: q.o.at || 0, who: q.o.who || q.id, lat: q.spot.lat, lon: q.spot.lon, alt: 5, size: 0.86, moving: true, card: () => F.card(q) });
  const lift = q => { const k = mark(q), p = q.at; k.sub = q.now ? L.say(q.now.it) : ''; if (!k.cluster) k.title = q.o.name; if (p && p.z !== null) { k.lat = p.lat; k.lon = p.lon; k.abs = true; k.alt = p.z + (p.pose === 'lie' ? 1.3 : p.pose === 'sit' ? 2 : 2.42) * (0.3 + 0.7 * q.f.look.tall); k.foot = k.alt - 0.35; } else { k.lat = q.spot.lat; k.lon = q.spot.lon; k.abs = false; k.alt = 5; k.foot = undefined; } };

  /* ---- every frame ---- */
  let crowd = null, tick = 9, fast = 9, live = [], marks = 0, others = '';
  const met = q => q.o.own || q.d < 90 || (q.d < 2500 && !!q.now && (!!q.now.it.go || outdoors(q.now.it, q.now.it.stay))); /* the mark of somebody else's avatar stands where it can be met: over the street, and at its door for whoever is there. Not over a town full of people asleep */
  /* whatever goes wrong with somebody's avatar, the world goes on: that one is left out, and said in the console */
  let slips = 0; F.update = dt => { try { tend(dt); } catch (e) { if (slips++ < 5) console.warn('[avatars]', e); if (slips > 200) F.update = () => {}; for (const q of all.values()) if (!q.o.own && q.now === null) all.delete(q.id); } };
  const tend = dt => {
    if (!OW.world.started) return; if (OW.homes) OW.homes.update(dt); if (!all.size && !marks && !talkers.size) { if (crowd) { crowd.off(); crowd = null; } return; } tick += dt; fast += dt; const low = cam.agl < HIGH && !(cam.flight && cam.agl > 400);
    if (tick > 0.45 || fresh) { tick = 0; const near = []; groups.clear();
      for (const q of all.values()) { const p = rough(q), d = G.distance(cam.lat, cam.lon, p.lat, p.lon); q.d = d; if (q.o.more) inside(q); if (!q.a.haunts.length && q.f.goes.length && !q.asked) places(q); if (q.fix || (low && d < SEE + 200)) near.push(q); if (q.now.it.stay && !q.now.it.stay.home && !q.fix) { const k = key(q.now.it.stay); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(q); } }
      for (const g of groups.values()) g.sort((a, b) => (a.a.id < b.a.id ? -1 : 1)); near.sort((a, b) => (b.fix ? 1 : 0) - (a.fix ? 1 : 0) || a.d - b.d); live = near.slice(0, MOST); const on = new Set(live); for (const q of all.values()) if (!on.has(q)) { q.at = null; q.size = 0; }
      const seen = [...all.values()].filter(q => !q.o.own && met(q)).map(q => q.id).join();
      if (fresh || marks !== all.size || seen !== others) { fresh = false; marks = all.size; others = seen; for (const own of [false, true]) { const l = [...all.values()].filter(q => !!q.o.own === own && !q.fix && !q.o.quiet && met(q)); if (l.length || sets[own ? 1 : 0]) { const s = set(own), items = l.map(q => { lift(q); return mark(q); }); s.set(OW.crowd.dress(s, items)); } } } }
    if (!live.length && !crowd) { if (fast > 0.5) { fast = 0; lifted(); } return; }
    const list = [], w = [0, 0, 0], walker = cam.agl < 30 && !cam.flight, T = performance.now();
    for (const q of live) {
      let p = q.d < SEE || q.fix ? exact(q) : null; if (p && p.in === undefined && q.d > SEE) p = null;
      if (p) { const was = q.at, hop = !was || G.distance(was.lat, was.lon, p.lat, p.lon) > 8; /* how high the ground is there: looked up a few times a second, and followed softly */
        if (p.h !== undefined) q.z = q.h = p.h; else if (hop || (q.look -= dt) < 0) { q.look = 0.22 + 0.1 * L.h01(q.id); const g = OW.world.heightAt(p.lat, p.lon); q.h = g === null ? null : OW.phys.road(p.lat, p.lon, hop || q.h === null ? g + 1 : q.h) ?? g; } if (q.h === null || q.h === undefined) { q.at = null; continue; } if (hop || q.z === null) q.z = q.h; else q.z += (q.h - q.z) * Math.min(1, dt * 9);
        let head = p.head, pose = p.pose, go = p.go || 0;
        /* somebody is close: it stops and turns to them */
        const d = walker ? G.distance(cam.lat, cam.lon, p.lat, p.lon) : 1e9, ups = Math.abs(cam.h - 1.7 - q.z) < 2.2; if (q.f.ways.talk > 0 && d < 3.4 && ups && !q.fix && !q.o.quiet && pose !== 'lie' && !(F.ride && F.ride.q === q) && T - q.met > 45000 && cam.speed < 4) { q.met = T; q.hold = 9 + q.f.ways.talk * 2; speak(q, greet(q), 8); } if (q.hold > 0) { q.hold -= dt; if (d > 6.5) q.hold = Math.min(q.hold, 0.4); if (go > 0.05) q.lag += dt * 1000; if (d < 9) head = G.bearing(p.lat, p.lon, cam.lat, cam.lon); go = 0; if (pose !== 'sit') pose = talkers.has(q) ? 'talk' : 'stand'; } else if (q.lag > 0) q.lag = Math.max(0, q.lag - dt * 550); /* and then it walks a little faster, until it is on time again */
        if (p.with && walker && d < 16 && p.turn && !talkers.has(q) && q.f.lines.length && q.f.ways.talk > 0) speak(q, q.f.lines[Math.floor((q.now.m * 60) / (7 * p.with.length)) % q.f.lines.length], 6.5);
        if (hop || q.head === undefined) q.head = head; else q.head = (q.head + ((((head - q.head + 540) % 360) + 360) % 360 - 180) * Math.min(1, dt * 6) + 360) % 360;
        q.gait = hop ? go : (q.gait || 0) + (go - (q.gait || 0)) * Math.min(1, dt * 7); q.at = { lat: p.lat, lon: p.lon, z: q.z, pose, in: p.in }; q.size = Math.min(1, q.size + dt * 3); const look = pose === 'sit' && /^(?:shopping|umbrella|laptop|pack|bag|guitar|flowers)$/.test(q.f.look.carry) ? (q.bare ||= { ...q.f.look, carry: 'none' }) : p.in && q.f.look.carry !== 'phones' ? (q.bare ||= { ...q.f.look, carry: 'none' }) : q.f.look;
        OW.frame.toWorld(p.lat, p.lon, q.z, w); list.push({ x: w[0], y: w[1], z: w[2], head: q.head, step: p.step || 0, go: q.gait, pose, in: !!p.in, seat: !!p.seat, look, seed: L.h01(q.id) * 40, pet: !!p.pet, size: q.size }); }
      else { q.at = null; q.size = 0; q.head = undefined; }
    }
    if (list.length && !crowd) crowd = OW.figure.crowd(MOST); if (crowd) crowd.put(list); if (fast > 0.1) { fast = 0; lifted(); }
    for (const [q, t] of talkers) { const p = q.at; if (T > t.until || !p) { hush(q); continue; } OW.frame.toWorld(p.lat, p.lon, p.z + (p.pose === 'sit' ? 1.5 : 1.98) * q.f.look.tall, w); const s = OW.pins.project(w[0], w[1], w[2]); if (!s || q.d > 40) { t.e.hidden = true; continue; } t.e.hidden = false; t.e.style.transform = `translate(${clamp(s[0], 130, innerWidth - 130)}px,${clamp(s[1], 90, innerHeight - 60)}px) translate(-50%, -100%)`; }
  };
  const lifted = () => { for (const s of sets) if (s && s.items.length) { for (const k of s.items) lift(k.q); s.lift(); } };

  /* ---- walking along with it. The camera keeps behind it, and a drag looks round it; any step of your own lets go ---- */
  F.ride = null;
  F.follow = q => { const p = q.at || rough(q); if (cam.agl > 60 || G.distance(cam.lat, cam.lon, p.lat, p.lon) > 60) { OW.controls.flyTo({ ...(b => ({ lat: b[0], lon: b[1] }))(G.dest(p.lat, p.lon, 200, 7)), agl: 3, pitch: -8, heading: 20, exact: true, done: () => start(q) }); } else start(q); };
  const start = q => { if (!all.has(q.id)) return; if (OW.ui) { OW.ui.card(null); OW.ui.toast(`You walk along with ${q.o.name}. Drag to look round; a step of your own lets go.`, 7000); } F.ride = { q, turn: (((cam.heading - (q.head ?? cam.heading) + 540) % 360) + 360) % 360 - 180, last: [cam.heading, clamp(cam.pitch, -40, 10)], far: 4.8, told: '' }; cam.pitch = F.ride.last[1]; cam.mode = 'fly'; cam.hold = null; cam.aim = null; OW.controls.ride = ride; if (OW.ui) OW.ui.mode(); };
  function ride(dt, zoom) {
    const R = F.ride, q = R && R.q, C = OW.controls; if (!q || !all.has(q.id) || C.keys.size || C.touch.x || C.touch.y || C.touch.up || cam.mode !== 'fly') { F.ride = null; return false; }
    const p = q.at, s = p || q.spot, g = OW.world.heightAt(s.lat, s.lon) ?? cam.ground, h = (p ? p.z : g) + (p ? 1.35 : 2.5), head = q.head ?? R.head ?? cam.heading; R.head = head; R.far = clamp(R.far * Math.exp(zoom * 0.7), 2, 40); if (!p) { const t = L.say(q.now.it) + ', until ' + L.clock(q.now.it.to); if (R.told !== t && OW.ui) { R.told = t; OW.ui.toast(`${q.o.name}: ${t}`, 6000); } } else R.told = '';
    R.turn += (((cam.heading - R.last[0] + 540) % 360) + 360) % 360 - 180; if (!C.held && Math.abs(R.turn) < 100) R.turn *= Math.exp(-dt * 0.35); const look = (head + R.turn + 720) % 360; let now2 = R.look === undefined ? cam.heading : (R.look + ((((look - R.look + 540) % 360) + 360) % 360 - 180) * Math.min(1, dt * (C.held ? 30 : 2.6)) + 360) % 360; R.look = now2;
    const pitch = clamp(cam.pitch, -80, 18), a = -pitch * G.D2R, was = [cam.lat, cam.lon]; let r = R.far; const spot = d => { const v = G.dest(s.lat, s.lon, now2 + 180, d * Math.cos(a)); return { lat: v[0], lon: v[1], h: Math.max(h + 0.25 + d * Math.sin(a), (OW.phys.floor(v[0], v[1], h + 1) ?? g) + 0.7) }; }; let best = spot(1.4); for (let d = 1.8; d <= r + 0.01; d += Math.max(0.6, r / 9)) { const v = spot(d); if (!OW.phys.free(v.lat, v.lon, v.h - 0.25, v.h + 0.25, 0.3)) break; best = v; }
    const e = Math.min(1, dt * 9); cam.lat += (best.lat - cam.lat) * e; cam.lon += (best.lon - cam.lon) * e; cam.h += (best.h - cam.h) * e; cam.heading = now2; cam.pitch = pitch; R.last = [cam.heading, cam.pitch]; cam.ground = OW.world.heightAt(cam.lat, cam.lon) ?? cam.ground; cam.floor = cam.ground; cam.agl = Math.max(0.5, cam.h - cam.ground); cam.clear = 1; cam.speed = G.distance(was[0], was[1], cam.lat, cam.lon) / Math.max(dt, 1e-3); cam.v = [0, 0, 0]; return true;
  }
  F.visit = q => { const o = q.o, k = o.fig.house, t = k && isFinite(k.turn) ? k.turn : G.bearing(o.lat, o.lon, cam.lat, cam.lon), p = OW.homes ? OW.homes.before(o, t, { foot: true }) : { lat: o.lat, lon: o.lon, agl: 1.7 }; if (OW.ui) OW.ui.card(null); OW.controls.flyTo({ lat: p.lat, lon: p.lon, agl: p.agl, heading: p.head, pitch: 2, look: { lat: o.lat, lon: o.lon, up: 1.5 }, exact: true, then: 'walk' }); };
  F.meet = q => { const p = q.at || rough(q), b = G.distance(cam.lat, cam.lon, p.lat, p.lon) > 3 ? G.bearing(p.lat, p.lon, cam.lat, cam.lon) : 0, v = G.dest(p.lat, p.lon, q.at && q.head !== undefined ? q.head : b, 3.1); OW.controls.flyTo({ lat: v[0], lon: v[1], agl: 1.7, pitch: -3, look: { lat: p.lat, lon: p.lon, up: 1.3 }, exact: true, then: 'walk' }); };

  /* ---- its card ---- */
  F.now = q => { const it = q.now.it, last = q.now.list[q.now.list.length - 1]; return `${L.say(it)}, until ${L.clock(it.to)}${it === last ? '' : '. Then: ' + (x => x.charAt(0).toLowerCase() + x.slice(1))(L.say(next(q)))}.`; };
  const next = q => { const l = q.now.list, i = l.indexOf(q.now.it); return l.slice(i + 1).find(x => x.doing !== 'wait' && x.doing !== 'ready' && !(x.go && x.to - x.from < 1.5) && L.say(x) !== L.say(q.now.it)) || q.now.it; };
  F.day = (q, box) => { const m = q.now, d = el('ol', 'daylist'); for (const x of L.lines(m.list)) { const li = el('li', m.m >= x.from && m.m < x.to ? 'now' : m.m >= x.to ? 'past' : ''); li.append(el('b', '', L.clock(x.from)), el('span', '', x.text)); d.append(li); } box.append(d); return d; };
  F.card = q => { const o = q.o, f = q.f; if (!q.now) rough(q); return { title: o.name, sub: [f.does, o.by ? 'by ' + o.by : ''].filter(Boolean).join(', '), build: box => {
    const line = el('p', 'livesNow', F.now(q)); box.append(line); const t = setInterval(() => { if (!line.isConnected || !all.has(q.id)) return clearInterval(t); const x = F.now(q); if (line.textContent !== x) line.textContent = x; }, 1000);
    const p = el('div', 'pair'); p.append(btn(q.at || !q.now.it.stay || !q.now.it.stay.home ? 'Walk along with it' : 'Wait for it', () => F.follow(q)), btn('Go to its house', () => F.visit(q), 'quiet')); if (q.at && q.d > 12) p.append(btn('Go and meet it', () => F.meet(q), 'quiet')); box.append(p);
    const day = el('details'); day.append(el('summary', '', 'Its day today')); day.ontoggle = () => { if (day.open && !day.querySelector('ol')) F.day(q, day); }; box.append(day);
    if (f.lines.length || f.likes.length) { const k = el('details', 'knows'); k.append(el('summary', '', 'What it says of itself')); for (const s of f.lines) k.append(el('p', '', s)); if (f.likes.length) k.append(el('p', '', 'It likes ' + f.likes.join(', ') + '.')); if (f.speaks.length) k.append(el('p', '', 'It speaks ' + f.speaks.join(', ') + '.')); if (f.of.length) k.append(el('p', 'fine', 'Made from ' + f.of.join(', ') + '.')); box.append(k); }
    if (o.meet) o.meet(box, () => F.now(q)); if (o.own && o.yours) o.yours(box); const ref = o.talk && OW.talk ? o.talk(null) : null; if (ref) OW.talk.attach(box, ref); else if (o.foot) o.foot(box); } }; };

  /* ---- one of them as a thing in the list ---- */
  F.stream = o => {
    const d = { id: o.id, group: 'streams', quiet: true, name: o.name, own: o.own, kind: 'avatar', ref: '', talk: o.talk, about: o.about, source: o.source, licence: o.own ? 'yours' : 'theirs', tag: o.tag, shared: o.shared, go: { name: 'Its front door', lat: o.lat, lon: o.lon, agl: 9, pitch: -20 },
      controls: [{ id: 'door', type: 'button', label: 'Go to its house', stop: 'Go to its house' }, { id: 'along', type: 'button', label: 'Walk along with it', stop: 'Walk along with it' }, ...(o.extra || [])],
      start(on) { const h = F.add(o).live(); on.off(() => h.off()); on.folk = h; on.things = () => [{ ...{ lat: h.q.spot.lat, lon: h.q.spot.lon }, key: mark(h.q).key, title: o.name, moving: true, card: () => F.card(h.q) }]; let t = 9; on.frame(dt => { t += dt; if (t < 2) return; t = 0; if (h.q.now) on.say(L.say(h.q.now.it)); }); on.onChange(k => { if (k === 'door') F.visit(h.q); if (k === 'along') F.follow(h.q); }); } };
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
    const d = { id: 'folk', group: 'streams', quiet: true, name: 'People who live here', kind: 'avatar', about: 'Avatars that visitors made and opened to everybody. Each has a house, a work and ways of its own and lives by the clock of its place, whether or not somebody looks. Come close on foot and it may greet you. Go in where its door is lit.', source: ['Visitors of Open World', 'https://github.com/FreeOpenWorld/OpenWorld#avatars'], licence: 'theirs',
      controls: [{ id: 'mine', type: 'button', label: 'Make one of your own', stop: 'Make one of your own' }],
      start(on) { round = on; for (const x of strangers.values()) enter(x); on.off(() => { round = null; where = ''; for (const x of strangers.values()) { if (x.h) x.h.off(); x.h = null; } }); on.things = () => [...strangers.values()].filter(x => x.h).map(({ o, h }) => ({ lat: h.q.spot.lat, lon: h.q.spot.lon, key: mark(h.q).key, title: o.name, moving: true, who: o.who, card: () => F.card(h.q) }));
        on.frame(dt => { t += dt; if (t < 1.4) return; t = 0; if (!busy) look(); const l = [...strangers.values()].filter(x => x.h && x.h.q.d < 4000), out = l.filter(x => x.h.q.now && (x.h.q.now.it.go || !x.h.q.now.it.stay.home)).length; on.say(l.length ? `${l.length} ${l.length === 1 ? 'lives' : 'live'} round here, ${out === l.length ? 'and ' + (out === 1 ? 'is' : 'all are') + ' out' : out ? `${out} ${out === 1 ? 'is' : 'are'} out` : 'at home now'}` : cam.agl > 4000 ? 'Come down to a town to meet them' : 'Nobody has settled here yet'); });
        on.onChange(k => { if (k === 'mine' && OW.avatar) OW.avatar.begin(); }); } };
    OW.layer(d); return d;
  };
})();
