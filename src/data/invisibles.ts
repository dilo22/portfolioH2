/**
 * INVISIBLES — étude de cas.
 * Les visuels sont les exports du projet (src/assets/invisibles/), dans l'ordre
 * des fichiers fournis ; chaque composition garde ses proportions d'origine.
 * Les titres de section reprennent les noms de ces fichiers ; les phrases citées
 * sont celles des visuels. Aucun texte d'introduction n'a été fourni.
 * Manquent, car trop lourds pour être récupérés : 01 Couverture (GIF 16 Mo),
 * 14A Installation (GIF 24 Mo), 15 Film de campagne (GIF 24 Mo).
 */
export const meta = {
  url: "/laboratoire/graphisme/invisibles/",
  titre: "INVISIBLES",
  /** Sous-titre du journal du projet (visuel 13). */
  sousTitre: "Le journal de ceux qu’on ne regarde pas",
  /** Phrase du visuel 06. */
  accroche: "On reconnaît rarement leurs visages. On dépend quotidiennement de leurs gestes.",
  /** Supports présents dans le projet, d'après les visuels. */
  behanceUrl: "https://www.behance.net/gallery/260641701/INVISIBLES",
  supports: ["Identité visuelle", "Affiches A2", "Affichage urbain", "Journal", "Proposition d’installation immersive"],
  seoTitre: "Invisibles — Identité et campagne graphique | Hedil HIBA",
  seoDescription:
    "Invisibles, le journal de ceux qu’on ne regarde pas : une campagne sur les métiers dont on dépend sans les voir. Identité visuelle, affiches, affichage urbain, journal et proposition d’installation, par Hedil HIBA.",
};

export type Section = {
  n: string;
  titre: string;
  /** Fichier dans src/assets/invisibles/ */
  image: string;
  alt: string;
  /** Vidéo facultative dans public/invisibles/ (MP4 muet, en boucle) */
  video?: string;
};

export const sections: Section[] = [
  { n: "02", titre: "Avant vous", image: "02-avant-vous.jpg", alt: "Quai de gare désert la nuit, sous un auvent éclairé, une horloge au centre et des bancs vides. Texte : « Quand vous commencez votre journée, certains terminent déjà la leur. »" },
  { n: "03", titre: "Aéroport", image: "03-aeroport.jpg", alt: "Dans un hall d’aéroport, une agente d’entretien vue de dos passe la serpillière entre les poteaux de file d’attente, un chariot jaune et rouge devant elle. Texte : « Des milliers de départs. Un travail qui reste au sol. »" },
  { n: "04", titre: "Suivi de la commande", image: "04-suivi-commande.jpg", video: "suivi-commande.mp4", alt: "Un livreur vu de dos, assis sur un banc à côté de son vélo. À droite, un suivi de commande s’affiche ligne après ligne : commande confirmée, préparation en cours, en chemin, commande livrée. Puis : « Et lui, comment va-t-il ? »" },
  { n: "05A", titre: "Logo en mouvement", image: "05a-logo-animation.jpg", video: "logo-animation.mp4", alt: "Le mot INVISIBLES en capitales claires sur fond noir. Animé : un ruban réfléchissant passe sur les premières lettres et efface « IN » ; il reste VISIBLES." },
  { n: "05B", titre: "Charte graphique", image: "05b-charte-graphique.jpg", alt: "Charte graphique : le ruban réfléchissant, « toujours horizontal, comme sur un gilet » ; la palette (jaune signalétique, noir charbon, blanc industriel, gris métallique, argent réfléchissant) ; les typographies Barlow Condensed, IBM Plex Sans et IBM Plex Mono ; huit pictogrammes noirs sur carrés jaunes : entretien, manutention, livraison, sécurité, collecte, aéroport, plonge, nuit." },
  { n: "06", titre: "Les mains", image: "06-les-mains.jpg", alt: "Mosaïque de quatre photographies de mains au travail : cuisine, mécanique, artisanat, manutention. Au centre : « On reconnaît rarement leurs visages. On dépend quotidiennement de leurs gestes. »" },
  { n: "07", titre: "Après la fermeture", image: "07-apres-fermeture.jpg", alt: "Image au format cinéma : un plongeur range la vaisselle près d’un lave-vaisselle industriel. Sous-titre : « Votre soirée est terminée. La sienne continue. »" },
  { n: "08", titre: "Travail de nuit", image: "08-travail-de-nuit.jpg", alt: "Un agent de sécurité vu de dos, en gilet jaune, dans une allée de marché de Noël la nuit. Texte : « Pendant que la ville dort, quelqu’un reste éveillé. » En bas, une frise horaire de 12 h à 12 h où le ruban couvre la nuit, avec la mention « Planning type, sans lien avec la personne photographiée »." },
  { n: "09", titre: "Inventaire", image: "09-inventaire.jpg", alt: "Inventaire de huit objets de travail photographiés et référencés : gants, chaussures de sécurité, balai, clés, chariot, gilet réfléchissant, casque, thermos. Chaque fiche porte « Utilisé par » suivi d’un ruban vide. En bas : « Nous savons nommer chacun de ces objets. Connaissons-nous le prénom de ceux qui les utilisent ? »" },
  { n: "10", titre: "Travail invisible", image: "10-travail-invisible.jpg", alt: "Un vaste entrepôt vide au sol gris impeccable, poteaux jaunes, lumière froide. Texte : « Plus son travail est réussi, moins vous le remarquez. »" },
  { n: "11", titre: "Visages", image: "11-visages.jpg", alt: "Trois portraits de travailleurs face à l’objectif : un horloger, une loupe sur le bonnet ; un homme âgé au turban à carreaux ; un homme au bandeau blanc. Dessous : « Vous venez de regarder trois visages. Combien de personnes croisez-vous chaque jour sans les regarder ? »" },
  { n: "12", titre: "Affiches", image: "12-affiches.jpg", alt: "Trois affiches A2 noires traversées par le ruban argenté : « Vous remarquez la saleté. Rarement celui qui l’enlève. », « Vous connaissez l’heure de son arrivée. Connaissez-vous son prénom ? », « Vous ne le voyez pas. Vous verriez son absence. » Dessous, les mêmes affiches en situation dans des abribus et sur un mobilier urbain." },
  { n: "13", titre: "Journal", image: "13-journal.jpg", alt: "Le journal INVISIBLES, « le journal de ceux qu’on ne regarde pas », numéro zéro : en couverture, une agente d’entretien en contre-jour ; au dos, « Demain, commencez par lui dire bonjour. » En dessous, la double page « Le sol avant vous » avec des agents d’entretien dans une gare routière, un palais et une gare." },
  { n: "14B", titre: "Principe de l’installation", image: "14b-principe.jpg", alt: "Proposition d’installation immersive, le principe : avec une lumière d’ambiance, le film rétroréfléchissant renvoie la lumière vers le plafonnier ; avec une lampe à hauteur du regard, il la renvoie vers celui qui regarde. À droite, des rouleaux de film rétroréfléchissant photographiés au flash. Texte : « Portrait sérigraphié en noir sur film rétroréfléchissant. Le film ne renvoie la lumière que vers celui qui l’éclaire. »" },
  { n: "16", titre: "Conclusion", image: "16-conclusion.jpg", alt: "Portrait d’un agent en uniforme et casquette, assis devant un mur bleu. Texte : « La prochaine fois que vous croiserez son chemin… Commencez par lui dire bonjour. » Signature VISIBLES." },
];
