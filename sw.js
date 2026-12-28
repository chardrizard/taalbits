const CACHE_NAME = "taalbits-v12";
const APP_SHELL = [
  ".",
  "index.html",
  "sw.js",
  "site.webmanifest",
  "assets/icons/favicon.ico?v=3",
  "assets/icons/favicon-16x16.png?v=3",
  "assets/icons/favicon-32x32.png?v=3",
  "assets/icons/favicon.svg?v=3",
  "assets/icons/apple-touch-icon.png?v=3",
  "assets/icons/android-chrome-192x192.png?v=3",
  "assets/icons/android-chrome-512x512.png?v=3",
  "assets/icons/maskable-192.png?v=3",
  "assets/icons/maskable-512.png?v=3",
  "data/themes.json",
  "data/komen.json",
  "data/zetten.json",
  "data/nemen.json",
  "data/halen.json",
  "data/kijken.json",
  "data/zoeken.json",
  "data/krijgen.json",
  "data/werken.json",
  "data/doen.json",
  "data/leggen.json",
  "data/vallen.json",
  "data/gaan.json",
  "data/houden.json",
  "data/maken.json",
  "data/staan.json",
  "data/kleden.json",
  "data/preposities.json"
];

function scopedUrl(path) {
  return new URL(path, self.registration.scope).toString();
}

self.addEventListener("install", function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache) {
      return cache.addAll(APP_SHELL.map(scopedUrl));
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", function(event) {
  event.waitUntil(
    caches.keys().then(function(keys) {
      return Promise.all(keys.map(function(key) {
        if (key !== CACHE_NAME) return caches.delete(key);
      }));
    })
  );
  self.clients.claim();
});

self.addEventListener("fetch", function(event) {
  if (event.request.method !== "GET") return;

  if (event.request.mode === "navigate" || event.request.destination === "document") {
    event.respondWith(
      fetch(event.request).then(function(response) {
        if (response && response.status === 200) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function(cache) {
            cache.put(event.request, copy);
            cache.put(scopedUrl("index.html"), response.clone());
          });
        }
        return response;
      }).catch(function() {
        return caches.match(event.request).then(function(cached) {
          return cached || caches.match(scopedUrl("index.html"));
        });
      })
    );
    return;
  }

  // Data files: network-first so content updates appear immediately;
  // cached copy is only the offline fallback.
  if (new URL(event.request.url).pathname.indexOf("/data/") !== -1) {
    event.respondWith(
      fetch(event.request).then(function(response) {
        if (response && response.status === 200) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function(cache) {
            cache.put(event.request, copy);
          });
        }
        return response;
      }).catch(function() {
        return caches.match(event.request);
      })
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(function(cached) {
      if (cached) return cached;

      return fetch(event.request).then(function(response) {
        if (!response || response.status !== 200 || response.type === "opaque") {
          return response;
        }

        var copy = response.clone();
        caches.open(CACHE_NAME).then(function(cache) {
          cache.put(event.request, copy);
        });
        return response;
      }).catch(function() {
        if (event.request.mode === "navigate") {
          return caches.match(scopedUrl("index.html"));
        }
      });
    })
  );
});
