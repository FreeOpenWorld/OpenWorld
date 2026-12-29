/* Open World: what hangs on the walls of a house you walk through (js/indoor.js builds the walls).

   Rooms that nobody has furnished are bare. But of many houses the world knows more than their walls. Four things can
   hang on a floor, and nothing is invented: a house the world knows nothing about stays bare.

   shows   What people have hung on this floor themselves (js/room.js). Then it has the walls to itself.
   own     What a museum says itself, in open data of its own: which work hangs in which room, and on which wall (OWN below,
           with a list in data/). So far the National Gallery of Art in Washington does.
   rooms   What Wikidata says: for many works it names the room, and says which house the room is part of. Where that room is
           on the map, by its number or by its name, the works hang in it. The Louvre is known this way.
   house   Works of the house of which nobody has written down the room, or photographs of the house itself (its category on
           Wikimedia Commons). They hang where a wall is left, the nearest walls first, and their cards say so.

   A work whose measures are on record hangs at its real size. The largest hangs in the middle of its wall and the others to
   both sides of it, and doors and windows stay free. Every work has a mark beside it that opens a card: what it is, by
   whom, how large, and whose picture it is.

   Only pictures near you are loaded, small at first. The one you walk up to is loaded again, large enough to see the paint. */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, W = OW.world, I = OW.indoor, H = OW.help, cam = OW.cam, { floorOf, geoAt, matPic, inPoly, clamp, mid } = I.kit;
  const small = matchMedia('(pointer: coarse)').matches, MOST = small ? 26 : 48, asker = { signal: new AbortController().signal }, tmp = [0, 0, 0];
  const A = (OW.hang = { on: null });

  /* ---- museums that say it themselves ---- */
  const OWN = (A.OWN = {
    Q214867: {
      file: 'nga', blind: true, name: 'the gallery', // blind: these halls are lit from above, and their outer walls have no windows
      img: (w, px) => { const u = w[4]; return `https://api.nga.gov/iiif/${u.slice(0, 8)}-${u.slice(8, 12)}-${u.slice(12, 16)}-${u.slice(16, 20)}-${u.slice(20)}/full/!${px},${px}/0/default.jpg`; },
      page: w => `https://www.nga.gov/collection/art-object-page.${w[0]}.html`, credit: 'Courtesy National Gallery of Art, Washington, open access (CC0)', // the page of a work has its title in its address; from this older address, made of the number alone, the gallery sends on to it
    },
  });
  A.blind = X => !!(X && OWN[X.wd] && OWN[X.wd].blind);
  const WALL = { N: 'north', E: 'east', S: 'south', W: 'west' }, cm = v => String(Math.round(v * 10) / 10);

  /* ---- Wikidata: the rooms of a house in which works hang, and the works in some of them ---- */
  const bare = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const NUMBER = /^(?:room|gallery|hall|cabinet|salle|galerie|cabinet|saal|raum|kabinett|sala|zaal|sal|kabinet)\s+(\d+[a-z]?)\b/;
  /* what a room can be known by: its number, and its names. A showcase in it, or a depot, is no room */
  const signs = labels => { const no = new Set(), names = new Set(); for (const l of labels) { if (/display case|vitrine|showcase|storage|reserve|réserve|depot/i.test(l)) return null; for (const part of String(l).split(/\s[-–—]\s|,\s/)) { const b = bare(part), m = NUMBER.exec(b); if (m) no.add(m[1]); else if (b.length > 5) names.add(b); } } return { no, names }; };
  A.signs = signs;
  /* A room is part of the museum in some records and part of the palace the museum is in, in others: both are asked for. A
     name that many rooms share ("Italian paintings") tells none of them apart; one that two or three share is a hall in pieces */
  const ROOMS = new Map(), known = rows => { const out = [], times = new Map(); for (const r of rows) { const s = signs(String(r.n.value).split('|')); if (s && (s.no.size || s.names.size)) { out.push({ q: r.r.value.split('/').pop(), ...s }); for (const n of s.names) times.set(n, (times.get(n) || 0) + 1); } } for (const x of out) for (const n of [...x.names]) if (times.get(n) > 3) x.names.delete(n); return out; };
  A.known = known;
  const roomsOf = wds => { const k = wds.join(' '); if (!ROOMS.has(k)) ROOMS.set(k, H.wikidata(asker, `SELECT ?r (GROUP_CONCAT(DISTINCT ?l; separator="|") AS ?n) WHERE { VALUES ?x { ${wds.map(q => 'wd:' + q).join(' ')} } ?r (wdt:P361|wdt:P276)+ ?x . ?w wdt:P276 ?r ; wdt:P18 ?i . ?r rdfs:label ?l } GROUP BY ?r LIMIT 1200`).then(known).catch(() => { ROOMS.delete(k); return []; })); return ROOMS.get(k); };
  const FACTS = '?w wdt:P18 ?img . OPTIONAL { ?w rdfs:label ?l FILTER(LANG(?l) = "en") } OPTIONAL { ?w wdt:P170 ?m . ?m rdfs:label ?ml FILTER(LANG(?ml) = "en") } OPTIONAL { ?w wdt:P571 ?d } OPTIONAL { ?w wdt:P2048 ?h } OPTIONAL { ?w wdt:P2049 ?b }';
  const num = v => { const n = v ? +v.value : 0; return n > 1 && n < 2000 ? n : 0; };
  const read = rows => { const out = [], seen = new Set(); for (const r of rows) { const id = r.w.value.split('/').pop(), room = r.r ? r.r.value.split('/').pop() : ''; let file = ''; try { file = decodeURIComponent(String(r.img.value).split('/Special:FilePath/')[1] || ''); } catch (e) { /* a name that cannot be read */ } if (!file || seen.has(id)) continue; seen.add(id);
    out.push({ id, room, file, title: (r.l && r.l.value) || file.replace(/\.\w+$/, '').replace(/_/g, ' '), by: (r.ml && r.ml.value) || '', year: r.d ? String(r.d.value).replace(/^(-?)0*(\d+)-.*/, '$1$2') : '', hc: num(r.h), wc: num(r.b), work: true }); } return out; };
  const inRooms = qs => H.wikidata(asker, `SELECT ?w ?r ?l ?img ?ml ?d ?h ?b WHERE { VALUES ?r { ${qs.map(q => 'wd:' + q).join(' ')} } ?w wdt:P276 ?r . ${FACTS} } LIMIT 1200`).then(read);

  /* ---- Wikimedia Commons: where the picture of a work lies, its shape and its licence ---- */
  async function pictures(works) {
    for (let k = 0; k < works.length; k += 50) { try { const part = works.slice(k, k + 50), j = await OW.net.json(`https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(part.map(w => 'File:' + w.file).join('|'))}&prop=imageinfo&iiprop=url%7Csize%7Cextmetadata&iiextmetadatafilter=LicenseShortName%7CArtist&iiurlwidth=500&format=json&formatversion=2&origin=*`, { keep: 604800 }), by = new Map(); for (const pg of (j.query && j.query.pages) || []) by.set(String(pg.title).replace(/^File:/, '').replace(/_/g, ' '), pg);
      for (const w of part) { const pg = by.get(w.file.replace(/_/g, ' ')), ii = pg && (pg.imageinfo || [])[0]; if (!ii || !ii.thumburl) continue; const x = ii.extmetadata || {}; w.img = ii.thumburl; w.large = /\/500px-/.test(ii.thumburl) && ii.width > 1280 ? ii.thumburl.replace(/\/500px-/, '/1280px-') : ''; w.ratio = ii.width && ii.height ? ii.width / ii.height : 1.3; w.page = ii.descriptionurl; w.credit = [H.short(H.plain((x.Artist || {}).value || ''), 60), (x.LicenseShortName || {}).value || 'licence on its page', 'Wikimedia Commons'].filter(Boolean).join(', '); } } catch (e) { /* those go without a picture, and are left out */ } }
    return works.filter(w => w.img);
  }
  const HOLD = new Map();
  const holdings = wd => { if (!HOLD.has(wd)) HOLD.set(wd, (async () => {
    let works = []; try { works = read(await H.wikidata(asker, `SELECT ?w ?l ?img ?ml ?d ?h ?b WHERE { { ?w wdt:P276 wd:${wd} } UNION { ?w wdt:P195 wd:${wd} } ${FACTS} } LIMIT 120`)); } catch (e) { works = []; }
    if (works.length < 24) { // no collection on record, or a small one: then also the photographs people have given of the house itself
      try { const j = await OW.net.json(`https://www.wikidata.org/w/api.php?action=wbgetclaims&entity=${wd}&property=P373&format=json&origin=*`, { keep: 604800 }), c = ((((((j.claims || {}).P373 || [])[0] || {}).mainsnak || {}).datavalue) || {}).value;
        if (c) { const k = await OW.net.json(`https://commons.wikimedia.org/w/api.php?action=query&list=categorymembers&cmtitle=${encodeURIComponent('Category:' + c)}&cmtype=file&cmlimit=80&format=json&formatversion=2&origin=*`, { keep: 604800 }); for (const m of (k.query && k.query.categorymembers) || []) if (/\.(jpe?g|png|tiff?|webp)$/i.test(m.title) && works.length < 60) works.push({ id: 'f' + m.pageid, file: m.title.replace(/^File:/, ''), title: m.title.replace(/^File:/, '').replace(/\.\w+$/, '').replace(/_/g, ' '), by: '', year: '' }); } } catch (e) { /* then it stays bare */ } }
    return pictures(works);
  })()); return HOLD.get(wd); };

  /* ---- the walls of a room, seen from inside it: every side of its outline, without its doors and its windows ---- */
  const straight = P => P.filter((b, i) => { const a = P[(i + P.length - 1) % P.length], c = P[(i + 1) % P.length], ux = b[0] - a[0], uz = b[1] - a[1], vx = c[0] - b[0], vz = c[1] - b[1], l = Math.hypot(ux, uz) * Math.hypot(vx, vz); return !(l > 0) || (ux * vx + uz * vz) / l < 0.9985; }); // a corner on a straight wall (another room begins behind it) is no corner here
  function walls(q, F, r) {
    const P = straight(r.xz), out = [];
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz); if (len < 0.8) continue; const tx = dx / len, tz = dz / len; let nx = tz, nz = -tx; if (!inPoly(P, (a[0] + b[0]) / 2 + nx * 0.15, (a[1] + b[1]) / 2 + nz * 0.15)) { nx = -nx; nz = -nz; }
      const cuts = [], cut = (x0, z0, x1, z1, most, more) => { if (Math.abs((x0 - a[0]) * nx + (z0 - a[1]) * nz) > most || Math.abs((x1 - a[0]) * nx + (z1 - a[1]) * nz) > most) return; const s = (x0 - a[0]) * tx + (z0 - a[1]) * tz, e = (x1 - a[0]) * tx + (z1 - a[1]) * tz; cuts.push([Math.min(s, e) - more, Math.max(s, e) + more]); };
      for (const g of F.gaps) cut(g[0], g[1], g[2], g[3], 0.5, 0.15); for (const g of F.over) cut(g[0], g[1], g[2], g[3], 0.9, 0.15); for (const w of F.panes) cut(w.x - w.tx * w.h, w.z - w.tz * w.h, w.x + w.tx * w.h, w.z + w.tz * w.h, 0.95, 0.1);
      cuts.sort((s, e) => s[0] - e[0]); let at = 0.12; const put = (s, e) => { if (e - s > 0.45) out.push({ q, F, x: a[0] + tx * s, z: a[1] + tz * s, tx, tz, nx, nz, len: e - s, side: Math.abs(nx) > Math.abs(nz) ? (nx < 0 ? 'E' : 'W') : nz > 0 ? 'N' : 'S' }); }; // the wall lies on the other side of where it looks to: the north wall looks south
      for (const [s, e] of cuts) { put(at, Math.min(s, len - 0.12)); at = Math.max(at, e); } put(at, len - 0.12);
    }
    return out;
  }
  A.walls = walls;
  /* Works on these walls: each to the wall it is known to hang on, else to the one with the most space left. One that is
     taller than the storey, or wider than any wall, is shown smaller. Gives the hooks, and what found no place */
  function fill(ws, works, high) {
    const rows = ws.map(w => ({ w, used: 0, list: [] })), widest = Math.max(0, ...ws.map(w => w.len)), left = [], hooks = []; if (!rows.length) return { hooks, left: works };
    for (const k of [...works].sort((a, b) => b.w * b.h - a.w * a.h)) {
      const s = Math.min(1, (high - 0.5) / k.h, (widest - 0.4) / k.w), w = k.w * s, h = k.h * s, fr = clamp(0.035 + Math.max(w, h) * 0.035, 0.045, 0.16), need = w + fr * 2 + 0.22, fits = rows.filter(r => r.used + need <= r.w.len), mine = k.side ? fits.filter(r => r.w.side === k.side) : fits, r = (mine.length ? mine : fits).sort((a, b) => b.w.len - b.used - (a.w.len - a.used))[0];
      if (!r) { left.push(k); continue; } r.used += need; r.list[r.list.length % 2 ? 'push' : 'unshift']({ k, w, h, fr, s, need, moved: !!k.side && r.w.side !== k.side });
    }
    for (const r of rows) { const gap = (r.w.len - r.used) / (r.list.length + 1); let at = gap; for (const e of r.list) { const m = at + e.need / 2, y = Math.max(1.55, 0.32 + e.fr + e.h / 2), top = high - 0.12 - e.fr - e.h / 2; hooks.push({ q: r.w.q, F: r.w.F, x: r.w.x + r.w.tx * m, z: r.w.z + r.w.tz * m, nx: r.w.nx, nz: r.w.nz, y: Math.min(y, top), w: e.w, h: e.h, fr: e.fr, s: e.s, moved: e.moved, side: r.w.side, k: e.k }); at += e.need + gap; } }
    return { hooks, left };
  }
  A.fill = fill;

  /* ---- walls anywhere on the floor, cut into places a few steps apart, on the side that looks into a room ---- */
  function places(me, taken) {
    const spots = [];
    for (const { q, F } of me.parts) {
      const rooms = F.rooms, p = me.at(q.c), open = (x, z) => (rooms.some(r => r.kind !== 'room' && inPoly(r.xz, x, z)) ? 2 : rooms.some(r => inPoly(r.xz, x, z)) ? 1 : 0), held = (x, z) => rooms.some(r => taken.has(r) && inPoly(r.xz, x, z));
      const free = (s, nx, nz) => { /* the stretches between the windows */ const dx = s[2] - s[0], dz = s[3] - s[1], len = Math.hypot(dx, dz) || 1, cuts = []; for (const w of F.panes) { if (Math.abs((w.x - s[0]) * dz - (w.z - s[1]) * dx) / len > 0.95 || Math.abs(dx * w.tx + dz * w.tz) / len < 0.9) continue; const c = ((w.x - s[0]) * dx + (w.z - s[1]) * dz) / len; if (c > -w.h && c < len + w.h) cuts.push([c - w.h - 0.1, c + w.h + 0.1]); } cuts.sort((a, b) => a[0] - b[0]);
        let at = 0; const put = (a, b) => { const l = b - a; if (l < (cuts.length ? 1.2 : 2.6)) return; const n = Math.max(1, Math.floor(l / 3.6)); for (let k = 0; k < n; k++) { const t = a + (l * (k + 0.5)) / n, x = s[0] + (dx * t) / len, z = s[1] + (dz * t) / len; if (!held(x + nx * 0.5, z + nz * 0.5)) spots.push({ q, F, x, z, nx, nz, wide: Math.min(1.5, cuts.length ? l - 0.3 : l / n - 0.8), d: Math.hypot(x - p[0], z - p[1]) }); } }; for (const [a, b] of cuts) { put(at, a); at = Math.max(at, b); } put(at, len); };
      for (const s of F.shell) free(s, -s[4], -s[5]);
      for (const s of F.inner) { const dx = s[2] - s[0], dz = s[3] - s[1], len = Math.hypot(dx, dz) || 1, mx = (s[0] + s[2]) / 2, mz = (s[1] + s[3]) / 2; let nx = dz / len, nz = -dx / len; if (open(mx - nx * 0.8, mz - nz * 0.8) > open(mx + nx * 0.8, mz + nz * 0.8)) { nx = -nx; nz = -nz; } free(s, nx, nz); }
    }
    spots.sort((a, b) => a.d - b.d); const kept = []; for (const s of spots) if (!kept.some(t => t.q.c === s.q.c && Math.hypot(t.x - s.x, t.z - s.z) < 2 && t.nx * s.nx + t.nz * s.nz > 0.3)) kept.push(s); return kept; // two walls drawn along one line (the outer wall and a room's own) would hang two pictures on one spot
  }
  function anywhere(me, works, taken = new Set()) {
    const spots = places(me, taken), n = Math.min(spots.length, works.length, 60), lv = me.X.levels.indexOf(me.l), from = works.length > n ? (Math.max(0, lv) * n) % works.length : 0; // each floor gets other pictures, as far as they go
    for (let i = 0; i < n; i++) { const s = spots[i], k = works[(from + i) % works.length], w0 = Math.min(s.wide, k.ratio > 1 ? 1.5 : 1.5 * k.ratio), h = Math.min(1.35, w0 / k.ratio); me.hooks.push({ ...s, y: 1.58, w: h * k.ratio, h, fr: 0.05, s: 0, k }); }
    me.sig = '';
  }

  /* ---- one picture on its hook ---- */
  function show(me, k, large) {
    if (k.busy) return; k.busy = true; const w = k.k, px = large ? 1400 : 512, get = w.blob ? Promise.resolve(w.blob) : w.make ? w.make(px) : OW.net.blob(large ? w.large : w.img, { keep: 0, tries: 2, parallel: 6 });
    get.then(b => H.picFits(b)).then(b => createImageBitmap(b)).then(bm => {
      if (cur !== me || !me.near.has(k)) return bm.close(); const ppm = Math.min(px, Math.max(bm.width, bm.height)) / Math.max(k.w, k.h), iw = Math.max(1, Math.round(k.w * ppm)), ih = Math.max(1, Math.round(k.h * ppm)), fr = Math.max(3, Math.round(k.fr * ppm)), cv = document.createElement('canvas'), cx = cv.getContext('2d'); cv.width = iw + fr * 2; cv.height = ih + fr * 2;
      cx.fillStyle = '#2a211a'; cx.fillRect(0, 0, cv.width, cv.height); if (k.s) { cx.fillStyle = '#6b5130'; const a = Math.round(fr * 0.3); cx.fillRect(a, a, cv.width - a * 2, cv.height - a * 2); cx.fillStyle = '#a98a52'; const b = Math.round(fr * 0.78); cx.fillRect(b, b, cv.width - b * 2, cv.height - b * 2); } else { cx.fillStyle = '#e9e2d2'; const a = Math.round(fr * 0.28); cx.fillRect(a, a, cv.width - a * 2, cv.height - a * 2); }
      cx.drawImage(bm, fr, fr, iw, ih); bm.close(); const t = new T.CanvasTexture(cv); t.flipY = false; t.colorSpace = T.NoColorSpace; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4;
      if (!k.mesh) { const rx = k.nz, rz = -k.nx, hw = k.w / 2 + k.fr, hh = k.h / 2 + k.fr, y = k.F.y - k.q.drop + k.y, D = 0.06, P = [], Q = [], ix = [], face = (l, uv) => { const i = P.length / 3; for (const [a, h, o] of l) P.push(k.x + rx * a + k.nx * o, y + h, k.z + rz * a + k.nz * o); Q.push(...uv); ix.push(i, i + 1, i + 2, i, i + 2, i + 3); }, dark = [0.002, 0.002, 0.002, 0.002, 0.002, 0.002, 0.002, 0.002];
        face([[-hw, hh, D], [-hw, -hh, D], [hw, -hh, D], [hw, hh, D]], [0, 0, 0, 1, 1, 1, 1, 0]); for (const s of [-1, 1]) { face([[s * hw, hh, 0], [s * hw, -hh, 0], [s * hw, -hh, D], [s * hw, hh, D]], dark); face([[-hw, s * hh, 0], [hw, s * hh, 0], [hw, s * hh, D], [-hw, s * hh, D]], dark); }
        const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(Q), 2)); g.setIndex(ix); g.computeBoundingSphere(); k.mesh = new T.Mesh(g, matPic()); k.mesh.renderOrder = -2; let u = me.groups.get(k.q.c); if (!u) { me.groups.set(k.q.c, (u = new T.Group())); OW.view.scene.add(u); OW.place(u, k.q.c.lat, k.q.c.lon, 0); } u.add(k.mesh); }
      const old = k.mesh.material.uniforms.uTex.value; k.mesh.material.uniforms.uTex.value = t; if (old) old.dispose(); k.large = large; k.busy = false;
    }).catch(() => { k.busy = false; k.bad = (k.bad || 0) + 1; if (large) w.large = ''; }); // a picture that does not come leaves its place empty
  }
  const drop = k => { if (k.mesh) { const u = k.mesh.material.uniforms.uTex.value; if (u) u.dispose(); k.mesh.material.dispose(); k.mesh.geometry.dispose(); if (k.mesh.parent) k.mesh.parent.remove(k.mesh); } k.mesh = null; k.large = false; k.busy = false; };

  /* ---- what its card says ---- */
  const nameOf = w => H.short([w.title, w.by].filter(Boolean).join(', '), 60);
  function card(me, k) {
    const w = k.k, house = I.nameOf(me.parts[0].q) || 'this house', size = w.hc && w.wc ? `${cm(w.hc)} × ${cm(w.wc)} cm (height by width). ` : ''; if (w.card) return w.card;
    const real = !k.s ? '' : w.real ? (k.s > 0.985 ? 'Shown at its real size. ' : `Shown at ${Math.round(k.s * 100)} in 100 of its real size. `) : '';
    const text = w.wall !== undefined ? `Hangs in ${w.place}${w.wall ? `, on the ${WALL[w.wall]} wall` : ''}, as ${w.whose} own list of ${w.day} has it. ${k.moved ? '' : ''}${size}${real}` : w.place ? `${w.real || !w.work ? 'Kept in' : 'A photograph of it. It is kept in'} ${w.place}, as Wikidata has it. On which wall is not known. ${size}${real}` : w.work ? `Kept in ${house}, as Wikidata has it. On which wall is not known. ${size}` : `A photograph of ${house}, given to Wikimedia Commons.`;
    return { img: w.img, title: w.title, sub: [w.by, w.year].filter(Boolean).join(', '), text: text.trim(), link: w.page, linkText: w.linkText || 'Its page on Wikimedia Commons', credit: w.credit };
  }

  /* Does a wall stand between you and this picture? Looked up in the walls of its own part of the house */
  const crosses = (ax, az, bx, bz, s) => { const d1 = (s[2] - s[0]) * (az - s[1]) - (s[3] - s[1]) * (ax - s[0]), d2 = (s[2] - s[0]) * (bz - s[1]) - (s[3] - s[1]) * (bx - s[0]); if (d1 > 0 === d2 > 0) return false; const d3 = (bx - ax) * (s[1] - az) - (bz - az) * (s[0] - ax), d4 = (bx - ax) * (s[3] - az) - (bz - az) * (s[2] - ax); return d3 > 0 !== d4 > 0; };
  const clear = (k, p) => { const x = k.x + k.nx * 0.2, z = k.z + k.nz * 0.2; for (const l of [k.F.inner, k.F.shell]) for (const s of l) if (crosses(p[0], p[1], x, z, s)) return false; return true; };

  /* ---- the floor you are on ---- */
  let cur = null, clock = 0;
  const off = () => { const me = cur; cur = null; A.on = null; if (!me) return; for (const k of me.hooks) drop(k); for (const g of me.groups.values()) { OW.unplace(g); OW.view.scene.remove(g); } if (me.pins) me.pins.off(); };
  A.again = () => off(); /* what somebody hung here has changed (js/weave.js): at the next look it is hung afresh */
  /* is this exhibition in this house? Its spot lies in one of the house's parts */
  const holds = (X, s) => X.parts.some(q => { q.c.frame.toWorld(s.lat, s.lon, 0, tmp); return W.inside(q.c, q.b, tmp[0], tmp[2]); });
  /* a picture somebody gave by its address says nothing of its shape: it is fetched first, and its frame is cut to it */
  const framed = async l => (await Promise.all(l.slice(0, 60).map(async w => { try { const b = await H.picFits(await OW.net.blob(w.img, { keep: 0, tries: 2, max: 25e6, parallel: 4 })), bm = await createImageBitmap(b); w = { ...w, blob: b, ratio: Math.min(3, Math.max(0.35, bm.width / bm.height)), own: true }; bm.close(); return w; } catch (e) { return null; } }))).filter(Boolean);
  /* its size on the wall: the real one where the measures fit the shape of its picture (then the picture shows the work and nothing else), else as large as a photograph */
  const sized = w => { const r = w.ratio, real = w.hc > 0 && (!w.wc || Math.abs(w.wc / w.hc / r - 1) < 0.16) && w.wc > 0; return real ? { ...w, real, h: w.hc / 100, w: (w.hc / 100) * r } : { ...w, real: false, h: Math.min(0.75, 0.9 / r), w: Math.min(0.75, 0.9 / r) * r }; };

  function start(on, l, key) {
    const X = on.X, c0 = new Map(), me = (cur = A.on = { key, X, l, hooks: [], rooms: [], near: new Set(), groups: new Map(), pins: null, sig: '', at: c => { let p = c0.get(c); if (!p) { c.frame.toWorld(cam.lat, cam.lon, 0, tmp); c0.set(c, (p = [tmp[0], tmp[2]])); } return p; }, moved: () => c0.clear(), parts: X.parts.filter(q => q.ready && q.levels.includes(l)).map(q => ({ q, F: floorOf(q, l) })) });
    const theirs = [...I.shows.values()].filter(s => s.level === l && holds(X, s)), high = X.hL; if (theirs.length) { framed(theirs.flatMap(s => s.works)).then(w => { if (cur === me && w.length) anywhere(me, w); }); return; }
    /* the home of an avatar: what hangs there hangs in its own rooms (js/home.js) */
    const homes = OW.homes ? OW.homes.hung(X, l) : [], lived = new Set(); for (const m of homes) { for (const { F } of me.parts) for (const r of F.rooms) if (OW.homes.mine(m, r)) lived.add(r); OW.homes.works(m).then(works => { if (cur !== me) return; const ws = me.parts.flatMap(({ q, F }) => OW.homes.wallsOf(m, F.rooms.filter(r => OW.homes.mine(m, r)).flatMap(r => walls(q, F, r)), q.c)); me.hooks.push(...fill(ws, works, high).hooks); me.sig = ''; }).catch(() => {}); }
    if (!X.wd) return; /* in a museum its own works hang in all the other rooms */
    /* the rooms of this floor, those that share a number together: one hall can be drawn in two pieces. It can also be drawn
       twice, once as a room and once as an open area, or lie in two parts of the house at once; then one of them is enough */
    const holds2 = (e, f) => { const m = mid(f.r.xz), g = f.q.c.frame.toGeo(m[0], 0, m[1]); e.q.c.frame.toWorld(g.lat, g.lon, 0, tmp); return inPoly(e.r.xz, tmp[0], tmp[2]); }, better = e => (e.r.kind === 'room' ? 1 : 0), add = (list, e) => { const i = list.findIndex(f => f.r.id === e.r.id || holds2(f, e) || holds2(e, f)); if (i < 0) list.push(e); else if (better(e) > better(list[i])) list[i] = e; };
    const room = (k, place, ask, r, q, F) => { let g = me.rooms.find(x => x.k === k); if (!g) me.rooms.push((g = { k, place, ask, high, list: [], state: 0 })); add(g.list, { r, q, F }); return g; }, each = fn => { for (const { q, F } of me.parts) for (const r of F.rooms) if (!lived.has(r)) fn(r, q, F); };
    const own = OWN[X.wd];
    if (own) { H.script(`data/${own.file}.js`).then(() => { if (cur !== me) return; const D = OW.HUNG[own.file], day = new Date(D.day + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
      each((r, q, F) => { const l2 = D.rooms[r.ref]; if (!l2) return; const place = H.short(r.name.replace(/^.*\s-\s/, ''), 40) || 'room ' + r.ref; room(r.ref, place, async () => l2.map(w => { const h = w[5] / 100, r2 = w[8] || w[6] / w[5]; return { id: w[0], title: w[1], by: w[2], year: w[3], img: own.img(w, 512), large: own.img(w, 1400), ratio: r2, hc: w[5], wc: w[6], real: h > 0, h: h || 0.6, w: (h || 0.6) * r2, side: w[7], wall: w[7], place, whose: own.name + '’s', day, page: own.page(w), linkText: 'Its page at the gallery', credit: own.credit, work: true }; }), r, q, F); }); }).catch(() => {}); return; }
    const rest = () => { if (cur === me) holdings(X.wd).then(w => { if (cur === me && w.length) anywhere(me, w, new Set([...lived, ...me.rooms.flatMap(g => g.list.map(e => e.r))])); }); }; let named = 0; each(r => { if (r.ref || r.name) named++; }); if (named < 2) return rest();
    roomsOf([...new Set([X.wd, ...(X.whole || []).map(n => n.wd)])].filter(Boolean).slice(0, 3)).then(list => { if (cur !== me) return;
      if (list.length) each((r, q, F) => { const s = signs([r.name].filter(Boolean)) || { no: new Set(), names: new Set() }, no = bare(r.ref); if (/^\d+[a-z]?$/.test(no)) s.no.add(no); const hit = list.filter(x => [...s.no].some(n => x.no.has(n)) || (!s.no.size && [...s.names].some(n => x.names.has(n)))); if (hit.length) { const g = room(hit[0].q, r.name && !/^\d/.test(r.name) ? H.short(r.name, 50) + (r.ref ? ` (room ${r.ref})` : '') : 'room ' + r.ref, null, r, q, F); g.qs = hit.map(x => x.q); } });
      rest(); });
  }
  /* Rooms you come near are asked about, several in one question, and their works go up. */
  function askRooms(me) {
    const near = me.rooms.filter(g => !g.state && g.list.some(({ r, q }) => { const p = me.at(q.c); return inPoly(r.xz, p[0], p[1]) || r.xz.some(v => Math.hypot(v[0] - p[0], v[1] - p[1]) < 24); })); if (!near.length) return;
    const up = (g, works) => { if (cur !== me) return; const got = fill(g.list.flatMap(({ r, q, F }) => walls(q, F, r)), works, g.high); g.left = got.left.length; me.hooks.push(...got.hooks); me.sig = ''; };
    for (const g of near) if (g.ask) { g.state = 1; g.ask().then(w => up(g, w)); }
    const asked = near.filter(g => !g.ask).slice(0, 8); if (!asked.length || me.asking) return; me.asking = true; for (const g of asked) g.state = 1;
    inRooms(asked.flatMap(g => g.qs)).then(async works => { for (const g of asked) { const mine = await pictures(works.filter(w => g.qs.includes(w.room))); up(g, mine.map(w => ({ ...sized(w), place: g.place }))); } }).catch(() => { for (const g of asked) g.state = 0; me.rest = performance.now() + 20000; }).finally(() => { me.asking = false; });
  }
  A.update = (on, l) => {
    if (!on || !on.X || (!on.X.wd && !I.shows.size && !(OW.homes && OW.homes.hung(on.X, l).length))) { if (cur) off(); return; } const X = on.X, F = on.ready && on.levels.includes(l) ? floorOf(on, l) : null; if (!F) return;
    const key = [X.wd, l, X.parts.length, X.parts.reduce((s, q) => s + q.polys.length + q.doors.length, 0), F.y.toFixed(1), [...I.shows.values()].filter(s => s.level === l).map(s => s.id + s.works.length).join(), OW.homes ? OW.homes.sig(X, l) : ''].join('|');
    if (!cur || cur.key !== key) { off(); start(on, l, key); } const me = cur; if ((clock += 1) % 2 && me.sig) return; me.moved(); // twice in three tenths of a second is enough
    if (!(me.rest > performance.now())) askRooms(me);
    for (const k of me.hooks) { const p = me.at(k.q.c), x = p[0] - k.x, z = p[1] - k.z; k.d = Math.hypot(x, z); k.sees = k.d < 40 && x * k.nx + z * k.nz > 0 && clear(k, p); }
    const near = me.hooks.filter(k => k.d < (k.sees ? 40 : 16) && !(k.bad > 1)).sort((a, b) => a.d + (a.sees ? 0 : 30) - b.d - (b.sees ? 0 : 30)).slice(0, MOST) /* what you see first, then what is round the corner */, now = new Set(near); for (const k of me.near) if (!now.has(k)) drop(k); me.near = now;
    let close = 0; for (const k of near) { const want = k.k.large && k.sees && k.d < Math.max(2.6, Math.max(k.w, k.h) * 1.5) && close < 3; if (want) close++; if (!k.mesh) show(me, k, false); else if (want && !k.large) show(me, k, true); else if (k.large && k.d > 9 + Math.max(k.w, k.h) * 2) show(me, k, false); }
    const seen = near.filter(k => k.sees && k.d < 24), sig = seen.map(k => k.k.id).join(); if (sig !== me.sig) { me.sig = sig || '-'; const items = seen.map(k => ({ ...geoAt(k.q, k.x + k.nx * 0.1, k.z + k.nz * 0.1, k.F.y + Math.max(0.34, k.y - k.h / 2 - k.fr - 0.16)), icon: 'photo', size: 0.38, title: nameOf(k.k), card: card(me, k) })); if (!me.pins) me.pins = OW.pins.make({ color: '#f6cea0', noGhost: true, noStem: true, labelRange: 7 }); me.pins.set(items); }
  };
})();
