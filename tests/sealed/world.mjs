/* A sealed stand-in for the internet, for testing a local copy of Open World.

   Chrome is started with --host-resolver-rules="MAP * 127.0.0.1:<port>" and --no-proxy-server, so EVERY host name the
   page or its workers ask for arrives here, and nothing can reach a real server. Every request is logged.

   Stand-ins: the site itself (static files), Firebase's sign-in code (two tiny fake modules), Firestore's REST door
   (an in-memory store with a JavaScript reading of the intended permissions - a convenience for client flows, NOT
   evidence of what the real database enforces; that is what the emulator tests are for), OpenRouter, and canned
   answers for the base map services. Anything else gets a logged 404. */
import https from 'node:https';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { Store } from './fake-store.mjs';
import { houseTile } from '../tools/mvt.mjs';
import { pmtiles } from '../tools/pmtiles.mjs';
import { roomFiles } from '../tools/rooms.mjs';
import { demTile, flatTile } from '../tools/dem.mjs';
import { d1 } from '../tools/d1.mjs';
import reports from '../../server/reports/worker.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const SITE = 'openworld.test', PROJECT = 'demo-openworld', KEEPER = 'synthetic-keeper-uid';
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.json': 'application/json', '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.glb': 'model/gltf-binary' };

/* ---- typed Firestore values <-> plain ---- */
export const enc = v => (v === null || v === undefined ? { nullValue: null } : typeof v === 'boolean' ? { booleanValue: v } : typeof v === 'number' ? (Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v }) : typeof v === 'string' ? { stringValue: v } : Array.isArray(v) ? { arrayValue: { values: v.map(enc) } } : { mapValue: { fields: Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x)])) } });
export const dec = v => ('stringValue' in v ? v.stringValue : 'booleanValue' in v ? v.booleanValue : 'integerValue' in v ? +v.integerValue : 'doubleValue' in v ? v.doubleValue : 'arrayValue' in v ? (v.arrayValue.values || []).map(dec) : 'mapValue' in v ? Object.fromEntries(Object.entries(v.mapValue.fields || {}).map(([k, x]) => [k, dec(x)])) : null);
const plain = fields => dec({ mapValue: { fields } });

/* ---- a reading of firestore.rules in JavaScript, for the stand-in only ---- */
const CAP = 150; /* as in firestore.rules (proposed) and js/me.js */
const isStr = (v, max, min = 0) => typeof v === 'string' && v.length <= max && v.length >= min;
const soundWeave = (d, uid) => Object.keys(d).every(k => ['owner', 'by', 'kind', 'ref', 'name', 'public', 'link', 'home', 'items', 'at', 'cells'].includes(k)) && (!('cells' in d) || (Array.isArray(d.cells) && d.cells.length <= 300)) && (!('link' in d) || typeof d.link === 'boolean') && d.owner === uid && isStr(d.by, 40) && isStr(d.kind, 12) && isStr(d.ref, 600) && isStr(d.name, 60, 1) && typeof d.public === 'boolean' && d.home && typeof d.home === 'object' && !Array.isArray(d.home) && typeof d.at === 'number' && (!('items' in d) || (Array.isArray(d.items) && d.items.length <= 300));
function allowed(db, op, coll, id, uid, now, next) {
  const cur = db.get(coll + '/' + id), keeper = uid === KEEPER;
  if (coll === 'weaves') {
    const mine = !!uid && cur && cur.owner === uid;
    if (op === 'get') return !!cur && (cur.public === true || mine || cur.link === true); /* shown by its link: whoever has its name */
    if (op === 'create') return !!uid && soundWeave(next, uid);
    if (op === 'update') { if (mine && soundWeave(next, uid)) return true; const changed = [...new Set([...Object.keys(cur), ...Object.keys(next)])].filter(k => JSON.stringify(cur[k]) !== JSON.stringify(next[k])); return keeper && (cur.public === true || cur.link === true) && (!next.link || cur.link === true) && changed.every(k => ['public', 'link', 'items'].includes(k)) && (next.public === false || next.public === cur.public) && (next.items || []).length <= (cur.items || []).length; }
    if (op === 'delete') return mine;
  }
  if (coll === 'counts') return op === 'get' ? !!uid && uid === id : false; /* a count is only ever written in one step with a thing: see commit() */
  if (coll === 'words') {
    if (op === 'get') return !!cur && (cur.open === true || (!!uid && (cur.from === uid || cur.to === uid)));
    if (op === 'create') { const d = next; if (!uid || !Object.keys(d).every(k => ['weave', 'about', 'title', 'owner', 'to', 'from', 'by', 'text', 'open', 'at', 'lat', 'lon', 're'].includes(k))) return false;
      if (!Number.isInteger(d.at) || id !== uid + '_' + Math.floor(d.at / 15000) || Math.abs(d.at - now) >= 300000) return false;
      if (d.from !== uid || !isStr(d.to, 1e9) || d.to === d.from || !isStr(d.owner, 1e9) || !isStr(d.weave, 64, 1) || !isStr(d.about, 140, 1) || !isStr(d.title, 80) || !isStr(d.by, 40) || !isStr(d.text, 1000, 1) || typeof d.open !== 'boolean') return false;
      const thing = db.get('weaves/' + d.weave); if (!thing || thing.public !== true || thing.owner !== d.owner) return false;
      if (!('re' in d)) return d.to === d.owner; const first = db.get('words/' + d.re); return typeof d.re === 'string' && d.from === d.owner && !!first && first.to === uid && first.from === d.to; }
    if (op === 'delete') return !!uid && !!cur && (cur.from === uid || cur.owner === uid || (cur.to === uid && cur.open === false) || (keeper && cur.open === true));
    return false;
  }
  if (coll === 'reports') {
    if (op === 'create') { const r = next; return !!uid && Object.keys(r).every(k => ['weave', 'about', 'title', 'why', 'from', 'by', 'at', 'lat', 'lon'].includes(k)) && Number.isInteger(r.at) && id === uid + '_' + Math.floor(r.at / 60000) && Math.abs(r.at - now) < 300000 && r.from === uid && isStr(r.weave, 64) && isStr(r.about, 140) && isStr(r.title, 80) && isStr(r.by, 40) && isStr(r.why, 500, 1); }
    if (op === 'get' || op === 'delete') return keeper;
  }
  return false;
}
/* may this query be asked at all? (the real database refuses a list it cannot prove safe from the filters alone) */
const queryOk = (coll, filters, uid) => { const has = (f, v) => filters.some(([k, x, op]) => k === f && x === v && op !== 'IN'); return coll === 'weaves' ? has('public', true) || (!!uid && has('owner', uid)) : coll === 'words' ? has('open', true) || (!!uid && (has('to', uid) || has('from', uid))) : coll === 'reports' ? uid === KEEPER : false; };

