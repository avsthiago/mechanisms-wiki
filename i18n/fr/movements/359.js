M507.tr(359, {
  title: "Foret à pompe",
  lede: "Un lourd disque tourne sur un bâton, et le bâton porte un foret. Appuie sur une barre et les cordes se déroulent, ce qui fait tourner le bâton. Le disque continue de tourner et réenroule les cordes dans l’autre sens, ce qui soulève la barre.",
  alt: "Un axe droit avec un foret à son bout bas et un lourd disque rond près du bas. Une barre transversale glisse sur l’axe. Deux cordes vont des bouts de la barre jusqu’au haut de l’axe et s’enroulent autour.",
  parts: {
    bar: { name: "Barre transversale", note: "Une barre percée d’un trou, libre sur l’axe. Tu l’enfonces à la main. Les cordes sont attachées à ses deux bouts." },
    cords: { name: "Cordes", note: "Deux cordes des bouts de la barre jusqu’au haut de l’axe. Elles s’enroulent autour de l’axe, dans un sens puis dans l’autre." },
    spindle: { name: "Axe et foret", note: "Le bâton qui tourne. Le foret est fixé à son bout bas." },
    disc: { name: "Lourd disque", note: "Fixé à l’axe. Une fois qu’il tourne, il est difficile à arrêter, donc il garde l’axe en rotation. Regarde la bande rouge dessus." }
  },
  controls: { m: { label: "Poids du disque", options: { 150: "Léger", 400: "Moyen", 900: "Lourd" } } },
  speed: { label: "Poussée sur la barre" },
  readouts: { w: "Axe", y: "Barre", t: "Corde enroulée" },
  values: { " turns": " tours" },
  how: [
    "Regarde les cordes. Elles sont enroulées autour du haut de l’axe et attachées aux bouts de la barre. Quand la barre descend, les cordes se tirent et se déroulent. Tirer une corde la fait se dérouler et fait tourner l’axe.",
    "La barre arrive en bas, mais le lourd disque tourne encore. Il réenroule les cordes, cette fois dans l’autre sens. Cela soulève la barre. Tu appuies alors de nouveau, et l’axe tourne dans un sens, puis dans l’autre, sans s’arrêter.",
    "Essaie le disque léger, puis le lourd. Un disque lourd continue plus longtemps et donne une rotation plus régulière. Augmente ou diminue la poussée et regarde à quelle vitesse tourne l’axe."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La main n’est pas dessinée : le modèle enfonce la barre pour toi pendant qu’elle descend. Les longueurs, le poids du disque et la quantité de frottement sont inventés. Une butée ne laisse monter la barre que jusqu’à un certain point.",
  text: "Appareil de forage primitif. Une fois mis en mouvement, il est entretenu à la main, en appuyant et en relâchant alternativement la barre transversale à laquelle sont attachées les cordes, ce qui fait s’enrouler les cordes sur l’axe alternativement en sens opposés, tandis que le lourd disque ou volant donne une quantité de mouvement régulière à l’axe du foret dans sa rotation."
});
