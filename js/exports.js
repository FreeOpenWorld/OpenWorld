/* Open World: the copy of your own data that the large services hand out, read where it lies.

   Instagram, Facebook and TikTok let no page read your posts, but each must give you a copy of them on request, as one
   .zip file or several. This file reads such a copy in the browser, as the .zip it came in (all its parts at once, if
   there are several) or as the folder it was unpacked into. Of a .zip only the list of contents and the few entries that
   are wanted are read, so a copy of several gigabytes costs no more than a small one, and nothing leaves the device. Ask
   the service for the copy in the JSON format; the HTML format is for reading, and is recognised here only to say so.

   What is looked at: your posts, stories, reels and longer videos, and the pictures and films they name. What is never
   opened, whatever else the copy holds: messages, what you archived or deleted, comments, what you saved, lists of people.

   H.unzip(file)         the entries of a .zip: names, and each one's bytes on request (stored or deflated; zip64 too)
   H.parcel(files)       one or more .zip files, or the files of a folder, as one: { name, list: [{ name, size, blob() }] }
   H.dropped(event)      the files of what was dropped onto the page, folders opened up, as H.parcel takes them
   H.exportItems(json)   what one file of a known export holds, as plain things { id, title, text, at, lat, lon, link,
                         place, shots: [{ u, clip, at, text, lat, lon }] }; null if the shape is not one of them
   H.readExport(parcel)  a whole copy: { from, name, items (what has words), shots (every picture and film, each with
                         what is known of it and get() for its bytes), parts: { post: n, story: n ... }, lost, plain }
   H.still(blob, max)    one picture out of a film

   The shapes of Instagram were read off a real copy of December 2026. It lists the posts twice: posts_1.json, short, and
   posts.json, a long form of labels and values that alone knows the place and the hashtags; the two are joined here by
   the pictures they name. Those of Facebook and TikTok are still written from the services' own descriptions and tried on
   samples made by hand: where one differs, the entry is skipped and the rest is read. */
