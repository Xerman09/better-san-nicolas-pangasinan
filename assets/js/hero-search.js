/**
 * BetterSanNicolas — Hero Quick Search Form Handler
 * Opens the Ctrl+K global search modal pre-populated with the user's query.
 */
(function () {
  'use strict';

  function initHeroSearch() {
    var form = document.getElementById('hero-search-form');
    var input = document.getElementById('hero-search-input');
    if (!form || !input) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (typeof window.openBetterSanNicolasSearch === 'function') {
        window.openBetterSanNicolasSearch(input.value || '');
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroSearch);
  } else {
    initHeroSearch();
  }
})();
