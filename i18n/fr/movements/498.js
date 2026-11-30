M507.tr(498, {
  title: "Manomètre à siphon",
  lede: "Un tube de verre en U avec du mercure dans sa courbe mesure la pression de la vapeur. La vapeur pousse le mercure vers le bas d’un côté et vers le haut de l’autre. La différence de hauteur indique la force de la poussée de la vapeur.",
  alt: "Un grand tube de verre en U. Sa branche gauche est reliée en haut à un tuyau muni d’un robinet qui vient d’une chaudière. Sa branche droite est ouverte en haut et a une échelle à côté. Le mercure remplit la courbe et monte plus haut dans la branche droite que dans la gauche.",
  parts: {
    tube: { name: "Tube de verre", note: "Un tube courbé en U. Le côté gauche est relié au tuyau de vapeur et le côté droit est ouvert à l’air." },
    mercury: { name: "Mercure", note: "Un métal liquide, plus de treize fois plus lourd que l’eau. Regarde ses deux surfaces bouger." },
    pipe: { name: "Tuyau et robinet", note: "Amène la vapeur de la chaudière jusqu’en haut du côté gauche. Le robinet peut la couper." },
    scale: { name: "Échelle", note: "Indique la pression de la vapeur en kilopascals, lue en haut du mercure à droite." }
  },
  controls: { p: { label: "Pression de la vapeur", unit: " kPa", presets: { "0": "Aucune", "20": "Basse", "40": "Moyenne", "60": "Haute" } } },
  readouts: { p: "Vapeur", h: "Écart de niveau" },
  how: [
    "Sans vapeur, les deux côtés du U tiennent le mercure au même niveau. Puis la vapeur est admise en haut du côté gauche. Elle y repousse le mercure vers le bas, et le mercure monte dans le côté droit, qui n’a que de l’air au-dessus.",
    "Le mercure s’arrête quand le poids en plus du côté le plus haut équilibre la poussée de la vapeur. Plus la vapeur pousse fort, plus la différence de hauteur est grande. C’est le manomètre le plus exact qui existe. Mais une chaudière à dix fois la pression de l’air demanderait une colonne d’environ 7,6 m de haut, donc on ne l’emploie que pour de faibles pressions.",
    "Un côté descend pendant que l’autre monte, donc les repères de l’échelle sont deux fois moins espacés que la vraie hauteur. Essaie Aucune, puis Haute, et regarde les deux surfaces bouger de la même quantité."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’échelle de Brown a les repères de 0 à 6 ; ici chaque repère vaut 10 kilopascals, et le modèle est dessiné à moitié de taille. La planche, les pinces, les raccords et la forme du robinet sont inventés. La vraie vapeur se changerait en eau en haut du mercure ; elle est montrée comme un remplissage pâle.",
  values: {},
  keep: ["kPa"],
  text: "Manomètre à siphon. La partie basse du tube courbé contient du mercure. La branche du tube contre laquelle l’échelle est marquée est ouverte en haut, l’autre branche est reliée à la chaudière à vapeur ou à un autre appareil dont on veut indiquer la pression. La pression sur le mercure dans une branche le fait descendre dans celle-ci et monter dans l’autre jusqu’à ce qu’un équilibre s’établisse entre le poids du mercure et la pression de la vapeur dans une branche, et le poids du mercure et la pression de l’atmosphère dans l’autre. C’est le manomètre le plus exact connu ; mais comme une haute pression exige un tube si long, il a cédé la place à ceux qui sont pratiquement assez exacts, et de forme plus commode."
});
