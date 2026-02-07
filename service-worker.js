const cacheName = 'annunciator-cache-v1';

const filesToCache = [
  'index.html',
  'manifest.json',
  'images/icon-192.png',
  'images/icon-512.png'
];

// Add all annunciator images
for (let col of 'ABCDEFGHIJKLMN') {
  for (let row = 1; row <= 7; row++) {
    filesToCache.push(`images/${col}${row}.png`);
  }
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(filesToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});