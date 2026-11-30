M507.tr(448, {
  title: "Pompe aspirante ordinaire",
  lede: "La pompe à bras des anciennes fermes. À chaque fois que le levier descend, un piston dans le tube soulève l’eau au-dessus de lui, et un peu s’écoule par le bec. Deux petits clapets font que l’eau ne va jamais que vers le haut.",
  alt: "Une pompe coupée en deux. Un tube étroit s’élargit en une coupe en haut, avec un bec à gauche. Un levier sur un pivot en haut à droite manœuvre une tige qui descend jusqu’à un piston dans le tube. Le piston a un petit clapet à couvercle sur le dessus, et un autre clapet à couvercle se trouve au bas du tube. Des points bleus montrent l’eau.",
  parts: {
    handle: { name: "Levier et tige", note: "Pousse le long bout du levier vers le bas et le court bout soulève la tige et le piston." },
    piston: { name: "Piston", note: "Un anneau avec une bande de cuir qui épouse bien le tube. Il est creux au milieu, avec un clapet dessus, pour que l’eau puisse le traverser à la descente." },
    valves: { name: "Clapets", note: "Deux couvercles qui se soulèvent pour laisser monter l’eau et retombent pour l’empêcher de redescendre. Regarde les boutons rouges : un clapet s’ouvre pendant que l’autre se ferme." },
    body: { name: "Corps de pompe", note: "Le tube, la large coupe en haut et le bec. Le tuyau en dessous descend dans le puits." }
  },
  controls: { d: { label: "Profondeur de l’eau" } },
  closed: "Pompe",
  speed: { label: "Coups", unit: " par minute" },
  readouts: { q: "Débit fourni", s: "Course" },
  how: [
    "Regarde le piston pendant qu’il monte. Le couvercle du dessus est plaqué fermé, donc il soulève toute l’eau au-dessus de lui. En dessous, le clapet du bas s’ouvre et l’eau du puits se précipite pour remplir l’espace. Quand l’eau du dessus arrive au bec, elle se déverse.",
    "À la descente, le clapet du bas retombe fermé, donc aucune eau ne retourne au puits. Le couvercle du piston se soulève, et le piston glisse vers le bas à travers l’eau. Rien ne coule pendant cette course. L’eau reste où elle est, prête à être soulevée de nouveau.",
    "L’eau du dessous est poussée vers le haut par l’air qui appuie sur le puits, pas tirée. Cette poussée ne peut tenir qu’environ 10 m d’eau. Essaie 4 m, puis 12 m, et regarde le tube rester vide. Choisis Fermé pour voir la pompe comme elle est de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui est une coupe. La moitié avant de la pompe est enlevée pour que tu voies l’intérieur. Les dimensions, la forme des clapets et la taille inventée utilisée pour les litres ne viennent pas du livre. Le tuyau qui descend au puits est coupé court, et le modèle commence avec lui déjà plein d’eau.",
  values: { "Up": "Montée", "Down": "Descente", "Stopped": "À l’arrêt" },
  text: "Pompe élévatoire ordinaire. À la course ascendante du piston ou du seau, la soupape inférieure s’ouvre et la soupape du piston se ferme ; l’air est chassé du tuyau d’aspiration, et l’eau se précipite pour remplir le vide. À la course descendante, la soupape inférieure est fermée et la soupape du piston s’ouvre, et l’eau passe simplement à travers le piston. L’eau au-dessus du piston est soulevée, et s’écoule par le bec à chaque course ascendante. Cette pompe ne peut pas élever l’eau à plus de trente pieds de hauteur."
});
