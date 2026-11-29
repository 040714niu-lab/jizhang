const CACHE_NAME = 'allowance-ledger-cache-v25';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=25',
  './app.js?v=25',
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

// 缓存优先秒开（彻底消除每次冷启动等待 GitHub 海外网络导致的 1~2 秒白屏），新版由 SW 后台静默更新
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  // 点「检查更新并刷新」带 _t 参数时强制走网络拉最新
  if (reqUrl.searchParams.has('_t')) {
    event.respondWith(
      fetch(event.request.url, { cache: 'no-cache' })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      if (event.request.mode === 'navigate') {
        return caches.match('./index.html').then((navCached) => navCached || fetch(event.request.url, { cache: 'no-cache' }));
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
