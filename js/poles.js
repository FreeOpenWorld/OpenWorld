/* Open World: the two ends of the Earth.

   Web maps stop at 85 degrees, because the way they lay the globe flat would make a pole infinitely large. So beyond that
   line there is no tile to draw, and this world used to end there. Here it goes on: near either pole the land is a surface
   of its own, laid round you afresh as you move, fine at your feet and coarse at the horizon. Its height is known: sea ice
   in the north, and in the south the ice sheet as satellites measured it (data/poles.js), 2,835 m up at the pole itself.
   Its colour is not photographed: snow, with the ridges the wind makes, and in the north a few dark cracks of open water
   far from where you stand.

   At the pole itself every direction is south (or north). A walker who crosses it keeps going straight, and so does this
   world: js/controls.js turns the compass and not you.

   OW.poles.heightAt(lat, lon)   the ground beyond 85 degrees; null anywhere else
   OW.poles.name(lat, lon)       what to call the place                                                                    */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, G = OW.geo, cam = OW.cam, P = (OW.poles = {}), EDGE = 85, A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', TOP = 2835;
  const ice = (OW.ICE || []).map(s => { const r = new Float32Array(72); for (let i = 0; i < 72; i++) r[i] = A.indexOf(s[i * 2]) * 64 + A.indexOf(s[i * 2 + 1]); return r; });
  const soft = t => t * t * (3 - 2 * t), at = (ring, u) => { if (ring < 1) return TOP; const l = ice[Math.min(ring, ice.length) - 1], i = Math.floor(u) % 72, t = soft(u - Math.floor(u)); return l[i] * (1 - t) + l[(i + 1) % 72] * t; };
  const height = (lat, lon) => { if (lat > 0 || !ice.length) return lat > 0 ? 0.8 : TOP + 1.4; const r = (90 + lat) * 4, i = Math.floor(r), t = soft(r - i), u = (G.wrapLon(lon) + 180) / 5; return at(i, u) * (1 - t) + at(i + 1, u) * t + 1.4; }; // a hand above the wedge that js/worker.js stretches to the pole, so that this is what is seen
  P.heightAt = (lat, lon) => (Math.abs(lat) > EDGE ? height(lat, lon) : null);
  P.name = lat => (Math.abs(lat) <= EDGE ? '' : lat > 0 ? (lat > 89.98 ? 'The North Pole' : 'The Arctic Ocean') : lat < -89.98 ? 'The South Pole' : 'The Antarctic ice');

  /* ---- the surface: rings round you, each a little wider than the last, out to where the tiles begin ---- */
  const SEG = 96, RING = 46, FIRST = 1.6, GROW = 1.32; let mesh = null, laid = null, org = [0, 0];
  const plane = (lat, lon) => { const s = lat > 0 ? 1 : -1, r = (90 - Math.abs(lat)) * G.D2R * G.R, l = lon * G.D2R; return [r * Math.sin(l), -s * r * Math.cos(l)]; }; // metres on a sheet that touches the pole: what the grain of the snow is laid on
  function make() {
    const n = 1 + SEG * RING, g = new T.BufferGeometry(), ix = []; g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('aQ', new T.BufferAttribute(new Float32Array(n * 2), 2));
    for (let a = 0; a < SEG; a++) { const b = (a + 1) % SEG; ix.push(0, 1 + b, 1 + a); for (let r = 0; r + 1 < RING; r++) { const p = 1 + r * SEG, q = p + SEG; ix.push(p + a, p + b, q + b, p + a, q + b, q + a); } } g.setIndex(ix);
    const mat = OW.gfx.material({ side: T.DoubleSide, uniforms: { uNorth: { value: 0 } },
      vs: `attribute vec2 aQ; varying vec3 vP; varying vec2 vQ; void main(){ vec4 p = modelMatrix * vec4(position, 1.); vP = p.xyz; vQ = aQ; gl_Position = projectionMatrix * viewMatrix * p; }`,
      fs: `uniform float uNorth; varying vec3 vP; varying vec2 vQ;
void main(){
  vec3 up = normalize(vP - uEarth); float dist = distance(vP, uCam), near = 1. - smoothstep(20., 500., dist), mid = 1. - smoothstep(900., 16000., dist);
  vec4 a = texture(uNoise, vQ * vec2(.25, .0625)), b = texture(uNoise, vQ * vec2(.0625, .015625)), c = texture(uNoise, vQ * .0009765625), d = texture(uNoise, vQ * .00006103515625);
  vec2 t = ((a.gb - .5) * near * .55 + (b.gb - .5) * mid * .5) + (c.gb - .5) * .12; vec3 e = normalize(cross(vec3(0., 0., 1.), up)), s = cross(e, up), n = normalize(up + e * t.x + s * t.y);
  vec3 alb = vec3(.80, .84, .90) * (.90 + .10 * b.r + .10 * (c.b - .5) + .08 * (a.b - .5) * near);
  float lead = uNorth * smoothstep(.035, .012, abs(d.g + (c.g - .5) * .22 - .5)) * smoothstep(400., 2500., dist); alb = mix(alb, vec3(.03, .06, .08), lead * .85);
  gl_FragColor = vec4(tone(haze(alb * lightAt(n, up, vP), vP)), 1.);
}` });
    mesh = new T.Mesh(g, mat); mesh.frustumCulled = false; mesh.visible = false; OW.view.scene.add(mesh); mesh.matrixAutoUpdate = false; mesh.matrix.identity(); mesh.matrixWorldNeedsUpdate = true;
  }
  const W3 = [0, 0, 0];
  function lay() {
    const p = mesh.geometry.attributes.position, q = mesh.geometry.attributes.aQ, sq = 65536, o = plane(cam.lat, cam.lon); org = [Math.round(o[0] / sq) * sq, Math.round(o[1] / sq) * sq]; /* the grain repeats after this many metres: counted from the nearest such corner, the numbers stay small and sharp */
    const put = (i, lat, lon) => { const h = Math.abs(lat) > EDGE - 0.06 ? height(lat, lon) : -4000; /* where the tiles begin it dives under them */ OW.frame.toWorld(lat, lon, h, W3); p.array.set(W3, i * 3); const m = plane(lat, lon); q.array[i * 2] = m[0] - org[0]; q.array[i * 2 + 1] = m[1] - org[1]; };
    put(0, cam.lat, cam.lon); let r = FIRST * Math.max(1, cam.agl / 40); const grow = Math.max(GROW, (720000 / r) ** (1 / (RING - 1))); for (let k = 0; k < RING; k++, r *= grow) for (let a = 0; a < SEG; a++) { const d = G.dest(cam.lat, cam.lon, (a / SEG) * 360, r); put(1 + k * SEG + a, d[0], d[1]); }
    p.needsUpdate = q.needsUpdate = true; laid = [cam.lat, cam.lon, cam.agl, OW.frame];
  }

  /* ---- what is there to see ---- */
  const SPOTS = [
    { lat: 90, lon: 0, alt: 2.2, title: 'The North Pole', card: { title: 'The North Pole', sub: '90° north', text: 'There is no land here: sea ice, a few metres thick and always drifting, on some four thousand metres of water. A flag set up here is somewhere else tomorrow. Every direction is south, and the sun rises once a year, in March, and sets in September.' } },
    { lat: -90, lon: 0, alt: 2.2, title: 'The South Pole', card: { title: 'The South Pole', sub: '90° south, 2,835 m above the sea', text: 'You stand on ice. It creeps along by some ten metres a year and carries the marker with it, so the marker is set anew every New Year’s Day. Every direction is north, and the sun rises once a year, in September, and sets in March.' } },
    { lat: -89.9991, lon: -37.7, alt: 3.4, title: 'The ceremonial pole', card: { title: 'The ceremonial pole', sub: 'Where the photographs are taken', text: 'A striped pole with a mirrored ball, a hundred metres from the true one. Its place is on the open map.', credit: '© OpenStreetMap contributors' } },
    { lat: -89.998, lon: -139.27, alt: 9, title: 'Amundsen–Scott South Pole Station', card: { title: 'Amundsen–Scott South Pole Station', sub: 'United States Antarctic Program', text: 'People have lived here without a break since 1956. Its place is on the open map, its houses are not yet, so there is only this sign.', credit: '© OpenStreetMap contributors' } },
  ];
  let pins = null, post = null;
  function stand() { /* the striped pole with its ball, as simple solids */
    const p = [], n = [], c = [], ix = [], tube = (r0, r1, y0, y1, col, m = 14) => { for (let i = 0; i < m; i++) { const a = (i / m) * 2 * Math.PI, b = ((i + 1) / m) * 2 * Math.PI, k = p.length / 3, ny = (r0 - r1) / Math.hypot(r0 - r1, y1 - y0), nh = Math.sqrt(1 - ny * ny); for (const [t, r, y] of [[a, r0, y0], [b, r0, y0], [b, r1, y1], [a, r1, y1]]) { p.push(Math.sin(t) * r, y, Math.cos(t) * r); n.push(Math.sin(t) * nh, ny, Math.cos(t) * nh); c.push(...col); } ix.push(k, k + 1, k + 2, k, k + 2, k + 3); } };
    for (let i = 0; i < 8; i++) tube(0.06, 0.06, i * 0.14, (i + 1) * 0.14, i % 2 ? [0.8, 0.8, 0.8] : [0.55, 0.03, 0.03]); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI - Math.PI / 2, b = ((i + 1) / 8) * Math.PI - Math.PI / 2; tube(0.2 * Math.cos(a) + 1e-4, 0.2 * Math.cos(b) + 1e-4, 1.3 + 0.2 * Math.sin(a), 1.3 + 0.2 * Math.sin(b), [0.62, 0.68, 0.74], 18); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new T.BufferAttribute(new Float32Array(n), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(c), 3)); g.setIndex(ix); g.computeBoundingSphere(); const m = new T.Mesh(g, OW.gfx.solid({ vcol: true, shine: 0.8, double: true })); OW.view.scene.add(m); return m;
  }
  P.update = () => {
    const on = Math.abs(cam.lat) > 81 && cam.agl < 500000; if (!on) { if (mesh && mesh.visible) { mesh.visible = false; if (pins) pins.group.visible = false; if (post) post.visible = false; } return; }
    if (!mesh) make(); if (!laid || laid[3] !== OW.frame || G.distance(laid[0], laid[1], cam.lat, cam.lon) > Math.max(0.4, cam.agl * 0.12) || Math.abs(laid[2] - cam.agl) > Math.max(4, laid[2] * 0.25)) lay(); mesh.visible = true; mesh.material.uniforms.uNorth.value = cam.lat > 0 ? 1 : 0;
    if (!pins) { pins = OW.pins.make({ color: '#f6cea0', labelRange: 60000 }); pins.set(SPOTS.map(s => ({ ...s, icon: 'dot', abs: true, alt: height(s.lat, s.lon) + s.alt, foot: height(s.lat, s.lon) }))); post = stand(); OW.place(post, SPOTS[2].lat, SPOTS[2].lon, height(SPOTS[2].lat, SPOTS[2].lon)); } pins.group.visible = post.visible = true;
  };
})();
