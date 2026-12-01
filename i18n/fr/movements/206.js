M507.tr(206, {
  title: "Levier à deux cliquets",
  lede: "Un levier oscille d’avant en arrière au-dessus d’une roue dentée. Il porte deux cliquets, de petits arrêts qui se logent entre les dents. Un cliquet pousse la roue à la montée et l’autre à la descente, donc la roue tourne à chaque balancement.",
  alt: "Une grande roue à fines dents de scie. Une plaque courbe pend d’un pivot au-dessus d’elle et oscille. Deux petits arrêts pendent aux bouts de la plaque et reposent sur les dents. Une manivelle et une bielle au-dessus font osciller la plaque.",
  parts: {
    crank: { name: "Manivelle et bielle", note: "Une petite manivelle et une bielle qui font osciller le levier. Elles remplacent ce qui pousse le levier dans une vraie machine." },
    lever: { name: "Bras oscillant", note: "Une barre avec une plaque courbe à son bout. Elle oscille autour de la cheville du haut et porte les deux cliquets." },
    pawls: { name: "Deux cliquets", note: "Deux petits arrêts pendus aux bouts de la plaque. Regarde-les : l’un pousse une dent pendant que l’autre glisse sur les dents, puis ils échangent leurs rôles." },
    wheel: { name: "Roue à rochet", note: "La roue qu’on fait tourner. Chaque dent a une longue pente et une courte face raide. La marque rouge montre de combien elle a tourné." }
  },
  controls: { swing: { label: "Balancement du levier", options: { "3": "Petit", "4": "Moyen", "6": "Grand" } } },
  speed: { label: "Vitesse de la manivelle", unit: " tr/min" },
  readouts: { turns: "Roue", lever: "Levier" },
  how: [
    "Une manivelle en haut fait osciller le levier d’avant en arrière. Le levier oscille autour de la cheville au-dessus de la roue, et la plaque courbe qu’il porte oscille aussi. Un cliquet pend à chaque bout de la plaque, sa pointe posée sur les dents.",
    "Quand le levier oscille dans un sens, un cliquet pousse contre la face raide d’une dent et fait tourner la roue. L’autre cliquet monte la longue pente des dents et tombe dans le creux suivant. Quand le levier revient, les deux échangent leurs tâches. La roue est donc entraînée à la montée et à la descente.",
    "Essaie les trois balancements du levier. Avec un petit balancement, chaque cliquet atteint à peine la dent suivante, donc la roue avance doucement. Avec un grand, elle saute plusieurs dents à chaque balancement. Regarde quel cliquet pousse chaque fois."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine les cliquets comme des dents aux bouts de la plaque courbe et ne montre qu’un morceau du levier. Ici chaque cliquet est un court bras articulé sur la plaque, pour pouvoir se lever par-dessus les dents. La manivelle, la bielle, la plaque de fond, la base, les chevilles, le nombre de dents et les tailles sont inventés.",
  values: { " turns": " tours" },
  text: "Un mouvement circulaire continu de la roue à rochet, produit par la vibration du levier qui porte deux cliquets, dont l’un engage les dents du rochet à la montée et l’autre à la descente."
});
