/* Makes data/sheets.js: old plans of towns that libraries have scanned and give away, each with two sums that say where a spot on the ground lies on it.

     node tests/tools/sheets.mjs > out.txt     reads tests/tools/sheets.txt, asks Allmaps and the libraries, prints a line on each sheet and then the file, between two marks
     node tests/tools/sheets.mjs keep          puts what stood between the marks in out.txt into data/sheets.js (for when it ran on GitHub's machine: the workflow “Try out map services” with the one word sheets)

   A line of sheets.txt: number of the map in Allmaps | year | library | title. The number is the end of https://annotations.allmaps.org/maps/…; what lies at a spot is found with
   https://annotations.allmaps.org/maps?limit=100&maxArea=400000000&intersects=latitude,longitude. The points that people have pinned there are free for all (CC0). Whether the scan is free says the library: look into the
   sheet's own record before it goes into the list, and only if that says public domain, out of copyright or a free licence. Many of the finest (David Rumsey's, the Bodleian's, those of Gallica) are not for sites that earn money.

   An old map is never quite true. Few points make a plain sum (turned, stretched), many allow for a bend. Which one is taken is tried out: each point is left out once, and the sum made from the others has to find it. */
import fs from 'node:fs';
const here = new URL('.', import.meta.url), read = f => fs.readFileSync(new URL(f, here), 'utf8');
export const LIBRARIES = {
  leventhal: { at: 'https://iiif.digitalcommonwealth.org/iiif/2/', credit: 'Norman B. Leventhal Map & Education Center at the Boston Public Library, no known restrictions' },
  leiden: { at: 'https://iiif.universiteitleiden.nl/iiif/2/', credit: 'Leiden University Libraries, Collection Bodel Nijenhuis, public domain' },
  nypl: { at: 'https://iiif.nypl.org/iiif/', credit: 'The New York Public Library, Lionel Pincus and Princess Firyal Map Division, public domain' },
  victoria: { at: 'https://rosetta.slv.vic.gov.au/iiif/2/', credit: 'State Library Victoria, out of copyright' },
  congress: { at: 'https://tile.loc.gov/image-services/iiif/', credit: 'Library of Congress, Geography and Map Division, public domain' },
  yale: { at: 'https://images.collections.yale.edu/iiif/2/', credit: 'Yale University Art Gallery, CC0' },
  vienna: { at: 'https://phaidra.univie.ac.at/', credit: 'Universität Wien, Kartensammlung, public domain' }
};
const merc = (lo, la) => [lo / 360 + 0.5, 0.5 - Math.log(Math.tan(Math.PI / 4 + (la * Math.PI) / 360)) / (2 * Math.PI)], back = (x, y) => [(x - 0.5) * 360, (2 * Math.atan(Math.exp((0.5 - y) * 2 * Math.PI)) - Math.PI / 2) * (180 / Math.PI)];
/* ordinary least squares, by elimination */
const solve = (A, b) => { const n = A[0].length, M = Array.from({ length: n }, (_, i) => [...Array.from({ length: n }, (_, j) => A.reduce((s, r) => s + r[i] * r[j], 0)), A.reduce((s, r, k) => s + r[i] * b[k], 0)]); for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k; [M[i], M[p]] = [M[p], M[i]]; if (Math.abs(M[i][i]) < 1e-12) return null; for (let k = 0; k < n; k++) if (k !== i) { const f = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; } } return M.map((r, i) => r[n] / r[i]); };
const terms = (u, v, d) => { const t = []; for (let s = 0; s <= d; s++) for (let k = s; k >= 0; k--) t.push(u ** k * v ** (s - k)); return t; };
/* the kinds of sum: 0 turned and made larger only, 1 stretched as well, 2 and 3 bent */
export const fit = (P, d) => { if (!d) { const A = [], b = []; for (const [u, v, x, y] of P) { A.push([1, 0, u, -v], [0, 1, v, u]); b.push(x, y); } const s = solve(A, b); return s && [[s[0], s[2], -s[3]], [s[1], s[3], s[2]]]; } const A = P.map(([u, v]) => terms(u, v, d)), x = solve(A, P.map(p => p[2])), y = solve(A, P.map(p => p[3])); return x && y && [x, y]; };
export const at = (S, u, v) => { const d = S[0].length === 3 ? 1 : S[0].length === 6 ? 2 : 3, t = terms(u, v, d); return S.map(c => c.reduce((s, a, i) => s + a * t[i], 0)); };
const NEED = [2, 3, 6, 10], off = (S, P) => P.map(([u, v, x, y]) => { const q = at(S, u, v); return Math.hypot(q[0] - x, q[1] - y); }), rms = l => Math.sqrt(l.reduce((s, a) => s + a * a, 0) / l.length);
/* how far the sums made without a point miss it */
const missed = (P, d) => { if (P.length <= NEED[d]) return Infinity; const l = []; for (let i = 0; i < P.length; i++) { const S = fit(P.filter((_, j) => j !== i), d); if (!S) return Infinity; l.push(off(S, [P[i]])[0]); } return rms(l); };
/* a point that somebody put in the wrong place goes: one without which all others agree far better, and from which it lies far off */
const honest = P => { while (P.length > 3) { const all = rms(off(fit(P, 0), P)); let good = null; for (let i = 0; i < P.length; i++) { const Q = P.filter((_, j) => j !== i), S = fit(Q, 0); if (!S) continue; const r = rms(off(S, Q)), m = off(S, [P[i]])[0]; if (!good || r < good.r) good = { Q, r, m }; } if (!good || good.r > all * (P.length > 5 ? 0.6 : 0.3) || good.m < 4 * good.r || good.m < 5) break; P = good.Q; } return P; };
export const best = P0 => { const P = honest(P0), t = [0, 1, 2, 3].map(d => missed(P, d)); let d = P.length === 3 ? 1 : 0; if (P.length > 3) for (const k of [1, 2, 3]) if (t[k] < t[d] * 0.85 && t[k] < t[d] - 2) d = k; let S = fit(P, d);
  if (P.length === 3) { /* three points fit any stretching: is it a likely one? */ const [[, a, b], [, c, e]] = S, p = Math.hypot(a, c), q = Math.hypot(b, e), skew = Math.abs(a * b + c * e) / (p * q); if (Math.max(p / q, q / p) > 1.06 || skew > 0.06) S = fit(P, (d = 0)); } return { S, d, P, rms: rms(off(S, P)), loo: t[d] }; };
