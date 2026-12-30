/* A whole round with an avatar that came out for a visitor: it stands at the door, greets, sets off, shows the place, walks back, says goodbye and goes in. The visitor walks along
   all the way and is let go at the end, with its card open. One at work in a house, one at work on a square, one at a table or in a museum, one that rides, one at home without rooms.
   The long legs are cut short: their clock is put forward, never the avatar's place.
   Prints for each: the stages it went through, what it said, the largest step it took between two pictures (it must not jump), how far it was from the visitor, and how the ride ended. */
import { lab, enter, sleep, ORIGIN } from '../lab.mjs';
import { town } from '../../tools/town.mjs';
const L = await lab(), out = {}, t = town(50.2, 15.3), q = t.at(-68, -92), url = `${ORIGIN}/#${q[0].toFixed(6)},${q[1].toFixed(6)},1.8,200,-3`; L.world.state.houses = t.houses; L.world.state.land = t.land;
try {
  const v = await L.visitor(), p = await v.open(url); await enter(p); await sleep(3000); await p.evaluate(() => { OW.view.renderer.render = () => {}; OW.controls.takes = () => 0.5; });
  out.rounds = await p.evaluate(async houses => {
    const A = OW.avatar, F = OW.folk, H = OW.life, C = OW.controls, c = OW.cam, G = OW.geo, wait = ms => new Promise(r => setTimeout(r, ms)), mid = h => [(h.ring[0][0] + h.ring[2][0]) / 2, (h.ring[0][1] + h.ring[2][1]) / 2], pois = await F.pois(50.2, 15.3), kinds = Object.keys(H.KINDS), ids = [];
    OW.time.set(10);
    for (let i = 0; i < 24; i++) { const r = k => H.h01(i + k), h = mid(houses[Math.floor(r('h') * houses.length)]), w = i > 17 ? [50.2 + (i % 2 ? 0.03 : -0.03), 15.3 + (i - 20) * 0.01] /* far off: it takes the tram */ : i % 4 === 0 ? [50.2 + (r('x') - 0.5) * 0.002, 15.3 + (r('y') - 0.5) * 0.002] : mid(houses[Math.floor(r('w') * houses.length)]), fig = A.clean({ v: 2, seed: 'round' + i, lines: [], day: { up: 7, bed: 23, work: i % 3 ? [9, 17] : null, days: [0, 1, 2, 3, 4, 5, 6] }, work: { n: 'Works ' + i, lat: w[0], lon: w[1] }, ways: { out: 3, far: 3, talk: 1, plan: 2 }, goes: kinds.filter(k => r(k) < 0.7), look: {} });
      fig.haunts = H.haunts(fig.goes, pois, { id: fig.seed, lat: h[0], lon: h[1], ways: fig.ways, work: fig.work }).map(x => [x.k, x.n, x.lat, x.lon]); ids.push('r' + i); F.add({ id: 'r' + i, name: 'Person ' + i, fig, lat: h[0], lon: h[1], own: false, who: 'r' + i }).live(); }
    const kind = q => { const it = q.now.it; return it.go ? (it.by === 'foot' ? 'on foot' : 'riding') : it.stay.home ? (it.doing === 'asleep' ? 'asleep' : 'at home') : it.doing === 'work' ? (OW.world.buildingAt(it.stay.lat, it.stay.lon) ? 'at work in a house' : 'at work outside') : /^(?:cafe|food|pub|lunch|museum|library|stage|shop|learn)$/.test(it.doing) ? 'in a house open to all' : 'outside'; };
    const away = async () => { C.stop(); C.ride = null; if (OW.ui) OW.ui.card(null); C.flyTo({ lat: 50.218, lon: 15.3, agl: 195, heading: 180, pitch: -20, time: 0.3 }); await wait(1300); }, done = new Set(), res = [];
    const said = () => [...document.querySelectorAll('.spoken')].map(e => e.textContent).join(' | ');
    for (const hour of [10.2, 8.8, 12.3, 15.3, 17.06, 17.1, 17.16, 17.25, 17.35, 19.4]) { await away(); OW.time.set(hour); await wait(1300);
      for (const id of ids) { const q = F.all.get(id); if (!q || !q.now) continue; const k = kind(q); if (done.has(k) || k === 'asleep' || k === 'on foot' || k === 'outside' || (k === 'riding' && !q.now.it.go[1].home)) continue; done.add(k); const o = { hour, id, kind: k, doing: q.now.it.doing || q.now.it.by, stages: [], said: [], jump: 0, far: 0, apart: 0, lag: 0 };
        await Promise.race([F.found(q), wait(3500)]); await new Promise(y => { C.flyTo({ ...F.view(q), done: y }); setTimeout(y, 6000); }); await wait(2600); o.greets = said(); o.met = !!q.at && q.at.z !== null; o.card = F.now(q); F.follow(q);
        for (let n = 0; n < 60 && !F.ride; n++) await wait(100); o.rode = !!F.ride; let last = null, skip = 0, ended = 0, quiet = 0; const t0 = performance.now();
        while (performance.now() - t0 < 60000) { await new Promise(requestAnimationFrame); const x = q.out, st = x ? x.stage : 'in its day'; if (o.stages[o.stages.length - 1] !== st) { o.stages.push(st); quiet = 0; } const w = said(); if (w && o.said[o.said.length - 1] !== w) o.said.push(w);
          if (q.at) { if (last && skip <= 0) { const d = G.distance(last.lat, last.lon, q.at.lat, q.at.lon); if (d > o.jump) { o.jump = +d.toFixed(2); o.jumpAt = st; } } last = { ...q.at }; skip--; if (F.ride && !c.flight && x) o.far = Math.max(o.far, +G.distance(c.lat, c.lon, q.at.lat, q.at.lon).toFixed(1)); } else last = null;
          /* a long leg is cut short once one has walked a while */ if (x && /away|back/.test(x.stage)) { quiet += 1; const m = (performance.now() - x.t0 - x.late) / 60000; if (quiet > 40 && x.it.to - m > 0.16) { x.t0 -= (x.it.to - m - 0.14) * 60000; skip = 3; } }
          if (!x && o.stages.includes('bye')) { if (!ended) ended = performance.now(); if (performance.now() - ended > 4000) break; } }
        o.lag = Math.round(q.lag / 1000); o.ride = F.ride ? 'still along' : 'let go'; o.open = !!(OW.ui.open && OW.ui.open.of === q.id); o.at = !!q.at; o.agl = +c.agl.toFixed(1); o.took = Math.round((performance.now() - t0) / 1000); o.free = OW.phys.free(c.lat, c.lon, c.h - 0.2, c.h + 0.2, 0.2); res.push(o); await away(); await wait(600); o.left = !q.out; }
    }
    return res; }, t.houses); out.errors = p.errors.filter(e => !/40[34]/.test(e)).slice(0, 5); await v.close();
} catch (e) { out.failed = e.stack; }
console.log(JSON.stringify(out, null, 1)); await L.close(); process.exit(0);
