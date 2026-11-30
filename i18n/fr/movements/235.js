M507.tr(235, {
  title: "Bras à taquet et roue à rochet",
  lede: "Un long bras balance de haut en bas. Un crochet articulé à son bout, appelé taquet, accroche une pointe d’une roue en étoile et la pousse quand le bras monte. En descendant, le crochet se replie pour laisser passer. La roue ne tourne donc que dans un sens.",
  alt: "Une roue en étoile à six pointes aiguës. En dessous à droite, un long bras presque horizontal est articulé à son bout droit. Un crochet pointu est articulé au bout gauche du bras et penche vers l’étoile. Un petit ressort à boudin sous le bras relie la queue du crochet au bras. Un doigt courbe pend d’une cheville au-dessus de l’étoile et repose entre deux pointes sur son côté gauche.",
  parts: {
    wheel: { name: "Roue étoilée", note: "Une roue à six pointes aiguës, comme une étoile. Elle est poussée d’une pointe à la fois. Regarde la marque rouge sur sa face." },
    arm: { name: "Bras oscillant", note: "Une longue barre articulée à son bout droit. Elle balance de haut en bas et porte le taquet." },
    tappet: { name: "Taquet", note: "Un crochet pointu articulé sur le bras. En montant, sa pointe pousse l’étoile. En descendant, il se replie et glisse sur la pointe suivante. Regarde-le." },
    click: { name: "Doigt de retenue", note: "Un doigt courbe sur une cheville fixe, posé entre deux pointes de l’étoile. Il laisse l’étoile tourner vers l’avant et l’empêche de revenir en arrière." },
    spring: { name: "Petit ressort", note: "Un ressort à boudin de la queue du taquet au bras. Il tient le taquet contre une cheville d’arrêt, et s’étire quand le taquet se replie." }
  },
  controls: { swing: { label: "Basculement du bras", unit: "°", presets: { 8: "Petit", 26: "Moyen", 40: "Large" } } },
  speed: { label: "Basculements", unit: " par min" },
  readouts: { arm: "Bras", wheel: "Roue", teeth: "Avancée" },
  how: [
    "Le long bras monte, puis descend. Un crochet pointu appelé taquet est articulé à son bout gauche et penche vers l’étoile. Un petit ressort sous le bras tient le crochet contre une cheville d’arrêt.",
    "En montant, la pointe du crochet rencontre le dessous d’une pointe de l’étoile. La cheville d’arrêt ne laisse pas le crochet céder, donc il pousse l’étoile. En descendant, le crochet rencontre le dessus de la pointe suivante. Cette fois il peut céder. Il se replie vers l’extérieur, glisse autour de la pointe et le ressort le ramène. Un doigt courbe sur une cheville fixe empêche l’étoile de reculer.",
    "Essaie le petit basculement. Le crochet n’atteint jamais l’étoile, donc l’étoile ne bouge pas. Puis essaie Moyen et Large. L’étoile avance d’une pointe à chaque basculement, parce que le crochet lâche une pointe dès qu’il l’a poussée hors de son chemin."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine le taquet couché le long du bras. Ici, il se dresse depuis le bout du bras, pour que sa pointe s’écarte de l’étoile quand il se replie. Brown montre le ressort comme un fil mince enroulé. Ici, c’est un ressort à boudin. La cheville d’arrêt du taquet, la plaque derrière, les chevilles, les dimensions et les formes exactes du crochet et du doigt ont été inventées. Brown ne dit pas ce qu’est le doigt courbe. Ici, c’est un doigt de retenue qui repose sur l’étoile par son propre poids.",
  values: { " point": " pointe", " points": " pointes" },
  text: "L’oscillation du bras à taquet produit un mouvement rotatif intermittent de la roue à rochet. Le petit ressort au bas du bras à taquet maintient le taquet dans la position montrée sur le dessin quand le bras monte, tout en lui permettant de passer les dents au retour."
});
