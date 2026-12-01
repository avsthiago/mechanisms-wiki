M507.tr(376, {
  title: "Manège à roue pour cheval",
  lede: "Un cheval marche à l’intérieur d’une grande roue, comme un hamster dans sa roue, mais il n’avance jamais. Son poids fait tourner la roue, et la roue fait tourner un arbre qui peut entraîner une machine.",
  alt: "Une grande roue en bois vue de face, avec un treillis de barres transversales. À l’intérieur, un cheval monte le long du plancher du côté gauche pendant que la roue tourne sous ses pieds. Un arbre va du milieu de la roue à un engrenage à l’arrière.",
  parts: {
    horse: { name: "Cheval", note: "Il monte le long du plancher d’un côté de la roue. Son poids fait tourner la roue." },
    wheel: { name: "Roue à marcher", note: "Un tambour avec un plancher en bois à l’intérieur. La bande rouge sur le plancher te permet de voir à quelle vitesse il tourne." },
    shaft: { name: "Arbre", note: "Il tourne avec la roue. L’engrenage à son bout peut entraîner une pompe, un moulin ou une scie." }
  },
  controls: { pos: { label: "Où se tient le cheval", presets: { "15": "En bas", "40": "À mi-hauteur", "60": "En haut" } } },
  speed: { label: "Vitesse de la roue" },
  readouts: { w: "Roue", v: "Allure du cheval", t: "Force de rotation" },
  how: [
    "Le cheval monte le long du plancher incliné du côté gauche de la roue. Chaque pas pousse le plancher en arrière et vers le bas, donc la roue tourne et le cheval reste à peu près au même endroit. Regarde la bande rouge du plancher tourner.",
    "La force de rotation vient du poids du cheval. Tout en bas de la roue, le poids pousse droit vers le bas et ne fait rien tourner. Plus le cheval se tient haut sur le côté, plus son poids tire de côté, et plus la roue tourne fort. La roue tourne aussi vite que le cheval marche.",
    "Place le cheval en bas, puis à mi-hauteur, puis en haut, et regarde la force de rotation changer. Augmente ensuite la vitesse de la roue et regarde les pattes du cheval suivre."
  ],
  note: "Ce modèle est reconstruit d’après le dessin de Brown. Brown ne montre que la roue, ses barres et le cheval. Les planches du plancher, les boulons de jante, l’arbre, ses deux paliers, l’engrenage et la base ont été inventés. Le cheval est une simple forme en blocs, et sa taille, son poids et son allure sont aussi inventés. Le cheval reste toujours à la place que tu choisis et marche régulièrement.",
  values: {},
  text: "Manège à roue pour cheval, mis en mouvement par le poids d’un animal qui tente de marcher en montant le long d’un côté de son intérieur ; il a servi, avec des chevaux, à entraîner les roues à aubes de bacs et à d’autres usages. Le chien tournebroche était aussi employé autrefois dans une roue de ce genre pour faire tourner la viande rôtissant à la broche."
});
