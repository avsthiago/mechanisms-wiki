M507.tr(476, {
  title: "Pompe à siphon à vapeur",
  lede: "Deux tuyaux plongent dans l’eau et se réunissent en un seul tuyau qui monte au-dessus d’eux. Un jet de vapeur souffle vers le haut au milieu de la jonction et entraîne l’eau avec lui. Elle n’a aucune pièce mobile qui puisse s’user ou se coincer.",
  alt: "Un Y renversé de tuyau, ouvert en son milieu. Deux branches descendent dans l’eau et se rejoignent en un seul tuyau qui monte. Un tuyau de vapeur plus mince descend à droite, croise une branche et remonte au milieu de la jonction.",
  parts: {
    legs: { name: "Branches d’aspiration", note: "Les deux tuyaux qui pendent dans l’eau. L’eau monte dans les deux et se rejoint à la fourche." },
    neck: { name: "Tuyau de refoulement", note: "Le tuyau unique au-dessus de la fourche. Toute l’eau des deux branches repart vers le haut par ce tuyau." },
    steam: { name: "Tuyau de vapeur", note: "Il amène la vapeur de la chaudière. Il remonte au milieu de la fourche, son bout étroit pointé droit dans le tuyau de refoulement." }
  },
  controls: { jet: { label: "Vapeur", options: { gentle: "Douce", full: "Forte" } } },
  speed: false,
  readouts: { q: "Débit", v: "Remonté" },
  closed: "Tuyaux",
  how: [
    "La vapeur descend par le mince tuyau de droite, passe à l’intérieur d’une branche et remonte à la fourche. Elle jaillit du bout étroit droit dans le tuyau de refoulement. L’eau monte dans les deux branches, se rejoint à la fourche et monte aussi.",
    "Un jet rapide entraîne l’eau qui l’entoure. La vapeur rencontre l’eau froide, redevient de l’eau et donne sa poussée au flot. L’eau qu’elle emporte est remplacée par le bas, donc un courant régulier s’écoule. Le tuyau de vapeur est au beau milieu de la fourche et pointe dans le même sens que l’eau, donc il ne gêne pas.",
    "Essaie un jet doux, puis un fort. Regarde à quelle vitesse les points montent dans les branches. Choisis Fermés pour voir les tuyaux comme ils sont vus de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La moitié avant des tuyaux est coupée pour que l’intérieur se voie, comme dans la gravure. La courbure du tuyau de vapeur est simplifiée, et les dimensions, les vitesses et les débits sont inventés. Les points montrent l’eau et la vapeur.",
  values: { " L/min": " L/min", " L": " L" },
  text: "Un autre appareil fonctionnant sur le même principe que le précédent. On l’appelle pompe à siphon à vapeur (brevet Lansdell). A est le tuyau du jet ; B, B, sont deux tuyaux d’aspiration, reliés en fourche au tuyau de refoulement, C. Le tuyau du jet de vapeur, qui entre à la fourche, n’offre aucun obstacle au passage de l’eau vers le haut, qui monte en un courant ininterrompu."
});
