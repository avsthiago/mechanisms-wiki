M507.tr(302, {
  title: "Échappement à balancier",
  lede: "Une roue avec des dents en dents de scie sur son bord est tirée par un poids. Deux petites plaques, sur une tige qui bascule, accrochent ses dents tour à tour, si bien qu’elle avance pas à pas. Une barre avec une lourde boule à chaque bout est fixée à la tige et ralentit le balancement.",
  alt: "Une large bande vue de côté, avec une rangée de dents en dents de scie sur son bord du haut, posée sur un arbre vertical. Juste au-dessus des dents, une tige pointe droit vers toi et se voit par le bout, comme un petit cercle. Deux courtes plaques plates descendent de la tige en s’écartant, comme un V renversé : l’une atteint les dents du côté proche, l’autre celles du côté éloigné. Derrière la bande, une longue barre est fixée en travers de la tige, avec une grosse boule à chaque bout.",
  parts: {
    wheel: { name: "Roue de champ", note: "Ses dents se dressent sur le bord comme les pointes d’une couronne. Un poids, qu’on ne voit pas, essaie sans cesse de la faire tourner. Les dents les plus proches de toi vont vers la droite. Regarde la dent rouge avancer pas à pas." },
    verge: { name: "Tige et palettes", note: "La tige est posée en travers du haut de la roue et bascule de part et d’autre. Une plaque plate pend dans les dents du côté proche et l’autre dans les dents du côté éloigné. Ces plaques s’appellent des palettes." },
    balance: { name: "Balancier", note: "Une barre avec une boule à chaque bout, fixée à la tige. Elle est lourde, lente à démarrer et lente à s’arrêter. C’est ce qui fait que chaque battement prend du temps." }
  },
  controls: { rb: { label: "Boules sur la barre", presets: { "60": "Près de la tige", "80": "À mi-chemin", "100": "Aux extrémités" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "Tu regardes le long de la tige qui bascule. Le poids tire la roue de champ, donc les dents les plus proches de toi vont vers la droite et celles du côté éloigné vers la gauche. Une dent proche appuie sur la palette proche et la pousse de côté. Cela fait tourner la tige, qui fait descendre la palette éloignée dans les dents du côté éloigné.",
    "La palette proche remonte jusqu’à ce que sa dent glisse sous le bout. La roue saute en avant, mais aussitôt une dent éloignée tombe sur la palette éloignée. Cette dent repousse la tige dans l’autre sens. Le lourd balancier ne s’arrête pas d’un coup, donc pendant un instant la palette pousse même la roue en arrière. Chaque poussée et chaque glissement font un battement, et la roue avance d’une dent pour deux battements.",
    "Rien ne ramène le balancier vers le milieu. Seul son poids donne le rythme. Avec les boules loin du centre, le balancier est plus dur à faire tourner, donc les battements sont plus espacés. Essaie Près de la tige, puis Aux extrémités, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Brown montre la bande de dents vue de côté, les deux palettes et le balancier. Les montants, le socle et les dimensions sont inventés, et le poids qui fait tourner la roue est omis. Les palettes sont plus écartées que dans le dessin de Brown, et les dents sont plus grandes, avec de petits bouts plats, pour que chaque dent soit retenue à temps. Faire glisser les boules le long de la barre est inventé, même si les anciennes horloges de ce genre se réglaient de façon semblable. Le contact entre les dents et les palettes est calculé dans la vue de face. Les pièces glissent l’une sur l’autre sans frotter, et le frottement qui garde l’oscillation régulière est une simple estimation.",
  values: { " a min": " par min" },
  text: "Échappement à balancier. C est le balancier ; A, B sont les palettes ; et D est la roue d’échappement."
});
