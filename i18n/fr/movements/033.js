M507.tr(33, {
  title: "Engrenages elliptiques",
  lede: "Deux roues dentées ovales s’entraînent l’une l’autre. La première tourne à vitesse constante, mais la seconde accélère et ralentit deux fois à chaque tour. Les machines s’en servaient quand une pièce devait aller vite à un moment et lentement au suivant.",
  alt: "Deux roues dentées ovales côte à côte sur une plaque debout, leurs dents engrenées. Celle de gauche est debout et celle de droite est couchée. La roue de gauche entraîne, et une bande rouge marque la roue de droite.",
  parts: {
    drive: { name: "Roue motrice", note: "Une roue dentée ovale qui tourne à vitesse constante. Dans une vraie machine, un moteur ou une roue hydraulique la ferait tourner." },
    driven: { name: "Roue entraînée", note: "Une roue dentée ovale de même forme. Regarde sa bande rouge. Elle se hâte puis traîne, deux fois à chaque tour." }
  },
  controls: { shape: { label: "Forme des roues", options: { round: "Presque ronde", oval: "Ovale", long: "Ovale allongée" } } },
  readouts: { in: "Motrice", out: "Entraînée" },
  how: [
    "La roue bleue tourne régulièrement. Regarde maintenant la bande rouge sur la roue orange. Elle se hâte puis traîne, deux fois à chaque tour. Les deux roues finissent quand même chaque tour complet en même temps. Un signe moins dans l’affichage veut dire l’autre sens.",
    "La raison, c’est l’endroit où les dents se touchent. Quand un bout long de la roue bleue rencontre un côté plat de la roue orange, les dents bleues sont loin de leur arbre et les dents orange sont près du leur. Un long levier en entraîne un court, donc la roue orange tourne plus vite. Un quart de tour plus tard, c’est l’inverse, et la roue orange tourne plus lentement.",
    "Les deux arbres ne bougent jamais. Donc là où une roue dépasse, l’autre doit rentrer de la même quantité. Essaie Presque ronde, puis Ovale allongée. Plus l’ovale est long, plus la vitesse monte et descend."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine de vraies ellipses, chacune sur un arbre passant par son milieu. Deux vraies ellipses tenues ainsi ne peuvent pas rester engrenées, donc les ovales ici ont une forme un peu différente qui roule bien ensemble. La plaque qui tient les arbres, les tailles et le nombre de dents ont été inventés. Le choix de la forme a été ajouté pour montrer ce qu’il change.",
  values: {},
  text: "Engrenages droits elliptiques. On les emploie là où il faut un mouvement de rotation de vitesse variable, et la variation de vitesse dépend du rapport entre les longueurs du grand axe et du petit axe des ellipses."
});
