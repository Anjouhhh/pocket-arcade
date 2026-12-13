var CACHE_NAME = 'pocket-arcade-pa89-v1';
var ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './css/styles.css',
  './js/core/state.js',
  './js/core/audio.js',
  './js/core/lcd.js',
  './js/core/input.js',
  './js/games/astro-aegis.js',
  './js/games/mecha-serpent.js',
  './js/games/vector-breaker.js',
  './js/games/gear-runner.js',
  './js/os/pocket-os.js',
  './js/ui/blueprint-telemetry.js',
  './js/ui/app.js'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (k) {
          return k === CACHE_NAME ? null : caches.delete(k);
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then(function (cached) {
      return cached || fetch(event.request);
    })
  );
});
