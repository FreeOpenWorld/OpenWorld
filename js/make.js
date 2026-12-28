/* Open World: things made from words.

   A visitor says what should stand somewhere ("a tribute to the lighthouse keepers, in the middle of the square") and
   it is built from a handful of simple shapes and set down there. Two builders share one plan:

   - the page itself. It reads the words for what they are about (remembrance, machines, light, water, growing things,
     a gate, a tower, people together) and for materials and colours, and composes a few forms that say so. The same
     words always give the same thing. It needs nobody's account and nothing leaves the browser.
   - an AI of the visitor's own, if one is connected (js/guide.js). It is asked for the same plan and listens more
     closely. If it says nothing that can be read, the page builds from the words itself.

   The plan is a short list of parts, each one shape with a place, a size, a colour and a finish. There are twenty
   shapes. A part may also carry a picture, by its address: it is shown on the two broad faces of a panel or a box.
   The picture is fetched when the thing is built, never kept, and a part whose picture does not arrive is plain. A plan is data and is
   never run: clean() takes from it only what it knows, with every number held within bounds, whoever wrote it (the
   page, an AI, or another visitor whose public thing is read from the shelf). glb() turns a plan into a model in the
   open glTF form, which js/model.js stands in the world like any other.

   OW.make.compose(words)        a plan from words alone
   OW.make.tweak(plan, words)    the same plan, changed by plain words: taller, smaller, in bronze, more, fewer, glowing
   OW.make.clean(obj) / read(s)  a sound plan out of whatever came, or null
   OW.make.glb(plan)             its model, as the bytes of a .glb file
   OW.make.place(words)          the place the words name, if they name one that can be found
   OW.make.intent(words, had)    'make', 'change' or 'ask'; asks(words): a question beyond doubt
   OW.make.centred(plan)         the same plan round its own middle                                                   */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, H = OW.help;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, isFinite(+v) ? +v : a)), r2 = v => Math.round(v * 100) / 100;
  const SHAPES = ['box', 'cylinder', 'cone', 'pyramid', 'sphere', 'dome', 'ring', 'arch', 'figure', 'plate', 'tube', 'prism', 'star', 'heart', 'crescent', 'stairs', 'capsule', 'helix', 'bowl', 'panel'], PICS = 8, FINISH = ['matte', 'polished', 'glow'], LIVES = ['still', 'turn', 'float'];
  const NAMED = { gold: '#d4a843', golden: '#d4a843', bronze: '#8c6a3f', copper: '#b06c43', brass: '#b89a4e', silver: '#b8bec4', steel: '#9aa3ab', chrome: '#c9cfd4', iron: '#5b5a58', white: '#ece8df', marble: '#e9e4d9', black: '#25221f', obsidian: '#1d1b1a', basalt: '#3a3836', granite: '#6f6b66', stone: '#a39e95', concrete: '#aaa69d', sandstone: '#c9ae84', wood: '#8a6846', oak: '#8a6846', glass: '#a9d3e0', crystal: '#bfe3ee', ice: '#cfe9f2',
    red: '#b8433a', crimson: '#9c2f35', orange: '#d07c36', amber: '#e0a040', yellow: '#e0c04c', green: '#5f8f5a', emerald: '#3f8f6a', teal: '#3f8f8f', blue: '#4a78b0', navy: '#2f456f', violet: '#7a5fa8', purple: '#7a4f98', pink: '#d58aa5', rose: '#c97a86', grey: '#8d8a85', gray: '#8d8a85', brown: '#77593f', turquoise: '#4fb0a8', cyan: '#7fd0df' };
  const hex = c => { const s = String(c || '').trim().toLowerCase(), m = /^#?([0-9a-f]{6})$/.exec(s) || (/^#?([0-9a-f]{3})$/.exec(s) ? [0, s.replace('#', '').replace(/./g, '$&$&')] : null); return m ? '#' + m[1] : NAMED[s] || '#a39e95'; };

  /* A picture on a part is an address and nothing else: https, no blanks or quotes, not too long. A link to a file on
     Google Drive is turned into the one address of Google's that lets another page read the picture. */
  const picAt = u => { u = String(u || '').trim(); const d = /^https:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([A-Za-z0-9_-]{20,80})/.exec(u); if (d) u = `https://lh3.googleusercontent.com/d/${d[1]}=w1600`; if (u.length > 300 || !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?::\d+)?\/[^\s"'<>\\^`{|}]*$/i.test(u)) return ''; try { return new URL(u).protocol === 'https:' ? u : ''; } catch (e) { return ''; } };
  const picsIn = words => [...new Set([...String(words || '').matchAll(/https:\/\/[^\s"'<>)\]]+/g)].map(m => picAt(m[0].replace(/[.,;:!?]+$/, ''))).filter(Boolean))].slice(0, PICS), noPics = words => String(words || '').replace(/https?:\/\/[^\s"'<>)\]]+/g, ' ');
  /* ---- a sound plan out of whatever came ---- */
  function clean(j) {
    if (!j || typeof j !== 'object' || !Array.isArray(j.parts)) return null; const parts = [], twins = new Set(); let total = 0, pics = 0;
    for (const p of j.parts.slice(0, 80)) {
      if (!p || typeof p !== 'object') continue; const shape = SHAPES.includes(p.shape) ? p.shape : p.shape === 'slab' || p.shape === 'cube' ? 'box' : p.shape === 'torus' ? 'ring' : p.shape === 'column' || p.shape === 'disc' || p.shape === 'disk' ? 'cylinder' : p.shape === 'person' || p.shape === 'statue' ? 'figure' : p.shape === 'pipe' || p.shape === 'tunnel' ? 'tube' : p.shape === 'wedge' || p.shape === 'roof' ? 'prism' : p.shape === 'steps' || p.shape === 'stair' ? 'stairs' : p.shape === 'moon' ? 'crescent' : p.shape === 'spiral' || p.shape === 'coil' ? 'helix' : p.shape === 'pill' ? 'capsule' : p.shape === 'basin' ? 'bowl' : p.shape === 'board' || p.shape === 'frame' || p.shape === 'screen' || p.shape === 'picture' ? 'panel' : null; if (!shape) continue;
      const at = Array.isArray(p.at) ? p.at : [0, 0, 0], sz = Array.isArray(p.size) ? p.size : [1, 1, 1];
      const q = { shape, at: [clamp(at[0], -40, 40), clamp(at[1], 0, 60), clamp(at[2], -40, 40)].map(r2), size: [clamp(sz[0], 0.05, 40), clamp(sz[1], 0.05, 60), clamp(sz[2] === undefined ? sz[0] : sz[2], 0.05, 40)].map(r2), color: hex(p.color) };
      if (isFinite(+p.turn) && +p.turn) q.turn = Math.round(clamp(p.turn, -360, 360)); if (isFinite(+p.tilt) && +p.tilt) q.tilt = Math.round(clamp(p.tilt, -180, 180));
      if (p.finish === 'polished' || p.finish === 'glow') q.finish = p.finish; else if (p.glow === true) q.finish = 'glow';
      const r = p.ring; let n = 1; if (r && typeof r === 'object' && +r.n >= 2) { q.ring = { n: Math.round(clamp(r.n, 2, 72)), r: r2(clamp(r.r, 0.2, 40)) }; if (isFinite(+r.rise) && +r.rise) q.ring.rise = r2(clamp(r.rise, -3, 3)); if (isFinite(+r.start) && +r.start) q.ring.start = Math.round(clamp(r.start, -360, 360)); if (isFinite(+r.sweep) && +r.sweep && +r.sweep !== 360) q.ring.sweep = Math.round(clamp(r.sweep, 10, 1440)); n = q.ring.n; }
      if ((shape === 'panel' || shape === 'box') && pics < PICS) { const u = picAt(p.picture); if (u) { q.picture = u; pics++; } }
      const twin = JSON.stringify(q); if (twins.has(twin)) continue; twins.add(twin); /* the same part twice on the same spot is one part */
      if (total + n > 420) break; total += n; parts.push(q);
    }
    if (!parts.length) return null; const line = (s, n) => H.short(String(s || '').replace(/\s+/g, ' ').trim(), n);
    return { title: line(j.title, 56) || 'An installation', plaque: line(j.plaque, 280), life: LIVES.includes(j.life) ? j.life : 'still', parts };
  }
  /* A plan that stands beside its own middle altogether is moved back onto it: a small model once took the coordinates of
     the place for metres, and the thing would have stood fifteen metres from where its sign is. */
  const centred = p => { if (!p || p.parts.some(q => q.ring || Math.hypot(q.at[0], q.at[2]) <= Math.max(2, Math.hypot(q.size[0], q.size[2]) / 2 + 1))) return p; const m = [0, 2].map(i => { const a = Math.min(...p.parts.map(q => q.at[i] - q.size[i] / 2)), b = Math.max(...p.parts.map(q => q.at[i] + q.size[i] / 2)); return (a + b) / 2; }); return Math.hypot(...m) <= 1 ? p : { ...p, parts: p.parts.map(q => ({ ...q, at: [r2(q.at[0] - m[0]), q.at[1], r2(q.at[2] - m[1])] })) }; };
  const read = s => { if (typeof s !== 'string' || s.length > 40000) return null; try { return clean(JSON.parse(s)); } catch (e) { return null; } };
  /* what an AI wrote: the first thing in it that reads as one object, fences and chatter around it left aside */
  const parse = t => { t = String(t || '').replace(/```(?:json)?/gi, ''); const a = t.indexOf('{'), b = t.lastIndexOf('}'); if (a < 0 || b <= a) return null; const s = t.slice(a, b + 1); for (const v of [s, s.replace(/,\s*([}\]])/g, '$1')]) { try { const j = JSON.parse(v); if (j && typeof j === 'object') return j; } catch (e) { /* try the next reading */ } } return null; };

  /* ---- shapes. Each gives corners, the way each corner faces, and triangles, in metres, standing on y = 0 ---- */
  function lathe(prof, seg, flat, open) { /* prof: [radius, height] from the bottom up; a solid of revolution, with its ends closed */
    const p = [], n = [], ix = []; const ring = (r, y, a) => [Math.sin(a) * r, y, Math.cos(a) * r];
    for (let k = 0; k + 1 < prof.length; k++) { const [r0, y0] = prof[k], [r1, y1] = prof[k + 1], dr = r0 - r1, dy = y1 - y0, l = Math.hypot(dr, dy) || 1, ny = dr / l, nr = dy / l;
      for (let s = 0; s < seg; s++) { const a0 = (s / seg) * 6.283185307, a1 = ((s + 1) / seg) * 6.283185307, am = (a0 + a1) / 2, b = p.length / 3;
        p.push(...ring(r0, y0, a0), ...ring(r0, y0, a1), ...ring(r1, y1, a1), ...ring(r1, y1, a0));
        if (flat) for (let q = 0; q < 4; q++) n.push(Math.sin(am) * nr, ny, Math.cos(am) * nr); else n.push(Math.sin(a0) * nr, ny, Math.cos(a0) * nr, Math.sin(a1) * nr, ny, Math.cos(a1) * nr, Math.sin(a1) * nr, ny, Math.cos(a1) * nr, Math.sin(a0) * nr, ny, Math.cos(a0) * nr);
        if (r0 > 1e-6) ix.push(b, b + 1, b + 2); if (r1 > 1e-6) ix.push(b, b + 2, b + 3); } }
    const cap = (r, y, up) => { if (r < 1e-6) return; const c = p.length / 3; p.push(0, y, 0); n.push(0, up, 0); for (let s = 0; s <= seg; s++) { const a = (s / seg) * 6.283185307; p.push(...ring(r, y, a)); n.push(0, up, 0); } for (let s = 0; s < seg; s++) (up > 0 ? ix.push(c, c + 1 + s, c + 2 + s) : ix.push(c, c + 2 + s, c + 1 + s)); };
    if (!open) { cap(prof[0][0], prof[0][1], -1); cap(prof[prof.length - 1][0], prof[prof.length - 1][1], 1); } return { p, n, ix };
  }
  function box(w, h, d) { const x = w / 2, z = d / 2, p = [], n = [], ix = [], face = (a, b, c, e, nx, ny, nz) => { const k = p.length / 3; p.push(...a, ...b, ...c, ...e); for (let q = 0; q < 4; q++) n.push(nx, ny, nz); ix.push(k, k + 1, k + 2, k, k + 2, k + 3); };
    face([-x, 0, z], [x, 0, z], [x, h, z], [-x, h, z], 0, 0, 1); face([x, 0, -z], [-x, 0, -z], [-x, h, -z], [x, h, -z], 0, 0, -1); face([x, 0, z], [x, 0, -z], [x, h, -z], [x, h, z], 1, 0, 0); face([-x, 0, -z], [-x, 0, z], [-x, h, z], [-x, h, -z], -1, 0, 0); face([-x, h, z], [x, h, z], [x, h, -z], [-x, h, -z], 0, 1, 0); face([-x, 0, -z], [x, 0, -z], [x, 0, z], [-x, 0, z], 0, -1, 0); return { p, n, ix }; }
  function ball(rx, ry, half) { const prof = [], m = half ? 7 : 12; for (let k = 0; k <= m; k++) { const t = half ? (k / m) * 1.5707963 : -1.5707963 + (k / m) * 3.14159265; prof.push([Math.cos(t) * rx, half ? Math.sin(t) * ry : ry + Math.sin(t) * ry]); } const g = lathe(prof, 18, false); /* corners face straight out from the middle */ const cy = half ? 0 : ry; for (let k = 0; k < g.p.length; k += 3) { const x = g.p[k] / rx, y = (g.p[k + 1] - cy) / ry, z = g.p[k + 2] / rx, l = Math.hypot(x, y, z) || 1; if (Math.abs(g.n[k + 1]) < 0.999 || Math.hypot(g.p[k], g.p[k + 2]) > 1e-6) { g.n[k] = x / l; g.n[k + 1] = y / l; g.n[k + 2] = z / l; } } return g; }
  function torus(R, t) { const p = [], n = [], ix = [], A = 28, B = 10; for (let a = 0; a <= A; a++) for (let b = 0; b <= B; b++) { const u = (a / A) * 6.283185307, v = (b / B) * 6.283185307, c = Math.cos(v), s = Math.sin(v); p.push(Math.sin(u) * (R + t * c), t + t * s, Math.cos(u) * (R + t * c)); n.push(Math.sin(u) * c, s, Math.cos(u) * c); } for (let a = 0; a < A; a++) for (let b = 0; b < B; b++) { const k = a * (B + 1) + b, m = k + B + 1; ix.push(k, m, m + 1, k, m + 1, k + 1); } return { p, n, ix }; }
  /* an arch: a band of square section bent over a doorway, two legs and a half circle */
  function arch(w, h, d) { const th = Math.max(0.12, Math.min(w * 0.16, h * 0.2)), R = Math.max(0.05, w / 2 - th / 2), leg = Math.max(0, h - th / 2 - R), path = [[-R, 0], [-R, leg]]; for (let k = 1; k <= 12; k++) { const a = 3.14159265 - (k / 12) * 3.14159265; path.push([Math.cos(a) * R, leg + Math.sin(a) * R]); } path.push([R, 0]);
    const p = [], n = [], ix = [], z = d / 2, quad = (a, b, c, e) => { const k = p.length / 3, ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = e[0] - a[0], vy = e[1] - a[1], vz = e[2] - a[2]; let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; p.push(...a, ...b, ...c, ...e); for (let q = 0; q < 4; q++) n.push(nx, ny, nz); ix.push(k, k + 1, k + 2, k, k + 2, k + 3); };
    const side = i => { const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ox = (-dy / l) * th / 2, oy = (dx / l) * th / 2; return [[path[i][0] + ox, path[i][1] + oy], [path[i][0] - ox, path[i][1] - oy]]; };
    for (let i = 0; i + 1 < path.length; i++) { const [a0, a1] = side(i), [b0, b1] = side(i + 1); quad([a0[0], a0[1], z], [b0[0], b0[1], z], [b0[0], b0[1], -z], [a0[0], a0[1], -z]); quad([b1[0], b1[1], z], [a1[0], a1[1], z], [a1[0], a1[1], -z], [b1[0], b1[1], -z]); quad([a1[0], a1[1], z], [b1[0], b1[1], z], [b0[0], b0[1], z], [a0[0], a0[1], z]); quad([a0[0], a0[1], -z], [b0[0], b0[1], -z], [b1[0], b1[1], -z], [a1[0], a1[1], -z]); }
    return { p, n, ix }; }
  const join = (...gs) => { const o = { p: [], n: [], ix: [] }; for (const g of gs) { const b = o.p.length / 3; o.p.push(...g.p); o.n.push(...g.n); for (const i of g.ix) o.ix.push(i + b); } return o; }, lift = (g, y) => { for (let k = 1; k < g.p.length; k += 3) g.p[k] += y; return g; };
  /* The newer shapes are put together from flat faces. face() takes the corners of one (flat, bulging nowhere inwards as
     seen from its first corner) and the side it should face, and winds it that way, so no shape has to mind its order. */
  const solid = () => ({ p: [], n: [], ix: [] });
  function face(o, pts, hint) { if (pts.length < 3) return; const a = pts[0]; let nx = 0, ny = 0, nz = 0; for (let k = 1; k + 1 < pts.length; k++) { const b = pts[k], c = pts[k + 1], ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2]; nx += uy * vz - uz * vy; ny += uz * vx - ux * vz; nz += ux * vy - uy * vx; }
    const l = Math.hypot(nx, ny, nz); if (l < 1e-9) return; nx /= l; ny /= l; nz /= l; const back = nx * hint[0] + ny * hint[1] + nz * hint[2] < 0, k0 = o.p.length / 3; if (back) { nx = -nx; ny = -ny; nz = -nz; }
    for (const q of pts) { o.p.push(q[0], q[1], q[2]); o.n.push(nx, ny, nz); } for (let k = 1; k + 1 < pts.length; k++) back ? o.ix.push(k0, k0 + k + 1, k0 + k) : o.ix.push(k0, k0 + k, k0 + k + 1); }
  /* an outline in the upright plane (x across, y up), given a thickness: a star, a heart, a roof. kern is a spot inside
     from which the whole outline can be seen. */
  function extrude(poly, d, kern) { const o = solid(), z = d / 2, N = poly.length; let area = 0; for (let i = 0; i < N; i++) { const a = poly[i], b = poly[(i + 1) % N]; area += a[0] * b[1] - b[0] * a[1]; } if (area < 0) poly = poly.slice().reverse();
    for (let i = 0; i < N; i++) { const a = poly[i], b = poly[(i + 1) % N]; face(o, [[kern[0], kern[1], z], [a[0], a[1], z], [b[0], b[1], z]], [0, 0, 1]); face(o, [[kern[0], kern[1], -z], [a[0], a[1], -z], [b[0], b[1], -z]], [0, 0, -1]); face(o, [[a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], -z], [a[0], a[1], -z]], [b[1] - a[1], a[0] - b[0], 0]); } return o; }
  const fit = (poly, w, h) => { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of poly) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const f = q => [((q[0] - (x0 + x1) / 2) / (x1 - x0)) * w, ((q[1] - y0) / (y1 - y0)) * h]; return f; };
  function star(w, h, d) { const poly = []; for (let k = 0; k < 10; k++) { const a = (k / 10) * 6.283185307, r = k % 2 ? 0.4 : 1; poly.push([-Math.sin(a) * r, Math.cos(a) * r]); } const f = fit(poly, w, h); return extrude(poly.map(f), d, f([0, 0])); }
  function heart(w, h, d) { const poly = []; for (let k = 0; k < 44; k++) { const t = (k / 44) * 6.283185307; poly.push([16 * Math.sin(t) ** 3, 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)]); } const f = fit(poly, w, h); return extrude(poly.map(f), d, f([0, -2])); }
  /* a crescent: what is left of a disc when a smaller one, set a little aside, is taken out of it */
  function crescent(w, h, d) { const o = solid(), z = d / 2, N = 26, c = 0.38, r = 0.8, x = (1 - r * r + c * c) / (2 * c), y = Math.sqrt(1 - x * x), a0 = Math.atan2(y, x), b0 = Math.atan2(y, x - c), out = [], inn = [];
    for (let k = 0; k <= N; k++) { const t = k / N, a = a0 + t * (6.283185307 - 2 * a0), b = b0 + t * (6.283185307 - 2 * b0); out.push([Math.cos(a), Math.sin(a)]); inn.push([c + r * Math.cos(b), r * Math.sin(b)]); }
    const f = fit(out, w, h), O = out.map(f), I = inn.map(f);
    for (let k = 0; k < N; k++) { const a = O[k], b = O[k + 1], e = I[k + 1], g = I[k]; face(o, [[a[0], a[1], z], [b[0], b[1], z], [e[0], e[1], z], [g[0], g[1], z]], [0, 0, 1]); face(o, [[a[0], a[1], -z], [b[0], b[1], -z], [e[0], e[1], -z], [g[0], g[1], -z]], [0, 0, -1]); face(o, [[a[0], a[1], z], [b[0], b[1], z], [b[0], b[1], -z], [a[0], a[1], -z]], [b[1] - a[1], a[0] - b[0], 0]); face(o, [[g[0], g[1], z], [e[0], e[1], z], [e[0], e[1], -z], [g[0], g[1], -z]], [g[1] - e[1], e[0] - g[0], 0]); } return o; }
  /* steps that climb away from you (towards -z), each as wide as the flight */
  function stairs(w, h, d) { const n = Math.max(3, Math.min(16, Math.round(h / 0.24))), o = solid(), x = w / 2; for (let k = 0; k < n; k++) { const y0 = (k * h) / n, y1 = ((k + 1) * h) / n, z0 = d / 2 - (k * d) / n, z1 = d / 2 - ((k + 1) * d) / n; face(o, [[-x, y0, z0], [x, y0, z0], [x, y1, z0], [-x, y1, z0]], [0, 0, 1]); face(o, [[-x, y1, z0], [x, y1, z0], [x, y1, z1], [-x, y1, z1]], [0, 1, 0]); for (const sx of [-x, x]) face(o, [[sx, 0, z0], [sx, y1, z0], [sx, y1, z1], [sx, 0, z1]], [sx, 0, 0]); }
    face(o, [[-x, 0, -d / 2], [x, 0, -d / 2], [x, h, -d / 2], [-x, h, -d / 2]], [0, 0, -1]); face(o, [[-x, 0, d / 2], [x, 0, d / 2], [x, 0, -d / 2], [-x, 0, -d / 2]], [0, -1, 0]); return o; }
  /* a band wound upwards round the middle, like a spring or a ramp */
  function helix(w, h) { const o = solid(), R = w / 2, t = Math.max(0.06, R * 0.24), th = Math.max(0.05, Math.min(t * 0.6, h * 0.2)), turns = Math.max(1, Math.min(8, Math.round(h / Math.max(0.5, w * 0.7)))), N = turns * 28, sec = k => { const a = (k / N) * turns * 6.283185307, y = ((h - th) * k) / N, s = Math.sin(a), c = Math.cos(a); return { s, c, q: [[s * R, y + th, c * R], [s * R, y, c * R], [s * (R - t), y, c * (R - t)], [s * (R - t), y + th, c * (R - t)]] }; };
    for (let k = 0; k < N; k++) { const A = sec(k), B = sec(k + 1), m = [A.s + B.s, 0, A.c + B.c]; face(o, [A.q[0], B.q[0], B.q[3], A.q[3]], [0, 1, 0]); face(o, [A.q[1], B.q[1], B.q[2], A.q[2]], [0, -1, 0]); face(o, [A.q[0], B.q[0], B.q[1], A.q[1]], m); face(o, [A.q[3], B.q[3], B.q[2], A.q[2]], [-m[0], 0, -m[2]]); }
    const a = sec(0), b = sec(N); face(o, a.q, [-a.c, 0, a.s]); face(o, b.q, [b.c, 0, -b.s]); return o; }
  /* a flat board for a picture: its two broad faces look along +z and -z */
  const SHAPE = {
    tube: (w, h) => { const ro = w / 2, ri = Math.max(ro * 0.5, ro - Math.max(0.08, ro * 0.22)); return lathe([[ri, 0], [ro, 0], [ro, h], [ri, h], [ri, 0]], 28, false, true); },
    prism: (w, h, d) => extrude([[-w / 2, 0], [w / 2, 0], [0, h]], d, [0, h / 3]), star, heart, crescent, stairs, helix,
    capsule: (w, h) => { const r = Math.min(w / 2, h / 2), prof = []; for (let k = 0; k <= 8; k++) { const a = -1.5707963 + (k / 8) * 1.5707963; prof.push([Math.cos(a) * r, r + Math.sin(a) * r]); } for (let k = 0; k <= 8; k++) { const a = (k / 8) * 1.5707963; prof.push([Math.cos(a) * r, h - r + Math.sin(a) * r]); } prof[0][0] = 0; prof[prof.length - 1][0] = 0; return lathe(prof.filter((q, k) => !k || Math.hypot(q[0] - prof[k - 1][0], q[1] - prof[k - 1][1]) > 1e-6), 20, false, true); },
    bowl: (w, h) => { const R = w / 2, t = Math.max(0.05, Math.min(R, h) * 0.14), prof = []; for (let k = 0; k <= 8; k++) { const a = (k / 8) * 1.5707963; prof.push([Math.sin(a) * R, h - Math.cos(a) * h]); } for (let k = 8; k >= 0; k--) { const a = (k / 8) * 1.5707963; prof.push([Math.sin(a) * (R - t), h - Math.cos(a) * (h - t)]); } prof[0][0] = 0; prof[prof.length - 1][0] = 0; return lathe(prof, 28, false, true); },
    panel: (w, h, d) => box(w, h, d),
    box: (w, h, d) => box(w, h, d), cylinder: (w, h) => lathe([[w / 2, 0], [w / 2, h]], 24, false), plate: (w, h) => lathe([[w / 2, 0], [w / 2, h]], 40, false), cone: (w, h) => lathe([[w / 2, 0], [0, h]], 24, false),
    pyramid: (w, h) => { const g = lathe([[w / 1.41421356, 0], [0, h]], 4, true), c = Math.SQRT1_2; for (const a of [g.p, g.n]) for (let k = 0; k < a.length; k += 3) { const x = a[k], z = a[k + 2]; a[k] = (x - z) * c; a[k + 2] = (x + z) * c; } return g; }, /* a quarter turn of an eighth, so its sides face the four winds */
    sphere: (w, h) => ball(w / 2, h / 2, false), dome: (w, h) => ball(w / 2, h, true), ring: (w, h) => { const t = Math.min(h / 2, w / 4); return torus(Math.max(0.01, w / 2 - t), t); }, arch: (w, h, d) => arch(w, h, d),
    figure: (w, h) => join(lathe([[w * 0.3, 0], [w * 0.36, h * 0.06], [w * 0.22, h * 0.5], [w * 0.5, h * 0.7], [w * 0.2, h * 0.78]], 14, false), lift(ball(h * 0.105, h * 0.105, false), h * 0.775)),
  };
  const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }, rgb = c => { const n = parseInt(hex(c).slice(1), 16); return [lin(n >> 16 & 255), lin(n >> 8 & 255), lin(n & 255)]; };

  /* ---- the plan as a model: one mesh, at most three kinds of surface (matte, polished, glowing), colour in the corners ---- */
  /* shots: for each picture's address what arrived of it ({ bytes, mime, w, h }), or nothing. A picture lies on the two
     broad faces of its part, whole and undistorted, a hair in front of the face; each picture is a surface of its own. */
  function build(plan, shots) {
    const spec = clean(plan); if (!spec) throw new Error('say:That plan holds no shape'); const bins = [0, 1, 2].map(() => ({ p: [], n: [], c: [], ix: [] })), D = Math.PI / 180, shown = new Map();
    for (const q of spec.parts) {
      const g = SHAPE[q.shape](q.size[0], q.size[1], q.size[2]), b = bins[q.finish === 'polished' ? 1 : q.finish === 'glow' ? 2 : 0], col = rgb(q.color), ct = Math.cos((q.tilt || 0) * D), st = Math.sin((q.tilt || 0) * D), cy = q.size[1] / 2;
      const copies = q.ring ? q.ring.n : 1;
      for (let k = 0; k < copies; k++) {
        const a = q.ring ? ((q.ring.start || 0) + (k * (q.ring.sweep || 360)) / q.ring.n) * D : 0, turn = (q.turn || 0) * D + (q.ring ? a + Math.PI : 0), c = Math.cos(turn), s = Math.sin(turn), ox = q.at[0] + (q.ring ? Math.sin(a) * q.ring.r : 0), oy = q.at[1] + (q.ring ? k * (q.ring.rise || 0) : 0), oz = q.at[2] + (q.ring ? Math.cos(a) * q.ring.r : 0), base = b.p.length / 3;
        const put = (arr, x, y, z, move) => { /* tilted about its own middle, turned about the upright, then set in its place */ if (move) y -= cy; const y1 = y * ct - z * st, z1 = y * st + z * ct; y = y1 + (move ? cy : 0); z = z1; arr.push(x * c + z * s + (move ? ox : 0), y + (move ? oy : 0), -x * s + z * c + (move ? oz : 0)); };
        for (let v = 0; v < g.p.length; v += 3) { put(b.p, g.p[v], g.p[v + 1], g.p[v + 2], true); put(b.n, g.n[v], g.n[v + 1], g.n[v + 2], false); b.c.push(col[0], col[1], col[2]); }
        for (const i of g.ix) b.ix.push(i + base);
        const shot = q.picture && shots ? shots.get(q.picture) : null;
        if (shot) { if (!shown.has(q.picture)) shown.set(q.picture, { p: [], n: [], c: [], uv: [], ix: [], shot }); const pb = shown.get(q.picture), W = q.size[0], Hh = q.size[1], k = Math.min((W * 0.94) / shot.w, (Hh * 0.94) / shot.h), pw = shot.w * k / 2, ph = shot.h * k / 2, zf = q.size[2] / 2 + 0.012;
          for (const sgn of [1, -1]) { const b0 = pb.p.length / 3; for (const [x, y, u, v] of [[-pw, cy - ph, 0, 1], [pw, cy - ph, 1, 1], [pw, cy + ph, 1, 0], [-pw, cy + ph, 0, 0]]) { put(pb.p, x * sgn, y, zf * sgn, true); put(pb.n, 0, 0, sgn, false); pb.c.push(1, 1, 1); pb.uv.push(u, v); } pb.ix.push(b0, b0 + 1, b0 + 2, b0, b0 + 2, b0 + 3); } }
      }
    }
    const used = bins.map((b, i) => ({ b, i })).filter(x => x.b.ix.length), views = [], acc = [], chunks = []; let off = 0;
    const add = (arr, type, comp, target, minmax) => { const a = comp === 5125 ? new Uint32Array(arr) : new Float32Array(arr), bytes = new Uint8Array(a.buffer); views.push({ buffer: 0, byteOffset: off, byteLength: bytes.length, target }); const o = { bufferView: views.length - 1, componentType: comp, count: type === 'SCALAR' ? a.length : a.length / (type === 'VEC2' ? 2 : 3), type }; if (minmax) { const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (let k = 0; k < a.length; k += 3) for (let e = 0; e < 3; e++) { if (a[k + e] < mn[e]) mn[e] = a[k + e]; if (a[k + e] > mx[e]) mx[e] = a[k + e]; } o.min = mn; o.max = mx; } acc.push(o); chunks.push(bytes); off += bytes.length; return acc.length - 1; };
    const MATS = [{ pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: 0.9 } }, { pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0.5, roughnessFactor: 0.2 } }, { pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: 0.6 }, emissiveFactor: [0.8, 0.8, 0.8] }];
    const prims = used.map(({ b }, k) => ({ attributes: { POSITION: add(b.p, 'VEC3', 5126, 34962, true), NORMAL: add(b.n, 'VEC3', 5126, 34962), COLOR_0: add(b.c, 'VEC3', 5126, 34962) }, indices: add(b.ix, 'SCALAR', 5125, 34963), material: k, mode: 4 }));
    const mats = used.map(({ i }) => MATS[i]), images = [], textures = [];
    for (const pb of shown.values()) { prims.push({ attributes: { POSITION: add(pb.p, 'VEC3', 5126, 34962, true), NORMAL: add(pb.n, 'VEC3', 5126, 34962), COLOR_0: add(pb.c, 'VEC3', 5126, 34962), TEXCOORD_0: add(pb.uv, 'VEC2', 5126, 34962) }, indices: add(pb.ix, 'SCALAR', 5125, 34963), material: mats.length, mode: 4 }); mats.push({ pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], baseColorTexture: { index: textures.length }, metallicFactor: 0, roughnessFactor: 0.9 } }); textures.push({ source: images.length }); images.push(pb.shot); }
    for (let k = 0; k < images.length; k++) { const sh = images[k], padded = new Uint8Array(Math.ceil(sh.bytes.length / 4) * 4); padded.set(sh.bytes); views.push({ buffer: 0, byteOffset: off, byteLength: sh.bytes.length }); images[k] = { bufferView: views.length - 1, mimeType: sh.mime }; chunks.push(padded); off += padded.length; }
    const json = { asset: { version: '2.0', generator: 'Open World, made from words' }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, name: spec.title }], meshes: [{ primitives: prims }], materials: mats, ...(images.length ? { images, textures } : {}), accessors: acc, bufferViews: views, buffers: [{ byteLength: off }] };
    let text = new TextEncoder().encode(JSON.stringify(json)); const pad = (4 - (text.length % 4)) % 4; if (pad) { const t = new Uint8Array(text.length + pad).fill(32); t.set(text); text = t; }
    const out = new ArrayBuffer(12 + 8 + text.length + 8 + off), dv = new DataView(out), u8 = new Uint8Array(out); dv.setUint32(0, 0x46546c67, true); dv.setUint32(4, 2, true); dv.setUint32(8, out.byteLength, true); dv.setUint32(12, text.length, true); dv.setUint32(16, 0x4e4f534a, true); u8.set(text, 20); let o = 20 + text.length; dv.setUint32(o, off, true); dv.setUint32(o + 4, 0x004e4942, true); o += 8; for (const c of chunks) { u8.set(c, o); o += c.length; }
    return out;
  }
  /* The same shapes for the page's own use (js/furnish.js): a list of parts as corners, without the limits a plan has. Two
     heaps: what is plain, and what glows. */
  const raw = parts => { const bins = [0, 1].map(() => ({ p: [], n: [], c: [], ix: [] })), D = Math.PI / 180; for (const q of parts) { const g = SHAPE[q.shape](...q.size), b = bins[q.finish === 'glow' ? 1 : 0], col = rgb(q.color), ct = Math.cos((q.tilt || 0) * D), st = Math.sin((q.tilt || 0) * D), c = Math.cos((q.turn || 0) * D), s = Math.sin((q.turn || 0) * D), cy = q.size[1] / 2, base = b.p.length / 3; for (let v = 0; v < g.p.length; v += 3) for (const [arr, src, move] of [[b.p, g.p, 1], [b.n, g.n, 0]]) { const x = src[v], y = src[v + 1] - move * cy, z = src[v + 2], y1 = y * ct - z * st, z1 = y * st + z * ct; arr.push(x * c + z1 * s + move * q.at[0], y1 + move * (cy + q.at[1]), -x * s + z1 * c + move * q.at[2]); if (!move) b.c.push(col[0], col[1], col[2]); } for (const i of g.ix) b.ix.push(i + base); } return bins; };
  /* One picture, fetched: as it came if it is a small JPEG, PNG or WebP, otherwise drawn smaller and kept as a JPEG. Whatever
     goes wrong (no answer, not a picture, too large, a server that does not let pages read it) gives nothing, and the part is plain. */
  async function shot(url) { try { const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 15000); let blob; try { const r = await fetch(url, { mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', signal: ctl.signal }); if (!r.ok) return null; blob = await r.blob(); } finally { clearTimeout(t); }
      if (!blob.size || blob.size > 16e6) return null; if (H.picFits) await H.picFits(blob); const bm = await createImageBitmap(blob), w = bm.width, h = bm.height; if (!w || !h) { bm.close(); return null; }
      if (/^image\/(jpeg|png|webp)$/.test(blob.type) && blob.size <= 1.5e6 && Math.max(w, h) <= 2048) { bm.close(); return { bytes: new Uint8Array(await blob.arrayBuffer()), mime: blob.type, w, h }; }
      const k = Math.min(1, 1280 / Math.max(w, h)), cv = new OffscreenCanvas(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k))), g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(bm, 0, 0, cv.width, cv.height); bm.close(); const out = await cv.convertToBlob({ type: 'image/jpeg', quality: 0.86 }); return { bytes: new Uint8Array(await out.arrayBuffer()), mime: 'image/jpeg', w: cv.width, h: cv.height };
    } catch (e) { return null; } }
  /* the model of a plan: at once when it shows no picture, otherwise as soon as its pictures have arrived or failed */
  function glb(plan) { const spec = clean(plan); if (!spec) throw new Error('say:That plan holds no shape'); const urls = [...new Set(spec.parts.map(q => q.picture).filter(Boolean))]; if (!urls.length) return build(spec); return Promise.all(urls.map(shot)).then(l => { const shots = new Map(); l.forEach((s, k) => { if (s) shots.set(urls[k], s); }); return build(spec, shots); }); }
  const pictures = plan => [...new Set(((plan && plan.parts) || []).map(q => q.picture).filter(Boolean))];
  const count = plan => plan.parts.reduce((n, q) => n + (q.ring ? q.ring.n : 1), 0);

  /* ---- a plan from words alone ---- */
  const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const dice = seed => { let a = seed || 1; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const ABOUT = { memorial: /tribut|memor|remembr|honou?r|sacrific|fallen|lost|mourn|grief|dedicat|commemorat|farewell|gave their|gave its|died|victim/, machine: /\bais?\b|artificial|robot|agent|machine|digital|\bdata\b|\bcode\b|algorithm|comput|cyber|network|neural|software|\bbots?\b/, light: /light|\bsun\b|star|fire|flame|hope|glow|lantern|beacon|candle|dawn|bright/, water: /water|fountain|wave|\bsea\b|ocean|river|rain|drop|pool|spring/, nature: /tree|forest|garden|flower|leaf|leaves|grow|nature|seed|bloom|meadow|grove/, gate: /gate|\barch|portal|door|passage|threshold|entrance/, tower: /tower|obelisk|spire|pillar|column|monolith|needle|\btall\b|totem/, together: /together|all kinds|everyone|everybody|communit|unity|united|circle|peace|friend|humankind|humanity|people|gather|children|famil/, spiral: /spiral|\btime\b|journey|\bpath\b|stair|ascend|\brise|future|evolv|progress|better|growth|upward/, blocks: /cube|block|pixel|voxel|abstract|geometric|minimal|brick/, globe: /sphere|globe|\bball\b|planet|world|earth|moon|orbit/, peak: /pyramid|triangle|mountain|peak/, music: /music|song|sound|bell|choir|drum/ };
  const NUMS = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, dozen: 12, twenty: 20, hundred: 36 };
  function title(words, long) {
    let t = /https?:\/\//.test(String(words || '')) ? noPics(words).replace(/\s+/g, ' ').replace(/\b(?:with|and|showing|plus)\s+(?:(?:the|these|this|a|my)\s+)?(?:pictures?|photos?|images?)?\s*(?=(?:and|with|,|\.|;|$))/gi, ' ').replace(/(?:\s*\b(?:and|with|too|also|plus)\b)+\s*$/i, '') : String(words || '').replace(/\s+/g, ' ').trim().replace(/^(please\s+)?(can you\s+|could you\s+|i want\s+|i would like\s+|i'd like\s+|let'?s\s+)?(to\s+)?(create|make|build|put|place|set up|set down|erect|raise|install|design|add|generate|give me|show me)\s+(me\s+|us\s+)?/i, '');
    const tr = /\b(?:a |the )?tribute to (.+)/i.exec(t), mem = /\b(?:a |the )?(memorial|monument) (?:to|for) (.+)/i.exec(t); if (tr) t = 'Tribute to ' + tr[1]; else if (mem) t = mem[1][0].toUpperCase() + mem[1].slice(1) + ' to ' + mem[2];
    t = t.replace(/^(an?|the)\s+/i, '').replace(/^(?:art ?work |art )?installation (?:that |which )?(?:pays |paying |is |as )?(?:an? )?(?=tribute|memorial|monument)/i, '').replace(/\s+(?:in the (?:middle|centre|center|heart) of|in front of|next to)\s+[^,.;]*?(?=\s+(?:that|which|who|to|for|with|as)\b|[,.;]|$)/i, '').replace(/^(?:art ?work |art )?installation (?:that |which )?(?:pays |paying |is |as )?(?:an? )?(?=tribute|memorial|monument)/i, '').replace(/,?\s*(?:right )?(?:where i (?:look|stand|am)(?: now)?|right here|over there)\b/i, '').replace(/\b(ai|ais)\b/g, m => m.toUpperCase().replace('AIS', 'AIs')).replace(/[.!?]+$/, '').trim(); t = t ? t[0].toUpperCase() + t.slice(1) : 'An installation'; return long ? H.short(t, 260) + '.' : H.short(t, 56);
  }
  function compose(words) {
    const shots = picsIn(words), raw = words; words = noPics(words);
    const w = fold(words), is = k => ABOUT[k].test(w), R = dice(hash(w)), pick = (...l) => l[Math.floor(R() * l.length)], parts = [], add = p => parts.push(p);
    /* what it is made of: said outright, or what suits the subject */
    const said = Object.keys(NAMED).filter(k => new RegExp('\\b' + k + '\\b').test(w)), metal = /gold|bronze|copper|brass|silver|steel|chrome|glass|crystal|ice|obsidian|marble/;
    let stone = '#a39e95', dark = '#3a3836', main = '#c9c2b4', glow = '#ffd9a0', shine = false;
    if (is('memorial')) { stone = '#8f8a82'; dark = '#34312f'; main = '#8c6a3f'; shine = true; } if (is('machine')) { main = '#b8bec4'; glow = '#9fe8ff'; shine = true; } if (is('water')) { main = '#4a78b0'; glow = '#bfe9ff'; } if (is('nature')) { main = '#5f8f5a'; } if (is('light') && !is('machine')) glow = '#ffe2a8';
    if (said.length) { main = NAMED[said[0]]; shine = metal.test(said[0]); if (said[1]) { glow = NAMED[said[1]]; } }
    const fin = shine ? 'polished' : undefined, m = /\b(\d{1,2})\b/.exec(w), named = Object.keys(NUMS).find(k => new RegExp('\\b' + k + '\\b').test(w)), many = clamp(m ? +m[1] : named ? NUMS[named] : is('machine') || is('together') || is('memorial') ? 12 : pick(7, 8, 9, 12), 3, 36);
    const big = /huge|giant|enormous|monumental|massive|grand/.test(w) ? 1.6 : /small|little|tiny|modest|humble/.test(w) ? 0.6 : 1, Rr = r2(7 * big), tall = r2((is('tower') ? 14 : 8.5) * big);
    /* the ground it stands on: a round step or two */
    add({ shape: 'plate', at: [0, 0, 0], size: [Rr * 2.3, 0.22, Rr * 2.3], color: stone }); add({ shape: 'plate', at: [0, 0.22, 0], size: [Rr * 1.25, 0.26, Rr * 1.25], color: dark });
    let top = 0.48;
    /* the middle: the one form that says what it is about */
    if (is('gate') && !is('tower')) { add({ shape: 'arch', at: [0, top, 0], size: [tall * 0.62, tall, 1.1 * big], color: main, finish: fin }); add({ shape: 'sphere', at: [0, top + tall * 0.42, 0], size: [0.9 * big, 0.9 * big, 0.9 * big], color: glow, finish: 'glow' }); top += tall; }
    else if (is('machine')) { /* cubes stacked and turning, coming apart towards the top: what was whole gives itself away piece by piece */
      let y = top, s = 2.2 * big; const n = 6; for (let k = 0; k < n; k++) { const loose = k >= n - 3; add({ shape: 'box', at: [loose ? r2((R() - 0.5) * 0.9 * (k - n + 4)) : 0, y + (loose ? 0.25 * (k - n + 4) : 0), loose ? r2((R() - 0.5) * 0.9 * (k - n + 4)) : 0], size: [s, s, s], color: k === n - 1 ? glow : main, finish: k === n - 1 ? 'glow' : fin, turn: k * 17 + Math.round(R() * 10), tilt: loose ? Math.round((R() - 0.5) * 24) : 0 }); y += s + (loose ? 0.25 * (k - n + 4) : 0); s *= 0.8; } top = y; }
    else if (is('globe')) { add({ shape: 'cylinder', at: [0, top, 0], size: [1.6 * big, 1.2 * big, 1.6 * big], color: dark }); add({ shape: 'sphere', at: [0, top + 1.2 * big, 0], size: [tall * 0.55, tall * 0.55, tall * 0.55], color: main, finish: fin || 'polished' }); add({ shape: 'ring', at: [0, top + 1.2 * big + tall * 0.24, 0], size: [tall * 0.8, 0.16, tall * 0.8], color: glow, finish: 'glow', tilt: 18 }); top += 1.2 * big + tall * 0.55; }
    else if (is('peak')) { add({ shape: 'pyramid', at: [0, top, 0], size: [tall * 0.9, tall * 0.8, tall * 0.9], color: main, finish: fin }); top += tall * 0.8; }
    else if (is('water')) { add({ shape: 'dome', at: [0, top, 0], size: [3.4 * big, 1.5 * big, 3.4 * big], color: main, finish: 'polished' }); add({ shape: 'cone', at: [0, top + 1.4 * big, 0], size: [0.5 * big, tall * 0.5, 0.5 * big], color: glow, finish: 'glow' }); for (const [d, h] of [[5.2, 0.34], [7.6, 0.26], [10, 0.18]]) add({ shape: 'ring', at: [0, top, 0], size: [d * big, h, d * big], color: main, finish: 'polished' }); top += 1.4 * big + tall * 0.5; }
    else if (is('nature') && !is('tower')) { add({ shape: 'cylinder', at: [0, top, 0], size: [0.7 * big, tall * 0.5, 0.7 * big], color: '#6b5138' }); for (const [y, d] of [[0.34, 4.6], [0.55, 3.6], [0.74, 2.5]]) add({ shape: 'sphere', at: [0, top + tall * y, 0], size: [d * big, d * big * 0.8, d * big], color: main }); top += tall; }
    else if (is('light') && !is('tower')) { add({ shape: 'cylinder', at: [0, top, 0], size: [0.9 * big, tall * 0.62, 0.9 * big], color: main, finish: fin }); add({ shape: 'sphere', at: [0, top + tall * 0.66, 0], size: [2.2 * big, 2.2 * big, 2.2 * big], color: glow, finish: 'glow' }); top += tall * 0.66 + 2.2 * big; }
    else { const wd = (is('blocks') ? 1.6 : 1.25) * big; add({ shape: 'box', at: [0, top, 0], size: [wd * 1.5, 0.5, wd * 1.5], color: dark }); add({ shape: 'box', at: [0, top + 0.5, 0], size: [wd, tall, wd], color: main, finish: fin }); add({ shape: 'pyramid', at: [0, top + 0.5 + tall, 0], size: [wd, wd * 1.1, wd], color: is('light') || is('memorial') ? glow : main, finish: is('light') || is('memorial') ? 'glow' : fin }); top += 0.5 + tall + wd * 1.1; }
    /* round it: those it is for, or about */
    if (is('together') || is('memorial') || is('machine') || is('music')) { const h = r2((is('machine') ? 2.4 : 2.1) * big); add({ shape: is('blocks') ? 'box' : 'figure', at: [0, 0.22, 0], size: [0.8 * big, h, 0.8 * big], color: is('memorial') && !said.length ? '#55514d' : main, finish: fin, ring: { n: many, r: r2(Rr * 0.86) } }); if (is('memorial') || is('light')) add({ shape: 'sphere', at: [0, 0.22 + h + 0.18, 0], size: [0.26 * big, 0.26 * big, 0.26 * big], color: glow, finish: 'glow', ring: { n: many, r: r2(Rr * 0.86) } }); }
    if (is('gate') && is('tower') || (is('gate') && is('together'))) add({ shape: 'arch', at: [0, 0.22, 0], size: [2.6 * big, 3.6 * big, 0.5 * big], color: stone, ring: { n: 4, r: r2(Rr * 1.02) } });
    if (is('spiral')) { const n = 22; add({ shape: 'box', at: [0, 0.6, 0], size: [0.9 * big, 0.14, 0.42 * big], color: glow, finish: is('light') || is('machine') || is('memorial') ? 'glow' : fin, ring: { n, r: r2(Rr * 0.44), rise: r2(Math.min(0.5, (top - 1.2) / n)), sweep: 720 } }); }
    if (is('nature') && (is('tower') || is('memorial') || is('together'))) { add({ shape: 'cylinder', at: [0, 0.22, 0], size: [0.22, 1.3 * big, 0.22], color: '#6b5138', ring: { n: 8, r: r2(Rr * 1.08), start: 22 } }); add({ shape: 'cone', at: [0, 1.3 * big, 0], size: [1.5 * big, 2.6 * big, 1.5 * big], color: '#5f8f5a', ring: { n: 8, r: r2(Rr * 1.08), start: 22 } }); }
    if (is('light') && (is('tower') || is('gate'))) { add({ shape: 'cylinder', at: [0, 0.22, 0], size: [0.12, 1.1, 0.12], color: dark, ring: { n: many, r: r2(Rr * 1.05) } }); add({ shape: 'sphere', at: [0, 1.3, 0], size: [0.34, 0.34, 0.34], color: glow, finish: 'glow', ring: { n: many, r: r2(Rr * 1.05) } }); }
    if (is('memorial')) add({ shape: 'ring', at: [0, 0.46, 0], size: [Rr * 1.02, 0.1, Rr * 1.02], color: glow, finish: 'glow' });
    /* what the words name outright, in the newer shapes: something on top, something to climb, something to walk through */
    const crown = /\bhearts?\b|\blove\b/.test(w) ? 'heart' : /crescent|\bmoon\b/.test(w) ? 'crescent' : /\bstars?\b/.test(w) ? 'star' : null;
    if (crown) { const cs = r2(1.9 * big); add({ shape: crown, at: [0, r2(top + 0.25), 0], size: [cs, cs, r2(0.34 * big)], color: crown === 'heart' && !said.length ? '#b8433a' : glow, finish: 'glow' }); top += cs + 0.25; }
    if (/helix|\bdna\b|\bcoil|\bspring\b|ramp/.test(w)) add({ shape: 'helix', at: [0, 0.48, 0], size: [r2(Rr * 0.9), r2(Math.max(2, top - 0.6)), r2(Rr * 0.9)], color: glow, finish: is('light') || is('machine') ? 'glow' : fin });
    if (/\bstairs?\b|\bsteps\b|staircase/.test(w)) add({ shape: 'stairs', at: [0, 0.22, 0], size: [r2(1.6 * big), r2(1.5 * big), r2(2.4 * big)], color: stone, ring: { n: 4, r: r2(Rr * 0.72) } });
    if (/tunnel|\btube|\bpipe|\bwell\b/.test(w)) add({ shape: 'tube', at: [0, 0.22, 0], size: [r2(2.4 * big), r2(1.1 * big), r2(2.4 * big)], color: dark, ring: { n: 3, r: r2(Rr * 0.95), start: 60 } });
    if (/\bbowls?\b|basin|chalice|\bcup\b|offering/.test(w)) add({ shape: 'bowl', at: [0, 0.22, 0], size: [r2(1.5 * big), r2(0.7 * big), r2(1.5 * big)], color: main, finish: fin, ring: { n: Math.min(many, 8), r: r2(Rr * 1.0), start: 22 } });
    if (/capsule|\bpods?\b|\bpill|\bseeds?\b|\beggs?\b|cocoon/.test(w)) add({ shape: 'capsule', at: [0, 0.22, 0], size: [r2(0.8 * big), r2(1.9 * big), r2(0.8 * big)], color: main, finish: fin || 'polished', ring: { n: Math.min(many, 12), r: r2(Rr * 0.6), start: 15 } });
    if (/\broofs?\b|\btents?\b|prism|shelter|\bhuts?\b/.test(w)) add({ shape: 'prism', at: [0, 0.22, 0], size: [r2(2.2 * big), r2(1.8 * big), r2(2.6 * big)], color: stone, ring: { n: 4, r: r2(Rr * 0.95), start: 45 } });
    /* pictures named by their address stand round it on boards, facing outwards */
    shots.forEach((u, k) => { const a = (k / shots.length) * 360 + (shots.length === 1 ? 0 : 180 / shots.length), rr = shots.length === 1 ? Rr * 0.78 : Rr * 0.7; add({ shape: 'panel', at: [r2(Math.sin(a * Math.PI / 180) * rr), 0.6, r2(Math.cos(a * Math.PI / 180) * rr)], size: [r2(2.6 * big), r2(2 * big), 0.12], color: dark, turn: Math.round(a), picture: u }); });
    if (!parts.some(p => p.ring) && !shots.length) add({ shape: pick('box', 'cylinder', 'cone'), at: [0, 0.22, 0], size: [0.5 * big, r2((1 + R() * 1.6) * big), 0.5 * big], color: main, finish: fin, ring: { n: many, r: r2(Rr * 0.82) } });
    return clean({ title: title(raw), plaque: title(raw, true), life: /turn|rotat|spin|revolv/.test(w) ? 'turn' : /float|hover|levitat/.test(w) ? 'float' : 'still', parts });
  }
  /* ---- the same plan, changed by plain words ---- */
  function tweak(plan, words) {
    const w = fold(noPics(words)), p = JSON.parse(JSON.stringify(plan)), did = []; let k = 1, kw = 1;
    if (/much (taller|higher)|twice as (tall|high)/.test(w)) k = 2; else if (/taller|higher/.test(w)) k = 1.35; else if (/much (lower|shorter)|half as (tall|high)/.test(w)) k = 0.5; else if (/lower|shorter|flatter/.test(w)) k = 0.75;
    if (/much (bigger|larger)|twice as (big|large)|huge/.test(w)) { k *= 2; kw = 2; } else if (/bigger|larger|grander/.test(w)) { k *= 1.3; kw = 1.3; } else if (/much smaller|half as (big|large)|tiny/.test(w)) { k *= 0.5; kw = 0.5; } else if (/smaller|more modest/.test(w)) { k *= 0.77; kw = 0.77; } if (/wider|broader/.test(w)) kw *= 1.3; else if (/narrower|slimmer|thinner/.test(w)) kw *= 0.77;
    if (k !== 1 || kw !== 1) { for (const q of p.parts) { q.at = [q.at[0] * kw, q.at[1] * k, q.at[2] * kw]; q.size = [q.size[0] * kw, q.size[1] * k, q.size[2] * kw]; if (q.ring) { q.ring.r *= kw; if (q.ring.rise) q.ring.rise *= k; } } did.push(k > 1 || kw > 1 ? 'larger' : 'smaller'); }
    const more = /\b(more|many more|double)\b/.test(w) ? (/(many more|double)/.test(w) ? 2 : 1.5) : /\b(fewer|less|half)\b/.test(w) ? 0.6 : 1, m = /\b(\d{1,2})\b/.exec(w); for (const q of p.parts) if (q.ring && q.ring.n > 2 && !q.ring.rise) { if (m) q.ring.n = +m[1]; else if (more !== 1) q.ring.n = Math.round(q.ring.n * more); } if (m || more !== 1) did.push(m ? m[1] + ' round it' : more > 1 ? 'more round it' : 'fewer round it');
    const said = Object.keys(NAMED).filter(c => new RegExp('\\b' + c + '\\b').test(w)); if (said.length) { const from = {}; for (const q of p.parts) if (q.finish !== 'glow' && q.shape !== 'plate') from[q.color] = (from[q.color] || 0) + q.size[0] * q.size[1] * q.size[2] * (q.ring ? q.ring.n : 1); const chief = Object.keys(from).sort((a, b) => from[b] - from[a])[0], shiny = /gold|bronze|copper|brass|silver|steel|chrome|glass|crystal|ice|obsidian|marble/.test(said[0]); for (const q of p.parts) if (q.color === chief && q.finish !== 'glow') { q.color = NAMED[said[0]]; if (shiny) q.finish = 'polished'; else delete q.finish; } if (said[1] || /glow|light/.test(w)) for (const q of p.parts) if (q.finish === 'glow') q.color = NAMED[said[1] || said[0]]; did.push('in ' + said[0]); }
    if (/no glow|without (the )?(glow|light)|darker/.test(w)) { for (const q of p.parts) if (q.finish === 'glow') delete q.finish; did.push('without its glow'); } else if (/more glow|brighter|glowing|shining|lit up/.test(w) && !said.length) { for (const q of p.parts) if (q.ring && q.shape !== 'plate') q.finish = 'glow'; did.push('glowing'); }
    if (/\b(turn|rotat|spin|revolv)/.test(w) && !/stop/.test(w)) { p.life = 'turn'; did.push('turning'); } else if (/float|hover|levitat/.test(w)) { p.life = 'float'; did.push('floating'); } else if (/still|stop (turning|floating)|stand still/.test(w)) { p.life = 'still'; did.push('standing still'); }
    /* pictures: every address in the words becomes a board; "no pictures" takes the boards away again */
    const shots = picsIn(words), boards = () => p.parts.filter(q => q.shape === 'panel' && q.picture);
    if (/\b(no|without|remove|take (away|down|off|out)) (the |all |any )?(pictures?|photos?|images?|boards?)\b/.test(w)) { if (boards().length) { p.parts = p.parts.filter(q => !(q.shape === 'panel' && q.picture)); did.push('without its pictures'); } }
    else if (shots.length) { const had = boards(), all = [...new Set([...had.map(q => q.picture), ...shots])].slice(0, PICS), base = p.parts.find(q => q.shape === 'plate'), rr = (base ? base.size[0] / 2 : 8) * 0.62, sz = had[0] ? had[0].size : [2.6, 2, 0.12]; p.parts = p.parts.filter(q => !(q.shape === 'panel' && q.picture));
      all.forEach((u, k) => { const a = (k / all.length) * 360 + (all.length === 1 ? 0 : 180 / all.length); p.parts.push({ shape: 'panel', at: [Math.sin(a * Math.PI / 180) * rr, 0.6, Math.cos(a * Math.PI / 180) * rr], size: sz, color: '#3a3836', turn: Math.round(a), picture: u }); }); did.push(all.length - had.length === 1 ? 'with one more picture' : all.length > had.length ? `with ${all.length - had.length} more pictures` : 'with its pictures set anew'); }
    const out = clean(p); return out && did.length ? { plan: out, did } : null;
  }

  /* ---- what kind of sentence it is ---- */
  const THING = /installation|sculpture|statue|monument|memorial|artwork|art ?work|art piece|tribute|tower|obelisk|fountain|pavilion|\barch\b|gate|shrine|temple|pillar|column|structure|landmark|totem|pyramid|sphere|cube|lantern|beacon|altar|garden of|circle of|ring of|wall of|forest of/;
  /* a question in so many words, in any language that ends it with its mark: such a sentence never means something to build */
  const asks = words => { const w = fold(words); return (/^\s*(how|what|why|where|when|who|which|can i|can you tell|could i|is there|is it|are there|do i|does|did)\b/.test(w) || /[?？؟]\s*$/.test(String(words))) && !THING.test(w); };
  function intent(words, had) {
    const w = fold(words); if (/^\s*(how|what|why|where|when|who|which|can i|can you tell|could i|is there|is it|are there|do i|does|did)\b/.test(w) && !/\b(create|make|build|put|place|erect|install)\b.*(installation|sculpture|monument|memorial|statue|tribute)/.test(w) || /\?\s*$/.test(w) && !THING.test(w)) return 'ask';
    if (/\b(create|make|build|put|place|set up|set down|erect|raise|install|design|add|generate|give me|i want|i would like|i'd like|let there be)\b/.test(w) && THING.test(w)) return 'make'; if (/^\s*(an?|the)\s+/.test(w) && THING.test(w)) return 'make';
    if (had && (picsIn(words).length || /\b(pictures?|photos?|images?)\b/.test(w))) return 'change';
    if (had && /taller|higher|lower|shorter|flatter|bigger|larger|smaller|wider|narrower|slimmer|more|fewer|less|double|half|glow|bright|dark|turn|rotat|spin|float|hover|still|make it|change|instead|\bin (gold|bronze|silver|marble|steel|glass|red|blue|green|white|black)|colou?r/.test(w)) return 'change';
    if (THING.test(w) || (!had && /^\s*(an?|some|one|two|three|four|five|six|seven|eight|nine|ten|twelve|\d+)\s+\w/.test(w))) return 'make'; /* “a small bandstand of wood”: nobody asks a question like that */ return 'ask';
  }

  /* ---- the place the words name ---- */
  async function find(name, strong) {
    const key = fold(name).replace(/^(the|a|an)\s+/, '').trim(); if (key.length < 3) return null; const cam = OW.cam;
    let j; try { j = await OW.net.json(`https://photon.komoot.io/api/?q=${encodeURIComponent(name.trim())}&limit=6&lang=en&lat=${cam.lat.toFixed(2)}&lon=${cam.lon.toFixed(2)}`, { keep: 3600, tries: 1, timeout: 9000 }); } catch (e) { return null; }
    const toks = key.split(/[^a-z0-9]+/).filter(t => t.length > 2);
    for (const f of (j && j.features) || []) { const p = f.properties || {}, n = fold([p.name, p.street, p.city].filter(Boolean).join(' ')), hits = toks.filter(t => n.includes(t)).length; if (!toks.length || hits < Math.max(1, Math.ceil(toks.length * (strong ? 0.5 : 0.75)))) continue; const c = f.geometry && f.geometry.coordinates; if (!c || !isFinite(c[0]) || !isFinite(c[1])) continue; return { name: H.short([p.name || p.street, p.city && p.city !== p.name ? p.city : ''].filter(Boolean).join(', '), 60), lat: +c[1].toFixed(6), lon: +c[0].toFixed(6) }; }
    return null;
  }
  async function place(words) {
    const s = String(words || ''), END = '(?=\\s+(?:that|which|who|to|for|with|as|and|made|dedicated|honou?ring|paying|pays|in memory)\\b|[,.;:!?]|$)', seen = new Set();
    const strong = new RegExp('\\b(?:in the (?:middle|centre|center|heart) of|in front of|next to|beside|near)\\s+((?:the\\s+)?[^,.;:!?]+?)' + END, 'gi'), weak = new RegExp('\\b(?:at|on|in)\\s+((?:the\\s+)?[^,.;:!?]+?)' + END, 'gi');
    for (const [re, sure] of [[strong, true], [weak, false]]) for (const m of s.matchAll(re)) { const c = m[1].trim(); if (seen.has(c) || c.length > 70) continue; seen.add(c); if (!sure && !/[A-Z\u00c0-\u024f]/.test(c)) continue; /* "in bronze", "on a hill": not a name */ const hit = await find(c, sure); if (hit) return hit; if (seen.size >= 4) return null; }
    return null;
  }

  OW.make = { compose, tweak, clean, centred, read, parse, glb, build, count, intent, asks, place, find, title, pictures, picAt, SHAPES, raw, hex };
})();
