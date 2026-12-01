M507.tr(457, {
  title: "Puits à balancier",
  lede: "Une longue perche repose sur un poteau, avec un poids lourd sur son bout court. Le seau pend au bout long et descend dans le puits. Le poids fait une partie du travail de levage, donc remonter un seau plein est plus facile.",
  alt: "Une longue perche monte en pente depuis un poteau en forme d’arbre, vers la gauche. Une corde pend de son bout et porte un seau au-dessus d’un puits rond. Un bloc de poids pend au bout court de la perche, à droite.",
  parts: {
    pole: { name: "Perche", note: "Elle repose sur le poteau et bascule comme une bascule d’enfants. La marque rouge est le bout de la corde. Regarde-la monter et descendre." },
    weight: { name: "Contrepoids", note: "Il pend au bout court. Il tire ce bout vers le bas, donc le bout du seau monte." },
    rope: { name: "Corde", note: "Elle pend au bout long de la perche et tient le seau." },
    bucket: { name: "Seau", note: "Il descend dans le puits, se remplit d’eau et remonte." }
  },
  controls: { cw: { label: "Contrepoids", options: { none: "Aucun", half: "La moitié de la charge", full: "Toute la charge" } } },
  readouts: { hand: "Main", fill: "Seau" },
  how: [
    "La perche bascule sur le poteau comme une bascule d’enfants. Le bout long porte le seau. Le bout court porte un poids lourd. Quand un bout descend, l’autre monte.",
    "Un seau plein pèse environ deux fois plus que le poids. Un seau vide pèse moins que le poids. Donc tu tires vers le bas pour enfoncer le seau vide. Le poids fait ensuite la moitié du travail pour le remonter.",
    "Essaie Aucun, puis La moitié de la charge, puis Toute la charge. Regarde l’indication Main quand le seau est plein."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La perche, le poteau, le puits, la corde et les poids du seau et du contrepoids sont inventés. Le balancement de haut en bas est entraîné par un rythme régulier à la place d’une personne. L’eau est versée en haut dans une petite auge.",
  values: { " kg down": " kg vers le bas", " kg up": " kg vers le haut" },
  text: "Moyen courant de tirer l’eau des puits de faible profondeur. Le contrepoids équivaut à environ la moitié du poids à soulever, de sorte que le seau doit être tiré vers le bas quand il est vide, et qu’il est aidé par le contrepoids pour être soulevé quand il est plein."
});
