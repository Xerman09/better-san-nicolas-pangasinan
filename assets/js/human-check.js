/**
 * BetterSanNicolas — Passive Web Crypto SHA-256 PoW Anti-Bot Shield & SW Registrar
 * Runs silently in the background (no CAPTCHA popup) using subtle.digest('SHA-256'),
 * registers sw.js for offline emergency hotline resilience, and wires #vol-popup-overlay.
 */
(function () {
  'use strict';

  async function runPassivePow() {
    if (!window.crypto || !window.crypto.subtle) return;
    try {
      var challenge = 'bettersannicolaspangasinan:' + new Date().toISOString().slice(0, 10);
      var enc = new TextEncoder();
      var nonce = 0;
      while (nonce < 4096) {
        var buf = await window.crypto.subtle.digest('SHA-256', enc.encode(challenge + ':' + nonce));
        var view = new Uint8Array(buf);
        if (view[0] === 0 && (view[1] & 0xf0) === 0) {
          document.documentElement.setAttribute('data-bsn-shield', 'verified');
          try {
            sessionStorage.setItem('bsn_pow_verified', String(nonce));
          } catch (_e) {}
          return;
        }
        nonce++;
      }
    } catch (_err) {
      // Fail silently
    }
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
      });
    }
  }

  function initVolunteerPopup() {
    var openBtn = document.getElementById('open-vol-popup');
    var overlay = document.getElementById('vol-popup-overlay');
    var closeBtn = document.getElementById('vol-popup-close');
    if (!overlay) return;

    function close() { overlay.hidden = true; }
    if (openBtn) {
      openBtn.addEventListener('click', function () { overlay.hidden = false; });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', close);
    }
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !overlay.hidden) close();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      runPassivePow();
      initVolunteerPopup();
    });
  } else {
    runPassivePow();
    initVolunteerPopup();
  }
  registerServiceWorker();
})();
