M507.tr(82, {
  title: "Pédales et rochet",
  lede: "Deux planches pour les pieds, appelées pédales, sont enfoncées l’une après l’autre. Chacune tire un bras qui entraîne une roue dentée. Une pédale travaille pendant que l’autre remonte, donc la roue tourne dans un seul sens presque sans arrêt.",
  alt: "Une grande roue à dents inclinées se tient à gauche. Deux bras oscillent sur son arbre et vont vers la droite, chacun avec un doigt à crochet qui repose sur les dents. Une tige pend de chaque bras jusqu’à l’une de deux longues pédales articulées à gauche. Une courroie relie les pédales par-dessus une petite poulie sur un support à droite.",
  parts: {
    treadles: { name: "Pédales", note: "Deux longues planches articulées à leur bout gauche, l’une derrière l’autre. Un pied enfonce chacune à son tour." },
    wheel: { name: "Roue à rochet", note: "Une roue à dents inclinées, appelée rochet. Regarde le rayon rouge : il ne tourne jamais que dans un sens." },
    arms: { name: "Bras oscillants", note: "Deux bras qui oscillent librement sur l’arbre de la roue, l’un devant la roue et l’autre derrière. Chacun porte un cliquet." },
    pawls: { name: "Cliquets", note: "Un cliquet est un doigt à crochet qui attrape une dent. Il entraîne la roue quand son bras descend et glisse en arrière sur les dents quand il remonte. Il devient rouge pendant qu’il tire." },
    rods: { name: "Bielles", note: "Chaque tige relie une pédale au bout d’un bras. Enfoncer la pédale tire le bras vers le bas." },
    strap: { name: "Courroie et poulie", note: "Une courroie va d’une pédale par-dessus la poulie jusqu’à l’autre. Quand une pédale descend, la courroie soulève l’autre. Regarde la marque rouge de la poulie osciller de va-et-vient." }
  },
  controls: { tread: { label: "Course des pédales", presets: { "2": "Minime", "5": "Courte", "8.5": "Longue" } } },
  speed: { label: "Vitesse de pédalage", unit: " par min" },
  readouts: { in: "Inclinaison des pédales", out: "Roue" },
  how: [
    "Enfonce la pédale de devant. Sa tige tire le bras de devant vers le bas, et le cliquet du bras entraîne une dent, donc la roue tourne. En même temps, la courroie passant sur la poulie soulève la pédale de derrière. Cela pousse le bras de derrière vers le haut, et son cliquet glisse en arrière sur les dents inclinées.",
    "Maintenant enfonce la pédale de derrière. Les deux échangent leurs rôles. Le cliquet de derrière entraîne la roue et le cliquet de devant glisse en arrière pour une nouvelle prise. Les deux courses font tourner la roue dans le même sens, avec seulement une courte pause quand les pédales changent.",
    "Regarde quel cliquet devient rouge. Essaie Minime. Les bras oscillent de moins d’une dent, donc les cliquets n’atteignent jamais un nouveau creux et la roue s’arrête vite. Puis essaie Courte et Longue, et compte les dents qui passent à chaque course."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque derrière la roue, le bloc d’articulation, le support autour de la poulie, la forme des cliquets, le nombre de dents et toutes les tailles ont été inventés. Une vraie roue continuerait un peu sur son élan entre les tractions. Ici elle s’arrête aussitôt.",
  values: { " turns": " tours" },
  text: "Quand on fait bouger les deux pédales, D, un mouvement presque continu est communiqué, par les bras oscillants, B, et leurs cliquets, à la roue à rochet, A. Une chaîne ou une sangle fixée à chaque pédale passe sur la poulie, C, et quand une pédale est enfoncée, l’autre est soulevée."
});
