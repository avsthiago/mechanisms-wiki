M507.tr(331, {
  title: "Machine à crosse à coulisse",
  lede: "Le bouton d’une manivelle travaille dans une fente taillée en travers de la crosse. Le bouton glisse le long de la fente et pousse la crosse vers le haut et vers le bas. La crosse coulisse entre deux montants, donc elle ne peut aller qu’en ligne droite.",
  alt: "Un bâti de machine avec deux montants et une poutre en travers au sommet. Un large bloc percé d’une longue fente monte et descend entre les montants. Le bouton de manivelle est dans la fente, et un grand volant se tient derrière.",
  parts: {
    crank: { name: "Volant et manivelle", note: "Une roue lourde sur un arbre, avec un petit bras. Le poids de la roue garde la manivelle en rotation régulière." },
    wrist: { name: "Bouton de manivelle", note: "Le bouton au bout du bras. Regarde-le tourner et glisser d’un côté à l’autre dans la fente." },
    yoke: { name: "Crosse à coulisse", note: "Un large bloc avec une longue fente. Les montants de chaque côté le tiennent, donc il ne fait que monter et descendre." },
    piston: { name: "Tige de piston et piston", note: "Descend de la crosse, traverse la base et entre dans le cylindre." }
  },
  controls: { r: { label: "Rayon de la manivelle", presets: { 14: "Court", 24: "Moyen", 34: "Long" } } },
  readouts: { y: "Crosse", x: "Bouton dans la fente", s: "Course" },
  closed: "Cylindre",
  how: [
    "Le bouton de la manivelle décrit un cercle. La fente a juste la largeur du bouton. Le bouton peut glisser d’un côté à l’autre de la fente, mais il pousse la crosse vers le haut et vers le bas.",
    "Il n’y a pas de bielle, donc rien ne penche et rien ne pousse la crosse sur le côté. La crosse va le plus vite quand le bouton est à la hauteur de l’arbre. Elle s’arrête un instant quand le bouton est au point le plus haut et au point le plus bas.",
    "Essaie un rayon court, puis un long. Regarde jusqu’où va la crosse et de combien le bouton glisse dans la fente. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le cylindre, son couvercle, la base, la poutre qui porte l’arbre, le bras de manivelle et toutes les dimensions ont été inventés. Les croix de renfort entre les montants sont omises pour qu’on voie la manivelle. Le cylindre est transparent pour qu’on voie le piston.",
  text: "Une machine à mouvement de manivelle comme celui représenté en 93 et 279 de ce tableau, le tourillon du bouton de manivelle travaillant dans une crosse à coulisse, A. Cette crosse travaille entre les montants-guides, D, D, du bâti de la machine."
});
