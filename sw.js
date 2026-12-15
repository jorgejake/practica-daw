// Guarda la app entera en el dispositivo para que funcione sin conexión.
// VERSION la reescribe tools/build-data.mjs cuando cambia cualquier archivo.
const VERSION = '201355c2cb';
const CACHE = `daw-${VERSION}`;
const ASSETS = [
  './',
  'index.html',
  'styles.css',
  'manifest.webmanifest',
  'js/app.js',
  'js/cloud.js',
  'js/code.js',
  'js/config.js',
  'js/engine.js',
  'js/store.js',
  'data/cliente.json',
  'data/servidor.json',
  'data/despliegue.json',
  'data/diseno.json',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'img/1102704_0.jpg',
  'img/1102704_1.jpg',
  'img/1102704_2.jpg',
  'img/1102704_3.jpg',
  'img/1102704_4.jpg',
  'img/1102704_5.jpg',
  'img/536265_0.jpg',
  'img/536265_1.jpg',
  'img/536265_2.jpg',
  'img/623881_1.jpg',
  'img/623881_10.jpg',
  'img/623881_2.jpg',
  'img/623881_3.jpg',
  'img/623881_4.jpg',
  'img/623881_5.jpg',
  'img/623881_7.jpg',
  'img/623881_8.jpg',
  'img/623881_9.jpg',
  'img/930099_0.jpg',
  'img/930099_1.jpg',
  'img/930099_2.jpg',
  'img/930099_3.jpg',
  'img/930099_4.jpg',
  'img/930099_5.jpg',
  'img/936479_0.jpg',
  'img/936479_1.jpg',
  'img/936479_10.jpg',
  'img/936479_11.jpg',
  'img/936479_12.jpg',
  'img/936479_13.jpg',
  'img/936479_14.jpg',
  'img/936479_15.jpg',
  'img/936479_16.jpg',
  'img/936479_17.jpg',
  'img/936479_18.jpg',
  'img/936479_19.jpg',
  'img/936479_20.jpg',
  'img/936479_21.jpg',
  'img/936479_22.jpg',
  'img/936479_3.jpg',
  'img/936479_4.jpg',
  'img/936479_5.jpg',
  'img/936479_6.jpg',
  'img/936479_7.jpg',
  'img/936479_8.jpg',
  'img/936479_9.jpg',
  'img/936533_0.jpg',
  'img/936533_1.jpg',
  'img/936533_10.jpg',
  'img/936533_11.jpg',
  'img/936533_12.jpg',
  'img/936533_13.jpg',
  'img/936533_14.jpg',
  'img/936533_15.jpg',
  'img/936533_16.jpg',
  'img/936533_17.jpg',
  'img/936533_18.jpg',
  'img/936533_19.jpg',
  'img/936533_2.jpg',
  'img/936533_20.jpg',
  'img/936533_21.jpg',
  'img/936533_22.jpg',
  'img/936533_23.jpg',
  'img/936533_24.jpg',
  'img/936533_25.jpg',
  'img/936533_26.jpg',
  'img/936533_27.jpg',
  'img/936533_3.jpg',
  'img/936533_4.jpg',
  'img/936533_5.jpg',
  'img/936533_6.jpg',
  'img/936533_8.jpg',
  'img/936533_9.jpg',
  'img/938760_0.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS.map((url) => new Request(url, { cache: 'reload' })))),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('daw-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'skip') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') {
        const shell = await cache.match('index.html');
        if (shell) return shell;
      }
      return fetch(req);
    }),
  );
});
