/* Open World: the menu, and the pages behind it that belong to nobody in particular.

   The menu opens from the top right corner, where people look for it: a face when you are signed in, the word Menu when
   you are not. It is a short panel down the right edge, in three groups with plain names: what is yours, what you can
   do here, and what this world is. The things used all the time (a place to go, the layers, how you move, the hour)
   are not in it; they stay in sight on the picture. A click anywhere else, Escape or its own × closes it.

   Every entry opens one page over the world, the same page your profile is (js/profile.js): who or what it is about
   down the left, its parts as tabs across the top.

   What you can do      tiles. One opens at a time and says how the thing goes: in steps, or as the exchange it is
   Make it with words   a conversation. Describe an installation and it is built and set down (js/make.js); say what
                        to change and it changes; ask how something is done. With an AI of your own connected
                        (js/guide.js) it listens more closely; without one the page builds from your words itself
   How to move          what the round ? in the lower right corner shows on a large screen
   About and sources    whom to thank, how to mend the map, what is kept about you, where the code lives        */
(function () {
  'use strict';
  const OW = window.OW, me = OW.me, H = OW.help, esc = H.esc, L = OW.layers, $ = s => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const btn = (text, fn, cls = 'act') => { const b = el('button', cls); b.type = 'button'; b.textContent = text; b.onclick = fn; return b; };
  const W = () => OW.weave, T = () => OW.talk, P = () => OW.profile, K = () => OW.make, signed = () => !!(me && me.user), M = (OW.menu = {});

  /* ---------------------------------------------------------------- the panel at the right edge */
  const side = () => $('#side'), opener = () => $('#who');
  M.items = () => { const u = signed() ? me.user : null, n = u ? W().own().length : 0, k = u && T() ? T().unread : 0;
    return [...(u ? [['Yours', [['things', 'What you wove in', n ? String(n) : ''], ['letters', 'Letters', k ? k + ' new' : '', k > 0], ['account', 'Account', ''], ...(T() && T().keeper ? [['desk', 'The keeper’s desk', '']] : [])]]] : []),
      ['Here', [['can', 'What you can do', ''], ['say', 'Make it with words', ''], ['move', 'How to move', '']]], ['Open World', [['about', 'About and sources', ''], ['privacy', 'What is kept about you', '']]]]; };
  function draw() {
    const s = side(), u = signed() ? me.user : null, top = el('div', 'sideTop'), nav = el('nav'); nav.setAttribute('aria-label', 'Menu');
    top.innerHTML = (u ? (u.pic ? `<img alt="" src="${esc(u.pic)}" referrerpolicy="no-referrer">` : '<i class="logo"></i>') + `<p><b>${esc(u.name)}</b><span>${T() && T().keeper ? 'The keeper of Open World' : 'Signed in with Google'}</span></p>` : '<i class="logo"></i><p><b>Open World</b><span>The real Earth, from open data</span></p>') + '<button type="button" class="ring round" aria-label="Close the menu" title="Close the menu">×</button>';
    { const im = top.querySelector('img'); if (im) im.onerror = () => im.replaceWith(el('i', 'logo')); } top.querySelector('button').onclick = () => M.shut(true);
    for (const [name, list] of M.items()) { const g = el('section'); g.append(el('h3', '', esc(name))); for (const [id, label, cnt, hot] of list) { const b = el(id === 'privacy' ? 'a' : 'button', 'item', `<span>${esc(label)}</span>${cnt ? `<em${hot ? ' class="new"' : ''}>${esc(cnt)}</em>` : ''}`); if (id === 'privacy') { b.href = H.privacy(); b.target = '_blank'; b.rel = 'noopener noreferrer'; } else { b.type = 'button'; b.onclick = () => { M.shut(); P().open(id); }; } g.append(b); } nav.append(g); }
    const foot = el('div', 'sideFoot'); if (u) foot.append(btn('Sign out', () => me.signOut().then(() => M.shut(), () => {}), 'quiet')); else if (me && me.can) foot.append(btn('Sign in', () => { M.shut(); W().enter(() => P().open('things')); }, 'ring next'), el('p', 'fine', 'With an account, what you weave into the world is kept for you. Looking around needs none.'));
    s.replaceChildren(top, nav, foot);
  }
  M.open = () => { const s = side(); if (!s) return; draw(); s.hidden = false; requestAnimationFrame(() => document.body.classList.add('side')); opener().setAttribute('aria-expanded', 'true'); const f = s.querySelector('.item'); if (f) f.focus({ preventScroll: true }); };
  M.shut = back => { const s = side(); if (!s || !document.body.classList.contains('side')) return; document.body.classList.remove('side'); opener().setAttribute('aria-expanded', 'false'); setTimeout(() => { if (!document.body.classList.contains('side')) s.hidden = true; }, 420); if (back) opener().focus({ preventScroll: true }); };
  M.toggle = () => (document.body.classList.contains('side') ? M.shut(true) : M.open());
  document.addEventListener('pointerdown', e => { if (document.body.classList.contains('side') && !e.target.closest('#side, #who')) M.shut(); }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('side')) M.shut(true); });
  if (me) me.watch(() => { if (document.body.classList.contains('side')) draw(); });

  /* ---------------------------------------------------------------- what you can do: tiles */
  M.can = box => {
    const G = OW.guide, l = G.things(), plan = OW.plan, wrap = el('div', 'can'), grid = el('div', 'tiles'), u = signed();
    wrap.innerHTML = `<h2>What you can do here</h2><p class="lead">The world is the same for everybody. What you add to it is yours alone until you open it to others. Choose one to see how it goes.</p>`;
    const shut = () => { for (const a of grid.children) { a.classList.remove('open'); a.firstChild.setAttribute('aria-expanded', 'false'); } };
    for (const t of l) {
      const a = el('article', 'tile' + (t.soon ? ' soon' : '')), head = el('button', 'tileHead', `<small>${esc(G.tag(t))}</small><b>${esc(t.short || t.name)}</b><i class="fold"></i>`), body = el('div', 'tileBody'); head.type = 'button'; head.setAttribute('aria-expanded', 'false');
      const fill = () => {
        body.append(el('h3', '', esc(t.name)), el('p', 'says', esc(t.line)));
        if (t.steps) { const ol = el('ol', 'steps'); for (const s of t.steps) ol.append(el('li', '', esc(s))); body.append(ol); }
        if (t.talk) { const d = el('div', 'goes'); d.setAttribute('aria-label', 'How it goes back and forth'); for (const [who, text] of t.talk) d.append(el('p', who === 'you' ? 'you' : 'it', `<small>${who === 'you' ? 'You' : 'The world'}</small>${esc(text)}`)); body.append(d); }
        body.append(el('p', 'fine', t.soon ? 'Not built yet. This is how it is meant to go' + (t.plus === true ? `, as part of ${esc(plan.name)}` : '') + '.' : typeof t.plus === 'string' ? `Free. With ${esc(plan.name)}: ${esc(t.plus)}.` : 'Free.'));
        if (!t.soon && t.go) { const acts = el('div', 'pair'); acts.append(btn(t.start || 'Start', () => { if (t.id === 'make' || t.id === 'say') return t.go(); P().close(); setTimeout(t.go, 80); }, 'ring next')); body.append(acts); }
      };
      head.onclick = () => { const v = !a.classList.contains('open'); shut(); a.classList.toggle('open', v); head.setAttribute('aria-expanded', v); if (v && !body.childElementCount) fill(); if (v) requestAnimationFrame(() => a.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })); };
      a.append(head, body); grid.append(a);
    }
    wrap.append(grid, el('p', 'fine foot', `Open World is free and stays so. <em>${esc(plan.name)}</em>, a small contribution of ${esc(plan.price)} for the few things that cost its keeper storage, is not on sale yet${plan.preview ? ': until it is, everything that works is open to you' : ''}.${u ? '' : ' Adding things of your own needs an account, so that they are kept for you; looking around needs none.'}`));
    box.replaceChildren(wrap);
  };

  /* ---------------------------------------------------------------- make it with words: a conversation */
  const S = { thread: [], cur: null, busy: false, box: null };
  const say = (who, text, acts) => { S.thread.push({ who, text, acts }); if (S.thread.length > 40) S.thread.splice(0, S.thread.length - 40); };
  const tallOf = plan => Math.max(2, ...plan.parts.map(q => q.at[1] + q.size[1] + (q.ring && q.ring.rise > 0 ? q.ring.rise * q.ring.n : 0)));
  const wideOf = plan => 2 * Math.max(1, ...plan.parts.map(q => Math.hypot(q.at[0], q.at[2]) + (q.ring ? q.ring.r : 0) + Math.max(q.size[0], q.size[2]) / 2));
  /* go and stand before a thing of yours, with its card open: there it can be changed by a few more words */
  M.see = async id => { P().close(); if (!L.running.has(id)) L.turnOn(id); const s = W().docs.get(id), plan = W().plan(id); if (!s || !s.home) return; const at = { lat: +s.home.lat, lon: +s.home.lon, alt: plan ? tallOf(plan) * (s.home.size || 1) : 8, wide: plan ? wideOf(plan) * (s.home.size || 1) : 0 };
    if (!OW.ui.visit(at)) OW.view.canvas.focus({ preventScroll: true });
    for (let k = 0; k < 40; k++) { const on = L.running.get(id), t = on && on.things ? on.things()[0] : null; if (t && t.card) { OW.ui.card(t.card(), at); return; } await OW.net.wait(250); } };
  const connect = { name: 'Connect an AI', go: () => OW.ai.connect().catch(() => {}) };
  /* One sentence in, one answer out, and perhaps a thing made or changed on the way. only: 'change' when the sentence
     comes from the card of a thing, where it can only mean a change to that thing. */
  async function answer(text, only) {
    const A = OW.ai, cur = S.cur && W().plan(S.cur) ? S.cur : (S.cur = null), plan = cur ? W().plan(cur) : null, kind = only && plan ? only : K().intent(text, !!plan); let got = null, note = '';
    if (A && A.ready()) {
      try { const raw = await A.design(text, plan), j = K().parse(raw);
        if (j && j.do === 'answer' && typeof j.text === 'string' && j.text.trim() && !only) return { text: H.short(j.text.trim(), 900) };
        if (j && Array.isArray(j.parts)) { const spec = K().clean(j); if (spec) got = { spec, place: typeof j.place === 'string' && j.place.trim() ? j.place.trim() : null, change: !!plan && (j.do === 'change' || kind === 'change') }; }
        if (!got && kind === 'ask') return { text: H.short(String(raw).trim(), 900) }; /* it answered in plain words after all */
        if (!got) note = 'The AI’s design could not be read, so the page built from your words itself. ';
      } catch (e) { if (kind === 'ask') return { text: A.why(e), acts: /ai-key|no-ai/.test(String(e && e.message)) ? [connect] : null }; note = A.why(e) + ' Meanwhile the page built from your words itself. '; }
    }
    if (!got) {
      if (kind === 'ask') return { text: 'Questions are answered by an AI of your own, and none is connected in this browser. Building needs none: describe what should stand where, for instance “a tribute to the lighthouse keepers, in the middle of the harbour square”.', acts: A && me && me.can ? [connect] : null };
      if (kind === 'change') { const t = K().tweak(plan, text); if (!t) return { text: 'I could not tell what to change. Without an AI the page understands plain words: taller, lower, bigger, smaller, wider, more or fewer round it, a number, a material or colour (bronze, gold, marble, glass, red), glowing, turning, floating, standing still.' + (A && !A.ready() ? ' With an AI of your own connected, say it any way you like.' : ''), acts: A && !A.ready() ? [connect] : null }; got = { spec: { ...t.plan, title: plan.title, plaque: plan.plaque }, change: true, did: t.did }; }
      else got = { spec: K().compose(text) };
    }
    if (!signed()) return { text: 'It is designed. To set it down in the world, sign in first, so that it is kept for you and follows you to every device.', acts: [{ name: 'Sign in', go: () => W().enter(() => { P().open('say'); send(text); }) }] };
    if (got.change) { await W().remake(cur, got.spec, text); return { text: note + (got.did ? 'Changed: ' + got.did.join(', ') + '.' : `Changed. It is now “${got.spec.title}”, of ${K().count(got.spec)} shapes.`) + ' Say what else should be different, or go and look.', acts: [{ name: 'Take me there', go: () => M.see(cur) }], made: cur }; }
    const asked = got.place, at = asked ? await K().find(asked, true) : await K().place(text), id = await W().make(got.spec, { words: text, at }); S.cur = id;
    return { text: note + `Built “${got.spec.title}” from ${K().count(got.spec)} simple shapes and set it down ${at ? 'at ' + at.name : 'where you were looking'}${asked && !at ? ` (I could not find “${H.short(asked, 40)}” on the map)` : ''}. It is private: only you see it, until you open it to every visitor under What you wove in. Say what should be different: taller, in bronze, more figures round it.`, acts: [{ name: 'Take me there', go: () => M.see(id) }, { name: 'Who may see it', quiet: true, go: () => P().open('things', { id }) }], made: id, fresh: true };
  }
  const why = e => { const m = String((e && e.message) || e); return m.startsWith('say:') ? m.slice(4) : /signed-out/.test(m) ? 'You were signed out meanwhile. Sign in again and say it once more.' : /HTTP 4/.test(m) ? 'The shelf did not take it. Try again in a moment.' : 'That did not work. Try again in a moment.'; };
  async function send(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 400); if (!text || S.busy) return; say('you', text); S.busy = true; paint(); let r;
    try { r = await answer(text); } catch (e) { r = { text: why(e) }; } S.busy = false; say('it', r.text, r.acts); paint();
    if (r.fresh && r.made) { OW.ui.toast(`Set down. Its card lets you change it with a few more words.`, 6500); M.see(r.made); } /* the first sight of a new thing is the thing itself, not a line about it */
  }
  function paint() {
    const box = S.box; if (!box || !box.isConnected) return; const th = box.querySelector('.thread'), A = OW.ai, st = box.querySelector('.aiState'); if (!th) return;
    th.replaceChildren(...S.thread.map(t => { const p = el('div', t.who === 'you' ? 'you' : 'it'); p.append(el('small', '', t.who === 'you' ? 'You' : 'The world'), el('p', '', esc(t.text))); if (t.acts && t.acts.length) { const a = el('div', 'pair'); for (const x of t.acts) a.append(btn(x.name, x.go, x.quiet ? 'quiet' : 'act')); p.append(a); } return p; }));
    if (S.busy) th.append(el('div', 'it busy', '<small>The world</small><p>Working on it</p>'));
    const cur = S.cur && W().docs.get(S.cur); box.querySelector('.about').textContent = cur ? `You are talking about “${cur.name}”. Say what should be different, or describe something new.` : '';
    st.replaceChildren(); if (A && A.ready()) st.append(el('span', '', 'An AI of your own is connected in this browser. '), btn('Disconnect', () => { A.forget(); paint(); }, 'quiet')); else if (A && me && me.can) st.append(el('span', '', 'No AI is connected: the page builds from your words by itself, and cannot answer questions. '), btn('Connect an AI of your own', () => { st.firstChild.textContent = 'Going to OpenRouter '; A.connect().catch(() => { st.firstChild.textContent = 'That did not work in this browser. '; }); }, 'quiet'));
    th.scrollTop = th.scrollHeight; const i = box.querySelector('textarea'); if (i) i.disabled = S.busy;
  }
  M.say = (box, o) => {
    const A = OW.ai; if (o && o.id && W().plan(o.id)) { S.cur = o.id; say('it', `What should be different about “${W().docs.get(o.id).name}”?`); }
    if (A && A.fresh) { A.fresh = false; say('it', 'Your OpenRouter account is connected, and stays connected in this browser until you disconnect it. A free model there now reads what you write here.'); } if (A && A.failed) { A.failed = false; say('it', 'OpenRouter did not hand over a key, so no AI is connected. You can try again; building from words works without one.'); }
    const wrap = el('div', 'saying one'); S.box = wrap;
    wrap.innerHTML = '<h2>Make it with words</h2><p class="lead">Describe something that should stand somewhere, and it is built from simple shapes and set down there. Then say what should be different. Or ask how something is done here.</p><p class="aiState fine"></p><div class="thread" aria-live="polite"></div><p class="about fine"></p>' +
      '<form class="sayForm"><textarea name="q" rows="2" maxlength="400" placeholder="A tribute to the lighthouse keepers, in the middle of the harbour square" aria-label="Say what should stand where, what to change, or ask a question"></textarea><button type="submit" class="ring next">Say it</button></form>' +
      '<div class="tries"></div><p class="fine">A thing made here is private until you open it to others. What you write goes to nobody unless an AI of your own is connected: then it goes to OpenRouter and the free model it picks, under your account there and their terms, so write nothing private. <a href="https://openrouter.ai/" target="_blank" rel="noopener noreferrer">OpenRouter</a> is free to join and allows 50 free questions a day. The connection is kept in this browser until you disconnect it.</p>';
    const f = wrap.querySelector('form'), q = f.q, tries = wrap.querySelector('.tries'); f.onsubmit = e => { e.preventDefault(); const t = q.value; q.value = ''; send(t); }; q.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } };
    if (!S.thread.length) for (const t of ['A tribute to those who kept the lights on, with twelve figures in a ring', 'A gate of light, in gold', 'A tower of time: a spiral in glass, turning', 'How do I hang my photos as an exhibition?']) tries.append(btn(t, () => { q.value = t; q.focus(); }, 'quiet'));
    box.replaceChildren(wrap); paint(); if (matchMedia('(pointer: fine)').matches) q.focus({ preventScroll: true });
  };
  /* on the card of an installation of your own, where you stand before it: a few more words change it while you watch */
  M.reword = (box, id) => {
    const f = el('form', 'reword', '<label><span>Change it with words</span><input type="text" name="q" maxlength="300" placeholder="taller, in bronze, twelve round it" autocomplete="off"></label><button type="submit" class="act">Change it</button><p class="note" data-tone="none"></p>'), n = f.querySelector('.note'), tell = (t, tone) => { n.textContent = t; n.dataset.tone = tone || ''; };
    f.onsubmit = async e => { e.preventDefault(); const t = f.q.value.trim(); if (!t || S.busy) return; S.cur = id; S.busy = true; tell('Working on it', 'load'); say('you', t); let r; try { r = await answer(t, 'change'); } catch (x) { r = { text: why(x) }; } S.busy = false; say('it', r.text, r.acts); tell(r.text.split(' Say what else')[0], r.made ? '' : 'warn'); if (r.made) f.q.value = ''; };
    box.append(f);
  };

  /* ---------------------------------------------------------------- how to move */
  M.move = box => { const t = $('#tips'), wrap = el('div', 'moving'), touch = matchMedia('(pointer: coarse)').matches, part = (title, cls) => { const s = el('section'); s.append(el('h3', '', title)); const d = t.querySelector('dl.' + cls); if (d) s.append(d.cloneNode(true)); return s; };
    wrap.innerHTML = '<h2>How to move</h2><p class="lead">On foot, flying or by car, anywhere on Earth. The three buttons at the lower left change between them at any moment.</p>'; const cols = el('div', 'cols'); cols.append(...(touch ? [part('With your fingers', 'touch'), part('With mouse and keys', 'mouse')] : [part('With mouse and keys', 'mouse'), part('With your fingers', 'touch')])); wrap.append(cols);
    const p = t.querySelector('p'); if (p) wrap.append(el('p', 'says', esc(p.textContent))); wrap.append(el('p', 'fine', 'The scale at the right edge is how high you are: a click on one of its stops takes you to that height, from the street to orbit. The round needle at the top turns the picture north.'));
    box.replaceChildren(wrap); };

  /* ---------------------------------------------------------------- about and sources */
  M.about = box => { const wrap = el('div', 'account about'), sec = (title, ...nodes) => { const s = el('section'); s.append(el('h3', '', esc(title)), ...nodes); wrap.append(s); }, n = L.list.length, cam = OW.cam, ver = ((document.querySelector('script[src*="js/menu.js"]') || {}).src || '').split('v=')[1] || '';
    wrap.innerHTML = '<h2>About this world</h2><p class="lead">Open World is the real Earth in a browser window, drawn only from open data: maps, heights, photographs from the air, the weather of this minute, and what people chose to leave in it.</p>';
    sec('Whom to thank', el('p', '', `${n} layers, each from a source that publishes its data for everybody. A few are free for personal use only, and say so.`), btn('All sources and licences', () => { P().close(); OW.ui.sources(); }));
    sec('Mend the map', el('p', '', `Streets and houses come from OpenStreetMap, which anyone may correct. ${H.out(`https://www.openstreetmap.org/#map=${cam.agl > 3000 ? 14 : 18}/${cam.lat.toFixed(5)}/${cam.lon.toFixed(5)}`, 'Open the spot you are at there')}.`));
    sec('What is kept about you', el('p', '', `Looking around keeps nothing. With an account, what you weave in and the letters you write are kept in a database in the European Union. ${H.out(H.privacy(), 'What this world knows about you, in full')}.`));
    sec('Something wrong, or an idea', el('p', '', `${H.out('https://github.com/ranaji10/OpenWorld/issues', 'Tell us on GitHub')}. A hole in its safety is reported in private: ${H.out('https://github.com/ranaji10/OpenWorld/security', 'how to report one')}.`));
    sec('How it is made', el('p', '', `Plain files, no server of its own: your browser fetches the data from those who publish it and draws the world itself. ${H.out('https://github.com/ranaji10/OpenWorld', 'The code is on GitHub')}.` + (ver ? ` This is version ${esc(ver)}.` : '')));
    box.replaceChildren(wrap); };
})();
