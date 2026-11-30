M507.tr(405, {
  title: "Tracé des hyperboles",
  lede: "Une règle qui tourne sur une pointe et un morceau de cordon tracent une hyperbole, une courbe à deux branches ouvertes. Le crayon garde le cordon tendu contre la règle. Ensuite, on déplace la règle sur l’autre pointe pour tracer la courbe d’en face.",
  alt: "Deux lignes pointillées se croisent sur une feuille de papier. Deux pointes se dressent sur la ligne verticale, l’une au-dessus du croisement et l’autre au-dessous. Une longue règle tourne sur la pointe du haut. Un cordon va du bas de la règle, le long de son bord, jusqu’à un crayon, puis du crayon jusqu’à la pointe du bas. Le crayon trace une courbe qui contourne la pointe du bas.",
  parts: {
    rule: { name: "Règle", note: "Elle tourne sur une pointe. Son bord vise toujours droit cette pointe. On la retourne pour tracer l’autre moitié de chaque courbe." },
    string: { name: "Cordon", note: "Attaché au bout éloigné de la règle et passé en boucle sur l’autre pointe. Sa longueur ne change jamais." },
    pins: { name: "Pointes", note: "Deux pointes sur la ligne verticale. Ce sont les deux foyers des courbes." },
    pencil: { name: "Crayon", note: "Il garde le cordon tendu contre la règle. Regarde-le tracer les deux courbes." }
  },
  controls: { a: { label: "Longueur du cordon", options: { "70": "Long", "84": "Moyen", "95": "Court" } } },
  speed: { label: "Vitesse", unit: " tours par min" },
  readouts: { r1: "Jusqu’à la pointe de la règle", r2: "Jusqu’à la pointe du cordon", d: "Différence" },
  how: [
    "La règle tourne sur la pointe du haut. Le cordon va du bout de la règle, le long de son bord, jusqu’au crayon, puis à la pointe du bas. Quand la règle s’écarte, le crayon glisse le long d’elle et trace la courbe du bas. Ensuite on retourne la règle pour tracer l’autre moitié.",
    "Quand le crayon s’éloigne de la pointe de la règle, le cordon qui longe la règle raccourcit. Tout ce cordon passe dans la partie entre le crayon et l’autre pointe. Les deux distances augmentent donc de la même quantité, et leur différence ne change jamais. C’est ce qui fait de la courbe une hyperbole.",
    "Ensuite la règle et le cordon échangent leurs pointes, et la courbe du haut est tracée de la même façon. Essaie un cordon court, puis un long, et regarde la différence dans les valeurs affichées et la forme des courbes."
  ],
  note: "Ce modèle est reconstruit d’après la description de Brown. Le papier, la longueur de la règle et les longueurs du cordon ont été inventés. Brown dessine un fil attaché au bout de la règle. Ici, il longe le bord de la règle. La règle est soulevée de sa pointe pour être retournée et déplacée sur l’autre pointe. À un endroit, Brown appelle la courbe une parabole, mais l’outil trace une hyperbole.",
  text: "Moyen mécanique de décrire des hyperboles, leurs foyers et leurs sommets étant donnés. Supposons que les courbes soient deux hyperboles opposées, les points de la ligne centrale verticale pointillée étant leurs foyers. Une extrémité de la règle tourne sur un foyer comme centre, et l’un de ses bords passe par ce centre. Une extrémité du fil étant passée en boucle sur une pointe plantée à l’autre foyer, et l’autre extrémité étant fixée à l’autre bout de la règle, avec juste assez de mou entre les deux pour que la hauteur puisse atteindre le sommet lorsque la règle coïncide avec la ligne centrale. Un crayon tenu dans la boucle, et gardé près de la règle pendant que celle-ci s’écarte de la ligne centrale, décrit une moitié de parabole ; on retourne ensuite la règle pour l’autre moitié."
});
