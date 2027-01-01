/* Open World: Plus, the part one can pay for.

   It is not on sale. `selling` in js/config.js is false: then nobody is offered anything, nobody is asked about, no server is
   spoken to, and everything that works is open to everybody. What stands here is what happens once that word is true; what has
   to be done before is in server/plus/README.md.

   Plus is paid for once and stays. It is no subscription: Open World is a place to set something up and to come back to when one likes, not
   something one uses every day, and whoever has made his things would only pay on for nothing.

   Who has paid only Stripe knows. It tells the small server in server/plus, and this page asks that server about the one who is
   signed in, with the pass Google signed for this browser. The answer is kept in this browser: a server that does not answer takes
   nothing away from anybody who has paid.

   Plus is the group Build, a copy of one's data, and more room (PLAN in js/guide.js holds what and how much, and the price; decided by Ranaji on 1 January 2027, until
   then it was room alone). It is counted in the page and not enforced: what the database itself refuses is only the 150 things of one account. Nobody is ever
   locked out of what they have made: whoever takes the contract back keeps all of it and can change it, and can only not add to it.

   For fourteen days whoever has bought it can take the contract back, on this very page and without a reason. The law asks for that
   button from 2027 on; the money goes back by the keeper's hand, who finds it on his desk.

   OW.plus.on          whether it can be bought
   OW.plus.now         { plus, since, back } of whoever is signed in; null while that is not known. back: when it was taken back
   OW.plus.ask()       asks the server again
   OW.plus.page(box)   its page in the menu
   OW.plus.part()      its part of the page Account
   OW.plus.desk()      promises its part of the keeper's desk: who took the contract back and waits for the money
   OW.plus.leave()     before an account is deleted: has the server forget who bought it                                          */
