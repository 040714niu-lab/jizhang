const CACHE_NAME = 'allowance-ledger-cache-v32';
const INDEX_URL = new URL('./index.html', self.location.href).href;
const ROOT_URL = new URL('./', self.location.href).href;

const ASSETS = [
  INDEX_URL,
  new URL('./styles.css?v=32', self.location.href).href,
  new URL('./app.js?v=32', self.location.href).href,
  new URL('./manifest.json', self.location.href).href,
  new URL('./icons/apple-touch-icon.png', self.location.href).href,
  new URL('./icons/icon-192.png', self.location.href).href,
  new URL('./icons/icon-512.png', self.location.href).href
];

// 把响应安全写入缓存（Safari 不允许把 redirected 响应直接作为 navigate 缓存返回）
async function putCleanResponse(cache, key, response) {
  if (!response || !response.ok) return;
  if (response.redirected) {
    const body = await response.clone().arrayBuffer();
    const headers = new Headers(response.headers);
    const clean = new Response(body, {
      status: response.status,
      statusText: response.statusText,
      headers
    });
    await cache.put(key, clean);
  } else {
    await cache.put(key, response.clone());
  }
}

async function precacheAll() {
  const cache = await caches.open(CACHE_NAME);
  await Promise.all(
    ASSETS.map(async (url) => {
      try {
        const res = await fetch(url, { cache: 'reload' });
        if (res && res.ok) {
          await putCleanResponse(cache, url, res);
          if (url === INDEX_URL) {
            await putCleanResponse(cache, ROOT_URL, res);
          }
        }
      } catch {
        // 单个非关键图标失败不阻塞核心文件缓存
      }
    })
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(precacheAll());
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

// 支持页面点「检查更新并刷新」时主动重拉全套缓存，保证离线永不断链
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'REFRESH_CACHE') {
    event.waitUntil(precacheAll());
  }
});

// 缓存优先秒开 + 100% 离线兜底（绝不向 Safari 抛出未捕获的 Load failed）
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) return;

  // 手动检查更新请求（带 _chk 或请求 sw.js 本身）直连网络且不进缓存
  if (reqUrl.searchParams.has('_chk') || reqUrl.pathname.endsWith('/sw.js')) {
    event.respondWith(fetch(event.request.url, { cache: 'no-cache' }));
    return;
  }

  // 页面导航请求（点桌面图标、刷新主页）：优先读本地 index.html 秒开，支持离线与任意查询参数
  if (event.request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        if (!reqUrl.searchParams.has('_t')) {
          const cached = (await cache.match(INDEX_URL))
            || (await cache.match(ROOT_URL))
            || (await cache.match(event.request, { ignoreSearch: true }));
          if (cached) return cached;
        }
        try {
          const fresh = await fetch(INDEX_URL, { cache: 'no-cache' });
          if (fresh && fresh.ok) {
            await putCleanResponse(cache, INDEX_URL, fresh);
            await putCleanResponse(cache, ROOT_URL, fresh);
            return fresh;
          }
        } catch {}
        const fallback = (await cache.match(INDEX_URL))
          || (await cache.match(ROOT_URL))
          || (await caches.match(INDEX_URL))
          || (await caches.match(event.request, { ignoreSearch: true }));
        return fallback || new Response('<!DOCTYPE html><meta charset="utf-8"><p style="padding:24px;font-family:-apple-system,sans-serif">请先联网打开一次以完成离线缓存</p>', {
          status: 200,
          headers: { 'Content-Type': 'text/html; charset=utf-8' }
        });
      })()
    );
    return;
  }

  // 静态资源（CSS / JS / 图标）：严格缓存优先，未命中时拉取并写入缓存，离线兜底忽略 query
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const exact = (await cache.match(event.request)) || (await caches.match(event.request));
      if (exact) return exact;
      try {
        const fresh = await fetch(event.request.url, { cache: 'no-cache' });
        if (fresh && fresh.ok) {
          await putCleanResponse(cache, event.request.url, fresh);
        }
        return fresh;
      } catch {
        const loose = await caches.match(event.request, { ignoreSearch: true });
        return loose || new Response('', { status: 504 });
      }
    })()
  );
});
