/* Open World: your profile. A whole page over the world, with room to work in.

   What you wove in   every thing of yours, with the means to change it: its name, who may see it, the name shown beside
                      it, how it is shown, where it stands. A note can be reworded, moved or taken out by itself, and so
                      can each picture of an exhibition. A model's size and facing are numbers here, and sliders in the
                      world, where you can see what they do.
   Letters            what people wrote to you about the things you left, and what you wrote to others (js/talk.js)
   Account            the name you sign with, the welcome, an AI of your own, signing out, leaving for good
   The keeper's desk  for the keeper of Open World alone (js/talk.js)

   Every change is kept the moment you make it, and the line under the thing says whether that worked. Nothing here
   asks "are you sure" in a box of its own: what cannot be undone asks a second time on the button itself.

   The same page also holds what belongs to nobody in particular (js/menu.js): what you can do here, making things
   with words, how to move, about this world. Those are open to anybody; the four above need you to be signed in. The way
   from page to page is the menu, which stands beside the page (js/menu.js).

   OW.profile.open(tab, { id, item })   tab: 'things' | 'letters' | 'account' | 'desk', or one of the world's own:
                                        'can' | 'say' | 'move' | 'about'; id: the switch of a thing of yours, to open
                                        it at; item: one note or picture in it
   OW.profile.close()                                                                                                 */
