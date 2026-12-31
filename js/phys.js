/* Open World: solid things. Houses stop you, roofs carry you, and you fall when you step off an edge.

   Every house keeps the outline it was drawn from (courtyards included), the height of its underside and the shape of
   its roof. You are a standing cylinder when you walk and a small ball when you fly. Each step is taken in short
   pieces, and after each piece you are moved out of whatever wall you touch, which is what makes you slide along it.
   A house with a mapped interior (js/indoor.js) hands over its own walls and floors instead, doors left open: that
   holds on the floors that are mapped, and above and below them the house is as solid as any other.
   What people set down themselves (a model, an installation, a gallery) is asked in js/solid.js: M below. */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, W = OW.world, P = [0, 0, 0], clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  const M = OW.solid, Ph = (OW.phys = { walkR: 0.4, flyR: 0.7, eye: 1.7 }), EYES = 1.9; /* from the feet to a little above the eyes */
  const done = new Set();
  /* every house whose outline could be within reach of a spot: fn(c, b, x, z), with the spot in that block's own metres */
  function near(lat, lon, reach, lo, fn) {
    for (const c of W.cities.values()) {
      if (!c.ready || !c.count || lo > c.o.top + (OW.mesh && OW.mesh.live ? 90 : 0)) continue; /* in a photographed city a house is as high as its photo, which can be well above the height the map gives it */ c.frame.toWorld(lat, lon, 0, P); const x = P[0], z = P[2], lim = c.S / 2 + 160 + reach; if (Math.abs(x) > lim || Math.abs(z) > lim) continue;
      const g = W.grid(c), i0 = Math.floor((x - reach) / 32), i1 = Math.floor((x + reach) / 32), j0 = Math.floor((z - reach) / 32), j1 = Math.floor((z + reach) / 32); done.clear();
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const l = g.get(j * 4096 + i); if (l) for (const b of l) if (!done.has(b)) { done.add(b); fn(c, b, x, z); } }
    }
  }
  /* nearest point on a closed outline, or on a list of loose wall pieces [x1, z1, x2, z2, ...] */
  function closest(a, i0, i1, x, z, best) {
    for (let i = i0, j = i1 - 1; i < i1; j = i++) { const ax = a[j * 2], az = a[j * 2 + 1], ex = a[i * 2] - ax, ez = a[i * 2 + 1] - az, l2 = ex * ex + ez * ez; let t = l2 > 0 ? ((x - ax) * ex + (z - az) * ez) / l2 : 0; t = t < 0 ? 0 : t > 1 ? 1 : t; const qx = ax + ex * t, qz = az + ez * t, d = Math.hypot(x - qx, z - qz); if (d < best.d) { best.d = d; best.x = qx; best.z = qz; } }
  }
  function edge(c, b, x, z, best) { const o = c.o; best.d = 1e9; closest(o.ring, o.start[b], o.start[b + 1], x, z, best); if (o.hown) for (let h = o.hown[b]; h < o.hown[b + 1]; h++) closest(o.hole, o.hstart[h], o.hstart[h + 1], x, z, best); return best; }
  const hA = { d: 0, x: 0, z: 0 }, hB = { d: 0, x: 0, z: 0 };

  /* Heights of a block are kept in its own flat patch of ground. Away from its middle the round Earth has dropped below that patch: this much */
  const sag = (x, z) => (x * x + z * z) / (2 * G.R);
  /* how high the roof of house b is above one spot of it */
  /* In a city that stands as photographed (js/mesh.js) the roof you see is the roof that carries you and the wall you see
     is as high as it looks: the height comes from the photographed surface, and only the outline from the map. */
  const seen = (c, x, z) => { const M = OW.mesh; if (!M || !M.live) return null; const g = c.frame.toGeo(x, 0, z); return M.top(g.lat, g.lon); };
  Ph.roofAt = (c, b, x, z) => {
    const real = seen(c, x, z); if (real !== null) return Math.max(real, Ph.bottom(c, b) + 0.5);
    const o = c.o, S = o.solid, up = sag(x, z); if (!S) return o.info[b * 8 + 1] + up; const k = b * 5, eave = S[k + 1], ridge = S[k + 2], type = S[k + 3], off = S[k + 4], p = o.roofp;
    if (type === 1) { edge(c, b, x, z, hB); return up + eave + Math.min(1, hB.d / Math.max(0.05, p[off])) * (ridge - eave); } // slopes in from the eaves
    if (type === 2) { const n = p[off]; let h = 1e9; for (let i = 0; i < n; i++) { const q = off + 1 + i * 3, v = p[q] * x + p[q + 1] * z + p[q + 2]; if (v < h) h = v; } return up + clamp(h, eave, ridge); } // flat faces: the lowest one counts
    if (type === 3) { const d = Math.hypot(x - p[off], z - p[off + 1]) / Math.max(0.5, p[off + 2]); return up + eave + (ridge - eave) * (p[off + 3] ? Math.sqrt(Math.max(0, 1 - d * d)) : Math.max(0, 1 - d)); } // a point or a dome over the middle
    return up + ridge;
  };
  Ph.lift = (c, b) => (c.o.solid ? c.o.solid[b * 5] - c.o.info[b * 8] : -1.5); // how far its underside is above the lowest ground at its walls: below zero, unless it hangs in the air. Counted with the heights it was built with, so it holds also while the land round it is still coming in
  Ph.bottom = (c, b) => (c.o.solid ? c.o.solid[b * 5] : c.o.info[b * 8] - 1.5) + sag(c.o.info[b * 8 + 4], c.o.info[b * 8 + 5]);
  const plan = (c, b) => (OW.indoor ? OW.indoor.plan(c, b) : null);
  /* the walls near one spot on a floor you can be on, as loose pieces [x1, z1, x2, z2, ...]; null where the house is solid */
  const open = (c, b, lo, hi, x, z) => { const pl = plan(c, b); return pl ? pl.walls(lo, hi, x, z) : null; };
  const loose = (w, x, z, r, fn) => { for (let i = 0; i < w.length; i += 4) { hA.d = 1e9; closest(w, i / 2, i / 2 + 2, x, z, hA); if (hA.d < r) fn(hA); } };

  /* a way that the map leads through a house (js/bridges.js): along it the house is open. So is a tower that stands across a
     bridge, for whoever is on its deck */
  const passage = (lat, lon) => !!(OW.bridges && OW.bridges.ways.length && OW.bridges.through(lat, lon)), across = (lat, lon, feet) => { const z = OW.bridges && OW.bridges.nets.length ? OW.bridges.floor(lat, lon, feet + 1.2) : null; return z !== null && z > feet - 1.5; };
  /* the open floor of a house one stands on there, if any (js/indoor.js) */ const within = (lat, lon, lo, hi) => (OW.indoor && OW.indoor.inn ? OW.indoor.inn(lat, lon, lo, hi) : null);
  /* Move a cylinder (radius r, from height lo to hi) out of every wall it touches. Gives the metres east and north it had to move. */
  const out = [0, 0];
  function push(lat, lon, lo, hi, r) {
    let east = 0, north = 0, la = lat, lo2 = lon;
    for (let it = 0; it < 4; it++) {
      let mx = 0, mz = 0, any = false; const way = r !== Ph.flyR && (passage(la, lo2) || across(la, lo2, lo - 0.45)), inn = way ? null : within(la, lo2, lo, hi);
      near(la, lo2, r + 0.3, lo, (c, b, x, z) => {
        if (way || !W.standing(c, b)) return; const w = open(c, b, lo, hi, x, z);
        if (w) { loose(w, x, z, r, h => { const d = Math.max(h.d, 1e-4); mx += ((x - h.x) / d) * (r - h.d); mz += ((z - h.z) / d) * (r - h.d); any = true; }); return; } // a house you can enter: its own walls, with the doors open
        if (hi <= Ph.bottom(c, b) || (inn && OW.indoor.yields(inn, c, b))) return; // it hangs above your head, or you stand in a room of that very house
        const e = edge(c, b, x, z, hA), d = Math.max(e.d, 1e-4);
        if (W.inside(c, b, x, z)) { if (lo >= Ph.roofAt(c, b, x, z) - 0.05) return; mx += ((e.x - x) / d) * (e.d + r); mz += ((e.z - z) / d) * (e.d + r); any = true; } // inside a wall: out by the nearest side (unless you stand on its roof)
        else if (e.d < r) { if (lo >= Ph.roofAt(c, b, e.x, e.z) - 0.05) return; mx += ((x - e.x) / d) * (r - e.d); mz += ((z - e.z) / d) * (r - e.d); any = true; }
      });
      const m = M.push(la, lo2, lo + 0.1, hi, r); if (Math.abs(m[0]) + Math.abs(m[1]) > 1e-4) { any = true; mx += m[0]; mz -= m[1]; } /* a thing somebody set down: a step of it may be a hand higher than the knee */
      if (!any) break; const l = Math.hypot(mx, mz), k = l > 60 ? 60 / l : 1; east += mx * k; north -= mz * k; const q = G.offset(lat, lon, east, north); la = q[0]; lo2 = q[1];
    }
    out[0] = east; out[1] = north; return out;
  }
  /* is there room to stand here? */
  Ph.free = (lat, lon, lo, hi, r) => {
    let ok = !M.touches(lat, lon, lo + 0.1, hi, r * 0.9); if (!ok) return false; if (r !== Ph.flyR && (passage(lat, lon) || across(lat, lon, lo - 0.45))) return true;
    const inn = within(lat, lon, lo, hi); near(lat, lon, r + 0.3, lo, (c, b, x, z) => {
      if (!ok || !W.standing(c, b)) return; const w = open(c, b, lo, hi, x, z);
      if (w) { loose(w, x, z, r * 0.9, () => { ok = false; }); return; }
      if (hi <= Ph.bottom(c, b) || (inn && OW.indoor.yields(inn, c, b))) return;
      if (W.inside(c, b, x, z)) { if (lo < Ph.roofAt(c, b, x, z) - 0.05) ok = false; } else if (edge(c, b, x, z, hA).d < r * 0.9 && lo < Ph.roofAt(c, b, hA.x, hA.z) - 0.05) ok = false;
    });
    return ok;
  };
  /* inside a solid house at this height? Gives the height of its roof, or null */
  Ph.within = (lat, lon, lo, hi) => { let top = null; if (within(lat, lon, lo, hi)) return null; near(lat, lon, 0.1, lo, (c, b, x, z) => { if (!W.standing(c, b) || hi <= Ph.bottom(c, b) || !W.inside(c, b, x, z) || open(c, b, lo, hi, x, z)) return; const t = Ph.roofAt(c, b, x, z); if (lo < t - 0.05 && (top === null || t > top)) top = t; }); return top; };
  /* Is a thing in sight from here? Not if a wall is within reach of your arms, nor if a house stands between or its corner
     cuts it off. h: the height of your eyes. o: the thing, as below */
  Ph.sight = (lat, lon, h, o) => { if (!Ph.free(lat, lon, h - 1, h + 1, 1.2)) return false; const r = G.distance(lat, lon, o.lat, o.lon), n = r - Math.max(1.5, (o.wide || 0) / 2), to = o.g + o.up; for (let x = 1.5; x < n; x += 1.5) { const f = x / r, z = h + (to - h) * f; if (!Ph.free(lat + (o.lat - lat) * f, lon + (o.lon - lon) * f, z - 0.3, z + 0.3, Math.min(1, 0.3 + (r - x) * 0.1))) return false; } return true; };
  /* What a photographed city holds where you stand, over your head, or between you and the thing: the crown of a tree, a hedge, a parked car.
     It does not stop you, and close to you it is left out of the picture (js/mesh.js), so it only says which of two spots
     is the better one. q: a spot, with the height of your eyes there */
  Ph.hidden = (q, o) => { const M = OW.mesh; if (!M || !M.live) return false; const t = M.top(q.lat, q.lon); if (t !== null && t > q.eye - 0.7) return true; const r = G.distance(q.lat, q.lon, o.lat, o.lon), n = r - Math.max(1.5, (o.wide || 0) / 2), to = o.g + o.up; if (n > 4) for (let x = 4; x < n + 1.5; x += 1.5) { const f = Math.min(x, n) / r, h = M.top(q.lat + (o.lat - q.lat) * f, q.lon + (o.lon - q.lon) * f); if (h !== null && h > q.eye + (to - q.eye) * f - 0.5) return true; /* half a metre of air under the line, or the thing looks out over a hedge by its upper half */ } return false; };
  /* Where to stand to see a thing. The side you come from (b: the way from you to it) is tried first, then the others, then
     the same a step nearer and a step further back; and where the streets are too narrow all round it is looked at from
     above the roofs, unless you are on foot. In a photographed city a spot from which nothing hides the thing (Ph.hidden)
     goes before one under a tree or behind a hedge. A thing on a house, or in one, is only kept from being looked at out of a wall.
     o: { lat, lon, g: how high the land is there, up: how high above it one looks, wide, s: how far off, agl: how high
     your eyes, foot } */
  const SIDES = [0, 30, -30, 60, -60, 90, -90, 120, -120, 150, -150, 180];
  Ph.before = (o, b) => { const housed = !!W.buildingAt(o.lat, o.lon), at = (h, r, a) => { const q = G.dest(o.lat, o.lon, h + 180, r); return { lat: q[0], lon: q[1], agl: a, head: (h + 720) % 360, r, eye: (W.heightAt(q[0], q[1]) ?? o.g) + a }; };
    const low = [[o.s, o.agl], [Math.max(4, o.s * 0.65), o.agl], [o.s * 1.5, o.agl]], high = o.foot ? [] : [16, 28, 45, 70].filter(a => a > o.agl + 4).flatMap(a => [[Math.max(o.s, a * 0.9), a], [Math.max(4, (o.wide || 0) / 2, a * 0.4), a]]);
    let under = null; if (!housed) for (const [r, a] of [...low, ...high]) for (const d of SIDES) { const q = at(b + d, r, a); if (!Ph.sight(q.lat, q.lon, q.eye, o)) continue; if (!Ph.hidden(q, o)) return q; under ||= q; /* half hidden, and only taken if it is so from everywhere, also from above */ } if (under) return under;
    for (const d of SIDES) { const q = at(b + d, o.s, o.agl); if (Ph.within(q.lat, q.lon, q.eye - 1, q.eye + 1) === null) return q; } return at(b, o.s, o.agl); };
  /* you ended up in a wall (a flight set you down there, or the house arrived after you): the nearest free spot */
  Ph.escape = (cam, lo, hi, r) => {
    if (Ph.free(cam.lat, cam.lon, lo, hi, r)) return false;
    for (const rad of [0.6, 1.2, 2.5, 5, 9, 15, 24, 36, 54, 80, 120]) for (let k = 0; k < 16; k++) { const a = (k / 16) * 2 * Math.PI + rad, p = G.offset(cam.lat, cam.lon, Math.sin(a) * rad, Math.cos(a) * rad); if (Ph.free(p[0], p[1], lo, hi, r + 0.15)) { cam.lat = p[0]; cam.lon = p[1]; return true; } }
    return false;
  };
  /* Take one step of (east, north) metres. Walls stop you and you slide along them. True if a wall was touched. */
  const indoors = (lat, lon) => { let is = false; near(lat, lon, 0.1, -1e9, (c, b, x, z) => { if (!is && W.standing(c, b) && W.inside(c, b, x, z)) is = true; }); return is; };
  Ph.step = (cam, east, north, lo, hi, r) => {
    const len = Math.hypot(east, north), n = len < 1e-6 ? 1 : Math.min(48, Math.ceil(len / (r * 0.7))), feet = lo - 0.45; let touched = false; /* feet: a walker and a car are held 45 cm above what they stand on */
    for (let i = 0; i < n; i++) {
      const p = len < 1e-6 ? [cam.lat, cam.lon] : G.offset(cam.lat, cam.lon, east / n, north / n), q = push(p[0], p[1], lo, hi, r);
      if (q[0] || q[1]) { touched = true; const s = G.offset(p[0], p[1], q[0], q[1]); p[0] = s[0]; p[1] = s[1]; }
      if (r !== Ph.flyR && OW.bridges && OW.bridges.ways.length && passage(cam.lat, cam.lon) && !passage(p[0], p[1]) && indoors(cam.lat, cam.lon)) { /* in the middle of a passage its sides hold you, and not the nearest outer wall of the house */ const s = OW.bridges.through(p[0], p[1], 4); touched = true; if (s) { p[0] = s[0]; p[1] = s[1]; } else { p[0] = cam.lat; p[1] = cam.lon; } }
      if (r !== Ph.flyR && OW.mesh && OW.mesh.live) { /* nor does one step off a photographed embankment: it has a wall or a railing */ const g = W.heightAt(cam.lat, cam.lon); if (g !== null && feet - g > 1.5 && !(OW.bridges && OW.bridges.floor(cam.lat, cam.lon, feet + 0.7) !== null) && Ph.floor(cam.lat, cam.lon, feet) > feet - 0.7) { const f = Ph.floor(p[0], p[1], feet); if (f === null || f < feet - 2.5) { touched = true; p[0] = cam.lat; p[1] = cam.lon; } } }
      if (r !== Ph.flyR && OW.bridges && OW.bridges.nets.length) { /* the parapet of a bridge: who is on its deck, high over the land, does not step off its side */ const deck = OW.bridges.floor(cam.lat, cam.lon, feet + 0.7), g = deck !== null && deck > feet - 0.7 ? W.heightAt(cam.lat, cam.lon) : null; if (g !== null && deck - g > 0.9) { const f = Ph.floor(p[0], p[1], feet); if (f === null || f < feet - 1.1) { const s = OW.bridges.inside(p[0], p[1], feet); touched = true; if (s) { p[0] = s[0]; p[1] = s[1]; } else { p[0] = cam.lat; p[1] = cam.lon; } } } }
      if (n > 1 && Math.abs(p[0]) > 84) { const t = G.turned(cam.lat, cam.lon, p[0], p[1]) * G.D2R, a = east; east = a * Math.cos(t) + north * Math.sin(t); north = north * Math.cos(t) - a * Math.sin(t); } /* straight on, though north has turned */
      cam.lat = clamp(p[0], 1e-9 - 90, 90 - 1e-9); cam.lon = p[1];
    }
    return touched;
  };
  /* The highest floor at or just below your feet: the ground, a roof, or a floor inside a house.
     Inside a house that can be entered its own floor counts, also where the land outside lies higher: such a house is built into the slope. */
  Ph.floor = (lat, lon, feet, tol = 0.6) => {
    const g = W.heightAt(lat, lon); if (g === null) return null; let roof = -1e9, own = null, low = null;
    near(lat, lon, 0.1, -1e9, (c, b, x, z) => {
      if (!W.standing(c, b) || !W.inside(c, b, x, z)) return; const top = Ph.roofAt(c, b, x, z); if (top <= feet + tol) { if (c.plans && c.plans[b]) (low ||= []).push(top); else if (top > roof) roof = top; return; }
      const pl = plan(c, b); if (pl) { const f = pl.floorAt(feet + tol, x, z); if (f !== null && (own === null || f > own)) own = f; }
    });
    /* The low part of a house has a roof on the picture, but where a higher part of it stands over that roof there are rooms, and one does not climb over a roof in them (the hall of Chenonceau, 31 December 2026) */
    if (low) for (const t of low) if (t > roof && !(own !== null && t > own && within(lat, lon, t + 0.45, t + EYES))) roof = t;
    const set = M.floor(lat, lon, feet + tol); /* the floor, the stairs or the roof of something that was set down here */
    const deck = OW.bridges ? OW.bridges.floor(lat, lon, feet + tol) : null; /* a bridge */
    const paved = own === null && roof < g && OW.mesh && OW.mesh.street ? OW.mesh.street(lat, lon, feet, tol, g) : null; /* the photographed street, where it lies above the land */
    const tier = own === null && OW.indoor && OW.indoor.tier ? OW.indoor.tier(lat, lon, feet + tol) : null; /* the photographed steps before a door */
    return Math.max(own !== null ? own : g, roof, set === null ? -1e9 : set, deck === null ? -1e9 : deck, paved === null ? -1e9 : paved, tier === null ? -1e9 : tier);
  };
  /* what a car stands on: the land, or the deck of a bridge that it is already on or just reaching */
  Ph.road = (lat, lon, h, foot = false /* and somebody on foot, up some steps as well */) => { const g = W.heightAt(lat, lon), t = foot && OW.indoor && OW.indoor.tier ? OW.indoor.tier(lat, lon, h + 0.9) : null, d = OW.bridges ? OW.bridges.floor(lat, lon, h + 0.9) : null, s = g !== null && OW.mesh && OW.mesh.street ? OW.mesh.street(lat, lon, h, 0.9, g) : null; return g === null ? d : Math.max(g, d === null ? -1e9 : d, s === null ? -1e9 : s, t === null ? -1e9 : t); };
  /* the lowest thing over your head: a house built across a passage, or a ceiling inside */
  Ph.ceiling = (lat, lon, head) => {
    let h = M.ceiling(lat, lon, head - 0.4);
    near(lat, lon, 0.1, -1e9, (c, b, x, z) => { if (!W.standing(c, b) || !W.inside(c, b, x, z)) return; const pl = plan(c, b); if (pl) { const q = pl.ceilingAt(head, x, z); if (q !== null && q < h) h = q; return; } const bot = Ph.bottom(c, b); if (bot >= head - 0.4 && bot < h) h = bot; });
    return h;
  };
  /* metres to the nearest wall or roof, up to 60: the near edge of sight is set from this */
  Ph.clear = (lat, lon, h) => {
    let d = Math.min(60, M.clear(lat, lon, h), OW.bridges ? OW.bridges.clear(lat, lon, h) : 60);
    near(lat, lon, 60, h - 60, (c, b, x, z) => { if (!W.standing(c, b)) return; const top = c.o.info[b * 8 + 1], bot = Ph.bottom(c, b), v = h > top ? h - top : h < bot ? bot - h : 0; if (v >= d) return; const q = W.inside(c, b, x, z) ? 0 : edge(c, b, x, z, hA).d, k = Math.hypot(q, v); if (k < d) d = k; });
    return d;
  };
  /* The wall you point at: p is what OW.view.pick gave, a spot on the side of a house. Gives the spot on the wall, the way the
     wall faces (azimuth, outwards, towards whoever looks) and how high above the street the spot is; null if it is no wall. */
  Ph.wallAt = (p, eye) => {
    if (!p || !(p.dist < 400)) return null; const street = W.heightAt(p.lat, p.lon); if (street === null || p.h - street < 0.6) return null; let best = null;
    near(p.lat, p.lon, 2, -1e9, (c, b, x, z) => { if (!W.standing(c, b)) return; const o = c.o, top = Ph.roofAt(c, b, x, z); if (p.h > top + 0.6) return;
      const ring = (a, i0, i1) => { for (let i = i0, j = i1 - 1; i < i1; j = i++) { const ax = a[j * 2], az = a[j * 2 + 1], ex = a[i * 2] - ax, ez = a[i * 2 + 1] - az, len = Math.hypot(ex, ez); if (len < 0.4) continue; const t = clamp(((x - ax) * ex + (z - az) * ez) / (len * len), 0, 1), qx = ax + ex * t, qz = az + ez * t, d = Math.hypot(x - qx, z - qz); if (d < (best ? best.d : 1.6)) best = { d, c, x: qx, z: qz, nx: -ez / len, nz: ex / len, len, top }; } };
      ring(o.ring, o.start[b], o.start[b + 1]); if (o.hown) for (let h = o.hown[b]; h < o.hown[b + 1]; h++) ring(o.hole, o.hstart[h], o.hstart[h + 1]); });
    if (!best) return null; const e = eye || OW.cam; best.c.frame.toWorld(e.lat, e.lon, 0, P); if ((P[0] - best.x) * best.nx + (P[2] - best.z) * best.nz < 0) { best.nx = -best.nx; best.nz = -best.nz; }
    const g = best.c.frame.toGeo(best.x, 0, best.z), n = best.c.frame.toGeo(best.x + best.nx * 5, 0, best.z + best.nz * 5), foot = W.heightAt(n.lat, n.lon) ?? street; return { lat: g.lat, lon: g.lon, azimuth: G.bearing(g.lat, g.lon, n.lat, n.lon), up: p.h - foot, foot, tall: best.top - foot, long: best.len };
  };
  Ph.near = near; Ph.edge = edge; Ph.push = push;
})();
