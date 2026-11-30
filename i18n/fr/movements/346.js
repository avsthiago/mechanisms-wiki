M507.tr(346, {
  title: "Machine à table",
  lede: "La vapeur pousse un piston vers le haut et vers le bas dans un cylindre droit posé sur une table. Un bloc coulissant au sommet de la tige est tenu droit par des guides. Deux longues bielles descendent le long du cylindre jusqu’à des manivelles sous la table et transforment la poussée en rotation.",
  alt: "Un cylindre à vapeur droit, ouvert pour montrer le piston, posé sur une table. De hauts guides au sommet tiennent un bloc coulissant, et deux bielles vont du bloc à deux manivelles sur un arbre sous la table.",
  parts: {
    cyl: { name: "Cylindre", note: "Ouvert sur le devant pour qu’on voie l’intérieur. Il est fixé à la table et ne bouge pas." },
    piston: { name: "Piston, tige de piston et bloc coulissant", note: "Le piston glisse de haut en bas. Sa tige porte un bloc coulissant qui glisse dans les hauts guides au sommet." },
    rods: { name: "Bielles", note: "Deux bielles, une de chaque côté du cylindre. Elles relient le bloc aux deux manivelles." },
    crank: { name: "Manivelles et arbre", note: "Deux bras sur un même arbre sous la table. Ils tournent ensemble." },
    pin: { name: "Boutons de manivelle", note: "Là où les bielles rejoignent les manivelles. Regarde-les décrire un cercle." }
  },
  controls: { arm: { label: "Bras de manivelle", presets: { 16: "Court", 26: "Moyen", 34: "Long" } } },
  readouts: { tr: "Course du piston", tl: "Inclinaison des bielles" },
  closed: "Cylindre",
  how: [
    "Regarde le bloc en haut. Il glisse droit vers le haut et vers le bas dans ses guides, et le piston en dessous monte et descend avec lui. Les deux longues bielles penchent d’abord d’un côté, puis de l’autre.",
    "Les bielles sont reliées au bloc en haut et aux boutons de manivelle en bas. Les boutons décrivent des cercles, et le bloc ne peut que monter et descendre. Les bielles doivent donc s’incliner. Les guides reçoivent la poussée latérale des bielles, si bien que la tige de piston reste droite.",
    "Essaie un bras de manivelle court, puis un long. Le long bras fait aller le piston plus loin et incline davantage les bielles. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La moitié avant du cylindre est coupée pour qu’on voie le piston. La table, ses pieds, les deux paliers dessous, les fentes dans le plateau pour les bielles, la forme des guides et toutes les dimensions ont été inventés. Les tuyaux de vapeur et les soupapes sont omis.",
  text: "Machine à table. Le cylindre est fixé sur un socle en forme de table. La tige de piston a une crosse qui travaille dans des guides droits à fente fixés au sommet du cylindre, et elle est reliée par deux bielles latérales à deux manivelles parallèles sur un arbre sous la table."
});
