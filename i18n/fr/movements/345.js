M507.tr(345, {
  title: "Machine à pendule",
  lede: "La vapeur pousse un piston d’avant en arrière dans un cylindre, et une manivelle transforme cette poussée en rotation. Ici, le cylindre est suspendu à des tourillons à son bout haut et se balance comme un pendule. La manivelle est en dessous, et la tige de piston se relie directement à elle.",
  alt: "Un cylindre à vapeur, ouvert pour montrer le piston, suspendu à des tourillons à son bout haut. Une tige descend du piston jusqu’au bouton d’une manivelle en dessous, et le cylindre se balance quand la manivelle tourne.",
  parts: {
    cyl: { name: "Cylindre", note: "Ouvert sur le devant pour qu’on voie l’intérieur. Il est suspendu à des tourillons à son bout haut et se balance d’un côté à l’autre." },
    piston: { name: "Piston et tige de piston", note: "Le piston glisse dans le cylindre. Sa tige descend droit jusqu’à la manivelle." },
    crank: { name: "Manivelle", note: "Un bras fixé sur un arbre qui tourne. Elle transforme la poussée de va-et-vient du piston en rotation." },
    pin: { name: "Bouton de manivelle", note: "L’endroit où la tige rejoint la manivelle. Regarde-le décrire un cercle." }
  },
  controls: { arm: { label: "Bras de manivelle", presets: { 18: "Court", 28: "Moyen", 38: "Long" } } },
  readouts: { sw: "Oscillation", tr: "Course du piston" },
  closed: "Cylindre",
  how: [
    "Regarde le cylindre. Il est suspendu par son bout haut et se balance un peu d’un côté, puis de l’autre, une fois à chaque tour de la manivelle. Il bouge comme le poids d’un pendule d’horloge.",
    "La tige fait partie du piston, et elle est reliée au bouton de manivelle. Le bouton décrit un cercle, donc la tige pointe toujours vers lui. Le cylindre doit se balancer pour suivre. Comme il se balance avec la tige, rien ne pousse le piston sur le côté, et aucune glissière n’est nécessaire.",
    "Essaie un bras de manivelle court, puis un long. Le long bras fait aller le piston plus loin, et le cylindre se balance davantage. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La moitié avant du cylindre est coupée pour qu’on voie le piston. Les deux poutres fixes, les tourillons, l’arbre et toutes les dimensions ont été inventés. Les tuyaux de vapeur et les soupapes sont omis.",
  text: "Machine oscillante renversée, ou à pendule. Le cylindre a des tourillons à son extrémité haute et se balance comme un pendule. L’arbre de manivelle est en dessous, et la tige de piston est reliée directement à la manivelle."
});
