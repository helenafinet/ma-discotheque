// ============================================================================
// albums.js : PAGE « Tous les albums » (albums.html)
// ============================================================================
// Point terminal utilisé : GET api.php?action=getAlbums
// + une recherche qui filtre les albums déjà chargés (sans rappeler l'API).


// On garde ici tous les albums reçus de l'API, pour pouvoir les filtrer ensuite
let tousLesAlbums = [];


// Affiche une carte par album
const afficherAlbums = (albums) => {
    let elem = document.getElementById("albums");
    elem.innerHTML = "";

    // Si la recherche ne trouve rien, on le dit
    if (albums.length === 0) {
        elem.innerHTML = `<p>Aucun album trouvé.</p>`;
    }

    for (let i = 0; i < albums.length; i++) {
        let album = albums[i];

        // album.artiste = le nom de l'artiste, ajouté par l'API grâce au JOIN
        elem.innerHTML += `
            <a class="carte" href="album.html?id=${album.id}">
                <img src="${IMAGES_URL}${album.pochette}" alt="Pochette de ${album.titre}"
                     onerror="this.src='icons/icon-512x512.png'">
                <div class="carte-texte">
                    <p class="carte-titre">${album.titre}</p>
                    <p class="carte-info">${album.artiste} · ${album.annee}</p>
                </div>
            </a>
        `;
    }
};


// Recherche : à chaque lettre tapée, on filtre la liste
document.getElementById("recherche").addEventListener("input", () => {
    // le texte tapé, en minuscules (pour que « brat » trouve aussi « Brat »)
    let texte = document.getElementById("recherche").value.toLowerCase();

    // filter() garde seulement les albums dont le titre OU l'artiste contient le texte
    let resultats = tousLesAlbums.filter(album =>
        album.titre.toLowerCase().includes(texte) ||
        album.artiste.toLowerCase().includes(texte)
    );

    afficherAlbums(resultats);
});


// Au chargement de la page : on demande tous les albums à l'API
appelerApi("action=getAlbums")
    .then(albums => {
        cacherMessage();
        tousLesAlbums = albums;      // on les garde pour la recherche
        afficherAlbums(albums);
    })
    .catch(afficherErreur);
