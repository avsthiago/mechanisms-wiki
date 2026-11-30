M507.tr(471, {
  title: "Marteau pneumatique de Hotchkiss",
  lede: "Une manivelle déplace un cylindre de haut en bas. Le marteau pend à un piston à l’intérieur, retenu seulement par de l’air emprisonné. L’air agit comme un ressort, donc le marteau est lancé vers le bas plus fort que la manivelle seule ne pourrait le pousser.",
  alt: "Un haut bâti étroit au sommet arrondi. À l’intérieur, un court cylindre coulisse de haut en bas entre les côtés, mû par une bielle partant d’une manivelle située derrière. Une tige partant d’un piston dans le cylindre porte une tête de marteau au-dessus d’une enclume posée sur la base.",
  parts: {
    crank: { name: "Manivelle et arbre", note: "Tournée par la machine. Elle entraîne tout le reste." },
    cyl: { name: "Cylindre", note: "Il coulisse de haut en bas entre les côtés du bâti. Il est ouvert sur le devant pour que tu voies le piston et l’air." },
    ham: { name: "Piston et marteau", note: "Rien ne l’attache au cylindre. Il n’est retenu que par l’air au-dessus et en dessous du piston. La tête du marteau est au bout de sa tige." },
    rod: { name: "Bielle", note: "Elle relie la manivelle à l’arrière du cylindre." },
    pin: { name: "Bouton de manivelle", note: "Regarde-le tourner. Il fixe où se trouve le cylindre, mais pas où se trouve le marteau." }
  },
  speed: { label: "Vitesse de la manivelle" },
  readouts: { lo: "Air en dessous", hi: "Air au-dessus", bl: "Dernier coup" },
  closed: "Cylindre",
  how: [
    "La manivelle soulève et abaisse le cylindre. Le marteau n’y est pas attaché. Un petit trou au milieu de la paroi du cylindre laisse entrer l’air, et le piston le bouche en glissant devant.",
    "Quand le cylindre monte, l’air sous le piston est comprimé et soulève le marteau comme un ressort. Quand le cylindre redescend vite, le marteau prend du retard, donc l’air au-dessus du piston est fortement comprimé. Juste après que la manivelle a passé le bas, cet air se détend et lance le marteau sur l’enclume.",
    "Essaie une manivelle lente : le marteau suit simplement et retombe doucement. Essaie ensuite une rapide, et regarde l’air au-dessus du piston et la vitesse du coup. Choisis Fermé pour voir le cylindre comme il est vu de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le cylindre est ouvert sur le devant. Le palier à l’arrière pour l’arbre de la manivelle, la base, l’enclume et toutes les dimensions sont inventés. Le mouvement est calculé d’après le poids du marteau et la poussée de l’air de chaque côté du piston, comprimé comme l’air dans une pompe. Il est ralenti et le ressort d’air est réglé pour convenir à cette faible vitesse. Les points bleus montrent l’air : plus serrés là où il est comprimé.",
  values: { " atm": " atm", " m/s": " m/s", "None yet": "Pas encore" },
  keep: ["atm"],
  text: "Marteau atmosphérique de Hotchkiss ; il tire la force de son coup de l’air comprimé. La tête du marteau, C, est fixée à un piston ajusté dans un cylindre, B, relié par une tige, D, à une manivelle, A, sur l’arbre moteur rotatif. Quand le cylindre monte, l’air qui entre par le trou e est comprimé sous le piston et soulève le marteau. Quand le cylindre descend, l’air qui entre par le trou e est comprimé au-dessus et est mis en réserve pour produire le coup par sa détente instantanée après que la manivelle et la bielle ont passé le point mort bas."
});
