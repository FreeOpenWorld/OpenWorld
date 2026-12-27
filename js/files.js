/* Open World: a small store for files that their owner shows to others.

   A picture or a 3D model chosen from a device stays in the browser it was chosen in. When its owner shows it to others, by
   link or to every visitor, a copy has to lie where they can fetch it: here, in a Realtime Database that belongs to the same
   no-cost Firebase project as the shelf (js/me.js), in Belgium. Made private again, the copy is taken out. So a file is
   either in one browser, or in the store for all who may see it, and nothing private ever lies in the store.

   It is a database apart from the shelf on purpose: each has a free allowance of its own (this one: 1 GB kept and 10 GB
   fetched a month, for everybody together), so if much-visited pictures use theirs up, the shelf goes on.

   Every file has a name of 24 random letters. Whoever knows the name can read the file; nobody can list the names. It is
   made once and never changed, so a browser that has fetched it keeps it and does not ask again for nine days. How much an
   account keeps is counted in the same step in which a file is made or taken out. The rules hold all of this
   (store.rules.json, written by tests/tools/make-store-rules.mjs); what this page says about limits is only politeness.

   In a thing on the shelf a file is written as store:<name>, where an address would stand: in ref, in the img of a picture,
   in the r of a version. OW.net fetches such a reference like any address, so whoever draws pictures or models need not know.

   OW.files.can            may this page put files there?
   OW.files.is(ref)        is this a reference to a file here?     OW.files.refs(thing)  all of them in a thing
   OW.files.put(bytes, t)  keep a file ('j' a JPEG picture, 'g' a .glb model); gives its reference
   OW.files.bytes(ref), OW.files.url(ref)   its bytes; an address for an <img>
   OW.files.drop(refs, owner)   take files out (the keeper names whose they are); those that fail are tried again later
   OW.files.room()         { used, cap } in bytes, of your own account
   OW.files.tidy(things), OW.files.leave()   take out what no thing of yours names any more; take out all of yours   */
