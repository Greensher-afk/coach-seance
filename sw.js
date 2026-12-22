// Réseau d'abord (toujours la dernière version), copie locale si hors-ligne.
const CACHE = 'coach-seance-4', FICHIERS = ['./', 'index.html', 'progression.js', 'exercices.js', 'saisie.js', 'manifest.webmanifest', 'icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('coach-seance-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  // Photos d'exercices : une fois vues, elles restent disponibles hors-ligne.
  if (e.request.url.startsWith('https://cdn.jsdelivr.net/gh/yuhonas/')) { e.respondWith(caches.open('photos-1').then(async c => { const v = await c.match(e.request); if (v) return v; const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; })); return; }
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(CACHE).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
