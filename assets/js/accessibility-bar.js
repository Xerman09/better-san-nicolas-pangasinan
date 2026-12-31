/**
 * BetterSanNicolas — Accessibility Toolbar
 * Provides High Contrast, Large Text, and Reduced Motion toggles persisted in localStorage.
 */
(function () {
  'use strict';

  var PREFS = [
    { id: 'a11y-contrast', cls: 'a11y-high-contrast', key: 'bsn_a11y_contrast' },
    { id: 'a11y-text', cls: 'a11y-large-text', key: 'bsn_a11y_text' },
    { id: 'a11y-motion', cls: 'a11y-reduced-motion', key: 'bsn_a11y_motion' }
  ];

  function initA11yBar() {
    PREFS.forEach(function (pref) {
      var btn = document.getElementById(pref.id);
      if (!btn) return;
      var enabled = false;
      try {
        enabled = localStorage.getItem(pref.key) === '1';
      } catch (_e) {}

      document.body.classList.toggle(pref.cls, enabled);
      btn.setAttribute('aria-pressed', String(enabled));

      btn.addEventListener('click', function () {
        var next = !document.body.classList.contains(pref.cls);
        document.body.classList.toggle(pref.cls, next);
        btn.setAttribute('aria-pressed', String(next));
        try {
          localStorage.setItem(pref.key, next ? '1' : '0');
        } catch (_e) {}
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initA11yBar);
  } else {
    initA11yBar();
  }
})();
