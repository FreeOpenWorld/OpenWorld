/* Open World: files out of your own Google Drive, also those that are shared with nobody.

   A website cannot look into somebody's Drive, and this one asks for no more than it needs. Google's own window opens, there you choose
   what is to come along, and Google hands this page a pass that is good for exactly these files and for one hour (its scope is called
   drive.file). The page fetches them once, from Google straight into this browser, and forgets the pass. From then on they are like files
   chosen from the device: they stay in this browser, and go to the store of Open World only if you show them to others. Google words
   that pass as "see, edit, create and delete": there is no smaller one. Nothing here changes or deletes anything.

   A whole folder cannot be handed over like that. The pass opens the folder but not what lies in it, and the one that reads whole folders reads the
   whole Drive. So in Google's window one opens the folder and marks all of it.

   How it goes: the window has Google's address and a number made up for this one question. Google sends it back to drive.html at this
   site, which tells the page that asked, over a channel that only pages of this site can hear, and closes itself. Whatever carries
   another number is passed over. What Google knows this site by is OW.google (js/config.js).

   OW.drive.can                         is it possible here? Only at the site's own address: Google sends nobody back to another one
   OW.drive.pick({ many }, say)         { files: [File...], said: what did not come along }; no files if the window was left
   OW.drive.button(take, { many, say, text })   a button that does all of it, or null where it cannot be done                              */
