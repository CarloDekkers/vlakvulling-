// Eenvoudige service worker: haalt alles vers van het netwerk, zodat je altijd de nieuwste versie krijgt.
// Pagina's worden altijd opnieuw bij de server gecontroleerd (geen oude versie uit de browsercache).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method === 'GET' && (r.mode === 'navigate' || /\.(html|js|webmanifest)$/.test(new URL(r.url).pathname)))
    e.respondWith(fetch(r.url, { cache: 'no-cache', credentials: 'same-origin' }).catch(() => fetch(r)));
  else e.respondWith(fetch(r));
});
