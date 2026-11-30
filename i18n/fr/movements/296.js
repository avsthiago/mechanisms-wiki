M507.tr(296, {
  title: "Échappement à ancre",
  lede: "Une montre mesure le temps avec une petite roue qui oscille d’avant en arrière sur un ressort enroulé. Chaque oscillation fait basculer un levier, et le levier laisse la roue d’échappement avancer d’une demi-dent. Presque toutes les montres à remontage fonctionnent ainsi.",
  alt: "Une roue à dents pointues et penchées. Au-dessus, une pièce plate bascule sur une cheville, avec un bout en crochet qui pend dans les dents de chaque côté. Un bras de la pièce part vers la gauche et se termine par une petite fourchette. La fourchette entoure une cheville fixée à un petit disque, placé sur l’axe d’une plus grande roue oscillante munie d’un ressort spiral.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Le ressort moteur de la montre, non montré, cherche toujours à la faire tourner dans le sens des aiguilles d’une montre. Regarde le point rouge pour la voir avancer par petits pas." },
    anchor: { name: "Ancre et levier", note: "Une seule pièce plate qui bascule sur une cheville. Ses deux bouts en crochet, appelés palettes, retiennent une dent tour à tour. Son long bras, le levier, se termine par une fourchette à encoche." },
    balance: { name: "Balancier", note: "Une roue qui oscille dans un sens, puis dans l’autre. Le petit disque sur son axe porte une cheville. Regarde la cheville rouge entrer dans l’encoche de la fourchette une fois à chaque oscillation." },
    spring: { name: "Ressort spiral", note: "Une lame enroulée, fixée au bâti par son bout extérieur et au balancier par son bout intérieur. Elle ramène toujours le balancier au milieu." }
  },
  controls: { spring: { label: "Ressort spiral", options: { s: "Souple", m: "Moyen", h: "Raide" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "La roue d’échappement cherche toujours à tourner, mais l’ancre ne la laisse pas faire. Une palette se place sur le chemin d’une dent et la retient. Pendant la plus grande partie de chaque oscillation, le balancier ne touche rien du tout.",
    "Au milieu de l’oscillation, la cheville rouge entre dans l’encoche de la fourchette et fait basculer le levier. Cela dégage la palette de sa dent. Le bout de la palette est incliné, donc, quand la dent glisse, elle pousse l’ancre encore plus dans le même sens. Maintenant la fourchette donne un petit coup à la cheville, ce qui entretient l’oscillation du balancier. L’autre palette est alors tombée et retient la dent suivante.",
    "Le balancier et son ressort donnent le rythme, comme un poids qui rebondit au bout d’un ressort. Un ressort raide ramène le balancier plus fort, donc il oscille plus vite et la montre bat plus vite. Essaie Souple, puis Raide, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le balancier et son ressort spiral, les deux chevilles qui arrêtent le levier, la plaque du fond et les dimensions sont inventés. Les dents sont droites ici et courbes dans le dessin. Le ressort moteur est omis et sa poussée sur la roue est supposée constante. Les pièces se heurtent et glissent les unes sur les autres sans frotter, et seuls le balancier et la roue sont un peu ralentis.",
  values: { " a min": " par minute" },
  text: "Échappement à ancre. L’ancre ou pièce B, qui porte les palettes, est fixée au levier E, C, dont un bout porte une encoche E. Sur un disque fixé à l’arbre du balancier se trouve une petite cheville qui entre dans l’encoche au milieu de chaque vibration, faisant entrer la palette entre les dents de la roue d’échappement et l’en faisant sortir. La roue donne une impulsion à chacune des palettes alternativement quand elle quitte une dent, et le levier donne une impulsion à la roue du balancier dans des sens opposés alternativement."
});
