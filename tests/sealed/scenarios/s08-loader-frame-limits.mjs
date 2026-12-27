/* The test-build loader (dev.html), the page inside another site's frame, the page opened from disk, and the upper
   size for what a visitor's address may send. */
import { lab, enter, sleep, signIn, closeGuide, weaveIn, csp, ORIGIN, ROOT } from '../lab.mjs';
const L = await lab(), out = {};
const HEAD = 'a'.repeat(40), FORK = 'b'.repeat(40);
const cdn = t0 => L.world.since(t0).filter(e => e.host === 'cdn.jsdelivr.net');
try {
  L.world.state.github = { branches: { 'try-me': HEAD, 'security/hardening': HEAD }, elsewhere: [FORK] };
  /* ---- the loader ---- */
  out.loader = {};
  for (const [label, b] of [['another repository, by climbing out of the folder', 'x/../../attacker/repo@main'], ['a package from another corner of the CDN', 'x/../../../npm/some-package@1.0.0'], ['a name with a quote and a tag in it', 'main"><b>'], ['a commit that no branch of this repository stands at (as one in a fork would be)', FORK], ['a branch that does not exist', 'no-such-branch']]) {
    const v = await L.visitor(), t0 = Date.now(), p = await v.open('https://ranaji10.github.io/openworld-test/?b=' + encodeURIComponent(b)); await sleep(3500);
    out.loader[label] = { pageSays: await p.evaluate(() => document.body.innerText.trim().slice(0, 150)), filesAskedOfJsDelivr: cdn(t0).map(e => e.path).slice(0, 3), worldStarted: await p.evaluate(() => !!(window.OW && window.OW.world)) }; await v.close(); }
  for (const [label, b] of [['a branch of this repository', 'try-me'], ['a branch with a slash in its name', 'security/hardening'], ['the commit a branch stands at, by its hash', HEAD]]) {
    const v = await L.visitor(), t0 = Date.now(), p = await v.open('https://ranaji10.github.io/openworld-test/?b=' + encodeURIComponent(b)); let entered = true; try { await enter(p, { timeout: 60000 }); await sleep(6000); } catch (e) { entered = String(e.message).slice(0, 80); }
    out.loader[label] = { entered, base: await p.evaluate(() => document.baseURI), fetchedFrom: [...new Set(cdn(t0).map(e => e.path.split('/').slice(0, 4).join('/')))], policyViolations: await csp(p), policyNamesTheBuild: await p.evaluate(() => { const m = document.querySelector('meta[http-equiv="Content-Security-Policy"]'); return m ? /script-src 'self' https:\/\/cdn\.jsdelivr\.net\/gh\/FreeOpenWorld\/OpenWorld@[0-9a-f]{40}\//.test(m.content) : 'no policy'; }), signInOffered: await p.evaluate(() => !document.querySelector('#who').hidden), errors: p.errors.filter(e => !/status of 404/.test(e)).slice(0, 4) }; await v.close(); }
  /* ---- inside a frame of another website, and inside a frame of its own ---- */
  L.world.state.feeds.set('other.example/frame.html', { type: 'text/html', body: '<!doctype html><title>another site</title><iframe id="f" src="https://openworld.test/" width="900" height="600"></iframe>' });
  { const v = await L.visitor(), p = await v.open('https://other.example/frame.html'); await sleep(9000); const f = p.frames().find(x => x.url().startsWith(ORIGIN));
    out.framedByAnotherSite = f ? await f.evaluate(() => ({ says: document.body.innerText.trim().slice(0, 120), worldStarted: !!(window.OW && window.OW.world), scriptsRun: typeof THREE !== 'undefined' })) : 'frame not found'; await v.close(); }
  { const v = await L.visitor(), p = await v.open(ORIGIN + '/licences/earcut-ISC.txt'); await p.evaluate(() => { const f = document.createElement('iframe'); f.src = '/'; f.width = 390; f.height = 700; document.body.append(f); }); await sleep(14000); const f = p.frames().find(x => x !== p.mainFrame());
    out.framedByItself = f ? await f.evaluate(() => ({ worldStarted: !!(window.OW && window.OW.world && OW.world.started), offersEnter: !!document.querySelector('#go') })) : 'frame not found'; await v.close(); }
  /* ---- opened from disk ---- */
  { const v = await L.visitor(), p = await v.open('file://' + ROOT + '/index.html'); let entered = true; try { await enter(p, { timeout: 60000 }); await sleep(5000); } catch (e) { entered = String(e.message).slice(0, 80); }
    out.fromDisk = { entered, policyViolations: await csp(p), signInOffered: await p.evaluate(() => !document.querySelector('#who').hidden), errors: p.errors.filter(e => !/status of 404/.test(e)).slice(0, 5) }; await v.close(); }
  /* ---- a feed without end ---- */
  L.world.state.feeds.set('feeds.example/huge.json', { body: Buffer.concat([Buffer.from('{"items":[{"id":"1","title":"x","content_text":"'), Buffer.alloc(9e6, 0x61), Buffer.from('"}]}')]) });
  L.world.state.feeds.set('feeds.example/small.json', { body: { items: [{ id: 'f1', title: 'A synthetic item', content_text: 'text' }] } });
  { const v = await L.visitor(), p = await v.open(); await enter(p); await sleep(4000); await signIn(p, { uid: 'synthetic-alice', name: 'Alice Example' }); await closeGuide(p);
    out.sizeLimit = { nineMegabyteFeed: (await weaveIn(p, 'feed', 'https://feeds.example/huge.json')).result, smallFeed: (await weaveIn(p, 'feed', 'https://feeds.example/small.json')).result }; await v.close(); }
} catch (e) { out.error = String(e && e.stack || e); }
await L.close();
console.log(JSON.stringify(out, null, 1));
