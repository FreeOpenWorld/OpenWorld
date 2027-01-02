/* Layers: a country photographed flight by flight.

   Most surveyors put their photographs together into one picture of the whole country, and often into one for each year. Those of New Zealand (LINZ) have put
   every flight on the shelf by itself: a town, a district, a third of an island, more than three hundred of them since 1994. So the picture of a year is put
   together here. data/newzealand.js lists the flights and the frame each lies in. But a frame says too much, because most were flown in strips. So for the seven
   or eight kilometres round a spot one small picture of each flight is looked at, and what is empty in it was not photographed. Then the newest flight comes
   first, and an older one wherever that leaves the ground bare.

   The key stands here for everybody to read. LINZ hands such keys out for web pages, and this one opens pieces of its maps and nothing else.

   OW.nz.now(lat, lon, signal)          the newest sharp flights for the land round a spot, the one on top first (layers/ground.js)
   OW.nz.look(lat, lon, signal, year)   finds out which flights show that land; what is known already is not asked again
   OW.nz.then(year, lat, lon)           the land as it was in that year, for the time machine (layers/archive.js)                                        */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, KEY = 'c5cb12f0e61e44359d4f96fac063f988', Z = 12, N = 2 ** Z, S = 32, ALL = S * S;
  const NZ = (OW.nz = { /* the short form that LINZ asks of a web map for its photos, with a link to that very page of theirs */ by: 'Sourced from LINZ. CC BY 4.0', page: 'https://www.linz.govt.nz/products-services/data/licensing-and-using-data/attributing-elevation-or-aerial-imagery-data' });
  let list = null, here = null;

  /* the rows of the list: number, first year, how many years more, centimetres to a dot, what it was flown for, west, south, east, north, name */
  NZ.read = text => String(text).split(';').map(r => { const [id, y, more, cm, kind, w, s, e, n, name] = r.split(','); return { id: +id, from: +y, to: +y + +more, cm: +cm, kind, box: [+w, +s, +e, +n], name }; });
  const load = async () => { if (!list) { await OW.help.script('data/newzealand.js'); list = NZ.read(OW.NZ); OW.NZ = null; } return list; };
  const url = id => `https://tiles-{s}.data-cdn.linz.govt.nz/services;key=${KEY}/tiles/v4/layer=${id},style=auto/EPSG:3857/{z}/{x}/{y}.png`; /* style=auto: without it their server looks up how to draw the picture, and now and then does not find out */
  const sharp = f => Math.max(13, Math.min(20, Math.ceil(Math.log2((156543 * Math.cos(f.box[1] * G.D2R) * 100) / f.cm))));
  NZ.tiles = (f, o) => ({ url: url(f.id), subs: ['a', 'b', 'c', 'd'], area: f.box, max: sharp(f), ends: 'clear', parallel: 3, timeout: 40000, ...o });
  NZ.when = f => (f.to === f.from ? String(f.from) : f.to === f.from + 1 ? `${f.from} and ${f.to}` : `${f.from} to ${f.to}`);
  NZ.title = f => (f.kind === '-' && f.cm < 100 ? `${f.name}, ${NZ.when(f)}` : `${f.name} from the air, ${NZ.when(f)}`);

  /* which part of a square of the map a flight shows: S times S yes or no. null: nobody answered, and it is asked again another time */
  const masks = new Map();
  const mask = (f, x, y, signal) => { const k = f.id + '/' + x + '/' + y; if (!masks.has(k)) masks.set(k, OW.net.blob(url(f.id).replace('{s}', 'abcd'[f.id % 4]).replace('{z}', Z).replace('{x}', x).replace('{y}', y), { keep: 604800, timeout: 30000, signal }).then(async b => {
    const m = new Uint8Array(ALL); if (b.size < 200) return m; /* an empty piece */ const im = await createImageBitmap(b), c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0, S, S); im.close(); const d = g.getImageData(0, 0, S, S).data; for (let i = 0; i < ALL; i++) m[i] = d[i * 4 + 3] > 127 ? 1 : 0; return m;
  }).catch(() => { masks.delete(k); return null; })); return masks.get(k); };
  const square = (lat, lon) => [Math.floor(G.merc.x(lon) * N), Math.floor(G.merc.y(lat) * N)];
  const over = (f, x, y) => f.box[0] < G.merc.lon((x + 1) / N) && f.box[2] > G.merc.lon(x / N) && f.box[1] < G.merc.lat(y / N) && f.box[3] > G.merc.lat((y + 1) / N);

  /* a patchwork: the first flight of the list lies on top, and each further one is taken only if it shows ground that is still bare. What nobody photographed (the sea) stays bare */
  NZ.patch = (l, most = 5) => { const bare = new Uint8Array(ALL).fill(1), out = []; let left = ALL; for (const f of l) { let n = 0; for (let i = 0; i < ALL; i++) if (bare[i] && f.mask[i]) n++; if (n < ALL * 0.012) continue; out.push(f); left -= n; for (let i = 0; i < ALL; i++) if (f.mask[i]) bare[i] = 0; if (left < ALL * 0.01 || out.length === most) break; } out.left = left; return out; };
  /* of a patchwork the flight that shows this very spot */
  NZ.at = (l, lat, lon) => { if (!l.length) return null; const [x, y] = square(lat, lon), i = Math.floor((G.merc.y(lat) * N - y) * S) * S + Math.floor((G.merc.x(lon) * N - x) * S); return l.find(f => f.x === x && f.y === y && f.mask[i]) || l[0]; };

  /* ---- today ---- */
  const rank = f => f.to + (f.cm <= 12.5 ? 4 : 0); /* a town flown low four years ago shows more than the whole region flown high last year */
  NZ.now = async (lat, lon, signal) => {
    const [x, y] = square(lat, lon), l = (await load()).filter(f => f.kind !== '-' && f.cm <= 100 && f.to > 2009 && over(f, x, y)).sort((a, b) => rank(b) - rank(a) || a.cm - b.cm), got = []; let best = [], idle = 0, silent = 0;
    for (let i = 0; i < l.length && idle < 2; i += 3) { const some = l.slice(i, i + 3), m = await Promise.all(some.map(f => mask(f, x, y, signal))), was = best.left; some.forEach((f, j) => { if (m[j]) got.push({ ...f, x, y, mask: m[j] }); else silent++; }); best = NZ.patch(got, 4); if (best.left < ALL * 0.015) break; idle = best.left === was ? idle + 1 : 0; }
    if (!best.length && silent) throw new Error('HTTP 503'); return best;
  };

  /* ---- a year gone by ---- */
  NZ.look = async (lat, lon, signal, year = 2025) => {
    const [x, y] = square(lat, lon); if (here && here.x === x && here.y === y) return; const me = (here = { x, y, l: [], busy: true }), off = f => (year < f.from ? f.from - year + 0.5 : Math.max(0, year - f.to));
    try { const all = (await load()).filter(f => over(f, x, y)).sort((a, b) => off(a) - off(b)); let silent = 0; /* what is nearest to the year one is in comes first */
      await Promise.all(all.map(async f => { const m = await mask(f, x, y, signal); if (!m) silent++; else if (m.some(Boolean)) me.l.push({ ...f, x, y, mask: m }); })); if (silent && silent > all.length / 2 && here === me) here = null; } catch (e) { if (here === me) here = null; }
    me.busy = false;
  };
  NZ.then = (year, lat, lon) => {
    if (!here) return []; const l = NZ.patch(here.l.filter(f => f.from <= year).sort((a, b) => Math.min(b.to, year) - Math.min(a.to, year) || b.from - a.from || a.cm - b.cm)), top = NZ.at(l, lat, lon);
    return l.map(f => ({ key: 'nz' + f.id, yr: top.from, name: NZ.title(top), tiles: NZ.tiles(f, { solid: true, glow: 0.34, min: 7, from: 9, roofs: f.cm < 100 }) })).reverse(); /* the last of them lies on top */
  };
  /* why there is nothing to show for a year */
  NZ.none = year => { if (!here || (here.busy && !here.l.some(f => f.from <= year))) return 'Looking up which flights went over this spot'; const first = Math.min(...here.l.map(f => f.from)); return isFinite(first) ? `The first open flight over this spot is of ${first}` : 'No flight over this spot is open yet'; };
})();
