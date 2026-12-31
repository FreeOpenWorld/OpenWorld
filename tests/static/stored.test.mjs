/* The files that stay on the device (sw.js): which page is shown, the one the line hands out or the one that lies here. The browser's side of it is played by a few lines below;
   what a browser does with it was looked at in Brave. */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import vm from 'node:vm';

const SITE = 'https://site.example/OpenWorld/', NIGHT = 'Thu, 31 Dec 2026 19:50:00 GMT', DAWN = 'Thu, 31 Dec 2026 18:00:00 GMT';
const answer = (says, last, status = 200) => ({ status, ok: status < 300, says, headers: { get: k => (k === 'last-modified' ? last || null : null) } });
const worker = ({ had, live, late = 0 }) => {
  const on = {}, self = { location: new URL(SITE + 'sw.js'), addEventListener: (k, f) => { on[k] = f; }, skipWaiting() {}, registration: {} }, asked = [];
  const c = { match: async u => (String(u) === SITE ? had : undefined), keys: async () => [], put: async () => {}, delete: async () => {} };
  vm.runInNewContext(fs.readFileSync(new URL('../../sw.js', import.meta.url), 'utf8'), { self, URL, Date, Promise, setTimeout: (f, ms) => setTimeout(f, ms / 100), caches: { open: async () => c }, fetch: async r => { asked.push(r); if (late) await new Promise(r => setTimeout(r, late)); if (live === null) throw new TypeError('no line'); return live; } });
  return { open: async (path = '', cache = 'default') => { let got; on.fetch({ request: { method: 'GET', mode: 'navigate', url: SITE + path, cache }, waitUntil() {}, respondWith: p => { got = p; } }); return got === undefined ? 'left alone' : (await got).says; }, asked };
};

describe('which page is shown', () => {
  test('the one the line hands out, as long as it is not older than the one that lies here', async () => { assert.equal(await worker({ had: answer('old', DAWN), live: answer('new', NIGHT) }).open(), 'new'); assert.equal(await worker({ had: answer('same', NIGHT), live: answer('live', NIGHT) }).open('?first'), 'live'); assert.equal(await worker({ live: answer('new', NIGHT) }).open(), 'new'); });
  test('the one that lies here, if GitHub still hands out the version before: somebody who pressed Load it got the old one once more on 31 December 2026', async () => { for (const at of ['', 'index.html', '?fresh=x']) assert.equal(await worker({ had: answer('new', NIGHT), live: answer('old', DAWN) }).open(at), 'new'); });
  test('and the one that lies here, if the line says nothing within three seconds, breaks off, or the server is ill', async () => { assert.equal(await worker({ had: answer('kept', DAWN), live: answer('new', NIGHT), late: 60 }).open(), 'kept'); assert.equal(await worker({ had: answer('kept', DAWN), live: null }).open(), 'kept'); assert.equal(await worker({ had: answer('kept', DAWN), live: answer('ill', NIGHT, 503) }).open(), 'kept'); });
  test('an answer that does not say when it was published is taken as it is, and other pages of the site are left alone', async () => { assert.equal(await worker({ had: answer('kept', NIGHT), live: answer('live') }).open(), 'live'); assert.equal(await worker({ had: answer('kept', NIGHT), live: answer('live', DAWN) }).open('privacy.html'), 'left alone'); assert.equal(await worker({ had: answer('kept', DAWN), live: answer('live', NIGHT) }).open('', 'force-cache'), 'kept'); });
});
