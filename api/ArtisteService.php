<?php
// ============================================================================
// ArtisteService.php : TOUTES LES REQUÊTES SQL SUR LA TABLE « artistes »
// ============================================================================
// Une classe « Service » par table, comme ArticleService au cours.
// Chaque méthode = une requête SQL, qui renvoie un résultat sous forme de tableau PHP.
// Les méthodes sont « static » : on les appelle sans créer d'objet,
// par exemple ArtisteService::getAll().

require_once 'db.php';

class ArtisteService {

    // ------------------------------------------------------------------------
    // Tous les artistes, triés par nom
    // ------------------------------------------------------------------------
    public static function getAll() {
        $db = getDB();
        $requete = $db->query("SELECT * FROM artistes ORDER BY nom");
        // FETCH_ASSOC = chaque ligne devient un tableau "nom de colonne" => valeur
        return $requete->fetchAll(PDO::FETCH_ASSOC);
    }

    // ------------------------------------------------------------------------
    // Un seul artiste, grâce à son id
    // ------------------------------------------------------------------------
    public static function getOne($id) {
        $db = getDB();
        // Requête PRÉPARÉE : le « ? » est remplacé par $id de façon sécurisée
        // (protège contre les injections SQL).
        $requete = $db->prepare("SELECT * FROM artistes WHERE id = ?");
        $requete->execute([$id]);
        // fetch() renvoie UNE ligne, ou false si l'id n'existe pas.
        return $requete->fetch(PDO::FETCH_ASSOC);
    }
}
