M507.tr(8, {
  title: "Poulies étagées",
  lede: "Deux poulies à gradins sont reliées par une seule courroie. Déplacer la courroie sur une autre paire de gradins change la vitesse de l’arbre du bas. Un tour s’en sert pour tourner lentement les gros travaux difficiles et vite les petits.",
  alt: "Deux poulies à gradins sur des arbres horizontaux, l’une au-dessus de l’autre, chacune formée de trois gradins. Les deux piles sont tournées en sens opposés. Une courroie plate relie deux gradins qui se correspondent.",
  parts: {
    drive: { name: "Poulie du haut", note: "Trois gradins sur un arbre, entraîné par un moteur à vitesse constante. Elle tire la courroie. Regarde sa bande foncée." },
    driven: { name: "Poulie du bas", note: "Trois gradins tournés dans l’autre sens, sur l’arbre qui entraîne le tour. Sa vitesse dépend des gradins où se trouve la courroie." },
    belt: { name: "Courroie", note: "Une seule boucle plate en cuir. Elle convient à chaque paire de gradins sans devenir plus longue ni plus courte. Regarde la marque rouge faire le tour." }
  },
  controls: { step: { label: "Courroie sur", options: { "2": "Lent", "1": "Milieu", "0": "Rapide" } } },
  readouts: { in: "Haut", out: "Bas" },
  how: [
    "La poulie du haut tourne à vitesse constante et tire la courroie. La courroie fait tourner la poulie du bas. Chaque poulie est une pile de trois gradins. Les piles sont tournées en sens opposés, donc un grand gradin est toujours en face d’un petit.",
    "La courroie avance de la même distance sur les deux poulies. Un petit gradin doit donc faire plus de tours qu’un grand. En Rapide, la courroie va d’un grand gradin en haut à un petit gradin en bas, et la poulie du bas tourne plus vite. En Lent, c’est l’inverse.",
    "Une seule courroie doit convenir à toutes les paires de gradins. Grand plus petit ne suffit pas tout à fait : quand les deux gradins sont très différents, la courroie a besoin d’un peu de longueur en plus. Les petits gradins sont donc faits un peu plus petits. Essaie Lent, Milieu et Rapide. La même courroie convient à chaque paire sans devenir lâche."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Les tailles, le nombre de gradins et le bâti sont inventés. Brown ne dit pas quelle poulie entraîne ; ici, c’est celle du haut. Les gradins du bas ont été calculés d’après la longueur exacte d’une courroie ouverte, pour que la même courroie convienne aux trois paires. Dans un atelier réel, on déplace la courroie à la main, machine arrêtée. Ici, elle glisse pendant que ça tourne, pour que tu puisses la suivre.",
  text: "Poulies étagées utilisées pour les tours et d’autres machines-outils, afin de varier la vitesse selon le travail à effectuer."
});
