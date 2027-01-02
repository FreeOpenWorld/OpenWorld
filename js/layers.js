/* Open World: the layer registry.
   A layer is one small object. It never touches the engine; it gets a helper called `on`
   and everything it creates through that helper is cleaned up when it is switched off.

   OW.layer({
     id, group, name, about,
     source: ['Name', 'https://...'], licence: '...', personal: true if not free for commercial use,
     go: { lat, lon, agl, heading, pitch, name }   // a good place to see it from
     controls: [{ id, type: 'range'|'choice', label, ... , value }],
     strip: { range: 'its id', play: 'its id' }    // the one setting that stands in the bar while it runs (UI.dial in js/ui.js)
     start(on) { ... }
   })                                                                                         */
(function () {
  'use strict';
  const OW = window.OW, G = OW.geo;
  const L = (OW.layers = { list: [], byId: new Map(), running: new Map(), groups: [] });
  OW.group = g => L.groups.push(g);
  OW.layer = d => { if (OW.commercial && d.personal) return; d.controls = d.controls || []; L.list.push(d); L.byId.set(d.id, d); };

  const friendly = e => { const m = String((e && e.message) || e); if (m.startsWith('say:')) return m.slice(4); /* words meant for the visitor as they are, such as a feed that is too large to read */ if (m === 'once') return 'This list can be fetched once every two hours. Try again later.'; if (/asked too often|429/.test(m)) return 'The source wants a pause. Trying again soon.'; if (/HTTP 5|too-busy|overload/.test(m)) return 'The source is busy. Trying again soon.'; if (/HTTP 4/.test(m)) return 'The source refused the request.'; if (/abort|timeout/i.test(m)) return 'The source is slow. Trying again soon.'; return 'Could not reach the source. Trying again soon.'; };

  class On {
    constructor(def) { this.def = def; this.live = true; this.clean = []; this.frames = []; this.nears = []; this.values = {}; for (const c of def.controls) this.values[c.id] = c.value; this.color = (L.groups.find(g => g.id === def.group) || {}).color || '#000'; this.ac = new AbortController(); this.signal = this.ac.signal; this.note = ''; }
    /* credit a source that changes with the place you are in */
    by(name, url) { const k = name ? name + url : ''; if (k === this.byKey) return; this.byKey = k; this.credit = name ? [name, url] : null; if (OW.ui) OW.ui.credits(); }
    say(text, tone) { if (this.live) { this.note = text; this.tone = tone || ''; if (OW.ui) OW.ui.note(this.def.id, text, tone); } }
    wait(text) { this.waits = text || ''; } /* what it says stays as it is, and the ring in the world says this until it is taken back (js/coming.js) */
    count(n, one, many) { this.n = n; if (OW.ui && OW.ui.empty) OW.ui.empty(this.def.id, !n); /* a layer of fixed things that finds none here steps out of the list for this neighbourhood (js/ui.js) */ this.say(n ? `${n.toLocaleString('en')} ${n === 1 ? one : many || one + 's'}` : `No ${many || one + 's'} here`, n ? '' : 'none'); }
    get(k) { return this.values[k]; }
    onChange(fn) { this.changed = fn; }
    pins(o) { const p = OW.pins.make({ color: this.color, ...o }); this.clean.push(() => p.off()); return p; }
    boards(o) { const b = OW.pins.boards(o); this.clean.push(() => b.off()); return b; }
    drape(o) { const d = OW.world.drape(o); this.draped = (this.draped || 0) + 1; this.clean.push(() => { d.off(); this.draped--; }); return d; } // draped: this layer has laid something on the ground (js/mesh.js steps aside for it)
    json(u, o) { return OW.net.json(u, { signal: this.signal, ...o }); }
    text(u, o) { return OW.net.text(u, { signal: this.signal, ...o }); }
    buffer(u, o) { return OW.net.buffer(u, { signal: this.signal, ...o }); }
    add(obj, lat, lon, h) { OW.view.scene.add(obj); if (lat !== undefined) OW.place(obj, lat, lon, h); this.clean.push(() => { OW.unplace(obj); OW.view.scene.remove(obj); obj.traverse(m => { OW.gfx.dropShadow(m); if (m.geometry && !m.geometry.shared) m.geometry.dispose(); }); }); return obj; }
    frame(fn) { this.frames.push(fn); }
    off(fn) { this.clean.push(fn); }
    /* run now, then every so many seconds; failures are reported and retried */
    every(seconds, fn) { this.jobs = true; let t; const go = async () => { if (!this.live) return; let next = seconds; try { await fn(); this.fails = 0; } catch (e) { if (!this.live) return; this.fails = (this.fails || 0) + 1; console.info('[layer ' + this.def.id + ']', e.message || e); this.say(friendly(e), 'warn'); next = e && e.status === 413 ? 0 : Math.min(seconds || 60, 12 * this.fails); /* too large to read: asking again would only fetch the same again. Switching the layer off and on asks afresh */ } if (this.live && next) t = setTimeout(go, next * 1000); }; go(); this.clean.push(() => clearTimeout(t)); }
    /* run here, and again whenever you have moved far enough; km = radius of interest */
    near(km, fn, { top = 6000, far = 'Come closer to the ground to see this' } = {}) { this.nears.push({ km, fn, top, far, at: null, t: 0, busy: false, fails: 0 }); }
    async pulse(now) {
      const c = OW.cam;
      for (const n of this.nears) {
        if (n.busy || now < n.t) continue;
        if (c.agl > n.top) { if (n.state !== 'high') { n.state = 'high'; this.say(n.far, 'none'); } continue; }
        const km = typeof n.km === 'function' ? n.km(c) : n.km; if (n.at && n.state === 'ok' && G.distance(n.at[0], n.at[1], c.lat, c.lon) < km * 420 && Math.abs(Math.log(km / n.at[2])) < 0.5) continue; if (c.flight || c.speed > km * 700) continue;
        n.busy = true; n.at = [c.lat, c.lon, km]; if (n.state !== 'ok') this.say('Loading', 'load');
        (async () => { try { await n.fn(c.lat, c.lon, km); n.state = 'ok'; n.fails = 0; n.t = performance.now() + 1800; } catch (e) { if (this.live) { n.fails++; n.state = 'bad'; console.info('[layer ' + this.def.id + ']', e.message || e); this.say(friendly(e), 'warn'); n.t = performance.now() + Math.min(60000, 7000 * n.fails); } } n.busy = false; })();
      }
    }
    again() { for (const n of this.nears) { n.at = null; n.t = 0; } }
    /* run now, and again whenever you cross into another country or region: fn(OW.here) */
    where(fn) { const f = () => { if (!this.live) return; try { const p = fn(OW.here); if (p && p.catch) p.catch(e => { if (this.live) { console.info('[layer ' + this.def.id + ']', e.message || e); this.say(friendly(e), 'warn'); } }); } catch (e) { console.warn('[layer ' + this.def.id + ']', e); } }; OW.here.subs.add(f); this.clean.push(() => OW.here.subs.delete(f)); f(); }
    stop() { this.live = false; this.ac.abort(); for (const f of this.clean.reverse()) { try { f(); } catch (e) { console.warn(e); } } }
  }

  L.turnOn = async id => {
    const d = L.byId.get(id); if (!d || L.running.has(id)) return; const on = new On(d); L.running.set(id, on);
    if (OW.ui) OW.ui.row(id); on.say('Loading', 'load');
    if (d.needsWeb && location.protocol === 'file:') { on.say('This source only answers pages that are online', 'warn'); return; }
    try { await d.start(on); if (!on.nears.length && !on.jobs && !on.frames.length && on.note === 'Loading' && !d.quiet) on.say('On'); } catch (e) { console.warn('[layer ' + id + ']', e); on.say(friendly(e), 'warn'); }
  };
  L.turnOff = id => { const on = L.running.get(id); if (!on) return; L.running.delete(id); on.stop(); if (OW.ui) OW.ui.row(id); };
  L.toggle = id => { const on = !L.running.has(id); if (L.hand) L.hand(id, on); /* somebody did that by hand (js/weave.js remembers it for what was woven in) */ return on ? L.turnOn(id) : L.turnOff(id); };
  L.set = (id, k, v) => { const on = L.running.get(id), d = L.byId.get(id); for (const c of d.controls) if (c.id === k) c.value = v; if (on) { on.values[k] = v; if (on.changed) on.changed(k, v); if (OW.ui && OW.ui.dial) OW.ui.dial(id); /* the strip in the bar shows what is set, whoever set it */ } };
  let t = 0;
  L.update = dt => { t += dt; const p = t > 0.35; if (p) t = 0; for (const on of L.running.values()) { for (const f of on.frames) { try { f(dt); } catch (e) { if (!on.warned) { on.warned = 1; console.warn('[layer ' + on.def.id + ']', e); } } } if (p) on.pulse(performance.now()); } };

  /* ---- where on Earth are you? One question to the geocoder names the place on the signpost
          and tells every layer which country's own sources to use. ---- */
  const SEAS = [['Western Mediterranean', 39, 5, 700], ['Tyrrhenian Sea', 40, 12, 300], ['Adriatic Sea', 43, 15.5, 400], ['Ionian Sea', 37.5, 18.5, 350], ['Aegean Sea', 38.5, 25, 320], ['Eastern Mediterranean', 34, 29, 650], ['Black Sea', 43.3, 34.5, 560], ['Baltic Sea', 57.5, 19.5, 620], ['Gulf of Bothnia', 63, 20.5, 330], ['North Sea', 56, 3.5, 520], ['Norwegian Sea', 68, 3, 800], ['Barents Sea', 74, 38, 800], ['Kara Sea', 76, 75, 600], ['Laptev Sea', 76, 125, 500], ['East Siberian Sea', 73, 163, 500], ['Chukchi Sea', 69, -172, 450], ['Beaufort Sea', 73, -140, 550], ['Greenland Sea', 76, -8, 600], ['Labrador Sea', 58, -53, 650], ['Hudson Bay', 60, -85, 600], ['Baffin Bay', 73.5, -67, 500], ['Gulf of Mexico', 25, -90, 780], ['Caribbean Sea', 15, -75, 1300], ['Bay of Biscay', 45, -5, 380], ['English Channel', 50, -1.5, 260], ['Irish Sea', 53.7, -5, 170], ['Red Sea', 24, 36.5, 520], ['Red Sea', 16.5, 40.5, 470], ['Persian Gulf', 26.8, 51.5, 420], ['Arabian Sea', 15, 63, 1100], ['Gulf of Aden', 12.5, 48, 450], ['Bay of Bengal', 15, 88, 1000], ['Andaman Sea', 10.5, 96.5, 500], ['South China Sea', 12, 114, 1100], ['Gulf of Thailand', 10, 101.5, 400], ['East China Sea', 29, 125, 520], ['Yellow Sea', 36, 123, 400], ['Sea of Japan', 40, 135, 600], ['Sea of Okhotsk', 53, 149, 800], ['Bering Sea', 58, -178, 1000], ['Gulf of Alaska', 57, -145, 700], ['Philippine Sea', 18, 132, 1200], ['Java Sea', -5.5, 111, 600], ['Banda Sea', -5.5, 127, 450], ['Celebes Sea', 3.5, 122, 380], ['Timor Sea', -11.5, 127, 420], ['Arafura Sea', -9.5, 135, 500], ['Coral Sea', -17, 153, 900], ['Tasman Sea', -38, 160, 1000], ['Great Australian Bight', -35, 131, 700], ['Mozambique Channel', -18, 41, 700], ['Gulf of Guinea', 2, 3, 900], ['Caspian Sea', 41.5, 51, 600], ['Gulf of California', 27.5, -111.5, 550], ['Scotia Sea', -57, -45, 900], ['Weddell Sea', -72, -45, 900], ['Ross Sea', -76, -175, 700], ['Drake Passage', -59, -65, 450], ['Lake Superior', 47.7, -87.5, 280], ['Lake Michigan', 44, -87, 230], ['Lake Huron', 44.8, -82.4, 200], ['Lake Victoria', -1, 33, 190]];
  const ocean = (lat, lon) => (lat > 66 ? 'Arctic Ocean' : lat < -60 ? 'Southern Ocean' : (lat >= 0 ? lon > -100 && lon < 20 : lon > -70 && lon < 20) ? (lat >= 0 ? 'North' : 'South') + ' Atlantic Ocean' : lon >= 20 && lon < 147 && lat < 31 ? 'Indian Ocean' : (lat >= 0 ? 'North' : 'South') + ' Pacific Ocean');
  const seaAt = (lat, lon) => { let best = null, bk = 1; for (const s of SEAS) { const k = G.distance(lat, lon, s[1], s[2]) / 1000 / s[3]; if (k < bk) { bk = k; best = s[0]; } } return best || ocean(lat, lon); };
  const here = (OW.here = { cc: '', country: '', state: '', city: '', sea: '', p: null, at: null, told: null /* the spot those names were told for; at is where was asked last, with or without an answer */, high: false, asked: 0, subs: new Set(), seaAt });
  here.update = async () => {
    const c = OW.cam, silent = here.at && here.told !== here.at; /* nobody answered for the spot that was asked last: it is asked again in a while, also if one stands still */ if (c.agl > 2.5e6 || c.flight || Date.now() - here.asked < (silent ? 20000 : 4000)) return;
    const d = here.at ? G.distance(here.at[0], here.at[1], c.lat, c.lon) : 1e9, high = c.agl > 60000; if (d < Math.max(280, c.agl * 0.5) && here.high === high && !silent) return;
    here.asked = Date.now(); const at = [c.lat, c.lon], was = here.cc + '/' + here.state, pole = OW.poles && OW.poles.name(c.lat); // no map has a name for it
    if (pole) { Object.assign(here, { at, told: at, high, p: null, cc: '', country: '', state: '', city: '', sea: pole }); if (was !== '/') for (const f of [...here.subs]) f(here); if (OW.ui) OW.ui.place(); return; }
    try {
      const p = await OW.path.where(at[0], at[1], { high, radius: high ? 300 : c.agl > 4000 ? 40 : 6 });
      Object.assign(here, { at, told: at, high, p, cc: p ? String(p.countrycode || '').toUpperCase() : '', country: p ? p.country || '' : '', state: p ? p.state || (p.type === 'state' ? p.name : '') || '' : '', city: p ? p.city || (p.type === 'city' ? p.name : '') || '' : '', sea: p ? '' : seaAt(at[0], at[1]) });
    } catch (e) { here.at = at; here.high = high; }
    if (was !== here.cc + '/' + here.state) for (const f of [...here.subs]) f(here);
    if (OW.ui) OW.ui.place();
  };

  /* ---- helpers many layers share ---- */
  const H = (OW.help = {});
  /* the main Wikipedia language of each country, for stories in the local tongue */
  H.LOCAL = { CZ: 'cs', SK: 'sk', DE: 'de', AT: 'de', CH: 'de', LI: 'de', FR: 'fr', LU: 'fr', MC: 'fr', IT: 'it', SM: 'it', VA: 'it', ES: 'es', AD: 'ca', PT: 'pt', BR: 'pt', AO: 'pt', MZ: 'pt', PL: 'pl', NL: 'nl', BE: 'nl', SE: 'sv', NO: 'no', FI: 'fi', DK: 'da', IS: 'is', EE: 'et', LV: 'lv', LT: 'lt', HU: 'hu', RO: 'ro', MD: 'ro', BG: 'bg', RS: 'sr', HR: 'hr', SI: 'sl', BA: 'bs', MK: 'mk', AL: 'sq', GR: 'el', CY: 'el', TR: 'tr', RU: 'ru', BY: 'be', UA: 'uk', GE: 'ka', AM: 'hy', AZ: 'az', KZ: 'kk', UZ: 'uz', MN: 'mn', JP: 'ja', CN: 'zh', TW: 'zh', HK: 'zh', KR: 'ko', KP: 'ko', VN: 'vi', TH: 'th', ID: 'id', MY: 'ms', PH: 'tl', KH: 'km', LA: 'lo', MM: 'my', IN: 'hi', PK: 'ur', BD: 'bn', LK: 'si', NP: 'ne', IL: 'he', IR: 'fa', AF: 'fa', EG: 'ar', SA: 'ar', AE: 'ar', QA: 'ar', KW: 'ar', OM: 'ar', BH: 'ar', JO: 'ar', LB: 'ar', SY: 'ar', IQ: 'ar', YE: 'ar', LY: 'ar', TN: 'ar', DZ: 'ar', MA: 'ar', SD: 'ar', ET: 'am', KE: 'sw', TZ: 'sw', ZA: 'af', MX: 'es', AR: 'es', CL: 'es', CO: 'es', PE: 'es', VE: 'es', EC: 'es', BO: 'es', PY: 'es', UY: 'es', CU: 'es', DO: 'es', GT: 'es', HN: 'es', SV: 'es', NI: 'es', CR: 'es', PA: 'es' };
  /* label languages for Wikidata, the local one right after English */
  /* Belgium's maps are kept by its regions, but a place is told by its province */
  H.BELGIUM = { flanders: /Fland|Vlaand|Antwerp|Flemish|Vlaams|Limburg|Brussel|Bruxelles/i, wallonia: /Wall|Hainaut|Henegouwen|Namur|Namen|Li[eè]ge|Luik|L[uü]ttich|Luxemb/i };
  H.langs = () => [...new Set(['en', H.LOCAL[here.cc], 'de', 'fr', 'es', 'it', 'pt', 'nl', 'pl', 'cs', 'ru', 'ja', 'zh'].filter(Boolean))].join(',');
  H.box = (lat, lon, km) => { const a = (km / 111.2), b = a / Math.max(0.05, Math.cos(lat * G.D2R)); return { s: Math.max(-90, lat - a), n: Math.min(90, lat + a), w: Math.max(-180, lon - b), e: Math.min(180, lon + b) }; }; // stops at the date line and the poles, which the public services do not cross
  H.latlon = (a, b) => `${Math.abs(a).toFixed(4)}° ${a < 0 ? 'S' : 'N'}, ${Math.abs(b).toFixed(4)}° ${b < 0 ? 'W' : 'E'}`; /* a spot for people to read, to about ten metres */
  H.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  /* An address that somebody else supplied (a feed, a listing kept by volunteers, a note, the shelf) becomes a link only
     if it is a plain web address. Anything else (javascript:, data:, a scheme of somebody's own, '#') gives '', and
     whoever asked draws no link. */
  H.web = u => { u = String(u ?? '').trim(); if (!/^https?:\/\//i.test(u)) return ''; try { const x = new URL(u); return x.protocol === 'https:' || x.protocol === 'http:' ? x.href : ''; } catch (e) { return ''; } };
  /* a link out of this page: in a tab of its own, which learns neither where it was opened from nor gets a handle on this page */
  H.out = (u, text) => { const w = H.web(u); return w ? `<a href="${H.esc(w)}" target="_blank" rel="noopener noreferrer">${H.esc(text)}</a>` : H.esc(text); };
  H.plain = s => { const d = new DOMParser().parseFromString(String(s ?? ''), 'text/html'); return (d.body.textContent || '').replace(/\s+/g, ' ').trim(); };
  H.privacy = () => new URL('privacy.html', location.href.split(/[?#]/)[0]).href; /* beside the page itself, also in a test build, whose files come from elsewhere */
  H.short = (s, n = 220) => { s = String(s ?? ''); return s.length > n ? s.slice(0, s.lastIndexOf(' ', n) > n * 0.6 ? s.lastIndexOf(' ', n) : n) + '…' : s; };
  H.ago = t => { const s = (Date.now() - new Date(t)) / 1000; return s < 0 ? 'soon' : s < 90 ? 'just now' : s < 5400 ? Math.round(s / 60) + ' minutes ago' : s < 129600 ? Math.round(s / 3600) + ' hours ago' : Math.round(s / 86400) + ' days ago'; };
  H.date = t => { const d = new Date(t); return isNaN(d) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); };
  H.nearest = (l, n) => { const c = OW.cam; return l.map(i => [(i.lat - c.lat) ** 2 + ((i.lon - c.lon) * Math.cos(c.lat * G.D2R)) ** 2, i]).sort((a, b) => a[0] - b[0]).slice(0, n).map(a => a[1]); };
  /* OpenStreetMap questions, spread over volunteer servers */
  const OVER = ['https://overpass.openstreetmap.fr/api/interpreter', 'https://overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter'];
  H.osm = async (on, q, csv) => { let last; for (const s of OVER) { try { const o = { signal: on.signal, tries: 1, timeout: 28000, parallel: 1, keep: csv ? 604800 : 86400 }, u = s + '?data=' + encodeURIComponent(`[out:${csv ? `csv(${csv};false;"|")` : 'json'}][timeout:25];` + q); if (!csv) return (await OW.net.json(u, o)).elements; const t = await OW.net.text(u, o); if (/^\s*</.test(t)) throw new Error('too-busy'); return t.split('\n').filter(Boolean).map(l => l.split('|')); } catch (e) { last = e; if (on.signal.aborted) throw e; } } throw last; }; // csv: a list of columns such as '::lat,::lon,name' gives rows of plain text, much lighter than full tags
  /* Wikidata questions. Plain ones go to QLever, a much faster public copy, then to Wikidata itself; ones that use Wikidata's own extras go straight there */
  const PRE = 'PREFIX wd: <http://www.wikidata.org/entity/> PREFIX wdt: <http://www.wikidata.org/prop/direct/> PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#> ';
  H.wikidata = async (on, q, keep = 604800) => {
    if (!q.includes('SERVICE')) { try { return (await OW.net.json('https://qlever.dev/api/wikidata?query=' + encodeURIComponent(PRE + q), { signal: on.signal, keep, timeout: 15000, tries: 1, parallel: 2, headers: { Accept: 'application/sparql-results+json' } })).results.bindings; } catch (e) { if (on.signal.aborted) throw e; } }
    return (await OW.net.json('https://query.wikidata.org/sparql?format=json&query=' + encodeURIComponent(q), { signal: on.signal, keep, timeout: 40000, parallel: 2 })).results.bindings;
  };
  H.INAT = encodeURIComponent('(id:!t,location:!t,observed_on:!t,uri:!t,species_guess:!t,taxon:(name:!t,preferred_common_name:!t,iconic_taxon_name:!t),photos:(url:!t,attribution:!t),sounds:(file_url:!t,attribution:!t))');
  /* a data file of this folder, fetched only when a layer needs it; works for pages opened from disk too */
  const scripts = new Map(); H.script = src => { if (!scripts.has(src)) scripts.set(src, new Promise((yes, no) => { const s = document.createElement('script'); s.src = src; s.onload = yes; s.onerror = () => { scripts.delete(src); no(new Error('HTTP 404')); }; document.head.append(s); })); return scripts.get(src); };
  H.point = s => { const m = /^Point\((-?[\d.]+) (-?[\d.]+)\)/i.exec(s || ''); return m ? { lon: +m[1], lat: +m[2] } : null; };
  /* Prague's open data (IPR Praha, CC BY) and other ArcGIS services */
  H.arcgis = async (on, url, b, fields, more = '', keep = 86400) => {
    const env = encodeURIComponent(JSON.stringify({ xmin: +b.w.toFixed(5), ymin: +b.s.toFixed(5), xmax: +b.e.toFixed(5), ymax: +b.n.toFixed(5), spatialReference: { wkid: 4326 } })), out = [];
    for (let o = 0; o < 14000; ) { const j = await OW.net.json(`${url}/query?where=1%3D1&geometry=${env}&geometryType=esriGeometryEnvelope&inSR=4326&outSR=4326&outFields=${fields}&geometryPrecision=6&resultOffset=${o}&resultRecordCount=2000&f=geojson${more}`, { signal: on.signal, keep, timeout: 45000 }), f = j.features || [], more2 = j.exceededTransferLimit || (j.properties && j.properties.exceededTransferLimit); if (j.error) throw new Error('HTTP 500'); out.push(...f); o += f.length; if (!f.length || (f.length < 2000 && !more2 /* some hand out fewer at a time than they are asked for, and say so */)) break; }
    return out;
  };
  /* The other kinds of server on which cities lay out their lists. Each gives GeoJSON shapes or points that count in degrees, as H.arcgis does, everything within b and page by page:
       H.wfs(on, url, list, b, { fields, version, format, page, geom })   GeoServer and its like. version 1.0.0, or 2.0.0 where the server knows no other (that one counts north before east). fields and geom (the column
                                                                          with the place, which then has to be asked for as well) where not all columns are wanted
       H.socrata(on, url, b, geom, fields)                                url: https://data.city.gov/resource/abcd-1234, without an ending; geom: the column with the place
       H.ods(on, site, list, b, geom, fields)                             Opendatasoft, much used in France, Belgium and Switzerland. site: https://opendata.paris.fr
       H.ogc(on, url, b, more)                                            OGC API Features. url: …/collections/name/items */
  /* again: how often a page is asked for before one gives up. Of Vienna's two servers one answers and the other fails at once, and nobody can choose: half of all questions have to be put a second time */
  const pages = async (on, size, url, keep = 604800, again = 1) => { const out = [], put = (u, n) => OW.net.json(u, { signal: on.signal, keep, timeout: 45000, ...(again > 1 ? { tries: 1 } : {}) }).catch(async e => { if (n >= again || on.signal.aborted || !(e && e.status >= 500)) throw e; await new Promise(r => setTimeout(r, 150)); return put(u, n + 1); }); for (let at = 0; at < 14000; at += size) { const j = await put(url(at), 1), f = j && j.features; if (!Array.isArray(f)) throw new Error('HTTP 500'); out.push(...f); if (f.length < size) break; } return out; }, deg = v => v.toFixed(5), qs = o => Object.entries(o).filter(([, v]) => v !== '' && v !== undefined).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
  H.wfs = (on, url, list, b, { fields = '', version = '1.0.0', format = 'application/json', page = 5000, geom = '', again = 1 } = {}) => { const two = version[0] === '2'; return pages(on, page, at => url + (url.includes('?') ? '&' : '?') + qs({ service: 'WFS', version, request: 'GetFeature', [two ? 'typeNames' : 'typeName']: list, srsName: 'EPSG:4326', outputFormat: format, propertyName: fields && geom ? geom + ',' + fields : fields, bbox: (two ? [b.s, b.w, b.n, b.e] : [b.w, b.s, b.e, b.n]).map(deg).join(',') + (two ? ',urn:ogc:def:crs:EPSG::4326' : ',EPSG:4326'), [two ? 'count' : 'maxFeatures']: page, startIndex: at || '' }), 604800, again); };
  H.socrata = (on, url, b, geom, fields) => pages(on, 10000, at => `${url}.geojson?` + qs({ $select: geom + ',' + fields, $where: `within_box(${geom}, ${[b.n, b.w, b.s, b.e].map(deg).join(', ')})`, $order: ':id', $limit: 10000, $offset: at || '' }));
  H.ods = (on, site, list, b, geom, fields) => pages(on, 20000, at => `${site}/api/explore/v2.1/catalog/datasets/${list}/exports/geojson?` + qs({ select: geom + ',' + fields, where: `in_bbox(${geom}, ${[b.s, b.w, b.n, b.e].map(deg).join(', ')})`, limit: 20000, offset: at || '' }));
  H.ogc = (on, url, b, more = '') => pages(on, 1000, at => `${url}?` + qs({ f: 'json', bbox: [b.w, b.s, b.e, b.n].map(deg).join(','), limit: 1000, offset: at || '' }) + more);
  /* Two lists, of which one knows where a thing lies and the other what there is to know of it. The first is asked for what lies within the box, the second for whatever bears one of its numbers, so many numbers at a time.
       H.joined(first, key, ask, size)   first: the answer of the first list, or a promise of it. key: its column with the number. ask(numbers): a promise of [[number, { its columns }], …] */
  H.joined = async (first, key, ask, size = 150) => { const f = await first, no = [...new Set(f.map(q => (q.properties || {})[key]).filter(v => v !== null && v !== undefined && v !== ''))], known = new Map(), jobs = []; for (let i = 0; i < no.length; i += size) jobs.push(ask(no.slice(i, i + size)).then(l => l.forEach(([k, p]) => { if (!known.has(String(k))) known.set(String(k), p); }))); await Promise.all(jobs); return f.map(q => ({ ...q, properties: { ...q.properties, ...known.get(String((q.properties || {})[key])) } })); };
  /* A list that is handed out only as a whole, a file of a few megabytes: fetched once, kept for a month, and asked from there. H.whole(on, url, b, read)   read(the file): its things as GeoJSON, where it is none itself */
  H.whole = async (on, url, b, read = j => j.features) => (await OW.net.json(url, { signal: on.signal, keep: 2592000, timeout: 120000, max: 3e7 }).then(read)).filter(q => { let c = q.geometry && q.geometry.coordinates; while (c && typeof c[0] !== 'number') c = c[0]; return c && c[0] >= b.w && c[0] <= b.e && c[1] >= b.s && c[1] <= b.n; });
  /* One very large file of tiles (PMTiles), of which only the few pieces that are needed are read, by a worker. H.tiles(on, url, b, layer, want)   layer: which of its layers, want: which of its columns. What has nothing in the
     first of them is left out. b may reach a little over the edge of a square: for that its neighbour is not fetched */
  H.squares = (b, z, rim = 0) => { const n = 2 ** z, X = lo => (lo / 360 + 0.5) * n, Y = la => { const s = Math.sin(la * G.D2R); return (0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) * n; }, w = X(b.w), e = X(b.e), t = Y(b.n), u = Y(b.s), dx = (e - w) * rim, dy = (u - t) * rim, out = []; for (let y = Math.floor(t + dy); y <= Math.floor(u - dy); y++) for (let x = Math.floor(w + dx); x <= Math.floor(e - dx); x++) out.push([x, y]); return out; };
  H.tiles = async (on, url, b, layer, want, z = 14) => (await Promise.all(H.squares(b, z, 0.05).map(([x, y]) => OW.world.held({ url, z, x, y, layer, want })))).flat();
  /* Our own store for lists that no page can ask by place: they are handed out as one large file, or their server lets no other page read it, or needs half a minute. Once a month a machine at GitHub fetches them for everybody
     and cuts them into squares: lists.mjs in github.com/FreeOpenWorld/rooms, which says how they are written. H.stored(on, id, b) gives what lies within b (of the years of houses whole squares): trees with { latin, name, high,
     h, girth, planted }, houses with { year } */
  H.store = 'https://raw.githubusercontent.com/FreeOpenWorld/rooms/lists-files/lists/';
  H.stored = async (on, id, b) => {
    const at = H.store + id + '/', ix = await OW.net.json(at + 'index.json', { signal: on.signal, keep: 86400, timeout: 30000 }); if (!ix.has) { let k = 0; const has = new Set(String(ix.t).split(',').map(d => (k += parseInt(d, 36)))); Object.defineProperty(ix, 'has', { value: has }); }
    const trees = ix.what === 'trees', n = 2 ** ix.z, got = await Promise.all(H.squares(b, ix.z, trees ? 0 : 0.05).filter(([x, y]) => ix.has.has(x * n + y)).map(async ([x, y]) => [x, y, await OW.net.json(`${at}${ix.z}/${x}/${y}.json?${ix.at}`, { signal: on.signal, keep: 604800, timeout: 30000 })])), out = [];
    for (const [x, y, q] of got) {
      const w = (x / n - 0.5) * 360, s = Math.atan(Math.sinh(Math.PI * (1 - (2 * (y + 1)) / n))) * G.R2D, t = q.t || [], p = q.p || [], put = (la, lo, properties) => out.push({ geometry: { type: 'Point', coordinates: [lo, la] }, properties });
      for (let i = 0; i < t.length; i += 6) { const la = s + t[i] / 1e6, lo = w + t[i + 1] / 1e6; if (la < b.s || la > b.n || lo < b.w || lo > b.e) continue; const k = q.k[t[i + 2]] || []; put(la, lo, { latin: k[0], name: k[1], high: k[2], h: t[i + 3] / 10, girth: t[i + 4] / 100, planted: t[i + 5] }); }
      for (let i = 0; i < p.length; i += 3) put(s + p[i] / 1e6, w + p[i + 1] / 1e6, { year: p[i + 2] });
      for (const l of q.s || []) { let la = 0, lo = 0; const c = []; for (let i = 1; i < l.length; i += 2) { la += l[i]; lo += l[i + 1]; c.push([w + lo / 1e6, s + la / 1e6]); } c.push(c[0]); out.push({ geometry: { type: 'Polygon', coordinates: [c] }, properties: { year: l[0] } }); }
    }
    return out;
  };
  /* Switzerland counts in metres of its own (LV95). The short sums of its survey, good to a metre: to(latitude, longitude) gives metres east and north, from(east, north) the way back */
  H.swiss = { to: (la, lo) => { const p = (la * 3600 - 169028.66) / 1e4, l = (lo * 3600 - 26782.5) / 1e4; return [2600072.37 + 211455.93 * l - 10938.51 * l * p - 0.36 * l * p * p - 44.54 * l ** 3, 1200147.07 + 308807.95 * p + 3745.25 * l * l + 76.63 * p * p - 194.56 * l * l * p + 119.79 * p ** 3]; },
    from: (E, N) => { const y = (E - 2600000) / 1e6, x = (N - 1200000) / 1e6; return [((16.9023892 + 3.238272 * x - 0.270978 * y * y - 0.002528 * x * x - 0.0447 * y * y * x - 0.014 * x ** 3) * 100) / 36, ((2.6779094 + 4.728982 * y + 0.791484 * y * x + 0.1306 * y * x * x - 0.0436 * y ** 3) * 100) / 36]; } };
  /* GeoJSON shapes -> what the ground painter wants */
  H.shapes = (features, style) => {
    const mx = G.merc.x, my = G.merc.y, out = [];
    for (const f of features) { const g = f.geometry; if (!g) continue; const s = style(f.properties || {}, f); if (!s) continue; const parts = g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : g.type === 'LineString' ? [[g.coordinates]] : g.type === 'MultiLineString' ? g.coordinates.map(c => [c]) : [];
      for (const p of parts) { const rings = p.map(r => { const a = new Float64Array(r.length * 2); r.forEach((c, i) => { a[i * 2] = mx(c[0]); a[i * 2 + 1] = my(c[1]); }); return a; }); const o = rings[0]; if (!o) continue; let x0 = 9, y0 = 9, x1 = -9, y1 = -9; for (let i = 0; i < o.length; i += 2) { x0 = Math.min(x0, o[i]); x1 = Math.max(x1, o[i]); y0 = Math.min(y0, o[i + 1]); y1 = Math.max(y1, o[i + 1]); } out.push({ ...s, rings, box: [x0, y0, x1, y1] }); } }
    return out;
  };
  H.polyline = (s, p = 5) => { const f = 10 ** p, o = []; let i = 0, a = 0, b = 0; while (i < s.length) { for (const k of [0, 1]) { let r = 0, h = 0, c; do { c = s.charCodeAt(i++) - 63; r |= (c & 31) << h; h += 5; } while (c >= 32); const d = r & 1 ? ~(r >> 1) : r >> 1; if (k) b += d; else a += d; } o.push([a / f, b / f]); } return o; };
  /* a layer that is only a picture laid on the ground */
  H.picture = o => ({ quiet: true, ...o, start(on) { const d = on.drape(typeof o.tiles === 'function' ? o.tiles(on) : o.tiles); on.say('Loading', 'load'); let t = 0; on.frame(dt => { t += dt; if (t < 0.5) return; t = 0; const { hit, miss, under } = d.seen; if (hit) on.note !== (o.note || 'On the ground now') && on.say(o.note || 'On the ground now'); else if (miss > 6) on.say('Nothing to show at this spot and height', 'none'); else if (under > 6) on.say('Another picture lies over it here', 'none'); }); } });
  /* points of interest that already came with the map */
  H.poiLayer = o => ({ source: ['OpenStreetMap', 'https://www.openstreetmap.org/copyright'], licence: 'ODbL', ...o, start(on) {
    const pins = on.pins({ icon: o.icon, alt: o.alt || 6, labelRange: o.labelRange || 260 }), got = new Map();
    on.near(1.1, async (lat, lon) => { const s = 16384, x = Math.floor(G.merc.x(lon) * s), y = Math.floor(G.merc.y(lat) * s), S = 40030 * Math.cos(lat * G.D2R) / s, n = S < 0.9 ? 2 : 1; const want = []; for (let j = -n; j <= n; j++) for (let i = -n; i <= n; i++) if (y + j >= 0 && y + j < s) want.push([(x + i + s) % s, y + j]); const all = (await Promise.all(want.map(([a, b]) => { const k = a + '/' + b; if (!got.has(k)) got.set(k, L.poiTile(a, b)); return got.get(k); }))).flat().map(p => o.pick(p)).filter(Boolean); const l = H.nearest(all, o.max || 450); pins.set(l); on.count(l.length, o.one, o.many); }, { top: 2600 });
  } });
  const poiCache = new Map(); L.poiTile = (x, y) => { const k = x + '/' + y; if (!poiCache.has(k)) { poiCache.set(k, OW.world.pois(x, y).catch(e => { poiCache.delete(k); throw e; })); if (poiCache.size > 60) poiCache.delete(poiCache.keys().next().value); } return poiCache.get(k); };

  /* ---- one shared player: only one voice at a time ---- */
  const A = (OW.sound = { el: null, owner: null, title: '' });
  A.play = (url, title, owner, { volume = 0.8, loop = false, link } = {}) => {
    if (A.url === url && A.el) { A.el.volume = volume; return A.el; } A.stop(); const e = new Audio(); e.src = url; e.volume = volume; e.loop = loop; e.preload = 'none'; A.el = e; A.url = url; A.owner = owner; A.title = title; A.state = 'load'; A.link = link;
    const say = s => { if (A.el === e) { A.state = s; if (OW.ui) OW.ui.player(); } }; e.onplaying = () => say('on'); e.onwaiting = () => say('load'); e.onerror = () => say('bad'); e.onended = () => { if (A.el === e) A.stop(); }; e.play().catch(x => say(x.name === 'NotAllowedError' ? 'click' : 'bad')); say('load'); return e;
  };
  A.stop = owner => { if (owner && A.owner !== owner) return; if (A.el) { A.el.pause(); A.el.removeAttribute('src'); A.el.load(); } A.el = A.url = A.owner = null; A.title = ''; if (OW.ui) OW.ui.player(); };
})();
