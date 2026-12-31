/**
 * BetterSanNicolas — Street Map | Live Typhoon Radar (Windy) Toggle
 * Centers strictly on San Nicolas, Pangasinan (16.0689, 120.7619).
 */
(function () {
  'use strict';

  function initMapRadarToggle() {
    var btnStreet = document.getElementById('map-tab-street');
    var btnWindy = document.getElementById('map-tab-windy');
    var panelStreet = document.getElementById('map-panel-street');
    var panelWindy = document.getElementById('map-panel-windy');
    var windyFrame = document.getElementById('windy-radar-iframe');
    if (!btnStreet || !btnWindy || !panelStreet || !panelWindy) return;

    function showMode(mode) {
      var isWindy = mode === 'windy';
      btnStreet.classList.toggle('active', !isWindy);
      btnWindy.classList.toggle('active', isWindy);
      btnStreet.setAttribute('aria-selected', String(!isWindy));
      btnWindy.setAttribute('aria-selected', String(isWindy));
      panelStreet.hidden = isWindy;
      panelWindy.hidden = !isWindy;
      if (isWindy && windyFrame && !windyFrame.getAttribute('src')) {
        windyFrame.setAttribute(
          'src',
          'https://embed.windy.com/embed.html?type=map&location=coordinates&metricRain=mm&metricTemp=%C2%B0C&metricWind=km/h&zoom=9&overlay=radar&product=radar&level=surface&lat=16.0689&lon=120.7619'
        );
      }
    }

    btnStreet.addEventListener('click', function () { showMode('street'); });
    btnWindy.addEventListener('click', function () { showMode('windy'); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMapRadarToggle);
  } else {
    initMapRadarToggle();
  }
})();
