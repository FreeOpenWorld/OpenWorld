/* Open World: draws preview.jpg, the picture a shared link shows (1200 by 630).

   Apps cut that picture as they like: WhatsApp and others take a square out of the middle for a small preview, some
   shave the top and bottom, many round the corners. So everything that must be read stands inside the middle square,
   with room to spare: at most 520 wide and 540 high round the middle. Only the ground runs to the edges.

   The line in the picture says what this is. What one does here (Explore. Live. Simulate.) is said by the words beside it,
   og:description in index.html: the two are always seen together, so they must not say the same.

   Run by hand, only when the picture changes (Chrome and tests/node_modules are needed):  node brand/make-preview.mjs */
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..'), puppeteer = createRequire(path.join(ROOT, 'tests', 'package.json'))('puppeteer-core');
const data = (f, type) => `data:${type};base64,${fs.readFileSync(path.join(ROOT, f)).toString('base64')}`;
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: N; src: url(${data('fonts/openworld-name.woff2', 'font/woff2')}); }
@font-face { font-family: S; font-weight: 300 800; src: url(${data('fonts/sofiasans-latin.woff2', 'font/woff2')}); }
@font-face { font-family: X; font-weight: 300 800; src: url(${data('fonts/sofiasans-latin-ext.woff2', 'font/woff2')}); }
* { margin: 0; } body { width: 1200px; height: 630px; position: relative; overflow: hidden; background: #151311; color: #f4efe6; font-family: S, X, sans-serif; }
img { position: absolute; left: -48px; top: 0; width: 1296px; }
i { position: absolute; inset: 0; background: radial-gradient(ellipse 640px 460px at 50% 50%, rgba(21,19,17,.86) 0%, rgba(21,19,17,.78) 45%, rgba(21,19,17,.34) 80%, rgba(21,19,17,.16) 100%); }
main { position: absolute; left: 340px; width: 520px; top: 45px; height: 540px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
h1 { font: 400 186px/.92 N; letter-spacing: -.022em; white-space: nowrap; text-align: left; } h1 span { display: block; }
.line { font-size: 33px; line-height: 1.25; margin-top: 44px; font-weight: 500; }
.thanks { font-size: 14px; line-height: 1.4; margin-top: 34px; opacity: .85; }
</style><img src="${data('brand/preview-ground.jpg', 'image/jpeg')}"><i></i>
<main><h1><span>Open</span><span>World</span></h1><p class="line">The real Earth, from open data</p>
<p class="thanks">© OpenStreetMap contributors, OpenMapTiles, OpenFreeMap,<br>terrain © Mapterhorn, aerial photo © ČÚZK</p></main>`;
const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox'] }), p = await b.newPage();
await p.setViewport({ width: 1200, height: 630 }); await p.setContent(html, { waitUntil: 'load' }); await p.evaluate(() => document.fonts.ready);
const out = await p.evaluate(() => [...document.querySelectorAll('h1, .line, .thanks')].map(e => { const r = document.createRange(); r.selectNodeContents(e); const q = r.getBoundingClientRect(); return [q.left, q.top, q.right, q.bottom].map(Math.round); }));
for (const [l, t, r, bt] of out) if (l < 335 || r > 865 || t < 45 || bt > 585) throw new Error('something stands outside the safe middle: ' + [l, t, r, bt]);
await p.screenshot({ path: path.join(ROOT, 'preview.jpg'), type: 'jpeg', quality: 86 }); console.log(JSON.stringify(out)); await b.close();
