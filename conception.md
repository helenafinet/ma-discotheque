# Conception – Projet Musique (API + PWA)

Binôme : Finet – Batwanyele · Janvier 2027
Statut : **version 2, simplifiée** (étape 1 de la méthode d'Ernotte, aucun code)

Principe : **fonctionnel, conforme aux consignes, et simple.** On n'utilise que ce
qui a été vu au cours, et chaque fichier doit pouvoir être expliqué à l'oral.

---

## 1. Sujet et objectifs

Une petite **discothèque** : l'utilisateur voit une liste d'artistes, la fiche de
chaque artiste avec ses albums, et la fiche de chaque album. Il peut aussi
ajouter, modifier et supprimer des albums.

- **Cours API (Mattioli)** : l'API REST en PHP qui lit et écrit dans la base.
- **Cours DevWeb III (Ernotte)** : la PWA en HTML, CSS et JavaScript, sans framework,
  comme la PWA « Expenses » de la séance 9.

---

## 2. Base de données (SQLite) – 2 tables

C'est le minimum demandé, sur le même modèle que `articles` et `authors` vu au cours.

```
artistes                          albums
---------                         ---------
id      (clé primaire)  1 ──< N   id         (clé primaire)
nom                               titre
pays                              annee
genre                             pochette   (nom du fichier image)
                                  artiste_id (clé étrangère → artistes.id)
```

- Un artiste a **plusieurs** albums.
- Un album appartient à **un seul** artiste.
- Les pochettes sont rangées dans `api/images/`. La base ne garde que le nom du fichier.
- Pas de photo d'artiste : la page des artistes peut afficher la pochette d'un de ses albums.
- Données de départ : **19 artistes et 34 albums**, repris du projet PHP de Bloc 2
  (`albums_bd.sql` et ses images). Dans l'ancien projet, l'artiste était un simple
  texte dans la table albums ; ici, il a sa propre table, reliée aux albums.

---

## 3. Points terminaux de l'API

Même structure que le projet « Article » du cours :
- `api.php` contient le `switch` sur `action` ;
- `db.php` ouvre la connexion PDO ;
- il y a une classe Service par table : `ArtisteService.php` et `AlbumService.php`.

### GET (tous utilisés dans la PWA)

| Action | Paramètre | Renvoie | Page de la PWA |
|---|---|---|---|
| `getArtistes` | – | tous les artistes | `index.html` (accueil) |
| `getArtiste` | `id` | un artiste | `artiste.html` |
| `getAlbumsByArtiste` | `id` | les albums d'un artiste | `artiste.html` |
| `getAlbums` | – | tous les albums (+ nom de l'artiste, via un JOIN comme au cours) | `albums.html` |
| `getAlbum` | `id` | un album (+ nom de l'artiste) | `album.html` |

### POST / PUT / DELETE (le CRUD de Mattioli, appliqué aux albums)

| Action | Méthode | Rôle | Page de la PWA |
|---|---|---|---|
| `addAlbum` | POST | créer un album | `formulaire.html` |
| `updateAlbum` | PUT | modifier un album | `formulaire.html?id=3` |
| `deleteAlbum` | DELETE | supprimer un album | bouton sur `album.html` |

Tests : chaque action est testée dans **Thunder Client** (captures pour le rapport).

### Codes de réponse

- `200` : OK.
- `201` : album créé.
- `400` : champ manquant.
- `404` : id introuvable ou action inconnue.

---

## 4. Pages de la PWA (multi-pages, sans framework)

Chaque page est un fichier HTML avec son propre petit fichier JS. On passe d'une
page à l'autre avec de simples liens `<a href="album.html?id=3">`. Pas de React,
pas de routeur.

Menu présent sur toutes les pages : **Artistes | Albums | + Ajouter un album**

```
index.html (Artistes)              artiste.html?id=2
┌──────────────────────────┐       ┌──────────────────────────┐
│ ┌─────┐ ┌─────┐ ┌─────┐  │       │ Nom                      │
│ │ Nom │ │ Nom │ │ Nom │  │ ───>  │ Pays · Genre             │
│ │ Nom │ │ Nom │ │ Nom │  │       │ Albums :                 │
│ └─────┘ └─────┘ └─────┘  │       │ [pochette] [pochette]  ──┼──┐
└──────────────────────────┘       └──────────────────────────┘  │
                                                                  ▼
albums.html (Albums)               album.html?id=5
┌──────────────────────────┐       ┌──────────────────────────┐
│ ┌────────┐ ┌────────┐    │ ───>  │ (pochette) Titre (année) │
│ │pochette│ │pochette│    │       │            par Artiste   │
│ │ Titre  │ │ Titre  │    │       │ [Modifier] [Supprimer]   │
│ └────────┘ └────────┘    │       └──────────────────────────┘
└──────────────────────────┘

formulaire.html (ajouter, ou modifier si ?id=…)
┌──────────────────────────────────────────┐
│ Titre [        ]   Année [    ]          │
│ Artiste [ liste ▼ ]  (remplie par getArtistes)
│ Pochette [nom du fichier]  [Enregistrer] │
└──────────────────────────────────────────┘
```

Sur chaque page :
- pendant le chargement, un texte ou un spinner (déjà utilisé en séance 2) ;
- en cas d'erreur, un message clair ;
- `fetch(...).then(...).catch(...)`, exactement comme dans `test_get.js` (séance 10).

### Responsive

Les grilles de cartes passent de 1 colonne sur smartphone à 2 sur tablette,
puis 4 sur ordinateur. Il suffit de quelques `@media` en CSS.

---

## 5. Ce qui rend l'application installable (PWA)

Copié sur la structure de la PWA « Expenses » de la séance 9 :

- `manifest.json` : nom, couleurs, `display: standalone`, icônes ;
- `sw.js` : un service worker qui met en cache les pages, le CSS et le JS ;
- `icons/` : les icônes en 192 × 192 et 512 × 512 px ;
- l'enregistrement du service worker, en quelques lignes dans un fichier `app.js`.

---

## 6. Environnement technique

| Partie | Outils (tous vus au cours) |
|---|---|
| Base | SQLite + DB Browser for SQLite |
| API | PHP 8.3, `php -S localhost:8000`, PDO + requêtes préparées, Thunder Client |
| PWA | HTML, CSS, JavaScript (`fetch`), manifest, service worker |
| Versioning | Git + GitHub (séance 8) |

### Organisation du dossier

```
FINET_BATWANYELE_Examen_Janvier_2027/
├── api/          ← projet Mattioli (PHP + base SQLite + images)
├── pwa/          ← projet Ernotte (HTML / CSS / JS)
├── rapport/      ← rapports PDF + captures d'écran
├── conception.md ← ce document
└── README.md     ← comment installer et lancer
```

Pour la démo, il y a deux terminaux : un pour l'API (`php -S localhost:8000` dans `api/`)
et un pour la PWA (`php -S localhost:8080` dans `pwa/`).

---

## 7. Planning

| Dates | Étape |
|---|---|
| 17–19 déc. | Base de données + données de départ, API GET |
| 20–22 déc. | API POST/PUT/DELETE, codes HTTP, tests Thunder Client |
| 23–28 déc. | PWA : pages, appels `fetch`, affichage |
| 29–31 déc. | Formulaire, responsive, manifest, service worker, icônes |
| 1–4 janv. | Rapport(s), README, GitHub, remise |
| jusqu'au 11 janv. | Marge de sécurité |
| 18 janv. | Oral |

---

## 8. Décisions prises

- ✅ **PHP simple avec `switch`**, comme au cours (pas de Slim).
- ✅ **Images** dans `api/images/`, nom du fichier en base.
- ✅ **Pas de React** : HTML, CSS et JS, sans framework (permis par le prof).
- ✅ **2 tables** seulement, et le CRUD complet uniquement sur les albums.
- Bonus seulement s'il reste du temps : une barre de recherche sur `albums.html`.
