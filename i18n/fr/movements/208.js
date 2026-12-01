M507.tr(208, {
  title: "Roue à chevilles à trois vitesses",
  lede: "Une roue porte trois anneaux de chevilles. Une cage à fentes glisse le long de son arbre jusqu’à rencontrer l’un des anneaux. Chaque anneau fait tourner le tambour à une vitesse différente, sans aucun engrenage à changer.",
  alt: "Une grande roue ronde avec trois cercles de chevilles qui sortent de sa face. Un tambour à fentes sur un arbre horizontal est posé en travers de la face, au bord gauche, avec les chevilles du cercle extérieur dans ses fentes.",
  parts: {
    wheel: { name: "Roue à chevilles", note: "Le grand disque. Il est tourné de l’extérieur et porte toutes les chevilles." },
    pins: { name: "Chevilles", note: "De courts poteaux en trois cercles. Ils sont tous à la même distance les uns des autres. Une cheville de chaque cercle est rouge pour que tu puisses la suivre." },
    pinion: { name: "Tambour à fentes", note: "Une cage avec des fentes tout autour de son bord. Chaque cheville tombe dans une fente et fait tourner le tambour. Regarde la bande rouge." },
    shaft: { name: "Arbre", note: "Une barre posée en travers de la roue. Le tambour est dessus et glisse d’un cercle de chevilles à un autre." }
  },
  controls: { pos: { label: "Tambour sur", options: { inner: "Le cercle intérieur", middle: "Le cercle du milieu", outer: "Le cercle extérieur" } } },
  readouts: { w: "Roue", p: "Tambour" },
  how: [
    "La roue tourne et ses chevilles passent sous le tambour. Chaque cheville tombe dans une fente et fait tourner le tambour d’une fente. Puis la cheville part et la suivante arrive.",
    "Toutes les chevilles sont à la même distance les unes des autres. Le tambour avance donc toujours d’une fente pour chaque cheville qui passe. Le cercle extérieur a le plus de chevilles, donc le tambour y tourne le plus vite. Le cercle intérieur en a le moins, donc le tambour y tourne le plus lentement.",
    "Fais glisser le tambour vers un autre cercle pendant que la roue tourne. Il se lève un peu en route pour que les chevilles ne s’accrochent pas à lui. Essaie Le cercle intérieur, puis Le cercle du milieu, puis Le cercle extérieur, et regarde le tambour accélérer."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que la roue, les chevilles et le tambour sur son arbre. Les montants qui tiennent l’arbre, la plaque de fond, la base, le nombre de chevilles et de fentes, et la forme des fentes sont inventés. Brown ne montre pas comment le tambour est déplacé. Ici l’arbre se lève un peu pendant qu’il glisse pour que le tambour passe au-dessus des chevilles.",
  text: "Une roue à chevilles et un pignon à fentes, qui permettent d’obtenir trois changements de vitesse. Il y a trois cercles de chevilles à égale distance sur la face de la roue à chevilles, et en déplaçant le pignon à fentes le long de son arbre, pour le mettre en contact avec l’un ou l’autre des cercles de chevilles, un mouvement de rotation continu de la roue produit trois changements de vitesse du pignon, ou inversement."
});
