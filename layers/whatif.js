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
    id: 'rise', group: 'nature', name: 'What if the water rose', about: 'Lets water stand as high as you say, over the real shape of the land. It is a level and nothing more: all ground lower than it is covered, whether water could get there or not. No river flows, no dyke holds, no rain falls. The height travels in the address, so whoever you send it to sees the same water.',
    source: ['Mapterhorn (terrain)', 'https://mapterhorn.com/attribution'], licence: 'open terrain data, as its sources give it',
    go: [{ name: 'Prague, Malá Strana', lat: 50.0835, lon: 14.4085, agl: 170, heading: 300, pitch: -18 }, { name: 'Venice', lat: 45.4275, lon: 12.341, agl: 230, heading: 350, pitch: -18 }, { name: 'Dhaka', lat: 23.69, lon: 90.41, agl: 700, heading: 0, pitch: -24 }],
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
})();
