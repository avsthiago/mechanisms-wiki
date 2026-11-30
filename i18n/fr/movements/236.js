M507.tr(236, {
  title: "Levier à deux cliquets, presque continu",
  lede: "Un long levier bascule autour d’une cheville. Deux cliquets, de petits crans, pendent de lui de part et d’autre de la cheville. Pendant qu’un bout du levier descend, l’autre monte, donc un cliquet est toujours prêt à pousser la roue. La roue tourne presque sans s’arrêter.",
  alt: "Une roue dentée à grandes dents en dents de scie. Un long levier avec une poignée bascule autour d’une cheville au-dessus et à droite de la roue. Deux longs cliquets pendent du levier, un de chaque côté de la cheville, et reposent en haut à gauche de la roue. Une manivelle et une bielle au-dessus font basculer le levier.",
  parts: {
    crank: { name: "Manivelle et bielle", note: "Une grande manivelle et une bielle qui font basculer le levier par sa poignée. Elles remplacent une main ou une machine." },
    lever: { name: "Bras oscillant", note: "Un levier, une barre qui bascule autour d’une cheville fixe. Quand un côté descend, l’autre monte." },
    pawls: { name: "Deux cliquets", note: "Deux crans suspendus au levier, un de chaque côté de la cheville. Regarde-les : l’un pousse une dent pendant que l’autre glisse en arrière, puis ils échangent." },
    wheel: { name: "Roue à rochet", note: "La roue qui est tournée. Chaque dent a une longue pente et une courte face raide. La marque rouge montre de combien elle a tourné." }
  },
  controls: { swing: { label: "Basculement du levier", options: { "26": "Petit", "36": "Moyen", "48": "Grand" } } },
  speed: { label: "Vitesse de la manivelle", unit: " tr/min" },
  readouts: { turns: "Roue", lever: "Levier" },
  how: [
    "Une manivelle fait basculer le long levier d’un côté à l’autre autour de sa cheville fixe. Un cliquet pend du levier d’un côté de la cheville et l’autre cliquet pend de l’autre côté. Leurs pointes reposent sur les dents de la roue.",
    "Les deux côtés du levier vont en sens contraires. Quand un cliquet est porté vers l’avant, il pousse une dent et fait tourner la roue. En même temps, l’autre cliquet glisse en arrière sur les dents et tombe dans un creux. Puis le levier repart dans l’autre sens et les deux échangent leurs rôles. La roue ne fait qu’une courte pause pendant l’échange.",
    "Essaie les trois basculements du levier. Un petit basculement ne fait avancer la roue que de peu à chaque fois, et elle attend plus longtemps entre les poussées. Un grand basculement la fait avancer de plusieurs dents presque sans attente."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre le bout à poignée du levier libre, donc une manivelle et une bielle ont été ajoutées pour le faire basculer. La plaque de fond, le socle, les chevilles, le nombre de dents et les dimensions ont été inventés. Les dents et les pointes des cliquets sont formées un peu différemment du dessin pour qu’elles fonctionnent.",
  values: { " turns": " tours" },
  text: "Un mouvement circulaire presque continu est communiqué à la roue à rochet par la vibration du levier a, auquel sont attachés les deux cliquets b et c."
});
