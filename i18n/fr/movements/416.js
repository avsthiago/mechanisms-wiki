M507.tr(416, {
  title: "Ressort pour passer le point mort",
  lede: "Une pédale fait tourner une roue par une manivelle et une bielle. Deux fois par tour, la bielle pointe droit vers l’arbre, et une poussée à cet instant ne fait rien. Un ressort tire la manivelle loin de ces points morts, donc la pédale démarre toujours.",
  alt: "Une lourde roue avec une manivelle sur sa face. Une longue bielle pend du bouton de manivelle jusqu’à une pédale qui pivote près du sol. Un cordon va du bouton de manivelle à un barillet à ressort sur un montant à gauche.",
  parts: {
    treadle: { name: "Pédale", note: "Le repose-pied. Elle oscille sur une cheville près du sol. Le pied appuie sur le long bout de gauche." },
    wheel: { name: "Roue et manivelle", note: "Une lourde roue avec une manivelle sur sa face. Regarde le bouton de manivelle rouge tourner." },
    rod: { name: "Bielle", note: "Elle relie le bouton de manivelle au court bout de la pédale. Elle ne peut que pousser ou tirer dans le sens de sa longueur." },
    spring: { name: "Ressort et cordon", note: "Un ressort à boudin enroule un barillet sur le montant fixe. Un cordon du barillet tire toujours le bouton de manivelle vers le montant." }
  },
  controls: { k: { label: "Force du ressort", presets: { "1": "Faible", "5": "Comme sur le dessin", "10": "Forte" } } },
  readouts: { foot: "Pied", rpm: "Roue", dc: "Écart au point mort" },
  how: [
    "Le pied appuie sur la pédale pendant quelques tours, puis se repose. Regarde où la manivelle s’arrête à chaque fois. Le pied ne peut que pousser vers le bas, donc il entraîne la roue pendant la moitié de chaque tour. La lourde roue la porte pendant l’autre moitié.",
    "Quand le bouton de manivelle est juste au-dessus ou au-dessous de l’arbre, la bielle pousse droit vers l’arbre. Cette poussée ne peut pas le faire tourner du tout. Ce sont les points morts. Sans aide, le poids de la pédale laisse la manivelle se poser dans l’un d’eux, et alors le pied est bloqué. Le cordon tire le bouton vers la gauche, donc la manivelle s’arrête loin des points morts.",
    "Quand la manivelle s’arrête sur le côté, une poussée sur la pédale la fait démarrer tout de suite. Essaie un ressort faible et regarde-la s’arrêter près d’un point mort, ou du mauvais côté, où le pied ne peut pas la faire démarrer. Essaie ensuite le ressort comme sur le dessin."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre le ressort comme un cercle autour d’un montant avec une ligne jusqu’au bouton de manivelle. Ici, c’est un ressort à boudin qui enroule un barillet, et la ligne est un cordon. Le bâti, le sol, les poids des pièces, le frottement dans les paliers et la poussée du pied ont été inventés. Le pied n’est pas montré. Il n’appuie que tant que la pédale peut descendre.",
  values: { "Pushing": "Pousse", "Resting": "Au repos" },
  text: "Dispositif pour aider la manivelle d’un mouvement à pédale à passer les points morts. Le ressort hélicoïdal, A, tend à déplacer la manivelle, B, dans une direction à angle droit avec les points morts."
});
