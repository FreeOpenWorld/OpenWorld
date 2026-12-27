/* After search, "Where I am now", a click on a mark and "Take me there", the place or thing must be in the middle of
   the picture. Prints, for each way of getting somewhere, how far off the middle the target ends (degrees). */
import { lab, enter, sleep } from '../lab.mjs';
const L = await lab(), out = {};
const off = `(t) => { const c = OW.cam, G = OW.geo, d = G.distance(c.lat, c.lon, t.lat, t.lon), g = OW.world.heightAt(t.lat, t.lon) ?? c.ground;
  const b = G.bearing(c.lat, c.lon, t.lat, t.lon), p = Math.atan2(g + (t.up || 0) - c.h, d) * G.R2D;
  return { flying: !!c.flight, mode: c.mode, metres: Math.round(d), agl: +c.agl.toFixed(1), side: +((((b - c.heading + 540) % 360) - 180).toFixed(2)), updown: +(p - c.pitch).toFixed(2) }; }`;
const arrive = async p => { for (let i = 0; i < 40; i++) { await sleep(500); if (!(await p.evaluate(() => !!OW.cam.flight))) break; } await sleep(2500); };
try {
  const v = await L.visitor(), p = await v.open(); await enter(p); await sleep(8000);
  const home = await p.evaluate(() => ({ lat: OW.cam.lat, lon: OW.cam.lon }));
  const near = { lat: home.lat + 0.004, lon: home.lon + 0.006 }, far = { lat: home.lat + 3.1, lon: home.lon + 9.7 };
  /* a place found by search, near and far */
  for (const [k, t] of [['seeNear', near], ['seeFar', far]]) { await p.evaluate(t => OW.see({ ...t, agl: 140, pitch: -22 }), t); await arrive(p); out[k] = await p.evaluate(`(${off})(${JSON.stringify(t)})`); }
  /* Take me there: a thing 12 m tall, come at from far away and from the air */
  const thing = { lat: home.lat - 0.8, lon: home.lon - 2.2, alt: 12, wide: 8 };
  await p.evaluate(t => OW.ui.visit(t), thing); await arrive(p); out.visitFar = await p.evaluate(`(${off})(${JSON.stringify({ ...thing, up: 12 * 0.55 })})`);
  /* and again when already standing before it, after looking away */
  await p.evaluate(() => { OW.cam.heading = (OW.cam.heading + 140) % 360; OW.cam.pitch = -50; }); await p.evaluate(t => OW.ui.visit(t), thing); await sleep(2500); out.visitAgain = await p.evaluate(`(${off})(${JSON.stringify({ ...thing, up: 12 * 0.55 })})`);
  /* a touch lets go of it */
  await p.evaluate(t => OW.see({ ...t, agl: 200 }), near); await arrive(p); out.errors = p.errors.filter(e => !/404/.test(e)).slice(0, 5);
  await v.close();
} catch (e) { out.error = String(e && e.stack || e); }
await L.close();
console.log(JSON.stringify(out, null, 1));
