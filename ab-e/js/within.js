/* Open World: a sense of space inside a home.

   Whoever lives in a room knows where its walls are, goes round the table and through the door, and sits on a sofa with the
   back to its backrest. This file knows how: it finds a place for furniture in a room of any shape, as somebody has mapped
   it, and it finds the way from one piece to the next.

   Everything here is in metres from the front door, x to the east and z to the south, as js/furnish.js keeps its pieces. It needs
   neither the page nor the world, so tests/static can walk through it.

   OW.within.fit(areas, o)    furniture for rooms of any shape: areas: [{ uses, poly: [[x, z] ...], gaps: [[x1, z1, x2, z2] ...] }],
                              uses out of living, kitchen, bed, bath, desk; o: { likes, desk, books, picks, tv, piano }
                              gives pieces as js/furnish.js keeps them
   OW.within.nav(o)           the floor one can walk on: { walls: [[x1, z1, x2, z2] ...], blocks: [pieces], open(x, z), box, door, mine } gives
                              { path(a, b), near(p), free(x, z), on(x, z), see(a, b), vantage(at, head) }. mine: the outlines of the rooms
                              one lives in, where they are only a part of the house; on: free, and one can get there from them
   OW.within.walls(house, to) the walls of a home whose rooms are plain rectangles, with its doors left open
   OW.within.uses(rooms)      which of some mapped rooms serves for what                                                       */
