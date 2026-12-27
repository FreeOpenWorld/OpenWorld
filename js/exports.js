/* Open World: the copy of your own data that the large services hand out, read where it lies.

   Instagram, Facebook and TikTok let no page read your posts, but each must give you a copy of them on request, as one
   .zip file (or several). This file reads such a .zip in the browser: only its list of contents and the few entries
   that are wanted are read, so a copy of several gigabytes costs no more than a small one, and nothing leaves the
   device. Ask the service for the copy in the JSON format; the HTML format is for reading, and is recognised here
   only to say so.

   H.unzip(file)        the entries of a .zip: names, and each one's bytes on request (stored or deflated; zip64 too)
   H.exportItems(json)  what a known export holds, as plain things { title, text, at, lat, lon, link, pics: [names] };
                        null if the shape is not one of them
   H.readExport(file)   a whole .zip: { from, items, pics: [File] }, the pictures being those the posts name

   The shapes were written from the services' own descriptions of their exports and tried on samples made by hand,
   not yet on a copy a service really handed out: where one differs, the entry is skipped and the rest is read. */
(function () {
  'use strict';
  const H = window.OW.help, say = t => { throw new Error('say:' + t); };
  const utf = b => new TextDecoder().decode(b);
  /* Meta writes its exports with every byte of UTF-8 as a letter of its own ("Ã©" for "é"): put the bytes together again */
  const mend = s => { if (typeof s !== 'string' || !/[\u00c2-\u00f4][\u0080-\u00bf]/.test(s)) return s; for (let i = 0; i < s.length; i++) if (s.charCodeAt(i) > 255) return s; try { return new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from(s, c => c.charCodeAt(0))); } catch (e) { return s; } };

  H.unzip = async file => {
    const size = file.size, t0 = Math.max(0, size - 65558), tail = new DataView(await file.slice(t0).arrayBuffer()); let e = -1;
    for (let i = tail.byteLength - 22; i >= 0; i--) if (tail.getUint32(i, true) === 0x06054b50) { e = i; break; } if (e < 0) say('That .zip could not be read: it has no list of contents');
    let n = tail.getUint16(e + 10, true), len = tail.getUint32(e + 12, true), off = tail.getUint32(e + 16, true);
    if ((off === 0xffffffff || n === 0xffff || len === 0xffffffff) && e >= 20 && tail.getUint32(e - 20, true) === 0x07064b50) { const at = Number(tail.getBigUint64(e - 12, true)), z = new DataView(await file.slice(at, at + 56).arrayBuffer()); if (z.getUint32(0, true) !== 0x06064b50) say('That .zip could not be read'); n = Number(z.getBigUint64(32, true)); len = Number(z.getBigUint64(40, true)); off = Number(z.getBigUint64(48, true)); }
    if (len > 80e6 || n > 400000) say('That .zip holds more files than can be listed here');
    const cd = new DataView(await file.slice(off, off + len).arrayBuffer()), bytes = new Uint8Array(cd.buffer), list = []; let p = 0;
    for (let k = 0; k < n && p + 46 <= cd.byteLength; k++) { if (cd.getUint32(p, true) !== 0x02014b50) break; const method = cd.getUint16(p + 10, true), nl = cd.getUint16(p + 28, true), xl = cd.getUint16(p + 30, true), cl = cd.getUint16(p + 32, true); let packed = cd.getUint32(p + 20, true), full = cd.getUint32(p + 24, true), at = cd.getUint32(p + 42, true);
      const name = utf(bytes.subarray(p + 46, p + 46 + nl)); let x = p + 46 + nl; const xe = x + xl;
      while (x + 4 <= xe) { const id = cd.getUint16(x, true), sz = cd.getUint16(x + 2, true); if (id === 1) { let q = x + 4; if (full === 0xffffffff) { full = Number(cd.getBigUint64(q, true)); q += 8; } if (packed === 0xffffffff) { packed = Number(cd.getBigUint64(q, true)); q += 8; } if (at === 0xffffffff) at = Number(cd.getBigUint64(q, true)); } x += 4 + sz; }
      if (!name.endsWith('/')) list.push({ name, method, packed, size: full, at }); p = xe + cl; }
    const blob = async (en, most = 60e6) => { if (en.size > most) say('One file inside the .zip is too large to read here'); const h = new DataView(await file.slice(en.at, en.at + 30).arrayBuffer()); if (h.getUint32(0, true) !== 0x04034b50) say('That .zip could not be read'); const start = en.at + 30 + h.getUint16(26, true) + h.getUint16(28, true), raw = file.slice(start, start + en.packed);
      if (en.method === 0) return raw; if (en.method !== 8 || typeof DecompressionStream === 'undefined') say('This browser cannot unpack that .zip'); return new Response(raw.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob(); };
    return { list, blob, text: async (en, most) => utf(new Uint8Array(await (await blob(en, most)).arrayBuffer())) };
  };

  const isPost = p => p && typeof p === 'object' && (Array.isArray(p.media) || ((p.timestamp || p.creation_timestamp) && (Array.isArray(p.data) || Array.isArray(p.attachments))));
  const meta = p => { const media = Array.isArray(p.media) ? p.media : [], att = (Array.isArray(p.attachments) ? p.attachments : []).flatMap(a => (a && Array.isArray(a.data) ? a.data : [])), said = (Array.isArray(p.data) ? p.data : []).find(d => d && typeof d.post === 'string'), place = (att.find(a => a && a.place) || {}).place, ext = (att.find(a => a && a.external_context) || {}).external_context;
    const pics = [...media, ...att.map(a => a && a.media).filter(Boolean)].filter(m => m && typeof m.uri === 'string'), exif = pics.flatMap(m => ((m.media_metadata || {}).photo_metadata || {}).exif_data || []).find(x => x && isFinite(+x.latitude) && isFinite(+x.longitude) && (+x.latitude || +x.longitude));
    const text = mend(said ? said.post : Array.isArray(p.media) ? p.title || (pics[0] || {}).title || '' : (pics[0] || {}).description || ''), at = +(p.creation_timestamp || p.timestamp || (pics[0] || {}).creation_timestamp) || 0, c = (place || {}).coordinate || exif || {};
    const o = { title: mend((place || {}).name || ''), text: typeof text === 'string' ? text : '', at: at ? new Date(at * 1000).toISOString() : undefined, link: ext && typeof ext.url === 'string' ? ext.url : undefined, pics: pics.map(m => m.uri).filter(u => /\.(jpe?g|png|webp|heic)$/i.test(u)) };
    if (isFinite(+c.latitude) && isFinite(+c.longitude)) { o.lat = +c.latitude; o.lon = +c.longitude; } if (!o.text && !o.title && o.pics.length) o.text = 'A picture'; return o; };
  const deep = (j, key, depth = 0) => { if (!j || typeof j !== 'object' || depth > 5) return null; if (Array.isArray(j[key])) return j[key]; for (const v of Object.values(j)) { const r = Array.isArray(v) ? null : deep(v, key, depth + 1); if (r) return r; } return null; };
  const tiktok = v => { const l = k => v[k] ?? v[k.toLowerCase()], d = String(l('Date') || '').trim(), link = l('Link') || l('VideoLink') || l('Video Link'); return { title: '', text: String(l('Title') || l('Description') || l('Caption') || 'A video on TikTok'), at: /^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(d) ? d.replace(' ', 'T') + 'Z' : d || undefined, link: typeof link === 'string' && /^https?:/.test(link) ? link : undefined, pics: [] }; };
  H.exportItems = j => { try { if (Array.isArray(j) && j.length && j.slice(0, 5).some(isPost)) return { from: 'Instagram or Facebook', items: j.filter(isPost).map(meta).filter(i => i.text || i.title) }; const v = deep(j, 'VideoList'); if (v && v.length && typeof v[0] === 'object') return { from: 'TikTok', items: v.map(tiktok) }; } catch (e) { /* not one of them */ } return null; };

  const WANT = /(?:^|\/)(?:posts_\d+|your_posts(?:__check_ins__photos_and_videos)?_\d+|user_data(?:_tiktok)?)\.json$/i, PIC = /\.(jpe?g|png|webp)$/i, OTHER = /\.(json|geojson|csv|gpx|kml|txt)$/i;
  H.readExport = async (file, { pictures = 24 } = {}) => {
    const z = await H.unzip(file), known = z.list.filter(en => WANT.test(en.name)).sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true })), out = { from: '', items: [], pics: [], name: file.name.replace(/\.zip$/i, '') };
    for (const en of known.slice(0, 12)) { let j; try { j = JSON.parse(await z.text(en, 40e6)); } catch (e) { continue; } const r = H.exportItems(j); if (r) { out.from = out.from || (r.from === 'TikTok' ? 'TikTok' : /instagram/i.test(en.name + file.name) || /(?:^|\/)posts_\d+\.json$/i.test(en.name) ? 'Instagram' : 'Facebook'); out.items.push(...r.items); } }
    if (!out.items.length) { if (z.list.some(en => /(?:^|\/)(?:posts_\d+|your_posts[^/]*)\.html$/i.test(en.name))) say('This copy was made in the HTML format, which is for reading. Ask the service for your copy once more and choose JSON as the format');
      const one = z.list.filter(en => OTHER.test(en.name) && en.size < 20e6 && !/(?:^|\/)(?:__MACOSX|\.)/.test(en.name)).sort((a, b) => b.size - a.size)[0]; if (one) { out.plain = await z.text(one); out.name = one.name.split('/').pop().replace(/\.\w+$/, ''); } }
    /* the pictures the posts name, the newest first, as files: they hang as an exhibition and stay in this browser */
    const byName = new Map(z.list.map(en => [en.name, en])), find = u => byName.get(u) || z.list.find(en => en.name.endsWith('/' + u)), had = new Set(), wantPics = [];
    for (const it of [...out.items].sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')))) for (const u of it.pics || []) { if (wantPics.length >= pictures || had.has(u)) continue; const en = PIC.test(u) && find(u); if (en) { had.add(u); wantPics.push([en, it]); } }
    if (!out.items.length && !out.plain) for (const en of z.list.filter(en => PIC.test(en.name) && !/(?:^|\/)(?:__MACOSX|\.)/.test(en.name)).slice(0, pictures)) wantPics.push([en, { text: en.name.split('/').pop().replace(/\.\w+$/, '') }]);
    for (const [en, it] of wantPics) { try { const b = await z.blob(en, 30e6), ext = en.name.split('.').pop().toLowerCase(); out.pics.push(new File([b], (H.short ? H.short(it.text || it.title || 'picture', 50) : 'picture').replace(/[\\/:*?"<>|\n]+/g, ' ') + '.' + ext, { type: ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg', lastModified: it.at ? Date.parse(it.at) || Date.now() : Date.now() })); } catch (e) { /* that one is left out */ } }
    for (const it of out.items) delete it.pics; out.items = out.items.slice(0, 4000);
    if (!out.items.length && !out.plain && !out.pics.length) say('Nothing was found in that .zip that can stand in the world: no posts in the JSON format, no table, no text and no pictures');
    return out; };
})();
