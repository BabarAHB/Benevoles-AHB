// Adresse du formulaire en ligne (Google Form, Tally, etc.)
export const URL_FORMULAIRE = "https://docs.google.com/forms/d/e/1FAIpQLScRGX5w-XSwBouNmFQMTXovCanADFZ_ZUgqZ1YFyMCDdU_ZhQ/viewform?usp=publish-editor";

// Numéros d'urgence affichés sur chaque page pour un accès immédiat
export const urgences = [
  {
    id: "urgence-18",
    label: "Pompiers / Secours",
    telephone: "18",
    appel: "18",
  },
  {
    id: "urgence-15",
    label: "SAMU",
    telephone: "15",
    appel: "15",
  },
];

// Liste des fiches mémo PDF : chaque objet décrit une fiche et sa catégorie
export const fiches = [
  {
    id: "buvette",
    titre: "Buvette",
    categorie: "Buvette",
    resume: "Ouverture, caisse, hygiène et fermeture.",
    fichier: "/fiches/buvette.pdf",
  },
  {
    id: "table-marque",
    titre: "Table de marque",
    categorie: "Matchs",
    resume: "Préparation, e-Marque et déroulé du match.",
    fichier: "/fiches/table-marque.pdf",
  },
  {
    id: "responsable-salle",
    titre: "Responsable de salle",
    categorie: "Gymnase",
    resume: "Accueillir les équipes, veiller sur le bon déroulement.",
    // Pense à remplacer par le vrai chemin du PDF quand il est dans public/fiches/
    fichier: "/fiches/table-marque.pdf",
  },
];

// Liste complète des contacts référents pour la page /contacts
export const contacts = [
  {
    id: "president",
    role: "Président",
    nom: "Gaël BUAILLON",
    telephone: "06 XX XX XX XX",
    appel: "",
  },
  {
    id: "salarie-1",
    role: "Salarié",
    nom: "Jérémy GILET",
    telephone: "06 XX XX XX XX",
    appel: "",
    photo: "/contacts/JeremGilet.png",
  },
  {
    id: "salarie-2",
    role: "Salarié",
    nom: "Jimmy TREMBLAY",
    telephone: "06 XX XX XX XX",
    appel: "",
    photo: "/contacts/Jimmy.png",
  },
  {
    id: "salarie-3",
    role: "Salarié",
    nom: "Téo Thébaud-Parra",
    telephone: "06 XX XX XX XX",
    appel: "",
    photo: "/contacts/Téo.jpg",
  },
  {
    id: "gardien",
    role: "Gardien",
    nom: "Marie d'Ancenis",
    telephone: "06 XX XX XX XX",
    appel: "0698765432",
    photo: "/contacts/LogoAncenis.png",
  },
];
// Infos pratiques du gymnase : repères terrain récurrents pour les bénévoles
export const infosGymnase = [
  {
    id: "buvette-materiel",
    titre: "Matériel buvette & nettoyage",
    categorie: "Buvette",
    detail: "Sacs poubelle, produits d'entretien et torchons rangés dans le bureau AHB.",
  },
  {
    id: "securite-secours",
    titre: "Défibrillateur & trousse de secours",
    categorie: "Sécurité",
    detail: "Trousse de secours dans le bureau AHB / buvette ; défibrillateur indiqué dans le hall d'entrée.",
  },
  {
    id: "rangement-fin",
    titre: "Rangement fin de match / tournoi",
    categorie: "Gymnase",
    detail: "Ramasser les bouteilles/déchets sur les bancs et tribunes, ranger le matériel et éteindre les lumières selon consignes.",
  },
];
// Bandeau d'information ou d'alerte ponctuelle (affiché uniquement si "actif" est true et "message" n'est pas vide)
// Pour le masquer après le week-end, passe "actif: false" ou vide "message: """
export const infoWeekEnd = {
  actif: true,
  niveau: "info", // "info" (bleu) ou "alerte" (ambre / attention)
  titre: "Info du week-end",
  message:
    "Tournoi jeunes : ouverture de la buvette à 8h30 et vestiaire 2 réservé aux équipes visiteuses.",
};
// 1. Bienvenue & premiers pas des nouveaux bénévoles
export const premiersPasBenevole = {
  titre: "Nouveau bénévole ? Bienvenue !",
  accroche:
    "Pas besoin d'être expert dès le premier jour : on apprend ensemble, souvent en binôme, et chaque coup de main compte.",
  points: [
    "Tu peux venir sur un créneau court (1h ou 2h) ou ponctuellement sur un tournoi.",
    "En cas de doute, regarde les fiches mémo ou réfere toi a un salarié/joueur présent au gymnase.",
  ],
};

// 2. Rôles & missions type du week-end (résumé express en 30 secondes)
export const rolesWeekEnd = [
  {
    id: "role-salle",
    poste: "Responsable de salle",
    resume:
      "Acceuil les joueurs et attribut les vestiaires à l'arrivée de ceux-ci, il veille au bon déroulement du match et au respect des règles dans le gymnase.",
  },
  {
    id: "role-table",
    poste: "Table de marque (e-Marque / chrono)",
    resume:
      "Assure la feuille de match numérique, le chronomètre et le lien avec les arbitres et délégués.",
  },
  {
    id: "role-buvette",
    poste: "Buvette",
    resume:
      "Accueille joueurs, familles et visiteurs, gère les consommations, l'encaissement et la propreté du coin buvette.",
  },
  {
    id: "role-encadrement",
    poste: "Accompagnement / Vie d'équipe",
    resume:
      "Aide à l'organisation autour des jeunes équipes (vestiaires, goûters, repères d'avant/après-match).",
  },
];

