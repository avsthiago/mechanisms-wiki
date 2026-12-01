M507.tr(304, {
  title: "Échappement à chevilles",
  lede: "Cette roue d’échappement a un cercle de petites chevilles sur sa face, au lieu de dents. Deux palettes, sur une paire de bras oscillants, laissent passer les chevilles une à une. Si une cheville est abîmée, on peut en mettre une neuve. Une dent cassée gâcherait toute une roue dentée.",
  alt: "Une grande roue à cinq rayons, avec un cercle de petites chevilles qui sortent de sa jante. Les chevilles de gauche sont à demi rondes et celles de droite sont de minces lamelles. Au-dessus du bord droit de la roue, il y a un moyeu rond sur une cheville. Deux bras plats pendent du moyeu, côte à côte, jusqu’au bord de la roue. Chaque bras a un petit bloc derrière son bout du bas, et les chevilles de la roue passent entre les deux bras. Un pendule pend au moyeu.",
  parts: {
    wheel: { name: "Roue à chevilles", note: "Un poids, qu’on ne voit pas, essaie sans cesse de la faire tourner dans le sens des aiguilles d’une montre. Ses chevilles ont deux formes. La moitié sont à demi rondes et la moitié sont de minces lamelles. Regarde la cheville rouge descendre entre les bras." },
    arms: { name: "Bras à palettes", note: "Deux bras fixés à un même moyeu qui oscille sur la cheville du haut. Un petit bloc derrière le bout de chaque bras est une palette. Le bras de droite porte la palette du haut et celui de gauche la palette du bas." },
    pend: { name: "Pendule", note: "Fixé aux bras à palettes, il oscille avec eux. Sa longueur règle la vitesse à laquelle ils basculent." }
  },
  controls: { len: { label: "Longueur du pendule", presets: { "220": "Court", "280": "Moyen", "340": "Long" } } },
  readouts: { beat: "Battements", swing: "Oscillation" },
  how: [
    "La roue essaie toujours de tourner, donc les chevilles de droite descendent. Une cheville arrive sur la face du haut de la palette supérieure et s’y repose. La roue ne peut pas bouger.",
    "Les palettes oscillent avec le pendule. La face du haut de chacune fait partie d’un cercle tracé autour de la cheville du haut. Ainsi, la palette peut glisser sous une cheville au repos sans repousser la roue ni la laisser avancer. Quand le bout de la face sort de dessous la cheville, la cheville descend le long du bout en pente et pousse la palette de côté. Cette poussée entretient l’oscillation du pendule. La roue avance un peu, jusqu’à ce qu’une autre cheville tombe sur la palette inférieure. Au retour de l’oscillation, la même chose se passe là.",
    "Le pendule donne le rythme. Un long pendule oscille plus lentement, donc les battements sont plus espacés et la roue tourne plus lentement. Essaie Court, puis Long, et compte les battements."
  ],
  note: "Ce modèle est reconstruit d’après le dessin et la description de Brown. Brown dit seulement que les chevilles ont deux formes et que la forme de droite est la meilleure. Ici, le côté rond de chaque cheville passe en tête. Les chevilles de gauche de son dessin sont à demi rondes, et celles de droite sont de minces lamelles, qui laissent plus de place aux palettes. La forme exacte des palettes, le pendule, la plaque du fond et les dimensions sont inventés. Les palettes sont de petits blocs derrière les bras, de sorte que les bras eux-mêmes passent devant les chevilles. Le pendule pend devant pour qu’on puisse le voir. Le poids qui fait tourner la roue est omis et sa traction est supposée régulière. Les chevilles glissent sur les palettes sans frotter, et seuls le pendule et la roue sont un peu ralentis.",
  values: { " a min": " par min" },
  text: "Échappement à chevilles, ressemblant un peu à l’échappement à goujons montré au 292. Les chevilles A, B de la roue d’échappement sont de deux formes différentes, mais la forme de celles du côté droit est la meilleure. Un avantage de ce genre d’échappement est que, si l’une des chevilles est abîmée, on peut la remplacer facilement, alors que, si une dent est abîmée, toute la roue est perdue."
});
