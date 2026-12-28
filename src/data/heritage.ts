/**
 * L'HÉRITAGE INVISIBLE — étude de cas.
 * Les visuels sont les 16 exports 1920 × 1080 du projet (src/assets/heritage/),
 * dans l'ordre de la présentation Behance. Les textes alternatifs décrivent
 * ce que montre chaque composition.
 */
export const meta = {
  url: "/laboratoire/graphisme/l-heritage-invisible/",
  titre: "L’HÉRITAGE INVISIBLE",
  annee: "2026",
  nature: "Projet personnel",
  sousTitre: "Une exploration des langages silencieux de l’amour parental",
  disciplines: ["Direction artistique", "Design éditorial", "Narration visuelle", "Motion design"],
  logiciels: ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign", "Adobe After Effects"],
  behanceUrl: "https://www.behance.net/gallery/260583273/LHERITAGE-INVISIBLE",
  seoTitre: "L’Héritage invisible — Direction artistique et design éditorial | Hedil HIBA",
  seoDescription:
    "L’Héritage invisible : une exploration des langages silencieux de l’amour parental. Direction artistique, design éditorial, narration visuelle et motion design par Hedil HIBA.",
};

/** Texte d'introduction, tel que fourni. */
export const introduction = [
  "Chez nous, je t’aime se disait autrement.",
  "Mon père m’appelle tous les jours pour savoir ce que j’ai mangé. Ma mère me demande si j’ai de l’argent.",
  "J’ai grandi dans une famille tunisienne où les mots “je t’aime” ne se prononçaient jamais. Pourtant, je me suis toujours senti profondément aimé.",
  "Ils ne m’ont pas toujours donné tout ce que je voulais, mais ils m’ont donné tout ce qu’ils pouvaient.",
  "L’Héritage Invisible est une tentative de traduire cette langue affective dans laquelle j’ai grandi.",
];

export type Section = {
  n: string;
  titre: string;
  /** Fichier dans src/assets/heritage/ */
  image: string;
  alt: string;
  /** Vidéo facultative dans public/heritage/ (MP4 muet, en boucle) */
  video?: string;
};

export const sections: Section[] = [
  { n: "01", titre: "Couverture", image: "01-couverture.jpg", alt: "Sur un mur blanc fissuré, l’ombre d’une grande main tient celle d’un enfant. Le titre L’HÉRITAGE INVISIBLE est écrit en capitales rouge cerise, INVISIBLE en italique." },
  { n: "02", titre: "Le fil invisible", image: "02-fil-invisible.jpg", alt: "Toile rouge. Au centre, en italique ivoire : « Chez nous, je t’aime se disait autrement ». En bas, un fil blanc cousu en pointillés traverse la toile et s’effiloche à droite." },
  { n: "03", titre: "Les souvenirs", image: "03-souvenirs.jpg", alt: "Un album ancien ouvert. Une main soulève un calque sur un portrait de famille dessiné : à gauche, une mère en foulard et lunettes ; au centre, son fils barbu, les bras autour de ses parents ; à droite, sous le calque, un père en casquette. Page de droite, le texte : J’ai grandi dans une famille où l’on ne disait jamais “je t’aime”…" },
  { n: "04", titre: "Inventaire affectif", image: "04-inventaire-affectif.jpg", alt: "Titre « Inventaire affectif » et la phrase « Ce que ces objets valent ne figure sur aucune facture. » Cinq objets numérotés : N°001 le téléphone (appel sortant vers Papa), N°002 l’assiette, N°003 le portefeuille, N°004 le pain, N°005 la valise." },
  { n: "05", titre: "Papa, tous les jours", image: "05-papa-tous-les-jours.jpg", video: "papa-tous-les-jours.mp4", alt: "Titre « Papa, tous les jours ». Vingt-huit ondes sonores rouges numérotées de 01 à 28, une par appel ; la dernière se prolonge en fil." },
  { n: "06", titre: "T’as mangé quoi ?", image: "06-tas-mange-quoi.jpg", alt: "Vue de dessus d’une table à nappe vichy bleue : un plat de couscous, un verre de thé, une cuillère, un torchon. Dans l’assiette vide à motifs bleus, écrit en rouge : « T’as mangé quoi ? »" },
  { n: "07", titre: "Le prix de l’amour", image: "07-prix-de-l-amour.jpg", alt: "Un ticket de caisse déroulé sur fond rouge : MAMAN, « T’as de l’argent ? », TOTAL : le signe infini, puis un code-barres." },
  { n: "08", titre: "Un pain, deux pays", image: "08-un-pain-deux-pays.jpg", alt: "Image coupée en deux. À gauche, la main âgée d’un père, dans une cuisine aux carreaux bleus, tient une moitié de pain ; à droite, la main d’un jeune homme, devant la fenêtre d’un appartement en ville, tient l’autre moitié." },
  { n: "09", titre: "Bagage à main", image: "09-bagage-a-main.jpg", alt: "Valise vue aux rayons X, légendée « Bagage à main ». Les vêtements et la trousse de toilette apparaissent en bleu ; une boîte de gâteaux, une photo de famille, une montre et un sachet de dattes brillent en orange." },
  { n: "10", titre: "Le livre", image: "10-le-livre.jpg", alt: "Le livre L’HÉRITAGE INVISIBLE posé sur un tissu rouge : couverture bleu clair toilée, reliure japonaise cousue de fil rouge, titre en relief et empreintes digitales gaufrées, signet rouge." },
  { n: "11", titre: "L’empreinte", image: "11-l-empreinte.jpg", alt: "Illustration au trait : un arbre dont le tronc mêle des lignes bleues et rouges ; sa ramure est formée de deux empreintes digitales, l’une bleue, l’autre rouge, qui se chevauchent." },
  { n: "12", titre: "Les deux maisons", image: "12-les-deux-maisons.jpg", alt: "Sur un papier crème, à gauche, la phrase « J’ai changé de pays, pas de foyer. » ; un fil rouge en part et rejoint, à droite, une illustration verticale : un jeune homme barbu sourit à son téléphone, une tasse de thé devant lui. Au-dessus de lui, comme une pensée, sa mère et son père ; en bas, une petite photo dessinée des trois réunis." },
  { n: "13", titre: "La conversation continue", image: "13-la-conversation-continue.jpg", alt: "Affichage sur un mur de pierre : un triptyque bleu, ivoire et rouge. Un combiné rouge relié par son fil à un téléphone à cadran, et la question « Tu me rappelles ? ». Une passante floue longe le mur." },
  { n: "14", titre: "Le musée des voix", image: "14-le-musee-des-voix.jpg", alt: "Proposition d’installation immersive : dans une grande salle, des toiles suspendues portent des questions en français et en arabe, « Tu as bien mangé ? », « Tu m’appelles quand tu arrives ? ». Des combinés rouges pendent du plafond ; une visiteuse écoute l’un d’eux." },
  { n: "15", titre: "À mon tour", image: "15-a-mon-tour.jpg", alt: "Sur une table en bois éclairée, un verre de thé, une assiette de pain et un téléphone : appel sortant vers Papa. Une main s’approche de l’écran. Titre : « À mon tour »." },
  { n: "16", titre: "La lettre", image: "16-la-lettre.jpg", alt: "Une lettre manuscrite sur papier ligné, un stylo bleu posé à côté : « Papa, Maman, vous ne m’avez pas toujours donné tout ce que je voulais. Mais vous m’avez donné tout ce que vous pouviez. Et je me suis toujours senti aimé. Aujourd’hui, je reconnais vos gestes dans les miens. C’est mon plus bel héritage. » Un fil rouge cousu ferme la page." },
];
