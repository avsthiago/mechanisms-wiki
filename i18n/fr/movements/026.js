M507.tr(26, {
  title: "Roue de champ",
  lede: "Une roue de champ a ses dents dressées sur sa face plate, comme les pointes d’une couronne. Un engrenage ordinaire sur un arbre vertical engrène avec elles. Ensemble, ils font tourner le mouvement autour d’un angle, d’un arbre vertical à un arbre horizontal.",
  alt: "Une grande roue se tient sur la tranche sur un arbre horizontal, avec un anneau de dents dressées sur sa face. Un petit engrenage sur un arbre vertical est couché au-dessus de son bord supérieur, ses dents entre les dents de la roue de champ.",
  parts: {
    pinion: { name: "Roue motrice", note: "Un engrenage ordinaire, appelé engrenage droit, sur un arbre vertical. C’est lui qui entraîne. La bande foncée montre qu’il tourne." },
    crown: { name: "Roue de champ", note: "Une roue dont les dents sont dressées sur sa face plate. Regarde la dent rouge pour compter ses tours." },
    shaft: { name: "Arbre mené", note: "Fixé à l’arrière de la roue de champ. Il tourne avec la roue, à angle droit avec l’arbre vertical." }
  },
  controls: { n: { label: "Taille de la roue motrice", options: { "8": "Petite", "12": "Moyenne", "24": "Grande" } } },
  readouts: { p: "Roue motrice", c: "Roue de champ" },
  how: [
    "Regarde la grande roue de côté. Ses dents ne sortent pas du bord, comme sur la plupart des engrenages. Elles sont dressées sur sa face plate, tout autour. C’est pourquoi on l’appelle roue de champ.",
    "Le petit engrenage est couché sur le dessus. Ses dents s’enfoncent entre les dents de la roue de champ, près du haut de la roue. Chaque dent pousse une dent de la roue de champ de côté, donc la roue de champ avance d’une dent. Moins le petit engrenage a de dents, plus il doit faire de tours pour un tour de la roue de champ.",
    "Brown prévient que les dents de la roue de champ doivent être minces. Elles ne tiennent que par leur pied, donc une forte poussée peut les plier ou les casser. C’est pourquoi cet engrenage ne sert que pour les travaux légers. Essaie le petit, le moyen et le grand engrenage. Les trois vont avec la même roue de champ, et le grand la fait tourner le plus vite."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Les tailles, le nombre de dents et le support qui tient les arbres sont inventés. Brown ne dit pas quelle roue entraîne ; ici, c’est l’engrenage moteur. Le choix de trois tailles d’engrenage a été ajouté pour montrer qu’une même roue de champ va avec tous.",
  text: "La roue à droite est appelée « roue de champ » ; celle qui engrène avec elle est un engrenage droit. Ces roues ne sont guère utilisées, et ne conviennent qu’aux travaux légers, car les dents de la roue de champ doivent nécessairement être minces."
});
