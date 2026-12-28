/* One large file with many map tiles in it (PMTiles, version 3), as the Overture Maps Foundation publishes its houses:
   things = [{ layer: 'building' or 'building_part', ring: [[lat, lon], ...], p: { roof_shape: 'gabled', ... } }]. */
import zlib from 'node:zlib';
import { mapTile } from './mvt.mjs';
const varint = n => { const o = []; while (n > 127) { o.push((n % 128) | 128); n = Math.floor(n / 128); } o.push(n); return o; };
const along = (z, x, y) => { let d = (4 ** z - 1) / 3; for (let s = 2 ** (z - 1); s >= 1; s /= 2) { const rx = x & s ? 1 : 0, ry = y & s ? 1 : 0; d += s * s * ((3 * rx) ^ ry); x &= s - 1; y &= s - 1; if (!ry) { if (rx) { x = s - 1 - x; y = s - 1 - y; } [x, y] = [y, x]; } } return d; };
export function pmtiles(things, z = 14) {
  const s = 2 ** z, at = ([lat, lon]) => { const r = Math.sin((lat * Math.PI) / 180); return [Math.floor(((lon + 180) / 360) * s), Math.floor((0.5 - Math.log((1 + r) / (1 - r)) / (4 * Math.PI)) * s)]; }, keys = new Set(); for (const t of things) for (const q of t.ring) keys.add(at(q).join('/'));
  const tiles = [...keys].map(k => { const [x, y] = k.split('/').map(Number); return { id: along(z, x, y), data: zlib.gzipSync(mapTile(things, z, x, y)) }; }).sort((a, b) => a.id - b.id); let off = 0, was = 0; const ids = [], runs = [], lens = [], offs = []; for (const t of tiles) { ids.push(...varint(t.id - was)); was = t.id; runs.push(1); lens.push(...varint(t.data.length)); offs.push(...varint(off + 1)); off += t.data.length; }
  const root = zlib.gzipSync(Buffer.from([...varint(tiles.length), ...ids, ...runs, ...lens, ...offs])), meta = zlib.gzipSync('{}'), h = Buffer.alloc(127); h.write('PMTiles', 0, 'latin1'); h[7] = 3; const L = (o, v) => h.writeBigUInt64LE(BigInt(v), o);
  L(8, 127); L(16, root.length); L(24, 127 + root.length); L(32, meta.length); L(40, 127 + root.length + meta.length); L(48, 0); L(56, 127 + root.length + meta.length); L(64, off); L(72, tiles.length); L(80, tiles.length); L(88, tiles.length); h[96] = 1; h[97] = 2; h[98] = 2; h[99] = 1; h[100] = z; h[101] = z;
  return Buffer.concat([h, root, meta, ...tiles.map(t => t.data)]);
}
