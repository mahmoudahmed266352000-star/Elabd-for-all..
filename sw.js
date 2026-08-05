/* =====================================================
   Service Worker — العبد للأغذية PWA
   استراتيجية: Network-first مع cache fallback
   Firebase وكل الـ external APIs تمشي مباشرة
   ===================================================== */

const CACHE_NAME = 'elabd-pwa-v1';
const STATIC_ASSETS = [
  './index.html',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-144.png',
  './icons/icon-152.png'
];

/* ---- Install: cache static shell ---- */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }).catch((err) => {
      console.warn('[SW] Cache addAll failed (non-fatal):', err);
    })
  );
  self.skipWaiting();
});

/* ---- Activate: clean old caches ---- */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

/* ---- Fetch: network-first strategy ---- */
self.addEventListener('fetch', (event) => {
  const url = event.request.url;

  /* Pass-through for all external/API requests:
     Firebase, Google Fonts, CDN scripts, etc. */
  if (
    url.includes('firebase') ||
    url.includes('firebaseio.com') ||
    url.includes('googleapis.com') ||
    url.includes('gstatic.com') ||
    url.includes('google.com') ||
    url.includes('cdnjs.cloudflare.com') ||
    url.includes('cdn.jsdelivr.net') ||
    event.request.method !== 'GET'
  ) {
    return; /* let browser handle it normally */
  }

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        /* Cache successful responses */
        if (networkResponse && networkResponse.status === 200) {
          const cloned = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, cloned);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        /* Network failed → try cache */
        return caches.match(event.request).then((cachedResponse) => {
          return cachedResponse || caches.match('./index.html');
        });
      })
  );
});
