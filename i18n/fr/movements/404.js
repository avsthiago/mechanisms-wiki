M507.tr(404, {
  title: "Cyclographe à barre courbée",
  lede: "Une barre souple est courbée par une vis jusqu’à ce que son bord soit une partie d’un vrai cercle. Un crayon passé le long du bord trace alors un arc par trois points choisis. Tu n’as jamais besoin du centre du cercle, qui peut être loin du papier.",
  alt: "Une barre droite posée sur une feuille de papier, avec une plaque dressée à chaque bout. Chaque plaque tient un petit galet. Une barre courbe et souple, épaisse au milieu et mince aux bouts, passe sous les galets. Une vis à poignée en ailettes pousse le milieu de la barre courbe vers l’extérieur, et un crayon trace le long de son bord extérieur.",
  parts: {
    frame: { name: "Barre droite", note: "La base de l’outil, avec une plaque dressée à chaque bout. Chaque plaque tient un petit galet qui garde un bout de la barre souple en place." },
    bar: { name: "Barre souple", note: "Épaisse au milieu et deux fois moins épaisse aux bouts. Cette forme la fait plier en un vrai cercle, pas en une courbe plus pointue ou plus plate." },
    screw: { name: "Vis", note: "Tournée par sa poignée en ailettes. Elle pousse le milieu de la barre souple vers l’extérieur et la courbe." },
    pencil: { name: "Crayon", note: "Il glisse le long du bord extérieur de la barre souple. Regarde-le passer par les trois points sombres." }
  },
  controls: { t: { label: "Arc à tracer", options: { "80": "Plat", "92": "Moyen", "104": "Courbe" } } },
  speed: { label: "Vitesse", unit: " arcs par min" },
  readouts: { n: "Tours de vis", r: "Rayon" },
  how: [
    "Trois points de l’arc sont marqués sur le papier. On tourne la vis, qui pousse le milieu de la barre souple vers l’extérieur. Les galets retiennent ses bouts, donc la barre se courbe. Quand son bord touche les trois points, on passe le crayon le long du bord.",
    "Une barre d’épaisseur égale plierait le plus au milieu et à peine près des bouts. Cette barre est épaisse là où la poussée la plie le plus et mince là où la poussée est faible. Chaque partie plie donc de la même quantité, et le bord est un vrai cercle quel que soit le réglage.",
    "Essaie un arc plat, puis un arc courbe. Compte les tours de vis nécessaires et regarde comment le rayon diminue quand la barre se courbe davantage."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le papier, les trois points et le crayon ont été ajoutés. Les bouts de la barre souple, après les galets, sont dessinés droits, car rien ne les plie à cet endroit. Les tailles, le filetage de la vis et la forme de la poignée ont été inventés. L’outil dépasse du bord du papier pour que la poignée puisse tourner.",
  text: "Un autre cyclographe. La barre élastique arquée est faite avec la moitié de la hauteur aux extrémités par rapport au milieu, et elle est formée de sorte que son bord extérieur coïncide avec un arc de cercle exact lorsqu’elle est courbée au maximum. Trois points de l’arc voulu étant donnés, la barre est courbée jusqu’à eux au moyen de la vis, chaque extrémité étant maintenue sur la barre droite au moyen d’un petit galet."
});
