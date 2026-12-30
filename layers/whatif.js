/* Open World: layers that ask "what if". Simulations on the real terrain, for everybody to try and to send to others: what
   they are set to travels in the address (carry and read, see js/ui.js), so a link shows the same water to whoever opens it.

   The first one lets the water rise. It is a level laid over the land and nothing more: whatever ground lies lower is
   under it, whether water could get there or not. No river flows, no dyke holds, no rain falls, and the ground is as
   exact as the open terrain data are there. It says how high the water stands, and at how many houses. It says so. */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, G = OW.geo, cam = OW.cam;

  /* one sheet of water round the camera, bent with the Earth: rings that widen with their distance */
  let sheetGeo = null; const sheet = () => { if (sheetGeo) return sheetGeo; const R = [0], S = 72, P = [], ix = []; for (let r = 3; r < 160000; r *= 1.45) R.push(r); for (const r of R) for (let s = 0; s < S; s++) { const a = (s / S) * 6.283185307; P.push(Math.sin(a) * r, -(r * r) / (2 * G.R), Math.cos(a) * r); } for (let k = 0; k + 1 < R.length; k++) for (let s = 0; s < S; s++) { const a = k * S + s, b = k * S + ((s + 1) % S), c = a + S, d = b + S; ix.push(a, c, d, a, d, b); } sheetGeo = new T.BufferGeometry(); sheetGeo.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); sheetGeo.setIndex(ix); sheetGeo.shared = true; return sheetGeo; };
  const water = () => OW.gfx.material({ transparent: true, side: T.DoubleSide, uniforms: { uOff: { value: new T.Vector2() } },
    vs: `varying vec3 vP; varying vec2 vQ; uniform vec2 uOff; void main(){ vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vQ = position.xz + uOff; gl_Position = projectionMatrix * viewMatrix * p; }`,
    fs: `varying vec3 vP; varying vec2 vQ; void main(){ vec3 up = normalize(vP - uEarth), d = uCam - vP; float len = length(d); vec3 v = d / max(len, .001); float near = 1. / (1. + len * .03 + len * len * .0006), t = uTime;
 vec2 q = vQ + 1.7 * vec2(sin(vQ.y * .11 + t * .2), sin(vQ.x * .13 - t * .17)), w = vec2(sin(q.x * .83 + q.y * .21 + t * 1.1) + sin(q.x * .37 - q.y * .61 + t * .8) + .6 * sin(q.y * 2.1 + q.x * 1.3 + t * 1.9), cos(q.y * .77 - q.x * .19 + t * .9) + cos(q.y * .33 + q.x * .57 - t * .7) + .6 * cos(q.x * 2.3 - q.y * 1.1 + t * 1.7)) * .03 * near; /* small waves, gone where they would be finer than a dot of the picture */
 vec3 n = normalize(up + vec3(w.x, 0., w.y)); if (dot(up, v) < 0.) n = -n; float mu = dot(up, uSun), f = .03 + .97 * pow(1. - max(dot(n, v), 0.), 5.);
 vec3 body = vec3(.082, .078, .055) * (ambientAt(mu) + .9 * uDirect * sunTint(mu) * max(mu, 0.)) * 1.5, r = reflect(-v, n); r.y = abs(r.y); vec3 c = mix(body, skyAt(normalize(r)), f) + uDirect * sunTint(mu) * pow(max(dot(r, uSun), 0.), 380.) * 5. * step(0., mu);
 c = haze(c, vP); gl_FragColor = vec4(tone(c), mix(.80, .97, f)); }` });

  /* the lowest ground round a spot, which where a river runs is the river */
  const lowest = (lat, lon) => { let low = null; for (let r = 0; r <= 1500; r += r < 300 ? 60 : 150) for (let a = 0; a < 360; a += r ? Math.max(10, 3000 / r) : 360) { const p = G.dest(lat, lon, a, r), h = OW.world.heightAt(p[0], p[1]); if (h !== null && (low === null || h < low)) low = h; } return low; };
  let given = null; /* what an address said: { from, up, base } */
  const layer = {
    id: 'rise', group: 'nature', name: 'What if the water rose', about: 'Water stands as high as you say, over the real shape of the land. A level, not a forecast: no river flows and no dyke holds.',
    source: ['Mapterhorn (terrain)', 'https://mapterhorn.com/attribution'], licence: 'open terrain data, as its sources give it',
    go: [{ name: 'Prague, Malá Strana', lat: 50.0842, lon: 14.4048, agl: 120, heading: 75, pitch: -17 }, { name: 'Venice', lat: 45.4275, lon: 12.341, agl: 230, heading: 350, pitch: -18 }, { name: 'Dhaka', lat: 23.69, lon: 90.41, agl: 700, heading: 0, pitch: -24 }],
    strip: { range: 'up', play: 'play' },
    controls: [{ id: 'from', type: 'choice', label: 'Counted from', value: 'here', options: [['here', 'the lowest ground within 1.5 km'], ['sea', 'the level of the sea today']] }, { id: 'up', type: 'range', label: 'The water rises by', min: 0, max: 80, step: 0.5, value: 4, show: v => v + ' m', lag: 30 }, { id: 'play', type: 'button', label: 'Let it rise from nothing', stop: 'Let it rise from nothing' }, { id: 'again', type: 'button', label: 'Count from where I am now', stop: 'Count from where I am now' }],
    carry: on => (on.base === undefined || on.base === null ? '' : `${on.get('from')}:${on.get('up')}:${on.base.toFixed(1)}`),
    read(s) { const m = /^(here|sea):(\d+(?:\.\d+)?):(-?\d+(?:\.\d+)?)$/.exec(s); if (!m) return; given = { from: m[1], up: Math.min(80, +m[2]), base: Math.max(-430, Math.min(8800, +m[3])) }; for (const c of this.controls) if (c.id === 'from' || c.id === 'up') c.value = given[c.id]; const on = OW.layers.running.get('rise'); if (on) { on.values.from = given.from; on.values.up = given.up; on.base = given.base; given = null; } },
    start(on) {
      const mat = water(), mesh = new T.Mesh(sheet(), mat); mesh.matrixAutoUpdate = false; mesh.frustumCulled = false; mesh.renderOrder = 7; mesh.visible = false; OW.view.scene.add(mesh); on.off(() => { OW.view.scene.remove(mesh); mat.dispose(); });
      let part = 1, shown = null, wait = 0, said = '', asked = 0; on.base = given ? given.base : null; given = null; const at0 = { lat: cam.lat, lon: cam.lon };
      const find = () => { if (on.get('from') === 'sea') { on.base = 0; return; } const l = lowest(cam.lat, cam.lon); if (l !== null) { on.base = Math.round(l * 10) / 10; at0.lat = cam.lat; at0.lon = cam.lon; } };
      /* at how many houses near you the water would stand at the door */
      const doors = level => { let n = 0, wet = 0; for (const c of OW.world.cities.values()) { if (!c.ready || !c.count || G.distance(c.lat, c.lon, cam.lat, cam.lon) > 900 + c.S) continue; const I = c.o.info; for (let b = 0; b < c.count && n < 4000; b++) { const g = c.frame.toGeo(I[b * 8 + 4], 0, I[b * 8 + 5]); if (G.distance(g.lat, g.lon, cam.lat, cam.lon) > 900) continue; const h = OW.world.heightAt(g.lat, g.lon); if (h === null) continue; n++; if (h < level) wet++; } } return [n, wet]; };
      const tell = level => { const up = +on.get('up'), sea = on.get('from') === 'sea', [n, wet] = cam.agl < 4000 ? doors(level) : [0, 0], deep = cam.h - 1.7 < level && cam.mode === 'walk' ? ` Where you stand it is ${(level - (cam.h - 1.7)).toFixed(1)} m deep.` : ''; const t = `The water stands ${level.toFixed(level < 100 ? 1 : 0)} m above the sea${sea ? '' : `, ${up} m above the lowest ground near where it was counted from`}.` + (n ? ` It would be at the door of ${wet.toLocaleString('en')} of the ${n.toLocaleString('en')} houses within 900 m.` : '') + deep; if (t !== said) { said = t; on.say(t); } };
      on.say('Loading', 'load');
      on.frame(dt => {
        if (on.base === null) { mesh.visible = false; if (!cam.flight && OW.world.heightZ >= 11 && (asked += dt) > 0.5) { asked = 0; find(); } if (on.base === null) return; }
        if (part < 1) part = Math.min(1, part + dt / Math.max(4, Math.min(18, +on.get('up') * 1.1))); const level = on.base + +on.get('up') * part; shown = shown === null ? level : shown + (level - shown) * Math.min(1, dt * 6);
        mesh.visible = cam.agl < 400000; mesh.matrix.set(...OW.frame.placing(cam.lat, cam.lon, shown)); mesh.matrixWorldNeedsUpdate = true; const k = Math.cos(at0.lat * G.D2R); mat.uniforms.uOff.value.set((G.wrapLon(cam.lon - at0.lon) * G.D2R * G.R * k) % 6283.185, (-(cam.lat - at0.lat) * G.D2R * G.R) % 6283.185);
        wait += dt; if (wait > (part < 1 ? 0.8 : 2)) { wait = 0; if (!cam.flight) tell(level); }
      });
      on.onChange(k => { if (k === 'play') { part = 0; shown = on.base; } if (k === 'from' || k === 'again') { on.base = null; asked = 1; if (k === 'again' && OW.ui) { on.values.from = 'here'; OW.ui.setControl('rise', 'from', 'here'); } } if (k === 'up') part = 1; wait = 1.7; });
    },
  };
  OW.layer(layer);

  /* ================================================================== a drop of rain, all the way to the sea
     Where it runs is worked out in js/runoff.js, over the real ground and then down the rivers of the map, while the drop is
     already on its way. The camera rides along: low where the drop falls, higher the longer the river, and low again at the
     sea. The further there is to go the faster it all moves; the pace says nothing about how fast rivers are. */
  let fell = null; /* where an address says it fell: { lat, lon } */
  const km = m => (m < 950 ? Math.max(10, Math.round(m / 10) * 10) + ' m' : m < 9950 ? (m / 1000).toFixed(1) + ' km' : Math.round(m / 1000).toLocaleString('en') + ' km');
  const drop = {
    id: 'drop', group: 'nature', name: 'Follow a raindrop', about: 'A drop of rain falls where you are looking and runs to the sea: first as the ground slopes, then along the rivers of the map. It knows nothing of drains and pumps.',
    source: ['OpenStreetMap, Mapterhorn (terrain)', 'https://www.openstreetmap.org/copyright'], licence: 'ODbL, and open terrain data',
    go: [{ name: 'Dejvice, Prague', lat: 50.1046, lon: 14.3893, agl: 260, heading: 60, pitch: -30 }, { name: 'The spring of the Danube', lat: 47.951, lon: 8.52, agl: 700, heading: 90, pitch: -30 }, { name: 'Lhasa', lat: 29.655, lon: 91.117, agl: 1500, heading: 180, pitch: -30 }],
    strip: { range: 'pace', play: 'again' },
    controls: [{ id: 'fall', type: 'button', label: 'Let a drop fall where I am looking', stop: 'Let a drop fall where I am looking' }, { id: 'view', type: 'choice', label: 'The camera', value: 'ride', options: [['ride', 'rides along'], ['stay', 'stays where it is']] }, { id: 'pace', type: 'range', label: 'How fast it all moves', min: 1, max: 10, step: 1, value: 4, show: v => '× ' + (v / 4).toFixed(2).replace(/\.?0+$/, '') }, { id: 'again', type: 'button', label: 'Once more from the start', stop: 'Once more from the start' }],
    carry: on => (on.fell ? `${on.fell.lat.toFixed(on.fell.shy ? 2 : 5)},${on.fell.lon.toFixed(on.fell.shy ? 2 : 5)}` : ''),
    read(s) { const m = /^(-?\d{1,2}(?:\.\d+)?),(-?\d{1,3}(?:\.\d+)?)$/.exec(s); if (!m || Math.abs(+m[1]) > 84 || Math.abs(+m[2]) > 180) return; fell = { lat: +m[1], lon: +m[2] }; const on = OW.layers.running.get('drop'); if (on && on.let) { on.let(fell); fell = null; } },
    start(on) {
      const d = on.drape({ kind: 'shapes', order: 56, glow: 0.35 }), ball = new OW.kit.Fleet(on, 'balloon', 1, { self: 1.4 }), pins = on.pins({ icon: 'river', noStem: true, size: 0.7, labelRange: 3e6 }); pins.moving = true; let way = null, run = 0, turn = 0, told = 0, drawn = 0, sea = '', last = null, base = null, zoom = 1, side = 0, off = false, key = 0, arrived = false, since = 0;
      const PACE = 0.6, LOW = 160, RISE = 0.12;
      on.let = at => { const me = ++key; on.fell = { lat: at.lat, lon: at.lon, shy: at.shy !== undefined ? at.shy : !!(OW.shy && G.distance(at.lat, at.lon, OW.shy.lat, OW.shy.lon) < 700) }; /* a drop that fell where the visitor really is does not tell that spot in the address (js/ui.js) */ way = null; run = 0; last = null; base = null; zoom = 1; side = 0; sea = ''; arrived = false; drawn = 0; since = performance.now(); off = on.get('view') !== 'ride'; on.say('A drop falls. Looking for its way', 'load');
        OW.runoff(on.fell, { heights: OW.world.relief, waters: OW.world.waters }, { live: () => on.live && key === me, on: s => { if (key === me) take(s); } }).then(async s => { if (key !== me || !on.live) return; take(s, true); if (s.end === 'sea') { const n = s.pts.length, name = await seaAt(s.pts[n - 2], s.pts[n - 1]).catch(() => ''); if (key === me) { sea = name; told = 0; } } }, e => { if (key === me && on.live) on.say(/live/.test(String(e && e.message)) ? '' : 'The map did not answer. Try again in a moment.', 'warn'); }); };
      /* the way as far as it is known: each point with its distance from the start */
      const take = (s, done) => { const n = s.pts.length / 2, a = [0]; for (let i = 1; i < n; i++) a.push(a[i - 1] + G.distance(s.pts[i * 2 - 2], s.pts[i * 2 - 1], s.pts[i * 2], s.pts[i * 2 + 1])); way = { p: s.pts, n, acc: a, len: a[n - 1], parts: s.parts.slice(), end: done ? s.end : '' };
        if (done && n < 2) on.say(s.end === 'sea' ? 'It fell into the sea.' : 'It stays where it fell. As far as the map tells, no water runs on from here.');
        if (n > 1 && (done || n > drawn * 1.35 || n < drawn)) { drawn = n; const l = []; for (let i = 0; i < n; i++) l.push([s.pts[i * 2 + 1], s.pts[i * 2]]); d.shapes(OW.help.shapes([{ geometry: { type: 'LineString', coordinates: l }, properties: {} }], () => ({ line: '#8fd6ff', px: 3.2, m: 2.5, halo: 'rgba(10,26,44,.75)' }))); } };
      const at = s => { const a = way.acc; let lo = 0, hi = way.n - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (a[m] <= s) lo = m; else hi = m; } const k = a[hi] - a[lo] || 1, f = Math.max(0, Math.min(1, (s - a[lo]) / k)), p = way.p, dl = G.wrapLon(p[hi * 2 + 1] - p[lo * 2 + 1]); return { lat: p[lo * 2] + (p[hi * 2] - p[lo * 2]) * f, lon: G.wrapLon(p[lo * 2 + 1] + dl * f), i: lo }; };
      const names = () => { const l = []; for (const q of way.parts) if (q.name && !l.includes(q.name) && way.acc[Math.min(q.at, way.n - 1)] <= run) l.push(q.name); return l; };
      /* the sea's own name: the nearest one that is written on the coarse map */
      const seaAt = async (lat, lon) => { let best = '', bd = 1e9; for (const z of [6, 4]) { const s = 2 ** z, x = Math.floor(G.merc.x(lon) * s), y = Math.floor(G.merc.y(lat) * s), jobs = []; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) if (y + j >= 0 && y + j < s) jobs.push(OW.world.features({ url: OW.world.source.replace('{z}', z).replace('{x}', (x + i + s) % s).replace('{y}', y + j), layer: 'water_name', z, x: (x + i + s) % s, y: y + j }).catch(() => [])); for (const f of (await Promise.all(jobs)).flat()) if (/^(sea|ocean)$/.test(f.p.class)) { const q = G.distance(lat, lon, f.lat, f.lon); if (q < bd) { bd = q; best = f.p.name_en || f.p['name:latin'] || f.p.name || ''; } } if (best) break; } return best; };
      const river = () => { const q = at(run); return [...way.parts].reverse().find(p => p.at <= q.i) || way.parts[0]; }, seaName = () => (sea ? sea.replace(/^the /i, '') : 'sea');
      const tell = () => { if (!way || way.n < 2) return; const l = names(), part = river(), left = way.len - run, where = part.kind === 'land' ? (l.length ? 'Over the land again' : 'Running down the slope') : part.name ? `In the ${part.name}` : { river: 'In a river', stream: 'In a stream without a name', canal: 'In a canal' }[part.kind] || 'In a ditch';
        if (arrived) on.say(way.end === 'sea' ? `After ${km(way.len)} it has reached the ${seaName()}.${l.length ? ` Its way: ${l.length > 6 ? l.slice(0, 2).join(', ') + ' … ' + l.slice(-3).join(', ') : l.join(', ')}.` : ''}` : `After ${km(way.len)} it stays here. As far as the map tells, no water runs on from this place${l.length ? '' : ': the hollow has no way out'}.`);
        else on.say(`${where}, ${km(run)} from where it fell. ${way.end ? (way.end === 'sea' ? `To the ${seaName()} it is another ${km(left)}.` : `It will come another ${km(left)}.`) : 'The way ahead is still being looked for.'}`, way.end ? '' : 'load'); };
      on.frame(dt => {
        if (!way || way.n < 2) return; const h0 = Math.min(LOW + RISE * run, LOW + RISE * Math.max(0, (way.end ? way.len : Math.max(way.len, run + 60000)) - run)), agl = Math.min(60000, h0) * zoom, waits = !!cam.flight || (last === null && !off) || (!way.end && performance.now() - since < 8000); /* most ways are known in a few seconds. Until then the last part of one is not certain, and the drop keeps well behind */
        if (!waits) run = Math.min(way.end ? way.len : Math.max(run, way.len - 60000), run + PACE * Math.min(60000, h0) * (+on.get('pace') / 4) * Math.min(dt, 0.1)); const q = at(run), g = OW.world.heightAt(q.lat, q.lon) ?? cam.ground, ahead = at(Math.min(way.len, run + Math.max(40, agl * 1.2))), back = at(Math.max(0, run - agl * 0.3)), head = G.distance(back.lat, back.lon, ahead.lat, ahead.lon) > 5 ? G.bearing(back.lat, back.lon, ahead.lat, ahead.lon) : cam.heading;
        const far = Math.max(8, OW.kit.reach(q.lat, q.lon, g)), size = Math.max(1.1, far * 0.011); ball.begin(); ball.put(q.lat, q.lon, g + size * 1.1, 0, size, '#a9e0ff'); ball.end();
        if (!arrived && way.end && run >= way.len - 0.5) { arrived = true; told = 0; }
        turn += dt; if (turn > 0.2) { turn = 0; pins.set([{ lat: q.lat, lon: q.lon, alt: size * 3.2, title: arrived ? (way.end === 'sea' ? `The ${seaName()}, after ${km(way.len)}` : `It stays here, after ${km(way.len)}`) : [river().name, way.end ? `${km(way.len - run)} to ${way.end === 'sea' ? 'the ' + seaName() : 'go'}` : 'looking for its way'].filter(Boolean).join(', '), card: () => ({ title: 'A drop of rain', text: on.note, credit: '© OpenStreetMap contributors, terrain Mapterhorn' }) }]); }
        told -= dt; if (told <= 0) { told = 1; tell(); }
        /* riding along: a look to the side swings back by itself, the wheel comes nearer or goes further away, and whoever steers takes over */
        if (off || arrived) return; if (last === null) { if (cam.flight && !on.going) return; if (!on.going) { on.going = true; const shy = OW.shy; OW.see({ lat: q.lat, lon: q.lon, agl, heading: head, pitch: -30 }); OW.shy = shy; side = head; return; } if (cam.flight) return; on.going = false; last = { lat: cam.lat, lon: cam.lon, agl: cam.agl, head: cam.heading }; base = g; side = cam.heading; zoom = Math.max(0.2, Math.min(8, cam.agl / Math.max(1, h0))); OW.controls.stop(); return; }
        if (cam.flight || cam.mode !== 'fly' || Math.hypot(cam.v[0], cam.v[1]) > Math.max(2, cam.agl * 0.04)) { off = true; last = null; if (OW.ui) { on.values.view = 'stay'; OW.ui.setControl('drop', 'view', 'stay'); } return; }
        const z = cam.agl / last.agl; if (Math.abs(z - 1) > 0.002 && Math.abs(z - 1) < 0.5) zoom = Math.max(0.15, Math.min(12, zoom * z)); const own = ((cam.heading - last.head + 540) % 360) - 180; side += own; if (!OW.controls.held) { const w = ((head - side + 540) % 360) - 180; side = (side + w * (1 - Math.exp(-dt * 0.9)) + 360) % 360; }
        base += (g - base) * (1 - Math.exp(-dt * 1.5)); const want = Math.min(60000, h0) * zoom, pitch = Math.max(-80, Math.min(-10, cam.pitch)), p = G.dest(q.lat, q.lon, side + 180, want / Math.tan(-pitch * G.D2R)), gc = OW.world.heightAt(p[0], p[1]) ?? base; cam.lat = p[0]; cam.lon = p[1]; cam.heading = side; cam.ground = gc; cam.h = Math.max(base + want, gc + Math.min(30, want * 0.3)); cam.agl = cam.h - gc; cam.hold = null; last = { lat: cam.lat, lon: cam.lon, agl: cam.agl, head: cam.heading };
      });
      const spot = () => { const p = OW.view.pick(innerWidth / 2, innerHeight / 2); return p && p.dist < 5e5 ? { lat: p.lat, lon: p.lon } : { lat: cam.lat, lon: cam.lon }; };
      on.onChange(k => { if (k === 'fall') on.let(spot()); if (k === 'again' && on.fell) { if (way && way.end) { run = 0; arrived = false; last = null; on.going = false; zoom = 1; off = on.get('view') !== 'ride'; told = 0; } else on.let(on.fell); } if (k === 'view') { off = on.get('view') !== 'ride'; last = null; on.going = false; } });
      const begin = () => { if (!on.live || on.fell) return; if (fell) { on.let(fell); fell = null; return; } if (cam.flight || !OW.view.settled || OW.world.heightAt(cam.lat, cam.lon) === null) return setTimeout(begin, 400); on.let(spot()); }; begin();
    },
  };
  OW.layer(drop);
})();
