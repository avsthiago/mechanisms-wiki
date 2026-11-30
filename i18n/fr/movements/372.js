M507.tr(372, {
  title: "Dynamomètre de White",
  lede: "Un dynamomètre mesure la puissance qu’il faut pour faire tourner une machine. Ici, la puissance passe par quatre engrenages coniques tenus dans un cerceau. La traction sur le cerceau montre combien la machine est dure à entraîner, et un poids suspendu la mesure.",
  alt: "Un arbre horizontal entre deux montants. Au milieu, quatre engrenages coniques égaux forment un carré : deux sur l’arbre, un au-dessus et un au-dessous. Un large cerceau autour d’eux porte les engrenages du haut et du bas. Une sangle part du cerceau et porte une pile de poids. À droite, un tambour à l’extérieur du montant est entouré d’une sangle de frein avec un poids à un bout.",
  parts: {
    shaft: { name: "Arbre moteur", note: "Il est tourné par la manivelle. L’engrenage conique de gauche lui est fixé." },
    output: { name: "Engrenage mené et tambour", note: "L’engrenage conique de droite tourne librement sur l’arbre, avec un tambour sur son manchon. Il tourne dans le sens opposé à l’arbre. Regarde la marque rouge sur le tambour." },
    hoop: { name: "Cerceau", note: "Un cadre qui pourrait tourner librement au milieu de l’arbre. Il porte les engrenages du haut et du bas sur des chevilles. Le poids le tient immobile." },
    planets: { name: "Engrenages du cerceau", note: "Les engrenages coniques du haut et du bas. Ils tournent sur leurs chevilles et passent le mouvement de l’engrenage de gauche à celui de droite." },
    weight: { name: "Sangle et poids", note: "Une sangle enroulée sur le cerceau. Les poids qu’elle porte tiennent le cerceau immobile. Plus il faut de poids, plus la puissance qui passe est grande." },
    brake: { name: "Frein", note: "Une sangle qui frotte sur le tambour, tendue par son poids. Elle représente la machine entraînée." }
  },
  controls: { load: { label: "Poids du frein", options: { low: "Léger", mid: "Moyen", high: "Lourd" } } },
  readouts: { rpm: "Arbre", w: "Poids sur le cerceau", p: "Puissance" },
  how: [
    "Tourne la manivelle et l’arbre fait tourner l’engrenage conique de gauche. Cet engrenage fait tourner ceux du haut et du bas, qui font tourner l’engrenage de droite en sens inverse. L’engrenage de droite entraîne le tambour, et le frein sur le tambour représente la machine qu’on teste.",
    "Les engrenages du haut et du bas sont portés par le cerceau. Plus la machine est dure à faire tourner, plus ils poussent fort le cerceau dans le sens de l’arbre. La sangle et les poids le retiennent. Quand le cerceau reste immobile, le poids qu’il porte mesure la poussée. Avec des engrenages égaux, la poussée sur le cerceau est le double de la force de rotation qui passe.",
    "Essaie un frein léger, puis un frein lourd, et regarde les poids sur le cerceau changer. Change ensuite la vitesse. Le poids reste le même, mais la puissance augmente, car la puissance est la poussée multipliée par la vitesse."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La manivelle, le tambour et le frein, la sangle et les poids, les chevilles et le moyeu dans le cerceau, la base, les dimensions et le nombre de dents ont été inventés. Le cerceau de Brown serre de plus près les engrenages ; ici il est un peu plus grand pour que les engrenages du haut et du bas le dégagent en tournant. L’indication de puissance utilise une taille de cerceau inventée et ignore le frottement dans les engrenages.",
  values: {},
  text: "Dynamomètre de White, pour déterminer la quantité de puissance nécessaire pour donner un mouvement de rotation à une pièce de mécanisme quelconque. Les deux engrenages coniques horizontaux sont disposés dans un cadre en forme de cerceau, qui tourne librement au milieu de l’arbre horizontal, sur lequel se trouvent deux engrenages coniques verticaux engrenant avec les horizontaux, l’un fixe et l’autre libre sur l’arbre. Supposons le cerceau maintenu immobile : le mouvement donné à l’un ou l’autre des engrenages coniques verticaux sera transmis, par les engrenages horizontaux, à l’autre engrenage vertical ; mais si le cerceau est laissé libre, il tournera avec l’engrenage vertical mis en mouvement, et la quantité de puissance nécessaire pour le maintenir immobile correspondra à celle transmise par le premier engrenage, et une bande fixée à sa périphérie indiquera cette puissance par le poids nécessaire pour le maintenir immobile."
});
