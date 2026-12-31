/**
 * BetterSanNicolas — Verified News Headlines Renderer
 * Loads data/news-headlines.json and renders strictly via textContent.
 */
(function () {
  'use strict';

  async function initNewsHeadlines() {
    var grid = document.getElementById('news-headlines-grid');
    if (!grid) return;

    try {
      var res = await fetch('data/news-headlines.json');
      if (!res.ok) return;
      var data = await res.json();
      var items = Array.isArray(data.headlines) ? data.headlines : [];

      grid.textContent = '';
      if (items.length === 0) {
        var empty = document.createElement('p');
        empty.style.color = '#475569';
        empty.textContent = 'No recent disambiguated headlines available. Visit sannicolaspangasinan.gov.ph for official municipal announcements.';
        grid.appendChild(empty);
        return;
      }

      items.forEach(function (item) {
        var card = document.createElement('article');
        card.className = 'card';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.justifyContent = 'space-between';

        var meta = document.createElement('div');
        meta.style.fontSize = '0.76rem';
        meta.style.fontWeight = '700';
        meta.style.color = '#047857';
        meta.style.marginBottom = '0.4rem';
        meta.textContent = (item.source || 'News') + (item.publishedAt ? ' · ' + item.publishedAt : '');

        var h3 = document.createElement('h3');
        h3.style.margin = '0 0 0.75rem';
        h3.style.fontSize = '0.98rem';
        h3.style.lineHeight = '1.4';
        h3.textContent = item.title;

        var a = document.createElement('a');
        a.href = item.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.style.fontSize = '0.84rem';
        a.style.fontWeight = '700';
        a.textContent = 'Read verified report →';

        card.appendChild(meta);
        card.appendChild(h3);
        card.appendChild(a);
        grid.appendChild(card);
      });
    } catch (_err) {
      // Fail silently offline
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNewsHeadlines);
  } else {
    initNewsHeadlines();
  }
})();
