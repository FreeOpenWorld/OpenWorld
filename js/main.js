/* Open World: start up, the frame loop, and the last touches every picture gets on its way to the screen. */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, G = OW.geo, U = OW.U, cam = OW.cam;
  const canvas = document.getElementById('world'), boot = document.getElementById('boot'), bootSay = t => { const p = document.getElementById('bootSay'); if (p) p.textContent = t; }; let told = 'Unfolding the map';
  let renderer; try { renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false }); } catch (e) { bootSay('This needs WebGL 2. Turn on graphics acceleration in the browser settings and reload.'); boot.classList.add('stuck'); return; }
  OW.gfx.ready(renderer); renderer.toneMapping = T.NoToneMapping; renderer.info.autoReset = false;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(cam.fov, 1, 0.3, 1e5); scene.matrixWorldAutoUpdate = true;
  const A = OW.awake; let lost = false, lostAt = 0;
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; lostAt = Date.now(); boot.classList.remove('gone', 'ready', 'open'); boot.inert = false; { const g = document.getElementById('go'); if (g) g.hidden = true; } if (OW.ui && OW.ui.entered && !document.getElementById('bootSay')) { /* the last question of the way in still stands there: whoever is inside has answered it */ const say = document.createElement('p'); say.id = 'bootSay'; say.setAttribute('role', 'status'); document.getElementById('bootIn').replaceChildren(say); boot.classList.remove('asked'); for (const q of ['bootBack', 'bootSkip']) document.getElementById(q).hidden = true; } bootSay('The graphics card stopped. Picking up where you were'); });
  canvas.addEventListener('webglcontextrestored', () => { lost = false; if (OW.coming) OW.coming.again(); if (cam.mode === 'fly' && cam.agl < 60000) cam.hold = cam.agl; /* the ground comes back coarse first and can stand far too high: keep the height above it, or you are lifted and left there */ OW.world.restart(); OW.gfx.ready(renderer); OW.pins.redraw();
    if (OW.ui && !OW.ui.entered) { /* whoever had not come in yet finds the title again, and the way in, at once */ if (OW.intro && OW.intro.on) { boot.classList.add('open'); const g = document.getElementById('go'); if (g && g.onclick) g.hidden = false; } if (!settled) bootSay('Unfolding the map'); }
    setTimeout(() => { if (lost) return; if (!OW.ui || OW.ui.entered) { boot.classList.add('gone'); boot.inert = true; } else if (settled) boot.classList.add('ready'); }, 2500); /* the picture itself a little later: the ground comes back coarse first */ });
  const still = matchMedia('(prefers-reduced-motion: reduce)'); A.begun(); /* whoever waits for it goes on when this file is through */
  const view = (OW.view = { scene, camera, renderer, canvas, ratio: 1, lod: 1, fps: 60, shadows: true, bloom: true, scale: 1, look: { grain: 0.012, vignette: 0.3, grade: 1, bloom: 0.55 } }); /* grain: only as much as keeps the sky from showing bands. At 0.05 it read as noise over the whole picture, most of all in the dark and while moving */

  /* #lat,lon,height above ground,heading,pitch opens the world at that spot */
  const was = A.was, m = was ? [''].concat(was.at) : /^#(-?[\d.]+),(-?[\d.]+)(?:,([\d.]+))?(?:,(-?[\d.]+))?(?:,(-?[\d.]+))?/.exec(location.hash); /* was: loaded anew after the page had been thrown away, or by hand (js/awake.js): then exactly there again */ let agl0 = cam.agl; if (m && Math.abs(+m[1]) <= 90) { cam.lat = Math.max(-89.99999, Math.min(89.99999, +m[1])); cam.lon = G.wrapLon(+m[2]); agl0 = +(m[3] || 200); cam.heading = +(m[4] || 0); cam.pitch = +(m[5] || -15); cam.ground = 0; cam.h = agl0; cam.agl = agl0; bootSay('Unfolding the map'); }
  view.linked = !!m; if (OW.intro) OW.intro.on = !view.linked && !(OW.ai && OW.ai.back); // opened from a shared address, or back from connecting an AI (js/guide.js): go straight there, without the title
  /* No address to go by: the world opens over the visitor's own town, if anything says which that is (js/near.js). A
     visitor in or near Prague, and one about whom nothing can be told, gets the view the world has always opened with. */
  const hover = p => { if (!p || G.distance(p.lat, p.lon, cam.lat, cam.lon) < 15000) return bootSay(told = 'Unfolding the map of Dejvice'); if (p.by === 'browser') OW.shy = { lat: p.lat, lon: p.lon }; /* the visitor's own spot, which the address does not tell exactly (js/ui.js) */ cam.lat = p.lat; cam.lon = G.wrapLon(p.lon); agl0 = 420; cam.heading = 20; cam.pitch = -22; cam.ground = 0; cam.h = agl0; cam.agl = agl0; view.near = p; bootSay(told = p.name ? 'Unfolding the map of ' + p.name : 'Unfolding the map of where you are'); const n = document.getElementById('name'), w = document.getElementById('where'); if (n) n.textContent = p.name || ''; if (w) w.textContent = ''; };
  /* The aerial photo is on from the start, and with it the photographed 3D model of a city that has opened one (js/mesh.js) and what visitors have left in the world: their notes, and the avatars they opened to everybody (js/folk.js). An address that names its layers (&on=..., which may be empty) gets exactly those instead. */
  const START = (OW.start = ['aerial', 'mesh', 'left', 'folk']), named = /[#&]on=([\w,-]*)/.exec(location.hash), wanted = (named ? named[1].split(',') : START).filter(Boolean).slice(0, 12), early = wanted.filter(id => START.includes(id)); // other layers named in the address are switched on once the ground is there

  /* The picture is drawn to one side first, at a size that follows what the graphics card can keep up with, and then
     copied to the screen. On the way it gets what film gets: soft edges (FXAA, a tenth of the cost of hardware smoothing
     on a laptop), a little glow round bright lights, darker corners and a fine grain. Signs mark themselves (alpha 0) so their lettering stays crisp. */
  const rt = (w, h, depth) => new T.WebGLRenderTarget(w, h, { depthBuffer: depth, stencilBuffer: depth, generateMipmaps: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter }); // the stencil lets the inside of a house keep the land out (js/indoor.js)
  const stage = rt(4, 4, true), glowA = rt(2, 2, false), glowB = rt(2, 2, false), px = { value: new T.Vector2() }, res = { value: new T.Vector2() };
  const tri = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)), VS = 'varying vec2 vQ; void main(){ vQ = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }';
  const pass = (fs, uniforms) => { const q = new T.Mesh(tri, new T.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, uniforms, vertexShader: VS, fragmentShader: fs })); q.frustumCulled = false; const s = new T.Scene(); s.add(q); return { scene: s, u: uniforms }; };
  const flat = new T.Camera();
  /* glow: what is nearly white, shrunk to a sixteenth and blurred both ways */
  const bright = pass(/* glsl */ `uniform sampler2D uTex; uniform vec2 uPx; varying vec2 vQ;
void main() { vec3 s = vec3(0.); for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++) { vec4 c = texture2D(uTex, vQ + (vec2(float(i), float(j)) * 2. - 1.) * uPx); float l = max(c.r, max(c.g, c.b)), k = clamp((l - .8) / .2, 0., 1.); s += c.rgb * k * k * step(.5, c.a); } gl_FragColor = vec4(s * .25, 1.); }`, { uTex: { value: stage.texture }, uPx: px });
  const blurFS = /* glsl */ `uniform sampler2D uTex; uniform vec2 uStep; varying vec2 vQ;
void main() { vec3 s = texture2D(uTex, vQ).rgb * .227; s += (texture2D(uTex, vQ + uStep * 1.385).rgb + texture2D(uTex, vQ - uStep * 1.385).rgb) * .316; s += (texture2D(uTex, vQ + uStep * 3.231).rgb + texture2D(uTex, vQ - uStep * 3.231).rgb) * .070; gl_FragColor = vec4(s, 1.); }`;
  const blurH = pass(blurFS, { uTex: { value: glowA.texture }, uStep: { value: new T.Vector2() } }), blurV = pass(blurFS, { uTex: { value: glowB.texture }, uStep: { value: new T.Vector2() } });
  const soft = pass(/* glsl */ `uniform sampler2D uTex, uGlowTex; uniform vec2 uPx, uRes; uniform float uGrain, uVig, uGrade, uGlow, uSeed; varying vec2 vQ;
float lum(vec3 c) { return dot(c, vec3(.299, .587, .114)); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec4 m = texture2D(uTex, vQ); vec3 c = m.rgb;
  if (m.a >= .5) {
    float M = lum(c), a = lum(texture2D(uTex, vQ + vec2(-1., -1.) * uPx).rgb), b = lum(texture2D(uTex, vQ + vec2(1., -1.) * uPx).rgb), e = lum(texture2D(uTex, vQ + vec2(-1., 1.) * uPx).rgb), d = lum(texture2D(uTex, vQ + uPx).rgb);
    float lo = min(M, min(min(a, b), min(e, d))), hi = max(M, max(max(a, b), max(e, d)));
    if (hi - lo >= max(.035, hi * .10)) {
      vec2 g = vec2((e + d) - (a + b), (a + e) - (b + d)); g = clamp(g / (min(abs(g.x), abs(g.y)) + max((a + b + e + d) * .03125, .0078)), -8., 8.) * uPx;
      vec3 p = .5 * (texture2D(uTex, vQ - g / 6.).rgb + texture2D(uTex, vQ + g / 6.).rgb), q = p * .5 + .25 * (texture2D(uTex, vQ - g * .5).rgb + texture2D(uTex, vQ + g * .5).rgb); float l = lum(q);
      c = l < lo || l > hi ? p : q;
    }
  }
  if (uGlow > 0.) { vec3 g = texture2D(uGlowTex, vQ).rgb * uGlow; c = c + g - c * g; } // added the way light adds on film: never past white
  float l = lum(c);
  c *= mix(vec3(1.), vec3(1.035, 1., .952), smoothstep(.42, 1., l) * uGrade); c += vec3(-.006, .002, .016) * (1. - l) * (1. - l) * uGrade; // lights a little warmer, shadows a little cooler
  vec2 v = (vQ - .5) * vec2(min(uRes.x / uRes.y, 1.9), 1.) * vec2(1., 1.12); c *= 1. - uVig * smoothstep(.36, 1.08, length(v) * 1.16);
  c += (hash(floor(gl_FragCoord.xy) + uSeed) - .5) * uGrain * (1.15 - l * .7);
  gl_FragColor = vec4(c, 1.);
}`, { uTex: { value: stage.texture }, uGlowTex: { value: glowA.texture }, uPx: px, uRes: res, uGrain: { value: 0 }, uVig: { value: 0 }, uGrade: { value: 0 }, uGlow: { value: 0 }, uSeed: { value: 0 } });

  /* The canvas follows the window; the picture inside it follows the graphics card. sharp: how many dots of the picture go to
     one pixel of the page, along each side. It starts at 1.5 (or the screen's own figure, if that is less) and goes down where
     the card cannot keep up. Where it can, it goes on up, to 2 on a computer and 2.25 on a phone, whose screen has two or three:
     until December 2026 it stopped at 1.5 everywhere, and on a good phone the world looked softer than on a laptop. What a
     device can carry is found out by trying (tune, below) and kept in this browser, so that the next visit starts with it. */
  const coarse = matchMedia('(pointer: coarse)').matches, MOST = coarse ? 2.25 : 2, FIRST = 1.5, KEPT = 'openworld.sharp';
  const kept = (() => { try { const j = JSON.parse(localStorage.getItem(KEPT) || 'null'); return j && +j.r >= 0.6 && +j.r <= 2.25 && Date.now() - j.t < 30 * 86400000 ? j : {}; } catch (e) { return {}; } })();
  let W0 = 1, H0 = 1, sharp = Math.max(FIRST, +kept.r || 0), roof = +kept.top >= FIRST && Date.now() - kept.at < 7 * 86400000 ? +kept.top : MOST, grow = false, dpr = 0;
  view.fine = coarse && !!kept.fine; /* a phone that may have the photographed cities as finely as a computer (js/mesh.js) */
  const keep = more => { Object.assign(kept, more); try { if (sharp <= FIRST && roof >= MOST && !view.fine && !kept.bad) localStorage.removeItem(KEPT); /* nothing worth remembering */ else localStorage.setItem(KEPT, JSON.stringify({ r: +Math.max(FIRST, sharp).toFixed(2), top: roof < MOST ? +roof.toFixed(2) : undefined, at: kept.at, fine: view.fine || undefined, bad: kept.bad, t: Date.now() })); } catch (e) { /* then it is found out anew each time */ } };
  const fit = () => { const w = Math.max(1, Math.floor(W0 * view.scale)), h = Math.max(1, Math.floor(H0 * view.scale)); stage.setSize(w, h); const gw = Math.max(1, w >> 2), gh = Math.max(1, h >> 2); glowA.setSize(gw, gh); glowB.setSize(gw, gh); px.value.set(1 / w, 1 / h); blurH.u.uStep.value.set(1 / gw, 0); blurV.u.uStep.value.set(0, 1 / gh); view.ratio = (H0 / Math.max(1, innerHeight)) * view.scale; view.lod = view.ratio <= FIRST ? view.ratio : FIRST + (view.ratio - FIRST) / 2; /* how finely land and houses are fetched: half of what the picture gains above 1.5, for each step there costs loading and memory as well */ };
  const size = () => { const own = devicePixelRatio || 1; if (own !== dpr) { if (dpr) sharp = Math.max(sharp, Math.min(own, FIRST)); dpr = own; } /* the window went to another screen, or the page was enlarged */ const r = Math.min(own, Math.max(FIRST, sharp)); sharp = Math.min(sharp, r); view.scale = sharp / r; renderer.setPixelRatio(r); renderer.setSize(innerWidth, innerHeight, false); W0 = Math.max(1, Math.floor(innerWidth * r)); H0 = Math.max(1, Math.floor(innerHeight * r)); res.value.set(W0, H0); camera.aspect = innerWidth / innerHeight; U.uView.value.set(innerWidth, innerHeight); fit(); };
  addEventListener('resize', size); size();

  const basis = new T.Matrix4(), q1 = new T.Quaternion(), q2 = new T.Quaternion(), eul = new T.Euler(0, 0, 0, 'YXZ'), look = new T.Vector3(), here = [0, 0, 0];
  function aim() {
    // move the origin along with you, so numbers near the eye stay small and exact
    if (G.distance(OW.frame.lat, OW.frame.lon, cam.lat, cam.lon) > 2500 + cam.agl * 0.3) { OW.frame = new G.Frame(cam.lat, cam.lon); OW.world.rebase(); OW.pins.rebase(); OW.gfx.reshadow(); }
    const f = OW.frame, l = new G.Frame(cam.lat, cam.lon), e = f.dir(l.e), u = f.dir(l.u), s = f.dir(l.s); f.toWorld(cam.lat, cam.lon, cam.h, here);
    basis.set(e[0], u[0], s[0], 0, e[1], u[1], s[1], 0, e[2], u[2], s[2], 0, 0, 0, 0, 1); q1.setFromRotationMatrix(basis); eul.set(cam.pitch * G.D2R, -cam.heading * G.D2R, 0); q2.setFromEuler(eul);
    camera.position.set(here[0], here[1], here[2]); camera.quaternion.copy(q1).multiply(q2); const h = Math.max(1, cam.h), reach = Math.sqrt(h * (2 * G.R + h));
    // the near edge of sight stays as far out as the nearest wall allows: that is what keeps far-off houses from shimmering
    camera.near = Math.min(6e4, Math.max(0.2, Math.min(cam.agl * 0.12, (cam.clear ?? 1e9) * 0.4))); camera.far = Math.max(70000, reach * 1.25 + 4e5 * Math.min(1, cam.agl / 5e4) + (cam.agl > 2e5 ? 4.6e7 : 0)); camera.fov = cam.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); U.uCam.value.copy(camera.position); camera.getWorldDirection(look);
  }

  /* where on the ground is this pixel? */
  const ray = new T.Vector3();
  view.pick = (x, y) => {
    ray.set((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2, 0.5).unproject(camera).sub(camera.position).normalize(); const o = camera.position, f = OW.frame, geoAt = t => f.toGeo(o.x + ray.x * t, o.y + ray.y * t, o.z + ray.z * t);
    const above = t => { const g = geoAt(t); let h = OW.world.heightAt(g.lat, g.lon) ?? 0; if (t < 4000 && cam.agl < 3000) { const b = OW.world.buildingAt(g.lat, g.lon); if (b) h = Math.max(h, b.top); const m = OW.mesh && OW.mesh.live ? OW.mesh.top(g.lat, g.lon) : null; if (m !== null) h = Math.max(h, m); /* in a photographed city, what you point at is what you see */ } return g.h - h; };
    let t = 0, d = above(0), last = 0; for (let i = 0; i < 260; i++) { last = t; t += Math.max(1.2, Math.min(d * 0.6, 1e6)); d = above(t); if (d <= 0) { let a = last, b = t; for (let k = 0; k < 18; k++) { const m2 = (a + b) / 2; if (above(m2) > 0) a = m2; else b = m2; } return { ...geoAt(b), dist: b }; } if (t > 9e7 || (d > cam.h * 1.5 && ray.y > 0)) return null; } return null;
  };

  let prev = performance.now(), drew = prev, frames = 0, since = prev, settled = false, landed = false, began = 0, seed = 0, seedT = 0, laid = false, covered = 0, idle = 0, hush = 0, warmed = false, saidAt = 0;
  /* One step of the world: everything but the drawing. A browser draws no pictures of a tab that is hidden or of a window behind another, and until 30 December 2026
     the page then stopped opening as well: whoever minimised it found it where he had left it. Now it goes on by these steps alone (see beat) */
  function step(now) {
    const dt = Math.min(0.25, (now - prev) / 1000); prev = now;
    // until a fine enough piece of ground has arrived, keep the height you came for above whatever ground is known
    const g = OW.world.heightAt(cam.lat, cam.lon);
    if (!landed && g !== null) { if (OW.controls.used() || cam.flight) landed = true; else { cam.h += g - cam.ground; cam.ground = g; if (OW.world.heightZ >= 11 || OW.world.settled) { landed = true; cam.h = g + agl0; if (agl0 < 3) cam.mode = 'walk'; else if (m) OW.controls.arrive(agl0); if (OW.ui) OW.ui.mode(); } } }
    if (g !== null) { if (OW.intro && OW.intro.on) OW.intro.frame(dt); else OW.controls.update(dt); }
    aim(); OW.solid.lay(); OW.sky.update(dt, cam, camera); OW.world.update(dt, cam); if (OW.poles) OW.poles.update(); if (OW.indoor) OW.indoor.update(dt); if (OW.enter) OW.enter.update(dt); if (OW.bridges) OW.bridges.update(dt); if (OW.folk) OW.folk.update(dt); OW.layers.update(dt); OW.pins.update(dt);
    if (now - saidAt > 1000) { saidAt = now; if (OW.ui) OW.ui.second(); watching(); }
    if (!laid && OW.world.started && (OW.here.at || now - began > 1800)) { laid = true; for (const id of early) OW.layers.turnOn(id); OW.world.laid(); } // the photo goes down as soon as the world knows which country it is over, so the ground is painted once and not twice
    if (!settled && OW.world.started && ((OW.world.settled && (warmed || now - began > 6000)) || now - began > 12000) && OW.world.stats.ground > 3) { settled = true; view.settled = true; A.lift(); setTimeout(A.files, 9000); if (OW.ui && OW.ui.ready) OW.ui.ready(); else boot.classList.add('gone'); for (const id of wanted) OW.layers.turnOn(id); } // the title stays up until you say you want in (js/ui.js)
  }
  /* the steps where no pictures are drawn: only while the page opens, and while what it asked for then is still coming in */
  let halt = null; const beat = () => { const now = performance.now(); if (now - drew < 240 || OW.paused || lost || !OW.world.started) return; if (settled && (OW.world.busy() < 8 || now - began > 90000)) { if (halt) halt(); halt = null; return; } step(now); };
  /* the screen of a phone stays on while something moves by itself and one only looks */
  const watching = () => { const runs = [...OW.layers.running.keys()].some(id => { const d = OW.layers.byId.get(id); return d && d.controls.some(c => c.type === 'button' && c.on && c.stop !== c.label); }); if (cam.flight || OW.controls.ride || runs || (cam.mode === 'drive' && cam.speed > 1)) A.hold('watching', 25); if (!settled) A.hold('opening', 60); else A.free('opening'); };

  /* While much is still coming in, fewer pictures are drawn, as long as nobody moves. In a laptop and in a phone the processor and the graphics card live off one and
     the same budget of power: at fifty pictures a second of a view that hardly changes, the workers that bring the ground and the houses got so little of it that they took
     three times as long (found on 30 December 2026). rest: so many milliseconds from one picture to the next at least. Behind the title thirty pictures a second will always do */
  let inkAt = 0, eased = false, spot = '', spotAt = 0; const rest = now => {
    if (view.steady) return 0; if (!settled) return 400; const loading = OW.world.busy() > 6 || (!!OW.mesh.city && OW.mesh.city.waiting > 4); if (OW.intro && OW.intro.on) return loading ? 60 : 30; if (!loading) return 0;
    const s = cam.lat.toFixed(7) + cam.lon.toFixed(7) + cam.h.toFixed(2) + cam.heading.toFixed(2) + cam.pitch.toFixed(2); if (s !== spot) { spot = s; spotAt = now; } return now - spotAt > 400 && !cam.flight ? 50 : 0; };
  function frame(now) {
    requestAnimationFrame(frame); drew = now; if (OW.paused || lost || renderer.getContext().isContextLost()) { prev = now; return; } covered = OW.menu ? OW.menu.covers() : 0; if (covered && ++idle % covered) return; /* a page fills the whole screen of a phone: the world behind it goes on with one picture in six, and the page scrolls without a jerk. On a large screen a strip of the world is left beside it, and gets one in three */
    if (now < hush) { eased = true; prev = now; return; } /* while the menu or a page slides in, the world holds its breath for as long as that takes (view.holds) */
    const empty = grow; if (grow) { grow = false; size(); } // a larger canvas comes up empty: it is filled within this same picture, so nothing blinks
    { const r = empty ? 0 : rest(now); if (r && now - inkAt < r - 5) { eased = true; if (now - prev > 40) step(now); return; } } inkAt = now;
    step(now); if (!warmed && !settled) return; /* nothing can be seen yet, and the programs of the graphics card are still being prepared: a picture now would only wait for them */
    OW.gfx.tops(renderer, scene, cam, OW.world.sig); renderer.info.reset();
    OW.gfx.shadows(renderer, scene, camera.position, look, cam.agl, view.shadows);
    renderer.setRenderTarget(stage); renderer.render(scene, camera); view.calls = renderer.info.render.calls; view.triangles = renderer.info.render.triangles;
    const L = view.look, u = soft.u, glow = view.bloom && L.bloom > 0;
    if (glow) { renderer.setRenderTarget(glowA); renderer.render(bright.scene, flat); renderer.setRenderTarget(glowB); renderer.render(blurH.scene, flat); renderer.setRenderTarget(glowA); renderer.render(blurV.scene, flat); }
    if (!still.matches && now - seedT > 41) { seedT = now; seed = (seed + 17.13) % 289; } // the grain changes 24 times a second, like film; it holds still if you asked for less motion
    u.uGlow.value = glow ? L.bloom : 0; u.uGrain.value = L.grain; u.uVig.value = L.vignette; u.uGrade.value = L.grade; u.uSeed.value = seed;
    renderer.setRenderTarget(null); renderer.render(soft.scene, flat);
    frames++; if (now - since > 1000) { view.fps = Math.round((frames * 1000) / (now - since)); frames = 0; since = now; tune(now); eased = false; }
  }

  /* Keep it smooth, but only by steps that help. Each step down is checked a few seconds later: if the pictures did not
     come faster, it is taken back and that knob is left alone (a screen that shows 30 pictures a second cannot be made
     faster by showing less). A step up that makes the pictures come noticeably slower is taken back as well, and how sharp
     the picture was before is then the most it gets on this device. */
  const LOW = () => { const own = devicePixelRatio || 1; return own < FIRST ? own * 0.6 : 0.9; }, STEP = () => 0.14 * Math.min(FIRST, devicePixelRatio || 1), TOP = () => Math.min(devicePixelRatio || 1, roof), set = v => { sharp = +v.toFixed(3); grow = true; return true; };
  const KNOBS = [
    { id: 'size', least: 48, down: () => sharp > LOW() + 0.01 && set(Math.max(LOW(), sharp - STEP())), up: () => sharp < TOP() - 0.01 && set(Math.min(TOP(), sharp + STEP())), over: was => { roof = Math.max(FIRST, was); kept.at = Date.now(); /* tried again in a week: something else may have kept the device busy */ } },
    { id: 'glow', down: () => view.bloom && !(view.bloom = false), up: () => !view.bloom && (view.bloom = true) },
    { id: 'shadows', down: () => view.shadows && !(view.shadows = false), up: () => !view.shadows && (view.shadows = true) },
    { id: 'detail', down: () => OW.world.quality > 0.71 && ((OW.world.quality = +(OW.world.quality - 0.15).toFixed(2)), true), up: () => OW.world.quality < 0.84 && ((OW.world.quality = +(OW.world.quality + 0.15).toFixed(2)), true) },
    { id: 'photo', least: 45, down: () => view.fine && !(view.fine = false), up: () => coarse && !view.fine && !kept.bad && (view.fine = true) }, // photographed cities on a phone: what is fetched from now on is as fine as on a computer
  ], UP = ['detail', 'shadows', 'glow', 'size', 'photo'].map(id => KNOBS.find(k => k.id === id));
  const hist = []; let slow = 0, fast = 0, trial = null, patience = 6;
  canvas.addEventListener('webglcontextlost', () => { if (sharp > FIRST || view.fine) { roof = FIRST; view.fine = false; set(Math.min(sharp, FIRST)); trial = null; keep({ bad: 1, at: Date.now() }); } }); // it was too much for this device: back to what every device gets, and it stays so
  const median = a => a.slice().sort((x, y) => x - y)[a.length >> 1];
  function tune(now) {
    if (covered || eased || view.steady || document.hidden || !settled || OW.world.busy() > 14 || (OW.intro && OW.intro.on)) { /* view.steady is for tests that must not change the picture */ slow = fast = 0; hist.length = 0; if (trial) trial.t = now; return; }
    hist.push(view.fps); if (hist.length > 4) hist.shift();
    if (trial) { // did the last step help?
      if (now - trial.t < 3500 || hist.length < 3) return; const after = median(hist);
      if (trial.dir < 0 && after < trial.before * 1.1) { trial.k.up(); trial.k.rest = now + 300000; } // no use: put it back, leave this knob alone for five minutes
      else if (trial.dir > 0 && after < (trial.k.least || 30) && after < trial.before * 0.9) { trial.k.down(); if (trial.k.over) trial.k.over(trial.was); patience = Math.min(120, patience * 2); keep(); } // too much: step back down, and wait longer next time
      else if (trial.k.id === 'size' || trial.k.id === 'photo') keep();
      trial = null; slow = fast = 0; hist.length = 0; return;
    }
    if (view.fps < (sharp > FIRST ? 40 : 26)) { slow++; fast = 0; } // what was given on top is taken back earlier
    else if (view.fps > 55) { fast++; slow = 0; } else slow = fast = 0;
    if (slow > 3 && hist.length >= 3) { const k = KNOBS.find(q => !(q.rest > now) && q.down()); if (k) { trial = { k, dir: -1, was: sharp, before: median(hist), t: now }; hist.length = 0; } slow = 0; }
    if (fast > patience && hist.length >= 3) { const was = sharp, k = UP.find(q => !(q.rest > now) && q.up()); if (k) { trial = { k, dir: 1, was, before: median(hist), t: now }; hist.length = 0; } fast = 0; }
  }
  view.tune = { knobs: KNOBS, state: () => ({ sharp, roof, fine: view.fine, scale: view.scale, bloom: view.bloom, shadows: view.shadows, quality: OW.world.quality, trial: trial && trial.k.id }) };

  /* while the first pieces of map are on their way, the graphics card prepares every program it will need */
  async function warm() {
    const g = OW.gfx.warm(); scene.add(g);
    try { // each program is prepared for the kind of surface it will draw to; the waiting itself does not hold up the pictures
      renderer.setRenderTarget(stage); const jobs = [renderer.compileAsync(scene, camera)]; renderer.setRenderTarget(glowA); for (const p of [bright, blurH, blurV]) jobs.push(renderer.compileAsync(p.scene, flat)); renderer.setRenderTarget(null); jobs.push(renderer.compileAsync(soft.scene, flat)); await Promise.all(jobs);
    } catch (e) { console.info('warm-up skipped', e && e.message); }
    scene.remove(g); g.traverse(o => { if (o.geometry) o.geometry.dispose(); });
  }
  const begin = () => { OW.frame = new G.Frame(cam.lat, cam.lon); view.aim = aim; OW.sky.init(scene); OW.controls.init(canvas); OW.ui.init(); aim(); if (was) OW.ui.back(was); else OW.ui.offer(); /* the way in is offered at once: whoever takes it is let in as soon as there is ground to stand on */ OW.here.update();
    OW.world.init(() => bootSay(navigator.onLine === false ? 'There is no connection. The map comes as soon as there is one' : 'The map server does not answer. Asking again')).then(() => { bootSay(told); began = prev = performance.now(); cam.h = cam.ground + agl0; OW.here.update(); warm().finally(() => { warmed = true; }); requestAnimationFrame(frame); halt = A.clock(beat); }, e => { bootSay('This page could not start. Reload it, please.'); boot.classList.add('stuck'); console.error(e); }); };
  OW.world.prepare(); A.hold('opening', 60); /* what does not depend on the place is under way while the place is still being found out */
  if (m || !OW.near) begin(); else OW.near.then(hover, () => hover(null)).then(begin); // the answer is waited for a moment at most, and usually is there before this file has loaded

  /* ---- away, and back (js/awake.js) ---- */
  A.onBack(ms => {
    OW.world.wake(); OW.net.wake(); if (OW.mesh && OW.mesh.wake) OW.mesh.wake();
    /* a phone may take the graphics card away meanwhile and not give it back: then the page begins anew, at this very spot */
    if (lost || renderer.getContext().isContextLost()) { const t = Date.now(); setTimeout(() => { if ((lost || renderer.getContext().isContextLost()) && !document.hidden && lostAt <= t) { A.keep(); location.reload(); } }, 9000); }
  });
  A.onAway(() => { if (!settled) return; /* still opening: that goes on */ OW.world.rest(coarse); OW.net.rest(); if (coarse && OW.mesh && OW.mesh.rest) OW.mesh.rest(); });
  /* where one is, for this tab alone: the exact spot, the address, and a small picture of what one sees */
  let small = null; const shot = () => { if (lost || !settled || renderer.getContext().isContextLost()) return ''; try { const k = Math.min(1, 960 / Math.max(canvas.width, canvas.height)), w = Math.round(canvas.width * k), h = Math.round(canvas.height * k); renderer.setRenderTarget(stage); renderer.render(scene, camera); renderer.setRenderTarget(null); renderer.render(soft.scene, flat); small = small || document.createElement('canvas'); small.width = w; small.height = h; small.getContext('2d').drawImage(canvas, 0, 0, w, h); const u = small.toDataURL('image/jpeg', 0.55); return u.length < 900000 ? u : ''; } catch (e) { return ''; } };
  /* Whether that helps depends on the browser. In Safari and Firefox on a Mac it does. In Chrome, Brave and Edge it is the other way round: a canvas that stops for a moment
     makes them change how they bring it onto the screen, and that took 0.3 seconds each time in Brave on a laptop with Intel graphics, while going on drawing cost nothing
     (both measured on 31 December 2026; `menu` in tests/browsers/real.mjs) */
  view.holds = !/Chrom(?:e|ium)\//.test(navigator.userAgent); view.hush = ms => { if (settled && view.holds) hush = Math.max(hush, performance.now() + ms); };
  view.shot = () => shot(); /* the world as it stands, without what lies over it: for a report (js/report.js) */
  A.state = () => { if (!OW.ui || !OW.ui.entered) return null; if (!landed) return A.was; const f = cam.flight; /* on the way somewhere: then there. Indoors: on the ground floor of that house */
    return { at: f ? [f.b[0], f.b[1], Math.max(1.7, f.h1), (f.head + f.turn + 360) % 360, f.p1] : [cam.lat, cam.lon, OW.indoor && OW.indoor.on ? 1.7 : Math.max(0.5, cam.agl), cam.heading, cam.pitch], mode: f ? f.then || 'fly' : cam.mode, hash: location.hash, pic: shot() }; };
  if (OW.me) OW.me.watch(u => { if (!u) A.forget(); }); /* whoever signs out leaves no picture of what was his behind */
  /* markers are painted on a sheet with the same lettering as the page: paint them again once it has arrived */
  Promise.all([document.fonts.load('700 30px "Sofia Sans"'), document.fonts.ready]).then(() => OW.pins.redraw()).catch(() => {});
})();
