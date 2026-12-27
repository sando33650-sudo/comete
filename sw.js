/* COMÈTE — service worker : jeu jouable hors ligne, mise à jour à l'ouverture */
const CACHE = 'comete-2.0.1-df738559f7';
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "assets/boss_astre.webp", "assets/boss_avare.webp", "assets/boss_colosse.webp", "assets/boss_devoreur.webp", "assets/boss_eclipse_b.webp", "assets/boss_pesanteur.webp", "assets/boss_tempete.webp", "assets/mus_shop.mp3", "assets/mus_title.mp3", "assets/mus_w0.mp3", "assets/pf_carrousel.webp?v=2.0.1", "assets/pf_champ.webp?v=2.0.1", "assets/pf_comete.webp?v=2.0.1", "assets/pf_singularite.webp?v=2.0.1", "assets/pf_tourbillon.webp?v=2.0.1", "assets/pf_vaisseau.webp?v=2.0.1", "assets/sfx_boss_astre.mp3", "assets/sfx_boss_avare.mp3", "assets/sfx_boss_colosse.mp3", "assets/sfx_boss_devoreur.mp3", "assets/sfx_boss_eclipse_b.mp3", "assets/sfx_boss_pesanteur.mp3", "assets/sfx_boss_tempete.mp3", "splash-2048x2732.png", "splash-2732x2048.png", "splash-2064x2752.png", "splash-2752x2064.png", "splash-1668x2388.png", "splash-2388x1668.png", "splash-1668x2420.png", "splash-2420x1668.png"];
// empreinte de chaque ressource : ce qui n'a pas changé est repris de la version précédente au lieu d'être retéléchargé
const HASH = {"assets/boss_astre.webp": "3c496c1745ad", "assets/boss_avare.webp": "0ea33bff4a67", "assets/boss_colosse.webp": "d2e2542d6423", "assets/boss_devoreur.webp": "38c3f6f9feea", "assets/boss_eclipse_b.webp": "1a944f80d73f", "assets/boss_pesanteur.webp": "00a40358b928", "assets/boss_tempete.webp": "1c43a0ec4a01", "assets/mus_boss_astre.mp3": "265719fbc4d4", "assets/mus_boss_avare.mp3": "c6c7dd334b21", "assets/mus_boss_colosse.mp3": "7924e9f3a57c", "assets/mus_boss_devoreur.mp3": "bb0761c3d96a", "assets/mus_boss_eclipse_b.mp3": "d52ccd9aeb44", "assets/mus_boss_pesanteur.mp3": "e35374618fb2", "assets/mus_boss_tempete.mp3": "a04ce62317fe", "assets/mus_shop.mp3": "6b813798cb25", "assets/mus_title.mp3": "6ac0b565ac65", "assets/mus_w0.mp3": "8ccb478038a3", "assets/mus_w0_mb.mp3": "818bb24005b1", "assets/mus_w1.mp3": "c361ae5327c0", "assets/mus_w1_mb.mp3": "e1ad69284fb3", "assets/mus_w2.mp3": "7ce8a6e9ad02", "assets/mus_w2_mb.mp3": "c07bde6e0db9", "assets/pf_carrousel.webp": "dab24e816876", "assets/pf_champ.webp": "30db7c651bdf", "assets/pf_comete.webp": "7eb8d5b36aa6", "assets/pf_singularite.webp": "676154849c9f", "assets/pf_tourbillon.webp": "d7968e4b571e", "assets/pf_vaisseau.webp": "b1f80dc029c7", "assets/sfx_boss_astre.mp3": "677dfea6335f", "assets/sfx_boss_avare.mp3": "46ee9c69b91e", "assets/sfx_boss_colosse.mp3": "6e2765513c47", "assets/sfx_boss_devoreur.mp3": "b6195a22f30e", "assets/sfx_boss_eclipse_b.mp3": "64a5e1ba15c6", "assets/sfx_boss_pesanteur.mp3": "35400ac290e2", "assets/sfx_boss_tempete.mp3": "7e26ed9a44ac", "icon-180.png": "19c2fe524a72", "icon-192.png": "81e97aff57e3", "icon-512.png": "b2a8cbc78edb", "icon-maskable-512.png": "90c4260fc26b", "splash-2048x2732.png": "21cba7f6d134", "splash-2732x2048.png": "d1630f0b455c", "splash-2064x2752.png": "614d661a9b6a", "splash-2752x2064.png": "8a91ec8ba4e9", "splash-1668x2388.png": "1769467ce55f", "splash-2388x1668.png": "181e038f7468", "splash-1668x2420.png": "6d904ccd49b7", "splash-2420x1668.png": "0ccbcb4e2058"};
const INDEX = '__hash.json';
const NAV_WAIT = 4000;
const bare = (u) => u.split('?')[0];

async function install() {
  const cache = await caches.open(CACHE), old = [];
  for (const k of await caches.keys()) {
    if (k === CACHE || !k.startsWith('comete-')) continue;
    const c = await caches.open(k), r = await c.match(INDEX);
    if (r) old.push({ c, hash: await r.json() });
  }
  const reuse = async (u) => {
    const h = HASH[bare(u)];
    if (h) for (const o of old) if (o.hash[bare(u)] === h) { const r = await o.c.match(u, { ignoreSearch: true }); if (r) return r; }
    return null;
  };
  await Promise.all(ASSETS.map(async (u) => {
    let r = await reuse(u);
    // « reload » : ignore le cache HTTP (10 min sur GitHub Pages), sinon l'ancienne page pourrait être mise en réserve
    if (!r) { r = await fetch(new Request(u, { cache: 'reload' })); if (!r.ok) throw new Error(u + ' : ' + r.status); }
    await cache.put(u, r);
  }));
  // musiques déjà écoutées : elles restent disponibles hors ligne après la mise à jour
  for (const u of Object.keys(HASH)) if (!ASSETS.includes(u) && !(await cache.match(u))) { const r = await reuse(u); if (r) await cache.put(u, r); }
  await cache.put(INDEX, new Response(JSON.stringify(HASH), { headers: { 'Content-Type': 'application/json' } }));
}
const local = async () => (await (await caches.open(CACHE)).match('index.html')) || caches.match('index.html');

self.addEventListener('install', (e) => { e.waitUntil(install().then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const q = e.request;
  if (q.method !== 'GET') return;
  const url = new URL(q.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith('/version.json') || url.searchParams.has('b')) return; // questions posées au serveur par la mise à jour : jamais de réserve
  if (q.mode === 'navigate') {
    // ouverture : le réseau d'abord, la mise à jour apparaît tout de suite ;
    // sans réponse en 4 s, ou si le serveur est en panne, la copie locale (jamais remplacée par une page d'erreur)
    let done;
    const kept = new Promise((r) => { done = r; });
    const net = fetch(q.url, { cache: 'no-cache' }).then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const cp = r.clone();
      caches.open(CACHE).then((c) => c.put('index.html', cp)).then(done, done);
      return r;
    });
    net.catch(() => done());
    e.waitUntil(kept);
    const late = new Promise((r) => setTimeout(r, NAV_WAIT)).then(local).then((hit) => hit || net);
    e.respondWith(Promise.race([net, late]).catch(async () => (await local()) || Response.error()));
    return;
  }
  // ressources : copie locale d'abord
  e.respondWith(caches.match(q).then((hit) => hit || fetch(q).then((r) => {
    if (r.ok) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(q, cp)); }
    return r;
  })));
});