(function () {
  'use strict';
  const OW = window.OW, W = (OW.within = {}), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), RAD = Math.PI / 180, r2 = v => Math.round(v * 100) / 100;
  const inPoly = (W.inPoly = (r, x, z) => { let h = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z !== r[j][1] > z && x < ((r[j][0] - r[i][0]) * (z - r[i][1])) / (r[j][1] - r[i][1]) + r[i][0]) h = !h; return h; });
  const areaOf = (W.area = r => { let a = 0; for (let i = 0, j = r.length - 1; i < r.length; j = i++) a += r[j][0] * r[i][1] - r[i][0] * r[j][1]; return Math.abs(a) / 2; });
  const nearest = (ax, az, bx, bz, x, z) => { const ex = bx - ax, ez = bz - az, l = ex * ex + ez * ez, t = l > 0 ? clamp(((x - ax) * ex + (z - az) * ez) / l, 0, 1) : 0; return Math.hypot(x - ax - ex * t, z - az - ez * t); };

  /* ---- a block that lies at an angle: its middle, half its width along (ux, uz), half its depth across ---- */
  const block = (x, z, w, d, ux, uz) => ({ x, z, w: w / 2, d: d / 2, ux, uz }), corners = b => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => [b.x + i * b.w * b.ux - j * b.d * b.uz, b.z + i * b.w * b.uz + j * b.d * b.ux]);
  const apart = (a, b, skin) => { const dx = b.x - a.x, dz = b.z - a.z; for (const [px, pz] of [[a.ux, a.uz], [-a.uz, a.ux], [b.ux, b.uz], [-b.uz, b.ux]]) { const r = q => q.w * Math.abs(q.ux * px + q.uz * pz) + q.d * Math.abs(-q.uz * px + q.ux * pz); if (Math.abs(dx * px + dz * pz) >= r(a) + r(b) + skin - 1e-6) return true; } return false; };
  const blockOf = (p, K, more = 0) => { const a = p[4] * RAD, [, w, d] = K[p[0]]; return block(p[1], p[2], w + more, d + more, Math.cos(a), Math.sin(a)); };
  W.blockOf = blockOf; W.corners = corners; W.apart = apart;

  /* ================================================================ furniture for a room of any shape ================================================================ */
  W.fit = (areas, o) => {
    const K = OW.furnish.KINDS, set = [], likes = (o.likes || []).join(' ').toLowerCase(), cloth = (o.picks || {}).cloth;
    /* a piece whose front looks along (nx, nz) */
    const put = (k, x, z, nx, nz, c) => { const p = [k, r2(x), r2(z), 0, Math.round(Math.atan2(-nx, nz) / RAD + 720) % 360]; if (c) p.push(c); set.push(p); return p; };
    for (const { uses, poly, gaps } of areas) {
      const taken = [], area = areaOf(poly), sides = [], use = u => uses.includes(u); let turn = 0; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) turn += poly[j][0] * poly[i][1] - poly[i][0] * poly[j][1];
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [ax, az] = poly[j], ex = poly[i][0] - ax, ez = poly[i][1] - az, len = Math.hypot(ex, ez); if (len < 0.4) continue; const s = turn > 0 ? 1 : -1; sides.push({ ax, az, ux: ex / len, uz: ez / len, nx: (-ez / len) * s, nz: (ex / len) * s, len }); }
      for (const [x1, z1, x2, z2] of gaps || []) { const l = Math.hypot(x2 - x1, z2 - z1) || 1; taken.push(block((x1 + x2) / 2, (z1 + z2) / 2, l + 0.24, 2.1, (x2 - x1) / l, (z2 - z1) / l)); }
      /* in a hall one does not live along all its walls: one corner is enough, the one that lies furthest from its doors */
      let home = null; if (area > 75) { let most = -1; for (const [x, z] of poly) { const d = Math.min(60, ...(gaps || []).map(g => nearest(...g, x, z))); if (d > most) { most = d; home = [x, z]; } } } const R = 8.5;
      const inside = b => { const c = corners(b); for (let i = 0; i < 4; i++) { const q = c[(i + 1) % 4]; if (!inPoly(poly, b.x + (c[i][0] - b.x) * 0.985, b.z + (c[i][1] - b.z) * 0.985) || !inPoly(poly, b.x + ((c[i][0] + q[0]) / 2 - b.x) * 0.985, b.z + ((c[i][1] + q[1]) / 2 - b.z) * 0.985)) return false; } for (const [x, z] of poly) { const dx = x - b.x, dz = z - b.z; if (Math.abs(dx * b.ux + dz * b.uz) < b.w - 0.02 && Math.abs(-dx * b.uz + dz * b.ux) < b.d - 0.02) return false; } return true; };
      const fits = (b, skin = 0.03) => inside(b) && !taken.some(q => !apart(b, q, skin));
      /* one piece with its back to a wall. corner: rather in a corner than in the middle of the wall; free: how much floor stays open before it; like: what else speaks for a spot */
      const against = (k, { corner = false, free = 0, c, like, skin } = {}) => { const [, w, d] = K[k]; let best = null; for (const a of sides) { if (a.len < w) continue; const n = Math.max(1, Math.ceil((a.len - w) / 0.16)); for (let i = 0; i <= n; i++) { const s = w / 2 + ((a.len - w) * i) / n, x = a.ax + a.ux * s + a.nx * (d / 2 + 0.07), z = a.az + a.uz * s + a.nz * (d / 2 + 0.07), far = home ? Math.hypot(x - home[0], z - home[1]) : 0; if (far > R) continue; const end = Math.min(s - w / 2, a.len - w / 2 - s), v = (corner ? -end * 0.6 : -Math.abs(s - a.len / 2) * 0.5) + Math.min(6, a.len) * (corner ? 0.05 : 0.25) - far * 0.12 + (like ? like(x, z, a) : 0); if (best && v <= best.v) continue; const b = block(x, z, w, d, a.ux, a.uz); if (!fits(b, skin)) continue; if (free && !fits(block(x + a.nx * (d + free) / 2, z + a.nz * (d + free) / 2, w * 0.9, free, a.ux, a.uz), 0)) continue; best = { v, x, z, a, b }; } }
        if (!best) return null; taken.push(best.b); put(k, best.x, best.z, best.a.nx, best.a.nz, c); return { x: best.x, z: best.z, nx: best.a.nx, nz: best.a.nz, d }; };
      const stand = (k, x, z, nx, nz, c, skin = 0.04) => { const [, w, d] = K[k], b = block(x, z, w, d, -nz, nx); if (!fits(b, skin)) return false; taken.push(b); put(k, x, z, nx, nz, c); return true; };
      const seat = (p, off) => { const x = p.x + p.nx * off, z = p.z + p.nz * off; put('chair', x, z, -p.nx, -p.nz); taken.push(block(x, z, 0.45, 0.5, -p.nz, p.nx)); };
      const quiet = (x, z) => 0.16 * Math.min(6, ...(gaps || []).map(g => nearest(...g, x, z))); /* away from the doors */
      if (use('bath')) { against('shower', { corner: true }); against('basin', { free: 0.45 }) || against('basin'); against('toilet', { free: 0.35 }); against('washer', { corner: true }); }
      if (use('bed')) { (area > 11 && against('bed2', { free: 0.45, corner: area > 30, c: cloth, like: quiet })) || against('bed1', { corner: true, free: 0.3, c: cloth, like: quiet }) || against('bed1', { corner: true, c: cloth }); if (area > 8) against('wardrobe', { corner: true, free: 0.6 }); }
      if (use('kitchen')) { const unit = (area > 9 && against('cupboards', { corner: true, free: 0.8 })) || against('kitchen', { corner: true, free: 0.7 }); if (unit) against('fridge', { corner: true, like: (x, z) => -Math.hypot(x - unit.x, z - unit.z) }); }
      if (use('living')) {
        const sofa = (area > 11 && against('sofa', { free: 1.6, c: cloth, like: quiet })) || against('armchair', { free: 1, c: cloth }) || against('armchair', { corner: true, c: cloth });
        if (sofa) { stand('coffee', sofa.x + sofa.nx * 1.06, sofa.z + sofa.nz * 1.06, sofa.nx, sofa.nz); { const x = sofa.x + sofa.nx * 1.15, z = sofa.z + sofa.nz * 1.15; if (inside(block(x, z, K.rug[2], K.rug[1], -sofa.nz, sofa.nx))) put('rug', x, z, -sofa.nz, sofa.nx, (o.picks || {}).rug); }
          /* a television stands where the sofa looks: at the wall across, or before the sofa where that wall is far */
          if (o.tv) { let t = 1; while (t < 7 && inPoly(poly, sofa.x + sofa.nx * t, sofa.z + sofa.nz * t)) t += 0.05; const dist = t < 5.4 ? t - K.tv[2] / 2 - 0.08 : 3.4; for (const e of [dist, dist - 0.25, dist - 0.5, dist - 0.9]) if (e > 1.9 && stand('tv', sofa.x + sofa.nx * e, sofa.z + sofa.nz * e, -sofa.nx, -sofa.nz)) break; } }
        if (o.piano) { const p = against('piano', { free: 0.9 }); if (p) seat(p, 0.68); }
        for (let i = 0; i < clamp(Math.ceil((o.books || 0) / 22), 1, area > 24 ? 3 : 2); i++) against('shelf', { corner: i > 0 });
      }
      if (use('desk')) { const p = against('desk', { free: 0.8 }) || against('desk'); if (p) seat(p, 0.62); }
      if (use('living') || (use('kitchen') && area > 10)) { /* a table to eat at, where most floor is left */
        const small = area < 24 || !use('living'), k = small ? 'round' : 'table', [, w, d] = K[k], main = sides.slice().sort((p, q) => q.len - p.len)[0]; let best = null; if (main && !set.some(p => p[0] === 'round' || p[0] === 'table')) { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [x, z] of poly) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } if (home) { x0 = Math.max(x0, home[0] - R); x1 = Math.min(x1, home[0] + R); z0 = Math.max(z0, home[1] - R); z1 = Math.min(z1, home[1] + R); }
          for (let x = x0 + 0.6; x < x1; x += 0.3) for (let z = z0 + 0.6; z < z1; z += 0.3) { const b = block(x, z, w + 0.7, d + 1.3, main.ux, main.uz); if (!fits(b, 0)) continue; const v = -(home ? Math.hypot(x - home[0], z - home[1]) * 0.3 : 0) - 0.02 * Math.min(...taken.map(q => Math.hypot(q.x - x, q.z - z))); if (!best || v > best.v) best = { v, x, z, b }; }
          if (best) { taken.push(best.b); const nx = -main.uz, nz = main.ux, sit = (u, v) => { const s = v > 0 ? 1 : -1; put('chair', best.x + main.ux * u + nx * v, best.z + main.uz * u + nz * v, -nx * s, -nz * s); }; put(k, best.x, best.z, nx, nz); const e = d / 2 + 0.2; if (small) { sit(0, e); sit(0, -e); } else { for (const u of [-0.42, 0.42]) { sit(u, e); sit(u, -e); } } } else { const t = against('round', { free: 0.7 }); if (t) seat(t, 0.82); } } } /* no room to walk round it: against the wall then, with one chair */
      if (uses.some(u => u !== 'bath')) { against('lamp', { corner: true }); if (use('living')) { against('plant', { corner: true }); if (/plant|garden|nature|botan|flower|jungle|green/.test(likes)) against('plant', { corner: true }); } }
    }
    return set.slice(0, 120); };

  /* ---- which of the rooms of a mapped house serves for what ----
     rooms: [{ id, kind, name, what, stairs, poly, gate (metres from the way in) }]. What a room is called goes first: a kitchen is a kitchen. Else it lives in
     the largest one near the door that is no larger than one needs, and sleeps in the next. Gives [{ id, uses }], or null where nothing is fit to live in */
  const CALLED = { bath: /\bwc\b|toilet|záchod|koupeln|bath|umýv|shower|sprch|restroom|lavator|toalet/i, kitchen: /kuch|kitchen|küche|cuisin|cucina|cocina|keuken|pantry|tea ?room/i, desk: /office|kancel|study|büro|pracovn|studovn|bureau/i, bed: /bed ?room|ložnic|schlafz|dormit|nurser|chambre/i, living: /living|obýv|lounge|salon|\bhall\b|\bsál\b|síň|wohnz|parlou?r|saal/i }, NOT = /lift|elevator|výtah|aufzug|shaft|šacht|schod|stair|technic|server|storage|sklad|strojovn|cloak|šatna|locker|garage|parking|platform/i;
  W.uses = rooms => {
    const l = rooms.map(r => ({ ...r, size: areaOf(r.poly), word: `${r.name || ''} ${r.what || ''}` })).filter(r => !r.stairs && r.size > 1.6 && !NOT.test(r.word)); for (const r of l) r.is = Object.keys(CALLED).find(k => CALLED[k].test(r.word)) || ''; const livable = l.filter(r => r.is !== 'bath' && r.kind !== 'corridor' && r.size >= 7); if (!livable.length) return null;
    const worth = r => (r.is === 'living' ? 3 : 0) - (r.is === 'kitchen' ? 4 : r.is === 'desk' || r.is === 'bed' ? 1.5 : 0) + (r.size < 12 ? -2 : r.size < 90 ? 1 : 0) + (r.kind === 'area' ? -1 : 0) - Math.min(6, r.gate / 12), main = livable.slice().sort((a, b) => worth(b) - worth(a) || b.size - a.size || (a.id < b.id ? -1 : 1))[0], got = new Map([[main.id, ['living']]]), mid = r => { let x = 0, z = 0; for (const p of r.poly) { x += p[0]; z += p[1]; } return [x / r.poly.length, z / r.poly.length]; }, c = mid(main), off = r => Math.hypot(mid(r)[0] - c[0], mid(r)[1] - c[1]);
    const take = (u, test, far = 40) => { const r = l.filter(q => q.id !== main.id && !got.has(q.id) && test(q) && off(q) < far).sort((a, b) => off(a) - off(b) || (a.id < b.id ? -1 : 1))[0]; if (r) got.set(r.id, [u]); return !!r; };
    const own = l.length <= 14; /* in a house of many rooms one is a guest: only what lies near is taken, and only what is called so */
    if (!take('bed', r => r.is === 'bed') && !(own && take('bed', r => !r.is && r.kind === 'room' && r.size >= 7 && r.size < 70, 30))) got.get(main.id).push('bed'); if (!take('kitchen', r => r.is === 'kitchen' && r.size > 3)) got.get(main.id).push('kitchen'); take('bath', r => r.is === 'bath' && r.size < 40); if (!take('desk', r => r.is === 'desk' && r.size > 6)) got.get(main.id).push('desk');
    return [...got].map(([id, uses]) => ({ id, uses })); };

  /* ---- the walls of a home of plain rectangles, each door left open. to(x, z) turns the measure of its rooms into metres east and south ---- */
  W.walls = (h, to) => { const out = []; for (const [, x0, z0, x1, z1] of h.rooms) for (const [ax, az, bx, bz] of [[x0, z0, x1, z0], [x0, z1, x1, z1], [x0, z0, x0, z1], [x1, z0, x1, z1]]) { const lie = az === bz, a = lie ? ax : az, b = lie ? bx : bz, cuts = h.doors.filter(([x, z]) => (lie ? Math.abs(z - az) < 0.3 && x > ax - 0.1 && x < bx + 0.1 : Math.abs(x - ax) < 0.3 && z > az - 0.1 && z < bz + 0.1)).map(([x, z, w]) => [(lie ? x : z) - w / 2, (lie ? x : z) + w / 2]).sort((p, q) => p[0] - q[0]); let s = a; const put = (p, q) => { if (q - p > 0.03) out.push([...(lie ? to(p, az) : to(ax, p)), ...(lie ? to(q, az) : to(ax, q))]); }; for (const [p, q] of cuts) { put(s, p); s = Math.max(s, q); } put(s, b); } return out; };

  /* ================================================================ getting about ================================================================
     The floor is laid out in small squares. A wall is closed to a body's width; furniture is gone round, and only where a room is so full that there is no way
     round does one squeeze past it */
  const BODY = 0.21, FLAT = /^(?:rug)$/;
  W.nav = ({ walls, blocks = [], open, box, door = [0, 0], mine = null }) => {
    const K = OW.furnish.KINDS, [x0, z0, x1, z1] = box, cell = Math.max(0.13, Math.sqrt(((x1 - x0) * (z1 - z0)) / 160000)), w = Math.max(2, Math.ceil((x1 - x0) / cell)), h = Math.max(2, Math.ceil((z1 - z0) / cell)), g = new Uint8Array(w * h), eye = new Uint8Array(w * h); // 0 shut, 1 free, 2 something stands there. eye: 1 a wall one cannot look through, 2 something as tall as oneself
    const X = i => x0 + (i + 0.5) * cell, Z = j => z0 + (j + 0.5) * cell, I = x => clamp(Math.floor((x - x0) / cell), 0, w - 1), J = z => clamp(Math.floor((z - z0) / cell), 0, h - 1);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (open(X(i), Z(j))) g[j * w + i] = 1;
    for (const p of blocks) { if (!K[p[0]] || FLAT.test(p[0]) || K[p[0]][3] < 0.1) continue; const b = blockOf(p, K, p[0] === 'chair' ? 0.18 : 0.32), r = Math.hypot(b.w, b.d); for (let j = J(b.z - r); j <= J(b.z + r); j++) for (let i = I(b.x - r); i <= I(b.x + r); i++) { const dx = X(i) - b.x, dz = Z(j) - b.z; if (g[j * w + i] && Math.abs(dx * b.ux + dz * b.uz) < b.w && Math.abs(-dx * b.uz + dz * b.ux) < b.d) g[j * w + i] = 2; } }
    for (const p of blocks) if (K[p[0]] && K[p[0]][3] > 1.15) { const b = blockOf(p, K, 0.1), r = Math.hypot(b.w, b.d); for (let j = J(b.z - r); j <= J(b.z + r); j++) for (let i = I(b.x - r); i <= I(b.x + r); i++) { const dx = X(i) - b.x, dz = Z(j) - b.z; if (Math.abs(dx * b.ux + dz * b.uz) < b.w && Math.abs(-dx * b.uz + dz * b.ux) < b.d) eye[j * w + i] = 2; } }
    for (const [ax, az, bx, bz] of walls) { const r = BODY; if (Math.max(ax, bx) < x0 - r || Math.min(ax, bx) > x1 + r || Math.max(az, bz) < z0 - r || Math.min(az, bz) > z1 + r) continue; for (let j = J(Math.min(az, bz) - r); j <= J(Math.max(az, bz) + r); j++) for (let i = I(Math.min(ax, bx) - r); i <= I(Math.max(ax, bx) + r); i++) { const d = nearest(ax, az, bx, bz, X(i), Z(j)); if (d < r) g[j * w + i] = 0; if (d < cell * 0.75) eye[j * w + i] = 1; } }
    /* what hangs together with the rooms one lives in. Without those: with the door, or else the largest piece of floor there is */
    const part = new Uint8Array(w * h); { const flood = (s, n) => { const q = [s]; part[s] = n; let k = 0; while (k < q.length) { const c = q[k++], x = c % w, y = (c / w) | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const u = x + a, v = y + b, e = v * w + u; if (u >= 0 && v >= 0 && u < w && v < h && g[e] === 1 && !part[e]) { part[e] = n; q.push(e); } } } return q.length; }; let best = 0, most = 0, n = 0; if (mine) { const own = [0]; for (let i = 0; i < g.length; i++) if (g[i] === 1 && (!part[i] ? n < 250 : true)) { const x = X(i % w), z = Z((i / w) | 0); if (!mine.some(r => inPoly(r, x, z))) continue; if (!part[i]) { flood(i, ++n); own.push(0); } own[part[i]]++; } for (let k = 1; k <= n; k++) if (own[k] > most) { most = own[k]; best = k; } } if (!best) { const near0 = (() => { let b = -1, bd = 2.2; for (let i = 0; i < g.length; i++) if (g[i] === 1) { const d = Math.hypot(X(i % w) - door[0], Z((i / w) | 0) - door[1]); if (d < bd) { bd = d; b = i; } } return b; })(); if (near0 >= 0) { best = ++n; most = flood(near0, n); } for (let i = 0; i < g.length && n < 250; i++) if (g[i] === 1 && !part[i]) { const c = flood(i, ++n); if (c > most * 4) { best = n; most = c; } } } for (let i = 0; i < part.length; i++) part[i] = part[i] === best && best ? 1 : 0; }
    const N = { cell, w, h, g, part, X, Z };
    N.free = (x, z) => x >= x0 && x < x1 && z >= z0 && z < z1 && g[J(z) * w + I(x)] === 1;
    N.on = (x, z) => x >= x0 && x < x1 && z >= z0 && z < z1 && part[J(z) * w + I(x)] === 1;
    N.floor = (x, z) => x >= x0 && x < x1 && z >= z0 && z < z1 && g[J(z) * w + I(x)] > 0;
    /* the free spot nearest to one, on floor one can get to; rather on the side of (nx, nz), if that is given */
    N.near = ([x, z], [nx, nz] = [0, 0], reach = 2.5) => { let best = null, bd = 1e9; const r = Math.ceil(reach / cell), ci = I(x), cj = J(z); for (let j = Math.max(0, cj - r); j <= Math.min(h - 1, cj + r); j++) for (let i = Math.max(0, ci - r); i <= Math.min(w - 1, ci + r); i++) if (part[j * w + i]) { const dx = X(i) - x, dz = Z(j) - z, l = Math.hypot(dx, dz), d = l - 0.35 * (dx * nx + dz * nz); if (d < bd) { bd = d; best = [X(i), Z(j)]; } } return best || (reach < 20 ? N.near([x, z], [nx, nz], reach * 3) : [x, z]); };
    /* can one look, or walk, straight from a to b? */
    N.see = (a, b, tall = false) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / (cell * 0.6)); for (let k = 0; k <= n; k++) { const x = a[0] + ((b[0] - a[0]) * k) / (n || 1), z = a[1] + ((b[1] - a[1]) * k) / (n || 1); if (x < x0 || x >= x1 || z < z0 || z >= z1) return false; const e = eye[J(z) * w + I(x)]; if (e === 1 || (tall && e && k > 2 && k < n - 2)) return false; } return true; };
    const straight = (a, b, most) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / (cell * 0.5)); for (let k = 0; k <= n; k++) { const v = g[J(a[1] + ((b[1] - a[1]) * k) / (n || 1)) * w + I(a[0] + ((b[0] - a[0]) * k) / (n || 1))]; if (!v || v > most) return false; } return true; };
    N.path = (a, b) => {
      const s = J(a[1]) * w + I(a[0]), goal = J(b[1]) * w + I(b[0]); if (s === goal) return [a, b]; if (straight(a, b, 1)) return [a, b]; const best = new Float32Array(w * h).fill(1e9), from = new Int32Array(w * h).fill(-1), done = new Uint8Array(w * h), heap = [], key = [], gx = goal % w, gy = (goal / w) | 0, guess = i => { const dx = Math.abs((i % w) - gx), dy = Math.abs(((i / w) | 0) - gy); return Math.max(dx, dy) + 0.414 * Math.min(dx, dy); };
      const push = (i, f) => { let q = heap.length; heap.push(i); key.push(f); while (q) { const p = (q - 1) >> 1; if (key[p] <= f) break; heap[q] = heap[p]; key[q] = key[p]; q = p; } heap[q] = i; key[q] = f; }, pop = () => { const top = heap[0], i = heap.pop(), f = key.pop(), l = heap.length; if (l) { let q = 0; for (;;) { let c = q * 2 + 1; if (c >= l) break; if (c + 1 < l && key[c + 1] < key[c]) c++; if (key[c] >= f) break; heap[q] = heap[c]; key[q] = key[c]; q = c; } heap[q] = i; key[q] = f; } return top; };
      const price = i => (g[i] === 1 ? 1 : g[i] === 2 ? 14 : i === s || i === goal ? 14 : 0); best[s] = 0; push(s, guess(s)); let found = false;
      while (heap.length) { const i = pop(); if (done[i]) continue; done[i] = 1; if (i === goal) { found = true; break; } const x = i % w, y = (i / w) | 0; for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { if (!p && !q) continue; const u = x + p, v = y + q; if (u < 0 || v < 0 || u >= w || v >= h) continue; const j = v * w + u, c = price(j); if (!c || done[j] || (p && q && (!price(y * w + u) || !price(v * w + x)))) continue; /* not between two corners */ const near = !g[j - 1] || !g[j + 1] || !g[j - w] || !g[j + w] ? 0.35 : 0, d = best[i] + (c + near) * (p && q ? 1.414 : 1); if (d < best[j]) { best[j] = d; from[j] = i; push(j, d + guess(j)); } } }
      if (!found) return null; const line = []; for (let i = goal; i >= 0; i = from[i]) line.push([X(i % w), Z((i / w) | 0)]); line.reverse(); line[0] = a; line[line.length - 1] = b;
      /* the steps from square to square become a line, and no shortcut leads through what stands there */
      const out = [line[0]]; let i = 0; while (i < line.length - 1) { let j = line.length - 1; while (j > i + 1 && !straight(line[i], line[j], 1)) j--; out.push(line[j]); i = j; } return out; };
    /* Where to stand to see somebody: free floor, nothing in between, a few steps off, rather before them and a little to the side than behind. head: which way they
       look, as [x, z]; was: where one stands already, for one does not change places for nothing */
    N.vantage = (at, head, was = null, want = 2.5) => { let best = null, most = -1e9; const r = Math.ceil(4.4 / cell), step = Math.max(1, Math.round(0.26 / cell)), ci = I(at[0]), cj = J(at[1]); for (let j = cj - r; j <= cj + r; j += step) for (let i = ci - r; i <= ci + r; i += step) { if (i < 0 || j < 0 || i >= w || j >= h || !part[j * w + i]) continue; const x = X(i), z = Z(j), dx = x - at[0], dz = z - at[1], d = Math.hypot(dx, dz); if (d < 1.1 || d > 4.4) continue; const c = (dx * head[0] + dz * head[1]) / d, v = -Math.abs(d - want) * 0.7 + (c > 0.9 ? 0.75 : 0.95 + c * 0.35) - (was ? Math.min(1, Math.hypot(x - was[0], z - was[1]) * 0.22) : 0); if (v <= most || !N.see([x, z], at)) continue; const u = N.see([x, z], at, true) ? v : v - 1.1; if (u > most) { most = u; best = [x, z]; } } return best; };
    return N; };
})();
