/* COMÈTE — service worker : jeu jouable hors ligne */
const CACHE = 'comete-2.0.0-3a34bdeb37';
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "assets/boss_astre.webp", "assets/boss_avare.webp", "assets/boss_colosse.webp", "assets/boss_devoreur.webp", "assets/boss_eclipse_b.webp", "assets/boss_pesanteur.webp", "assets/boss_tempete.webp", "assets/mus_shop.mp3", "assets/mus_title.mp3", "assets/mus_w0.mp3", "assets/pf_carrousel.webp", "assets/pf_champ.webp", "assets/pf_comete.webp", "assets/pf_singularite.webp", "assets/pf_tourbillon.webp", "assets/pf_vaisseau.webp", "assets/sfx_boss_astre.mp3", "assets/sfx_boss_avare.mp3", "assets/sfx_boss_colosse.mp3", "assets/sfx_boss_devoreur.mp3", "assets/sfx_boss_eclipse_b.mp3", "assets/sfx_boss_pesanteur.mp3", "assets/sfx_boss_tempete.mp3", "splash-2048x2732.png", "splash-2732x2048.png", "splash-2064x2752.png", "splash-2752x2064.png", "splash-1668x2388.png", "splash-2388x1668.png", "splash-1668x2420.png", "splash-2420x1668.png"];
self.addEventListener('install', (e) => {
  // « reload » : ignore le cache HTTP (10 min sur GitHub Pages), sinon l'ancienne page pourrait être mise en réserve
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // navigation : réseau d'abord (mises à jour), cache en secours ; ressources : cache d'abord
  if (e.request.mode === 'navigate') {
    // « no-cache » : vérifie auprès du serveur à chaque ouverture, une mise à jour apparaît tout de suite
    e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put('index.html', cp)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); }
    return r;
  })));
});
