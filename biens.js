/* =========================================================
   IMMOYA : données des biens et configuration commune
   Fichier unique à modifier pour :
   - le numéro WhatsApp et le téléphone de l'agence (section 12 du cahier des charges)
   - les 20 annonces de démonstration (à remplacer par les vraies données)
   Les prix sont en francs CFA (F).
   ========================================================= */

/* ----- 1. Configuration de l'agence ----- */
const IMMOYA_CONFIG = {
  nom: "IMMOYA",
  telephoneAffiche: "+229 01 42 08 55 10",
  whatsapp: "2290142085510",          // format international, sans + ni espaces
  pageDetails: "bien.html"            // page qui affiche un bien selon ?ref=
};

/* ----- 2. Données des biens ----- */
/*
  Champs :
  id            référence unique (LOC-001 à LOC-010, VEN-001 à VEN-010)
  type          "location" ou "vente"
  typeBien      Maison, Villa, Appartement, Chambre-salon, Entrée couchée, Immeuble ou Parcelle
  nom           nom affiché sur la carte
  prix          montant en F (mensuel pour une location)
  localisation  ville, quartier
  description   présentation courte ou détaillée
  chambres, salons, douches   nombres (0 si sans objet, ex. parcelle)
  cuisine       true ou false
  autres        texte libre (cour, parking, balcon, etc.)
  photo         chemin de la photo principale (à ajouter dans assets/images/)
  video         lien vers la vidéo externe ("" si aucune)
  videoIntegrable  true si l'hébergeur autorise l'intégration directe
  statut        "disponible" ou "indisponible"
*/
const BIENS = [

  /* ----- LOCATIONS ----- */
  {
    id: "LOC-001", type: "location", typeBien: "Maison",
    nom: "Maison de 3 chambres avec salon",
    prix: 150000,
    localisation: "Abomey-Calavi, Hévié",
    description: "Maison familiale calme, avec cour et stationnement.",
    chambres: 3, salons: 1, douches: 2, cuisine: true,
    autres: "Cour, parking",
    photo: "loc-001.jpg",
    video: "loc-001.mp4", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "LOC-002", type: "location", typeBien: "Appartement",
    nom: "Appartement de 2 chambres",
    prix: 200000,
    localisation: "Cotonou, Fidjrossè",
    description: "Appartement lumineux à proximité des commerces et des axes principaux.",
    chambres: 2, salons: 1, douches: 1, cuisine: true,
    autres: "Balcon",
    photo: "loc-002.jpg",
    video: "", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "LOC-003", type: "location", typeBien: "Villa",
    nom: "Villa avec jardin",
    prix: 350000,
    localisation: "Porto-Novo, Ouando",
    description: "Villa spacieuse avec jardin, idéale pour une famille nombreuse.",
    chambres: 4, salons: 2, douches: 3, cuisine: true,
    autres: "Jardin, parking, cour",
    photo: "loc-003.jpg",
    video: "loc-003.mp4", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "LOC-004", type: "location", typeBien: "Chambre-salon",
    nom: "Chambre-salon avec accès indépendant",
    prix: 75000,
    localisation: "Cotonou, Akpakpa",
    description: "Chambre-salon indépendante, pratique pour une personne seule ou un couple.",
    chambres: 1, salons: 1, douches: 1, cuisine: true,
    autres: "Accès indépendant",
    photo: "loc-004.jpg",
    video: "", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "LOC-005", type: "location", typeBien: "Entrée couchée",
    nom: "Entrée couchée meublée",
    prix: 45000,
    localisation: "Abomey-Calavi, Godomey",
    description: "Entrée couchée simple et propre, pour un premier logement.",
    chambres: 1, salons: 0, douches: 1, cuisine: false,
    autres: "Entrée indépendante",
    photo: "loc-005.jpg",
    video: "loc-005.mp4", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "LOC-006", type: "location", typeBien: "Appartement",
    nom: "Appartement de 3 chambres avec gardien",
    prix: 250000,
    localisation: "Cotonou, Cadjehoun",
    description: "Appartement familial dans un quartier résidentiel, avec gardiennage.",
    chambres: 3, salons: 1, douches: 2, cuisine: true,
    autres: "Balcon, gardien",
    photo: "loc-006.jpg",
    video: "", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "LOC-007", type: "location", typeBien: "Maison",
    nom: "Maison de 2 chambres avec cour",
    prix: 120000,
    localisation: "Ouidah, centre",
    description: "Maison simple avec une grande cour, au calme.",
    chambres: 2, salons: 1, douches: 1, cuisine: true,
    autres: "Cour",
    photo: "loc-007.jpg",
    video: "loc-007.mp4", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "LOC-008", type: "location", typeBien: "Villa",
    nom: "Grande villa avec garage",
    prix: 500000,
    localisation: "Abomey-Calavi, Akassato",
    description: "Grande villa avec jardin et garage, pour un usage familial ou professionnel.",
    chambres: 5, salons: 2, douches: 4, cuisine: true,
    autres: "Jardin, parking, garage",
    photo: "loc-008.jpg",
    video: "", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "LOC-009", type: "location", typeBien: "Chambre-salon",
    nom: "Chambre-salon en cour partagée",
    prix: 60000,
    localisation: "Porto-Novo, Tokpota",
    description: "Chambre-salon dans une cour familiale, idéale pour débuter.",
    chambres: 1, salons: 1, douches: 1, cuisine: true,
    autres: "Cour partagée",
    photo: "loc-009.jpg",
    video: "loc-009.mp4", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "LOC-010", type: "location", typeBien: "Appartement",
    nom: "Appartement de 2 chambres climatisé",
    prix: 180000,
    localisation: "Cotonou, Akpakpa",
    description: "Appartement équipé de la climatisation, proche des écoles et des marchés.",
    chambres: 2, salons: 1, douches: 2, cuisine: true,
    autres: "Climatisation",
    photo: "loc-010.jpg",
    video: "", videoIntegrable: false,
    statut: "disponible"
  },

  /* ----- VENTES ----- */
  {
    id: "VEN-001", type: "vente", typeBien: "Maison",
    nom: "Maison de 3 chambres à vendre",
    prix: 28000000,
    localisation: "Abomey-Calavi, Hévié",
    description: "Maison familiale avec cour et stationnement, dans un quartier calme.",
    chambres: 3, salons: 1, douches: 2, cuisine: true,
    autres: "Cour, parking",
    photo: "ven-001.jpg",
    video: "ven-001.mp4", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "VEN-002", type: "vente", typeBien: "Villa",
    nom: "Villa de standing avec jardin",
    prix: 85000000,
    localisation: "Cotonou, Fidjrossè",
    description: "Villa de standing avec jardin et garage, près de la plage.",
    chambres: 4, salons: 2, douches: 3, cuisine: true,
    autres: "Jardin, garage",
    photo: "ven-002.jpg",
    video: "", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "VEN-003", type: "vente", typeBien: "Appartement",
    nom: "Appartement de 2 chambres avec balcon",
    prix: 22000000,
    localisation: "Cotonou, Cadjehoun",
    description: "Appartement bien entretenu dans un immeuble récent.",
    chambres: 2, salons: 1, douches: 1, cuisine: true,
    autres: "Balcon",
    photo: "ven-003.jpg",
    video: "ven-003.mp4", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "VEN-004", type: "vente", typeBien: "Parcelle",
    nom: "Parcelle plate et accessible",
    prix: 6000000,
    localisation: "Ouidah, périphérie",
    description: "Terrain plat et accessible, idéal pour construire sa maison. Superficie à préciser.",
    chambres: 0, salons: 0, douches: 0, cuisine: false,
    autres: "Terrain plat",
    photo: "ven-004.jpg",
    video: "", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "VEN-005", type: "vente", typeBien: "Immeuble",
    nom: "Immeuble de rapport",
    prix: 190000000,
    localisation: "Cotonou, Akpakpa",
    description: "Immeuble de plusieurs niveaux, avec logements et espaces commerciaux.",
    chambres: 8, salons: 2, douches: 8, cuisine: true,
    autres: "4 niveaux, locaux commerciaux",
    photo: "ven-005.jpg",
    video: "ven-005.mp5", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "VEN-006", type: "vente", typeBien: "Maison",
    nom: "Maison de 3 chambres avec garage",
    prix: 32000000,
    localisation: "Porto-Novo, Ouando",
    description: "Maison spacieuse avec garage et cour, à proximité du centre-ville.",
    chambres: 3, salons: 1, douches: 2, cuisine: true,
    autres: "Cour, garage",
    photo: "ven-006.jpg",
    video: "", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "VEN-007", type: "vente", typeBien: "Appartement",
    nom: "Appartement de 3 chambres",
    prix: 26000000,
    localisation: "Abomey-Calavi, Godomey",
    description: "Grand appartement familial, dans une résidence sécurisée.",
    chambres: 3, salons: 1, douches: 2, cuisine: true,
    autres: "Résidence sécurisée",
    photo: "ven-007.jpg",
    video: "ven-007.mp7", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "VEN-008", type: "vente", typeBien: "Villa",
    nom: "Grande villa avec terrasse",
    prix: 120000000,
    localisation: "Abomey-Calavi, Godomey",
    description: "Grande villa avec terrasse et jardin, pour une famille ou un investissement.",
    chambres: 5, salons: 2, douches: 4, cuisine: true,
    autres: "Jardin, parking, terrasse",
    photo: "ven-008.jpg",
    video: "", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "VEN-009", type: "vente", typeBien: "Parcelle",
    nom: "Parcelle en zone résidentielle",
    prix: 9000000,
    localisation: "Abomey-Calavi, Akassato",
    description: "Parcelle en zone résidentielle, prête à être construite. Superficie à préciser.",
    chambres: 0, salons: 0, douches: 0, cuisine: false,
    autres: "Zone résidentielle",
    photo: "ven-009.jpg",
    video: "ven-009.mp4", videoIntegrable: false,
    statut: "disponible"
  },
  {
    id: "VEN-010", type: "vente", typeBien: "Maison",
    nom: "Maison de 2 chambres avec cour",
    prix: 18000000,
    localisation: "Ouidah, centre",
    description: "Maison simple avec une grande cour, idéale pour un premier achat.",
    chambres: 2, salons: 1, douches: 1, cuisine: true,
    autres: "Cour",
    photo: "ven-010.jpg",
    video: "", videoIntegrable: false,
    statut: "disponible"
  }
];

