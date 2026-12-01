M507.tr(239, {
  title: "Arrêts pour un engrenage droit",
  lede: "Deux barres oscillantes reposent dans les dents d’une roue dentée. Chacune laisse la roue tourner dans un sens et l’empêche de revenir en arrière. Ce sont deux façons de construire le même genre de cran.",
  alt: "Une roue dentée à dents carrées tourne sur un arbre dans une plaque droite. Un bras courbe articulé à gauche et une barre droite articulée à droite passent tous deux au-dessus de la roue, et chacun a un nez pointu qui tombe dans un creux entre les dents.",
  parts: {
    wheel: { name: "Roue dentée", note: "Une roue dentée ordinaire à dents carrées. La bande sombre montre de combien elle a tourné." },
    pull: { name: "Bras courbe", note: "Articulé à gauche. Son nez s’accroche dans un creux et est tiré quand la roue essaie de reculer. Il devient rouge tant qu’il retient." },
    push: { name: "Barre droite", note: "Articulée à droite. Son nez est repoussé vers l’articulation quand la roue essaie de reculer. Elle devient rouge tant qu’elle retient." }
  },
  controls: { use: { label: "Arrêts posés sur la roue", options: { both: "Les deux", pull: "Bras courbe", push: "Barre droite" } } },
  readouts: { hand: "La main essaie", gear: "La roue tourne" },
  how: [
    "La roue est tournée dans le sens inverse des aiguilles d’une montre, comme par une main. Chaque dent soulève les nez des deux arrêts en passant, et ils tombent dans le creux suivant avec un claquement. Puis la main essaie de faire tourner la roue en arrière, dans le sens des aiguilles d’une montre. Elle s’arrête presque aussitôt. Les indications montrent un signe moins pour le sens des aiguilles d’une montre.",
    "Les deux arrêts retiennent de façons différentes. Le bras courbe est articulé en dessous et à gauche de son nez. Quand la roue essaie de reculer, une dent éloigne le nez de l’articulation, et cela ne fait que tirer le nez plus profond dans le creux. La barre droite est articulée à droite. Une dent repousse son nez droit vers l’articulation, et une barre ne peut pas raccourcir, donc elle se coince.",
    "Dans le sens inverse des aiguilles d’une montre, c’est différent. Une dent pousse alors chaque nez dans l’autre sens, et le nez peut basculer par-dessus. Essaie le bras courbe seul, puis la barre droite seule. Chacun retient la roue à lui seul."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que la roue et les deux arrêts. La plaque droite, les chevilles d’articulation et le nombre de dents ont été inventés, et la forme des nez a été ajustée pour que chacun repose à plat dans un creux. Un arrêt qui est désactivé est simplement retiré.",
  values: {},
  text: "Une disposition d’arrêts pour un engrenage droit."
});
