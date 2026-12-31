/**
 * BetterSanNicolas — Transparency Dashboard & DPWH Pangasinan 3rd DEO Map Explorer
 * Guardrail G1: Plots ONLY verified DPWH Contract IDs explicitly naming San Nicolas, Pangasinan.
 * Uses textContent strictly (zero unsafe innerHTML).
 */
(function () {
  'use strict';

  var DPWH_CONTRACTS = [
    {
      id: '26AI0181',
      title: 'Construction/Rehabilitation of Multi-Purpose Building, Brgy. Poblacion East, San Nicolas, Pangasinan',
      barangay: 'Brgy. Poblacion East',
      amount: '₱14,782,153.30 (ABC ₱14,925,000.00)',
      contractor: 'R.F. Flores Construction',
      status: 'Awarded (2026) · DPWH Pangasinan 3rd DEO',
      lat: 16.07333,
      lon: 120.76639
    },
    {
      id: '26AI0223',
      title: 'Maintenance of Ambayaoan River Revetment 3, Ch. 0+000 – Ch. 0+140, Brgy. Fianza, San Nicolas, Pangasinan',
      barangay: 'Brgy. Fianza',
      amount: '₱5,583,353.21 (ABC ₱5,640,000.00)',
      contractor: 'Rivbros Construction Factors & Development',
      status: 'Awarded (2026; formerly 25AI0231) · DPWH Pangasinan 3rd DEO',
      lat: 16.14245,
      lon: 120.78042
    },
    {
      id: '25AI0229',
      title: 'Concreting of Brgy. Dalumpinas – Brgy. Lungao – Brgy. Malilion Farm-to-Market Road (FMR), San Nicolas, Pangasinan',
      barangay: 'Brgys. Dalumpinas, Lungao & Malilion',
      amount: '₱9,850,331.72 (ABC ₱9,950,000.00)',
      contractor: 'Rivbros Construction Factors & Development',
      status: 'Awarded / NTP (2026) · DPWH Pangasinan 3rd DEO',
      lat: 16.09375,
      lon: 120.75511
    },
    {
      id: '24AI0309',
      title: 'Construction of Farm-to-Market Road in Brgy. San Felipe West, San Nicolas, Pangasinan',
      barangay: 'Brgy. San Felipe West',
      amount: 'Verified DPWH Pangasinan 3rd DEO Civil Works',
      contractor: 'DPWH Pangasinan 3rd DEO Award',
      status: 'CY 2024 Contract · DPWH Pangasinan 3rd DEO',
      lat: 16.09965,
      lon: 120.71178
    },
    {
      id: '24AI0215',
      title: 'Construction of Slope Protection along Sabangan River, Brgy. Salpad – San Felipe, San Nicolas, Pangasinan',
      barangay: 'Brgy. Salpad – San Felipe',
      amount: 'Verified DPWH Pangasinan 3rd DEO Civil Works',
      contractor: 'Flordes Construction and Trading Corp.',
      status: 'NTP May 13, 2024 · DPWH Pangasinan 3rd DEO',
      lat: 16.12426,
      lon: 120.73661
    },
    {
      id: '19AI0399',
      title: 'Concreting of Brgy. San Isidro – Brgy. Dalumpinas FMR, Brgy. San Isidro & Brgy. Dalumpinas, San Nicolas, Pangasinan',
      barangay: 'Brgys. San Isidro & Dalumpinas',
      amount: 'Verified DPWH Pangasinan 3rd DEO Civil Works',
      contractor: 'Rivbros Construction Factors & Development',
      status: 'Contract Agreement Nov. 29, 2019 · DPWH Pangasinan 3rd DEO',
      lat: 16.1002,
      lon: 120.7559
    }
  ];

  var dpwhMap = null;
  var dpwhMarkers = [];

  function initDpwhMap() {
    var mapEl = document.getElementById('dpwh-leaflet-map');
    if (!mapEl || typeof window.L === 'undefined') return;
    if (dpwhMap) {
      setTimeout(function () { dpwhMap.invalidateSize(); }, 80);
      return;
    }

    dpwhMap = window.L.map(mapEl, { scrollWheelZoom: false }).setView([16.095, 120.758], 12);
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18
    }).addTo(dpwhMap);

    DPWH_CONTRACTS.forEach(function (c, idx) {
      var popupNode = document.createElement('div');
      var strong = document.createElement('strong');
      strong.textContent = c.id + ' — ' + c.barangay;
      var p1 = document.createElement('div');
      p1.style.fontSize = '0.82rem';
      p1.style.marginTop = '4px';
      p1.textContent = c.title;
      var p2 = document.createElement('div');
      p2.style.fontSize = '0.78rem';
      p2.style.color = '#475569';
      p2.style.marginTop = '4px';
      p2.textContent = c.contractor + ' · ' + c.amount;
      popupNode.appendChild(strong);
      popupNode.appendChild(p1);
      popupNode.appendChild(p2);

      var marker = window.L.marker([c.lat, c.lon]).addTo(dpwhMap).bindPopup(popupNode);
      dpwhMarkers[idx] = marker;
    });
  }

  function renderDpwhList() {
    var listEl = document.getElementById('dpwh-contracts-list');
    if (!listEl) return;
    listEl.textContent = '';

    DPWH_CONTRACTS.forEach(function (c, idx) {
      var item = document.createElement('div');
      item.className = 'dpwh-item' + (idx === 0 ? ' active' : '');
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');

      var head = document.createElement('div');
      head.style.display = 'flex';
      head.style.justifyContent = 'space-between';
      head.style.gap = '0.5rem';
      head.style.marginBottom = '0.25rem';

      var idEl = document.createElement('strong');
      idEl.style.color = '#0032a0';
      idEl.textContent = c.id;

      var brgyEl = document.createElement('span');
      brgyEl.style.fontSize = '0.76rem';
      brgyEl.style.fontWeight = '700';
      brgyEl.style.color = '#047857';
      brgyEl.textContent = c.barangay;

      head.appendChild(idEl);
      head.appendChild(brgyEl);

      var titleEl = document.createElement('div');
      titleEl.style.fontSize = '0.86rem';
      titleEl.style.fontWeight = '600';
      titleEl.textContent = c.title;

      var metaEl = document.createElement('div');
      metaEl.style.fontSize = '0.78rem';
      metaEl.style.color = '#475569';
      metaEl.style.marginTop = '0.3rem';
      metaEl.textContent = c.contractor + ' · ' + c.amount + ' · ' + c.status;

      item.appendChild(head);
      item.appendChild(titleEl);
      item.appendChild(metaEl);

      function focusContract() {
        listEl.querySelectorAll('.dpwh-item').forEach(function (el) { el.classList.remove('active'); });
        item.classList.add('active');
        if (dpwhMap && dpwhMarkers[idx]) {
          dpwhMap.setView([c.lat, c.lon], 14);
          dpwhMarkers[idx].openPopup();
        }
      }

      item.addEventListener('click', focusContract);
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          focusContract();
        }
      });

      listEl.appendChild(item);
    });
  }

  function initTransparencyTabs() {
    var tabs = document.querySelectorAll('[data-trans-tab]');
    var panels = document.querySelectorAll('[data-trans-panel]');
    if (!tabs.length) return;

    renderDpwhList();

    tabs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-trans-tab');
        tabs.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        panels.forEach(function (p) {
          p.hidden = p.getAttribute('data-trans-panel') !== target;
        });
        if (target === 'dpwh') {
          initDpwhMap();
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTransparencyTabs);
  } else {
    initTransparencyTabs();
  }
})();
