M507.tr(106, {
  title: "Came à rainure, première forme",
  lede: "Une rainure fait le tour de l’extérieur d’un tambour qui tourne, en penchant d’un côté puis de l’autre et en revenant. Une cheville sur une tige coulissante se trouve dans la rainure. La tige glisse en va-et-vient le long du tambour à une vitesse constante dans chaque sens, une fois à chaque tour.",
  alt: "Un large tambour sur un arbre horizontal, vu de face. Une rainure lisse serpente sur sa face comme un S doux. Au-dessus, une tige droite glisse dans deux guides suspendus, et un court bras de la tige se termine par une cheville qui se trouve dans la rainure en haut du tambour.",
  parts: {
    drum: { name: "Tambour à rainure", note: "Un large tambour qui tourne sur son arbre. La rainure taillée autour de son extérieur est la seule chose qui déplace la tige." },
    pin: { name: "Cheville", note: "Une courte cheville qui entre dans la rainure. Regarde-la : elle glisse le long du tambour puis revient une fois à chaque tour." },
    rod: { name: "Tige coulissante", note: "Elle passe dans deux guides au-dessus du tambour. La cheville la fait aller et venir, d’un côté à l’autre." }
  },
  controls: { stroke: { label: "Distance parcourue par la tige", options: { "12": "Courte", "20": "Moyenne", "30": "Longue" } } },
  readouts: { pos: "Position de la tige", vel: "Vitesse de la tige" },
  how: [
    "Regarde la cheville. Le tambour tourne, et la rainure glisse en dessous. La rainure penche d’un côté, donc sa paroi pousse la cheville sur le côté. La cheville pousse la tige. Après un demi-tour, la rainure a penché aussi loin qu’elle peut, et la tige est au bout de sa course.",
    "Ensuite la rainure penche en sens inverse, et l’autre paroi ramène la cheville. La rainure est taillée pour que la tige avance de la même distance à chaque seconde de rotation. La vitesse affichée reste la même tout du long, et seul son signe change. Elle ne fléchit qu’un instant à chaque bout, là où la tige fait demi-tour.",
    "Il n’y a pas besoin de ressort, parce que la cheville ne peut pas sortir de la rainure. Essaie Courte, Moyenne et Longue. Un trajet plus long oblige la tige à aller plus vite pour le parcourir en un même tour."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La cheville, le bras, la tige, les deux guides, le plafond, les supports d’arbre et le socle sont inventés. La profondeur et la largeur de la rainure aussi. La rainure a la forme qui fait avancer la cheville à vitesse constante, sauf un court virage en douceur à chaque bout. Le choix de la course a été ajouté pour montrer comment la vitesse change.",
  text: "Mouvement rectiligne alternatif uniforme, produit par la rotation de cames à rainure."
});
