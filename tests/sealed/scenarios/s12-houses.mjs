/* Roofs out of the file of the Overture houses, rooms out of the files of FreeOpenWorld/rooms: a made-up row of houses,
   one with rooms. Prints what the world made of them. Pictures go to the folder named in OW_SHOTS, if it is set. */
import { lab, enter, sleep, ORIGIN, hosts } from '../lab.mjs';
const L = await lab(), out = {}, SHOTS = process.env.OW_SHOTS, M = 111194.9, H = [12.301, 23.401], at = (x, z) => [H[0] - z / M, H[1] + x / (M * Math.cos(H[0] * Math.PI / 180))], box = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(q => at(...q));
const S = L.world.state; let id = 0; const way = (ring, tags) => ({ type: 'way', id: ++id, tags, geometry: [...ring, ring[0]].map(g => ({ lat: g[0], lon: g[1] })) });
const rows = [['pyramidal', '#c03020'], ['gabled', '#3060c0'], ['hipped', '#308040'], ['flat', '#d0c040'], ['dome', '#804090'], ['mansard', '#505050']];
S.houses = [{ ring: box(-14, -8, 14, 8), height: 11 }, ...rows.map((r, i) => ({ ring: box(-70 + i * 24, -50, -54 + i * 24, -36), height: 9 }))];
S.overture = [{ layer: 'building', ring: box(-14, -8, 14, 8), p: { class: 'school', height: 11.5, roof_shape: 'gabled', roof_material: 'slate', '@geometry_source': 'OpenStreetMap' } }, ...rows.map(([shape, color], i) => ({ layer: 'building', ring: box(-70 + i * 24, -50, -54 + i * 24, -36), p: { height: 9, roof_shape: shape, roof_color: color, roof_height: 4, '@geometry_source': 'OpenStreetMap' } })), { layer: 'building', ring: box(-60, 60, -44, 74), p: { height: 6, '@geometry_source': 'Microsoft ML Buildings' } }, { layer: 'building', ring: box(200, 60, 216, 74), p: { is_underground: true, roof_shape: 'flat', '@geometry_source': 'OpenStreetMap' } }];
S.osm = [way(box(-13.7, -1.4, 13.7, 1.4), { indoor: 'corridor', level: '0-2' }), way(box(-13.7, 1.4, 0, 7.7), { indoor: 'room', level: '0', name: 'Hall of Maps' }), { type: 'node', id: 900, lat: at(14, 0)[0], lon: at(14, 0)[1], tags: { entrance: 'main', door: 'hinged', level: '0' } }, { type: 'way', id: 901, tags: { building: 'school', name: 'School of the Test' }, bounds: { minlat: at(0, 8)[0], minlon: at(-14, 0)[1], maxlat: at(0, -8)[0], maxlon: at(14, 0)[1] } }];
try {
  const v = await L.visitor(), g = at(-10, 60), p = await v.open(ORIGIN + `/#${g[0].toFixed(6)},${g[1].toFixed(6)},38,0,-22`); await enter(p);
  await p.waitForFunction(() => [...OW.world.cities.values()].some(c => c.ready && c.roofs === 2 && c.tags && c.tags.length), { timeout: 90000, polling: 400 }).catch(() => { out.late = true; });
  await sleep(4000); out.tags = await p.evaluate(() => [...OW.world.cities.values()].filter(c => c.tags).map(c => [c.k, c.drawn, c.filled, c.tags.split('\n')]));
  out.roofs = await p.evaluate(q => q.map(([la, lo]) => { const c = [...OW.world.cities.values()].find(c => c.ready && c.count); let r = null; OW.phys.near(la, lo, 0.1, -1e9, (c, b) => { const s = c.o.solid; r = [s[b * 5 + 1], s[b * 5 + 2]].map(v => +v.toFixed(1)); }); return r; }), rows.map((_, i) => at(-62 + i * 24, -43)));
  if (SHOTS) await p.screenshot({ path: SHOTS + '/houses.jpg', type: 'jpeg', quality: 85 });
  out.plans = await p.evaluate(() => ({ cells: [...OW.indoor.cells.values()].map(c => [c.k, c.state, c.data && c.data.polys.length]), plans: [...OW.indoor.plans.values()].map(q => [q.ready, q.name, q.polys.length, q.levels.join()]) })); out.asked = await p.evaluate(() => [OW.osm.asked, OW.osm.answered]); out.csp = await p.evaluate(() => window.__csp); out.errors = p.errors.filter(e => !/404|403/.test(e));
  out.hosts = hosts(L.world.log).filter(h => /overpass|overture|freeopenworld/.test(h.host)).map(h => [h.host, h.n, h.mocked, h.example]);
  /* once more: this browser remembers the roofs and asks nobody */
  const t = Date.now(); await p.reload({ waitUntil: 'domcontentloaded' }); await enter(p); await sleep(9000); out.again = { tags: await p.evaluate(() => [...OW.world.cities.values()].filter(c => c.tags).length), asked: await p.evaluate(() => OW.osm.asked), hosts: hosts(L.world.since(t)).filter(h => /overpass|overture|freeopenworld/.test(h.host)).map(h => [h.host, h.n]) };
} catch (e) { out.failed = e.stack; }
console.log(JSON.stringify(out, null, 1)); await L.close(); process.exit(0);
