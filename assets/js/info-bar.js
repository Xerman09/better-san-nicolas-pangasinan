/**
 * BetterSanNicolas — Real-Time Info Bar
 * Live Philippine Standard Time (PHT), Open-Meteo live weather for San Nicolas, Pangasinan
 * (16.0689, 120.7619), and live PHP/USD FX from open.er-api.com.
 */
(function () {
  'use strict';

  var SANNICOLAS_LAT = 16.0689;
  var SANNICOLAS_LON = 120.7619;

  var WEATHER_LABELS = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Foggy',
    48: 'Rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    61: 'Light rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    80: 'Rain showers',
    81: 'Moderate showers',
    82: 'Heavy showers',
    95: 'Thunderstorm'
  };

  function updateClock() {
    var clockEl = document.getElementById('info-bar-clock');
    if (!clockEl) return;
    try {
      var now = new Date();
      var fmt = new Intl.DateTimeFormat('en-PH', {
        timeZone: 'Asia/Manila',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });
      clockEl.textContent = fmt.format(now) + ' PHT';
    } catch (_e) {
      clockEl.textContent = new Date().toLocaleTimeString();
    }
  }

  async function fetchWeather() {
    var weatherEl = document.getElementById('info-bar-weather');
    if (!weatherEl) return;
    try {
      var url =
        'https://api.open-meteo.com/v1/forecast?latitude=' +
        SANNICOLAS_LAT +
        '&longitude=' +
        SANNICOLAS_LON +
        '&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FManila';
      var res = await fetch(url);
      if (!res.ok) return;
      var data = await res.json();
      var cur = data && data.current;
      if (!cur) return;
      var desc = WEATHER_LABELS[cur.weather_code] || 'Fair';
      weatherEl.textContent =
        'San Nicolas: ' +
        Math.round(cur.temperature_2m) +
        '°C · ' +
        desc +
        ' · Humidity ' +
        Math.round(cur.relative_humidity_2m) +
        '%';
    } catch (_e) {
      weatherEl.textContent = 'San Nicolas, Pangasinan (16.07°N, 120.76°E)';
    }
  }

  async function fetchFx() {
    var fxEl = document.getElementById('info-bar-fx');
    if (!fxEl) return;
    try {
      var res = await fetch('https://open.er-api.com/v6/latest/PHP');
      if (!res.ok) return;
      var data = await res.json();
      var usdRate = data && data.rates && data.rates.USD;
      if (!usdRate) return;
      var phpPerUsd = (1 / usdRate).toFixed(2);
      fxEl.textContent = 'USD/PHP: ₱' + phpPerUsd;
    } catch (_e) {
      fxEl.textContent = 'Currency: PHP (₱)';
    }
  }

  function initInfoBar() {
    updateClock();
    setInterval(updateClock, 1000);
    fetchWeather();
    fetchFx();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInfoBar);
  } else {
    initInfoBar();
  }
})();
