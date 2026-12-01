M507.tr(124, {
  title: "Foret à archet",
  lede: "Un archet est poussé d’avant en arrière le long de sa corde. La corde est enroulée une fois autour d’une petite roue sur un foret, donc le foret tourne dans un sens, puis dans l’autre. La poussée de va-et-vient d’une main devient une rotation rapide.",
  alt: "Un archet courbe penche du bas à gauche vers le haut à droite. Sa corde tendue touche une petite bobine ronde vue par le bout, enroulée une fois autour. Une longue broche mince avec une mèche pointue traverse la bobine, vers un bloc situé derrière.",
  parts: {
    bow: { name: "Archet", note: "Un bâton courbe et souple que la main pousse d’avant en arrière le long de sa corde. Il ne tourne jamais." },
    string: { name: "Corde", note: "Attachée entre les deux bouts de l’archet et enroulée une fois autour de la bobine. Regarde les perles rouges voyager avec elle." },
    spindle: { name: "Broche et bobine", note: "La fine tige et la petite roue qui est dessus. La corde fait tourner la bobine, donc la tige tourne d’abord dans un sens, puis dans l’autre. Regarde la bande rouge sur la bobine." },
    bit: { name: "Mèche", note: "Une pointe au bout de la broche. Elle tourne avec la broche et s’appuie sur le bloc derrière." }
  },
  controls: { wheel: { label: "Bobine", options: { wide: "Large", narrow: "Étroite" } } },
  speed: { label: "Coups", unit: " par min" },
  readouts: { bow: "Archet", rpm: "Broche" },
  how: [
    "Pousse l’archet le long de sa corde et la corde glisse devant la bobine. La corde ne peut pas patiner, donc elle entraîne la bobine avec elle. Tire l’archet en arrière et la bobine revient aussi.",
    "La corde est enroulée une fois autour de la bobine, donc un côté part par devant et l’autre par derrière. L’archet avance de la même distance que la corde. Les perles rouges sur la corde le montrent. À la fin de chaque coup, l’archet s’arrête un instant, et la broche aussi.",
    "La mèche tourne avec la broche et perce là où elle touche. Essaie la bobine large, puis l’étroite, et compare de combien la broche tourne à chaque coup."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le dessin montre la bobine par le bout, donc la broche, la mèche, le bloc, le montant et le bras qui tient le haut de la broche ont été inventés. La corde est représentée enroulée une fois, avec un petit espace entre les deux côtés. Les dimensions sont inventées. La bobine étroite a été ajoutée pour montrer l’effet de la taille.",
  text: "Foret à archet. Mouvement rectiligne alternatif de l’archet, dont la corde passe autour de la poulie de la broche qui porte le foret, produisant un mouvement rotatif alternatif du foret."
});
