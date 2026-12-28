/* A map service that takes five seconds for each piece of a photo (or OW_SLOW milliseconds) and four for a parcel map: the ground must stand long before that,
   and both pictures must be on it in the end. Prints when what was there. Pictures go to the folder named in OW_SHOTS. */
import { lab, enter, sleep, ORIGIN } from '../lab.mjs';
const L = await lab(), out = {}, SHOTS = process.env.OW_SHOTS;
L.world.state.photonReverse = { features: [{ properties: { countrycode: 'AT', country: 'Austria', state: 'Styria', city: 'Graz', name: 'Graz' } }] };
L.world.state.pictures = { 'mapsneu.wien.gv.at': [+(process.env.OW_SLOW || 5000), [200, 40, 40]], 'data.bev.gv.at': [4000, [40, 40, 220]] };
try {
  const v = await L.visitor(), t0 = Date.now(), p = await v.open(ORIGIN + '/#47.070000,15.440000,420,0,-60&on=aerial,cadastre'); const at = () => +((Date.now() - t0) / 1000).toFixed(1);
  await enter(p); out.entered = at();
  const look = () => p.evaluate(() => { const c = OW.cam, l = [...OW.world.tiles.values()].filter(t => t.mesh && t.mesh.visible && t.z >= 12); return { z: OW.world.heightZ, tiles: l.length, photo: l.filter(t => t.mesh.material.uniforms.uPhoto.value > 0).length, late: l.filter(t => t.painted === -1).length, busy: OW.world.busy(), agl: Math.round(c.agl) }; });
  for (let i = 0; i < 150; i++) { const s = await look(); if (!out.ground && s.z >= 16) { out.ground = [at(), s]; if (SHOTS) await p.screenshot({ path: `${SHOTS}/slow-first.jpg`, type: 'jpeg', quality: 80 }); } if (out.ground && s.photo === s.tiles && s.late === 0 && s.tiles > 3) { out.done = [at(), s]; break; } out.last = [at(), s]; await sleep(1000); }
  await sleep(1500); if (SHOTS) await p.screenshot({ path: `${SHOTS}/slow-last.jpg`, type: 'jpeg', quality: 80 });
  out.answered = L.world.state.shown; out.errors = p.errors.filter(e => !/404|403/.test(e)); out.csp = await p.evaluate(() => window.__csp);
} catch (e) { out.failed = e.stack; }
console.log(JSON.stringify(out)); await L.close(); process.exit(0);
