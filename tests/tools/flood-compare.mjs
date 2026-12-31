/* SPDX-License-Identifier: MIT, Copyright (c) 2026 Ranaji Deb (licences/OpenWorldFlood-MIT.txt)

   The flood of js/flood.js beside LISFLOOD-FP itself, on the same ground with the same water: science/flood.md tells what came out.

     node tests/tools/flood-compare.mjs <the program lisflood> <a folder for the files> [only these cases, with commas, or all] [steps]

   - in place of the program lets this model run alone; keep takes what LISFLOOD-FP left in the folder the last time. With the word steps at the end both also run
   the three rivers with steps a third as long, once with the same weight and once with one that follows. Where water comes in at a spot, LISFLOOD-FP also solves the full
   shallow water equations (its solver fv1): so one sees which of the simpler ones comes nearer to them. It does not do that for rain. What comes out: table.csv in that folder.

   LISFLOOD-FP is a program of the University of Bristol under the GNU General Public License (https://doi.org/10.5281/zenodo.6912932; what stands
   in science/ was reckoned with version 8.1 as it lies at https://github.com/Dewberry/lisflood-fp, built with double precision). Nothing of it is in this repository; whoever wants to repeat this builds it himself.
   Both get the same files: ours are written by the same lines that write them for a visitor (F.pack in js/flood.js). The real grounds lie in tests/static/fixtures/flood-ground.json:
   heights of Mapterhorn to the millimetre (from the Digital Terrain Model of the Czech Republic, 4th generation, © ČÚZK, CC BY 4.0) and what OpenStreetMap has on
   each cell (© OpenStreetMap contributors, ODbL), as the site put them together on 31 December 2026. */
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { execFileSync } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../', import.meta.url)), [prog, dir, only = 'all', more = ''] = process.argv.slice(2); await import(root + 'js/flood.js'); const F = globalThis.OWFlood;

/* ---- the cases ---- */
const GROUND = JSON.parse(fs.readFileSync(root + 'tests/static/fixtures/flood-ground.json', 'utf8'));
const unpack = q => { const d = new Int32Array(new Uint8Array(zlib.inflateRawSync(Buffer.from(q.z, 'base64'))).buffer), z = new Float64Array(d.length); let v = 0; for (let p = 0; p < d.length; p++) { v += d[p]; z[p] = Math.round((q.low + v / 1000) * 1000) / 1000; } return { z, ground: new Uint8Array(zlib.inflateRawSync(Buffer.from(q.ground, 'base64'))) }; };
const place = (name, more) => { const q = GROUND[name], g = unpack(q); return { lat: q.lat, lon: q.lon, n: q.n, dx: q.dx, houses: true, take: false, after: 1, made: 0, site: 'flood-compare', tiles: q.tiles, ...g, ...more }; };
/* made ground: a field as flat as a table (as in test 4 of the Environment Agency), and four by four hollows on a gentle slope (as in its test 2) */
const made = (n, dx, f, more) => ({ lat: 50, lon: 15, n, dx, houses: false, take: false, made: 0, site: 'flood-compare', tiles: [], z: Float64Array.from({ length: n * n }, (_, p) => Math.round(f(((p % n) + 0.5) * dx, (((p / n) | 0) + 0.5) * dx) * 1000) / 1000), ground: new Uint8Array(n * n).fill(3), ...more });
const L = 2000, CASES = {
  field: () => made(200, 10, () => 100, { what: 'river', flow: 20, hours: 2, after: 1 }),
  hollows: () => made(100, 20, (x, y) => 110 - y / 1500 - x / 3000 - 0.25 * (1 - Math.cos((8 * Math.PI * x) / L)) * (1 - Math.cos((8 * Math.PI * y) / L)) / 2, { what: 'river', flow: 20, hours: 1.5, after: 10.5 }),
  'prague, river': () => place('prague', { what: 'river', flow: 100, hours: 1 }), 'krumlov, river': () => place('krumlov', { what: 'river', flow: 100, hours: 1 }), 'budejovice, river': () => place('budejovice', { what: 'river', flow: 100, hours: 1 }),
  'prague, rain': () => place('prague', { what: 'rain', mm: 60, hours: 1 }), 'krumlov, rain': () => place('krumlov', { what: 'rain', mm: 60, hours: 1 }), 'budejovice, rain': () => place('budejovice', { what: 'rain', mm: 60, hours: 1 }),
};

