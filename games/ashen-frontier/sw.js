const CACHE_NAME = 'ashen-frontier-v3-my4ig5dt';
const ASSETS = [
  './index.html',
  './styles.css',
  './data.js',
  './renderer.js',
  './game.js',
  './manifest.json',
  './icon.svg',
  '../../shared/config.js',
  '../../shared/core.js',
  '../../shared/modules.js',
  '../../shared/layout.js',
  '../../shared/ui.css'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      return cached || fetch(event.request).catch(() => caches.match('./index.html'));
    })
  );
});