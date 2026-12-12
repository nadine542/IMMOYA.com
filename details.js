/* =========================================================
   IMMOYA : page de détails d'un bien (bien.html)
   Lit la référence dans l'adresse (bien.html?ref=LOC-001)
   et remplit la fiche à partir de js/biens.js.
   Dépend de js/biens.js, à charger avant ce fichier.
   ========================================================= */

/* Affiche un texte, ou un tiret si la valeur est vide ou nulle */
function texteOuTiret(valeur) {
  return valeur === undefined || valeur === null || valeur === "" ? "—" : String(valeur);
}

/* Lit la référence dans l'adresse de la page */
function lireReferenceDansUrl() {
  const parametres = new URLSearchParams(window.location.search);
  return parametres.get("ref");
}

/* Affiche la page « bien introuvable » et masque la fiche */
function afficherIntrouvable() {
  const introuvable = document.getElementById("bien-introuvable");
  const fiche = document.getElementById("fiche-bien");
  const filReference = document.getElementById("fil-reference");

  if (introuvable) introuvable.hidden = false;
  if (fiche) fiche.hidden = true;
  if (filReference) filReference.textContent = "Introuvable";

  document.title = "IMMOYA | Bien introuvable";
}

/* Remplit la fiche avec les données du bien */
function afficherBien(bien) {
  const estLocation = bien.type === "location";
  const pageRetour = estLocation ? "locations.html" : "ventes.html";
  const libelleRetour = estLocation ? "Locations" : "Ventes";
  const suffixePrix = estLocation ? " / mois" : "";

  /* Titre de l'onglet et fil d'Ariane */
  document.title = `IMMOYA | ${bien.nom}`;
  document.getElementById("fil-reference").textContent = bien.id;

  const lienRetour = document.getElementById("lien-retour");
  lienRetour.href = pageRetour;
  lienRetour.textContent = libelleRetour;

  /* Bouton de retour en bas de page */
  const boutonRetour = document.getElementById("bouton-retour");
  boutonRetour.href = pageRetour;
  boutonRetour.textContent = `Retour aux ${libelleRetour.toLowerCase()}`;

  /* Photo principale */
  const photo = document.getElementById("bien-photo");
  photo.src = bien.photo;
  photo.alt = `${bien.nom} à ${villeDuBien(bien)}`;
  photo.addEventListener("error", () => {
    photo.style.display = "none";
    photo.parentElement.classList.add("sans-photo");
  });

  /* Badge de statut */
  const statut = document.getElementById("bien-statut");
  const estDisponible = bien.statut === "disponible";
  statut.textContent = estDisponible ? "Disponible" : "Indisponible";
  statut.className = `badge-statut ${estDisponible ? "badge-disponible" : "badge-indisponible"}`;

  /* En-tête */
  document.getElementById("bien-type").textContent = bien.typeBien;
  document.getElementById("bien-nom").textContent = bien.nom;
  document.getElementById("bien-prix").textContent = formaterPrix(bien.prix) + suffixePrix;
  document.getElementById("bien-localisation").textContent = bien.localisation;
  document.getElementById("bien-reference").textContent = bien.id;

  /* Description */
  document.getElementById("bien-description").textContent = bien.description;

  /* Caractéristiques (section 4.4) */
  document.getElementById("bien-chambres").textContent = texteOuTiret(bien.chambres);
  document.getElementById("bien-salons").textContent = texteOuTiret(bien.salons);
  document.getElementById("bien-douches").textContent = texteOuTiret(bien.douches);
  document.getElementById("bien-cuisine").textContent = bien.cuisine ? "Oui" : "Non";
  document.getElementById("bien-autres").textContent = texteOuTiret(bien.autres);

  /* Vidéo : fichier du projet, vidéo intégrée ou simple lien externe */
  afficherVideo(bien);

  /* Bouton WhatsApp avec le message prérempli */
  document.getElementById("bien-discussion").href = lienWhatsApp(bien);
}

/* Gère la section vidéo selon les données du bien */
function afficherVideo(bien) {
  const sectionVideo = document.getElementById("titre-video").closest("section");
  const wrapper = document.getElementById("video-integree");
  const lecteur = document.getElementById("bien-video");
  const iframe = document.getElementById("bien-video-iframe");
  const lienVideo = document.getElementById("bien-video-lien");
  const paragrapheLien = document.getElementById("video-lien");

  /* Pas de vidéo : on masque la section */
  if (!bien.video) {
    sectionVideo.hidden = true;
    return;
  }
  sectionVideo.hidden = false;

  /* Fichier MP4 du projet : lecteur intégré */
  if (bien.video.toLowerCase().endsWith(".mp4")) {
    iframe.hidden = true;
    iframe.src = "";
    lecteur.hidden = false;
    lecteur.src = bien.video;
    wrapper.hidden = false;
    paragrapheLien.hidden = true;

    /* Si le fichier est introuvable, on propose le lien à la place */
    lecteur.addEventListener("error", () => {
      wrapper.hidden = true;
      lienVideo.href = bien.video;
      paragrapheLien.hidden = false;
    }, { once: true });
    return;
  }

  /* Vidéo intégrée (YouTube, Vimeo...) */
  if (bien.videoIntegrable) {
    lecteur.hidden = true;
    lecteur.removeAttribute("src");
    iframe.hidden = false;
    iframe.src = bien.video;
    wrapper.hidden = false;
    paragrapheLien.hidden = true;
    return;
  }

  /* Simple lien externe */
  wrapper.hidden = true;
  lienVideo.href = bien.video;
  paragrapheLien.hidden = false;
}

/* ----- Initialisation ----- */

document.addEventListener("DOMContentLoaded", () => {
  const reference = lireReferenceDansUrl();
  const bien = trouverBien(reference);

  if (!bien) {
    afficherIntrouvable();
    return;
  }

  afficherBien(bien);
});
