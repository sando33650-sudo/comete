/* COMÈTE — service worker : jeu jouable hors ligne, mise à jour à l'ouverture */
const CACHE = 'comete-4.0.0-b83a212e62';
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "assets/boss_astre.webp?v=4.0.0", "assets/boss_avare.webp?v=4.0.0", "assets/boss_colosse.webp?v=4.0.0", "assets/boss_courtjus.webp?v=4.0.0", "assets/boss_devoreur.webp?v=4.0.0", "assets/boss_eclipse_b.webp?v=4.0.0", "assets/boss_pesanteur.webp?v=4.0.0", "assets/boss_tempete.webp?v=4.0.0", "assets/fond_carrousel.webp?v=4.0.0", "assets/fond_champ.webp?v=4.0.0", "assets/fond_comete.webp?v=4.0.0", "assets/fond_dessous.webp?v=4.0.0", "assets/fond_donjon.webp?v=4.0.0", "assets/fond_espace.webp?v=4.0.0", "assets/fond_manoir.webp?v=4.0.0", "assets/fond_singularite.webp?v=4.0.0", "assets/fond_tourbillon.webp?v=4.0.0", "assets/fond_turbo.webp?v=4.0.0", "assets/fond_vaisseau.webp?v=4.0.0", "assets/fond_western.webp?v=4.0.0", "assets/jx_boss_astre.webp?v=4.0.0", "assets/jx_boss_avare.webp?v=4.0.0", "assets/jx_boss_colosse.webp?v=4.0.0", "assets/jx_boss_commun.webp?v=4.0.0", "assets/jx_boss_courtjus.webp?v=4.0.0", "assets/jx_boss_devoreur.webp?v=4.0.0", "assets/jx_boss_eclipse_b.webp?v=4.0.0", "assets/jx_boss_pesanteur.webp?v=4.0.0", "assets/jx_boss_tempete.webp?v=4.0.0", "assets/jx_carrousel.webp?v=4.0.0", "assets/jx_champ.webp?v=4.0.0", "assets/jx_comete.webp?v=4.0.0", "assets/jx_commun.webp?v=4.0.0", "assets/jx_dessous.webp?v=4.0.0", "assets/jx_donjon.webp?v=4.0.0", "assets/jx_espace.webp?v=4.0.0", "assets/jx_manoir.webp?v=4.0.0", "assets/jx_singularite.webp?v=4.0.0", "assets/jx_tourbillon.webp?v=4.0.0", "assets/jx_turbo.webp?v=4.0.0", "assets/jx_vaisseau.webp?v=4.0.0", "assets/jx_western.webp?v=4.0.0", "assets/mus_shop.mp3", "assets/mus_title.mp3", "assets/mus_w0.mp3", "assets/pf_carrousel.webp?v=4.0.0", "assets/pf_champ.webp?v=4.0.0", "assets/pf_comete.webp?v=4.0.0", "assets/pf_dessous.webp?v=4.0.0", "assets/pf_donjon.webp?v=4.0.0", "assets/pf_espace.webp?v=4.0.0", "assets/pf_manoir.webp?v=4.0.0", "assets/pf_singularite.webp?v=4.0.0", "assets/pf_tourbillon.webp?v=4.0.0", "assets/pf_turbo.webp?v=4.0.0", "assets/pf_vaisseau.webp?v=4.0.0", "assets/pf_western.webp?v=4.0.0", "assets/sfx_boss_astre.mp3", "assets/sfx_boss_avare.mp3", "assets/sfx_boss_colosse.mp3", "assets/sfx_boss_courtjus.mp3", "assets/sfx_boss_devoreur.mp3", "assets/sfx_boss_eclipse_b.mp3", "assets/sfx_boss_pesanteur.mp3", "assets/sfx_boss_tempete.mp3", "assets/vig_carrousel.webp?v=4.0.0", "assets/vig_champ.webp?v=4.0.0", "assets/vig_comete.webp?v=4.0.0", "assets/vig_dessous.webp?v=4.0.0", "assets/vig_donjon.webp?v=4.0.0", "assets/vig_espace.webp?v=4.0.0", "assets/vig_manoir.webp?v=4.0.0", "assets/vig_singularite.webp?v=4.0.0", "assets/vig_tourbillon.webp?v=4.0.0", "assets/vig_turbo.webp?v=4.0.0", "assets/vig_vaisseau.webp?v=4.0.0", "assets/vig_western.webp?v=4.0.0", "splash-2048x2732.png", "splash-2732x2048.png", "splash-2064x2752.png", "splash-2752x2064.png", "splash-1668x2388.png", "splash-2388x1668.png", "splash-1668x2420.png", "splash-2420x1668.png"];
// empreinte de chaque ressource : ce qui n'a pas changé est repris de la version précédente au lieu d'être retéléchargé
const HASH = {"assets/boss_astre.webp": "24b9b87c4d48", "assets/boss_avare.webp": "23fb883172d6", "assets/boss_colosse.webp": "a42fb3dbadf5", "assets/boss_courtjus.webp": "3e2e4668d0d8", "assets/boss_devoreur.webp": "5728982b0556", "assets/boss_eclipse_b.webp": "1d5a0f0a894a", "assets/boss_pesanteur.webp": "bc4a2424f35a", "assets/boss_tempete.webp": "ab2af83f5eb6", "assets/fond_carrousel.webp": "339251e561c9", "assets/fond_champ.webp": "bcb510b92937", "assets/fond_comete.webp": "5d581db858c9", "assets/fond_dessous.webp": "491db120e63b", "assets/fond_donjon.webp": "f0906b8d458e", "assets/fond_espace.webp": "899c34e2fa60", "assets/fond_manoir.webp": "07ad2a87425d", "assets/fond_singularite.webp": "ed49b26cfa46", "assets/fond_tourbillon.webp": "7d9cb068b5d2", "assets/fond_turbo.webp": "13e8832862c4", "assets/fond_vaisseau.webp": "dd47ca684e12", "assets/fond_western.webp": "e3ed03a31ecb", "assets/jx_boss_astre.webp": "4759f693b539", "assets/jx_boss_avare.webp": "006babece4e2", "assets/jx_boss_colosse.webp": "9c317928b49a", "assets/jx_boss_commun.webp": "3ca8d706826e", "assets/jx_boss_courtjus.webp": "c7abfb6d0c19", "assets/jx_boss_devoreur.webp": "26b8a5a97008", "assets/jx_boss_eclipse_b.webp": "0e3d0e2f0808", "assets/jx_boss_pesanteur.webp": "85d93fc94edb", "assets/jx_boss_tempete.webp": "53534ae3c03a", "assets/jx_carrousel.webp": "fbf6cb9502be", "assets/jx_champ.webp": "8e2b966875e1", "assets/jx_comete.webp": "dc0b7abe8a6b", "assets/jx_commun.webp": "718979934a13", "assets/jx_dessous.webp": "5ff29bf4d940", "assets/jx_donjon.webp": "67ee864ed248", "assets/jx_espace.webp": "6dcf75925146", "assets/jx_manoir.webp": "fa52fc05f2c5", "assets/jx_singularite.webp": "f13ff392ea73", "assets/jx_tourbillon.webp": "022bda65c7c4", "assets/jx_turbo.webp": "daa015612ce5", "assets/jx_vaisseau.webp": "ef60708f095e", "assets/jx_western.webp": "c78ba5b51638", "assets/mus_boss_astre.mp3": "265719fbc4d4", "assets/mus_boss_avare.mp3": "c6c7dd334b21", "assets/mus_boss_colosse.mp3": "7924e9f3a57c", "assets/mus_boss_courtjus.mp3": "a980b39dc378", "assets/mus_boss_devoreur.mp3": "bb0761c3d96a", "assets/mus_boss_eclipse_b.mp3": "d52ccd9aeb44", "assets/mus_boss_pesanteur.mp3": "e35374618fb2", "assets/mus_boss_tempete.mp3": "a04ce62317fe", "assets/mus_shop.mp3": "6b813798cb25", "assets/mus_t_dessous.mp3": "54b02d35ff61", "assets/mus_t_dessous_mb.mp3": "96d3c18150bf", "assets/mus_t_donjon.mp3": "a94af4497dec", "assets/mus_t_donjon_mb.mp3": "793537aabc98", "assets/mus_t_espace.mp3": "f88e93f2a233", "assets/mus_t_espace_mb.mp3": "7ebda755e607", "assets/mus_t_manoir.mp3": "addfdc540a85", "assets/mus_t_manoir_mb.mp3": "2bcd35ad7a4e", "assets/mus_t_turbo.mp3": "629be8cfad21", "assets/mus_t_turbo_mb.mp3": "b327f508717d", "assets/mus_t_western.mp3": "5b8cf0350186", "assets/mus_t_western_mb.mp3": "3a75f57e78e3", "assets/mus_title.mp3": "6ac0b565ac65", "assets/mus_w0.mp3": "8ccb478038a3", "assets/mus_w0_mb.mp3": "818bb24005b1", "assets/mus_w1.mp3": "c361ae5327c0", "assets/mus_w1_mb.mp3": "e1ad69284fb3", "assets/mus_w2.mp3": "7ce8a6e9ad02", "assets/mus_w2_mb.mp3": "c07bde6e0db9", "assets/pf_carrousel.webp": "d196b97d3ef9", "assets/pf_champ.webp": "dd01cc5ef1a3", "assets/pf_comete.webp": "7e463cb8ebad", "assets/pf_dessous.webp": "f2561c4feda5", "assets/pf_donjon.webp": "6d581385fb14", "assets/pf_espace.webp": "142376f89b91", "assets/pf_manoir.webp": "71b4887e7af6", "assets/pf_singularite.webp": "f459ab7cc417", "assets/pf_tourbillon.webp": "1d1fc1e2cb6c", "assets/pf_turbo.webp": "de94e8e3d328", "assets/pf_vaisseau.webp": "f00ff9e3e244", "assets/pf_western.webp": "b5178e0c9899", "assets/sfx_boss_astre.mp3": "677dfea6335f", "assets/sfx_boss_avare.mp3": "46ee9c69b91e", "assets/sfx_boss_colosse.mp3": "6e2765513c47", "assets/sfx_boss_courtjus.mp3": "b76e03fbb224", "assets/sfx_boss_devoreur.mp3": "b6195a22f30e", "assets/sfx_boss_eclipse_b.mp3": "64a5e1ba15c6", "assets/sfx_boss_pesanteur.mp3": "35400ac290e2", "assets/sfx_boss_tempete.mp3": "7e26ed9a44ac", "assets/vig_carrousel.webp": "cba76f98c1af", "assets/vig_champ.webp": "5ff487934675", "assets/vig_comete.webp": "d2de09849562", "assets/vig_dessous.webp": "aa28461247f3", "assets/vig_donjon.webp": "b95317475e3c", "assets/vig_espace.webp": "7e00ee808725", "assets/vig_manoir.webp": "a7d36bc2c705", "assets/vig_singularite.webp": "938edb5f9edd", "assets/vig_tourbillon.webp": "43dd2c0189e0", "assets/vig_turbo.webp": "4e21ad49a3c3", "assets/vig_vaisseau.webp": "9111083a5323", "assets/vig_western.webp": "16da6960c691", "icon-180.png": "19c2fe524a72", "icon-192.png": "81e97aff57e3", "icon-512.png": "b2a8cbc78edb", "icon-maskable-512.png": "90c4260fc26b", "splash-2048x2732.png": "21cba7f6d134", "splash-2732x2048.png": "d1630f0b455c", "splash-2064x2752.png": "614d661a9b6a", "splash-2752x2064.png": "8a91ec8ba4e9", "splash-1668x2388.png": "1769467ce55f", "splash-2388x1668.png": "181e038f7468", "splash-1668x2420.png": "6d904ccd49b7", "splash-2420x1668.png": "0ccbcb4e2058"};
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
  const deja = new Set(ASSETS.map(bare)); // les images ont une adresse datée : sans cela elles étaient gardées deux fois
  for (const u of Object.keys(HASH)) if (!deja.has(u) && !(await cache.match(u))) { const r = await reuse(u); if (r) await cache.put(u, r); }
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