(function () {
  'use strict';
  const OW = window.OW, me = OW.me, H = OW.help, cfg = OW.plus && typeof OW.plus === 'object' ? OW.plus : {}, PLAN = OW.plan;
  const server = H.web(cfg.server || '').replace(/\/$/, ''), buy = H.web(cfg.buy || ''), S = (OW.plus = { on: !!(OW.selling && server && buy && me && me.can), now: null });
  if (!S.on) return;

  const KEPT = 'openworld.plus', DAY = 86400000, el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x !== undefined) e.textContent = x; return e; }, btn = (t, fn, c = 'act') => { const b = el('button', c, t); b.type = 'button'; b.onclick = fn; return b; };
  const when = t => `${day(t)} at ${new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`, day = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), subs = new Set(), tell = () => { for (const f of [...subs]) f(); };
  const kept = () => { try { const j = JSON.parse(localStorage.getItem(KEPT)); return j && me.user && j.uid === me.user.uid && j.plus === true ? { plus: true, since: +j.since || 0, back: +j.back || 0 } : null; } catch (e) { return null; } };
  const keep = s => { try { if (s && s.plus) localStorage.setItem(KEPT, JSON.stringify({ uid: me.user.uid, ...s })); else localStorage.removeItem(KEPT); } catch (e) { /* then it is asked for each time */ } };
  /* the keeper has everything without paying (js/talk.js), and that is not taken away here */
  const settle = s => { S.now = s; if (s && s.plus) PLAN.mine = 'plus'; else if (s && !(OW.talk && OW.talk.keeper)) PLAN.mine = 'free'; tell(); if (OW.profile && OW.profile.counts) OW.profile.counts(); };
  const call = async (method = 'GET', path = '/plus', body = null) => { const t = await me.token(); if (!t) throw new Error('signed-out'); const end = new AbortController(), late = setTimeout(() => end.abort(), 12000); try { return await fetch(server + path, { method, headers: { Authorization: 'Bearer ' + t, ...(body ? { 'Content-Type': 'application/json' } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}), signal: end.signal, cache: 'no-store' }); } finally { clearTimeout(late); } };
  let going = null; S.ask = () => going || (going = (async () => { const uid = me.user && me.user.uid; if (!uid) return null; try { const r = await call(); if (!r.ok) throw new Error('HTTP ' + r.status); const j = await r.json(), s = { plus: j.plus === true, since: +j.since || 0, back: +j.back || 0 }; if (!me.user || me.user.uid !== uid) return null; keep(s); settle(s); return s; } catch (e) { const k = kept(); if (k && me.user && me.user.uid === uid) settle(k); return k; } })().finally(() => { going = null; }));
  /* asked when somebody signs in, and then every six hours while the page is open. What this browser still knows holds at once */
  let clock = 0; me.watch(u => { clearInterval(clock); S.now = null; if (!u) return tell(); const k = kept(); /* js/talk.js clears the plan of whoever was here before in the same moment, so this waits for it */ Promise.resolve().then(() => { if (k && me.user === u) settle(k); S.ask(); }); clock = setInterval(S.ask, 6 * 3600000); });

  /* Stripe's page opens in a tab of its own and carries the number of the account here, nothing else: that is how Stripe can say afterwards whose it is.
     This page then asks every few seconds until the answer is yes, and says so by itself */
  let waiting = 0; const wait = (() => { let t = 0; return () => { clearInterval(t); waiting = Date.now(); t = setInterval(async () => { if (!waiting || Date.now() - waiting > 20 * 60000 || (S.now && S.now.plus)) { clearInterval(t); waiting = 0; return tell(); } if (document.hidden) return; const s = await S.ask(); if (s && s.plus) { clearInterval(t); waiting = 0; tell(); if (OW.ui && OW.ui.toast) OW.ui.toast('You have Plus. Thank you', 7000); } }, 5000); tell(); }; })();
  const buyLink = () => { const a = el('a', 'act', `Get ${PLAN.name}, ${PLAN.price}`), u = new URL(buy); u.searchParams.set('client_reference_id', me.user.uid); a.href = u.href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.addEventListener('click', wait); return a; };
  const state = s => (s.back ? `You took ${PLAN.name} back on ${when(s.back)}. The money goes back the way you paid it, within 14 days at the latest. Until then you have it still.` : `You have ${PLAN.name}${s.since ? ', since ' + day(s.since) : ''}. It is paid for: nothing renews, and there is nothing to cancel.`);
  /* the last of the fourteen days is a whole one: it ends at midnight, here where the buyer is */
  const last = s => { const d = new Date(s.since + 14 * DAY); d.setHours(23, 59, 59, 999); return +d; }, open = s => !!(s && s.plus && s.since && !s.back && Date.now() <= last(s));

  const ROOM = [['shows', 'Exhibitions'], ['pictures', 'Pictures in each of them'], ['made', 'Things made of words'], ['paths', 'Paths through a life'], ['avatars', 'Avatars'], ['sims', 'Simulations'], ['models', 'Houses and models'], ['versions', 'Versions of each']];
  S.page = box => { const w = el('div', 'account about plus'), sec = (t, ...n) => { const s = el('section'); s.append(el('h3', '', t), ...n); w.append(s); }, act = el('div', 'pair'), note = el('p', 'note'), mind = el('div'); note.setAttribute('role', 'status');
    const paint = () => { if (!w.isConnected && w.parentNode === null && w.dataset.up) return subs.delete(paint); const s = S.now, u = me.user; note.textContent = ''; note.dataset.tone = 'none'; act.replaceChildren();
      if (!u) act.append(btn('Sign in first', () => { OW.profile.close(); OW.weave.enter(() => OW.profile.open('plus')); }));
      else if (s && s.plus) { note.textContent = state(s); note.dataset.tone = ''; }
      else { act.append(buyLink()); if (waiting) { note.textContent = 'Waiting for Stripe. This page notices by itself when it is done'; note.dataset.tone = 'load'; } } act.hidden = !act.firstChild; if (!mind.querySelector('form') && !mind.querySelector('.took')) mind.replaceChildren(...regret(s, paint)); };
    w.append(el('h2', '', PLAN.name), el('p', 'lead', `Build, bring a copy of your data, and have more room, for ${PLAN.price}.`), el('p', '', 'The world and all its layers are free for everybody and stay so, without an account.'));
    { const l = el('ul', 'readlist'); for (const [a, b] of [['Build', 'Houses straight from the architect’s PDF, furniture in their rooms, 3D models, Minecraft builds, cities from Skylines.'], ['A copy of your data', 'What Instagram, Facebook, TikTok, LinkedIn or Spotify hand out about you, as exhibitions, pages, a path and an avatar.'], ['More room', 'For everything you make.']]) { const li = el('li'); li.append(el('b', '', a), ' ' + b); l.append(li); } w.append(l); }
    const t = el('table', 'room'), row = (tag, ...c) => { const r = el('tr'); for (const x of c) r.append(el(tag, '', String(x))); t.append(r); }; row('th', 'Room for', 'Free', PLAN.name); for (const [k, n] of ROOM) row('td', n, k === 'versions' && !PLAN.limits.free.models ? 'None' : PLAN.limits.free[k] || 'None', PLAN.limits.plus[k]); w.append(t, note, act);
    sec('How it goes', el('p', '', `${PLAN.price}, tax included. It is no subscription: nothing renews, and there is nothing to cancel. You have it for as long as Open World exists. It belongs to the account you are signed in with.`));
    sec('If you change your mind', mind);
    { const p = el('p', 'fine', 'Stripe takes the payment; Open World never gets your card number. '), link = (t, u) => { const a = el('a', '', t); a.href = u; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; }; if (cfg.terms) p.append(link('Terms and who sells it', cfg.terms), '. '); p.append(link('What is kept about you', H.privacy()), '.'); w.append(p); }
    paint(); subs.add(paint); box.replaceChildren(w); w.dataset.up = '1'; if (me.user && !S.now) S.ask(); };
  S.part = () => { const s = S.now; return s && s.plus ? [el('p', '', state(s)), el('p', 'fine', 'It belongs to this account. If you delete the account, it is gone with it.'), ...(open(s) ? [btn('If you change your mind', () => OW.profile.open('plus'), 'quiet')] : [])] : [el('p', '', `Build, bring a copy of your data, and have more room, for ${PLAN.price}.`), btn('See what it gives', () => OW.profile.open('plus'), 'quiet')]; };

  /* ---- taking the contract back ----
     Two presses, as the law has it: one that says what this is, then one that confirms, with the name and the address the answer is to go to. What was sent stands
     here at once with the minute it arrived, to be kept as a file; the keeper confirms it by mail as well, and sends the money back in Stripe */
  const regret = (s, again) => { if (!open(s)) return [el('p', '', s && s.back ? 'Your withdrawal has arrived. You need not do anything else.' : s && s.plus ? 'The fourteen days in which it could be taken back are over. If something does not work, write to us.' : 'Within 14 days after you bought it you can take the contract back, on this page and without saying why. You then get all your money back.')];
    const p = el('p', '', `Until ${day(last(s))} you can take the contract back without saying why. You get all your money back, the way you paid it. What you made stays yours.`), b = btn('Withdraw from the contract here', () => b.replaceWith(form(s, again)), 'quiet'); return [p, b]; };
  const form = (s, again) => { const f = el('form', 'one'), field = (t, type, v, auto) => { const l = el('label'), i = el('input'); i.type = type; i.value = v; i.required = true; i.maxLength = type === 'email' ? 120 : 80; i.autocomplete = auto; l.append(el('span', '', t), i); f.append(l); return i; }; f.append(el('p', '', `I take back my contract for Open World ${PLAN.name}, ${PLAN.price}, bought on ${day(s.since)}.`));
    const name = field('Your name', 'text', (me.user && me.user.name) || '', 'name'), mail = field('Your e-mail address, for the confirmation', 'email', '', 'email'), go = el('button', 'act', 'Confirm withdrawal'), note = el('p', 'note'); go.type = 'submit'; note.dataset.tone = 'none'; note.setAttribute('role', 'status'); f.append(go, note);
    f.onsubmit = async e => { e.preventDefault(); const j = { name: name.value.trim(), mail: mail.value.trim() }; go.disabled = true; note.textContent = 'Sending'; note.dataset.tone = 'load'; try { const r = await call('POST', '/back', j); if (!r.ok) throw new Error('HTTP ' + r.status); const a = await r.json(); S.now = { ...S.now, back: +a.back }; keep(S.now); const box = el('div', 'took'), text = `I take back my contract for Open World ${PLAN.name}, ${PLAN.price}, bought on ${day(s.since)}.\n${j.name}, ${j.mail}\nReceived by Open World on ${when(+a.back)}.`; for (const t of text.split('\n')) box.append(el('p', '', t)); box.append(el('p', '', 'The money goes back the way you paid it, within 14 days at the latest. You also get this by mail.'), btn('Keep this as a file', () => { const l = el('a'), u = URL.createObjectURL(new Blob([text + '\n'], { type: 'text/plain' })); l.href = u; l.download = 'open-world-plus-withdrawal.txt'; l.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }, 'quiet')); f.replaceWith(box); if (again) again(); } catch (x) { go.disabled = false; note.textContent = 'That did not go through. Try again in a moment, or write to us: a letter counts as well'; note.dataset.tone = 'warn'; } };
    return f; };
  S.desk = async () => { const r = await call('GET', '/back'); if (!r.ok) return null; const l = ((await r.json()).open || []).filter(x => x && x.payment), box = el('section'); box.append(el('h3', '', l.length ? `${PLAN.name} taken back (${l.length})` : `Nobody has taken ${PLAN.name} back`));
    for (const x of l) { const a = el('article', 'word'), who = el('p', 'who'), acts = el('p', 'does'), link = (t, u) => { const q = el('a', 'quiet', t); q.href = u; q.target = '_blank'; q.rel = 'noopener noreferrer'; return q; }, body = `Your withdrawal from the contract for Open World ${PLAN.name} arrived on ${when(+x.at)}. You get ${PLAN.price.replace(/ once$/, '')} back the way you paid it, within 14 days at the latest.`; who.append(el('b', '', String(x.name)), ' ', el('span', '', `${x.mail}, on ${when(+x.at)}. The money is due by ${day(+x.at + 14 * DAY)}`)); acts.append(link('Confirm it by mail', `mailto:${encodeURIComponent(x.mail)}?subject=${encodeURIComponent(`Open World ${PLAN.name}: your withdrawal has arrived`)}&body=${encodeURIComponent(body)}`), ' ', link('Send the money back in Stripe', 'https://dashboard.stripe.com/payments/' + encodeURIComponent(x.payment))); a.append(who, acts); box.append(a); } return box; };

  /* Whoever deletes the account: the small server forgets it too */
  S.leave = async () => { const r = await call('DELETE'); if (!r.ok) throw new Error('HTTP ' + r.status); keep(null); };
  if (OW.menu) OW.menu.plus = S.page;
})();
