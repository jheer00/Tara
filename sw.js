/* Offline support.
   - App files (page, code, course): fetched fresh when online, so updates show the next time the app is opened;
     the saved copy is used when offline.
   - Voice recordings never change (a new recording gets a new file name), so they come from the saved copy first.
   Bump CACHE when releasing so old files are cleaned up. A language's files are saved the first time it is opened;
   Tagalog's are saved straight away. */
const CACHE = 'tara-v7';
const ASSETS = [
  './', './index.html', './styles.css', './boot.js', './app.js', './manifest.webmanifest',
  './languages/registry.js', './languages/kit.js',
  './languages/tl/language.js', './languages/tl/course.js', './languages/tl/audio/index.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];
const VOICE = /\/audio\/[0-9a-f]+\.mp3$/;
// Before languages had their own folders (tara-v4 and older), the Tagalog voice files were in /audio/.
const OLD_VOICE = /\/audio\/([0-9a-f]+\.mp3)$/;
const isOldVoice = (url) => OLD_VOICE.test(url) && !/\/languages\//.test(url);

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(async (keys) => {
      // keep voice recordings already saved for offline use (moving old Tagalog ones to their new folder);
      // drop everything else from older versions
      const cache = await caches.open(CACHE);
      for (const k of keys.filter((k) => k !== CACHE && k.startsWith('tara-'))) {   // other sites on github.io share this origin
        const old = await caches.open(k);
        for (const req of await old.keys()) {
          if (!VOICE.test(req.url)) continue;
          const to = isOldVoice(req.url) ? new URL('languages/tl/audio/' + req.url.match(OLD_VOICE)[1], self.registration.scope).href : req.url;
          if (!(await cache.match(to))) await cache.put(to, await old.match(req));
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

  if (VOICE.test(url.pathname)) {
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
