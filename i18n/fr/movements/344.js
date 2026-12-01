M507.tr(344, {
  title: "Machine oscillante",
  lede: "La vapeur pousse un piston d’avant en arrière dans un cylindre, et une manivelle transforme cette poussée en rotation. Ici, le cylindre est tenu en son milieu sur deux tourillons, donc il peut osciller. La tige de piston peut alors se relier directement à la manivelle, sans glissière.",
  alt: "Un cylindre à vapeur, ouvert pour montrer le piston, tenu sur des tourillons en son milieu. Une tige monte du piston jusqu’au bouton d’une manivelle en haut, et le cylindre oscille quand la manivelle tourne.",
  parts: {
    cyl: { name: "Cylindre", note: "Ouvert sur le devant pour qu’on voie l’intérieur. Il repose sur deux tourillons en son milieu et oscille d’un côté à l’autre." },
    piston: { name: "Piston et tige de piston", note: "Le piston glisse dans le cylindre. Sa tige monte droit jusqu’à la manivelle." },
    crank: { name: "Manivelle", note: "Un bras fixé sur un arbre qui tourne. Elle transforme la poussée de va-et-vient du piston en rotation." },
    pin: { name: "Bouton de manivelle", note: "L’endroit où la tige rejoint la manivelle. Regarde-le décrire un cercle." }
  },
  controls: { arm: { label: "Bras de manivelle", presets: { 20: "Court", 30: "Moyen", 42: "Long" } } },
  readouts: { sw: "Oscillation", tr: "Course du piston" },
  closed: "Cylindre",
  how: [
    "Regarde le cylindre. Il ne reste pas immobile. Il oscille un peu d’un côté, puis de l’autre, une fois à chaque tour de la manivelle. Les tourillons en son milieu sont le pivot.",
    "La tige fait partie du piston, et elle est reliée au bouton de manivelle. Le bouton décrit un cercle, donc la tige pointe toujours vers lui. Le cylindre doit tourner pour suivre. Comme il tourne avec la tige, rien ne pousse le piston sur le côté, et aucune glissière n’est nécessaire.",
    "Essaie un bras de manivelle court, puis un long. Le long bras fait aller le piston plus loin, et le cylindre oscille davantage. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La moitié avant du cylindre est coupée pour qu’on voie le piston. Les deux poutres fixes, les tourillons, l’arbre et toutes les dimensions ont été inventés. Les tuyaux de vapeur et les soupapes sont omis.",
  text: "Machine oscillante. Le cylindre a des tourillons au milieu de sa longueur, travaillant dans des paliers fixes, et la tige de piston est reliée directement à la manivelle, sans aucune glissière."
});
