// Eenvoudige service worker: geeft alles door aan het netwerk, zodat je altijd de nieuwste versie krijgt.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => e.respondWith(fetch(e.request)));
