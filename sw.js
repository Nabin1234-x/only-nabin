const CACHE = "only-nabin-v1";
const SDK = "https://www.gstatic.com/firebasejs/10.14.1/firebase-";
const FILES = ["./", "index.html", SDK + "app.js", SDK + "auth.js", SDK + "firestore.js"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
// Network first, cache only when offline. Only app files are cached, never database traffic.
self.addEventListener("fetch", e => {
  const url = e.request.url;
  if (e.request.method !== "GET" || !(url.startsWith(self.location.origin) || url.startsWith(SDK))) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
