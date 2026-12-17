<?php
// ============================================================================
// db.php : CONNEXION À LA BASE DE DONNÉES
// ============================================================================
// Ce fichier contient une seule fonction : getDB().
// Les Services l'appellent chaque fois qu'ils ont besoin de la base.
// (Même principe que le db.php du projet « Article » vu au cours,
//  mais avec SQLite au lieu de MySQL.)

function getDB() {
    // __DIR__ = le dossier où se trouve ce fichier (api/).
    // On construit donc le chemin complet vers musique.db.
    $chemin = __DIR__ . '/musique.db';

    // PDO = l'outil de PHP pour parler à une base de données.
    // "sqlite:" indique le type de base, suivi du chemin du fichier.
    $db = new PDO('sqlite:' . $chemin);

    // En cas d'erreur SQL, PDO lance une exception (une erreur visible)
    // au lieu de rester silencieux. Plus facile pour trouver les bugs.
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    return $db;
}
