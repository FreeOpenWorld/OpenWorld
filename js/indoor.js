/* Open World: houses you can walk into.

   Most houses are solid, because nobody has mapped their insides. Where somebody has (rooms, corridors, walls and
   doors with a floor number, in OpenStreetMap), the house opens: the mapped doors of its ground floor become ways in,
   each marked by a lit doorway, and inside you walk between the real walls and through the real doors. Other floors
   are reached by the stairs, where somebody has mapped them (js/stairs.js), and with the floor buttons (or Page Up and
   Page Down) everywhere.

   A room with a name has it on a small plate over its door, on the side you come from, as in a real corridor.

   The outer walls have windows, and through them you see the world outside as it is at this hour. They sit where the
   drawn front of the house has its windows, on every floor that lies above the ground outside, and nowhere where another
   house, a door or an inner wall stands in the way.

   What is real: the outline of every room, where the doors are, which floor a room is on, and its name.
   What is not: the height of a storey (the house's height shared out over its floors), colours, ceilings, and where
   the windows are.
   A room without a mapped door gets one on the side that looks onto a corridor. A house without a mapped entrance
   gets one way in at the wall nearest to its doors, and its sign says so.

   The ground floor lies level with the street at the main door. In a photographed city, where steps lead up to that door,
   it lies as high as they lead (stoop, tread), and whoever goes in goes up them (tier).

   A large house is often drawn as several parts (wings of different height, or halves cut by the edge of a map
   tile). Parts that touch are joined into one house here: they share floor heights, and the walls between them go. */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, G = OW.geo, W = OW.world, Ph = OW.phys, S = OW.stairs, cam = OW.cam, EYE = 1.7, DOOR_H = 2.25, NONE = new Float32Array(0);
  const I = (OW.indoor = { plans: new Map(), cells: new Map(), on: null, near: null, level: null, room: null, dirty: false, shows: new Map() }); // shows: exhibitions people hung on the walls of a floor (js/room.js)
  OW.icons.door = '!M3 1H12V14H3ZM4.5 2.5V12.5H10.5V2.5ZM8.4 7.5A.8.8 0 1 0 10 7.5A.8.8 0 1 0 8.4 7.5Z';
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x)), tmp = [0, 0, 0], P0 = [0, 0, 0];
  const mid = r => { let a = 0, b = 0; for (const q of r) { a += q[0]; b += q[1]; } return [a / r.length, b / r.length]; };
  const inPoly = (r, x, z) => { let h = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z !== r[j][1] > z && x < ((r[j][0] - r[i][0]) * (z - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) h = !h; return h; };
  /* nearest point of a piece of wall: how far, and where along it (0 to 1, not held to its ends when free is set) */
  const N = { d: 0, x: 0, z: 0, t: 0 };
  const onto = (ax, az, bx, bz, x, z, free) => { const ex = bx - ax, ez = bz - az, l2 = ex * ex + ez * ez; let t = l2 > 0 ? ((x - ax) * ex + (z - az) * ez) / l2 : 0; N.t = t; if (!free) t = clamp(t, 0, 1); N.x = ax + ex * t; N.z = az + ez * t; N.d = Math.hypot(x - N.x, z - N.z); return N; };

  /* ---- reading the answer ---- */
  const levelsOf = s => { // "0", "-1;0", "-2-14", "0.5"
    const out = []; for (const part of String(s ?? '').split(/[;,]/)) { const p = part.trim(); if (!p) continue; const r = /^(-?\d+(?:\.\d+)?)\s*-\s*(-?\d+(?:\.\d+)?)$/.exec(p); if (r) { const a = Math.round(+r[1]), b = Math.round(+r[2]); for (let v = Math.min(a, b); v <= Math.max(a, b) && out.length < 60; v++) out.push(v); } else if (isFinite(+p)) out.push(Math.round(+p)); }
    return [...new Set(out)];
  };
  /* the lowest and the highest floor a staircase names: "0;1", "-1-0", "0-3" */
  const spanOf = s => { const v = []; for (const part of String(s ?? '').split(/[;,]/)) { const r = /^\s*(-?\d+(?:\.\d+)?)\s*(?:-\s*(-?\d+(?:\.\d+)?))?\s*$/.exec(part); if (r) { v.push(+r[1]); if (r[2] !== undefined) v.push(+r[2]); } } return v.length ? [Math.min(...v), Math.max(...v)] : null; };
  const stairwell = t => (!!t.stairs && t.stairs !== 'no') || /^(stairs|staircase|stairwell|steps)$/.test(t.room || '') || t.highway === 'steps';
  function read(els) {
    const cell = { polys: [], lines: [], doors: [], names: [], steps: [] };
    for (const e of els) {
      const t = e.tags || {};
      if (t.highway === 'steps' && e.type === 'way' && e.geometry) { // a line of steps; a closed one is the outline of a staircase, and is read as a room below
        const pts = e.geometry.filter(Boolean).map(p => [p.lat, p.lon]), z = pts[pts.length - 1]; if (pts.length < 2) continue;
        if (!(pts.length > 3 && pts[0][0] === z[0] && pts[0][1] === z[1])) { const v = spanOf(t.level), c = mid(pts), w = parseFloat(t.width), i = String(t.incline || ''); if (v && v[1] > v[0]) cell.steps.push({ id: 'w' + e.id, pts, lo: v[0], hi: v[1], up: /^up$|^\+?\d*[1-9]/.test(i) ? 1 : /^down$|^-\d*[1-9]/.test(i) ? -1 : 0, w: w > 0 ? clamp(w, 1.1, 6) : /^(yes|forward|backward|reversible)$/.test(t.conveying || '') ? 1.2 : 1.5, lat: c[0], lon: c[1] }); continue; }
        if (!t.indoor) t.indoor = 'area';
      }
      if (!t.indoor && !t.door && !t.entrance) { // what a house is called: best from its own outline, else from the library, station or museum in it
        const q = e.bounds, lat = q ? (q.minlat + q.maxlat) / 2 : e.lat, lon = q ? (q.minlon + q.maxlon) / 2 : e.lon; if (t.name && lat !== undefined) cell.names.push({ lat, lon, name: t.name, museum: t.tourism === 'museum' ? 2 : t.tourism === 'gallery' ? 1 : 0, high: /^(museum|gallery)$/.test(t.tourism || '') || /^(palace|castle|museum)$/.test(t.building || '') || /^(castle|palace)$/.test(t.historic || ''), wd: /^Q\d+$/.test(t.wikidata || '') ? t.wikidata : '', rank: (t.building ? 0 : q ? 1 : 2) + (t.wikidata || t.wikipedia ? 0 : 0.4), size: q ? G.distance(q.minlat, q.minlon, q.maxlat, q.maxlon) : 0 }); continue; // of several names in one house, the one the encyclopedias know is the name of the house
      }
      if (e.type === 'node') {
        if (!t.door && !t.entrance) continue; const w = parseFloat(t.width), lv = t.level !== undefined ? levelsOf(t.level) : [];
        cell.doors.push({ lat: e.lat, lon: e.lon, ent: !!t.entrance, main: t.entrance === 'main', lv: lv.length ? lv : null, w: w > 0.6 && w < 12 ? w : t.entrance === 'main' || t.door === 'revolving' ? 2.4 : t.door === 'sliding' || t.door === 'no' ? 1.9 : 1.35 }); continue;
      }
      let pts = e.geometry; if (e.type === 'relation') { const m = (e.members || []).find(q => q.role === 'outer' && q.geometry) || (e.members || []).find(q => q.geometry); pts = m && m.geometry; }
      if (!pts) continue; pts = pts.filter(Boolean).map(p => [p.lat, p.lon]); if (pts.length < 2) continue;
      let lv = levelsOf(t.level).concat(levelsOf(t.repeat_on)); if (!lv.length) lv = [0]; const closed = pts.length > 3 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1], c = mid(pts);
      if (t.indoor === 'column') continue;
      if (t.indoor === 'wall' || !closed) { cell.lines.push({ id: e.type[0] + e.id, pts, lv, lat: c[0], lon: c[1] }); continue; }
      cell.polys.push({ kind: t.indoor, pts: pts.slice(0, -1), lv, name: t.name || t.ref || '', ref: String(t.ref || ''), what: String(t.room || t.shop || t.amenity || (stairwell(t) ? 'stairs' : '')).replace(/_/g, ' ').replace(/^yes$/, ''), stairs: stairwell(t), id: e.type[0] + e.id, lat: c[0], lon: c[1] });
    }
    return cell;
  }

  /* ---- the rooms lie in files, one for each square of the map that holds any (js/osm.js) ---- */
  function ensure(lat, lon) {
    const q = OW.osm && OW.osm.square(lat, lon); if (!q || I.cells.has(q.k)) return;
    const cell = { k: q.k, lat: q.lat, lon: q.lon, state: 'asking', data: null, done: new Set(), retry: 0 }; I.cells.set(q.k, cell);
    OW.osm.rooms(q).then(els => { cell.data = read(els); cell.state = 'here'; }).catch(() => { cell.state = 'failed'; cell.retry = performance.now() + 60000; }); // forgotten then, and asked for again when you are still near
  }

  /* is it known by now whether the houses round this spot have mapped rooms, and are those laid out? (js/avatar.js waits for it) */
  I.known = (lat, lon) => { ensure(lat, lon); const q = OW.osm && OW.osm.square(lat, lon), c = q && I.cells.get(q.k), b = W.cityAt(lat, lon); return !q || !c || c.state === 'failed' || (c.state === 'here' && !!b && b.ready && c.done.has(b.k) && !I.dirty); };

  /* Rooms that do not come from the map: the home of an avatar (js/home.js). data is what read() gives. Gives the means to
     take them out again: the houses round there are then laid out afresh without them */
  I.put = (k, data, lat, lon) => { I.cells.set(k, { k, lat, lon, state: 'here', data, done: new Set(), retry: 0, kept: true }); return () => { if (!I.cells.delete(k)) return; for (const p of [...I.plans.values()]) if (p.polys.some(r => r.home && 'home:' + r.home.id === k)) forget(p.c); }; };
  /* the rooms of a home in other colours, without laying its house out afresh round whoever stands in it. was, now: { wall, floor } as in its rooms */
  I.retint = (tag, was, now) => {
    const w = was.wall.map(Math.fround), near = (a, b) => Math.abs(a - b) < 1e-4, cell = I.cells.get('home:' + tag.id), rooms = l => l.filter(r => r.home === tag && r.use !== 'bath'); if (cell && cell.data) for (const r of rooms(cell.data.polys)) r.tint = now;
    for (const p of I.plans.values()) { if (!p.ready) continue; const l = rooms(p.polys); if (!l.length) continue; for (const r of l) r.tint = now; for (const d of p.drawn.values()) d.group.traverse(o => { const a = o.geometry && o.geometry.attributes.aTint; if (!a) return; const c = a.array; for (let i = 0; i < c.length; i += 3) { const v = c[i] / was.floor[0], to = c[i] === w[0] && c[i + 1] === w[1] && c[i + 2] === w[2] ? now.wall : v > 0.85 && v < 1.15 && near(c[i + 1], was.floor[1] * v) && near(c[i + 2], was.floor[2] * v) ? now.floor.map(q => q * v) : null; if (to) { c[i] = to[0]; c[i + 1] = to[1]; c[i + 2] = to[2]; } } a.needsUpdate = true; }); }
  };

  /* ---- a part of a house that has rooms ---- */
  function planOf(c, b) {
    const a = (c.plans ||= []); let p = a[b]; if (p) return p;
    p = a[b] = { k: c.k + ':' + b, c, b, polys: [], lines: [], doors: [], steps: [], flights: [], ids: new Set(), edges: null, floors: new Map(), levels: [], ready: false, dead: false, X: null, drawn: new Map(), making: false, gate: null, signs: null, hidden: 0, keep: null };
    I.plans.set(p.k, p); face(p); return p;
  }
  /* rooms go to every part their middle stands in (parts can lie over each other where a map tile ends) */
  function place(cell, c) {
    const g = W.grid(c), lim = c.S / 2 + 200; let n = 0;
    const each = (o, fn) => { c.frame.toWorld(o.lat, o.lon, 0, tmp); const x = tmp[0], z = tmp[2]; if (Math.abs(x) > lim || Math.abs(z) > lim) return; const l = g.get(Math.floor(z / 32) * 4096 + Math.floor(x / 32)); if (l) for (const b of l) if (W.inside(c, b, x, z)) { fn(planOf(c, b)); n++; } };
    const once = (p, id) => !p.ids.has(id) && !!p.ids.add(id); // what lies across the edge of a box is in the answers for both
    const xz = pts => pts.map(q => { c.frame.toWorld(q[0], q[1], 0, tmp); return [tmp[0], tmp[2]]; });
    for (const r of cell.data.polys) each(r, p => once(p, r.id) && p.polys.push({ kind: r.kind, lv: r.lv, name: r.name, ref: r.ref, what: r.what, stairs: r.stairs, id: r.id, xz: xz(r.pts), ...(r.home ? { home: r.home, tint: r.tint, use: r.use } : {}) }));
    for (const w of cell.data.lines) each(w, p => once(p, w.id) && p.lines.push({ lv: w.lv, xz: xz(w.pts) }));
    for (const s of cell.data.steps) each(s, p => once(p, s.id) && p.steps.push({ lo: s.lo, hi: s.hi, up: s.up, w: s.w, xz: xz(s.pts) }));
    if (n) I.dirty = true;
  }
  /* once per part: the pieces of its outline with the side that is outdoors, and how high it stands */
  function outline(p) {
    const c = p.c, o = c.o, b = p.b, cx = o.info[b * 8 + 4], cz = o.info[b * 8 + 5], S = o.solid; p.cx = cx; p.cz = cz; p.drop = (cx * cx + cz * cz) / (2 * G.R);
    p.foot = S[b * 5] + p.drop; p.eave = S[b * 5 + 1] + p.drop; p.ridge = S[b * 5 + 2] + p.drop; p.edges = []; p.panes = []; p.r = 0; p.pts = []; const kind = o.nrm ? o.nrm[o.info[b * 8 + 2] * 4 + 3] : 0; // what sort of house: a tower has wide windows, a hall few
    const ring = (a, i0, i1) => {
      let L = 0, e = -1; for (let i = i0, j = i1 - 1; i < i1; j = i++) { const l = Math.hypot(a[i * 2] - a[j * 2], a[i * 2 + 1] - a[j * 2 + 1]); if (l > L) { L = l; e = i; } } if (L < 0.05) return;
      const j0 = e === i0 ? i1 - 1 : e - 1, ex = a[e * 2] - a[j0 * 2], ez = a[e * 2 + 1] - a[j0 * 2 + 1], s = W.inside(c, b, (a[e * 2] + a[j0 * 2]) / 2 + (ez / L) * 0.05, (a[e * 2 + 1] + a[j0 * 2 + 1]) / 2 - (ex / L) * 0.05) ? -1 : 1; // which way round does this ring run?
      for (let i = i0, j = i1 - 1; i < i1; j = i++) {
        const ax = a[j * 2], az = a[j * 2 + 1], dx = a[i * 2] - ax, dz = a[i * 2 + 1] - az, len = Math.hypot(dx, dz); if (len < 0.05) continue; p.pts.push(ax, az); p.r = Math.max(p.r, Math.hypot(ax - cx, az - cz));
        if (len >= 1.6) { const cols = Math.max(1, Math.round(len / (kind === 3 ? 5.5 : kind === 2 ? 3 : 2.75))), h = ((len / cols) * (kind === 2 ? 0.84 : 0.42)) / 2; for (let k = 0; k < cols; k++) p.panes.push({ x: ax + (dx * (k + 0.5)) / cols, z: az + (dz * (k + 0.5)) / cols, tx: dx / len, tz: dz / len, nx: (dz / len) * s, nz: (-dx / len) * s, h: Math.min(h, 1.4), wide: kind === 2 }); } // the same columns as js/worker.js gives the front
        const n = Math.ceil(len / 6); for (let k = 0; k < n; k++) p.edges.push({ ax: ax + (dx * k) / n, az: az + (dz * k) / n, bx: ax + (dx * (k + 1)) / n, bz: az + (dz * (k + 1)) / n, nx: (dz / len) * s, nz: (-dx / len) * s, len: len / n, q: null }); // pieces of six metres at most, so a wall can be open along part of its length
      }
    };
    ring(o.ring, o.start[b], o.start[b + 1]); if (o.hown) for (let h = o.hown[b]; h < o.hown[b + 1]; h++) ring(o.hole, o.hstart[h], o.hstart[h + 1]);
    p.gy = undefined; p.fine = false; ground(p);
  }
  /* The highest ground along the walls: the ground floor lies just above it, so the land never comes up through the floor.
     Far away the land is drawn coarsely and can be metres off, so this is measured again until the ground there is drawn finely. */
  function ground(p) {
    let gy = -1e9, zs = 99; const a = p.pts, st = Math.max(2, Math.floor(a.length / 48) * 2), see = (x, z) => { const q = p.c.frame.toGeo(x, 0, z), h = W.heightAt(q.lat, q.lon); if (h === null) return; if (W.heightZ < zs) zs = W.heightZ; if (h > gy) gy = h; };
    for (let i = 0; i < a.length; i += st) see(a[i], a[i + 1]);
    if (p.r > 25) for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const x = p.cx + (i * p.r) / 2.5, z = p.cz + (j * p.r) / 2.5; if (W.inside(p.c, p.b, x, z)) see(x, z); } else see(p.cx, p.cz);
    if (zs < 12 || zs === 99) return false; p.fine = zs >= 14; const moved = p.gy === undefined || Math.abs(gy - p.gy) > 0.04; if (moved) p.gy = gy; p.grounded = p.foot < p.gy + 1; return moved;
  }
  /* ---- whole houses: which parts belong together, their floors, and the ways in ---- */
  const find = p => { while (p.root !== p) { p.root = p.root.root; p = p.root; } return p; };
  function group() {
    I.dirty = false; const all = [];
    for (const p of I.plans.values()) { if (!p.edges) outline(p); if (p.gy === undefined) { p.ready = false; continue; } p.doors = []; p.root = p; all.push(p); } // a part whose ground is not known yet waits
    // the side of a part that looks into another part is no outer wall
    for (const p of all) for (const e of p.edges) { e.q = null; const g = p.c.frame.toGeo((e.ax + e.bx) / 2 + e.nx * 0.4, 0, (e.az + e.bz) / 2 + e.nz * 0.4); Ph.near(g.lat, g.lon, 0.1, -1e9, (c, b, x, z) => { const q = c.plans && c.plans[b]; if (q && q !== p && q.gy !== undefined && !e.q && W.inside(c, b, x, z)) e.q = q; }); if (e.q) find(p).root = find(e.q); }
    // doors: on a free outer wall they are ways in, inside they open the walls between rooms
    for (const cell of I.cells.values()) if (cell.data) for (const d of cell.data.doors) Ph.near(d.lat, d.lon, 1.6, -1e9, (c, b, x, z) => {
      const p = c.plans && c.plans[b]; if (!p || p.gy === undefined) return; let best = null, bd = 1.5; for (const e of p.edges) { const q = onto(e.ax, e.az, e.bx, e.bz, x, z); if (q.d < bd) { bd = q.d; best = { e, x: q.x, z: q.z }; } }
      if (best || W.inside(c, b, x, z)) p.doors.push({ x, z, lv: d.lv, w: d.w, ent: d.ent, main: d.main, e: best && bd < 0.9 && !best.e.q ? best.e : null, px: best ? best.x : x, pz: best ? best.z : z });
    });
    for (const p of all) p.high = false; for (const cell of I.cells.values()) if (cell.data) for (const n of cell.data.names) if (n.high) Ph.near(n.lat, n.lon, 0.1, -1e9, (c, b, x, z) => { const p = c.plans && c.plans[b]; if (p && W.inside(c, b, x, z)) p.high = true; });
    const Xs = new Map(); for (const p of all) { const r = find(p); let x = Xs.get(r); if (!x) Xs.set(r, (x = { parts: [], name: '', ways: [], guessed: false })); x.parts.push(p); p.X = x; }
    for (const x of Xs.values()) {
      const some = new Set(), any = new Set(), ent = new Map(); let gy = -1e9, eave = -1e9, rooms = 0;
      for (const p of x.parts) { if (p.grounded) gy = Math.max(gy, p.gy); eave = Math.max(eave, p.eave); rooms += p.polys.length; for (const r of p.polys) { for (const l of r.lv) any.add(l); if (r.lv.length <= 3) for (const l of r.lv) some.add(l); } for (const d of p.doors) if (d.e && d.ent && d.lv) for (const l of d.lv) ent.set(l, (ent.get(l) || 0) + 1); }
      if (gy < -1e8) for (const p of x.parts) gy = Math.max(gy, p.gy);
      const levels = [...(some.size ? some : any)].sort((a, b) => a - b); // a stairwell mapped as "floors -2 to 14" adds no floors of its own
      if (!levels.length) { for (const p of x.parts) { p.dead = true; p.ready = false; } continue; }
      let g = null, n = 0, votes = 0; for (const [l, k] of ent) if (levels.includes(l)) { votes += k; if (k > n) { g = l; n = k; } } // the floor most entrances are on is the one at street level
      if (g !== null && n < votes * 0.6 && levels.includes(0)) g = 0; // where they are spread over several floors (a palace with halls under its courtyard) it is the one called 0, as is the custom on this map
      if (g === null) g = levels.includes(0) ? 0 : levels.find(l => l >= 0) ?? levels[levels.length - 1];
      // ways in: the mapped doors on free outer walls of the street floor
      const far = (w, lat, lon) => G.distance(w.lat, w.lon, lat, lon) > 0.9, cand = [];
      for (const p of x.parts) if (p.grounded) for (const d of p.doors) if (d.e && (!d.lv || d.lv.includes(g))) { const q = p.c.frame.toGeo(d.px, 0, d.pz); if (cand.every(w => far(w, q.lat, q.lon))) cand.push({ p, x: d.px, z: d.pz, nx: d.e.nx, nz: d.e.nz, w: d.w, main: d.main, lat: q.lat, lon: q.lon }); }
      if (!cand.length) { // nobody has mapped an entrance: one is made at the outer wall nearest to the doors (or else the corridors) of the street floor
        let best = null;
        for (const p of x.parts) {
          if (!p.grounded) continue; let refs = p.doors.filter(d => !d.lv || d.lv.includes(g)).map(d => [d.x, d.z]);
          if (!refs.length) for (const pass of [0, 1]) for (const r of p.polys) if (r.lv.includes(g) && r.kind !== 'room') r.xz.forEach((q, i) => { const n = r.xz[(i + 1) % r.xz.length]; refs.push(pass ? q : [(q[0] + n[0]) / 2, (q[1] + n[1]) / 2]); }); // where a hall or corridor comes nearest to an outer wall: the middles of its sides first, so the door sits in line with it
          if (!refs.length) refs = p.polys.filter(r => r.lv.includes(g)).map(r => mid(r.xz));
          for (const e of p.edges) { if (e.q || e.len < 2.3) continue; const m = Math.min(0.5, 1.15 / e.len); for (const f of refs) { const q = onto(e.ax, e.az, e.bx, e.bz, f[0], f[1], true), t = clamp(q.t, m, 1 - m), qx = e.ax + (e.bx - e.ax) * t, qz = e.az + (e.bz - e.az) * t, d = Math.hypot(f[0] - qx, f[1] - qz); if (!best || d < best.d) best = { d, p, e, x: qx, z: qz }; } }
        }
        if (best) { const q = best.p.c.frame.toGeo(best.x, 0, best.z); cand.push({ p: best.p, x: best.x, z: best.z, nx: best.e.nx, nz: best.e.nz, w: 1.9, main: true, lat: q.lat, lon: q.lon }); x.guessed = true; }
      }
      /* The ground floor is level with the street at the main door, as in a real house. On a slope the land then lies above the floor
         on one side (the house is built into it, and the land is kept out of the picture) and below it on the other. */
      for (const w of cand) { w.h = W.heightAt(w.lat, w.lon); w.up = 0; w.steps = null; const s = I.lives && w.h !== null ? stoops.get(sill(w)) : null, up = s && s.up ? s.top - w.h : 0; if (up > 0.2 && up < 4) { w.steps = s.way; w.up = up; w.h = s.top; } } // the photo stays where it is while the land under it comes into focus: what counts is how high its threshold lies, not how far above the land
      const known = cand.filter(w => w.h !== null), ref = known.find(w => w.main) || known.sort((a, b) => a.h - b.h)[0];
      x.whole = whole(x); const high = x.parts.some(p => p.high) || x.whole.some(q => q.high), y0 = (ref ? ref.h : gy) + 0.12, wallH = Math.max(2.4, eave - y0), hL = clamp(wallH / Math.max(levels[levels.length - 1] - g + 1, Math.round(wallH / (high ? 5.4 : 3.4)), 1), 2.6, high ? 6.5 : 4.5); // the halls of a museum or a palace are higher than the rooms of a house
      Object.assign(x, { levels, g, y0, hL, rooms });
      for (const p of x.parts) {
        const mine = new Set(); for (const r of p.polys) if (r.kind !== 'wall' && r.lv.length <= 3) for (const l of r.lv) mine.add(l);
        p.levels = levels.filter(l => { const f = y0 + (l - g) * hL, tall = p.eave - p.foot; if (p.grounded ? l <= g || f + hL <= p.eave + 0.6 : f >= p.foot - 0.6 && f + hL <= p.eave + 0.6) return true; // no floors above the roof, and none below a part that hangs in the air
          return mine.has(l) && tall > 2.2 && Math.min(f + hL, p.eave) - Math.max(f, p.foot) > Math.min(hL, tall) * 0.45; }); /* But where somebody has mapped rooms on this floor, it is there: the heights that were given to the parts of a house seldom agree with each other to the metre. Until the end of 2026 the hall behind the door of Chenonceau lay in a part that begins 68 centimetres above the threshold; it had no floors for that reason, stood there as a solid block, and threw out whoever came in */
        p.dead = !p.levels.length; p.ready = !p.dead; p.floors.clear(); for (const m of p.drawn.values()) m.stale = true;
        p.flights = []; if (p.ready) climb(p);
      }
      for (const w of cand) if (w.up && Math.abs(w.h + 0.12 - y0) > 1.5) { w.h -= w.up; w.up = 0; w.steps = null; } // a side door up some steps of a house that stands on the ground: the way in is at their foot, as before
      x.ways = cand.filter(w => w.p.ready && w.p.levels.includes(g) && (w.h === null || Math.abs(w.h + 0.12 - y0) <= 1.5)); // a door whose doorstep is far above or below this floor leads to another one
    }
    // What the houses are called. A name that belongs to something much larger than the house (a campus) is not its name.
    // Each part keeps the name that lies in it; the whole house goes by the best of them (and of equally good ones, by that of the part with the most rooms)
    for (const p of all) { p.name = ''; p.named = 9; p.wd = p.museum = ''; }
    for (const cell of I.cells.values()) if (cell.data) for (const n of cell.data.names) { let best = null, bd = n.rank >= 2 ? 0.01 : 30; Ph.near(n.lat, n.lon, 30, -1e9, (c, b, x, z) => { const p = c.plans && c.plans[b]; if (!p || !p.X || p.gy === undefined) return; const d = W.inside(c, b, x, z) ? 0 : Ph.edge(c, b, x, z, N).d; if (d < bd) { bd = d; best = p; } }); if (best && n.size && n.size < best.r * 0.7) best = null; /* a hall in it, not the house */ if (best && n.museum && n.wd && n.size && !best.museum && n.size < best.r * 5) best.museum = n.wd; if (best && n.wd && !best.wd) best.wd = n.wd; if (best && n.rank < best.named && !(n.rank >= 1 && n.rank < 2 && n.size > best.r * 5)) { best.name = n.name; best.named = n.rank; if (n.wd) best.wd = n.wd; } }
    for (const x of Xs.values()) { let top = null; for (const p of x.parts) if (p.name && (!top || p.named < top.named || (p.named === top.named && p.polys.length > top.polys.length))) top = p; x.name = top ? top.name : ''; x.wd = (top && top.wd) || (x.parts.find(p => p.wd) || {}).wd || ''; const m = (x.parts.find(p => p.museum) || {}).museum; if (m) x.wd = m;
      const w = (x.whole || [])[0]; /* a house whose ground is not known yet has none */ if (w) { x.name = w.name; if (w.wd) x.wd = w.wd; for (const p of x.parts) if (p.named >= 1) p.name = ''; } } // a museum in a house of another name: the works are the museum's
    for (const p of all) { p.lies = null; shell(p, 0); marks(p); } // what was left out of the picture is judged afresh in the same moment (I.update)
  }

  /* The names of things about as large as this house that lie over it. The middle of a palace often lies in its courtyard, so where the middle falls does not tell. A museum comes first, then a gallery, then the name of the building; of equals the one that fits best */
  function whole(x) {
    let a = 90, b = 180, c = -90, d = -180; for (const p of x.parts) for (let i = 0; i < p.pts.length; i += 2) { const g = p.c.frame.toGeo(p.pts[i], 0, p.pts[i + 1]); a = Math.min(a, g.lat); c = Math.max(c, g.lat); b = Math.min(b, g.lon); d = Math.max(d, g.lon); }
    const size = G.distance(a, b, c, d), out = [], had = new Set(); if (!(size > 60)) return out;
    for (const cell of I.cells.values()) if (cell.data) for (const n of cell.data.names) { if (had.has(n.name + n.rank) || !(n.size > size * 0.55 && n.size < size * 1.8) || G.distance(n.lat, n.lon, (a + c) / 2, (b + d) / 2) > size * 0.22) continue; had.add(n.name + n.rank); if (n.rank < 1 || n.museum) out.push({ ...n, off: Math.abs(Math.log(n.size / size)) + G.distance(n.lat, n.lon, (a + c) / 2, (b + d) / 2) / size }); }
    return out.sort((p, q) => q.museum - p.museum || p.rank - q.rank || p.off - q.off);
  }

  /* ---- the stairs of one part ----
     A line of steps is taken as it is drawn. A line too short for all the floors it names is one storey of a staircase that
     goes round and round, drawn once for all of them. Large stations are drawn flight by flight, with landings on floors like
     -0.7 and -0.3: those are put together again from floor to floor. A room that is only marked as a stairwell gets flights of
     our own. */
  function climb(p) {
    const L = p.levels, within = q => W.inside(p.c, p.b, q[0], q[1]), on = (l, q) => (p.polys.some(r => r.lv.includes(l) && inPoly(r.xz, q[0], q[1])) ? 1 : 0);
    const add = (pts, w, a, b, more) => { if (p.flights.length < 160 && within(pts[0]) && within(pts[pts.length - 1])) p.flights.push(S.flight(pts, w, a, b, fy(p, a), fy(p, b), more)); };
    const odd = p.steps.filter(s => !(Number.isInteger(s.lo) && Number.isInteger(s.hi)) && s.up).map(s => ({ s, lo: s.lo, hi: s.hi, foot: s.xz[s.up > 0 ? 0 : s.xz.length - 1], head: s.xz[s.up > 0 ? s.xz.length - 1 : 0] }));
    for (const f of odd) { if (!L.includes(f.lo)) continue; const chain = [f]; let t = f; while (!Number.isInteger(t.hi) && chain.length < 12) { let best = null, bd = 6; for (const n of odd) { const d = Math.hypot(n.foot[0] - t.head[0], n.foot[1] - t.head[1]); if (!chain.includes(n) && Math.abs(n.lo - t.hi) < 0.06 && d < bd) { bd = d; best = n; } } if (!best) break; chain.push(best); t = best; } if (!L.includes(t.hi)) continue;
      const a = f.lo, b = t.hi, pts = []; let w = 6; for (const c of chain) { const l = S.line(c.s.xz, (c.hi - c.lo) * p.X.hL, c.s.up); if (!l) { w = 0; break; } w = Math.min(w, c.s.w); for (const q of l) { const h = (c.lo + q[2] * (c.hi - c.lo) - a) / (b - a), z = pts[pts.length - 1]; if (z && Math.hypot(q[0] - z[0], q[1] - z[1]) < 0.1) z[2] = h; else pts.push([q[0], q[1], h]); } } if (w) add(pts, w, a, b); }
    for (const s of p.steps) {
      if (!Number.isInteger(s.lo) || !Number.isInteger(s.hi)) continue; const lv = L.filter(l => l >= s.lo && l <= s.hi), n = lv.length; if (n < 2) continue; const a = lv[0], b = lv[n - 1], e0 = s.xz[0], e1 = s.xz[s.xz.length - 1], up = s.up || (on(b, e1) + on(a, e0) - on(a, e1) - on(b, e0) < 0 ? -1 : 1); // where nobody says which end is up, the rooms on both floors may tell
      const whole = S.line(s.xz, fy(p, b) - fy(p, a), up); if (whole) { add(whole, s.w, a, b); continue; } for (let k = 0; k + 1 < n; k++) { const one = S.line(s.xz, fy(p, lv[k + 1]) - fy(p, lv[k]), up); if (one) add(one, s.w, lv[k], lv[k + 1]); }
    }
    for (const r of p.polys) { r.own = null; r.ways = null; }
    for (const r of p.polys) if (r.stairs) for (const a of r.lv) {
      const b = L[L.indexOf(a) + 1], c = mid(r.xz); if (!L.includes(a) || b === undefined) continue; const top = r.lv.includes(b) ? r : p.polys.find(q => q !== r && q.stairs && q.lv.includes(b) && inPoly(q.xz, c[0], c[1])); if (!top) continue;
      if (p.flights.some(f => f.a < b && f.b > a && f.pts.some(q => inPoly(r.xz, q[0], q[1])))) continue; // somebody has drawn them, or they are in already
      r.ways ||= wellDoors(p, r); if (!top.ways) { top.ways = wellDoors(p, top); if (top.own && r.own) top.own = r.own; }
      const all = [...r.ways, ...(top === r ? [] : top.ways)], one = L.filter(l => r.lv.includes(l) || top.lv.includes(l)).length === 2, at = l => all.filter(d => !d.lv || d.lv.includes(l)).map(d => [d.x, d.z]), w = one && at(a).length && at(b).length ? S.well(r.xz, fy(p, b) - fy(p, a), at(a), at(b)) : S.well(r.xz, fy(p, b) - fy(p, a), all.map(d => [d.x, d.z])); if (w) add(w.pts, w.w, a, b, { own: true }); // where stairs go on over several floors they must lie the same way on all of them
    }
  }
  /* The doors of a stairwell. Without a mapped one it gets one at an end that looks onto a corridor, and not in the middle of
     its longest wall as other rooms do, for there the stairs run */
  function wellDoors(p, r) {
    const mine = p.doors.filter(d => (!d.lv || d.lv.some(l => r.lv.includes(l))) && r.xz.some((q, i) => { const n = r.xz[(i + 1) % r.xz.length]; return onto(q[0], q[1], n[0], n[1], d.x, d.z).d < 0.6; })); if (mine.length) return mine;
    const box = S.boxOf(r.xz), others = p.polys.filter(q => q !== r && q.lv.some(l => r.lv.includes(l))); let best = null;
    for (const k of [0, 1]) for (const [u, v, su, sv] of [[k * box.A, box.B / 2, k ? 1 : -1, 0], [k ? box.A - 0.75 : 0.75, 0, 0, -1], [k ? box.A - 0.75 : 0.75, box.B, 0, 1]]) { const q = box.at(u, v), o = box.at(u + su * 0.7, v + sv * 0.7); let sc = W.inside(p.c, p.b, o[0], o[1]) ? 1 : -1; for (const t of others) if (inPoly(t.xz, o[0], o[1])) { sc = t.kind === 'corridor' ? 3 : t.kind === 'area' ? 2 : -1; if (sc < 0) break; } if (!best || sc > best.sc) best = { sc, d: { x: q[0], z: q[1], w: 1.15 } }; }
    r.own = best.d; return [best.d];
  }

  /* ---- one floor of one part: its walls as loose pieces, with every door cut out ---- */
  const fy = (p, l) => p.X.y0 + (l - p.X.g) * p.X.hL;
  /* the floor you stand on: the highest one not above your knees. The ground floor also takes a high step up from the street */
  const lvl = (p, feet) => { const L = p.levels; let best = L[0]; for (const l of L) if (fy(p, l) <= feet + 0.6 + (l === p.X.g ? 1.4 : 0)) best = l; return best; };
  const CW = 8, hk = (x, z) => (Math.floor(z / CW) + 2048) * 4096 + Math.floor(x / CW) + 2048;
  function hash(list) { // which pieces of wall are near a spot
    const m = new Map(); for (const s of list) for (let j = Math.floor((Math.min(s[1], s[3]) - 1.7) / CW); j <= Math.floor((Math.max(s[1], s[3]) + 1.7) / CW); j++) for (let i = Math.floor((Math.min(s[0], s[2]) - 1.7) / CW); i <= Math.floor((Math.max(s[0], s[2]) + 1.7) / CW); i++) { const k = (j + 2048) * 4096 + i + 2048; let l = m.get(k); if (!l) m.set(k, (l = [])); l.push(s[0], s[1], s[2], s[3]); }
    for (const [k, l] of m) m.set(k, new Float32Array(l)); return m;
  }
  /* a room nobody has mapped a door for: one on its longest side that looks onto a corridor or an open area. Where it has only unmapped
     floor round it, the door is on the side that lies nearest to a way in, so that whoever comes in finds it before him */
  function ownDoor(p, r, rooms, ways) {
    let best = null; const n = r.xz.length;
    for (let i = 0; i < n; i++) {
      const a = r.xz[i], b = r.xz[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz); if (len < 1.3) continue; const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2; let nx = dz / len, nz = -dx / len; if (inPoly(r.xz, mx + nx * 0.3, mz + nz * 0.3)) { nx = -nx; nz = -nz; }
      const ox = mx + nx * 0.7, oz = mz + nz * 0.7; let sc = W.inside(p.c, p.b, ox, oz) ? 1 : -1; for (const q of rooms) if (q !== r && inPoly(q.xz, ox, oz)) { sc = q.kind === 'corridor' ? 3 : q.kind === 'area' ? 2 : -1; if (sc < 0) break; }
      const near = sc === 1 && ways.length ? Math.min(...ways.map(w => Math.hypot(w.x - mx, w.z - mz))) : -len; if (sc > 0 && (!best || sc > best.sc || (sc === best.sc && near < best.near))) best = { sc, len, near, x: mx, z: mz };
    }
    return best && { x: best.x, z: best.z, w: Math.min(1.5, best.len * 0.6) };
  }
  function floorOf(p, l) {
    let F = p.floors.get(l); if (F) return F; const x = p.X, gaps = [], ways = l === x.g ? x.ways.filter(w => w.p === p) : [];
    let shell = []; for (const e of p.edges) if (!(e.q && e.q.ready && e.q.levels.includes(l))) shell.push([e.ax, e.az, e.bx, e.bz, e.nx, e.nz]);
    const rooms = p.polys.filter(r => r.lv.includes(l)), doors = p.doors.filter(d => !d.lv || d.lv.includes(l)).map(d => ({ x: d.x, z: d.z, w: d.w })); let inner = [];
    for (const r of rooms) if (r.kind === 'room') for (let i = 0; i < r.xz.length; i++) { const a = r.xz[i], c = r.xz[(i + 1) % r.xz.length]; inner.push([a[0], a[1], c[0], c[1]]); }
    for (const w of p.lines) if (w.lv.includes(l)) for (let i = 0; i + 1 < w.xz.length; i++) inner.push([w.xz[i][0], w.xz[i][1], w.xz[i + 1][0], w.xz[i + 1][1]]);
    for (const r of rooms) if (r.kind === 'room' && !doors.some(d => { for (let i = 0; i < r.xz.length; i++) { const a = r.xz[i], c = r.xz[(i + 1) % r.xz.length]; if (onto(a[0], a[1], c[0], c[1], d.x, d.z).d < 0.5) return true; } return false; })) { const d = r.own || ownDoor(p, r, rooms, ways); if (d) doors.push(d); }
    /* the door each named room is entered by: its plate goes over it, on the side that is not the room */
    const plates = []; for (const r of rooms) { if (r.kind !== 'room' || !(r.name || r.what)) continue; let best = null, bd = 0.5; for (const d of doors) for (let i = 0; i < r.xz.length; i++) { const a = r.xz[i], c = r.xz[(i + 1) % r.xz.length], len = Math.hypot(c[0] - a[0], c[1] - a[1]); if (len < 0.8) continue; const q = onto(a[0], a[1], c[0], c[1], d.x, d.z); if (q.d < bd) { bd = q.d; let nx = (c[1] - a[1]) / len, nz = -(c[0] - a[0]) / len; if (inPoly(r.xz, q.x + nx * 0.2, q.z + nz * 0.2)) { nx = -nx; nz = -nz; } best = { r, x: q.x, z: q.z, nx, nz }; } } if (best && W.inside(p.c, p.b, best.x + best.nx * 0.5, best.z + best.nz * 0.5)) plates.push(best); }
    /* cut each door out of the wall it stands in, and out of every other wall along the same line (two rooms share a wall) */
    const cut = (list, ds, out) => {
      for (const d of ds) {
        let pd = 0.5, ux = 0, uz = 0, px = 0, pz = 0, s0 = null; for (const s of list) { const q = onto(s[0], s[1], s[2], s[3], d.x, d.z); if (q.d < pd) { pd = q.d; px = q.x; pz = q.z; s0 = s; } } if (!s0) continue;
        { const len = Math.hypot(s0[2] - s0[0], s0[3] - s0[1]) || 1; ux = (s0[2] - s0[0]) / len; uz = (s0[3] - s0[1]) / len; } const next = [], h = d.w / 2;
        for (const s of list) {
          const ex = s[2] - s[0], ez = s[3] - s[1], len = Math.hypot(ex, ez); if (len < 1e-3) continue; const vx = ex / len, vz = ez / len, along = (px - s[0]) * vx + (pz - s[1]) * vz, off = Math.abs((px - s[0]) * vz - (pz - s[1]) * vx);
          if (Math.abs(vx * ux + vz * uz) < 0.94 || off > 0.35 || along < -h || along > len + h) { next.push(s); continue; }
          const a = along - h, c = along + h; if (a > 0.08) next.push([s[0], s[1], s[0] + vx * a, s[1] + vz * a, s[4], s[5]]); if (c < len - 0.08) next.push([s[0] + vx * c, s[1] + vz * c, s[2], s[3], s[4], s[5]]);
        }
        list = next; out.push([px - ux * h, pz - uz * h, px + ux * h, pz + uz * h, s0[4], s0[5]]);
      }
      return list;
    };
    const over = []; inner = cut(inner, doors, gaps); shell = cut(shell, ways, over);
    const y = fy(p, l), rail = [], stop = [], holes = p.flights.flatMap(f => S.holes(f, y)), lids = p.flights.flatMap(f => S.holes(f, y + x.hL)); for (const f of p.flights) { const o = S.fence(f, y); rail.push(...o.rail); stop.push(...o.wall); } // the openings stairs come up and go up through, and what keeps you from falling into them
    const panes = windows(p, l, y, shell, inner);
    F = { l, y, shell, inner, gaps, over, panes, rooms, plates, ways, rail, holes, lids, flights: p.flights.filter(f => f.a <= l && f.b >= l), near: hash(shell.concat(inner, rail, stop)) }; p.floors.set(l, F); return F;
  }
  /* ---- the windows of one floor ----
     A window of the front is kept where its whole width is still outer wall (no door, no other part of the house), where
     the ground outside lies below its sill, and where no other house stands before it. An inner wall that meets the
     front in the middle of a window makes it narrower. A room is often drawn a little inside the outer wall, or even outside
     it, because the outlines of houses come rounded to some forty centimetres: the window is cut through both, from `deep`
     inside the front to `out` outside it. Each window: its middle, half its width h, its sill and its head (metres above the
     floor), and the walls it goes through. */
  const lies = (s, w, most, least = -0.12) => { // does this piece of wall run along that window? How far inside the front it lies, or null
    const ex = s[2] - s[0], ez = s[3] - s[1], len = Math.hypot(ex, ez); if (len < 0.05 || Math.abs(ex * w.tx + ez * w.tz) / len < 0.97) return null;
    const off = (w.x - s[0]) * w.nx + (w.z - s[1]) * w.nz; if (off < least || off > most) return null; const a = (s[0] - w.x) * w.tx + (s[1] - w.z) * w.tz, b = (s[2] - w.x) * w.tx + (s[3] - w.z) * w.tz; return { off, a: Math.min(a, b), b: Math.max(a, b) };
  };
  function windows(p, l, y, shell, inner) {
    const X = p.X, out = []; if (!p.panes || (OW.hang && OW.hang.blind(X))) return out; // a museum lit from above has no windows, and its walls are full
    const cap = X.hL - 0.3;
    for (const w of p.panes) {
      const sill = w.wide ? 0.5 : 0.9, head = Math.min(cap, w.wide ? X.hL * 0.88 : Math.max(2.25, Math.min(3.4, X.hL * 0.76))); if (head - sill < 0.7) continue;
      { const on = []; for (const s of shell) { const k = lies(s, w, 0.12); if (k && k.b > -w.h - 0.1 && k.a < w.h + 0.1) on.push(k); } on.sort((q, r) => q.a - r.a); let to = -w.h - 0.1; for (const k of on) if (k.a < to + 0.02) to = Math.max(to, k.b); if (to < w.h + 0.1) continue; } // outer walls come in pieces of six metres: together they must reach across the window
      let a = -w.h, b = w.h, deep = 0, far = 0.24; const skin = [];
      for (const s of inner) {
        const k = lies(s, w, 0.9, -0.75); if (k) { if (k.b > a && k.a < b) { deep = Math.max(deep, k.off); far = Math.max(far, 0.04 - k.off); skin.push(s); } continue; }
        for (let e = 0; e < 4; e += 2) { const off = (w.x - s[e]) * w.nx + (w.z - s[e + 1]) * w.nz, at = (s[e] - w.x) * w.tx + (s[e + 1] - w.z) * w.tz; if (off > -0.75 && off < 0.9 && at > a - 0.08 && at < b + 0.08) { if (at - a > b - at) b = Math.min(b, at - 0.12); else a = Math.max(a, at + 0.12); } }
      }
      if (b - a < 0.45) continue; const m = (a + b) / 2, x = w.x + w.tx * m, z = w.z + w.tz * m, g = p.c.frame.toGeo(x + w.nx * 0.7, 0, z + w.nz * 0.7), land = W.heightAt(g.lat, g.lon); if (land === null ? l < X.g : land > y + sill - 0.05) continue;
      let shut = false; Ph.near(g.lat, g.lon, 0.1, -1e9, (c, q, qx, qz) => { if (!shut && W.inside(c, q, qx, qz) && Ph.roofAt(c, q, qx, qz) > y + sill + 0.5 && Ph.bottom(c, q) < y + head - 0.3) shut = true; }); if (shut) continue;
      out.push({ x, z, tx: w.tx, tz: w.tz, nx: w.nx, nz: w.nz, h: (b - a) / 2, sill, head, deep, out: far, skin });
    }
    return out;
  }
  /* what js/phys.js asks of a part that can be entered */
  function face(p) {
    p.walls = (lo, hi, x, z) => { // the pieces of wall near a spot, on the floor these heights are on; null where the part is solid (above its top floor, below its lowest)
      if (!p.ready) return null; const L = p.levels, feet = lo - 0.45; if (lo > fy(p, L[L.length - 1]) + p.X.hL - 0.3 || feet < fy(p, L[0]) - (p.grounded && L[0] === p.X.g ? 2.6 : 0.7)) return null;
      if (p.flights.length) { const f = S.on(p.flights, x, z, feet); if (f) { I.climb = performance.now(); return (f.hem ||= new Float32Array(f.sides.flat())); } } // on the stairs only their two sides hold you
      return floorOf(p, lvl(p, feet)).near.get(hk(x, z)) || NONE;
    };
    p.floorAt = (y, x, z) => { if (!p.ready) return null; const l = lvl(p, y - 0.6), f = fy(p, l), own = p.grounded || f <= y + (l === p.X.g ? 1.4 : 0) ? f : null; if (!p.flights.length || x === undefined) return own;
      const s = S.under(p.flights, x, z, y); return s === null ? own : own === null || S.open(p.flights, x, z, f) ? s : Math.max(own, s); }; // stairs carry you, and where they come up through a floor there is no floor
    p.ceilingAt = (head, x, z) => { if (!p.ready) return null; let c = head < fy(p, p.levels[0]) - 0.5 ? p.foot : fy(p, lvl(p, head - 2.4)) + p.X.hL - 0.1; if (p.flights.length && x !== undefined) for (let k = 0; k < 3 && S.open(p.flights, x, z, c + 0.1); k++) c += p.X.hL; return c >= head - 0.4 ? c : null; };
  }
  I.plan = (c, b) => { const a = c.plans; if (!a) return null; const p = a[b]; return p && p.ready ? p : null; };
  /* what to call the part of a house you stand in or before: its own name if it has one, else that of the whole house */
  I.nameOf = p => (p ? p.name || (p.X && p.X.name) || '' : '');
  I.called = p => I.nameOf(p) || (l => (l.length ? 'Home of ' + l[0].name + (l.length > 1 ? ' and others' : '') : ''))(p && p.X && OW.homes && OW.homes.living ? OW.homes.living(p.X) : []); /* a house without a name, in whose mapped rooms an avatar lives */

  /* ---- drawing ---- */
  /* Inside it is lamp light, the same at noon and at midnight: no sun comes through a roof. Walls are a little darker where they meet the floor, and long halls fall off into the distance */
  const matIn = () => (matIn.m ||= OW.gfx.material({
    ...OW.gfx.STENCIL.mark, // where the inside of a house is drawn, the land is not: a house on a slope is dug into it
    vs: `attribute vec3 aTint; attribute float aRise; varying vec3 vC, vN, vP; varying float vR; void main(){ vC = aTint; vR = aRise; vN = normalize(mat3(modelMatrix) * normal); vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,
    fs: `varying vec3 vC, vN, vP; varying float vR; void main(){ vec3 n = normalize(vN), up = normalize(vP - uEarth); float f = dot(n, up), k = f > .5 ? 1. : f < -.5 ? .92 : .74 + .26 * abs(dot(n, normalize(vec3(.42, 0., .91)))); k *= mix(.6, 1., smoothstep(0., 1.1, vR)) * mix(1., .7, smoothstep(6., 70., distance(vP, uCam))); gl_FragColor = vec4(tone(lamp(vC * k)), 1.); }`,
  }));
  const matGate = () => (matGate.m ||= OW.gfx.solid({ tint: true, shine: 0, self: 1.15 }));
  /* Daylight that falls in through a window: a soft patch on the floor before it, as bright as the sky is now, and brighter where the sun stands before the window */
  const matBeam = () => (matBeam.m ||= OW.gfx.material({
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -4, blending: T.CustomBlending, blendSrc: 201, blendDst: 201, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: 201, /* 201: one, so that light is added to what is there. The page's three.js leaves that name out */
    vs: `varying vec2 vQ; varying vec3 vP, vN; void main(){ vQ = uv; vN = normalize(mat3(modelMatrix) * normal); vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,
    fs: `varying vec2 vQ; varying vec3 vP, vN; void main(){ float mu = dot(normalize(vP - uEarth), uSun), e = 1. - vQ.x * vQ.x; vec3 l = ambientAt(mu) * .8 + 1.6 * uDirect * sunTint(mu) * max(dot(vN, uSun), 0.); gl_FragColor = vec4(tone(l * .3) * e * e * pow(1. - vQ.y, 1.6) * smoothstep(0., .06, vQ.y) * .34, 1.); }`,
  }));
  const TONE = { reveal: [0.5, 0.475, 0.43], sash: [0.62, 0.6, 0.56], room: [0.125, 0.098, 0.072], corridor: [0.098, 0.086, 0.074], area: [0.112, 0.094, 0.074], base: [0.102, 0.092, 0.079], tread: [0.17, 0.15, 0.128], riser: [0.105, 0.092, 0.078], side: [0.31, 0.285, 0.245], rail: [0.045, 0.032, 0.022], wall: [0.4, 0.365, 0.31], shell: [0.35, 0.32, 0.275], lid: [0.43, 0.41, 0.375] }; // sand plaster, dark timber, bare screed where nothing is mapped
  const drop = m => { if (!m) return; OW.unplace(m.group); OW.view.scene.remove(m.group); m.group.traverse(q => { if (q.geometry) q.geometry.dispose(); }); if (m.pins) m.pins.off(); if (m.plate) { m.plate.material.uniforms.uTex.value.dispose(); m.plate.material.dispose(); } };
  const geoAt = (p, x, z, h, foot) => { const q = p.c.frame.toGeo(x, 0, z); return { lat: q.lat, lon: q.lon, abs: true, alt: h, foot }; };
  /* The plates of one floor: all their lettering on one sheet, a small board over each door. */
  function nameplates(F, y) {
    const l = F.plates.slice(0, 96); if (!l.length) return null; const CW2 = 320, CH = 72, cols = l.length > 24 ? 4 : 2, rows = Math.ceil(l.length / cols), cv = document.createElement('canvas'), cx = cv.getContext('2d'); cv.width = CW2 * cols; cv.height = CH * rows; const P = [], Q = [], ix = [];
    l.forEach((q, k) => { const u = (k % cols) * CW2, v = Math.floor(k / cols) * CH, text = OW.help.short(q.r.name || q.r.what, 40); cx.fillStyle = '#211d19'; cx.fillRect(u, v, CW2, CH); cx.fillStyle = '#b99a6b'; cx.fillRect(u + 4, v + CH - 8, CW2 - 8, 2); cx.fillStyle = '#f1e9da'; let s = 34; do { cx.font = `400 ${s}px "Old Standard", Georgia, serif`; s -= 2; } while (cx.measureText(text).width > CW2 - 28 && s > 13); cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(text, u + CW2 / 2, v + CH / 2 - 2, CW2 - 20);
      const hw = 0.42, h = 0.19, tx = -q.nz, tz = q.nx, ox = q.x + q.nx * 0.05, oz = q.z + q.nz * 0.05, y0 = y + DOOR_H + 0.06, i = P.length / 3, a = u / cv.width, b = (u + CW2) / cv.width, c = v / cv.height, d = (v + CH) / cv.height; /* seen from the side the plate faces, its left end lies towards -t turned round */ P.push(ox + tx * hw, y0, oz + tz * hw, ox - tx * hw, y0, oz - tz * hw, ox - tx * hw, y0 + h, oz - tz * hw, ox + tx * hw, y0 + h, oz + tz * hw); Q.push(a, d, b, d, b, c, a, c); ix.push(i, i + 1, i + 2, i, i + 2, i + 3); });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(Q), 2)); g.setIndex(ix); g.computeBoundingSphere(); const t = new T.CanvasTexture(cv); t.flipY = false; t.colorSpace = T.NoColorSpace; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; const mat = matPic(); mat.uniforms.uTex.value = t; const m = new T.Mesh(g, mat); m.renderOrder = -2; return m;
  }
  async function build(p, l) {
    const F = floorOf(p, l), x = p.X, o = p.c.o, b = p.b, y = F.y - p.drop, top = y + x.hL - 0.05, P = [], Nn = [], C = [], R = [], ix = [];
    /* An upright piece of wall whose face looks towards (fx, fz). Each reaches two millimetres past its ends: where a tall piece stands beside one over a door,
       their edges do not share their corners, and the dark behind would shine through the seam in single dots */
    const wall = (ax, az, bx, bz, y0, y1, fx, fz, col) => { { const n = Math.hypot(bx - ax, bz - az) || 1, e = ((bx - ax) / n) * 0.002, f = ((bz - az) / n) * 0.002; ax -= e; az -= f; bx += e; bz += f; y1 += 0.002; } if (-(bz - az) * fx + (bx - ax) * fz < 0) { const t = ax, u = az; ax = bx; az = bz; bx = t; bz = u; } const i = P.length / 3; P.push(ax, y0, az, bx, y0, bz, bx, y1, bz, ax, y1, az); for (let k = 0; k < 4; k++) { Nn.push(fx, 0, fz); C.push(col[0], col[1], col[2]); } R.push(y0 - y, y0 - y, y1 - y, y1 - y); ix.push(i, i + 1, i + 2, i, i + 2, i + 3); };
    /* a piece of wall with the windows left out that go through it: below their sill and above their head it stays */
    const pierced = (s, y0, faces, col, front) => {
      const dx = s[2] - s[0], dz = s[3] - s[1], len = Math.hypot(dx, dz) || 1, put = (a, b, lo, hi) => { if (b - a > 0.004 && hi - lo > 0.004) for (const [nx, nz] of faces) wall(s[0] + (dx * a) / len, s[1] + (dz * a) / len, s[0] + (dx * b) / len, s[1] + (dz * b) / len, lo, hi, nx, nz, col); };
      const cuts = []; if (F.panes.length && y0 === y) for (const w of F.panes) { if (front ? !lies(s, w, 0.12) : !w.skin.includes(s)) continue; const c = ((w.x - s[0]) * dx + (w.z - s[1]) * dz) / len, a = Math.max(0, c - w.h), b = Math.min(len, c + w.h); if (b > a) cuts.push([a, b, w]); }
      cuts.sort((q, r) => q[0] - r[0]); let at = 0; for (const [a, b, w] of cuts) { if (a > at) put(at, a, y0, top); const f = Math.max(a, at); put(f, b, y0, y + w.sill); put(f, b, y + w.head, top); at = Math.max(at, b); } put(at, len, y0, top);
    };
    for (const s of F.shell) pierced(s, y, [[-s[4], -s[5]]], TONE.shell, true);
    for (const s of F.over) wall(s[0], s[1], s[2], s[3], y + DOOR_H, top, -s[4], -s[5], TONE.shell); // above the ways in
    const painted = F.rooms.filter(r => r.tint), paint = (x0, z0) => { const r = painted.find(q => inPoly(q.xz, x0, z0)); return r ? r.tint.wall : TONE.wall; }; // a home has walls of its own colour
    for (const s of F.inner.concat(F.gaps.map(g => [g[0], g[1], g[2], g[3], 1]))) { const dx = s[2] - s[0], dz = s[3] - s[1], len = Math.hypot(dx, dz) || 1, a = [dz / len, -dx / len], c = [-dz / len, dx / len], mx = (s[0] + s[2]) / 2, mz = (s[1] + s[3]) / 2, y0 = s[4] ? y + DOOR_H : y; if (!painted.length) pierced(s, y0, [a, c], TONE.wall); else for (const f of [a, c]) pierced(s, y0, [f], paint(mx + f[0] * 0.25, mz + f[1] * 0.25)); }
    // floors and the ceiling are flat shapes: a worker cuts them into triangles
    const ringOf = (a, i0, i1) => { const r = []; for (let i = i0; i < i1; i++) r.push(a[i * 2], a[i * 2 + 1]); return r; }, foot = { ring: ringOf(o.ring, o.start[b], o.start[b + 1]), holes: [] }; if (o.hown) for (let h = o.hown[b]; h < o.hown[b + 1]; h++) foot.holes.push(ringOf(o.hole, o.hstart[h], o.hstart[h + 1]));
    const shapes = [foot].concat(F.rooms.map(r => ({ ring: r.xz.flat(), holes: [] }))), tri = await W.triangulate(shapes);
    if (I.plans.get(p.k) !== p || !p.ready || p.floors.get(l) !== F) return null; // the house changed meanwhile
    const lay = (shape, t, yy, upward, col, open = []) => { const a = shape.ring.concat(...shape.holes); if (open.length) { /* with the openings for the stairs cut out */ const v = (x, z) => { P.push(x, yy, z); Nn.push(0, upward ? 1 : -1, 0); C.push(col[0], col[1], col[2]); R.push(9); }; for (let k = 0; k + 2 < t.length; k += 3) for (const q of S.cut([a[t[k] * 2], a[t[k] * 2 + 1], a[t[k + 1] * 2], a[t[k + 1] * 2 + 1], a[t[k + 2] * 2], a[t[k + 2] * 2 + 1]], open)) { const i = P.length / 3, up = (q[3] - q[1]) * (q[4] - q[0]) - (q[2] - q[0]) * (q[5] - q[1]) > 0; v(q[0], q[1]); if (up === upward) { v(q[2], q[3]); v(q[4], q[5]); } else { v(q[4], q[5]); v(q[2], q[3]); } ix.push(i, i + 1, i + 2); } return; }
      const i = P.length / 3; for (let k = 0; k < a.length; k += 2) { P.push(a[k], yy, a[k + 1]); Nn.push(0, upward ? 1 : -1, 0); C.push(col[0], col[1], col[2]); R.push(9); } for (let k = 0; k + 2 < t.length; k += 3) { const u = t[k] * 2, v = t[k + 1] * 2, w = t[k + 2] * 2, faces = (a[v + 1] - a[u + 1]) * (a[w] - a[u]) - (a[v] - a[u]) * (a[w + 1] - a[u + 1]) > 0; if (faces === upward) ix.push(i + t[k], i + t[k + 1], i + t[k + 2]); else ix.push(i + t[k], i + t[k + 2], i + t[k + 1]); } };
    lay(foot, tri[0], y - 0.02, true, TONE.base, F.holes); lay(foot, tri[0], top, false, TONE.lid, F.lids);
    F.rooms.forEach((r, n) => { const t = r.tint ? r.tint.floor : TONE[r.kind] || TONE.room, v = 0.9 + 0.2 * (((Math.imul(+String(r.id).slice(1) || n, 2654435761) >>> 0) % 1000) / 1000); lay(shapes[n + 1], tri[n + 1], y + (r.kind === 'room' ? 0.03 : r.kind === 'corridor' ? 0.02 : 0.012), true, [t[0] * v, t[1] * v, t[2] * v], F.holes); });
    /* the stairs that touch this floor, and the rails round their openings */
    const quad = (a, b2, c, d, n, tone, rise) => { const u = [b2[0] - a[0], b2[1] - a[1], b2[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], f = (u[1] * v[2] - u[2] * v[1]) * n[0] + (u[2] * v[0] - u[0] * v[2]) * n[1] + (u[0] * v[1] - u[1] * v[0]) * n[2] >= 0, i = P.length / 3, col = TONE[tone]; for (const q of f ? [a, b2, c, d] : [a, d, c, b2]) { P.push(q[0], q[1], q[2]); Nn.push(n[0], n[1], n[2]); C.push(col[0], col[1], col[2]); R.push(rise); } ix.push(i, i + 1, i + 2, i, i + 2, i + 3); };
    /* the windows: the thickness of the wall round each opening, a frame with bars at its outer side, and the daylight on the floor before it */
    const L = { P: [], N: [], Q: [], ix: [] };
    for (const w of F.panes) {
      const OUT = w.out;
      const at = (s, o, h) => [w.x + w.tx * s + w.nx * o, h, w.z + w.tz * s + w.nz * o], lo = y + w.sill, hi = y + w.head, a = -w.h, b = w.h, i0 = -w.deep - 0.01;
      quad(at(a, i0, lo), at(b, i0, lo), at(b, OUT, lo), at(a, OUT, lo), [0, 1, 0], 'reveal', 9); quad(at(a, i0, hi), at(b, i0, hi), at(b, OUT, hi), at(a, OUT, hi), [0, -1, 0], 'reveal', 9);
      quad(at(a, i0, lo), at(a, OUT, lo), at(a, OUT, hi), at(a, i0, hi), [w.tx, 0, w.tz], 'reveal', 9); quad(at(b, i0, lo), at(b, OUT, lo), at(b, OUT, hi), at(b, i0, hi), [-w.tx, 0, -w.tz], 'reveal', 9);
      const bar = (s0, s1, h0, h1) => quad(at(s0, OUT - 0.04, h0), at(s1, OUT - 0.04, h0), at(s1, OUT - 0.04, h1), at(s0, OUT - 0.04, h1), [-w.nx, 0, -w.nz], 'sash', 9), n = Math.max(1, Math.round((b - a) / 0.75)), over = hi - lo > 1.5 ? hi - Math.min(0.7, (hi - lo) * 0.3) : 0;
      bar(a, b, lo, lo + 0.07); bar(a, b, hi - 0.07, hi); bar(a, a + 0.06, lo, hi); bar(b - 0.06, b, lo, hi); for (let k = 1; k < n; k++) { const s = a + ((b - a) * k) / n; bar(s - 0.025, s + 0.025, lo, hi); } if (over) bar(a, b, over - 0.025, over + 0.025);
      if (l >= p.X.g) { const k = L.P.length / 3, r = 2.3, q = [at(a, -w.deep - 0.03, y + 0.045), at(b, -w.deep - 0.03, y + 0.045), at(b + 0.5, -w.deep - r, y + 0.045), at(a - 0.5, -w.deep - r, y + 0.045)]; q.forEach((v, j) => { L.P.push(v[0], v[1], v[2]); L.N.push(w.nx, 0.35, w.nz); L.Q.push(j === 0 || j === 3 ? -1 : 1, j < 2 ? 0 : 1); }); const up = (q[1][2] - q[0][2]) * (q[2][0] - q[0][0]) - (q[1][0] - q[0][0]) * (q[2][2] - q[0][2]) > 0; L.ix.push(...(up ? [k, k + 1, k + 2, k, k + 2, k + 3] : [k, k + 2, k + 1, k, k + 3, k + 2])); }
    }
    for (const f of F.flights) S.draw(f, p.drop, quad); for (const s of F.rail) S.rail([s[0], y, s[1]], [s[2], y, s[3]], quad);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(Nn), 3)); g.setAttribute('aTint', new T.BufferAttribute(new Float32Array(C), 3)); g.setAttribute('aRise', new T.BufferAttribute(new Float32Array(R), 1)); g.setIndex(ix); g.computeBoundingSphere();
    const group = new T.Group(), mesh = new T.Mesh(g, matIn()); mesh.renderOrder = -4; group.add(mesh); group.visible = false;
    if (L.P.length) { const h = new T.BufferGeometry(); h.setAttribute('position', new T.BufferAttribute(new Float32Array(L.P), 3)); h.setAttribute('normal', new T.BufferAttribute(new Float32Array(L.N), 3)); h.setAttribute('uv', new T.BufferAttribute(new Float32Array(L.Q), 2)); h.setIndex(L.ix); h.computeBoundingSphere(); const m = new T.Mesh(h, matBeam()); m.renderOrder = 1; group.add(m); } OW.view.scene.add(group); OW.place(group, p.c.lat, p.c.lon, 0);
    const items = [], plate = nameplates(F, y); if (plate) group.add(plate); const card = r => ({ title: r.name || r.what, sub: [r.name && r.what ? r.what : '', 'floor ' + l, I.nameOf(p)].filter(Boolean).join(', '), credit: '© OpenStreetMap contributors' }), over = new Set(F.plates.map(q => q.r)); for (const q of F.plates) items.push({ ...geoAt(p, q.x + q.nx * 0.12, q.z + q.nz * 0.12, F.y + DOOR_H + 0.42), icon: 'dot', size: 0.3, enter: () => OW.enter.plate(p, l, q), card: card(q.r) }); for (const r of F.rooms) if ((r.name || r.what) && !over.has(r)) { const c = mid(r.xz); items.push({ ...geoAt(p, c[0], c[1], F.y + 2.1), icon: 'dot', size: 0.45, title: r.name || r.what, card: card(r) }); }
    for (const f of F.flights) for (const [end, q, to] of [[f.a, f.pts[0], f.b], [f.b, f.pts[f.pts.length - 1], f.a]]) if (end === l) items.push({ ...geoAt(p, q[0], q[1], F.y + 1.25), icon: 'dot', size: 0.4, title: `Stairs ${to > l ? 'up' : 'down'} to floor ${to}`, card: { title: `Stairs ${to > l ? 'up' : 'down'} to floor ${to}`, sub: I.nameOf(p), text: f.own ? 'The staircase is on the map; how it runs is a guess.' : 'Drawn as mapped.', credit: '© OpenStreetMap contributors' } });
    const pins = items.length ? OW.pins.make({ color: '#f6cea0', noGhost: true, noStem: true, labelRange: 15 }).set(items) : null; if (pins) pins.group.visible = false;
    return { group, l, pins, plate, stale: false };
  }
  /* A photographed city does not always have its walls where the map has their outlines, and a portal or a plinth stands out from its wall. If the photo's wall is
     before a way in, the doorway is set into that wall, or nobody would see it: this many metres out. The wall is felt for above the door, where no car and
     no hedge is taken for it; then the doorway goes before whatever sticks out of it at the height of the door */
  const ahead = (p, w) => {
    const M = OW.mesh; if (!M || !M.live || !M.city) return 0; const g = w.h ?? p.X.y0, a = geoAt(p, w.x, w.z, 0), b = geoAt(p, w.x + w.nx * 3, w.z + w.nz * 3, 0), way = G.bearing(a.lat, a.lon, b.lat, b.lon), most = M.city.whole ? 2.2 : 4.5, sides = [-w.w / 2, 0, w.w / 2], feel = (s, h) => { const q = geoAt(p, w.x - w.nz * s, w.z + w.nx * s, 0); return M.across(q.lat, q.lon, way, g + h, most + 0.6); };
    const face = [2.8, 3.8].flatMap(h => sides.map(s => feel(s, h)[0])).filter(k => k <= most).sort((x, y) => x - y); if (face.length < 3) return 0; const wall = face[Math.floor(face.length / 2)]; let out = 0;
    for (const h of [0.5, 1.3, 2.1]) for (const s of sides) for (const k of feel(s, h)) if (k < wall + 0.5) out = Math.max(out, k); return Math.round(out * 50) / 50;
  };
  const outs = p => p.X.ways.filter(w => w.p === p).map(w => ahead(p, w));
  /* Steps before a door. In a photographed city a door may lie half a storey above the street, at the head of a flight of steps. A floor laid at the height of the land then had its lit doorway
     behind them (found on 30 December 2026 at the Old Provost's house in the castle of Prague), so the whole house is lifted to its threshold. The photo is felt from the wall outwards: what
     begins higher than a sill and comes down to the street by no more than a step at a time, as wide as the door, is a flight of steps. A hedge, a car or a porch ends all at once.
     It leads straight down, or to one side along the wall. Or there are none, and the whole ground before the door lies higher in the photo than the land does: a terrace, if one can walk up to it
     from the street (joined, js/mesh.js): the roof over an entrance is flat too, but ends all at once.
     up: how high the threshold lies above the land there, 0 where there are no steps. top: the same as a height of the world. way: from their foot to their head, each spot as [metres before
     the wall, metres to the side, its height]. Null as long as the photo is too coarse to tell */
  const stoop = (p, w) => {
    const M = OW.mesh, NO = { up: 0, way: null }; if (!M || !M.live || (M.city && !M.city.whole)) return NO; const land = W.heightAt(w.lat, w.lon); if (land === null || !M.sharp(w.lat, w.lon)) return null;
    const half = clamp(w.w / 2 - 0.3, 0.3, 0.6), out = ahead(p, { ...w, h: land }), geo = (k, s) => geoAt(p, w.x + w.nx * k - w.nz * s, w.z + w.nz * k + w.nx * s, 0), high = (k, s) => { const q = geo(k, s), t = M.top(q.lat, q.lon, land + 3.6); return t === null ? null : t - land; };
    const row = (k, s, side) => { const l = [-half, 0, half].map(d => (side ? high(k + d * 0.6, s) : high(k, s + d))); if (l.includes(null)) return null; l.sort((a, b) => a - b); return l[2] - l[0] > 0.35 ? null : l[1]; };
    const top = row(out + 0.3, 0); if (top === null || top < 0.3 || top > 3.2) return NO; const near = row(out + 0.12, 0), up = near !== null && near > top && near < top + 0.25 ? near : top;
    const open = high(out + 8, 0), oq = geo(out + 8, 0), og = W.heightAt(oq.lat, oq.lon), lies = open === null || og === null ? 0 : clamp(open + land - og, 0, 0.6), street = (v, k, s) => { const q = geo(k, s), g = W.heightAt(q.lat, q.lon); return g !== null && v + land - g < lies + 0.3; }; /* lies: so much the photographed street lies above the land here */
    const down = side => { const k0 = out + (side ? 0.75 : 0.3), at = d => (side ? [k0, side * d] : [k0 + d, 0]); let h = side ? row(k0, 0, true) : top, foot = 0, low = 0; if (h === null || Math.abs(h - top) > 0.35) return null;
      for (let d = 0.3; d < 9; d += 0.3) { const v = row(...at(d), !!side); if (v === null || v > h + 0.15 || h - v > 0.42) return null; if (h - v > 0.05) { foot = d; low = 0; } else low += 0.3; h = v; if (low >= 0.6 && top - h > 0.25 && street(h, ...at(d))) return [[...at(foot + 0.8), h], ...(side ? [[k0, 0, top]] : [[out + 0.6, 0, top]])]; } return null; };
    const terrace = () => { for (let d = 0.6; d < 4.3; d += 0.4) { const v = row(out + 0.3 + d, 0); if (v === null || Math.abs(v - top) > 0.2) return null; } const q = geo(out + 2.5, 0); return M.joined && M.joined(q.lat, q.lon, land + top) ? [[out + 1.7, 0, top]] : null; };
    const way = down(0) || down(1) || down(-1) || terrace(); if (!way) return NO; let wide = half + 0.4; for (const e of [1, -1]) for (let d = 0.6; d <= 5; d += 0.4) { const v = high(out + 0.6, e * d); if (v === null || v < 0.2 || v > top + 0.4) break; wide = Math.max(wide, d + 0.3); }
    const cos = Math.cos(w.lat * G.D2R); return { up, top: land + up, way: way.map(([k, a, h]) => [k, a, land + h]), wide, lat: w.lat, lon: w.lon, most: land + top + 0.35, line: [...way.map(([k, s]) => geo(k, s)), w].map(q => [(q.lon - w.lon) * 111195 * cos, (w.lat - q.lat) * 111195]) }; };
  const stoops = (I.stoops = new Map()), sill = w => w.lat.toFixed(5) + '/' + w.lon.toFixed(5); I.lives = false; /* lives: the photographed city is in the picture. As long as somebody is inside nothing of that changes under his feet */
  /* feel for the steps before the doors of this part; yes if something was found that was not known, so that the house has to be put together afresh */
  const tread = p => { let news = false; for (const w of p.X.ways) if (w.p === p) { const s = stoop(p, w); if (!s) continue; const k = sill(w), had = stoops.get(k), was = !!(had && had.up); if (had && was === !!s.up && (!was || Math.abs(had.top - s.top) < 0.1)) continue; stoops.set(k, s); if (was || s.up) news = true; } while (stoops.size > 400) stoops.delete(stoops.keys().next().value); if (news) { rising = [...stoops.values()].filter(s => s.up); I.risen++; } return news; };
  /* Whoever walks up to such a door goes up its steps, and does not wade through them: how high they lie at this spot, or null where there are none within reach of the feet (most) */
  let rising = []; I.risen = 0; const lie = (s, lat, lon) => [(lon - s.lon) * 111195 * Math.cos(s.lat * G.D2R), (s.lat - lat) * 111195];
  I.tier = (lat, lon, most) => { let best = null; if (I.lives) for (const s of rising) { const [x, z] = lie(s, lat, lon); if (Math.abs(x) > 14 || Math.abs(z) > 14 || !s.line.some((q, i) => i && onto(...s.line[i - 1], ...q, x, z).d < s.wide)) continue; const h = OW.mesh.top(lat, lon, Math.min(most, s.most)); if (h !== null && (best === null || h > best)) best = h; } return best; };
  /* and the opening round a walker (js/mesh.js) leaves them standing: the steps round a spot, each as a line in metres from it (east, south), and how wide it is to either side */
  I.steps = (lat, lon, far) => (I.lives ? rising.map(s => ({ s, at: lie(s, lat, lon) })).filter(q => Math.hypot(...q.at) < far).map(({ s, at }) => ({ wide: s.wide, line: s.line.map(q => [q[0] - at[0], q[1] - at[1]]) })) : []);
  /* the same for whoever has just come to this door and wants to go in: the door as it is now */
  I.tread = w => { if (!I.lives || I.on || !w.p.ready || !tread(w.p)) return w; group(); for (const p of I.plans.values()) if (p.ready) for (const q of p.X.ways) if (q.p === p && G.distance(q.lat, q.lon, w.lat, w.lon) < 1) return q; return w; };
  /* what shows a way in from outside: a lit doorway in the wall, and a sign over it */
  function marks(p) {
    drop(p.gate); p.gate = null; if (p.signs) { p.signs.off(); p.signs = null; } if (!p.ready) return; const x = p.X, ways = x.ways.filter(w => w.p === p); if (!ways.length) return; const far = (p.out = outs(p));
    const P = [], Nn = [], C = [], ix = [], y = x.y0 - p.drop, items = [];
    const plate = (w, out, half, lo, hi, col) => { const tx = -w.nz, tz = w.nx, ox = w.x + w.nx * out, oz = w.z + w.nz * out, i = P.length / 3; P.push(ox - tx * half, lo, oz - tz * half, ox + tx * half, lo, oz + tz * half, ox + tx * half, hi, oz + tz * half, ox - tx * half, hi, oz - tz * half); for (let k = 0; k < 4; k++) { Nn.push(w.nx, 0, w.nz); C.push(col[0], col[1], col[2]); } ix.push(i, i + 2, i + 1, i, i + 3, i + 2); };
    const homes = [...new Set(x.parts.flatMap(q => q.polys.map(r => r.home)).filter(Boolean))], in1 = OW.homes && OW.homes.living ? OW.homes.living(x) : [], who = in1.length ? OW.help.short(in1.map(q => q.name).join(', '), 60) : ''; /* avatars that live in its mapped rooms */
    for (const [i, w] of ways.entries()) {
      const h = w.h ?? x.y0, out = far[i], lo = Math.min(x.y0, h) - p.drop - 0.2, hi = Math.max(x.y0, h + 0.12) - p.drop + DOOR_H; plate(w, out + 0.05, w.w / 2 + 0.13, lo, hi + 0.13, [0.035, 0.032, 0.03]); plate(w, out + 0.08, w.w / 2, lo, hi, [1, 0.8, 0.56]);
      const kind = x.guessed ? 'Its door is a guess. ' : '';
      items.push({ ...geoAt(p, w.x + w.nx * (0.6 + out), w.z + w.nz * (0.6 + out), Math.max(x.y0, h) + DOOR_H + 1.5, Math.max(x.y0, h) + DOOR_H), icon: 'door', size: 0.8, enter: () => OW.enter.house(w), title: homes.length ? (homes.length > 1 ? `Way in: ${homes.length} homes` : 'Way in: Home of ' + homes[0].name) : 'Way in' + (I.nameOf(p) ? ': ' + I.nameOf(p) : who ? ': Home of ' + who : ''), card: homes.length ? { title: homes.length > 1 ? 'Homes of ' + homes.slice(0, 6).map(q => q.name).join(', ') : 'Home of ' + homes[0].name, text: `The house is real, the ${homes.length > 1 ? 'flats' : 'flat'} behind this door ${homes.length > 1 ? 'are' : 'is'} made up.` } : { title: I.nameOf(p) || (who ? 'Home of ' + who : 'A house you can walk into'), sub: who && I.nameOf(p) ? 'Home of ' + who : '', text: `${kind}${x.rooms} mapped rooms on ${x.levels.length} ${x.levels.length === 1 ? 'floor' : 'floors'}.`, credit: '© OpenStreetMap contributors' } });
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(Nn), 3)); g.setAttribute('aTint', new T.BufferAttribute(new Float32Array(C), 3)); g.setIndex(ix); g.computeBoundingSphere();
    const group = new T.Group(), mesh = new T.Mesh(g, matGate()); mesh.renderOrder = -1; group.add(mesh); OW.view.scene.add(group); OW.place(group, p.c.lat, p.c.lon, 0); p.gate = { group };
    p.signs = OW.pins.make({ color: '#f6cea0', labelRange: 150 }).set(items);
  }
  I.remark = X => { for (const p of X.parts) if (p.ready) marks(p); }; /* somebody has moved in, or out */
  /* Where the parts of a house join, the outer walls of the parts next to the one you are in are not drawn meanwhile: they
     would stand across the rooms (how: 1). All their other walls and their roofs stay, for they are seen through the
     windows. Only a lower part that lies under the one you are in (a tower on its podium) is left out altogether, because
     its roof would run through the rooms (how: 2). What is left out has its corners moved onto one spot, which leaves
     nothing to draw, and they are put back afterwards. */
  function seams(p) { // the walls of the drawn house that look into another part of it: where their four corners begin
    const o = p.c.o, a = o.pos, k = o.nrm, v0 = o.info[p.b * 8 + 2], v1 = v0 + o.info[p.b * 8 + 3], out = [], js = p.edges.filter(e => e.q); if (!js.length || !k) return out;
    for (let v = v0; v + 3 < v1; ) { if (k[v * 4 + 3] > 7.5) { v++; continue; } /* roofs come one corner at a time, walls four */ const i = v * 4, [ax, az, bx, bz] = [a[i], a[i + 2], a[i + 4], a[i + 6]].map(u => u / 20), len = Math.hypot(bx - ax, bz - az); /* kept in twentieths of a metre */ let on = 0; for (const e of js) { const q = onto(ax, az, bx, bz, (e.ax + e.bx) / 2, (e.az + e.bz) / 2, true); if (q.t > 0 && q.t < 1 && q.d < 0.12) on += e.len; } if (on > len * 0.2) out.push(i); v += 4; }
    return out;
  }
  const under = (q, p) => { // does the low part q reach in under the part p?
    if (q.ridge > p.eave - 1) return false; const at = (a, b) => { for (let i = 0; i < a.pts.length; i += 2) { const g = a.c.frame.toGeo(a.pts[i], 0, a.pts[i + 1]); b.c.frame.toWorld(g.lat, g.lon, 0, P0); if (W.inside(b.c, b.b, P0[0], P0[2]) && Ph.edge(b.c, b.b, P0[0], P0[2], N).d > 0.6) return true; } return false; };
    p.lies ||= new Map(); if (!p.lies.has(q)) p.lies.set(q, at(p, q) || at(q, p)); return p.lies.get(q);
  };
  function shell(p, how) {
    const c = p.c, o = c.o; if ((p.hidden || 0) === how) return; if (!c.cells || !c.cells.length) { if (!how) { p.hidden = 0; p.keep = null; } return; } const a = o.pos; let lo = 1e9, hi = -1; const reach = (v, n) => { lo = Math.min(lo, v); hi = Math.max(hi, v + n); };
    if (p.keep) for (const [v, q] of p.keep) { a.set(q, v); reach(v, q.length); } p.keep = null; p.hidden = how;
    if (how) { p.keep = []; const all = o.info[p.b * 8 + 2] * 4, n = o.info[p.b * 8 + 3] * 4; for (const v of how === 2 ? [all] : seams(p)) { const m = how === 2 ? n : 16; p.keep.push([v, a.slice(v, v + m)]); for (let i = v + 4; i < v + m; i += 4) { a[i] = a[v]; a[i + 1] = a[v + 1]; a[i + 2] = a[v + 2]; } reach(v, m); } }
    if (hi < 0) return; const at = c.cells[0].m.geometry.attributes.aPos; at.addUpdateRange(lo, hi - lo); at.needsUpdate = true;
  }

  /* a picture or a sheet of lettering inside a house: one material for each, they share their program */
  const matPic = () => OW.gfx.material({ ...OW.gfx.STENCIL.mark, side: T.DoubleSide, uniforms: { uTex: { value: null } },
    vs: `varying vec2 vQ; varying vec3 vP; void main(){ vQ = uv; vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }`,
    fs: `uniform sampler2D uTex; varying vec2 vQ; varying vec3 vP; void main(){ vec3 c = pow(texture(uTex, vQ).rgb, vec3(2.2)) * mix(1., .72, smoothstep(6., 60., distance(vP, uCam))); gl_FragColor = vec4(tone(lamp(c * .72)), 1.); }` });
  /* what js/hang.js needs to know of a floor and its walls */
  I.kit = { floorOf, geoAt, matPic, matIn, inPoly, onto, clamp, mid };

  /* a house in one piece, without a court: from none of its windows does one look at another wing of it */
  const lone = p => p.X.parts.length === 1 && !(p.c.o.hown && p.c.o.hown[p.b + 1] > p.c.o.hown[p.b]);

  /* ---- every frame ---- */
  let clock = 0, sig = '';
  /* the house one stands in is built again (sharper ground, better roofs): what was drawn of its rooms stays until the new rooms are, else one would stand in the open for a moment */
  let stays = null; const ghosts = [], lay = now => { for (let i = ghosts.length; i--; ) { const g = ghosts[i], p = I.plans.get(g.k); if ((p && p.ready && p.drawn.has(g.m.l)) || now - g.t > 15000 || (!cam.inside && now - g.t > 1500)) { drop(g.m); ghosts.splice(i, 1); } } };
  const gone = p => { for (const m of p.drawn.values()) if (stays && p.X === stays) ghosts.push({ k: p.k, m, t: performance.now() }); else drop(m); p.drawn.clear(); drop(p.gate); if (p.signs) p.signs.off(); p.gate = p.signs = null; p.ready = false; I.plans.delete(p.k); if (I.on === p) I.on = null; if (I.near === p) I.near = null; };
  const settle = () => { for (const cell of I.cells.values()) if (cell.data) for (const c of W.cities.values()) if (c.ready && c.count && !cell.done.has(c.k)) { cell.done.add(c.k); if (cell.data.polys.length && G.distance(cell.lat, cell.lon, c.lat, c.lon) < c.S * 1.1 + 200) place(cell, c); } if (I.dirty) group(); };
  /* is this spot inside a house, on one of its mapped floors? Gives the part */
  I.at = (lat, lon, h) => { let on = null; Ph.near(lat, lon, 0.1, -1e9, (c, b, x, z) => { const p = c.plans && c.plans[b]; if (p && p.ready && !on && W.standing(c, b) && W.inside(c, b, x, z) && p.walls(h - 1.25, h + 0.2, x, z)) on = p; }); return on; };
  /* On an open floor of which house is this spot (lo, hi: the knees and the head of whoever stands there)? room: in a room, a hall or a corridor that is mapped. There nothing else of
     that house is a wall: a part of it that was left closed may lie over its rooms, or a ledge that somebody drew as a part of its own (js/phys.js) */
  I.inn = (lat, lon, lo, hi) => { if (!I.plans.size) return null; let got = null; Ph.near(lat, lon, 0.1, -1e9, (c, b, x, z) => { if (got && got.room) return; const p = c.plans && c.plans[b]; if (!p || !p.ready || !W.standing(c, b) || !W.inside(c, b, x, z) || !p.walls(lo, hi, x, z)) return; const l = lvl(p, lo - 0.45), room = p.polys.some(r => r.kind !== 'wall' && r.lv.includes(l) && inPoly(r.xz, x, z)); if (!got || room) got = { X: p.X, room }; }); return got; };
  I.yields = (inn, c, b) => { if (!inn) return false; const p = c.plans && c.plans[b]; return inn.room || (!!p && p.X === inn.X); };
  /* Beside a staircase the floor it leads to is drawn as well, for it is seen through the opening */
  const beyond = p => { const out = []; for (const f of p.flights) if (I.level >= f.a && I.level <= f.b && Math.hypot(Math.max(f.box[0] - tmp[0], 0, tmp[0] - f.box[2]), Math.max(f.box[1] - tmp[2], 0, tmp[2] - f.box[3])) < 14) for (const l of [f.a, f.b]) if (l !== I.level && !out.includes(l) && p.levels.includes(l)) out.push(l); return out.slice(0, 3); };
  I.update = dt => {
    clock += dt; if (clock < 0.16 || !W.started) return; clock = 0; const now = performance.now(), low = cam.h - cam.ground < 260 && !cam.flight;
    if (low && cam.speed < 45) for (const [e, n] of [[0, 0], [130, 0], [-130, 0], [0, 130], [0, -130]]) { const q = G.offset(cam.lat, cam.lon, e, n); ensure(q[0], q[1]); }
    for (const c of I.cells.values()) { if (c.state === 'failed' && now > c.retry) I.cells.delete(c.k); else if (I.cells.size > 70 && !c.kept && c.state !== 'asking' && G.distance(c.lat, c.lon, cam.lat, cam.lon) > 6000) I.cells.delete(c.k); }
    settle();
    const on = low || I.on ? I.at(cam.lat, cam.lon, cam.h) : null, X = on ? on.X : null; let near = null, nd = 70;
    if (on && !I.on && !(I.came && X.ways.some(w => G.distance(w.lat, w.lon, I.came.lat, I.came.lon) < 1.5))) { let best = null, bd = 9; for (const w of X.ways) { const d = G.distance(cam.lat, cam.lon, w.lat, w.lon); if (d < bd) { bd = d; best = w; } } I.came = best && { lat: best.lat, lon: best.lon }; } // you have just walked in: the door you came by is the one Leave takes you back to
    I.on = on; I.level = on ? lvl(on, cam.h - EYE) : null; cam.inside = !!on; const below = !!on && I.level < X.g; if (below !== !!I.below) { I.below = below; W.street(!below); } // on a floor below the street nothing of the street shows in the rooms
    I.home = !!on && (on.polys.some(q => q.home) || lone(on)); /* in the home of an avatar nothing of the photographed city does either (js/mesh.js): where a house stands on arcades, or a little behind the outline the map has of it, its photo reaches into the rooms that were laid out for it. The same holds for a mapped house of one piece: black splinters of the photo hung in the first person's rooms at the castle until the last day of 2026. Not for a palace round a court, whose own front one sees from its windows */
    let felt = false; { const lives = !!(OW.mesh && OW.mesh.live); if (lives !== I.lives && !on && !OW.controls.ride) { I.lives = lives; for (const s of stoops.values()) if (s.up) { I.dirty = true; break; } } }
    for (const p of I.plans.values()) {
      if (!p.fine && p.edges && (ground(p) || p.fine)) I.dirty = true; // the doorsteps are measured again too
      if (!p.ready) { for (const m of p.drawn.values()) drop(m); p.drawn.clear(); shell(p, p.dead && X && p.X === X ? 2 : 0); /* a closed part of the house one is in would stand in its rooms */ continue; }
      p.c.frame.toWorld(cam.lat, cam.lon, 0, tmp); const d = Math.hypot(tmp[0] - p.cx, tmp[2] - p.cz) - p.r, here = X && p.X === X, up = W.standing(p.c, p.b);

      if (p.gate && up && d < 120 && !felt && OW.mesh && OW.mesh.live && !(now < p.felt)) { felt = true; const same = outs(p).join() === p.out.join(); p.calm = same ? Math.min(10, (p.calm || 0) + 1) : 0; p.felt = now + (d < 40 ? 1500 : 3000) * (1 + p.calm); if (!same) marks(p); } /* the photo comes in pieces, finer and finer; one house at a time, and more rarely once nothing changes any more */
      if (p.gate && up && d < 40 && I.lives && low && !here && !OW.controls.ride && !(now < p.trod)) { p.trod = now + 2500 * (1 + (p.trods = Math.min(8, (p.trods || 0) + 1))); if (tread(p)) I.dirty = true; } /* the steps before its doors: sooner while the photo grows finer, and then more rarely */
      if (p.gate) p.gate.group.visible = up && d < 900; if (p.signs) p.signs.group.visible = d < (up ? 420 : 170) && !on; // indoors no signs show through the walls. And a house that the time machine has taken out of the picture is still told of from near: whoever takes its way in comes back to today (js/enter.js)
      shell(p, !here || p === on ? 0 : under(p, on) ? 2 : 1);
      const want = !up ? [] : here ? (p.levels.includes(I.level) ? [I.level, ...beyond(p)] : []) : d < 90 && low && p.levels.includes(p.X.g) ? [p.X.g, ...(p.soon !== undefined && p.soon !== p.X.g && p.levels.includes(p.soon) ? [p.soon] : [])] : [], miss = want.find(l => !p.drawn.has(l) || p.drawn.get(l).stale);
      if (miss !== undefined) { if (!p.making && !(p.rest > now)) { p.making = true; build(p, miss).then(m => { p.making = false; if (!m) return; if (I.plans.get(p.k) !== p) return drop(m); drop(p.drawn.get(m.l)); p.drawn.set(m.l, m); clock = 1; }, e => { p.making = false; p.rest = now + 5000; console.error(e); }); } }
      else for (const [l, m] of p.drawn) if (!want.includes(l)) { drop(m); p.drawn.delete(l); } // a floor you have left stays until the one you came to is there
      for (const [l, m] of p.drawn) { m.group.visible = !!here; if (m.pins) m.pins.group.visible = !!here && l === I.level; } // from outside the walls hide it all anyway
      if (!here && p.X.ways.length && d < nd && up) { nd = d; near = p; }
    }
    if (ghosts.length) lay(now); if (OW.hang) OW.hang.update(on, I.level);
    I.near = near; I.room = null;
    if (on) { on.c.frame.toWorld(cam.lat, cam.lon, 0, tmp); for (const r of on.polys) if (r.lv.includes(I.level) && inPoly(r.xz, tmp[0], tmp[2])) { I.room = r; if (r.kind === 'room') break; } }
    const s = (on ? I.nameOf(on) + '|' + I.level + '|' + on.levels.join() + '|' + (I.room ? I.room.name || I.room.what : '') : '') + '/' + (near ? near.k : ''); if (s !== sig) { sig = s; if (OW.ui && OW.ui.inside) OW.ui.inside(); }
  };
  /* to another floor of the house you are in: the same spot if it is free there, else the nearest free one */
  I.floor = step => {
    const p = I.on; if (!p) return false; const i = p.levels.indexOf(I.level), l = p.levels[clamp(i + step, 0, p.levels.length - 1)]; if (l === undefined || l === I.level) return false;
    OW.controls.stop(); cam.h = fy(p, l) + EYE; cam.fall = 0; cam.v = [0, 0, 0]; cam.mode = 'walk'; Ph.escape(cam, cam.h - EYE + 0.45, cam.h + 0.2, Ph.walkR); clock = 1; if (OW.ui) OW.ui.mode(); return true;
  };
  /* the nearest way in of the house beside you (or of the one you are in), with the spots just inside and just outside it */
  I.way = () => {
    const p = I.on || I.near; if (!p) return null; let best = null, bd = 1e9; for (const w of p.X.ways) { const d = G.distance(cam.lat, cam.lon, w.lat, w.lon); if (d < bd) { bd = d; best = w; } }
    if (I.on && I.came) { const mine = p.X.ways.find(w => G.distance(w.lat, w.lon, I.came.lat, I.came.lon) < 1.5); if (mine) { best = mine; bd = G.distance(cam.lat, cam.lon, mine.lat, mine.lon); } } // inside, the way out is the way you came in, however far you have walked since
    return best && { w: best, d: bd, name: I.called(best.p), guessed: p.X.guessed };
  };
  /* step through it: in if you are outside, out if you are inside */
  I.step = () => {
    const q = I.way(); if (!q) return false; const w = q.w, p = w.p, inside = !!I.on, foot = inside && w.steps ? w.steps[0] : null /* out at the foot of the steps, not in the middle of them */, [k, a] = foot || [inside ? 1.5 : -1.3, 0], g = p.c.frame.toGeo(w.x + w.nx * k - w.nz * a, 0, w.z + w.nz * k + w.nx * a), s = inside ? 1 : -1;
    if (!inside) I.came = { lat: w.lat, lon: w.lon }; OW.controls.stop(); cam.lat = g.lat; cam.lon = g.lon; cam.heading = (Math.atan2(w.nx * s, -w.nz * s) * G.R2D + 360) % 360; cam.pitch = 0; cam.mode = 'walk'; cam.fall = 0; cam.v = [0, 0, 0];
    cam.h = (foot ? foot[2] : inside ? W.heightAt(g.lat, g.lon) ?? cam.ground : p.X.y0) + EYE; clock = 1; if (OW.ui) OW.ui.mode(); return true;
  };
  I.out = () => (I.on ? I.step() : false); // out by the door you came in, if you are in a house
  /* a block of houses left memory, or was built again with better roofs: its parts go, and their rooms are placed afresh */
  const forget = c => { stays = I.on ? I.on.X : null; for (const p of [...I.plans.values()]) if (p.c === c) gone(p); stays = null; c.plans = null; for (const cell of I.cells.values()) cell.done.delete(c.k); I.dirty = true; };
  W.offCity.add(forget); W.onAgain.add(c => { forget(c); settle(); }); // at once, so that whoever stands inside is not left in a solid house for a moment
  addEventListener('keydown', e => { if (!I.on || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '')) return; if (e.code === 'PageUp') { I.floor(1); e.preventDefault(); } else if (e.code === 'PageDown') { I.floor(-1); e.preventDefault(); } });
})();
