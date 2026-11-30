M507.tr(375, {
  title: "Meules verticales",
  lede: "Deux lourdes meules de pierre roulent en rond dans un bac peu profond. Elles écrasent ou broient ce qui se trouve dans le bac. Un arbre horizontal fait tourner un arbre vertical par des engrenages coniques, et l’arbre vertical porte les meules.",
  alt: "Un bâti carré se dresse au-dessus d’un bac rond. Un arbre vertical dans le bâti porte un essieu horizontal avec une lourde meule à chaque bout. Les meules reposent dans le bac. En haut, un grand engrenage conique à plat sur l’arbre vertical s’engrène avec un plus petit sur un arbre horizontal.",
  parts: {
    drive: { name: "Engrenages coniques et arbres", note: "L’arbre horizontal fait tourner l’arbre vertical par deux engrenages coniques. L’arbre vertical tourne plus lentement que l’horizontal. Regarde l’aiguille rouge au bout de l’arbre horizontal." },
    runner: { name: "Meules", note: "Les deux lourdes roues. Chacune roule dans le bac et tourne aussi autour de l’arbre vertical. La bande rouge sur chacune montre à quelle vitesse elle tourne." },
    axle: { name: "Essieu et moyeu", note: "Une barre horizontale qui traverse un bloc sur l’arbre vertical. Chaque meule tourne librement à un de ses bouts." },
    pan: { name: "Bac", note: "L’auge ronde dans laquelle roulent les meules. Il reste immobile. Le grain à écraser est posé sur son fond." }
  },
  controls: { slide: { label: "Faire glisser l’essieu de côté", presets: { "-14": "Meule de droite vers l’intérieur", "-3.75": "Chemins égaux", "0": "Comme sur le dessin", "14": "Meule de gauche vers l’intérieur" } } },
  readouts: { l: "Meule de gauche", r: "Meule de droite", s: "Arbre moteur" },
  speed: { label: "Vitesse de l’arbre horizontal" },
  how: [
    "L’arbre horizontal en haut fait tourner le grand engrenage à plat. Le grand engrenage est sur l’arbre vertical, donc il emporte l’essieu en rond. Les meules, aux bouts de l’essieu, roulent en cercle dans le bac.",
    "Le grand engrenage a deux fois plus de dents que le petit, donc l’arbre vertical fait un tour pour deux tours de l’arbre horizontal. Chaque meule roule sans glisser : une meule plus loin de l’arbre a plus de chemin à faire et tourne plus vite. Regarde les bandes rouges.",
    "Essaie de faire glisser l’essieu. Choisis Meule de droite vers l’intérieur, puis Meule de gauche vers l’intérieur, et regarde quelle meule tourne le plus vite. Les deux meules sont à des distances différentes de l’arbre, donc elles tournent à des vitesses différentes."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les meules sont dessinées à des distances un peu différentes de l’arbre, et cela est conservé. Le bâti, la forme du bac, les paliers et les dimensions ont été inventés. L’arbre horizontal reçoit une aiguille pour que tu voies qu’il tourne. Le bac est vide. Dans un vrai moulin, les meules frottent aussi de côté sur le grain, parce que le bord extérieur de chaque meule a plus de chemin à faire que le bord intérieur.",
  values: {},
  text: "Paire de meules verticales, ou broyeuses, pour écraser ou moudre. Les essieux sont reliés à un arbre vertical, et les roues ou broyeuses roulent dans un bac ou une auge annulaire."
});
