M507.tr(292, {
  title: "Échappement à chevilles",
  lede: "Cet échappement a été conçu pour les grandes horloges, comme celle d’une tour. De petites chevilles dépassent des deux faces d’une roue. Deux palettes sur un cadre oscillant, une devant la roue et une derrière, laissent passer les chevilles une à une.",
  alt: "Une grande roue avec une couronne de petites chevilles sur son pourtour, sur les deux faces. Une cheville placée bien au-dessus de la roue porte deux longs bras qui descendent jusqu’au bord droit de la roue. Chaque bras se termine par un court bloc courbe, l’un devant la jante et l’autre derrière. Un pendule pend de la même cheville.",
  parts: {
    wheel: { name: "Roue à chevilles", note: "Un poids, non montré, cherche toujours à la faire tourner dans le sens des aiguilles d’une montre. Elle a la même couronne de chevilles devant et derrière. Regarde la cheville rouge pour la voir avancer." },
    arms: { name: "Bras à palettes", note: "Deux bras fixés ensemble qui oscillent sur la cheville du haut. Le bloc au bout de chaque bras est une palette. L’une travaille sur les chevilles de devant et l’autre sur celles de derrière." },
    pend: { name: "Pendule", note: "Fixé aux bras à palettes, il oscille avec eux. Sa longueur règle la vitesse à laquelle ils oscillent." }
  },
  controls: { len: { label: "Longueur du pendule", presets: { "220": "Court", "280": "Moyen", "340": "Long" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "La roue cherche toujours à tourner. Une cheville vient buter contre la face courbe d’une palette et y reste, donc la roue ne peut pas bouger.",
    "Les palettes oscillent avec le pendule. Chaque face courbe fait partie d’un cercle tracé autour de la cheville du haut. Donc la palette peut glisser sous une cheville au repos sans repousser la roue ni la laisser avancer. Quand le bout de la face sort de dessous la cheville, la cheville descend le bout incliné et écarte la palette. Cette poussée entretient l’oscillation du pendule. La roue avance un peu, jusqu’à ce qu’une cheville de son autre face se pose sur l’autre palette.",
    "Le pendule donne le rythme. Un long pendule oscille plus lentement, donc les battements sont plus espacés et la roue tourne plus lentement. Essaie Court, puis Long, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui montre une partie de la roue et les deux palettes. Le reste de la roue, le pendule, la plaque du fond et les dimensions sont inventés. Les chevilles sont ici demi-rondes. Le pendule pend devant pour qu’on puisse le voir. Le poids qui fait tourner la roue est omis et sa traction est supposée constante. Les chevilles glissent sur les palettes sans frotter, et seuls le pendule et la roue sont un peu ralentis.",
  values: { " a min": " par minute" },
  text: "Échappement à chevilles, utilisé dans les grandes horloges. Une palette B travaille devant la roue et l’autre derrière. Les chevilles sont disposées de la même manière, et reposent alternativement sur la palette de devant ou sur celle de derrière. Comme la courbe des palettes est un arc décrit à partir de F, c’est un échappement à repos ou à coup perdu."
});
