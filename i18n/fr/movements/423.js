M507.tr(423, {
  title: "Machine à double quadrant de Root",
  lede: "Une machine à vapeur avec deux pistons qui se balancent dans un seul boîtier. Chaque piston est une lame plate sur un pivot, et la vapeur ne pousse que sur une face. Les deux lames sont reliées à la même manivelle, et leurs poussées se chevauchent, donc la manivelle ne reste jamais bloquée.",
  alt: "Un boîtier de machine à vapeur coupé à l’avant. Deux lames oscillantes, l’une en haut à gauche et l’autre en bas à droite, sont reliées par deux bielles à une manivelle au milieu. Un distributeur rond se trouve en haut à droite.",
  parts: {
    case: { name: "Boîtier", note: "Coupé à l’avant. Il contient deux chambres en quart de cercle, avec des canaux qui amènent la vapeur du distributeur à chacune." },
    vanes: { name: "Pistons", note: "Deux lames plates, chacune oscillant sur son propre pivot. La vapeur pousse la face extérieure de chacune, loin de sa paroi d’extrémité." },
    valve: { name: "Distributeur", note: "Un boisseau rond qui tourne dans son siège et laisse entrer la vapeur dans les deux canaux tour à tour." },
    rods: { name: "Bielles", note: "Une bielle par piston. Les deux sont fixées au même bouton de manivelle." },
    crank: { name: "Manivelle", note: "Un bras sur l’arbre au milieu du boîtier. Les deux pistons la font tourner." },
    pin: { name: "Bouton de manivelle", note: "L’endroit où les deux bielles rejoignent la manivelle. Regarde-le tourner en cercle." }
  },
  readouts: { st: "Vapeur entrante" },
  closed: "Boîtier",
  how: [
    "Regarde les deux lames. Celle du haut descend puis remonte, et celle du bas monte puis descend. Chacune tire sa bielle, et les deux bielles font tourner l’unique manivelle au milieu.",
    "La vapeur remplit l’espace derrière une lame et la pousse loin de sa paroi d’extrémité. La vapeur ne peut que pousser, jamais tirer, donc chaque lame n’entraîne la manivelle que lorsqu’elle s’éloigne de sa paroi. Cela dure un peu plus d’un demi-tour de manivelle. Au retour, la vapeur usée est chassée vers le milieu du boîtier.",
    "Regarde les points bleus de vapeur et l’indicateur. La plupart du temps, une seule lame pousse. Pendant un court moment de chaque tour, les deux poussent ensemble, et il n’y a jamais de moment où aucune ne pousse. La manivelle n’a donc pas de point mort. Choisis Fermé pour voir la machine comme elle est de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’avant du boîtier est coupé pour montrer les lames, et les bielles et la manivelle sont dessinées devant. Les pieds et le socle, la forme exacte du boîtier et des canaux, et toutes les dimensions ont été inventés. Le distributeur est montré tournant avec la manivelle, mais la façon dont il est commandé et réglé a été inventée. Les points bleus montrent la vapeur. Les points foncés sont de la vapeur neuve qui pousse, et les points clairs de la vapeur usée qui s’en va.",
  values: { "Both": "Les deux", "Upper": "Du haut", "Lower": "Du bas" },
  text: "Machine à double quadrant, brevet de Root. Elle repose sur le même principe que la 422 ; mais on emploie deux pistons à simple effet, B, B, reliés tous deux à une seule manivelle D. La vapeur est admise pour agir sur les faces extérieures des deux pistons tour à tour au moyen d’un seul distributeur d’admission a, et elle est évacuée par l’espace entre les pistons. Les liaisons des pistons et de la manivelle sont telles que la vapeur agit sur chaque piston pendant environ les deux tiers du tour de la manivelle, et il n’y a donc pas de points morts."
});
