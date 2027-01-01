/* Open World: the menu, and the pages behind it that belong to nobody in particular.

   There is one menu, and it is the same thing over the map and inside every page: the list of entries (#index). On a large
   screen it opens from the top right corner and stands at the right edge; the page one chooses comes out beside it, to the left, and
   the list stays where it is, with the entry one is on marked. So every page is one step from every other, and a strip of the
   world stays in sight. On a phone the button is at the lower right, under the thumb. The list comes up from the bottom edge, and in a page
   the same button stands at the same spot and brings up the same list. It closes at the spot where it was opened.

   It has two ranks and no third. What one comes for stands large, each entry with a line that says what is going on there just now: what
   your avatar is doing at this minute, what you added last. What is needed now and then stands small below it. The things used all the time (a
   place to go, the layers, how you move, the hour) are not in it; they stay on the picture.

   What this follows, and which sites it was held against, is in DESIGN.md.

   What you can do      tiles with small pictures, in five groups. The one that is touched is explained beside them, in a pane that
                        never changes its place; the tiles never move. Without an account all of them are there to be read
   Make it with words   a conversation. Describe an installation and it is built and set down (js/make.js); say what
                        to change and it changes; ask how something is done. Nothing can be written there until
                        the visitor's own OpenRouter account is connected (js/guide.js). Should that AI fail in the
                        middle, the page builds from the words itself and says so
   How to move          what the round ? in the lower right corner shows on a large screen
   About and sources    whom to thank, how to mend the map, what is kept about you, where the code lives
   Report a problem     js/report.js

   OW.menu.open()  shut()  toggle()     the list; over a page on a phone it lies above that page
   OW.menu.draw()                       writes it afresh                                                                    */
