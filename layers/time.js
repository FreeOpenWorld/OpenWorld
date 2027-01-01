/* Layers: the world through time.
   Old maps and photographs come from every archive that has opened its doors (layers/archive.js), and from
   Wikimedia Commons everywhere else. House dates come from
   city registers where they are open, and otherwise from what volunteers wrote into OpenStreetMap. */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, H = OW.help, cam = OW.cam, U = OW.U, W = OW.world;
  const clampT = (v, a, b) => Math.min(b, Math.max(a, v));
  OW.group({ id: 'time', name: 'Through time', color: '#b9a5ee', mark: 'local' });
  const inside = (la, lo, b) => lo > b[0] && lo < b[2] && la > b[1] && la < b[3], PRAGUE = [14.22, 49.94, 14.71, 50.18], CZ = [12.09, 48.55, 18.86, 51.06], NYC = [-74.2755, 40.4895, -73.69, 40.9275];
  const IPR = { source: ['IPR Praha', 'https://geoportalpraha.cz/en'], licence: 'CC BY 4.0', credit: '© IPR Praha' };
  const FS = n => `https://mp.iprpraha.cz/arcgis/rest/services/Hosted/${n}/FeatureServer/0`;
  const xyz = (url, o) => ({ url, solid: true, glow: 0.34, ...o });
  const praha = (svc, o = {}) => xyz(`https://gs-pub.praha.eu/imgs/rest/services/${svc}/ImageServer/exportImage?bbox={bbox}&bboxSR=3857&imageSR=3857&size=1024,1024&format=jpgpng&f=image`, { size: 1024, min: 12, max: 18, from: 12, area: PRAGUE, parallel: 3, timeout: 60000, ...o });
  const wms = (base, layer, o) => xyz(`${base}?SERVICE=WMS&VERSION=1.1.1&REQUEST=GetMap&LAYERS=${layer}&STYLES=&SRS=EPSG:3857&BBOX={bbox}&WIDTH=512&HEIGHT=512&FORMAT=image/png&TRANSPARENT=true`, { size: 512, parallel: 4, timeout: 45000, ...o });
  /* Does a sheet show anything at a spot? An archive lists its plans for the whole city, but the older ones end at the walls. So one small tile of it is looked at, once for each half
     kilometre. true, false, or undefined as long as that is not known: then it is laid all the same. Until 1 January 2027 the time machine said "Mayr's plan of Prague, 1869" in Praha 6,
     where that plan shows nothing, and waited for it in vain */
  /* the address of the small piece of a map that lies at a spot, and where in it the spot is */
  const piece = (tiles, z, la, lo) => { const n = 2 ** z, X = (lo / 360 + 0.5) * n, Y = mercY(la) * n, x = Math.floor(X), y = Math.floor(Y), S = 40075016.68, s = S / n, x0 = x * s - S / 2, y1 = S / 2 - y * s; return [tiles.url.replace('{z}', z).replace('{x}', x).replace('{y}', y).replace('{-y}', n - 1 - y).replace('{bbox}', [x0, y1 - s, x0 + s, y1].join(',')).replace(/size=\d+,\d+/, 'size=64,64').replace(/WIDTH=\d+&HEIGHT=\d+/, 'WIDTH=64&HEIGHT=64'), X, Y, x, y]; };
  const looked = new Map(), mercY = la => 0.5 - Math.log(Math.tan(Math.PI / 4 + (la * G.D2R) / 2)) / (2 * Math.PI), covers = (key, tiles, la, lo) => { if (la === undefined || !isFinite(la) || tiles.grid || typeof createImageBitmap !== 'function') return undefined; const at = `${key}|${Math.round(la * 200)},${Math.round(lo * 200)}`; if (OW.net.silent(tiles.url)) { looked.delete(at); return false; } /* its server does not answer from here (js/net.js) */ if (looked.has(at)) return looked.get(at); looked.set(at, undefined); if (looked.size > 600) looked.delete(looked.keys().next().value);
    const [url, X, Y, x, y] = piece(tiles, 15, la, lo), ask = again => OW.net.blob(url, { keep: 604800, timeout: 30000, tries: 1 }).then(b => createImageBitmap(b)).then(im => { const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }); c.width = c.height = 32; g.drawImage(im, 0, 0, 32, 32); im.close(); const px = Math.round((X - x) * 31), py = Math.round((Y - y) * 31), d = g.getImageData(0, 0, 32, 32).data; let on = 0, all = 0; for (let j = Math.max(0, py - 4); j <= Math.min(31, py + 4); j++) for (let i = Math.max(0, px - 4); i <= Math.min(31, px + 4); i++) { const k = (j * 32 + i) * 4; all++; if (d[k + 3] > 40 && !(d[k] > 252 && d[k + 1] > 252 && d[k + 2] > 252) && d[k] + d[k + 1] + d[k + 2] > 8) on++; } looked.set(at, on > all * 0.5); }).catch(e => { if (again && !(e && e.status)) setTimeout(() => ask(false), 3000); }); ask(true); return undefined; };
  Object.assign(OW.kit, { inside, PRAGUE, IPR, FS, xyz, praha, wms, covers, piece });

  /* ---- the archive: who has opened which old sheets. One row for each place, in layers/archive.js ---- */
  const ARCHIVE = (OW.archive = []);
  /* everywhere else: old maps from Wikimedia Commons that volunteers have pinned to the ground */
  const COMMONS = { id: 'commons', from: 0, source: ['Wikimaps Warper', 'https://warper.wmflabs.org'], credit: 'maps from Wikimedia Commons' };
  /* the first year named in a title. The number of a sea chart is none: “Admiralty Chart No 1227 Portsmouth Harbour, Published 1960” stood there for the year 1227 until 1 January 2027 */
  const yearIn = s => +(/\b(1[0-9]{3}|20[0-2][0-9])\b/.exec(s.replace(/\bNo\.?[ _]*\d+[a-z]?\b/gi, ' ')) || [])[1];
  async function pinned(on, lat, lon) {
    const b = H.box(lat, lon, 5), j = await on.json(`https://warper.wmflabs.org/api/v1/maps?bbox=${b.w.toFixed(3)},${b.s.toFixed(3)},${b.e.toFixed(3)},${b.n.toFixed(3)}&format=json&per_page=100`, { keep: 86400, timeout: 40000 });
    return (j.data || []).map(m => { const a = m.attributes || {}, bb = String(a.bbox || '').split(',').map(Number), yr = yearIn(`${a.date_depicted || ''} ${a.title || ''}`); return { id: m.id, bb, yr, ok: /warped|published/.test(a.status), span: bb.length === 4 ? G.distance(bb[1], bb[0], bb[3], bb[2]) : 1e9, title: H.short(String(a.title || 'Old map').replace(/^File:/, '').replace(/\.\w{3,4}$/, '').replace(/_/g, ' '), 70) }; }).filter(m => m.ok && m.yr && m.span < 400000 && m.bb.every(isFinite));
  }

  /* ---- when did each house go up? ---- */
  const PERIOD = { 0: [2011, 2020], 1: [2002, 2010], 2: [1990, 2001], 3: [1976, 1989], 4: [1954, 1975], 5: [1939, 1953], 6: [1925, 1938], 7: [1915, 1924], 8: [1890, 1914], 9: [1876, 1889], 10: [1843, 1875], 11: [0, 1842], '9+': [0, 1889], '8+': [0, 1914], '7+': [0, 1924], '6+': [0, 1938], '5+': [0, 1953] };
  const yearOf = s => { const m = /(\d{4})/.exec(s); if (m) return +m[1] + (/\d{3}0s/.test(s) ? 5 : 0); const c = /C(\d\d)/i.exec(s); return c ? (c[1] - 1) * 100 + 50 : 0; }, NOW = new Date().getUTCFullYear();
  /* a register that draws its own outlines: date each of our houses by the outline its middle falls in */
  function fromShapes(c, f, range) {
    const cells = new Map(); for (const q of f) { const g = q.geometry, d = g && range(q.properties || {}); if (!d) continue; for (const part of g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates]) { const r = part[0].map(([lo, la]) => { const w = c.frame.toWorld(la, lo, 0, [0, 0, 0]); return [w[0], w[2]]; }), xs = r.map(v => v[0]), zs = r.map(v => v[1]), o = { r, range: d, x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) }; for (let j = Math.floor(o.z0 / 40); j <= Math.floor(o.z1 / 40); j++) for (let i = Math.floor(o.x0 / 40); i <= Math.floor(o.x1 / 40); i++) { const k = j * 4096 + i; if (!cells.has(k)) cells.set(k, []); cells.get(k).push(o); } } }
    const at = (x, z) => { for (const o of cells.get(Math.floor(z / 40) * 4096 + Math.floor(x / 40)) || []) { if (x < o.x0 || x > o.x1 || z < o.z0 || z > o.z1) continue; let hit = false; for (let i = 0, j = o.r.length - 1; i < o.r.length; j = i++) { const [xi, zi] = o.r[i], [xj, zj] = o.r[j]; if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) hit = !hit; } if (hit) return o; } return null; };
    const years = new Uint16Array(c.count), ranges = []; let known = 0; const O = c.o; for (let i = 0; i < c.count; i++) { let m = at(O.info[i * 8 + 4], O.info[i * 8 + 5]); for (let e = O.start[i], n = O.start[i + 1], t = 0; !m && t < 6 && e + 1 < n; e += Math.max(1, Math.floor((n - O.start[i]) / 6)), t++) { const x0 = O.ring[e * 2], z0 = O.ring[e * 2 + 1], x1 = O.ring[e * 2 + 2], z1 = O.ring[e * 2 + 3], l = Math.hypot(x1 - x0, z1 - z0) || 1; m = at((x0 + x1) / 2 - ((z1 - z0) / l) * 1.6, (z0 + z1) / 2 + ((x1 - x0) / l) * 1.6); } if (m) { years[i] = m.range[1]; ranges[i] = m.range; known++; } }
    return { years, ranges, known };
  }
  /* a list of dated points: each one dates the house it stands in. [lat, lon, year] or [lat, lon, from, until] */
  function fromPoints(c, pts) {
    const years = new Uint16Array(c.count), ranges = [], a = [0, 0, 0]; let known = 0;
    for (const [la, lo, y0, y = y0] of pts) { c.frame.toWorld(la, lo, 0, a); const b = W.houseAt(c, a[0], a[2]); if (b >= 0 && !years[b]) { years[b] = y; ranges[b] = [y0, y]; known++; } }
    return { years, ranges, known };
  }
  /* Who dates the houses of a place: registers of cities and countries. One row each, and where two overlap the first that knows a house there is taken, so a city stands before its country:
       id, area     [west, south, east, north]. cc: its country, where that box reaches into others: nothing is found there, and the next row is asked
       source       who, and under which licence. Shown with every house and in the line of the layer, up to the first comma
       load(on, b)  everything of it within b: outlines of houses or of the parcels they stand on, each with its properties. H.arcgis, H.wfs, H.socrata, H.ods and H.ogc (js/layers.js) ask the usual kinds of server
       range(p)     the years between which it was built, [from, until], or null where the register does not say. built(p.year) does for a plain year; what is left of it is none: 0, 1, 9999, a year to come
       points       true: it holds one point for each house, which has to lie within its walls, and no outlines
       must         true: without an answer it is asked again, and the years of volunteers are not taken in its stead */
  const built = (v, first = 1000) => { const y = Math.round(+(/\d{4}/.exec(String(v ?? '')) || [])[0]); return y >= first && y <= NOW ? [y, y] : null; };
  const REGISTERS = (OW.registers = [
    { id: 'prague', area: PRAGUE, must: true, source: 'IPR Praha, CC BY 4.0', load: (on, b) => H.arcgis(on, FS('URK_CUR_URK_STARIZASTAVBY_P'), b, 'obdobi,rok', '', 604800), range: p => (p.rok ? [p.rok, p.rok] : PERIOD[p.obdobi]) },
    { id: 'cz', cc: 'CZ', area: CZ, source: 'RÚIAN, ČÚZK, CC BY 4.0', load: (on, b) => H.arcgis(on, 'https://ags.cuzk.gov.cz/arcgis/rest/services/RUIAN/MapServer/3', b, 'dokonceni', '', 604800), range: p => { const y = p.dokonceni && new Date(p.dokonceni).getUTCFullYear(); return y ? [y, y] : null; } },
    { id: 'newyork', area: NYC, source: 'City of New York, NYC Open Data', load: (on, b) => H.socrata(on, 'https://data.cityofnewyork.us/resource/5zhs-2jue', b, 'the_geom', 'construction_year'), range: p => built(p.construction_year, 1600) },
    { id: 'paris', area: [2.2241, 48.8155, 2.4699, 48.9022], source: 'Apur, ODbL (with DGFiP and the City of Paris)', load: (on, b) => H.arcgis(on, 'https://carto2.apur.org/apur/rest/services/OPENDATA/EMPRISE_BATIE_PARIS/MapServer/0', b, 'an_const,c_perconst', '', 604800), range: p => built(p.an_const) || { 1: [0, 1800], 2: [1801, 1850], 3: [1851, 1914], 5: [1915, 1939], 6: [1940, 1967], 7: [1968, 1975], 8: [1976, 1981], 9: [1982, 1989], 10: [1990, 1999], 11: [2000, NOW], 12: [2008, NOW] }[p.c_perconst] || null },
  ]);
  const registersAt = c => REGISTERS.filter(r => inside(c.lat, c.lon, r.area)), middle = g => (g.type === 'Point' ? g.coordinates : g.type === 'MultiPoint' ? g.coordinates[0] : null);
  const users = new Set();
  async function findYears(on, c) {
    if (c.ages) return c.ages; const b = H.box(c.lat, c.lon, c.S / 2000 + 0.03); let a = null;
    for (const r of registersAt(c)) { try { const f = await r.load(on, b), pts = r.points && f.map(q => { const m = q.geometry && middle(q.geometry), y = m && r.range(q.properties || {}); return y && [m[1], m[0], ...y]; }).filter(Boolean); a = { ...(pts ? fromPoints(c, pts) : fromShapes(c, f, r.range)), source: r.source }; } catch (e) { if (on.signal.aborted || r.must) throw e; } if (a && a.known) break; }
    if (!a || !a.known) { // the rest of the world: whatever year volunteers have written on a building
      const rows = await H.osm(on, `nwr[building][start_date](${b.s.toFixed(4)},${b.w.toFixed(4)},${b.n.toFixed(4)},${b.e.toFixed(4)});out center 30000;`, '::lat,::lon,start_date');
      a = { ...fromPoints(c, rows.map(r => [+r[0], +r[1], yearOf(r[2] || '')]).filter(r => r[0] && r[2] > 800 && r[2] <= NOW)), source: 'OpenStreetMap contributors, ODbL' };
    }
    return (c.ages = a);
  }
  /* In the time machine a house without a date waits until today: wherever an old map lies, and where most houses are dated. The old map shows the houses it knew; a house of today on it that
     nobody has dated would be a claim (Ranaji, 1 January 2027: the world should only show what was there). Where neither is so, nothing is known of the past, and all stay as they are.
     Where a register knows nearly every house, a block of houses keeps back until its dates have come: before that its houses are those of today, and they stood on the old map for ten seconds, wherever one
     came (until 31 December 2026). Not for ever: after half a minute without an answer they stand as they are */
  const listed = c => registersAt(c).length > 0, HOLD = 30000;
  const paint = c => { const past = users.has('timemachine'); if (c.ages) { c.back = false; const u = past && (W.past || c.ages.known > c.count * 0.5) ? 2100 : 0; return W.setYears(c, Uint16Array.from(c.ages.years, v => v || u)); }
    const back = past && (W.past || (!c.gaveUp && listed(c))); if (back === !!c.back) return; c.back = back; W.setYears(c, new Uint16Array(c.count).fill(back ? 2100 : 0)); if (back && !W.past) setTimeout(() => { if (c.back) { c.gaveUp = true; paint(c); } }, HOLD); };
  const backs = () => { for (const c of W.cities.values()) if (c.ready && c.back) return true; return false; };
  function withAges(on, id, done) {
    users.add(id); const work = async c => { paint(c); try { const a = await findYears(on, c); if (on.live && a) paint(c); } catch (e) { if (on.live) { c.tries = (c.tries || 0) + 1; if (c.tries < 4) setTimeout(() => on.live && work(c), 5000 * c.tries); } } if (on.live) done(); };
    W.onCity.add(work); for (const c of W.cities.values()) if (c.ready) work(c); on.off(() => { users.delete(id); W.onCity.delete(work); for (const c of W.cities.values()) if (c.ready) paint(c); });
  }
  const span = r => (r[0] === r[1] ? 'in ' + r[1] : r[0] ? `between ${r[0]} and ${r[1]}` : 'by ' + r[1]);
  const askHouse = (x, y) => { const p = OW.view.pick(x, y), b = p && W.buildingAt(p.lat, p.lon); if (!b || !b.city.ages) return false; const r = b.city.ages.ranges[b.b]; OW.ui.card({ title: r ? 'Built ' + span(r) : 'No date on record', rows: [['Height on the map', Math.round(b.height) + ' m']], credit: b.city.ages.source }); return true; };
  /* the houses round here: those of the town one has just left are still kept for a while, 115 kilometres away */ const nearby = () => [...W.cities.values()].filter(c => c.ready && G.distance(cam.lat, cam.lon, c.lat, c.lon) < 9000);
  const tally = y => { let n = 0, k = 0, all = 0; for (const c of nearby()) { all += c.count; if (c.ages) for (const v of c.ages.years) if (v) { n++; if (v <= y) k++; } } return [k, n, all]; };
  const whose = () => { const s = new Set(); for (const c of W.cities.values()) if (c.ready && c.ages && c.ages.known) s.add(c.ages.source.split(',')[0]); return [...s].join(' and '); };

  /* ================================================================== */
  OW.layer({
    id: 'timemachine', group: 'time', name: 'Time machine', about: 'Slide to a year: an old map or photograph covers the ground, and houses with a date stand up only if they were built. Richest in Czechia, the Netherlands, Switzerland, France, Belgium, New Zealand and the United States.',
    source: ['National and city archives, Wikimedia Commons', 'https://github.com/FreeOpenWorld/OpenWorld/blob/main/SOURCES.md'], licence: 'open, credited for each place',
    go: [{ name: 'Dejvice in 1938', lat: 50.0968, lon: 14.3868, agl: 620, heading: 45, pitch: -33, set: { year: 1938 } }, { name: 'Dejvice from the air, 1953', lat: 50.1012, lon: 14.3915, agl: 900, heading: 0, pitch: -60, set: { year: 1953 } }, { name: 'Brno from the air, 1953', lat: 49.193, lon: 16.607, agl: 1500, heading: 0, pitch: -50, set: { year: 1953 } }, { name: 'Amsterdam, back to 1815', lat: 52.37, lon: 4.893, agl: 1800, heading: 0, pitch: -50 }, { name: 'Berlin in 1928', lat: 52.517, lon: 13.4, agl: 1100, heading: 60, pitch: -40, set: { year: 1930 } }, { name: 'Paris, back to 1756', lat: 48.848, lon: 2.335, agl: 1500, heading: 20, pitch: -40 }, { name: 'Bern, every year since 1844', lat: 46.94, lon: 7.44, agl: 1500, heading: 30, pitch: -42 }, { name: 'Tokyo, back to 1945', lat: 35.672, lon: 139.75, agl: 1300, heading: 20, pitch: -42 }, { name: 'New York in 1924', lat: 40.7022, lon: -74.0135, agl: 900, heading: 20, pitch: -38, set: { year: 1924 } }, { name: 'Christchurch, before and after 2011', lat: -43.5325, lon: 172.6365, agl: 1100, heading: 0, pitch: -62, set: { year: 2012 } }, { name: 'Coquitlam near Vancouver, a forest in 1959', lat: 49.278, lon: -122.795, agl: 900, heading: 0, pitch: -62, set: { year: 1959 } }, { name: 'Helsinki, back to 1749', lat: 60.166, lon: 24.9445, agl: 1300, heading: 0, pitch: -55, set: { year: 1838 } }, { name: 'Washington as it was planned in 1791', lat: 38.8815, lon: -77.026, agl: 3600, heading: 0, pitch: -62, set: { year: 1791 } }],
    strip: { range: 'year', play: 'play', above: true }, /* what stands in the bar while it runs (UI.dial in js/ui.js); above: it is best seen from the air */
    controls: [{ id: 'year', type: 'range', label: 'Year', min: 1710, max: 2025, step: 1, value: 1938, lag: 0 }, { id: 'play', type: 'button', label: 'Watch the place grow', stop: 'Stop' }],
    start(on) {
      let want = on.get('year'), sheets = new Map(), key = '', playing = false, warp = null, heard = false, row = null, src = null, use = [], stops = [], first = null, run = null, looking = 0, was = null; U.uYear.value = want;
      /* The years in which something new lies on the ground here. The slider begins with the first of them, and the play button goes from one to the next: it waits until each has come, lets one
         look at it, and then lets the years run, while the houses rise, up to the next. Until 1 January 2027 it ran at nine years a second from wherever it stood, and past maps that had not come yet */
      const LAST = 2025, stopsOf = a => { if (!a) return []; const l = a === COMMONS || a.pins ? [...new Set(pins(a).map(q => q.yr))] : []; if (a !== COMMONS) { let k0 = ''; for (let y = a.from; y < Math.min(a.until, LAST + 1); y++) { const k = a.pick(y, cam.lat, cam.lon).map(q => q.key).join(); if (k && k !== k0) l.push(y); k0 = k; } } return l.sort((p, q) => p - q); };
      /* What volunteers have pinned to this spot. A place whose row says pins (layers/archive.js) leaves them the years before its first sheet and after its last: a state that begins with a flight of 1980 would
         otherwise hide the insurance maps of a town of 1884. Until their list has come, or has not come, the years do not begin: they would jump to 1980 first */
      const pins = a => (warp || []).filter(q => inside(cam.lat, cam.lon, q.bb) && (!a || a === COMMONS || q.yr < a.from || q.yr >= a.until));
      /* without a map: where most houses are dated, the year by which the first hundredth of them stood */
      const firstHouse = () => { const l = []; let all = 0; for (const c of nearby()) { all += c.count; if (c.ages) for (const v of c.ages.years) if (v) l.push(v); } if (l.length < 20 || l.length < all * 0.5) return null; l.sort((p, q) => p - q); return Math.max(1000, Math.floor(l[Math.floor(l.length / 100)] / 10) * 10); };
      const begin = now => { if (!now && row && row.pins && !heard) return; stops = stopsOf(row || src); const f = stops.length ? stops[0] : firstHouse(); if (f === first) return; first = f; OW.ui.setRange('timemachine', 'year', first ?? 1710, LAST); if (first !== null && on.get('year') < first) go(first); }, go = y => { OW.layers.set('timemachine', 'year', y); OW.ui.setControl('timemachine', 'year', y); };
      const halts = () => { const l = stops.length ? stops : first !== null ? [first] : []; if (l.length <= 24) return l; const out = []; for (let i = 0; i < 24; i++) out.push(l[Math.round((i * (l.length - 1)) / 23)]); return [...new Set(out)]; }, quit = () => { playing = false; run = null; OW.ui.setControl('timemachine', 'play', false); };
      const toggle = () => { playing = !playing; run = null; looking = 0; if (playing) { begin(true); if (first === null) { quit(); return OW.ui.toast('Nobody has opened old maps of this spot, and its houses have no dates yet. So there is nothing to run through'); } if (on.get('year') >= (halts().slice(-1)[0] ?? 0) || on.get('year') > LAST - 3) go(first); } OW.ui.setControl('timemachine', 'play', playing); };
      /* what moves about today has no place in another year. It rests meanwhile, and comes back with today */
      const REST = /^(?:transit|planes|satellites|gnss|starlink|ships|sondes|bikes|wikiedits|wspr|launches|power|pipes|cadastre|cameras|panoramax|radio|events)$/, asleep = [...OW.layers.running.keys()].filter(id => REST.test(id)); if (asleep.length) { setTimeout(() => { for (const id of asleep) OW.layers.turnOff(id); OW.ui.toast(`In another year ${asleep.length === 1 ? OW.layers.byId.get(asleep[0]).name : 'what moves about today'} rests. It comes back with today`, 6000); }, 0); on.off(() => setTimeout(() => { for (const id of asleep) if (!OW.layers.running.has(id)) OW.layers.turnOn(id); }, 0)); }
      /* an archive none of whose servers answers from here is passed over, as if it were not there: volunteers' maps then have all the years */
      const mute = q => !!q.pins && !!q.pick.sheets && q.pick.sheets.every(s => OW.net.silent(s[2].url)), rowAt = (la, lo) => ARCHIVE.find(q => q.at(la, lo, OW.here) && !mute(q)), closed = () => ARCHIVE.find(q => q.at(cam.lat, cam.lon, OW.here) && mute(q));
      const choose = () => { const y = on.get('year'), a = (row = rowAt(cam.lat, cam.lon) || null); if (a) { if (a.look && cam.agl < 120000) a.look(cam.lat, cam.lon, on.signal, y); /* a country whose sheets have to be found first; what is known by now is laid */ const l = a.pick(y, cam.lat, cam.lon); if (l.length || !a.pins) return [a, l]; } else if (!warp) return [null, []];
        const m = pins(a).filter(q => q.yr <= y && y - q.yr < 90 && (!a || y < a.from || q.yr >= a.until)).sort((p, q) => q.yr - p.yr || p.span - q.span)[0]; if (a && !m) return [a, []]; return [COMMONS, m ? [{ key: 'w' + m.id, name: `${m.title} (${m.yr})`, tiles: xyz(`https://warper.wmflabs.org/maps/tile/${m.id}/{z}/{x}/{y}.png`, { min: 5, max: 18, from: 5, area: m.bb, parallel: 4 }) }] : []]; };
      const mine = () => { const u = use[use.length - 1]; return [(u && u.credit) || (src && src.credit) || '', (u && u.link) || (src && src.source[1])]; }; /* one sheet may have a credit of its own */
      const tell = () => { const y = on.get('year'), [k, n] = tally(y), houses = n ? `. ${k.toLocaleString('en')} of ${n.toLocaleString('en')} dated houses nearby were standing` : use.length && !backs() && nearby().some(c => c.count) /* from high up no house is there to be asked */ ? '. No house here has a date, so none stands on it' : '';
        if (use.length) return on.say(`${use[use.length - 1].name}${houses}`);
        on.say((src && src.none && y >= src.from && y < src.until ? src.none(y) : src && src !== COMMONS ? (y < (first ?? src.from) ? `The sheets here begin in ${first ?? src.from}` : y < src.from ? `No old map lies here for ${y}. The next one is of ${src.from}` : 'From here on the ground is as it is today') : warp && warp.length ? `No old map pinned here for ${y}. Volunteers have placed ${warp.length} from other years` : closed() ? `${closed().source[0]} has old maps of this spot, but does not answer here. Some archives let nobody in from abroad` : 'No archive has opened old maps of this spot yet') + houses, n || (src && src !== COMMONS) ? '' : 'none'); };
      /* is the ground of this year still on its way? A few pieces at the edge of sight may be; and whatever has not come after a while is not waited for */
      let since = -1e9; const coming = () => { const t = performance.now() - since, s = W.stats; return sheets.size > 0 && (t < 500 || (t < 25000 && s.due > Math.max(1, s.ground * 0.06))); };
      const lay = () => { const [a, u] = choose(), k = u.map(q => q.key).join(); src = a; use = u; if (k !== key) { key = k; const now = new Map(); u.forEach((q, i) => { const had = sheets.get(q.key); if (had) had.set({ order: 14 + i }); now.set(q.key, had || W.drape({ area: a.area, ...q.tiles, order: 14 + i, past: true /* nothing of today is shown in its place while it is on its way, nor beside it (js/worker.js) */ })); }); for (const [id, d] of sheets) if (!now.has(id)) d.off(); /* a sheet that stays is not laid anew */ sheets = now; since = performance.now(); on.draped = sheets.size; /* tells the photographed city to step aside for the old map (js/mesh.js) */ } on.by(u.length ? mine()[0] : '', a && mine()[1]); tell(); if (W.past !== was) { was = W.past; for (const c of W.cities.values()) if (c.ready) paint(c); } };
      on.onChange((k, v) => { if (k === 'year') { want = v; lay(); } if (k === 'play') toggle(); });
      let slow = 0;
      on.frame(dt => { const c = coming(); on.wait(c ? 'Loading the year ' + on.get('year') : backs() ? 'Loading the houses of ' + on.get('year') : ''); if (playing) { if (run) { run.t += dt; const y = run.to - run.from < 1 ? run.to : Math.min(run.to, Math.floor(run.from + ((run.to - run.from) * run.t) / run.time)); if (y !== on.get('year')) go(y); if (y >= run.to) { run = null; looking = 0; } } else if (c) looking = 0; else if ((looking += dt) > 2.2) { const y = on.get('year'), to = halts().find(s => s > y) ?? LAST; if (y >= LAST) quit(); else run = { from: y, to, t: 0, time: clampT((to - y) / 12, 1.2, 4) }; } } const d = want - U.uYear.value; U.uYear.value = Math.abs(d) < 0.02 ? want : U.uYear.value + d * Math.min(1, dt * 5); slow += dt; if (slow > 1.5 && !cam.flight) { slow = 0; lay(); begin(); } });
      on.near(8, async (lat, lon) => { const a = rowAt(lat, lon); heard = false; try { warp = a && !a.pins ? null : await pinned(on, lat, lon); } catch (e) { if (!a || on.signal.aborted) throw e; warp = null; /* the place has sheets of its own, and they do without */ } heard = true; lay(); begin(); }, { top: 120000, far: 'Come below 120 km to travel in time' });
      on.where(lay); on.off(() => { U.uYear.value = 99999; for (const d of sheets.values()) d.off(); }); withAges(on, 'timemachine', tell); on.tap = askHouse;
    },
  });

  OW.layer({
    id: 'ages', group: 'time', name: 'How old is each house?', about: 'Deep red before 1850, orange around 1900, yellow 1930, green 1960s, blue today. Grey has no date.',
    source: ['Registers of cities and countries, OpenStreetMap', 'https://github.com/FreeOpenWorld/OpenWorld/blob/main/SOURCES.md'], licence: 'open, credited for each place', go: [{ name: 'Dejvice from above', lat: 50.0962, lon: 14.3858, agl: 480, heading: 45, pitch: -30 }, { name: 'Lower Manhattan', lat: 40.7005, lon: -74.0145, agl: 520, heading: 25, pitch: -30 }, { name: 'Amsterdam canal ring', lat: 52.366, lon: 4.886, agl: 520, heading: 40, pitch: -34 }],
    start(on) { U.uAge.value = 1; on.off(() => (U.uAge.value = 0)); withAges(on, 'ages', () => { const [, n, all] = tally(9999); on.say(n ? `${n.toLocaleString('en')} of ${all.toLocaleString('en')} houses nearby have a date, from ${whose()}` : all ? 'Nobody has recorded house dates here yet' : 'Come close to a town to see its houses', n ? '' : 'none'); }); on.tap = askHouse; },
  });

  /* ================================================================== */
  OW.layer({
    id: 'growth', group: 'time', name: 'Rings of growth', about: 'Where towns spread and when, like tree rings: from 1985 to 2015, in Prague from 1840.',
    source: ['DLR World Settlement Footprint, IPR Praha', 'https://geoservice.dlr.de/web/datasets/wsf_evo'], licence: 'CC BY 4.0', credit: 'WSF Evolution © DLR', quiet: true,
    go: [{ name: 'All of Prague', lat: 49.955, lon: 14.43, agl: 17000, heading: 0, pitch: -58 }, { name: 'Dubai', lat: 24.95, lon: 55.2, agl: 42000, heading: 20, pitch: -55 }, { name: 'Shenzhen', lat: 22.42, lon: 114.05, agl: 45000, heading: 0, pitch: -58 }],
    start(on) {
      on.drape(wms('https://geoservice.dlr.de/eoc/land/wms', 'WSF_Evolution', { solid: false, min: 4, max: 13, from: 5, order: 16, alpha: 0.85, glow: 0.3 })); let rings = null, busy = false;
      const local = async () => { const inP = inside(cam.lat, cam.lon, PRAGUE) && cam.agl < 60000; if (!inP) return on.say('Red was built by 1985. Newer ground runs through yellow (1992) and green (2000) to blue (2010) and violet (2015)'); if (rings || busy) return; busy = true;
        try { const f = await H.arcgis(on, FS('URK_CUR_URK_VYVOJZASTAVBY_P'), { w: 14.2, s: 49.93, e: 14.72, n: 50.19 }, 'rok', '&maxAllowableOffset=0.00006', 604800), ys = [...new Set(f.map(q => q.properties.rok))].sort((a, b) => a - b), C = ['#7a0f1c', '#a3241b', '#c8431a', '#e2701c', '#eea02a', '#efc94a', '#b9c45c', '#7fb06a', '#4f9a83', '#3f83a8', '#4a6cc0', '#6a5ac8'], col = y => C[Math.round((ys.indexOf(y) / Math.max(1, ys.length - 1)) * (C.length - 1))]; rings = on.drape({ kind: 'shapes', order: 17, alpha: 0.78, glow: 0.3, area: PRAGUE }); rings.shapes(H.shapes(f.sort((a, b) => b.properties.rok - a.properties.rok), p => ({ fill: col(p.rok), alpha: 1 }))); on.by('© IPR Praha', IPR.source[1]); on.say(`Prague, from the city’s records: ${ys.join(', ')}`); } finally { busy = false; } };
      on.every(4, local);
    },
  });

  /* ================================================================== */
  const GSW = 'https://storage.googleapis.com/global-surface-water/tiles2021/', FLOOD = { p2013: ['TIV_CUR_TIV_VDS_ZAPLAVA_2013_P', 'Prague in June 2013'], pq100: ['TIV_CUR_TIV_VDS_ZAPL_VLT_Q100_P', 'Prague, once in a hundred years on average'] };
  OW.layer({
    id: 'floods', group: 'time', name: 'Where the water has been', about: 'Every place seen under water since 1984: pink now and then, blue always. Or the floods of the last days, or Prague’s of 2013.',
    source: ['EC JRC and Google, NASA, IPR Praha', 'https://global-surface-water.appspot.com'], licence: 'free with credit', credit: 'Global Surface Water: EC JRC/Google', quiet: true,
    go: [{ name: 'Above the Vltava', lat: 50.0935, lon: 14.4085, agl: 1500, heading: 20, pitch: -38 }, { name: 'The wandering Brahmaputra', lat: 25.3, lon: 89.7, agl: 90000, heading: 0, pitch: -62 }, { name: 'The shrunken Aral Sea', lat: 44.6, lon: 59.6, agl: 420000, heading: 0, pitch: -70 }],
    controls: [{ id: 'kind', type: 'choice', label: 'Show', value: 'ever', options: [['ever', 'where water has been since 1984'], ['now', 'floods seen from space this week'], ['p2013', 'Prague: the flood of 2013'], ['pq100', 'Prague: a hundred-year flood']] }],
    start(on) {
      let d = null; const load = async () => { const k = on.get('kind'); if (d) d.off(); d = null; on.by('', '');
        if (k === 'ever') { d = on.drape({ url: GSW + 'occurrence/{z}/{x}/{y}.png', max: 13, from: 3, alpha: 0.9, order: 30, glow: 0.22 }); return on.say('Pink: under water now and then. Blue: always'); }
        if (k === 'now') { d = on.drape({ url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Combined_Flood_2-Day/default/default/GoogleMapsCompatible_Level9/{z}/{y}/{x}.png', max: 9, to: 13, alpha: 0.9, order: 30, glow: 0.3 }); on.by('NASA GIBS', 'https://earthdata.nasa.gov/gibs'); return on.say('Red marks flood water seen in the last two days. Grey had clouds in the way'); }
        d = on.drape({ kind: 'shapes', order: 30, glow: 0.18, area: PRAGUE }); const f = await H.arcgis(on, FS(FLOOD[k][0]), { w: 14.2, s: 49.9, e: 14.75, n: 50.2 }, 'objectid', '&maxAllowableOffset=0.00004', 604800); d.shapes(H.shapes(f, () => ({ fill: '#2f8fe0', alpha: 0.55, line: '#bfe3ff', px: 1.4 }))); on.by('© IPR Praha', IPR.source[1]); on.say(FLOOD[k][1] + (inside(cam.lat, cam.lon, PRAGUE) ? '' : '. Follow the sign to see it')); };
      on.every(0, load); on.onChange(() => load().catch(() => on.say('The source did not answer. Trying again soon.', 'warn')));
    },
  });

  /* ================================================================== */
  OW.layer({
    id: 'oldroads', group: 'time', name: 'Roads of the ancestors', about: 'Roman roads, pilgrim ways and old trade routes, laid over today’s land.',
    source: ['OpenStreetMap, IPR Praha', 'https://www.openstreetmap.org/copyright'], licence: 'ODbL and CC BY 4.0', quiet: true,
    go: [{ name: 'Above Prague', lat: 50.02, lon: 14.4, agl: 7000, heading: 5, pitch: -48 }, { name: 'Via Appia, Rome', lat: 41.78, lon: 12.56, agl: 9000, heading: 320, pitch: -45 }, { name: 'Roman roads of Kent', lat: 51.2, lon: 0.9, agl: 60000, heading: 0, pitch: -60 }],
    start(on) {
      const wiki = s => { const m = /^([a-z-]{2,10}):(.+)$/.exec(s || ''); return m ? `https://${m[1]}.wikipedia.org/wiki/${encodeURIComponent(m[2].replace(/ /g, '_'))}` : ''; };
      const d = on.drape({ kind: 'shapes', order: 44, glow: 0.12 }), pins = on.pins({ icon: 'street', alt: 30, labelRange: 14000 }), C = ['#ffd23a', '#ff8a5a', '#8fd0ff', '#b6e36a', '#ff9ad5'], up = s => { s = String(s ?? ''); return s ? s[0].toUpperCase() + s.slice(1) : ''; };
      const show = (f, kind, credit) => { const keys = [...new Set(f.map(q => kind(q.properties)))]; d.shapes(H.shapes(f, p => ({ line: C[keys.indexOf(kind(p)) % C.length], px: 3.2, m: 9, halo: 'rgba(30,16,8,.75)' }))); const seen = new Set(); pins.set(f.map(q => { const g = q.geometry, l = g.type === 'MultiLineString' ? g.coordinates.slice().sort((a, b) => b.length - a.length)[0] : g.coordinates, c = l[l.length >> 1], n = up(q.properties.name || q.properties.nazev || ''); if (!n || seen.has(n)) return null; seen.add(n); return { lat: c[1], lon: c[0], title: n, sub: kind(q.properties), card: { title: n, sub: kind(q.properties), text: q.properties.description || q.properties.note || '', link: wiki(q.properties.wikipedia), linkText: 'Read about it', credit } }; }).filter(Boolean)); on.count(f.length, 'stretch of old road', 'stretches of old road'); };
      on.near(c => Math.max(10, Math.min(70, c.agl / 900)), async (lat, lon, km) => {
        if (inside(lat, lon, PRAGUE) && km < 30) { on.by('© IPR Praha', IPR.source[1]); return show(await H.arcgis(on, FS('URK_CUR_URK_HISTTRASYCEST_L'), { w: 14.2, s: 49.9, e: 14.75, n: 50.2 }, 'nazev,vznik,popis', '&maxAllowableOffset=0.00003', 604800), p => p.popis || p.vznik || 'Old road', '© IPR Praha, CC BY 4.0'); }
        const b = H.box(lat, lon, km), B = `(${b.s.toFixed(3)},${b.w.toFixed(3)},${b.n.toFixed(3)},${b.e.toFixed(3)})`, e = await H.osm(on, `(way[historic~"^(road|roman_road|hollow_way|trail)$"]${B};way["historic:highway"]${B};way[roman_road=yes]${B};way["historic:civilization"~"roman",i][highway]${B};);out tags geom 3000;`);
        on.by('', ''); show(e.filter(w => w.geometry && w.geometry.length > 1).map(w => ({ geometry: { type: 'LineString', coordinates: w.geometry.map(p => [p.lon, p.lat]) }, properties: w.tags || {} })), p => (/roman/i.test(`${p.historic} ${p.roman_road} ${p['historic:civilization']}`) ? 'Roman road' : p.historic === 'hollow_way' ? 'Sunken old way' : 'Historic road'), '© OpenStreetMap contributors');
      }, { top: 400000, far: 'Come below 400 km to see old roads' });
    },
  });
})();
