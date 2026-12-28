/* Every page and every form is opened once, on a wide screen and on a phone's, and each box to write in, each list and each
   button is asked what it wears: none may look the way the browser would draw it by itself. Prints those that do. */
import { lab, enter, sleep, signIn } from '../lab.mjs';
const L = await lab(), out = {}, SHOTS = process.env.OW_SHOTS;
const A = { uid: 'synthetic-alice', name: 'Alice Example', email: 'alice@example.org' }, B = { uid: 'synthetic-bob', name: 'Bob Sample', email: 'bob@example.org' }, now = Date.now();
L.world.db.set('weaves/THING', { owner: A.uid, by: A.name, kind: 'made', ref: '', name: 'A synthetic arch', public: true, home: { lat: 12.3, lon: 23.4, name: 'Testville', made: JSON.stringify({ parts: [{ shape: 'box', at: [0, 0, 0], size: [2, 3, 1], color: '#aa5544' }] }) }, at: now - 9000 });
L.world.db.set('words/L1', { weave: 'THING', about: 'THING', title: 'A synthetic arch', owner: A.uid, to: A.uid, from: B.uid, by: B.name, text: 'A made-up letter', open: false, at: now - 60000, lat: 12.3, lon: 23.4 });
const bare = `() => [...document.querySelectorAll('input, textarea, select, button')].filter(e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && s.opacity !== '0' && !['radio', 'checkbox', 'range', 'color', 'file'].includes(e.type); }).filter(e => { const s = getComputedStyle(e), b = getComputedStyle(document.body); return s.fontFamily !== b.fontFamily && !/Bodoni|Old Standard|serif/i.test(s.fontFamily.split(',')[0]) || /^(outset|inset)/.test(s.borderTopStyle); }).map(e => e.tagName.toLowerCase() + '.' + (e.closest('[id]') || {}).id + ' ' + (e.name || e.id || e.className || e.textContent.trim().slice(0, 30)) + ' [' + getComputedStyle(e).fontFamily.slice(0, 30) + ']')`;
try {
  for (const [screen, size] of [['wide', { width: 1366, height: 768 }], ['phone', { width: 390, height: 780, isMobile: true, hasTouch: true }]]) {
    const v = await L.visitor(), p = await v.open(); await p.setViewport(size); await enter(p); await sleep(3000); await signIn(p, A); await sleep(1500); const o = (out[screen] = {}), look = async n => { const l = await p.evaluate(`(${bare})()`); if (l.length) o[n] = l; if (SHOTS) await p.screenshot({ path: `${SHOTS}/${screen}-${n}.jpg`, type: 'jpeg', quality: 80 }); };
    for (const t of ['things', 'letters', 'account', 'can', 'say', 'move', 'about', 'save', 'support']) { await p.evaluate(t => OW.profile.open(t), t); await sleep(1100); if (t === 'letters' && screen === 'phone') { await p.evaluate(() => { const b = document.querySelector('.threads button'); if (b) b.click(); }); await sleep(600); } await look(t); }
    await p.evaluate(() => { const c = OW.weave.own()[0]; if (c) OW.profile.open('things', { id: c.id }); }); await sleep(1200); await look('one-thing'); await p.evaluate(() => OW.profile.close()); await sleep(300);
    for (const w of await p.evaluate(() => Object.keys(OW.weave.WAY))) { await p.evaluate(w => OW.weave.loom(OW.weave.WAY[w]), w); await sleep(700); await look('way-' + w); await p.evaluate(() => { const d = document.querySelector('#loom'); if (d.open) d.close(); }); }
    await p.evaluate(() => { OW.ui.card(OW.layers.running.get('wTHING').things()[0].card()); }).catch(() => {}); await sleep(500); await look('card'); out.errors = (out.errors || []).concat(p.errors.filter(e => !/404|403/.test(e))); await v.close();
  }
} catch (e) { out.failed = e.stack; }
console.log(JSON.stringify(out, null, 1)); await L.close(); process.exit(0);
