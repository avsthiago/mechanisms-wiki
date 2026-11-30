M507.tr(149, {
  title: "Cames et leviers",
  lede: "Deux cames ovales tournent ensemble sur un seul arbre. Chacune pousse un long levier de haut en bas, et le levier fait bouger une tige. L’arbre tourne sans cesse, pendant que les tiges glissent de haut en bas.",
  alt: "Deux longs leviers fixés à un bout sur une cheville à gauche. À l’autre bout, chaque levier a une petite roue qui repose sur une came ovale. Une came ovale haute et une came ovale large sont sur le même arbre. Près de la cheville, une tige verticale pend de chaque levier et glisse dans deux guides.",
  parts: {
    cam: { name: "Cames ovales", note: "Deux plaques ovales sur un seul arbre. L’arbre n’est pas au milieu de chaque ovale, donc le bord s’écarte et se rapproche en tournant." },
    lever: { name: "Leviers", note: "Chaque levier oscille sur une cheville à son bout gauche. Il repose sur sa came par son propre poids, donc il monte et descend avec le bord de la came." },
    roller: { name: "Roues", note: "Une petite roue au bout de chaque levier. Elle roule le long de la came. Regarde-la : elle monte et descend une fois par tour." },
    rod: { name: "Tiges", note: "Chaque tige pend de son levier et glisse tout droit de haut en bas dans deux guides. Le levier oscille sur un arc, donc la cheville de la tige glisse dans une fente du levier." }
  },
  controls: { oval: { label: "Forme des cames", options: { "0.35": "Presque rondes", "1": "Moyennes", "1.3": "Allongées" } } },
  readouts: { up: "Tige du haut", lo: "Tige du bas" },
  how: [
    "Regarde la roue de chaque levier. Elle est posée sur le bord d’une came ovale. L’arbre est décalé d’un côté de chaque ovale, donc quand la came tourne, son bord monte et descend sous la roue.",
    "Quand le bord monte, il soulève la roue et le levier monte. Quand le bord descend, le levier retombe par son propre poids. La tige pend du levier, donc elle monte et descend avec lui. Les deux cames pointent dans des directions différentes, donc les deux tiges ne bougent pas ensemble.",
    "En tournant dans un sens à vitesse constante, on obtient des tiges qui montent et descendent, encore et encore. Essaie Presque rondes, Moyennes et Allongées, et regarde de combien chaque tige bouge."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les dimensions, les formes exactes des ovales, l’arbre, la cheville, la plaque du fond, les guides et le socle ont été inventés. Les deux cames sont côte à côte sur l’arbre pour que chaque levier ait la sienne. Les leviers ne sont tenus contre les cames que par leur poids. Brown dessine les tiges comme si elles étaient fixées aux leviers, mais une tige qui reste droite ne peut pas être fixée à un levier qui oscille sur un arc, donc la cheville de chaque tige glisse dans une fente. La hauteur des leviers est calculée exactement d’après la forme des cames. Avec les cames allongées, le bord monte parfois à côté de la roue, et le levier repose alors un instant sur la came. Le choix de la forme des cames a été ajouté pour comparer.",
  text: "Un mouvement circulaire uniforme converti, par les cames agissant sur les leviers, en mouvements rectilignes alternatifs des tiges attachées."
});
