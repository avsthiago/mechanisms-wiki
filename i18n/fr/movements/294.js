M507.tr(294, {
  title: "Échappement à cylindre",
  lede: "Une montre a besoin de quelque chose qui laisse ses roues tourner d’un petit pas à la fois. Ici, un mince tube dont la moitié de la paroi est coupée fait ce travail. Les dents d’une roue passent une à une dans le tube pendant qu’il oscille.",
  alt: "Un mince tube est couché sur le côté, avec une longue encoche découpée dans sa paroi, pour qu’on voie à l’intérieur. Une roue dentée pend en dessous, avec une de ses petites dents en coin placée dans l’encoche. Un balancier en forme d’anneau et un ressort spiral sont fixés à un bout du tube.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Le ressort moteur, non montré, cherche toujours à la faire tourner. Chaque dent est un petit coin tenu par un pilier. Regarde la dent rouge passer dans le cylindre." },
    cyl: { name: "Cylindre", note: "Un mince tube dont la moitié de la paroi est coupée là où passent les dents. Une dent repose d’abord sur l’extérieur de la paroi, puis sur l’intérieur." },
    balance: { name: "Balancier", note: "Un anneau lourd fixé au haut du cylindre. Il fait osciller le cylindre d’avant en arrière et donne le rythme." },
    spring: { name: "Ressort spiral", note: "Un fin ressort enroulé. Il ramène toujours le balancier vers le milieu, donc la roue continue d’osciller." }
  },
  controls: { k: { label: "Ressort spiral", presets: { "20": "Souple", "40": "Moyen", "80": "Raide" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "Le tube s’appelle le cylindre. La moitié de sa paroi est coupée là où passent les dents. Un ressort, non montré, cherche à faire tourner la roue d’échappement, mais une dent est arrêtée par l’extérieur de la paroi. Le balancier fait tourner le cylindre jusqu’à ce que le bord coupé passe la dent. Alors la dent glisse dans le cylindre.",
    "Chaque dent est un coin. En glissant à l’intérieur, son dos incliné pousse sur le bord coupé et donne une petite poussée au balancier. Puis la pointe de la dent s’arrête contre l’intérieur de la paroi. Le balancier revient, l’autre bord coupé passe la pointe, et la dent glisse dehors. En sortant, elle donne une seconde poussée dans l’autre sens. La dent suivante se pose alors sur l’extérieur de la paroi.",
    "Le ressort spiral ramène le balancier au milieu, et cela donne le rythme. Un ressort raide tire plus fort, donc les oscillations sont plus rapides et la roue tourne plus vite. Essaie Souple, puis Raide, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Brown ne dessine ici que le cylindre. La roue d’échappement, le balancier, le ressort spiral et son piton, la plaque et toutes les dimensions sont inventés. Le pont qui tient le haut du balancier dans une vraie montre est omis, et le ressort qui entraîne la roue aussi. La roue d’échappement, le balancier et le ressort spiral sont dessinés en pâle pour que le cylindre se voie bien. Choisis-en un pour le voir plein. Le frottement qui garde l’oscillation régulière est une simple estimation.",
  values: { " a min": " par minute" },
  text: "Un échappement à cylindre. Le 294 montre le cylindre en perspective, et le 295 montre une partie de la roue d’échappement à grande échelle et représente les différentes positions prises par le cylindre A, B, pendant une oscillation. Les palettes a, b, c, de la roue reposent alternativement à l’intérieur et à l’extérieur du cylindre. Au haut du cylindre est fixé le balancier. Les palettes de la roue sont biseautées de manière à entretenir l’impulsion du balancier en glissant contre le bord biseauté du cylindre."
});