(function () {
  'use strict';
  const OW = window.OW, H = OW.help, me = OW.me, BASE = String((OW.firebase || {}).files || '').replace(/\/+$/, ''), say = m => { throw new Error('say:' + m); };
  const CAP = 28000000, FEE = 1000, LONGEST = 9800000, NAME = /^store:([A-Za-z0-9]{24})$/, idOf = r => (NAME.exec(String(r ?? '')) || [])[1] || null; /* the numbers of the rules, counted in letters of base64: four for every three bytes */
  const F = (OW.files = { can: !!BASE && !!(me && me.can), cap: Math.round(CAP * 0.75), most: Math.floor((LONGEST - 4) * 0.75) });
  F.is = r => !!idOf(r);
  /* every reference in a thing, wherever it stands: a later version of this page may keep one in a place this one does not know */
  F.refs = o => { const out = new Set(), dig = (v, d) => { if (typeof v === 'string') { if (NAME.test(v)) out.add(v); } else if (v && typeof v === 'object' && d < 7) for (const x of Object.values(v)) dig(x, d + 1); }; dig(o, 0); return [...out]; };
  const token = async () => { const t = me && me.user ? await me.token() : null; if (!t) throw new Error('signed-out'); return t; };
  const ask = async (path, { method = 'GET', body, signed = true } = {}) => { const r = await fetch(`${BASE}/${path}.json?${method === 'GET' ? '' : 'print=silent&'}${signed ? 'auth=' + encodeURIComponent(await token()) : ''}`, { method, body: body && JSON.stringify(body), cache: 'no-store', referrerPolicy: 'no-referrer' }); if (!r.ok) { const e = new Error('HTTP ' + r.status); e.status = r.status; throw e; } return method === 'GET' ? r.json() : null; };
  /* a model is squeezed before it is sent (a build from Minecraft to a tenth of its size) and unfolded when it is read, up to the size a model may have */
  const squeeze = async buf => { if (typeof CompressionStream === 'undefined') return buf; const z = await new Response(new Blob([buf]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer(); return z.byteLength < buf.byteLength * 0.95 ? z : buf; };
  const unfold = async buf => { const u = new Uint8Array(buf, 0, Math.min(2, buf.byteLength)); if (u[0] !== 0x1f || u[1] !== 0x8b) return buf; const r = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip')).getReader(), parts = []; let n = 0; for (;;) { const { done, value } = await r.read(); if (done) break; if ((n += value.length) > 41e6) { r.cancel(); say('That model is larger than 40 MB, which is the most this page reads'); } parts.push(value); } return new Blob(parts).arrayBuffer(); };
  const inc = n => ({ '.sv': { increment: n } });
  const to64 = buf => new Promise((yes, no) => { const r = new FileReader(); r.onload = () => yes(r.result.slice(r.result.indexOf(',') + 1)); r.onerror = () => no(r.error); r.readAsDataURL(new Blob([buf])); }), from64 = async s => (await fetch('data:application/octet-stream;base64,' + s)).arrayBuffer();

  /* ---- reading: anybody ---- */
  const busy = new Map(), urls = new Map();
  F.bytes = ref => { const id = idOf(ref); if (!id || !BASE) return Promise.reject(new Error('HTTP 404')); if (!busy.has(id)) busy.set(id, (async () => {
    const had = await OW.net.recall('store:' + id, 9 * 86400); if (had) return had; const s = await OW.net.json(`${BASE}/files/${id}/d.json`, { tries: 2, timeout: 60000, parallel: 4, max: LONGEST + 100 }); if (typeof s !== 'string') { const e = new Error('HTTP 404'); e.status = 404; throw e; } const b = await unfold(await from64(s)); OW.net.remember('store:' + id, b); return b; })().finally(() => busy.delete(id))); return busy.get(id); };
  F.blob = async ref => new Blob([await F.bytes(ref)], { type: 'image/jpeg' });
  F.url = async ref => { const id = idOf(ref); if (!urls.has(id)) urls.set(id, URL.createObjectURL(await F.blob(ref))); return urls.get(id); };
  /* an <img> takes an address at once and a reference as soon as its file is here */
  F.show = (img, src) => { if (F.is(src)) F.url(src).then(u => { img.src = u; }, () => { img.alt = 'This picture is not there any more'; }); else img.src = src; return img; };
  if (OW.net) OW.net.stored = async (ref, as) => (as === 'buffer' ? F.bytes(ref) : F.blob(ref));

  /* ---- writing: its owner ---- */
  F.room = async () => ({ used: Math.round((+(await ask(`room/${me.user.uid}/b`)) || 0) * 0.75), cap: F.cap });
  const mb = n => (n / 1e6).toFixed(n < 1e7 ? 1 : 0) + ' MB';
  F.fits = async bytes => { const r = await F.room(); if (r.used + bytes > r.cap) say(`There is no room for that: an account may show ${mb(r.cap)} of files to others, ${mb(r.used)} of yours are taken, and this needs ${mb(bytes)}. Take something down first, or put it on the web yourself and weave in its address`); };
  F.put = async (buf, type) => {
    if (!F.can) say('Files can be shown to others from the website only'); if (!me.user) throw new Error('signed-out'); const whole = buf; if (type === 'g') buf = await squeeze(buf); if (buf.byteLength > F.most) say(`That file is ${mb(buf.byteLength)}. Up to ${mb(F.most)} can be shown to others from here. Make it smaller, or put it on the web yourself and weave in its address`);
    const d = await to64(buf), n = d.length + FEE, uid = me.user.uid, id = (me.newId() + me.newId()).slice(0, 24);
    try { await ask('', { method: 'PATCH', body: { ['files/' + id]: { o: uid, t: type, n, a: { '.sv': 'timestamp' }, d }, [`room/${uid}/b`]: inc(n), [`room/${uid}/last`]: id, [`room/${uid}/f/${id}`]: n, all: { b: inc(n), last: id } } }); }
    catch (e) { if (e.status === 401) { await F.fits(n * 0.75); say('The store took no more files just now. It is shared by everybody and may be full. Try again later, or put the file on the web and weave in its address'); } throw e; }
    OW.net.remember('store:' + id, whole); return 'store:' + id; };
  const one = async (id, owner) => { const n = await ask(`files/${id}/n`, { signed: false }); if (n === null) return; await ask('', { method: 'PATCH', body: { ['files/' + id]: null, [`room/${owner}/b`]: inc(-n), [`room/${owner}/last`]: id, [`room/${owner}/f/${id}`]: null, all: { b: inc(-n), last: id } } }); OW.net.remember('store:' + id, null); };
  /* each file is a step of its own, four at a time. True if all are gone. What stays behind (the line dropped) is found again by tidy() */
  F.drop = async (refs, owner = me.user && me.user.uid) => { let all = true; const l = (refs || []).map(idOf).filter(Boolean), work = async () => { for (let id; (id = l.shift());) { try { await one(id, owner); } catch (e) { all = false; console.info('[store] a file could not be taken out yet:', e.message || e); } } }; await Promise.all([work(), work(), work(), work()]); return all; };
  /* Files that no thing of yours names: a page that was closed in the middle of showing something, a line that dropped while
     something was taken out. Those younger than two hours are left alone: another device may be at it right now. */
  F.tidy = async things => { const uid = me.user && me.user.uid; if (!F.can || !uid) return 0; const mine = await ask(`room/${uid}/f`), named = new Set(F.refs(things).map(idOf)), left = Object.keys(mine || {}).filter(id => !named.has(id)); let n = 0; for (const id of left) { if (!me.user || me.user.uid !== uid) break; const at = await ask(`files/${id}/a`, { signed: false }); if (at !== null && Date.now() - at < 7200000) continue; if (await F.drop(['store:' + id], uid)) n++; } return n; };
  /* leaving for good: every file of yours, then the empty count */
  F.leave = async () => { if (!BASE || !me.user) return; const uid = me.user.uid; let mine; try { mine = await ask(`room/${uid}`); } catch (e) { if (e.status === 404) return; throw e; } if (!mine) return; for (const id of Object.keys(mine.f || {})) await one(id, uid); await ask('', { method: 'PATCH', body: { ['room/' + uid]: null } }); };
})();
