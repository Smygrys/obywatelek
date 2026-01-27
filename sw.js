const CACHE_NAME = "v1_cache";
const urlsToCache = [
  "./", // root folder projektu, czyli /obywatelek/
  "index.html",
  "styles.css",
  "script.js",
];

// Instalacja Service Workera
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache)),
  );
});

// Obsługa żądań sieciowych
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((response) => response || fetch(event.request)),
  );
});
