/* Open World: a small map on a page.

   Some things are easier to see from above than from the street: the way somebody took today, or the spot a station of a path
   belongs to. This is that map. It is drawn from the same tiles the world is built from (the worker does it, in the
   colours of the page), can be dragged and zoomed without holding up the page it lies on, and carries marks that can be touched and lines between them.

   OW.atlas.make(o)      o: { label, pick(lat, lon) (a touch on the map itself), mark(id) (a touch on a mark) } gives
     { el                the element, which fills what it is put into
       set({ marks, lines })   marks: [{ id, lat, lon, t (its name), n (a letter or a number in it), tone: '' | 'on' | 'home' | 'dim' }],
                         lines: [{ p: [lat, lon, lat, lon ...], ride (dashed) }]
       on(id)            that mark is the chosen one
       go(lat, lon)      the moving dot stands there; null: it is not shown
       done(k, f)        how far the way is walked: the lines before number k, and of that one the part f
       fit(points, most) shows all of them, no closer than most metres across
       at(lat, lon, side)  shows this spot, side metres across
       off() }                                                                                                          */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, A = (OW.atlas = {}), NS = 'http://www.w3.org/2000/svg', AROUND = 2 * Math.PI * G.R, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const el = (t, c) => { const e = document.createElement(t); if (c) e.className = c; return e; }, svg = (t, c) => { const e = document.createElementNS(NS, t); if (c) e.setAttribute('class', c); return e; };
  A.make = o => {
    const box = el('div', 'atlas'), sheet = el('canvas', 'chart'), over = svg('svg', 'legs'), pins = el('div', 'pegs'), tools = el('div', 'tools'), cx = sheet.getContext('2d'); box.setAttribute('role', 'group'); box.setAttribute('aria-label', o.label || 'Map'); sheet.setAttribute('aria-hidden', 'true'); over.setAttribute('aria-hidden', 'true');
    const credit = el('small', 'whose'); credit.textContent = '© OpenStreetMap'; box.append(sheet, over, pins, tools, credit); let c = { lat: 0, lon: 0 }, side = 1000, w = 0, h = 0, marks = [], lines = [], chosen = null, dot = null, walked = [0, 0], shown = null, asked = 0, live = true, late = 0, wish = null;
    /* metres on the ground to dots on the page. scale: how many dots the whole way round the world has at this size */
    const scale = () => (w * AROUND * Math.cos(c.lat * G.D2R)) / side, X = lon => { let d = G.merc.x(lon) - G.merc.x(c.lon); d -= Math.round(d); return w / 2 + d * scale(); }, Y = lat => h / 2 + (G.merc.y(lat) - G.merc.y(c.lat)) * scale(), back = (x, y) => { const mx = G.merc.x(c.lon) + (x - w / 2) / scale(), my = G.merc.y(c.lat) + (y - h / 2) / scale(); return [(Math.atan(Math.sinh(Math.PI * (1 - 2 * my))) * 180) / Math.PI, G.wrapLon(mx * 360 - 180)]; };
    /* the picture that is there is moved and stretched under the hand; the right one follows as soon as the hand rests */
    const place = () => { if (!shown || !w) return; const k = shown.side / side, x = X(shown.lon) - w / 2, y = Y(shown.lat) - h / 2; sheet.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${((k * shown.w) / w).toFixed(4)})`; };
    const ask = () => { clearTimeout(late); late = setTimeout(async () => { if (!live || !w || !OW.world.chart) return; const n = ++asked, d = Math.min(2, devicePixelRatio || 1), m = 1.25, at = { lat: c.lat, lon: c.lon, side: side * m, w: w * m, h: h * m }; box.classList.add('busy'); try { const r = await OW.world.chart(at.lat, at.lon, at.side, Math.round(at.w * d), Math.round(at.h * d), d); if (!live || n !== asked) { if (r && r.image) r.image.close(); return; } sheet.width = r.w; sheet.height = r.h; sheet.style.width = at.w + 'px'; sheet.style.height = at.h + 'px'; sheet.style.left = (w - at.w) / 2 + 'px'; sheet.style.top = (h - at.h) / 2 + 'px'; if (r.image) { cx.drawImage(r.image, 0, 0); r.image.close(); } else cx.putImageData(new ImageData(new Uint8ClampedArray(r.data), r.w, r.h), 0, 0); shown = { ...at, w }; place(); box.classList.remove('busy', 'bare'); } catch (e) { if (live && n === asked) { box.classList.remove('busy'); if (!shown) box.classList.add('bare'); setTimeout(() => { if (live && n === asked) ask(); }, 6000); } } }, 140); };
    const path = p => { let s = ''; for (let i = 0; i < p.length; i += 2) s += (i ? 'L' : 'M') + X(p[i + 1]).toFixed(1) + ' ' + Y(p[i]).toFixed(1); return s; };
    /* a way up to a part of it */
    const part = (p, f) => { if (f >= 1) return p; if (f <= 0) return []; const len = [0]; for (let i = 2; i < p.length; i += 2) len.push(len[len.length - 1] + G.distance(p[i - 2], p[i - 1], p[i], p[i + 1])); const to = len[len.length - 1] * f, out = [p[0], p[1]]; for (let i = 1; i < len.length; i++) { if (len[i] < to) { out.push(p[i * 2], p[i * 2 + 1]); continue; } const u = (to - len[i - 1]) / (len[i] - len[i - 1] || 1); out.push(p[i * 2 - 2] + (p[i * 2] - p[i * 2 - 2]) * u, p[i * 2 - 1] + (p[i * 2 + 1] - p[i * 2 - 1]) * u); break; } return out; };
    const draw = () => { if (!w) return; place(); over.setAttribute('viewBox', `0 0 ${w} ${h}`); lines.forEach((l, k) => { l.a.setAttribute('d', path(l.p)); const f = k < walked[0] ? 1 : k === walked[0] ? walked[1] : 0, q = part(l.p, f); l.b.setAttribute('d', q.length > 3 ? path(q) : ''); }); for (const m of marks) { const x = X(m.lon), y = Y(m.lat); m.e.hidden = x < -20 || y < -20 || x > w + 20 || y > h + 20; m.e.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; } if (spotE) { spotE.hidden = !dot; if (dot) spotE.style.transform = `translate(${X(dot[1]).toFixed(1)}px, ${Y(dot[0]).toFixed(1)}px)`; } };
    const spotE = el('i', 'mover'); spotE.hidden = true; pins.append(spotE);
    const moved = () => { c.lat = clamp(c.lat, -84, 84); c.lon = G.wrapLon(c.lon); side = clamp(side, 90, 2.4e7); draw(); ask(); };
    const zoom = (k, x = w / 2, y = h / 2) => { const p = back(x, y); side = clamp(side * k, 90, 2.4e7); const q = back(x, y); c.lat += p[0] - q[0]; c.lon += G.wrapLon(p[1] - q[1]); moved(); };
    for (const [t, k, say] of [['+', 0.55, 'Closer'], ['−', 1.8, 'Further off']]) { const b = el('button', ''); b.type = 'button'; b.textContent = t; b.title = say; b.setAttribute('aria-label', say); b.onclick = () => zoom(k); tools.append(b); }
    /* The hand. The map lies on a page that scrolls, and must never hold on to a finger that wants to go on: one that starts up or down belongs to the
       page (touch-action in css/style.css). One that starts sideways moves the map, two stretch it, and a touch without a move picks a spot.
       The wheel, too, goes on with the page; with Ctrl held, or as two fingers drawn apart on a trackpad, it zooms. Where nothing scrolls it always does */
    const two = e => { if (e.touches.length > 1 && e.cancelable) e.preventDefault(); }; box.addEventListener('touchstart', two, { passive: false }); box.addEventListener('touchmove', two, { passive: false });
    const paged = () => { for (let p = box.parentElement; p; p = p.parentElement) if (p.scrollHeight > p.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(p).overflowY)) return true; return false; };
    const ptr = new Map(); let far = 0, was = null; const at = e => { const r = box.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    box.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; try { box.setPointerCapture(e.pointerId); } catch (x) { /* fine without */ } ptr.set(e.pointerId, at(e)); if (ptr.size === 1) far = 0; was = null; });
    box.addEventListener('pointermove', e => { if (!ptr.has(e.pointerId)) return; const p = ptr.get(e.pointerId), q = at(e); ptr.set(e.pointerId, q); far += Math.hypot(q[0] - p[0], q[1] - p[1]); if (ptr.size === 1) { if (far < 4) return; const g = back(w / 2 - (q[0] - p[0]), h / 2 - (q[1] - p[1])); c = { lat: g[0], lon: g[1] }; moved(); } else { const l = [...ptr.values()], d = Math.hypot(l[0][0] - l[1][0], l[0][1] - l[1][1]), m = [(l[0][0] + l[1][0]) / 2, (l[0][1] + l[1][1]) / 2]; if (was) zoom(was / Math.max(10, d), m[0], m[1]); was = d; } });
    const up = e => { if (!ptr.delete(e.pointerId)) return; if (!ptr.size && far < 6 && e.type === 'pointerup' && o.pick) { const p = at(e), g = back(p[0], p[1]); o.pick(g[0], g[1]); } was = null; }; for (const t of ['pointerup', 'pointercancel']) box.addEventListener(t, up);
    box.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey && paged()) return; e.preventDefault(); const p = at(e); zoom(Math.exp(clamp(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * 0.0022), p[0], p[1]); }, { passive: false });
    const size = new ResizeObserver(() => { const r = box.getBoundingClientRect(), nw = Math.round(r.width), nh = Math.round(r.height); if (!nw || !nh || (nw === w && nh === h)) return; w = nw; h = nh; if (wish) { const f = wish; wish = null; f(); } else { draw(); ask(); } }); size.observe(box);
    const m = { el: box,
      set(s) { if (s.marks) { for (const q of marks) q.e.remove(); marks = s.marks.map(q => { const e = el(o.mark ? 'button' : 'span', 'peg'); if (o.mark) { e.type = 'button'; e.onclick = () => o.mark(q.id); } e.dataset.tone = q.tone || ''; e.textContent = q.n ?? ''; if (q.t) { e.title = q.t; e.setAttribute('aria-label', q.t); } pins.append(e); return { ...q, e }; }); pins.append(spotE); }
        if (s.lines) { over.replaceChildren(); lines = s.lines.map(l => { const a = svg('path', 'leg' + (l.ride ? ' ride' : '')), b = svg('path', 'leg went' + (l.ride ? ' ride' : '')); over.append(a); return { ...l, a, b }; }); for (const l of lines) over.append(l.b); } m.on(chosen); draw(); return m; },
      on(id) { chosen = id; for (const q of marks) { const is = q.id === id; q.e.classList.toggle('on', is); if (is) pins.append(q.e); } return m; },
      go(lat, lon) { dot = lat === null || lat === undefined ? null : [lat, lon]; draw(); return m; },
      done(k, f) { walked = [k, f]; draw(); return m; },
      fit(l, most = 500) { const go = () => { if (!l.length) return; let a = 90, b = -90, p = 1e9, q = -1e9; const x0 = l[0][1]; for (const [la, lo] of l) { a = Math.min(a, la); b = Math.max(b, la); const x = x0 + G.wrapLon(lo - x0); p = Math.min(p, x); q = Math.max(q, x); } const mid = (a + b) / 2, k = Math.cos(mid * G.D2R), wide = (q - p) * 111195 * k, high = (b - a) * 111195; c = { lat: mid, lon: G.wrapLon((p + q) / 2) }; side = clamp(Math.max(most, wide * 1.35, (high * 1.45 * w) / h), 90, 2.4e7); moved(); }; if (w) go(); else wish = go; return m; },
      at(lat, lon, s) { const go = () => { c = { lat, lon }; if (s) side = s; moved(); }; if (w) go(); else wish = go; return m; },
      off() { live = false; size.disconnect(); clearTimeout(late); box.remove(); } };
    return m; };
})();
