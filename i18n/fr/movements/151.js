M507.tr(151, {
  title: "Vis sans fin et vis à filets droit et gauche",
  lede: "Une petite vis sur l’arbre du haut, appelée vis sans fin, fait tourner une roue dentée, appelée roue à vis sans fin. La roue est fixée sur un long arbre dont le filet est enroulé dans un sens sur la moitié gauche et dans l’autre sens sur la moitié droite. Deux blocs glissent sur les filets, l’un vers l’autre ou l’un loin de l’autre, lentement et avec une grande force.",
  alt: "Un long arbre horizontal avec un filet de vis près de chaque bout et une roue dentée haute et mince au milieu. Au-dessus de la roue, une courte vis sur un arbre qui pointe vers toi se termine par un disque rond de manivelle. Un bloc est posé sur chaque filet.",
  parts: {
    worm: { name: "Vis sans fin", note: "Une courte vis sur l’arbre du haut, qui entraîne la roue. Son bout rond est tourné vers toi, avec une bande rouge pour compter ses tours." },
    wheel: { name: "Roue à vis sans fin", note: "Elle est au milieu du long arbre et la vis sans fin la fait tourner. Regarde la dent rouge avancer tout doucement." },
    screw: { name: "Arbre mené", note: "Le filet de la moitié gauche est enroulé dans un sens. Le filet de la moitié droite est enroulé dans l’autre sens. Les bandes rouges montrent qu’il tourne." },
    nuts: { name: "Écrous", note: "Deux blocs violets, un sur chaque filet. Ils ne peuvent pas tourner, donc les filets les poussent le long de l’arbre. Regarde comment ils bougent." }
  },
  controls: { dir: { label: "Tourne la vis sans fin pour que les écrous aillent", options: { in: "Ensemble", out: "Écartés" } } },
  readouts: { turns: "Vis sans fin", gap: "Écart" },
  speed: { label: "Vitesse de la vis sans fin", unit: " tr/min" },
  how: [
    "Tourne le bout à manivelle de la vis du haut, la vis sans fin. Son filet pousse les dents de la roue, une dent à chaque tour. La roue tourne donc bien plus lentement que la vis sans fin.",
    "La roue est fixée à un long arbre, donc l’arbre tourne avec elle. La moitié gauche de l’arbre a un filet enroulé dans un sens. La moitié droite a un filet enroulé dans l’autre sens. Chaque bloc, appelé écrou, ne peut pas tourner. Le filet le pousse le long de l’arbre. Les deux filets poussent en sens contraires, donc les écrous se rapprochent ou s’éloignent.",
    "La vis sans fin est rapide et les écrous sont lents, donc les écrous avancent très peu à chaque tour de la vis sans fin. Essaie Ensemble, puis Écartés, et regarde l’écart entre les écrous."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le socle, les montants aux bouts du long arbre, la plaque qui tient la vis sans fin, le rail qui empêche les écrous de tourner, le disque de manivelle et les dimensions ont été inventés. La roue a des dents droites et simples, comme sur le dessin. Les écrous s’arrêtent quand ils arrivent au bout des filets. Dans une vraie machine, la vis sans fin se bloquerait là.",
  values: { " turns": " tours" },
  text: "Mouvement circulaire continu transformé en mouvement rectiligne continu, mais beaucoup plus lent. La vis sans fin de l’arbre du haut, agissant sur la roue dentée de l’arbre fileté, fait que les vis à filets droit et gauche déplacent les écrous qui sont dessus, les rapprochant ou les écartant, selon le sens de la rotation."
});
