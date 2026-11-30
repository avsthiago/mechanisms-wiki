M507.tr(205, {
  title: "Roue menée par un pignon à deux dents",
  lede: "Une roue a deux anneaux de chevilles, l’un sur sa face avant et l’autre sur sa face arrière, placés en alternance. Un arbre en dessous porte deux cames, une devant la roue et une derrière. Ensemble, elles fonctionnent comme un engrenage qui n’a que deux dents.",
  alt: "Une grande roue verticale vue de face, avec de longues chevilles qui sortent de sa face avant tout autour de la jante et un second jeu de chevilles sur sa face arrière, placées entre elles. Sous la jante, un arbre porte deux cames en forme d’œuf pointant dans des sens opposés, une devant la roue et une derrière.",
  parts: {
    wheel: { name: "Roue", note: "Elle a un anneau de chevilles sur chaque face. Les chevilles du dos sont à mi-chemin entre celles de devant. Regarde la cheville rouge." },
    front: { name: "Came avant", note: "Une came en forme d’œuf devant la roue. Une fois par tour, elle fait avancer une cheville de devant." },
    back: { name: "Came arrière", note: "La même came derrière la roue, pointant dans l’autre sens. Elle pousse les chevilles du dos, un demi-tour après la came avant." }
  },
  readouts: { out: "Roue", who: "Pousse" },
  how: [
    "L’arbre tourne régulièrement. Sa came avant se lève, attrape une cheville sur le devant de la roue et la fait avancer. Puis la roue se repose un moment. Un demi-tour plus tard, la came arrière monte derrière la roue et pousse une cheville du dos dans le même sens.",
    "Les chevilles du dos sont à mi-chemin entre celles de devant. Chaque came n’a donc à pousser la roue que de la moitié de l’écart entre deux chevilles de devant. Les deux cames se relaient, comme les deux dents d’un tout petit engrenage. La roue tourne bien plus lentement que l’arbre.",
    "Regarde l’indication Pousse. Elle passe par came avant, aucune, came arrière, aucune. Chaque tour de l’arbre fait avancer la roue d’une cheville de devant. Ralentis bien la vitesse et suis la cheville rouge."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La forme des cames, la taille et le nombre de chevilles, les arbres, la plaque et la base sont inventés. Le mouvement de la roue est calculé à partir des contours, donc une came ne fait avancer la roue que de ce qu’elle pousse une cheville, et rien ne passe à travers rien.",
  values: { " rpm": " tr/min", "Front cam": "Came avant", "Back cam": "Came arrière", "Neither": "Aucune" },
  text: "Représente une roue menée par un pignon de deux dents. Le pignon se compose en réalité de deux cames, qui engrènent avec deux séries distinctes de dents sur les côtés opposés de la roue, les dents d’une série alternant en position avec celles de l’autre."
});
