M507.tr(170, {
  title: "Régulateur à bras croisés",
  lede: "Deux lourdes boules s’écartent quand la broche tourne plus vite. Leurs bras se croisent en haut et tirent une tige vers le bas. La tige ferme la soupape de vapeur, donc la machine ne s’emballe pas.",
  alt: "Une broche verticale avec deux boules rondes au bout de bras qui se croisent sur un pivot de la broche. Les bras montent au-delà du pivot. Deux courtes barres de liaison relient leurs bouts du haut à une tige au-dessus. En bas, une paire d’engrenages coniques fait tourner la broche depuis un arbre horizontal.",
  parts: {
    drive: { name: "Broche et engrenages", note: "La machine fait tourner l’arbre horizontal. Une paire d’engrenages coniques fait tourner la broche verticale. Les bras y sont articulés." },
    arms: { name: "Bras croisés", note: "Chaque bras a une boule à un bout. Les bras se croisent à l’articulation. Le long bout de chaque bras monte au-dessus d’elle." },
    balls: { name: "Boules", note: "De lourdes boules. Elles sont lancées vers l’extérieur quand la vitesse monte. Regarde jusqu’où elles s’écartent." },
    links: { name: "Barres de liaison", note: "Deux courtes barres. Elles relient les bouts du haut des bras à la tige." },
    rod: { name: "Tige de soupape", note: "Elle ne tourne pas. Elle glisse de haut en bas. La bande rouge montre de combien elle a bougé. Elle va jusqu’à la soupape de vapeur." }
  },
  controls: { spring: { label: "Ressort sur la tige de soupape", options: { none: "Aucun", light: "Léger", strong: "Fort" } } },
  speed: { label: "Vitesse de la machine", unit: " tr/min" },
  readouts: { ang: "Boules écartées", rod: "Tige descendue" },
  how: [
    "La machine fait tourner la broche par deux engrenages coniques. Les deux boules tournent avec elle. Les boules qui tournent veulent s’échapper vers l’extérieur, et elles s’écartent de la broche.",
    "Les bras se croisent à l’articulation. Donc quand les boules s’écartent, les autres bouts des bras se rapprochent. Deux courtes barres de liaison relient ces bouts à la tige. La tige est tirée vers le bas, et la soupape de vapeur se ferme un peu. Quand la machine ralentit, les boules retombent, la tige remonte et la soupape s’ouvre.",
    "Monte le curseur de vitesse et regarde les boules et la tige. En dessous d’une certaine vitesse, les boules pendent simplement. Essaie ensuite un ressort plus fort sur la tige. Les boules ont besoin de plus de vitesse pour la déplacer."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bâti, les paliers, la taille des engrenages, le poids des boules, le ressort de la tige et le bout du haut de la tige ont été inventés. Des butées empêchent les boules de se toucher et de monter trop haut. La barre courbe du dessin est faite de deux moitiés qui glissent l’une devant l’autre. La soupape n’est pas montrée. La rotation est dessinée quatre fois plus lentement que la vitesse affichée, pour que ton œil puisse la suivre. Les boules s’écartent comme elles le feraient à la vraie vitesse.",
  values: {},
  text: "Une autre forme de régulateur de machine à vapeur. Au lieu que les bras soient reliés à une coulisse travaillant sur une broche, ils se croisent et sont prolongés vers le haut au-delà de leur croisement et reliés à la tige de soupape par deux courtes barres de liaison."
});
