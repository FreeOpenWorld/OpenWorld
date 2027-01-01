/* Open World: what this copy of the world is told before anything else runs.

   It used to be a block of script inside index.html. It lives in a file of its own so that index.html holds no
   script at all, and the page can tell the browser to run only script files of this site (the Content-Security-Policy
   line at the top of index.html). Keep it that way: whatever needs saying to the page in code goes into a file.

   commercial   Set this to true before you earn money from the site: it hides every layer whose source is free for
                personal use only, and takes the weather from MET Norway instead of Open-Meteo.
   selling      Puts Plus on sale, and makes the site a commercial one with it (the line below the settings does that). What has to
                be done before stands in server/plus/README.md. While it is false nobody is offered Plus and nobody is asked about.
   plus         The addresses for it: server (who has Plus, server/plus/worker.js), buy (Stripe's payment link), terms (the page with the
                terms and who sells it).
   support      The address of a page where visitors can give money (a payment link). Empty: the page Support this
                says that giving is being set up. Only an https address is used.
   reports      The address of the small server that takes reports of faults (server/reports/README.md). Empty: the page Report a problem
                offers mail and GitHub instead.
   proofs       Whose an account at another service is (js/proofs.js): server, the small server that looks (server/proofs/worker.js), and key, the public half of the key it signs
                with (its page /key). Without them nothing is asked, and anybody can name any account.
   nls          The old maps of Scotland and Britain by the National Library of Scotland (layers/archive.js): true once the Library has said yes to this site. They are free only where nobody earns
                with them, so they go away by themselves when Plus is on sale.
   links        The address of the small server that reads the page of a shop for a piece of furniture (server/links/README.md). Empty: a piece
                can only be made from a photo.
   nominatim    The second search for names, asked only while the first (Photon) is silent. The OpenStreetMap Foundation
                runs it for small sites and may ask one to stop: then write false here, and it is asked no more.
   firebase     Who may weave, and where their streams are kept: a Firebase project on its no-cost plan (see js/me.js).
                These values only name the project to a browser. They are meant to be public; what guards the data are
                the rules of the database (firestore.rules). Leave the block out and the world runs without accounts.
     files      The store for pictures and models that their owners show to others (js/files.js; its rules are
                store.rules.json). Leave this line out and files stay in the browser they were chosen in.
   google       For files out of a visitor's own Google Drive (js/drive.js): the name of this site with Google, and the only address Google sends
                anybody back to. Neither is a secret: every window that Google opens for this site carries both. Without this line, and at
                any other address, Google Drive is not offered. */
window.OW = { commercial: false, selling: false, nls: false, support: 'https://buy.stripe.com/bJe5kD8zb5Qq9PEeGh5AQ00', nominatim: true, google: { client: '588424615897-qla95rb71hi31ca2lm7i1nnn72kiv787.apps.googleusercontent.com', at: 'https://freeopenworld.github.io/OpenWorld/' }, reports: 'https://openworld-reports.ranaji10.workers.dev', links: 'https://openworld-links.ranaji10.workers.dev',
  plus: { server: 'https://openworld-plus.ranaji10.workers.dev', buy: 'https://buy.stripe.com/9B6aEXeXzgv49PEbu55AQ02', terms: 'terms.html' },
  proofs: { server: 'https://openworld-proofs.ranaji10.workers.dev', key: { x: 'qwHJPA4AxXcqUTYLUrD3SwPmrIpMEfyWjp0hX7iaQYE', y: 'PBslWHIgRQ-pbydKS4Mi5tsUGJroHVqonmr9IVok-PM' } },
  firebase: { apiKey: 'AIzaSyBj_DhfjHWe4QohenWFtrHzsJPeRk3TEsI', authDomain: 'open-world-earth.firebaseapp.com', projectId: 'open-world-earth', appId: '1:588424615897:web:027ba0041308c0e85d6bc8', files: 'https://open-world-earth-default-rtdb.europe-west1.firebasedatabase.app' } };
if (window.OW.selling) window.OW.commercial = true; /* whoever sells something is not a private site any more */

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
