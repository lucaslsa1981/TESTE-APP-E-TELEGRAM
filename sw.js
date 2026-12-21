// TESTE - Portal DRA/PCCE – service worker do app instalável (v1 – 21/12/2026)
// Guarda apenas a página de abertura e os ícones. Nenhum dado do Portal é guardado.
var CACHE = 'teste-dra-v1';
var ARQS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png',
            './icon-maskable-512.png', './apple-touch-icon.png', './favicon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARQS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return; // Portal (Google) nunca passa pelo cache
  if (req.mode === 'navigate') {
    // página de abertura: rede primeiro (pega atualizações), cache se estiver sem conexão
    e.respondWith(fetch(req).then(function (r) {
      var cp = r.clone(); caches.open(CACHE).then(function (c) { c.put('./index.html', cp); }); return r;
    }).catch(function () { return caches.match('./index.html'); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (r) { return r || fetch(req); }));
});
