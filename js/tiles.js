/* Open World: cities that hand out their 3D model as "3D Tiles".

   Prague serves its photographed city in the format of one maker (Esri I3S, read by js/mesh.js). Most other cities use an
   open standard, 3D Tiles of the Open Geospatial Consortium: a tree written down in a file tileset.json, whose branches may
   lie in further files of the same kind, and pieces that are glTF models packed with Draco. This file reads such trees and
   such pieces. What is drawn when, and how pieces come and go, is the same for both kinds and stays in js/mesh.js.

   A city of this kind is one line in the table there, with tiles: true and
     url     its tileset.json, or a list of them if the model comes in parts that lie side by side
     sets    instead of url: a tileset.json that lists many towns, each with a tileset of its own (Japan)
     geoid   how far sea level lies above the ellipsoid that satellites measure from, in metres, at the four corners of
             box (south-west, south-east, north-west, north-east), or the name of a table in data/ for a whole country.
             The pieces give their heights from the ellipsoid, the rest of this world counts from the sea. Leave it out where
             a city wrote its heights above the sea into its model as they are (Helsinki did)
     land    false: the model holds houses only and stands on this world's own ground (Japan). Otherwise the model is one
             photographed surface and takes the place of the ground as well (Helsinki)
             There only the finest pieces hold every house. The coarser ones hold the fifteen or twenty largest, so the
             drawn houses stay beside those (js/mesh.js). complete: true says that here every piece holds every house
     apart   true: its tree holds towns that lie far apart, so inside its box there may be nothing for miles
     fine    how many dots wide a piece may look, at the least, before its finer ones take over (380 if not said)

   Read: b3dm and glb pieces of glTF 2 and glTF 1 with triangles, several of them in one file (cmpt), Draco or plain, one
   picture for each material (JPEG, PNG, WebP), plain colours and colours in the corners. Not read: implicit trees, points,
   copies of one model at many places (i3dm), Meshopt and KTX2.
   Draco's own decoder (js/vendor-draco.js, Google, Apache 2.0) is half a megabyte, so it is fetched only when a city
   needs it. It is the plain JavaScript build: the page's safety line allows no other kind of code. */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, A = 6378137, F = 1 / 298.257223563, E2 = F * (2 - F), B = A * (1 - F), EP = (A * A - B * B) / (B * B);

  /* ---- the worker: fetches one piece, unpacks it, and turns its corners into metres round the middle of the piece ---- */
  const worker = function () {
    const R = 6371008.8, D = Math.PI / 180, A = 6378137, F = 1 / 298.257223563, E2 = F * (2 - F), B = A * (1 - F), EP = (A * A - B * B) / (B * B), jobs = new Map();
    const KIND = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, FULL = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535, 5125: 4294967295, 5126: 1 }, WIDE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }, PLASTER = [0.62, 0.59, 0.54];
    /* a picture painted by the processor, as large as asked. Safari on a Mac gets these instead of finished bitmaps: see raw in js/gfx.js */
    const flat = (b, w, h) => { const c = new OffscreenCanvas(w, h), x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'medium'; x.drawImage(b, 0, 0, w, h); shut(b); return c; }, shut = b => { if (b && b.close) b.close(); };
    let pending = null; const draco = () => pending || (pending = new Promise(yes => { self.DracoDecoderModule({ onModuleLoaded: d => yes({ d }) }); })); /* the module pretends to be a promise itself, so it travels wrapped */
    const words = (b, o, n) => new TextDecoder().decode(new Uint8Array(b, o, n));
    const times = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
    const placing = n => { if (n.matrix) return n.matrix; const [x, y, z, w] = n.rotation || [0, 0, 0, 1], s = n.scale || [1, 1, 1], t = n.translation || [0, 0, 0]; return [(1 - 2 * (y * y + z * z)) * s[0], 2 * (x * y + z * w) * s[0], 2 * (x * z - y * w) * s[0], 0, 2 * (x * y - z * w) * s[1], (1 - 2 * (x * x + z * z)) * s[1], 2 * (y * z + x * w) * s[1], 0, 2 * (x * z + y * w) * s[2], 2 * (y * z - x * w) * s[2], (1 - 2 * (x * x + y * y)) * s[2], 0, t[0], t[1], t[2], 1]; };

    /* a glTF of the first kind names its parts where the second counts them: it is written over into the second */
    function counted(g) {
      const at = k => new Map(Object.keys(g[k] || {}).map((n, i) => [n, i])), all = (k, fn) => Object.values(g[k] || {}).map(fn), V = at('bufferViews'), A = at('accessors'), I = at('images'), X = at('textures'), P = at('materials'), M = at('meshes'), N = at('nodes'), S = at('scenes');
      return { asset: g.asset || {}, extensions: g.extensions, bufferViews: all('bufferViews', v => v), accessors: all('accessors', a => ({ ...a, bufferView: V.get(a.bufferView) })), images: all('images', i => { const b = (i.extensions || {}).KHR_binary_glTF || {}; return { bufferView: V.get(b.bufferView), mimeType: b.mimeType || 'image/jpeg' }; }), textures: all('textures', t => ({ source: I.get(t.source) })),
        materials: all('materials', m => { const c = ((m.extensions || {}).KHR_materials_common || {}).values || m.values || {}, t = Object.values(c).find(x => typeof x === 'string' && X.has(x)), d = c.diffuse || c.u_diffuse; return { pbrMetallicRoughness: t !== undefined ? { baseColorTexture: { index: X.get(t) } } : { baseColorFactor: Array.isArray(d) ? d : [1, 1, 1, 1] } }; }),
        meshes: all('meshes', m => ({ primitives: m.primitives.map(p => ({ mode: p.mode, indices: A.get(p.indices), material: P.get(p.material), attributes: Object.fromEntries(Object.entries(p.attributes).map(([k, a]) => [k.replace(/^TEXCOORD0$/, 'TEXCOORD_0').replace(/^COLOR$/, 'COLOR_0'), A.get(a)])) })) })),
        nodes: all('nodes', n => ({ ...n, mesh: undefined, meshes: (n.meshes || []).map(m => M.get(m)), children: (n.children || []).map(c => N.get(c)) })), scenes: all('scenes', s => ({ nodes: s.nodes.map(n => N.get(n)) })), scene: S.get(g.scene) };
    }
    /* two older ways of saying which picture a material wears, written over into today's */
    const painted = m => { const x = m.extensions || {}, t = x.KHR_techniques_webgl, s = x.KHR_materials_pbrSpecularGlossiness; if (!t && !s) return m; const v = t ? Object.values(t.values || {}) : [s.diffuseTexture, s.diffuseFactor], pic = v.find(q => q && q.index !== undefined), col = v.find(q => Array.isArray(q) && q.length === 4); return { pbrMetallicRoughness: { ...(pic ? { baseColorTexture: { index: pic.index } } : {}), baseColorFactor: col || [1, 1, 1, 1] } }; };
    /* the file: maybe several in one (cmpt), maybe a b3dm wrapped round it, then a glTF with its text and its numbers */
    function open(b) {
      const v = new DataView(b); let o = 0, rtc = null; const kind = v.getUint32(0, true);
      if (kind === 0x74706d63) { const l = []; for (let k = 0, p = 16; k < v.getUint32(12, true) && p + 12 < b.byteLength; k++) { const n = v.getUint32(p + 8, true); if ([0x6d643362, 0x74706d63, 0x46546c67].includes(v.getUint32(p, true))) l.push(...open(b.slice(p, p + n))); p += Math.max(12, n); } return l; } /* what else such a bundle may hold (outlines for clicks, copies, points) is passed over */
      if (kind === 0x6d643362) { const l = [12, 16, 20, 24].map(k => v.getUint32(k, true)); if (l[0] > 1) { const t = JSON.parse(words(b, 28, l[0])), c = t.RTC_CENTER; if (Array.isArray(c)) rtc = c; else if (c && c.byteOffset !== undefined) rtc = [0, 4, 8].map(k => v.getFloat32(28 + l[0] + c.byteOffset + k, true)); } o = 28 + l[0] + l[1] + l[2] + l[3]; }
      const age = v.getUint32(o + 4, true); if (v.getUint32(o, true) !== 0x46546c67 || (age !== 1 && age !== 2)) throw new Error('a kind of piece this page cannot read');
      const n = v.getUint32(o + 12, true), t = JSON.parse(words(b, o + 20, n)), g = age === 1 ? counted(t) : { ...t, materials: (t.materials || []).map(painted) }; if (g.extensions && g.extensions.CESIUM_RTC) rtc = g.extensions.CESIUM_RTC.center;
      return [{ g, b, bin: o + 20 + n + (age === 1 ? 0 : 8), rtc: rtc || [0, 0, 0] }];
    }
    /* one list of numbers of a glTF, as plain floats (or whole numbers, for the order of corners) */
    function list(f, i, whole) {
      const a = f.g.accessors[i], v = a.bufferView === undefined ? null : f.g.bufferViews[a.bufferView], K = KIND[a.componentType], w = WIDE[a.type], z = K.BYTES_PER_ELEMENT, out = whole ? new Uint32Array(a.count * w) : new Float32Array(a.count * w); if (!v) return out;
      const from = f.bin + (v.byteOffset || 0) + (a.byteOffset || 0), step = a.byteStride || v.byteStride || z * w, full = a.normalized && !whole ? FULL[a.componentType] : 1, src = new K(f.b.slice(from, from + step * (a.count - 1) + z * w)), hop = step / z;
      for (let k = 0; k < a.count; k++) for (let c = 0; c < w; c++) out[k * w + c] = src[k * hop + c] / full; return out;
    }
    async function part(f, p) { // the corners, the picture's corners, the colours and the order of the triangles of one part
      const e = p.extensions && p.extensions.KHR_draco_mesh_compression, a = p.attributes;
      if (!e) return { pos: list(f, a.POSITION), uv: a.TEXCOORD_0 === undefined ? null : list(f, a.TEXCOORD_0), col: a.COLOR_0 === undefined ? null : list(f, a.COLOR_0), wide: a.COLOR_0 === undefined ? 0 : WIDE[f.g.accessors[a.COLOR_0].type], idx: p.indices === undefined ? null : list(f, p.indices, true) };
      const { d } = await draco(), v = f.g.bufferViews[e.bufferView], raw = new Int8Array(f.b, f.bin + (v.byteOffset || 0), v.byteLength), dec = new d.Decoder(), m = new d.Mesh();
      try {
        const st = dec.DecodeArrayToMesh(raw, raw.byteLength, m); if (!st.ok() || !m.ptr) throw new Error('a piece that does not unpack: ' + st.error_msg());
        const n = m.num_points(), get = key => { if (e.attributes[key] === undefined) return null; const at = dec.GetAttributeByUniqueId(m, e.attributes[key]), w = at.num_components(), bytes = n * w * 4, ptr = d._malloc(bytes); dec.GetAttributeDataArrayForAllPoints(m, at, d.DT_FLOAT32, bytes, ptr); const o = new Float32Array(d.HEAPF32.buffer, ptr, n * w).slice(); d._free(ptr); o.wide = w; return o; };
        const pos = get('POSITION'), uv = get('TEXCOORD_0'), col = get('COLOR_0'), nf = m.num_faces(), bytes = nf * 12, ptr = d._malloc(bytes); dec.GetTrianglesUInt32Array(m, bytes, ptr); const idx = new Uint32Array(d.HEAPF32.buffer, ptr, nf * 3).slice(); d._free(ptr);
        return { pos, uv, col, wide: col ? col.wide : 0, idx };
      } finally { d.destroy(m); d.destroy(dec); }
    }
    async function piece(m, signal) {
      const r = await fetch(m.geo, { signal }); if (!r.ok) throw new Error('HTTP ' + r.status); const files = open(await r.arrayBuffer()), parts = [], [cx, cy] = m.c, lat0 = cy * D, sc = Math.sin(lat0), cc = Math.cos(lat0), T = m.at, [n0, nx, ny] = m.sea;
      for (const f of files) { const g = f.g; const visit = async (i, M) => { const n = g.nodes[i], W = times(M, placing(n)); for (const k of n.meshes || (n.mesh !== undefined ? [n.mesh] : [])) for (const p of g.meshes[k].primitives) if (p.mode === undefined || p.mode === 4) parts.push({ ...(await part(f, p)), f, M: W, mat: (g.materials || [])[p.material] || {} }); for (const k of n.children || []) await visit(k, W); };
        const top = g.scenes && g.scenes.length ? g.scenes[g.scene || 0].nodes : g.nodes.map((n, i) => i), I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; for (const i of top) await visit(i, I); }
      /* the pictures: usually one; several are laid side by side into one, so that a piece stays one call to the graphics card */
      const pics = []; for (const p of parts) { const b = p.mat.pbrMetallicRoughness, t = b && b.baseColorTexture; p.pic = -1; if (!t || !p.uv || t.texCoord) continue; const x = p.f.g.textures[t.index], w = x.extensions && x.extensions.EXT_texture_webp, s = w ? w.source : x.source; if (s === undefined || !p.f.g.images[s] || p.f.g.images[s].bufferView === undefined) continue; let k = pics.findIndex(q => q.f === p.f && q.s === s); if (k < 0) k = pics.push({ f: p.f, s }) - 1; p.pic = k; }
      const textured = p => p.pic, used = pics.map((q, i) => i), side = Math.max(1, Math.ceil(Math.sqrt(used.length))), cap = Math.floor(m.cap / side), maps = [];
      for (const i of used) { const { f, s: n } = pics[i], im = f.g.images[n], v = f.g.bufferViews[im.bufferView], blob = new Blob([new Uint8Array(f.b, f.bin + (v.byteOffset || 0), v.byteLength)], { type: im.mimeType }), o = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }; let bm = await createImageBitmap(blob, o); const k = Math.min(1, cap / bm.width, cap / bm.height) * (m.half && bm.width > 256 ? 0.5 : 1); if (k < 1) { const w = Math.max(1, Math.round(bm.width * k)), h = Math.max(1, Math.round(bm.height * k)); if (m.raw) bm = flat(bm, w, h); else { const s = await createImageBitmap(bm, { resizeWidth: w, resizeHeight: h, resizeQuality: 'medium' }); bm.close(); bm = s; } } maps.push(bm); }
      let bm = maps[0] || null, W = 1, H = 1; const cells = new Map(); if (maps.length > 1) { W = Math.max(...maps.map(b => b.width)) * side; H = Math.max(...maps.map(b => b.height)) * Math.ceil(maps.length / side); const cv = new OffscreenCanvas(W, H), x = cv.getContext('2d', { willReadFrequently: !!m.raw }); maps.forEach((b, i) => { const px = (i % side) * (W / side), py = Math.floor(i / side) * Math.max(...maps.map(q => q.height)); x.drawImage(b, px, py); cells.set(used[i], [px / W, py / H, b.width / W, b.height / H]); shut(b); }); bm = m.raw ? cv : cv.transferToImageBitmap(); } else if (bm) cells.set(used[0], [0, 0, 1, 1]);
      if (signal.aborted) { shut(bm); throw new Error('dropped'); }
      const total = parts.reduce((s, p) => s + (p.idx ? p.idx.length : p.pos.length / 3), 0), pos = new Float32Array(total * 3), uv = new Float32Array(total * 2), plain = parts.some(p => textured(p) < 0 || p.col || (p.mat.pbrMetallicRoughness || {}).baseColorFactor?.some((c, i) => i < 3 && c < 0.999)), col = plain ? new Uint8Array(total * 4) : null;
      let o = 0, x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9;
      for (const p of parts) {
        const n = p.pos.length / 3, q = new Float64Array(n * 3), M = p.M, up = m.up !== 'Z';
        for (let i = 0; i < n; i++) {
          /* each corner: through the glTF's own placing, from its "up is y" to the Earth's "up is z", to the middle of the piece, and through the tileset's placing: metres from the middle of the Earth */
          const a = p.pos[i * 3], b = p.pos[i * 3 + 1], c = p.pos[i * 3 + 2], gx = M[0] * a + M[4] * b + M[8] * c + M[12], gy = M[1] * a + M[5] * b + M[9] * c + M[13], gz = M[2] * a + M[6] * b + M[10] * c + M[14], ex = p.f.rtc[0] + gx, ey = p.f.rtc[1] + (up ? -gz : gy), ez = p.f.rtc[2] + (up ? gy : gz);
          const X = T ? T[0] * ex + T[4] * ey + T[8] * ez + T[12] : ex, Y = T ? T[1] * ex + T[5] * ey + T[9] * ez + T[13] : ey, Z = T ? T[2] * ex + T[6] * ey + T[10] * ez + T[14] : ez;
          /* from there to latitude, longitude and height above the ellipsoid (Bowring), and from the ellipsoid down to the sea */
          const h0 = Math.hypot(X, Y), th = Math.atan2(A * Z, B * h0), st = Math.sin(th), ct = Math.cos(th), la = Math.atan2(Z + EP * B * st * st * st, h0 - E2 * A * ct * ct * ct), lo = Math.atan2(Y, X), sl = Math.sin(la), cl = Math.cos(la), dl = lo - cx * D, h = h0 * cl + Z * sl - A * Math.sqrt(1 - E2 * sl * sl) - (n0 + nx * (dl / D) + ny * (la / D - cy));
          /* and onto the flat patch round the middle of the piece (east, up, south), on this world's round Earth */
          const r = R + h, cd = Math.cos(dl); q[i * 3] = r * cl * Math.sin(dl); q[i * 3 + 1] = r * (cl * cd * cc + sl * sc) - R; q[i * 3 + 2] = r * (cl * cd * sc - sl * cc);
        }
        const k = p.idx ? p.idx.length : n, cell = cells.get(textured(p)), base = (p.mat.pbrMetallicRoughness || {}).baseColorFactor || [1, 1, 1, 1];
        for (let i = 0; i + 2 < k; i += 3) {
          const t = [0, 1, 2].map(j => (p.idx ? p.idx[i + j] : i + j)); let light = 1, roof = 0, wash = null;
          if (!cell) { /* a face without a photo is a plain colour, darker the further it turns from a sun in the south-west, so that a white house still has edges. White means nobody knows: that is plaster here. A roof is marked, because it can wear the photo on the ground (js/gfx.js) */ const [a, b, c] = t.map(j => j * 3), ux = q[b] - q[a], uy = q[b + 1] - q[a + 1], uz = q[b + 2] - q[a + 2], vx = q[c] - q[a], vy = q[c + 1] - q[a + 1], vz = q[c + 2] - q[a + 2], nx1 = uy * vz - uz * vy, ny1 = uz * vx - ux * vz, nz1 = ux * vy - uy * vx, l = Math.hypot(nx1, ny1, nz1) || 1; light = 0.36 + 0.62 * Math.max(0, (nx1 * -0.45 + ny1 * 0.7 + nz1 * 0.55) / l); roof = ny1 / l > 0.35 ? 255 : 0; if (!p.col && base[0] + base[1] + base[2] > 2.8) wash = PLASTER; else if (p.col && [0, 1, 2].every(c => base[c] * p.col[t[0] * p.wide + c] > 0.93)) wash = PLASTER; }
          for (const j of t) {
            const x = q[j * 3], y = q[j * 3 + 1], z = q[j * 3 + 2]; pos[o * 3] = x; pos[o * 3 + 1] = y; pos[o * 3 + 2] = z; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; if (z < z0) z0 = z; if (z > z1) z1 = z;
            if (cell) { uv[o * 2] = cell[0] + p.uv[j * 2] * cell[2]; uv[o * 2 + 1] = cell[1] + p.uv[j * 2 + 1] * cell[3]; } else uv[o * 2] = uv[o * 2 + 1] = -9; /* -9: no photo here (js/gfx.js) */
            if (col) { for (let c = 0; c < 3; c++) col[o * 4 + c] = Math.round(255 * Math.min(1, Math.max(0, (wash ? wash[c] : base[c] * (p.col ? p.col[j * p.wide + c] : 1)) * light))); col[o * 4 + 3] = roof; }
            o++;
          }
        }
      }
      if (!o) { shut(bm); return { pos: new Float32Array(9), uv: new Float32Array(6), col: null, bm: null, ball: [0, 0, 0, 0.1], box: [0, 0, 0, 0] }; } // a piece with nothing in it: one point, so that it counts as arrived
      return { pos: o === total ? pos : pos.slice(0, o * 3), uv: o === total ? uv : uv.slice(0, o * 2), col: col && (o === total ? col : col.slice(0, o * 4)), bm, ball: [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, Math.hypot(x1 - x0, y1 - y0, z1 - z0) / 2], box: [x0, z0, x1, z1] };
    }
    self.onmessage = async e => {
      const m = e.data; if (m.type === 'drop') { const a = jobs.get(m.id); if (a) a.abort(); return; }
      const ac = new AbortController(); jobs.set(m.id, ac);
      try { const o = await piece(m, ac.signal); if (o.bm && m.raw) { const { width, height } = o.bm, c = o.bm.getContext ? o.bm : flat(o.bm, width, height); o.bm = { width, height, data: c.getContext('2d').getImageData(0, 0, width, height).data }; }
        self.postMessage({ id: m.id, ok: true, ...o }, [o.pos.buffer, o.uv.buffer, ...(o.col ? [o.col.buffer] : []), ...(o.bm ? [o.bm.data ? o.bm.data.buffer : o.bm] : [])]); }
      catch (err) { self.postMessage({ id: m.id, ok: false, error: String((err && err.message) || err) }); }
      jobs.delete(m.id);
    };
  };

  /* ---- where a spot given from the middle of the Earth lies: latitude, longitude, height above the ellipsoid ---- */
  const spot = (X, Y, Z) => { const p = Math.hypot(X, Y), t = Math.atan2(A * Z, B * p), la = Math.atan2(Z + EP * B * Math.sin(t) ** 3, p - E2 * A * Math.cos(t) ** 3), s = Math.sin(la); return [la * G.R2D, Math.atan2(Y, X) * G.R2D, p * Math.cos(la) + Z * s - A * Math.sqrt(1 - E2 * s * s)]; };
  const times = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  const through = (T, p) => (T ? [0, 1, 2].map(r => T[r] * p[0] + T[4 + r] * p[1] + T[8 + r] * p[2] + T[12 + r]) : p);
  /* the space a piece takes up, however its tileset writes it down: a middle (latitude, longitude, height) and a reach in metres */
  function space(v, T) {
    if (v.region) { const [w, s, e, n, lo, hi] = v.region, lat = ((s + n) / 2) * G.R2D; const x = ((e - w) * G.R * Math.cos(lat * G.D2R)) / 2, y = ((n - s) * G.R) / 2; return { lat, lon: ((w + e) / 2) * G.R2D, h: (lo + hi) / 2, r: Math.hypot(x, y, (hi - lo) / 2), reach: [x, y] }; }
    const b = v.box, s = v.sphere, c = through(T, b || s), k = T ? Math.cbrt(Math.abs(T[0] * (T[5] * T[10] - T[6] * T[9]) - T[4] * (T[1] * T[10] - T[2] * T[9]) + T[8] * (T[1] * T[6] - T[2] * T[5]))) : 1, [lat, lon, h] = spot(...c); const r = k * (b ? Math.hypot(...b.slice(3, 12)) : s[3]); return { lat, lon, h, r, reach: [r * 0.7, r * 0.7] };
  }

  /* How far sea level lies above the ellipsoid at a spot: from the four corners of a city's box, or from a table for a
     whole country (data/geoid-*.js: x, y the south-west corner, step in degrees, rows from the south, one letter for each
     spot, low + letter * unit metres). Gives the height and how it changes with longitude and latitude. */
  function seaLevel(def, table) {
    const plain = (lat, lon) => {
      if (Array.isArray(def.geoid)) { const [w, s, e, n] = def.box, u = Math.max(0, Math.min(1, (lon - w) / (e - w))), v = Math.max(0, Math.min(1, (lat - s) / (n - s))), g = def.geoid; return (g[0] * (1 - u) + g[1] * u) * (1 - v) + (g[2] * (1 - u) + g[3] * u) * v; }
      if (!table) return 0; const t = table, w = t.rows[0].length, h = t.rows.length, u = Math.max(0, Math.min(w - 1.001, (lon - t.x) / t.step)), v = Math.max(0, Math.min(h - 1.001, (lat - t.y) / t.step)), i = Math.floor(u), j = Math.floor(v), at = (a, b) => t.low + (t.rows[b].charCodeAt(a) - 35) * t.unit;
      return (at(i, j) * (1 - u + i) + at(i + 1, j) * (u - i)) * (1 - v + j) + (at(i, j + 1) * (1 - u + i) + at(i + 1, j + 1) * (u - i)) * (v - j);
    };
    return (lat, lon) => { const e = 0.01; return [plain(lat, lon), (plain(lat, lon + e) - plain(lat, lon - e)) / (2 * e), (plain(lat + e, lon) - plain(lat - e, lon)) / (2 * e)]; };
  }

  /* the decoder's text, once for all cities. From a folder opened by double-click a page may not fetch, but it may run a file and read it back */
  let packer = null; const decoder = () => packer || (packer = fetch(new URL('js/vendor-draco.js', document.baseURI)).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); }).catch(() => OW.help.script('js/vendor-draco.js').then(() => 'var DracoDecoderModule=(()=>{var _scriptDir;return(' + window.DracoDecoderModule.toString() + ')})();')).catch(e => { packer = null; throw e; }));

  /* ---- the tree of one city, for js/mesh.js. lean(): a phone, which gets smaller pictures until it has shown that it copes ---- */
  OW.tiles3d = (def, on, nodes, lean) => {
    const SHARP = 16; let next = 0, sea = null; const towns = [];
    const add = (t, url, T, up, more = {}) => {
      if (t.transform) T = T ? times(T, t.transform) : t.transform; const s = space(t.boundingVolume, T), g = sea(s.lat, s.lon), ge = t.geometricError || 0, c = t.content || (t.contents || [])[0], to = c && new URL(c.uri || c.url, url).href, tree = to && /\.json(\?|$)/i.test(to), i = next++, holds = to && !tree, least = def.fine || 380;
      /* th: how many dots wide a piece may look before its finer ones take over. The tileset says how many metres it is out (ge); what is allowed is SHARP dots of that, within bounds that keep the number of pieces in the picture steady */
      const n = { i, kids: [], ext: null, th: !holds ? Math.min(420, least) : ge > 0 ? Math.max(least, Math.min(900, (2 * s.r * SHARP) / ge)) : 900, last: !!def.complete || (!tree && !(t.children || []).length), c: [s.lon, s.lat, s.h - g[0]], lat: s.lat, lon: s.lon, r: s.r, reach: s.reach, res: holds ? to : null, sea: g, T, up, add: /^add$/i.test(t.refine || more.refine || ''), state: 0, used: 0, mesh: null, ...('name' in more ? { name: more.name, year: more.year } : null) }; nodes.set(i, n);
      if (tree) n.ext = { url: to, T }; for (const k of t.children || []) n.kids.push(add(k, url, T, up, { refine: t.refine || more.refine })); return i;
    };
    const load = async (url, keep) => { const j = await OW.net.json(url, { signal: on.signal, keep, parallel: 6, timeout: 30000 }); if (!j.root) throw new Error('no tree of pieces'); return j; };
    return {
      worker, towns,
      async start() {
        let table = null; const coded = decoder(); if (typeof def.geoid === 'string') { await OW.help.script(`data/${def.geoid}.js`); table = (OW.GEOID || {})[def.geoid]; } sea = seaLevel(def, table);
        const j = await load(def.sets || [].concat(def.url)[0], 86400);
        if (Array.isArray(def.url)) { /* in parts: above them stands one piece without a picture, which only leads to them */
          const [w, s, e, n] = def.box.map(v => v * G.D2R), top = nodes.get(add({ boundingVolume: { region: [w, s, e, n, -50, 500] }, geometricError: 1e6, children: [] }, def.url[0], null, undefined)); top.th = 0; for (const q of await Promise.all(def.url.map((u, k) => (k ? load(u, 86400) : j)))) top.kids.push(add(q.root, def.url[top.kids.length], null, (q.asset || {}).gltfUpAxis)); }
        else if (!def.sets) add(j.root, def.url, null, (j.asset || {}).gltfUpAxis);
        else { /* a list of towns: only their names and where they are; each one's own tree is fetched when somebody comes near */
          const all = { boundingVolume: j.root.boundingVolume, geometricError: 1e6, children: [] }, top = add(all, def.sets, null, undefined), n = nodes.get(top); n.th = 0;
          for (const t of j.root.children || []) { const m = /(\d{5})_([a-z-]+?)_(?:city|pref)_(\d{4})_.*?(?:_\d{5}_([a-z-]+))?_lod/.exec((t.content || {}).uri || (t.content || {}).url || ''), name = m ? (m[4] || m[2]).replace(/-(shi|ku|machi|cho|mura|son|to)$/, '').replace(/^./, c => c.toUpperCase()) + (m[4] && m[4] !== m[2] ? ', ' + m[2].replace(/-shi$/, '').replace(/^./, c => c.toUpperCase()) : '') : ''; const i = add(t, def.sets, null, undefined, { name, year: m ? +m[3] : 0 }), k = nodes.get(i); k.th = 300; n.kids.push(i); towns.push(k); }
        }
        return coded;
      },
      /* are the finer pieces of this one known? If their part of the tree lies in another file, it is fetched now */
      kids(n) {
        if (!n.ext) return true; if (!n.ext.busy && performance.now() > (n.ext.retry || 0)) { const e = n.ext; e.busy = true; load(e.url, 259200).then(j => { n.kids.push(add(j.root, e.url, e.T, (j.asset || {}).gltfUpAxis, { refine: 'REPLACE' })); n.ext = null; }, x => { e.busy = false; e.fails = (e.fails || 0) + 1; e.retry = performance.now() + 5000 * e.fails; if (!on.signal.aborted) console.info('[mesh] a part of the tree did not arrive:', x.message || x); }); } return false;
      },
      job: n => ({ geo: n.res, c: n.c, at: n.T, up: n.up, sea: n.sea, half: n.r > (def.crisp || 45), cap: lean() ? 512 : 1024 }),
      /* which town is this, and when was it photographed? The nearest one whose middle is within its own reach */
      town(lat, lon) { let best = null, bd = 1e12; for (const t of towns) { const d = G.distance(lat, lon, t.lat, t.lon) / t.r; if (d < 1.15 && d < bd) { bd = d; best = t; } } return best; },
      near: (lat, lon) => (def.apart ? !nodes.size || nodes.get(0).kids.some(i => { const t = nodes.get(i); return G.distance(lat, lon, t.lat, t.lon) < t.r + 4000; }) : def.sets ? !towns.length || towns.some(t => G.distance(lat, lon, t.lat, t.lon) < t.r + 9000) : true),
    };
  };
})();
