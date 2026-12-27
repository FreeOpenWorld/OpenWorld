/* Open World: the two ends of the Earth.

   Web maps stop at 85 degrees, because the way they lay the globe flat would make a pole infinitely large. Beyond that
   line there is no tile to draw, and this world used to end there. Here it goes on: two caps close it. Seen from afar a cap
   is one fixed net. Close by it is a surface laid round you afresh as you move, fine at your feet and coarse at the
   horizon, and it ends exactly where the last row of tiles begins, at the height that row has.
   Its height is known: sea ice in the north, and in the south the ice sheet as satellites measured it (data/poles.js),
   2,835 m up at the pole itself. Its look is not photographed: snow, with the ridges the wind makes. In the north there are
   cracks of open water, and towards the edge of the cap the ice breaks up into floes; how far it really reaches changes
   with every week of the year.

   At the pole itself every direction is south (or north). A walker who crosses it keeps going straight, and so does this
   world: js/controls.js turns the compass and not you.

   OW.poles.heightAt(lat, lon)   the ground beyond the last map tile; null anywhere else
   OW.poles.name(lat)            what to call the place, where no map knows a name                                        */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, G = OW.geo, cam = OW.cam, P = (OW.poles = {}), EDGE = 85.0505, RIM = 0.3, TOP = 2835, A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  const ice = (OW.ICE || []).map(s => { const r = new Float32Array(72); for (let i = 0; i < 72; i++) r[i] = A.indexOf(s[i * 2]) * 64 + A.indexOf(s[i * 2 + 1]); return r; });
  const soft = t => t * t * (3 - 2 * t), at = (ring, u) => { if (ring < 1 || !ice.length) return TOP; const l = ice[Math.min(ring, ice.length) - 1], i = Math.floor(u) % 72, t = soft(u - Math.floor(u)); return l[i] * (1 - t) + l[(i + 1) % 72] * t; };
  const measured = (lat, lon) => { if (lat > 0) return 0.7; const r = (90 + lat) * 4, i = Math.floor(r), t = soft(r - i), u = (G.wrapLon(lon) + 180) / 5; return at(i, u) * (1 - t) + at(i + 1, u) * t; };
  /* towards the edge it comes down (or up) to the height the last tile has there, so that nobody meets a step */
  const height = (lat, lon) => { const k = (Math.abs(lat) - EDGE) / RIM, h = measured(lat, lon); if (k >= 1) return h; const e = OW.world && OW.world.heightAt(lat > 0 ? EDGE : -EDGE, lon); return e === null || e === undefined ? h : e + (h - e) * soft(Math.max(0, k)); };
  P.EDGE = EDGE; P.heightAt = (lat, lon) => (Math.abs(lat) > EDGE ? height(lat, lon) : null);
  P.name = lat => (lat > EDGE ? (lat > 89.98 ? 'The North Pole' : 'Arctic Ocean') : lat < -79 ? (lat < -89.98 ? 'The South Pole' : 'Antarctica') : ''); // south of 79 degrees there is no open sea and no country: ice sheet, ice shelf, and mountains standing in it

  /* ---- what it looks like ---- */
  const plane = (lat, lon) => { const s = lat > 0 ? 1 : -1, r = (90 - Math.abs(lat)) * G.D2R * G.R, l = lon * G.D2R; return [r * Math.sin(l), -s * r * Math.cos(l)]; }; // metres on a sheet that touches the pole: what the grain of the snow is laid on
  const material = () => OW.gfx.material({ side: T.DoubleSide, ...OW.gfx.STENCIL.keepOut, uniforms: { uNorth: { value: 0 }, uOrg: { value: new T.Vector2() } },
    vs: `attribute vec2 aQ; varying vec3 vP; varying vec2 vQ; void main(){ vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vQ = aQ; gl_Position = projectionMatrix * viewMatrix * p; }`,
    fs: `uniform float uNorth; uniform vec2 uOrg; varying vec3 vP; varying vec2 vQ;
void main(){
  vec3 up = normalize(vP - uEarth), v = uCam - vP; float dist = length(v), near = 1. - smoothstep(20., 500., dist), mid = 1. - smoothstep(900., 16000., dist); v /= dist;
  float r = length(vQ + uOrg), px = max(length(dFdx(vQ)), length(dFdy(vQ)));
  vec4 a = texture(uNoise, vQ * vec2(.25, .0625)), b = texture(uNoise, vQ * vec2(.0625, .015625)), c = texture(uNoise, vQ * .0009765625), d = texture(uNoise, vQ * .00006103515625);
  vec3 e = normalize(cross(vec3(0., 0., 1.), up)), s = cross(e, up);
  vec2 t = ((a.gb - .5) * near * .55 + (b.gb - .5) * mid * .5) + (c.gb - .5) * .12; vec3 n = normalize(up + e * t.x + s * t.y);
  vec3 alb = vec3(.815, .879, .896) * (1. + .10 * (b.r - .5) + .10 * (c.b - .5) + .08 * (a.b - .5) * near), col = alb * lightAt(n, up, vP);
  /* the outline of the ice: no circle, but bays and tongues of a hundred kilometres */
  vec2 far = vQ + uOrg; float rim = r + 460000. * (texture(uNoise, far * 4.1e-7 + .37).g - .5) + 190000. * (texture(uNoise, far * 1.7e-6).b - .5) + 60000. * (texture(uNoise, far * 7e-6).g - .5);
  float open = uNorth * max(smoothstep(340000., 440000., rim), smoothstep(500000., 548000., r)), m = d.g + (c.g - .5) * .35, floes = smoothstep(.03, -.03, m - mix(.05, 1., open)), wide = .002 + .034 * smoothstep(.38, .62, texture(uNoise, far * 9.3e-6).b), /* more cracks here, fewer there */ crack = uNorth * smoothstep(wide, wide * .3, abs(m - .5)) * smoothstep(300., 2000., dist) * (1. - smoothstep(50., 400., px)), sea = mix(max(floes * uNorth, crack), open, smoothstep(800., 5000., px));
  if (sea > .01) { /* the same water as on the tiles (js/gfx.js) */
    float w = uTime * .02, mu = dot(up, uSun), high = smoothstep(2e4, 3e5, uAlt); vec2 q = vQ / 7., f = texture(uNoise, q * .55 + vec2(w, w * .6)).gb + texture(uNoise, q * 1.7 - vec2(w * .8, -w)).gb - 1.;
    vec3 wn = normalize(up + (e * f.x + s * f.y) * .16 / (1. + dist * .0022)), o = reflect(-v, wn); o = normalize(o - up * min(dot(o, up), 0.) * 1.02);
    vec3 body = mix(vec3(.0112, .0309, .0419), vec3(.010, .030, .040), .55) * (ambientAt(mu) + 1.6 * uDirect * sunTint(mu) * max(mu, 0.)), mir = uAlt < 60000. ? skyAt(o) : ambientAt(mu) * .5;
    vec3 glint = sunTint(mu) * pow(max(dot(o, uSun), 0.), mix(380., 70., high)) * mix(26., .85, high) * uDirect + uMoonI * pow(max(dot(o, uMoon), 0.), mix(220., 60., high)) * mix(60., 3.5, high);
    col = mix(col, mix(body, mir, .03 + .97 * pow(1. - max(dot(wn, v), 0.), 5.)) + glint, min(1., sea));
  }
  gl_FragColor = vec4(tone(haze(col, vP)), 1.);
}` });
  const net = (n, ix, north) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aQ', new T.BufferAttribute(new Float32Array(n * 2), 2)); g.setIndex(ix); const m = new T.Mesh(g, material()); m.frustumCulled = false; m.visible = false; m.material.uniforms.uNorth.value = north; OW.view.scene.add(m); return m; };
  const web = (seg, ring) => { const ix = []; for (let a = 0; a < seg; a++) { const b = (a + 1) % seg; ix.push(0, 1 + b, 1 + a); for (let r = 0; r + 1 < ring; r++) { const p = 1 + r * seg, q = p + seg; ix.push(p + a, p + b, q + b, p + a, q + b, q + a); } } return ix; }; // a spider's web: one point in the middle, rings about it

  /* ---- from afar: two fixed caps, 28 km between their rings ---- */
  const caps = {};
  function cap(s) {
    const far = [...Array.from({ length: 19 }, (_, i) => (i + 1) / 4), 4.9, 5.15], f = new G.Frame(90 * s, 0), m = net(1 + 72 * far.length, web(72, far.length), s > 0 ? 1 : 0), p = m.geometry.attributes.position.array, q = m.geometry.attributes.aQ.array, w = [0, 0, 0];
    const put = (i, off, lon) => { const lat = s * (90 - off); f.toWorld(lat, lon, off > 5 ? -2500 : measured(lat, lon), w); /* the last ring dives under the tiles */ p.set(w, i * 3); q.set(plane(lat, lon), i * 2); };
    put(0, 0, 0); far.forEach((off, k) => { for (let a = 0; a < 72; a++) put(1 + k * 72 + a, off, a * 5 - 180); }); OW.place(m, 90 * s, 0); return (caps[s] = m);
  }

  /* ---- close by: rings round you, each a little wider than the last, out to the horizon ---- */
  const SEG = 96, RING = 46; let mesh = null, laid = null, sig = '', when = 0;
  const W3 = [0, 0, 0], LA = new Float64Array(RING), LO = new Float64Array(RING);
  function lay() {
    const s = cam.lat > 0 ? 1 : -1, p = mesh.geometry.attributes.position, q = mesh.geometry.attributes.aQ, sq = 65536, o = plane(cam.lat, cam.lon), org = [Math.round(o[0] / sq) * sq, Math.round(o[1] / sq) * sq]; /* the grain repeats after this many metres: counted from the nearest such corner, the numbers stay small and sharp */
    const put = (i, lat, lon) => { OW.frame.toWorld(lat, lon, lat * s > EDGE ? height(lat, lon) : (OW.world.heightAt(s * EDGE, lon) ?? measured(lat, lon)) - 0.4, W3); p.array.set(W3, i * 3); const m = plane(lat, lon); q.array[i * 2] = m[0] - org[0]; q.array[i * 2 + 1] = m[1] - org[1]; };
    const inside = lat => lat * s > EDGE, first = Math.max(30, cam.agl * 0.4), reach = Math.max(9000, Math.sqrt(2 * G.R * (cam.agl + 60)) * 1.15), grow = (reach / first) ** (1 / (RING - 1));
    if (inside(cam.lat)) put(0, cam.lat, cam.lon); else put(0, s * EDGE, cam.lon);
    for (let a = 0; a < SEG; a++) {
      const b = (a / SEG) * 360; let i0 = -1, i1 = -1, top = 0; for (let k = 0, r = first; k < RING; k++, r *= grow) { const d = G.dest(cam.lat, cam.lon, b, r); LA[k] = d[0]; LO[k] = d[1]; if (inside(d[0])) { if (i0 < 0) i0 = k; i1 = k; } if (d[0] * s > LA[top] * s) top = k; }
      /* The part of a spoke that lies outside the cap is drawn in to the cap's edge: to where the spoke crosses it, or, if it passes by, to the nearest spot of it. So the web covers all of the cap that can be seen, and nothing else. */
      const cross = k => { let x = k < 0 ? 0 : first * grow ** k, y = first * grow ** (k + 1); const out = inside(G.dest(cam.lat, cam.lon, b, y)[0]); for (let n = 0; n < 22; n++) { const m = (x + y) / 2; if (inside(G.dest(cam.lat, cam.lon, b, m)[0]) === out) y = m; else x = m; } return G.dest(cam.lat, cam.lon, b, (x + y) / 2)[1]; };
      let lo = LO[top], hi = LO[top]; if (i0 >= 0) { lo = i0 > 0 || !inside(cam.lat) ? cross(i0 - 1) : 0; hi = i1 < RING - 1 ? cross(i1) : 0; }
      for (let k = 0; k < RING; k++) { const i = 1 + k * SEG + a; if (i0 >= 0 && k >= i0 && k <= i1) put(i, LA[k], LO[k]); else put(i, s * EDGE, i0 >= 0 && k > i1 ? hi : lo); }
    }
    p.needsUpdate = q.needsUpdate = true; mesh.material.uniforms.uOrg.value.set(org[0], org[1]); mesh.material.uniforms.uNorth.value = s > 0 ? 1 : 0; laid = [cam.lat, cam.lon, cam.agl, OW.frame]; sig = OW.world.sig; when = performance.now();
  }

  /* ---- what there is to see. In winter a pole lies in the dark for months: its card offers the longest day ---- */
  const longest = month => box => { const b = document.createElement('button'); b.type = 'button'; b.className = 'act'; const far = () => Math.abs(OW.time.shift) > 20 * 86400000, say = () => { b.textContent = far() ? 'Back to today' : month === 5 ? 'See it on the 21st of June' : 'See it on the 21st of December'; }; b.onclick = () => { if (far()) OW.time.goLive(); else { const y = new Date().getUTCFullYear(); OW.time.shift = Date.UTC(y, month, 21, 12) - Date.now(); OW.time.live = false; } say(); }; say(); box.append(b); };
  const SPOTS = [
    { lat: 90, lon: 0, alt: 2.4, title: 'The North Pole', card: { title: 'The North Pole', sub: '90° north', text: 'There is no land here: sea ice, a few metres thick and always drifting, on some four thousand metres of water. A flag set up here is somewhere else tomorrow. Every direction is south. The sun rises once a year, in March, and sets in September.', build: longest(5) } },
    { lat: -90, lon: 0, alt: 2.4, title: 'The South Pole', card: { title: 'The South Pole', sub: '90° south, 2,835 m above the sea', text: 'You stand on ice, almost three kilometres of it. It creeps along by some ten metres a year and takes the marker with it, so the marker is set anew every New Year’s Day. Every direction is north. The sun rises once a year, in September, and sets in March.', build: longest(11) } },
    { lat: -89.9991, lon: -37.7, alt: 2.6, title: 'The ceremonial pole', card: { title: 'The ceremonial pole', sub: 'Where the photographs are taken', text: 'A striped pole with a mirrored ball, a hundred metres from the true one. Its place is on the open map.', credit: '© OpenStreetMap contributors' } },
    { lat: -89.998, lon: -139.27, alt: 9, title: 'Amundsen–Scott South Pole Station', card: { title: 'Amundsen–Scott South Pole Station', sub: 'United States Antarctic Program', text: 'People have lived here without a break since 1956. Its place is on the open map, its houses are not yet, so there is only this sign.', credit: '© OpenStreetMap contributors' } },
  ];
  let pins = null, post = null;
  function stand() { /* the striped pole with its ball, as simple solids */
    const p = [], n = [], c = [], ix = [], tube = (r0, r1, y0, y1, col, m = 14) => { for (let i = 0; i < m; i++) { const a = (i / m) * 2 * Math.PI, b = ((i + 1) / m) * 2 * Math.PI, k = p.length / 3, ny = (r0 - r1) / Math.hypot(r0 - r1, y1 - y0), nh = Math.sqrt(1 - ny * ny); for (const [t, r, y] of [[a, r0, y0], [b, r0, y0], [b, r1, y1], [a, r1, y1]]) { p.push(Math.sin(t) * r, y, Math.cos(t) * r); n.push(Math.sin(t) * nh, ny, Math.cos(t) * nh); c.push(...col); } ix.push(k, k + 1, k + 2, k, k + 2, k + 3); } };
    for (let i = 0; i < 8; i++) tube(0.06, 0.06, i * 0.14 - 0.02, (i + 1) * 0.14 - 0.02, i % 2 ? [0.8, 0.8, 0.8] : [0.55, 0.03, 0.03]); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI - Math.PI / 2, b = ((i + 1) / 8) * Math.PI - Math.PI / 2; tube(0.2 * Math.cos(a) + 1e-4, 0.2 * Math.cos(b) + 1e-4, 1.28 + 0.2 * Math.sin(a), 1.28 + 0.2 * Math.sin(b), [0.62, 0.68, 0.74], 18); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(c), 3)); g.setIndex(ix); g.computeBoundingSphere(); const m = new T.Mesh(g, OW.gfx.solid({ vcol: true, shine: 0.8, double: true })); OW.view.scene.add(m); return m;
  }
  P.update = () => {
    if (!caps[1]) { cap(1); cap(-1); } const s = cam.lat > 0 ? 1 : -1, on = Math.abs(cam.lat) > 81 && cam.agl < 400000; caps[1].visible = !(on && s > 0) && cam.lat > -20; caps[-1].visible = !(on && s < 0) && cam.lat < 20; // from orbit either is in sight from the equator on
    if (P.on !== on) { P.on = on; if (OW.ui && OW.ui.credits) OW.ui.credits(); } /* whom to thank for the heights */ if (mesh) mesh.visible = on; if (pins) pins.group.visible = post.visible = on; if (!on) return;
    if (!mesh) mesh = net(1 + SEG * RING, web(SEG, RING), 0); mesh.visible = true; mesh.matrixAutoUpdate = false;
    if (!laid || laid[3] !== OW.frame || laid[0] * s < 0 || G.distance(laid[0], laid[1], cam.lat, cam.lon) > Math.max(9, cam.agl * 0.12) || Math.abs(laid[2] - cam.agl) > Math.max(12, laid[2] * 0.25) || (sig !== OW.world.sig && Math.abs(cam.lat) < 88 && performance.now() - when > 900)) lay(); // laid afresh too when the tiles at its edge have become finer
    if (!pins) { pins = OW.pins.make({ color: '#f6cea0', labelRange: 60000 }); pins.set(SPOTS.map(p => ({ ...p, icon: 'dot', abs: true, alt: measured(p.lat, p.lon) + p.alt }))); post = stand(); OW.place(post, SPOTS[2].lat, SPOTS[2].lon, measured(SPOTS[2].lat, SPOTS[2].lon)); }
  };
})();
