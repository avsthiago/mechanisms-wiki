M507.tr(167, {
  title: "Tambour à rainure en spirale sans fin",
  lede: "Un tambour vertical a une rainure qui en fait tout le tour. La moitié de la rainure monte en pente et l’autre moitié descend. Une cheville sur un bloc coulissant roule dans la rainure, donc le bloc monte et descend une fois à chaque tour du tambour. Brown dit qu’on s’en est servi à la place d’une manivelle dans une machine à vapeur.",
  alt: "Un tambour vertical entre une plaque du haut et une plaque du bas. Une rainure foncée traverse en diagonale sa face avant. À droite, un bloc glisse sur une tige verticale, et une courte cheville rouge va du bloc jusque dans la rainure.",
  parts: {
    drum: { name: "Tambour à rainure", note: "Un tambour vertical qui tourne sur un arbre. Une rainure en fait tout le tour, montant d’un côté et descendant de l’autre, et se rejoint elle-même." },
    pin: { name: "Cheville", note: "Un court ergot qui entre dans la rainure. Regarde-le : il est poussé vers le haut pendant un demi-tour et vers le bas pendant l’autre moitié." },
    carriage: { name: "Bloc coulissant", note: "Un bloc qui glisse de haut en bas sur une tige verticale. Il porte la cheville et ne peut aller que tout droit de haut en bas." }
  },
  controls: { stroke: { label: "Distance parcourue par le bloc", options: { 25: "Courte", 40: "Moyenne", 55: "Longue" } } },
  readouts: { pos: "Hauteur du bloc", vel: "Vitesse du bloc" },
  how: [
    "Regarde la cheville rouge. Le tambour tourne, et la rainure glisse devant elle. Sur l’avant du tambour, la rainure descend vers la droite. À l’arrière, elle remonte. La paroi de la rainure pousse la cheville, et la cheville pousse le bloc.",
    "La rainure n’a pas de fin. Là où la pente descendante finit, elle se retourne et commence la pente montante. Donc le tambour peut continuer de tourner dans le même sens pendant que le bloc monte, puis descend, puis remonte. Chaque trajet prend un demi-tour.",
    "Ça marche aussi dans l’autre sens. Si on pousse le bloc de haut en bas, la cheville appuie sur les parois de la rainure et fait tourner le tambour. C’est ainsi qu’il pourrait remplacer une manivelle. Essaie Courte, Moyenne et Longue. Un trajet plus long veut dire que le bloc doit aller plus vite pour le finir dans le même tour."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les plaques du haut et du bas, l’arbre, la tige verticale, le bloc coulissant et la cheville ont été inventés. La taille du tambour et la profondeur et la largeur de la rainure aussi. Brown ne montre qu’un trait fin pour la rainure. Ici elle est creusée dans le tambour pour que la cheville puisse y entrer. La rainure est dessinée pour que le bloc avance à vitesse constante, avec un court virage doux à chaque bout. Le choix de la distance parcourue par le bloc a été ajouté.",
  values: {},
  text: "Un tambour ou cylindre ayant une rainure en spirale sans fin qui en fait tout le tour ; une moitié de la rainure ayant son pas dans un sens, et l’autre moitié son pas dans le sens opposé. Une cheville portée par une tige à mouvement rectiligne alternatif travaille dans la rainure, et transforme ainsi le mouvement alternatif en mouvement rotatif. On s’en est servi comme substitut de la manivelle dans une machine à vapeur."
});
