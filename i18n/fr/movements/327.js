M507.tr(327, {
  title: "Guide à galets pour tige de piston",
  lede: "Deux petites roues, sur la crosse du piston, roulent le long de barres droites au lieu de glisser. Elles gardent la tige de piston bien droite et frottent beaucoup moins qu’un bloc glissant. On l’utilisait sur de petites machines en France.",
  alt: "Une longue bielle descend d’une manivelle jusqu’à une traverse avec une roue à chaque bout. Les roues roulent entre deux barres verticales. Une tige de piston descend de la traverse. Un grand volant d’inertie se dresse derrière.",
  parts: {
    crank: { name: "Volant d’inertie et manivelle", note: "Une lourde roue sur un arbre, avec un court bras et un bouton sur son bout de devant. Le poids de la roue fait tourner la manivelle régulièrement." },
    rod: { name: "Bielle", note: "Une longue tige qui va du bouton de manivelle jusqu’à la crosse. Elle penche un peu de côté et d’autre." },
    head: { name: "Crosse", note: "Une traverse fixée à la tige de piston, avec une roue à chaque bout. Elle ne peut aller que de haut en bas." },
    rollers: { name: "Galets", note: "Deux roues qui roulent le long des barres de guidage. La bande sombre sur chacune montre qu’elle tourne. Elles tournent en sens contraires." },
    wrist: { name: "Axe de crosse", note: "Il tient la bielle à la crosse. Regarde-le monter et descendre tout droit." },
    piston: { name: "Tige de piston et piston", note: "Elle descend de la crosse à travers la base jusque dans le cylindre." }
  },
  controls: { r: { label: "Rayon de la manivelle", presets: { "14": "Court", "24": "Moyen", "34": "Long" } } },
  closed: "Cylindre",
  readouts: { p: "Crosse", n: "Tours des galets", t: "La bielle penche" },
  how: [
    "La crosse a une roue à chaque bout. Les deux roues courent entre deux barres droites. Quand la bielle pousse la crosse vers le haut et vers le bas, les roues roulent le long des barres.",
    "Une roue qui roule ne frotte pas. La roue de gauche roule sur son côté gauche et la roue de droite sur son côté droit, donc elles tournent en sens contraires. La bielle penche un peu, et les barres encaissent sa poussée de côté.",
    "Les roues font un tour chaque fois que la crosse parcourt la distance du tour de leur jante. Essaie un rayon court, puis un long. Regarde les bandes et le nombre de tours. Choisis Fermé pour voir le cylindre tel qu’il apparaît de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre la bielle, la crosse avec ses galets et les barres. Le volant d’inertie est dessiné derrière. Le bâti, la traverse, le palier, le bras de manivelle, le cylindre avec son couvercle et toutes les dimensions sont inventés. Le cylindre est transparent pour que le piston se voie. Les galets tournent exactement à la vitesse qu’il faut pour rouler sans glisser.",
  values: { " turns": " tours" },
  text: "Diffère du 326 en ce que des galets remplacent les glissières de la crosse, ces galets travaillant contre des barres de guidage droites A, A, fixées au bâti. On l’emploie pour de petites machines en France."
});
