/* Open World: what this copy of the world is told before anything else runs.

   It used to be a block of script inside index.html. It lives in a file of its own so that index.html holds no
   script at all, and the page can tell the browser to run only script files of this site (the Content-Security-Policy
   line at the top of index.html). Keep it that way: whatever needs saying to the page in code goes into a file.

   commercial   Set this to true before you earn money from the site: it hides every layer whose source is free for
                personal use only, and takes the weather from MET Norway instead of Open-Meteo.
   support      The address of a page where visitors can give money (a payment link). Empty: the page Support this
                says that giving is being set up. Only an https address is used.
   nominatim    The second search for names, asked only while the first (Photon) is silent. The OpenStreetMap Foundation
                runs it for small sites and may ask one to stop: then write false here, and it is asked no more.
   firebase     Who may weave, and where their streams are kept: a Firebase project on its no-cost plan (see js/me.js).
                These values only name the project to a browser. They are meant to be public; what guards the data are
                the rules of the database (firestore.rules). Leave the block out and the world runs without accounts.
     files      The store for pictures and models that their owners show to others (js/files.js; its rules are
                store.rules.json). Leave this line out and files stay in the browser they were chosen in. */
window.OW = { commercial: false, support: '', nominatim: true,
  firebase: { apiKey: 'AIzaSyBj_DhfjHWe4QohenWFtrHzsJPeRk3TEsI', authDomain: 'open-world-earth.firebaseapp.com', projectId: 'open-world-earth', appId: '1:588424615897:web:027ba0041308c0e85d6bc8', files: 'https://open-world-earth-default-rtdb.europe-west1.firebasedatabase.app' } };

/* The world is not shown inside a frame of another website. There, somebody could lay their own picture over it and
   have a visitor press a button here without knowing it. GitHub Pages cannot send the header that forbids framing,
   so the page looks for itself: a frame of this site's own address (as used for trying a narrow screen) is fine. */
(function () {
  'use strict';
  let own = true; try { own = window.top === window.self || window.top.location.origin === window.location.origin; } catch (e) { own = false; }
  if (own) return;
  window.OW = null;
  const p = document.createElement('p'), a = document.createElement('a'); a.href = String(window.location.href); a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = 'Open it in a tab of its own';
  p.className = 'framed'; p.append('Open World does not run inside another website. ', a, '.');
  document.body.replaceChildren(p);
  if (window.stop) window.stop(); /* nothing further is fetched or run */
})();
