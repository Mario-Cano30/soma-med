/* SOMA · Service worker mínimo (PWA offline).
   Cache-first para assets/imágenes ya visitados; navegación con red primero
   y respaldo a la copia cacheada si no hay conexión. */
const CACHE = "soma-v1";
const CORE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./favicon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(CORE))
      .catch(() => undefined),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith("/sw.js")) return;

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(request, { ignoreSearch: true });

      if (request.mode === "navigate") {
        try {
          const network = await fetch(request);
          cache.put(request, network.clone());
          return network;
        } catch {
          return (
            cached ||
            (await cache.match("./index.html")) ||
            (await cache.match("./"))
          );
        }
      }

      if (cached) return cached;
      const network = await fetch(request);
      if (network && network.ok) {
        cache.put(request, network.clone());
      }
      return network;
    })(),
  );
});
