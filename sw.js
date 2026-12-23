/*
  Le Grimoire — gardien hors ligne
  Wi-Fi allumé : l'app prend toujours la dernière version publiée (et la garde en mémoire).
  Sans réseau : elle s'ouvre avec la copie gardée sur la console.
*/
const CACHE = "grimoire";
const FICHIERS = [
  "./", "index.html", "manifest.webmanifest",
  "css/style.css",
  "js/questions.js", "js/progression.js", "js/sons.js", "js/dessins.js", "js/figures.js", "js/titre.js", "js/app.js",
  "contenu/francais.js", "contenu/grammaire.js", "contenu/maths.js", "contenu/semaine.js",
  "fonts/andika-latin-400-normal.woff2", "fonts/andika-latin-700-normal.woff2", "fonts/cinzel-latin-800-normal.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FICHIERS.map((f) => new Request(f, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Réseau d'abord (3 secondes maximum), sinon la copie gardée.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const reponse = await Promise.race([
        fetch(req, { cache: "no-cache" }),
        new Promise((_, refus) => setTimeout(() => refus(new Error("lent")), 3000))
      ]);
      if (reponse && reponse.ok) cache.put(req, reponse.clone());
      return reponse;
    } catch (err) {
      const copie = await cache.match(req, { ignoreSearch: true });
      if (copie) return copie;
      if (req.mode === "navigate") return cache.match("index.html");
      throw err;
    }
  })());
});
