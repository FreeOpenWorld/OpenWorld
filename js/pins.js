/* Open World: markers (rings on thin stems), pulses on the ground, photo boards, and picking.
   All markers of a layer are one draw call, so thousands of them stay cheap. */
(function () {
  'use strict';
  const OW = window.OW, T = THREE, G = OW.geo, U = OW.U;
  const CELL = 64, COLS = 32, ROWS = 16;

  /* ---- one shared sheet of marker pictures ---- */
  const cv = document.createElement('canvas'); cv.width = CELL * COLS; cv.height = CELL * ROWS; const cx = cv.getContext('2d');
  const sheet = new T.CanvasTexture(cv); sheet.colorSpace = T.NoColorSpace; sheet.flipY = false; sheet.generateMipmaps = true; sheet.minFilter = T.LinearMipmapLinearFilter; sheet.anisotropy = 4;
  const cells = new Map(); let used = 0, dirty = false;
  function cell(icon, text, color, dark) {
    const k = (icon || '') + '|' + (text || '') + '|' + color + (dark ? 'd' : ''); let c = cells.get(k); if (c) return c;
    const i = used < COLS * ROWS ? used++ : COLS * ROWS - 1, x = (i % COLS) * CELL, y = Math.floor(i / COLS) * CELL; c = [i % COLS, Math.floor(i / COLS)]; cells.set(k, c);
    // a ring in the colour of its layer round a dark disc, with a white sign or a few letters in it; the dark kind is filled instead
    cx.save(); cx.translate(x, y); cx.clearRect(0, 0, CELL, CELL); cx.beginPath(); cx.arc(32, 32, 26.5, 0, 6.2832); cx.fillStyle = dark ? color : 'rgba(27, 25, 23, .92)'; cx.fill(); cx.lineWidth = 3.4; cx.strokeStyle = dark ? '#1b1917' : color; cx.stroke();
    cx.fillStyle = dark ? '#1b1917' : '#f4efe6';
    if (text) { let s = 28; do { cx.font = `700 ${s}px "Sofia Sans", "Segoe UI", sans-serif`; s -= 1; } while (cx.measureText(text).width > 41 && s > 10); cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(text, 32, 33.5); }
    else { let d = OW.icons[icon] || OW.icons.dot, ev = 'nonzero'; if (d[0] === '!') { ev = 'evenodd'; d = d.slice(1); } cx.translate(32 - 14.25, 32 - 14.25); cx.scale(1.9, 1.9); cx.fill(new Path2D(d), ev); }
    cx.restore(); dirty = true; return c;
  }

  const quad = (() => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-0.5, 0, 0, 0.5, 0, 0, 0.5, 1, 0, -0.5, 0, 0, 0.5, 1, 0, -0.5, 1, 0]), 3)); return g; })();
  const uCamA = { value: 0 }, uScale = { value: 1 }, uSeen = { value: 1 }; /* uSeen: how much shows of signs that stand behind something. Nothing, while you read a page or a picture from close by */
  const HEAD = /* glsl */ `
attribute vec3 iPos, iBase; attribute vec4 iTex; uniform vec2 uView; uniform float uCamA, uScale; varying vec2 vQ; varying vec2 vCell; varying float vFade;
float hidden(vec3 p) { // behind the curve of the Earth?
  vec3 a = p - uEarth, b = uCam - uEarth; float la = length(a), h = max(la - RE, 0.) + 3.; if (distance(p, uCam) < 4000.) return 0.;
  return smoothstep(0., .004, acos(clamp(dot(a, b) / (la * length(b)), -1., 1.)) - uCamA - acos(RE / (RE + h)));
}
float px(float d) { return iTex.z * uScale * mix(36., 19., smoothstep(120., 5000., d)) * (1. - .22 * smoothstep(2e5, 6e6, d)); }`;
  const plate = ghost => OW.gfx.material({
    blending: T.CustomBlending, blendSrc: T.SrcAlphaFactor, blendDst: T.OneMinusSrcAlphaFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneMinusSrcAlphaFactor, // see FXAA in main.js
    transparent: true, depthWrite: false, depthFunc: ghost ? T.GreaterDepth : T.LessEqualDepth, uniforms: { uView: U.uView, uCamA, uScale, uSeen, uTex: { value: sheet } },
    vs: HEAD + `void main(){ float d = distance(iPos, uCam), s = px(d); vec4 c = projectionMatrix * viewMatrix * vec4(iPos, 1.); vQ = vec2(position.x + .5, 1. - position.y); vCell = iTex.xy; vFade = (1. - hidden(iPos)) * step(.01, iTex.z); c.xy += position.xy * s * 2. / uView * c.w; c.z = min(c.z, c.w * .99999); gl_Position = vFade < .01 ? vec4(2., 2., 2., 1.) : c; }`,
    fs: `uniform sampler2D uTex; uniform float uSeen; varying vec2 vQ, vCell; varying float vFade; void main(){ vec4 t = texture(uTex, (vCell + clamp(vQ, .01, .99)) / vec2(${COLS}., ${ROWS}.)); float n = nightAt(vec3(0., 1., 0.)); gl_FragColor = vec4(t.rgb * mix(1., .88, n), t.a * vFade * ${ghost ? '.26 * uSeen' : '1.'}); if (gl_FragColor.a < .02) discard; }`,
  });
  const uUnder = { value: 0 }; OW.pinsUnder = v => { uUnder.value = v ? 1 : 0; }; /* somebody stands in a house that was set down: the stem of its own sign would go through the room */
  const stem = OW.gfx.material({
    transparent: true, depthWrite: false, uniforms: { uView: U.uView, uCamA, uScale, uUnder },
    vs: HEAD + `uniform float uUnder; void main(){ vec4 a = projectionMatrix * viewMatrix * vec4(iBase, 1.), b = projectionMatrix * viewMatrix * vec4(iPos, 1.); vec4 c = position.y > .5 ? b : a; c.x += position.x * 1.7 * 2. / uView.x * c.w; vFade = (1. - hidden(iPos)) * step(.01, iTex.z) * (1. - uUnder); gl_Position = vFade < .01 || a.w < .1 || b.w < .1 ? vec4(2., 2., 2., 1.) : c; }`,
    fs: `varying float vFade; void main(){ gl_FragColor = vec4(vec3(mix(.04, .75, nightAt(vec3(0., 1., 0.)))), .75 * vFade); }`,
  });
  const ringGeo = (() => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); return g; })();
  const ring = OW.gfx.material({
    transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { uCamA },
    vs: `attribute vec3 iBase, iTone; attribute vec2 iRing; uniform float uCamA; varying vec2 vQ; varying vec3 vT; varying float vS, vFade;
void main(){ vec3 up = normalize(iBase - uEarth), e = normalize(cross(abs(up.z) < .9 ? vec3(0., 0., 1.) : vec3(1., 0., 0.), up)), t = cross(up, e); float r = iRing.x; vec3 p = iBase + (e * position.x + t * position.y) * r + up * (r * r / (2. * RE) * 1.15 + 3. + distance(uCam, iBase) * .0025); vQ = position.xy; vT = iTone; vS = iRing.y; vFade = 1.; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
    fs: `varying vec2 vQ; varying vec3 vT; varying float vS; void main(){ float d = length(vQ); if (d > 1.) discard; float w = fract(d * 1.6 - uTime * .38 + vS), a = (1. - d) * (.16 + .75 * smoothstep(.55, 1., w) * smoothstep(1., .93, w)) + .55 * smoothstep(.10, .06, d); gl_FragColor = vec4(vT, a); }`,
  });

  /* ---- a layer's set of markers ----
     item: { lat, lon, alt (m above ground, or above sea with abs:true), icon | text, size, title, sub, card, pulse (m), tone } */
  const sets = new Set();
  class Pins {
    constructor(o = {}) { this.o = o; this.items = []; this.group = new T.Group(); OW.view.scene.add(this.group); this.group.renderOrder = 20; sets.add(this); this.stale = 0; }
    set(items) {
      this.items = items; const n = items.length, o = this.o;
      if (!this.geo || this.cap < n) {
        if (this.geo) this.drop(); this.cap = Math.max(16, Math.ceil(n * 1.3)); const g = (this.geo = new T.InstancedBufferGeometry()); g.setAttribute('position', quad.attributes.position);
        this.pos = new Float32Array(this.cap * 3); this.base = new Float32Array(this.cap * 3); this.tex = new Float32Array(this.cap * 4); const A = (a, k) => { const b = new T.InstancedBufferAttribute(a, k); b.setUsage(T.DynamicDrawUsage); return b; }; g.setAttribute('iPos', A(this.pos, 3)); g.setAttribute('iBase', A(this.base, 3)); g.setAttribute('iTex', A(this.tex, 4));
        const add = (m, r) => { const q = new T.Mesh(g, m); q.frustumCulled = false; q.renderOrder = r; this.group.add(q); }; if (!o.noStem) add(stem, 20); if (!o.noGhost) add(plate.g ||= plate(true), 21); add(plate.m ||= plate(false), 22);
        if (o.pulse) { const h = (this.rg = new T.InstancedBufferGeometry()); h.setAttribute('position', ringGeo.attributes.position); h.setAttribute('iBase', g.attributes.iBase); this.ring = new Float32Array(this.cap * 2); this.tone = new Float32Array(this.cap * 3); h.setAttribute('iRing', new T.InstancedBufferAttribute(this.ring, 2)); h.setAttribute('iTone', new T.InstancedBufferAttribute(this.tone, 3)); const q = new T.Mesh(h, ring); q.frustumCulled = false; q.renderOrder = 19; this.group.add(q); }
      }
      this.geo.instanceCount = n; if (this.rg) this.rg.instanceCount = n;
      items.forEach((it, i) => { const c = cell(it.icon || o.icon, it.text, it.color || o.color || '#000', it.dark); this.tex.set([c[0], c[1], it.hide ? 0 : it.size || o.size || 1, 0], i * 4); if (this.rg) { this.ring.set([it.pulse || 0, (i * 0.37) % 1], i * 2); const t = new T.Color(it.tone || o.color); this.tone.set([t.r, t.g, t.b].map(v => Math.pow(v, 1 / 2.2)), i * 3); } });
      this.geo.attributes.iTex.needsUpdate = true; if (this.rg) { this.rg.attributes.iRing.needsUpdate = this.rg.attributes.iTone.needsUpdate = true; }
      this.lift(); return this;
    }
    /* put every marker on the ground as drawn right now */
    lift() {
      const f = OW.frame, a = [0, 0, 0], W = OW.world, near = OW.cam;
      this.items.forEach((it, i) => { let g = 0; if (!it.abs) { if (Math.abs(it.lat - near.lat) < 0.35 && (it.g === undefined || near.agl < 60000)) { const h = W.heightAt(it.lat, it.lon); if (h !== null) it.g = h; } g = it.g || 0; } const h = it.abs ? it.alt : g + (it.alt ?? this.o.alt ?? 7); f.toWorld(it.lat, it.lon, h, a); this.pos.set(a, i * 3); f.toWorld(it.lat, it.lon, it.abs && it.foot === undefined ? h : it.foot ?? g, a); this.base.set(a, i * 3); });
      if (this.geo) this.geo.attributes.iPos.needsUpdate = this.geo.attributes.iBase.needsUpdate = true;
    }
    drop() { for (const m of [...this.group.children]) this.group.remove(m); for (const g of [this.geo, this.rg]) if (g) { g.deleteAttribute('position'); g.dispose(); } this.geo = this.rg = null; }
    off() { this.drop(); OW.view.scene.remove(this.group); sets.delete(this); }
  }

  /* ---- photos standing in the world like picture boards ---- */
  const boards = new Set();
  const boardGeo = (() => { const g = new T.BufferGeometry(), q = (x0, y0, x1, y1) => [x0, y0, 0, x1, y0, 0, x1, y1, 0, x0, y0, 0, x1, y1, 0, x0, y1, 0]; g.setAttribute('position', new T.BufferAttribute(new Float32Array([...q(-0.5, -0.5, 0.5, 0.5), ...q(-0.5, 0, 0.5, 1)]), 3)); g.setAttribute('aPart', new T.BufferAttribute(new Float32Array([0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1]), 1)); return g; })();
  const boardMat = () => OW.gfx.material({
    transparent: true, side: T.DoubleSide, uniforms: { uTex: { value: null }, uDim: { value: new T.Vector3(3, 2, 5) }, uOn: { value: 0 }, uNear: { value: new T.Vector2(0.6, 2) } }, // uNear: a board you stand in makes way; one that hangs on a wall may be looked at from up close
    vs: `attribute float aPart; uniform vec3 uDim; varying vec2 vQ; varying float vPart; varying vec3 vP; void main(){ vec3 p = aPart < .5 ? vec3(position.xy * uDim.xy, .02) : vec3(position.x * .09, -uDim.y * .5 - position.y * uDim.z, 0.); vQ = position.xy; vPart = aPart; vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fs: `uniform sampler2D uTex; uniform vec3 uDim; uniform float uOn; uniform vec2 uNear; varying vec2 vQ; varying float vPart; varying vec3 vP; void main(){ float d = distance(vP, uCam), a = uOn * smoothstep(900., 650., d) * smoothstep(uNear.x, uNear.y, d); vec3 c = vec3(.22, .16, .11) * .6;
 if (vPart < .5) { vec2 e = (.5 - abs(vQ)) * uDim.xy; float m = min(e.x, e.y); vec2 b = 1. - .24 / uDim.xy; vec2 u = vQ / b + .5; if (!gl_FrontFacing) u.x = 1. - u.x; c = m < .12 ? vec3(1.) : texture(uTex, vec2(u.x, 1. - u.y)).rgb; c *= mix(1., .86, nightAt(vec3(0., 1., 0.))); } gl_FragColor = vec4(c, a); if (a < .02) discard; }`,
  });
  class Boards {
    constructor(o = {}) { this.o = o; this.list = new Map(); boards.add(this); this.queue = []; this.busy = 0; this.bad = new Map(); }
    /* photos: [{ id, lat, lon, url, ratio, azimuth?, title, sub, card }]; one that hangs on a wall also has flat: true (no
       pole), width, and mid(): how high its middle is above the sea, or null while that is not known */
    set(photos) {
      const keep = new Set(photos.map(p => p.id)); for (const [k, b] of this.list) if (!keep.has(k)) this.remove(k, b);
      const now = performance.now(); for (const p of photos) if (this.list.has(p.id)) { if (p.lift !== undefined) this.list.get(p.id).p.lift = p.lift; /* it may have to stand higher than when it was hung */ } else if (!((this.bad.get(p.id) || [0, 0])[1] > now)) { this.list.set(p.id, { p }); this.queue.push(p.id); } this.pump();
    }
    pump() { while (this.busy < 4 && this.queue.length) { const id = this.queue.shift(), b = this.list.get(id); if (!b) continue; this.busy++; this.load(b).then(() => this.bad.delete(id), () => { this.list.delete(id); const n = (this.bad.get(id) || [0])[0] + 1; this.bad.set(id, [n, performance.now() + Math.min(1200000, 5000 * 4 ** n)]); /* a picture that does not come is asked for again after 20 seconds, then 80, then five minutes and longer: it used to be every second, for as long as you stood there */ }).finally(() => { this.busy--; this.pump(); }); } }
    async load(b) {
      const p = b.p, blob = await OW.help.picFits(await OW.net.blob(p.url, { keep: 0, tries: 2, max: 25e6 })), im = await createImageBitmap(blob); /* max: a picture somebody else hung is read up to 25 MB and no further */ if (!this.list.has(p.id)) return;
      const t = new T.Texture(im); t.flipY = false; t.colorSpace = T.NoColorSpace; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; t.needsUpdate = true;
      const w = p.width || this.o.width || 4, r = Math.min(2.2, Math.max(0.5, im.width / im.height)), m = boardMat(), W0 = r > 1 ? w : w * Math.sqrt(r), H0 = W0 / r, pole = p.flat ? 0 : this.o.pole ?? 3.2; if (p.flat) m.uniforms.uNear.value.set(0.05, 0.3); m.uniforms.uTex.value = t; m.uniforms.uDim.value.set(W0, H0, pole);
      b.size = Math.max(W0, H0); b.h = pole + H0 / 2; b.mesh = new T.Mesh(boardGeo, m); b.mesh.frustumCulled = false; b.mesh.renderOrder = 8; OW.view.scene.add(b.mesh); b.in = 0;
    }
    remove(k, b) { this.list.delete(k); if (b.mesh) { OW.view.scene.remove(b.mesh); b.mesh.material.uniforms.uTex.value.dispose(); b.mesh.material.dispose(); } }
    off() { for (const [k, b] of this.list) this.remove(k, b); boards.delete(this); }
    frame(dt) {
      const a = [0, 0, 0], c = OW.view.camera.position;
      for (const b of this.list.values()) { if (!b.mesh) continue; const p = b.p, g = p.mid ? p.mid() : OW.world.heightAt(p.lat, p.lon), m = b.mesh; if (p.mid && g === null) { m.visible = false; continue; } if (g !== null) b.g = g; OW.frame.toWorld(p.lat, p.lon, p.mid ? b.g : (b.g || 0) + b.h + (p.lift || 0), a); m.position.set(a[0], a[1], a[2]); m.rotation.y = p.azimuth !== undefined ? Math.PI - p.azimuth * G.D2R : Math.atan2(c.x - a[0], c.z - a[2]); m.visible = m.position.distanceTo(c) < 900; b.in = Math.min(1, b.in + dt * 2); m.material.uniforms.uOn.value = b.in; }
    }
  }

  /* ---- what is under the pointer? ---- */
  const v = new T.Vector3();
  const FWD = new T.Vector3(), rel = new T.Vector3();
  function project(x, y, z) { OW.view.camera.getWorldDirection(FWD); const behind = rel.set(x, y, z).sub(OW.view.camera.position).dot(FWD) <= 0; v.set(x, y, z).project(OW.view.camera); return v.z < -1 || v.dot(FWD) !== v.dot(FWD) || behind ? null : [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight]; }
  function hiddenBehindEarth(x, y, z) { const c = OW.view.camera.position, R = G.R, d = Math.hypot(x - c.x, y - c.y, z - c.z); if (d < 4000) return false; const la = Math.hypot(x, y + R, z), lb = Math.hypot(c.x, c.y + R, c.z), an = Math.acos(Math.min(1, Math.max(-1, (x * c.x + (y + R) * (c.y + R) + z * c.z) / (la * lb)))); return an > uCamA.value + Math.acos(R / (Math.max(R, la) + 3)) + 0.002; }
  const pxOf = (d, s) => s * uScale.value * (36 - 17 * OW.sky.smooth(120, 5000, d)) * (1 - 0.22 * OW.sky.smooth(2e5, 6e6, d));
  function under(mx, my) {
    let best = null, bd = 1e9; const c = OW.view.camera.position;
    for (const s of sets) { if (!s.geo || !s.group.visible) continue; for (let i = 0; i < s.items.length; i++) { const it = s.items[i]; if (it.hide || (!it.title && !it.card)) continue; const x = s.pos[i * 3], y = s.pos[i * 3 + 1], z = s.pos[i * 3 + 2], p = project(x, y, z); if (!p) continue; const d = Math.hypot(x - c.x, y - c.y, z - c.z), h = pxOf(d, it.size || s.o.size || 1), dx = Math.abs(mx - p[0]), dy = Math.abs(my - (p[1] - h / 2)); if (dx > h / 2 + 3 || dy > h / 2 + 3) continue; if (d < bd && !hiddenBehindEarth(x, y, z)) { bd = d; best = { set: s, item: it, at: [p[0], p[1] - h] }; } } }
    for (const s of boards) for (const b of s.list.values()) { if (!b.mesh || !b.mesh.visible) continue; const m = b.mesh.position, p = project(m.x, m.y, m.z); if (!p) continue; const d = m.distanceTo(c), k = ((innerHeight / (2 * Math.tan((OW.cam.fov * G.D2R) / 2))) * b.size) / d / 2; if (Math.abs(mx - p[0]) < k && Math.abs(my - p[1]) < k * 0.8 && d < bd) { bd = d; best = { set: s, item: b.p, at: [p[0], p[1] - k * 0.8] }; } }
    /* the name beside a mark belongs to it: whoever points at the name means the mark */
    if (!best) for (let i = 0; i < shown.length; i++) { const [s, k, h] = shown[i], e = tags[i], it = s.geo && s.items[k]; if (!e || !it || e.style.display === 'none') continue; const r = e.getBoundingClientRect(); if (!r.width || mx < r.left - 2 || mx > r.right + 2 || my < r.top - 4 || my > r.bottom + 4) continue; const p = project(s.pos[k * 3], s.pos[k * 3 + 1], s.pos[k * 3 + 2]); return { set: s, item: it, at: p ? [p[0], p[1] - h] : [mx, my] }; }
    return best;
  }

  /* ---- indoors ----
     What stands behind a wall has neither sign nor name in a room: whoever sat in his own house read the names of all the animals in the field outside. Round somebody who stands
     in a house the walls are felt out at the height of the eyes, in seventy-two directions, a third of them at a time and all of them after a few steps. An open door lets the
     eye through. */
  const FAN = 72, reach = new Float32Array(FAN).fill(1e9), spotF = [0, 0, 0]; let within = false, turnF = 0;
  function feel() {
    const c = OW.cam, on = (c.inside || c.roofed) && c.agl < 60 && !c.flight && c.mode !== 'drive' && !!OW.phys; if (!on) { if (within) reach.fill(1e9); within = false; return; }
    const all = !within || G.distance(spotF[0], spotF[1], c.lat, c.lon) > 0.8 || Math.abs(spotF[2] - c.h) > 0.8; if (all) { spotF[0] = c.lat; spotF[1] = c.lon; spotF[2] = c.h; } within = true; turnF = (turnF + 1) % 3;
    for (let i = all ? 0 : turnF; i < FAN; i += all ? 1 : 3) { const a = (i / FAN) * 2 * Math.PI, s = Math.sin(a), k = Math.cos(a); let d = 0.3; while (d < 45) { const q = G.offset(c.lat, c.lon, s * d, k * d); if (!OW.phys.free(q[0], q[1], c.h - 0.15, c.h + 0.05, d < 8 ? 0.16 : 0.32)) break; d += d < 8 ? 0.3 : 0.6; /* what was set down is a shell: a feeler thinner than its step is long slips between the two faces of a wall */ } reach[i] = d < 45 ? d : 1e9; }
  }
  /* is what stands at this spot of the picture behind a wall of the house one is in? */
  const walled = (x, z) => { if (!within) return false; const c = OW.view.camera.position, dx = x - c.x, dz = z - c.z; return Math.hypot(dx, dz) > reach[((Math.round((Math.atan2(dx, -dz) / (2 * Math.PI)) * FAN) % FAN) + FAN) % FAN] + 0.6; };

  /* ---- names beside the nearest markers ---- */
  const tags = [], lefts = new WeakSet(); let host = null, tick = 0, edge = 0, edgeAt = -1e9, taken = []; /* taken: where the page itself writes something, the place, the bar below, the buttons above. No name is laid over that */
  /* how far to the right a name may reach: up to the scale of heights and what is written on it, or to the rim of the picture where there is no scale */
  const brink = () => { const n = performance.now(); if (n - edgeAt > 1200) { edgeAt = n; const r = document.getElementById('rail'), b = r && r.getBoundingClientRect(); edge = b && b.width ? b.left - 70 : innerWidth - 8; taken = []; for (const e of document.querySelectorAll('#place, #bar, #top > *')) { const q = e.getBoundingClientRect(); if (q.width && q.height && q.height < 260) taken.push([q.left - 6, q.top - 3, q.right + 8, q.bottom + 3]); } } return edge; };
  function labels() {
    const c = OW.view.camera.position, all = []; for (const s of sets) { if (!s.geo || s.o.noLabel || !s.group.visible) continue; const far = s.o.labelRange || 420; for (let i = 0; i < s.items.length; i++) { const it = s.items[i]; if (!it.title || it.hide) continue; const x = s.pos[i * 3], y = s.pos[i * 3 + 1], z = s.pos[i * 3 + 2], d = Math.hypot(x - c.x, y - c.y, z - c.z); if ((d > far && !it.star) || walled(x, z)) continue; all.push([d / far - (it.star || 0), s, i, d]); } }
    all.sort((a, b) => a[0] - b[0]); brink(); const put = taken.slice(), out = [];
    for (const [, s, i, d] of all.slice(0, 160)) { if (out.length >= 16) break; const x = s.pos[i * 3], y = s.pos[i * 3 + 1], z = s.pos[i * 3 + 2], p = project(x, y, z); if (!p || p[0] < -20 || p[0] > innerWidth + 20 || p[1] < 0 || p[1] > innerHeight || hiddenBehindEarth(x, y, z)) continue; const it = s.items[i], h = pxOf(d, it.size || s.o.size || 1), w = Math.min(190, it.title.length * 7.4 + 14), E = brink(), on = E - p[0] - h / 2 - 3, before = p[0] - h / 2 - 9, /* the room on either side of the mark. Its name stands to the right of it, to the left where it would run into the scale, and is cut short where neither will do */ left = on < w + (lefts.has(it) ? 24 : 0) && before > on; lefts[left ? 'add' : 'delete'](it); const long = Math.max(48, Math.min(220, left ? before : on)), r = left ? [p[0] - h / 2 - Math.min(w, long), p[1] - h, p[0] + h / 2, p[1]] : [p[0] - h / 2, p[1] - h, p[0] + h / 2 + Math.min(w, long), p[1]]; if (put.some(q => r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1])) continue; put.push(r); out.push([s, i, h, left, long]); }
    return out;
  }
  let shown = [];
  OW.pins = {
    Pins, Boards, sets, under, project, uScale, cell, walled, feel,
    make: o => new Pins(o), boards: o => new Boards(o),
    update(dt) {
      const cam = OW.cam; uCamA.value = Math.acos(G.R / (G.R + Math.max(0.5, cam.h))); if (dirty) { sheet.needsUpdate = true; dirty = false; }
      tick += dt; const slow = tick > 0.3; if (slow) { tick = 0; let n = 0; for (const s of sets) if (s.geo && s.items.length < 4000 && !s.moving && n++ < 40) { s.stale = (s.stale + 1) % 4; if (s.stale === 0) s.lift(); } }
      let page = 99; for (const b of boards) { b.frame(dt); for (const q of b.list.values()) if (q.mesh && q.mesh.visible) page = Math.min(page, q.mesh.position.distanceTo(OW.view.camera.position)); } uSeen.value += (Math.max(0, Math.min(1, (page - 6) / 3)) - uSeen.value) * Math.min(1, dt * 4);
      if (!host) host = document.getElementById('tags'); if (slow || !dt) shown = labels();
      for (let i = 0; i < Math.max(tags.length, shown.length); i++) {
        let e = tags[i]; if (!e) { e = document.createElement('span'); host.appendChild(e); tags.push(e); } const q = shown[i]; if (!q || !q[0].geo || !q[0].items[q[1]]) { if (e.style.display !== 'none') e.style.display = 'none'; continue; }
        const [s, k, h, left, long] = q, p = project(s.pos[k * 3], s.pos[k * 3 + 1], s.pos[k * 3 + 2]); if (!p) { e.style.display = 'none'; continue; } const t = s.items[k].title; if (e.textContent !== t) e.textContent = t; e.style.display = ''; e.style.maxWidth = Math.round(long) + 'px'; const y = (p[1] - h / 2 - 9).toFixed(1); e.style.transform = left ? `translate(calc(${(p[0] - h / 2 - 3).toFixed(1)}px - 100%),${y}px)` : `translate(${(p[0] + h / 2 + 3).toFixed(1)}px,${y}px)`;
      }
    },
    rebase() { for (const s of sets) if (s.geo) s.lift(); },
    redraw() { cells.clear(); used = 0; for (const s of sets) if (s.geo) s.set(s.items); },
  };
})();
