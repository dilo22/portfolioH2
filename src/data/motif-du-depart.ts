/**
 * MOTIF DU DÉPART — série d'affiches bilingues (français · arabe tunisien).
 * Les visuels sont les exports du projet (src/assets/motif-du-depart/), dans l'ordre
 * des fichiers fournis ; chaque pièce garde ses proportions d'origine (carrée).
 * Les titres de section reprennent les noms de ces fichiers ; les phrases citées sont
 * celles des visuels. Aucun texte d'introduction n'a été fourni.
 * La couverture est la miniature Behance du projet.
 * Les pièces 13 à 16 ont été fournies directement par l'auteur (exports 2000 px).
 * À compléter, car trop lourds pour être récupérés (plus de 10 Mo) : 01 Motif du départ,
 * 06 Deux réalités, 07 Marché des diplômés, 08 Embauche, 09 Sandwich, 10 Liberté d'expression.
 */
export const meta = {
  url: "/laboratoire/graphisme/motif-du-depart/",
  titre: "MOTIF DU DÉPART",
  /** Question de la couverture, telle qu'elle est écrite. */
  accrocheAr: "علاش تحب تخرج؟",
  /** Traduction proposée de la question (à valider). */
  accrocheFr: "Pourquoi veux-tu partir ?",
  behanceUrl: "https://www.behance.net/gallery/260752471/MOTIF-DU-DEPART-",
  /** Ce que montrent les visuels. */
  supports: ["Série d’affiches carrées", "Bilingue : français et arabe tunisien"],
  seoTitre: "Motif du départ — Série d’affiches | Hedil HIBA",
  seoDescription:
    "Motif du départ : une série d’affiches bilingues, en français et en arabe tunisien, autour d’une question : « علاش تحب تخرج؟ ». Naissance, école, héritage social, administration, intérêt général, injustice ordinaire, une génération dispersée, le départ. Par Hedil HIBA.",
};

export type Piece = {
  n: string;
  titre: string;
  /** Titre arabe du visuel */
  ar: string;
  /** Fichier dans src/assets/motif-du-depart/ */
  image: string;
  alt: string;
};

export const couverture = {
  image: "01-couverture.jpg",
  alt: "Chemise cartonnée kraft, un portrait tramé en bleu attaché par un trombone. Titre en grandes capitales noires : « MOTIF DU DÉPART ». Un tampon rouge « EN ATTENTE · في الانتظار » et, en rouge, la question « علاش تحب تخرج؟ ».",
};

