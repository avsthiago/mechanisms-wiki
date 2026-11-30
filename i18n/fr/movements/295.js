M507.tr(295, {
  title: "Échappement à cylindre, roue vue de près",
  lede: "Voici un échappement à cylindre vu de dessus. Des dents en forme de coin passent une à une dans un tube dont la moitié de la paroi est coupée. Chaque dent donne une petite poussée au tube en entrant et de nouveau en sortant.",
  alt: "Vu de dessus, un épais demi-anneau, la paroi coupée d’un tube, est placé sur le chemin d’une rangée de dents en coin sur le pourtour d’une grande roue. Une dent est dans le demi-anneau et la suivante attend à l’extérieur. Un balancier pâle et un ressort spiral se trouvent par-dessus.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Le ressort moteur, non montré, cherche toujours à la faire tourner. Chaque dent est un petit coin tenu par un pilier. Regarde la dent rouge passer dans le cylindre." },
    cyl: { name: "Cylindre", note: "Un mince tube dont la moitié de la paroi est coupée là où passent les dents. Une dent repose d’abord sur l’extérieur de la paroi, puis sur l’intérieur." },
    balance: { name: "Balancier", note: "Un anneau lourd fixé au haut du cylindre. Il fait osciller le cylindre d’avant en arrière et donne le rythme." },
    spring: { name: "Ressort spiral", note: "Un fin ressort enroulé. Il ramène toujours le balancier vers le milieu, donc la roue continue d’osciller." }
  },
  controls: { k: { label: "Ressort spiral", presets: { "20": "Souple", "40": "Moyen", "80": "Raide" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "Tu regardes droit dans le tube, qu’on appelle le cylindre. L’épais demi-anneau est sa paroi. L’autre moitié est coupée. Un ressort, non montré, cherche à faire tourner la roue d’échappement, donc ses dents viennent vers le cylindre par la droite. Une dent est arrêtée quand sa pointe rencontre l’extérieur de la paroi.",
    "Le balancier fait tourner le cylindre jusqu’à ce que le bout de la paroi dépasse la pointe. La dent glisse à l’intérieur, et son dos incliné pousse le bout de la paroi vers le haut et autour. C’est la poussée qui entretient l’oscillation du balancier. Puis la pointe repose contre l’intérieur de la paroi. À l’oscillation de retour, l’autre bout de la paroi dépasse la pointe. La dent glisse dehors et donne une poussée dans l’autre sens.",
    "Le ressort spiral ramène le balancier au milieu, et cela donne le rythme. Un ressort raide rend les oscillations plus rapides, donc les dents passent plus vite. Essaie Souple, puis Raide, et regarde la dent rouge."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Brown dessine le cylindre en plusieurs positions à la fois, en pointillés. Ici il n’est montré qu’une fois et il bouge. Le balancier, le ressort spiral et le haut du cylindre sont dessinés en pâle pour qu’on voie les dents en dessous. Choisis-en un pour le voir plein. La flèche du dessin de Brown pointe dans l’autre sens que la roue ici, parce que des dents de cette forme ne fonctionnent que si leurs points bas passent en tête. La jante, les bras et les piliers de la roue, le balancier, le ressort spiral, la plaque et les dimensions sont inventés. Le frottement qui garde l’oscillation régulière est une simple estimation.",
  values: { " a min": " par minute" },
  text: "Un échappement à cylindre. Le 294 montre le cylindre en perspective, et le 295 montre une partie de la roue d’échappement à grande échelle et représente les différentes positions prises par le cylindre A, B, pendant une oscillation. Les palettes a, b, c, de la roue reposent alternativement à l’intérieur et à l’extérieur du cylindre. Au haut du cylindre est fixé le balancier. Les palettes de la roue sont biseautées de manière à entretenir l’impulsion du balancier en glissant contre le bord biseauté du cylindre."
});
