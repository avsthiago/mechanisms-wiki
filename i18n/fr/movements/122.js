M507.tr(122, {
  title: "Deux engrenages à manivelle et une barre",
  lede: "Deux engrenages de tailles différentes tournent ensemble. Une courte cheville sur chaque engrenage pousse une tige, et les deux tiges poussent une même barre de liaison droite. Une barre fixée au milieu de cette barre de liaison glisse d’un côté à l’autre. Ses courses n’ont pas toutes la même longueur, car les deux chevilles tirent ensemble à certains moments et l’une contre l’autre à d’autres.",
  alt: "Une grande roue dentée au-dessus d’une plus petite, engrenées ensemble. Chacune a une cheville près de son bord. Une tige va de chaque cheville aux deux bouts d’une barre de liaison droite, à droite. Une barre fixée au milieu de la barre de liaison dépasse vers la droite.",
  parts: {
    drive: { name: "Engrenage menant", note: "Le plus grand engrenage, en haut. Il fait tourner l’engrenage mené, et il a près de son bord une cheville qui pousse une tige." },
    driven: { name: "Engrenage mené", note: "Le plus petit engrenage. Il tourne plus vite et dans l’autre sens. Sa cheville pousse la deuxième tige. Regarde la bande rouge." },
    link: { name: "Boutons de manivelle, bielles et barre de liaison", note: "Un bouton de manivelle sur chaque engrenage entraîne une bielle. Les deux bielles tiennent les bouts d’une barre de liaison droite, qui bascule quand elles poussent." },
    bar: { name: "Barre coulissante", note: "Elle est fixée au milieu de la barre de liaison et ne peut que glisser de côté entre deux guides. La bande rouge montre de combien elle a bougé." }
  },
  controls: { wr: { label: "Cheville sur l’engrenage mené", options: { "12": "Près du centre", "18": "Au milieu", "24": "Près du bord" } } },
  readouts: { up: "Engrenage menant", lo: "Engrenage mené", bar: "Barre" },
  how: [
    "Fais tourner les engrenages et les deux chevilles décrivent des cercles. Chaque cheville pousse sa tige, et les deux tiges font basculer la barre de liaison. La barre fixée au milieu de la barre de liaison ne peut pas basculer, donc elle glisse d’un côté à l’autre.",
    "Les engrenages sont de tailles différentes, donc ils ne tournent pas ensemble un tour pour un tour. La cheville de l’engrenage mené prend un peu d’avance sur l’autre à chaque tour. Les chevilles se rencontrent donc différemment à chaque fois, et la longueur des courses de la barre change. Il faut plusieurs tours avant que le motif se répète.",
    "Essaie les trois places de la cheville sur l’engrenage mené. Regarde comment les courses de la barre deviennent plus longues ou plus courtes."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque derrière les engrenages, le socle, les guides de la barre, le nombre de dents, la longueur des tiges et de la barre de liaison, et l’épaisseur de chaque pièce ont été inventés. Les chevilles ont été placées plus près des centres que sur le dessin, pour que les tiges ne se bloquent jamais pendant un tour complet. Le choix de la place de la cheville a été ajouté pour montrer ce qu’il change.",
  text: "La rotation des deux engrenages droits, avec des boutons de manivelle attachés, produit une translation alternative variable de la barre horizontale."
});
