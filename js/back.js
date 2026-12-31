/* Open World: the Back of a phone (and of a browser) closes what is open, instead of leaving the site.

   Whatever lies over the world (the menu, a page, a form, on a touch screen also a card and the list of layers) counts as one step.
   While something is open the browser's history holds one entry more. Back takes it away again, and what lies uppermost is closed. Whoever closes it by its
   own button has the entry taken away as well, so that Back afterwards does what it always did.

   The address stays what it was: going back would bring up the older one, with the spot one was at when the thing was opened, and the
   page would fly there. OW.back.note() is told whenever the address is written anew (js/ui.js).                                       */
(function () {
  'use strict';
  const OW = window.OW, $ = s => document.querySelector(s), B = (OW.back = {}), touch = matchMedia('(pointer: coarse)');
  const ask = d => { const e = new Event('cancel', { cancelable: true }); if (d.dispatchEvent(e)) d.close(); }, seen = q => { const e = $(q); return !!e && !e.hidden; };
  /* the pages in the order in which they were opened: the last one lies on top, wherever it stands in index.html */
  const pile = [], piled = () => { const l = [...document.querySelectorAll('dialog[open]')]; for (const d of l) if (!pile.includes(d)) pile.push(d); for (let i = pile.length - 1; i >= 0; i--) if (!l.includes(pile[i])) pile.splice(i, 1); return [...pile].reverse(); };
  /* what is open, the uppermost first: how to close it */
  const open = () => {
    const l = piled().map(d => () => (d.id === 'profile' && d.dataset.index === 'open' ? OW.menu.shut() : ask(d)));
    if (seen('#making')) l.push(() => (OW.steps && OW.steps.on ? OW.steps.end() : OW.avatar.end())); if (seen('#furnish')) l.push(() => OW.furnish.end()); if (touch.matches) { if ($('#foot').classList.contains('open')) l.push(() => $('#credits .shut').click()); if (seen('#card')) l.push(() => OW.ui.card(null)); if (document.body.classList.contains('menu')) l.push(() => OW.ui.sheet(false)); } return l; };
  let held = false, late = 0, own = 0, at = location.href; // held: the entry is there. own: times we go back ourselves. at: the address as it was written last
  B.note = () => { at = location.href; };
  const keep = () => { if (location.href !== at) try { history.replaceState(null, '', at); } catch (e) { /* a page opened from disk */ } };
  const look = () => {
    if (open().length) { clearTimeout(late); late = 0; if (!held && !own) try { B.note(); history.pushState({ openworld: 'open' }, '', at); held = true; } catch (e) { /* then Back does what it always did */ } return; }
    /* one thing often closes because the next opens: that is no step back */
    if (held && !late) late = setTimeout(() => { late = 0; if (!held || open().length) return; held = false; own++; B.note(); history.back(); }, 400); };
  addEventListener('popstate', () => { if (own) { own--; keep(); setTimeout(look, 0); return; } if (!held) return; held = false; keep(); const l = open(); if (l.length) l[0](); setTimeout(look, 0); });
  const w = new MutationObserver(look); for (const e of document.querySelectorAll('dialog')) w.observe(e, { attributes: true, attributeFilter: ['open', 'data-index'] }); for (const q of ['#making', '#furnish', '#card']) if ($(q)) w.observe($(q), { attributes: true, attributeFilter: ['hidden'] }); w.observe(document.body, { attributes: true, attributeFilter: ['class'] }); if ($('#foot')) w.observe($('#foot'), { attributes: true, attributeFilter: ['class'] });
})();
