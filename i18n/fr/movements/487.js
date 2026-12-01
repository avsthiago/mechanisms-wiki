M507.tr(487, {
  title: "Roue à aubes",
  lede: "Une grande roue sur le côté d’un bateau, avec des planches plates sur son pourtour. En tournant, les planches les plus basses poussent l’eau vers l’arrière. L’eau repousse les planches, et cela fait avancer le bateau.",
  alt: "Une roue à rayons avec deux jantes et huit planches plates sur l’extérieur, vue de face. Les planches les plus basses plongent dans l’eau. Des points bleus montrent l’eau poussée vers la gauche.",
  parts: {
    buckets: { name: "Planches", note: "Des planches plates, appelées aubes, fixées au bout des rayons. Celles qui sont dans l’eau font la poussée." },
    wheel: { name: "Roue", note: "Moyeu, rayons et deux jantes. Elle est entraînée par la machine. Regarde la marque rouge sur la jante." },
    shaft: { name: "Arbre", note: "Sort du flanc du bateau et porte la roue." }
  },
  controls: { boat: { label: "Bateau", options: { free: "Libre de bouger", tied: "Amarré" } } },
  readouts: { v: "Bateau", u: "Planches" },
  how: [
    "Sur cette image, la roue tourne dans le sens des aiguilles d’une montre. Seules les planches du bas sont dans l’eau, et elles vont vers la gauche, vers l’arrière du bateau. Regarde les points : les planches repoussent l’eau vers l’arrière.",
    "Pousser l’eau dans un sens pousse la roue dans l’autre, comme quand on se pousse contre un mur. Alors le bateau avance, vers la droite. L’eau devant la roue semble filer, parce que le bateau se déplace à travers elle.",
    "Essaie d’amarrer le bateau. Maintenant il ne peut plus bouger, donc les planches frappent l’eau immobile à pleine vitesse et la rejettent fort. Libère-le de nouveau. Le bateau accélère jusqu’à ce que la poussée des planches égale la résistance de l’eau sur la coque."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’eau, le flanc du bateau et la profondeur de la roue sont inventés. La vitesse du bateau vient d’une règle simple : la poussée grandit avec l’écart entre la vitesse des planches et celle du bateau.",
  values: {},
  text: "Roue à aubes ordinaire pour propulser les navires ; la rotation de la roue fait presser les aubes vers l’arrière contre l’eau et produit ainsi le mouvement vers l’avant du navire."
});
