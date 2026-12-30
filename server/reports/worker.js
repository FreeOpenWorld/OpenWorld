/* Open World: where reports of faults arrive.

   Whoever finds something wrong can say so in the menu (Report a problem, js/report.js), without an account here or at GitHub. The page
   sends the report to this file: a Cloudflare Worker on the free plan, with one small database (D1). It looks the report over and keeps
   it until a job at GitHub fetches it and makes an issue of it (take.mjs beside this file, .github/workflows/reports.yml). The job says
   which issue became of it, so that its sender can see on the site how it goes on.

   POST /report          from the page: a report. The answer is its name, 22 letters drawn by lot that nobody can guess
   GET  /report/<name>   what became of it: { state, issue, why }. Nothing of what it says
   GET  /picture/<mark>  the picture that came with it, once its issue stands. The mark is worked out from the name, not the other way round
   GET  /waiting         for the job alone: what waits, and the issues that are still open
   POST /done            for the job alone: what became of which
   GET  /                whether the database is there, and how many wait

   There is no password and no key, neither here nor at GitHub. The job shows the pass that GitHub signs for each of its runs (OIDC). It
   says which repository, which workflow and which branch the run belongs to, and only that one is let in.

   What is kept: the report as it was sent, until ninety days after its issue was closed; one that was set aside, for thirty days and
   without its picture. No name and no address. So that nobody can flood it, reports are counted for each network, whose number is
   scrambled with a word that is drawn anew every day and forgotten the day after: 6 an hour and 15 a day from one network, 200 a day
   from everybody. Cloudflare's own logs are switched off for this Worker, because every line of them would carry the visitor's address.

   What it needs, set in Cloudflare's own page (README.md beside this file): DB, the D1 database, as a binding. Nothing else. */

const SITES = ['https://freeopenworld.github.io', 'https://ranaji10.github.io']; // the site, and the address where test builds run
const GITHUB = 'https://token.actions.githubusercontent.com', REPO = 'FreeOpenWorld/OpenWorld', JOB = REPO + '/.github/workflows/reports.yml@refs/heads/main', SELF = 'openworld-reports';
const HOUR = 6, DAILY = 15, ALL = 200, PICTURE = 420000, DAY = 86400000;
const enc = new TextEncoder(), dec = new TextDecoder();

const TABLES = ['CREATE TABLE IF NOT EXISTS reports (id TEXT PRIMARY KEY, mark TEXT, at INTEGER, state TEXT, issue INTEGER, why TEXT, body TEXT, pic BLOB, moved INTEGER)', 'CREATE INDEX IF NOT EXISTS reports_state ON reports (state, at)', 'CREATE INDEX IF NOT EXISTS reports_mark ON reports (mark)', 'CREATE INDEX IF NOT EXISTS reports_issue ON reports (issue)',
  'CREATE TABLE IF NOT EXISTS visits (who TEXT, at INTEGER)', 'CREATE INDEX IF NOT EXISTS visits_who ON visits (who, at)', 'CREATE TABLE IF NOT EXISTS words (day INTEGER PRIMARY KEY, word TEXT)'];
const made = new WeakSet(); let keys = { until: 0, asked: 0, list: [] };
const table = async env => { if (made.has(env.DB)) return; for (const q of TABLES) await env.DB.prepare(q).run(); made.add(env.DB); };

