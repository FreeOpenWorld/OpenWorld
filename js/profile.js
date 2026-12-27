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
   with words, how to move, about this world. Those are open to anybody; the four above need you to be signed in.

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
  const why = e => { const m = String((e && e.message) || e); return m.startsWith('say:') ? m.slice(4) : /signed-out/.test(m) ? 'You were signed out meanwhile. Sign in again and try once more' : /HTTP 4/.test(m) ? 'That was not taken. It may be too long, or not yours to change' : 'That could not be saved. Try again in a moment'; };
  /* a button for what cannot be undone: the first click only asks, on the button itself */
  const sure = (text, yes, fn, cls = 'quiet') => { const b = btn(text, async () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = yes; return; } b.disabled = true; try { await fn(); } catch (e) { b.disabled = false; delete b.dataset.sure; b.textContent = 'That did not work. Try again'; } }, cls); return b; };
  const field = (label, input) => { const l = el('label', ''); l.append(el('span', '', esc(label)), input); return l; };
  const text = (value, max, ph) => { const i = el('input'); i.type = 'text'; i.maxLength = max; i.value = value || ''; i.autocomplete = 'off'; if (ph) i.placeholder = ph; return i; };
  const spot = () => { const p = OW.view.pick(innerWidth / 2, innerHeight / 2), at = p && p.dist < 900 ? p : cam; return { lat: +at.lat.toFixed(6), lon: +at.lon.toFixed(6) }; }; /* where you are looking in the world behind this page */
  const latlon = (a, b) => `${Math.abs(a).toFixed(4)}° ${a < 0 ? 'S' : 'N'}, ${Math.abs(b).toFixed(4)}° ${b < 0 ? 'W' : 'E'}`;
  const go = p => { P.close(); OW.see(p); }; /* to a thing of yours: with it in the middle of the picture */

  /* ---------------------------------------------------------------- what you wove in */
  const KIND = { marks: 'Notes left in the world', show: 'An exhibition of pictures', made: 'An installation made from words', fit: 'Furniture', avatar: 'A figure that lives at an address', model: 'A 3D model', file: 'A file from this device', feed: 'A feed or a table on the web' };
  const kindOf = c => (c.s.kind === 'pics' ? 'Pictures from this device' : c.s.kind === 'model' && !c.way ? 'A 3D model from this device' : KIND[c.way.id] || c.way.name);
  const count = c => { const s = c.s, n = c.way && c.way.write ? (s.items || []).length : c.way && c.way.gather ? (s.items || []).length : s.kind === 'pics' ? (s.pics || []).filter(p => !p.x).length : -1, word = c.way && c.way.write ? 'note' : 'picture'; return n < 0 ? '' : `${n} ${word}${n === 1 ? '' : 's'}`; };
  const facts = c => [kindOf(c), count(c), c.way && c.way.travels && !c.way.model ? c.way.title(c.s.ref) : '', (c.s.home || {}).name && !(c.way && c.way.placed && !c.way.model) ? 'at ' + c.s.home.name : '', c.s.at ? 'since ' + H.date(c.s.at) : ''].filter(Boolean).join(' · ');
  const seen = c => (c.shelf ? { all: 'Public', link: 'By link', me: 'Private' }[W().visOf(c.s)] : 'This browser');

  function thing(c, o) {
    const a = el('article', 'thing'), head = el('header'), sw = el('button', 'switch'), title = el('button', 'what'), tag = el('span', 'who'), edit = el('div', 'edit one'), note = el('p', 'note'); a.dataset.id = c.id; note.dataset.tone = 'none'; title.type = 'button';
    sw.type = 'button'; sw.setAttribute('role', 'switch'); sw.innerHTML = '<i class="blaze"></i>'; sw.onclick = e => { e.stopPropagation(); L.toggle(c.id); paint(); };
    const paint = () => { const on = L.running.has(c.id); a.classList.toggle('on', on); sw.setAttribute('aria-checked', on); sw.title = on ? 'It is switched on in the world. Click to switch it off' : 'Switch it on in the world'; sw.setAttribute('aria-label', (on ? 'Switch off ' : 'Switch on ') + c.s.name); title.innerHTML = `<h3>${esc(c.s.name)}</h3><p class="facts">${esc(facts(c))}</p>`; tag.textContent = seen(c); tag.classList.toggle('pub', !!(c.shelf && c.s.public)); };
    const say = (t, tone) => { note.textContent = t; note.dataset.tone = tone || ''; };
    /* changes are kept one after the other, in the order they were made */
    let line = Promise.resolve(); const save = (patch, done) => (line = line.then(async () => { say('Saving', 'load'); try { c.s = await W().change(c.id, patch); say('Saved'); paint(); if (done) done(); P.counts(); } catch (e) { say(why(e), 'warn'); resync(); } }));
    /* a change that was not kept must not look as if it had been: who may see the thing is shown as the shelf has it */
    const resync = () => { if (!c.shelf) return; const r = edit.querySelector(`input[type=radio][value=${W().visOf(c.s)}]`); if (r) r.checked = true; paint(); };
    const open = v => { a.classList.toggle('open', v); title.setAttribute('aria-expanded', v); if (v && !edit.childElementCount) build(); };
    head.onclick = e => { if (!e.target.closest('.switch')) open(!a.classList.contains('open')); }; title.setAttribute('aria-expanded', 'false');
    head.append(sw, title, tag, el('i', 'fold')); a.append(head, edit);

    function build() {
      const s = c.s, w = c.way, h = s.home || {}, made = s.kind === 'made', model = s.kind === 'model' || s.kind === 'avatar' || made, cols = el('div', 'cols'), left = el('div'), right = el('div'); edit.replaceChildren(cols); cols.append(left, right);
      /* its name */
      { const i = text(s.name, 59); i.onchange = () => { if (i.value.trim()) save({ name: i.value.trim() }); else i.value = c.s.name; }; left.append(field('Its name', i)); }
      /* who may see it */
      if (c.shelf) { const f = el('fieldset'); f.innerHTML = `<legend>Who may see it?</legend><label><input type="radio" name="vis${esc(c.id)}" value="me"><span><b>Private</b>Only you, on any device you sign in on.</span></label><label><input type="radio" name="vis${esc(c.id)}" value="link"><span><b>By link</b>Whoever you send its link to, without signing in. It is listed nowhere. Switch back to Private and the link shows nothing any more.</span></label><label><input type="radio" name="vis${esc(c.id)}" value="all"><span><b>Public</b>Every visitor finds it in the world, with your name beside it. Others can write to you about it.</span></label>`;
        const by = text(s.by || W().byName(), 39), byL = field('Your name beside it', by); byL.className = 'as'; f.append(byL); f.querySelector(`input[value=${W().visOf(s)}]`).checked = true; const send = el('p', 'sendlink'), links = () => { send.replaceChildren(); send.hidden = W().visOf(c.s) !== 'link'; if (!send.hidden) send.append(W().copier(c.s)); }; links(); f.append(send);
        for (const r of f.querySelectorAll('input[type=radio]')) r.onchange = () => save({ public: r.value === 'all', link: r.value === 'link' ? true : undefined, by: by.value.trim() || W().byName() }, links);
        by.onchange = () => { if (by.value.trim()) save({ by: by.value.trim() }); else by.value = c.s.by || W().byName(); }; right.append(f); }
      else right.append(el('p', 'fine', 'It is kept in this browser only and sent nowhere, so nobody else sees it. To show it to others, put it on the web and weave in its address.'));
      /* how it is shown */
      if (!model && !(w && (w.write || w.gather || w.fit)) && s.kind !== 'pics') { const sel = el('select'), now = c.shelf ? h.form : s.form; for (const [v, t] of W().FORMS) { const op = el('option'); op.value = v; op.textContent = t; op.selected = v === (now || (s.kind === 'pics' ? 'boards' : 'auto')); sel.append(op); } sel.onchange = () => { L.set(c.id, 'form', sel.value); c.s = W().own().find(x => x.id === c.id).s; say('Saved'); }; left.append(field('Shown as', sel)); }
      /* a model: numbers here, sliders where it stands */
      if (model) { const num = (label, key, v, min, max, step, unit) => { const i = el('input'); i.type = 'number'; i.min = min; i.max = max; i.step = step; i.value = v; i.onchange = () => { const x = Math.max(min, Math.min(max, +i.value || 0)); i.value = x; save({ home: { [key]: x } }); }; return field(label + (unit ? ', ' + unit : ''), i); };
        const life = el('select'); for (const [v, t] of OW.model.LIVES) { const op = el('option'); op.value = v; op.textContent = t; op.selected = v === (h.life || 'still'); life.append(op); } life.onchange = () => save({ home: { life: life.value } });
        const row = el('div', 'nums'); row.append(num('Size', 'size', h.size || 1, 0.01, 100, 0.01, 'times'), num('Facing', 'turn', h.turn || 0, 0, 359, 1, 'degrees'), num('Above the ground', 'lift', h.lift || 0, -5, 400, 0.5, 'metres')); left.append(row, field('It', life)); }
      /* where it stands */
      if (isFinite(h.lat) && isFinite(h.lon) && !(w && w.write) && !(w && w.placed && !w.model && !w.made && !w.fit && !w.avatar)) { const p = el('div', 'stands'), where = el('p', 'fine'); const tell = () => { const q = c.s.home || {}; where.textContent = `${model || (w && w.fit) ? 'It stands' : 'Its home is'} ${q.name ? 'in ' + q.name + ', ' : ''}at ${latlon(+q.lat, +q.lon)}.` + (model || (w && (w.fit || w.gather)) ? '' : ' What has no place of its own stands or hatches there.'); }; tell();
        const acts = el('div', 'pair'); if (w && w.fit) acts.append(btn('Move and add furniture', async () => { P.close(); await L.turnOn(c.id); OW.controls.flyTo({ lat: +c.s.home.lat, lon: +c.s.home.lon, agl: 1.7, pitch: -8, then: 'walk', done: () => OW.furnish.edit(c.id) }); })); acts.append(btn('Take me there', () => { if (!L.running.has(c.id)) L.turnOn(c.id); go({ lat: +c.s.home.lat, lon: +c.s.home.lon, agl: model ? 30 : 60, pitch: -22 }); if (model && OW.ui) setTimeout(() => OW.ui.panel(c.id), 400); }), btn('Move it to where I am in the world', () => { const form = c.shelf ? (c.s.home || {}).form : c.s.form; let q; try { q = OW.room && OW.room.is(form) ? OW.room.site(form, (c.s.items || c.s.pics || []).length) : { ...spot(), name: OW.here.city || OW.here.country || '' }; } catch (e) { return say(why(e), 'warn'); } /* a gallery looks for open ground, and what hangs on a wall needs one */ save({ home: q }, tell); }, 'quiet'));
        p.append(el('h4', '', 'Where it stands'), where, acts); left.append(p); }
      /* its notes, each by itself */
      if (w && w.write) { const box = el('div', 'items'); edit.append(el('h4', '', 'The notes in it'), box); const items = () => (c.s.items || []).slice();
        const draw = () => { box.replaceChildren(); const l = items(); if (!l.length) box.append(el('p', 'fine', 'No note is left in it. Leave one from the world: Weave something in, A note, left right here.'));
          for (const it of l.slice().reverse()) { const r = el('article', 'item'), ta = el('textarea'), link = el('input'); r.dataset.item = it.id; ta.rows = 3; ta.maxLength = 600; ta.value = it.text || ''; link.type = 'url'; link.placeholder = 'https://'; link.value = it.link || ''; link.autocomplete = 'off';
            const put = patch => save({ items: items().map(x => (x.id === it.id ? { ...x, ...patch } : x)) }), meta = el('p', 'fine'), told = () => { const x = items().find(q => q.id === it.id) || it; meta.textContent = `Left on ${H.date(x.at)} at ${latlon(+x.lat, +x.lon)}` + (x.up ? `, ${x.up} m above the ground.` : '.'); }; told();
            ta.onchange = () => { const v = ta.value.trim(); if (v) put({ text: H.short(v, 600) }); else ta.value = it.text || ''; };
            link.onchange = () => { const v = link.value.trim(); if (!v) { const l2 = items().map(x => { if (x.id !== it.id) return x; const { link: gone, ...rest } = x; return rest; }); save({ items: l2 }); } else if (/^https:\/\/\S+$/.test(v)) put({ link: v }); else { link.value = it.link || ''; say('A link starts with https://', 'warn'); } };
            const acts = el('div', 'does'); acts.append(btn('Take me there', () => { if (!L.running.has(c.id)) L.turnOn(c.id); go({ lat: +it.lat, lon: +it.lon, agl: 40 + (+it.up || 0), pitch: -24 }); }, 'quiet'), btn('Move it to where I am in the world', () => { const q = spot(); save({ items: items().map(x => { if (x.id !== it.id) return x; const { up, ...rest } = x; return { ...rest, ...q }; }) }, told); }, 'quiet'), sure('Remove this note', 'Remove it for good', () => save({ items: items().filter(x => x.id !== it.id) }, draw)));
            r.append(field('What it says', ta), field('A link, if you like', link), meta, acts); box.append(r); } };
        draw(); }
      /* the pictures of an exhibition, each by itself */
      if ((w && w.gather) || s.kind === 'pics') { const box = el('div', 'pics'), local = s.kind === 'pics', most = OW.plan ? OW.plan.limit('pictures') : 24; edit.append(el('h4', '', 'The pictures in it'), box);
        const draw = () => { box.replaceChildren(); const l = local ? (c.s.pics || []).map((p, k) => ({ p, k })).filter(x => !x.p.x) : (c.s.items || []).map((p, k) => ({ p, k }));
          for (const { p, k } of l) { const f = el('figure'), im = el('img'), cap = text(local ? p.t : p.title, local ? 60 : 80, 'What it is called'); im.alt = ''; im.loading = 'lazy'; if (local) W().picOf(c.id, k).then(u => { if (u) im.src = u; }); else im.src = p.img; f.dataset.item = local ? c.id + '/' + k : p.id;
            cap.onchange = () => { if (local) save({ pics: c.s.pics.map((x, j) => (j === k ? { ...x, t: cap.value.trim() } : x)) }); else save({ items: c.s.items.map((x, j) => (j === k ? { ...x, title: cap.value.trim() } : x)) }); };
            f.append(im, cap, sure('Take it down', 'Take it down for good', () => (local ? save({ pics: c.s.pics.map((x, j) => (j === k ? { ...x, x: 1 } : x)) }, () => { OW.net.remember('mine:' + c.id + '/' + k, null); draw(); }) : save({ items: c.s.items.filter((x, j) => j !== k) }, draw)))); box.append(f); }
          if (!l.length) box.append(el('p', 'fine', 'No picture hangs in it.')); };
        draw();
        if (!local) { const ta = el('textarea'), add = btn('Hang them', async () => { const have = (c.s.items || []).length; if (!ta.value.trim()) return; if (have >= most) return say(`An exhibition holds ${most} pictures here`, 'warn'); say('Looking at the pictures', 'load'); add.disabled = true; try { const got = await W().pictures(ta.value, most - have), ids = new Set((c.s.items || []).map(x => x.id)), fresh = got.items.filter(x => !ids.has(x.id)); if (!fresh.length) say(got.said || 'None of these addresses is a new picture', 'warn'); else { await save({ items: [...(c.s.items || []), ...fresh] }, draw); ta.value = ''; if (got.said) say(got.said, 'warn'); } } catch (e) { say(why(e), 'warn'); } add.disabled = false; }); ta.rows = 3; ta.placeholder = 'https://drive.google.com/file/d/…'; ta.spellcheck = false;
          const more = el('div', 'more'); more.append(field('Hang more pictures: their addresses, one to a line', ta), add); edit.append(more); } }
      /* a model's versions: one design drawn several ways, standing on the one spot */
      if (made) edit.append(el('h4', '', 'Its words'), el('p', '', esc(h.words ? '“' + h.words + '”' : 'It was built from a description.')), btn('Change it with words', () => { P.open('say', { id: c.id }); }));
      if (s.kind === 'avatar' && OW.avatar) { const p = el('div', 'one'); edit.append(el('h4', '', 'What it knows'), p); OW.avatar.form(p, async (fig, name) => { c.s = await W().change(c.id, { name, home: { made: JSON.stringify(fig) } }); paint(); say('Saved'); }, { figure: (s.home || {}).made, name: s.name }); }
      if (model && !made && s.kind !== 'avatar') { const most = OW.plan ? OW.plan.limit('versions') : 3, box = el('div', 'items'), list = () => ((c.shelf ? (c.s.home || {}).versions : c.s.versions) || []).filter(v => v && typeof v === 'object'), first = () => (c.shelf ? (c.s.home || {}).first : c.s.first) || 'The first version', put = (versions, name, done) => save(c.shelf ? { home: { versions, ...(name ? { first: name } : {}) } } : { versions, ...(name ? { first: name } : {}) }, done);
        edit.append(el('h4', '', 'Its versions'), el('p', 'fine', 'One design drawn several ways: the house as it stands, with the extension, with the other roof. The versions stand on the same spot, one at a time, at the same size and facing. Whoever looks at the model can switch between them and walk through each.'), box);
        const draw = () => { box.replaceChildren(); const l = list(), f0 = text(first(), 40); f0.onchange = () => put(list(), f0.value.trim() || 'The first version');
          if (l.length) box.append(field('What the first version is called', f0));
          l.forEach((v, k) => { const r = el('article', 'item'), nm = text(v.n, 40); let from = 'a file kept in this browser'; if (c.shelf) try { from = 'read from ' + new URL(v.r).hostname; } catch (e) { from = 'its address is not sound'; } nm.onchange = () => put(list().map((x, j) => (j === k ? { ...x, n: nm.value.trim() || 'Another version' } : x)));
            r.append(field(`Version ${k + 2}, ${from}`, nm), sure('Take this version out', 'Take it out for good', () => put(list().filter((x, j) => j !== k), null, () => { if (!c.shelf) OW.net.remember('mine:' + c.id + '/v' + v.k, null); draw(); }))); box.append(r); });
          if (l.length + 1 >= most) { box.append(el('p', 'fine', `A model holds ${most} versions here.`)); return; }
          const add = el('div', 'more');
          if (c.shelf) { const i = el('input'), b = btn('Add this version', async () => { say('Fetching it', 'load'); b.disabled = true; try { const ref = W().WAY.model.norm(i.value); OW.model.check(await OW.net.buffer(ref, { keep: 86400, timeout: 60000, max: 40e6, big: 'That model is larger than 40 MB, which is the most this page reads. A thinner one, or one with smaller pictures, will be read' })); await put([...list(), { n: H.short(W().WAY.model.title(ref), 40), r: ref }], l.length ? null : first(), draw); } catch (e) { const m = String((e && e.message) || e); say(m.startsWith('say:') ? m.slice(4) : 'That file did not arrive. Is its address open to other pages?', 'warn'); } b.disabled = false; }); i.type = 'url'; i.placeholder = 'https://…/version.glb'; i.autocomplete = 'off'; add.append(field('Add a version: the address of its .glb file', i), b); }
          else { const pick = el('label', 'act'), i = el('input'); i.type = 'file'; i.hidden = true; i.accept = '.glb'; pick.append('Add a version: choose its .glb file', i); i.onchange = async () => { const x = i.files[0]; if (!x) return; say('Reading it', 'load'); try { if (x.size > 40e6) throw new Error('say:That file is larger than 40 MB. Thin the model out first'); const buf = await x.arrayBuffer(), k = Math.max(0, ...list().map(v => v.k | 0)) + 1; OW.model.check(buf); OW.net.remember('mine:' + c.id + '/v' + k, buf); await put([...list(), { n: H.short(x.name.replace(/\.\w+$/, ''), 40), k }], l.length ? null : first(), draw); } catch (e) { const m = String((e && e.message) || e); say(m.startsWith('say:') ? m.slice(4) : 'That file could not be read as a model', 'warn'); } }; add.append(pick); }
          box.append(add); };
        draw(); }
      /* the end of it */
      const foot = el('div', 'foot'); foot.append(note, sure(model ? 'Take this model out of the world' : w && w.write ? 'Take out all these notes' : 'Take it out of the world', 'Yes, take it out for good', async () => { say('Taking it out', 'load'); if (await W().forget(c.id)) { a.remove(); P.counts(); if (!main().querySelector('.thing')) things(); } else throw new Error('stays'); })); edit.append(foot);
    }
    paint(); if (o && o.id === c.id) { open(true); setTimeout(() => { const t = o.item ? edit.querySelector(`[data-item="${CSS.escape(String(o.item))}"]`) : null; (t || a).scrollIntoView({ block: t ? 'center' : 'start' }); const f = t && t.querySelector('textarea, input'); if (f) f.focus({ preventScroll: true }); }, 60); }
    return a;
  }
  function things(o) {
    const box = el('div', 'things'), l = W().own(), top = el('div', 'one'); top.innerHTML = `<h2>What you wove in</h2><p class="lead">${l.length ? 'Each thing of yours, with what can be changed about it. The ring in front switches it on and off in the world. A change is kept the moment you make it.' : 'Nothing of yours is woven in yet. Your posts, your photos, the places you mapped, a feed, a 3D model, a note left where you stand: whatever has a public address can live in this world, and so can a file from this device.'}</p>`;
    const acts = el('div', 'pair'); acts.append(btn('Weave something in', () => { P.close(); W().loom(); })); top.append(acts); box.append(top);
    for (const c of l) box.append(thing(c, o)); main().replaceChildren(box);
  }

  /* ---------------------------------------------------------------- your account */
  function account() {
    const u = me.user, box = el('div', 'one account'), keeper = T() && T().keeper, by = text(W().byName(), 39), note = el('p', 'note'), say = (t, tone) => { note.textContent = t; note.dataset.tone = tone || ''; }; note.dataset.tone = 'none';
    box.innerHTML = `<h2>Account</h2><p class="lead">You are signed in with Google as ${esc(u.name)}${keeper ? ', and you are the keeper of Open World' : ''}. Google told this page your name and your picture, and nothing else.</p>`;
    by.onchange = () => { W().signAs(by.value); by.value = W().byName(); say('From now on that name stands beside what you leave. What you have left keeps the name it has, until you change it under What you wove in'); };
    const sec = (title, ...nodes) => { const s = el('section'); s.append(el('h3', '', esc(title)), ...nodes); box.append(s); return s; };
    sec('The name you sign with', field('It stands beside what you leave for others, and under your letters', by), note);
    sec('What you can do here', el('p', '', `Everything that works is open to you. ${esc(OW.plan.name)}, a small contribution of ${esc(OW.plan.price)} for the few things that cost the keeper storage, is not on sale yet.`), (() => { const d = el('div', 'pair'); d.append(btn('Show me what I can do', () => { P.close(); OW.guide.open(1); }), btn('Weave something in', () => { P.close(); W().loom(); }, 'quiet')); return d; })());
    sec('An AI of your own', el('p', '', OW.ai && OW.ai.ready() ? 'Your OpenRouter account is connected in this browser, and stays so until you disconnect it. A free model there reads what you write under Make it with words.' : 'Open World has no AI of its own. Connect your OpenRouter account, which is free to open, and a free model there listens when you describe what should be built or how your things should appear. Until it is connected, nothing can be written under Make it with words.'), (() => { const d = el('div', 'pair'); d.append(btn('Make it with words', () => show('say'))); if (OW.ai && OW.ai.ready()) d.append(btn('Disconnect the AI', () => { OW.ai.forget(); account(); }, 'quiet')); return d; })());
    sec('What this browser remembers', el('p', '', `Which things you have already seen (${OW.seen.size().toLocaleString('en')} check marks), so that the world shows you something new. They never leave this browser.`), (() => { const b = btn('Forget what I have seen', () => { OW.seen.clear(); b.textContent = 'Forgotten: everything is new to you again'; b.disabled = true; }, 'quiet'); return b; })());
    sec('On a touch screen', el('p', '', 'The round stick that moves you stands at the lower left and the two arrows that raise and lower you at the right. If you would rather steer with the right thumb, they change sides.'), (() => { const left = () => document.body.classList.contains('lefty'), b = btn('', () => { const v = !left(); document.body.classList.toggle('lefty', v); try { if (v) localStorage.setItem('openworld.hand', 'left'); else localStorage.removeItem('openworld.hand'); } catch (e) { /* then for this visit only */ } name(); }, 'quiet'), name = () => { b.textContent = left() ? 'Put the stick back on the left' : 'Put the stick on the right'; }; name(); return b; })());
    sec('What is kept about you', el('p', '', 'Your streams and letters are kept in a database in the European Union, run on Google’s Firebase. Private things can be read by you alone.'), el('p', '', `<a href="${esc(H.privacy())}" target="_blank" rel="noopener noreferrer">What this world knows about you, in full</a>`));
    const out = el('p', 'note'); out.dataset.tone = 'none';
    sec('Leaving', (() => { const d = el('div', 'pair'); d.append(btn('Sign out', () => me.signOut().then(() => P.close(), e => { out.textContent = me.why(e); out.dataset.tone = 'warn'; })), sure('Delete my account and all I wove in', 'Yes, delete it all. This cannot be undone', async () => { out.textContent = 'Deleting'; out.dataset.tone = 'load'; try { await W().erase(); P.close(); } catch (e) { out.textContent = /popup|recent-login/.test(String((e && (e.code || e.message)) || e)) ? 'All you wove in is gone. Google wants you to sign in once more before it removes the account itself: sign out, sign in, and press this again' : 'That did not go through, and your account is still here. Nothing is left half done for good: press again in a moment and it takes up where it stopped'; out.dataset.tone = 'warn'; throw e; } })); return d; })(), out);
    main().replaceChildren(box);
  }

  /* ---------------------------------------------------------------- the page itself
     One page over the world for everything that is not the world. It is laid out the way a profile is on GitHub: who
     or what the page is about stands down the left (a face, a name, a few figures), its parts are tabs across the top
     with a count where a count says something, and the part you chose fills the rest. The pages of your own need you
     to be signed in; the pages about this world (js/menu.js) are open to anybody. */
  const OWN = ['things', 'letters', 'account', 'desk'], WORLD = ['can', 'say', 'move', 'about', 'save', 'support'], signed = () => !!(me && me.user);
  /* The way through these pages is the menu itself: the same groups and the same entries, in the same order, as the menu
     that opens over the world (OW.menu.items). It stands down the left of every page, so that any entry is one step
     from any other and nothing has to be reached by going back to the world first. On a narrow screen the same
     entries run across the top as tabs. */
  const ENTRIES = () => (OW.menu && OW.menu.items ? OW.menu.items() : []);
  P.counts = () => { const n = $('#profNav'), bar = $('#profTabs'); if (!n || !bar || !dlg().open) return; const u = signed() ? me.user : null;
    n.innerHTML = u ? `<div class="me">${u.pic ? `<img alt="" src="${esc(u.pic)}" referrerpolicy="no-referrer">` : '<i class="logo"></i>'}<div><h2>${esc(u.name)}</h2><p>${T() && T().keeper ? 'The keeper of Open World' : 'Signed in with Google'}</p></div></div>` : '<div class="me"><i class="logo"></i><div><h2>Open World</h2><p>The real Earth, from open data</p></div></div>';
    const im = n.querySelector('img'); if (im) im.onerror = () => { const i = el('i', 'logo'); im.replaceWith(i); };
    const nav = el('nav', 'pnav'); nav.setAttribute('aria-label', 'The pages of Open World'); bar.replaceChildren(); bar.setAttribute('role', 'tablist');
    const entry = (id, name, cnt, hot, cls) => { const link = id === 'privacy', b = el(link ? 'a' : 'button', cls, `<span>${esc(name)}</span>${cnt ? `<em${hot ? ' class="new"' : ''}>${esc(cnt)}</em>` : ''}`); if (link) { b.href = H.privacy(); b.target = '_blank'; b.rel = 'noopener noreferrer'; } else { b.type = 'button'; b.onclick = () => show(id); if (cls === 'tab') { b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', id === P.tab); } else if (id === P.tab) b.setAttribute('aria-current', 'page'); } return b; };
    for (const [group, list] of ENTRIES()) { const g = el('section'); g.append(el('h3', '', esc(group))); for (const [id, name, cnt, hot] of list) { g.append(entry(id, name, cnt, hot, 'item')); bar.append(entry(id, name, cnt, hot, 'tab')); } nav.append(g); } n.append(nav);
    const more = el('div', 'more'); if (!u && me && me.can) more.append(btn('Sign in', () => W().enter(() => P.open('things')), 'ring'), el('p', 'fine', 'With an account, what you weave in is kept for you.')); if (more.firstChild) n.append(more);
    const on = bar.querySelector('[aria-selected=true]'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'center' }); };
  function show(tab, o) { let t = tab || P.tab; if (OWN.includes(t) && !signed()) t = 'can'; if (t === 'desk' && !(T() && T().keeper)) t = 'things'; if (!OWN.includes(t) && !WORLD.includes(t)) t = signed() ? 'things' : 'can'; P.tab = t; P.counts(); const m = main(), far = OW.menu || {}; m.scrollTop = 0; m.dataset.tab = t;
    if (t === 'letters') T().lettersIn(m); else if (t === 'desk') T().deskIn(m); else if (t === 'account') account(); else if (t === 'things') things(o); else if (far[t]) far[t](m, o); }
  P.open = (tab, o) => { if (OWN.includes(tab) && !signed()) return W().enter(() => P.open(tab, o)); const d = dlg(); for (const q of document.querySelectorAll('dialog[open]')) if (q !== d) q.close(); if (OW.menu && OW.menu.shut) OW.menu.shut(); if (!d.open) d.showModal(); show(tab || P.tab, o); };
  P.close = () => { const d = dlg(); if (d.open) d.close(); if (OW.view) OW.view.canvas.focus({ preventScroll: true }); };
  { const b = $('#profBack'); if (b) b.onclick = P.close; }
  let last = null; if (me) me.watch(u => { const now = u ? u.uid : null, changed = last !== now; if (last && changed) { main().replaceChildren(); const n = $('#profNav'); if (n) n.replaceChildren(); } last = now; if (!dlg().open) return; if (!u && OWN.includes(P.tab)) P.close(); else if (changed) show(P.tab); else P.counts(); }); /* whoever signs out leaves the pages that were theirs, and nothing of theirs stays written in them for the next */
})();
