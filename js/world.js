/* Open World: streams the ground, buildings and trees around you, at any height.

   The ground is a tree of map tiles, each with four finer ones below it. Three rules keep it from ever dropping out:
   1. a finer tile is only drawn once it has arrived, and until then its quarter of the coarser tile above it is drawn
      instead, so whatever is missing is covered by the picture one step coarser and never by one from far up the tree;
   2. the chosen set covers the ground all round you, also behind your back (there in coarser quarters, which cost no
      loading), and the graphics card skips what is off screen for each picture, so turning fast never shows a hole;
   3. a tile leaves memory only after it has gone unused for a while, and never in the middle of a picture.
   And one keeps feet on the ground: the tiles one stands on, or will stand on when a flight ends, are asked for first.

   While the page opens there is nothing coarser to fall back on: the tiles of whole continents, the roots of the tree, are
   many and their pictures come from slow servers. So whatever has arrived is drawn at once, also while the tiles above it
   are still missing (bare), and the roots come after what one looks at. Until 30 December 2026 it was the other way round:
   nothing showed before all of them were there, and Enter came after a quarter of a minute.

   None of this waits for pictures to be drawn: W.update may be called without one, and js/main.js does so while the page
   is out of sight (js/awake.js). */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, G = OW.geo, U = OW.U, { merc } = G, N = 32, V = N + 1;
  const W = (OW.world = { tiles: new Map(), cities: new Map(), quality: 0.85, paint: [], version: 0, painted: 0, sig: '', photo: false, past: false, stats: { ground: 0, due: 0, waiting: 0, buildings: 0, trees: 0, held: 0, depth: 0 } });
  const scene = () => OW.view.scene;

  /* ---- workers ---- */
  const pool = [], waiting = new Map(); let nextId = 1;
  function startWorkers() {
    const src = URL.createObjectURL(new Blob(['(' + OW.workerMain.toString() + ')()'], { type: 'text/javascript' })), n = Math.min(4, Math.max(2, (navigator.hardwareConcurrency || 4) - 1));
    for (let i = 0; i < n; i++) { const w = new Worker(src), p = { w, busy: 0 }; w.onmessage = e => { if (e.data.door) return OW.net.told(e.data.door, e.data.open); /* which server answers, and which does not */ const j = waiting.get(e.data.id); if (!j) return; waiting.delete(e.data.id); p.busy--; e.data.ok ? j.yes(e.data.out) : j.no(new Error(e.data.error)); }; w.onerror = e => console.warn('worker', e.message); pool.push(p); }
  }
  const tell = m => pool.forEach(p => p.w.postMessage(m));
  const ask = (p, m) => new Promise((yes, no) => { const id = nextId++; waiting.set(id, { yes, no }); p.busy++; p.w.postMessage({ ...m, id }); });
  /* sibling tiles go to the same worker, which already holds their map data */
  const owner = (z, x, y) => { const k = z > 14 ? 2 ** (z - 14) : 1, a = Math.floor(x / k), b = Math.floor(y / k); return pool[Math.abs(Math.imul(a, 31) + Math.imul(b, 17) + z * (z < 14 ? 7 : 0)) % pool.length]; };
  /* flat shapes cut into triangles: [{ ring: [x, z, ...], holes: [[x, z, ...]] }] -> one list of corner numbers each */
  W.triangulate = polys => ask(pool[0], { type: 'tri', polys });

  /* ---- things fixed to a place on Earth ---- */
  const placed = new Set();
  OW.place = (obj, lat, lon, h = 0) => { obj.matrixAutoUpdate = false; obj.userData.at = [lat, lon, h]; obj.matrix.set(...OW.frame.placing(lat, lon, h)); if (obj.userData.scale) obj.matrix.scale(obj.userData.scale); obj.matrixWorldNeedsUpdate = true; placed.add(obj); return obj; };
  OW.unplace = obj => placed.delete(obj);
  W.rebase = () => { for (const o of placed) OW.place(o, ...o.userData.at); };

  /* ---- shared terrain mesh parts ---- */
  const uv = new Float32Array((V * V + V * 4) * 2), index = [];
  for (let b = 0, i = 0; b < V; b++) for (let a = 0; a < V; a++, i++) { uv[i * 2] = a / N; uv[i * 2 + 1] = b / N; }
  for (let b = 0; b < N; b++) for (let a = 0; a < N; a++) { const i = b * V + a; index.push(i, i + V, i + 1, i + 1, i + V, i + V + 1); }
  { const edge = (e, i) => (e === 0 ? i : e === 1 ? N * V + i : e === 2 ? i * V : i * V + N); for (let e = 0, o = V * V; e < 4; e++, o += V) for (let i = 0; i < V; i++) { const f = edge(e, i); uv[(o + i) * 2] = uv[f * 2]; uv[(o + i) * 2 + 1] = uv[f * 2 + 1]; if (i < N) { const p = edge(e, i), q = edge(e, i + 1), s = o + i, t = s + 1; if (e === 0 || e === 3) index.push(p, q, s, q, t, s); else index.push(p, s, q, q, s, t); } } }
  const half = []; for (let b = 0; b < N; b += 2) for (let a = 0; a < N; a += 2) { const i = b * V + a; half.push(i, i + 2 * V, i + 2, i + 2, i + 2 * V, i + 2 * V + 2); }
  { const edge = (e, i) => (e === 0 ? i : e === 1 ? N * V + i : e === 2 ? i * V : i * V + N); for (let e = 0; e < 4; e++) for (let i = 0; i < N; i += 2) { const p = edge(e, i), q = edge(e, i + 2), s = V * V + e * V + i, t = s + 2; if (e === 0 || e === 3) half.push(p, q, s, q, t, s); else half.push(p, s, q, q, s, t); } }
  const uvA = new T.BufferAttribute(uv, 2);
  /* the same triangles sorted by quarter of the tile, whole and at a quarter of the count, so that any set of quarters can be drawn alone */
  const QUAD = [[[], [], [], []], [[], [], [], []]];
  for (let n = 0; n < 2; n++) { const st = n + 1, src = n ? half : index, per = (N / st) * (N / st); for (let t = 0; t < per; t++) { const a = (t % (N / st)) * st, b = Math.floor(t / (N / st)) * st; QUAD[n][(a >> 4) + 2 * (b >> 4)].push(...src.slice(t * 6, t * 6 + 6)); } let o = per * 6; for (let e = 0; e < 4; e++) for (let i = 0; i < N; i += st, o += 6) QUAD[n][e === 0 ? i >> 4 : e === 1 ? 2 + (i >> 4) : e === 2 ? 2 * (i >> 4) : 1 + 2 * (i >> 4)].push(...src.slice(o, o + 6)); }
  const indices = new Map(), indexFor = (mask, coarse) => { const k = mask + (coarse ? 16 : 0); let a = indices.get(k); if (!a) { const l = []; for (let q = 0; q < 4; q++) if ((mask >> q) & 1) l.push(...QUAD[coarse ? 1 : 0][q]); a = new T.BufferAttribute(new Uint16Array(l), 1); indices.set(k, a); } return a; };

  /* ---- ground tiles ---- */
  const key = (z, x, y) => z + '/' + x + '/' + y;
  function tile(z, x, y) {
    const k = key(z, x, y); let t = W.tiles.get(k); if (t) return t;
    const s = 2 ** z, lat = merc.lat((y + 0.5) / s), lon = merc.lon((x + 0.5) / s), S = (2 * Math.PI * G.R * Math.cos(lat * G.D2R)) / s;
    t = { k, z, x, y, lat, lon, S, frame: new G.Frame(lat, lon), mesh: null, lo: -50, hi: z < 6 ? 9000 : z < 11 ? 3000 : 600, state: 0, painted: -1, used: 0, pick: -1, mask: 0, open: false, openTick: -1, fails: 0, d: 0, sphere: new T.Sphere() };
    if (z >= 11) { const g = W.heightAt(lat, lon); if (g !== null) { t.lo = g - 150; t.hi = g + 200; } }
    W.tiles.set(k, t); return t;
  }
  const tmp = [0, 0, 0], vec = new T.Vector3(), frustum = new T.Frustum(), pm = new T.Matrix4();
  function ball(t) { // the round box of a tile, in the world as it is placed right now
    const sag = (t.S * t.S) / (4 * G.R), r = (t.z < 4 ? t.S * 0.95 : Math.hypot(t.S * 0.76, (t.hi - t.lo) / 2 + sag)); OW.frame.toWorld(t.lat, t.lon, (t.lo + t.hi) / 2 - (t.z < 4 ? 0 : sag / 2), tmp);
    t.sphere.center.set(tmp[0], tmp[1], tmp[2]); t.sphere.radius = r; return t.sphere;
  }
  /* over the horizon: hidden whichever way you look */
  function beyond(t, cam) { const s = ball(t), h = Math.max(2, cam.h, cam.agl), reach = Math.sqrt(h * (2 * G.R + h)) + Math.sqrt(Math.max(0, t.hi) * 2 * G.R) + s.radius; return vec.copy(s.center).distanceTo(OW.view.camera.position) > reach * 1.02; }
  /* could any of it be on screen as you look now? Decides where detail is spent, not what is drawn */
  function seen(t, cam) { if (t.d < t.S * 0.6) return true; return !beyond(t, cam) && frustum.intersectsSphere(t.sphere); } // what is close counts as seen whichever way you look: a turn of the head must not find it missing
  function gap(t, cam) { // metres from the eye to the nearest part of a tile
    const p = t.frame.toWorld(cam.lat, cam.lon, cam.h, tmp), a = t.S / 2, dx = Math.max(0, Math.abs(p[0]) - a), dz = Math.max(0, Math.abs(p[2]) - a), sag = (a * a) / (2 * G.R), dy = Math.max(0, p[1] - t.hi, t.lo - sag - p[1]); return Math.hypot(dx, dy, dz);
  }
  let show = [], wish = [];
  const kid = Array.from({ length: 24 }, () => [null, null, null, null]);
  /* how high the land of a tile lies is guessed from the ground that is known there, until the tile itself has come: looked at anew whenever a piece has arrived */
  const guess = t => { if (t.mesh || t.z < 11 || t.asOf === W.painted) return; t.asOf = W.painted; const g = W.heightAt(t.lat, t.lon); if (g !== null) { t.lo = g - 150; t.hi = g + 200; } };
  const kids = (t, cam) => { const l = kid[t.z]; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) { const c = tile(t.z + 1, t.x * 2 + i, t.y * 2 + j); guess(c); c.d = gap(c, cam); l[j * 2 + i] = c; } return l; };
  /* Ask for a missing tile, and straight away for the finer ones that will be wanted under it. from: how fine the one is that is drawn in its place meanwhile,
     or -1 if there is none (bare: the page is just opening). Then the finer ones that are here already are drawn as they are. Of the coarse ones above
     them, which are of use only once one turns round, the nearest in size come first and the continents last.
     blurs counts what in the picture is still a hole, or drawn more than four times as coarsely as it should be: the curtain stays down until there is nothing of the kind */
  let blurs = 0; const HOUSES = 1, LATER = 2, FULL = 3, DUE = 4; /* what a wish is for, if not for a piece of ground that is missing in the picture: houses, ground that is of use only once one turns round, a better picture of what is there, or the one a layer has just laid over it */
  function want(c, p, cam, K, top, from, sight = true) {
    const bare = from < 0, leaf = c.z >= top || c.d >= c.S * K; c.used = W.tick; if (sight) wish.push([bare && !leaf && c.z < 9 ? 2.6 + (8 - c.z) * 0.1 : p, c, bare && !leaf ? LATER : 0]);
    if (leaf) { if (sight && (bare || c.z - from > 2)) blurs++; if (!bare || !finer.get(c.k)) return; } /* as fine as it need be, but not here, while finer ones are: those are drawn meanwhile, and nothing is asked for under it */ if (bare) c.openTick = W.tick;
    for (const g of kids(c, cam)) { const on = sight && !leaf && seen(g, cam); if (!g.mesh) { if (on || (bare && finer.get(g.k))) want(g, c.d / c.S + g.z * 0.2, cam, K, top, from, on); } else if (bare) { if (on) visit(g, cam, K, top); else { g.open = false; draw(g, 15); } } }
  }
  /* How many of the tiles below one are here, by its name. A coarse tile that comes after the fine ones, as the whole continents do while the page opens, is not
     drawn in their place just because one between them is still missing: for a second the city was then a green blur a few hundred metres higher */
  const finer = new Map(), count = (t, n) => { for (let z = t.z - 1, x = t.x >> 1, y = t.y >> 1; z > 0; z--, x >>= 1, y >>= 1) { const k = key(z, x, y), v = (finer.get(k) || 0) + n; if (v > 0) finer.set(k, v); else finer.delete(k); } };
  /* leaf: as fine as it need be here, so it stays. If it is only rough so far (js/worker.js), it is asked for in full before the houses of the next quarter are;
     one that has merely been painted before the layers changed can wait */
  let laid = 0; /* the version with which a picture was last laid on the ground or taken off it: a piece painted before that is what somebody waits for (js/coming.js) */
  const draw = (t, mask, leaf) => { t.pick = W.tick; t.mask = mask; show.push(t); if (t.painted !== W.version) { const due = t.painted < laid && !t.rough; wish.push([(leaf && t.rough) || due ? 1.2 + (t.d / t.S) * 0.4 : 9 + t.d / t.S, t, due ? DUE : FULL]); } };
  /* t has arrived and is in sight. Each quarter of it is drawn by its finer tile if that one is wanted and here, and by t itself otherwise */
  function visit(t, cam, K, top) {
    t.used = W.tick; const z = t.z;
    if (z >= top || (z > 2 && t.d >= t.S * K * (t.open ? 1.12 : 1))) { t.open = false; draw(t, 15, true); return; }
    t.open = true; t.openTick = W.tick; const l = kids(t, cam), a = l[0], b = l[1], c = l[2], d = l[3]; let mask = 0; // (the list is copied: the tiles below use it again)
    for (let q = 0; q < 4; q++) {
      const k = q === 0 ? a : q === 1 ? b : q === 2 ? c : d, on = seen(k, cam);
      if (k.mesh) { if (on) visit(k, cam, K, top); else { k.open = false; draw(k, 15); } } // out of sight but still in memory: drawn as it is, and free to be forgotten
      else if (finer.get(k.k)) want(k, t.d / t.S + k.z * 0.2, cam, K, top, -1, on);
      else { mask |= 1 << q; if (on) want(k, t.d / t.S + k.z * 0.2, cam, K, top, z); }
    }
    if (mask) draw(t, mask);
  }
  function finish(t, o, repaint, photo) {
    const map = OW.gfx.picture(o.image); map.anisotropy = W.quality > 0.8 ? 4 : 2;
    const mask = new T.DataTexture(o.mask, 256, 256, T.RGBAFormat); mask.minFilter = T.LinearMipmapLinearFilter; mask.magFilter = T.LinearFilter; mask.generateMipmaps = true; mask.needsUpdate = true;
    const wear = () => { t.mesh.material.uniforms.uMap.value.dispose(); t.mesh.material.uniforms.uMask.value.dispose(); };
    if (!repaint || !t.mesh) {
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(o.pos, 3)); g.setAttribute('aH', new T.BufferAttribute(o.hgt, 1)); g.setAttribute('uv', uvA); g.setIndex(indexFor(15, false)); t.lo = o.lo; t.hi = o.hi; t.hgt = o.hgt;
      g.boundingSphere = new T.Sphere(new T.Vector3(0, (o.lo + o.hi) / 2, 0), (t.z < 5 ? t.S * 1.2 : Math.hypot(t.S * 0.76, (o.hi - o.lo) / 2 + (t.S * t.S) / (4 * G.R))));
      if (t.mesh) { const old = t.mesh.geometry; t.mesh.geometry = g; old.deleteAttribute('uv'); old.setIndex(null); old.dispose(); wear(); } // it was only rough so far: a finer shape in its place
      else { const m = OW.gfx.ground(); m.uniforms.uGrain.value = 14 * 2 ** (18 - t.z); m.uniforms.uTiny.value = t.z < 13 ? 0.8 : 1; t.mesh = new T.Mesh(g, m); count(t, 1); t.mesh.visible = false; t.mesh.layers.enable(3); scene().add(t.mesh); OW.place(t.mesh, t.lat, t.lon); /* layer 3: what is copied from straight above for the roofs (js/gfx.js) */ }
    } else wear();
    t.mesh.material.uniforms.uMap.value = map; t.mesh.material.uniforms.uMask.value = mask; t.mesh.material.uniforms.uPhoto.value = photo ? 1 : 0; t.past = !!o.past; t.waits = 0; W.painted++;
  }
  function drop(t) { if (t.mesh) { count(t, -1); OW.unplace(t.mesh); scene().remove(t.mesh); t.mesh.geometry.deleteAttribute('uv'); t.mesh.geometry.setIndex(null); t.mesh.geometry.dispose(); t.mesh.material.uniforms.uMap.value.dispose(); t.mesh.material.uniforms.uMask.value.dispose(); t.mesh.material.dispose(); } W.tiles.delete(t.k); }
  const arrived = [];
  function fetchGround(t) {
    const p = owner(t.z, t.x, t.y); if (p.busy >= (W.settled ? 9 : 14)) return false; /* most of the time a worker only waits for servers: while the page opens it may wait for more of them at once. Houses are real work: no more than five things are under way when some are begun */ t.state = 1; const ver = W.version, repaint = !!t.mesh && !t.rough, hurry = !W.settled && !t.mesh; /* hurry: rough first, and once more when the ground stands */
    ask(p, { type: 'ground', z: t.z, x: t.x, y: t.y, paintOnly: repaint, hurry, must: (t.waits || 0) > 4 /* some fifteen seconds: painted without it, for now */, size: 512 }).then(o => arrived.push([t, o, ver, repaint]), e => { t.state = 0; t.fails++; t.retry = performance.now() + 2500 * t.fails; W.lastError = e.message; });
    return true;
  }

  /* ---- height of the ground, matching what is drawn ---- */
  W.heightAt = (lat, lon) => {
    if (lat > 85.0505 || lat < -85.0505) { const p = OW.poles && OW.poles.heightAt(lat, lon); if (p !== null && p !== undefined) { W.heightZ = 14; return p; } } // beyond the last map tile: js/poles.js
    const mx = merc.x(lon), my = merc.y(lat), at = z => { const s = 2 ** z; return W.tiles.get(key(z, Math.min(s - 1, Math.max(0, Math.floor(mx * s))), Math.min(s - 1, Math.max(0, Math.floor(my * s))))); };
    let best = null; for (let z = 1, t; z < 20 && (t = at(z)); z++) { const on = t.pick === W.tick || t.openTick === W.tick; if (t.hgt && (on || z === 1)) best = t; if (t.openTick !== W.tick) break; } // down the tree as far as the tiles are drawn. One that has not come yet is passed over (see bare)
    if (!best) return null; W.heightZ = best.z;
    const s = 2 ** best.z, u = (mx * s - best.x) * N, v = (my * s - best.y) * N, i = Math.max(0, Math.min(N - 1, u | 0)), j = Math.max(0, Math.min(N - 1, v | 0)), a = u - i, b = v - j, h = best.hgt, q = j * V + i; return (h[q] * (1 - a) + h[q + 1] * a) * (1 - b) + (h[q + V] * (1 - a) + h[q + V + 1] * a) * b;
  };

  /* ---- buildings and trees, one block per map tile ---- */
  let matCity, matDepth, treeNear, treeFar, matTree, matTreeDepth;
  function cityMaterials() { matCity = OW.gfx.city(); matDepth = OW.gfx.cityDepth(); treeNear = OW.gfx.treeShape(1); treeFar = OW.gfx.treeShape(0); matTree = OW.gfx.tree(); matTreeDepth = OW.gfx.treeDepth(); W.matCity = matCity; }
  W.street = shown => { for (const m of [matCity, matTree]) if (m) m.stencilFunc = shown ? 519 : 517; }; // whether houses and trees may stand in the picture of a room (js/gfx.js, STENCIL)
  const instanced = (base, at, look) => { const g = new T.InstancedBufferGeometry(); for (const k in base.attributes) g.setAttribute(k, base.attributes[k]); g.setIndex(base.index); g.setAttribute('iAt', at); g.setAttribute('iLook', look); return g; };
  const discard = group => { OW.unplace(group); scene().remove(group); group.traverse(m => { if (m.geometry) { OW.gfx.dropShadow(m); if (m.material !== matCity) { for (const k of ['position', 'normal', 'aPart']) m.geometry.deleteAttribute(k); m.geometry.setIndex(null); } m.geometry.dispose(); } }); };
  function buildCity(c, o) {
    const old = c.group; c.o = o; c.grid = null; c.group = new T.Group(); c.count = o.info.length / 8; c.cells = null;
    o.top = -1e9; for (let b = 0; b < c.count; b++) if (o.info[b * 8 + 1] > o.top) o.top = o.info[b * 8 + 1]; // the tallest roof of the block: above it there is nothing to bump into
    if (o.idx.length) {
      // sixteen cells share the same points, so whatever is behind you or far away can be skipped
      const A = { aPos: new T.BufferAttribute(o.pos, 4), aNrm: new T.BufferAttribute(o.nrm, 4), aUv: new T.BufferAttribute(o.uvs, 2), aCol: new T.BufferAttribute(o.col, 4, true) }, ix = new T.BufferAttribute(o.idx, 1); c.cells = [];
      for (let i = 0; i < 16; i++) {
        const L = o.cells.subarray(i * 4, i * 4 + 4); if (L[3] === L[0]) continue; const g = new T.BufferGeometry(); for (const k in A) g.setAttribute(k, A[k]); g.setIndex(ix); g.setDrawRange(L[0], L[3] - L[0]);
        const b = o.boxes.subarray(i * 6, i * 6 + 6), mid = new T.Vector3((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2), r = Math.hypot(b[3] - b[0], b[4] - b[1], b[5] - b[2]) / 2; g.boundingSphere = new T.Sphere(mid.clone().multiplyScalar(20), r * 20);
        const m = new T.Mesh(g, matCity); m.renderOrder = -2; m.scale.setScalar(0.05); m.updateMatrix(); // drawn first: hides the ground behind it, which then costs nothing
        c.cells.push({ m, L, mid, r, k: 0 }); c.group.add(m); OW.gfx.castShadow(m, matDepth);
      }
    }
    c.trees = []; const tr = o.trees, q = c.S / 4;
    for (let i = 0; i < 16; i++) { const a = tr.from[i], b = tr.from[i + 1]; if (a === b) continue; const at = new T.InstancedBufferAttribute(tr.at.subarray(a * 4, b * 4), 4), look = new T.InstancedBufferAttribute(tr.look.subarray(a * 4, b * 4), 4, true); let lo = 1e9, hi = -1e9; for (let k = a; k < b; k++) { const y = tr.at[k * 4 + 1]; if (y < lo) lo = y; if (y > hi) hi = y; }
      const cx = ((i % 4) - 1.5) * q, cz = ((i >> 2) - 1.5) * q, sp = new T.Sphere(new T.Vector3(cx, (lo + hi) / 2 + 6, cz), Math.hypot(q * 0.72, (hi - lo) / 2 + 12)), pair = [treeNear, treeFar].map((s, f) => { const g = instanced(s, at, look); g.boundingSphere = sp; const m = new T.Mesh(g, matTree); m.renderOrder = -1; m.visible = false; c.group.add(m); if (!f) OW.gfx.castShadow(m, matTreeDepth); return m; }); c.trees.push({ near: pair[0], far: pair[1], n: b - a, c: sp.center, close: false }); }
    c.group.visible = old ? old.visible : false; scene().add(c.group); OW.place(c.group, c.lat, c.lon, o.y0); if (old) discard(old); // a block built again (finer roofs have arrived) takes the old one's place within the same picture
    const first = !c.ready; c.ready = true; if (c.years) W.setYears(c, c.years); for (const f of first ? W.onCity : W.onAgain) f(c);
  }
  W.onCity = new Set(); W.offCity = new Set(); W.onAgain = new Set();
  function dropCity(c) { if (c.group) { for (const f of W.offCity) f(c); discard(c.group); } W.cities.delete(c.k); }
  function cityList(cam) {
    const R1 = (cam.agl > 5600 || Math.abs(cam.lat) > 85 ? 0 : Math.min(3300, 1500 + cam.agl * 0.9)) * W.quality, s = 2 ** 14, fx = merc.x(cam.lon) * s, fy = merc.y(cam.lat) * s, S = (2 * Math.PI * G.R * Math.cos(cam.lat * G.D2R)) / s, n = Math.ceil(R1 / S), out = [];
    // across the date line the tile column wraps round; near the poles tiles shrink, so more of them are needed for the same ground
    if (R1) for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) { const x0 = Math.floor(fx) + i, y = Math.floor(fy) + j; if (y < 0 || y >= s) continue; const x = ((x0 % s) + s) % s, dx = Math.max(0, x0 - fx, fx - x0 - 1) * S, dy = Math.max(0, y - fy, fy - y - 1) * S, d = Math.hypot(dx, dy); if (d < R1) out.push([d, x, y, S]); }
    out.sort((a, b) => a[0] - b[0]); return [out.slice(0, Math.max(14, Math.min(30, Math.ceil((Math.PI * R1 * R1) / (S * S)) + 4))), R1];
  }

  /* ---- outlines: which house stands where. Used for clicks, for dating houses, and for not walking through walls ---- */
  function grid(c) { // which buildings are near a spot
    if (c.grid) return c.grid; const o = c.o, m = new Map(); for (let b = 0; b < c.count; b++) { let x0 = 1e9, z0 = 1e9, x1 = -1e9, z1 = -1e9; for (let i = o.start[b]; i < o.start[b + 1]; i++) { const x = o.ring[i * 2], z = o.ring[i * 2 + 1]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; } for (let j = Math.floor(z0 / 32); j <= Math.floor(z1 / 32); j++) for (let i = Math.floor(x0 / 32); i <= Math.floor(x1 / 32); i++) { const k = j * 4096 + i; let l = m.get(k); if (!l) m.set(k, (l = [])); l.push(b); } } return (c.grid = m);
  }
  W.grid = grid;
  const inRing = (a, i0, i1, x, z) => { let hit = false; for (let i = i0, j = i1 - 1; i < i1; j = i++) { const xi = a[i * 2], zi = a[i * 2 + 1], xj = a[j * 2], zj = a[j * 2 + 1]; if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) hit = !hit; } return hit; };
  W.cityAt = (lat, lon) => { const s = 2 ** 14; return W.cities.get(Math.floor(merc.x(lon) * s) + '/' + Math.floor(merc.y(lat) * s)); };
  /* inside the walls of house b? A courtyard counts as outside */
  W.inside = (c, b, x, z) => { const o = c.o; if (!inRing(o.ring, o.start[b], o.start[b + 1], x, z)) return false; if (o.hown) for (let h = o.hown[b]; h < o.hown[b + 1]; h++) if (inRing(o.hole, o.hstart[h], o.hstart[h + 1], x, z)) return false; return true; };
  W.houseAt = (c, x, z) => { const l = grid(c).get(Math.floor(z / 32) * 4096 + Math.floor(x / 32)); if (l) for (const b of l) if (W.inside(c, b, x, z)) return b; return -1; }; // which house of a block stands on this spot, in the block's own metres
  /* a house that the time machine has not built yet is not there */
  W.standing = (c, b) => !(U.uYear.value < 9000 && c.years && c.years[b] > U.uYear.value);
  W.buildingAt = (lat, lon) => { const c = W.cityAt(lat, lon); if (!c || !c.ready) return null; const p = c.frame.toWorld(lat, lon, 0, [0, 0, 0]), l = grid(c).get(Math.floor(p[2] / 32) * 4096 + Math.floor(p[0] / 32)); let best = null; if (l) for (const b of l) if (W.inside(c, b, p[0], p[2]) && W.standing(c, b)) { const top = c.o.info[b * 8 + 1]; if (!best || top > best.top) best = { city: c, b, top, base: c.o.info[b * 8], height: c.o.info[b * 8 + 7], x: p[0], z: p[2] }; } return best; };
  /* give every building of a block a year (0 = unknown) */
  W.setYears = (c, years) => { c.years = years; if (!c.cells) return; const a = new Float32Array(c.o.pos.length / 4), o = c.o.info; for (let b = 0; b < c.count; b++) a.fill(years[b], o[b * 8 + 2], o[b * 8 + 2] + o[b * 8 + 3]); const y = new T.BufferAttribute(a, 1); for (const q of c.cells) q.m.geometry.setAttribute('aYear', y); };

  /* ---- what the layers drape over the ground ---- */
  const drapes = new Map();
  function sendDrapes(pictures) { const l = [...drapes.values()].map(({ seen, ...o }) => o).sort((a, b) => (a.order || 0) - (b.order || 0)); tell({ type: 'overlays', list: l, v: ++W.version }); if (pictures) laid = W.version; W.past = l.some(o => o.past); /* a map or a photo of another year lies there: nothing of today beside it (js/worker.js, layers/time.js) */ U.uGlow.value = Math.max(0, ...l.map(o => o.glow || 0)); U.uCity.value = l.some(o => o.emit) ? 0.95 : 0; U.uGhost.value = Math.max(0, ...l.map(o => o.ghost || 0)); W.photo = l.some(o => o.roofs); U.uRoofs.value = W.photo ? 1 : 0; } // roofs: an aerial photo sharp enough to show the roofs, which the houses then wear (js/gfx.js)
  W.drape = o => { const id = 'd' + nextId++, box = o.area && [merc.x(o.area[0]), merc.y(o.area[3]), merc.x(o.area[2]), merc.y(o.area[1])]; drapes.set(id, { ...o, id, box }); sendDrapes(!!o.url); const seen = { hit: 0, miss: 0, under: 0 }; drapes.get(id).seen = seen; return { seen, set: p => { if (!drapes.has(id)) return; Object.assign(drapes.get(id), p); sendDrapes(); }, shapes: d => { tell({ type: 'shapes', id, data: d, v: ++W.version }); }, off: () => { if (drapes.delete(id)) { tell({ type: 'shapes', id, data: null }); sendDrapes(!!o.url); } } }; };
  W.pois = (x, y) => ask(owner(14, x, y), { type: 'pois', x, y });
  W.waters = (z, x, y) => ask(pool[Math.abs(x * 7 + y * 13) % pool.length], { type: 'waters', z, x, y }); W.relief = (z, x, y) => ask(pool[Math.abs(x * 7 + y * 13) % pool.length], { type: 'relief', z, x, y });
  W.shows = (o, lat, lon) => ask(pool[Math.abs(Math.round(lat * 200) * 7 + Math.round(lon * 200) * 13) % pool.length], { type: 'shows', o, lat, lon }); // whether a sheet that only a worker can read shows anything at a spot: layers/time.js
  W.walk = (a, b) => { const s = 2 ** 14; return ask(owner(14, Math.floor(merc.x(a[1]) * s), Math.floor(merc.y(a[0]) * s)), { type: 'walk', a, b }); }; // the way on foot from one spot to another: js/folk.js
  W.chart = (lat, lon, side, w, h, dot) => { const s = 2 ** 14, at = v => Math.max(0, Math.min(s - 1, Math.floor(v * s))); return ask(owner(14, at(merc.x(lon)), at(merc.y(lat))), { type: 'chart', lat, lon, side, w, h, dot }); }; // a small drawn map: js/atlas.js
  W.plot = (lat, lon, side, n) => { const s = 2 ** 14; return ask(owner(14, Math.floor(merc.x(lon) * s), Math.floor(merc.y(lat) * s)), { type: 'plot', lat, lon, side, n }); }; // what the map has on each cell of a square: js/sim.js
  W.held = q => ask(pool[Math.abs(q.x * 7 + q.y * 13) % pool.length], { type: 'held', ...q }); // what lies in one square of a very large file of tiles: H.tiles in js/layers.js
  W.features = q => ask(pool[Math.abs(q.x * 7 + q.y * 13) % pool.length], { type: 'features', ...q });

  /* ---- keep up with the camera ---- */
  /* what does not depend on the place: the workers, and where the newest map lies. Under way before it is known where the page opens */
  const planet = () => OW.net.json('https://tiles.openfreemap.org/planet', { keep: 43200, tries: 1, timeout: 12000, hurry: 1500 /* everything else waits for this one */ });
  W.prepare = () => { if (!pool.length) startWorkers(); planet().catch(() => {}); };
  /* silent: called when the map server gives no answer. It is asked again, for as long as it takes: at once when the line is there again or somebody
     comes back to the page, else after two, four, eight seconds and so on. Until 30 December 2026 the page gave up after two tries and wanted to be loaded anew */
  W.init = async (silent = () => {}) => {
    W.prepare(); cityMaterials(); W.tick = 0;
    let tj = null; for (let a = 0; !tj; a++) { try { tj = await planet(); if (!tj || !Array.isArray(tj.tiles) || !tj.tiles[0]) { tj = null; throw new Error('no map named'); } } catch (e) { console.info('[map]', e.message || e); silent(e); await OW.awake.line(Math.min(30000, 2000 * 2 ** a)); } } W.source = tj.tiles[0];
    const font = (f, range) => [new URL('fonts/' + f, document.baseURI).href, range]; // the workers paint street names and need the lettering themselves
    tell({ type: 'config', cfg: { raw: OW.gfx.raw, small: matchMedia('(pointer: coarse)').matches, /* a phone or a tablet: less is kept at hand */ vector: W.source, page: /^http/.test(location.protocol) ? location.origin + '/' : '', winter: OW.sky.winter(OW.cam.lat, OW.time.ms()), fonts: [font('sofiasans-latin.woff2', 'U+0000-00FF, U+0131, U+0152-0153, U+2000-206F'), font('sofiasans-latin-ext.woff2', 'U+0100-02BA, U+1E00-1E9F, U+1EF2-1EFF')] } }); W.started = true;
  };
  /* a block of houses: straight away with the roof shapes this browser already knows, later once more if OpenStreetMap has better ones */
  function askCity(c, tags, extra = c.extra) {
    const p = owner(14, c.x, c.y); c.busy = true; c.tags = tags;
    return ask(p, { type: 'city', x: c.x, y: c.y, tags, extra }).then(o => { c.busy = false; if (W.cities.get(c.k) === c) { c.drawn = o.drawn; c.filled = o.filled; if (extra && o.looked) c.extra = extra; buildCity(c, o); if (o.filled && !W.traced) { W.traced = true; if (OW.ui && OW.ui.credits) OW.ui.credits(); } } return o; }, e => { c.busy = false; c.retry = performance.now() + 6000; W.lastError = e.message; });
  }
  /* What the files of the Overture Maps Foundation know of the houses: outlines that OpenStreetMap lacks (fill), and the
     shapes, colours and heights of roofs (js/osm.js). Which file is the newest changes every month; their catalogue names it. */
  let newest = null; const overture = () => newest || (newest = OW.net.json('https://stac.overturemaps.org/catalog.json', { keep: 86400, tries: 1, timeout: 12000 }).then(j => { if (!/^\d{4}-\d\d-\d\d\.\d+$/.test(j.latest || '')) throw new Error('no release named'); return `https://overturemaps-extras-us-west-2.s3.us-west-2.amazonaws.com/tiles/${j.latest}/buildings.pmtiles`; }).catch(e => { newest = null; throw e; }));
  W.spans = (x, y) => ask(owner(14, x, y), { type: 'spans', x, y }); /* the bridges of a block (js/bridges.js) */
  W.roofText = async (x, y) => { const o = await ask(owner(14, x, y), { type: 'roofs', url: await overture(), x, y }); if (o.text && !W.traced) { W.traced = true; if (OW.ui && OW.ui.credits) OW.ui.credits(); } return o.text; };
  function startCity(c) { c.busy = true; const R = OW.osm; (R ? R.known(c.x, c.y) : Promise.resolve(null)).then(t => { if (t !== null) c.roofs = 2; askCity(c, t); }, () => askCity(c, null)); }
  let roofBusy = false, roofAt = 0;
  function roofs(cam, now) { // one block at a time, the nearest first, and only when you are low and unhurried
    const R = OW.osm; if (!R || roofBusy || cam.flight || cam.agl > 1500 || cam.speed > 90 || now < roofAt) return; let best = null;
    for (const c of W.cities.values()) if (c.ready && !c.busy && !c.roofs && c.d < 650 && now > (c.roofRetry || 0) && (!best || c.d < best.d)) best = c;
    if (!best) return; roofBusy = true; best.roofs = 1;
    R.roofs(best.x, best.y).then(t => { roofBusy = false; best.roofs = 2; if (t && t.length > 12 && W.cities.get(best.k) === best) askCity(best, t); }, () => { roofBusy = false; best.roofs = 0; best.roofRetry = performance.now() + 90000; roofAt = performance.now() + 10000; });
  }
  /* Where the map knows few houses (much of India, most villages of the world), the outlines that Google and Microsoft
     traced from the air and gave away are added: one block at a time, the nearest first, when you are low and unhurried,
     and only for blocks with fewer than nine hundred drawn houses. In Latin America, Africa, South and South-East Asia, where
     Google traced every town, it is three thousand: round Plaza Armenia in Buenos Aires OpenStreetMap has 1,100 houses, and
     11,500 more are known from the air (2 January 2027). W.fill = false switches this off. */
  let fillBusy = false, fillAt = 0; W.fill = true; const TRACED = [[-118, 7, -97, 32.5], [-97, 7, -86, 22], [-86, 10, -59, 24.4], [-82, -56, -34, 13], [-18.5, -35.5, 52, 35.7], [60, -11, 98, 37.5], [98, -11, 127, 22.3]], thin = (W.thin = (la, lo) => (TRACED.some(b => lo > b[0] && la > b[1] && lo < b[2] && la < b[3]) ? 3000 : 900));
  function fill(cam, now) {
    if (!W.fill || fillBusy || cam.flight || cam.agl > 2500 || cam.speed > 120 || now < fillAt) return; let best = null;
    for (const c of W.cities.values()) if (c.ready && !c.busy && c.fill !== 2 && c.drawn < thin(c.lat, c.lon) && c.d < 1100 && (!best || c.d < best.d)) best = c; if (!best) return; fillBusy = true;
    overture().then(u => askCity(best, best.tags, u)).then(o => { fillBusy = false; best.fill = 2; if (o && !o.looked) { best.tries = (best.tries || 0) + 1; if (best.tries < 3) best.fill = 0; fillAt = performance.now() + 20000 * best.tries; } }, () => { fillBusy = false; fillAt = performance.now() + 120000; });
  }
  let clock = 1; // the first pieces are asked for with the very first step
  W.update = (dt, cam) => {
    if (!W.started) return; const c3 = OW.view.camera, now = performance.now(); clock += dt; U.uPast.value += ((W.past ? 1 : 0) - U.uPast.value) * Math.min(1, dt * 4);
    // textures go to the graphics card a few at a time, so arriving tiles never cause a stutter
    for (let n = 0, most = Math.max(cam.flight ? 3 : 2, Math.round(dt * (W.settled ? 130 : 420))); n < most && arrived.length; n++) { /* reckoned by the time that has passed: where few pictures are drawn, on a slow phone or behind another window, as many arrive in a second as elsewhere */ const [t, o, ver, re] = arrived.shift(); if (o.wait) { /* the old map for it is still on its way: it stays as it is, and is asked for again in a moment */ t.state = 0; t.waits = (t.waits || 0) + 1; t.retry = now + 250 * t.waits; n--; continue; } let photo = false, over = -1e9, late = false; for (const [id, ok] of o.sheets) { if (ok < 0) { late = true; continue; } const d = drapes.get(id); if (d && d.seen) d.seen[ok === 2 ? 'under' : ok ? 'hit' : 'miss']++; /* under: another picture hides it here, so it was not asked for */ if (d && ok === 1 && d.solid && (d.order || 0) >= over) { over = d.order || 0; photo = !!d.roofs; } } /* photo: the picture that lies on top here is an aerial photo, so the roofs may wear it; an old map laid over it is no roof */ t.state = 0; t.fails = 0; W.paint.push(o.ms); if (W.paint.length > 60) W.paint.shift(); if (W.tiles.get(t.k) !== t) { if (o.image.close) o.image.close(); n--; continue; } const got = o.sheets.map(q => q.join(':')).join(); if (re && late && t.got === got) { if (o.image.close) o.image.close(); n--; } /* nothing new has come for it */ else finish(t, o, re, photo); t.got = got; t.rough = !!o.rough; t.painted = o.rough ? -1 : Math.max(ver, o.v || 0); t.lates = late ? (t.lates || 0) + 1 : 0; if (late && t.lates < 40) { t.painted = -1; t.retry = now + Math.min(5000, 700 + 600 * t.lates); } /* a server that is slow to answer: the ground is here already, and is painted again when that picture may have come */ }
    if (clock < 0.09) return; clock = 0; W.tick++;
    pm.multiplyMatrices(c3.projectionMatrix, c3.matrixWorldInverse); frustum.setFromProjectionMatrix(pm);
    const px = (innerHeight * OW.view.lod) / (2 * Math.tan((cam.fov * G.D2R) / 2)), rush = cam.flight && cam.flight.t < 0.7 ? 0.5 : W.settled ? 1 : 0.62, K = Math.min(2.1, (px / 620) * W.quality * rush), top = 18; // coarser while rushing past, and for the first picture
    // forgetting comes first, so that no tile is dropped between being chosen and being drawn
    if (W.tick % 12 === 0) { const all = [...W.tiles.values()]; let held = 0; for (const t of all) if (t.mesh) held++; if (held > 200 || all.length > 1200) { all.sort((a, b) => a.used - b.used); for (const t of all) { if (held <= 170 && W.tiles.size <= 800) break; if (t.used < W.tick - 20 && t.state === 0 && t.z > 1) { if (t.mesh) held--; drop(t); } } } W.stats.held = held; for (const c of W.cities.values()) if (c.used < W.tick - 120 && !c.busy) dropCity(c); }
    show = []; wish = []; blurs = 0; let roots = 0;
    for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) { const t = tile(1, x, y); t.used = W.tick; t.d = gap(t, cam); if (t.mesh) { roots++; visit(t, cam, K, top); } else { const on = seen(t, cam); if (on || finer.get(t.k)) want(t, 0.2, cam, K, top, -1, on); if (!on) wish.push([3.4, t, LATER]); } }
    /* The ground one stands on, or will stand on when a flight ends, comes before all other ground, at every level at once: how high the eye is and what is
       set down hang on it. In its turn it would come after some fifty coarser pieces, and one would stand tens of metres too high or too low for ten seconds and more */
    { const f = cam.flight, la = f ? f.b[0] : cam.lat, up = f ? f.h1 : cam.agl; if (Math.abs(la) < 85 && up < 9000) { const mx = merc.x(f ? f.b[1] : cam.lon), my = merc.y(la); for (let z = W.settled ? 2 : 10; z <= (up < 2500 ? 15 : up < 5000 ? 14 : 13); z++) { const s = 2 ** z, t = tile(z, Math.min(s - 1, Math.max(0, Math.floor(mx * s))), Math.floor(my * s)); t.used = W.tick; if (!t.mesh) wish.push([z * 0.01 - 5, t]); } } }
    let deep = 0; for (const t of W.tiles.values()) { if (!t.mesh) continue; if ((t.mesh.visible = t.pick === W.tick && !beyond(t, cam))) { t.mesh.material.uniforms.uPale.value = W.past && !t.past ? 1 : 0; /* its picture is of today: paper, until the old map has come */ const i = indexFor(t.mask, !(t.z < 6 || t.d < t.S * 0.4)); if (t.mesh.geometry.index !== i) t.mesh.geometry.setIndex(i); } }
    if (W.heightAt(cam.lat, cam.lon) !== null) deep = W.heightZ; /* how fine the ground is that lies under one, also under one who hovers high above it: until 30 December 2026 that counted only for whoever stood on it, and for all others the curtain stayed down for the full quarter of a minute */
    const [near, R1] = cityList(cam); let built = 0;
    for (const [d, x, y, S] of near) { const k = x + '/' + y; let c = W.cities.get(k); if (!c) { const s = 2 ** 14, lat = merc.lat((y + 0.5) / s), lon = merc.lon((x + 0.5) / s); c = { k, x, y, S, lat, lon, frame: new G.Frame(lat, lon), roofs: 0 }; W.cities.set(k, c); } c.used = W.tick; c.d = d; if (!c.busy && !c.ready && now > (c.retry || 0)) wish.push([0.9 + d / 900, c, HOUSES]); }
    wish.sort((a, b) => a[0] - b[0]); let started = 0, missing = 0, close = 0, homes = 0, due = 0;
    const most = W.settled ? 10 : 24; for (const [p, t, kind] of wish) {
      if (kind === DUE) due++; else if (p < 9) { missing++; if (kind === HOUSES) homes++; } if (p < 3 && !kind) close++; if (started > most || (!W.settled && ((kind && blurs) || kind >= FULL))) continue; /* first the ground one sees: the workers have their hands full with it */
      if (kind === HOUSES) { if (owner(14, t.x, t.y).busy >= (W.settled ? 5 : 14)) continue; started++; startCity(t); }
      else if (t.state === 0 && now > (t.retry || 0) && fetchGround(t)) started++;
    }
    W.stats.waiting = wish.length; W.stats.missing = missing; W.stats.due = due; W.stats.homes = homes; /* so many of them are blocks of houses */ W.stats.ground = show.length; W.stats.depth = deep;
    { let h = 0; for (const t of show) h = (Math.imul(h, 31) + t.z * 7 + t.x * 13 + t.y * 17 + t.mask) | 0; W.sig = W.painted + ':' + h; } // changes whenever the ground looks different: other tiles drawn, or a new picture on one
    /* enough of the ground stands to lift the curtain: what is under one is nearly as fine as it will get, and nothing in the picture is a hole or a mere blur. The rest comes while one looks */
    if (!W.settled && show.length && !blurs && deep >= Math.min(13, Math.ceil(Math.log2((40075017 * K * Math.max(0.05, Math.cos(cam.lat * G.D2R))) / Math.max(1, cam.agl))))) W.settled = true;
    W.stats.blurs = blurs; W.stats.close = close; W.stats.roots = roots;
    // houses thin out with distance, in steps that do not flip back and forth; trees thin out one by one
    U.uStand.value = 1 - OW.sky.smooth(4300, 5500, cam.agl);
    let nt = 0; const qa = 800 * W.quality, qb = 1700 * W.quality;
    for (const c of W.cities.values()) if (c.ready) {
      c.group.visible = c.d < R1 * (c.group.visible ? 1.32 : 1.22) && c.used > W.tick - 25; built += c.count; const p = c.frame.toWorld(cam.lat, cam.lon, cam.h, [0, 0, 0]); p[1] -= c.o.y0;
      if (c.cells) for (const q of c.cells) { const r = Math.hypot(p[0] - q.mid.x, p[1] - q.mid.y, p[2] - q.mid.z) - q.r; let k = q.k || 1; if (k === 3) { if (r > qa * 1.07) k = r > qb * 1.07 ? 1 : 2; } else if (k === 2) { if (r < qa * 0.93) k = 3; else if (r > qb * 1.07) k = 1; } else if (r < qb * 0.93) k = r < qa * 0.93 ? 3 : 2; q.k = k; q.m.geometry.setDrawRange(q.L[0], q.L[k] - q.L[0]); q.m.visible = q.L[k] > q.L[0]; }
      for (const t of c.trees) { const d = Math.hypot(p[0] - t.c.x, p[1] - t.c.y, p[2] - t.c.z) - c.S / 8, f = d < 150 ? 1 : d < 700 ? 1 - ((d - 150) / 550) * 0.5 : d < 1600 ? 0.5 - ((d - 700) / 900) * 0.3 : 0.2; t.close = d < (t.close ? 255 : 225) * W.quality; t.near.visible = t.close && !W.past; t.far.visible = !t.close && !W.past /* the trees that stand there today */ && d < 2600 * W.quality; const n = Math.ceil(t.n * f * Math.min(1, 0.4 + 0.6 * W.quality)); t.near.geometry.instanceCount = t.far.geometry.instanceCount = n; if (c.group.visible) nt += n; }
    }
    W.stats.buildings = built; W.stats.trees = nt;
    OW.sky.urban = Math.min(1, built / 5000) * (cam.agl > 5200 ? 0.6 : 1);
    if (W.tick % 4 === 0) roofs(cam, now); else if (W.tick % 4 === 2) fill(cam, now);
  };
  W.busy = () => W.stats.missing || 0;
  /* the layers that are on from the start have been laid, or it is not known where one is: nothing more to wait for (js/main.js) */
  W.laid = () => tell({ type: 'laid' });
  /* somebody is back after a while, or the line is: whatever was asked for is asked for anew, and whatever failed is tried again now */
  W.wake = () => { tell({ type: 'wake' }); for (const t of W.tiles.values()) { t.fails = 0; t.retry = 0; } for (const c of W.cities.values()) { c.retry = c.roofRetry = 0; } roofAt = fillAt = 0; };
  /* nobody has looked for a while: the workers let go of what they only keep at hand. all: a phone, which also gives back the ground and the houses that are not in the picture */
  W.rest = all => { tell({ type: 'rest' }); if (!all) return; for (const t of [...W.tiles.values()]) if (t.pick !== W.tick && t.openTick !== W.tick && t.state === 0 && t.z > 1) drop(t); for (const c of [...W.cities.values()]) if (!c.busy && c.group && !c.group.visible) dropCity(c); };
  /* the graphics card was reset: forget everything it held and stream it again, a little lighter */
  W.restart = () => { for (const t of [...W.tiles.values()]) drop(t); for (const c of [...W.cities.values()]) if (c.group) dropCity(c); arrived.length = 0; W.version++; W.settled = false; W.quality = Math.max(0.55, W.quality - 0.15); };
  /* some fifty more files run after this one. Meanwhile the workers can read their part, and the address of the newest map can be on its way */
  if (typeof Worker === 'function' && document.getElementById('world')) W.prepare();
})();
