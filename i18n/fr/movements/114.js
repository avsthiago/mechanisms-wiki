M507.tr(114, {
  title: "Pignon à dents partielles et deux crémaillères",
  lede: "Un petit engrenage, appelé pignon, qui a des dents sur une partie seulement de sa jante, tourne sans arrêt. Il pousse un cadre dans un sens, se repose un instant, puis le repousse dans l’autre sens. Une rotation régulière devient une poussée, un repos, une traction, un repos.",
  alt: "Un cadre ovale en forme d’anneau aux bouts ronds, avec une rangée de dents d’engrenage le long de l’intérieur droit de son haut et une autre le long de son bas. À l’intérieur, un petit engrenage tourne, avec des dents sur une partie seulement de sa jante. Une tige sort de chaque bout du cadre et glisse dans un montant.",
  parts: {
    gear: { name: "Pignon à dents partielles", note: "Un petit engrenage avec des dents sur une partie seulement de sa jante. Il tourne tout le temps. Regarde la bande rouge pour compter ses tours." },
    frame: { name: "Cadre à crémaillères", note: "Un cadre avec une rangée de dents le long de l’intérieur de son bord haut et une autre le long de son bord bas. Chaque rangée s’appelle une crémaillère." },
    rod: { name: "Tiges d’extrémité", note: "Deux tiges fixées aux bouts du cadre. Elles glissent dans les montants et gardent le cadre en ligne droite." }
  },
  controls: { k: { label: "Dents du pignon", options: { "5": "5 dents", "6": "6 dents", "7": "7 dents" } } },
  readouts: { turns: "Pignon", pos: "Cadre" },
  values: { " turns": " tours" },
  how: [
    "Le pignon tourne tout le temps dans le sens des aiguilles d’une montre. D’abord ses dents rencontrent la rangée du haut. Le haut d’une roue qui tourne dans ce sens va vers la droite, donc le cadre est poussé vers la droite.",
    "Ensuite la dernière dent quitte la rangée du haut et le cadre s’arrête. La partie lisse de la jante passe sans rien toucher. Un demi-tour plus tard, la première dent rencontre la rangée du bas. Le bas de la roue va vers la gauche, donc le cadre est repoussé vers la gauche. Puis il se repose de nouveau.",
    "Chaque dent du pignon fait avancer le cadre d’une dent. Essaie 5 dents, puis 7, et regarde jusqu’où va le cadre."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les dents couvrent moins de la moitié de la jante du pignon, pour qu’une rangée lâche avant que l’autre soit atteinte ; sinon le cadre se coincerait. Les montants, le socle, la plaque derrière, les tiges d’extrémité, les dimensions et le nombre de dents sont inventés. Le choix de 5, 6 ou 7 dents a été ajouté pour comparer.",
  text: "Mouvement circulaire uniforme transformé en mouvement rectiligne alternatif, au moyen d’un pignon mutilé, qui entraîne alternativement la crémaillère du haut et celle du bas."
});
