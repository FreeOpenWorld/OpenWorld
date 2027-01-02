/* What the world shows of each city of licences/CITIES.md, worked out from the lists of the layers themselves:
   a 3D model as photographed (js/mesh.js), the aerial photo (layers/ground.js), old maps and photos (layers/archive.js), when the houses were built
   (layers/time.js) and the trees (layers/city.js).

     node tests/tools/cities.mjs            one line for each city of the table: what the layers have, and where the table says something else
     node tests/tools/cities.mjs new FILE   rows for cities that are not in the table yet: FILE holds lines like  Graz|AT|Styria|47.07|15.44

   The country and the state are the ones the geocoder gives (English names); the lists go by them. */
import fs from 'node:fs'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../', import.meta.url)), read = f => fs.readFileSync(root + f, 'utf8'), part = (f, a, b) => { const s = read(f), i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error(f + ': ' + a); return s.slice(i, j + b.length); };
const inside = (la, lo, b) => lo > b[0] && lo < b[2] && la > b[1] && la < b[3], H = vm.runInNewContext('const H = {}; ' + part('js/layers.js', '  H.BELGIUM = {', '};') + ' H'), xyz = (url, o) => ({ url, ...o }), wms = (base, layer, o) => xyz(base + layer, o);
const kit = { inside, PRAGUE: [14.22, 49.94, 14.71, 50.18], CZ: [12.09, 48.55, 18.86, 51.06], IPR: { source: ['', 'https://geoportalpraha.cz/en'], licence: '', credit: '' }, xyz, praha: xyz, wms, FS: n => n };
const { MODELS, pickOf } = vm.runInNewContext(part('js/mesh.js', '  const CITIES = [', '\n  ];\n') + part('js/mesh.js', '  const pickOf = ', '\n') + '; ({ MODELS: CITIES, pickOf })', {}), AERIAL = vm.runInNewContext(part('layers/ground.js', '  const air = (url, o) =>', '\n  ];\n') + '; AERIAL', { CZ: [12, 48, 19, 51], encodeURIComponent, JSON, Date, H });
const arch = { window: { OW: { help: H, archive: [], kit, nz: { look() {}, then: () => [], none: () => '' } } } }; vm.runInNewContext(read('layers/archive.js'), arch); const ARCHIVE = arch.window.OW.archive;
const REGISTERS = vm.runInNewContext('const OW = {}; ' + part('layers/time.js', '  const inside = (la, lo, b)', '\n') + part('layers/time.js', '  const FS = n =>', '\n') + part('layers/time.js', '  const PERIOD = {', '\n') + part('layers/time.js', '  const yearOf = s =>', '\n') + part('layers/time.js', '  const built = (v,', '\n  ]);\n') + '; REGISTERS', { H: {}, Date, String, Math });
const GROVES = vm.runInNewContext('const { inside, PRAGUE, IPR, FS } = OW.kit; ' + part('layers/city.js', '  const GROVES = (OW.groves = [', '\n  ]);\n') + '; GROVES', { H: {}, OW: { kit } });

/* what there is at a spot, in the words of the table */
export function now({ cc, state, city, la, lo }) {
  const h = { cc, state, city, at: [la, lo] }, in3d = pickOf(MODELS.filter(m => inside(la, lo, m.box) && !(m.sets && cc !== 'JP') && !(m.apart && state !== 'Brandenburg')), la, lo), a = AERIAL.find(q => q[0] === cc && (!q[1] || q[1].test(state || city || '')) && (!q[6] || !q[4] || inside(la, lo, q[4]))), old = ARCHIVE.find(q => { try { return q.at(la, lo, h); } catch (e) { return false; } }), own = old && old.area[2] - old.area[0] < 1.3 && old.area[3] - old.area[1] < 0.9, reg = REGISTERS.find(q => inside(la, lo, q.area) && (!q.cc || q.cc === cc) && !(q.id === 'spain' && /Navarr|Basque/.test(state)) /* they keep cadastres of their own */ && !(q.id === 'maryland' && state !== 'Maryland') /* its box reaches over Washington */), g = GROVES.find(q => inside(la, lo, q.area));
  const who = a ? String(a[2]).split(/[,(]/)[0].trim() : cc === 'NZ' ? 'Toitū Te Whenua LINZ, flight by flight' /* layers/flights.js */ : '';
  return { model: in3d ? 'in' : '?', photo: a ? (a[6] === 'town' || a[6] === true && a[4] && a[4][2] - a[4][0] < 1.5 ? `in: ${who}` : `? (${who})`) : who ? `? (${who})` : '? (none)', old: old ? (own ? `in: since ${old.from}` : `? (since ${old.from})`) : '? (none)', ages: reg ? 'in' : cc === 'NL' ? 'in: OpenStreetMap' : '?', trees: g ? 'in' : '?' };
}
export const parse = text => text.split('\n').filter(l => /^\| \d+ \|/.test(l)).map(l => l.split('|').map(c => c.trim())).filter(c => /^-?\d+\.\d+, -?\d+\.\d+$/.test(c[4])).map(c => { const [la, lo] = c[4].split(',').map(Number), [cc, state] = c[3].split(' · '); return { n: +c[1], city: c[2], cc, state: state || '', la, lo, model: c[5], photo: c[6], old: c[7], ages: c[8], trees: c[9], on: c[10], what: c[11] }; });

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv[2] === 'new') { const had = fs.existsSync(root + 'licences/CITIES.md') ? parse(read('licences/CITIES.md')) : []; let n = had.reduce((m, c) => Math.max(m, c.n), 0); for (const l of fs.readFileSync(process.argv[3], 'utf8').split('\n').filter(Boolean)) { const [city, cc, state, la, lo] = l.split('|'); if (had.some(c => c.city === city && c.cc === cc)) continue; const w = now({ cc, state, city, la: +la, lo: +lo }); console.log(`| ${++n} | ${city} | ${cc}${state ? ' · ' + state : ''} | ${(+la).toFixed(3)}, ${(+lo).toFixed(3)} | ${w.model} | ${w.photo} | ${w.old} | ${w.ages} | ${w.trees} | | |`); } }
  else for (const c of parse(read('licences/CITIES.md'))) { const w = now(c), odd = ['model', 'ages', 'trees'].filter(k => /^(in|new)/.test(w[k]) !== /^(in|new)/.test(c[k])); console.log(`${String(c.n).padStart(3)} ${c.city}: 3D ${w.model}, photo ${w.photo}, old maps ${w.old}, ages ${w.ages}, trees ${w.trees}${odd.length ? '   <- THE TABLE SAYS OTHERWISE: ' + odd.map(k => `${k} ${c[k]}`).join(', ') : ''}`); }
}
