/* Open World: dev.html only sends on. A test build is unpublished code, and it must not run at the address where
   visitors are signed in; so the branch that was asked for here is asked for at the test address instead. Only the
   name of the branch travels, and only if it looks like one. */
(function () { 'use strict'; var b = new URLSearchParams(location.search).get('b') || ''; var ok = b.length <= 120 && /^[A-Za-z0-9][A-Za-z0-9._-]*(?:\/[A-Za-z0-9][A-Za-z0-9._-]*)*$/.test(b) && b.indexOf('..') < 0; location.replace('https://ranaji10.github.io/openworld-test/' + (ok ? '?b=' + encodeURIComponent(b) : '')); })();
