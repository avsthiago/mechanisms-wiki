M507.tr(393, {
  title: "Polissage d’une lentille",
  lede: "Une coupelle de poudre à polir repose sur un dôme de verre. Un arbre qui tourne entraîne la coupelle autour du dôme, et la coupelle tourne aussi sur elle-même. Chaque partie de la coupelle rencontre une partie différente du verre, donc le dôme s’use de façon régulière.",
  alt: "Un dôme de verre posé sur une table en bois. Une coupelle repose sur le dôme et est tenue par un bras coudé suspendu à un arbre qui tourne et se termine par un disque plat en haut.",
  parts: {
    shaft: { name: "Arbre et disque", note: "L’arbre se dresse droit au-dessus du milieu du dôme et tourne. Le disque plat, en haut, est l’endroit où l’on donne le mouvement." },
    arm: { name: "Bras oscillant", note: "Il pend à l’arbre et tourne avec lui. Son extrémité basse tient la coupelle par une rotule." },
    cup: { name: "Coupelle de polissage", note: "Elle contient la poudre à polir. La rotule lui permet de s’incliner et de tourner. Regarde le point rouge pour voir qu’elle tourne sur elle-même." },
    lens: { name: "Dôme de verre", note: "La pièce que l’on polit. Elle reste immobile. La ligne rouge montre où le bord de la coupelle est passé." }
  },
  controls: { tilt: { label: "Distance au centre", presets: { "8": "Petite", "16": "Moyenne", "28": "Grande" } } },
  readouts: { sh: "Arbre", dr: "Dérive de la coupelle" },
  how: [
    "L’arbre tourne et emporte le bras avec lui. Le bras tient la coupelle un peu à côté de l’arbre, donc la coupelle ne reste pas immobile sur le dôme. Elle tourne autour du sommet.",
    "Comme la coupelle est tenue par une rotule, elle ne fait pas que tourner autour. Elle tourne aussi sur son propre axe. Le point rouge de la coupelle fait le tour de la coupelle à chaque tour de l’arbre. La ligne rouge sur le verre montre que la coupelle ne repasse jamais exactement par le même chemin, car le dessin tourne lentement.",
    "C’est tout l’intérêt : le même point de la coupelle ne frotte pas toujours le même point du verre. Essaie Petite, puis Grande. Plus le cercle est grand, plus vite le dessin tourne."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les pieds de la table, le montant et la poutre qui tiennent l’arbre ont été inventés pour que l’ensemble tienne debout. La coupelle est tournée sur sa rotule par le verre, sans torsion autour de son propre axe. La ligne rouge est tracée à partir d’un point du bord de la coupelle.",
  text: "Dispositif pour polir les lentilles et les corps de forme sphérique. La matière à polir est contenue dans une coupelle reliée, par une rotule à genou et une pièce de métal coudée, à un arbre vertical tournant placé concentriquement au corps à polir. La coupelle est placée excentrée, et de ce fait elle prend un mouvement de rotation indépendant autour de son axe sur le joint universel, en même temps qu’elle tourne autour de l’axe commun de l’arbre et du corps à polir. Cela empêche les parties de la surface de la coupelle de venir à plusieurs reprises au contact des mêmes parties de la surface de la lentille ou de l’autre corps"
});
