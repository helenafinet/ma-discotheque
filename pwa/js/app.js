// ============================================================================
// app.js : LE CODE COMMUN À TOUTES LES PAGES
// ============================================================================
// Ce fichier est chargé sur chaque page, AVANT le fichier propre à la page.
// Il contient :
//   1. l'adresse de l'API
//   2. une fonction pour appeler l'API
//   3. une fonction pour afficher un message (chargement, erreur, succès)
//   4. l'enregistrement du Service Worker (pour la PWA)


// ---------------------------------------------------------------------------
// 1. ADRESSES DE L'API
// ---------------------------------------------------------------------------
// L'API tourne sur le port 8000 (php -S localhost:8000 dans le dossier api/).
const API_URL = "http://localhost:8000/api.php";
// Les pochettes sont rangées dans le dossier images/ de l'API.
const IMAGES_URL = "http://localhost:8000/images/";


// ---------------------------------------------------------------------------
// 2. APPELER L'API
// ---------------------------------------------------------------------------
// parametres : ce qui vient après le « ? » dans l'URL, ex. "action=getAlbum&id=3"
// options    : (facultatif) la méthode et les données à envoyer (POST, PUT, DELETE)
// La fonction renvoie une promesse : on l'utilise avec .then() et .catch(),
// exactement comme fetch (vu au cours, séance 10 : test_get.js).
const appelerApi = (parametres, options) => {
    return fetch(API_URL + "?" + parametres, options)
        .then(response => {
            // response.ok est faux si le code HTTP est une erreur (400, 404, 500...)
            if (!response.ok) {
                throw new Error("Erreur HTTP " + response.status);
            }
            // On convertit la réponse JSON en objet JavaScript
            return response.json();
        });
};


// ---------------------------------------------------------------------------
// 3. AFFICHER UN MESSAGE
// ---------------------------------------------------------------------------
// Chaque page contient un <p id="message"> qui affiche « Chargement… » au départ.
// type : "erreur", "succes" ou "" (message normal)
const afficherMessage = (texte, type) => {
    let elem = document.getElementById("message");
    elem.textContent = texte;
    elem.className = "message " + type;   // ex. "message erreur" → style rouge
};

// Cache le message (quand les données sont bien arrivées)
const cacherMessage = () => {
    document.getElementById("message").className = "cache";
};

// Affiche un message d'erreur clair. On l'utilise dans les .catch() de chaque page.
// Deux cas possibles :
//   - l'API a répondu, mais avec un code d'erreur (ex. 404 si l'id n'existe pas)
//   - l'API n'a pas répondu du tout (serveur PHP éteint, pas de réseau...)
const afficherErreur = (error) => {
    console.log(error);   // le détail technique reste visible dans la console (F12)
    if (error.message.startsWith("Erreur HTTP")) {
        afficherMessage("L'API a répondu par une erreur (" + error.message + ").", "erreur");
    } else {
        afficherMessage("Impossible de contacter l'API. Vérifie que le serveur PHP est lancé (php -S localhost:8000).", "erreur");
    }
};

// Récupère l'id présent dans l'adresse de la page.
// Ex. : sur « album.html?id=3 », la fonction renvoie "3".
// S'il n'y a pas d'id dans l'adresse, elle renvoie null.
const lireIdDansUrl = () => {
    let parametres = new URLSearchParams(window.location.search);
    return parametres.get("id");
};


// ---------------------------------------------------------------------------
// 4. ENREGISTREMENT DU SERVICE WORKER
// ---------------------------------------------------------------------------
// Même code que la PWA « Expenses » vue au cours (séance 9).
if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").then((registration) => {
        console.log("SW enregistré !");
    }).catch((error) => {
        console.log("L'enregistrement du SW a échoué !");
        console.log(error);
    });
}
