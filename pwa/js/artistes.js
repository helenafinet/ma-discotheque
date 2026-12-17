// ============================================================================
// artistes.js : PAGE « Les artistes » (index.html)
// ============================================================================
// Point terminal utilisé : GET api.php?action=getArtistes


// Affiche une carte par artiste dans la grille.
// (Même technique que renderExpenses dans la PWA « Expenses » du cours.)
const afficherArtistes = (artistes) => {
    // on récupère l'élément qui contiendra les cartes
    let elem = document.getElementById("artistes");
    // on vide son contenu éventuel
    elem.innerHTML = "";

    // on parcourt le tableau des artistes
    for (let i = 0; i < artistes.length; i++) {
        let artiste = artistes[i];

        // artiste.nom[0] = la première lettre du nom (ex. « L » pour Lady Gaga)
        // Chaque carte est un lien vers la fiche de l'artiste, avec son id dans l'adresse.
        elem.innerHTML += `
            <a class="carte" href="artiste.html?id=${artiste.id}">
                <div class="initiale">${artiste.nom[0]}</div>
                <div class="carte-texte">
                    <p class="carte-titre">${artiste.nom}</p>
                    <p class="carte-info">${artiste.genre} · ${artiste.pays}</p>
                </div>
            </a>
        `;
    }
};


// Au chargement de la page : on demande la liste des artistes à l'API
appelerApi("action=getArtistes")
    .then(artistes => {
        cacherMessage();             // les données sont arrivées : on cache « Chargement… »
        afficherArtistes(artistes);
    })
    .catch(afficherErreur);          // en cas de problème : message d'erreur
