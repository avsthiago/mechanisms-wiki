M507.tr(4, {
  title: "Courroie croisée vers un arbre vertical",
  lede: "Une courroie transmet la rotation d’un arbre horizontal à un arbre vertical placé en dessous. Deux poulies de guidage amènent la courroie vers le bas et autour d’un tambour sur l’arbre vertical. Croiser la courroie l’aide à mieux adhérer aux poulies.",
  alt: "Une grande poulie à rayons en haut, deux petites poulies de guidage en bas à gauche et à droite, et un tambour sur un arbre vertical entre elles. Une courroie plate se croise sous la poulie du haut, descend vers les poulies de guidage et fait un tour du tambour.",
  parts: {
    drive: { name: "Poulie motrice", note: "La grande poulie en haut. Son arbre pointe droit vers toi. Elle tourne toujours dans le même sens et tire la courroie." },
    driven: { name: "Tambour", note: "Un tambour sur un arbre vertical, entre les poulies de guidage. La courroie fait un tour autour de lui. Regarde la bande foncée sur le dessus." },
    guide: { name: "Poulies de guidage", note: "Deux petites poulies sur des chevilles fixes. Elles font passer la courroie de sa pente à une direction horizontale vers le tambour." },
    belt: { name: "Courroie", note: "Une seule boucle plate en cuir. Entre les poulies de guidage et le tambour, chaque moitié fait un quart de tour. Regarde la marque rouge faire le tour." }
  },
  controls: { belt: { label: "Courroie", options: { cross: "Croisée", open: "Ouverte" } } },
  readouts: { in: "Poulie du haut", out: "Tambour" },
  how: [
    "La poulie du haut tire la courroie vers les poulies de guidage. De chacune, la courroie va à l’horizontale jusqu’au tambour. Elle fait un tour autour du tambour et repart de l’autre côté, un peu plus haut.",
    "Sur les parties horizontales, la courroie fait un quart de tour. Elle peut ainsi se poser à plat sur le tambour, dont l’arbre est vertical. L’arbre du haut et l’arbre du tambour sont dans un même plan, à angle droit.",
    "Essaie croisée, puis ouverte. Ouverte, la courroie touche moins de la moitié de la poulie du haut. Croisée, elle en fait presque tout le tour, donc elle adhère bien mieux. Regarde aussi le tambour tourner dans l’autre sens."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Les tailles, la distance entre les arbres et le bâti sont inventés. Brown ne dit pas quelle poulie entraîne ; ici, c’est celle du haut. Sur son dessin, la courroie semble s’enrouler en spirale autour du tambour ; ici, elle fait exactement un tour. La poulie de guidage de droite est donc un peu plus haute que celle de gauche.",
  text: "Une méthode pour transmettre le mouvement d’un arbre à un autre à angle droit dont l’axe est dans le même plan. Elle est montrée avec une courroie croisée. On peut employer une courroie ouverte, mais la courroie croisée est préférable, car elle donne plus de surface de contact."
});