/* ---- a report, as it may look ---- */
const LINES = { version: 24, spot: 90, device: 160, screen: 60, on: 300, now: 200, lang: 24 }, LISTS = { steps: [16, 120], slips: [8, 260] };
/* what looks private is covered. The page has done it already (js/cover.js); whoever writes past the page is not to get around it */
export const cover = s => String(s).replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[an address]').replace(/\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){3,7}(?:[ ]?[A-Z0-9]{1,3})?\b/g, '[a number]').replace(/(?<![\w.])\d(?:[ -]?\d){12,18}(?!\w)/g, '[a number]').replace(/(?<![\w.,])(?:\+|00)\d[\d ()./-]{7,17}\d(?!\w)|(?<![\w.,-])\(?\d{3}\)?[ -]\d{3}[ -]\d{3,4}(?![\w-]|[.,]\d)/g, '[a number]').replace(/\b(?:sk|pk|rk|gh[pousr]|github_pat|xox[abp]|AIza|whsec)[-_A-Za-z0-9]{12,}/g, '[a key]').replace(/\beyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]{5,}/g, '[a key]');
const line = (v, most) => cover(String(v ?? '').replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]+/g, ' ').replace(/\s+/g, ' ').trim()).slice(0, most);
export function clean(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null; const o = { text: cover(String(raw.text ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]+/g, ' ').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim()).slice(0, 2000) };
  for (const k in LINES) { const v = line(raw[k], LINES[k]); if (v) o[k] = v; } for (const k in LISTS) if (Array.isArray(raw[k])) { const l = raw[k].slice(0, LISTS[k][0]).map(v => line(v, LISTS[k][1])).filter(Boolean); if (l.length) o[k] = l; }
  if (o.spot && !/^-?\d{1,2}(?:\.\d{1,7})?,-?\d{1,3}(?:\.\d{1,7})?(?:,-?\d{1,8}(?:\.\d+)?){0,3}$/.test(o.spot)) delete o.spot;
  return o.text.length > 2 ? o : null;
}
/* a small JPEG and nothing else: it begins and ends like one */
export function picture(url) { const m = /^data:image\/jpeg;base64,([A-Za-z0-9+/]+=*)$/.exec(typeof url === 'string' && url.length < PICTURE * 1.4 ? url : ''); if (!m) return null; let b; try { b = Uint8Array.from(atob(m[1]), c => c.charCodeAt(0)); } catch (e) { return null; } const n = b.length; return n > 400 && n <= PICTURE && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff && b[n - 2] === 0xff && b[n - 1] === 0xd9 ? b : null; }

