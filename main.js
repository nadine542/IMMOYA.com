/* =========================================================
   IMMOYA : script principal
   - menu mobile
   - affichage des cartes de biens (accueil, locations, ventes)
   Dépend de js/biens.js, à charger avant ce fichier.
   ========================================================= */

/* Biens affichés dans la section « mis en avant » de l'accueil */
const BIENS_MIS_EN_AVANT = ["LOC-001", "LOC-010", "VEN-001", "VEN-002"];

/* ----- 1. Utilitaires ----- */

/* Protège le texte affiché contre l'injection de balises HTML */
function echapper(texte) {
  return String(texte ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* Texte court pour les caractéristiques : "3 chambres", "1 salon", etc. Vide si la valeur est nulle */
function libelleCaracteristique(nombre, singulier, pluriel) {
  if (!nombre) return "";
  return `${nombre} ${nombre > 1 ? pluriel : singulier}`;
}

/* ----- 2. Création d'une carte de bien ----- */

function creerCarte(bien) {
  const estLocation = bien.type === "location";
  const suffixePrix = estLocation ? " / mois" : "";
  const estDisponible = bien.statut === "disponible";

  const badge = estDisponible
    ? `<span class="badge-statut badge-disponible">Disponible</span>`
    : `<span class="badge-statut badge-indisponible">Indisponible</span>`;

  const article = document.createElement("article");
  article.className = "bien-card";
  article.dataset.ref = bien.id;

  article.innerHTML = `
    <div class="bien-photo">
      <img src="${echapper(bien.photo)}" alt="${echapper(bien.nom)} à ${echapper(villeDuBien(bien))}" loading="lazy">
      ${badge}
    </div>

    <div class="bien-corps">
      <p class="bien-type">${echapper(bien.typeBien)}</p>
      <h3 class="bien-nom">${echapper(bien.nom)}</h3>
      <p class="bien-prix">${formaterPrix(bien.prix)}${suffixePrix}</p>
      <p class="bien-localisation">${echapper(bien.localisation)}</p>
      <p class="bien-description">${echapper(bien.description)}</p>

      <ul class="bien-caracteristiques">
        <li>${echapper(libelleCaracteristique(bien.chambres, "chambre", "chambres"))}</li>
        <li>${echapper(libelleCaracteristique(bien.salons, "salon", "salons"))}</li>
        <li>${echapper(libelleCaracteristique(bien.douches, "douche", "douches"))}</li>
      </ul>

      <div class="bien-actions">
        <a href="${echapper(lienDetails(bien))}" class="btn btn-outline bien-voir">Voir</a>
        <a href="${echapper(lienWhatsApp(bien))}" class="btn btn-whatsapp bien-discussion" target="_blank" rel="noopener">Discussion</a>
      </div>
    </div>
  `;

  /* Si la photo n'existe pas encore, on garde une zone grise au lieu d'une image cassée */
  const image = article.querySelector("img");
  image.addEventListener("error", () => {
    image.style.display = "none";
    article.querySelector(".bien-photo").classList.add("sans-photo");
  });

  return article;
}

/* Affiche une liste de biens dans un conteneur, vide le conteneur au préalable */
function afficherCartes(liste, conteneur) {
  if (!conteneur) return;
  conteneur.innerHTML = "";
  liste.forEach(bien => conteneur.appendChild(creerCarte(bien)));
}

/* Expose les fonctions utilisées par js/recherche.js */
window.IMMOYA = window.IMMOYA || {};
window.IMMOYA.afficherCartes = afficherCartes;
window.IMMOYA.creerCarte = creerCarte;

/* ----- 3. Menu mobile ----- */

function initialiserMenu() {
  const bouton = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu-principal");
  if (!bouton || !menu) return;

  bouton.addEventListener("click", () => {
    const ouvert = menu.classList.toggle("open");
    bouton.setAttribute("aria-expanded", String(ouvert));
    bouton.querySelector(".menu-toggle-label").textContent = ouvert ? "Fermer" : "Menu";
  });

  /* Ferme le menu quand on clique sur un lien (utile sur mobile) */
  menu.querySelectorAll("a").forEach(lien => {
    lien.addEventListener("click", () => {
      menu.classList.remove("open");
      bouton.setAttribute("aria-expanded", "false");
      bouton.querySelector(".menu-toggle-label").textContent = "Menu";
    });
  });
}

/* ----- 4. Accueil : biens mis en avant ----- */

function initialiserAccueil() {
  const conteneur = document.getElementById("biens-mis-en-avant");
  if (!conteneur) return;

  const biens = BIENS_MIS_EN_AVANT
    .map(ref => trouverBien(ref))
    .filter(bien => bien !== null);

  afficherCartes(biens, conteneur);
}

/* ----- 5. Initialisation ----- */

document.addEventListener("DOMContentLoaded", () => {
  initialiserMenu();
  initialiserAccueil();

  /* Sur les pages Locations et Ventes, c'est js/recherche.js qui affiche les biens,
     en appliquant les filtres dès le chargement. */
});
