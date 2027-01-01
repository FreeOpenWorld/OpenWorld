/* Open World: the life of an avatar.

   An avatar (js/avatar.js) lives without anybody steering it, and it decides for itself. Its maker says what it is like, not
   what it does: a few words for its nature, perhaps one wish. The rest is its own. Each morning it wakes in some mood, with
   what it has missed lately (something new, people, air, something to think about), and with the memory of every place it has
   been to: those it took to it goes back to, those it did not it never sees again. Out of that it makes its day.

   Nothing of this is stored or sent about. A day follows from the avatar itself, from the date, from the clock of its town
   and from the days before it, back to the day it moved in, by the rules in this file. So everybody who looks sees the same
   avatar in the same street at the same minute, its life goes on whether or not anybody looks, its journal can be read back to
   the first page, and a thousand of them cost the database no more than one read each. Chance is drawn from its own name and
   the date. The slider for the hour moves its day as it moves the sun.

   The avatar, as far as this file needs it:
   { id, lat, lon                         its front door
     born                                 the day it moved in there (days since 1970)
     day: { up, bed, work: [9, 17] | null, days: [1, 2, 3, 4, 5] }     the hours it leans to; 0 is Sunday
     work: { n, lat, lon } | null         where it works; null: at home, if it works at all
     nature: [ids of NATURES]
     ways: { out, far, talk, plan }       0 to 4 each, from its nature (L.ways)
     goes: [kinds]                        what its likings lead it to
     wish: { t, k } | null                a wish its maker gave it, and the kind of place that serves it
     haunts: [{ k, n, lat, lon }]         the places round its home it may find: k is one of KINDS
     stops: [{ n, lat, lon } | null, ...] where it takes the tram or the bus: near home, near work
     has: [kinds of furniture] | null     what stands in its home, as far as it matters for an evening
     likes: [words], dog: true | false,
     grown: [{ d, w, g }]                 what it has come to like since, from talking with people (js/mind.js): the day, the subject,
                                          and the kind of place that goes with it, or ''. It counts from the next day on, so no page changes }

   OW.life.KINDS, NATURES         the kinds of places one can go to; what an avatar can be like
   OW.life.day(a, D)              its whole day number D (days since 1970), from getting up to the next getting up:
                                  [{ from, to (minutes since midnight), stay: { n, lat, lon, home, k }, doing }, or
                                   { from, to, go: [place, place], by: 'foot' | 'ride' }]
                                  brief: a short break in something longer. why, times, taste: how it came to be there
   OW.life.at(a, ms, off)         what it does at a moment: { it, m, D, u: how far through it, list }; off: seconds the
                                  clock of the place is ahead of Greenwich
   OW.life.warm(a, ms, off, spare) reads its life up to that moment, for at most so many milliseconds; true once it is there
   OW.life.say(it)                that in words
   OW.life.tell(a, D, o)          the page of its journal for that day: [{ m, text, it, lat, lon, n }]; o.until: the minute up to
                                  which the day has gone, o.off: as in at(), for what it saw of the sun and the moon
   OW.life.fond(a, D)             the places it has taken to by then: [{ n, k, lat, lon, times }]
   OW.life.haunts(goes, pois, a)  the places round its home, from what the map tile has                                  */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo, L = (OW.life = {}), DAY = 1440, PACE = 1.25; // metres a second, on foot
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  /* a number from 0 to 1 that is always the same for the same words */
  const h01 = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h = Math.imul(h ^ (h >>> 15), 2246822519); h = Math.imul(h ^ (h >>> 13), 3266489917); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  L.h01 = h01;
  /* a sentence that holds a word cut short, as they come out of a copy of somebody's data, is not one to say aloud */
  L.whole = s => typeof s === 'string' && !/\S(?:…|\.{3})/.test(s);

  /* ---- where one can go. [what the choice is called, minutes, opens, closes, in the open, what the map calls it, what one does there, what it is good for] ---- */
  const K = (name, time, open, shut, outside, map, does, feeds) => ({ name, time, open: open * 60, shut: shut * 60, outside, map, does, feeds });
  const KINDS = (L.KINDS = {
    park: K('parks and gardens', 50, 6.5, 21.5, true, /^(?:park|garden|nature_reserve|common|recreation_ground)$/, 'In the open air', 'air'),
    cafe: K('cafés', 45, 7.5, 19.5, false, /^(?:cafe|coffee|coffee_shop|ice_cream|bakery|confectionery|tea)$/, 'Over a coffee', 'folk'),
    food: K('restaurants', 70, 11.5, 22.5, false, /^(?:restaurant|fast_food|food_court|canteen|biergarten)$/, 'Eating out', 'folk'),
    pub: K('pubs and bars', 95, 17, 24, false, /^(?:pub|bar|beer|nightclub)$/, 'In company', 'folk'),
    library: K('libraries and bookshops', 80, 9, 19, false, /^(?:library|books|bookshop)$/, 'Among books', 'mind'),
    museum: K('museums and galleries', 90, 10, 18, false, /^(?:museum|gallery|art_gallery|arts_centre)$/, 'Looking at an exhibition', 'mind'),
    stage: K('theatres, cinemas and concerts', 130, 17.5, 23.5, false, /^(?:theatre|cinema|concert_hall|music_venue|opera|music)$/, 'At a performance', 'mind'),
    sport: K('sports', 70, 7, 22, false, /^(?:sports_centre|fitness_centre|fitness_station|swimming_pool|swimming|stadium|pitch|ice_rink|climbing|golf|golf_course|track|horse_riding)$/, 'Doing sport', 'air'),
    run: K('a run', 45, 6, 21.5, true, null, 'Out for a run', 'air'),
    play: K('playgrounds', 45, 9, 19, true, /^playground$/, 'At the playground', 'folk'),
    shop: K('shops and markets', 30, 8, 20, false, /^(?:supermarket|marketplace|mall|department_store|convenience|greengrocer|florist|gift|clothes|clothing_store|grocery|farm)$/, 'Shopping', 'larder'),
    view: K('sights and viewpoints', 35, 8, 21, true, /^(?:viewpoint|attraction|monument|memorial|ruins|castle|fountain)$/, 'Looking about', 'air'),
    learn: K('courses and lectures', 90, 9, 20.5, false, /^(?:college|university|language_school|music_school|community_centre)$/, 'At a course', 'mind'),
    other: K('places of its own', 60, 8, 22, false, null, 'There for a while', 'mind'),
  });
  /* where nobody's avatar goes by itself, whatever the map calls it: its owner can still show it any place */
  L.NOT = /\bweed\b|cannab|marihuan|marijuan|\bhemp|konop[ií]|\b(?:cbd|thc|hhc)\b|kratom|head ?shop|grow ?shop|vap(?:e|ing|or)\b|tobacco|tab[aá]k|erotic|\bsex\b|sex ?shop|\bstrip ?(?:club|bar)|striptease|escort|casino|kasino|\bbet(?:s|ting)?\b|gambl|\bguns?\b|weapon|zbran[eě]|pawn ?shop/i;
  L.kindOf = p => { if (L.NOT.test(`${p.n || ''} ${p.s || ''} ${p.c || ''}`)) return ''; for (const k in KINDS) if (KINDS[k].map && (KINDS[k].map.test(p.s || '') || KINDS[k].map.test(p.c || ''))) return k; return ''; };
  L.isStop = p => /^(?:tram_stop|bus_stop|station|subway|halt|subway_entrance|bus_station)$/.test(p.s || '') || /^(?:railway|bus)$/.test(p.c || '');
  /* how far from home it goes by itself, for each step of "goes far" */
  const REACH = (L.REACH = [450, 900, 1600, 3200, 9000]);

  /* ---- what it is like: [name, what that does to its ways, what cannot go with it] ---- */
  const NATURES = (L.NATURES = {
    curious: ['Curious', { far: 1.4, out: 0.5 }, ''], calm: ['Calm', { out: -0.4, plan: 0.6 }, 'restless'], sociable: ['Sociable', { talk: 2, out: 0.7 }, 'shy'], shy: ['Shy', { talk: -2, out: -0.3 }, 'sociable'],
    restless: ['Restless', { out: 1.4, far: 0.8, plan: -1 }, 'calm homely'], homely: ['Homely', { out: -1.2, far: -1 }, 'restless'], orderly: ['Orderly', { plan: 2 }, 'dreamy'], dreamy: ['Dreamy', { plan: -2 }, 'orderly'], early: ['Early bird', {}, 'late'], late: ['Night owl', {}, 'early'],
  });
  L.natures = l => { const out = []; for (const n of Array.isArray(l) ? l : []) if (typeof n === 'string' && Object.prototype.hasOwnProperty.call(NATURES, n) && !out.includes(n) && !out.some(o => NATURES[o][2].split(' ').includes(n)) && out.length < 3) out.push(n); return out; };
  L.ways = l => { const w = { out: 2, far: 2, talk: 2, plan: 2 }; for (const n of L.natures(l)) for (const k in NATURES[n][1]) w[k] += NATURES[n][1][k]; for (const k in w) w[k] = Math.round(clamp(w[k], 0, 4)); return w; };

  /* ---- words for what it does ---- */
  const DOES = { asleep: 'Asleep', wash: 'In the bathroom', make: 'Making breakfast', rise: 'Having breakfast', ready: 'Getting ready to go out', desk: 'At its desk', job: 'Working at home', study: 'Reading', cook: 'Cooking', eat: 'Eating at home', read: 'Reading', music: 'Listening to music', film: 'Watching a film', piano: 'Playing the piano', dance: 'Dancing by itself', window: 'Looking out of the window', plants: 'Watering the plants', tidy: 'Putting things in order', drink: 'Getting something to drink', journal: 'Writing its journal', work: 'At work', lunch: 'At lunch', wait: 'Waiting to get on', dog: 'Out with the dog' };
  L.DOES = DOES;
  L.say = it => { if (!it) return ''; if (it.says) return it.says; /* with a visitor (js/folk.js) */ if (it.run) return it.go[1].home ? 'Running home' : 'Out for a run'; if (it.go) return `${it.by === 'ride' ? 'On the way' : 'On foot'} ${it.go[1].home ? 'home' : 'to ' + (it.go[1].n || 'somewhere')}`; const s = it.stay, w = DOES[it.doing] || (KINDS[it.doing] ? KINDS[it.doing].does : ''); return it.about && it.doing === 'study' ? `Reading about ${it.about}` : s.home || !s.n || it.doing === 'dog' ? w : `${w}, ${s.n}`; };
  /* where in its home it is while it does that, and how: a thing that stands there, and a pose (js/figure.js) */
  L.SPOT = { asleep: ['bed', 'lie'], wash: ['bath', 'busy'], make: ['kitchen', 'busy'], rise: ['table', 'eat'], ready: ['door', 'stand'], desk: ['desk', 'type'], job: ['desk', 'type'], study: ['desk', 'read'], cook: ['kitchen', 'busy'], eat: ['table', 'eat'], read: ['sofa', 'read'], music: ['sofa', 'lounge'], film: ['film', 'lounge'], piano: ['piano', 'type'], dance: ['floor', 'dance'], window: ['window', 'stand'], plants: ['plant', 'busy'], tidy: ['shelf', 'busy'], drink: ['kitchen', 'stand'], journal: ['desk', 'type'] };

  const far = (p, q) => G.distance(p.lat, p.lon, q.lat, q.lon);
  /* minutes from one place to another: on foot, by tram further off, by train between towns */
  const walk = d => (d * 1.3) / PACE / 60, ride = d => (d < 30000 ? 4 + (d * 1.3) / 300 : Math.min(600, 25 + d / 1700));
  const home = a => ({ n: 'home', lat: a.lat, lon: a.lon, home: true });
  const is = (a, n) => !!a.nature && a.nature.includes(n);

  /* ---- how it gets up ----
     Its mood is a slow wave with a ripple on it: low is a day it would rather have slept through, high one that is too short */
  const mood = (a, D) => { const k = Math.floor(D / 4), u = D / 4 - k, s = u * u * (3 - 2 * u), v = h01(`${a.id}|wave|${k}`) * (1 - s) + h01(`${a.id}|wave|${k + 1}`) * s; return clamp(v * 0.65 + h01(`${a.id}|${D}|mood`) * 0.4 - 0.02, 0, 1); };
  L.mood = mood;
  /* now and then it takes a working day for itself */
  const off = (a, D) => !(a.day.work && a.day.days.includes((D + 4) % 7)), flees = (a, D) => !off(a, D) && h01(`${a.id}|${D}|off`) < 0.025 + (is(a, 'restless') ? 0.025 : 0) + (is(a, 'dreamy') ? 0.015 : 0) - (is(a, 'orderly') ? 0.02 : 0), free = (a, D) => off(a, D) || flees(a, D);
  /* when it gets up on day D: nearly the same every day for some, and later for all where there is no work to go to */
  const slack = a => (4 - a.ways.plan) * 8, lean = a => (is(a, 'early') ? -55 : is(a, 'late') ? 55 : 0);
  const rise = (a, D) => clamp(a.day.up * 60 + (a.nature ? lean(a) * (free(a, D) ? 1 : 0.4) : 0) + (h01(`${a.id}|${D}|up`) - 0.35) * slack(a) * 1.4 + (free(a, D) ? 25 + slack(a) : 0) - (mood(a, D) - 0.5) * 24, 1, DAY - 1);

  /* ---- what it remembers ----
     seen: how often it was at each place, and when last. last: when it last had something new, people, air, something to think
     about, something in the larder. kind: when it last was at a place of that kind. week: where it was on that day of the week, if it liked it there */
  const blank = () => ({ seen: new Map(), last: {}, kind: {}, week: {}, heard: 0 }), copy = m => ({ seen: new Map(m.seen), last: { ...m.last }, kind: { ...m.kind }, week: { ...m.week }, heard: m.heard || 0 }); /* heard: the day of the last talk that has sent it somewhere */
  /* whether it takes to a place shows when it is there for the first time, and stays so */
  const taste = (a, h) => { const v = h01(`${a.id}|taste|${h.k}|${h.n}`), t = (a.goes || []).includes(h.k) ? 0.18 : 0; return clamp(v + t, 0, 1); };
  /* of every place, reckoned once: how far it lies from its door and from its work, and whether it will like it */
  const known = new WeakMap(), facts = a => { let m = known.get(a); if (!m) known.set(a, (m = (a.haunts || []).map(h => ({ door: far(h, a), work: a.work ? far(h, a.work) : 1e9, taste: taste(a, h), way: null })))); return m; };
  const SPAN = { new: 5, folk: 4, air: 3, mind: 6, larder: 4 };
  const patience = (a, w) => SPAN[w] * (w === 'new' ? (is(a, 'curious') ? 0.5 : is(a, 'homely') ? 2 : 1) : w === 'folk' ? (is(a, 'sociable') ? 0.5 : is(a, 'shy') ? 2.2 : 1) : w === 'air' ? (is(a, 'restless') ? 0.6 : 1) : w === 'mind' ? (is(a, 'curious') || is(a, 'dreamy') ? 0.7 : 1) : 1);
  const lack = (a, M, D, w) => clamp((D - (M.last[w] ?? D - 2)) / patience(a, w), 0, 1.4);

  /* of a line that holds several things, or was cut short, the first is enough: one reads about one thing */
  const topic = w => { const t = String(w).split(/\s*(?:[,;|]|…|\.{3})\s*/)[0].trim(); return t.length > 2 ? t : String(w); };

  /* ---- one day. M0 is what it remembers that morning; the day hands on what it remembers in the evening. swift: only that is
     wanted, and what it did at home between two outings is passed over ---- */
  function live(a, D, M0, swift = false) {
    const r = k => h01(`${a.id}|${D}|${k}`), loose = slack(a), j = k => (r(k) - 0.5) * 2 * loose, H = home(a), S = [], w = (D + 4) % 7, off1 = free(a, D), grown = (a.grown || []).filter(x => x.d < D), likes = [...(a.likes || []), ...grown.map(x => x.w)], since = grown.filter(x => D - x.d < 10).pop() /* fresh in its mind */, liking = likes.join(' ').toLowerCase(), M = copy(M0), feel = mood(a, D), has = k => (a.has ? a.has.includes(k) : null), about1 = facts(a);
    const up = rise(a, D), end = DAY + rise(a, D + 1); let bed = a.day.bed * 60 + (a.nature ? lean(a) : 0); if (bed < a.day.up * 60 + 60) bed += DAY; bed = clamp(bed + j('bed') * 1.2, up + 300, end - 120); let t = up, at = H;
    const stay = (until, place, doing, more) => { if (until - t > 0.4) { if (!swift || !place.home) S.push({ from: t, to: until, stay: place, doing, ...more }); t = until; } at = place; };
    const leg = (to, by, time, more) => { S.push({ from: t, to: t + time, go: [at, to], by, ...more }); t += time; at = to; };
    const near = p => (a.stops || []).filter(s => s && far(s, p) < 900).sort((x, y) => far(x, p) - far(y, p))[0];
    const route = (p, q) => { const d = far(p, q); if (d < 2300) return { time: walk(d) }; const x = near(p), y = near(q); if (x && far(x, p) > 20) return { x, y: y && y !== x ? y : null, time: walk(far(x, p)) + 3 + ride(d) + (y && y !== x ? walk(far(y, q)) : 0) }; return { time: ride(d), hop: true }; };
    const go = (to, more) => { if (far(at, to) < 12) { at = to; return; } const q = route(at, to); if (q.x) { leg(q.x, 'foot', walk(far(at, q.x)), more); stay(t + 3, q.x, 'wait'); const y = q.y || to; leg(y, 'ride', ride(far(at, y)), more); if (q.y) leg(to, 'foot', walk(far(at, to)), more); } else leg(to, q.hop ? 'ride' : 'foot', q.time, more); };
    const takes = to => (far(at, to) < 12 ? 0 : route(at, to).time);

    /* at home. What it does with an hour of its own is its choice, among what its home has: no film without a television */
    const ate = {}, done = new Map(), about = since ? topic(since.w) : likes.length ? topic(likes[Math.floor(h01(`${a.id}|about|${Math.floor((D + h01(a.id) * 9) / 9)}`) * likes.length)]) : ''; /* what it is busy with changes every nine days */
    const PLEASURES = [['read', 1 + (/book|read|liter|poet|novel|histor/.test(liking) ? 1 : 0) + (is(a, 'calm') ? 0.5 : 0)], ['film', has('tv') === false ? 0 : has('tv') || /film|cinema|movie|serie|netflix/.test(liking) ? 1.1 + (/film|cinema|movie|serie|netflix/.test(liking) ? 0.6 : 0) : 0], ['music', 0.8 + (/music|song|jazz|guitar|spotify|concert|vinyl/.test(liking) ? 1.2 : 0)], ['piano', has('piano') ? 1.6 : 0], ['study', about ? 0.7 + (is(a, 'curious') ? 0.4 : 0) : 0], ['window', 0.25 + (is(a, 'dreamy') ? 0.8 : 0)], ['tidy', 0.25 + (is(a, 'orderly') ? 0.8 : 0)], ['plants', has('plant') === false ? 0 : 0.35 + (/plant|garden|flower|botan/.test(liking) ? 0.8 : 0)], ['dance', feel > 0.7 ? 0.5 + (is(a, 'restless') ? 0.5 : 0) : 0]];
    const LONG = { read: 75, film: 105, music: 60, piano: 45, study: 70, window: 12, tidy: 22, plants: 12, dance: 9 };
    const wants = (k, room) => { let best = 'read', most = -1; for (const [d, v] of PLEASURES) { if (!v || (d === 'film' && (t < 1020 || room < 60))) continue; const s = v * (0.35 + r(`w${k}${d}`)) * (1 - 0.7 * Math.min(1, done.get(d) || 0)) * ((d === 'film' || d === 'study' || d === 'dance') && r('fancy' + d) < 0.55 ? 0.4 : 1) * (LONG[d] > room + 25 ? 0.5 : 1); if (s > most) { most = s; best = d; } } done.set(best, (done.get(best) || 0) + 1); return best; };
    /* something long, with a short break in it now and then: nobody sits still for two hours */
    const spell = (until, doing, more) => { let n = 0; while (until - t > 62) { const s = `${doing}${Math.floor(t)}`; stay(t + 34 + r('sit' + s) * 22, H, doing, more); stay(t + 2.2 + r('up' + s) * 2, H, r('brk' + s) < 0.6 ? 'drink' : 'window', { brief: true }); if (n++ > 20) break; } stay(until, H, doing, more); };
    const indoors = (until, leaving) => {
      if (swift) { t = Math.max(t, until); at = H; return; } const stop = leaving ? until - Math.min(7, Math.max(0, (until - t) / 3)) : until; let n = 0;
      if (t < up + 1) { if (stop - t > 12) stay(t + 8 + r('wash') * 4, H, 'wash'); if (stop - t > 16) stay(t + 6 + r('make') * 4, H, 'make'); if (stop - t > 4) stay(Math.min(stop, t + 16 + r('rise') * 10), H, 'rise'); ate.b = 1; }
      while (stop - t > 0.4 && n++ < 40) {
        const meal = !ate.l && t >= 725 && t < 815 ? 'l' : !ate.d && t >= 1090 && t < 1235 ? 'd' : '';
        if (meal && stop - t > 34) { ate[meal] = 1; stay(t + 16 + r('cook' + meal) * 16, H, 'cook'); stay(Math.min(stop, t + 20 + r('eat' + meal) * 14), H, 'eat'); continue; }
        const next = Math.min(stop, ...[!ate.l && t < 725 ? 735 + r('noon1') * 30 : 1e9, !ate.d && t < 1090 ? 1100 + r('six') * 45 : 1e9]), room = next - t; if (room < 6) { stay(Math.max(next, t + 0.5), H, 'window'); continue; }
        const d = wants(n + '|' + Math.floor(t / 90), room), long = Math.min(room, LONG[d] * (0.75 + r('long' + d + n) * 0.6)); spell(room - long < 12 ? next : t + long, d, d === 'study' ? { about } : null); }
      if (leaving) { if (until - t > 0.4) stay(until, H, 'ready'); t = Math.max(t, until); } };
    const paws = (when, k) => { /* a dog wants out, whatever else the day brings */ if (!a.dog || (at !== H && !at.home)) return; const p = (a.haunts || []).filter(h => (h.k === 'park' || h.k === 'play') && far(H, h) < 900).sort((x, y) => far(H, x) - far(H, y))[0] || { n: '', ...spot(H, r('dog' + k) * 360, 160 + r('dogs' + k) * 120) }; const need = walk(far(H, p)) * 2 + 9; if (when < t || when + need > end - 150) return; indoors(when, true); go(p, { dog: true }); stay(t + 9, p, 'dog', { dog: true }); go(H, { dog: true }); M.last.air = D - 1; };
    /* having been somewhere */
    const been = new Set(), visited = (h, k) => { const s = M.seen.get(k), n = (s ? s[0] : 0) + 1; been.add(k); M.seen.set(k, [n, D]); if (n === 1) M.last.new = D; const f = (KINDS[h.k] || {}).feeds; if (f) M.last[f] = D; M.kind[h.k] = D; const v = about1[k].taste; if (v > 0.6) M.week[w] = k; else if (M.week[w] === k) delete M.week[w]; return { times: n, taste: v }; };

    const fled = flees(a, D);
    if (!off1) {
      const w0 = a.day.work[0] * 60 + j('w0') * 0.35; let w1 = a.day.work[1] * 60; if (w1 <= a.day.work[0] * 60) w1 += DAY; w1 += j('w1') * 0.8 - (r('early') < 0.09 && w1 - w0 > 360 ? 70 + r('early1') * 80 : 0); w1 = Math.min(w1, bed - 45); const W = a.work && far(a.work, H) > 25 ? { n: a.work.n, lat: a.work.lat, lon: a.work.lon, work: true } : null, leave = w0 - (W ? takes(W) : 0);
      if (a.dog && leave - up > 75) paws(up + 34, 'am'); if (leave > t) indoors(leave, !!W); if (W) go(W);
      const lunchAt = (a.haunts || []).map((h, k) => ({ h, k })).filter(({ h, k }) => (h.k === 'food' || h.k === 'cafe') && (W ? about1[k].work : about1[k].door) < 900 && !((M.seen.get(k) || [0])[0] && about1[k].taste < 0.22)), noon = 730 + r('noon') * 50 + j('noon') * 0.5;
      if (w1 - w0 > 300 && noon > t + 45 && noon < w1 - 80 && lunchAt.length && r('lunch') < 0.2 + 0.17 * a.ways.out) { const f = lunchAt.map(x => ({ ...x, s: ((M.seen.get(x.k) || [0])[0] ? about1[x.k].taste : 0.45 + 0.3 * lack(a, M, D, 'new')) + r('lunch' + x.k) * 0.5 })).sort((x, y) => y.s - x.s)[0], back = at; if (W) stay(noon, at, 'work'); else spell(noon, 'job'); const P = place(f.h); go(P); ate.l = 1; stay(t + 28 + r('long') * 22, P, 'lunch', { why: 'lunch', ...visited(f.h, f.k) }); go(back); }
      if (w1 > t) { if (W) stay(w1, at, 'work'); else { if (!ate.l && w1 > 800 && t < 720) { spell(732 + r('noon2') * 30, 'job'); ate.l = 1; stay(t + 18, H, 'cook'); stay(t + 24, H, 'eat'); } if (w1 > t) spell(w1, 'job'); } }
    } else paws(up + 47, 'am');

    /* going out: how often, and where to, is what it feels like and what it has missed */
    const count = Math.max(0, Math.floor([0, 0.6, 1.2, 1.9, 2.8][a.ways.out] + (off1 && a.ways.out ? 0.9 : 0) + (feel - 0.5) * 0.9 + (fled ? 0.8 : 0) + r('n'))), reach = REACH[a.ways.far] * 1.15; let first = true;
    for (let i = 0; i < count; i++) {
      const start = off1 && first ? Math.max(t + 5, 600 + r('begin') * 90 + j('begin')) : !first ? t + 40 + r('rest' + i) * 110 : t + (r('straight') < 0.55 ? 0 : 60 + r('later') * 60), fresh = lack(a, M, D, 'new') * (0.4 + 0.15 * a.ways.far);
      const open = []; (a.haunts || []).forEach((h, k) => { const q = KINDS[h.k]; if (!q || been.has(k) || (at.home ? about1[k].door : Math.min(about1[k].door, far(h, at))) >= reach) return; const n = (M.seen.get(k) || [0])[0]; if (n && about1[k].taste < 0.22) return; const way = at === H ? (about1[k].way ??= takes(h)) : takes(h), arrive = start + way; if (arrive >= q.open - 25 && arrive + Math.min(25, q.time / 2) < q.shut && arrive + 25 + walk(about1[k].door) < bed) open.push({ h, k, way }); }); if (!open.length) continue;
      let pick = null; const fade = (d, w) => (d === undefined ? 0 : Math.exp(-(D - d) / w)); for (const x of open) { const q = KINDS[x.h.k], s = M.seen.get(x.k), miss = lack(a, M, D, q.feeds), wish = a.wish && a.wish.k === x.h.k ? 0.7 * clamp((D - (M.last.wish ?? D - 7)) / 7, 0, 1) : 0, habit = M.week[w] === x.k ? 0.15 * a.ways.plan : 0, like = (a.goes || []).includes(x.h.k) || grown.some(g => g.g === x.h.k) ? 0.2 : 0, heard = since && since.g && since.g === x.h.k && M.heard < since.d ? 0.8 : 0, old = s ? about1[x.k].taste * 0.5 - 0.75 * fade(s[1], 3.5) - 0.015 * Math.min(12, s[0]) : fresh * 0.75, whim = r(`whim${i}|${x.k}`) * (0.45 + 0.08 * (4 - a.ways.plan)), score = miss * 0.6 + wish + habit + like + heard + old + whim - 0.3 * Math.min(1, about1[x.k].door / reach) - 0.4 * fade(M.kind[x.h.k], 2);
        if (!pick || score > pick.score) pick = { ...x, score, why: x.h.k === 'other' && !s ? 'told' : heard ? 'heard' : wish > 0.5 ? 'wish' : habit > 0.25 ? 'habit' : !s && fresh > 0.45 ? 'new' : miss > 0.75 ? q.feeds : s && about1[x.k].taste > 0.6 ? 'again' : like && whim < 0.4 ? 'like' : 'whim', gone: D - (M.last[!s && fresh > 0.45 ? 'new' : q.feeds] ?? D - 2) }; }
      /* on the way it may think better of it, and stay at something that lies there */
      if (pick.way > 9 && r('turn' + i) < 0.03 * (5 - a.ways.plan)) { const q0 = pick, by = open.find(x => x.k !== q0.k && x.way > 3 && x.way < q0.way * 0.8 && far(at, x.h) + far(x.h, q0.h) < 1.2 * far(at, q0.h)); if (by) pick = { ...by, why: 'instead', gone: 0, instead: q0.h.n }; }
      const q = KINDS[pick.h.k], P = place(pick.h), note = { why: pick.why, gone: pick.gone, ...(pick.instead ? { instead: pick.instead } : {}), ...(pick.why === 'heard' ? { topic: topic(since.w) } : {}) }; if (pick.why === 'wish') M.last.wish = D; if (pick.why === 'heard') M.heard = since.d; first = false;
      if (start - t > 20 && !at.home) go(H); if (at.home && start > t) indoors(start, true); else if (start > t) stay(start, at, S.length ? S[S.length - 1].doing : 'work');
      const run = pick.h.k === 'run'; if (run) { /* out and round and home, faster than others walk */ const far1 = spot(H, r('way' + i) * 360, Math.min(reach, 700 + r('len' + i) * 900)), side = { n: 'a run', ...far1 }; if (!at.home) go(H); Object.assign(note, visited(pick.h, pick.k)); leg(side, 'foot', (far(at, side) * 1.3) / 2.7 / 60, { run: true, ...note }); leg(H, 'foot', (far(at, H) * 1.3) / 2.6 / 60, { run: true }); continue; }
      go(P); if (t < q.open) stay(q.open, P, pick.h.k, note); Object.assign(note, visited(pick.h, pick.k)); const long = q.time * (0.6 + r('time' + i) * 0.5 + note.taste * 0.45); if (/^(?:food|pub)$/.test(pick.h.k) && t > 1020) ate.d = 1; if (pick.h.k === 'food' && t < 900) ate.l = 1; stay(Math.min(t + long, q.shut, bed - takesHome(P) - 5), P, pick.h.k, note);
    }
    function takesHome(p) { return far(p, H) < 2300 ? walk(far(p, H)) : ride(far(p, H)) + 14; }
    if (!at.home) go(H); if (a.dog) paws(Math.max(t + 5, Math.min(bed - 70, 1230 + j('pm'))), 'pm');
    if (swift) return { after: M };
    if (bed > t) { const w0 = bed - 9, n0 = w0 - 13; if (n0 > t + 4) { indoors(n0, false); stay(w0, H, 'journal'); } else if (w0 > t) indoors(w0, false); stay(bed, H, 'wash'); }
    stay(Math.max(end, t + 60), H, 'asleep'); S[S.length - 1].to = end; const list = sound(S, end); return { list, after: M, feel, fled, up, bed };
  }
  const place = h => ({ n: h.n, lat: h.lat, lon: h.lon, k: h.k }), spot = (p, a, d) => { const q = G.dest(p.lat, p.lon, a, d); return { lat: q[0], lon: q[1] }; };
  /* a day that runs over (a long evening far from home) must still end before the next begins */
  const sound = (l, end) => { const out = []; for (const s of l) { if (s.from >= end - 1) break; out.push(s.to > end ? { ...s, to: end } : s); } return out; };

  /* ---- day after day ----
     A day is worked out from the one before it, back to the day it moved in; after more than a year, back to one of some
     hundred days ago, always the same one for the same day, so that a page once read never changes. What was worked out is kept as long as the avatar is */
  const books = new WeakMap(), STEP = 200, from = (a, D) => { const b = a.born > 0 ? a.born : D - (D % 28); return D <= b ? D : b + STEP * Math.max(0, Math.floor((D - b) / STEP) - 1); };
  const page = (a, D) => {
    let b = books.get(a); if (!b) books.set(a, (b = { pages: new Map(), mem: new Map() })); const had = b.pages.get(D); if (had) return had; const s = from(a, D); let k = D, M = null; while (k > s && !(M = b.mem.get(s + '|' + k))) k--; if (!M) { k = s; M = blank(); }
    for (; k < D; k++) { M = live(a, k, M, true).after; if ((k + 1 - s) % 8 === 0 || k + 1 === D) b.mem.set(s + '|' + (k + 1), M); } const p = live(a, D, M); b.pages.set(D, p); if (b.pages.size > 12) for (const x of b.pages.keys()) if (b.pages.size > 8 && x !== D) b.pages.delete(x); return p; };
  L.day = (a, D) => page(a, D).list; L.page = page;
  const when = (a, ms, off) => { const now = ms / 60000 + off / 60; let D = Math.floor(now / DAY), m = now - D * DAY; if (m < rise(a, D)) { D--; m += DAY; } return [D, m]; };
  /* Somebody who has lived here for a year has a year to be read before one knows what it does today. That is done in small pieces (js/folk.js), none longer than
     spare milliseconds; true once it has come to this day */
  L.warm = (a, ms, off, spare = 4) => { const [D] = when(a, ms, off); let b = books.get(a); if (!b) books.set(a, (b = { pages: new Map(), mem: new Map() })); if (b.pages.has(D)) return true; const s = from(a, D), t0 = performance.now(); let k = D, M = null; while (k > s && !(M = b.mem.get(s + '|' + k))) k--; if (!M) { k = s; M = blank(); } while (k < D) { if (performance.now() - t0 > spare) { b.mem.set(s + '|' + k, M); return false; } M = live(a, k, M, true).after; k++; } b.mem.set(s + '|' + k, M); return true; };
  L.at = (a, ms, off) => {
    const [D, m] = when(a, ms, off);
    const list = page(a, D).list; let it = list[list.length - 1]; for (const s of list) if (m >= s.from && m < s.to) { it = s; break; }
    return { it, m, D, u: clamp((m - it.from) / Math.max(0.01, it.to - it.from), 0, 1), list };
  };
  /* How far a time zone is ahead of Greenwich at that moment, in seconds; null if the browser knows none of that name. An avatar lives by the clock of its own town, also
     while its maker reads about it from another country. Worked out once in a quarter of an hour */
  const zones = new Map();
  L.off = (zone, ms) => { if (!zone) return null; const h = Math.floor(ms / 900000), had = zones.get(zone); if (had && had.h === h) return had.v; let v = null; try { const p = {}; for (const x of new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(new Date(ms))) p[x.type] = +x.value; v = Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(ms / 1000) * 1000) / 60000) * 60; if (!(Math.abs(v) <= 54000)) v = null; } catch (e) { v = null; } if (zones.size > 60) zones.clear(); zones.set(zone, { h, v }); return v; };
  /* the day of a moment, counted since 1970, by the clock of a town: shortly after midnight in Prague it is tomorrow already, though not yet in Greenwich. Where the town's clock is not known it goes by the sun */
  L.date = (ms, zone, lon = 0) => Math.floor((ms / 1000 + (L.off(zone, ms) ?? Math.round(lon / 15) * 3600)) / 86400);
  L.clock = m => { const v = ((Math.round(m) % DAY) + DAY) % DAY; return `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`; };
  /* the day as a short list to read: what follows on from the same thing is one line, a short break or a minute's wait is none */
  L.lines = list => { const out = []; for (const it of list) { if (it.brief || it.doing === 'wait' || it.doing === 'ready' || it.doing === 'wash' || it.doing === 'make' || (it.go && it.to - it.from < 1.5)) continue; /* two steps to the café next door are no line of their own */ const text = L.say(it), z = out[out.length - 1]; if (z && z.text === text) { z.to = it.to; continue; } out.push({ from: it.from, to: it.to, text, it }); } return out; };

  /* ---- its journal ----
     A page is written from the day as it was, in its own words: short ones. Which of several ways to say a thing it takes is drawn
     from the date, so a page reads the same for everybody and always. Until is the minute up to which the day has gone */
  const NTH = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'], WEEK = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  /* how high the sun stands, in degrees, and how full the moon is (0 to 1), good enough for a journal */
  const sun = (ms, lat, lon) => { const d = ms / 864e5 - 10957.5, R = Math.PI / 180, g = (357.529 + 0.98560028 * d) * R, q = 280.459 + 0.98564736 * d, l = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R, e = 23.439 * R, ra = Math.atan2(Math.cos(e) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(e) * Math.sin(l)), st = ((280.46062 + 360.98564737 * d + lon) % 360) * R, H = st - ra, f = lat * R; return Math.asin(Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(H)) / R; }, moon = ms => { const p = (((ms / 864e5 - 10962.76) / 29.530589) % 1 + 1) % 1; return (1 - Math.cos(p * 2 * Math.PI)) / 2; };
  L.sun = sun;
  L.tell = (a, D, { until = Infinity, off = null } = {}) => {
    const p = page(a, D), l = p.list, out = [], T = L.clock, day = (D + 4) % 7;
    /* of several ways to say a thing it takes them in turn, so that no two days running sound alike */
    const used = {}, one = (k, ...x) => x[(D + Math.floor(h01(`${a.id}|say|${k}`) * x.length) + (used[k] = (used[k] ?? -1) + 1)) % x.length], put = (it, text, more) => { if (text && it.from <= until) out.push({ m: it.from, to: it.to, text, it, ...(it.stay ? { lat: it.stay.lat, lon: it.stay.lon, n: it.stay.home ? '' : it.stay.n } : {}), ...more }); };
    const morning = p.feel < 0.2 ? one('m0', 'Slept badly.', 'Did not want to get up.', 'A slow start.', 'Nothing wanted to begin today.') : p.feel < 0.45 ? one('m1', 'No hurry.', 'Coffee first.', 'A quiet morning.', 'Lay awake a while and listened to the street.', 'Porridge.') : p.feel < 0.8 ? one('m2', 'Slept well.', 'A clear head.', 'Breakfast at the table, for once.', 'Up, and glad of it.', 'Sang while I made the coffee.') : one('m3', 'Wide awake.', 'Up before the alarm.', 'Full of ideas.', 'Today I could walk to the sea.');
    put(l[0], [a.born === D ? 'My first day here.' : a.born && D - a.born === 7 ? 'I have lived here for a week.' : a.born && D - a.born === 30 ? 'A month already.' : a.born && D > a.born && (D - a.born) % 365 === 0 ? `I have lived here for ${(D - a.born) / 365 === 1 ? 'a year' : (D - a.born) / 365 + ' years'}.` : '', morning, p.fled ? one('f', 'I am not going to work. I want the day for myself.', 'I took the day off.') : ''].filter(Boolean).join(' '));
    const spare = new Map(); let dog = false, worked = false, told = 0;
    const evening = () => { const top = [...spare.values()].sort((x, y) => y.n - x.n).slice(0, 2); spare.clear(); if (!top.length || top[0].n < 14) return; const about = top.map(x => x.about).find(Boolean), A = { read: one('r', 'Read.', 'Read until my eyes were tired.', 'A book, and tea.', 'Forty pages.', 'Read the same page three times.'), film: one('v', 'A film.', 'A film. I fell asleep before the end.', 'An old film.', 'A film. I am still thinking about it.', 'Half a film.'), music: one('u', 'Music, and nothing else.', 'Listened to music.', 'The same record twice.', 'Music, loud.'), piano: one('p', 'Played the piano.', 'The piano. Badly, but with pleasure.', 'Scales, then something of my own.'), study: about ? one('s', `Read about ${about}.`, `${about.charAt(0).toUpperCase() + about.slice(1)}: the more I read, the less I know.`, `Could not stop reading about ${about}.`) : 'Read.', window: one('w', 'Sat at the window.', 'Watched the street.', 'Did nothing, and liked it.'), tidy: one('i', 'Put things in order.', 'Threw out half a drawer.'), plants: 'Watered the plants.', dance: one('e', 'Danced. Nobody saw.', 'Danced in the kitchen.'), cook: one('c', 'Cooked.', 'Cooked something simple.', 'Burnt the onions.', 'Tried a new recipe.') }, w = top.map(x => A[x.k]).filter(Boolean); if (w.length) put(top[0].it, (told++ ? w.slice(0, 1) : w).join(' ')); };
    const sky = it => { if (off === null || !KINDS[it.doing] || !KINDS[it.doing].outside) return ''; const at = m => (D * DAY + m) * 60000 - off * 1000, h0 = sun(at(it.from), it.stay.lat, it.stay.lon), h1 = sun(at(it.to), it.stay.lat, it.stay.lon); return h0 > -0.8 && h1 <= -0.8 ? one('z', 'Saw the sun go down.', 'Stayed until the sun was gone.') : h0 <= -0.8 && h1 > -0.8 ? 'The sun came up while I was there.' : h1 < -8 && moon(at(it.from)) > 0.97 ? 'A full moon.' : h1 < -8 ? one('y', 'It was dark already.', '', '') : ''; };
    for (const it of l) {
      if (it.from > until) break; if (it.go) { if (it.dog) { if (!dog) { put(it, one('d', 'Out with the dog.', 'The dog wanted out.', 'Round the block with the dog.', 'The dog knew the way.')); dog = true; } continue; } if (it.run && !it.go[1].home) { put(it, `Ran ${((far(it.go[0], it.go[1]) * 2.6) / 1000).toFixed(1)} km.${it.times === 1 ? ' My first run here.' : ''}`, { lat: it.go[1].lat, lon: it.go[1].lon, n: '' }); continue; } if (it.go[1].home || it.go[0].home) evening(); continue; }
      const s = it.stay, k = it.doing; if (s.home) { if (k === 'job') { if (!worked) { const end = [...l].reverse().find(x => x.doing === 'job'); put(it, `Worked at home${end.to <= until ? ` until ${T(end.to)}` : ''}.`); worked = true; } continue; } if (k === 'asleep') { evening(); put(it, one('b', 'To bed.', 'Lights out.', 'Enough for today.', 'Tired.')); continue; } if (/^(?:wash|make|rise|ready|drink|journal|eat)$/.test(k) || it.brief) continue; const q = spare.get(k) || { k, n: 0, it, about: it.about }; q.n += it.to - it.from; spare.set(k, q); continue; }
      if (k === 'work') { if (!worked) { const end = [...l].reverse().find(x => x.doing === 'work'); put(it, `At work${end.to <= until ? ` until ${T(end.to)}` : ''}, ${s.n}.${end.to <= until && a.day.work && end.to < a.day.work[1] * 60 - 50 + (a.day.work[1] < a.day.work[0] ? DAY : 0) ? ' Left early.' : ''}`); worked = true; } continue; }
      if (k === 'wait' || k === 'dog' || !it.times) continue; const n = s.n, x = it.times, open = KINDS[k === 'lunch' ? 'food' : k], out1 = open && open.outside, kind = s.k || k;
      const again = x > 10 ? (out1 ? one('o' + n, '', 'Something is different every time.', '') : one('o' + n, 'They know me there by now.', '', '')) : x > 1 ? (x > 4 && !out1 && /^(?:cafe|food|pub|shop|library)$/.test(kind) ? one('o' + n, `They know me there by now.`, `For the ${NTH[x]} time.`, '') : one('o' + n, `For the ${NTH[x]} time.`, `My ${NTH[x]} time there.`, '')) : it.taste > 0.6 ? one('t1', 'I will come back.', 'My kind of place.', 'I could have stayed longer.', 'Why did nobody tell me?') : it.taste < 0.22 ? one('t0', 'Once is enough.', 'Not for me.', 'I left soon.') : one('t2', 'It was all right.', '', 'We will see.', '');
      const gone = it.gone > 2 && it.gone < 60 ? it.gone : 0, SAID = { lunch: `Lunch at ${n}.`, instead: `I set out for ${it.instead} and stayed at ${n} instead.`, told: `Somebody told me about ${n}, so I went to see.`, heard: `We had talked about ${it.topic}, so I went to ${n}.`, new: one('n', gone ? `${gone} days without anything new, so I went to ${n}.` : `I wanted to see something new: ${n}.`, `I had never been to ${n}.`, `A first look at ${n}.`), again: one('a', `Back at ${n}.`, `${n} again.`, `${n}. I like it there.`), folk: one('g', `I wanted people around me: ${n}.`, `I did not want to be alone, so I went to ${n}.`, gone ? `Had not talked to anybody in ${gone} days. ${n}.` : `${n}, for the company.`), air: one('h', `I needed air. ${n}.`, `Out to ${n}, just to be outside.`, `${n}. My legs wanted it.`), mind: one('q', `Something to think about: ${n}.`, `To ${n}, with an empty head.`), larder: one('l', `Nothing left in the kitchen: ${n}.`, `Shopping at ${n}.`, `Bread and apples from ${n}.`), wish: `“${a.wish ? a.wish.t : ''}”: that is why I went to ${n}.`, habit: one('j', `${WEEK[day]}s are for ${n}.`, `${n}, as on every ${WEEK[day]}.`), like: one('k', `I felt like it: ${n}.`, `To ${n}.`), whim: one('x', `No reason. I just went to ${n}.`, `Walked, and ended up at ${n}.`, `To ${n}.`) };
      put(it, [SAID[it.why] || `To ${n}.`, again, sky(it)].filter(Boolean).join(' '));
    }
    if (until < l[l.length - 1].from) evening(); return out.sort((x, y) => x.m - y.m); };
  /* what it has in mind for the next day, if anything: said on the evening before */
  L.next = (a, D) => { const p = page(a, D + 1), x = p.list.find(s => s.stay && !s.stay.home && s.times && s.why !== 'lunch'); return p.fled ? 'Tomorrow I will not go to work. I have not told anybody yet.' : !x ? 'Tomorrow I stay in.' : x.times === 1 ? 'Tomorrow I want to see something new.' : `Tomorrow I want to go to ${x.stay.n}.`; };
  /* the places it has taken to: where it has been more than once, or liked it at once */
  L.fond = (a, D) => { if (a.born > 0 && D < a.born) return []; /* before it moved in there was nothing to take to */ const M = page(a, D).after; return [...M.seen].map(([k, [times]]) => ({ ...(a.haunts || [])[k], times })).filter(h => h.n && h.k !== 'run' && taste(a, h) >= 0.45).sort((x, y) => y.times - x.times || taste(a, y) - taste(a, x)); };

  /* ---- the places it may find round its home: of every kind the nearest few, more of what its likings lead it to, and not three of
     a kind next door to each other ---- */
  L.haunts = (goes, pois, a, most = 10, wide = false) => {
    const H = home(a), W = a.work, reach = REACH[a.ways.far], by = new Map(), seen = new Set(), kinds = wide ? [...goes, ...Object.keys(KINDS).filter(k => !goes.includes(k) && KINDS[k].map && k !== 'play')] : goes;
    for (const p of pois) { const k = L.kindOf(p); if (!k || !kinds.includes(k) || !p.n) continue; const d = Math.min(far(p, H), W && far(W, H) > 1500 && (k === 'food' || k === 'cafe') ? far(p, W) * 1.2 : 1e9), key = k + p.n; if (d > reach || d < 15 || seen.has(key)) continue; seen.add(key); if (!by.has(k)) by.set(k, []); by.get(k).push({ k, n: p.n, lat: +p.lat.toFixed(6), lon: +p.lon.toFixed(6), d: d * (0.75 + 0.5 * h01(`${a.id}|${p.n}`)) }); }
    for (const l of by.values()) l.sort((x, y) => x.d - y.d || (x.n < y.n ? -1 : 1)); const out = [], rounds = wide ? 9 : 4; for (let n = 0; n < rounds && out.length < most; n++) for (const k of kinds) { if (wide && n > 3 && !goes.includes(k)) continue; const l = by.get(k) || [], x = l.find(p => !out.includes(p) && out.every(o => o.k !== k || far(o, p) > 60)); if (x && out.length < most) out.push(x); }
    if (goes.includes('run')) out.unshift({ k: 'run', n: 'a run', lat: a.lat, lon: a.lon, d: 0 }); return out.slice(0, most).map(({ d, ...p }) => p);
  };
  L.stop = (pois, p) => { let best = null, bd = 900; for (const q of pois) if (L.isStop(q) && q.n) { const d = far(q, p); if (d < bd && d > 20) { bd = d; best = q; } } return best ? { n: best.n, lat: +best.lat.toFixed(6), lon: +best.lon.toFixed(6) } : null; };
  L.far = far;
})();
