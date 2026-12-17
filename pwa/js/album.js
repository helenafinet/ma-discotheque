// ============================================================================
// album.js : PAGE « Fiche d'un album » (album.html?id=...)
// ============================================================================
// Points terminaux utilisés :
//   GET    api.php?action=getAlbum&id=...     → les infos de l'album
//   DELETE api.php?action=deleteAlbum&id=...  → supprimer l'album


// L'id de l'album est dans l'adresse de la page (ex. album.html?id=3)
let id = lireIdDansUrl();


// Affiche les infos de l'album
const afficherAlbum = (album) => {
    document.title = album.titre + " – Ma Discothèque";

    // Le nom de l'artiste est un lien vers sa fiche (grâce à album.artiste_id)
    document.getElementById("fiche").innerHTML = `
        <img src="${IMAGES_URL}${album.pochette}" alt="Pochette de ${album.titre}"
             onerror="this.src='icons/icon-512x512.png'">
        <div>
            <h1>${album.titre}</h1>
            <p>par <a href="artiste.html?id=${album.artiste_id}">${album.artiste}</a></p>
            <p>Sorti en ${album.annee}</p>
        </div>
    `;

    // Le bouton « Modifier » mène au formulaire, avec l'id de l'album
    document.getElementById("modifier").href = "formulaire.html?id=" + album.id;
    // On affiche les boutons (on retire la classe « cache »)
    document.getElementById("boutons").className = "";
};


// Suppression : quand on clique sur « Supprimer »
document.getElementById("supprimer").addEventListener("click", () => {
    // confirm() affiche une boîte « OK / Annuler ». Si on annule, on s'arrête là.
    if (!confirm("Supprimer définitivement cet album ?")) {
        return;
    }

    // Requête DELETE vers l'API
    appelerApi("action=deleteAlbum&id=" + id, { method: "DELETE" })
        .then(() => {
            alert("Album supprimé.");
            // On retourne à la liste des albums
            window.location.href = "albums.html";
        })
        .catch(afficherErreur);
});


// Au chargement de la page : on demande l'album à l'API
appelerApi("action=getAlbum&id=" + id)
    .then(album => {
        cacherMessage();
        afficherAlbum(album);
    })
    .catch(afficherErreur);