export async function startWorld({ root, port = 8443 }) {
  /* the store for files (js/files.js): its own rules, read from the file they are published from, are run here as they stand */
  const newStore = () => new Store(JSON.parse(fs.readFileSync(path.join(root, 'store.rules.json'), 'utf8')), { keeper: KEEPER });
  const log = [], db = new Map(), state = { selling: false /* Plus on sale: the one word in js/config.js */, plus: new Map() /* who has it: uid => { plus, since, back } */, store: newStore(), storeDown: false, capped: true, countTime: new Map(), tick: 0, github: { branches: {}, elsewhere: [] }, fail: null, ai: { content: '{"form":"auto","where":null,"vis":null}', calls: [] }, station: null, feeds: new Map(), down: new Set(), photonReverse: null, photon: null /* q => features, where a test wants places of its own */, nearest: null /* (tags, lat, lon) => features: the nearest of a sort */, houses: [], osm: [] }; /* houses: { ring: [[lat, lon]], height }, as the map tiles bring them; osm: what OpenStreetMap says of their insides */
  const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS', 'Cache-Control': 'no-store' };
  const send = (res, code, body, type = 'application/json', extra = {}) => { const b = Buffer.isBuffer(body) ? body : Buffer.from(typeof body === 'string' ? body : JSON.stringify(body)); res.writeHead(code, { 'Content-Type': type, 'Content-Length': b.length, ...cors, ...extra }); res.end(b); };
  const PIXEL = Buffer.from('/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAAMCAgICAgMCAgIDAwMDBAYEBAQEBAgGBgUGCQgKCgkICQkKDA8MCgsOCwkJDRENDg8QEBEQCgwSExIQEw8QEBD/yQALCAABAAEBAREA/8wABgAQEAX/2gAIAQEAAD8A0s8g/9k=', 'base64');

  const firestore = (req, res, u, body, uid) => {
    const m = /^\/v1\/projects\/([^/]+)\/databases\/\(default\)\/documents(.*)$/.exec(decodeURIComponent(u.pathname)); if (!m) return send(res, 404, { error: 'no such path' });
    if (state.fail && state.fail({ method: req.method, rest: m[2], uid, body })) return send(res, 503, { error: { code: 503, status: 'UNAVAILABLE' } });
    const now = Date.now(), name = (coll, id) => `projects/${m[1]}/databases/(default)/documents/${coll}/${id}`;
    if (m[2] === ':runQuery') { const q = body.structuredQuery, coll = q.from[0].collectionId, w = q.where, fl = !w ? [] : (w.compositeFilter ? w.compositeFilter.filters : [w]).map(f => [f.fieldFilter.field.fieldPath, dec(f.fieldFilter.value), f.fieldFilter.op]), start = q.startAt ? q.startAt.values[0] : {}, from = start.referenceValue ? start.referenceValue.split('/').pop() : '', older = start.integerValue !== undefined && q.startAt.before === false ? +start.integerValue : null; if (fl.some(([, v, op]) => (op === 'IN' || op === 'ARRAY_CONTAINS_ANY') && (!Array.isArray(v) || !v.length || v.length > 30))) return send(res, 400, { error: { code: 400, status: 'INVALID_ARGUMENT' } }); if (state.noIn && fl.some(f => f[2] === 'IN')) return send(res, 400, { error: { code: 400, status: 'FAILED_PRECONDITION' } }); /* a database that wants an index first */ const newest = (q.orderBy || []).some(o => o.field.fieldPath === 'at' && o.direction === 'DESCENDING'); if (newest && state.noIndex) return send(res, 400, { error: { code: 400, status: 'FAILED_PRECONDITION' } });
      if (!queryOk(coll, fl, uid)) return send(res, 403, { error: { code: 403, status: 'PERMISSION_DENIED' } });
      const out = []; for (const [k, d] of [...db].sort((a, b) => (newest && (b[1].at || 0) - (a[1].at || 0)) || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))) { /* where no order is named it is that of the names, as in the real one */ if (older !== null && !(d.at < older)) continue; const [c, id] = [k.slice(0, k.indexOf('/')), k.slice(k.indexOf('/') + 1)]; if (c !== coll || (from && id < from) || !fl.every(([f, v, op]) => (op === 'IN' ? v.includes(d[f]) : op === 'ARRAY_CONTAINS_ANY' ? Array.isArray(d[f]) && d[f].some(x => v.includes(x)) : d[f] === v))) continue; const only = q.select && q.select.fields.map(f => f.fieldPath), all = enc(d).mapValue.fields; out.push({ document: { name: name(c, id), fields: only ? Object.fromEntries(Object.entries(all).filter(([k]) => only.includes(k))) : all } }); if (out.length >= (q.limit || 1e9)) break; }
      return send(res, 200, out.length ? out : [{ readTime: new Date().toISOString() }]); }
    /* how many there are (js/me.js, many): counted, and none is told */
    if (m[2] === ':runAggregationQuery') { const a = body.structuredAggregationQuery, q = a.structuredQuery, most = +(a.aggregations[0].count || {}).upTo || 1e9, w = q.where, fl = !w ? [] : (w.compositeFilter ? w.compositeFilter.filters : [w]).map(f => [f.fieldFilter.field.fieldPath, dec(f.fieldFilter.value), f.fieldFilter.op]), coll = q.from[0].collectionId; if (state.noCount) return send(res, 400, { error: { code: 400, status: 'FAILED_PRECONDITION' } }); if (!queryOk(coll, fl, uid)) return send(res, 403, { error: { code: 403, status: 'PERMISSION_DENIED' } }); let n = 0; for (const [k, d] of db) if (k.startsWith(coll + '/') && n < most && fl.every(([f, v, op]) => (op === 'IN' ? v.includes(d[f]) : d[f] === v))) n++; return send(res, 200, [{ result: { aggregateFields: { [a.aggregations[0].alias]: { integerValue: String(n) } } }, readTime: new Date().toISOString() }]); }
    /* one step for a thing and its count (js/me.js): a thing appears with the count one higher, or goes with it one lower.
       Both happen or neither. Anything else sent this way is refused. */
    if (m[2] === ':commit') { const no = (c, st) => send(res, c, { error: { code: c, status: st } }), ws = body.writes || [], idOf = n => { const q = /\/documents\/([^/]+)\/(.+)$/.exec(n || ''); return q ? [q[1], q[2]] : ['', '']; };
      if (!state.capped || !uid || ws.length !== 2) return no(403, 'PERMISSION_DENIED');
      const w = ws.find(x => idOf(x.delete || (x.update && x.update.name))[0] === 'weaves'), c = ws.find(x => x.update && idOf(x.update.name)[0] === 'counts'); if (!w || !c) return no(403, 'PERMISSION_DENIED');
      const [, wid] = idOf(w.delete || w.update.name), [, cid] = idOf(c.update.name), was = db.get('counts/' + uid), cnt = plain(c.update.fields || {}), thing = db.get('weaves/' + wid), pre = c.currentDocument || {};
      if (('exists' in pre && pre.exists !== !!was) || ('updateTime' in pre && (!was || pre.updateTime !== state.countTime.get(uid)))) return 'exists' in pre ? no(409, 'ALREADY_EXISTS') : no(400, 'FAILED_PRECONDITION');
      if (cid !== uid || cnt.last !== wid || !Number.isInteger(cnt.n) || cnt.n < 0 || cnt.n > CAP || Object.keys(cnt).some(k => !['n', 'last'].includes(k)) || wid === uid + '-self') return no(403, 'PERMISSION_DENIED');
      if (w.update) { if (thing) return no(409, 'ALREADY_EXISTS'); const next = plain(w.update.fields || {}); if (cnt.n !== ((was || {}).n || 0) + 1 || !allowed(db, 'create', 'weaves', wid, uid, now, next)) return no(403, 'PERMISSION_DENIED'); db.set('weaves/' + wid, next); }
      else { if (!thing) return no(404, 'NOT_FOUND'); if (cnt.n !== ((was || {}).n || 0) - 1 || !allowed(db, 'delete', 'weaves', wid, uid, now)) return no(403, 'PERMISSION_DENIED'); db.delete('weaves/' + wid); }
      db.set('counts/' + uid, cnt); const t = new Date(now).toISOString().replace('Z', String(++state.tick).padStart(3, '0') + 'Z'); state.countTime.set(uid, t); return send(res, 200, { writeResults: [{ updateTime: t }, { updateTime: t }], commitTime: t }); }
    const p = /^\/([^/]+)\/(.+)$/.exec(m[2]); if (!p) return send(res, 400, { error: 'bad path' }); const [, coll, id] = p, key = coll + '/' + id, cur = db.get(key);
    if (coll === 'counts' && !state.capped) return send(res, 403, { error: { code: 403, status: 'PERMISSION_DENIED' } }); /* rules from before the cap know no counts */
    if (req.method === 'GET') { if (!allowed(db, 'get', coll, id, uid, now)) return send(res, cur ? 403 : 403, { error: { code: 403, status: 'PERMISSION_DENIED' } }); if (!cur) return send(res, 404, { error: { code: 404, status: 'NOT_FOUND' } }); return send(res, 200, { name: name(coll, id), fields: enc(cur).mapValue.fields, ...(coll === 'counts' ? { updateTime: state.countTime.get(id) } : {}) }); }
    const self = coll === 'weaves' && !!uid && id === uid + '-self', tally = () => ((db.get('counts/' + uid) || {}).n || 0), no = () => send(res, 403, { error: { code: 403, status: 'PERMISSION_DENIED' } });
    if (req.method === 'DELETE') { if (coll === 'counts') { if (!cur || uid !== id || cur.n !== 0) return cur ? no() : send(res, 200, {}); db.delete(key); return send(res, 200, {}); } if (!cur) return send(res, 200, {}); if (!allowed(db, 'delete', coll, id, uid, now)) return no(); if (state.capped && coll === 'weaves' && !self && tally() > 0) return no(); /* a counted thing leaves together with its count */ db.delete(key); return send(res, 200, {}); }
    if (req.method === 'PATCH') { const must = u.searchParams.get('currentDocument.exists'), mask = u.searchParams.getAll('updateMask.fieldPaths'), sent = plain(body.fields || {});
      if (must === 'false' && cur) return send(res, 409, { error: { code: 409, status: 'ALREADY_EXISTS' } }); if (must === 'true' && !cur) return send(res, 404, { error: { code: 404, status: 'NOT_FOUND' } });
      const next = mask.length && cur ? { ...cur, ...Object.fromEntries(mask.map(k => [k, sent[k]])) } : sent;
      if (!allowed(db, cur ? 'update' : 'create', coll, id, uid, now, next)) return send(res, 403, { error: { code: 403, status: 'PERMISSION_DENIED' } }); if (state.capped && coll === 'weaves' && !cur && !self) return no(); /* a new thing is made together with its count */ db.set(key, next); return send(res, 200, { name: name(coll, id), fields: enc(next).mapValue.fields }); }
    return send(res, 405, {});
  };

  const server = https.createServer({ key: fs.readFileSync(path.join(HERE, 'key.pem')), cert: fs.readFileSync(path.join(HERE, 'cert.pem')) }, (req, res) => {
    const chunks = []; req.on('data', c => chunks.push(c)); req.on('end', () => {
      const raw = Buffer.concat(chunks), host = (req.headers.host || '').replace(/:\d+$/, ''), u = new URL(req.url, 'https://' + host), auth = req.headers.authorization || '';
      let body = null; try { body = raw.length ? JSON.parse(raw.toString('utf8')) : null; } catch (e) { body = null; }
      const uid = /^Bearer fake\.(.+)$/.test(auth) ? auth.slice(12) : null;
      const entry = { t: Date.now(), method: req.method, host, path: u.pathname, query: u.search, origin: req.headers.origin || '', referer: req.headers.referer || '', auth: auth ? (uid ? 'synthetic:' + uid : 'bearer') : '', bytes: raw.length, sha: raw.length ? crypto.createHash('sha256').update(raw).digest('hex').slice(0, 16) : '', body: raw.length && raw.length < 4000 ? raw.toString('utf8') : raw.length ? '(' + raw.length + ' bytes)' : '', mocked: true };
      if (req.method !== 'OPTIONS') log.push(entry);
      if (req.method === 'OPTIONS') return send(res, 204, '');
      if (state.down.has(host)) { entry.mocked = 'down'; return send(res, 503, 'down', 'text/plain'); }
      /* a line that breaks off: the answer begins and never ends (state.stall), or there is none at all (state.cut) */
      if (state.stall && state.stall(entry)) { entry.mocked = 'stalled'; res.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Access-Control-Allow-Origin': '*', 'Content-Length': '5000' }); return void res.write(Buffer.alloc(100)); }
      if (state.cut && state.cut(entry)) { entry.mocked = 'cut'; return void req.socket.destroy(); }
      /* an answer that comes late: state.late(entry) says by how many milliseconds */ const late = state.late ? state.late(entry) : 0; if (late) { const head = res.writeHead.bind(res), end = res.end.bind(res); let h = null; res.writeHead = (...a) => { h = a; return res; }; res.end = (...a) => { setTimeout(() => { if (h) head(...h); end(...a); }, late); return res; }; }
      if (host === SITE && state.version && (u.pathname === '/' || u.pathname === '/index.html' || u.pathname === '/sw.js')) return send(res, 200, fs.readFileSync(path.join(root, u.pathname === '/sw.js' ? 'sw.js' : 'index.html'), 'utf8').replace(/(\?v=|const V = ')[\w-]+/g, '$1' + state.version), MIME[u.pathname === '/sw.js' ? '.js' : '.html']); /* the next version of the page */
      if (host === SITE && state.selling && u.pathname === '/js/config.js') return send(res, 200, fs.readFileSync(path.join(root, 'js/config.js'), 'utf8').replace('selling: false', 'selling: true'), MIME['.js']);
      /* the small server that knows who has Plus. What the real one does is in tests/static/plus.test.mjs */
      if (host === 'openworld-plus.ranaji10.workers.dev') { if (!/^\/(?:plus|back)$/.test(u.pathname) || !uid) return send(res, uid ? 404 : 401, { error: 'no' }); const s = state.plus.get(uid) || { plus: false, since: null, until: null, ending: false, back: null }; if (u.pathname === '/back') { if (req.method === 'POST') { const j = body || {}; if (!s.plus) return send(res, 404, { error: 'nothing bought' }); Object.assign(s, { back: Date.now(), form: j }); return send(res, 200, { back: s.back, bought: s.since, name: j.name, mail: j.mail }); } return uid === KEEPER ? send(res, 200, { open: [...state.plus.values()].filter(x => x.back).map(x => ({ payment: 'pi_made_up', name: x.form.name, mail: x.form.mail, at: x.back })) }) : send(res, 403, { error: 'for the keeper' }); } if (req.method === 'DELETE') { state.plus.delete(uid); return send(res, 200, { gone: true }); } const { form, ...told } = s; return send(res, 200, told); }
      /* the small server that takes reports of faults: the real one (server/reports/worker.js), with its database in memory (state.reports.DB) */
      if (host === 'openworld-reports.ranaji10.workers.dev') { if (!d1) return send(res, 503, { error: 'this Node has no SQLite' }); state.reports ||= { DB: d1() }; return void reports.fetch(new Request(`https://${host}${u.pathname}`, { method: req.method, headers: { Origin: 'https://freeopenworld.github.io', 'CF-Connecting-IP': '203.0.113.1' }, ...(raw.length ? { body: raw } : {}) }), state.reports).then(async r => send(res, r.status, Buffer.from(await r.arrayBuffer()), r.headers.get('Content-Type'))); }
      if (host === SITE) { let f = decodeURIComponent(u.pathname); if (f.endsWith('/')) f += 'index.html'; const file = path.join(root, f); if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return send(res, 404, 'not found', 'text/plain'); return send(res, 200, fs.readFileSync(file), MIME[path.extname(file)] || 'application/octet-stream'); }
      if (host === 'www.gstatic.com' && /firebase-(app|auth)\.js$/.test(u.pathname)) return void setTimeout(send, state.lateAuth || 0 /* Google's part is slow to come */, res, 200, fs.readFileSync(path.join(HERE, u.pathname.endsWith('app.js') ? 'fake-firebase-app.js' : 'fake-firebase-auth.js')), 'text/javascript');
      if (host === 'firestore.googleapis.com') return firestore(req, res, u, body, uid);
      /* Google's window to choose out of a Drive: whoever opens it has chosen already (state.drive.ids) and is sent back with a pass, or without one (state.drive.no). Only that pass opens the files, and only those chosen */
      if (host === 'accounts.google.com' && u.pathname === '/o/oauth2/v2/auth') { const d = state.drive || { ids: [] }, q = u.searchParams; (d.asked ||= []).push(Object.fromEntries(q)); const back = new URLSearchParams(d.no ? { error: d.no, state: q.get('state') } : { access_token: 'pass-for-tests', token_type: 'Bearer', expires_in: '3599', scope: q.get('scope'), picked_file_ids: d.ids.join(','), state: d.other || q.get('state') }); res.writeHead(302, { Location: q.get('redirect_uri') + '#' + back }); return void res.end(); }
      if (host === 'www.googleapis.com' && u.pathname.startsWith('/drive/v3/files')) { const id = decodeURIComponent(u.pathname.slice(16)), d = state.drive || { ids: [], files: {} }, f = (d.files || {})[id.replace(/\/export$/, '')], open = f && (f.open || (auth === 'Bearer pass-for-tests' && d.ids.includes(id.replace(/\/export$/, '')))); if (!id) return send(res, 200, { files: d.listed || [] }); if (!open) return send(res, 404, { error: { code: 404 } }); return u.searchParams.get('alt') === 'media' || /\/export$/.test(id) ? send(res, 200, f.body, f.mimeType) : send(res, 200, { id, name: f.name, mimeType: f.mimeType, size: String((f.body || '').length), modifiedTime: '2026-12-30T10:00:00.000Z' }); }
      if (host === 'demo-openworld-default-rtdb.europe-west1.firebasedatabase.app') { if (state.storeDown) return send(res, 503, { error: 'down' }); const t = u.searchParams.get('auth') || '', who = t.startsWith('fake.') ? t.slice(5) : null, p = decodeURIComponent(u.pathname).replace(/\.json$/, '').split('/').filter(Boolean), r = req.method === 'GET' ? state.store.read(p, who) : req.method === 'PATCH' ? state.store.patch(p, body || {}, who) : { code: 405, body: {} }; if (r.code !== 200) entry.why = r.at || ''; return r.code === 200 && u.searchParams.get('print') === 'silent' ? send(res, 204, '') : send(res, r.code, JSON.stringify(r.body)); /* a lone string comes in its quotes, as from the real one */ }
      if (host === 'openrouter.ai') { if (u.pathname === '/api/v1/auth/keys') return send(res, 200, { key: 'sk-or-synthetic-key-for-tests' }); if (u.pathname === '/api/v1/chat/completions') { state.ai.calls.push({ auth, body }); /* notes: what it says stays of a talk, where a test wants that apart from its answers (js/mind.js) */ return send(res, 200, { choices: [{ message: { content: state.ai.notes !== undefined && /^An avatar named /.test((((body || {}).messages || [])[0] || {}).content || '') ? state.ai.notes : state.ai.content } }] }); } if (u.pathname === '/auth') return send(res, 200, '<!doctype html><title>OpenRouter stand-in</title>ok', 'text/html'); }
      if (host === 'tiles.openfreemap.org') return u.pathname === '/planet' ? send(res, 200, { tiles: ['https://tiles.openfreemap.org/planet/synthetic/{z}/{x}/{y}.pbf'], minzoom: 0, maxzoom: 14 }) : send(res, 200, (m => (m && (state.houses.length || (state.land || []).length) ? houseTile(state.houses, +m[1], +m[2], +m[3], state.land) : Buffer.alloc(0)))(/synthetic\/(\d+)\/(\d+)\/(\d+)\.pbf$/.exec(u.pathname)), 'application/x-protobuf');
      /* the heights of the land, where a test gives it any: state.dem(lat, lon) in metres */
      if (state.dem && host === 's3.amazonaws.com') { const m = /terrarium\/(\d+)\/(\d+)\/(\d+)\.png$/.exec(u.pathname); if (m) return send(res, 200, demTile(state.dem, +m[1], +m[2], +m[3]), 'image/png'); }
      /* map services that answer with one flat colour, after a while: state.pictures = { host: [milliseconds, [red, green, blue], with a hole in it?] } */
      if (state.pictures && state.pictures[host]) { const [ms, tone, hole] = state.pictures[host]; return void setTimeout(() => { state.shown = (state.shown || 0) + 1; send(res, 200, flatTile(tone, 64, !!hole), 'image/png'); }, ms); }
      if (host === 'nominatim.openstreetmap.org' && u.pathname === '/reverse') return send(res, 200, { name: 'Testville Square', address: { road: 'Lamp Street', suburb: 'Testville', city: 'Testville', state: 'Test Region', country: 'Testland', country_code: 'xx' } });
      if (host === 'nominatim.openstreetmap.org') return send(res, 200, (state.photon ? state.photon(u.searchParams.get('q') || '') : []).map(({ geometry: g, properties: p }) => ({ lat: String(g.coordinates[1]), lon: String(g.coordinates[0]), name: p.name, category: p.osm_key, type: p.osm_value, addresstype: p.type === 'city' ? 'city' : p.osm_key, address: { ...(p.city ? { city: p.city } : {}), country: p.country, country_code: 'xx' }, ...(p.extent ? { boundingbox: [p.extent[3], p.extent[1], p.extent[0], p.extent[2]].map(String) } : {}) })));
      if (host === 'photon.komoot.io') return u.pathname === '/reverse' && u.searchParams.has('osm_tag') ? send(res, 200, { features: state.nearest ? state.nearest(u.searchParams.getAll('osm_tag'), +u.searchParams.get('lat'), +u.searchParams.get('lon')) : [] }) : u.pathname === '/reverse' ? send(res, 200, state.photonReverse || { features: [{ properties: { countrycode: 'XX', country: 'Testland', state: 'Test Region', city: 'Testville', name: 'Testville', type: 'city' } }] }) : state.photon ? send(res, 200, { features: state.photon(u.searchParams.get('q') || '') }) : send(res, 200, { features: [{ geometry: { coordinates: [23.4567, 12.3456] }, properties: { name: 'Testville', osm_value: 'town', country: 'Testland', extent: [23.4, 12.4, 23.5, 12.3] } }] });
      if (host === 'get.geojs.io') return send(res, 200, { latitude: '12.3000', longitude: '23.4000', city: 'Testville' });
      if (host === 'api.bigdatacloud.net') return send(res, 200, { latitude: 12.3, longitude: 23.4, city: 'Testville' });
      /* the weather of the days gone by (js/diary.js): one after the other sunny, wet, white and grey */
      if (host === 'api.open-meteo.com' && u.searchParams.has('daily')) { const D = Math.floor(Date.now() / 864e5), days = Array.from({ length: 93 }, (_, i) => D - 92 + i), by = l => days.map(d => l[d % 4]); return send(res, 200, { daily: { time: days.map(d => new Date(d * 864e5).toISOString().slice(0, 10)), weather_code: by([0, 63, 73, 3]), temperature_2m_max: by([21, 12, -1, 8]), temperature_2m_min: by([9, 7, -6, 4]), precipitation_sum: by([0, 11, 4, 0]), snowfall_sum: by([0, 0, 5, 0]), wind_speed_10m_max: by([9, 14, 11, 8]), sunshine_duration: by([36000, 0, 0, 900]), daylight_duration: days.map(() => 40000) } }); }
      if (host === 'api.open-meteo.com') return send(res, 200, { current: { temperature_2m: 21, precipitation: 0, snowfall: 0, weather_code: 1, cloud_cover: 20, wind_speed_10m: 2, wind_direction_10m: 200, visibility: 20000, snow_depth: 0 }, timezone: 'Africa/Ndjamena', utc_offset_seconds: 3600 });
      /* what is mapped inside houses (github.com/FreeOpenWorld/rooms), made from state.osm */
      if (host === 'freeopenworld.github.io' && u.pathname.startsWith('/rooms/')) { const f = roomFiles(state.osm || [])[u.pathname.slice(7)]; return f ? send(res, 200, f) : send(res, 404, 'not found', 'text/plain'); }
      /* the houses of the Overture Maps Foundation, made from state.overture; read in pieces */
      if (host === 'stac.overturemaps.org') return send(res, 200, { latest: '2026-12-16.0' });
      if (/^overturemaps-/.test(host)) { const file = pmtiles(state.overture || []), r = /^bytes=(\d+)-(\d+)$/.exec(req.headers.range || ''); if (!r) return send(res, 200, file, 'application/octet-stream'); res.setHeader('Content-Range', `bytes ${r[1]}-${Math.min(+r[2], file.length - 1)}/${file.length}`); return send(res, 206, file.subarray(+r[1], +r[2] + 1), 'application/octet-stream'); }
      if (/overpass/.test(host)) return /out:csv/.test(decodeURIComponent(u.search)) ? send(res, 200, '', 'text/csv') : send(res, 200, { elements: /indoor/.test(decodeURIComponent(u.search)) ? state.osm : [] });
      if (host === 'qlever.dev' || host === 'query.wikidata.org') return send(res, 200, { results: { bindings: [] } });
      /* the address test builds run at since 27 December 2026: a page that holds nothing but the loader (js/dev.js) */
      if (host === 'ranaji10.github.io' && u.pathname === '/openworld-test/') return send(res, 200, '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="referrer" content="no-referrer"><title>Open World, test build</title></head><body><p id="say">Fetching the test build</p><script src="dev.js"></script></body></html>', 'text/html; charset=utf-8');
      if (host === 'ranaji10.github.io' && u.pathname === '/openworld-test/dev.js') return send(res, 200, fs.readFileSync(path.join(root, 'js/dev.js')), 'text/javascript; charset=utf-8');
      if (host === 'ranaji10.github.io') return send(res, 200, /wingbeats/.test(u.pathname) ? { wingbeats: [] } : /veiled/.test(u.pathname) ? { ids: {} } : []);
      if (host === 'de1.api.radio-browser.info') return send(res, 200, state.station ? [state.station] : []);
      /* GitHub's answers about branches and commits, and jsDelivr's copy of one commit, for the test-build loader (dev.html) */
      if (host === 'api.github.com') { const m = /^\/repos\/FreeOpenWorld\/OpenWorld\/(branches|commits)\/(.+)$/.exec(decodeURIComponent(u.pathname)); if (!m) return send(res, 404, { message: 'Not Found' }); const g = state.github; if (m[1] === 'branches') return g.branches[m[2]] ? send(res, 200, { name: m[2], commit: { sha: g.branches[m[2]] } }) : send(res, 404, { message: 'Branch not found' }); const w = /^([0-9a-f]+)\/branches-where-head$/.exec(m[2]); if (w) return send(res, 200, Object.entries(g.branches).filter(([, sha]) => sha === w[1]).map(([name]) => ({ name }))); const full = [...Object.values(g.branches), ...g.elsewhere].find(sha => sha.startsWith(m[2])); return full ? send(res, 200, { sha: full }) : send(res, 404, { message: 'No commit found' }); }
      if (host === 'cdn.jsdelivr.net') { const m = /^\/gh\/FreeOpenWorld\/OpenWorld@([0-9a-f]{40})\/(.*)$/.exec(decodeURIComponent(u.pathname)); if (!m || !Object.values(state.github.branches).includes(m[1])) { entry.mocked = 'refused'; return send(res, 404, 'Couldn\'t find the requested file.', 'text/plain'); } const file = path.join(root, m[2]); if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return send(res, 404, 'not found', 'text/plain'); return send(res, 200, fs.readFileSync(file), m[2].endsWith('.html') ? 'text/plain; charset=utf-8' : MIME[path.extname(file)] || 'application/octet-stream'); }
      if (state.feeds.has(host + u.pathname)) { const f = state.feeds.get(host + u.pathname); return send(res, f.code || 200, f.body, f.type || 'application/json'); }
      if (/\.(jpe?g|png|webp)$/i.test(u.pathname) && host === 'gibs.earthdata.nasa.gov') return send(res, 200, PIXEL, 'image/jpeg');
      entry.mocked = false; send(res, 404, 'not mocked', 'text/plain');
    });
  });
  await new Promise(r => server.listen(port, '127.0.0.1', r));
  return { log, db, state, port, clean: () => { state.store = newStore(); state.storeDown = false; state.selling = false; state.plus.clear(); }, close: () => new Promise(r => server.close(r)), since: t => log.filter(e => e.t >= t) };
}
