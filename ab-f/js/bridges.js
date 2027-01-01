/* Open World: bridges you can walk across.

   The map says where a bridge is and not how high it stands, and the land under it is a river or a valley: a road that is
   painted on the land goes down to the water. Here every bridge near you gets a deck.

   - Which pieces of road are bridges comes from the map's own tiles (js/worker.js, spans). Pieces that touch are joined to
     one net, also over the edge of a tile; one that begins on the middle of another (stairs, a slip road) is tied to it.
   - How high: where a bridge ends it lies on the land, so the height there is that of the land, a few steps behind the end.
     In between the deck runs straight from end to end; where a net forks, each meeting point takes the height that its
     neighbours pull it to, the nearer the stronger. In a city that stands as photographed (js/mesh.js) the deck is there
     already: its height is read from the photographed surface, and what stands on it (a lamp, a tram) is left aside.
   - What is drawn: a slab with a parapet on either side, and piers where it stands high. Where the photographed city shows
     the bridge itself, nothing is drawn. A bridge that hardly rises over the land is left to the road painted there.
   - What it does: it carries walkers and cars, both can still pass below it, and its parapet keeps them from falling off.
   - Passages: where the map leads a way through a house (the arch of a bridge tower, a passage from street to street), the
     house lets you through along it. In photographed cities only, for there the opening can be seen.

   OW.bridges.floor(lat, lon, below)       the highest deck over a spot that is not above `below`, or null
   OW.bridges.inside(lat, lon, feet)       the nearest spot on a deck at about this height: [lat, lon], or null
   OW.bridges.clear(lat, lon, h)           metres to the nearest deck, for the near edge of sight
   OW.bridges.through(lat, lon, reach)     the nearest spot in a passage through a house, not more than `reach` metres outside
                                           it: [lat, lon, metres outside], or null                                      */
