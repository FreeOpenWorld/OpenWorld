/* Open World: one step back, wherever one is.

   Whatever lies over the world is a step: the menu, a page behind it, a page opened out of that page, a form, the next question of a form, on a touch screen also a card
   and the list of layers. Back takes away the last of them and no more. That is what the arrow at the head of a page does (js/profile.js), what the left button at the foot
   of a phone does, and what the Back of the phone or of the browser does: all three the same. Until 31 December 2026 a page was one step however far one had gone into it,
   so from a journal one had found on a shelf Back led out into the world.

   The browser's history holds as many entries more as there are steps. Each is added at the touch that opened the step: if a page adds one after the browser's own Back and
   before anybody has touched it, the browser takes all of them for a trap, and the next Back leaves the site (tried in Brave on 31 December 2026). So Back never leads to where more
   entries are needed than are left. What was left for a thing in the world, a page three steps deep, keeps its three steps while one flies there and while its card stands open.
   Whoever closes things by their own buttons has the entries taken away as well, so that Back afterwards does what it always did.

   The address stays what it was: going back would bring up the older one, with the spot one was at when the thing was opened, and the
   page would fly there. OW.back.note() is told whenever the address is written anew (js/ui.js).

   What this follows is in DESIGN.md.

   OW.back.step()   one step back; false if nothing was open       OW.back.look()   something was opened or closed that no element tells of
   OW.back.steps(c) how many steps a card is: itself, where it counts as one, and what lies behind it (c.deep)                                */
(function () {
  'use strict';
  const OW = window.OW, $ = s => document.querySelector(s), B = (OW.back = {}), touch = matchMedia('(pointer: coarse)');
  const ask = d => { const e = new Event('cancel', { cancelable: true }); if (d.dispatchEvent(e)) d.close(); }, seen = q => { const e = $(q); return !!e && !e.hidden; };
  /* the pages in the order in which they were opened: the last one lies on top, wherever it stands in index.html */
  const pile = [], piled = () => { const l = [...document.querySelectorAll('dialog[open]')]; for (const d of l) if (!pile.includes(d)) pile.push(d); for (let i = pile.length - 1; i >= 0; i--) if (!l.includes(pile[i])) pile.splice(i, 1); return [...pile].reverse(); };
  /* A form or a panel that was opened out of a page leads back to that page, at the spot one had come to on it: from is where that was (OW.profile.left) */
  const behind = e => (e && e.from ? e.from.trail.length + 1 : 0), leave = (e, shut) => { const g = e.from; e.from = null; shut(); if (g && !(e.open || (e.id === 'making' && !e.hidden))) OW.profile.resume(g); else if (g) e.from = g; };
  /* a card is a step of its own on a touch screen, where it covers half the picture; elsewhere only if something lies behind it */
  B.steps = c => (touch.matches || c.back ? 1 : 0) + (c.deep !== undefined ? c.deep : c.back && touch.matches ? 1 : 0);
  /* what is open, the uppermost first: [how to take one step back in it, how many steps it is deep] */
  const open = () => {
    const l = piled().map(d => (d.id !== 'profile' ? [() => leave(d, () => ask(d)), 1 + behind(d)] : d.dataset.at !== 'page' ? [() => ask(d), 1] : [() => (d.dataset.index === 'open' ? OW.menu.shut() : OW.profile.back()), OW.profile.depth() + (d.dataset.index === 'open' ? 1 : 0)]));
    if (seen('#making')) { const p = $('#making'), S = OW.steps && OW.steps.on ? OW.steps : OW.avatar; l.push([() => { if (!S.back()) leave(p, () => S.end()); }, 1 + S.at() + behind(p)]); } if (seen('#furnish')) l.push([() => OW.furnish.end(), 1]); const P = OW.profile, c = seen('#card') ? OW.ui.open : null, card = c ? [() => (c.back ? c.back() : OW.ui.card(null)), B.steps(c)] : null, page = !l.length && P && P.behind ? P.behind() : null; /* on the way from a page to a thing that stood on it */
    if (touch.matches) { if ($('#foot').classList.contains('open')) l.push([() => $('#credits .shut').click(), 1]); if (card) l.push(card); if (document.body.classList.contains('menu')) l.push([() => OW.ui.sheet(false), 1]); } else if (c && c.back) l.push(card); if (page) l.unshift([() => P.resume(page), 1 + P.deep(page)]); return l; };
  B.step = () => { const l = open(); if (!l.length) return false; l[0][0](); setTimeout(look, 0); return true; };
  /* depth: how many entries of ours the history holds. own: a way back that we go ourselves is under way. at: the address as it was written last */
  let depth = history.state && history.state.openworld ? Math.max(1, history.state.n | 0) : 0, late = 0, own = 0, at = location.href, felt = true; /* touched since the browser's own Back */ const wants = () => open().reduce((n, x) => n + x[1], 0);
  B.note = () => { at = location.href; };
  const keep = () => { if (location.href !== at) try { history.replaceState(history.state, '', at); } catch (e) { /* a page opened from disk */ } };
  const look = (B.look = () => {
    if (own) return; /* looked at again when it has arrived */ const n = wants();
    if (n >= depth) { clearTimeout(late); late = 0; if (!felt) return; /* at the next touch */ try { B.note(); while (depth < n) { history.pushState({ openworld: 'open', n: depth + 1 }, '', at); depth++; } } catch (e) { /* then Back does what it always did */ } return; }
    /* one thing often closes because the next opens: that is no step back */
    if (!late) late = setTimeout(() => { late = 0; const n1 = wants(); if (own || n1 >= depth) return look(); const k = depth - n1; own++; B.note(); history.go(-k); setTimeout(() => { if (own) { own = 0; look(); } }, 1500); }, 400); });
  addEventListener('popstate', e => { const n = e.state && e.state.openworld ? Math.max(1, e.state.n | 0) : 0, k = depth - n; depth = n; keep(); if (own) own = 0; else { felt = false; for (let i = 0; i < k; i++) { const l = open(); if (l.length) l[0][0](); } } setTimeout(look, 0); });
  for (const e of ['pointerup', 'mousedown', 'keydown', 'click']) addEventListener(e, () => { if (!felt) { felt = true; setTimeout(look, 0); } }, { capture: true, passive: true });
  const w = new MutationObserver(look); for (const e of document.querySelectorAll('dialog')) w.observe(e, { attributes: true, attributeFilter: ['open', 'data-index', 'data-at'] }); for (const q of ['#making', '#furnish', '#card']) if ($(q)) w.observe($(q), { attributes: true, attributeFilter: ['hidden', 'class'] }); w.observe(document.body, { attributes: true, attributeFilter: ['class'] }); if ($('#foot')) w.observe($('#foot'), { attributes: true, attributeFilter: ['class'] });
  /* a form that is closed for good is no longer on the way from anywhere; what it opens itself, in the same moment, still is */
  { const l = $('#loom'); if (l) l.addEventListener('close', () => { const f = l.from; setTimeout(() => { if (!l.open && l.from === f) l.from = null; }, 900); }); }
  if (depth) setTimeout(look, 3000); /* the page was loaded anew while something was open */
})();
