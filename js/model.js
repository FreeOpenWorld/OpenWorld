/* Open World: things people made, set down in the world.

   A 3D model in the open glTF form (one .glb file, which Blender and nearly every other tool can write) is read here by
   the page itself and stood on the real ground where its owner was looking: an installation on a square, a house on an
   empty plot, an old model from a drawer. It is lit by the same sun and veiled by the same air as everything else.

   It can be given a little life: stand still, turn slowly, float, or wander about its spot by day and come home to
   rest when the sun is down. Its size, the way it faces, its height above the ground and that life are set where the
   stream is switched on and off, and are kept with it. And if the file holds movements of its own (a walk, a wave, a
   door that opens), they play: by themselves the first one, or while it wanders the one that is called a walk, and a
   rest while it rests; or the one its owner picks.

   What stands still is solid (js/solid.js): its walls stop you, its floors, stairs and roof carry you.

   Read: meshes with their places in the scene, colours, one picture per material (holes in it stay holes), colours per
   corner, skeletons and the movements of parts (turning, shifting, growing). Not read: shapes that melt into each other
   (morph targets), and files packed with Draco or Meshopt. Whatever this page cannot read, the workshop in the folder
   workshop/ turns into a file it can, with Blender: other formats, heavy or packed models. */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, G = OW.geo, H = OW.help, L = OW.layers, cam = OW.cam;
  const TYPES = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array }, WIDTH = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }, SCALE = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 };
  const say = m => { throw new Error('say:' + m); };

  /* the two parts of a .glb: what is in it, written out, and the numbers */
  function open(buf) {
    const dv = new DataView(buf); if (buf.byteLength < 20 || dv.getUint32(0, true) !== 0x46546c67) say('That is not a .glb file. Blender writes one under File, Export, glTF 2.0, with the format set to glTF Binary'); if (dv.getUint32(4, true) !== 2) say('That file is in an old glTF form. Export it again as glTF 2.0');
    let o = 12, json = null, bin = null; while (o + 8 <= buf.byteLength) { const n = dv.getUint32(o, true), t = dv.getUint32(o + 4, true); if (t === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, o + 8, n))); else if (t === 0x004e4942) bin = buf.slice(o + 8, o + 8 + n); o += 8 + n + ((4 - (n % 4)) % 4); }
    if (!json || !json.meshes) say('There is no shape in that file'); const used = [...(json.extensionsRequired || [])]; if (used.some(e => /draco|meshopt/i.test(e))) say('That file is packed (Draco or Meshopt), which this page cannot unpack yet. Export it again without compression');
    return { json, bin };
  }
  /* one list of numbers out of the file, as plain floats or whole numbers */
  function numbers(g, i, floats) {
    const a = g.json.accessors[i], v = g.json.bufferViews[a.bufferView], A = TYPES[a.componentType], w = WIDTH[a.type], size = A.BYTES_PER_ELEMENT * w, stride = v.byteStride || size, base = (v.byteOffset || 0) + (a.byteOffset || 0), n = a.count;
    let out; if (stride === size) out = new A(g.bin.slice(base, base + n * size)); else { out = new A(n * w); const dv = new DataView(g.bin), get = { 5120: 'getInt8', 5121: 'getUint8', 5122: 'getInt16', 5123: 'getUint16', 5125: 'getUint32', 5126: 'getFloat32' }[a.componentType]; for (let k = 0; k < n; k++) for (let c = 0; c < w; c++) out[k * w + c] = dv[get](base + k * stride + c * A.BYTES_PER_ELEMENT, true); }
    if (floats && !(out instanceof Float32Array)) { const f = new Float32Array(out.length), s = a.normalized ? 1 / SCALE[a.componentType] : 1; for (let k = 0; k < f.length; k++) f[k] = out[k] * s; out = f; }
    return { a: out, w };
  }
  /* Reading the shapes. A model often comes in hundreds of parts, and each part drawn by itself would cost the graphics
     card a call of its own. So the parts are gathered as they are read: every material with a picture keeps one mesh, and
     all the plain ones share: their colour is written into the corners, and a model of three hundred plain colours is
     drawn in one go. A part that was mirrored into place is turned the right way out. */
  async function build(buf) {
    const g = open(buf), j = g.json, mover = moves(g), group = new T.Group(), texs = new Map(), mats = new Map(), bins = new Map(), M = new T.Matrix4(), P = new T.Vector3(), Q = new T.Quaternion(), S = new T.Vector3(); let tris = 0, parts = 0;
    const picture = async i => { if (texs.has(i)) return texs.get(i); let t = null; try { const src = j.images[(j.textures[i] || {}).source], v = src && src.bufferView !== undefined ? j.bufferViews[src.bufferView] : null, blob = v ? new Blob([g.bin.slice(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength)], { type: src.mimeType || 'image/png' }) : src && /^data:image\//.test(src.uri || '') ? await (await fetch(src.uri)).blob() : null;
      if (blob) { let bm = await createImageBitmap(blob, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); if (Math.max(bm.width, bm.height) > 2048) { const k = 2048 / Math.max(bm.width, bm.height), s2 = await createImageBitmap(bm, { resizeWidth: Math.round(bm.width * k), resizeHeight: Math.round(bm.height * k), resizeQuality: 'medium' }); bm.close(); bm = s2; } t = new T.Texture(bm); t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true; } } catch (e) { t = null; } texs.set(i, t); return t; };
    /* which mesh a part goes into: one for each material with a picture; the plain ones together, apart only by what a colour cannot say (two-sided, glossy, glowing) */
    const binOf = (i, uv, moving) => { const m = (j.materials || [])[i] || {}, p = m.pbrMetallicRoughness || {}, tex = uv && p.baseColorTexture ? p.baseColorTexture.index : -1, e = m.emissiveTexture ? [0, 0, 0] : m.emissiveFactor || [0, 0, 0] /* a picture of what glows is not read, so nothing glows by it */, shine = Math.round((0.25 + 0.5 * (1 - (p.roughnessFactor ?? 1))) * 4) / 4, self = Math.round(Math.max(e[0], e[1], e[2]) * 4) / 2, f = p.baseColorFactor || [1, 1, 1, 1];
      const key = (tex >= 0 ? 't' + i : 'p') + '|' + (m.doubleSided || moving ? 2 : 1) + '|' + shine + '|' + self + (moving ? '|moves' : ''); let b = bins.get(key); if (!b) bins.set(key, (b = { tex, f, shine, self, moving, double: !!m.doubleSided || moving, pos: [], nor: [], uv: [], col: [], ix: [], jo: [], pu: [], n: 0 })); return [b, f]; }; /* the mesh, and this material's own colour */
    const walk = (ni, parent) => {
      const n = j.nodes[ni], m = new T.Matrix4(); if (n.matrix) m.fromArray(n.matrix); else m.compose(P.fromArray(n.translation || [0, 0, 0]), Q.fromArray(n.rotation || [0, 0, 0, 1]), S.fromArray(n.scale || [1, 1, 1])); m.premultiply(parent); const flip = m.determinant() < 0;
      const limbs = n.mesh !== undefined && mover ? mover.of(ni) : null; /* this part moves: by its skeleton, or as a whole with the piece of the scene it hangs on */
      if (n.mesh !== undefined) for (const pr of j.meshes[n.mesh].primitives) { if ((pr.mode ?? 4) !== 4 || pr.attributes.POSITION === undefined || parts > 60000) continue; const A = pr.attributes, geo = new T.BufferGeometry(), pos = numbers(g, A.POSITION, true), count = pos.a.length / 3;
        geo.setAttribute('position', new T.BufferAttribute(pos.a, 3)); if (A.NORMAL !== undefined) geo.setAttribute('normal', new T.BufferAttribute(numbers(g, A.NORMAL, true).a, 3));
        let ix = pr.indices !== undefined ? numbers(g, pr.indices).a : null; if (ix) geo.setIndex(new T.BufferAttribute(ix instanceof Uint8Array ? Uint16Array.from(ix) : ix, 1)); if (A.NORMAL === undefined) geo.computeVertexNormals(); if (!limbs) geo.applyMatrix4(m); /* a moving part stays in its own measure: the skeleton brings it to its place in every picture */
        const [b, f] = binOf(pr.material ?? -1, A.TEXCOORD_0 !== undefined, !!limbs), plain = b.tex < 0, col = new Float32Array(count * 3), k = plain ? f : [1, 1, 1];
        if (A.COLOR_0 !== undefined) { const c = numbers(g, A.COLOR_0, true), w = c.w; for (let v = 0; v < count; v++) { col[v * 3] = c.a[v * w] * k[0]; col[v * 3 + 1] = c.a[v * w + 1] * k[1]; col[v * 3 + 2] = c.a[v * w + 2] * k[2]; } } else for (let v = 0; v < count; v++) { col[v * 3] = k[0]; col[v * 3 + 1] = k[1]; col[v * 3 + 2] = k[2]; }
        const out = new Uint32Array(ix ? ix.length : count), at = b.n; if (ix) for (let q = 0; q < ix.length; q++) out[q] = ix[q] + at; else for (let q = 0; q < count; q++) out[q] = q + at; if (limbs) { const [jo, pu] = limbs(A, count); b.jo.push(jo); b.pu.push(pu); } if (flip && !limbs) for (let q = 0; q + 2 < out.length; q += 3) { const t = out[q + 1]; out[q + 1] = out[q + 2]; out[q + 2] = t; }
        b.pos.push(geo.attributes.position.array); b.nor.push(geo.attributes.normal.array); b.col.push(col); if (!plain) b.uv.push(numbers(g, A.TEXCOORD_0, true).a); b.ix.push(out); b.n += count; geo.dispose();
        tris += out.length / 3; parts++; if (tris > 1500000) say('That model has more than a million and a half triangles. Thin it out first: the workshop that comes with Open World does it with Blender, or in Blender itself the Decimate modifier'); }
      for (const c of n.children || []) walk(c, m);
    };
    for (const r of (j.scenes && j.scenes[j.scene || 0] ? j.scenes[j.scene || 0].nodes : j.nodes.map((_, i) => i)) || []) walk(r, M.identity());
    const cat = (l, A = Float32Array) => { let n = 0; for (const a of l) n += a.length; const o = new A(n); n = 0; for (const a of l) { o.set(a, n); n += a.length; } return o; };
    for (const [key, b] of bins) { if (!b.n) continue; const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(cat(b.pos), 3)); geo.setAttribute('normal', new T.BufferAttribute(cat(b.nor), 3)); geo.setAttribute('color', new T.BufferAttribute(cat(b.col), 3)); if (b.tex >= 0) geo.setAttribute('uv', new T.BufferAttribute(cat(b.uv), 2)); if (b.moving) { geo.setAttribute('aJoint', new T.BufferAttribute(cat(b.jo), 4)); geo.setAttribute('aPull', new T.BufferAttribute(cat(b.pu), 4)); } const ix = cat(b.ix, Uint32Array); geo.setIndex(new T.BufferAttribute(b.n < 65536 ? Uint16Array.from(ix) : ix, 1));
      const map = b.tex >= 0 ? await picture(b.tex) : null, mat = OW.gfx.solid({ shine: b.shine, self: b.self, double: b.double, map, vcol: true, bones: b.moving ? mover.texture : null }); if (b.tex >= 0) mat.uniforms.uColor.value.setRGB(b.f[0], b.f[1], b.f[2]); mats.set(key, mat); const mesh = new T.Mesh(geo, mat); mesh.userData.moving = !!b.moving; group.add(mesh); }
    if (!group.children.length) say('There is no shape in that file that this page can draw');
    /* stand it on its base, centred, and say how large it is */
    let x0 = 1e9, y0 = 1e9, z0 = 1e9, x1 = -1e9, y1 = -1e9, z1 = -1e9; if (mover) mover.pose(mover.first, 0, null); for (const m of group.children) { const b = m.userData.moving ? mover.bounds(m.geometry) : (m.geometry.computeBoundingBox(), m.geometry.boundingBox); x0 = Math.min(x0, b.min.x); y0 = Math.min(y0, b.min.y); z0 = Math.min(z0, b.min.z); x1 = Math.max(x1, b.max.x); y1 = Math.max(y1, b.max.y); z1 = Math.max(z1, b.max.z); }
    for (const m of group.children) { m.frustumCulled = false; if (m.userData.moving) continue; m.geometry.translate(-(x0 + x1) / 2, -y0, -(z0 + z1) / 2); m.geometry.computeBoundingSphere(); }
    if (mover) { mover.shift = [-(x0 + x1) / 2, -y0, -(z0 + z1) / 2]; mover.pose(mover.first, 0, null); if (!group.children.some(m => m.userData.moving)) mover.texture.dispose(); }
    const span = Math.max(x1 - x0, y1 - y0, z1 - z0, 1e-6), moving = mover && group.children.some(m => m.userData.moving) ? mover : null; return { group, tris: Math.round(tris), parts, span, tall: y1 - y0, wide: x1 - x0, deep: z1 - z0, mover: moving, clips: moving ? moving.names : [], fit: span > 300 || span < 0.05 ? 4 / span : 1, texs, mats };
  }
  const check = buf => { open(buf); return true; };

  /* ---- movements ----
     A file may say how its parts move: for a piece of the scene, its turning, its place and its size at a row of moments.
     A figure has a skeleton on top of that: the pieces are its bones, and every corner of its skin hangs on up to four of
     them. Both are treated alike here. Whatever moves is a row of a small picture (uBones in js/gfx.js) that holds where
     the piece is right now; a part without a skeleton simply hangs on the one piece it belongs to. The page works out
     the pieces for every picture, and the graphics card pulls the corners along, so a figure of fifty thousand corners
     costs the page no more than its fifty bones. */
  function moves(g) {
    const j = g.json, nodes = j.nodes || [], anims = (j.animations || []).slice(0, 24); if (!anims.length || !nodes.length || nodes.length > 4000) return null;
    const up = new Int32Array(nodes.length).fill(-1), live = new Uint8Array(nodes.length); nodes.forEach((n, i) => { for (const c of n.children || []) if (c < nodes.length) up[c] = i; });
    const clips = [], names = []; for (const a of anims) { const chans = []; let end = 0; for (const c of a.channels || []) { const t = c.target || {}, s = (a.samplers || [])[c.sampler]; if (!s || t.node === undefined || !nodes[t.node] || !['translation', 'rotation', 'scale'].includes(t.path)) continue; let time, val; try { time = numbers(g, s.input, true).a; val = numbers(g, s.output, true).a; } catch (e) { continue; } const w = t.path === 'rotation' ? 4 : 3, cubic = s.interpolation === 'CUBICSPLINE'; if (!time.length || val.length < time.length * w * (cubic ? 3 : 1)) continue; live[t.node] = 1; end = Math.max(end, time[time.length - 1]); chans.push({ node: t.node, path: t.path, w, time, val, cubic, step: s.interpolation === 'STEP', at: 0 }); } if (chans.length) { clips.push({ chans, end: Math.max(end, 0.05) }); names.push(H.short(String(a.name || 'Movement ' + (clips.length)).replace(/^.*\|/, '').replace(/[_.]+/g, ' ').trim(), 30) || 'Movement ' + clips.length); } }
    if (!clips.length) return null;
    /* parents before children, and what hangs on something that moves moves too */
    const order = [], put = new Uint8Array(nodes.length), add = (i, depth) => { if (put[i] || depth > 500) return; if (up[i] >= 0) add(up[i], depth + 1); if (!put[i]) { put[i] = 1; order.push(i); } }; nodes.forEach((_, i) => add(i, 0)); for (const i of order) if (up[i] >= 0 && live[up[i]]) live[i] = 1;
    const TRS = nodes.map(n => { const o = { t: [0, 0, 0], r: [0, 0, 0, 1], s: [1, 1, 1] }; if (n.matrix) { const p = new T.Vector3(), q = new T.Quaternion(), s = new T.Vector3(); new T.Matrix4().fromArray(n.matrix).decompose(p, q, s); o.t = p.toArray(); o.r = q.toArray(); o.s = s.toArray(); } else { if (n.translation) o.t = n.translation.slice(); if (n.rotation) o.r = n.rotation.slice(); if (n.scale) o.s = n.scale.slice(); } return o; });
    const now = TRS.map(o => ({ t: o.t.slice(), r: o.r.slice(), s: o.s.slice() })), world = nodes.map(() => new Float64Array(12)), rows = [], rowOf = new Map(); // rows: [piece, its way back to the skin (inverse bind) or null]
    const row = (node, inv, key) => { let r = rowOf.get(key); if (r === undefined) { r = rows.length; rowOf.set(key, r); rows.push([node, inv]); } return r; };
    const O = { names, first: Math.max(0, names.findIndex(n => /idle|stand|rest|breath/i.test(n))), shift: [0, 0, 0], texture: null, clips };
    /* which rows a part hangs on: gives null for a part that never moves */
    O.of = ni => { const n = nodes[ni], skin = n.skin !== undefined ? (j.skins || [])[n.skin] : null;
      if (skin && (skin.joints || []).length) { const inv = skin.inverseBindMatrices !== undefined ? numbers(g, skin.inverseBindMatrices, true).a : null, own = skin.joints.map((jn, k) => row(jn, inv ? inv.slice(k * 16, k * 16 + 16) : null, 's' + n.skin + '/' + k));
        return (A, count) => { if (A.JOINTS_0 === undefined || A.WEIGHTS_0 === undefined) return O.rigid(ni, count); const J = numbers(g, A.JOINTS_0).a, w = numbers(g, A.WEIGHTS_0, true).a, jo = new Float32Array(count * 4), pu = new Float32Array(count * 4); for (let v = 0; v < count; v++) { let sum = 0; for (let k = 0; k < 4; k++) sum += w[v * 4 + k]; for (let k = 0; k < 4; k++) { jo[v * 4 + k] = own[J[v * 4 + k]] ?? own[0]; pu[v * 4 + k] = sum > 1e-6 ? w[v * 4 + k] / sum : k ? 0 : 1; } } return [jo, pu]; }; }
      return live[ni] ? (A, count) => O.rigid(ni, count) : null; };
    O.rigid = (ni, count) => { const r = row(ni, null, 'n' + ni), jo = new Float32Array(count * 4).fill(r), pu = new Float32Array(count * 4); for (let v = 0; v < count; v++) pu[v * 4] = 1; return [jo, pu]; };
    O.texture = new T.DataTexture(new Float32Array(12), 3, 1, T.RGBAFormat, T.FloatType); O.texture.minFilter = O.texture.magFilter = T.NearestFilter;
    const sample = (c, t, out) => { const n = c.time.length, w = c.w, V = c.val; let i = c.at; if (i >= n || c.time[i] > t) i = 0; while (i + 1 < n && c.time[i + 1] <= t) i++; c.at = i;
      const k = c.cubic ? 3 : 1, off = c.cubic ? w : 0; if (i + 1 >= n || t <= c.time[0] || c.step) { for (let q = 0; q < w; q++) out[q] = V[i * w * k + off + q]; return; }
      const d = c.time[i + 1] - c.time[i], f = d > 0 ? (t - c.time[i]) / d : 0;
      if (c.cubic) { const f2 = f * f, f3 = f2 * f, a = 2 * f3 - 3 * f2 + 1, b = (f3 - 2 * f2 + f) * d, e = -2 * f3 + 3 * f2, h = (f3 - f2) * d; for (let q = 0; q < w; q++) out[q] = a * V[i * w * 3 + w + q] + b * V[i * w * 3 + 2 * w + q] + e * V[(i + 1) * w * 3 + w + q] + h * V[(i + 1) * w * 3 + q]; }
      else { let sg = 1; if (w === 4) { let dot = 0; for (let q = 0; q < 4; q++) dot += V[i * 4 + q] * V[i * 4 + 4 + q]; if (dot < 0) sg = -1; } for (let q = 0; q < w; q++) out[q] = V[i * w + q] * (1 - f) + V[(i + 1) * w + q] * f * sg; }
      if (w === 4) { const l = Math.hypot(out[0], out[1], out[2], out[3]) || 1; for (let q = 0; q < 4; q++) out[q] /= l; } };
    const tmp = [0, 0, 0, 0], put3 = (to, from, k) => { if (k >= 1) for (let q = 0; q < from.length; q++) to[q] = from[q]; else for (let q = 0; q < from.length; q++) to[q] += (from[q] - to[q]) * k; };
    /* set every piece to where it is at one moment of a movement; from: another movement that is just ending, { clip, t, k },
       of which a part k is left, so that a walk goes over into a rest and does not jump */
    const set = (clip, t, k) => { const c = clips[clip]; if (!c) return; for (const ch of c.chans) { sample(ch, t % c.end, tmp); const o = now[ch.node], to = ch.path === 'rotation' ? o.r : ch.path === 'translation' ? o.t : o.s; if (ch.w === 4 && k < 1) { const s = to[0] * tmp[0] + to[1] * tmp[1] + to[2] * tmp[2] + to[3] * tmp[3] < 0 ? -1 : 1; for (let q = 0; q < 4; q++) tmp[q] *= s; } put3(to, ch.w === 4 ? tmp : [tmp[0], tmp[1], tmp[2]], k); if (ch.w === 4 && k < 1) { const l = Math.hypot(to[0], to[1], to[2], to[3]) || 1; for (let q = 0; q < 4; q++) to[q] /= l; } } };
    const mul = (a, b, o) => { for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) o[r * 4 + c] = a[r * 4] * b[c] + a[r * 4 + 1] * b[4 + c] + a[r * 4 + 2] * b[8 + c] + (c === 3 ? a[r * 4 + 3] : 0); return o; }, loc = new Float64Array(12), inv12 = new Float64Array(12), res = new Float64Array(12);
    O.pose = (clip, t, from) => {
      for (let i = 0; i < nodes.length; i++) { const o = now[i], b = TRS[i]; for (let q = 0; q < 3; q++) { o.t[q] = b.t[q]; o.s[q] = b.s[q]; } for (let q = 0; q < 4; q++) o.r[q] = b.r[q]; }
      if (clip >= 0) { if (from && from.k > 0) { set(from.clip, from.t, 1); set(clip, t, 1 - from.k); } else set(clip, t, 1); }
      for (const i of order) { const { t: p, r: q, s } = now[i], [x, y, z, w] = q; loc[0] = (1 - 2 * (y * y + z * z)) * s[0]; loc[1] = 2 * (x * y - z * w) * s[1]; loc[2] = 2 * (x * z + y * w) * s[2]; loc[3] = p[0]; loc[4] = 2 * (x * y + z * w) * s[0]; loc[5] = (1 - 2 * (x * x + z * z)) * s[1]; loc[6] = 2 * (y * z - x * w) * s[2]; loc[7] = p[1]; loc[8] = 2 * (x * z - y * w) * s[0]; loc[9] = 2 * (y * z + x * w) * s[1]; loc[10] = (1 - 2 * (x * x + y * y)) * s[2]; loc[11] = p[2]; if (up[i] >= 0) mul(world[up[i]], loc, world[i]); else world[i].set(loc); }
      const need = Math.max(1, rows.length); if (O.texture.image.height !== need) { O.texture.dispose(); O.texture.image = { data: new Float32Array(need * 12), width: 3, height: need }; } const D = O.texture.image.data;
      rows.forEach(([ni, inv], r) => { let m = world[ni]; if (inv) { for (let a = 0; a < 3; a++) for (let c = 0; c < 4; c++) inv12[a * 4 + c] = inv[c * 4 + a]; m = mul(m, inv12, res); } for (let q = 0; q < 12; q++) D[r * 12 + q] = m[q] + (q === 3 ? O.shift[0] : q === 7 ? O.shift[1] : q === 11 ? O.shift[2] : 0); }); O.texture.needsUpdate = true;
    };
    /* how large a moving part is as it stands now: its corners pulled along as the graphics card will do it */
    O.bounds = geo => { const p = geo.attributes.position.array, jo = geo.attributes.aJoint.array, pu = geo.attributes.aPull.array, D = O.texture.image.data, n = p.length / 3, st = Math.max(1, Math.floor(n / 20000)), b = new T.Box3(), v = new T.Vector3(); for (let i = 0; i < n; i += st) { let x = 0, y = 0, z = 0; for (let k = 0; k < 4; k++) { const w = pu[i * 4 + k]; if (!w) continue; const r = jo[i * 4 + k] * 12, a = p[i * 3], c = p[i * 3 + 1], e = p[i * 3 + 2]; x += w * (D[r] * a + D[r + 1] * c + D[r + 2] * e + D[r + 3]); y += w * (D[r + 4] * a + D[r + 5] * c + D[r + 6] * e + D[r + 7]); z += w * (D[r + 8] * a + D[r + 9] * c + D[r + 10] * e + D[r + 11]); } b.expandByPoint(v.set(x, y, z)); } return b; };
    O.find = re => names.findIndex(n => re.test(n));
    return O;
  }

  /* ---- one model as a stream: where it stands, how it lives ---- */
  const LIVES = [['still', 'stands still'], ['turn', 'turns slowly'], ['float', 'floats and turns'], ['wander', 'wanders about, and rests at night']];
  const clipOf = h => (h.clip !== undefined && h.clip !== null && +h.clip >= -1 ? String(+h.clip) : 'auto'); /* which movement plays: a number, -1 for none, anything else as suits what the model does */
  const hash = s => OW.weave.hash(s), ROT = new T.Matrix4(), SC = new T.Vector3(), E = new T.Euler(0, 0, 0, 'YXZ');
  /* A model may come in versions: one design drawn several ways (a house as it stands, with the extension, with the other
     roof). They share one spot, one size and one facing, and stand there one at a time. Whoever looks at the model can
     switch between them, walk round each and through it; the owner's choice is the one a visitor meets first. */
  function stream(o) { // o: { id, name, own, who, by, home, bytes: (on, k) => ArrayBuffer of version k, versions: [names], save: patch => ..., about, source, tag, shared, yours, extra: [controls] }
    const h = o.home || {}, vers = o.versions && o.versions.length > 1 ? o.versions : null, d = { id: o.id, group: 'streams', quiet: true, name: o.name, own: o.own, kind: 'model', ref: o.ref || '', talk: o.talk, about: o.about + (vers ? ` It comes in ${vers.length} versions.` : ''), source: o.source, licence: o.own ? 'yours' : 'theirs', tag: o.tag, shared: o.shared,
      go: { name: 'Where it stands', lat: +h.lat, lon: +h.lon, agl: 30, pitch: -20 },
      controls: [...(o.own ? [{ id: 'clip', type: 'choice', label: 'It moves', value: clipOf(h), options: [['auto', 'as suits what it does'], ['-1', 'not at all']], when: on => !!(on && on.clips && on.clips.length) }, { id: 'solid', type: 'choice', label: 'Its walls', value: h.solid === false ? 'no' : 'yes', options: [['yes', 'stop you, and its floors carry you'], ['no', 'let you walk through']], when: on => !!(on && on.canSolid) }] : []), ...(vers ? [{ id: 'ver', type: 'choice', label: 'Version', value: Math.max(0, Math.min(vers.length - 1, h.shown | 0)), options: vers.map((n, k) => [k, n]) }] : []), ...(o.own ? [{ id: 'size', type: 'range', label: 'Size', min: -30, max: 30, step: 1, value: Math.round(Math.log2(h.size || 1) * 6), show: v => '× ' + (2 ** (v / 6)).toFixed(v < -6 ? 2 : 1), lag: 60 }, { id: 'turn', type: 'range', label: 'Facing', min: 0, max: 355, step: 5, value: Math.round((h.turn || 0) / 5) * 5, show: v => v + '°', lag: 60 }, { id: 'lift', type: 'range', label: 'Above the ground', min: Math.min(-5, Math.floor((+h.lift || 0) / 10) * 10 - 10), max: Math.max(60, Math.ceil((+h.lift || 0) / 10) * 10 + 20), step: 0.5, value: h.lift || 0, show: v => v + ' m', lag: 60 }, { id: 'life', type: 'choice', label: 'It', value: LIVES.some(l => l[0] === h.life) ? h.life : 'still', options: LIVES }, { id: 'move', type: 'button', label: 'Move it to where I am looking', stop: 'Move it to where I am looking' }] : []), ...(o.extra || [])],
      async start(on) {
        on.say('Fetching', 'load'); const fail = e => { const m = String((e && e.message) || e); if (on.live) on.say(m.startsWith('say:') ? m.slice(4) : /HTTP|fetch|abort/i.test(m) ? 'The file did not arrive. Is its address open to other pages?' : 'That model could not be read', 'warn'); }, which = () => (vers ? Math.max(0, Math.min(vers.length - 1, +on.get('ver') || 0)) : 0);
        let made; try { made = await build(await o.bytes(on, which())); } catch (e) { return fail(e); } if (!on.live) return; const g = new T.Group(), key = o.id + '|model', drop = m => { g.remove(m.group); for (const c of m.group.children) c.geometry.dispose(); for (const t of m.texs.values()) if (t) t.dispose(); for (const x of m.mats.values()) x.dispose(); if (m.mover) m.mover.texture.dispose(); };
        g.matrixAutoUpdate = false; g.add(made.group); OW.view.scene.add(g); on.off(() => { OW.view.scene.remove(g); drop(made); });
        /* what stands still is solid: its triangles are handed to js/solid.js, and taken back while it moves or if its owner says so */
        let body = null; const place = { lat: 0, lon: 0, h: null, turn: 0, s: 1 }, firm = () => { if (body) body.off(); body = null; on.canSolid = made.tris <= OW.solid.MOST && !made.group.children.every(c => c.userData.moving); if (!on.canSolid || !(o.own ? on.get('solid') !== 'no' : h.solid !== false)) return; const tris = OW.solid.trisOf(made.group.children.filter(c => !c.userData.moving).map(c => c.geometry)); if (tris) body = OW.solid.add({ tris, id: o.id, at: () => (place.h !== null && life() === 'still' && on.live ? place : null) }); }; on.off(() => { if (body) body.off(); });
        const moods = () => { on.clips = made.clips; const c = d.controls.find(q => q.id === 'clip'); if (c) c.options = [['auto', 'as suits what it does'], ['-1', 'not at all'], ...made.clips.map((n, k) => [String(k), n])]; };
        const val = k => (o.own ? on.get(k) : undefined), st = { lat: +h.lat, lon: +h.lon, at: [0, 0], to: null, rest: 0, head: 0, t: hash(o.id) * 100 };
        const pins = OW.crowd.join(on.pins({ icon: 'star', alt: 8, labelRange: 1500, pulse: true }), { by: o.who || o.id, own: o.own, pulse: 10 }), card = () => { const ref = o.talk && OW.talk ? o.talk(null) : null; return { title: o.name, sub: o.by ? 'Set down by ' + o.by : 'Set down here', text: (typeof o.says === 'function' ? o.says() : o.says || `A 3D model of ${made.tris.toLocaleString('en')} triangles.`) + (vers ? ` This is “${vers[which()]}”, one of ${vers.length} versions.` : ''), build: ref || o.own || vers || o.foot || o.meet ? box => { if (OW.ui && OW.ui.controls) OW.ui.controls(box, o.id, o.own ? null : ['ver']); /* its versions for everybody; its size, the way it faces and its life for whoever set it down */ if (o.meet) o.meet(box); if (o.own && o.yours) o.yours(box); if (ref) OW.talk.attach(box, ref); else if (o.foot) o.foot(box); } : undefined }; };
        /* art on a facade: what was set down on a wall hangs there, its back to the wall and its middle where its owner pointed */
        const onWall = () => (o.own && st.wall !== undefined ? st.wall : h.form === 'wall');
        const mark = () => pins.set([{ lat: st.lat, lon: st.lon, alt: Math.min(200, made.tall * size() * (onWall() ? 0.5 : 1) + (lift() > 0 ? lift() : 0) + 2.5), wide: made.span * size(), title: o.name, sub: o.by ? 'by ' + o.by : '', key, at: o.at || 0, card }]);
        const size = () => made.fit * (o.own ? 2 ** (val('size') / 6) : h.size || 1), lift = () => +(o.own ? val('lift') : h.lift) || 0, life = () => (o.own ? val('life') : h.life) || 'still', turn = () => +(o.own ? val('turn') : h.turn) || 0;
        const tell = () => on.say(`Standing in the world: ${vers ? '“' + vers[which()] + '”, ' : ''}${made.tris.toLocaleString('en')} triangles, ${(made.span * size()).toFixed(made.span * size() < 10 ? 1 : 0)} m across`);
        on.things = () => [{ lat: st.lat, lon: st.lon, key, title: o.name, card }]; moods(); firm(); mark(); tell(); if (OW.ui && OW.ui.retune) OW.ui.retune(o.id);
        /* a house set down at your feet would stand round you: you step back to where it can be seen whole */
        if (o.own && Date.now() - (o.at || 0) < 30000 && cam.mode === 'walk' && cam.agl < 30 && !cam.flight && !onWall() && lift() < 1.5 && !(OW.indoor && OW.indoor.on)) { const r = (made.span * size()) / 2 + 2, far = G.distance(st.lat, st.lon, cam.lat, cam.lon); if (far < r && r < 150) { const back = far > 0.5 ? G.bearing(st.lat, st.lon, cam.lat, cam.lon) : (cam.heading + 180) % 360, p = G.dest(st.lat, st.lon, back, r + 2 + made.tall * size() * 0.7); OW.controls.flyTo({ lat: p[0], lon: p[1], agl: 1.7, heading: (back + 180) % 360, pitch: Math.min(8, made.tall), then: 'walk' }); } }
        const play = { clip: made.mover ? made.mover.first : -1, t: st.t, from: null };
        const which2 = moving => { const m = made.mover, c = o.own ? on.get('clip') : clipOf(h); play.hold = false; if (c !== 'auto' && c !== undefined) return Math.min(+c, m.names.length - 1); if (life() !== 'wander') return m.first; const w = m.find(moving ? /walk|run|jog|trot|gallop|fly|swim|crawl|drive|move/i : /idle|stand|rest|breath|sleep|sit|graze|eat/i); if (w >= 0) return w; play.hold = !moving; return Math.max(0, m.find(/walk|run|jog|trot|gallop|fly|swim|crawl|drive|move/i)); }; /* no rest of its own: it stops in the middle of a step */
        let ground = null, pend = 0, swap = 0;
        on.frame(dt => {
          st.t += dt; let going = false; const lf = life(), night = o.awake ? !o.awake() : OW.sky.sunEl < -4; /* a figure keeps the hours of whoever made it (js/avatar.js) */ let lat = st.lat, lon = st.lon, head = turn(), up = lift();
          if (lf === 'turn' || lf === 'float') head += st.t * 9; if (lf === 'float') up += 0.6 + 0.45 * Math.sin(st.t * 0.9);
          if (lf === 'wander') { /* a few steps to somewhere near home, a pause, and on; home to rest when the sun is down */
            const reach = Math.max(8, Math.min(60, made.span * size() * 6)), pace = Math.max(0.5, Math.min(3, made.tall * size() * 0.6));
            if (!st.to && (st.rest -= dt) < 0) { const a = Math.random() * 6.283, r = night ? 0 : reach * Math.sqrt(Math.random()); st.to = [Math.sin(a) * r, Math.cos(a) * r]; }
            if (st.to) { const dx = st.to[0] - st.at[0], dz = st.to[1] - st.at[1], dist = Math.hypot(dx, dz); if (dist < 0.3) { st.to = null; st.rest = night ? 20 : 2 + Math.random() * 7; } else { going = true; const k = Math.min(1, (pace * dt) / dist); st.at[0] += dx * k; st.at[1] += dz * k; const want = Math.atan2(dx, dz) * G.R2D; st.head += ((((want - st.head) % 360) + 540) % 360 - 180) * Math.min(1, dt * 3); if (!made.mover) up += Math.abs(Math.sin(st.t * 5)) * 0.06 * made.tall * size(); /* what has legs of its own needs no hop */ } }
            const p = G.offset(st.lat, st.lon, st.at[0], st.at[1]); lat = p[0]; lon = p[1]; head = st.head + turn();
          }
          const far = Math.abs(lat - cam.lat) > 0.3 || Math.abs(G.wrapLon(lon - cam.lon)) > 0.5; g.visible = !far; if (far) return;
          const gh = OW.world.heightAt(lat, lon); if (gh !== null) ground = ground === null ? gh : ground + (gh - ground) * Math.min(1, dt * 8);
          if (made.mover) { const c = which2(going); if (c !== play.clip) { play.from = play.clip >= 0 && c >= 0 ? { clip: play.clip, t: play.t, k: 1 } : null; play.clip = c; play.t = 0; } if (!play.hold) play.t += dt; if (play.from) { play.from.t += dt; play.from.k -= dt * 3.5; if (play.from.k <= 0) play.from = null; } if (G.distance(lat, lon, cam.lat, cam.lon) < Math.max(600, made.span * size() * 60)) made.mover.pose(play.clip, play.t, play.from); }
          if (onWall()) { const back = (made.deep * size()) / 2 + (OW.mesh && OW.mesh.live ? 0.35 : 0.06), p = G.dest(lat, lon, turn(), back); lat = p[0]; lon = p[1]; up -= (made.tall * size()) / 2; head += 180; }
          place.lat = lat; place.lon = lon; place.h = ground === null ? null : ground + up; place.turn = head; place.s = size();
          g.matrix.set(...OW.frame.placing(lat, lon, (ground ?? 0) + up)); E.set(0, -head * G.D2R, 0); g.matrix.multiply(ROT.makeRotationFromEuler(E)); const s = size(); g.matrix.scale(SC.set(s, s, s)); g.matrixWorldNeedsUpdate = true;
          if (pend && (pend -= dt) <= 0) { pend = 0; if (o.save) o.save({ size: +(2 ** (val('size') / 6)).toFixed(3), turn: val('turn'), lift: val('lift'), life: val('life'), lat: st.lat, lon: st.lon, ...(vers ? { shown: which() } : {}), ...(val('solid') === 'no' || h.solid !== undefined ? { solid: val('solid') !== 'no' } : {}), ...(val('clip') !== 'auto' && val('clip') !== undefined ? { clip: +val('clip') } : clipOf(h) !== 'auto' ? { clip: -2 } : {}), ...(st.wall !== undefined || h.form !== undefined ? { form: onWall() ? 'wall' : 'ground' } : {}) }); }
        });
        on.onChange(async k => {
          if (k === 'ver') { const n = ++swap, want = which(); on.say('Fetching “' + vers[want] + '”', 'load'); let next; try { next = await build(await o.bytes(on, want)); } catch (e) { if (n === swap) fail(e); return; } if (!on.live || n !== swap) { for (const c of next.group.children) c.geometry.dispose(); return; } drop(made); made = next; g.add(made.group); play.clip = made.mover ? made.mover.first : -1; play.from = null; moods(); firm(); mark(); tell(); if (o.own) pend = 0.9; if (OW.ui && OW.ui.open && OW.ui.open.title === o.name && !OW.ui.panelId) OW.ui.card(card(), OW.ui.at); return; }
          if (k === 'solid') firm();
          if (k === 'move') { const p = OW.view.pick(innerWidth / 2, innerHeight / 2), at = p && p.dist < 2000 ? p : cam, wall = OW.phys.wallAt(p); st.wall = !!wall; const was = h.form === 'wall' || on.hangs; on.hangs = !!wall; if (wall) { st.lat = wall.lat; st.lon = wall.lon; st.at = [0, 0]; st.to = null; ground = null; for (const [q, v] of [['turn', Math.round(wall.azimuth / 5) * 5 % 360], ['lift', Math.round(wall.up * 2) / 2]]) { on.values[q] = v; if (OW.ui && OW.ui.setControl) OW.ui.setControl(o.id, q, v); const c = d.controls.find(x => x.id === q); if (c) { c.value = v; if (c.max < v) c.max = Math.ceil(v) + 20; } } mark(); pend = 0.9; tell(); return; } if (was) { on.values.lift = 0; if (OW.ui && OW.ui.setControl) OW.ui.setControl(o.id, 'lift', 0); } st.lat = +at.lat.toFixed(6); st.lon = +at.lon.toFixed(6); st.at = [0, 0]; st.to = null; ground = null; } mark(); pend = 0.9; tell(); });
      } };
    OW.layer(d); return d;
  }
  OW.model = { build, check, stream, LIVES };
})();
