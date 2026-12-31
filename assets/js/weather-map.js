/**
 * BetterSanNicolas — Live Weather Widget & Interactive Street Map
 * Uses Open-Meteo live forecast for San Nicolas, Pangasinan (16.0689, 120.7619).
 */
(function () {
  'use strict';

  var LAT = 16.0689;
  var LON = 120.7619;

  async function initWeatherWidget() {
    var tempEl = document.getElementById('weather-temp');
    var condEl = document.getElementById('weather-cond');
    var windEl = document.getElementById('weather-wind');
    var humEl = document.getElementById('weather-humidity');
    if (!tempEl) return;

    try {
      var url =
        'https://api.open-meteo.com/v1/forecast?latitude=' +
        LAT +
        '&longitude=' +
        LON +
        '&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FManila';
      var res = await fetch(url);
      if (!res.ok) return;
      var data = await res.json();
      var cur = data && data.current;
      if (!cur) return;

      tempEl.textContent = Math.round(cur.temperature_2m) + '°C';
      if (humEl) humEl.textContent = Math.round(cur.relative_humidity_2m) + '%';
      if (windEl) windEl.textContent = cur.wind_speed_10m + ' km/h';

      var codes = {
        0: 'Clear Sky', 1: 'Mainly Clear', 2: 'Partly Cloudy', 3: 'Overcast',
        45: 'Foggy', 51: 'Light Drizzle', 61: 'Light Rain', 63: 'Moderate Rain',
        65: 'Heavy Rain', 80: 'Rain Showers', 95: 'Thunderstorm'
      };
      if (condEl) condEl.textContent = codes[cur.weather_code] || 'Fair Conditions';
    } catch (_e) {
      if (condEl) condEl.textContent = 'Live feed unavailable offline';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWeatherWidget);
  } else {
    initWeatherWidget();
  }
})();
