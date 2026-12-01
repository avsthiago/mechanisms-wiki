M507.tr(85, {
  title: "Bocard à minerai",
  lede: "Une lourde tige dressée est soulevée par des bras courbes sur un arbre qui tourne, puis lâchée. Elle tombe par son propre poids et frappe la roche en dessous. Des moulins comme celui-ci écrasaient autrefois le minerai pour en sortir le métal.",
  alt: "Un haut bâti au dos courbe. À sa gauche, une tige dressée avec un lourd pied en forme de cloche glisse dans deux guides. Un petit bloc dépasse de la tige, et deux bras courbes sur un arbre à côté s’accrochent à tour de rôle sous le bloc.",
  parts: {
    shaft: { name: "Arbre moteur et levées", note: "L’arbre tourne tout le temps. Ses bras courbes, appelés levées, s’accrochent sous le bloc de la tige et la soulèvent." },
    stamp: { name: "Pilon", note: "Une lourde tige avec un pied épais. Elle glisse de haut en bas dans deux guides du bâti." },
    tappet: { name: "Bloc de levée", note: "Un bloc fixé à la tige, appelé taquet. Regarde la levée glisser dessous, le soulever, puis s’échapper." },
    die: { name: "Enclume", note: "Le bloc dur sur lequel retombe le pilon. Le minerai à écraser repose dessus." }
  },
  controls: { n: { label: "Levées sur l’arbre", options: { "1": "Une", "2": "Deux", "3": "Trois" } } },
  readouts: { t: "Arbre", b: "Coups" },
  how: [
    "L’arbre tourne dans le sens des aiguilles d’une montre. Une levée arrive sous le bloc de la tige et soulève tout le pilon. Puis le bout de la levée s’échappe de sous le bloc.",
    "Plus rien ne retient le pilon, donc il tombe par son propre poids et frappe l’enclume avec un grand bruit. Il reste là jusqu’à l’arrivée de la levée suivante. Le bord de la levée est courbe pour pousser tout droit vers le haut à un rythme régulier, sans pousser la tige de côté.",
    "Chaque levée donne un coup à chaque tour de l’arbre. Essaie une levée, puis trois, et compte les coups en un tour."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’enclume, le palier qui tient l’arbre, la forme des levées, les tailles et le poids du pilon ont été inventés. Le bloc est placé devant la tige pour que les levées puissent passer à côté. Une et trois levées ont été ajoutées pour comparer.",
  values: { " turns": " tours" },
  text: "Un mouvement rectiligne alternatif intermittent est donné à la tige, A, par la rotation continue de l’arbre portant les deux cames ou levées, qui agissent sur la saillie, B, de la tige et la soulèvent ainsi. La tige retombe par son propre poids. Utilisé pour les bocards ou pulvérisateurs à minerai, et pour les marteaux."
});
