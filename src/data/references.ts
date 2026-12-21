/**
 * Les références cachées du site.
 *
 * Chaque note distingue sa nature :
 *   "citation"       — phrase authentique, citée avec sa source ;
 *   "reformulation"  — idée d'un auteur, reformulée par moi ;
 *   "fait"           — fait historique ou scientifique vérifiable ;
 *   "personnel"      — phrase ou interprétation personnelle.
 * Aucune citation n'est inventée. Les traductions usuelles sont signalées comme telles.
 */
export type Nature = "citation" | "reformulation" | "fait" | "personnel";
export type Reference = {
  id: string;
  n: number;
  auteur: string;
  concept: string;
  nature: Nature;
  explication: string;
  source: string;
  url?: string;
  ou: string; // où la référence apparaît sur le site
  pourquoi: string; // pourquoi elle est là
};

const refs: Omit<Reference, "n">[] = [
  {
    id: "h2",
    auteur: "Hedil HIBA",
    concept: "H², deux H et deux profils",
    nature: "personnel",
    explication: "Hedil est mon prénom, HIBA mon nom de famille. Le H est leur initiale commune. Entre les deux profils du logo apparaît un vase.",
    source: "Logo H², conception personnelle.",
    ou: "Partout : les falaises de l'accueil sont les fûts du logo, le pont est sa liaison.",
    pourquoi: "J’ai tracé le sentier de l’accueil sur les courbes de mon monogramme.",
  },
  {
    id: "dijkstra",
    auteur: "Edsger W. Dijkstra",
    concept: "Le plus court chemin dans un graphe",
    nature: "fait",
    explication: "Algorithme qui calcule, dans un graphe aux arêtes de poids positifs, le chemin de coût minimal entre un sommet et tous les autres, en fixant les sommets un à un par distance croissante.",
    source: "E. W. Dijkstra, « A note on two problems in connexion with graphs », Numerische Mathematik, vol. 1, 1959, p. 269-271.",
    ou: "Accueil, séquence « Le plus court chemin » ; laboratoire, « Trouver le plus court chemin ».",
    pourquoi: "C'est un vrai calcul, pas une animation : le fil vermillon emprunte le chemin que l'algorithme trouve entre mes projets.",
  },
  {
    id: "euler",
    auteur: "Leonhard Euler",
    concept: "Les ponts de Königsberg et la formule V − E + F = 2",
    nature: "fait",
    explication: "En 1736, Euler montre qu'on ne peut pas traverser les sept ponts de Königsberg une seule fois chacun : c'est l'acte de naissance de la théorie des graphes. Sa formule des polyèdres, V − E + F = 2, vaut aussi pour tout graphe planaire connexe.",
    source: "L. Euler, « Solutio problematis ad geometriam situs pertinentis », Commentarii academiae scientiarum Petropolitanae, t. 8, 1741 (présenté en 1736) ; « Elementa doctrinae solidorum », Novi Commentarii, t. 4, 1758.",
    ou: "Accueil : le pont du paysage, sous lequel pendent les onze projets reliés par leurs points communs.",
    pourquoi: "La théorie des graphes commence par un pont. Le paysage de l'accueil aussi.",
  },
  {
    id: "shannon",
    auteur: "Claude E. Shannon",
    concept: "Entropie de l'information : H = − Σ pᵢ log₂ pᵢ",
    nature: "fait",
    explication: "Shannon mesure la quantité d'information d'une source par une grandeur qu'il note H, en référence explicite au théorème H de Boltzmann en mécanique statistique.",
    source: "C. E. Shannon, « A Mathematical Theory of Communication », Bell System Technical Journal, vol. 27, 1948, p. 379-423 et 623-656.",
    ou: "Accueil, en marge de la séquence informatique.",
    pourquoi: "La mesure de l'information s'appelle H. Je n'y suis pour rien, mais je n'allais pas laisser passer ça.",
  },
  {
    id: "hall",
    auteur: "Edward T. Hall",
    concept: "La proxémie",
    nature: "reformulation",
    explication: "Hall décrit quatre distances interpersonnelles — intime, personnelle, sociale, publique — dont les limites varient selon les cultures. Ses repères pour les Américains du Nord : jusqu'à 45 cm environ, de 45 cm à 1,20 m, de 1,20 m à 3,60 m, au-delà.",
    source: "E. T. Hall, The Hidden Dimension, Doubleday, 1966 ; trad. fr. La Dimension cachée, Seuil, 1971.",
    ou: "Accueil, séquence « Entre les lignes ».",
    pourquoi: "La distance entre les deux profils du logo devient une variable : chaque distance correspond à une manière de communiquer que j'ai pratiquée.",
  },
  {
    id: "birdwhistell",
    auteur: "Ray L. Birdwhistell",
    concept: "La kinésique",
    nature: "reformulation",
    explication: "Étude de la communication par les mouvements du corps : gestes, postures, mimiques, considérés comme un système appris, à l'image du langage.",
    source: "R. L. Birdwhistell, Introduction to Kinesics, University of Louisville, 1952 ; Kinesics and Context, University of Pennsylvania Press, 1970.",
    ou: "Accueil, note de marge de la séquence communication.",
    pourquoi: "Le théâtre m'a appris que le corps parle avant la voix.",
  },
  {
    id: "jakobson",
    auteur: "Roman Jakobson",
    concept: "Les six fonctions du langage",
    nature: "reformulation",
    explication: "Tout message mobilise six fonctions, chacune centrée sur un facteur de la communication : expressive (le destinateur), conative (le destinataire), référentielle (le contexte), phatique (le contact), métalinguistique (le code), poétique (le message lui-même).",
    source: "R. Jakobson, « Closing Statement: Linguistics and Poetics », dans T. A. Sebeok (dir.), Style in Language, MIT Press, 1960 ; trad. fr. dans Essais de linguistique générale, Minuit, 1963.",
    ou: "Accueil, séquence communication.",
    pourquoi: "La fonction phatique — vérifier que le contact passe — est celle que l'animateur pratique toute la journée.",
  },
  {
    id: "goffman",
    auteur: "Erving Goffman",
    concept: "La scène et les coulisses",
    nature: "reformulation",
    explication: "Goffman analyse les interactions comme des représentations : une « région antérieure » où l'on joue devant un public, une « région postérieure », les coulisses, où l'on prépare et où l'on relâche le rôle.",
    source: "E. Goffman, The Presentation of Self in Everyday Life, 1956 (éd. Anchor, 1959) ; trad. fr. La Mise en scène de la vie quotidienne, Minuit, 1973.",
    ou: "Accueil, « De l'autre côté du décor » ; chaque fiche projet, bascule Scène / Coulisses.",
    pourquoi: "Un portfolio montre la scène. Un jury veut voir les coulisses.",
  },
  {
    id: "palo-alto",
    auteur: "Paul Watzlawick, Janet Beavin Bavelas, Don D. Jackson (école de Palo Alto)",
    concept: "« On ne peut pas ne pas communiquer »",
    nature: "citation",
    explication: "Premier axiome de la communication : tout comportement, même le silence, a valeur de message. Formule de la traduction française usuelle.",
    source: "P. Watzlawick, J. H. Beavin, D. D. Jackson, Pragmatics of Human Communication, Norton, 1967 ; trad. fr. Une logique de la communication, Seuil, 1972.",
    ou: "Accueil, séquence « Entre les lignes », à distance publique.",
    pourquoi: "Même à distance publique, quelque chose passe encore.",
  },
  {
    id: "mauss",
    auteur: "Marcel Mauss",
    concept: "Donner, recevoir, rendre",
    nature: "reformulation",
    explication: "Mauss montre que le don crée un lien parce qu'il engage trois obligations : donner, recevoir et rendre. Le don n'est jamais tout à fait gratuit : il fait circuler la relation.",
    source: "M. Mauss, « Essai sur le don. Forme et raison de l'échange dans les sociétés archaïques », L'Année sociologique, nouvelle série, t. 1, 1923-1924 (paru en 1925).",
    ou: "Accueil, « De l'autre côté de la table ».",
    pourquoi: "J'ai reçu des repas avant d'organiser des groupes étudiants. Rendre n'était pas un devoir : c'était la suite logique.",
  },
  {
    id: "corde",
    auteur: "Tradition théâtrale",
    concept: "On ne dit pas « corde » sur un plateau",
    nature: "fait",
    explication: "Superstition répandue dans le théâtre français : le mot « corde » ne se prononce pas sur scène. On parle de guindes, de fils, de drisses ou de commandes. L'origine la plus souvent avancée renvoie aux marins qui manœuvraient autrefois les décors.",
    source: "Superstition documentée dans les ouvrages et lexiques du spectacle vivant ; origine non établie avec certitude.",
    ou: "Accueil, « De l'autre côté du décor » : l'échelle qui monte de la scène au pont, et le mot qui n'y apparaît jamais.",
    pourquoi: "Le fil rouge y devient une guinde. Je respecte les usages du plateau.",
  },
  {
    id: "cour-jardin",
    auteur: "Tradition théâtrale",
    concept: "Côté cour, côté jardin",
    nature: "fait",
    explication: "Vu de la salle, le côté jardin est à gauche, le côté cour à droite. L'usage viendrait de la salle des Machines du palais des Tuileries, entre le jardin et la cour. Moyen mnémotechnique : J.-C., « Jésus-Christ ».",
    source: "Usage théâtral français attesté depuis le XVIIIe siècle.",
    ou: "Accueil, didascalies de la séquence théâtre.",
    pourquoi: "Les indications scéniques guident le visiteur comme elles guident un comédien.",
  },
  {
    id: "noeud-plat",
    auteur: "Matelotage",
    concept: "Le nœud plat",
    nature: "fait",
    explication: "Nœud qui réunit deux extrémités de même diamètre : deux demi-nœuds superposés en sens inverse. Mal fait dans le même sens, il donne un nœud de vache, qui glisse. C'est un nœud d'assemblage, pas un nœud de sécurité.",
    source: "C. W. Ashley, The Ashley Book of Knots, Doubleday, 1944.",
    ou: "Accueil, « Faire des liens ».",
    pourquoi: "Le nœud plat relie deux brins égaux. Il ne tient que si chacun passe au bon endroit.",
  },
  {
    id: "raytracing",
    auteur: "Turner Whitted",
    concept: "Le lancer de rayons",
    nature: "fait",
    explication: "Pour chaque pixel, on lance un rayon depuis la caméra, on cherche l'objet touché, puis on lance des rayons secondaires vers les lumières, en réflexion et en réfraction.",
    source: "T. Whitted, « An Improved Illumination Model for Shaded Display », Communications of the ACM, vol. 23, n° 6, 1980.",
    ou: "Laboratoire, fiche Raytracing : démonstration où l'on déplace la lumière.",
    pourquoi: "Mon moteur de rendu en Python applique ce principe.",
  },
  {
    id: "lambert",
    auteur: "Johann Heinrich Lambert",
    concept: "La loi du cosinus",
    nature: "fait",
    explication: "L'éclairement d'une surface mate est proportionnel au cosinus de l'angle entre sa normale et la direction de la lumière.",
    source: "J. H. Lambert, Photometria, 1760.",
    ou: "Laboratoire, démonstration de raytracing.",
    pourquoi: "C'est le calcul exact qu'effectue la démonstration à chaque pixel.",
  },
  {
    id: "van-wijk",
    auteur: "Jarke J. van Wijk et Wim A. A. Nuij",
    concept: "Zoomer et se déplacer de façon optimale",
    nature: "fait",
    explication: "Un modèle de trajectoire de caméra qui combine zoom et déplacement pour que le mouvement paraisse le plus court et le plus fluide possible : on recule un peu avant d'aller loin.",
    source: "J. J. van Wijk, W. A. A. Nuij, « Smooth and Efficient Zooming and Panning », IEEE Symposium on Information Visualization, 2003.",
    ou: "Accueil : chaque mouvement de la caméra suit leur trajectoire.",
    pourquoi: "Même la caméra prend le plus court chemin.",
  },
  {
    id: "salut",
    auteur: "Scoutisme",
    concept: "Le salut scout",
    nature: "personnel",
    explication: "Le geste du salut est gravé sur le poteau du camp, d'après un dessin que j'ai fourni. Trois doigts levés : le devoir envers Dieu, envers soi-même, envers les autres. Le pouce posé sur l'auriculaire : le plus jeune respecte l'aîné, l'aîné prend soin du plus jeune, et le cercle de la fraternité. Le geste entier : la bonne humeur et le chemin du scout.",
    source: "Significations transmises dans mon mouvement scout, en Tunisie (planche en arabe fournie par moi).",
    ou: "Accueil, le poteau gravé à côté du feu ; H⁰ Les origines, fiche du foulard.",
    pourquoi: "Un geste de quelques centimètres qui porte un règlement entier.",
  },
  {
    id: "ecureuil",
    auteur: "Expression populaire",
    concept: "Le syndrome de l'écureuil",
    nature: "fait",
    explication: "Expression familière pour la tendance à tout garder, à ne se séparer de rien. Sa forme pathologique porte un nom savant, la syllogomanie, et figure dans le DSM-5 depuis 2013 sous le nom de trouble d'accumulation. Ici, l'usage est affectueux : je ne collectionne pas les objets, je garde ce qu'ils m'ont appris.",
    source: "American Psychiatric Association, DSM-5, 2013 (« hoarding disorder »).",
    ou: "H⁰ Les origines, en ouverture de la réserve. Et un costume de mascotte, plus bas.",
    pourquoi: "Six objets, impossibles à séparer. À chacun de chercher le mot juste.",
  },
  {
    id: "brandolini",
    auteur: "Alberto Brandolini",
    concept: "La loi de Brandolini ou principe d’asymétrie des idioties",
    nature: "reformulation",
    explication: "Réfuter une affirmation infondée demande généralement bien plus d’énergie que de la produire. Ce principe empirique décrit un écart d’effort, sans lui attribuer de valeur scientifique mesurée.",
    source: "Alberto Brandolini (@ziobrando), Twitter, 11 janvier 2013",
    url: "https://x.com/ziobrando/status/289635060758507521",
    ou: "H¹, Chantiers en cours, « Choisir mes combats ».",
    pourquoi: "Quand je me lance dans une vérification, j’essaie de garder en tête ce que ma réponse apportera à la discussion.",
  },
];

export const references: Reference[] = refs.map((r, i) => ({ ...r, n: i + 1 }));
export const ref = (id: string) => {
  const r = references.find((x) => x.id === id);
  if (!r) throw new Error(`Référence inconnue : ${id}`);
  return r;
};
