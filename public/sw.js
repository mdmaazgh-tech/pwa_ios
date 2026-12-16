
const CACHE_NAME = "bimqubator-frontend-v1";

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  if (
    event.request.method !== "GET" ||
    event.request.mode !== "navigate"
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request).catch(async () => {
      const cached = await caches.match(event.request);

      return cached || new Response(
        "You are offline. Please check your internet connection.",
        { headers: { "Content-Type": "text/plain" } }
      );
    })
  );
});
