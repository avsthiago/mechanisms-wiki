M507.tr(340, {
  title: "Parallélogramme à pilier oscillant",
  lede: "Ce balancier n’a pas de pivot fixe. Il repose au sommet d’un pilier qui oscille d’avant en arrière sur une cheville à son pied. Une courte barre de rayon tient le balancier, et le bout du balancier monte et descend presque droit, si bien que la tige de piston peut en pendre droite.",
  alt: "Un long balancier effilé repose au sommet d’un haut pilier jaune qui oscille sur une cheville au sol. Une courte barre de rayon orange relie le balancier à une console sur un mur à droite. Une tige de piston rouge pend du bout droit du balancier dans un cylindre transparent, et une tige violette pend du bout gauche. Une ligne sombre montre le trajet du sommet de la tige de piston.",
  parts: {
    beam: { name: "Balancier", note: "Repose au sommet du pilier. Il bascule de haut en bas, et le pilier laisse son milieu glisser un peu sur le côté." },
    pillar: { name: "Pilier oscillant", note: "Se dresse sur une cheville au sol et oscille d’avant en arrière. Son sommet porte le balancier." },
    radius: { name: "Barre de rayon", note: "Oscille autour d’une cheville fixe sur la console du mur. Elle tient le balancier entre son milieu et le bout du piston." },
    piston: { name: "Tige de piston", note: "Pend du bout droit du balancier dans le cylindre. Regarde la cheville rouge à son sommet : la ligne sombre est son trajet." },
    crankrod: { name: "Tige vers la manivelle", note: "Pend du bout gauche du balancier. Dans une vraie machine, elle descend jusqu’à la manivelle." }
  },
  controls: { amp: { label: "Débattement du balancier", presets: { 14: "Petit", 28: "Comme sur le dessin", 32: "Grand" } } },
  readouts: { off: "Écart", y: "Piston" },
  closed: "Cylindre",
  how: [
    "Le balancier n’a pas de pivot fixe. Son milieu repose sur un pilier qui peut osciller sur une cheville au sol. Quand le balancier bascule, la barre de rayon le tire, et le pilier penche un peu pour laisser le milieu du balancier se déplacer sur le côté.",
    "Si le balancier avait un pivot fixe, son bout décrirait une courbe et tirerait la tige de piston sur le côté. Ici, quand le bout monte ou descend, la barre de rayon et le pilier déplacent tout le balancier sur le côté de la juste quantité. Le bout du piston monte donc et descend presque droit, même quand le balancier bascule beaucoup.",
    "Regarde le sommet du pilier se déplacer sur le côté quand le balancier bascule. Regarde ensuite la mesure Écart. Essaie Petit, puis Grand, et vois combien elle change peu. Choisis Fermé pour voir le cylindre comme on le voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le cylindre, le mur, les paliers, le sol et toutes les dimensions ont été inventés. Le balancier est balancé comme par la manivelle, qui est omise, si bien que la tige du bout gauche ne fait que pendre. La barre de rayon est articulée un peu plus près du pilier que sur le dessin, ce qui rend la ligne plus droite.",
  text: "Un autre parallélogramme. Balancier, D, C, avec support à pilier ballant, B, F, qui vibre autour du centre, F. La tige de piston est reliée en C. La barre de rayon, E, A, produit le mouvement parallèle."
});
