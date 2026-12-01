M507.tr(123, {
  title: "Double crémaillère et demi-roues dentées",
  lede: "Un cadre avec une barre dentée de chaque côté glisse de haut en bas. Deux demi-roues sont poussées tour à tour par les barres, et elles font tourner un engrenage central. L’engrenage central tourne toujours dans le même sens, donc une poussée et une traction en ligne droite deviennent une rotation régulière.",
  alt: "Un grand cadre avec une barre dentée sur chaque côté se tient au milieu. À gauche et à droite se trouve une demi-roue avec des dents sur son bord courbe. Derrière chaque demi-roue, il y a un petit engrenage, et les deux petits engrenages touchent un engrenage central plus grand, que l’on voit par l’espace entre les barres.",
  parts: {
    frame: { name: "Double crémaillère", note: "Un cadre avec une barre dentée de chaque côté, appelée crémaillère. Il glisse de haut en bas. Regarde le bloc rouge posé dessus." },
    sector: { name: "Secteurs dentés", note: "Deux parts de roue avec des dents sur leur bord courbe, appelées secteurs. Chacun a un petit engrenage fixé derrière lui. Les deux tournent toujours dans le même sens." },
    centre: { name: "Engrenage central", note: "La sortie. Il est placé derrière le cadre et il est entraîné par les deux petits engrenages. La bande rouge montre qu’il tourne toujours dans le même sens." }
  },
  speed: { label: "Montée et descente", unit: " par min" },
  readouts: { y: "Cadre", who: "Qui pousse", out: "Engrenage central" },
  viewLabels: { "3d": "3D", front: "Face", side: "Côté" },
  how: [
    "Le cadre glisse de haut en bas. Ses deux barres dentées font face à deux demi-roues, une de chaque côté. Une demi-roue a des dents sur une partie seulement de son bord courbe, donc elle saisit une barre pendant une partie de chaque tour, puis la lâche.",
    "Quand le cadre monte, la demi-roue de gauche est entraînée. Ses dents se terminent et le cadre s’arrête un instant. Alors la première dent de la demi-roue de droite rencontre l’autre barre, et le cadre commence à descendre. Maintenant la demi-roue de droite est entraînée dans le même sens. Un petit engrenage fixé derrière chaque demi-roue fait tourner l’engrenage central, donc l’engrenage central ne s’arrête jamais et ne revient jamais en arrière.",
    "Ralentis beaucoup la vitesse. Suis le bloc rouge pendant que le cadre monte et descend, et regarde la bande rouge sur l’engrenage central. Le cadre change de direction à chaque fois, mais la bande jamais."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les deux butées de la crémaillère et la pièce courbe de l’engrenage central sont laissées de côté. Ici, l’engrenage central garde les deux demi-roues en phase, et les dents sont alignées par le calcul, donc chaque demi-roue rencontre sa barre après que l’autre l’a lâchée. Le support, les blocs de guidage, les barres d’extrémité, les dimensions et le nombre de dents ont été inventés. Le cadre s’arrête et repart en un instant à chaque bout, ce qu’une vraie machine ne réussirait qu’avec un lourd volant pour l’emporter. Les dents sont retirées aux extrémités de chaque demi-roue pour qu’elles ne heurtent jamais les barres.",
  values: { "Left": "Gauche", "Right": "Droite" },
  text: "Conçu pour remplacer la manivelle. Le mouvement rectiligne alternatif de la double crémaillère donne un mouvement rotatif continu à l’engrenage central. Les dents de la crémaillère agissent sur celles des deux secteurs dentés semi-circulaires, et les engrenages droits attachés aux secteurs agissent sur l’engrenage central. Les deux butées de la crémaillère, indiquées en pointillés, sont rattrapées par la pièce courbe de l’engrenage central, et amènent alternativement les secteurs dentés en prise avec la double crémaillère."
});
