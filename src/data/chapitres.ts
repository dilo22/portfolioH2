/**
 * Les étapes de l'accueil (« Le monde de H² »), dans l'ordre réel du parcours.
 * Partagées par la carte du menu et la page.
 */
export const chapitres = [
  { id: "paysage", n: "0", titre: "Le paysage", fil: "un sentier" },
  { id: "scoutisme", n: "1", titre: "Faire des liens", fil: "un nœud" },
  { id: "organisations", n: "2", titre: "De l'autre côté de la table", fil: "un geste qui circule" },
  { id: "animation", n: "3", titre: "Le premier métier", fil: "le fil des ballons" },
  { id: "poesie", n: "4", titre: "À voix haute", fil: "le câble du micro" },
  { id: "theatre", n: "5", titre: "De l'autre côté du décor", fil: "une guinde de théâtre" },
  { id: "informatique", n: "6", titre: "Le plus court chemin", fil: "une arête de graphe" },
  { id: "communication", n: "7", titre: "Entre les lignes", fil: "la voix entre deux personnes" },
  { id: "revelation", n: "∞", titre: "Ce qui me relie", fil: "la liaison du logo H²" },
] as const;
