M507.tr(198, {
  title: "Crémaillère à rappel à crémaillère articulée",
  lede: "Un petit engrenage tourne régulièrement sur place, et pourtant le grand cadre glisse vers la droite, puis revient vers la gauche. L’engrenage court à l’intérieur d’une boucle de dents. À chaque bout, la boucle est levée ou baissée sur deux tiges oscillantes, si bien que l’arbre de l’engrenage n’a jamais à bouger.",
  alt: "Un large cadre plat tenu entre quatre galets. Sur sa face pend une crémaillère en forme de longue boucle, avec des dents à l’intérieur et un ovale surélevé au milieu. Un petit engrenage s’engrène avec les dents à l’intérieur de la boucle. Une sangle en travers de la boucle tient l’ovale. Deux longues tiges relient la boucle au bout gauche du cadre.",
  parts: {
    pinion: { name: "Pignon", note: "Le petit engrenage. Un arbre venant de derrière le fait tourner toujours dans le même sens, et il ne bouge jamais de sa place. Regarde la bande rouge pour compter ses tours." },
    frame: { name: "Cadre principal", note: "Le cadre qui glisse d’avant en arrière entre les galets. Il porte la crémaillère sur deux tiges." },
    rack: { name: "Crémaillère en boucle", note: "Une crémaillère est une barre portant des dents d’engrenage. Celle-ci est pliée en boucle, avec des dents tout le long de son bord intérieur. Une sangle en travers tient un ovale pâle qui garde le pignon contre les dents. Elle glisse avec le cadre, et monte ou descend à chaque bout." },
    rods: { name: "Tiges", note: "Deux tiges égales, côte à côte. Elles laissent la crémaillère osciller vers le haut et le bas tout en restant horizontale." },
    rollers: { name: "Galets", note: "Quatre roues qui tiennent le cadre par ses bords du haut et du bas. Elles le laissent glisser de côté, mais pas monter ni descendre." }
  },
  controls: { dir: { label: "Le pignon tourne", options: { cw: "Dans le sens horaire", ccw: "Dans le sens antihoraire" } } },
  readouts: { pos: "Cadre", dir: "Déplacement" },
  how: [
    "Un arbre venant de derrière fait tourner le petit engrenage, appelé pignon, sur place. Il s’engrène avec les dents du haut de la boucle et pousse la boucle, et le cadre avec elle, dans un sens.",
    "Au bout de la boucle, les dents s’enroulent autour du pignon. Le pignon tire la boucle vers le haut en tournant, et les deux tiges oscillent pour la laisser monter. Maintenant le pignon s’engrène avec les dents du bas, et le même tour pousse le cadre dans l’autre sens. Le pignon ne monte ni ne descend jamais. C’est la crémaillère qui fait la montée.",
    "Essaie Dans le sens horaire, puis Dans le sens antihoraire. Regarde si la crémaillère est en haut ou en bas pendant que le cadre va vers la droite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les supports des galets, la planche derrière, toutes les tailles et le nombre de dents sont inventés. Brown dessine une barre verticale au milieu, reliée aux tiges. Ici c’est une sangle fixée à la crémaillère qui tient l’ovale, car une barre reliée aux deux tiges les bloquerait. Les deux tiges ont la même longueur pour que la crémaillère reste horizontale. L’arbre du pignon passe derrière par une fente du cadre.",
  values: { "Still": "À l’arrêt", "Right": "Vers la droite", "Left": "Vers la gauche" },
  text: "Une modification de la figure 197. Ici le pignon tourne, mais ne monte ni ne descend comme dans la figure précédente. La partie du cadre qui porte la crémaillère est articulée à la partie principale du cadre par des tiges, de sorte que quand le pignon arrive au bout, il soulève la crémaillère par son propre mouvement, et la suit de l’autre côté."
});
