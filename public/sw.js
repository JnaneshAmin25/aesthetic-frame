const CACHE_NAME = "portfolio-media-v1";
const MEDIA_EXTENSIONS = [".webp", ".jpg", ".jpeg", ".png", ".gif", ".mp4", ".mov", ".webm"];

function isMediaRequest(url) {
  const path = new URL(url).pathname.toLowerCase();
  return MEDIA_EXTENSIONS.some((ext) => path.endsWith(ext));
}

// Install: pre-cache nothing, just activate immediately
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      )
    )
  );
  self.clients.claim();
});

// Fetch: cache-first for media, network-first for everything else
self.addEventListener("fetch", (event) => {
  if (!isMediaRequest(event.request.url)) return;

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) =>
      cache.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((response) => {
          if (response.ok) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    )
  );
});
