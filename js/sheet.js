/* Open World: the contact sheet.

   What comes in one parcel (the copy of your posts that Instagram hands out, a folder of pictures) can hold hundreds of
   things, and a wall holds a few dozen. So before anything is woven in, all of it is laid out here, small, the newest
   first, and you pick what hangs. A picture is read when it comes into sight and not before; of a film, one picture is
   taken. Nothing leaves the device while you look.

   OW.sheet(z, o) -> an element for the loom (js/weave.js)
     z   what H.readExport gave
     o   { most: how many may hang, store: can files be shown to others from here, by: the name you sign with,
           back(), done(picked, say) -> a promise; picked: { shots, words, hang, vis, by, name } }                       */
(function () {
  'use strict';
  const OW = window.OW, H = OW.help, esc = H.esc;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const PART = { post: ['post', 'posts', 'Posts'], story: ['story', 'stories', 'Stories'], reel: ['reel', 'reels', 'Reels'], film: ['longer video', 'longer videos', 'Longer videos'], photo: ['picture', 'pictures', 'Pictures'] };
  const list = l => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]), n0 = v => v.toLocaleString('en');
  /* what is written under a picture that hangs: its own words, or what it is and when it was made */
  OW.sheetTitle = s => { const t = String(s.text || '').split(/\n/).map(x => x.trim()).find(Boolean) || ''; return H.short(t, 60) || [`${s.clip ? 'Film' : 'Picture'} from a ${(PART[s.part] || PART.photo)[0]}`, H.date(s.at)].filter(Boolean).join(', '); };
  OW.sheet = (z, o) => {
    const shots = z.shots, picked = new Set(), box = el('div', 'one sheet'), dates = shots.map(s => s.at).filter(Boolean).sort(), placed = shots.filter(s => isFinite(s.lat)).length, films = shots.filter(s => s.clip).length, urls = [], seen = new Map(); let part = '', waiting = [], busy = 0, live = true;
    const what = list(Object.entries(z.parts).map(([k, n]) => `${n0(n)} ${PART[k][n === 1 ? 0 : 1]}`));
    box.innerHTML = `<button type="button" class="quiet">All the ways</button><h3>${z.from ? 'From ' + esc(z.from) : 'What is in there'}</h3><p>${esc(what[0].toUpperCase() + what.slice(1))}${dates.length ? `, ${esc(H.date(dates[0]))} to ${esc(H.date(dates[dates.length - 1]))}` : ''}.${placed ? ` ${n0(placed)} of the pictures ${placed === 1 ? 'knows its place on Earth and hangs' : 'know their place on Earth and hang'} there.` : ''}${films ? ' Of a film, one picture hangs.' : ''} Pick what should hang. Nothing leaves this device while you look.</p>` + (z.lost ? `<p class="fine">${n0(z.lost)} pictures are named in the copy and are not in it. If it came in several .zip files, choose them all at once.</p>` : '');
    box.querySelector('.quiet').onclick = () => { end(); o.back(); };
    const end = () => { live = false; waiting = []; if (io) io.disconnect(); for (const u of urls) URL.revokeObjectURL(u); };

    /* which of them to look at */
    const chips = el('div', 'chips'), chip = (id, name, n) => { const b = el('button', 'chip', `${esc(name)} <i>${n0(n)}</i>`); b.type = 'button'; b.setAttribute('aria-pressed', id === part); b.onclick = () => { part = id; for (const c of chips.children) c.setAttribute('aria-pressed', c === b); show(); }; chips.append(b); }, kinds = [...new Set(shots.map(s => s.part))];
    if (kinds.length > 1 || placed) { chip('', 'All', shots.length); for (const k of Object.keys(PART)) if (kinds.length > 1 && kinds.includes(k)) chip(k, PART[k][2], shots.filter(s => s.part === k).length); if (placed && placed < shots.length) chip('placed', 'With a place', placed); if (films && films < shots.length) chip('still', 'Without films', shots.length - films); }
    const fits = s => !part || (part === 'placed' ? isFinite(s.lat) : part === 'still' ? !s.clip : s.part === part);

    /* the sheet itself */
    const grid = el('div', 'shots'), tell = el('p', 'tell'), cells = new Map(); grid.setAttribute('role', 'group'); grid.setAttribute('aria-label', 'The pictures in it');
    const mark = () => { for (const [s, b] of cells) b.setAttribute('aria-checked', picked.has(s)); const n = picked.size; tell.textContent = `${n0(n)} of at most ${n0(o.most)} picked`; go.textContent = n ? `Hang ${n === 1 ? 'this picture' : `these ${n0(n)} pictures`}` : words && words.checked ? 'Weave in the words' : 'Pick something first'; go.disabled = !n && !(words && words.checked); };
    const toggle = s => { if (picked.has(s)) picked.delete(s); else if (picked.size >= o.most) { say(`An exhibition holds ${o.most} pictures. Take one off first`, 'warn'); return; } else picked.add(s); say('', 'none'); mark(); };
    const pump = () => { while (live && busy < 3 && waiting.length) { const s = waiting.shift(), b = cells.get(s); if (!b || seen.has(s)) continue; seen.set(s, true); busy++; (async () => { let blob = await s.get(); if (s.clip) blob = await H.still(blob, 260); else await H.picFits(blob); if (!live) return; const u = URL.createObjectURL(blob), im = el('img'); urls.push(u); im.alt = ''; im.decoding = 'async'; im.onerror = () => { s.shut = true; b.classList.add('shut'); picked.delete(s); mark(); }; im.src = u; b.prepend(im); })().catch(() => { s.shut = true; b.classList.add('shut'); if (picked.delete(s)) mark(); }).finally(() => { busy--; pump(); }); } };
    const io = typeof IntersectionObserver === 'function' ? new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { io.unobserve(e.target); waiting.push(e.target.shot); } pump(); }, { rootMargin: '300px' }) : null;
    const cell = s => { const b = el('button', 'shot'); b.type = 'button'; b.shot = s; b.setAttribute('role', 'checkbox'); b.setAttribute('aria-label', OW.sheetTitle(s) + (isFinite(s.lat) ? ', with a place' : '')); b.title = OW.sheetTitle(s); b.append(el('i')); if (s.clip) b.classList.add('clip'); if (isFinite(s.lat)) b.classList.add('placed'); b.onclick = () => { if (!s.shut) toggle(s); }; cells.set(s, b); if (io) io.observe(b); else waiting.push(s); return b; };
    let upto = 0; const more = el('button', 'quiet', 'Show more'); more.type = 'button'; const PAGE = 240, draw = () => { const l = shots.filter(fits), next = l.slice(upto, upto + PAGE); for (const s of next) grid.append(cells.get(s) || cell(s)); upto += next.length; more.hidden = upto >= l.length; more.textContent = `Show ${n0(Math.min(PAGE, l.length - upto))} more`; mark(); pump(); }, show = () => { grid.replaceChildren(); upto = 0; draw(); }; more.onclick = draw;
    const acts = el('div', 'pair'), quick = (t, fn) => { const b = el('button', 'quiet'); b.type = 'button'; b.textContent = t; b.onclick = () => { fn(); mark(); }; acts.append(b); };
    const first = n => { picked.clear(); for (const s of shots.filter(fits)) { if (picked.size >= n) break; if (!s.shut) picked.add(s); } };
    if (shots.length > 6) quick(`Pick the first ${Math.min(24, o.most, shots.length)}`, () => first(Math.min(24, o.most))); if (o.most > 24 && shots.length > 24) quick(shots.length <= o.most ? 'Pick all' : `Pick the first ${o.most}`, () => first(o.most)); quick('Pick none', () => picked.clear());

    /* how they hang, who sees them, and the words */
    const form = el('div', 'how'), nm = el('input'); nm.type = 'text'; nm.name = 'name'; nm.maxLength = 56; nm.autocomplete = 'off'; nm.value = z.from ? 'From my ' + z.from : H.short(z.name || 'My pictures', 50);
    const row = (t, i) => { const l = el('label', '', `<span>${esc(t)}</span>`); l.append(i); form.append(l); return i; }; row('What the exhibition is called', nm);
    const hang = el('select'); hang.name = 'hang'; for (const [v, t] of (OW.room ? OW.room.HANGS : [['boards', 'on boards in a ring']])) { const op = el('option'); op.value = v; op.textContent = t; op.selected = v === o.hang; hang.append(op); } row('They hang', hang);
    const vis = OW.visField ? OW.visField({ store: o.store, by: o.by, what: 'the pictures' }) : el('div'); form.append(vis);
    let words = null; if (z.items.length) { const l = el('fieldset', '', `<legend>What was written beside them</legend><label><input type="checkbox" name="words"><span><b>Bring the words as well</b>${n0(z.items.length)} of them have some. The words become butterflies and pages, in this browser only.</span></label>`); words = l.querySelector('input'); words.onchange = () => mark(); form.append(l); }
    const note = el('p', 'note'), say = (t, tone) => { note.textContent = t; note.dataset.tone = tone || ''; }, go = el('button', 'act'); note.dataset.tone = 'none'; go.type = 'button';
    go.onclick = async () => { const v = vis.querySelector('input[name=vis]:checked'), by = vis.querySelector('input[name=by]'), sel = { shots: shots.filter(s => picked.has(s)), words: !!(words && words.checked), hang: hang.value, vis: v ? v.value : 'me', by: by ? by.value.trim() : '', name: nm.value.trim() }; box.inert = true; say('Hanging them', 'load'); try { await o.done(sel, t => say(t, 'load')); end(); } catch (e) { box.inert = false; const m = String((e && e.message) || e); say(m.startsWith('say:') ? m.slice(4) : /signed-out/.test(m) ? 'You were signed out meanwhile. Sign in again and try once more' : 'That did not work. Try again in a moment', 'warn'); note.scrollIntoView({ block: 'nearest' }); } };
    box.append(chips, acts, grid, more, tell, form, note, go); if (shots.length <= Math.min(24, o.most)) first(o.most); draw(); return box;
  };
})();
