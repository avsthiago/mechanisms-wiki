M507.tr(316, {
  title: "Pendule à mercure",
  lede: "Un pendule d’horloge dont le poids est un bocal de verre rempli de mercure. La chaleur allonge la tige, ce qui ralentirait l’horloge. Le mercure gonfle vers le haut exactement de ce qu’il faut pour compenser.",
  alt: "Le bas d’un pendule. La tige finit par un écrou, et en dessous une pièce filetée passe à travers un couvercle plat dans un grand bocal de verre. Deux étriers pendent du couvercle et serrent le col du bocal avec des vis. Le bocal est rempli de mercure environ au tiers. Une ligne rouge fait le tour du bocal au milieu du mercure.",
  parts: {
    rod: { name: "Tige du pendule", note: "Une longue tige d’acier suspendue à un court ressort. Quand il fait chaud, elle s’allonge un peu, ce qui abaisse tout ce qui y est suspendu." },
    stirrup: { name: "Écrou et couvercle", note: "L’écrou se visse vers le haut ou vers le bas pour régler l’horloge. Le couvercle et ses deux étriers tiennent le bocal par le col." },
    jar: { name: "Bocal de verre", note: "Un simple bocal de verre. Il descend avec la tige quand il fait chaud." },
    mercury: { name: "Mercure", note: "Un métal liquide lourd. Il gonfle beaucoup plus que l’acier quand il fait chaud, donc son niveau monte dans le bocal." },
    mark: { name: "Repère du centre", note: "Ce n’est pas une vraie pièce. La ligne rouge marque le centre de l’oscillation. Regarde-la rester à la hauteur de la ligne sombre du panneau pendant que le bocal monte et descend." }
  },
  controls: { temp: { label: "Température" } },
  readouts: { rod: "Tige plus longue", hg: "Le mercure monte", plain: "Poids ordinaire" },
  how: [
    "Change la température et regarde le bocal. Quand il fait chaud, la tige s’allonge et le bocal descend. En même temps, le mercure monte dans le bocal. La ligne rouge reste à la hauteur de la ligne sombre du panneau.",
    "Un pendule règle le temps par sa longueur, mesurée jusqu’au milieu de son poids. Un pendule plus long oscille plus lentement. Avec un poids plein, une journée chaude ferait perdre à l’horloge environ 7 secondes. Ici, le mercure monte deux fois plus que la tige ne descend, donc le milieu du mercure reste à la même hauteur.",
    "Les vrais changements sont bien trop petits pour se voir, moins d’un demi-millimètre. Le modèle les agrandit beaucoup. Essaie 5 °C, puis 35 °C, et garde un œil sur la ligne rouge."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui ne montre que le bout du pendule avec le bocal. La tige au-dessus, son ressort, la console et le panneau du fond sont inventés, et la tige est dessinée beaucoup plus courte qu’une vraie. Les changements de longueur sont rendus bien plus grands que les vrais pour que tu puisses les voir. Les valeurs affichées sont calculées pour une tige d’acier d’environ un mètre, et le verre est supposé ne pas changer.",
  values: { " s a day": " s par jour" },
  text: "Pendule compensateur à mercure. Un bocal de verre rempli de mercure sert de lentille ou de poids. Quand la tige du pendule s’allonge sous l’effet d’une température plus haute, la dilatation du mercure dans le bocal le porte à une plus grande hauteur dans celui-ci, et élève ainsi son centre de gravité, par rapport à la tige, assez pour compenser la dilatation de la tige vers le bas. Quand la tige se contracte par une baisse de température, la contraction du mercure l’abaisse par rapport à la tige. De cette façon, le centre d’oscillation reste toujours au même endroit, et la longueur effective du pendule est toujours la même."
});
