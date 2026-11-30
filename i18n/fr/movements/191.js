M507.tr(191, {
  title: "Engrenages en spirale",
  lede: "Deux roues dentées en forme de coquille d’escargot s’entraînent l’une l’autre. Celle du haut tourne à vitesse constante, et celle du bas démarre lentement et va de plus en plus vite pendant tout le tour. Puis elle retombe à la lenteur et recommence. Les machines s’en servaient pour accélérer doucement une pièce.",
  alt: "Deux roues dentées, l’une au-dessus de l’autre, sur une plaque verticale. Chaque roue s’élargit tout autour et a une petite marche là où sa partie la plus large rejoint la plus étroite. La roue du haut entraîne, et une bande rouge marque la roue du bas.",
  parts: {
    drive: { name: "Roue motrice", note: "Une roue dont le bord s’éloigne de son arbre tout autour, comme une coquille d’escargot. Elle tourne à vitesse constante." },
    driven: { name: "Roue menée", note: "La même forme que la roue motrice. Regarde sa bande rouge. Elle tourne lentement d’abord, puis de plus en plus vite." }
  },
  controls: { k: { label: "Spirale", options: { "1.3": "Comme sur le dessin", "1.55": "Plus raide", "1.8": "La plus raide" } } },
  readouts: { in: "Motrice", out: "Menée" },
  how: [
    "La roue bleue tourne à vitesse constante. La roue orange tourne dans l’autre sens, ce que montre un signe moins dans l’indication. Regarde la bande rouge de la roue orange. Juste après que les marches se croisent, elle va lentement. Elle accélère petit à petit pendant tout le tour. Puis les marches se rencontrent de nouveau et elle est lente une fois encore.",
    "Regarde où les dents se touchent. Juste après la marche, la roue bleue touche par sa partie étroite et la roue orange par sa partie large. Un court levier en entraîne un long, donc la roue orange tourne lentement. En tournant, la roue bleue touche de plus en plus loin et la roue orange de plus en plus près du centre. La roue orange tourne donc de plus en plus vite.",
    "Les arbres ne bougent jamais, donc là où une roue s’élargit, l’autre se rétrécit de la même quantité. Les deux roues finissent chaque tour ensemble, donc les marches se rencontrent toujours. Essaie Comme sur le dessin, puis La plus raide, et regarde la vitesse de la roue menée dans l’indication."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bord de chaque roue est une sorte de spirale qui permet à deux roues égales de rouler l’une sur l’autre sans glisser. À la marche, la vitesse de la roue menée retombe d’un seul coup. De vraies dents s’y heurteraient, donc la dent à côté de chaque marche est raccourcie pour laisser passer les roues. Les deux roues se touchent encore un instant à la marche. La plaque, les tailles et le nombre de dents sont inventés. Le choix de la spirale a été ajouté pour montrer ce qu’il change.",
  text: "Engrenages en spirale pour obtenir une vitesse qui augmente progressivement."
});
