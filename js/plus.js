/* Open World: Plus, the part one can pay for.

   It is not on sale. `selling` in js/config.js is false: then nobody is offered anything, nobody is asked about, no server is
   spoken to, and everything that works is open to everybody. What stands here is what happens once that word is true; what has
   to be done before is in server/plus/README.md.

   Who has paid only Stripe knows. It tells the small server in server/plus, and this page asks that server about the one who is
   signed in, with the pass Google signed for this browser. The answer is kept in this browser until three days after the time that is paid
   for: a server that does not answer takes nothing away from anybody who has paid.

   Plus is more room, and nothing else (PLAN in js/guide.js holds how much). It is counted in the page and not enforced: what the
   database itself refuses is only the 150 things of one account. Nobody is ever locked out of what they have made: whoever
   gives Plus back keeps all of it, and can only not add to it while it is more than the free room.

   OW.plus.on          whether it can be bought
   OW.plus.now         { plus, until, ending } of whoever is signed in; null while that is not known
   OW.plus.ask()       asks the server again
   OW.plus.page(box)   its page in the menu
   OW.plus.part()      its part of the page Account
   OW.plus.leave()     before an account is deleted: refuses while a subscription still goes on, and has the server forget the rest */
(function () {
  'use strict';
  const OW = window.OW, me = OW.me, H = OW.help, cfg = OW.plus && typeof OW.plus === 'object' ? OW.plus : {}, PLAN = OW.plan;
  const server = H.web(cfg.server || '').replace(/\/$/, ''), buy = H.web(cfg.buy || ''), manage = H.web(cfg.manage || ''), S = (OW.plus = { on: !!(OW.selling && server && buy && manage && me && me.can), now: null });
  if (!S.on) return;

  const KEPT = 'openworld.plus', GRACE = 3 * 86400000, el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, btn = (t, fn, c = 'act') => { const b = el('button', c, t); b.type = 'button'; b.onclick = fn; return b; };
  const day = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), subs = new Set(), tell = () => { for (const f of [...subs]) f(); };
  const kept = () => { try { const j = JSON.parse(localStorage.getItem(KEPT)); return j && me.user && j.uid === me.user.uid && j.plus === true && j.until + GRACE > Date.now() ? { plus: true, until: +j.until, ending: !!j.ending } : null; } catch (e) { return null; } };
  const keep = s => { try { if (s && s.plus) localStorage.setItem(KEPT, JSON.stringify({ uid: me.user.uid, ...s })); else localStorage.removeItem(KEPT); } catch (e) { /* then it is asked for each time */ } };
  /* the keeper has everything without paying (js/talk.js), and that is not taken away here */
  const settle = s => { S.now = s; if (s && s.plus) PLAN.mine = 'plus'; else if (s && !(OW.talk && OW.talk.keeper)) PLAN.mine = 'free'; tell(); if (OW.profile && OW.profile.counts) OW.profile.counts(); };
  const call = async (method = 'GET') => { const t = await me.token(); if (!t) throw new Error('signed-out'); const end = new AbortController(), late = setTimeout(() => end.abort(), 12000); try { return await fetch(server + '/plus', { method, headers: { Authorization: 'Bearer ' + t }, signal: end.signal, cache: 'no-store' }); } finally { clearTimeout(late); } };
  let going = null; S.ask = () => going || (going = (async () => { const uid = me.user && me.user.uid; if (!uid) return null; try { const r = await call(); if (!r.ok) throw new Error('HTTP ' + r.status); const j = await r.json(), s = { plus: j.plus === true, until: +j.until || 0, ending: j.ending === true }; if (!me.user || me.user.uid !== uid) return null; keep(s); settle(s); return s; } catch (e) { const k = kept(); if (k && me.user && me.user.uid === uid) settle(k); return k; } })().finally(() => { going = null; }));
  /* asked when somebody signs in, and then every six hours while the page is open. What this browser still knows holds at once */
  let clock = 0; me.watch(u => { clearInterval(clock); S.now = null; if (!u) return tell(); const k = kept(); /* js/talk.js clears the plan of whoever was here before in the same moment, so this waits for it */ Promise.resolve().then(() => { if (k && me.user === u) settle(k); S.ask(); }); clock = setInterval(S.ask, 6 * 3600000); });

  /* Stripe's page opens in a tab of its own and carries the number of the account here, nothing else: that is how Stripe can say afterwards whose it is.
     This page then asks every few seconds until the answer is yes, and says so by itself */
  let waiting = 0; const wait = (() => { let t = 0; return () => { clearInterval(t); waiting = Date.now(); t = setInterval(async () => { if (!waiting || Date.now() - waiting > 20 * 60000 || (S.now && S.now.plus)) { clearInterval(t); waiting = 0; return tell(); } if (document.hidden) return; const s = await S.ask(); if (s && s.plus) { clearInterval(t); waiting = 0; tell(); if (OW.ui && OW.ui.toast) OW.ui.toast('You have Plus. Thank you', 7000); } }, 5000); tell(); }; })();
  const buyLink = () => { const a = el('a', 'act', `Get ${PLAN.name}, ${PLAN.price}`), u = new URL(buy); u.searchParams.set('client_reference_id', me.user.uid); a.href = u.href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.addEventListener('click', wait); return a; };
  const manageLink = (text = 'Receipts, another card, or cancel') => { const a = el('a', 'quiet', text); a.href = manage; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
  const state = s => (s.ending ? `You have ${PLAN.name} until ${day(s.until)}. Then it ends by itself.` : `You have ${PLAN.name}. The next month begins on ${day(s.until)}.`);

  const ROOM = [['pictures', 'Pictures in one exhibition'], ['models', 'Models from your device'], ['versions', 'Versions of one design'], ['made', 'Things made with words'], ['sims', 'Simulations'], ['paths', 'Paths through a life'], ['avatars', 'Avatars']];
  S.page = box => { const w = el('div', 'account about plus'), sec = (t, ...n) => { const s = el('section'); s.append(el('h3', '', t), ...n); w.append(s); }, act = el('div', 'pair'), note = el('p', 'note'); note.setAttribute('role', 'status');
    const paint = () => { if (!w.isConnected && w.parentNode === null && w.dataset.up) return subs.delete(paint); const s = S.now, u = me.user; note.textContent = ''; note.dataset.tone = 'none'; act.replaceChildren();
      if (!u) act.append(btn('Sign in first', () => { OW.profile.close(); OW.weave.enter(() => OW.profile.open('plus')); }));
      else if (s && s.plus) { note.textContent = state(s); note.dataset.tone = ''; act.append(manageLink()); }
      else { act.append(buyLink()); if (waiting) { note.textContent = 'Waiting for Stripe. This page notices by itself when it is done'; note.dataset.tone = 'load'; } } };
    w.append(el('h2', '', PLAN.name), el('p', 'lead', `More room, for ${PLAN.price}. Everything here stays free without it.`));
    const t = el('table', 'room'), row = (tag, ...c) => { const r = el('tr'); for (const x of c) r.append(el(tag, '', String(x))); t.append(r); }; row('th', 'Room for', 'Free', PLAN.name); for (const [k, n] of ROOM) row('td', n, PLAN.limits.free[k], PLAN.limits.plus[k]); w.append(t, note, act);
    sec('How it goes', el('p', '', `${PLAN.price}, tax included. It goes on from month to month until you cancel. You can cancel at any time in two presses; it then runs to the end of the month you have paid for, and what you made stays.`), el('p', '', 'Changed your mind? Within the first 14 days you get your money back.'));
    { const p = el('p', 'fine', 'Stripe takes the payment; Open World never gets your card number. '), link = (t, u) => { const a = el('a', '', t); a.href = u; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }; if (cfg.terms) p.append(link('Terms and who sells it', cfg.terms), '. '); p.append(link('What is kept about you', H.privacy()), '.'); w.append(p); }
    paint(); subs.add(paint); box.replaceChildren(w); w.dataset.up = '1'; if (me.user && !S.now) S.ask(); };
  S.part = () => { const s = S.now; return s && s.plus ? [el('p', '', state(s)), manageLink('Change or cancel it')] : [el('p', '', `More room, for ${PLAN.price}.`), btn('See what it gives', () => OW.profile.open('plus'), 'quiet')]; };

  /* Whoever deletes the account while the subscription goes on would go on paying for nothing: so it has to be cancelled first */
  S.leave = async () => { const r = await call('DELETE'); if (r.status === 409) { const e = new Error(`say:${PLAN.name} still goes on. Cancel it first, under ${PLAN.name} in the menu. Then press again`); e.first = true; throw e; } if (!r.ok) throw new Error('HTTP ' + r.status); keep(null); };
  if (OW.menu) OW.menu.plus = S.page;
})();
