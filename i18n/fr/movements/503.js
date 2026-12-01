M507.tr(503, {
  title: "Train épicycloïdal conique simple",
  lede: "Deux engrenages coniques se font face sur un même arbre, avec un troisième engrenage entre eux sur un bras. Le bras tourne toujours à la moyenne des vitesses des deux engrenages. Les essieux de voiture utilisent la même idée pour laisser les deux roues tourner à des vitesses différentes dans un virage.",
  alt: "Un arbre droit avec un grand engrenage conique près du haut, tourné vers le bas, et un autre près du bas, tourné vers le haut. Les deux sont libres sur l’arbre. Entre eux, un bras sort de côté de l’arbre et porte un plus petit engrenage conique qui engrène avec les deux.",
  parts: {
    top: { name: "Engrenage du haut", note: "Libre sur l’arbre. Sa vitesse est réglée par le curseur de vitesse. Le picot sur son dos montre qu’il tourne." },
    bottom: { name: "Engrenage du bas", note: "Libre aussi sur l’arbre. Le réglage décide s’il est tenu immobile, ou s’il tourne avec l’engrenage du haut ou contre lui." },
    side: { name: "Engrenage latéral", note: "Tourne librement sur le bras et touche les deux grands engrenages. Il ne tourne sur le bras que lorsque les deux grands engrenages bougent différemment." },
    arm: { name: "Bras et arbre", note: "Le bras est fixé à l’arbre droit, donc ils tournent ensemble. Regarde l’écrou rouge au bout du bras." }
  },
  controls: { bottom: { label: "Engrenage du bas", options: { held: "Tenu immobile", same: "Même sens que celui du haut", other: "Sens contraire" } } },
  speed: { label: "Vitesse de l’engrenage du haut", unit: " tr/min" },
  readouts: { t: "Engrenage du haut", b: "Engrenage du bas", a: "Bras" },
  how: [
    "L’engrenage du haut tourne et l’engrenage du bas est tenu immobile. L’engrenage latéral est pris entre eux. Il roule sur l’engrenage immobile et il est poussé par celui qui bouge, donc il fait le tour et emmène le bras avec lui.",
    "Un engrenage qui roule avance à la moitié de la vitesse de son bord supérieur. De la même façon, le bras tourne à la moitié de la vitesse de l’engrenage du haut. En général, la vitesse du bras est à mi-chemin entre les vitesses des deux grands engrenages.",
    "Essaie Même sens que celui du haut. Les deux engrenages sont maintenant d’accord, donc l’engrenage latéral cesse de tourner et tout tourne ensemble. Puis essaie Sens contraire. Les deux vitesses s’annulent, le bras reste immobile, et l’engrenage latéral ne fait que tourner dessus."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre pas ce qui fait tourner les deux grands engrenages ; ici ils tournent simplement aux vitesses que tu choisis. La marche sur laquelle l’arbre repose, le socle, les colliers, les picots sur les engrenages, les tailles et le nombre de dents sont inventés.",
  values: {},
  text: "Une forme très simple du train épicycloïdal, dans laquelle F, G, est le bras, fixé à l’arbre central, A, sur lequel sont montées librement les roues coniques, C, D. Le bras est formé en un axe pour la roue conique, B, qui est montée pour tourner librement dessus. Le mouvement peut être donné aux deux roues, C, D, afin de produire un mouvement composé du bras, ou bien au bras et à l’une desdites roues afin de produire un mouvement composé de l’autre roue."
});
