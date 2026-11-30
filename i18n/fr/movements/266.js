M507.tr(266, {
  title: "Vis différentielle",
  lede: "Un arbre porte deux vis dont les filets n’ont pas le même pas. Quand on fait tourner l’arbre, un palier coulissant ne bouge que de la petite différence entre eux. On obtient une poussée très fine, lente et forte avec une simple manivelle.",
  alt: "Un arbre horizontal avec une manivelle à son bout gauche. Une vis, vers la gauche, traverse un haut palier fixé à un socle. Une seconde vis, vers la droite, traverse un palier plus petit posé librement sur le socle et qui peut glisser.",
  parts: {
    shaft: { name: "Arbre et vis", note: "Un arbre avec deux vis dessus. Le filet de gauche a un pas un peu plus large que celui de droite. La bande sombre montre qu’il tourne." },
    fixed: { name: "Palier fixe", note: "Un écrou fixé au socle. Quand l’arbre tourne dedans, tout l’arbre avance en se vissant." },
    slide: { name: "Palier coulissant", note: "Un écrou qui peut glisser sur le socle mais ne peut pas tourner. Regarde la ligne rouge sur son pied avancer lentement." },
    crank: { name: "Manivelle", note: "La poignée qui fait tourner l’arbre." }
  },
  controls: { p2: { label: "Vis de droite", options: { "14": "Même filet", "12": "Un peu plus fin", "8": "Beaucoup plus fin" } } },
  readouts: { s: "Arbre avancé de", b: "Palier avancé de", t: "Par tour" },
  how: [
    "Tourne la manivelle et l’arbre se visse à travers le palier fixe, donc tout l’arbre avance. En même temps, la vis de droite tourne dans le palier coulissant. Le palier coulissant avance aussi, mais bien moins que l’arbre.",
    "À chaque tour, la vis de gauche fait avancer l’arbre d’un pas large. Dans le même tour, la vis de droite ramène le palier coulissant en arrière d’un pas étroit. Il reste la petite différence entre les deux, donc le palier avance très lentement.",
    "Essaie Même filet : le palier coulissant reste immobile pendant que l’arbre avance. Puis essaie Un peu plus fin et Beaucoup plus fin, et regarde la ligne rouge."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les pas des filets et les dimensions ont été inventés. Brown ne montre pas comment le palier coulissant est empêché de tourner ; ici il repose simplement sur le socle. Un vrai arbre ne peut se visser que jusqu’à un certain point, donc le modèle tourne la manivelle dans l’autre sens à chaque bout de sa course.",
  values: {},
  text: "L’arbre porte deux vis de pas différents, l’une se vissant dans un palier fixe, et l’autre dans un palier libre de se déplacer en va-et-vient. Le mouvement de rotation de l’arbre donne un mouvement rectiligne au palier mobile, d’une distance égale à la différence des pas, à chaque révolution."
});
