M507.tr(118, {
  title: "Course doublée",
  lede: "Un petit engrenage roule entre deux barres dentées, appelées crémaillères. La crémaillère du bas est fixe et celle du haut peut glisser. Quand l’engrenage est poussé, la crémaillère du haut avance deux fois plus loin que le centre de l’engrenage. Une courte poussée donne une longue course.",
  alt: "Un engrenage denté se trouve entre une longue barre dentée au-dessus et une barre dentée plus courte en dessous. Une tige inclinée venant de la gauche est reliée au centre de l’engrenage. À l’extrême gauche, une manivelle avec un bouton fait osciller la tige. Tout est placé contre une plaque verticale.",
  parts: {
    crank: { name: "Manivelle", note: "Un bras qui tourne sur un arbre dans la plaque. Son bouton décrit un cercle et pousse la tige." },
    rod: { name: "Bielle", note: "Une barre du bouton de manivelle au centre de l’engrenage. Elle pousse l’engrenage d’avant en arrière le long des crémaillères." },
    pinion: { name: "Engrenage", note: "Le petit engrenage. Il est porté par la tige et roule le long de la crémaillère fixe, donc il tourne en avançant. La bande rouge montre la rotation." },
    fixrack: { name: "Crémaillère fixe", note: "La barre dentée du bas. Elle ne bouge jamais. Elle fait tourner l’engrenage quand il est poussé le long d’elle." },
    toprack: { name: "Crémaillère coulissante", note: "La barre dentée du haut. Elle glisse dans un guide et avance deux fois plus loin que le centre de l’engrenage. Regarde-la." }
  },
  controls: { throw: { label: "Bras de manivelle", options: { "30": "Court", "60": "Moyen", "90": "Long" } } },
  readouts: { g: "Centre de l’engrenage", t: "Crémaillère du haut" },
  how: [
    "La manivelle pousse la tige, et la tige emporte l’engrenage d’avant en arrière. L’engrenage roule sur la crémaillère fixe du bas, donc il tourne en avançant. Ses dents du haut poussent la crémaillère du haut.",
    "Regarde le centre de l’engrenage avancer d’une certaine distance. Le haut d’un engrenage qui roule va deux fois plus vite que son centre. Donc la crémaillère du haut va deux fois plus loin que le centre de l’engrenage, dans le même sens. Vérifie les deux valeurs : l’une est toujours le double de l’autre.",
    "Essaie Court, puis Long. Le centre de l’engrenage va plus loin à chaque fois, et la crémaillère du haut va toujours deux fois plus loin."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que la tige, l’engrenage et les deux crémaillères. La manivelle, la plaque verticale, la bande de guidage au-dessus de la crémaillère coulissante, le socle sous la crémaillère fixe, toutes les dimensions et le nombre de dents sont inventés. Le choix du bras de manivelle a été ajouté pour montrer le doublement à différentes courses.",
  text: "Un moyen de doubler la longueur de course d’une tige de piston, ou la portée d’une manivelle. Un pignon tournant sur un axe fixé à la bielle ou pitman est en prise avec une crémaillère fixe. Une autre crémaillère portée par une tige de guidage au-dessus, et en prise avec le côté opposé du pignon, est libre d’aller et venir. Or, comme la bielle communique au pignon toute la longueur de la course, elle ferait parcourir la même distance à la crémaillère du haut, si la crémaillère du bas était également mobile ; mais comme celle-ci est fixe, le pignon est obligé de tourner, et par conséquent la crémaillère du haut parcourt le double de la distance."
});
