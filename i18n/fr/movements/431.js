M507.tr(431, {
  title: "Roue hydraulique en dessous",
  lede: "Un ruisseau passe sous la roue et pousse les planches plates du bas. La roue tourne avec le courant. Il n’y a pas besoin de colline, seulement d’une rivière qui coule sans arrêt.",
  alt: "Une roue hydraulique avec des planches plates autour de sa jante, dans un courant rapide. À gauche, une vanne retient un bassin profond et laisse passer l’eau sous elle vers la roue.",
  parts: {
    float: { name: "Aubes", note: "Des planches plates qui dépassent de la jante. Le courant pousse celles du bas." },
    frame: { name: "Jante, rayons et arbre", note: "Deux anneaux et des rayons tiennent les aubes. L’arbre emporte la rotation vers une machine." },
    gate: { name: "Vanne", note: "Une planche qui glisse de haut en bas. La lever laisse passer plus d’eau dessous. On la manœuvre avec les poignées du haut." },
    mark: { name: "Marque rouge", note: "Regarde-la pour suivre une aube pendant son tour." }
  },
  controls: { flow: { label: "Débit d’eau", options: { low: "Faible", high: "Fort" } } },
  readouts: { rpm: "Roue", gate: "Vanne" },
  how: [
    "À gauche, un bassin profond est retenu par une vanne. L’eau jaillit sous la vanne et file vite le long du courant. Les aubes du bas de la roue y plongent.",
    "Le courant pousse chaque aube quand elle passe. Cela fait tourner toute la roue. La roue tourne plus lentement que l’eau, parce qu’elle garde une part de la poussée pour elle.",
    "Essaie un débit faible, puis un débit fort. Regarde la vanne se lever et la roue accélérer."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le lit de pierre, le mur du fond qui tient l’arbre, le cadre de la vanne et l’eau ont été inventés. La vitesse de la roue est choisie pour avoir l’air juste : elle va à peu près à la moitié de la vitesse du courant, et la vanne et les poignées bougent ensemble.",
  text: "Roue hydraulique en dessous."
});
