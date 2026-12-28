/* COMÈTE — service worker : jeu jouable hors ligne, mise à jour à l'ouverture */
const CACHE = 'comete-3.0.0-69b65dcc8e';
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "assets/boss_astre.webp?v=3.0.0", "assets/boss_avare.webp?v=3.0.0", "assets/boss_colosse.webp?v=3.0.0", "assets/boss_devoreur.webp?v=3.0.0", "assets/boss_eclipse_b.webp?v=3.0.0", "assets/boss_pesanteur.webp?v=3.0.0", "assets/boss_tempete.webp?v=3.0.0", "assets/fond_carrousel.webp?v=3.0.0", "assets/fond_champ.webp?v=3.0.0", "assets/fond_comete.webp?v=3.0.0", "assets/fond_singularite.webp?v=3.0.0", "assets/fond_tourbillon.webp?v=3.0.0", "assets/fond_vaisseau.webp?v=3.0.0", "assets/jx_boss_astre.webp?v=3.0.0", "assets/jx_boss_avare.webp?v=3.0.0", "assets/jx_boss_colosse.webp?v=3.0.0", "assets/jx_boss_commun.webp?v=3.0.0", "assets/jx_boss_devoreur.webp?v=3.0.0", "assets/jx_boss_eclipse_b.webp?v=3.0.0", "assets/jx_boss_pesanteur.webp?v=3.0.0", "assets/jx_boss_tempete.webp?v=3.0.0", "assets/jx_carrousel.webp?v=3.0.0", "assets/jx_champ.webp?v=3.0.0", "assets/jx_comete.webp?v=3.0.0", "assets/jx_commun.webp?v=3.0.0", "assets/jx_singularite.webp?v=3.0.0", "assets/jx_tourbillon.webp?v=3.0.0", "assets/jx_vaisseau.webp?v=3.0.0", "assets/mus_shop.mp3", "assets/mus_title.mp3", "assets/mus_w0.mp3", "assets/pf_carrousel.webp?v=3.0.0", "assets/pf_champ.webp?v=3.0.0", "assets/pf_comete.webp?v=3.0.0", "assets/pf_singularite.webp?v=3.0.0", "assets/pf_tourbillon.webp?v=3.0.0", "assets/pf_vaisseau.webp?v=3.0.0", "assets/sfx_boss_astre.mp3", "assets/sfx_boss_avare.mp3", "assets/sfx_boss_colosse.mp3", "assets/sfx_boss_devoreur.mp3", "assets/sfx_boss_eclipse_b.mp3", "assets/sfx_boss_pesanteur.mp3", "assets/sfx_boss_tempete.mp3", "assets/vig_carrousel.webp?v=3.0.0", "assets/vig_champ.webp?v=3.0.0", "assets/vig_comete.webp?v=3.0.0", "assets/vig_singularite.webp?v=3.0.0", "assets/vig_tourbillon.webp?v=3.0.0", "assets/vig_vaisseau.webp?v=3.0.0", "splash-2048x2732.png", "splash-2732x2048.png", "splash-2064x2752.png", "splash-2752x2064.png", "splash-1668x2388.png", "splash-2388x1668.png", "splash-1668x2420.png", "splash-2420x1668.png"];
// empreinte de chaque ressource : ce qui n'a pas changé est repris de la version précédente au lieu d'être retéléchargé
const HASH = {"assets/boss_astre.webp": "24b9b87c4d48", "assets/boss_avare.webp": "23fb883172d6", "assets/boss_colosse.webp": "a42fb3dbadf5", "assets/boss_devoreur.webp": "5728982b0556", "assets/boss_eclipse_b.webp": "1d5a0f0a894a", "assets/boss_pesanteur.webp": "bc4a2424f35a", "assets/boss_tempete.webp": "ab2af83f5eb6", "assets/fond_carrousel.webp": "339251e561c9", "assets/fond_champ.webp": "bcb510b92937", "assets/fond_comete.webp": "5d581db858c9", "assets/fond_singularite.webp": "ed49b26cfa46", "assets/fond_tourbillon.webp": "7d9cb068b5d2", "assets/fond_vaisseau.webp": "dd47ca684e12", "assets/jx_boss_astre.webp": "4759f693b539", "assets/jx_boss_avare.webp": "006babece4e2", "assets/jx_boss_colosse.webp": "9c317928b49a", "assets/jx_boss_commun.webp": "3ca8d706826e", "assets/jx_boss_devoreur.webp": "26b8a5a97008", "assets/jx_boss_eclipse_b.webp": "0e3d0e2f0808", "assets/jx_boss_pesanteur.webp": "85d93fc94edb", "assets/jx_boss_tempete.webp": "53534ae3c03a", "assets/jx_carrousel.webp": "fbf6cb9502be", "assets/jx_champ.webp": "8e2b966875e1", "assets/jx_comete.webp": "dc0b7abe8a6b", "assets/jx_commun.webp": "718979934a13", "assets/jx_singularite.webp": "f13ff392ea73", "assets/jx_tourbillon.webp": "022bda65c7c4", "assets/jx_vaisseau.webp": "ef60708f095e", "assets/mus_boss_astre.mp3": "265719fbc4d4", "assets/mus_boss_avare.mp3": "c6c7dd334b21", "assets/mus_boss_colosse.mp3": "7924e9f3a57c", "assets/mus_boss_devoreur.mp3": "bb0761c3d96a", "assets/mus_boss_eclipse_b.mp3": "d52ccd9aeb44", "assets/mus_boss_pesanteur.mp3": "e35374618fb2", "assets/mus_boss_tempete.mp3": "a04ce62317fe", "assets/mus_shop.mp3": "6b813798cb25", "assets/mus_title.mp3": "6ac0b565ac65", "assets/mus_w0.mp3": "8ccb478038a3", "assets/mus_w0_mb.mp3": "818bb24005b1", "assets/mus_w1.mp3": "c361ae5327c0", "assets/mus_w1_mb.mp3": "e1ad69284fb3", "assets/mus_w2.mp3": "7ce8a6e9ad02", "assets/mus_w2_mb.mp3": "c07bde6e0db9", "assets/pf_carrousel.webp": "d196b97d3ef9", "assets/pf_champ.webp": "dd01cc5ef1a3", "assets/pf_comete.webp": "7e463cb8ebad", "assets/pf_singularite.webp": "f459ab7cc417", "assets/pf_tourbillon.webp": "1d1fc1e2cb6c", "assets/pf_vaisseau.webp": "f00ff9e3e244", "assets/sfx_boss_astre.mp3": "677dfea6335f", "assets/sfx_boss_avare.mp3": "46ee9c69b91e", "assets/sfx_boss_colosse.mp3": "6e2765513c47", "assets/sfx_boss_devoreur.mp3": "b6195a22f30e", "assets/sfx_boss_eclipse_b.mp3": "64a5e1ba15c6", "assets/sfx_boss_pesanteur.mp3": "35400ac290e2", "assets/sfx_boss_tempete.mp3": "7e26ed9a44ac", "assets/vig_carrousel.webp": "cba76f98c1af", "assets/vig_champ.webp": "5ff487934675", "assets/vig_comete.webp": "d2de09849562", "assets/vig_singularite.webp": "938edb5f9edd", "assets/vig_tourbillon.webp": "43dd2c0189e0", "assets/vig_vaisseau.webp": "9111083a5323", "icon-180.png": "19c2fe524a72", "icon-192.png": "81e97aff57e3", "icon-512.png": "b2a8cbc78edb", "icon-maskable-512.png": "90c4260fc26b", "splash-2048x2732.png": "21cba7f6d134", "splash-2732x2048.png": "d1630f0b455c", "splash-2064x2752.png": "614d661a9b6a", "splash-2752x2064.png": "8a91ec8ba4e9", "splash-1668x2388.png": "1769467ce55f", "splash-2388x1668.png": "181e038f7468", "splash-1668x2420.png": "6d904ccd49b7", "splash-2420x1668.png": "0ccbcb4e2058"};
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
