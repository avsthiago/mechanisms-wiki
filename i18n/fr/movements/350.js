M507.tr(350, {
  title: "Mouvement de translation par levier",
  lede: "Un long levier avec une fente à chaque bout oscille autour d’une cheville qui circule sur une barre. Une fente tient une cheville qui reste immobile. L’autre tient une cheville qui va d’un côté à l’autre. Le levier fait alors glisser la barre d’avant en arrière dans ses guides.",
  alt: "Un levier incliné avec une fente à chaque bout est posé en travers d’une barre plate horizontale. La fente du haut tient une cheville fixée au mur. La fente du bas tient une cheville portée par un petit coulisseau qui se déplace sur un rail. Le milieu du levier est articulé à un montant sur la barre, qui glisse dans deux guides.",
  parts: {
    slide: { name: "Cheville mobile", note: "Une cheville sur un petit coulisseau qui court le long d’un rail. C’est la pièce que l’on pousse d’un côté à l’autre." },
    lever: { name: "Levier", note: "A une fente à chaque bout et est articulé à la barre en son milieu. Il penche d’un côté, puis de l’autre." },
    bar: { name: "Barre", note: "La barre plate qui glisse dans deux guides. Regarde-la aller et venir." },
    pin: { name: "Cheville fixe", note: "Ne bouge pas. Elle se trouve dans la fente du haut, et le levier glisse le long d’elle en penchant." }
  },
  controls: { reach: { label: "Jusqu’où va la cheville mobile", presets: { 20: "Peu", 45: "Moyennement", 55: "Beaucoup" } } },
  readouts: { d: "Cheville mobile", b: "Barre", t: "Inclinaison du levier" },
  values: { " deg": "°" },
  how: [
    "Regarde le levier. Sa fente du haut glisse sur la cheville fixe, donc le levier ne peut que pencher autour de cette cheville. La cheville mobile dans la fente du bas pousse le bas du levier vers la gauche et vers la droite, et le levier penche avec elle.",
    "Le milieu du levier est articulé à un montant sur la barre. Quand le levier penche, cette cheville est entraînée sur le côté, et elle emmène la barre avec elle. La barre est plus près de la cheville fixe que ne l’est la cheville mobile, donc elle bouge beaucoup moins que la cheville mobile.",
    "Essaie les trois réglages du curseur. Une plus grande portée fait pencher le levier davantage et la barre va plus loin, mais la barre bouge toujours moins que la cheville mobile."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre aucun entraînement pour la cheville du bas, donc un coulisseau sur un rail qui va et vient tout seul a été ajouté. Le mur, le rail, les guides, le montant sur la barre et toutes les dimensions ont été inventés. Le montant est coupé plus court que sur le dessin pour qu’il dégage la cheville fixe.",
  text: "Mouvement de translation ou de va-et-vient. La cheville de la fente du haut étant fixe, et celle de la fente du bas étant amenée à se déplacer dans la direction de la ligne pointillée horizontale, le levier, par sa liaison avec la barre, donnera à cette dernière un mouvement de translation dans ses guides, a, a."
});
