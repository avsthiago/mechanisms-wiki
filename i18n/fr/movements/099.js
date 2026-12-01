M507.tr(99, {
  title: "Guide en spirale",
  lede: "Un disque plat porte une rainure en spirale sur sa face. Un petit galet se trouve dans la rainure et est tenu par une tige coulissante. Quand le disque tourne, la rainure pousse régulièrement le galet. Elle fait avancer un foret lentement et à un rythme égal.",
  alt: "Un grand disque vertical avec une nervure en spirale en relief de plusieurs tours sur sa face. En dessous, une tige coulisse de haut en bas entre deux guides. Un petit galet au sommet de la tige se trouve entre deux tours de la spirale.",
  parts: {
    disc: { name: "Disque", note: "La roue motrice. Elle tourne sur un arbre qui pointe droit vers toi." },
    thread: { name: "Nervure en spirale", note: "Une nervure en relief qui s’enroule vers l’extérieur depuis le milieu en plusieurs tours. L’espace entre deux tours est la piste où roule le galet." },
    roller: { name: "Galet", note: "Une petite roue qui se trouve entre deux tours de la nervure. Regarde-la : elle est poussée le long de la piste pendant que le disque tourne." },
    slide: { name: "Tige coulissante", note: "Elle porte le galet et glisse tout droit de haut en bas dans ses guides. Sur une perceuse, elle porterait le foret." }
  },
  controls: { dir: { label: "Tour", options: { fwd: "En avant", back: "En arrière", both: "Va-et-vient" } } },
  readouts: { t: "Tour du disque", s: "Déplacement du coulisseau" },
  values: { " turns": " tours" },
  how: [
    "Regarde le galet. Il se trouve dans l’espace entre deux tours de la spirale, donc il ne peut pas s’égarer. La tige à laquelle il est fixé ne peut que glisser de haut en bas, en ligne droite vers le milieu du disque.",
    "Pendant que le disque tourne, chaque tour de la nervure passe devant le galet et le pousse. Chaque tour complet du disque déplace le galet d’exactement un espace entre deux tours. C’est pourquoi la tige avance à un rythme égal et lent, quelle que soit la vitesse du disque.",
    "Essaie En avant. La tige descend. Au bout de la rainure, le galet ne peut pas aller plus loin, donc le disque s’arrête. Essaie maintenant En arrière, puis Va-et-vient. Faire tourner le disque dans l’autre sens ramène la tige."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre une rainure ; ici elle est dessinée comme une nervure en relief, avec le galet entre deux tours. La tige, les guides, le support, le nombre de tours et toutes les dimensions sont inventés. Brown ne donne pas de foret, donc aucun n’est montré. Dans le modèle, le disque s’arrête quand le galet atteint l’un ou l’autre bout de la spirale.",
  text: "Guide en spirale fixé sur la face d’un disque ; employé pour le mouvement d’avance d’une machine à percer."
});
