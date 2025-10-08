self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("atm-app").then(cache => {
      return cache.addAll([
        "index.html",
        "ATM.css",
        "ATM.js",
        "manifest.json",
        "atm-icon.png"
      ]);
    })
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request);
    })
  );
});
