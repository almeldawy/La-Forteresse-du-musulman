/* Service worker — Hisn al-Muslim : mise en cache du livre pour la lecture hors réseau.
   Chaque fichier est téléchargé séparément : un fichier manquant n'empêche plus les autres. */
const CACHE = 'hisn-f446a3b217';
const FILES = [
 "./",
 "./index.html",
 "./manifest.webmanifest",
 "./assets/css/fonts.css",
 "./assets/css/style.css",
 "./assets/fonts/amiri-arabic-400-normal.woff2",
 "./assets/fonts/amiri-arabic-700-normal.woff2",
 "./assets/fonts/amiri-latin-400-normal.woff2",
 "./assets/fonts/amiri-latin-700-normal.woff2",
 "./assets/fonts/amiri-latin-ext-400-normal.woff2",
 "./assets/fonts/amiri-latin-ext-700-normal.woff2",
 "./assets/fonts/amiri-quran-arabic-400-normal.woff2",
 "./assets/fonts/amiri-quran-latin-400-normal.woff2",
 "./assets/fonts/eb-garamond-latin-400-italic.woff2",
 "./assets/fonts/eb-garamond-latin-400-normal.woff2",
 "./assets/fonts/eb-garamond-latin-600-normal.woff2",
 "./assets/fonts/eb-garamond-latin-ext-400-italic.woff2",
 "./assets/fonts/eb-garamond-latin-ext-400-normal.woff2",
 "./assets/fonts/eb-garamond-latin-ext-600-normal.woff2",
 "./assets/icons/apple-touch-icon.png",
 "./assets/icons/favicon-32.png",
 "./assets/icons/icon-192.png",
 "./assets/icons/icon-512.png",
 "./assets/icons/maskable-192.png",
 "./assets/icons/maskable-512.png",
 "./assets/js/app.js",
 "./assets/js/toc.js",
 "./chapitres/biographie.html",
 "./chapitres/c001.html",
 "./chapitres/c002.html",
 "./chapitres/c003.html",
 "./chapitres/c004.html",
 "./chapitres/c005.html",
 "./chapitres/c006.html",
 "./chapitres/c007.html",
 "./chapitres/c008.html",
 "./chapitres/c009.html",
 "./chapitres/c010.html",
 "./chapitres/c011.html",
 "./chapitres/c012.html",
 "./chapitres/c013.html",
 "./chapitres/c014.html",
 "./chapitres/c015.html",
 "./chapitres/c016.html",
 "./chapitres/c017.html",
 "./chapitres/c018.html",
 "./chapitres/c019.html",
 "./chapitres/c020.html",
 "./chapitres/c021.html",
 "./chapitres/c022.html",
 "./chapitres/c023.html",
 "./chapitres/c024.html",
 "./chapitres/c025.html",
 "./chapitres/c026.html",
 "./chapitres/c027.html",
 "./chapitres/c028.html",
 "./chapitres/c029.html",
 "./chapitres/c030.html",
 "./chapitres/c031.html",
 "./chapitres/c032.html",
 "./chapitres/c033.html",
 "./chapitres/c034.html",
 "./chapitres/c035.html",
 "./chapitres/c036.html",
 "./chapitres/c037.html",
 "./chapitres/c038.html",
 "./chapitres/c039.html",
 "./chapitres/c040.html",
 "./chapitres/c041.html",
 "./chapitres/c042.html",
 "./chapitres/c043.html",
 "./chapitres/c044.html",
 "./chapitres/c045.html",
 "./chapitres/c046.html",
 "./chapitres/c047.html",
 "./chapitres/c048.html",
 "./chapitres/c049.html",
 "./chapitres/c050.html",
 "./chapitres/c051.html",
 "./chapitres/c052.html",
 "./chapitres/c053.html",
 "./chapitres/c054.html",
 "./chapitres/c055.html",
 "./chapitres/c056.html",
 "./chapitres/c057.html",
 "./chapitres/c058.html",
 "./chapitres/c059.html",
 "./chapitres/c060.html",
 "./chapitres/c061.html",
 "./chapitres/c062.html",
 "./chapitres/c063.html",
 "./chapitres/c064.html",
 "./chapitres/c065.html",
 "./chapitres/c066.html",
 "./chapitres/c067.html",
 "./chapitres/c068.html",
 "./chapitres/c069.html",
 "./chapitres/c070.html",
 "./chapitres/c071.html",
 "./chapitres/c072.html",
 "./chapitres/c073.html",
 "./chapitres/c074.html",
 "./chapitres/c075.html",
 "./chapitres/c076.html",
 "./chapitres/c077.html",
 "./chapitres/c078.html",
 "./chapitres/c079.html",
 "./chapitres/c080.html",
 "./chapitres/c081.html",
 "./chapitres/c082.html",
 "./chapitres/c083.html",
 "./chapitres/c084.html",
 "./chapitres/c085.html",
 "./chapitres/c086.html",
 "./chapitres/c087.html",
 "./chapitres/c088.html",
 "./chapitres/c089.html",
 "./chapitres/c090.html",
 "./chapitres/c091.html",
 "./chapitres/c092.html",
 "./chapitres/c093.html",
 "./chapitres/c094.html",
 "./chapitres/c095.html",
 "./chapitres/c096.html",
 "./chapitres/c097.html",
 "./chapitres/c098.html",
 "./chapitres/c099.html",
 "./chapitres/c100.html",
 "./chapitres/c101.html",
 "./chapitres/c102.html",
 "./chapitres/c103.html",
 "./chapitres/c104.html",
 "./chapitres/c105.html",
 "./chapitres/c106.html",
 "./chapitres/c107.html",
 "./chapitres/c108.html",
 "./chapitres/c109.html",
 "./chapitres/c110.html",
 "./chapitres/c111.html",
 "./chapitres/c112.html",
 "./chapitres/c113.html",
 "./chapitres/c114.html",
 "./chapitres/c115.html",
 "./chapitres/c116.html",
 "./chapitres/c117.html",
 "./chapitres/c118.html",
 "./chapitres/c119.html",
 "./chapitres/c120.html",
 "./chapitres/c121.html",
 "./chapitres/c122.html",
 "./chapitres/c123.html",
 "./chapitres/c124.html",
 "./chapitres/c125.html",
 "./chapitres/c126.html",
 "./chapitres/c127.html",
 "./chapitres/c128.html",
 "./chapitres/c129.html",
 "./chapitres/c130.html",
 "./chapitres/c131.html",
 "./chapitres/c132.html",
 "./chapitres/fadl-dhikr.html",
 "./chapitres/introduction.html",
 "./offline-files.json"
];
async function fill(){
  const c = await caches.open(CACHE);
  await Promise.all(FILES.map(async f => {
    if (await c.match(f)) return;
    try {
      const r = await fetch(new Request(f, { cache: 'reload' }));
      if (r.ok) await c.put(f, r);
    } catch (e) {}
  }));
}
self.addEventListener('install', e => { e.waitUntil(fill().then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(k => k.startsWith('hisn-') && k !== CACHE).map(k => caches.delete(k))
  )).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'fill') e.waitUntil(fill()); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    } catch (err) {
      if (req.mode === 'navigate') {
        // adresse sans « index.html » (ex. …/hisn-al-muslim/ ou …/chapitres/)
        const u = new URL(req.url);
        return (await caches.match(u.pathname.replace(/\/?$/, '/index.html'))) ||
               (await caches.match(new URL('./index.html', self.registration.scope).href)) || Response.error();
      }
      return Response.error();
    }
  })());
});