// 3. Passation / relève de poste entre deux créneaux
export const passationPoste = {
  titre: "Passation / relève de poste",
  description:
    "Avant de quitter ton poste ou de passer le relais à l'équipe suivante, vérifie ces points essentiels :",
  etapes: [
    "Faire le point sur le stock buvette (boissons fraîches, monnaie, consommables) et la propreté.",
    "Signaler tout incident, matériel abîmé ou objet trouvé au responsable de salle, à un salarié présent sur place et passer l'information au bénévole suivant. ",
    "N'hésites pas à communiquer avec les autres bénévoles/joueurs/joueuses, sur l'existance de cette application ou à faire un retour via le google forms.",
  ],
};

// 4. Raccourcis externes : vie du club & liens utiles
export const liensUtilesClub = [
  {
    id: "lien-site",
    nom: "Site officiel du club",
    description: "Actualités, équipes et vie associative du club.",
    url: "https://ancenishandball.fr/",
    externe: true,
  },
  {
    id: "lien-planning",
    nom: "Planning & équipes (outil club)",
    description: "Consulter les convocations, matchs et disponibilités.",
    url: "https://example.com/planning",
    externe: true,
  },
  {
    id: "lien-ffhb",
    nom: "Documentation FFHandball",
    description: "Règles, procédures fédérales et ressources officielles.",
    url: "https://www.ffhandball.fr",
    externe: true,
  },
];

// 5. Remerciements & convivialité bénévoles
export const remerciementsBenevoles = {
  titre: "Merci pour votre énergie !",
  message:
    "Sans les bénévoles, pas de matchs, pas de tournois ni de convivialité au bord du terrain !",
};
export const identiteClub = {
  nom: "Ancenis Handball",
  sousTitre: "Espace bénévoles & repères gymnase",
  siteOfficiel: "https://ancenishandball.fr",
  logoUrl: "https://ancenishandball.fr/public/9414/upload/images/clubs/logo-ancenis-handball.jpg",
  couleurs: {
    primaire: "#0f294a", // Bleu marine pour boutons / onglets actifs
    accent: "#d92b3a", // Rouge / corail pour repères & urgences
    fondPage: "#163a6b", // Bleu plus clair et lumineux pour l'arrière-plan
    jauneBandeaux: "#eab308", // Jaune doré pour les bandeaux haut et bas
  },
};
export const gymnasesClub = [
  {
    id: "gymnase-1",
    slug: "gymnase-1",
    nom: "Complexe Sportif du Pressoir Rouge",
    adresse: "320 Rue du Pressoir Rouge, 44150 Ancenis-Saint-Géréon",
    repereAcces: "Accès par le devant de la salle",
    clesEtMateriel:
      "Boîte à clés / Bureau du AHB ",
    defibrillateur: "Hall d'entrée principal.",
    consignesFin: [
      "Vérifier l'extinction des lumières.",
      "Vérifier la fermeture de toutes les portes.",
      "Sortir les poubelles et les jeter dans les bacs prévus à cet effet derrière la salle (porte rouge au fond du bar).La clé pour ouvrir ces bacs est située dans le bureau AHB.",
    ],
  },
  // Fais la même chose sous forme de liste [ ... ] pour tes 2 autres gymnases :
  {
    id: "gymnase-2",
    slug: "gymnase-2",
    nom: "Complexe sportif du Bois Jauni",
    adresse: "290 Rue des Jeux Olympiques, 44150 Ancenis-Saint-Géréon",
    repereAcces: "Entrée joueurs et bénévoles par le devant de la salle.",
    clesEtMateriel:
      "Chariot / coffre matériel dans la réserve près du terrain.",
    defibrillateur: "À l'accueil / près de la sortie principale.",
    consignesFin: [
      "Ranger le matériel dans la réserve.",
      "Sortir les poubelles si besoin.",
      "Signaler tout souci via l'onglet Retours.",
    ],
  },
  {
    id: "gymnase-3",
    slug: "gymnase-3",
    nom: "Complexe Sportif du Gotha ",
    adresse: "56 Rue des Maîtres, 44150 Ancenis-Saint-Géréon",
    repereAcces:
      "Entrée de la salle sur le côté droit du gymnase depuis le parking. Descendre le petit escalier.",
    clesEtMateriel: "Matériel de match dans le sac/coffre dédié au créneau. Clé",
    defibrillateur: "Couloir d'entrée à proximité du panneau d'affichage.",
    consignesFin: [
      "Vérifier la propreté des vestiaires.",
      "Vérifier qu'aucun effet personnel n'est oublié.",
      "Fermer et restituer les clés selon la consigne du créneau.",
    ],
  },
];
// Trombinoscope : visages familiers du club pour aider les nouveaux bénévoles à se repérer
// Place les photos dans "public/contacts/..." (ex. : "/contacts/lucas-moreau.jpg")
export const trombinoscope = [
  {
    id: "trombi-1",
    prenomNom: "Teva MATHOI",
    role: "Bénévole et joueur SM",
    photo: "",
  },
  {
    id: "trombi-2",
    prenomNom: "Maxime DEFLIN",
    role: "Bénévole et joueur SM",
    photo: "",
  },
  {
    id: "trombi-3",
    prenomNom: "Hugo GIRARD",
    role: "Bénévole et joueur SM",
    photo: "",
  },
   {
    id: "trombi-4",
    prenomNom: "Léo CAGET",
    role: "Bénévole et joueur SM",
    photo: "",
  },
   {
    id: "trombi-5",
    prenomNom: "Alex LETORT",
    role: "Bénévole et joueur SM",
    photo: "",
  },
     {
    id: "trombi-5",
    prenomNom: "Dimitri LASFAR",
    role: "Bénévole et joueur SM",
    photo: "",
  },
];