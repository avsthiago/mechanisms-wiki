M507.tr(136, {
  title: "Roue-came à dents",
  lede: "Une roue a une couronne de dents taillées dans sa face plate. Une tige, pressée contre les dents par un ressort, est poussée vers l’extérieur par chaque dent et ramenée entre elles. La roue tourne, et la tige va et vient en ligne droite.",
  alt: "Une roue ronde sur un arbre horizontal, tenue par un palier droit à gauche. Sa face de droite a une couronne de dents pointues. Une tige venant d’un mur à droite appuie sur les dents. Un ressort en spirale entoure la tige, entre une bague et le mur.",
  parts: {
    wheel: { name: "Roue-came", note: "Une roue ronde sur un arbre. Une couronne de dents est taillée dans sa face plate. Les dents poussent la tige pendant que la roue tourne." },
    rod: { name: "Tige", note: "Elle glisse d’avant en arrière dans un trou du mur. Son bout plat repose sur les dents." },
    spring: { name: "Ressort", note: "Une spirale autour de la tige. Il repousse la tige contre les dents, donc elle ne les quitte jamais." },
    mark: { name: "Bague repère", note: "Une bague au bout lointain de la tige. Regarde-la sortir et rentrer à chaque dent." }
  },
  controls: { shape: { label: "Forme des dents", options: { tri: "Pointues", round: "Arrondies", saw: "En dents de scie" } } },
  readouts: { w: "Roue", x: "Tige sortie", n: "Courses" },
  how: [
    "La roue tourne sur son arbre. Le bout plat de la tige repose sur la couronne de dents. Quand une dent arrive, sa pente pousse la tige vers la droite. Puis la dent passe, et le ressort repousse la tige vers la gauche.",
    "La tige sort et rentre une fois pour chaque dent qui passe devant elle. La roue a beaucoup de dents, donc la tige fait beaucoup de courtes courses à chaque tour. Sa position est simplement la hauteur de la dent sous son bout.",
    "La forme des dents décide de la façon dont la tige bouge. Essaie Pointues, puis Arrondies, puis En dents de scie. Avec En dents de scie, la tige est poussée lentement, puis retombe vite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine la roue de côté, donc les dents apparaissent comme un bord en zigzag. Ici elles sont taillées dans la face plate de la roue. Le nombre et la hauteur des dents, le palier et le socle, le mur et son trou, la bague sur la tige et la bague repère ont été inventés. Brown ne dit pas ce qui presse la tige sur les dents, alors il dessine un ressort, comme ici. Les autres formes de dents ont été ajoutées pour comparer.",
  text: "Une roue-came — dont une vue de côté est montrée — a sa jante formée en dents, ou faite de n’importe quel profil désiré. La tige à droite est faite pour appuyer constamment contre les dents ou le bord de la jante. En faisant tourner la roue, un mouvement rectiligne alternatif est communiqué à la tige. Le caractère de ce mouvement peut être varié en modifiant la forme des dents ou le profil du bord de la jante de la roue."
});
