/*
 * Kill-switch del service worker heredado de Monetag.
 *
 * Este fichero servía `importScripts('https://5gvci.com/...')`, lo que daba a un
 * tercero control sobre cada petición del origen. Los tags de Monetag ya no se
 * cargan, pero borrar el fichero NO desregistra nada: todo visitante que lo
 * registrara mientras estuvo activo lo conserva hasta que se desregistra a sí
 * mismo. Por eso se sustituye por esta versión en vez de eliminarlo.
 *
 * Se puede borrar el fichero cuando haya pasado tiempo suficiente para que los
 * navegadores hayan recogido esta actualización (unas semanas).
 */
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key);
      await self.registration.unregister();
      // Recargar las pestañas abiertas para que dejen de estar controladas.
      for (const client of await self.clients.matchAll({ type: 'window' })) {
        client.navigate(client.url);
      }
    })()
  );
});
