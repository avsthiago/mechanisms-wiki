M507.tr(95, {
  title: "Disque incliné et tige",
  lede: "Un disque est fixé sur un arbre vertical, mais en biais. Quand l’arbre tourne, le disque oscille, et une tige verticale posée dessus est poussée vers le haut puis redescend. Un mouvement de rotation devient un va-et-vient en ligne droite, de haut en bas.",
  alt: "Un arbre vertical traverse un bloc de palier sur un mur. Au sommet de l’arbre, un disque rond et plat est incliné d’un côté. Une tige verticale, tenue par deux guides sur un montant, repose sur le bord haut du disque.",
  parts: {
    disc: { name: "Arbre et disque incliné", note: "L’arbre tourne dans son palier. Le disque y est fixé en biais, donc son bord monte et descend pendant qu’il tourne." },
    rod: { name: "Tige", note: "Elle repose sur le disque par son propre poids et glisse de haut en bas dans deux guides. Son bout arrondi frotte sur le disque." },
    mark: { name: "Bague repère", note: "Une bague sur la tige. Regarde-la monter et descendre, une fois à chaque tour de l’arbre." }
  },
  controls: { tilt: { label: "Inclinaison du disque", options: { "6": "Faible", "13": "Comme sur le dessin", "22": "Forte" } } },
  readouts: { w: "Arbre", t: "Course de la tige" },
  how: [
    "La tige se tient au-dessus du bord du disque, et son bout arrondi repose sur la face du dessus. Quand le côté haut du disque est sous la tige, elle est à son point le plus haut. Un demi-tour plus tard, le côté bas est sous elle et la tige est descendue.",
    "La tige reste toujours posée sur le disque, donc sa hauteur est simplement celle de la surface du disque en dessous d’elle. Le disque est plat et incliné, donc la hauteur monte et descend en douceur, une fois par tour. La tige va droit vers le haut et vers le bas, jamais sur les côtés.",
    "Plus l’inclinaison est forte, plus la tige se déplace. Essaie Faible, puis Forte, et regarde la bague rouge et la course affichée."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les dimensions, le bout rond de la tige, les deux guides et le montant qui les tient, le moyeu, le collier et le bout de l’arbre sont inventés. Brown montre la tige posée sur le disque sans guide, donc un guide a été ajouté pour la garder droite. La tige est maintenue vers le bas par son seul poids. Les inclinaisons Faible et Forte ont été ajoutées pour comparer.",
  text: "Quand on fait tourner l’arbre vertical, le disque oblique communique un mouvement rectiligne alternatif à la tige verticale qui repose sur sa surface."
});
