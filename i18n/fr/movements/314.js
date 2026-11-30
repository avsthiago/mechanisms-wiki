M507.tr(314, {
  title: "Échappement à ancre pour chronomètre",
  lede: "Un balancier oscille de part et d’autre sur un ressort spiral et garde l’heure. Un levier à bascule, avec deux crochets, retient la roue d’échappement immobile entre les oscillations. Quand le levier lâche, une dent de la roue pousse le balancier lui-même, et non le levier.",
  alt: "Une roue à dents pointues et penchées. À sa droite, un levier droit bascule sur une cheville, avec une pièce courbe fixée en travers qui finit par un bout en crochet en haut et en bas. Le haut du levier finit par une petite fourche, juste sous l’axe d’un galet rond en haut à droite. Un doigt sort du galet vers les dents de la roue.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Le ressort moteur de la montre, qu’on ne voit pas, essaie sans cesse de la faire tourner dans le sens des aiguilles d’une montre. Regarde le point rouge pour la voir avancer d’un long pas, puis d’un pas court." },
    anchor: { name: "Levier et palettes", note: "Une seule pièce qui bascule sur une cheville. Ses deux bouts en crochet, appelés palettes, retiennent une dent tour à tour. Ils ne font que retenir. La roue ne les pousse jamais. Le haut du levier est une fourche avec une encoche." },
    balance: { name: "Balancier", note: "Une roue qui oscille dans un sens, puis dans l’autre. Le galet sur son axe porte une cheville qui actionne la fourche, et un doigt. Regarde le doigt rouge recevoir une poussée d’une dent." },
    spring: { name: "Ressort de balancier", note: "Une lame enroulée, fixée au bâti par son bout extérieur et au balancier par son bout intérieur. Elle ramène toujours le balancier vers le milieu." }
  },
  controls: { spring: { label: "Ressort de balancier", options: { s: "Souple", m: "Moyen", h: "Raide" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "La roue d’échappement essaie toujours de tourner, mais une palette du levier se met en travers d’une dent et la retient. Pendant la plus grande partie de chaque oscillation, le balancier ne touche rien du tout.",
    "Quand le balancier oscille dans le sens inverse des aiguilles d’une montre, la cheville de son galet entre dans l’encoche de la fourche et fait basculer le levier. La palette du haut glisse hors de sa dent et la roue est libre. Une dent près du galet accroche le doigt rouge et le fait tourner. Cette poussée entretient l’oscillation du balancier. Puis la palette du bas arrête la roue.",
    "Au retour, la cheville fait de nouveau basculer le levier. La roue ne glisse que sur un court trajet, de la palette du bas à celle du haut, et ne donne aucune poussée. Le balancier reçoit donc une poussée tous les deux battements. Essaie Souple, puis Raide, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le balancier et son ressort spiral, la plaque du fond, le nombre de dents et les dimensions sont inventés. Les deux chevilles qui arrêtent le levier sont dans le dessin. Le doigt du galet est droit ici et courbe dans le dessin. Le ressort moteur est omis et sa poussée sur la roue est supposée régulière. Les pièces se heurtent et glissent l’une sur l’autre sans frotter, et seuls le balancier et la roue sont un peu ralentis.",
  values: { " a min": " par min" },
  text: "Échappement à ancre pour chronomètre. Ici, les palettes A, B et le levier ressemblent à ceux de l’échappement à ancre 296 ; mais ces palettes ne font que bloquer la roue d’échappement, sans donner d’impulsion. L’impulsion est donnée directement par les dents de la roue d’échappement à une palette C fixée au balancier."
});
