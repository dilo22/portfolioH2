/**
 * « La liaison » — l'interaction signature.
 * Quatre colonnes : vécu (H⁰) → savoir-faire → transfert → réalisation (H²).
 * Chaque chaîne est tracée par la courbe du logo. Ajoutez une chaîne = une ligne.
 */
export const colonnes = ["Vécu", "Savoir-faire", "Transfert", "Réalisation"] as const;

export type Chaine = { id: string; etapes: [string, string, string, string]; lien?: string; recit: string };

export const chaines: Chaine[] = [
  { id: "scout", etapes: ["Scoutisme", "Encadrement", "Coordination", "Management de projet"], lien: "/origines/#foulard", recit: "Encadrer un campement, c'était déjà coordonner un programme, un budget et un groupe. Piloter un projet numérique en est la version professionnelle." },
  { id: "theatre", etapes: ["Théâtre", "Expression orale", "Storytelling", "Soutenances"], lien: "/origines/#microphone", recit: "La scène m'a appris à tenir un rythme et à transformer le trac en énergie — exactement ce que demande une soutenance devant un jury." },
  { id: "animation", etapes: ["Animation", "Compréhension des publics", "Créativité", "Communication"], lien: "/origines/#nez-rouge", recit: "Animer, c'est lire un public en temps réel. C'est aussi le point de départ de toute stratégie de communication." },
  { id: "info", etapes: ["Informatique", "Résolution de problèmes", "Innovation", "La Balise"], lien: "/laboratoire/on/la-balise/", recit: "Ma licence en informatique m'a donné une démarche : analyser un problème avant de construire la solution. La Balise met cette démarche au service des habitants." },
  { id: "asso", etapes: ["Engagement associatif", "Mobilisation collective", "Solidarité", "Responsable de groupes étudiants"], lien: "/origines/#carton", recit: "De bénéficiaire d'une distribution de repas à responsable des groupes étudiants de La Garde et de Toulon : je sais ce que coûte le fait de demander, et ce que vaut un collectif bien organisé." },
  { id: "graphisme", etapes: ["Création graphique", "Identité visuelle", "Créativité", "H², ce site"], lien: "/laboratoire/graphisme/", recit: "Le jeune qui se promenait toujours avec son ordinateur pour faire des logos a dessiné, mis en page et développé ce portfolio." },
];
