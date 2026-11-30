M507.tr(297, {
  title: "Échappement à roue à lanterne",
  lede: "Cette roue d’échappement a des chevilles rondes qui dépassent de sa face, au lieu de dents. Un bras oscillant porte deux barres inclinées qui retiennent une cheville tour à tour. À chaque oscillation du pendule, la roue avance de la moitié de l’écart entre deux chevilles.",
  alt: "Un disque rond avec huit chevilles dressées sur sa face, en couronne. Au-dessus de son côté droit, un bras pend d’une cheville et descend devant le disque. Le bras porte deux barres plates disposées comme un V ouvert couché sur le côté : la barre du haut monte vers la droite et la barre du bas descend vers la droite. Un pendule pend de la même cheville.",
  parts: {
    wheel: { name: "Roue à chevilles", note: "Un poids, non montré, cherche toujours à la faire tourner dans le sens des aiguilles d’une montre. Regarde la cheville rouge. Elle glisse le long de la barre du haut, tombe sur la barre du bas, glisse le long d’elle et tombe." },
    pallets: { name: "Palettes", note: "Deux barres plates fixées au bras. La barre du haut retient une cheville sur sa face supérieure. La barre du bas retient la cheville après qu’elle a dépassé le bout de la barre du haut." },
    arm: { name: "Bras", note: "Il oscille sur la cheville du haut et porte les deux palettes. Il est montré transparent, pour que tu voies les chevilles derrière lui." },
    pend: { name: "Pendule", note: "Fixé au bras, il oscille avec lui. Sa longueur règle la vitesse à laquelle le bras oscille." }
  },
  controls: { len: { label: "Longueur du pendule", presets: { "290": "Court", "330": "Moyen", "370": "Long" } } },
  readouts: { beat: "Battements", swing: "Oscillation", rec: "Recul" },
  how: [
    "Le poids cherche à faire tourner la roue dans le sens des aiguilles d’une montre, donc les chevilles de droite descendent. Une cheville descend sur la face supérieure de la barre du haut et s’arrête. La roue ne peut pas bouger.",
    "La cheville appuie sur la barre inclinée et la pousse vers la droite. Quand le pendule oscille de ce côté, la cheville glisse le long de la barre et la quitte par son bout inférieur. Elle tombe de peu sur la barre du bas. Maintenant la cheville pousse cette barre vers la gauche, et quand le pendule revient, la cheville glisse le long d’elle et tombe au bout. Puis la cheville suivante se pose sur la barre du haut. Ces poussées entretiennent l’oscillation du pendule. À la fin de chaque oscillation, la barre repousse un peu la cheville en arrière avant de la lâcher. Le nombre Recul montre de combien.",
    "Le pendule donne le rythme. Un long pendule oscille plus lentement, donc les battements sont plus espacés. Essaie Court, puis Long, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dit seulement qu’un bras porte les deux palettes, donc leur fonctionnement est déduit de l’image. Sa flèche montre la roue tournant dans l’autre sens, mais avec les barres placées comme dessinées, les chevilles ne peuvent entretenir un pendule que si la roue tourne dans le sens des aiguilles d’une montre, donc c’est ce qu’elle fait ici. Le bout inférieur de la barre du haut est coupé plus court que dessiné, car tel que dessiné, une cheville ne peut pas tout à fait passer entre les deux barres. Le pendule, la plaque du fond et les dimensions sont inventés. Le bras est dessiné devant les chevilles et transparent, là où Brown le montre en pointillés. Le poids qui fait tourner la roue est omis et sa traction est supposée constante. Les chevilles glissent sur les barres sans frotter, et seuls le pendule et la roue sont un peu ralentis.",
  values: { " a min": " par minute" },
  text: "Un échappement à roue à lanterne. Un bras A porte les deux palettes B et C."
});
