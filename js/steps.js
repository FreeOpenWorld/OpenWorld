/* Open World: one thing, made step by step.

   Bringing something of one's own is done once or twice, not every day, and a form that shows everything at once has to be understood before it
   can be filled in. So it goes in three to five steps, each with one question, in the panel beside the world in which an avatar is made as well
   (#making; on a phone over its lower half). What one has chosen so far stands in the world meanwhile. Back and Next are always at the same
   spot, any step one has been to can be gone back to, and nothing is kept before the last one.

   OW.steps.open({
     name,                    what is made, for the line at the top: "A model"
     steps: [{ t: its title, lead: a sentence under it, draw(box, W): puts in what is asked, ready(): true, or what is still missing (said when Next is pressed),
               next: the word on the button, enter(), leave() }],
     keep: async W => text    the last button: does it, and says what has been done
     end(kept)                the panel is closed: whatever was only for looking at leaves the picture
   })
   W, which every step gets: tell(text, tone), paint(), to(step), go() (as if Next were pressed), and what forms are made of: el, btn, field, input, pills, file, vis
   OW.steps.on                is one open?   OW.steps.end(sure)  closes it                                                                           */
(function () {
  'use strict';
  const OW = window.OW, H = OW.help, S = (OW.steps = { on: null });
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
  const btn = (text, fn, cls = 'act') => { const b = el('button', cls, text); b.type = 'button'; b.onclick = fn; return b; };
  const panel = () => document.getElementById('making');
  const W = { el, btn, step: 0, busy: false };
  W.tell = (text, tone) => { const n = W.note; if (!n) return; n.textContent = text || ''; n.dataset.tone = tone || (text ? '' : 'none'); };
  /* a question with its name above and, if it needs one, a line below that says why */
  W.field = (name, why, node) => { const l = el('label', 'fieldbox'); l.append(el('span', '', name), node); if (why) l.append(el('span', 'why', why)); return l; };
  W.input = (value, o = {}) => { const i = el(o.lines ? 'textarea' : 'input'); if (!o.lines) i.type = o.type || 'text'; else i.rows = o.lines; i.value = value ?? ''; if (o.eg) i.placeholder = o.eg; i.maxLength = o.max || 400; i.autocomplete = 'off'; if (o.plain) { i.autocapitalize = 'off'; i.spellcheck = false; } if (o.step) i.step = o.step; if (o.on) i.oninput = () => o.on(i.value, i); if (o.enter) i.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); o.enter(i.value); } }; return i; };
  /* one of a few: [value, name]. The chosen one is filled in */
  W.pills = (list, value, pick, name) => { const p = el('div', 'pills'); p.setAttribute('role', 'group'); if (name) p.setAttribute('aria-label', name); const show = v => { for (const b of p.children) b.setAttribute('aria-pressed', b.dataset.v === String(v)); }; for (const [v, t] of list) { const b = btn(t, () => { show(v); pick(v); }, 'pill'); b.dataset.v = v; p.append(b); } show(value); return p; };
  /* choosing a file, or dropping one */
  W.file = (text, accept, got, many) => { const l = el('label', 'act', text), i = el('input'); i.type = 'file'; i.hidden = true; i.accept = accept; i.multiple = !!many; i.onchange = () => { const xs = [...i.files]; i.value = ''; if (xs.length) got(xs); }; l.append(i); const p = el('div', 'pair'), g = accept && !/^\.gpx/.test(accept) && OW.drive ? OW.drive.button(got, { many: !!many, say: (t, tone) => W.tell(t, tone) }) : null; p.append(l); if (g) p.append(g); /* or out of one's own Google Drive (js/drive.js) */ return p; };
  /* who may see it: the same three everywhere */
  W.vis = (value, pick, o = {}) => { const set = el('fieldset', 'visible'); set.append(el('legend', '', 'Who may see it?')); for (const [v, t, s] of [['me', 'Only you', o.me || ''], ['link', 'Whoever has its link', ''], ['all', 'Every visitor', o.all || 'With your name beside it.']]) { const l = el('label'), i = el('input'), q = el('span'); i.type = 'radio'; i.name = 'svis'; i.value = v; i.checked = value === v; i.disabled = v !== 'me' && o.store === false; i.onchange = () => pick(v); q.append(el('b', '', t), s); l.append(i, q); set.append(l); } return set; };
  /* what has been found out, in two columns */
  W.facts = rows => { const d = el('dl', 'where'); for (const [k, v] of rows) if (v) d.append(el('dt', '', k), el('dd', '', v)); return d; };

  let o = null, seen = 0;
  const paint = (W.paint = () => {
    const p = panel(); if (!p || !o) return; const k = W.step, s = o.steps[k], old = p.querySelector('.body'), y = old && +old.dataset.step === k ? old.scrollTop : 0, had = document.activeElement && p.contains(document.activeElement) ? document.activeElement.dataset.keep || '' : '';
    const top = el('header'), line = el('div', 'headline'), x = btn('×', () => S.end(), 'ring round'); x.setAttribute('aria-label', 'Close'); line.append(el('p', 'over', `${o.name}, ${k + 1} of ${o.steps.length}`), x);
    const nav = el('nav', 'dots'); o.steps.forEach((q, i) => { const b = btn(String(i + 1), () => W.to(i), 'dot'); b.title = q.t; b.setAttribute('aria-label', `${i + 1}: ${q.t}`); if (i === k) b.setAttribute('aria-current', 'step'); b.disabled = i > seen; nav.append(b); });
    const h = el('h2', '', s.t); h.tabIndex = -1; top.append(line, h, nav);
    const body = el('div', 'body one'); body.dataset.step = k; if (s.lead) body.append(el('p', 'lead', typeof s.lead === 'function' ? s.lead() : s.lead)); s.draw(body, W); W.note ||= el('p', 'note'); W.note.setAttribute('role', 'status');
    const foot = el('footer'), last = k === o.steps.length - 1; if (k) foot.append(btn('Back', () => W.to(k - 1), 'quiet')); else if (p.from) foot.append(btn('Back', () => OW.back.step(), 'quiet')); const go = btn(s.next || (last ? 'Set it down' : 'Next'), () => W.go(), 'ring next'); go.disabled = W.busy; foot.append(go);
    p.setAttribute('aria-label', o.name); p.replaceChildren(top, body, W.note, foot); body.scrollTop = y; if (had) { const e = p.querySelector(`[data-keep="${had}"]`); if (e) e.focus({ preventScroll: true }); }
  });
  W.to = k => { if (!o || W.busy) return; const was = o.steps[W.step]; if (was && was.leave && k !== W.step) was.leave(W); W.step = Math.max(0, Math.min(o.steps.length - 1, k)); seen = Math.max(seen, W.step); W.tell(''); const s = o.steps[W.step]; if (s.enter) s.enter(W); paint(); const h = panel().querySelector('h2'); if (h) h.focus({ preventScroll: true }); if (OW.back) OW.back.look(); };
  /* one step back within it (js/back.js); false on the first one */
  S.at = () => (o ? W.step : 0); S.back = () => { if (!o || W.busy || !W.step) return !!(o && W.busy); W.to(W.step - 1); return true; };
  /* something that takes a moment: the panel holds still until it is done, and says what goes wrong */
  W.wait = async (text, job) => { if (W.busy) return; W.busy = true; W.tell(text, 'load'); const p = panel(); p.setAttribute('aria-busy', 'true'); for (const b of p.querySelectorAll('footer button')) b.disabled = true; const mine = o; try { return await job(t => { if (o === mine) W.tell(t, 'load'); }); } catch (e) { if (o === mine) W.tell(W.why(e), 'warn'); W.failed = true; } finally { if (o === mine) { W.busy = false; p.removeAttribute('aria-busy'); for (const b of p.querySelectorAll('footer button')) b.disabled = false; } } };
  W.why = e => { const m = String((e && e.message) || e); return m.startsWith('say:') ? m.slice(4) : /signed-out/.test(m) ? 'You were signed out. Sign in and try once more' : o && o.why ? o.why(e) : 'That did not work. Try again in a moment'; };
  W.go = async () => { if (!o || W.busy) return; const s = o.steps[W.step], r = s.ready ? s.ready() : true; if (r !== true) return W.tell(r || 'Something is still missing', 'warn'); if (s.done) { W.failed = false; const mine = o; await W.wait(s.wait || 'One moment', say => s.done(W, say)); if (W.failed || o !== mine) return; } if (W.step < o.steps.length - 1) return W.to(W.step + 1);
    W.failed = false; const mine = o, said = await W.wait(o.wait || 'Setting it down', say => o.keep(W, say)); if (W.failed || o !== mine) return; close(true); if (said && OW.ui) OW.ui.toast(said, Math.max(7000, said.length * 80)); };
  const close = kept => { const was = o; if (!was) return; o = null; S.on = null; W.busy = false; W.note = null; const p = panel(); p.hidden = true; p.from = null; p.removeAttribute('aria-busy'); p.replaceChildren(); document.body.classList.remove('making'); if (was.end) was.end(!!kept); if (OW.view) OW.view.canvas.focus({ preventScroll: true }); };
  S.open = def => { const from = OW.profile && OW.profile.left ? OW.profile.left() : null; if (OW.avatar && OW.avatar.making()) OW.avatar.end(); if (OW.avatar && OW.avatar.making()) return null; if (o) close(false); for (const q of ['#guide', '#profile', '#loom']) { const e = document.querySelector(q); if (e && e.open) e.close(); } if (OW.ui) { OW.ui.card(null); OW.ui.sheet(false); } if (OW.furnish && OW.furnish.editing() && !def.within) OW.furnish.end(); /* within: a step on the way of something that goes on beside it (js/pieces.js) */
    panel().from = def.within ? null : from; o = def; seen = def.at || 0; W.busy = false; W.note = null; W.step = def.at || 0; S.on = def.id || true; panel().hidden = false; document.body.classList.add('making'); W.tell(''); const s = o.steps[W.step]; if (s.enter) s.enter(W); paint(); const h = panel().querySelector('h2'); if (h) h.focus({ preventScroll: true }); return W; };
  S.end = sure => { if (!sure && o && o.began && o.began() && !o.leaving) { o.leaving = true; setTimeout(() => { if (o) o.leaving = false; }, 6000); return W.tell('This is not kept yet. Close once more to leave it', 'warn'); } close(false); };
  S.W = W; if (H) H.stepKit = W;
  addEventListener('keydown', e => { if (e.key !== 'Escape' || !o || document.querySelector('dialog[open]') || /\bmenu\b/.test(document.body.className) || (OW.furnish && OW.furnish.editing() && !o.within)) return; const a = document.activeElement; if (a && /^(?:INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && panel().contains(a)) { a.blur(); return; } S.end(); });
})();
