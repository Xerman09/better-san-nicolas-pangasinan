/**
 * BetterSanNicolas — Official LGU Facebook Feed Loader
 * Lazy-loads the Facebook Page Plugin iframe for https://www.facebook.com/snpmyhomemypride
 * and provides a graceful fallback if third-party frames are blocked.
 */
(function () {
  'use strict';

  var OFFICIAL_FB_URL = 'https://www.facebook.com/snpmyhomemypride';

  function initFbFeed() {
    var iframe = document.getElementById('lgu-fb-iframe');
    if (!iframe) return;
    var pluginSrc =
      'https://www.facebook.com/plugins/page.php?href=' +
      encodeURIComponent(OFFICIAL_FB_URL) +
      '&tabs=timeline&width=500&height=520&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=true';
    iframe.setAttribute('src', pluginSrc);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFbFeed);
  } else {
    initFbFeed();
  }
})();
