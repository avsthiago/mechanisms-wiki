M507.tr(92, {
  title: "Manivelle et bielle",
  lede: "Un lourd volant tourne, et un bouton sur sa face décrit un cercle. Une barre relie le bouton à un bloc qui ne peut glisser qu’en ligne droite. Ainsi, le tour du volant devient un va-et-vient. Les machines à vapeur fonctionnent de cette façon.",
  alt: "Un grand volant à rayons sur un arbre à gauche, avec un bouton sur sa face près du bord. Une barre plate va du bouton à un bloc à droite. Le bloc glisse entre deux barres fixes.",
  parts: {
    wheel: { name: "Volant et manivelle", note: "Un lourd volant sur un arbre. Un bras court, la manivelle, est fixé sur sa face. Le poids du volant le fait tourner régulièrement." },
    pin: { name: "Bouton de manivelle", note: "Le bouton au bout de la manivelle. Il décrit un cercle. Regarde-le." },
    rod: { name: "Bielle", note: "Une barre plate du bouton de manivelle au bloc coulissant. Un bout décrit un cercle, l’autre fait des allers et retours, donc la barre oscille d’un côté à l’autre." },
    block: { name: "Crosse", note: "Le bloc qui glisse entre deux barres fixes. Il ne peut bouger qu’en ligne droite." }
  },
  controls: { l: { label: "Longueur de la bielle", options: { "160": "Courte", "200": "Comme sur le dessin", "320": "Longue" } } },
  readouts: { x: "Crosse", v: "Vitesse", a: "Inclinaison de la bielle" },
  how: [
    "Le bouton de manivelle décrit un cercle. La bielle pousse et tire le bloc, et les barres ne le laissent aller qu’en ligne droite. Un tour du volant fait un aller et un retour.",
    "Le bloc n’avance pas à un rythme régulier. Il s’arrête un instant à chaque bout de sa course. Comme la bielle est inclinée, le bloc va plus vite dans la moitié de sa course éloignée du volant que dans la moitié proche.",
    "Essaie Courte, puis Longue. Une bielle plus longue s’incline moins, donc les deux moitiés de la course se ressemblent davantage. Regarde l’inclinaison et la vitesse diminuer ou augmenter."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. L’arbre, le palier, le socle, les montants sous les barres de guidage, les capuchons du bouton et toutes les dimensions sont inventés. Les barres de guidage de Brown sortent du bord du dessin. Les bielles plus courte et plus longue ont été ajoutées pour comparer.",
  text: "Mouvement de manivelle ordinaire."
});
