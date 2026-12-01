M507.tr(306, {
  title: "Échappement à trois branches",
  lede: "Un poids essaie de faire tourner une roue qui n’a que trois dents. La roue se trouve dans une ouverture taillée dans une plaque portée par le pendule. Deux gradins du bord de l’ouverture arrêtent une dent tour à tour, si bien que la roue avance d’un sixième de tour à chaque oscillation.",
  alt: "Une large plaque plate avec une longue ouverture taillée dedans, plus large en haut à gauche et en bas à droite. Dans l’ouverture, il y a une petite roue à trois branches courbes. Le bout d’une branche touche un petit gradin du bord du haut de l’ouverture. La plaque est fixée en travers de deux barres verticales d’un pendule qui pend à une cheville au-dessus.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Un poids, qu’on ne voit pas, essaie sans cesse de la faire tourner dans le sens des aiguilles d’une montre. Elle a trois branches aux bouts pointus. Regarde la branche rouge." },
    plate: { name: "Plaque à palettes", note: "Une plaque vissée au pendule. Le bord de son ouverture a un petit gradin en haut et un autre en bas. Ces gradins sont les palettes. Les branches de la roue s’y reposent et les poussent." },
    pend: { name: "Pendule", note: "Deux barres qui pendent à une cheville et portent la plaque, avec une lourde lentille en dessous. Sa longueur règle la vitesse à laquelle il oscille." }
  },
  controls: { len: { label: "Longueur du pendule", presets: { "345": "Court", "385": "Moyen", "425": "Long" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "La roue essaie de tourner dans le sens des aiguilles d’une montre. Une branche monte à gauche et son bout rencontre par en dessous le bord courbe de la palette du haut. Elle s’y repose et la roue reste immobile. Ce bord fait partie d’un cercle autour de la cheville du pendule, donc la plaque peut glisser devant le bout sans faire bouger la roue.",
    "Quand le pendule oscille vers la droite, le coin de la palette glisse hors du bout. La branche est libre et heurte le côté vertical du gradin. Elle pousse alors la plaque vers la droite, dans le sens où le pendule va déjà. Cette poussée entretient l’oscillation du pendule. Quand le bout passe sous le coin, la branche suivante tombe sur la palette du bas. Au retour de l’oscillation, la même chose arrive en bas, avec la poussée vers la gauche.",
    "Le pendule donne le rythme. Un long pendule oscille plus lentement, donc les battements sont plus espacés. Essaie Court, puis Long, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le haut du pendule, la lentille, la plaque du fond et les dimensions sont inventés. Le pendule est ici beaucoup plus court qu’un vrai, donc les bords de repos de l’ouverture sont nettement courbes et l’oscillation est large. Dans le dessin, ils paraissent droits. Le poids qui fait tourner la roue est omis et sa traction est supposée régulière. Les branches glissent sur les palettes sans frotter, et seuls le pendule et la roue sont un peu ralentis.",
  values: { " a min": " par min" },
  text: "Échappement à pendule à trois branches. Les palettes sont formées dans une ouverture d’une plaque fixée au pendule, et les trois dents de la roue d’échappement agissent tour à tour sur la palette du haut et sur celle du bas. Une dent est montrée en action sur la palette du haut."
});
