M507.tr(61, {
  title: "Deux vitesses, dont une par engrenage différentiel",
  lede: "Une courroie partant d’un tambour peut faire tourner un arbre à deux vitesses. Sur une poulie, l’arbre tourne aussi vite que le tambour. Sur la suivante, des engrenages cachés dans la poulie le font tourner deux fois plus vite.",
  alt: "Un large tambour en haut entraîne une courroie qui descend vers trois poulies sur un arbre inférieur. Une partie du bord de la poulie de droite est coupée pour montrer trois engrenages coniques à l’intérieur. Une bande avec un poids suspendu serre un petit tambour à côté. Une fourchette guide la courroie.",
  parts: {
    drive: { name: "Tambour", note: "Un large tambour sur l’arbre du haut, tourné par une machine. Il est assez large pour que la courroie puisse se placer n’importe où." },
    shaft: { name: "Arbre et poulie du milieu", note: "La poulie du milieu est fixée à l’arbre. Un engrenage à dents inclinées, appelé engrenage conique, est fixé lui aussi au bout de son moyeu." },
    carrier: { name: "Poulie de droite", note: "Elle tourne librement sur l’arbre. À l’intérieur, un petit engrenage conique tourne sur une cheville qui dépasse sur le côté. Regarde le petit engrenage rouler entre les deux grands." },
    held: { name: "Engrenage retenu", note: "Un deuxième grand engrenage conique qui tourne librement sur l’arbre, face au premier. Le petit tambour à côté en fait partie. Le frein le garde immobile." },
    brake: { name: "Bande de frein et poids", note: "Une bande passe sur le petit tambour et est attachée à l’arrière. Le poids la tend. Elle retient l’engrenage seulement par frottement, donc l’engrenage peut glisser." },
    belt: { name: "Courroie, fourchette et poulie folle", note: "La fourchette fait glisser la courroie d’une poulie à l’autre. La poulie folle n’est pas fixée à l’arbre. Quand la courroie est dessus, elle tourne toute seule." }
  },
  controls: { band: { label: "Courroie sur", options: { loose: "Folle", mid: "Milieu", right: "Droite" } } },
  closed: "Poulie",
  readouts: { d: "Tambour", s: "Arbre" },
  how: [
    "La courroie va du tambour à l’une des trois poulies. La fourchette la fait glisser de l’une à l’autre pendant que le tambour continue de tourner. Sur la poulie du milieu, l’arbre tourne à la même vitesse que le tambour, parce que cette poulie est fixée dessus.",
    "La poulie de droite porte un petit engrenage conique sur une cheville. Il se trouve entre deux grands engrenages coniques. L’un est fixé à l’arbre. L’autre est tenu immobile par un frein. Quand la poulie tourne, le petit engrenage est emporté et roule sur l’engrenage retenu, donc il tourne sur lui-même. Être emporté fait faire un tour à l’engrenage de l’arbre. Le tour sur lui-même ajoute un deuxième tour. Ainsi l’arbre fait deux tours pour un tour de la poulie.",
    "Le frein ne retient que par frottement. Quand l’arbre doit soudain aller plus vite, l’engrenage retenu est poussé fort et glisse un peu vers l’avant, puis s’arrête de nouveau. Cela évite une secousse aux engrenages. Essaie Milieu, puis Droite, et regarde la vitesse de l’arbre doubler pendant que l’engrenage retenu fait un petit saut. Choisis Fermé pour voir la poulie comme elle est vue de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Ses lignes en pointillé montrent les engrenages cachés dans les poulies. Ici, une partie du bord de la poulie de droite est coupée, sous la courroie, pour que tu puisses les voir. Les tailles, le nombre de dents, le bâti et la fourchette ont été inventés. Brown dessine la courroie sur la poulie folle. La force avec laquelle le frein serre et le poids de l’arbre ont aussi été inventés.",
  text: "Pour transmettre deux vitesses, dont l’une est un mouvement différentiel. La courroie est représentée sur une poulie folle de l’arbre inférieur. La poulie du milieu est fixe sur ledit arbre et porte un petit engrenage conique fixé à son moyeu. La poulie de droite, qui, comme celle de gauche, est folle sur l’arbre, porte, en travers, un autre engrenage conique. Un troisième engrenage conique, libre sur l’arbre, est retenu par une bande de friction lestée à son extrémité. Quand on déplace la courroie sur la poulie du milieu, le résultat est un mouvement simple, mais quand on la déplace sur la poulie de droite, l’arbre reçoit une vitesse double. La bande de friction, ou frein, sur le troisième engrenage conique sert à le laisser glisser un peu lors d’un changement brusque de vitesse."
});
