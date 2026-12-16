/* 每天浇浇水 — service worker，构建于 202612161057 */
const CACHE = 'habit-tree-202612161057';
const ASSETS = ['./', './index.html', './manifest.json', './assets/icon-180.png', './assets/icon-192.png', './assets/icon-512.png', './assets/icon-96.png', './assets/icon-maskable-192.png', './assets/icon-maskable-512.png', './assets/logo-badge.png', './assets/w_b0.jpg', './assets/w_b1.jpg', './assets/w_b2.jpg', './assets/w_b3.jpg', './assets/w_b4.jpg', './assets/w_b5.jpg', './assets/w_g0.jpg', './assets/w_g1.jpg', './assets/w_g2.jpg', './assets/w_g3.jpg', './assets/w_g4.jpg', './assets/w_g5.jpg', './assets/w_i0.jpg', './assets/w_i1.jpg', './assets/w_i2.jpg', './assets/w_i3.jpg', './assets/w_i4.jpg', './assets/w_i5.jpg'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).catch(() => {}).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => {
      if (hit) return hit;
      return fetch(e.request).then(resp => {
        if (resp && resp.ok && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return resp;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
