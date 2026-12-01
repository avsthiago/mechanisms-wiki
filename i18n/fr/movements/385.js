M507.tr(385, {
  title: "Ferme-porte russe",
  lede: "Deux barres jointes en haut portent un poids au-dessus d’une porte. Ouvrir la porte rapproche les bouts du bas des barres, ce qui soulève le poids. Lâche, et le poids redescend et pousse la porte pour la fermer.",
  alt: "Deux barres droites se rejoignent en une articulation en haut, comme un toit. Un poids en forme de poire pend à l’articulation, à un crochet. Le bout du bas d’une barre repose sur une cheville verticale fixée à la porte, l’autre sur une cheville fixée au mur à côté de la porte.",
  parts: {
    frame: { name: "Cheville du mur", note: "Une cheville verticale qui tourne dans une douille fixée au mur. Elle laisse les barres pivoter pour suivre la porte." },
    door: { name: "Porte et sa cheville", note: "La porte pivote sur ses gonds. Sa cheville tourne dans une douille fixée à la porte, comme la cheville du mur." },
    links: { name: "Barres", note: "Deux barres jointes en haut par une cheville, formant une genouillère. Le bout rouge de la cheville marque l’articulation." },
    weight: { name: "Poids", note: "Il pend à l’articulation. C’est sa chute qui ferme la porte." }
  },
  controls: { open: { label: "Ouvrir la porte jusqu’à" } },
  readouts: { a: "Porte", h: "Poids levé", m: "Mû par" },
  viewLabels: { top: "Dessus" },
  how: [
    "Quand la porte est fermée, les deux chevilles sont éloignées et les barres sont couchées bas, comme un toit plat. Ouvre la porte et sa cheville tourne vers celle du mur. Les barres se dressent plus raides et le poids monte.",
    "Lâche et le poids veut descendre. Il ne peut descendre que si les barres se recouchent. Cela écarte les deux chevilles, et la seule façon pour elles de s’écarter est que la porte se referme. Les chevilles tournent dans leurs douilles pour que les barres puissent suivre la porte.",
    "Plus la porte s’ouvre grand, plus le poids monte haut, et plus il pousse fort en retour. Essaie 45°, puis 120°, et compare la hauteur à laquelle monte le poids."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les barres, le poids et les chevilles. La porte, le mur, les douilles et toutes les dimensions ont été inventés. La porte est ouverte pour toi, puis lâchée. Sa vitesse de fermeture vient du poids, de la lourdeur de la porte et d’un peu de frottement dans les gonds.",
  values: { "hand": "main", "weight": "poids", "shut": "fermée" },
  text: "Dispositif employé en Russie pour fermer les portes. Une cheville est ajustée dans une douille fixée à la porte et y tourne, et l’autre est fixée de la même manière au châssis. En ouvrant la porte, les chevilles sont rapprochées, et le poids est soulevé. Le poids ferme la porte en abaissant l’articulation de la genouillère vers une ligne droite, et en élargissant ainsi l’espace entre les chevilles."
});
