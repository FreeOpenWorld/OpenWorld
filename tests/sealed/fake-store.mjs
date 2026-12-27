/* A stand-in for the store of files (a Firebase Realtime Database), for the sealed tests and for trying its rules by hand.

   It keeps its data in memory and speaks as much of the REST door as js/files.js uses: GET of a path, PATCH of several
   paths in one step, server values (the time, and adding to a number). What may be read and written is not described here a
   second time: the rules themselves are read (store.rules.json) and their conditions, which are written in a language that
   JavaScript understands almost word for word, are run as they stand. "Almost" is why this is a convenience and no proof:
   the proof is tests/rules/store.test.mjs, against Google's own emulator. */
import vm from 'node:vm';

const get = (o, path) => path.reduce((v, k) => (v !== null && typeof v === 'object' && k in v ? v[k] : null), o), clone = o => JSON.parse(JSON.stringify(o));
const set = (o, path, v) => { let n = o; for (const k of path.slice(0, -1)) { if (n[k] === null || typeof n[k] !== 'object') n[k] = {}; n = n[k]; } const k = path[path.length - 1]; if (v === null || v === undefined) delete n[k]; else n[k] = v; };
/* a Realtime Database keeps no empty things: what has no children is not there */
const prune = o => { if (o && typeof o === 'object') { for (const k of Object.keys(o)) { o[k] = prune(o[k]); if (o[k] === null || o[k] === undefined) delete o[k]; } return Object.keys(o).length ? o : null; } return o; };
class Snap {
  constructor(tree, path) { this.tree = tree; this.path = path; } get node() { return this.path.length ? get(this.tree, this.path) : this.tree; }
  val() { const n = this.node; return n === undefined ? null : n; } exists() { return this.val() !== null; } child(p) { return new Snap(this.tree, this.path.concat(String(p).split('/').filter(Boolean))); } parent() { if (!this.path.length) throw new Error('at the top'); return new Snap(this.tree, this.path.slice(0, -1)); }
  isString() { return typeof this.val() === 'string'; } isNumber() { return typeof this.val() === 'number'; } isBoolean() { return typeof this.val() === 'boolean'; } hasChild(p) { return this.child(p).exists(); } hasChildren(l) { const n = this.val(); return l ? l.every(k => this.hasChild(k)) : !!n && typeof n === 'object'; }
}
export class Store {
  constructor(rules, { now = () => Date.now(), keeper } = {}) { this.data = {}; this.now = now; this.cache = new Map(); this.rules = JSON.parse(keeper ? JSON.stringify(rules.rules || rules).replaceAll('KbhGDa094jXLdFYQrUQIi7piZnD3', keeper) : JSON.stringify(rules.rules || rules)); this.world = vm.createContext({}); vm.runInContext('String.prototype.matches = function (re) { return re.test(this); };', this.world); }
  run(rule, env) { if (typeof rule === 'boolean') return rule; let f = this.cache.get(rule); const names = ['auth', 'now', 'root', 'data', 'newData'], vars = Object.keys(env.vars); if (!f) { f = vm.runInContext(`(function (${[...names, '$v'].join(', ')}) { with ($v) { return (${rule}); } })`, this.world); this.cache.set(rule, f); } try { return f(env.auth, env.now, env.root, env.data, env.newData, env.vars) === true; } catch (e) { return false; } finally { void vars; } }
  /* the rules that lie on the way to a path, each with what its $names stand for there */
  chain(path) { const out = [{ node: this.rules, vars: {}, path: [] }]; let node = this.rules, vars = {}; path.forEach((k, i) => { if (!node) return; let next = Object.prototype.hasOwnProperty.call(node, k) && !k.startsWith('.') && !k.startsWith('$') ? node[k] : null; if (!next) { const v = Object.keys(node).find(q => q.startsWith('$')); if (v) { next = node[v]; vars = { ...vars, [v]: k }; } } node = next; if (node) out.push({ node, vars, path: path.slice(0, i + 1) }); }); return out; }
  may(kind, path, auth, before, after, t) { return this.chain(path).some(({ node, vars, path: p }) => node && typeof node === 'object' && kind in node && this.run(node[kind], { auth, now: t, vars, root: new Snap(before, []), data: new Snap(before, p), newData: new Snap(after, p) })); }
  sound(path, auth, before, after, t) { /* .validate: of everything on the way to a path, and of everything below it that is there afterwards */
    const ok = ({ node, vars, path: p }) => { if (!node || typeof node !== 'object' || !('.validate' in node) || get(after, p) === null) return true; return this.run(node['.validate'], { auth, now: t, vars, root: new Snap(before, []), data: new Snap(before, p), newData: new Snap(after, p) }); };
    if (!this.chain(path).every(ok)) return false; const down = p => { const v = p.length ? get(after, p) : after; if (v === null || typeof v !== 'object') return true; return Object.keys(v).every(k => { const q = p.concat(k), c = this.chain(q), last = c[c.length - 1]; return (last.path.length !== q.length || ok(last)) && down(q); }); }; return down(path); }
  read(path, uid) { const auth = uid ? { uid } : null; if (!this.may('.read', path, auth, this.data, this.data, this.now())) return { code: 401, body: { error: 'Permission denied' } }; const v = path.length ? get(this.data, path) : this.data; return { code: 200, body: v }; }
  /* several paths in one step: all of it is allowed, or none of it happens */
  patch(base, updates, uid) {
    const auth = uid ? { uid } : null, t = this.now(), before = this.data, after = clone(before), paths = []; const value = (v, path) => { if (v && typeof v === 'object') { if ('.sv' in v) { if (v['.sv'] === 'timestamp') return t; if (v['.sv'] && typeof v['.sv'].increment === 'number') { const old = get(before, path); return (typeof old === 'number' ? old : 0) + v['.sv'].increment; } throw new Error('unknown server value'); } return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, value(x, path.concat(k))])); } return v; };
    for (const [k, v] of Object.entries(updates)) { const p = base.concat(k.split('/').filter(Boolean)); if (paths.some(q => q.every((x, i) => p[i] === x) || p.every((x, i) => q[i] === x))) return { code: 400, body: { error: 'one path lies within another' } }; paths.push(p); set(after, p, v === null ? null : value(v, p)); }
    prune(after); for (const p of paths) { if (!this.may('.write', p, auth, before, after, t)) return { code: 401, body: { error: 'Permission denied' }, at: p.join('/') }; if (!this.sound(p, auth, before, after, t)) return { code: 401, body: { error: 'Permission denied' }, at: p.join('/') + ' (validate)' }; }
    this.data = after; return { code: 200, body: updates };
  }
}