/* ---- files ---- */
const unzip = b => { const v = new DataView(b.buffer, b.byteOffset, b.byteLength), out = new Map(); let p = b.length - 22; while (v.getUint32(p, true) !== 0x06054b50) p--; let q = v.getUint32(p + 16, true); for (let k = v.getUint16(p + 10, true); k--;) { const how = v.getUint16(q + 10, true), size = v.getUint32(q + 20, true), nl = v.getUint16(q + 28, true), at = v.getUint32(q + 42, true), name = Buffer.from(b.subarray(q + 46, q + 46 + nl)).toString(), from = at + 30 + v.getUint16(at + 26, true) + v.getUint16(at + 28, true), raw = b.subarray(from, from + size); out.set(name, how ? zlib.inflateRawSync(raw) : Buffer.from(raw)); q += 46 + nl + v.getUint16(q + 30, true) + v.getUint16(q + 32, true); } return out; };
const asc = f => { const t = fs.readFileSync(f, 'utf8').trim().split(/\s+/); let i = 0; while (/^[a-z]/i.test(t[i])) i += 2; return Float64Array.from(t.slice(i), Number); };

/* ---- one beside the other ---- */
/* how deep each cell lies below the lowest way out of the hollow it is in: from the edges inwards, always on from the lowest cell reached so far */
const hollow = (z, n) => { const f = new Float64Array(z.length).fill(Infinity), done = new Uint8Array(z.length), heap = [], up = i => { while (i) { const j = (i - 1) >> 1; if (heap[j][0] <= heap[i][0]) return; [heap[i], heap[j]] = [heap[j], heap[i]]; i = j; } }, put = (v, p) => { f[p] = v; done[p] = 1; heap.push([v, p]); up(heap.length - 1); };
  const take = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; for (let i = 0; ;) { let j = 2 * i + 1; if (j >= heap.length) break; if (j + 1 < heap.length && heap[j + 1][0] < heap[j][0]) j++; if (heap[i][0] <= heap[j][0]) break; [heap[i], heap[j]] = [heap[j], heap[i]]; i = j; } } return top; };
  for (let p = 0; p < z.length; p++) { const x = p % n, y = (p / n) | 0; if (!x || !y || x === n - 1 || y === n - 1) put(z[p], p); } while (heap.length) { const [v, p] = take(), x = p % n; for (const q of [p - n, p + n, x ? p - 1 : -1, x < n - 1 ? p + 1 : -1]) if (q >= 0 && q < z.length && !done[q]) put(Math.max(z[q], v), q); } return f.map((v, p) => v - z[p]); };
const WET = 0.1, BIG = 0.5, m = v => +v.toFixed(4);
/* the highest depths a and b, wherever either says at least ten centimetres */
const beside = (a, b, pit) => { let both = 0, cells = 0, sq = 0, big = 0, yards = 0, rest = 0, k = 0, most = 0; const off = []; for (let p = 0; p < a.length; p++) { const u = a[p] >= WET, v = b[p] >= WET; if (!u && !v) continue; cells++; if (u && v) both++; const d = Math.abs(a[p] - b[p]); off.push(d); sq += d * d; if (d > most) most = d; if (d > BIG) { big++; if (pit[p] > BIG) yards++; } else { rest += d * d; k++; } } off.sort((x, y) => x - y);
  return { cells, deep_in_both: m(both / cells), median_m: m(off[cells >> 1]), p95_m: m(off[Math.floor(cells * 0.95)]), rmse_m: m(Math.sqrt(sq / cells)), largest_m: m(most), over_half_a_metre: big, of_these_in_closed_hollows: yards, rmse_of_the_others_m: m(Math.sqrt(rest / k)) }; };
