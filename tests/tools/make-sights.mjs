/* Open World: makes data/sights.js, the sights of the world and the houses one can walk into, each with how much it is read about.

   The search field offers what is worth seeing near by (js/find.js). What is worth seeing nobody here can say, but the readers of Wikipedia say it every day:
   QRank adds up how often the articles about a thing were opened within a year, in all languages. So nobody has to count what the visitors of Open World look at,
   and no other site is asked while somebody searches: the list is a file.

   Two steps, because the first needs the open internet and the second needs somebody who looks:

     node tests/tools/make-sights.mjs gather <folder of the room files> <qrank.csv.gz> raw.json     on GitHub's machine (.github/workflows/sights.yml)
     node tests/tools/make-sights.mjs write raw.json                                                 here; writes data/sights.js and prints what to look at

   Asked:
     Wikidata (https://query.wikidata.org, CC0)       what stands where: castles, bridges, waterfalls and so on (KINDS), one question for each kind, one after the
                                                      other. Nothing that has been pulled down or closed (P576), nothing outside the Earth, and none of the places
                                                      in NEVER: camps, prisons, scenes of killing. Those are read about a great deal, and not because they are pleasant
     QRank (https://qrank.toolforge.org, CC0)         how often the articles about each were opened in a year
     github.com/FreeOpenWorld/rooms, branch files     houses whose rooms somebody has mapped in OpenStreetMap (ODbL)                                                 */
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import readline from 'node:readline'; import { fileURLToPath } from 'node:url';

/* what it is called, the group it belongs to in the search, and its class in Wikidata. If a thing is of several kinds, the one that stands first here counts */
export const KINDS = [
  ['lighthouse', 'tower', 'Q39715'], ['cathedral', 'holy', 'Q2977'], ['mosque', 'holy', 'Q32815'], ['synagogue', 'holy', 'Q34627'], ['pagoda', 'holy', 'Q199451'], ['stupa', 'holy', 'Q180987'],
  ['Shinto shrine', 'holy', 'Q845945'], ['temple', 'holy', 'Q44539'], ['monastery', 'holy', 'Q44613'], ['church', 'holy', 'Q16970'],
  ['triumphal arch', 'old', 'Q143912'], ['pyramid', 'old', 'Q12516'], ['mausoleum', 'old', 'Q162875'], ['Roman amphitheatre', 'old', 'Q7362268'], ['fortress', 'castle', 'Q57831'], ['castle', 'castle', 'Q23413'], ['palace', 'castle', 'Q16560'],
  ['zoo', 'park', 'Q43501'], ['theme park', 'park', 'Q2416723'], ['amusement park', 'park', 'Q194195'], ['botanical garden', 'park', 'Q167346'],
  ['opera house', 'stage', 'Q153562'], ['concert hall', 'stage', 'Q1060829'], ['theatre', 'stage', 'Q24354'], ['stadium', 'stage', 'Q483110'], ['library', 'museum', 'Q7075'], ['museum', 'museum', 'Q33506'],
  ['aqueduct', 'bridge', 'Q474'], ['bridge', 'bridge', 'Q12280'], ['dam', 'bridge', 'Q12323'],
  ['skyscraper', 'tower', 'Q11303'], ['tower', 'tower', 'Q12518'], ['city gate', 'old', 'Q82117'], ['fountain', 'old', 'Q483453'], ['statue', 'old', 'Q179700'],
  ['cave', 'land', 'Q35509'], ['waterfall', 'water', 'Q34038'], ['geyser', 'water', 'Q83471'], ['hot spring', 'water', 'Q177380'], ['volcano', 'mountain', 'Q8072'], ['glacier', 'mountain', 'Q35666'], ['canyon', 'land', 'Q150784'], ['fjord', 'water', 'Q45776'],
  ['beach', 'water', 'Q40080'], ['rock formation', 'land', 'Q736917'], ['cape', 'land', 'Q185113'], ['national park', 'land', 'Q46169'], ['mountain', 'mountain', 'Q8502'], ['lake', 'water', 'Q23397'], ['island', 'island', 'Q23442'], ['desert', 'land', 'Q8514'],
  ['square', 'street', 'Q174782'], ['street', 'street', 'Q79007'], ['garden', 'park', 'Q1107656'], ['park', 'park', 'Q22698'], ['railway station', 'station', 'Q55488'], ['town hall', 'old', 'Q543654'],
  ['archaeological site', 'old', 'Q839954'], ['monument', 'old', 'Q4989906'],
];
export const NEVER = { Q152081: 'concentration camp', Q153813: 'extermination camp', Q328468: 'camp of another kind', Q40357: 'prison', Q3199915: 'massacre', Q4260475: 'hospital and the like', Q852190: 'shipwreck', Q11446: 'ship', Q744913: 'plane crash', Q132821: 'murder', Q3624078: 'country', Q6256: 'country', Q161243: 'dependent territory', Q1048835: '', Q515: 'city' };
/* of these only what is no dig: Pompeii is a city and a sight, Cologne is a city */ export const UNLESS = { Q515: ['Q839954', 'Q15661340'] };

