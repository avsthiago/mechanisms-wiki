M507.tr(317, {
  title: "Pendule à lame bimétallique",
  lede: "La lentille de ce pendule d’horloge porte une barre courbée avec un petit poids à chaque bout. Quand il fait chaud, la tige s’allonge et la lentille descend. Mais la barre se courbe vers le haut et soulève les poids, ce qui annule la descente.",
  alt: "Le bas d’un pendule. Une grande lentille arrondie pend à la tige. En travers de son sommet, il y a une longue barre mince, courbée vers le haut aux deux bouts, avec un petit poids carré près de chaque bout. Un écrou est vissé sous la lentille. Une ligne rouge fait le tour de la lentille.",
  parts: {
    rod: { name: "Tige du pendule", note: "Une longue tige d’acier suspendue à un court ressort. Quand il fait chaud, elle s’allonge un peu, ce qui abaisse tout ce qui y est suspendu." },
    bob: { name: "Lentille du pendule", note: "Le poids principal du pendule. L’écrou en dessous se visse vers le haut ou vers le bas pour régler l’horloge." },
    bar: { name: "Barre bimétallique", note: "Une bande de laiton avec une bande d’acier fixée dessus. Le laiton se dilate plus que l’acier quand il fait chaud, donc la barre se courbe vers le haut." },
    weights: { name: "Petits poids", note: "Deux poids serrés près des bouts de la barre. Ils montent et descendent quand la barre se courbe." },
    mark: { name: "Repère du centre", note: "Ce n’est pas une vraie pièce. La ligne rouge marque le centre de l’oscillation. Regarde-la rester à la hauteur de la ligne sombre du panneau." }
  },
  controls: { temp: { label: "Température" } },
  readouts: { rod: "Tige plus longue", w: "Poids qui montent", plain: "Lentille ordinaire" },
  how: [
    "Change la température et regarde la barre. Quand il fait chaud, la tige s’allonge et la lentille descend. En même temps, la barre se recourbe à ses bouts et soulève les deux petits poids. La ligne rouge reste à la hauteur de la ligne sombre du panneau.",
    "La barre est en laiton dessous et en acier dessus, fixés ensemble sur toute leur longueur. Le laiton se dilate plus que l’acier quand il fait chaud. Le dessous devient plus long que le dessus, donc la barre doit se courber vers le haut. Les poids sont petits, donc ils doivent monter environ cinq fois plus que la lentille ne descend pour garder le milieu de tout le poids au même endroit.",
    "Un pendule règle le temps par sa longueur, donc celui-ci garde la même heure par temps chaud ou froid. Les vrais changements sont bien trop petits pour se voir, et le modèle les agrandit beaucoup. Essaie 5 °C, puis 35 °C, et regarde les poids."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui ne montre que le bout du pendule avec la lentille. La tige au-dessus, son ressort, la console et le panneau du fond sont inventés, et la tige est dessinée beaucoup plus courte qu’une vraie. Les poids sont supposés quatre fois plus légers que la lentille. La courbure et les changements de longueur sont rendus bien plus grands que les vrais pour que tu puisses les voir. Les valeurs affichées sont calculées pour une tige d’acier d’environ un mètre.",
  values: { " s a day": " s par jour" },
  text: "Pendule compensateur à lame composée. C est une lame composée de laiton et de fer ou d’acier, brasés ensemble, le laiton en dessous. Comme le laiton se dilate plus que le fer, la lame se courbera vers le haut quand elle s’échauffera, et portera avec elle les poids W, W, élevant le centre du poids total M, W, pour élever le centre d’oscillation autant que l’allongement de la tige du pendule le laisserait descendre."
});
