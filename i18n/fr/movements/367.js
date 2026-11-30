M507.tr(367, {
  title: "Règle parallèle graduée",
  lede: "Deux lames sont reliées par des bras mobiles, donc la lame du bas reste toujours parallèle à celle du haut. Un arc de laiton courbe, fixé à la lame du bas, croise une échelle sur la lame du haut et indique l’écart entre les lames. Cela permet de tracer des lignes à la bonne distance les unes des autres sans mesurer chacune.",
  alt: "Deux longues règles plates, l’une au-dessus de l’autre, sur une feuille de papier, reliées par deux bras obliques. Une bande de laiton courbe s’élève de la règle du bas et croise une échelle de fines marques le long du bord inférieur de la règle du haut. Un crayon trace des lignes le long du bord inférieur de la règle du bas.",
  parts: {
    held: { name: "Lame du haut", note: "Elle est tenue à plat sur le papier. Une bande d’ivoire le long de son bord inférieur porte l’échelle." },
    moving: { name: "Lame du bas", note: "Elle glisse vers le bas de la page et ne tourne jamais. Son bord inférieur guide le crayon." },
    arms: { name: "Bras mobiles", note: "Deux bras égaux, articulés aux deux lames. Ils gardent les lames parallèles." },
    arc: { name: "Arc de laiton", note: "Il est fixé à la lame du bas. Regarde où il croise l’échelle. Ce point indique l’écart entre les lames." },
    pencil: { name: "Crayon", note: "Il trace le long du bord inférieur de la lame du bas. Regarde les lignes s’accumuler, chacune à la même distance de la précédente." }
  },
  controls: { step: { label: "Espace entre les lignes", presets: { "2": "Serré", "4": "Moyen", "5": "Large" } } },
  speed: { label: "Vitesse", unit: " cycles/min" },
  readouts: { g: "Écart", n: "Lignes" },
  how: [
    "Les deux lames sont reliées par deux bras de même longueur. Quand les bras pivotent, la lame du bas glisse vers le bas et de côté, mais elle ne tourne jamais. Son bord pointe donc toujours dans la même direction que la lame du haut.",
    "L’arc de laiton est fixé à la lame du bas. Quand les lames se rapprochent, l’arc se déplace le long de l’échelle de la lame du haut. Chaque marque de l’échelle correspond à un écart : tu lis l’écart sans règle séparée.",
    "La règle se referme un peu avant chaque ligne tracée. Essaie l’espacement Serré, puis Large, et regarde de combien l’arc avance sur l’échelle à chaque fois."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown a dessiné des bras tout en courbes ; ici, ce sont de simples barres. La feuille de papier et le crayon ont été ajoutés pour montrer les lignes. Les marques de l’échelle sont placées pour correspondre à l’arc tel qu’il est dessiné ici. En pratique, on tient la lame du haut et on pousse celle du bas. Toutes les dimensions sont inventées.",
  values: { " of ": " sur " },
  text: "Une règle parallèle avec laquelle on peut tracer des lignes à des distances voulues les unes des autres sans tracé préalable. Le bord inférieur de la lame du haut porte une échelle graduée d’ivoire, sur laquelle l’incidence du bord extérieur de l’arc de laiton indique la largeur entre les lames."
});
