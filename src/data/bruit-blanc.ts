/**
 * BRUIT BLANC — étude de cas.
 * Les visuels sont les exports 1920 × 1080 du projet (src/assets/bruit-blanc/),
 * dans l'ordre des fichiers fournis. Les titres de section reprennent les noms
 * de ces fichiers ; les textes alternatifs décrivent ce que montre chaque composition.
 * Lien Behance fourni par Hedil.
 * Sections 03 « Juste une seconde » et 12 « Le vortex » : GIF trop lourds pour
 * être récupérés (12,6 Mo et 43,7 Mo), à ajouter quand une version légère existera.
 */
export const meta = {
  url: "/laboratoire/graphisme/bruit-blanc/",
  titre: "BRUIT BLANC",
  /** Phrase tirée des visuels du projet (affichage urbain). */
  accroche: "Qui écoute encore ?",
  /** Supports présents dans le projet, d'après les visuels. */
  supports: ["Identité typographique", "Affiches", "Affichage urbain", "Dépliant", "Proposition d’installation immersive"],
  behanceUrl: "https://www.behance.net/gallery/260607813/BRUIT-BLANC",
  seoTitre: "Bruit blanc — Identité et campagne graphique | Hedil HIBA",
  seoDescription:
    "Bruit blanc : notifications, alertes et mises à jour couvrent la conversation. Identité typographique, affiches, affichage urbain, dépliant et proposition d’installation, par Hedil HIBA.",
};

export type Section = {
  n: string;
  titre: string;
  /** Fichier dans src/assets/bruit-blanc/ */
  image: string;
  alt: string;
  /** Vidéo facultative dans public/bruit-blanc/ (MP4 muet, en boucle) */
  video?: string;
};

export const sections: Section[] = [
  { n: "01", titre: "Couverture", image: "01-couverture.jpg", alt: "Sur un fond rouge, le titre BRUIT BLANC en capitales noires massives. Une bande de papier déchiré sort de la bouche d’une jeune femme en noir et blanc, de profil, et barre le titre : « notifications · réseaux · nouveau message · alerte · mise à jour · rappel · actualités · urgent »." },
  { n: "02", titre: "La conversation", image: "02-la-conversation.jpg", alt: "Photographie en noir et blanc à la terrasse d’un café : une jeune femme, une tasse entre les mains, parle à quelqu’un vu de dos qui regarde son téléphone. Un fil rouge horizontal traverse l’image jusqu’à sa bouche. Sous-titre : « Tu sais ce qui m’est arrivé ? »." },
  { n: "04", titre: "Tu m’écoutes ?", image: "04-tu-m-ecoutes.jpg", alt: "Sur un papier noir froissé, la question « Tu m’écoutes ? » en grandes lettres crème. Une onde sonore rouge, forte à gauche, s’éteint en une ligne plate." },
  { n: "05", titre: "Identité typographique", image: "05-identite-typographique.jpg", video: "identite-typographique.mp4", alt: "Le logotype BRUIT BLANC en capitales noires sur papier crème, avec des repères d’impression et une gamme de gris, de rouge et de noir. Animé : une onde rouge traverse le mot et le brouille, puis il redevient net." },
  { n: "06", titre: "L’oreille saturée", image: "06-l-oreille-saturee.jpg", alt: "Image coupée en deux par un bord déchiré : à gauche, une oreille en noir et blanc porte un écouteur rouge ; à droite, sur fond rouge, son fil s’emmêle en une pelote énorme." },
  { n: "07", titre: "Triptyque", image: "07-triptyque.jpg", alt: "Trois affiches sur fond noir : « Tout voir » avec un œil en trame, « Tout dire » avec une bouche ouverte sur fond rouge, « Qui écoute ? » avec une oreille. Un fil rouge relie l’œil, la bouche et l’oreille. Signature BRUIT BLANC." },
  { n: "08", titre: "Affichage urbain", image: "08-affichage-urbain.jpg", alt: "Rue en noir et blanc couverte de graffitis. Sur un rideau de fer, une grande affiche rouge : « Qui écoute encore ? ». Des passants, les yeux sur leur téléphone, passent sans la regarder." },
  { n: "09", titre: "Le labyrinthe", image: "09-le-labyrinthe.jpg", alt: "Vue plongeante sur un labyrinthe dont les murs sont des bandes de notifications : alerte, rappel, message, en direct, nouvelle publication. Au centre, seule, une petite silhouette au haut rouge." },
  { n: "10", titre: "Le journal impossible", image: "10-le-journal-impossible.jpg", alt: "Un dépliant en accordéon posé sur fond rouge. Il s’ouvre sur BRUIT BLANC et un œil en trame, puis les mots urgent, rappel, alerte, notification se superposent jusqu’à devenir illisibles." },
  { n: "11", titre: "La disparition", image: "11-la-disparition.jpg", alt: "Trois images d’un carrousel : la même jeune femme au café, d’abord avec une notification, puis couverte de plusieurs, enfin entièrement cachée sous une pile de notifications. Trois points de pagination dessous." },
  { n: "13", titre: "Couper le bruit", image: "13-couper-le-bruit.jpg", alt: "Un ordinateur portable sur fond rouge. À l’écran, un tourbillon de papiers déchirés (notification, urgent, rappel, en direct) et au centre, sur un cartouche rouge : « Couper le bruit »." },
  { n: "14", titre: "L’espace d’écoute", image: "14-l-espace-d-ecoute.jpg", alt: "Proposition d’installation immersive : dans un grand hall aux fenêtres cintrées, de hautes bannières de papier bordées de rouge portent les mots du bruit. Au centre, deux personnes assises face à face à une petite table blanche se parlent." },
  { n: "15", titre: "Le retour", image: "15-le-retour.jpg", alt: "La terrasse du café en noir et blanc : la jeune femme sourit à la personne en face d’elle. Le téléphone est posé sur la table." },
  { n: "16", titre: "Pardon, tu disais ?", image: "16-pardon-tu-disais.jpg", alt: "Sur papier crème, la phrase « Pardon, tu disais ? » en capitales noires. Une flèche rouge tracée au pinceau forme une boucle dans le coin. Signature BRUIT BLANC." },
];
