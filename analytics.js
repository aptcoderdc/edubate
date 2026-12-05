// Google Analytics 4 for Edubate: the one place to set the measurement ID.
// GA loads only on the live domain (never on localhost, previews or the github.io address).
// The Google Search Console verification tag lives in index.html (search for "google-site-verification").
(function () {
  'use strict';

  var GA_MEASUREMENT_ID = ''; // e.g. 'G-XXXXXXXXXX'
  var LIVE_HOSTS = ['www.edubate.in', 'edubate.in'];

  if (!GA_MEASUREMENT_ID || LIVE_HOSTS.indexOf(window.location.hostname) === -1) return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);
})();
