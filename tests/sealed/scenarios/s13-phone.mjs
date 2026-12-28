/* A phone: the picture starts at 1.5 dots to a pixel, grows sharper step by step where the device keeps up, remembers it
   for the next visit, and goes back for good when the graphics card gives up. The speed is made up here: a lab has no
   graphics card. Pictures go to the folder named in OW_SHOTS, if it is set. */
import { lab, enter, sleep, ORIGIN } from '../lab.mjs';
const L = await lab(), out = {}, SHOTS = process.env.OW_SHOTS;
const state = p => p.evaluate(() => { const s = OW.view.tune.state(), c = OW.view.canvas; return { sharp: s.sharp, roof: s.roof, fine: s.fine, canvas: [c.width, c.height], ratio: +OW.view.ratio.toFixed(2), lod: +OW.view.lod.toFixed(2), kept: localStorage.getItem('openworld.sharp') }; });
/* the page counts its pictures once a second; here it is told what it counted */
const fake = (p, f) => p.evaluate(f => { let v = 60; const g = new Function('sharp', 'return ' + f); Object.defineProperty(OW.view, 'fps', { configurable: true, get: () => g(OW.view.tune.state().sharp), set: () => {} }); }, f);
try {
  const v = await L.visitor(), p = await v.open('about:blank'); await p.setViewport({ width: 412, height: 915, isMobile: true, hasTouch: true, deviceScaleFactor: 2.625 }); await p.goto(ORIGIN + '/#12.3,23.4,60,0,-20&on=', { waitUntil: 'domcontentloaded' }); await enter(p); out.first = await state(p);
  await fake(p, 'sharp > 2.2 ? 38 : 60'); for (let i = 0; i < 90; i++) { await sleep(1000); const s = await state(p); if (!(out.steps ||= []).length || out.steps[out.steps.length - 1] !== s.sharp) out.steps.push(s.sharp); if (s.fine) break; } out.grown = await state(p); if (SHOTS) await p.screenshot({ path: SHOTS + '/phone.jpg', type: 'jpeg', quality: 85 });
  await p.reload({ waitUntil: 'domcontentloaded' }); await enter(p); out.next = await state(p);
  await p.evaluate(() => OW.view.canvas.dispatchEvent(new Event('webglcontextlost'))); await p.evaluate(() => OW.view.canvas.dispatchEvent(new Event('webglcontextrestored'))); await sleep(4000); out.lost = await state(p); await p.reload({ waitUntil: 'domcontentloaded' }); await enter(p); out.after = await state(p); out.errors = p.errors.filter(e => !/404|403/.test(e)); out.csp = await p.evaluate(() => window.__csp);
} catch (e) { out.failed = e.stack; }
console.log(JSON.stringify(out, null, 1)); await L.close(); process.exit(0);
