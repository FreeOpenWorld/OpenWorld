/* Open World: what an avatar looks like, and how it moves.

   All avatars in the picture are one body, drawn as often as there are avatars, each time with its own colours, hair, gait
   and pose. The graphics card does the moving: a leg is turned about its hip and its knee by the few lines of arithmetic in
   the shader below, so sixty people walking cost no more than one picture's worth of numbers a frame. Nothing is loaded:
   the body is made here, of round shapes, about 1.74 m tall, facing north (-z), standing on y = 0.

   OW.figure.HAIR, CARRY, PETS      what can be chosen: [id, what it is called, its number in the shader]
   OW.figure.SKIN, HAIRS, COATS     colours to choose from
   OW.figure.crowd(most)            the drawn crowd: { put(list), off() }. One of the list:
                                    { x, y, z, head (degrees), step (metres walked), go (0 to 1: standing to walking), pose
                                      (one of OW.figure.POSES), into (0 to 1: how far it has got into that pose), sit (how high
                                      the seat is, in metres: its feet stay on the floor), in (inside a house: by lamp light),
                                      seat (on a chair at a small table outside), thing (a book, a plate, a laptop), look, seed,
                                      pet (it is along), size (1; smaller: fading in) }
   OW.figure.clean(look)            a sound look out of whatever came                                                     */
