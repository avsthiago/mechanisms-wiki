M507.tr(338, {
  title: "Parallélogramme à barre de rayon au-dessus",
  lede: "Le bout d’un balancier qui oscille suit une courbe, mais une tige de piston doit monter et descendre en ligne droite. Ici, une courte tige est articulée au bout du balancier, et une barre de rayon placée au-dessus du balancier tient son sommet. Le bas de la courte tige monte alors et descend presque droit.",
  alt: "Un long balancier effilé articulé à gauche, son bout droit incliné vers le bas. Une courte tige jaune est articulée par une cheville au bout du balancier. Son sommet est tenu par une barre de rayon orange qui monte vers une cheville fixe au-dessus du balancier. Une tige de piston rouge pend du bas de la courte tige dans un cylindre transparent, et une ligne sombre montre le trajet de son sommet.",
  parts: {
    beam: { name: "Balancier", note: "Oscille de haut en bas autour de son pivot à gauche. Son bout suit une courbe qui s’incurve vers la gauche." },
    link: { name: "Courte tige", note: "Articulée par une cheville au bout du balancier. Son sommet est tenu par la barre de rayon, et la tige de piston pend à son bas." },
    radius: { name: "Barre de rayon", note: "Oscille autour d’une cheville fixe au-dessus du balancier. Elle retient le sommet de la courte tige, si bien que la tige penche quand le balancier oscille." },
    piston: { name: "Tige de piston", note: "Pend du bas de la courte tige et descend dans le cylindre. Regarde son sommet : la ligne sombre est son trajet." }
  },
  controls: { amp: { label: "Débattement du balancier", presets: { 8: "Petit", 16: "Comme sur le dessin", 20: "Grand" } } },
  readouts: { off: "Écart", y: "Piston" },
  closed: "Cylindre",
  how: [
    "Le bout du balancier suit une courbe. En haut et en bas de son débattement, il se déplace vers la gauche, vers le pivot. La courte tige l’accompagne, mais la barre de rayon tient son sommet sur une courbe à elle.",
    "La barre de rayon est plus courte que le balancier, donc sa courbe est plus serrée. Cela fait pencher la courte tige. En haut et en bas du débattement, le bas de la tige s’écarte vers la droite. Cela compense juste le déplacement du bout du balancier vers la gauche. Le bas de la tige monte donc et descend presque droit, et c’est là que pend la tige de piston.",
    "La ligne n’est que presque droite. Regarde la mesure Écart. Essaie Petit, puis Grand, et regarde le trajet sombre s’ouvrir en un fin huit. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le cylindre, le piston, les montants et les paliers, le sol et toutes les dimensions ont été inventés. Le balancier est balancé comme par une manivelle placée à son bout éloigné, qui est omise. La barre de rayon est placée derrière le balancier pour que sa cheville fixe soit dégagée du balancier. Le bas de la courte tige a été placé là où la ligne est la plus droite pour ces longueurs.",
  text: "Une autre modification, dans laquelle la barre de rayon est placée au-dessus du balancier."
});
