/* Open World: the window in which one signs in at another service, to show that an account there is one's own (js/proofs.js, server/proofs/worker.js). It opens with this page, goes on to the
   page of that service, and comes back here. What that service sends along stands in the address: a ticket that is good once and that only the small server of this site can hand in. It is taken
   out of the address at once, so that it is in no history, and told to the tab that asked, over a channel that only pages of this site can hear, until that tab says that it has it. A phone may
   keep that tab still until somebody looks at it again. Nothing is kept here. */
(function () {
  'use strict';
  var h = new URLSearchParams(location.hash.slice(1)), s = new URLSearchParams(location.search), get = function (k) { return s.get(k) || h.get(k) || ''; };
  var m = { state: get('state'), code: get('code'), iss: get('iss'), error: get('error') }, say = document.getElementById('say'), then = document.getElementById('then');
  if (location.hash === '#wait') return; /* on the way there */
  history.replaceState(null, '', location.pathname);
  var over = function (t) { say.textContent = t; then.hidden = false; };
  if (!m.state || typeof BroadcastChannel !== 'function') { over('Nothing was brought along.'); return; }
  var ch = new BroadcastChannel('openworld.signin'), n = 0, t = setInterval(tell, 500);
  function tell() { if (n++ > 600) { clearInterval(t); m = null; over('The world did not answer. Please sign in once more.'); return; } if (n === 8) then.hidden = false; ch.postMessage(m); }
  ch.onmessage = function (e) { if (!e.data || !e.data.got || !m || e.data.state !== m.state) return; clearInterval(t); m = null; ch.close(); over('Done.'); window.close(); };
  tell();
})();
