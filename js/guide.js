/* Open World: the welcome after signing in, the things you can do here, what is free and what will be part of Plus,
   and an AI to talk to if you bring one.

   The welcome is shown once per account: the first time somebody signs in, and never again on any device (the account
   remembers it, see OW.me.self in js/me.js). It can be opened again from the account panel.

   Plus: Open World is free. A few things cost the keeper storage or work, and those are marked Plus: a small monthly
   contribution, not yet on sale. While OW.plan.preview is true everything that works is open to everybody; set it to
   false on the day there is a way to pay, and the marked things ask for Plus.

   The AI is not ours and costs us nothing: a visitor connects their own OpenRouter account (one click, no key to
   copy), and their browser talks to a free model there directly. The key is kept in this browser, for the account
   that connected it, until the visitor disconnects. What the AI answers is never run: a wish is read into a few known
   words, a design into a list of plain shapes (js/make.js), and anything else is shown as plain text. */
(function () {
  'use strict';
  const OW = window.OW, me = OW.me, H = OW.help, esc = H.esc, $ = s => document.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
  const PLAN = (OW.plan = { preview: true, name: 'Plus', price: 'about €4 a month', mine: 'free', has: () => PLAN.preview || PLAN.mine === 'plus', limits: { free: { pictures: 24, models: 2, versions: 3, made: 3 }, plus: { pictures: 120, models: 40, versions: 12, made: 40 } } });
  PLAN.limit = k => PLAN.limits[PLAN.has() ? 'plus' : 'free'][k];

  /* ---- the things you can do ----
     Each is a tile in the menu (js/menu.js, What you can do). A tile opens into what the thing is and how it goes:
     steps, where there are several, in the order you take them; talk, where it goes back and forth between you and the
     world, shown as the exchange it is. soon: not built yet, and said so. */
  const W = () => OW.weave, page = t => () => OW.profile.open(t), THINGS = () => [
    { id: 'make', short: 'Make it with words', name: 'Make it with words', line: 'Describe an installation: say what should stand where. An AI of your own designs it from simple shapes, it is set down on the spot you name, and you are taken to it. On the same page you can ask how something is done here. It listens through your own OpenRouter account, which is free to open; connect it once and you can write.', start: 'Open Make it with words',
      talk: [['you', 'A tribute to the lighthouse keepers, in the middle of the harbour square'], ['world', 'Built from 14 shapes and set down there. You are taken to stand before it.'], ['you', 'Taller, in bronze, and twelve figures round it'], ['world', 'Changed while you watch. It stays private until you open it to every visitor.'], ['you', 'How do I show the photos of my last hike where I took them?'], ['world', 'Choose A file from this device and pick the photos. Each one that knows where it was taken stands there.']], plus: `more than ${PLAN.limits.free.made}`, go: page('say') },
    { id: 'note', short: 'Leave a note', name: 'Leave a note where you stand', line: 'A few words at a spot, for yourself or for whoever comes by.', start: 'Leave a note here',
      steps: ['Go to the spot and look at it: the note is set down in the middle of the picture, on a roof if that is what you look at.', 'Write a few words. A link can go with them.', 'Choose who may read it: only you, or every visitor.'], go: () => W().loom(W().WAY.marks) },
    { id: 'stream', short: 'Bring your posts', name: 'Bring your posts and photos', line: 'Bluesky, Mastodon, iNaturalist, Wikimedia, GitHub, any feed, or a file of your own.', start: 'Choose where they live',
      steps: ['Choose where your things live: a service by your name there, a feed by its address, or a file from this device.', 'Say who may see them, and how they should be shown if you care: butterflies, signs, pages, an exhibition, a cloth.', 'What carries a place is set down there. The rest hatches where you stand and travels from there.'], go: () => W().loom() },
    { id: 'show', short: 'Hang an exhibition', name: 'Hang an exhibition', line: 'Your pictures on boards in a ring, on any square on Earth.', plus: `more than ${PLAN.limits.free.pictures} pictures`, start: 'Hang one here',
      steps: ['Stand on the square where it should hang.', 'Give the addresses of the pictures, one to a line: files or a whole folder on Google Drive, pictures on the web, a category of Wikimedia Commons. Pictures on this device go in as a file.', 'They hang in a ring. Under What you wove in each can be named or taken down, and more can be hung.'], go: () => W().loom(W().WAY.show) },
    { id: 'model', short: 'Set down a 3D model', name: 'Set down a 3D model', line: 'Something you made, as a .glb file: on a famous square, on an empty plot, anywhere. It can stand, turn or wander about.', plus: 'open to every visitor, and more than two', soon: !W().WAY.model, start: 'Set one down here',
      steps: ['Look at the spot where it should stand.', 'Give the address of the .glb file, or choose the file from this device. Other formats go through the workshop that comes with Open World first.', 'Set its size, the way it faces and its life on the model itself, where you can see what they do.'], go: () => W().loom(W().WAY.model) },
    { id: 'house', short: 'A house, before it is built', name: 'Try a house before you build it', line: 'The design on its real plot, in every version you are weighing, to walk through and compare.', plus: `more than ${PLAN.limits.free.versions} versions of one design`, soon: !W().WAY.model, start: 'Set the first version down',
      steps: ['Set the model of the house down on its plot, as any 3D model.', 'Under What you wove in, add the further versions: with the extension, with the other roof.', 'They stand on the one spot, one at a time. You, and whoever you show it to, switch between them on the model itself.'], go: () => W().loom(W().WAY.model) },
    { id: 'drive', short: 'Drive', name: 'Drive', line: 'A small car that follows the ground, from your own street to anywhere. W and S are its pedals, A and D steer; on a phone the stick is both.', start: 'Get in', go: () => OW.controls.setMode('drive') },
    { id: 'new', short: 'See what others left', name: 'See what others wove in', line: 'Be taken to something in this world that you have not seen yet, and stand before it.', start: 'Take me to something new', go: () => W().discover() },
    { id: 'craft', short: 'A Minecraft build', name: 'Bring a Minecraft build or a game city', line: 'A world you built elsewhere, set down on real ground.', plus: true, soon: true, steps: ['Save the build as a schematic file in the game or its editor.', 'Choose the file here and look at the spot where it should stand.', 'Set its size and facing, as for any model.'] },
    { id: 'sim', short: 'A simulation', name: 'Run a simulation and share it', line: 'A flood, a flock, a fire: on the real terrain, for everybody to watch.', plus: true, soon: true, talk: [['you', 'Let the river rise by four metres here'], ['world', 'The water spreads over the real ground while you watch, and you choose who may see it.']] },
    { id: 'avatar', short: 'An avatar', name: 'An avatar that lives at an address', line: 'Made from the copy of your own data that services must hand you. It keeps your hours.', plus: true, soon: true, steps: ['Ask a service for the copy of your data and choose the file here. It is read in your browser and sent nowhere.', 'Approve what the avatar may know. Nothing else is kept.', 'Give it an address. It is at home there, out by day, and answers who comes by.'] },
  ];
  const tag = t => (t.soon ? 'Soon' : t.plus === true ? 'Plus' : 'Free');

  /* ---- shown before? ---- */
  const KEY = 'openworld.guided.', local = () => { try { return !!localStorage.getItem(KEY + me.user.uid); } catch (e) { return false; } }, mark = () => { if (local()) return; try { localStorage.setItem(KEY + me.user.uid, '1'); } catch (e) { /* then the account alone remembers */ } me.self.set({ guided: Date.now() }).catch(() => {}); };
  const due = async () => { if (!me || !me.user || local()) return false; const s = await me.self.get(); if (s && s.guided) { try { localStorage.setItem(KEY + me.user.uid, '1'); } catch (e) { /* fine */ } return false; } return true; };

  /* ---- the welcome: one screen with the world behind it (OW.scene in js/ui.js builds it), and from there the tiles of
     What you can do, in the menu ---- */
  function open(step = 0) {
    if (step) return OW.profile.open('can');
    const d = $('#guide'), box = $('#guideIn'), back = $('#guideBack'), skip = $('#guideSkip');
    const done = () => { if (me && me.user) mark(); if (d.open) d.close(); if (OW.view) OW.view.canvas.focus({ preventScroll: true }); };
    back.hidden = true; skip.onclick = done; d.onclose = () => { if (me && me.user) mark(); }; /* closed in any way counts as seen */
    if (!d.open) d.showModal(); box.replaceChildren();
    OW.scene(box, { over: 'Welcome' + (me.user ? ', ' + me.user.name.split(/\s+/)[0] : ''), head: 'This world is yours to add to.', line: 'It is the real Earth, drawn from open data, the same for everybody. What you weave into it is yours alone until you say otherwise: for each thing you choose private, or open to every visitor.', acts: [{ name: 'Show me what I can do', go: () => { done(); OW.profile.open('can'); } }, { name: 'Just look around', quiet: true, go: done }], foot: `Open World is free and stays so. <em>${esc(PLAN.name)}</em>, a small contribution of ${esc(PLAN.price)} for the few things that cost its keeper storage, is not on sale yet${PLAN.preview ? ': until it is, everything that works is open to you' : ''}. You find all of this again in the menu, top right.` });
  }

  /* ---- an AI of the visitor's own ----
     The key that OpenRouter hands over is kept in this browser, so that connecting once is enough: it used to live in
     the page's memory only, and was gone with every reload. It is kept for the account that was signed in when it was
     first used, and no other account on this browser can use it. "Disconnect" forgets it here; the key itself belongs
     to the visitor's OpenRouter account and can be removed there. */
  const VER = 'openworld.ai.verifier', BACK = 'openworld.ai.back', KEPT = 'openworld.ai.key';
  let kept = null; try { const j = JSON.parse(localStorage.getItem(KEPT) || 'null'); if (j && typeof j.k === 'string' && j.k.length > 20) kept = { k: j.k, of: typeof j.of === 'string' ? j.of : null }; } catch (e) { /* no storage: then it lasts as long as the page */ }
  const store = () => { try { if (kept) localStorage.setItem(KEPT, JSON.stringify(kept)); else localStorage.removeItem(KEPT); } catch (e) { /* fine */ } };
  const uid = () => (me && me.user ? me.user.uid : null), key = () => { if (!kept) return null; const u = uid(); if (kept.of && kept.of !== u) return null; if (!kept.of && u) { kept.of = u; store(); } return kept.k; };
  const AI = (OW.ai = { model: 'openrouter/free', ready: () => !!key(), forget: () => { kept = null; store(); } });
  const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  AI.connect = async () => { const v = b64(crypto.getRandomValues(new Uint8Array(48))), c = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))); sessionStorage.setItem(VER, v); sessionStorage.setItem(BACK, location.hash); location.href = `https://openrouter.ai/auth?callback_url=${encodeURIComponent(location.href.split('#')[0])}&code_challenge=${c}&code_challenge_method=S256&key_label=${encodeURIComponent('Open World')}`; };
  /* One question to a free model. The router there picks a model at random, and some of them think before they speak:
     that thinking is paid for out of the same allowance as the answer, so with a small allowance the answer came back
     empty ("no answer came"). Now there is room for both, an empty answer is asked for once more with more room and
     little thinking, and what still fails says why in words that help. */
  AI.ask = async (system, user, max = 900) => {
    const k = key(); if (!k) throw new Error('no-ai');
    const call = async (room, extra) => { const stop = new AbortController(), t = setTimeout(() => stop.abort(), 75000); let r;
      try { r = await fetch('https://openrouter.ai/api/v1/chat/completions', { method: 'POST', signal: stop.signal, headers: { Authorization: 'Bearer ' + k, 'Content-Type': 'application/json', 'HTTP-Referer': 'https://freeopenworld.github.io/OpenWorld/', 'X-Title': 'Open World' }, body: JSON.stringify({ model: AI.model, max_tokens: room, messages: [{ role: 'system', content: system }, { role: 'user', content: String(user).slice(0, 6000) }], ...extra }) }); } catch (e) { throw new Error(stop.signal.aborted ? 'ai-slow' : 'ai-net'); } finally { clearTimeout(t); }
      if (r.status === 401) { AI.forget(); throw new Error('ai-key'); } if (!r.ok) throw new Error(r.status === 429 ? 'ai-limit' : r.status === 404 ? 'ai-policy' : r.status === 402 ? 'ai-credit' : 'ai-' + r.status);
      const j = await r.json(); if (j && j.error) throw new Error(+j.error.code === 429 ? 'ai-limit' : 'ai-' + (j.error.code || 'error')); return String((((j.choices || [])[0] || {}).message || {}).content || '').trim(); };
    let t = '', first = null; try { t = await call(Math.max(max, 1800)); } catch (e) { if (/ai-(key|limit|policy|credit)/.test(e.message)) throw e; first = e; }
    if (!t) try { t = await call(Math.max(max * 2, 4000), { reasoning: { effort: 'low' } }); } catch (e) { throw first && !/ai-(key|limit|policy|credit)/.test(e.message) ? first : e; }
    if (!t) throw new Error('ai-empty'); return t;
  };
  AI.why = e => { const m = String((e && e.message) || e); return /ai-limit/.test(m) ? 'The free models have had enough for now: OpenRouter allows 50 free questions a day and 20 a minute. Try again later.' : /ai-key|no-ai/.test(m) ? 'The connection to OpenRouter has ended. Connect again.' : /ai-policy/.test(m) ? 'OpenRouter found no free model that your account allows. In your OpenRouter settings, under Privacy, allow free models, then ask again.' : /ai-credit/.test(m) ? 'OpenRouter wants credit on your account for this model. Free models need none: ask again, another one is picked each time.' : /ai-empty/.test(m) ? 'The free model that was picked thought for a long time and then said nothing. Ask again: another one is picked each time.' : /ai-slow/.test(m) ? 'The free model took more than a minute and was given up on. Ask again: another one is picked each time.' : /ai-net/.test(m) ? 'OpenRouter could not be reached. Check your connection and ask again.' : 'The AI did not answer. Try again in a moment.'; };
  /* a wish for how something should be shown -> a few known words, and nothing else */
  AI.wish = async text => { const t = await AI.ask('You sort a visitor\'s wish about how their things should appear in a 3D world of the real Earth. Answer with one line of JSON and nothing else: {"form": F, "where": W, "vis": V}. F is one of "fly" (each thing a butterfly that travels), "signs" (signs standing in a ring), "boards" (pictures as an exhibition), "pages" (texts as pages to walk up to and read), "cloth" (the words woven into a hanging cloth, an artwork), or "auto" if the wish says nothing about it. W is "here" if the things should come to or stay around the visitor, else null. V is "all" if it should be public, "me" if private, else null.', text, 300), m = /\{[^{}]*\}/.exec(t), j = m ? JSON.parse(m[0]) : {};
    return { form: ['fly', 'signs', 'boards', 'pages', 'cloth'].includes(j.form) ? j.form : null, where: j.where === 'here' ? 'here' : null, vis: j.vis === 'me' ? 'me' : null }; }; /* An AI's answer may make a thing private, never public. Who may see a thing is the visitor's own choice, made on the buttons where they can see it; a model that misreads a wish must not be able to publish anything. */
  const GUIDE = 'Open World is a website showing the real Earth in 3D from open data (https://freeopenworld.github.io/OpenWorld/). What a visitor can do: walk, fly and drive (button Drive or key G); switch on about a hundred layers of open data under Layers; sign in with Google and weave in their own things from the menu at the top right, What you can do: posts from Bluesky, Mastodon or Threads, iNaturalist, Wikimedia Commons, OpenStreetMap, Wikipedia, ListenBrainz, GitHub, any RSS, JSON, CSV, GeoJSON or GPX address, a note left at a spot, a file (also the data export of Instagram, Facebook, TikTok, LinkedIn, Spotify), pictures as an exhibition, a 3D model in glTF form, and an installation described in words, which is built from simple shapes. Things with a place become signs, a text becomes a page, pictures an exhibition, the rest butterflies; the control "Shown as" changes that. Each thing is private or public, changed under the menu, What you wove in. "Something new" leads to things not yet seen. Not possible yet: reading Instagram or Facebook directly, Minecraft worlds, simulations, avatars.';
  AI.help = q => AI.ask('You are the guide of Open World. ' + GUIDE + ' Answer in at most 90 plain words, no lists, no markdown. If you do not know, say so.', q, 700);
  /* One sentence from a visitor, read by the AI as what it is: a thing to build, a change to the thing just built, or a
     question. The answer is one object of plain data (js/make.js reads it with care); nothing in it is ever run. */
  AI.design = (words, current) => AI.ask('You design small installations for Open World, a 3D model of the real Earth, and you are its guide. A visitor writes one sentence. Answer with ONE JSON object and nothing else, no markdown.\n' +
    'If they describe something to build: {"do":"make","title":"at most 6 words","plaque":"one sentence for the sign beside it","place":"the place they name for it, as they wrote it, or null","life":"still" or "turn" or "float","parts":[PART,...]}\n' +
    'PART: {"shape":S,"at":[x,y,z],"size":[w,h,d],"color":"#rrggbb","finish":"matte" or "polished" or "glow","turn":degrees,"tilt":degrees,"ring":{"n":count,"r":radius,"rise":metres}}. S is one of: box, cylinder, cone, pyramid, sphere, dome, ring (a torus lying flat; tilt 90 stands it up), arch, figure (a standing form like a person), plate (a low round base), tube (a hollow cylinder), prism (a roof shape), star, heart, crescent (these three stand upright and are d thick), stairs (they climb towards -z), capsule, helix (a band wound upwards), bowl, panel (an upright board). A box or a panel may carry "picture":"https://..." only if the visitor gave that exact address; never invent one. Metres; y is up and the ground is y=0; "at" is the middle of the underside of the part. "ring" is optional: it repeats the part n times on a circle of radius r round the middle, each facing the middle, and rise lifts each next one (a spiral). turn, tilt, finish and ring may be left out.\n' +
    'Use 6 to 24 parts, begin with a base, stay within 12 m of the middle and under 25 m high. Let the forms say what the words mean, with two or three colours and glow used sparingly.\n' +
    'If "current" is given and they ask to change it: answer the whole changed object with "do":"change".\n' +
    'If they ask a question instead: {"do":"answer","text":"at most 90 plain words"}. What you know: ' + GUIDE, current ? 'current: ' + JSON.stringify(current) + '\nvisitor: ' + words : words, 2600);
  /* back from OpenRouter with a code: change it for a key, and tidy the address */
  (async () => { const p = new URLSearchParams(location.search), code = p.get('code'); let v = null; try { v = sessionStorage.getItem(VER); } catch (e) { /* no storage, no AI */ } if (!code || !v) return; AI.back = true;
    p.delete('code'); const back = sessionStorage.getItem(BACK) || ''; sessionStorage.removeItem(VER); sessionStorage.removeItem(BACK); history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '') + back);
    try { const r = await fetch('https://openrouter.ai/api/v1/auth/keys', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ code, code_verifier: v, code_challenge_method: 'S256' }) }), j = await r.json(); if (r.ok && j.key) { kept = { k: j.key, of: null }; store(); AI.fresh = true; } else AI.failed = true; } catch (e) { AI.failed = true; console.info('[ai] the key did not arrive:', e.message || e); } })();
  const ai = () => OW.profile.open('say');

  OW.guide = { open, due, ai, things: THINGS, tag, mark };
  /* somebody is signed in who has never been welcomed: once the world is there and nothing else is open */
  let busy = false; const maybe = async tries => { if (busy || !me || !me.user) return; if (!(OW.ui && OW.ui.entered) || document.querySelector('dialog[open]')) { if (tries > 0) setTimeout(() => maybe(tries - 1), 1500); return; } busy = true; try { if (await due()) open(); } finally { busy = false; } };
  if (me) me.watch(u => { if (u) setTimeout(() => maybe(80), 1200); });
  if (AI.back) setTimeout(function wait(n = 60) { if ((AI.fresh || AI.failed) && OW.ui && OW.ui.entered && !document.querySelector('dialog[open]')) ai(); else if (n > 0) setTimeout(() => wait(n - 1), 1000); }, 1500); /* back from connecting: the page of words opens and says whether it worked (js/menu.js reads AI.fresh and AI.failed) */
})();
