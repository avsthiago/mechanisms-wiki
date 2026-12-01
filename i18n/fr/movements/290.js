M507.tr(290, {
  title: "Échappement à pendule",
  lede: "Ici, la tige du pendule porte un anneau qui entoure la roue d’échappement. Deux petits rebords à l’intérieur de l’anneau retiennent une dent tour à tour. À chaque oscillation du pendule, la roue avance d’une demi-dent.",
  alt: "Une petite roue à sept dents en crochet est placée à l’intérieur d’un anneau rond. L’anneau fait partie d’une longue tige de pendule qui pend d’une cheville placée bien plus haut et se poursuit sous l’anneau. Deux petits rebords dépassent de l’anneau vers l’intérieur, un à gauche et un à droite, à la hauteur du milieu de la roue.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Un poids, non montré, cherche toujours à la faire tourner dans le sens des aiguilles d’une montre. Regarde la dent rouge tourner par pas." },
    ring: { name: "Anneau et rebords", note: "L’anneau oscille d’un côté à l’autre avec le pendule. Le rebord de chaque côté est une palette. Quand un rebord se glisse sous une dent, l’autre se retire." },
    pend: { name: "Pendule", note: "La tige pend de la cheville du haut, avec l’anneau fixé en son milieu et un poids en bas. Sa longueur règle le rythme." }
  },
  controls: { len: { label: "Longueur du pendule", presets: { "540": "Court", "620": "Moyen", "700": "Long" } } },
  readouts: { beat: "Battements", swing: "Oscillation", rec: "Recul" },
  how: [
    "Le poids cherche à faire tourner la roue dans le sens des aiguilles d’une montre. À droite, la pointe d’une dent descend sur le dessus plat d’un rebord et s’arrête. La roue ne peut pas bouger.",
    "Le pendule déplace l’anneau vers la droite et le rebord sort de dessous la dent. La dent descend le bout incliné du rebord et le pousse encore plus dans le même sens. Cette poussée entretient l’oscillation du pendule. La roue tourne jusqu’à ce qu’une dent de gauche arrive sous l’autre rebord, qui vient de rentrer. À l’oscillation de retour, la même chose se passe à gauche. Les faces plates déplacent aussi un peu la dent au repos à chaque oscillation, donc la roue est légèrement repoussée en arrière. Le nombre Recul montre de combien.",
    "Le pendule donne le rythme. Un long pendule oscille plus lentement, donc les battements sont plus espacés. Essaie Court, puis Long, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne donne aucune description en dehors du nom, donc le fonctionnement des rebords est déduit de l’image. Les bouts inclinés des rebords, le poids au bas de la tige, la cheville du haut, la plaque du fond et les dimensions sont inventés. Le dos des dents est creusé plus que dessiné pour que les rebords aient de la place. Le poids qui fait tourner la roue est omis et sa traction est supposée constante. Les dents glissent sur les rebords sans frotter, et seuls le pendule et la roue sont un peu ralentis.",
  values: { " a min": " par minute" },
  text: "Un autre type d’échappement à pendule."
});
