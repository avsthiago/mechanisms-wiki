M507.tr(307, {
  title: "Échappement à trois branches avec arrêts",
  lede: "Un poids essaie de faire tourner une roue à trois longues dents. Deux petits arrêts, sur le pendule, retiennent tour à tour une longue dent et gardent la roue immobile. Chaque fois qu’un arrêt lâche, une dent courte près du moyeu donne une petite poussée au pendule.",
  alt: "Le bas d’un pendule, en forme de flacon, avec une longue ouverture en travers. Devant lui, il y a une roue à trois longues dents minces. Le bout de la dent de gauche est sous un petit bloc du pendule, et un second bloc se trouve à la même hauteur à droite. Près du moyeu, il y a trois dents courtes, avec un petit bloc juste au-dessus et un autre juste en dessous.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Un poids, qu’on ne voit pas, essaie sans cesse de la faire tourner dans le sens des aiguilles d’une montre. Elle a trois longues dents que les arrêts retiennent, et trois dents courtes près du moyeu qui font la poussée. Regarde la dent rouge." },
    pallet: { name: "Palettes", note: "Deux petits blocs sur le pendule, l’un au-dessus du moyeu et l’autre en dessous. Une dent courte en pousse un chaque fois que la roue est libérée." },
    stop: { name: "Arrêts", note: "Deux blocs plus hauts sur le pendule, un de chaque côté. Ils retiennent tour à tour le bout d’une longue dent et gardent la roue immobile." },
    pend: { name: "Pendule", note: "Il pend à une cheville et porte les arrêts et les palettes. L’arbre de la roue passe dans sa longue ouverture. Sa longueur règle la vitesse à laquelle il oscille." }
  },
  controls: { len: { label: "Longueur du pendule", presets: { "350": "Court", "385": "Moyen", "420": "Long" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "La roue essaie de tourner dans le sens des aiguilles d’une montre. Le bout d’une longue dent est retenu par un arrêt du pendule, donc la roue reste immobile. La face de l’arrêt fait partie d’un cercle autour de la cheville du pendule. L’arrêt peut donc glisser le long du bout sans faire bouger la roue.",
    "Quand le pendule passe par le milieu, l’arrêt glisse hors du bout et la roue est libre. Une dent courte près du moyeu heurte une palette et la pousse dans le sens où le pendule va déjà. Cette poussée entretient l’oscillation du pendule. Ensuite, la dent courte passe, et la longue dent suivante tombe sur l’autre arrêt. Au retour de l’oscillation, c’est l’autre palette qui reçoit la poussée.",
    "Le pendule donne le rythme. Un long pendule oscille plus lentement, donc les battements sont plus espacés. Essaie Court, puis Long, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le haut du pendule, la lentille, la plaque du fond et les dimensions sont inventés. Le pendule est ici beaucoup plus court qu’un vrai. Pour cette raison, les deux arrêts sont inclinés, alors que le dessin les montre de niveau, et les longues dents sont courbées vers l’avant au bout pour que seuls leurs bouts touchent les arrêts. Dans le dessin, les dents sont droites. Le poids qui fait tourner la roue est omis et sa traction est supposée régulière. Les dents glissent sur les arrêts et les palettes sans frotter, et seuls le pendule et la roue sont un peu ralentis.",
  values: { " a min": " par min" },
  text: "Une modification du précédent, avec de longues dents d’arrêt D et E. A et B sont les palettes."
});