(function () {
  'use strict';
  const OW = window.OW, H = OW.help, AUTH = 'https://accounts.google.com/o/oauth2/v2/auth', API = 'https://www.googleapis.com/drive/v3/files/', SCOPE = 'https://www.googleapis.com/auth/drive.file', MOST = 400e6;
  const me = OW.google || {}, D = (OW.drive = { can: !!me.client && typeof BroadcastChannel === 'function' && document.baseURI.replace(/[?#].*$/, '').replace(/index\.html$/, '') === me.at }), bad = m => { throw new Error('say:' + m); };
  /* the address Google's window opens with */
  D.address = (state, many = true) => { const u = new URL(AUTH); for (const [k, v] of Object.entries({ client_id: me.client, redirect_uri: me.at + 'drive.html', response_type: 'token', scope: SCOPE, prompt: 'consent', trigger_onepick: 'true', allow_multiple: String(!!many), state })) u.searchParams.set(k, v); return u.href; };
  /* what Google sends back, as drive.html hands it on. An id is only ever letters, digits, - and _ */
  D.answer = m => { if (m.error) return m.error === 'access_denied' ? { ids: [], none: true } : { ids: [], error: String(m.error).slice(0, 60) }; const ids = [...new Set(String(m.ids || '').split(/[\s,]+/).filter(x => /^[\w-]{10,120}$/.test(x)))].slice(0, 200); return m.token ? { ids, token: String(m.token) } : { ids: [], error: 'no pass' }; };
  let asked = null; /* one question at a time: a new one takes the place of the last */
  /* gone: told once if the window was closed without an answer. The question stays open all the same: a page of Google may cut the tie to this one, and then the window only looks closed from here */
  const ask = (many, gone) => {
    if (asked) asked(null); const state = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
    const w = window.open(D.address(state, many), 'openworld-drive', `popup,width=${Math.min(1050, screen.availWidth)},height=${Math.min(760, screen.availHeight)}`); if (!w) return Promise.reject(new Error('say:Your browser held back Google’s window. Allow pop-ups for this page and try again'));
    return new Promise(done => { const ch = new BroadcastChannel('openworld.drive'), eye = setInterval(() => { if (w.closed) { clearInterval(eye); setTimeout(() => { if (asked === end) gone(); }, 1200); } }, 600), end = v => { clearInterval(eye); ch.close(); if (asked === end) asked = null; done(v); }; asked = end; ch.onmessage = e => { const m = e.data; if (!m || typeof m !== 'object' || m.state !== state || m.got) return; ch.postMessage({ got: true, state }); end(D.answer(m)); }; });
  };
  /* what Google keeps as a paper of its own has no file; it is fetched as the PDF that Google makes of it */
  const PAPER = /^application\/vnd\.google-apps\.(?:document|presentation|drawing)$/, OWN = /^application\/vnd\.google-apps\./;
  D.fetch = async ({ ids, token }, say = () => {}) => {
    const o = { headers: { Authorization: 'Bearer ' + token }, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' }, files = new Array(ids.length), lost = []; let next = 0, n = 0, folders = 0, big = 0; const tell = () => say(ids.length === 1 ? 'Fetching it from your Drive' : `Fetching from your Drive: ${n} of ${ids.length}`, 'load'); tell();
    const one = async i => { const at = API + encodeURIComponent(ids[i]); let name = ''; try {
      const r0 = await fetch(at + '?fields=name,mimeType,size,modifiedTime&supportsAllDrives=true', { ...o, signal: AbortSignal.timeout(30000) }); if (!r0.ok) throw new Error('HTTP ' + r0.status); const m = await r0.json(); name = String(m.name || 'A file'); if (m.mimeType === 'application/vnd.google-apps.folder') { folders++; return; } const paper = PAPER.test(m.mimeType || ''); if (OWN.test(m.mimeType || '') && !paper) throw new Error('nothing to fetch'); if (+m.size > MOST) { big++; return; }
      const r = await fetch(at + (paper ? '/export?mimeType=application%2Fpdf' : '?alt=media&supportsAllDrives=true'), { ...o, signal: AbortSignal.timeout(300000) }); if (!r.ok) throw new Error('HTTP ' + r.status); const b = await r.blob(), type = paper ? 'application/pdf' : m.mimeType || b.type; files[i] = new File([b], paper && !/\.pdf$/i.test(name) ? name + '.pdf' : name, { type, lastModified: Date.parse(m.modifiedTime) || Date.now() });
    } catch (e) { console.info('[drive]', e.message || e); lost.push(name); } finally { n++; tell(); } };
    await Promise.all([0, 1, 2].map(async () => { while (next < ids.length) await one(next++); }));
    const said = [folders ? 'A folder cannot be handed over as a whole. Open it in Google’s window and mark the files in it' : '', big ? `${big === 1 ? 'One file is' : big + ' files are'} larger than 400 MB` : '', lost.length ? `${lost.length === 1 ? (lost[0] ? `“${H.short(lost[0], 40)}”` : 'One file') + ' could' : lost.length + ' files could'} not be fetched` : ''].filter(Boolean).join('. '); return { files: files.filter(Boolean), said };
  };
  D.pick = async ({ many = true } = {}, say = () => {}) => { const w = ask(many, () => say('Choose in Google’s window. If it is gone, press the button again', 'none')); say('Choose in Google’s window', 'load'); const a = await w; if (!a) return { files: [], said: '', gone: true }; if (a.none) return { files: [], said: '' }; if (a.error) bad('Google did not hand the files over. Try again in a moment'); if (!a.ids.length) return { files: [], said: 'Nothing was chosen' }; return D.fetch(a, say); };
  D.button = (take, { many = true, say = () => {}, text = 'Choose in Google Drive' } = {}) => {
    if (!D.can) return null; const b = document.createElement('button'); b.type = 'button'; b.className = 'act drive'; b.textContent = text; b.title = 'Google’s own window opens. This page gets to see only what you choose there';
    b.onclick = async () => { try { const g = await D.pick({ many }, say); if (g.gone || !b.isConnected) return; if (!g.files.length) return say(g.said, g.said ? 'warn' : 'none'); say(g.said, g.said ? 'warn' : 'none'); await take(g.files, false, g.said); } catch (e) { const m = String((e && e.message) || e); say(m.startsWith('say:') ? m.slice(4) : 'Google Drive did not answer. Try again in a moment', 'warn'); } }; return b;
  };
})();
