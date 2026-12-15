const CACHE_NAME = 'office-ai-hub-v2';
const OFFLINE_URLS = ['/', '/vi/solutions', '/vi/library'];

// Khong bao gio cache API responses (co the chua du lieu ca nhan/admin).
const NEVER_CACHE_PREFIXES = ['/api/', '/admin'];

function shouldCache(request) {
  if (request.method !== 'GET') return false;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return false;
  if (NEVER_CACHE_PREFIXES.some((p) => url.pathname.startsWith(p))) return false;
  return true;
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(OFFLINE_URLS)).catch(() => undefined)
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

self.addEventListener('fetch', (event) => {
  if (!shouldCache(event.request)) return;

  event.respondWith(
    fetch(event.request)
      .then((res) => {
        // Chi cache response thanh cong — tranh cache trang loi/redirect.
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => undefined);
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