const wait = ms => new Promise(r => setTimeout(r, ms)), AGENT = 'OpenWorld-sights/1 (+https://github.com/FreeOpenWorld/OpenWorld)';
async function ask(q) { let err; for (let go = 0; go < 4; go++) { if (go) await wait(20000 * go); try { const r = await fetch('https://query.wikidata.org/sparql', { method: 'POST', headers: { 'User-Agent': AGENT, Accept: 'text/tab-separated-values', 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'query=' + encodeURIComponent(q), signal: AbortSignal.timeout(90000) }); const t = await r.text(); if (!r.ok) throw new Error(`HTTP ${r.status} ${t.slice(0, 160).replace(/\s+/g, ' ')}`); if (/java\.util|TimeoutException/.test(t.slice(-3000))) throw new Error('it took too long'); return t.trim().split('\n').slice(1).map(l => l.split('\t')); } catch (e) { err = e; console.log('   ', String(e.message || e).slice(0, 200)); } } throw err; }
const Q = s => (/entity\/(Q\d+)>?$/.exec(s) || [])[1], text = s => { const m = /^"((?:[^"\\]|\\.)*)"(?:@[\w-]+)?/.exec(s || ''); return m ? m[1].replace(/\\(.)/g, '$1') : ''; };
/* first the classes below it, then what is of one of them: the other way round takes the server too long */
const question = (cls, least) => `SELECT ?i (SAMPLE(?c0) AS ?c) (SAMPLE(?n0) AS ?n) WHERE { hint:Query hint:optimizer "None". ?k wdt:P279* wd:${cls}. ?i wdt:P31 ?k. ?i wikibase:sitelinks ?n0. FILTER(?n0 >= ${least}) ?i wdt:P625 ?c0. FILTER NOT EXISTS { ?i wdt:P576 ?gone } FILTER NOT EXISTS { ?i wdt:P31 wd:Q19860854 } } GROUP BY ?i`;
/* what it is called, in English and as the title of its article there; everything it is; how many live there; how high and how large it is; its country; whether it still stands */
const details = ids => `SELECT ?i (SAMPLE(?l0) AS ?l) (SAMPLE(?t0) AS ?t) (GROUP_CONCAT(DISTINCT ?k0; separator=" ") AS ?k) (SAMPLE(?p0) AS ?p) (MAX(?h0) AS ?h) (MAX(?a0) AS ?a) (SAMPLE(?c0) AS ?c) (GROUP_CONCAT(DISTINCT ?s0; separator=" ") AS ?s) WHERE { VALUES ?i { ${ids.map(i => 'wd:' + i).join(' ')} }
  OPTIONAL { ?i rdfs:label ?en. FILTER(LANG(?en) = "en") } OPTIONAL { ?i rdfs:label ?mul. FILTER(LANG(?mul) = "mul") } OPTIONAL { ?i rdfs:label ?de. FILTER(LANG(?de) = "de") } OPTIONAL { ?i rdfs:label ?fr. FILTER(LANG(?fr) = "fr") } BIND(COALESCE(?en, ?mul, ?de, ?fr) AS ?l0)
  OPTIONAL { ?x schema:about ?i; schema:isPartOf <https://en.wikipedia.org/>; schema:name ?t0. } OPTIONAL { ?i wdt:P31 ?k1. BIND(STRAFTER(STR(?k1), "entity/") AS ?k0) } OPTIONAL { ?i wdt:P1082 ?p0 } OPTIONAL { ?i p:P2048/psn:P2048/wikibase:quantityAmount ?h0 } OPTIONAL { ?i p:P2046/psn:P2046/wikibase:quantityAmount ?a0 } OPTIONAL { ?i wdt:P17/wdt:P297 ?c0 } OPTIONAL { ?i wdt:P5816|wdt:P5817 ?s1. BIND(STRAFTER(STR(?s1), "entity/") AS ?s0) } } GROUP BY ?i`;

