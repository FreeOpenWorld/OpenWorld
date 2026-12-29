/* Open World: things people set down are solid too.

   A house of the map is known by its outline (js/phys.js). A model somebody brought, an installation made from words, a
   gallery built round some pictures (js/room.js) is only a heap of triangles. Here such a heap learns three things a
   walker needs to know of it: where a wall is, what can be stood on, and what is overhead. Nothing is guessed and nothing
   has to be prepared in the file: a steep triangle is a wall, a flat one is a floor or a ceiling. So the front door of a
   house model lets you in if it stands open, its stairs carry you up, and its roof carries you too.

   A body is asked in its own measure: the walker is turned and shrunk into the model, not the model into the world, so
   turning it, moving it or making it larger costs nothing. Its triangles are sorted into a flat grid once, the first
   time somebody comes near.

   OW.solid.add({ tris, at })   tris: corners, nine numbers to a triangle, in the model's own metres, y up from its base
                                at(): { lat, lon, h, turn (degrees), s (scale) } as it stands now, or null while it does not
                                gives { off() }
   What js/phys.js asks: push, floor, ceiling, touches, clear. ray() is for pointing at things (js/furnish.js).

   OW.solid.plot({ lat, lon, a, box, high, floor })   the ground a small house or a gallery stands on. Where a plane has photographed
                                a city in 3D, a hedge, a parked car or the crown of a tree may stand on that very spot, and would stand in the
                                rooms: within the box (metres in the measure of the house: [x0, z0, x1, z1], turned by a), from its floor to
                                `high` metres above it, nothing of the photo is drawn, and no tree of the map. floor(): its height, or null
                                while it is not known. Gives { off() }. The six nearest count
   OW.solid.plotted(lat, lon)   how high the floor of the plot at this spot is, or null
   OW.solid.lay()               every picture: tells the graphics card where they lie (js/main.js) */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, bodies = new Set(), S = (OW.solid = { bodies });
  const FLAT = 0.62, MOST = 600000; /* flatter than about 50 degrees counts as something to stand on. A model of more triangles than MOST stays a picture you walk through: sorting it would hold the page up */
  S.MOST = MOST;

  /* ---- the grid of one body: which triangles lie over which square of its ground plan ---- */
  function sort(b) {
    const t = b.tris, n = t.length / 9; let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (let i = 0; i < t.length; i += 3) { const x = t[i], y = t[i + 1], z = t[i + 2]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const span = Math.max(x1 - x0, z1 - z0, 1e-6), cell = span / Math.max(4, Math.min(160, Math.ceil(Math.sqrt(n) * 0.8))), W = Math.floor((x1 - x0) / cell) + 1, H = Math.floor((z1 - z0) / cell) + 1;
    const ny = new Float32Array(n), count = new Uint32Array(W * H + 1), box = k => { const i = k * 9, a = Math.min(t[i], t[i + 3], t[i + 6]), c = Math.max(t[i], t[i + 3], t[i + 6]), d = Math.min(t[i + 2], t[i + 5], t[i + 8]), e = Math.max(t[i + 2], t[i + 5], t[i + 8]); return [Math.floor((a - x0) / cell), Math.min(W - 1, Math.floor((c - x0) / cell)), Math.floor((d - z0) / cell), Math.min(H - 1, Math.floor((e - z0) / cell))]; };
    for (let k = 0; k < n; k++) { const i = k * 9, ux = t[i + 3] - t[i], uy = t[i + 4] - t[i + 1], uz = t[i + 5] - t[i + 2], vx = t[i + 6] - t[i], vy = t[i + 7] - t[i + 1], vz = t[i + 8] - t[i + 2], nx = uy * vz - uz * vy, nn = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = Math.hypot(nx, nn, nz); ny[k] = l > 1e-12 ? Math.abs(nn / l) : 2; /* 2: a triangle of no area, which is passed over */
      if (ny[k] > 1.5) continue; const [a, c, d, e] = box(k); for (let j = d; j <= e; j++) for (let q = a; q <= c; q++) count[j * W + q + 1]++; }
    for (let k = 0; k < W * H; k++) count[k + 1] += count[k]; const fill = count.slice(), list = new Uint32Array(count[W * H]);
    for (let k = 0; k < n; k++) { if (ny[k] > 1.5) continue; const [a, c, d, e] = box(k); for (let j = d; j <= e; j++) for (let q = a; q <= c; q++) list[fill[j * W + q]++] = k; }
    b.g = { x0, z0, x1, z1, y0, y1, cell, W, H, ny, from: count, list, seen: new Uint32Array(n), turn: 0 };
  }
  /* every triangle near a spot of the ground plan, each once */
  function near(b, x, z, r, fn) {
    const g = b.g, a = Math.max(0, Math.floor((x - r - g.x0) / g.cell)), c = Math.min(g.W - 1, Math.floor((x + r - g.x0) / g.cell)), d = Math.max(0, Math.floor((z - r - g.z0) / g.cell)), e = Math.min(g.H - 1, Math.floor((z + r - g.z0) / g.cell)); if (a > c || d > e) return; const mark = ++g.turn;
    for (let j = d; j <= e; j++) for (let q = a; q <= c; q++) for (let k = g.from[j * g.W + q], end = g.from[j * g.W + q + 1]; k < end; k++) { const t = g.list[k]; if (g.seen[t] === mark) continue; g.seen[t] = mark; fn(t); }
  }

  /* ---- from the world into the body's own measure, and back ---- */
  const L = { x: 0, z: 0, y: 0, c: 1, s: 0, k: 1 };
  function into(b, p, lat, lon, h) { const o = G.apart(p.lat, p.lon, lat, lon), E = o[0], D = -o[1], a = -p.turn * G.D2R, c = Math.cos(a), s = Math.sin(a), k = 1 / p.s; L.x = (E * c - D * s) * k; L.z = (E * s + D * c) * k; L.y = (h - p.h) * k; L.c = c; L.s = s; L.k = k; return L; }
  /* the bodies whose ground plan (or a little more) holds this spot */
  function each(lat, lon, reach, fn) { for (const b of bodies) { const p = b.at(); if (!p || p.h === null || Math.abs(lat - p.lat) > 0.01 || (Math.abs(lat) < 87 && Math.abs(G.wrapLon(lon - p.lon)) > 0.02 / Math.max(0.05, Math.cos(lat * G.D2R)))) continue; if (!b.g) { if (G.distance(lat, lon, p.lat, p.lon) > 400) continue; sort(b); } const g = b.g, q = into(b, p, lat, lon, 0), r = reach / p.s; if (q.x < g.x0 - r || q.x > g.x1 + r || q.z < g.z0 - r || q.z > g.z1 + r) continue; fn(b, p, q); } }

  /* the part of a steep triangle between two heights, seen from above: its nearest point to (x, z) */
  const P = new Float64Array(32), Q = new Float64Array(32), N = { d: 0, x: 0, z: 0 };
  function clip(src, n, dst, y, keep) { let m = 0; for (let i = 0; i < n; i++) { const a = i * 3, b = ((i + 1) % n) * 3, ya = (src[a + 1] - y) * keep, yb = (src[b + 1] - y) * keep; if (ya >= 0) { dst[m++] = src[a]; dst[m++] = src[a + 1]; dst[m++] = src[a + 2]; } if (ya >= 0 !== yb >= 0) { const f = ya / (ya - yb); dst[m++] = src[a] + (src[b] - src[a]) * f; dst[m++] = y; dst[m++] = src[a + 2] + (src[b + 2] - src[a + 2]) * f; } } return m / 3; }
  function closest(t, k, lo, hi, x, z) {
    const i = k * 9, y0 = Math.min(t[i + 1], t[i + 4], t[i + 7]), y1 = Math.max(t[i + 1], t[i + 4], t[i + 7]); if (y0 >= hi || y1 <= lo) return null; for (let q = 0; q < 9; q++) P[q] = t[i + q]; let n = 3, A = P;
    if (y0 < lo) { n = clip(P, n, Q, lo, 1); A = Q; } if (y1 > hi) { const B = A === P ? Q : P; n = clip(A, n, B, hi, -1); A = B; } if (n < 2) return null; N.d = 1e9;
    for (let q = 0; q < n; q++) { const a = q * 3, b = ((q + 1) % n) * 3, ex = A[b] - A[a], ez = A[b + 2] - A[a + 2], l2 = ex * ex + ez * ez; let f = l2 > 0 ? ((x - A[a]) * ex + (z - A[a + 2]) * ez) / l2 : 0; f = f < 0 ? 0 : f > 1 ? 1 : f; const px = A[a] + ex * f, pz = A[a + 2] + ez * f, d = Math.hypot(x - px, z - pz); if (d < N.d) { N.d = d; N.x = px; N.z = pz; } } return N;
  }
  const over = (t, k, x, z) => { /* the height of a flat triangle straight above or below a spot, or null beside it */ const i = k * 9, ax = t[i], az = t[i + 2], bx = t[i + 3], bz = t[i + 5], cx = t[i + 6], cz = t[i + 8], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-14) return null; const u = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / d, v = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / d, w = 1 - u - v, e = -1e-4; return u < e || v < e || w < e ? null : u * t[i + 1] + v * t[i + 4] + w * t[i + 7]; };

  /* ---- what the walker asks ---- */
  /* Out of every wall touched by a cylinder of radius r from height lo to hi. The deepest contact is mended first and the
     rest is looked at again, because a wall is often many triangles side by side that would each push. */
  const out = [0, 0];
  S.push = (lat, lon, lo, hi, r) => {
    let east = 0, north = 0; out[0] = out[1] = 0; if (!bodies.size) return out;
    each(lat, lon, r + 0.6, (b, p) => {
      const g = b.g, R = r / p.s; for (let it = 0; it < 6; it++) {
        const at = G.offset(lat, lon, east, north), q = into(b, p, at[0], at[1], lo), x = q.x, z = q.z, y0 = q.y, y1 = y0 + (hi - lo) / p.s; if (y1 < g.y0 || y0 > g.y1) return; let deep = 1e-4, mx = 0, mz = 0;
        near(b, x, z, R, k => { if (g.ny[k] >= FLAT) return; const c = closest(b.tris, k, y0, y1, x, z); if (!c || R - c.d <= deep) return; deep = R - c.d; if (c.d > 1e-6) { mx = ((x - c.x) / c.d) * deep; mz = ((z - c.z) / c.d) * deep; } else { const i = k * 9, t = b.tris, ex = t[i + 3] - t[i], ez = t[i + 5] - t[i + 2], fx = t[i + 6] - t[i], fz = t[i + 8] - t[i + 2], l = Math.hypot(ex, ez) > Math.hypot(fx, fz) ? [ex, ez] : [fx, fz], m = Math.hypot(l[0], l[1]) || 1; mx = (-l[1] / m) * deep; mz = (l[0] / m) * deep; } });
        if (!mx && !mz) break; const E = (mx * q.c + mz * q.s) * p.s, D = (-mx * q.s + mz * q.c) * p.s; east += E; north -= D;
      }
    }); out[0] = east; out[1] = north; return out;
  };
  S.touches = (lat, lon, lo, hi, r) => { let hit = false; if (bodies.size) each(lat, lon, r + 0.3, (b, p, q) => { if (hit) return; const x = q.x, z = q.z, y0 = (lo - p.h) / p.s, y1 = (hi - p.h) / p.s, R = r / p.s, g = b.g; near(b, x, z, R, k => { if (hit || g.ny[k] >= FLAT) return; const c = closest(b.tris, k, y0, y1, x, z); if (c && c.d < R) hit = true; }); }); return hit; };
  /* the highest thing to stand on, no higher than up to; null where there is none */
  S.floor = (lat, lon, up) => { let best = null; if (bodies.size) each(lat, lon, 0, (b, p, q) => { const x = q.x, z = q.z, y = (up - p.h) / p.s, g = b.g; near(b, x, z, 0, k => { if (g.ny[k] < FLAT || g.ny[k] > 1.5) return; const h = over(b.tris, k, x, z); if (h !== null && h <= y) { const v = p.h + h * p.s; if (best === null || v > best) best = v; } }); }); return best; };
  S.ceiling = (lat, lon, head) => { let best = 1e9; if (bodies.size) each(lat, lon, 0, (b, p, q) => { const x = q.x, z = q.z, y = (head - p.h) / p.s, g = b.g; near(b, x, z, 0, k => { if (g.ny[k] < FLAT || g.ny[k] > 1.5) return; const h = over(b.tris, k, x, z); if (h !== null && h >= y) { const v = p.h + h * p.s; if (v < best) best = v; } }); }); return best; };
  /* how near the nearest body is: the near edge of sight is drawn in when you stand close to one or inside it */
  S.clear = (lat, lon, h) => { let d = 1e9; if (bodies.size) each(lat, lon, 60, (b, p, q) => { const g = b.g, y = (h - p.h) / p.s, dx = Math.max(g.x0 - q.x, 0, q.x - g.x1), dz = Math.max(g.z0 - q.z, 0, q.z - g.z1), dy = Math.max(g.y0 - y, 0, y - g.y1), v = Math.hypot(dx, dy, dz) * p.s; d = Math.min(d, Math.max(0.5, v)); }); return d; };
  /* are you inside one, with a floor of it under you and something of it overhead? Gives the body */
  S.inside = (lat, lon, h) => { let on = null; if (bodies.size) each(lat, lon, 0, b => { if (on) return; const f = S.floor(lat, lon, h), c = S.ceiling(lat, lon, h); if (f !== null && h - f < 4 && c < 1e8 && c - h < 30) on = b; }); return on; };

  S.add = o => { const b = { ...o, g: null }; bodies.add(b); return { body: b, off: () => bodies.delete(b) }; };

  /* ---- plots ---- */
  const plots = new Set(), P0 = [0, 0, 0]; S.plots = plots;
  S.plot = o => { const p = { ...o, c: Math.cos(o.a), s: Math.sin(o.a) }; plots.add(p); return { off: () => plots.delete(p) }; };
  S.plotted = (lat, lon) => { for (const p of plots) { if (Math.abs(lat - p.lat) > 0.001 || Math.abs(G.wrapLon(lon - p.lon)) > 0.01) continue; const [e, n] = G.apart(p.lat, p.lon, lat, lon), x = e * p.c + n * p.s, z = e * p.s - n * p.c, b = p.box; if (x > b[0] && x < b[2] && z > b[1] && z < b[3]) return p.floor(); } return null; };
  S.lay = () => { const U = OW.U, cam = OW.cam; if (!plots.size) { U.uPlots.value = 0; return; } const l = []; for (const p of plots) { const y = p.floor(), d = G.distance(cam.lat, cam.lon, p.lat, p.lon); if (y !== null && d < 1500) l.push([d, p, y]); } l.sort((q, r) => q[0] - r[0]); const n = (U.uPlots.value = Math.min(6, l.length));
    for (let i = 0; i < n; i++) { const [, p, y] = l[i]; OW.frame.toWorld(p.lat, p.lon, y, P0); U.uPlot.value[i].set(P0[0], P0[2], p.c, p.s); U.uPlotB.value[i].set(...p.box); U.uPlotH.value[i].set(P0[1], p.high); } };

  /* the corners of some meshes as one list of triangles (geometries with an index or without), as add() wants them */
  S.trisOf = (geos, most = MOST) => { let n = 0; for (const g of geos) n += g.index ? g.index.count : g.attributes.position.count; if (n / 3 > most) return null; const t = new Float32Array(n * 3); let o = 0; for (const g of geos) { const p = g.attributes.position.array, ix = g.index && g.index.array, m = ix ? ix.length : p.length / 3; for (let k = 0; k < m; k++) { const i = (ix ? ix[k] : k) * 3; t[o++] = p[i]; t[o++] = p[i + 1]; t[o++] = p[i + 2]; } } return t; };
})();
