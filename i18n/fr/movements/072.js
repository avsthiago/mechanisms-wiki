M507.tr(72, {
  title: "Marteau à bascule",
  lede: "Une roue qui tourne, avec des cames, soulève un lourd marteau et le laisse retomber, encore et encore. Chaque came donne un coup. Les anciennes forges utilisaient cela, avec une roue hydraulique pour fournir le travail, pour battre le fer chaud et lui donner forme.",
  alt: "Un long bras de marteau bascule sur une cheville à son extrémité droite. Sa lourde tête repose sur une barre de fer posée sur un haut bloc d’enclume à gauche. Sous le milieu du bras, une roue à quatre cames courbes tourne, soulève le bras par un court ergot, puis le laisse retomber.",
  parts: {
    wiper: { name: "Roue à cames", note: "Une roue à quatre cames courbes, appelées levées. Chacune soulève le marteau une fois par tour. Regarde la came rouge pour compter les tours." },
    hammer: { name: "Marteau", note: "Une lourde tête au bout d’un long bras, appelé manche. Le bras bascule sur une cheville à son extrémité droite." },
    lug: { name: "Ergot", note: "Un court bouton sous le bras. Les cames le poussent pour soulever le marteau." },
    work: { name: "Barre de fer", note: "Le fer chaud que l’on façonne. Il repose sur l’enclume, un lourd bloc qui reçoit chaque coup." }
  },
  controls: { cams: { label: "Cames sur la roue", options: { "2": "Deux", "4": "Quatre", "6": "Six" } } },
  readouts: { turns: "Roue", blows: "Coups" },
  how: [
    "La roue tourne dans le sens des aiguilles d’une montre. Une came glisse sous l’ergot et le pousse vers le haut. Le bras bascule sur sa cheville, donc la tête à l’autre bout monte encore plus haut que l’ergot.",
    "Quand la pointe de la came dépasse l’ergot, plus rien ne retient le marteau. Il tombe sous son propre poids et frappe le fer. Avec quatre cames, la roue donne quatre coups à chaque tour.",
    "Essaie deux, quatre et six cames, et compare les coups avec les tours de la roue. Puis essaie six cames à pleine vitesse. Regarde si le marteau a le temps de tomber jusqu’en bas."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La forme exacte des cames, le montant qui tient l’arbre de la roue, la cheville et les joues sur lesquelles le bras bascule, et la barre de fer ont été inventés. Le marteau tombe librement sous son propre poids, comme un vrai. Le choix de deux ou six cames a été ajouté pour comparer.",
  values: { " turn": " tour", " turns": " tours" },
  text: "Un mouvement de marteau à bascule : la révolution de la roue à cames ou à levées, B, soulève le marteau, A, quatre fois à chaque révolution."
});
