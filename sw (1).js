/* Keeps the demo usable with a weak connection: always tries the network first,
   falls back to the last saved copy. Only same-site GET requests are handled,
   so the trial logging to Google Sheets is never touched. */
var CACHE = 'ward-tax-desk-v3';
var FILES = ['./', 'style.css', 'faq.js', 'extras.js', 'receipt.js', 'more.js', 'findings.html', 'findings.css', 'findings.js',
  'data/findings.json', 'live-qr.png', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(function (res) {
    var copy = res.clone();
    caches.open(CACHE).then(function (c) { c.put(req, copy); });
    return res;
  }).catch(function () {
    return caches.match(req).then(function (m) { return m || caches.match('./'); });
  }));
});
