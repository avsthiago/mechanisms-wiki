M507.tr(337, {
  title: "Parallélogramme à courte tige",
  lede: "Le bout d’un balancier qui oscille suit une courbe, mais une tige de piston doit monter et descendre en ligne droite. Une courte tige pendante et une tige de rayon latérale redressent presque la courbe. La tige de piston pend près du milieu de la courte tige.",
  alt: "Un long balancier effilé articulé à droite, son bout gauche montant et descendant. Une courte tige jaune pend du bout du balancier. Son bout bas est tenu par une longue tige orange articulée sur un montant à gauche. Une tige de piston rouge pend du milieu de la courte tige dans un cylindre transparent, et une ligne sombre montre le trajet de son sommet.",
  parts: {
    beam: { name: "Balancier", note: "Oscille de haut en bas autour de son pivot à droite. Son bout suit une courbe qui s’incurve vers la droite." },
    link: { name: "Courte tige", note: "Pend du bout du balancier. Elle penche un peu d’un côté à l’autre quand le balancier oscille." },
    radius: { name: "Tige de rayon", note: "Oscille autour d’une cheville fixe à gauche. Elle tient le bas de la courte tige, et son bout suit une courbe qui s’incurve vers la gauche." },
    piston: { name: "Tige de piston", note: "Pend du milieu de la courte tige et descend dans le cylindre. Regarde son sommet : la ligne sombre est son trajet." }
  },
  controls: { amp: { label: "Débattement du balancier", presets: { 8: "Petit", 14: "Habituel", 20: "Grand" } } },
  readouts: { off: "Écart", y: "Piston" },
  closed: "Cylindre",
  how: [
    "Le bout du balancier suit une courbe. En haut et en bas de son débattement, il se déplace vers la droite. La tige de rayon suit aussi une courbe. Aux extrémités de son débattement, elle se déplace vers la gauche.",
    "La courte tige joint les deux bouts. Son sommet est tiré vers la droite et son bas est tiré vers la gauche, à peu près de la même quantité. Un point près de son milieu ne bouge donc presque pas sur le côté. C’est là que pend la tige de piston, et elle monte et descend sur une ligne presque droite.",
    "La ligne n’est que presque droite. Regarde la mesure Écart. Essaie Petit, puis Grand, et regarde le trajet sombre s’ouvrir en un fin huit. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que le bout du balancier et les tiges. Le cylindre, le piston, les montants et les paliers, le sol et toutes les dimensions ont été inventés. Le balancier est balancé comme par une manivelle placée à son bout éloigné, qui est omise. La tige de piston est fixée un peu au-dessus du milieu de la courte tige, au point qui donne la ligne la plus droite pour ces longueurs de tiges.",
  text: "Parallélogramme dans lequel la tige de rayon est reliée à l’extrémité basse d’une courte tige vibrante, dont l’extrémité haute est reliée au balancier, et au centre de laquelle est reliée la tige de piston."
});
