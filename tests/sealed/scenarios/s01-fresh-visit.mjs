/* S1-S3: what a signed-out visit asks of whom. Fresh visit, return visit, a shared address. */
import { lab, enter, storage, hosts, sleep, ORIGIN, csp } from '../lab.mjs';
const L = await lab(), out = {};
try {
  out.seal = await L.sealed();
  const v = await L.visitor();
  let t0 = Date.now(), p = await v.open();
  await enter(p); await sleep(25000);
  out.fresh = { hosts: hosts(L.world.since(t0).filter(e => e.host !== 'openworld.test')), site: L.world.since(t0).filter(e => e.host === 'openworld.test').length, storage: await storage(p), hash: await p.evaluate(() => location.hash), cspViolations: await csp(p), errors: p.errors.filter(e => !/status of 404/.test(e)).slice(0, 8), state: await p.evaluate(() => ({ entered: OW.ui.entered, settled: OW.view.settled, started: OW.world.started, lat: OW.cam.lat, lon: OW.cam.lon, running: [...OW.layers.running.keys()], who: document.querySelector('#who').textContent, whoHidden: document.querySelector('#who').hidden, name: document.querySelector('#name').textContent })) };
  out.fresh.withCoords = L.world.since(t0).filter(e => e.host !== 'openworld.test' && /lat|lon|12\.3|23\.4/.test(e.query)).map(e => e.host + e.path + e.query.slice(0, 140)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 12);
  await p.close();
  t0 = Date.now(); p = await v.open(); await enter(p); await sleep(12000);
  out.again = { hosts: hosts(L.world.since(t0).filter(e => e.host !== 'openworld.test')).map(h => `${h.host} x${h.n}`), storageKeys: Object.keys((await storage(p)).localStorage) };
  await p.close(); await v.close();
  const v2 = await L.visitor(); t0 = Date.now(); p = await v2.open(ORIGIN + '/#-45.67890,-123.45678,300,10,-20'); await enter(p); await sleep(15000);
  out.shared = { hosts: hosts(L.world.since(t0).filter(e => e.host !== 'openworld.test')).map(h => `${h.host} x${h.n}`), coords: L.world.since(t0).filter(e => /-45\.|123\.4/.test(e.query)).map(e => e.host + e.path + e.query.slice(0, 120)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 8), storage: (await storage(p)).localStorage, hash: await p.evaluate(() => location.hash) };
  await v2.close();
} catch (e) { out.error = String(e && e.stack || e); }
await L.close();
console.log(JSON.stringify(out, null, 1));
