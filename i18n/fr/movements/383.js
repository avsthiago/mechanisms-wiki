M507.tr(383, {
  title: "Rouleaux pour apprêter le drap",
  lede: "Le drap est enroulé d’un rouleau à l’autre. En chemin, il passe sur un cylindre tournant couvert de brosses. Les brosses apprêtent le drap, c’est-à-dire qu’elles le lissent et le finissent.",
  alt: "Un bâti en arc tient un rouleau en haut, un rouleau en bas et un cylindre à brosses au milieu. Une bande de drap va du rouleau du haut, autour du côté gauche du cylindre, jusqu’au rouleau du bas.",
  parts: {
    frame: { name: "Bâti", note: "Deux flasques en arc qui tiennent les trois arbres. Elles ne bougent pas." },
    roller: { name: "Rouleaux", note: "Le rouleau du haut déroule le drap et celui du bas l’enroule. Leurs couches de drap deviennent plus épaisses ou plus minces quand le drap avance." },
    cyl: { name: "Cylindre à brosses", note: "Un tambour avec des brosses sur sa jante. Regarde la brosse rouge faire le tour." },
    cloth: { name: "Drap", note: "La bande de drap. Elle enveloppe le côté gauche du cylindre, donc les brosses la touchent." }
  },
  controls: { ratio: { label: "Rotation du cylindre à brosses", options: { "1": "Avec le drap", "2.5": "Plus vite", "-1.5": "Contre le drap" } } },
  speed: { label: "Vitesse du drap" },
  readouts: { top: "Rouleau du haut", cyl: "Cylindre", bot: "Rouleau du bas" },
  how: [
    "Le drap va du rouleau du haut, autour du côté gauche du cylindre, puis descend au rouleau du bas. Les brosses le brossent à son passage. Les deux rouleaux tournent dans le même sens que le drap avance.",
    "Le drap avance à une vitesse régulière. Le rouleau qu’il quitte devient plus mince, donc il doit tourner de plus en plus vite pour garder cette vitesse. Le rouleau sur lequel il s’enroule devient plus épais, donc il tourne de plus en plus lentement. Quand un rouleau est presque nu, le drap repart dans l’autre sens.",
    "Le cylindre à brosses peut tourner avec le drap, plus vite que lui ou contre lui. Essaie chacun. Les choix plus rapide ou opposé font frotter les brosses en travers du drap, et c’est cela qui l’apprête."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine une coupe à travers le bâti. L’arc, l’épaisseur du drap et les dimensions ont été inventés. Le drap est dessiné bien plus épais qu’un vrai drap pour que les rouleaux changent visiblement de taille. Quand un rouleau est presque vide, le modèle fait simplement repartir le drap dans l’autre sens. Le cylindre est dessiné avec des blocs de brosses sur sa jante.",
  values: {},
  text: "Représente les éléments principaux des machines à apprêter le drap et les chaînes, composés de deux rouleaux, de l’un à l’autre desquels le fil ou le drap est enroulé, et d’un cylindre interposé dont la périphérie est soit lisse, soit garnie de brosses, de chardons ou d’autres dispositifs, selon la nature du travail à faire. Ces éléments sont employés dans les machines à encoller les chaînes, dans les laineuses à gig pour apprêter les étoffes de laine, et dans la plupart des machines pour finir les tissus."
});
