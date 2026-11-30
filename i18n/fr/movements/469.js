M507.tr(469, {
  title: "Mouvement rotatif par l’eau tiède",
  lede: "Une vieille idée française pour obtenir un mouvement de rotation avec de l’eau tiède. Une vis dans un réservoir froid pousse de l’air dans un tuyau, et les bulles montent sous une roue dans un réservoir tiède et la font tourner. La roue fait tourner la vis, et comme l’air chaud prend plus de place que l’air froid, cela est censé continuer.",
  alt: "Deux réservoirs d’eau côte à côte. Dans le réservoir de gauche, une vis inclinée dans un tube descend vers une cloche. Un tuyau part de la cloche, passe au-dessus des deux réservoirs et redescend sous une roue à aubes dans le réservoir de droite. Des engrenages relient la roue au haut de la vis.",
  parts: {
    wheel: { name: "Roue à air", note: "Elle se tient dans le réservoir tiède. Les bulles qui sortent du tuyau sont prises sous ses aubes d’un côté, et soulèvent ce côté. Regarde l’aube rouge faire le tour." },
    screw: { name: "Vis", note: "Une lame en spirale qui tourne dans un tube fixe dans le réservoir froid. Tournée dans ce sens, elle emporte des poches d’air vers la cloche en bas." },
    gears: { name: "Engrenages et arbres", note: "Une couronne dentée sur la roue entraîne un petit engrenage. Son arbre fait tourner la vis par deux engrenages coniques en haut." },
    pipe: { name: "Cloche, tube et tuyau", note: "L’air s’accumule dans la cloche, monte dans le tuyau, passe de l’autre côté et ressort sous la roue." },
    mark: { name: "Aube rouge", note: "Une aube de la roue, à suivre pendant qu’elle tourne." }
  },
  speed: false,
  controls: { tw: { label: "Réservoir tiède", presets: { "15": "Pareil que le froid", "60": "Tiède", "95": "Presque bouillant" } } },
  readouts: { w: "Roue", g: "L’air grossit" },
  closed: "Tube",
  how: [
    "Suis les bulles blanches. La vis dans le réservoir froid pousse des poches d’air dans la cloche. L’air monte dans le tuyau, passe de l’autre côté et sort en bulles sous la roue dans le réservoir tiède. Il est pris sous les aubes à gauche et fait flotter ce côté vers le haut, donc la roue tourne. La roue entraîne la vis par les engrenages.",
    "Pourquoi cela pourrait-il continuer ? L’air gonfle quand il se réchauffe. La vis pousse de l’air froid vers le bas, mais la roue est soulevée par le même air après qu’il s’est réchauffé et a grossi. Des bulles plus grosses soulèvent plus fort, donc la roue récupère un peu plus qu’elle ne dépense. C’est en fait un moteur thermique, comme une machine à vapeur, et il ne tourne que tant qu’un réservoir reste plus chaud que l’autre. Brown fait remarquer que personne ne dit comment y parvenir. Le frottement dans les pièces absorbe l’essentiel du petit gain.",
    "Essaie un réservoir presque bouillant, puis rends-le pareil que le froid. Sans différence de chaleur, l’air ne grossit pas et la roue ralentit jusqu’à s’arrêter. Choisis Fermé pour voir le tube et la cloche comme ils sont vus de l’extérieur."
  ],
  note: "Ce modèle est reconstruit d’après la description et le dessin de Brown. Les supports des arbres, les pieds de la cloche, la forme des aubes et toutes les dimensions sont inventés. La machine est dessinée comme Brown la montre ; la vitesse à laquelle elle se stabilise n’est pas calculée d’après de vraies forces. Ici, elle tourne simplement plus vite quand l’air chaud grossit davantage, après retrait d’une part inventée pour le frottement, et s’arrête quand il y en a trop peu. Quand elle s’est arrêtée et que le réservoir est de nouveau chauffé, le modèle donne un tour de vis à la main pour la lancer, comme Brown dit qu’il faut la lancer.",
  values: { " rpm": " tr/min" },
  text: "Invention française pour obtenir un mouvement de rotation à partir de températures différentes dans deux masses d’eau. Deux citernes contiennent de l’eau : celle de gauche à la température naturelle et celle de droite à une température plus élevée. Dans celle de droite se trouve une roue hydraulique en prise avec une vis d’Archimède dans celle de gauche. De la spirale de cette dernière part un tuyau qui passe au-dessus et arrive sous la roue. La machine est mise en marche en tournant la vis dans le sens opposé à celui qui élève l’eau, ce qui refoule l’air ; celui-ci monte dans le tube, passe de l’autre côté et redescend, et donne le mouvement à la roue ; et son volume augmentant avec le changement de température, dit-on, il maintient la machine en mouvement. On ne nous dit pas comment la différence de température doit être maintenue."
});
