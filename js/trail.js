/* Open World: what happened just before.

   A fault can only be mended if it can be found again, and nobody remembers which button came before which. So this page remembers it for a
   report (js/report.js): the last buttons that were pressed and the last errors it noticed itself, with how many seconds ago.

   It is kept in the memory of this page and nowhere else: not in the browser's storage, not on any server. It goes along with a report only,
   after its sender has seen it, and only if he leaves it in. It holds the names of our own buttons, layers and pages. What somebody has
   called his own things, whom he writes to and whatever he types is never looked at: a button that carries such a name is "a button".

   This file runs as one of the first, so that it hears the errors of all the others.

   OW.trail.step(text)    one step more. Whoever calls it uses our own words only
   OW.trail.slip(text)    something went wrong
   OW.trail.told()        { steps, slips }: lines such as "-12 s  Walk along", the oldest first */
(function () {
  'use strict';
  if (!window.OW) return; const OW = window.OW, steps = [], slips = [], now = () => performance.now(), A = (OW.trail = {});
  const add = (list, most, text) => { const t = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 240), last = list[list.length - 1]; if (!t) return; if (last && last.t === t) { last.n++; last.at = now(); return; } list.push({ t, at: now(), n: 1 }); if (list.length > most) list.shift(); };
  A.step = t => add(steps, 16, t); A.slip = t => add(slips, 8, t);
  A.told = () => { const say = l => l.map(x => `${x.at ? '-' + Math.max(0, Math.round((now() - x.at) / 1000)) : ''} s  ${x.t}${x.n > 1 ? ` (${x.n} times)` : ''}`); return { steps: say(steps), slips: say(slips) }; };

  /* ---- errors: those nobody caught, and those the page caught itself and wrote down ----
     Of an address only the name of our own file is told */
  const plain = s => String(s).replace(/https?:\/\/[^\s)'"]*\/((?:js|layers|data)\/[\w.-]+)(?:\?[^\s:)]*)?/g, '$1').replace(/(https?:\/\/[^\s/)'"]+)[^\s)'"]*/g, '$1').replace(/blob:\S+/g, 'a worker');
  addEventListener('error', e => { if (e.target && e.target !== window && e.target.src) return A.slip('did not arrive: ' + plain(e.target.src)); if (e.message) A.slip(plain(e.message) + (e.filename ? ` (${plain(e.filename)}:${e.lineno})` : '')); }, true);
  addEventListener('unhandledrejection', e => { const r = e.reason; A.slip(plain((r && (r.message || r)) || 'a promise nobody kept')); });
  addEventListener('securitypolicyviolation', e => A.slip(`held back: ${e.violatedDirective} ${plain(e.blockedURI || '')}`));
  for (const k of ['warn', 'error']) { const was = console[k]; console[k] = function (...a) { try { if (/^THREE\.\w+: (?:\w+ extension not supported|Program Info Log: .*\bwarning X\d)/s.test(a.join(' '))) return was.apply(console, a); /* no fault: only what this device cannot do, or what Windows remarks about a program that runs */ A.slip(plain(a.map(x => (x instanceof Error ? x.message : typeof x === 'string' ? x : '')).filter(Boolean).join(' '))); } catch (e) { /* then without it */ } return was.apply(console, a); }; }

  /* ---- buttons: by the words we wrote on them ---- */
  const OURS = new Set('Begin|Enter|Skip|Back|Continue|On foot|Flying|By car|Walk|Fly|Drive|Now|Something new|New|Menu|Search with filters|All|Sights|People|Left by visitors|Houses to walk into|Places|Yours|Show all|Show more|Layers|All off|Close|Leave|Rooms|Walk along|Its journal|Its house|Go in|Meet it|Take me there|Listen|Stop|More|From above|Switch it on|Switch it off|Where I am now|Say something here|Sign in|Sign out|Start|Back to the world|North up|One floor up|One floor down|Rise|Sink|How to move|What you can do|Play the day|All journals|Near here|Newest|Surprise me|Weave something in|Send|Not now'.split('|'));
  const ITS = { who: 'Menu', pageMenu: 'Menu', fresh: 'Something new', go: 'Begin', cando: 'What you can do' }; /* these carry a number, or somebody's name */
  const called = b => { if (ITS[b.id]) return ITS[b.id];
    const own = (b.getAttribute('aria-label') || b.textContent || '').replace(/[→×\s]+/g, ' ').trim(), page = b.closest('#profIn') ? (document.getElementById('profIn').dataset.tab || '') : '';
    if (b.closest('#index')) return 'Menu: ' + (b.dataset.id || (OURS.has(own) ? own : 'an entry')); const row = b.closest('#post .row'); if (row) { const n = row.querySelector('.switch span'); return row.classList.contains('own') ? 'a layer of their own' : `Layer: ${n ? n.textContent : ''}${b.classList.contains('tune') ? ', about it' : b.getAttribute('aria-checked') === 'true' ? ', off' : ', on'}`; }
    if (b.closest('#rail')) return 'Height: ' + own.split(',')[0]; const n = OURS.has(own) ? own : /^(?:Enter|Something new|New)\b/.test(own) ? own.split(' ')[0] : ''; if (n) return (page ? `Page ${page}: ` : b.closest('#card') ? 'Card: ' : '') + n; if (b.closest('#places')) return 'a place from the search';
    return page ? `Page ${page}: a button` : b.closest('#card') ? 'Card: a button' : b.id ? 'Button ' + b.id : b.closest('dialog') ? 'a button in ' + b.closest('dialog').id : 'a button'; };
  addEventListener('click', e => { try { const b = e.target && e.target.closest && e.target.closest('button, [role=button], summary, select, input[type=range]'); if (b && !b.closest('.reporting')) A.step(called(b)); } catch (x) { /* a step less */ } }, true);
  addEventListener('keydown', e => { if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || /^(?:INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || '')) return; const k = { KeyF: 'walk or fly', KeyG: 'the car', KeyN: 'north up', KeyM: 'the menu', Escape: 'close' }[e.code]; if (k) A.step('Key: ' + k); }, true);
  document.addEventListener('visibilitychange', () => A.step(document.hidden ? 'went away' : 'came back')); addEventListener('offline', () => A.step('the line was gone')); addEventListener('online', () => A.step('the line was back'));
})();
