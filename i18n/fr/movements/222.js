M507.tr(222, {
  title: "Engrenage excentré et pignon à bielle",
  lede: "Une roue ronde tourne sur un arbre qui n’est pas à son centre, donc elle ondule. Une petite roue, appelée pignon, est portée par un bras oscillant et reste engrenée avec elle, tenue par une barre de liaison reliée au centre de la roue. Le pignon entraîne une seconde roue qui tourne à vitesse changeante.",
  alt: "Trois engrenages droits. Une roue en haut à gauche, un pignon plus petit à sa droite, et en dessous une roue dont l’arbre est à côté de son centre. Un bras relie le centre de cette roue à celui du pignon, et une barre de liaison relie le centre du pignon à celui de la roue du bas.",
  parts: {
    drive: { name: "Roue motrice", note: "La roue motrice. Elle est ronde, mais son arbre passe à côté de son centre, donc son centre décrit un petit cercle." },
    pinion: { name: "Pignon", note: "La petite roue entre les deux autres. Elle s’engrène avec les deux et transmet la rotation à la roue menée." },
    wheel: { name: "Roue menée", note: "La roue qui est entraînée. Son arbre ne bouge pas. Regarde sa marque rouge : elle se hâte et traîne." },
    arm: { name: "Bras oscillant", note: "Il pend de l’arbre de la roue menée et porte le pignon. Il garde le pignon engrené avec la roue menée." },
    link: { name: "Barre de liaison", note: "Une barre de l’axe du pignon à une cheville au centre de la roue motrice. Elle garde le pignon engrené avec cette roue." }
  },
  controls: { off: { label: "Arbre décalé du centre", unit: "% du rayon", presets: { 0: "Centré", 20: "Un peu", 40: "Comme dessiné" } } },
  readouts: { in: "Moteur", out: "Mené" },
  how: [
    "La roue motrice est ronde, mais son arbre n’est pas à son centre. Pendant qu’elle tourne, son centre décrit un petit cercle et ses dents se rapprochent et s’éloignent. Le pignon doit la suivre. Il est porté par un bras qui oscille autour de l’arbre de la roue menée.",
    "Une barre de liaison relie le centre du pignon à une cheville au centre de la roue motrice. La barre ne change jamais de longueur, donc les deux roues restent toujours à la bonne distance. Les dents ne peuvent pas s’enfoncer trop ni se séparer. Quand le côté éloigné de la roue rencontre le pignon, ses dents vont vite et la roue menée se hâte. Sur le côté proche, elle traîne.",
    "Déplace le curseur de décalage de l’arbre. Avec Centré, la roue menée tourne à vitesse régulière. Essaie Un peu, puis Comme dessiné, et regarde l’indication Mené osciller davantage."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque, les arbres, les dimensions et le nombre de dents ont été inventés. Le curseur a été ajouté. Il déplace la place de l’arbre dans la roue pour montrer ce que fait le décalage.",
  values: {},
  text: "Si, à la place de la roue excentrique décrite dans la figure précédente, on substitue un engrenage droit ordinaire se mouvant sur un centre de mouvement excentrique, une simple barre de liaison reliant le centre de la roue à celui du pignon avec lequel elle engrène maintiendra le bon engrènement des dents d’une manière plus simple que la rainure."
});
