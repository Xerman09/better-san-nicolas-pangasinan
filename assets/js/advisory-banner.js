/**
 * BetterSanNicolas — Critical-Only Advisory Banner
 * Stays hidden unless data/advisories.json contains an active entry with critical: true.
 * Renders all untrusted/JSON strings strictly via textContent (never innerHTML).
 */
(function () {
  'use strict';

  async function initAdvisoryBanner() {
    const banner = document.getElementById('advisory-banner');
    const textEl = document.getElementById('advisory-banner-text');
    const closeBtn = document.getElementById('advisory-banner-close');
    if (!banner || !textEl) return;

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        banner.hidden = true;
      });
    }

    try {
      const res = await fetch('data/advisories.json', { cache: 'no-store' });
      if (!res.ok) return;
      const items = await res.json();
      if (!Array.isArray(items) || items.length === 0) return;

      const active = items.find(function (item) {
        return item && item.critical === true && typeof item.message === 'string' && item.message.trim().length > 0;
      });
      if (!active) return;

      const prefix = active.source ? '[' + String(active.source).trim() + '] ' : '[CRITICAL ADVISORY] ';
      textEl.textContent = prefix + active.message.trim();
      banner.hidden = false;
    } catch (_err) {
      // Fail silently; keep banner hidden on network/offline errors
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAdvisoryBanner);
  } else {
    initAdvisoryBanner();
  }
})();
