M507.tr(396, {
  title: "Échappement à ancre et levier de Reed",
  lede: "Un balancier oscille d’un côté à l’autre sur un ressort spiral et mesure le temps. Un levier tient la roue d’échappement immobile entre deux oscillations. Le balancier reçoit une poussée à chaque oscillation : dans un sens par le levier, dans l’autre directement par une dent de la roue.",
  alt: "Un grand balancier à gauche. Une roue plus petite, aux dents pointues et penchées, à droite, déborde sur son bord. Un levier droit traverse le milieu de la roue dentée. Son extrémité gauche est une petite fourchette près d’un plateau sur l’axe du balancier. Son extrémité droite oscille sur un pivot et porte une pièce courbe dont la pointe en crochet passe au-dessus et au-dessous de la roue.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Le ressort moteur de la montre, non représenté, essaie toujours de la faire tourner dans le sens des aiguilles. Regarde le point rouge avancer en deux temps, l’un plus long que l’autre." },
    anchor: { name: "Levier et palettes", note: "Une seule pièce qui oscille sur un pivot. Ses deux pointes en crochet, appelées palettes, retiennent une dent à tour de rôle. La palette du haut ne fait que retenir. Celle du bas a un bout incliné sur lequel une dent peut pousser. L’extrémité éloignée du levier est une fourchette avec une encoche." },
    balance: { name: "Balancier", note: "Une roue qui oscille dans un sens puis dans l’autre. Le plateau sur son axe porte une cheville rouge qui actionne la fourchette, et un long doigt avec un point rouge. Regarde une dent pousser le doigt à une oscillation, puis la fourchette pousser la cheville à la suivante." },
    spring: { name: "Ressort spiral", note: "Une lame enroulée, fixée au bâti par son extrémité extérieure et au balancier par son extrémité intérieure. Elle ramène toujours le balancier vers le milieu." }
  },
  controls: { spring: { label: "Ressort du balancier", options: { s: "Souple", m: "Moyen", h: "Raide" } } },
  readouts: { beat: "Battements", swing: "Amplitude" },
  how: [
    "La roue d’échappement essaie toujours de tourner, mais une palette du levier se met sur le chemin d’une dent et la retient. Pendant la plus grande partie de chaque oscillation, le balancier ne touche rien du tout.",
    "Quand le balancier oscille dans le sens inverse des aiguilles, la cheville rouge de son plateau heurte l’encoche de la fourchette et fait basculer le levier. La palette du haut glisse hors de sa dent et la roue est libre. Une dent près du plateau attrape le doigt et pousse le balancier. Ensuite la palette du bas arrête la roue.",
    "Au retour, la cheville fait basculer le levier dans l’autre sens. Le bout de la palette du bas est incliné. Quand la dent glisse dessus, elle pousse le levier, et la fourchette pousse la cheville. Le balancier est donc poussé aux deux oscillations, et la roue n’est libérée qu’une seule fois pour chaque poussée. Essaie Souple, puis Raide, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le ressort spiral, la plaque arrière, le nombre de dents et les tailles ont été inventés. Le balancier est plus près de la roue d’échappement que sur le dessin, et le doigt de son plateau est plus long et droit, pour qu’une dent puisse l’atteindre. Les deux chevilles qui arrêtent le levier figurent sur le dessin. Le ressort moteur est laissé de côté et sa poussée sur la roue est supposée constante. Les pièces se heurtent et glissent les unes sur les autres sans frotter, et seuls le balancier et la roue sont un peu ralentis.",
  values: { " a min": " par min" },
  text: "Échappement à ancre et levier de G. P. Reed, breveté, pour montres. Le levier est appliqué en combinaison avec un échappement de chronomètre de telle façon que toute l’impulsion donnée au balancier dans un sens est transmise par le levier, et que toute l’impulsion dans le sens opposé est transmise directement à la palette d’impulsion du chronomètre, bloquant et débloquant la roue d’échappement une seule fois à chaque impulsion donnée par ladite roue."
});
