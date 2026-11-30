M507.tr(19, {
  title: "Poulies en haut et sur la charge",
  lede: "Trois cordes font chacune une boucle sous une petite poulie de la charge, donc chaque corde la soulève deux fois. Les poulies du haut pendent en chaîne, et chaque corde tire trois fois plus fort que celle du dessous. Ensemble, elles soulèvent 26 fois la force exercée sur le treuil.",
  alt: "Trois poulies de tailles décroissantes pendent l’une sous l’autre à une poutre. Dessous, une charge plate porte trois petites poulies. Chaque corde va du cadre d’une poulie vers le bas sous une petite poulie, remonte sur la poulie du dessus et redescend. La corde du bas va à un petit treuil.",
  parts: {
    top: { name: "Poulie du haut", note: "Elle pend à la poutre et reste en place. La corde du haut est attachée à son cadre." },
    hanging: { name: "Poulies suspendues", note: "Chacune pend à la corde du dessus. Elles descendent pendant que la charge monte, et celle du bas va quatre fois plus vite." },
    small: { name: "Poulies de la charge", note: "Trois petites poulies fixées à la charge. Chaque corde passe sous l’une d’elles, donc chaque corde soulève la charge deux fois." },
    rope: { name: "Cordes", note: "Trois cordes, chacune attachée au cadre d’une poulie du dessus. Utilise la commande pour mettre des marques rouges sur l’une d’elles et regarde à quelle vitesse elle va." },
    weight: { name: "Charge", note: "Les trois cordes la soulèvent, chacune deux fois." },
    winch: { name: "Treuil", note: "Il enroule la corde du bas. Il fait le travail d’une main qui tire." }
  },
  controls: { k: { label: "Marques rouges sur", options: { "0": "Corde du haut", "1": "Corde du milieu", "2": "Corde du bas" } } },
  readouts: { t: "Corde marquée", r: "Enroulé", l: "Charge montée" },
  how: [
    "Chaque corde est attachée au cadre d’une poulie du dessus. Elle descend sous une petite poulie de la charge, remonte sur la poulie du dessus et redescend. La corde du bas va au treuil. Les deux autres tiennent chacune la poulie suivante, plus bas.",
    "La corde du bas tire sur sa poulie trois fois : une fois de chaque côté de la roue et une fois là où elle est attachée. La corde qui tient cette poulie tire donc 3 fois plus fort que le treuil. Une poulie plus haut, la même chose donne 9 fois. Chaque corde soulève la charge deux fois, donc la charge reçoit 2 + 6 + 18 = 26 fois la force du treuil.",
    "Le prix, c’est beaucoup de corde. Le treuil enroule 26 fois plus loin que la charge ne monte, donc la charge bouge à peine. La poulie du bas descend quatre fois plus vite que celle du milieu. Marque la corde du haut, puis celle du bas : chaque corde plus bas dans la chaîne tire trois fois moins fort mais va trois fois plus vite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown laisse le bout de la corde libre ; le treuil a été ajouté pour la tirer. Sa règle pour ces figures double la puissance pour chaque poulie mobile. Cela ne correspond pas à ce dessin, parce que les petites poulies de la charge font que chaque corde la soulève deux fois. En comptant les tractions du dessin, on trouve 26, et c’est ce que montre le modèle. La charge et les tailles sont inventées. De vraies poulies frottent un peu, donc un vrai montage demande un peu plus de force.",
  text: "Ce sont différentes dispositions de poulies. La règle suivante s’applique à ces poulies :—Dans un système de poulies où chaque poulie est embrassée par une corde attachée à un bout à un point fixe et à l’autre au centre de la poulie mobile, l’effet de l’ensemble sera égal au nombre 2, multiplié par lui-même autant de fois qu’il y a de poulies mobiles dans le système."
});
