M507.tr(220, {
  title: "Manivelles décalées avec une fente",
  lede: "Deux arbres se trouvent côte à côte, pas dans le prolongement l’un de l’autre. Un bouton sur une manivelle glisse de haut en bas dans une fente de l’autre. Le premier arbre tourne régulièrement, mais le second accélère et ralentit.",
  alt: "Deux arbres parallèles décalés l’un par rapport à l’autre. Une courte manivelle sur l’arbre proche porte un bouton qui se trouve dans la longue fente d’une seconde manivelle sur l’arbre éloigné.",
  parts: {
    drive: { name: "Manivelle motrice", note: "Elle tourne à vitesse régulière et fait faire un cercle au bouton." },
    driven: { name: "Manivelle à fente", note: "Elle a une longue fente. Elle est poussée par le bouton et tourne plus vite et plus lentement à chaque tour." },
    pin: { name: "Bouton de manivelle", note: "Fixé à la manivelle motrice et libre de glisser dans la fente. Regarde à quelle distance il se trouve du second arbre." }
  },
  controls: { gap: { label: "Écart entre les arbres", unit: " mm", presets: { 0: "Aucun", 14: "Petit", 28: "Moyen", 40: "Grand" } } },
  readouts: { in: "Moteur", out: "Mené", reach: "Portée du bouton" },
  how: [
    "Regarde le bouton rouge. La manivelle motrice lui fait faire un cercle. Le bouton est dans la fente de la seconde manivelle, donc il la fait tourner avec lui.",
    "Pendant que le bouton tourne, il glisse le long de la fente. Près du second arbre, il n’a qu’un court levier, donc la seconde manivelle tourne vite. Loin de l’arbre, le levier est long et la manivelle tourne lentement. Le second arbre accélère donc et ralentit à chaque tour, tandis que le premier reste régulier.",
    "Essaie le curseur d’écart. Sans écart, les arbres sont dans le prolongement et tournent tous deux à la même vitesse. Puis essaie un grand écart et regarde l’indication Mené osciller."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine les arbres en l’air, donc aucun palier n’est dessiné. Les deux manivelles sont dans des couches plates voisines, et le bouton est assez long pour traverser la fente. Toutes les dimensions ont été inventées. Brown montre un seul écart fixe, et le curseur a été ajouté.",
  values: {},
  text: "Les deux arbres de manivelle sont parallèles en direction, mais pas dans le prolongement l’un de l’autre. La révolution de l’un communique du mouvement à l’autre avec une vitesse variable, car le bouton d’une manivelle, travaillant dans la fente de l’autre, change continuellement de distance par rapport à l’arbre de cette dernière."
});
