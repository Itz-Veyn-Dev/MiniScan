const C = 'miniscan-v1';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c => c.addAll(['./'])));
});
self.addEventListener('activate', e =>
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x))))
      .then(() => clients.claim())
  )
);
// network-first, fall back to cache when offline
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith('http')) return;
  e.respondWith(
    fetch(r)
      .then(res => {
        const copy = res.clone();
        caches.open(C).then(c => c.put(r, copy));
        return res;
      })
      .catch(() => caches.match(r).then(x => x || caches.match('./')))
  );
});
