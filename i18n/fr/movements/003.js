M507.tr(3, {
  title: "Courroie en angle sur des poulies de guidage",
  lede: "Une courroie transmet la rotation d’un arbre à un autre qui pointe dans une autre direction, à angle droit. Deux petites poulies de guidage conduisent la courroie autour du coin. Chacune porte une moitié de la courroie.",
  alt: "Une grande poulie à rayons en haut à droite, deux petites poulies de guidage côte à côte en haut à gauche, et une poulie en bas dont l’arbre va de gauche à droite. Une courroie plate va de la grande poulie aux poulies de guidage, puis descend jusqu’à la poulie du bas.",
  parts: {
    drive: { name: "Poulie motrice", note: "La grande poulie en haut à droite. Son arbre pointe droit vers toi. Elle tire la courroie." },
    driven: { name: "Poulie menée", note: "La poulie du bas. Son arbre va de gauche à droite, à angle droit avec l’arbre du haut. Fais tourner le modèle pour voir son rayon foncé." },
    guide: { name: "Poulies de guidage", note: "Deux petites poulies côte à côte sur une même cheville fixe. Chacune porte une moitié de la courroie autour du coin. Elles tournent en sens contraires." },
    belt: { name: "Courroie", note: "Une seule boucle plate en cuir. En descendant vers la poulie du bas, chaque moitié fait un quart de tour. Regarde la marque rouge faire le tour." }
  },
  controls: { dir: { label: "Faire tourner la poulie du haut", options: { "1": "En avant", "-1": "En arrière" } } },
  readouts: { in: "Poulie du haut", out: "Poulie du bas", gd: "Poulies de guidage" },
  how: [
    "La poulie du haut tire la courroie. Une moitié va vers la gauche sur la poulie de guidage de devant, puis descend tout droit. Elle passe sous la poulie du bas, remonte vers la poulie de guidage de derrière, et revient à la poulie du haut.",
    "En descendant, chaque moitié de la courroie fait un quart de tour. Elle peut ainsi se poser à plat sur la poulie du bas, dont l’arbre pointe ailleurs. Les deux moitiés vont en sens contraires, donc les poulies de guidage tournent en sens contraires. C’est pourquoi il y en a deux.",
    "Essaie en avant, puis en arrière. La courroie marche aussi bien dans les deux sens. Une courroie tordue directement d’un arbre à l’autre, sans poulies de guidage, sort de ses poulies quand on tourne à l’envers."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Les tailles, la distance entre les arbres et le bâti sont inventés. Brown ne dit pas quelle poulie entraîne ; ici, c’est la grande. Les deux poulies de guidage partagent une même cheville, donc la courroie arrive à la poulie du haut avec une légère pente. Une vraie transmission les inclinerait un peu pour que la courroie arrive bien droit.",
  text: "Une méthode pour transmettre le mouvement d’un arbre à un autre placé à angle droit, au moyen de poulies de guidage. Il y a deux de ces poulies, côte à côte, une pour chaque brin de la courroie."
});
