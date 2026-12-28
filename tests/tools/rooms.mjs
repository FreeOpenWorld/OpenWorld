/* What is mapped inside houses, written as https://github.com/FreeOpenWorld/rooms writes it: from a list of elements in the
   way OpenStreetMap's servers give them, the list of squares and a file for each. */
const Z = 15, N = 2 ** Z, E = 1e7, TYPE = { way: 'w', relation: 'r', node: 'n' };
const X = lon => Math.floor((lon / 360 + 0.5) * N), Y = lat => { const s = Math.sin((lat * Math.PI) / 180); return Math.floor((0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * N); };
export function roomFiles(els) {
  const T = new Map(), put = (k, e) => { if (!T.has(k)) T.set(k, []); T.get(k).push(e); };
  for (const e of els) {
    const b = e.bounds, g = e.geometry || (e.members && e.members[0].geometry), ps = b ? [[b.minlat, b.minlon], [b.maxlat, b.maxlon]] : g ? g.map(p => [p.lat, p.lon]) : [[e.lat, e.lon]], w = ps.map(p => p.map(v => Math.round(v * E)));
    const named = !e.tags.indoor && !e.tags.door && !e.tags.entrance && !e.tags.highway, shape = named ? (b ? w.flat() : [...w[0], ...w[0]]) : w.flatMap((p, i) => (i ? [p[0] - w[i - 1][0], p[1] - w[i - 1][1]] : p));
    const xs = ps.map(p => X(p[1])), ys = ps.map(p => Y(p[0])); for (let x = Math.min(...xs); x <= Math.max(...xs); x++) for (let y = Math.min(...ys); y <= Math.max(...ys); y++) put(x * N + y, [TYPE[e.type], e.id, e.tags, shape]);
  }
  const keys = [...T.keys()].sort((a, b) => a - b); let was = 0; const files = { 'index.json': { v: 1, z: Z, at: '2026-12-28', edited: '2026-12-28', n: keys.length, t: keys.map(k => { const d = k - was; was = k; return d.toString(36); }).join(',') } }; for (const [k, l] of T) files[`${Z}/${Math.floor(k / N)}/${k % N}.json`] = { v: 1, e: l }; return files;
}
