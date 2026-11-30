M507.tr(486, {
  title: "Moulin à vent vertical",
  lede: "Un moulin à vent qui tourne à plat, comme un manège, sur un arbre droit. Ses ailes pivotent sur des chevilles, donc elles prennent le vent d’un côté et reviennent à travers lui de profil de l’autre.",
  alt: "Vu de dessus : six bras sur un arbre carré droit. Au bout de chaque bras, une aile plate pend à une cheville. Des traits montrent le vent qui souffle vers le haut de l’image.",
  parts: {
    sails: { name: "Ailes", note: "Des planches plates qui pivotent sur des chevilles droites. Chacune tourne sa face ou sa tranche vers le vent." },
    arms: { name: "Bras", note: "Six bras, en haut et en bas, qui tiennent les chevilles des ailes. Regarde le bras à la bande rouge." },
    shaft: { name: "Arbre", note: "Un arbre carré droit fixé aux bras. En bas, il entraînerait les machines du moulin." }
  },
  controls: { mode: { label: "Ailes", options: { pivot: "Pivotantes", fixed: "Fixes" } } },
  readouts: { r: "Moulin", s: "Aile du bras rouge" },
  speed: { label: "Vent", unit: " sur 30" },
  how: [
    "Le vent souffle vers le haut de l’image. À droite, les ailes avancent dans le même sens que le vent. Elles sont placées en travers, donc il les pousse comme une main qui pousse une porte.",
    "À gauche, les ailes reviennent contre le vent. Ici chaque aile est tournée de profil, donc elle traverse l’air avec à peine de poussée contre elle. La poussée à droite est bien plus grande que celle à gauche, donc le moulin continue de tourner.",
    "Essaie les ailes fixes. Maintenant elles ne peuvent plus pivoter. Les ailes de gauche sont repoussées aussi fort que celles de droite sont poussées vers l’avant, et le moulin s’arrête."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les bras du bas, le socle et les tailles sont inventés. Ici une règle fixe l’angle de chaque aile avec exactitude. Un vrai moulin utiliserait des butées sur les bras et laisserait le vent faire pivoter les ailes.",
  values: { "Fixed": "Fixe", "Face on": "De face", "Edge on": "De profil", "Swinging": "En mouvement" },
  text: "Plan d’un moulin à vent vertical. Les ailes sont articulées de manière à présenter leurs tranches quand elles reviennent vers le vent, mais à présenter leurs faces à l’action du vent, dont on suppose que la direction est celle indiquée par la flèche."
});
