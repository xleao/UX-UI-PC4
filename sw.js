const CACHE_NAME = 'fifa-ops-v1';
const ASSETS = [
  './',
  './index.html',
  './code_admin.html',
  './auth.js',
  './code.html',
  './code_seguridad.html',
  './code_transporte.html',
  './code_patrocinadores.html',
  './code 2.html',
  './code 3.html',
  './code 4.html',
  './code 5.html',
  './code 6.html',
  './code 7.html',
  './code 8.html',
  './code 9.html',
  './code 10.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('[Service Worker] Precaching resources');
      return cache.addAll(ASSETS);
    }).catch(err => {
      console.error('[Service Worker] Precache failed:', err);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            console.log('[Service Worker] Deleting old cache:', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  // Exclude third party analytics if any or non-HTTP protocols
  if (!event.request.url.startsWith('http')) return;

  const url = new URL(event.request.url);
  
  // Cache files from our origin or standard CDNs
  if (url.origin === location.origin || 
      url.hostname.includes('googleapis.com') || 
      url.hostname.includes('gstatic.com') || 
      url.hostname.includes('tailwindcss.com')) {
    
    event.respondWith(
      caches.match(event.request).then(cachedResponse => {
        if (cachedResponse) {
          // Serve from cache and update in background (Stale-While-Revalidate)
          fetch(event.request).then(networkResponse => {
            if (networkResponse.status === 200) {
              caches.open(CACHE_NAME).then(cache => cache.put(event.request, networkResponse));
            }
          }).catch(() => {
            // Silently ignore background fetch failure (offline)
          });
          return cachedResponse;
        }

        return fetch(event.request).then(networkResponse => {
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic' && !event.request.url.includes('tailwindcss.com') && !event.request.url.includes('googleapis')) {
            return networkResponse;
          }
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, responseToCache));
          return networkResponse;
        }).catch(err => {
          console.log('[Service Worker] Fetch failed, resource not cached:', err);
        });
      })
    );
  }
});
