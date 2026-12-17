<?php
// ============================================================================
// AlbumService.php : TOUTES LES REQUÊTES SQL SUR LA TABLE « albums »
// ============================================================================
// Ici on a le CRUD complet :
//   C = Create (add)   R = Read (getAll, getOne, getByArtiste)
//   U = Update (update)   D = Delete (delete)

require_once 'db.php';

class AlbumService {

    // ------------------------------------------------------------------------
    // READ : tous les albums, avec le nom de leur artiste
    // ------------------------------------------------------------------------
    public static function getAll() {
        $db = getDB();
        // JOIN = on relie chaque album à son artiste grâce à artiste_id,
        // pour récupérer aussi le nom de l'artiste (renommé « artiste »).
        // Même technique que articles + authors au cours.
        $requete = $db->query("
            SELECT albums.*, artistes.nom AS artiste
            FROM albums
            JOIN artistes ON artistes.id = albums.artiste_id
            ORDER BY albums.titre
        ");
        return $requete->fetchAll(PDO::FETCH_ASSOC);
    }

    // ------------------------------------------------------------------------
    // READ : un seul album (avec le nom de son artiste)
    // ------------------------------------------------------------------------
    public static function getOne($id) {
        $db = getDB();
        $requete = $db->prepare("
            SELECT albums.*, artistes.nom AS artiste
            FROM albums
            JOIN artistes ON artistes.id = albums.artiste_id
            WHERE albums.id = ?
        ");
        $requete->execute([$id]);
        return $requete->fetch(PDO::FETCH_ASSOC); // false si introuvable
    }

    // ------------------------------------------------------------------------
    // READ : les albums d'un artiste, du plus ancien au plus récent
    // ------------------------------------------------------------------------
    public static function getByArtiste($artisteId) {
        $db = getDB();
        $requete = $db->prepare("SELECT * FROM albums WHERE artiste_id = ? ORDER BY annee");
        $requete->execute([$artisteId]);
        return $requete->fetchAll(PDO::FETCH_ASSOC);
    }

    // ------------------------------------------------------------------------
    // CREATE : ajouter un album
    // ------------------------------------------------------------------------
    // $data = les données envoyées par la PWA, par ex.
    // ["titre" => "Discovery", "annee" => 2001, "pochette" => "discovery.jpg", "artiste_id" => 1]
    public static function add($data) {
        $db = getDB();
        $requete = $db->prepare("
            INSERT INTO albums (titre, annee, pochette, artiste_id)
            VALUES (?, ?, ?, ?)
        ");
        $requete->execute([
            $data['titre'],
            $data['annee'] ?? null,     // ?? null = si absent, on met « vide »
            $data['pochette'] ?? null,
            $data['artiste_id']
        ]);
        // On renvoie l'id que SQLite vient de donner au nouvel album.
        return $db->lastInsertId();
    }

    // ------------------------------------------------------------------------
    // UPDATE : modifier un album existant
    // ------------------------------------------------------------------------
    public static function update($id, $data) {
        $db = getDB();
        $requete = $db->prepare("
            UPDATE albums
            SET titre = ?, annee = ?, pochette = ?, artiste_id = ?
            WHERE id = ?
        ");
        $requete->execute([
            $data['titre'],
            $data['annee'] ?? null,
            $data['pochette'] ?? null,
            $data['artiste_id'],
            $id
        ]);
    }

    // ------------------------------------------------------------------------
    // DELETE : supprimer un album
    // ------------------------------------------------------------------------
    public static function delete($id) {
        $db = getDB();
        $requete = $db->prepare("DELETE FROM albums WHERE id = ?");
        $requete->execute([$id]);
    }
}
