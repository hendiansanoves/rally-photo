/* Penyimpan offline Rally Foto.
   Setiap kali index.html diubah, naikkan angka VERSI di bawah ini (misalnya rally-2),
   supaya HP siswa mengambil versi baru. */
const VERSI = 'rally-1';
const FILE = ['./', 'index.html', 'manifest.webmanifest', 'ikon/ikon-192.png', 'ikon/ikon-512.png',
  'ikon/maskable-192.png', 'ikon/maskable-512.png', 'ikon/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== VERSI).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'pakai-baru') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const q = e.request;
  if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  if (q.mode === 'navigate') {
    e.respondWith(caches.match('index.html').then(r => r || fetch(q)));
    return;
  }
  e.respondWith(caches.match(q, { ignoreSearch: true }).then(r => r || fetch(q)));
});
