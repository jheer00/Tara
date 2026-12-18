/* Offline support.
   - App files (page, code, course): fetched fresh when online, so updates show the next time the app is opened;
     the saved copy is used when offline.
   - Voice recordings never change (a new recording gets a new file name), so they come from the saved copy first.
   Bump CACHE when releasing so old files are cleaned up. */
const CACHE = 'tara-v4';
const ASSETS = [
  './', './index.html', './styles.css', './app.js', './course.js', './audio/index.js', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(async (keys) => {
      // keep voice recordings already saved for offline use; drop everything else from older versions
      const cache = await caches.open(CACHE);
      for (const k of keys.filter((k) => k !== CACHE)) {
        const old = await caches.open(k);
        for (const req of await old.keys()) {
          if (/\/audio\/[0-9a-f]+\.mp3$/.test(req.url) && !(await cache.match(req))) await cache.put(req, await old.match(req));
        }
        await caches.delete(k);
      }
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  if (/\/audio\/[0-9a-f]+\.mp3$/.test(url.pathname)) {
    // voice: saved copy first
    e.respondWith(caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    }));
    return;
  }

  // app files: newest version when online, saved copy when offline
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    try {
      // a plain URL request: page navigations can't be re-sent with options, and 'no-cache' skips stale browser copies
      const res = await fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' });
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (err) {
      return (await cache.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? cache.match('./index.html') : Response.error());
    }
  }));
});