/* ---- not too many of them ---- */
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), sha = async s => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
const letters = n => { const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'; let s = ''; while (s.length < n) for (const b of crypto.getRandomValues(new Uint8Array(n * 2))) if (b < 248 && s.length < n) s += A[b % 62]; return s; };
/* of an address of the newer kind the first half: the other half is drawn anew by the device as often as it likes */
export const network = ip => (String(ip).includes(':') ? String(ip).toLowerCase().split('::')[0].split(':').slice(0, 4).join(':') : String(ip));
async function many(env, ip, now) {
  const day = Math.floor(now / DAY); await env.DB.prepare('DELETE FROM words WHERE day < ?1').bind(day).run(); await env.DB.prepare('INSERT OR IGNORE INTO words (day, word) VALUES (?1, ?2)').bind(day, letters(40)).run();
  const word = (await env.DB.prepare('SELECT word FROM words WHERE day = ?1').bind(day).first()).word, who = (await sha(word + '|' + network(ip))).slice(0, 32); await env.DB.prepare('DELETE FROM visits WHERE at < ?1').bind(now - DAY).run();
  const c = await env.DB.prepare('SELECT COUNT(*) AS every, SUM(CASE WHEN who = ?1 THEN 1 ELSE 0 END) AS mine, SUM(CASE WHEN who = ?1 AND at > ?2 THEN 1 ELSE 0 END) AS lately FROM visits').bind(who, now - 3600000).first();
  if (c.every >= ALL || (c.mine || 0) >= DAILY || (c.lately || 0) >= HOUR) return true; await env.DB.prepare('INSERT INTO visits (who, at) VALUES (?1, ?2)').bind(who, now).run(); return false;
}

/* ---- the job at GitHub: the pass that GitHub signed for this very run ---- */
const part = s => { const b = atob(s.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, c => c.charCodeAt(0)); };
export async function job(token, now = Date.now(), get = fetch) {
  const p = String(token || '').split('.'); if (p.length !== 3 || token.length > 8000) return false; let h, c; try { h = JSON.parse(dec.decode(part(p[0]))); c = JSON.parse(dec.decode(part(p[1]))); } catch (e) { return false; }
  const t = now / 1000; if (h.alg !== 'RS256' || !h.kid || c.iss !== GITHUB || c.aud !== SELF || c.repository !== REPO || c.workflow_ref !== JOB || c.ref !== 'refs/heads/main' || !['schedule', 'workflow_dispatch'].includes(c.event_name) || !(c.exp > t) || !((c.nbf ?? c.iat) < t + 60)) return false;
  if (now > keys.until || !keys.list.some(k => k.kid === h.kid)) { if (now < keys.asked + 20000 && keys.list.length) return false; const r = await get(GITHUB + '/.well-known/jwks'); if (!r.ok) throw new Error('keys'); keys = { until: now + 3600000, asked: now, list: (await r.json()).keys || [] }; }
  const k = keys.list.find(x => x.kid === h.kid); if (!k) return false; const key = await crypto.subtle.importKey('jwk', { kty: k.kty, n: k.n, e: k.e, alg: 'RS256', ext: true }, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  let sig; try { sig = part(p[2]); } catch (e) { return false; } return crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, sig, enc.encode(p[0] + '.' + p[1]));
}

const answer = (o, status = 200, more = {}) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...more } });
const NAME = /^[A-Za-z0-9]{22}$/, MARK = /^[0-9a-f]{32}$/;
export default {
  async fetch(req, env) {
    const url = new URL(req.url), from = req.headers.get('Origin') || '', ours = SITES.includes(from), may = ours ? { 'Access-Control-Allow-Origin': from, Vary: 'Origin' } : { Vary: 'Origin' }, now = Date.now(), at = url.pathname;
    try {
      if (at === '/report' && req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...may, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
      if (at === '/report' && req.method === 'POST') {
        if (!ours) return answer({ error: 'not from here' }, 403, may); if (+(req.headers.get('Content-Length') || 0) > PICTURE * 1.5) return answer({ error: 'too long' }, 413, may); const text = await req.text(); if (text.length > PICTURE * 1.5) return answer({ error: 'too long' }, 413, may);
        let raw; try { raw = JSON.parse(text); } catch (e) { return answer({ error: 'not readable' }, 400, may); } const r = clean(raw); if (!r) return answer({ error: 'no words' }, 400, may);
        const id = letters(22); if (raw.website) return answer({ id, state: 'waiting' }, 200, may); /* a field nobody sees: whoever fills it in is a program, and is left in its belief */
        await table(env); if (await many(env, req.headers.get('CF-Connecting-IP') || '', now)) return answer({ error: 'too many' }, 429, may);
        await env.DB.prepare('INSERT INTO reports (id, mark, at, state, body, pic, moved) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?3)').bind(id, (await sha('mark|' + id)).slice(0, 32), now, 'waiting', JSON.stringify(from === SITES[0] ? r : { ...r, build: true }), picture(raw.pic)).run(); return answer({ id, state: 'waiting' }, 200, may);
      }
      const one = /^\/report\/([^/]+)$/.exec(at); if (one && req.method === 'GET') { if (!NAME.test(one[1])) return answer({ error: 'nothing here' }, 404, may); await table(env); const r = await env.DB.prepare('SELECT state, issue, why FROM reports WHERE id = ?1').bind(one[1]).first(); return r ? answer({ state: r.state, issue: r.issue || null, why: r.why || '' }, 200, may) : answer({ error: 'nothing here' }, 404, may); }
      const pic = /^\/picture\/([^/.]+)(?:\.jpg)?$/.exec(at); if (pic && req.method === 'GET') { if (!MARK.test(pic[1])) return answer({ error: 'nothing here' }, 404); await table(env); const r = await env.DB.prepare("SELECT pic FROM reports WHERE mark = ?1 AND state IN ('open', 'closed')").bind(pic[1]).first(); if (!r || !r.pic) return answer({ error: 'nothing here' }, 404);
        return new Response(new Uint8Array(r.pic), { headers: { 'Content-Type': 'image/jpeg', 'X-Content-Type-Options': 'nosniff', 'Content-Security-Policy': "default-src 'none'; sandbox", 'Content-Disposition': 'inline; filename="report.jpg"', 'Cache-Control': 'public, max-age=3600' } }); }
      if (at === '/waiting' || at === '/done') {
        if (req.method !== (at === '/done' ? 'POST' : 'GET')) return answer({ error: 'not that way' }, 405); if (!(await job((/^Bearer (.+)$/.exec(req.headers.get('Authorization') || '') || [])[1]))) return answer({ error: 'who are you' }, 401); await table(env);
        if (at === '/waiting') { /* the job comes by many times a day: it also sees to it that nothing is kept too long */
          await env.DB.prepare("DELETE FROM reports WHERE (state = 'closed' AND moved < ?1) OR (state = 'set aside' AND moved < ?2)").bind(now - 90 * DAY, now - 30 * DAY).run();
          await env.DB.prepare('DELETE FROM words WHERE day < ?1').bind(Math.floor(now / DAY)).run(); await env.DB.prepare('DELETE FROM visits WHERE at < ?1').bind(now - DAY).run();
          const l = (await env.DB.prepare("SELECT id, mark, at, body, pic IS NOT NULL AS pic FROM reports WHERE state = 'waiting' ORDER BY at LIMIT 20").all()).results, o = (await env.DB.prepare("SELECT issue, MAX(why) AS why FROM reports WHERE state = 'open' AND issue IS NOT NULL GROUP BY issue LIMIT 400").all()).results;
          return answer({ list: l.map(r => ({ ...JSON.parse(r.body), id: r.id, mark: r.mark, at: r.at, pic: !!r.pic })), open: o.map(r => r.issue), told: Object.fromEntries(o.map(r => [r.issue, r.why || ''])) }); }
        const b = await req.json(), num = v => Number.isInteger(v) && v > 0; let n = 0;
        /* on the free plan a Worker may put fifty questions to the database for each call: so the job brings twenty of each at most, and the rest with its next run */
        for (const d of (Array.isArray(b.done) ? b.done : []).slice(0, 20)) if (d && NAME.test(d.id) && ['open', 'set aside'].includes(d.state) && (d.state !== 'open' || num(d.issue))) { await env.DB.prepare("UPDATE reports SET state = ?2, issue = ?3, why = ?4, moved = ?5, pic = CASE WHEN ?2 = 'open' THEN pic END WHERE id = ?1 AND state = 'waiting'").bind(d.id, d.state, num(d.issue) ? d.issue : null, line(d.why, 40), now).run(); n++; }
        for (const s of (Array.isArray(b.states) ? b.states : []).slice(0, 20)) if (s && num(s.issue) && ['open', 'closed'].includes(s.state)) { await env.DB.prepare("UPDATE reports SET state = ?2, why = ?3, moved = ?4 WHERE issue = ?1 AND state IN ('open', 'closed') AND (state <> ?2 OR COALESCE(why, '') <> ?3)").bind(s.issue, s.state, line(s.why, 40), now).run(); n++; }
        return answer({ heard: n });
      }
      if (at === '/' && req.method === 'GET') { let store = false, waiting = null; try { await table(env); waiting = (await env.DB.prepare("SELECT COUNT(*) AS n FROM reports WHERE state = 'waiting'").first()).n; store = true; } catch (e) { /* no database yet */ } return answer({ what: 'Open World: reports of faults', store, waiting }); }
      return answer({ error: 'nothing here' }, 404, may);
    } catch (e) { console.error(String((e && e.stack) || e)); return answer({ error: 'not now' }, 500, may); }
  },
};
