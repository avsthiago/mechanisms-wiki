M507.tr(62, {
  title: "Deux vitesses avec différentiel variable",
  lede: "Une courroie partant d’un tambour peut faire tourner un arbre à deux vitesses. L’une vient d’engrenages cachés dans une poulie. Une seconde courroie fait tourner l’un de ces engrenages, ce qui peut rendre cette vitesse plus lente ou plus rapide.",
  alt: "Un large tambour et une petite poulie sur un arbre du haut. Le tambour entraîne une courroie qui descend vers trois poulies sur un arbre inférieur, et la petite poulie entraîne une seconde courroie vers une quatrième poulie. Une partie du bord de la troisième poulie est coupée pour montrer trois engrenages coniques à l’intérieur. Une fourchette guide la courroie.",
  parts: {
    drive: { name: "Tambour et petite poulie", note: "Un large tambour et une petite poulie sur l’arbre du haut, tournés par une machine. Le tambour entraîne la courroie. La petite poulie entraîne la seconde courroie." },
    shaft: { name: "Arbre et poulie du milieu", note: "La poulie du milieu est fixée à l’arbre. Un engrenage à dents inclinées, appelé engrenage conique, est fixé lui aussi au bout de son moyeu." },
    carrier: { name: "Poulie de droite", note: "Elle tourne librement sur l’arbre. À l’intérieur, un petit engrenage conique tourne sur une cheville qui dépasse sur le côté. Regarde le petit engrenage rouler entre les deux grands." },
    third: { name: "Troisième engrenage et poulie d’extrémité", note: "Un deuxième grand engrenage conique qui tourne librement sur l’arbre, face au premier. Il est fixé à la poulie d’extrémité, donc la seconde courroie le fait tourner." },
    belt: { name: "Courroies, fourchette et poulie folle", note: "La fourchette fait glisser la courroie d’une poulie à l’autre. La poulie folle n’est pas fixée à l’arbre. La seconde courroie peut être droite ou croisée." }
  },
  controls: {
    band: { label: "Courroie sur", options: { loose: "Folle", mid: "Milieu", right: "Droite" } },
    rb: { label: "Courroie de droite", options: { open: "Droite", cross: "Croisée" } }
  },
  closed: "Poulie",
  readouts: { d: "Tambour", s: "Arbre", t: "Troisième engrenage" },
  how: [
    "La courroie va du tambour à l’une des trois poulies. La fourchette la fait glisser de l’une à l’autre pendant que le tambour continue de tourner. Sur la poulie du milieu, l’arbre tourne à la même vitesse que le tambour, parce que cette poulie est fixée dessus.",
    "La poulie de droite porte un petit engrenage conique sur une cheville, entre deux grands engrenages coniques. L’un est fixé à l’arbre. L’autre, le troisième engrenage, est fixé à la poulie d’extrémité, qu’une seconde courroie fait tourner depuis l’arbre du haut. Si le troisième engrenage restait immobile, l’arbre tournerait deux fois plus vite que la poulie de droite.",
    "Avec une courroie droite, le troisième engrenage tourne dans le même sens que le tambour, et sa vitesse est retirée de cette vitesse double. Avec une courroie croisée, il tourne dans l’autre sens, et sa vitesse est ajoutée. Mets la courroie sur Droite, puis essaie Droite et Croisée, et compare la vitesse de l’arbre. Choisis Fermé pour voir la poulie comme elle est vue de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Ses lignes en pointillé montrent les engrenages cachés dans les poulies. Ici, une partie du bord de la poulie de droite est coupée, sous la courroie, pour que tu puisses les voir. Les tailles, le nombre de dents, le bâti et la fourchette ont été inventés. Brown dessine la courroie sur la poulie folle et la seconde courroie droite.",
  text: "Pour transmettre deux vitesses, dont l’une est un mouvement différent et variable. Ceci est très semblable au précédent, sauf que le troisième engrenage conique est fixé à une quatrième poulie, à droite des trois autres, et entraîné par une courroie venant d’une petite poulie de l’arbre supérieur. Quand la courroie de gauche est sur la poulie portant l’engrenage conique du milieu, et que la poulie de droite tourne dans le même sens, la quantité de rotation du troisième engrenage conique doit être retranchée de la vitesse double que l’arbre aurait si cet engrenage était au repos. Si, au contraire, la courroie de droite est croisée de façon à faire tourner la poulie en sens inverse, cette quantité doit être ajoutée."
});
