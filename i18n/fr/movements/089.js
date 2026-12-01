M507.tr(89, {
  title: "Excentrique",
  lede: "Un disque rond est fixé sur un arbre, mais décalé de son centre. On appelle cela un excentrique. Quand l’arbre tourne, le disque tourne de travers et pousse une tige de va-et-vient. Les machines à vapeur l’utilisaient pour ouvrir et fermer leurs soupapes.",
  alt: "Un disque rond sur un arbre, décentré, tourne à l’intérieur d’un anneau serré autour de lui en deux moitiés boulonnées ensemble. Une tige boulonnée à l’anneau va vers la droite, jusqu’à un petit bloc qui glisse entre deux rails.",
  parts: {
    disc: { name: "Disque excentrique", note: "Un disque rond fixé sur l’arbre loin de son centre. La cheville rouge marque le centre du disque. Regarde-la tourner autour de l’arbre." },
    strap: { name: "Collier", note: "Un anneau en deux moitiés, boulonnées ensemble autour du disque. Le disque tourne à l’intérieur, donc le collier ne fait que se déplacer et s’incliner." },
    rod: { name: "Tige d’excentrique", note: "Boulonnée au collier, donc les deux se déplacent d’un seul bloc. Elle s’incline un peu quand le disque tourne." },
    valve: { name: "Glissière et tige de soupape", note: "Un bloc qui glisse entre deux rails fixes, avec une tige droite de l’autre côté. Dans une machine, cette tige ferait marcher la soupape." }
  },
  controls: { e: { label: "Excentration du disque", options: { "18": "Petite", "28": "Moyenne", "37.5": "Comme dessinée" } } },
  readouts: { x: "Course de la tige", a: "Inclinaison de la tige" },
  how: [
    "L’arbre tourne, et le disque tourne avec lui. Le disque n’est pas centré sur l’arbre, donc son centre décrit un petit cercle. Regarde la cheville rouge.",
    "Le collier entoure le disque comme un col lâche. Il ne peut pas tourner, parce que la tige le retient, donc il suit simplement le centre du disque. Quand la cheville est à droite, la tige est poussée vers l’extérieur. Quand elle est à gauche, la tige est tirée en arrière. Cela marche comme une manivelle, mais l’arbre peut passer tout droit au travers.",
    "La tige parcourt le double de la distance entre le centre du disque et l’arbre. Essaie Petite, puis Comme dessinée, et regarde la course et l’inclinaison grandir."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les rails et le bloc coulissant au bout de la tige, le palier derrière l’arbre, la base et les tailles ont été inventés. La tige de Brown sort du bord du dessin. Les plus petites excentrations ont été ajoutées pour comparer.",
  text: "Un excentrique généralement utilisé sur l’arbre à manivelle pour communiquer le mouvement rectiligne alternatif aux soupapes des machines à vapeur, et parfois utilisé pour le pompage."
});
