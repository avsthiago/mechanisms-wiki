M507.tr(504, {
  title: "Paradoxe de Ferguson",
  lede: "Trois engrenages minces sont sur une même cheville et sont entraînés par le même engrenage épais. Pendant que le bras les emporte, l’un avance doucement, l’un recule doucement et l’un ne tourne pas du tout. Cela semble impossible, et c’est pourquoi on l’appelle un paradoxe.",
  alt: "Vu de côté : un court piédestal avec un engrenage fixe au sommet. Un bras plat part du piédestal vers la droite. Sur le bras se tiennent un engrenage épais, à côté de l’engrenage fixe, et au-delà trois engrenages minces empilés sur une cheville.",
  parts: {
    arm: { name: "Bras", note: "Tourne autour du sommet du piédestal et porte deux chevilles droites. Sa vitesse est réglée par le curseur de vitesse." },
    fixed: { name: "Engrenage fixe", note: "Fixé au piédestal. Il ne tourne jamais." },
    thick: { name: "Engrenage épais", note: "Roule autour de l’engrenage fixe pendant que le bras l’emporte. Il est assez épais pour entraîner les trois engrenages minces à la fois." },
    top: { name: "Engrenage du haut", note: "A une dent de plus que l’engrenage fixe. Regarde sa dent rouge avancer doucement dans le même sens que le bras." },
    mid: { name: "Engrenage du milieu", note: "A le même nombre de dents que l’engrenage fixe. Sa dent rouge pointe toujours dans la même direction, comme l’aiguille d’une boussole." },
    low: { name: "Engrenage du bas", note: "A une dent de moins que l’engrenage fixe. Sa dent rouge recule doucement." }
  },
  speed: { label: "Vitesse du bras", unit: " tr/min" },
  readouts: { e: "Engrenage du haut", f: "Engrenage du milieu", g: "Engrenage du bas" },
  how: [
    "Le bras tourne autour du piédestal. L’engrenage épais roule sur l’engrenage fixe, donc il tourne sur sa cheville. Il transmet cette rotation aux trois engrenages minces, en les faisant tourner en arrière sur leur cheville pendant que le bras les emporte vers l’avant.",
    "L’engrenage fixe a 20 dents. L’engrenage du milieu en a aussi 20, donc sa rotation en arrière annule exactement le tour en avant du bras. Sa dent rouge continue de pointer dans la même direction. L’engrenage du haut a 21 dents, donc il tourne en arrière un peu trop lentement et finit par avancer doucement. L’engrenage du bas en a 19, tourne en arrière un peu trop vite, et recule doucement.",
    "Les trois dents rouges partent presque alignées. Laisse le bras faire quelques tours et regarde-les s’écarter. L’engrenage du haut demande 21 tours du bras pour faire un tour, et l’engrenage du bas en demande 19 pour faire un tour dans l’autre sens."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, avec les nombres de dents qu’il donne. Les trois engrenages minces ont tous la même taille, donc leurs dents sont de taille très légèrement différente. Le vrai jouet était fait de la même façon. Le nombre de dents de l’engrenage épais, les dents et les bandes rouges, et les tailles sont inventés.",
  values: {},
  text: "« Paradoxe mécanique de Ferguson », conçu pour montrer une curieuse propriété du train épicycloïdal. La roue, A, est fixée sur un goujon immobile autour duquel le bras, C, D, tourne. Dans ce bras se trouvent deux chevilles, M, N, sur l’une desquelles est montée librement une roue épaisse, B, engrenant avec A, et sur l’autre trois roues libres, E, F, G, engrenant toutes avec B. Quand le bras, C, D, est tourné sur le goujon, le mouvement est donné aux trois roues, E, F, G, sur leur axe commun, à savoir la cheville, N ; les trois formant avec la roue intermédiaire, B, et la roue, A, trois trains épicycloïdaux distincts. Supposons que A ait vingt dents, F vingt, E vingt et une, et G dix-neuf ; quand le bras, E, C, D, est tourné, F paraîtra ne pas tourner sur son axe, car tout point de sa circonférence pointera toujours dans une direction, tandis que E paraîtra tourner lentement dans un sens et G dans l’autre, ce qui, paradoxe apparent, a donné son nom à l’appareil."
});
