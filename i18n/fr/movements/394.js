M507.tr(394, {
  title: "Crémaillère sans fin de Parsons",
  lede: "Un piston à vapeur pousse un long cadre vers l’intérieur et vers l’extérieur. Des dents tout autour de l’intérieur du cadre font tourner un petit engrenage, toujours dans le même sens. Le mouvement de va-et-vient devient donc une rotation régulière, sans manivelle.",
  alt: "Un long cadre plat aux extrémités arrondies, avec des dents tout autour de son ouverture. Un petit engrenage, à l’intérieur de l’ouverture, engrène avec la rangée de dents du haut. Une tige part de l’extrémité droite du cadre et entre dans un cylindre à vapeur transparent qui oscille sur deux pivots.",
  parts: {
    rack: { name: "Crémaillère sans fin", note: "Un cadre avec des dents tout autour de son ouverture et une tige reliée au piston. La vapeur le pousse vers l’intérieur et vers l’extérieur." },
    pinion: { name: "Pignon", note: "Un petit engrenage, appelé pignon, sur un arbre qui reste à la même place. Il tourne toujours dans le même sens. Regarde la bande rouge pour compter ses tours." },
    flanges: { name: "Deux flasques", note: "Deux disques ronds derrière l’engrenage, un grand et un petit. Ils roulent dans une rainure sur le côté du cadre et gardent les dents de l’engrenage en prise." },
    piston: { name: "Piston", note: "La vapeur le pousse d’un bout à l’autre dans le cylindre. Sa tige est fixée au cadre." }
  },
  controls: { dir: { label: "Le pignon tourne", options: { ccw: "Sens inverse des aiguilles", cw: "Sens des aiguilles" } } },
  closed: "Cylindre",
  readouts: { turns: "Pignon", pos: "Piston" },
  how: [
    "La vapeur pousse le piston, et la tige du piston pousse le cadre. Le cadre a des dents tout autour de son ouverture. Le petit engrenage, appelé pignon, se trouve à l’intérieur et engrène avec la rangée du haut.",
    "Quand le cadre avance dans un sens, les dents du haut font tourner le pignon. À la fin de la course, le pignon roule autour de l’extrémité courbe et rencontre la rangée du bas. Maintenant le cadre revient, et les dents du bas font tourner le pignon dans le même sens qu’avant. Pour cela, le cadre doit monter et descendre un peu, donc le cylindre oscille sur deux pivots. Deux flasques derrière le pignon roulent dans une rainure du cadre et empêchent les dents de s’échapper.",
    "Essaie Sens inverse des aiguilles, puis Sens des aiguilles. Regarde dans quel sens le cadre avance pendant que le pignon est sur la rangée du haut. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après la description et le dessin de Brown. Brown ne montre que le cadre, le pignon et la tige. Le cylindre oscillant, ses montants, le palier et le socle, ainsi que toutes les tailles et tous les nombres de dents, ont été inventés. La façon dont les deux flasques se placent dans la rainure est une supposition de notre part : le grand roule contre la paroi extérieure et le petit contre la paroi intérieure. Le pignon est tourné à vitesse constante pour toi. Dans une vraie machine, c’est la vapeur qui pousse.",
  values: { " turns": " tours" },
  text: "Dispositif breveté de C. Parsons pour convertir un mouvement alternatif en mouvement rotatif : une crémaillère sans fin, munie de rainures sur son côté, engrenant avec un pignon à deux flasques concentriques de diamètres différents. Un substitut de la manivelle dans les machines à cylindre oscillant."
});
