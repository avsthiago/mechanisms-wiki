M507.tr(96, {
  title: "Came en cœur",
  lede: "Une plaque en forme de cœur tourne à vitesse constante. Un galet posé sur son bord pousse une barre vers l’extérieur, puis la laisse revenir. La barre avance à la même vitesse dans chaque sens.",
  alt: "Une plaque plate en forme de cœur sur un arbre, avec sa pointe à gauche et un creux à droite. Des cercles et des lignes pointillées pâles couvrent la plaque. Une petite roue au bout d’une barre droite repose dans le creux. La barre va vers la droite à travers deux guides, et un ressort la tire en arrière.",
  parts: {
    cam: { name: "Came en cœur", note: "Une plaque plate en forme de cœur, qui tourne sur son centre. Son bord est la seule chose que touche le galet." },
    roller: { name: "Galet", note: "Une petite roue au bout de la barre. Elle roule sur le bord de la came. Regarde-la : elle va et revient une fois à chaque tour." },
    bar: { name: "Barre", note: "Elle glisse en ligne droite dans ses guides. Elle va et vient pendant que le galet suit la came." },
    spring: { name: "Ressort", note: "Il tire la barre en arrière, pour que le galet reste toujours sur le bord de la came." }
  },
  controls: { size: { label: "Taille du cœur", options: { "40": "Petit", "68": "Moyen", "90": "Grand" } } },
  readouts: { pos: "Position de la barre", vel: "Vitesse de la barre" },
  how: [
    "Regarde le galet. Il part du creux à droite, là où le bord est le plus près du centre. Pendant que la came tourne, le bord s’éloigne de façon droite et régulière, donc le galet est poussé vers l’extérieur. Un demi-tour plus tard, la pointe du cœur arrive au galet, et la barre est aussi loin qu’elle peut aller.",
    "Ensuite le bord revient vers l’intérieur tout aussi régulièrement, et le ressort ramène la barre. L’aller et le retour prennent chacun un demi-tour, donc la barre avance à la même vitesse tout du long. Elle ne fait que changer de sens à chaque bout. La vitesse affichée reste la même, et seul son signe change.",
    "Les lignes pâles montrent comment Brown trace la courbe. La poussée est coupée en parts égales, avec un cercle pour chacune. Un demi-tour est coupé en autant de parts égales, avec une ligne pour chacune. La courbe passe par les croisements. Essaie Petit, Moyen et Grand. Un cœur plus grand donne une poussée plus longue, donc la barre va plus vite à la même vitesse de rotation."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le galet, la barre, les guides, la plaque arrière et l’arbre sont inventés. Brown ne dit pas ce qui garde le galet contre la came, donc un ressort a été ajouté. Le bord de la came a la forme qui fait que le centre du galet avance exactement en ligne droite à vitesse constante. Les lignes pâles tournent avec la came. Le choix de la taille du cœur a été ajouté pour montrer comment la poussée change.",
  text: "Une came en cœur. Un mouvement de translation uniforme est communiqué à la barre horizontale par la rotation de la came en forme de cœur. Les lignes pointillées montrent la manière de tracer la courbe de la came. La longueur de la course est divisée en un nombre quelconque de parties ; et, à partir du centre, on décrit une série de cercles concentriques passant par ces points. Le cercle extérieur est alors divisé en un nombre double de ces divisions, et l’on tire des lignes jusqu’au centre. La courbe est alors tracée par les intersections des cercles concentriques et des lignes rayonnantes."
});
