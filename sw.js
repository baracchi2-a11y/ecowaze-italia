/* EcoMove — Service Worker */
const APP_CACHE = 'ecomove-app-v29';
const API_CACHE = 'ecomove-api-v1';

const APP_SHELL = [
  './',
  './index.html',
  './vehicle-catalog.js',
  './vehicle-catalog-extra.js',
  './manifest.json',
  './icons/favicon-64.png',
  './icons/home-ecomove-64.png',
  './icons/home-ecomove-180.png',
  './icons/home-ecomove-192.png',
  './icons/home-ecomove-512.png',
  './icons/home-ecomove-maskable-192.png',
  './icons/home-ecomove-maskable-512.png',
  './icons/ecomove-cover.png',
  './icons/ecomove-logo.png',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-192.png',
  './icons/icon-maskable-512.png'
];

const API_HOSTS = new Set([
  'nominatim.openstreetmap.org',
  'photon.komoot.io',
  'router.project-osrm.org',
  'valhalla1.openstreetmap.de'
]);

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(APP_CACHE).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  const validCaches = new Set([APP_CACHE, API_CACHE]);
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => (key.startsWith('ecomove-') || key.startsWith('ecowaze-italia-')) && !validCaches.has(key))
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch (e) {
    return;
  }

  // Only handle http(s) requests
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.pathname.startsWith('/api/tollguru/')) return;

  // External geocoding/routing APIs: network-first with runtime cache fallback
  if (API_HOSTS.has(url.hostname)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(API_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Ignore other cross-origin requests
  if (url.origin !== self.location.origin) return;

  // Navigation requests: network-first so updates land quickly, offline fallback to index.html
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const clone = response.clone();
            caches.open(APP_CACHE).then((cache) => cache.put('./index.html', clone));
          }
          return response;
        })
        .catch(() =>
          caches.match('./index.html').then((cached) => cached || caches.match('./'))
        )
    );
    return;
  }

  // Same-origin static assets: cache-first with background refresh (stale-while-revalidate)
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === 'basic') {
            const clone = response.clone();
            caches.open(APP_CACHE).then((cache) => cache.put(request, clone));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
