M507.tr(139, {
  title: "Crémaillère intérieure coulissante",
  lede: "Un petit engrenage tourne régulièrement dans un sens, et pourtant le cadre qui l’entoure glisse vers la droite, puis revient vers la gauche. L’engrenage suit la rangée de dents du bas, contourne le bout de l’anneau denté, et revient le long de la rangée du haut. Cela transforme une rotation régulière en une poussée de va-et-vient.",
  alt: "Un grand cadre rectangulaire sur deux petites roues, avec une tige qui sort de chaque côté. À l’intérieur pend un anneau ovale avec des dents tout autour de son bord intérieur. Un petit engrenage est au milieu de l’anneau et s’engrène avec les dents du bas. Son arbre va vers l’arrière jusqu’à une plaque.",
  parts: {
    pinion: { name: "Pignon", note: "Le petit engrenage, appelé pignon. Il tourne tout le temps dans le même sens. Regarde la bande rouge pour compter ses tours." },
    ring: { name: "Anneau denté", note: "Un anneau ovale avec des dents tout autour de l’intérieur. Il peut glisser de haut en bas dans le cadre, mais pas de côté." },
    frame: { name: "Cadre", note: "La boîte qui tient l’anneau. Elle roule sur deux roues, et une tige de chaque côté la garde en ligne droite. C’est la pièce qui va et vient." }
  },
  controls: { dir: { label: "Le pignon tourne", options: { cw: "Dans le sens des aiguilles d’une montre", ccw: "Dans le sens inverse" } } },
  readouts: { turns: "Pignon", pos: "Cadre", slide: "Anneau" },
  how: [
    "Le petit engrenage, appelé pignon, tourne régulièrement. Le pignon reste au même endroit. Il s’engrène avec les dents du bas de l’anneau. Le bas d’un engrenage qui tourne dans le sens des aiguilles d’une montre se déplace vers la gauche, donc il pousse l’anneau et le cadre vers la gauche.",
    "Au bout de l’anneau, le pignon roule autour de l’extrémité courbe. L’anneau glisse vers le haut dans le cadre, donc le pignon arrive à la rangée du haut. Le haut d’un engrenage qui tourne dans le sens des aiguilles d’une montre se déplace vers la droite, donc maintenant le cadre va vers la droite. Le pignon ne change jamais de direction, mais le cadre s’en va et revient.",
    "Essaie Dans le sens des aiguilles d’une montre, puis Dans le sens inverse. Vois de quel côté le cadre se déplace pendant que le pignon est sur la rangée du bas."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque derrière, le socle, les montants, les dimensions et le nombre de dents ont été inventés. Brown dessine aussi deux petits leviers et une barre en travers du haut du cadre. Ils ont été laissés de côté, car ici les dents seules guident l’anneau vers le haut et vers le bas. Le cadre est plus haut que sur le dessin, pour que l’anneau ait la place de glisser. Les dents autour des bouts courbes sont espacées régulièrement le long de la boucle, donc elles s’engrènent bien mais ne sont pas de vraies dents d’engrenage.",
  values: { " turns": " tours" },
  text: "La crémaillère intérieure, portée par le cadre rectangulaire, est libre de glisser de haut en bas à l’intérieur de celui-ci sur une certaine distance, de sorte que le pignon peut s’engrener avec l’un ou l’autre côté de la crémaillère. Le mouvement circulaire continu du pignon produit un mouvement rectiligne alternatif du cadre rectangulaire."
});
