M507.tr(467, {
  title: "Vérin hydraulique",
  lede: "Un vérin pour soulever de lourdes charges avec de l’eau. Le piston plongeur au milieu reste immobile, et le cylindre glisse vers le haut par-dessus lui, en portant une griffe. Une petite pompe à main pousse l’eau dans le cylindre au-dessus du piston plongeur, et une vis la laisse ressortir.",
  alt: "Un vérin coupé en deux. Une base creuse en forme de boîte contient de l’eau. Un épais piston plongeur s’y dresse, et par-dessus coulisse un cylindre avec une coupelle en haut et une griffe en crochet sur le côté. À gauche, un court levier à main actionne une petite pompe sur la base.",
  parts: {
    pump: { name: "Levier et plongeur de la pompe", note: "Balancer le levier déplace un petit plongeur de haut en bas. Chaque poussée vers le bas envoie un peu d’eau dans le vérin." },
    cyl: { name: "Cylindre et griffe", note: "Il glisse vers le haut par-dessus le piston plongeur. La charge repose sur la coupelle en haut ou sur la griffe sur le côté." },
    ram: { name: "Piston plongeur et base", note: "Le piston plongeur reste immobile sur la base creuse. Un tuyau passe en son milieu pour porter l’eau jusqu’à l’espace au-dessus de lui." },
    screw: { name: "Vis de descente", note: "Une vis en bas avec une tête à ailettes. Regarde-la tourner quand la charge est descendue : elle ouvre un trou pour que l’eau retourne dans la base." }
  },
  speed: { label: "Pompage", unit: " coups/min" },
  controls: { vo: { label: "Vis de descente ouverte", presets: { "1": "Un peu", "2": "Légèrement", "5": "Grand ouverte" } } },
  closed: "Vérin",
  readouts: { lf: "Levée", nk: "Coups" },
  how: [
    "Regarde le levier de gauche basculer de haut en bas. Son plongeur aspire l’eau de la base et la pousse dans le tuyau au milieu du piston plongeur. L’eau remplit l’espace entre le haut du piston plongeur et le haut du cylindre, et pousse le cylindre vers le haut.",
    "Le plongeur est mince et le piston plongeur est gros, donc chaque coup ne soulève le cylindre que d’un tout petit peu. C’est cela qui le rend fort. La petite poussée sur le plongeur est répartie sur le dessus bien plus grand du piston plongeur, donc le cylindre est poussé vers le haut bien plus fort.",
    "Quand le cylindre est haut, on tourne la vis du bas et l’eau retourne dans la base. Essaie Un peu, puis Grand ouverte, et compare avec quelle douceur la charge redescend. Choisis Fermé pour voir le vérin comme il est vu de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Il est coupé en deux et l’eau est montrée en bleu pâle, avec des points mobiles là où elle coule. La façon dont la pompe est fixée sur la base, le montant du levier et les tuyaux dans la base sont inventés. Le dessin de Brown montre aussi une longue poignée sur le côté du cylindre ; ici, elle est prise pour une poignée servant à porter le vérin. Les soupapes de la pompe sont laissées de côté. Toutes les dimensions sont inventées, et le cylindre monte du volume d’eau poussé, sans fuites.",
  values: { " cm": " cm", "Letting down": "Descente" },
  text: "Vérin hydraulique de Robertson. Ici, le piston plongeur est fixe sur une base creuse et le cylindre, avec sa griffe, coulisse dessus. La pompe prend l’eau dans la base creuse et la refoule par un tuyau dans le piston plongeur jusque dans le cylindre, et soulève ainsi ce dernier. Au bas du tuyau se trouve une soupape actionnée par une vis à ailettes pour laisser revenir l’eau et abaisser la charge aussi progressivement qu’on le désire."
});
