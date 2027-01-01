/* Open World: the copy of your own data that the large services hand out, read where it lies.

   Instagram, Facebook, TikTok and LinkedIn let no page read your posts, but each must give you a copy of them on
   request, as one .zip file or several. This file reads such a copy in the browser, as the .zip it came in (all its parts at once, if
   there are several) or as the folder it was unpacked into. Of a .zip only the list of contents and the few entries that
   are wanted are read, so a copy of several gigabytes costs no more than a small one, and nothing leaves the device. Ask
   the service for the copy in the JSON format; the HTML format is for reading, and is recognised here only to say so.

   What is looked at: your posts, stories, reels and longer videos, and the pictures and films they name; of LinkedIn's
   tables the few named in LINKED below, and no other. What is never opened, whatever else the copy holds: messages, what
   you archived or deleted, comments, what you saved, lists of people. (Facebook puts every story into "archived" by itself
   when its day is over: that one list, archived_stories.json, is read as Instagram's stories.json is.) Where a copy is of no kind known here and holds
   several tables, none of them is opened either, because the largest is as likely as not somebody's letters: whoever
   brought it is asked to choose the one they mean.

   H.unzip(file)         the entries of a .zip: names, and each one's bytes on request (stored or deflated; zip64 too)
   H.parcel(files)       one or more .zip files, or the files of a folder, as one: { name, list: [{ name, size, blob() }] }
   H.dropped(event)      the files of what was dropped onto the page, folders opened up, as H.parcel takes them
   H.exportItems(json)   what one file of a known export holds, as plain things { id, title, text, at, lat, lon, link,
                         place, shots: [{ u, clip, at, text, lat, lon }] }; null if the shape is not one of them
   H.readExport(parcel)  a whole copy: { from, name, items (what has words), shots (every picture and film, each with
                         what is known of it and get() for its bytes), parts: { post: n, story: n ... }, lost, plain }
                         of LinkedIn also path: the jobs, schools and unpaid work, each { id, kind, title, what, place,
                         from, to, text }, oldest first (js/path.js makes a path of them), and praise: what others
                         wrote about you and you let stand
   H.lifeOf(parcel, whole)  the schools, jobs and towns on a Facebook profile, in the form of LinkedIn's path; with whole also
                         who (the name on it) and city (where that person lives now), for an avatar (js/traits.js)
   H.table(text)         a table with commas (CSV) as a list of things, by the names in its first line
   H.still(blob, max)    one picture out of a film

   The shapes of Instagram were read off a real copy of December 2026. It lists the posts twice: posts_1.json, short, and
   posts.json, a long form of labels and values that alone knows the place and the hashtags; the two are joined here by
   the pictures they name. LinkedIn's tables were read off a real copy of August 2026, Facebook's profile and stories off one of
   December 2026; those a copy need not hold (Volunteering, Projects, Publications), Facebook's posts and those of TikTok are
   still written from the services' own descriptions and tried on samples made by hand: where one differs, the entry is
   skipped and the rest is read. */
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
  /* ---- the two ways to hand over a copy, the same wherever one is asked for ----
     The .zip as it came, or the folder it was unpacked to. A touch on a .zip opens it like a folder on many phones, and so does a double click on some computers: then
     the files inside are chosen, all of them at once, and that does as well, for H.parcel takes a .zip, a folder or a heap of files. take(files, whether it is a folder) */
  H.HINT = 'If your device opens the .zip like a folder, choose all the files inside it. That works just as well.';
  H.picker = (take, { zip = 'Choose the .zip or file', folder = 'Choose a folder', accept = '.zip,.json,.csv,.js', say } = {}) => { const pair = document.createElement('div'); pair.className = 'pair'; for (const dir of 'webkitdirectory' in HTMLInputElement.prototype ? [false, true] : [false]) { const l = document.createElement('label'), i = document.createElement('input'); l.className = 'act'; l.textContent = dir ? folder : zip; i.type = 'file'; i.hidden = true; i.multiple = true; if (dir) { i.webkitdirectory = true; i.dataset.folder = ''; } else i.accept = accept; i.onchange = () => { const xs = [...i.files]; i.value = ''; if (xs.length) take(xs, dir); }; l.append(i); pair.append(l); } const g = OW.drive && OW.drive.button(take, { say }); if (g) pair.append(g); /* or out of one's own Google Drive (js/drive.js) */ return pair; };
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

  /* ---------------------------------------------------------------- LinkedIn: a heap of tables */
  H.table = t => { const rows = []; let row = [], cell = '', q = false; t = String(t).replace(/^\uFEFF/, ''); for (let i = 0; i < t.length; i++) { const c = t[i]; if (q) { if (c === '"') { if (t[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; } else if (c === '"') q = true; else if (c === ',') { row.push(cell); cell = ''; } else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; } else if (c !== '\r') cell += c; } if (cell || row.length) { row.push(cell); rows.push(row); } const head = (rows.shift() || []).map(h => h.trim()); return rows.filter(r => r.some(Boolean)).map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] || '').trim()]))); };
  /* the only tables that are opened. A name can carry the number of the account: Shares_12345.csv */
  const LINKED = { Shares: 'post', Positions: 'job', Education: 'school', Volunteering: 'help', Certifications: 'mark', Honors: 'mark', Publications: 'mark', Projects: 'mark', Recommendations_Received: 'praise' }, TELLING = /(?:^|\/)(?:Shares|Positions|Education|Connections|Profile|Skills|Invitations|Registration|messages)(?:_\d+)?\.csv$/i;
  H.month = s => month(s); H.told = s => told(s); /* for js/traits.js */
  const linkedOf = n => { const m = /(?:^|\/)([A-Za-z_]+?)(?:_\d+)?\.csv$/.exec(n); return m && Object.prototype.hasOwnProperty.call(LINKED, m[1]) ? m[1] : null; };
  const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'], month = s => { const m = /^(?:([A-Za-z]{3})[a-z]*\.? )?(\d{4})$/.exec(String(s || '').trim()), k = m && m[1] ? MONTHS.indexOf(m[1].toLowerCase()) : -1; return m ? m[2] + (k >= 0 ? '-' + String(k + 1).padStart(2, '0') : '') : ''; }; /* 'Jun 2025' -> 2025-06, '2018' -> 2018 */
  const lines = s => String(s || '').replace(/"\r?\n"/g, '\n').replace(/\s{2,}(?=[-•*–]\s)/g, '\n').replace(/[ \t]{3,}/g, '\n').replace(/\n{3,}/g, '\n\n').trim(); /* a new line in a post is written with a stray quotation mark on either side, and one in a description as a few blanks */
  /* what somebody wrote about a job or a school comes out of the table without any line breaks: each has become two or three
     blanks, and a list has only its first mark left on a line of its own. Read off a real copy: put them back */
  const told = s => lines(s).replace(/[ \t]{2,}/g, '\n').split('\n').flatMap(l => (/^[-•*–]\s/.test(l) ? l.split(/\s+(?=[-•*–]\s+[\p{Lu}\p{N}])/u) : [l])).map(l => l.trim()).filter((l, i, a) => l || (i && a[i - 1])).join('\n').trim();
  const usDay = s => { const m = /^(\d\d)\/(\d\d)\/(\d\d), (\d\d):(\d\d) (AM|PM)/.exec(s || ''); return m ? new Date(Date.UTC(2000 + +m[3], +m[1] - 1, +m[2], (+m[4] % 12) + (m[6] === 'PM' ? 12 : 0), +m[5])).toISOString() : undefined; };
  async function linkedIn(parcel) {
    const out = { from: 'LinkedIn', name: parcel.name, items: [], shots: [], parts: {}, lost: 0, path: [], praise: [] }, marks = [], id = s => 'x' + Math.round((window.OW.weave ? window.OW.weave.hash : plainHash)(s) * 1e9).toString(36), web = u => (/^https?:\/\//.test(u || '') ? u : undefined), day = s => (/^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(s || '') ? s.replace(' ', 'T') + 'Z' : undefined), n = k => { out.parts[k] = (out.parts[k] || 0) + 1; };
    for (const en of parcel.list) { const what = linkedOf(en.name); if (!what) continue; let rows; try { rows = H.table(await (await en.blob(20e6)).text()); } catch (e) { continue; }
      for (const r of rows.slice(0, 2000)) {
        if (what === 'Shares') { const text = lines(r.ShareCommentary), link = web(r.ShareLink); if (text || r.SharedUrl) { out.items.push({ id: id((r.ShareLink || '') + r.Date), text: text || r.SharedUrl, at: day(r.Date), link: web(r.SharedUrl) || link }); n('post'); } }
        else if (what === 'Positions' || what === 'Volunteering') { const at = r['Company Name'] || r.Organization || ''; if (at || r.Title || r.Role) { out.path.push({ id: id(what + at + (r.Title || r.Role) + r['Started On']), kind: LINKED[what], title: at || r.Title || r.Role, what: at ? r.Title || r.Role || '' : '', place: r.Location || '', from: month(r['Started On']), to: month(r['Finished On']), text: told(r.Description) }); n(LINKED[what]); } }
        else if (what === 'Education') { if (r['School Name']) { out.path.push({ id: id(what + r['School Name'] + r['Start Date']), kind: 'school', title: r['School Name'], what: r['Degree Name'] || '', place: '', from: month(r['Start Date']), to: month(r['End Date']), text: [r.Notes, r.Activities].map(told).filter(Boolean).join('\n') }); n('school'); } }
        else if (what === 'Recommendations_Received') { if (r.Status === 'VISIBLE' && r.Text) { out.praise.push({ id: id(what + r['First Name'] + r['Last Name'] + r['Creation Date']), title: [r['First Name'], r['Last Name']].filter(Boolean).join(' '), text: lines(r.Text) + ([r['Job Title'], r.Company].some(Boolean) ? '\n\n' + [r['Job Title'], r.Company].filter(Boolean).join(', ') : ''), at: usDay(r['Creation Date']), doc: true }); n('praise'); } }
        else { const t = r.Title || r.Name, on = month(r['Issued On'] || r['Published On'] || r['Started On']); if (t) { marks.push({ t: t + (r.Authority || r.Publisher ? ', ' + (r.Authority || r.Publisher) : ''), on }); n('mark'); } } } }
    /* what was earned stands with the job or school of that time: the one begun last before it */
    out.path.sort((a, b) => (a.from || '0').localeCompare(b.from || '0')); const over = (p, d) => p.from && p.from <= d && (!p.to || p.to.slice(0, d.length) >= d.slice(0, p.to.length));
    for (const m of marks.sort((a, b) => a.on.localeCompare(b.on))) { if (!m.on) continue; const p = out.path.filter(x => over(x, m.on)).pop() || out.path.filter(x => x.from && x.from <= m.on).pop(); if (p) (p.marks ||= []).push(m); }
    for (const p of out.path) if (p.marks) { p.text = [p.text, 'In that time: ' + p.marks.map(m => m.t).join('; ') + '.'].filter(Boolean).join('\n'); delete p.marks; }
    out.items.sort((a, b) => String(b.at || '').localeCompare(String(a.at || ''))); if (!out.path.length && !out.items.length && !out.praise.length) say('No posts, jobs or schools in that copy'); return out; }

  /* ---------------------------------------------------------------- the schools, jobs and towns on somebody's Facebook profile, for a path (js/path.js)
     The file they stand in also holds addresses, numbers and a birthday. It is opened only when a path or an avatar is asked for, and nothing but these lists is looked at (for an avatar the name too) */
  H.mend = mend;
  H.lifeOf = async (parcel, whole) => {
    const en = parcel.list.find(e => /(?:^|\/)profile_information\/profile_information\.json$/i.test(e.name)); if (!en) return null; let v; try { const j = JSON.parse(await (await en.blob(5e6)).text()); v = j.profile_v2 || j.profile; } catch (e) { return null; } if (!v || typeof v !== 'object') return null;
    const out = { from: 'Facebook', name: parcel.name, items: [], shots: [], praise: [], parts: {}, path: [] }, list = x => (Array.isArray(x) ? x.filter(q => q && typeof q === 'object') : []), say1 = x => mend(typeof x === 'string' ? x : '').trim(), on = t => { const d = iso(t); return !d ? '' : d.slice(5, 10) === '01-01' ? d.slice(0, 4) : d.slice(0, 7); }, had = new Set(), put = (kind, title, what, place, from, to, text = '') => { const k = `${kind}|${title}|${what}|${from}`; if (!title || had.has(k)) return; had.add(k); out.path.push({ id: 'f' + Math.round(plainHash(k) * 1e9).toString(36), kind, title, what, place, from, to, text }); out.parts[kind] = (out.parts[kind] || 0) + 1; };
    for (const x of list(v.education_experiences)) put('school', say1(x.name), [say1(x.degree), ...(Array.isArray(x.concentrations) ? x.concentrations.map(say1) : [])].filter(Boolean).join(', '), say1(x.location), on(x.start_timestamp), on(x.end_timestamp));
    for (const x of list(v.work_experiences)) put('job', say1(x.employer), say1(x.title), say1(x.location), on(x.start_timestamp), on(x.end_timestamp), told(say1(x.description)));
    const lived = list(v.places_lived).map(x => [say1(x.place), on(x.start_timestamp)]); for (const x of [v.hometown, v.current_city]) if (x && typeof x === 'object' && say1(x.name) && !lived.some(l => l[0] === say1(x.name))) lived.push([say1(x.name), '']); for (const [t, from] of lived) put('home', t && `Home in ${t.split(',')[0]}`, '', t, from, '');
    if (whole) { out.who = say1((v.name && typeof v.name === 'object' ? v.name : {}).full_name); out.city = say1((v.current_city && typeof v.current_city === 'object' ? v.current_city : {}).name); }
    out.path.sort((a, b) => (a.from || a.to || '9').localeCompare(b.from || b.to || '9')); return out.path.length || out.who ? out : null; };

  /* ---------------------------------------------------------------- a whole copy */
  const KNOWN = [[/(?:^|\/)(?:your_)?posts(?:__check_ins__photos_and_videos)?(?:_\d+)?\.json$/i, 'post'], [/(?:^|\/)(?:archived_)?stories\.json$/i, 'story'], [/(?:^|\/)reels\.json$/i, 'reel'], [/(?:^|\/)igtv_videos\.json$/i, 'film'], [/(?:^|\/)your_(?:uncategorized_)?(?:photos|videos)\.json$/i, 'photo'], [/(?:^|\/)user_data(?:_tiktok)?\.json$/i, 'post']];
  const SHUT = /(?:^|\/)(?:__MACOSX|\.[^/]*|messages|inbox|message_requests|e2ee[^/]*|(?!archived_stories\.json$)[^/]*archived[^/]*|[^/]*deleted[^/]*|drafts?|comments(?:_and_reactions|_\d+)?|reactions_\d+|likes|saved[^/]*|story_interactions|ads[^/]*|ad_targeting|personal_information|connections|friends[^/]*|logged_information|security[^/]*|preferences|payments|contacts|invitations|logins|receipts[^/]*|registration|inferences[^/]*|[^/]*messages|[^/]*phone ?numbers|email ?addresses|verifications?|job applic[^/]*|saved ?jobs?[^/]*|job ?seeker[^/]*)(?:\/|\.(?:json|csv|tsv|txt|html?|xml)$|$)/i, TABLE = /\.(json|geojson|csv|gpx|kml|txt)$/i;
  H.shutAway = name => SHUT.test(name); /* for the tests: is this a part of a copy that is never opened? */
  H.readExport = async parcel => {
    if (parcel instanceof Blob) parcel = await H.parcel([parcel]);
    if (new Set(parcel.list.filter(en => TELLING.test(en.name)).map(en => en.name.replace(/^.*\//, '').replace(/(?:_\d+)?\.csv$/i, ''))).size > 1) return linkedIn(parcel);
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
    out.all = all; /* the same once more with place and hashtags: js/traits.js draws an avatar from them */ if (all.length) return out;
    /* no copy of a known kind: pictures lying in a folder, or one table or text */
    if (parcel.list.some(en => /(?:^|\/)(?:posts_\d+|your_posts[^/]*|stories)\.html$/i.test(en.name))) say('This copy is in the HTML format. Ask for it once more, as JSON');
    const loose = parcel.list.filter(en => (PIC.test(en.name) || FILM.test(en.name)) && !SHUT.test(en.name)).sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true })), tables = parcel.list.filter(en => TABLE.test(en.name) && en.size < 20e6 && !SHUT.test(en.name)), one = tables.length === 1 ? tables[0] : null;
    for (const en of loose.slice(0, 3000)) out.shots.push({ id: 's' + out.shots.length, part: 'photo', clip: FILM.test(en.name), at: en.at ? new Date(en.at).toISOString() : undefined, text: en.name.split('/').pop().replace(/\.\w+$/, '').replace(/[_-]+/g, ' '), place: '', own: true, size: en.size, get: () => (FILM.test(en.name) ? en.blob(400e6, true) : en.blob(60e6)) });
    if (out.shots.length) out.parts.photo = out.shots.length; else if (one) { out.plain = await (await one.blob(20e6)).text(); out.name = one.name.split('/').pop().replace(/\.\w+$/, ''); }
    if (!out.shots.length && tables.length > 1) say(`There are ${tables.length} tables and texts in there (${tables.slice(0, 4).map(en => en.name.split('/').pop()).join(', ')}${tables.length > 4 ? ' and more' : ''}). Choose the one you mean by itself`);
    if (!out.shots.length && !out.plain) say('Nothing in there can stand in the world: no posts as JSON, no pictures, no table, no text');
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
