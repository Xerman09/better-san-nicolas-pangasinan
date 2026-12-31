/**
 * BetterSanNicolas — Municipal Geospatial Directory (Leaflet GIS Explorer)
 * Loads data/sannicolas-pangasinan-gis.json (OSM Relation 17631782 boundary + 50 verified POIs).
 * Renders all popup & list text strictly via textContent.
 */
(function () {
  'use strict';

  var CATEGORY_COLORS = {
    'Municipal Gov': '#0032a0',
    'Barangay': '#2563eb',
    'Health / Clinic': '#dc2626',
    'Schools': '#d97706',
    'Landmarks': '#047857'
  };

  async function initGisExplorer() {
    var mapEl = document.getElementById('gis-leaflet-map');
    var filterBar = document.getElementById('gis-filter-bar');
    var countEl = document.getElementById('gis-poi-count');
    if (!mapEl || typeof window.L === 'undefined') return;

    try {
      var res = await fetch('data/sannicolas-pangasinan-gis.json');
      if (!res.ok) return;
      var data = await res.json();
      var pois = data.pois || [];

      var map = window.L.map(mapEl, { scrollWheelZoom: false }).setView([16.095, 120.765], 12);
      window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 18
      }).addTo(map);

      if (Array.isArray(data.boundary) && data.boundary.length > 2) {
        var poly = window.L.polygon(data.boundary, {
          color: '#0032a0',
          weight: 2.5,
          fillColor: '#0032a0',
          fillOpacity: 0.06
        }).addTo(map);
        map.fitBounds(poly.getBounds(), { padding: [16, 16] });
      }

      var layerGroup = window.L.layerGroup().addTo(map);

      function renderCategory(cat) {
        layerGroup.clearLayers();
        var filtered = cat === 'All'
          ? pois
          : pois.filter(function (p) { return p.category === cat; });

        if (countEl) {
          countEl.textContent = filtered.length + ' verified POIs displayed';
        }

        filtered.forEach(function (p) {
          var color = CATEGORY_COLORS[p.category] || '#0032a0';
          var marker = window.L.circleMarker([p.lat, p.lon], {
            radius: p.category === 'Barangay' ? 5 : 7,
            fillColor: color,
            color: '#ffffff',
            weight: 1.5,
            opacity: 1,
            fillOpacity: 0.92
          });

          var popup = document.createElement('div');
          var title = document.createElement('strong');
          title.textContent = p.name;
          var catLine = document.createElement('div');
          catLine.style.fontSize = '0.76rem';
          catLine.style.fontWeight = '700';
          catLine.style.color = color;
          catLine.textContent = p.category + ' · ' + p.barangay;
          var noteLine = document.createElement('div');
          noteLine.style.fontSize = '0.78rem';
          noteLine.style.color = '#475569';
          noteLine.style.marginTop = '3px';
          noteLine.textContent = p.note || p.address || '';

          popup.appendChild(title);
          popup.appendChild(catLine);
          popup.appendChild(noteLine);

          marker.bindPopup(popup).addTo(layerGroup);
        });
      }

      if (filterBar) {
        var cats = ['All'].concat(data.categories || []);
        filterBar.textContent = '';
        cats.forEach(function (cat, idx) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'tab-btn' + (idx === 0 ? ' active' : '');
          btn.textContent = cat;
          btn.addEventListener('click', function () {
            filterBar.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            renderCategory(cat);
          });
          filterBar.appendChild(btn);
        });
      }

      renderCategory('All');
    } catch (_err) {
      // Fail silently
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGisExplorer);
  } else {
    initGisExplorer();
  }
})();
