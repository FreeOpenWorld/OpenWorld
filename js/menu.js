/* Open World: the menu, and the pages behind it that belong to nobody in particular.

   The menu opens from the top right corner, where people look for it: a face when you are signed in, the word Menu when
   you are not. It is a short panel down the right edge, in three groups with plain names: what is yours, what you can
   do here, and what this world is. The things used all the time (a place to go, the layers, how you move, the hour)
   are not in it; they stay in sight on the picture. A click anywhere else, Escape or its own × closes it.

   Every entry opens one page over the world, the same page your profile is (js/profile.js): who or what it is about
   down the left, its parts as tabs across the top.

   What you can do      tiles. One opens at a time and says how the thing goes: in steps, or as the exchange it is
   Make it with words   a conversation. Describe an installation and it is built and set down (js/make.js); say what
                        to change and it changes; ask how something is done. Nothing can be written there until
                        the visitor's own OpenRouter account is connected (js/guide.js). Should that AI fail in the
                        middle, the page builds from the words itself and says so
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
      ['Here', [['can', 'What you can do', ''], ['say', 'Make it with words', ''], ['move', 'How to move', '']]], ['Open World', [['about', 'About and sources', ''], ['save', 'Save this world as a file', ''], ['support', 'Support this', ''], ['privacy', 'What is kept about you', '']]]]; };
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
  /* The same from a tile and from an answer to a question: this page steps aside first, or the thing would begin behind it */
  const begin = t => { if (t.id === 'make' || t.id === 'say') return t.go(); P().close(); setTimeout(t.go, 80); };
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
        if (!t.soon && t.go) { const acts = el('div', 'pair'); acts.append(btn(t.start || 'Start', () => begin(t), 'ring next')); body.append(acts); }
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
  const wait = (p, on) => { const t0 = S.since || Date.now(), say1 = () => { const s = Math.round((Date.now() - t0) / 1000); p.textContent = s < 7 ? 'Working on it' : `Working on it, ${s} seconds so far. Free models can be slow at busy hours`; }; say1(); const t = setInterval(() => { if (on()) say1(); else clearInterval(t); }, 1000); };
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
        if (!got) note = 'The AI’s design could not be read, so the page built from your words itself. ';
      } catch (e) { if (kind === 'ask') return { text: A.why(e), acts: /ai-key|no-ai/.test(String(e && e.message)) ? [connect] : null }; note = A.why(e) + ' Meanwhile the page built from your words itself. '; }
    }
    if (!got) {
      if (!(A && A.ready())) return { text: 'Connect your OpenRouter account first. Until then nothing can be written here.', acts: A ? [connect] : null }; /* the form is closed until then; this is the door behind the door */
      if (kind === 'ask') return { text: 'The AI gave no answer that could be read. Ask once more.' };
      if (kind === 'change') { const t = K().tweak(plan, text); if (!t) return { text: note + 'I could not tell what to change. Say it once more, or in plain words: taller, lower, bigger, smaller, wider, more or fewer round it, a number, a material or colour (bronze, gold, marble, glass, red), glowing, turning, floating, standing still.' }; got = { spec: { ...t.plan, title: plan.title, plaque: plan.plaque }, change: true, did: t.did }; }
      else got = { spec: K().compose(text) };
    }
    if (!signed()) return { text: 'It is designed. To set it down in the world, sign in first, so that it is kept for you and follows you to every device.', acts: [{ name: 'Sign in', go: () => W().enter(() => { P().open('say'); send(text); }) }] };
    if (got.change) { await W().remake(cur, got.spec, text); return { text: note + (got.did ? 'Changed: ' + got.did.join(', ') + '.' : `Changed. It is now “${got.spec.title}”, of ${K().count(got.spec)} shapes.`) + ' Say what else should be different, or go and look.', acts: [{ name: 'Take me there', go: () => M.see(cur) }], made: cur }; }
    const asked = got.place, at = asked ? await K().find(asked, true) : await K().place(text), id = await W().make(got.spec, { words: text, at }); S.cur = id;
    return { text: note + `Built “${got.spec.title}” from ${K().count(got.spec)} simple shapes and set it down ${at ? 'at ' + at.name : 'where you were looking'}${asked && !at ? ` (I could not find “${H.short(asked, 40)}” on the map)` : ''}. It is private: only you see it, until you open it to every visitor under What you wove in. Say what should be different: taller, in bronze, more figures round it, or give the address of a picture to hang beside it.`, acts: [{ name: 'Take me there', go: () => M.see(id) }, { name: 'Who may see it', quiet: true, go: () => P().open('things', { id }) }], made: id, fresh: true };
  }
  const why = e => { const m = String((e && e.message) || e); return m.startsWith('say:') ? m.slice(4) : /signed-out/.test(m) ? 'You were signed out meanwhile. Sign in again and say it once more.' : /HTTP 4/.test(m) ? 'The shelf did not take it. Try again in a moment.' : 'That did not work. Try again in a moment.'; };
  async function send(text) {
    text = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 400); if (!text || S.busy) return; S.since = Date.now(); if (!(OW.ai && OW.ai.ready())) { paint(); return; } /* no words before an AI of the visitor's own is connected */ say('you', text); S.busy = true; paint(); let r;
    try { r = await answer(text); } catch (e) { r = { text: why(e) }; } S.busy = false; say('it', r.text, r.acts); paint();
    if (r.fresh && r.made) { OW.ui.toast(`Set down. Its card lets you change it with a few more words.`, 6500); M.see(r.made); } /* the first sight of a new thing is the thing itself, not a line about it */
  }
  function paint() {
    const box = S.box; if (!box || !box.isConnected) return; const th = box.querySelector('.thread'), A = OW.ai, st = box.querySelector('.aiState'), on = !!(A && A.ready()); if (!th) return; box.dataset.on = on ? '1' : '0';
    th.replaceChildren(...S.thread.map(t => { const p = el('div', t.who === 'you' ? 'you' : 'it'); p.append(el('small', '', t.who === 'you' ? 'You' : 'The world'), el('p', '', esc(t.text))); if (t.acts && t.acts.length) { const a = el('div', 'pair'); for (const x of t.acts) a.append(btn(x.name, x.go, x.quiet ? 'quiet' : 'act')); p.append(a); } return p; }));
    if (S.busy) { const w = el('div', 'it busy', '<small>The world</small><p></p>'), p = w.lastChild; th.append(w); wait(p, () => S.busy && p.isConnected); }
    const cur = S.cur && W().docs.get(S.cur); box.querySelector('.about').textContent = cur ? `You are talking about “${cur.name}”. Say what should be different, or describe something new.` : '';
    /* who reads your words is said in one plain line, with a light that is on or off, so that nobody has to guess */
    st.replaceChildren(); st.dataset.on = A && A.ready() ? '1' : '0';
    if (A && A.ready()) st.append(el('b', '', 'Your AI is connected'), el('span', '', ' An AI model at OpenRouter reads what you write here, on your free account there. '), btn('Disconnect', () => { A.forget(); paint(); }, 'quiet'));
    else if (A && A.pending) st.append(el('b', '', 'Connecting'), el('span', '', ' OpenRouter has sent you back. The connection is being made, which takes a moment. '));
    else if (A) st.append(el('b', '', 'Connect your OpenRouter account to write here'), el('span', '', ' An AI of your own reads what you write on this page, so the box below opens once it is connected. An account there is free, and connecting takes one click. '), btn('Connect OpenRouter', () => { st.querySelector('span').textContent = ' Going to OpenRouter '; A.connect().catch(() => { st.querySelector('span').textContent = ' That did not work in this browser. '; }); }, 'ring next'));
    th.scrollTop = th.scrollHeight; const i = box.querySelector('textarea'), go = box.querySelector('.sayForm button'); if (i) { i.disabled = S.busy || !on; i.placeholder = on ? 'A tribute to the lighthouse keepers, in the middle of the harbour square' : 'Connect your OpenRouter account above, then write here'; if (!on) i.value = ''; } if (go) go.disabled = S.busy || !on; for (const b of box.querySelectorAll('.tries button')) b.disabled = !on;
  }
  M.paint = () => paint();
  M.say = (box, o) => {
    const A = OW.ai; if (o && o.id && W().plan(o.id)) { S.cur = o.id; say('it', `What should be different about “${W().docs.get(o.id).name}”?`); }
    if (A && A.fresh) { A.fresh = false; say('it', 'Your OpenRouter account is connected, and stays connected in this browser until you disconnect it. A free model there now reads what you write here.'); } if (A && A.failed) { const how = A.failed; A.failed = false; if (!A.ready()) say('it', how === 'left' ? 'You came back from OpenRouter without connecting. Nothing has changed; connect whenever you like.' : 'OpenRouter did not hand over a key, so no AI is connected. Connect once more to write here.'); }
    const wrap = el('div', 'saying one'); S.box = wrap;
    wrap.innerHTML = '<h2>Make it with words</h2><p class="lead">Describe an installation: something that should stand somewhere. An AI of your own designs it from simple shapes, and it is set down there. Then say what should be different. Or ask how something is done here.</p><p class="aiState fine"></p><div class="thread" aria-live="polite"></div><p class="about fine"></p>' +
      '<form class="sayForm"><textarea name="q" rows="2" maxlength="400" placeholder="A tribute to the lighthouse keepers, in the middle of the harbour square" aria-label="Say what should stand where, what to change, or ask a question"></textarea><button type="submit" class="ring next">Say it</button></form>' +
      '<div class="tries"></div><details class="how"><summary>Who does the work</summary><p><b>Why an account at OpenRouter:</b> Open World has no AI and no computers of its own, so the AI that reads your words is one you bring. Until it is connected, nothing can be written here.</p><p><b>Once it is connected,</b> your sentence goes to <a href="https://openrouter.ai/" target="_blank" rel="noopener noreferrer">OpenRouter</a>, and a free AI model there writes the plan or the answer. That thinking runs on their computers and counts against your own free allowance there (50 questions a day), never against anybody else’s. The plan comes back as a list of shapes, and your device builds them. So write nothing private.</p><p><b>If the AI fails</b> (its daily allowance is used up, or its answer cannot be read), this page turns your sentence into shapes itself, on your own device, and says that it did.</p><p>Open World has no computers of its own in between, and a thing made here is private until you open it to others.</p></details>';
    const f = wrap.querySelector('form'), q = f.q, tries = wrap.querySelector('.tries'); f.onsubmit = e => { e.preventDefault(); const t = q.value; q.value = ''; send(t); }; q.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); f.requestSubmit(); } };
    if (!S.thread.length) for (const t of ['A tribute to those who kept the lights on, with twelve figures in a ring', 'A gate of light, in gold', 'A tower of time: a spiral in glass, turning', 'How do I hang my photos as an exhibition?']) tries.append(btn(t, () => { q.value = t; q.focus(); }, 'quiet'));
    box.replaceChildren(wrap); paint(); if (matchMedia('(pointer: fine)').matches) q.focus({ preventScroll: true });
  };
  /* on the card of an installation of your own, where you stand before it: a few more words change it while you watch */
  M.reword = (box, id) => {
    if (!(OW.ai && OW.ai.ready())) { const p = el('div', 'reword'); p.append(el('p', 'fine', 'Changing it with words needs your OpenRouter account, which is not connected in this browser.'), btn('Connect OpenRouter', () => P().open('say', { id }))); box.append(p); return; }
    const f = el('form', 'reword', '<label><span>Change it with words</span><input type="text" name="q" maxlength="300" placeholder="taller, in bronze, twelve round it" autocomplete="off"></label><button type="submit" class="act">Change it</button><p class="note" data-tone="none"></p>'), n = f.querySelector('.note'), tell = (t, tone) => { n.textContent = t; n.dataset.tone = tone || ''; };
    f.onsubmit = async e => { e.preventDefault(); const t = f.q.value.trim(); if (!t || S.busy) return; S.cur = id; S.busy = true; S.since = Date.now(); tell('Working on it', 'load'); wait(n, () => S.busy && n.isConnected); say('you', t); let r; try { r = await answer(t, 'change'); } catch (x) { r = { text: why(x) }; } S.busy = false; say('it', r.text, r.acts); tell(r.text.split(' Say what else')[0], r.made ? '' : 'warn'); if (r.made) f.q.value = ''; };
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
    sec('Something wrong, or an idea', el('p', '', `${H.out('https://github.com/FreeOpenWorld/OpenWorld/issues', 'Tell us on GitHub')}. A hole in its safety is reported in private: ${H.out('https://github.com/FreeOpenWorld/OpenWorld/security', 'how to report one')}.`));
    sec('Using the code', el('p', '', `The code may be read, run, changed and shared for any purpose that earns no money, under the ${H.out('https://polyformproject.org/licenses/noncommercial/1.0.0', 'PolyForm Noncommercial licence 1.0.0')}. To use it for something that earns money, ask first: that is by agreement, for a share. ${H.out('https://github.com/FreeOpenWorld/OpenWorld/blob/main/COMMERCIAL.md', 'How to ask')}. The data keeps the licences of those who publish it.`));
    sec('How it is made', el('p', '', `Plain files, no server of its own: your browser fetches the data from those who publish it and draws the world itself. ${H.out('https://github.com/FreeOpenWorld/OpenWorld', 'The code is on GitHub')}.` + (ver ? ` This is version ${esc(ver)}.` : '')));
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
    wrap.innerHTML = '<h2>This world as a file</h2><p class="lead">One small file that holds where you stand, which layers are on and the hour you set. Open it here again, on this device or another, and you are back in the same view.</p>';
    const s1 = el('section'), s2 = el('section'), pick = el('label', 'act'), i = el('input'), ask = el('div', 'putback'), many = n => (n === 1 ? 'one thing' : n + ' things'); ask.hidden = true; i.type = 'file'; i.accept = '.json,application/json'; i.hidden = true; pick.append('Open a saved world', i);
    s1.append(el('h3', '', 'Save'), el('p', '', signed() ? 'The file also carries a copy of what you wove in (notes, streams, installations), which can be put back from it later. Files you chose from this device are only named in it, not carried in it.' : 'Signed in, the file would also carry a copy of what you wove in.'),
      btn('Save this world', () => { const j = M.snapshot(), a = el('a'), u = URL.createObjectURL(new Blob([JSON.stringify(j, null, 1)], { type: 'application/json' })); a.href = u; a.download = `open-world-${(j.place || 'view').toLowerCase().replace(/[^a-z0-9\u00c0-\u024f]+/gi, '-').replace(/^-|-$/g, '').slice(0, 40) || 'view'}-${stamp()}.json`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); note.textContent = 'Saved to your downloads. The file went nowhere else.'; note.dataset.tone = ''; }));
    s2.append(el('h3', '', 'Open'), el('p', '', 'Choose a file saved here. It brings back the place, the layers and the hour. If it holds things of yours that are no longer on your shelf, you are asked whether to put them back. Nothing in it is run.'), pick, ask);
    i.onchange = async () => { const x = i.files[0]; i.value = ''; if (!x) return; try { if (x.size > 4e6) throw new Error('That file is too large to be a saved world.'); let j; try { j = JSON.parse(await x.text()); } catch (e) { throw new Error('That file could not be read.'); }
        ask.hidden = true; const held = j && j.app === 'Open World' && Array.isArray(j.yours) ? j.yours.length : 0, lost = held && signed() ? W().missing(j.yours) : [];
        if (!lost.length) { M.restore(j); if (held && !signed()) OW.ui.toast(`The file also holds ${many(held)} of whoever saved it. Sign in and open it again to put them back`, 9000); return; }
        const say = el('p', '', `It also holds ${many(lost.length)} of yours that ${lost.length === 1 ? 'is' : 'are'} not on your shelf: ${lost.slice(0, 4).map(x => '“' + esc(H.short(x.name, 40)) + '”').join(', ')}${lost.length > 4 ? ' and more' : ''}. Put back, each is private at first.`), both = el('div', 'pair');
        both.append(btn(lost.length === 1 ? 'Put it back' : 'Put them back', async () => { for (const b of both.children) b.disabled = true; say.textContent = 'Putting them back'; let r; try { r = await W().putBack(j.yours); } catch (e) { r = { n: 0, left: lost.length }; } M.restore(j); OW.ui.toast((r.n ? `${r.n === 1 ? 'One thing is' : r.n + ' things are'} back on your shelf, private: under What you wove in you open ${r.n === 1 ? 'it' : 'them'} to others` : 'None of it could be put back just now') + (r.n && r.left ? `. ${r.left} could not be: your shelf holds no more of that kind, or it could not be kept` : ''), 9000); }, 'ring next'), btn('Only the view', () => M.restore(j), 'quiet')); ask.replaceChildren(say, both); ask.hidden = false; both.firstChild.focus(); } catch (e) { note.textContent = e.message; note.dataset.tone = 'warn'; } };
    wrap.append(s1, s2, note); box.replaceChildren(wrap); };

  /* ---- support: the one place that says what this costs and how to help ---- */
  M.support = box => { const wrap = el('div', 'account about'), link = H.web(OW.support || '');
    wrap.innerHTML = '<h2>Support this</h2><p class="lead">Open World is made by one person and costs nothing to visit. It has no advertisements and sells nothing about you.</p>';
    const s1 = el('section'), s2 = el('section');
    s1.append(el('h3', '', 'With money'), el('p', '', link ? 'If this world is worth something to you, you can give what you like. It goes to keeping it running and growing.' : 'A way to give is being set up and will stand here. Until then, the other ways below help just as much.')); if (link) { const a = el('a', 'act', 'Give what you like'); a.href = link; a.target = '_blank'; a.rel = 'noopener noreferrer'; s1.append(a, el('p', 'fine', 'This opens the payment page of the service that handles it. Open World never sees your card.')); }
    s2.append(el('h3', '', 'Without money'), el('p', '', `Leave something good in the world for others to find. Mend the map where it is wrong: ${H.out('https://www.openstreetmap.org/', 'OpenStreetMap')} is where the streets and houses come from. Tell somebody about this place. And if you write code, ${H.out('https://github.com/FreeOpenWorld/OpenWorld', 'the project is on GitHub')}.`));
    wrap.append(s1, s2); box.replaceChildren(wrap); };
})();
