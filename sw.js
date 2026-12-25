// Tiene una copia dell'app sul dispositivo. Sullo stesso indirizzo ci sono altre app: qui si toccano solo le copie «controluce-».
const VERSIONE = 'controluce-3.2.0-b5506f55';
const FILE = [
 "./",
 "assets/barlow-condensed-latin-500-normal-BgYH2mbd.woff2",
 "assets/barlow-condensed-latin-600-normal-DepVgxBB.woff2",
 "assets/barlow-latin-400-normal-qiz4-Cze.woff2",
 "assets/barlow-latin-600-normal-DILqtrty.woff2",
 "assets/index-C5xF993L.css",
 "assets/index-DNWYX_ls.js",
 "assets/jetbrains-mono-latin-500-normal-BWZEU5yA.woff2",
 "icone/icona-180.png",
 "icone/icona-192.png",
 "icone/icona-32.png",
 "icone/icona-512.png",
 "icone/icona-maskable-512.png",
 "index.html",
 "manifest.webmanifest"
];
self.addEventListener('install', (e) => e.waitUntil(caches.open(VERSIONE).then((c) => c.addAll(FILE.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((n) => Promise.all(n.filter((x) => x.startsWith('controluce-') && x !== VERSIONE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url), base = new URL('./', location).pathname; if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.startsWith(base)) return;
  // caches.match e non caches.open: aprirne una già buttata la ricreerebbe vuota
  e.respondWith(caches.match(e.request, { cacheName: VERSIONE, ignoreSearch: true }).then((copia) => copia || fetch(e.request).catch(async () => (e.request.mode === 'navigate' && (await caches.match(new URL('index.html', location), { cacheName: VERSIONE }))) || Response.error())));
});
