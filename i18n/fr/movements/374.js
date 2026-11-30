M507.tr(374, {
  title: "Pédale, courroie et excentrique",
  lede: "Une pédale, que le pied fait basculer de haut en bas. Une courroie la relie à un disque décentré, appelé excentrique, monté sur un arbre. L’arbre tourne sans cesse. Un lourd volant d’inertie sur l’arbre le fait passer les points morts.",
  alt: "Une longue pédale effilée pivote à son bout droit. Un petit galet qu’elle porte est relié par une courroie sans fin à un grand disque monté hors centre sur un arbre au-dessus. Un cercle en pointillé montre où le disque sera un demi-tour plus tard. Un lourd volant d’inertie se trouve derrière le disque.",
  parts: {
    shaft: { name: "Arbre et volant d’inertie", note: "L’arbre tourne. Le lourd volant qu’il porte entretient la rotation aux moments où la pédale ne tire pas." },
    ecc: { name: "Excentrique", note: "Un grand disque fixé hors de son centre sur l’arbre. La bande rouge le montre en train de tourner. Le cercle en pointillé indique où le disque sera un demi-tour plus tard." },
    band: { name: "Courroie sans fin", note: "Une boucle fermée qui passe autour du disque et du galet. Elle est toujours tendue, donc toujours de la même longueur." },
    treadle: { name: "Pédale", note: "La pédale du pied. Elle pivote autour d’une cheville à son bout droit." },
    roller: { name: "Galet", note: "Une petite roue sur la pédale qui tient le bout du bas de la courroie." }
  },
  controls: { throw: { label: "Décalage du disque par rapport au centre", presets: { "15": "Petit", "33": "Comme sur le dessin", "50": "Grand" } } },
  readouts: { a: "Pédale", y: "Bout du pied" },
  speed: { label: "Vitesse de l’arbre" },
  how: [
    "Regarde le grand disque. Il est fixé sur l’arbre loin de son milieu, donc quand l’arbre tourne, le milieu du disque décrit un cercle. Le cercle en pointillé montre le disque un demi-tour plus tard.",
    "La courroie est une boucle fermée de longueur fixe. Elle reste tendue autour du disque et du galet. Quand le disque monte, le galet est tiré vers le haut. Quand le disque descend, le galet est poussé vers le bas. C’est pourquoi la pédale bascule.",
    "Dans un vrai atelier, c’est l’inverse : un pied pousse la pédale et la courroie fait tourner l’arbre. Quand la pédale et la courroie sont alignées, la poussée ne fait pas tourner, donc le volant continue. Essaie un petit décalage, puis un grand, et regarde de combien la pédale oscille."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Ici, c’est l’arbre qui est tourné et la pédale qui suit, ce qui donne le même mouvement qu’un pied qui pousse. Le volant d’inertie, les supports et les dimensions ont été inventés. La courroie est montrée tendue et ne glisse pas.",
  values: {},
  text: "Mouvement de rotation de l’arbre obtenu à partir d’une pédale au moyen d’une courroie sans fin passant d’un galet de la pédale à un excentrique de l’arbre."
});