/* ----- 3. Fonctions utilitaires partagées ----- */

/* Retrouve un bien à partir de sa référence (ex. "LOC-001") */
function trouverBien(reference) {
  if (!reference) return null;
  const ref = String(reference).trim().toUpperCase();
  return BIENS.find(bien => bien.id === ref) || null;
}

/* Formate un montant : 150000 devient "150 000 F" */
function formaterPrix(montant) {
  return Number(montant).toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ") + " F";
}

/* Ville seule, utile pour remplir la liste déroulante des localisations */
function villeDuBien(bien) {
  return bien.localisation.split(",")[0].trim();
}

/* Message WhatsApp prérempli, personnalisé selon le bien (section 4.7) */
function messageWhatsApp(bien) {
  const objet = bien.type === "location"
    ? "sa disponibilité et les conditions de location"
    : "sa disponibilité et les conditions de vente";

  return `Bonjour, je suis intéressé(e) par le bien immobilier portant la référence ${bien.id}. ` +
         `J'aimerais obtenir davantage d'informations concernant ${objet}.`;
}

/* Lien WhatsApp complet, avec le message correctement encodé */
function lienWhatsApp(bien) {
  return `https://wa.me/${IMMOYA_CONFIG.whatsapp}?text=${encodeURIComponent(messageWhatsApp(bien))}`;
}

/* Lien vers la page de détails d'un bien */
function lienDetails(bien) {
  return `${IMMOYA_CONFIG.pageDetails}?ref=${encodeURIComponent(bien.id)}`;
}
