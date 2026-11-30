M507.tr(231, {
  title: "Barre d’entraînement",
  lede: "Deux manivelles sur des arbres séparés sont reliées par une barre. Quand un arbre tourne, la barre entraîne l’autre manivelle sur un tour complet. Le second arbre tourne plus vite et plus lentement que le premier.",
  alt: "Deux arbres parallèles côte à côte mais pas dans le prolongement l’un de l’autre. Chacun porte une manivelle, et une longue barre relie les bouts des deux manivelles.",
  parts: {
    drive: { name: "Manivelle motrice", note: "Fixée au premier arbre, qui tourne à vitesse régulière." },
    link: { name: "Barre de liaison", note: "Une barre qui relie les bouts des deux manivelles. Elle entraîne la seconde manivelle." },
    driven: { name: "Manivelle menée", note: "Fixée au second arbre. Elle fait le tour complet, mais pas à vitesse régulière." },
    pin: { name: "Boutons", note: "Ils tiennent la barre aux manivelles. Regarde-les tourner." }
  },
  controls: { gap: { label: "Écart entre les arbres", unit: " mm", presets: { 0: "Aucun", 15: "Petit", 25: "Moyen", 40: "Grand" } } },
  readouts: { in: "Moteur", out: "Mené" },
  how: [
    "Tourne le premier arbre et regarde la barre. Elle est attachée au bout de chaque manivelle, donc quand un bouton tourne, l’autre doit le suivre. La seconde manivelle est entraînée avec lui, un tour complet à chaque fois.",
    "Les deux arbres sont côte à côte, pas dans le prolongement l’un de l’autre. La barre tire donc la seconde manivelle sous un angle qui change. Quand la traction est presque dans l’axe de la manivelle, elle tourne lentement. Quand la traction est de côté, elle tourne vite. L’indication Mené monte et descend pendant que l’indication Moteur reste la même.",
    "Essaie le curseur d’écart. Sans écart, les arbres sont dans le prolongement et tournent tous deux à la même vitesse. Plus l’écart est grand, plus le second arbre accélère et ralentit."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine les arbres en l’air, donc aucun palier n’est dessiné. Les manivelles et la barre sont dans des couches plates séparées pour pouvoir se croiser, et les boutons sont allongés pour les relier. Toutes les longueurs ont été inventées, choisies pour que les deux manivelles puissent faire le tour complet. Brown montre un seul écart fixe, et le curseur a été ajouté.",
  values: {},
  text: "Mouvement de barre d’entraînement. Le mouvement circulaire est transmis d’une manivelle à l’autre."
});
