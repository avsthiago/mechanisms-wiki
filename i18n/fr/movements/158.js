M507.tr(158, {
  title: "Pédale et disque",
  lede: "Une planche pour le pied, appelée pédale, est enfoncée puis relâchée. Une tige la relie à une cheville d’un lourd disque, et la cheville entraîne le disque en rond. Ainsi un pied qui ne fait que monter et descendre peut faire tourner une roue sans arrêt, comme sur une vieille machine à coudre ou un tour de potier.",
  alt: "Un grand disque rond sur un arbre, tenu par un montant derrière lui. Une cheville près du bord du disque porte une tige mince qui descend en pente vers une longue planche. La planche est articulée sur un bloc à droite et son bout libre sort vers la gauche.",
  parts: {
    treadle: { name: "Pédale", note: "Une longue planche articulée à son bout de droite. Le pied appuie sur le bout libre à gauche, donc la planche monte et descend." },
    rod: { name: "Bielle", note: "Une mince barre de la pédale à la cheville du disque. Elle penche d’un côté, puis de l’autre, pendant que le disque tourne." },
    pin: { name: "Bouton de manivelle", note: "La cheville sur la face du disque. Elle décrit un cercle. Regarde-la." },
    disc: { name: "Disque", note: "Un lourd plateau rond sur un arbre. La bande foncée montre de combien il a tourné. Son poids le fait passer les deux moments où la bielle ne peut pas le faire tourner." }
  },
  controls: { r: { label: "Distance de la cheville au milieu", presets: { 30: "Près", 45: "Moyen", 75: "Loin", 106: "Très loin" } } },
  readouts: { t: "Pédale", s: "Balancement", n: "Disque" },
  how: [
    "La cheville décrit un cercle. La bielle tire le bout de la pédale vers le haut et le pousse vers le bas, donc la planche bascule sur son articulation. Un tour du disque fait une descente et une montée.",
    "En haut et en bas de chaque course, la bielle pointe droit vers le milieu du disque. Alors pousser le long de la bielle ne peut pas faire tourner le disque, donc le poids du disque le fait passer. C’est pourquoi le disque est lourd.",
    "Essaie Près, puis Moyen, puis Loin. Une cheville près du milieu fait balancer la pédale très peu. Une cheville loin du milieu la fait balancer beaucoup. Regarde l’affichage du balancement."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Dans le modèle, la commande de vitesse fait tourner le disque et la pédale le suit, ce qui donne le même mouvement qu’un pied qui actionne la pédale. Un vrai pied aurait besoin du poids du disque pour passer les deux points morts. Le montant, l’arbre, le socle, le bloc d’articulation, les chevilles et toutes les dimensions ont été inventés.",
  values: { " turns": " tours" },
  text: "Le mouvement curviligne alternatif de la pédale donne un mouvement circulaire au disque. On peut remplacer le disque par une manivelle."
});
