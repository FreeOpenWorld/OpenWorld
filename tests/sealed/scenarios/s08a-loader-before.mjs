/* The unpatched loader: which address does the browser really ask for? The stand-in answers "not found" to everything
   outside this repository's own folder, so no foreign code is ever loaded. */
import { lab, sleep, ORIGIN } from '../lab.mjs';
const L = await lab(), out = {};
try { for (const b of ['x/../../attacker/repo@main', 'x/../../../npm/some-package@1.0.0']) { const v = await L.visitor(), t0 = Date.now(), p = await v.open('https://ranaji10.github.io/openworld-test/?b=' + encodeURIComponent(b)); await sleep(3000); out[b] = L.world.since(t0).filter(e => e.host === 'cdn.jsdelivr.net').map(e => e.host + e.path + ' (stand-in: ' + (e.mocked === 'refused' ? 'not found' : e.mocked) + ')'); await v.close(); } } catch (e) { out.error = String(e); }
await L.close(); console.log(JSON.stringify(out, null, 1));