/* the houses of the room files: [name, lat, lon, rooms, number in Wikidata, what it is] */
export function houses(dir) {
  const E7 = 1e7, H = new Map(), R = new Map(), base = path.join(dir, '15');
  for (const x of fs.readdirSync(base)) for (const f of fs.readdirSync(path.join(base, x))) for (const [t, n, tags, s] of JSON.parse(fs.readFileSync(path.join(base, x, f), 'utf8')).e) {
    if (tags.name && !tags.indoor && s.length === 4 && (tags.building || tags.tourism || tags.historic)) H.set(t + n, { tags, b: s });
    else if (tags.indoor && tags.indoor !== 'wall' && !R.has(t + n)) { let la = s[0], lo = s[1], a = la, b = lo, c = la, d = lo; for (let i = 2; i < s.length; i += 2) { la += s[i]; lo += s[i + 1]; a = Math.min(a, la); c = Math.max(c, la); b = Math.min(b, lo); d = Math.max(d, lo); } R.set(t + n, [(a + c) / 2, (b + d) / 2]); } }
  const NET = 20000, net = new Map(); for (const r of R.values()) { const k = Math.floor(r[0] / NET) + ':' + Math.floor(r[1] / NET); let l = net.get(k); if (!l) net.set(k, (l = [])); l.push(r); }
  const out = []; for (const { tags, b: [a, b, c, d] } of H.values()) { if (c - a > 1.2e5 || d - b > 2e5) continue; /* a campus is no house */ let n = 0; for (let i = Math.floor(a / NET); i <= Math.floor(c / NET); i++) for (let j = Math.floor(b / NET); j <= Math.floor(d / NET); j++) for (const r of net.get(i + ':' + j) || []) if (r[0] >= a && r[0] <= c && r[1] >= b && r[1] <= d) n++; if (n >= 4) out.push([tags.name, +((a + c) / 2 / E7).toFixed(5), +((b + d) / 2 / E7).toFixed(5), n, /^Q\d+$/.test(tags.wikidata || '') ? tags.wikidata : '', tags.tourism || tags.historic || (tags.building === 'yes' ? '' : tags.building) || '']); }
  return out;
}

async function gather(dir, rank, to) {
  const all = new Map(), bad = new Set(), towns = new Set();
  for (const c in NEVER) { if (!NEVER[c]) continue; const l = await ask(`SELECT DISTINCT ?i WHERE { ?k wdt:P279* wd:${c}. ?i wdt:P31 ?k. ?i wdt:P625 ?c. }`); for (const [i] of l) (UNLESS[c] ? towns : bad).add(Q(i)); console.log('never a', NEVER[c], l.length); await wait(1500); }
  for (const [name, , cls] of KINDS) { const t0 = Date.now(); let l; try { l = await ask(question(cls, 6)); } catch (e) { console.log(name, 'did not come; only the better known'); l = await ask(question(cls, 15)); } let n = 0; for (const [i, c, s] of l) { const id = Q(i), m = /^"?Point\((-?[\d.]+(?:E-?\d+)?) (-?[\d.]+(?:E-?\d+)?)\)/i.exec(c || ''); if (!id || !m || bad.has(id)) continue; let e = all.get(id); if (!e) all.set(id, (e = { lat: +m[2], lon: +m[1], s: +(/\d+/.exec(s) || [0])[0], k: [] })); e.k.push(name); n++; } console.log(name, l.length, n, Date.now() - t0 + ' ms'); await wait(1500); }
  const H = houses(dir); console.log(all.size, 'sights', H.length, 'houses'); const want = new Set([...all.keys(), ...H.map(h => h[4]).filter(Boolean)]), views = new Map();
  for await (const line of readline.createInterface({ input: fs.createReadStream(rank).pipe(zlib.createGunzip()), crlfDelay: Infinity })) { const c = line.indexOf(','), id = line.slice(0, c); if (want.has(id)) views.set(id, +line.slice(c + 1)); }
  const LEAST = e => (e.k.some(k => k === 'railway station') ? 100000 : e.k.some(k => k === 'stadium') ? 40000 : 7000);
  console.log(views.size, 'of', want.size, 'are read about'); const l = [...all].map(([id, e]) => ({ id, ...e, v: views.get(id) || 0 })).filter(e => e.v >= LEAST(e)).sort((a, b) => b.v - a.v); console.log(l.length, 'often enough');
  for (let i = 0; i < l.length; i += 200) { const part = l.slice(i, i + 200), got = new Map((await ask(details(part.map(e => e.id)))).map(r => [Q(r[0]), r])), num = s => { const m = /^"?([+-]?\d+(?:\.\d+)?(?:E[+-]?\d+)?)/i.exec(s || ''); return m ? +m[1] : undefined; };
    for (const e of part) { const r = got.get(e.id); if (!r) continue; e.n = text(r[1]); e.t = text(r[2]); e.of = text(r[3]).split(' ').filter(Boolean); e.pop = num(r[4]); e.h = num(r[5]); e.a = num(r[6]); e.cc = text(r[7]); e.state = text(r[8]); if (towns.has(e.id)) e.town = 1; } if (i % 4000 === 0) console.log('  told of', i); await wait(600); }
  fs.writeFileSync(to, JSON.stringify({ at: new Date().toISOString().slice(0, 10), sights: l.filter(e => e.n || e.t), houses: H.map(h => [...h, views.get(h[4]) || 0]) })); console.log('written', fs.statSync(to).size);
}
if (process.argv[1] === fileURLToPath(import.meta.url) && process.argv[2] === 'gather') await gather(...process.argv.slice(3));
