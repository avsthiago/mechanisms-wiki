M507.tr(407, {
  title: "Tracé des arcs en ogive",
  lede: "Une lame de bois souple est courbée par un cordon. Un crayon passé le long de la lame courbée trace la courbe. On obtient ainsi une ogive régulière sans compas, quelle que soit la largeur de l’ouverture.",
  alt: "Une longue barre plate posée en bas, avec une fente et une coulisse. Une mince lame de bois courbe se dresse depuis son bout gauche, à côté d’un mur, se courbe vers la droite et est tenue par un cordon attaché à la coulisse.",
  parts: {
    bar: { name: "Barre à fente", note: "La longue barre plate en bas. Elle s’appuie contre le pied du mur. Un petit bloc à son bout gauche tient la lame debout." },
    slide: { name: "Coulisse et cheville", note: "Elle glisse le long de la fente et porte la cheville où le cordon est attaché. La déplacer règle la largeur de l’arc." },
    arch: { name: "Lame souple", note: "Une mince lame de bois élastique. Elle se dresse à son pied et se courbe quand le cordon tire son bout vers le bas." },
    cord: { name: "Cordon", note: "Il relie le bout de la lame à la cheville de la coulisse. Il reste tendu et courbe la lame." },
    pencil: { name: "Crayon", note: "Il glisse le long du bord extérieur de la lame courbée. Regarde la ligne rouge qu’il laisse derrière lui." }
  },
  controls: { w: { label: "Largeur de l’arc", presets: { "170": "Étroit", "215": "Moyen", "240": "Large" } } },
  speed: { label: "Vitesse", unit: " cycles par min" },
  readouts: { s: "Coulisse", h: "Hauteur" },
  how: [
    "La lame se dresse à son pied, tenue par un petit bloc. Le cordon tire droit vers le bas sur son autre bout. Regarde la lame se courber vers la droite quand la coulisse s’éloigne le long de la fente.",
    "Une lame souple se courbe le plus là où la traction est la plus forte, c’est-à-dire près de son pied. Elle se courbe donc régulièrement sur toute sa longueur, sans jamais faire de pli. Le crayon, à son bout, trace cette courbe régulière sur le papier.",
    "La coulisse peut s’arrêter n’importe où le long de la fente. Essaie Étroit, puis Large, et regarde comment l’arc devient plus bas et plus plat quand il est plus large."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le papier derrière, le mur et le crayon ont été ajoutés pour montrer la ligne. Brown fixe le crayon à la lame. Ici, il est simplement passé le long de la lame une fois qu’elle est courbée. La lame se courbe comme le fait une vraie lame souple, dont la forme est calculée pour chaque position de la coulisse. Brown ne dit pas comment le cordon est gardé à la bonne longueur. Ici, il raccourcit simplement quand la lame se courbe. Les tailles ont été inventées.",
  text: "Instrument pour décrire des arcs en ogive. La barre horizontale est fendue et munie d’une coulisse portant une cheville pour la boucle du cordon. La barre arquée, en bois élastique, est fixée à angle droit à l’horizontale. La barre horizontale est placée avec le dessus sur l’arrière de la barre arquée, un bord marquant la ligne de naissance, longeant le montant de l’ouverture, et cette dernière barre est courbée jusqu’à ce que sa face supérieure rencontre le sommet de l’arc, la pièce d’appui à sa base lui assurant de rester tangente au montant ; le crayon est fixé à la barre arquée à son raccordement avec le cordon."
});
