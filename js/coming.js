/* Open World: what is still on its way.

   One is let in long before everything is there (js/ui.js). So that nobody takes the first rough picture for the last one, a small ring
   says that something is still coming in: the sign of Open World, a ring with a point in the middle, whose line closes as the pieces
   arrive. On the title it stands beside the button, in the world under the name of the place, and two or three words beside it name
   what is coming. When the ring is closed it goes.

   It is the same sign wherever something is waited for. On a page, in a form and in the list of layers it stands before the line that
   says so, and turns, because nobody knows there how much is left: every line with data-tone="load" gets it from css/style.css, and a
   picture that is still loading has it in its middle. What a layer fetches, and what else is on its way into the world, is told here.

   It goes by what the page really waits for, never by the clock: the pieces of ground and the blocks of houses that this picture wants
   and does not have yet (W.stats in js/world.js), the pieces a layer has laid a picture over that is not there yet (due), those of a
   photographed city (js/mesh.js), and the layers that say they are loading (On.say and On.wait in js/layers.js). What has arrived is held against what
   has arrived and is still missing; the line never runs back, although new pieces are asked for while the first ones come.

   It must not nag. Whoever walks about always has a piece or two under way: that is no loading. So in the world it comes only when
   much is missing for a while, as after a flight to another town, and never during the flight itself. And if something does not come at
   all, because a server is silent, it does not stand there for ever: it goes after a quarter of a minute without news.

   OW.coming             { on, part (0 to 1), left (pieces), what (the words) }, for the tests and for a report of a fault (js/report.js)
   OW.coming.hold(words) something else is on its way into the world. Gives back what is called once it is there, or will not come     */
