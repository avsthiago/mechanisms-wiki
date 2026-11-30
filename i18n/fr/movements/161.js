M507.tr(161, {
  title: "Régulateur à force centrifuge",
  lede: "Un arbre vertical qui tourne porte deux lourdes boules au bout de bras. Plus il tourne vite, plus les boules s’écartent et plus le manchon sous elles monte. Le manchon actionne un levier qui ferme un peu la soupape de vapeur, donc la machine garde une vitesse régulière.",
  alt: "Un arbre horizontal avec un engrenage conique en haut fait tourner une broche verticale. Deux bras pendent du haut de la broche, chacun avec une lourde boule. Deux barres de liaison relient les bras à un manchon sur la broche. Un levier sous le manchon part vers la gauche et soulève une plaque ronde devant l’ouverture d’un tuyau.",
  parts: {
    drive: { name: "Engrenages et broche", note: "La machine fait tourner l’arbre horizontal. Deux engrenages coniques transmettent la rotation à la broche verticale." },
    arms: { name: "Bras et barres de liaison", note: "Les bras pendent du haut de la broche. Les barres de liaison relient les bras au manchon en dessous." },
    balls: { name: "Boules", note: "De lourdes boules au bout des bras. Regarde-les s’écarter quand la vitesse augmente." },
    sleeve: { name: "Manchon et levier", note: "Le manchon glisse le long de la broche quand les boules s’écartent. Il soulève un levier qui ne tourne pas." },
    valve: { name: "Soupape", note: "Une plaque ronde glisse devant le tuyau de vapeur. Plus elle monte, moins il passe de vapeur." }
  },
  controls: { load: { label: "Poids du manchon", options: { light: "Léger", mid: "Moyen", heavy: "Lourd" } } },
  speed: { label: "Vitesse de la machine", unit: " tr/min" },
  readouts: { ang: "Angle des bras", lift: "Manchon monté", open: "Soupape ouverte" },
  how: [
    "La machine fait tourner un arbre horizontal. Deux engrenages coniques font tourner la broche verticale. Les boules tournent avec elle. Les choses qui tournent cherchent à s’échapper vers l’extérieur, donc les boules s’éloignent de la broche et relèvent les bras.",
    "Les barres de liaison relient les bras à un manchon qui glisse sur la broche. Quand les boules s’écartent, le manchon monte. Un levier en dessous soulève une plaque ronde devant le tuyau de vapeur. Moins de vapeur arrive à la machine, donc elle ralentit. Quand elle ralentit, les boules retombent, la plaque descend et plus de vapeur passe.",
    "Déplace le curseur de vitesse de lent à rapide et regarde l’angle des bras et la soupape. Essaie ensuite un manchon lourd. Il retient les boules vers le bas, donc elles ont besoin de plus de vitesse pour monter."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre les engrenages coniques de face, avec la face dentée tournée vers le lecteur. Ici la face dentée est tournée de l’autre côté pour que tu voies les engrenages s’engrener. Le support, le mur, les paliers, le levier sur son montant, la barre de liaison vers le manchon, le tuyau et la plaque ronde ont été inventés. Le poids des boules, la longueur des bras et la pesanteur sont choisis pour que ça paraisse juste. Les choix de poids du manchon ont été ajoutés pour comparer.",
  values: {},
  text: "Régulateur à force centrifuge pour machines à vapeur. La broche centrale et les bras et boules qui y sont attachés sont entraînés par la machine au moyen des engrenages coniques du haut, et les boules s’écartent du centre par la force centrifuge. Si la vitesse de la machine augmente, les boules s’écartent davantage du centre, et soulèvent ainsi la coulisse du bas et réduisent par là l’ouverture de la soupape de réglage qui est reliée à cette coulisse. Une diminution de vitesse produit l’effet contraire."
});
