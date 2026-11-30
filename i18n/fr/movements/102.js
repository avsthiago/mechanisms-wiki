M507.tr(102, {
  title: "Vis et écrou",
  lede: "Un boulon a une arête enroulée autour de lui comme une rampe en spirale. Quand le boulon tourne et que l’écrou est empêché de tourner, l’écrou glisse le long du boulon en ligne droite. C’est ainsi qu’une poignée qui tourne produit une poussée ou une traction en ligne droite.",
  alt: "Un boulon vertical avec une grosse tête à six pans en haut et un épais filet en spirale en dessous. Un gros écrou à six pans est posé sur le filet près du bas. Un petit bras sur l’écrou glisse sur une tige verticale, donc l’écrou ne peut pas tourner. Une bande rouge marque la tête du boulon.",
  parts: {
    bolt: { name: "Boulon", note: "Une tige avec une épaisse arête en spirale, appelée filet, et une tête à six pans. Regarde la bande rouge sous la tête pour compter ses tours." },
    nut: { name: "Écrou", note: "Un bloc à six pans avec une rainure en spirale à l’intérieur qui épouse le filet. Un petit bras l’empêche de tourner, donc il glisse de haut en bas sur le boulon. Regarde la marque rouge sur le bras." },
    guide: { name: "Tiges de guidage", note: "Deux tiges verticales. L’une passe dans le bras de l’écrou, donc l’écrou ne peut aller que tout droit vers le haut ou vers le bas." }
  },
  controls: { pitch: { label: "Filet", options: { fine: "Fin", coarse: "Gros" } } },
  readouts: { turns: "Boulon", dist: "Déplacement de l’écrou" },
  values: { " turns": " tours" },
  how: [
    "Fais tourner le boulon et l’écrou glisse le long de lui, mais il ne tourne pas. Un bras sur l’écrou glisse sur une tige verticale, donc l’écrou ne peut aller que tout droit vers le haut ou vers le bas. Chaque fois que le boulon fait un tour, l’écrou avance de l’écart qui sépare une arête du filet de la suivante.",
    "Cet écart s’appelle le pas. Les valeurs affichées le montrent : la distance parcourue par l’écrou est le nombre de tours multiplié par le pas. Une vis change la rotation en poussée en ligne droite, et elle peut pousser très fort, parce que l’écrou n’avance que très peu à chaque tour. Quand l’écrou approche de la tête, le modèle fait tourner le boulon dans l’autre sens pour que l’écrou revienne.",
    "Essaie Fin, puis Gros. Regarde la marque rouge sur le bras et compte les tours du boulon. Quel filet fait avancer l’écrou le plus loin à chaque tour ?"
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que le boulon et l’écrou. La plaque qui tient la tête du boulon, les deux tiges, le bras sur l’écrou, le socle, les dimensions et les deux choix de filet sont inventés. L’écrou est montré plein, donc son filet intérieur n’est pas dessiné. Le modèle fait tourner le boulon en sens inverse quand l’écrou approche d’un bout, pour que tu puisses continuer à regarder.",
  text: "Boulon à vis et écrou ordinaires ; mouvement rectiligne obtenu à partir d’un mouvement circulaire."
});