(function () {
  'use strict';
  const OW = window.OW, me = OW.me, H = OW.help, esc = H.esc, L = OW.layers, cam = OW.cam, $ = s => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const btn = (text, fn, cls = 'act') => { const b = el('button', cls); b.type = 'button'; b.textContent = text; b.onclick = fn; return b; };
  const W = () => OW.weave, T = () => OW.talk, P = (OW.profile = { tab: 'things' }), dlg = () => $('#profile'), main = () => $('#profIn');
  const why = e => { const m = String((e && e.message) || e); return m.startsWith('say:') ? m.slice(4) : /signed-out/.test(m) ? 'You were signed out. Sign in and try once more' : /HTTP 4/.test(m) ? 'That was not taken. It may be too long' : 'That could not be saved. Try again in a moment'; };
  /* a button for what cannot be undone: the first click only asks, on the button itself */
  const sure = (text, yes, fn, cls = 'quiet') => { const b = btn(text, async () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = yes; return; } b.disabled = true; try { await fn(); } catch (e) { b.disabled = false; delete b.dataset.sure; b.textContent = 'That did not work. Try again'; } }, cls); return b; };
  const field = (label, input) => { const l = el('label', ''); l.append(el('span', '', esc(label)), input); return l; };
  const text = (value, max, ph) => { const i = el('input'); i.type = 'text'; i.maxLength = max; i.value = value || ''; i.autocomplete = 'off'; if (ph) i.placeholder = ph; return i; };
  const spot = () => { const p = OW.view.pick(innerWidth / 2, innerHeight / 2), at = p && p.dist < 900 ? p : cam; return { lat: +at.lat.toFixed(6), lon: +at.lon.toFixed(6) }; }; /* where you are looking in the world behind this page */
  const latlon = H.latlon;
  const go = p => { P.close(); OW.see(p); }; /* to a thing of yours: with it in the middle of the picture */

  /* ---------------------------------------------------------------- what you wove in */
  const KIND = { marks: 'Notes left in the world', show: 'An exhibition of pictures', made: 'An installation made from words', fit: 'Furniture', avatar: 'An avatar', sim: 'A simulation', path: 'A path through a life', model: 'A 3D model', file: 'A file from this device', feed: 'A feed or a table on the web' };
  P.KIND = KIND;
  const kindOf = c => (c.s.kind === 'pics' ? 'Pictures from this device' : c.s.kind === 'model' && !c.way ? 'A 3D model from this device' : KIND[c.way.id] || c.way.name);
  const count = c => { const s = c.s; if (s.kind === 'path') return `${(s.items || []).length} stations`; const n = c.way && c.way.write ? (s.items || []).length : c.way && c.way.gather ? (s.items || []).length : s.kind === 'pics' ? (s.pics || []).filter(p => !p.x).length : -1, word = c.way && c.way.write ? 'note' : 'picture'; return n < 0 ? '' : `${n} ${word}${n === 1 ? '' : 's'}`; };
  const facts = c => [kindOf(c), count(c), c.way && c.way.travels && !c.way.model ? c.way.title(c.s.ref) : '', (c.s.home || {}).name && !(c.way && c.way.placed && !c.way.model) ? 'at ' + c.s.home.name : '', c.s.at ? 'since ' + H.date(c.s.at) : ''].filter(Boolean).join(', ');
  const ofFiles = c => (c.s.kind === 'pics' || (c.s.kind === 'model' && !c.shelf)) && W().canShow(), stored = c => !!(c.shelf && OW.files && OW.files.refs(c.s).length); /* could be shown to others from the store; is shown from there */
  const seen = c => (c.shelf ? { all: 'Public', link: 'By link', me: 'Private' }[W().visOf(c.s)] : 'This browser');

  function thing(c, o) {
    const a = el('article', 'thing'), head = el('header'), sw = el('button', 'switch'), title = el('button', 'what'), tag = el('span', 'who'), edit = el('div', 'edit one'), note = el('p', 'note'); a.dataset.id = c.id; note.dataset.tone = 'none'; title.type = 'button';
    sw.type = 'button'; sw.setAttribute('role', 'switch'); sw.innerHTML = '<i class="blaze"></i>'; sw.onclick = e => { e.stopPropagation(); L.toggle(c.id); paint(); };
    const paint = () => { const on = L.running.has(c.id); a.classList.toggle('on', on); sw.setAttribute('aria-checked', on); sw.title = on ? 'Switch it off' : 'Switch it on'; sw.setAttribute('aria-label', (on ? 'Switch off ' : 'Switch on ') + c.s.name); title.innerHTML = `<h3>${esc(c.s.name)}</h3><p class="facts">${esc(facts(c))}</p>`; tag.textContent = seen(c); tag.classList.toggle('pub', !!(c.shelf && c.s.public)); };
    const say = (t, tone) => { note.textContent = t; note.dataset.tone = tone || ''; };
    /* changes are kept one after the other, in the order they were made */
    let line = Promise.resolve(); const save = (patch, done) => (line = line.then(async () => { say('Saving', 'load'); try { const r = await W().change(c.id, patch, t => say(t, 'load')); if (r && r.moved) { /* what is made of files has moved, from this browser to the store or back: it is another thing in the list now */ things({ id: r.moved }); P.counts(); return; } c.s = r; say('Saved'); paint(); if (done) done(); P.counts(); } catch (e) { say(why(e), 'warn'); resync(); } }));
    /* a change that was not kept must not look as if it had been: who may see the thing is shown as the shelf has it */
    const resync = () => { if (!c.shelf) return; const r = edit.querySelector(`input[type=radio][value=${W().visOf(c.s)}]`); if (r) r.checked = true; paint(); };
    const open = v => { a.classList.toggle('open', v); title.setAttribute('aria-expanded', v); if (v && !edit.childElementCount) build(); };
    head.onclick = e => { if (!e.target.closest('.switch')) open(!a.classList.contains('open')); }; title.setAttribute('aria-expanded', 'false');
    head.append(sw, title, tag, el('i', 'fold')); a.append(head, edit);

    function build() {
      const s = c.s, w = c.way, h = s.home || {}, made = s.kind === 'made', model = s.kind === 'model' || made, cols = el('div', 'cols'), left = el('div'), right = el('div'); edit.replaceChildren(cols); cols.append(left, right);
      /* its name */
      { const i = text(s.name, 59); i.onchange = () => { if (i.value.trim()) save({ name: i.value.trim() }); else i.value = c.s.name; }; left.append(field('Its name', i)); }
      /* who may see it */
      if (c.shelf) { const f = el('fieldset'); f.innerHTML = `<legend>Who may see it?</legend><label><input type="radio" name="vis${esc(c.id)}" value="me"><span><b>Private</b>${stored(c) && s.kind !== 'avatar' ? 'Only you, in this browser: its files come back here.' : 'Only you.'}</span></label><label><input type="radio" name="vis${esc(c.id)}" value="link"><span><b>By link</b>Whoever has its link, until you switch back.</span></label><label><input type="radio" name="vis${esc(c.id)}" value="all"><span><b>Public</b>Every visitor, with your name beside it. They can write to you about it.</span></label>`;
        const by = text(s.by || W().byName(), 39), byL = field('Your name beside it', by); byL.className = 'as'; f.append(byL); f.querySelector(`input[value=${W().visOf(s)}]`).checked = true; const send = el('p', 'sendlink'), links = () => { send.replaceChildren(); send.hidden = W().visOf(c.s) !== 'link'; if (!send.hidden) send.append(W().copier(c.s)); }; links(); f.append(send);
        for (const r of f.querySelectorAll('input[type=radio]')) r.onchange = () => { if (s.kind === 'avatar' && r.value !== 'me' && W().visOf(c.s) === 'me') { /* others will see where it lives and when it is out: that is said, and asked, in the panel it was made in */ P.close(); W().rework(c.id, { step: 4, vis: r.value }); return; } save({ public: r.value === 'all', link: r.value === 'link' ? true : undefined, by: by.value.trim() || W().byName() }, links); };
        by.onchange = () => { if (by.value.trim()) save({ by: by.value.trim() }); else by.value = c.s.by || W().byName(); }; right.append(f); }
      else if (ofFiles(c)) { const f = OW.visField({ store: true, by: W().byName(), what: s.kind === 'pics' ? 'its pictures' : 'its files', id: c.id }), by = f.querySelector('input[name=by]'); for (const r of f.querySelectorAll('input[type=radio]')) r.onchange = () => { if (r.value !== 'me') save({ public: r.value === 'all', link: r.value === 'link' ? true : undefined, by: by.value.trim() }); }; right.append(f); }
      else right.append(el('p', 'fine', 'Only you see it, in this browser. To show it to others, put it on the web and weave in its address.'));
      /* how it is shown */
      if (!model && !(w && (w.write || w.gather || w.fit || w.sim || w.path || w.avatar)) && s.kind !== 'pics') { const sel = el('select'), now = c.shelf ? h.form : s.form; for (const [v, t] of W().FORMS) { const op = el('option'); op.value = v; op.textContent = t; op.selected = v === (now || (s.kind === 'pics' ? 'boards' : 'auto')); sel.append(op); } sel.onchange = () => { L.set(c.id, 'form', sel.value); c.s = W().own().find(x => x.id === c.id).s; say('Saved'); }; left.append(field('Shown as', sel)); }
      /* a model: numbers here, sliders where it stands */
      if (model) { const num = (label, key, v, min, max, step, unit) => { const i = el('input'); i.type = 'number'; i.min = min; i.max = max; i.step = step; i.value = v; i.onchange = () => { const x = Math.max(min, Math.min(max, +i.value || 0)); i.value = x; save({ home: { [key]: x } }); }; return field(label + (unit ? ', ' + unit : ''), i); };
        const life = el('select'); for (const [v, t] of OW.model.LIVES) { const op = el('option'); op.value = v; op.textContent = t; op.selected = v === (h.life || 'still'); life.append(op); } life.onchange = () => save({ home: { life: life.value } });
        const row = el('div', 'nums'); row.append(num('Size', 'size', h.size || 1, 0.01, 100, 0.01, 'times'), num('Facing', 'turn', h.turn || 0, 0, 359, 1, 'degrees'), num('Above the ground', 'lift', h.lift || 0, -200, 400, 0.5, 'metres')); left.append(row, field('It', life)); }
      /* where it stands */
      if (isFinite(h.lat) && isFinite(h.lon) && !(w && w.write) && !(w && w.placed && !w.model && !w.made && !w.fit && !w.sim)) { const p = el('div', 'stands'), where = el('p', 'fine'); const tell = () => { const q = c.s.home || {}; where.textContent = `${model || (w && (w.fit || w.sim)) ? 'It stands' : 'Its home is'} ${q.name ? 'in ' + q.name + ', ' : ''}at ${latlon(+q.lat, +q.lon)}.`; }; tell();
        const acts = el('div', 'pair'); if (w && w.fit) acts.append(btn('Move and add furniture', async () => { P.close(); await L.turnOn(c.id); OW.controls.flyTo({ lat: +c.s.home.lat, lon: +c.s.home.lon, agl: 1.7, pitch: -8, then: 'walk', done: () => OW.furnish.edit(c.id) }); })); acts.append(btn('Take me there', () => { if (!L.running.has(c.id)) L.turnOn(c.id); const d = L.byId.get(c.id); if (w && w.sim && d && d.go) { P.close(); OW.go(d.go); return; } go({ lat: +c.s.home.lat, lon: +c.s.home.lon, agl: model ? 30 : 60, pitch: -22 }); if (model && OW.ui) setTimeout(() => OW.ui.panel(c.id), 400); }), btn('Move it to where I am', () => { const form = c.shelf ? (c.s.home || {}).form : c.s.form; let q; try { q = OW.room && OW.room.is(form) ? OW.room.site(form, (c.s.items || c.s.pics || []).length) : { ...spot(), name: OW.here.city || OW.here.country || '' }; } catch (e) { return say(why(e), 'warn'); } /* a gallery looks for open ground, and what hangs on a wall needs one */ save({ home: q }, tell); }, 'quiet'));
        p.append(el('h4', '', 'Where it stands'), where, acts); left.append(p); }
      /* its notes, each by itself */
      if (w && w.write) { const box = el('div', 'items'); edit.append(el('h4', '', 'The notes in it'), box); const items = () => (c.s.items || []).slice();
        const draw = () => { box.replaceChildren(); const l = items(); if (!l.length) box.append(el('p', 'fine', 'No notes yet.'));
          for (const it of l.slice().reverse()) { const r = el('article', 'item'), ta = el('textarea'), link = el('input'); r.dataset.item = it.id; ta.rows = 3; ta.maxLength = 600; ta.value = it.text || ''; link.type = 'url'; link.placeholder = 'https://'; link.value = it.link || ''; link.autocomplete = 'off';
            const put = patch => save({ items: items().map(x => (x.id === it.id ? { ...x, ...patch } : x)) }), meta = el('p', 'fine'), told = () => { const x = items().find(q => q.id === it.id) || it; meta.textContent = `Left on ${H.date(x.at)} at ${latlon(+x.lat, +x.lon)}` + (x.up ? `, ${x.up} m above the ground.` : '.'); }; told();
            ta.onchange = () => { const v = ta.value.trim(); if (v) put({ text: H.short(v, 600) }); else ta.value = it.text || ''; };
            link.onchange = () => { const v = link.value.trim(); if (!v) { const l2 = items().map(x => { if (x.id !== it.id) return x; const { link: gone, ...rest } = x; return rest; }); save({ items: l2 }); } else if (/^https:\/\/\S+$/.test(v)) put({ link: v }); else { link.value = it.link || ''; say('A link starts with https://', 'warn'); } };
            const acts = el('div', 'does'); acts.append(btn('Take me there', () => { if (!L.running.has(c.id)) L.turnOn(c.id); go({ lat: +it.lat, lon: +it.lon, agl: 40 + (+it.up || 0), pitch: -24 }); }, 'quiet'), btn('Move it to where I am', () => { const q = spot(); save({ items: items().map(x => { if (x.id !== it.id) return x; const { up, ...rest } = x; return { ...rest, ...q }; }) }, told); }, 'quiet'), sure('Remove this note', 'Remove it for good', () => save({ items: items().filter(x => x.id !== it.id) }, draw)));
            r.append(field('What it says', ta), field('A link, if you like', link), meta, acts); box.append(r); } };
        draw(); }
      /* the pictures of an exhibition, each by itself */
      if ((w && w.gather) || s.kind === 'pics') { const box = el('div', 'pics'), local = s.kind === 'pics', most = OW.plan ? OW.plan.limit('pictures') : 24; edit.append(el('h4', '', 'The pictures in it'), box);
        const draw = () => { box.replaceChildren(); const l = local ? (c.s.pics || []).map((p, k) => ({ p, k })).filter(x => !x.p.x) : (c.s.items || []).map((p, k) => ({ p, k }));
          for (const { p, k } of l) { const f = el('figure'), im = el('img'), cap = text(local ? p.t : p.title, local ? 60 : 80, 'What it is called'); im.alt = ''; im.loading = 'lazy'; if (local) W().picOf(c.id, k).then(u => { if (u) im.src = u; }); else if (OW.files) OW.files.show(im, p.img); else im.src = p.img; f.dataset.item = local ? c.id + '/' + k : p.id;
            cap.onchange = () => { if (local) save({ pics: c.s.pics.map((x, j) => (j === k ? { ...x, t: cap.value.trim() } : x)) }); else save({ items: c.s.items.map((x, j) => (j === k ? { ...x, title: cap.value.trim() } : x)) }); };
            f.append(im, cap, sure('Take it down', 'Take it down for good', () => (local ? save({ pics: c.s.pics.map((x, j) => (j === k ? { ...x, x: 1 } : x)) }, () => { OW.net.remember('mine:' + c.id + '/' + k, null); draw(); }) : save({ items: c.s.items.filter((x, j) => j !== k) }, draw)))); box.append(f); }
          if (!l.length) box.append(el('p', 'fine', 'No picture hangs in it.')); };
        draw();
        if (local || (stored(c) && W().visOf(c.s) !== 'me')) { const pick = el('label', 'act', 'More pictures from this device'), i = el('input'); i.type = 'file'; i.hidden = true; i.multiple = true; i.accept = 'image/*'; i.onchange = async () => { const xs = [...i.files]; i.value = ''; if (!xs.length) return; pick.inert = true; try { c.s = await W().addPics(c.id, xs, t => say(t, 'load')); say('Saved'); paint(); draw(); P.counts(); } catch (e) { say(why(e), 'warn'); } pick.inert = false; }; pick.append(i); const more = el('div', 'more'); more.append(pick); edit.append(more); }
        if (!local) { const ta = el('textarea'), add = btn('Hang them', async () => { const have = (c.s.items || []).length; if (!ta.value.trim()) return; if (have >= most) return say(OW.plan ? OW.plan.holds('An exhibition', most + ' pictures') : `An exhibition holds ${most} pictures`, 'warn'); say('Looking at the pictures', 'load'); add.disabled = true; try { const got = await W().pictures(ta.value, most - have), ids = new Set((c.s.items || []).map(x => x.id)), fresh = got.items.filter(x => !ids.has(x.id)); if (!fresh.length) say(got.said || 'None of these is a new picture', 'warn'); else { await save({ items: [...(c.s.items || []), ...fresh] }, draw); ta.value = ''; if (got.said) say(got.said, 'warn'); } } catch (e) { say(why(e), 'warn'); } add.disabled = false; }); ta.rows = 3; ta.placeholder = 'https://drive.google.com/file/d/…'; ta.spellcheck = false;
          const more = el('div', 'more'); more.append(field('More pictures: their addresses, one to a line', ta), add); edit.append(more); } }
      /* a model's versions: one design drawn several ways, standing on the one spot */
      if (made) edit.append(el('h4', '', 'Its words'), el('p', '', esc(h.words ? '“' + h.words + '”' : 'It was built from a description.')), btn('Change it with words', () => { P.open('say', { id: c.id }); }));
      /* an avatar: everything about it is changed in the panel in which it was made, beside the world */
      if (s.kind === 'avatar' && OW.avatar && OW.folk) { const p = el('div', 'stands'), acts = el('div', 'pair'), q = () => OW.folk.all.get(c.id), then = async fn => { if (!L.running.has(c.id)) await L.turnOn(c.id); P.close(); if (q()) fn(q()); }; p.append(el('h4', '', 'Its life'), el('p', 'fine', `${q() && q().now ? 'At this moment: ' + esc(OW.folk.now(q()).replace(/\.$/, '').replace(/^./, x => x.toLowerCase())) + '. ' : ''}It lives ${h.name ? 'in ' + esc(h.name) + ', ' : ''}at ${latlon(+h.lat, +h.lon)}.`)); acts.append(btn('Change it', () => { P.close(); W().rework(c.id); }), btn('Its journal', () => show('journal', { id: c.id }), 'quiet'), btn('Walk along', () => then(OW.folk.follow), 'quiet'), btn('Its house', () => then(OW.folk.visit), 'quiet')); p.append(acts); left.append(p); }
      if (s.kind === 'sim' && OW.sim) { const p = el('div', 'one'); edit.append(el('h4', '', 'Its rules'), p); OW.sim.form(p, async plan => { c.s = await W().change(c.id, { home: { made: OW.sim.pack({ ...plan, title: c.s.name }) } }); paint(); say('Saved'); }, { plan: (s.home || {}).made, name: s.name, at: { lat: +(s.home || {}).lat, lon: +(s.home || {}).lon } }); }
      if (s.kind === 'path' && OW.path) { const p = el('div', 'one'); edit.append(el('h4', '', 'Its stations'), btn('Take me to the first', async () => { if (!L.running.has(c.id)) await L.turnOn(c.id); const on = L.running.get(c.id), d = L.byId.get(c.id); P.close(); if (on && on.path) on.path.goTo(0); else if (d && d.go) OW.controls.flyTo({ ...d.go, then: 'walk' }); }), p); OW.path.form(p, async items => { c.s = await W().change(c.id, { items, home: { lat: items[0].lat, lon: items[0].lon, name: H.short(items[0].place || '', 40) } }); paint(); say('Saved'); }, { items: OW.path.clean(s.items), name: s.name, bare: true, keep: 'Keep these stations' }); }
      if (model && !made) { const most = OW.plan ? OW.plan.limit('versions') : 3, box = el('div', 'items'), list = () => ((c.shelf ? (c.s.home || {}).versions : c.s.versions) || []).filter(v => v && typeof v === 'object'), first = () => (c.shelf ? (c.s.home || {}).first : c.s.first) || 'The first version', put = (versions, name, done) => save(c.shelf ? { home: { versions, ...(name ? { first: name } : {}) } } : { versions, ...(name ? { first: name } : {}) }, done);
        edit.append(el('h4', '', 'Its versions'), el('p', 'fine', 'The same design drawn another way. Versions stand on the same spot, one at a time.'), box);
        const draw = () => { box.replaceChildren(); const l = list(), f0 = text(first(), 40); f0.onchange = () => put(list(), f0.value.trim() || 'The first version');
          if (l.length) box.append(field('What the first version is called', f0));
          l.forEach((v, k) => { const r = el('article', 'item'), nm = text(v.n, 40); let from = 'a file kept in this browser'; if (c.shelf) try { from = OW.files && OW.files.is(v.r) ? 'a file in the store' : 'read from ' + new URL(v.r).hostname; } catch (e) { from = 'its address is not sound'; } nm.onchange = () => put(list().map((x, j) => (j === k ? { ...x, n: nm.value.trim() || 'Another version' } : x)));
            r.append(field(`Version ${k + 2}, ${from}`, nm), sure('Take this version out', 'Take it out for good', () => put(list().filter((x, j) => j !== k), null, () => { if (!c.shelf) OW.net.remember('mine:' + c.id + '/v' + v.k, null); draw(); }))); box.append(r); });
          if (l.length + 1 >= most) { box.append(el('p', 'fine', (OW.plan ? OW.plan.holds('A model', most + ' versions') : `A model holds ${most} versions`) + '.')); return; }
          const add = el('div', 'more');
          if (c.shelf) { const i = el('input'), b = btn('Add this version', async () => { say('Fetching it', 'load'); b.disabled = true; try { const ref = W().WAY.model.norm(i.value); OW.model.check(await OW.net.buffer(ref, { keep: 86400, timeout: 60000, max: 40e6, big: 'That model is larger than 40 MB' })); await put([...list(), { n: H.short(W().WAY.model.title(ref), 40), r: ref }], l.length ? null : first(), draw); } catch (e) { const m = String((e && e.message) || e); say(m.startsWith('say:') ? m.slice(4) : 'That file did not arrive. Is its address open to other pages?', 'warn'); } b.disabled = false; }); i.type = 'url'; i.placeholder = 'https://…/version.glb'; i.autocomplete = 'off'; add.append(field('Add a version: the address of its .glb file', i), b);
            if (stored(c) && W().visOf(c.s) !== 'me') { const pick = el('label', 'act', 'Or choose its .glb file'), q = el('input'); q.type = 'file'; q.hidden = true; q.accept = '.glb'; pick.append(q); q.onchange = async () => { const x = q.files[0]; q.value = ''; if (!x) return; say('Bringing it to the store', 'load'); pick.inert = true; try { const buf = await x.arrayBuffer(); OW.model.check(buf); const r = await OW.files.put(buf, 'g'); await put([...list(), { n: H.short(x.name.replace(/\.\w+$/, ''), 40), r }], l.length ? null : first(), draw); } catch (e) { say(why(e), 'warn'); } pick.inert = false; }; add.append(pick); } }
          else { const pick = el('label', 'act'), i = el('input'); i.type = 'file'; i.hidden = true; i.accept = '.glb'; pick.append('Add a version: choose its .glb file', i); i.onchange = async () => { const x = i.files[0]; if (!x) return; say('Reading it', 'load'); try { if (x.size > 40e6) throw new Error('say:That file is larger than 40 MB'); const buf = await x.arrayBuffer(), k = Math.max(0, ...list().map(v => v.k | 0)) + 1; OW.model.check(buf); OW.net.remember('mine:' + c.id + '/v' + k, buf); await put([...list(), { n: H.short(x.name.replace(/\.\w+$/, ''), 40), k }], l.length ? null : first(), draw); } catch (e) { const m = String((e && e.message) || e); say(m.startsWith('say:') ? m.slice(4) : 'That file could not be read as a model', 'warn'); } }; add.append(pick); }
          box.append(add); };
        draw(); }
      /* the end of it */
      const foot = el('div', 'foot'); foot.append(note, sure(model ? 'Take this model out of the world' : w && w.write ? 'Take out all these notes' : 'Take it out of the world', 'Yes, take it out for good', async () => { say('Taking it out', 'load'); if (await W().forget(c.id)) { a.remove(); P.counts(); if (!main().querySelector('.thing')) things(); } else throw new Error('stays'); })); edit.append(foot);
    }
    paint(); if (o && o.id === c.id) { open(true); setTimeout(() => { const t = o.item ? edit.querySelector(`[data-item="${CSS.escape(String(o.item))}"]`) : null; (t || a).scrollIntoView({ block: t ? 'center' : 'start' }); const f = t && t.querySelector('textarea, input'); if (f) f.focus({ preventScroll: true }); }, 60); }
    return a;
  }
  let wanted = null; /* the thing this page was asked to open, while the shelf it lies on is still being read */
  function things(o) {
    const box = el('div', 'things'), l = W().own(), top = el('div', 'one'), shelf = W().reading(); wanted = o && shelf === 'asked' && !l.some(c => c.id === o.id) ? o : null; top.innerHTML = `<h2>What you wove in</h2>${l.length || shelf !== 'read' ? '' : '<p class="lead">Nothing yet.</p>'}`;
    if (shelf === 'asked' || shelf === 'silent') { const n = el('p', 'note', shelf === 'asked' ? 'Reading what is yours' : 'Your things cannot be read just now. They are safe.'); n.dataset.tone = shelf === 'asked' ? 'load' : 'warn'; top.append(n); }
    const acts = el('div', 'pair'); if (shelf === 'silent') acts.append(btn('Ask again', () => W().readShelf())); acts.append(btn('Weave something in', () => { P.close(); W().loom(); })); top.append(acts); box.append(top);
    for (const c of l) box.append(thing(c, o)); main().replaceChildren(box);
  }
  /* the shelf has answered, or will not: the page of your things is written afresh. If you have one of them open, only what is missing is added */
  P.arrived = () => { if (!dlg().open) return; P.counts(); if (!P.up()) return; if (P.tab === 'say' && OW.menu && OW.menu.paint) OW.menu.paint(); const box = main().querySelector('.things'); if (P.tab !== 'things' || !signed() || !box) return; if (!box.querySelector('.thing.open')) return things(wanted);
    const n = box.firstElementChild.querySelector('.note'); if (n && W().reading() === 'read') n.remove(); for (const c of W().own()) if (!box.querySelector(`.thing[data-id="${CSS.escape(c.id)}"]`)) box.append(thing(c)); }; /* what came in meanwhile stands below it, and nothing you are writing is lost */

  /* ---------------------------------------------------------------- your account */
  function account() {
    const u = me.user, box = el('div', 'one account'), keeper = T() && T().keeper, by = text(W().byName(), 39), note = el('p', 'note'), say = (t, tone) => { note.textContent = t; note.dataset.tone = tone || ''; }; note.dataset.tone = 'none';
    box.innerHTML = `<h2>Account</h2><p class="lead">Signed in with Google as ${esc(u.name)}${keeper ? ', the keeper of Open World' : ''}.</p>`;
    by.onchange = () => { W().signAs(by.value); by.value = W().byName(); say('From now on this name is used. What you left before keeps its name'); };
    const sec = (title, ...nodes) => { const s = el('section'); s.append(el('h3', '', esc(title)), ...nodes); box.append(s); return s; };
    sec('The name you sign with', field('Beside what you leave for others, and under your letters', by), note);
    sec('An AI of your own', el('p', '', OW.ai && OW.ai.ready() ? `Connected. ${esc(OW.menu.aiLine())}` : 'A free model on your own OpenRouter account. It builds what you describe and answers questions.'), (() => { const d = el('div', 'pair'), on = OW.ai && OW.ai.ready(); d.append(on ? btn('Disconnect', async () => { const box = await OW.menu.unplug(d); d.previousSibling.textContent = 'Not connected.'; d.replaceChildren(btn('Make it with words', () => show('say'))); if (box) box.scrollIntoView({ block: 'nearest' }); }, 'quiet') : btn('Connect', () => show('say'))); return d; })());
    if (OW.plus && OW.plus.on) sec(OW.plan.name, ...OW.plus.part());
    sec('What this browser remembers', el('p', '', `Which things you have seen (${OW.seen.size().toLocaleString('en')}), so that you are shown new ones.`), (() => { const b = btn('Forget what I have seen', () => { OW.seen.clear(); b.textContent = 'Forgotten'; b.disabled = true; }, 'quiet'); return b; })());
    sec('On a touch screen', el('p', '', 'The stick that moves you stands at the lower left, the two arrows at the right.'), (() => { const left = () => document.body.classList.contains('lefty'), b = btn('', () => { const v = !left(); document.body.classList.toggle('lefty', v); try { if (v) localStorage.setItem('openworld.hand', 'left'); else localStorage.removeItem('openworld.hand'); } catch (e) { /* then for this visit only */ } name(); }, 'quiet'), name = () => { b.textContent = left() ? 'Put the stick back on the left' : 'Put the stick on the right'; }; name(); return b; })());
    sec('What is kept about you', el('p', '', `What you add and your letters, in the European Union, on Google’s Firebase. <a href="${esc(H.privacy())}" target="_blank" rel="noopener noreferrer">In full</a>`));
    const out = el('p', 'note'); out.dataset.tone = 'none';
    sec('Leaving', el('p', '', 'Save a copy first if you might come back.'), btn('Save a copy', () => P.open('save'), 'quiet'), (() => { const d = el('div', 'pair'); d.append(btn('Sign out', () => me.signOut().then(() => P.close(), e => { out.textContent = me.why(e); out.dataset.tone = 'warn'; })), sure('Delete my account and everything in it', 'Yes, delete it all. This cannot be undone', async () => { out.textContent = 'Deleting'; out.dataset.tone = 'load'; try { await W().erase(); P.close(); } catch (e) { const c = String((e && (e.code || e.message)) || e); out.textContent = /^say:/.test(c) ? 'Nothing is deleted. ' + c.slice(4) : e && e.first ? 'Nothing is deleted. ' + (/popup-blocked/.test(c) ? 'Your browser held back Google’s window. Allow pop-ups for this page and press again' : /mismatch/.test(c) ? 'Another account was chosen in Google’s window. Press again and choose this one' : /popup/.test(c) ? 'Google asks once more who you are, and that window was closed. Press again if you are sure' : 'Google did not answer. Try again in a moment') : /popup|recent-login/.test(c) ? 'What you added is gone. For the account itself Google wants you to sign out, sign in and press this again' : 'That did not go through, and your account is still here. Press again in a moment'; out.dataset.tone = 'warn'; throw e; } })); return d; })(), out);
    main().replaceChildren(box);
  }

  /* ---------------------------------------------------------------- the page itself
     One page for everything that is not the world. It has no way of its own to the other pages: that is the menu (js/menu.js), which stands
     beside it on a large screen and comes up over it on a phone, the same list at the same spot as over the map. The pages of
     your own need you to be signed in; the pages about this world are open to anybody. */
  const OWN = ['things', 'letters', 'account', 'desk'], WORLD = ['find', 'woven', 'journal', 'can', 'say', 'move', 'about', 'save', 'report', 'support', ...(OW.selling ? ['plus'] : [])], signed = () => !!(me && me.user);
  /* is a page open? (the menu alone is not one) */
  P.up = () => { const d = dlg(); return !!d && d.open && d.dataset.at === 'page'; };
  /* the figures beside the entries have changed, or somebody has come or gone */
  P.counts = () => { if (dlg().open && OW.menu && OW.menu.draw) OW.menu.draw(); };
  function show(tab, o) { let t = tab || P.tab; if (OWN.includes(t) && !signed()) t = 'can'; if (t === 'desk' && !(T() && T().keeper)) t = 'things'; if (!OWN.includes(t) && !WORLD.includes(t)) t = signed() ? 'things' : 'can'; P.tab = t; P.arg = o || null; P.counts(); const m = main(), far = OW.menu || {}; m.scrollTop = 0; m.dataset.tab = t;
    if (t === 'letters') T().lettersIn(m); else if (t === 'desk') T().deskIn(m); else if (t === 'account') account(); else if (t === 'things') things(o); else if (far[t]) far[t](m, o); }
  P.open = (tab, o) => { if (OWN.includes(tab) && !signed()) return W().enter(() => P.open(tab, o)); const d = dlg(), M = OW.menu; for (const q of document.querySelectorAll('dialog[open]')) if (q !== d) q.close(); if (OW.ui) OW.ui.sheet(false); const was = P.up(); d.dataset.at = 'page'; delete d.dataset.index; if (!was && M && M.slide) M.slide(); if (!d.open) d.showModal(); show(tab || P.tab, o); if (M && M.told) M.told();
    { const h = main().querySelector('h2'); d.setAttribute('aria-label', h ? h.textContent : 'Menu'); }
    /* whoever chose from the list with the keys goes on in the list, where it still stands; for everybody else the keys now scroll the page */
    const e = document.activeElement; if (!was || matchMedia('(max-width: 820px)').matches || !(e && e.closest('#index') && e !== $('#index') && OW.ui && OW.ui.keys())) main().focus({ preventScroll: true }); };
  P.close = () => { const d = dlg(); if (d.open) d.close(); if (OW.view) OW.view.canvas.focus({ preventScroll: true }); };
  /* which page stands open, for this tab to remember while nobody looks at it (js/awake.js), and the way back to it. One's own pages wait until it is known who is here */
  const few = o => (o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v === 'number' || (typeof v === 'string' && v.length < 200))) : null);
  OW.awake.page = () => (P.up() ? { tab: P.tab, arg: few(P.tab === 'journal' && OW.journal && OW.journal.where ? OW.journal.where() : P.tab === 'find' && OW.find ? OW.find.last() : P.arg) } : null);
  P.again = async w => { if (!w || typeof w.tab !== 'string') return; const own = OWN.includes(w.tab) || w.tab === 'journal'; if (own && me) await Promise.race([me.ready, new Promise(r => setTimeout(r, 6000))]); if (document.querySelector('dialog[open]') || (OWN.includes(w.tab) && !signed())) return; P.open(w.tab, few(w.arg) || undefined); };
  { const b = $('#profBack'); if (b) b.onclick = P.close; }
  let last = null; if (me) me.watch(u => { const now = u ? u.uid : null, changed = last !== now; if (last && changed) { main().replaceChildren(); const n = $('#index'); if (n) n.replaceChildren(); } last = now; if (!dlg().open) return; if (!P.up()) P.counts(); else if (!u && OWN.includes(P.tab)) P.close(); else if (changed) show(P.tab); else P.counts(); }); /* whoever signs out leaves the pages that were theirs, and nothing of theirs stays written in them for the next */
})();
