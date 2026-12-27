/* The two ends of the Earth: moving close to a pole (js/geo.js, js/controls.js) and the ground there (js/poles.js, data/poles.js). */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../', import.meta.url)), ctx = { window: {}, THREE: {}, console }; vm.createContext(ctx); const run = f => vm.runInContext(fs.readFileSync(root + f, 'utf8'), ctx); run('js/geo.js'); run('data/poles.js'); ctx.window.OW.cam = { lat: 0, lon: 0, agl: 2 }; ctx.window.OW.pins = {}; run('js/poles.js'); const { geo: G, poles: P } = ctx.window.OW, near = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`);
/* go straight ahead in small steps, as js/controls.js does it: a step east and north, and the compass turned by what the way has changed */
const go = (lat, lon, heading, metres, step) => { const track = [[lat, lon]]; for (let m = 0; m < metres; m += step) { const r = heading * G.D2R, [a, b] = G.offset(lat, lon, Math.sin(r) * step, Math.cos(r) * step); heading = (heading + G.turned(lat, lon, a, b) + 360) % 360; lat = a; lon = b; track.push([lat, lon]); } return { lat, lon, heading, track }; };

describe('near the poles', () => {
  test('one walks straight across a pole and comes out on the other side, going the other way by the compass', () => {
    for (const s of [1, -1]) { const from = G.dest(90 * s, 0, 200, 100), e = go(from[0], from[1], G.bearing(from[0], from[1], 90 * s, 0), 200, 0.07); near(G.distance(from[0], from[1], e.lat, e.lon), 200, 0.3); near(G.distance(90 * s, 0, e.lat, e.lon), 100, 0.3); near(e.heading, s > 0 ? 180 : 0, 1.5); }
  });
  test('and passes beside it in a straight line, however fast the compass turns', () => { const e = go(89.9999, 40, 95, 3000, 0.5), a = e.track[0], n = e.track.length; near(G.distance(a[0], a[1], e.lat, e.lon), 3000, 1); const mid = e.track[n >> 1]; near(G.distance(a[0], a[1], mid[0], mid[1]) + G.distance(mid[0], mid[1], e.lat, e.lon), 3000, 1); });
  test('everywhere else a step is what it was: metres east and north', () => { const [a, b] = G.offset(50, 14, 300, 400); near(G.distance(50, 14, a, b), 500, 0.1); near(G.turned(50, 14, 50.0001, 14), 0, 1e-6); });
});

describe('the ground beyond 85 degrees', () => {
  test('is ice at 2,835 m at the South Pole and at the sea in the north; elsewhere the map tiles answer', () => { near(P.heightAt(-90, 0), 2836, 1); near(P.heightAt(90, 0), 0.8, 0.01); assert.equal(P.heightAt(84.9, 0), null); assert.equal(P.heightAt(-50, 14), null); });
  test('has no steps in it: a hundred metres on, it is hardly any higher', () => { for (let k = 0; k < 4000; k++) { const lat = -85.02 - ((k * 0.61803) % 1) * 4.97, lon = ((k * 137.5) % 360) - 180, q = G.dest(lat, lon, (k * 53) % 360, 100); if (q[0] > -85.01) continue; assert.ok(Math.abs(P.heightAt(lat, lon) - P.heightAt(q[0], q[1])) < 12, `${lat}, ${lon}`); } });
  test('is high in the east and falls to the ice shelf in the west, as measured', () => { assert.ok(P.heightAt(-85.1, 90) > 3000); assert.ok(P.heightAt(-85.1, -150) < 300); });
  test('has a name', () => { assert.equal(P.name(-90), 'The South Pole'); assert.equal(P.name(87), 'The Arctic Ocean'); assert.equal(P.name(50), ''); });
});
