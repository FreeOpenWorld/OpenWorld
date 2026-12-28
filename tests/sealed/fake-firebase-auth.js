/* Stand-in for Firebase's sign-in module, served only inside the sealed test world.
   "Signing in" takes whoever the test put in window.__nextUser: a synthetic { uid, name, pic }. The signed-in visitor
   is kept in localStorage under fakeauth.user, as the real module keeps its own in IndexedDB. */
const KEY = 'fakeauth.user', subs = new Set();
let cur = null; try { cur = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { cur = null; }
const mk = u => (u ? { uid: u.uid, displayName: u.name, photoURL: u.pic || '', getIdToken: async () => 'fake.' + u.uid, getIdTokenResult: async () => ({ authTime: new Date(u.at || 0).toUTCString() }) } : null);
const fail = c => { const e = new Error(c); e.code = c; throw e; };
const set = u => { cur = u; try { if (u) localStorage.setItem(KEY, JSON.stringify(u)); else localStorage.removeItem(KEY); } catch (e) { /* fine */ } for (const f of [...subs]) f(mk(cur)); };
export const getAuth = () => ({ get currentUser() { return mk(cur); } });
export const onAuthStateChanged = (auth, fn) => { subs.add(fn); queueMicrotask(() => fn(mk(cur))); return () => subs.delete(fn); };
export class GoogleAuthProvider { setCustomParameters() {} }
export const signInWithPopup = async () => { const u = window.__nextUser; if (!u) fail('auth/popup-closed-by-user'); set({ ...u, at: Date.now() }); return { user: mk(cur) }; };
export const signOut = async () => set(null);
/* Google's window, asked for once more: it can be closed or held back (window.__popupFails). An account is only deleted if
   whoever asks has signed in within the last five minutes, as in the real one */
export const reauthenticateWithPopup = async () => { window.__reauth = (window.__reauth || 0) + 1; if (window.__popupFails) { const c = window.__popupFails; window.__popupFails = null; fail(c); } cur = { ...cur, at: Date.now() }; localStorage.setItem(KEY, JSON.stringify(cur)); };
export const deleteUser = async u => { if (window.__deleteFails) { const c = window.__deleteFails; window.__deleteFails = null; fail(c); } if (Date.now() - (cur.at || 0) > 300000) fail('auth/requires-recent-login'); window.__deleted = (window.__deleted || []).concat(u.uid); set(null); };
