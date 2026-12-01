M507.tr(87, {
  title: "Engrenage à inversion automatique",
  lede: "Un arbre tourne dans un sens un moment, puis revient dans l’autre sens, encore et encore. Personne n’y touche. La machine actionne elle-même son commutateur, grâce à un lourd levier qui bascule.",
  alt: "Un engrenage conique vu de face entraîne deux engrenages coniques fous qui se font face sur un arbre horizontal. Un embrayage coulissant entre eux est déplacé par une fourchette sur un levier à lourde boule. Au bout droit de l’arbre, de petits engrenages coniques font tourner une roue à cheville. La cheville pousse un levier coudé, qui tire une longue tige reliée au levier à boule.",
  parts: {
    drive: { name: "Engrenage menant", note: "Il tourne toujours dans le même sens. Il touche les deux engrenages fous à la fois, donc ils tournent en sens contraires." },
    loose: { name: "Engrenages fous", note: "Ils se font face et tournent librement sur l’arbre. L’arbre ne tourne que lorsque l’embrayage saisit l’un d’eux." },
    clutch: { name: "Embrayage coulissant", note: "Un manchon avec des dents aux deux bouts. Il glisse sur une clavette de l’arbre, donc il tourne toujours avec l’arbre. Regarde quel engrenage il saisit." },
    out: { name: "Arbre mené", note: "Il tourne dans le sens de l’engrenage saisi. Un petit engrenage conique à son bout droit fait tourner la roue." },
    wheel: { name: "Roue de frappe", note: "Tournée par l’arbre, donc elle tourne aussi dans un sens puis dans l’autre. Regarde la cheville rouge de sa face. Elle pousse le levier coudé." },
    lever: { name: "Levier lesté", note: "Une lourde boule au bout d’un bras, avec une fourchette qui tient l’embrayage. Un levier coudé et une longue tige le relient à la roue. Une fois poussé au-delà de la verticale, il tombe tout seul." }
  },
  readouts: { out: "Arbre mené", rev: "Inversions" },
  how: [
    "L’engrenage menant fait tourner les deux engrenages fous en sens contraires. L’embrayage entre eux saisit un engrenage, et l’arbre tourne avec lui. L’arbre fait aussi tourner la roue de droite.",
    "La cheville rouge de la roue arrive et pousse le levier coudé. La longue tige tire la lourde boule vers la verticale. Juste après la verticale, la boule tombe toute seule, vite. Sa fourchette tire alors l’embrayage vers l’autre engrenage. L’arbre repart en arrière, et la roue aussi. La cheville fait maintenant presque un tour complet, dans l’autre sens, et repousse la boule de l’autre côté.",
    "L’embrayage reste en place pendant que la boule est soulevée. Il ne bouge que lorsque la boule tombe, donc il change de côté d’un seul coup rapide. Essaie une vitesse lente et regarde la boule. Elle monte doucement, puis tombe d’un coup."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown a dessiné des dents d’embrayage inclinées ; ici elles sont carrées. La fourchette est placée avec du jeu entre deux chevilles du levier à boule, donc l’embrayage ne bouge que tard dans la chute ; sans ce jeu, l’embrayage lâcherait pendant que la boule est encore soulevée. Les supports, les tailles et le nombre de dents ont été inventés.",
  text: "Un dispositif pour un mouvement à inversion automatique. L’engrenage conique entre les engrenages B et C est le menant. Les engrenages B et C tournent librement sur l’arbre, donc le mouvement n’est communiqué que lorsque l’un ou l’autre est en prise avec le manchon d’embrayage, D, qui glisse sur une clavette de l’arbre et est représenté en prise avec C. La roue E, à droite, est entraînée par un engrenage conique depuis l’arbre sur lequel sont placés les engrenages B, C et l’embrayage, et est sur le point de frapper le levier coudé, G, et de produire un mouvement de celui-ci qui fera porter par la bielle le levier lesté, F, au-delà de la position verticale, après quoi ledit levier tombera brusquement vers la gauche, et amènera l’embrayage en prise avec B, inversant ainsi le mouvement de l’arbre, jusqu’à ce que la cheville de la roue E, revenant en sens contraire, ramène le levier lesté au-delà de la position verticale, et provoque de nouveau l’inversion du mouvement."
});
