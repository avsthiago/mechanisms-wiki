M507.tr(116, {
  title: "Crémaillère double à la place d’une manivelle",
  lede: "Un cadre glisse d’avant en arrière en ligne droite, comme un tiroir. Deux barres dentées sur le cadre font tourner un arbre, et l’arbre tourne toujours dans le même sens. Il change une poussée et une traction droites en rotation régulière, le travail d’une manivelle.",
  alt: "Un cadre rectangulaire repose sur un banc. Une barre dentée longe son bord avant, sous un arbre, et une autre barre dentée longe son bord arrière, au-dessus de l’arbre. Deux engrenages sur l’arbre s’engrènent avec les barres. À l’extérieur de chaque engrenage, une roue à dents inclinées est fixée à l’arbre, et un doigt sur l’engrenage repose sur elle.",
  parts: {
    frame: { name: "Cadre coulissant et crémaillères", note: "Un cadre avec une barre dentée sur chaque long côté, appelée crémaillère. Une barre est sous l’arbre et l’autre au-dessus, et elles sont côte à côte en profondeur. Regarde le bloc rouge sur le cadre." },
    pinion: { name: "Engrenages fous", note: "Deux engrenages qui sont libres sur l’arbre, un pour chaque crémaillère. Ils tournent dans un sens quand le cadre va à droite et dans l’autre sens quand il va à gauche." },
    pawl: { name: "Cliquets", note: "Un cliquet est un doigt sur un engrenage qui repose sur les dents inclinées de la roue à rochet à côté de lui. Il pousse dans un sens et glisse dans l’autre. Celui qui devient rouge est en train de pousser." },
    shaft: { name: "Arbre et roues à rochet", note: "L’arbre a une roue à rochet fixée à lui à chaque bout de la paire. Chacune a des dents inclinées. La marque rouge au bout de l’arbre tourne toujours dans le même sens." }
  },
  controls: { stroke: { label: "Longueur de la course", presets: { "50": "Courte", "100": "Moyenne", "160": "Longue" } } },
  speed: { label: "Courses", unit: " par minute" },
  readouts: { x: "Cadre", t: "Arbre" },
  viewLabels: { "3d": "3D", front: "Face", top: "Dessus" },
  values: { " turns": " tours" },
  how: [
    "Le cadre glisse vers la gauche et vers la droite. Ses deux barres dentées font tourner deux engrenages sur l’arbre. Comme une barre est sous l’arbre et l’autre au-dessus, les engrenages tournent toujours en sens opposés. Chaque engrenage a un doigt appelé cliquet qui repose sur une roue à rochet, une roue à dents inclinées. La roue à rochet est fixée à l’arbre.",
    "Quand le cadre va à droite, l’engrenage avant tourne dans un sens. Son cliquet attrape une dent et pousse l’arbre. L’engrenage arrière tourne dans l’autre sens, donc son cliquet glisse sur les dents et fait un clic. Quand le cadre va à gauche, les rôles s’échangent. L’engrenage arrière pousse maintenant l’arbre dans le même sens qu’avant. Ainsi l’arbre ne revient jamais en arrière.",
    "Regarde le cliquet qui devient rouge. Après chaque changement de sens, il y a une courte attente avant que l’autre cliquet attrape une dent. Essaie la course Courte, puis la Longue, et compare de combien la marque rouge de l’arbre tourne à chaque course."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre le cadre ovale avec une tige à chaque bout. Le banc, la plaque arrière, le bloc rouge, les cadrans aux bouts de l’arbre, les dimensions et le nombre de dents sont inventés. Les engrenages sont placés de part et d’autre de l’arbre pour tourner en sens opposés, ce qui permet aux deux roues à rochet de faire tourner l’arbre dans le même sens. Un vrai arbre continuerait un peu sur sa lancée entre les poussées. Ici il s’arrête tout de suite.",
  text: "Un substitut de la manivelle. Le mouvement rectiligne alternatif du cadre qui porte la crémaillère double produit un mouvement rotatif uniforme de l’arbre du pignon. Un pignon séparé est employé pour chaque crémaillère, les deux crémaillères étant dans des plans différents. Les deux pignons sont fous sur l’arbre. Une roue à rochet est calée sur l’arbre à l’extérieur de chaque pignon, et un cliquet fixé au pignon s’y engage, l’une des roues à rochet ayant ses dents orientées dans un sens et l’autre dans le sens opposé. Quand les crémaillères vont dans un sens, un pignon fait tourner l’arbre au moyen de son cliquet et de son rochet ; et quand les crémaillères vont en sens opposé, l’autre pignon agit de la même façon, un pignon tournant toujours librement sur l’arbre."
});
