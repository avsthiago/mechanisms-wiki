M507.tr(488, {
  title: "Hélice",
  lede: "Deux pales vrillées sur un arbre à l’arrière d’un bateau. Chaque pale est un petit morceau de filet de vis. En tournant, elle se visse vers l’avant dans l’eau, comme un boulon qui tourne dans un écrou, et pousse le bateau.",
  alt: "Une hélice à deux larges pales sur un arbre horizontal, vue de côté. Des points bleus passent devant elle de gauche à droite et accélèrent derrière.",
  parts: {
    blades: { name: "Pales", note: "Deux larges pales, chacune une tranche de filet de vis. Leur inclinaison repousse l’eau vers l’arrière quand elles tournent." },
    hub: { name: "Moyeu", note: "Le gros bossage qui tient les pales sur l’arbre. Regarde la bande rouge pour le suivre dans sa rotation." },
    shaft: { name: "Arbre", note: "Sort de l’arrière du bateau. La machine le fait tourner." }
  },
  controls: { pitch: { label: "Pas", options: { "200": "Fin", "330": "Comme dessiné", "520": "Grand" } } },
  readouts: { p: "Avance par tour", v: "Bateau" },
  viewLabels: { side: "De bout" },
  how: [
    "Regarde une pale. Elle n’est pas plate mais vrillée, comme un tour de vis coupé court. Quand l’arbre tourne, les faces inclinées balaient l’eau et la repoussent vers l’arrière, vers la droite. Regarde les points accélérer derrière les pales.",
    "Une vis qui tourne dans un écrou avance d’un filet à chaque tour. L’hélice essaie de faire de même dans l’eau, donc chaque tour devrait porter le bateau vers l’avant d’un tour de pale. Cette distance s’appelle le pas. L’eau cède un peu, donc le bateau avance un peu moins. Cette perte s’appelle le glissement.",
    "Essaie un grand pas. Les pales sont plus inclinées, donc chaque tour fait avancer le bateau plus loin, mais chaque tour demande plus d’effort à la machine. Un pas fin est facile à tourner mais fait moins avancer le bateau. Compare la vitesse de départ des points."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les tailles et la courbe exacte des pales sont inventées. L’écoulement suit une règle simple : l’eau arrive aux pales à la vitesse de la vis, et repart plus vite qu’elle n’est venue. Le glissement est fixé à un quart.",
  values: {},
  text: "Hélice. Les pales sont des sections d’un filet de vis, et leur rotation dans l’eau a le même effet que le travail d’une vis dans un écrou, produisant un mouvement dans la direction de l’axe et propulsant ainsi le navire."
});