/* the way back, from a spot on the sheet to one on the ground: guessed, looked where that lies, and mended */
export const ground = (S, x, y) => { let u = 0, v = 0; const e = 1e-4; for (let i = 0; i < 30; i++) { const [a, b] = at(S, u, v), [a1, b1] = at(S, u + e, v), [a2, b2] = at(S, u, v + e), ax = (a1 - a) / e, bx = (b1 - b) / e, ay = (a2 - a) / e, by = (b2 - b) / e, det = ax * by - ay * bx, dx = x - a, dy = y - b; u += (by * dx - ay * dy) / det; v += (ax * dy - bx * dx) / det; if (Math.hypot(dx, dy) < 0.01) break; } return [u, v]; };
/* the edge of a map with fewer corners */
export const thin = (r, tol) => { const keep = new Set([0, r.length - 1]), go = (i, j) => { let far = tol, at = -1; const [ax, ay] = r[i], [bx, by] = r[j], l = Math.hypot(bx - ax, by - ay) || 1; for (let k = i + 1; k < j; k++) { const d = Math.abs((bx - ax) * (ay - r[k][1]) - (ax - r[k][0]) * (by - ay)) / l; if (d > far) { far = d; at = k; } } if (at > 0) { keep.add(at); go(i, at); go(at, j); } }; if (r.length < 5) return r; const half = r.length >> 1; keep.add(half); go(0, half); go(half, r.length - 1); return [...keep].sort((a, b) => a - b).map(i => r[i]); };
const num = (v, n) => +v.toPrecision(n);
/* out of an entry of Allmaps and the library's word on its picture: the row, and how good it is */
export const row = (id, year, lib, title, note, info) => {
  const L = LIBRARIES[lib], src = note.target.source, url = src.id.replace(/\/$/, ''); if (!url.startsWith(L.at)) throw new Error('not from ' + lib + ': ' + url); const w = info.width, h = info.height, kx = w / src.width, ky = h / src.height, t = (info.tiles || [])[0] || {}, tile = t.width || 1024, most = Math.max(...(t.scaleFactors || [2 ** Math.ceil(Math.log2(Math.max(w, h) / tile))]), 1), v = /\/image\/3\//.test(JSON.stringify(info['@context'] || '')) || info.type === 'ImageService3' ? 3 : 2;
  const pts = note.body.features.map(f => [...merc(...f.geometry.coordinates), f.properties.resourceCoords[0] * kx, f.properties.resourceCoords[1] * ky]), edge = [...note.target.selector.value.matchAll(/(-?[\d.]+),(-?[\d.]+)/g)].map(m => [Math.max(0, Math.min(w, +m[1] * kx)), Math.max(0, Math.min(h, +m[2] * ky))]);
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), c0 = [(Math.min(...xs) + Math.max(...xs)) / 2, (Math.min(...ys) + Math.max(...ys)) / 2], K = 2 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)), c = [num(c0[0], 11), num(c0[1], 11), num(K, 6)], P = pts.map(([x, y, a, b]) => [(x - c[0]) * c[2], (y - c[1]) * c[2], a, b]);
  const B = best(P), ring = thin(edge, w * 0.003), G = ring.map(([x, y]) => { const g = ground(B.S, x, y); return back(g[0] / c[2] + c[0], g[1] / c[2] + c[1]); }), bb = [Math.min(...G.map(g => g[0])), Math.min(...G.map(g => g[1])), Math.max(...G.map(g => g[0])), Math.max(...G.map(g => g[1]))].map(v => +v.toFixed(5));
  const J = at(B.S, 0.5, 0), J0 = at(B.S, 0, 0), metres = ((0.5 / c[2]) * 40075016.68 * Math.cos((back(c[0], c[1])[1] * Math.PI) / 180)) / Math.hypot(J[0] - J0[0], J[1] - J0[1]);
  return { row: [id, year, title, lib, url.slice(L.at.length), w, h, tile, most, v, c, B.S[0].map(a => num(a, 7)), B.S[1].map(a => num(a, 7)), ring.flat().map(Math.round), bb], note: { points: pts.length, used: B.P.length, kind: B.d, off: B.rms * metres, missed: B.loo * metres, metres, wide: (bb[2] - bb[0]) * 111.2 * Math.cos((bb[1] * Math.PI) / 180), high: (bb[3] - bb[1]) * 111.2 } };
};
export const list = () => read('sheets.txt').split('\n').filter(l => l.trim() && !l.startsWith('#')).map(l => { const [id, year, lib, title] = l.split('|').map(s => s.trim()); return { id, year: +year, lib, title }; });
export const file = rows => `/* Old plans of towns from libraries, placed on the ground by people who use Allmaps. Made by tests/tools/sheets.mjs from tests/tools/sheets.txt: change it there. What the numbers mean says OW.shelf in layers/archive.js */
window.OW.SHEETS = { libraries: ${JSON.stringify(Object.fromEntries(Object.entries(LIBRARIES).filter(([k]) => rows.some(r => r[3] === k))))}, sheets: [
${rows.map(r => JSON.stringify(r)).join(',\n')}
] };
`;

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  if (process.argv[2] === 'keep') { const t = fs.readFileSync(process.argv[3] || 'out.txt', 'utf8').split('\n').map(l => l.replace(/^\S+Z /, '')), a = t.indexOf('<<<<sheets'), b = t.indexOf('sheets>>>>'); if (a < 0 || b < a) throw new Error('no marks'); fs.writeFileSync(new URL('../../data/sheets.js', here), t.slice(a + 1, b).join('\n') + '\n'); console.log(t.slice(a + 1, b).length - 4, 'sheets'); }
  else {
    const get = async (u, o = {}) => { for (let i = 0; ; i++) { try { const r = await fetch(u, { headers: { Origin: 'https://freeopenworld.github.io', 'User-Agent': 'OpenWorld/1.0 (https://github.com/FreeOpenWorld/OpenWorld)' }, signal: AbortSignal.timeout(40000), ...o }); if (!r.ok) throw new Error('HTTP ' + r.status); return r; } catch (e) { if (i > 1) throw e; await new Promise(s => setTimeout(s, 3000)); } } }, rows = [];
    for (const s of list()) { try { const note = await (await get('https://annotations.allmaps.org/maps/' + s.id)).json(), url = note.target.source.id.replace(/\/$/, ''), info = await (await get(url + '/info.json')).json(), r = row(s.id, s.year, s.lib, s.title, note, info), n = r.note, t0 = Date.now(), k = Math.min(r.row[8], 4), T = r.row[7] * k, px = await get(`${url}/0,0,${Math.min(T, info.width)},${Math.min(T, info.height)}/${Math.ceil(Math.min(T, info.width) / k)},${r.row[9] === 3 ? Math.ceil(Math.min(T, info.height) / k) : ''}/0/default.jpg`), size = (await px.arrayBuffer()).byteLength;
      const bad = n.off > Math.max(60, Math.min(160, 25 * n.wide)); if (!bad) rows.push(r.row); console.log(`${bad ? 'TOO FAR OFF, LEFT OUT: ' : ''}SHEET ${s.id} ${s.year} ${s.title}: ${n.used}/${n.points} points, kind ${n.kind}, off ${n.off.toFixed(1)} m, missed ${n.missed.toFixed(1)} m, ${n.metres.toFixed(2)} m to a dot, ${n.wide.toFixed(1)} x ${n.high.toFixed(1)} km, tile ${r.row[7]} most ${r.row[8]} v${r.row[9]}, piece ${Math.round(size / 1024)} KB in ${Date.now() - t0} ms, others may read it: ${px.headers.get('access-control-allow-origin')}`); } catch (e) { console.log(`SHEET ${s.id} ${s.title}: ${e.message}`); } }
    console.log('<<<<sheets\n' + file(rows) + 'sheets>>>>');
  }
}
