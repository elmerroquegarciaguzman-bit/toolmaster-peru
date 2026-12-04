

const CACHE_NAME = 'toolmaster-peru-v2';

const ARCHIVOS = [
  './',
  './index.html',
  './manifest.json?v=2',
  './toolmaster-favicon.png?v=2',
  './toolmaster-logo-192.png?v=2',
  './toolmaster-logo-512.png?v=2'
];

self.addEventListener('install', function(event) {

  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(ARCHIVOS);
    }).then(function() {
      return self.skipWaiting();
    })
  );

});

self.addEventListener('activate', function(event) {

  event.waitUntil(

    caches.keys().then(function(keys) {

      return Promise.all(

        keys.filter(function(key) {

          return key.startsWith('toolmaster-peru-') &&
                 key !== CACHE_NAME;

        }).map(function(key) {

          return caches.delete(key);

        })

      );

    }).then(function() {

      return self.clients.claim();

    })

  );

});

self.addEventListener('fetch', function(event) {

  if (event.request.method !== 'GET') return;

  if (new URL(event.request.url).origin !==
      self.location.origin) return;

  event.respondWith(

    fetch(event.request).catch(function() {

      return caches.match(event.request).then(function(response) {

        return response || Response.error();

      });

    })

  );

});

