M507.tr(93, {
  title: "Manivelle dans une coulisse",
  lede: "Une manivelle fait décrire un cercle à une cheville. La cheville glisse dans une longue rainure d’une coulisse. La coulisse ne monte et ne descend qu’en ligne droite, et elle emporte une tige droite. Il n’y a pas besoin de bielle articulée.",
  alt: "Un disque de manivelle rond avec une cheville rouge, derrière un long cadre horizontal percé d’une rainure. La cheville est dans la rainure. Une tige verticale fixée au cadre passe dans un guide en haut et un autre en bas.",
  parts: {
    disc: { name: "Disque de manivelle", note: "Un disque fixé sur un arbre. La cheville est fixée près de son bord, donc elle décrit un cercle quand l’arbre tourne." },
    pin: { name: "Bouton de manivelle", note: "La cheville rouge qui se trouve dans la rainure. Regarde-la. Elle décrit un cercle et glisse d’un bout à l’autre de la rainure." },
    yoke: { name: "Coulisse à rainure", note: "Un cadre plat avec une longue rainure. La cheville pousse ses côtés vers le haut et vers le bas, mais elle peut glisser librement le long de la rainure." },
    rod: { name: "Tige", note: "Fixée à la coulisse, en haut et en bas. Elle glisse dans deux guides fixes, donc elle ne fait que monter et descendre en ligne droite." }
  },
  controls: { r: { label: "Distance de la cheville à l’arbre", options: { "30": "Près", "48": "Au milieu", "66": "Comme sur le dessin" } } },
  readouts: { y: "Course de la tige" },
  how: [
    "L’arbre tourne, et la cheville rouge décrit un cercle. La cheville est dans la rainure de la coulisse. La rainure est longue et droite, et elle est placée en travers de la direction de la tige.",
    "Quand la cheville monte, elle soulève la coulisse. Quand elle descend, elle l’abaisse. Quand elle va vers la gauche ou vers la droite, elle glisse simplement dans la rainure et ne pousse pas. Donc la tige ne fait que monter et descendre. Elle va le plus vite quand la cheville est à la hauteur de l’arbre, et elle s’arrête un instant en haut et en bas.",
    "La tige parcourt deux fois la distance qui sépare la cheville de l’arbre. Essaie Près, puis Comme sur le dessin, et regarde la course changer."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les guides, la plaque derrière l’arbre, le socle et toutes les dimensions sont inventés. Le disque est dessiné derrière la coulisse pour qu’on voie la cheville dans la rainure. Les autres distances de la cheville ont été ajoutées pour comparer.",
  text: "Mouvement de manivelle, où le bouton de manivelle travaille dans une coulisse à rainure, ce qui dispense de la bielle oscillante ou pitman."
});
