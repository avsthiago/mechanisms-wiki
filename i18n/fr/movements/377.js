M507.tr(377, {
  title: "Roue à marches",
  lede: "Une personne monte des marches à l’extérieur d’un grand tambour. Son poids fait tourner le tambour, comme sur un escalier qui ne finit jamais. Un engrenage sur l’arbre transmet la rotation à une machine, comme une pompe ou un moulin.",
  alt: "Un grand tambour couché sur le côté, couvert de planches. Une personne tient une rampe et monte les planches sur le devant du tambour. À l’extrémité gauche du tambour, un grand engrenage sur l’arbre fait tourner un petit engrenage.",
  parts: {
    person: { name: "Personne", note: "Elle monte les planches et tient la rampe. Son poids fait tourner le tambour." },
    drum: { name: "Tambour à planches", note: "Une large roue avec des marches en bois tout autour de son bord. La bande rouge sur une planche montre à quelle vitesse il tourne." },
    gears: { name: "Engrenages et arbre", note: "Le grand engrenage moteur tourne avec le tambour et entraîne le petit engrenage mené, la sortie. Regarde sa bande rouge." }
  },
  controls: { pos: { label: "Où la personne met le pied", presets: { "30": "Près du haut", "38": "À mi-descente", "45": "Bien bas sur le côté" } } },
  speed: { label: "Vitesse du tambour" },
  readouts: { d: "Tambour", g: "Petit engrenage", t: "Force de rotation" },
  how: [
    "La personne se tient sur une planche et tient la rampe. Son poids pousse la planche vers le bas, donc le tambour tourne et la planche suivante arrive sous son autre pied. Elle monte tout le temps mais reste au même endroit.",
    "La force de rotation dépend de l’endroit où elle se tient. Tout en haut, son poids pousse droit vers l’arbre et ne fait rien tourner. Plus elle se tient loin sur le devant, plus son poids fait tourner le tambour. Le grand engrenage a deux fois plus de dents que le petit, donc le petit engrenage tourne deux fois plus vite.",
    "Essaie de te placer près du haut, puis bien bas sur le côté, et regarde la force de rotation. Change ensuite la vitesse du tambour et regarde à quelle vitesse les pieds doivent bouger."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’arbre, les deux paliers, la base et le petit engrenage de sortie ont été inventés. Les montants inclinés qui tiennent la rampe aussi, ainsi que les dimensions du tambour, des planches et des engrenages. La personne est une simple figure en blocs. Elle marche régulièrement, un pas par planche, et reste là où tu la places.",
  values: {},
  text: "La roue à marches employée dans les prisons de certains pays pour faire travailler les criminels condamnés aux travaux forcés, et employée pour moudre le grain, etc. ; elle tourne par le poids de personnes marchant sur des planches placées à sa périphérie. On suppose que c’est une invention chinoise, et elle est encore utilisée en Chine pour élever l’eau d’irrigation."
});
