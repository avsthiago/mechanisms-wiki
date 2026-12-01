M507.tr(94, {
  title: "Manivelle variable",
  lede: "Deux plateaux tournent ensemble sur un même arbre, et un boulon traverse les deux. Un plateau a des fentes qui partent du milieu. L’autre a une rainure en spirale. Tourne un plateau un peu par rapport à l’autre et le boulon glisse vers l’intérieur ou l’extérieur, donc la manivelle devient plus longue ou plus courte tout en continuant de tourner.",
  alt: "Deux plateaux ronds sur un même arbre, vus de face. Le plateau avant a six bras avec une fente dans chacun. Entre les bras, on voit un plateau derrière avec une rainure en spirale sombre. Un boulon rouge passe dans une fente et dans la rainure, et une barre le relie à un coulisseau sur un guide droit.",
  parts: {
    slots: { name: "Plateau à fentes", note: "Le plateau avant. Chacun de ses six bras a une fente qui part du milieu. Il est fixé à l’arbre. La petite languette bleue sur son bord montre comment il tourne." },
    spiral: { name: "Plateau à spirale", note: "Le plateau arrière, avec une rainure en spirale percée de part en part. La languette sombre sur son bord montre de combien il a tourné par rapport au plateau avant." },
    bolt: { name: "Boulon", note: "Il passe en même temps dans une fente et dans la rainure. Regarde-le avancer le long de sa fente pendant que la rainure défile." },
    link: { name: "Barre et coulisseau", note: "La barre relie le boulon à un coulisseau sur un guide droit. Le coulisseau montre de combien la manivelle pousse." }
  },
  controls: { m: { label: "Plateau à spirale", options: { auto: "Tourne lentement", short: "Bloqué, manivelle courte", mid: "Bloqué, au milieu", long: "Bloqué, manivelle longue" } } },
  readouts: { r: "Rayon de la manivelle", k: "Course" },
  how: [
    "Le boulon passe dans une fente du plateau avant et dans la rainure du plateau arrière. La fente est une ligne droite qui part du milieu. La rainure est une spirale qui s’élargit vers l’extérieur. Le boulon ne peut se trouver qu’à l’endroit où les deux se croisent.",
    "Ici, le plateau arrière tourne lentement par rapport au plateau avant. Regarde la languette sombre passer devant la languette bleue. Le point de croisement avance le long de la fente, et le boulon le suit. Le boulon est le bouton de manivelle, donc sa distance au milieu est la longueur de la manivelle. Le coulisseau parcourt deux fois cette distance à chaque tour.",
    "Quand les deux plateaux sont bloqués ensemble, la manivelle a une longueur fixe. Essaie Bloqué, manivelle courte, puis Bloqué, manivelle longue, et compare la course du coulisseau."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que les plateaux et le boulon. L’arbre, le support, la barre et le coulisseau sont inventés pour montrer ce que fait la manivelle. La spirale fait ici un seul tour, alors que le dessin en montre plus, pour que le boulon rencontre toujours la rainure à un seul endroit. Le lent tour du plateau à spirale est ajouté pour montrer le réglage. La façon dont les deux plateaux sont maintenus l’un contre l’autre n’est pas montrée.",
  text: "Manivelle variable, deux plateaux circulaires tournant sur le même centre. Dans l’un, une rainure en spirale est taillée ; dans l’autre, une série de fentes partant du centre. Quand on fait tourner l’un de ces plateaux autour de son centre, le boulon représenté près du bas de la figure, qui passe dans la rainure en spirale et dans les fentes radiales, est obligé de se déplacer vers le centre des plateaux ou de s’en éloigner."
});
