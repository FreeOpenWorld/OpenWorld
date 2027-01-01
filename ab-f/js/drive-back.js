/* Open World: the end of Google's window (js/drive.js). What Google sends along stands behind the # of the address: a pass for one hour,
   good for the files just chosen, and which files these are. It is taken out of the address at once, so that it is in no history, and
   told to the tab that asked, over a channel that only pages of this site can hear, until that tab says that it has it. A phone may keep
   that tab still until somebody looks at it again. Nothing is kept here. */
(function () {
  'use strict';
  var h = new URLSearchParams(location.hash.slice(1)), s = new URLSearchParams(location.search), get = function (k) { return h.get(k) || s.get(k) || ''; };
  var m = { state: get('state'), token: get('access_token'), ids: get('picked_file_ids'), error: get('error') }, say = document.getElementById('say'), then = document.getElementById('then');
  history.replaceState(null, '', location.pathname);
  var over = function (t) { say.textContent = t; then.hidden = false; };
  if (!m.state || typeof BroadcastChannel !== 'function') { over('Nothing was brought along.'); return; }
  var ch = new BroadcastChannel('openworld.drive'), n = 0, t = setInterval(tell, 500);
  function tell() { if (n++ > 600) { clearInterval(t); m = null; over('The world did not answer. Please choose once more.'); return; } if (n === 8) then.hidden = false; ch.postMessage(m); }
  ch.onmessage = function (e) { if (!e.data || !e.data.got || !m || e.data.state !== m.state) return; clearInterval(t); m = null; ch.close(); over('Done.'); window.close(); };
  tell();
})();
