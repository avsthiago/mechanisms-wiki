M507.tr(121, {
  title: "Cliquet et roue à rochet",
  lede: "Une tige monte et descend, et une roue à rochet tourne par petits pas. Un doigt posé sur le disque oscillant, le cliquet, pousse les dents. Retourne le cliquet et la roue tourne dans l’autre sens.",
  alt: "Un grand disque rond avec une roue à rochet sur le même centre. Une tige descend d’en haut jusqu’à une cheville sur le côté droit du disque. Un doigt articulé sur le disque, en haut, repose dans le creux entre deux dents.",
  parts: {
    rod: { name: "Manivelle et bielle", note: "Une petite manivelle, en haut, fait monter et descendre la tige. La tige fait osciller le grand disque de part et d’autre." },
    disc: { name: "Disque oscillant", note: "Un grand disque qui tourne librement sur l’arbre de la roue à rochet. Il n’oscille que sur un petit trajet à chaque fois, et il porte le cliquet." },
    cog: { name: "Roue à rochet", note: "La roue qui est entraînée. Ses dents sont les mêmes des deux côtés. Regarde la dent rouge pour voir où elle va." },
    click: { name: "Cliquet", note: "Un doigt posé sur le disque. Il pousse une dent pendant un balancement et glisse sur les dents pendant l’autre." }
  },
  controls: { dir: { label: "Cliquet réglé vers", options: { fwd: "L’avant", back: "L’arrière" } } },
  readouts: { rod: "Tige", cog: "Roue à rochet" },
  speed: { label: "Vitesse de la manivelle" },
  how: [
    "La manivelle, en haut, fait monter et descendre la tige. La tige fait osciller le grand disque un peu vers la gauche, puis le ramène vers la droite. Le cliquet est fixé au disque, donc il oscille avec lui.",
    "Pendant un balancement, le cliquet accroche le côté d’une dent et fait avancer la roue à rochet d’une dent. Pendant l’autre, il glisse sur l’autre côté de la dent et retombe dans le creux suivant. La roue reste immobile pendant ce temps, donc elle avance par pas.",
    "Pour faire tourner la roue dans l’autre sens, retourne le cliquet. Il accroche alors l’autre côté des dents. Essaie L’avant, puis L’arrière, et regarde la dent rouge. Les raboteuses utilisent ce système pour avancer la pièce petit à petit."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre la tige coupée en haut, alors une petite manivelle a été ajoutée pour la faire bouger. Le bout de la tige est dessiné comme un simple œillet. La plaque, le socle, les chevilles, les dimensions et le nombre de dents ont été inventés. Le cliquet est un doigt droit au lieu de celui, courbe, de Brown. Pendant qu’on le retourne, la machine attend.",
  values: { " tooth": " dent", " teeth": " dents" },
  text: "Le mouvement rectiligne alternatif de la tige attachée à la roue-disque produit un mouvement rotatif intermittent de la roue dentée au moyen du cliquet attaché à la roue-disque. Ce mouvement, qui est réversible en retournant le cliquet, sert à l’avance des raboteuses et d’autres outils."
});
