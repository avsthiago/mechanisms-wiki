M507.tr(148, {
  title: "Engrenages et manivelle oscillante",
  lede: "Un petit engrenage fait tourner un grand engrenage à rayons. Une cheville sur le grand engrenage pousse une barre de liaison, et la barre de liaison fait osciller un long bras d’un côté à l’autre. Les engrenages ne font que tourner, mais le bras balance d’avant en arrière. Un tel balancement est utile là où un levier doit monter et descendre.",
  alt: "Un petit engrenage à gauche s’engrène avec le bord d’un grand engrenage à rayons. Une cheville près du milieu du grand engrenage tient une courte barre de liaison. La barre de liaison est jointe à un long bras qui s’étend jusqu’à un montant à droite, où il pivote.",
  parts: {
    drive: { name: "Engrenage menant", note: "Il est tourné de l’extérieur. Ses dents poussent les dents du grand engrenage. Regarde la bande rouge pour le voir tourner." },
    driven: { name: "Engrenage mené", note: "Il tourne lentement dans l’autre sens. Une cheville sur sa face décrit un cercle et emporte la barre de liaison avec elle." },
    link: { name: "Bouton de manivelle et barre de liaison", note: "La cheville est fixée au grand engrenage. La courte barre de liaison la joint au bout du long bras." },
    rocker: { name: "Bras oscillant", note: "Le long bras. Un bout tourne sur un montant à droite. Il ne peut pas faire le tour, donc il oscille de haut en bas." }
  },
  controls: { pin: { label: "Place du bouton de manivelle", options: { "36": "Près du centre", "52": "Au milieu", "68": "Près du bord" } } },
  readouts: { in: "Engrenage menant", out: "Engrenage mené", arm: "Oscillation du bras" },
  how: [
    "Le petit engrenage fait tourner le grand. La cheville du grand engrenage décrit un cercle et pousse la barre de liaison. La barre de liaison pousse le bout du long bras. Le bras est tenu à un bout, donc il oscille de haut en bas.",
    "Le grand engrenage tourne encore et encore, toujours dans le même sens. Le bras ne fait jamais le tour. Il monte, puis descend, puis remonte, une fois par tour du grand engrenage. Le bras est le plus rapide au milieu de chaque oscillation et s’arrête un instant en haut et en bas.",
    "Essaie les trois places de la cheville. Regarde de combien le bras oscille, et lis l’oscillation dans la boîte en haut."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque derrière les engrenages, le socle, le montant du bras, le nombre de dents et l’épaisseur de chaque pièce ont été inventés. Brown dessine une rainure ovale dans le grand engrenage et sa barre de liaison est plus courte. La rainure a été laissée de côté, et la barre de liaison a été allongée un peu pour que le grand engrenage puisse faire un tour complet. Le choix de la place de la cheville a été ajouté pour montrer ce qu’il change.",
  text: "Le mouvement circulaire continu des engrenages droits produit un mouvement circulaire alternatif de la manivelle attachée au plus grand engrenage."
});
