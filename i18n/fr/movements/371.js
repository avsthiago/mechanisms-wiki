M507.tr(371, {
  title: "Roue à rappel",
  lede: "Un petit engrenage tourne régulièrement dans un sens, et pourtant la grande roue fait presque un tour complet dans un sens puis revient en arrière. La roue a des dents sur sa face avant et sur sa face arrière, et une coupure dans sa jante laisse le petit engrenage passer d’une face à l’autre.",
  alt: "Une grande roue verticale. Quatre rayons courbes portent un large tambour, et une mince plaque relie le tambour à une jante large. La jante porte des dents sur ses deux faces et est coupée en bas à gauche. Un petit engrenage sur un arbre horizontal s’engrène avec les dents de la face avant, à gauche. Une cheville au bout intérieur du pignon court dans une rainure en boucle autour d’un tambour au milieu de la roue. L’arbre sort par un palier qui glisse entre deux rails, jusqu’à une manivelle.",
  parts: {
    pinion: { name: "Pignon", note: "Le petit engrenage. Il tourne toujours dans le même sens. Une cheville à son bout intérieur court dans la rainure, donc ses dents restent dans les dents de l’une ou l’autre face." },
    wheel: { name: "Roue à rappel", note: "La grande roue. Sa jante a des dents sur les deux faces, et les dents font le tour des deux bouts de la jante à la coupure. Une mince plaque au milieu relie la jante au tambour de guidage, et les rayons relient le tambour au moyeu. Regarde la marque rouge pour suivre la roue quand elle va dans un sens puis revient." },
    slide: { name: "Palier coulissant", note: "Le bloc dans lequel tourne l’arbre du pignon. Il glisse d’avant en arrière entre deux rails, donc le pignon peut passer de l’avant de la jante à l’arrière. La rainure décide où il va." },
    guide: { name: "Tambour de guidage", note: "Fixé à la roue à l’intérieur de la jante. Une rainure fermée court le long de sa face avant, fait le tour d’un bout de la coupure, longe sa face arrière et fait le tour de l’autre bout. La cheville du bout du pignon y court." },
    crank: { name: "Manivelle", note: "La poignée qui fait tourner le pignon. Dans une vraie machine, un moteur ferait cela." }
  },
  readouts: { in: "Pignon", out: "Roue", face: "Le pignon est" },
  how: [
    "Tourne la manivelle et le petit engrenage, appelé pignon, tourne avec elle. Son arbre pointe vers le milieu de la roue, donc ses dents rencontrent les dents dressées sur la face de la jante. Sur l’image, il est sur la face avant et pousse la roue.",
    "Quand la coupure de la jante arrive, le pignon roule autour du bout denté de la jante et passe par la coupure. Il est alors derrière la jante, sur la face arrière. Le même mouvement pousse maintenant la roue dans l’autre sens. Une cheville au bout du pignon court dans une rainure de la roue. La rainure tient le pignon à la bonne profondeur sur chaque face et le conduit autour du bout de la jante.",
    "Regarde l’indication de la roue quand le pignon passe par la coupure. La roue ralentit, s’arrête et repart en arrière. Un signe moins veut dire l’autre sens."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La manivelle, le palier coulissant, le montant, la base, les dimensions et le nombre de dents ont été inventés. Brown ne dit pas ce qui fait passer le pignon d’une face à l’autre. Ici, une rainure sur un tambour à l’intérieur de la jante guide une cheville au bout du pignon, comme sur d’autres roues à dents des deux côtés. Les dents autour des deux bouts de la jante sont un peu penchées, plus minces et plus courtes, pour que le pignon les rencontre bien en tournant.",
  values: { "in front": "devant", "behind": "derrière", "crossing": "en passage" },
  text: "Modification du mouvement de la roue à rappel. La grande roue est dentée sur ses deux faces, et un mouvement circulaire alternatif est produit par la révolution uniforme du pignon, qui passe d’un côté de la roue à l’autre par une ouverture à gauche de la figure."
});
