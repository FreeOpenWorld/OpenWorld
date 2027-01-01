/* Open World: going in and out by a button.

   A doorway is a metre wide, and neither a thumb on glass nor a key hits it every time. So whatever can be entered from where
   you are is offered by name, in the same place where Leave stands once you are inside:

   from the street     the house whose door is nearest (of two about as near, the one you look at): Enter
   inside a house      the next room, through the door you stand before or look at: Enter Kitchen. And Rooms, the list of all
                       of them, floor by floor, for a house too large to search
   a gallery, a cabin  the same: whatever has a door of its own tells it here (gates)

   A tap on a lit doorway, on the sign over it, or on an open door or a name plate inside does the same, and so does the key
   Enter. You are not put there at once: you walk, so that you see where you went. Whoever moves by himself on the way is let go.

   The rooms are mapped as they are today. While the time machine runs, a house that did not stand yet in the year it shows, or of which nobody knows
   when it was built, is not in the picture, but its way in is still offered: whoever takes it comes back to today first (OW.ui.today).

   What is offered is what one may want just now (worth, below): on foot a door that lies before you; in the air or at the wheel
   only one close by that you look at while you hardly move. The house you have come out of is not offered again until you turn
   round to it or have been away.

   Walking in by yourself still works, and it is easier now: whoever walks towards a door is drawn to its middle (guide).

   OW.enter.now        what one can enter from here: { kind: 'house' | 'room' | 'gate', name, d (metres), key, go() }, or null
   OW.enter.in         the gallery or cabin one is in: { name, sub, leave() }, or null
   OW.enter.go()       enter it.  OW.enter.leave() out again, by the door you came in
   OW.enter.out()      out at once, without the walk: for whoever flies or drives off from inside (js/controls.js)
   OW.enter.rooms()    the rooms of this house: [{ name, level, here, go() }]
   OW.enter.home(q, test, then)  in by the door of this avatar's home, if one is near it. test: only whether that can be done. then: once inside
   OW.enter.under(x, y)  the door at that spot of the picture, or null
   OW.enter.gates      Map of { name, sub, lat, lon (a spot before its door), into: [lat, lon], turn (the way in), floor(), inside(lat, lon, h) } */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, W = OW.world, Ph = OW.phys, I = OW.indoor, K = I.kit, cam = OW.cam, C = OW.controls, EYE = 1.7, DOOR = 2.25, E = (OW.enter = { now: null, in: null, gates: new Map() });
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), wrap = a => ((((a + 180) % 360) + 360) % 360) - 180, P0 = [0, 0, 0], FAR = 45, CLOSE = 24; // metres from which a door is offered: on foot, and from the air or a car
  let clock = 0, sig = '', led = null, past = '', was = null, left = null; // led: the walk that is under way. past: the door one has come through last. was: what one was inside of when it was looked at last. left: what one has come out of
  const geo = (p, x, z) => p.c.frame.toGeo(x, 0, z), here = p => p.c.frame.toWorld(cam.lat, cam.lon, 0, P0), side = (lat, lon) => Math.abs(wrap(G.bearing(cam.lat, cam.lon, lat, lon) - cam.heading));

  /* ---- what a room is called: by its name, by what it is, or by what it is for in the home of an avatar ---- */
  const FOR = { living: 'Living room', bed: 'Bedroom', bath: 'Bathroom', studio: 'Studio' }, cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const called = (E.called = r => (r ? r.name || (r.what ? cap(r.what) : '') || FOR[r.use] || (r.kind === 'corridor' ? 'Corridor' : r.kind === 'area' ? 'Hall' : 'Room') : ''));
  const roomAt = (p, l, x, z) => { let got = null; for (const r of p.polys) if (r.lv.includes(l) && K.inPoly(r.xz, x, z)) { if (r.kind === 'room') return r; got ||= r; } return got; };
  /* the doors inside one floor of one part of a house: the middle of each, which way it looks, and what lies on either side */
  const doors = (p, l) => { const F = K.floorOf(p, l); return (F.passes ||= F.gaps.map((g, k) => { const x = (g[0] + g[2]) / 2, z = (g[1] + g[3]) / 2, w = Math.hypot(g[2] - g[0], g[3] - g[1]) || 1, tx = (g[2] - g[0]) / w, tz = (g[3] - g[1]) / w, nx = tz, nz = -tx, at = s => roomAt(p, l, x + nx * 0.6 * s, z + nz * 0.6 * s); return { k, x, z, tx, tz, nx, nz, w, a: at(1), b: at(-1) }; })); };
  const feet = (p, l) => K.floorOf(p, l).y;

  /* ---- walking there, led by the page ----
     way: spots { lat, lon, h (of the eyes) }, the first of them where one starts. At a good walking pace, and never longer than two and a half seconds */
  function lead(way, done) {
    C.stop(); const legs = way.slice(1).map((q, k) => ({ a: way[k], b: q, d: Math.max(0.01, G.distance(way[k].lat, way[k].lon, q.lat, q.lon)) })), all = legs.reduce((s, g) => s + g.d, 0), time = clamp(all / 3.6, 0.5, 2.4); let t = 0; const p0 = cam.pitch;
    cam.mode = 'walk'; cam.fall = 0; cam.v = [0, 0, 0]; if (OW.ui) OW.ui.mode();
    const ride = (C.ride = dt => {
      if (C.keys.size || C.touch.x || C.touch.y || C.touch.up || cam.mode !== 'walk') return false; t = Math.min(1, t + dt / time); let s = t * t * (3 - 2 * t) * all, k = 0; while (k < legs.length - 1 && s > legs[k].d) s -= legs[k++].d; const g = legs[k], u = clamp(s / g.d, 0, 1);
      cam.lat = g.a.lat + (g.b.lat - g.a.lat) * u; cam.lon = g.a.lon + G.wrapLon(g.b.lon - g.a.lon) * u; cam.h = g.a.h + (g.b.h - g.a.h) * u; const to = G.distance(cam.lat, cam.lon, g.b.lat, g.b.lon) > 0.25 ? G.bearing(cam.lat, cam.lon, g.b.lat, g.b.lon) : cam.heading;
      if (!C.held) { cam.heading = (cam.heading + wrap(to - cam.heading) * Math.min(1, dt * 9) + 360) % 360; cam.pitch = p0 * (1 - t); } cam.ground = W.heightAt(cam.lat, cam.lon) ?? cam.ground; cam.floor = cam.h - EYE; cam.agl = Math.max(0.5, cam.h - cam.ground); cam.clear = 1; cam.speed = 3;
      if (t < 1) return true; C.ride = null; clock = 1; if (done) done(); return true; }); led = ride;
  }
  const spot = (p, x, z, h) => { const g = geo(p, x, z); return { lat: g.lat, lon: g.lon, h }; }, me = () => ({ lat: cam.lat, lon: cam.lon, h: cam.h });
  /* the first of these depths behind a door at which nothing stands in the way */
  const free = (p, x, z, nx, nz, s, y, l = [1.4, 1.9, 1.1, 2.6, 0.8]) => { for (const d of l) { const g = geo(p, x + nx * d * s, z + nz * d * s); if (Ph.free(g.lat, g.lon, y + 0.45, y + EYE + 0.2, Ph.walkR)) return d; } return l[0]; };
  /* is the straight way from here to there free for somebody on foot? */
  const clear = (a, b) => { const d = G.distance(a.lat, a.lon, b.lat, b.lon), n = Math.ceil(d / 0.6); for (let i = 1; i <= n; i++) { const f = i / n, h = a.h + (b.h - a.h) * f - EYE; if (!Ph.free(a.lat + (b.lat - a.lat) * f, a.lon + (b.lon - a.lon) * f, h + 0.5, h + EYE + 0.1, Ph.walkR * 0.8)) return false; } return true; };

  /* ---- which door is worth offering ----
     d: metres along the ground, up: how high one is above its doorstep, s: how far off the middle of the picture it lies, in degrees, k: what it belongs to, for left.
     Height counts as distance: from thirty metres up no door is "right here". Until the evening of 29 December 2026 only the ground counted and every door within sixty metres
     was offered, also behind one's back: whoever left an avatar's house and flew off went on being asked in, and on a phone the bar lay where New stands */
  const same = (a, b) => !!a && !!b && (a.of === b.of || (a.lat !== undefined && b.lat !== undefined && G.distance(a.lat, a.lon, b.lat, b.lon) < 3)); /* the same house, or the same door of a house that was put together afresh meanwhile */
  /* in the air what counts is where the door lies in the picture: one right under your feet is not looked at, whichever way you are turned */
  const off = (s, d, up) => { const p = cam.pitch * G.D2R, e = -Math.atan2(up, Math.max(0.1, d)); return Math.acos(clamp(Math.sin(p) * Math.sin(e) + Math.cos(p) * Math.cos(e) * Math.cos(s * G.D2R), -1, 1)) * G.R2D; };
  const worth = (d, up, s, k) => { const far = Math.hypot(d, up); if (cam.mode !== 'walk') s = off(s, d, up); if (same(left, k)) { if (s < 42 && far < FAR) left = null; else return false; } return cam.mode === 'walk' ? far < 4 || (far < FAR && s < 80) : far < CLOSE && s < 60 && cam.speed < 8; };

  /* ---- a house, from the street ---- */
  const step = (p, w) => 1.7 + ((p.out && p.out[p.X.ways.filter(q => q.p === p).indexOf(w)]) || 0); // how far before the door one stands: in a photographed city its wall may stand out
  /* the way up to a door from the street: the spot before it, or where steps lead up to it the foot of these and their head */
  const before = (p, w) => { if (w.steps) return w.steps.map(([k, a, h]) => spot(p, w.x + w.nx * k - w.nz * a, w.z + w.nz * k + w.nx * a, h + EYE)); const k = step(p, w), o = spot(p, w.x + w.nx * k, w.z + w.nz * k, 0); o.h = (W.heightAt(o.lat, o.lon) ?? p.X.y0) + EYE; return [o]; };
  E.house = (w, there = false) => {
    if (OW.ui && !W.standing(w.p.c, w.p.b)) OW.ui.today(); if (I.tread) w = I.tread(w); /* perhaps the photo shows only now that steps lead up to it */ const p = w.p, X = p.X, y = X.y0, way = before(p, w), out = way[0], d = free(p, w.x, w.z, w.nx, w.nz, -1, y), sill = spot(p, w.x, w.z, y + EYE), inn = spot(p, w.x - w.nx * d, w.z - w.nz * d, y + EYE), off = q => G.distance(cam.lat, cam.lon, q.lat, q.lon), far = off(out), last = way[way.length - 1], up = way.length > 1 && off(last) < 1.6 && Math.abs(cam.h - last.h) < 1.2; /* up: one stands at the head of the steps already */
    if (OW.ui) OW.ui.card(null); if (up || there || (cam.mode === 'walk' && far < 16 && Math.abs(cam.h - out.h) < 2.5 && clear(me(), out))) { I.came = { lat: w.lat, lon: w.lon }; return lead([me(), ...(up ? [] : there || far <= 0.8 ? way.slice(1) : way), sill, inn]); }
    C.flyTo({ lat: out.lat, lon: out.lon, agl: EYE, heading: (Math.atan2(-w.nx, w.nz) * G.R2D + 360) % 360, pitch: 0, exact: true, then: 'walk', time: clamp(0.7 + far / 60, 0.8, 1.8), done: () => E.house(w, true) }); };
  const houses = () => { let best = null; const had = new Set(); for (const p of I.plans.values()) { const X = p.ready && p.X; if (!X || had.has(X) || !X.ways) continue; had.add(X); for (const w of X.ways) { if (!w.p.ready) continue; const d = G.distance(cam.lat, cam.lon, w.lat, w.lon); if (d > FAR) continue; const a = side(w.lat, w.lon), up = Math.max(0, cam.h - EYE - X.y0); if (!worth(d, up, a, { of: X, lat: w.lat, lon: w.lon })) continue; const s = d * (1 + Math.min(120, a) / 70); if (!best || s < best.s) best = { s, d: Math.hypot(d, up), w }; } } return best; };

  /* ---- rooms, from inside ---- */
  const through = (p, l, q, s) => { const y = feet(p, l), d = free(p, q.x, q.z, q.nx, q.nz, s, y); return [spot(p, q.x - q.nx * s * 0.7, q.z - q.nz * s * 0.7, y + EYE), spot(p, q.x, q.z, y + EYE), spot(p, q.x + q.nx * d * s, q.z + q.nz * d * s, y + EYE)]; };
  E.door = (p, l, q, s) => { const way = through(p, l, q, s), from = me(); past = l + '/' + q.k + p.k; if (OW.ui) OW.ui.card(null); if (clear(from, way[0]) && G.distance(from.lat, from.lon, way[0].lat, way[0].lon) < 14) return lead([from, ...way]); cam.lat = way[0].lat; cam.lon = way[0].lon; cam.h = way[0].h; cam.heading = G.bearing(way[0].lat, way[0].lon, way[1].lat, way[1].lon); lead(way); };
  /* The next room: through the doors of the room one is in. Of those the nearest, and of two about as near the one looked at */
  const next = () => {
    const p = I.on, l = I.level; if (!p || !p.ready || !p.levels.includes(l)) return null; const [x, , z] = here(p), mine = roomAt(p, l, x, z); let best = null;
    for (const q of doors(p, l)) { const at = (x - q.x) * q.nx + (z - q.z) * q.nz, s = at > 0 ? -1 : 1, to = s > 0 ? q.a : q.b, from = s > 0 ? q.b : q.a, d = Math.hypot(x - q.x, z - q.z); if (!to || to === mine || from !== mine || d > 14) continue; const g = geo(p, q.x, q.z), v = d < 0.5 ? 0 : side(g.lat, g.lon); if (d > 3.5 && v > 75) continue; const sc = d * (1 + Math.min(120, v) / 60) * (past === l + '/' + q.k + p.k ? 4 : 1); /* not at once back through the door one has just come by, if there is another */ if (!best || sc < best.sc) best = { sc, d, q, s, to }; }
    return best && { kind: 'room', name: (mine && best.to.name && best.to.name === mine.name ? 'next room' : best.to.name) || (n => (n === 'Room' ? 'next room' : n.charAt(0).toLowerCase() + n.slice(1)))(called(best.to)), d: best.d, key: 'r' + p.k + l + '/' + best.q.k + best.s, go: () => E.door(p, l, best.q, best.s) };
  };
  /* straight into a room of this house, on whichever floor: just inside its door, looking in */
  E.into = (p, l, r) => {
    const ds = doors(p, l).filter(q => q.a === r || q.b === r), y = feet(p, l), m = K.mid(r.xz); let x = m[0], z = m[1], look = null; if (ds.length) { const q = ds.sort((a, b) => b.w - a.w)[0], s = q.a === r ? 1 : -1, d = free(p, q.x, q.z, q.nx, q.nz, s, y); x = q.x + q.nx * d * s; z = q.z + q.nz * d * s; look = [q.nx * s, q.nz * s]; } else if (!K.inPoly(r.xz, x, z)) { const a = r.xz[0]; x = a[0] + (m[0] - a[0]) * 0.2; z = a[1] + (m[1] - a[1]) * 0.2; }
    const g = geo(p, x, z); C.stop(); C.ride = null; cam.lat = g.lat; cam.lon = g.lon; cam.h = y + EYE; cam.pitch = 0; cam.mode = 'walk'; cam.fall = 0; cam.v = [0, 0, 0]; if (look) cam.heading = (Math.atan2(look[0], -look[1]) * G.R2D + 360) % 360; Ph.escape(cam, y + 0.45, y + EYE + 0.2, Ph.walkR); if (OW.ui) { OW.ui.card(null); OW.ui.mode(); } };
  E.rooms = () => { const on = I.on; if (!on || !on.X) return []; const had = new Set(), out = []; for (const p of on.X.parts) if (p.ready) for (const r of p.polys) { if (!(r.name || r.what || r.use) || r.kind === 'wall') continue; for (const l of r.lv) { const k = r.id + '|' + l; if (!p.levels.includes(l) || had.has(k) || (r.lv.length > 3 && r.stairs)) continue; had.add(k); out.push({ name: called(r), what: r.name && r.what ? cap(r.what) : '', level: l, here: r === I.room && l === I.level, go: () => E.into(p, l, r) }); } } return out.sort((a, b) => a.level - b.level || a.name.localeCompare(b.name, undefined, { numeric: true })); };

  /* ---- a gallery, a cabin: things that somebody set down ---- */
  const gate = () => { let best = null; for (const [key, g] of E.gates) { const d = G.distance(cam.lat, cam.lon, g.lat, g.lon), y = g.floor(); if (y === null || d > FAR) continue; const a = d < 2.6 ? side(g.into[0], g.into[1]) : side(g.lat, g.lon) /* on its doorstep one looks at the door, not at the step */, up = Math.max(0, cam.h - EYE - y); if (!worth(d, up, a, { of: key })) continue; const s = d * (1 + Math.min(120, a) / 70); if (!best || s < best.s) best = { s, d: Math.hypot(d, up), key, g }; } return best; };
  const enterGate = (g, then) => { then = then || g.host || null; /* whoever lives here greets, and one turns to them */ const y = g.floor(); if (y === null) return; const inn = { lat: g.into[0], lon: g.into[1], h: y + EYE }, out = { lat: g.lat, lon: g.lon, h: (W.heightAt(g.lat, g.lon) ?? y) + EYE }, far = G.distance(cam.lat, cam.lon, g.lat, g.lon); if (OW.ui) OW.ui.card(null); if (cam.mode === 'walk' && far < 16 && Math.abs(cam.h - out.h) < 2.5 && clear(me(), out)) return lead([me(), out, inn], then); C.flyTo({ lat: g.lat, lon: g.lon, agl: EYE, heading: g.turn, pitch: 0, exact: true, then: 'walk', time: clamp(0.7 + far / 60, 0.8, 1.8), done: () => lead([me(), inn], then) }); };

  E.gate = id => { const g = E.gates.get(id); if (g) enterGate(g); return !!g; };
  E.home = (q, test = false, then = null) => {
    const o = q.o, key = 'home' + q.id, g = E.gates.get(key); if (cam.flight || cam.agl > 60 || G.distance(cam.lat, cam.lon, o.lat, o.lon) > 60 || (E.in && E.in.key === key)) return false; if (g && g.floor() !== null) { if (!test) enterGate(g, then); return true; }
    for (const p of I.plans.values()) if (p.ready && p.X && p.X.ways && !(I.on && I.on.X === p.X)) for (const w of p.X.ways) if (w.p.ready && W.standing(w.p.c, w.p.b) && G.distance(w.lat, w.lon, o.lat, o.lon) < 2.5) { if (!test) E.house(w); return true; } return false; };
  /* the name plate over a door inside: through that door */
  E.plate = (p, l, t) => { const q = doors(p, l).filter(d => d.a === t.r || d.b === t.r).sort((a, b) => Math.hypot(a.x - t.x, a.z - t.z) - Math.hypot(b.x - t.x, b.z - t.z))[0]; if (q) E.door(p, l, q, q.a === t.r ? 1 : -1); else E.into(p, l, t.r); };

  /* ---- out again ---- */
  E.leave = () => {
    if (E.in) { const g = E.in.g, y = g.floor() ?? cam.h - EYE; if (OW.ui) OW.ui.card(null); const inn = { lat: g.into[0], lon: g.into[1], h: y + EYE }, out = { lat: g.lat, lon: g.lon, h: (W.heightAt(g.lat, g.lon) ?? y) + EYE }; if (!clear(me(), inn)) { cam.lat = inn.lat; cam.lon = inn.lon; cam.h = inn.h; cam.heading = (g.turn + 180) % 360; } return lead([me(), inn, out]); }
    const v = I.on && I.way(); if (!v) return false; const w = v.w, p = w.p, y = p.X.y0, a = spot(p, w.x - w.nx * 0.9, w.z - w.nz * 0.9, y + EYE); if (OW.ui) OW.ui.card(null);
    if (I.level !== p.X.g || G.distance(cam.lat, cam.lon, a.lat, a.lon) > 7 || !clear(me(), a)) { cam.lat = a.lat; cam.lon = a.lon; cam.h = a.h; cam.heading = (Math.atan2(w.nx, -w.nz) * G.R2D + 360) % 360; cam.pitch = 0; } lead([me(), a, ...before(p, w).reverse()]); return true; };
  E.out = () => { if (I.on) return I.out(); let g = null; for (const q of E.gates.values()) if (q.inside(cam.lat, cam.lon, cam.h)) { g = q; break; } if (!g) return false; C.stop(); C.ride = null; cam.lat = g.lat; cam.lon = g.lon; cam.h = (W.heightAt(g.lat, g.lon) ?? g.floor()) + EYE; cam.heading = (g.turn + 180) % 360; cam.pitch = 0; cam.fall = 0; cam.v = [0, 0, 0]; cam.mode = 'walk'; clock = 1; return true; };

  /* ---- what is offered just now: looked at six times a second ---- */
  E.update = dt => {
    clock += dt; if (clock < 0.16 || !W.started || (led && C.ride === led)) return; /* what was offered stays until one is there */ clock = 0; led = null; let now = null; E.in = null;
    if (left && left.at && G.distance(cam.lat, cam.lon, left.at[0], left.at[1]) > 30) left = null; /* been away */
    if (!cam.flight && cam.agl < 60) { for (const [k, g] of E.gates) if (g.inside(cam.lat, cam.lon, cam.h)) { E.in = { name: g.name, sub: g.sub, g, key: k }; break; }
      const inn = I.on ? { of: I.on.X, ...(I.came || {}) } : E.in ? { of: E.in.key } : null; if (inn) left = null; else if (was) left = { ...was, at: [cam.lat, cam.lon] }; was = inn;
      if (C.ride) now = null; /* somebody else leads: walking along with an avatar */ else if (I.on) now = next(); else if (!E.in) { const h = houses(), g = gate(); if (h && (!g || h.s <= g.s)) { const w = h.w; now = { kind: 'house', w, later: !W.standing(w.p.c, w.p.b), name: I.called(w.p) || 'A house with mapped rooms', d: h.d, key: 'h' + w.lat.toFixed(6) + w.lon.toFixed(6), go: () => E.house(w) }; } else if (g) now = { kind: 'gate', name: g.g.name, d: g.d, key: 'g' + g.key, go: () => enterGate(g.g) }; } }
    E.now = now; const s = (now ? now.key + now.name + (now.later ? 'later' : '') + Math.round(now.d / (now.d < 12 ? 2 : 5)) : '') + '|' + (E.in ? E.in.name : I.on ? 'in a mapped house' : ''); /* out of one with nothing offered is another thing than inside one with nothing offered: the bar has to be drawn again */ if (s !== sig) { sig = s; if (OW.ui && OW.ui.inside) OW.ui.inside(); } };
  E.go = () => { if (!E.now) return false; E.now.go(); return true; };

  /* ---- a door under a finger ---- */
  const v3 = [0, 0, 0], onScreen = (g, h) => { OW.frame.toWorld(g.lat, g.lon, h, v3); return OW.pins.project(v3[0], v3[1], v3[2]); };
  const hit = (p, x, z, tx, tz, w, y, mx, my) => { const c = [[-1, 0], [1, 0], [1, DOOR], [-1, DOOR]].map(([s, h]) => onScreen(geo(p, x + (tx * w * s) / 2, z + (tz * w * s) / 2), y + h)); if (c.some(q => !q)) return false; let in1 = false; for (let i = 0, j = 3; i < 4; j = i++) if (c[i][1] > my !== c[j][1] > my && mx < ((c[j][0] - c[i][0]) * (my - c[i][1])) / (c[j][1] - c[i][1]) + c[i][0]) in1 = !in1; return in1; };
  E.under = (mx, my) => {
    if (cam.flight || cam.agl > 60) return null; let best = null, bd = 1e9;
    if (I.on) { const p = I.on, l = I.level, y = feet(p, l), [x, , z] = here(p), mine = roomAt(p, l, x, z); for (const q of doors(p, l)) { const d = Math.hypot(x - q.x, z - q.z), s = (x - q.x) * q.nx + (z - q.z) * q.nz > 0 ? -1 : 1, from = s > 0 ? q.b : q.a; if (d < bd && d < 25 && from === mine && hit(p, q.x, q.z, q.tx, q.tz, q.w, y, mx, my)) { bd = d; best = { go: () => E.door(p, l, q, s) }; } } return best; }
    const at = OW.view.pick(mx, my); for (const p of I.plans.values()) if (p.ready && p.gate && p.gate.group.visible) p.X.ways.filter(w => w.p === p).forEach((w, k) => { const d = G.distance(cam.lat, cam.lon, w.lat, w.lon), out = (p.out && p.out[k]) || 0; if (d < bd && d < 90 && !(at && at.dist < d - 4) && hit(p, w.x + w.nx * out, w.z + w.nz * out, -w.nz, w.nx, w.w + 0.3, p.X.y0, mx, my)) { bd = d; best = { go: () => E.house(w) }; } }); return best; };

  /* ---- drawn to the middle of a door ----
     Whoever walks towards an opening, and would brush its side, is moved along the wall a little, as one does without thinking. e: how much of the speed one
     wants is taken up in this step (js/controls.js) */
  const pull = (p, x, z, vx, vz, l) => { for (const q of l) { const rx = x - q.x, rz = z - q.z, n = rx * q.nx + rz * q.nz, s = rx * q.tx + rz * q.tz; if (Math.abs(n) > 1.6 || Math.abs(s) > q.w / 2 + 0.75 || Math.abs(s) < 0.04) continue; const v = Math.hypot(vx, vz), on = -(vx * q.nx + vz * q.nz) * Math.sign(n || 1); if (on < v * 0.45) continue; const k = clamp(-s * 5, -2, 2); return [q.tx * k, -q.tz * k]; } return null; };
  E.guide = e => { const v = cam.v, fast = Math.hypot(v[0], v[1]); if (fast < 0.3) return; const p = I.on || (E.now && E.now.w && E.now.w.p); if (!p || !p.ready) return; const [x, , z] = here(p); let g = null; if (I.on && I.on.levels.includes(I.level)) g = pull(p, x, z, v[0], -v[1], doors(p, I.level)); if (!g) { const l = (p.sills ||= new Map()); let ws = l.get(p.X); if (!ws) { l.clear(); l.set(p.X, (ws = p.X.ways.filter(w => w.p === p).map(w => ({ x: w.x, z: w.z, nx: w.nx, nz: w.nz, tx: -w.nz, tz: w.nx, w: w.w })))); } g = pull(p, x, z, v[0], -v[1], ws); } if (g) { v[0] += g[0] * e; v[1] += g[1] * e; } };
  /* how fast one walks in this room: a kitchen is not a station hall */
  E.pace = () => { const r = I.room; if (!I.on || !r) return I.on ? 3.4 : 0; if (r.pace === undefined) { let a = 0; r.xz.forEach((q, i) => { const n = r.xz[(i + 1) % r.xz.length]; a += q[0] * n[1] - n[0] * q[1]; }); r.pace = clamp(Math.sqrt(Math.abs(a) / 2) * 0.6, 2.4, 5.2); } return r.pace; };

  addEventListener('keydown', e => { if (e.key !== 'Enter' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || !(OW.ui && OW.ui.entered) || document.querySelector('dialog[open]')) return; const a = document.activeElement; if (a && a !== document.body && a.id !== 'world') return; if (E.go()) e.preventDefault(); });
})();
