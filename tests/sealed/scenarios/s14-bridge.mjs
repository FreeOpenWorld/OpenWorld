/* A river in a valley, a road bridge over it that crosses the edge of a map tile, a footbridge that begins on the middle
   of it, and a railway bridge beside it. Walks across, leans against the parapet, passes below and drives over.
   Prints what it saw. Pictures go to the folder named in OW_SHOTS, if it is set. */
import { lab, enter, sleep, ORIGIN } from '../lab.mjs';
const L = await lab(), out = {}, SHOTS = process.env.OW_SHOTS, M = 111194.9, shot = async (p, n) => { if (SHOTS) await p.screenshot({ path: `${SHOTS}/${n}.jpg`, type: 'jpeg', quality: 85 }); };
/* the edge between two squares of level 14 lies 40 m east of the middle of the river */
const S = 2 ** 14, tx = Math.floor(((23.4 + 180) / 360) * S) + 1, edge = (tx / S) * 360 - 180, H = [12.301, edge - 40 / (M * Math.cos(12.301 * Math.PI / 180))], k = M * Math.cos(H[0] * Math.PI / 180), at = (e, n) => [H[0] + n / M, H[1] + e / k];
L.world.state.dem = (lat, lon) => { const e = Math.abs((lon - H[1]) * k); return 100 + (e < 45 ? 0 : e > 75 ? 18 : ((e - 45) / 30) * 18); };
const road = (p, more = {}) => ({ layer: 'transportation', line: p.map(q => at(...q)), p: { class: 'secondary', ...more } });
L.world.state.land = [road([[-300, 0], [-80, 0]]), road([[80, 0], [300, 0]]), road([[-80, 0], [0, 0], [80, 0]], { brunnel: 'bridge' }), road([[0, 0], [0, -60], [80, -60]], { class: 'path', brunnel: 'bridge' }), road([[-80, 60], [80, 60]], { class: 'rail', brunnel: 'bridge' }), { layer: 'water', ring: [[-40, -500], [40, -500], [40, 500], [-40, 500]].map(q => at(...q)), p: { class: 'river' } }];
const go = (p, e, n, h, heading, mode = 'walk') => p.evaluate((g, h, heading, mode) => { const c = OW.cam; OW.controls.stop(); c.flight = null; if (c.mode !== mode && mode !== 'drive') c.mode = mode; c.lat = g[0]; c.lon = g[1]; c.h = h; c.heading = heading; c.pitch = -4; c.v = [0, 0, 0]; c.fall = 0; }, at(e, n), h, heading, mode), here = p => p.evaluate((H, k) => ({ e: +((OW.cam.lon - H[1]) * k).toFixed(1), n: +((OW.cam.lat - H[0]) * 111194.9).toFixed(1), feet: +(OW.cam.h - 1.7).toFixed(2), land: +(OW.world.heightAt(OW.cam.lat, OW.cam.lon) || 0).toFixed(1) }), H, k);
const press = async (p, key, ms, until) => { await p.evaluate(() => OW.view.canvas.focus()); await p.keyboard.down(key); const t = Date.now(); while (Date.now() - t < ms) { await sleep(300); if (until && until(await here(p))) break; } await p.keyboard.up(key); await sleep(400); return here(p); };
try {
  const v = await L.visitor(), g = at(-130, 0), p = await v.open(ORIGIN + `/#${g[0].toFixed(6)},${g[1].toFixed(6)},1.7,90,0&on=`); await enter(p);
  await p.waitForFunction(() => OW.bridges.nets.length >= 2 && OW.bridges.nets.every(n => n.up) && OW.bridges.drawn >= 2, { timeout: 60000, polling: 400 }).catch(() => { out.late = true; }); await sleep(2500);
  out.nets = await p.evaluate(() => OW.bridges.nets.map(n => ({ edges: n.edges.map(e => [+e.w.toFixed(1), +e.len.toFixed(1), e.rail]), high: +n.high.toFixed(1), nodes: n.nodes.map(v => [v.end, +v.z.toFixed(1)]) }))); await shot(p, 'bridge-street');
  out.across = [await here(p)]; for (const x of [-70, 0, 70, 120]) out.across.push(await press(p, 'KeyW', 60000, h => h.e > x));
  await go(p, 0, 0, 118 + 1.7, 0); await sleep(500); out.rail = [await here(p), await press(p, 'KeyW', 5000)]; await shot(p, 'bridge-parapet'); /* north: against the parapet */
  await go(p, 0, 0, 118 + 1.7, 180); await sleep(400); out.fork = [await here(p), await press(p, 'KeyW', 20000, h => h.n < -30)]; /* south: onto the footbridge */
  await go(p, 0, 25, 100 + 1.7, 180); await sleep(500); out.below = [await here(p), await press(p, 'KeyW', 30000, h => h.n < -20)]; /* along the river, under it */
  await go(p, 60, 40, 135, 235, 'fly'); await sleep(1500); await shot(p, 'bridge-air'); await go(p, 45, -110, 112, 330, 'fly'); await sleep(1500); await shot(p, 'bridge-low');
  await go(p, -120, 0, 118 + 1.7, 90); await sleep(400); await p.evaluate(() => OW.controls.setMode('drive')); await sleep(800); await p.evaluate(() => OW.view.canvas.focus()); await p.keyboard.down('KeyW'); out.drive = []; const t = Date.now(); while (Date.now() - t < 60000) { await sleep(400); const c = await p.evaluate((H, k) => ({ e: +((OW.controls.car.lon - H[1]) * k).toFixed(1), h: +OW.controls.car.h.toFixed(1) }), H, k); out.drive.push([c.e, c.h]); if (c.e > -5 && !out.shot) { out.shot = true; await shot(p, 'bridge-drive'); } if (c.e > 110) break; } await p.keyboard.up('KeyW');
  out.errors = p.errors.filter(e => !/404|403/.test(e)); out.csp = await p.evaluate(() => window.__csp);
} catch (e) { out.failed = e.stack; }
console.log(JSON.stringify(out)); await L.close(); process.exit(0);
