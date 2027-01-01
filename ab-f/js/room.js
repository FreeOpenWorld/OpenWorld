/* Open World: pictures that hang on walls.

   An exhibition used to stand outdoors, on boards in a ring. It can hang in three more ways, and whoever weaves it in
   chooses which (and may change it later, on its card or in the list of layers):

   room    in a gallery of its own. A plain hall with a skylight is built round the pictures, as long as they need, on the
           nearest open ground, with its door towards where you stood. You walk in and round it: its walls are solid
           (js/solid.js). Up to ten pictures hang along the walls; more get free-standing walls down the middle.
   wall    on the outside of a house: the wall you were looking at. Up to twelve, in rows, as large as you like.
   walls   on the real walls of a house whose rooms are mapped, on the floor you were standing on (js/hang.js hangs them).

   Where it hangs is kept with the exhibition (home: lat, lon, turn, lift, level, size), so every visitor finds it in the
   same place, and nothing is worked out anew from whatever houses happen to be loaded.

   OW.room.site(form, n)      where such an exhibition would hang, seen from where you are now; throws 'say:...' if nowhere
   OW.room.hang(on, o)        the pictures of one exhibition as boards for js/weave.js, and the hall round them          */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, G = OW.geo, H = OW.help, cam = OW.cam, R = (OW.room = {}), say = m => { throw new Error('say:' + m); };
  R.HANGS = [['boards', 'on boards in a ring'], ['room', 'in a gallery built round them'], ['wall', 'on the wall I am looking at'], ['walls', 'inside the house I am in']];
  R.is = f => f === 'room' || f === 'wall' || f === 'walls'; const ONWALL = (R.ONWALL = 12);

  /* ---- the plan of a hall for n pictures. x runs across, z towards the door, y up from the floor ---- */
  const TH = 0.25, HIGH = 4.2, EYE = 1.62;
  function plan(n) {
    n = Math.max(1, n); const small = n <= 10, W = small ? 8 : 12, slots = [], free = []; let D;
    if (small) { const side = Math.max(1, Math.ceil((n - 2) / 2)); D = Math.max(6.5, side * 2.7 + 1.6); for (const x of n === 1 ? [0] : [-1.75, 1.75]) slots.push([x, -D / 2 + 0.05, 0, 1]); for (let k = 0; k < side; k++) { const z = -D / 2 + 1.7 + k * 2.7 + (side === 1 ? (D - 6.1) / 2 + 1 : 0); slots.push([-W / 2 + 0.05, z, 1, 0], [W / 2 - 0.05, z, -1, 0]); } }
    else { const bays = Math.ceil((n - 3) / 8), B = 5.4; D = bays * B + 4.4; for (const x of [-3.4, 0, 3.4]) slots.push([x, -D / 2 + 0.05, 0, 1]);
      for (let b = bays - 1; b >= 0; b--) { /* from the door inwards, and on each free wall the side you see as you come in first */ const z = -D / 2 + 2.4 + b * B + B / 2; if (slots.length < n) free.push(z); for (const s of [1, -1]) for (const x of [-1.15, 1.15]) slots.push([x, z + s * 0.2, 0, s]); slots.push([-W / 2 + 0.05, z + 1.35, 1, 0], [W / 2 - 0.05, z + 1.35, -1, 0], [-W / 2 + 0.05, z - 1.35, 1, 0], [W / 2 - 0.05, z - 1.35, -1, 0]); } }
    return { W, D, slots: slots.slice(0, n), free };
  }
  R.plan = plan;

  /* ---- the hall itself: boxes, their colours in the corners ---- */
  const lin = h => [16, 8, 0].map(s => { const v = ((parseInt(h.slice(1), 16) >> s) & 255) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  function boxes() { const p = [], n = [], c = [], ix = []; return { p, n, c, ix, box(x0, y0, z0, x1, y1, z1, color) { const col = lin(color), f = (a, b, d, e, nx, ny, nz) => { const k = p.length / 3; p.push(...a, ...b, ...d, ...e); for (let q = 0; q < 4; q++) { n.push(nx, ny, nz); c.push(col[0], col[1], col[2]); } ix.push(k, k + 1, k + 2, k, k + 2, k + 3); };
    f([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], 0, 0, 1); f([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], 0, 0, -1); f([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], 1, 0, 0); f([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], -1, 0, 0); f([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], 0, 1, 0); f([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 0, -1, 0); },
    geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(c), 3)); g.setIndex(ix); g.computeBoundingSphere(); return g; } }; }
  R.boxes = boxes; R.lin = lin;
  const DOOR = 2.4, DOORH = 2.7;
  function hall(q) {
    const b = boxes(), x = q.W / 2, z = q.D / 2, wall = '#d8d2c6', in1 = '#e9e4da', wood = '#8b6c4c', dark = '#34302c';
    b.box(-x - TH, -4, -z - TH, x + TH, 0, z + TH, '#6f6a63'); b.box(-x, 0, -z, x, 0.012, z, wood); /* the floor, and under it a plinth deep enough for a slope */
    b.box(-x - TH, 0, -z - TH, -x, HIGH, z + TH, wall); b.box(x, 0, -z - TH, x + TH, HIGH, z + TH, wall); b.box(-x, 0, -z - TH, x, HIGH, -z, in1);
    b.box(-x, 0, z, -DOOR / 2, HIGH, z + TH, in1); b.box(DOOR / 2, 0, z, x, HIGH, z + TH, in1); b.box(-DOOR / 2, DOORH, z, DOOR / 2, HIGH, z + TH, in1);
    for (const s of [-1, 1]) b.box(s * DOOR / 2 - 0.06, 0, z + TH, s * DOOR / 2 + 0.06, DOORH + 0.06, z + TH + 0.05, dark); b.box(-DOOR / 2 - 0.06, DOORH, z + TH, DOOR / 2 + 0.06, DOORH + 0.12, z + TH + 0.05, dark);
    b.box(-x - TH, HIGH, -z - TH, -1.3, HIGH + 0.18, z + TH, wall); b.box(1.3, HIGH, -z - TH, x + TH, HIGH + 0.18, z + TH, wall); b.box(-1.3, HIGH, -z - TH, 1.3, HIGH + 0.18, -z + 0.7, wall); b.box(-1.3, HIGH, z - 0.7, 1.3, HIGH + 0.18, z + TH, wall); /* the roof leaves a strip of sky */
    for (let k = -z + 1.9; k < z - 0.9; k += 1.2) b.box(-1.3, HIGH + 0.05, k - 0.03, 1.3, HIGH + 0.13, k + 0.03, dark);
    for (const f of q.free) b.box(-2.4, 0, f - 0.15, 2.4, 3.1, f + 0.15, in1);
    for (let k = 0; k < 14; k++) b.box(-DOOR / 2 - 0.3, -4, z + TH + k * 0.32, DOOR / 2 + 0.3, -k * 0.17 - 0.002, z + TH + (k + 1) * 0.32, '#7d776f'); /* steps down from the door, as many as the ground lets you see */
    return b.geo();
  }

  /* ---- where it goes ---- */
  const clear = (lat, lon, r) => { let ok = true; OW.phys.near(lat, lon, r, -1e9, (c, b, x, z) => { if (!ok || !OW.world.standing(c, b)) return; if (OW.world.inside(c, b, x, z) || OW.phys.edge(c, b, x, z, { d: 0, x: 0, z: 0 }).d < r) ok = false; }); if (ok) for (const b of OW.solid.bodies) { const p = b.at(); if (p && b.g && G.distance(lat, lon, p.lat, p.lon) < r + Math.hypot(b.g.x1 - b.g.x0, b.g.z1 - b.g.z0) * p.s * 0.5) { ok = false; break; } } return ok; };
  /* in a photographed city trees and parked cars stand in the way as well: ground without them is looked for first */
  const bare = (lat, lon, q, head) => { const M = OW.mesh; if (!M || !M.live) return true; for (const a of [-0.5, -0.17, 0.17, 0.5]) for (const b of [-0.5, -0.25, 0, 0.25, 0.5]) { const p = G.dest(...G.dest(lat, lon, head + 90, a * q.W), head, b * q.D), t = M.top(p[0], p[1]), g = OW.world.heightAt(p[0], p[1]); if (t !== null && g !== null && t - g > 0.9) return false; } return true; };
  R.site = (form, n) => {
    const name = OW.here.city || OW.here.country || '', r6 = v => +v.toFixed(6);
    if (form === 'room') { const q = plan(n), r = Math.hypot(q.W, q.D) / 2 + 0.6, head = cam.heading; if (cam.agl > 2500) say('Come closer to the ground first');
      for (const strict of [true, false]) for (let k = 0; k < (strict ? 110 : 160); k++) { const a = k * 137.5, d = k ? 5 * Math.sqrt(k) : 0, c = G.dest(cam.lat, cam.lon, head, r + 3), p = G.dest(c[0], c[1], a, d); if (!clear(p[0], p[1], r) || (strict && !bare(p[0], p[1], q, G.bearing(cam.lat, cam.lon, p[0], p[1])))) continue; return { lat: r6(p[0]), lon: r6(p[1]), name, turn: Math.round(G.distance(cam.lat, cam.lon, p[0], p[1]) > 2 ? G.bearing(cam.lat, cam.lon, p[0], p[1]) : head), lift: 0 }; }
      say(`There is no open ground of ${Math.ceil(q.W)} by ${Math.ceil(q.D)} m near here for a gallery. Try a square, a park or a field`); }
    if (form === 'wall') { const p = OW.phys.wallAt(OW.view.pick(innerWidth / 2, innerHeight / 2)); if (!p) say('Look straight at the wall of a house first'); return { lat: r6(p.lat), lon: r6(p.lon), name, turn: Math.round(p.azimuth), lift: +p.up.toFixed(1), size: Math.max(1.5, Math.min(6, +(p.tall * 0.28).toFixed(1))) }; }
    if (form === 'walls') { const I = OW.indoor; if (!I || !I.on) say('Enter a house first, through a lit doorway'); return { lat: r6(cam.lat), lon: r6(cam.lon), name: H.short(I.nameOf(I.on) || name, 40), level: I.level, lift: 0 }; }
    return { lat: +cam.lat.toFixed(5), lon: +cam.lon.toFixed(5), name };
  };

  /* ---- hanging them ----
     o: { form, home, name, items: [{ ...what js/weave.js needs of a board, url }] }
     gives { bills: the boards with their places, stand: signs, off() } */
  R.hang = (on, o) => {
    const h = o.home, form = o.form, done = [], bills = [], turn = +h.turn || 0; let base = null;
    if (form === 'walls') { const I = OW.indoor, id = o.id; I.shows.set(id, { id, lat: h.lat, lon: h.lon, level: Math.round(+h.level || 0), works: o.items.map(i => ({ id: i.id, img: i.url, title: i.title, card: i.card, key: i.key })) }); done.push(() => I.shows.delete(id));
      return { bills, off: () => done.forEach(f => f()), stand: { alt: 6, sub: 'Inside this house', text: `${o.items.length} ${o.items.length === 1 ? 'picture hangs' : 'pictures hang'} inside, on floor ${Math.round(+h.level || 0)}. Enter through a lit doorway.` } }; }
    if (form === 'wall') { const w = Math.max(0.5, Math.min(20, +h.size || 3)), l = o.items.slice(0, ONWALL), cols = Math.min(l.length, l.length <= 4 ? l.length : Math.ceil(Math.sqrt(l.length * 1.6))), rows = Math.ceil(l.length / cols), gap = w * 0.16, off = () => (OW.mesh && OW.mesh.live ? 0.5 : 0.09), foot = G.dest(h.lat, h.lon, turn, 4);
      l.forEach((i, k) => { const c = k % cols, r = Math.floor(k / cols), inRow = r === rows - 1 ? l.length - r * cols : cols, side = (c - (inRow - 1) / 2) * (w + gap), up = (+h.lift || 3) + ((rows - 1) / 2 - r) * w * 0.82, at = G.dest(...G.dest(h.lat, h.lon, turn - 90, side), turn, off()); bills.push({ ...i, lat: at[0], lon: at[1], azimuth: turn, width: w, flat: true, up, mid: () => { const g = OW.world.heightAt(foot[0], foot[1]); return g === null ? null : g + up; } }); });
      return { bills, off: () => {}, stand: null }; }
    /* a hall of its own */
    const q = plan(o.items.length), geo = hall(q), mat = OW.gfx.solid({ vcol: true, shine: 0.05, self: 0.55 }), mesh = new T.Mesh(geo, mat), th = -turn * G.D2R, c = Math.cos(th), s = Math.sin(th), ROT = new T.Matrix4().makeRotationFromEuler(new T.Euler(0, th, 0)), world = (x, z) => G.offset(h.lat, h.lon, x * c + z * s, x * s - z * c), face = (nx, nz) => (Math.atan2(nx * c + nz * s, nx * s - nz * c) * G.R2D + 360) % 360;
    mesh.matrixAutoUpdate = false; mesh.frustumCulled = false; mesh.visible = false; OW.view.scene.add(mesh); const x = q.W / 2, z = q.D / 2, probe = []; for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) probe.push(world(a * x, b * z));
    /* the floor lies just above the highest ground under it, so that the land never comes up through it */
    const level = () => { if (Math.abs(h.lat - cam.lat) > 0.05 || Math.abs(G.wrapLon(h.lon - cam.lon)) > 0.08) { mesh.visible = false; return; } let g = null; for (const p of probe) { const v = OW.world.heightAt(p[0], p[1]); if (v === null) return; if (g === null || v > g) g = v; } base = g + 0.12 + (+h.lift || 0); mesh.matrix.set(...OW.frame.placing(h.lat, h.lon, base)); mesh.matrix.multiply(ROT); mesh.matrixWorldNeedsUpdate = true; mesh.visible = true; };
    let t = 9, frame0 = null, live = true; on.frame(dt => { if (!live) return; t += dt; if (t < 0.6 && frame0 === OW.frame) return; t = 0; frame0 = OW.frame; level(); });
    const place = { lat: h.lat, lon: h.lon, h: null, turn, s: 1 }, body = OW.solid.add({ tris: OW.solid.trisOf([geo]), id: o.id, at: () => { place.h = base; return base === null ? null : place; } });
    const plot = OW.solid.plot({ lat: h.lat, lon: h.lon, a: th, box: [-x - TH - 0.5, -z - TH - 0.5, x + TH + 0.5, z + 3], high: HIGH + 0.8, floor: () => base });
    done.push(() => { live = false; body.off(); plot.off(); OW.view.scene.remove(mesh); geo.dispose(); mat.dispose(); });
    o.items.forEach((i, k) => { const [sx, sz, nx, nz] = q.slots[k], p = world(sx, sz); bills.push({ ...i, lat: p[0], lon: p[1], azimuth: face(nx, nz), width: 1.95, flat: true, inside: true, up: EYE, mid: () => (base === null ? null : base + EYE) }); });
    const door = world(0, z + 6), before = world(0, z + 2.4), into = world(0, z - 1.3), say = `${o.items.length} ${o.items.length === 1 ? 'picture' : 'pictures'}`;
    /* its door, for Enter and Leave (js/enter.js) */
    if (OW.enter) { OW.enter.gates.set(o.id, { name: o.name || 'An exhibition', sub: say, lat: before[0], lon: before[1], into, turn, floor: () => base, inside: (la, lo, up) => { if (base === null || up < base || up > base + HIGH) return false; const n = (la - h.lat) * 111195, e = G.wrapLon(lo - h.lon) * 111195 * Math.cos(h.lat * G.D2R); return Math.abs(e * c + n * s) < x && Math.abs(e * s - n * c) < z; } }); done.push(() => OW.enter.gates.delete(o.id)); }
    return { bills, off: () => done.forEach(f => f()), stand: { alt: HIGH + 2.6, sub: 'An exhibition in a room', text: `${say} in this hall. Its door is open.`, enter: () => { if (OW.enter) OW.enter.gate(o.id); } }, door };
  };
})();
