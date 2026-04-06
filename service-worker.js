const CACHE_NAME = "bryan-portfolio-v2";
const assetsToCache = [
  "/",
  "/index.html",
  "/app.js",
  "/manifest.json",
  "/mylogo.png",
  "/anime.png",
  "/html-logo.png",
  "/css.png",
  "/js.png",
  "/csharp.png",
  "/xamp.png",
  "/ps.png",
  "/canva.png",
  "/ibis.png",
  "/cc.png",
  "/vc.png",
  "/PR.jpg",
  "/dashb.jpg",
  "/clinic.jpg",
  "/email.png",
  "/fb.png",
  "/ig.png",
  "/icons/icon-192.png",
  "/icons/icon-512.png"
];

// Install Service Worker and cache assets
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(assetsToCache);
    })
  );
});

// Fetch cached assets when offline
self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});