// ============================================================================
// sw.js : LE SERVICE WORKER
// ============================================================================
// Un script qui tourne en arrière-plan dans le navigateur, entre l'application
// et le réseau. Ici il sert à mettre les fichiers de l'application en cache,
// pour qu'elle s'ouvre plus vite et même hors connexion.
// Même structure que la PWA « Expenses » vue au cours (séance 9) :
// 3 événements → install, activate, fetch.


// Nom du cache. Si on modifie les fichiers de l'app, on change le numéro (v2, v3...)
// pour forcer le navigateur à refaire le cache.
const NOM_CACHE = "discotheque-v1";

// Les fichiers de l'application à garder en cache
const FICHIERS = [
    "./",
    "./index.html",
    "./artiste.html",
    "./albums.html",
    "./album.html",
    "./formulaire.html",
    "./css/style.css",
    "./js/app.js",
    "./js/artistes.js",
    "./js/artiste.js",
    "./js/albums.js",
    "./js/album.js",
    "./js/formulaire.js",
    "./manifest.json",
    "./icons/icon-192x192.png",
    "./icons/icon-512x512.png"
];


// ---------------------------------------------------------------------------
// INSTALL : se déclenche une seule fois, à l'installation du Service Worker.
// On en profite pour télécharger et mettre en cache tous les fichiers de l'app.
// ---------------------------------------------------------------------------
self.addEventListener("install", function (event) {
    console.log("[Service Worker] Installation...");
    // waitUntil : l'installation n'est terminée que quand tout est en cache
    event.waitUntil(
        caches.open(NOM_CACHE).then((cache) => {
            return cache.addAll(FICHIERS);
        })
    );
});


// ---------------------------------------------------------------------------
// ACTIVATE : se déclenche quand le Service Worker devient actif.
// clients.claim() : il prend tout de suite le contrôle des pages ouvertes.
// ---------------------------------------------------------------------------
self.addEventListener("activate", function (event) {
    console.log("[Service Worker] Activation...");
    return self.clients.claim();
});


// ---------------------------------------------------------------------------
// FETCH : intercepte toutes les requêtes de l'application.
// Stratégie « Cache d'abord » (comme au cours) :
//   - si le fichier est dans le cache → on le renvoie tout de suite
//   - sinon → on va le chercher sur le réseau
// Les appels à l'API ne sont pas dans le cache : ils partent donc toujours
// sur le réseau, et on a toujours des données à jour.
// ---------------------------------------------------------------------------
self.addEventListener("fetch", function (event) {
    event.respondWith(
        // ignoreSearch: true → « album.html?id=3 » est trouvé dans le cache
        // comme « album.html » (on ignore ce qui suit le « ? »)
        caches.match(event.request, { ignoreSearch: true }).then((resp) => {
            return resp || fetch(event.request);
        })
    );
});
