M507.tr(484, {
  title: "Spirale sur un cylindre",
  lede: "Une large pale est enroulée autour d’un tambour, comme le filet d’une vis. Quand le vent ou l’eau coule le long du tambour, il pousse la pale inclinée et le tambour tourne. L’arbre peut alors entraîner une machine.",
  alt: "Un tambour sur un arbre entre deux montants, avec une large pale en spirale enroulée autour. Des points bleus coulent le long du tambour, de gauche à droite.",
  parts: {
    blade: { name: "Pale en spirale", note: "Une pale mince enroulée autour du tambour, comme le filet d’une vis. Le courant pousse sur sa face inclinée." },
    drum: { name: "Tambour", note: "Porte la pale et tourne avec elle. Regarde la bande rouge pour le voir faire son tour." },
    shaft: { name: "Arbre", note: "Traverse le tambour et tourne dans les deux montants. Il emmène la rotation vers l’extérieur, jusqu’à une machine." }
  },
  controls: { turns: { label: "Pale", options: { "0.5": "Un demi-tour", "1": "Un tour", "2": "Deux tours" } } },
  readouts: { v: "Courant", r: "Tambour" },
  speed: { label: "Courant", unit: " sur 30" },
  how: [
    "L’eau coule le long du tambour, d’un bout à l’autre. Chaque morceau d’eau rencontre la pale inclinée et la pousse. Une poussée sur une pente est en partie une poussée de côté, donc la pale tourne et le tambour tourne avec elle.",
    "Regarde les points. Ils avancent en lignes droites et ne traversent jamais la pale. Quand le tambour tourne, la pale semble glisser avec l’eau, comme une vis qui tourne dans un écrou. En un tour du tambour, l’eau avance d’un tour de la pale.",
    "Essaie le réglage de la pale. Avec un demi-tour de pale, le tambour tourne lentement. Avec deux tours, les tours sont plus rapprochés, donc le tambour doit tourner plus vite pour suivre le même courant."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le socle, le courant et sa vitesse sont inventés. Ici le tambour tourne exactement au rythme du courant. Un vrai tambour glisse un peu et tourne un peu plus lentement, et il lui faut un courant plus fort pour entraîner une charge.",
  values: {},
  text: "Une spirale enroulée autour d’un cylindre pour convertir le mouvement du vent ou d’un courant d’eau en mouvement de rotation."
});
