/* Makes the two invented towns that the tests of js/tiles.js read (sealed/fixtures/tiles/): one photographed surface with
   the ground in it, like Helsinki's, and one list of towns whose tree holds houses only, like Japan's. Everything in them
   is made up here; the photo is sealed/fixtures/synthetic-photo.jpg, which is made up as well.

   Run it again only if the towns should change:   npm i --no-save draco3dgltf@1.5.9 && node tools/make-tiles.mjs
   (the packer is needed for that alone, so it is not among the things the tests install) */
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module';
const draco3d = createRequire(import.meta.url)('draco3dgltf'), HERE = import.meta.dirname, OUT = path.join(HERE, '..', 'sealed', 'fixtures', 'tiles'), PHOTO = fs.readFileSync(path.join(HERE, '..', 'sealed', 'fixtures', 'synthetic-photo.jpg'));
const D = Math.PI / 180, A = 6378137, F = 1 / 298.257223563, E2 = F * (2 - F);
export const TOWN = { lat: 12.3, lon: 23.4, surface: { floor: 4, roof: 16 }, houses: { sea: 30, base: 0, roof: 21 } };
const ecef = (lat, lon, h) => { const s = Math.sin(lat * D), c = Math.cos(lat * D), n = A / Math.sqrt(1 - E2 * s * s); return [(n + h) * c * Math.cos(lon * D), (n + h) * c * Math.sin(lon * D), (n * (1 - E2) + h) * s]; };
/* metres east and north of the town's middle, as degrees on this world's round Earth (R 6371008.8), which is how the page counts */
const spot = (e, n) => [TOWN.lat + n / 111195.08, TOWN.lon + e / (111195.08 * Math.cos(TOWN.lat * D))];
const enc = await draco3d.createEncoderModule({});
/* a box as twelve triangles, corners counter-clockwise from outside: { e, n } its middle, w wide, d deep, from h0 to h1 */
const box = ({ e, n, w, d, h0, h1 }) => { const p = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => [e + (a * w) / 2, n + (b * d) / 2]), f = []; const quad = (a, b, c, dd) => f.push(a, b, c, a, c, dd); for (let i = 0; i < 4; i++) { const q = p[i], r = p[(i + 1) % 4]; quad([...q, h0], [...r, h0], [...r, h1], [...q, h1]); } quad(...p.map(q => [...q, h1])); return f; };
const sheet = (e0, n0, e1, n1, h) => [[e0, n0, h], [e1, n0, h], [e1, n1, h], [e0, n0, h], [e1, n1, h], [e0, n1, h]];
/* one part of a piece, packed: its corners as offsets from mid (metres from the middle of the Earth), y up as glTF wants it */
function part(corners, mid, { uv, col }) {
  const n = corners.length, pos = new Float32Array(n * 3), uvs = new Float32Array(n * 2), cols = new Float32Array(n * 3), idx = new Uint32Array(n); let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  corners.forEach(([e, nn, h], i) => { const [la, lo1] = spot(e, nn), q = ecef(la, lo1, h).map((x, k) => x - mid[k]), g = [q[0], q[2], -q[1]]; for (let k = 0; k < 3; k++) { pos[i * 3 + k] = g[k]; lo[k] = Math.min(lo[k], g[k]); hi[k] = Math.max(hi[k], g[k]); } uvs[i * 2] = [0, 1, 1, 0, 1, 0][i % 6]; uvs[i * 2 + 1] = [1, 1, 0, 1, 0, 0][i % 6]; if (col) for (let k = 0; k < 3; k++) cols[i * 3 + k] = col[k]; idx[i] = i; });
  const e = new enc.Encoder(), b = new enc.MeshBuilder(), m = new enc.Mesh(); b.AddFacesToMesh(m, n / 3, idx); const at = { POSITION: b.AddFloatAttributeToMesh(m, enc.POSITION, n, 3, pos) }; if (uv) at.TEXCOORD_0 = b.AddFloatAttributeToMesh(m, enc.TEX_COORD, n, 2, uvs); if (col) at.COLOR_0 = b.AddFloatAttributeToMesh(m, enc.COLOR, n, 3, cols);
  e.SetEncodingMethod(enc.MESH_EDGEBREAKER_ENCODING); e.SetSpeedOptions(5, 5); e.SetAttributeQuantization(enc.POSITION, 16); e.SetAttributeQuantization(enc.TEX_COORD, 12); e.SetAttributeQuantization(enc.COLOR, 8); const out = new enc.DracoInt8Array(), len = e.EncodeMeshToDracoBuffer(m, out); if (!len) throw new Error('not packed'); const raw = Buffer.alloc(len); for (let i = 0; i < len; i++) raw[i] = out.GetValue(i); for (const x of [out, m, b, e]) enc.destroy(x);
  return { raw, at, n, lo, hi, uv, col };
}
function piece(parts, mid, { rtc }) { // a b3dm: the middle either in its own table (Helsinki) or in the glTF (Japan)
  const bins = [], views = []; const put = b => { const o = bins.reduce((s, x) => s + x.length, 0); bins.push(b, Buffer.alloc((4 - (b.length % 4)) % 4)); views.push({ buffer: 0, byteOffset: o, byteLength: b.length }); return views.length - 1; };
  const photo = parts.some(p => p.uv) ? put(PHOTO) : -1, accessors = [], materials = [], prims = parts.map(p => { const v = put(p.raw), attributes = {}, a = (type, count, more = {}) => accessors.push({ componentType: 5126, count, type, ...more }) - 1; accessors.push({ componentType: 5125, count: p.n, type: 'SCALAR' }); const indices = accessors.length - 1; attributes.POSITION = a('VEC3', p.n, { min: p.lo, max: p.hi }); if (p.uv) attributes.TEXCOORD_0 = a('VEC2', p.n); if (p.col) attributes.COLOR_0 = a('VEC3', p.n); materials.push(p.uv ? { pbrMetallicRoughness: { baseColorTexture: { index: 0 }, metallicFactor: 0 } } : { pbrMetallicRoughness: { baseColorFactor: [1, 1, 1, 1], metallicFactor: 0 } }); return { attributes, indices, material: materials.length - 1, mode: 4, extensions: { KHR_draco_mesh_compression: { bufferView: v, attributes: p.at } } }; });
  const used = ['KHR_draco_mesh_compression', ...(rtc ? ['CESIUM_RTC'] : [])], bin = Buffer.concat(bins), json = { asset: { version: '2.0', generator: 'Open World tests' }, extensionsUsed: used, extensionsRequired: used, ...(rtc ? { extensions: { CESIUM_RTC: { center: mid } } } : {}), scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0 }], meshes: [{ primitives: prims }], accessors, materials, bufferViews: views, buffers: [{ byteLength: bin.length }], ...(photo >= 0 ? { images: [{ bufferView: photo, mimeType: 'image/jpeg' }], samplers: [{}], textures: [{ source: 0, sampler: 0 }] } : {}) };
  const pad = (s, n, k) => { let b = Buffer.from(s); while ((b.length + k) % n) b = Buffer.concat([b, Buffer.from(' ')]); return b; }, jb = pad(JSON.stringify(json), 4, 0), u32 = (...l) => { const b = Buffer.alloc(l.length * 4); l.forEach((x, i) => b.writeUInt32LE(x, i * 4)); return b; };
  const glb = Buffer.concat([u32(0x46546c67, 2, 12 + 8 + jb.length + 8 + bin.length, jb.length, 0x4e4f534a), jb, u32(bin.length, 0x004e4942), bin]), ft = pad(JSON.stringify(rtc ? { BATCH_LENGTH: 0 } : { BATCH_LENGTH: 0, RTC_CENTER: mid }), 8, 28);
  return Buffer.concat([u32(0x6d643362, 1, 28 + ft.length + glb.length, ft.length, 0, 0, 0), ft, glb]);
}
const region = (e0, n0, e1, n1, lo, hi) => { const [s, w] = spot(e0, n0), [n, e] = spot(e1, n1); return { region: [w * D, s * D, e * D, n * D, lo, hi] }; };
const write = (f, b) => { const p = path.join(OUT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, b); };
fs.rmSync(OUT, { recursive: true, force: true });

