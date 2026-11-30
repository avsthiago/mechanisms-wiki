M507.tr(237, {
  title: "Rochet de champ et cliquet",
  lede: "Une roue sur un arbre droit a des dents en pente dressées autour de son bord, comme une couronne. Un bras au-dessus balance d’un côté à l’autre et porte un cliquet qui s’accroche aux dents. Chaque balancement dans un sens pousse la roue de quelques dents, et le balancement de retour laisse le cliquet glisser par-dessus.",
  alt: "Un large tambour rond sur un arbre droit, vu de dessus et de face. Des dents en pente se dressent autour de son bord. Un bras mince repose en travers du dessus, tournant sur le bout haut de l’arbre. Près du bord, une petite plaque pend du bras et repose entre deux dents.",
  parts: {
    wheel: { name: "Roue de champ", note: "Un tambour avec des dents en pente dressées autour de son bord. Il tourne sur son arbre droit. Regarde la bande rouge sur son dessus." },
    arm: { name: "Bras oscillant", note: "Une fine tige qui tourne sur le haut de l’arbre. Elle balance d’un côté à l’autre et porte le cliquet." },
    pawl: { name: "Cliquet", note: "Une petite plaque qui pend du bras. Elle pousse une dent dans un sens et se soulève par-dessus les dents dans l’autre. Regarde-la." },
    shaft: { name: "Arbre", note: "L’arbre droit auquel la roue est fixée. Il repose dans un palier fixe en bas." }
  },
  controls: { swing: { label: "Basculement du bras", unit: "°", presets: { 10: "Minuscule", 30: "Moyen", 50: "Large" } } },
  speed: { label: "Basculements", unit: " par min" },
  readouts: { arm: "Bras", wheel: "Roue", teeth: "Avancée" },
  how: [
    "Le bras repose en travers du dessus de la roue et balance d’un côté à l’autre autour de l’arbre. Une petite plaque appelée cliquet pend de lui et repose dans le creux entre deux dents.",
    "Quand le bras balance dans un sens, le cliquet pousse le côté raide d’une dent et entraîne la roue. Quand il revient, le cliquet rencontre la pente de la dent suivante. Il monte, glisse par-dessus le sommet et tombe dans le creux suivant. La roue reste où elle est. Elle ne tourne donc jamais que dans un sens.",
    "Essaie le balancement Minuscule. Le cliquet monte et descend dans le même creux et la roue ne bouge pas. Puis essaie Moyen et Large, et compte de combien de dents la roue avance à chaque balancement."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre le cliquet comme une plaque courbe fixée au bras. Ici, c’est une plaque plate articulée au bras, pour qu’elle puisse se soulever par-dessus les dents. Son propre poids la maintient en bas. Le tambour, le palier, le socle, les dimensions et le nombre de dents ont été inventés. Un peu de frottement dans le palier empêche la roue de reculer.",
  values: { " tooth": " dent", " teeth": " dents" },
  text: "Un mouvement circulaire alternatif du bras supérieur fait produire à son cliquet un mouvement circulaire intermittent du rochet de champ ou roue à chiffons."
});
