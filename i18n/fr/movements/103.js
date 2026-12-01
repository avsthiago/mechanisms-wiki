M507.tr(103, {
  title: "Vis et chariot",
  lede: "Une longue vis est tournée par une poignée. Un bloc sur la vis ne peut pas tourner, donc il est poussé le long de la vis. C’est ainsi qu’un tour ou un étau déplace quelque chose en ligne droite, lentement et avec précision.",
  alt: "Une longue vis horizontale traverse une plaque verticale à gauche, avec une poignée à l’extérieur. Un bloc percé d’un trou pour la vis se tient sur un rail droit en dessous. Une bande rouge sur le bloc montre où il se trouve.",
  parts: {
    screw: { name: "Vis", note: "Une longue tige avec un filet enroulé autour. Regarde la bande rouge à son bout pour compter les tours." },
    crank: { name: "Poignée", note: "Elle fait tourner la vis à la main. Dans une vraie machine, un moteur pourrait le faire." },
    slide: { name: "Chariot", note: "Un bloc avec un trou fileté, appelé écrou, autour de la vis. Il roule sur un rail et ne peut pas tourner. Regarde la bande rouge : elle montre de combien le chariot a avancé." }
  },
  controls: { dir: { label: "Tour", options: { fwd: "En avant", back: "En arrière", both: "Va-et-vient" } } },
  readouts: { t: "Tours de la vis", s: "Déplacement du chariot" },
  values: { " turns": " tours" },
  how: [
    "Tourne la poignée et la vis tourne. Le chariot a un trou fileté autour de la vis, mais il repose sur un rail et ne peut pas tourner avec elle. Donc le filet le pousse le long, comme un écrou qui avance sur un boulon.",
    "En un tour de la vis, le chariot avance exactement de l’écart qui sépare un filet du suivant. Deux tours le font avancer deux fois plus loin. Les petites marques sur le rail sont espacées d’un écart, donc tu peux les compter. Tourne la vis dans l’autre sens et le chariot revient.",
    "Essaie En avant. Le chariot avance jusqu’à ce qu’il approche du bout de la vis, puis la vis s’arrête. Essaie maintenant En arrière, puis Va-et-vient. Compare les tours avec les millimètres parcourus."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La poignée, le rail, le socle, la taille du filet et les marques de la règle sont inventés. Brown ne montre qu’un bout carré sur la vis pour une poignée. La vis tourne dans un trou d’une plaque, comme sur le dessin, et son autre bout est libre. Dans le modèle, la vis s’arrête de tourner quand le chariot approche de l’un ou l’autre bout.",
  text: "Mouvement rectiligne du chariot produit par la rotation de la vis."
});