export const pieces: Piece[] = [
  { n: "02", titre: "Naissance", ar: "ما اخترتش وين نتولد", image: "02-naissance.jpg", alt: "Fond rouge. Deux bracelets de naissance blancs, l’un marqué « BIZERTE · بنزرت », l’autre « PARIS · باريس ». En haut : « ما اخترتش وين نتولد ». En bas : « La loterie de la naissance. Ma première frontière, je l’ai reçue à la naissance. » et sa version arabe. Pièce n° 02." },
  { n: "03", titre: "École", ar: "شنوّة يخدم بوك؟", image: "03-ecole.jpg", alt: "Feuille de cahier à grands carreaux sur fond rouge : « Il fait quoi, ton père ? · شنوّة يخدم بوك؟ ». Une fiche de renseignements remplie à la main, la ligne « Profession du père » entourée en rouge et sa réponse raturée. Un dessin d’enfant, « بابا » et « أنا » main dans la main. « À quoi va servir le métier de mon père ? » Pièce n° 03." },
  { n: "04", titre: "Héritage social", ar: "ولد شكون؟", image: "04-heritage-social.jpg", alt: "Fond bleu. Un fauteuil de direction gravé en haut d’un organigramme de silhouettes tramées ; à l’écart, une silhouette rouge reliée par un pointillé. « Le mérite héréditaire » et « ولد شكون؟ ». En bas : « Certains héritent d’un nom. D’autres héritent des portes qu’il ouvre. » et sa version arabe. Pièce n° 04." },
  { n: "05", titre: "Reviens demain", ar: "ارجع غدوة", image: "05-reviens-demain.jpg", alt: "Un hall administratif en gravure verte, un guichet grillagé, l’écriteau « Il manque un papier · ناقصك ورقة ». Un ticket d’attente « 127 » tamponné « ارجع غدوة ». Texte : « À force de me demander de revenir demain, j’ai commencé à penser à ne plus revenir. » et sa version arabe. Pièce n° 05." },
  { n: "11", titre: "Intérêt général", ar: "المصلحة العامّة", image: "11-interet-general.jpg", alt: "Une main rouge gravée manipule un tampon comme une marionnette, au-dessus d’un « Appel d’offres » marqué « document fictif ». « Intérêt public » : « public » est barré et remplacé par « privé ». « Quand l’argent est public, pourquoi les intérêts deviennent-ils parfois privés ? » et sa version arabe. Pièce n° 11." },
  { n: "12", titre: "Injustice ordinaire", ar: "دبّر راسك", image: "12-injustice-ordinaire.jpg", alt: "Fond rouge. Une carte de la Tunisie en papier froissé, déchirée en bandes portant des phrases manuscrites en bleu : « شوف شكون تعرف », « دبّر راسك », « هكّا تمشي البلاد », « ما تعقّدهاش » entouré de rouge, « اعمل كيف الناس ». À droite : « دبّر راسك », « L’injustice ordinaire. À force de dire que c’est comme ça, qu’avons-nous fini par accepter ? » Pièce n° 12." },
  { n: "13", titre: "Génération", ar: "وين مشينا الكلّ؟", image: "13-generation.jpg", alt: "Photographie tramée en bleu : un jeune homme, casquette à l’envers, écrit du code au tableau. « Une génération dispersée · وين مشينا الكلّ؟ ». Dessous, quatre groupes de silhouettes anonymes : « Partis · خرجوا », « En prison · في الحبس », « Morts · ماتوا », « Restés · قعدوا ». « Nous avions la même salle de classe. Pas le même avenir. » et sa version arabe. Mention : « Silhouettes anonymes : aucun destin n’est attribué à une personne réelle. » Pièce n° 13." },
  { n: "14", titre: "Prêt à partir", ar: "حاضر باش نخرج", image: "14-pret-a-partir.jpg", alt: "Sur un fond de mer bleue, le diplôme du baccalauréat tunisien de Hedil HIBA, section Sciences informatiques, session 2020, les données personnelles masquées de noir. La date, 16 août 2020, est entourée en rouge : « Déjà prêt à partir. » Un tampon rouge « Prêt à partir · حاضر باش نخرج ». « Dès que j’ai eu mon diplôme, je l’ai traduit. Je n’avais encore rien construit ici. Je préparais déjà mon départ. » et sa version arabe. Pièce n° 14." },
  { n: "15", titre: "Racines", ar: "هوني كانت عروقي", image: "15-racines.jpg", alt: "Deux photographies de scoutisme collées sur un papier kraft : un scout à genoux plante un arbre, des racines dessinées en bleu partent du plant ; trois scouts au pied d’un mât hissent le drapeau tunisien. « هوني كانت عروقي · Ici, j’avais mes racines ». « On m’a appris à planter des arbres pour en manger les fruits un jour. » « J’ai appris à hisser le drapeau de mon pays. On ne m’a pas dit que mon avenir était dans un autre pays. » et leurs versions arabes. Pièce n° 15." },
  { n: "16", titre: "Je veux vivre", ar: "نحب نعيش", image: "16-je-veux-vivre.jpg", alt: "Dossier n° 127, sur papier kraft. Une fiche : « Motif du départ : · سبب الخروج : », la réponse écrite en grand, en bleu : « نحب نعيش », « Je veux vivre. », et une signature. Dessous : « Je ne voulais pas quitter mon pays. Mais mieux vaut le manque que la douleur. » et sa version arabe. Pièce n° 16." },
];