(function () {
  'use strict';
  const OW = window.OW, T = window.THREE, G = OW.geo, W = OW.world, { merc } = G, M = 111195, S14 = 2 ** 14;
  const B = (OW.bridges = { squares: new Map(), nets: [], ways: [], drawn: 0 }), BACK = 7, STEP = 2.5, NEAR = 1100, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  /* everything here is reckoned in metres east and north of one spot, which moves along with you */
  let O = null, kx = 1, dirty = false, clock = 0, turn = 0;
  const xy = (lat, lon) => [(lon - O.lon) * kx, (lat - O.lat) * M], geo = (x, y) => [O.lat + y / M, O.lon + x / kx];
  const photographed = (lat, lon) => { const m = OW.mesh; return !!(m && m.live && m.city && m.city.whole && m.city.covers(lat, lon) === 2); };

  /* ---- from loose pieces to nets ----
     lines: [{ w, rail, p: [[x, y], ...], cut: [first end on the edge of a square whose neighbour is not here yet, last end] }] */
  B.join = lines => {
    const span = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
    /* an end that lies on another piece divides that piece there */
    const cuts = lines.map(() => []); lines.forEach((l, i) => { for (const e of [l.p[0], l.p[l.p.length - 1]]) lines.forEach((o, j) => { if (i === j) return; const last = o.p.length - 1; if (span(e, o.p[0]) < 1.6 || span(e, o.p[last]) < 1.6) return; for (let k = 0; k < last; k++) { const a = o.p[k], b = o.p[k + 1], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy; if (l2 < 1e-6) continue; const t = clamp(((e[0] - a[0]) * dx + (e[1] - a[1]) * dy) / l2, 0, 1), q = [a[0] + dx * t, a[1] + dy * t]; if (span(e, q) < 1.2) { cuts[j].push([k + t, q]); break; } } }); });
    const pieces = []; lines.forEach((l, i) => { const c = cuts[i].sort((a, b) => a[0] - b[0]).filter((x, n, a) => !n || span(x[1], a[n - 1][1]) > 1.6); let from = 0, head = [l.p[0]], first = l.cut[0]; const put = (p, a, b) => { if (p.length > 1) pieces.push({ w: l.w, rail: l.rail, p, cut: [a, b] }); }; for (const [at, q] of c) { const p = head.concat(l.p.slice(Math.floor(from) + 1, Math.floor(at) + 1).filter(v => span(v, q) > 0.05 && span(v, head[0]) > 0.05)); p.push(q); put(p, first, false); head = [q]; first = false; from = at; } put(head.concat(l.p.slice(Math.floor(from) + 1).filter(v => span(v, head[0]) > 0.05)), first, l.cut[1]); });
    const nodes = [], node = (p, open) => { let n = nodes.find(n => span(n.p, p) < (open || n.open ? 3 : 1.6)); if (!n) nodes.push((n = { p, open: false, edges: [] })); if (open) n.open = true; return n; };
    for (const e of pieces) { e.a = node(e.p[0], e.cut[0]); e.b = node(e.p[e.p.length - 1], e.cut[1]); e.a.edges.push(e); e.b.edges.push(e); }
    const nets = [], seen = new Set(); for (const n0 of nodes) { if (seen.has(n0)) continue; const net = { nodes: [], edges: new Set() }, todo = [n0]; seen.add(n0); while (todo.length) { const n = todo.pop(); net.nodes.push(n); for (const e of n.edges) { net.edges.add(e); for (const o of [e.a, e.b]) if (!seen.has(o)) { seen.add(o); todo.push(o); } } } net.edges = [...net.edges].filter(e => e.a !== e.b); if (!net.edges.length) continue;
      net.open = net.nodes.some(n => n.open && n.edges.length < 2); /* it goes on in a square that is not here yet */
      for (const n of net.nodes) { n.end = n.edges.length === 1; if (!n.end) continue; const e = n.edges[0], p = e.a === n ? e.p : e.p.slice().reverse(), d = Math.max(0.01, span(p[0], p[1])), back = [p[0][0] + ((p[0][0] - p[1][0]) / d) * BACK, p[0][1] + ((p[0][1] - p[1][1]) / d) * BACK]; if (e.a === n) e.p = [back, ...e.p]; else e.p = [...e.p, back]; n.p = back; }
      for (const e of net.edges) { e.s = [0]; for (let i = 1; i < e.p.length; i++) e.s.push(e.s[i - 1] + span(e.p[i], e.p[i - 1])); e.len = e.s[e.s.length - 1]; e.n = Math.max(1, Math.ceil(e.len / STEP)); }
      const xs = net.edges.flatMap(e => e.p.map(q => q[0])), ys = net.edges.flatMap(e => e.p.map(q => q[1])), r = 16; net.box = [Math.min(...xs) - r, Math.min(...ys) - r, Math.max(...xs) + r, Math.max(...ys) + r]; nets.push(net); }
    return nets;
  };
  /* the spot s metres along a piece, and the way it runs there */
  const along = (e, s) => { let i = 1; while (i < e.s.length - 1 && e.s[i] < s) i++; const a = e.p[i - 1], b = e.p[i], l = e.s[i] - e.s[i - 1] || 1, t = clamp((s - e.s[i - 1]) / l, 0, 1); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, (b[0] - a[0]) / l, (b[1] - a[1]) / l]; };

  /* ---- how high ---- ground(x, y): the land; top(x, y): the photographed surface, or null. False while the land is not known */
  B.raise = (net, ground, top) => {
    for (const n of net.nodes) { n.z = n.end ? ground(n.p[0], n.p[1]) : null; if (n.end && n.z === null) return false; }
    const ends = net.nodes.filter(n => n.end); if (!ends.length) return false; const mean = ends.reduce((s, n) => s + n.z, 0) / ends.length, free = net.nodes.filter(n => !n.end); for (const n of free) n.z = mean;
    for (let k = 0; k < 400 && free.length; k++) { let most = 0; for (const n of free) { let s = 0, w = 0; for (const e of n.edges) { const o = e.a === n ? e.b : e.a; if (o === n) continue; const g = 1 / Math.max(1, e.len); s += o.z * g; w += g; } if (!w) continue; const z = s / w; most = Math.max(most, Math.abs(z - n.z)); n.z = z; } if (most < 0.002) break; }
    let lack = 0, all = 0, high = 0; net.read = !!top;
    for (const e of net.edges) { e.z = new Float32Array(e.n + 1); const got = (e.got ||= []); /* what was read once is kept: the photographed pieces come and go as you move */ for (let i = 0; i <= e.n; i++) { const s = (i / e.n) * e.len, q = along(e, s); e.z[i] = e.a.z + (e.b.z - e.a.z) * (i / e.n); high = Math.max(high, e.z[i] - (ground(q[0], q[1]) ?? 1e9)); if (top) { const o = e.w * 0.28, l = [[0, 0], [-q[3] * o, q[2] * o], [q[3] * o, -q[2] * o]].map(d => top(q[0] + d[0], q[1] + d[1])).filter(v => v !== null).sort((a, b) => a - b); all++; if (l.length) got[i] = l[(l.length - 1) >> 1]; else if (got[i] === null || got[i] === undefined) lack++; } }
      if (top) { /* of what lies round each spot the lower part counts, for whatever stands on a deck stands above it; then it is smoothed */
        const low = []; for (let i = 0; i <= e.n; i++) { const l = []; for (let k = -4; k <= 4; k++) if (got[i + k] !== null && got[i + k] !== undefined) l.push(got[i + k]); l.sort((a, b) => a - b); low.push(l.length > 2 ? l[Math.floor(l.length * 0.3)] : null); }
        /* where nothing could be read yet, the deck runs straight between the nearest spots that are known */
        const flat = low.map((_, i) => { let s = 0, w = 0; for (let k = -2; k <= 2; k++) if (low[i + k] !== null && low[i + k] !== undefined) { s += low[i + k]; w++; } return w ? s / w : null; }), known = flat.map((v, i) => i).filter(i => flat[i] !== null); if (!known.length) continue;
        for (let i = 0; i <= e.n; i++) { let z = flat[i]; if (z === null) { let a = -1, b = -1; for (const k of known) { if (k < i) a = k; else { b = k; break; } } const pa = a < 0 ? 0 : a, za = a < 0 ? e.a.z : flat[a], pb = b < 0 ? e.n : b, zb = b < 0 ? e.b.z : flat[b]; z = za + (zb - za) * ((i - pa) / Math.max(1, pb - pa)); } e.z[i] = z; } } }
    net.high = high; net.lack = all ? lack / all : 0; return true;
  };
  /* the deck of one net over a spot: { z, d: metres from its middle line, e } of the highest one not above `below`, or null */
  const over = (net, x, y, below, spare = 0.35) => { if (!net.up || x < net.box[0] || x > net.box[2] || y < net.box[1] || y > net.box[3]) return null; let best = null;
    for (const e of net.edges) { const half = e.w / 2 + spare; for (let i = 1; i < e.p.length; i++) { const a = e.p[i - 1], b = e.p[i], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy; if (l2 < 1e-6) continue; const t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / l2, 0, 1), d = Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t); if (d > half) continue; const s = ((e.s[i - 1] + Math.sqrt(l2) * t) / e.len) * e.n, k = Math.min(e.n - 1, Math.floor(s)), z = e.z[k] + (e.z[k + 1] - e.z[k]) * (s - k); if (z <= below && (!best || z > best.z)) best = { z, d, e }; } } return best; };
  B.over = over;
  /* In the picture of another year (W.past, layers/time.js) no bridge of today stands: the old map shows those that were there */
  B.floor = (lat, lon, below) => { if (!B.nets.length || W.past) return null; const [x, y] = xy(lat, lon); let z = null; for (const n of B.nets) { const o = over(n, x, y, below); if (o && (z === null || o.z > z)) z = o.z; } return z; };
  B.inside = (lat, lon, feet) => { if (W.past) return null; const [x, y] = xy(lat, lon); let best = null, bd = 3; for (const n of B.nets) { if (!n.up || x < n.box[0] || x > n.box[2] || y < n.box[1] || y > n.box[3]) continue; for (const e of n.edges) for (let i = 1; i < e.p.length; i++) { const a = e.p[i - 1], b = e.p[i], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy; if (l2 < 1e-6) continue; const t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / l2, 0, 1), qx = a[0] + dx * t, qy = a[1] + dy * t, d = Math.hypot(x - qx, y - qy), k = Math.min(e.n, Math.round(((e.s[i - 1] + Math.sqrt(l2) * t) / e.len) * e.n)), half = Math.max(0.3, e.w / 2 - 0.3), off = Math.max(0, d - half); if (Math.abs(e.z[k] - feet) > 1.2 || off >= bd) continue; bd = off; best = d > half ? [qx + ((x - qx) / d) * half, qy + ((y - qy) / d) * half] : [x, y]; } } return best && geo(...best); };
  B.clear = (lat, lon, h) => { let c = 60; if (!B.nets.length || W.past) return c; const [x, y] = xy(lat, lon); for (const n of B.nets) { const o = over(n, x, y, h + 60, 3); if (o) c = Math.min(c, Math.max(0.3, Math.hypot(Math.max(0, o.d - o.e.w / 2), Math.abs(h - o.z))), h > o.z - 0.5 && h < o.z + 2.2 ? Math.max(0.3, Math.abs(o.e.w / 2 - o.d)) : 60); } return c; };

  B.through = (lat, lon, reach = 0) => { if (!B.ways.length || !(OW.mesh && OW.mesh.live && OW.mesh.city && OW.mesh.city.whole)) return null; const [x, y] = xy(lat, lon); let best = null; for (const l of B.ways) { const half = l.w / 2; if (x < l.box[0] - reach || x > l.box[2] + reach || y < l.box[1] - reach || y > l.box[3] + reach) continue; for (let i = 1; i < l.p.length; i++) { const a = l.p[i - 1], b = l.p[i], dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy; if (l2 < 1e-6) continue; const t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / l2, 0, 1), qx = a[0] + dx * t, qy = a[1] + dy * t, d = Math.hypot(x - qx, y - qy), off = Math.max(0, d - half); if (off <= reach && (!best || off < best[2])) best = off ? [qx + ((x - qx) / d) * (half - 0.05), qy + ((y - qy) / d) * (half - 0.05), off] : [x, y, 0]; } } return best && [...geo(best[0], best[1]), best[2]]; };

  /* ---- what is drawn ---- */
  const lin = c => { const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); }, TONE = { road: lin('#77767a'), path: lin('#b1a48c'), rail: lin('#7c756c'), side: lin('#a39f95'), wall: lin('#b4afa4'), pier: lin('#96928a') };
  B.shape = (net, put) => { /* put(corners [x, y, height] of a flat face, the way it faces, colour) */
    const wide = (e, s, off, z) => { const q = along(e, s); return [q[0] - q[3] * off, q[1] + q[2] * off, z]; };
    for (const e of net.edges) { const n = Math.max(1, Math.ceil(e.len / 6)), th = e.rail ? 1.3 : clamp(0.45 + e.w * 0.06, 0.5, 1.5), hw = e.w / 2, zAt = s => { const k = (s / e.len) * e.n, i = Math.min(e.n - 1, Math.floor(k)); return e.z[i] + (e.z[i + 1] - e.z[i]) * (k - i) + 0.05; }, top = e.rail ? TONE.rail : e.w < 4.5 ? TONE.path : TONE.road; let pier = 14;
      for (let i = 0; i < n; i++) { const s0 = (i / n) * e.len, s1 = ((i + 1) / n) * e.len, z0 = zAt(s0), z1 = zAt(s1), q = along(e, (s0 + s1) / 2), side = [-q[3], q[2]], L = [wide(e, s0, hw, z0), wide(e, s1, hw, z1)], R = [wide(e, s0, -hw, z0), wide(e, s1, -hw, z1)], low = p => [p[0], p[1], p[2] - th], up = (p, h) => [p[0], p[1], p[2] + h];
        put([L[0], R[0], R[1], L[1]], [0, 0, 1], top); put([low(L[0]), low(R[0]), low(R[1]), low(L[1])], [0, 0, -1], TONE.side); put([L[0], L[1], low(L[1]), low(L[0])], [side[0], side[1], 0], TONE.side); put([R[0], R[1], low(R[1]), low(R[0])], [-side[0], -side[1], 0], TONE.side);
        for (const [sg, P] of [[1, L], [-1, R]]) { /* no parapet across another deck, or where the bridge lies on the land */ const m = [(P[0][0] + P[1][0]) / 2 + side[0] * sg * 0.5, (P[0][1] + P[1][1]) / 2 + side[1] * sg * 0.5], z = (z0 + z1) / 2; if (net.edges.some(o => o !== e && (h => h && Math.abs(h.z + 0.05 - z) < 1.5)(over({ ...net, up: true, edges: [o] }, m[0], m[1], z + 1.5, 0)))) continue; if (net.land(m[0], m[1]) > z - 0.8) continue; const h = e.rail ? 0.5 : 1.02, t = 0.2, I = [s0, s1].map((s, k) => wide(e, s, sg * (hw - t), k ? z1 : z0)); put([up(P[0], h), up(P[1], h), up(I[1], h), up(I[0], h)], [0, 0, 1], TONE.wall); put([P[0], P[1], up(P[1], h), up(P[0], h)], [side[0] * sg, side[1] * sg, 0], TONE.wall); put([I[0], I[1], up(I[1], h), up(I[0], h)], [-side[0] * sg, -side[1] * sg, 0], TONE.wall); }
        for (; pier < s1; pier += 28) { const c = along(e, pier), zt = zAt(pier) - th, g = net.land(c[0], c[1]); if (!(zt - g > 4) || pier > e.len - 9) continue; const a = Math.max(0.6, hw * 0.62), b = clamp((zt - g) * 0.06, 0.55, 1.6), at = (u, v, z) => [c[0] + c[2] * u - c[3] * v, c[1] + c[3] * u + c[2] * v, z], C = [[-b, -a], [b, -a], [b, a], [-b, a]]; for (let k = 0; k < 4; k++) { const [u0, v0] = C[k], [u1, v1] = C[(k + 1) % 4], nu = (u0 + u1) / 2 / b, nv = (v0 + v1) / 2 / a; put([at(u0, v0, zt), at(u1, v1, zt), at(u1, v1, g - 2), at(u0, v0, g - 2)], [c[2] * nu - c[3] * nv, c[3] * nu + c[2] * nv, 0], TONE.pier); } } } }
  };
  let mat = null; const drop = net => { if (net.mesh) { OW.unplace(net.mesh); OW.view.scene.remove(net.mesh); net.mesh.geometry.dispose(); net.mesh = null; B.drawn--; } };
  const draw = net => { drop(net); if (net.high < 1.2) return; const [lat, lon] = geo((net.box[0] + net.box[2]) / 2, (net.box[1] + net.box[3]) / 2), f = new G.Frame(lat, lon), pos = [], nor = [], col = [], a = [0, 0, 0]; B.shape(net, (c, n, tone) => { const w = c.map(p => { const q = geo(p[0], p[1]); f.toWorld(q[0], q[1], p[2], a); return a.slice(); }), N = [n[0], n[2], -n[1]], u = [0, 1, 2].map(k => w[1][k] - w[0][k]), v = [0, 1, 2].map(k => w[2][k] - w[0][k]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], order = x[0] * N[0] + x[1] * N[1] + x[2] * N[2] < 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]; for (const k of order) { pos.push(...w[k]); nor.push(...N); col.push(...tone); } });
    if (!pos.length) return; const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(pos), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(nor), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(col), 3)); g.computeBoundingSphere(); mat ||= OW.gfx.solid({ vcol: true, shine: 0.05, self: 0.14 }); net.mesh = new T.Mesh(g, mat); net.mesh.visible = !W.past; OW.view.scene.add(net.mesh); OW.place(net.mesh, lat, lon, 0); B.drawn++; };

  /* ---- keeping up with you ---- */
  const load = () => { const cam = OW.cam, fx = merc.x(cam.lon) * S14, fy = merc.y(cam.lat) * S14, size = (2 * Math.PI * G.R * Math.cos(cam.lat * G.D2R)) / S14, r = Math.ceil(NEAR / size); let busy = 0; for (const q of B.squares.values()) if (q.state === 'asking') busy++;
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { const x = Math.floor(fx) + i, y = Math.floor(fy) + j, dx = Math.max(0, x - fx, fx - x - 1) * size, dy = Math.max(0, y - fy, fy - y - 1) * size, k = x + '/' + y; if (y < 0 || y >= S14 || Math.hypot(dx, dy) > NEAR || busy > 2) continue; const old = B.squares.get(k); if (old) { old.used = turn; continue; } const q = { x, y, state: 'asking', lines: [], used: turn }; B.squares.set(k, q); busy++; W.spans(((x % S14) + S14) % S14, y).then(l => { q.lines = l; q.state = 'here'; if (l.length) dirty = true; }, () => { q.state = 'failed'; setTimeout(() => { if (B.squares.get(k) === q) B.squares.delete(k); }, 20000); }); }
    for (const [k, q] of B.squares) if (q.used < turn - 40 && q.state !== 'asking') { B.squares.delete(k); if (q.lines.length) dirty = true; } };
  /* one and the same piece in the old reckoning and in the new one: known by where it begins and ends, and by how long it is */
  const name = e => { e.ends = [e.p[0], e.p[e.p.length - 1]].map(p => geo(p[0], p[1])); e.id = e.ends.map(p => p.map(v => v.toFixed(5)).join()).sort().join(' ') + ' ' + e.n; return e.id; };
  const take = (e, f) => { const off = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), back = off(e.ends[0], f.ends[0]) > off(e.ends[0], f.ends[1]), turned = l => (back ? Array.from({ length: e.n + 1 }, (_, i) => l[e.n - i]) : l); if (f.got) e.got = turned(f.got); if (f.z) e.z = back ? new Float32Array(turned(f.z)) : f.z; };
  const build = () => { dirty = false; const old = new Set(B.nets), pieces = new Map(), stood = new Map(); for (const n of B.nets) { for (const e of n.edges) { if (!pieces.has(e.id)) pieces.set(e.id, []); pieces.get(e.id).push(e); } if (n.up) stood.set(n.id, n); }
    O = { lat: OW.cam.lat, lon: OW.cam.lon }; kx = M * Math.cos(O.lat * G.D2R); const lines = [], ways = [];
    for (const q of B.squares.values()) for (const l of q.lines) { const p = []; for (let i = 0; i < l.p.length; i += 2) p.push(xy(merc.lat(l.p[i + 1]), merc.lon(l.p[i] + (q.x - (((q.x % S14) + S14) % S14)) / S14))); const open = i => { if (!l.cut[i]) return false; const n = B.squares.get(q.x + l.cut[i][0] + '/' + (q.y + l.cut[i][1])); return !(n && n.state === 'here'); }; (l.way ? ways : lines).push({ w: l.w, rail: l.rail, p, cut: [open(0), open(1)] }); }
    B.ways = ways.map(l => { /* two steps longer at either end, so that one is let in before the wall */ const n = l.p.length, far = (p, q) => { const d = Math.max(0.01, Math.hypot(p[0] - q[0], p[1] - q[1])); return [p[0] + ((p[0] - q[0]) / d) * 2.5, p[1] + ((p[1] - q[1]) / d) * 2.5]; }, p = [far(l.p[0], l.p[1]), ...l.p, far(l.p[n - 1], l.p[n - 2])], xs = p.map(q => q[0]), ys = p.map(q => q[1]), h = l.w / 2; return { w: l.w, p, box: [Math.min(...xs) - h, Math.min(...ys) - h, Math.max(...xs) + h, Math.max(...ys) + h] }; });
    B.nets = B.join(lines).filter(n => !n.open);
    /* What was read from the photo is kept, and a deck that stands goes on standing while a further square comes in: whoever is on it must not fall through. */
    for (const n of B.nets) { n.up = false; n.due = 0; n.sig = ''; n.id = n.edges.map(name).sort().join('|'); for (const e of n.edges) { const f = (pieces.get(e.id) || []).pop(); if (f) take(e, f); } const o = stood.get(n.id); if (!o || !n.edges.every(e => e.z)) continue; stood.delete(n.id); old.delete(o); for (const k of ['up', 'due', 'sig', 'high', 'lack', 'read', 'land', 'mesh']) n[k] = o[k]; }
    for (const n of old) drop(n); };
  const land = (x, y) => { const q = geo(x, y); return W.heightAt(q[0], q[1]); };
  /* Whoever stands on a deck, or drives over it, goes up and down with it while its height is worked out anew: left where
     they were they would be under it, and fall into the river */
  const levels = (lat, lon) => { const [x, y] = xy(lat, lon), l = []; for (const n of B.nets) { const o = over(n, x, y, 1e9); if (o) l.push(o.z); } return l.sort((a, b) => a - b); };
  const aboard = () => { const cam = OW.cam, who = !O || cam.flight ? null : cam.mode === 'walk' ? cam : cam.mode === 'drive' && OW.controls ? OW.controls.car : null; if (!who) return null; const was = levels(who.lat, who.lon), feet = who === cam ? cam.h - 1.7 : who.h, i = was.findIndex(z => Math.abs(z - feet) < 0.6); if (i < 0) return null;
    return () => { const is = levels(who.lat, who.lon), z = is.length === was.length ? is[i] : is.sort((a, b) => Math.abs(a - was[i]) - Math.abs(b - was[i]))[0]; if (z !== undefined) who.h += z - was[i]; }; };
  B.update = dt => {
    clock += dt; if (clock < 0.25 || !W.started) return; clock = 0; turn++; const cam = OW.cam; for (const n of B.nets) if (n.mesh) n.mesh.visible = !W.past; if (cam.flight || cam.agl > 2500 || Math.abs(cam.lat) > 84) { if (cam.agl > 4000 && B.squares.size) { for (const n of B.nets) drop(n); B.nets = []; B.ways = []; B.squares.clear(); } return; }
    const carry = aboard(); load(); if (dirty || (O && G.distance(O.lat, O.lon, cam.lat, cam.lon) > 3000 && B.nets.length + B.ways.length)) build(); if (!O || !B.nets.length) return; const now = performance.now(), me = xy(cam.lat, cam.lon); let work = 3;
    /* the land comes into focus bit by bit, and so does the photographed city: each net is looked at again now and then, the near ones more often, and the nearest first. */
    const due = []; for (const n of B.nets) { if (now < n.due) continue; const d = Math.hypot(Math.max(0, n.box[0] - me[0], me[0] - n.box[2]), Math.max(0, n.box[1] - me[1], me[1] - n.box[3])); if (d > NEAR) n.due = now + 3000; else due.push([d + (n.up ? 150 : 0), d, n]); } due.sort((a, b) => a[0] - b[0]);
    for (const [, d, n] of due) { if (d > 0 && work-- <= 0) break; n.due = now + (n.up ? (d < 200 ? 1500 : 5000) : 900); const c = n.edges.reduce((a, b) => (b.len > a.len ? b : a)), q = along(c, c.len / 2), g = geo(q[0], q[1]), shot = photographed(...g);
      const top = shot && d < 500 ? (x, y) => { const p = geo(x, y); return OW.mesh.top(p[0], p[1]); } : null; if (!B.raise(n, land, top)) continue; if (top && n.lack === 1) continue; /* nothing of the photographed bridge is here yet */ n.up = true; n.land = (x, y) => land(x, y) ?? -1e9;
      const sig = (shot ? 'p' : 'd') + n.nodes.map(v => v.z.toFixed(0)).join() + '|' + n.high.toFixed(0); if (shot) { drop(n); n.sig = sig; } else if (sig !== n.sig) { n.sig = sig; draw(n); } }
    if (carry) carry();
  };
})();
