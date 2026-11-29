const CACHE_NAME = 'allowance-ledger-cache-v26';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=26',
  './app.js?v=26',
  './manifest.json',
  './icons/apple-touch-icon.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(ASSETS.map((url) => cache.add(new Request(url, { cache: 'reload' }))))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// 缓存优先秒开（避免每次冷启动苦等 GitHub 海外网络），新版由 SW 后台静默更新
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  // 点「检查更新并刷新」带 _t 参数时强制走网络拉最新，并立刻回填到本地缓存，防止清空后二次冷启未命中缓存
  if (reqUrl.searchParams.has('_t')) {
    event.respondWith(
      fetch(event.request.url, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put('./index.html', copy.clone());
              cache.put('./', copy);
            });
          }
          return response;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      if (event.request.mode === 'navigate') {
        return caches.match('./index.html').then((navCached) => {
          if (navCached) return navCached;
          return fetch(event.request.url, { cache: 'no-cache' }).then((response) => {
            if (response && response.ok) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => {
                cache.put('./index.html', copy.clone());
                cache.put('./', copy);
              });
            }
            return response;
          });
        });
      }
      return fetch(event.request.url, { cache: 'no-cache' }).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request.url, copy));
        }
        return response;
      });
    })
  );
});
