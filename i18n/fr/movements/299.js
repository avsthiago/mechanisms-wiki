M507.tr(299, {
  title: "Échappement d’horloge ancienne",
  lede: "Une roue à grandes dents de scie sur son pourtour est tirée par un poids. Deux bras sur une tige oscillante retiennent ses dents tour à tour, donc elle avance un pas à la fois. Un pendule fixé à la tige donne le rythme. Les horloges anciennes mesuraient le temps ainsi.",
  alt: "Une large bande verticale, comme une couronne, avec quelques grandes dents de scie taillées dans son bord supérieur. Juste au-dessus, une tige pointe droit vers toi, vue par le bout comme un petit cercle. Deux courts bras s’écartent vers le bas depuis la tige, un de chaque côté. Un bras atteint une dent du côté proche de la bande et l’autre une dent du côté éloigné. Un pendule pend de la tige derrière la bande.",
  parts: {
    wheel: { name: "Roue de champ", note: "Ses dents se dressent sur le pourtour comme les pointes d’une couronne. Un poids, non montré, cherche toujours à la faire tourner. Regarde la bande rouge tourner un pas à la fois." },
    verge: { name: "Tige et bras", note: "La tige est posée en travers du haut de la roue. Un bras pend dans les dents du côté proche et l’autre dans les dents du côté éloigné. Les bras s’appellent des palettes." },
    pend: { name: "Pendule", note: "Fixé à la tige, donc les deux oscillent ensemble. Sa longueur règle la vitesse à laquelle ils oscillent." }
  },
  controls: { len: { label: "Longueur du pendule", presets: { "100": "Court", "150": "Moyen", "200": "Long" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "Tu regardes le long de la tige oscillante. Le poids tire la roue de champ, donc les dents les plus proches de toi vont vers la droite et les dents du côté éloigné vont vers la gauche. Une dent proche appuie sur un bras et l’écarte. Cela fait tourner la tige et fait descendre l’autre bras dans les dents du côté éloigné.",
    "Le premier bras monte jusqu’à ce que sa dent glisse sous le bout. La roue saute en avant, mais aussitôt une dent éloignée se pose sur le second bras. Cette dent repousse la tige dans l’autre sens. Le pendule ne s’arrête pas tout de suite, donc, un instant, le bras repousse même la roue en arrière. Chaque poussée et chaque passage est un battement, et la roue avance d’une dent tous les deux battements.",
    "Le pendule décide de la durée de chaque oscillation. Un long pendule oscille plus lentement, donc les battements sont plus espacés et la roue tourne plus lentement. Essaie Court, puis Long, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que la bande de dents et les deux bras sur leur tige. Le pendule, les piliers, le socle, l’arbre sous la roue et les dimensions sont inventés, et le poids qui fait tourner la roue est omis. Les bras sont un peu plus courts que Brown ne les dessine, pour que chaque dent soit retenue à temps. Il faut donner une impulsion au pendule pour démarrer, comme dans une vraie horloge. Le frottement qui garde l’oscillation régulière est une simple estimation.",
  values: { " a min": " par minute" },
  text: "Un échappement d’horloge à l’ancienne."
});
