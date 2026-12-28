/* Open World: the day of an avatar.

   An avatar (js/avatar.js) lives without anybody steering it. It sleeps, gets up, goes to work on the days it works, eats
   somewhere, goes out as often and as far as is its way, and comes home. What it does is not stored and not sent about: it
   follows from the avatar itself, from the date, and from the clock of the place it lives in, by the few rules in this
   file. So everybody who looks sees the same avatar in the same street at the same minute, nobody has to be there for its
   day to go on, and a thousand of them cost the database no more than one read each. The slider for the hour moves their
   day as it moves the sun.

   Chance is drawn from the avatar's own name in the database and the date. Whoever keeps to a plan does the same things at
   nearly the same time; whoever does not is somewhere else every day.

   The avatar, as far as this file needs it:
   { id, lat, lon                         its front door
     day: { up, bed, work: [9, 17] | null, days: [1, 2, 3, 4, 5] }     hours of the clock; 0 is Sunday
     work: { n, lat, lon } | null         where it works; null: at home, if it works at all
     ways: { out, far, talk, plan }       0 to 4 each
     haunts: [{ k, n, lat, lon }]         the places it goes to: k is one of KINDS
     stops: [{ n, lat, lon } | null, ...] where it takes the tram or the bus: near home, near work
     likes: [words], dog: true | false }

   OW.life.KINDS                  the kinds of places one can go to: what they are called, when they are open, how long one stays
   OW.life.day(a, D)              its whole day number D (days since 1970), from getting up to the next getting up:
                                  [{ from, to (minutes since midnight), stay: { n, lat, lon, home, k }, doing }, or
                                   { from, to, go: [place, place], by: 'foot' | 'ride' }]
   OW.life.at(a, ms, off)         what it does at a moment: { it, m, D, u: how far through it, list }; off: seconds the
                                  clock of the place is ahead of Greenwich
   OW.life.say(it)                that in words
   OW.life.haunts(goes, pois, a)  places of these kinds round its home, from what the map tile has: the start of a list   */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, L = (OW.life = {}), DAY = 1440, PACE = 1.25; // metres a second, on foot
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  /* a number from 0 to 1 that is always the same for the same words */
  const h01 = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h = Math.imul(h ^ (h >>> 15), 2246822519); h = Math.imul(h ^ (h >>> 13), 3266489917); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  L.h01 = h01;

  /* ---- where one can go. [what the choice is called, minutes, opens, closes, in the open, what the map calls it, what one does there] ---- */
  const K = (name, time, open, shut, outside, map, does) => ({ name, time, open: open * 60, shut: shut * 60, outside, map, does });
  const KINDS = (L.KINDS = {
    park: K('parks and gardens', 50, 6.5, 21.5, true, /^(?:park|garden|nature_reserve|common|recreation_ground)$/, 'In the open air'),
    cafe: K('cafés', 45, 7.5, 19.5, false, /^(?:cafe|coffee|coffee_shop|ice_cream|bakery|confectionery|tea)$/, 'Over a coffee'),
    food: K('restaurants', 70, 11.5, 22.5, false, /^(?:restaurant|fast_food|food_court|canteen|biergarten)$/, 'Eating out'),
    pub: K('pubs and bars', 95, 17, 24, false, /^(?:pub|bar|beer|nightclub)$/, 'In company'),
    library: K('libraries and bookshops', 80, 9, 19, false, /^(?:library|books|bookshop)$/, 'Among books'),
    museum: K('museums and galleries', 90, 10, 18, false, /^(?:museum|gallery|art_gallery|arts_centre)$/, 'Looking at an exhibition'),
    stage: K('theatres, cinemas and concerts', 130, 17.5, 23.5, false, /^(?:theatre|cinema|concert_hall|music_venue|opera|music)$/, 'At a performance'),
    sport: K('sports', 70, 7, 22, false, /^(?:sports_centre|fitness_centre|fitness_station|swimming_pool|swimming|stadium|pitch|ice_rink|climbing|golf|golf_course|track|horse_riding)$/, 'Doing sport'),
    run: K('a run', 45, 6, 21.5, true, null, 'Out for a run'),
    play: K('playgrounds', 45, 9, 19, true, /^playground$/, 'At the playground'),
    shop: K('shops and markets', 30, 8, 20, false, /^(?:supermarket|marketplace|mall|department_store|convenience|greengrocer|florist|gift|clothes|clothing_store|grocery|farm)$/, 'Shopping'),
    view: K('sights and viewpoints', 35, 8, 21, true, /^(?:viewpoint|attraction|monument|memorial|ruins|castle|fountain)$/, 'Looking about'),
    learn: K('courses and lectures', 90, 9, 20.5, false, /^(?:college|university|language_school|music_school|community_centre)$/, 'At a course'),
    other: K('places of its own', 60, 8, 22, false, null, 'There for a while'),
  });
  L.kindOf = p => { for (const k in KINDS) if (KINDS[k].map && (KINDS[k].map.test(p.s || '') || KINDS[k].map.test(p.c || ''))) return k; return ''; };
  L.isStop = p => /^(?:tram_stop|bus_stop|station|subway|halt|subway_entrance|bus_station)$/.test(p.s || '') || /^(?:railway|bus)$/.test(p.c || '');
  /* how far from home it goes by itself, for each step of "goes far" */
  const REACH = (L.REACH = [450, 900, 1600, 3200, 9000]);

  /* ---- words for what it does ---- */
  const DOES = { asleep: 'Asleep', rise: 'Getting up, and breakfast', ready: 'Getting ready to leave', desk: 'At its desk at home', job: 'At work, at its desk at home', cook: 'Cooking', eat: 'Eating at home', read: 'Reading on the sofa', music: 'Listening to music', film: 'Watching a film', window: 'Looking out of the window', work: 'At work', lunch: 'At lunch', wait: 'Waiting to get on', dog: 'Out with the dog' };
  L.DOES = DOES;
  L.say = it => { if (!it) return ''; if (it.run) return it.go[1].home ? 'Running home' : 'Out for a run'; if (it.go) return `${it.by === 'ride' ? 'On the way' : 'On foot'} ${it.go[1].home ? 'home' : 'to ' + (it.go[1].n || 'somewhere')}`; const s = it.stay, w = DOES[it.doing] || (KINDS[it.doing] ? KINDS[it.doing].does : ''); return s.home || !s.n || it.doing === 'dog' ? w : `${w}, ${s.n}`; };
  /* where in its home it is while it does that, and how */
  L.SPOT = { asleep: ['bed', 'lie'], rise: ['table', 'sit'], ready: ['door', 'stand'], desk: ['desk', 'sit'], job: ['desk', 'sit'], cook: ['kitchen', 'stand'], eat: ['table', 'sit'], read: ['sofa', 'sit'], music: ['sofa', 'sit'], film: ['sofa', 'sit'], window: ['window', 'stand'] };

  /* ---- one day ---- */
  const far = (p, q) => G.distance(p.lat, p.lon, q.lat, q.lon);
  /* minutes from one place to another: on foot, by tram further off, by train between towns */
  const walk = d => (d * 1.3) / PACE / 60, ride = d => (d < 30000 ? 4 + (d * 1.3) / 300 : Math.min(600, 25 + d / 1700));
  const home = a => ({ n: 'home', lat: a.lat, lon: a.lon, home: true });
  /* when it gets up on day D: nearly the same every day for some, and later for all where there is no work to go to */
  const slack = a => (4 - a.ways.plan) * 8, free = (a, D) => !(a.day.work && a.day.days.includes((D + 4) % 7));
  const rise = (a, D) => a.day.up * 60 + (h01(`${a.id}|${D}|up`) - 0.35) * slack(a) * 1.4 + (free(a, D) ? 25 + slack(a) : 0);
  L.day = (a, D) => {
    const r = k => h01(`${a.id}|${D}|${k}`), loose = slack(a), j = k => (r(k) - 0.5) * 2 * loose, H = home(a), S = [], w = (D + 4) % 7, off = free(a, D), likes = (a.likes || []).join(' ').toLowerCase();
    const up = rise(a, D), end = DAY + rise(a, D + 1); let bed = a.day.bed * 60; if (bed < a.day.up * 60 + 60) bed += DAY; bed = clamp(bed + j('bed') * 1.2, up + 300, end - 120); let t = up, at = H;
    const stay = (until, place, doing, more) => { if (until - t > 0.4) { S.push({ from: t, to: until, stay: place, doing, ...more }); t = until; } at = place; };
    const leg = (to, by, time, more) => { S.push({ from: t, to: t + time, go: [at, to], by, ...more }); t += time; at = to; };
    const near = p => (a.stops || []).filter(s => s && far(s, p) < 900).sort((x, y) => far(x, p) - far(y, p))[0];
    const route = (p, q) => { const d = far(p, q); if (d < 2300) return { time: walk(d) }; const x = near(p), y = near(q); if (x && far(x, p) > 20) return { x, y: y && y !== x ? y : null, time: walk(far(x, p)) + 3 + ride(d) + (y && y !== x ? walk(far(y, q)) : 0) }; return { time: ride(d), hop: true }; };
    const go = (to, more) => { if (far(at, to) < 12) { at = to; return; } const q = route(at, to); if (q.x) { leg(q.x, 'foot', walk(far(at, q.x)), more); stay(t + 3, q.x, 'wait'); const y = q.y || to; leg(y, 'ride', ride(far(at, y)), more); if (q.y) leg(to, 'foot', walk(far(at, to)), more); } else leg(to, q.hop ? 'ride' : 'foot', q.time, more); };
    const takes = to => (far(at, to) < 12 ? 0 : route(at, to).time);
    /* at home it does what the hour asks for, and otherwise what it likes */
    const evening = /film|cinema|movie|serie|netflix/.test(likes) ? 'film' : /music|song|jazz|piano|guitar|spotify|concert/.test(likes) ? 'music' : 'read', idle = k => ['read', evening, 'desk', 'window', evening][Math.floor(r('idle' + k) * 5)];
    const indoors = (until, last) => { const wants = [[0, up + 38, 'rise'], [735, 765, 'cook'], [765, 800, 'eat'], [1110, 1145, 'cook'], [1145, 1180, 'eat'], [1180, 1e9, evening]]; let n = 0;
      while (until - t > 0.4) { const x = wants.find(q => t >= q[0] && t < q[1]), next = Math.min(until, x ? x[1] : 1e9, ...wants.map(q => q[0]).filter(v => v > t + 1), x ? 1e9 : t + 55 + r('span' + n) * 60); stay(Math.min(until, Math.max(t + 1, next)), H, x ? x[2] : idle(Math.floor(t / 60)), null); n++; } if (last && S.length && S[S.length - 1].stay && S[S.length - 1].stay.home && S[S.length - 1].to - S[S.length - 1].from > 14) { const z = S[S.length - 1]; S.push({ ...z, from: z.to - 8, doing: last }); z.to -= 8; } };
    const paws = (when, k) => { /* a dog wants out, whatever else the day brings */ if (!a.dog || at !== H && !at.home) return; const p = (a.haunts || []).filter(h => (h.k === 'park' || h.k === 'play') && far(H, h) < 900).sort((x, y) => far(H, x) - far(H, y))[0] || { n: '', ...spot(H, r('dog' + k) * 360, 160 + r('dogs' + k) * 120) }; const need = walk(far(H, p)) * 2 + 9; if (when < t || when + need > end - 150) return; indoors(when, null); go(p, { dog: true }); stay(t + 9, p, 'dog', { dog: true }); go(H, { dog: true }); };

    if (!off) {
      const w0 = a.day.work[0] * 60 + j('w0') * 0.35; let w1 = a.day.work[1] * 60; if (w1 <= a.day.work[0] * 60) w1 += DAY; w1 = Math.min(w1 + j('w1') * 0.8, bed - 45); const W = a.work && far(a.work, H) > 25 ? { n: a.work.n, lat: a.work.lat, lon: a.work.lon, work: true } : null, leave = w0 - (W ? takes(W) : 0);
      if (a.dog && leave - up > 75) paws(up + 32, 'am'); if (leave > t) indoors(leave, W ? 'ready' : null); if (W) go(W);
      const lunchAt = (a.haunts || []).filter(h => (h.k === 'food' || h.k === 'cafe') && far(h, at) < 900), noon = 730 + r('noon') * 50 + j('noon') * 0.5;
      if (w1 - w0 > 300 && noon > t + 45 && noon < w1 - 80 && lunchAt.length && r('lunch') < 0.2 + 0.17 * a.ways.out) { const f = lunchAt[Math.floor(r('where') * lunchAt.length)], back = at; stay(noon, at, W ? 'work' : 'job'); go(place(f)); stay(t + 28 + r('long') * 22, place(f), 'lunch'); go(back); }
      if (w1 > t) stay(w1, at, W ? 'work' : 'job');
    } else paws(up + 45, 'am');

    /* going out: how often is its way, where to are its places */
    const count = Math.floor([0, 0.6, 1.2, 1.9, 2.8][a.ways.out] + (off && a.ways.out ? 0.9 : 0) + r('n')), reach = REACH[a.ways.far] * 1.15; let been = new Set();
    for (let i = 0; i < count; i++) {
      const start = off && !i ? Math.max(t + 5, 600 + r('begin') * 90 + j('begin')) : i ? t + 40 + r('rest' + i) * 110 : t + (r('straight') < 0.55 ? 0 : 60 + r('later') * 60);
      const open = (a.haunts || []).map((h, k) => ({ h, k })).filter(({ h, k }) => { const q = KINDS[h.k]; if (!q || been.has(k)) return false; const arrive = start + takes(h); return Math.min(far(h, H), far(h, at)) < reach && arrive >= q.open - 25 && arrive + Math.min(25, q.time / 2) < q.shut && arrive + 25 + walk(far(h, H)) < bed; }); if (!open.length) continue;
      const usual = h01(`${a.id}|${w}|${i}`), pick = open[Math.floor((r('habit' + i) < a.ways.plan / 4.6 ? usual : r('pick' + i)) * open.length)], q = KINDS[pick.h.k], P = place(pick.h); been.add(pick.k);
      if (start - t > 20 && !at.home) go(H); if (at.home && start > t) indoors(start, start - t > 30 ? 'ready' : null); else if (start > t) stay(start, at, S.length ? S[S.length - 1].doing : 'work');
      const run = pick.h.k === 'run'; if (run) { /* out and round and home, faster than others walk */ const far1 = spot(H, r('way' + i) * 360, Math.min(reach, 700 + r('len' + i) * 900)), side = { n: 'a run', ...far1 }; if (!at.home) go(H); leg(side, 'foot', (far(at, side) * 1.3) / 2.7 / 60, { run: true }); leg(H, 'foot', (far(at, H) * 1.3) / 2.6 / 60, { run: true }); continue; }
      go(P); if (t < q.open) stay(q.open, P, pick.h.k); const long = q.time * (0.7 + r('time' + i) * 0.7); stay(Math.min(t + long, q.shut, bed - takesHome(P) - 5), P, pick.h.k);
    }
    function takesHome(p) { return far(p, H) < 2300 ? walk(far(p, H)) : ride(far(p, H)) + 14; }
    if (!at.home) go(H); if (a.dog) paws(Math.max(t + 5, Math.min(bed - 70, 1230 + j('pm'))), 'pm'); if (bed > t) indoors(bed, null); stay(Math.max(end, t + 60), H, 'asleep'); S[S.length - 1].to = end; return S;
  };
  const place = h => ({ n: h.n, lat: h.lat, lon: h.lon, k: h.k }), spot = (p, a, d) => { const q = G.dest(p.lat, p.lon, a, d); return { lat: q[0], lon: q[1] }; };
  /* a day that runs over (a long evening far from home) must still end before the next begins */
  const sound = (l, end) => { const out = []; for (const s of l) { if (s.from >= end - 1) break; out.push(s.to > end ? { ...s, to: end } : s); } return out; };
  const kept = new WeakMap();
  const dayOf = (a, D) => { let m = kept.get(a); if (!m) kept.set(a, (m = new Map())); let l = m.get(D); if (!l) { l = sound(L.day(a, D), DAY + rise(a, D + 1)); m.set(D, l); if (m.size > 4) m.delete(m.keys().next().value); } return l; };
  L.at = (a, ms, off) => {
    const now = ms / 60000 + off / 60; let D = Math.floor(now / DAY), m = now - D * DAY; if (m < rise(a, D)) { D--; m += DAY; }
    const list = dayOf(a, D); let it = list[list.length - 1]; for (const s of list) if (m >= s.from && m < s.to) { it = s; break; }
    return { it, m, D, u: clamp((m - it.from) / Math.max(0.01, it.to - it.from), 0, 1), list };
  };
  /* How far a time zone is ahead of Greenwich at that moment, in seconds; null if the browser knows none of that name. An avatar lives by the clock of its own town, also
     while its maker reads about it from another country. Worked out once in a quarter of an hour */
  const zones = new Map();
  L.off = (zone, ms) => { if (!zone) return null; const h = Math.floor(ms / 900000), had = zones.get(zone); if (had && had.h === h) return had.v; let v = null; try { const p = {}; for (const x of new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(new Date(ms))) p[x.type] = +x.value; v = Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000) / 60000) * 60; if (!(Math.abs(v) <= 54000)) v = null; } catch (e) { v = null; } if (zones.size > 60) zones.clear(); zones.set(zone, { h, v }); return v; };
  L.clock = m => { const v = ((Math.round(m) % DAY) + DAY) % DAY; return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`; };
  /* the day as a short list to read: what follows on from the same thing is one line, and a minute's wait is none */
  L.lines = list => { const out = []; for (const it of list) { if (it.doing === 'wait' || it.doing === 'ready' || (it.go && it.to - it.from < 1.5)) continue; /* two steps to the café next door are no line of their own */ const text = L.say(it), z = out[out.length - 1]; if (z && z.text === text) { z.to = it.to; continue; } out.push({ from: it.from, to: it.to, text, it }); } return out; };

  /* ---- places to begin with: of every kind it likes the nearest few, and not three of a kind next door to each other ---- */
  L.haunts = (goes, pois, a, most = 10) => {
    const H = home(a), W = a.work, reach = REACH[a.ways.far], by = new Map(), seen = new Set();
    for (const p of pois) { const k = L.kindOf(p); if (!k || !goes.includes(k) || !p.n) continue; const d = Math.min(far(p, H), W && far(W, H) > 1500 && (k === 'food' || k === 'cafe') ? far(p, W) * 1.2 : 1e9), key = k + p.n; if (d > reach || d < 15 || seen.has(key)) continue; seen.add(key); if (!by.has(k)) by.set(k, []); by.get(k).push({ k, n: p.n, lat: +p.lat.toFixed(6), lon: +p.lon.toFixed(6), d: d * (0.75 + 0.5 * h01(`${a.id}|${p.n}`)) }); }
    for (const l of by.values()) l.sort((x, y) => x.d - y.d); const out = []; for (let n = 0; n < 4 && out.length < most; n++) for (const k of goes) { const l = by.get(k) || [], x = l.find(p => !out.includes(p) && out.every(o => o.k !== k || far(o, p) > 60)); if (x && out.length < most) out.push(x); }
    if (goes.includes('run')) out.unshift({ k: 'run', n: 'a run', lat: a.lat, lon: a.lon, d: 0 }); return out.slice(0, most).map(({ d, ...p }) => p);
  };
  L.stop = (pois, p) => { let best = null, bd = 900; for (const q of pois) if (L.isStop(q) && q.n) { const d = far(q, p); if (d < bd && d > 20) { bd = d; best = q; } } return best ? { n: best.n, lat: +best.lat.toFixed(6), lon: +best.lon.toFixed(6) } : null; };
  L.far = far;
})();
