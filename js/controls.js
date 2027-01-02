/* Open World: walking, flying, driving, zooming out to orbit, and flying to places.
   Near the ground every move goes through js/phys.js: walls stop you, roofs carry you, and off an edge you fall.
   Driving: a small car that follows the ground anywhere on Earth. W and S for the pedals, A and D to steer, Shift to go
   faster; you ride behind it and can look round. Houses stop it as they stop you.

   Turning one's head. With a mouse the picture sticks to the pointer. Under a finger that took three to five swipes to look behind oneself, for a phone is narrow and the
   picture on it shows little more than thirty degrees of the way round (found by Ranaji on 1 January 2027, above all in rooms). So a finger turns further than it goes, as in
   games for phones: a swipe across the screen is about half a turn, a slow finger turns gently, so that one can still aim, and a quick one further. Whoever lets go in the
   middle of a swipe sees the picture run on for a moment; a finger that rests before it lifts stops dead, and so does anybody who wants little motion. */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, { clamp, smooth } = OW.sky, EYE = 1.7, END = 90 - 1e-9; // a hair short of the pole, where no direction is north any more
  const cam = (OW.cam = { lat: 50.1052, lon: 14.3862, h: 420, heading: 122, pitch: -13, ground: 225, floor: 225, agl: 195, mode: 'fly', speed: 0, fov: 62, flight: null, v: [0, 0, 0], fall: 0, clear: 1e9 });
  const keys = new Set(), touch = { x: 0, y: 0, up: 0 };
  let zoom = 0, moved = false, spot = null, roofT = 0;
  /* how far ahead of you the spot in the middle of the picture lies, for a height and a tilt. From high up it draws in under you. */
  const ahead = (h, pitch) => (pitch > -7 ? 0 : Math.min(h / Math.tan(-pitch * G.D2R), h * 7) * (1 - smooth(3e5, 3e6, h)));
  const typing = () => /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '') && document.activeElement.type !== 'range';
  const MOVE = /^(KeyW|KeyA|KeyS|KeyD|KeyQ|KeyE|KeyC|Space|ArrowUp|ArrowDown|ArrowLeft|ArrowRight)$/;

  const C = (OW.controls = { keys, touch, onClick: null, onMove: null });
  /* the steepest you may look up at a given height, so the Earth stays in view from orbit */
  const dip = h => Math.acos(G.R / (G.R + Math.max(1, h))) * G.R2D;
  const maxPitch = h => (h < 60000 ? 88 : clamp(88 - smooth(60000, 400000, h) * 78 - dip(h) * 0.75, -88, 88));
  const orbiting = () => cam.agl > 80000;

  /* How much stands on the ground at a spot of a photographed city: a parked car, a hedge, a tree. Nothing of it stops
     you (js/phys.js knows houses only), but nobody wants to be set down in the middle of a bush. */
  const lump = (lat, lon) => { const M = OW.mesh, g = OW.world.heightAt(lat, lon); if (!M || !M.live || g === null) return 0; const t = M.top(lat, lon); return t === null ? 0 : t - g; };
  /* the nearest spot where you can stand in the open, looked for in rings round the one asked for, ahead of you first */
  const around = (lat, lon, ok, far = 40) => { if (ok(lat, lon)) return [lat, lon]; for (const r of [1.5, 3, 5, 8, 12, 18, 26, 40]) { if (r > far) break; for (let k = 0; k < 12; k++) { const p = G.dest(lat, lon, cam.heading + k * 30 * (k % 2 ? 1 : -1), r); if (ok(p[0], p[1])) return p; } } return null; };
  const RING = [[1.2, 0], [0, 1.2], [-1.2, 0], [0, -1.2], [2.5, 0], [1.8, 1.8], [0, 2.5], [-1.8, 1.8], [-2.5, 0], [-1.8, -1.8], [0, -2.5], [1.8, -1.8]];
  const openGround = (lat, lon, far) => around(lat, lon, (a, b) => { const g = OW.world.heightAt(a, b); if (g === null || lump(a, b) >= 0.45 || !OW.phys.free(a, b, g + 0.45, g + EYE + 0.2, OW.phys.walkR + 0.3)) return false; for (const [e, n] of RING) { const q = G.offset(a, b, e, n); if (lump(q[0], q[1]) >= 0.7) return false; } return true; }, far); // a clearing: nothing for a few steps all round
  /* and the nearest spot with nothing over your head: no storey above a passage, no eaves, no crown of a tree */
  const openSky = (lat, lon, feet) => around(lat, lon, (a, b) => { const P = OW.phys, M = OW.mesh, t = M && M.live ? M.top(a, b) : null; return (t === null || t < feet + 2.4) && P.ceiling(a, b, feet + EYE) > feet + 60 && P.within(a, b, feet + 0.6, feet + 50) === null; }, 26);
  /* Set down facing a wall, or the dark side of a tree a few steps off, you see nothing of where you are. So after a landing
     you are turned towards the most open view, if the one you have is shut in. */
  const sight = h => { let d = 0; for (const s of [2, 4, 7, 11, 16, 23, 32]) { const p = G.dest(cam.lat, cam.lon, h, s), g = OW.world.heightAt(p[0], p[1]); if (g === null || lump(p[0], p[1]) > 1.6 || OW.phys.within(p[0], p[1], g + 1, g + 2.6) !== null) break; d = s; } return d; };
  const faceOpen = () => { const now = sight(cam.heading); if (now >= 16) return; let best = null, bd = now * 1.6 + 3; for (let a = 30; a < 360; a += 30) { const h = cam.heading + (a > 180 ? a - 360 : a) * 1, d = sight(h) - Math.abs(a > 180 ? a - 360 : a) / 90; if (d > bd) { bd = d; best = h; } } if (best !== null) cam.turnTo = (best + 720) % 360; };
  /* In a photographed city one stands on the street one sees, also where the land lies metres below it (OW.mesh.street). The
     photographed pieces often arrive after you do, and then you would be under the paving: so this is looked at again and
     again. You are lifted only where nothing of the photo lies at your own height, for down on a quay there is a street of
     its own; never onto the deck of a bridge that you pass below, nor onto a house, and only onto what meets the land
     somewhere, which the crown of a tree does not. */
  let looked = 0; const onto = feet => { const now = performance.now(), M = OW.mesh; if (now - looked < 400 || !M || !M.live || !M.street) return feet; looked = now; const g = OW.world.heightAt(cam.lat, cam.lon); if (g === null || feet > g + 0.6) return feet; const own = M.top(cam.lat, cam.lon, feet + 0.6); if ((own !== null && own > feet - 1.5) || OW.world.buildingAt(cam.lat, cam.lon) || (OW.bridges && OW.bridges.floor(cam.lat, cam.lon, 1e9) !== null)) return feet; const s = M.street(cam.lat, cam.lon, feet + 7, 0, g); return s !== null && s > feet + 0.25 && M.joined(cam.lat, cam.lon, s) ? s : feet; };
  /* Set down from above on a spot where a bridge is, one stands on the bridge: that is what was seen from there. Its deck may
     come a few seconds after you; until you walk off, you are lifted onto it. And whoever opens the link of somebody who stood
     on a bridge, on a roof or on paving above the land stands there as well, and does not hover. */
  const deckAt = (lat, lon) => { const z = OW.bridges ? OW.bridges.floor(lat, lon, 1e9) : null, g = OW.world.heightAt(lat, lon); return z === null || g === null ? 0 : Math.max(0, z - g); };
  const fresh = feet => { const q = cam.fresh; if (performance.now() > q.until || G.distance(q.lat, q.lon, cam.lat, cam.lon) > 4) { cam.fresh = null; return feet; } const up = deckAt(cam.lat, cam.lon); if (up <= 0.6) return feet; cam.fresh = null; return Math.max(feet, cam.ground + up); };
  C.arrive = agl => { if (agl < 60000) cam.hold = agl; if (agl < 200) cam.fresh = { lat: cam.lat, lon: cam.lon, until: performance.now() + 25000, link: true }; };
  /* somebody else leads: C.ride(dt, zoom) puts the camera where it belongs, and says false when it lets go (js/folk.js) */
  C.ride = null;
  C.setMode = m => { const led = !!C.ride; C.ride = null;
    if (m === cam.mode && !cam.flight && !(led && m === 'fly')) return; cam.fresh = null; /* whoever walks along with somebody is in the air for the page already, and still means it when he presses Fly */
    cam.flight = null; spot = null; cam.turnTo = null; cam.aim = null;
    if (m === 'drive') { if (cam.agl > 60) return C.flyTo({ lat: cam.lat, lon: cam.lon, agl: 6, pitch: -8, then: 'drive' }); if (OW.enter) OW.enter.out(); /* no car starts in a living room */ park(); cam.mode = 'drive'; cam.fall = 0; cam.hold = null; if (OW.ui) OW.ui.mode(); return; }
    if (m === 'walk') { const f = cam.agl < 600 ? OW.phys.floor(cam.lat, cam.lon, cam.h) : null, on = f === null ? 0 : Math.max(0, f - cam.ground), p = (on < 0.6 && cam.agl < 600 && openGround(cam.lat, cam.lon)) || [cam.lat, cam.lon], hop = G.distance(cam.lat, cam.lon, p[0], p[1]); // down to whatever is right below: the roof you hover over, or the street, there on a spot that is free
      if (cam.h - cam.ground - on > 60 || hop > 0.5) C.flyTo({ lat: p[0], lon: p[1], agl: on + EYE, pitch: -2, then: 'walk', land: true, time: cam.h - cam.ground - on > 60 ? 0 : 0.9 }); else { cam.mode = 'walk'; cam.fall = 0; } }
    else { /* up and away: out by the door first if you are in a house, and from a spot with open sky, so that no ceiling, no eaves and no tree is flown through */
      if (cam.agl < 12 && OW.enter) OW.enter.out(); cam.mode = 'fly';
      if (cam.agl < 12) { const feet = cam.h - EYE, p = openSky(cam.lat, cam.lon, feet) || [cam.lat, cam.lon]; C.flyTo({ lat: p[0], lon: p[1], agl: 45, pitch: Math.min(cam.pitch, -12), time: 1.6 }); } }
    if (OW.ui) OW.ui.mode();
  };

  /* Looking at a thing. A flight that is for a thing (look: { lat, lon, up or abs }) turns to it over its last part, and
     the camera goes on facing it after setting down, while the ground under both is still coming into focus and the
     camera is still being moved (onto open ground, onto a roof, to its height). It lets go at the first touch.
     Somebody who walks says himself where he is now (at: () => { lat, lon, abs }, or null): the eyes go with him for a while. */
  const aimAt = k => { const p = k.at ? k.at() : k; if (!p) return null; const d = G.distance(cam.lat, cam.lon, p.lat, p.lon); if (!(d > 0.5)) return null; const h = p.abs ?? (OW.world.heightAt(p.lat, p.lon) ?? cam.ground) + (p.up || 0); return [G.bearing(cam.lat, cam.lon, p.lat, p.lon), clamp(Math.atan2(h - cam.h, d) * G.R2D - (k.low || 0), -89, maxPitch(cam.h))]; }; /* low: so many degrees below it, so that it stands above the middle: over a card that fills the lower half of a phone (js/ui.js) */
  const turnAim = (k, w) => { const a = aimAt(k); if (!a) return; cam.heading = (cam.heading + (((a[0] - cam.heading + 540) % 360) - 180) * w + 360) % 360; cam.pitch += (a[1] - cam.pitch) * w; };
  C.aim = k => { if (cam.flight) return; cam.turnTo = null; cam.aim = k && isFinite(k.lat) && isFinite(k.lon) ? { ...k, t: 0 } : null; };
  /* how long a flight takes: so far, from this height to that one */
  C.takes = (d, h0, h1) => clamp(1.3 + Math.log(1 + d / 400) * 0.52 + Math.abs(Math.log(h1 / h0)) * 0.28, 1.4, 8.5);
  C.flyTo = o => {
    if (!isFinite(o.lat) || !isFinite(o.lon)) return; C.ride = null; o = { ...o, lat: clamp(o.lat, -END, END), lon: G.wrapLon(o.lon) }; spot = null;
    const d = G.distance(cam.lat, cam.lon, o.lat, o.lon), h0 = Math.max(1.5, cam.agl), h1 = Math.max(EYE, o.agl ?? 200);
    const top = Math.max(h0, h1, Math.min(d * 0.42, 5200000)), lift = Math.log(top / Math.max(h0, h1));
    if (o.look && G.distance(o.lat, o.lon, o.look.lat, o.look.lon) > 1) o.heading = G.bearing(o.lat, o.lon, o.look.lat, o.look.lon); // the way the thing lies from where the flight ends, not from where it begins: over a long way the two differ
    let turn = ((o.heading ?? cam.heading) - cam.heading) % 360; if (turn > 180) turn -= 360; if (turn < -180) turn += 360;
    cam.mode = 'fly'; cam.v = [0, 0, 0]; zoom = 0; cam.aim = null;
    cam.flight = { t: 0, time: o.time || C.takes(d, h0, h1), a: [cam.lat, cam.lon], b: [o.lat, o.lon], h0, h1, lift, head: cam.heading, turn, p0: cam.pitch, p1: o.pitch ?? cam.pitch, then: o.then, done: o.done, land: o.land, look: o.look, stray: o.exact ? 0 : o.look ? 5 : 40, g0: cam.ground }; /* stray: how far from the spot open ground may be looked for. Whoever flies to see something is not set down round the corner of it */
    if (OW.ui) OW.ui.mode();
  };
  C.stop = () => { cam.hold = null; cam.aim = null; if (cam.flight) { const f = cam.flight; cam.flight = null; if (f.then === 'walk' && cam.agl < 40) cam.mode = 'walk'; if (OW.ui) OW.ui.mode(); } };
  /* Change only the height. The spot in the middle of the picture stays there: you stand back from it as far as the new
     height and its tilt ask for, from orbit you look straight down on it, and the street stop sets you down on it. So
     going up the scale and down again brings you back to where you were, and not to wherever the tilt happened to
     point from high up. */
  C.rise = agl => {
    if (agl <= 3 && cam.mode === 'walk' && !cam.flight) return;
    const high = agl > 1e6, want = high ? -89 : agl > 20000 ? -52 : agl > 700 ? -34 : agl > 30 ? -16 : -4, head = cam.heading;
    const reach = cam.pitch < -80 ? 0 : Math.min(cam.agl / Math.tan(clamp(-cam.pitch, 4, 89) * G.D2R), 6 * cam.agl, 4e5), s = G.dest(cam.lat, cam.lon, head, reach);
    if (agl <= 3) return C.flyTo({ lat: s[0], lon: s[1], agl: EYE + deckAt(s[0], s[1]), pitch: -2, then: 'walk', land: true }); // down to the street: onto that very spot
    const back = high ? 0 : Math.min(agl / Math.tan(-want * G.D2R), agl * 4), p = G.dest(s[0], s[1], reach > 1 ? G.bearing(s[0], s[1], cam.lat, cam.lon) : head + 180, back);
    C.flyTo({ lat: p[0], lon: p[1], agl, pitch: want, heading: high ? 0 : head });
  };

  /* Bring a spot to the middle of the picture: from the height and at the tilt you have, unless you say otherwise. */
  C.ahead = ahead; C.centre = (lat, lon, o = {}) => { const agl = o.agl ?? cam.agl, pitch = o.pitch ?? (agl > 1e6 ? -89 : cam.pitch), head = o.heading ?? (agl > 1e6 ? 0 : cam.heading), back = ahead(agl, pitch), p = back > 1 ? G.dest(lat, lon, head + 180, back) : [lat, lon]; C.flyTo({ lat: p[0], lon: p[1], agl, pitch, heading: head, time: o.time ?? 1.3 }); };
  /* North up. Whatever is in the middle of the picture stays there, seen at the tilt that suits the height; from orbit that is straight down on it. On foot you only turn. */
  C.level = () => { if (cam.flight) C.stop(); if (cam.mode !== 'fly') { if (cam.mode === 'walk') cam.turnTo = 0; return; } const a = Math.max(2, cam.agl), d = ahead(a, cam.pitch), s = d > 1 ? G.dest(cam.lat, cam.lon, cam.heading, d) : [cam.lat, cam.lon]; C.centre(s[0], s[1], { heading: 0, pitch: a > 1e6 ? -89 : a > 20000 ? -52 : a > 700 ? -34 : a > 30 ? Math.min(cam.pitch, -16) : cam.pitch, time: 1.1 }); };
  /* degrees to the right and upwards for a finger that has gone dx, dy pixels at v pixels in a millisecond. Never less than what sticks to the finger */
  const ease01 = x => { const t = clamp(x, 0, 1); return t * t * (3 - 2 * t); };
  C.swipe = (dx, dy, v, { fov, w, h, pitch }) => { const k = fov / h, g = 0.5 + 0.65 * ease01((v - 0.12) / 0.98); return [-dx * Math.max(k / Math.max(0.35, Math.cos(pitch * G.D2R)), (150 * g) / clamp(w, 300, 620)), dy * Math.max(k, (115 * g) / clamp(h, 300, 900))]; };
  let spin = null; const calm = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  const turnBy = (a, b) => { spot = null; cam.aim = null; cam.heading = (cam.heading + a + 720) % 360; cam.pitch = clamp(cam.pitch + b, -89, maxPitch(cam.h)); };
  /* the picture runs on after a flick: at most some forty degrees, and it is over within a second */
  const run = (C.runOn = dt => { if (!spin) return; if (C.held || cam.flight || keys.size) { spin = null; return; } turnBy(spin[0] * dt, spin[1] * dt); const s = Math.exp(-dt / 0.23); spin[0] *= s; spin[1] *= s; if (Math.hypot(spin[0], spin[1]) < 2) spin = null; });
  C.init = el => {
    const ptr = new Map(); let down = null, pinch = 0, quick = 0, at = 0, trail = [];
    const finger = (e, dx, dy) => { const ms = clamp(e.timeStamp - at || 16, 4, 60); at = e.timeStamp; quick += (Math.hypot(dx, dy) / ms - quick) * 0.4; const t = C.swipe(dx, dy, quick, { fov: cam.fov, w: innerWidth, h: innerHeight, pitch: cam.pitch }); turnBy(t[0], t[1]); trail.push([e.timeStamp, t[0], t[1]]); while (trail.length > 1 && e.timeStamp - trail[0][0] > 90) trail.shift(); };
    /* let go: how fast it turned during the last moment, and nothing if the finger had come to rest */
    const fling = e => { const l = trail; trail = []; if (calm.matches || l.length < 3 || e.timeStamp - l[l.length - 1][0] > 55) return; const s = Math.max(24, e.timeStamp - l[0][0]) / 1000, v = [0, 0]; for (const t of l) { v[0] += t[1] / s; v[1] += t[2] / s; } const n = Math.hypot(v[0], v[1]); if (n < 45) return; const f = Math.min(1, 210 / n) * 0.9; spin = [v[0] * f, v[1] * f * 0.4]; };
    const look = (dx, dy) => { spot = null; cam.aim = null; const k = cam.fov / innerHeight; cam.heading = (cam.heading - (dx * k) / Math.max(0.35, Math.cos(cam.pitch * G.D2R)) + 360) % 360; cam.pitch = clamp(cam.pitch + dy * k, -89, maxPitch(cam.h)); };
    const pan = (dx, dy) => { // drag the globe round
      spot = null; const k = (2 * cam.agl * Math.tan((cam.fov * G.D2R) / 2)) / innerHeight, r = cam.heading * G.D2R, e = -dx * k, n = dy * k;
      const s = Math.min(1, (G.R * 1.2) / (cam.agl + 1)), p = G.offset(cam.lat, cam.lon, (e * Math.cos(r) + n * Math.sin(r)) * s, (n * Math.cos(r) - e * Math.sin(r)) * s); if (Math.abs(cam.lat) > 84) cam.heading = (cam.heading + G.turned(cam.lat, cam.lon, p[0], p[1]) + 360) % 360; /* over a pole and on, like a ball under your hand */ cam.lat = clamp(p[0], -END, END); cam.lon = p[1];
    };
    el.addEventListener('pointerdown', e => { el.focus({ preventScroll: true }); try { el.setPointerCapture(e.pointerId); } catch (x) { /* fine without */ } ptr.set(e.pointerId, [e.clientX, e.clientY]); spin = null; trail = []; quick = 0; at = e.timeStamp; if (ptr.size === 1) down = { x: e.clientX, y: e.clientY, t: performance.now(), far: 0, b: e.button }; C.held = true; C.stop(); });
    el.addEventListener('pointermove', e => {
      const p = ptr.get(e.pointerId); if (!p) { if (C.onMove) C.onMove(e.clientX, e.clientY); return; }
      const dx = e.clientX - p[0], dy = e.clientY - p[1];
      if (ptr.size === 2) { const o = [...ptr.entries()].find(q => q[0] !== e.pointerId)[1], a = Math.hypot(p[0] - o[0], p[1] - o[1]), b = Math.hypot(e.clientX - o[0], e.clientY - o[1]); zoom -= Math.log(b / Math.max(1, a)) * 1.4; pinch = 1; }
      else if (down) { down.far += Math.abs(dx) + Math.abs(dy); if (down.far > 4) { if (orbiting() && down.b === 0 && !e.shiftKey && (cam.pitch < -30 || cam.agl > 4e5)) pan(dx, dy); else if (e.pointerType === 'touch') finger(e, dx, dy); else look(dx, dy); moved = performance.now(); } /* from high up a drag turns the globe under you; with Shift or the other button you look round instead */ }
      p[0] = e.clientX; p[1] = e.clientY;
    });
    const up = e => { ptr.delete(e.pointerId); if (down && !pinch && down.far <= 6 && performance.now() - down.t < 450 && e.type === 'pointerup' && C.onClick) C.onClick(e.clientX, e.clientY); if (!ptr.size) { if (e.type === 'pointerup' && e.pointerType === 'touch' && down && !pinch) fling(e); down = null; pinch = 0; C.held = false; } };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('wheel', e => { e.preventDefault(); C.stop(); zoom += clamp(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * 0.0016; moved = performance.now(); }, { passive: false });
    el.addEventListener('dblclick', e => { const p = OW.view.pick(e.clientX, e.clientY); if (!p) return; if (orbiting()) return C.centre(p.lat, p.lon, { agl: Math.max(60000, cam.agl * 0.5) }); /* from orbit: that spot to the middle of the picture, and half as high */ const d = G.distance(cam.lat, cam.lon, p.lat, p.lon), b = G.bearing(cam.lat, cam.lon, p.lat, p.lon), agl = cam.mode === 'walk' ? EYE : clamp(cam.agl * 0.35, 12, 4e6), stop = Math.max(0, d - Math.min(d * 0.4, agl * 1.8)); const q = G.along(cam.lat, cam.lon, p.lat, p.lon, d ? stop / d : 0); C.flyTo({ lat: q[0], lon: q[1], agl, heading: b, pitch: cam.mode === 'walk' ? cam.pitch : clamp(cam.pitch, -50, -14), then: cam.mode === 'walk' ? 'walk' : null }); });
    addEventListener('keydown', e => { if (typing() || e.ctrlKey || e.metaKey || e.altKey) return; if (MOVE.test(e.code)) { if (document.activeElement && document.activeElement !== document.body && document.activeElement !== el && (e.code === 'Space' || /Arrow/.test(e.code))) return; keys.add(e.code); C.stop(); e.preventDefault(); moved = performance.now(); } else if (e.code === 'KeyF') C.setMode(cam.mode === 'walk' ? 'fly' : 'walk'); else if (e.code === 'KeyG') C.setMode(cam.mode === 'drive' ? 'walk' : 'drive'); });
    addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
  };
  C.used = () => moved; // when you last moved by yourself, or false if you have not yet

  /* ---- the car ---- */
  const car = (C.car = { lat: 0, lon: 0, h: 0, head: 0, v: 0, orbit: 0, tilt: 0, roll: 0, body: null, wheels: [], last: [0, -8] });
  function build() {
    const T = THREE, g = new T.Group(), S = OW.gfx.solid, paint = S({ color: '#e9dcc3', shine: 0.7 }), dark = S({ color: '#1d1b19', shine: 0.2 }), glass = S({ color: '#27323a', shine: 1 }), front = S({ color: '#fff2cf', self: 3 }), rear = S({ color: '#b3261a', self: 1.4 });
    const box = (w, h, l, x, y, z, m) => { const q = new T.Mesh(new T.BoxGeometry(w, h, l), m); q.position.set(x, y, z); g.add(q); return q; };
    box(1.74, 0.5, 4.1, 0, 0.62, 0, paint); box(1.5, 0.46, 2.0, 0, 1.08, 0.25, glass); box(1.56, 0.06, 1.9, 0, 1.33, 0.25, paint); box(1.78, 0.16, 4.2, 0, 0.36, 0, dark);
    for (const x of [-0.58, 0.58]) { box(0.34, 0.14, 0.06, x, 0.72, -2.06, front); box(0.34, 0.12, 0.06, x, 0.74, 2.06, rear); }
    car.wheels = []; for (const [x, z] of [[-0.86, -1.3], [0.86, -1.3], [-0.86, 1.3], [0.86, 1.3]]) { const w = new T.Mesh(new T.CylinderGeometry(0.34, 0.34, 0.24, 14), dark); w.rotation.z = Math.PI / 2; w.position.set(x, 0.34, z); g.add(w); car.wheels.push(w); }
    g.matrixAutoUpdate = false; g.traverse(o => { if (o !== g) o.updateMatrix(); }); OW.view.scene.add(g); car.body = g;
  }
  const M1 = new THREE.Matrix4(), E1 = new THREE.Euler(0, 0, 0, 'YXZ');
  /* set the car down where you are, facing the way you look */
  function park() { const g = OW.phys.road(cam.lat, cam.lon, cam.h - 1.2) ?? cam.ground; Object.assign(car, { lat: cam.lat, lon: cam.lon, h: g, head: cam.heading, v: 0, orbit: 0, tilt: 0, roll: 0 }); OW.phys.escape(car, g + 0.4, g + 1.5, 1.2); if (!car.body) build(); car.body.visible = true; car.last = [cam.heading, -9]; cam.pitch = -9; }
  function drive(dt) {
    const W = OW.world, Ph = OW.phys, k = n => (keys.has(n) ? 1 : 0), fast = keys.has('ShiftLeft') || keys.has('ShiftRight') || touch.fast;
    const gas = clamp(k('KeyW') + k('ArrowUp') - k('KeyS') - k('ArrowDown') + touch.y, -1, 1), steer = clamp(k('KeyD') + k('ArrowRight') - k('KeyA') - k('ArrowLeft') + touch.x, -1, 1), top = fast ? 84 : 36; // 130 km/h, or 300 with Shift: the world is large
    car.orbit += ((cam.heading - car.last[0] + 540) % 360) - 180; const up = cam.pitch - car.last[1]; // what you have turned your head since the last picture
    car.v += (gas > 0 ? (car.v < 0 ? 26 : 9 * (1 - Math.max(0, car.v) / top)) * gas : gas < 0 ? (car.v > 0.5 ? 24 : 5 * (1 + car.v / 9)) * gas : 0) * dt; car.v -= car.v * (gas ? 0.05 : 0.5) * dt; if (!gas && Math.abs(car.v) < 0.15) car.v = 0; car.v = clamp(car.v, -9, top);
    car.head = (car.head + steer * Math.sign(car.v) * Math.min(1, Math.abs(car.v) / 3) * (64 / (1 + Math.abs(car.v) / 16)) * dt + 360) % 360; // the faster, the wider the turn
    let r = car.head * G.D2R; const g0 = Ph.road(car.lat, car.lon, car.h) ?? car.h, la = car.lat, lo = car.lon, polar = Math.abs(la) > 80; if (Ph.step(car, Math.sin(r) * car.v * dt, Math.cos(r) * car.v * dt, g0 + 0.45, g0 + 1.5, 1.15)) car.v *= 1 - Math.min(1, dt * 5); // a wall: it scrapes along and slows
    if (polar) { car.head = (car.head + G.turned(la, lo, car.lat, car.lon) + 360) % 360; r = car.head * G.D2R; } // see the end of C.update
    const g = Ph.road(car.lat, car.lon, car.h) ?? g0, f = G.offset(car.lat, car.lon, Math.sin(r) * 1.4, Math.cos(r) * 1.4), b = G.offset(car.lat, car.lon, -Math.sin(r) * 1.4, -Math.cos(r) * 1.4), l = G.offset(car.lat, car.lon, -Math.cos(r) * 0.86, Math.sin(r) * 0.86), q = G.offset(car.lat, car.lon, Math.cos(r) * 0.86, -Math.sin(r) * 0.86), e = 1 - Math.exp(-dt * 9), hA = (x, d) => { const v = Ph.road(x[0], x[1], car.h); return v === null || Math.abs(v - d) > 1.5 ? d : v; }; /* a wheel beyond the edge of a bridge does not hang down to the water */
    car.h += (g - car.h) * (1 - Math.exp(-dt * 16)); car.tilt += (Math.atan2(hA(f, g) - hA(b, g), 2.8) - car.tilt) * e; car.roll += (Math.atan2(hA(l, g) - hA(q, g), 1.72) - car.roll) * e; // it leans with the ground under its four wheels
    const body = car.body; body.matrix.set(...OW.frame.placing(car.lat, car.lon, car.h)); E1.set(clamp(car.tilt, -0.7, 0.7), -r, clamp(car.roll, -0.6, 0.6)); body.matrix.multiply(M1.makeRotationFromEuler(E1)); body.matrixWorldNeedsUpdate = true;
    for (const w of car.wheels) { w.rotation.x -= (car.v * dt) / 0.34; w.updateMatrix(); }
    /* you ride behind it; a look to the side swings back by itself once it rolls */
    if (Math.abs(car.v) > 1.5 && !C.held) car.orbit *= Math.exp(-dt * 1.3); car.orbit = clamp(car.orbit, -179, 179); zoom *= 0.8;
    const look = (car.head + car.orbit + 360) % 360, back = 6.6 + Math.abs(car.v) * 0.05, p = G.dest(car.lat, car.lon, look + 180, back), gc = Ph.road(p[0], p[1], car.h) ?? g;
    cam.lat = p[0]; cam.lon = p[1]; cam.heading = polar ? G.bearing(p[0], p[1], car.lat, car.lon) : look; cam.pitch = clamp(car.last[1] + up, -60, 25); cam.ground = gc; cam.floor = gc; cam.h = Math.max(car.h + 2.5 - back * Math.sin(Math.min(0, car.tilt)), gc + 1.1); cam.agl = Math.max(0.5, cam.h - gc); cam.clear = 1.5; cam.speed = Math.abs(car.v); cam.kmh = Math.abs(car.v) * 3.6; car.last = [cam.heading, cam.pitch];
  }

  C.update = dt => {
    run(dt);
    if (keys.size || touch.x || touch.y || touch.up) moved = performance.now(); /* also the stick on a phone, and for as long as a key is held */
    const W = OW.world, Ph = OW.phys, k = n => (keys.has(n) ? 1 : 0); dt = Math.min(dt, 0.1);
    if (C.ride) { const z = zoom; zoom = 0; if (C.ride(dt, z)) return; C.ride = null; if (OW.ui) OW.ui.mode(); }
    if (car.body && car.body.visible && (cam.mode !== 'drive' || cam.flight)) { car.body.visible = false; if (cam.mode === 'walk') { cam.lat = car.lat; cam.lon = car.lon; cam.h = car.h + EYE; } } // you got out: the car is put away
    if (cam.mode === 'drive' && !cam.flight) { if (W.heightAt(cam.lat, cam.lon) === null) return; if (!car.body || !car.body.visible) park(); return drive(dt); }
    const g = W.heightAt(cam.lat, cam.lon), fine = W.heightZ >= 14 || !W.busy(); if (g !== null) cam.ground = cam.agl > 3000 || cam.flight ? cam.ground + (g - cam.ground) * Math.min(1, dt * 5) : g; // fine: the ground under you is as sharp as it will get
    const f = cam.flight, was = [cam.lat, cam.lon, cam.h];
    if (f) {
      f.t = Math.min(1, f.t + dt / f.time); const t = f.t, s = t * t * t * (t * (6 * t - 15) + 10), p = G.along(f.a[0], f.a[1], f.b[0], f.b[1], s);
      cam.lat = p[0]; cam.lon = p[1]; cam.heading = (f.head + f.turn * smooth(0, 1, t) + 360) % 360;
      const agl = Math.exp(Math.log(f.h0) * (1 - s) + Math.log(f.h1) * s + f.lift * Math.sin(Math.PI * t) ** 1.15); cam.h = cam.ground + agl; cam.agl = agl; cam.floor = cam.ground;
      const far = smooth(3e5, 3e6, agl); cam.pitch = clamp((f.p0 + (f.p1 - f.p0) * smooth(0.1, 0.95, t)) * (1 - far * 0.7 * Math.sin(Math.PI * t)) - 80 * far * 0.7 * Math.sin(Math.PI * t), -89, maxPitch(cam.h));
      if (f.look) { const w = smooth(0.45, 1, t); if (w > 0) turnAim(f.look, w * w); }
      if (t >= 1) { // set down: if that is inside a wall, the nearest free spot (walking) or the roof (flying)
        cam.flight = null; cam.fall = 0; if (f.then === 'walk') cam.mode = 'walk'; if (f.then === 'drive') { cam.mode = 'drive'; park(); }
        cam.fresh = f.land && cam.mode === 'walk' ? { lat: cam.lat, lon: cam.lon, until: performance.now() + 15000 } : null; if (cam.fresh) cam.h = fresh(cam.h - EYE) + EYE;
        if (cam.agl < 400) { if (cam.mode === 'walk') { Ph.escape(cam, cam.h - EYE + 0.45, cam.h + 0.2, Ph.walkR); if (!(OW.indoor && OW.indoor.at(cam.lat, cam.lon, cam.h)) && OW.solid.floor(cam.lat, cam.lon, cam.h) === null /* not on the floor of something that was set down */ && Ph.floor(cam.lat, cam.lon, cam.h - EYE) < (g ?? cam.ground) + 0.6) { const p = f.stray ? openGround(cam.lat, cam.lon, f.stray) : null; if (p) { cam.lat = p[0]; cam.lon = p[1]; } if (f.land) faceOpen(); } } else { const top = Ph.within(cam.lat, cam.lon, cam.h - Ph.flyR, cam.h + Ph.flyR); if (top !== null) cam.h = top + EYE; } }
        if (cam.mode === 'fly' && f.h1 < 60000) cam.hold = f.h1; // see below
        cam.aim = f.look ? { ...f.look, t: 0 } : null; if (cam.aim) turnAim(cam.aim, 1);
        if (f.done) f.done(); if (OW.ui) OW.ui.mode();
      }
    } else {
      /* At the far end of a flight the ground is often still a coarse stand-in and can be hundreds of metres out. Until it has
         come into focus, or you touch anything, you are kept at the height above the ground that the flight was for. */
      if (cam.hold) { if (keys.size || touch.x || touch.y || touch.up || Math.abs(zoom) > 0.0004 || cam.mode !== 'fly') cam.hold = null; else if (g !== null) { const want = g + cam.hold; if (Ph.within(cam.lat, cam.lon, want - Ph.flyR, want + Ph.flyR) !== null) cam.hold = null; else { cam.h = Math.max(cam.h + (want - cam.h) * Math.min(1, dt * 6), g + EYE); if (fine && Math.abs(want - cam.h) < 0.3 && !(cam.fresh && cam.fresh.link)) cam.hold = null; } } } // not into a house that stands there: its roof decides then
      if (cam.aim) { const a = cam.aim; a.t += dt; if (keys.size || touch.x || touch.y || touch.up || Math.abs(zoom) > 0.0004 || C.held || (a.at ? a.t > 25 : (a.t > 1.2 && !cam.hold && fine) || a.t > 8)) cam.aim = null; else turnAim(a, Math.min(1, dt * 8)); }
      if (cam.turnTo != null) { const d = ((cam.turnTo - cam.heading + 540) % 360) - 180; if (Math.abs(d) < 0.4 || C.held) cam.turnTo = null; else cam.heading = (cam.heading + d * Math.min(1, dt * 7) + 360) % 360; }
      const fast = keys.has('ShiftLeft') || keys.has('ShiftRight') || touch.fast;
      const fwd = clamp(k('KeyW') + k('ArrowUp') - k('KeyS') - k('ArrowDown') + touch.y, -1, 1), side = clamp(k('KeyD') - k('KeyA') + touch.x, -1, 1), up = clamp(k('KeyE') + k('Space') - k('KeyQ') - k('KeyC') + touch.up, -1, 1), turn = k('ArrowRight') - k('ArrowLeft');
      cam.heading = (cam.heading + turn * 70 * dt + 360) % 360; if (turn) cam.turnTo = null; if (fwd || side || up || turn || cam.mode !== 'fly') spot = null;
      if (cam.mode === 'walk' && up > 0) { cam.mode = 'fly'; cam.v[2] = 0; if (OW.ui) OW.ui.mode(); }
      const walk = cam.mode === 'walk', low = cam.h - cam.ground < 450; // only near the ground is there anything to bump into
      const stairs = walk && OW.indoor && performance.now() - (OW.indoor.climb || 0) < 250; // on stairs one takes them step by step
      const slow = walk && !stairs && OW.enter ? OW.enter.pace() : 0; // in a room one walks at the pace of that room, or a door is past before it is seen
      const v = walk ? (stairs ? (fast ? 5 : 3) : slow ? slow * (fast ? 2 : 1) : fast ? 15 : 5.2) : (8 + cam.agl * 0.62) * (fast ? 3 : 1), r = cam.heading * G.D2R, e = 1 - Math.exp(-dt * (walk ? 11 : 5.5));
      const go = [(Math.sin(r) * fwd + Math.cos(r) * side) * v, (Math.cos(r) * fwd - Math.sin(r) * side) * v, walk ? 0 : up * Math.max(5, cam.agl * 0.85) * (fast ? 2 : 1)];
      for (let i = 0; i < 3; i++) cam.v[i] += (go[i] - cam.v[i]) * e; if (walk && low && OW.enter) OW.enter.guide(e); // towards a door: to its middle
      const rad = walk ? Ph.walkR : Ph.flyR, span = () => (walk ? [cam.h - EYE + 0.45, cam.h + 0.2] : [cam.h - rad, cam.h + rad]); // a walker steps over what is lower than the knee
      const move = (a, b) => { if (low) { const [lo, hi] = span(); if (Ph.step(cam, a, b, lo, hi, rad)) { const q = 1 - Math.min(1, dt * 6); cam.v[0] *= q; cam.v[1] *= q; } } else if (Math.abs(a) + Math.abs(b) > 1e-6) { const p = G.offset(cam.lat, cam.lon, a, b); cam.lat = clamp(p[0], -END, END); cam.lon = p[1]; } };
      if (!walk && low) { const [lo, hi] = span(), top = Ph.within(cam.lat, cam.lon, lo, hi); if (top !== null) cam.h = top + EYE; } // a house grew round you: up to its roof
      move(cam.v[0] * dt, cam.v[1] * dt);
      const h0 = cam.h; if (walk) cam.v[2] = 0; else cam.h += cam.v[2] * dt; // on foot only the floor moves you up and down: speed left over from a descent must not push you through a roof
      if (Math.abs(zoom) > 0.0004) { // zoom slides along the line of sight, so the thing you look at stays put
        const z = zoom * (1 - Math.exp(-dt * 11)); zoom -= z; if (walk && zoom + z > 0.02) { cam.mode = 'fly'; if (OW.ui) OW.ui.mode(); }
        if (cam.mode === 'fly') { /* The spot you look at is remembered for as long as you only zoom, and you slide towards it or away from it along the same line. So zooming out to orbit and in again sets you down where you started, however the tilt changed on the way. */
          const a = Math.max(2, cam.agl), b = clamp(a * Math.exp(z), EYE, 3.2e7);
          if (!spot) { const d = ahead(a, cam.pitch), q = G.dest(cam.lat, cam.lon, cam.heading, d); spot = { lat: q[0], lon: q[1], pitch: cam.pitch, back: d > 1 ? G.bearing(q[0], q[1], cam.lat, cam.lon) : cam.heading + 180 }; }
          cam.h += b - a; const q = G.dest(spot.lat, spot.lon, spot.back, ahead(b, spot.pitch));
          if (low) { const d = G.distance(cam.lat, cam.lon, q[0], q[1]), t = G.bearing(cam.lat, cam.lon, q[0], q[1]) * G.D2R; move(Math.sin(t) * d, Math.cos(t) * d); } else { cam.lat = clamp(q[0], -END, END); cam.lon = q[1]; }
        }
      }
      const g2 = W.heightAt(cam.lat, cam.lon); if (g2 !== null && cam.agl < 3000) cam.ground = g2;
      if (cam.mode === 'walk') { // feet follow the floor; more than a small step down is a fall
        let feet = onto(cam.h - EYE); if (cam.fresh && !cam.fresh.link) feet = fresh(feet); const fl = (low ? Ph.floor(cam.lat, cam.lon, feet) : null) ?? cam.ground; cam.floor = fl;
        if (feet - fl > 0.4 || cam.fall < 0) { cam.fall -= 19 * dt; feet += cam.fall * dt; if (feet <= fl) { feet = fl; cam.fall = 0; } }
        else { cam.fall = 0; feet += (fl - feet) * (1 - Math.exp(-dt * 14)); if (Math.abs(fl - feet) > 40) feet = fl; }
        cam.h = feet + EYE;
      } else { // flying: what was below you before this step still carries you, so you land on roofs instead of sinking into them
        const top = Math.max(h0, cam.h), fl = (low ? Ph.floor(cam.lat, cam.lon, top - EYE) : null) ?? cam.ground; cam.floor = fl;
        if (low && cam.h > h0) { const c = Ph.ceiling(cam.lat, cam.lon, h0 + rad); if (cam.h > c - rad) { cam.h = Math.max(h0, c - rad); cam.v[2] = 0; } }
        cam.h = clamp(cam.h, fl + EYE, 3.2e7); if ((cam.h < fl + 2.3 && up < 0) || (low && OW.indoor && OW.indoor.at(cam.lat, cam.lon, cam.h))) { cam.mode = 'walk'; cam.fall = 0; cam.v[2] = 0; if (OW.ui) OW.ui.mode(); } // indoors you walk
        if (cam.fresh && cam.fresh.link && !fine) cam.fresh.until = Math.max(cam.fresh.until, performance.now() + 12000); /* on a slow phone or a slow line the land takes its time: the wait counts from when it is there */
        if (cam.fresh) { if (C.used() || performance.now() > cam.fresh.until) cam.fresh = null; else if (cam.fresh.link && fine && fl - cam.ground > 0.6 && Math.abs(cam.h - EYE - fl) < 0.45) { cam.fresh = null; cam.mode = 'walk'; cam.fall = 0; cam.v[2] = 0; if (OW.ui) OW.ui.mode(); } }
      }
      const m = maxPitch(cam.h); if (cam.pitch > m) cam.pitch += (m - cam.pitch) * Math.min(1, dt * 3);
    }
    if (Math.abs(cam.lat) > 80 && !cam.flight) { const t = G.turned(was[0], was[1], cam.lat, cam.lon); if (t) { cam.heading = (cam.heading + t + 360) % 360; const a = t * G.D2R, [e, n] = cam.v; cam.v[0] = e * Math.cos(a) + n * Math.sin(a); cam.v[1] = n * Math.cos(a) - e * Math.sin(a); if (cam.turnTo != null) cam.turnTo = (cam.turnTo + t + 360) % 360; } } // near a pole north soon lies another way: the compass turns, and you go on straight
    cam.agl = Math.max(0.5, cam.h - cam.ground);
    cam.clear = cam.agl < 500 ? Ph.clear(cam.lat, cam.lon, cam.h) : 1e9;
    if ((roofT += dt) > 0.4) { roofT = 0; cam.roofed = cam.agl < 60 && OW.solid.bodies.size > 0 && [[0, 0], [2.2, 0], [-2.2, 0], [0, 2.2], [0, -2.2]].some(d => { const q = OW.geo.offset(cam.lat, cam.lon, d[0], d[1]); return OW.solid.ceiling(q[0], q[1], cam.h) < cam.h + 30; }); if (OW.pinsUnder) OW.pinsUnder(cam.roofed); } /* under the roof of a model or a gallery no rain falls on you (js/sky.js) */
    cam.speed = Math.hypot(G.distance(was[0], was[1], cam.lat, cam.lon), cam.h - was[2]) / Math.max(dt, 1e-3);
  };
})();
