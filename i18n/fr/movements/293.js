M507.tr(293, {
  title: "Échappement duplex",
  lede: "Ici, une seule roue fait deux travaux. Ses longues dents pointues s’appuient sur un petit rouleau du balancier et retiennent la roue. Ses courtes chevilles donnent une poussée au balancier, une fois à chaque aller-retour. On l’utilisait dans les montres.",
  alt: "Une roue à longues dents pointues sur son pourtour et une couronne de courtes chevilles dressées sur sa face. Au-dessus du sommet de la roue se trouve l’axe d’un balancier oscillant. Un petit rouleau à encoche est monté sur cet axe, là où la pointe d’une dent le touche, et un long bras mince part de l’axe vers le bas, jusqu’aux chevilles.",
  parts: {
    wheel: { name: "Roue d’échappement", note: "Le ressort moteur de la montre, non montré, cherche toujours à la faire tourner dans le sens des aiguilles d’une montre. Les longues dents la retiennent et les courtes chevilles de sa face poussent. Regarde le point rouge pour la voir avancer." },
    roller: { name: "Rouleau et palette", note: "Tous deux sont fixés sur l’axe du balancier. Le petit rouleau a une encoche qui laisse passer une dent. Le long bras, appelé palette, est ce que poussent les chevilles." },
    balance: { name: "Balancier", note: "Une roue qui oscille dans un sens, puis dans l’autre. Elle entraîne avec elle le rouleau et la palette." },
    spring: { name: "Ressort spiral", note: "Une lame enroulée, fixée au bâti par son bout extérieur et au balancier par son bout intérieur. Elle ramène toujours le balancier au milieu." }
  },
  controls: { spring: { label: "Ressort spiral", options: { s: "Souple", m: "Moyen", h: "Raide" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "La roue cherche toujours à tourner. La pointe d’une longue dent s’appuie sur le petit rouleau, donc la roue ne peut pas bouger. Le rouleau tourne d’avant en arrière avec le balancier et la dent glisse simplement dessus.",
    "Le rouleau a une encoche. Quand le balancier oscille dans le sens inverse des aiguilles d’une montre, l’encoche arrive, et la dent s’y glisse et est emportée. La roue est libre et saute en avant. Aussitôt, une cheville de la roue rattrape la palette et la pousse. Cette poussée entretient l’oscillation du balancier. Puis la longue dent suivante se pose sur le rouleau et la roue s’arrête de nouveau.",
    "À l’oscillation de retour, l’encoche rencontre la dent dans l’autre sens. La dent s’y enfonce un peu et est repoussée dehors, donc la roue n’avance pas. Cela fait un pas tous les deux battements. Le ressort spiral donne le rythme. Essaie Souple, puis Raide, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown, qui ne montre que le haut de la roue. Le reste de la roue, le balancier avec son ressort spiral, la plaque du fond et les dimensions sont inventés. La palette est droite ici et courbe dans le dessin. L’encoche a été tournée à l’endroit du rouleau où elle doit être pour que la roue fonctionne. Le ressort moteur est omis et sa poussée sur la roue est supposée constante. La dent glisse sur le rouleau sans frotter, et seuls le balancier et la roue sont un peu ralentis.",
  values: { " a min": " par minute" },
  text: "Échappement duplex, pour montres, ainsi nommé parce qu’il participe des caractères de la roue droite et de la roue de champ. L’axe du balancier porte la palette B, qui reçoit à chaque oscillation une impulsion des dents de champ. Dans l’axe A de la roue du balancier est taillée une encoche dans laquelle tombent successivement les dents du pourtour de la roue après que chacune des dents de champ a passé la palette d’impulsion B."
});