const slug = t => t.replace(/\W+/g, '-'), rows = [], tell = (name, first, second, r) => { rows.push({ case: name, first, second, ...r }); console.log(JSON.stringify(rows[rows.length - 1])); };
const ours = (o, scheme) => { const s = F.setUp({ ...o, scheme }); while (s.run.t < s.end) s.run.step(F.stop(s)); return s; };
/* both on the same files, in a folder of their own */
const theirs = async (s, at, full) => { const files = unzip((await F.pack(s, [[0, 0, 0, 0, 0, 0, 0, 0, 0]], F.WORDS)).bytes), max = path.join(at, 'results', 'res.max'); if (prog !== 'keep') fs.rmSync(at, { recursive: true, force: true }); fs.mkdirSync(path.join(at, 'results'), { recursive: true }); for (const [k, b] of files) { const f = /lisflood-fp\/(.+)$/.exec(k); if (!f) continue; const to = path.join(at, f[1]); if (prog === 'keep' && f[1] !== 'case.par' && fs.existsSync(to) && !fs.readFileSync(to).equals(b)) throw new Error(`${to} is not what LISFLOOD-FP was given`); fs.writeFileSync(to, full && f[1] === 'case.par' ? b.toString().replace(/^acceleration\ntheta .*$/m, 'fv1\ncfl 0.5').replace(/^initial_tstep .*$/m, 'initial_tstep 1') : b); }
  fs.writeFileSync(path.join(at, 'ours.max'), F.asc(s.g, s.run.hmax)); if (prog === '-') return null; if (prog !== 'keep') fs.writeFileSync(path.join(at, 'said.txt'), execFileSync(path.resolve(prog), ['-v', 'case.par'], { cwd: at, encoding: 'utf8', maxBuffer: 1e9, stdio: ['ignore', 'pipe', 'pipe'] })); return asc(max); };
const LIMIT = 'Open World Flood', FREE = 'Open World Flood, no Froude limit, weight follows the step', LF = 'LISFLOOD-FP 8.1', FULL = 'LISFLOOD-FP 8.1, full equations';
for (const [name, make] of Object.entries(CASES)) { if (only !== 'all' && !only.split(',').some(k => slug(name).includes(k))) continue; const o = make(), at = path.join(dir, slug(name)), s = ours(o), pit = hollow(s.z, o.n), b = await theirs(s, at), free = ours(o, { froude: Infinity, even: true }); fs.writeFileSync(path.join(at, 'ours-no-limit.max'), F.asc(s.g, free.run.hmax)); console.log(name, JSON.stringify({ steps: s.run.steps, lost_or_made: s.run.error(), held_at_the_limit: m(s.run.held / Math.max(1, s.run.faces)), steps_without_limit: free.run.steps }));
  if (b) { tell(name, LIMIT, LF, beside(s.run.hmax, b, pit)); tell(name, FREE, LF, beside(free.run.hmax, b, pit)); }
  if (b && o.what === 'river') { const w = await theirs(s, at + '-full', true); tell(name, LIMIT, FULL, beside(s.run.hmax, w, pit)); tell(name, FREE, FULL, beside(free.run.hmax, w, pit)); tell(name, LF, FULL, beside(b, w, pit)); }
  if (more === 'steps' && /river/.test(name)) for (const [what, scheme] of [['steps a third as long', { a: 0.7 / 3 }], ['steps a third as long, weight follows the step', { a: 0.7 / 3, even: true }]]) { const s1 = ours(o, scheme), b1 = await theirs(s1, `${at}-${slug(what)}`); tell(name, `${LIMIT}, ${what}`, LIMIT, beside(s1.run.hmax, s.run.hmax, pit)); if (b1) { tell(name, `${LF}, ${what}`, LF, beside(b1, b, pit)); tell(name, `${LIMIT}, ${what}`, `${LF}, ${what}`, beside(s1.run.hmax, b1, pit)); } } }
if (rows.length) fs.writeFileSync(path.join(dir, 'table.csv'), Object.keys(rows[0]).join(',') + '\n' + rows.map(r => Object.values(r).map(v => (/,/.test(v) ? `"${v}"` : v)).join(',')).join('\n') + '\n');
