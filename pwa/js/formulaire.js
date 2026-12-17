// ============================================================================
// formulaire.js : PAGE « Ajouter / Modifier un album » (formulaire.html)
// ============================================================================
// Deux cas :
//   - formulaire.html        → AJOUT     (POST api.php?action=addAlbum)
//   - formulaire.html?id=3   → MODIFICATION de l'album 3
//                              (GET api.php?action=getAlbum&id=3 pour pré-remplir,
//                               puis PUT api.php?action=updateAlbum&id=3)
// Dans les deux cas, la liste des artistes vient de GET api.php?action=getArtistes.


// L'id de l'album à modifier (null si on ajoute un nouvel album)
let id = lireIdDansUrl();


// Remplit la liste déroulante avec les artistes
const remplirListeArtistes = (artistes) => {
    let select = document.getElementById("artiste");

    for (let i = 0; i < artistes.length; i++) {
        let artiste = artistes[i];
        // value = l'id de l'artiste (c'est lui qu'on enverra à l'API)
        // le texte affiché = son nom
        select.innerHTML += `<option value="${artiste.id}">${artiste.nom}</option>`;
    }
};


// Mode modification : pré-remplit le formulaire avec l'album existant
const preRemplirFormulaire = (album) => {
    document.getElementById("titre-page").textContent = "Modifier l'album";
    document.title = "Modifier l'album – Ma Discothèque";

    document.getElementById("titre").value = album.titre;
    document.getElementById("annee").value = album.annee;
    document.getElementById("artiste").value = album.artiste_id;   // sélectionne le bon artiste
    document.getElementById("pochette").value = album.pochette;
};


// Envoi du formulaire (clic sur « Enregistrer »)
document.getElementById("formulaire").addEventListener("submit", (event) => {
    // Empêche le comportement normal du formulaire (recharger la page)
    event.preventDefault();

    // On rassemble les valeurs tapées dans un objet
    let album = {
        titre: document.getElementById("titre").value,
        annee: document.getElementById("annee").value,
        pochette: document.getElementById("pochette").value,
        artiste_id: document.getElementById("artiste").value
    };

    // Ajout ou modification ?
    let parametres = "action=addAlbum";
    let methode = "POST";
    if (id) {
        parametres = "action=updateAlbum&id=" + id;
        methode = "PUT";
    }

    // Envoi à l'API : l'objet est converti en texte JSON dans le corps (body)
    appelerApi(parametres, {
        method: methode,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(album)
    })
        .then(albumEnregistre => {
            alert("Album enregistré ✓");
            // L'API renvoie l'album enregistré : on va sur sa fiche
            window.location.href = "album.html?id=" + albumEnregistre.id;
        })
        .catch(afficherErreur);
});


// Au chargement de la page : on demande d'abord les artistes,
// PUIS (si on modifie) l'album, pour pouvoir sélectionner le bon artiste dans la liste.
appelerApi("action=getArtistes")
    .then(artistes => {
        remplirListeArtistes(artistes);

        if (id) {
            // Mode modification : on charge l'album
            appelerApi("action=getAlbum&id=" + id)
                .then(album => {
                    cacherMessage();
                    preRemplirFormulaire(album);
                })
                .catch(afficherErreur);
        } else {
            // Mode ajout : rien d'autre à charger
            cacherMessage();
        }
    })
    .catch(afficherErreur);
