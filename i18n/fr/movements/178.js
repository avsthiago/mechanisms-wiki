M507.tr(178, {
  title: "Vitesse variable pour un outil de mortaiseuse",
  lede: "Une manivelle tourne à vitesse constante, mais son coulisseau est tenu par une fente ronde placée d’un côté de l’arbre. Pendant que la manivelle tourne, elle devient plus longue et plus courte. Le chariot de l’outil avance lentement quand il coupe et vite au retour, donc on perd peu de temps.",
  alt: "Une grande plaque ronde avec une rainure circulaire. Une longue manivelle à fente se dresse depuis un arbre près du bas de la rainure. Un bloc rouge glisse dans la fente de la manivelle et dans la rainure. Une bielle va du bout de la manivelle jusqu’à un chariot d’outil à l’extrême gauche, qui roule entre deux rails.",
  parts: {
    crank: { name: "Manivelle à fente", note: "Une longue barre avec une fente dans sa longueur. Elle est fixée à l’arbre et tourne à vitesse constante. C’est la seule pièce entraînée." },
    block: { name: "Coulisseau", note: "Le bloc rouge est à la fois dans la fente de la manivelle et dans la rainure ronde. Regarde à quelle distance de l’arbre il se trouve en tournant." },
    slot: { name: "Fente circulaire", note: "Une rainure ronde dans la plaque fixe. Son centre est d’un côté de l’arbre, donc le bloc est près de l’arbre d’un côté et loin de lui de l’autre." },
    rod: { name: "Bielle", note: "Une longue barre. Un bout est attaché par une cheville au bout de la barre coulissante de la manivelle. L’autre bout tire le chariot de l’outil." },
    slide: { name: "Chariot de l’outil", note: "Un chariot qui se déplace en ligne droite entre deux rails. Il porte l’outil de coupe." }
  },
  controls: { e: { label: "Décalage de la fente", presets: { 0: "Aucun", 21: "Petit", 42: "Grand" } } },
  readouts: { x: "Chariot", s: "Course" },
  how: [
    "La manivelle tourne à vitesse constante. Un bloc rouge glisse dans la fente de la manivelle. Le bloc est aussi tenu dans une rainure ronde de la plaque fixe. La rainure n’est pas centrée sur l’arbre.",
    "Près du bas de la rainure, le bloc est proche de l’arbre, donc la manivelle est courte là et la bielle avance lentement. C’est la course de coupe. De l’autre côté, le bloc est loin de l’arbre, donc la manivelle est longue et la bielle avance vite. C’est le retour. La manivelle elle-même ne change jamais de vitesse.",
    "Mets le décalage sur Aucun et le bloc reste toujours à la même distance de l’arbre. Essaie ensuite Petit et Grand. Regarde l’affichage de la course et comment le chariot de l’outil accélère et ralentit."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown montre la manivelle à fente, la rainure ronde et le début d’une tige. La plaque du fond, les rails, le chariot de l’outil, la lame de coupe, la longueur de la bielle et le socle ont été inventés. La barre coulissante qui porte la cheville de la bielle est dessinée le long de la fente de la manivelle. La commande du décalage a été ajoutée pour comparer.",
  values: { "Cutting": "Coupe", "Returning": "Retour" },
  text: "Dispositif pour faire varier la vitesse du chariot qui porte l’outil de coupe dans les mortaiseuses, les étaux-limeurs, etc. L’arbre moteur passe par une ouverture d’un disque fixe, dans lequel se trouve une fente circulaire. Au bout dudit arbre se trouve une manivelle à fente. Un coulisseau s’ajuste dans la fente de la manivelle et dans la fente circulaire ; et à l’extrémité extérieure de ce coulisseau est attachée la bielle qui actionne le chariot portant l’outil de coupe. Quand l’arbre moteur tourne, la manivelle est entraînée, et le coulisseau qui porte le bout de la bielle est guidé par la fente circulaire, qui est placée excentriquement par rapport à l’arbre ; donc, à mesure que le coulisseau approche du bas, la longueur de la manivelle est raccourcie et la vitesse de la bielle diminue."
});
