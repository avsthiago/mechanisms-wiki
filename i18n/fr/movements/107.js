M507.tr(107, {
  title: "Came à rainure, seconde forme",
  lede: "Une rainure serpente d’un côté à l’autre autour de l’extérieur d’un tambour qui tourne, comme un serpent. Une cheville sur une tige coulissante se trouve dans la rainure. La tige glisse en va-et-vient le long du tambour plusieurs fois à chaque tour, toujours à une vitesse constante.",
  alt: "Un large tambour sur un arbre horizontal, vu de face. Une rainure monte sur sa face en une rangée de coudes serrés en zigzag, d’un côté à l’autre. Au-dessus, une tige droite glisse dans deux guides suspendus, et un court bras de la tige se termine par une cheville qui se trouve dans la rainure en haut du tambour.",
  parts: {
    drum: { name: "Tambour sinueux", note: "Un large tambour qui tourne sur son arbre. La rainure sinueuse taillée autour de son extérieur est la seule chose qui déplace la tige." },
    pin: { name: "Cheville", note: "Une courte cheville qui entre dans la rainure. Regarde-la : elle glisse le long du tambour puis revient plusieurs fois à chaque tour." },
    rod: { name: "Tige coulissante", note: "Elle passe dans deux guides au-dessus du tambour. La cheville la fait aller et venir, d’un côté à l’autre." }
  },
  controls: { stroke: { label: "Distance parcourue par la tige", options: { "10": "Courte", "16": "Moyenne", "22": "Longue" } } },
  readouts: { pos: "Position de la tige", vel: "Vitesse de la tige" },
  how: [
    "Regarde la cheville. Le tambour tourne, et la rainure glisse en dessous. Chaque tronçon de rainure incliné pousse la cheville d’un côté, et la cheville pousse la tige. À chaque coude de la rainure, la tige s’arrête un instant et fait demi-tour.",
    "La rainure a plusieurs coudes de chaque côté en un tour, donc la tige va à droite puis revient à gauche plusieurs fois pendant que le tambour fait un seul tour. Chaque tronçon est taillé avec la même pente. La tige avance donc à une vitesse constante, et la vitesse affichée ne change que de signe.",
    "Rien ne tire la tige en arrière, parce que la cheville ne peut pas sortir de la rainure. Essaie Courte, Moyenne et Longue. Un trajet plus long demande une rainure plus raide, donc la tige va plus vite à la même vitesse de rotation."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La cheville, le bras, la tige, les deux guides, le plafond, les supports d’arbre et le socle sont inventés. La profondeur et la largeur de la rainure et le nombre de coudes aussi. Brown dessine les coudes comme des courbes douces, et ils le sont aussi ici. Entre les coudes, la rainure est taillée pour que la cheville avance à vitesse constante. Le choix de la course a été ajouté pour montrer comment la vitesse change.",
  text: "Mouvement rectiligne alternatif uniforme, produit par la rotation de cames à rainure."
});
