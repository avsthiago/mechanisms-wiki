M507.tr(418, {
  title: "Distribution de Buchanan et Righter",
  lede: "Un tiroir à vapeur glisse d’avant en arrière sur une surface plane. La vapeur le presse fort vers le bas, donc il frotte et s’use. Ici, une tige et un galet qui roule dans des arcs suspendus tiennent le tiroir en l’air, donc il touche juste la surface.",
  alt: "À l’intérieur d’une boîte à vapeur en coupe, un tiroir repose sur sa table. Une tige monte du tiroir jusqu’à une cheville dans une fente verticale près du haut. À mi-hauteur, un galet de la tige roule dans des fentes courbes de deux plaques suspendues à une vis du couvercle de la boîte.",
  parts: {
    valve: { name: "Tiroir", note: "Il glisse vers la gauche et vers la droite sur la table plane pour ouvrir et fermer les lumières de vapeur. La vapeur au-dessus le presse vers le bas." },
    stem: { name: "Tige du tiroir", note: "Elle déplace le tiroir d’avant en arrière. Dans une machine, elle est actionnée par une came de l’arbre de la machine, non représentée." },
    rod: { name: "Tige et galet", note: "Articulée au tiroir en bas. Sa cheville du haut glisse dans une fente droite. Regarde les galets rouges rouler le long des fentes courbes." },
    arcs: { name: "Arcs suspendus", note: "Deux plaques à fentes courbes, suspendues à une vis du couvercle. Tourner la vis les monte ou les descend." }
  },
  controls: { h: { label: "Hauteur des arcs", presets: { "0": "Juste au contact", "8": "Trop hauts", "-5": "Trop bas" } } },
  closed: "Boîte à vapeur",
  readouts: { x: "Tiroir", gap: "Jeu sous le tiroir", seat: "Appui sur la table" },
  how: [
    "Regarde le tiroir glisser vers la gauche et vers la droite. La tige penche d’un côté, puis de l’autre. Sa cheville du haut monte et descend dans la fente droite, et les galets rouges roulent le long des fentes courbes des plaques suspendues.",
    "La vapeur remplit la boîte et presse le tiroir sur sa table. Sans aide, cette poussée fait frotter fort le tiroir. Ici, le tiroir est suspendu à la tige, et la tige est suspendue aux galets posés dans les fentes courbes. La courbe est exactement le chemin que suivent les galets, donc le tiroir reste à la même hauteur sur tout le trajet.",
    "La vis règle la hauteur à laquelle pendent les arcs. Trop bas, les galets se dégagent, donc la vapeur presse fort le tiroir. Trop haut, le tiroir se soulève de la table et la vapeur fuit dessous. Essaie les trois et regarde les galets et le jeu. Choisis Fermé pour voir la boîte à vapeur comme on la voit de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne dit pas ce qui déplace le tiroir. Ici, c’est une tige qui traverse le côté de la boîte. La boîte est coupée pour montrer l’intérieur. La façon dont les arcs sont suspendus à la vis, le guide de la cheville du haut et toutes les tailles ont été inventés.",
  values: { "Hard": "Fort", "Not at all": "Pas du tout", "Lightly": "Légèrement" },
  text: "Distribution à tiroir brevetée de Buchanan et Righter. Le tiroir, A, est fixé à l’extrémité inférieure de la tige, B, et libre de glisser horizontalement sur la table du tiroir. L’extrémité supérieure de la tige, B, est fixée à une cheville qui glisse dans des fentes verticales, et un galet, C, fixé à ladite tige, glisse dans deux arcs suspendus et réglables verticalement, D. Cette disposition est destinée à empêcher que le tiroir soit pressé avec une force trop grande contre sa table par la pression de la vapeur, et à le dégager du frottement."
});
