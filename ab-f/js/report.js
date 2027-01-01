/* Open World: Report a problem.

   Whoever finds something wrong says so here, in his own words and without an account. What helps to find the fault again goes along: where
   he was, the version, his browser and screen, which layers were on, the last buttons he pressed and what the page itself noticed
   (js/trail.js). He sees all of it before he sends it and can leave it out. A picture too, if he likes: of the world as it stands behind this
   page, or one from his device.

   The way of a report. It goes to a small server of ours (server/reports/worker.js; its address is `reports` in js/config.js). A job at GitHub
   fetches it from there several times a day, looks it over and makes an issue of it that anybody can read; one that says the same as
   an open issue is added to that one. This browser remembers which reports were sent from it, and asks what became of them when this page is
   open: waiting, on the list, mended.

   When the server does not answer nothing is lost: the words stay in the form, and the same report can go out by mail or be written at GitHub.

   OW.report.gather()     what would go along just now
   OW.menu.report(box)    the page (js/profile.js opens it as `report`)                                                                    */
(function () {
  'use strict';
  const OW = window.OW, H = OW.help, esc = H.esc, $ = s => document.querySelector(s), R = (OW.report = {}), KEY = 'openworld.reports', WHERE = 'https://github.com/FreeOpenWorld/OpenWorld/issues', ALL = WHERE + '?q=is%3Aissue+label%3Areport' /* the mended ones too: by itself GitHub shows only what is open */, MAIL = 'ranaji.deb@gmail.com', MOST = 400000;
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const btn = (text, fn, cls = 'act') => { const b = el('button', cls); b.type = 'button'; b.textContent = text; b.onclick = fn; return b; };
  const out = (text, href) => { const a = el('a', '', esc(text)); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
  const server = () => (H.web(OW.reports || '') ? String(OW.reports).replace(/\/+$/, '') : '');

  /* ---- what goes along ---- */
  const browser = () => { const u = navigator.userAgent, m = /(Edg|OPR|SamsungBrowser|Firefox|FxiOS|CriOS|Chrome|Version)\/(\d+)/.exec(u.replace(/Chrome\/(\d+)(?=.*(?:Edg|OPR|SamsungBrowser)\/)/, '')) || [], name = navigator.brave ? 'Brave' : { Edg: 'Edge', OPR: 'Opera', SamsungBrowser: 'Samsung Internet', FxiOS: 'Firefox', CriOS: 'Chrome', Version: 'Safari' }[m[1]] || m[1] || 'a browser';
    const os = /Android[ /]?([\d.]*)/.exec(u) ? 'Android ' + (/Android[ /]?([\d.]*)/.exec(u)[1] || '') : /iPhone|iPad/.test(u) || (/Mac/.test(u) && navigator.maxTouchPoints > 1) ? 'iOS ' + ((/OS (\d+)/.exec(u) || [])[1] || '') : /Windows/.test(u) ? 'Windows' : /Mac/.test(u) ? 'macOS' : /Linux|CrOS/.test(u) ? 'Linux' : ''; return `${name} ${m[2] || ''}${os ? ', ' + os.trim() : ''}`; };
  const card = () => { try { const g = OW.view.renderer.getContext(), x = g.getExtension('WEBGL_debug_renderer_info'); return String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER) || '').replace(/^ANGLE \((.*)\)$/, '$1').slice(0, 90); } catch (e) { return ''; } };
  const version = () => { const s = $('script[src*="js/report.js"]'); return (s && (/\?v=([\w-]+)/.exec(s.src) || [])[1]) || ''; };
  R.gather = () => {
    const c = OW.cam, v = OW.view || {}, L = OW.layers, t = OW.trail ? OW.trail.told() : { steps: [], slips: [] }, g = card(), on = L ? [...L.running.keys()].map(id => L.byId.get(id)).filter(d => d && !d.own && d.group !== 'streams').map(d => d.id) : [], own = L ? [...L.running.keys()].map(id => L.byId.get(id)).filter(d => d && (d.own || d.group === 'streams')).length : 0;
    let spot = ''; try { spot = OW.ui.address().replace(/^#/, '').split('&')[0]; } catch (e) { /* no world yet */ } /* where somebody really is stands in it to a kilometre only, as in the address (js/ui.js) */
    const now = [!OW.ui || !OW.ui.entered ? 'on the title' : c.flight ? 'on the way somewhere' : OW.folk && OW.folk.ride ? 'walking along with an avatar' : { walk: 'on foot', fly: 'in the air', drive: 'in the car' }[c.mode], OW.indoor && OW.indoor.on ? 'in a mapped house' : OW.enter && OW.enter.in ? 'inside something' : '', OW.me && OW.me.user ? 'signed in' : 'not signed in', OW.time && !OW.time.live ? 'another hour set' : '', v.settled ? '' : 'the ground not there yet', OW.coming && OW.coming.on ? 'still loading' + (OW.coming.left ? ` (${OW.coming.left} pieces)` : '') : '', v.fps ? v.fps + ' pictures a second' : ''].filter(Boolean).join(', ');
    return { version: version(), spot, device: browser() + (g ? '; ' + g : ''), screen: `${innerWidth} x ${innerHeight}, ${+(devicePixelRatio || 1).toFixed(2)} dots to a pixel${matchMedia('(pointer: coarse)').matches ? ', touch' : ''}`, lang: navigator.language || '', now, on: on.join(', ') + (own ? ` and ${own} things people left` : ''), steps: t.steps, slips: t.slips }; };
  const NAMES = { spot: 'Where', now: 'At that moment', version: 'Version', device: 'Browser', screen: 'Screen', lang: 'Language', on: 'Layers on', steps: 'The last buttons', slips: 'What the page noticed' };
  const lines = g => Object.keys(NAMES).filter(k => g[k] && g[k].length).map(k => [NAMES[k], Array.isArray(g[k]) ? g[k].join('\n') : g[k]]);
  const letter = (text, g) => [text || '(What happened, and what did you expect?)', ...(g ? ['', ...lines(g).map(([k, v]) => `${k}: ${v.includes('\n') ? '\n' + v : v}`)] : [])].join('\n').slice(0, 5000);
  const one = text => H.short(String(text || '').split('\n')[0].trim(), 80);
  const atGitHub = (text, g) => `${WHERE}/new?labels=report&title=${encodeURIComponent(one(text))}&body=${encodeURIComponent(letter(text, g))}`, byMail = (text, g) => `mailto:${MAIL}?subject=${encodeURIComponent('Open World: a problem')}&body=${encodeURIComponent(letter(text, g))}`;

  /* ---- a picture: made small, and drawn anew, so that nothing hides in it (the place a photo was taken, say) ---- */
  const small = async src => { const b = src instanceof Blob ? await createImageBitmap(await H.picFits(src)) : await new Promise((yes, no) => { const i = new Image(); i.onload = () => yes(i); i.onerror = no; i.src = src; }), c = document.createElement('canvas'); for (const [most, q] of [[1440, 0.74], [1200, 0.66], [960, 0.55], [720, 0.45]]) { const k = Math.min(1, most / Math.max(b.width, b.height)); c.width = Math.max(1, Math.round(b.width * k)); c.height = Math.max(1, Math.round(b.height * k)); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); const u = c.toDataURL('image/jpeg', q); if (u.startsWith('data:image/jpeg') && u.length * 0.75 < MOST) return u; } throw new Error('too large'); };

  /* ---- what was sent from here ---- */
  const read = () => { try { const l = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(l) ? l.filter(x => x && /^[A-Za-z0-9]{22}$/.test(x.id)).slice(0, 20) : []; } catch (e) { return []; } }, write = l => { try { if (l.length) localStorage.setItem(KEY, JSON.stringify(l.slice(0, 20))); else localStorage.removeItem(KEY); } catch (e) { /* then it is not remembered */ } };
  const became = s => (s.state === 'waiting' ? 'Waiting to be looked over' : s.state === 'open' ? 'On the list' + (s.why === 'seen' ? '. Tried out: it happens here too' : s.why === 'not seen' ? '. Tried out: it did not happen here' : '') : s.state === 'set aside' ? 'Set aside: it did not read like a report' : s.why === 'mended' ? 'Mended' : s.why === 'said before' ? 'Closed: somebody had said it before' : 'Closed');
  async function mine(box) {
    const l = read(); box.replaceChildren(); box.hidden = !l.length; if (!l.length) return; box.append(el('h3', '', l.length === 1 ? 'What you reported' : `What you reported (${l.length})`));
    for (const x of l) { const a = el('article', 'word', `<p class="who"><b class="state" data-tone="load">Asking</b> <span>${esc(H.date(x.t))}</span></p><p>${esc(x.text)}</p>`), st = a.querySelector('.state'); box.append(a);
      fetch(`${server()}/report/${x.id}`, { signal: AbortSignal.timeout(15000) }).then(async r => { if (r.status === 404) { st.textContent = 'No longer kept'; return; } if (!r.ok) throw new Error(r.status); const s = await r.json(); st.textContent = became(s); a.dataset.state = s.why === 'mended' ? 'mended' : String(s.state); if (Number.isInteger(s.issue)) { const to = el('a', '', `No. ${s.issue}, at GitHub`); to.href = `${WHERE}/${s.issue}`; to.target = '_blank'; to.rel = 'noopener noreferrer'; a.querySelector('.who span').before(to, ' '); } }).catch(() => { st.textContent = 'Nothing heard just now'; }).finally(() => { st.dataset.tone = ''; }); }
    box.append(btn('Forget this list', () => { write([]); mine(box); }, 'quiet')); }

  /* ---- the page ---- */
  OW.menu.report = box => {
    const g = R.gather(), wrap = el('div', 'about reporting'), f = el('form', 'one'), told = el('section', 'sent'), there = server(); let pic = '';
    wrap.append(el('h2', '', 'Report a problem'), el('p', 'lead', 'Say what went wrong. You need no account.'));
    f.innerHTML = `<label><span>What happened, and what did you expect?</span><textarea name="text" rows="5" maxlength="2000" required data-first></textarea></label>
<div class="pair pics"><button type="button" class="act" data-a="shot">Add this view</button><label class="act">Add a screenshot<input type="file" accept="image/*" hidden></label></div>
<figure class="taken" hidden><img alt="The picture that goes along"><button type="button" class="quiet">Leave it out</button></figure>
<label class="along"><input type="checkbox" name="along" checked><span>Send along what helps to find it</span></label>
<details class="goes"><summary>What that is</summary><dl>${lines(g).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></details>
<p class="trap" aria-hidden="true"><label>Leave this empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></p>
<div class="pair"><button type="submit" class="ring next">Send</button></div><p class="note" data-tone="none" role="status"></p>
<p class="fine">It becomes public at GitHub, without your name. Write nothing private.</p>`;
    const say = (t, tone) => { const n = f.querySelector('.note'); n.replaceChildren(); n.append(t); n.dataset.tone = tone || ''; }, q = n => f.elements[n], fig = f.querySelector('.taken'), show = u => { pic = u; fig.hidden = !u; if (u) fig.querySelector('img').src = u; else fig.querySelector('img').removeAttribute('src'); };
    const shot = f.querySelector('[data-a=shot]'); shot.hidden = !(OW.view && OW.view.shot); shot.onclick = async () => { try { const u = OW.view.shot(); if (!u) throw new Error('none'); show(await small(u)); say('', ''); } catch (e) { say('There is no picture to be had just now.', 'warn'); } }; fig.querySelector('button').onclick = () => show('');
    f.querySelector('input[type=file]').onchange = async e => { const x = e.target.files[0]; e.target.value = ''; if (!x) return; try { show(await small(x)); say('', ''); } catch (err) { say('That file is no picture this browser can read.', 'warn'); } };
    /* the same report on another way */
    const other = lead => { const s = el('span', '', lead + ' '), t = q('text').value.trim(), a = el('a', '', 'Send it by mail'), b = el('a', '', 'write it at GitHub'), w = q('along').checked ? g : null; a.href = byMail(t, w); b.href = atGitHub(t, w); b.target = '_blank'; b.rel = 'noopener noreferrer'; s.append(a, ' or ', b, '.'); return s; };
    f.onsubmit = async e => {
      e.preventDefault(); const raw = q('text').value.trim(); if (raw.length < 3) return say('Write a few words first', 'warn'); if (!there) return say(other('There is no way to send it from here.'), 'warn');
      const c = H.cover ? H.cover(raw) : { text: raw, found: [] }, d = { text: c.text, website: q('website').value, ...(q('along').checked ? { ...g, steps: g.steps.map(s => (H.cover ? H.cover(s).text : s)), slips: g.slips.map(s => (H.cover ? H.cover(s).text : s)) } : { version: g.version }), ...(pic ? { pic } : {}) }; say('Sending', 'load'); f.inert = true; let r = null;
      try { r = await fetch(there + '/report', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d), signal: AbortSignal.timeout(30000) }); if (!r.ok) throw new Error('HTTP ' + r.status); const a = await r.json(); write([{ id: a.id, t: Date.now(), text: H.short(c.text, 140) }, ...read()]); f.reset(); show('');
        /* the list, and not only what this browser remembers: a private window forgets it when it is closed, and its sender looked for his report in vain (Ranaji, 1 January 2027) */
        const s = el('span'); s.append('Thank you. Within a day it stands in the ', out('list of reports', ALL), ', and stays there when it is mended.', c.found.length ? ` Left out, because everybody can read it: ${c.found.join(', ')}.` : ''); say(s, ''); mine(told); }
      catch (x) { say(other(r && r.status === 429 ? 'That is more than can be taken from one place in an hour.' : 'It did not get through.'), 'warn'); }
      f.inert = false; f.querySelector('.note').scrollIntoView({ block: 'nearest' }); };
    const foot = el('p', 'fine'), self = out('write it there yourself', atGitHub('', g)); self.onclick = () => { self.href = atGitHub(q('text').value.trim(), q('along').checked ? g : null); };
    foot.append('All reports, also the mended ones, are ', out('in one list', ALL), '. With a GitHub account you can ', self, '. A hole in the safety of the site, please ', out('in private', 'https://github.com/FreeOpenWorld/OpenWorld/security'), '.');
    wrap.append(f, foot, told); box.replaceChildren(wrap); told.hidden = true; if (there) mine(told); if (matchMedia('(pointer: fine)').matches) q('text').focus({ preventScroll: true });
  };

  /* ---- a page that did not start says how to tell us, for nobody else will ---- */
  const boot = $('#boot'), offer = () => { if (!boot.classList.contains('stuck') || $('#tellus')) return; const b = btn('Tell us', () => OW.profile.open('report')); b.id = 'tellus'; ($('#way') || boot).append(b); }; if (boot) { new MutationObserver(offer).observe(boot, { attributes: true, attributeFilter: ['class'] }); offer(); }
})();
