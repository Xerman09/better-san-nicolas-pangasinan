/**
 * BetterSanNicolas — Offline-Ready Service Worker
 * Caches core shell & offline.html so San Nicolanians can always reach emergency hotlines.
 */
'use strict';

const CACHE_VERSION = 'bettersannicolaspangasinan-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './offline.html',
  './manifest.webmanifest',
  './assets/css/style.css',
  './assets/css/ui-enhancements.css',
  './assets/css/responsive.css',
  './assets/images/logo/bettersannicolas-logo.svg',
  './assets/images/logo/bettersannicolas-logo-white.svg',
  './assets/images/logo/favicon.svg',
  './data/advisories.json',
  './data/sannicolas-pangasinan-barangays-map.json',
  './data/sannicolas-pangasinan-gis.json',
  './data/news-headlines.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request).catch(() => caches.match('./offline.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached ||
      fetch(event.request).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
    )
  );
});