(function () {
  'use strict';
  const OW = window.OW, D = document, C = (OW.coming = { on: false, part: 0, left: 0, what: '' }), $ = s => D.querySelector(s);
  const TICK = 200, MUCH = 9, LATE = 1100, QUIET = 15000; // milliseconds between two looks; so many pieces are worth a word, once they have been missing for so long; without news for so long it gives up
  const held = new Set(); let opening = true, got = 0, last = 0, since = 0, news = 0, none = 0, mute = 0, flew = 0, shown = 0, doneAt = 0;
  /* the layers that are loading for a moment already. One that never says that it is done is left out once the ring has given up on it */
  const loading = now => { const l = []; if (OW.layers && !opening) for (const on of OW.layers.running.values()) { if (!on.waits && on.tone !== 'load') on.loads = 0; else if (!on.loads) on.loads = now; if (on.loads && now - on.loads > 400) l.push({ on, what: on.waits || (on.note === 'Loading' ? 'Loading: ' + on.def.name : on.note), laid: !!on.draped }); } for (const h of held) if (now - h.at > 400) l.push(h); return l; };
  C.hold = what => { const h = { what, at: performance.now() }; held.add(h); return () => held.delete(h); };
  const words = (houses, ground, city, due, l) => { const map = due && l.find(x => x.laid); return navigator.onLine === false ? 'No connection. Waiting for it' : map ? map.what : ground > 4 && ground >= houses ? 'Loading the ground' : houses > 0 ? 'Loading houses' : l.length ? (l.length > 2 ? `Loading ${l.length} layers` : l[l.length - 1].what) : city > 0 ? 'Loading the city in 3D' : ground + due > 0 ? (C.what && ground + due < 24 ? C.what /* the last few pieces need no words of their own */ : 'Loading the ground') : C.what; };
  const start = now => { C.on = true; C.what = ''; C.part = shown = 0; got = 0; news = now; none = 0; doneAt = 0; };
  function look() {
    if (D.hidden) return; const now = performance.now(), W = OW.world, cam = OW.cam, M = OW.mesh && OW.mesh.city, there = !!(W && W.started), s = there ? W.stats : null;
    const houses = there ? s.homes || 0 : 0, ground = there ? Math.max(0, W.busy() - houses) : 0, city = there && M && !M.failed ? (M.n === undefined ? 3 /* the list of its pieces is still to come */ : M.waiting || 0) : 0, due = there ? s.due || 0 : 0, l = loading(now), left = houses + ground + city + due + l.length; C.left = left; C.free = !!l.length && left === l.length; /* how much a layer still fetches nobody knows: then the ring turns */
    if (left < last) { got += last - left; news = now; } else if (left > last) news = Math.max(news, now - QUIET / 2); last = left; if (cam && cam.flight) flew = now;
    if (opening && !C.on && !doneAt) start(now);
    if (!opening && !C.on) { /* in the world: much is missing or a layer is loading, for a while already, and nobody is flying */
      if (cam.flight || !OW.ui || !OW.ui.entered) { since = 0; mute = 0; return; } if ((!l.length && left < (now - flew < 5000 ? 4 : MUCH)) || left <= mute) { since = 0; if (left < mute) mute = left; return; } if (!since) since = now; if (now - since < (l.length ? 300 : LATE)) return; since = 0; start(now); }
    if (!C.on) return;
    const settled = !!(OW.view && OW.view.settled), f = got / Math.max(1, got + left), part = !opening ? f : !there ? 0.04 : settled ? 0.5 + 0.5 * f : 0.08 + 0.42 * f; /* while the page opens the first half is the ground one stands on */ C.part = Math.max(C.part, Math.min(there && M && !M.failed && !(M.n > 8) ? 0.66 /* the last third belongs to a photographed city, if there is one here: it comes last and takes long */ : 0.97, part)); C.what = words(houses, ground, city, due, l);
    none = left <= 1 && !l.length && (settled || !opening) ? none + 1 : 0; const over = none * TICK >= 800, stuck = now - news > QUIET && (settled || !opening) && navigator.onLine !== false, away = cam.flight && (!opening || (OW.ui && OW.ui.entered)); /* whoever flies off leaves behind what was still missing there */
    if (over || stuck || away) { if (over) C.part = 1; C.on = false; doneAt = now; since = 0; mute = stuck ? left - l.length + 2 : 0; if (stuck) for (const x of l) if (x.on) x.on.loads = Infinity; else held.delete(x); if (settled || away) opening = false; }
    draw(over);
  }
  /* the two places where it can stand. Before the ground is there the title says itself what it waits for, and only the ring is ours */
  const put = (e, k, v) => { if (e && e.getAttribute(k) !== v) e.setAttribute(k, v); };
  function draw(closed) {
    const boot = $('#boot'), b = $('#bootSay'), e = $('#coming'); shown += (C.part - shown) * (closed ? 1 : 0.35); const p = shown.toFixed(3), title = boot && !boot.classList.contains('gone');
    if (b) { b.style.setProperty('--p', p); if (title && OW.view && OW.view.settled && C.on && !boot.classList.contains('stuck') && !(OW.ui && OW.ui.entered) /* whoever is inside sees this line only when the graphics card has stopped, and it says so */) { if (b.textContent !== C.what) b.textContent = C.what; } } if (boot) boot.classList.toggle('more', C.on);
    if (e) { e.style.setProperty('--p', p); const t = e.lastElementChild, on = C.on && !title; if (on && t.textContent !== C.what) t.textContent = C.what; e.classList.toggle('on', on); e.classList.toggle('free', C.free); put(e, 'aria-valuenow', String(Math.round(C.part * 100))); put(e, 'aria-hidden', String(!on)); }
  }
  setInterval(look, TICK);
  /* a picture on a page: until it has come, or will not come, its place shows the ring (img:not(.in) in css/style.css) */
  for (const k of ['load', 'error']) D.addEventListener(k, e => { if (e.target && e.target.tagName === 'IMG') e.target.classList.add('in'); }, true);
  /* the graphics card stopped, and everything comes in anew */
  C.again = () => { opening = true; doneAt = 0; C.on = false; got = last = 0; };
})();
