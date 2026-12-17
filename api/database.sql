-- ============================================================================
-- BASE DE DONNÉES « MUSIQUE » (SQLite)
-- ============================================================================
-- Ce script crée les 2 tables du projet et les remplit avec des données de départ.
-- Il produit le fichier musique.db utilisé par l'API.
--
-- Les albums et leurs pochettes viennent de notre projet PHP de Bloc 2
-- (albums_bd.sql). Dans l'ancien projet, l'artiste était un simple texte
-- dans la table albums ; ici, il a sa propre table, reliée aux albums.
--
-- Pour (re)créer la base avec DB Browser for SQLite :
--   1. Fichier > Nouvelle base de données > enregistrer sous « musique.db » dans le dossier api/
--   2. Onglet « Exécuter le SQL » > coller tout ce script > bouton ▶ (Exécuter)
--   3. Fichier > Écrire les modifications (Ctrl+S)
-- ============================================================================


-- On supprime d'abord les tables si elles existent déjà
-- (pratique pour relancer le script et repartir de zéro).
-- On supprime « albums » en premier, car elle dépend de « artistes ».
DROP TABLE IF EXISTS albums;
DROP TABLE IF EXISTS artistes;


-- ----------------------------------------------------------------------------
-- TABLE « artistes »
-- ----------------------------------------------------------------------------
-- Une ligne = un artiste ou un groupe.
CREATE TABLE artistes (
    id    INTEGER PRIMARY KEY AUTOINCREMENT, -- numéro unique, attribué automatiquement
    nom   TEXT NOT NULL,                     -- NOT NULL = champ obligatoire
    pays  TEXT,
    genre TEXT
);


-- ----------------------------------------------------------------------------
-- TABLE « albums »
-- ----------------------------------------------------------------------------
-- Une ligne = un album. Chaque album appartient à UN artiste,
-- grâce à la colonne artiste_id (clé étrangère).
CREATE TABLE albums (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    titre      TEXT NOT NULL,
    annee      INTEGER,
    pochette   TEXT,                         -- nom du fichier image (rangé dans api/images/)
    artiste_id INTEGER NOT NULL,             -- l'id de l'artiste à qui appartient l'album
    FOREIGN KEY (artiste_id) REFERENCES artistes(id)
);

-- Relation entre les 2 tables :
--   un artiste  ──<  plusieurs albums   (relation « 1 à N »)


-- ----------------------------------------------------------------------------
-- DONNÉES DE DÉPART : 19 artistes
-- ----------------------------------------------------------------------------
-- On précise l'id pour savoir exactement quel numéro a chaque artiste.
-- Le genre reprend les catégories de l'ancien projet.
INSERT INTO artistes (id, nom, pays, genre) VALUES
(1,  'Motionless In White', 'États-Unis',  'Alternative'),
(2,  'The Lumineers',       'États-Unis',  'Folk'),
(3,  'Amy Winehouse',       'Royaume-Uni', 'Pop'),
(4,  'Ariana Grande',       'États-Unis',  'Pop'),
(5,  'Tate McRae',          'Canada',      'Pop'),
(6,  'Fit For A King',      'États-Unis',  'Alternative'),
(7,  'Jonas Brothers',      'États-Unis',  'Pop'),
(8,  'Twenty One Pilots',   'États-Unis',  'Alternative'),
(9,  'Charli XCX',          'Royaume-Uni', 'Hyperpop'),
(10, 'Poppy',               'États-Unis',  'Alternative'),
(11, 'Evanescence',         'États-Unis',  'Alternative'),
(12, 'Arctic Monkeys',      'Royaume-Uni', 'Alternative'),
(13, 'Billie Eilish',       'États-Unis',  'Alternative'),
(14, 'Lady Gaga',           'États-Unis',  'Pop'),
(15, 'Kasabian',            'Royaume-Uni', 'Rock'),
(16, 'Pearl Jam',           'États-Unis',  'Rock'),
(17, 'Depeche Mode',        'Royaume-Uni', 'Rock'),
(18, 'Tini',                'Argentine',   'Pop'),
(19, 'Queen',               'Royaume-Uni', 'Rock');


