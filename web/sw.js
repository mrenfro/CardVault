// Card Vault service worker: keeps the app cached on the device so it
// launches with no network and no server. It caches only the app's own
// files and never touches your card data (that lives encrypted in IndexedDB).
const CACHE = 'card-vault-v4';
const FILES = ['./card-vault.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Cache first: once installed, the app never needs the server again.
// To ship an update, change CACHE above (e.g. v3) and open the app while the server runs.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