(function () {
  'use strict';
  const OW = window.OW, me = OW.me, H = OW.help, esc = H.esc, L = OW.layers, $ = s => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const btn = (text, fn, cls = 'act') => { const b = el('button', cls); b.type = 'button'; b.textContent = text; b.onclick = fn; return b; };
  const W = () => OW.weave, T = () => OW.talk, P = () => OW.profile, K = () => OW.make, signed = () => !!(me && me.user), due = () => !!(me && me.due && me.due()), M = (OW.menu = {});

  /* ---------------------------------------------------------------- the list */
  const dlg = () => $('#profile'), list = () => $('#index'), phone = matchMedia('(max-width: 820px)'), paged = () => dlg().dataset.at === 'page';
  M.items = () => { const u = signed() || due(), own = u ? W().own() : [], k = u && T() ? T().unread : 0, J = OW.journal, stamp = d => +new Date(d.s.at || 0) || 0, last = own.length ? own.reduce((a, b) => (stamp(b) >= stamp(a) ? b : a)) : null, fingers = matchMedia('(pointer: coarse)').matches;
    return { main: [{ id: 'can', name: 'What you can do', live: () => (u ? 'Bring your posts, build a house, leave a note' : 'Five things now, the rest with an account') },
      ...(u ? [{ id: 'things', name: 'What you wove in', count: own.length ? String(own.length) : '', live: () => (last ? 'The latest: ' + H.short(last.s.name, 34) : ({ read: 'Nothing yet', silent: 'Your shelf does not answer just now' }[W().reading()] || 'Reading what is yours')) }] : []),
      { id: 'woven', name: 'What others wove in', live: () => (OW.find && OW.find.wovenLine ? OW.find.wovenLine() : 'What visitors left in this world') },
      { id: 'journal', name: 'Journals', count: J && J.count() ? String(J.count()) : '', live: () => (J ? J.live() : '') },
      ...(u ? [{ id: 'letters', name: 'Letters', count: k ? k + ' new' : '', hot: k > 0, live: () => (k ? (k === 1 ? 'One waits for you' : 'They wait for you') : 'Nothing new') }] : []), ...(u && T() && T().keeper ? [{ id: 'desk', name: 'The keeper’s desk', live: () => 'What visitors reported' }] : []),
      ...(u ? [] : [{ id: 'move', name: 'How to move', live: () => (fingers ? 'One finger to look, the round stick to walk' : 'Drag to look round, W A S D to walk') }, { id: 'about', name: 'About and sources', live: () => { const n = OW.ui && OW.ui.sourced ? OW.ui.sourced() : 0; return n > 1 ? `${n} open sources are in this picture` : 'Whom to thank, and how to mend the map'; } }])],
      rest: [['find', 'Find anything'], ...(u ? [['say', 'Make it with words'], ['move', 'How to move'], ['about', 'About and sources']] : []), ['report', 'Report a problem'], ['save', 'Save as a file'], ...(OW.plus && OW.plus.on ? [['plus', OW.plan.name]] : []), ['support', 'Support this'], ['privacy', 'What is kept about you']] }; };
  const go = id => P().open(id);
  M.draw = () => {
    const box = list(), u = signed() ? me.user : null, at = paged() ? P().tab : '', had = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset.id || '' : '', { main, rest } = M.items(), mark = (b, id) => { b.dataset.id = id; if (id === at) b.setAttribute('aria-current', 'page'); return b; };
    /* who is here. Signed in this is the way to the account */
    const top = el('header'), self = u ? el('button', 'self', (u.pic ? `<img alt="" src="${esc(u.pic)}" referrerpolicy="no-referrer">` : '<i class="logo"></i>') + `<span><b>${esc(u.name)}</b><i>${T() && T().keeper ? 'The keeper’s account' : 'Your account'}</i></span>`) : due() ? el('p', 'self', '<i class="logo"></i><span><b>One moment</b><i data-tone="load">Signing you in</i></span>') : el('p', 'wordmark', '<span>Open</span><span>World</span>'); { const im = self.querySelector('img'); if (im) im.onerror = () => im.replaceWith(el('i', 'logo')); } if (u) { self.type = 'button'; mark(self, 'account'); self.onclick = () => go('account'); } top.append(self);
    const all = el('div', 'entries'), big = el('ul', 'main'), small = el('ul', 'rest'), put = (ul, b) => { const li = el('li'); li.append(b); ul.append(li); };
    for (const x of main) { const b = mark(el('button', 'entry', `<b>${esc(x.name)}</b>${x.count ? `<em${x.hot ? ' class="new"' : ''}>${esc(x.count)}</em>` : ''}<i></i>`), x.id); b.type = 'button'; b.onclick = () => go(x.id); b.lastChild.textContent = x.live(); b.lastChild.dataset.tone = x.id === 'things' && W().reading() === 'asked' ? 'load' : ''; b.live = x.live; put(big, b); }
    for (const [id, name] of rest) { let b; if (id === 'privacy') { b = el('a', 'lesser', esc(name)); b.href = H.privacy(); b.target = '_blank'; b.rel = 'noopener noreferrer'; } else { b = mark(el('button', 'lesser', esc(name)), id); b.type = 'button'; b.onclick = () => go(id); } put(small, b); }
    all.append(big, small); const foot = el('footer'); if (u) foot.append(btn('Sign out', () => me.signOut().then(() => { if (dlg().open && !paged()) M.shut(); }, () => {}), 'quiet')); else if (me && me.can && !due()) foot.append(btn('Sign in', () => { const to = paged() ? P().tab : 'can'; P().close(); W().enter(() => P().open(to)); }, 'ring next'));
    const shut = btn('Close', () => M.shut(true), 'ring shut'); shut.prepend(el('i', 'cross')); shut.setAttribute('aria-label', paged() && !phone.matches ? 'Close, back to the world' : 'Close the menu');
    box.replaceChildren(top, all, foot, shut); if (had !== '') { const b = box.querySelector(`[data-id="${had}"]`); if (b) b.focus({ preventScroll: true }); }
  };
  /* the lines under the entries say what is so at this moment, for as long as the list is open */
  setInterval(() => { if (!dlg() || !dlg().open || document.hidden) return; for (const b of list().querySelectorAll('.entry')) { const t = b.live(), i = b.lastChild; if (i.textContent !== t) { i.textContent = t; i.dataset.tone = ''; } } }, 4000);
  const told = () => { const d = dlg(), on = d.open && (!paged() || !phone.matches || d.dataset.index === 'open'); $('#who').setAttribute('aria-expanded', d.open); $('#pageMenu').setAttribute('aria-expanded', on); };
  const first = () => { const b = OW.ui && OW.ui.keys && !OW.ui.keys() ? list() : list().querySelector('[aria-current]') || list().querySelector('.entry'); if (b) b.focus({ preventScroll: true }); }; /* with the keys one begins on an entry, by hand on none */
  M.open = () => { const d = dlg(); if (!d.open) { OW.profile.way(); /* whoever opens the menu himself has forgotten the page he came from */ for (const q of document.querySelectorAll('dialog[open]')) q.close(); d.dataset.at = 'menu'; d.setAttribute('aria-label', 'Menu'); delete d.dataset.index; M.draw(); if (OW.ui) OW.ui.sheet(false); d.showModal(); } else if (paged()) { d.dataset.index = 'open'; M.draw(); } told(); first(); };
  /* On a phone the list that lies over a page goes back to that page; everywhere else closing it means: back to the world */
  M.shut = () => { const d = dlg(); if (!d.open) return; if (paged() && phone.matches && d.dataset.index === 'open') { delete d.dataset.index; told(); $('#pageMenu').focus({ preventScroll: true }); return; } P().close(); };
  /* the page is put away, and the list it was chosen from stays: one step back from a page (js/profile.js) */
  M.alone = () => { const d = dlg(); if (!d.open) return; d.dataset.at = 'menu'; delete d.dataset.index; $('#profIn').replaceChildren(); d.setAttribute('aria-label', 'Menu'); M.draw(); told(); first(); if (OW.back) OW.back.look(); };
  M.toggle = () => (dlg().open && (!paged() || dlg().dataset.index === 'open') ? M.shut() : M.open());
  M.told = told;
  M.covers = () => { const d = dlg(); return d && d.open && paged() ? (phone.matches ? 6 : 3) : 0; }; /* a page lies over the world: only every so many pictures of it are drawn (js/main.js) */
  { const d = dlg(); if (d) { d.addEventListener('cancel', e => { if (paged() && phone.matches && d.dataset.index === 'open') { e.preventDefault(); M.shut(); } }); d.addEventListener('close', () => { delete d.dataset.index; told(); });
      /* a touch beside the list and the page is a touch on the world: back to it. It must begin there as well: whoever marks a line of text and lets go beside the page stays */
      let down = null, eat = 0; d.addEventListener('click', e => { if (eat && performance.now() - eat < 700) { e.preventDefault(); e.stopPropagation(); } eat = 0; }, true); /* the finger that put the sheet away must not press what lay under it as well */
      d.addEventListener('click', e => { if (e.target === d && down === d) M.shut(); }); d.addEventListener('pointerdown', e => { down = e.target; if (paged() && phone.matches && d.dataset.index === 'open' && !e.target.closest('#index')) { eat = performance.now(); e.preventDefault(); e.stopPropagation(); M.shut(); } }, true);
      $('#pageMenu').onclick = () => M.toggle();
      list().addEventListener('keydown', e => { if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return; const l = [...list().querySelectorAll('button, a')], i = l.indexOf(document.activeElement); if (!l.length) return; e.preventDefault(); l[i < 0 ? (e.key === 'ArrowDown' ? 0 : l.length - 1) : (i + (e.key === 'ArrowDown' ? 1 : l.length - 1)) % l.length].focus(); }); } }
  addEventListener('keydown', e => { if (e.code !== 'KeyM' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || !(OW.ui && OW.ui.entered) || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '')) return; const d = dlg(); if (!d.open && document.querySelector('dialog[open]')) return; e.preventDefault(); if (d.open) P().close(); else M.open(); });
  if (me) me.watch(() => { if (dlg() && dlg().open) M.draw(); });

  /* ---------------------------------------------------------------- what you can do: tiles */
  /* The same from a tile and from an answer to a question: this page steps aside first, or the thing would begin behind it */
  const begin = t => { if (t.id === 'make' || t.id === 'say') return t.go(); P().close(); setTimeout(t.go, 80); };
  /* Five groups of tiles, each tile a small picture of what one gets with its name and a few words. A touch chooses a tile, and what there is to know of it is said in the pane:
     at the side on a large screen, at the lower edge on a phone, always at the same spot and with the button that begins it in the same place. The tiles never move, so that under the
     finger there is never another one than before. Every tile is there for everybody; one that needs an account ends in the way to sign in, which leads back to that very tile. o.tile: the one to choose */
  M.can = (box, o) => {
    const G = OW.guide, u = signed() || due(), all = G.things(), plan = OW.plan, wrap = el('div', 'can'), left = el('div', 'canTiles'), pane = el('aside', 'pane'), slim = () => pane.offsetParent && getComputedStyle(pane).position === 'sticky' && wrap.clientWidth < 720; let on = null; pane.setAttribute('aria-live', 'polite');
    const locked = t => !u && !t.open, empty = () => { on = null; if (P().arg && P().arg.tile) P().arg = null; P().over(null); pane.dataset.on = ''; for (const b of left.querySelectorAll('.tile[aria-pressed=true]')) b.setAttribute('aria-pressed', 'false'); pane.replaceChildren(el('div', 'paneIn', '<p class="lead">Touch a picture to read how it goes.</p><p class="fine">What you add is private until you open it to others.</p>')); };
    const choose = (t, b) => { if (on === t.id && slim()) return empty(); on = t.id; P().arg = { tile: t.id }; pane.dataset.on = t.id; for (const x of left.querySelectorAll('.tile[aria-pressed=true]')) x.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-pressed', 'true');
      const inn = el('div', 'paneIn', `<div class="plate">${OW.plate(t.id)}</div><h3>${esc(t.name)}</h3>`); if (t.tell) inn.append(el('p', '', esc(t.tell))); if (t.steps) { const ol = el('ol', 'steps'); for (const s of t.steps) ol.append(el('li', '', esc(s))); inn.append(ol); }
      if (t.talk) { const d = el('div', 'goes'); d.setAttribute('aria-label', 'How it goes back and forth'); for (const [who, text] of t.talk) d.append(el('p', who === 'you' ? 'you' : 'it', `<small>${who === 'you' ? 'You' : 'The world'}</small>${esc(text)}`)); inn.append(d); } if (typeof t.plus === 'string' && !plan.preview) inn.append(el('p', 'fine', `${esc(plan.name)}: ${esc(t.plus)}.`));
      const foot = el('footer'), shut = btn('×', () => { empty(); b.focus({ preventScroll: true }); }, 'ring round paneShut'); shut.setAttribute('aria-label', 'Close'); if (t.soon) foot.append(el('p', 'fine', 'Not built yet.')); else if (!locked(t)) foot.append(btn(t.start || 'Start', () => begin(t), 'ring next')); else if (me && me.can) foot.append(btn('Sign in to do this', () => W().enter(() => P().open('can', { tile: t.id })), 'ring next')); else foot.append(el('p', 'fine', 'This needs an account.')); pane.replaceChildren(shut, inn, foot); if (slim()) P().over(() => { empty(); b.focus({ preventScroll: true }); }); /* on a phone what is said of it lies over the pictures: one step back puts it away */ };
    const tile = t => { const b = el('button', 'tile' + (locked(t) ? ' locked' : '') + (t.soon ? ' soon' : ''), `<span class="plate">${OW.plate(t.id)}</span><b>${esc(t.name)}</b><span class="line">${esc(t.line)}</span>`); b.type = 'button'; b.dataset.tile = t.id; b.setAttribute('aria-pressed', 'false'); if (locked(t)) b.title = 'With an account'; b.onclick = () => choose(t, b); return b; };
    const nav = el('nav', 'groups'); nav.setAttribute('aria-label', 'Groups'); left.append(el('h2', '', 'What you can do'), nav);
    for (const [id, name, line, brief] of G.groups) { const l = all.filter(t => t.group === id); if (!l.length) continue; const s = el('section', 'group'), h = el('h3', '', esc(name)), g = el('div', 'tiles'); s.dataset.group = id; g.append(...l.map(tile)); s.append(h, el('p', 'lead', esc(!u && !l.every(t => t.open) ? line.replace(/\.$/, '') + (id === 'leave' ? '. You sign in with Google for it.' : '. With an account.') : line)), g); left.append(s); const go = btn(name, () => s.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), 'pill'); go.dataset.brief = brief || name; nav.append(go); }
    if (!plan.preview) { const p = el('p', 'fine foot', `Open World is free, with all its layers. Building in it, a copy of your data and more room come with <em>${esc(plan.name)}</em>, ${esc(plan.price)}. `); if (OW.plus && OW.plus.on) p.append(btn('See what it gives', () => P().open('plus'), 'quiet')); left.append(p); }
    /* the page is written afresh when somebody signs in or out: what was chosen stays chosen */
    const had = box.querySelector('.pane'), id = (o && o.tile) || (had && had.dataset.on); wrap.append(left, pane); empty(); box.replaceChildren(wrap); const want = id && left.querySelector(`[data-tile="${CSS.escape(id)}"]`); if (want) { choose(all.find(t => t.id === id), want); want.scrollIntoView({ block: 'center' }); } else if (o && o.group) { const s = left.querySelector(`[data-group="${CSS.escape(o.group)}"]`); if (s) s.scrollIntoView({ block: 'start' }); }
  };

  /* ---------------------------------------------------------------- make it with words: a conversation */
  const S = { thread: [], cur: null, busy: false, box: null };
  const say = (who, text, acts) => { S.thread.push({ who, text, acts }); if (S.thread.length > 40) S.thread.splice(0, S.thread.length - 40); };
  /* what was said on this page goes along to OpenRouter and back (js/guide.js): the words, not the buttons under them */
  M.kept = () => ({ thread: S.thread.slice(-14).map(t => ({ who: t.who === 'you' ? 'you' : 'it', text: H.short(String(t.text), 900) })), cur: S.cur });
  M.again = k => { if (!k || typeof k !== 'object') return; if (Array.isArray(k.thread) && !S.thread.length) for (const t of k.thread.slice(-14)) if (t && typeof t.text === 'string') S.thread.push({ who: t.who === 'you' ? 'you' : 'it', text: H.short(t.text, 900) }); if (typeof k.cur === 'string') S.cur = k.cur; };
  const tallOf = plan => Math.max(2, ...plan.parts.map(q => q.at[1] + q.size[1] + (q.ring && q.ring.rise > 0 ? q.ring.rise * q.ring.n : 0)));
  const wideOf = plan => 2 * Math.max(1, ...plan.parts.map(q => Math.hypot(q.at[0], q.at[2]) + (q.ring ? q.ring.r : 0) + Math.max(q.size[0], q.size[2]) / 2));
  /* go and stand before a thing of yours, with its card open: there it can be changed by a few more words */
  M.see = async id => { P().close(); if (!L.running.has(id)) L.turnOn(id); const s = W().docs.get(id), plan = W().plan(id); if (!s || !s.home) return; const at = { lat: +s.home.lat, lon: +s.home.lon, alt: plan ? tallOf(plan) * (s.home.size || 1) : 8, wide: plan ? wideOf(plan) * (s.home.size || 1) : 0 };
    if (!OW.ui.visit(at)) OW.view.canvas.focus({ preventScroll: true });
    for (let k = 0; k < 40; k++) { const on = L.running.get(id), t = on && on.things ? on.things()[0] : null; if (t && t.card) { OW.ui.card(t.card(), at); return; } await OW.net.wait(250); } };
  /* while an AI is at it: after a few seconds the line says for how long already, so that nobody wonders whether anything goes on */
  const wait = (p, on) => { const t0 = S.since || Date.now(); p.dataset.tone = 'load'; const say1 = () => { const s = Math.round((Date.now() - t0) / 1000); p.textContent = s < 7 ? 'Working on it' : `Working on it, ${s} seconds so far`; }; say1(); const t = setInterval(() => { if (on()) say1(); else clearInterval(t); }, 1000); };
  const connect = { name: 'Connect an AI', go: () => OW.ai.connect().catch(() => {}) };
  /* One sentence in, one answer out, and perhaps a thing made or changed on the way. only: 'change' when the sentence
     comes from the card of a thing, where it can only mean a change to that thing. */
  async function answer(text, only) {
    const A = OW.ai, cur = S.cur && W().plan(S.cur) ? S.cur : (S.cur = null), plan = cur ? W().plan(cur) : null, kind = only && plan ? only : K().intent(text, !!plan); let got = null, note = '';
    if (A && A.ready()) {
      /* a question is answered from what stands on these pages, with the button it is about under the answer */
      const told = async () => { const h = await A.help(text); return { text: h.text, acts: h.open ? [{ name: h.open.name, go: () => begin(h.open) }] : null }; };
      if (!only && K().asks(text)) try { return await told(); } catch (e) { return { text: A.why(e), acts: /ai-key|no-ai/.test(String(e && e.message)) ? [connect] : null }; }
      const usable = raw => { const j = K().parse(raw); return (j && (((j.do === 'ask' || j.do === 'answer') && !only) || (Array.isArray(j.parts) && K().clean(j)))) || (kind === 'ask' && raw.trim() && !/^\s*[{\[]/.test(raw)) ? { raw, j } : null; };
      try { const { raw, j } = (await A.twice(() => A.design(text, plan), usable)) || { raw: '{', j: null };
        if (j && (j.do === 'ask' || j.do === 'answer') && !only) return await told();
        if (j && Array.isArray(j.parts)) { const spec = K().centred(K().clean(j)); if (spec) { /* a picture stands only where the visitor named its address, now or before: an AI may place it, never choose it */ const ok = new Set([...K().pictures(plan), ...[...String(text).matchAll(/https:\/\/[^\s"'<>)\]]+/g)].map(m => K().picAt(m[0].replace(/[.,;:!?]+$/, '')))]); for (const q of spec.parts) if (q.picture && !ok.has(q.picture)) delete q.picture; } if (spec) got = { spec, place: typeof j.place === 'string' && j.place.trim() ? j.place.trim() : null, change: !!plan && (j.do === 'change' || kind === 'change') }; }
        if (!got && kind === 'ask' && !/^\s*[{\[]/.test(raw)) return { text: H.short(String(raw).trim(), 900) }; /* it answered in plain words after all */
        if (!got) note = 'The AI’s answer could not be read, so the page built this itself. ';
      } catch (e) { if (kind === 'ask') return { text: A.why(e), acts: /ai-key|no-ai/.test(String(e && e.message)) ? [connect] : null }; note = A.why(e) + ' The page built this itself. '; }
    }
    if (!got) {
      if (!(A && A.ready())) return { text: 'Connect your OpenRouter account first.', acts: A ? [connect] : null }; /* the form is closed until then; this is the door behind the door */
      if (kind === 'ask') return { text: 'The AI gave no answer that could be read. Ask once more.' };
      if (kind === 'change') { const t = K().tweak(plan, text); if (!t) return { text: note + 'I could not tell what to change. Try plain words: taller, smaller, more round it, in bronze, red, glowing, turning.' }; got = { spec: { ...t.plan, title: plan.title, plaque: plan.plaque }, change: true, did: t.did }; }
      else got = { spec: K().compose(text) };
    }
    if (!signed()) return { text: 'It is designed. Sign in to set it down.', acts: [{ name: 'Sign in', go: () => W().enter(() => { P().open('say'); send(text); }) }] };
    if (got.change) { await W().remake(cur, got.spec, text); return { text: note + (got.did ? 'Changed: ' + got.did.join(', ') + '.' : `Changed. It is now “${got.spec.title}”.`), acts: [{ name: 'Take me there', go: () => M.see(cur) }], made: cur }; }
    const asked = got.place, at = asked ? await K().find(asked, true) : await K().place(text), id = await W().make(got.spec, { words: text, at }); S.cur = id;
    return { text: note + `Built “${got.spec.title}” and set it down ${at ? 'at ' + at.name : 'where you were looking'}${asked && !at ? `, because “${H.short(asked, 40)}” is not on the map` : ''}. Only you see it. Say what should be different, or give the address of a picture to hang beside it.`, acts: [{ name: 'Take me there', go: () => M.see(id) }, { name: 'Who may see it', quiet: true, go: () => P().open('things', { id }) }], made: id, fresh: true };
  }
  const why = e => { const m = String((e && e.message) || e); return m.startsWith('say:') ? m.slice(4) : /signed-out/.test(m) ? 'You were signed out. Sign in and say it once more.' : 'That did not work. Try again in a moment.'; };
  async function send(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 400); if (!text || S.busy) return; S.since = Date.now(); if (!(OW.ai && OW.ai.ready())) { paint(); return; } /* no words before an AI of the visitor's own is connected */ say('you', text); S.busy = true; paint(); let r;
    try { r = await answer(text); } catch (e) { r = { text: why(e) }; } S.busy = false; say('it', r.text, r.acts); paint();
    if (r.fresh && r.made) { OW.ui.toast('Set down. Change it with words on its card.', 6500); M.see(r.made); } /* the first sight of a new thing is the thing itself, not a line about it */
  }
  function paint() {
    const box = S.box; if (!box || !box.isConnected) return; const th = box.querySelector('.thread'), A = OW.ai, st = box.querySelector('.aiState'), on = !!(A && A.ready()); if (!th) return; box.dataset.on = on ? '1' : '0';
    th.replaceChildren(...S.thread.map(t => { const p = el('div', t.who === 'you' ? 'you' : 'it'); p.append(el('small', '', t.who === 'you' ? 'You' : 'The world'), el('p', '', esc(t.text))); if (t.acts && t.acts.length) { const a = el('div', 'pair'); for (const x of t.acts) a.append(btn(x.name, x.go, x.quiet ? 'quiet' : 'act')); p.append(a); } return p; }));
    if (S.busy) { const w = el('div', 'it busy', '<small>The world</small><p></p>'), p = w.lastChild; th.append(w); wait(p, () => S.busy && p.isConnected); }
    const cur = S.cur && W().docs.get(S.cur); box.querySelector('.about').textContent = cur ? `This is about “${cur.name}”.` : '';
    /* who reads your words, and until when, is said in one plain line, with a light that is on or off, so that nobody has to guess */
    st.replaceChildren(); st.dataset.on = A && A.ready() ? '1' : '0';
    if (A && A.ready()) st.append(el('b', '', 'Your AI is connected'), el('span', '', ` ${esc(M.aiLine())} `), btn('Disconnect', () => M.unplug(st), 'quiet'));
    else if (A && A.pending) st.append(el('b', '', 'Connecting'));
    else if (A) st.append(el('b', '', 'Connect an AI to write here'), el('span', '', ' It is a free model on your own OpenRouter account, which is free too. '), btn('Connect OpenRouter', () => { st.querySelector('span').textContent = ' Going to OpenRouter '; A.connect().catch(() => { st.querySelector('span').textContent = ' That did not work in this browser. '; }); }, 'ring next'));
    th.scrollTop = th.scrollHeight; const i = box.querySelector('textarea'), go = box.querySelector('.sayForm button'); if (i) { i.disabled = S.busy || !on; i.placeholder = on ? 'A tribute to the lighthouse keepers, in the middle of the harbour square' : 'Connect your OpenRouter account above, then write here'; if (!on) i.value = ''; } if (go) go.disabled = S.busy || !on; for (const b of box.querySelectorAll('.tries button')) b.disabled = !on;
  }
  M.paint = () => paint();
  /* until when the connection holds, for whoever looks: here and under Account */
  M.aiLine = () => { const t = OW.ai.until(); return t ? `Until ${new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}. Only free models are asked, so it costs nothing.` : 'This is an older connection, without an end. Only free models are asked, so it costs nothing. Better still: disconnect it, delete its key at OpenRouter and connect again.'; };
  /* Disconnecting forgets the key here. At OpenRouter it goes on until its owner deletes it there: that is said, with a way to that very
     key, and it stays said until the next thing is done. */
  M.unplug = async st => { const A = OW.ai, to = await A.page(); A.forget(); paint(); const a = el('a', 'act', 'Delete the key at OpenRouter'), box = el('div', 'unplugged', '<p><b>Disconnected here.</b> The key itself still exists in your OpenRouter account until you delete it there.</p>'); a.href = to; a.target = '_blank'; a.rel = 'noopener noreferrer'; box.append(a); st.after(box); for (const o of st.parentNode.querySelectorAll('.unplugged')) if (o !== box) o.remove(); return box; };
  M.say = (box, o) => {
    const A = OW.ai; if (o && o.id && W().plan(o.id)) { S.cur = o.id; say('it', `What should be different about “${W().docs.get(o.id).name}”?`); }
    if (A && A.fresh) { A.fresh = false; say('it', 'Your AI is connected. Write what should stand where.'); } if (A && A.failed) { const how = A.failed; A.failed = false; if (!A.ready()) say('it', how === 'left' ? 'You came back without connecting. Nothing has changed.' : 'OpenRouter gave no key. Try connecting once more.'); }
    const wrap = el('div', 'saying one'); S.box = wrap;
    wrap.innerHTML = '<h2>Make it with words</h2><p class="lead">Say what should stand where. It is built from simple shapes and set down there. Or ask how something is done here.</p><p class="aiState fine"></p><div class="thread" aria-live="polite"></div><p class="about fine"></p>' +
      '<form class="sayForm"><textarea name="q" rows="2" maxlength="400" placeholder="A tribute to the lighthouse keepers, in the middle of the harbour square" aria-label="Say what should stand where, what to change, or ask a question"></textarea><button type="submit" class="ring next">Say it</button></form>' +
      '<div class="tries"></div><details class="how"><summary>Who reads this</summary><p>Your sentence goes to <a href="https://openrouter.ai/" target="_blank" rel="noopener noreferrer">OpenRouter</a>, where a free AI model turns it into a plan. It counts against your own 50 free questions a day. Write nothing private.</p></details>';
    const f = wrap.querySelector('form'), q = f.q, tries = wrap.querySelector('.tries'); f.onsubmit = e => { e.preventDefault(); const t = q.value; q.value = ''; send(t); }; q.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } };
    if (!S.thread.length) for (const t of ['A tribute to those who kept the lights on, with twelve figures in a ring', 'A gate of light, in gold', 'A tower of time: a spiral in glass, turning', 'How do I hang my photos as an exhibition?']) tries.append(btn(t, () => { q.value = t; q.focus(); }, 'quiet'));
    box.replaceChildren(wrap); paint(); if (matchMedia('(pointer: fine)').matches) q.focus({ preventScroll: true });
  };
  /* on the card of an installation of your own, where you stand before it: a few more words change it while you watch */
  M.reword = (box, id) => {
    if (!(OW.ai && OW.ai.ready())) { const p = el('div', 'reword'); p.append(el('p', 'fine', 'To change it with words, connect an AI.'), btn('Connect OpenRouter', () => P().open('say', { id }))); box.append(p); return; }
    const f = el('form', 'reword', '<label><span>Change it with words</span><input type="text" name="q" maxlength="300" placeholder="taller, in bronze, twelve round it" autocomplete="off"></label><button type="submit" class="act">Change it</button><p class="note" data-tone="none"></p>'), n = f.querySelector('.note'), tell = (t, tone) => { n.textContent = t; n.dataset.tone = tone || ''; };
    f.onsubmit = async e => { e.preventDefault(); const t = f.q.value.trim(); if (!t || S.busy) return; S.cur = id; S.busy = true; S.since = Date.now(); tell('Working on it', 'load'); wait(n, () => S.busy && n.isConnected); say('you', t); let r; try { r = await answer(t, 'change'); } catch (x) { r = { text: why(x) }; } S.busy = false; say('it', r.text, r.acts); tell(r.text, r.made ? '' : 'warn'); if (r.made) f.q.value = ''; };
    box.append(f);
  };

  /* ---------------------------------------------------------------- how to move */
  M.move = box => { const t = $('#tips'), wrap = el('div', 'moving'), touch = matchMedia('(pointer: coarse)').matches, part = (title, cls) => { const s = el('section'); s.append(el('h3', '', title)); const d = t.querySelector('dl.' + cls); if (d) s.append(d.cloneNode(true)); return s; };
    wrap.innerHTML = '<h2>How to move</h2><p class="lead">Walk, Fly and Drive are at the lower left.</p>'; const cols = el('div', 'cols'); cols.append(...(touch ? [part('With your fingers', 'touch'), part('With mouse and keys', 'mouse')] : [part('With mouse and keys', 'mouse'), part('With your fingers', 'touch')])); wrap.append(cols);
    const p = t.querySelector('p'); if (p) wrap.append(el('p', 'says', esc(p.textContent))); wrap.append(el('p', 'fine', 'The scale at the right edge takes you to any height, from the street to orbit.'));
    box.replaceChildren(wrap); };

  /* ---------------------------------------------------------------- about and sources */
  M.about = box => { const wrap = el('div', 'account about'), sec = (title, ...nodes) => { const s = el('section'); s.append(el('h3', '', esc(title)), ...nodes); wrap.append(s); }, n = L.list.length, cam = OW.cam, ver = ((document.querySelector('script[src*="js/menu.js"]') || {}).src || '').split('v=')[1] || '';
    wrap.innerHTML = '<h2>About</h2><p class="lead">The real Earth in your browser, drawn from open data, with what people chose to leave in it.</p>';
    sec('Whom to thank', el('p', '', `${n} layers of data that others publish for everybody.`), btn('All sources and licences', () => { P().close(); OW.ui.sources(); }));
    sec('Mend the map', el('p', '', `Streets and houses come from OpenStreetMap, which anyone may correct: ${H.out(`https://www.openstreetmap.org/#map=${cam.agl > 3000 ? 14 : 18}/${cam.lat.toFixed(5)}/${cam.lon.toFixed(5)}`, 'open this spot there')}.`));
    sec('What is kept about you', el('p', '', `Without an account, nothing. With one, what you add and the letters you write. ${H.out(H.privacy(), 'In full')}.`));
    sec('Something wrong, or an idea', btn('Report a problem', () => P().open('report')), el('p', 'fine', `What others have reported stands ${H.out('https://github.com/FreeOpenWorld/OpenWorld/issues', 'at GitHub')}.`));
    sec('Using the code', el('p', '', `Free for anything that earns no money, under the ${H.out('https://polyformproject.org/licenses/noncommercial/1.0.0', 'PolyForm Noncommercial licence 1.0.0')}. For the rest, ${H.out('https://github.com/FreeOpenWorld/OpenWorld/blob/main/COMMERCIAL.md', 'ask first')}. The data keeps the licences of those who publish it.`));
    sec('How it is made', el('p', '', `Your browser fetches the data and draws the world itself. ${H.out('https://github.com/FreeOpenWorld/OpenWorld', 'The code is on GitHub')}.` + (ver ? ` Version ${esc(ver)}.` : '')));
    box.replaceChildren(wrap); };

  /* ---- this world as one file: where you are, which layers are on, the hour, and a copy of what you wove in ----
     The file is made in the browser and goes nowhere. Opened again here (on any device), it brings back the place, the
     layers and the hour, and offers to put back what it holds of yours and your shelf does not: after leaving and coming
     back, or on another account (putBack in js/weave.js). Files you wove in stay in the browser they were chosen in, or
     lie in the store while you show them, so they are named in the file, not carried in it. */
  const stamp = () => new Date().toISOString().slice(0, 10);
  M.snapshot = () => { const c = OW.cam, t = OW.time, own = signed() && W().own ? W().own().filter(x => x.shelf && x.s).map(x => { const { owner, ...rest } = x.s; return rest; }) : [];
    return { app: 'Open World', kind: 'saved world', made: new Date().toISOString(), from: location.href.split(/[?#]/)[0], view: { lat: +c.lat.toFixed(6), lon: +c.lon.toFixed(6), agl: +c.agl.toFixed(1), heading: Math.round(c.heading), pitch: Math.round(c.pitch) }, place: ($('#where') || {}).textContent || '', layers: [...L.running.keys()].filter(id => { const d = L.byId.get(id); return d && !d.own; }), hour: t.live ? null : +(t.local().getUTCHours() + t.local().getUTCMinutes() / 60).toFixed(2), yours: own }; };
  M.restore = j => { if (!j || j.app !== 'Open World' || !j.view || !isFinite(+j.view.lat) || !isFinite(+j.view.lon)) throw new Error('That file is not a world saved here.'); const v = j.view, want = new Set((Array.isArray(j.layers) ? j.layers : []).filter(id => typeof id === 'string' && L.byId.has(id)).slice(0, 40));
    for (const id of [...L.running.keys()]) { const d = L.byId.get(id); if (d && !d.own && !want.has(id)) L.turnOff(id); } for (const id of want) if (!L.running.has(id)) L.turnOn(id);
    if (typeof j.hour === 'number' && j.hour >= 0 && j.hour < 24) OW.time.set(j.hour); P().close(); OW.go({ lat: +v.lat, lon: +v.lon, agl: Math.min(2e7, Math.max(1.7, +v.agl || 200)), heading: +v.heading || 0, pitch: Math.max(-89, Math.min(60, +v.pitch || -15)) }); return want.size; };
  M.save = box => { const wrap = el('div', 'account about'), note = el('p', 'note'); note.dataset.tone = 'none';
    wrap.innerHTML = '<h2>Save as a file</h2><p class="lead">A small file that brings you back to this view: the place, the layers and the hour.</p>';
    const s1 = el('section'), s2 = el('section'), pick = el('label', 'act'), i = el('input'), ask = el('div', 'putback'), many = n => (n === 1 ? 'one thing' : n + ' things'); ask.hidden = true; i.type = 'file'; i.accept = '.json,application/json'; i.hidden = true; pick.append('Open a saved world', i);
    s1.append(el('h3', '', 'Save'), el('p', '', signed() ? 'It also holds a copy of what you added, but not the pictures and models from your device.' : 'Signed in, it also holds what you added.'),
      btn('Save this world', () => { const j = M.snapshot(), a = el('a'), u = URL.createObjectURL(new Blob([JSON.stringify(j, null, 1)], { type: 'application/json' })); a.href = u; a.download = `open-world-${(j.place || 'view').toLowerCase().replace(/[^a-z0-9\u00c0-\u024f]+/gi, '-').replace(/^-|-$/g, '').slice(0, 40) || 'view'}-${stamp()}.json`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); note.textContent = 'Saved to your downloads.'; note.dataset.tone = ''; }));
    s2.append(el('h3', '', 'Open'), el('p', '', 'If it holds things of yours that are gone from here, you are asked whether to put them back.'), pick, ask);
    i.onchange = async () => { const x = i.files[0]; i.value = ''; if (!x) return; try { if (x.size > 4e6) throw new Error('That file is too large to be a saved world.'); let j; try { j = JSON.parse(await x.text()); } catch (e) { throw new Error('That file could not be read.'); }
        ask.hidden = true; const held = j && j.app === 'Open World' && Array.isArray(j.yours) ? j.yours.length : 0, lost = held && signed() ? W().missing(j.yours) : [];
        if (!lost.length) { M.restore(j); if (held && !signed()) OW.ui.toast(`The file also holds ${many(held)}. Sign in and open it again to put them back`, 9000); return; }
        const say = el('p', '', `It holds ${many(lost.length)} of yours that ${lost.length === 1 ? 'is' : 'are'} gone from here: ${lost.slice(0, 4).map(x => '“' + esc(H.short(x.name, 40)) + '”').join(', ')}${lost.length > 4 ? ' and more' : ''}. Put back, each is private at first.`), both = el('div', 'pair');
        both.append(btn(lost.length === 1 ? 'Put it back' : 'Put them back', async () => { for (const b of both.children) b.disabled = true; say.textContent = 'Putting them back'; let r; try { r = await W().putBack(j.yours); } catch (e) { r = { n: 0, left: lost.length }; } M.restore(j); OW.ui.toast((r.n ? `${r.n === 1 ? 'One thing is' : r.n + ' things are'} back, private` : 'None of it could be put back just now') + (r.n && r.left ? `. ${r.left} could not be` : ''), 9000); }, 'ring next'), btn('Only the view', () => M.restore(j), 'quiet')); ask.replaceChildren(say, both); ask.hidden = false; both.firstChild.focus(); } catch (e) { note.textContent = e.message; note.dataset.tone = 'warn'; } };
    wrap.append(s1, s2, note); box.replaceChildren(wrap); };

  /* ---- support: the one place that says what this costs and how to help ---- */
  M.support = box => { const wrap = el('div', 'account about'), link = H.web(OW.support || '');
    wrap.innerHTML = '<h2>Support this</h2><p class="lead">Made by one person. No advertisements, and nothing about you is sold.</p>';
    const s1 = el('section'), s2 = el('section');
    s1.append(el('h3', '', 'With money'), el('p', '', link ? 'Once, and as much as you like. It keeps this world running and growing.' : 'A way to give will stand here soon.')); if (link) { const a = el('a', 'act', 'Give what you like'); a.href = link; a.target = '_blank'; a.rel = 'noopener noreferrer'; s1.append(a, el('p', 'fine', `A page of Stripe opens, which takes the payment. Open World never gets your card number. <a href="${esc(H.privacy())}#money" target="_blank" rel="noopener noreferrer">What is kept then</a>`)); }
    s2.append(el('h3', '', 'Without money'), el('p', '', `Leave something good here for others to find. Mend the map at ${H.out('https://www.openstreetmap.org/', 'OpenStreetMap')}. Tell somebody. Or write code ${H.out('https://github.com/FreeOpenWorld/OpenWorld', 'on GitHub')}.`));
    wrap.append(s1, s2); box.replaceChildren(wrap); };
})();
