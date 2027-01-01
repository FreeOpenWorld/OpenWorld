/* Open World: stairs inside houses, as shapes to climb and to draw. js/indoor.js puts them into a house.

   Two kinds of stairs are found in OpenStreetMap. Some are drawn as a line with two floor numbers (highway=steps, level=0;1):
   their run is real, and which end is up is usually said (incline). Others are only a room marked as a stairwell
   (stairs=yes, room=stairs) on two floors, one above the other: then it is real where they are, and how they run is not.
   In such a room two flights with a landing between them are fitted, as stairwells are built, starting where the door is.

   A flight is a line on the plan with a width and a height along it, from the floor it starts on to the floor it ends on.
   Where it comes up through a floor the floor is open, as far as heads need it; there is a rail round the opening, and
   under the low part of a flight nobody can walk. The steps are drawn; feet are carried by a slope through their edges.

   All of this is plain geometry in metres, x and z on the plan and y up, and knows nothing of the rest of the world:
   tests/static/stairs.test.mjs walks up and down such stairs without a browser. */
(function () {
  'use strict';
  const S = (window.OW.stairs = {}), clamp = (x, a, b) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t;
  const HEAD = (S.HEAD = 2.3), LOW = 2, IN = 0.35, STEP = 0.17, STEEP = 1.25; /* head room under a floor's top; how high a flight must be before one can walk under it; how high above or below a floor one may still step on from the side; a step; the steepest slope that is taken for stairs */
  const inside = (r, x, z) => { let h = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z !== r[j][1] > z && x < ((r[j][0] - r[i][0]) * (z - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) h = !h; return h; };

  /* pts: [[x, z, h]], h from 0 at the foot to 1 at the head; w: its width; a, b: the floors; y0, y1: their heights */
  S.flight = (pts, w, a, b, y0, y1, more = {}) => {
    const n = pts.length, L = [], R = [], dir = []; for (let i = 0; i + 1 < n; i++) { const dx = pts[i + 1][0] - pts[i][0], dz = pts[i + 1][1] - pts[i][1], l = Math.hypot(dx, dz) || 1; dir.push([dx / l, dz / l, l]); }
    for (let i = 0; i < n; i++) { const p = dir[Math.max(0, i - 1)], q = dir[Math.min(n - 2, i)]; let mx = -(p[1] + q[1]), mz = p[0] + q[0]; const l = Math.hypot(mx, mz); if (l < 0.35) { mx = -q[1]; mz = q[0]; } else { const k = Math.min(1.6, 2 / l) / l; mx *= k; mz *= k; } /* the two sides meet in the bisector of a bend */ L.push([pts[i][0] + (mx * w) / 2, pts[i][1] + (mz * w) / 2]); R.push([pts[i][0] - (mx * w) / 2, pts[i][1] - (mz * w) / 2]); }
    const f = { pts, w, a, b, y0, y1, L, R, dir, ...more }; f.quads = dir.map((_, i) => [L[i], L[i + 1], R[i + 1], R[i]]); const xs = [...L, ...R]; f.box = [Math.min(...xs.map(q => q[0])), Math.min(...xs.map(q => q[1])), Math.max(...xs.map(q => q[0])), Math.max(...xs.map(q => q[1]))];
    f.sides = pieces(f, y0 + IN, y1 - IN); return f; };
  const frac = (f, y) => clamp((y - f.y0) / (f.y1 - f.y0), 0, 1), side = (l, i, u) => [lerp(l[i][0], l[i + 1][0], u), lerp(l[i][1], l[i + 1][1], u)];
  /* the parts of a flight that lie between two heights: fn(i, u0, u1), piece by piece */
  const between = (f, ya, yb, fn) => { const ha = frac(f, ya), hb = frac(f, yb); if (!(hb > ha)) return; for (let i = 0; i + 1 < f.pts.length; i++) { const p = f.pts[i][2], q = f.pts[i + 1][2]; if (q - p < 1e-6) { if (p >= ha - 1e-6 && p <= hb + 1e-6) fn(i, 0, 1); continue; } const u0 = clamp((ha - p) / (q - p), 0, 1), u1 = clamp((hb - p) / (q - p), 0, 1); if (u1 - u0 > 1e-4) fn(i, u0, u1); } };
  /* the two sides of that part, as loose pieces of wall [x1, z1, x2, z2] */
  function pieces(f, ya, yb) { const out = []; between(f, ya, yb, (i, u0, u1) => { for (const l of [f.L, f.R]) { const a = side(l, i, u0), b = side(l, i, u1); if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 0.02) out.push([a[0], a[1], b[0], b[1]]); } }); return out; }
  /* straight across a flight at one height */
  const across = (f, y) => { const h = frac(f, y); for (let i = 0; i + 1 < f.pts.length; i++) { const p = f.pts[i][2], q = f.pts[i + 1][2]; if (q - p > 1e-6 && h >= p - 1e-6 && h <= q + 1e-6) { const u = (h - p) / (q - p), a = side(f.L, i, u), b = side(f.R, i, u); return [a[0], a[1], b[0], b[1]]; } } return null; };

  /* how high a flight is at a spot: the highest of its pieces there that is not above top; null if there is none */
  S.high = (f, x, z, top = 1e9) => { const b = f.box; if (x < b[0] || x > b[2] || z < b[1] || z > b[3]) return null; let best = null; for (let i = 0; i < f.quads.length; i++) if (inside(f.quads[i], x, z)) { const p = f.pts[i], d = f.dir[i], u = clamp(((x - p[0]) * d[0] + (z - p[1]) * d[1]) / d[2], 0, 1), y = lerp(f.y0, f.y1, lerp(p[2], f.pts[i + 1][2], u)); if (y <= top && (best === null || y > best)) best = y; } return best; };
  /* of several flights: the highest slope at a spot that is not above top, or the flight a pair of feet is on */
  S.under = (fs, x, z, top) => { let best = null; for (const f of fs) { const y = S.high(f, x, z, top); if (y !== null && (best === null || y > best)) best = y; } return best; };
  S.on = (fs, x, z, feet, near = 0.75) => { let on = null, bd = near; for (const f of fs) { const y = S.high(f, x, z, feet + near); if (y !== null && Math.abs(y - feet) < bd) { bd = Math.abs(y - feet); on = f; } } return on; };
  /* where the floor at height y is open because a flight comes up through it: outlines on the plan */
  S.holes = (f, y) => { const out = []; if (y <= f.y0 + 0.1 || y > f.y1 + 0.1) return out; between(f, y - HEAD, y, (i, u0, u1) => out.push([side(f.L, i, u0), side(f.L, i, u1), side(f.R, i, u1), side(f.R, i, u0)])); return out; };
  S.open = (fs, x, z, y) => { for (const f of fs) { if (y <= f.y0 + 0.1 || y > f.y1 + 0.1) continue; const b = f.box; if (x < b[0] || x > b[2] || z < b[1] || z > b[3]) continue; for (const q of S.holes(f, y)) if (inside(q, x, z)) return true; } return false; };
  /* What stops somebody who walks on the floor at height y: { rail: round the opening, wall: under the low part of a flight } */
  S.fence = (f, y) => { const o = { rail: [], wall: [] }, add = (l, q) => { if (q) l.push(q); }, starts = Math.abs(y - f.y0) < 0.1, ends = Math.abs(y - f.y1) < 0.1; if (y < f.y0 - 0.1 || y > f.y1 + 0.1) return o;
    if (!starts) { o.rail.push(...pieces(f, y - HEAD, ends ? y - IN : y)); if (y - HEAD > f.y0) add(o.rail, across(f, y - HEAD)); }
    if (!ends) { o.wall.push(...pieces(f, starts ? y + IN + 0.15 : y, y + LOW)); if (y + LOW < f.y1) add(o.wall, across(f, y + LOW)); } return o; };

  /* ---- from the map ---- */
  /* A line of steps. ends: the lowest and the highest floor it names. Gives the flight's line with heights, or null if it is no
     staircase that could be climbed: too steep for its length. A short piece between two sharp bends is a landing, and flat. */
  S.line = (xz, rise, up = 1) => { let p = xz.filter((q, i) => !i || Math.hypot(q[0] - xz[i - 1][0], q[1] - xz[i - 1][1]) > 0.05); if (p.length < 2) return null; if (up < 0) p = p.slice().reverse(); const len = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), turn = i => { if (i < 1 || i > p.length - 2) return 0; const a = Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]), b = Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0]); return Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))); };
    const flat = len.map((l, i) => l < 3 && turn(i) > 0.85 && turn(i + 1) > 0.85); let run = 0; len.forEach((l, i) => { if (!flat[i]) run += l; }); if (!(run > 0) || rise / run > STEEP) return null; let h = 0; return p.map((q, i) => { if (i && !flat[i - 1]) h += len[i - 1] / run; return [q[0], q[1], i === p.length - 1 ? 1 : Math.min(1, h)]; }); };
  /* The tightest box round a room, turned as the room is: { at(u, v) -> [x, z], A, B }, u along its long side */
  S.boxOf = r => { let best = null; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]); if (l < 0.3) continue; const cx = (q[0] - p[0]) / l, cz = (q[1] - p[1]) / l; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (const s of r) { const u = s[0] * cx + s[1] * cz, v = -s[0] * cz + s[1] * cx; a0 = Math.min(a0, u); a1 = Math.max(a1, u); b0 = Math.min(b0, v); b1 = Math.max(b1, v); } const A = a1 - a0, B = b1 - b0; if (!best || A * B < best.A * best.B - 1e-6) best = A >= B ? { A, B, at: (u, v) => [(a0 + u) * cx - (b0 + v) * cz, (a0 + u) * cz + (b0 + v) * cx] } : { A: B, B: A, at: (u, v) => [(a0 + v) * cx - (b1 - u) * cz, (a0 + v) * cz + (b1 - u) * cx] }; } return best; };
  /* The flight for a stairwell of which nothing is known but its walls and its doors: two runs with a landing between them, as
     stairwells are built, starting and ending where the doors are. from: doors on the lower floor, to: on the upper one, as
     [x, z]. If the two lie at opposite ends it is one run straight on. Gives { pts, w }, or null where nothing fits */
  S.well = (ring, rise, from = [], to = from) => {
    const b = S.boxOf(ring); if (!b) return null; const M = 0.1; let best = null;
    for (const turn of [0, 1]) for (const near of [0, 1]) {
      /* u runs from the end the stairs start at to the other, v across; in a wide hall they stand in its middle */
      const LA = turn ? b.B : b.A, LB = turn ? b.A : b.B, A = LA - 2 * M, B = Math.min(LB - 2 * M, 4.6), MB = (LB - B) / 2, spot = (u, v) => (turn ? b.at(v, u) : b.at(u, v)), at = (u, v) => (near ? spot(LA - M - u, LB - MB - v) : spot(M + u, MB + v)), O = at(0, 0), U = at(1, 0), V = at(0, 1);
      const seen = l => l.map(p => [(p[0] - O[0]) * (U[0] - O[0]) + (p[1] - O[1]) * (U[1] - O[1]), (p[0] - O[0]) * (V[0] - O[0]) + (p[1] - O[1]) * (V[1] - O[1])]), D = seen(from), E = seen(to), off = (l, u0, u1) => l.reduce((t, q) => t + Math.hypot(Math.max(u0 - q[0], 0, q[0] - u1), Math.max(-q[1] - 0.4, 0, q[1] - B - 0.4)), 0);
      const take = (pts, w, score) => { if (best && score >= best.score - 1e-9) return; const xz = pts.map(q => [...at(q[0], q[1]), q[2]]), all = S.flight(xz, w, 0, 1, 0, 1).quads.flat(), c = [0, 1].map(k => all.reduce((t, q) => t + q[k], 0) / all.length); if (all.every(q => inside(ring, lerp(q[0], c[0], 0.03), lerp(q[1], c[1], 0.03)))) best = { pts: xz, w, score }; /* else the room is no box */ };
      if (B >= 2 && A >= 3.2) { const w = Math.min(1.7, (B - 0.08) / 2), l = A - w, half = rise / 2, most = l - half / STEEP, door = Math.max(0, ...[...D, ...E].filter(q => q[1] < 0.3 || q[1] > B - 0.3).map(q => q[0] + 0.65)), s = Math.min(most, Math.max(l - half / 0.55, 0.95, Math.min(1.5, l - half / 0.62), door < A * 0.75 ? door : 0)); /* room before the first step: as much as a door in the side wall needs, if the stairs need not be too steep for it */ if (most >= 0.9) take([[s, w / 2, 0], [l, w / 2, 0.5], [l + w / 2, w / 2, 0.5], [l + w / 2, B - w / 2, 0.5], [l, B - w / 2, 0.5], [s, B - w / 2, 1]], w, off(D, 0, s - 0.4) + off(E, 0, s - 0.4) + turn * 0.3); }
      if (B >= 1.1 && D.length && E.length && from !== to) { const w = Math.min(1.7, B), run = Math.min(A - 1.9, rise / 0.55), s = (A - run) / 2; if (run > 0 && rise / run <= STEEP) take([[s, B / 2, 0], [s + run, B / 2, 1]], w, off(D, 0, s - 0.4) + off(E, s + run + 0.4, A) + 0.4 + turn * 0.3); }
    }
    return best; };

  /* ---- drawing ---- */
  /* A triangle [x1, z1, x2, z2, x3, z3] without what lies in any of the holes: a list of such triangles */
  S.cut = (tri, holes) => { let list = [[[tri[0], tri[1]], [tri[2], tri[3]], [tri[4], tri[5]]]];
    const half = (poly, a, b, keep) => { const out = [], d = q => ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) * keep; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length], u = d(p), v = d(q); if (u >= 0) out.push(p); if ((u > 0 && v < 0) || (u < 0 && v > 0)) { const t = u / (u - v); out.push([lerp(p[0], q[0], t), lerp(p[1], q[1], t)]); } } return out; }, area = p => { let s = 0; for (let i = 1; i + 1 < p.length; i++) s += (p[i][0] - p[0][0]) * (p[i + 1][1] - p[0][1]) - (p[i + 1][0] - p[0][0]) * (p[i][1] - p[0][1]); return s; };
    for (const h of holes) { const [x0, x1, z0, z1, way] = (h.edge ||= [Math.min(...h.map(q => q[0])), Math.max(...h.map(q => q[0])), Math.min(...h.map(q => q[1])), Math.max(...h.map(q => q[1])), area(h) > 0 ? 1 : -1]); if (list.length === 1 && (Math.max(tri[0], tri[2], tri[4]) < x0 || Math.min(tri[0], tri[2], tri[4]) > x1 || Math.max(tri[1], tri[3], tri[5]) < z0 || Math.min(tri[1], tri[3], tri[5]) > z1)) continue; const next = []; for (const poly of list) { if (Math.max(...poly.map(q => q[0])) < x0 || Math.min(...poly.map(q => q[0])) > x1 || Math.max(...poly.map(q => q[1])) < z0 || Math.min(...poly.map(q => q[1])) > z1) { next.push(poly); continue; } let rest = poly; for (let i = 0; i < h.length && rest.length > 2; i++) { const a = h[i], b = h[(i + 1) % h.length]; if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-6) continue; const out = half(rest, a, b, -way); if (out.length > 2 && Math.abs(area(out)) > 1e-5) next.push(out); rest = half(rest, a, b, way); } } list = next; }
    const out = []; for (const p of list) for (let i = 1; i + 1 < p.length; i++) out.push([p[0][0], p[0][1], p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]]); return out; };
  /* The steps, their sides and rails. quad(a, b, c, d, n, tone, rise) takes four corners [x, y, z] (seen from the side n points to, any way
     round), the way they face, a name for the colour, and how high above the foot of the flight they are */
  S.draw = (f, drop, quad) => { const H = f.y1 - f.y0, y = h => f.y0 + h * H - drop, P = (q, h) => [q[0], h, q[1]];
    for (let i = 0; i + 1 < f.pts.length; i++) { const h0 = f.pts[i][2], h1 = f.pts[i + 1][2], d = f.dir[i], n = Math.max(1, Math.round(((h1 - h0) * H) / STEP)), nl = [-d[1], 0, d[0]], nr = [d[1], 0, -d[0]];
      for (let k = 0; k < n; k++) { const u0 = k / n, u1 = (k + 1) / n, a = side(f.L, i, u0), b = side(f.R, i, u0), c = side(f.R, i, u1), e = side(f.L, i, u1), y0 = y(lerp(h0, h1, u0)), y1 = y(lerp(h0, h1, u1)), up = y1 - y(0), low = v => (v - y(0) < LOW + 0.05 ? y(0) : v - 0.3); quad(P(a, y1), P(b, y1), P(c, y1), P(e, y1), [0, 1, 0], 'tread', 9); if (y1 - y0 > 1e-3) quad(P(a, y0), P(b, y0), P(b, y1), P(a, y1), [-d[0], 0, -d[1]], 'riser', 9);
        quad(P(a, low(y0)), P(e, low(y0)), P(e, y1), P(a, y1), nl, 'side', up); quad(P(b, low(y0)), P(c, low(y0)), P(c, y1), P(b, y1), nr, 'side', up); if (y0 - y(0) >= LOW + 0.05) quad(P(a, y0 - 0.3), P(b, y0 - 0.3), P(c, y1 - 0.3), P(e, y1 - 0.3), [0, -1, 0], 'side', 9); } }
    { const q = across(f, f.y0 + LOW); if (q) { const d = f.dir[Math.max(0, f.pts.findIndex(p => p[2] >= frac(f, f.y0 + LOW)) - 1)]; quad([q[0], y(0), q[1]], [q[2], y(0), q[3]], [q[2], y(0) + LOW - 0.1, q[3]], [q[0], y(0) + LOW - 0.1, q[1]], [d[0], 0, d[1]], 'side', 1); } } /* the closed wall under the low part */
    /* a hand rail on both sides, on posts */
    for (let i = 0; i + 1 < f.pts.length; i++) for (const [l, s] of [[f.L, -1], [f.R, 1]]) { const a = l[i], b = l[i + 1], len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (len < 0.15) continue; const nx = (-(b[1] - a[1]) / len) * 0.05 * s, nz = ((b[0] - a[0]) / len) * 0.05 * s; S.rail([a[0] + nx, y(f.pts[i][2]), a[1] + nz], [b[0] + nx, y(f.pts[i + 1][2]), b[1] + nz], quad); } };
  /* one length of rail from foot point to foot point */
  S.rail = (a, b, quad) => { const len = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.max(1, Math.round(len / 0.9)), dx = (b[0] - a[0]) / (len || 1), dz = (b[2] - a[2]) / (len || 1), up = (p, h) => [p[0], p[1] + h, p[2]], mid = t => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)], both = (p, q, r, s) => { quad(p, q, r, s, [-dz, 0, dx], 'rail', 9); quad(p, q, r, s, [dz, 0, -dx], 'rail', 9); };
    both(up(a, 0.9), up(b, 0.9), up(b, 0.96), up(a, 0.96)); both(up(a, 0.48), up(b, 0.48), up(b, 0.51), up(a, 0.51)); for (let k = 0; k <= n; k++) { const m = mid(k / n), r = 0.016; for (const [u, v] of [[dx, dz], [-dz, dx]]) { const p = [m[0] - u * r, m[1], m[2] - v * r], q = [m[0] + u * r, m[1], m[2] + v * r]; quad(p, q, up(q, 0.93), up(p, 0.93), [-v, 0, u], 'rail', 9); quad(p, q, up(q, 0.93), up(p, 0.93), [v, 0, -u], 'rail', 9); } } };
})();
