M507.tr(197, {
  title: "Crémaillère à rappel",
  lede: "Un petit engrenage tourne régulièrement dans un sens, et pourtant le grand cadre carré glisse vers la droite, puis revient vers la gauche. L’engrenage court le long du haut d’une rangée de chevilles, contourne la dernière et revient le long du bas. Les calandres, des machines qui pressent le linge mouillé, s’en servaient pour pousser un lourd coffre de rouleaux d’avant en arrière.",
  alt: "Un cadre carré plat avec une longue plaque arrondie en son milieu. Une rangée droite de chevilles rondes sort de la plaque. Un petit engrenage s’engrène avec les chevilles par le haut. Un guide courbe se dresse à chaque bout de la rangée. Le court arbre de l’engrenage court dans une fente étroite d’une fine barre transparente.",
  parts: {
    pinion: { name: "Pignon", note: "Le petit engrenage. Une machine le fait tourner toujours dans le même sens. Regarde la bande rouge pour compter ses tours." },
    frame: { name: "Cadre carré", note: "Le cadre qui glisse d’avant en arrière. Il porte la plaque pâle de chevilles et un guide courbe pâle à chaque bout." },
    pins: { name: "Rangée de chevilles", note: "Des chevilles rondes qui servent de dents à la crémaillère. Les dents du pignon les attrapent par le dessus et par le dessous." },
    rollers: { name: "Galets", note: "Quatre roues qui tiennent le cadre par ses bords du haut et du bas. Elles le laissent glisser de côté, mais pas monter ni descendre." }
  },
  controls: { dir: { label: "Le pignon tourne", options: { cw: "Dans le sens horaire", ccw: "Dans le sens antihoraire" } } },
  readouts: { pos: "Cadre", dir: "Déplacement" },
  how: [
    "Une machine fait tourner le petit engrenage, appelé pignon, toujours dans le même sens. Ses dents attrapent les chevilles le long du haut de la rangée. Le long du haut, il pousse le cadre dans un sens.",
    "Au bout de la rangée, le pignon s’accroche à la dernière cheville et tourne autour d’elle. Le guide courbe l’empêche de glisser. Son arbre descend le long d’une fente étroite jusqu’au côté du dessous. Le long du bas, le même tour pousse le cadre dans l’autre sens. Le pignon ne change jamais de sens, mais le cadre part et revient.",
    "Essaie Dans le sens horaire, puis Dans le sens antihoraire. Vois dans quel sens le cadre bouge pendant que le pignon est au-dessus des chevilles."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La barre à fente qui tient l’arbre, les galets, la planche derrière, toutes les tailles et le nombre de dents sont inventés. Brown dit aussi que le cadre pourrait rester immobile pendant qu’un arbre à joint de cardan porte le pignon autour des chevilles. Cette version n’est pas montrée.",
  values: { "Still": "À l’arrêt", "Right": "Vers la droite", "Left": "Vers la gauche" },
  text: "Ce qu’on appelle une « crémaillère à rappel ». Une rotation continue du pignon donnera un mouvement de va-et-vient au cadre carré. L’arbre du pignon doit être libre de monter et de descendre, pour passer autour des guides aux bouts de la crémaillère. Ce mouvement peut être modifié ainsi :— Si le cadre carré est fixé, et que le pignon est fixé sur un arbre muni d’un joint de cardan, le bout de l’arbre décrira autour de la crémaillère une ligne semblable à celle montrée sur le dessin."
});
