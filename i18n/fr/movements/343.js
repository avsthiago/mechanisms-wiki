M507.tr(343, {
  title: "Parallélogramme pour machine verticale",
  lede: "Dans cette machine verticale, la manivelle est au sommet du bâti, juste au-dessus du cylindre. Le haut de la tige de piston est tenu par une petite pièce oscillante munie de deux tiges de rayon, une de chaque côté du bâti. Elles gardent la tige de piston en mouvement presque droit vers le haut et vers le bas.",
  alt: "Un haut bâti transparent avec deux colonnes et une plate-forme au sommet. Une manivelle sur la plate-forme mène une longue bielle jusqu’à une petite pièce oscillante jaune. Deux tiges de rayon orange relient les bouts de la pièce oscillante à des consoles sur les colonnes gauche et droite. Une tige de piston rouge pend du milieu de la pièce oscillante dans un cylindre, et un grand volant tourne derrière le bâti. Une ligne sombre montre le trajet du sommet de la tige de piston.",
  parts: {
    crank: { name: "Manivelle et bielle", note: "La manivelle et le volant tournent au sommet du bâti. La bielle relie la manivelle au milieu de la pièce oscillante." },
    link: { name: "Pièce oscillante", note: "Une courte barre au sommet de la tige de piston. Elle penche d’un côté à l’autre quand le piston monte et descend." },
    radius: { name: "Tiges de rayon", note: "Deux tiges de même longueur, une depuis chaque colonne. L’une tient le haut de la pièce oscillante, l’autre son bas." },
    piston: { name: "Tige de piston", note: "Pend du milieu de la pièce oscillante dans le cylindre. Regarde la cheville rouge à son sommet : la ligne sombre est son trajet." }
  },
  controls: { rc: { label: "Course", presets: { 12: "Courte", 22: "Comme sur le dessin", 28: "Longue" } } },
  readouts: { off: "Sur le côté", y: "Piston" },
  closed: "Cylindre",
  how: [
    "La tige de rayon de gauche tient le haut de la pièce oscillante. Celle de droite tient son bas. Chaque tige suit une courbe, donc son bout se déplace vers sa propre colonne en haut et en bas de la course.",
    "Un bout de la pièce oscillante est tiré vers la gauche et l’autre bout vers la droite, de la même quantité. Le milieu reste où il est sur le côté. C’est là que pend la tige de piston, donc elle monte et descend presque droit. La pièce ne fait que pencher.",
    "La ligne n’est que presque droite, et moins encore quand les tiges oscillent plus loin. Regarde la mesure Sur le côté. Essaie Courte, puis Longue, et regarde le trajet sombre. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La manivelle est dessinée plus courte que sur la figure de Brown, parce que les tiges de rayon ne pourraient pas suivre une course aussi longue. Les deux tiges de rayon ont la même longueur ; les consoles, le sol, le cylindre et toutes les dimensions ont été inventés, et le volant est placé derrière le bâti. Les autres courses ont été ajoutées pour comparer.",
  text: "Parallélogramme pour machine verticale. A, A, sont des tiges de rayon reliées à un bout au bâti et à l’autre à une pièce vibrante au sommet de la tige de piston."
});
