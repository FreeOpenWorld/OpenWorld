/* S4-S6: searching for a place, "Where I am now" with a fictional device position, and one representative layer
   (community radio) whose listing carries a link that is not a web address. Signed out throughout. */
import { lab, enter, storage, sleep, ORIGIN } from '../lab.mjs';
const GEO = { latitude: -12.3456789, longitude: 45.6789123, accuracy: 5 };   // fictional: open sea
const L = await lab(), out = {};
try {
  const v = await L.visitor(), p = await v.open(); await enter(p); await sleep(9000);   // opens over the town of the (stand-in) network address
  /* search */
  let t0 = Date.now();
  await p.evaluate(() => { const i = document.querySelector('#goto'); i.focus(); i.value = 'Testville harbour'; i.dispatchEvent(new Event('input')); }); await sleep(2500);
  out.search = L.world.since(t0).filter(e => e.host === 'photon.komoot.io').map(e => e.path + e.query);
  out.searchResult = await p.evaluate(() => [...document.querySelectorAll('#places .sign b')].map(b => b.textContent).slice(0, 3));
  /* where I am now */
  await p.evaluate(() => { const i = document.querySelector('#goto'); i.value = ''; i.dispatchEvent(new Event('input')); i.focus(); }); await sleep(800);
  out.locateLabel = await p.evaluate(() => { const s = [...document.querySelectorAll('#places .sign')].find(x => /Where I am now/.test(x.textContent)); return s ? s.querySelector('i').textContent : null; });
  await v.ctx.overridePermissions(ORIGIN, ['geolocation']); await p.setGeolocation(GEO);   // the visitor answers the browser's question with Allow
  t0 = Date.now();
  await p.evaluate(() => { const s = [...document.querySelectorAll('#places .sign')].find(x => /Where I am now/.test(x.textContent)); s.click(); });
  await sleep(24000);
  const after = L.world.since(t0).filter(e => e.host !== 'openworld.test');
  const near = e => /-12\.3\d|45\.6\d/.test(decodeURIComponent(e.query));
  out.locate = { cam: await p.evaluate(() => [OW.cam.lat, OW.cam.lon, OW.cam.flight ? 'flying' : 'arrived']), hash: await p.evaluate(() => location.hash), sentTo: [...new Set(after.filter(near).map(e => e.host + e.path + ' ' + decodeURIComponent(e.query).replace(/\s+/g, ' ').slice(0, 150)))].slice(0, 12), tileHosts: [...new Set(after.filter(e => /tiles|gibs|s3\.amazonaws/.test(e.host)).map(e => e.host))], storage: (await storage(p)).localStorage, idbKeysWithCoords: (await storage(p)).indexedDB.openworld.filter(k => /-12\.3|45\.6/.test(k)).length };
  /* a return visit after the permission was granted: is the device position read without a click? */
  await p.close(); t0 = Date.now(); const p2 = await v.open(); await p2.setGeolocation(GEO); await p2.reload({ waitUntil: 'domcontentloaded' }); await enter(p2); await sleep(8000);
  out.returnAfterGrant = { cam: await p2.evaluate(() => [+OW.cam.lat.toFixed(4), +OW.cam.lon.toFixed(4)]), near: await p2.evaluate(() => OW.view.near && OW.view.near.by), sentTo: [...new Set(L.world.since(t0).filter(e => e.host !== 'openworld.test' && near(e)).map(e => e.host))] };
  /* community radio: a listing whose "homepage" is not a web address (benign stand-ins for a non-web scheme) */
  for (const home of ['data:text/plain,benign-marker', 'javascript:void(0)', 'https://radio.example/home']) {
    L.world.state.station = { stationuuid: 'synthetic-station', geo_lat: 12.3001, geo_long: 23.4001, url_resolved: 'https://radio.example/stream.mp3', name: 'Radio Synthetic & <Friends>', tags: 'test,benign', country: 'Testland', state: 'Test Region', language: 'none', codec: 'MP3', bitrate: 64, homepage: home, hls: 0 };
    const w = await L.visitor(), q = await w.open(); await enter(q); await sleep(5000);
    const r = await q.evaluate(async () => { const made = []; const make = OW.pins.make; OW.pins.make = o => { const s = make(o), set = s.set.bind(s); s.set = l => { made.push(...l); return set(l); }; return s; }; await OW.layers.turnOn('radio'); for (let k = 0; k < 40 && !made.length; k++) await new Promise(r => setTimeout(r, 500)); OW.pins.make = make; const it = made[0]; if (!it) return { none: true, note: OW.layers.running.get('radio') && OW.layers.running.get('radio').note }; const c = it.card(); OW.ui.card(c, null); const a = [...document.querySelectorAll('#cardin a')].find(x => /Station website/.test(x.textContent)); OW.sound.stop(); return { title: document.querySelector('#cardin h2').textContent, href: a ? a.getAttribute('href') : null, protocol: a ? a.protocol : null, rel: a ? a.rel : null, target: a ? a.target : null }; });
    (out.radio = out.radio || []).push({ homepage: home, ...r }); await w.close();
  }
  out.radioRequests = [...new Set(L.world.log.filter(e => /radio/.test(e.host)).map(e => e.host + e.path + e.query.slice(0, 90)))].slice(0, 6);
  out.errors = p2.errors.filter(e => !/404/.test(e)).slice(0, 6); out.radioStreamAsked = L.world.log.filter(e => e.host === 'radio.example').map(e => e.path).slice(0, 3);
  await v.close();
} catch (e) { out.error = String(e && e.stack || e); }
await L.close();
console.log(JSON.stringify(out, null, 1));
