M507.tr(363, {
  title: "Bascule",
  lede: "Une longue planche repose sur un support en son milieu. Deux enfants sont assis à ses bouts et poussent le sol chacun leur tour, donc la planche bascule de haut en bas. C’est la façon la plus simple de changer une poussée en un balancement d’avant en arrière.",
  alt: "Une longue planche repose sur un grand support. Elle est inclinée : son bout gauche est haut et son bout droit est bas. Un petit personnage est assis à chaque bout, contre une courte planchette.",
  parts: {
    left: { name: "Personnage de gauche", note: "Il est assis au bout gauche. Quand ce bout touche le sol, il pousse sur le sol et le soulève." },
    right: { name: "Personnage de droite", note: "Il est assis au bout droit et pousse sur le sol de la même façon. Regarde celui-ci quand tu changes le poids." },
    plank: { name: "Planche", note: "Une longue planche qui bascule autour de son milieu. Quand un bout descend, l’autre monte." },
    post: { name: "Support", note: "Le montant sur lequel la planche pivote, tenu par deux jambes de force courbes. Il ne bouge pas." }
  },
  controls: { m: { label: "Personnage de droite", options: { "30": "Même poids", "40": "Un peu plus lourd", "60": "Deux fois plus lourd" } } },
  speed: { label: "Rythme", unit: " poussées/min" },
  readouts: { t: "Inclinaison", n: "Balancements" },
  how: [
    "Quand un bout touche le sol, le personnage assis là pousse. Ce bout monte et l’autre descend jusqu’à toucher le sol. Alors l’autre personnage pousse à son tour, et la planche repart dans l’autre sens.",
    "La pesanteur tire chaque personnage vers le bas, et chaque poids fait tourner la planche autour du support. Deux personnages égaux à égale distance la font tourner autant dans des sens opposés : la planche est donc équilibrée. Même une petite poussée peut alors la faire basculer d’un bout à l’autre.",
    "Rends le personnage de droite plus lourd et la planche n’est plus équilibrée. Le bout lourd reste en bas et la poussée ne le soulève que sur une partie du trajet. Essaie Même poids, puis Un peu plus lourd, puis Deux fois plus lourd."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre aucun personnage : les deux figures, le sol, la base et toutes les dimensions ont été inventés. La planche s’arrête là où son bout rencontre le sol, un peu plus bas que sur le dessin. Les poussées sont réglées pour suivre chaque arrivée au sol. Les poids et le balancement viennent de l’équilibre réel et de la pesanteur. Le choix du poids du personnage a été ajouté pour comparer.",
  values: {},
  text: "Bascule, l’une des illustrations les plus simples d’un mouvement circulaire limité, oscillant ou alternatif."
});
