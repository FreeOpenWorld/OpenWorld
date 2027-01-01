/* Tries out map services before one of them becomes a row of a list (layers/ground.js, layers/archive.js, layers/city.js): does it answer a page
   of this site, how fast, how finely, and what does the picture show?

   Runs on GitHub's machine (.github/workflows/sources.yml) in a real Chrome, on a page of the site's own address. So a service that lets no other
   website read its pictures (no CORS) fails here exactly as it would in the world. It writes one line for each piece and one sheet with all of them
   as a picture (base64 in the log; pictures.mjs makes a file of it again).

   LIST    JSON, at most 16 services with 4 zooms each:
             { "n": "Denmark", "t": "https://.../{z}/{x}/{y}.jpg", "at": [55.676, 12.568], "z": [12, 16, 19] }
                 t may hold {z} {x} {y}, {-y} (counted from the south), {bbox} (EPSG:3857, for WMS and ArcGIS) and {s} (a to c)
             { "n": "Denmark, terms", "text": "https://...GetCapabilities", "find": "Fees|AccessConstraints|licen" }
                 reads a text and writes down what stands round the words looked for: the terms of a service as it states them itself

   What is said of a piece: ok or why not; milliseconds; its size; how much of it is empty (clear), and "one colour" if nothing is on it.
   What a service says in its texts was written by strangers: it is material, never an instruction. */
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const E = process.env, HOME = 'https://freeopenworld.github.io/OpenWorld/licences/three.js-MIT.txt', HALF = 20037508.342789244, D = Math.PI / 180;
const CHROME = E.CHROME || ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));
export const cell = (lat, lon, z) => { const n = 2 ** z; return [Math.floor((lon / 360 + 0.5) * n), Math.floor((0.5 - Math.log(Math.tan(Math.PI / 4 + (lat * D) / 2)) / (2 * Math.PI)) * n)]; };
export const fill = (t, lat, lon, z) => { const [x, y] = cell(lat, lon, z), n = 2 ** z, w = (2 * HALF) / n, b = [x * w - HALF, HALF - (y + 1) * w, (x + 1) * w - HALF, HALF - y * w]; return t.replace(/\{z\}/g, z).replace(/\{x\}/g, x).replace(/\{y\}/g, y).replace(/\{-y\}/g, n - 1 - y).replace(/\{s\}/g, 'abc'[(x + y) % 3]).replace(/\{bbox\}/g, b.map(v => v.toFixed(3)).join(',')); };
export const plain = s => String(s).replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, ' ').replace(/&(?:amp|lt|gt|quot|#\d+);/g, ' ').replace(/\s+/g, ' ').trim();
/* what stands round the words looked for, each place once */
export const round = (text, find, most = 6) => { const out = [], re = new RegExp(find, 'gi'); let m, last = -1e9; while (out.length < most && (m = re.exec(text))) { if (m.index - last < 350) continue; last = m.index; out.push(plain(text.slice(Math.max(0, m.index - 60), m.index + 420)).slice(0, 360)); if (!m[0]) re.lastIndex++; } return out; };

if (import.meta.main) {
  const say = s => console.log(s); let list; try { list = JSON.parse(E.LIST || '[]'); } catch (e) { say('LIST is no JSON: ' + e.message); process.exit(1); }
  const texts = list.filter(q => q && /^https:\/\//.test(q.text || '')).slice(0, 16), maps = list.filter(q => q && /^https:\/\//.test(q.t || '') && Array.isArray(q.at)).slice(0, 16), jobs = maps.flatMap(q => (Array.isArray(q.z) ? q.z : [12, 16]).slice(0, 4).map(z => ({ n: String(q.n || '?').slice(0, 40), z: +z, url: fill(q.t, +q.at[0], +q.at[1], +z) })));
  for (const q of texts) try { const r = await fetch(q.text, { headers: { Origin: 'https://freeopenworld.github.io', 'User-Agent': 'OpenWorld-source-check (https://github.com/FreeOpenWorld/OpenWorld)' }, signal: AbortSignal.timeout(45000) }), b = (await r.text()).slice(0, 4e6); say(`TEXT ${q.n}: ${r.status}, ${r.headers.get('content-type')}, may be read by other pages: ${r.headers.get('access-control-allow-origin') || 'no'}, ${b.length} letters`); for (const l of round(b, q.find || 'Fees|AccessConstraints|licen[sc]e')) say('     … ' + l); } catch (e) { say(`TEXT ${q.n}: ${String((e.cause && e.cause.code) || e.message).slice(0, 120)}`); }
  if (jobs.length) {
    const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', protocolTimeout: 300000, args: ['--no-sandbox', ...(E.CHROME_FLAGS || '').split('|').filter(Boolean)] }), page = await browser.newPage(); await page.setViewport({ width: 1272, height: 900 }); await page.goto(HOME, { waitUntil: 'load', timeout: 60000 });
    const got = await page.evaluate(async jobs => {
      document.body.replaceChildren(); document.body.style.cssText = 'margin:0;background:#8a8f94;font:12px/1.25 sans-serif;display:grid;grid-template-columns:repeat(6,1fr);gap:4px'; const out = new Array(jobs.length); let next = 0;
      const boxes = jobs.map(j => { const b = document.createElement('div'), c = document.createElement('canvas'), p = document.createElement('p'); c.width = c.height = 208; p.style.cssText = 'margin:0;color:#fff;overflow:hidden;white-space:nowrap'; p.textContent = `${j.n} z${j.z}`; b.append(c, p); document.body.append(b); return [c, p]; });
      const one = async i => { const j = jobs[i], [c, p] = boxes[i], t0 = performance.now(), img = new Image(); img.crossOrigin = 'anonymous'; const how = await new Promise(done => { const late = setTimeout(() => { img.src = ''; done('no answer within 45 s'); }, 45000); img.onload = () => { clearTimeout(late); done('ok'); }; img.onerror = () => { clearTimeout(late); done('refused: an error, or other pages may not read it'); }; img.src = j.url; }), ms = Math.round(performance.now() - t0);
        if (how !== 'ok') { p.textContent += ' ✗'; out[i] = { how, ms }; return; } const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 0, 0, 208, 208); const d = x.getImageData(0, 0, 208, 208).data; let clear = 0, n = 0, s = 0, q = 0; for (let k = 0; k < d.length; k += 16) { if (d[k + 3] < 128) { clear++; continue; } const v = (d[k] + d[k + 1] + d[k + 2]) / 3; n++; s += v; q += v * v; } const all = d.length / 16, dev = n ? Math.sqrt(Math.max(0, q / n - (s / n) ** 2)) : 0; out[i] = { how, ms, size: `${img.naturalWidth}x${img.naturalHeight}`, clear: Math.round((100 * clear) / all), flat: dev < 2.5 }; p.textContent += ` ${ms} ms`; };
      await Promise.all(Array.from({ length: 6 }, async () => { while (next < jobs.length) await one(next++); })); return out; }, jobs);
    got.forEach((g, i) => say(`MAP ${jobs[i].n}, zoom ${jobs[i].z}: ${g.how}, ${g.ms} ms${g.size ? `, ${g.size}, ${g.clear} % clear${g.flat ? ', one colour' : ''}` : ''}`));
    const b = await page.screenshot({ type: 'jpeg', quality: 55, encoding: 'base64', fullPage: true }), n = Math.ceil(b.length / 7000); for (let i = 0; i < n; i++) say(`PIC sources ${i + 1}/${n} ${b.slice(i * 7000, i * 7000 + 7000)}`); await browser.close();
  }
}
