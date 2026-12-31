/**
 * BetterSanNicolas — Interactive 33-Barangay Voronoi SVG Explorer
 * Loads data/sannicolas-pangasinan-barangays-map.json and renders all 33 official barangays.
 * Uses textContent & createElementNS strictly (zero innerHTML).
 */
(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  async function initBarangayExplorer() {
    var svgWrap = document.getElementById('barangay-svg-container');
    var pillsWrap = document.getElementById('barangay-pills-container');
    var detailTitle = document.getElementById('brgy-detail-name');
    var detailMeta = document.getElementById('brgy-detail-meta');
    var detailPop2024 = document.getElementById('brgy-detail-pop2024');
    var detailPop2020 = document.getElementById('brgy-detail-pop2020');
    var detailVoters = document.getElementById('brgy-detail-voters');
    var detailNotes = document.getElementById('brgy-detail-notes');
    var detailDir = document.getElementById('brgy-detail-directions');
    if (!svgWrap || !pillsWrap) return;

    try {
      var res = await fetch('data/sannicolas-pangasinan-barangays-map.json');
      if (!res.ok) return;
      var data = await res.json();
      var barangays = data.barangays || [];
      if (!barangays.length) return;

      var svg = document.createElementNS(SVG_NS, 'svg');
      svg.setAttribute('viewBox', data.viewBox || '0 0 640 520');
      svg.setAttribute('role', 'img');
      svg.setAttribute('aria-label', 'Interactive map of the 33 barangays of San Nicolas, Pangasinan');

      var polyMap = {};
      var pillMap = {};

      function selectBarangay(b) {
        Object.keys(polyMap).forEach(function (k) {
          polyMap[k].classList.toggle('active', k === b.name);
        });
        Object.keys(pillMap).forEach(function (k) {
          pillMap[k].classList.toggle('active', k === b.name);
        });
        if (detailTitle) detailTitle.textContent = 'Brgy. ' + b.name;
        if (detailMeta) detailMeta.textContent = 'PSGC ' + b.psgc + ' · ' + b.classification + ' Barangay · San Nicolas, Pangasinan 2447';
        if (detailPop2024) detailPop2024.textContent = Number(b.pop2024).toLocaleString();
        if (detailPop2020) detailPop2020.textContent = Number(b.pop2020).toLocaleString();
        if (detailVoters) detailVoters.textContent = Number(b.voters2025).toLocaleString();
        if (detailNotes) detailNotes.textContent = b.notes || '';
        if (detailDir) detailDir.href = b.directionsUrl || ('https://www.google.com/maps/search/?api=1&query=' + b.lat + ',' + b.lon);
      }

      window.selectSanNicolasBarangay = function (name) {
        var found = barangays.find(function (x) {
          return x.name.toLowerCase() === String(name).toLowerCase();
        });
        if (found) selectBarangay(found);
      };

      barangays.forEach(function (b) {
        var pathEl = document.createElementNS(SVG_NS, 'path');
        pathEl.setAttribute('d', b.path);
        pathEl.setAttribute('class', 'brgy-poly');
        pathEl.setAttribute('tabindex', '0');
        pathEl.setAttribute('role', 'button');
        pathEl.setAttribute('aria-label', 'Brgy. ' + b.name + ' — PSA 2024 Pop: ' + b.pop2024);

        var titleEl = document.createElementNS(SVG_NS, 'title');
        titleEl.textContent = 'Brgy. ' + b.name + ' (2024: ' + b.pop2024.toLocaleString() + ' | Voters: ' + b.voters2025.toLocaleString() + ')';
        pathEl.appendChild(titleEl);

        pathEl.addEventListener('click', function () { selectBarangay(b); });
        pathEl.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectBarangay(b);
          }
        });
        svg.appendChild(pathEl);
        polyMap[b.name] = pathEl;

        var pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'brgy-pill';
        pill.textContent = b.name;
        pill.addEventListener('click', function () { selectBarangay(b); });
        pillsWrap.appendChild(pill);
        pillMap[b.name] = pill;
      });

      // Outer municipal boundary stroke
      if (data.boundaryPath) {
        var border = document.createElementNS(SVG_NS, 'path');
        border.setAttribute('d', data.boundaryPath);
        border.setAttribute('fill', 'none');
        border.setAttribute('stroke', '#00216b');
        border.setAttribute('stroke-width', '2.4');
        border.setAttribute('pointer-events', 'none');
        svg.appendChild(border);
      }

      svgWrap.textContent = '';
      svgWrap.appendChild(svg);

      var defaultBrgy = barangays.find(function (x) { return x.name === 'Poblacion East'; }) || barangays[0];
      selectBarangay(defaultBrgy);
    } catch (_err) {
      // Fail silently
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBarangayExplorer);
  } else {
    initBarangayExplorer();
  }
})();
