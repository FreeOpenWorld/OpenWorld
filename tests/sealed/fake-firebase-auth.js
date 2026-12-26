/* Stand-in for Firebase's sign-in module, served only inside the sealed test world.
   "Signing in" takes whoever the test put in window.__nextUser: a synthetic { uid, name, pic }. The signed-in visitor
   is kept in localStorage under fakeauth.user, as the real module keeps its own in IndexedDB. */
const KEY = 'fakeauth.user', subs = new Set();
let cur = null; try { cur = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { cur = null; }
const mk = u => (u ? { uid: u.uid, displayName: u.name, photoURL: u.pic || '', getIdToken: async () => 'fake.' + u.uid } : null);
const set = u => { cur = u; try { if (u) localStorage.setItem(KEY, JSON.stringify(u)); else localStorage.removeItem(KEY); } catch (e) { /* fine */ } for (const f of [...subs]) f(mk(cur)); };
export const getAuth = () => ({ get currentUser() { return mk(cur); } });
export const onAuthStateChanged = (auth, fn) => { subs.add(fn); queueMicrotask(() => fn(mk(cur))); return () => subs.delete(fn); };
export class GoogleAuthProvider { setCustomParameters() {} }
export const signInWithPopup = async () => { const u = window.__nextUser; if (!u) { const e = new Error('auth/popup-closed-by-user'); e.code = 'auth/popup-closed-by-user'; throw e; } set(u); return { user: mk(u) }; };
export const signOut = async () => set(null);
export const reauthenticateWithPopup = async () => { window.__reauth = (window.__reauth || 0) + 1; };
export const deleteUser = async u => { if (window.__deleteFails) { const c = window.__deleteFails; window.__deleteFails = null; const e = new Error(c); e.code = c; throw e; } window.__deleted = (window.__deleted || []).concat(u.uid); set(null); };
