M507.tr(339, {
  title: "Parallélogramme à bout coulissant",
  lede: "Dans une machine sans balancier, la tige de piston pousse une manivelle placée au-dessus. Son sommet doit quand même monter et descendre en ligne droite. Ici, un bout de barre coulisse dans une fente droite, et une barre de rayon tient le milieu de la barre. L’autre bout de la barre se déplace alors sur une ligne parfaitement droite.",
  alt: "Un bâti de machine en arche, transparent, avec une manivelle en haut et un cylindre en bas. Une barre jaune va d’un bloc vert qui coulisse dans une fente à gauche jusqu’à la tige de piston rouge à droite. Une barre de rayon orange relie le milieu de la barre jaune à une cheville fixe sur le bâti. Une ligne sombre montre le trajet droit du sommet de la tige de piston.",
  parts: {
    crank: { name: "Manivelle et bielle", note: "La manivelle tourne en haut du bâti. La bielle la relie au sommet de la tige de piston." },
    bar: { name: "Barre coulissante", note: "Un bout coulisse dans la fente, l’autre est articulé au sommet de la tige de piston. La barre de rayon tient son milieu." },
    radius: { name: "Barre de rayon", note: "Oscille autour d’une cheville fixe sur le bâti. Sa longueur est égale à la moitié de la barre coulissante." },
    slide: { name: "Bloc coulissant", note: "Porte le bout de la barre coulissante le long de la fente droite à gauche." },
    piston: { name: "Tige de piston", note: "Descend dans le cylindre. Regarde la cheville rouge à son sommet : la ligne sombre est son trajet." }
  },
  controls: { k: { label: "Longueur de la barre de rayon", presets: { 96: "Plus courte", 100: "Comme sur le dessin", 104: "Plus longue" } } },
  readouts: { off: "Écart", y: "Piston" },
  closed: "Cylindre",
  how: [
    "Le bloc coulissant garde un bout de la barre jaune sur une ligne droite horizontale. La barre de rayon est articulée au milieu de la barre jaune. Elle est exactement deux fois plus courte que la barre jaune, et sa cheville fixe se trouve sur la ligne de la fente.",
    "La cheville fixe, le bout coulissant et le bout du piston sont donc tous à la même distance de la cheville du milieu. Ils se trouvent sur un cercle autour d’elle. La fente passe par la cheville fixe, donc le bout du piston doit rester sur la ligne verticale qui passe par cette cheville. Ce n’est pas presque droit, mais vraiment droit.",
    "Regarde la mesure Écart. Comme sur le dessin, elle reste à zéro. Essaie Plus courte ou Plus longue. Maintenant la cheville rouge passe d’un côté de la cheville fixe, sur une ligne qui n’est plus tout à fait droite. La tige de piston doit pencher pour la suivre. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le bâti est dessiné plat et transparent, et la manivelle, le cylindre et toutes les dimensions ont été inventés pour s’accorder au dessin. La cheville fixe est un peu au-dessus du haut de la course, pour que les pièces ne s’empilent jamais dessus. Les autres longueurs de barre de rayon ont été ajoutées pour comparer.",
  text: "Parallélogramme pour machines à action directe. Ici, le bout de la barre, B, C, est relié à la tige de piston, et le bout, B, coulisse dans une fente fixe, D. La barre de rayon, F, A, est reliée en F à un pivot fixe, et en A, à mi-chemin entre les bouts de B, C."
});
