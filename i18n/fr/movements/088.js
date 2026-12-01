M507.tr(88, {
  title: "Came et butées",
  lede: "Une came tourne tout le temps, mais le disque derrière elle avance par saccades. Chaque tour de la came pousse le disque d’un demi-tour, puis le laisse au repos. Cela change un tour régulier en un tour par à-coups.",
  alt: "Un grand disque plat avec deux pointes carrées près de son bord, une de chaque côté. Devant lui, une came plate plus petite, en forme de coquille d’escargot, tourne sur un arbre un peu décalé du centre du disque. Une marche du bord de la came se trouve juste sous la pointe de gauche.",
  parts: {
    cam: { name: "Came", note: "Une plaque plate en forme de coquille d’escargot, fixée à l’arbre qui tourne. La marche de son bord attrape les butées et les pousse." },
    disc: { name: "Disque", note: "Il tourne sur son propre centre, un peu décalé de l’arbre de la came. Il ne bouge que pendant que la came pousse l’une de ses butées." },
    stops: { name: "Butées", note: "Deux pointes carrées sur le disque, face à face. Regarde-les : la marche en pousse une, puis la lâche." },
    brake: { name: "Frein", note: "Un patin pressé sur le bord du disque par un ressort. Il frotte juste assez pour garder le disque immobile pendant son repos." }
  },
  controls: { centre: { label: "Centre du disque", options: { off: "À côté de l’arbre de la came", on: "Sur l’arbre de la came" } } },
  readouts: { cam: "Came", disc: "Disque" },
  how: [
    "La came tourne régulièrement. Son bord a une marche. Quand la marche arrive, elle attrape une butée du disque et la pousse. Pendant qu’elle pousse, le disque tourne avec la came.",
    "Le disque tourne sur un centre un peu décalé de l’arbre de la came. La butée poussée s’éloigne donc lentement de l’arbre de la came. Après un demi-tour, elle dépasse le haut de la marche et glisse. Le disque se repose pendant que la came finit son tour. Le reste du bord de la came descend vers l’intérieur, donc il glisse devant les butées qui attendent. Puis la marche atteint l’autre butée, qui attend maintenant là où la première avait commencé.",
    "Essaie Sur l’arbre de la came. Maintenant la butée reste toujours à la même distance de l’arbre de la came. Elle ne glisse jamais de la marche, donc le disque tourne simplement avec la came. Compare les deux lectures dans chaque cas."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La forme du bord de la came a été calculée pour que la marche attrape chaque butée et la lâche après un demi-tour. La plaque derrière, le moyeu rond fixe sur lequel tourne le disque et toutes les tailles ont été inventés. Brown ne dit pas ce qui garde le disque immobile pendant son repos, donc un patin de frein pressé par un ressort a été ajouté. Le choix du centre du disque a été ajouté pour montrer pourquoi les deux centres doivent être écartés.",
  values: { " turns": " tours" },
  text: "Un mouvement rotatif continu converti en mouvement rotatif intermittent. La roue à disque, B, portant les butées, C, D, tourne sur un centre excentré par rapport à la came, A. Quand on donne un mouvement rotatif continu à la came, A, un mouvement rotatif intermittent est communiqué à la roue, B. Les butées se dégagent du décalage de la came à chaque demi-révolution, la roue, B, restant au repos jusqu’à ce que la came ait achevé sa révolution, quand le même mouvement se répète."
});
