/* The heights of a made-up land, as a picture in the way the open elevation tiles write them ("terrarium"): three colours
   hold one height. height(lat, lon) gives metres. */
import zlib from 'node:zlib';
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return b => { let c = 0xffffffff; for (const v of b) c = t[(c ^ v) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }; })();
const chunk = (name, data) => { const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length, 0); b.write(name, 4, 'latin1'); data.copy(b, 8); b.writeUInt32BE(CRC(b.subarray(4, 8 + data.length)), 8 + data.length); return b; };
export function demTile(height, z, x, y, n = 256) {
  const raw = Buffer.alloc(n * (n * 3 + 1)), s = 2 ** z; for (let j = 0; j < n; j++) { const lat = (Math.atan(Math.sinh(Math.PI * (1 - (2 * (y + (j + 0.5) / n)) / s))) * 180) / Math.PI; for (let i = 0; i < n; i++) { const v = height(lat, ((x + (i + 0.5) / n) / s) * 360 - 180) + 32768, o = j * (n * 3 + 1) + 1 + i * 3; raw[o] = Math.floor(v / 256); raw[o + 1] = Math.floor(v) % 256; raw[o + 2] = Math.floor((v % 1) * 256); } }
  const head = Buffer.alloc(13); head.writeUInt32BE(n, 0); head.writeUInt32BE(n, 4); head[8] = 8; head[9] = 2; return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
/* one flat colour, for a stand-in map service */
export function flatTile([r, g, b], n = 64) { const raw = Buffer.alloc(n * (n * 3 + 1)); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const o = j * (n * 3 + 1) + 1 + i * 3; raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; } const head = Buffer.alloc(13); head.writeUInt32BE(n, 0); head.writeUInt32BE(n, 4); head[8] = 8; head[9] = 2; return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]); }
