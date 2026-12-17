// ============================================================================
// artiste.js : PAGE « Fiche d'un artiste » (artiste.html?id=...)
// ============================================================================
// Points terminaux utilisés :
//   GET api.php?action=getArtiste&id=...          → les infos de l'artiste
//   GET api.php?action=getAlbumsByArtiste&id=...  → ses albums


// L'id de l'artiste est dans l'adresse de la page (ex. artiste.html?id=14)
let id = lireIdDansUrl();


// Affiche les infos de l'artiste
const afficherArtiste = (artiste) => {
    // Le titre de l'onglet du navigateur prend le nom de l'artiste
    document.title = artiste.nom + " – Ma Discothèque";

    document.getElementById("fiche").innerHTML = `
        <div class="initiale" style="max-width: 200px;">${artiste.nom[0]}</div>
        <div>
            <h1>${artiste.nom}</h1>
            <p>Pays : ${artiste.pays}</p>
            <p>Genre : ${artiste.genre}</p>
        </div>
    `;
};


// Affiche une carte par album de l'artiste
const afficherAlbums = (albums) => {
    let elem = document.getElementById("albums");
    elem.innerHTML = "";

    for (let i = 0; i < albums.length; i++) {
        let album = albums[i];

        // onerror : si l'image est introuvable, on affiche l'icône de l'app à la place
        elem.innerHTML += `
            <a class="carte" href="album.html?id=${album.id}">
                <img src="${IMAGES_URL}${album.pochette}" alt="Pochette de ${album.titre}"
                     onerror="this.src='icons/icon-512x512.png'">
                <div class="carte-texte">
                    <p class="carte-titre">${album.titre}</p>
                    <p class="carte-info">${album.annee}</p>
                </div>
            </a>
        `;
    }
};


// 1er appel à l'API : les infos de l'artiste
appelerApi("action=getArtiste&id=" + id)
    .then(artiste => {
        cacherMessage();
        afficherArtiste(artiste);
    })
    .catch(afficherErreur);

// 2e appel à l'API : ses albums
appelerApi("action=getAlbumsByArtiste&id=" + id)
    .then(albums => {
        afficherAlbums(albums);
    })
    .catch(afficherErreur);
