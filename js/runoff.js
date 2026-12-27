/* Open World: where a drop of rain runs. The first half of "Follow a raindrop" (layers/whatif.js), and nothing but arithmetic:
   it asks for heights and rivers through two functions it is given, and draws nothing.

   On land the drop goes where the ground is lowest. Where it comes into a hollow the hollow fills until it spills over, as
   a basin does (a priority flood: of all ground at the water's edge the lowest is wetted next). That goes on until it
   meets a stream or a river of the map. From there it follows the lines of OpenStreetMap, which are drawn the way the water
   runs, from confluence to confluence. A river is looked up in coarse map tiles, fifty kilometres wide, so that a thousand
   kilometres cost some twenty of them; where the coarse map has a gap the finer ones are asked, and where those have one
   too, the ground decides again. It ends in the sea, or where no way out is found.

   What it does not know: drains, pipes, pumps, weirs, what seeps away, and what people have led elsewhere.

   OW.runoff({ lat, lon }, src, o) -> a promise of { pts: [lat, lon, ...], parts: [{ name, kind, at }], end: 'sea' | 'land', length }
     src.heights(z, x, y)  -> { n, h } the heights of a terrain tile, n by n, or null
     src.waters(z, x, y)   -> { lines: [{ c: class, n: name, p: [x, y, ...] }], sea: [[[x, y, ...] rings], ...] } of a map tile, or null; x and y
                              count over the whole map, from 0 to 1 (Mercator), each line in the direction it runs
     o.on(state)           called as the way grows, with the same things as at the end; o.live() false: give up. A way that comes
                           to nothing may be taken back and another one tried, so its last part is not certain until the end */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, NN = 512, CIRC = 2 * Math.PI * G.R;
  const latOf = y => (Math.atan(Math.sinh(Math.PI * (1 - 2 * y))) * 180) / Math.PI, wide = y => CIRC / Math.cosh(Math.PI * (1 - 2 * y)); /* metres round the Earth at that latitude: what one unit of the map is there */
  const gap = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) * wide((a[1] + b[1]) / 2), wrap = (v, s) => ((v % s) + s) % s;

  /* a heap: the lowest first, and of equals the one that came first */
  class Heap { constructor() { this.k = []; this.v = []; this.n = 0; } push(k, v) { const K = this.k, V = this.v; let i = K.length; K.push(k); V.push(v); while (i) { const p = (i - 1) >> 1; if (K[p] <= k) break; K[i] = K[p]; V[i] = V[p]; i = p; } K[i] = k; V[i] = v; } pop() { const K = this.k, V = this.v, out = [K[0], V[0]], k = K.pop(), v = V.pop(), n = K.length; if (n) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= n) break; if (c + 1 < n && K[c + 1] < K[c]) c++; if (K[c] >= k) break; K[i] = K[c]; V[i] = V[c]; i = c; } K[i] = k; V[i] = v; } return out; } get size() { return this.k.length; } }

  /* the nearest point of a line: { d in metres, i: the piece, t: along it, at: [x, y] } */
  function nearest(p, q) { const m = wide(q[1]); let best = { d: 1e9, i: 0, t: 0, at: q }; for (let i = 0; i + 3 < p.length; i += 2) { const ax = p[i], ay = p[i + 1], ex = p[i + 2] - ax, ey = p[i + 3] - ay, l = ex * ex + ey * ey, t = l > 0 ? Math.max(0, Math.min(1, ((q[0] - ax) * ex + (q[1] - ay) * ey) / l)) : 0, x = ax + ex * t, y = ay + ey * t, d = Math.hypot(q[0] - x, q[1] - y) * m; if (d < best.d) best = { d, i, t, at: [x, y] }; } return best; }
  /* how far a line goes on from there, in metres */
  const rest = (p, i, at) => { let s = 0, a = at; for (let k = i + 2; k + 1 < p.length; k += 2) { const b = [p[k], p[k + 1]]; s += gap(a, b); a = b; } return s; };
  const inRing = (r, x, y) => { let h = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if (r[i + 1] > y !== r[j + 1] > y && x < ((r[j] - r[i]) * (y - r[i + 1])) / (r[j + 1] - r[i + 1]) + r[i]) h = !h; return h; };

  OW.runoff = async (start, src, o = {}) => {
    const live = () => !o.live || o.live(), path = [[G.merc.x(G.wrapLon(start.lon)), G.merc.y(start.lat)]], parts = [{ name: '', kind: 'land', at: 0 }], state = { pts: null, parts, end: '', length: 0 }, tiles = new Map(), used = new Map(); /* used: how far down each line the drop has been */ let asked = 0;
    const once = (k, f) => { let t = tiles.get(k); if (!t) { asked++; t = { v: undefined, p: null }; t.p = f().then(v => { t.v = v || null; return t.v; }, e => { tiles.delete(k); throw e; }); tiles.set(k, t); } return t.v !== undefined ? t.v : t.p; };
    const ground = (z, x, y) => once('h' + z + '/' + x + '/' + y, () => src.heights(z, wrap(x, 2 ** z), y)), waters = (z, x, y) => once('w' + z + '/' + x + '/' + y, async () => { const s = 2 ** z, w = await src.waters(z, wrap(x, s), y), by = (x - wrap(x, s)) / s; if (!w) return null; w.lines.forEach((l, i) => { l.id = z + '/' + x + '/' + y + '/' + i; l.z = z; const e = l.p, n = e.length; if (by) for (let k = 0; k < n; k += 2) e[k] += by; const u = e[n - 2] * s - x, v = e[n - 1] * s - y; l.open = u < 0 || v < 0 || u > 1 || v > 1; l.box = [x / s, y / s, (x + 1) / s, (y + 1) / s]; }); /* open: it goes on in the next tile */ return w; });
    const add = p => { const l = path[path.length - 1], d = gap(l, p); if (d < 0.5) return; state.length += d; path.push(p); }, part = (name, kind) => { const l = parts[parts.length - 1]; if (l.name === name && l.kind === kind) return; if (l.at === path.length - 1) parts.pop(); parts.push({ name, kind, at: path.length - 1 }); };
    const tell = () => { const out = new Float64Array(path.length * 2); path.forEach((p, i) => { out[i * 2] = latOf(p[1]); out[i * 2 + 1] = G.wrapLon(p[0] * 360 - 180); }); state.pts = out; if (o.on && live()) o.on(state); return state; };
    const here = () => path[path.length - 1];

    /* is there sea at that spot, or within so many metres of it? */
    async function sea(q, z, within) { const s = 2 ** z, w = await waters(z, Math.floor(q[0] * s), Math.floor(q[1] * s)); if (!w) return true; /* no tile at all means open water */ const r = within / wide(q[1]); for (const g of w.sea) { let best = null; for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]]) for (const f of within ? [0.35, 1] : [0]) { let h = false; const x = q[0] + dx * r * f, y = q[1] + dy * r * f; for (const ring of g) if (inRing(ring, x, y)) h = !h; if (h) { best = [x, y]; break; } } if (best) return best; } return false; }

    /* Over the ground from the last point, until a line of the map is met that leads on, or the sea: step by step down the
       steepest way. Where it goes no lower the hollow fills, the lowest ground at the water's edge first, until water
       spills over somewhere; what was filled once stays full. z: of the terrain tiles; most: cells to look at */
    async function over(z, most, river) { /* river: the way ended on a line of the map */
      const most1 = river ? 15 : 90; /* metres the water may rise. A river that ends in a lake goes on at about the same height; if the water had to climb higher than that to get out, there is no way out */
      const S = 2 ** z * NN, T0 = here(), W = 4194304, key = (x, y) => x * W + y, back = new Map(), full = new Set(), heap = new Heap(), wet = new Map(), low = new Map(), m = wide(T0[1]) / S, mid = k => { const x = Math.floor(k / W); return [(x + 0.5) / S, (k - x * W + 0.5) / S]; }; let n = 0;
      /* the lines of the map drawn into the cells of one terrain tile, thick enough that no step slips through */
      const load = async (tx, ty) => { const id = tx + '/' + ty; if (low.has(id)) return low.get(id); const wz = z + 1, [g, ...four] = await Promise.all([ground(z, tx, ty), ...[[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => waters(wz, tx * 2 + i, ty * 2 + j))]), rec = { g: g || { n: 1, h: [0] }, sea: [] }; low.set(id, rec);
        for (const w of four) { if (!w) continue; rec.sea.push(...w.sea); for (const l of w.lines) { if (used.has(l.id) || l.c === 'canal' || (river && l.c !== 'river')) continue; const p = l.p; for (let i = 0; i + 3 < p.length; i += 2) { const x0 = p[i] * S, y0 = p[i + 1] * S, x1 = p[i + 2] * S, y1 = p[i + 3] * S, k = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)); for (let q = 0; q <= k; q++) { const x = x0 + ((x1 - x0) * q) / k, y = y0 + ((y1 - y0) * q) / k, cx = Math.floor(x), cy = Math.floor(y); if (cx < tx * NN - 1 || cy < ty * NN - 1 || cx > (tx + 1) * NN || cy > (ty + 1) * NN) continue; for (const c of [key(cx, cy), key(cx + 1, cy), key(cx, cy + 1)]) if (!wet.has(c)) wet.set(c, [l, i]); } } } } return rec; };
      const height = (x, y) => { const tx = Math.floor(x / NN), ty = Math.floor(y / NN), r = low.get(tx + '/' + ty); if (!r) return load(tx, ty).then(() => height(x, y)); const g = r.g; return g.h[Math.min(g.n - 1, Math.floor(((y - ty * NN) * g.n) / NN)) * g.n + Math.min(g.n - 1, Math.floor(((x - tx * NN) * g.n) / NN))]; };
      const level = async (fx, fy) => { const x = Math.floor(fx - 0.5), y = Math.floor(fy - 0.5), a = fx - 0.5 - x, b = fy - 0.5 - y, q = [height(x, y), height(x + 1, y), height(x, y + 1), height(x + 1, y + 1)]; for (let i = 0; i < 4; i++) if (q[i].then) q[i] = await q[i]; return (q[0] * (1 - a) + q[1] * a) * (1 - b) + (q[2] * (1 - a) + q[3] * a) * b; };
      /* a line of the map in that cell that leads on; or the sea */
      const met = (k, h) => { const t = wet.get(k); if (t) { const l = t[0], c = mid(k), q = nearest(l.p, c), end = [l.p[l.p.length - 2], l.p[l.p.length - 1]], u = [end[0] - c[0], end[1] - c[1]], v = [T0[0] - c[0], T0[1] - c[1]], home = river && (gap(end, T0) < 400 || ((u[0] * v[0] + u[1] * v[1]) / ((Math.hypot(...u) || 1) * (Math.hypot(...v) || 1)) > 0.5 && gap(end, T0) < gap(c, T0)) || (!l.open && back.has(key(Math.floor(end[0] * S), Math.floor(end[1] * S))))); if (!home && (l.open || rest(l.p, q.i, q.at) >= (river ? 500 : 60))) return { l, q }; } /* a line that ends here, or runs towards where we stand or into the water that has gathered, is none that leads on */
        if (h < 4) { const c = mid(k), x = Math.floor(k / W), r = low.get(Math.floor(x / NN) + '/' + Math.floor((k - x * W) / NN)); if (r) for (const g of r.sea) { let s = false; for (const ring of g) if (inRing(ring, c[0], c[1])) s = !s; if (s) return 'sea'; } } return null; };
      /* Where hollows were filled the drop floats straight across them: the shortest way through all that got wet, from its first cell to its last */
      const float = (way, last) => { if (!full.size) return way; const ok = new Set(full); for (const p of way) ok.add(key(Math.floor(p[0] * S), Math.floor(p[1] * S))); const a = key(Math.floor(T0[0] * S), Math.floor(T0[1] * S)); ok.add(a); ok.add(last); const from = new Map([[a, -1]]); let edge = [a]; while (edge.length && !from.has(last)) { const next = []; for (const k of edge) { const x = Math.floor(k / W), y = k - x * W; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const c = key(x + dx, y + dy); if (ok.has(c) && !from.has(c)) { from.set(c, k); next.push(c); } } } edge = next; } if (!from.has(last)) return way; const l = []; for (let c = last; c !== -1; c = from.get(c)) l.push(mid(c)); l.reverse(); l[0] = T0; return l; };
      const done = (way, hit, last) => { way = float(way, last); if (river) for (const k of back.keys()) if (pool.size < 400000) { const c = mid(k); pool.add(Math.floor(c[0] * 65536) * 65536 + Math.floor(c[1] * 65536)); } part('', 'land'); for (const p of smooth(way, m)) add(p); if (hit !== 'sea') add(hit.q.at); return hit; };
      let p = [T0[0] * S, T0[1] * S], h = await level(...p); const way = [T0];
      for (;;) {
        for (;;) { /* down the slope */
          const k = key(Math.floor(p[0]), Math.floor(p[1])), hit = met(k, h); if (hit) return done(way, hit, k); if (full.has(k)) break; if (++n > most || !live()) return false;
          const gx = (await level(p[0] + 1, p[1])) - (await level(p[0] - 1, p[1])), gy = (await level(p[0], p[1] + 1)) - (await level(p[0], p[1] - 1)), g = Math.hypot(gx, gy); if (g < 1e-3) break; const q = [p[0] - gx / g, p[1] - gy / g], hq = await level(...q); if (!(hq < h - 1e-3)) break; p = q; h = hq; way.push([p[0] / S, p[1] / S]); }
        { const k = key(Math.floor(p[0]), Math.floor(p[1])); if (!back.has(k)) { let e = height(Math.floor(p[0]), Math.floor(p[1])); if (e.then) e = await e; back.set(k, -1); heap.push(e, k); } }
        let top = -1e9, out = null, floor = null; while (heap.size && !out) { /* the hollow fills */
          const [e, k] = heap.pop(), x = Math.floor(k / W), y = k - x * W; full.add(k); if (++n > most) return false; if (n % 4000 === 0) { await new Promise(r => setTimeout(r)); if (!live()) return false; } const hit = met(k, e); if (hit || e < top - 0.3) { out = { k, hit, e }; break; } top = Math.max(top, e); if (floor === null) floor = e; if (top - floor > most1) return false;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const u = x + dx, v = y + dy, c = key(u, v); if ((!dx && !dy) || v < 0 || v >= S || back.has(c)) continue; back.set(c, k); let f = height(u, v); if (f.then) f = await f; heap.push(f, c); } }
        if (!out) return false; const l = []; for (let c = out.k; c !== -1; c = back.get(c)) l.push(mid(c)); l.reverse(); { /* water that ran together with an older hollow leaves by that one's rim: from here straight across to its way out */ const e = way[way.length - 1]; let bi = 0, bd = 1e9; l.forEach((q, i) => { const d = Math.hypot(q[0] - e[0], q[1] - e[1]); if (d < bd) { bd = d; bi = i; } }); way.push(...l.slice(bi)); }
        if (out.hit) return done(way, out.hit, out.k); const q = mid(out.k); p = [q[0] * S, q[1] * S]; h = await level(...p); full.delete(out.k); /* it runs on from there */
      }
    }
    /* the steps of the grid taken out of a way: what lies within three quarters of a cell of a straight line goes, and the corners are rounded */
    function smooth(l, m) { if (l.length < 3) return l; const keep = new Uint8Array(l.length); keep[0] = keep[l.length - 1] = 1; const todo = [[0, l.length - 1]]; while (todo.length) { const [a, b] = todo.pop(); let bd = 0.75 * m, bi = -1; const line = [...l[a], ...l[b]]; for (let i = a + 1; i < b; i++) { const d = nearest(line, l[i]).d; if (d > bd) { bd = d; bi = i; } } if (bi > 0) { keep[bi] = 1; todo.push([a, bi], [bi, b]); } } let p = l.filter((_, i) => keep[i]); for (let r = 0; r < 2 && p.length > 2; r++) { const q = [p[0]]; for (let i = 0; i + 1 < p.length; i++) { const a = p[i], b = p[i + 1]; if (i) q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]); if (i + 2 < p.length) q.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]); } q.push(p[p.length - 1]); p = q; } return p; }

    /* down a line from there to its end, or to where it leaves its tile */
    function along(l, q) { part(l.n, l.c); let to = q.i; add(q.at); const b = l.box, inside = p => p[0] >= b[0] && p[0] <= b[2] && p[1] >= b[1] && p[1] <= b[3]; let was = inside(q.at); /* a line reaches a little way over the edges of its tile, and may begin out there */ for (let k = q.i + 2; k + 1 < l.p.length; k += 2) { const p = [l.p[k], l.p[k + 1]], now = inside(p); add(p); to = k; if (was && !now) break; was = was || now; } used.set(l.id, to); return l; }
    /* Which lines lead on from the end of the last one, the likeliest first: in the coarse map, then in finer ones, then further round about */
    async function next(last) {
      const E = here(), was = path[Math.max(0, path.length - 4)], name = last ? last.n : '';
      for (const [z, tol] of [[9, 260], [11, 90], [13, 30], [9, 900], [11, 500], [13, 220], [9, 3500]]) {
        const s = 2 ** z, r = tol / wide(E[1]), xs = [...new Set([Math.floor((E[0] - r) * s), Math.floor((E[0] + r) * s)])], ys = [...new Set([Math.floor((E[1] - r) * s), Math.floor((E[1] + r) * s)])], all = await Promise.all(xs.flatMap(x => ys.map(y => waters(z, x, y)))), list = [];
        for (const w of all) if (w) for (const l of w.lines) { if (last && last.c === 'river' && l.c !== 'river' && tol < 200) continue; const q = nearest(l.p, E); if (q.d > tol || (used.has(l.id) && q.i < used.get(l.id) - 2)) continue; /* never back to where it has been */ const on = rest(l.p, q.i, q.at); if (l.open ? on < 1 : on < Math.max(150, tol * 1.5)) continue; /* it only comes to here */
          const p = l.p, a = q.at, b = [p[q.i + 2], p[q.i + 3]], u = [E[0] - was[0], E[1] - was[1]], v = [b[0] - a[0], b[1] - a[1]], turn = (u[0] * v[0] + u[1] * v[1]) / ((Math.hypot(...u) || 1) * (Math.hypot(...v) || 1)); /* 1 straight on, -1 back */
          const score = q.d + (name && l.n === name ? 0 : tol * 0.4) + (l.c === 'river' ? 0 : l.c === 'canal' ? tol * 0.8 : tol * 0.3) + (turn < -0.5 ? tol * 0.4 : 0) - Math.min(on, 20000) / 20000 * tol * 0.2; if (tol > 2000 && (turn < -0.3 || (l.n !== name && on < 8000))) continue; list.push({ score, l, q }); }
        if (list.length) return list.sort((a, b) => a.score - b.score).slice(0, 4);
      }
      return [];
    }

    /* Where several lines led on and the likeliest came to nothing, the others are tried, the last fork first. If all of them fail, the first end was the end */
    const now = () => ({ n: path.length, s: state.length, parts: parts.slice() }), set = m => { path.length = m.n; state.length = m.s; parts.length = 0; parts.push(...m.parts); for (const l of [ends, marks, forks]) while (l.length && l[l.length - 1].n > m.n) l.pop(); }, forks = [], ends = [], marks = []; let first = null, tries = 0;
    const other = () => { if (!first) first = { ...now(), path: path.slice() }; while (forks.length && tries < 16) { const f = forks[forks.length - 1]; if (!f.alts.length || first.s - f.s > 5e5) { forks.pop(); continue; } tries++; set(f); hit = f.alts.shift(); mark = null; return true; } path.length = 0; path.push(...first.path); set(first); return false; };
    let hit = null, last = null, lost = 0, mark = null, turns = 0; const pool = new Set(); /* where water has gathered at the ends of rivers, in cells of about four hundred metres */ tell();
    for (let step = 0; step < 900 && live() && asked < 900; step++) {
      if (!hit) { if (!mark || mark.n !== path.length) turns = 0; mark = last ? now() : null; if (mark) marks.push(mark); for (const [z, most] of first ? [[12, 25000], [10, 40000]] : [[12, 60000], [10, 90000], [8, 160000]]) { hit = await over(z, most, !!last); if (hit || !live()) break; } if (!hit) { /* it stays. What it found out there by crossing the last water once more was no way out: that is taken back, unless it led on for long */ const m = marks.find(q => state.length - q.s < 40000); if (m) set(m); if (other()) continue; state.end = 'land'; break; } if (hit === 'sea') { state.end = 'sea'; break; } if (++lost > 60) { state.end = 'land'; break; } }
      last = along(hit.l, hit.q); hit = null; { const E = here(), old = ends.find(q => state.length - q.s > 1500 && gap(q.at, E) < 300) || (mark && !last.open && pool.has(Math.floor(E[0] * 65536) * 65536 + Math.floor(E[1] * 65536)) ? mark : null); if (old && mark && turns++ < 8) { /* that one only leads back into the same water: another way out is looked for */ set(mark); last = { c: 'river', n: '', open: false, z: 9 }; continue; } if (old) { /* round in a circle: a basin without a way out. What came after the last river ended is taken back */ set(mark || old); if (other()) continue; state.end = 'land'; break; } ends.push({ at: E, ...now() }); } tell(); if (state.length > 9e6) break;
      if (!last.open || step % 8 === 7) { const s = await sea(here(), last.z, last.c === 'river' ? 600 : 60); if (s) { if (s !== true) add(s); state.end = 'sea'; break; } }
      const n = await next(last); if (n.length) { hit = n.shift(); if (n.length) forks.push({ ...now(), alts: n }); } else { const s = await sea(here(), 9, 2500); if (s) { if (s !== true) add(s); state.end = 'sea'; break; } }
    }
    if (!state.end) state.end = 'land'; return tell();
  };
  OW.runoff.nearest = nearest; OW.runoff.Heap = Heap;
})();
