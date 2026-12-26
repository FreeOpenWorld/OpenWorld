/* Open World: things made from words.

   A visitor says what should stand somewhere ("a tribute to the lighthouse keepers, in the middle of the square") and
   it is built from a handful of simple shapes and set down there. Two builders share one plan:

   - the page itself. It reads the words for what they are about (remembrance, machines, light, water, growing things,
     a gate, a tower, people together) and for materials and colours, and composes a few forms that say so. The same
     words always give the same thing. It needs nobody's account and nothing leaves the browser.
   - an AI of the visitor's own, if one is connected (js/guide.js). It is asked for the same plan and listens more
     closely. If it says nothing that can be read, the page builds from the words itself.

   The plan is a short list of parts, each one shape with a place, a size, a colour and a finish. A plan is data and is
   never run: clean() takes from it only what it knows, with every number held within bounds, whoever wrote it (the
   page, an AI, or another visitor whose public thing is read from the shelf). glb() turns a plan into a model in the
   open glTF form, which js/model.js stands in the world like any other.

   OW.make.compose(words)        a plan from words alone
   OW.make.tweak(plan, words)    the same plan, changed by plain words: taller, smaller, in bronze, more, fewer, glowing
   OW.make.clean(obj) / read(s)  a sound plan out of whatever came, or null
   OW.make.glb(plan)             its model, as the bytes of a .glb file
   OW.make.place(words)          the place the words name, if they name one that can be found
   OW.make.intent(words, had)    'make', 'change' or 'ask'                                                            */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, H = OW.help;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, isFinite(+v) ? +v : a)), r2 = v => Math.round(v * 100) / 100;
  const SHAPES = ['box', 'cylinder', 'cone', 'pyramid', 'sphere', 'dome', 'ring', 'arch', 'figure', 'plate'], FINISH = ['matte', 'polished', 'glow'], LIVES = ['still', 'turn', 'float'];
  const NAMED = { gold: '#d4a843', golden: '#d4a843', bronze: '#8c6a3f', copper: '#b06c43', brass: '#b89a4e', silver: '#b8bec4', steel: '#9aa3ab', chrome: '#c9cfd4', iron: '#5b5a58', white: '#ece8df', marble: '#e9e4d9', black: '#25221f', obsidian: '#1d1b1a', basalt: '#3a3836', granite: '#6f6b66', stone: '#a39e95', concrete: '#aaa69d', sandstone: '#c9ae84', wood: '#8a6846', oak: '#8a6846', glass: '#a9d3e0', crystal: '#bfe3ee', ice: '#cfe9f2',
    red: '#b8433a', crimson: '#9c2f35', orange: '#d07c36', amber: '#e0a040', yellow: '#e0c04c', green: '#5f8f5a', emerald: '#3f8f6a', teal: '#3f8f8f', blue: '#4a78b0', navy: '#2f456f', violet: '#7a5fa8', purple: '#7a4f98', pink: '#d58aa5', rose: '#c97a86', grey: '#8d8a85', gray: '#8d8a85', brown: '#77593f', turquoise: '#4fb0a8', cyan: '#7fd0df' };
  const hex = c => { const s = String(c || '').trim().toLowerCase(), m = /^#?([0-9a-f]{6})$/.exec(s) || (/^#?([0-9a-f]{3})$/.exec(s) ? [0, s.replace('#', '').replace(/./g, '$&$&')] : null); return m ? '#' + m[1] : NAMED[s] || '#a39e95'; };

  /* ---- a sound plan out of whatever came ---- */
  function clean(j) {
    if (!j || typeof j !== 'object' || !Array.isArray(j.parts)) return null; const parts = []; let total = 0;
    for (const p of j.parts.slice(0, 80)) {
      if (!p || typeof p !== 'object') continue; const shape = SHAPES.includes(p.shape) ? p.shape : p.shape === 'slab' || p.shape === 'cube' ? 'box' : p.shape === 'torus' ? 'ring' : p.shape === 'column' || p.shape === 'disc' || p.shape === 'disk' ? 'cylinder' : p.shape === 'person' || p.shape === 'statue' ? 'figure' : null; if (!shape) continue;
      const at = Array.isArray(p.at) ? p.at : [0, 0, 0], sz = Array.isArray(p.size) ? p.size : [1, 1, 1];
      const q = { shape, at: [clamp(at[0], -40, 40), clamp(at[1], 0, 60), clamp(at[2], -40, 40)].map(r2), size: [clamp(sz[0], 0.05, 40), clamp(sz[1], 0.05, 60), clamp(sz[2] === undefined ? sz[0] : sz[2], 0.05, 40)].map(r2), color: hex(p.color) };
      if (isFinite(+p.turn) && +p.turn) q.turn = Math.round(clamp(p.turn, -360, 360)); if (isFinite(+p.tilt) && +p.tilt) q.tilt = Math.round(clamp(p.tilt, -180, 180));
      if (p.finish === 'polished' || p.finish === 'glow') q.finish = p.finish; else if (p.glow === true) q.finish = 'glow';
      const r = p.ring; let n = 1; if (r && typeof r === 'object' && +r.n >= 2) { q.ring = { n: Math.round(clamp(r.n, 2, 72)), r: r2(clamp(r.r, 0.2, 40)) }; if (isFinite(+r.rise) && +r.rise) q.ring.rise = r2(clamp(r.rise, -3, 3)); if (isFinite(+r.start) && +r.start) q.ring.start = Math.round(clamp(r.start, -360, 360)); if (isFinite(+r.sweep) && +r.sweep && +r.sweep !== 360) q.ring.sweep = Math.round(clamp(r.sweep, 10, 1440)); n = q.ring.n; }
      if (total + n > 420) break; total += n; parts.push(q);
    }
    if (!parts.length) return null; const line = (s, n) => H.short(String(s || '').replace(/\s+/g, ' ').trim(), n);
    return { title: line(j.title, 56) || 'An installation', plaque: line(j.plaque, 280), life: LIVES.includes(j.life) ? j.life : 'still', parts };
  }
  const read = s => { if (typeof s !== 'string' || s.length > 40000) return null; try { return clean(JSON.parse(s)); } catch (e) { return null; } };
  /* what an AI wrote: the first thing in it that reads as one object, fences and chatter around it left aside */
  const parse = t => { t = String(t || '').replace(/```(?:json)?/gi, ''); const a = t.indexOf('{'), b = t.lastIndexOf('}'); if (a < 0 || b <= a) return null; const s = t.slice(a, b + 1); for (const v of [s, s.replace(/,\s*([}\]])/g, '$1')]) { try { const j = JSON.parse(v); if (j && typeof j === 'object') return j; } catch (e) { /* try the next reading */ } } return null; };

  /* ---- shapes. Each gives corners, the way each corner faces, and triangles, in metres, standing on y = 0 ---- */
  function lathe(prof, seg, flat) { /* prof: [radius, height] from the bottom up; a solid of revolution, with its ends closed */
    const p = [], n = [], ix = []; const ring = (r, y, a) => [Math.sin(a) * r, y, Math.cos(a) * r];
    for (let k = 0; k + 1 < prof.length; k++) { const [r0, y0] = prof[k], [r1, y1] = prof[k + 1], dr = r0 - r1, dy = y1 - y0, l = Math.hypot(dr, dy) || 1, ny = dr / l, nr = dy / l;
      for (let s = 0; s < seg; s++) { const a0 = (s / seg) * 6.283185307, a1 = ((s + 1) / seg) * 6.283185307, am = (a0 + a1) / 2, b = p.length / 3;
        p.push(...ring(r0, y0, a0), ...ring(r0, y0, a1), ...ring(r1, y1, a1), ...ring(r1, y1, a0));
        if (flat) for (let q = 0; q < 4; q++) n.push(Math.sin(am) * nr, ny, Math.cos(am) * nr); else n.push(Math.sin(a0) * nr, ny, Math.cos(a0) * nr, Math.sin(a1) * nr, ny, Math.cos(a1) * nr, Math.sin(a1) * nr, ny, Math.cos(a1) * nr, Math.sin(a0) * nr, ny, Math.cos(a0) * nr);
        if (r0 > 1e-6) ix.push(b, b + 1, b + 2); if (r1 > 1e-6) ix.push(b, b + 2, b + 3); } }
    const cap = (r, y, up) => { if (r < 1e-6) return; const c = p.length / 3; p.push(0, y, 0); n.push(0, up, 0); for (let s = 0; s <= seg; s++) { const a = (s / seg) * 6.283185307; p.push(...ring(r, y, a)); n.push(0, up, 0); } for (let s = 0; s < seg; s++) (up > 0 ? ix.push(c, c + 1 + s, c + 2 + s) : ix.push(c, c + 2 + s, c + 1 + s)); };
    cap(prof[0][0], prof[0][1], -1); cap(prof[prof.length - 1][0], prof[prof.length - 1][1], 1); return { p, n, ix };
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
  const SHAPE = {
    box: (w, h, d) => box(w, h, d), cylinder: (w, h) => lathe([[w / 2, 0], [w / 2, h]], 24, false), plate: (w, h) => lathe([[w / 2, 0], [w / 2, h]], 40, false), cone: (w, h) => lathe([[w / 2, 0], [0, h]], 24, false),
    pyramid: (w, h) => { const g = lathe([[w / 1.41421356, 0], [0, h]], 4, true), c = Math.SQRT1_2; for (const a of [g.p, g.n]) for (let k = 0; k < a.length; k += 3) { const x = a[k], z = a[k + 2]; a[k] = (x - z) * c; a[k + 2] = (x + z) * c; } return g; }, /* a quarter turn of an eighth, so its sides face the four winds */
    sphere: (w, h) => ball(w / 2, h / 2, false), dome: (w, h) => ball(w / 2, h, true), ring: (w, h) => { const t = Math.min(h / 2, w / 4); return torus(Math.max(0.01, w / 2 - t), t); }, arch: (w, h, d) => arch(w, h, d),
    figure: (w, h) => join(lathe([[w * 0.3, 0], [w * 0.36, h * 0.06], [w * 0.22, h * 0.5], [w * 0.5, h * 0.7], [w * 0.2, h * 0.78]], 14, false), lift(ball(h * 0.105, h * 0.105, false), h * 0.775)),
  };
  const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }, rgb = c => { const n = parseInt(hex(c).slice(1), 16); return [lin(n >> 16 & 255), lin(n >> 8 & 255), lin(n & 255)]; };

  /* ---- the plan as a model: one mesh, at most three kinds of surface (matte, polished, glowing), colour in the corners ---- */
  function glb(plan) {
    const spec = clean(plan); if (!spec) throw new Error('say:That plan holds no shape'); const bins = [0, 1, 2].map(() => ({ p: [], n: [], c: [], ix: [] })), D = Math.PI / 180;
    for (const q of spec.parts) {
      const g = SHAPE[q.shape](q.size[0], q.size[1], q.size[2]), b = bins[q.finish === 'polished' ? 1 : q.finish === 'glow' ? 2 : 0], col = rgb(q.color), ct = Math.cos((q.tilt || 0) * D), st = Math.sin((q.tilt || 0) * D), cy = q.size[1] / 2;
      const copies = q.ring ? q.ring.n : 1;
      for (let k = 0; k < copies; k++) {
        const a = q.ring ? ((q.ring.start || 0) + (k * (q.ring.sweep || 360)) / q.ring.n) * D : 0, turn = (q.turn || 0) * D + (q.ring ? a + Math.PI : 0), c = Math.cos(turn), s = Math.sin(turn), ox = q.at[0] + (q.ring ? Math.sin(a) * q.ring.r : 0), oy = q.at[1] + (q.ring ? k * (q.ring.rise || 0) : 0), oz = q.at[2] + (q.ring ? Math.cos(a) * q.ring.r : 0), base = b.p.length / 3;
        const put = (arr, x, y, z, move) => { /* tilted about its own middle, turned about the upright, then set in its place */ if (move) y -= cy; const y1 = y * ct - z * st, z1 = y * st + z * ct; y = y1 + (move ? cy : 0); z = z1; arr.push(x * c + z * s + (move ? ox : 0), y + (move ? oy : 0), -x * s + z * c + (move ? oz : 0)); };
        for (let v = 0; v < g.p.length; v += 3) { put(b.p, g.p[v], g.p[v + 1], g.p[v + 2], true); put(b.n, g.n[v], g.n[v + 1], g.n[v + 2], false); b.c.push(col[0], col[1], col[2]); }
        for (const i of g.ix) b.ix.push(i + base);
      }
    }
    const used = bins.map((b, i) => ({ b, i })).filter(x => x.b.ix.length), views = [], acc = [], chunks = []; let off = 0;
    const add = (arr, type, comp, target, minmax) => { const a = comp === 5125 ? new Uint32Array(arr) : new Float32Array(arr), bytes = new Uint8Array(a.buffer); views.push({ buffer: 0, byteOffset: off, byteLength: bytes.length, target }); const o = { bufferView: views.length - 1, componentType: comp, count: type === 'SCALAR' ? a.length : a.length / 3, type }; if (minmax) { const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (let k = 0; k < a.length; k += 3) for (let e = 0; e < 3; e++) { if (a[k + e] < mn[e]) mn[e] = a[k + e]; if (a[k + e] > mx[e]) mx[e] = a[k + e]; } o.min = mn; o.max = mx; } acc.push(o); chunks.push(bytes); off += bytes.length; return acc.length - 1; };
    const MATS = [{ pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: 0.9 } }, { pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0.5, roughnessFactor: 0.2 } }, { pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0, roughnessFactor: 0.6 }, emissiveFactor: [0.8, 0.8, 0.8] }];
    const prims = used.map(({ b }, k) => ({ attributes: { POSITION: add(b.p, 'VEC3', 5126, 34962, true), NORMAL: add(b.n, 'VEC3', 5126, 34962), COLOR_0: add(b.c, 'VEC3', 5126, 34962) }, indices: add(b.ix, 'SCALAR', 5125, 34963), material: k, mode: 4 }));
    const json = { asset: { version: '2.0', generator: 'Open World, made from words' }, scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, name: spec.title }], meshes: [{ primitives: prims }], materials: used.map(({ i }) => MATS[i]), accessors: acc, bufferViews: views, buffers: [{ byteLength: off }] };
    let text = new TextEncoder().encode(JSON.stringify(json)); const pad = (4 - (text.length % 4)) % 4; if (pad) { const t = new Uint8Array(text.length + pad).fill(32); t.set(text); text = t; }
    const out = new ArrayBuffer(12 + 8 + text.length + 8 + off), dv = new DataView(out), u8 = new Uint8Array(out); dv.setUint32(0, 0x46546c67, true); dv.setUint32(4, 2, true); dv.setUint32(8, out.byteLength, true); dv.setUint32(12, text.length, true); dv.setUint32(16, 0x4e4f534a, true); u8.set(text, 20); let o = 20 + text.length; dv.setUint32(o, off, true); dv.setUint32(o + 4, 0x004e4942, true); o += 8; for (const c of chunks) { u8.set(c, o); o += c.length; }
    return out;
  }
  const count = plan => plan.parts.reduce((n, q) => n + (q.ring ? q.ring.n : 1), 0);

  /* ---- a plan from words alone ---- */
  const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const dice = seed => { let a = seed || 1; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const ABOUT = { memorial: /tribut|memor|remembr|honou?r|sacrific|fallen|lost|mourn|grief|dedicat|commemorat|farewell|gave their|gave its|died|victim/, machine: /\bais?\b|artificial|robot|agent|machine|digital|\bdata\b|\bcode\b|algorithm|comput|cyber|network|neural|software|\bbots?\b/, light: /light|\bsun\b|star|fire|flame|hope|glow|lantern|beacon|candle|dawn|bright/, water: /water|fountain|wave|\bsea\b|ocean|river|rain|drop|pool|spring/, nature: /tree|forest|garden|flower|leaf|leaves|grow|nature|seed|bloom|meadow|grove/, gate: /gate|\barch|portal|door|passage|threshold|entrance/, tower: /tower|obelisk|spire|pillar|column|monolith|needle|\btall\b|totem/, together: /together|all kinds|everyone|everybody|communit|unity|united|circle|peace|friend|humankind|humanity|people|gather|children|famil/, spiral: /spiral|\btime\b|journey|\bpath\b|stair|ascend|\brise|future|evolv|progress|better|growth|upward/, blocks: /cube|block|pixel|voxel|abstract|geometric|minimal|brick/, globe: /sphere|globe|\bball\b|planet|world|earth|moon|orbit/, peak: /pyramid|triangle|mountain|peak/, music: /music|song|sound|bell|choir|drum/ };
  const NUMS = { two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, dozen: 12, twenty: 20, hundred: 36 };
  function title(words, long) {
    let t = String(words || '').replace(/\s+/g, ' ').trim().replace(/^(please\s+)?(can you\s+|could you\s+|i want\s+|i would like\s+|i'd like\s+|let'?s\s+)?(to\s+)?(create|make|build|put|place|set up|set down|erect|raise|install|design|add|generate|give me|show me)\s+(me\s+|us\s+)?/i, '');
    const tr = /\b(?:a |the )?tribute to (.+)/i.exec(t), mem = /\b(?:a |the )?(memorial|monument) (?:to|for) (.+)/i.exec(t); if (tr) t = 'Tribute to ' + tr[1]; else if (mem) t = mem[1][0].toUpperCase() + mem[1].slice(1) + ' to ' + mem[2];
    t = t.replace(/^(an?|the)\s+/i, '').replace(/^(?:art ?work |art )?installation (?:that |which )?(?:pays |paying |is |as )?(?:an? )?(?=tribute|memorial|monument)/i, '').replace(/\s+(?:in the (?:middle|centre|center|heart) of|in front of|next to)\s+[^,.;]*?(?=\s+(?:that|which|who|to|for|with|as)\b|[,.;]|$)/i, '').replace(/^(?:art ?work |art )?installation (?:that |which )?(?:pays |paying |is |as )?(?:an? )?(?=tribute|memorial|monument)/i, '').replace(/,?\s*(?:right )?(?:where i (?:look|stand|am)(?: now)?|right here|over there)\b/i, '').replace(/\b(ai|ais)\b/g, m => m.toUpperCase().replace('AIS', 'AIs')).replace(/[.!?]+$/, '').trim(); t = t ? t[0].toUpperCase() + t.slice(1) : 'An installation'; return long ? H.short(t, 260) + '.' : H.short(t, 56);
  }
  function compose(words) {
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
    if (!parts.some(p => p.ring)) add({ shape: pick('box', 'cylinder', 'cone'), at: [0, 0.22, 0], size: [0.5 * big, r2((1 + R() * 1.6) * big), 0.5 * big], color: main, finish: fin, ring: { n: many, r: r2(Rr * 0.82) } });
    return clean({ title: title(words), plaque: title(words, true), life: /turn|rotat|spin|revolv/.test(w) ? 'turn' : /float|hover|levitat/.test(w) ? 'float' : 'still', parts });
  }
  /* ---- the same plan, changed by plain words ---- */
  function tweak(plan, words) {
    const w = fold(words), p = JSON.parse(JSON.stringify(plan)), did = []; let k = 1, kw = 1;
    if (/much (taller|higher)|twice as (tall|high)/.test(w)) k = 2; else if (/taller|higher/.test(w)) k = 1.35; else if (/much (lower|shorter)|half as (tall|high)/.test(w)) k = 0.5; else if (/lower|shorter|flatter/.test(w)) k = 0.75;
    if (/much (bigger|larger)|twice as (big|large)|huge/.test(w)) { k *= 2; kw = 2; } else if (/bigger|larger|grander/.test(w)) { k *= 1.3; kw = 1.3; } else if (/much smaller|half as (big|large)|tiny/.test(w)) { k *= 0.5; kw = 0.5; } else if (/smaller|more modest/.test(w)) { k *= 0.77; kw = 0.77; } if (/wider|broader/.test(w)) kw *= 1.3; else if (/narrower|slimmer|thinner/.test(w)) kw *= 0.77;
    if (k !== 1 || kw !== 1) { for (const q of p.parts) { q.at = [q.at[0] * kw, q.at[1] * k, q.at[2] * kw]; q.size = [q.size[0] * kw, q.size[1] * k, q.size[2] * kw]; if (q.ring) { q.ring.r *= kw; if (q.ring.rise) q.ring.rise *= k; } } did.push(k > 1 || kw > 1 ? 'larger' : 'smaller'); }
    const more = /\b(more|many more|double)\b/.test(w) ? (/(many more|double)/.test(w) ? 2 : 1.5) : /\b(fewer|less|half)\b/.test(w) ? 0.6 : 1, m = /\b(\d{1,2})\b/.exec(w); for (const q of p.parts) if (q.ring && q.ring.n > 2 && !q.ring.rise) { if (m) q.ring.n = +m[1]; else if (more !== 1) q.ring.n = Math.round(q.ring.n * more); } if (m || more !== 1) did.push(m ? m[1] + ' round it' : more > 1 ? 'more round it' : 'fewer round it');
    const said = Object.keys(NAMED).filter(c => new RegExp('\\b' + c + '\\b').test(w)); if (said.length) { const from = {}; for (const q of p.parts) if (q.finish !== 'glow' && q.shape !== 'plate') from[q.color] = (from[q.color] || 0) + q.size[0] * q.size[1] * q.size[2] * (q.ring ? q.ring.n : 1); const chief = Object.keys(from).sort((a, b) => from[b] - from[a])[0], shiny = /gold|bronze|copper|brass|silver|steel|chrome|glass|crystal|ice|obsidian|marble/.test(said[0]); for (const q of p.parts) if (q.color === chief && q.finish !== 'glow') { q.color = NAMED[said[0]]; if (shiny) q.finish = 'polished'; else delete q.finish; } if (said[1] || /glow|light/.test(w)) for (const q of p.parts) if (q.finish === 'glow') q.color = NAMED[said[1] || said[0]]; did.push('in ' + said[0]); }
    if (/no glow|without (the )?(glow|light)|darker/.test(w)) { for (const q of p.parts) if (q.finish === 'glow') delete q.finish; did.push('without its glow'); } else if (/more glow|brighter|glowing|shining|lit up/.test(w) && !said.length) { for (const q of p.parts) if (q.ring && q.shape !== 'plate') q.finish = 'glow'; did.push('glowing'); }
    if (/\b(turn|rotat|spin|revolv)/.test(w) && !/stop/.test(w)) { p.life = 'turn'; did.push('turning'); } else if (/float|hover|levitat/.test(w)) { p.life = 'float'; did.push('floating'); } else if (/still|stop (turning|floating)|stand still/.test(w)) { p.life = 'still'; did.push('standing still'); }
    const out = clean(p); return out && did.length ? { plan: out, did } : null;
  }

  /* ---- what kind of sentence it is ---- */
  const THING = /installation|sculpture|statue|monument|memorial|artwork|art ?work|art piece|tribute|tower|obelisk|fountain|pavilion|\barch\b|gate|shrine|temple|pillar|column|structure|landmark|totem|pyramid|sphere|cube|lantern|beacon|altar|garden of|circle of|ring of|wall of|forest of/;
  function intent(words, had) {
    const w = fold(words); if (/^\s*(how|what|why|where|when|who|which|can i|can you tell|could i|is there|is it|are there|do i|does|did)\b/.test(w) && !/\b(create|make|build|put|place|erect|install)\b.*(installation|sculpture|monument|memorial|statue|tribute)/.test(w) || /\?\s*$/.test(w) && !THING.test(w)) return 'ask';
    if (/\b(create|make|build|put|place|set up|set down|erect|raise|install|design|add|generate|give me|i want|i would like|i'd like|let there be)\b/.test(w) && THING.test(w)) return 'make'; if (/^\s*(an?|the)\s+/.test(w) && THING.test(w)) return 'make';
    if (had && /taller|higher|lower|shorter|flatter|bigger|larger|smaller|wider|narrower|slimmer|more|fewer|less|double|half|glow|bright|dark|turn|rotat|spin|float|hover|still|make it|change|instead|\bin (gold|bronze|silver|marble|steel|glass|red|blue|green|white|black)|colou?r/.test(w)) return 'change';
    if (THING.test(w)) return 'make'; return 'ask';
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

  OW.make = { compose, tweak, clean, read, parse, glb, count, intent, place, find, title, SHAPES };
})();
