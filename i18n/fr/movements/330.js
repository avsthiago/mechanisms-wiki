M507.tr(330, {
  title: "Bielle à fourche",
  lede: "La tige de piston est rallongée, et son bout du haut glisse dans un guide fixe au-dessus de la crosse. Le guide garde la tige droite. La bielle se divise en fourche à son bout du bas, pour que la tige de piston puisse passer entre ses deux branches.",
  alt: "Une tige de piston verticale monte d’un cylindre à travers un guide fixe. Une bielle, venant d’une petite manivelle sur un arbre latéral, finit par une fourche dont les deux branches passent de chaque côté de la tige de piston.",
  parts: {
    crank: { name: "Manivelle", note: "Un plateau au bout de l’arbre avec une cheville près de son bord. La cheville tourne en rond." },
    rod: { name: "Bielle à fourche", note: "Une barre en haut. En bas, elle se divise en deux branches qui passent de chaque côté de la tige de piston." },
    head: { name: "Crosse", note: "Un petit bloc sur la tige de piston. Une cheville qui le traverse tient les deux branches de la fourche." },
    pistonrod: { name: "Tige de piston", note: "Elle va du piston, vers le haut, à travers le guide. Regarde-la rester droite pendant que la bielle à fourche au-dessus d’elle oscille." },
    piston: { name: "Piston", note: "Un disque dans le cylindre. La vapeur le pousse vers le haut et vers le bas." }
  },
  controls: { r: { label: "Rayon de la manivelle", presets: { "14": "Court", "26": "Moyen", "36": "Long" } } },
  closed: "Cylindre",
  readouts: { p: "Tige de piston", t: "La fourche penche", s: "Course" },
  how: [
    "Le bouton de manivelle tourne et tire la bielle à fourche de haut en bas. La bielle oscille aussi d’avant en arrière, vers toi et loin de toi. Laissée seule, cette oscillation pousserait la tige de piston de côté.",
    "La tige de piston passe dans un guide fixé au bâti, au-dessus de la fourche. Le guide maintient le haut de la tige dans l’axe du cylindre, donc la tige ne peut aller que de haut en bas. Les deux branches de la fourche passent de chaque côté du guide, donc rien ne se touche.",
    "Essaie un rayon court, puis un long. Avec le rayon long, la fourche oscille plus loin, mais la tige de piston reste droite. Choisis Fermé pour voir le cylindre tel qu’il apparaît de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La manivelle tourne en travers de l’image, donc la bielle oscille vers toi et loin de toi. Brown montre aussi un cylindre suspendu à droite ; il ne fait rien ici et est omis. Le cylindre, son couvercle, la base, le bras qui tient le guide et toutes les dimensions sont inventés. Le bras passe derrière la fourche pour que les branches puissent osciller devant lui. Le cylindre est transparent pour que le piston se voie.",
  text: "La tige de piston est prolongée et travaille dans un guide A, qui est dans l’axe du centre du cylindre. La partie basse de la bielle est fourchue pour permettre à la partie haute de la tige de piston de passer entre les branches."
});
