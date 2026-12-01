M507.tr(204, {
  title: "Contact de roulement sur arbres obliques",
  lede: "Deux rouleaux en forme de bobines de fil sont sur des arbres qui se croisent en biais sans se rencontrer. Ils se touchent le long d’une ligne droite, donc l’un peut faire tourner l’autre sans aucune dent. Des rouleaux comme ceux-ci relient des arbres qui pointent dans des directions différentes.",
  alt: "Deux longs rouleaux, minces au milieu et larges aux bouts, posés l’un en travers de l’autre en biais. Le rouleau du haut appuie sur celui du bas le long d’une ligne droite. Chacun a un court arbre à chaque bout, tenu dans un anneau sur un montant. Une bande rouge court en ligne droite le long de chaque rouleau.",
  parts: {
    drive: { name: "Rouleau du haut", note: "C’est lui qui entraîne. Il est le plus mince au milieu et s’élargit vers les deux bouts." },
    driven: { name: "Rouleau du bas", note: "Tourné par le rouleau du haut là où les deux se touchent. Son arbre croise l’arbre du haut en biais." },
    stripe: { name: "Bandes rouges", note: "Chaque rouleau a une bande rouge. Bien que les rouleaux soient courbes, les bandes sont parfaitement droites. Regarde-les se rencontrer et se poser l’une le long de l’autre." }
  },
  controls: { size: { label: "Rouleaux", options: { same: "De même taille", diff: "De tailles différentes" } } },
  readouts: { in: "Haut", out: "Bas" },
  how: [
    "Fais tourner le rouleau du haut et celui du bas tourne dans l’autre sens. Leurs arbres se croisent en biais et ne se rencontrent jamais. Pourtant les deux rouleaux se touchent tout le long d’une ligne droite, d’un bout à l’autre.",
    "C’est possible grâce à leur forme, appelée hyperboloïde. Elle a l’air courbe, mais on peut la faire entièrement de lignes droites posées en biais autour de l’arbre. La bande rouge est l’une de ces lignes. Là où les rouleaux se touchent, une ligne droite de chacun repose le long d’une ligne de l’autre. Le frottement sur cette ligne entraîne le rouleau du bas.",
    "Quand les rouleaux ont la même taille, les deux tournent à la même vitesse. Choisis De tailles différentes. Maintenant le rouleau mince tourne presque deux fois plus vite que l’épais. Regarde combien de fois chaque bande rouge revient."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les deux rouleaux et les bouts de leurs arbres. Les anneaux et les montants qui tiennent les arbres, la base, l’angle entre les arbres et les tailles sont inventés. Les rouleaux sont ici de vrais hyperboloïdes, donc ils se touchent le long d’une ligne droite entière. De vrais rouleaux de ce genre glissent aussi un peu le long de cette ligne en tournant, ce qui les use. Le choix de tailles différentes a été ajouté pour montrer le changement de vitesse.",
  text: "Une illustration de la transmission du mouvement de rotation d’un arbre à un autre, disposé obliquement par rapport à lui, au moyen d’un contact de roulement."
});
