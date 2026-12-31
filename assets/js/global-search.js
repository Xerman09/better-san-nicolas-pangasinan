/**
 * BetterSanNicolas — Global Search Modal (Ctrl+K / Cmd+K)
 * Indexes all 33 official barangays (exact PSA 2020/2024 & COMELEC 2025 sums:
 * 39,778 / 40,144 / 27,371), 2025–2028 elected officials, frontline offices,
 * verified landmarks, DepEd schools, and verified emergency hotlines.
 * Renders all DOM nodes strictly via textContent.
 */
(function () {
  'use strict';

  var BARANGAYS = [
    { name: 'Bensican', cls: 'Rural', pop2020: 749, pop2024: 724, voters2025: 568 },
    { name: 'Cabitnongan', cls: 'Rural', pop2020: 1349, pop2024: 1419, voters2025: 958 },
    { name: 'Caboloan', cls: 'Rural', pop2020: 919, pop2024: 916, voters2025: 656, alias: 'Cabuloan' },
    { name: 'Cacabugaoan', cls: 'Rural', pop2020: 1404, pop2024: 1369, voters2025: 955 },
    { name: 'Calanutian', cls: 'Rural', pop2020: 590, pop2024: 598, voters2025: 396 },
    { name: 'Calaocan', cls: 'Rural', pop2020: 1266, pop2024: 1228, voters2025: 892 },
    { name: 'Camanggaan', cls: 'Rural', pop2020: 762, pop2024: 727, voters2025: 460, alias: 'Camangaan' },
    { name: 'Camindoroan', cls: 'Rural', pop2020: 587, pop2024: 600, voters2025: 436 },
    { name: 'Casaratan', cls: 'Urban', pop2020: 1324, pop2024: 1277, voters2025: 903 },
    { name: 'Dalumpinas', cls: 'Rural', pop2020: 1687, pop2024: 1637, voters2025: 1076 },
    { name: 'Fianza', cls: 'Rural', pop2020: 980, pop2024: 987, voters2025: 610 },
    { name: 'Lungao', cls: 'Rural', pop2020: 795, pop2024: 751, voters2025: 488 },
    { name: 'Malico', cls: 'Rural', pop2020: 348, pop2024: 381, voters2025: 307 },
    { name: 'Malilion', cls: 'Rural', pop2020: 1269, pop2024: 1288, voters2025: 888 },
    { name: 'Nagkaysa', cls: 'Urban', pop2020: 987, pop2024: 997, voters2025: 740 },
    { name: 'Nining', cls: 'Rural', pop2020: 515, pop2024: 534, voters2025: 382 },
    { name: 'Poblacion East', cls: 'Urban', pop2020: 2567, pop2024: 2551, voters2025: 1815 },
    { name: 'Poblacion West', cls: 'Urban', pop2020: 610, pop2024: 592, voters2025: 504 },
    { name: 'Salingcob', cls: 'Rural', pop2020: 974, pop2024: 980, voters2025: 675 },
    { name: 'Salpad', cls: 'Rural', pop2020: 562, pop2024: 651, voters2025: 443 },
    { name: 'San Felipe East', cls: 'Rural', pop2020: 3481, pop2024: 3508, voters2025: 2196 },
    { name: 'San Felipe West', cls: 'Rural', pop2020: 1235, pop2024: 1231, voters2025: 901 },
    { name: 'San Isidro', cls: 'Rural', pop2020: 899, pop2024: 887, voters2025: 617 },
    { name: 'San Jose', cls: 'Rural', pop2020: 1200, pop2024: 1251, voters2025: 868 },
    { name: 'San Rafael Centro', cls: 'Rural', pop2020: 900, pop2024: 954, voters2025: 652 },
    { name: 'San Rafael East', cls: 'Rural', pop2020: 988, pop2024: 1036, voters2025: 716 },
    { name: 'San Rafael West', cls: 'Rural', pop2020: 1662, pop2024: 1745, voters2025: 1146 },
    { name: 'San Roque', cls: 'Rural', pop2020: 2861, pop2024: 2834, voters2025: 1933 },
    { name: 'Santa Maria East', cls: 'Rural', pop2020: 2029, pop2024: 2125, voters2025: 1289 },
    { name: 'Santa Maria West', cls: 'Rural', pop2020: 1457, pop2024: 1465, voters2025: 978 },
    { name: 'Santo Tomas', cls: 'Rural', pop2020: 591, pop2024: 550, voters2025: 489 },
    { name: 'Siblot', cls: 'Rural', pop2020: 1436, pop2024: 1465, voters2025: 879 },
    { name: 'Sobol', cls: 'Rural', pop2020: 795, pop2024: 886, voters2025: 555 }
  ];

  var STATIC_ITEMS = [
    // Elected Officials 2025–2028
    { title: 'Hon. Dr. Alicia "Alice" L. Primicias-Enriquez', category: 'Official', meta: 'Municipal Mayor (2025–2028 · Lakas-CMD · 15,494 votes)', href: '#leadership' },
    { title: 'Hon. Maricon Vindy A. Operaña', category: 'Official', meta: 'Municipal Vice Mayor (2025–2028 · NP · 11,915 votes)', href: '#leadership' },
    { title: 'Hon. Marlyn "Len" L. Primicias-Agabas', category: 'Official', meta: '6th District Representative (Lakas-CMD · 15,466 votes in San Nicolas)', href: '#leadership' },
    { title: 'Hon. Francisco "Kiko" O. Bravo Jr.', category: 'Official', meta: 'Sangguniang Bayan Member #1 (Lakas-CMD · 11,054 votes)', href: '#leadership' },
    { title: 'Hon. Jairus Thom D. Dulay', category: 'Official', meta: 'Sangguniang Bayan Member #2 (Lakas-CMD · 10,668 votes)', href: '#leadership' },
    { title: 'Hon. Amorsolo R. Pulido', category: 'Official', meta: 'Sangguniang Bayan Member #3 (Lakas-CMD · 9,951 votes)', href: '#leadership' },
    { title: 'Hon. Rosewill "Queen" P. Descargar-De Castro', category: 'Official', meta: 'Sangguniang Bayan Member #4 (Lakas-CMD · 9,652 votes)', href: '#leadership' },
    { title: 'Hon. Pedrelito M. Bibat', category: 'Official', meta: 'Sangguniang Bayan Member #5 (Lakas-CMD · 9,630 votes)', href: '#leadership' },
    { title: 'Hon. Jose M. Serquiña Jr.', category: 'Official', meta: 'Sangguniang Bayan Member #6 (PMP · 9,086 votes)', href: '#leadership' },
    { title: 'Hon. Reniel G. Ancheta', category: 'Official', meta: 'Sangguniang Bayan Member #7 (NPC · 7,922 votes)', href: '#leadership' },
    { title: 'Hon. Rene Q. Jamandre', category: 'Official', meta: 'Sangguniang Bayan Member #8 (IND · 7,866 votes)', href: '#leadership' },
    { title: 'Hon. Jason S. Ramirez', category: 'Official', meta: 'Ex-Officio SB Member — ABC President', href: '#leadership' },
    { title: 'Hon. Gian Jethro U. Manansala', category: 'Official', meta: 'Ex-Officio SB Member — SK Municipal Federation President', href: '#leadership' },
    { title: 'Hon. Felixrey Lorenzo', category: 'Official', meta: 'Ex-Officio SB Member — IP Mandatory Representative (IPMR)', href: '#leadership' },

    // Frontline Services & Offices
    { title: 'Office of the Municipal Mayor & Municipal Hall', category: 'Service', meta: 'Rizal St., Brgy. Poblacion East · 0917-813-9705', href: '#municipal-services-gateway' },
    { title: 'Local Civil Registry (Birth, Marriage, Death Certificates)', category: 'Service', meta: 'Municipal Hall, Brgy. Poblacion East', href: '#municipal-services-gateway' },
    { title: 'Business Permits & Licensing Office (BPLO)', category: 'Service', meta: 'New & renewal business permits · Citizen\'s Charter', href: '#municipal-services-gateway' },
    { title: 'Municipal Treasurer / Real Property Tax (RPT)', category: 'Service', meta: 'RPT payments, cedula, tax clearances', href: '#municipal-services-gateway' },
    { title: 'San Nicolas Rural Health Unit (RHU)', category: 'Service', meta: 'Brgy. Poblacion West · 0950-514-6686 / 0999-855-8739', href: '#municipal-services-gateway' },
    { title: 'MSWDO — Social Welfare & Assistance', category: 'Service', meta: 'Senior Citizen, PWD, Solo Parent, AICS assistance', href: '#municipal-services-gateway' },
    { title: 'Transparency Dashboard (Budget, BLGF, DPWH, COA)', category: 'Transparency', meta: 'CY 2026 Budget ₱296.36M · 6 Verified DPWH Contracts', href: '#transparency' },

    // Verified Landmarks
    { title: 'Red Arrow Monument & Villa Verde Trail', category: 'Landmark', meta: 'Brgy. Santa Maria East / Brgy. Malico · WWII Heritage', href: '#landmarks' },
    { title: 'St. Nicholas of Tolentino Parish Church', category: 'Landmark', meta: 'Brgy. Poblacion East · Diocese of Urdaneta (est. 1846)', href: '#landmarks' },
    { title: 'San Nicolas Old Municipal Hall & Town Plaza', category: 'Landmark', meta: 'Rizal St., Brgy. Poblacion East', href: '#landmarks' },
    { title: 'Agpay Eco Park & Agpay Falls', category: 'Landmark', meta: 'Brgy. San Felipe East · Forester Jose Cabanayan Nature Park', href: '#landmarks' },
    { title: 'Malico WWII Memorials & Highland View', category: 'Landmark', meta: 'Brgy. Malico · Salacsac Pass & Caraballo Gateway', href: '#landmarks' },
    { title: 'Lipit Falls & Cabalisian River', category: 'Landmark', meta: 'Brgy. Santa Maria East · Eco-Tourism Site', href: '#landmarks' },
    { title: 'Pinsal Falls 1, 2 & 3', category: 'Landmark', meta: 'Sitio Nagsimbaoaan, Brgy. Cacabugaoan', href: '#landmarks' },

    // Verified DepEd Schools
    { title: 'San Nicolas National High School (ID 300354)', category: 'School', meta: 'Public JHS/SHS · Brgy. Poblacion East', href: '#gis-directory' },
    { title: 'Red Arrow High School (ID 400234)', category: 'School', meta: 'Private JHS/SHS · Brgy. Poblacion West', href: '#gis-directory' },
    { title: 'Children\'s Learning Center (ID 400232)', category: 'School', meta: 'Private · Brgy. Poblacion West', href: '#gis-directory' },
    { title: 'East Central School', category: 'School', meta: 'Public Elementary · Brgy. Poblacion East', href: '#gis-directory' },
    { title: 'Dalumpinas Elementary School', category: 'School', meta: 'Public Elementary · Brgy. Dalumpinas', href: '#gis-directory' },

    // Emergency Hotlines & Utilities
    { title: 'MDRRMO San Nicolas (Disaster & Rescue)', category: 'Hotline', meta: '0917-813-0141 · PDRRMO backup (075) 600-0692', href: '#hotlines' },
    { title: 'BFP San Nicolas Fire Station', category: 'Hotline', meta: '0917-187-4611 · OPFM backup (075) 569-5387', href: '#hotlines' },
    { title: 'PNP San Nicolas Police Station', category: 'Hotline', meta: '0920-841-0437 / 0998-598-5142 · Brgy. Poblacion East', href: '#hotlines' },
    { title: 'Eastern Pangasinan District Hospital (Tayug)', category: 'Hotline', meta: '(075) 572-4339 / 0925-572-0004 · Nearest Level-2 Hospital', href: '#hotlines' },
    { title: 'San Nicolas Water District (SANIWAD)', category: 'Hotline', meta: '0999-889-8987 / (075) 632-2510 · Zamora St.', href: '#hotlines' },
    { title: 'PANELCO III (Eastern Area Office — Tayug)', category: 'Hotline', meta: '0933-815-4100 / 0906-510-9373 · Main (075) 568-2413', href: '#hotlines' }
  ];

  var ALL_ITEMS = BARANGAYS.map(function (b) {
    return {
      title: 'Brgy. ' + b.name + (b.alias ? ' (' + b.alias + ')' : ''),
      category: 'Barangay',
      meta: b.cls + ' · PSA 2024: ' + b.pop2024.toLocaleString() + ' · PSA 2020: ' + b.pop2020.toLocaleString() + ' · 2025 Voters: ' + b.voters2025.toLocaleString(),
      href: '#explore-by-barangay',
      barangayName: b.name
    };
  }).concat(STATIC_ITEMS);

  function initSearch() {
    var modal = document.getElementById('global-search-modal');
    var input = document.getElementById('global-search-input');
    var resultsEl = document.getElementById('global-search-results');
    var closeBtn = document.getElementById('global-search-close');
    var triggerBtn = document.getElementById('global-search-trigger');
    var mobileBtn = document.getElementById('mobile-menu-toggle');
    var nav = document.getElementById('main-nav');

    if (mobileBtn && nav) {
      mobileBtn.addEventListener('click', function () {
        var expanded = nav.classList.toggle('open');
        mobileBtn.setAttribute('aria-expanded', String(expanded));
      });
      nav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          nav.classList.remove('open');
          mobileBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    if (!modal || !input || !resultsEl) return;

    function renderResults(query) {
      var q = (query || '').trim().toLowerCase();
      var matches = q
        ? ALL_ITEMS.filter(function (item) {
            return (
              item.title.toLowerCase().includes(q) ||
              item.category.toLowerCase().includes(q) ||
              item.meta.toLowerCase().includes(q)
            );
          }).slice(0, 14)
        : ALL_ITEMS.slice(0, 10);

      resultsEl.textContent = '';
      if (matches.length === 0) {
        var empty = document.createElement('p');
        empty.style.padding = '1rem';
        empty.style.margin = '0';
        empty.style.color = '#475569';
        empty.textContent = 'No matching barangays, officials, services, or hotlines found for "' + query + '".';
        resultsEl.appendChild(empty);
        return;
      }

      matches.forEach(function (item) {
        var a = document.createElement('a');
        a.className = 'search-result-item';
        a.href = item.href;

        var top = document.createElement('div');
        top.style.display = 'flex';
        top.style.justifyContent = 'space-between';
        top.style.gap = '0.5rem';

        var strong = document.createElement('strong');
        strong.textContent = item.title;

        var badge = document.createElement('span');
        badge.style.fontSize = '0.72rem';
        badge.style.fontWeight = '700';
        badge.style.color = '#0032a0';
        badge.textContent = item.category;

        top.appendChild(strong);
        top.appendChild(badge);

        var sub = document.createElement('div');
        sub.style.fontSize = '0.8rem';
        sub.style.color = '#475569';
        sub.textContent = item.meta;

        a.appendChild(top);
        a.appendChild(sub);

        a.addEventListener('click', function () {
          closeModal();
          if (item.barangayName && typeof window.selectSanNicolasBarangay === 'function') {
            window.selectSanNicolasBarangay(item.barangayName);
          }
        });
        resultsEl.appendChild(a);
      });
    }

    function openModal(initialQuery) {
      modal.hidden = false;
      if (typeof initialQuery === 'string') {
        input.value = initialQuery;
      }
      renderResults(input.value);
      setTimeout(function () { input.focus(); }, 20);
    }

    function closeModal() {
      modal.hidden = true;
    }

    window.openBetterSanNicolasSearch = openModal;

    if (triggerBtn) {
      triggerBtn.addEventListener('click', function () { openModal(''); });
    }
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
    input.addEventListener('input', function () {
      renderResults(input.value);
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (modal.hidden) openModal('');
        else closeModal();
      } else if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSearch);
  } else {
    initSearch();
  }
})();
