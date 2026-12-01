M507.tr(240, {
  title: "Arrêts pour une roue à rochet",
  lede: "Une roue à dents en dents de scie, appelée rochet, peut être retenue par des arrêts de nombreuses formes. En voici trois. Chacun laisse la roue tourner dans un sens et la retient aussitôt si elle essaie de reculer.",
  alt: "Une roue à rochet à nombreuses dents en dents de scie tourne sur un arbre dans une plaque droite. Une barre droite articulée à droite repose sur les dents du haut. Un crochet courbe articulé en bas à gauche monte et passe par-dessus les dents du côté gauche. Sous la roue, un court arrêt articulé en son milieu est poussé vers le haut dans les dents par une bande d’acier à ressort pliée. Une manivelle à l’avant fait tourner la roue.",
  parts: {
    wheel: { name: "Roue à rochet", note: "Chaque dent a une pente douce d’un côté et une face raide de l’autre. La manivelle sombre à l’avant remplace une main." },
    bar: { name: "Barre droite", note: "Elle repose sur le dessus de la roue et tombe dans chaque creux par son propre poids. Elle devient rouge tant qu’elle retient." },
    hook: { name: "Crochet courbe", note: "Il se dresse à côté de la roue et penche sur les dents. Sa griffe retient une face raide. Il devient rouge tant qu’il retient." },
    sprung: { name: "Arrêt à ressort", note: "Il est sous la roue, où son poids l’éloignerait. Un ressort le pousse vers le haut dans les dents. Il devient rouge tant qu’il retient." },
    spring: { name: "Ressort", note: "Une bande d’acier élastique pliée, serrée à un bout. Son autre bout appuie vers le haut sur la queue de l’arrêt à ressort." }
  },
  controls: { use: { label: "Arrêts posés sur la roue", options: { all: "Les trois", bar: "Barre", hook: "Crochet", sprung: "À ressort" } } },
  readouts: { hand: "La main essaie", gear: "La roue tourne" },
  how: [
    "La manivelle fait tourner la roue dans le sens inverse des aiguilles d’une montre. Les pentes douces glissent sous chaque arrêt et le soulèvent, et il tombe dans le creux suivant avec un claquement. Puis la main essaie de faire tourner la roue en arrière, dans le sens des aiguilles d’une montre. Une face raide vient buter contre un arrêt et la roue s’arrête. Les indications montrent un signe moins pour le sens des aiguilles d’une montre.",
    "Les trois arrêts sont tenus contre les dents de façons différentes. La barre du dessus tombe par son propre poids. Le crochet se dresse à côté de la roue et penche dessus. L’arrêt du dessous tomberait, donc un ressort le pousse vers le haut. La barre est repoussée vers son articulation quand elle retient. Le crochet, lui, est tiré loin de son articulation.",
    "Chacun a besoin de son articulation au bon endroit. La force de la face raide doit pointer vers l’articulation ou enfoncer l’arrêt plus profond, jamais le soulever. Essaie chaque arrêt seul et regarde-le devenir rouge quand il retient la roue."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. La plaque droite, les chevilles d’articulation, la bride du ressort, la manivelle et le nombre de dents ont été inventés. Un arrêt qui est désactivé est simplement retiré. Dans le dessin, la bride du ressort ressemble à un second levier ; ici, elle est fixe.",
  values: {},
  text: "Représente des variétés d’arrêts pour une roue à rochet."
});
