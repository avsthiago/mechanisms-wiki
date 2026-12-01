M507.tr(430, {
  title: "Roue hydraulique en dessus",
  lede: "L’eau tombe dans des godets en haut de la roue. Les godets pleins d’un côté sont lourds, donc ils entraînent la roue. Elle fait marcher des machines, comme un moulin, sans aucun moteur.",
  alt: "Une roue hydraulique dans une fosse de pierre. L’eau d’un canal en bois se déverse dans les godets en haut. Les godets pleins du côté droit descendent et se vident en bas.",
  parts: {
    bucket: { name: "Godets", note: "Des planches qui forment des poches tout autour de la jante. Elles reçoivent l’eau en haut et la portent vers le bas." },
    frame: { name: "Jante, rayons et arbre", note: "Les deux anneaux des côtés et les rayons tiennent les godets. L’arbre transmet la rotation à une machine." },
    mark: { name: "Marque rouge", note: "Regarde-la pour suivre un godet pendant son tour." }
  },
  controls: { flow: { label: "Débit d’eau", options: { low: "Faible", high: "Fort" } } },
  readouts: { rpm: "Roue", full: "Godets pleins" },
  how: [
    "L’eau coule le long d’un canal en bois et se déverse dans les godets en haut de la roue. Les godets de droite sont pleins, donc ils sont lourds. Les godets de gauche sont vides, donc ils sont légers.",
    "Le côté lourd descend et entraîne la roue. Près du bas, chaque godet verse son eau et remonte, vide. La roue tourne parce qu’un côté est toujours plus lourd que l’autre.",
    "Essaie un débit faible, puis un débit fort. Regarde à quel point les godets se remplissent et à quelle vitesse la roue tourne."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui ne montre que la roue et la fosse. Le canal en bois, les murs de pierre, le mur du fond qui tient l’arbre et l’eau ont été inventés. L’eau est dessinée en gouttes et en taches, et les vitesses de la roue sont choisies pour avoir l’air juste, sans être calculées d’après un vrai débit.",
  text: "Roue hydraulique en dessus."
});