(function () {
  'use strict';
  const H = window.OW.help, say = t => { throw new Error('say:' + t); };
  const utf = b => new TextDecoder().decode(b);
  /* Meta writes its exports with every byte of UTF-8 as a letter of its own ("Ã©" for "é"): put the bytes together again */
  const mend = s => { if (typeof s !== 'string' || !/[\u00c2-\u00f4][\u0080-\u00bf]/.test(s)) return s; for (let i = 0; i < s.length; i++) if (s.charCodeAt(i) > 255) return s; try { return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(s, c => c.charCodeAt(0))); } catch (e) { return s; } };

  /* ---------------------------------------------------------------- the parcel: a .zip, several, or a folder */
  H.unzip = async file => {
    const size = file.size, t0 = Math.max(0, size - 65558), tail = new DataView(await file.slice(t0).arrayBuffer()); let e = -1;
    for (let i = tail.byteLength - 22; i >= 0; i--) if (tail.getUint32(i, true) === 0x06054b50) { e = i; break; } if (e < 0) say('That .zip could not be read: it has no list of contents. Did it arrive whole?');
    let n = tail.getUint16(e + 10, true), len = tail.getUint32(e + 12, true), off = tail.getUint32(e + 16, true);
    if ((off === 0xffffffff || n === 0xffff || len === 0xffffffff) && e >= 20 && tail.getUint32(e - 20, true) === 0x07064b50) { const at = Number(tail.getBigUint64(e - 12, true)), z = new DataView(await file.slice(at, at + 56).arrayBuffer()); if (z.getUint32(0, true) !== 0x06064b50) say('That .zip could not be read'); n = Number(z.getBigUint64(32, true)); len = Number(z.getBigUint64(40, true)); off = Number(z.getBigUint64(48, true)); }
    if (len > 80e6 || n > 400000) say('That .zip holds more files than can be listed here');
    const cd = new DataView(await file.slice(off, off + len).arrayBuffer()), bytes = new Uint8Array(cd.buffer), list = []; let p = 0;
    for (let k = 0; k < n && p + 46 <= cd.byteLength; k++) { if (cd.getUint32(p, true) !== 0x02014b50) break; const method = cd.getUint16(p + 10, true), nl = cd.getUint16(p + 28, true), xl = cd.getUint16(p + 30, true), cl = cd.getUint16(p + 32, true); let packed = cd.getUint32(p + 20, true), full = cd.getUint32(p + 24, true), at = cd.getUint32(p + 42, true);
      const name = utf(bytes.subarray(p + 46, p + 46 + nl)); let x = p + 46 + nl; const xe = x + xl;
      while (x + 4 <= xe) { const id = cd.getUint16(x, true), sz = cd.getUint16(x + 2, true); if (id === 1) { let q = x + 4; if (full === 0xffffffff) { full = Number(cd.getBigUint64(q, true)); q += 8; } if (packed === 0xffffffff) { packed = Number(cd.getBigUint64(q, true)); q += 8; } if (at === 0xffffffff) at = Number(cd.getBigUint64(q, true)); } x += 4 + sz; }
      if (!name.endsWith('/')) list.push({ name, method, packed, size: full, at }); p = xe + cl; }
    /* sliced: only a window onto the file is wanted (a film, of which the browser reads what it needs), so its size does not matter if it lies there unpacked */
    const blob = async (en, most = 60e6, sliced = false) => { if (en.size > most && !(sliced && en.method === 0)) say('One file inside the .zip is too large to read here'); const h = new DataView(await file.slice(en.at, en.at + 30).arrayBuffer()); if (h.getUint32(0, true) !== 0x04034b50) say('That .zip could not be read'); const start = en.at + 30 + h.getUint16(26, true) + h.getUint16(28, true), raw = file.slice(start, start + en.packed);
      if (en.method === 0) return raw; if (en.method !== 8 || typeof DecompressionStream === 'undefined') say('This browser cannot unpack that .zip'); return new Response(raw.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob(); };
    return { list, blob, text: async (en, most) => utf(new Uint8Array(await (await blob(en, most)).arrayBuffer())) };
  };
  /* a world that Minecraft hands out on a phone or a console is a .zip by another name */
  H.zipped = n => /\.(zip|mcworld|mctemplate)$/i.test(n || '');
  /* files: File objects as a form or a drop gives them, or { file, path } where the path is known apart */
  H.parcel = async files => {
    const all = [...files].map(f => (f && f.file ? f : { file: f, path: f.webkitRelativePath || f.name })), zips = all.filter(f => H.zipped(f.file.name)), list = [];
    if (zips.length) for (const { file } of zips) { const z = await H.unzip(file); for (const en of z.list) list.push({ name: en.name.replace(/\\/g, '/'), size: en.size, blob: (most, sliced) => z.blob(en, most, sliced) }); } /* a service may cut a large copy into several .zip files, and the posts in one name pictures that lie in another */
    else for (const { file, path } of all) list.push({ name: path.replace(/\\/g, '/'), size: file.size, at: file.lastModified, blob: async (most = 60e6, sliced = false) => { if (file.size > most && !sliced) say('One file in that folder is too large to read here'); return file; } });
    return { name: zips.length ? zips[0].file.name.replace(/\.(zip|mcworld|mctemplate)$/i, '') : (all[0] ? all[0].path.split('/')[0].replace(/\.\w{1,5}$/, '') : ''), list };
  };
  /* a folder that is dropped onto the page comes as one entry that has to be walked through */
  H.dropped = async e => {
    const dt = e.dataTransfer, items = dt ? [...(dt.items || [])] : [], ents = items.map(i => (i.webkitGetAsEntry ? i.webkitGetAsEntry() : null)).filter(Boolean); if (!ents.some(x => x.isDirectory)) return { files: dt ? [...dt.files] : [], folder: false };
    const out = [], walk = async (en, path) => { if (out.length > 60000) return; if (en.isFile) { const file = await new Promise((yes, no) => en.file(yes, no)).catch(() => null); if (file) out.push({ file, path: path + en.name }); return; } const rd = en.createReader(); for (;;) { const l = await new Promise((yes, no) => rd.readEntries(yes, no)).catch(() => []); if (!l.length) break; for (const x of l) await walk(x, path + en.name + '/'); } };
    for (const x of ents) await walk(x, ''); return { files: out, folder: true };
  };

  /* ---------------------------------------------------------------- what the files of an export say */
  const FILM = /\.(mp4|mov|webm|m4v)$/i, PIC = /\.(jpe?g|png|webp|gif|avif|heic)$/i, num = v => (v === '' || v === null || v === undefined || !isFinite(+v) ? NaN : +v);
  const isMedia = m => !!m && typeof m === 'object' && typeof m.uri === 'string' && !/^[a-z]+:/i.test(m.uri) && (PIC.test(m.uri) || FILM.test(m.uri));
  const iso = t => { const n = num(t); return n > 0 ? new Date((n > 1e11 ? n : n * 1000)).toISOString() : undefined; };
  const spotOf = m => { for (const v of Object.values((m && m.media_metadata) || {})) for (const x of (v && Array.isArray(v.exif_data) ? v.exif_data : [])) { const la = num(x && x.latitude), lo = num(x && x.longitude); if (isFinite(la) && isFinite(lo) && (la || lo) && Math.abs(la) <= 90 && Math.abs(lo) <= 180) return { lat: la, lon: lo }; } return null; };
  const shot = (m, text) => { const g = spotOf(m), own = mend(m.title || m.description || ''); return { u: m.uri, clip: FILM.test(m.uri), at: iso(m.creation_timestamp), text: own || text || '', ...(g || {}) }; };
  const thing = o => { const s = o.shots[0], g = isFinite(o.lat) ? o : o.shots.find(x => isFinite(x.lat)); if (g && !isFinite(o.lat)) { o.lat = g.lat; o.lon = g.lon; } o.at = o.at || (s && s.at); o.id = 'x' + Math.round((window.OW.weave ? window.OW.weave.hash : plainHash)((s ? s.u : '') + '|' + (o.at || '') + '|' + o.text.slice(0, 60)) * 1e9).toString(36); if (!o.text && !o.title && s) { o.text = s.clip ? 'A film' : 'A picture'; o.bare = true; } return o; };
  const plainHash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h ^ (h >>> 15)) >>> 0) / 4294967296; };
  /* a post of Instagram (short form) or Facebook */
  const isPost = p => !!p && typeof p === 'object' && !Array.isArray(p.label_values) && ((Array.isArray(p.media) && p.media.some(isMedia)) || ((p.timestamp || p.creation_timestamp) && (Array.isArray(p.data) || Array.isArray(p.attachments))));
  const post = p => {
    const media = Array.isArray(p.media) ? p.media : [], att = (Array.isArray(p.attachments) ? p.attachments : []).flatMap(a => (a && Array.isArray(a.data) ? a.data : [])), said = (Array.isArray(p.data) ? p.data : []).find(d => d && typeof d.post === 'string'), place = (att.find(a => a && a.place) || {}).place, ext = (att.find(a => a && a.external_context) || {}).external_context;
    const l = [...media, ...att.map(a => a && a.media)].filter(isMedia), text = mend(said ? said.post : p.title && Array.isArray(p.media) ? p.title : (l[0] || {}).title || (l[0] || {}).description || '') || '', c = (place || {}).coordinate || {}, la = num(c.latitude), lo = num(c.longitude), o = { title: mend((place || {}).name || ''), text, at: iso(p.creation_timestamp || p.timestamp), link: ext && /^https?:/.test(ext.url || '') ? ext.url : undefined, place: mend((place || {}).name || ''), shots: l.map(m => shot(m, text)) };
    if (isFinite(la) && isFinite(lo) && (la || lo)) { o.lat = la; o.lon = lo; } return thing(o); };
  /* the long form: a list of labels and values, some of them holding further lists. Only what is needed is looked up by its label */
  const isLabels = p => !!p && typeof p === 'object' && Array.isArray(p.label_values);
  const labels = p => {
    const l = p.label_values.filter(x => x && typeof x === 'object'), one = k => { const v = l.find(x => x.label === k); return v ? v.value ?? '' : ''; }, inner = k => ((l.find(x => x.title === k && Array.isArray(x.dict)) || {}).dict || []).map(d => (d && Array.isArray(d.dict) ? d.dict : [])), name = d => mend(String((d.find(x => x && x.label === 'Name') || {}).value || '')).trim();
    if (one('Draft') === 'True' || one('Published') === 'False') return null; /* never shown to anybody: not ours to bring out */
    /* a post of several pictures names them in a list of its own, and apart from it a cover, which is the first of them once more under another name */
    const media = [], seen = new Set(), dig = (v, d) => { if (!v || typeof v !== 'object' || d > 9) return; if (isMedia(v)) { if (!seen.has(v.uri)) { seen.add(v.uri); media.push(v); } return; } for (const x of Array.isArray(v) ? v : Object.values(v)) dig(x, d + 1); }; dig(inner('Media'), 0); if (!media.length) dig([p.media, l], 0);
    const text = mend(String(one('Caption') || one('Title') || (media[0] || {}).title || '')), place = inner('Place').map(name).find(Boolean) || '', la = num(one('Latitude')), lo = num(one('Longitude')), o = { title: '', text, at: iso(p.timestamp), place, tags: inner('Hashtags').map(name).filter(Boolean), shots: media.map(m => shot(m, text)) };
    if (isFinite(la) && isFinite(lo) && (la || lo) && Math.abs(la) <= 90 && Math.abs(lo) <= 180) { o.lat = la; o.lon = lo; } return o.shots.length || o.text ? thing(o) : null; };
  const deep = (j, key, depth = 0) => { if (!j || typeof j !== 'object' || depth > 5) return null; if (Array.isArray(j[key])) return j[key]; for (const v of Object.values(j)) { const r = Array.isArray(v) ? null : deep(v, key, depth + 1); if (r) return r; } return null; };
  const tiktok = v => { const l = k => v[k] ?? v[k.toLowerCase()], d = String(l('Date') || '').trim(), link = l('Link') || l('VideoLink') || l('Video Link'); return { title: '', text: String(l('Title') || l('Description') || l('Caption') || 'A video on TikTok'), at: /^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(d) ? d.replace(' ', 'T') + 'Z' : d || undefined, link: typeof link === 'string' && /^https?:/.test(link) ? link : undefined, shots: [] }; };
  H.exportItems = j => { try {
    const list = Array.isArray(j) ? j : null;
    if (list && list.length && list.slice(0, 5).some(isLabels)) return { from: 'Instagram or Facebook', items: list.filter(isLabels).map(labels).filter(Boolean) };
    if (list && list.length && list.slice(0, 5).some(isPost)) return { from: 'Instagram or Facebook', items: list.filter(isPost).map(post) };
    const v = deep(j, 'VideoList'); if (v && v.length && typeof v[0] === 'object') return { from: 'TikTok', items: v.map(tiktok) };
    /* stories, reels, longer videos, loose photos: one list under a name of its own, of pictures or of small posts */
    const own = j && !list && typeof j === 'object' ? Object.values(j).find(x => Array.isArray(x) && x.slice(0, 5).some(y => isMedia(y) || isPost(y))) : list && list.slice(0, 5).some(isMedia) ? list : null;
    if (own) return { from: 'Instagram or Facebook', items: own.map(x => (isMedia(x) ? post({ media: [x] }) : isPost(x) ? post(x) : null)).filter(Boolean) };
  } catch (e) { /* not one of them */ } return null; };

  /* ---------------------------------------------------------------- a whole copy */
  const KNOWN = [[/(?:^|\/)(?:your_)?posts(?:__check_ins__photos_and_videos)?(?:_\d+)?\.json$/i, 'post'], [/(?:^|\/)stories\.json$/i, 'story'], [/(?:^|\/)reels\.json$/i, 'reel'], [/(?:^|\/)igtv_videos\.json$/i, 'film'], [/(?:^|\/)your_(?:uncategorized_)?(?:photos|videos)\.json$/i, 'photo'], [/(?:^|\/)user_data(?:_tiktok)?\.json$/i, 'post']];
  const SHUT = /(?:^|\/)(?:__MACOSX|\.[^/]*|messages|inbox|message_requests|e2ee[^/]*|[^/]*archived[^/]*|[^/]*deleted[^/]*|drafts?|comments(?:_and_reactions)?|likes|saved[^/]*|story_interactions|ads[^/]*|personal_information|connections|friends[^/]*|logged_information|security[^/]*|preferences|payments|contacts)(?:\/|\.json$|$)/i, TABLE = /\.(json|geojson|csv|gpx|kml|txt)$/i;
  H.shutAway = name => SHUT.test(name); /* for the tests: is this a part of a copy that is never opened? */
  H.readExport = async parcel => {
    if (parcel instanceof Blob) parcel = await H.parcel([parcel]);
    const byName = new Map(parcel.list.map(en => [en.name, en])), out = { from: '', name: parcel.name, items: [], shots: [], parts: {}, lost: 0 }, known = [];
    for (const en of parcel.list) { if (SHUT.test(en.name)) continue; const k = KNOWN.find(q => q[0].test(en.name)); if (k) known.push([en, k[1]]); }
    known.sort((a, b) => a[0].name.localeCompare(b[0].name, 'en', { numeric: true })); const all = [], at = new Map(); /* at: which thing names this picture already */
    for (const [en, part] of known.slice(0, 40)) {
      let j; try { j = JSON.parse(await (await en.blob(60e6)).text()); } catch (e) { continue; } const r = H.exportItems(j); if (!r) continue;
      out.from = out.from || (r.from === 'TikTok' ? 'TikTok' : /instagram/i.test(en.name + parcel.name) || /(?:^|\/)(?:posts(?:_\d+)?|stories|reels|igtv_videos)\.json$/i.test(en.name) ? 'Instagram' : 'Facebook');
      const root = en.name.replace(/(?:your_instagram_activity|your_facebook_activity|content|posts)\/.*$/, '').replace(/[^/]*\.json$/, '');
      for (const it of r.items) { const twin = it.shots.map(s => at.get(s.u)).find(Boolean); it.part = part; it.root = root;
        if (twin) { /* the same post in the other form: each knows something the other does not */ for (const k of ['place', 'link', 'tags']) if (!twin[k] && it[k]) twin[k] = it[k]; if (!isFinite(twin.lat) && isFinite(it.lat)) { twin.lat = it.lat; twin.lon = it.lon; } if (twin.bare && !it.bare) { twin.text = it.text; twin.bare = false; } continue; }
        for (const s of it.shots) at.set(s.u, it); all.push(it); } }
    all.sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')));
    const NAMES = { post: 0, story: 0, reel: 0, film: 0, photo: 0 }, find = (u, root) => byName.get(root + u) || byName.get(u) || parcel.list.find(en => en.name.endsWith('/' + u)), had = new Set();
    for (const it of all) { NAMES[it.part]++;
      for (const s of it.shots) { if (had.has(s.u) || SHUT.test(s.u)) continue; had.add(s.u); const en = find(s.u, it.root); if (!en) { out.lost++; continue; }
        const g = isFinite(s.lat) ? s : isFinite(it.lat) ? it : null; out.shots.push({ id: 's' + out.shots.length, part: it.part, clip: s.clip, at: s.at || it.at, text: s.text || (it.bare ? '' : it.text), place: it.place || '', ...(g ? { lat: g.lat, lon: g.lon } : {}), size: en.size, get: () => (s.clip ? en.blob(400e6, true) : en.blob(30e6)) }); }
      if (!it.bare && (it.text || it.title)) out.items.push({ id: it.id, title: it.title && it.title !== it.place ? it.title : '', text: it.text || it.title, at: it.at, link: it.link, ...(isFinite(it.lat) ? { lat: it.lat, lon: it.lon } : {}) }); }
    out.items = out.items.slice(0, 4000); for (const k in NAMES) if (NAMES[k]) out.parts[k] = NAMES[k];
    if (all.length) return out;
    /* no copy of a known kind: pictures lying in a folder, or one table or text */
    if (parcel.list.some(en => /(?:^|\/)(?:posts_\d+|your_posts[^/]*|stories)\.html$/i.test(en.name))) say('This copy was made in the HTML format, which is for reading. Ask the service for your copy once more and choose JSON as the format');
    const loose = parcel.list.filter(en => (PIC.test(en.name) || FILM.test(en.name)) && !SHUT.test(en.name)).sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true })), one = parcel.list.filter(en => TABLE.test(en.name) && en.size < 20e6 && !SHUT.test(en.name)).sort((a, b) => b.size - a.size)[0];
    for (const en of loose.slice(0, 3000)) out.shots.push({ id: 's' + out.shots.length, part: 'photo', clip: FILM.test(en.name), at: en.at ? new Date(en.at).toISOString() : undefined, text: en.name.split('/').pop().replace(/\.\w+$/, '').replace(/[_-]+/g, ' '), place: '', own: true, size: en.size, get: () => (FILM.test(en.name) ? en.blob(400e6, true) : en.blob(60e6)) });
    if (out.shots.length) out.parts.photo = out.shots.length; else if (one) { out.plain = await (await one.blob(20e6)).text(); out.name = one.name.split('/').pop().replace(/\.\w+$/, ''); }
    if (!out.shots.length && !out.plain) say('Nothing was found in there that can stand in the world: no posts in the JSON format, no pictures, no table and no text');
    return out; };

  /* ---------------------------------------------------------------- one picture out of a film: a fifth of the way in, where most have begun */
  H.still = (blob, max = 1600) => new Promise((yes, no) => {
    const v = document.createElement('video'), u = URL.createObjectURL(blob.type ? blob : new Blob([blob], { type: 'video/mp4' })); let done = false;
    const end = (f, x) => { if (done) return; done = true; clearTimeout(t); v.onerror = v.onseeked = v.onloadeddata = null; v.removeAttribute('src'); try { v.load(); } catch (e) { /* nothing to let go of */ } URL.revokeObjectURL(u); f(x); }, t = setTimeout(() => end(no, new Error('slow')), 20000);
    v.muted = true; v.playsInline = true; v.preload = 'auto'; v.onerror = () => end(no, new Error('no film'));
    v.onloadeddata = () => { const d = isFinite(v.duration) ? v.duration : 0; v.currentTime = Math.min(1.5, d * 0.2) || 0.01; };
    v.onseeked = () => { const w = v.videoWidth, h = v.videoHeight; if (!w || !h) return end(no, new Error('no picture')); const k = Math.min(1, max / Math.max(w, h)), c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k)); try { c.getContext('2d').drawImage(v, 0, 0, c.width, c.height); } catch (e) { return end(no, e); } c.toBlob(b => (b ? end(yes, b) : end(no, new Error('no picture'))), 'image/jpeg', 0.86); };
    v.src = u; });
})();
