const CACHE = 'form-ai-v8-2';
const APP = './index.html';
const STATIC = [APP, './app.css', './pose.js', './catalog.js', './art.js', './home.js',
  './training.js', './app.js', './cloud.js', './firebase-config.js',
  './manifest.json', './icons/icon-192.png', './icons/icon-512.png'];
const absolute = path => new URL(path, self.registration.scope).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(
    STATIC.map(path => new Request(absolute(path), { cache: 'reload' }))
  )).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('form-ai-') && key !== CACHE)
    .map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  const navigate = request.mode === 'navigate' &&
    (url.href.split(/[?#]/)[0] === self.registration.scope || url.href.split(/[?#]/)[0] === absolute(APP));
  const bundled = STATIC.some(path => absolute(path) === url.href);
  const aiAsset = url.hostname === 'cdn.jsdelivr.net' && url.pathname.startsWith('/npm/@vladmandic/human@3.3.6/');
  if (navigate || bundled) {
    event.respondWith(caches.open(CACHE).then(async cache =>
      (await cache.match(navigate ? absolute(APP) : request)) || fetch(request)
    ));
  } else if (aiAsset) {
    event.respondWith(caches.open(CACHE).then(async cache => {
      const existing = await cache.match(request);
      if (existing) return existing;
      const response = await fetch(request);
      if (response.ok || response.type === 'opaque') await cache.put(request, response.clone()).catch(() => {});
      return response;
    }));
  }
});

