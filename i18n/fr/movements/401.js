M507.tr(401, {
  title: "Manivelle de Brownell qui passe le point mort",
  lede: "Une pédale fait tourner une roue par une bielle et un bouton de manivelle. Quand le bouton est dans l’alignement de la bielle, pousser la pédale ne fait pas tourner la roue. Ici, le bouton est sur une petite coulisse, donc la poussée lui fait d’abord passer ce point.",
  alt: "Une grande roue au bord relevé. Sur sa face, au-dessus du centre, une coulisse plate à deux fentes est tenue par deux vis. Un bouton rouge sur la coulisse porte une longue bielle qui descend jusqu’à une pédale près du sol. Un petit ressort enroulé autour du moyeu est accroché à la coulisse.",
  parts: {
    treadle: { name: "Pédale et bielle", note: "Un levier qui pivote près de son milieu. Le pied appuie sur son extrémité droite, donc son extrémité gauche pousse la longue bielle vers le haut." },
    wheel: { name: "Roue", note: "La roue à faire tourner. Deux vis sur sa face tiennent la coulisse." },
    slide: { name: "Coulisse à fentes", note: "Elle peut glisser un peu le long de ses deux fentes. Le bouton de manivelle rouge y est fixé. Regarde le bouton." },
    spring: { name: "Ressort", note: "Un ressort enroulé autour du moyeu et accroché à la coulisse. Il tire la coulisse en arrière contre ses butées." }
  },
  speed: { label: "Vitesse de la roue" },
  readouts: { sl: "Coulisse", w: "Roue" },
  how: [
    "La bielle relie la pédale au bouton rouge de la roue. Quand le bouton est tout en bas, la bielle pointe droit vers le centre de la roue. Une poussée le long de la bielle ne peut faire tourner la roue dans aucun sens. C’est ce qu’on appelle un point mort.",
    "Ici, la roue s’arrête à ce point à chaque tour. Le pied appuie, et la bielle pousse le bouton vers le haut. La roue ne peut pas tourner, mais le bouton peut encore bouger de côté avec la coulisse. Les butées empêchent la coulisse de reculer, donc elle glisse vers l’avant le long de ses fentes. Maintenant le bouton a passé le point mort, et la poussée fait tourner la roue. Ensuite le ressort ramène la coulisse contre ses butées, prête pour la fois suivante.",
    "Baisse la vitesse et regarde les valeurs affichées. La roue indique 0 tr/min pendant que la coulisse sort, puis la roue se met à tourner."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le palier, le sol et son support, ainsi que toutes les tailles, ont été inventés. Le ressort est dessiné comme un petit enroulement autour du moyeu avec un fil jusqu’à la coulisse. Le modèle arrête la roue au point mort bas à chaque tour, comme si la pédale était actionnée très lentement. Une roue qui tourne le dépasserait en général d’elle-même.",
  text: "Mouvement de manivelle à brevet d’E. P. Brownell pour éviter les points morts. La pression sur la pédale fait avancer la coulisse à fentes, A, avec le bouton de manivelle jusqu’à ce que celui-ci ait passé le centre, après quoi le ressort, B, force la coulisse contre les butées jusqu’à ce qu’elle doive de nouveau avancer."
});
