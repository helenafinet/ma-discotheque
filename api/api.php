<?php
// ============================================================================
// api.php : LE ROUTEUR DE L'API (la « porte d'entrée »)
// ============================================================================
// Toutes les demandes passent par ce fichier, par exemple :
//   http://localhost:8000/api.php?action=getAlbums
//   http://localhost:8000/api.php?action=getAlbum&id=3
// Selon l'« action » demandée dans l'URL, il appelle la bonne méthode
// d'un Service, puis renvoie le résultat en JSON.
// (Même structure que l'api.php du projet « Article » vu au cours.)

require_once 'ArtisteService.php';
require_once 'AlbumService.php';


// ============================================================================
// 1. EN-TÊTES DE LA RÉPONSE
// ============================================================================
// On renvoie toujours du JSON (UTF-8 pour les accents).
header('Content-Type: application/json; charset=utf-8');

// CORS : la PWA tourne sur un autre port (localhost:8080) que l'API (localhost:8000).
// Sans ces lignes, le navigateur bloquerait les réponses de l'API (vu au cours, séance 3).
header('Access-Control-Allow-Origin: *');                            // tout le monde peut appeler l'API
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS'); // méthodes autorisées
header('Access-Control-Allow-Headers: Content-Type');               // on peut envoyer du JSON


// ============================================================================
// 2. FONCTIONS UTILES
// ============================================================================

// Envoie la réponse avec un code HTTP (200, 404...), puis arrête le script.
function repondre($code, $donnees) {
    http_response_code($code);
    // JSON_UNESCAPED_UNICODE = garder les accents lisibles (é au lieu de é)
    echo json_encode($donnees, JSON_UNESCAPED_UNICODE);
    exit;
}

// Vérifie que la méthode HTTP est la bonne pour cette action.
// Ex. : supprimer un album doit se faire en DELETE, pas en GET.
function verifierMethode($methodeAttendue) {
    global $method;
    if ($method !== $methodeAttendue) {
        repondre(405, ["error" => "Cette action demande la méthode $methodeAttendue"]);
    }
}

// Vérifie que les champs obligatoires d'un album sont bien présents.
function verifierAlbum($data) {
    if (empty($data['titre']) || empty($data['artiste_id'])) {
        repondre(400, ["error" => "Les champs titre et artiste_id sont obligatoires"]);
    }
}


// ============================================================================
// 3. LECTURE DE LA DEMANDE
// ============================================================================
$method = $_SERVER['REQUEST_METHOD'];   // GET, POST, PUT, DELETE ou OPTIONS
$action = $_GET['action'] ?? null;      // l'action passée dans l'URL
$id     = $_GET['id'] ?? null;          // l'id passé dans l'URL (si besoin)

// Avant un PUT ou un DELETE, le navigateur envoie d'abord une petite
// requête OPTIONS pour demander la permission (CORS). On répond juste « OK ».
if ($method === 'OPTIONS') {
    repondre(200, ["ok" => true]);
}

// Pour POST et PUT, les données arrivent en JSON dans le corps de la requête
// (même technique que l'api.php de test de la séance 10).
$data = json_decode(file_get_contents('php://input'), true);


// ============================================================================
// 4. AIGUILLAGE SELON L'ACTION
// ============================================================================
// try/catch : si une erreur de base de données arrive, on renvoie un code 500
// avec un message, au lieu d'une page d'erreur illisible.
try {
    switch ($action) {

        // ------------------------- ARTISTES (lecture) -------------------------

        case 'getArtistes':
            verifierMethode('GET');
            repondre(200, ArtisteService::getAll());

        case 'getArtiste':
            verifierMethode('GET');
            $artiste = ArtisteService::getOne($id);
            if (!$artiste) {
                repondre(404, ["error" => "Artiste introuvable"]);
            }
            repondre(200, $artiste);

        // ------------------------- ALBUMS (lecture) ---------------------------

        case 'getAlbums':
            verifierMethode('GET');
            repondre(200, AlbumService::getAll());

        case 'getAlbum':
            verifierMethode('GET');
            $album = AlbumService::getOne($id);
            if (!$album) {
                repondre(404, ["error" => "Album introuvable"]);
            }
            repondre(200, $album);

        case 'getAlbumsByArtiste':
            verifierMethode('GET');
            // On vérifie d'abord que l'artiste existe.
            if (!ArtisteService::getOne($id)) {
                repondre(404, ["error" => "Artiste introuvable"]);
            }
            repondre(200, AlbumService::getByArtiste($id));

        // ------------------------- ALBUMS (écriture) --------------------------

        case 'addAlbum':
            verifierMethode('POST');
            verifierAlbum($data);
            $nouvelId = AlbumService::add($data);
            // 201 = « Créé ». On renvoie l'album tout juste ajouté.
            repondre(201, AlbumService::getOne($nouvelId));

        case 'updateAlbum':
            verifierMethode('PUT');
            if (!AlbumService::getOne($id)) {
                repondre(404, ["error" => "Album introuvable"]);
            }
            verifierAlbum($data);
            AlbumService::update($id, $data);
            repondre(200, AlbumService::getOne($id)); // l'album après modification

        case 'deleteAlbum':
            verifierMethode('DELETE');
            if (!AlbumService::getOne($id)) {
                repondre(404, ["error" => "Album introuvable"]);
            }
            AlbumService::delete($id);
            repondre(200, ["message" => "Album supprimé"]);

        // ------------------------- ACTION INCONNUE ----------------------------

        default:
            repondre(404, ["error" => "Action inconnue"]);
    }
} catch (Exception $e) {
    repondre(500, ["error" => "Erreur serveur", "details" => $e->getMessage()]);
}

// Remarque : pas besoin de « break; » après chaque case,
// car repondre() arrête le script avec exit.
