M507.tr(46, {
  title: "Fusée et barillet",
  lede: "Un ressort enroulé fait marcher cette montre. Un ressort tire fort quand il est bien remonté et faiblement quand il est presque détendu. Le cône, appelé fusée, rétablit l’égalité, donc la montre reçoit la même force de rotation du début à la fin.",
  alt: "Une boîte ronde contenant un ressort enroulé se dresse à gauche. Une chaîne l’entoure et court jusqu’à un cône à gradins à droite, bout mince en haut. Deux barres sur le socle montrent la traction du ressort et la force de rotation sur le cône.",
  parts: {
    barrel: { name: "Barillet", note: "Une boîte ronde avec le ressort à l’intérieur. Le ressort fait tourner la boîte, et la boîte tire sur la chaîne." },
    fusee: { name: "Fusée", note: "Un cône avec un gradin en spirale taillé autour pour que la chaîne s’y couche. Son arbre fait tourner les roues de la montre." },
    spring: { name: "Ressort", note: "Une longue lame d’acier enroulée dans la boîte. Son bout intérieur est accroché au montant sombre, qui reste immobile. Regarde les spires se serrer quand on remonte et s’ouvrir quand il se détend." },
    bars: { name: "Barres de force", note: "Deux barres qui grandissent et rétrécissent avec la force. La barre de gauche montre avec quelle force le ressort tire la chaîne. La barre de droite est la force de rotation sur l’arbre de la fusée." },
    chain: { name: "Chaîne", note: "Elle relie la boîte à la fusée. Quand la montre marche, elle quitte la fusée et s’enroule sur la boîte. Regarde le maillon rouge." }
  },
  controls: { body: { label: "La chaîne s’enroule sur", options: { fusee: "La fusée", drum: "Un tambour lisse" } } },
  readouts: { pull: "Traction du ressort", lever: "Levier" },
  closed: "Barillet",
  how: [
    "D’abord on remonte la montre. On tourne vite la fusée, qui tire la chaîne hors du barillet et sur son gradin en spirale. Cela fait tourner la boîte et enroule le ressort bien serré. Ensuite le ressort retire la chaîne, et la fusée tourne lentement dans l’autre sens. C’est la montre qui marche.",
    "Un ressort serré tire fort, donc la barre de gauche est longue. Mais la chaîne part alors du haut mince de la fusée, près de l’arbre. C’est un levier court, donc la forte traction ne fait tourner l’arbre que doucement. Quand le ressort se détend, sa traction faiblit, et la chaîne descend vers la partie large, qui est un levier plus long. Traction fois levier reste pareil, donc la barre de droite ne bouge pas.",
    "Essaie Un tambour lisse. Maintenant le levier ne change jamais, donc la force de rotation faiblit avec le ressort et la barre de droite rétrécit. Une montre construite ainsi ne donnerait pas l’heure régulièrement. Choisis Fermé pour mettre le couvercle sur le barillet, comme dans une vraie montre."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le ressort vu par le dessus ouvert de la boîte, le socle, les deux barres de force et le remontage rapide ont été ajoutés. Les tailles et les valeurs de force sont inventées. Brown dessine la fusée avec des gradins réguliers. Ici sa courbe a été calculée pour que la force reste égale, donc les gradins se rétrécissent vers le haut. Les roues de la montre que la fusée entraîne sont omises.",
  values: {},
  text: "Chaîne de fusée et barillet, moteur principal de certaines montres, en particulier de fabrication anglaise. La fusée à droite sert à compenser la perte de force du ressort à mesure qu’il se détend. La chaîne est sur le petit diamètre de la fusée quand la montre est remontée, car le ressort a alors sa plus grande force."
});
