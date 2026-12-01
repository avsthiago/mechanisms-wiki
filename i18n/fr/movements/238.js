M507.tr(238, {
  title: "Échappement à palettes",
  lede: "Une roue en étoile est retenue par une pièce oscillante à deux crans. Chaque oscillation laisse l’étoile tourner d’une demi-pointe. Un pendule fixe le rythme, donc la roue avance par pas réguliers.",
  alt: "Une petite roue étoilée à six pointes tourne sur une cheville. En dessous à droite pend une grande pièce plate en forme de crochet, pivotant sur une cheville. Son dessus plat à gauche retient une pointe de l’étoile, et le bout recourbé de son bras remonte autour du côté droit de l’étoile pour en retenir une autre. Un pendule pend du pivot.",
  parts: {
    star: { name: "Roue d’échappement", note: "Une roue en étoile, appelée roue d’échappement. Un poids, qui n’est pas montré, essaie sans cesse de la faire tourner. Regarde la pointe rouge pour la suivre." },
    anchor: { name: "Palettes", note: "Elle oscille sur sa cheville. Son dessus plat à gauche et le bout en crochet de son bras sont les deux crans, appelés palettes." },
    pend: { name: "Pendule", note: "Fixé à la pièce à palettes, il oscille avec elle. Sa longueur fixe la vitesse de son oscillation." }
  },
  controls: { len: { label: "Longueur du pendule", presets: { 120: "Court", 180: "Moyen", 240: "Long" } } },
  readouts: { beat: "Battements", star: "Étoile" },
  how: [
    "Le poids essaie de faire tourner la roue étoilée dans le sens inverse des aiguilles d’une montre. Une pointe de l’étoile repose sur le dessus plat de la pièce à palettes et ne peut pas bouger. Le pendule fait osciller la pièce dans l’autre sens, le dessus plat s’écarte, et l’étoile tourne.",
    "Pendant que la pièce oscille, son bras en crochet entre du côté éloigné de l’étoile. Une deuxième pointe vient buter contre le crochet et s’arrête. Quand le pendule revient, le crochet se retire et le dessus plat remonte pour retenir la pointe suivante. Chaque oscillation laisse l’étoile avancer d’une demi-pointe. Regarde de près et tu verras l’étoile repoussée un peu en arrière à chaque fois, avant d’avancer.",
    "Le pendule fixe le rythme. Un long pendule oscille plus lentement, donc les battements sont plus espacés et l’étoile tourne plus lentement. Essaie Court, puis Long, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le pendule, les chevilles, la plaque de base et le poids qui entraîne l’étoile (omis) ont été inventés. Les pointes de l’étoile ont été allongées et le crochet a été rapproché un peu pour que les deux crans atteignent les pointes. Dans une vraie horloge, chaque poussée d’une pointe donne aussi au pendule un petit coup qui l’entretient. Ici, le pendule est supposé lourd, donc il oscille régulièrement et les coups sont omis.",
  values: { " a min": " par min" },
  text: "Un échappement. D est la roue d’échappement, et C et B sont les palettes. A est l’axe des palettes."
});
