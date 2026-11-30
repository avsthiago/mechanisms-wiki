M507.tr(75, {
  title: "Cliquet sur une barre oscillante",
  lede: "Une tige monte et descend, et une roue dentée tourne par pas. Une barre sur l’arbre de la roue oscille de va-et-vient, et un doigt à son extrémité pousse les dents. La roue ne tourne jamais que dans un sens.",
  alt: "Une grande roue avec beaucoup de dents inclinées. Une barre tourne sur son centre, avec un long bras vers le haut à gauche et un court bras vers le bas à droite. Une tige verticale pend du court bras. Un doigt au bout du long bras repose dans les dents, et un second doigt sur une cheville fixe repose dans les dents en haut à droite.",
  parts: {
    rod: { name: "Tige et disque de manivelle", note: "Une petite manivelle en bas fait monter et descendre la tige. La tige tire et pousse le court bras de la barre." },
    wheel: { name: "Roue à rochet", note: "Une roue à dents inclinées, appelée rochet. Regarde la dent rouge pour la voir avancer pas à pas." },
    pawl: { name: "Cliquet", note: "Un doigt au bout de la barre, appelé cliquet. Il pousse une dent à l’aller et glisse sur les dents au retour." },
    bar: { name: "Bras oscillant", note: "Il tourne librement sur l’arbre de la roue. La tige le fait osciller de va-et-vient." },
    click: { name: "Cliquet d’arrêt", note: "Un second doigt sur une cheville fixe, appelé cliquet d’arrêt. Il laisse la roue tourner vers l’avant et l’empêche de reculer." }
  },
  controls: { stroke: { label: "Course de la tige", options: { short: "Courte", mid: "Moyenne", long: "Longue" } } },
  speed: { label: "Vitesse de la manivelle", unit: " tr/min" },
  readouts: { strokes: "Courses", teeth: "Roue" },
  how: [
    "La manivelle en bas fait monter et descendre la tige. La tige fait osciller la barre sur l’arbre de la roue. Le long bras de la barre va et vient au-dessus de la roue.",
    "Quand le bras avance, le cliquet à son extrémité pousse une dent et la roue tourne avec lui. Quand le bras revient, le cliquet glisse sur les dents inclinées et retombe dans un nouveau creux. Le cliquet d’arrêt sur la cheville fixe empêche la roue d’être entraînée en arrière.",
    "La roue ne bouge qu’à l’aller, donc elle tourne par pas. Essaie Courte. Le cliquet ne dépasse jamais la dent suivante, donc la roue s’arrête après une poussée. Puis essaie Moyenne et Longue, et compte les dents pour chaque course."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre la tige coupée sous la roue, donc une petite manivelle a été ajoutée pour la faire bouger. La plaque, la base, les chevilles, les tailles et le nombre de dents ont été inventés. Le cliquet et le cliquet d’arrêt sont dessinés comme des doigts droits au lieu des doigts courbes de Brown.",
  values: { " tooth": " dent", " teeth": " dents" },
  text: "Le mouvement rectiligne alternatif de la tige, C, transmet un mouvement circulaire intermittent à la roue, A, au moyen du cliquet, B, à l’extrémité de la barre oscillante, D."
});