/* ---- the surface: 320 m square, a house 40 by 40 m in each quarter; one coarse piece, four fine ones in a file of their own. Its heights count from the sea ---- */
{ const S = TOWN.surface, H = [[-80, -80], [80, -80], [-80, 80], [80, 80]], ground = (e0, n0, e1, n1) => sheet(e0, n0, e1, n1, S.floor), house = ([e, n], roof = S.roof) => box({ e, n, w: 40, d: 40, h0: S.floor, h1: roof }), mid = (e, n) => ecef(...spot(e, n), S.floor);
  write('surface/coarse.b3dm', piece([part([...ground(-160, -160, 160, 160), ...H.flatMap(h => house(h, S.roof - 3))], mid(0, 0), { uv: true })], mid(0, 0), {}));
  H.forEach(([e, n], i) => write(`surface/fine/${i}.b3dm`, piece([part([...ground(e - 80, n - 80, e + 80, n + 80), ...house([e, n])], mid(e, n), { uv: true })], mid(e, n), {})));
  const leaf = H.map(([e, n], i) => ({ boundingVolume: region(e - 80, n - 80, e + 80, n + 80, S.floor, S.roof), geometricError: 0, content: { uri: `${i}.b3dm` } }));
  write('surface/fine/tileset.json', JSON.stringify({ asset: { version: '1.0' }, geometricError: 6, root: { boundingVolume: region(-160, -160, 160, 160, S.floor, S.roof), geometricError: 6, refine: 'REPLACE', children: leaf } }));
  write('surface/tileset.json', JSON.stringify({ asset: { version: '1.0' }, geometricError: 40, root: { boundingVolume: region(-160, -160, 160, 160, S.floor, S.roof), geometricError: 20, refine: 'REPLACE', content: { uri: 'coarse.b3dm' }, children: [{ boundingVolume: region(-160, -160, 160, 160, S.floor, S.roof), geometricError: 6, content: { uri: 'fine/tileset.json' } }] } })); }

