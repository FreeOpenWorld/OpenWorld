/* Where one is set down before a thing (js/phys.js, Ph.before): in sight of it, not in a wall and not before one. Houses are
   boxes here: metres east and north of a spot, and their height. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import vm from 'node:vm';
const src = f => fs.readFileSync(new URL('../../' + f, import.meta.url), 'utf8'), HOME = [51.5048, -0.0953];
function town(houses, { land = 0, crowns = [] } = {}) {
  const OW = { world: { cities: new Map(), heightAt: () => land }, solid: { touches: () => false } }, ctx = { window: { OW }, OW, console, performance }; vm.createContext(ctx); for (const f of ['js/geo.js', 'js/phys.js']) vm.runInContext(src(f), ctx);
  const G = OW.geo, K = 111195, xy = (la, lo) => [(lo - HOME[1]) * K * Math.cos(HOME[0] * G.D2R), (la - HOME[0]) * K], hit = (x, y, r = 0) => houses.find(h => x > h[0] - r && x < h[2] + r && y > h[1] - r && y < h[3] + r);
  OW.world.buildingAt = (la, lo) => hit(...xy(la, lo)) || null; OW.phys.within = (la, lo, a, b) => { const h = hit(...xy(la, lo)); return h && a < land + h[4] ? land + h[4] : null; }; OW.phys.free = (la, lo, a, b, r) => { const h = hit(...xy(la, lo), r); return !(h && a < land + h[4]); };
  if (crowns.length) OW.mesh = { live: true, top: (la, lo) => { const [x, y] = xy(la, lo), c = crowns.find(c => Math.hypot(x - c[0], y - c[1]) < c[2]); return land + (c ? 9 : 0); } };
  return { OW, before: (o, b) => { const q = OW.phys.before({ lat: HOME[0], lon: HOME[1], g: land, up: 5, wide: 0, s: 14, agl: 4, foot: false, ...o }, b), [x, y] = xy(q.lat, q.lon); return { ...q, x, y }; } };
}
describe('standing before a thing', () => {
  test('in the open the side you come from is kept, looking at the thing', () => { const t = town([]), q = t.before({}, 90); assert.ok(Math.abs(q.x + 14) < 0.1 && Math.abs(q.y) < 0.1); assert.equal(q.head, 90); assert.equal(q.agl, 4); });
  test('in a street one is set down along it, not behind the houses beside it and not at their walls', () => { const t = town([[-40, -60, -5, 60, 15], [5, -60, 40, 60, 15]], { land: 30 }); for (const b of [90, 270, 60, 0]) { const q = t.before({}, b); assert.ok(Math.abs(q.x) < 4 && Math.abs(q.y) > 5, `${b}: ${q.x}, ${q.y}`); assert.equal(q.agl, 4); assert.ok(t.OW.phys.sight(q.lat, q.lon, 34, { lat: HOME[0], lon: HOME[1], g: 30, up: 5, wide: 0 })); } });
  test('in a yard with houses all round it is looked at from above, on foot from the yard itself', () => { const wall = [[-40, 6, 40, 30, 12], [-40, -30, 40, -6, 12], [-40, -6, -6, 6, 12], [6, -6, 40, 6, 12]], t = town(wall), q = t.before({}, 0); assert.ok(q.agl > 12, `${q.agl}`); assert.ok(t.OW.phys.sight(q.lat, q.lon, q.eye, { lat: HOME[0], lon: HOME[1], g: 0, up: 5, wide: 0 })); const f = t.before({ foot: true, agl: 1.7, s: 7 }, 0); assert.ok(Math.hypot(f.x, f.y) < 5.5 && f.agl === 1.7, `${f.x}, ${f.y}`); });
  test('a thing on a house is not looked at out of another house', () => { const t = town([[-10, -10, 10, 10, 20], [-30, -10, -14, 10, 20]]), q = t.before({ up: 14, agl: 11, s: 22 }, 90); assert.equal(t.OW.phys.within(q.lat, q.lon, 10, 12), null); });
  test('in a photographed city one is not set down behind a hedge or a parked car, if there is a side without', () => { const t = town([], { crowns: [[-7, 0, 2.5]] }), q = t.before({}, 90), o = { lat: HOME[0], lon: HOME[1], g: 0, up: 5, wide: 0 }; assert.ok(Math.abs(q.y) > 5, `${q.x}, ${q.y}`); assert.equal(t.OW.phys.hidden(q, o), false); assert.equal(t.OW.phys.hidden({ lat: HOME[0], lon: HOME[1] - 14 / (111195 * Math.cos(HOME[0] * Math.PI / 180)), eye: 4 }, o), true); });
  test('in a photographed city a spot under the open sky goes before one in the crown of a tree', () => { const t = town([], { crowns: [[-14, 0, 6]] }), q = t.before({}, 90); assert.ok(Math.hypot(q.x + 14, q.y) > 6, `${q.x}, ${q.y}`); const all = town([], { crowns: [[0, 0, 60]] }).before({}, 90); assert.ok(Math.abs(all.x + 14) < 0.1, 'where there is no such spot, the side you come from'); });
});
