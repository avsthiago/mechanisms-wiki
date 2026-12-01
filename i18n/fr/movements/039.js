M507.tr(39, {
  title: "Soleil et planète",
  lede: "Une tige poussée de haut en bas par une machine fait tourner un arbre sans manivelle. Une roue dentée au bout de la tige roule autour d’une roue dentée de l’arbre. L’arbre fait deux tours chaque fois que la roue de la tige fait un tour autour de lui.",
  alt: "Deux roues dentées égales engrenées. Celle de gauche, la roue solaire, est fixée sur un arbre avec un volant à rayons derrière elle. Celle de droite, la roue planétaire, est fixée au bas d’une longue tige debout. Un bras relie les centres des deux roues. Le haut de la tige glisse dans un guide debout.",
  parts: {
    planet: { name: "Tige et roue planétaire", note: "La roue est fixée au bas de la tige, donc elle ne tourne jamais sur elle-même. Elle s’incline seulement un peu quand la tige se penche. Le haut de la tige glisse de haut en bas dans un guide." },
    sun: { name: "Roue solaire", note: "Fixée sur l’arbre du volant. La roue planétaire roule autour d’elle et l’entraîne. Regarde la bande rouge pour compter ses tours." },
    arm: { name: "Bras", note: "Il relie les centres des deux roues. Il tourne librement sur l’arbre et garde la roue planétaire engrenée pendant qu’elle fait le tour." },
    fly: { name: "Volant d’inertie", note: "Une lourde roue sur le même arbre que la roue solaire. Elle garde l’arbre en rotation régulière entre les poussées de la tige." }
  },
  controls: { size: { label: "Roue planétaire", options: { same: "Pareille au soleil", small: "Moitié moins grande" } } },
  readouts: { arm: "Bras", sun: "Roue solaire" },
  how: [
    "La tige monte et descend, et sa roue est portée autour de la roue solaire. Le bras tient les deux centres ensemble. La tige se penche un peu, mais sa roue ne fait jamais un tour complet sur elle-même.",
    "Imagine la roue planétaire immobile pendant qu’on la porte autour. Ses dents roulent le long de celles du soleil, comme une roue le long d’une route courbe. Un tour complet fait faire un tour à la roue solaire. Le roulement des dents ajoute un tour de plus. Donc la roue solaire fait deux tours à chaque tour.",
    "Regarde les affichages. Avec des roues égales, le soleil fait deux tours pour chaque tour du bras. Essaie Moitié moins grande et compare. Le tour de plus dû au roulement n’est plus qu’un demi-tour."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre les deux roues, le bras et le bas de la tige. L’anneau à fentes autour de la roue solaire est dessiné ici comme un volant derrière les roues. Le guide en haut de la tige, la plaque et le socle, les tailles et le nombre de dents ont été inventés. Dans une vraie machine, la tige pend au bout d’un balancier au lieu d’un guide droit. Le choix de la taille de la roue planétaire a été ajouté pour montrer d’où vient le second tour.",
  values: { " turns": " tours" },
  keep: ["Watt"],
  text: "Mouvement soleil et planète. L’engrenage droit de droite, appelé roue planétaire, est relié au centre de l’autre, ou roue solaire, par un bras qui maintient une distance constante entre leurs centres. James Watt l’employa à la place de la manivelle dans une machine à vapeur, après que l’usage de la manivelle eut été breveté par un autre. Chaque révolution de la roue planétaire, qui est rigidement fixée à la bielle, en donne deux à la roue solaire, qui est calée sur l’arbre du volant."
});
