/* Open World: furnishing a house before you live in it.

   Whoever weighs a house wants to know whether the table fits. Here you stand in it (a model of the house you set down,
   a house whose rooms are mapped, or a bare plot) and put furniture where you look: beds, tables, a kitchen, a bath, a
   length of wall. A piece is taken hold of and moved along the floor with the pointer or a finger, turned, coloured,
   doubled, taken away. The pieces have the usual sizes of such things, and the panel names them, so what fits here fits.

   There can be several layouts of the same rooms. They stand on one spot, one at a time, and whoever looks at them can
   switch between them: the sofa under the window, or against the wall. Furniture is a thing like any other you weave in:
   private, shown to whoever has its link, or open to everybody.

   It is kept as a short list of names and numbers (home.made: which piece, where it stands from the first one in metres
   east, south and up, which way it faces, its colour) and never as a model, and is read with care whoever wrote it.

   OW.furnish.edit(id)        opens the panel for furniture of yours (OW.weave.furnish starts some, or goes on with what is near)
   OW.furnish.clean(text)     a sound list out of whatever came, or null
   OW.furnish.stream(o)       the furniture as a thing in the world (js/weave.js)                                         */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, G = OW.geo, H = OW.help, cam = OW.cam, L = OW.layers, F = (OW.furnish = {});
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }, btn = (t, fn, cls = 'act') => { const b = el('button', cls, t); b.type = 'button'; b.onclick = fn; return b; };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), r2 = v => Math.round(v * 100) / 100, MOST = 120, SETS = 6;
  const wood = '#8a6846', pale = '#c8ab84', dark = '#34302c', steel = '#aeb4b8', white = '#e9e5dc', cloth = '#7d8a94';

  /* ---- the pieces: [name, width, depth, height, its colour, parts]. The front looks towards +z ----
     What one sits on is 44 to 47 centimetres high and no deeper than a thigh is long: the knees have to come over its edge (SEATS in js/home.js says where one sits) */
  const B = (w, h, d, x, y, z, color, more) => ({ shape: 'box', at: [x, y, z], size: [w, h, d], color, ...more }), C = (w, h, x, y, z, color, more) => ({ shape: 'cylinder', at: [x, y, z], size: [w, h, w], color, ...more });
  const legs = (w, d, h, t, c) => [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => B(t, h, t, a * (w / 2 - t), 0, b * (d / 2 - t), c));
  const KINDS = {
    sofa: ['Sofa', 2.1, 0.92, 0.82, cloth, c => [B(2.1, 0.22, 0.8, 0, 0.08, -0.05, c), B(2.1, 0.52, 0.22, 0, 0.3, -0.34, c), B(0.18, 0.5, 0.8, -0.96, 0.08, -0.05, c), B(0.18, 0.5, 0.8, 0.96, 0.08, -0.05, c), B(0.84, 0.14, 0.58, -0.43, 0.3, 0.07, c), B(0.84, 0.14, 0.58, 0.43, 0.3, 0.07, c), ...legs(2, 0.7, 0.08, 0.05, dark)]],
    corner: ['Corner sofa', 2.6, 1.7, 0.82, cloth, c => [B(2.6, 0.38, 0.8, 0, 0.06, -0.45, c), B(2.6, 0.4, 0.22, 0, 0.42, -0.74, c), B(0.9, 0.38, 0.9, 0.85, 0.06, 0.4, c), B(0.18, 0.5, 0.8, -1.21, 0.06, -0.45, c), B(0.2, 0.4, 1.6, 1.2, 0.42, 0.05, c)]],
    armchair: ['Armchair', 0.85, 0.85, 0.85, cloth, c => [B(0.85, 0.3, 0.72, 0, 0.14, -0.04, c), B(0.85, 0.5, 0.2, 0, 0.35, -0.32, c), B(0.15, 0.46, 0.72, -0.35, 0.14, -0.04, c), B(0.15, 0.46, 0.72, 0.35, 0.14, -0.04, c), ...legs(0.8, 0.64, 0.14, 0.05, dark)]],
    coffee: ['Low table', 1.1, 0.6, 0.42, wood, c => [B(1.1, 0.05, 0.6, 0, 0.37, 0, c), ...legs(1.1, 0.6, 0.37, 0.05, c)]],
    tv: ['Television on a stand', 1.6, 0.42, 1.25, dark, c => [B(1.6, 0.42, 0.42, 0, 0, 0, wood), B(1.3, 0.75, 0.05, 0, 0.5, 0, c), B(0.4, 0.09, 0.2, 0, 0.42, 0, c)]],
    rug: ['Rug', 2.0, 3.0, 0.02, '#8f4a3c', c => [B(2, 0.018, 3, 0, 0, 0, c), B(1.7, 0.02, 2.7, 0, 0.002, 0, pale), B(1.55, 0.022, 2.55, 0, 0.003, 0, c)]],
    table: ['Dining table', 1.8, 0.9, 0.75, wood, c => [B(1.8, 0.05, 0.9, 0, 0.7, 0, c), ...legs(1.75, 0.85, 0.7, 0.07, c)]],
    round: ['Round table', 1.2, 1.2, 0.75, wood, c => [C(1.2, 0.05, 0, 0.7, 0, c), C(0.12, 0.7, 0, 0, 0, c), C(0.6, 0.04, 0, 0, 0, c)]],
    chair: ['Chair', 0.45, 0.5, 0.88, wood, c => [B(0.44, 0.05, 0.44, 0, 0.42, 0, c), B(0.44, 0.4, 0.04, 0, 0.48, -0.2, c), ...legs(0.44, 0.44, 0.42, 0.04, c)]],
    desk: ['Desk', 1.4, 0.7, 0.74, pale, c => [B(1.4, 0.04, 0.7, 0, 0.7, 0, c), B(0.04, 0.7, 0.66, -0.66, 0, 0, c), B(0.4, 0.6, 0.6, 0.46, 0.08, 0, c)]],
    bed2: ['Double bed', 1.8, 2.1, 0.95, '#6c7f8c', c => [B(1.8, 0.28, 2.05, 0, 0.05, 0.02, wood), B(1.8, 0.95, 0.06, 0, 0, -1.02, wood), B(1.7, 0.2, 1.98, 0, 0.32, 0.03, white), B(1.74, 0.1, 1.35, 0, 0.45, 0.36, c), B(0.7, 0.12, 0.42, -0.42, 0.51, -0.72, white), B(0.7, 0.12, 0.42, 0.42, 0.51, -0.72, white)]],
    bed1: ['Single bed', 0.95, 2.05, 0.8, '#6c7f8c', c => [B(0.95, 0.28, 2, 0, 0.05, 0.02, wood), B(0.95, 0.8, 0.05, 0, 0, -1, wood), B(0.88, 0.18, 1.94, 0, 0.32, 0.03, white), B(0.92, 0.09, 1.3, 0, 0.43, 0.36, c), B(0.62, 0.11, 0.4, 0, 0.49, -0.72, white)]],
    crib: ['Cot', 0.7, 1.3, 0.9, white, c => [B(0.66, 0.12, 1.26, 0, 0.34, 0, '#dfe4e2'), B(0.7, 0.9, 0.04, 0, 0, -0.63, c), B(0.7, 0.9, 0.04, 0, 0, 0.63, c), ...[-1, 1].flatMap(s => [B(0.03, 0.04, 1.26, s * 0.335, 0.86, 0, c), ...Array.from({ length: 11 }, (_, k) => B(0.02, 0.66, 0.02, s * 0.335, 0.22, -0.55 + k * 0.11, c))])]],
    wardrobe: ['Wardrobe', 1.8, 0.6, 2.2, pale, c => [B(1.8, 2.2, 0.58, 0, 0, 0, c), ...[-0.6, 0, 0.6].map(x => B(0.575, 2.1, 0.02, x, 0.05, 0.295, c)), ...[-0.36, 0.24, 0.36].map(x => B(0.02, 0.3, 0.03, x, 1, 0.31, dark))]],
    shelf: ['Bookshelf', 1.0, 0.32, 2.0, wood, c => [B(0.03, 2, 0.32, -0.485, 0, 0, c), B(0.03, 2, 0.32, 0.485, 0, 0, c), B(1, 2, 0.02, 0, 0, -0.15, c), ...Array.from({ length: 6 }, (_, k) => B(0.96, 0.03, 0.3, 0, k * 0.394, 0, c)), ...Array.from({ length: 5 }, (_, k) => B(0.4 + ((k * 37) % 40) / 100, 0.26, 0.2, -0.26 + ((k * 37) % 40) / 200, 0.03 + k * 0.394, -0.03, ['#7a3b33', '#46606b', '#8c7a4a', '#4d5a45', '#6a4a62'][k]))]],
    sideboard: ['Sideboard', 1.6, 0.45, 0.78, wood, c => [B(1.6, 0.66, 0.45, 0, 0.12, 0, c), ...legs(1.55, 0.42, 0.12, 0.05, dark), B(0.01, 0.6, 0.46, -0.27, 0.15, 0, dark), B(0.01, 0.6, 0.46, 0.27, 0.15, 0, dark)]],
    piano: ['Upright piano', 1.5, 0.62, 1.25, dark, c => [B(1.5, 1.25, 0.34, 0, 0, -0.14, c), B(1.5, 0.12, 0.3, 0, 0.62, 0.16, c), B(1.36, 0.02, 0.15, 0, 0.74, 0.22, white), B(0.08, 0.62, 0.1, -0.69, 0, 0.25, c), B(0.08, 0.62, 0.1, 0.69, 0, 0.25, c)]],
    kitchen: ['Kitchen unit with hob and sink', 2.4, 0.62, 0.92, white, c => [B(2.4, 0.78, 0.58, 0, 0.1, -0.02, c), B(2.4, 0.04, 0.62, 0, 0.88, 0, '#6f6b66'), B(2.3, 0.1, 0.5, 0, 0, -0.04, dark), B(0.56, 0.012, 0.5, -0.7, 0.918, 0, dark), B(0.5, 0.015, 0.4, 0.65, 0.918, 0, steel), C(0.03, 0.28, 0.65, 0.92, -0.22, steel), ...[-0.6, 0, 0.6].map(x => B(0.012, 0.74, 0.59, x, 0.12, -0.01, dark))]],
    cupboards: ['Kitchen unit with wall cupboards', 2.4, 0.62, 2.2, white, c => [B(2.4, 0.78, 0.58, 0, 0.1, -0.02, c), B(2.4, 0.04, 0.62, 0, 0.88, 0, '#6f6b66'), B(2.3, 0.1, 0.5, 0, 0, -0.04, dark), B(2.4, 0.7, 0.34, 0, 1.5, -0.14, c), ...[-0.6, 0, 0.6].flatMap(x => [B(0.012, 0.74, 0.59, x, 0.12, -0.01, dark), B(0.012, 0.66, 0.35, x, 1.52, -0.13, dark)])]],
    island: ['Kitchen island', 1.8, 0.9, 0.92, pale, c => [B(1.7, 0.88, 0.7, 0, 0, -0.05, c), B(1.8, 0.04, 0.9, 0, 0.88, 0, '#6f6b66')]],
    fridge: ['Fridge', 0.6, 0.66, 1.86, steel, c => [B(0.6, 1.86, 0.62, 0, 0, -0.01, c), B(0.59, 0.01, 0.63, 0, 0.68, 0, dark), B(0.03, 0.5, 0.04, -0.24, 0.9, 0.32, dark), B(0.03, 0.3, 0.04, -0.24, 0.32, 0.32, dark)]],
    bath: ['Bath', 1.7, 0.75, 0.56, white, c => [B(1.7, 0.56, 0.06, 0, 0, -0.345, c), B(1.7, 0.56, 0.06, 0, 0, 0.345, c), B(0.06, 0.56, 0.75, -0.82, 0, 0, c), B(0.06, 0.56, 0.75, 0.82, 0, 0, c), B(1.6, 0.14, 0.65, 0, 0, 0, c), C(0.03, 0.2, -0.76, 0.56, 0, steel)]],
    shower: ['Shower', 0.9, 0.9, 2.1, '#cfe0e4', c => [B(0.9, 0.05, 0.9, 0, 0, 0, white), B(0.015, 2, 0.9, 0.44, 0.05, 0, c), B(0.03, 2.05, 0.03, 0.435, 0, 0.435, steel), C(0.03, 2, -0.3, 0.05, -0.4, steel), C(0.24, 0.02, -0.3, 2.03, -0.25, steel)]],
    toilet: ['Toilet', 0.38, 0.66, 0.8, white, c => [B(0.36, 0.38, 0.16, 0, 0.42, -0.24, c), { shape: 'cylinder', at: [0, 0, 0.06], size: [0.36, 0.42, 0.36], color: c }, B(0.28, 0.4, 0.34, 0, 0, -0.12, c)]],
    basin: ['Washbasin', 0.6, 0.46, 0.86, white, c => [B(0.6, 0.14, 0.46, 0, 0.72, 0, c), C(0.18, 0.72, 0, 0, -0.06, c), B(0.44, 0.012, 0.28, 0, 0.855, 0.03, '#c9d3d4'), C(0.03, 0.16, 0, 0.86, -0.18, steel)]],
    washer: ['Washing machine', 0.6, 0.6, 0.85, white, c => [B(0.6, 0.85, 0.58, 0, 0, 0, c), { shape: 'cylinder', at: [0, 0.2, 0.29], size: [0.36, 0.03, 0.36], color: dark, tilt: 90 }]],
    lamp: ['Standing lamp', 0.4, 0.4, 1.65, '#ffe0ae', c => [C(0.3, 0.03, 0, 0, 0, dark), C(0.03, 1.35, 0, 0, 0, dark), { ...C(0.4, 0.3, 0, 1.35, 0, c), finish: 'glow' }]],
    plant: ['Plant', 0.6, 0.6, 1.3, '#4f7a48', c => [{ shape: 'cylinder', at: [0, 0, 0], size: [0.34, 0.34, 0.34], color: '#a5674a' }, C(0.04, 0.5, 0, 0.34, 0, '#6b5138'), { shape: 'sphere', at: [0, 0.6, 0], size: [0.6, 0.7, 0.6], color: c }]],
    wall: ['A length of wall', 2.0, 0.12, 2.6, '#dcd6ca', c => [B(2, 2.6, 0.12, 0, 0, 0, c)]],
  };
  const GROUPS = [['Living', ['sofa', 'corner', 'armchair', 'coffee', 'tv', 'rug', 'sideboard', 'shelf', 'piano', 'lamp', 'plant']], ['Eating and work', ['table', 'round', 'chair', 'desk']], ['Sleeping', ['bed2', 'bed1', 'crib', 'wardrobe']], ['Kitchen', ['kitchen', 'cupboards', 'island', 'fridge']], ['Bath', ['bath', 'shower', 'toilet', 'basin', 'washer']], ['Building', ['wall']]];
  const COLOURS = ['#e9e5dc', '#c8ab84', '#8a6846', '#34302c', '#7d8a94', '#46606b', '#4f7a48', '#a5674a', '#8f4a3c', '#d8a24a'];
  F.KINDS = KINDS;

  /* ---- a sound list out of whatever came: only known pieces, every number within bounds ---- */
  F.clean = t => { let j = t; if (typeof t === 'string') { if (t.length > 40000) return null; try { j = JSON.parse(t); } catch (e) { return null; } } if (!j || !Array.isArray(j.sets)) return null; const n = (v, a, b) => (isFinite(+v) ? r2(clamp(+v, a, b)) : 0);
    const sets = j.sets.slice(0, SETS).map((s, k) => (s && Array.isArray(s.i) ? { n: H.short(String(s.n || 'Layout ' + (k + 1)).replace(/\s+/g, ' ').trim(), 40), i: s.i.slice(0, MOST).filter(p => Array.isArray(p) && typeof p[0] === 'string' && Object.prototype.hasOwnProperty.call(KINDS, p[0])).map(p => { const q = [p[0], n(p[1], -200, 200), n(p[2], -200, 200), n(p[3], -100, 400), Math.round(((+p[4] || 0) % 360 + 360) % 360)]; if (/^#[0-9a-f]{6}$/.test(p[5] || '')) q.push(p[5]); return q; }) } : null)).filter(Boolean); return sets.length ? { v: 1, sets } : null; };
  const pack = d => JSON.stringify({ v: 1, sets: d.sets });

  /* ---- the pieces as one mesh ---- */
  const cache = new Map(), partsOf = (k, c) => { const key = k + (c || ''); if (!cache.has(key)) cache.set(key, OW.make.raw(KINDS[k][5](c || KINDS[k][4]))); return cache.get(key); };
  function heap(items) { const bins = [0, 1].map(() => ({ p: [], n: [], c: [], ix: [] })); for (const [k, x, z, y, t, col] of items) { const a = -t * G.D2R, c = Math.cos(a), s = Math.sin(a); partsOf(k, col).forEach((g, w) => { const b = bins[w], base = b.p.length / 3; for (let v = 0; v < g.p.length; v += 3) { b.p.push(g.p[v] * c + g.p[v + 2] * s + x, g.p[v + 1] + y + 0.015, -g.p[v] * s + g.p[v + 2] * c + z); b.n.push(g.n[v] * c + g.n[v + 2] * s, g.n[v + 1], -g.n[v] * s + g.n[v + 2] * c); } for (const v of g.c) b.c.push(v); for (const i of g.ix) b.ix.push(i + base); }); } return bins; }
  const geoOf = b => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(b.p), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(b.n), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(b.c), 3)); g.setIndex(b.ix); return g; };

  /* ---- furniture in the world ----
     o: { id, name, own, who, by, home, data (clean), save(patch), about, source, tag, shared, talk, foot, yours, extra } */
  F.stream = o => {
    const h = o.home || {}, data = o.data, shown = () => clamp(Math.round(+h.shown || 0), 0, data.sets.length - 1);
    const d = { id: o.id, group: 'streams', quiet: true, name: o.name, own: o.own, kind: 'fit', ref: '', talk: o.talk, about: o.about, source: o.source, licence: o.own ? 'yours' : 'theirs', tag: o.tag, shared: o.shared, go: { name: 'Where it stands', lat: +h.lat, lon: +h.lon, agl: 12, pitch: -30 },
      controls: [{ id: 'ver', type: 'choice', label: 'Layout', value: shown(), options: data.sets.map((s, k) => [k, s.n]), when: () => data.sets.length > 1 }, ...(o.own ? [{ id: 'edit', type: 'button', label: 'Move and add furniture', stop: 'Move and add furniture' }] : []), ...(o.extra || [])],
      start(on) {
        const g = new T.Group(), mats = [OW.gfx.solid({ vcol: true, shine: 0.15, self: 0.12 }), OW.gfx.solid({ vcol: true, shine: 0, self: 1.6 })]; g.matrixAutoUpdate = false; OW.view.scene.add(g); let geos = [];
        const st = { on, o, data, lat: +h.lat, lon: +h.lon, base: null, get set() { return clamp(+on.get('ver') || 0, 0, data.sets.length - 1); } };
        st.draw = () => { for (const x of geos) x.dispose(); geos = []; g.clear(); heap(data.sets[st.set].i).forEach((b, k) => { if (!b.ix.length) return; const q = geoOf(b), m = new T.Mesh(q, mats[k]); m.frustumCulled = false; geos.push(q); g.add(m); }); };
        on.off(() => { if (E && E.st === st) F.end(); OW.view.scene.remove(g); for (const x of geos) x.dispose(); for (const m of mats) m.dispose(); });
        const pins = OW.crowd.join(on.pins({ icon: 'star', alt: 4, labelRange: 400 }), { by: o.who || o.id, own: o.own, pulse: 6 }), key = o.id + '|fit';
        const card = () => ({ title: o.name, sub: o.by ? 'Furnished by ' + o.by : 'Furnished by you', text: `${data.sets[st.set].i.length} pieces${data.sets.length > 1 ? `, in the layout “${data.sets[st.set].n}”, one of ${data.sets.length}` : ''}.`, build: box => { if (OW.ui && OW.ui.controls) OW.ui.controls(box, o.id, o.own ? null : ['ver']); if (o.own && o.yours) o.yours(box); const ref = o.talk && OW.talk ? o.talk(null) : null; if (ref) OW.talk.attach(box, ref); else if (o.foot) o.foot(box); } });
        st.mark = () => { const l = data.sets[st.set].i; let x = 0, z = 0, y = 0; for (const p of l) { x += p[1]; z += p[2]; y = Math.max(y, p[3]); } const n = Math.max(1, l.length), at = G.offset(st.lat, st.lon, x / n, -z / n); pins.set(l.length || o.own ? [{ lat: at[0], lon: at[1], alt: y + 3, wide: 5, title: o.name, sub: o.by ? 'by ' + o.by : '', key, at: o.at || 0, card }] : []); on.things = () => [{ lat: at[0], lon: at[1], key, title: o.name, card }]; st.tell(); };
        st.tell = () => on.say(`${data.sets[st.set].i.length} pieces of furniture${data.sets.length > 1 ? `, layout “${data.sets[st.set].n}”` : ''}`);
        st.draw(); st.mark(); F.live.set(o.id, st); on.off(() => F.live.delete(o.id));
        on.frame(() => { const far = Math.abs(st.lat - cam.lat) > 0.05 || Math.abs(G.wrapLon(st.lon - cam.lon)) > 0.08; g.visible = !far; if (far) return; const v = OW.world.heightAt(st.lat, st.lon); if (v !== null) st.base = v; if (st.base === null) { g.visible = false; return; } g.matrix.set(...OW.frame.placing(st.lat, st.lon, st.base)); g.matrixWorldNeedsUpdate = true; if (E && E.st === st) frame(); });
        on.onChange(k => { if (k === 'ver') { st.draw(); st.mark(); if (E && E.st === st) { E.pick = -1; paint(); } if (o.own && o.save) { h.shown = st.set; o.save({ shown: st.set }); } } if (k === 'edit') F.edit(o.id); });
      } };
    OW.layer(d); return d;
  };
  F.live = new Map();

  /* ---- pointing at the floor: down along the line of sight until it meets whatever would carry you there ---- */
  const ray = new T.Vector3(), aim = (x, y) => { const c = OW.view.camera; ray.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, 0.5).unproject(c).sub(c.position).normalize(); return ray; };
  /* (a wall stops the line of sight as it stops you: what is set down stays in the room, pad metres before the wall) */
  const floorAt = (x, y, far = 40, pad = 0.3) => { const d = aim(x, y).clone(), c = OW.view.camera.position, at = t => OW.frame.toGeo(c.x + d.x * t, c.y + d.y * t, c.z + d.z * t); let t = 0.3, last = null; for (let k = 0; k < 400 && t < far; k++) { const p = at(t); if (t > 0.5 && !OW.phys.free(p.lat, p.lon, p.h - 0.15, p.h + 0.05, 0.13)) { const b = at(Math.max(0.3, t - pad / Math.max(0.2, Math.hypot(d.x, d.z)))), g = OW.phys.floor(b.lat, b.lon, b.h, 0.02); return g === null ? last : { lat: b.lat, lon: b.lon, h: g, t }; } const f = OW.phys.floor(p.lat, p.lon, p.h, 0.02); if (f === null) return last; const gap = p.h - f; last = { lat: p.lat, lon: p.lon, h: f, t }; if (gap < 0.03) return last; t += Math.max(0.03, Math.min(0.2, d.y < -0.02 ? (gap / -d.y) * 0.6 : 0.2)); } return null; };
  const local = (st, p) => { const o = G.apart(st.lat, st.lon, p.lat, p.lon); return { x: o[0], z: -o[1], y: p.h - (st.base ?? p.h) }; };
  /* which piece is under the pointer: the nearest box the line of sight goes into */
  const hit = (st, mx, my) => { const d = aim(mx, my), c = OW.view.camera.position, a = OW.frame.toGeo(c.x, c.y, c.z), b = OW.frame.toGeo(c.x + d.x * 10, c.y + d.y * 10, c.z + d.z * 10), A = local(st, a), Bq = local(st, b), dir = [(Bq.x - A.x) / 10, (Bq.y - A.y) / 10, (Bq.z - A.z) / 10]; let best = -1, bt = 60;
    st.data.sets[st.set].i.forEach(([k, x, z, y, t], i) => { const [, w, dp, hh] = KINDS[k], q = -t * G.D2R, cs = Math.cos(q), sn = Math.sin(q), ox = A.x - x, oz = A.z - z, o3 = [ox * cs - oz * sn, A.y - y, ox * sn + oz * cs], v = [dir[0] * cs - dir[2] * sn, dir[1], dir[0] * sn + dir[2] * cs], lo = [-w / 2 - 0.03, 0, -dp / 2 - 0.03], hi = [w / 2 + 0.03, Math.max(0.08, hh), dp / 2 + 0.03]; let t0 = 0, t1 = bt; for (let e = 0; e < 3; e++) { if (Math.abs(v[e]) < 1e-9) { if (o3[e] < lo[e] || o3[e] > hi[e]) return; continue; } let u = (lo[e] - o3[e]) / v[e], n = (hi[e] - o3[e]) / v[e]; if (u > n) [u, n] = [n, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, n); if (t0 > t1) return; } if (t0 > 0.05 && t0 < bt) { bt = t0; best = i; } }); return best; };

  /* ---- the workshop: a panel beside the picture, and the pieces under your hand ---- */
  let E = null; const panel = () => document.getElementById('furnish');
  const items = () => E.st.data.sets[E.st.set].i;
  let timer = 0; const changed = () => { E.st.draw(); E.st.mark(); clearTimeout(timer); const st = E.st; note('Not saved yet', 'load'); timer = setTimeout(() => keep(st), 900); };
  const keep = async st => { const made = pack(st.data); if (made.length > 39900) return note('There is room for no more. Take something away', 'warn'); try { await st.o.keep({ made }); note('Saved'); } catch (e) { note('That could not be saved. It is tried again with the next change', 'warn'); } };
  const note = (t, tone) => { const p = panel(), n = p && p.querySelector('.note'); if (n) { n.textContent = t || ''; n.dataset.tone = tone || ''; } };
  /* Two pieces put down one after the other from one spot would stand inside each other: the new one goes to the nearest free
     spot beside. A rug may lie under anything, and a wall may touch whatever it likes. */
  const wide = k => Math.hypot(KINDS[k][1], KINDS[k][2]) / 2, thin = k => k === 'rug' || k === 'wall', taken = (l, k, x, z, y) => !thin(k) && l.some(q => !thin(q[0]) && Math.abs((q[3] || 0) - y) < 1 && Math.hypot(q[1] - x, q[2] - z) < (wide(k) + wide(q[0])) * 0.82);
  const beside = (l, k, v) => { for (let r = 0; r < 6; r += 0.3) for (let a = 0, n = r ? 16 : 1; a < n; a++) { const x = v.x + Math.cos((a / n) * 6.2832) * r, z = v.z + Math.sin((a / n) * 6.2832) * r; if (!taken(l, k, x, z, v.y)) return { ...v, x, z }; } return v; }; F.beside = beside;
  const put = k => { const l = items(); if (l.length >= MOST) return note(`A layout holds ${MOST} pieces`, 'warn'); const st = E.st, small = innerWidth <= 820, box = panel().getBoundingClientRect(), p = floorAt(small ? innerWidth / 2 : Math.min(innerWidth / 2, box.left * 0.6), small ? box.top * 0.7 : innerHeight * 0.62, small ? 9 : 14, Math.max(KINDS[k][1], KINDS[k][2]) / 2 + 0.1) || (() => { const q = G.dest(cam.lat, cam.lon, cam.heading, small ? 5 : 3), f = OW.phys.floor(q[0], q[1], cam.h) ?? cam.ground; return { lat: q[0], lon: q[1], h: f }; })(), v = beside(l, k, local(st, p)); l.push([k, r2(v.x), r2(v.z), r2(v.y), Math.round((cam.heading % 360) / 90) * 90 % 360]); E.pick = l.length - 1; changed(); paint(); };
  const turn = by => { const p = items()[E.pick]; if (!p) return; p[4] = (Math.round((p[4] + by) / 5) * 5 + 360) % 360; changed(); };
  const away = () => { if (E.pick < 0) return; items().splice(E.pick, 1); E.pick = -1; changed(); paint(); };
  const twice = () => { const p = items()[E.pick]; if (!p || items().length >= MOST) return; const q = p.slice(), a = -p[4] * G.D2R, w = KINDS[p[0]][1] + 0.05; q[1] = r2(p[1] + Math.cos(a) * w); q[2] = r2(p[2] - Math.sin(a) * w); items().push(q); E.pick = items().length - 1; changed(); paint(); };
  function paint() {
    const p = panel(); if (!p || !E) return; const st = E.st, piece = items()[E.pick], top = el('header'); top.append(el('h2', '', 'Furnishing'), btn('Done', F.end, 'ring')); const lay = el('div', 'lay'), sel = el('select'); sel.setAttribute('aria-label', 'Which layout'); st.data.sets.forEach((s, k) => { const q = el('option', '', s.n); q.value = k; q.selected = k === st.set; sel.append(q); }); sel.onchange = () => L.set(st.o.id, 'ver', +sel.value);
    const more = copy => { if (st.data.sets.length >= SETS) return note(`There is room for ${SETS} layouts`, 'warn'); const s = st.data.sets[st.set]; st.data.sets.push({ n: 'Layout ' + (st.data.sets.length + 1), i: copy ? s.i.map(q => q.slice()) : [] }); names(); L.set(st.o.id, 'ver', st.data.sets.length - 1); changed(); paint(); }, names = () => { const d = L.byId.get(st.o.id), c = d && d.controls.find(q => q.id === 'ver'); if (c) c.options = st.data.sets.map((s, k) => [k, s.n]); };
    const nm = el('input'); nm.type = 'text'; nm.maxLength = 40; nm.value = st.data.sets[st.set].n; nm.setAttribute('aria-label', 'What this layout is called'); nm.onchange = () => { st.data.sets[st.set].n = nm.value.trim() || 'Layout ' + (st.set + 1); names(); changed(); paint(); };
    if (st.single) lay.hidden = true; /* the home of an avatar has one layout (js/avatar.js) */ lay.append(...(st.data.sets.length > 1 ? [sel] : []), nm, btn('Another layout, from this one', () => more(true), 'quiet'), btn('An empty one', () => more(false), 'quiet')); if (st.data.sets.length > 1) { const b = btn('Remove this layout', () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Remove it for good'; return; } st.data.sets.splice(st.set, 1); names(); E.pick = -1; L.set(st.o.id, 'ver', 0); changed(); paint(); }, 'quiet'); lay.append(b); }
    const one = el('section', 'piece'); if (piece) { const [name, w, dp, hh] = KINDS[piece[0]]; one.append(el('h3', '', name), el('p', 'fine', `${Math.round(w * 100)} by ${Math.round(dp * 100)} cm${hh > 0.05 ? `, ${Math.round(hh * 100)} cm high` : ''}. Drag it along the floor.`)); const row = el('div', 'pair'); row.append(btn('Turn left', () => turn(-15)), btn('Turn right', () => turn(15)), btn('Another one', twice), btn('Take it away', away)); const cs = el('div', 'inks'); for (const c of COLOURS) { const b = btn('', () => { piece[5] = c; changed(); paint(); }, 'ink'); b.style.background = c; b.setAttribute('aria-label', 'Colour ' + c); b.setAttribute('aria-pressed', piece[5] === c); cs.append(b); } one.append(row, cs); } else one.append(el('p', 'fine', items().length ? 'Click a piece to move it, turn it or take it away.' : 'Look at a spot and choose a piece.'));
    const cat = el('div', 'cat'); for (const [n, l] of GROUPS) { const s = el('section'); s.append(el('h4', '', n)); for (const k of l) { const b = btn(KINDS[k][0], () => put(k), 'quiet'); b.title = `${Math.round(KINDS[k][1] * 100)} by ${Math.round(KINDS[k][2] * 100)} cm`; s.append(b); } cat.append(s); }
    const n = el('p', 'note'); n.dataset.tone = 'none'; const was = p.querySelector('.note'); if (was) { n.textContent = was.textContent; n.dataset.tone = was.dataset.tone; } const old = p.querySelector('.cat'), at = old ? old.scrollTop : 0; p.replaceChildren(top, lay, one, cat, n); cat.scrollTop = at;
  }
  let frameMesh = null; /* a thin lit frame on the floor round the piece you have hold of */
  function frame() { const p = items()[E.pick], st = E.st; if (!p) { if (frameMesh) frameMesh.visible = false; return; } if (!frameMesh) { frameMesh = new T.Mesh(new T.BoxGeometry(1, 1, 1), OW.gfx.solid({ color: '#ffd9a0', self: 2.2, shine: 0 })); frameMesh.matrixAutoUpdate = false; frameMesh.frustumCulled = false; OW.view.scene.add(frameMesh); } const [, w, d] = KINDS[p[0]], at = G.offset(st.lat, st.lon, p[1], -p[2]); frameMesh.visible = true; frameMesh.matrix.set(...OW.frame.placing(at[0], at[1], st.base + p[3] + 0.006)); frameMesh.matrix.multiply(new T.Matrix4().makeRotationY(-p[4] * G.D2R)); frameMesh.matrix.scale(new T.Vector3(w + 0.14, 0.012, d + 0.14)); frameMesh.matrixWorldNeedsUpdate = true; }

  const down = e => { if (!E || e.target !== OW.view.canvas || e.button) return; const i = hit(E.st, e.clientX, e.clientY); if (i < 0) { E.free = [e.clientX, e.clientY]; return; } e.stopPropagation(); e.preventDefault(); if (E.pick !== i) { E.pick = i; paint(); } const p = items()[i], f = floorAt(e.clientX, e.clientY), v = f && local(E.st, f); E.drag = { id: e.pointerId, dx: v ? clamp(p[1] - v.x, -1.5, 1.5) : 0, dz: v ? clamp(p[2] - v.z, -1.5, 1.5) : 0, moved: false }; try { OW.view.canvas.setPointerCapture(e.pointerId); } catch (x) { /* fine without */ } };
  const move = e => { if (!E || !E.drag || e.pointerId !== E.drag.id) return; e.stopPropagation(); const f = floorAt(e.clientX, e.clientY); if (!f) return; const p = items()[E.pick], v = local(E.st, f); if (!p) return; p[1] = r2(v.x + E.drag.dx); p[2] = r2(v.z + E.drag.dz); p[3] = r2(v.y); E.drag.moved = true; E.st.draw(); };
  const up = e => { if (!E) return; if (E.drag && e.pointerId === E.drag.id) { e.stopPropagation(); const m = E.drag.moved; E.drag = null; if (m) changed(); return; } if (E.free && Math.hypot(e.clientX - E.free[0], e.clientY - E.free[1]) < 5 && E.pick >= 0) { E.pick = -1; paint(); } E.free = null; };
  const key = e => { if (!E || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '') || e.ctrlKey || e.metaKey || e.altKey) return; if (e.code === 'KeyR' && E.pick >= 0) { turn(e.shiftKey ? -15 : 15); e.preventDefault(); e.stopPropagation(); } else if ((e.code === 'Delete' || e.code === 'Backspace') && E.pick >= 0) { away(); e.preventDefault(); } else if (e.code === 'Escape') { if (E.pick >= 0) { E.pick = -1; paint(); } else F.end(); e.stopPropagation(); } };
  for (const [n, f] of [['pointerdown', down], ['pointermove', move], ['pointerup', up], ['pointercancel', up], ['keydown', key]]) addEventListener(n, f, true);

  F.edit = id => { const st = F.live.get(id); if (!st || !st.o.own) return; if (E) F.end(); E = { st, pick: -1, drag: null, free: null }; if (OW.ui) { OW.ui.card(null); OW.ui.sheet(false); } const p = panel(); p.hidden = false; document.body.classList.add('furnishing'); paint(); if (innerWidth <= 820 && cam.agl < 8) cam.pitch = Math.min(cam.pitch, -34); /* the panel covers the lower half of a phone: the floor comes up into the part you see */ OW.view.canvas.focus({ preventScroll: true }); };
  F.end = () => { if (!E) return; const st = E.st; clearTimeout(timer); if (timer) keep(st); timer = 0; E = null; if (frameMesh) frameMesh.visible = false; const p = panel(); if (p) { p.hidden = true; p.replaceChildren(); } document.body.classList.remove('furnishing'); if (st.o.done) st.o.done(); };
  F.editing = () => !!E;
  F.pack = pack; F.floorAt = floorAt; F.heap = heap; F.geoOf = geoOf; // the last two for the homes of avatars (js/home.js)
})();
