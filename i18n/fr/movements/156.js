M507.tr(156, {
  title: "Bouton de manivelle dans la fente d’un levier coudé",
  lede: "Un disque rond tourne à vitesse constante. Une cheville du disque glisse dans une longue fente d’un levier plié en coin, appelé levier coudé. Le levier se balance d’avant en arrière et fait monter et descendre une tige. Il transforme un mouvement de rotation en une poussée et une traction en ligne droite, qui ne sont pas régulières.",
  alt: "Un grand disque avec une cheville rouge près de son bord. La cheville est dans une longue fente d’un levier coudé qui tourne sur un pivot sous le disque. Le bras court du levier pointe vers la droite. Une barre de liaison le relie à une tige qui glisse de haut en bas entre deux rails.",
  parts: {
    disc: { name: "Disque", note: "Un disque rond qui tourne à vitesse constante. C’est la seule pièce entraînée." },
    pin: { name: "Bouton de manivelle", note: "La cheville rouge du disque. Regarde-la glisser le long de la fente pendant que le disque tourne." },
    lever: { name: "Levier coudé", note: "Un levier plié en coin, avec un long bras à fente et un bras court. Il tourne sur un pivot fixe à son coin." },
    link: { name: "Barre de liaison", note: "Une courte barre qui relie le bout du bras court à la tige." },
    rod: { name: "Tige", note: "Elle glisse de haut en bas entre deux rails. Elle va vite à certains moments du tour et lentement à d’autres." }
  },
  controls: { r: { label: "Distance de la cheville au centre", presets: { 30: "Près", 61: "Milieu", 75: "Loin" } } },
  readouts: { x: "Tige", v: "Vitesse", d: "Cheville au pivot" },
  how: [
    "Le disque tourne sans arrêt. Sa cheville rouge glisse de haut en bas dans la fente. La cheville pousse le bras à fente d’un côté, puis de l’autre, donc le levier se balance autour de son pivot. Le bras court fait monter et descendre la tige par la barre de liaison.",
    "La cheville est près du pivot à un bout de la fente et loin de lui à l’autre. Quand elle est loin, un petit tour du disque ne balance le bras que très peu, donc la tige est lente. Quand elle est près, le même tour balance beaucoup le bras, donc la tige est rapide. Le disque ne change jamais de vitesse. C’est la tige qui change.",
    "Rapproche la cheville du centre et le levier se balance moins. Essaie Près, puis Loin, et regarde l’affichage de la vitesse."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le pivot, la plaque du fond, le socle, la barre de liaison et les rails de la tige ont été inventés. Brown dessine la tige reliée directement au bout du bras court. Ici une courte barre de liaison est ajoutée, parce que le bout du bras se déplace sur une courbe et que la tige ne peut aller qu’en ligne droite. Les distances de la cheville ont été ajoutées pour comparer.",
  values: {},
  text: "Mouvement circulaire transformé en mouvement rectiligne alternatif variable, par le bouton de manivelle du disque tournant travaillant dans la fente du levier coudé ou levier en équerre."
});
