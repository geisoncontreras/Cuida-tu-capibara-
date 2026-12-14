// Service worker de Capi: guarda el juego en el teléfono para jugar sin internet.
// Con internet siempre pide la versión nueva primero, así las mejoras llegan solas.
const CACHE = 'capi-v229-7408b6f5';
const FILES = ["./", "index.html", "manifest.webmanifest", "icono-192.png", "icono-512.png", "img/a01.png", "img/a02.png", "img/a03.png", "img/a04.png", "img/a05.png", "img/a06.png", "img/a07.png", "img/a08.png", "img/a09.png", "img/a10.png", "img/a11.png", "img/a12.png", "img/a13.png", "img/a14.png", "img/a15.png", "img/a16.png", "img/a17.png", "img/a18.png", "img/a19.png", "img/a20.png", "img/a21.png", "img/a22.png", "img/a23.png", "img/a24.png", "img/a25.png", "img/a26.png", "img/a27.png", "img/a28.png", "img/a29.png", "img/a30.png", "img/a31.png", "img/a32.png", "img/a33.png", "img/a34.png", "img/a35.png", "img/a36.png", "img/a37.png", "img/a38.png", "img/a39.png", "img/a40.png", "img/a41.png", "img/ado-durmiendo.png", "img/ado-juegos.png", "img/ado-menu.png", "img/ado-mesa.png", "img/ado-parado.png", "img/amigo-luna.png", "img/bebe-corre.png", "img/bebe-dep.png", "img/bebe-neo-menu.png", "img/capi-adolescente.png", "img/fly-loma.png", "img/fly-pinos.png", "img/hd/a01.png", "img/hd/a07.png", "img/hd/a13.png", "img/hd/a14.png", "img/hd/a15.png", "img/hd/a16.png", "img/hd/a24.png", "img/hd/a25.png", "img/hd/a26.png", "img/hd/a27.png", "img/hd/a28.png", "img/hd/a29.png", "img/hd/a30.png", "img/hd/a31.png", "img/hd/a32.png", "img/hd/a33.png", "img/hd/a34.png", "img/hd/a35.png", "img/hd/a36.png", "img/hd/a39.png", "img/hd/a40.png", "img/hd/a41.png", "img/hd/ado-durmiendo.png", "img/hd/ado-juegos.png", "img/hd/ado-menu.png", "img/hd/ado-parado.png", "img/hd/bebe-corre.png", "img/hd/bebe-dep.png", "img/hd/bebe-neo-menu.png", "img/hd/neo-bebe9.png", "img/hd/neo-nino.png", "img/hd/nino-baile.png", "img/hd/nino-caras.png", "img/hd/nino-corre.png", "img/hd/nino-cuerda.png", "img/hd/nino-dep.png", "img/hd/nino-durmiendo.png", "img/hd/nino-juegos.png", "img/hd/nino-mango.png", "img/hd/nino-neo-menu.png", "img/hd/nino-salto.png", "img/hd/ropa-bebe.png", "img/hd/ropa-bebe3.png", "img/hd/ropa-bebe4.png", "img/hd/ropa-bebe5.png", "img/hd/ropa-bebe6.png", "img/hd/ropa-bebe7.png", "img/hd/ropa-bebe8.png", "img/hd/ropa-nino2.png", "img/hd/trajes-nino.png", "img/hd/trajes2.png", "img/hd3/a13.webp", "img/hd3/a14.webp", "img/hd3/a16.webp", "img/hd3/a26.webp", "img/hd3/a28.webp", "img/hd3/a29.webp", "img/hd3/a30.webp", "img/hd3/a31.webp", "img/hd3/a32.webp", "img/hd3/a33.webp", "img/hd3/a39.webp", "img/hd3/ado-juegos.webp", "img/hd3/ado-menu.webp", "img/hd3/ado-mesa.webp", "img/hd3/ado-parado.webp", "img/hd3/bebe-dep.webp", "img/hd3/bebe-neo-menu.webp", "img/hd3/neo-bebe9.webp", "img/hd3/neo-nino.webp", "img/hd3/nino-baile.webp", "img/hd3/nino-caras.webp", "img/hd3/nino-corre.webp", "img/hd3/nino-cuerda.webp", "img/hd3/nino-dep.webp", "img/hd3/nino-durmiendo.webp", "img/hd3/nino-juegos.png", "img/hd3/nino-mango.webp", "img/hd3/nino-salto.webp", "img/hd3/ropa-bebe.webp", "img/hd3/ropa-bebe5.webp", "img/hd3/ropa-bebe7.webp", "img/hd3/ropa-nino2.webp", "img/hd3/trajes-nino.webp", "img/hd3/trajes2.webp", "img/neo-bebe9.png", "img/neo-nino.png", "img/nino-baile.png", "img/nino-caras.png", "img/nino-corre.png", "img/nino-cuerda.png", "img/nino-dep.png", "img/nino-durmiendo.png", "img/nino-juegos.png", "img/nino-mango.png", "img/nino-neo-menu.png", "img/nino-salto.png", "img/paredes.png", "img/ropa-bebe.png", "img/ropa-bebe3.png", "img/ropa-bebe4.png", "img/ropa-bebe5.png", "img/ropa-bebe6.png", "img/ropa-bebe7.png", "img/ropa-bebe8.png", "img/ropa-bebe9.png", "img/ropa-nino.png", "img/ropa-nino2.png", "img/tarjeta-beto.jpg", "img/tarjeta-fede.png", "img/tarjeta-goyo.png", "img/tarjeta-kike.png", "img/tarjeta-lala.png", "img/tarjeta-luna.png", "img/tarjeta-nilo.png", "img/tarjeta-pepa.png", "img/tarjeta-riki.png", "img/tarjeta-roco.png", "img/tarjeta-tito.png", "img/tarjeta-topi.png", "img/trajes-nino.png", "img/trajes2.png", "img/vuelo-lejos.png", "img/vuelo-loma.png", "img/vuelo-monte.png", "img/vuelo-nubes.png", "img/vuelo-pinos.png"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Red primero; si no hay internet (o tarda más de 4 s y ya hay copia), lo guardado.
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true }) ||
                (req.mode === 'navigate' ? await cache.match('index.html') : undefined);
    // Ojo: una navegación no se puede copiar con opciones; se pide por su URL.
    const net = fetch(req.mode === 'navigate' ? req.url : req, { cache: 'no-cache' }).then(r => {
      if (r && (r.ok || r.type === 'opaque')) cache.put(req, r.clone());
      return r;
    });
    if (!hit) return net;
    net.catch(() => {});
    try {
      return await Promise.race([net, new Promise((_, rej) => setTimeout(() => rej(0), 10000))]);
    } catch (err) { return hit; }
  })());
});
