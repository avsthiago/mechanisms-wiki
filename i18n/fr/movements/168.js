M507.tr(168, {
  title: "Manivelle à fente et bielle",
  lede: "Une longue barre, la bielle, relie une tige qui pousse et tire à une manivelle qui a une fente. La cheville de la barre glisse dans la fente, vers l’intérieur et l’extérieur, pendant que la manivelle tourne. Ainsi la cheville ne décrit pas un cercle mais un ovale, et la manivelle a un levier plus long juste quand la poussée est la meilleure.",
  alt: "Une manivelle à longue fente sur un arbre à gauche. Une longue barre plate, la bielle, va d’une cheville de cette fente vers la droite. À mi-chemin, une courte manivelle sur son propre arbre est reliée à la barre. Le bout droit de la barre est relié à une tige verticale qui glisse de haut en bas entre deux guides. Une fine ligne ovale montre le chemin de la cheville dans la fente.",
  parts: {
    crank: { name: "Manivelle à fente", note: "Une manivelle sur l’arbre moteur avec une longue fente taillée dans sa longueur. Elle fait un tour pour chaque tour de la courte manivelle." },
    pin: { name: "Cheville dans la fente", note: "La cheville au bout gauche de la bielle. Elle glisse le long de la fente pendant que la manivelle tourne. Regarde-la tracer un ovale." },
    pitman: { name: "Bielle", note: "Une longue barre plate. Un bout tient la cheville dans la fente. L’autre bout est relié à la tige verticale. La courte manivelle y est reliée entre les deux." },
    crank2: { name: "Courte manivelle", note: "Une manivelle de longueur fixe sur son propre arbre. Elle guide le milieu de la bielle autour d’un cercle. C’est ce qui fait décrire un ovale à la cheville." },
    rod: { name: "Tige verticale", note: "La tige qui pousse et tire. Elle glisse de haut en bas entre deux guides et est reliée au bout droit de la bielle." }
  },
  controls: { r: { label: "Longueur de la courte manivelle", presets: { 35: "Courte", 50: "Comme sur le dessin", 55: "Longue" } } },
  readouts: { d: "Cheville à l’arbre", w: "Manivelle à fente", x: "Tige" },
  how: [
    "La courte manivelle tourne à vitesse constante. Elle emmène le milieu de la bielle autour d’un cercle. Le bout droit de la bielle est tenu par la tige, qui ne peut glisser que de haut en bas. Ces deux articulations décident où va le bout gauche.",
    "Le bout gauche porte une cheville, et la cheville est dans la fente de la grande manivelle. Donc la grande manivelle doit suivre la cheville en rond. La cheville ne reste pas à la même distance de l’arbre. Elle glisse le long de la fente, tout près d’un côté et loin de l’autre. Son chemin est un ovale, dessiné par la fine ligne.",
    "Une courte manivelle plus longue donne un ovale plus gros, et la cheville glisse plus loin dans la fente. Essaie Courte, puis Longue, et regarde le premier affichage et l’ovale changer."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre ni bâti, ni guides, ni dimensions. La plaque du fond, les paliers, la tige verticale et ses deux guides ont été inventés. La bielle est dessinée comme une barre droite, et les arbres et les articulations sont placés pour que les manivelles ne se touchent jamais. La courte manivelle est derrière la bielle, et la bielle passe devant l’arbre moteur. Les courtes manivelles plus courte et plus longue ont été ajoutées pour comparer.",
  values: { " rpm": " tr/min" },
  text: "La manivelle à fente, à gauche de la figure, est sur l’arbre principal d’une machine, et la bielle qui la relie à la force motrice alternative est munie d’une cheville qui travaille dans la fente de la manivelle. Entre la première manivelle et la force motrice se trouve un arbre portant une seconde manivelle, de rayon invariable, reliée à la même bielle. Pendant que la première manivelle se meut sur une orbite circulaire, la cheville au bout de la bielle est forcée de se mouvoir sur une orbite elliptique, augmentant ainsi le levier de la manivelle principale aux points les plus favorables à la transmission de la force."
});
