M507.tr(145, {
  title: "Balancier, manivelle et volant",
  lede: "Un balancier bascule de haut en bas, et par une chaîne de tiges il fait tourner sans arrêt une manivelle et un lourd volant. Un court levier sur un petit montant garde l’articulation de la chaîne sur une trajectoire régulière. C’est ainsi qu’un mouvement de balancement devient une rotation douce.",
  alt: "Un grand volant à quatre rayons à gauche, avec un court bras de manivelle sur sa face. Une longue tige va du bouton de manivelle vers la droite et finit à une articulation. Un court levier pivote sur un petit montant à droite de cette articulation. Une tige verticale monte de l’articulation jusqu’au bout gauche d’un balancier plat en haut, qui pivote à son bout droit.",
  parts: {
    wheel: { name: "Volant et manivelle", note: "Une roue lourde à quatre rayons avec un court bras, la manivelle, sur sa face. Le poids de la roue la garde en rotation régulière." },
    beam: { name: "Balancier", note: "Un bras plat qui bascule de haut en bas sur un pivot à son bout droit. Son bout gauche tire et pousse la tige verticale." },
    rods: { name: "Tiges", note: "Deux fines barres. L’une pend du balancier. L’autre joint le bouton de manivelle à la même articulation, en bas." },
    lever: { name: "Levier et montant", note: "Un court levier qui tourne sur un petit montant. Son bout libre est l’articulation où les deux tiges se rejoignent, donc cette articulation ne peut décrire qu’un petit arc." },
    joint: { name: "Articulation", note: "La cheville où le levier et les deux tiges se rejoignent. Regarde-la monter et descendre sur son arc." }
  },
  controls: { r: { label: "Bras de manivelle", options: { "28": "Court", "38": "Moyen", "48": "Long" } } },
  readouts: { b: "Inclinaison du balancier", l: "Inclinaison du levier", w: "Volant" },
  how: [
    "Le balancier bascule. Son bout gauche fait monter et descendre une fine tige. La tige fait bouger une articulation, et une longue barre de cette articulation tire le bouton de manivelle autour de l’arbre de la roue.",
    "L’articulation est aussi tenue par un court levier sur un petit montant. Le levier fait décrire à l’articulation un petit arc, donc la longue barre pousse toujours la manivelle dans une direction utile. La manivelle fait le tour complet, et la lourde roue l’emporte au-delà des points durs.",
    "Essaie un bras de manivelle court, puis le long. Un bras plus long fait monter l’articulation plus haut et osciller le balancier plus largement. Regarde les mesures d’inclinaison."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine le levier à plat. Ici il est un peu relevé au départ pour que les tiges puissent faire tourner la manivelle sur un tour complet. Le montant du levier, le montant du pivot du balancier, le socle, le palier derrière la roue, l’arbre, les chevilles et toutes les dimensions ont été inventés. Les bras de manivelle plus courts ont été ajoutés pour comparer.",
  text: "Le mouvement curviligne alternatif du balancier donne un mouvement rotatif continu à la manivelle et au volant. Le petit montant à gauche, auquel est attaché un bout du levier avec lequel le balancier est relié par la bielle, a un mouvement rectiligne alternatif horizontal."
});
