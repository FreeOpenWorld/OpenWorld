/* Open World: what the world knows of its houses beyond their outlines: the shape of a roof, and what somebody has
   mapped inside. Nobody has to switch anything on for it.

   No server is asked to search for it, for any visitor. Until December 2026 every browser put these questions to the
   public Overpass servers, which volunteers run for the people who make the map; a page that everybody opens has no
   business there. Now both lie ready as files, and a browser fetches the few it needs:

   - Roofs: the files of the Overture Maps Foundation hold the houses of OpenStreetMap with their heights, roofs,
     colours and materials. The painters read the piece for one block of houses (js/worker.js, roofs) and boil it down to
     lines of text, which are kept in this browser for eight days.
   - Rooms, doors and stairs: gathered once a month, for everybody at once, by https://github.com/FreeOpenWorld/rooms. A
     list says which squares of the map hold any; the others are never asked for.

   If a file does not come, nothing breaks: roofs stay guessed and houses stay shut.

   OW.osm.known(x, y)    the lines about the roofs of a block (a map tile of level 14) that this browser still has, or null
   OW.osm.roofs(x, y)    the same, fetched
   OW.osm.square(la, lo) the square a spot lies in: { k, x, y, lat, lon }, lat and lon being its middle
   OW.osm.rooms(square)  what is mapped inside houses there, as the elements js/indoor.js reads. Most squares hold nothing */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, { merc } = G, KEEP = 8 * 86400, Z = 15, N = 2 ** Z;
  const R = (OW.osm = { home: 'https://freeopenworld.github.io/rooms/', asked: 0, answered: 0 });

  /* ---- roofs ---- */
  const key = (x, y) => `roofs2:${x}/${y}`; /* 2: since 29 December 2026 each part of a church or a mosque says so */
  R.known = (x, y) => OW.net.recall(key(x, y), KEEP);
  R.roofs = async (x, y) => { R.asked++; const t = await OW.world.roofText(x, y); OW.net.remember(key(x, y), t); R.answered++; return t; };

  /* ---- rooms ---- */
  R.square = (lat, lon) => { const x = Math.floor(merc.x(lon) * N), y = Math.floor(merc.y(lat) * N); return y < 0 || y >= N ? null : { k: x + '/' + y, x: ((x % N) + N) % N, y, lat: merc.lat((y + 0.5) / N), lon: merc.lon((x + 0.5) / N) }; };
  /* the list: numbers x * 32768 + y in rising order, each written as its distance from the one before, in base 36 */
  let list = null;
  const squares = () => list || (list = OW.net.json(R.home + 'index.json', { keep: 86400, tries: 2, timeout: 20000 }).then(j => { if (!j || j.v !== 1 || j.z !== Z || typeof j.t !== 'string') throw new Error('no list of rooms'); const s = new Set(); let k = 0; if (j.t) for (const d of j.t.split(',')) { k += parseInt(d, 36); s.add(k); } return s; }).catch(e => { list = null; throw e; }));
  /* A line of a file: [type, number, tags, shape]. The shape is whole numbers, ten-millionths of a degree: a latitude and a
     longitude, then one step after the other. A thing that has only a name comes as the box round it: south, west, north, east */
  const KIND = { w: 'way', r: 'relation', n: 'node' }, D = 1e-7;
  R.read = e => {
    if (!Array.isArray(e) || !KIND[e[0]] || !Array.isArray(e[3]) || e[3].some(v => !Number.isFinite(v))) return null; const [t, id, tags0, s] = e, tags = tags0 && typeof tags0 === 'object' ? tags0 : {}, o = { type: KIND[t], id, tags };
    if (!tags.indoor && !tags.door && !tags.entrance && !tags.highway) { if (s.length !== 4) return null; if (t === 'n') { o.lat = s[0] * D; o.lon = s[1] * D; } else o.bounds = { minlat: s[0] * D, minlon: s[1] * D, maxlat: s[2] * D, maxlon: s[3] * D }; return o; }
    if (t === 'n') { o.lat = s[0] * D; o.lon = s[1] * D; return o; }
    const g = []; let a = 0, b = 0; for (let i = 0; i + 1 < s.length; i += 2) { a += s[i]; b += s[i + 1]; g.push({ lat: a * D, lon: b * D }); } if (g.length < 2) return null; if (t === 'r') o.members = [{ role: 'outer', geometry: g }]; else o.geometry = g; return o;
  };
  R.rooms = async q => { const s = await squares(); if (!s.has(q.x * N + q.y)) return []; R.asked++; const j = await OW.net.json(`${R.home}${Z}/${q.x}/${q.y}.json`, { keep: KEEP, tries: 2, timeout: 30000, parallel: 3 }); if (!j || j.v !== 1 || !Array.isArray(j.e)) throw new Error('no rooms in the file'); R.answered++; return j.e.map(R.read).filter(Boolean); };
})();
