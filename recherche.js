/* =========================================================
   IMMOYA : recherche et filtres
   Utilisé sur les pages Locations et Ventes (section 5 du cahier des charges).
   Dépend de js/biens.js et js/main.js, à charger avant ce fichier.
   ========================================================= */

/* ----- 1. Utilitaires ----- */

/* Texte en minuscules, sans accents, pour une recherche tolérante (« fidjrosse » trouve « Fidjrossè ») */
function normaliser(texte) {
  return String(texte ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/* Transforme la valeur d'un champ numérique en nombre, ou null si le champ est vide */
function valeurNumerique(champ) {
  if (!champ || champ.value === "") return null;
  const nombre = Number(champ.value);
  return Number.isFinite(nombre) ? nombre : null;
}

/* ----- 2. Initialisation de la page ----- */

function initialiserRecherche() {
  /* Détermine la catégorie selon la page ouverte */
  const conteneur = document.getElementById("liste-locations")
    || document.getElementById("liste-ventes");
  if (!conteneur) return;

  const categorie = conteneur.id === "liste-locations" ? "location" : "vente";
  const biensDeCategorie = BIENS.filter(bien => bien.type === categorie);

  /* Éléments du formulaire */
  const formulaire = document.getElementById("form-recherche");
  const champTexte = document.getElementById("recherche-texte");
  const champType = document.getElementById("filtre-type");
  const champVille = document.getElementById("filtre-localisation");
  const champPrixMin = document.getElementById("filtre-prix-min");
  const champPrixMax = document.getElementById("filtre-prix-max");
  const champChambres = document.getElementById("filtre-chambres");
  const compteur = document.getElementById("compteur-resultats");
  const messageAucun = document.getElementById("aucun-resultat");

  /* Remplit la liste des villes à partir des biens de la catégorie (sans doublon, triées) */
  remplirVilles(champVille, biensDeCategorie);

  /* Recherche et affichage */
  function appliquerFiltres() {
    const texte = normaliser(champTexte?.value);
    const type = champType?.value || "";
    const ville = champVille?.value || "";
    const prixMin = valeurNumerique(champPrixMin);
    const prixMax = valeurNumerique(champPrixMax);
    const chambresMin = valeurNumerique(champChambres);

    const resultats = biensDeCategorie.filter(bien => {
      /* 5.1 Recherche : nom, type, localisation ou référence */
      if (texte) {
        const contenu = normaliser(
          `${bien.id} ${bien.nom} ${bien.typeBien} ${bien.localisation} ${bien.description}`
        );
        if (!contenu.includes(texte)) return false;
      }

      /* 5.2 Filtres, tous combinables */
      if (type && bien.typeBien !== type) return false;
      if (ville && villeDuBien(bien) !== ville) return false;
      if (prixMin !== null && bien.prix < prixMin) return false;
      if (prixMax !== null && bien.prix > prixMax) return false;
      if (chambresMin !== null && bien.chambres < chambresMin) return false;

      return true;
    });

    /* Affichage des cartes et des messages (5.3) */
    window.IMMOYA.afficherCartes(resultats, document.getElementById(conteneur.id));
    mettreAJourCompteur(compteur, resultats.length);

    if (messageAucun) {
      messageAucun.hidden = resultats.length > 0;
    }
  }

  /* Événements : la liste se met à jour dès qu'on modifie un critère */
  formulaire?.addEventListener("submit", event => {
    event.preventDefault();
    appliquerFiltres();
  });

  formulaire?.addEventListener("input", appliquerFiltres);
  formulaire?.addEventListener("change", appliquerFiltres);

  /* Le bouton « Réinitialiser » vide les champs, puis relance la recherche.
     Le navigateur vide les champs après l'événement reset, d'où le setTimeout. */
  formulaire?.addEventListener("reset", () => {
    setTimeout(appliquerFiltres, 0);
  });

  /* Affichage initial : tous les biens de la catégorie */
  appliquerFiltres();
}

/* Remplit la liste déroulante des villes */
function remplirVilles(select, biens) {
  if (!select) return;

  const villes = [...new Set(biens.map(villeDuBien))].sort((a, b) => a.localeCompare("fr"));

  villes.forEach(ville => {
    const option = document.createElement("option");
    option.value = ville;
    option.textContent = ville;
    select.appendChild(option);
  });
}

/* Affiche le nombre de biens trouvés, avec le bon accord */
function mettreAJourCompteur(element, nombre) {
  if (!element) return;

  if (nombre === 0) {
    element.textContent = "Aucun bien trouvé";
  } else if (nombre === 1) {
    element.textContent = "1 bien trouvé";
  } else {
    element.textContent = `${nombre} biens trouvés`;
  }
}

document.addEventListener("DOMContentLoaded", initialiserRecherche);
