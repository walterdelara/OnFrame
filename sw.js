// Update CACHE_VERSION and APP_FILES whenever application files change.
const CACHE_VERSION = "10928dcb345ed8c5";
const APP_FILES = [
  "index.html",
  "manifest.webmanifest",
  "assets/favicon.svg",
  "assets/icon-192.png",
  "assets/icon-512.png",
  "css/access.css",
  "css/accounts.css",
  "css/cleanup.css",
  "css/cuebox.css",
  "css/glass.css",
  "css/navigation.css",
  "css/next.css",
  "css/player-view.css",
  "css/polish.css",
  "css/quick-home.css",
  "css/refined.css",
  "css/responsive.css",
  "css/settings-ui.css",
  "css/style.css",
  "js/access.js",
  "js/accounts.js",
  "js/app.js",
  "js/cleanup.js",
  "js/cuebox.js",
  "js/mobile-player.js",
  "js/next-core.js",
  "js/next-library.js",
  "js/next-subtitles.js",
  "js/offline.js",
  "js/player-view.js",
  "js/polish.js",
  "js/professional.js",
  "js/quick-home.js",
  "js/refined.js",
  "js/restore.js",
  "js/screen.js",
  "js/settings-ui.js",
  "js/ultimate.js"
];
const SCOPE = self.registration.scope;
const PREFIX = 'onframe-app:' + SCOPE + ':';
const CACHE = PREFIX + CACHE_VERSION;
const INDEX = new URL('index.html', SCOPE).href;
const URLS = new Set(APP_FILES.map(file => new URL(file, SCOPE).href));

self.addEventListener('install', event => {
  // A new worker is installed only after every required file is cached.
  // Do not force activation while a previous version is playing a video.
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll([...URLS].map(url => new Request(url, { cache: 'reload' })));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Only handle the app entry point and explicitly listed static assets.
  // Never cache local videos, user-selected files, blob URLs or arbitrary requests.
  const navigation = request.mode === 'navigate' &&
    (url.pathname === new URL(SCOPE).pathname || url.pathname === new URL(INDEX).pathname);
  const key = navigation ? INDEX : url.href;
  if (!navigation && !URLS.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(key);
    if (cached) return cached;
    return fetch(request);
  })());
});
