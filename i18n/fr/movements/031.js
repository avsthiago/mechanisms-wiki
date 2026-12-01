M507.tr(31, {
  title: "Vis sans fin et roue tangente",
  lede: "Une vis sur un arbre couché fait tourner une roue dentée placée juste en dessous. À chaque tour de la vis, la roue avance d’une seule dent. Cela change un arbre rapide en un arbre très lent et très fort, à angle droit avec le premier.",
  alt: "Une grande roue dentée debout, vue de face. Au-dessus, une courte vis sur un arbre couché a son filet dans un creux entre les dents du haut. Une manivelle fait tourner la vis, et une dent de la roue est rouge.",
  parts: {
    worm: { name: "Vis sans fin", note: "Une courte vis fixée sur l’arbre couché. Regarde la bande rouge sur son arbre pour compter ses tours." },
    wheel: { name: "Roue tangente", note: "Une roue dentée dont les dents du haut sont dans le filet de la vis. Regarde la dent rouge avancer lentement, d’une dent à chaque tour de la vis." },
    crank: { name: "Manivelle", note: "La poignée qui fait tourner la vis. Dans une vraie machine, c’est un moteur qui le ferait." }
  },
  controls: { starts: { label: "Vis", options: { 1: "Un filet", 2: "Deux filets" } } },
  readouts: { in: "Vis", out: "Roue" },
  how: [
    "Tourne la manivelle : la vis, appelée vis sans fin, tourne sur son arbre. Son filet semble glisser de côté le long de l’arbre. Il est dans un creux entre deux dents de la roue, donc il pousse une dent.",
    "En un tour de la vis, le filet avance de la distance qui sépare un filet du suivant. Cette distance est la même que celle d’une dent à la suivante. Donc un tour fait avancer la roue d’une dent. La roue ne peut pas faire tourner la vis en sens inverse, car pousser une dent la coince contre le filet.",
    "Certaines vis ont deux filets enroulés côte à côte. Alors chaque tour fait avancer la roue de deux dents, et elle va deux fois plus vite. Essaie Un filet, puis Deux filets, et regarde la dent rouge."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La manivelle, la plaque et les paliers qui tiennent les arbres, les tailles et le nombre de dents ont été inventés. La roue a des dents droites et simples, comme sur le dessin. Une vraie roue tangente a des dents inclinées et creusées, pour que le filet appuie sur toute la dent. La vis à deux filets a été ajoutée pour comparer.",
  values: {},
  text: "Vis sans fin (ou vis infinie) et roue tangente. Cela produit le même résultat que le N° 29 ; et comme c’est plus facile à construire, on l’emploie plus souvent."
});
