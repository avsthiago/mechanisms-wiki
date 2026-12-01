M507.tr(361, {
  title: "Embrayage à cheville pour une poulie",
  lede: "Un cordon fait tourner une poulie posée sans serrage sur un arbre. Fais glisser la poulie le long de l’arbre : une cheville sur son côté rencontre une cheville de l’arbre, et l’arbre tourne avec elle. Fais-la glisser en arrière et l’arbre est libre de nouveau. C’est une façon simple de démarrer et d’arrêter une machine pendant que l’arbre moteur continue de tourner.",
  alt: "Deux arbres horizontaux, l’un au-dessus de l’autre, chacun dans deux montants. L’arbre moteur porte un lourd volant à un bout, une manivelle à l’autre et un tambour à gorge. Un cordon descend du tambour jusqu’à une poulie sur l’arbre mené. Un levier à droite fait glisser cette poulie le long de son arbre. Une cheville se dresse sur l’arbre mené et une seconde cheville sort du côté de la poulie.",
  parts: {
    upper: { name: "Arbre moteur", note: "Il est tourné par la manivelle. Le lourd volant qu’il porte l’aide à tourner régulièrement." },
    cord: { name: "Cordon", note: "Il va du tambour du haut jusqu’en bas et fait le tour de la poulie. La marque rouge se déplace sur lui." },
    pulley: { name: "Poulie coulissante", note: "Elle est libre sur l’arbre mené : elle peut tourner sans le faire tourner. Elle glisse aussi le long de l’arbre." },
    shaft: { name: "Arbre mené", note: "Il ne tourne que lorsque la cheville de la poulie pousse la cheville de l’arbre." },
    pins: { name: "Chevilles", note: "L’une se dresse sur l’arbre et l’autre sort de la poulie. Regarde-les. Quand elles se touchent, l’arbre est entraîné." },
    lever: { name: "Levier", note: "Il pivote sur le montant de droite. Son bout se glisse entre deux disques de la poulie et la fait coulisser." }
  },
  controls: { cl: { label: "Poulie", options: { "0": "Libre", "1": "Embrayée" } } },
  readouts: { u: "Arbre moteur", l: "Arbre mené", s: "Poulie déplacée" },
  how: [
    "Tourne la manivelle. L’arbre moteur tourne, et le cordon fait tourner la poulie du bas à la même vitesse. Mais la poulie est libre sur l’arbre mené, donc l’arbre mené reste immobile.",
    "Appuie maintenant sur Embrayée. Le levier fait glisser la poulie le long de l’arbre, et la cheville de son côté se place sur le chemin de la cheville de l’arbre. Après une partie de tour, les chevilles se rencontrent. La poulie pousse l’arbre et l’entraîne avec elle. Appuie sur Libre et les chevilles se séparent : l’arbre ralentit et s’arrête.",
    "Essaie Embrayée, puis Libre. Remarque que les chevilles doivent se rencontrer avant que l’arbre démarre, donc il y a une courte attente. C’est pourquoi cet embrayage simple convient mieux aux machines lentes."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Le tambour du haut est large pour que le cordon y reste pendant que la poulie glisse. Les montants, la base, le support du levier et toutes les dimensions ont été ajoutés ou inventés. Le frottement arrête l’arbre mené quand on le lâche.",
  values: {},
  text: "Autre forme simple d’embrayage pour poulies, composée d’une cheville sur l’arbre du bas et d’une cheville sur le côté de la poulie. La poulie est déplacée dans le sens de la longueur de l’arbre au moyen d’un levier ou d’un autre moyen, pour amener sa cheville au contact de la cheville de l’arbre ou l’en écarter."
});
