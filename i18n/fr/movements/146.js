M507.tr(146, {
  title: "Bouton de manivelle dans une fourche à rainure",
  lede: "Un disque tourne régulièrement et une cheville sur son dos suit une rainure taillée dans une fourche derrière lui. La fourche ne peut que glisser de haut en bas, donc elle monte et descend une fois par tour. Si la rainure a la bonne forme, la fourche se déplace à vitesse constante presque sur toute la montée et toute la descente.",
  alt: "Un disque rond avec une cheville rouge près de son bord du haut et un moyeu au milieu. Derrière lui se trouve une fourche en forme de fer à cheval renversé, plus large que le disque. Une tige monte du haut de la fourche et une autre pend sous le disque.",
  parts: {
    disc: { name: "Disque de manivelle", note: "Un disque sur un arbre qui sort vers toi. Il tourne à vitesse constante et emporte la cheville." },
    pin: { name: "Bouton de manivelle", note: "La cheville rouge traverse le disque et dépasse à l’arrière dans la rainure. Regarde-la parcourir la rainure." },
    yoke: { name: "Fourche à rainure", note: "Une plaque en forme de fer à cheval renversé, avec une rainure taillée dans sa face derrière le disque. La cheville pousse sur les côtés de la rainure." },
    rod: { name: "Tige de la fourche", note: "Fixée à la fourche au-dessus et en dessous. Elle glisse dans un guide en haut et dans un trou du socle, donc la fourche ne peut aller que tout droit de haut en bas." }
  },
  controls: { g: { label: "Rainure", options: { straight: "Droite", shaped: "Façonnée" } } },
  readouts: { v: "Vitesse de la fourche", y: "Hauteur de la fourche" },
  how: [
    "Le disque tourne à vitesse constante et la cheville rouge décrit un cercle. Derrière le disque, la cheville est dans une rainure de la fourche. La fourche ne peut que glisser de haut en bas, donc la cheville l’emporte avec elle de haut en bas.",
    "Avec une rainure droite, la cheville glisse d’un côté à l’autre le long d’elle. La fourche est la plus rapide quand la cheville passe à la hauteur du milieu du disque. Elle ralentit jusqu’à s’arrêter en haut et en bas. La rainure façonnée est une boucle fermée, presque plate en haut et en bas et arrondie à chaque bout. La cheville suit le haut de la boucle dans un sens et revient par le bas. La courbe égalise la vitesse, donc la fourche ne ralentit que près des bouts de sa course. Sa course est pourtant plus courte.",
    "Regarde la mesure de la vitesse pendant que le disque tourne. Essaie Droite, puis Façonnée, et compare combien de temps la vitesse reste la même."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dessine la rainure en pointillés, cachée derrière le disque, et n’en donne pas la forme exacte. Ici la boucle a été calculée pour que la fourche se déplace à vitesse constante sauf près des bouts de sa course. L’îlot de fourche à l’intérieur de la boucle est tenu par le bas de la rainure. La fourche est juste derrière le milieu du disque, donc l’arbre ne peut pas la traverser vers l’arrière. Ici il sort plutôt par l’avant du disque, dans un palier sur un bras. Ce bras, son montant, le guide du haut, la plaque du fond et le socle ont été inventés, comme toutes les dimensions.",
  text: "Le mouvement rotatif continu du disque produit un mouvement rectiligne alternatif de la barre-fourche, au moyen du bouton ou de la manivelle du disque travaillant dans la rainure de la fourche. La rainure peut être façonnée de manière à obtenir un mouvement rectiligne alternatif uniforme."
});