(function () {
  'use strict';
  const OW = window.OW, T = window.THREE, F = (OW.figure = {}), PI = Math.PI;
  F.HAIR = [['bald', 'none', 0], ['short', 'short', 1], ['long', 'long', 2], ['bun', 'in a bun', 3], ['curly', 'curly', 4], ['cap', 'a cap', 5], ['hat', 'a hat', 6], ['scarf', 'a headscarf', 7]];
  F.CARRY = [['none', 'nothing', 0], ['bag', 'a shoulder bag', 21], ['pack', 'a backpack', 22], ['book', 'a book', 23], ['laptop', 'a laptop', 24], ['guitar', 'a guitar', 25], ['camera', 'a camera', 26], ['umbrella', 'an umbrella', 27], ['flowers', 'flowers', 28], ['shopping', 'a shopping bag', 29], ['phones', 'headphones', 30], ['shawl', 'a scarf round its neck', 31]];
  F.PETS = [['none', 'nobody', 0], ['dog', 'a dog', 51], ['pale', 'a pale dog', 52], ['cat', 'a cat', 53]];
  F.SKIN = ['#f3d7c0', '#e8bd9b', '#d39f77', '#b57d52', '#8a5a3a', '#5e3b26', '#3f281b', '#d8d3c8'];
  F.HAIRS = ['#1d1815', '#3b2a20', '#6b4a2f', '#a5713f', '#d8b36a', '#b0432a', '#8d8a86', '#e4e0d8', '#46606b', '#7a3b62'];
  F.COATS = ['#46606b', '#8f4a3c', '#4f7a48', '#a5674a', '#6a4a62', '#d8a24a', '#34302c', '#c8ab84', '#9fb3bd', '#b23a3a', '#2f4a6d', '#e4ddcf'];
  F.LEGS = ['#34302c', '#4a4f57', '#2f3b52', '#6b5a48', '#8f887c', '#57614c', '#5a3a38'];
  const hue = /^#[0-9a-f]{6}$/, has = (l, v, d) => (l.some(q => q[0] === v) ? v : d), num = (v, a, b, d) => (isFinite(+v) && v !== null && v !== '' ? Math.min(b, Math.max(a, Math.round(+v * 100) / 100)) : d);
  F.clean = k => { const l = k && typeof k === 'object' ? k : {}, c = (v, d) => (hue.test(v || '') ? v : d); return { skin: c(l.skin, F.SKIN[2]), hair: c(l.hair, F.HAIRS[1]), coat: c(l.coat, F.COATS[0]), legs: c(l.legs, F.LEGS[0]), cut: has(F.HAIR, l.cut, 'short'), carry: has(F.CARRY, l.carry, 'none'), pet: has(F.PETS, l.pet, 'none'), tall: num(l.tall, 0.8, 1.18, 1), wide: num(l.wide, 0.85, 1.3, 1) }; };

  /* ---- the body. limb: 0 trunk, 1 head, 2 3 upper arms, 4 5 forearms, 6 7 thighs, 8 9 shins (even: left), 10 what stands
     beside it, 11 the pet's trunk, 12 to 15 its legs, 16 its tail. slot: which colour. only: the choice it belongs to ---- */
  const SHOE = 4, BROWN = 5, CREAM = 6, DARK = 7, ROSE = 8, GOLD = 9, GREY = 10;
  /* what everybody has is one heap of triangles, and each thing one can choose is one of its own: only what is worn is drawn */
  let heaps = null;
  function build() {
    const all = new Map(); let P, N, A, ix; const into = only => { let h = all.get(only || 0); if (!h) all.set(only || 0, (h = { P: [], N: [], A: [], ix: [] })); ({ P, N, A, ix } = h); }, at = () => P.length / 3, put = (p, n, limb, slot) => { P.push(...p); N.push(...n); A.push(limb, slot); };
    /* rings one above the other: [y, half its width, half its depth, middle x, middle z] */
    const loft = (rings, seg, limb, slot, only, close = 3) => { into(only); const b = at(), R = rings.length; rings.forEach(([y, a, d, x = 0, z = 0], i) => { const u = rings[Math.max(0, i - 1)], v = rings[Math.min(R - 1, i + 1)], dy = v[0] - u[0] || 1e-3, slope = -((v[1] + v[2]) - (u[1] + u[2])) / 2 / dy; for (let k = 0; k < seg; k++) { const t = (k / seg) * 2 * PI, c = Math.cos(t), s = Math.sin(t), nx = c / Math.max(a, 1e-3), nz = s / Math.max(d, 1e-3), l = Math.hypot(nx, nz), m = Math.hypot(1, slope); put([x + a * c, y, z + d * s], [nx / l / m, slope / m, nz / l / m], limb, slot, only); } });
      const up = rings[R - 1][0] > rings[0][0]; for (let i = 0; i + 1 < R; i++) for (let k = 0; k < seg; k++) { const p = b + i * seg + k, q = b + i * seg + ((k + 1) % seg), r = p + seg, s = q + seg; if (up) ix.push(p, r, q, q, r, s); else ix.push(p, q, r, q, s, r); }
      for (const [bit, i, dir] of [[1, 0, up ? -1 : 1], [2, R - 1, up ? 1 : -1]]) if (close & bit) { const m = at(), r = rings[i]; put([r[3] || 0, r[0], r[4] || 0], [0, dir, 0], limb, slot, only); for (let k = 0; k < seg; k++) { const p = b + i * seg + k, q = b + i * seg + ((k + 1) % seg); if (dir > 0) ix.push(m, q, p); else ix.push(m, p, q); } } };
    /* a round thing; grow(direction) says how far its skin stands off at that side */
    const ball = (x, y, z, a, h, d, limb, slot, only, seg = 8, rows = 6, grow = null) => { into(only); const b = at(); for (let j = 0; j <= rows; j++) for (let k = 0; k <= seg; k++) { const v = (j / rows) * PI, t = (k / seg) * 2 * PI, n = [Math.sin(v) * Math.cos(t), Math.cos(v), Math.sin(v) * Math.sin(t)], g = grow ? grow(n) : 1; const m = [n[0] / a, n[1] / h, n[2] / d], l = Math.hypot(...m); put([x + n[0] * a * g, y + n[1] * h * g, z + n[2] * d * g], m.map(q => q / l), limb, slot, only); } for (let j = 0; j < rows; j++) for (let k = 0; k < seg; k++) { const p = b + j * (seg + 1) + k, q = p + seg + 1; if (j) ix.push(p, p + 1, q); if (j < rows - 1) ix.push(p + 1, q + 1, q); } };
    /* a box from one point to another: straps, necks of guitars, legs of chairs. For an upright one p is its foot */
    const bar = (p, q, w, d, limb, slot, only) => { into(only); const u = q.map((v, i) => v - p[i]), l = Math.hypot(...u) || 1, y = u.map(v => v / l), a = Math.abs(y[0]) > 0.9 ? [0, 0, 1] : [1, 0, 0], e = a[0] * y[0] + a[2] * y[2], x0 = [a[0] - y[0] * e, -y[1] * e, a[2] - y[2] * e], m = Math.hypot(...x0), x = x0.map(v => v / m), z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], pt = (i, j, k) => [0, 1, 2].map(c => p[c] + x[c] * i * w / 2 + y[c] * j * l + z[c] * k * d / 2);
      const face = (c, n) => { const b = at(); for (const v of c) put(pt(...v), n, limb, slot, only); ix.push(b, b + 1, b + 2, b, b + 2, b + 3); }, neg = v => v.map(q => -q); face([[-1, 0, 1], [1, 0, 1], [1, 1, 1], [-1, 1, 1]], z); face([[1, 0, -1], [-1, 0, -1], [-1, 1, -1], [1, 1, -1]], neg(z)); face([[1, 0, 1], [1, 0, -1], [1, 1, -1], [1, 1, 1]], x); face([[-1, 0, -1], [-1, 0, 1], [-1, 1, 1], [-1, 1, -1]], neg(x)); face([[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]], y); face([[-1, 0, -1], [1, 0, -1], [1, 0, 1], [-1, 0, 1]], neg(y)); };
    const strap = (l, w, slot, only) => { for (let i = 0; i + 1 < l.length; i++) bar(l[i], l[i + 1], w, 0.009, 0, slot, only); };
    const box = (x, y, z, w, h, d, limb, slot, only) => bar([x, y - h / 2, z], [x, y + h / 2, z], w, d, limb, slot, only);

    /* trunk, neck, head */
    loft([[0.76, 0.186, 0.146], [0.88, 0.181, 0.138], [1.04, 0.15, 0.11], [1.2, 0.162, 0.114], [1.35, 0.18, 0.11], [1.43, 0.156, 0.09], [1.475, 0.08, 0.07]], 12, 0, 2); loft([[1.44, 0.056, 0.058], [1.57, 0.048, 0.052, 0, -0.004]], 8, 0, 0, 0, 0);
    ball(0, 1.63, 0, 0.089, 0.118, 0.102, 1, 0, 0, 12, 9, n => 1 - 0.1 * Math.max(0, -n[1] - 0.35) - 0.03 * Math.max(0, -n[2])); ball(0, 1.617, -0.098, 0.011, 0.019, 0.014, 1, 0, 0, 5, 4); for (const s of [-1, 1]) { ball(s * 0.034, 1.645, -0.092, 0.0105, 0.0135, 0.008, 1, DARK, 0, 6, 4); ball(s * 0.089, 1.627, 0.006, 0.012, 0.026, 0.018, 1, 0, 0, 5, 4); }
    /* arms and legs, left and right */
    for (const s of [-1, 1]) { const l = s < 0 ? 0 : 1;
      loft([[1.12, 0.043, 0.046, s * 0.224], [1.28, 0.05, 0.054, s * 0.21], [1.39, 0.054, 0.058, s * 0.194], [1.445, 0.03, 0.036, s * 0.172]], 8, 2 + l, 2); loft([[0.895, 0.032, 0.036, s * 0.233], [1.0, 0.038, 0.042, s * 0.23], [1.14, 0.044, 0.047, s * 0.224]], 8, 4 + l, 2); ball(s * 0.235, 0.855, -0.006, 0.026, 0.056, 0.04, 4 + l, 0, 0, 7, 5);
      loft([[0.48, 0.058, 0.064, s * 0.094], [0.7, 0.073, 0.083, s * 0.09], [0.82, 0.077, 0.09, s * 0.085], [0.9, 0.07, 0.084, s * 0.08]], 8, 6 + l, 3); loft([[0.075, 0.044, 0.05, s * 0.1], [0.28, 0.052, 0.06, s * 0.098], [0.49, 0.059, 0.065, s * 0.096]], 8, 8 + l, 3); ball(s * 0.1, 0.045, -0.038, 0.05, 0.05, 0.128, 8 + l, SHOE, 0, 8, 6, n => (n[1] < 0 ? 0.86 : 1)); }

    /* hair and hats: the shape of the skull, standing off where hair grows and drawn in where it does not */
    const skull = (k, only, slot = 1, off = 1.1, seg = 10, rows = 8) => ball(0, 1.63, 0, 0.089, 0.118, 0.102, 1, slot, only, seg, rows, n => (k(n) ? off : 0.85)), line = n => (n[2] > 0.25 ? n[1] > -0.35 : n[2] > -0.35 ? n[1] > 0.12 : n[1] > 0.5);
    skull(line, 1); skull(line, 2); loft([[1.36, 0.098, 0.03, 0, 0.07], [1.48, 0.108, 0.045, 0, 0.062], [1.62, 0.1, 0.05, 0, 0.055]], 8, 1, 1, 2); skull(line, 3); ball(0, 1.745, 0.065, 0.045, 0.042, 0.045, 1, 1, 3, 7, 5);
    ball(0, 1.645, 0.008, 0.089, 0.118, 0.102, 1, 1, 4, 14, 10, n => (n[2] > 0.2 ? n[1] > -0.45 : n[2] > -0.3 ? n[1] > -0.02 : n[1] > 0.46) ? 1.26 + 0.07 * Math.sin(n[0] * 17 + n[1] * 13) * Math.sin(n[2] * 15 + n[1] * 7) : 0.84);
    skull(n => n[1] > 0.22, 5, 2, 1.13); ball(0, 1.668, -0.105, 0.07, 0.009, 0.075, 1, 2, 5, 8, 4); skull(n => n[2] > 0.1 && n[1] > -0.35 && n[1] < 0.35, 5, 1, 1.07); skull(n => n[2] > 0.1 && n[1] > -0.35 && n[1] < 0.3, 6, 1, 1.07); loft([[1.678, 0.178, 0.19], [1.69, 0.182, 0.194], [1.697, 0.1, 0.112]], 14, 1, 2, 6); loft([[1.69, 0.099, 0.112], [1.79, 0.092, 0.104], [1.815, 0.07, 0.08]], 12, 1, 2, 6);
    skull(n => !(n[2] < -0.45 && Math.abs(n[0]) < 0.66 && n[1] > -0.72 && n[1] < 0.6), 7, 1, 1.12, 14, 10); loft([[1.39, 0.15, 0.12, 0, 0.005], [1.46, 0.12, 0.105, 0, 0.004], [1.56, 0.082, 0.088, 0, 0.008]], 10, 0, 1, 7);

    /* what it carries */
    box(0.225, 0.95, 0.03, 0.075, 0.21, 0.27, 0, BROWN, 21); strap([[0.19, 1.04, -0.05], [0.09, 1.16, -0.113], [-0.03, 1.32, -0.115], [-0.11, 1.44, -0.078], [-0.115, 1.475, 0], [-0.11, 1.44, 0.078], [-0.03, 1.32, 0.115], [0.09, 1.16, 0.113], [0.19, 1.04, 0.05]], 0.026, BROWN, 21);
    loft([[1.02, 0.12, 0.05, 0, 0.17], [1.08, 0.15, 0.075, 0, 0.18], [1.32, 0.145, 0.075, 0, 0.18], [1.42, 0.09, 0.045, 0, 0.165]], 8, 0, BROWN, 22); for (const s of [-1, 1]) strap([[s * 0.13, 1.08, 0.08], [s * 0.128, 1.12, -0.075], [s * 0.115, 1.3, -0.1], [s * 0.105, 1.42, -0.082], [s * 0.1, 1.468, 0], [s * 0.1, 1.42, 0.1]], 0.034, BROWN, 22);
    box(-0.236, 0.81, -0.03, 0.036, 0.215, 0.15, 4, BROWN, 23); box(-0.236, 0.81, -0.034, 0.026, 0.2, 0.152, 4, CREAM, 23); box(0.272, 0.985, -0.02, 0.022, 0.235, 0.33, 3, GREY, 24);
    ball(0.03, 1.02, 0.185, 0.17, 0.19, 0.05, 0, BROWN, 25, 10, 6); ball(-0.03, 1.25, 0.18, 0.125, 0.13, 0.05, 0, BROWN, 25, 10, 6); bar([-0.05, 1.33, 0.18], [-0.24, 1.84, 0.17], 0.05, 0.025, 0, DARK, 25); ball(0.0, 1.13, 0.236, 0.045, 0.045, 0.004, 0, DARK, 25, 8, 4); strap([[0.16, 1.02, 0.12], [0.158, 1.04, -0.052], [0.07, 1.18, -0.115], [-0.04, 1.33, -0.115], [-0.11, 1.43, -0.082], [-0.115, 1.475, 0], [-0.1, 1.4, 0.13]], 0.028, DARK, 25);
    box(0, 1.2, -0.145, 0.12, 0.08, 0.055, 0, DARK, 26); ball(0, 1.2, -0.185, 0.03, 0.03, 0.03, 0, GREY, 26, 8, 4); for (const s of [-1, 1]) strap([[s * 0.055, 1.22, -0.13], [s * 0.07, 1.36, -0.112], [s * 0.066, 1.46, -0.066], [s * 0.05, 1.49, 0.03]], 0.013, DARK, 26);
    loft([[0.07, 0.006, 0.006, 0.238], [0.2, 0.022, 0.022, 0.238], [0.62, 0.032, 0.032, 0.238], [0.7, 0.008, 0.008, 0.238], [0.93, 0.008, 0.008, 0.238]], 6, 5, 2, 27);
    bar([-0.236, 0.7, -0.03], [-0.236, 0.95, -0.06], 0.03, 0.03, 4, 11, 28); for (const [x, y, z, c] of [[0, 0, 0, ROSE], [0.045, -0.01, 0.03, GOLD], [-0.045, 0.01, 0.02, CREAM], [0.02, 0.03, -0.045, ROSE], [-0.025, -0.02, -0.04, GOLD]]) ball(-0.236 + x, 1.0 + y, -0.07 + z, 0.036, 0.032, 0.036, 4, c, 28, 6, 4);
    box(0.24, 0.63, 0, 0.1, 0.27, 0.24, 5, CREAM, 29); for (const z of [-0.06, 0.06]) bar([0.24, 0.76, z], [0.238, 0.86, z * 0.2], 0.01, 0.01, 5, BROWN, 29);
    for (const s of [-1, 1]) ball(s * 0.1, 1.63, 0.004, 0.022, 0.04, 0.036, 1, DARK, 30, 7, 5); for (let k = 0; k < 6; k++) { const a = (k / 6) * PI, b = ((k + 1) / 6) * PI, q = t => [Math.cos(t) * 0.104, 1.64 + Math.sin(t) * 0.122, 0.004]; bar(q(a), q(b), 0.012, 0.024, 1, DARK, 30); }
    loft([[1.43, 0.115, 0.1], [1.475, 0.1, 0.09], [1.52, 0.072, 0.074]], 10, 0, BROWN, 31); bar([0.05, 1.17, -0.122], [0.045, 1.46, -0.09], 0.075, 0.02, 0, BROWN, 31);
    /* a chair and a small table, for whoever sits outside a café */
    box(0, 0.445, 0.05, 0.42, 0.035, 0.42, 10, BROWN, 40); bar([-0.19, 0.44, 0.25], [-0.19, 0.9, 0.29], 0.03, 0.025, 10, DARK, 40); bar([0.19, 0.44, 0.25], [0.19, 0.9, 0.29], 0.03, 0.025, 10, DARK, 40); box(0, 0.82, 0.285, 0.4, 0.13, 0.02, 10, BROWN, 40); for (const x of [-0.18, 0.18]) for (const z of [-0.13, 0.23]) bar([x, 0, z], [x, 0.44, z], 0.028, 0.028, 10, DARK, 40);
    loft([[0.72, 0.31, 0.31, 0, -0.62], [0.745, 0.31, 0.31, 0, -0.62]], 14, 10, CREAM, 40); bar([0, 0.02, -0.62], [0, 0.72, -0.62], 0.05, 0.05, 10, DARK, 40); loft([[0, 0.2, 0.2, 0, -0.62], [0.025, 0.18, 0.18, 0, -0.62]], 10, 10, DARK, 40); loft([[0.745, 0.028, 0.028, 0.08, -0.5], [0.81, 0.036, 0.036, 0.08, -0.5]], 7, 10, 12, 40);
    /* what goes with a pose: a blanket for whoever sleeps, an open book, a plate and a glass, a laptop. They stand where the pose holds them */
    loft([[0, 0.48, 0.82, 0, -0.24], [0.14, 0.47, 0.8, 0, -0.24], [0.24, 0.38, 0.68, 0, -0.24], [0.3, 0.2, 0.42, 0, -0.24]], 16, 10, 13, 41);
    for (const s of [-1, 1]) { bar([s * 0.004, 1.3, -0.4], [s * 0.19, 1.335, -0.375], 0.012, 0.25, 0, BROWN, 42); bar([s * 0.008, 1.312, -0.4], [s * 0.18, 1.346, -0.375], 0.012, 0.235, 0, CREAM, 42); }
    loft([[0.755, 0.075, 0.075, 0, -0.44], [0.772, 0.13, 0.13, 0, -0.44]], 14, 10, CREAM, 43); ball(0, 0.775, -0.44, 0.075, 0.022, 0.06, 10, GOLD, 43, 8, 4); loft([[0.755, 0.03, 0.03, 0.2, -0.52], [0.86, 0.036, 0.036, 0.2, -0.52]], 8, 10, GREY, 43);
    box(0, 0.752, -0.42, 0.33, 0.016, 0.23, 10, GREY, 44); bar([0, 0.76, -0.535], [0, 0.965, -0.6], 0.33, 0.012, 10, DARK, 44); bar([0, 0.775, -0.531], [0, 0.955, -0.588], 0.3, 0.008, 10, 14, 44);
    /* the pets walk at its left. A dog twice, in two colours, and a cat */
    for (const [id, c, k, tail] of [[51, BROWN, 1, 1], [52, CREAM, 0.92, 1], [53, GREY, 0.52, 1.5]]) { const X = -0.62, Z = 0.12, s = (v, o) => o + v * k, y = v => v * k; ball(X, y(0.43), Z, 0.105 * k, 0.12 * k, 0.29 * k, 11, c, id, 9, 6); ball(X, y(0.6), s(-0.36, Z), 0.075 * k, 0.085 * k, 0.11 * k, 11, c, id, 8, 6); ball(X, y(0.575), s(-0.47, Z), 0.038 * k, 0.036 * k, 0.07 * k, 11, c, id, 6, 4); ball(X, y(0.585), s(-0.54, Z), 0.013, 0.011, 0.011, 11, DARK, id, 5, 3); bar([X, y(0.45), s(-0.2, Z)], [X, y(0.6), s(-0.34, Z)], 0.1 * k, 0.11 * k, 11, c, id);
      for (const e of [-1, 1]) { ball(X + e * 0.055 * k, y(k < 0.6 ? 0.69 : 0.64), s(-0.33, Z), 0.02 * k, (k < 0.6 ? 0.05 : 0.06) * k, 0.032 * k, 11, k < 0.6 ? c : DARK, id, 5, 4); ball(X + e * 0.034 * k, y(0.625), s(-0.445, Z), 0.009, 0.01, 0.007, 11, DARK, id, 5, 3); } let q = 12; for (const [e, z] of [[-1, -0.19], [1, -0.19], [-1, 0.19], [1, 0.19]]) loft([[0, 0.026 * k, 0.034 * k, X + e * 0.06 * k, s(z, Z)], [y(0.2), 0.024 * k, 0.026 * k, X + e * 0.06 * k, s(z, Z)], [y(0.44), 0.042 * k, 0.05 * k, X + e * 0.06 * k, s(z, Z)]], 6, q++, c, id); bar([X, y(0.47), s(0.26, Z)], [X, y(0.47 + 0.2 * tail), s(0.42, Z)], 0.03 * k, 0.03 * k, 16, c, id); }
    return all;
  }
  F.build = build; /* for the tests */

  /* ---- how it moves ---- */
  const MOVE = /* glsl */ `
attribute vec2 aPart; attribute vec4 iAt, iPose, iTint, iLook; varying vec3 vP, vN, vUp, vC; varying float vHow;
vec3 bend(vec3 p, float y, float a) { float c = cos(a), s = sin(a); p.y -= y; return vec3(p.x, p.y * c - p.z * s + y, p.y * s + p.z * c); }
vec3 unpack(float v) { vec3 c = vec3(floor(v / 65536.), floor(mod(v, 65536.) / 256.), mod(v, 256.)) / 255.; return pow(c, vec3(2.2)); }
float on(float id, float n) { return abs(id - n) < .5 ? 1. : 0.; }
/* iPose.z: the number of the pose, and behind the point how far it has got into it. Whoever sits keeps the feet on the floor, however high the
   seat is (iPose.x, there): the thighs slope to where the knees come to lie over them */
vec3 posed(vec3 p, bool way) { /* way: a direction, which has no place */
  float L = aPart.x, go = iPose.y, id = floor(iPose.z + .001), w = clamp((iPose.z - id) / .98, 0., 1.), seed = iLook.w, k = way ? 0. : 1.;
  float run = on(id, 4.), talk = on(id, 3.) * w, lie = on(id, 2.), lounge = on(id, 5.), read = on(id, 6.), eat = on(id, 7.), type = on(id, 8.), busy = on(id, 9.) * w, dance = on(id, 10.) * w, sit = (on(id, 1.) + lounge + read + eat + type) * w, ph = sit > 0. ? 0. : iPose.x;
  if (L > 10.5) { /* the pet: two and two legs together, and a tail */
    if (L > 11.5 && L < 15.5) { float s = abs(L - 13.5) < 1. ? -1. : 1.; p.z -= k * (L < 13.5 ? -.07 : .31); p = bend(p, k * .42, sin(ph * 1.7) * s * .5 * go); p.z += k * (L < 13.5 ? -.07 : .31); } if (L > 15.5) p.x += (p.y - k * .47) * sin(uTime * 7. + seed) * .5 * k; return p; }
  if (L > 9.5) return p;
  float side = mod(L, 2.) < .5 ? -1. : 1., hip = side * sin(ph) * go * mix(.45, .85, run), knee = go * mix(.62, 1.55, run) * max(0., side * cos(ph) + .12) + .03, sh = -hip * mix(.72, 1., run), el = .14 + go * mix(.18, 1.25, run), lean = -go * mix(.03, .15, run), nod = .05 * sin(uTime * .31 + seed), look = .4, drop = 0.; nod -= .22 * lie * w;
  if (sit > 0.) { float out1 = (lounge + read) * .42, high = iPose.x / iLook.x + .085, down = asin(clamp((high - .485 * cos(out1)) / .435, -.4, .95)), h = 1.5708 - down, lift = .5 - .5 * cos(uTime * 1.3 + seed), bite = eat * smoothstep(.55, 1., lift) * step(0., side);
    hip = mix(hip, h + side * .05, sit); knee = mix(knee, h - out1 + side * .07, sit); drop = (.92 - high) * sit;
    float s1 = on(id, 1.) * .5 + lounge * (side > 0. ? .5 : .3) + read * .62 + eat * (.55 + .45 * bite) + type * .5, e1 = on(id, 1.) * (1. + .06 * sin(uTime * .9 + seed)) + lounge * (side > 0. ? .95 : .5) + read * (1.5 + .03 * sin(uTime * .5 + seed)) + eat * (1.05 + 1.05 * bite) + type * (1.05 + .05 * sin(uTime * 9. + side * 1.7 + seed));
    sh = mix(sh, s1, sit); el = mix(el, e1, sit); lean = mix(lean, on(id, 1.) * .04 + lounge * .34 + read * .26 - eat * .07 - type * .05, sit); nod += sit * (lounge * -.24 - read * .5 - eat * .16 - type * .24); look = mix(.4, .4 * on(id, 1.) + .16 * lounge + .07 * read + .15 * eat + .08 * type, sit); }
  if (side > 0.) { sh = mix(sh, .42 + .16 * sin(uTime * 1.9 + seed), talk); el = mix(el, 1.45 + .3 * sin(uTime * 2.7 + seed * 2.), talk); }
  if (busy > 0.) { float s = side > 0. ? 1. : .35; sh = mix(sh, .5 + .13 * s * sin(uTime * 2.1 + seed), busy); el = mix(el, .95 + .2 * s * sin(uTime * 2.1 + seed + 1.1), busy); nod -= .3 * busy; look = mix(look, .12, busy); }
  if (dance > 0.) { float t = uTime * 3.4 + seed; sh = mix(sh, .75 + .5 * sin(t + side), dance); el = mix(el, 1.35 + .4 * sin(t * .5 + side * 2.), dance); hip = mix(hip, .16 * sin(t + side * 1.57), dance); knee = mix(knee, .2 + .18 * sin(t * 2. + side), dance); p.x += k * p.y * .035 * sin(t) * dance; p.y -= k * .02 * dance * (1. + sin(t * 2.)); }
  if (L > 7.5) { p = bend(p, k * .485, -knee); p = bend(p, k * .92, hip); } else if (L > 5.5) p = bend(p, k * .92, hip);
  else { if (L > 3.5) p = bend(p, k * 1.13, el); if (L > 1.5) p = bend(p, k * 1.41, sh); if (L > .5 && L < 1.5) { float a = sin(uTime * .43 + seed) * look * (1. - go) * (1. - lie), c = cos(a), s = sin(a); p.xz = mat2(c, s, -s, c) * p.xz; p = bend(p, k * 1.5, nod); }
    p = bend(p, k * .92, lean); }
  p.y += k * (-.022 * go * abs(sin(ph)) - drop + run * go * .05 * abs(cos(ph)));
  if (lie > .5) { if (L > 7.5 && p.y < k * .14) p.z *= 1. - .75 * w; /* its toes lie down too */ float a = w * 1.5708, c = cos(a), s = sin(a); p = vec3(p.x, p.y * c - p.z * s + k * .13 * s, p.y * s + p.z * c - k * .9 * s); } return p; }
vec3 turned(vec3 p) { float a = iAt.w, c = cos(a), s = sin(a); return vec3(p.x * c - p.z * s, p.y, p.x * s + p.z * c); }
vec3 spot() { vec3 q = posed(position, false); if (aPart.x < 9.5) { q *= iLook.x; q.xz *= iLook.y; } return iAt.xyz + turned(q * iPose.w); }
`;
  /* iPose: how far through its step (or how high it sits), how much it walks, its pose, and its size (1, and less while it fades in). iLook: its height,
     its breadth, whether it is inside a house, and a number that keeps it from nodding in time with the others */
  /* the light and the haze on whatever is alive: shared with the animals (js/fauna.js) */
  F.AIR = 'varying vec3 vTr, vIn, vAmb, vSol; varying float vNit;\n' + /* glsl */ `
void air(vec3 p) { vec3 d = p - uCam; float len = length(d); d /= max(len, .001); float hp = max(length(p - uEarth) - RE, 0.), mu = dot(normalize(p - uEarth), uSun); vTr = exp(-(uHaze * density(uAlt, hp, 1100.) + vec3(5.8, 13.5, 33.1) * 1e-6 * density(uAlt, hp, 8000.)) * len); vAmb = ambientAt(mu); vSol = 3.1 * uDirect * sunTint(mu); vNit = smoothstep(.02, -.1, mu); vIn = skyAt(normalize(vec3(d.x, tan(uDip) * length(d.xz) + .02, d.z))) * uHazeTint * (1. - vTr); }
`;
  F.LIGHT = 'varying vec3 vTr, vIn, vAmb, vSol; varying float vNit;\n' + /* glsl */ `
vec3 lit(vec3 c, vec3 p, vec3 n, vec3 up) { vec3 v = normalize(uCam - p); if (!gl_FrontFacing) n = -n; float sh = shade(p, n); vec3 l = vAmb * (.75 + .25 * dot(n, up)) + vSol * max(dot(n, uSun) * .86 + .14, 0.) * mix(1., sh, uShSun); l += uMoonI * max(dot(n, uMoon), 0.) * mix(sh, 1., uShSun);
  return tone((c * l + c * l * .22 * pow(1. - max(dot(n, v), 0.), 3.) + lamp(c * .075 * vNit)) * vTr + vIn); }
`;
  const mat = () => OW.gfx.material({
    vs: F.AIR + MOVE + /* glsl */ `
vec3 tint(float s) { if (s < .5) return unpack(iTint.x); if (s < 1.5) return unpack(iTint.y); if (s < 2.5) return unpack(iTint.z); if (s < 3.5) return unpack(iTint.w); if (s < 4.5) return vec3(.028, .022, .018); if (s < 5.5) return vec3(.185, .092, .042); if (s < 6.5) return vec3(.66, .6, .49); if (s < 7.5) return vec3(.018, .017, .018); if (s < 8.5) return vec3(.55, .07, .12); if (s < 9.5) return vec3(.75, .45, .05); if (s < 10.5) return vec3(.2, .205, .215); if (s < 11.5) return vec3(.07, .16, .05); return s < 12.5 ? vec3(.8, .78, .72) : s < 13.5 ? vec3(.2, .24, .3) : vec3(.5, .62, .75); }
void main() { vP = spot(); vN = turned(posed(normal, true)); vUp = normalize(vP - uEarth); vC = tint(aPart.y); vHow = iLook.z; air(vP); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,
    fs: F.LIGHT + 'varying vec3 vP, vN, vUp, vC; varying float vHow;\n' + /* glsl */ `
void main() { vec3 up = normalize(vUp), n = normalize(vN);
  if (vHow > .5) { /* inside a house: the same lamp light as its walls (js/indoor.js) */ if (!gl_FrontFacing) n = -n; float f = dot(n, up), k = .62 + .3 * f + .16 * abs(dot(n, normalize(vec3(.42, 0., .91)))); gl_FragColor = vec4(tone(lamp(vC * k * 1.05)), 1.); return; }
  gl_FragColor = vec4(lit(vC, vP, n, up), 1.); }`, side: T.DoubleSide });
  /* its shadow: the one kept for houses and trees is drawn anew only once in a while and would lag behind whoever walks.
     So each has a soft one of its own on the ground: a dark spot at the feet, and in the sun a long one away from it */
  const under = () => OW.gfx.material({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8,
    vs: /* glsl */ `attribute vec4 iAt, iPose, iLook; varying vec2 vQ; varying vec3 vP; varying float vA, vFar; void main(){ float el = max(uSun.y, .16), far = iLook.z > .5 ? 0. : clamp(1.6 * length(uSun.xz) / el, 0., 4.2) * uDirect; vec2 d = -normalize(uSun.xz + vec2(1e-4, 0.)), s = vec2(-d.y, d.x); float w = .34; vec2 q = d * mix(-.34, .3 + far, position.y + .5) + s * position.x * 2. * w; vQ = vec2(position.x * 2., mix(-.34, .3 + far, position.y + .5)); vFar = far; vA = (iLook.z > .5 ? .5 : 1.) * iPose.w * (iPose.z > 1.99 && iPose.z < 2.99 ? 0. : 1.); vP = iAt.xyz + vec3(q.x, .035, q.y); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,
    fs: /* glsl */ `varying vec2 vQ; varying vec3 vP; varying float vA, vFar; void main(){ float foot = smoothstep(1., .1, length(vec2(vQ.x, vQ.y / .34))) * .42, sun = uSun.y > .03 ? shade(vP, vec3(0., 1., 0.)) * uDirect * uShSun : 0., body = smoothstep(1., .35, abs(vQ.x) * mix(1.5, 1.15, clamp(vQ.y / max(vFar, .1), 0., 1.))) * smoothstep(-.1, .1, vQ.y) * smoothstep(vFar + .3, vFar * .82, vQ.y) * .5 * sun; float a = max(foot, body) * vA * smoothstep(220., 90., distance(vP, uCam)); if (a < .01) discard; gl_FragColor = vec4(0., 0., 0., a); }` });

  const pack = (() => { const m = new Map(); return h => { let v = m.get(h); if (v === undefined) m.set(h, (v = parseInt(String(h).slice(1), 16) || 0)); return v; }; })(), idOf = (l, v) => (l.find(q => q[0] === v) || l[0])[2], POSE = (F.POSES = { stand: 0, sit: 1, lie: 2, talk: 3, run: 4, lounge: 5, read: 6, eat: 7, type: 8, busy: 9, dance: 10 }), SITS = /^(?:sit|lounge|read|eat|type)$/, THING = { blanket: 41, book: 42, plate: 43, laptop: 44 };
  F.crowd = most => {
    if (!heaps) { heaps = new Map(); for (const [id, h] of build()) heaps.set(id, [new T.BufferAttribute(new Float32Array(h.P), 3), new T.BufferAttribute(new Float32Array(h.N), 3), new T.BufferAttribute(new Float32Array(h.A), 2), new T.BufferAttribute(new Uint16Array(h.ix), 1)]); heaps.set(-1, [new T.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3), null, null, new T.BufferAttribute(new Uint16Array([0, 1, 2, 0, 2, 3]), 1)]); }
    const m1 = mat(), m2 = under(), parts = new Map(); m2.side = T.DoubleSide;
    const part = id => { let p = parts.get(id); if (p) return p; const h = heaps.get(id), g = new T.InstancedBufferGeometry(), a = {}; g.setAttribute('position', h[0]); if (h[1]) { g.setAttribute('normal', h[1]); g.setAttribute('aPart', h[2]); } g.setIndex(h[3]); for (const k of ['iAt', 'iPose', 'iTint', 'iLook']) { if (id < 0 && k === 'iTint') continue; const b = (a[k] = new T.InstancedBufferAttribute(new Float32Array(most * 4), 4)); b.setUsage(T.DynamicDrawUsage); g.setAttribute(k, b); }
      const mesh = new T.Mesh(g, id < 0 ? m2 : m1); mesh.frustumCulled = false; mesh.visible = false; if (id < 0) mesh.renderOrder = 2; OW.view.scene.add(mesh); parts.set(id, (p = { g, a, mesh, n: 0 })); return p; };
    const add = (id, q) => { const p = part(id), o = p.n * 4, l = q.look, A = p.a; if (p.n >= most) return; p.n++; A.iAt.array.set([q.x, q.y, q.z, (q.head * PI) / 180], o); const no = POSE[q.pose] || 0; A.iPose.array.set([SITS.test(q.pose) ? q.sit ?? 0.46 : ((q.step || 0) * 2 * PI / 1.45) % (2 * PI), q.go || 0, no + (no ? 0.98 * (q.into ?? 1) : 0), Math.min(1, Math.max(0.02, q.size ?? 1))], o); if (A.iTint) A.iTint.array.set([pack(l.skin), pack(l.hair), pack(l.coat), pack(l.legs)], o); A.iLook.array.set([l.tall, l.wide, q.in ? 1 : 0, q.seed || 0], o); };
    return { most, put(list) { for (const p of parts.values()) p.n = 0;
        for (const q of list.slice(0, most)) { const l = q.look, cut = idOf(F.HAIR, l.cut), carry = q.pose === 'lie' ? 0 : idOf(F.CARRY, l.carry), pet = q.pet ? idOf(F.PETS, l.pet) : 0; add(0, q); add(-1, q); if (cut) add(cut, q); if (carry) add(carry, q); if (pet) add(pet, q); if (q.seat) add(40, q); if (THING[q.thing]) add(THING[q.thing], q); }
        for (const p of parts.values()) { p.g.instanceCount = p.n; p.mesh.visible = p.n > 0; if (p.n) for (const k in p.a) p.a[k].needsUpdate = true; } },
      off() { for (const p of parts.values()) { OW.view.scene.remove(p.mesh); for (const k of ['position', 'normal', 'aPart']) if (p.g.attributes[k]) p.g.deleteAttribute(k); p.g.setIndex(null); p.g.dispose(); } parts.clear(); m1.dispose(); m2.dispose(); } };
  };
})();
