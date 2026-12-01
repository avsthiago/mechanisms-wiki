M507.tr(184, {
  title: "Commande à main à quadrants, piston en haut",
  lede: "Deux leviers commandent les soupapes à vapeur d’une grande machine d’épuisement. C’est le moment où le piston arrive en haut de sa course. Deux quadrants lisses gardent maintenant les deux leviers levés, avec la vapeur qui entre au-dessus du piston.",
  alt: "Une tige de piston verticale à gauche, avec deux blocs rouges, celui du haut juste au-dessus du levier du haut. À sa droite, deux leviers sur des moyeux ronds, l’un au-dessus de l’autre. Le levier du haut passe tout droit devant la tige vers la gauche. Deux quadrants plats en forme d’éventail, un sur chaque arbre, se chevauchent entre les moyeux et se retiennent avec de petites chevilles. Sur les arbres, des manivelles suspendent des tiges de soupape à poids ronds qui descendent jusqu’à des guides près du sol.",
  parts: {
    piston: { name: "Tige de piston", note: "Elle monte et descend avec le piston. Regarde les deux taquets rouges : le taquet du bas soulève le levier du bas près du haut, et celui du haut pousse le levier du haut vers le bas près du bas." },
    upper: { name: "Levier du haut et quadrant", note: "Le levier, la manivelle de droite et le quadrant, un éventail plat au bord courbe et lisse, sont tous fixés sur un seul arbre. Quand ce levier est levé, la vapeur entre au-dessus du piston." },
    lower: { name: "Levier du bas et quadrant", note: "Le levier, la manivelle de derrière et le quadrant, un éventail plat au bord courbe et lisse, sont tous fixés sur un seul arbre. Quand ce levier est baissé, la vapeur entre au-dessous du piston." },
    valve: { name: "Tiges de soupape", note: "Elles transmettent le mouvement jusqu’aux soupapes. Chacune a un lourd contrepoids qui rabat le levier dès qu’il est libéré." }
  },
  readouts: { p: "Piston", s: "Vapeur entrant" },
  speed: { label: "Courses", unit: " par min" },
  how: [
    "La tige du piston monte et descend à côté de deux leviers. Elle porte deux blocs rouges appelés taquets. Chaque levier fait tourner un arbre, et une manivelle sur cet arbre monte ou descend une tige de soupape. Chaque arbre porte aussi un quadrant, un éventail plat au bord courbe et lisse.",
    "Ici, le piston vient d’arriver en haut, et les deux leviers sont levés. La cheville du quadrant du bas repose sur le bord courbe de celui du haut, donc le levier du bas ne peut pas tomber. La vapeur entre au-dessus du piston, qui se met à descendre. Près du bas, le taquet du haut pousse le levier du haut vers le bas et coupe la vapeur du dessus. Son bord glisse hors de sous la cheville, le levier du bas tombe, et la vapeur entre au-dessous.",
    "Les bords sont courbés autour de chaque arbre, donc appuyer dessus ne peut pas les faire tourner. C’est ce qui rend le verrou sûr. Mets la vitesse au minimum et regarde chaque cheville glisser sur le bord de l’autre quadrant, puis tomber au bout."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le mur, les guides, les contrepoids et leur point d’attache sont inventés. Les tailles et les formes des quadrants sont des suppositions, et chacun porte une petite cheville qui repose sur l’autre. Brown parle d’un seul taquet. Ici la tige en a deux, un pour chaque levier, si bien qu’elle n’a jamais à dépasser un levier en chemin. Les soupapes ne sont pas montrées, et le piston est poussé par la vapeur de façon simple, sans vraie machine derrière.",
  values: { "Rising": "Monte", "Falling": "Descend", "At top": "En haut", "At bottom": "En bas", "Below": "Dessous", "Above": "Dessus", "Both": "Les deux", "Shut": "Fermée" },
  text: "Représentent une modification des figures 181 et 182, les cliquets diagonaux étant remplacés par deux quadrants."
});
