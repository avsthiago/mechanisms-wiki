M507.tr(63, {
  title: "Roue compteuse à sauts",
  lede: "Un disque tourne lentement et sans arrêt, mais la roue étoilée à côté reste immobile, puis saute. Chaque saut la fait avancer d’exactement une pointe. Cela rend les tours faciles à compter, et c’est pourquoi les compteurs et les compte-tours l’utilisent.",
  alt: "Un long levier, le levier de chute, est tenu à son extrémité gauche par un ressort à lame. Une grosse vis sur le levier porte un cliquet dont la pointe se trouve dans un creux d’une roue étoilée à douze pointes. Le pied pointu du levier repose sur une cheville d’un disque, à droite.",
  parts: {
    disc: { name: "Disque à chevilles", note: "Il tourne régulièrement. Chaque cheville soulève le pied du levier de chute, puis glisse en dessous." },
    star: { name: "Roue étoilée", note: "La roue qui compte. Elle ne bouge que lorsque le cliquet la pousse. Regarde la marque rouge pour compter les sauts." },
    pawl: { name: "Cliquet", note: "Un doigt qui pousse l’étoile, appelé cliquet. Il pend à la vis du levier de chute. Son ventre rond pend au-dessus du disque, donc les chevilles le soulèvent aussi." },
    drop: { name: "Levier de chute", note: "Un levier tenu par le ressort à lame à son extrémité gauche. Les chevilles soulèvent son pied pointu. Il porte la vis où pend le cliquet, et une petite cheville qui retombe sur le bras du cliquet." },
    spring: { name: "Ressort", note: "Une bande plate d’acier élastique. Elle se plie quand le levier de chute est soulevé, puis le rejette vers le bas." }
  },
  controls: { pins: { label: "Chevilles sur le disque", options: { "1": "1 cheville", "2": "2 chevilles", "3": "3 chevilles" } } },
  speed: { label: "Vitesse du disque", unit: " tr/min" },
  readouts: { disc: "Disque", star: "Roue étoilée" },
  how: [
    "Le disque tourne tout le temps. Une cheville monte sous le levier de chute jaune et sous le ventre rond du cliquet rouge, et les soulève tous les deux lentement. Le ressort à lame à gauche se plie. La pointe du cliquet sort de son creux.",
    "La cheville glisse d’abord sous le ventre du cliquet. Le cliquet tombe, et sa pointe retombe dans le creux suivant de l’étoile. Un instant plus tard, la cheville glisse sous le pied du levier de chute. Le ressort rejette le levier vers le bas très vite. La pointe du cliquet est coincée dans son creux, donc elle pousse l’étoile d’une pointe. La petite cheville du levier retombe sur le bras du cliquet et tient la pointe au fond du creux. L’étoile attend alors, immobile, l’arrivée de la cheville suivante.",
    "Quelle que soit la lenteur du disque, chaque saut est aussi rapide, donc le compte se lit facilement. Essaie 1 cheville, puis 3. Compte de combien de pointes l’étoile avance à chaque tour du disque."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown dit que le levier de chute et le cliquet sont portés par un ressort à gauche, donc ici tout le levier de chute oscille sur ce ressort. La grosse vis est portée par le levier et sert de charnière au cliquet. Si la vis était fixée à la plaque, le cliquet ne pourrait jamais atteindre le creux suivant. Brown dessine le cliquet à plat à côté de l’étoile. Ici il se trouve juste devant l’étoile, et seule sa pointe revient dans les creux. Ainsi son ventre peut passer au-dessus des pointes de l’étoile quand le cliquet tombe. La plaque, le bloc qui tient le ressort et toutes les tailles ont été inventés.",
  values: { " turns": " tours", " point": " pointe", " points": " pointes" },
  text: "Mouvement rotatif sautillant ou intermittent, utilisé pour les compteurs et les compte-tours. Le levier de chute et le cliquet qui lui est fixé, portés par un ressort à gauche, sont soulevés par des chevilles du disque à droite. Les chevilles échappent d’abord au cliquet, qui tombe dans l’espace suivant de la roue étoilée. Quand la cheville échappe au levier de chute, le ressort rabat brusquement le levier, dont la cheville frappe le cliquet, lequel, par son action sur la roue étoilée, lui donne rapidement une partie de tour. Cela se répète au passage de chaque cheville."
});
