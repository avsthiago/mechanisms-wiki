M507.tr(313, {
  title: "Échappement de chronomètre à ressort d’arrêt",
  lede: "C’est l’échappement d’un chronomètre de marine, une horloge très exacte qu’on utilisait autrefois pour trouver la position d’un navire en mer. Un petit arrêt, sur un levier élastique, retient la roue d’échappement. Le balancier la libère un instant, reçoit une poussée, puis oscille tout seul.",
  alt: "Une roue à dents en dents de scie. Au-dessus, à droite, il y a un galet rond avec un petit bloc qui dépasse, sur l’axe d’un balancier oscillant. Un long levier mince se dresse à droite de la roue, fixé dans un bloc à son pied. Un petit arrêt sur le levier retient une dent. Une seconde lame, plus mince, longe le levier, passe sous un crochet à son bout du haut et arrive presque à l’axe du balancier.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Le ressort moteur, qu’on ne voit pas, essaie sans cesse de la faire tourner dans le sens des aiguilles d’une montre. Regarde le point rouge pour la voir avancer d’une dent à la fois." },
    detent: { name: "Levier et arrêt", note: "Un levier élastique fixé à son pied. Le petit arrêt sur son côté bloque une dent de la roue. Un crochet à son bout du haut passe par-dessus le ressort mince." },
    thin: { name: "Ressort de passage", note: "Une lame faible fixée sur le levier. Son bout dépasse le crochet. Poussée vers le levier, elle l’entraîne avec elle. Poussée dans l’autre sens, elle plie toute seule." },
    balance: { name: "Balancier", note: "Une roue qui oscille dans un sens, puis dans l’autre. Sur son axe, il y a un gros galet avec un bloc que la roue pousse, et un petit ergot qui effleure le ressort de passage." },
    spring: { name: "Ressort de balancier", note: "Une lame enroulée, fixée au bâti par son bout extérieur et au balancier par son bout intérieur. Elle ramène toujours le balancier vers le milieu." }
  },
  controls: { spring: { label: "Ressort de balancier", options: { s: "Souple", m: "Moyen", h: "Raide" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "La roue d’échappement essaie toujours de tourner. Une dent repose sur le petit arrêt du levier, donc la roue ne peut pas bouger. Pendant la plus grande partie de son oscillation, le balancier ne touche rien du tout.",
    "Quand le balancier oscille dans le sens inverse des aiguilles d’une montre, le petit ergot près de son axe accroche le bout du ressort de passage et le presse contre le crochet. Le levier doit bouger aussi, et l’arrêt lâche sa dent. La roue saute en avant. Une autre dent, qui attendait à côté du gros galet, heurte le bloc du galet et donne une poussée au balancier. Le levier revient en temps voulu pour retenir la dent suivante.",
    "Au retour, l’ergot ne fait que plier le ressort de passage loin du levier et glisse devant. Rien n’est libéré, donc la roue avance d’une dent tous les deux battements. Le ressort de balancier donne le rythme. Essaie Souple, puis Raide, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le balancier avec son ressort spiral, la plaque du fond, le nombre de dents et les dimensions sont inventés. Le levier est droit ici et arqué dans le dessin, et le ressort de passage pointe droit vers l’axe du balancier. Les deux ressorts sont montrés comme des lames raides sur des charnières, le levier à son pied et le ressort de passage au crochet, au lieu de plier sur toute leur longueur. Le ressort moteur est omis et sa poussée sur la roue est supposée régulière. Les pièces se heurtent et glissent l’une sur l’autre sans frotter, et seuls le balancier et la roue sont un peu ralentis.",
  values: { " a min": " par min" },
  text: "Échappement de chronomètre, sous la forme qu’on construit couramment aujourd’hui. Quand le balancier tourne dans le sens de la flèche, la dent V du verge presse le ressort de passage contre le levier, repousse le levier de côté et dégage l’arrêt de la dent de la roue d’échappement. Quand le balancier revient, la dent V repousse de côté le ressort de passage et passe sans bouger le levier, qui s’appuie alors contre la butée E. P est la seule palette sur laquelle l’impulsion est donnée."
});
