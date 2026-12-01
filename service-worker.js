
const CACHE_NAME = 'ouvedu-shell-v17';

const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './orientacao/index.html',
  './gestores/index.html',
  './campanhas/index.html',
  './campanhas/campanhas.json',
  './meg-oset/index.html',
  './meg-oset/materiais/MEG-OSET.pdf',
  './campanhas/imagens/assedio-escola-01.png',
  './campanhas/imagens/assedio-escola-02.png',
  './campanhas/imagens/assedio-escola-03.png',
  './campanhas/imagens/assedio-escola-04.png',
  './campanhas/imagens/assedio-escola-05.png',
  './campanhas/imagens/assedio-escola-06.png',
  './campanhas/imagens/assedio-escola-07.png',
  './campanhas/imagens/assedio-escola-08.png',
  './campanhas/imagens/assedio-escola-09.png',
  './campanhas/imagens/assedio-escola-10.png',
  './campanhas/imagens/assedio-escola-11.png',
  './campanhas/imagens/bullying-escola-01.png',
  './campanhas/imagens/bullying-escola-02.png',
  './campanhas/imagens/bullying-escola-03.png',
  './campanhas/imagens/bullying-escola-04.png',
  './campanhas/imagens/bullying-escola-05.png',
  './campanhas/imagens/bullying-escola-06.png',
  './campanhas/imagens/denuncia-01.png',
  './campanhas/imagens/denuncia-02.png',
  './campanhas/imagens/denuncia-03.png',
  './campanhas/imagens/denuncia-04.png',
  './campanhas/imagens/denuncia-05.png',
  './campanhas/imagens/denuncia-06.png',
  './campanhas/imagens/denuncia-07.png',
  './campanhas/imagens/denuncia-08.png',
  './campanhas/imagens/denuncia-09.png',
  './campanhas/imagens/denuncia-10.png',
  './campanhas/imagens/denuncia-11.png',
  './campanhas/imagens/reclamacao-01.png',
  './campanhas/imagens/reclamacao-02.png',
  './campanhas/imagens/reclamacao-03.png',
  './campanhas/imagens/reclamacao-04.png',
  './campanhas/imagens/reclamacao-05.png',
  './campanhas/imagens/reclamacao-06.png',
  './campanhas/imagens/reclamacao-07.png',
  './campanhas/imagens/reclamacao-08.png',
  './campanhas/imagens/reclamacao-09.png',
  './campanhas/imagens/reclamacao-10.png',
  './campanhas/imagens/reclamacao-11.png',
  './campanhas/imagens/violencia-escola-01.png',
  './campanhas/imagens/violencia-escola-02.png',
  './campanhas/imagens/violencia-escola-03.png',
  './campanhas/imagens/violencia-escola-04.png',
  './campanhas/imagens/violencia-escola-05.png',
  './campanhas/imagens/violencia-escola-06.png',
  './campanhas/imagens/violencia-escola-07.png',
  './campanhas/imagens/violencia-escola-08.png',
  './campanhas/imagens/violencia-escola-09.png',
  './campanhas/imagens/violencia-escola-10.png',
  './campanhas/imagens/violencia-escola-11.png',
  './campanhas/imagens/violencia-escola-12.png',
  './assets/icons/ouvEdu-192.png',
  './assets/icons/ouvEdu-512.png',
  './assets/ouvEdu-splash.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (
    event.request.method !== 'GET' ||
    new URL(event.request.url).origin !== self.location.origin
  ) {
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;

      return fetch(event.request)
        .then(response => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, copy);
            });
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
