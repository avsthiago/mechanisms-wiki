M507.tr(113, {
  title: "Pignon et crémaillère",
  lede: "Un petit engrenage, appelé pignon, tourne contre une barre droite à dents, appelée crémaillère. Quand l’engrenage tourne, la barre glisse. Quand la barre est poussée, l’engrenage tourne. Il change la rotation en mouvement droit, ou l’inverse.",
  alt: "Une longue table plate repose sur deux galets ronds. Sous la table pend une courte barre avec des dents sur son bord bas. Un engrenage en dessous s’engrène avec ces dents, tournant sur un court arbre dans une plaque verticale.",
  parts: {
    pinion: { name: "Pignon", note: "Le petit engrenage qui tourne. Ses dents entrent dans les creux de la crémaillère. Regarde la bande rouge pour le voir tourner dans un sens, puis revenir." },
    rack: { name: "Crémaillère et table", note: "Une barre avec des dents le long de son bord bas, fixée sous une table plate. Elle glisse vers la gauche et vers la droite. Regarde le bloc rouge sur la table." },
    roller: { name: "Galets", note: "Deux galets ronds portent la table. Ils restent en place et tournent pendant que la table glisse sur eux." }
  },
  controls: { size: { label: "Taille du pignon", options: { small: "Petit", mid: "Moyen", large: "Grand" } } },
  readouts: { a: "Pignon", x: "Table" },
  how: [
    "L’engrenage tourne dans un sens et ses dents poussent les dents de la crémaillère. La crémaillère et la table au-dessus glissent sur le côté. À la fin de l’oscillation, l’engrenage tourne en sens inverse, et la table revient.",
    "L’engrenage et la crémaillère bougent ensemble, dent pour dent. Pour chaque dent qui passe au point de contact, la table avance d’une dent. Donc un engrenage qui fait un tour fait glisser la table aussi loin que la longueur de sa jante. Cela marche dans les deux sens. Pousse la table et l’engrenage tourne.",
    "Essaie Petit, puis Grand. L’engrenage oscille de la même quantité chaque fois, mais regarde jusqu’où va le bloc rouge sur la table."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre la crémaillère sur une table posée sur deux galets, avec l’engrenage en dessous. La plaque verticale et le socle, la façon dont l’engrenage oscille d’avant en arrière, les dimensions et le nombre de dents sont inventés. Le choix de la taille de l’engrenage a été ajouté pour montrer ce qu’il change.",
  text: "Mouvement circulaire en mouvement rectiligne, ou l’inverse, au moyen d’un pignon et d’une crémaillère."
});
