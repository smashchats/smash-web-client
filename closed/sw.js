// Replaces the worker of the old app, which kept serving it from its cache.
// It deletes that cache only. The messages, in IndexedDB, are left alone.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
    event.waitUntil(close());
});

async function close() {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    // The browser may hold the old page for ten minutes. This replaces it.
    await fetch('/', { cache: 'reload' }).catch(() => {});
    for (const page of await self.clients.matchAll({ type: 'window' })) {
        page.navigate('/').catch(() => {});
    }
}
