/* Service worker: la app vive en el teléfono y funciona sin internet */
const VERSION = '1.3.0';
const CACHE = 'cruci-' + VERSION;
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'css/fonts.css', 'js/data.js', 'js/data2.js', 'js/gen.js', 'js/art.js', 'js/story.js', 'css/life.css', 'css/story.css', 'css/mixed.css', 'js/app.js',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'fonts/cormorant-garamond-latin-500-normal.woff2', 'fonts/cormorant-garamond-latin-600-normal.woff2', 'fonts/cormorant-garamond-latin-700-normal.woff2', 'fonts/cormorant-garamond-latin-500-italic.woff2',
  'fonts/lora-latin-400-normal.woff2', 'fonts/lora-latin-500-normal.woff2', 'fonts/lora-latin-600-normal.woff2',
  'fonts/caveat-latin-500-normal.woff2', 'fonts/caveat-latin-600-normal.woff2', 'fonts/pinyon-script-latin-400-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cruci-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).catch(() => req.mode === 'navigate' ? caches.match('./') : Response.error())));
});