/* ---- the houses: a list of towns with one town in it; the coarse piece holds the tower alone, the two fine ones every house, one of them plain. Its heights count from the ellipsoid, 30 m below the sea there ---- */
{ const Q = TOWN.houses, h0 = Q.sea + Q.base, h1 = Q.sea + Q.roof, west = [{ e: -60, n: 0, w: 30, d: 30, h0, h1 }], east = [{ e: 60, n: 0, w: 30, d: 30, h0, h1: h0 + 60 }, { e: 60, n: 60, w: 20, d: 20, h0, h1 }], mid = e => ecef(...spot(e, 0), h0);
  write('towns/99999_test-shi_city_2025_citygml_1_op_bldg_3dtiles_lod2/tower.b3dm', piece([part(box(east[0]), mid(60), { uv: true })], mid(60), { rtc: true }));
  write('towns/99999_test-shi_city_2025_citygml_1_op_bldg_3dtiles_lod2/west.b3dm', piece([part(box(west[0]), mid(-60), { col: [1, 1, 1] })], mid(-60), { rtc: true }));
  write('towns/99999_test-shi_city_2025_citygml_1_op_bldg_3dtiles_lod2/east.b3dm', piece([part(box(east[0]), mid(60), { uv: true }), part(box(east[1]), mid(60), { col: [0.8, 0.2, 0.1] })], mid(60), { rtc: true }));
  const all = region(-160, -160, 160, 160, h0, h0 + 60);
  write('towns/99999_test-shi_city_2025_citygml_1_op_bldg_3dtiles_lod2/tileset.json', JSON.stringify({ asset: { version: '1.0' }, geometricError: 90, root: { boundingVolume: all, geometricError: 60, refine: 'REPLACE', content: { uri: 'tower.b3dm' }, children: [{ boundingVolume: region(-160, -160, 0, 160, h0, h1), geometricError: 0, content: { uri: 'west.b3dm' } }, { boundingVolume: region(0, -160, 160, 160, h0, h0 + 60), geometricError: 0, content: { uri: 'east.b3dm' } }] } }));
  write('towns/list.json', JSON.stringify({ asset: { version: '1.0' }, geometricError: 50000, root: { boundingVolume: all, geometricError: 50000, refine: 'ADD', children: [{ boundingVolume: all, geometricError: 500, content: { uri: '99999_test-shi_city_2025_citygml_1_op_bldg_3dtiles_lod2/tileset.json' } }] } })); }
const list = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(f => (f.isDirectory() ? list(path.join(d, f.name)) : [path.join(d, f.name)])); let sum = 0; for (const f of list(OUT)) { const n = fs.statSync(f).size; sum += n; console.log(path.relative(OUT, f), n); } console.log(sum, 'bytes');
