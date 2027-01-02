'use strict';
// Sin conexión: guarda el juego entero la primera vez y lo sirve desde el dispositivo.
// La versión llega en la dirección (sw.js?v=N); al subirla se descarga todo de nuevo.
// Comparte dominio con otros juegos: aquí solo se crean y se borran cachés «valigia-».
const V = new URL(self.location).searchParams.get('v') || '0', CACHE = 'valigia-' + V, MUSIC = 'valigia-musica', VOCI = 'valigia-voci';
const JS = ['pixel', 'vocab', 'vocab2', 'vocab3', 'vocab4', 'vocab5', 'vocab6', 'vocab7', 'vocab8', 'vocab9', 'vocab10', 'vocab11', 'vocab12', 'vocab13', 'vocab14', 'gramatica', 'gramatica2', 'gramatica3', 'gramatica4', 'gramatica5', 'gramatica6', 'ejercicios', 'ejercicios2', 'ejercicios3', 'personajes', 'escenario', 'roma', 'firenze', 'venezia', 'historia', 'historia2', 'historia3', 'historia4', 'letture', 'letture2', 'letture3', 'letture5', 'letture4', 'frasi', 'dialoghi', 'chiacchiere', 'chiacchiere2', 'temi', 'temi2', 'orecchio', 'anno', 'ascolti', 'musica', 'storie', 'storie2', 'forme', 'motor', 'voci', 'voz', 'hablar', 'banda', 'repaso', 'practica', 'leggere', 'carte', 'reali', 'fluidez', 'parlare', 'scrivere', 'dalvivo', 'esame', 'piano', 'progreso', 'capitoli', 'bichos', 'edifici', 'modelli', 'scene3', 'tres', 'mundo', 'viaje', 'guardado', 'menu'];
const FILES = ['./', 'css/style.css?v=' + V, ...JS.map(f => `js/${f}.js?v=${V}`), 'manifest.webmanifest', 'img/icono-180.png', 'img/icono-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('valigia-') && k !== CACHE && k !== MUSIC && k !== VOCI).map(k => caches.delete(k)))).then(() => self.clients.claim())));
async function fromCache(req) {
  const c = await caches.open(CACHE), hit = await c.match(req); if (hit) return hit;
  const r = await fetch(req); if (r.ok) c.put(req, r.clone()).catch(() => { }); return r;
}
// La página se pide a internet para enterarse de las novedades; sin red (o si tarda), vale la guardada
async function page(req) {
  const c = await caches.open(CACHE), saved = await c.match('./'), net = fetch(req); if (!saved) return net;
  try { const r = await Promise.race([net, new Promise((_, no) => setTimeout(no, 3000))]); return r.ok ? r : saved; } catch (e) { net.catch(() => { }); return saved; }
}
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== self.location.origin || /\/(musica|audio)\//.test(u.pathname)) return;   // la música y las voces las guarda el propio juego (js/banda.js, js/voz.js)
  if (e.request.mode === 'navigate') { if (u.pathname === new URL('./', self.location).pathname || u.pathname.endsWith('/index.html')) e.respondWith(page(e.request)); } else e.respondWith(fromCache(e.request));
});
