M507.tr(507, {
  title: "Train épicycloïdal pour un mouvement très lent",
  lede: "Sept engrenages sont disposés de façon que deux mouvements presque égaux s’annulent. Ce qui reste est minuscule. Le bras du haut doit faire 25 000 tours pour faire tourner une seule fois le grand engrenage sur le côté.",
  alt: "Un arbre fixe droit sur un socle. Deux tubes tournent dessus, l’un dans l’autre, chacun avec un petit engrenage conique en bas et un grand engrenage plat en haut. Un grand engrenage conique sur une console à droite engrène avec les deux petits engrenages coniques. En haut, un bras part vers la gauche et porte deux autres engrenages plats, reliés ensemble, qui engrènent avec ceux des tubes.",
  parts: {
    arm: { name: "Bras", note: "Tourne librement au sommet de l’arbre fixe et emporte la paire d’engrenages. Sa vitesse est réglée par le curseur de vitesse." },
    pair: { name: "Engrenages du bras", note: "Deux engrenages reliés ensemble sur une cheville au bout du bras. Chacun engrène avec l’un des deux engrenages des tubes." },
    long: { name: "Long tube", note: "Tourne sur l’arbre fixe. Il a l’engrenage du haut à son bout haut et le petit engrenage conique le plus bas à son pied. Le picot sombre sur l’engrenage montre qu’il avance doucement." },
    short: { name: "Tube court", note: "Tourne sur le long tube. Il a le deuxième engrenage et le petit engrenage conique du haut. Il avance doucement dans le sens contraire du long tube." },
    big: { name: "Grand engrenage", note: "Un engrenage conique sur une console. Il engrène avec les deux petits engrenages coniques, donc les deux tubes doivent tourner en sens contraires. Regarde le picot rouge près de son bord." }
  },
  controls: { fast: { label: "Temps", options: { "1": "Vitesse réelle", "200": "200 fois plus vite" } } },
  speed: { label: "Vitesse du bras", unit: " tr/min" },
  readouts: { a: "Bras", e: "Engrenage du haut", c: "Grand engrenage" },
  how: [
    "Le bras tourne à toute vitesse et sa paire d’engrenages roule autour des deux engrenages en dessous. Ces deux engrenages semblent à peine bouger. Le grand engrenage sur le côté engrène avec les deux tubes, l’un au-dessus de son centre et l’autre en dessous, donc les tubes ne peuvent tourner qu’en sens contraires à la même vitesse.",
    "Les deux engrenages du bras sont reliés, donc ils doivent tourner ensemble. La paire d’engrenages du haut a 61 et 49 dents et celle du bas 51 et 41. Ces deux rapports sont presque les mêmes, mais pas tout à fait. Pour satisfaire les deux, les tubes doivent avancer d’un tour pour chaque 2 500 tours du bras. Le grand engrenage a dix fois plus de dents que les petits engrenages coniques, donc il tourne dix fois plus lentement encore.",
    "À vitesse réelle, tu ne verras pas le grand engrenage bouger. Choisis 200 fois plus vite. Le bras devient un flou, les deux picots sur les engrenages dérivent en sens contraires, et le picot rouge sur le grand engrenage avance à peine."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, avec les nombres de dents qu’il donne. Avec ces nombres, les deux paires d’engrenages ne seraient pas à la même distance, donc la paire du bas a des dents un peu plus grosses. Le socle, la console, les colliers et les picots sont inventés. Le réglage rapide ne fait qu’accélérer le temps ; les engrenages sont les mêmes.",
  values: {},
  text: "Une autre forme de train épicycloïdal conçue pour produire un mouvement très lent. m est un arbre fixe sur lequel est montée librement une longue douille, au bout inférieur de laquelle est fixée une roue, D, et au bout supérieur une roue, E. Sur cette longue douille est montée une plus courte qui porte à ses extrémités les roues, A et H. Une roue, C, engrène avec D et A, et un bras porte-train, m, n, qui tourne librement sur l’arbre, m, p, porte sur un goujon en n les roues réunies, F et G. Si A a 10 dents, C 100, D 10, E 61, F 49, G 41, et H 51, il y aura 25 000 révolutions du bras porte-train, m, n, pour une de la roue, C."
});
