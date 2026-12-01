M507.tr(137, {
  title: "Excentrique de détente",
  lede: "Une came bosselée tourne sur un arbre entre deux petits galets. Les galets sont sur un bras fourchu, donc le bras est soulevé et lâché pendant que la came tourne. Une tige sur le bras commande le tiroir d’une machine à vapeur.",
  alt: "Un disque bosselé sur un arbre se trouve entre deux petites roues aux bouts d’un bras en forme de C. Un long bras part du C vers la droite et finit par un anneau, avec une tige qui pend. Une seconde tige pend de la roue du bas.",
  parts: {
    cam: { name: "Came sur l’arbre", note: "Un disque bosselé fixé sur l’arbre. Il est plus large dans certaines directions que dans d’autres. La cheville rouge marque un côté. Regarde-la faire le tour." },
    arm: { name: "Bras fourchu", note: "Un bras en forme de C avec un long bras vers la droite. Il ne peut que monter et descendre, car les tiges en dessous glissent dans des guides." },
    rollers: { name: "Galets", note: "Deux petites roues aux bouts du C. L’une roule sur le dessus de la came et l’autre dessous. Elles ne la lâchent jamais." },
    rod: { name: "Tige de tiroir", note: "Elle pend de l’anneau au bout du long bras. Dans une machine, elle ferait monter et descendre le tiroir." }
  },
  controls: { a: { label: "Forme de la came", options: { "1.5": "Douce", "2.67": "Sommet plat", "5.5": "Bosselée" } } },
  readouts: { y: "Hauteur du bras", v: "Vitesse du bras" },
  how: [
    "L’arbre fait tourner la came. La came n’est pas ronde, donc elle pousse sur les deux galets en passant. Regarde la cheville rouge.",
    "Un galet est au-dessus de la came et l’autre en dessous. L’écart entre eux est exactement aussi large que la came, donc les deux galets la touchent tout le tour. Quand la partie large monte, elle soulève le bras. Quand elle descend, le bras retombe. Les tiges en dessous glissent dans des guides, donc le bras va tout droit de haut en bas et jamais de côté.",
    "Les bosses font accélérer et ralentir le bras pendant son mouvement. Essaie Douce, Sommet plat et Bosselée, et regarde la vitesse du bras."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les guides, le support derrière l’arbre, la seconde tige sous le galet du bas, le socle et les dimensions ont été inventés. La tige de tiroir de Brown sort du bord du dessin. La came est façonnée pour que sa largeur ne change jamais, ce qui garde les deux galets en contact. Les trois formes de came ont été ajoutées pour comparer.",
  text: "Excentrique de détente utilisé en France pour commander le tiroir d’une machine à vapeur. L’excentrique est fixé sur l’arbre de manivelle, et communique le mouvement au bras vibrant fourchu, au bas duquel la tige du tiroir est attachée."
});
