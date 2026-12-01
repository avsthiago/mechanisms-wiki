M507.tr(421, {
  title: "Machine à fourreau",
  lede: "Une machine de navire qui tient dans un espace bas. Un large tube, appelé fourreau, est fixé au piston et sort en glissant par le haut du cylindre. La bielle qui va à la manivelle descend à l’intérieur du fourreau et s’attache directement au piston, donc il n’y a pas besoin de longue tige de piston.",
  alt: "Un cylindre à vapeur coupé en deux. Un piston porte un large tube qui dépasse du haut du cylindre. Une bielle part d’un axe sur le piston, monte à l’intérieur du tube et rejoint une manivelle au-dessus.",
  parts: {
    cyl: { name: "Cylindre", note: "Coupé à l’avant pour que tu voies l’intérieur. Le fourreau glisse dans un anneau serré en haut, appelé presse-étoupe, qui retient la vapeur." },
    piston: { name: "Piston et fourreau", note: "Le piston et le large tube posé dessus ne font qu’une seule pièce. Ils montent et descendent ensemble." },
    rod: { name: "Bielle", note: "Attachée au piston au fond du fourreau. Elle s’incline dans le fourreau pendant que la manivelle tourne." },
    crank: { name: "Manivelle et arbre", note: "Un bras sur l’arbre qui tourne en haut. Il transforme la poussée de haut en bas du piston en rotation." },
    pin: { name: "Bouton de manivelle", note: "L’endroit où la bielle rejoint la manivelle. Regarde-le tourner en cercle." }
  },
  controls: { tw: { label: "Largeur du fourreau", presets: { 30: "Étroit", 35: "Comme sur le dessin", 46: "Large" } } },
  readouts: { st: "Vapeur entrante", ar: "Surface du dessus" },
  closed: "Cylindre",
  how: [
    "Regarde le piston. Il monte et descend, et le fourreau glisse avec lui par le haut du cylindre. La bielle, dans le fourreau, s’incline d’un côté puis de l’autre et fait tourner la manivelle au-dessus.",
    "La vapeur pousse les deux faces du piston, chacune à son tour. En dessous, elle pousse tout le piston. Au-dessus, le fourreau couvre le milieu, donc la vapeur ne pousse que l’anneau qui l’entoure. Pour égaliser, la vapeur neuve et forte arrive d’abord au-dessus. Puis elle passe dans l’espace plus grand en dessous, où elle s’étale et pousse de nouveau.",
    "Essaie un fourreau étroit, puis un large. Regarde quelle part du dessus du piston reste à la vapeur pour pousser. Choisis Fermé pour voir la machine comme elle est de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La moitié avant du cylindre, du piston et du fourreau est coupée pour montrer l’intérieur. Le socle, le montant qui tient l’arbre de la manivelle, la forme de la manivelle et toutes les dimensions ont été inventés. Les tuyaux de vapeur et les soupapes sont omis ; les points bleus montrent la vapeur. Les points foncés sont de la vapeur neuve qui pousse, et les points clairs de la vapeur usée qui s’en va.",
  values: { "Top": "Dessus", "Bottom": "Dessous" },
  text: "Machine à fourreau employée pour la marine. Le piston a, fixé à lui, un fourreau à l’extrémité inférieure duquel la bielle est reliée directement au piston. Le fourreau travaille à travers un presse-étoupe dans le couvercle du cylindre. La surface utile de la face supérieure du piston est fortement réduite par le fourreau. Pour égaliser la force sur les deux faces du piston, on a d’abord employé de la vapeur à haute pression sur la face supérieure, puis on l’a évacuée et utilisée par détente dans la partie du cylindre située en dessous."
});
