const CACHE = 'digitaltoolsbb-chess-opening-v7';
const ASSETS = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./stockfish-17.1-lite-single-03e3232.js','./stockfish-17.1-lite-single-03e3232.wasm','./STOCKFISH_LICENSE.txt','./STOCKFISH_SOURCE.txt','./STOCKFISH_AUTHORS.txt'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('digitaltoolsbb-chess-opening-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const request = e.request; 
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin || !request.url.startsWith(self.registration.scope)) return;
  if (request.mode === 'navigate') {
    e.respondWith(fetch(request).then(response => { if (!response.ok) return caches.match('./index.html').then(c => c || response); const clone = response.clone(); caches.open(CACHE).then(c => c.put('./index.html',clone)).catch(()=>{}); return response; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(request).then(cached => cached || fetch(request)));
});
