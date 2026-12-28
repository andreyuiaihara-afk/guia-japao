// Guarda o app no celular para abrir mesmo com internet fraca.
// Estratégia: tenta a rede primeiro (para pegar a versão nova); se demorar ou falhar, usa a cópia guardada.
const CACHE = 'guia-japao-v2';
const FOTOS = 'guia-japao-fotos';
const ARQUIVOS = ['./', 'index.html', 'estilo.css', 'app.js', 'lugares.js', 'manifest.webmanifest', 'icones/icone-180.png', 'icones/icone-192.png', 'icones/icone-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== FOTOS).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Fotos da Wikipédia: usa a cópia guardada; se não tiver, baixa e guarda.
  if (e.request.method === 'GET' && url.hostname === 'upload.wikimedia.org') {
    e.respondWith(caches.open(FOTOS).then(async c => {
      const guardada = await c.match(e.request);
      if (guardada) return guardada;
      const r = await fetch(e.request);
      if (r.ok || r.type === 'opaque') c.put(e.request, r.clone());
      return r;
    }));
    return;
  }
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const guardado = await caches.match(e.request, { ignoreSearch: true });
    const daRede = fetch(e.request).then(r => {
      if (r.ok) { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); }
      return r;
    });
    if (!guardado) return daRede.catch(() => caches.match('index.html'));
    const limite = new Promise(res => setTimeout(() => res(guardado), 4000));
    return Promise.race([daRede.catch(() => guardado), limite]);
  })());
});