-- ----------------------------------------------------------------------------
-- DONNÉES DE DÉPART : 34 albums
-- ----------------------------------------------------------------------------
-- La dernière valeur (artiste_id) fait le lien avec la table « artistes ».
INSERT INTO albums (id, titre, annee, pochette, artiste_id) VALUES
-- Motionless In White (1)
(1,  'Creatures',                                 2010, 'creatures.jpg',               1),
(2,  'Infamous',                                  2012, 'infamous.jpg',                1),
(3,  'Reincarnate',                               2014, 'reincarnate.jpg',             1),
(4,  'Graveyard Shift',                           2017, 'graveyardshift.jpg',          1),
(5,  'Disguise',                                  2019, 'disguise.jpg',                1),
(6,  'Scoring The End Of The World',              2022, 'scoringtheendoftheworld.jpg', 1),
-- The Lumineers (2)
(7,  'The Lumineers',                             2012, 'thelumineers.jpg',            2),
(8,  'Cleopatra',                                 2016, 'cleopatra.jpg',               2),
(9,  'III',                                       2019, 'iii.jpg',                     2),
(10, 'Brightside',                                2022, 'brightside.jpg',              2),
(11, 'Automatic',                                 2025, 'automatic.jpg',               2),
-- Amy Winehouse (3)
(12, 'Frank',                                     2003, 'frank.jpg',                   3),
(13, 'Back To Black',                             2006, 'backtoblack.jpg',             3),
-- Ariana Grande (4)
(14, 'Dangerous Woman',                           2016, 'dangerouswoman.jpg',          4),
(15, 'Thank U, Next',                             2019, 'thankunext.jpg',              4),
-- Tate McRae (5)
(16, 'So Close To What',                          2025, 'soclosetowhat.jpg',           5),
-- Fit For A King (6)
(17, 'Lonely God',                                2025, 'lonelygod.jpg',               6),
-- Jonas Brothers (7)
(18, 'Happiness Begins',                          2019, 'happinessbegins.jpg',         7),
-- Twenty One Pilots (8)
(19, 'Blurryface',                                2015, 'blurryface.jpg',              8),
-- Charli XCX (9)
(20, 'Crash',                                     2022, 'crash.jpg',                   9),
(21, 'Brat',                                      2024, 'brat.jpg',                    9),
-- Poppy (10)
(22, 'Negative Spaces',                           2024, 'negativespaces.jpg',          10),
-- Evanescence (11)
(23, 'Fallen',                                    2003, 'fallen.jpg',                  11),
-- Arctic Monkeys (12)
(24, 'AM',                                        2013, 'am.jpg',                      12),
-- Billie Eilish (13)
(25, 'When We All Fall Asleep, Where Do We Go?',  2019, 'whenweallfallasleep.jpg',     13),
-- Lady Gaga (14)
(26, 'The Fame',                                  2008, 'thefame.jpg',                 14),
(27, 'The Fame Monster',                          2009, 'thefamemonster.jpg',          14),
(28, 'ARTPOP',                                    2013, 'artpop.jpg',                  14),
-- Kasabian (15)
(29, 'West Ryder Pauper Lunatic Asylum',          2009, 'wrpla.jpg',                   15),
-- Pearl Jam (16)
(30, 'Ten',                                       1991, 'ten.jpg',                     16),
-- Depeche Mode (17)
(31, 'The Singles 86-98',                         1998, 'thesingles.jpg',              17),
-- Tini (18)
(32, 'Tini',                                      2016, 'tini.jpg',                    18),
-- Queen (19)
(33, 'Sheer Heart Attack',                        1974, 'sheerheartattack.jpg',        19),
(34, 'The Works',                                 1984, 'theworks.jpg',                19);
