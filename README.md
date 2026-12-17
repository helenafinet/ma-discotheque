# 🎵 Ma Discothèque

Projet d'examen – EMMU3 – HEPL – Janvier 2027
**Helena Finet & Murielle Batwanyele**

Une petite discothèque en ligne : on parcourt des artistes, leurs albums, et on peut
ajouter, modifier et supprimer des albums.

Le projet est composé de deux parties :

| Dossier | Cours | Contenu |
|---|---|---|
| `api/` | Interfaces de programmation d'applications (M. Mattioli) | API REST en PHP + base de données SQLite |
| `pwa/` | Techniques de développement d'applications web et mobiles (M. Ernotte) | Application web progressive (HTML, CSS, JavaScript) qui utilise l'API |

```
Navigateur (PWA)  ── requête HTTP ──>  API REST (PHP)  ── requête SQL ──>  Base SQLite
                  <── réponse JSON ──                  <── données ──
```

---

## 1. Prérequis

- **PHP 8.3** avec les extensions `pdo_sqlite` et `sqlite3` activées dans `php.ini`
  (vérification : `php -m` doit afficher `pdo_sqlite` et `sqlite3`)
- Un navigateur récent : **Chrome** ou **Edge** (pour l'installation de la PWA)

Aucune autre installation n'est nécessaire (pas de Node.js, pas de framework).

---

## 2. Lancer l'application

Il faut **deux terminaux**, qui restent ouverts pendant l'utilisation.

**Terminal 1 – l'API** (port 8000) :

```
cd api
php -S localhost:8000
```

**Terminal 2 – la PWA** (port 8080) :

```
cd pwa
php -S localhost:8080
```

Ensuite, ouvrir **http://localhost:8080** dans Chrome ou Edge.

Pour **installer** l'application : cliquer sur l'icône d'installation dans la barre d'adresse
(écran avec une flèche), puis « Installer ».

---

## 3. Structure du projet

```
api/
├── api.php              ← le routeur : lit ?action=... et appelle le bon Service
├── ArtisteService.php   ← requêtes SQL sur la table artistes
├── AlbumService.php     ← requêtes SQL sur la table albums (CRUD complet)
├── db.php               ← connexion PDO à la base SQLite
├── database.sql         ← script de création de la base + données de départ
├── musique.db           ← la base de données SQLite
└── images/              ← les pochettes des albums

pwa/
├── index.html           ← liste des artistes
├── artiste.html         ← fiche d'un artiste et ses albums
├── albums.html          ← liste de tous les albums + recherche
├── album.html           ← fiche d'un album (modifier / supprimer)
├── formulaire.html      ← ajouter ou modifier un album
├── css/style.css        ← style (responsive : smartphone, tablette, ordinateur)
├── js/app.js            ← code commun (appel à l'API, messages, service worker)
├── js/*.js              ← un fichier JavaScript par page
├── manifest.json        ← carte d'identité de la PWA
├── sw.js                ← service worker (mise en cache des fichiers)
└── icons/               ← icônes de l'application (72 à 512 px)
```

---

## 4. Points terminaux de l'API

Adresse de base : `http://localhost:8000/api.php`

| Méthode | Action | Paramètres | Rôle |
|---|---|---|---|
| GET | `getArtistes` | – | Liste de tous les artistes |
| GET | `getArtiste` | `id` | Un artiste |
| GET | `getAlbumsByArtiste` | `id` (de l'artiste) | Les albums d'un artiste |
| GET | `getAlbums` | – | Tous les albums (avec le nom de l'artiste) |
| GET | `getAlbum` | `id` | Un album (avec le nom de l'artiste) |
| POST | `addAlbum` | corps JSON : `titre`, `annee`, `pochette`, `artiste_id` | Ajouter un album |
| PUT | `updateAlbum` | `id` + corps JSON | Modifier un album |
| DELETE | `deleteAlbum` | `id` | Supprimer un album |

Exemple : `http://localhost:8000/api.php?action=getAlbum&id=3`

Codes de réponse : `200` OK · `201` créé · `400` données manquantes ·
`404` introuvable · `405` mauvaise méthode · `500` erreur serveur.

---

## 5. Recréer la base de données

Le fichier `api/database.sql` recrée les tables et les données de départ (19 artistes, 34 albums).

Avec **DB Browser for SQLite** :
1. Fichier > Nouvelle base de données > `api/musique.db`
2. Onglet « Exécuter le SQL » > coller le contenu de `database.sql` > ▶
3. Fichier > Écrire les modifications (Ctrl+S)
